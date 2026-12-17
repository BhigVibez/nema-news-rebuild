import type { HazardEvent, StateStatus } from '../types';
import { formatTime, levelLabel } from '../utils';

interface StatePanelProps {
  state?: StateStatus;
  hazards: HazardEvent[];
  onClose: () => void;
  variant?: 'card' | 'overlay';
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

      {stateHazards.length > 0 && (
        <div className="mini-list">
          <h3>Markers in this state</h3>
          {stateHazards.map((hazard) => (
            <p key={hazard.id}>
              <span className={`mini-dot ${hazard.level}`} />
              {hazard.title}
            </p>
          ))}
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
        <a className="text-button" href={`mailto:info@nema.gov.ng?subject=NEWS%20report%20-%20${encodeURIComponent(state.name)}&body=${encodeURIComponent(`State: ${state.name}\nStatus: ${levelLabel(state.level)}\nWater level: ${state.waterLevel}\nHumidity: ${state.humidity}\nForecast: ${state.forecast}\nSource shown in app: ${state.source}`)}`}>
          Send report
        </a>
        <a className="text-button" href={`#conflicts`} onClick={() => window.dispatchEvent(new CustomEvent('news:area', { detail: state.name }))}>
          Find conflicts in this area
        </a>
      </div>
    </section>
  );
}
