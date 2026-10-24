import { normalizeHue } from '#lib/color/color.ts';

export interface WheelPoint { x: number; y: number; }
export interface WheelRect { left: number; top: number; width: number; height: number; }
export interface WheelSelection { hue: number | null; saturation: number; }

export function pointOnWheel(angle: number, radius: number): WheelPoint {
  const radians = (angle * Math.PI) / 180;
  return {
    x: 50 + 50 * radius * Math.cos(radians),
    y: 50 - 50 * radius * Math.sin(radians),
  };
}

export function pointerToWheelSelection(
  clientX: number,
  clientY: number,
  rect: WheelRect,
): WheelSelection | null {
  const x = (clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
  const y = (clientY - (rect.top + rect.height / 2)) / (rect.height / 2);

  const saturation = Math.hypot(x, y);
  if (saturation > 1) return null;
  if (saturation < 0.002) return { hue: null, saturation: 0 };

  const angle = (Math.atan2(-y, x) * 180) / Math.PI;
  return { hue: normalizeHue(Math.round(angle)), saturation };
}
