import { Link, NavLink } from 'react-router-dom';
import { MdaDropdown } from './MdaDropdown';
import { TopAgencies } from './TopAgencies';

interface HeaderProps {
  onRefresh: () => void;
  refreshing: boolean;
}

export function Header({ onRefresh, refreshing }: HeaderProps) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <NavLink className="brand" to="/" aria-label="NEWS dashboard home">
          <span className="brand-mark">
            <img src="/logos/nigeria-coat-of-arms.svg" alt="Nigerian Coat of Arms" className="brand-logo" />
          </span>
          <span className="brand-copy">
            <span className="brand-kicker">Official national portal</span>
            <strong>Nigeria Early Warning System <span className="brand-accent">(NEWS)</span></strong>
            <span className="brand-sub">Unified National Multi-hazard Early Warning Portal</span>
          </span>
        </NavLink>

        <div className="header-right">
          <TopAgencies />
          <div className="header-actions">
            <button className="refresh-button" type="button" onClick={onRefresh} disabled={refreshing}>
              <span className="refresh-icon" aria-hidden="true">↻</span>
              {refreshing ? 'Checking...' : 'Refresh'}
            </button>
            <Link className="header-cta" to="/hazards">Open map</Link>
          </div>
        </div>
      </div>

      <div className="nav-row">
        <nav className="main-nav" aria-label="Main navigation">
          <NavLink to="/" end><span className="nav-dot nav-dot-green" aria-hidden="true" />Dashboard</NavLink>
          <MdaDropdown />
          <NavLink to="/hazards"><span className="nav-dot nav-dot-red" aria-hidden="true" />Hazard detection</NavLink>
          <NavLink to="/forecast"><span className="nav-dot nav-dot-blue" aria-hidden="true" />Impact forecast</NavLink>
          <NavLink to="/alerts"><span className="nav-dot nav-dot-orange" aria-hidden="true" />Actionable alerts</NavLink>
          <NavLink to="/preparedness"><span className="nav-dot nav-dot-green" aria-hidden="true" />Preparedness</NavLink>
        </nav>
      </div>
    </header>
  );
}
