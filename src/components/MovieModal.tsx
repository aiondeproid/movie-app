"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import type { TMDBMovieDetail } from "@/lib/types";
import StarRating from "./StarRating";
import WatchlistButton from "./WatchlistButton";

const IMAGE_BASE_W500 = "https://image.tmdb.org/t/p/w500";
const IMAGE_BASE_W1280 = "https://image.tmdb.org/t/p/w1280";

interface MovieModalProps {
  movieId: number | null;
  onClose: () => void;
}

export default function MovieModal({ movieId, onClose }: MovieModalProps) {
  const [movie, setMovie] = useState<TMDBMovieDetail | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!movieId) {
      setMovie(null);
      return;
    }
    setLoading(true);
    fetch(`/api/movies/${movieId}`)
      .then((r) => r.json())
      .then((data) => setMovie(data))
      .finally(() => setLoading(false));
  }, [movieId]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  if (!movieId) return null;

  const year = movie?.release_date?.slice(0, 4) ?? "----";
  const runtime = movie?.runtime
    ? `${Math.floor(movie.runtime / 60)}時間${movie.runtime % 60}分`
    : null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
      <div
        className="relative bg-theater-surface border border-theater-border rounded-t-2xl sm:rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {loading || !movie ? (
          <div className="flex items-center justify-center py-24">
            <div className="w-8 h-8 border-2 border-theater-gold border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <>
            {movie.backdrop_path && (
              <div className="relative h-48 sm:h-64 bg-theater-border overflow-hidden rounded-t-2xl sm:rounded-t-2xl">
                <Image
                  src={`${IMAGE_BASE_W1280}${movie.backdrop_path}`}
                  alt={movie.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-theater-surface to-transparent" />
              </div>
            )}

            <div className="p-6 flex gap-4">
              {movie.poster_path && (
                <div className="flex-shrink-0 relative w-24 h-36 sm:w-32 sm:h-48 rounded-lg overflow-hidden border border-theater-border shadow-xl -mt-12 sm:-mt-16">
                  <Image
                    src={`${IMAGE_BASE_W500}${movie.poster_path}`}
                    alt={movie.title}
                    fill
                    className="object-cover"
                  />
                </div>
              )}

              <div className="flex-1 min-w-0">
                <h2 className="font-[var(--font-noto-serif-jp)] text-xl sm:text-2xl font-bold text-theater-text leading-snug">
                  {movie.title}
                </h2>
                {movie.original_title !== movie.title && (
                  <p className="text-theater-muted text-sm mt-0.5">{movie.original_title}</p>
                )}
                {movie.tagline && (
                  <p className="text-theater-gold text-sm italic mt-1">{movie.tagline}</p>
                )}
                <div className="flex items-center gap-3 mt-2 flex-wrap">
                  <StarRating score={movie.vote_average} count={movie.vote_count} />
                  <span className="text-theater-muted text-xs">{year}</span>
                  {runtime && <span className="text-theater-muted text-xs">{runtime}</span>}
                </div>
              </div>
            </div>

            <div className="px-6 pb-2 flex flex-wrap gap-2">
              {movie.genres.map((g) => (
                <span
                  key={g.id}
                  className="px-2.5 py-0.5 rounded-full text-xs border border-theater-border text-theater-muted"
                >
                  {g.name}
                </span>
              ))}
            </div>

            {movie.overview && (
              <div className="px-6 py-4">
                <h3 className="text-xs text-theater-muted uppercase tracking-wider mb-2">あらすじ</h3>
                <p className="text-theater-text text-sm leading-relaxed">{movie.overview}</p>
              </div>
            )}

            <div className="px-6 py-4 border-t border-theater-border flex items-center justify-between">
              <WatchlistButton movie={movie} size="md" />
              <button
                onClick={onClose}
                className="px-4 py-2 rounded-lg border border-theater-border text-theater-muted hover:text-theater-text hover:border-theater-text transition-colors text-sm"
              >
                閉じる
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
