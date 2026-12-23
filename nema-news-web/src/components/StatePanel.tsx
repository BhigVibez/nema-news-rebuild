import { Link } from 'react-router-dom';
import { findProfileForHazardType } from '../data/hazardProfiles';
import type { HazardEvent, StateStatus } from '../types';
import { formatTime, levelLabel } from '../utils';

interface StatePanelProps {
  state?: StateStatus;
  hazards: HazardEvent[];
  onClose: () => void;
  variant?: 'card' | 'overlay';
}

function toNumber(value: string): number {
  const parsed = Number.parseFloat(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

function waterScore(value: string): number {
  const lower = value.toLowerCase();
  if (lower.includes('above')) return 90;
  if (lower.includes('ris')) return 65;
  return 35;
}

function MiniBar({ label, value, max, display, tone }: {
  label: string;
  value: number;
  max: number;
  display: string;
  tone: string;
}) {
  const percent = Math.max(4, Math.min(100, Math.round((value / max) * 100)));
  return (
    <div className="mini-bar">
      <div className="mini-bar-top">
        <span>{label}</span>
        <strong>{display}</strong>
      </div>
      <div className="mini-bar-track">
        <span className={`mini-bar-fill ${tone}`} style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}

export function StatePanel({ state, hazards, onClose, variant = 'card' }: StatePanelProps) {
  if (!state) {
    return (
      <section className={`side-card state-panel empty ${variant === 'overlay' ? 'state-panel-overlay' : ''}`}>
        <h2>State detail</h2>
        <p className="muted">Select a state on the map to see its conditions.</p>
      </section>
    );
  }

  const stateHazards = hazards.filter((hazard) => hazard.state === state.name);

  return (
    <section className={`side-card state-panel ${variant === 'overlay' ? 'state-panel-overlay' : ''}`}>
      <div className="card-heading">
        <div>
          <p className="eyebrow">Selected state</p>
          <h2>{state.name}</h2>
        </div>
        <button className="icon-button" type="button" onClick={onClose} aria-label="Close state detail">
          x
        </button>
      </div>

      <div className={`level-banner ${state.level}`}>
        <strong>{levelLabel(state.level)}</strong>
        <span>{state.trigger}</span>
      </div>

      <dl className="stat-grid">
        <div>
          <dt>Forecast</dt>
          <dd>{state.forecast}</dd>
        </div>
        <div>
          <dt>Water level</dt>
          <dd>{state.waterLevel}</dd>
        </div>
        <div>
          <dt>Humidity</dt>
          <dd>{state.humidity}</dd>
        </div>
        <div>
          <dt>Rainfall (24h)</dt>
          <dd>{state.rainfall}</dd>
        </div>
      </dl>

      <div className="meta-row">
        <span>Source: {state.source}</span>
        <span>Confidence: {state.confidence}</span>
        <span>Review: {state.approval}</span>
        <span>Updated: {formatTime(state.updatedAt)}</span>
      </div>

      <div className="state-mini-charts" aria-label="State conditions at a glance">
        <MiniBar label="Humidity" value={toNumber(state.humidity)} max={100} display={state.humidity} tone="blue" />
        <MiniBar label="Rainfall (24h)" value={toNumber(state.rainfall)} max={120} display={state.rainfall} tone="teal" />
        <MiniBar label="Water level" value={waterScore(state.waterLevel)} max={100} display={state.waterLevel} tone="water" />
      </div>

      {stateHazards.length > 0 && (
        <div className="mini-list state-hazard-list">
          <h3>Hazards reported in this state</h3>
          {stateHazards.map((hazard) => {
            const profile = findProfileForHazardType(hazard.type);
            return (
              <div className="state-hazard-row" key={hazard.id}>
                <span className={`mini-dot ${hazard.level}`} />
                <span className="state-hazard-main">
                  <strong>{profile?.label ?? hazard.type}</strong>
                  <span>{hazard.title}{hazard.lga ? ` · ${hazard.lga} LGA` : ''}</span>
                </span>
                <span className={`state-hazard-level ${hazard.level}`}>{levelLabel(hazard.level)}</span>
              </div>
            );
          })}
        </div>
      )}

      <div className="action-row">
        <a className="button-link" href="https://www.nimet.gov.ng/" target="_blank" rel="noreferrer">
          Weather forecast
        </a>
        <a className="button-link secondary" href="https://nihsa.gov.ng/" target="_blank" rel="noreferrer">
          Flood status
        </a>
        <a className="button-link secondary" href={`https://nema.gov.ng/`} target="_blank" rel="noreferrer">
          NEMA site
        </a>
      </div>
      <div className="action-row secondary-actions">
        <Link className="text-button" to={`/mda/ncc?state=${encodeURIComponent(state.name)}`}>
          Send report
        </Link>
        <a className="text-button" href={`#conflicts`} onClick={() => window.dispatchEvent(new CustomEvent('news:area', { detail: state.name }))}>
          Find conflicts in this area
        </a>
      </div>
    </section>
  );
}
