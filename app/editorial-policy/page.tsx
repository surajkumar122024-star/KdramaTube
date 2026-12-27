import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Editorial Policy",
  description: "How DramaVerse chooses, writes and corrects its content.",
  alternates: { canonical: "/editorial-policy" },
};

export default function Page() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-[var(--color-text)]">
      <h1 className="text-3xl sm:text-4xl font-bold mb-2">Editorial Policy</h1>
      <p className="text-sm text-[var(--color-muted)] mb-8">Last updated: December 2026</p>
      <p className="mb-4 leading-relaxed">
        This policy describes the standards we work toward.
      </p>
      <h2 className="text-xl font-semibold mt-8 mb-3">What we publish</h2>
      <p className="mb-4 leading-relaxed">
        Drama descriptions, cast information, release information, recommendations and links to official viewing platforms.
      </p>
      <h2 className="text-xl font-semibold mt-8 mb-3">Accuracy</h2>
      <p className="mb-4 leading-relaxed">
        We aim to use official announcements and reliable public sources. We do not present rumours as confirmed news.
      </p>
      <h2 className="text-xl font-semibold mt-8 mb-3">Independence</h2>
      <p className="mb-4 leading-relaxed">
        The site carries advertising. Advertising is separate from editorial content.
      </p>
      <h2 className="text-xl font-semibold mt-8 mb-3">Corrections</h2>
      <p className="mb-4 leading-relaxed">
        If something is wrong, email <a className="underline text-[var(--color-accent)]" href="mailto:DramaVerse@gmail.com">DramaVerse@gmail.com</a> with the page link and, if possible, a source. We will correct verified errors.
      </p>
    </div>
  );
}
