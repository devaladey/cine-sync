'use client';

import { useState, useEffect, useCallback } from 'react';

export interface WatchlistItem {
  id: string;
  status: 'want-to-watch' | 'currently-watching' | 'watched';
  rating?: number;
  watchedDate?: string;
  watchProgress?: number; // 0-100 percentage
  addedDate: string;
}

interface WatchlistData {
  [movieId: string]: WatchlistItem;
}

const STORAGE_KEY = 'cinesync-watchlist';

export function useWatchlist() {
  const [watchlist, setWatchlist] = useState<WatchlistData>({});
  const [isLoading, setIsLoading] = useState(true);

  // Initialize from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setWatchlist(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Failed to load watchlist from localStorage:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Persist to localStorage whenever watchlist changes
  useEffect(() => {
    if (!isLoading) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(watchlist));
      } catch (error) {
        console.error('Failed to save watchlist to localStorage:', error);
      }
    }
  }, [watchlist, isLoading]);

  const addToWatchlist = useCallback((movieId: string, status: 'want-to-watch' | 'currently-watching' | 'watched' = 'want-to-watch') => {
    setWatchlist((prev) => ({
      ...prev,
      [movieId]: {
        id: movieId,
        status,
        addedDate: new Date().toISOString(),
        watchProgress: 0,
      },
    }));
  }, []);

  const removeFromWatchlist = useCallback((movieId: string) => {
    setWatchlist((prev) => {
      const updated = { ...prev };
      delete updated[movieId];
      return updated;
    });
  }, []);

  const updateStatus = useCallback((movieId: string, status: 'want-to-watch' | 'currently-watching' | 'watched') => {
    setWatchlist((prev) => ({
      ...prev,
      [movieId]: {
        ...prev[movieId],
        status,
        watchedDate: status === 'watched' ? new Date().toISOString() : prev[movieId]?.watchedDate,
      },
    }));
  }, []);

  const updateRating = useCallback((movieId: string, rating: number) => {
    setWatchlist((prev) => ({
      ...prev,
      [movieId]: {
        ...prev[movieId],
        rating: Math.min(Math.max(rating, 0), 10),
      },
    }));
  }, []);

  const updateWatchProgress = useCallback((movieId: string, progress: number) => {
    setWatchlist((prev) => ({
      ...prev,
      [movieId]: {
        ...prev[movieId],
        watchProgress: Math.min(Math.max(progress, 0), 100),
      },
    }));
  }, []);

  const getMovieStatus = useCallback((movieId: string) => {
    return watchlist[movieId]?.status || null;
  }, [watchlist]);

  const isInWatchlist = useCallback((movieId: string) => {
    return movieId in watchlist;
  }, [watchlist]);

  const getWatchlistByStatus = useCallback((status: 'want-to-watch' | 'currently-watching' | 'watched') => {
    return Object.values(watchlist).filter((item) => item.status === status);
  }, [watchlist]);

  return {
    watchlist,
    isLoading,
    addToWatchlist,
    removeFromWatchlist,
    updateStatus,
    updateRating,
    updateWatchProgress,
    getMovieStatus,
    isInWatchlist,
    getWatchlistByStatus,
  };
}
