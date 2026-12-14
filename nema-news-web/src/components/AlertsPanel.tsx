interface AlertsPanelProps {
  notifications: string[];
}

export function AlertsPanel({ notifications }: AlertsPanelProps) {
  return (
    <section className="side-card" id="alerts">
      <div className="card-heading">
        <h2>Notifications</h2>
        <span className="count-pill">{notifications.length}</span>
      </div>
      {notifications.length === 0 ? (
        <p className="muted">No notifications in the current feed.</p>
      ) : (
        <ul className="notice-list">
          {notifications.map((notice, index) => (
            <li key={`${notice}-${index}`}>
              <span className="notice-icon" aria-hidden="true">!</span>
              <span>{notice}</span>
            </li>
          ))}
        </ul>
      )}
      <p className="fine-print">Alerts are shown with source, trigger and review status in the state panel.</p>
    </section>
  );
}
