import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import type { FeatureCollection, Geometry } from 'geojson';
import geoData from '../data/nigeria-states.geo.json';
import type { AlertLevel, HazardEvent, StateStatus } from '../types';
import { levelLabel, normaliseStateName } from '../utils';
import { LgaPanel } from './LgaPanel';
import { StatePanel } from './StatePanel';

const GEO = geoData as unknown as FeatureCollection<Geometry, { shapeName?: string }>;

const COLORS: Record<AlertLevel, string> = {
  warning: '#c62828',
  watch: '#f58220',
  normal: '#1f9d63',
};

interface HazardMapProps {
  states: StateStatus[];
  hazards: HazardEvent[];
  selectedState: string | null;
  selected?: StateStatus;
  onSelectState: (name: string) => void;
  onCloseState: () => void;
}

function featureName(feature?: { properties?: { shapeName?: string } }): string {
  return normaliseStateName(feature?.properties?.shapeName ?? 'Unknown');
}

export function HazardMap({ states, hazards, selectedState, selected, onSelectState, onCloseState }: HazardMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const geoRef = useRef<L.GeoJSON | null>(null);
  const hazardRef = useRef<L.LayerGroup | null>(null);
  const [selectedLga, setSelectedLga] = useState<{ name: string; state: string } | null>(null);
  const activeLgaRef = useRef<L.Path | null>(null);
  const onSelectStateRef = useRef(onSelectState);
  const onCloseStateRef = useRef(onCloseState);
  onSelectStateRef.current = onSelectState;
  onCloseStateRef.current = onCloseState;

  function clearLgaHighlight() {
    activeLgaRef.current?.setStyle({ color: '#ffffff', weight: 0.7, opacity: 0.8 });
    activeLgaRef.current = null;
  }

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      zoomControl: true,
      scrollWheelZoom: true,
      attributionControl: false,
      zoomSnap: 0,
      zoomDelta: 0.5,
    });

    // Dedicated panes keep the drawing order stable while layers load:
    // state fill at the bottom, LGA detail above it, hazard markers on top.
    map.createPane('statePane').style.zIndex = '400';
    map.createPane('lgaPane').style.zIndex = '410';
    map.createPane('hazardPane').style.zIndex = '420';

    const geo = L.geoJSON(GEO, {
      pane: 'statePane',
      style: (feature) => ({
        color: '#ffffff',
        weight: selectedState && featureName(feature) === selectedState ? 3 : 1.6,
        fillColor: COLORS.normal,
        fillOpacity: 0.62,
      }),
      onEachFeature: (feature, layer) => {
        const name = featureName(feature);
        layer.bindTooltip(name, { sticky: true, direction: 'top' });
        layer.on('click', () => {
          clearLgaHighlight();
          setSelectedLga(null);
          onSelectStateRef.current(name);
        });
      },
    }).addTo(map);

    // Show Nigeria alone: fit the view to the national boundary.
    const bounds = geo.getBounds();
    map.fitBounds(bounds, { padding: [16, 16] });

    // Local Government Area detail: thin boundaries, hover names and click-to-state.
    let cancelled = false;
    fetch(`${import.meta.env.BASE_URL}geo/nigeria-lgas.geo.json`)
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error(String(response.status)))))
      .then((data: FeatureCollection<Geometry, { name: string; state: string }>) => {
        if (cancelled || !mapRef.current) return;
        L.geoJSON(data, {
          pane: 'lgaPane',
          style: { color: '#ffffff', weight: 0.7, opacity: 0.8, fill: true, fillOpacity: 0 },
          onEachFeature: (feature, layer) => {
            const lga = feature.properties?.name ?? 'LGA';
            const state = feature.properties?.state ?? '';
            layer.bindTooltip(`${lga} LGA${state ? ` · ${state}` : ''}`, { sticky: true, direction: 'top' });
            layer.on('click', () => {
              if (!state) return;
              onCloseStateRef.current();
              clearLgaHighlight();
              if (layer instanceof L.Path) {
                layer.setStyle({ color: '#f58220', weight: 2.2, opacity: 1 });
                activeLgaRef.current = layer;
              }
              setSelectedLga({ name: lga, state });
            });
          },
        }).addTo(map);
      })
      .catch(() => {
        // The state map still works when the LGA detail cannot load.
      });

    const hazardLayer = L.layerGroup().addTo(map);

    // Keep the Nigeria cut-out fitted whenever the container size changes.
    const observer = new ResizeObserver(() => {
      map.invalidateSize({ pan: false });
      map.fitBounds(bounds, { padding: [16, 16] });
    });
    observer.observe(containerRef.current);

    mapRef.current = map;
    geoRef.current = geo;
    hazardRef.current = hazardLayer;

    return () => {
      cancelled = true;
      observer.disconnect();
      map.remove();
      mapRef.current = null;
      geoRef.current = null;
      hazardRef.current = null;
    };
  }, []);

  useEffect(() => {
    const geo = geoRef.current;
    if (!geo) return;

    geo.eachLayer((layer) => {
      if (!(layer instanceof L.Path)) return;
      const feature = (layer as L.Polygon).feature;
      const name = featureName(feature);
      const status = states.find((item) => item.name === name);
      layer.setStyle({
        color: '#ffffff',
        weight: selectedState === name ? 3 : 1,
        fillColor: COLORS[status?.level ?? 'normal'],
        fillOpacity: selectedState === name ? 0.85 : 0.62,
      });
    });
  }, [states, selectedState]);

  useEffect(() => {
    const layer = hazardRef.current;
    if (!layer) return;

    layer.clearLayers();
    hazards.forEach((hazard) => {
      L.circleMarker([hazard.lat, hazard.lng], {
        pane: 'hazardPane',
        radius: hazard.level === 'warning' ? 8 : 6,
        color: '#ffffff',
        weight: 2,
        fillColor: COLORS[hazard.level],
        fillOpacity: 1,
      })
        .bindTooltip(`${hazard.title} - ${hazard.lga ? `${hazard.lga}, ` : ''}${hazard.state} (${levelLabel(hazard.level)})`, {
          sticky: true,
          direction: 'top',
        })
        .on('click', () => {
          clearLgaHighlight();
          setSelectedLga(null);
          onSelectStateRef.current(hazard.state);
        })
        .addTo(layer);
    });
  }, [hazards]);

  // A state selection elsewhere in the app takes over from the LGA detail.
  useEffect(() => {
    if (selectedState) {
      clearLgaHighlight();
      setSelectedLga(null);
    }
  }, [selectedState]);

  return (
    <div className="map-card">
      <div className="map-toolbar">
        <div>
          <p className="map-kicker">National situation map</p>
          <h2>Hazard map</h2>
          <p>Tap a state or marker to see the forecast, risk and next action.</p>
        </div>
        <div className="map-legend" aria-label="Map legend">
          <span><i className="dot warning" /> Warning</span>
          <span><i className="dot watch" /> Watch</span>
          <span><i className="dot normal" /> Normal</span>
        </div>
      </div>
      <div className="map-stage">
        <div className="map-canvas" ref={containerRef} aria-label="Interactive map of Nigeria" />
        {!selected && !selectedLga && <div className="map-floating-note">Click a state or LGA for details</div>}
        {selectedLga ? (
          <div className="map-state-overlay" aria-label="Selected LGA details">
            <LgaPanel
              lga={selectedLga}
              state={states.find((item) => item.name === selectedLga.state)}
              hazards={hazards}
              onClose={() => {
                clearLgaHighlight();
                setSelectedLga(null);
              }}
              onSelectState={(name) => {
                clearLgaHighlight();
                setSelectedLga(null);
                onSelectState(name);
              }}
            />
          </div>
        ) : selected && (
          <div className="map-state-overlay" aria-label="Selected state details">
            <StatePanel state={selected} hazards={hazards} onClose={onCloseState} variant="overlay" />
          </div>
        )}
      </div>
      <p className="map-note">
Nigeria state and local government area (LGA) boundaries. LGA data: geoBoundaries / GRID3 (CC BY 4.0). Colours show the current NEMA alert level (red = warning, orange = watch, green = normal). Hover an LGA for its name; drag and zoom to explore.
      </p>
    </div>
  );
}
