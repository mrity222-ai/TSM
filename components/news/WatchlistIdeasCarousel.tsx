'use client';

import { useRef } from 'react';
import Link from 'next/link';

export interface WatchlistIdeaCard {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  href: string;
}

export default function WatchlistIdeasCarousel({
  items,
}: {
  items: WatchlistIdeaCard[];
}) {
  const sliderRef = useRef<HTMLDivElement | null>(null);

  const handleSlide = (direction: 'left' | 'right') => {
    const el = sliderRef.current;
    if (!el) return;
    const scrollAmount = el.clientWidth * 0.85;
    el.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  };

  if (!items || items.length === 0) return null;

  return (
    <section
      aria-label="Trending Watchlist Ideas"
      className="max-w-7xl mx-auto px-4 sm:px-6 pt-3 pb-6 space-y-3.5"
    >
      {/* Header Row: "Trending Watchlist Ideas >" + "< >" Arrows */}
      <div className="flex items-center justify-between">
        <Link
          href="/global-markets"
          className="inline-flex items-center gap-1 text-lg sm:text-xl font-extrabold text-slate-950 hover:text-blue-700 transition tracking-tight"
        >
          <span>Trending Watchlist Ideas</span>
        </Link>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => handleSlide('left')}
            aria-label="Previous Watchlist Ideas"
            className="px-2.5 h-8 rounded-full border border-slate-200 bg-white hover:bg-slate-100 text-slate-600 hover:text-slate-950 text-xs font-bold flex items-center justify-center transition shadow-2xs active:scale-95"
          >
            Prev
          </button>
          <button
            type="button"
            onClick={() => handleSlide('right')}
            aria-label="Next Watchlist Ideas"
            className="px-2.5 h-8 rounded-full border border-slate-200 bg-white hover:bg-slate-100 text-slate-600 hover:text-slate-950 text-xs font-bold flex items-center justify-center transition shadow-2xs active:scale-95"
          >
            Next
          </button>
        </div>
      </div>

      {/* Horizontal 3-Card Carousel */}
      <div
        ref={sliderRef}
        className="flex gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory scroll-smooth pb-1"
      >
        {items.map((item) => (
          <Link
            key={item.id}
            href={item.href}
            className="group min-w-[270px] sm:min-w-[320px] md:min-w-[calc((100%-2.5rem)/3)] max-w-[calc((100%-2.5rem)/3)] snap-start shrink-0 rounded-xl border border-slate-200 bg-white p-4 space-y-2.5 hover:border-slate-300 transition"
          >
            <h3 className="text-base sm:text-lg font-extrabold text-slate-950 group-hover:text-blue-700 leading-snug line-clamp-2">
              {item.title}
            </h3>

            {/* 3-Line Editorial Summary */}
            <p className="text-xs sm:text-[13px] text-slate-600 group-hover:text-slate-900 leading-relaxed line-clamp-3 transition">
              {item.description}
            </p>
          </Link>
        ))}
      </div>

      {/* Bottom-Right Action Link */}
      <div className="flex justify-end pt-0.5">
        <Link
          href="/global-markets"
          className="text-xs sm:text-[13px] font-bold text-blue-700 hover:text-blue-900 hover:underline transition"
        >
          Show all trending watchlist ideas
        </Link>
      </div>
    </section>
  );
}
