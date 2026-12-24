// Mock data for the Tidepool Ops dashboard demo.

export type SpotStatus = "Open" | "Caution" | "Closed";

export type Spot = {
  id: string;
  name: string;
  region: string;
  status: SpotStatus;
  swimmers: number; // active this week
  waterTemp: number; // °C
  lastCheck: string; // ISO date
  lifeguard: boolean;
};

export const SPOTS: Spot[] = [
  { id: "s1", name: "Gull Rock", region: "North Coast", status: "Open", swimmers: 412, waterTemp: 12.4, lastCheck: "2026-12-24", lifeguard: true },
  { id: "s2", name: "Pebble Cove", region: "North Coast", status: "Open", swimmers: 286, waterTemp: 12.1, lastCheck: "2026-12-24", lifeguard: false },
  { id: "s3", name: "North Pier", region: "Harbour", status: "Caution", swimmers: 198, waterTemp: 11.6, lastCheck: "2026-12-23", lifeguard: true },
  { id: "s4", name: "Lantern Bay", region: "South Bay", status: "Open", swimmers: 351, waterTemp: 13.0, lastCheck: "2026-12-24", lifeguard: true },
  { id: "s5", name: "Seal Steps", region: "Harbour", status: "Closed", swimmers: 0, waterTemp: 11.2, lastCheck: "2026-12-22", lifeguard: false },
  { id: "s6", name: "Marram Dunes", region: "South Bay", status: "Open", swimmers: 167, waterTemp: 12.8, lastCheck: "2026-12-24", lifeguard: false },
  { id: "s7", name: "Black Rocks", region: "North Coast", status: "Caution", swimmers: 94, waterTemp: 11.9, lastCheck: "2026-12-23", lifeguard: false },
  { id: "s8", name: "Old Baths", region: "Harbour", status: "Open", swimmers: 238, waterTemp: 12.2, lastCheck: "2026-12-24", lifeguard: true },
  { id: "s9", name: "Kelp Point", region: "South Bay", status: "Open", swimmers: 121, waterTemp: 12.6, lastCheck: "2026-12-23", lifeguard: false },
];

// Daily active swimmers for the last 28 days (deterministic mock).
export const DAILY: { day: string; active: number }[] = Array.from({ length: 28 }, (_, i) => {
  const d = new Date(Date.UTC(2026, 10, 27 + i));
  const weekend = d.getUTCDay() === 0 || d.getUTCDay() === 6;
  const base = 980 + i * 9;
  const wave = Math.round(110 * Math.sin(i / 2.3));
  return {
    day: d.toISOString().slice(0, 10),
    active: base + wave + (weekend ? 260 : 0),
  };
});
