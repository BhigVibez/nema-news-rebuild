import { Link, useNavigate, useParams } from 'react-router-dom';
import { IMPACT_ESTIMATE_NOTE, ImpactEstimateGrid } from '../components/ImpactEstimate';
import { estimateForLevel, findProfileBySlug, levelFromRank, rankForLevel } from '../data/hazardProfiles';
import type { FeedSnapshot } from '../types';
import { formatTime, levelLabel } from '../utils';

interface Props {
  feed: FeedSnapshot;
  onSelectState: (name: string) => void;
}

export function HazardForecastPage({ feed, onSelectState }: Props) {
  const { slug } = useParams();
  const navigate = useNavigate();
  const profile = findProfileBySlug(slug);

  if (!profile) {
    return (
      <section className="page-intro">
        <p className="eyebrow dark">Hazard impact forecast</p>
        <h1>Hazard not found</h1>
        <p>Choose a hazard from the landing page to see its impact forecast.</p>
        <p><Link className="text-button" to="/hazards">Back to hazard types →</Link></p>
      </section>
    );
  }

  const reports = feed.hazards.filter((hazard) => hazard.type === profile.key);
  const rank = reports.reduce((max, hazard) => Math.max(max, rankForLevel(hazard.level)), 0);
  const level = levelFromRank(rank);
  const states = Array.from(new Set(reports.map((hazard) => hazard.state)));

  const openStateForecast = (state: string) => {
    onSelectState(state);
    navigate(`/forecast?state=${encodeURIComponent(state)}`);
  };

  return (
    <>
      <section className="page-intro hazard-detail-intro">
        <Link className="back-link" to="/hazards">← Hazard types by severity</Link>
        <div className="hazard-detail-title">
          <img className="hazard-detail-image" src={profile.image} alt={profile.imageAlt} />
          <div className="hazard-detail-copy">
            <p className="eyebrow dark">Hazard impact forecast</p>
            <h1>{profile.label}</h1>
            <p>{profile.description}</p>
          </div>
          <span className={`status-pill ${level}`}>{levelLabel(level)}</span>
        </div>
      </section>

      <section className="hazard-detail-grid">
        <article className="content-card hazard-detail-main">
          <div className="card-heading">
            <div>
              <p className="map-kicker">Impact forecast</p>
              <h2>What may happen</h2>
            </div>
          </div>
          <p className="hazard-detail-lead">{profile.forecast}</p>
          <div className="hazard-detail-block">
            <p className="eyebrow dark">Expected impact</p>
            <p>{profile.impact}</p>
          </div>
          <div className="hazard-detail-block">
            <p className="eyebrow dark">Estimated casualties and losses</p>
            <ImpactEstimateGrid estimate={estimateForLevel(profile.impactEstimate, level)} />
            <p className="fine-print">{IMPACT_ESTIMATE_NOTE}</p>
          </div>
          <div className="hazard-detail-block">
            <p className="eyebrow dark">Recommended action</p>
            <p>{profile.action}</p>
          </div>
          <p className="fine-print">
            Guidance is based on the reference hazard profile and the current NEWS feed.
            {feed.live ? ' Live feed connected.' : ' Reference data shown; connect a live feed for real-time updates.'}
          </p>
        </article>

        <aside className="content-card hazard-detail-side">
          <p className="map-kicker">Current situation</p>
          <div className="hazard-detail-stat">
            <span>Active reports</span>
            <strong>{reports.length}</strong>
          </div>
          <div className="hazard-detail-stat">
            <span>States with reports</span>
            <strong>{states.length}</strong>
          </div>
          <div className="hazard-detail-block">
            <p className="eyebrow dark">Alert trigger</p>
            <p>{profile.trigger}</p>
          </div>
          <div className="hazard-detail-block">
            <p className="eyebrow dark">Typical data partners</p>
            <div className="partner-chips">
              {profile.partners.map((partner) => (
                <span className="partner-chip" key={partner}>{partner}</span>
              ))}
            </div>
            <p className="fine-print">Names show typical contributors, not live integration status.</p>
          </div>
        </aside>
      </section>

      <section className="content-card section-block">
        <div className="card-heading">
          <div>
            <p className="map-kicker">Reports in current feed</p>
            <h2>{profile.label} updates</h2>
            <p className="muted">Select a state to see its wider forecast and status.</p>
          </div>
          <Link className="text-button" to="/forecast">Full forecast →</Link>
        </div>
        {reports.length === 0 ? (
          <p className="empty-state">No active {profile.label.toLowerCase()} report in the current feed. Continue normal monitoring.</p>
        ) : (
          <div className="item-grid">
            {reports.map((hazard) => (
              <article className={`item-card item-${hazard.level}`} key={hazard.id}>
                <div className="item-top">
                  <span className={`status-pill ${hazard.level}`}>{levelLabel(hazard.level)}</span>
                  <span className="item-type">{hazard.state}{hazard.lga ? ` · ${hazard.lga}` : ''}</span>
                </div>
                <h3>{hazard.title}</h3>
                <p>{hazard.summary}</p>
                <p className="fine-print">{formatTime(hazard.time)} • {hazard.source}</p>
                <button className="text-button" type="button" onClick={() => openStateForecast(hazard.state)}>
                  View state forecast →
                </button>
              </article>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
