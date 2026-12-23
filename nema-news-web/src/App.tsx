import { useCallback, useEffect, useMemo, useState } from 'react';
import type { ReactElement } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { DashboardRail } from './components/DashboardRail';
import { Header } from './components/Header';
import { isSignedIn } from './auth';
import { AlertsPage } from './pages/AlertsPage';
import { DashboardPage } from './pages/DashboardPage';
import { ForecastPage } from './pages/ForecastPage';
import { HazardForecastPage } from './pages/HazardForecastPage';
import { HazardsPage } from './pages/HazardsPage';
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { MdaDirectoryPage } from './pages/MdaDirectoryPage';
import { NccReportDeskPage } from './pages/NccReportDeskPage';
import { PreparednessPage } from './pages/PreparednessPage';
import { loadFeed } from './data/feed';
import type { FeedSnapshot } from './types';
import { highestLevel, levelLabel } from './utils';

const FEED_CONFIGURED = Boolean(import.meta.env.VITE_NEWS_FEED_URL);

function RequireAuth({ children }: { children: ReactElement }) {
  const location = useLocation();
  if (!isSignedIn()) return <Navigate to="/login" replace state={{ from: location }} />;
  return children;
}

export default function App() {
  const [feed, setFeed] = useState<FeedSnapshot | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [area, setArea] = useState('All states');
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const location = useLocation();

  const selectedState = searchParams.get('state');
  const isPublic = location.pathname === '/' || location.pathname === '/login';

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
    <div className={`app-shell ${isPublic ? 'app-shell-public' : ''}`} id="top">
      {!isPublic && <Header notifications={feed.notifications} />}

      <div className={isPublic ? 'public-frame' : 'dashboard-frame'}>
        <main className={isPublic ? 'public-main' : 'dashboard-main'}>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />

            <Route path="/dashboard" element={<RequireAuth><DashboardPage feed={feed} selected={selected} selectedState={selectedState} onSelectState={(name) => { handleSelectState(name); }} onCloseState={handleCloseState} /></RequireAuth>} />
            <Route path="/hazards" element={<RequireAuth><HazardsPage feed={feed} selected={selected} selectedState={selectedState} onSelectState={handleSelectState} onCloseState={handleCloseState} /></RequireAuth>} />
            <Route path="/forecast" element={<RequireAuth><ForecastPage feed={feed} selected={selected} selectedState={selectedState} onSelectState={handleSelectState} onCloseState={handleCloseState} query={query} onQueryChange={setQuery} /></RequireAuth>} />
            <Route path="/forecast/:slug" element={<RequireAuth><HazardForecastPage feed={feed} onSelectState={(name) => { handleSelectState(name); navigate(`/forecast?state=${encodeURIComponent(name)}`); }} /></RequireAuth>} />
            <Route path="/alerts" element={<RequireAuth><AlertsPage feed={feed} area={area} onAreaChange={setArea} onSelectState={(name) => { handleSelectState(name); navigate(`/forecast?state=${encodeURIComponent(name)}`); }} /></RequireAuth>} />
            <Route path="/preparedness" element={<RequireAuth><PreparednessPage feed={feed} onSelectState={(name) => { handleSelectState(name); navigate(`/forecast?state=${encodeURIComponent(name)}`); }} /></RequireAuth>} />
            <Route path="/mdas" element={<RequireAuth><MdaDirectoryPage /></RequireAuth>} />
            <Route path="/mda/ncc" element={<RequireAuth><NccReportDeskPage feed={feed} /></RequireAuth>} />
            <Route path="/mda" element={<Navigate to="/mdas" replace />} />
            <Route path="/states" element={<Navigate to="/forecast" replace />} />
            <Route path="/boats" element={<Navigate to="/preparedness" replace />} />
            <Route path="/agencies" element={<Navigate to="/mdas" replace />} />
            <Route path="/conflicts" element={<Navigate to="/alerts" replace />} />
            <Route path="/resources" element={<Navigate to="/preparedness" replace />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        {!isPublic && <DashboardRail />}
      </div>

      {!isPublic && (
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
