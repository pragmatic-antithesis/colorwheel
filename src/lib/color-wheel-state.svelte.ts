import { hsvToHex, normalizeHue } from '#lib/color/color.ts';
import { pointOnWheel, type WheelSelection, type WheelPoint } from '#lib/color/wheel-geometry.ts';

export const SCHEMES = {
  complementary: { label: 'Complementary (180)', offsets: [0, 180] },
  analogous: { label: 'Analogous (±30º', offsets: [-30, 0, 30] },
  triadic: { label: 'Triadic (120º)', offsets: [0, 120, 240] },
  tetradic: { label: 'Tetradic (90)', offsets: [0, 90, 180, 270] },
} as const ;

export type Scheme = keyof typeof SCHEMES;

export interface PaletteEntry {
  offset: number;
  hue: number;
  hex: string;
  point: WheelPoint;
}

export class ColorWheelState {
  hue = $state(30);
  saturation = $state(0.8);
  scheme = $state<Scheme>('complementary');
  tilt = $state(0);
  speed = $state(60);
  direction = $state<'counterclockwise' | 'clockwise'>('counterclockwise');
  spinRadius = $state<number | null>(null);
  spinning = $state(false);

  selectedHex = $derived(hsvToHex(this.hue + this.tilt, this.saturation));
  oppositeHex = $derived(hsvToHex(this.hue + 180, this.saturation));
  selectedPoint = $derived(pointOnWheel(this.hue, this.saturation));
  oppositePoint = $derived(pointOnWheel(this.hue + 180, this.saturation));

  palette = $derived(
    SCHEMES[this.scheme].offsets.map((offset): PaletteEntry => {
      const hue = normalizeHue(this.hue + offset + (offset === 0 ? this.tilt : 0));
      return {
        offset,
        hue,
        hex: hsvToHex(hue, this.saturation),
        point: pointOnWheel(hue, this.saturation),
      };
    })
  )

  select({ hue, saturation }: WheelSelection): void {
    this.saturation = saturation;
    if (hue !== null) this.hue = hue;
  }

  nudge(hueDelta: number, saturationDelta: number): void {
    this.hue = normalizeHue(this.hue + hueDelta);
    this.saturation = Math.min(1, Math.max(0, this.saturation + saturationDelta));
  }

  startSpin(): void {
    if (this.spinRadius !== null) this.saturation = this.spinRadius;
    this.spinning = true;
  }

  stopSpin(): void {
    this.spinning = false;
  }

  advance(seconds: number): void {
    const sign = this.direction === 'counterclockwise' ? 1 : -1;
    this.hue = normalizeHue(this.hue + sign * this.speed * seconds);
  }
}
