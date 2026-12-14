import { NavLink } from 'react-router-dom';

interface HeaderProps {
  live: boolean;
  updatedAt: string;
  onRefresh: () => void;
  refreshing: boolean;
}

export function Header({ live, updatedAt, onRefresh, refreshing }: HeaderProps) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <NavLink className="brand" to="/" aria-label="NEWS dashboard home">
          <span className="brand-mark" aria-hidden="true">N</span>
          <span className="brand-copy">
            <strong>Nigeria Early Warning System (NEWS)</strong>
            <span>Unified National Multi-hazard Early Warning Portal</span>
          </span>
        </NavLink>
        <div className="header-actions">
          <span className={`feed-badge ${live ? 'live' : 'offline'}`}>
            {live ? 'Live feed' : 'Feed offline'}
          </span>
          <button className="refresh-button" type="button" onClick={onRefresh} disabled={refreshing}>
            {refreshing ? 'Checking...' : 'Refresh'}
          </button>
        </div>
      </div>

      <nav className="main-nav" aria-label="Main navigation">
        <NavLink to="/" end>Dashboard</NavLink>
        <NavLink to="/hazards">Hazard detection</NavLink>
        <NavLink to="/forecast">Impact forecast</NavLink>
        <NavLink to="/alerts">Actionable alerts</NavLink>
        <NavLink to="/preparedness">Preparedness</NavLink>
      </nav>

      <div className="header-subline">Feed status: {live ? 'connected' : 'waiting for live feed'} - updated {updatedAt}</div>
    </header>
  );
}
