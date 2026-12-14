import { Link } from 'react-router-dom';
import { HazardMap } from '../components/HazardMap';
import { AlertsPanel } from '../components/AlertsPanel';
import { StatePanel } from '../components/StatePanel';
import type { FeedSnapshot, HazardEvent, StateStatus } from '../types';
import { levelLabel } from '../utils';

interface Props {
  feed: FeedSnapshot;
  selected?: StateStatus;
  selectedState: string | null;
  onSelectState: (name: string) => void;
  onCloseState: () => void;
}

export function DashboardPage({ feed, selected, selectedState, onSelectState, onCloseState }: Props) {
  const topHazards = feed.hazards.slice(0, 4);

  return (
    <>
      <section className="hero">
        <div>
          <p className="eyebrow">NEMA early warning</p>
          <h1>See the hazard. Know what to do.</h1>
          <p className="hero-copy">
            Check the map, read the alert, and act early. This dashboard brings hazards, weather,
            boat risks and partner updates into one place.
          </p>
          <div className="hero-actions">
            <Link className="button-link" to="/states">Check your state</Link>
            <Link className="button-link secondary" to="/conflicts">Find conflicts by area</Link>
          </div>
        </div>
        <div className="hero-counts">
          <div><span className="dot warning" /><strong>{feed.states.filter((s) => s.level === 'warning').length}</strong><span>Warning</span></div>
          <div><span className="dot watch" /><strong>{feed.states.filter((s) => s.level === 'watch').length}</strong><span>Watch</span></div>
          <div><span className="dot normal" /><strong>{feed.states.filter((s) => s.level === 'normal').length}</strong><span>Normal</span></div>
        </div>
      </section>

      {feed.notice && <div className="notice-banner" role="status">{feed.notice}</div>}

      <div className="focus-strip" aria-label="Dashboard pages">
        <Link to="/"><strong>1.</strong> Hazard map and notifications</Link>
        <Link to="/boats"><strong>2.</strong> Boat hazards and mishaps</Link>
        <Link to="/agencies"><strong>3.</strong> Partner models and thresholds</Link>
        <Link to="/states"><strong>4.</strong> Weather and water in every state</Link>
      </div>

      <section className="map-layout" id="map">
        <HazardMap states={feed.states} hazards={feed.hazards} selectedState={selectedState} onSelectState={onSelectState} />
        <div className="map-sidebar">
          <AlertsPanel notifications={feed.notifications} />
          <StatePanel state={selected} hazards={feed.hazards} onClose={onCloseState} />
        </div>
      </section>

      <section className="section-block">
        <div className="content-card">
          <div className="card-heading">
            <div>
              <h2>Latest hazard updates</h2>
              <p className="muted">Open a report to see the state details and actions.</p>
            </div>
            <Link className="text-button" to="/boats">See all reports</Link>
          </div>
          <div className="item-grid">
            {topHazards.map((hazard: HazardEvent) => (
              <article className="item-card" key={hazard.id}>
                <div className="item-top">
                  <span className={`status-pill ${hazard.level}`}>{levelLabel(hazard.level)}</span>
                  <span className="item-type">{hazard.type}</span>
                </div>
                <h3>{hazard.title}</h3>
                <p>{hazard.summary}</p>
                <p className="fine-print">{hazard.state} - {hazard.source}</p>
                <button className="text-button" type="button" onClick={() => onSelectState(hazard.state)}>View on map</button>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
