import { Link } from 'react-router-dom';

interface Agency {
  name: string;
  logo: string;
  url: string;
  internal?: boolean;
}

const AGENCIES: Agency[] = [
  { name: 'NEMA', logo: '/logos/nema.png', url: 'https://nema.gov.ng/' },
  { name: 'NiMet', logo: '/logos/nimet.png', url: 'https://nimet.gov.ng/' },
  { name: 'NIHSA', logo: '/logos/nihsa.png', url: 'https://nihsa.gov.ng/' },
  { name: 'NASRDA', logo: '/logos/nasrda.png', url: 'https://nasrda.gov.ng/' },
  { name: 'NCC', logo: '/logos/ncc.png', url: '/mda/ncc', internal: true },
];

export function TopAgencies() {
  return (
    <div className="top-agencies" aria-label="Core partner agencies">
      {AGENCIES.map((agency) => {
        const content = (
          <>
            <span className="top-agency-logo-wrap">
              <img src={agency.logo} alt={`${agency.name} logo`} className="top-agency-logo" />
            </span>
            <span className="top-agency-name">{agency.name}</span>
          </>
        );
        return agency.internal ? (
          <Link
            key={agency.name}
            className="top-agency"
            to={agency.url}
            title={`${agency.name} incident report desk`}
          >
            {content}
          </Link>
        ) : (
          <a
            key={agency.name}
            className="top-agency"
            href={agency.url}
            target="_blank"
            rel="noreferrer noopener"
            title={agency.name}
          >
            {content}
          </a>
        );
      })}
    </div>
  );
}
