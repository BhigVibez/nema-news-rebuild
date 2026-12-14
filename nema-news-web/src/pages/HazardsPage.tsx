import { HazardMap } from '../components/HazardMap';
import { StatePanel } from '../components/StatePanel';
import type { FeedSnapshot, StateStatus } from '../types';
import { highestLevel, levelLabel } from '../utils';

interface Props {
  feed: FeedSnapshot;
  selected?: StateStatus;
  selectedState: string | null;
  onSelectState: (name: string) => void;
  onCloseState: () => void;
}

export function HazardsPage({ feed, selected, selectedState, onSelectState, onCloseState }: Props) {
  const top = highestLevel(feed.states.map((s) => s.level));
  const types = Array.from(new Set(feed.hazards.map((h) => h.type)));

  return (
    <>
      <section className="page-intro">
        <p className="eyebrow dark">Focus 1</p>
        <h1>Hazard detection</h1>
        <p>See the types of hazards reported, where they are, and the highest level of threat right now.</p>
      </section>

      <div className="summary-grid">
        <article className="summary-card">
          <span className="summary-label">Highest threat level</span>
          <strong className={`big-level ${top}`}>{levelLabel(top)}</strong>
          <p className="muted">Based on the current feed across all states.</p>
        </article>
        <article className="summary-card">
          <span className="summary-label">Hazard types detected</span>
          <div className="tag-row">
            {types.length ? types.map((type) => <span className="tag" key={type}>{type}</span>) : <span className="muted">No hazard types in feed.</span>}
          </div>
        </article>
        <article className="summary-card">
          <span className="summary-label">Active reports</span>
          <strong className="summary-number">{feed.hazards.length}</strong>
          <p className="muted">Reports shown on the map and in alerts.</p>
        </article>
      </div>

      <section className="map-layout">
        <HazardMap states={feed.states} hazards={feed.hazards} selectedState={selectedState} onSelectState={onSelectState} />
        <div className="map-sidebar">
          <StatePanel state={selected} hazards={feed.hazards} onClose={onCloseState} />
        </div>
      </section>
    </>
  );
}
