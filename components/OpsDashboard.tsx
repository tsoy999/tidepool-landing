"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { DAILY, SPOTS, type Spot, type SpotStatus } from "@/lib/ops-data";

type SortKey = "name" | "swimmers" | "waterTemp" | "lastCheck";
type Role = "Admin" | "Viewer";

const STATUS_STYLE: Record<SpotStatus, string> = {
  Open: "bg-kelp/15 text-kelp",
  Caution: "bg-buoy/25 text-ink",
  Closed: "bg-ink/10 text-ink/60",
};

function TrendChart() {
  const W = 720;
  const H = 220;
  const pad = { l: 44, r: 28, t: 16, b: 28 };
  const values = DAILY.map((d) => d.active);
  const min = Math.floor(Math.min(...values) / 100) * 100;
  const max = Math.ceil(Math.max(...values) / 100) * 100;
  const x = (i: number) => pad.l + (i / (DAILY.length - 1)) * (W - pad.l - pad.r);
  const y = (v: number) => pad.t + (1 - (v - min) / (max - min)) * (H - pad.t - pad.b);
  const line = DAILY.map((d, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(d.active).toFixed(1)}`).join(" ");
  const ticks = [min, (min + max) / 2, max];
  const [hover, setHover] = useState<number | null>(null);
  const h = hover ?? DAILY.length - 1;

  return (
    <div>
      <div className="flex items-baseline justify-between">
        <h2 className="font-display text-xl font-semibold">Daily active swimmers</h2>
        <p className="text-sm text-ink/60">
          {new Date(DAILY[h].day).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}:{" "}
          <span className="font-semibold text-ink tabular-nums">{DAILY[h].active.toLocaleString()}</span>
        </p>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 block h-auto w-full"
        role="img"
        aria-label="Daily active swimmers over the last 28 days, rising from about 1,000 to 1,300 with weekend peaks."
        onMouseLeave={() => setHover(null)}
      >
        {ticks.map((t) => (
          <g key={t}>
            <line x1={pad.l} x2={W - pad.r} y1={y(t)} y2={y(t)} stroke="#102226" strokeOpacity="0.08" />
            <text x={pad.l - 8} y={y(t) + 4} textAnchor="end" fontSize="11" fill="#102226" fillOpacity="0.55">
              {t.toLocaleString()}
            </text>
          </g>
        ))}
        <path d={line} fill="none" stroke="#0f3d47" strokeWidth="2.5" />
        <line x1={x(h)} x2={x(h)} y1={pad.t} y2={H - pad.b} stroke="#f2b705" strokeWidth="1.5" />
        <circle cx={x(h)} cy={y(DAILY[h].active)} r="5" fill="#f2b705" stroke="#0f3d47" strokeWidth="2" />
        {DAILY.map((d, i) => (
          <rect
            key={d.day}
            x={x(i) - (W - pad.l - pad.r) / DAILY.length / 2}
            y={pad.t}
            width={(W - pad.l - pad.r) / DAILY.length}
            height={H - pad.t - pad.b}
            fill="transparent"
            onMouseEnter={() => setHover(i)}
          />
        ))}
        {[0, 7, 14, 21, 27].map((i) => (
          <text key={i} x={x(i)} y={H - 8} textAnchor="middle" fontSize="11" fill="#102226" fillOpacity="0.55">
            {new Date(DAILY[i].day).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}
          </text>
        ))}
      </svg>
    </div>
  );
}

export default function OpsDashboard() {
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState("All regions");
  const [status, setStatus] = useState<SpotStatus | "All">("All");
  const [sort, setSort] = useState<{ key: SortKey; dir: 1 | -1 }>({ key: "swimmers", dir: -1 });
  const [role, setRole] = useState<Role>("Admin");
  const [spots, setSpots] = useState<Spot[]>(SPOTS);

  const regions = ["All regions", ...Array.from(new Set(SPOTS.map((s) => s.region)))];

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return spots
      .filter((s) => (region === "All regions" || s.region === region) && (status === "All" || s.status === status))
      .filter((s) => !q || s.name.toLowerCase().includes(q))
      .sort((a, b) => {
        const va = a[sort.key];
        const vb = b[sort.key];
        return (va < vb ? -1 : va > vb ? 1 : 0) * sort.dir;
      });
  }, [spots, query, region, status, sort]);

  const totals = useMemo(() => {
    const open = spots.filter((s) => s.status === "Open").length;
    const swimmers = spots.reduce((n, s) => n + s.swimmers, 0);
    const avgTemp = spots.reduce((n, s) => n + s.waterTemp, 0) / spots.length;
    return { open, swimmers, avgTemp };
  }, [spots]);

  function toggleSort(key: SortKey) {
    setSort((s) => (s.key === key ? { key, dir: (s.dir * -1) as 1 | -1 } : { key, dir: key === "name" ? 1 : -1 }));
  }

  function cycleStatus(id: string) {
    const order: SpotStatus[] = ["Open", "Caution", "Closed"];
    setSpots((all) =>
      all.map((s) => (s.id === id ? { ...s, status: order[(order.indexOf(s.status) + 1) % order.length] } : s)),
    );
  }

  const header = (key: SortKey, label: string, align = "text-left") => (
    <th scope="col" className={`px-4 py-3 font-medium ${align}`} aria-sort={sort.key === key ? (sort.dir === 1 ? "ascending" : "descending") : "none"}>
      <button onClick={() => toggleSort(key)} className="inline-flex items-center gap-1 hover:text-sea">
        {label}
        <span aria-hidden="true" className="text-xs">{sort.key === key ? (sort.dir === 1 ? "▲" : "▼") : ""}</span>
      </button>
    </th>
  );

  return (
    <div className="min-h-screen bg-foam lg:grid lg:grid-cols-[220px_1fr]">
      <aside className="bg-deep px-5 py-6 text-foam lg:min-h-screen">
        <Link href="/" className="font-display text-xl font-bold">tidepool <span className="font-normal text-mist">ops</span></Link>
        <nav className="mt-8 hidden space-y-1 text-sm lg:block" aria-label="Dashboard">
          {["Overview", "Spots", "Alerts", "Users", "Settings"].map((item, i) => (
            <a key={item} href="#" aria-current={i === 0 ? "page" : undefined} className={`block rounded-md px-3 py-2 ${i === 0 ? "bg-foam/10 text-foam" : "text-mist/80 hover:bg-foam/5"}`}>
              {item}
            </a>
          ))}
        </nav>
      </aside>

      <main className="px-5 py-6 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-3xl font-bold tracking-tight">Overview</h1>
            <p className="text-sm text-ink/60">Swim spots and activity, updated 24 Dec 2026, 07:00</p>
          </div>
          <label className="flex items-center gap-2 text-sm">
            Viewing as
            <select value={role} onChange={(e) => setRole(e.target.value as Role)} className="rounded-md border-2 border-ink/15 bg-white px-3 py-1.5">
              <option>Admin</option>
              <option>Viewer</option>
            </select>
          </label>
        </div>

        <dl className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-lg bg-white p-5"><dt className="text-sm text-ink/60">Open spots</dt><dd className="mt-1 font-display text-3xl font-bold tabular-nums">{totals.open} <span className="text-base font-normal text-ink/50">of {spots.length}</span></dd></div>
          <div className="rounded-lg bg-white p-5"><dt className="text-sm text-ink/60">Swimmers this week</dt><dd className="mt-1 font-display text-3xl font-bold tabular-nums">{totals.swimmers.toLocaleString()}</dd></div>
          <div className="rounded-lg bg-white p-5"><dt className="text-sm text-ink/60">Average water temperature</dt><dd className="mt-1 font-display text-3xl font-bold tabular-nums">{totals.avgTemp.toFixed(1)}°C</dd></div>
        </dl>

        <section className="mt-6 rounded-lg bg-white p-5">
          <TrendChart />
        </section>

        <section className="mt-6 rounded-lg bg-white">
          <div className="flex flex-wrap items-center gap-3 border-b-2 border-ink/5 p-4">
            <h2 className="mr-auto font-display text-xl font-semibold">Swim spots</h2>
            <label className="sr-only" htmlFor="spot-search">Search spots</label>
            <input id="spot-search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by name" className="w-44 rounded-md border-2 border-ink/15 px-3 py-1.5 text-sm" />
            <label className="sr-only" htmlFor="spot-region">Region</label>
            <select id="spot-region" value={region} onChange={(e) => setRegion(e.target.value)} className="rounded-md border-2 border-ink/15 bg-white px-3 py-1.5 text-sm">
              {regions.map((r) => <option key={r}>{r}</option>)}
            </select>
            <label className="sr-only" htmlFor="spot-status">Status</label>
            <select id="spot-status" value={status} onChange={(e) => setStatus(e.target.value as SpotStatus | "All")} className="rounded-md border-2 border-ink/15 bg-white px-3 py-1.5 text-sm">
              {["All", "Open", "Caution", "Closed"].map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm">
              <thead className="text-ink/60">
                <tr>
                  {header("name", "Spot")}
                  <th scope="col" className="px-4 py-3 text-left font-medium">Region</th>
                  <th scope="col" className="px-4 py-3 text-left font-medium">Status</th>
                  {header("swimmers", "Swimmers", "text-right")}
                  {header("waterTemp", "Water", "text-right")}
                  {header("lastCheck", "Last check", "text-right")}
                </tr>
              </thead>
              <tbody>
                {rows.map((s) => (
                  <tr key={s.id} className="border-t border-ink/5">
                    <th scope="row" className="px-4 py-3 text-left font-medium">
                      {s.name}
                      {s.lifeguard && <span className="ml-2 text-xs font-normal text-ink/50">lifeguard</span>}
                    </th>
                    <td className="px-4 py-3 text-ink/70">{s.region}</td>
                    <td className="px-4 py-3">
                      {role === "Admin" ? (
                        <button onClick={() => cycleStatus(s.id)} title="Change status" className={`rounded-full px-2.5 py-1 text-xs font-medium ${STATUS_STYLE[s.status]} hover:ring-2 hover:ring-sea/30`}>
                          {s.status}
                        </button>
                      ) : (
                        <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${STATUS_STYLE[s.status]}`}>{s.status}</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-right tabular-nums">{s.swimmers.toLocaleString()}</td>
                    <td className="px-4 py-3 text-right tabular-nums">{s.waterTemp.toFixed(1)}°C</td>
                    <td className="px-4 py-3 text-right tabular-nums text-ink/70">
                      {new Date(s.lastCheck).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}
                    </td>
                  </tr>
                ))}
                {rows.length === 0 && (
                  <tr><td colSpan={6} className="px-4 py-10 text-center text-ink/60">No spots match these filters. Clear the search or pick another region.</td></tr>
                )}
              </tbody>
            </table>
          </div>
          <p className="border-t-2 border-ink/5 px-4 py-3 text-xs text-ink/50">
            {role === "Admin" ? "Admins can click a status to change it." : "Viewers can see data but not change it."} Demo data, no backend.
          </p>
        </section>
      </main>
    </div>
  );
}
