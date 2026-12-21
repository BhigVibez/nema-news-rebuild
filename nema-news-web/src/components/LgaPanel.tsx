import { Link } from 'react-router-dom';
import { findProfileForHazardType } from '../data/hazardProfiles';
import type { AlertLevel, HazardEvent, StateStatus } from '../types';
import { levelLabel } from '../utils';

interface LgaPanelProps {
  lga: { name: string; state: string };
  state?: StateStatus;
  hazards: HazardEvent[];
  onClose: () => void;
  onSelectState: (name: string) => void;
}

const LEVEL_RANK: Record<AlertLevel, number> = { normal: 1, watch: 2, warning: 3 };

export function LgaPanel({ lga, state, hazards, onClose, onSelectState }: LgaPanelProps) {
  const lgaHazards = hazards.filter((hazard) => hazard.lga === lga.name && hazard.state === lga.state);
  const level = lgaHazards.reduce<AlertLevel>(
    (highest, hazard) => (LEVEL_RANK[hazard.level] > LEVEL_RANK[highest] ? hazard.level : highest),
    state?.level ?? 'normal',
  );

  return (
    <section className="side-card state-panel lga-panel state-panel-overlay">
      <div className="card-heading">
        <div>
          <p className="eyebrow">Selected local government</p>
          <h2>{lga.name}</h2>
          <p className="lga-panel-sub">{lga.state} State</p>
        </div>
        <button className="icon-button" type="button" onClick={onClose} aria-label="Close LGA detail">
          x
        </button>
      </div>

      <div className={`level-banner ${level}`}>
        <strong>{levelLabel(level)}</strong>
        <span>
          {lgaHazards.length > 0
            ? `${lgaHazards.length} active report${lgaHazards.length === 1 ? '' : 's'} in this LGA`
            : `No LGA report; showing ${lga.state} State level`}
        </span>
      </div>

      <dl className="stat-grid">
        <div>
          <dt>State</dt>
          <dd>{lga.state}</dd>
        </div>
        <div>
          <dt>Reports here</dt>
          <dd>{lgaHazards.length}</dd>
        </div>
        <div>
          <dt>State forecast</dt>
          <dd>{state?.forecast ?? 'Not available'}</dd>
        </div>
        <div>
          <dt>Water level</dt>
          <dd>{state?.waterLevel ?? 'Not reported'}</dd>
        </div>
        <div>
          <dt>Humidity</dt>
          <dd>{state?.humidity ?? 'Not reported'}</dd>
        </div>
        <div>
          <dt>Rainfall (24h)</dt>
          <dd>{state?.rainfall ?? 'Not reported'}</dd>
        </div>
      </dl>

      <div className="mini-list state-hazard-list">
        <h3>Hazards in this LGA</h3>
        {lgaHazards.length === 0 ? (
          <p className="muted lga-panel-empty">No active hazard report in this LGA right now.</p>
        ) : (
          lgaHazards.map((hazard) => {
            const profile = findProfileForHazardType(hazard.type);
            return (
              <div className="state-hazard-row" key={hazard.id}>
                <span className={`mini-dot ${hazard.level}`} />
                <span className="state-hazard-main">
                  <strong>{profile?.label ?? hazard.type}</strong>
                  <span>{hazard.title}</span>
                </span>
                <span className={`state-hazard-level ${hazard.level}`}>{levelLabel(hazard.level)}</span>
              </div>
            );
          })
        )}
      </div>

      <div className="action-row">
        <button className="button-link" type="button" onClick={() => onSelectState(lga.state)}>
          View {lga.state} details
        </button>
        <Link
          className="button-link secondary"
          to={`/mda/ncc?state=${encodeURIComponent(lga.state)}&lga=${encodeURIComponent(lga.name)}`}
        >
          Send report
        </Link>
      </div>
      <div className="action-row secondary-actions">
        <Link className="text-button" to={`/forecast?state=${encodeURIComponent(lga.state)}`}>
          State forecast →
        </Link>
        <Link className="text-button" to={`/hazards`}>
          All hazards →
        </Link>
      </div>
    </section>
  );
}
