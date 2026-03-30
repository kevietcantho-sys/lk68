'use client';

import { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import type { LiveRoom } from '@lk68/types';

declare global {
  interface Window {
    TCPlayer?: (
      id: string,
      options: Record<string, unknown>,
    ) => { destroy: () => void };
  }
}

interface LiveStreamProps {
  liveRooms?: LiveRoom[];
}

export default function LiveStream({ liveRooms }: LiveStreamProps) {
  const t = useTranslations('game');
  const containerRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<{ destroy: () => void } | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [error, setError] = useState(false);

  const pullUrl = liveRooms?.[0]?.pull_url;

  useEffect(() => {
    if (!pullUrl) return;

    // Try TCPlayer first
    if (window.TCPlayer) {
      try {
        playerRef.current = window.TCPlayer('tc-player', {
          sources: [{ src: pullUrl }],
          autoplay: true,
          live: true,
          controls: false,
          width: '100%',
          height: '100%',
        });
        return () => {
          playerRef.current?.destroy();
          playerRef.current = null;
        };
      } catch {
        // Fall through to video element
      }
    }

    // Fallback: native video element
    const video = videoRef.current;
    if (video) {
      video.src = pullUrl;
      video.play().catch(() => setError(true));
    }

    return () => {
      playerRef.current?.destroy();
      playerRef.current = null;
    };
  }, [pullUrl]);

  if (!pullUrl) {
    return (
      <div className="flex aspect-video w-full items-center justify-center rounded-xl bg-surface">
        <p className="text-sm text-gray-400">{t('liveStream')} - N/A</p>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="relative aspect-video w-full overflow-hidden rounded-xl bg-black"
    >
      {/* TCPlayer container */}
      <div id="tc-player" className="absolute inset-0" />

      {/* Fallback video element (hidden when TCPlayer is active) */}
      {!window?.TCPlayer && !error && (
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          playsInline
          muted
        />
      )}

      {error && (
        <div className="absolute inset-0 flex items-center justify-center">
          <p className="text-sm text-gray-400">{t('liveStream')} - N/A</p>
        </div>
      )}
    </div>
  );
}
