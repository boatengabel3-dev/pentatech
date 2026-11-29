import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useContent } from '../context/Content';
import { Monogram } from '../components/Art';
import { TeamProfileModal, type SelectedTeamMember } from '../components/TeamProfileModal';
import { Arrow, Eyebrow, Img, PageHero, Reveal, SmartLink, Words, pad } from '../components/ui';

export default function About() {
  const { block, list } = useContent();
  const [selectedMember, setSelectedMember] = useState<SelectedTeamMember | null>(null);
  const values = list('values');
  const milestones = list('milestones');
  const team = list('team');

  return (
    <>
      <PageHero index="04" label="About" title={block('about.title')} intro={block('about.intro')} />

      <section className="section">
        <div className="wrap two">
          <div>
            <Eyebrow n="01">{block('about.profile.label')}</Eyebrow>
            <Words text={block('about.profile.title')} className="h2" />
            <Reveal>
              <p className="lead" style={{ marginTop: '2rem' }}>
                {block('about.profile.p1')}
              </p>
              <p className="muted" style={{ marginTop: '1.2rem', maxWidth: '40rem' }}>
                {block('about.profile.p2')}
              </p>
              <Link to="/join" className="btn btn--gold" style={{ marginTop: '2.2rem' }}>
                Join our collective <Arrow />
              </Link>
            </Reveal>
          </div>
          <Reveal>
            <figure className="photo" style={{ margin: 0 }}>
              <Img src={block('about.profile.image')} alt="Pentatech research hub" seed="pentatech about" />
              <figcaption>
                <span className="mono muted" style={{ display: 'block' }}>
                  Headquarters
                </span>
                {block('site.address')}
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      <section className="section section--alt">
        <div className="wrap">
          <div className="mv">
            <div>
              <Eyebrow n="02">Our mission</Eyebrow>
              <Reveal>
                <p className="statement">{block('about.mission')}</p>
              </Reveal>
            </div>
            <div>
              <Eyebrow n="03">Our vision</Eyebrow>
              <Reveal>
                <p className="statement">{block('about.vision')}</p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {values.length > 0 && (
        <section className="section">
          <div className="wrap">
            <div className="section__head">
              <div>
                <Eyebrow n="04">Ethos</Eyebrow>
                <Words text="Core values driving our *engineering culture*" />
              </div>
              <Reveal>
                <p>{block('about.values.body')}</p>
              </Reveal>
            </div>
            <div className="cells">
              {values.map((v, i) => (
                <div key={v.id} className="cell" style={{ minHeight: '16rem' }}>
                  <span className="num mono">{pad(i + 1)}</span>
                  <div>
                    <h3>{v.title}</h3>
                    <p>{v.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {milestones.length > 0 && (
        <section className="section section--alt">
          <div className="wrap">
            <div className="section__head">
              <div>
                <Eyebrow n="05">Chronology</Eyebrow>
                <Words text="The path of *continuous breakthroughs*" />
              </div>
            </div>
            <div className="tl">
              {milestones.map((m) => (
                <Reveal key={m.id} className="tl__row">
                  <div className="year">{m.year}</div>
                  <h4>{m.title}</h4>
                  <p>{m.description}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {team.length > 0 && (
        <section className="section">
          <div className="wrap">
            <div className="section__head">
              <div>
                <Eyebrow n="06">Fellows & leads</Eyebrow>
                <Words text="The architects behind the *frontier systems*" />
              </div>
            </div>
            <div className="team">
              {team.map((m, i) => (
                <Reveal key={m.id} delay={(i % 4) * 0.08} className="member">
                  <div className="photo">
                    <Img src={m.avatar as string} alt={m.name as string} fallback={<Monogram name={m.name as string} />} />
                  </div>
                  <h4>{m.name}</h4>
                  <span className="mono" style={{ color: 'var(--gold)' }}>
                    {m.role}
                  </span>
                  {typeof m.bio === 'string' && m.bio.trim() && !/^replace this sample/i.test(m.bio.trim()) ? (
                    <p>{m.bio}</p>
                  ) : null}
                  <div className="socials mono">
                    <button
                      type="button"
                      className="member__profile-btn"
                      onClick={() => setSelectedMember({ member: m, index: i + 1 })}
                    >
                      Profile
                    </button>
                    {m.portfolio ? (
                      <SmartLink to={m.portfolio as string}>Portfolio</SmartLink>
                    ) : null}
                    {m.linkedin ? (
                      <a href={m.linkedin as string} target="_blank" rel="noopener noreferrer">
                        LinkedIn
                      </a>
                    ) : null}
                    {m.github ? (
                      <a href={m.github as string} target="_blank" rel="noopener noreferrer">
                        GitHub
                      </a>
                    ) : null}
                    {m.x ? (
                      <a href={m.x as string} target="_blank" rel="noopener noreferrer">
                        X
                      </a>
                    ) : null}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
          <TeamProfileModal selected={selectedMember} onClose={() => setSelectedMember(null)} />
        </section>
      )}
    </>
  );
}
