interface HeaderProps {
  live: boolean;
  updatedAt: string;
}

export function Header({ live, updatedAt }: HeaderProps) {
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
        <span className={`feed-badge ${live ? 'live' : 'demo'}`}>
          {live ? 'Live feed' : 'Demo data'}
        </span>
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

      <div className="header-subline">Feed status: {live ? 'connected' : 'not configured'} - {updatedAt}</div>
    </header>
  );
}
