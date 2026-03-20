'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Star, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Movie } from '@/lib/mock-data';

interface MovieCardProps {
  movie: Movie;
  variant?: 'default' | 'large';
}

export function MovieCard({ movie, variant = 'default' }: MovieCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  if (variant === 'large') {
    return (
      <Link href={`/movie/${movie.id}`}>
        <div className="group relative cursor-pointer overflow-hidden rounded-lg">
          <div className="relative aspect-[2/3] w-full overflow-hidden bg-card">
            <Image
              src={movie.image}
              alt={movie.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </div>
          <div className="absolute bottom-0 left-0 right-0 translate-y-full transform transition-transform duration-300 group-hover:translate-y-0">
            <div className="space-y-3 bg-gradient-to-t from-background to-background/80 p-4 pt-8">
              <h3 className="font-semibold text-foreground line-clamp-2 text-sm">{movie.title}</h3>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-primary text-primary" />
                  <span className="text-sm text-muted-foreground">{movie.rating}</span>
                </div>
                <span className="text-xs text-muted-foreground">{movie.year}</span>
              </div>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <div
      className="group relative overflow-hidden rounded-lg bg-card transition-all duration-300 hover:scale-105 glow-primary hover:shadow-xl"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link href={`/movie/${movie.id}`}>
        <div className="relative aspect-[2/3] w-full overflow-hidden bg-muted">
          <Image
            src={movie.image}
            alt={movie.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
        </div>
      </Link>

      {isHovered && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-background/95 backdrop-blur-sm transition-all duration-300">
          <Link href={`/movie/${movie.id}`} className="w-full flex-1 flex items-center justify-center">
            <span className="text-sm font-medium text-foreground">View Details</span>
          </Link>
          <Button
            size="sm"
            variant="outline"
            className="mx-2 mb-2 w-fit"
            onClick={(e) => {
              e.preventDefault();
            }}
          >
            <Plus className="h-4 w-4 mr-1" />
            Add to List
          </Button>
        </div>
      )}

      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-background to-transparent p-3">
        <h3 className="text-sm font-semibold text-foreground line-clamp-1">{movie.title}</h3>
        <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Star className="h-3 w-3 fill-primary text-primary" />
            <span>{movie.rating}</span>
          </div>
          <span>{movie.year}</span>
        </div>
      </div>
    </div>
  );
}
