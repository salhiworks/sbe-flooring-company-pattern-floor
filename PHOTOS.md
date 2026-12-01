# Photographs — Strake Floors

**The photographs bundled with this starter are real stock photographs from
[Pexels](https://www.pexels.com), used under the
[Pexels License](https://www.pexels.com/license/). They are not MIT-licensed**:
the starter's code is (LICENSE); the photographs stay under the Pexels licence
of their photographers. No photograph here is AI-generated.

## What you may do with them

- Use them as part of a website made from this starter, as they are or
  cropped, resized and compressed (they already are).
- Not: sell or give them away on their own (as photos, a photo pack or a
  download), put them on another stock or wallpaper site, or suggest that the
  people or places shown endorse a business.
- **For a real business, replace them with your own photographs** in the
  dashboard (Website, Services, Projects). A stock photograph is never
  presented as work your business did — that is why the demo labels every
  project "Demonstration project — stock photographs, not this business's own
  work" and the home page's photo "Demonstration photograph".

Credit is not required by the Pexels licence, so the website shows none; it is
given here.

## The photographs

18 uses of 15 originals by 10 photographers (Max Vakhtbovych, Magda Ehlers, Kelly, Alexander F Ungerer, Bimbim Sindu, Nikita Nikitin, cottonbro studio, Curtis Adams, Gerritt Tisdale, Erik Mclean).

| Used as | Photographer | Source | Original, and any retouching |
|---|---|---|---|
| `hero-room`, `hero-room-tall` | [Max Vakhtbovych](https://www.pexels.com/@artbovich/) | [Pexels 7031599](https://www.pexels.com/photo/empty-room-of-modern-apartment-7031599/) | 7360×4912 |
| `board-wood`, `herringbone` | [Magda Ehlers](https://www.pexels.com/@magda-ehlers-pexels/) | [Pexels 15066939](https://www.pexels.com/photo/pattern-on-a-hardwood-flooring-15066939/) | 4900×3232 |
| `board-laminate`, `fitting-laminate` | [Kelly](https://www.pexels.com/@kelly/) | [Pexels 4263067](https://www.pexels.com/photo/crop-man-installing-laminate-flooring-4263067/) | 5760×3840 |
| `board-carpet` | [Alexander F Ungerer](https://www.pexels.com/@alexander-f-ungerer-157458816/) | [Pexels 30673273](https://www.pexels.com/photo/empty-room-interior-with-carpet-flooring-30673273/) | 7728×5152 |
| `board-tile` | [Bimbim Sindu](https://www.pexels.com/@bimbim-sindu-96724782/) | [Pexels 18861859](https://www.pexels.com/photo/tiling-equipment-laid-out-on-a-job-18861859/) | 6000×4000; light blur over a printed brand on a roll of masking tape |
| `board-sanding` | [Magda Ehlers](https://www.pexels.com/@magda-ehlers-pexels/) | [Pexels 6364752](https://www.pexels.com/photo/a-wooden-floor-6364752/) | 5472×3648 |
| `board-subfloor` | [Nikita Nikitin](https://www.pexels.com/@nikitaxnikitin/) | [Pexels 10372457](https://www.pexels.com/photo/rolled-carpet-on-pressed-wood-10372457/) | 2720×4080 |
| `samples` | [cottonbro studio](https://www.pexels.com/@cottonbro/) | [Pexels 6568684](https://www.pexels.com/photo/samples-of-wooden-floor-6568684/) | 5997×3998; light blur over a printed product name on a sample card |
| `living-room` | [Curtis Adams](https://www.pexels.com/@curtis-adams-1694007/) | [Pexels 18041820](https://www.pexels.com/photo/empty-spacious-living-room-18041820/) | 4000×2668 |
| `light-room` | [Max Vakhtbovych](https://www.pexels.com/@artbovich/) | [Pexels 8146213](https://www.pexels.com/photo/an-empty-room-8146213/) | 7360×4912 |
| `bedroom` | [Max Vakhtbovych](https://www.pexels.com/@artbovich/) | [Pexels 7031718](https://www.pexels.com/photo/bedroom-interior-with-parquet-floor-and-comfy-bed-7031718/) | 7299×4872 |
| `kitchen` | [Curtis Adams](https://www.pexels.com/@curtis-adams-1694007/) | [Pexels 7168094](https://www.pexels.com/photo/contemporary-kitchen-with-checkered-floor-tiles-7168094/) | 5472×3648 |
| `stairs` | [Gerritt Tisdale](https://www.pexels.com/@gerritttisdale/) | [Pexels 922793](https://www.pexels.com/photo/brown-wooden-stairs-922793/) | 3376×6000 |
| `tiled-hall` | [Max Vakhtbovych](https://www.pexels.com/@artbovich/) | [Pexels 7031403](https://www.pexels.com/photo/interior-of-modern-mansion-with-stairway-7031403/) | 7029×4691 |
| `tape` | [Erik Mclean](https://www.pexels.com/@introspectivedsgn/) | [Pexels 4048078](https://www.pexels.com/photo/close-up-photo-of-measuring-tape-4048078/) | 5472×3648 |

## How they were chosen

Found on 2026-11-27 with ordinary web searches restricted to pexels.com
(herringbone and parquet, laminate fitting, carpeted rooms, floor tiles and
tiling tools, worn floorboards, plywood and OSB, stairs, empty rooms with
wood or tile floors, flooring samples, tape measures) and by reading each
candidate's own page (photographer, licence "Free", size) — never by
scripting Pexels' search pages. Candidates were compared on contact sheets
(`scripts/photo-sheet.mjs` in the collection), chosen for warm daylight and
floors that fill the frame, and each chosen original was downloaded once
(`scripts/photo-originals.mjs`). Two candidates were dropped because other
starters in the collection already use them.

Every original was checked at full size in the frame used: no recognisable
faces (the laminate fitter is seen from the shoulders down), no brands,
signage or house numbers (distant houses through windows carry no readable
number). Two printed marks were softened with a light, non-generative blur:
the brand on a roll of masking tape and a product name on a sample card. One
kitchen photograph is cropped to leave out a decorative sign with lettering.

## Provenance

- `photos.provenance.json`: for each original its page, photographer, licence,
  download address and date, size and **SHA-256**, and every crop and retouch.
- `photos.json`: the crops and sizes the website uses;
  `scripts/process-photos.mjs` turns the originals into `public/photos/`
  (AVIF + WebP at several widths) and writes the photographer, source and
  licence into each file's XMP metadata.
- The originals are kept unchanged outside the repository (the collection's
  git-ignored `masters/` folder).

## Before and after

The demo has no before-and-after views: no genuinely matching pair of the same
floor was available under the same licence, and unrelated photographs are
never presented as one room's transformation. The before/after slider is
still part of the design — it appears as soon as an owner pairs two of their
own photos in the dashboard (Projects → a project → Photos → Shows: Before /
After).
