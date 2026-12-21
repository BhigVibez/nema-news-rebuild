import type { ImpactEstimate as ImpactEstimateData } from '../data/hazardProfiles';

export const IMPACT_ESTIMATE_NOTE =
  'Reference planning estimate for a typical event at the current alert level. These are illustrative figures, not a live prediction or an official casualty count.';

const formatter = new Intl.NumberFormat('en-NG');

const STATS: Array<{ key: keyof ImpactEstimateData; label: string; unit: string; tone?: string }> = [
  { key: 'peopleAtRisk', label: 'People at risk', unit: 'people' },
  { key: 'deaths', label: 'Estimated deaths', unit: 'lives', tone: 'danger' },
  { key: 'injured', label: 'Estimated injuries', unit: 'people' },
  { key: 'displaced', label: 'People displaced', unit: 'people' },
  { key: 'properties', label: 'Homes & properties', unit: 'buildings / assets' },
  { key: 'farmlandHa', label: 'Farmland affected', unit: 'hectares' },
  { key: 'economicLossM', label: 'Estimated economic loss', unit: '₦ million' },
];

export function ImpactEstimateGrid({ estimate }: { estimate: ImpactEstimateData }) {
  return (
    <div className="impact-estimate-grid">
      {STATS.map((stat) => (
        <div className={`impact-stat ${stat.tone ? `impact-stat-${stat.tone}` : ''}`} key={stat.key}>
          <span>{stat.label}</span>
          <strong>{formatter.format(estimate[stat.key])}</strong>
          <small>{stat.unit}</small>
        </div>
      ))}
    </div>
  );
}
