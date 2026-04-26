"use client";

import type { TMDBMovie } from "@/lib/types";
import MovieCard from "./MovieCard";

interface MovieGridProps {
  movies: TMDBMovie[];
  loading?: boolean;
  onOpenDetail: (movie: TMDBMovie) => void;
}

function SkeletonCard() {
  return (
    <div className="bg-theater-surface border border-theater-border rounded-lg overflow-hidden animate-pulse">
      <div className="aspect-[2/3] bg-theater-border" />
      <div className="p-3 space-y-2">
        <div className="h-3 bg-theater-border rounded w-3/4" />
        <div className="h-3 bg-theater-border rounded w-1/2" />
        <div className="h-3 bg-theater-border rounded w-full" />
      </div>
    </div>
  );
}

export default function MovieGrid({ movies, loading, onOpenDetail }: MovieGridProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {Array.from({ length: 10 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  if (movies.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-theater-muted">
        <svg className="w-16 h-16 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M7 4v16M17 4v16M3 8h4m10 0h4M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" />
        </svg>
        <p>映画が見つかりませんでした</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} onOpenDetail={onOpenDetail} />
      ))}
    </div>
  );
}
