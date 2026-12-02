import * as THREE from "three";

/**
 * Button-plate textures for the speaker walls. The plate border and label are
 * drawn white-on-transparent so the material tint (section colour) can colour
 * them at runtime. Textures are cached per label — six faces, six textures.
 */
const cache = new Map<string, THREE.CanvasTexture>();

function roundRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function labelTexture(text: string): THREE.CanvasTexture {
  const hit = cache.get(text);
  if (hit) return hit;

  const w = 512;
  const h = 96;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.clearRect(0, 0, w, h);

    // plate border
    const pad = 6;
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 4;
    ctx.beginPath();
    roundRectPath(ctx, pad, pad, w - pad * 2, h - pad * 2, 16);
    ctx.stroke();

    // tiny QR finder motifs flanking the label
    const drawFinder = (cx: number) => {
      const s = 16;
      ctx.lineWidth = 3;
      ctx.strokeRect(cx - s / 2, h / 2 - s / 2, s, s);
      ctx.fillRect(cx - 3, h / 2 - 3, 6, 6);
    };
    drawFinder(44);
    drawFinder(w - 44);

    // label
    ctx.fillStyle = "#ffffff";
    ctx.font = `700 42px "Space Grotesk", "IBM Plex Mono", ui-monospace, monospace`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const c2d = ctx as CanvasRenderingContext2D & { letterSpacing?: string };
    c2d.letterSpacing = "8px";
    ctx.fillText(text.toUpperCase(), w / 2, h / 2 + 2);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  cache.set(text, tex);
  return tex;
}
