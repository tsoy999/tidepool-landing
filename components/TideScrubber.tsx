"use client";

import { useId, useMemo, useState } from "react";
import { conditionsAt, formatHour, swimWindows, tideHeight } from "@/lib/tide";

const W = 960;
const H = 240;
const MAX_HEIGHT = 3.4;

const x = (hour: number) => (hour / 24) * W;
const y = (height: number) => H - 16 - (height / MAX_HEIGHT) * (H - 48);

function buildPaths() {
  const points: string[] = [];
  for (let h = 0; h <= 24; h += 0.1) {
    points.push(`${x(h).toFixed(1)},${y(tideHeight(h)).toFixed(1)}`);
  }
  const line = `M${points.join(" L")}`;
  const area = `${line} L${W},${H} L0,${H} Z`;
  return { line, area };
}

export default function TideScrubber() {
  const [hour, setHour] = useState(14.5);
  const id = useId();
  const { line, area } = useMemo(buildPaths, []);
  const windows = useMemo(() => swimWindows(), []);
  const c = conditionsAt(hour);

  const verdict = c.swimmable
    ? "Good window for a swim"
    : !c.daylight
      ? "Dark — wait for daylight"
      : c.height < 1.6
        ? "Too shallow over the rocks"
        : "Choppy — give it an hour";

  return (
    <div className="text-foam">
      <div className="relative">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="block h-auto w-full"
          role="img"
          aria-labelledby={`${id}-title`}
        >
          <title id={`${id}-title`}>
            Tide height across the day at Gull Rock. High water around 03:24 and 15:49.
          </title>
          <defs>
            <linearGradient id={`${id}-water`} x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#2f6b5f" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#082a31" stopOpacity="0.2" />
            </linearGradient>
          </defs>

          {windows.map(([a, b]) => (
            <rect
              key={a}
              x={x(a)}
              y={0}
              width={x(b) - x(a)}
              height={H}
              fill="#f2b705"
              opacity="0.12"
            />
          ))}

          {[0, 6, 12, 18, 24].map((h) => (
            <line
              key={h}
              x1={x(h)}
              x2={x(h)}
              y1={0}
              y2={H}
              stroke="#eef4f1"
              strokeOpacity="0.08"
            />
          ))}

          <path d={area} fill={`url(#${id}-water)`} />
          <path d={line} fill="none" stroke="#c9dbd5" strokeWidth="2" />

          <line
            x1={x(hour)}
            x2={x(hour)}
            y1={0}
            y2={H}
            stroke="#f2b705"
            strokeWidth="1.5"
          />
          <circle cx={x(hour)} cy={y(c.height)} r="7" fill="#f2b705" stroke="#082a31" strokeWidth="3" />
        </svg>

        <div className="mt-1 flex justify-between text-xs text-mist/70" aria-hidden="true">
          <span>00:00</span>
          <span>06:00</span>
          <span>12:00</span>
          <span>18:00</span>
          <span>24:00</span>
        </div>

        <label htmlFor={`${id}-range`} className="sr-only">
          Time of day
        </label>
        <input
          id={`${id}-range`}
          type="range"
          min={0}
          max={24}
          step={0.25}
          value={hour}
          onChange={(e) => setHour(Number(e.target.value))}
          aria-valuetext={`${formatHour(hour)}, tide ${c.height.toFixed(1)} metres`}
          className="scrubber"
        />
      </div>

      <dl className="mt-4 grid grid-cols-2 gap-x-8 gap-y-5 sm:grid-cols-4" aria-live="polite">
        <div>
          <dt className="text-sm text-mist/80">Time</dt>
          <dd className="font-display text-3xl tabular-nums">{formatHour(hour)}</dd>
        </div>
        <div>
          <dt className="text-sm text-mist/80">Tide</dt>
          <dd className="font-display text-3xl tabular-nums">{c.height.toFixed(1)} m</dd>
        </div>
        <div>
          <dt className="text-sm text-mist/80">Water</dt>
          <dd className="font-display text-3xl tabular-nums">{c.temp.toFixed(1)}°C</dd>
        </div>
        <div>
          <dt className="text-sm text-mist/80">Waves</dt>
          <dd className="font-display text-3xl tabular-nums">{c.wave.toFixed(1)} m</dd>
        </div>
      </dl>

      <p className="mt-5 flex items-center gap-3 text-lg">
        <span
          className={`inline-block h-3 w-3 rounded-full ${c.swimmable ? "bg-buoy" : "bg-mist/40"}`}
          aria-hidden="true"
        />
        {verdict}
      </p>
    </div>
  );
}
