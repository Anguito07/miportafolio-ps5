"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Volume2, VolumeX, Mail, MoreHorizontal, Play } from "lucide-react";
import {
  BRAND_PROFILE,
  PORTFOLIO_VIDEOS,
  PS5Tab,
  SOCIAL_LINK_ITEMS,
  SocialLinkItem,
  getYoutubeFallbackThumb,
  getYoutubeVerticalThumb,
} from "@/data/portfolio";
import { usePS5 } from "@/context/PS5Context";
import { PS5Background } from "@/components/PS5Background";

function InstagramGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function TikTokGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1Z" />
    </svg>
  );
}

function YouTubeGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.55A3.02 3.02 0 0 0 .5 6.19 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.81 3.02 3.02 0 0 0 2.12 2.14c1.88.55 9.38.55 9.38.55s7.5 0 9.38-.55a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.81ZM9.55 15.57V8.43L15.82 12l-6.27 3.57Z" />
    </svg>
  );
}

function WhatsAppGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.6 5.96L0 24l6.28-1.65a11.9 11.9 0 0 0 5.77 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.18-3.46-8.42ZM12.06 21.8h-.01a9.87 9.87 0 0 1-5.04-1.38l-.36-.21-3.73.98.99-3.63-.24-.37a9.84 9.84 0 0 1-1.51-5.27c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7c0 5.45-4.44 9.87-9.9 9.87Zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
    </svg>
  );
}

function renderSocialIcon(id: SocialLinkItem["id"], className: string) {
  switch (id) {
    case "whatsapp":
      return <WhatsAppGlyph className={className} />;
    case "instagram":
      return <InstagramGlyph className={className} />;
    case "tiktok":
      return <TikTokGlyph className={className} />;
    case "youtube":
      return <YouTubeGlyph className={className} />;
    case "contacto":
      return <Mail className={className} />;
  }
}

export function PS5HomeScreen({ initialTab }: { initialTab?: PS5Tab }) {
  const {
    soundEnabled,
    toggleSound,
    playSound,
    activeTab,
    setActiveTab,
    selectedVideo,
    setSelectedVideo,
    selectedLink,
    setSelectedLink,
    openVideoModal,
    openContactModal,
    activeVideoModal,
    isContactModalOpen,
  } = usePS5();

  const [clock, setClock] = useState<string>("");
  const [thumbFallbacks, setThumbFallbacks] = useState<Record<string, boolean>>(
    {}
  );
  const [specsOpen, setSpecsOpen] = useState<boolean>(false);
  const specsMenuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialTab]);

  // Real-time 24h PS5 clock (e.g. 13:36)
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, "0");
      const mm = String(now.getMinutes()).padStart(2, "0");
      setClock(`${hh}:${mm}`);
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  // Close technical specs popover when clicking outside or switching items
  useEffect(() => {
    setSpecsOpen(false);
  }, [activeTab, selectedVideo.id, selectedLink.id]);

  useEffect(() => {
    if (!specsOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (
        specsMenuRef.current &&
        !specsMenuRef.current.contains(e.target as Node)
      ) {
        setSpecsOpen(false);
      }
    };
    window.addEventListener("mousedown", handleOutside);
    return () => window.removeEventListener("mousedown", handleOutside);
  }, [specsOpen]);

  // Authentic PS5 D-Pad Left / Right & Enter navigation on desktop
  useEffect(() => {
    if (activeVideoModal || isContactModalOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        const dir = e.key === "ArrowRight" ? 1 : -1;
        if (activeTab === "portafolio") {
          const idx = PORTFOLIO_VIDEOS.findIndex(
            (v) => v.id === selectedVideo.id
          );
          const nextIdx =
            (idx + dir + PORTFOLIO_VIDEOS.length) % PORTFOLIO_VIDEOS.length;
          playSound("hover");
          setSelectedVideo(PORTFOLIO_VIDEOS[nextIdx]);
        } else {
          const idx = SOCIAL_LINK_ITEMS.findIndex(
            (s) => s.id === selectedLink.id
          );
          const nextIdx =
            (idx + dir + SOCIAL_LINK_ITEMS.length) % SOCIAL_LINK_ITEMS.length;
          playSound("hover");
          setSelectedLink(SOCIAL_LINK_ITEMS[nextIdx]);
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [
    activeTab,
    selectedVideo.id,
    selectedLink.id,
    activeVideoModal,
    isContactModalOpen,
    playSound,
    setSelectedVideo,
    setSelectedLink,
  ]);

  const handlePrimaryAction = () => {
    if (activeTab === "portafolio") {
      openVideoModal(selectedVideo);
    } else {
      if (selectedLink.id === "contacto") {
        openContactModal();
      } else if (selectedLink.href) {
        playSound("select");
        window.open(selectedLink.href, "_blank", "noopener,noreferrer");
      }
    }
  };

  const currentTitle =
    activeTab === "portafolio" ? selectedVideo.title : selectedLink.title;
  const currentSubtitle =
    activeTab === "portafolio" ? selectedVideo.subtitle : selectedLink.subtitle;
  const primaryButtonLabel =
    activeTab === "portafolio" ? "Reproducir" : selectedLink.actionLabel;
  const currentSpecs =
    activeTab === "portafolio" ? selectedVideo.specs : selectedLink.specs;

  const activeVideoThumb = thumbFallbacks[selectedVideo.youtubeId]
    ? getYoutubeFallbackThumb(selectedVideo.youtubeId)
    : getYoutubeVerticalThumb(selectedVideo.youtubeId);

  return (
    <div className="relative flex min-h-dvh w-screen flex-col justify-between overflow-x-hidden px-6 py-6 select-none sm:px-10 sm:py-8 lg:h-dvh lg:overflow-hidden lg:px-16 lg:py-10">
      <PS5Background />

      {/* =========================================================
          FULL-SCREEN ATMOSPHERIC BACKDROP (100vw x 100vh)
          - Portafolio: Blurred dynamic video thumbnail + left/bottom vignette
          - Links / Redes: Full-bleed /spiderman-bg.jpg framed center-right
         ========================================================= */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 h-screen w-screen overflow-hidden bg-[#070B14]"
      >
        {/* 1. Portafolio Dynamic Subtle-Blur Thumbnail Atmosphere */}
        <div
          className={`absolute inset-0 transition-opacity duration-700 ease-out ${
            activeTab === "portafolio" ? "opacity-100" : "opacity-0"
          }`}
        >
          {PORTFOLIO_VIDEOS.map((video) => {
            const isCurrent =
              activeTab === "portafolio" && selectedVideo.id === video.id;
            const bgSrc = thumbFallbacks[video.youtubeId]
              ? getYoutubeFallbackThumb(video.youtubeId)
              : getYoutubeVerticalThumb(video.youtubeId);

            return (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={video.id}
                src={bgSrc}
                alt=""
                className={`absolute inset-0 h-full w-full object-cover object-center blur-md transition-all duration-700 ease-out ${
                  isCurrent ? "scale-105 opacity-50" : "scale-100 opacity-0"
                }`}
              />
            );
          })}

          {/* Soft Dark Gradient focused on Bottom-Left corner for crisp white text */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 72% 68% at 10% 94%, rgba(7,11,20,0.92) 0%, rgba(7,11,20,0.52) 45%, transparent 80%), linear-gradient(180deg, rgba(7,11,20,0.42) 0%, transparent 22%)",
            }}
          />
        </div>

        {/* 2. Links / Redes Full-Screen Spider-Man V2 Hero Artwork */}
        <div
          className={`absolute inset-0 transition-all duration-700 ease-out ${
            activeTab === "links"
              ? "scale-100 opacity-100"
              : "scale-105 opacity-0"
          }`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/spiderman-bgV2.jpg"
            alt=""
            className="h-full w-full object-cover object-[47%_center] sm:object-[62%_center] lg:object-right"
          />

          {/* Smooth Left Fade for clean contrast while keeping character vivid on center-right */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#070B14] via-[#070B14]/45 to-transparent" />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 65% 55% at 8% 95%, rgba(7,11,20,0.85) 0%, transparent 72%)",
            }}
          />
        </div>
      </div>

      {/* =========================================================
          TOP ZONE: Clean PS5 Top Bar + Horizontal Square Icon Row
         ========================================================= */}
      <div className="relative z-20 flex flex-col">
        {/* Top Bar (Borderless, No Capsule, Pure PS5 Games | Media Layout) */}
        <header className="flex items-center justify-between gap-2">
          {/* Left: Clean Borderless Tabs (Portafolio | Links / Redes) */}
          <nav
            aria-label="Secciones PS5"
            className="flex items-center gap-3 sm:gap-8"
          >
            <button
              type="button"
              onMouseEnter={() => playSound("hover")}
              onClick={() => setActiveTab("portafolio")}
              className={`whitespace-nowrap text-sm font-medium tracking-wide transition-colors duration-200 sm:text-[1.35rem] ${
                activeTab === "portafolio"
                  ? "text-white"
                  : "text-white/45 hover:text-white/75"
              }`}
            >
              Portafolio
            </button>

            <button
              type="button"
              onMouseEnter={() => playSound("hover")}
              onClick={() => setActiveTab("links")}
              className={`whitespace-nowrap text-sm font-medium tracking-wide transition-colors duration-200 sm:text-[1.35rem] ${
                activeTab === "links"
                  ? "text-white"
                  : "text-white/45 hover:text-white/75"
              }`}
            >
              Links / Redes
            </button>
          </nav>

          {/* Right: Loose Minimalist White Icons + Avatar w/ Green Dot + SST Light Time */}
          <div className="flex shrink-0 items-center gap-3.5 sm:gap-7">
            {/* Sound UI Toggle (Loose White Icon) */}
            <button
              type="button"
              onClick={toggleSound}
              aria-label={
                soundEnabled ? "Silenciar interfaz" : "Activar sonido de interfaz"
              }
              title={soundEnabled ? "Sonido UI activado" : "Sonido UI silenciado"}
              className={`transition-opacity duration-200 ${
                soundEnabled
                  ? "text-white/85 hover:text-white"
                  : "text-white/40 hover:text-white/75"
              }`}
            >
              {soundEnabled ? (
                <Volume2 className="h-4 w-4 stroke-[1.75] sm:h-[22px] sm:w-[22px]" />
              ) : (
                <VolumeX className="h-4 w-4 stroke-[1.75] sm:h-[22px] sm:w-[22px]" />
              )}
            </button>

            {/* Quick Contact / Quote Icon (Loose White Icon) */}
            <button
              type="button"
              onMouseEnter={() => playSound("hover")}
              onClick={() => openContactModal()}
              aria-label="Cotizar o contactar"
              title={`${BRAND_PROFILE.statusText} — Contactar`}
              className="text-white/85 transition-opacity duration-200 hover:text-white"
            >
              <Mail className="h-4 w-4 stroke-[1.75] sm:h-[22px] sm:w-[22px]" />
            </button>

            {/* Circular Avatar (/avatar.jpeg) with Online Green Dot */}
            <div
              title={`${BRAND_PROFILE.name} • ${BRAND_PROFILE.statusText}`}
              className="relative h-8 w-8 shrink-0 sm:h-9 sm:w-9"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/avatar.jpeg"
                alt={BRAND_PROFILE.name}
                className="h-8 w-8 rounded-full object-cover ring-1 ring-white/25 sm:h-9 sm:w-9"
              />
              <span
                title="Disponible"
                className="absolute -right-0.5 -bottom-0.5 h-2.5 w-2.5 rounded-full bg-emerald-400 ring-2 ring-[#070B14]"
              />
            </div>

            {/* Real-time 24h Clock in SST Light */}
            <span className="min-w-[2.6rem] text-right text-base font-light tracking-wide text-white/95 tabular-nums sm:min-w-[3.2rem] sm:text-2xl">
              {clock || "13:36"}
            </span>
          </div>
        </header>

        {/* Horizontal Row of Square PS5 Tiles (Below Top Tabs) */}
        <div
          aria-label="Fila de selección PS5"
          className="no-scrollbar mt-4 flex items-end gap-2.5 overflow-x-auto py-2 pr-2 pl-1 sm:mt-7 sm:gap-4 sm:pr-4"
        >
          {activeTab === "portafolio"
            ? PORTFOLIO_VIDEOS.map((video) => {
                const isSelected = selectedVideo.id === video.id;
                const tileSrc = thumbFallbacks[video.youtubeId]
                  ? getYoutubeFallbackThumb(video.youtubeId)
                  : getYoutubeVerticalThumb(video.youtubeId);

                return (
                  <motion.div
                    key={video.id}
                    layout
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="flex shrink-0 items-end gap-0 sm:gap-3.5"
                  >
                    <motion.button
                      layout
                      type="button"
                      onPointerEnter={(e) => {
                        if (e.pointerType === "mouse" && !isSelected) {
                          playSound("hover");
                          setSelectedVideo(video);
                        }
                      }}
                      onFocus={(e) => {
                        if (
                          !isSelected &&
                          e.currentTarget.matches(":focus-visible")
                        ) {
                          playSound("hover");
                          setSelectedVideo(video);
                        }
                      }}
                      onClick={() => {
                        if (isSelected) {
                          openVideoModal(video);
                        } else {
                          playSound("select");
                          setSelectedVideo(video);
                        }
                      }}
                      aria-label={video.title}
                      className={`relative shrink-0 overflow-hidden rounded-2xl bg-[#101A30] transition-shadow duration-200 focus:outline-none ${
                        isSelected
                          ? "h-20 w-20 ring-2 ring-white/80 ring-offset-[3px] ring-offset-[#070B14] shadow-[0_14px_34px_rgba(0,0,0,0.65)] sm:h-[104px] sm:w-[104px]"
                          : "h-14 w-14 opacity-75 hover:opacity-100 sm:h-[68px] sm:w-[68px]"
                      }`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={tileSrc}
                        alt={video.shortLabel}
                        onError={() =>
                          setThumbFallbacks((prev) => ({
                            ...prev,
                            [video.youtubeId]: true,
                          }))
                        }
                        className="h-full w-full object-cover object-center"
                      />
                    </motion.button>

                    {isSelected && (
                      <motion.span
                        layout
                        initial={{ opacity: 0, x: -6 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="mr-2 hidden pb-1.5 text-sm font-normal tracking-wide whitespace-nowrap text-white/95 sm:inline-block sm:text-base"
                      >
                        {video.shortLabel}
                      </motion.span>
                    )}
                  </motion.div>
                );
              })
            : SOCIAL_LINK_ITEMS.map((item) => {
                const isSelected = selectedLink.id === item.id;
                return (
                  <motion.div
                    key={item.id}
                    layout
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="flex shrink-0 items-end gap-0 sm:gap-3.5"
                  >
                    <motion.button
                      layout
                      type="button"
                      onPointerEnter={(e) => {
                        if (e.pointerType === "mouse" && !isSelected) {
                          playSound("hover");
                          setSelectedLink(item);
                        }
                      }}
                      onFocus={(e) => {
                        if (
                          !isSelected &&
                          e.currentTarget.matches(":focus-visible")
                        ) {
                          playSound("hover");
                          setSelectedLink(item);
                        }
                      }}
                      onClick={() => {
                        if (isSelected) {
                          handlePrimaryAction();
                        } else {
                          playSound("select");
                          setSelectedLink(item);
                        }
                      }}
                      aria-label={item.shortLabel}
                      className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white/[0.08] text-white backdrop-blur-md transition-all duration-200 focus:outline-none ${
                        isSelected
                          ? "h-20 w-20 bg-white/[0.14] ring-2 ring-white/80 ring-offset-[3px] ring-offset-[#070B14] shadow-[0_14px_34px_rgba(0,0,0,0.65)] sm:h-[104px] sm:w-[104px]"
                          : "h-14 w-14 opacity-70 hover:opacity-100 sm:h-[68px] sm:w-[68px]"
                      }`}
                    >
                      {renderSocialIcon(
                        item.id,
                        isSelected
                          ? "h-7 w-7 text-white sm:h-10 sm:w-10"
                          : "h-5 w-5 text-white/90 sm:h-7 sm:w-7"
                      )}
                    </motion.button>

                    {isSelected && (
                      <motion.span
                        layout
                        initial={{ opacity: 0, x: -6 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="mr-2 hidden pb-1.5 text-sm font-normal tracking-wide whitespace-nowrap text-white/95 sm:inline-block sm:text-base"
                      >
                        {item.shortLabel}
                      </motion.span>
                    )}
                  </motion.div>
                );
              })}
        </div>
      </div>

      {/* =========================================================
          RIGHT SIDE: Clean Floating 9:16 Vertical Preview (Portafolio only)
         ========================================================= */}
      {activeTab === "portafolio" && (
        <div className="relative z-10 my-6 flex justify-center lg:pointer-events-auto lg:absolute lg:top-1/2 lg:right-16 lg:my-0 lg:-translate-y-1/2 xl:right-28">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedVideo.id}
              initial={{ opacity: 0, scale: 0.96, x: 14 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.97, x: -10 }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => openVideoModal(selectedVideo)}
              onMouseEnter={() => playSound("hover")}
              role="button"
              tabIndex={0}
              aria-label={`Reproducir ${selectedVideo.title}`}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  openVideoModal(selectedVideo);
                }
              }}
              className="group relative aspect-[9/16] h-[46dvh] max-h-[650px] cursor-pointer overflow-hidden rounded-3xl shadow-[0_32px_90px_rgba(0,0,0,0.72)] transition-transform duration-500 hover:scale-[1.015] sm:h-[52dvh] lg:h-[68dvh]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activeVideoThumb}
                alt={selectedVideo.title}
                onError={() =>
                  setThumbFallbacks((prev) => ({
                    ...prev,
                    [selectedVideo.youtubeId]: true,
                  }))
                }
                className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />

              {/* Subtle bottom ambient blend — zero frames, zero clutter */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070B14]/55 via-transparent to-transparent"
              />

              {/* Subtle Play cue only visible on hover */}
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-black/45 text-white ring-1 ring-white/30 backdrop-blur-md">
                  <Play className="ml-0.5 h-6 w-6 fill-current" />
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      )}

      {/* =========================================================
          BOTTOM-LEFT ZONE: Free-floating PS5 Title, 1-line Subtitle,
          Translucent Pill Button ("Reproducir") + Circular (•••)
         ========================================================= */}
      <div className="relative z-20 max-w-2xl pb-2 lg:pb-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={
              activeTab === "portafolio" ? selectedVideo.id : selectedLink.id
            }
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.26, ease: "easeOut" }}
          >
            {/* Brand Micro-signature */}
            <p className="mb-2 text-xs font-medium tracking-[0.2em] uppercase text-white/45">
              {BRAND_PROFILE.name} • {BRAND_PROFILE.role}
            </p>

            {/* Large PS5 Title in SST Light */}
            <h1 className="text-3xl font-light tracking-tight text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
              {currentTitle}
            </h1>

            {/* Single-line Clean Subtitle */}
            <p className="mt-2.5 text-sm font-normal text-white/65 sm:text-base lg:truncate lg:text-[1.05rem]">
              {currentSubtitle}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Iconic PS5 Action Row: Translucent Gray Pill + Circular (•••) */}
        <div ref={specsMenuRef} className="relative mt-7 flex items-center gap-3.5">
          <button
            type="button"
            onMouseEnter={() => playSound("hover")}
            onClick={handlePrimaryAction}
            className="min-w-[190px] rounded-full bg-white/15 px-11 py-3.5 text-center text-base font-medium tracking-wide text-white backdrop-blur-md transition duration-200 hover:bg-white/25 focus:ring-2 focus:ring-white/80 focus:outline-none sm:min-w-[220px]"
          >
            {primaryButtonLabel}
          </button>

          <button
            type="button"
            onMouseEnter={() => playSound("hover")}
            onClick={() => {
              playSound("select");
              setSpecsOpen((prev) => !prev);
            }}
            aria-label="Ver detalles técnicos"
            aria-expanded={specsOpen}
            className={`flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full backdrop-blur-md transition duration-200 focus:ring-2 focus:ring-white/80 focus:outline-none ${
              specsOpen
                ? "bg-white/30 text-white ring-2 ring-white/80"
                : "bg-white/15 text-white hover:bg-white/25"
            }`}
          >
            <MoreHorizontal className="h-5 w-5" />
          </button>

          {/* Minimalist PS5 Technical Specs Popover (Triggered by •••) */}
          <AnimatePresence>
            {specsOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.96 }}
                transition={{ duration: 0.18 }}
                className="absolute bottom-[66px] left-0 z-40 w-[300px] rounded-2xl bg-[#101A30]/92 p-5 shadow-[0_24px_60px_rgba(0,0,0,0.85)] ring-1 ring-white/15 backdrop-blur-2xl sm:w-[340px]"
              >
                <p className="mb-3 text-xs font-medium tracking-wider uppercase text-white/45">
                  Información técnica
                </p>
                <dl className="space-y-2.5 text-sm">
                  {currentSpecs.map((spec) => (
                    <div
                      key={spec.label}
                      className="flex items-baseline justify-between gap-4"
                    >
                      <dt className="font-normal text-white/55">{spec.label}</dt>
                      <dd className="text-right font-medium text-white/95">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                {activeTab === "portafolio" && (
                  <div className="mt-4 flex items-center gap-2 border-t border-white/10 pt-3.5">
                    <button
                      type="button"
                      onMouseEnter={() => playSound("hover")}
                      onClick={() => {
                        setSpecsOpen(false);
                        openContactModal(
                          `Edición 9:16 estilo "${selectedVideo.shortLabel}"`
                        );
                      }}
                      className="flex-1 rounded-full bg-white/12 px-4 py-2 text-xs font-medium text-white transition hover:bg-white/22"
                    >
                      Cotizar estilo similar
                    </button>
                    <a
                      href={selectedVideo.shortsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onMouseEnter={() => playSound("hover")}
                      className="rounded-full bg-white/8 px-4 py-2 text-xs font-normal text-white/80 transition hover:bg-white/18 hover:text-white"
                    >
                      YouTube
                    </a>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
