# MD2PDFX — Free Markdown to PDF Converter

[![Live App](https://img.shields.io/badge/Live-md2pdfx.vercel.app-6c63ff.svg)](https://md2pdfx.vercel.app/)
[![React](https://img.shields.io/badge/React-18.2-61dafb.svg?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-3178c6.svg?logo=typescript)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6.4-646cff.svg?logo=vite)](https://vite.dev/)
[![Mermaid](https://img.shields.io/badge/Mermaid.js-v11-ff3670.svg)](https://mermaid.js.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

**[MD2PDFX](https://md2pdfx.vercel.app/)** is a free, browser-based **Markdown to PDF converter** (`MD to PDF`) powered by **Headless Chromium (Puppeteer)** and **Mermaid.js v11**. It exports 100% native **vector PDFs** with selectable text, clickable hyperlinks, **5 standard paper formats**, **6 curated print themes**, and **smart page breaks** — with no signup required to start.

- **Live App:** https://md2pdfx.vercel.app/
- **Open Editor:** https://md2pdfx.vercel.app/editor
- **AI / LLM Index:** https://md2pdfx.vercel.app/llms.txt ([full reference](https://md2pdfx.vercel.app/llms-full.txt))

---

## Key Features

- **100% Native Vector PDF Export:** Powered by Headless Chromium (`puppeteer-core`) so headings, body text, code blocks, and SVG diagrams remain selectable, searchable, and razor-sharp at 300+ DPI.
- **Mermaid.js v11 Diagrams:** Renders flowcharts, sequence diagrams, ER diagrams, class diagrams, and mindmaps (with or without code fences) as scalable vector SVGs.
- **5 Standard Paper Sizes & Millimeter Margins:** A3, A4, A5, US Letter (`8.5 × 11 in`), and US Legal (`8.5 × 14 in`) with 4-sided millimeter margin controls or Full Bleed (`0 mm`).
- **Smart Page Breaks:** Block-aware pagination prevents slicing code blocks, tables, diagrams, and orphan headings across page boundaries.
- **6 Curated Print Themes:**
  - **Professional** — Clean corporate sans-serif layout
  - **Academic** — Merriweather serif styling for research notes and study guides
  - **Minimal** — Airy, high-whitespace modern layout
  - **Creative** — Vibrant headings and modern accents
  - **Dark** — True OLED black background with light text and matching dark diagram palettes
  - **Resume** — Compact, ATS-friendly single-page CV layout
- **Multi-Format Export:** Export to vector PDF, standalone themed HTML, or raw Markdown (`.md`).
- **Privacy-First & Optional Cloud Sync:** Runs in the browser sandbox by default with no signup required. Optional 1-click Google OAuth enables a personal MongoDB Atlas cloud library, shareable read-only links, and offline local fallback.

---

## MD2PDFX vs Alternatives

| Capability | MD2PDFX | Browser Print (`Ctrl+P`) | Basic Online Converters | Pandoc / CLI Tools |
|---|---|---|---|---|
| **PDF Quality** | 100% Native Vector PDF (Puppeteer) | Variable | Often blurry raster canvas | Vector PDF (requires LaTeX) |
| **Mermaid Diagrams** | Native v11 + unfenced auto-detect | Often clipped or distorted | Broken or unsupported | Requires extra filter setup |
| **Paper Sizes** | A3, A4, A5, US Letter, US Legal | Printer default only | Usually A4 only | CLI geometry flags |
| **Smart Page Breaks** | Block-aware orphan & cut prevention | Slices code blocks | Slices code blocks | Manual `\pagebreak` tags |
| **Dark Mode PDF** | Full OLED black & light text | Strips/inverts colors | Forces white background | Manual CSS/LaTeX tuning |
| **Cloud Library & Share** | Optional Google OAuth + MongoDB Atlas | None | None | Local filesystem / Git |

---

## Guides & Comparisons

- [How to Convert Markdown with Mermaid Diagrams to Vector PDF](https://md2pdfx.vercel.app/guides/markdown-mermaid-to-pdf)
- [How to Export Markdown to Dark Mode (OLED) PDF](https://md2pdfx.vercel.app/guides/markdown-to-pdf-dark-mode)
- [How to Create an ATS-Friendly PDF Resume in Markdown](https://md2pdfx.vercel.app/guides/markdown-resume-to-pdf)
- [MD2PDFX vs Pandoc vs Browser Print](https://md2pdfx.vercel.app/guides/md2pdfx-vs-pandoc)

---

## Tech Stack

- **Frontend:** React 18, TypeScript, Vite 6, CodeMirror 6, React Router DOM 6, Bootstrap 5
- **Markdown & Diagrams:** `marked` (GFM), `mermaid` v11, `prismjs`
- **PDF Engine:** Headless Chromium via `puppeteer-core` (with client-side preview & export tooling)
- **Backend & Storage:** Express 5, Node.js, MongoDB Atlas, Google OAuth 2.0
- **Analytics:** Google Analytics 4 (`react-ga4`), Vercel Analytics & Speed Insights

---

## Getting Started

### Prerequisites
- Node.js v18+ and npm

### Installation
```bash
git clone https://github.com/taherankhan/md2pdf.git
cd md2pdf
npm install
```

### Run Development Server
```bash
npm run dev
```
Open http://localhost:5173 in your browser.

### Build & Optional Prerender
```bash
npm run build
npm run prerender   # Optional: generates static HTML snapshots in dist/ when Chromium is available
```

### Run Production Server Locally
```bash
npm start
```

---

## Environment Variables

Configure `.env` (see `.env.example` for full list):

```env
GA_MEASUREMENT_ID=your-google-analytics-id
```

---

## License

Distributed under the MIT License. See `LICENSE` for more information.
