# Strake Floors — design

**Strake Floors (Norwich, UK) is a fictional demonstration business.** Its
contact details are reserved fictional ones (`.example`, the Ofcom drama
range 01632 960xxx); its projects are examples illustrated with credited stock
photographs (PHOTOS.md).

## The name

A *strake* is a continuous run of planking, laid edge to edge: a floor
fitter's line of boards. The name is set in Instrument Serif beside the
herringbone mark (two parquet blocks), exactly as before.

**Name check (2026-11-30).** *Strake Floors* is a fictional demonstration
business, renamed before release after a name check. Preliminary searches (the
web and Companies House) found no business of this name in the same trade.
**No legal or trade-mark clearance is claimed** — an owner using this starter
replaces the name with their own.

## The business

Research done on 2026-11-27. Read in full:

- Mr Sander, “How to brief a floor fitter like a pro” —
  https://mrsander.co.uk/articles/floor-sanding-articles/how-to-brief-a-floor-fitter-like-a-pro/
  (rooms and rough sizes, subfloor type, the existing floor and visible
  problems, the look wanted, timing, whether you live there during the work,
  underlay, skirting, door clearances, thresholds, board direction). It also
  suggests giving “security codes” — this form deliberately does not ask for
  them (the collection's rule: never codes, never when the home is empty).
- HSE, “Locations of asbestos” — https://www.hse.gov.uk/asbestos/location-materials.htm
  (“Asbestos was added to PVC and thermoplastic floor tiles, stair nosings,
  sheet materials and screed materials”; “Old asbestos floor tiles can be
  hidden under carpets”; tiles stuck down with asbestos-containing bitumen
  adhesive), with HSE's general guidance that buildings built or refurbished
  before 2000 may contain asbestos.

Seen only as web-search summaries on the same day (Checkatrade answered a
direct read with 403), and used as corroboration, not quoted: Checkatrade's
wood-flooring planning guide and flooring-contractor guide (a quote should
cover supply or fit-only, underlay, door trims and thresholds, furniture
moving, removal of the old floor, subfloor preparation; solid wood suits few
underfloor-heating systems), Tapi's fitting help (furniture moving, telling
the fitter about heavy items, the subfloor cannot be judged while the old
floor is down) and UK Flooring Direct's preparation advice (a clean, dry,
level, sound subfloor; acclimatisation).

**What a flooring firm sells.** Fitting wood (solid, engineered, parquet),
laminate and luxury vinyl (click and glue-down) and sheet vinyl, carpet and
underlay, ceramic, porcelain and stone tiles; sanding and refinishing
existing wooden floors; and the preparation under all of them — levelling,
plywood overlays, fixing boards, lifting old coverings, moisture checks on
screed. Most quotations follow a visit to measure and to look at the
subfloor; the quotation separates material and labour and should name the
underlay, trims and thresholds, furniture moving, removal of the old floor and
any subfloor work.

**What a fitter needs before replying** (and therefore what the form asks):

| Question | Why | Where in the form |
|---|---|---|
| Which rooms | scope, doorways, thresholds | The floor |
| Rough total area, with a room-by-room helper | size of the job; the fitter still measures | The room as it is |
| The material and, for hard floors, the laying pattern | patterns take more setting out, cutting and spare material | The floor |
| Supply and fit, or fit only | material on the quotation or not | The floor |
| What is down now, and what is underneath | uplift and disposal; concrete vs timber vs sheet subfloor decides the preparation | The room as it is |
| Possible old tiles or black adhesive | pre-2000 tiles and bitumen adhesives can contain asbestos; checked before anything is lifted | The room as it is |
| Underfloor heating (water or electric) | not every floor suits every system; makers' instructions | The room as it is |
| Stairs (how many) | stairs are priced and measured tread by tread | The room as it is |
| Furniture (cleared, help, heavy pieces) | labour and planning | The room as it is |
| Access (upstairs flat, parking, pets, living there) | carrying material, working around people | The room as it is (carpet, sanding) |
| Timing preference — explicitly not a booking | planning | Where and when |

**What the form never asks:** access or alarm codes, key safes, when the home
is empty, bank or card details (the notes field says so), and nothing a
visitor would have to guess to be quoted (wear classes, product codes). The
quotation is not an estimate: no price is calculated on the page, and “From
£…” appears only if the owner sets a starting price in the dashboard — the demo
sets none.

**Honesty for this trade.** No lifespan or durability claims, no wear-class
ratings, no guarantees, no manufacturer-approved-installer status, no
registrations or memberships (CUSTOMIZE.md tells the owner where to add their
real ones). Asbestos is mentioned in general terms only (home page “Under the
floor”, FAQ, a help line in the form), with no claim of licensed removal. No
emergency promise: flooring is planned work.

## Creative direction

**A floor seen from above.** Everything is plan view: the signature is a
drawn room, the services hang like showroom sample boards, photographs sit in
frames with a board's tongue on one edge, and the form's progress is a strip
of boards laid one per step. Two concepts were explored (`concepts/flooring-company-pattern-floor/`);
this is concept A. Concept B (a dimensioned, tape-measure plan) was set aside
because measuring alone reads as a tool, not a showroom, and it overlapped
with the roofing starter's drawing-set language.

### The signature: the Pattern Floor

`src/components/PatternFloor.tsx`. One example room — a rectangle with a
chimney breast, a door with its swing and a window — laid in **straight
rows, herringbone, chevron, brick bond, grid or fitted carpet**. Every block
is a polygon computed from deterministic geometry (no randomness), so the
build and the browser draw the same SVG and hydration is exact. Choosing a
pattern re-lays the floor from the door wall (a staggered fade; none with
reduced motion), the card names what the pattern suits (the owner's words,
dashboard → Website → The Pattern Floor) and the services that lay it, and
“Ask for a quote in herringbone” opens the form with that service **and that
pattern** already chosen (`?pattern=…` → the `laying_pattern` answer, only if
the service asks for one). Without JavaScript the section lists every pattern
and its note. The picker is a group of toggle buttons (`aria-pressed`); the
drawing is decorative (`aria-hidden`) because the caption and card say what
it shows.

### Composition (home page)

1. Header on ash: herringbone mark + serif wordmark, condensed descriptor, nav, CTA.
2. Hero: a tall serif headline with an italic accent, a row of material
   swatches (oak, parquet, vinyl, carpet, tile, stone), the photograph in a
   tongued frame, labelled “Demonstration photograph”.
3. The Pattern Floor on wenge: picker, drawn room, pattern card.
4. The sample rack: a rail with six hanging sample boards (punched hole,
   material photograph, board code, name, note), slightly askew until pointed at.
5. Under the floor: subfloor, moisture and asbestos, in plain words.
6. Floors we have laid (three examples), the four-step process laid as boards
   in brick bond, the areas line, a closing band with a faint herringbone.

### Type

- **Instrument Serif** (400, roman and italic) — headlines, names, numbers.
- **Instrument Sans** (variable weight and width) — text; at 78 % width,
  uppercase and tracked, for the labels a fitter writes on a plan.
- Self-hosted (`@fontsource`, pinned). Metric-matched fallbacks measured with
  `scripts/measure-fonts.mjs` (Chromium, 2026-11-27): Georgia 75.9 % for the
  serif, Arial 101.8 % (regular) and 97.3 % (bold), Arial Narrow 86.1 % for the
  condensed labels. `tests/fonts.spec.ts` checks that a late font does not
  re-wrap the hero at 1440 and 390 px.

### Colour

| Token | Value | Use | Contrast |
|---|---|---|---|
| ash | `#f3ede3` | page ground | — |
| paper | `#fbf8f2` | cards, sample boards | — |
| wenge | `#211b16` | text, dark bands | 14.6:1 on ash |
| smoke | `#5e544a` | secondary text | 6.3:1 on ash |
| cork | `#c99b68` | tongues, rails, accents on wenge | 6.8:1 on wenge (never text on ash) |
| sand | `#d9c3a2` | text on wenge | 10:1 on wenge |
| accent (owner) | Cobalt `#2c4f86` (default), Bottle green `#2f5d4a`, Umber `#7b3f22`, Petrol `#1f5560`, Damson `#5b3a5e` | buttons, links, italic accent | each ≥ 6.4:1 on ash and ≥ 7.5:1 on white, with ash/paper text on it |

The timber, tile and stone tones of the drawing are SVG fills, never text.

### Components and states

- Buttons: square, with an inset “end grain” stripe; quiet, light and cork
  variants. Every target is at least 44 px.
- Form: five steps (The floor · The room as it is · Where and when · Your
  details · Check and send). Questions are split by key (`ROOM_KEYS`,
  `WHEN_KEYS` in `QuoteForm.tsx`); a service with no room questions shows one
  line instead. The area question has a “Work it out room by room” helper
  (length × width, up to four rooms, “Use this total”). Errors are listed,
  linked and focused; the review groups the answers with “Change” per step;
  the receipt is honest about demo mode.
- Motion: the floor re-laying, hover lift of sample boards, link arrows — all
  off with `prefers-reduced-motion`.

## Pages

Home, Services (alternating sample-board blocks), each service (portrait
board in a tongued frame, Included list, related examples, other services),
Projects (filter by service), each project, About, Service areas (table),
Contact, Request a quote, Privacy, 404 — each with one `h1`.
