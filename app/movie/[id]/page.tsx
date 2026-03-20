'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft, Play, Star, Clock, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Navbar } from '@/components/navbar';
import { MovieCarousel } from '@/components/movie-carousel';
import { WatchlistButton } from '@/components/watchlist-button';
import { VideoPlayer } from '@/components/video-player';
import { ProtectedRoute } from '@/components/protected-route';
import { useWatchlist } from '@/hooks/use-watchlist';
import { movies } from '@/lib/mock-data';

function MovieDetailsContent() {
  const params = useParams();
  const movieId = params.id as string;
  const movie = movies.find((m) => m.id === movieId);
  const { updateWatchProgress, watchlist } = useWatchlist();
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const movieData = watchlist[movieId];

  if (!movie) {
    return (
      <main className="min-h-screen bg-background">
        <Navbar />
        <div className="flex items-center justify-center px-6 py-24">
          <div className="text-center space-y-4">
            <h1 className="text-2xl font-bold text-foreground">Movie Not Found</h1>
            <Link href="/">
              <Button>Back to Home</Button>
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const relatedMovies = movies.filter((m) => m.id !== movieId && m.genre.some((g) => movie.genre.includes(g)));

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Backdrop */}
      <section className="relative h-[400px] w-full overflow-hidden md:h-[500px]">
        <Image src={movie.backdrop} alt={movie.title} fill className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-transparent to-background" />

        <Link href="/" className="absolute top-8 left-6 md:left-12 z-10">
          <Button variant="outline" size="icon" className="bg-background/50 hover:bg-background/70">
            <ArrowLeft className="h-5 w-5" />
          </Button>
        </Link>
      </section>

      {/* Content */}
      <section className="relative -mt-24 px-6 md:px-12 pb-12">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-8 md:flex-row md:gap-12">
            {/* Poster */}
            <div className="flex-shrink-0 w-full md:w-80">
              <div className="relative aspect-[2/3] overflow-hidden rounded-lg shadow-2xl">
                <Image
                  src={movie.image}
                  alt={movie.title}
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* Details */}
            <div className="flex-1 space-y-6 pt-4 md:pt-8">
              <div className="space-y-2">
                <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">{movie.title}</h1>
                <p className="text-lg text-muted-foreground">{movie.year}</p>
              </div>

              {/* Stats */}
              <div className="flex flex-wrap gap-6">
                <div className="space-y-1">
                  <p className="text-xs uppercase text-muted-foreground font-semibold">Rating</p>
                  <div className="flex items-center gap-2">
                    <Star className="h-5 w-5 fill-primary text-primary" />
                    <span className="text-2xl font-bold text-foreground">{movie.rating}</span>
                  </div>
                </div>

                <div className="space-y-1">
                  <p className="text-xs uppercase text-muted-foreground font-semibold">Duration</p>
                  <div className="flex items-center gap-2 text-2xl font-bold text-foreground">
                    <Clock className="h-5 w-5" />
                    {Math.floor(movie.duration / 60)}h {movie.duration % 60}m
                  </div>
                </div>

                <div className="space-y-1">
                  <p className="text-xs uppercase text-muted-foreground font-semibold">Released</p>
                  <div className="flex items-center gap-2 text-2xl font-bold text-foreground">
                    <Calendar className="h-5 w-5" />
                    {new Date(movie.releaseDate).getFullYear()}
                  </div>
                </div>
              </div>

              {/* Genres */}
              <div className="flex flex-wrap gap-2">
                {movie.genre.map((g) => (
                  <span
                    key={g}
                    className="inline-block rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary"
                  >
                    {g}
                  </span>
                ))}
              </div>

              {/* Description */}
              <div className="space-y-2 pt-4">
                <p className="text-lg font-semibold text-foreground">About</p>
                <p className="text-base leading-relaxed text-muted-foreground">{movie.description}</p>
              </div>

              {/* Credits */}
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 pt-6 border-t border-border/40">
                <div className="space-y-2">
                  <p className="text-xs uppercase text-muted-foreground font-semibold">Director</p>
                  <p className="text-base font-medium text-foreground">{movie.director}</p>
                </div>

                <div className="space-y-2">
                  <p className="text-xs uppercase text-muted-foreground font-semibold">Cast</p>
                  <p className="text-base font-medium text-foreground">{movie.cast.join(', ')}</p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-4 pt-6">
                <Button
                  size="lg"
                  className="flex-1 gap-2 bg-primary hover:bg-primary/90"
                  onClick={() => setIsVideoOpen(true)}
                >
                  <Play className="h-5 w-5" />
                  Watch Now
                </Button>
                <WatchlistButton movieId={movieId} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Movies */}
      {relatedMovies.length > 0 && (
        <section className="border-t border-border/40 px-6 py-12 md:px-12">
          <div className="mx-auto max-w-7xl">
            <MovieCarousel
              title="Similar Movies"
              description="You might also like these"
              movies={relatedMovies.slice(0, 8)}
            />
          </div>
        </section>
      )}

      {/* Video Player Modal */}
      {isVideoOpen && movie && (
        <VideoPlayer
          src={movie.videoUrl}
          title={movie.title}
          onClose={() => setIsVideoOpen(false)}
          onProgressChange={(progress) => updateWatchProgress(movieId, progress)}
          initialProgress={movieData?.watchProgress || 0}
        />
      )}
    </main>
  );
}

export default function MovieDetails() {
  return (
    <ProtectedRoute>
      <MovieDetailsContent />
    </ProtectedRoute>
  );
}
