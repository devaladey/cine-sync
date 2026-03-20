'use client';

import { useState, useMemo } from 'react';
import Image from 'next/image';
import { Navbar } from '@/components/navbar';
import { MovieCarousel } from '@/components/movie-carousel';
import { SearchBar } from '@/components/search-bar';
import { FilterDropdown } from '@/components/filter-dropdown';
import { ProtectedRoute } from '@/components/protected-route';
import { Button } from '@/components/ui/button';
import { Play, Info } from 'lucide-react';
import { movies, genres, categories } from '@/lib/mock-data';

function HomeContent() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);

  const featuredMovie = movies[0];

  const filteredMovies = useMemo(() => {
    return movies.filter((movie) => {
      const matchesSearch =
        movie.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        movie.description.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesGenre =
        selectedGenres.length === 0 || movie.genre.some((g) => selectedGenres.includes(g));

      return matchesSearch && matchesGenre;
    });
  }, [searchQuery, selectedGenres]);

  const trendingMovies = filteredMovies.slice(0, 6);
  const classicMovies = movies.filter((m) => m.year <= 1999);
  const recentMovies = movies.filter((m) => m.year >= 2020);

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      {/* Hero Section */}
      <section className="relative h-[500px] w-full overflow-hidden md:h-[600px]">
        <Image
          src={featuredMovie.backdrop}
          alt={featuredMovie.title}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/50 to-transparent" />

        <div className="absolute inset-0 flex flex-col justify-center px-6 md:px-12">
          <div className="max-w-2xl space-y-6">
            <div className="space-y-2">
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-foreground">
                {featuredMovie.title}
              </h1>
              <p className="text-base md:text-lg text-muted-foreground">{featuredMovie.description}</p>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <span className="inline-block h-2 w-2 rounded-full bg-primary" />
                {featuredMovie.year}
              </span>
              <span>{featuredMovie.genre.join(', ')}</span>
              <span>Director: {featuredMovie.director}</span>
            </div>

            <div className="flex gap-4 pt-4">
              <Button size="lg" className="gap-2 bg-primary hover:bg-primary/90">
                <Play className="h-5 w-5" />
                Watch Now
              </Button>
              <Button size="lg" variant="outline" className="gap-2">
                <Info className="h-5 w-5" />
                More Info
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="border-b border-border/40 bg-card/50 px-6 py-8 md:px-12">
        <div className="mx-auto max-w-7xl space-y-4">
          <SearchBar onSearch={setSearchQuery} />
          <div className="flex gap-2 flex-wrap">
            <FilterDropdown
              items={genres.slice(1)}
              onFilterChange={setSelectedGenres}
              placeholder="Genres"
            />
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="px-6 py-12 md:px-12">
        <div className="mx-auto max-w-7xl space-y-16">
          {/* Trending Section */}
          <MovieCarousel
            title="Featured Movies"
            description={searchQuery || selectedGenres.length > 0 ? 'Filtered results' : 'What everyone is watching'}
            movies={trendingMovies}
          />

          {!searchQuery && selectedGenres.length === 0 && (
            <>
              {/* Classics Section */}
              <MovieCarousel
                title="Timeless Classics"
                description="Masterpieces that defined cinema"
                movies={classicMovies}
              />

              {/* Recent Section */}
              <MovieCarousel
                title="Recently Added"
                description="Fresh arrivals to our collection"
                movies={recentMovies}
              />
            </>
          )}
        </div>
      </section>
    </main>
  );
}

export default function Home() {
  return (
    <ProtectedRoute>
      <HomeContent />
    </ProtectedRoute>
  );
}
