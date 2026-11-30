import { useEffect, useRef, useState } from 'react';
import type { Data } from '../lib/types';
import { Monogram } from './Art';
import { TeamProfileModal, type SelectedTeamMember } from './TeamProfileModal';
import { Arrow, Img, pad } from './ui';

export function TeamShowcase({
  team,
  items,
  ariaLabel = 'Team lineup flow',
  profileLabel = 'Fellowship Profile',
  fallbackDept = 'Engineering Fellow',
  itemNoun = 'fellow',
}: {
  team?: Data[];
  items?: Data[];
  ariaLabel?: string;
  profileLabel?: string;
  fallbackDept?: string;
  itemNoun?: string;
}) {
  const [selected, setSelected] = useState<SelectedTeamMember | null>(null);
  const flowRef = useRef<HTMLDivElement>(null);
  const groupRef = useRef<HTMLDivElement>(null);
  const selectedRef = useRef(false);
  selectedRef.current = Boolean(selected);

  const entries = items ?? team ?? [];
  const durationSec = Math.max(30, entries.length * 7.5);

  useEffect(() => {
    const flowEl = flowRef.current;
    const groupEl = groupRef.current;
    if (!flowEl || !groupEl || entries.length === 0 || typeof window === 'undefined') return;

    const mobileQuery = window.matchMedia('(max-width: 900px), (hover: none), (pointer: coarse)');
    const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    let rafId = 0;
    let lastTs = 0;
    let carry = 0;
    let touching = false;
    let resumeAt = 0;
    let ignoreScroll = false;

    const getHalfWidth = () => {
      const w = groupEl.getBoundingClientRect().width;
      return w > 0 ? w : flowEl.scrollWidth / 2;
    };

    const setScrollSilently = (nextLeft: number) => {
      ignoreScroll = true;
      flowEl.scrollLeft = nextLeft;
      requestAnimationFrame(() => {
        ignoreScroll = false;
      });
    };

    const onTouchStart = () => {
      touching = true;
      carry = 0;
      const half = getHalfWidth();
      if (half > 0 && flowEl.scrollLeft < 2) {
        setScrollSilently(flowEl.scrollLeft + half);
      }
    };

    const onTouchEnd = () => {
      touching = false;
      resumeAt = performance.now() + 1200;
    };

    const onScroll = () => {
      if (ignoreScroll || !mobileQuery.matches) return;
      resumeAt = performance.now() + 1000;
      carry = 0;
      if (!touching) {
        const half = getHalfWidth();
        if (half > 0 && flowEl.scrollLeft >= half * 1.95) {
          setScrollSilently(flowEl.scrollLeft - half);
        }
      }
    };

    const tick = (ts: number) => {
      rafId = requestAnimationFrame(tick);
      if (!mobileQuery.matches || reducedQuery.matches || selectedRef.current || touching) {
        lastTs = ts;
        return;
      }
      if (ts < resumeAt) {
        lastTs = ts;
        return;
      }
      if (lastTs === 0) {
        lastTs = ts;
        return;
      }
      const dt = Math.min(0.05, Math.max(0, (ts - lastTs) / 1000));
      lastTs = ts;

      const half = getHalfWidth();
      if (half <= 0) return;

      const speedPxPerSec = half / durationSec;
      carry += speedPxPerSec * dt;
      const step = Math.trunc(carry);
      if (step >= 1) {
        carry -= step;
        let next = flowEl.scrollLeft + step;
        if (next >= half) next -= half;
        setScrollSilently(next);
      }
    };

    const syncMode = () => {
      lastTs = 0;
      carry = 0;
      if (!mobileQuery.matches && flowEl.scrollLeft !== 0) {
        setScrollSilently(0);
      }
    };

    flowEl.addEventListener('touchstart', onTouchStart, { passive: true });
    flowEl.addEventListener('touchend', onTouchEnd, { passive: true });
    flowEl.addEventListener('touchcancel', onTouchEnd, { passive: true });
    flowEl.addEventListener('scroll', onScroll, { passive: true });
    mobileQuery.addEventListener('change', syncMode);

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      flowEl.removeEventListener('touchstart', onTouchStart);
      flowEl.removeEventListener('touchend', onTouchEnd);
      flowEl.removeEventListener('touchcancel', onTouchEnd);
      flowEl.removeEventListener('scroll', onScroll);
      mobileQuery.removeEventListener('change', syncMode);
    };
  }, [entries.length, durationSec]);

  if (entries.length === 0) return null;

  const renderTile = (member: Data, idx: number, isDuplicate: boolean) => {
    const num = idx + 1;
    const dept = String(member.department ?? '').trim() || fallbackDept;
    return (
      <button
        key={`${isDuplicate ? 'dup' : 'main'}-${String(member.id ?? member.name)}-${idx}`}
        type="button"
        className="team-tile"
        aria-hidden={isDuplicate ? true : undefined}
        tabIndex={isDuplicate ? -1 : undefined}
        aria-label={isDuplicate ? undefined : `Open profile for ${member.name as string}`}
        onClick={() => setSelected({ member, index: num })}
      >
        <div className="team-tile__media">
          <Img
            src={member.avatar as string}
            alt={isDuplicate ? '' : `${member.name as string} — ${member.role as string}`}
            fallback={<Monogram name={member.name as string} />}
          />
          <div className="team-tile__scrim" aria-hidden="true" />
          <div className="team-tile__meta mono">
            <span className="tabular-nums">{pad(num)}</span>
            <span>{dept}</span>
          </div>
        </div>
        <div className="team-tile__body">
          <h3 className="team-tile__name">{member.name}</h3>
          {member.role ? <p className="team-tile__role mono">{member.role}</p> : null}
          <span className="team-tile__cta mono">
            Inspect profile <Arrow up />
          </span>
        </div>
      </button>
    );
  };

  return (
    <>
      <div
        ref={flowRef}
        className={`team-flow ${selected ? 'is-paused' : ''}`}
        role="region"
        aria-label={ariaLabel}
      >
        <div
          className="team-flow__track"
          style={{ ['--team-duration' as string]: `${durationSec}s` }}
        >
          <div ref={groupRef} className="team-flow__group">
            {entries.map((member, idx) => renderTile(member, idx, false))}
          </div>
          <div className="team-flow__group" aria-hidden="true">
            {entries.map((member, idx) => renderTile(member, idx, true))}
          </div>
        </div>
      </div>

      <TeamProfileModal
        selected={selected}
        onClose={() => setSelected(null)}
        profileLabel={profileLabel}
        fallbackDept={fallbackDept}
        itemNoun={itemNoun}
        onPrev={
          entries.length > 1 && selected
            ? () => {
                const prevIdx = (selected.index - 2 + entries.length) % entries.length;
                setSelected({ member: entries[prevIdx], index: prevIdx + 1 });
              }
            : undefined
        }
        onNext={
          entries.length > 1 && selected
            ? () => {
                const nextIdx = selected.index % entries.length;
                setSelected({ member: entries[nextIdx], index: nextIdx + 1 });
              }
            : undefined
        }
      />
    </>
  );
}
