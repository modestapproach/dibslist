"use client";

import { useEffect, useRef, useState } from "react";

// Live transaction count source. Expected JSON response: { "count": 123 }
// where count is the number of completed dibslist transactions. Until that
// backend exists, leave NEXT_PUBLIC_STATS_URL unset and bump
// NEXT_PUBLIC_LANDFILL_COUNT at deploy time instead.
const STATS_URL = process.env.NEXT_PUBLIC_STATS_URL;
const SEED_COUNT = Number(process.env.NEXT_PUBLIC_LANDFILL_COUNT) || 0;
const POLL_MS = 30_000;

export default function LandfillCounter() {
  const [target, setTarget] = useState(SEED_COUNT);
  const [shown, setShown] = useState(0);
  const shownRef = useRef(0);

  // Tick the displayed number up to the target whenever it changes.
  useEffect(() => {
    const from = shownRef.current;
    if (from === target) return;
    const start = performance.now();
    const duration = Math.min(2000, 400 + Math.abs(target - from) * 40);
    let raf = 0;
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const value = Math.round(from + (target - from) * eased);
      shownRef.current = value;
      setShown(value);
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target]);

  useEffect(() => {
    if (!STATS_URL) return;
    let cancelled = false;
    const load = async () => {
      try {
        const res = await fetch(STATS_URL, { cache: "no-store" });
        if (!res.ok) return;
        const data = await res.json();
        if (!cancelled && Number.isFinite(data.count)) {
          setTarget(Math.max(SEED_COUNT, Math.floor(data.count)));
        }
      } catch {
        // network hiccup — keep the last known count
      }
    };
    load();
    const id = setInterval(load, POLL_MS);
    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, []);

  return (
    <div className="counter" aria-live="polite">
      <span className="counter-number">{shown.toLocaleString("en-US")}</span>{" "}
      landfill items avoided
    </div>
  );
}
