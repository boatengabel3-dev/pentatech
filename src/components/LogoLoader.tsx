import { useEffect, useId, useState } from 'react';

export function LogoLoader({
  label = 'Loading',
  fullscreen = false,
  fading = false,
  loop = !fullscreen,
}: {
  label?: string;
  fullscreen?: boolean;
  fading?: boolean;
  loop?: boolean;
}) {
  const rawId = useId();
  const maskId = `pt-circular-mask-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`;

  return (
    <div
      className={[
        'logo-loader',
        fullscreen ? 'logo-loader--screen' : 'logo-loader--inline',
        loop ? 'is-loop' : 'is-once',
        fading ? 'is-fading' : '',
      ]
        .filter(Boolean)
        .join(' ')}
      role="status"
      aria-live="polite"
      aria-label={label}
    >
      <div className="logo-loader__stage">
        <span className="logo-loader__glow" aria-hidden="true" />
        <svg
          className="logo-loader__svg"
          viewBox="0 0 160 160"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <mask id={maskId}>
              <rect x="0" y="0" width="160" height="160" fill="black" />
              <circle
                className="logo-loader__wipe"
                cx="80"
                cy="80"
                r="42"
                stroke="white"
                strokeWidth="84"
                fill="none"
                transform="rotate(-90 80 80)"
              />
            </mask>
          </defs>

          {/* Subtle radial blueprint axes aligned with the 5-fold emblem */}
          <g className="logo-loader__guides">
            <circle cx="80" cy="80" r="68" stroke="currentColor" strokeOpacity="0.14" strokeWidth="1" />
            <line x1="80" y1="12" x2="80" y2="24" stroke="var(--gold)" strokeOpacity="0.45" strokeWidth="1" />
            <line x1="144.67" y1="58.99" x2="133.26" y2="62.7" stroke="var(--gold)" strokeOpacity="0.45" strokeWidth="1" />
            <line x1="119.97" y1="135.01" x2="112.92" y2="125.3" stroke="var(--gold)" strokeOpacity="0.45" strokeWidth="1" />
            <line x1="40.03" y1="135.01" x2="47.08" y2="125.3" stroke="var(--gold)" strokeOpacity="0.45" strokeWidth="1" />
            <line x1="15.33" y1="58.99" x2="26.74" y2="62.7" stroke="var(--gold)" strokeOpacity="0.45" strokeWidth="1" />
          </g>

          {/* Outer gold circular stroke drawing from 12 o'clock clockwise */}
          <circle
            className="logo-loader__ring-draw"
            cx="80"
            cy="80"
            r="68"
            stroke="var(--gold)"
            strokeWidth="1.5"
            strokeLinecap="round"
            transform="rotate(-90 80 80)"
          />

          {/* Official PentaTech emblem constructing itself clockwise from scratch */}
          <image
            href="/pentatech-emblem.png"
            x="24"
            y="24"
            width="112"
            height="112"
            preserveAspectRatio="xMidYMid meet"
            mask={`url(#${maskId})`}
            className="logo-loader__img"
          />

          {/* Leading sweeping tracer along the circular draw angle */}
          <g className="logo-loader__tracer">
            <line
              x1="80"
              y1="26"
              x2="80"
              y2="12"
              stroke="var(--gold-soft)"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
            <circle cx="80" cy="12" r="2.2" fill="var(--gold-soft)" />
          </g>
        </svg>
      </div>
    </div>
  );
}

/** Smooth initial circular logo construction sequence on site entry. */
export function BootLoader({ contentLoading }: { contentLoading: boolean }) {
  const [minElapsed, setMinElapsed] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return true;
    }
    return false;
  });
  const [fading, setFading] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (minElapsed) return;
    const t = window.setTimeout(() => setMinElapsed(true), 1250);
    return () => window.clearTimeout(t);
  }, [minElapsed]);

  useEffect(() => {
    if (!minElapsed || contentLoading) return;
    setFading(true);
    const t = window.setTimeout(() => setDone(true), 380);
    return () => window.clearTimeout(t);
  }, [minElapsed, contentLoading]);

  if (done) return null;

  return <LogoLoader fullscreen loop={false} fading={fading} label="Loading PentaTech" />;
}
