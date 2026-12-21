import { IMPACT_ESTIMATE_NOTE, ImpactEstimateGrid } from '../components/ImpactEstimate';
import { StatePanel } from '../components/StatePanel';
import { StateTable } from '../components/StateTable';
import { estimateForLevel, HAZARD_PROFILES, levelFromRank, rankForLevel, sumEstimates } from '../data/hazardProfiles';
import type { FeedSnapshot, StateStatus } from '../types';
import { highestLevel, levelLabel } from '../utils';

interface Props {
  feed: FeedSnapshot;
  selected?: StateStatus;
  selectedState: string | null;
  onSelectState: (name: string) => void;
  onCloseState: () => void;
  query: string;
  onQueryChange: (value: string) => void;
}

export function ForecastPage({ feed, selected, selectedState, onSelectState, onCloseState, query, onQueryChange }: Props) {
  const top = highestLevel(feed.states.map((s) => s.level));
  const impacted = feed.states.filter((s) => s.level !== 'normal');

  const totalEstimate = sumEstimates(
    HAZARD_PROFILES.map((profile) => {
      const rank = feed.hazards
        .filter((hazard) => hazard.type === profile.key)
        .reduce((max, hazard) => Math.max(max, rankForLevel(hazard.level)), 0);
      return estimateForLevel(profile.impactEstimate, levelFromRank(rank));
    }),
  );

  return (
    <>
      <section className="page-intro">
        <p className="eyebrow dark">Focus 2</p>
        <h1>Impact forecast</h1>
        <p>See the expected impact for each hazard and one clear consolidated forecast for action.</p>
      </section>

      <section className="content-card section-block">
        <div className="card-heading">
          <div>
            <h2>Single consolidated forecast</h2>
            <p className="muted">One national view built from the current state and hazard reports.</p>
          </div>
          <span className={`status-pill ${top}`}>{levelLabel(top)}</span>
        </div>
        <div className="harmony-row">
          <div>
            <p className="eyebrow dark">Overall level</p>
            <strong className={`big-level ${top}`}>{levelLabel(top)}</strong>
            <p className="fine-print">This is the highest level found across all states.</p>
          </div>
          <div>
            <p className="eyebrow dark">Expected impact</p>
            <p>{impacted.length > 0
              ? `${impacted.length} state(s) need attention. People in flood, river and low areas should follow local guidance and avoid risky travel.`
              : 'No elevated impact in the current feed. Continue normal monitoring.'}</p>
            <p className="fine-print">Source: {feed.live ? 'Live feed' : 'Awaiting live feed'} - Updated: {new Date(feed.generatedAt).toLocaleString()}</p>
          </div>
        </div>
      </section>

      <section className="content-card section-block">
        <div className="card-heading">
          <div>
            <p className="map-kicker">Reference planning scenario</p>
            <h2>Estimated casualties and losses</h2>
            <p className="muted">Combined estimate across all hazards at their current alert levels.</p>
          </div>
        </div>
        <ImpactEstimateGrid estimate={totalEstimate} />
        <p className="fine-print">{IMPACT_ESTIMATE_NOTE}</p>
      </section>

      <section className="map-layout">
        <StateTable states={feed.states} query={query} onQueryChange={onQueryChange} selectedState={selectedState} onSelectState={onSelectState} />
        <div className="map-sidebar">
          <StatePanel state={selected} hazards={feed.hazards} onClose={onCloseState} />
        </div>
      </section>
    </>
  );
}
