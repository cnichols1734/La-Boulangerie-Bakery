# Professional Web Design System
## For Local & Service Businesses — AI Prompt v2.0

> You are building a site that looks like a talented human designer spent a week on it, not an AI that generated it in 60 seconds. The difference is restraint, layout variation, and typographic confidence. Every decision must look intentional.

---

## THE THREE LAWS

Before anything else:

1. **Every section must have a different layout.** The single biggest tell of AI-generated sites is every section looking identical — centered header, then a uniform grid. Break this on every page.
2. **Typography is the design.** Size contrast, weight, and tight tracking do more than any graphic element or decorative component ever could.
3. **One accent color. Everything else is neutrals.** Restraint is what separates a $5,000 design from a $500 template.

---

## HERO DESIGN — THE SINGLE DOMINANT ELEMENT

The hero is not "centered text over an image with two buttons." That is the AI default. Reject it.

### The Central Technique: Find The One Thing

Every business has a single most powerful fact. Make that the hero. Make it so large it nearly fills the frame. It becomes the visual anchor everything else hangs from.

| Business Type | The One Thing | How to Show It |
|---|---|---|
| Barbershop since 1974 | The year | `1974` at 180-200px |
| Construction, 38 years | The tenure | `38` or `38 Years` at full scale |
| Restaurant, 1 Michelin star | The name itself | Restaurant name at 140-180px |
| Gym, 1,200 members | The community | `1,200` or the gym name at scale |
| Salon, owner-operated | The identity | Owner's name or studio name at full scale |
| Law firm, single specialty | The specialty | One word: `RESULTS` or `DEFENSE` |
| HVAC, emergency service | The promise | `24/7` at max scale |
| Auto shop, specialist | The specialty | `DIESEL` or `EUROPEAN` at full scale |

### Hero Layout Rules

- **Left-align everything.** Centered heroes are generic. Left-aligned is editorial, confident, human.
- **Eyebrow text:** Tiny (11-13px), faded (40% opacity), uppercase, wide letter-spacing. Never bold, never prominent. It provides context — the dominant element provides impact.
- **The dominant element:** Display font, `clamp(96px, 20vw, 200px)`, line-height `0.83-0.88`.
- **Subtitle:** Max 2 lines, max-width 460px, `rgba(white, 0.6)`, 16-19px, light weight (300-400).
- **CTAs:** Left-aligned row of 1-2 buttons. Never centered.
- **Stats:** Bottom-left of the hero, horizontal with 1px rule separators between. NOT cards, NOT boxes, NOT circles.
- **Image:** Always use a real photograph. `object-fit: cover`, positioned to favor the most interesting part of the image.

### Hero Overlay — The Dual-Axis Technique

Do not use a simple top-to-bottom or bottom-to-top gradient. Use two stacked gradients: one that darkens the LEFT side (where the text lives) and one that darkens the BOTTOM independently.

```css
.hero-overlay {
    position: absolute;
    inset: 0;
    background:
        linear-gradient(to right, rgba(17,17,24,0.90) 0%, rgba(17,17,24,0.50) 55%, rgba(17,17,24,0.12) 100%),
        linear-gradient(to top,   rgba(17,17,24,0.75) 0%, transparent 38%);
}
```

This makes the text readable while showing the image dramatically on the right. It looks like a magazine layout, not a web template.

### Hero Structure (HTML Pattern)

```html
<section class="hero">
    <div class="hero-bg">
        <img src="..." class="hero-img" fetchpriority="high">
        <div class="hero-overlay"></div>
    </div>
    <div class="hero-content">           <!-- max-width container, left-padded -->
        <div class="hero-text">
            <p class="hero-eyebrow">Baytown's Original Barber Shop</p>
            <h1 class="hero-year">1974</h1>   <!-- or whatever the dominant element is -->
            <p class="hero-sub">Five generations of Baytown families...</p>
            <div class="hero-actions">
                <a href="tel:+1..." class="btn-primary">Call (281) 427-1187</a>
                <a href="#location" class="btn-ghost">Get Directions</a>
            </div>
        </div>
        <div class="hero-stats">
            <div class="hero-stat">
                <span class="stat-n">50+</span>
                <span class="stat-l">Years in Business</span>
            </div>
            <div class="stat-rule"></div>   <!-- 1px vertical rule -->
            <div class="hero-stat">...</div>
        </div>
    </div>
</section>
```

```css
.hero {
    position: relative;
    min-height: 100dvh;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;  /* anchor content to bottom */
}
.hero-content {
    position: relative;
    z-index: 1;
    /* padding-top accounts for fixed header height + breathing room */
    padding: calc(62px + 40px) clamp(20px, 5vw, 60px) clamp(52px, 8vh, 88px);
}
```

---

## THE LAYOUT CATALOG

Every section on the page must use a different layout from this list. Never repeat the same pattern twice.

---

### Layout 1 — Full-Viewport Editorial Hero
Full `100dvh`. Content bottom-anchored (`justify-content: flex-end`). Left-aligned. One massive typographic element.
**Use for:** Hero. Only the hero.

---

### Layout 2 — Full-Width Contrast Strip
No container. Solid accent or dark background. One line of text, full width, centered or left. Used between sections to break rhythm and create a visual pause.

```css
.strip { background: var(--accent); padding: 15px 20px; }
.strip-inner {
    display: flex; align-items: center; justify-content: center;
    gap: 14px; flex-wrap: wrap;
    font-size: clamp(13px, 2.5vw, 16px); font-weight: 500;
    color: rgba(255,255,255,0.88);
}
```

**Use for:** Walk-in notices, "Free Estimates Available", "Now Accepting New Patients", "Serving [City] Since [Year]".

---

### Layout 3 — Numbered Editorial List (Services)
The gold standard for a services section. Three-column CSS grid: `[01] [Service Name] [Description]`. 1px border separators between rows. No cards. No shadows. The number is typographic decoration in a faded display font.

```css
.svc-row {
    display: grid;
    grid-template-columns: 48px 1fr 1.4fr;
    align-items: center;
    padding: 28px 0;
    border-top: 1px solid var(--border);
}
/* Mobile: 2-col, number + stacked name/desc */
/* Tablet+: 3-col with description in its own column */
```

**Use for:** Services, menu categories, programs, practice areas. Any list of offerings.

---

### Layout 4 — Full-Bleed Asymmetric Split
No `.container`. The section itself is a CSS grid at 55/45 or 60/40. One side: image edge-to-edge with `object-fit: cover`. Other side: text with generous internal padding. Neither side has max-width container applied — the padding IS the container for the text.

```css
.about-wrap {
    display: grid;
    grid-template-columns: 55fr 45fr;
    min-height: 600px;
}
.about-text-col {
    padding: clamp(52px, 8vw, 96px) clamp(24px, 6vw, 88px);
    /* No max-width — the column width is the constraint */
}
```

**Use for:** About/story section. Chef spotlight. Owner bio. Featured product or project.

---

### Layout 5 — Dark Editorial Rows (Team / Staff)
On a dark background. 2-column: large display-font name on the left, bio text on the right. 1px subtle separator between rows (rgba white at 9%). **No avatar circles. No cards. No initials boxes.** Just typography.

```css
.person-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    align-items: center;
    gap: 60px;
    padding: 44px 0;
    border-top: 1px solid rgba(255,255,255,0.09);
}
.person-name {
    font-family: var(--font-disp);
    font-size: clamp(38px, 7vw, 64px);
    line-height: 0.92;
    color: var(--white);
}
.person-tag {
    font-size: 11px; text-transform: uppercase;
    letter-spacing: 0.14em; color: var(--gold);
}
.person-bio { color: rgba(255,255,255,0.48); font-weight: 300; }
```

**Use for:** Staff, barbers, stylists, trainers, attorneys, doctors. Any team section without professional photos.

---

### Layout 6 — Featured Quote + Secondary Grid (Reviews)
Never show all testimonials as equal-sized cards. One large featured blockquote dominates the top — left border accent, display font, 30-40px. Below it: 2-4 column grid of smaller quotes separated ONLY by 1px borders. No card backgrounds, no card shadows.

```css
.featured-review blockquote {
    font-family: var(--font-disp);
    font-size: clamp(22px, 4vw, 40px);
    line-height: 1.2;
    color: var(--dark);
    padding-left: 24px;
    border-left: 4px solid var(--accent);
}
.reviews-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr); /* 4-col on desktop */
    border: 1px solid var(--border);
}
.review-card {
    padding: 28px 24px;
    border-right: 1px solid var(--border);
}
```

**Use for:** Customer reviews, testimonials. Always.

---

### Layout 7 — Full-Bleed 50/50 Map/Info Split
Page-level grid: `1fr 1fr`. No container. Location info (address, phone, hours) on the left with internal padding. Google Maps iframe on the right, completely edge-to-edge, no border, no border-radius.

```css
.location { display: grid; grid-template-columns: 1fr 1fr; min-height: 540px; }
.location-map iframe { width: 100%; height: 100%; display: block; border: 0; }
```

**Use for:** Location section. Always. Never a centered location section with an embedded map below text.

---

### Layout 8 — Typographic Price/Menu List
Full-width list organized by category. Category heading in display font (large, left-aligned). Items: name left + price right, separated by flexible space. 1px borders between categories. Lighter (dashed or subtle) borders between items within a category.

```html
<div class="menu-cat">
    <h3 class="menu-cat-title">Haircuts</h3>
    <div class="menu-item">
        <span class="item-name">Men's Cut</span>
        <span class="item-price">$28</span>
    </div>
</div>
```

```css
.menu-item { display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid var(--border); }
```

**Use for:** Restaurants (food menu), salons (service menu), barbershops (price list), gyms (membership tiers).

---

### Layout 9 — Asymmetric Image Grid (Portfolio / Projects)
NOT equal-size squares. Use `grid-template-areas` for desktop: one large image spanning 2 rows, smaller images beside it. Dark overlay on hover shows project name/year. On mobile: single column.

```css
.project-grid {
    display: grid;
    grid-template-areas:
        "big sm1"
        "big sm2";
    grid-template-columns: 3fr 2fr;
    gap: 4px;
}
```

**Use for:** Construction projects, salon work gallery, auto detailing before/after, restaurant dishes.

---

### Layout 10 — Stats Bar
Full-width dark or off-white section. 3-5 large statistics in a horizontal row, separated by 1px vertical rules. Each stat: large display number + small uppercase label below. No card boxes, no backgrounds on individual stats.

```css
.stats-bar { display: flex; align-items: center; gap: 0; }
.stat-item { flex: 1; text-align: center; padding: 48px 20px; border-right: 1px solid rgba(255,255,255,0.12); }
.stat-item:last-child { border-right: none; }
.stat-number { font-family: var(--font-disp); font-size: clamp(52px, 8vw, 80px); }
```

**Use for:** Trust signals. Any business with impressive numbers: years, clients, projects, members.

---

### Layout 11 — Centered Dark CTA Block
Dark background. Single large headline. One brief sentence. One button. That's it. No icons, no bullets, no extra text. This is the final conversion moment — give it room to breathe.

**Use for:** The pre-footer CTA section on every page.

---

## TYPOGRAPHY SYSTEM

### Font Pairing Strategy

Always pair ONE display/heading font with ONE neutral body font. Never three fonts. Never two display fonts.

**The role of the display font:** It carries personality, weight, and industry identity.
**The role of the body font:** It disappears. It should be the most readable thing possible. It gets out of the way.

### Size Scale — Always Use `clamp()`

```css
:root {
    --text-hero:     clamp(96px, 20vw, 200px);   /* Single dominant hero element */
    --text-section:  clamp(52px, 9vw, 88px);      /* Section titles */
    --text-heading:  clamp(36px, 6vw, 60px);      /* Subsection headings */
    --text-item:     clamp(28px, 5vw, 46px);      /* Service names, list headings */
    --text-body:     clamp(15px, 1.8vw, 17px);    /* Body paragraphs */
    --text-small:    clamp(12px, 1.4vw, 14px);    /* Captions, citations */
    --text-eyebrow:  clamp(10px, 1.2vw, 12px);    /* Section labels — use rarely */
}
```

### Letter Spacing Rules

| Context | Value | Notes |
|---|---|---|
| Hero / H1 display | `-2px` or `-0.02em` | Tight. Always. |
| H2 section titles | `-1px` or `-0.01em` | Slightly tight |
| Body text | `0` | Normal. Never touch it. |
| Nav links | `0.04em` | Slightly airy |
| Eyebrow/labels | `0.12-0.16em` | Only appropriate at very small sizes |
| Logo sub-text | `2-3px` | Display font, all caps, secondary |

**The rule:** The larger the text, the TIGHTER the tracking. Loose letter-spacing on large headings is the fastest way to look amateur.

### Line Height Rules

| Context | Value |
|---|---|
| Display/hero headings | `0.83 - 0.92` |
| Section headings | `0.93 - 1.0` |
| Pullquotes | `1.2 - 1.35` |
| Body paragraphs | `1.65 - 1.78` |
| Navigation / small text | `1.0 - 1.3` |

### Section Title Pattern — The Most Abused Element

Do NOT put an uppercase label ("OUR SERVICES") above every section heading. This pattern appears on every AI-generated site. Instead:

- **Some sections:** Just the H2, left-aligned, no label above it. Let the content that follows give it context.
- **Some sections:** The numbered list itself IS the hierarchy — no heading needed beyond "Services"
- **One section, maybe two:** A brief label is acceptable if used intentionally
- **Maximum:** Two sections per page with the label/heading combination

---

## COLOR DISCIPLINE

### The Five-Color System

```
1. --dark       Near-black (never pure #000). Warm or cool tint.
2. --white      #ffffff. Dominant on light sections.
3. --off-white  A warm or cool tinted off-white for alternate sections.
4. --mid-gray   Secondary text, captions, faded labels (~#737373).
5. --accent     ONE color only. CTAs, key links, one pullquote accent.
```

Optional: `--gold` for star ratings. Use extremely sparingly.

### Accent Color — Where It Goes

**✅ Allowed:**
- Primary CTA button (fill)
- Phone number in the header
- The left border on the single featured blockquote
- The contrast strip / walk-in banner background
- Hover state on key text links

**❌ Never:**
- Section backgrounds (outside the strip)
- Card borders
- Section heading text colors
- Decorative line elements
- Icon colors
- More than one of the above uses simultaneously

### Section Background Rotation

Adjacent sections must never share a background color. A reliable rotation:

```
[Dark] Hero
[Accent] Contrast Strip
[Off-white] Services
[White] About (split layout — the image half carries the weight)
[Dark] Team / Barbers
[Off-white] Reviews
[White] Location (split layout)
[Dark] CTA
[Charcoal] Footer
```

### Accent Colors by Industry Tone

**Heritage/Craft:** Burgundy `#722f37` · Forest green `#2d5a27` · Navy `#2c4a6e`
**Restaurants:** Terracotta `#b5621e` · Olive `#5c6b2f` · Coffee `#6b4226`
**Construction:** Orange `#e07b24` · Contractor blue `#1f4e8c`
**Auto:** Automotive red `#c0392b` · Electric blue `#1e88e5` · Burnt orange `#e85d2f`
**Beauty/Salon:** Warm taupe `#9e7b5e` · Mocha `#7c6d5e` · Muted blush `#c4968a`
**Fitness:** Power red `#d93f0b` · Deep gold `#d4900a`
**Professional:** Deep blue `#1d4ed8` · Professional violet `#7c3aed` · Amber `#b45309`
**Medical:** Teal `#0e7490` · Medical blue `#1d4ed8`
**Home Services:** Deep blue `#1d4ed8` · Green `#059669` · Amber `#d97706`

---

## INDUSTRY STYLE PRESETS

Each preset defines: palette, font pairing, hero approach, and recommended layout sequence.

---

### Preset 1 — Heritage Trades
*Barbershops, tailors, cobblers, locksmiths, jewelers*

**The feeling:** Earned authority. The age is the brand. The restraint of the design reflects the restraint of the craft. Nothing needs to shout.

**Palette:**
```css
--dark:      #111118;
--off-white: #f4f2ee;
--mid-gray:  #757575;
--border:    #dedad4;
--accent:    #722f37;  /* or forest green or navy — match the trade */
--gold:      #b8962e;  /* for star ratings only */
```

**Fonts:** `Bebas Neue` (display) + `DM Sans` (body, 300-500)

**Hero:** Year of establishment as the dominant element. "1974" at 180-200px. Eyebrow: "[City]'s Original [Trade] Shop". Stats: Years · Reviews · Rating.

**Section sequence:**
1. Hero (Layout 1) — year dominant
2. Contrast strip (Layout 2) — walk-in notice, no-appointment-needed
3. Services (Layout 3) — numbered editorial list
4. About (Layout 4) — full-bleed split, image left
5. Team (Layout 5) — dark editorial rows, no avatar circles
6. Reviews (Layout 6) — featured + 4-up grid
7. Location (Layout 7) — 50/50 map split
8. CTA (Layout 11)

**Copy tone:** Plain-spoken. Direct. No hype. "We've been cutting hair since 1974" not "Experience the pinnacle of grooming excellence."

---

### Preset 2 — Full-Service Restaurant / Fine Dining
*Chef-driven, farm-to-table, wine bars, upscale casual*

**The feeling:** Warm, confident, appetizing. Photography does the heavy lifting. The design frames the food, not the other way around.

**Palette:**
```css
--dark:      #1a1208;  /* very warm near-black */
--off-white: #faf7f2;
--mid-gray:  #7a7068;
--border:    #e6e0d6;
--accent:    #b5621e;  /* terracotta — or olive, or coffee */
```

**Fonts:** `Cormorant Garamond` 700 (headings) + `DM Sans` (body). Or: `Playfair Display` + `Inter`.

**Hero:** Full-viewport interior or signature dish photo. Restaurant name in large Cormorant italic. Subtext: cuisine description. CTAs: "View Menu" + "Reservations."

**Section sequence:**
1. Hero (Layout 1) — restaurant name dominant
2. About / Chef (Layout 4) — chef photo full-bleed, story right
3. Menu (Layout 8) — typographic menu list by category, WITH prices
4. Specials/Stats (Layout 10) — dark stats bar: awards, years, covers/night
5. Reviews (Layout 6) — featured + grid
6. Location (Layout 7) — map split
7. CTA (Layout 11)

**Critical notes:** Build the menu in HTML — never a PDF link. Dark sections (full dark backgrounds) look especially good for restaurants. Photography quality is everything; don't implement if the photos are bad. No clip-art food icons, no plate-spinning animations, no fork-and-knife decorative elements.

---

### Preset 3 — Fast Casual / Food Truck / Counter Service
*High-energy, personality-driven, local favorite*

**The feeling:** Bold, energetic, unapologetically direct. The personality comes through the typography weight, not the color palette.

**Palette:**
```css
--dark:      #111111;
--off-white: #f5f5f0;
--mid-gray:  #666666;
--border:    #d8d8d0;
--accent:    #e63228;  /* or orange #f47c20 or bright green #1a7f3c */
```

**Fonts:** `Outfit` (900 weight) or `Space Grotesk` (700) + `Inter` body.

**Hero:** Restaurant name or core tagline at maximum size. High-contrast white on dark. CTA: "Order" or address + "Find Us." More compressed than fine dining — this is fast-paced.

**Notes:** Vertical spacing can be tighter (60-80px between sections vs 80-120px). More personality in copy. One accent-background section is acceptable here — the energy level is higher.

---

### Preset 4 — General Contractor / Construction / Renovation

**The feeling:** Solid, trustworthy, capable. The design should feel like a handshake — firm, direct, no fluff.

**Palette:**
```css
--dark:      #1a1a1a;
--off-white: #f2f0ed;
--mid-gray:  #717171;
--border:    #d8d4ce;
--accent:    #e07b24;  /* construction orange — or contractor blue #1f4e8c */
```

**Fonts:** `Barlow Condensed` (700) or `Anton` + `Inter`.

**Hero:** Project photo (exterior, renovation, commercial build). Headline: number of years as dominant element, or company name. "38 Years. Built Right." is better than any tagline.

**Section sequence:**
1. Hero — years-in-business dominant
2. Stats bar (Layout 10) — "250+ Projects · 38 Years · Licensed & Insured · [State] Contractor #XXXXX"
3. Services (Layout 3) — numbered list of service types
4. Projects (Layout 9) — asymmetric photo grid with project overlays
5. About (Layout 4) — owner story, full-bleed split
6. Reviews (Layout 6)
7. Location (Layout 7) — or service area map
8. CTA — "Get a Free Estimate"

**Critical notes:** License number visible. Insurance mentioned. "Free Estimate" is a major conversion driver if offered — it belongs in the hero and CTA. Trust signals matter enormously in this category.

---

### Preset 5 — Auto Shop / Detailing / Mechanic

**The feeling:** Precise, technical, serious. Dark palette dominates. Customers want to feel their car is in expert hands.

**Palette:**
```css
--dark:      #0f0f0f;  /* can go darker in auto — near pure black */
--off-white: #f3f3f1;
--mid-gray:  #6a6a6a;
--border:    #2a2a2a;  /* dark borders for dark sections */
--accent:    #e85d2f;  /* burnt orange — or electric blue, automotive red */
```

**Fonts:** `Rajdhani` (600) or `Bebas Neue` + `DM Sans`.

**Hero:** Dark atmospheric shop photo or dramatic car photography. Company name large. Specialty prominent: "European Import Specialists" or "Full-Service Auto & Detailing." Phone number is the hero CTA.

**Section sequence:**
1. Hero — company name or specialty dominant
2. Services (Layout 3) — numbered list, include pricing where flat-rate
3. Stats bar (Layout 10) — dark: cars serviced, years, certifications
4. Work gallery (Layout 9) — before/after or shop photography
5. About (Layout 4)
6. Reviews (Layout 6)
7. Location (Layout 7)
8. CTA — "Schedule Service" → phone link

**Critical notes:** Phone number must be in header, hero, and final CTA. Auto customers call, they don't fill out forms. If specialty (Euro, diesel, fleet, etc.) — lead with it.

---

### Preset 6 — Women's Salon / Hair Studio / Beauty Spa

**The feeling:** Refined, elevated, editorial. Not pink and flowers — sophisticated and confident. The client being targeted is a professional adult with money. Design like a luxury magazine, not a birthday invitation.

**Palette:**
```css
--dark:      #1c1917;  /* warm near-black */
--white:     #ffffff;
--off-white: #faf8f5;  /* barely-there cream */
--mid-gray:  #78716c;
--border:    #e7e0d8;
--accent:    #9e7b5e;  /* warm taupe — or mocha #7c6d5e, or champagne bronze */
/* Avoid: bright pinks, purples, neon anything */
```

**Fonts:** `Cormorant Garamond` (700-800) or `DM Serif Display` + `DM Sans`. The editorial serif is essential for this category — it signals sophistication without trying.

**Hero:** Clean, light-filled studio interior OR a sharp, well-composed portrait. Salon name in elegant Cormorant at large scale. No fake "luxury" copy. CTAs: book appointment (phone or booking link).

**Section sequence:**
1. Hero — salon name or studio name as the typographic anchor
2. About / Founder (Layout 4) — owner/lead stylist portrait full-bleed
3. Services / Price Menu (Layout 8) — organized by category with prices
4. Gallery (Layout 9) — 4-6 work photos, asymmetric grid
5. Team (Layout 5 — if multiple stylists) — editorial rows, no avatar circles
6. Reviews (Layout 6)
7. Location (Layout 7)
8. Booking CTA (Layout 11)

**Critical notes:** No stock photos of women smiling with scissors. Real work photography only. Do not use pastel backgrounds. Do not use "glam" or "chic" in copy if you can avoid it. The restraint of the design communicates luxury better than any gold gradient.

---

### Preset 7 — Fitness / Gym / Personal Training

**The feeling:** High-contrast, driven, direct. Should feel like it has a pulse without being gimmicky.

**Palette:**
```css
--dark:      #0d0d0d;
--off-white: #f4f4f4;
--mid-gray:  #6b6b6b;
--border:    #e0e0e0;
--accent:    #d93f0b;  /* power red — or deep gold, electric blue */
```

**Fonts:** `Barlow Condensed` (800-900) or `Bebas Neue` + `Inter`.

**Hero:** Real members or athletes, never stock fitness models. Company name or most powerful stat as the dominant element. "1,200 MEMBERS" or "RESULTS" or the gym name at full scale.

**Section sequence:**
1. Hero — number or brand name dominant
2. Stats bar (Layout 10) — members, coaches, years, locations
3. Programs/Services (Layout 3) — numbered list
4. Team (Layout 5) — trainer roster with specialty
5. About / Philosophy (Layout 4) — gym floor photography full-bleed
6. Reviews / Transformations (Layout 6) — testimonials with real specificity
7. Pricing (Layout 8) — clean price list, no complicated comparison tables
8. Location (Layout 7)
9. CTA — "Start Today" → phone or booking

**Critical notes:** Avoid lightning bolts, protein shakers, and muscle silhouettes as decoration. The design confidence IS the brand signal. Real member photography only.

---

### Preset 8 — Professional Services (Law, Accounting, Financial Planning)

**The feeling:** Authority, calm confidence, institutional trust. Conservative without being boring. The design stays out of the way of the credentials.

**Palette:**
```css
--dark:      #15202b;  /* cool deep navy */
--off-white: #f5f6f7;
--mid-gray:  #5c6774;
--border:    #dce2e8;
--accent:    #1d4ed8;  /* deep blue — or professional violet, deep amber */
```

**Fonts:** `Libre Baskerville` or `Lora` (headings — serif communicates authority) + `Inter`. Or: high-weight `Outfit` (700) + `Inter` for a more modern firm.

**Hero:** Office or professional environment photo. Firm name large. Practice areas as brief subtitle. CTA: "Schedule a Consultation" → phone link.

**Section sequence:**
1. Hero — firm name or single practice area dominant
2. Credentials strip (Layout 2) — "AV Rated · 30 Years · [Bar Association] · [State] Licensed"
3. Practice Areas (Layout 3) — numbered editorial list
4. About / Attorney Profiles (Layout 4 or Layout 5)
5. Stats bar (Layout 10) — cases, years, settlements (if permissible)
6. Reviews (Layout 6)
7. Location (Layout 7)
8. CTA — "Call for a Free Consultation"

**Critical notes:** Attorney advertising rules vary by state — omit words like "best," "guaranteed," or "top." The design should feel calm and decisive. Nothing flashy or urgent.

---

### Preset 9 — Medical / Dental / Healthcare

**The feeling:** Clean, precise, reassuring. Patients are often anxious. The design should feel competent and warm simultaneously.

**Palette:**
```css
--dark:      #1e2836;  /* cool dark navy */
--white:     #ffffff;  /* dominant — many white sections */
--off-white: #f0f4f8;
--mid-gray:  #6b7280;
--border:    #e5eaf0;
--accent:    #0e7490;  /* deep teal — or slate blue, teal-green */
```

**Fonts:** `Outfit` (600) + `DM Sans`. Clean, modern, approachable. No serif here — serif reads as old in healthcare.

**Hero:** Light and bright — warm office/patient photo with a very light overlay. OR clean white hero with the practice name large in dark type (reversed from the usual dark-hero pattern). Headline: practice name or doctor name. Subheadline: specialty. CTA: "Request an Appointment."

**Section sequence:**
1. Hero — practice name or "Dr. [Name]" dominant
2. Accepting patients / insurance strip (Layout 2) — this is critical conversion info
3. Services (Layout 3) — clean numbered list
4. About / Doctor profile (Layout 4)
5. Stats / Credentials (Layout 10) — years, patients, board certifications
6. Reviews (Layout 6)
7. Location (Layout 7) — hours are especially important here
8. CTA — appointment booking

**Critical notes:** HIPAA compliance in any form. Accessibility (color contrast, font sizes). Insurance accepted should be prominent. New patient information easy to find.

---

### Preset 10 — Home Services (Plumbing, HVAC, Electrical, Landscaping, Pest Control)

**The feeling:** Dependable, local, clear. The customer has a problem right now. Remove every friction between them and calling you.

**Palette:**
```css
--dark:      #1a1f2e;
--off-white: #f3f4f6;
--mid-gray:  #6b7280;
--border:    #e5e7eb;
--accent:    #1d4ed8;  /* plumbing/HVAC/electrical — or green for landscaping, amber for pest */
```

**Fonts:** `Outfit` (700) or `Barlow Condensed` + `Inter`. Readable and bold.

**Hero:** Team or equipment photo. The most important element: phone number as the hero CTA. "24/7 Emergency Service" if applicable — make it unmissable. Dominant element: "24/7" or company name. CTA: the phone number as the primary button.

**Section sequence:**
1. Hero — "24/7" or years-in-business dominant, phone number as CTA
2. Services (Layout 3) — numbered list; if emergency services exist, call them out separately
3. Stats / Trust bar (Layout 10) — licensed, insured, years, reviews
4. Service area — map or simple text list of cities served (important for local SEO)
5. About (Layout 4)
6. Reviews (Layout 6)
7. Location (Layout 7) — with hours and after-hours info
8. CTA — phone number, nothing else

**Critical notes:** Phone number in header, hero CTA, and final CTA — minimum three instances. Mobile sticky call bar is MANDATORY in this category — customers read the site on their phone while standing next to a broken pipe. License numbers visible. "Free Estimate" if offered: hero and CTA.

---

## THE ANTI-PATTERN BLACKLIST

These immediately signal "AI built this." Every one of them is forbidden.

### Layout & Structure
1. ❌ Every section has the same layout (centered header + uniform grid below)
2. ❌ Uppercase label + section heading combo on every single section
3. ❌ Hamburger menu that drops down from the top — use a side drawer
4. ❌ Hero that's a colored background with centered text and no image
5. ❌ A scroll-down indicator (mouse icon, bounce arrow, chevron) at the bottom of the hero
6. ❌ Cards that lift on hover (`transform: translateY(-8px)`)
7. ❌ A floating "Book Now" or "Chat" button that follows the user on scroll
8. ❌ Any section that's just a centered paragraph of text with nothing else

### Visual
9. ❌ Icons in colored rounded squares or circles as a repeating pattern
10. ❌ Avatar initials circles for team members who have no photo
11. ❌ Frosted glass / `backdrop-filter: blur()` cards over any background
12. ❌ Gradient backgrounds anywhere — solid colors only
13. ❌ Gradient text effects
14. ❌ Decorative SVG wavy dividers between sections
15. ❌ Stock-photo illustrations (flat vector people/scenes) replacing photography
16. ❌ More than two typefaces
17. ❌ Emoji in the logo or as decorative elements
18. ❌ Decorative quote marks (huge `"` as a background element on review cards)

### Typography
19. ❌ Uppercase letter-spacing labels ("ABOUT US", "TESTIMONIALS") on every section
20. ❌ Body text larger than 18px
21. ❌ Loose or positive letter-spacing on headings ≥ 32px
22. ❌ Thin (weight 300) headings — headings must feel heavy
23. ❌ Center-aligned body paragraphs

### Animation & Interaction
24. ❌ Pulsing or breathing box-shadow animations on anything
25. ❌ Spinning, rotating, or bouncing decorative elements
26. ❌ Loading spinner — use a thin progress bar (3px, accent color, top of page)
27. ❌ Reveal animations faster than 0.5s — they look cheap
28. ❌ Parallax scrolling on background images
29. ❌ Scroll snap effects on desktop

### Color
30. ❌ More than one accent color
31. ❌ Accent color for section backgrounds (outside the one contrast strip)
32. ❌ Pure black `#000000` for text or backgrounds
33. ❌ "Featured" cards with colored accent backgrounds to differentiate them
34. ❌ Semi-transparent colored overlays on white sections
35. ❌ Multiple sections of the same background color adjacent to each other

---

## CSS ARCHITECTURE

### Token Structure

```css
:root {
    /* — Colors ———————————————————————————— */
    --dark:      #111118;        /* Industry-specific */
    --charcoal:  #1c1c1c;        /* Footer background */
    --white:     #ffffff;
    --off-white: #f4f2ee;        /* Alternate sections */
    --mid-gray:  #757575;        /* Secondary text */
    --border:    #dedad4;        /* 1px separators */
    --accent:    [YOUR COLOR];   /* ONE accent — CTAs only */
    --accent-dk: [DARKENED];     /* Hover state */
    --gold:      #b8962e;        /* Stars only — optional */

    /* — Typography ——————————————————————— */
    --font-disp: '[Display]', sans-serif;
    --font-body: '[Body]', sans-serif;

    /* — Motion ———————————————————————————— */
    --ease:      cubic-bezier(0.25, 0.46, 0.45, 0.94);
}
```

### Key Rules

- **CSS Grid** for section layouts. Flexbox only for single-axis alignment (header bar, button row, stats bar).
- **`clamp()`** for every font size. Never fixed sizes per breakpoint.
- **`-webkit-font-smoothing: antialiased`** on body. Always.
- **Full-bleed sections** (about split, location) do NOT use `.container`. The section is the grid. Internal padding replaces the container.
- **Three breakpoints only:** `640px` (tablet) · `960px` (desktop) · `1200px` (wide)

### Scroll Reveal Pattern

```css
.reveal {
    opacity: 0;
    transform: translateY(22px);
    transition: opacity 0.55s var(--ease), transform 0.55s var(--ease);
}
.reveal.visible { opacity: 1; transform: none; }
```

```javascript
// Assign stagger to sibling reveals before observing
document.querySelectorAll('.services-list, .reviews-grid, .team-list').forEach(parent => {
    parent.querySelectorAll('.reveal').forEach((el, i) => {
        el.style.transitionDelay = `${i * 0.09}s`;
    });
});

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
```

### Google Fonts Import — Only Load What You Use

```html
<!-- Example: Bebas Neue (one weight) + DM Sans (3 weights) -->
<link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&display=swap" rel="stylesheet">
```

---

## CONVERSION & UX PRIORITIES

1. **Phone number as `<a href="tel:+1XXXXXXXXXX">` everywhere.** Every instance on the page. Non-negotiable.
2. **Phone in header on desktop.** Accent-colored. Immediately visible.
3. **Mobile sticky call bar.** For all service businesses: full-width fixed bar at bottom of screen on mobile only (`display: none` at 640px+). Plain text: "Call Now · (XXX) XXX-XXXX". No icon needed. Accent background.
4. **One CTA per section.** Don't offer "Call OR Email OR Book OR Learn More" — pick the most important one.
5. **Hours visible.** In the location section AND the footer. Customers leave if they can't find hours.
6. **Social proof near the hero.** Rating or review count in the hero stats bar increases trust above the fold.
7. **Address in the footer.** Always. As a Google Maps link.
8. **Emergency framing for urgent services.** HVAC, plumbing, electrical: "24/7 Emergency Service Available" should appear in the hero, not just buried in the about section.

---

## IMAGES & VISUAL DIRECTION

- **Hero image:** Real interior, real product, real team. Never stock photography with generic models. `fetchpriority="high"` on the `<img>` tag.
- **All other images:** `loading="lazy"`. Always.
- **All images in fixed-height containers:** `object-fit: cover; object-position: center;`
- **If no real photos are available for a section:** Use typography and whitespace, not placeholder stock or icon-as-image patterns.
- **Never:** Clip art, icons as decorative elements, flat vector illustration people, or any image that looks "staged" or "free stock photo."
- **Unsplash/placeholder guidance:** If using placeholder photos, select editorial/atmospheric photography that matches the industry — architectural photos for construction, moody interiors for restaurants, sharp detail shots for auto or beauty. Avoid any photo where you can immediately tell it's a stock photo.
- **Photo overlay:** Use the dual-axis gradient technique (see Hero section). Never a flat opaque overlay.

---

## HEADER & NAVIGATION

- Fixed position. Dark background. 62-68px tall.
- **Logo:** Text-only in the display font. No emoji. No generic barber pole icon or wrench or star. Just the name. Secondary word (e.g., "Barbershop", "Studios", "Contracting") in a lighter opacity or smaller size.
- **Desktop nav:** Simple text links, 13px, medium weight (500), muted color that brightens on hover. `letter-spacing: 0.04em`.
- **Header phone:** Accent color, 14px, 600 weight, `tel:` link. Desktop only.
- **Mobile:** Hamburger opens a side drawer (slides in from right). Overlay behind it. Close button inside the drawer. Menu links are large (20px+) and easy to tap.
- **On scroll behavior:** Background transitions to `rgba([dark], 0.97)` — subtle. Nothing else moves.

---

## FOOTER

Three-column grid on desktop, stacks on mobile:
1. Brand column: Logo name + "Est. YEAR · [City, State]" tagline
2. Contact column: Phone (tel: link) · Address (maps link) · Social link(s)
3. Info column: Business hours as plain text

Dark background (charcoal `#1c1c1c`, not as dark as the hero). Thin top border to separate from the CTA section above. Footer-bottom: small copyright line, center-aligned, very low opacity.

Extra bottom padding on mobile to account for the sticky call bar height.

---

*End of guidelines. Apply these rules to every project regardless of industry. The goal is always the same: a site that looks considered, intentional, and built by a person — not assembled from a template.*
