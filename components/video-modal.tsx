'use client';

import { VideoPlayer } from './video-player';

interface VideoModalProps {
  isOpen: boolean;
  movieTitle: string;
  videoUrl: string;
  onClose: () => void;
  onProgressChange?: (progress: number) => void;
  initialProgress?: number;
}

export function VideoModal({
  isOpen,
  movieTitle,
  videoUrl,
  onClose,
  onProgressChange,
  initialProgress = 0,
}: VideoModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/90">
      <VideoPlayer
        src={videoUrl}
        title={movieTitle}
        onClose={onClose}
        onProgressChange={onProgressChange}
        initialProgress={initialProgress}
      />
    </div>
  );
}
