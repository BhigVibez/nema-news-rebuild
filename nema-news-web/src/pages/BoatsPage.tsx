import { BoatPanel } from '../components/BoatPanel';
import type { FeedSnapshot } from '../types';

interface Props {
  feed: FeedSnapshot;
  onSelectState: (name: string) => void;
}

export function BoatsPage({ feed, onSelectState }: Props) {
  return (
    <>
      <section className="page-intro">
        <p className="eyebrow dark">Boats</p>
        <h1>Boat hazards and mishaps</h1>
        <p>See river and boat risks reported in the feed, then open the state for action.</p>
      </section>
      <BoatPanel hazards={feed.hazards} onSelectState={onSelectState} />
    </>
  );
}
