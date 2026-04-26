"use client";

import { useState } from "react";
import Link from "next/link";
import { useWatchlist } from "@/hooks/useWatchlist";
import MovieGrid from "@/components/MovieGrid";
import MovieModal from "@/components/MovieModal";
import type { TMDBMovie } from "@/lib/types";

export default function WatchlistPage() {
  const { watchlist } = useWatchlist();
  const [selectedMovieId, setSelectedMovieId] = useState<number | null>(null);

  return (
    <div className="pt-14 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="font-[var(--font-noto-serif-jp)] text-3xl font-bold text-theater-text mb-1">
            観たい映画リスト
          </h1>
          <p className="text-theater-muted text-sm">{watchlist.length}本の映画</p>
        </div>

        {watchlist.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-32 text-theater-muted">
            <svg className="w-16 h-16 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1}
                d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
            </svg>
            <p className="mb-4">まだリストに追加された映画はありません</p>
            <Link
              href="/"
              className="px-6 py-2.5 rounded-full bg-theater-gold text-theater-bg font-semibold text-sm hover:bg-theater-amber transition-colors"
            >
              映画を探す
            </Link>
          </div>
        ) : (
          <MovieGrid
            movies={watchlist}
            onOpenDetail={(movie: TMDBMovie) => setSelectedMovieId(movie.id)}
          />
        )}
      </div>

      <MovieModal
        movieId={selectedMovieId}
        onClose={() => setSelectedMovieId(null)}
      />
    </div>
  );
}
