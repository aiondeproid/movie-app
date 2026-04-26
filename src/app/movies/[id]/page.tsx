import Image from "next/image";
import Link from "next/link";
import { getMovieDetail } from "@/lib/tmdb";
import StarRating from "@/components/StarRating";
import WatchlistButton from "@/components/WatchlistButton";

const IMAGE_BASE_W500 = "https://image.tmdb.org/t/p/w500";
const IMAGE_BASE_W1280 = "https://image.tmdb.org/t/p/w1280";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  try {
    const movie = await getMovieDetail(Number(id));
    return { title: `${movie.title} | 今夜の一本` };
  } catch {
    return { title: "映画詳細 | 今夜の一本" };
  }
}

export default async function MovieDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const movie = await getMovieDetail(Number(id));

  const year = movie.release_date?.slice(0, 4) ?? "----";
  const runtime = movie.runtime
    ? `${Math.floor(movie.runtime / 60)}時間${movie.runtime % 60}分`
    : null;

  return (
    <div className="pt-14 min-h-screen">
      {movie.backdrop_path && (
        <div className="relative h-64 sm:h-80 bg-theater-border overflow-hidden">
          <Image
            src={`${IMAGE_BASE_W1280}${movie.backdrop_path}`}
            alt={movie.title}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-theater-bg via-theater-bg/60 to-transparent" />
        </div>
      )}

      <div className="max-w-3xl mx-auto px-4 pb-12">
        <div className="flex gap-6 -mt-16 sm:-mt-24 relative z-10">
          {movie.poster_path && (
            <div className="flex-shrink-0 relative w-28 h-42 sm:w-40 sm:h-60 rounded-xl overflow-hidden border border-theater-border shadow-2xl shadow-black/60">
              <Image
                src={`${IMAGE_BASE_W500}${movie.poster_path}`}
                alt={movie.title}
                fill
                className="object-cover"
                priority
              />
            </div>
          )}

          <div className="flex-1 min-w-0 pt-16 sm:pt-24">
            <h1 className="font-[var(--font-noto-serif-jp)] text-2xl sm:text-3xl font-bold text-theater-text leading-snug">
              {movie.title}
            </h1>
            {movie.original_title !== movie.title && (
              <p className="text-theater-muted text-sm mt-0.5">{movie.original_title}</p>
            )}
            {movie.tagline && (
              <p className="text-theater-gold text-sm italic mt-2">{movie.tagline}</p>
            )}
            <div className="flex items-center gap-3 mt-3 flex-wrap">
              <StarRating score={movie.vote_average} count={movie.vote_count} />
              <span className="text-theater-muted text-xs">{year}</span>
              {runtime && <span className="text-theater-muted text-xs">{runtime}</span>}
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {movie.genres.map((g) => (
            <span
              key={g.id}
              className="px-3 py-1 rounded-full text-xs border border-theater-border text-theater-muted"
            >
              {g.name}
            </span>
          ))}
        </div>

        {movie.overview && (
          <div className="mt-8">
            <h2 className="text-xs text-theater-muted uppercase tracking-wider mb-3">あらすじ</h2>
            <p className="text-theater-text text-sm leading-relaxed">{movie.overview}</p>
          </div>
        )}

        <div className="mt-8 flex items-center gap-4">
          <WatchlistButton movie={movie} size="md" />
          <Link
            href="/movies"
            className="px-4 py-2 rounded-lg border border-theater-border text-theater-muted hover:text-theater-text hover:border-theater-text transition-colors text-sm"
          >
            ← 一覧へ戻る
          </Link>
        </div>
      </div>
    </div>
  );
}
