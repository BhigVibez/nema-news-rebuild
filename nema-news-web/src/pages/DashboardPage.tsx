import { Link } from 'react-router-dom';
import { HazardMap } from '../components/HazardMap';
import { AlertsPanel } from '../components/AlertsPanel';
import { StatePanel } from '../components/StatePanel';
import type { FeedSnapshot, HazardEvent, StateStatus } from '../types';
import { highestLevel, levelLabel } from '../utils';

interface Props {
  feed: FeedSnapshot;
  selected?: StateStatus;
  selectedState: string | null;
  onSelectState: (name: string) => void;
  onCloseState: () => void;
}

export function DashboardPage({ feed, selected, selectedState, onSelectState, onCloseState }: Props) {
  const topHazards = feed.hazards.slice(0, 4);
  const top = highestLevel(feed.states.map((s) => s.level));

  return (
    <>
      <section className="hero">
        <div>
          <p className="eyebrow">NEMA early warning</p>
          <h1>See the hazard. Know what to do.</h1>
          <p className="hero-copy">
            This portal helps people and responders detect hazards, understand impact, receive clear
            alerts, and prepare early.
          </p>
          <div className="hero-actions">
            <Link className="button-link" to="/hazards">See hazard detection</Link>
            <Link className="button-link secondary" to="/forecast">View impact forecast</Link>
          </div>
        </div>
        <div className="hero-counts">
          <div><span className="dot warning" /><strong>{feed.states.filter((s) => s.level === 'warning').length}</strong><span>Warning</span></div>
          <div><span className="dot watch" /><strong>{feed.states.filter((s) => s.level === 'watch').length}</strong><span>Watch</span></div>
          <div><span className="dot normal" /><strong>{feed.states.filter((s) => s.level === 'normal').length}</strong><span>Normal</span></div>
        </div>
      </section>

      {feed.notice && <div className="notice-banner" role="status">{feed.notice}</div>}

      <div className="focus-strip" aria-label="Main focus areas">
        <Link to="/hazards"><strong>1.</strong> Hazard detection</Link>
        <Link to="/forecast"><strong>2.</strong> Impact forecast</Link>
        <Link to="/alerts"><strong>3.</strong> Actionable alerts</Link>
        <Link to="/preparedness"><strong>4.</strong> Preparedness and response</Link>
      </div>

      <section className="pillar-grid">
        <Link to="/hazards" className="pillar-card">
          <p className="eyebrow dark">Focus 1</p>
          <h2>Hazard detection</h2>
          <p>Identify the types of hazards and the highest level of threat.</p>
          <span className={`status-pill ${top}`}>Highest threat: {levelLabel(top)}</span>
        </Link>
        <Link to="/forecast" className="pillar-card">
          <p className="eyebrow dark">Focus 2</p>
          <h2>Impact forecast</h2>
          <p>See the expected impact of each hazard, with one consolidated forecast.</p>
          <span className="text-button">Open forecast</span>
        </Link>
        <Link to="/alerts" className="pillar-card">
          <p className="eyebrow dark">Focus 3</p>
          <h2>Actionable alerts</h2>
          <p>Get clear alerts that can reach vulnerable communities.</p>
          <span className="text-button">Open alerts</span>
        </Link>
        <Link to="/preparedness" className="pillar-card">
          <p className="eyebrow dark">Focus 4</p>
          <h2>Preparedness and response</h2>
          <p>Find simple information to support preparedness and response.</p>
          <span className="text-button">Open guidance</span>
        </Link>
      </section>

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
            <Link className="text-button" to="/hazards">See all hazards</Link>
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
