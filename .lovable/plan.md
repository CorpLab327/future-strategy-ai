# Cinematic hero + site-wide polish

## Decisions needed first (these conflict with earlier choices)
1. **Palette and font.** The brief asks for near-black / cream / gold with Manrope. The site is currently set to white background, deep navy, electric blue, with Oswald + Rubik, and earlier you asked for no dark styling. **Default if you don't say otherwise:** the hero video is dark and cinematic, and it fades into the existing white/blue site below. The rest of the site keeps the current colours and fonts.
2. **Robot Arena as main product.** Robot Arena now lives in its own separate project, and this site is OEM & ODM only. **Default:** this home page stays OEM & ODM. The same hero and polish can be applied in the Arena project, with Arena as the main product there.
3. **Hero robot.** The brief says "humanoid combat robot". **Default:** a mature humanoid technical robot, matching the line-art style already on the site, with nothing that looks like a toy.

## 1. Home hero video
- **Production:** I generate two 1080p clips of about 8 s each, 16:9: a gold-line blueprint drawing itself on a near-black grid, then the lines resolve into a glowing silhouette, with slow camera drift, particles and circuit traces. I join them into one 12–15 s loop and crossfade the end into the start so the loop is seamless. I check every frame for logos and text.
- **Fallback:** if the generated video shows artefacts, logos or a toy look, I build the same scene in code instead (layered SVG strokes that draw themselves, plus a light canvas particle layer).
- **Delivery:** an H.264 MP4 of about 2–3 MB plus a WebM version, a poster image of about 80 KB taken from the final frame, `autoplay muted loop playsInline`, and `preload="metadata"`. The video is hosted on the asset CDN. The hero keeps a fixed height, so the page doesn't jump while it loads.
- **Reduced motion and slow connections:** the poster shows on its own when reduced motion is on, or when Save-Data / a 2G connection is detected.
- **Overlay:** the existing headline "Your robot idea, built", left-aligned and large; the existing primary and secondary buttons; a dark gradient on the left behind the text; and a small animated scroll cue at the bottom. No new copy.

## 2. Site-wide polish (layout feel only)
- **Navigation:** transparent over the hero, then a solid bar with a thin border and light blur after about 40 px of scrolling. The bar is solid by default on other pages.
- **Sections:** more vertical spacing, full-width stacked bands, one strong headline per section. Existing text stays the same.
- **Cards:** robot and feature cards can hold a muted looping clip that plays only on hover or focus, using the existing videos and photos only.
- **Scroll reveal:** a single short fade/slide-up (about 400 ms, 16 px) that runs once per section and is turned off when reduced motion is on.

## 3. Constraints kept
- No partner, parent or investor names or logos anywhere: copy, alt text, metadata, comments or video frames.
- No changes to copy, prices or contact details.

## Technical details
- New: `src/site/HeroVideo.tsx` (the video, poster, reduced-motion and data-saver logic, the overlay slot and the scroll cue), `src/site/Reveal.tsx` (a small IntersectionObserver wrapper), and `src/assets/hero/*.asset.json` plus the poster file.
- Edited: `src/pages/OemOdm.tsx` (swap the hero in, wrap sections in Reveal), `src/site/Layout.tsx` (transparent-to-solid nav state), `src/site/blocks.tsx` and the robot cards (hover-to-play media slot), `src/index.css` (hero, nav and reveal tokens, a hero-only dark scope), `index.html` (preload the poster).
- Trade-offs: generated video looks the most like real footage but adds about 3 MB and gives less control over exact line paths. Coded animation is tiny and sharp at any size, but looks less filmic. The final loop is checked in Playwright with screenshots.
