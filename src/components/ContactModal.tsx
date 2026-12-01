"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Check, Copy, ArrowUpRight } from "lucide-react";
import {
  BRAND_PROFILE,
  WHATSAPP_DEFAULT_MESSAGE,
  WHATSAPP_NUMBER,
} from "@/data/portfolio";
import { usePS5 } from "@/context/PS5Context";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.6 5.96L0 24l6.28-1.65a11.9 11.9 0 0 0 5.77 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.18-3.46-8.42ZM12.06 21.8h-.01a9.87 9.87 0 0 1-5.04-1.38l-.36-.21-3.73.98.99-3.63-.24-.37a9.84 9.84 0 0 1-1.51-5.27c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7c0 5.45-4.44 9.87-9.9 9.87Zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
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

export function ContactModal() {
  const {
    isContactModalOpen,
    closeContactModal,
    preselectedService,
    playSound,
  } = usePS5();

  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isContactModalOpen) {
      setCopied(false);
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeContactModal();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isContactModalOpen, closeContactModal]);

  const hasCustomReference =
    preselectedService &&
    preselectedService !== "Edición Vertical 9:16 (Reels / Shorts)";

  const whatsappHref = hasCustomReference
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        `${WHATSAPP_DEFAULT_MESSAGE} (${preselectedService})`
      )}`
    : BRAND_PROFILE.whatsapp;

  const handleCopyEmail = async () => {
    playSound("select");
    try {
      await navigator.clipboard.writeText(BRAND_PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {}
  };

  return (
    <AnimatePresence>
      {isContactModalOpen && (
        <motion.div
          key="ps5-direct-contact"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeContactModal}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#050811]/85 p-4 backdrop-blur-2xl"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ type: "spring", stiffness: 340, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-3xl bg-[#0D1629]/92 p-6 text-white shadow-[0_30px_90px_rgba(0,0,0,0.88)] ring-1 ring-white/15 backdrop-blur-2xl sm:p-8"
          >
            {/* Header */}
            <div className="mb-6 flex items-start justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="relative h-11 w-11 shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/avatar.jpeg"
                    alt={BRAND_PROFILE.name}
                    className="h-11 w-11 rounded-full object-cover ring-1 ring-white/25"
                  />
                  <span className="absolute -right-0.5 -bottom-0.5 h-3 w-3 rounded-full bg-emerald-400 ring-2 ring-[#0D1629]" />
                </div>
                <div>
                  <h2 className="text-2xl font-light tracking-tight text-white">
                    Cotizar proyecto
                  </h2>
                  <p className="text-xs font-normal text-white/60">
                    {hasCustomReference
                      ? preselectedService
                      : `${BRAND_PROFILE.name} • ${BRAND_PROFILE.statusText}`}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onMouseEnter={() => playSound("hover")}
                onClick={closeContactModal}
                aria-label="Cerrar"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-white/80 transition hover:bg-white/20 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Three Zero-Friction One-Click Actions */}
            <div className="flex flex-col gap-3">
              {/* 1. Primary Highlighted Action: WhatsApp */}
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => playSound("hover")}
                onClick={() => playSound("select")}
                className="group flex items-center justify-between gap-3 rounded-2xl bg-emerald-500/20 px-5 py-4 text-white ring-1 ring-emerald-400/50 transition duration-200 hover:bg-emerald-500/30 hover:ring-emerald-300"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-400/20 text-emerald-300">
                    <WhatsAppIcon className="h-5 w-5" />
                  </div>
                  <div className="leading-tight">
                    <p className="text-base font-medium text-white">
                      Escribir por WhatsApp
                    </p>
                    <p className="mt-0.5 text-xs font-normal text-emerald-200/80">
                      Respuesta directa • Mensaje listo para enviar
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-emerald-300 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              {/* 2. Instagram DM */}
              <a
                href={BRAND_PROFILE.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => playSound("hover")}
                onClick={() => playSound("select")}
                className="group flex items-center justify-between gap-3 rounded-2xl bg-white/[0.08] px-5 py-3.5 text-white ring-1 ring-white/10 transition duration-200 hover:bg-white/[0.15] hover:ring-white/30"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-white">
                    <InstagramIcon className="h-5 w-5" />
                  </div>
                  <div className="leading-tight">
                    <p className="text-sm font-medium text-white">
                      Enviar DM en Instagram
                    </p>
                    <p className="mt-0.5 text-xs font-normal text-white/55">
                      {BRAND_PROFILE.handle}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-white/55 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
              </a>

              {/* 3. Copy Email with Visual "Correo copiado" Feedback */}
              <button
                type="button"
                onMouseEnter={() => playSound("hover")}
                onClick={handleCopyEmail}
                className={`group flex w-full items-center justify-between gap-3 rounded-2xl px-5 py-3.5 text-left ring-1 transition duration-200 ${
                  copied
                    ? "bg-emerald-500/15 text-emerald-200 ring-emerald-400/45"
                    : "bg-white/[0.08] text-white ring-white/10 hover:bg-white/[0.15] hover:ring-white/30"
                }`}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                      copied
                        ? "bg-emerald-400/20 text-emerald-300"
                        : "bg-white/10 text-white"
                    }`}
                  >
                    {copied ? (
                      <Check className="h-5 w-5" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </div>
                  <div className="min-w-0 leading-tight">
                    <p className="text-sm font-medium text-white">
                      {copied ? "Correo copiado" : "Copiar correo"}
                    </p>
                    <p className="mt-0.5 truncate text-xs font-normal text-white/55">
                      {BRAND_PROFILE.email}
                    </p>
                  </div>
                </div>

                <span
                  className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-medium transition ${
                    copied
                      ? "bg-emerald-400/20 text-emerald-200"
                      : "bg-white/10 text-white/70 group-hover:text-white"
                  }`}
                >
                  {copied ? "Listo" : "Copiar"}
                </span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
