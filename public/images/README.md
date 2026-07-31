# Image slots — replace Unsplash placeholders with real photography

All photos currently rendered on the site are Unsplash placeholder URLs
referenced directly in code (not files in this folder), so the site works
out of the box. When real photography is ready, save the files below into
this folder using the exact filenames, then swap the `src` in the listed
component from the Unsplash URL to `/images/<filename>`.

| # | Filename to use | Used in | Shot needed |
|---|---|---|---|
| 1 | `hero-courtyard-dusk.jpg` | `src/components/sections/hero.tsx` | Full-bleed, wide shot of the lantern-lit courtyard at dusk/golden hour (6:30–9:00 PM). Should have depth (foreground charpai/seating, midground lanterns, background mud-wall or greenery) since a dark overlay is applied for text legibility. Landscape, min. 2400px wide. |
| 2 | `og-image.jpg` | `src/app/layout.tsx` (OpenGraph / Twitter card) | Same courtyard scene or a curated hero crop, 1200×630px, working as a stand-alone social share thumbnail (subject centered, not reliant on the site's text overlay). |
| 3 | `gallery-01-courtyard-lanterns.jpg` | `src/lib/gallery-data.ts` | Lantern-lit courtyard seating, portrait crop. |
| 4 | `gallery-02-village-entrance.jpg` | `src/lib/gallery-data.ts` | Rustic wooden/thatch village-style entrance gate, landscape. |
| 5 | `gallery-03-charpai-seating.jpg` | `src/lib/gallery-data.ts` | Charpai / woven-bed seating arrangement, portrait. |
| 6 | `gallery-04-earthen-pots.jpg` | `src/lib/gallery-data.ts` | Close-up of hand-painted earthen clay pots / decor, landscape. |
| 7 | `gallery-05-garden-pathway.jpg` | `src/lib/gallery-data.ts` | Open-air garden pathway with greenery, portrait. |
| 8 | `gallery-06-string-lanterns.jpg` | `src/lib/gallery-data.ts` | String lanterns overhead, glowing at golden hour, landscape. |
| 9 | `gallery-07-food-spread.jpg` | `src/lib/gallery-data.ts` | Assorted North Indian / biryani dishes on a rustic wooden table, portrait. |
| 10 | `gallery-08-family-dining.jpg` | `src/lib/gallery-data.ts` | Family/group seated and dining in the garden or courtyard, landscape. |
| 11 | `gallery-09-photo-corner.jpg` | `src/lib/gallery-data.ts` | Mud-textured wall + lantern "photo corner" detail, portrait. |
| 12 | `gallery-10-wide-courtyard.jpg` | `src/lib/gallery-data.ts` | Wide establishing shot of the courtyard set for an evening, landscape. |

## Notes

- Keep aspect ratios close to the placeholders' so the masonry gallery
  layout and the `width`/`height` props in `gallery-data.ts` don't need to
  be re-tuned (update the numbers there if a real shot's ratio differs).
- Export web-optimized JPG/WebP, ideally under 400KB per gallery image and
  under 800KB for the hero, to protect the Lighthouse performance budget.
- Update `next.config.ts` `images.remotePatterns` only if photos are
  served from a domain other than this app's own `/public` folder.
