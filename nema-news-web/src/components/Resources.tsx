const RESOURCES = [
  {
    name: 'NiMet',
    use: 'Weather and seasonal forecasts',
    url: 'https://www.nimet.gov.ng/',
  },
  {
    name: 'NIHSA',
    use: 'River levels and flood status',
    url: 'https://nihsa.gov.ng/',
  },
  {
    name: 'NASRDA',
    use: 'Satellite and geospatial information',
    url: 'https://nasrda.gov.ng/',
  },
  {
    name: 'NEMA',
    use: 'National emergency and disaster information',
    url: 'https://nema.gov.ng/',
  },
  {
    name: 'NCC',
    use: 'Communications and alert delivery',
    url: 'https://ncc.gov.ng/',
  },
  {
    name: 'ECOWAS',
    use: 'Regional early warning and cooperation',
    url: 'https://ecowas.int/',
  },
];

export function Resources() {
  return (
    <section className="content-card" id="resources">
      <div className="card-heading">
        <div>
          <h2>Environment and partner resources</h2>
          <p className="muted">Official public sites for checking conditions before you travel or make decisions.</p>
        </div>
      </div>
      <div className="item-grid compact">
        {RESOURCES.map((resource) => (
          <article className="item-card" key={resource.name}>
            <h3>{resource.name}</h3>
            <p>{resource.use}</p>
            <a className="text-button" href={resource.url} target="_blank" rel="noreferrer">
              Open official site
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
