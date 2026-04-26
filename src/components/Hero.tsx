"use client";

interface HeroProps {
  selectedGenreId: number | null;
  onReveal: () => void;
  loading: boolean;
}

export default function Hero({ selectedGenreId: _, onReveal, loading }: HeroProps) {
  return (
    <section className="relative flex items-center justify-center min-h-[50vh] overflow-hidden film-grain">
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(245,200,66,0.3) 2px, rgba(245,200,66,0.3) 3px)",
          backgroundSize: "100% 6px",
        }}
      />
      <div className="relative z-10 flex flex-col items-center gap-6 px-4 text-center">
        <h1 className="font-[var(--font-noto-serif-jp)] text-4xl sm:text-5xl font-bold text-theater-text leading-tight">
          今夜の
          <span className="text-theater-gold">一本</span>
          を探そう
        </h1>
        <p className="text-theater-muted text-sm sm:text-base max-w-sm">
          ボタンを押すだけで、あなたにぴったりの映画が見つかる
        </p>
        <button
          onClick={onReveal}
          disabled={loading}
          className="relative px-8 py-4 rounded-full text-lg font-bold text-theater-bg
            bg-gradient-to-r from-theater-gold to-theater-amber
            hover:shadow-lg hover:shadow-theater-gold/30 hover:scale-105
            active:scale-95 transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <span className="w-4 h-4 border-2 border-theater-bg border-t-transparent rounded-full animate-spin" />
              探しています...
            </span>
          ) : (
            "今夜の一本を探す"
          )}
        </button>
      </div>
    </section>
  );
}
