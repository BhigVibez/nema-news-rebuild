import { NavLink } from 'react-router-dom';
import { MdaDropdown } from './MdaDropdown';
import { TopAgencies } from './TopAgencies';

interface HeaderProps {
  notifications: string[];
}

export function Header({ notifications }: HeaderProps) {
  const count = notifications.length;

  return (
    <header className="site-header">
      <div className="header-inner">
        <NavLink className="brand" to="/" aria-label="NEWS dashboard home">
          <span className="brand-mark">
            <img src="/logos/nigeria-coat-of-arms.svg" alt="Nigerian Coat of Arms" className="brand-logo" />
          </span>
          <span className="brand-copy">
            <strong>Nigeria Early Warning System <span className="brand-accent">(NEWS)</span></strong>
            <span className="brand-sub">Unified National Multi-hazard Early Warning Portal</span>
          </span>
        </NavLink>

        <div className="header-right">
          <TopAgencies />
          <div className="notification-bell" aria-label="Notifications">
            <button
              type="button"
              className="notification-bell-button"
              aria-haspopup="true"
              aria-label={count > 0 ? `${count} notifications` : 'No notifications'}
            >
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 3a5 5 0 0 0-5 5v2.5c0 .8-.3 1.6-.9 2.2L5 14h14l-1.1-1.3c-.6-.6-.9-1.4-.9-2.2V8a5 5 0 0 0-5-5Z" />
                <path d="M9 17a3 3 0 0 0 6 0" />
              </svg>
              {count > 0 && <span className="notification-badge">{count}</span>}
            </button>

            <div className="notification-dropdown" role="status" aria-live="polite">
              <div className="notification-dropdown-head">
                <strong>Notifications</strong>
                <span className="count-pill">{count}</span>
              </div>
              {count === 0 ? (
                <p className="muted notification-empty">No notifications in the current feed.</p>
              ) : (
                <ul className="notice-list notification-list">
                  {notifications.map((notice, index) => (
                    <li key={`${notice}-${index}`}>
                      <span className="notice-icon" aria-hidden="true">!</span>
                      <span>{notice}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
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
