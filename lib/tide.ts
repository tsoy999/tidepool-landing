// A simple semidiurnal tide model for the demo.
// Real data would come from a tide API; the shape is close enough to read naturally.

export type Conditions = {
  hour: number;
  height: number; // metres above chart datum
  temp: number; // °C
  wave: number; // metres
  daylight: boolean;
  swimmable: boolean;
};

const PERIOD = 12.42; // hours between high tides
const FIRST_HIGH = 3.4; // hour of the first high tide

export function tideHeight(hour: number): number {
  return 1.7 + 1.35 * Math.cos((2 * Math.PI * (hour - FIRST_HIGH)) / PERIOD);
}

export function conditionsAt(hour: number): Conditions {
  const height = tideHeight(hour);
  const temp = 12.1 + 0.9 * Math.sin((Math.PI * (hour - 8)) / 12);
  const wave = 0.5 + 0.35 * Math.sin((Math.PI * (hour + 2)) / 9) ** 2;
  const daylight = hour >= 7.25 && hour <= 17.5;
  const swimmable = daylight && height >= 1.6 && wave <= 0.8;
  return { hour, height, temp, wave, daylight, swimmable };
}

export function formatHour(hour: number): string {
  const h = Math.floor(hour) % 24;
  const m = Math.round((hour - Math.floor(hour)) * 60);
  return `${String(h).padStart(2, "0")}:${String(m === 60 ? 0 : m).padStart(2, "0")}`;
}

/** Continuous stretches of the day that are good for a swim. */
export function swimWindows(step = 0.25): Array<[number, number]> {
  const windows: Array<[number, number]> = [];
  let start: number | null = null;
  for (let h = 0; h <= 24; h += step) {
    const ok = conditionsAt(h).swimmable;
    if (ok && start === null) start = h;
    if (!ok && start !== null) {
      windows.push([start, h - step]);
      start = null;
    }
  }
  if (start !== null) windows.push([start, 24]);
  return windows;
}
