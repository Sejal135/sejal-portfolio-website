# Sejal's Portfolio — CLAUDE.md

## Project
Personal developer portfolio site for Sejal, a software engineer specializing in 
full-stack and AI-native development (Claude API, MCP, Claude Code, voice agents).

## Stack
- Next.js 14 (App Router)
- Tailwind CSS
- TypeScript
- Deploy: Vercel

## Design Direction
- Aesthetic reference: https://blueslate.joinesports.in/
- Dark background (#0A0A0A or similar near-black)
- Clean, minimal, high visual contrast
- Strong typographic hierarchy — large display text, clear section labels
- Subtle section dividers, no heavy borders
- Smooth scroll behavior
- Responsive — mobile first

## Sections (single-page, scroll-based)
1. Hero — name, title, 1-line pitch, CTA buttons (GitHub, LinkedIn, Contact)
2. About — short bio paragraph, what I build, what I care about
3. Skills — grouped: Languages, Frameworks, AI/ML Tools, DevOps
4. Experience — timeline or card layout, roles + key achievements
5. Projects — card grid with title, description, stack tags, GitHub/live links
6. Contact — email + socials, minimal form or mailto link

## Coding standards
- Components in /src/components/
- Use semantic HTML (section, nav, footer, article)
- All sections have id anchors for nav links
- No inline styles — Tailwind only
- Keep components small and focused