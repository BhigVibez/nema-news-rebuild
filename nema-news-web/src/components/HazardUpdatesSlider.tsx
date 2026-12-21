import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { findProfileForHazardType } from '../data/hazardProfiles';
import type { HazardEvent } from '../types';
import { levelLabel } from '../utils';

interface HazardUpdatesSliderProps {
  hazards: HazardEvent[];
  onSelectState: (state: string) => void;
}

export function HazardUpdatesSlider({ hazards, onSelectState }: HazardUpdatesSliderProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = hazards.length;

  useEffect(() => {
    if (paused || count <= 1) return;
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % count);
    }, 4500);
    return () => window.clearInterval(id);
  }, [paused, count]);

  useEffect(() => {
    if (index >= count) setIndex(0);
  }, [index, count]);

  if (count === 0) {
    return <p className="muted" style={{ padding: 22 }}>No hazard updates in the current feed.</p>;
  }

  const hazard = hazards[index];
  const profile = findProfileForHazardType(hazard.type);

  return (
    <div
      className="updates-slider"
      aria-roledescription="carousel"
      aria-label="Latest hazard updates"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false);
      }}
    >
      <div className="update-viewport" aria-live="polite" aria-atomic="true">
        <article className={`update-slide item-${hazard.level}`} key={hazard.id}>
          <div className="update-slide-media">
            {profile ? (
              <img src={profile.image} alt={profile.imageAlt} loading="lazy" />
            ) : (
              <span className="update-slide-media-fallback" aria-hidden="true">
                {hazard.type === 'Wind' ? '🌧️' : '!'}
              </span>
            )}
          </div>
          <div className="update-slide-body">
            <div className="item-top">
              <span className={`status-pill ${hazard.level}`}>{levelLabel(hazard.level)}</span>
              <span className="item-type">{profile?.label ?? hazard.type}</span>
              <span className="slider-counter">{index + 1} / {count}</span>
            </div>
            <h3>{hazard.title}</h3>
            <p>{hazard.summary}</p>
            <p className="fine-print">{hazard.lga ? `${hazard.lga}, ` : ''}{hazard.state} • {hazard.source} • {hazard.time}</p>
            <div className="update-slide-actions">
              <button className="text-button" type="button" onClick={() => onSelectState(hazard.state)}>
                View on map →
              </button>
              <Link
                className="text-button"
                to={`/mda/ncc?state=${encodeURIComponent(hazard.state)}&report=${encodeURIComponent(hazard.id)}`}
              >
                Send report →
              </Link>
            </div>
          </div>
        </article>
      </div>

      <div className="slider-controls">
        <button
          className="slider-arrow"
          type="button"
          aria-label="Previous hazard update"
          onClick={() => setIndex((current) => (current - 1 + count) % count)}
        >
          ‹
        </button>
        <div className="slider-dots" role="group" aria-label="Choose hazard update">
          {hazards.map((item, itemIndex) => (
            <button
              key={item.id}
              className={`slider-dot ${itemIndex === index ? 'active' : ''}`}
              type="button"
              aria-label={`Update ${itemIndex + 1}: ${item.title}`}
              aria-current={itemIndex === index}
              onClick={() => setIndex(itemIndex)}
            />
          ))}
        </div>
        <button
          className="slider-arrow"
          type="button"
          aria-label="Next hazard update"
          onClick={() => setIndex((current) => (current + 1) % count)}
        >
          ›
        </button>
        <span className="slider-status">{paused ? 'Paused' : 'Auto-updating'}</span>
      </div>
    </div>
  );
}
