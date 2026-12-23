import { useEffect, useRef, useState } from 'react';
import type { ImpactEstimate as ImpactEstimateData } from '../data/hazardProfiles';

export const IMPACT_ESTIMATE_NOTE =
  'Reference planning estimate for a typical event at the current alert level. These are illustrative figures, not a live prediction or an official casualty count.';

const formatter = new Intl.NumberFormat('en-NG');

interface StatDefinition {
  key: keyof ImpactEstimateData;
  label: string;
  unit: string;
  tone?: string;
}

const STATS: StatDefinition[] = [
  { key: 'peopleAtRisk', label: 'People at risk', unit: 'people' },
  { key: 'deaths', label: 'Estimated deaths', unit: 'lives', tone: 'danger' },
  { key: 'injured', label: 'Estimated injuries', unit: 'people' },
  { key: 'displaced', label: 'People displaced', unit: 'people' },
  { key: 'properties', label: 'Homes & properties', unit: 'buildings / assets' },
  { key: 'farmlandHa', label: 'Farmland affected', unit: 'hectares' },
  { key: 'economicLossM', label: 'Estimated economic loss', unit: '₦ million' },
];

function useCountUp(value: number): number {
  const [display, setDisplay] = useState(value);
  const lastTarget = useRef(value);

  useEffect(() => {
    const reduceMotion = typeof window !== 'undefined'
      && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || value === 0) {
      setDisplay(value);
      lastTarget.current = value;
      return;
    }

    const from = lastTarget.current;
    const start = performance.now();
    const duration = 700;
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(from + (value - from) * eased));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        lastTarget.current = value;
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value]);

  return display;
}

function ImpactStat({ stat, value }: { stat: StatDefinition; value: number }) {
  const shown = useCountUp(value);
  return (
    <div className={`impact-stat ${stat.tone ? `impact-stat-${stat.tone}` : ''}`}>
      <span>{stat.label}</span>
      <strong>{formatter.format(shown)}</strong>
      <small>{stat.unit}</small>
    </div>
  );
}

export function ImpactEstimateGrid({ estimate }: { estimate: ImpactEstimateData }) {
  return (
    <div className="impact-estimate-grid">
      {STATS.map((stat) => (
        <ImpactStat key={stat.key} stat={stat} value={estimate[stat.key]} />
      ))}
    </div>
  );
}
