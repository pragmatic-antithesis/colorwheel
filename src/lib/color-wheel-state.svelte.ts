import { hsvToHex } from '#lib/color/color.ts';
import { pointOnWheel, type WheelSelection } from '#lib/color/wheel-geometry.ts';

export type Scheme = 'complementary' | 'analogous' | 'triadic' | 'tetradic';

export interface PaletteEntry {
  hue: number;
  hex: string;
}

export class ColorWheelState {
  hue = $state(30);
  saturation = $state(0.8);
  scheme = $state<Scheme>('complementary');

  oppositeHue = $derived((this.hue + 180) % 360);
  selectedHex = $derived(hsvToHex(this.hue, this.saturation));
  oppositeHex = $derived(hsvToHex(this.oppositeHue, this.saturation));
  selectedPoint = $derived(pointOnWheel(this.hue, this.saturation));
  oppositePoint = $derived(pointOnWheel(this.oppositeHue, this.saturation));

  /** Hue offsets (degrees from the selected hue) for each scheme. */
  readonly schemeHues = $derived.by((): number[] => {
    const h = this.hue;
    switch (this.scheme) {
      case 'complementary':
        return [h, (h + 180) % 360];
      case 'analogous':
        return [(h + 330) % 360, h, (h + 30) % 360];
      case 'triadic':
        return [h, (h + 120) % 360, (h + 240) % 360];
      case 'tetradic':
        return [h, (h + 90) % 360, (h + 180) % 360, (h + 270) % 360];
    }
  });

  readonly palette = $derived(
    this.schemeHues.map((hue): PaletteEntry => ({
      hue,
      hex: hsvToHex(hue, this.saturation),
    })),
  );

  select({ hue, saturation }: WheelSelection): void {
    this.saturation = saturation;
    if (hue !== null) this.hue = hue;
  }
}
