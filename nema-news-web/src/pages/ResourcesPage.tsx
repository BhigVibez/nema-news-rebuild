import { Resources } from '../components/Resources';

export function ResourcesPage() {
  return (
    <>
      <section className="page-intro">
        <p className="eyebrow dark">Resources</p>
        <h1>Official environment resources</h1>
        <p>Use these official sources to check weather, flood, satellite, emergency and communication updates.</p>
      </section>
      <Resources />
    </>
  );
}
