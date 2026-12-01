// The words, photos and choices the owner edits in the dashboard
// (/admin/ → Website). Every field has a default, so the website is complete
// before anything is edited — and every default is true of any flooring
// company: no business name, no town, no claim (the demo's Strake-and-Norwich
// words are in demo.ts). Bounded on purpose: the owner changes content, never
// the layout. Field ids are permanent — rename a label, never an id.
// See CUSTOMIZE.md for what each section controls.
import { defineSiteContent } from '@profitstudio/service-business-engine';
import { ACCENTS, DEFAULT_ACCENT } from './palette';

const patternNote = (id: string, label: string, text: string) => ({
  id: `patterns.${id}`,
  type: 'longText' as const,
  label,
  default: text,
  maxLength: 240,
  help: 'Leave empty to leave this pattern off the Pattern Floor.',
});

export const siteContent = defineSiteContent({
  sections: [
    {
      id: 'brand',
      label: 'Brand',
      description: 'Your logo and the accent colour of buttons and links. The business name, phone and email are in Settings.',
      fields: [
        { id: 'brand.logo', type: 'image', label: 'Logo', default: null, aspect: 'wide, transparent background', help: 'Optional. A wide PNG or WebP on a transparent background, at least 400 px wide. Without one, the business name is set as the wordmark.' },
        { id: 'brand.accent', type: 'color', label: 'Accent colour', default: DEFAULT_ACCENT, options: [...ACCENTS], help: 'Buttons and links. Every choice keeps text readable.' },
        { id: 'brand.descriptor', type: 'text', label: 'What you do, in a few words', default: 'Floors, fitted', maxLength: 40, required: true, help: 'Shown beside your name in the header.' },
      ],
    },
    {
      id: 'home',
      label: 'Home page — top',
      fields: [
        { id: 'home.eyebrow', type: 'text', label: 'Line above the headline', default: 'Wood · vinyl · carpet · tile', maxLength: 60, help: 'For example your trades and your town.' },
        { id: 'home.headline', type: 'text', label: 'Headline', default: 'Floors, laid *by pattern.*', maxLength: 70, required: true, help: 'Put a word or two between *asterisks* to set them in italic.' },
        { id: 'home.intro', type: 'longText', label: 'Introduction', default: 'Wood, laminate, luxury vinyl, carpet and tile, fitted on a floor that has been checked and prepared first — and measured before any price is given.', maxLength: 300 },
        { id: 'home.heroImage', type: 'image', label: 'Main photo', default: null, aspect: '16:9', help: 'Landscape, at least 2000 px wide: a finished floor of your own. Without one, the bundled demonstration photograph is shown.' },
        { id: 'home.primaryCta', type: 'text', label: 'Main button', default: 'Request a quote', maxLength: 30, required: true, help: 'Opens the request form.' },
        { id: 'home.secondaryLabel', type: 'text', label: 'Second link', default: 'Try a pattern', maxLength: 30 },
        { id: 'home.secondaryLink', type: 'link', label: 'Second link goes to', default: '#pattern-floor', allow: ['path', 'anchor'] },
      ],
    },
    {
      id: 'patterns',
      label: 'The Pattern Floor',
      description: 'The drawn room on the home page where visitors try laying patterns. The drawings are fixed; the words are yours. An empty note leaves that pattern out.',
      fields: [
        { id: 'patterns.show', type: 'toggle', label: 'Show the Pattern Floor', default: true },
        { id: 'patterns.title', type: 'text', label: 'Title', default: 'Try the floor in a pattern', maxLength: 60 },
        { id: 'patterns.intro', type: 'longText', label: 'Introduction', default: 'The same room, laid six ways. Choose a pattern to see how it runs, what it suits and what it asks of the fitter.', maxLength: 300 },
        patternNote('straight', 'Straight rows', 'Boards run the length of the room with the joints staggered. The quickest to lay and the least cutting; it suits wood, laminate and luxury vinyl alike.'),
        patternNote('herringbone', 'Herringbone', 'Short blocks meet at right angles in a zigzag. It is set out from a centre line, so it takes careful marking, more cuts at the walls and more spare blocks than straight rows.'),
        patternNote('chevron', 'Chevron', 'Blocks cut at an angle meet point to point in one continuous V. It needs blocks made for chevron, and like herringbone it is set out from the middle of the room.'),
        patternNote('brick', 'Brick bond', 'Rectangular tiles or planks offset by half a length, like brickwork. A calm layout for tiles and tile-effect vinyl; long tiles are often offset by a third instead.'),
        patternNote('grid', 'Grid', 'Square tiles in straight lines, set out so the cut tiles at opposite walls are the same size. It shows any wall that is out of square, which we measure first.'),
        patternNote('carpet', 'Fitted carpet', 'No pattern to set out, but the joins matter: we plan where the width of the roll falls so a seam never runs across a doorway or the middle of a room.'),
      ],
    },
    {
      id: 'homeSections',
      label: 'Home page — sections',
      fields: [
        { id: 'home.servicesTitle', type: 'text', label: 'Services: title', default: 'The sample rack', maxLength: 60 },
        { id: 'home.servicesIntro', type: 'longText', label: 'Services: introduction', default: 'Six kinds of floor work, from one hallway to a whole ground floor.', maxLength: 300 },
        { id: 'home.underTitle', type: 'text', label: 'Under the floor: title', default: 'A floor is only as good as what is under it.', maxLength: 80 },
        {
          id: 'home.underBody',
          type: 'longText',
          label: 'Under the floor: text',
          default:
            'Before anything is quoted we look at the subfloor: whether it is level, sound and dry, what it is made of, and what the old covering was stuck down with. Thin floors show every bump beneath them, and new screed has to dry out before anything goes on it.\n\nSome floor tiles and black adhesives laid before 2000 can contain asbestos. If an old floor might, we say so and have it checked before it is lifted — never guessed at.',
          maxLength: 900,
        },
        { id: 'home.workTitle', type: 'text', label: 'Projects: title', default: 'Floors we have laid', maxLength: 60 },
        { id: 'home.workIntro', type: 'longText', label: 'Projects: introduction', default: 'Rooms, stairs and halls, with the material and the pattern of each.', maxLength: 300 },
        { id: 'process.title', type: 'text', label: 'How a quote works: title', default: 'From a request to a fitted floor', maxLength: 60 },
        {
          id: 'process.steps',
          type: 'list',
          label: 'How a quote works: steps',
          itemLabel: 'Step',
          maxItems: 5,
          fields: [
            { id: 'title', type: 'text', label: 'Step', default: '', maxLength: 60, required: true },
            { id: 'body', type: 'longText', label: 'Explanation', default: '', maxLength: 300 },
          ],
          default: [
            { title: 'You tell us about the rooms', body: 'The request form takes a few minutes: the rooms, a rough area, what is down now and what you would like. It commits you to nothing.' },
            { title: 'We measure and look underneath', body: 'A visit to measure each room, check the subfloor and moisture, and see the doorways, stairs and thresholds.' },
            { title: 'You receive a written quotation', body: 'The material, the preparation the floor needs, the trims, furniture moving and the old floor’s removal — itemised, to read in your own time.' },
            { title: 'You decide', body: 'Nothing is booked or ordered until you accept the quotation.' },
          ],
        },
        { id: 'home.closingTitle', type: 'text', label: 'Closing: title', default: 'Tell us about the floor.', maxLength: 60 },
        { id: 'home.closingBody', type: 'longText', label: 'Closing: text', default: 'A request is not a booking. It starts the conversation; you decide once you have the quotation.', maxLength: 300 },
      ],
    },
    {
      id: 'about',
      label: 'About page',
      fields: [
        { id: 'about.title', type: 'text', label: 'Title', default: 'Fitters who start with the floor underneath.', maxLength: 80, required: true },
        { id: 'about.intro', type: 'longText', label: 'Introduction', default: 'We lay wood, laminate, luxury vinyl, carpet and tile in homes and small workplaces, and sand and refinish the wooden floors already there.', maxLength: 400 },
        {
          id: 'about.body',
          type: 'longText',
          label: 'Text',
          default:
            'Most of a good floor is decided before the flooring arrives: the measuring, the setting out, the levelling and the moisture check. We take the time those need and write them into the quotation, so you can see what you are paying for.\n\nWe can help you choose the material too — samples in your own light, and a straight answer about what will and will not suit a kitchen, a busy hall or a floor with underfloor heating.',
          maxLength: 2000,
        },
        { id: 'about.image', type: 'image', label: 'Photo', default: null, aspect: '4:3', help: 'Without one, the bundled demonstration photograph is shown.' },
        {
          id: 'about.principles',
          type: 'list',
          label: 'How we work',
          itemLabel: 'Principle',
          maxItems: 4,
          fields: [
            { id: 'title', type: 'text', label: 'Title', default: '', maxLength: 50, required: true },
            { id: 'body', type: 'longText', label: 'Text', default: '', maxLength: 300 },
          ],
          default: [
            { title: 'Measured, not guessed', body: 'Every room is measured before a price is given, and the spare material a pattern needs is shown in the quotation.' },
            { title: 'Subfloor first', body: 'Level, sound and dry before anything is laid — and if it is not, the quotation says what it needs and why.' },
            { title: 'Rooms left usable', body: 'Furniture moved and put back where agreed, dust extracted, offcuts and old flooring taken away.' },
          ],
        },
      ],
    },
    {
      id: 'areas',
      label: 'Service areas page',
      description: 'The list of areas itself is in Settings → Service areas.',
      fields: [
        { id: 'areas.title', type: 'text', label: 'Title', default: 'Where we fit floors', maxLength: 60, required: true },
        { id: 'areas.intro', type: 'longText', label: 'Introduction', default: 'If your street is not listed, ask anyway — we will tell you straight away whether we can help.', maxLength: 400 },
        { id: 'areas.image', type: 'image', label: 'Photo', default: null, aspect: '16:9', help: 'Without one, the bundled demonstration photograph is shown.' },
      ],
    },
    {
      id: 'contact',
      label: 'Contact page',
      description: 'Your phone number, email and address are in Settings → Business details.',
      fields: [
        { id: 'contact.intro', type: 'longText', label: 'Introduction', default: 'The quickest way to a quotation is the request form. For anything else, call or email.', maxLength: 300 },
        { id: 'contact.hours', type: 'text', label: 'When you answer', default: '', maxLength: 80, help: 'Optional, e.g. “Monday to Friday, 8 am to 5 pm”. Leave empty to hide it.' },
      ],
    },
    {
      id: 'faq',
      label: 'Questions and answers',
      fields: [
        { id: 'faq.title', type: 'text', label: 'Title', default: 'Questions', maxLength: 60 },
        {
          id: 'faq.items',
          type: 'list',
          label: 'Questions',
          itemLabel: 'Question',
          maxItems: 8,
          fields: [
            { id: 'question', type: 'text', label: 'Question', default: '', maxLength: 120, required: true },
            { id: 'answer', type: 'longText', label: 'Answer', default: '', maxLength: 600 },
          ],
          default: [
            { question: 'Is sending a request the same as booking?', answer: 'No. The form asks for a quotation. Nothing is booked or ordered until you have read the written quotation and accepted it.' },
            { question: 'Why do you need to measure if I already know the size?', answer: 'Rooms are rarely square, doorways and alcoves add up, and patterns need spare material. A rough figure helps us reply; the quotation is based on our own measurements.' },
            { question: 'Can you lay a floor over underfloor heating?', answer: 'Often, but not every floor suits every system. Tell us which heating you have and we will say which materials and fitting methods work with it, following the makers’ instructions.' },
            { question: 'Do you move the furniture?', answer: 'We can, if you ask in the request. Tell us about anything heavy or awkward — a piano, a large wardrobe — so we can plan for it.' },
            { question: 'What if the old floor might contain asbestos?', answer: 'Some floor tiles and black adhesives laid before 2000 can contain it. If an old floor might, we say so and arrange for it to be checked before anything is lifted. Please do not break or scrape it up yourself.' },
          ],
        },
      ],
    },
    {
      id: 'privacy',
      label: 'Privacy page',
      description: 'Check this text against how you actually handle requests before you publish.',
      fields: [
        {
          id: 'privacy.body',
          type: 'longText',
          label: 'Text',
          maxLength: 5000,
          default:
            'When you send a request through this website, we receive what you enter: your name, your email address and/or phone number, the area (and postcode, if you give it), your answers about the floor and any description. We use them only to reply to you and to prepare a quotation.\n\nYour request is stored in this website’s own database, which only the owners of the business can open after signing in. It is never sold or used for advertising.\n\nThis website does not use advertising or tracking cookies, and the request form does not save what you type in your browser.\n\nWe keep requests for as long as we need them to reply, to quote and to keep basic business records, then delete them. To see, correct or delete what we hold about you, contact us using the details on the Contact page.',
        },
      ],
    },
    {
      id: 'footer',
      label: 'Footer',
      fields: [
        { id: 'footer.note', type: 'text', label: 'Short line', default: 'Floors measured, prepared and fitted.', maxLength: 80 },
        { id: 'footer.legal', type: 'text', label: 'Legal line', default: '', maxLength: 160, help: 'Optional, e.g. your company name and registration number. Leave empty to hide it.' },
        { id: 'footer.instagram', type: 'link', label: 'Instagram address', default: '', allow: ['https'], help: 'Optional: https://www.instagram.com/…' },
        { id: 'footer.ownerLink', type: 'toggle', label: 'Show “Owner sign-in” in the footer', default: true },
      ],
    },
    {
      id: 'seo',
      label: 'Search engines',
      fields: [
        { id: 'seo.description', type: 'longText', label: 'Home page description', default: 'Flooring fitted for homes and small workplaces: wood and parquet, laminate and luxury vinyl, carpet, tile and stone, floor sanding and subfloor preparation.', maxLength: 300, help: 'What search results show under your name: one or two plain sentences.' },
      ],
    },
  ],
});

export default siteContent;
