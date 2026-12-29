"use client";

import { useState } from "react";

export default function BingeCalculator({ episodes }: { episodes: number }) {
  const [perDay, setPerDay] = useState(2);
  const days = Math.ceil(episodes / perDay);

  return (
    <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
      <h2 className="text-xl font-bold text-[var(--color-text)] mb-3">Binge calculator</h2>
      <p className="text-sm text-[var(--color-muted)] mb-2">Episodes per day</p>
      <div className="flex flex-wrap gap-2 mb-4">
        {[1, 2, 3, 4, 6].map((n) => (
          <button
            key={n}
            type="button"
            aria-pressed={perDay === n}
            onClick={() => setPerDay(n)}
            className={`w-11 h-11 rounded-full border text-sm ${
              perDay === n
                ? "border-[var(--color-accent)] text-[var(--color-accent)]"
                : "border-[var(--color-border)] text-[var(--color-text)]"
            }`}
          >
            {n}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="text-[var(--color-text)]">
        All {episodes} episodes take about <strong>{days} {days === 1 ? "day" : "days"}</strong>.
      </p>
    </section>
  );
}
