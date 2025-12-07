# BulloUP Design Guidelines

## Design Approach
**Selected Approach**: Hybrid (Gaming UI + Financial Application)
- Primary inspiration: Modern gaming interfaces (League of Legends client, Valorant UI) for engagement
- Secondary reference: Premium fintech apps (Robinhood, Revolut) for credibility
- Balance: Game-like excitement with financial platform trustworthiness

## Core Design Principles
1. **Game-First Mentality**: Every interaction should feel rewarding, not educational
2. **Dark Sophistication**: Premium dark UI that reduces eye strain for extended play sessions
3. **Clear Hierarchy**: Financial data must be instantly readable despite gaming aesthetics
4. **Progressive Disclosure**: Complex financial concepts revealed through layered interactions

---

## Typography System

**Font Families** (via Google Fonts):
- **Primary (UI/Gaming)**: "Inter" (weights: 400, 500, 600, 700, 800)
- **Accent (Headers/Titles)**: "Orbitron" (weights: 600, 700, 900) - for gaming/tech feel
- **Data (Numbers/Charts)**: "Roboto Mono" (weights: 400, 500, 700) - for financial figures

**Typography Scale**:
- Hero Titles: `text-5xl md:text-6xl` (Orbitron 700)
- Page Headers: `text-3xl md:text-4xl` (Orbitron 600)
- Section Titles: `text-xl md:text-2xl` (Inter 700)
- Body Text: `text-base md:text-lg` (Inter 400)
- Financial Data: `text-2xl md:text-3xl` (Roboto Mono 700)
- Small Labels: `text-sm` (Inter 500)

---

## Layout & Spacing System

**Tailwind Spacing Primitives**: Use `2, 4, 6, 8, 12, 16, 24` units
- Component padding: `p-4` to `p-8`
- Section gaps: `gap-6` to `gap-12`
- Page margins: `px-4 md:px-8 lg:px-16`
- Container max-width: `max-w-7xl mx-auto`

**Grid System**:
- Dashboard cards: `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6`
- Scenario choices: `grid grid-cols-1 md:grid-cols-3 gap-4`
- Chart layouts: Full width with `aspect-video` ratio

---

## Component Library

### Status Bar (Top Navigation)
- Fixed position with backdrop blur: `sticky top-0 backdrop-blur-xl bg-black/80`
- Height: `h-16 md:h-20`
- Layout: Flex container with logo left, stats center, user profile right
- XP Bar: Full-width progress bar underneath with gradient fill and pulse animation
- Includes: Level badge (circular), XP progress (%), Current assets (animated counter)

### Mode Selection Cards
- Card style: Glassmorphic effect with `bg-white/5 backdrop-blur-md border border-white/10`
- Hover state: Lift effect with `hover:scale-105 hover:border-purple-500/50`
- Padding: `p-6 md:p-8`
- Icon size: `w-16 h-16` with neon glow effect
- Structure: Icon → Title → Short description → CTA button

### Scenario Gameplay Interface
- Full-screen layout with sidebar for context
- Main area: 60% story/visual, 40% interaction panel
- Story panel: `bg-gradient-to-b from-purple-900/20 to-black/40 p-8`
- Choice buttons: Large, prominent with hover glow effects
- Chart integration: Embedded within narrative flow, appears on scroll/trigger

### Financial Charts (Recharts)
- Background: `bg-gray-900/50 backdrop-blur border border-purple-500/20 p-6 rounded-xl`
- Line colors: Neon gradients (green for growth, red for decline, purple for neutral)
- Grid lines: Subtle `stroke-white/10`
- Tooltips: Glassmorphic with financial data formatting
- Interactive: Hover highlights with crosshair

### Buttons
**Primary CTA** (Game actions):
- `bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500`
- Shadow: `shadow-lg shadow-purple-500/50`
- Padding: `px-8 py-4 text-lg font-bold`
- Rounded: `rounded-xl`

**Secondary** (Navigate/Cancel):
- `bg-white/10 border border-white/20 hover:bg-white/20`
- Same sizing as primary

**Disabled State**: `opacity-50 cursor-not-allowed`

### Tooltips (Financial Terms)
- Trigger: Dotted underline on term with question icon
- Style: `bg-gray-900 border border-purple-400 p-4 rounded-lg shadow-2xl`
- Animation: Fade in from bottom with subtle bounce
- Width: `max-w-xs`

### Result Feedback Cards
- Success: `bg-green-500/10 border-l-4 border-green-500`
- Failure: `bg-red-500/10 border-l-4 border-red-500`
- Neutral: `bg-blue-500/10 border-l-4 border-blue-500`
- Include: Result icon, asset change (animated), explanation text, XP gained

---

## Animations (Framer Motion)

**Page Transitions**: Fade + slide from right (`x: 100 → 0`)
**Card Entrance**: Staggered fade-in with scale (`scale: 0.9 → 1`)
**Button Clicks**: Scale pulse + ripple effect
**Asset Changes**: Number counter animation with color flash (green/red)
**Level Up**: Full-screen celebration overlay with confetti particles
**Chart Reveals**: Draw-in animation for line charts (left to right)

**Performance**: Keep animations under 300ms, use `transform` and `opacity` only

---

## Images

**Dashboard Mode Icons**: Custom illustrated icons for each game mode (History: vintage clock, Value: magnifying glass over chart, Trading: candlestick, Training: graduation cap). Style: Neon outlined, 2D flat with subtle glow.

**Scenario Backgrounds**: Historical imagery for 1920s scenario - sepia-toned Wall Street photos, period stock tickers, old newspaper clippings. Applied with dark overlay (`bg-black/60`) for text readability.

**No large hero image**: This is an application dashboard, not a marketing page. Visual focus on functional UI elements and data visualization.

---

## Accessibility
- Minimum contrast ratio: 7:1 for all text on dark backgrounds
- Focus indicators: `ring-2 ring-purple-400 ring-offset-2 ring-offset-black`
- Large touch targets: Minimum `44x44px` for all interactive elements
- Keyboard navigation: Full support with visible focus states
- Screen reader labels for all charts and data visualizations