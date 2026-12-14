import { AgencyPanel } from '../components/AgencyPanel';
import type { FeedSnapshot } from '../types';

export function AgenciesPage({ feed }: { feed: FeedSnapshot }) {
  return (
    <>
      <section className="page-intro">
        <p className="eyebrow dark">Agencies</p>
        <h1>Partner data, thresholds and alerts</h1>
        <p>See what each partner sends and receives, and how the signals combine into one alert.</p>
      </section>
      <AgencyPanel flows={feed.flows} states={feed.states} live={feed.live} />
    </>
  );
}
