import { useEffect, useLayoutEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useContent } from '../context/Content';
import { isLocalHost } from '../lib/store';
import { Clock, EASE, SmartLink, pad } from './ui';
import { BootLoader, LogoLoader } from './LogoLoader';

type Theme = 'dark' | 'light';

function getPageThemeKey(pathname: string): string {
  if (pathname === '/') return 'home';
  if (pathname.startsWith('/projects')) return 'projects';
  if (pathname.startsWith('/innovation')) return 'innovation';
  if (pathname.startsWith('/achievements')) return 'achievements';
  if (pathname.startsWith('/about')) return 'about';
  if (pathname.startsWith('/community')) return 'community';
  if (pathname.startsWith('/partnerships')) return 'partnerships';
  if (pathname.startsWith('/join')) return 'join';
  if (pathname.startsWith('/contact')) return 'contact';
  return 'home';
}

function ThemeIcon({ theme }: { theme: Theme }) {
  if (theme === 'dark') {
    return (
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <circle cx="10" cy="10" r="3.8" />
        <path d="M10 2v1.8M10 16.2V18M2 10h1.8M16.2 10H18M4.34 4.34l1.28 1.28M14.38 14.38l1.28 1.28M15.66 4.34l-1.28 1.28M5.62 14.38l-1.28 1.28" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M16.5 12.2A6.8 6.8 0 0 1 7.8 3.5a7 7 0 1 0 8.7 8.7Z" />
    </svg>
  );
}

function Nav({ theme, onToggleTheme }: { theme: Theme; onToggleTheme: () => void }) {
  const { block, list } = useContent();
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const { pathname } = useLocation();
  const links = list('nav');

  useEffect(() => {
    const on = () => {
      const next = window.scrollY > 36;
      setSolid((prev) => (prev === next ? prev : next));
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const overHero = pathname === '/' && !solid && !open;
  const navItems = [{ id: 'home', label: 'Home', path: '/' }, ...links];

  return (
    <>
      <nav
        className={`nav ${overHero ? 'nav--hero' : 'nav--solid'}`}
        aria-label="Main"
      >
        <div className="wrap nav__bar">
          {/* Zone 1: Emblem + horizontal bar + PentaTech wordmark */}
          <Link to="/" className="brand" aria-label="PentaTech home">
            <img src="/pentatech-emblem.png" alt="PentaTech emblem" className="brand__logo" />
            <span className="brand__bar" aria-hidden="true" />
            <span className="brand__name">PentaTech</span>
          </Link>

          {/* Zone 2: Separate pages navigation links */}
          <div className="nav__links">
            {navItems.map((l) => (
              <NavLink
                key={l.id}
                to={l.path}
                end={l.path === '/'}
                className={({ isActive }) => (isActive ? 'active' : '')}
              >
                {l.label}
              </NavLink>
            ))}
          </div>

          {/* Zone 3: Theme toggle & primary CTA */}
          <div className="nav__actions">
            <button
              type="button"
              className="theme-btn"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            >
              <ThemeIcon theme={theme} />
            </button>
            <Link to="/join" className="btn btn--sm nav__cta">
              Apply
            </Link>
            <button
              type="button"
              className="menu-btn"
              aria-expanded={open}
              aria-controls="overlay"
              onClick={() => setOpen((o) => !o)}
            >
              <span>{open ? 'Close' : 'Menu'}</span>
              <i />
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="overlay"
            className="overlay"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: EASE }}
          >
            <div className="overlay__inner">
              <div className="overlay__links">
                {navItems.map((l, i) => (
                  <NavLink
                    key={l.id}
                    to={l.path}
                    end={l.path === '/'}
                    className={({ isActive }) => `overlay__link ${isActive ? 'active' : ''}`}
                  >
                    <span>{pad(i + 1)}</span>
                    {l.label}
                  </NavLink>
                ))}
              </div>
              <div className="overlay__cta-wrap">
                <Link to="/join" className="btn btn--gold overlay__cta">
                  Apply for Fellowship
                </Link>
              </div>
            </div>
            <div className="overlay__foot">
              <a href={`mailto:${block('site.email')}`}>{block('site.email')}</a>
              <span>{block('site.phone')}</span>
              <span>{block('site.location')}</span>
              {isLocalHost() ? (
                <Link to="/admin" className="footer__admin-link">
                  Admin
                </Link>
              ) : null}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Footer() {
  const { block } = useContent();
  const socials = [
    ['LinkedIn', block('site.linkedin')],
    ['X', block('site.x')],
    ['GitHub', block('site.github')],
    ['YouTube', block('site.youtube')],
  ].filter(([, url]) => Boolean(url));

  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__grid">
          <div className="footer__intro">
            <div className="footer__brand">
              <img src="/pentatech-emblem.png" alt="PentaTech emblem" className="brand__logo" />
              <span className="brand__bar" aria-hidden="true" />
              <span>PentaTech</span>
            </div>
            <p className="footer__tagline">{block('site.tagline')}</p>
            <p className="muted footer__address">{block('site.address')}</p>
          </div>
          <div>
            <h6>Correspondence</h6>
            <ul>
              <li>
                <a href={`mailto:${block('site.email')}`}>{block('site.email')}</a>
              </li>
              <li>{block('site.phone')}</li>
              {socials.map(([name, url]) => (
                <li key={name}>
                  <SmartLink to={url}>{name}</SmartLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="footer__legal">
        <div className="wrap footer__legal-row">
          <span>
            © {new Date().getFullYear()} PentaTech. All rights reserved.
          </span>
          <div className="footer__legal-meta">
            {isLocalHost() ? (
              <Link to="/admin" className="footer__admin-link">
                Admin
              </Link>
            ) : null}
            <Clock label={block('site.location')} />
          </div>
        </div>
      </div>
    </footer>
  );
}

function ScrollProgress() {
  const [scale, setScale] = useState(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      setScale(ratio);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return <div className="progress" style={{ transform: `scaleX(${scale})` }} aria-hidden="true" />;
}

export function Layout() {
  const { pathname } = useLocation();
  const { loading, error } = useContent();
  const [theme, setTheme] = useState<Theme>(() =>
    typeof document !== 'undefined' && document.documentElement.classList.contains('light') ? 'light' : 'dark',
  );
  const pageKey = getPageThemeKey(pathname);

  useLayoutEffect(() => {
    document.documentElement.setAttribute('data-page', pageKey);
    return () => {
      document.documentElement.removeAttribute('data-page');
    };
  }, [pageKey]);

  useEffect(() => {
    const isLight = theme === 'light';
    document.documentElement.classList.toggle('light', isLight);
    try {
      localStorage.setItem('pentatech-theme', theme);
    } catch {
      // ignore storage restrictions
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', isLight ? '#f7f6f2' : '#050608');
    }
  }, [theme]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  return (
    <>
      <BootLoader contentLoading={loading} />
      <ScrollProgress />
      <Nav theme={theme} onToggleTheme={toggleTheme} />
      <main key={pathname} className="page-pan">
        {loading ? <LogoLoader label="Loading institutional archive" /> : <Outlet />}
      </main>
      {!loading && <Footer />}
      {error ? (
        <div className="banner-demo" role="alert">
          Could not load content: {error}
        </div>
      ) : null}
    </>
  );
}
