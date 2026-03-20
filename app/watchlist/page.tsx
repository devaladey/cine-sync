'use client';

import { useState, useMemo } from 'react';
import { Navbar } from '@/components/navbar';
import { MovieCard } from '@/components/movie-card';
import { SearchBar } from '@/components/search-bar';
import { ProtectedRoute } from '@/components/protected-route';
import { Button } from '@/components/ui/button';
import { List, CheckCircle, Eye, Heart } from 'lucide-react';
import { useWatchlist } from '@/hooks/use-watchlist';
import { movies } from '@/lib/mock-data';

type WatchlistStatus = 'want-to-watch' | 'currently-watching' | 'watched';

function WatchlistContent() {
  const { isLoading, getWatchlistByStatus, updateStatus, watchlist } = useWatchlist();
  const [activeTab, setActiveTab] = useState<WatchlistStatus | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const watchlistMovieIds = Object.keys(watchlist);
  const watchlistMovies = movies.filter((m) => watchlistMovieIds.includes(m.id));

  const filteredMovies = useMemo(() => {
    let result = watchlistMovies;

    if (activeTab !== 'all') {
      const itemsInStatus = getWatchlistByStatus(activeTab);
      const idsInStatus = itemsInStatus.map((item) => item.id);
      result = result.filter((m) => idsInStatus.includes(m.id));
    }

    if (searchQuery) {
      result = result.filter(
        (m) =>
          m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          m.director.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return result;
  }, [activeTab, searchQuery, watchlistMovies, getWatchlistByStatus]);

  const tabs: { id: WatchlistStatus | 'all'; label: string; icon: React.ReactNode; color: string }[] = [
    { id: 'all', label: 'All', icon: <List className="h-4 w-4" />, color: 'bg-primary/10 text-primary' },
    { id: 'want-to-watch', label: 'Want to Watch', icon: <Heart className="h-4 w-4" />, color: 'bg-red-500/10 text-red-500' },
    { id: 'currently-watching', label: 'Currently Watching', icon: <Eye className="h-4 w-4" />, color: 'bg-blue-500/10 text-blue-500' },
    { id: 'watched', label: 'Watched', icon: <CheckCircle className="h-4 w-4" />, color: 'bg-green-500/10 text-green-500' },
  ];

  const counts = {
    all: watchlistMovies.length,
    'want-to-watch': getWatchlistByStatus('want-to-watch').length,
    'currently-watching': getWatchlistByStatus('currently-watching').length,
    watched: getWatchlistByStatus('watched').length,
  };

  if (isLoading) {
    return (
      <main className="min-h-screen bg-background">
        <Navbar />
        <div className="flex items-center justify-center py-24">
          <p className="text-muted-foreground">Loading your watchlist...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Header */}
      <section className="border-b border-border/40 bg-card/50 px-6 py-8 md:px-12">
        <div className="mx-auto max-w-7xl space-y-6">
          <div className="space-y-2">
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">My Watchlist</h1>
            <p className="text-muted-foreground">
              {watchlistMovies.length} {watchlistMovies.length === 1 ? 'movie' : 'movies'} in your collection
            </p>
          </div>

          <SearchBar onSearch={setSearchQuery} placeholder="Search your watchlist..." />
        </div>
      </section>

      {/* Tabs */}
      <section className="sticky top-16 z-40 border-b border-border/40 bg-background/95 backdrop-blur-md px-6 md:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="flex gap-2 overflow-x-auto pb-4 pt-4 no-scrollbar">
            {tabs.map(({ id, label, icon, color }) => (
              <Button
                key={id}
                variant={activeTab === id ? 'default' : 'outline'}
                size="sm"
                className="gap-2 whitespace-nowrap"
                onClick={() => setActiveTab(id)}
              >
                <span className={activeTab === id ? '' : color}>{icon}</span>
                {label}
                {counts[id as keyof typeof counts] > 0 && (
                  <span className="ml-1 rounded-full bg-primary/20 px-2 py-0.5 text-xs">
                    {counts[id as keyof typeof counts]}
                  </span>
                )}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="px-6 py-12 md:px-12">
        <div className="mx-auto max-w-7xl">
          {filteredMovies.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-card">
                <List className="h-8 w-8 text-muted-foreground" />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-2">
                {searchQuery ? 'No movies found' : 'Your watchlist is empty'}
              </h2>
              <p className="text-muted-foreground max-w-sm">
                {searchQuery
                  ? 'Try searching with different keywords'
                  : "Start building your watchlist by adding movies from the home page"}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
              {filteredMovies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

export default function Watchlist() {
  return (
    <ProtectedRoute>
      <WatchlistContent />
    </ProtectedRoute>
  );
}
