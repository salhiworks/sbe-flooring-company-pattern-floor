// Strake's services and the questions the request form asks for each — what
// a flooring fitter needs before quoting (DESIGN.md, "The business"): the
// rooms and a rough area, what is down now and what is under it, the material
// and pattern wanted, stairs, furniture, underfloor heating, access, timing.
// Never: access codes, when the home is empty, bank details.
// `service-business-engine setup` installs them in a new Supabase project;
// after that the owner changes them in the dashboard (Services, Request form)
// and this file is only used for the development preview and the demo.
// Option ids and question keys are permanent: change a label freely, never
// reuse an id for a different meaning. The laying_pattern option ids are the
// Pattern Floor's pattern ids (src/components/PatternFloor.tsx).
import { defineServiceNiche } from '@profitstudio/service-business-engine';

const options = (...pairs: Array<[string, string]>) => pairs.map(([id, label]) => ({ id, label }));

export const niche = defineServiceNiche({
  id: 'flooring',
  label: 'Flooring Company',
  contact: { mode: 'email_or_phone', preferred: ['email', 'phone', 'text'] },
  location: { area: 'required', postcode: 'optional', address: 'hidden' },
  description: 'optional',
  questions: {
    rooms: {
      kind: 'multiSelect',
      label: 'Which rooms?',
      required: true,
      options: options(
        ['living', 'Living or dining room'],
        ['kitchen', 'Kitchen'],
        ['hall', 'Hall, stairs and landing'],
        ['bedrooms', 'Bedrooms'],
        ['bathroom', 'Bathroom or WC'],
        ['conservatory', 'Conservatory or extension'],
        ['workplace', 'A shop, office or studio'],
      ),
    },
    area: {
      kind: 'number',
      label: 'Roughly how much floor, in total?',
      help: 'A rough figure is fine: length × width of each room, added up. We measure properly before any quotation.',
      unit: 'area',
      min: 1,
      max: 5000,
    },
    wood_type: {
      kind: 'select',
      label: 'Solid wood or engineered boards?',
      options: options(['solid', 'Solid wood'], ['engineered', 'Engineered boards'], ['parquet', 'Parquet blocks'], ['unsure', 'Not sure yet — we’d like advice']),
    },
    vinyl_kind: {
      kind: 'select',
      label: 'Which kind of floor do you have in mind?',
      required: true,
      options: options(['laminate', 'Laminate'], ['lvt-click', 'Luxury vinyl, click-together'], ['lvt-glue', 'Luxury vinyl, glued down'], ['sheet', 'Sheet vinyl'], ['unsure', 'Not sure yet']),
    },
    laying_pattern: {
      kind: 'select',
      label: 'Which laying pattern?',
      help: 'Patterned layouts take more cutting and more spare material than straight rows — we explain the difference in the quotation.',
      options: options(['straight', 'Straight rows'], ['herringbone', 'Herringbone'], ['chevron', 'Chevron'], ['brick', 'Brick bond (offset)'], ['grid', 'Grid'], ['unsure', 'Not sure yet']),
    },
    carpet_choice: {
      kind: 'select',
      label: 'Have you chosen a carpet?',
      options: options(['chosen', 'Yes, we know what we want'], ['samples', 'Please bring samples'], ['unsure', 'Not yet']),
    },
    underlay: { kind: 'yesNo', label: 'Should the underlay be replaced as well?' },
    tile_material: {
      kind: 'select',
      label: 'Which tiles?',
      options: options(['porcelain', 'Porcelain'], ['ceramic', 'Ceramic'], ['stone', 'Natural stone'], ['patterned', 'Patterned or encaustic-style'], ['unsure', 'Not sure yet']),
    },
    tile_size: {
      kind: 'select',
      label: 'Roughly what size of tile?',
      options: options(['small', 'Smaller than 30 cm'], ['medium', '30 to 60 cm'], ['large', 'Larger than 60 cm'], ['unsure', 'Not sure yet']),
    },
    sand_wood: {
      kind: 'select',
      label: 'What is the floor?',
      required: true,
      options: options(['pine', 'Pine floorboards'], ['hardwood', 'Oak or another hardwood'], ['parquet', 'Parquet blocks'], ['unsure', 'Not sure']),
    },
    sand_condition: {
      kind: 'multiSelect',
      label: 'What does it need?',
      options: options(['worn', 'Just worn and tired'], ['gaps', 'Gaps between boards'], ['stains', 'Stains or dark marks'], ['coating', 'Old varnish, paint or stain to remove'], ['damaged', 'Loose, creaking or damaged boards']),
    },
    sand_finish: {
      kind: 'select',
      label: 'Which finish appeals?',
      options: options(['lacquer', 'Lacquer, matt or satin'], ['oil', 'Hard-wax oil'], ['stain', 'A colour, then a finish'], ['unsure', 'Not sure yet']),
    },
    prep_issues: {
      kind: 'multiSelect',
      label: 'What have you noticed?',
      required: true,
      options: options(
        ['uneven', 'Uneven or sloping'],
        ['creaking', 'Creaking or springy boards'],
        ['damp', 'Damp patches or a musty smell'],
        ['cracked', 'Cracked or crumbling screed'],
        ['stuck', 'Old tiles or adhesive stuck down'],
        ['new', 'A new screed or a new extension'],
      ),
    },
    current_floor: {
      kind: 'select',
      label: 'What is on the floor now?',
      options: options(
        ['carpet', 'Carpet'],
        ['laminate', 'Laminate or wood-effect boards'],
        ['vinyl', 'Vinyl, lino or luxury vinyl'],
        ['tiles', 'Tiles'],
        ['wood', 'Wooden boards or parquet'],
        ['bare', 'Nothing — a bare floor'],
        ['unsure', 'A mix, or not sure'],
      ),
    },
    subfloor: {
      kind: 'select',
      label: 'What is underneath, if you know?',
      help: 'Look under a lifted corner, in a cupboard or under a floor hatch. “Not sure” is a fine answer — we check on the visit.',
      options: options(['concrete', 'Concrete or screed'], ['timber', 'Timber floorboards'], ['sheet', 'Chipboard, plywood or OSB sheets'], ['unsure', 'Not sure']),
    },
    old_tiles: {
      kind: 'select',
      label: 'Are there old floor tiles or black adhesive under it?',
      help: 'Some floor tiles and black bitumen adhesives laid before 2000 can contain asbestos. If yours might, say so: it is checked before anything is lifted.',
      options: options(['yes', 'Yes'], ['no', 'No'], ['unsure', 'Not sure']),
    },
    heating: {
      kind: 'select',
      label: 'Is there underfloor heating?',
      options: options(['water', 'Yes, water-fed'], ['electric', 'Yes, electric'], ['planned', 'Not yet, but it is planned'], ['no', 'No'], ['unsure', 'Not sure']),
    },
    stairs: {
      kind: 'number',
      label: 'How many stairs, if any?',
      help: 'Leave it empty if no stairs are included.',
      unit: 'count',
      integer: true,
      min: 1,
      max: 60,
    },
    furniture: {
      kind: 'select',
      label: 'What about the furniture?',
      options: options(['cleared', 'The rooms will be cleared before fitting'], ['help', 'We’d like help moving furniture'], ['heavy', 'There are heavy or awkward pieces, such as a piano']),
    },
    supply: {
      kind: 'select',
      label: 'Supply and fit, or fit only?',
      options: options(['supply', 'Please supply and fit'], ['fit-only', 'We have the flooring, or will buy it'], ['advice', 'We’d like help choosing']),
    },
    access: {
      kind: 'multiSelect',
      label: 'Anything about getting in?',
      options: options(['upstairs', 'An upstairs flat with no lift'], ['parking', 'No parking close by'], ['pets', 'Pets at home'], ['living-in', 'We will be living there during the work']),
    },
    timing: {
      kind: 'select',
      label: 'When are you hoping for the work?',
      help: 'A preference to plan around — not a booking.',
      options: options(['soon', 'In the next month'], ['later', 'In one to three months'], ['fixed', 'By a fixed date (tell us in the notes)'], ['flexible', 'I’m flexible']),
    },
  },
  services: [
    {
      slug: 'wood-flooring',
      name: 'Wood flooring',
      summary: 'Solid and engineered boards and parquet, in straight rows or a pattern.',
      description:
        'Wood floors fitted to suit the room and what is under it. The subfloor is checked for level and moisture first, the boards are left to settle in the room where the maker says so, and expansion gaps, thresholds and door trims are planned before the first board goes down.\n\n- Engineered and solid boards\n- Parquet blocks: herringbone and chevron\n- Fitting over underfloor heating, where the flooring allows it\n- Stair treads and nosings\n- Skirting, beading and threshold strips',
      priceNote: 'Quoted after measuring',
      questions: ['rooms', 'area', 'wood_type', 'laying_pattern', 'supply', 'current_floor', 'subfloor', 'old_tiles', 'heating', 'stairs', 'furniture', 'timing'],
    },
    {
      slug: 'laminate-and-vinyl',
      name: 'Laminate and luxury vinyl',
      summary: 'Laminate, click and glue-down luxury vinyl, and sheet vinyl for kitchens and bathrooms.',
      description:
        'Hard-wearing floors for busy rooms. Most of the work is in what goes under them: a level, dry, clean subfloor, the right underlay or a ply or latex base, and neat cuts around frames and pipes.\n\n- Laminate boards\n- Luxury vinyl tiles and planks, click or glued down\n- Sheet vinyl\n- Herringbone and tile-effect layouts\n- Underlay, levelling and trims',
      priceNote: 'Quoted after measuring',
      questions: ['rooms', 'area', 'vinyl_kind', 'laying_pattern', 'supply', 'current_floor', 'subfloor', 'old_tiles', 'heating', 'stairs', 'furniture', 'timing'],
    },
    {
      slug: 'carpet-fitting',
      name: 'Carpet fitting',
      summary: 'Bedrooms, stairs and landings, fitted on new underlay with tidy joins and edges.',
      description:
        'Carpet stretched and fitted properly, so it lies flat and wears evenly: new grippers where needed, underlay suited to the carpet, joins placed where they will not be walked across, and neat finishes at doorways and on the stairs.\n\n- Rooms, stairs and landings\n- Underlay and gripper\n- Stair runners\n- Door bars and thresholds',
      priceNote: 'Quoted after measuring',
      questions: ['rooms', 'area', 'carpet_choice', 'underlay', 'stairs', 'current_floor', 'old_tiles', 'furniture', 'access', 'timing'],
    },
    {
      slug: 'tile-and-stone',
      name: 'Tile and stone floors',
      summary: 'Porcelain, ceramic and natural stone for kitchens, halls and bathrooms.',
      description:
        'Tiled floors set out from the middle of the room so the cuts fall evenly at the edges. The base is checked and prepared for the tile chosen — timber floors usually need boarding first — and large or stone tiles get the adhesive and grout the maker specifies.\n\n- Porcelain and ceramic tiles\n- Natural stone\n- Patterned and encaustic-style tiles\n- Grid, brick-bond and herringbone layouts\n- Over underfloor heating, where suitable',
      priceNote: 'Quoted after a visit',
      questions: ['rooms', 'area', 'tile_material', 'tile_size', 'laying_pattern', 'supply', 'current_floor', 'subfloor', 'old_tiles', 'heating', 'furniture', 'timing'],
    },
    {
      slug: 'floor-sanding',
      name: 'Floor sanding and finishing',
      summary: 'Old boards and parquet sanded back, repaired and given a new finish.',
      description:
        'Existing wooden floors brought back: loose boards fixed, gaps filled where it suits the floor, the old coating sanded away with dust-extracted machines, then a lacquer, hard-wax oil or colour chosen with you on a test patch.\n\n- Pine floorboards and hardwood\n- Parquet repairs and re-sanding\n- Gap filling\n- Lacquer, oil and stained finishes',
      priceNote: 'Quoted after a visit',
      questions: ['rooms', 'area', 'sand_wood', 'sand_condition', 'sand_finish', 'stairs', 'furniture', 'access', 'timing'],
    },
    {
      slug: 'subfloor-preparation',
      name: 'Subfloor preparation',
      summary: 'Levelling, boarding and repairs — the part of a floor you never see.',
      description:
        'Most floor problems start underneath. Before a new floor, or on its own: uneven floors levelled, creaking boards fixed down, sheets of ply laid over old boards, old coverings and adhesive lifted, and new screed checked for moisture before anything is laid on it.\n\n- Levelling compound\n- Plywood overlay\n- Fixing loose and creaking boards\n- Lifting old coverings and adhesive\n- Moisture checks on screed',
      priceNote: 'Quoted after a visit',
      questions: ['rooms', 'area', 'prep_issues', 'current_floor', 'subfloor', 'old_tiles', 'heating', 'timing'],
    },
  ],
});

export default niche;
