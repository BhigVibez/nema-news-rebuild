import type { AlertLevel } from './types';

const ORDER: Record<AlertLevel, number> = {
  warning: 3,
  watch: 2,
  normal: 1,
};

export function highestLevel(levels: AlertLevel[]): AlertLevel {
  return levels.reduce<AlertLevel>(
    (highest, current) => (ORDER[current] > ORDER[highest] ? current : highest),
    'normal',
  );
}

export function levelLabel(level: AlertLevel): string {
  if (level === 'warning') return 'Warning';
  if (level === 'watch') return 'Watch';
  return 'Normal';
}

export function formatTime(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString(undefined, {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}

const STATE_ALIASES: Record<string, string> = {
  'Abuja Federal Capital Territory': 'Federal Capital Territory',
  FCT: 'Federal Capital Territory',
};

export function normaliseStateName(name: string): string {
  return STATE_ALIASES[name] ?? name;
}
