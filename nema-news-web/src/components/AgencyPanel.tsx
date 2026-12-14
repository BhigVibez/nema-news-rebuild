import type { AgencyFlow, StateStatus } from '../types';
import { highestLevel, levelLabel } from '../utils';

interface AgencyPanelProps {
  flows: AgencyFlow[];
  states: StateStatus[];
  live: boolean;
}

export function AgencyPanel({ flows, states, live }: AgencyPanelProps) {
  const merged = highestLevel(states.map((state) => state.level));
  const topState = states.find((state) => state.level === merged);

  const inputs = [
    { source: 'NiMet', signal: 'Rainfall and wind forecast', threshold: 'Heavy rain threshold', level: 'watch' as const },
    { source: 'NIHSA', signal: 'River water level', threshold: 'Flood threshold', level: 'warning' as const },
    { source: 'NASRDA', signal: 'Satellite hazard indicator', threshold: 'Cloud and land-surface change', level: 'watch' as const },
    { source: 'NCC', signal: 'Alert delivery capability', threshold: 'Broadcast route available', level: 'normal' as const },
    { source: 'ECOWAS', signal: 'Regional outlook', threshold: 'Cross-border risk signal', level: 'watch' as const },
  ];

  return (
    <section className="content-card" id="agencies">
      <div className="card-heading">
        <div>
          <h2>Partner agency data flow</h2>
          <p className="muted">What each partner sends and receives, plus the harmonised alert.</p>
        </div>
        <span className={`feed-badge ${live ? 'live' : 'demo'}`}>{live ? 'Live' : 'Demo'}</span>
      </div>

      <div className="harmony-row">
        <div>
          <p className="eyebrow">Harmonised alert</p>
          <strong className={`big-level ${merged}`}>{levelLabel(merged)}</strong>
          <p className="fine-print">Precedence: Warning (red) &gt; Watch (orange) &gt; Normal (green).</p>
        </div>
        <div>
          <p className="eyebrow">Current driver</p>
          <p>{topState ? `${topState.name}: ${topState.trigger}` : 'No driver in feed'}</p>
          <p className="fine-print">Source: {topState?.source ?? 'none'} - Confidence: {topState?.confidence ?? 'n/a'} - Review: {topState?.approval ?? 'n/a'}</p>
        </div>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Agency</th>
              <th>Role</th>
              <th>Sends to NEWS</th>
              <th>Receives from NEWS</th>
              <th>Status</th>
              <th>Last sync</th>
            </tr>
          </thead>
          <tbody>
            {flows.map((flow) => (
              <tr key={flow.agency}>
                <td><strong>{flow.agency}</strong></td>
                <td>{flow.role}</td>
                <td>{flow.sends}</td>
                <td>{flow.receives}</td>
                <td><span className={`status-pill ${flow.status === 'Connected' ? 'normal' : 'watch'}`}>{flow.status}</span></td>
                <td>{flow.lastSync}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h3 className="subhead">Merged model inputs</h3>
      <div className="item-grid compact">
        {inputs.map((input) => (
          <article className="item-card" key={input.source}>
            <div className="item-top">
              <strong>{input.source}</strong>
              <span className={`mini-dot ${input.level}`} />
            </div>
            <p>{input.signal}</p>
            <p className="fine-print">Threshold: {input.threshold}</p>
          </article>
        ))}
      </div>
      <p className="fine-print">
        Timestamps, confidence and approval status travel with each input. No live agency account is configured in this build.
      </p>
    </section>
  );
}
