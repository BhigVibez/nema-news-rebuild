import { useState } from 'react';
import { Link } from 'react-router-dom';
import { HazardMap } from '../components/HazardMap';
import { AlertsPanel } from '../components/AlertsPanel';
import { StatePanel } from '../components/StatePanel';
import { HAZARD_PROFILES, levelFromRank, rankForLevel } from '../data/hazardProfiles';
import type { FeedSnapshot, HazardEvent, StateStatus } from '../types';
import { highestLevel, levelLabel } from '../utils';

interface Props {
  feed: FeedSnapshot;
  selected?: StateStatus;
  selectedState: string | null;
  onSelectState: (name: string) => void;
  onCloseState: () => void;
}

function itemReportLabel(count: number): string {
  if (count === 0) return 'No active report';
  return `${count} active report${count === 1 ? '' : 's'}`;
}

export function DashboardPage({ feed, selected, selectedState, onSelectState, onCloseState }: Props) {
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const topHazards = feed.hazards.slice(0, 4);
  const top = highestLevel(feed.states.map((s) => s.level));

  const hazardTypeRows = HAZARD_PROFILES.map((profile) => {
    const matches = feed.hazards.filter((hazard) => hazard.type === profile.key);
    const rank = matches.reduce((max, hazard) => Math.max(max, rankForLevel(hazard.level)), 0);
    return {
      ...profile,
      level: levelFromRank(rank),
      rank,
      reportCount: matches.length,
      affectedStates: Array.from(new Set(matches.map((match) => match.state))),
    };
  }).sort((a, b) => b.rank - a.rank || b.reportCount - a.reportCount || a.label.localeCompare(b.label));

  const active = hazardTypeRows.find((item) => item.key === activeKey) ?? hazardTypeRows[0];
  const activePlaces = active.affectedStates.length > 0
    ? active.affectedStates.join(', ')
    : 'Nationwide monitoring';

  return (
    <>
      <section className="hazard-severity-hero" aria-labelledby="hazard-severity-title">
        <div className="hazard-severity-head">
          <div>
            <p className="eyebrow dark">Nigeria hazard situation</p>
            <h1 id="hazard-severity-title">Hazard types by severity in Nigeria</h1>
            <p className="hazard-severity-copy">
              Hover over a hazard to see its image and impact details. Open it for the full forecast.
            </p>
          </div>
          <div className="hazard-severity-summary">
            <span className={`status-pill ${hazardTypeRows[0].level}`}>Highest: {hazardTypeRows[0].label}</span>
            <span className="hazard-severity-note">
              {feed.live ? 'Live feed connected' : 'Reference data shown'}
            </span>
          </div>
        </div>

        <div className="hazard-explorer">
          <div className="hazard-list" role="list" aria-label="Hazard types ordered by severity">
            {hazardTypeRows.map((item, index) => (
              <Link
                role="listitem"
                to={`/forecast/${item.slug}`}
                key={item.key}
                className={`hazard-list-row severity-${item.level} ${active.key === item.key ? 'is-active' : ''}`}
                onMouseEnter={() => setActiveKey(item.key)}
                onFocus={() => setActiveKey(item.key)}
                aria-label={`Open ${item.label} impact forecast`}
              >
                <span className="hazard-list-index">{String(index + 1).padStart(2, '0')}</span>
                <span className="hazard-list-name">{item.label}</span>
                <span className={`hazard-list-level level-${item.level}`}>{levelLabel(item.level)}</span>
                <img className="hazard-list-mobile-image" src={item.image} alt="" />
                <span className="hazard-list-arrow" aria-hidden="true">→</span>
              </Link>
            ))}
          </div>

          <div className={`hazard-image-stack severity-${active.level}`} aria-live="polite">
            {hazardTypeRows.map((item) => (
              <div
                className={`hazard-image-layer ${active.key === item.key ? 'is-active' : ''}`}
                key={item.key}
                aria-hidden={active.key !== item.key}
              >
                <img src={item.image} alt={active.key === item.key ? item.imageAlt : ''} loading="lazy" />
              </div>
            ))}
            <div className="hazard-image-overlay">
              <p className="map-kicker">Impact snapshot</p>
              <h2>{active.label}</h2>
              <p className="hazard-image-overlay-desc">{active.description}</p>
              <div className="hazard-overlay-facts">
                <span className="hazard-overlay-fact">{levelLabel(active.level)} severity</span>
                <span className="hazard-overlay-fact">
                  {itemReportLabel(active.reportCount)}
                </span>
                <span className="hazard-overlay-fact">{activePlaces}</span>
              </div>
              <p className="hazard-overlay-impact">{active.forecast}</p>
              <div className="hazard-overlay-actions">
                <Link className="text-button" to={`/forecast/${active.slug}`}>
                  View full impact forecast →
                </Link>
                <a className="hazard-photo-credit" href={active.imageSourceUrl} target="_blank" rel="noreferrer">
                  Photo: {active.imageSource}
                </a>
              </div>
            </div>
          </div>
        </div>
        <p className="hazard-severity-footnote">
          Severity order: Red (Warning) &gt; Orange (Watch) &gt; Green (Normal). Details reflect the current feed; connect a live feed for real-time updates.
        </p>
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
