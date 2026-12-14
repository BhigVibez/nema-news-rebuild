import { AlertsPanel } from '../components/AlertsPanel';
import { AgencyPanel } from '../components/AgencyPanel';
import { ConflictPanel } from '../components/ConflictPanel';
import type { FeedSnapshot } from '../types';

interface Props {
  feed: FeedSnapshot;
  area: string;
  onAreaChange: (value: string) => void;
  onSelectState: (name: string) => void;
}

export function AlertsPage({ feed, area, onAreaChange, onSelectState }: Props) {
  return (
    <>
      <section className="page-intro">
        <p className="eyebrow dark">Focus 3</p>
        <h1>Actionable alerts</h1>
        <p>Clear alerts that can reach vulnerable communities, with the right area and partner channels.</p>
      </section>

      <section className="map-layout">
        <div className="content-card" style={{padding: 0}}>
          <AgencyPanel flows={feed.flows} states={feed.states} live={feed.live} />
        </div>
        <div className="map-sidebar">
          <AlertsPanel notifications={feed.notifications} />
          <div className="side-card" style={{padding: 18}}>
            <h2 style={{marginTop:0, fontSize:18}}>How alerts reach people</h2>
            <p className="muted" style={{fontSize:13, lineHeight:1.6}}>
              NEMA approves the message. NCC and partner channels help deliver it. State teams and
              local responders use the same alert to support communities at risk.
            </p>
          </div>
        </div>
      </section>

      <section className="section-block">
        <ConflictPanel hazards={feed.hazards} states={feed.states} area={area} onAreaChange={onAreaChange} onSelectState={onSelectState} />
      </section>
    </>
  );
}
