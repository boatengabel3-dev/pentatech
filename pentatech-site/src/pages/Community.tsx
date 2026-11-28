import { Link } from 'react-router-dom';
import { useContent } from '../context/Content';
import { Arrow, Eyebrow, Img, PageHero, Reveal, Words, pad } from '../components/ui';

export default function Community() {
  const { block, list } = useContent();
  const chapters = list('chapters');
  const programs = list('programs');

  return (
    <>
      <PageHero index="05" label="Community" title={block('community.title')} intro={block('community.intro')} />

      {chapters.length > 0 && (
        <section className="section">
          <div className="wrap">
            <div className="section__head">
              <div>
                <Eyebrow n="01">Regional presence</Eyebrow>
                <Words text="Active innovation *chapters & labs*" />
              </div>
            </div>
            <div className="chapters">
              {chapters.map((c) => (
                <div key={c.id} className="chapter">
                  <div>
                    <span className="mono muted">{c.country}</span>
                    <h4>{c.city}</h4>
                    <p>{c.focus}</p>
                  </div>
                  <span className="count mono">{c.members}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {programs.length > 0 && (
        <section className="section section--alt">
          <div className="wrap">
            <div className="section__head">
              <div>
                <Eyebrow n="02">Programs</Eyebrow>
                <Words text="Accelerating talent through *intensive collaboration*" />
              </div>
              <Reveal>
                <p>We believe sovereign technology is built from hands-on creation, peer critique, and sustained mentorship.</p>
              </Reveal>
            </div>
            <div className="index">
              {programs.map((p, i) => (
                <Reveal key={p.id} className="timeline-row" style={{ gridTemplateColumns: undefined }}>
                  <div className="year" style={{ fontSize: '1.4rem' }}>
                    {pad(i + 1)}
                  </div>
                  <h3 className="h3">{p.title}</h3>
                  <p>{p.description}</p>
                  <div>
                    <Link to="/join" className="link-arrow">
                      Inquire <Arrow up />
                    </Link>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="wrap">
          <Reveal>
            <div className="banner">
              <Img src={block('community.feature.image')} alt="Community in action" seed="pentatech community" />
              <div className="banner__body">
                <span className="mono" style={{ color: 'var(--gold-soft)' }}>
                  Community in motion
                </span>
                <h3 className="h2" style={{ marginTop: '1rem' }}>
                  {block('community.feature.title')}
                </h3>
                <p>{block('community.feature.body')}</p>
                <Link to="/join" className="btn btn--gold">
                  Apply for fellowship <Arrow />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
