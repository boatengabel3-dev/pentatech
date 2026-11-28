import { useEffect, useState, type ReactNode, type CSSProperties } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Art } from './Art';

export const EASE = [0.22, 1, 0.36, 1] as const;

export function Arrow({ up = false }: { up?: boolean }) {
  return (
    <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
      {up ? <path d="M3 11L11 3M5 3h6v6" /> : <path d="M1 7h12M8 2l5 5-5 5" />}
    </svg>
  );
}

/** Fade + rise when scrolled into view. */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
  style,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-8% 0px' }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/** Splits "plain *emphasised* text" into word tokens. */
function tokens(text: string): { word: string; em: boolean }[] {
  const out: { word: string; em: boolean }[] = [];
  text.split(/(\*[^*]+\*)/g).forEach((seg) => {
    if (!seg) return;
    const em = seg.startsWith('*') && seg.endsWith('*') && seg.length > 2;
    const clean = em ? seg.slice(1, -1) : seg;
    clean
      .split(/\s+/)
      .filter(Boolean)
      .forEach((word) => out.push({ word, em }));
  });
  return out;
}

/** Strips the *emphasis* markers: for places that need plain text. */
export const plain = (text: string) => text.replace(/\*/g, '');

/** Masked word-by-word headline reveal. Wrap words in *stars* for italic gold emphasis. */
export function Words({
  text,
  as: Tag = 'h2',
  className = 'h2',
  delay = 0,
  immediate = false,
}: {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p';
  className?: string;
  delay?: number;
  immediate?: boolean;
}) {
  const list = tokens(text);
  const anim = immediate
    ? { animate: { y: '0%' } }
    : { whileInView: { y: '0%' }, viewport: { once: true, margin: '-8% 0px' } };
  return (
    <Tag className={`words ${className}`} aria-label={plain(text)}>
      {list.map((t, i) => (
        <span key={i} className="w" aria-hidden="true">
          <motion.span
            style={t.em ? { fontStyle: 'italic', color: 'var(--gold-soft)' } : undefined}
            initial={{ y: '110%' }}
            {...anim}
            transition={{ duration: 1, delay: delay + i * 0.045, ease: EASE }}
          >
            {t.word}
          </motion.span>
          {i < list.length - 1 ? ' ' : ''}
        </span>
      ))}
    </Tag>
  );
}

export function Eyebrow({ n, children }: { n?: string; children: ReactNode }) {
  return (
    <span className="eyebrow mono">
      {n ? <b>{n}</b> : null}
      <span>{children}</span>
    </span>
  );
}

/** Image that fades in once loaded and hides itself if the URL is broken. */
export function Img({
  src,
  alt = '',
  className,
  seed,
  fallback,
}: {
  src?: string;
  alt?: string;
  className?: string;
  /** when there is no (working) image, draw generated artwork from this seed */
  seed?: string;
  /** or show this node instead */
  fallback?: ReactNode;
}) {
  const [state, setState] = useState<'loading' | 'ok' | 'err'>('loading');
  useEffect(() => setState('loading'), [src]);
  if (!src || state === 'err') {
    if (fallback) return <>{fallback}</>;
    return seed ? <Art seed={seed} /> : null;
  }
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onLoad={() => setState('ok')}
      onError={() => setState('err')}
      style={{ opacity: state === 'ok' ? 1 : 0, transition: 'opacity .8s ease' }}
    />
  );
}

export function Marquee({ items }: { items: string[] }) {
  if (items.length === 0) return null;
  const row = items.map((t, i) => <span key={i}>{t}</span>);
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {row}
        {row}
      </div>
    </div>
  );
}

export function PageHero({ index, label, title, intro }: { index: string; label: string; title: string; intro?: string }) {
  return (
    <header className="page-hero">
      <div className="wrap">
        <Eyebrow n={index}>{label}</Eyebrow>
        <Words text={title} as="h1" className="display" immediate />
        {intro ? (
          <Reveal delay={0.35}>
            <p className="lead">{intro}</p>
          </Reveal>
        ) : null}
      </div>
    </header>
  );
}

export function SectionHead({
  n,
  label,
  title,
  body,
  to,
  toLabel,
}: {
  n: string;
  label: string;
  title: string;
  body?: string;
  to?: string;
  toLabel?: string;
}) {
  return (
    <div className="section__head">
      <div>
        <Eyebrow n={n}>{label}</Eyebrow>
        <Words text={title} />
      </div>
      <Reveal delay={0.15}>
        {body ? <p>{body}</p> : null}
        {to ? (
          <Link to={to} className="link-arrow" style={{ marginTop: '1.4rem' }}>
            {toLabel ?? 'View all'} <Arrow up />
          </Link>
        ) : null}
      </Reveal>
    </div>
  );
}

/** Live clock for a time zone, e.g. Accra. */
export function Clock({ zone = 'Africa/Accra', label }: { zone?: string; label: string }) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(t);
  }, []);
  let time = '';
  try {
    time = now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: zone });
  } catch {
    time = now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
  }
  return (
    <span className="mono" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.7rem' }}>
      <span className="dot" />
      {label} — {time}
    </span>
  );
}

/** Internal links use the router; external ones open in a new tab. */
export function SmartLink({
  to,
  className,
  children,
  onClick,
}: {
  to: string;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
}) {
  if (/^https?:\/\//i.test(to) || to.startsWith('mailto:') || to.startsWith('tel:')) {
    return (
      <a href={to} className={className} target="_blank" rel="noopener noreferrer" onClick={onClick}>
        {children}
      </a>
    );
  }
  return (
    <Link to={to || '/'} className={className} onClick={onClick}>
      {children}
    </Link>
  );
}

export const asList = (v: unknown): string[] => (Array.isArray(v) ? (v as string[]) : []);
export const pad = (n: number) => String(n).padStart(2, '0');
