import { ConflictPanel } from '../components/ConflictPanel';
import type { FeedSnapshot } from '../types';

interface Props {
  feed: FeedSnapshot;
  area: string;
  onAreaChange: (value: string) => void;
  onSelectState: (name: string) => void;
}

export function ConflictsPage({ feed, area, onAreaChange, onSelectState }: Props) {
  return (
    <>
      <section className="page-intro">
        <p className="eyebrow dark">Conflicts</p>
        <h1>Security and conflict updates by area</h1>
        <p>Pick an area of interest to see reports for that location.</p>
      </section>
      <ConflictPanel hazards={feed.hazards} states={feed.states} area={area} onAreaChange={onAreaChange} onSelectState={onSelectState} />
    </>
  );
}
