import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BoatPanel } from '../components/BoatPanel';
import { Resources } from '../components/Resources';
import { estimateForLevel, HAZARD_PROFILES, levelFromRank, rankForLevel } from '../data/hazardProfiles';
import type { AlertLevel, FeedSnapshot } from '../types';
import { levelLabel } from '../utils';

const LEVELS: AlertLevel[] = ['normal', 'watch', 'warning'];

interface Props {
  feed: FeedSnapshot;
  onSelectState: (name: string) => void;
}

const OFFICER_CYCLE = [
  {
    title: '1. Alert & verify',
    text: 'Confirm the report with the technical agency and the State SEMA before you deploy. Record the source, time and exact location.',
  },
  {
    title: '2. Mobilise',
    text: 'Activate the response plan, assign team roles, check PPE, rescue and medical kits, and agree access routes.',
  },
  {
    title: '3. Respond',
    text: 'Secure the scene, protect life first, coordinate with police, fire, health and volunteers, and log every action.',
  },
  {
    title: '4. Stabilise & report',
    text: 'Account for casualties, displaced people and damage, hand over to SEMA, and send a verified update for broadcast.',
  },
];

export function PreparednessPage({ feed, onSelectState }: Props) {
  const [activeKey, setActiveKey] = useState(HAZARD_PROFILES[0].key);
  const profile = HAZARD_PROFILES.find((item) => item.key === activeKey) ?? HAZARD_PROFILES[0];
  const rank = feed.hazards
    .filter((hazard) => hazard.type === profile.key)
    .reduce((max, hazard) => Math.max(max, rankForLevel(hazard.level)), 0);
  const level = levelFromRank(rank);
  const firstState = feed.hazards.find((hazard) => hazard.type === profile.key)?.state;
  const levelEstimates = LEVELS.map((lvl) => ({ level: lvl, estimate: estimateForLevel(profile.impactEstimate, lvl) }));
  const maxDeaths = Math.max(...levelEstimates.map((item) => item.estimate.deaths), 1);
  const maxDisplaced = Math.max(...levelEstimates.map((item) => item.estimate.displaced), 1);

  return (
    <>
      <section className="page-intro">
        <p className="eyebrow dark">Focus 4 · Emergency response officers</p>
        <h1>Preparedness and response</h1>
        <p>
          For emergency response officers: what to do before, during and after any hazard — verify,
          mobilise, respond, then report.
        </p>
      </section>

      <section className="summary-grid">
        {OFFICER_CYCLE.map((step) => (
          <article className="summary-card" key={step.title}>
            <span className="summary-label">{step.title}</span>
            <p style={{ margin: 0, lineHeight: 1.6, fontSize: 14 }}>{step.text}</p>
          </article>
        ))}
      </section>

      <section className="section-block">
        <div className="section-head">
          <div>
            <p className="eyebrow dark">Emergency response officers</p>
            <h2>Officer playbook by hazard</h2>
            <p className="muted">Choose a hazard to see the response actions officers should take.</p>
          </div>
        </div>
        <div className="filter-row" role="group" aria-label="Choose a hazard">
          {HAZARD_PROFILES.map((item) => (
            <button
              key={item.key}
              type="button"
              className={`filter-chip ${item.key === profile.key ? 'active' : ''}`}
              onClick={() => setActiveKey(item.key)}
            >
              {item.label}
            </button>
          ))}
        </div>
        <article className="content-card ero-playbook">
          <div className="ero-playbook-head">
            <img src={profile.image} alt={profile.imageAlt} className="ero-playbook-image" />
            <div className="ero-playbook-copy">
              <div className="ero-playbook-title">
                <h3>{profile.label}</h3>
                <span className={`status-pill ${level}`}>{levelLabel(level)}</span>
              </div>
              <p className="muted">{profile.description}</p>
              <p className="fine-print">Partners: {profile.partners.join(' · ')}</p>
            </div>
          </div>
          <ol className="action-step-list ero-step-list">
            {profile.officerSteps.map((step, index) => (
              <li key={step}>
                <span className="step-num" aria-hidden="true">{index + 1}</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
          <div className="ero-chart">
            <div className="ero-chart-head">
              <p className="eyebrow dark">Estimated impact by alert level</p>
              <span className="fine-print">Reference model, not a live prediction</span>
            </div>
            <div className="ero-chart-grid">
              {levelEstimates.map(({ level: lvl, estimate }) => (
                <div className={`ero-chart-col level-${lvl}`} key={lvl}>
                  <span className="ero-chart-level">{levelLabel(lvl)}</span>
                  <div className="ero-chart-bars">
                    <span
                      className="ero-bar ero-bar-deaths"
                      style={{ height: `${Math.max(6, (estimate.deaths / maxDeaths) * 100)}%` }}
                      title={`Estimated deaths: ${estimate.deaths}`}
                    />
                    <span
                      className="ero-bar ero-bar-displaced"
                      style={{ height: `${Math.max(6, (estimate.displaced / maxDisplaced) * 100)}%` }}
                      title={`People displaced: ${estimate.displaced}`}
                    />
                  </div>
                  <span className="ero-chart-value">{estimate.deaths} lives</span>
                  <span className="ero-chart-value muted">{estimate.displaced.toLocaleString()} displaced</span>
                </div>
              ))}
            </div>
            <div className="ero-chart-legend">
              <span><i className="ero-legend-deaths" /> Estimated deaths</span>
              <span><i className="ero-legend-displaced" /> People displaced</span>
            </div>
          </div>
          <div className="ero-playbook-actions">
            <Link className="button-link" to={`/forecast/${profile.slug}`}>Open impact forecast</Link>
            <Link className="button-link secondary" to="/mda/ncc">Open NCC report desk</Link>
            {firstState && (
              <button className="button-link secondary" type="button" onClick={() => onSelectState(firstState)}>
                Open {firstState} on the map
              </button>
            )}
          </div>
        </article>
      </section>

      <section className="section-block">
        <BoatPanel hazards={feed.hazards} onSelectState={onSelectState} />
      </section>

      <section className="section-block">
        <Resources />
      </section>
    </>
  );
}
