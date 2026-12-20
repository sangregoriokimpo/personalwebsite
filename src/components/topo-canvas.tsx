"use client";

import React, { useEffect, useRef } from "react";

const TEX_W = 1868;
const TEX_H = 1328;
const TOPO_SRC = "/yosemite-topo.webp";
const LAT_MIN = 37.7;
const LAT_MAX = 37.79;
const LON_MIN = -119.66;
const LON_MAX = -119.5;

let sharedImg: HTMLImageElement | null = null;
let sharedLoaded = false;
const listeners = new Set<() => void>();

function ensureImage(onLoad: () => void): HTMLImageElement | null {
  if (typeof window === "undefined") return null;
  if (!sharedImg) {
    const img = new Image();
    img.decoding = "async";
    img.src = TOPO_SRC;
    img.onload = () => {
      sharedLoaded = true;
      listeners.forEach((cb) => cb());
      listeners.clear();
    };
    sharedImg = img;
  }
  if (sharedLoaded) return sharedImg;
  listeners.add(onLoad);
  return null;
}

interface TopoCanvasProps {
  className?: string;
  showCompass?: boolean;
}

export function TopoCanvas({ className, showCompass = false }: TopoCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const needleRef = useRef<SVGGElement | null>(null);
  const hdgRef = useRef<HTMLSpanElement | null>(null);
  const coordRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = 0;
    let disposed = false;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(parent.clientWidth * dpr));
      canvas.height = Math.max(1, Math.floor(parent.clientHeight * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      if (disposed) return;
      const img = sharedLoaded ? sharedImg : null;
      if (!img) return;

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

      if (showCompass) {
        // Camera velocity over the map (opposite of image translation)
        const vx = maxPanX * 0.5 * 0.14 * Math.cos(t * 0.14);
        const vy = 32 * 0.09 * Math.sin(t * 0.09);
        const deg = ((Math.atan2(vx, -vy) * 180) / Math.PI + 360) % 360;
        if (needleRef.current) {
          needleRef.current.setAttribute(
            "transform",
            `rotate(${deg.toFixed(1)} 18 18)`
          );
        }
        if (hdgRef.current) {
          hdgRef.current.textContent = `${String(Math.round(deg)).padStart(
            3,
            "0"
          )}°`;
        }
        if (coordRef.current) {
          const u = Math.max(0, Math.min(1, (relX - mapX + w * 0.5) / drawW));
          const rawTileY = (relY - driftY + h * 0.5) / drawH;
          const tileIdx = Math.floor(rawTileY);
          let v = rawTileY - tileIdx;
          if (Math.abs(tileIdx) % 2 === 1) v = 1 - v;
          v = Math.max(0, Math.min(1, v));
          const lat = LAT_MAX - v * (LAT_MAX - LAT_MIN);
          const lon = LON_MIN + u * (LON_MAX - LON_MIN);
          coordRef.current.textContent = `${lat.toFixed(4)}°N ${Math.abs(
            lon
          ).toFixed(4)}°W`;
        }
      }

      const startTile = Math.floor((relY - driftY) / drawH);
      const endTile = Math.floor((relY + h - driftY) / drawH);

      for (let tile = startTile; tile <= endTile; tile++) {
        const yPos = tile * drawH + driftY - relY;
        const flip = Math.abs(tile) % 2 === 1;
        ctx.save();
        if (flip) {
          ctx.translate(0, yPos + drawH);
          ctx.scale(1, -1);
          ctx.drawImage(img, mapX - relX, 0, drawW, drawH);
        } else {
          ctx.drawImage(img, mapX - relX, yPos, drawW, drawH);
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

    const start = () => {
      if (disposed) return;
      resize();
      draw();
    };

    resize();
    const ro = new ResizeObserver(() => {
      resize();
      if (prefersReducedMotion) draw();
    });
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    if (ensureImage(start)) {
      draw();
    }

    return () => {
      disposed = true;
      listeners.delete(start);
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [showCompass]);

  return (
    <>
      <canvas ref={canvasRef} aria-hidden="true" className={className} />
      {showCompass && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-5 top-4 z-20 flex items-center gap-2.5 font-mono text-[10px] tracking-[0.12em]"
        >
          <div className="flex flex-col items-end leading-tight">
            <span className="text-zinc-400">
              HDG{" "}
              <span ref={hdgRef} className="ra-gradient-text tabular-nums">
                090°
              </span>
            </span>
            <span
              ref={coordRef}
              className="ra-gradient-text text-[9.5px] tabular-nums tracking-[0.06em]"
            >
              37.7450°N 119.5800°W
            </span>
          </div>
          <svg
            viewBox="0 0 36 36"
            className="size-8 shrink-0"
            fill="none"
          >
            <defs>
              <linearGradient id="topo-compass-grad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#3db8f5" />
                <stop offset="45%" stopColor="#8b9cf8" />
                <stop offset="70%" stopColor="#b085f0" />
                <stop offset="100%" stopColor="#f26cb4" />
              </linearGradient>
            </defs>
            <circle
              cx="18"
              cy="18"
              r="15"
              stroke="rgba(255,255,255,0.16)"
              strokeWidth="1"
            />
            <line x1="18" y1="3" x2="18" y2="6.5" stroke="rgba(255,255,255,0.45)" strokeWidth="1" />
            <line x1="18" y1="29.5" x2="18" y2="33" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
            <line x1="3" y1="18" x2="6.5" y2="18" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
            <line x1="29.5" y1="18" x2="33" y2="18" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
            <g ref={needleRef} transform="rotate(90 18 18)">
              <polygon points="18,6 20.6,18 15.4,18" fill="url(#topo-compass-grad)" />
              <polygon points="18,30 20.2,18 15.8,18" fill="rgba(255,255,255,0.22)" />
            </g>
            <circle cx="18" cy="18" r="1.6" fill="#06080d" stroke="rgba(255,255,255,0.65)" strokeWidth="0.9" />
          </svg>
        </div>
      )}
    </>
  );
}
