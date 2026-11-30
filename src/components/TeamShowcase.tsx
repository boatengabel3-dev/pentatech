import { useState } from 'react';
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
  const entries = items ?? team ?? [];

  if (entries.length === 0) return null;

  const durationSec = Math.max(30, entries.length * 7.5);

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
      <div className={`team-flow ${selected ? 'is-paused' : ''}`} role="region" aria-label={ariaLabel}>
        <div
          className="team-flow__track"
          style={{ ['--team-duration' as string]: `${durationSec}s` }}
        >
          <div className="team-flow__group">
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
