"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Trophy } from "lucide-react";
import { usePS5 } from "@/context/PS5Context";

export function TrophyToast() {
  const { trophyToast, dismissTrophyToast } = usePS5();

  return (
    <AnimatePresence>
      {trophyToast && (
        <motion.div
          key="ps5-clean-trophy"
          role="status"
          aria-live="polite"
          onClick={dismissTrophyToast}
          initial={{ opacity: 0, y: -16, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -12, scale: 0.96 }}
          transition={{ type: "spring", stiffness: 360, damping: 28 }}
          className="fixed top-6 right-6 z-[60] flex cursor-pointer items-center gap-3.5 rounded-full bg-[#0D1629]/90 py-2.5 pr-6 pl-3 shadow-[0_18px_50px_rgba(0,0,0,0.75)] ring-1 ring-white/15 backdrop-blur-2xl"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-amber-300">
            <Trophy className="h-5 w-5" />
          </div>
          <div className="leading-tight">
            <p className="text-[11px] font-medium text-white/60">
              Trofeo ganado
            </p>
            <p className="text-sm font-medium text-white">
              {trophyToast.title}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
