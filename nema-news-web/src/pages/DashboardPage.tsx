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
  const warningCount = feed.states.filter((s) => s.level === 'warning').length;
  const watchCount = feed.states.filter((s) => s.level === 'watch').length;
  const normalCount = feed.states.filter((s) => s.level === 'normal').length;

  return (
    <>
      <section className="hero hero-portal">
        <div className="hero-main">
          <p className="eyebrow">National Early Warning Portal</p>
          <h1>See the hazard. <span className="hero-accent">Act early.</span></h1>
          <p className="hero-copy">
            Nigeria&apos;s official multi-hazard view for detecting risks, understanding impact,
            sending clear alerts, and supporting preparedness and response.
          </p>
          <div className="hero-actions">
            <Link className="button-link" to="/hazards">See hazard detection</Link>
            <Link className="button-link secondary" to="/forecast">View impact forecast</Link>
            <Link className="button-link ghost" to="/alerts">Actionable alerts</Link>
          </div>
        </div>

        <div className="hero-snapshot" aria-label="National situation snapshot">
          <div className="snapshot-head">
            <span className="snapshot-title">National situation snapshot</span>
            <span className={`status-pill ${top}`}>Highest threat: {levelLabel(top)}</span>
          </div>
          <div className="hero-counts">
            <div className="count-warning">
              <span className="dot warning" />
              <strong>{warningCount}</strong>
              <span>Warning states</span>
            </div>
            <div className="count-watch">
              <span className="dot watch" />
              <strong>{watchCount}</strong>
              <span>Watch states</span>
            </div>
            <div className="count-normal">
              <span className="dot normal" />
              <strong>{normalCount}</strong>
              <span>Normal states</span>
            </div>
            <div className="count-total">
              <span className="dot total" />
              <strong>{feed.states.length}</strong>
              <span>States monitored</span>
            </div>
          </div>
          <p className="snapshot-note">Click a state on the map to see forecast, water level and actions.</p>
        </div>
      </section>

      {feed.notice && <div className="notice-banner" role="status"><strong>Status:</strong> {feed.notice}</div>}

      <section className="map-layout" id="map">
        <HazardMap states={feed.states} hazards={feed.hazards} selectedState={selectedState} onSelectState={onSelectState} />
        <div className="map-sidebar">
          <AlertsPanel notifications={feed.notifications} />
          <StatePanel state={selected} hazards={feed.hazards} onClose={onCloseState} />
        </div>
      </section>

      <section className="focus-section">
        <div className="section-head">
          <div>
            <p className="eyebrow dark">The 4 pillars</p>
            <h2>Main focus areas</h2>
            <p className="muted">The core early warning actions, from detection to response.</p>
          </div>
        </div>
        <div className="pillar-grid">
          <Link to="/hazards" className="pillar-card pillar-red">
            <div className="pillar-top"><span className="pillar-num">1</span><p className="eyebrow dark">Focus 1</p></div>
            <h2>Hazard detection</h2>
            <p>Identify the types of hazards and the highest level of threat.</p>
            <span className={`status-pill ${top}`}>Highest threat: {levelLabel(top)}</span>
          </Link>
          <Link to="/forecast" className="pillar-card pillar-blue">
            <div className="pillar-top"><span className="pillar-num">2</span><p className="eyebrow dark">Focus 2</p></div>
            <h2>Impact forecast</h2>
            <p>See the expected impact of each hazard, with one consolidated forecast.</p>
            <span className="text-button">Open forecast →</span>
          </Link>
          <Link to="/alerts" className="pillar-card pillar-orange">
            <div className="pillar-top"><span className="pillar-num">3</span><p className="eyebrow dark">Focus 3</p></div>
            <h2>Actionable alerts</h2>
            <p>Get clear alerts that can reach vulnerable communities.</p>
            <span className="text-button">Open alerts →</span>
          </Link>
          <Link to="/preparedness" className="pillar-card pillar-green">
            <div className="pillar-top"><span className="pillar-num">4</span><p className="eyebrow dark">Focus 4</p></div>
            <h2>Preparedness and response</h2>
            <p>Find simple information to support preparedness and response.</p>
            <span className="text-button">Open guidance →</span>
          </Link>
        </div>
      </section>

      <section className="section-block">
        <div className="content-card">
          <div className="card-heading">
            <div>
              <p className="map-kicker">Latest updates</p>
              <h2>Latest hazard updates</h2>
              <p className="muted">Open a report to see the state details and actions.</p>
            </div>
            <Link className="text-button" to="/hazards">See all hazards →</Link>
          </div>
          <div className="item-grid">
            {topHazards.map((hazard: HazardEvent) => (
              <article className={`item-card item-${hazard.level}`} key={hazard.id}>
                <div className="item-top">
                  <span className={`status-pill ${hazard.level}`}>{levelLabel(hazard.level)}</span>
                  <span className="item-type">{hazard.type}</span>
                </div>
                <h3>{hazard.title}</h3>
                <p>{hazard.summary}</p>
                <p className="fine-print">{hazard.state} • {hazard.source}</p>
                <button className="text-button" type="button" onClick={() => onSelectState(hazard.state)}>View on map →</button>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
