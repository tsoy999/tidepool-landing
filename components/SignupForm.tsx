"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

type Errors = { email?: string; spot?: string };

const SPOTS = ["Gull Rock", "Pebble Cove", "North Pier", "Somewhere else"];

function validate(email: string, spot: string): Errors {
  const errors: Errors = {};
  if (!email.trim()) errors.email = "Enter your email so we can send your invite.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))
    errors.email = "This email is missing something — check for a typo.";
  if (!spot) errors.spot = "Pick the spot you swim at most.";
  return errors;
}

export default function SignupForm() {
  const [email, setEmail] = useState("");
  const [spot, setSpot] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const reduce = useReducedMotion();

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const found = validate(email, spot);
    setErrors(found);
    if (Object.keys(found).length) return;
    setStatus("sending");
    // Demo: no backend. Swap this for a real request (e.g. a Route Handler).
    await new Promise((r) => setTimeout(r, 700));
    setStatus("done");
  }

  return (
    <AnimatePresence mode="wait" initial={false}>
      {status === "done" ? (
        <motion.div
          key="done"
          initial={reduce ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-lg border-2 border-sea bg-white p-6"
          role="status"
        >
          <p className="font-display text-2xl font-semibold">You’re on the list.</p>
          <p className="mt-2 text-ink/75">
            We’ll email {email} when Tidepool opens at {spot}. Usually within two weeks.
          </p>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          onSubmit={onSubmit}
          noValidate
          exit={reduce ? undefined : { opacity: 0 }}
          className="grid gap-5"
        >
          <div>
            <label htmlFor="email" className="block font-medium">
              Email
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "email-error" : undefined}
              className="mt-2 w-full rounded-md border-2 border-ink/20 bg-white px-4 py-3 text-lg focus:border-sea focus:outline-none aria-[invalid=true]:border-red-700"
              placeholder="you@example.com"
            />
            {errors.email && (
              <p id="email-error" className="mt-2 text-sm text-red-800">
                {errors.email}
              </p>
            )}
          </div>

          <fieldset aria-describedby={errors.spot ? "spot-error" : undefined}>
            <legend className="font-medium">Where do you swim?</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {SPOTS.map((s) => (
                <label key={s} className="cursor-pointer">
                  <input
                    type="radio"
                    name="spot"
                    value={s}
                    checked={spot === s}
                    onChange={() => setSpot(s)}
                    className="peer sr-only"
                  />
                  <span className="inline-block rounded-full border-2 border-ink/20 px-4 py-2 transition-colors peer-checked:border-sea peer-checked:bg-sea peer-checked:text-foam peer-focus-visible:outline-3 peer-focus-visible:outline-buoy">
                    {s}
                  </span>
                </label>
              ))}
            </div>
            {errors.spot && (
              <p id="spot-error" className="mt-2 text-sm text-red-800">
                {errors.spot}
              </p>
            )}
          </fieldset>

          <button
            type="submit"
            disabled={status === "sending"}
            className="justify-self-start rounded-md bg-sea px-6 py-3 text-lg font-medium text-foam transition-colors hover:bg-deep disabled:opacity-60"
          >
            {status === "sending" ? "Joining…" : "Join the waitlist"}
          </button>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
