# Design Document: Sanjay's Technical Portfolio (Refined)

## 1. Objective
To create a premium, elegant, and technically-inspired portfolio for Sanjay. The site will blend software development and machine learning motifs with a sophisticated glassmorphism aesthetic.

## 2. Visual Identity & Palette
- **Color Palette:**
  - **Primary:** Lilac (`#C084FC`), Royal Purple (`#7C3AED`), Periwinkle Blue (`#818CF8`).
  - **Accents:** Electric Blue (`#3B82F6`) for technical highlights.
  - **Surface:** Semi-transparent white/black with `backdrop-filter: blur(12px)`.
- **Styling:**
  - **Glassmorphism:** Use across cards, navbar, and hero panels.
  - **Glows:** Soft, blurred radial gradients in the background to create depth.
  - **Borders:** Thin, semi-transparent "inner-glow" borders (`rgba(255,255,255,0.1)`).

## 3. Technical Motifs
- **Developer Identity:**
  - Monospace font (`JetBrains Mono`) for labels and code-inspired markers.
  - Terminal-style "status bars" on project cards.
  - Subtle grid overlays (`10px` or `20px` pattern).
- **ML Identity:**
  - Abstract node-link diagrams (neural network style) as background SVG animations.
  - Floating "data clusters" (soft dots) with breathing animations.

## 4. Animation Strategy
- **Library:** Framer Motion for orchestration.
- **Feel:** "Liquid" and "Weightless." High spring damping, low mass.
- **Scroll:** Smooth reveal animations as sections enter the viewport.

## 5. Site Structure
- **Hero:** Glassmorphism panel centered or offset, layered over an abstract ML-visual background.
- **About:** Clean typography with a focus on "Intelligence & Automation."
- **Skills:** Glassmorphism cards with interactive hover glows.
- **Projects:** Premium cards featuring "Problem/Solution" framing and technical status indicators.
- **Experience:** Minimalist timeline.
- **Contact:** Integrated social links and a refined action panel.

## 6. Implementation Plan
1. **Setup:** Vite + React + TypeScript + Framer Motion + Lucide React.
2. **Themes:** CSS Variables for the lilac/purple/blue palette.
3. **Layout:** Responsive container with glassmorphism utility classes.
4. **Sections:** Iterative development from Hero to Footer.
5. **Polishing:** Adding the "technical depth" layer (grids, nodes, glows).
