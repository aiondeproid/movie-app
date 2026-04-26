"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import GenreFilter from "@/components/GenreFilter";
import MovieGrid from "@/components/MovieGrid";
import type { TMDBGenre, TMDBMovie } from "@/lib/types";

export default function MoviesPage() {
  const [genres, setGenres] = useState<TMDBGenre[]>([]);
  const [selectedGenreId, setSelectedGenreId] = useState<number | null>(null);
  const [movies, setMovies] = useState<TMDBMovie[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    fetch("/api/genres")
      .then((r) => r.json())
      .then((data) => setGenres(Array.isArray(data) ? data : []))
      .catch(() => {});
  }, []);

  const fetchMovies = useCallback(async (genreId: number | null) => {
    setLoading(true);
    try {
      const url = genreId
        ? `/api/movies/discover?genre=${genreId}`
        : "/api/movies/popular";
      const res = await fetch(url);
      const data = await res.json();
      setMovies(data.results ?? []);
    } catch {
      setMovies([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMovies(selectedGenreId);
  }, [selectedGenreId, fetchMovies]);

  return (
    <div className="pt-14 min-h-screen">
      <div className="py-8 border-b border-theater-border">
        <div className="max-w-7xl mx-auto px-4 mb-6">
          <h1 className="font-[var(--font-noto-serif-jp)] text-3xl font-bold text-theater-text">
            映画一覧
          </h1>
          <p className="text-theater-muted text-sm mt-1">
            {selectedGenreId
              ? `${genres.find((g) => g.id === selectedGenreId)?.name ?? ""} の映画`
              : "人気の映画"}
          </p>
        </div>
        <GenreFilter
          genres={genres}
          selectedId={selectedGenreId}
          onSelect={setSelectedGenreId}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <MovieGrid
          movies={movies}
          loading={loading}
          onOpenDetail={(movie: TMDBMovie) => router.push(`/movies/${movie.id}`)}
        />
      </div>
    </div>
  );
}
