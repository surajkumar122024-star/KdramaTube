import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "How DramaVerse uses cookies, browser storage and third-party services.",
  alternates: { canonical: "/cookie-policy" },
};

export default function Page() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-[var(--color-text)]">
      <h1 className="text-3xl sm:text-4xl font-bold mb-2">Cookie Policy</h1>
      <p className="text-sm text-[var(--color-muted)] mb-8">Last updated: December 2026</p>
      <p className="mb-4 leading-relaxed">
        This page explains what is stored in your browser when you use DramaVerse.
      </p>
      <h2 className="text-xl font-semibold mt-8 mb-3">Watchlist</h2>
      <p className="mb-4 leading-relaxed">
        Your watchlist and episode progress are saved in your browser&apos;s local storage. We do not receive them on a server of ours. Clearing your browser data removes them.
      </p>
      <h2 className="text-xl font-semibold mt-8 mb-3">Analytics</h2>
      <p className="mb-4 leading-relaxed">
        We use Google Analytics to understand how the site is used. It may set cookies.
      </p>
      <h2 className="text-xl font-semibold mt-8 mb-3">Advertising</h2>
      <p className="mb-4 leading-relaxed">
        We use Google AdSense. Google and its partners may use cookies to serve ads based on your visits to this and other sites. You can manage personalised ads in <a className="underline text-[var(--color-accent)]" href="https://adssettings.google.com">Google Ads Settings</a>.
      </p>
      <h2 className="text-xl font-semibold mt-8 mb-3">Other third parties</h2>
      <p className="mb-4 leading-relaxed">
        YouTube trailers, images loaded from Wikimedia and the visitor counter badge come from third-party servers, which may receive your IP address and browser details.
      </p>
      <h2 className="text-xl font-semibold mt-8 mb-3">Your choices</h2>
      <p className="mb-4 leading-relaxed">
        You can block or delete cookies in your browser settings. Some features may then work differently.
      </p>
    </div>
  );
}
