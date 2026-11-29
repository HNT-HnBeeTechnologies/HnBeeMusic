"use client";

import { useEffect, useRef } from "react";
import type { UnifiedTrack } from "@/lib/audio/types";
import { usePlaybackTimeStore } from "@/store/usePlaybackTimeStore";

interface MediaSessionHandlers {
  onPlay: () => void;
  onPause: () => void;
  onPrev: () => void;
  onNext: () => void;
  onSeekTo: (seconds: number) => void;
}

interface UseMediaSessionParams extends MediaSessionHandlers {
  currentTrack: UnifiedTrack | null;
  isPlaying: boolean;
}

const ARTWORK_SIZES = [
  "512x512",
  "384x384",
  "256x256",
  "192x192",
  "128x128",
  "96x96",
];

const MEDIA_ACTIONS: readonly MediaSessionAction[] = [
  "play",
  "pause",
  "previoustrack",
  "nexttrack",
  "seekto",
  "seekbackward",
  "seekforward",
];

function safeSetActionHandler(
  action: MediaSessionAction,
  handler: MediaSessionActionHandler | null
): void {
  if (typeof navigator === "undefined" || !("mediaSession" in navigator)) return;
  try {
    navigator.mediaSession.setActionHandler(action, handler);
  } catch {}
}

function resolveAbsoluteArtworkUrl(raw?: string): string {
  const fallback = "/icon.png";
  const src = (raw || "").trim() || fallback;
  if (typeof window === "undefined") return src;
  try {
    return new URL(src, window.location.origin).href;
  } catch {
    return `${window.location.origin}${fallback}`;
  }
}

function guessArtworkMimeType(url: string): string {
  const lower = url.toLowerCase();
  if (lower.includes(".png")) return "image/png";
  if (lower.includes(".webp")) return "image/webp";
  return "image/jpeg";
}

function applyTrackMetadata(track: UnifiedTrack | null): void {
  if (
    typeof navigator === "undefined" ||
    !("mediaSession" in navigator) ||
    typeof MediaMetadata === "undefined" ||
    !track
  ) {
    return;
  }

  const artworkSrc = resolveAbsoluteArtworkUrl(track.thumbnail);
  const artworkType = guessArtworkMimeType(artworkSrc);

  try {
    navigator.mediaSession.metadata = new MediaMetadata({
      title: track.title || "HnBeeMusic",
      artist: track.artist || "Unknown Artist",
      album: "HnBeeMusic — HNT & HNM",
      artwork: ARTWORK_SIZES.map((sizes) => ({
        src: artworkSrc,
        sizes,
        type: artworkType,
      })),
    });
  } catch {}
}

function pushMediaPositionState(progress: number, duration: number): void {
  if (
    typeof navigator === "undefined" ||
    !("mediaSession" in navigator) ||
    typeof navigator.mediaSession.setPositionState !== "function"
  ) {
    return;
  }
  if (!Number.isFinite(duration) || duration <= 0 || !Number.isFinite(progress)) {
    return;
  }
  try {
    navigator.mediaSession.setPositionState({
      duration,
      playbackRate: 1,
      position: Math.min(Math.max(0, progress), duration),
    });
  } catch {}
}

function bindMediaActionHandlers(handlers: MediaSessionHandlers): void {
  safeSetActionHandler("play", handlers.onPlay);
  safeSetActionHandler("pause", handlers.onPause);
  safeSetActionHandler("previoustrack", handlers.onPrev);
  safeSetActionHandler("nexttrack", handlers.onNext);
  safeSetActionHandler("seekto", (details) => {
    if (
      typeof details.seekTime === "number" &&
      Number.isFinite(details.seekTime)
    ) {
      const target = Math.max(0, details.seekTime);
      handlers.onSeekTo(target);
      const { duration } = usePlaybackTimeStore.getState();
      pushMediaPositionState(target, duration);
    }
  });
  safeSetActionHandler("seekbackward", (details) => {
    const offset = details.seekOffset || 10;
    const { progress, duration } = usePlaybackTimeStore.getState();
    const target = Math.max(0, progress - offset);
    handlers.onSeekTo(target);
    pushMediaPositionState(target, duration);
  });
  safeSetActionHandler("seekforward", (details) => {
    const offset = details.seekOffset || 10;
    const { progress, duration } = usePlaybackTimeStore.getState();
    const target =
      duration > 0
        ? Math.min(duration, progress + offset)
        : progress + offset;
    handlers.onSeekTo(target);
    pushMediaPositionState(target, duration);
  });
}

export function syncMediaSessionOnPlaying(
  track: UnifiedTrack | null,
  handlers: MediaSessionHandlers
): void {
  if (typeof navigator === "undefined" || !("mediaSession" in navigator)) {
    return;
  }

  applyTrackMetadata(track);

  try {
    navigator.mediaSession.playbackState = "playing";
  } catch {}

  bindMediaActionHandlers(handlers);

  const { progress, duration } = usePlaybackTimeStore.getState();
  pushMediaPositionState(progress, duration || track?.duration || 0);
}

export function useMediaSession({
  currentTrack,
  isPlaying,
  onPlay,
  onPause,
  onPrev,
  onNext,
  onSeekTo,
}: UseMediaSessionParams) {
  const lastPositionPushRef = useRef<number>(0);
  const handlersRef = useRef<MediaSessionHandlers>({
    onPlay,
    onPause,
    onPrev,
    onNext,
    onSeekTo,
  });

  handlersRef.current = {
    onPlay,
    onPause,
    onPrev,
    onNext,
    onSeekTo,
  };

  useEffect(() => {
    if (typeof navigator === "undefined" || !("mediaSession" in navigator)) {
      return;
    }

    bindMediaActionHandlers({
      onPlay: () => handlersRef.current.onPlay(),
      onPause: () => handlersRef.current.onPause(),
      onPrev: () => handlersRef.current.onPrev(),
      onNext: () => handlersRef.current.onNext(),
      onSeekTo: (seconds: number) => handlersRef.current.onSeekTo(seconds),
    });

    return () => {
      for (const action of MEDIA_ACTIONS) {
        safeSetActionHandler(action, null);
      }
    };
  }, []);

  useEffect(() => {
    applyTrackMetadata(currentTrack);
  }, [currentTrack]);

  useEffect(() => {
    if (typeof navigator === "undefined" || !("mediaSession" in navigator)) {
      return;
    }
    try {
      navigator.mediaSession.playbackState = currentTrack
        ? isPlaying
          ? "playing"
          : "paused"
        : "none";
    } catch {}

    if (currentTrack) {
      const { progress, duration } = usePlaybackTimeStore.getState();
      pushMediaPositionState(progress, duration || currentTrack.duration || 0);
    }
  }, [currentTrack, isPlaying]);

  useEffect(() => {
    if (
      typeof navigator === "undefined" ||
      !("mediaSession" in navigator) ||
      typeof navigator.mediaSession.setPositionState !== "function" ||
      !currentTrack
    ) {
      return;
    }

    const pushThrottled = (progress: number, duration: number, force = false) => {
      const now = Date.now();
      if (!force && now - lastPositionPushRef.current < 1000) return;
      if (
        !Number.isFinite(duration) ||
        duration <= 0 ||
        !Number.isFinite(progress)
      ) {
        return;
      }
      lastPositionPushRef.current = now;
      pushMediaPositionState(progress, duration);
    };

    const initial = usePlaybackTimeStore.getState();
    pushThrottled(initial.progress, initial.duration || currentTrack.duration, true);

    const unsubscribe = usePlaybackTimeStore.subscribe((state) => {
      pushThrottled(state.progress, state.duration, false);
    });

    return () => {
      unsubscribe();
    };
  }, [currentTrack]);
}
