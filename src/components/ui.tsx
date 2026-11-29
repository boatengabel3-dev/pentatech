import { useEffect, useRef, useState, Fragment, type ReactNode, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { Art } from './Art';

export const EASE = 'easeInOut' as const;

export function Arrow({ up = false }: { up?: boolean }) {
  return (
    <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.35" aria-hidden="true">
      {up ? <path d="M3 11L11 3M5 3h6v6" /> : <path d="M1 7h12M8 2l5 5-5 5" />}
    </svg>
  );
}

type ObserverEntryCb = () => void;
const observerCallbacks = new WeakMap<Element, ObserverEntryCb>();
let sharedObserver: IntersectionObserver | null = null;

function getSharedObserver(): IntersectionObserver | null {
  if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return null;
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const cb = observerCallbacks.get(entry.target);
            if (cb) {
              cb();
              observerCallbacks.delete(entry.target);
            }
            sharedObserver?.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -4% 0px' },
    );
  }
  return sharedObserver;
}

/** GPU-composited 0.50s ease-in-out reveal using a single shared IntersectionObserver. */
export function Reveal({
  children,
  delay = 0,
  className,
  style,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.98) {
      const raf = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(raf);
    }

    const obs = getSharedObserver();
    if (!obs) {
      setVisible(true);
      return;
    }

    observerCallbacks.set(el, () => setVisible(true));
    obs.observe(el);

    return () => {
      observerCallbacks.delete(el);
      obs.unobserve(el);
    };
  }, []);

  const mergedStyle: CSSProperties | undefined =
    delay > 0 ? { ...style, transitionDelay: `${Math.min(delay, 0.14)}s` } : style;

  return (
    <div
      ref={ref}
      className={['fly-in', visible ? 'is-visible' : '', className].filter(Boolean).join(' ')}
      style={mergedStyle}
    >
      {children}
    </div>
  );
}

/** Splits "plain *emphasised* text" into formatted spans. */
function tokens(text: string): { text: string; em: boolean }[] {
  const out: { text: string; em: boolean }[] = [];
  text.split(/(\*[^*]+\*)/g).forEach((seg) => {
    if (!seg) return;
    const em = seg.startsWith('*') && seg.endsWith('*') && seg.length > 2;
    out.push({ text: em ? seg.slice(1, -1) : seg, em });
  });
  return out;
}

/** Strips the *emphasis* markers for plain-text attributes. */
export const plain = (text: string) => text.replace(/\*/g, '');

/** Formal balanced editorial heading with ease-in-out fly-in animation. Wrap words in *stars* for italic brass emphasis. */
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
  const content = list.map((t, i) => (
    <Fragment key={i}>{t.em ? <em>{t.text}</em> : t.text}</Fragment>
  ));

  if (immediate) {
    return <Tag className={`words fly-in-now ${className}`}>{content}</Tag>;
  }

  return (
    <Reveal delay={delay}>
      <Tag className={`words ${className}`}>{content}</Tag>
    </Reveal>
  );
}

export function Eyebrow({ n, children }: { n?: string; children: ReactNode }) {
  return (
    <span className="eyebrow">
      {n ? <span className="eyebrow__num">{n}.</span> : null}
      <span>{children}</span>
    </span>
  );
}

/** Image with native lazy loading and a blurred placeholder that sharpens cleanly on load. */
export function Img({
  src,
  alt = '',
  className,
  seed,
  fallback,
  priority = false,
  style,
}: {
  src?: string;
  alt?: string;
  className?: string;
  seed?: string;
  fallback?: ReactNode;
  priority?: boolean;
  style?: CSSProperties;
}) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [err, setErr] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setErr(false);
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [src]);

  if (!src || err) {
    if (fallback) return <>{fallback}</>;
    return seed ? <Art seed={seed} /> : null;
  }

  return (
    <img
      ref={imgRef}
      src={src}
      alt={alt}
      className={['pt-img', loaded ? 'is-loaded' : 'is-loading', className].filter(Boolean).join(' ')}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      referrerPolicy="no-referrer"
      onLoad={() => setLoaded(true)}
      onError={() => setErr(true)}
      style={style}
    />
  );
}

export function Marquee({ items: _items }: { items: string[] }) {
  return null;
}

export function PageHero({
  index,
  label,
  title,
  intro,
}: {
  index: string;
  label: string;
  title: string;
  intro?: string;
}) {
  return (
    <header className="page-hero">
      <div className="wrap">
        <Eyebrow n={index}>{label}</Eyebrow>
        <Words text={title} as="h1" className="display" immediate />
        {intro ? <p className="lead">{intro}</p> : null}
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
      <div>
        {body ? <p>{body}</p> : null}
        {to ? (
          <Link to={to} className="link-arrow" style={{ marginTop: '1.25rem' }}>
            {toLabel ?? 'View all'} <Arrow up />
          </Link>
        ) : null}
      </div>
    </div>
  );
}

/** Quiet institutional time readout for headquarters zone (no pulsing decorative dots). */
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
    <span className="meta-quiet tabular-nums">
      {label} · {time} GMT
    </span>
  );
}

/** Internal links use the router; external ones open in a new tab. */
export function SmartLink({
  to,
  className,
  children,
  onClick,
  tabIndex,
}: {
  to: string;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
  tabIndex?: number;
}) {
  if (/^https?:\/\//i.test(to) || to.startsWith('mailto:') || to.startsWith('tel:')) {
    return (
      <a
        href={to}
        className={className}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
        tabIndex={tabIndex}
      >
        {children}
      </a>
    );
  }
  return (
    <Link to={to || '/'} className={className} onClick={onClick} tabIndex={tabIndex}>
      {children}
    </Link>
  );
}

export const asList = (v: unknown): string[] => (Array.isArray(v) ? (v as string[]) : []);
export const pad = (n: number) => String(n).padStart(2, '0');
