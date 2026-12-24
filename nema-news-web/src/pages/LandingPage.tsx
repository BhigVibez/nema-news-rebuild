import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { MDAS } from '../data/mdas';

const PILLARS = [
  { key: 'Detect', label: 'Hazard detection', icon: '◎' },
  { key: 'Forecast', label: 'Impact forecast', icon: '◔' },
  { key: 'Alert', label: 'Actionable alerts', icon: '◈' },
  { key: 'Respond', label: 'Preparedness & response', icon: '◇' },
];

export function LandingPage() {
  const [navHidden, setNavHidden] = useState(false);

  useEffect(() => {
    const onScroll = () => setNavHidden(window.scrollY > 70);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="landing">
      <header className={`landing-nav ${navHidden ? 'is-hidden' : ''}`}>
        <Link className="landing-brand" to="/" aria-label="NEWS home">
          <img src="/logos/nigeria-coat-of-arms.svg" alt="Nigerian Coat of Arms" />
          <span>
            <strong>NEWS</strong>
            <small>Unified National Multi-hazard Early Warning Portal</small>
          </span>
        </Link>
        <div className="landing-nav-logos" aria-label="Partner MDA logos">
          {MDAS.map((mda) => (
            <span className="landing-nav-logo" key={mda.name} title={mda.name}>
              <img src={mda.logo} alt={`${mda.shortName ?? mda.name} logo`} loading="lazy" />
            </span>
          ))}
        </div>
        <div className="landing-nav-actions">
          <Link className="landing-portal-link" to="/dashboard">Open dashboard</Link>
        </div>
      </header>

      <section className="landing-hero">
        <img className="landing-coat" src="/logos/nigeria-coat-of-arms.svg" alt="Nigerian Coat of Arms" />
        <p className="landing-kicker">Federal Republic of Nigeria</p>
        <h1>Nigeria Early Warning System</h1>
        <p className="landing-sub">Unified National Multi-hazard Early Warning Portal</p>
        <p className="landing-lead">See the hazard, understand the impact, and act early.</p>
        <div className="landing-cta">
          <Link className="button-link" to="/dashboard">Open dashboard</Link>
          <Link className="button-link secondary" to="/hazards">Hazard detection</Link>
        </div>
        <span className="landing-scroll-hint" aria-hidden="true">Scroll ↓</span>
      </section>

      <section className="landing-mdas" aria-labelledby="landing-mdas-title">
        <div className="landing-section-head">
          <h2 id="landing-mdas-title">Partner MDAs & agencies</h2>
          <p>One coordination network for early warning in Nigeria.</p>
        </div>
        <div className="landing-mda-stack">
          {MDAS.map((mda) => {
            const content = (
              <>
                <span className="landing-mda-logo">
                  <img src={mda.logo} alt={`${mda.name} logo`} loading="lazy" />
                </span>
                <span className="landing-mda-text">
                  <strong>{mda.shortName ?? mda.name}</strong>
                  <span>{mda.role}</span>
                </span>
              </>
            );
            return mda.internal ? (
              <Link className="landing-mda-card" key={mda.name} to={mda.url}>{content}</Link>
            ) : (
              <a className="landing-mda-card" key={mda.name} href={mda.url} target="_blank" rel="noreferrer noopener">{content}</a>
            );
          })}
        </div>
      </section>

      <section className="landing-pillars" aria-label="What the system does">
        {PILLARS.map((pillar) => (
          <div className="landing-pillar" key={pillar.key}>
            <span className="landing-pillar-icon" aria-hidden="true">{pillar.icon}</span>
            <strong>{pillar.label}</strong>
          </div>
        ))}
      </section>

      <footer className="landing-footer">
        <span>Nigeria Early Warning System (NEWS)</span>
        <Link to="/dashboard">Open dashboard →</Link>
      </footer>
    </div>
  );
}
