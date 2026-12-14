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
        <a className="brand" href="#top" aria-label="NEWS dashboard home">
          <span className="brand-mark" aria-hidden="true">N</span>
          <span className="brand-copy">
            <strong>Nigeria Early Warning System (NEWS)</strong>
            <span>Unified National Multi-hazard Early Warning Portal</span>
          </span>
        </a>
        <div className="header-actions">
          <span className={`feed-badge ${live ? 'live' : 'demo'}`}>
            {live ? 'Live feed' : 'Demo data'}
          </span>
          <button className="refresh-button" type="button" onClick={onRefresh} disabled={refreshing}>
            {refreshing ? 'Checking...' : 'Refresh'}
          </button>
        </div>
      </div>

      <nav className="main-nav" aria-label="Main navigation">
        <a href="#map">Map</a>
        <a href="#alerts">Alerts</a>
        <a href="#states">States</a>
        <a href="#boats">Boats</a>
        <a href="#agencies">Agencies</a>
        <a href="#conflicts">Conflicts</a>
        <a href="#resources">Resources</a>
      </nav>

      <div className="header-subline">Feed status: {live ? 'connected' : 'not configured'} - updated {updatedAt}</div>
    </header>
  );
}
