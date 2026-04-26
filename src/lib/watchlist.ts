import type { TMDBMovie } from "./types";

const KEY = "konya_watchlist";

export function getWatchlist(): TMDBMovie[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveWatchlist(movies: TMDBMovie[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(movies));
}

export function addToWatchlist(movie: TMDBMovie): void {
  const list = getWatchlist();
  if (!list.find((m) => m.id === movie.id)) {
    saveWatchlist([...list, movie]);
  }
}

export function removeFromWatchlist(id: number): void {
  saveWatchlist(getWatchlist().filter((m) => m.id !== id));
}

export function isInWatchlist(id: number): boolean {
  return getWatchlist().some((m) => m.id === id);
}
