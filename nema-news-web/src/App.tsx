import { useCallback, useEffect, useMemo, useState } from 'react';
import { Header } from './components/Header';
import { HazardMap } from './components/HazardMap';
import { AlertsPanel } from './components/AlertsPanel';
import { StatePanel } from './components/StatePanel';
import { StateTable } from './components/StateTable';
import { BoatPanel } from './components/BoatPanel';
import { AgencyPanel } from './components/AgencyPanel';
import { ConflictPanel } from './components/ConflictPanel';
import { Resources } from './components/Resources';
import { loadFeed } from './data/feed';
import type { FeedSnapshot } from './types';
import { formatTime, highestLevel, levelLabel } from './utils';

export default function App() {
  const [feed, setFeed] = useState<FeedSnapshot | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [selectedState, setSelectedState] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [area, setArea] = useState('All states');

  useEffect(() => {
    let active = true;
    loadFeed()
      .then((data) => {
        if (active) setFeed(data);
      })
      .catch((reason: unknown) => {
        if (active) setError(reason instanceof Error ? reason.message : 'Could not load the feed.');
      });
    return () => {
      active = false;
    };
  }, []);

  const handleSelectState = useCallback((name: string) => {
    setSelectedState(name);
  }, []);

  const handleCloseState = useCallback(() => {
    setSelectedState(null);
  }, []);

  const selected = useMemo(
    () => feed?.states.find((state) => state.name === selectedState),
    [feed, selectedState],
  );

  const counts = useMemo(() => {
    const states = feed?.states ?? [];
    return {
      warning: states.filter((state) => state.level === 'warning').length,
      watch: states.filter((state) => state.level === 'watch').length,
      normal: states.filter((state) => state.level === 'normal').length,
    };
  }, [feed]);

  if (error) {
    return (
      <div className="loading-screen">
        <h1>Feed error</h1>
        <p>{error}</p>
      </div>
    );
  }

  if (!feed) {
    return (
      <div className="loading-screen">
        <h1>Loading NEWS dashboard...</h1>
        <p>Preparing the map and current feed.</p>
      </div>
    );
  }

  return (
    <div className="app-shell" id="top">
      <Header live={feed.live} updatedAt={formatTime(feed.generatedAt)} />

      <main>
        <section className="hero">
          <div>
            <p className="eyebrow">NEMA early warning</p>
            <h1>See the hazard. Know what to do.</h1>
            <p className="hero-copy">
              One simple place to check hazard maps, alerts, boat risks, partner data and conditions
              in every state.
            </p>
          </div>
          <div className="hero-counts">
            <div><span className="dot warning" /><strong>{counts.warning}</strong><span>Warning</span></div>
            <div><span className="dot watch" /><strong>{counts.watch}</strong><span>Watch</span></div>
            <div><span className="dot normal" /><strong>{counts.normal}</strong><span>Normal</span></div>
          </div>
        </section>

        {feed.notice && <div className="notice-banner" role="status">{feed.notice}</div>}

        <div className="focus-strip" aria-label="Dashboard focus areas">
          <span>1. Hazard map and notifications</span>
          <span>2. Boat hazards and mishaps</span>
          <span>3. Partner models and thresholds</span>
          <span>4. Weather and water in every state</span>
        </div>

        <section className="map-layout" id="map">
          <HazardMap
            states={feed.states}
            hazards={feed.hazards}
            selectedState={selectedState}
            onSelectState={handleSelectState}
          />
          <div className="map-sidebar">
            <AlertsPanel notifications={feed.notifications} />
            <StatePanel state={selected} hazards={feed.hazards} onClose={handleCloseState} />
          </div>
        </section>

        <section id="states" className="section-block">
          <StateTable
            states={feed.states}
            query={query}
            onQueryChange={setQuery}
            selectedState={selectedState}
            onSelectState={handleSelectState}
          />
        </section>

        <section className="section-block">
          <BoatPanel hazards={feed.hazards} onSelectState={handleSelectState} />
        </section>

        <section className="section-block">
          <AgencyPanel flows={feed.flows} states={feed.states} live={feed.live} />
        </section>

        <section className="section-block">
          <ConflictPanel
            hazards={feed.hazards}
            states={feed.states}
            area={area}
            onAreaChange={setArea}
            onSelectState={handleSelectState}
          />
        </section>

        <section className="section-block">
          <Resources />
        </section>
      </main>

      <footer className="site-footer">
        <p>
          Nigeria Early Warning System (NEWS) - Unified National Multi-hazard Early Warning Portal.
        </p>
        <p className="fine-print">
          Current highest level: {levelLabel(highestLevel(feed.states.map((state) => state.level)))}.
          Demo data is not for emergency decisions.
        </p>
      </footer>
    </div>
  );
}
