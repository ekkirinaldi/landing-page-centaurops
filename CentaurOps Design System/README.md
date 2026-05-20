# CentaurOps Design System

## Company Overview

**CentaurOps** is an AI Agents & Automations Platform that enables organizations to build and integrate AI agents with their data and IoT devices to automate operations. The company targets government, enterprise, defense, and smart-city sectors.

**Website:** https://centaurops.com  
**Contact:** ekki@centaurops.com

### Products

| Product | Description | Audience |
|---|---|---|
| **CentaurOps Platform** | Core AI agent orchestration platform. Connects AI agents to data, IoT, sensors, MQTT, websockets, and communication channels (Slack, WhatsApp, Telegram, Discord). | Government, Enterprise, Smart Cities, Marine |
| **CentaurOps OneBattle** | Intelligent Battle Management System (BMS). Ontology-Customizable Multi-Agent Planning for defense & security command-and-control. | Defense & Military |

### Core Capabilities

- **Knowledge Management** — Centralizing and querying enterprise knowledge bases
- **Automate Reporting** — AI-generated reports saving hours of work
- **Automate Dispatching** — Smart routing of citizen/service requests
- **Generate Insights** — On-demand analytics for stakeholders
- **System Integration** — Middleware for IoT, sensors, MQTT, REST, WebSocket
- **Multi-Channel Access** — Slack, WhatsApp, Telegram, Discord, and more

### Sources Used

- Main website: https://centaurops.com (fetched April 2026)
- OneBattle product page: https://centaurops.com/onebattle.html
- OneBattle UI screenshot: https://centaurops.com/onebattle.png (downloaded)
- Background video: https://centaurops.s3.ap-southeast-2.amazonaws.com/background-new.mov
- No Figma or codebase was provided; design system derived from public website analysis

> ⚠️ Logo and icon assets at `/dist/images/` were not publicly accessible from the sandbox. The OneBattle UI screenshot was downloaded successfully and used as primary visual reference. Ask the user to provide logo files directly.

---

## Content Fundamentals

### Voice & Tone

- **Authoritative and technical** — CentaurOps speaks like a system architect, not a marketer
- **Confident but precise** — No hyperbole; claims are grounded in specifics ("improve response times by 40%")
- **Mission-critical framing** — Language evokes reliability, uptime, and operational excellence
- **Dual register**: The main platform uses clean enterprise B2B copy; OneBattle uses dramatic military/tactical language ("Beyond Autonomous", "human fury and machine precision")

### Copy Patterns

- **Short punchy headlines:** "Beyond Autonomous", "AI Agents & Automations Platform"
- **Explanatory subtitles:** Always follow headlines with a one-sentence clarifier
- **Verb-led feature names:** "Manage Knowledge Effectively", "Automate Reporting", "Generate Insights"
- **Technical labels in ALL_CAPS or SNAKE_CASE** for system states: `COGNITIVE_REASONING_ENGINE // v4.7.1`, `CLASSIFICATION: TOP_SECRET // PROPRIETARY_LOGIC`
- **Double-slash separators** `//` used extensively in UI for status/metadata: `System Status: Operational // Hybrid Intel`
- **Numbered/versioned references:** v4.7.1, Drone-01, BRAND-5
- **Percentages and metrics** used liberally for credibility

### Casing

- **Headlines:** Title Case for main headings, ALL CAPS for system/status labels
- **Navigation:** Title Case
- **Technical identifiers:** ALL_CAPS with underscores
- **Body copy:** Sentence case

### Emoji & Special Characters

- **No emoji** in UI or copy
- **`//`** used as a visual separator in technical contexts
- **`•`** bullet character for lists
- **`+`** expand icon for accordion elements
- **`%`, numbers, decimals** used frequently for metrics

### Examples

> *"Build and integrate AI agents with your data and IoT devices to automate your operations."*  
> *"Bridging human expertise and machine precision for next-generation command & control."*  
> *"Forget to bring data while meeting with stakeholders? Worry not, you can ask CentaurOps to generate insights for you, in seconds."*

---

## Visual Foundations

### Color Palette

**Primary — Cyan/Electric Blue**
- Primary cyan: `#00D4FF` — main accent, interactive elements, active states
- Deep cyan: `#00A8CC` — secondary interactive, hover states
- Dark navy: `#050D1A` — primary background
- Mid navy: `#0A1628` — card/panel backgrounds
- Panel blue: `#0D1F3C` — elevated surfaces

**Semantic**
- Alert / Threat: `#FF4500` (orange-red)
- Warning / Amber: `#FF8C00`
- Success / Active: `#00FF88` (bright green)
- Standby / Muted: `#4A6080`

**Neutrals**
- Text primary: `#E0F4FF` (near-white with blue cast)
- Text secondary: `#7ABBD0`
- Text muted: `#3A5470`
- Border subtle: `rgba(0, 212, 255, 0.15)`
- Border active: `rgba(0, 212, 255, 0.6)`

### Typography

- **Display/Terminal:** Share Tech Mono (Google Fonts) — monospace, used for all UI labels, status readouts, identifiers. Fallback: `'Courier New', monospace`
- **Body/Interface:** Rajdhani (Google Fonts) — condensed sans-serif, used for body text and navigation. Fallback: `'Arial Narrow', sans-serif`
- **Headings:** Orbitron (Google Fonts) — geometric sans, used for main hero headings. Fallback: `'Arial', sans-serif`

### Backgrounds

- **Primary:** Full-bleed dark video background (`.mov` file) with a deep navy color fallback
- **Texture:** Subtle scan-line or grid overlay at low opacity (`rgba(0,212,255,0.03)`)
- **Cards/Panels:** Semi-transparent dark panels with `backdrop-filter: blur(8px)` and a `1px` cyan border

### Spacing & Layout

- **Base unit:** 8px
- **Panel padding:** 16px / 24px
- **Grid:** Tight information-dense layout; data panels side-by-side
- **Border radius:** Very low — `2px` for panels, `4px` for badges; sharp/military aesthetic
- **No rounded cards** — corners are near-square to reinforce the technical HUD feel

### Animation

- **Transitions:** Fast and linear or ease-in-out — 150–200ms; no bounces
- **Blink/pulse** used for active states and alert indicators
- **Scan-line sweep** effects for loading states
- **No playful animations** — all motion is purposeful and minimal

### Hover & Press States

- **Hover:** Increase border opacity + subtle background brightening (`rgba(0,212,255,0.08)`)
- **Active/Press:** Cyan border becomes full opacity; slight inset shadow
- **Focus:** `box-shadow: 0 0 0 2px rgba(0,212,255,0.8)` — glow ring

### Shadows & Glow

- **Panel glow:** `box-shadow: 0 0 20px rgba(0, 212, 255, 0.15), inset 0 0 20px rgba(0,0,0,0.5)`
- **Active element glow:** `box-shadow: 0 0 8px rgba(0, 212, 255, 0.6)`
- **Alert glow:** `box-shadow: 0 0 8px rgba(255, 69, 0, 0.6)`
- No traditional drop shadows — only glow/halo effects on dark backgrounds

### Borders

- All borders: `1px solid` with low-opacity cyan
- Active borders: `1px solid rgba(0, 212, 255, 0.6)`
- Threat/alert borders: `1px solid rgba(255, 69, 0, 0.6)`

### Imagery

- **Color mood:** Cool blue-teal; holographic; overexposed light effects
- **Subjects:** Command centers, maps, drones, tactical overlays, glowing 3D elements
- **Photography:** Real command-center photography (Jakarta, Bandung, Palembang) — dark rooms with screens
- **Illustrations:** None (no hand-drawn illustrations)
- **3D/Holographic:** Rendered holographic objects (OneBattle UI center panel)

### Iconography

See ICONOGRAPHY section below.

---

## Iconography

- **No icon font detected** — the website uses PNG icons for feature sections
- **Style:** Flat, minimal, single-color glowing icons (matches the cyan palette)
- **Format:** PNG with transparent background
- **Feature icons downloaded:** knowledge_management, reporting_icon, dispatch_support, dashboard_analytic, middleware_icon, social_media (in `assets/icons/`)
- **Note:** Feature icons were not accessible from the sandbox (404); recreated as inline SVG in components
- **Substitution:** Using Lucide Icons (CDN) as the general-purpose icon system — matches the clean line-weight and technical aesthetic
- **Logo:** "CENTAUROPS" wordmark + stylized centaur silhouette; cyan on dark background

---

## File Index

```
README.md                        — This file
SKILL.md                         — Agent skill definition
colors_and_type.css              — CSS custom properties for colors, type, spacing
assets/
  onebattle.png                  — OneBattle UI screenshot (reference)
  icons/                         — Feature icon PNGs (from website)
fonts/                           — (empty; using Google Fonts CDN)
preview/
  colors-primary.html            — Primary color swatches
  colors-semantic.html           — Semantic/status color swatches
  type-display.html              — Display & heading type specimens
  type-body.html                 — Body & mono type specimens
  spacing-tokens.html            — Spacing scale tokens
  shadows-borders.html           — Shadow, glow, border system
  buttons.html                   — Button states
  badges-tags.html               — Badges, status indicators, tags
  panels-cards.html              — Panel/card components
  forms-inputs.html              — Input fields
  nav-header.html                — Navigation/header
  status-readouts.html           — HUD status readout components
ui_kits/
  website/
    README.md
    index.html                   — Marketing website UI kit
    Header.jsx
    Hero.jsx
    Features.jsx
    Products.jsx
    Footer.jsx
  onebattle/
    README.md
    index.html                   — OneBattle BMS UI kit
    TopBar.jsx
    AgentLog.jsx
    TacticalMap.jsx
    AssetPanel.jsx
    StatusBar.jsx
```
