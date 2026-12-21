import { Link } from 'react-router-dom';
import { AgencyPanel } from '../components/AgencyPanel';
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
            return (
              <article className="hazard-action-card" key={profile.key}>
                <div className="hazard-action-head">
                  <h3>{profile.label}</h3>
                  <span className={`status-pill ${level}`}>{levelLabel(level)}</span>
                </div>
                <p className="muted hazard-action-desc">{profile.description}</p>
                <p className="eyebrow dark">Steps to take</p>
                <ol className="action-step-list">
                  {profile.steps.map((step, index) => (
                    <li key={step}>
                      <span className="step-num" aria-hidden="true">{index + 1}</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
                <Link className="text-button" to={`/forecast/${profile.slug}`}>
                  View impact forecast →
                </Link>
              </article>
            );
          })}
        </div>
      </section>

      <section className="map-layout">
        <div className="content-card" style={{ padding: 0 }}>
          <AgencyPanel flows={feed.flows} states={feed.states} live={feed.live} />
        </div>
        <div className="map-sidebar">
          <div className="side-card" style={{ padding: 18 }}>
            <h2 style={{ marginTop: 0, fontSize: 18 }}>How alerts reach people</h2>
            <p className="muted" style={{ fontSize: 13, lineHeight: 1.6 }}>
              NEMA approves the message. NCC and partner channels help deliver it. State teams and
              local responders use the same alert to support communities at risk.
            </p>
          </div>
        </div>
      </section>

      <section className="section-block">
        <ConflictPanel hazards={feed.hazards} states={feed.states} area={area} onAreaChange={onAreaChange} onSelectState={onSelectState} />
      </section>
    </>
  );
}
