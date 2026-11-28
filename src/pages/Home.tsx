import { useState } from 'react';
import { Link } from 'react-router-dom';
import { HeroArt, Monogram } from '../components/Art';
import { TeamProfileModal, type SelectedTeamMember } from '../components/TeamProfileModal';
import { useContent } from '../context/Content';
import { MEDIA } from '../lib/media';
import { Arrow, Clock, Eyebrow, Img, Reveal, SectionHead, SmartLink, Words, pad } from '../components/ui';

export default function Home() {
  const { block, list } = useContent();
  const [selectedMember, setSelectedMember] = useState<SelectedTeamMember | null>(null);
  const metrics = list('metrics');
  const projects = list('projects');
  const team = list('team');
  const featured = projects.filter((p) => p.featured);
  const showcase = (featured.length ? featured : projects).slice(0, 4);
  const flowUnit = team.length >= 4 ? team : [...team, ...team];

  const directory = [
    {
      num: '01',
      title: 'Work & Systems',
      description: 'Live engineering platforms across education, agricultural finance, autonomous logistics, and clean energy.',
      to: '/projects',
      cta: 'View Portfolio',
    },
    {
      num: '02',
      title: 'Research Frontiers',
      description: 'Eight active deeptech disciplines spanning applied AI, distributed systems, climate hardware, and R&D.',
      to: '/innovation',
      cta: 'Explore Innovation',
    },
    {
      num: '03',
      title: 'Honours & Citations',
      description: 'Continental awards, institutional recognitions, and intellectual property milestones.',
      to: '/achievements',
      cta: 'View Achievements',
    },
    {
      num: '04',
      title: 'Chapters & Fellowship',
      description: 'Regional engineering laboratories, maker hubs, and technical residency fellowships across Africa.',
      to: '/community',
      cta: 'Explore Community',
    },
  ];

  return (
    <>
      {/* ------------------------------------------------ Hero */}
      <section className="hero">
        <div className="hero__bg">
          <Img
            src={block('home.hero.image') || MEDIA.heroHeadquarters}
            alt="PentaTech research headquarters at dusk"
            fallback={<HeroArt />}
            priority
          />
        </div>
        <div className="wrap hero__content">
          <div className="hero__header">
            <Eyebrow>{block('home.hero.eyebrow')}</Eyebrow>
            <h1 className="display hero__title">
              {block('home.hero.title')}
              <span className="hero__hl">{block('home.hero.highlight')}</span>
            </h1>
          </div>
          <div className="hero__row">
            <p className="hero__sub">{block('home.hero.subtitle')}</p>
            <div className="hero__ctas">
              <SmartLink to={block('home.hero.cta1Link') || '/projects'} className="btn btn--gold">
                {block('home.hero.cta1')} <Arrow />
              </SmartLink>
              <SmartLink to={block('home.hero.cta2Link') || '/innovation'} className="link-arrow">
                {block('home.hero.cta2')} <Arrow up />
              </SmartLink>
            </div>
            <Clock label={block('site.location')} />
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ Institutional Metrics */}
      {metrics.length > 0 && (
        <div className="metrics">
          {metrics.map((m) => (
            <div key={m.id} className="metric">
              <b className="tabular-nums">{m.value}</b>
              <span className="meta-label">{m.label}</span>
            </div>
          ))}
        </div>
      )}

      {/* ------------------------------------------------ 01. Executive Profile */}
      <section className="section">
        <div className="wrap">
          <div className="editorial-split">
            <div className="editorial-split__copy">
              <Eyebrow n="01">{block('home.intro.label')}</Eyebrow>
              <p className="statement" style={{ marginTop: '1.5rem' }}>
                {block('home.intro.statement')}
              </p>
              <div style={{ marginTop: '2.2rem' }}>
                <Link to="/about" className="link-arrow">
                  {block('home.intro.link')} <Arrow up />
                </Link>
              </div>
            </div>
            <Reveal>
              <figure className="editorial-figure">
                <div className="editorial-figure__frame">
                  <Img
                    src={block('about.profile.image') || MEDIA.researchLab}
                    alt="Senior engineers examining aerospace hardware and circuit schematics"
                    seed="pentatech lab"
                  />
                </div>
                <figcaption>
                  Fig. 01 — Systems and Autonomous Hardware Laboratory, Accra Innovation Campus.
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ 02. Selected Work Preview */}
      {showcase.length > 0 && (
        <section className="section section--alt">
          <div className="wrap">
            <SectionHead
              n="02"
              label={block('home.work.label')}
              title={block('home.work.title')}
              body={block('home.work.body')}
              to="/projects"
              toLabel="View all work"
            />
            <div className="cards cards--formal">
              {showcase.map((p, i) => (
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
                      <span aria-hidden="true">·</span>
                      <span>{p.status}</span>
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
          </div>
        </section>
      )}

      {/* ------------------------------------------------ 03. Institutional Directory (Separated Pages) */}
      <section className="section">
        <div className="wrap">
          <SectionHead
            n="03"
            label="Explore PentaTech"
            title="Institutional divisions and public archives"
            body="Navigate directly to dedicated sections covering our deployed work, research pillars, honours, and continental fellowship."
          />
          <div className="cells">
            {directory.map((item) => (
              <Link key={item.to} to={item.to} className="cell">
                <span className="num tabular-nums">{item.num}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <span className="cell__cta">
                    {item.cta} <Arrow up />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ 04. Team Lineup Flow */}
      {team.length > 0 && (
        <section className="section section--alt team-flow-section" aria-label="Team lineup">
          <div className="wrap">
            <SectionHead
              n="04"
              label="Leadership & Fellows"
              title="The architects behind *PentaTech*"
              body="Multidisciplinary directors and principal fellows leading our AI, robotics, clean energy, and financial infrastructure laboratories. Select any profile to read their full biography, contributions, and contact details."
              to="/about"
              toLabel="About the collective"
            />
          </div>
          <div className={`team-flow ${selectedMember ? 'team-flow--paused' : ''}`}>
            <div className="team-flow__track">
              {[0, 1].map((copyIdx) => (
                <div key={copyIdx} className="team-flow__group" aria-hidden={copyIdx === 1}>
                  {flowUnit.map((m, idx) => {
                    const displayIdx = (idx % team.length) + 1;
                    return (
                      <button
                        key={`${copyIdx}-${m.id}-${idx}`}
                        type="button"
                        className="team-card team-card--interactive"
                        tabIndex={copyIdx === 1 ? -1 : undefined}
                        onClick={() => setSelectedMember({ member: m, index: displayIdx })}
                        aria-label={`Open profile for ${m.name as string}, ${m.role as string}`}
                      >
                        <div className="team-card__media">
                          <Img
                            src={m.avatar as string}
                            alt={copyIdx === 0 ? `${m.name as string} — ${m.role as string}` : ''}
                            fallback={<Monogram name={m.name as string} />}
                          />
                        </div>
                        <div className="team-card__body">
                          <div className="team-card__meta">
                            <span>{(m.department as string) || 'Engineering Fellow'}</span>
                            <span className="team-card__idx tabular-nums">{pad(displayIdx)}</span>
                          </div>
                          <h3 className="team-card__name">{m.name}</h3>
                          <p className="team-card__role">{m.role}</p>
                          {m.bio ? <p className="team-card__bio">{m.bio}</p> : null}
                          <div className="team-card__foot">
                            <span className="team-card__portfolio">
                              View Full Profile <Arrow up />
                            </span>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
          <TeamProfileModal selected={selectedMember} onClose={() => setSelectedMember(null)} />
        </section>
      )}

      {/* ------------------------------------------------ Closing Inquiry */}
      <section className="cta">
        <div className="wrap">
          <Words text={block('home.cta.title')} className="display" />
          <p>{block('home.cta.body')}</p>
          <div className="cta__btns">
            <Link to="/join" className="btn btn--gold">
              {block('home.cta.button1')} <Arrow />
            </Link>
            <Link to="/contact" className="btn">
              {block('home.cta.button2')} <Arrow />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
