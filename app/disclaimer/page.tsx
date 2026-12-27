import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: "What DramaVerse is, and the limits of the information on it.",
  alternates: { canonical: "/disclaimer" },
};

export default function Page() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-[var(--color-text)]">
      <h1 className="text-3xl sm:text-4xl font-bold mb-2">Disclaimer</h1>
      <p className="text-sm text-[var(--color-muted)] mb-8">Last updated: December 2026</p>
      <p className="mb-4 leading-relaxed">
        DramaVerse is an independent discovery and information site for Korean, Chinese and Turkish dramas.
      </p>
      <h2 className="text-xl font-semibold mt-8 mb-3">No hosting or streaming</h2>
      <p className="mb-4 leading-relaxed">
        We do not host or stream drama episodes. Trailers are embedded from YouTube, and viewing links point to third-party streaming platforms.
      </p>
      <h2 className="text-xl font-semibold mt-8 mb-3">Accuracy</h2>
      <p className="mb-4 leading-relaxed">
        Release dates, episode counts, cast, ratings and availability may be incomplete or out of date. Ratings are indicative only and are not collected from user votes on this site. Please check the official platform before relying on any detail.
      </p>
      <h2 className="text-xl font-semibold mt-8 mb-3">Ownership and affiliation</h2>
      <p className="mb-4 leading-relaxed">
        Titles, posters, photographs, trailers and trademarks belong to their respective owners. DramaVerse is not affiliated with or endorsed by any studio, broadcaster, actor or streaming service.
      </p>
      <h2 className="text-xl font-semibold mt-8 mb-3">Corrections</h2>
      <p className="mb-4 leading-relaxed">
        To report an error, email <a className="underline text-[var(--color-accent)]" href="mailto:DramaVerse@gmail.com">DramaVerse@gmail.com</a>.
      </p>
    </div>
  );
}
