import { useHref, useSite } from '../site/context';
import { image, text } from '../site/model';
import { PHOTOS } from '../site/photos.generated';
import { MediaPicture } from './Picture';

/** "Floors, laid *by pattern.*" → the asterisked words in italic. */
export function Headline({ text: value }: { text: string }) {
  const parts = value.split(/(\*[^*]+\*)/g).filter(Boolean);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith('*') && part.endsWith('*') && part.length > 2 ? <em key={i}>{part.slice(1, -1)}</em> : <span key={i}>{part}</span>,
      )}
    </>
  );
}

function BundledHero() {
  const { env } = useSite();
  const wide = PHOTOS['hero-room'];
  const tall = PHOTOS['hero-room-tall'];
  const set = (id: string, widths: readonly number[], ext: string) => widths.map((w) => `${env.base}photos/${id}-${w}.${ext} ${w}w`).join(', ');
  return (
    <picture className="hero-picture">
      <source media="(max-width: 47.99em)" type="image/avif" srcSet={set('hero-room-tall', tall.widths, 'avif')} sizes="100vw" />
      <source media="(max-width: 47.99em)" type="image/webp" srcSet={set('hero-room-tall', tall.widths, 'webp')} sizes="100vw" />
      <source type="image/avif" srcSet={set('hero-room', wide.widths, 'avif')} sizes="(min-width: 90em) 860px, 60vw" />
      <source type="image/webp" srcSet={set('hero-room', wide.widths, 'webp')} sizes="(min-width: 90em) 860px, 60vw" />
      <img src={`${env.base}photos/hero-room-1024.webp`} alt={wide.alt} width={wide.width} height={wide.height} fetchPriority="high" decoding="async" />
    </picture>
  );
}

/** The material line under the headline: the trades as a row of swatch chips. */
const MATERIALS: Array<{ label: string; tone: string }> = [
  { label: 'Oak', tone: 'oak' },
  { label: 'Parquet', tone: 'parquet' },
  { label: 'Vinyl', tone: 'vinyl' },
  { label: 'Carpet', tone: 'carpet' },
  { label: 'Tile', tone: 'tile' },
  { label: 'Stone', tone: 'stone' },
];

export function Hero() {
  const { data } = useSite();
  const href = useHref();
  const v = data.values;
  const own = image(v, 'home.heroImage');
  const secondary = text(v, 'home.secondaryLabel');
  const secondaryLink = text(v, 'home.secondaryLink');
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-text">
        {text(v, 'home.eyebrow') ? <p className="eyebrow hero-eyebrow">{text(v, 'home.eyebrow')}</p> : null}
        <h1 id="hero-title" className="display hero-title">
          <Headline text={text(v, 'home.headline')} />
        </h1>
        {text(v, 'home.intro') ? <p className="hero-intro">{text(v, 'home.intro')}</p> : null}
        <div className="hero-actions">
          <a className="button button--accent button--large" href={href('/quote/')}>
            {text(v, 'home.primaryCta') || 'Request a quote'}
          </a>
          {secondary && secondaryLink ? (
            <a className="link-arrow" href={secondaryLink.startsWith('#') ? secondaryLink : href(secondaryLink)}>
              {secondary}
            </a>
          ) : null}
        </div>
        <ul className="swatch-line" aria-label="Floors we fit">
          {MATERIALS.map((m) => (
            <li key={m.tone}>
              <span className={`swatch swatch--${m.tone}`} aria-hidden="true" />
              {m.label}
            </li>
          ))}
        </ul>
      </div>
      <figure className="hero-figure">
        <div className="hero-frame">{own ? <MediaPicture image={own} sizes="(min-width: 90em) 860px, 60vw" priority className="hero-picture" /> : <BundledHero />}</div>
        {!own ? <figcaption className="hero-caption">Demonstration photograph · oak boards, straight rows</figcaption> : null}
      </figure>
    </section>
  );
}
