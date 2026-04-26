"use client";

import Image from "next/image";
import type { TMDBMovie } from "@/lib/types";
import StarRating from "./StarRating";
import WatchlistButton from "./WatchlistButton";

const IMAGE_BASE = "https://image.tmdb.org/t/p/w500";

type RevealState = "idle" | "loading" | "animating" | "revealed";

interface RevealOverlayProps {
  state: RevealState;
  movie: TMDBMovie | null;
  onClose: () => void;
  onReroll: () => void;
  onOpenDetail: (movie: TMDBMovie) => void;
}

export default function RevealOverlay({
  state,
  movie,
  onClose,
  onReroll,
  onOpenDetail,
}: RevealOverlayProps) {
  if (state === "idle") return null;

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center" onClick={onClose}>
      <div className="absolute inset-0 bg-black/90 backdrop-blur-sm" />

      <div
        className="relative z-10 flex flex-col items-center gap-6 px-4 max-w-sm w-full"
        onClick={(e) => e.stopPropagation()}
      >
        {(state === "loading" || state === "animating") && (
          <div className="flex flex-col items-center gap-4">
            <div className="relative w-16 h-16">
              <div className="absolute inset-0 border-4 border-theater-border rounded-full" />
              <div className="absolute inset-0 border-4 border-theater-gold border-t-transparent rounded-full animate-spin" />
            </div>
            <p className="text-theater-muted text-sm animate-pulse">
              {state === "loading" ? "今夜の一本を探しています..." : "見つかりました..."}
            </p>
          </div>
        )}

        {state === "revealed" && movie && (
          <div className="animate-[dramaticPop_0.6s_cubic-bezier(0.34,1.56,0.64,1)_forwards] flex flex-col items-center gap-4 w-full">
            <p className="text-theater-gold text-xs tracking-widest uppercase">今夜の一本</p>

            <div className="relative w-48 h-72 rounded-xl overflow-hidden shadow-2xl shadow-theater-gold/20 border border-theater-gold/30">
              {movie.poster_path ? (
                <Image
                  src={`${IMAGE_BASE}${movie.poster_path}`}
                  alt={movie.title}
                  fill
                  className="object-cover"
                />
              ) : (
                <div className="w-full h-full bg-theater-surface flex items-center justify-center text-theater-muted">
                  <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M7 4v16M17 4v16M3 8h4m10 0h4M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" />
                  </svg>
                </div>
              )}
            </div>

            <div className="text-center">
              <h2 className="font-[var(--font-noto-serif-jp)] text-2xl font-bold text-theater-text leading-snug">
                {movie.title}
              </h2>
              {movie.original_title !== movie.title && (
                <p className="text-theater-muted text-sm mt-0.5">{movie.original_title}</p>
              )}
              <div className="flex justify-center mt-2">
                <StarRating score={movie.vote_average} count={movie.vote_count} />
              </div>
              {movie.overview && (
                <p className="text-theater-muted text-sm mt-3 line-clamp-4 leading-relaxed max-w-xs">
                  {movie.overview}
                </p>
              )}
            </div>

            <div className="flex items-center gap-3 mt-2">
              <WatchlistButton movie={movie} size="md" />
              <button
                onClick={() => onOpenDetail(movie)}
                className="px-4 py-2 rounded-full bg-theater-gold text-theater-bg text-sm font-semibold hover:bg-theater-amber transition-colors"
              >
                詳細を見る
              </button>
              <button
                onClick={onReroll}
                className="px-4 py-2 rounded-full border border-theater-border text-theater-muted text-sm hover:border-theater-gold hover:text-theater-gold transition-colors"
              >
                もう一本
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
