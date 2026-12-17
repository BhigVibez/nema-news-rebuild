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

  const actionFor = (type: string) =>
    HAZARD_PROFILES.find((profile) => profile.key === type)?.action ??
    'Follow the instructions given by local responders for this area.';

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

      <section className="content-card section-block">
        <div className="card-heading">
          <div>
            <p className="map-kicker">Current reports</p>
            <h2>What to do now</h2>
          </div>
          <span className="count-pill">{feed.hazards.length}</span>
        </div>
        {feed.hazards.length === 0 ? (
          <p className="muted" style={{ padding: 22 }}>
            No hazard reports in the current feed. The hazard-by-hazard actions below still apply.
          </p>
        ) : (
          <div className="alert-action-grid">
            {feed.hazards.map((hazard) => (
              <article className="alert-action-card" key={hazard.id}>
                <div className="alert-action-head">
                  <span className={`status-pill ${hazard.level}`}>{levelLabel(hazard.level)}</span>
                  <span className="alert-action-place">{hazard.state}</span>
                </div>
                <h3>{hazard.title}</h3>
                <p className="alert-action-source">{hazard.source} · {hazard.time}</p>
                <p className="alert-action-do"><strong>What to do:</strong> {actionFor(hazard.type)}</p>
                <button className="text-button" type="button" onClick={() => onSelectState(hazard.state)}>
                  See this state on the map →
                </button>
              </article>
            ))}
          </div>
        )}
        <p className="fine-print">
          Actions are general reference guidance. Always follow instructions from NEMA, the state SEMA and
          local responders for the alert in your area.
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
