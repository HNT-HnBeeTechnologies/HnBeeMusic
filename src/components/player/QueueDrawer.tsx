"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Trash2, X } from "lucide-react";
import { usePlayerStore } from "@/store/usePlayerStore";
import {
  BUTTON_MOTION,
  DRAWER_EASE,
  getSourceTheme,
} from "@/lib/ui/source-theme";
import { TrackThumbnail } from "@/components/track/TrackThumbnail";
import { SourceBadge } from "@/components/track/SourceBadge";
import { AudioEqualizer } from "@/components/track/AudioEqualizer";
import { ArtistLink } from "@/components/artist/ArtistLink";

export function QueueDrawer() {
  const isOpen = usePlayerStore((s) => s.isQueueOpen);
  const queue = usePlayerStore((s) => s.queue);
  const currentTrack = usePlayerStore((s) => s.currentTrack);
  const isPlaying = usePlayerStore((s) => s.isPlaying);
  const setQueueOpen = usePlayerStore((s) => s.setQueueOpen);
  const playTrack = usePlayerStore((s) => s.playTrack);
  const removeFromQueue = usePlayerStore((s) => s.removeFromQueue);
  const clearQueue = usePlayerStore((s) => s.clearQueue);
  const swipeStartRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setQueueOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, setQueueOpen]);

  const handleTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0];
    swipeStartRef.current = t ? { x: t.clientX, y: t.clientY } : null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const start = swipeStartRef.current;
    swipeStartRef.current = null;
    const end = e.changedTouches[0];
    if (!start || !end) return;
    const dx = end.clientX - start.x;
    const dy = end.clientY - start.y;
    if (dx > 56 && Math.abs(dx) > Math.abs(dy) * 1.25) {
      setQueueOpen(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[9998] flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setQueueOpen(false)}
            className="fixed inset-0 bg-black/55 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.36, ease: DRAWER_EASE }}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="hnbee-full-viewport hnbee-overlay-shell relative z-10 flex w-full max-w-sm flex-col border-l border-white/10 bg-zinc-900/90 pb-[calc(6.5rem+var(--sab))] pr-[var(--sar)] shadow-2xl backdrop-blur-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-3.5 pl-5 pr-4 pt-[max(1rem,var(--sat))]">
              <div>
                <h2 className="text-sm font-semibold text-white">
                  Danh sách phát
                </h2>
                <p className="font-mono text-xs tabular-nums text-zinc-400">
                  {queue.length} bài hát
                </p>
              </div>
              <div className="flex items-center gap-1">
                {queue.length > 1 && (
                  <motion.button
                    type="button"
                    {...BUTTON_MOTION}
                    onClick={clearQueue}
                    className="flex min-h-[40px] items-center rounded-xl px-3 text-xs text-zinc-300 hover:bg-white/10 hover:text-white"
                  >
                    Xóa chờ
                  </motion.button>
                )}
                <motion.button
                  type="button"
                  {...BUTTON_MOTION}
                  onClick={() => setQueueOpen(false)}
                  aria-label="Đóng danh sách phát"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-zinc-200 hover:bg-white/20 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </motion.button>
              </div>
            </div>

            <div className="hnbee-scroll-touch flex-1 overflow-y-auto overscroll-contain p-3">
              {queue.length === 0 ? (
                <div className="flex h-48 flex-col items-center justify-center text-center text-xs text-zinc-500">
                  <p>Hàng đợi đang trống.</p>
                  <p className="mt-1 text-zinc-600">
                    Chọn bài hát hoặc dán link để bắt đầu phát.
                  </p>
                </div>
              ) : (
                <ul className="space-y-1.5">
                  {queue.map((track, idx) => {
                    const isCurrent = currentTrack?.id === track.id;
                    const theme = getSourceTheme(track.source);
                    return (
                      <li
                        key={`${track.id}-${idx}`}
                        onClick={() => playTrack(track)}
                        className={`group flex cursor-pointer items-center gap-3 rounded-xl px-2.5 py-2 transition-colors ${
                          isCurrent
                            ? "border border-white/15 bg-white/10"
                            : "hover:bg-white/5"
                        }`}
                      >
                        <TrackThumbnail
                          src={track.thumbnail}
                          alt={track.title}
                          className="h-10 w-10 rounded-md"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            {isCurrent && (
                              <AudioEqualizer
                                playing={isPlaying}
                                source={track.source}
                                className="h-3 w-3 shrink-0"
                              />
                            )}
                            <p
                              className={`truncate text-xs font-medium ${
                                isCurrent ? theme.textClass : "text-zinc-100"
                              }`}
                            >
                              {track.title}
                            </p>
                          </div>
                          <div className="mt-0.5 flex items-center gap-1.5">
                            <ArtistLink
                              name={track.artist}
                              source={track.source}
                              onNavigate={() => setQueueOpen(false)}
                              className="text-[11px] text-zinc-400"
                            />
                            <SourceBadge
                              source={track.source}
                              resolvedSource={track.resolvedSource}
                              compact
                            />
                          </div>
                        </div>

                        {!isCurrent && (
                          <motion.button
                            type="button"
                            {...BUTTON_MOTION}
                            onClick={(e) => {
                              e.stopPropagation();
                              removeFromQueue(idx);
                            }}
                            aria-label="Xóa khỏi hàng đợi"
                            className="flex h-9 w-9 items-center justify-center rounded-lg text-zinc-500 opacity-75 transition-opacity hover:bg-white/10 hover:text-rose-400 sm:opacity-0 sm:group-hover:opacity-100"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </motion.button>
                        )}
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
