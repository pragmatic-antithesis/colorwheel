import { hsvToRgb } from '#lib/color/color.ts';

const WHEEL_SIZE = 512;

/** Paint the HSV wheel onto a canvas. Idempotent; safe to call on mount. */
export function renderColorWheel(canvas: HTMLCanvasElement): void {
  const size = WHEEL_SIZE;
  canvas.width = size;
  canvas.height = size;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const image = ctx.createImageData(size, size);
  const center = size / 2;
  const maxRadius = size / 2;

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = (y * size + x) * 4;
      const dx = x + 0.5 - center;
      const dy = center - (y + 0.5);
      const distance = Math.hypot(dx, dy);

      if (distance > maxRadius) {
        image.data[i + 3] = 0;
        continue;
      }

      const saturation = distance / maxRadius;
      const hue = (Math.atan2(dy, dx) * 180) / Math.PI;
      const [r, g, b] = hsvToRgb(hue, saturation);

      image.data[i] = r;
      image.data[i + 1] = g;
      image.data[i + 2] = b;
      image.data[i + 3] = 255;
    }
  }

  ctx.putImageData(image, 0, 0);
}
