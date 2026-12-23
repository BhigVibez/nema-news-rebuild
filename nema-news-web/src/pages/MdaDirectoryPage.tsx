import { Link } from 'react-router-dom';
import { MDAS } from '../data/mdas';

export function MdaDirectoryPage() {
  return (
    <>
      <section className="page-intro">
        <p className="eyebrow dark">Coordination network</p>
        <h1>MDAs & agencies</h1>
        <p>
          Ministries, departments and agencies that feed and deliver early warnings. NCC opens the
          incident report desk; other agencies open their official websites.
        </p>
      </section>

      <section className="mda-directory-grid" aria-label="All partner MDAs">
        {MDAS.map((mda) => {
          const content = (
            <>
              <span className="mda-directory-logo">
                <img src={mda.logo} alt={`${mda.name} logo`} loading="lazy" />
              </span>
              <span className="mda-directory-copy">
                <strong>{mda.name}</strong>
                <span>{mda.role}</span>
                <em>{mda.internal ? 'Open report desk →' : 'Official website ↗'}</em>
              </span>
            </>
          );
          return mda.internal ? (
            <Link className="mda-directory-card is-internal" key={mda.name} to={mda.url}>{content}</Link>
          ) : (
            <a className="mda-directory-card" key={mda.name} href={mda.url} target="_blank" rel="noreferrer noopener">{content}</a>
          );
        })}
      </section>
    </>
  );
}
