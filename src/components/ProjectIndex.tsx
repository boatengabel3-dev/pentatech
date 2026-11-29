import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import type { Data } from '../lib/types';
import { EASE, Img, pad } from './ui';

type P = Data & { id: string };

/** Editorial project list; a cover image follows the cursor on hover (desktop). */
export function ProjectIndex({ projects }: { projects: P[] }) {
  const [hover, setHover] = useState<P | null>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 220, damping: 26, mass: 0.6 });
  const y = useSpring(my, { stiffness: 220, damping: 26, mass: 0.6 });

  return (
    <div
      className="index"
      onMouseMove={(e) => {
        mx.set(e.clientX + 28);
        my.set(e.clientY - 120);
      }}
      onMouseLeave={() => setHover(null)}
    >
      {projects.map((p, i) => (
        <Link key={p.id} to={`/projects/${p.id}`} className="row" onMouseEnter={() => setHover(p)}>
          <span className="idx">{pad(i + 1)}</span>
          <span className="row__title">{p.title}</span>
          <span className="row__meta mono">
            <span>{p.category}</span>
            <span>{p.status}</span>
            <span>{p.year}</span>
          </span>
        </Link>
      ))}
      <motion.div className="preview" style={{ x, y }} animate={{ opacity: hover ? 1 : 0, scale: hover ? 1 : 0.9 }} transition={{ duration: 0.3, ease: EASE }}>
        {hover ? <Img key={hover.id} src={hover.image as string} seed={hover.title as string} /> : null}
      </motion.div>
    </div>
  );
}
