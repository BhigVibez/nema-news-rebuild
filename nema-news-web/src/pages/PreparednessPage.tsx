import { BoatPanel } from '../components/BoatPanel';
import { Resources } from '../components/Resources';
import type { FeedSnapshot } from '../types';

interface Props {
  feed: FeedSnapshot;
  onSelectState: (name: string) => void;
}

const STEPS = [
  { title: 'Before', text: 'Know your local risk. Keep emergency numbers. Store clean water and important items where you can reach them fast.' },
  { title: 'During', text: 'Follow official alerts. Move away from flood water and unsafe boats. Help children, older people and people with disabilities first.' },
  { title: 'After', text: 'Wait for safe-to-return advice. Report damage, missing people or boat mishaps to the right authority.' },
];

export function PreparednessPage({ feed, onSelectState }: Props) {
  return (
    <>
      <section className="page-intro">
        <p className="eyebrow dark">Focus 4</p>
        <h1>Preparedness and response</h1>
        <p>Simple steps and trusted resources to help people prepare, stay safe, and respond.</p>
      </section>

      <section className="summary-grid">
        {STEPS.map((step) => (
          <article className="summary-card" key={step.title}>
            <span className="summary-label">{step.title}</span>
            <p style={{margin:0, lineHeight:1.6, fontSize:14}}>{step.text}</p>
          </article>
        ))}
      </section>

      <section className="section-block">
        <BoatPanel hazards={feed.hazards} onSelectState={onSelectState} />
      </section>

      <section className="section-block">
        <Resources />
      </section>
    </>
  );
}
