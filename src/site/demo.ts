// The demo: a complete fictional Strake Floors, run entirely in the browser
// by the engine's Demo Engine (`npm run dev:demo`, `npm run build:demo`). It
// makes no Supabase or Resend request and is never indexed. Everything here is
// invented: the business, its contact details (a reserved .example domain and
// an Ofcom drama-range number) and the requests. The projects are EXAMPLES of
// how Strake presents its work, illustrated with real stock photographs
// (Pexels, PHOTOS.md): they describe only what each photograph shows — no
// client, place, date, "before" state or outcome is claimed. No prices are
// set: a starting price is the owner's to choose (CUSTOMIZE.md).
import type { DemoOptions } from '@profitstudio/service-business-engine/demo';
import { niche } from './niche';
import { PHOTOS, type PhotoId } from './photos.generated';

const base = typeof import.meta.env === 'object' && import.meta.env.BASE_URL ? import.meta.env.BASE_URL : '/';
/** A bundled photo at its largest processed width (the website itself picks the right size). */
const photo = (id: PhotoId) => ({
  src: `${base}photos/${id}-${Math.max(...PHOTOS[id].widths)}.webp`,
  alt: PHOTOS[id].alt,
  width: PHOTOS[id].width,
  height: PHOTOS[id].height,
  role: 'detail' as const,
});
const EXAMPLE = 'An example of how a finished floor is presented here, illustrated with a stock photograph (credited in the starter). The notes describe what the photograph shows.';

export const demo: DemoOptions = {
  niche,
  storageKey: 'strake-demo',
  // The demo business's own words (the schema's defaults name no business or town).
  content: {
    'home.eyebrow': 'Flooring · Norwich and around',
    'home.intro': 'Wood, laminate, luxury vinyl, carpet and tile for homes and small workplaces across Norwich — fitted on a floor that has been checked and prepared first, and measured before any price is given.',
    'about.intro': 'Strake Floors lays wood, laminate, luxury vinyl, carpet and tile across Norwich, from terraced halls in the Golden Triangle to new-build ground floors in Costessey, and sands and refinishes the wooden floors already there.',
    'areas.intro': 'Most of our work is in Norwich and the villages around it. If your street is not listed, ask anyway — we will tell you straight away whether we can help.',
    'footer.note': 'Floors measured, prepared and fitted in Norwich.',
    'seo.description': 'Strake Floors fits floors across Norwich: wood and parquet, laminate and luxury vinyl, carpet, tile and stone, floor sanding and subfloor preparation.',
  },
  business: {
    name: 'Strake Floors',
    locale: 'en-GB',
    timezone: 'Europe/London',
    currency: 'GBP',
    units: 'metric',
    countryCode: 'GB',
    email: 'hello@strake-floors.example',
    phone: '01632 960 512',
  },
  prices: {
    'wood-flooring': { startingPriceMinor: null },
    'laminate-and-vinyl': { startingPriceMinor: null },
    'carpet-fitting': { startingPriceMinor: null },
    'tile-and-stone': { startingPriceMinor: null },
    'floor-sanding': { startingPriceMinor: null },
    'subfloor-preparation': { startingPriceMinor: null },
  },
  areas: [
    { name: 'Golden Triangle', postcodePrefixes: ['NR2'] },
    { name: 'Eaton', postcodePrefixes: ['NR4'] },
    { name: 'Hellesdon', postcodePrefixes: ['NR6'] },
    { name: 'Thorpe St Andrew', postcodePrefixes: ['NR7'] },
    { name: 'Sprowston', postcodePrefixes: ['NR7'] },
    { name: 'Costessey', postcodePrefixes: ['NR8'] },
    { name: 'Wymondham', postcodePrefixes: ['NR18'] },
  ],
  projects: [
    {
      slug: 'oak-herringbone',
      title: 'Oak blocks in herringbone',
      summary: 'Example: oak parquet blocks laid in a herringbone, every block a slightly different tone.',
      story: `${EXAMPLE}\n\nHerringbone is set out from a line down the middle of the room and worked outwards, so the cut blocks at the walls are even. The photograph shows oak blocks whose grain and colour change from one block to the next.`,
      services: ['wood-flooring'],
      featured: true,
      images: [photo('herringbone')],
    },
    {
      slug: 'chequerboard-kitchen',
      title: 'A chequerboard kitchen',
      summary: 'Example: black and white tiles laid on the diagonal down a galley kitchen.',
      story: `${EXAMPLE}\n\nA chequerboard turned 45 degrees makes a narrow kitchen look wider, and needs a cut tile at every edge — the setting out decides whether those cuts look deliberate. The photograph shows black and white square tiles between white cupboards.`,
      services: ['tile-and-stone'],
      featured: true,
      images: [photo('kitchen')],
    },
    {
      slug: 'dark-oak-wall-to-wall',
      title: 'Dark oak, wall to wall',
      summary: 'Example: dark oak boards in straight rows, running the length of a long white room.',
      story: `${EXAMPLE}\n\nStraight rows suit a long, narrow room: the boards run with its length, the joints staggered so no two line up. The photograph shows dark-stained oak planks of varied length meeting a plain white skirting on both sides.`,
      services: ['wood-flooring'],
      images: [photo('hero-room')],
    },
    {
      slug: 'oak-stair-treads',
      title: 'Light oak stair treads',
      summary: 'Example: pale oak treads up a narrow white stairwell.',
      story: `${EXAMPLE}\n\nStairs are measured tread by tread: no two are quite the same. The photograph shows light oak treads rising between white walls to a skylight.`,
      services: ['wood-flooring'],
      images: [photo('stairs')],
    },
    {
      slug: 'vinyl-planks-living-room',
      title: 'Vinyl planks through a living room',
      summary: 'Example: wood-effect vinyl planks running the length of an open living room.',
      story: `${EXAMPLE}\n\nLuxury vinyl planks are thin, so a level subfloor matters more than it looks. The photograph shows mid-brown wood-effect planks in straight rows from the front of the room to a glazed garden door.`,
      services: ['laminate-and-vinyl'],
      featured: true,
      images: [photo('living-room')],
    },
    {
      slug: 'stone-effect-hall',
      title: 'A stone-effect hall',
      summary: 'Example: large grey tiles in a grid across a double-height hall.',
      story: `${EXAMPLE}\n\nLarge-format tiles need a very flat base and full adhesive cover. The photograph shows big grey stone-effect tiles laid in a grid under a floating timber staircase.`,
      services: ['tile-and-stone'],
      images: [photo('tiled-hall')],
    },
    {
      slug: 'pale-boards-open-room',
      title: 'Pale boards in an open room',
      summary: 'Example: pale oak-effect boards across a large, bright room.',
      story: `${EXAMPLE}\n\nThe photograph shows light, oak-effect boards laid in straight rows across a large room, from a wall of dark cupboards to a long window.`,
      services: ['laminate-and-vinyl'],
      images: [photo('light-room')],
    },
    {
      slug: 'caramel-carpet',
      title: 'A carpeted room',
      summary: 'Example: a short-pile caramel carpet fitted wall to wall in a plain room.',
      story: `${EXAMPLE}\n\nA fitted carpet is stretched over gripper and underlay so it lies flat to every wall. The photograph shows an empty room carpeted in a short caramel pile.`,
      services: ['carpet-fitting'],
      images: [photo('board-carpet')],
    },
  ],
  leads: [
    { name: 'Imogen Partridge', service: 'wood-flooring', ageHours: 4, status: 'new', area: 'Golden Triangle', seen: false, note: 'Hall and front room, herringbone if the floor allows.' },
    { name: 'Desmond Achterberg', service: 'floor-sanding', ageHours: 28, status: 'contacted', area: 'Eaton' },
    { name: 'Ruth Okonjo', service: 'laminate-and-vinyl', ageHours: 75, status: 'quote_sent', estimatedValueMinor: 186000, area: 'Costessey' },
    { name: 'Mara Lindqvist', service: 'tile-and-stone', ageHours: 170, status: 'won', estimatedValueMinor: 342000, area: 'Thorpe St Andrew' },
  ],
  owner: { email: 'owner@strake-floors.example', password: 'strake-demo' },
};

export default demo;
