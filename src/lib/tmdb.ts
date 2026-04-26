import type { TMDBGenre, TMDBListResponse, TMDBMovie, TMDBMovieDetail } from "./types";

const BASE = "https://api.themoviedb.org/3";

async function tmdbFetch<T>(path: string, params: Record<string, string> = {}): Promise<T> {
  const query = new URLSearchParams({
    api_key: process.env.TMDB_API_KEY ?? "",
    language: "ja-JP",
    ...params,
  }).toString();
  const res = await fetch(`${BASE}${path}?${query}`, {
    next: { revalidate: 300 },
  });
  if (!res.ok) {
    throw new Error(`TMDB API error: ${res.status} ${res.statusText}`);
  }
  return res.json();
}

export async function getPopularMovies(page = 1): Promise<TMDBListResponse<TMDBMovie>> {
  return tmdbFetch("/movie/popular", { page: String(page) });
}

export async function getMoviesByGenre(genreId: number, page = 1): Promise<TMDBListResponse<TMDBMovie>> {
  return tmdbFetch("/discover/movie", {
    with_genres: String(genreId),
    page: String(page),
    sort_by: "popularity.desc",
  });
}

export async function getMovieDetail(id: number): Promise<TMDBMovieDetail> {
  return tmdbFetch(`/movie/${id}`);
}

export async function getGenreList(): Promise<TMDBGenre[]> {
  const data = await tmdbFetch<{ genres: TMDBGenre[] }>("/genre/movie/list");
  return data.genres;
}

export async function searchMovies(query: string, page = 1): Promise<TMDBListResponse<TMDBMovie>> {
  return tmdbFetch("/search/movie", { query, page: String(page) });
}

export async function getRandomMovie(genreId?: number): Promise<TMDBMovie> {
  const params: Record<string, string> = { sort_by: "popularity.desc" };
  if (genreId) params.with_genres = String(genreId);

  const first = await tmdbFetch<TMDBListResponse<TMDBMovie>>(
    genreId ? "/discover/movie" : "/movie/popular",
    { ...params, page: "1" }
  );

  const maxPage = Math.min(first.total_pages, 100);
  const randomPage = Math.floor(Math.random() * maxPage) + 1;

  let results = first.results;
  if (randomPage > 1) {
    const pageData = await tmdbFetch<TMDBListResponse<TMDBMovie>>(
      genreId ? "/discover/movie" : "/movie/popular",
      { ...params, page: String(randomPage) }
    );
    results = pageData.results;
  }

  const validResults = results.filter((m) => m.poster_path && m.vote_count > 10);
  const pool = validResults.length > 0 ? validResults : results.filter((m) => m.poster_path) || results;
  return pool[Math.floor(Math.random() * pool.length)];
}
