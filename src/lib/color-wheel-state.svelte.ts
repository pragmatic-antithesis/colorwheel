import { hsvToHex } from '#lib/color/color.ts';
import { pointOnWheel, type WheelSelection } from '#lib/color/wheel-geometry.ts';

export class ColorWheelState {
  hue = $state(30);
  saturation = $state(0.8);

  oppositeHue = $derived((this.hue + 180) % 360);
  selectedHex = $derived(hsvToHex(this.hue, this.saturation));
  oppositeHex = $derived(hsvToHex(this.oppositeHue, this.saturation));

  selectedPoint = $derived(pointOnWheel(this.hue, this.saturation));
  oppositePoint = $derived(pointOnWheel(this.oppositeHue, this.saturation));

  select({ hue, saturation }: WheelSelection): void {
    this.saturation = saturation;
    if (hue !== null) this.hue = hue;
  }
}
