// Strake's colours.
//  - ACCENTS colour buttons and links on the light (ash) ground. Every one
//    keeps ash text readable on it and stays readable as text on ash and on
//    white (WCAG AA, 4.5:1 or more; measured ratios beside each). The owner
//    picks one in the dashboard and cannot pick anything else.
//  - The timber tones of the Pattern Floor are drawing colours (SVG fills),
//    never text, so they are not part of the owner's choice.

export const ACCENTS = [
  { value: '#2c4f86', label: 'Cobalt' }, // 7.02:1 on ash, 8.17:1 on white
  { value: '#2f5d4a', label: 'Bottle green' }, // 6.47:1, 7.54:1
  { value: '#7b3f22', label: 'Umber' }, // 7.00:1, 8.15:1
  { value: '#1f5560', label: 'Petrol' }, // 7.14:1, 8.31:1
  { value: '#5b3a5e', label: 'Damson' }, // 8.15:1, 9.50:1
] as const;

export const DEFAULT_ACCENT = ACCENTS[0].value;

/** A darker shade of an approved accent for hover and pressed states. */
export function accentHover(value: string): string {
  const n = parseInt(value.slice(1), 16);
  const ch = (shift: number) => Math.round(((n >> shift) & 255) * 0.8);
  return `#${[16, 8, 0].map((s) => ch(s).toString(16).padStart(2, '0')).join('')}`;
}
