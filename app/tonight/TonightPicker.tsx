"use client";

import { useState } from "react";
import DramaCard from "@/components/DramaCard";
import { getAllDramas } from "@/lib/dramas";
import type { Drama } from "@/types/drama";

const MOODS: Record<string, string[]> = {
  "Make me laugh": ["Comedy"],
  "Give me romance": ["Romance"],
  "Keep me guessing": ["Mystery", "Thriller", "Crime"],
  "I want a good cry": ["Melodrama", "Family"],
  "Action and adventure": ["Action", "Adventure", "Military", "Wuxia"],
  "Another world": ["Fantasy", "Historical", "Xianxia", "Sci-Fi"],
  "Comfort watch": ["Slice of Life", "Friendship", "Youth", "Family"],
};

const LENGTHS: Record<string, [number, number]> = {
  "Any length": [0, Infinity],
  "Short (up to 12 episodes)": [1, 12],
  "Medium (13–24 episodes)": [13, 24],
  "Long (25+ episodes)": [25, Infinity],
};

const chip = (on: boolean) =>
  `px-4 py-2 rounded-full text-sm border transition-colors ${
    on
      ? "border-[var(--color-accent)] text-[var(--color-accent)]"
      : "border-[var(--color-border)] text-[var(--color-text)] bg-[var(--color-surface)]"
  }`;

function Choice({ label, options, value, onChange }: { label: string; options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <fieldset className="mb-5">
      <legend className="text-sm font-semibold text-[var(--color-text)] mb-2">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button key={o} type="button" aria-pressed={value === o} onClick={() => onChange(o)} className={chip(value === o)}>
            {o}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export default function TonightPicker() {
  const [mood, setMood] = useState("Make me laugh");
  const [length, setLength] = useState("Any length");
  const [country, setCountry] = useState("Any");
  const [picks, setPicks] = useState<Drama[] | null>(null);

  const suggest = () => {
    const [min, max] = LENGTHS[length];
    const matches = getAllDramas().filter(
      (d) =>
        d.genre.some((g) => MOODS[mood].includes(g)) &&
        (country === "Any" || d.category === country) &&
        (length === "Any length" || ((d.episodeCount ?? 0) >= min && (d.episodeCount ?? 0) <= max))
    );
    // Har click par alag teen dramas, pichhle wale baad mein
    const seen = new Set(picks?.map((d) => d.slug));
    const shuffled = matches
      .map((d) => ({ d, key: Math.random() + (seen.has(d.slug) ? 1 : 0) }))
      .sort((a, b) => a.key - b.key)
      .map((x) => x.d);
    setPicks(shuffled.slice(0, 3));
  };

  return (
    <div>
      <Choice label="Mood" options={Object.keys(MOODS)} value={mood} onChange={setMood} />
      <Choice label="Length" options={Object.keys(LENGTHS)} value={length} onChange={setLength} />
      <Choice label="Country" options={["Any", "Korean", "Chinese", "Turkish"]} value={country} onChange={setCountry} />

      <button type="button" onClick={suggest} className="px-6 py-3 rounded-xl font-semibold bg-[var(--color-accent)] text-[#1a1310]">
        {picks ? "Show me three more" : "Suggest dramas"}
      </button>

      <div aria-live="polite" className="mt-8">
        {picks?.length === 0 && (
          <p className="text-[var(--color-muted)]">Nothing matches all three choices. Try another length or country.</p>
        )}
        <div className="grid sm:grid-cols-3 gap-6">
          {picks?.map((d) => (
            <article key={d.slug}>
              <DramaCard drama={d} />
              <p className="mt-3 text-sm text-[var(--color-muted)]">{d.whyWatch || d.story}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
