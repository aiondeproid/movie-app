interface StarRatingProps {
  score: number;
  count?: number;
}

export default function StarRating({ score = 0, count }: StarRatingProps) {
  const stars = score / 2;
  const fullStars = Math.floor(stars);
  const hasHalf = stars - fullStars >= 0.5;

  return (
    <div className="flex items-center gap-1.5">
      <div className="flex gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => {
          if (i < fullStars) {
            return (
              <svg key={i} className="w-3.5 h-3.5 text-theater-gold fill-current" viewBox="0 0 24 24">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            );
          }
          if (i === fullStars && hasHalf) {
            return (
              <svg key={i} className="w-3.5 h-3.5 text-theater-gold" viewBox="0 0 24 24">
                <defs>
                  <linearGradient id={`half-${i}`}>
                    <stop offset="50%" stopColor="currentColor" />
                    <stop offset="50%" stopColor="transparent" />
                  </linearGradient>
                </defs>
                <path fill={`url(#half-${i})`} stroke="currentColor" strokeWidth="1" d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            );
          }
          return (
            <svg key={i} className="w-3.5 h-3.5 text-theater-border" viewBox="0 0 24 24">
              <path fill="none" stroke="currentColor" strokeWidth="1.5" d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
          );
        })}
      </div>
      <span className="text-xs text-theater-muted">
        {score.toFixed(1)}
        {count !== undefined && <span className="ml-1">({count.toLocaleString()})</span>}
      </span>
    </div>
  );
}
