import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Copyright and DMCA Policy",
  description: "How to request removal of copyrighted material from DramaVerse.",
  alternates: { canonical: "/copyright" },
};

export default function Page() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-[var(--color-text)]">
      <h1 className="text-3xl sm:text-4xl font-bold mb-2">Copyright and DMCA Policy</h1>
      <p className="text-sm text-[var(--color-muted)] mb-8">Last updated: December 2026</p>
      <p className="mb-4 leading-relaxed">
        We respect the rights of creators. Posters, photographs, trailers and trademarks belong to their respective owners, and we do not claim ownership of them.
      </p>
      <h2 className="text-xl font-semibold mt-8 mb-3">How to request removal</h2>
      <p className="mb-4 leading-relaxed">
        Email <a className="underline text-[var(--color-accent)]" href="mailto:DramaVerse@gmail.com">DramaVerse@gmail.com</a> with the subject line &quot;Copyright Request&quot;.
      </p>
      <h2 className="text-xl font-semibold mt-8 mb-3">What to include</h2>
      <p className="mb-4 leading-relaxed">
        Your name and contact details; the work you own or represent; the exact DramaVerse page URL and the material concerned; a statement that you believe in good faith the use is not authorised; a statement that your notice is accurate and, under penalty of perjury, that you are the owner or authorised to act for the owner; and your physical or electronic signature.
      </p>
      <h2 className="text-xl font-semibold mt-8 mb-3">What happens next</h2>
      <p className="mb-4 leading-relaxed">
        We will review the request and remove or replace material where appropriate.
      </p>
      <h2 className="text-xl font-semibold mt-8 mb-3">Counter-notice</h2>
      <p className="mb-4 leading-relaxed">
        If you believe material was removed by mistake, email us with the page URL, your contact details and your reasons.
      </p>
    </div>
  );
}
