import { NavLink } from 'react-router-dom';

const GROUPS = [
  {
    title: 'Monitor',
    links: [
      { to: '/dashboard', label: 'Overview', end: true },
      { to: '/hazards', label: 'Hazard detection' },
      { to: '/forecast', label: 'Impact forecast' },
    ],
  },
  {
    title: 'Act',
    links: [
      { to: '/alerts', label: 'Actionable alerts' },
      { to: '/preparedness', label: 'Preparedness' },
    ],
  },
  {
    title: 'Partners & reports',
    links: [
      { to: '/mdas', label: 'MDAs & agencies' },
      { to: '/mda/ncc', label: 'NCC report desk' },
    ],
  },
];

export function DashboardRail() {
  return (
    <aside className="dashboard-rail" aria-label="Dashboard navigation">
      {GROUPS.map((group) => (
        <nav className="rail-group" key={group.title} aria-label={group.title}>
          <p className="rail-title">{group.title}</p>
          {group.links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.end} className="rail-link">
              {link.label}
              <span aria-hidden="true">→</span>
            </NavLink>
          ))}
        </nav>
      ))}
      <div className="rail-status">
        <span className="dot normal" aria-hidden="true" />
        <div>
          <strong>Reference data</strong>
          <span>Live feed not connected</span>
        </div>
      </div>
    </aside>
  );
}
