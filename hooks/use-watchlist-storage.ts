'use client';

import { useState, useEffect, useCallback } from 'react';

export interface WatchlistItem {
  movieId: number;
  status: 'want-to-watch' | 'currently-watching' | 'watched';
  rating?: number;
  watchedAt?: string;
  watchProgress?: number; // 0-100
  lastWatchedAt?: string;
}

export interface WatchlistData {
  items: WatchlistItem[];
  lastUpdated: string;
}

const WATCHLIST_STORAGE_KEY = 'cinesync_watchlist';
const DEFAULT_DATA: WatchlistData = {
  items: [],
  lastUpdated: new Date().toISOString(),
};

export function useWatchlistStorage() {
  const [data, setData] = useState<WatchlistData>(DEFAULT_DATA);
  const [isLoaded, setIsLoaded] = useState(false);

  // Initialize from localStorage
  useEffect(() => {
    const stored = localStorage.getItem(WATCHLIST_STORAGE_KEY);
    if (stored) {
      try {
        setData(JSON.parse(stored));
      } catch (error) {
        console.error('Failed to parse watchlist data:', error);
        setData(DEFAULT_DATA);
      }
    }
    setIsLoaded(true);
  }, []);

  // Persist to localStorage whenever data changes
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(
        WATCHLIST_STORAGE_KEY,
        JSON.stringify({
          ...data,
          lastUpdated: new Date().toISOString(),
        })
      );
    }
  }, [data, isLoaded]);

  const addToWatchlist = useCallback((movieId: number, status: WatchlistItem['status']) => {
    setData((prev) => {
      const exists = prev.items.find((item) => item.movieId === movieId);
      if (exists) {
        return prev;
      }
      return {
        ...prev,
        items: [...prev.items, { movieId, status }],
      };
    });
  }, []);

  const removeFromWatchlist = useCallback((movieId: number) => {
    setData((prev) => ({
      ...prev,
      items: prev.items.filter((item) => item.movieId !== movieId),
    }));
  }, []);

  const updateStatus = useCallback((movieId: number, status: WatchlistItem['status']) => {
    setData((prev) => ({
      ...prev,
      items: prev.items.map((item) =>
        item.movieId === movieId ? { ...item, status } : item
      ),
    }));
  }, []);

  const setRating = useCallback((movieId: number, rating: number) => {
    setData((prev) => ({
      ...prev,
      items: prev.items.map((item) =>
        item.movieId === movieId ? { ...item, rating } : item
      ),
    }));
  }, []);

  const updateWatchProgress = useCallback((movieId: number, progress: number) => {
    setData((prev) => ({
      ...prev,
      items: prev.items.map((item) =>
        item.movieId === movieId
          ? { ...item, watchProgress: progress, lastWatchedAt: new Date().toISOString() }
          : item
      ),
    }));
  }, []);

  const getMovieData = useCallback((movieId: number) => {
    return data.items.find((item) => item.movieId === movieId);
  }, [data.items]);

  const getByStatus = useCallback((status: WatchlistItem['status']) => {
    return data.items.filter((item) => item.status === status);
  }, [data.items]);

  const isInWatchlist = useCallback((movieId: number) => {
    return data.items.some((item) => item.movieId === movieId);
  }, [data.items]);

  return {
    data,
    isLoaded,
    addToWatchlist,
    removeFromWatchlist,
    updateStatus,
    setRating,
    updateWatchProgress,
    getMovieData,
    getByStatus,
    isInWatchlist,
  };
}
