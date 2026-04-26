"use client";

import { useCallback, useEffect, useState } from "react";
import Hero from "@/components/Hero";
import GenreFilter from "@/components/GenreFilter";
import MovieGrid from "@/components/MovieGrid";
import MovieModal from "@/components/MovieModal";
import RevealOverlay from "@/components/RevealOverlay";
import { useReveal } from "@/hooks/useReveal";
import type { TMDBGenre, TMDBMovie } from "@/lib/types";

export default function HomePage() {
  const [genres, setGenres] = useState<TMDBGenre[]>([]);
  const [selectedGenreId, setSelectedGenreId] = useState<number | null>(null);
  const [movies, setMovies] = useState<TMDBMovie[]>([]);
  const [moviesLoading, setMoviesLoading] = useState(true);
  const [selectedMovieId, setSelectedMovieId] = useState<number | null>(null);

  const { state, movie, trigger, reroll, dismiss } = useReveal();

  useEffect(() => {
    fetch("/api/genres")
      .then((r) => r.json())
      .then((data) => setGenres(Array.isArray(data) ? data : []))
      .catch(() => {});
  }, []);

  const fetchMovies = useCallback(async (genreId: number | null) => {
    setMoviesLoading(true);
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
      setMoviesLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMovies(selectedGenreId);
  }, [selectedGenreId, fetchMovies]);

  const handleRevealOpenDetail = (m: TMDBMovie) => {
    dismiss();
    setSelectedMovieId(m.id);
  };

  const handleRevealClose = () => {
    if (state !== "loading") {
      dismiss();
    }
  };

  return (
    <div className="pt-14">
      <Hero
        selectedGenreId={selectedGenreId}
        onReveal={() => trigger(selectedGenreId)}
        loading={state === "loading"}
      />

      <div className="py-6 border-b border-theater-border">
        <GenreFilter
          genres={genres}
          selectedId={selectedGenreId}
          onSelect={setSelectedGenreId}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <h2 className="text-theater-muted text-sm mb-6">
          {selectedGenreId
            ? `${genres.find((g) => g.id === selectedGenreId)?.name ?? ""} の映画`
            : "人気の映画"}
        </h2>
        <MovieGrid
          movies={movies}
          loading={moviesLoading}
          onOpenDetail={(m) => setSelectedMovieId(m.id)}
        />
      </div>

      <RevealOverlay
        state={state}
        movie={movie}
        onClose={handleRevealClose}
        onReroll={reroll}
        onOpenDetail={handleRevealOpenDetail}
      />

      <MovieModal
        movieId={selectedMovieId}
        onClose={() => setSelectedMovieId(null)}
      />
    </div>
  );
}
