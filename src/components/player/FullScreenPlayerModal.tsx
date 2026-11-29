"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  Headphones,
  Heart,
  ListMusic,
  Loader2,
  MicVocal,
  Pause,
  Play,
  Repeat,
  Repeat1,
  Shuffle,
  SkipBack,
  SkipForward,
} from "lucide-react";
import { usePlayerStore } from "@/store/usePlayerStore";
import { useSettingsStore } from "@/store/useSettingsStore";
import {
  BUTTON_MOTION,
  SPRING_PHYSICS,
  getSourceTheme,
} from "@/lib/ui/source-theme";
import { TrackThumbnail } from "@/components/track/TrackThumbnail";
import { SourceBadge } from "@/components/track/SourceBadge";
import { PlayerSeekBar } from "./PlayerSeekBar";

export function FullScreenPlayerModal() {
  const isOpen = usePlayerStore((s) => s.isFullPlayerOpen);
  const currentTrack = usePlayerStore((s) => s.currentTrack);
  const isPlaying = usePlayerStore((s) => s.isPlaying);
  const isLoading = usePlayerStore((s) => s.isLoading);
  const isShuffle = usePlayerStore((s) => s.isShuffle);
  const repeatMode = usePlayerStore((s) => s.repeatMode);
  const isLiked = usePlayerStore((s) =>
    Boolean(
      s.currentTrack && s.likedTracks.some((t) => t.id === s.currentTrack?.id)
    )
  );

  const setFullPlayerOpen = usePlayerStore((s) => s.setFullPlayerOpen);
  const togglePlay = usePlayerStore((s) => s.togglePlay);
  const playNext = usePlayerStore((s) => s.playNext);
  const playPrev = usePlayerStore((s) => s.playPrev);
  const seekTo = usePlayerStore((s) => s.seekTo);
  const toggleShuffle = usePlayerStore((s) => s.toggleShuffle);
  const cycleRepeatMode = usePlayerStore((s) => s.cycleRepeatMode);
  const toggleLikeTrack = usePlayerStore((s) => s.toggleLikeTrack);
  const setQueueOpen = usePlayerStore((s) => s.setQueueOpen);
  const setLyricsOpen = usePlayerStore((s) => s.setLyricsOpen);
  const audioOnlyMode = useSettingsStore((s) => s.audioOnlyMode);
  const toggleAudioOnlyMode = useSettingsStore((s) => s.toggleAudioOnlyMode);

  const theme = getSourceTheme(currentTrack?.source);
  const swipeStartRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setFullPlayerOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, setFullPlayerOpen]);

  const handleHeaderTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0];
    swipeStartRef.current = t ? { x: t.clientX, y: t.clientY } : null;
  };

  const handleHeaderTouchEnd = (e: React.TouchEvent) => {
    const start = swipeStartRef.current;
    swipeStartRef.current = null;
    const end = e.changedTouches[0];
    if (!start || !end) return;
    const dx = end.clientX - start.x;
    const dy = end.clientY - start.y;
    if (dy > 56 && Math.abs(dy) > Math.abs(dx)) {
      setFullPlayerOpen(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && currentTrack && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.25 }}
          className="hnbee-full-viewport hnbee-overlay-shell fixed inset-0 z-[9999] flex flex-col bg-[#09090b]/96 backdrop-blur-2xl"
        >
          {/* Dynamic Ambient Artwork Glow */}
          {currentTrack.thumbnail && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 bg-cover bg-center opacity-30 blur-[120px] transition-all duration-1000"
              style={{ backgroundImage: `url(${currentTrack.thumbnail})` }}
            />
          )}

          <div
            onTouchStart={handleHeaderTouchStart}
            onTouchEnd={handleHeaderTouchEnd}
            className="pointer-events-auto relative z-20 flex flex-col pb-2.5 pl-[max(1rem,var(--sal))] pr-[max(1rem,var(--sar))] pt-[max(var(--sat),14px)]"
          >
            <div className="mx-auto mb-2.5 h-1.5 w-10 rounded-full bg-white/25 md:hidden" />
            <div className="flex items-center justify-between">
              <motion.button
                type="button"
                {...BUTTON_MOTION}
                onClick={() => setFullPlayerOpen(false)}
                aria-label="Thu gọn trình phát"
                className="pointer-events-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-white shadow-lg hover:bg-white/20"
              >
                <ChevronDown className="h-6 w-6" />
              </motion.button>

            <div className="flex flex-col items-center">
              <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-zinc-400">
                Now Playing
              </span>
              <div className="mt-1">
                <SourceBadge
                  source={currentTrack.source}
                  resolvedSource={currentTrack.resolvedSource}
                />
              </div>
            </div>

            <div className="flex items-center gap-0.5">
              <motion.button
                type="button"
                {...BUTTON_MOTION}
                onClick={toggleAudioOnlyMode}
                aria-label="Chế độ Audio Only / Phát nền"
                title="Chế độ Audio Only / Phát nền"
                className={`flex h-11 w-11 items-center justify-center rounded-xl transition-colors ${
                  audioOnlyMode
                    ? "bg-emerald-500/15 text-emerald-400"
                    : "text-zinc-400 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Headphones className="h-5 w-5" />
              </motion.button>
              <motion.button
                type="button"
                {...BUTTON_MOTION}
                onClick={() => {
                  setFullPlayerOpen(false);
                  setLyricsOpen(true);
                }}
                aria-label="Mở lời bài hát"
                className="flex h-11 w-11 items-center justify-center rounded-xl text-zinc-400 hover:bg-white/10 hover:text-white"
              >
                <MicVocal className="h-5 w-5" />
              </motion.button>
              <motion.button
                type="button"
                {...BUTTON_MOTION}
                onClick={() => {
                  setFullPlayerOpen(false);
                  setQueueOpen(true);
                }}
                aria-label="Mở hàng đợi"
                className="flex h-11 w-11 items-center justify-center rounded-xl text-zinc-400 hover:bg-white/10 hover:text-white"
              >
                <ListMusic className="h-5 w-5" />
              </motion.button>
            </div>
            </div>
          </div>

          <div className="hnbee-scroll-touch mx-auto flex min-h-0 w-full max-w-md flex-1 flex-col items-center justify-center overflow-y-auto overscroll-contain pb-[max(2rem,var(--sab))] pl-[max(1.25rem,var(--sal))] pr-[max(1.25rem,var(--sar))] pt-2 sm:px-6">
            <motion.div
              layoutId="playerArtwork"
              animate={{ scale: isPlaying ? 1.04 : 1 }}
              transition={SPRING_PHYSICS}
              style={{
                boxShadow: isPlaying ? theme.glowShadow : undefined,
              }}
              className="aspect-square w-[min(72vw,36vh,320px)] max-w-[320px] shrink-0 rounded-3xl shadow-2xl shadow-black/70"
            >
              <TrackThumbnail
                src={currentTrack.thumbnail}
                alt={currentTrack.title}
                className="h-full w-full rounded-3xl"
              />
            </motion.div>

            <div className="mt-6 flex w-full items-start justify-between gap-3 sm:mt-8">
              <div className="min-w-0">
                <h2 className="truncate text-lg font-semibold text-white sm:text-xl">
                  {currentTrack.title}
                </h2>
                <p className="mt-1 truncate text-sm text-zinc-400">
                  {currentTrack.artist}
                </p>
              </div>
              <motion.button
                type="button"
                {...BUTTON_MOTION}
                onClick={() => toggleLikeTrack(currentTrack)}
                aria-label={isLiked ? "Bỏ thích" : "Thích"}
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                  isLiked ? "text-emerald-400" : "text-zinc-400 hover:text-white"
                }`}
              >
                <Heart className={`h-5 w-5 ${isLiked ? "fill-current" : ""}`} />
              </motion.button>
            </div>

            <div className="mt-4 w-full sm:mt-6">
              <PlayerSeekBar
                source={currentTrack.source}
                onSeek={seekTo}
              />
            </div>

            <div className="mt-5 flex w-full items-center justify-between px-1 sm:mt-8 sm:px-2">
              <motion.button
                type="button"
                {...BUTTON_MOTION}
                onClick={toggleShuffle}
                aria-label="Shuffle"
                className={`flex h-11 w-11 items-center justify-center rounded-xl ${isShuffle ? theme.textClass : "text-zinc-400"}`}
              >
                <Shuffle className="h-5 w-5" />
              </motion.button>

              <motion.button
                type="button"
                {...BUTTON_MOTION}
                onClick={playPrev}
                aria-label="Bài trước"
                className="flex h-12 w-12 items-center justify-center rounded-xl text-zinc-200 hover:text-white"
              >
                <SkipBack className="h-7 w-7 fill-current" />
              </motion.button>

              <motion.button
                type="button"
                {...BUTTON_MOTION}
                onClick={togglePlay}
                aria-label={isPlaying ? "Tạm dừng" : "Phát"}
                style={{ boxShadow: isPlaying ? theme.glowShadow : undefined }}
                className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-zinc-950 shadow-xl"
              >
                {isLoading ? (
                  <Loader2 className="h-7 w-7 animate-spin" />
                ) : isPlaying ? (
                  <Pause className="h-7 w-7 fill-zinc-950" />
                ) : (
                  <Play className="h-7 w-7 translate-x-[2px] fill-zinc-950" />
                )}
              </motion.button>

              <motion.button
                type="button"
                {...BUTTON_MOTION}
                onClick={() => playNext(false)}
                aria-label="Bài kế tiếp"
                className="flex h-12 w-12 items-center justify-center rounded-xl text-zinc-200 hover:text-white"
              >
                <SkipForward className="h-7 w-7 fill-current" />
              </motion.button>

              <motion.button
                type="button"
                {...BUTTON_MOTION}
                onClick={cycleRepeatMode}
                aria-label="Repeat"
                className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                  repeatMode !== "off" ? theme.textClass : "text-zinc-400"
                }`}
              >
                {repeatMode === "one" ? (
                  <Repeat1 className="h-5 w-5" />
                ) : (
                  <Repeat className="h-5 w-5" />
                )}
              </motion.button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
