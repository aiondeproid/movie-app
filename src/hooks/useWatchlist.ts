"use client";

import { useCallback, useEffect, useState } from "react";
import type { TMDBMovie } from "@/lib/types";
import {
  addToWatchlist,
  getWatchlist,
  isInWatchlist,
  removeFromWatchlist,
} from "@/lib/watchlist";

export function useWatchlist() {
  const [watchlist, setWatchlist] = useState<TMDBMovie[]>([]);

  useEffect(() => {
    setWatchlist(getWatchlist());
  }, []);

  const refresh = useCallback(() => setWatchlist(getWatchlist()), []);

  const addMovie = useCallback(
    (movie: TMDBMovie) => {
      addToWatchlist(movie);
      refresh();
    },
    [refresh]
  );

  const removeMovie = useCallback(
    (id: number) => {
      removeFromWatchlist(id);
      refresh();
    },
    [refresh]
  );

  const toggleMovie = useCallback(
    (movie: TMDBMovie) => {
      if (isInWatchlist(movie.id)) {
        removeFromWatchlist(movie.id);
      } else {
        addToWatchlist(movie);
      }
      refresh();
    },
    [refresh]
  );

  const checkIsInWatchlist = useCallback((id: number) => {
    return watchlist.some((m) => m.id === id);
  }, [watchlist]);

  return { watchlist, addMovie, removeMovie, toggleMovie, isInWatchlist: checkIsInWatchlist };
}
