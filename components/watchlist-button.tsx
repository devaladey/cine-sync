'use client';

import { useState } from 'react';
import { Plus, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useWatchlist } from '@/hooks/use-watchlist';

interface WatchlistButtonProps {
  movieId: string;
  onStatusChange?: (status: 'want-to-watch' | 'currently-watching' | 'watched' | null) => void;
}

export function WatchlistButton({ movieId, onStatusChange }: WatchlistButtonProps) {
  const { isInWatchlist, addToWatchlist, removeFromWatchlist, isLoading } = useWatchlist();
  const [isAnimating, setIsAnimating] = useState(false);

  const inWatchlist = isInWatchlist(movieId);

  const handleToggle = () => {
    setIsAnimating(true);

    if (inWatchlist) {
      removeFromWatchlist(movieId);
      onStatusChange?.(null);
    } else {
      addToWatchlist(movieId, 'want-to-watch');
      onStatusChange?.('want-to-watch');
    }

    setTimeout(() => setIsAnimating(false), 600);
  };

  if (isLoading) {
    return (
      <Button size="lg" variant="outline" disabled>
        Loading...
      </Button>
    );
  }

  return (
    <Button
      size="lg"
      variant={inWatchlist ? 'default' : 'outline'}
      className={`gap-2 transition-all duration-200 ${isAnimating ? 'scale-95' : 'scale-100'}`}
      onClick={handleToggle}
    >
      {inWatchlist ? (
        <>
          <Check className="h-5 w-5" />
          In Watchlist
        </>
      ) : (
        <>
          <Plus className="h-5 w-5" />
          Add to Watchlist
        </>
      )}
    </Button>
  );
}
