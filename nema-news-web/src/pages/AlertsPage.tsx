import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ConflictPanel } from '../components/ConflictPanel';
import { HAZARD_PROFILES, levelFromRank, rankForLevel } from '../data/hazardProfiles';
import type { FeedSnapshot } from '../types';
import { levelLabel } from '../utils';

interface Props {
  feed: FeedSnapshot;
  area: string;
  onAreaChange: (value: string) => void;
  onSelectState: (name: string) => void;
}

export function AlertsPage({ feed, area, onAreaChange, onSelectState }: Props) {
  const [openKey, setOpenKey] = useState<string | null>(HAZARD_PROFILES[0].key);
  const [doneSteps, setDoneSteps] = useState<Record<string, boolean>>({});

  const currentLevels = new Map(
    HAZARD_PROFILES.map((profile) => {
      const rank = feed.hazards
        .filter((hazard) => hazard.type === profile.key)
        .reduce((max, hazard) => Math.max(max, rankForLevel(hazard.level)), 0);
      return [profile.key, levelFromRank(rank)] as const;
    }),
  );

  return (
    <>
      <section className="page-intro">
        <p className="eyebrow dark">Focus 3</p>
        <h1>Actionable alerts</h1>
        <p>
          For every hazard, see what people can do before, during and after an alert — written in plain
          language and linked to the current reports on the map.
        </p>
      </section>

      <section className="section-block">
        <div className="section-head">
          <div>
            <p className="eyebrow dark">Hazard-by-hazard guidance</p>
            <h2>What people can do when each hazard happens</h2>
            <p className="muted">Simple steps for communities, families and local volunteers.</p>
          </div>
        </div>
        <div className="hazard-action-grid">
          {HAZARD_PROFILES.map((profile) => {
            const level = currentLevels.get(profile.key) ?? 'normal';
            const isOpen = openKey === profile.key;
            const completed = profile.steps.filter((_, index) => doneSteps[`${profile.key}-${index}`]).length;
            const percent = Math.round((completed / profile.steps.length) * 100);
            return (
              <article className={`hazard-action-card ${isOpen ? 'is-open' : ''}`} key={profile.key}>
                <button
                  className="hazard-action-toggle"
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenKey(isOpen ? null : profile.key)}
                >
                  <span className="hazard-action-head">
                    <h3>{profile.label}</h3>
                    <span className={`status-pill ${level}`}>{levelLabel(level)}</span>
                  </span>
                  <span className="hazard-action-progress">
                    <span className="hazard-action-progress-track" aria-hidden="true">
                      <span style={{ width: `${percent}%` }} />
                    </span>
                    <span>{completed} / {profile.steps.length} done</span>
                  </span>
                  <span className="hazard-action-chevron" aria-hidden="true">{isOpen ? '−' : '+'}</span>
                </button>
                {isOpen && (
                  <div className="hazard-action-body">
                    <p className="muted hazard-action-desc">{profile.description}</p>
                    <p className="eyebrow dark">Steps to take</p>
                    <ol className="action-step-list">
                      {profile.steps.map((step, index) => {
                        const stepKey = `${profile.key}-${index}`;
                        const checked = Boolean(doneSteps[stepKey]);
                        return (
                          <li key={step} className={checked ? 'is-done' : ''}>
                            <label className="step-check">
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => setDoneSteps((current) => ({ ...current, [stepKey]: !current[stepKey] }))}
                              />
                              <span className="step-num" aria-hidden="true">{index + 1}</span>
                              <span>{step}</span>
                            </label>
                          </li>
                        );
                      })}
                    </ol>
                    <Link className="text-button" to={`/forecast/${profile.slug}`}>
                      View impact forecast →
                    </Link>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>

      <section className="section-block">
        <ConflictPanel hazards={feed.hazards} states={feed.states} area={area} onAreaChange={onAreaChange} onSelectState={onSelectState} />
      </section>
    </>
  );
}
