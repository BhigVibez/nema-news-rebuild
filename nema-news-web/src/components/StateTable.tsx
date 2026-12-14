import type { StateStatus } from '../types';
import { levelLabel } from '../utils';

interface StateTableProps {
  states: StateStatus[];
  query: string;
  onQueryChange: (value: string) => void;
  selectedState: string | null;
  onSelectState: (name: string) => void;
}

export function StateTable({
  states,
  query,
  onQueryChange,
  selectedState,
  onSelectState,
}: StateTableProps) {
  const filtered = states.filter((state) =>
    state.name.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <section className="content-card">
      <div className="card-heading">
        <div>
          <h2>Forecast and weather status for every state</h2>
          <p className="muted">Search, then select a row to open it on the map.</p>
        </div>
        <label className="search-label">
          <span className="sr-only">Search states</span>
          <input
            type="search"
            value={query}
            placeholder="Find a state"
            onChange={(event) => onQueryChange(event.target.value)}
          />
        </label>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>State</th>
              <th>Status</th>
              <th>Forecast</th>
              <th>Water level</th>
              <th>Humidity</th>
              <th>Updated</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((state) => (
              <tr
                key={state.id}
                className={selectedState === state.name ? 'selected' : ''}
                onClick={() => onSelectState(state.name)}
              >
                <td><button type="button" className="row-link" onClick={() => onSelectState(state.name)}>{state.name}</button></td>
                <td><span className={`status-pill ${state.level}`}>{levelLabel(state.level)}</span></td>
                <td>{state.forecast}</td>
                <td>{state.waterLevel}</td>
                <td>{state.humidity}</td>
                <td>{state.source}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="fine-print">Showing {filtered.length} of {states.length} states. Source label comes from the active feed.</p>
    </section>
  );
}
