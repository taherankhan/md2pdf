export type GuideTable = {
  headers: string[];
  rows: string[][];
};

export type GuideSection = {
  heading: string;
  answer: string;
  bullets?: string[];
  table?: GuideTable;
};

export type GuideDoc = {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  kicker: string;
  directAnswer: string;
  sections: GuideSection[];
};

export const GUIDES: GuideDoc[] = [
  {
    slug: 'markdown-mermaid-to-pdf',
    title: 'How to Convert Markdown with Mermaid Diagrams to Vector PDF',
    seoTitle: 'Markdown with Mermaid Diagrams to Vector PDF Guide | MD2PDFX',
    description:
      'Convert Markdown containing Mermaid.js v11 flowcharts, sequence diagrams, ER diagrams, and mindmaps into crisp, selectable vector PDFs with MD2PDFX.',
    kicker: 'MD to PDF Guide',
    directAnswer:
      'To convert Markdown with Mermaid diagrams to a sharp vector PDF, paste your .md file into MD2PDFX (/editor), pick one of 6 print themes, choose your paper size (A3–Legal), and export via Headless Chromium. Mermaid.js v11 diagrams render as scalable vector SVGs—never blurry screenshots.',
    sections: [
      {
        heading: 'Why standard MD to PDF tools break Mermaid diagrams',
        answer:
          'Most browser-based Markdown to PDF converters rasterize previews with html2canvas or rely on raw browser print, which clips wide SVGs, blurs text, and slices diagrams across page boundaries.',
        bullets: [
          'Raster screenshots pixelate when zoomed past 150% or printed.',
          'Raw browser print (Ctrl+P) often drops dark-theme colors or clips wide sequence diagrams.',
          'MD2PDFX renders Mermaid.js v11 directly to native SVG inside a Headless Chromium vector PDF.',
        ],
      },
      {
        heading: 'Step-by-step: Export Mermaid Markdown to PDF',
        answer:
          'You can generate a publication-grade vector PDF with Mermaid diagrams in four steps with no signup required.',
        bullets: [
          '1. Open the MD2PDFX Editor at https://md2pdfx.vercel.app/editor and paste or upload your .md file.',
          '2. Add Mermaid blocks (flowcharts, sequence, ER, class, or mindmap) — fenced or unfenced auto-detection is supported.',
          '3. Select a paper format (A3 is ideal for wide architecture diagrams; A4 or US Letter for specs) and adjust millimeter margins.',
          '4. Click Export PDF to download a searchable, selectable vector PDF with clickable links.',
        ],
      },
      {
        heading: 'Recommended paper sizes for diagram-heavy docs',
        answer:
          'Use A3 for wide system architecture diagrams, A4 or US Letter for API specs, and A5 for compact reference guides.',
        table: {
          headers: ['Format', 'Dimensions', 'Best Use Case'],
          rows: [
            ['A4', '210 × 297 mm', 'Standard engineering specs & READMEs'],
            ['A3', '297 × 420 mm', 'Wide flowcharts & architecture diagrams'],
            ['A5', '148 × 210 mm', 'Compact handbooks & pocket guides'],
            ['US Letter', '8.5 × 11 in', 'North American technical reports'],
            ['US Legal', '8.5 × 14 in', 'Long contracts & Statements of Work'],
          ],
        },
      },
    ],
  },
  {
    slug: 'markdown-to-pdf-dark-mode',
    title: 'How to Export Markdown to Dark Mode (OLED) PDF',
    seoTitle: 'Export Markdown to Dark Mode PDF (Free Online) | MD2PDFX',
    description:
      'Create true OLED dark mode vector PDFs from Markdown with matching dark syntax highlighting and Mermaid diagram palettes—free in your browser.',
    kicker: 'Dark Mode PDF Guide',
    directAnswer:
      'To export Markdown to a true Dark Mode PDF, open MD2PDFX (/editor), select the Dark theme, and click Export PDF. Unlike browser print (which strips dark backgrounds), MD2PDFX preserves OLED black backgrounds, crisp light typography, matching syntax highlighting, and dark-tuned Mermaid diagrams.',
    sections: [
      {
        heading: 'Why Ctrl+P fails at dark mode PDFs',
        answer:
          'Browsers suppress background colors by default during printing to save ink, turning dark-mode Markdown into unreadable white pages with faded gray text or awkward inverted boxes.',
        bullets: [
          'Background graphics are disabled by default in Chrome/Edge print dialogs.',
          'Code block syntax colors often lose contrast on white fallbacks.',
          'MD2PDFX renders through Headless Chromium with full print-color preservation.',
        ],
      },
      {
        heading: 'When to use Dark Mode PDFs',
        answer:
          'Dark Mode PDFs are best suited for screen-first digital handbooks, developer runbooks, portfolios, and tablet reading—not physical office printing.',
        bullets: [
          'Digital engineering handbooks and internal runbooks.',
          'OLED-friendly study notes and tablet reading.',
          'Developer documentation paired with dark syntax themes.',
        ],
      },
      {
        heading: 'All 6 built-in MD2PDFX print themes',
        answer:
          'Switch themes in one click before exporting to PDF or standalone themed HTML.',
        table: {
          headers: ['Theme', 'Style', 'Best For'],
          rows: [
            ['Professional', 'Clean corporate sans-serif', 'Business reports & specs'],
            ['Academic', 'Merriweather serif', 'Research papers & study guides'],
            ['Minimal', 'Light, airy spacing', 'Clean documentation & notes'],
            ['Creative', 'Vibrant headings & accents', 'Proposals & pitch docs'],
            ['Dark', 'OLED black & light text', 'Digital handbooks & screen reading'],
            ['Resume', 'Compact CV spacing', 'ATS-friendly single-page resumes'],
          ],
        },
      },
    ],
  },
  {
    slug: 'markdown-resume-to-pdf',
    title: 'How to Create an ATS-Friendly PDF Resume in Markdown',
    seoTitle: 'Markdown Resume to ATS-Friendly PDF (Free) | MD2PDFX',
    description:
      'Write your resume in Markdown and export a clean, selectable, ATS-friendly vector PDF with the MD2PDFX Resume theme. Free, private, no signup.',
    kicker: 'Resume to PDF Guide',
    directAnswer:
      'To build an ATS-friendly PDF resume in Markdown, write your CV using standard headings and bullet lists in MD2PDFX (/editor), select the Resume theme, set A4 or US Letter paper with balanced millimeter margins, and export. Because MD2PDFX outputs native vector text, applicant tracking systems parse every word cleanly.',
    sections: [
      {
        heading: 'Why Markdown + vector PDF beats image-heavy CV builders',
        answer:
          'Many visual drag-and-drop resume builders export layered shapes or rasterized text that confuse ATS parsers. Markdown keeps clean heading hierarchy, while native vector PDF preserves selectable text and clickable portfolio/LinkedIn URLs.',
        bullets: [
          '100% selectable, searchable text for ATS scanners.',
          'Version-control your resume easily in Git as a plain .md file.',
          'Zero account wall or watermark — runs privately in your browser.',
        ],
      },
      {
        heading: 'Tips for a clean single-page Markdown resume',
        answer:
          'Combine the Resume theme with tight top/bottom margins (10–14 mm) and concise bullet points starting with measurable impact.',
        bullets: [
          'Use H1 for your name, H2 for sections (Experience, Skills, Education), and H3 for roles.',
          'Choose US Letter for North America or A4 for Europe/Asia/India.',
          'Use live preview to verify everything fits cleanly on 1 or 2 pages before exporting.',
        ],
      },
    ],
  },
  {
    slug: 'md2pdfx-vs-pandoc',
    title: 'MD2PDFX vs Pandoc vs Browser Print: Best MD to PDF Tool',
    seoTitle: 'MD2PDFX vs Pandoc vs Browser Print (2026 Comparison)',
    description:
      'Compare MD2PDFX, Pandoc/CLI, browser print (Ctrl+P), and basic online converters across vector PDF quality, Mermaid support, smart page breaks, and dark mode.',
    kicker: 'Tool Comparison',
    directAnswer:
      'Choose MD2PDFX if you want zero-setup, browser-based vector PDF export with native Mermaid.js v11 diagrams, smart page breaks, and 6 print themes (including Dark Mode). Choose Pandoc if you already maintain a local LaTeX/CLI build pipeline for automated publishing.',
    sections: [
      {
        heading: 'Side-by-side feature comparison',
        answer:
          'Here is how the four most common Markdown to PDF workflows compare on output quality, diagrams, pagination, and setup effort.',
        table: {
          headers: ['Capability', 'MD2PDFX', 'Browser Print', 'Online Converters', 'Pandoc / CLI'],
          rows: [
            ['Setup required', 'None (instant in browser)', 'None', 'None', 'Install Pandoc + LaTeX'],
            ['PDF output quality', '100% native vector PDF', 'Variable', 'Often blurry raster', 'Vector PDF'],
            ['Mermaid diagrams', 'Native v11 + auto-detect', 'Often clipped', 'Broken/unsupported', 'Requires extra filter'],
            ['Smart page breaks', 'Block-aware (no cut code)', 'Slices code blocks', 'Slices code blocks', 'Manual \\pagebreak'],
            ['Paper sizes', 'A3, A4, A5, Letter, Legal', 'Printer default', 'Usually A4 only', 'CLI geometry flags'],
            ['Dark mode PDF', 'Full OLED dark theme', 'Stripped/inverted', 'Forces white', 'Manual CSS/LaTeX'],
            ['Cloud sync & share', 'Optional Google OAuth', 'None', 'None', 'Git / local only'],
          ],
        },
      },
      {
        heading: 'When MD2PDFX is the best choice',
        answer:
          'MD2PDFX is ideal for developers, students, and technical writers who want publication-grade Markdown to PDF output in seconds without installing gigabytes of TeX Live packages.',
        bullets: [
          'Instant split-pane CodeMirror editor with live preview.',
          'Built-in Mermaid v11 rendering without CLI filters.',
          'Smart page breaks that keep code blocks, tables, and diagrams intact.',
        ],
      },
      {
        heading: 'When Pandoc is the better choice',
        answer:
          'Pandoc excels when you need headless CI/CD pipelines converting dozens of Markdown files into LaTeX books, EPUBs, or DOCX files.',
      },
    ],
  },
];

export function getGuideBySlug(slug: string): GuideDoc | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
