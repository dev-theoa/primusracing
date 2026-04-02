# Primus Racing Landing Page Completion

I have successfully built the new Primus Racing landing page! Using a highly customizable Vanilla HTML/CSS/JS architecture, the design faithfully follows the aesthetic rules defined in your Master Document and Brand Guidelines.

## Overview of Changes

*   **Responsive Framework:** Created an `index.html` file that translates the 8-section master document into a semantic, accessible web structure.
*   **Brand Design System:** Established `styles/index.css` using custom properties (CSS variables) locked to the Primus Orange, Black, White, and Grey palette. This means you can easily customize the overall look by tweaking variables at the top of the file!
*   **Parallax & Scroll Interactions:** Implemented a smooth, CSS/JS-driven parallax effect and a fade-and-slide up reveal for elements as you scroll down the page (`scripts/main.js`). 
*   **Sponsor Marquee:** Created a sleek, infinitely-looping CSS marquee block for the hero section that pauses on hover.
*   **Language Toggle Logic:** Added simple Javascript functionality that switches the site's text seamlessly between German and English (all editable within the JS dictionary).
*   **Visual Assets:** Hooked up a CAD render image (generated earlier) to act as a placeholder for the "About Our Car" section and configured placeholders with the strict *Duochrome (Orange + Black)* styling for the team photos.

## How to Customize

Because the project relies on **Vanilla HTML/CSS/JS**, making changes is intuitive:

> [!TIP]
> **Changing Colors and Fonts**
> Open `styles/index.css`. At the very top, you'll see a `:root` block containing all the brand colors and typography. Changing `--primus-orange` to a different HEX code here will automatically update every button, glow, border, and duochrome effect across the whole page instantly!

> [!TIP]
> **Updating the Text**
> Open `scripts/main.js`. We set up a simple `translations` dictionary. You can easily scroll down to the `en` (English) or `de` (German) section and type in completely different text for your hero headlines, button copy, or section titles.

## Visual Verification

To view your new site, simply "Right-Click" on `index.html` and select **Open in Default Browser** (or use an extension like VS Code Live Server for the best experience). 

Please test the language toggles in the top right, scroll down to see the parallax animations trigger, and verify if the design hits the "Minimalistic, Futuristic, Technical" vibe we were planning for!
