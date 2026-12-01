"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  PortfolioVideo,
  PORTFOLIO_VIDEOS,
  PS5Tab,
  SocialLinkItem,
  SOCIAL_LINK_ITEMS,
} from "@/data/portfolio";
import { ps5Audio, PS5SoundType } from "@/lib/ps5Audio";

interface TrophyNotificationData {
  title: string;
  subtitle: string;
}

interface PS5ContextValue {
  soundEnabled: boolean;
  toggleSound: () => void;
  playSound: (type: PS5SoundType) => void;
  activeTab: PS5Tab;
  setActiveTab: (tab: PS5Tab) => void;
  selectedVideo: PortfolioVideo;
  setSelectedVideo: (video: PortfolioVideo) => void;
  selectedLink: SocialLinkItem;
  setSelectedLink: (item: SocialLinkItem) => void;
  activeVideoModal: PortfolioVideo | null;
  openVideoModal: (video: PortfolioVideo) => void;
  closeVideoModal: () => void;
  isContactModalOpen: boolean;
  openContactModal: (preselectedService?: string) => void;
  closeContactModal: () => void;
  preselectedService: string;
  trophyToast: TrophyNotificationData | null;
  dismissTrophyToast: () => void;
}

const PS5Context = createContext<PS5ContextValue | undefined>(undefined);

const TROPHY_STORAGE_KEY = "anguito_ps5_first_video_trophy_v2";
const SOUND_STORAGE_KEY = "anguito_ps5_sound_enabled_v1";

export function PS5Provider({ children }: { children: React.ReactNode }) {
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [activeTab, setActiveTabState] = useState<PS5Tab>("portafolio");
  const [selectedVideo, setSelectedVideo] = useState<PortfolioVideo>(
    PORTFOLIO_VIDEOS[0]
  );
  const [selectedLink, setSelectedLink] = useState<SocialLinkItem>(
    SOCIAL_LINK_ITEMS[0]
  );
  const [activeVideoModal, setActiveVideoModal] =
    useState<PortfolioVideo | null>(null);
  const [isContactModalOpen, setIsContactModalOpen] = useState<boolean>(false);
  const [preselectedService, setPreselectedService] =
    useState<string>("Edición Vertical 9:16 (Reels / Shorts)");
  const [hasUnlockedFirstPlayTrophy, setHasUnlockedFirstPlayTrophy] =
    useState<boolean>(false);
  const [trophyToast, setTrophyToast] =
    useState<TrophyNotificationData | null>(null);

  useEffect(() => {
    try {
      const savedSound = localStorage.getItem(SOUND_STORAGE_KEY);
      if (savedSound !== null) {
        setSoundEnabled(savedSound === "true");
      }
      const savedTrophy = sessionStorage.getItem(TROPHY_STORAGE_KEY);
      if (savedTrophy === "unlocked") {
        setHasUnlockedFirstPlayTrophy(true);
      }
    } catch {}
  }, []);

  const playSound = useCallback(
    (type: PS5SoundType) => {
      ps5Audio.play(type, soundEnabled);
    },
    [soundEnabled]
  );

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(SOUND_STORAGE_KEY, String(next));
      } catch {}
      if (next) {
        ps5Audio.play("select", true);
      }
      return next;
    });
  }, []);

  const setActiveTab = useCallback(
    (tab: PS5Tab) => {
      setActiveTabState((prev) => {
        if (prev !== tab) {
          ps5Audio.play("switch", soundEnabled);
        }
        return tab;
      });
    },
    [soundEnabled]
  );

  const openVideoModal = useCallback(
    (video: PortfolioVideo) => {
      setSelectedVideo(video);
      setActiveVideoModal(video);

      if (!hasUnlockedFirstPlayTrophy) {
        setHasUnlockedFirstPlayTrophy(true);
        try {
          sessionStorage.setItem(TROPHY_STORAGE_KEY, "unlocked");
        } catch {}
        ps5Audio.play("trophy", soundEnabled);
        setTrophyToast({
          title: "Primera Proyección",
          subtitle: video.title,
        });
      } else {
        ps5Audio.play("select", soundEnabled);
      }
    },
    [hasUnlockedFirstPlayTrophy, soundEnabled]
  );

  const closeVideoModal = useCallback(() => {
    ps5Audio.play("back", soundEnabled);
    setActiveVideoModal(null);
  }, [soundEnabled]);

  const openContactModal = useCallback(
    (service?: string) => {
      setPreselectedService(service ?? "");
      ps5Audio.play("select", soundEnabled);
      setIsContactModalOpen(true);
    },
    [soundEnabled]
  );

  const closeContactModal = useCallback(() => {
    ps5Audio.play("back", soundEnabled);
    setIsContactModalOpen(false);
  }, [soundEnabled]);

  const dismissTrophyToast = useCallback(() => {
    setTrophyToast(null);
  }, []);

  useEffect(() => {
    if (!trophyToast) return;
    const timer = setTimeout(() => setTrophyToast(null), 5000);
    return () => clearTimeout(timer);
  }, [trophyToast]);

  const value = useMemo<PS5ContextValue>(
    () => ({
      soundEnabled,
      toggleSound,
      playSound,
      activeTab,
      setActiveTab,
      selectedVideo,
      setSelectedVideo,
      selectedLink,
      setSelectedLink,
      activeVideoModal,
      openVideoModal,
      closeVideoModal,
      isContactModalOpen,
      openContactModal,
      closeContactModal,
      preselectedService,
      trophyToast,
      dismissTrophyToast,
    }),
    [
      soundEnabled,
      toggleSound,
      playSound,
      activeTab,
      setActiveTab,
      selectedVideo,
      selectedLink,
      activeVideoModal,
      openVideoModal,
      closeVideoModal,
      isContactModalOpen,
      openContactModal,
      closeContactModal,
      preselectedService,
      trophyToast,
      dismissTrophyToast,
    ]
  );

  return <PS5Context.Provider value={value}>{children}</PS5Context.Provider>;
}

export function usePS5() {
  const ctx = useContext(PS5Context);
  if (!ctx) {
    throw new Error("usePS5 debe usarse dentro de PS5Provider");
  }
  return ctx;
}
