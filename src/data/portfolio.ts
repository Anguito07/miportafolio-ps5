export type PS5Tab = "portafolio" | "links";

export interface TechnicalSpec {
  label: string;
  value: string;
}

export interface PortfolioVideo {
  id: string;
  youtubeId: string;
  /** Short title shown beside the selected square icon in the top row */
  shortLabel: string;
  /** Large PS5 Home Screen hero title at bottom-left */
  title: string;
  /** Single-line clean subtitle at bottom-left */
  subtitle: string;
  shortsUrl: string;
  /** Subtle midnight PS5 ambient glow colors */
  ambientGlow: string;
  ambientSecondary: string;
  specs: TechnicalSpec[];
}

export interface SocialLinkItem {
  id: "whatsapp" | "instagram" | "tiktok" | "youtube" | "contacto";
  shortLabel: string;
  title: string;
  subtitle: string;
  actionLabel: string;
  href?: string;
  handle: string;
  ambientGlow: string;
  ambientSecondary: string;
  specs: TechnicalSpec[];
}

export const WHATSAPP_NUMBER = "584124663664";
export const WHATSAPP_DEFAULT_MESSAGE =
  "Hola Ángel, vi tu portafolio y me interesa cotizar una edición de video";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_DEFAULT_MESSAGE
)}`;

export const BRAND_PROFILE = {
  name: "Anguito",
  handle: "@anguito.vfx",
  role: "Editor de Video & VFX",
  statusText: "Disponible para proyectos",
  email: "ceballoangel83@gmail.com",
  whatsapp: WHATSAPP_URL,
  socials: {
    whatsapp: WHATSAPP_URL,
    instagram: "https://www.instagram.com/anguito.vfx/",
    tiktok: "https://www.tiktok.com/@anguito.vfx",
    youtube: "https://www.youtube.com/@AnguitoYT",
  },
} as const;

export const PORTFOLIO_VIDEOS: PortfolioVideo[] = [
  {
    id: "ventabmw-reel",
    youtubeId: "lILkB-CGnxM",
    shortLabel: "VENTABMW / Reel",
    title: "VENTABMW / Reel",
    subtitle: "Edición vertical 9:16 • Speed Ramps & Comercial Automotriz",
    shortsUrl: "https://youtube.com/shorts/lILkB-CGnxM",
    ambientGlow: "#103778",
    ambientSecondary: "#0D2247",
    specs: [
      { label: "Software", value: "After Effects & Premiere Pro" },
      { label: "Formato", value: "Vertical 9:16 (1080 × 1920)" },
      { label: "Fluidez", value: "60 FPS • Speed Ramps" },
      { label: "Duración", value: "0:32 s" },
      { label: "Especialidad", value: "VFX Automotriz & Color Grading" },
    ],
  },
  {
    id: "marca-personal-abogada",
    youtubeId: "4hyiAszUMJk",
    shortLabel: "Marca personal: Abogada",
    title: "Marca personal: Abogada",
    subtitle: "Edición vertical 9:16 • Retención & Marca Personal",
    shortsUrl: "https://youtube.com/shorts/4hyiAszUMJk",
    ambientGlow: "#12326B",
    ambientSecondary: "#0B1D3D",
    specs: [
      { label: "Software", value: "Premiere Pro & After Effects" },
      { label: "Formato", value: "Vertical 9:16 (1080 × 1920)" },
      { label: "Fluidez", value: "60 FPS" },
      { label: "Duración", value: "0:48 s" },
      { label: "Especialidad", value: "Edición de Retención & Subtítulos" },
    ],
  },
  {
    id: "presentacion-aplicacion-motion",
    youtubeId: "1SMtvTE7taU",
    shortLabel: "Presentación de App / Motion",
    title: "Presentación de aplicación / Motion",
    subtitle: "Edición vertical 9:16 • Motion Graphics & UI Showcase",
    shortsUrl: "https://youtube.com/shorts/1SMtvTE7taU",
    ambientGlow: "#0E3F82",
    ambientSecondary: "#0C254E",
    specs: [
      { label: "Software", value: "Adobe After Effects" },
      { label: "Formato", value: "Vertical 9:16 (1080 × 1920)" },
      { label: "Fluidez", value: "60 FPS • Animación 2.5D" },
      { label: "Duración", value: "0:36 s" },
      { label: "Especialidad", value: "UI Motion & Diseño Sonoro" },
    ],
  },
  {
    id: "intro-para-youtube",
    youtubeId: "L5I2E0BUdX4",
    shortLabel: "Intro para YouTube",
    title: "Intro para YouTube",
    subtitle: "Edición vertical 9:16 • Identidad Visual & Efectos VFX",
    shortsUrl: "https://youtube.com/shorts/L5I2E0BUdX4",
    ambientGlow: "#182D6E",
    ambientSecondary: "#0E1B42",
    specs: [
      { label: "Software", value: "After Effects (Compositing)" },
      { label: "Formato", value: "Vertical 9:16 (1080 × 1920)" },
      { label: "Fluidez", value: "60 FPS • Óptica VFX" },
      { label: "Duración", value: "0:22 s" },
      { label: "Especialidad", value: "Apertura de Alto Impacto & SFX" },
    ],
  },
];

export const SOCIAL_LINK_ITEMS: SocialLinkItem[] = [
  {
    id: "whatsapp",
    shortLabel: "WhatsApp",
    title: "WhatsApp Directo",
    subtitle: "+58 412-4663664 • Cotización rápida y contacto sin fricción",
    actionLabel: "Escribir",
    href: WHATSAPP_URL,
    handle: "+58 412-4663664",
    ambientGlow: "#0C3B3A",
    ambientSecondary: "#0A2338",
    specs: [
      { label: "Canal", value: "WhatsApp Directo" },
      { label: "Número", value: "+58 412-4663664" },
      { label: "Estado", value: "Disponible para proyectos" },
    ],
  },
  {
    id: "instagram",
    shortLabel: "Instagram",
    title: "Instagram",
    subtitle: "@anguito.vfx • Reels recientes, proceso VFX y contacto directo",
    actionLabel: "Abrir",
    href: "https://www.instagram.com/anguito.vfx/",
    handle: "@anguito.vfx",
    ambientGlow: "#1C2959",
    ambientSecondary: "#121C3E",
    specs: [
      { label: "Cuenta", value: "@anguito.vfx" },
      { label: "Plataforma", value: "Instagram Reels (9:16)" },
      { label: "Contacto", value: "Mensajes Directos (DM) abiertos" },
    ],
  },
  {
    id: "tiktok",
    shortLabel: "TikTok",
    title: "TikTok",
    subtitle: "@anguito.vfx • Ediciones virales, speed ramps y efectos visuales",
    actionLabel: "Abrir",
    href: "https://www.tiktok.com/@anguito.vfx",
    handle: "@anguito.vfx",
    ambientGlow: "#0E355E",
    ambientSecondary: "#0B203D",
    specs: [
      { label: "Cuenta", value: "@anguito.vfx" },
      { label: "Plataforma", value: "TikTok Vertical 9:16" },
      { label: "Enfoque", value: "Retención & Tendencias VFX" },
    ],
  },
  {
    id: "youtube",
    shortLabel: "YouTube",
    title: "YouTube Shorts",
    subtitle: "@AnguitoYT • Portafolio oficial en máxima calidad vertical",
    actionLabel: "Abrir",
    href: "https://www.youtube.com/@AnguitoYT",
    handle: "@AnguitoYT",
    ambientGlow: "#1B2654",
    ambientSecondary: "#101836",
    specs: [
      { label: "Canal", value: "AnguitoYT (@AnguitoYT)" },
      { label: "Formato", value: "YouTube Shorts 1080×1920" },
      { label: "Proyectos publicados", value: "4 Demos Destacados" },
    ],
  },
  {
    id: "contacto",
    shortLabel: "Contacto",
    title: "Cotizar Proyecto",
    subtitle: "ceballoangel83@gmail.com • Disponible para proyectos y marcas",
    actionLabel: "Contactar",
    handle: "ceballoangel83@gmail.com",
    ambientGlow: "#0F386E",
    ambientSecondary: "#0A2144",
    specs: [
      { label: "Correo directo", value: "ceballoangel83@gmail.com" },
      { label: "Estado", value: "Disponible para proyectos" },
      { label: "Modalidades", value: "Video individual o Pack mensual" },
    ],
  },
];

export function getYoutubeVerticalThumb(youtubeId: string): string {
  return `https://i.ytimg.com/vi/${youtubeId}/oar2.jpg`;
}

export function getYoutubeFallbackThumb(youtubeId: string): string {
  return `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`;
}
