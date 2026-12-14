import { useEffect } from 'react';
import type { HazardEvent, StateStatus } from '../types';
import { formatTime, levelLabel } from '../utils';

interface ConflictPanelProps {
  hazards: HazardEvent[];
  states: StateStatus[];
  area: string;
  onAreaChange: (value: string) => void;
  onSelectState: (name: string) => void;
}

export function ConflictPanel({
  hazards,
  states,
  area,
  onAreaChange,
  onSelectState,
}: ConflictPanelProps) {
  useEffect(() => {
    const handler = (event: Event) => {
      const detail = (event as CustomEvent<string>).detail;
      if (typeof detail === 'string' && detail) onAreaChange(detail);
    };
    window.addEventListener('news:area', handler as EventListener);
    return () => window.removeEventListener('news:area', handler as EventListener);
  }, [onAreaChange]);
  const conflicts = hazards.filter(
    (hazard) => hazard.type === 'Conflict' && (area === 'All states' || hazard.state === area),
  );

  return (
    <section className="content-card" id="conflicts">
      <div className="card-heading">
        <div>
          <h2>Conflict and security updates by area</h2>
          <p className="muted">Find reports near the place you care about.</p>
        </div>
        <label className="search-label">
          <span className="sr-only">Area of interest</span>
          <select value={area} onChange={(event) => onAreaChange(event.target.value)}>
            <option value="All states">All states</option>
            {states.map((state) => (
              <option key={state.id} value={state.name}>{state.name}</option>
            ))}
          </select>
        </label>
      </div>

      {conflicts.length === 0 ? (
        <p className="muted">No conflict reports for this area in the current feed.</p>
      ) : (
        <div className="item-grid">
          {conflicts.map((hazard) => (
            <article className="item-card" key={hazard.id}>
              <div className="item-top">
                <span className={`status-pill ${hazard.level}`}>{levelLabel(hazard.level)}</span>
                <span className="item-type">{hazard.state}</span>
              </div>
              <h3>{hazard.title}</h3>
              <p>{hazard.summary}</p>
              <p className="fine-print">Source: {hazard.source} - {formatTime(hazard.time)}</p>
              <button className="text-button" type="button" onClick={() => onSelectState(hazard.state)}>
                Show on map
              </button>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
