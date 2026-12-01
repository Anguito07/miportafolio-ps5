"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { usePS5 } from "@/context/PS5Context";

export function VideoModal() {
  const { activeVideoModal, closeVideoModal, playSound } = usePS5();

  useEffect(() => {
    if (!activeVideoModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeVideoModal();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeVideoModal, closeVideoModal]);

  return (
    <AnimatePresence>
      {activeVideoModal && (
        <motion.div
          key="ps5-clean-video-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={closeVideoModal}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#050811]/90 p-4 backdrop-blur-2xl"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative aspect-[9/16] h-[min(86dvh,790px)] max-w-[92vw]"
          >
            {/* Minimal Floating PS5 Close Button */}
            <button
              type="button"
              onMouseEnter={() => playSound("hover")}
              onClick={closeVideoModal}
              aria-label="Cerrar reproductor"
              className="absolute -top-12 right-0 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition hover:bg-white/25 sm:top-0 sm:-right-14"
            >
              <X className="h-5 w-5 stroke-[1.75]" />
            </button>

            {/* Pure 9:16 Frameless Stream */}
            <div className="relative h-full w-full overflow-hidden rounded-3xl bg-black shadow-[0_32px_100px_rgba(0,0,0,0.92)] ring-1 ring-white/15">
              <iframe
                src={`https://www.youtube.com/embed/${activeVideoModal.youtubeId}?autoplay=1&rel=0&modestbranding=1&playsinline=1&loop=1&playlist=${activeVideoModal.youtubeId}`}
                title={activeVideoModal.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="absolute inset-0 h-full w-full border-0"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
