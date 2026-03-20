'use client';

import { useState, useMemo } from 'react';
import { Navbar } from '@/components/navbar';
import { MovieCarousel } from '@/components/movie-carousel';
import { ProtectedRoute } from '@/components/protected-route';
import { Button } from '@/components/ui/button';
import { RefreshCw, Sparkles } from 'lucide-react';
import { useWatchlist } from '@/hooks/use-watchlist';
import { movies, genres } from '@/lib/mock-data';

function RecommendationsContent() {
  const { isLoading } = useWatchlist();
  const [selectedGenres, setSelectedGenres] = useState<string[]>(['Sci-Fi']);

  const recommendedMovies = useMemo(() => {
    if (selectedGenres.length === 0) return movies;

    return movies.filter((movie) => movie.genre.some((g) => selectedGenres.includes(g)));
  }, [selectedGenres]);

  const toggleGenre = (genre: string) => {
    setSelectedGenres((prev) =>
      prev.includes(genre) ? prev.filter((g) => g !== genre) : [...prev, genre]
    );
  };

  const topRated = [...recommendedMovies].sort((a, b) => b.rating - a.rating).slice(0, 8);
  const recents = [...recommendedMovies].sort(
    (a, b) => new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime()
  );
  const classics = recommendedMovies.filter((m) => m.year < 2000).slice(0, 8);

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Header */}
      <section className="border-b border-border/40 bg-gradient-to-b from-primary/5 to-transparent px-6 py-12 md:px-12">
        <div className="mx-auto max-w-7xl space-y-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Sparkles className="h-6 w-6 text-primary" />
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
                Recommendations
              </h1>
            </div>
            <p className="text-muted-foreground">
              Discover movies tailored to your interests
            </p>
          </div>

          {/* Genre Filter */}
          <div className="space-y-4">
            <p className="text-sm font-semibold text-foreground">Filter by genres:</p>
            <div className="flex flex-wrap gap-2">
              {genres.slice(1).map((genre) => (
                <Button
                  key={genre}
                  variant={selectedGenres.includes(genre) ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => toggleGenre(genre)}
                  className="transition-all duration-200"
                >
                  {genre}
                </Button>
              ))}
            </div>
            {selectedGenres.length > 0 && (
              <Button
                variant="ghost"
                size="sm"
                className="gap-2"
                onClick={() => setSelectedGenres([])}
              >
                <RefreshCw className="h-4 w-4" />
                Clear filters
              </Button>
            )}
          </div>
        </div>
      </section>

      {/* Recommendations */}
      <section className="px-6 py-12 md:px-12">
        <div className="mx-auto max-w-7xl space-y-16">
          {recommendedMovies.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <Sparkles className="mb-4 h-12 w-12 text-muted-foreground" />
              <h2 className="text-2xl font-bold text-foreground mb-2">No matches found</h2>
              <p className="text-muted-foreground max-w-sm">
                Try adjusting your genre filters to discover more movies
              </p>
              <Button
                className="mt-6"
                onClick={() => setSelectedGenres([])}
              >
                Clear filters
              </Button>
            </div>
          ) : (
            <>
              {/* Top Rated */}
              <MovieCarousel
                title="Top Rated"
                description={`Best rated ${selectedGenres.length > 0 ? selectedGenres.join(', ') : ''} movies`}
                movies={topRated}
              />

              {/* Recent Releases */}
              <MovieCarousel
                title="Recent Releases"
                description={`New ${selectedGenres.length > 0 ? selectedGenres.join(', ') : ''} movies`}
                movies={recents.slice(0, 8)}
              />

              {/* Classics */}
              {classics.length > 0 && (
                <MovieCarousel
                  title="Timeless Gems"
                  description="Essential classic films worth watching"
                  movies={classics}
                />
              )}
            </>
          )}
        </div>
      </section>
    </main>
  );
}

export default function Recommendations() {
  return (
    <ProtectedRoute>
      <RecommendationsContent />
    </ProtectedRoute>
  );
}
