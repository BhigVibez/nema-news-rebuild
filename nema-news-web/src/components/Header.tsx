import { useEffect, useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { signOut } from '../auth';
import { TopAgencies } from './TopAgencies';

interface HeaderProps {
  notifications: string[];
}

export function Header({ notifications }: HeaderProps) {
  const navigate = useNavigate();
  const [notices, setNotices] = useState(notifications);

  useEffect(() => {
    setNotices(notifications);
  }, [notifications]);

  const count = notices.length;

  function handleSignOut() {
    signOut();
    navigate('/', { replace: true });
  }

  return (
    <header className="site-header dashboard-header">
      <div className="header-inner">
        <NavLink className="brand" to="/dashboard" aria-label="NEWS dashboard home">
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
                {count > 0 && (
                  <button className="notification-clear" type="button" onClick={() => setNotices([])}>
                    Clear all
                  </button>
                )}
              </div>
              {count === 0 ? (
                <p className="muted notification-empty">No notifications right now.</p>
              ) : (
                <ul className="notice-list notification-list">
                  {notices.map((notice, index) => (
                    <li key={`${notice}-${index}`}>
                      <span className="notice-icon" aria-hidden="true">!</span>
                      <span>{notice}</span>
                      <button
                        className="notification-dismiss"
                        type="button"
                        aria-label={`Dismiss: ${notice}`}
                        onClick={() => setNotices((current) => current.filter((_, itemIndex) => itemIndex !== index))}
                      >
                        ×
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          <div className="header-user">
            <span className="header-user-avatar" aria-hidden="true">A</span>
            <span className="header-user-name">Admin</span>
            <button className="header-signout" type="button" onClick={handleSignOut}>Sign out</button>
          </div>
        </div>
      </div>
    </header>
  );
}
