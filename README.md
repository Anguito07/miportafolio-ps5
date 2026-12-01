# Anguito VFX — PS5 Control Center Portfolio

Aplicación web moderna construida con **Next.js (App Router)**, **Tailwind CSS** y **Framer Motion**, inspirada en la interfaz de **PlayStation 5 (PS5 UI)** para **Anguito (`@anguito.vfx`) — Editor de Video & VFX**.

## Características principales

- **Formato Vertical 9:16 puro**: Miniaturas nativas `1080×1920` (`oar2.jpg`) y reproductor modal `aspect-[9/16]` con marco *frosted glass* sin barras negras laterales.
- **Estética PS5 dinámica**: Fondo `#05070B` con degradados radiales en azul PS5 (`#00439C`, `#0070D1`) que reaccionan según el proyecto seleccionado, partículas flotantes en canvas y bordes iluminados al hacer hover.
- **HUD Superior PS5**:
  - Soporte automático para `avatar.jpg` (puedes colocar `avatar.jpg` en la raíz del proyecto o en `public/avatar.jpg`).
  - Indicador en línea pulsante (`Disponible para proyectos`).
  - Toggle de efectos de sonido sintetizados en tiempo real con **Web Audio API**.
  - Reloj del sistema en vivo.
- **Dos vistas principales**:
  - `/` — **Hub Centro de Control PS5**: Reel destacado `9:16`, selector rápido de ambiente, accesos con microinteracciones a `/portafolio`, Instagram, TikTok y modal de cotización rápida.
  - `/portafolio` — **Galería Vertical PS5**: Tus 4 Shorts verticales con filtro por categoría, selector de vista **Grilla / Carrusel** y notificación flotante estilo **Trofeo PS5 Desbloqueado** al reproducir el primer video.

## Desarrollo local

```bash
npm install
npm run dev
```

Abre `http://localhost:3000` en tu navegador.

## Despliegue en Vercel

El proyecto está listo para desplegarse directamente en **Vercel** sin configuración adicional (`npm run build`).
