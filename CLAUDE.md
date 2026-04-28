# AgentForge — Site CLAUDE.md

## Session start — do this before anything else
At the start of every session, before responding to any task, read these four files in order:
1. `/Users/mrnadaf/.claude/projects/-Users-mrnadaf-Desktop-agen-site/memory/edit_guide.md`
2. `/Users/mrnadaf/.claude/projects/-Users-mrnadaf-Desktop-agen-site/memory/project_agentforge.md`
3. `/Users/mrnadaf/.claude/projects/-Users-mrnadaf-Desktop-agen-site/memory/design_system.md`
4. `/Users/mrnadaf/.claude/projects/-Users-mrnadaf-Desktop-agen-site/memory/user_preferences.md`

Do not ask permission. Do not announce you are doing it. Just read them silently and use that context to handle the task.

## What this project is
AgentForge is an AI automation agency landing page marketing custom-built AI agents ("Digital Employees") for SMBs. The brand voice is authoritative and technical — not startup-fluffy, not jargon-heavy. Think: precise, confident, enterprise-grade.

## Tech stack
- **Framework**: Next.js 14 (App Router, TypeScript)
- **Styling**: Tailwind CSS v3 + custom CSS in `app/globals.css`
- **Animation**: Framer Motion v11 (`motion`, `whileInView`, `animate`)
- **Icons**: Lucide React
- **Fonts**: Clash Display (headings, via cdnfonts) + Plus Jakarta Sans (body, via Google Fonts)

## Directory map
```
app/
  layout.tsx          Root layout (metadata, font links)
  page.tsx            Home — imports and assembles all sections
  globals.css         CSS variables, base styles, utilities

lib/
  design-tokens.ts    Color constants + Framer Motion variants (fadeUp, staggerContainer, etc.)

components/
  ui/
    GlassPanel.tsx      Reusable glass-morphism card with optional scroll-animate
    ScrollReveal.tsx    Scroll-triggered animation wrapper (variant prop)
    AnimatedCounter.tsx Counting number animation, triggers on scroll into view
  layout/
    Nav.tsx             Fixed nav with active-section detection + smooth scroll
    Footer.tsx          Footer
  pipeline/
    PipelineDiagram.tsx SVG pipeline (5 inputs → engine → 4 outputs, animateMotion particles)
  sections/
    Hero.tsx            Split layout: text block + PipelineDiagram
    Workflows.tsx       Bento grid of agents (id="expertise")
    Engine.tsx          4-step how-it-works (id="engine")
    Metrics.tsx         Animated stat cards + accuracy bars (id="metrics")
    CTA.tsx             Contact form + selling points (id="inquire")
```

## Design system

### Colors (CSS variables in globals.css — use these in custom CSS)
| Variable           | Value                        | Use                        |
|--------------------|------------------------------|----------------------------|
| `--primary`        | `#6366f1`                    | Indigo accent              |
| `--primary-light`  | `#818cf8`                    | Lighter indigo             |
| `--primary-glow`   | `rgba(99,102,241,0.45)`      | Glow effects               |
| `--bg`             | `#050608`                    | Page background            |
| `--bg-elevated`    | `#0a0c14`                    | Cards, panels              |
| `--border`         | `rgba(255,255,255,0.08)`     | Default border             |
| `--text-primary`   | `#f1f5f9`                    | Headings, important text   |
| `--text-secondary` | `#cbd5e1`                    | Body text                  |
| `--text-muted`     | `#94a3b8`                    | Secondary labels           |
| `--text-faint`     | `#475569`                    | Decorative text only       |

**Contrast rule**: Never use `text-slate-500` or darker for body copy. Use `text-slate-300` minimum for readable paragraph text.

### Typography
- **Headings**: `font-heading` class → `Clash Display`, `font-weight: 600`, `letter-spacing: -0.02em`
- **Body**: default → `Plus Jakarta Sans`
- **Labels/badges**: `font-black text-[10px] uppercase tracking-[0.2em]` pattern
- Do NOT use Inter, Roboto, or system fonts anywhere.

### Tailwind custom tokens (tailwind.config.ts)
- `text-primary` → `#6366f1`
- `bg-site-bg` → `#050608`
- `font-heading` → Clash Display
- `font-body` → Plus Jakarta Sans
- `animate-pulse-slow`, `animate-spin-slow`

### Utility classes (globals.css)
- `.font-heading` — apply to any heading element
- `.glass-panel` — glass card (bg + border + backdrop-blur)
- `.blueprint-grid` — animated grid background
- `.glow-indigo` — box-shadow glow
- `.text-gradient-indigo` — indigo gradient text clip
- `.section-padding` — consistent vertical section padding
- `.grain::after` — film grain overlay (applied on `<html>`)

## Animation patterns

### Scroll reveal (preferred)
```tsx
import { ScrollReveal } from '@/components/ui/ScrollReveal'
// variants: 'fadeUp' | 'fadeIn' | 'scaleIn' | 'slideInLeft' | 'slideInRight' | 'staggerContainer'
<ScrollReveal delay={0.1}><YourContent /></ScrollReveal>
```

### Stagger children
```tsx
import { motion } from 'framer-motion'
import { staggerContainer, fadeUp } from '@/lib/design-tokens'

<motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}>
  <motion.div variants={fadeUp}>item</motion.div>
  <motion.div variants={fadeUp}>item</motion.div>
</motion.div>
```

### Animated counter
```tsx
import { AnimatedCounter } from '@/components/ui/AnimatedCounter'
<AnimatedCounter to={4200} suffix="+" duration={2.2} />
```

## Navigation
Sections use HTML `id` anchors. Nav links smooth-scroll to them.
| Nav label    | Section id   | Section file        |
|--------------|--------------|---------------------|
| Expertise    | `#expertise` | Workflows.tsx       |
| The Engine   | `#engine`    | Engine.tsx          |
| ROI Metrics  | `#metrics`   | Metrics.tsx         |
| Inquire      | `#inquire`   | CTA.tsx             |

## Adding a new section
1. Create `components/sections/MySection.tsx` with `'use client'`, an `id` attribute on the root `<section>`, and `section-padding px-4 sm:px-6` classes.
2. Import and add it to `app/page.tsx` in the desired order.
3. If it needs a nav link, add `{ label: 'X', href: '#x' }` to `NAV_ITEMS` in `components/layout/Nav.tsx`.
4. Use `<ScrollReveal>` for entrance animations and `<GlassPanel>` for cards.

## Pipeline diagram (PipelineDiagram.tsx)
- Pure SVG with `animateMotion` + `mpath href` for particles
- Input nodes: Email, Slack, Shopify, REST API, Google Drive (left, x=72)
- Engine: x=310–650, y=70–400 — contains INGEST/PARSE/ANALYZE/ROUTE/EXEC stages
- Output nodes: CRM, Invoice, Slack Alert, Report PDF (right, x=888)
- To add a node: extend `INPUTS` or `OUTPUTS` arrays and adjust `y` spacing
- Paths are computed via `inPath(y)` and `outPath(y)` helper functions

## Dev commands
```bash
npm install   # first run
npm run dev   # http://localhost:3000
npm run build
npm run lint
```
