"use client";

import yosemiteDem from "@/data/yosemite-dem.json";
import React, { useEffect, useRef } from "react";

const DEM = yosemiteDem.grid as number[][];
const DEM_ROWS = yosemiteDem.rows;
const DEM_COLS = yosemiteDem.cols;
const DEM_MIN = yosemiteDem.min;
const DEM_MAX = yosemiteDem.max;
const DEM_RANGE = Math.max(1, DEM_MAX - DEM_MIN);
const LAT_MIN = yosemiteDem.latMin;
const LAT_MAX = yosemiteDem.latMax;
const LON_MIN = yosemiteDem.lonMin;
const LON_MAX = yosemiteDem.lonMax;

const LANDMARKS = [
  {
    name: "EL CAPITAN",
    lat: 37.734,
    lon: -119.6377,
    elev: 2308,
    coords: "37.7340°N 119.6377°W",
  },
  {
    name: "HALF DOME",
    lat: 37.7459,
    lon: -119.5332,
    elev: 2693,
    coords: "37.7459°N 119.5332°W",
  },
  {
    name: "GLACIER POINT",
    lat: 37.7285,
    lon: -119.5738,
    elev: 2199,
    coords: "37.7285°N 119.5738°W",
  },
  {
    name: "YOSEMITE FALLS",
    lat: 37.7565,
    lon: -119.5969,
    elev: 1210,
    coords: "37.7565°N 119.5969°W",
  },
];

let cachedTex: HTMLCanvasElement | null = null;
const TEX_W = 1400;
const TEX_H = 880;

function sampleDem(u: number, v: number): number {
  const x = Math.max(0, Math.min(DEM_COLS - 1.0001, u * (DEM_COLS - 1)));
  const y = Math.max(0, Math.min(DEM_ROWS - 1.0001, v * (DEM_ROWS - 1)));
  const x0 = Math.floor(x);
  const y0 = Math.floor(y);
  const fx = x - x0;
  const fy = y - y0;
  const v00 = DEM[y0][x0];
  const v10 = DEM[y0][x0 + 1];
  const v01 = DEM[y0 + 1][x0];
  const v11 = DEM[y0 + 1][x0 + 1];
  const top = v00 + (v10 - v00) * fx;
  const bottom = v01 + (v11 - v01) * fx;
  return (top + (bottom - top) * fy - DEM_MIN) / DEM_RANGE;
}

const RA_STOPS: [number, number, number][] = [
  [0x3d, 0xb8, 0xf5], // #3db8f5
  [0x8b, 0x9c, 0xf8], // #8b9cf8
  [0xb0, 0x85, 0xf0], // #b085f0
  [0xf2, 0x6c, 0xb4], // #f26cb4
];

function samplePalette(t: number): [number, number, number] {
  const clamped = Math.max(0, Math.min(1, t));
  const scaled = clamped * (RA_STOPS.length - 1);
  const i = Math.min(RA_STOPS.length - 2, Math.floor(scaled));
  const f = scaled - i;
  const a = RA_STOPS[i];
  const b = RA_STOPS[i + 1];
  return [
    a[0] + (b[0] - a[0]) * f,
    a[1] + (b[1] - a[1]) * f,
    a[2] + (b[2] - a[2]) * f,
  ];
}

function getBakedTexture(): HTMLCanvasElement | null {
  if (typeof document === "undefined") return null;
  if (cachedTex) return cachedTex;

  const tex = document.createElement("canvas");
  tex.width = TEX_W;
  tex.height = TEX_H;
  const tctx = tex.getContext("2d");
  if (!tctx) return null;

  // 1. Directional NW hillshade over real Yosemite SRTM elevation
  const img = tctx.createImageData(TEX_W, TEX_H);
  const data = img.data;
  const epsU = 1 / TEX_W;
  const epsV = 1 / TEX_H;
  const lx = -0.62;
  const ly = -0.58;
  const lz = 0.52;

  for (let py = 0; py < TEX_H; py++) {
    const v = 1 - py / (TEX_H - 1);
    for (let px = 0; px < TEX_W; px++) {
      const u = px / (TEX_W - 1);
      const h = sampleDem(u, v);
      const hx =
        (sampleDem(u + epsU * 2, v) - sampleDem(u - epsU * 2, v)) * 28;
      const hy =
        (sampleDem(u, v + epsV * 2) - sampleDem(u, v - epsV * 2)) * 28;
      const len = Math.hypot(hx, hy, 1);
      const shade = Math.max(
        0.18,
        Math.min(1.28, (-hx * lx + hy * ly + lz) / len + 0.48)
      );

      const [pr, pg, pb] = samplePalette(u * 0.65 + h * 0.35);
      const elev = 12 + h * 92;
      const baseR = elev * 0.68 + pr * (0.12 + h * 0.2);
      const baseG = elev * 0.7 + pg * (0.12 + h * 0.2);
      const baseB = elev * 0.78 + pb * (0.12 + h * 0.2);

      const idx = (py * TEX_W + px) * 4;
      data[idx] = Math.min(255, Math.round(baseR * shade));
      data[idx + 1] = Math.min(255, Math.round(baseG * shade));
      data[idx + 2] = Math.min(255, Math.round(baseB * shade));
      data[idx + 3] = 225;
    }
  }
  tctx.putImageData(img, 0, 0);

  // 2. Crisp lat/lon coordinate grid (fine 0.01° sub-grid + major 0.02° lines + crosshairs)
  const lonMajor = [-119.64, -119.62, -119.60, -119.58, -119.56, -119.54, -119.52];
  const latMajor = [37.71, 37.72, 37.73, 37.74, 37.75, 37.76, 37.77, 37.78];

  // Fine minor grid lines every 0.01°
  tctx.strokeStyle = "rgba(255, 255, 255, 0.09)";
  tctx.lineWidth = 0.6;
  tctx.setLineDash([2, 6]);
  for (let lon = -119.65; lon <= -119.505; lon += 0.01) {
    const gx = ((lon - LON_MIN) / (LON_MAX - LON_MIN)) * TEX_W;
    tctx.beginPath();
    tctx.moveTo(gx, 0);
    tctx.lineTo(gx, TEX_H);
    tctx.stroke();
  }
  for (let lat = 37.705; lat <= 37.785; lat += 0.01) {
    const gy = (1 - (lat - LAT_MIN) / (LAT_MAX - LAT_MIN)) * TEX_H;
    tctx.beginPath();
    tctx.moveTo(0, gy);
    tctx.lineTo(TEX_W, gy);
    tctx.stroke();
  }
  tctx.setLineDash([]);

  // Major solid grid lines + degree labels
  tctx.strokeStyle = "rgba(139, 156, 248, 0.2)";
  tctx.lineWidth = 0.75;
  tctx.font = "500 9.5px Consolas, monospace";
  tctx.fillStyle = "rgba(210, 220, 248, 0.72)";

  for (const lon of lonMajor) {
    const gx = ((lon - LON_MIN) / (LON_MAX - LON_MIN)) * TEX_W;
    tctx.beginPath();
    tctx.moveTo(gx, 0);
    tctx.lineTo(gx, TEX_H);
    tctx.stroke();
    tctx.fillText(`${Math.abs(lon).toFixed(2)}°W`, gx + 4, 14);
    tctx.fillText(`${Math.abs(lon).toFixed(2)}°W`, gx + 4, TEX_H - 10);
  }

  for (const lat of latMajor) {
    const gy = (1 - (lat - LAT_MIN) / (LAT_MAX - LAT_MIN)) * TEX_H;
    tctx.beginPath();
    tctx.moveTo(0, gy);
    tctx.lineTo(TEX_W, gy);
    tctx.stroke();
    tctx.fillText(`${lat.toFixed(2)}°N`, 8, gy - 6);
    tctx.fillText(`${lat.toFixed(2)}°N`, TEX_W - 56, gy - 6);
  }

  // Tiny intersection crosshair ticks
  tctx.strokeStyle = "rgba(176, 133, 240, 0.38)";
  tctx.lineWidth = 0.9;
  for (const lon of lonMajor) {
    const gx = ((lon - LON_MIN) / (LON_MAX - LON_MIN)) * TEX_W;
    for (const lat of latMajor) {
      const gy = (1 - (lat - LAT_MIN) / (LAT_MAX - LAT_MIN)) * TEX_H;
      tctx.beginPath();
      tctx.moveTo(gx - 3.5, gy);
      tctx.lineTo(gx + 3.5, gy);
      tctx.moveTo(gx, gy - 3.5);
      tctx.lineTo(gx, gy + 3.5);
      tctx.stroke();
    }
  }

  // 3. Dense marching-squares contour lines (28 levels)
  const cols = 190;
  const rows = 120;
  const field: number[][] = Array.from({ length: rows + 1 }, (_, r) =>
    Array.from({ length: cols + 1 }, (_, c) =>
      sampleDem(c / cols, 1 - r / rows)
    )
  );
  const cellW = TEX_W / cols;
  const cellH = TEX_H / rows;
  const numLevels = 28;

  const majorContourGrad = tctx.createLinearGradient(0, 0, TEX_W, 0);
  majorContourGrad.addColorStop(0, "rgba(61, 184, 245, 0.56)");
  majorContourGrad.addColorStop(0.35, "rgba(139, 156, 248, 0.54)");
  majorContourGrad.addColorStop(0.68, "rgba(176, 133, 240, 0.54)");
  majorContourGrad.addColorStop(1, "rgba(242, 108, 180, 0.56)");

  const minorContourGrad = tctx.createLinearGradient(0, 0, TEX_W, 0);
  minorContourGrad.addColorStop(0, "rgba(61, 184, 245, 0.22)");
  minorContourGrad.addColorStop(0.35, "rgba(139, 156, 248, 0.2)");
  minorContourGrad.addColorStop(0.68, "rgba(176, 133, 240, 0.2)");
  minorContourGrad.addColorStop(1, "rgba(242, 108, 180, 0.22)");

  for (let li = 1; li < numLevels; li++) {
    const lv = li / numLevels;
    const major = li % 5 === 0;
    tctx.beginPath();
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const v0 = field[r][c];
        const v1 = field[r][c + 1];
        const v2 = field[r + 1][c + 1];
        const v3 = field[r + 1][c];
        const pts: [number, number][] = [];
        const x0 = c * cellW;
        const y0 = r * cellH;
        if (v0 < lv !== v1 < lv) {
          const t = (lv - v0) / (v1 - v0);
          pts.push([x0 + t * cellW, y0]);
        }
        if (v1 < lv !== v2 < lv) {
          const t = (lv - v1) / (v2 - v1);
          pts.push([x0 + cellW, y0 + t * cellH]);
        }
        if (v2 < lv !== v3 < lv) {
          const t = (lv - v2) / (v3 - v2);
          pts.push([x0 + (1 - t) * cellW, y0 + cellH]);
        }
        if (v3 < lv !== v0 < lv) {
          const t = (lv - v3) / (v0 - v3);
          pts.push([x0, y0 + (1 - t) * cellH]);
        }
        if (pts.length === 2) {
          tctx.moveTo(pts[0][0], pts[0][1]);
          tctx.lineTo(pts[1][0], pts[1][1]);
        } else if (pts.length === 4) {
          tctx.moveTo(pts[0][0], pts[0][1]);
          tctx.lineTo(pts[1][0], pts[1][1]);
          tctx.moveTo(pts[2][0], pts[2][1]);
          tctx.lineTo(pts[3][0], pts[3][1]);
        }
      }
    }
    tctx.strokeStyle = major ? majorContourGrad : minorContourGrad;
    tctx.lineWidth = major ? 1.1 : 0.55;
    tctx.stroke();
  }

  // 4. Landmark labels with exact elevation + coordinates
  tctx.textBaseline = "middle";
  for (const lm of LANDMARKS) {
    const u = (lm.lon - LON_MIN) / (LON_MAX - LON_MIN);
    const v = 1 - (lm.lat - LAT_MIN) / (LAT_MAX - LAT_MIN);
    const lxPx = u * TEX_W;
    const lyPx = v * TEX_H;

    const [mr, mg, mb] = samplePalette(u);
    tctx.fillStyle = `rgba(${Math.round(mr)}, ${Math.round(mg)}, ${Math.round(mb)}, 0.95)`;
    tctx.beginPath();
    tctx.moveTo(lxPx, lyPx - 5);
    tctx.lineTo(lxPx - 4, lyPx + 3);
    tctx.lineTo(lxPx + 4, lyPx + 3);
    tctx.closePath();
    tctx.fill();

    tctx.font = "600 11px Consolas, monospace";
    tctx.fillStyle = "rgba(242, 245, 248, 0.92)";
    tctx.fillText(`${lm.name}  ${lm.elev}M`, lxPx + 8, lyPx - 4);

    tctx.font = "400 9.5px Consolas, monospace";
    tctx.fillStyle = `rgba(${Math.round(mr)}, ${Math.round(mg)}, ${Math.round(mb)}, 0.78)`;
    tctx.fillText(lm.coords, lxPx + 8, lyPx + 8);
  }

  cachedTex = tex;
  return tex;
}

interface TopoCanvasProps {
  className?: string;
}

export function TopoCanvas({ className }: TopoCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const tex = getBakedTexture();
    if (!tex) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(parent.clientWidth * dpr));
      canvas.height = Math.max(1, Math.floor(parent.clientHeight * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    const draw = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      ctx.clearRect(0, 0, w, h);

      // Anchor to <main id="topo-anchor"> so every card on the page is a
      // pixel-aligned window cut out of one continuous seamless Yosemite sheet
      const anchor =
        document.getElementById("topo-anchor") ??
        document.getElementById("hero") ??
        parent;
      const anchorRect = anchor.getBoundingClientRect();
      const myRect = parent.getBoundingClientRect();

      const relX = myRect.left - anchorRect.left;
      const relY = myRect.top - anchorRect.top;

      const t = performance.now() / 1000;
      const drawW = Math.max(anchorRect.width * 1.18, 960);
      const drawH = drawW * (TEX_H / TEX_W);
      const maxPanX = Math.max(0, drawW - anchorRect.width);

      const mapX = -maxPanX * (Math.sin(t * 0.14) * 0.5 + 0.5);
      const driftY = Math.cos(t * 0.09) * 32;

      const startTile = Math.floor((relY - driftY) / drawH);
      const endTile = Math.floor((relY + h - driftY) / drawH);

      for (let tile = startTile; tile <= endTile; tile++) {
        const yPos = tile * drawH + driftY - relY;
        const flip = Math.abs(tile) % 2 === 1;
        ctx.save();
        if (flip) {
          ctx.translate(0, yPos + drawH);
          ctx.scale(1, -1);
          ctx.drawImage(tex, mapX - relX, 0, drawW, drawH);
        } else {
          ctx.drawImage(tex, mapX - relX, yPos, drawW, drawH);
        }
        ctx.restore();
      }

      // Soft left-side vignette so typography stays sharp
      const grad = ctx.createLinearGradient(0, 0, w, 0);
      grad.addColorStop(0, "rgba(8, 10, 14, 0.52)");
      grad.addColorStop(0.55, "rgba(8, 10, 14, 0.18)");
      grad.addColorStop(1, "rgba(8, 10, 14, 0.2)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className={className} />;
}
