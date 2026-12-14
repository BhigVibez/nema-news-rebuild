import type { HazardEvent } from '../types';
import { formatTime, levelLabel } from '../utils';

interface BoatPanelProps {
  hazards: HazardEvent[];
  onSelectState: (name: string) => void;
}

export function BoatPanel({ hazards, onSelectState }: BoatPanelProps) {
  const boatHazards = hazards.filter((hazard) => hazard.type === 'Boat' || hazard.type === 'Flood');

  return (
    <section className="content-card" id="boats">
      <div className="card-heading">
        <div>
          <h2>Boat hazards and mishaps</h2>
          <p className="muted">River-route risks reported in the current feed.</p>
        </div>
        <a className="button-link" href="https://nema.gov.ng/" target="_blank" rel="noreferrer">
          Report to NEMA
        </a>
      </div>

      {boatHazards.length === 0 ? (
        <p className="muted">No boat or river hazard markers in the current feed.</p>
      ) : (
        <div className="item-grid">
          {boatHazards.map((hazard) => (
            <article className="item-card" key={hazard.id}>
              <div className="item-top">
                <span className={`status-pill ${hazard.level}`}>{levelLabel(hazard.level)}</span>
                <span className="item-type">{hazard.type}</span>
              </div>
              <h3>{hazard.title}</h3>
              <p>{hazard.summary}</p>
              <p className="fine-print">{hazard.state} - {formatTime(hazard.time)} - {hazard.source}</p>
              <button className="text-button" type="button" onClick={() => onSelectState(hazard.state)}>
                View on map
              </button>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
