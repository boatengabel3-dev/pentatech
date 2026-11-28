import { Link } from 'react-router-dom';
import { Arrow, PageHero } from '../components/ui';

export default function NotFound() {
  return (
    <>
      <PageHero index="404" label="Not found" title="This page *drifted off.*" intro="The page you are looking for does not exist or has moved." />
      <section className="section">
        <div className="wrap">
          <Link to="/" className="btn btn--gold">
            Back home <Arrow />
          </Link>
        </div>
      </section>
    </>
  );
}
