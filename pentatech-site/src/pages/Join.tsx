import { useContent } from '../context/Content';
import { Field, InboxForm } from '../components/Forms';
import { PageHero } from '../components/ui';

const TRACKS = ['Software Engineering', 'Hardware & Robotics', 'AI & Data Science', 'Clean Energy', 'Product & Design', 'Other'];

export default function Join() {
  const { block } = useContent();
  return (
    <>
      <PageHero index="07" label="Membership" title={block('join.title')} intro={block('join.intro')} />
      <section className="section">
        <div className="wrap" style={{ maxWidth: '60rem' }}>
          <InboxForm
            kind="application"
            initial={{ fullName: '', email: '', phone: '', location: '', track: TRACKS[0], experience: '', portfolio: '', github: '', motivation: '' }}
            successMessage={block('join.success')}
            submitLabel="Submit application"
            render={(v, set) => (
              <>
                <div className="form__grid">
                  <Field label="Full name" name="fullName" required value={v.fullName} onChange={(x) => set('fullName', x)} />
                  <Field label="Email" name="email" type="email" required value={v.email} onChange={(x) => set('email', x)} />
                  <Field label="Phone" name="phone" value={v.phone} onChange={(x) => set('phone', x)} />
                  <Field label="Location" name="location" placeholder="City, country" value={v.location} onChange={(x) => set('location', x)} />
                  <Field label="Primary track" name="track" type="select" value={v.track} onChange={(x) => set('track', x)}>
                    {TRACKS.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </Field>
                  <Field label="Years of experience" name="experience" placeholder="e.g. 3 years" value={v.experience} onChange={(x) => set('experience', x)} />
                  <Field label="Portfolio / LinkedIn" name="portfolio" type="url" placeholder="https://" value={v.portfolio} onChange={(x) => set('portfolio', x)} />
                  <Field label="GitHub" name="github" type="url" placeholder="https://" value={v.github} onChange={(x) => set('github', x)} />
                </div>
                <Field label="Why do you want to join?" name="motivation" type="textarea" required value={v.motivation} onChange={(x) => set('motivation', x)} />
              </>
            )}
          />
        </div>
      </section>
    </>
  );
}
