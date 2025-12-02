# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Static React SPA portfolio website for Tom Panos (AI Researcher/Prompt Engineer). Pure frontend - the Express server only serves static files and handles SPA routing.

**Stack:** React 18 + TypeScript + Tailwind CSS 4 + shadcn/ui + Vite + Wouter

## Commands

```bash
pnpm dev          # Start dev server (http://localhost:3000)
pnpm build        # Build frontend (Vite) + server (esbuild)
pnpm start        # Run production server
pnpm check        # TypeScript type checking
pnpm format       # Format with Prettier
```

## Architecture

```
client/src/
├── pages/              # Page components (Home.tsx, NotFound.tsx)
├── components/         # UI components
│   ├── ui/            # shadcn/ui primitives (70+ components)
│   ├── HeroSection.tsx, AboutSection.tsx, etc.  # Page sections
├── contexts/           # ThemeContext for light/dark mode
├── hooks/              # Custom hooks (useMobile, useComposition)
├── lib/utils.ts        # cn() utility for Tailwind class merging
├── index.css           # Global styles + CSS variables (design tokens)
└── App.tsx             # Router setup + providers

server/index.ts         # Express server (static files + SPA fallback)
```

**Page Composition Pattern:** Pages are composed of section components:
```tsx
// Home.tsx
<HeroSection />
<AboutSection />
<SkillsSection />
<ProjectsSection />
<ExperienceSection />
```

**Routing:** Wouter (not Next.js file-based). Routes defined manually in App.tsx.

## Import Aliases

```typescript
import { Button } from "@/components/ui/button";   // @/* -> client/src/*
import { cn } from "@/lib/utils";
import { COOKIE_NAME } from "@shared/const";       // @shared/* -> shared/*
```

## Design System

**Theme (CSS variables in index.css):**
- Light: `#faf9f6` bg, `#1a1a1a` text
- Dark: `#1a1a1a` bg, `#ffffff` text
- Primary: `#00bcd4` (cyan), Secondary: `#2196f3`, Accent: `#ff9800`

**Always use semantic tokens:** `bg-background`, `text-foreground`, `bg-primary` - not hardcoded colors.

**Custom utilities:** `.gradient-text`, `.scrollbar-hide` (defined in index.css)

## Key Patterns

1. **Class merging:** Always use `cn()` for conditional Tailwind classes
2. **Mobile-first responsive:** Default styles for mobile, add `lg:` etc. for larger
3. **shadcn/ui:** Unstyled primitives - layer Tailwind utilities on top
4. **Theme:** CSS variables auto-switch with `.dark` class on `<html>`

## Configuration

- **TypeScript:** Strict mode enabled
- **Prettier:** 80-char lines, double quotes, 2-space indent
- **shadcn/ui style:** "New York" variant
- **Build output:** `dist/public/` (frontend), `dist/index.js` (server)
