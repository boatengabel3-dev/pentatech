import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useContent } from '../context/Content';
import type { Data } from '../lib/types';
import { Monogram } from './Art';
import { Arrow, Img, SmartLink, asList, pad } from './ui';

export interface SelectedTeamMember {
  member: Data;
  index: number;
}

export function TeamProfileModal({
  selected,
  onClose,
  onPrev,
  onNext,
  profileLabel = 'Fellowship Profile',
  fallbackDept = 'Engineering Fellow',
  itemNoun = 'fellow',
}: {
  selected: SelectedTeamMember | null;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  profileLabel?: string;
  fallbackDept?: string;
  itemNoun?: string;
}) {
  const { block } = useContent();
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCopied(false);
    if (!selected) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const raf = requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft' && onPrev) {
        e.preventDefault();
        onPrev();
      } else if (e.key === 'ArrowRight' && onNext) {
        e.preventDefault();
        onNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selected, onClose, onPrev, onNext]);

  if (!selected || typeof document === 'undefined') return null;

  const { member: m, index } = selected;
  const rawBio = typeof m.bio === 'string' && !/^replace this sample/i.test(m.bio.trim()) ? m.bio : '';
  const fullBio = (m.fullBio as string) || rawBio;
  const contributions = asList(m.contributions);
  const directEmail = ((m.email as string) || block('site.email') || '').trim();
  const hasSocials = Boolean(m.linkedin || m.github || m.x || m.portfolio);

  const handleCopyEmail = async () => {
    if (!directEmail) return;
    try {
      await navigator.clipboard.writeText(directEmail);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return createPortal(
    <div
      className="team-modal-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="team-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="team-modal-name"
      >
        <div className="team-modal__topbar">
          {onPrev || onNext ? (
            <div className="team-modal__pager">
              <button
                type="button"
                className="team-ctrl-btn"
                onClick={onPrev}
                disabled={!onPrev}
                aria-label={`Previous ${itemNoun} profile`}
              >
                <span aria-hidden="true">←</span>
              </button>
              <button
                type="button"
                className="team-ctrl-btn"
                onClick={onNext}
                disabled={!onNext}
                aria-label={`Next ${itemNoun} profile`}
              >
                <span aria-hidden="true">→</span>
              </button>
            </div>
          ) : (
            <span />
          )}
          <button
            ref={closeBtnRef}
            type="button"
            className="team-modal__close"
            onClick={onClose}
            aria-label={`Close ${itemNoun} profile`}
          >
            <span aria-hidden="true">&times;</span>
          </button>
        </div>

        <div className="team-modal__grid">
          <div className="team-modal__aside">
            <div className="team-modal__media">
              <Img
                src={m.avatar as string}
                alt={m.name as string}
                fallback={<Monogram name={m.name as string} />}
                priority
              />
            </div>
            <div className="team-modal__badge-row">
              <span className="mono">{(m.department as string) || fallbackDept}</span>
              <span className="team-modal__idx tabular-nums">{pad(index)}</span>
            </div>
          </div>

          <div className="team-modal__content">
            <header className="team-modal__header">
              <span className="eyebrow">
                <span className="eyebrow__num">{pad(index)}.</span>
                <span>{profileLabel}</span>
              </span>
              <h2 id="team-modal-name" className="team-modal__name">
                {m.name}
              </h2>
              {m.role ? <p className="team-modal__role">{m.role}</p> : null}
            </header>

            {fullBio ? (
              <section className="team-modal__section">
                <h3>Biography</h3>
                <p className="team-modal__bio">{fullBio}</p>
              </section>
            ) : null}

            <section className="team-modal__section">
              <h3>Past Contributions</h3>
              {contributions.length > 0 ? (
                <ul className="team-modal__contributions">
                  {contributions.map((item, idx) => (
                    <li key={idx}>
                      <span className="tabular-nums">{pad(idx + 1)}</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="team-modal__bio">
                  Active contributor across PentaTech’s sovereign hardware, applied AI, and systems architecture initiatives.
                </p>
              )}
            </section>

            <section className="team-modal__section team-modal__section--contact">
              <h3>Direct Contact</h3>
              <div className="team-modal__contact-actions">
                {directEmail ? (
                  <>
                    <a href={`mailto:${directEmail}`} className="btn btn--gold">
                      Email {String(m.name || '').split(' ').slice(-1)[0] || (itemNoun === 'member' ? 'Member' : 'Fellow')} <Arrow />
                    </a>
                    <button
                      type="button"
                      className="btn"
                      onClick={handleCopyEmail}
                      aria-live="polite"
                    >
                      {copied ? 'Email Copied' : directEmail}
                    </button>
                  </>
                ) : null}
                <SmartLink to="/contact" className="btn" onClick={onClose}>
                  Send Directorate Inquiry <Arrow up />
                </SmartLink>
              </div>

              {hasSocials ? (
                <div className="team-modal__links mono">
                  {m.linkedin ? (
                    <a href={m.linkedin as string} target="_blank" rel="noopener noreferrer">
                      LinkedIn <Arrow up />
                    </a>
                  ) : null}
                  {m.github ? (
                    <a href={m.github as string} target="_blank" rel="noopener noreferrer">
                      GitHub <Arrow up />
                    </a>
                  ) : null}
                  {m.x ? (
                    <a href={m.x as string} target="_blank" rel="noopener noreferrer">
                      X <Arrow up />
                    </a>
                  ) : null}
                  {m.portfolio ? (
                    <SmartLink to={m.portfolio as string} onClick={onClose}>
                      Division Work <Arrow up />
                    </SmartLink>
                  ) : null}
                </div>
              ) : null}
            </section>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
