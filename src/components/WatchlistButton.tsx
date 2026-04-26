"use client";

import { useWatchlist } from "@/hooks/useWatchlist";
import type { TMDBMovie } from "@/lib/types";

interface WatchlistButtonProps {
  movie: TMDBMovie;
  size?: "sm" | "md";
}

export default function WatchlistButton({ movie, size = "sm" }: WatchlistButtonProps) {
  const { toggleMovie, isInWatchlist } = useWatchlist();
  const inList = isInWatchlist(movie.id);

  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        toggleMovie(movie);
      }}
      title={inList ? "観たいリストから削除" : "観たいリストに追加"}
      className={`rounded-full transition-all duration-200 flex items-center justify-center
        ${size === "sm" ? "w-8 h-8" : "w-10 h-10"}
        ${inList
          ? "bg-theater-gold text-theater-bg hover:bg-theater-amber"
          : "bg-theater-surface border border-theater-border text-theater-muted hover:border-theater-gold hover:text-theater-gold"
        }`}
    >
      <svg
        className={size === "sm" ? "w-4 h-4" : "w-5 h-5"}
        fill={inList ? "currentColor" : "none"}
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
        />
      </svg>
    </button>
  );
}
