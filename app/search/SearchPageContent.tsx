"use client";

import { useState, useEffect, useMemo, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { searchDramas, getAllDramas } from "@/lib/dramas";
import { Drama } from "@/types/drama";
import DramaGrid from "@/components/DramaGrid";

export default function SearchPageContent() {
  const searchParams = useSearchParams();

  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const [category, setCategory] = useState("");
  const [genre, setGenre] = useState(searchParams.get("genre") ?? "");
  const [year, setYear] = useState("");
  const [sort, setSort] = useState("rating");
  const inputRef = useRef<HTMLInputElement>(null);

  const genres = useMemo(() => [...new Set(getAllDramas().flatMap((d) => d.genre))].sort(), []);
  const years = useMemo(() => [...new Set(getAllDramas().map((d) => d.year))].sort((a, b) => b - a), []);

  const results: Drama[] = useMemo(
    () =>
      searchDramas(query.trim())
        .filter((d) => !category || d.category === category)
        .filter((d) => !genre || d.genre.includes(genre))
        .filter((d) => !year || d.year === Number(year))
        .sort((a, b) =>
          sort === "title" ? a.title.localeCompare(b.title) : sort === "newest" ? b.year - a.year : b.rating - a.rating
        ),
    [query, category, genre, year, sort]
  );

  // Update URL without navigation
  useEffect(() => {
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (genre) params.set("genre", genre);
    window.history.replaceState({}, "", params.size ? `/search?${params}` : "/search");
  }, [query, genre]);

  const clearAll = () => {
    setQuery("");
    setCategory("");
    setGenre("");
    setYear("");
    setSort("rating");
  };

  const selectClass =
    "w-full min-w-0 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text)] text-sm px-3 py-2.5";

  // Auto-focus the input
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Page heading */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[var(--color-text)] mb-2">Search Dramas</h1>
        <p className="text-[var(--color-muted)] text-sm">
          Search by title, genre, country, category, or actor across all dramas.
        </p>
      </div>

      {/* Big search input */}
      <div className="relative mb-8 max-w-2xl">
        <label htmlFor="search-page-input" className="sr-only">
          Search dramas
        </label>
        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
          <svg
            className="w-5 h-5 text-[var(--color-muted)]"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <circle cx="9" cy="9" r="6" />
            <path d="M20 20l-4-4" strokeLinecap="round" />
          </svg>
        </div>
        <input
          ref={inputRef}
          id="search-page-input"
          type="search"
          list="drama-titles"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search dramas, genres, countries, actors…"
          className="w-full pl-12 pr-5 py-4 rounded-2xl bg-[var(--color-surface)]/80 border border-[var(--color-border)] text-[var(--color-text)] placeholder-[var(--color-muted)] text-base focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]/50 focus:border-[var(--color-accent)]/60 focus:bg-[var(--color-surface)] transition-all duration-200"
        />
        {query && (
          <button
            onClick={() => setQuery("")}
            className="absolute inset-y-0 right-4 flex items-center text-[var(--color-muted)] hover:text-[var(--color-text)] transition-colors"
            aria-label="Clear search"
          >
            <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M1 1l14 14M15 1L1 15" strokeLinecap="round" />
            </svg>
          </button>
        )}
      </div>

      <datalist id="drama-titles">
        {getAllDramas().map((d) => (
          <option key={d.slug} value={d.title} />
        ))}
      </datalist>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4 max-w-3xl">
        <select aria-label="Country" value={category} onChange={(e) => setCategory(e.target.value)} className={selectClass}>
          <option value="">All countries</option>
          <option value="Korean">Korean</option>
          <option value="Chinese">Chinese</option>
          <option value="Turkish">Turkish</option>
        </select>
        <select aria-label="Genre" value={genre} onChange={(e) => setGenre(e.target.value)} className={selectClass}>
          <option value="">All genres</option>
          {genres.map((g) => (
            <option key={g} value={g}>{g}</option>
          ))}
        </select>
        <select aria-label="Release year" value={year} onChange={(e) => setYear(e.target.value)} className={selectClass}>
          <option value="">All years</option>
          {years.map((y) => (
            <option key={y} value={y}>{y}</option>
          ))}
        </select>
        <select aria-label="Sort by" value={sort} onChange={(e) => setSort(e.target.value)} className={selectClass}>
          <option value="rating">Top rated</option>
          <option value="newest">Newest first</option>
          <option value="title">Title A–Z</option>
        </select>
      </div>

      <div className="flex items-center justify-between gap-3 mb-5">
        <p className="text-sm text-[var(--color-muted)]" aria-live="polite">{results.length} dramas found</p>
        <button onClick={clearAll} className="text-sm text-[var(--color-accent)] underline">Clear filters</button>
      </div>

      <DramaGrid dramas={results} emptyMessage="No dramas match these filters." />
    </div>
  );
}
