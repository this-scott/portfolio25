# Design System (`DESIGN.md`)

Modular design reference extracted from the portfolio codebase. Covers reusable visual tokens, typography, layout primitives, and component patterns independent of specific page content.

## 1. Visual Identity & Tokens

- **Direction**: Warm, minimal editorial / printed-photo aesthetic with minimal UI chrome (no heavy card borders, badges, gradients, or icon libraries).
- **Color tokens** (`src/app/globals.css`, shared components):
  - Canvas (`--background`): `#f5f2ee` (warm off-white / paper)
  - Elevated media frame: `#faf8f4` (brighter off-white mat surface)
  - Media frame shadow: `0 8px 24px rgba(110, 51, 32, 0.15)` (warm terracotta-tinted elevation)
  - Primary text (`--foreground`): `#171717` (near-black)
  - Accent link (`LinkText`): Tailwind `text-yellow-600`, bold + underlined
  - Color mode: Light-only (`prefers-color-scheme: dark` block is commented out in `globals.css`)

## 2. Typography

Loaded via `next/font/google` in `src/app/layout.tsx` and mapped in `src/app/globals.css`:

- **Primary sans**: `Noto Sans` (bound to `--font-geist-sans`, aliased to `--font-sans`; fallback `Arial, Helvetica, sans-serif`)
- **Monospace**: `Geist Mono` (bound to `--font-geist-mono`, aliased to `--font-mono`; loaded but currently unused)
- **Scale**:
  - Display / Hero: `text-6xl sm:text-8xl font-bold`
  - Section title: `text-5xl md:text-6xl font-bold` / `text-6xl font-bold`
  - Card title: `text-4xl font-bold`
  - Card subtitle: `text-2xl font-bold whitespace-pre-line`
  - Secondary heading: `text-xl`–`text-3xl`
  - Body / bullets: `text-lg` (inside `ul.list-disc.ml-6`) and `text-xl` (prose blocks)
- **Scanning emphasis**: Inline `**bold**` Markdown highlights inside bullet lists.

## 3. Layout Primitives

- **Viewport shell**: Native document scrolling (`snap-y snap-proximity overflow-x-hidden` on `<html>`), with a `min-h-screen` wrapper (`pt-8 lg:pt-20 pb-20`). Use `snap-start` on top-level sections only (no nested card snap targets).
- **Content container (`<main>`)**: Centered with max width `w-full max-w-[1920px] mx-auto` and responsive horizontal gutters `px-4 sm:px-8 lg:px-12` (included inside the `1920px` cap).
- **Vertical rhythm**: Stacked sections with `gap-10 xl:gap-30`.
- **Two-column content splits**:
  - Text + portrait/feature photo: wrapped flex row (`flex flex-row flex-wrap justify-evenly`), text `flex-1`, matted media column sized at `w-full` on mobile and `md:w-1/4`, `md:w-1/3`, or `md:w-1/2` on desktop.
  - Media showcase + details: 60/40 split (`lg:w-3/5` media / `lg:w-2/5` text with `md:pl-5 pt-6`).
- **Matted media frame pattern**:
  - Wrapper: `rounded-lg p-2 bg-[#faf8f4] shadow-[0_8px_24px_rgba(110,51,32,0.15)]`
  - Media: `w-full h-auto object-contain rounded-sm`
- **Navigation pattern**: Lightweight inline text link rows (`Resume`, `Github`, `LinkedIn`, etc.) with `font-medium hover:underline`; no persistent header or footer bar.

## 4. Reusable Components

- **`InfoCard`** (`src/components/infoCard.tsx`)
  - Props: `title: string`, `subtitle: string` (`whitespace-pre-line`), `text: string[]`, `extra: ReactNode[]`, `className?: string`
  - Renders heading, subtitle, and disc bullet list supporting inline Markdown (`react-markdown` with `components={{ p: "span" }}`) followed by arbitrary React nodes.
- **`LinkText`** (`src/components/infoCard.tsx`)
  - Props: `text: string`, `src: string`
  - External link opening in a new tab with `underline text-yellow-600 font-bold`.
- **`GalleryCard`** (`src/components/galleryCard.tsx`)
  - Props: `title`, `subtitle`, `text: string[]`, `media: GalleryMedia` (`iframe` | matted `images` | matted `placeholder`), `links?: GalleryLink[]` (`{ text, src, prefix? }[]`)
  - Renders a 60/40 media/details split (`lg:w-3/5` / `lg:w-2/5`) using serializable props so categories pass cleanly from Server to Client Components.
- **`ProjectGallery`** (`src/components/projectGallery.tsx`, `'use client'`)
  - Props: `categories: ProjectCategory[]` (each holding `id`, `label`, and `projects: GalleryCardProps[]`)
  - Renders an accessible editorial underline tab bar (`role="tablist"`/`tab`/`tabpanel`) with local state showing the active category's `GalleryCard` list.
- **`ConstructionCard`** (`src/components/constructionCard.tsx`)
  - Minimal status/placeholder banner with home navigation link.

## 5. Data & Conventions

- **Modular category data** (`src/data/projects.ts`): Exports typed `ProjectCategory[]` arrays of plain serializable `GalleryCardProps` objects so new categories or cards can be added without editing JSX.
- **Server-side fetching** (`src/lib/lcqueries.tsx`): Uses Next.js `fetch` with ISR caching (`next: { revalidate: 86400 }`) for external GraphQL stats.
- **Conventions / cleanup notes**:
  - Prefer a single `<h1>` per page with semantic heading levels (`h2`, `h3`) and `<a>` for nav links.
  - Wrap all `<li>` elements in `<ul>` (avoid bare `<li>` or nesting inside headings).
  - Use `rel="noopener noreferrer"` on `target="_blank"` links (avoid `noreffer` typo).
  - Keep element `id`s unique and space-free; remove unused flex modifiers when `flex` isn't applied.
  - Preserve aspect ratios on media (`object-contain` or `object-cover`, not `object-fill`) and apply the matted frame consistently where photos are showcased.
  - Wrap external API fetches with fallbacks/error handling.
  - Consider renaming `--font-geist-sans` to match `Noto Sans` (or removing unused `Geist Mono`).
