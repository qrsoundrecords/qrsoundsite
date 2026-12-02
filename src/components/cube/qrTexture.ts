import * as THREE from "three";

/**
 * Full-face QR texture: white modules on a transparent background (finder
 * motifs in three corners, timing lines, seeded scatter). Tinted at runtime
 * by the material colour, so each wall gets its own section hue.
 * One texture per wall, cached for the app lifetime.
 */
const cache = new Map<number, THREE.CanvasTexture>();

const N = 25;

export function qrTexture(faceIndex: number): THREE.CanvasTexture {
  const hit = cache.get(faceIndex);
  if (hit) return hit;

  const px = 512;
  const cell = px / N;
  const canvas = document.createElement("canvas");
  canvas.width = px;
  canvas.height = px;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    let seed = (1789 + faceIndex * 7919) | 0;
    const rnd = () => {
      seed = (seed + 0x6d2b79f5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };

    ctx.clearRect(0, 0, px, px);
    ctx.fillStyle = "#ffffff";

    const inFinder = (c: number, r: number) =>
      (c < 7 && r < 7) || (c >= N - 7 && r < 7) || (c < 7 && r >= N - 7);

    for (let r = 0; r < N; r++) {
      for (let c = 0; c < N; c++) {
        if (inFinder(c, r)) continue;
        // timing lines
        if (r === 6 || c === 6) {
          if ((r === 6 ? c : r) % 2 === 0) ctx.fillRect(c * cell, r * cell, cell, cell);
          continue;
        }
        if (rnd() < 0.46) ctx.fillRect(c * cell, r * cell, cell, cell);
      }
    }

    // finder motifs: 7×7 ring with a 3×3 core
    const finder = (c0: number, r0: number) => {
      ctx.fillRect(c0 * cell, r0 * cell, 7 * cell, 7 * cell);
      ctx.clearRect((c0 + 1) * cell, (r0 + 1) * cell, 5 * cell, 5 * cell);
      ctx.fillRect((c0 + 2) * cell, (r0 + 2) * cell, 3 * cell, 3 * cell);
    };
    finder(0, 0);
    finder(N - 7, 0);
    finder(0, N - 7);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  cache.set(faceIndex, tex);
  return tex;
}
