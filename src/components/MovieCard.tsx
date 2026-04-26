"use client";

import Image from "next/image";
import type { TMDBMovie } from "@/lib/types";
import StarRating from "./StarRating";
import WatchlistButton from "./WatchlistButton";

const IMAGE_BASE = "https://image.tmdb.org/t/p/w500";

interface MovieCardProps {
  movie: TMDBMovie;
  onOpenDetail: (movie: TMDBMovie) => void;
}

export default function MovieCard({ movie, onOpenDetail }: MovieCardProps) {
  const year = movie.release_date?.slice(0, 4) ?? "----";

  return (
    <div
      onClick={() => onOpenDetail(movie)}
      className="group relative bg-theater-surface border border-theater-border rounded-lg overflow-hidden cursor-pointer
        transition-all duration-300 hover:scale-105 hover:border-theater-gold hover:shadow-lg hover:shadow-theater-gold/10"
    >
      <div className="relative aspect-[2/3] bg-theater-border">
        {movie.poster_path ? (
          <Image
            src={`${IMAGE_BASE}${movie.poster_path}`}
            alt={movie.title}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-theater-muted">
            <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M7 4v16M17 4v16M3 8h4m10 0h4M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" />
            </svg>
          </div>
        )}
        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <WatchlistButton movie={movie} />
        </div>
      </div>

      <div className="p-3">
        <h3 className="font-semibold text-theater-text text-sm leading-snug mb-0.5 line-clamp-2">
          {movie.title}
        </h3>
        {movie.original_title !== movie.title && (
          <p className="text-theater-muted text-xs mb-1.5 truncate">{movie.original_title}</p>
        )}
        <div className="flex items-center justify-between">
          <StarRating score={movie.vote_average} />
          <span className="text-theater-muted text-xs">{year}</span>
        </div>
        {movie.overview && (
          <p className="text-theater-muted text-xs mt-2 line-clamp-2 leading-relaxed">
            {movie.overview}
          </p>
        )}
      </div>
    </div>
  );
}
