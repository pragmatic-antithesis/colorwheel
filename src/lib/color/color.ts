export type Rgb = readonly [r: number, g: number, b: number];

export function normalizeHue(hue: number): number {
  return ((hue % 360) + 360) % 360;
}

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value));
}

export function hsvToRgb(hue: number, saturation: number, value = 1): Rgb {
  const h = normalizeHue(hue);
  const s = clamp01(saturation);
  const v = clamp01(value);

  const c = v * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = v - c;

  let r: number;
  let g: number;
  let b: number;

  if (h < 60) [r, g, b] = [c, x, 0];
  else if (h < 120) [r, g, b] = [x, c, 0];
  else if (h < 180) [r, g, b] = [0, c, x];
  else if (h < 240) [r, g, b] = [0, x, c];
  else if (h < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];

  const to8Bit = (n: number) => Math.round((n + m) * 255);
  return [to8Bit(r), to8Bit(g), to8Bit(b)];
}

export function hsvToHex(hue: number, saturation: number, value = 1): string {
  const [r, g, b] = hsvToRgb(hue, saturation, value);
  const hex = (n: number) => n.toString(16).padStart(2, '0');
  return `#${hex(r)}${hex(g)}${hex(b)}`.toUpperCase();
}
