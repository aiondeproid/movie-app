"use client";

import type { TMDBGenre } from "@/lib/types";

interface GenreFilterProps {
  genres: TMDBGenre[];
  selectedId: number | null;
  onSelect: (id: number | null) => void;
}

export default function GenreFilter({ genres, selectedId, onSelect }: GenreFilterProps) {
  const all = [{ id: 0, name: "すべて" }, ...genres];

  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide px-4 max-w-7xl mx-auto w-full">
      {all.map((genre) => {
        const isSelected = genre.id === 0 ? selectedId === null : selectedId === genre.id;
        return (
          <button
            key={genre.id}
            onClick={() => onSelect(genre.id === 0 ? null : genre.id)}
            className={`whitespace-nowrap px-4 py-1.5 rounded-full text-sm font-medium transition-all border
              ${isSelected
                ? "bg-theater-gold text-theater-bg border-theater-gold"
                : "bg-transparent text-theater-muted border-theater-border hover:border-theater-gold hover:text-theater-text"
              }`}
          >
            {genre.name}
          </button>
        );
      })}
    </div>
  );
}
