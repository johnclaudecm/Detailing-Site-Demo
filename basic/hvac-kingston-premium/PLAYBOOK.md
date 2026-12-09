# Brightwell Heating & Air: site playbook

John's favourite build so far ("really like this site, it's high quality"). Scored 8.8/10 on 2026-12-10.
Use this file as the **starting point for the next premium multi-page site**: copy what's here, and don't re-learn it.

```
✅ Build        multi-page site + booking demo    ████████████████  100%
✅ Review       John's fix rounds (desktop)       ████████████████  100%
✅ Mobile       every page checked at 375px       ████████████████  100%
✅ Polish       scorecard fixes (text, hero, G)   ████████████████  100%
⬜ Sell         swap in client photos/copy/GHL    ░░░░░░░░░░░░░░░░    0%   ← when a shop says yes
```

## What it is
- Invented demo shop: Brightwell Heating & Air, 742 Gardiners Rd, Kingston ON, 613-555-0182, est. 1987.
- Plain HTML/CSS/JS, multi-page: `index`, `services`, `about`, `book`, `contact`, `blog`, `post`, `legal`.
- Header, footer and phone call bar are injected by `main.js`. Shop details live in the `SHOP` config at the top of `main.js`.
- Blog posts live in the `POSTS` array in `blog.js`, rendered into `[data-posts]` and `post.html?p=slug`.
- Preview with `.claude/launch.json` → "premium" (port 4190).
- References: Estes (stats bar), Staton (fonts, "Voted Best" awards, clean booking), Coastal (footer).

## Look
- Navy `#0F2236` + ember `#C63D22` on white / ice `#EEF3F8`. Body text `--ink-soft: #384a5e` (darkened; the old `#4a5d72` read faint).
- Archivo for headings and Barlow for body, matching Staton. Headline pattern: bold line, then a lighter ember second line.
- **Gap rule:** about 48px between sections on desktop, 36px on phones. Never double a gap between same-colour sections.

## Features John approved (reuse these)
| Feature | Notes |
|---|---|
| Estes-style count-up stats bar + text ticker | under the hero |
| Hero photo **scroll zoom** | `--hz` 0→1 over the hero height. Photo scales 1.04→1.18. Weather card lifts 36px on desktop only. Reduced-motion = still. Scroll-driven only, never cursor. |
| Live weather card | Open-Meteo Kingston temp. On phones it's a wide strip tucked under the photo (it used to cover the tech). |
| "Voted Best" award rings | 5 across on desktop. On phones it's an **auto-scrolling looping carousel** (cards cloned once, CSS marquee, faded edges, pauses on touch, reduced-motion = swipeable). |
| Google ★ 4.9 badge | white card beside the reviews heading. Sits under the heading on phones. |
| Booking demo (4 steps) | service → time → details → review → fake confirm + .ics. The time step is a **month calendar + time list** on ≥641px (faded "TODAY" label in today's cell, Sundays closed, 30 days out) and a **swipe day strip + 2-col slots** on phones. To be swapped for a GHL calendar when sold. |
| Leaflet + OSM service-area map | home "Where we work" + contact `#area`. The footer's "View service area map" button links to it. |
| FAQ accordion | starts fully closed; support box under it (call button on contact). |
| Footer | calm Coastal style: trust strip, brand + socials, Services, Service Areas (2 cols + map button), Contact + hours, bottom row with © + Privacy/Terms/Accessibility/Sitemap. **No duplicate rows, no orange icons**, which John called the first version "messy and cheap". |
| Blog + policies pages | placeholder text; real copy when sold. Each blog post has its **own** photo. |
| Phone call bar | **floating frosted navy pill** (not a white strip). **Slides away while any `.hero-ctas` (Book + Call pair) is on screen**, so buttons never show twice. Hidden on the booking page. The footer's bottom padding is navy, so no white band shows under the bar. |

## Mobile rules learned here
- Check **every page at 375px**: no side overflow (`scrollWidth === 375`), full-width stacked CTAs, map shorter (`#area` min-height 340px).
- **No photo used more than twice** across the site.
- Home page on phones skips the blog teaser (`.home-blog`) to stay ~12 screens long.
- Jump links need `scroll-margin-top: 130px` to clear the sticky header + demo bar.
- Testing gotcha: the hidden preview pane pauses animations, rAF and IntersectionObserver. Inject `.reveal{opacity:1!important;transform:none!important}` for screenshots. Never put `transform:none` on `.reveal *` (it breaks Leaflet). Scroll logic uses plain scroll listeners for this reason.

## When it sells
Swap stock photos for theirs (credits in `images/CREDITS.md`), rewrite blog + policies copy, connect the GHL calendar to the booking step, update the `SHOP` config, and remove the demo banner.
