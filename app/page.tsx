import TideScrubber from "@/components/TideScrubber";
import SignupForm from "@/components/SignupForm";
import Link from "next/link";

const FEATURES = [
  {
    title: "The window, not the forecast",
    body: "Tidepool reads tide, swell and daylight together and marks the hours worth getting in. You check one line, not three apps.",
  },
  {
    title: "Water temperature from the buoy",
    body: "Readings come from the nearest sensor buoy every 30 minutes, so you know whether it’s a 10-minute dip or a proper swim.",
  },
  {
    title: "A nudge before the tide turns",
    body: "Set a spot and a minimum depth. We’ll send one notification the evening before a good morning — never more.",
  },
];

const PLANS = [
  {
    name: "Free",
    price: "$0",
    note: "One spot, today’s conditions",
    items: ["Tide and waves for one spot", "Today’s swim window", "Water temperature"],
  },
  {
    name: "Plus",
    price: "$3",
    note: "per month, cancel anytime",
    items: [
      "Unlimited spots",
      "7-day swim windows",
      "Evening-before notifications",
      "Share a swim plan with friends",
    ],
  },
];

const FAQ = [
  {
    q: "Which beaches does Tidepool cover?",
    a: "Any coastal spot within 40 km of a tide station and a sensor buoy. Drop a pin on the map and we’ll tell you if it’s covered.",
  },
  {
    q: "How accurate are the swim windows?",
    a: "Tide times are accurate to a few minutes. Waves and temperature are forecasts, so treat the window as a guide and look at the water when you arrive.",
  },
  {
    q: "Does it work for surfing or diving?",
    a: "Not yet. The thresholds are tuned for swimmers: enough depth over the rocks, small waves, daylight.",
  },
];

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-10 focus:rounded focus:bg-buoy focus:px-3 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>

      <header className="bg-deep text-foam">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <a href="#" className="font-display text-2xl font-bold tracking-tight">
            tidepool
          </a>
          <div className="flex items-center gap-6 text-sm">
            <a href="#features" className="hidden hover:text-buoy sm:inline">
              How it works
            </a>
            <a href="#pricing" className="hidden hover:text-buoy sm:inline">
              Pricing
            </a>
            <a
              href="#join"
              className="rounded-md bg-buoy px-4 py-2 font-medium text-ink hover:bg-foam"
            >
              Join the waitlist
            </a>
          </div>
        </nav>
      </header>

      <main id="main">
        <section className="bg-deep pb-20 pt-10 text-foam sm:pt-16">
          <div className="mx-auto max-w-6xl px-6">
            <h1 className="max-w-3xl font-display text-5xl font-bold leading-[0.95] tracking-tight sm:text-7xl">
              Know the water before you go.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-mist">
              Drag along today’s tide at Gull Rock. The yellow bands are the hours Tidepool
              would tell you to swim.
            </p>

            <div className="mt-12">
              <TideScrubber />
            </div>
          </div>
        </section>

        <section id="features" className="mx-auto max-w-6xl px-6 py-24">
          <h2 className="max-w-2xl font-display text-4xl font-bold tracking-tight sm:text-5xl">
            Built for people who swim before work.
          </h2>
          <div className="mt-14 grid gap-12 md:grid-cols-3">
            {FEATURES.map((f) => (
              <div key={f.title} className="border-t-2 border-sea pt-6">
                <h3 className="font-display text-2xl font-semibold">{f.title}</h3>
                <p className="mt-3 max-w-prose leading-relaxed text-ink/75">{f.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="pricing" className="bg-mist/50 py-24">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
              Pricing
            </h2>
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {PLANS.map((p, i) => (
                <div
                  key={p.name}
                  className={
                    i === 1
                      ? "rounded-xl bg-sea p-8 text-foam"
                      : "rounded-xl border-2 border-sea/30 bg-foam p-8"
                  }
                >
                  <h3 className="font-display text-2xl font-semibold">{p.name}</h3>
                  <p className="mt-4">
                    <span className="font-display text-5xl font-bold">{p.price}</span>{" "}
                    <span className={i === 1 ? "text-mist" : "text-ink/65"}>{p.note}</span>
                  </p>
                  <ul className="mt-6 space-y-2">
                    {p.items.map((it) => (
                      <li key={it} className="flex gap-3">
                        <span
                          className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${i === 1 ? "bg-buoy" : "bg-sea"}`}
                          aria-hidden="true"
                        />
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-3xl px-6 py-24">
          <h2 className="font-display text-4xl font-bold tracking-tight">Questions</h2>
          <div className="mt-8 divide-y-2 divide-sea/15 border-y-2 border-sea/15">
            {FAQ.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer items-center justify-between gap-6 text-lg font-medium">
                  {f.q}
                  <span
                    className="text-2xl leading-none text-sea transition-transform group-open:rotate-45"
                    aria-hidden="true"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 max-w-prose leading-relaxed text-ink/75">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="join" className="border-t-2 border-sea/15">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-2">
            <div>
              <h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
                Get in early.
              </h2>
              <p className="mt-4 max-w-md text-lg text-ink/75">
                We’re opening spot by spot. Tell us where you swim and we’ll invite you when
                it’s covered.
              </p>
            </div>
            <SignupForm />
          </div>
        </section>
      </main>

      <footer className="bg-deep py-10 text-sm text-mist">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 sm:flex-row sm:justify-between">
          <p>Tidepool is a fictional product made as a portfolio demo.</p>
          <p>
            More demos: <Link href="/dashboard" className="underline hover:text-buoy">Ops dashboard</Link> ·{" "}
            <Link href="/shop" className="underline hover:text-buoy">Store</Link>
          </p>
        </div>
      </footer>
    </>
  );
}
