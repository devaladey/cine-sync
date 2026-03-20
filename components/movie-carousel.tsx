'use client';

import { useState, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { MovieCard } from '@/components/movie-card';
import { Movie } from '@/lib/mock-data';

interface MovieCarouselProps {
  title: string;
  description?: string;
  movies: Movie[];
}

export function MovieCarousel({ title, description, movies }: MovieCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    if (scrollRef.current) {
      setCanScrollLeft(scrollRef.current.scrollLeft > 0);
      setCanScrollRight(
        scrollRef.current.scrollLeft < scrollRef.current.scrollWidth - scrollRef.current.clientWidth - 10
      );
    }
  };

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 300;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
      setTimeout(checkScroll, 100);
    }
  };

  return (
    <section className="relative w-full">
      <div className="mb-6 flex items-start justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-foreground">{title}</h2>
          {description && <p className="mt-2 text-sm text-muted-foreground">{description}</p>}
        </div>
        <div className="flex gap-2">
          {canScrollLeft && (
            <Button
              variant="ghost"
              size="icon"
              className="h-10 w-10 rounded-full bg-primary/10 hover:bg-primary/20"
              onClick={() => scroll('left')}
            >
              <ChevronLeft className="h-5 w-5 text-primary" />
            </Button>
          )}
          {canScrollRight && (
            <Button
              variant="ghost"
              size="icon"
              className="h-10 w-10 rounded-full bg-primary/10 hover:bg-primary/20"
              onClick={() => scroll('right')}
            >
              <ChevronRight className="h-5 w-5 text-primary" />
            </Button>
          )}
        </div>
      </div>

      <div
        ref={scrollRef}
        onScroll={checkScroll}
        onLoad={checkScroll}
        className="flex gap-4 overflow-x-auto pb-4 no-scrollbar"
        style={{ scrollbarWidth: 'none' }}
      >
        {movies.map((movie) => (
          <div key={movie.id} className="min-w-[calc((100%-12px)/5)] flex-shrink-0 md:min-w-[calc((100%-12px)/6)]">
            <MovieCard movie={movie} />
          </div>
        ))}
      </div>
    </section>
  );
}
