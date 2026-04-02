# **PRIMUS RACING – WEBSITE MASTER DOCUMENT**

---

# **1. OVERALL VISION & DESIGN PRINCIPLES**

## 1.1 Core Identity

The website should feel:

* **Minimalistic** → no clutter, lots of whitespace
* **Futuristic** → sharp typography, subtle motion, glowing accents
* **Technical** → engineering-focused, precise wording
* **Performance-driven** → like a racing dashboard, not a blog

Think:

* Dark mode dominant (black / deep grey background)
* Accent colors from your palette (neon or high-contrast highlights)
* Clean grid layout (12-column structure)
* Subtle animations (not flashy, but smooth and purposeful)

---

## 1.2 Typography

* Headings: Bold, geometric sans-serif (e.g. modern, square feel)
* Body: Clean, highly readable sans-serif
* Use:

  * Large spacing
  * Short paragraphs
  * Strong hierarchy

---

## 1.3 Motion & Interactions

* Smooth scrolling
* Fade-in + slide-up animations
* Hover effects:

  * Glow
  * Slight scale (1.02–1.05 max)
* No aggressive animations → keep it premium

---

## 1.4 Language System (IMPORTANT)

### URL Structure

* German: `/de`
* English: `/en`

Examples:

* `/de` → homepage (German)
* `/en` → homepage (English)
* `/de/sponsoren`
* `/en/sponsors`

---

### Auto Language Detection

Logic:

* If user is from:

  * Germany
  * Austria
  * Switzerland
    → redirect to `/de`

* Else:
  → redirect to `/en`

Also:

* Always allow manual switch (top-right toggle)

---

### Language Switch UI

* Top-right corner
* Minimal toggle:

  * `DE | EN`
* Active language highlighted
* Instant reload to correct URL

---

# **2. GLOBAL WEBSITE STRUCTURE**

## Main Pages

### Core:

* `/de` / `/en` → Homepage
* `/de/team` / `/en/team`
* `/de/car` / `/en/car`
* `/de/stem-racing` / `/en/stem-racing`
* `/de/sponsors` / `/en/sponsors`
* `/de/contact` / `/en/contact`

### Dynamic:

* `/de/sponsors/[name]`
* `/en/sponsors/[name]`

---

## Navigation Bar (Sticky)

### Left:

* Logo (click → homepage)

### Center / Right:

* Team
* Car
* STEM Racing
* Sponsors
* Contact

### Far right:

* Language toggle

### Behavior:

* Transparent at top
* Turns solid on scroll
* Slight blur (glass effect)

---

# **3. HOMEPAGE STRUCTURE (DETAILED)**

---

# **SECTION 1: HERO**

## Purpose:

* Instantly communicate identity
* Show professionalism
* Highlight sponsors

---

## Layout:

### Background:

* Dark gradient or subtle grid
* Optional: animated particles / lines

---

### Content:

#### Top:

* Small eyebrow text:

  * "Primus Racing"
  * "STEM Racing Team – Hamburg"

#### Main Headline:

* Strong, bold:

  * "Engineering Speed. Designing the Future."

#### Subheadline:

* Short explanation:

  * "A student-led STEM racing team pushing innovation, precision, and performance."

---

### CTA Buttons:

* Primary:

  * "Support Us"
* Secondary:

  * "Meet the Team"

---

## Sponsor Marquee (IMPORTANT FEATURE)

### Placement:

* Directly under CTA or slightly overlapping bottom of hero

---

### Behavior:

* Horizontal scrolling logos (infinite loop)
* Smooth, slow movement

#### On hover:

* Animation pauses
* Logo slightly enlarges
* Cursor changes → clickable

---

### On click:

* Opens sponsor subpage

---

### Visual style:

* Logos in:

  * White / grayscale
* On hover:

  * Full color or glow

---

---

# **SECTION 2: ABOUT OUR CAR**

## Layout:

* Split screen:

  * Left: CAD render (or right, alternate on mobile)
  * Right: text

---

## Image:

* High-quality CAD render
* Slight floating effect
* Optional:

  * Slow rotation
  * Parallax

---

## Text:

### Headline:

* "Our Car"

### Body:

Explain:

* Design philosophy
* Engineering process
* Focus areas:

  * Aerodynamics
  * Weight reduction
  * Precision manufacturing

---

### CTA:

* "Explore the Car"
  → leads to `/car`

---

---

# **SECTION 3: SOCIAL PROOF / SPONSORS PREVIEW**

(Not full sponsor list—just highlights)

### Headline:

* "Powered by Our Partners"

### Content:

* Grid or row of key sponsors

---

### CTA:

* "View All Sponsors"

---

---

# **SECTION 4: ABOUT STEM RACING**

## Purpose:

Explain competition clearly

---

### Layout:

* Wide text section + optional diagram

---

### Content:

### Headline:

* "What is STEM Racing?"

### Body:

Explain:

* Global competition
* Engineering + business combination
* Car design, manufacturing, racing

---

### Break into bullets:

* Design
* Testing
* Branding
* Sponsorship

---

### CTA:

* "Learn More"

---

---

# **SECTION 5: OUR TEAM**

## Layout:

* Grid of 5 members

---

### Each member:

* Photo
* Name
* Role
* Short 1-line description

---

### Headline:

* "The Team Behind the Machine"

---

### CTA:

* "Meet the Team"

---

---

# **SECTION 6: INSTAGRAM INTEGRATION**

## Layout:

* Centered content

---

### Content:

#### Embedded latest post

#### Text:

* "Follow our journey"

---

### CTA:

* "Follow us on Instagram"

---

### Behavior:

* Clean embed (no clutter)
* Matches site colors

---

---

# **SECTION 7: SUPPORT / CONTACT**

## Title:

* "Curious?"
  or
* "Support Us"

---

## Layout:

* Centered form

---

### Form Fields:

* Name
* Email
* Company (optional)
* Message

---

### Button:

* "Send Message"

---

### Additional Link:

* Small text below button:

  * "or send us an email"

---

### Behavior:

* Clean validation
* Minimal fields
* Fast interaction

---

---

# **SECTION 8: FOOTER**

## Layout:

### Left:

* Logo
* Short tagline

---

### Center:

* Navigation links

---

### Right:

* Social links:

  * Instagram
  * Email

---

### Bottom:

* Legal:

  * Imprint
  * Privacy Policy

---

---

# **4. SPONSOR SYSTEM (IMPORTANT)**

---

## Sponsors Page

### Layout:

* Clean grid of logos

---

### Each logo:

* Hover → highlight
* Click → opens subpage

---

---

## Sponsor Subpage

### Structure:

#### Top:

* Sponsor logo
* Name

---

#### Content:

* Short description:

  * Who they are
  * Why they support you

---

#### CTA:

* "Visit Website"

---

---

# **5. MOBILE DESIGN**

---

## Key Rules:

* Everything stacked vertically
* Large tap targets
* No tiny text

---

## Adjustments:

* Hero text slightly smaller
* Sponsor scroll slower
* CAD image full width

---

---

# **6. PERFORMANCE & TECH**

---

## Must-have:

* Fast loading
* Optimized images
* Lazy loading

---

## SEO basics:

* Titles in both languages
* Meta descriptions
* Clean URLs

---

---

# **7. TONE OF VOICE**

---

## Style:

* Confident
* Technical
* Clear
* Not corporate, not childish

---

## Avoid:

* Long paragraphs
* Marketing fluff

---

## Use:

* Short, strong statements
* Engineering language

---

---

# **8. FINAL EXPERIENCE GOAL**

When someone lands on your site, they should feel:

* "This is serious"
* "These guys know what they’re doing"
* "I want to support them"