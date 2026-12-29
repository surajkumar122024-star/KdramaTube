import type { Metadata } from "next";
import Link from "next/link";
import { getAllDramas } from "@/lib/dramas";

export const metadata: Metadata = {
  title: "New to K-Dramas? A Beginner's Guide",
  description: "Where to start with Korean dramas, picked by what you already enjoy, plus simple tips for first-time viewers.",
  alternates: { canonical: "/beginners" },
};

const STARTERS = [
  { taste: "Romance", picks: [["crash-landing-on-you", "Big romance with comedy and suspense. A forbidden love across the North and South Korean border."], ["queen-of-tears", "A marriage in trouble finds its way back. Bring tissues."]] },
  { taste: "Thrillers and mysteries", picks: [["signal", "Detectives in two time periods work on cold cases. Serious and gripping."], ["squid-game", "Short and intense, with very graphic violence. Not for children."]] },
  { taste: "Comedy and crime", picks: [["vincenzo", "A mafia lawyer takes on a corrupt company. Funny and violent in turns."]] },
  { taste: "Warm, everyday stories", picks: [["reply-1988", "Five friends and their families in one Seoul alley. Slow and comforting."], ["hospital-playlist", "Old friends who are doctors, with music and gentle humour."]] },
  { taste: "Fantasy", picks: [["goblin", "An immortal, a grim reaper and a student who sees ghosts."]] },
];

const TIPS = [
  ["Subtitles or dub?", "Subtitles keep the original voices and tone. A dub is easier if you watch while doing other things. Check which your platform offers."],
  ["How long is a series?", "Many Korean dramas tell one complete story in 12 to 20 episodes, and episodes often run over an hour. Some have more seasons."],
  ["Words you will hear", "Oppa is what a woman may call an older brother or an older man she is close to. Sunbae means a senior at school or work."],
  ["Give it two episodes", "First episodes often spend time on setup. If you are still not interested after the second, try another one."],
];

export default function BeginnersPage() {
  const bySlug = new Map(getAllDramas().map((d) => [d.slug, d]));

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-[var(--color-text)]">
      <h1 className="text-3xl sm:text-4xl font-bold mb-3">New to K-dramas? Start here</h1>
      <p className="text-[var(--color-muted)] mb-10">Pick what you already enjoy. Each title links to its full page.</p>

      {STARTERS.map(({ taste, picks }) => (
        <section key={taste} className="mb-8">
          <h2 className="text-xl font-bold mb-3">If you like: {taste}</h2>
          <ul className="space-y-3">
            {picks.map(([slug, why]) => {
              const d = bySlug.get(slug);
              if (!d) return null;
              return (
                <li key={slug} className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
                  <Link href={`/drama/${slug}`} className="font-semibold text-[var(--color-accent)]">
                    {d.title}
                  </Link>
                  <span className="text-xs text-[var(--color-muted)] ml-2">
                    {d.year}{d.episodeCount ? ` · ${d.episodeCount} episodes` : ""}
                  </span>
                  <p className="text-sm mt-1">{why}</p>
                </li>
              );
            })}
          </ul>
        </section>
      ))}

      <h2 className="text-2xl font-bold mt-12 mb-4">First-time tips</h2>
      {TIPS.map(([title, text]) => (
        <section key={title} className="mb-5">
          <h3 className="font-semibold mb-1">{title}</h3>
          <p className="text-sm leading-relaxed">{text}</p>
        </section>
      ))}

      <p className="mt-10">
        Still not sure? <Link href="/tonight" className="underline text-[var(--color-accent)]">Let us suggest something for tonight</Link>.
      </p>
    </div>
  );
}
