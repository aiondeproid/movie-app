"use client";

import { useCallback, useState } from "react";
import type { TMDBMovie } from "@/lib/types";

type RevealState = "idle" | "loading" | "animating" | "revealed";

export function useReveal() {
  const [state, setState] = useState<RevealState>("idle");
  const [movie, setMovie] = useState<TMDBMovie | null>(null);
  const [genreId, setGenreId] = useState<number | null>(null);

  const trigger = useCallback(async (selectedGenreId: number | null) => {
    setGenreId(selectedGenreId);
    setState("loading");
    setMovie(null);
    try {
      const url = selectedGenreId
        ? `/api/movies/random?genre=${selectedGenreId}`
        : "/api/movies/random";
      const res = await fetch(url);
      const data: TMDBMovie = await res.json();
      setMovie(data);
      setState("animating");
      setTimeout(() => setState("revealed"), 800);
    } catch {
      setState("idle");
    }
  }, []);

  const reroll = useCallback(async () => {
    setState("loading");
    setMovie(null);
    try {
      const url = genreId
        ? `/api/movies/random?genre=${genreId}`
        : "/api/movies/random";
      const res = await fetch(url);
      const data: TMDBMovie = await res.json();
      setMovie(data);
      setState("animating");
      setTimeout(() => setState("revealed"), 800);
    } catch {
      setState("idle");
    }
  }, [genreId]);

  const dismiss = useCallback(() => {
    setState("idle");
    setMovie(null);
  }, []);

  return { state, movie, trigger, reroll, dismiss };
}
