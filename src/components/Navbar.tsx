"use client";

import Link from "next/link";
import { useWatchlist } from "@/hooks/useWatchlist";
import SearchBar from "@/components/SearchBar";

export default function Navbar() {
  const { watchlist } = useWatchlist();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-theater-bg/80 border-b border-theater-border">
      <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link
          href="/"
          className="font-[var(--font-noto-serif-jp)] text-xl font-bold text-theater-gold tracking-wider hover:text-theater-amber transition-colors"
        >
          今夜の一本
        </Link>
        <div className="flex items-center gap-4">
          <Link
            href="/movies"
            className="text-theater-muted hover:text-theater-text transition-colors text-sm hidden sm:block"
          >
            映画一覧
          </Link>
          <SearchBar />
        </div>
        <Link
          href="/watchlist"
          className="flex items-center gap-2 text-theater-muted hover:text-theater-text transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
            />
          </svg>
          <span className="text-sm">観たいリスト</span>
          {watchlist.length > 0 && (
            <span className="bg-theater-gold text-theater-bg text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
              {watchlist.length}
            </span>
          )}
        </Link>
      </div>
    </header>
  );
}
