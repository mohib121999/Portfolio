# Mohib Bekalti — Portfolio

A high-fidelity, interactive personal portfolio built at the intersection of **agrifood, AI, and the web**.

🌐 **Live**: https://mohib121999.github.io/portfolio/

![Preview](assets/photo.png)

## About

I'm Mohib Bekalti — an industrial computing engineer currently completing a Master's in Open Innovation & Youth Entrepreneurship at **CIHEAM Bari × LUM University** (Puglia, Italy), where I lead **CircularIQ**, an AI-powered wastewater valorisation platform for Mediterranean agrifood operators.

This repository is the source of my personal portfolio site.

## Stack

- **HTML + CSS** — handwritten, token-driven (CSS custom properties), zero framework
- **React 18** + **Babel Standalone** — loaded via CDN, no build step
- **Vanilla JS** for data + i18n
- **Google Fonts**: Instrument Serif, Geist, JetBrains Mono, Noto Naskh Arabic

## Features

- 🎨 **Tweaks panel** — change accent color, typography pair, density, and background style live
- 🌗 **Dark / light theme** toggle
- 🌍 **Multilingual** — English, Français, العربية (RTL-aware)
- ⌨️ **Animated typewriter hero**
- 📜 **Scroll-reveal animations** + **scroll-progress bar**
- 🧠 **Interactive timeline** — click any role to expand details + stack
- 🖼️ **Project modals** with hover lighting
- 📨 **Contact form** that opens a pre-filled `mailto:` draft
- 🎯 **Animated CircularIQ diagram** — 6 valorisation pathways visualised in SVG
- ♿ **Accessible** — semantic HTML, ARIA labels, keyboard-friendly modals
- 📱 **Responsive** — mobile, tablet, desktop

## File structure

```
.
├── index.html              # entry — loads everything via <script> tags
├── styles.css              # all styles + theme tokens
├── app.jsx                 # top-level React App component
├── data.js                 # portfolio content + EN/FR/AR translations
├── tweaks-panel.jsx        # tweak controls shell
├── components/
│   ├── hooks.jsx           # custom hooks (scroll-spy, reveal, typewriter)
│   ├── icons.jsx           # SVG icon library
│   ├── nav.jsx             # top navigation
│   ├── hero.jsx            # landing hero
│   ├── about.jsx           # about section
│   ├── featured.jsx        # CircularIQ deep-dive + SVG diagram
│   ├── experience.jsx      # interactive career timeline
│   ├── projects.jsx        # project grid + modal
│   ├── skills.jsx          # categorized skill chips
│   ├── education.jsx       # education list
│   ├── cert-lang.jsx       # certifications + language proficiency bars
│   └── contact.jsx         # contact form + footer
└── assets/
    ├── photo.png           # profile portrait
    └── resume.pdf          # downloadable CV
```

## Running locally

This site has **no build step**. Just serve the directory:

```bash
# Python
python3 -m http.server 8000

# Node
npx serve .

# PHP
php -S localhost:8000
```

Then open <http://localhost:8000>.

> You must serve over HTTP — opening `index.html` directly with `file://` will break the inline JSX imports.

## Deploying to GitHub Pages

1. Push this repository to GitHub.
2. Go to **Settings → Pages**.
3. Source: `Deploy from a branch` · Branch: `main` · Folder: `/ (root)`.
4. Save. Your site will be live at `https://<username>.github.io/<repo-name>/` in ~1 minute.

## Contact

- 📧 **Email**: bekalti.mohib@gmail.com
- 💼 **LinkedIn**: [/in/mohib-bekalti](https://www.linkedin.com/in/mohib-bekalti)
- 💻 **GitHub**: [@mohib121999](https://github.com/mohib121999)
- 📍 **Based in**: Bari, Puglia · Italy

---

© 2026 Mohib Bekalti — Designed & built with care.
