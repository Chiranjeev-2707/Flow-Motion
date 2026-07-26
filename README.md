<div align="center">

# ⚡ Flow Motion

### Interfaces that feel alive.

A premium, **motion-first** landing page for a modern product studio toolkit — glassmorphism, an autonomous animated background, and buttery-smooth scroll choreography from top to bottom.

<br />

![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Motion](https://img.shields.io/badge/Motion-12-FF0080?style=for-the-badge&logo=framer&logoColor=white)

<br />

[**Live Demo**](#) · [**Report Bug**](#) · [**Request Feature**](#)

</div>

---

## ✨ Overview

Flow Motion is designed to feel like an **Awwwards-grade** site while staying fast and fully responsive. Every section is choreographed with intent — nothing moves for the sake of moving. The star of the show is a self-running **constellation background** rendered on canvas: dots drift, link up as they pass, and recolor themselves to match the active theme.

<br />

## 🎯 Features

| | |
|---|---|
| 🌌 **Autonomous background** | Interconnected dot-network on canvas over soft morphing gradient blobs |
| 🌗 **Light / dark theme** | Token-driven, with an animated sun/moon toggle |
| 🧭 **Glass navbar** | Scroll-spy active indicator, animated mobile menu, magnetic CTA |
| ✍️ **Hero choreography** | Word-by-word reveal + parallax preview card |
| 🃏 **3D tilt cards** | Pointer-reactive feature cards with a moving glare |
| 🔢 **Animated counters** | Stats that count up as they scroll into view |
| 🪜 **Scroll-drawn timeline** | A process track that fills as you scroll |
| 💳 **Pricing** | Hover-lift plans with a monthly / yearly toggle |
| 💬 **Testimonials** | Seamless auto-scrolling marquee |
| 📨 **Contact form** | Inline validation with loading + success states |
| 📊 **Scroll progress** | Gradient indicator pinned to the top |

<br />

## 🛠️ Tech Stack

- **[React 18](https://react.dev/)** + **[TypeScript](https://www.typescriptlang.org/)**
- **[Vite](https://vitejs.dev/)** — lightning-fast dev + build
- **[Tailwind CSS v4](https://tailwindcss.com/)** — token-driven styling
- **[Motion](https://motion.dev/)** — all animation & transitions
- **[lucide-react](https://lucide.dev/)** — icons

<br />

## 🚀 Getting Started

```bash
# install dependencies
pnpm install

# start the dev server
pnpm dev
```

Then open **http://localhost:5173** 🎉

<br />

## 📦 Build

```bash
pnpm build      # production build → /dist
pnpm preview    # preview the build locally
```

<br />

## ▲ Deployment (Vercel)

This repo is **Vercel-ready** — settings are auto-detected from `vercel.json`:

| Setting | Value |
|---|---|
| Framework | Vite |
| Build Command | `vite build` |
| Output Directory | `dist` |
| Install Command | `npx --yes pnpm@9.15.0 install --no-frozen-lockfile` |

> No environment variables or backend required — it's a static single-page app.

<br />

## 🗂️ Project Structure

```
.
├── index.html                  # App entry HTML
├── vercel.json                 # Build + SPA rewrite config
└── src
    ├── main.tsx                # React mount point
    ├── app
    │   ├── App.tsx             # Page composition
    │   └── components
    │       ├── Background.tsx       # Canvas dot-network + blobs
    │       ├── Navbar.tsx
    │       ├── ScrollProgress.tsx
    │       ├── common/              # Reveal · MagneticButton · TiltCard · SectionHeading
    │       ├── lib/                 # motion variants · useTheme · useScrollSpy
    │       └── sections/            # Hero · Features · Stats · Timeline
    │                                # Pricing · Testimonials · Contact · Footer
    └── styles
        ├── index.css           # Entry stylesheet
        ├── fonts.css           # Font imports
        ├── tailwind.css        # Tailwind setup
        └── theme.css           # Design tokens (light + dark)
```

<br />

## 🔮 Future Improvements

- [ ] Wire the contact form to a real backend / form service
- [ ] Add a `prefers-reduced-motion` guard for accessibility
- [ ] Swap the hero preview mock for real product screenshots
- [ ] Add automated visual-regression tests

<br />

---

<div align="center">

**Built with care for craft and performance.**

⭐ Star this repo if you found it useful!

</div>
