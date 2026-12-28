// components/WatchButtons.tsx
import { Drama } from "@/types/drama";

const COLORS: Record<string, string> = {
  Netflix: "bg-red-600 hover:bg-red-500",
  Viki: "bg-sky-500 hover:bg-sky-400",
  "Disney+": "bg-blue-700 hover:bg-blue-600",
};

export default function WatchButtons({ drama }: { drama: Drama }) {
  // Sirf wahi platform dikhao jo data mein is drama ke liye likha hai
  const listed = drama.whereToWatch ?? [];
  const links = listed.length
    ? listed.map((w) => ({ label: `Watch on ${w.platform}`, url: w.url, color: COLORS[w.platform] ?? "bg-slate-700" }))
    : [
        {
          label: "Check availability on JustWatch",
          url: `https://www.justwatch.com/in/search?q=${encodeURIComponent(drama.title)}`,
          color: "bg-slate-700 hover:bg-slate-600",
        },
      ];

  return (
    <div className="mt-6">
      <h3 className="text-sm font-semibold text-[var(--color-text)] mb-3">Where to Watch</h3>
      <div className="flex flex-wrap gap-3">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer nofollow"
            className={`${link.color} text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors`}
          >
            {link.label} &rarr;
          </a>
        ))}
      </div>
      <p className="text-xs text-[var(--color-muted)] mt-3">Availability varies by region.</p>
    </div>
  );
}
