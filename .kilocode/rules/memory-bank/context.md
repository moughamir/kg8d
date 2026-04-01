# Active Context: ANAQIO Landing Page

## Current State

**Status**: ✅ Customized and production-ready for ANAQIO

The template has been fully customized for ANAQIO, a boutique digital agency focused on sustainable, high-performance digital transformation.

## Recently Completed

- [x] Full dark theme transformation (zinc/slate palette, cyan-400 accent)
- [x] Hero section with Arch Linux/Hyprland aesthetic
- [x] Philosophy section ("Small Batch" Agency + Green Engineering)
- [x] Technical Stack section (ANAQIO Engine)
- [x] Services section (Legacy Modernization, Full-Stack Ecosystems, CTO-as-a-Service)
- [x] Contact CTA section
- [x] Header with dark theme and monospaced logo
- [x] Footer with knowledge/company/contact links
- [x] JetBrains Mono font for monospaced elements
- [x] Removed old template sections (LogoCloud, HowItWorks, Testimonials, Pricing, FAQ, CTA)

## Sections Implemented

| Section      | File                                       | Status      |
| ------------ | ------------------------------------------ | ----------- |
| Hero         | `src/components/sections/Hero.tsx`         | ✅ Complete |
| Philosophy   | `src/components/sections/Philosophy.tsx`   | ✅ Complete |
| The Stack    | `src/components/sections/TheStack.tsx`     | ✅ Complete |
| Services     | `src/components/sections/Services.tsx`     | ✅ Complete |
| Contact CTA  | `src/components/sections/ContactCTA.tsx`   | ✅ Complete |
| Header       | `src/components/layout/Header.tsx`         | ✅ Complete |
| Footer       | `src/components/layout/Footer.tsx`         | ✅ Complete |

## Design System

### Colors
- Background: `zinc-950` (#09090b)
- Surface: `zinc-900` (#18181b)
- Border: `zinc-800` (#27272a)
- Muted text: `zinc-500` (#71717a)
- Body text: `zinc-400` (#a1a1aa)
- Heading text: `zinc-100` (#f4f4f5)
- Accent: `cyan-400` (#22d3ee)

### Typography
- Sans-serif: Inter (body copy)
- Monospace: JetBrains Mono (technical details, labels, terminal elements)

### Design Patterns
- Terminal-style UI elements (green engineering block, experience log, status indicators)
- Subtle grid background pattern in hero
- Gradient orbs for depth
- Monospaced section headers with `//` prefix
- Arrow indicators for list items

## Key Customization Points

- `src/lib/constants.ts` - All content (site config, navigation, philosophy, stack, services, footer links)
- `src/app/globals.css` - Theme colors via CSS custom properties
- `src/app/layout.tsx` - SEO metadata
