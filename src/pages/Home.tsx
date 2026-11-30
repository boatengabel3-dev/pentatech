import { Link } from 'react-router-dom';
import { HeroArt } from '../components/Art';
import { TeamShowcase } from '../components/TeamShowcase';
import { useContent } from '../context/Content';
import { MEDIA } from '../lib/media';
import { Arrow, Clock, Eyebrow, Img, Reveal, SectionHead, SmartLink, Words, pad } from '../components/ui';

export default function Home() {
  const { block, list } = useContent();
  const metrics = list('metrics');
  const projects = list('projects');
  const team = list('team');
  const members = list('members');
  const featured = projects.filter((p) => p.featured);
  const showcase = (featured.length ? featured : projects).slice(0, 4);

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

      {/* ------------------------------------------------ 03. Team Lineup Flow */}
      {team.length > 0 && (
        <section className="section team-flow-section" aria-label="Team lineup">
          <div className="wrap">
            <SectionHead
              n="03"
              label="Leadership & Fellows"
              title="The architects behind *PentaTech*"
              body="Multidisciplinary directors and principal fellows leading our AI, robotics, clean energy, and financial infrastructure laboratories. Select any fellow to inspect their full dossier."
              to="/about"
              toLabel="About the collective"
            />
          </div>
          <TeamShowcase team={team} />
        </section>
      )}

      {/* ------------------------------------------------ 04. Collective Members Flow */}
      {members.length > 0 && (
        <section className="section section--alt team-flow-section" aria-label="Collective members lineup">
          <div className="wrap">
            <SectionHead
              n="04"
              label={block('home.members.label')}
              title={block('home.members.title')}
              body={block('home.members.body')}
              to="/community"
              toLabel="Explore community"
            />
          </div>
          <TeamShowcase
            items={members}
            ariaLabel="Members lineup flow"
            profileLabel="Member Profile"
            fallbackDept="Collective Member"
            itemNoun="member"
          />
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
