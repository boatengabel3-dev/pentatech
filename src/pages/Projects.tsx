import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useContent } from '../context/Content';
import { Img, PageHero, Reveal, pad } from '../components/ui';

export default function Projects() {
  const { block, list } = useContent();
  const projects = list('projects');
  const [filter, setFilter] = useState('All');

  const statuses = useMemo(
    () => ['All', ...Array.from(new Set(projects.map((p) => p.status as string).filter(Boolean)))],
    [projects],
  );
  const shown = filter === 'All' ? projects : projects.filter((p) => p.status === filter);

  return (
    <>
      <PageHero index="01" label="Portfolio" title={block('projects.title')} intro={block('projects.intro')} />
      <section className="section">
        <div className="wrap">
          {statuses.length > 2 && (
            <div className="filter-bar" role="tablist" aria-label="Filter projects by status">
              {statuses.map((s) => (
                <button
                  key={s}
                  role="tab"
                  aria-selected={filter === s}
                  className={`filter-tab ${filter === s ? 'is-active' : ''}`}
                  onClick={() => setFilter(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          )}
          {shown.length === 0 ? (
            <p className="muted">No projects to show yet.</p>
          ) : (
            <div className="cards cards--formal">
              {shown.map((p, i) => (
                <Reveal key={p.id} delay={(i % 2) * 0.08}>
                  <Link to={`/projects/${p.id}`} className="card">
                    <div
                      className={`card__media ${p.imageFit === 'contain' ? 'card__media--contain' : ''}`}
                      style={p.imageBg ? { background: p.imageBg as string } : undefined}
                    >
                      <Img src={p.image as string} alt={p.title as string} seed={p.title as string} />
                    </div>
                    <div className="card__meta-line">
                      <span>{p.category}</span>
                      {p.status ? (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{p.status}</span>
                        </>
                      ) : null}
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{p.year}</span>
                    </div>
                    <div className="card__body">
                      <div>
                        <h3 className="h3">{p.title}</h3>
                        <p>{p.summary}</p>
                      </div>
                      <span className="card__index tabular-nums">{pad(i + 1)}</span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
