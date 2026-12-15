const AGENCIES = [
  { name: 'NEMA', logo: '/logos/nema.png', url: 'https://nema.gov.ng/' },
  { name: 'NiMet', logo: '/logos/nimet.png', url: 'https://nimet.gov.ng/' },
  { name: 'NIHSA', logo: '/logos/nihsa.png', url: 'https://nihsa.gov.ng/' },
  { name: 'NASRDA', logo: '/logos/nasrda.png', url: 'https://nasrda.gov.ng/' },
  { name: 'NCC', logo: '/logos/ncc.png', url: 'https://www.ncc.gov.ng/' },
];

export function TopAgencies() {
  return (
    <div className="top-agencies" aria-label="Core partner agencies">
      {AGENCIES.map((agency) => (
        <a
          key={agency.name}
          className="top-agency"
          href={agency.url}
          target="_blank"
          rel="noreferrer noopener"
          title={agency.name}
        >
          <span className="top-agency-logo-wrap">
            <img src={agency.logo} alt={`${agency.name} logo`} className="top-agency-logo" />
          </span>
          <span className="top-agency-name">{agency.name}</span>
        </a>
      ))}
    </div>
  );
}
