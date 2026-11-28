import { useContent } from '../context/Content';
import { Field, InboxForm } from '../components/Forms';
import { PageHero, Reveal } from '../components/ui';

export default function Contact() {
  const { block, list } = useContent();
  const hubs = list('hubs');

  return (
    <>
      <PageHero index="08" label="Contact" title={block('contact.title')} intro={block('contact.intro')} />
      <section className="section">
        <div className="wrap contact-grid">
          <div>
            <div className="contact-list">
              <a href={`mailto:${block('site.email')}`}>
                <span className="mono muted">General inquiries</span>
                <b>{block('site.email')}</b>
              </a>
              <div>
                <span className="mono muted">Secretariat line</span>
                <b style={{ display: 'block', fontWeight: 400, fontSize: '1.25rem', marginTop: '0.25rem' }}>{block('site.phone')}</b>
              </div>
              <div>
                <span className="mono muted">Main headquarters</span>
                <b style={{ display: 'block', fontWeight: 400, fontSize: '1.25rem', marginTop: '0.25rem' }}>{block('site.address')}</b>
              </div>
            </div>
            {hubs.length > 0 && (
              <>
                <h4 className="mono muted" style={{ marginBottom: '1rem' }}>
                  Regional testbeds & fabrication hubs
                </h4>
                {hubs.map((h) => (
                  <Reveal key={h.id} className="hub">
                    <h5>{h.city}</h5>
                    <span className="mono" style={{ color: 'var(--gold)' }}>
                      {h.country}
                    </span>
                    <p>{h.role}</p>
                    {h.email ? (
                      <a href={`mailto:${h.email}`} className="mono muted">
                        {h.email}
                      </a>
                    ) : null}
                  </Reveal>
                ))}
              </>
            )}
          </div>

          <div>
            <h3 className="h3" style={{ marginBottom: '2rem' }}>
              {block('contact.form.title')}
            </h3>
            <InboxForm
              kind="contact"
              initial={{ name: '', email: '', subject: '', message: '' }}
              successMessage={block('contact.success')}
              submitLabel="Send message"
              render={(v, set) => (
                <>
                  <div className="form__grid">
                    <Field label="Your name" name="name" required value={v.name} onChange={(x) => set('name', x)} />
                    <Field label="Email address" name="email" type="email" required value={v.email} onChange={(x) => set('email', x)} />
                  </div>
                  <Field label="Subject / division" name="subject" placeholder="e.g. Research fellowship, Press, Licensing" value={v.subject} onChange={(x) => set('subject', x)} />
                  <Field label="Message" name="message" type="textarea" required value={v.message} onChange={(x) => set('message', x)} />
                </>
              )}
            />
          </div>
        </div>
      </section>
    </>
  );
}
