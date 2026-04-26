"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import MovieGrid from "@/components/MovieGrid";
import MovieModal from "@/components/MovieModal";
import type { TMDBMovie } from "@/lib/types";

export default function SearchPageClient({ initialQuery }: { initialQuery: string }) {
  const [inputValue, setInputValue] = useState(initialQuery);
  const [debouncedQuery, setDebouncedQuery] = useState(initialQuery);
  const [movies, setMovies] = useState<TMDBMovie[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedMovieId, setSelectedMovieId] = useState<number | null>(null);
  const [totalResults, setTotalResults] = useState(0);
  const router = useRouter();

  useEffect(() => {
    const t = setTimeout(() => setDebouncedQuery(inputValue), 350);
    return () => clearTimeout(t);
  }, [inputValue]);

  useEffect(() => {
    const params = debouncedQuery ? `?q=${encodeURIComponent(debouncedQuery)}` : "";
    router.replace(`/search${params}`, { scroll: false });
  }, [debouncedQuery, router]);

  useEffect(() => {
    if (!debouncedQuery.trim()) {
      setMovies([]);
      setTotalResults(0);
      return;
    }
    setLoading(true);
    fetch(`/api/movies/search?q=${encodeURIComponent(debouncedQuery)}`)
      .then((r) => r.json())
      .then((data) => {
        setMovies(data.results ?? []);
        setTotalResults(data.total_results ?? 0);
      })
      .catch(() => setMovies([]))
      .finally(() => setLoading(false));
  }, [debouncedQuery]);

  return (
    <div className="pt-14 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="font-[var(--font-noto-serif-jp)] text-3xl font-bold text-theater-text mb-4">
            映画を検索
          </h1>
          <div className="relative max-w-lg">
            <input
              type="search"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="タイトル・キーワードを入力..."
              autoFocus
              className="w-full bg-theater-surface border border-theater-border focus:border-theater-gold rounded-lg px-4 py-3 pr-12 text-theater-text placeholder:text-theater-muted outline-none transition-colors"
            />
            <svg
              className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-theater-muted pointer-events-none"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z"
              />
            </svg>
          </div>
          {debouncedQuery && !loading && (
            <p className="text-theater-muted text-sm mt-2">
              {totalResults > 0
                ? `${totalResults.toLocaleString()}件の結果`
                : `"${debouncedQuery}" に一致する映画が見つかりませんでした`}
            </p>
          )}
        </div>

        {!debouncedQuery.trim() && !loading ? (
          <div className="flex flex-col items-center justify-center py-32 text-theater-muted">
            <svg className="w-16 h-16 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1}
                d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z"
              />
            </svg>
            <p>映画タイトルを入力してください</p>
          </div>
        ) : (
          <MovieGrid
            movies={movies}
            loading={loading}
            onOpenDetail={(movie: TMDBMovie) => setSelectedMovieId(movie.id)}
          />
        )}
      </div>

      <MovieModal movieId={selectedMovieId} onClose={() => setSelectedMovieId(null)} />
    </div>
  );
}
