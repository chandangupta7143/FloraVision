# FloraVision

FloraVision is a pixel-perfect, highly responsive, and modern landing page for indoor plants, built using **React.js** and **Tailwind CSS**. It translates a complex glassmorphic design system into high-performance web components.

---

## ✨ Features

- **Pixel-Perfect Fidelity**: Recreates layouts, typography, offsets, margins, shadows, and cards exactly matching the reference Figma design.
- **Glassmorphism Theme System**: High-quality frosted translucent panels with borders, subtle glows, and backdrop blurs.
- **Responsive Layout**: Fluid scaling across desktop, laptop, tablet, and mobile devices with zero layout shift or horizontal scrollbars.
- **Clean Component Architecture**: Separates layout (Navbar, Footer) and logical sections (Hero, Trending, TopSelling, Reviews, O2Section).
- **ESLint & Prettier Compliant**: Built to strict static analysis and accessibility guidelines.

---

## 🛠️ Tech Stack

- **Framework**: [React](https://react.dev/) (v19)
- **Bundler**: [Vite](https://vite.dev/) (v8)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) (v4)
- **Icons**: [React Icons](https://react-icons.github.io/react-icons/)
- **Linter**: [ESLint](https://eslint.org/) (v9)

---

## 📂 Project Directory Structure

```text
d:/softdef/
├── public/                 # Static assets folder
├── src/
│   ├── assets/             # Project assets
│   │   └── images/
│   │       ├── background/ # Background blurred plant images
│   │       ├── hero/       # Hero section featured plants
│   │       ├── logo/       # SVG vector brand logo
│   │       ├── plants/     # Product grid plant transparent PNGs
│   │       └── reviews/    # Testimonial user avatars
│   ├── components/         # Reusable layouts
│   │   └── layout/
│   │       ├── Navbar.jsx  # Floating glass header navigation
│   │       └── Footer.jsx  # 4-column responsive footer
│   ├── data/               # Local mock database
│   │   ├── navigation.js   # Navigation routing config
│   │   ├── plants.js       # Products database
│   │   └── reviews.js      # Customer reviews database
│   ├── sections/           # Landing page section modules
│   │   ├── Hero/
│   │   │   └── Hero.jsx    # Above-the-fold content & ratings card
│   │   ├── Trending/
│   │   │   └── Trending.jsx# Overlapping staggered featured cards
│   │   ├── TopSelling/
│   │   │   └── TopSelling.jsx# 3-column products grid card list
│   │   ├── Reviews/
│   │   │   └── Reviews.jsx # Testimonial circular avatar rating grid
│   │   └── O2Section/
│   │       └── O2Section.jsx# Large featured air purifier card
│   ├── styles/
│   │   └── global.css      # Core styles & Tailwind v4 theme declarations
│   ├── App.jsx             # Combined landing page wrapper
│   └── main.jsx            # React root DOM compiler entry
├── package.json            # Node dependencies and scripts
└── vite.config.js          # Vite custom compiler rules
```

---

## 🚀 Local Installation & Execution

Follow these steps to run the application locally:

### 1. Prerequisite
Ensure you have [Node.js](https://nodejs.org/) installed (v18+ recommended).

### 2. Install Dependencies
Navigate to the root workspace directory and install packages:
```bash
npm install
```

### 3. Launch Development Server
Start the Vite local environment:
```bash
npm run dev
```
Open your browser at `http://localhost:5173/`.

### 4. Build Production Bundle
To compile and optimize the build for distribution:
```bash
npm run build
```
Production builds are saved directly to the `dist/` directory.

### 5. Static Analysis Linting
To check code compliance and styling warnings:
```bash
npm run lint
```

---

## ☁️ Vercel Deployment

This project is fully ready to deploy to [Vercel](https://vercel.com/):
- **Framework Preset**: `Vite`
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Install Command**: `npm install`
