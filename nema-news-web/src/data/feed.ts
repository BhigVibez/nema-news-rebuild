import { demoFeed } from './demoFeed';
import type { FeedSnapshot } from '../types';

const FEED_URL = import.meta.env.VITE_NEWS_FEED_URL;

export async function loadFeed(): Promise<FeedSnapshot> {
  if (!FEED_URL) {
    return {
      ...demoFeed,
      live: false,
      notice: undefined,
      generatedAt: new Date().toISOString(),
    };
  }

  try {
    const response = await fetch(FEED_URL, { cache: 'no-store' });
    if (!response.ok) throw new Error(`Feed returned ${response.status}`);

    const data = (await response.json()) as Partial<FeedSnapshot>;
    if (!Array.isArray(data.states) || !Array.isArray(data.hazards)) {
      throw new Error('Feed shape is not valid');
    }

    return {
      live: true,
      generatedAt: data.generatedAt ?? new Date().toISOString(),
      notice: data.notice,
      states: data.states,
      hazards: data.hazards,
      flows: Array.isArray(data.flows) ? data.flows : [],
      notifications: Array.isArray(data.notifications) ? data.notifications : [],
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : 'unknown error';
    return {
      ...demoFeed,
      live: false,
      generatedAt: new Date().toISOString(),
      notice: `Live feed unavailable (${message}). Check the feed connection.`,
    };
  }
}
