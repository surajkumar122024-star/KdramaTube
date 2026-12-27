import Link from "next/link";
import type { Episode } from "@/types/drama";
import { episodeReviews } from "@/lib/episodeReviews";

interface EpisodeListProps {
  episodes: Episode[];
  dramaTitle: string;
  dramaSlug: string;
}

export default function EpisodeList({ episodes, dramaTitle, dramaSlug }: EpisodeListProps) {
  // Sirf wahi episodes dikhao jinka content likha hua hai
  const available = (episodes ?? [])
    .map((episode, index) => ({ episode, number: index + 1 }))
    .filter(({ episode, number }) => episode.summary || episodeReviews[`${dramaSlug}/${number}`]);
  if (available.length === 0) return null;

  return (
    <section aria-labelledby="episodes-heading">
      <h2
        id="episodes-heading"
        className="text-xl font-bold text-[var(--color-text)] mb-4 flex items-center gap-3"
      >
        <span className="w-1 h-6 rounded-full bg-[var(--color-accent)] block" aria-hidden="true" />
        Episodes
        <span className="text-[var(--color-muted)] text-sm font-normal">({available.length} of {episodes.length} available)</span>
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
        {available.map(({ episode, number }) => (
          <Link
            key={number}
            href={`/drama/${dramaSlug}/episode/${number}`}
            id={`episode-${number}`}
            aria-label={`Read about ${episode.title} of ${dramaTitle}`}
            className="group flex items-center gap-3 px-4 py-3 rounded-xl bg-[var(--color-surface)]/80 border border-[var(--color-border)] hover:border-[var(--color-accent)]/40"
          >
            {/* Episode number bubble */}
            <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-[var(--color-accent)]/15 border border-[var(--color-accent)]/30 flex items-center justify-center text-[var(--color-accent)] text-sm font-bold group-hover:bg-[var(--color-accent)] group-hover:text-[#1a1310] transition-all duration-200">
              {number}
            </div>

            <span className="text-[var(--color-text)] text-sm font-medium group-hover:text-[var(--color-text)] transition-colors flex-1 truncate">
              {episode.title}
            </span>

            {/* Play icon */}
            <svg
              className="w-4 h-4 text-[var(--color-muted)] group-hover:text-[var(--color-accent)] flex-shrink-0 transition-colors"
              viewBox="0 0 16 16"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M5 3.5l4.5 4.5-4.5 4.5V3.5z" />
            </svg>
          </Link>
        ))}
      </div>
    </section>
  );
}
