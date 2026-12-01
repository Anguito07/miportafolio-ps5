import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { PS5Provider } from "@/context/PS5Context";
import { VideoModal } from "@/components/VideoModal";
import { ContactModal } from "@/components/ContactModal";
import { TrophyToast } from "@/components/TrophyToast";

const sstFont = localFont({
  variable: "--font-sst",
  display: "swap",
  src: [
    {
      path: "../fonts/sst-light.ttf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../fonts/sst-light-italic.ttf",
      weight: "300",
      style: "italic",
    },
    {
      path: "../fonts/sst-regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/sst-regular-italic.ttf",
      weight: "400",
      style: "italic",
    },
    {
      path: "../fonts/sst-medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../fonts/sst-medium-italic.ttf",
      weight: "500",
      style: "italic",
    },
    {
      path: "../fonts/sst-bold.ttf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../fonts/sst-bold-italic.ttf",
      weight: "700",
      style: "italic",
    },
  ],
});

export const metadata: Metadata = {
  title: "Anguito — Editor de Video & VFX",
  description:
    "Portafolio oficial de Anguito (@anguito.vfx) — Edición vertical 9:16, Motion Graphics y VFX.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={sstFont.variable}>
      <body className="font-sans antialiased selection:bg-[#0070D1] selection:text-white">
        <PS5Provider>
          {children}
          <VideoModal />
          <ContactModal />
          <TrophyToast />
        </PS5Provider>
      </body>
    </html>
  );
}
