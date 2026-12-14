# GitHub-first portfolio workflow

**Repository:** `adoblake/portfolio-pe`  
**Baseline:** Round 31.7 — scroll-linked workflow + five-language selector.

## Future rounds
1. Start from the latest reviewed `main` branch. Do not start from an old ZIP or unrelated BucketList repository.
2. Create a short-lived branch such as `round-31-8-hero-polish`.
3. Change only the approved scope, preserving the current two-font system, project imagery, layout, and all five languages.
4. Commit **all source and asset changes**. Run `python3 asset-versions.py` after any CSS or JS change (it refreshes the `?v=` cache tags in every top-level HTML page), then `node --check script.js`, `node --check i18n.js`, and `python3 check-site.py`.
5. Open a pull request with a before/after summary and visual checks. Merge after review, then base the next iteration on `main`.

The Instagram motion reference informs restrained motion, not a replacement of the Round 31 design. The portfolio is a distinct project from `adoblake/making-bucketlist`.

## Asset note
Four large Only In Naples illustration SVGs were exported as visually equivalent 720 × 1152 embedded-WebP SVG previews for reliable GitHub upload. Their file paths remain unchanged. The original full-vector designs remain in the archived Round 31.7 ZIP if needed for future print-quality work.

## Images
Pages load WebP versions of raster images (same path, `.webp`); keep the original PNG/JPG beside each one as the source. Phalinx screenshots come from https://phalinx.space/ at 1440 px wide, reduced motion, with the hosting badge hidden; recapture them when that site changes. The sharing image is `assets/brand/share-card.png` (1200 × 630).

## Review requirements
Translation packs cover English, Spanish, French, Simplified Chinese, and Japanese. Native-speaker copy review and actual desktop/mobile visual QA are still recommended before public publication.

## Design standard for every addition

**Site structure (simple site).** Home is a short intro (eyebrow and headline, no portrait), the Selected work list, a maker block (portrait, About heading, the intro paragraph, and links to About, LinkedIn and GitHub), and Contact. Stack & practices, the ticket-to-tested-behavior workflow, and Method live on About. Each project has its own page; there are no project or image dialogs. The headline (`.home-intro h1`) is a full sentence: `max-width: 16ch` with `text-wrap: balance` gives two lines on wide screens and three on phones, always larger than the Selected work heading. Chinese and Japanese translations mark phrase breaks with `\u200b` and use `word-break: keep-all`, so they never break mid-word. Recheck the breaks in all five languages when the headline changes.

**Home project list.** `.work-tiles` holds one `.work-tile` per project: a 4:3 `.tile-media` frame with the project's fixed stage color (2DAY black, Bucketlist cream `#e7e2d8`, Phalinx lavender `#e4e4ec`, Neighbors Bar black), then the number and serif title on the left and the translated type on the right. Two columns, one column from 640 px down.

**Project pages** (`2day.html`, `bucketlist.html`, `phalinx.html`, `neighbors-bar.html`; `2day.html` is the reference). In order:
1. `.project-head`: eyebrow with `NN / 04` and the type, the serif title as `h1`, a one-line `.project-sub`.
2. `.project-facts`: Role, Status, Focus, and Links (live site first, then source), as a `dl` in four columns under a hairline.
3. `.project-stage`: the screenshots large, on the project's stage color. Phone apps show every screen side by side (`.stage-phones`, `--count`); websites show the homepage in a browser frame; identity work shows the mark.
4. `.project-summary`: the case paragraph in the serif, offset to the second column.
5. `.project-notes`: "What it does" with a numbered list (app features, or the three Phalinx cards).
6. `.project-reflection` sections for **Key decision** (what was chosen, what was rejected, why) and **Result** (a real number, or what would be measured next), each a serif `h3` plus one paragraph. Until the facts are confirmed, a page keeps HTML TODO comments here instead. Never invent numbers. `2day.html` has both.
7. Optional `.project-gallery` for extra screenshots (desktop sites and identity work). A note section that introduces the gallery after it gets `.gallery-intro`, which pulls that gallery up under it; Neighbors Bar uses this for **Initial approach** and the orange mood board.
8. `.project-next`: the next project in the loop 2DAY → Bucketlist → Phalinx → Neighbors Bar → 2DAY, plus "All work".

Every visible string uses `data-i18n` with an English key that exists in all five packs; reuse existing keys before adding new ones. Image alt text stays in English. A new project needs a page, a tile on Home, a place in the next-project loop (update the previous page's link and `tests/accessibility.cjs`), and its pictures under `assets/`.

**Contact dock** (`.contact-dock`, an `aside` landmark on every page): copy-to-clipboard email and the local time in Phoenix. It floats at the bottom from 1024 px up and sits above the footer on smaller screens.

All of this lives in `simple.css`. Content stays visible without animation: do not hide text or images until they scroll into view.

Before handoff, compare the new page or section with `2day.html` at desktop, tablet, and phone widths in both themes. Check all five languages, live links, the next-project loop, keyboard access, image loading, and horizontal overflow. Document any intentional departure from the established layout; do not silently introduce one.
