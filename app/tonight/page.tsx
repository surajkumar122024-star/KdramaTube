import type { Metadata } from "next";
import TonightPicker from "./TonightPicker";

export const metadata: Metadata = {
  title: "What Should I Watch Tonight?",
  description: "Pick a mood, a length and a country, and get three Korean, Chinese or Turkish drama suggestions.",
  alternates: { canonical: "/tonight" },
};

export default function Page() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
      <h1 className="text-3xl sm:text-4xl font-bold text-[var(--color-text)] mb-2">What should I watch tonight?</h1>
      <p className="text-[var(--color-muted)] mb-8">Choose what you feel like. We&apos;ll suggest three dramas.</p>
      <TonightPicker />
    </div>
  );
}
