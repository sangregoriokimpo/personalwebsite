"use client";

import React, { useEffect, useRef } from "react";

interface ModelSpec {
  label: string;
  urls: string[];
  rot: (x: number, y: number, z: number) => [number, number, number];
}

// Loads the exact unmodified STL visual meshes directly from public/
const MODEL_SPECS: ModelSpec[] = [
  {
    label: "lotus - quality makes a kimpo",
    urls: [
      "/Water%20Lily%20or%20Lotus%20Flower%20-%202784270/files/Water_Lilly_-_White_Flower.stl",
      "/Water%20Lily%20or%20Lotus%20Flower%20-%202784270/files/Water_Lilly_-_Yellow_Stamen.stl",
    ],
    // Top-down open petals facing the viewer (+Z)
    rot: (x, y, z) => [x, y, z],
  },
  {
    label: "gundam - Robotics",
    urls: [
      "/typical%20gundam%20head%20part%20-%202874558/files/anttena.stl",
      "/typical%20gundam%20head%20part%20-%202874558/files/face_part.stl",
      "/typical%20gundam%20head%20part%20-%202874558/files/head_back.stl",
      "/typical%20gundam%20head%20part%20-%202874558/files/head_F.stl",
    ],
    // Face-on looking straight at the viewer
    rot: (x, y, z) => [x, y, z],
  },
  {
    label: "x37b - Astronautics",
    urls: ["/X37-B%203D%20model%20-%206389521/files/X-37B_Fixed.stl"],
    // Top-down full double-delta wingspan, nose pointing up (+Y)
    rot: (x, y, z) => [y, -x, z],
  },
  {
    label: "xb70 - Aerospace",
    urls: ["/xb70%20model%20-%207042044/files/my_xb70_v7.stl"],
    // Top-down full delta wingspan, nose pointing up (+Y)
    rot: (x, y, z) => [x, -y, z],
  },
];

const HOLD_SEC = 2.8;
const TRANS_SEC = 1.4;
const CYCLE_SEC = HOLD_SEC + TRANS_SEC;

const VERT_SRC = `
attribute vec3 aPos;
attribute vec3 aNorm;
uniform mat4 uMvp;
uniform mat3 uNormMat;
uniform float uMorph;
uniform float uDir;
uniform float uTime;
varying vec3 vNorm;
varying float vGrad;
void main() {
  // Smooth organic swirl-morph deformation between real unmodified STL meshes
  float s = uMorph;
  float r = length(aPos.xz) + 0.001;
  float angle = s * s * 3.8 * uDir * (1.25 - clamp(r * 0.65, 0.0, 0.9));
  float ca = cos(angle);
  float sa = sin(angle);
  vec3 swirled = vec3(
    aPos.x * ca - aPos.z * sa,
    aPos.y + sin(aPos.x * 4.5 + s * 6.2831) * s * 0.14 * uDir,
    aPos.x * sa + aPos.z * ca
  );
  // Pull smoothly toward a tight shared core sphere mid-morph so the next STL unfolds out of it
  vec3 core = normalize(aPos + vec3(0.0001)) * 0.52;
  vec3 morphed = mix(swirled, core, s * 0.72);

  vec4 p = uMvp * vec4(morphed, 1.0);
  gl_Position = p;
  vNorm = normalize(uNormMat * aNorm);
  // Map full 0..1 gradient across the model's width with a flashy animated sweep
  float raw = aPos.x * 0.65 + aPos.y * 0.25 + uTime * 0.72;
  vGrad = abs(mod(raw, 2.0) - 1.0);
}
`;

const FRAG_SRC = `
precision mediump float;
varying vec3 vNorm;
varying float vGrad;
uniform float uAlpha;

// Flashy electric cyan -> indigo -> violet -> hot magenta-pink gradient
vec3 raPalette(float t) {
  vec3 c0 = vec3(0.00, 0.90, 1.00); // electric cyan
  vec3 c1 = vec3(0.42, 0.45, 1.00); // vivid indigo
  vec3 c2 = vec3(0.76, 0.24, 1.00); // electric violet
  vec3 c3 = vec3(1.00, 0.16, 0.64); // hot pink
  if (t < 0.35) return mix(c0, c1, t / 0.35);
  if (t < 0.65) return mix(c1, c2, (t - 0.35) / 0.30);
  return mix(c2, c3, (t - 0.65) / 0.35);
}

void main() {
  vec3 n = normalize(vNorm);
  float front = abs(dot(n, normalize(vec3(0.32, 0.45, 0.84))));
  float rim = pow(1.0 - abs(n.z), 1.9);
  vec3 base = raPalette(vGrad);
  vec3 col = base * (0.58 + front * 0.58) + vec3(1.0, 0.96, 1.0) * rim * 0.42;
  gl_FragColor = vec4(clamp(col, 0.0, 1.0), uAlpha);
}
`;

function parseBinaryStl(buf: ArrayBuffer): Float32Array {
  const view = new DataView(buf);
  const count = view.getUint32(80, true);
  const out = new Float32Array(count * 9);
  for (let i = 0; i < count; i++) {
    const off = 84 + i * 50 + 12;
    for (let k = 0; k < 9; k++) {
      out[i * 9 + k] = view.getFloat32(off + k * 4, true);
    }
  }
  return out;
}

function parseAsciiStl(buf: ArrayBuffer): Float32Array {
  const text = new TextDecoder().decode(buf);
  const vals: number[] = [];
  const re = /vertex\s+([-\d.eE+]+)\s+([-\d.eE+]+)\s+([-\d.eE+]+)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text)) !== null) {
    vals.push(parseFloat(m[1]), parseFloat(m[2]), parseFloat(m[3]));
  }
  return new Float32Array(vals);
}

async function fetchModelBuffers(spec: ModelSpec): Promise<{
  positions: Float32Array;
  normals: Float32Array;
  vertexCount: number;
}> {
  const parts: Float32Array[] = [];
  let totalFloats = 0;

  for (const url of spec.urls) {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Failed to fetch ${url}`);
    const buf = await res.arrayBuffer();
    let raw: Float32Array;
    if (buf.byteLength >= 84) {
      const view = new DataView(buf);
      const expected = 84 + view.getUint32(80, true) * 50;
      raw = expected === buf.byteLength ? parseBinaryStl(buf) : parseAsciiStl(buf);
    } else {
      raw = parseAsciiStl(buf);
    }
    parts.push(raw);
    totalFloats += raw.length;
  }

  const positions = new Float32Array(totalFloats);
  let off = 0;
  let minX = Infinity, minY = Infinity, minZ = Infinity;
  let maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity;

  for (const part of parts) {
    for (let i = 0; i < part.length; i += 3) {
      const [x, y, z] = spec.rot(part[i], part[i + 1], part[i + 2]);
      positions[off++] = x;
      positions[off++] = y;
      positions[off++] = z;
      if (x < minX) minX = x; if (x > maxX) maxX = x;
      if (y < minY) minY = y; if (y > maxY) maxY = y;
      if (z < minZ) minZ = z; if (z > maxZ) maxZ = z;
    }
  }

  const cx = (minX + maxX) / 2;
  const cy = (minY + maxY) / 2;
  const cz = (minZ + maxZ) / 2;
  const half = Math.max(maxX - minX, maxY - minY, maxZ - minZ) / 2 || 1;
  for (let i = 0; i < positions.length; i += 3) {
    positions[i] = (positions[i] - cx) / half;
    positions[i + 1] = (positions[i + 1] - cy) / half;
    positions[i + 2] = (positions[i + 2] - cz) / half;
  }

  // Compute crisp per-triangle flat normals (preserves hard mecha edges & petal creases!)
  const normals = new Float32Array(positions.length);
  for (let i = 0; i < positions.length; i += 9) {
    const ux = positions[i + 3] - positions[i];
    const uy = positions[i + 4] - positions[i + 1];
    const uz = positions[i + 5] - positions[i + 2];
    const wx = positions[i + 6] - positions[i];
    const wy = positions[i + 7] - positions[i + 1];
    const wz = positions[i + 8] - positions[i + 2];
    let nx = uy * wz - uz * wy;
    let ny = uz * wx - ux * wz;
    let nz = ux * wy - uy * wx;
    const len = Math.hypot(nx, ny, nz) || 1;
    nx /= len; ny /= len; nz /= len;
    for (let k = 0; k < 3; k++) {
      normals[i + k * 3] = nx;
      normals[i + k * 3 + 1] = ny;
      normals[i + k * 3 + 2] = nz;
    }
  }

  return { positions, normals, vertexCount: positions.length / 3 };
}

function compileShader(gl: WebGLRenderingContext, type: number, src: string) {
  const s = gl.createShader(type)!;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  return s;
}

function makeMvp(yaw: number, pitch: number, aspect: number, scale: number) {
  const cy = Math.cos(yaw), sy = Math.sin(yaw);
  const cp = Math.cos(pitch), sp = Math.sin(pitch);

  // Model rotation: R = Rx(pitch) * Ry(yaw)
  const r00 = cy, r01 = 0, r02 = -sy;
  const r10 = sp * sy, r11 = cp, r12 = sp * cy;
  const r20 = cp * sy, r21 = -sp, r22 = cp * cy;

  const fov = 42 * (Math.PI / 180);
  const f = 1 / Math.tan(fov / 2);
  const near = 0.2, far = 20;
  const zOff = -3.4;

  const p00 = f / aspect;
  const p11 = f;
  const p22 = (far + near) / (near - far);
  const p32 = (2 * far * near) / (near - far);

  // Column-major 4x4 MVP
  const mvp = new Float32Array([
    p00 * r00 * scale, p11 * r10 * scale, p22 * r20 * scale, -r20 * scale,
    p00 * r01 * scale, p11 * r11 * scale, p22 * r21 * scale, -r21 * scale,
    p00 * r02 * scale, p11 * r12 * scale, p22 * r22 * scale, -r22 * scale,
    0, 0, p22 * zOff + p32, -zOff,
  ]);

  const normMat = new Float32Array([
    r00, r10, r20,
    r01, r11, r21,
    r02, r12, r22,
  ]);

  return { mvp, normMat };
}

function easeInOut(t: number) {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

interface GpuMesh {
  label: string;
  posBuf: WebGLBuffer;
  normBuf: WebGLBuffer;
  vertexCount: number;
}

export function MorphSculpture() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const labelRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { alpha: true, antialias: true });
    if (!gl) return;

    const prog = gl.createProgram()!;
    gl.attachShader(prog, compileShader(gl, gl.VERTEX_SHADER, VERT_SRC));
    gl.attachShader(prog, compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC));
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const aPos = gl.getAttribLocation(prog, "aPos");
    const aNorm = gl.getAttribLocation(prog, "aNorm");
    const uMvp = gl.getUniformLocation(prog, "uMvp");
    const uNormMat = gl.getUniformLocation(prog, "uNormMat");
    const uAlpha = gl.getUniformLocation(prog, "uAlpha");
    const uMorph = gl.getUniformLocation(prog, "uMorph");
    const uDir = gl.getUniformLocation(prog, "uDir");
    const uTime = gl.getUniformLocation(prog, "uTime");

    gl.enableVertexAttribArray(aPos);
    gl.enableVertexAttribArray(aNorm);
    gl.enable(gl.DEPTH_TEST);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = 0;
    let disposed = false;
    const gpuMeshes: GpuMesh[] = [];

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const maxDpr = window.innerWidth < 640 ? 1.5 : 2;
      const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
      const w = Math.max(1, Math.floor((parent.clientWidth || 320) * dpr));
      const h = Math.max(1, Math.floor((parent.clientHeight || 240) * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
    };

    resize();
    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    const drawMesh = (
      m: GpuMesh,
      yaw: number,
      pitch: number,
      scale: number,
      alpha: number,
      morph: number,
      dir: number,
      time: number
    ) => {
      const aspect = canvas.width / Math.max(1, canvas.height);
      const { mvp, normMat } = makeMvp(yaw, pitch, aspect, scale);
      gl.uniformMatrix4fv(uMvp, false, mvp);
      gl.uniformMatrix3fv(uNormMat, false, normMat);
      gl.uniform1f(uAlpha, alpha);
      gl.uniform1f(uMorph, morph);
      gl.uniform1f(uDir, dir);
      gl.uniform1f(uTime, time);

      gl.bindBuffer(gl.ARRAY_BUFFER, m.posBuf);
      gl.vertexAttribPointer(aPos, 3, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, m.normBuf);
      gl.vertexAttribPointer(aNorm, 3, gl.FLOAT, false, 0, 0);
      gl.drawArrays(gl.TRIANGLES, 0, m.vertexCount);
    };

    const startTime = performance.now();

    const render = () => {
      if (disposed || gpuMeshes.length === 0) return;
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

      const t = (performance.now() - startTime) / 1000;
      const total = gpuMeshes.length * CYCLE_SEC;
      const phase = t % total;
      const fromIdx = Math.floor(phase / CYCLE_SEC);
      const toIdx = (fromIdx + 1) % gpuMeshes.length;
      const inCycle = phase - fromIdx * CYCLE_SEC;

      const yaw = Math.sin(t * 0.52) * 0.24;
      const pitch = Math.sin(t * 0.36) * 0.14;

      if (inCycle <= HOLD_SEC || gpuMeshes.length === 1) {
        if (labelRef.current) labelRef.current.textContent = gpuMeshes[fromIdx].label;
        drawMesh(gpuMeshes[fromIdx], yaw, pitch, 1.18, 0.98, 0, 1, t);
      } else {
        const k = easeInOut((inCycle - HOLD_SEC) / TRANS_SEC);
        if (labelRef.current) {
          labelRef.current.textContent = k < 0.5 ? gpuMeshes[fromIdx].label : gpuMeshes[toIdx].label;
        }
        // Real GPU vertex swirl-morph: outgoing mesh coils into a shared core as the next STL unfolds out of it
        drawMesh(gpuMeshes[fromIdx], yaw + k * 0.45, pitch, 1.18, 1 - k, k, 1, t);
        gl.clear(gl.DEPTH_BUFFER_BIT);
        drawMesh(gpuMeshes[toIdx], yaw - (1 - k) * 0.45, pitch, 1.18, k, 1 - k, -1, t);
      }

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(render);
      }
    };

    // Load all real STL models in parallel — start rendering the very moment the
    // fastest model finishes (X-37B is 128 KB -> ~50ms!), then slot the rest in order
    let started = false;
    const loadedByOrder: (GpuMesh | null)[] = MODEL_SPECS.map(() => null);

    const rebuildOrder = () => {
      gpuMeshes.length = 0;
      for (const m of loadedByOrder) {
        if (m) gpuMeshes.push(m);
      }
    };

    MODEL_SPECS.forEach((spec, orderIdx) => {
      fetchModelBuffers(spec)
        .then((data) => {
          if (disposed) return;
          const posBuf = gl.createBuffer()!;
          gl.bindBuffer(gl.ARRAY_BUFFER, posBuf);
          gl.bufferData(gl.ARRAY_BUFFER, data.positions, gl.STATIC_DRAW);

          const normBuf = gl.createBuffer()!;
          gl.bindBuffer(gl.ARRAY_BUFFER, normBuf);
          gl.bufferData(gl.ARRAY_BUFFER, data.normals, gl.STATIC_DRAW);

          loadedByOrder[orderIdx] = {
            label: spec.label,
            posBuf,
            normBuf,
            vertexCount: data.vertexCount,
          };
          rebuildOrder();

          if (!started) {
            started = true;
            render();
          }
        })
        .catch((err) => {
          console.error(`[MorphSculpture] Failed to load ${spec.label}:`, err);
        });
    });

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      ro.disconnect();
      for (const m of gpuMeshes) {
        gl.deleteBuffer(m.posBuf);
        gl.deleteBuffer(m.normBuf);
      }
      gl.deleteProgram(prog);
    };
  }, []);

  return (
    <div className="flex w-full flex-col items-center gap-2">
      <div className="relative h-[38svh] max-h-[340px] w-full max-w-2xl sm:h-[56svh] sm:max-h-none">
        <canvas ref={canvasRef} className="h-full w-full" aria-hidden="true" />
      </div>
      <span
        ref={labelRef}
        className="ra-gradient-text px-2 text-center font-mono text-[11px] uppercase tracking-[0.18em] sm:text-xs sm:tracking-[0.2em]"
      >
        {MODEL_SPECS[0].label}
      </span>
    </div>
  );
}
