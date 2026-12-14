import { StatePanel } from '../components/StatePanel';
import { StateTable } from '../components/StateTable';
import type { FeedSnapshot, StateStatus } from '../types';

interface Props {
  feed: FeedSnapshot;
  selected?: StateStatus;
  selectedState: string | null;
  onSelectState: (name: string) => void;
  onCloseState: () => void;
  query: string;
  onQueryChange: (value: string) => void;
}

export function StatesPage({ feed, selected, selectedState, onSelectState, onCloseState, query, onQueryChange }: Props) {
  return (
    <>
      <section className="page-intro">
        <p className="eyebrow dark">States</p>
        <h1>Weather and water status for every state</h1>
        <p>Search for a state, open it, and see the forecast, water level, humidity and next action.</p>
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
