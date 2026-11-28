import { Link } from 'react-router-dom';
import { useContent } from '../context/Content';
import { Arrow, Img, PageHero, Reveal, SmartLink, Words } from '../components/ui';

export default function Partnerships() {
  const { block, list } = useContent();
  const partners = list('partners');

  return (
    <>
      <PageHero index="06" label="Partnerships" title={block('partnerships.title')} intro={block('partnerships.intro')} />
      <section className="section">
        <div className="wrap">
          <div className="events">
            {partners.map((p, i) => (
              <Reveal key={p.id} delay={(i % 3) * 0.06} className="partner-row">
                <div className="partner-row__media">
                  <Img src={p.logo as string} alt={p.name as string} seed={p.name as string} />
                </div>
                <div>
                  <span className="mono" style={{ color: 'var(--gold)' }}>
                    {p.tier}
                  </span>
                  <h3>{p.name}</h3>
                </div>
                <p>{p.description}</p>
                <div className="partner-row__link">
                  {p.website ? (
                    <SmartLink to={p.website as string} className="link-arrow">
                      Website <Arrow up />
                    </SmartLink>
                  ) : null}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="cta">
        <div className="wrap">
          <Words text={block('partnerships.cta.title')} className="display" />
          <Reveal>
            <p>{block('partnerships.cta.body')}</p>
            <div className="cta__btns">
              <Link to="/contact" className="btn btn--gold">
                Start a conversation <Arrow />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
