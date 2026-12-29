"use client";

import { useEffect, useState } from "react";

export default function WatchTracker({ slug, episodes }: { slug: string; episodes: number }) {
  const storageKey = `watched:${slug}`;
  const [watched, setWatched] = useState<number[]>([]);
  const [confirmReset, setConfirmReset] = useState(false);

  // Page khulne ke baad browser se saved progress padho
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) ?? "[]");
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (Array.isArray(saved)) setWatched(saved.filter((n) => Number.isInteger(n) && n >= 1 && n <= episodes));
    } catch {
      // storage band ho to khaali se shuru karo
    }
  }, [storageKey, episodes]);

  const save = (next: number[]) => {
    setWatched(next);
    setConfirmReset(false);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      // save na ho paye to bhi page chalta rahe
    }
  };

  const toggle = (n: number) =>
    save(watched.includes(n) ? watched.filter((x) => x !== n) : [...watched, n]);

  const all = Array.from({ length: episodes }, (_, i) => i + 1);

  return (
    <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
      <h2 className="text-xl font-bold text-[var(--color-text)] mb-1">Watch tracker</h2>
      <p className="text-sm text-[var(--color-muted)] mb-3" aria-live="polite">
        {watched.length} of {episodes} watched. Tap an episode to mark it. Saved in this browser only.
      </p>
      <div
        role="progressbar"
        aria-label="Watch progress"
        aria-valuemin={0}
        aria-valuemax={episodes}
        aria-valuenow={watched.length}
        className="h-2 rounded-full bg-[var(--color-border)] overflow-hidden mb-4"
      >
        <div className="h-full bg-[var(--color-accent)]" style={{ width: `${(watched.length / episodes) * 100}%` }} />
      </div>
      <div className="flex flex-wrap gap-2 max-h-56 overflow-y-auto">
        {all.map((n) => {
          const on = watched.includes(n);
          return (
            <button
              key={n}
              type="button"
              aria-pressed={on}
              aria-label={`Episode ${n}`}
              onClick={() => toggle(n)}
              className={`w-11 h-11 rounded-lg border text-sm ${
                on
                  ? "bg-[var(--color-accent)] border-[var(--color-accent)] text-[#1a1310] font-semibold"
                  : "border-[var(--color-border)] text-[var(--color-text)]"
              }`}
            >
              {n}
            </button>
          );
        })}
      </div>
      {watched.length > 0 && (
        <button
          type="button"
          onClick={() => (confirmReset ? save([]) : setConfirmReset(true))}
          className="mt-4 text-sm underline text-[var(--color-muted)]"
        >
          {confirmReset ? "Tap again to clear progress" : "Reset progress"}
        </button>
      )}
    </section>
  );
}
