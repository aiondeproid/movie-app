"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";

export default function SearchBar() {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  function expand() {
    setOpen(true);
    setTimeout(() => inputRef.current?.focus(), 50);
  }

  function collapse() {
    setOpen(false);
    setValue("");
  }

  function submit() {
    const q = value.trim();
    if (q) {
      router.push(`/search?q=${encodeURIComponent(q)}`);
    } else {
      collapse();
    }
  }

  return (
    <div className="flex items-center gap-2">
      <div
        className={`overflow-hidden transition-all duration-200 ${
          open ? "w-48 sm:w-64 opacity-100" : "w-0 opacity-0"
        }`}
      >
        <input
          ref={inputRef}
          type="search"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") submit();
            if (e.key === "Escape") collapse();
          }}
          onBlur={() => {
            if (!value.trim()) collapse();
          }}
          placeholder="タイトルで検索"
          className="w-full bg-transparent border-b border-theater-border focus:border-theater-gold outline-none text-theater-text placeholder:text-theater-muted text-sm py-1 transition-colors"
        />
      </div>
      <button
        onClick={open ? submit : expand}
        aria-label="検索"
        className="text-theater-muted hover:text-theater-gold transition-colors p-1"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z"
          />
        </svg>
      </button>
    </div>
  );
}
