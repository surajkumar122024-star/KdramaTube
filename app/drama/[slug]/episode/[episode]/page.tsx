import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDramaBySlug } from "@/lib/dramas";
import { episodeReviews } from "@/lib/episodeReviews";

type Props = { params: Promise<{ slug: string; episode: string }> };

async function load(params: Props["params"]) {
  const { slug, episode } = await params;
  const drama = getDramaBySlug(slug);
  const number = Number(episode);
  const item = /^[1-9]\d*$/.test(episode) ? drama?.episodes?.[number - 1] : undefined;
  if (!drama || !item) notFound();
  return { drama, item, number, review: episodeReviews[`${slug}/${episode}`] };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { drama, item, number, review } = await load(params);
  return {
    title: review?.title ?? `${drama.title} Episode ${number}`,
    description: (review?.intro ?? item.summary ?? drama.description).slice(0, 155),
    alternates: { canonical: `/drama/${drama.slug}/episode/${number}` },
    // keep empty pages out of Google
    robots: review || item.summary ? undefined : { index: false },
  };
}

const h2 = "text-xl font-bold mt-10 mb-4";

export default async function EpisodePage({ params }: Props) {
  const { drama, item, number, review } = await load(params);

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 py-8 leading-7 text-[var(--color-text)]">
      <Link href={`/drama/${drama.slug}`} className="text-sm text-[var(--color-muted)] underline">
        Back to {drama.title}
      </Link>

      <h1 className="font-display text-2xl sm:text-3xl font-semibold leading-tight mt-6 mb-4">
        {review?.title ?? `${drama.title}: ${item.title}`}
      </h1>

      {!review ? (
        <p>{item.summary ?? "The summary for this episode is coming soon."}</p>
      ) : (
        <>
          <p>{review.intro}</p>

          <h2 className={h2}>Episode {number} Plot Summary</h2>
          {review.sections.map((s) => (
            <section key={s.heading} className="mb-6">
              <h3 className="text-lg font-semibold mb-2">{s.heading}</h3>
              <p>{s.text}</p>
            </section>
          ))}

          <h2 className={h2}>Episode {number} Highlights &amp; Review</h2>
          <ul className="list-disc pl-5 space-y-2">
            {review.highlights.map((h) => (
              <li key={h.label}>
                <strong>{h.label}:</strong> {h.text}
              </li>
            ))}
          </ul>

          <h2 className={h2}>Frequently Asked Questions</h2>
          {review.faqs.map((f) => (
            <div key={f.q} className="mb-4">
              <h3 className="font-semibold">{f.q}</h3>
              <p>{f.a}</p>
            </div>
          ))}
        </>
      )}
    </article>
  );
}
