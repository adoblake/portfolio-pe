# GitHub-first portfolio workflow

**Repository:** `adoblake/portfolio-pe`  
**Baseline:** Round 31.7 — scroll-linked workflow + five-language selector.

## Future rounds
1. Start from the latest reviewed `main` branch. Do not start from an old ZIP or unrelated BucketList repository.
2. Create a short-lived branch such as `round-31-8-hero-polish`.
3. Change only the approved scope, preserving the current two-font system, project imagery, layout, modals and all five languages.
4. Commit **all source and asset changes**. Run `python3 asset-versions.py` after any CSS or JS change (it refreshes the `?v=` cache tags in `index.html` and `about.html`), then `node --check script.js`, `node --check i18n.js`, and `python3 check-site.py`.
5. Open a pull request with a before/after summary and visual checks. Merge after review, then base the next iteration on `main`.

The Instagram motion reference informs restrained motion, not a replacement of the Round 31 design. The portfolio is a distinct project from `adoblake/making-bucketlist`.

## Asset note
Four large Only In Naples illustration SVGs were exported as visually equivalent 720 × 1152 embedded-WebP SVG previews for reliable GitHub upload. Their file paths remain unchanged. The original full-vector designs remain in the archived Round 31.7 ZIP if needed for future print-quality work.

## Images
Pages load WebP versions of raster images (same path, `.webp`); keep the original PNG/JPG beside each one as the source. Phalinx screenshots come from https://phalinx.space/ at 1440 px wide, reduced motion, with the hosting badge hidden; recapture them when that site changes. The sharing image is `assets/brand/share-card.png` (1200 × 630).

## Review requirements
Translation packs cover English, Spanish, French, Simplified Chinese, and Japanese. Native-speaker copy review and actual desktop/mobile visual QA are still recommended before public publication.

## Design standard for every addition

Use the established portfolio components before introducing a new layout. 2DAY is the reference for product case studies: a `.app-case` section with `.case-copy` (eyebrow, serif heading, concise paragraph, and `.case-actions`) followed by `.app-showcase` (one linked `.app-proof` screenshot and `.app-proof-notes` with an eyebrow, serif subheading, and concise feature list). Bucketlist uses this same component. Supporting screenshots belong in the existing project dialog behind “More,” rather than a separate full-width gallery.

Keep the shared serif/sans typography, theme tokens, border radii, spacing, button hierarchy, title casing, responsive breakpoints, scroll reveals, and reduced-motion behavior. Reuse the existing Selected Work card pattern for new projects. Web-strategy projects without app screens (Phalinx, which replaced Society 5ive as card 03) use a screenshot of the live site as the card preview, linked to that site like 2DAY and Bucketlist, plus a three-card `.simple-case` bento: what it's for, what it can do, how it was built. Describe strategy, not tools. Do not create project-specific layout overrides when the shared component covers the need.

**Work-first layer (intentional departure, `work-first.css`):** on desktop the home hero is no longer full-height; its headline and portrait shrink so a four-project strip (`.work-index`) shows on the first screen. Hovering or focusing a thumbnail names the project in the serif line; on tablet and phone the names sit under each thumbnail instead. A contact dock (`.contact-dock`, an `aside` landmark) offers copy-to-clipboard email and the local time in Phoenix; it floats at the bottom from 1024 px up and sits above the footer on smaller screens. Remove `work-first.css`, its markup and its block in `script.js` to return to the previous hero.

Before handoff, compare the new section with 2DAY at desktop, tablet, and phone widths in both themes. Check all five languages, live links, project dialog, keyboard access, image loading, and horizontal overflow. Document any intentional departure from the established layout; do not silently introduce one.
