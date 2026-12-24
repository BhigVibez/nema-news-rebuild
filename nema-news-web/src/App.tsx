import { useCallback, useEffect, useMemo, useState } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { DashboardRail } from './components/DashboardRail';
import { Header } from './components/Header';
import { AlertsPage } from './pages/AlertsPage';
import { DashboardPage } from './pages/DashboardPage';
import { ForecastPage } from './pages/ForecastPage';
import { HazardForecastPage } from './pages/HazardForecastPage';
import { HazardsPage } from './pages/HazardsPage';
import { LandingPage } from './pages/LandingPage';
import { MdaDirectoryPage } from './pages/MdaDirectoryPage';
import { NccReportDeskPage } from './pages/NccReportDeskPage';
import { PreparednessPage } from './pages/PreparednessPage';
import { loadFeed } from './data/feed';
import type { FeedSnapshot } from './types';
import { highestLevel, levelLabel } from './utils';

const FEED_CONFIGURED = Boolean(import.meta.env.VITE_NEWS_FEED_URL);

export default function App() {
  const [feed, setFeed] = useState<FeedSnapshot | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [area, setArea] = useState('All states');
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const location = useLocation();

  const selectedState = searchParams.get('state');
  const isLanding = location.pathname === '/';

  const refresh = useCallback(async () => {
    try {
      const data = await loadFeed();
      setFeed(data);
      setError(null);
    } catch (reason: unknown) {
      setError(reason instanceof Error ? reason.message : 'Could not load the feed.');
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  useEffect(() => {
    if (!FEED_CONFIGURED) return;
    const id = window.setInterval(() => {
      void refresh();
    }, 60000);
    return () => window.clearInterval(id);
  }, [refresh]);

  const handleSelectState = useCallback((name: string) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.set('state', name);
      return next;
    });
    setArea(name);
  }, [setSearchParams]);

  const handleCloseState = useCallback(() => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.delete('state');
      return next;
    });
  }, [setSearchParams]);

  const selected = useMemo(
    () => feed?.states.find((state) => state.name === selectedState),
    [feed, selectedState],
  );

  if (error) {
    return (
      <div className="loading-screen">
        <h1>Feed error</h1>
        <p>{error}</p>
        <button className="button-link" type="button" onClick={() => void refresh()}>Try again</button>
      </div>
    );
  }

  if (!feed) {
    return (
      <div className="loading-screen">
        <h1>Loading NEWS dashboard...</h1>
        <p>Getting the latest map and updates.</p>
      </div>
    );
  }

  return (
    <div className={`app-shell ${isLanding ? 'app-shell-public' : ''}`} id="top">
      {!isLanding && <Header notifications={feed.notifications} />}

      <div className={isLanding ? 'public-frame' : 'dashboard-frame'}>
        <main className={isLanding ? 'public-main' : 'dashboard-main'}>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<Navigate to="/dashboard" replace />} />

            <Route path="/dashboard" element={<DashboardPage feed={feed} selected={selected} selectedState={selectedState} onSelectState={(name) => { handleSelectState(name); }} onCloseState={handleCloseState} />} />
            <Route path="/hazards" element={<HazardsPage feed={feed} selected={selected} selectedState={selectedState} onSelectState={handleSelectState} onCloseState={handleCloseState} />} />
            <Route path="/forecast" element={<ForecastPage feed={feed} selected={selected} selectedState={selectedState} onSelectState={handleSelectState} onCloseState={handleCloseState} query={query} onQueryChange={setQuery} />} />
            <Route path="/forecast/:slug" element={<HazardForecastPage feed={feed} onSelectState={(name) => { handleSelectState(name); navigate(`/forecast?state=${encodeURIComponent(name)}`); }} />} />
            <Route path="/alerts" element={<AlertsPage feed={feed} area={area} onAreaChange={setArea} onSelectState={(name) => { handleSelectState(name); navigate(`/forecast?state=${encodeURIComponent(name)}`); }} />} />
            <Route path="/preparedness" element={<PreparednessPage feed={feed} onSelectState={(name) => { handleSelectState(name); navigate(`/forecast?state=${encodeURIComponent(name)}`); }} />} />
            <Route path="/mdas" element={<MdaDirectoryPage />} />
            <Route path="/mda/ncc" element={<NccReportDeskPage feed={feed} />} />
            <Route path="/mda" element={<Navigate to="/mdas" replace />} />
            <Route path="/states" element={<Navigate to="/forecast" replace />} />
            <Route path="/boats" element={<Navigate to="/preparedness" replace />} />
            <Route path="/agencies" element={<Navigate to="/mdas" replace />} />
            <Route path="/conflicts" element={<Navigate to="/alerts" replace />} />
            <Route path="/resources" element={<Navigate to="/preparedness" replace />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        {!isLanding && <DashboardRail />}
      </div>

      {!isLanding && (
        <footer className="site-footer">
          <p>Nigeria Early Warning System (NEWS) - Unified National Multi-hazard Early Warning Portal.</p>
          <p className="fine-print">
            Current highest level: {levelLabel(highestLevel(feed.states.map((state) => state.level)))}.
            {feed.live ? ' Live feed connected.' : ' Waiting for live feed connection.'}
          </p>
        </footer>
      )}
    </div>
  );
}
