import { useEffect, useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { findProfileForHazardType, HAZARD_PROFILES } from '../data/hazardProfiles';
import type { AlertLevel, FeedSnapshot } from '../types';
import { levelLabel } from '../utils';

interface ScenarioReport {
  id: string;
  title: string;
  scenario: string;
  state: string;
  lga?: string;
  level: AlertLevel;
  source: string;
  time: string;
  summary: string;
  impact: string;
  action: string;
  image: string;
  imageAlt: string;
  origin: 'feed' | 'local';
}

interface ReportStatus {
  recordedAt?: string;
  broadcastAt?: string;
}

interface ReportForm {
  title: string;
  scenario: string;
  state: string;
  lga: string;
  level: AlertLevel;
  summary: string;
}

const REPORTS_KEY = 'news-ncc-desk-reports-v1';
const STATUS_KEY = 'news-ncc-desk-status-v1';

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function formatWhen(value?: string): string {
  if (!value) return 'Not yet';
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleString();
}

export function NccReportDeskPage({ feed }: { feed: FeedSnapshot }) {
  const [searchParams] = useSearchParams();
  const [localReports, setLocalReports] = useState<ScenarioReport[]>(() => readStorage(REPORTS_KEY, []));
  const [statuses, setStatuses] = useState<Record<string, ReportStatus>>(() => readStorage(STATUS_KEY, {}));
  const [selectedId, setSelectedId] = useState<string | null>(searchParams.get('report'));
  const [scenarioFilter, setScenarioFilter] = useState('All');
  const [formOpen, setFormOpen] = useState(false);
  const [viewOpen, setViewOpen] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [notice, setNotice] = useState('');
  const [shareUrl, setShareUrl] = useState('');
  const [form, setForm] = useState<ReportForm>({
    title: '',
    scenario: HAZARD_PROFILES[0].label,
    state: searchParams.get('state') ?? '',
    lga: searchParams.get('lga') ?? '',
    level: 'watch',
    summary: '',
  });

  useEffect(() => {
    window.localStorage.setItem(REPORTS_KEY, JSON.stringify(localReports));
  }, [localReports]);

  useEffect(() => {
    window.localStorage.setItem(STATUS_KEY, JSON.stringify(statuses));
  }, [statuses]);

  useEffect(() => {
    const reportParam = searchParams.get('report');
    const stateParam = searchParams.get('state');
    const lgaParam = searchParams.get('lga');
    if (reportParam) {
      setSelectedId(reportParam);
      setViewOpen(true);
    }
    if (stateParam) {
      setForm((current) => ({
        ...current,
        state: stateParam,
        lga: lgaParam ?? current.lga,
        title: lgaParam ? `${lgaParam} LGA incident report` : current.title,
      }));
      if (!reportParam) setFormOpen(true);
    }
  }, [searchParams]);

  const feedReports = useMemo<ScenarioReport[]>(
    () => feed.hazards.map((hazard) => {
      const profile = findProfileForHazardType(hazard.type);
      return {
        id: hazard.id,
        title: hazard.title,
        scenario: profile?.label ?? hazard.type,
        state: hazard.state,
        lga: hazard.lga,
        level: hazard.level,
        source: hazard.source,
        time: hazard.time,
        summary: hazard.summary,
        impact: profile?.impact ?? 'Impact details are not available in the current feed.',
        action: profile?.action ?? 'Follow local responder guidance.',
        image: profile?.image ?? '/hazards/severe-weather.jpg',
        imageAlt: profile?.imageAlt ?? 'Hazard situation in Nigeria',
        origin: 'feed' as const,
      };
    }),
    [feed.hazards],
  );

  const reports = useMemo(() => [...localReports, ...feedReports], [localReports, feedReports]);
  const scenarios = useMemo(
    () => Array.from(new Set(reports.map((report) => report.scenario))).sort(),
    [reports],
  );
  const visibleReports = scenarioFilter === 'All'
    ? reports
    : reports.filter((report) => report.scenario === scenarioFilter);
  const selected = reports.find((report) => report.id === selectedId) ?? reports[0];
  const selectedProfile = HAZARD_PROFILES.find((profile) => profile.label === selected?.scenario);

  function selectReport(report: ScenarioReport) {
    setSelectedId(report.id);
    setShareUrl('');
    setNotice('');
    setConfirmDelete(false);
  }

  function viewReport(report: ScenarioReport) {
    selectReport(report);
    setViewOpen(true);
  }

  function filterReports(scenario: string) {
    setScenarioFilter(scenario);
    setShareUrl('');
    setNotice('');
    if (scenario === 'All') return;
    const firstMatch = reports.find((report) => report.scenario === scenario);
    if (firstMatch && firstMatch.id !== selectedId) setSelectedId(firstMatch.id);
  }

  async function shareReport(report: ScenarioReport) {
    const url = `${window.location.origin}${window.location.pathname}#/mda/ncc?report=${encodeURIComponent(report.id)}`;
    const nav = navigator as Navigator & {
      share?: (data: { title: string; text: string; url: string }) => Promise<void>;
    };
    try {
      if (nav.share) {
        await nav.share({ title: report.title, text: report.summary, url });
        setNotice('Report shared with the chosen app.');
        return;
      }
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
        setNotice('Report link copied to clipboard.');
        return;
      }
    } catch {
      // Fall through to the visible link so the report can still be shared.
    }
    setShareUrl(url);
    setNotice('Share link ready below.');
  }

  function markBroadcast(report: ScenarioReport) {
    setStatuses((current) => ({
      ...current,
      [report.id]: {
        ...(current[report.id] ?? {}),
        broadcastAt: new Date().toISOString(),
      },
    }));
    setNotice(`Broadcast recorded for “${report.title}”. Connect the NCC channel for live delivery.`);
  }

  function openForm() {
    setForm((current) => ({ ...current, state: searchParams.get('state') ?? current.state }));
    setFormOpen(true);
  }

  function deleteReport(report: ScenarioReport) {
    const remaining = reports.filter((item) => item.id !== report.id);
    setLocalReports((current) => current.filter((item) => item.id !== report.id));
    setStatuses((current) => {
      const next = { ...current };
      delete next[report.id];
      return next;
    });
    setConfirmDelete(false);
    setShareUrl('');
    if (remaining.length > 0) {
      setSelectedId(remaining[0].id);
      setNotice('Record deleted from this browser. Showing the next report.');
    } else {
      setViewOpen(false);
    }
  }

  function saveReport(event: FormEvent) {
    event.preventDefault();
    const profile = HAZARD_PROFILES.find((item) => item.label === form.scenario) ?? HAZARD_PROFILES[0];
    const now = new Date();
    const report: ScenarioReport = {
      id: `local-${now.getTime()}`,
      title: form.title.trim() || `${profile.label} report — ${form.state || 'Nationwide'}`,
      scenario: profile.label,
      state: form.state.trim() || 'Nationwide',
      lga: form.lga.trim() || undefined,
      level: form.level,
      source: 'Recorded in the NCC desk',
      time: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      summary: form.summary.trim() || `${profile.label} scenario recorded for NEMA and NCC coordination.`,
      impact: profile.impact,
      action: profile.action,
      image: profile.image,
      imageAlt: profile.imageAlt,
      origin: 'local',
    };
    setLocalReports((current) => [report, ...current]);
    setStatuses((current) => ({ ...current, [report.id]: { recordedAt: now.toISOString() } }));
    setSelectedId(report.id);
    setFormOpen(false);
    setForm({ title: '', scenario: form.scenario, state: form.state, lga: '', level: 'watch', summary: '' });
    setNotice('Incident report recorded locally. You can share or broadcast it now.');
  }

  function startRecord(report?: ScenarioReport) {
    if (report) {
      selectReport(report);
      setForm((current) => ({
        ...current,
        scenario: report.scenario,
        state: report.state,
        lga: report.lga ?? '',
        title: `${report.title} — update`,
        summary: report.summary,
      }));
    }
    setFormOpen(true);
  }

  return (
    <>
      <section className="page-intro ncc-desk-intro">
        <div className="ncc-desk-brand">
          <img src="/logos/ncc.png" alt="NCC logo" className="ncc-desk-logo" />
          <div>
            <p className="eyebrow dark">MDA workspace · NCC</p>
            <h1>NCC incident report desk</h1>
            <p>
              A shared workspace for NEMA and NCC: receive hazard reports, record the details, share the
              link, and log a broadcast for communication channels.
            </p>
          </div>
        </div>
      </section>



      <section className="content-card section-block">
        <div className="ncc-list-toolbar">
          <div className="filter-row" aria-label="Filter reports by scenario">
          {['All', ...scenarios].map((scenario) => (
            <button
              key={scenario}
              type="button"
              className={`filter-chip ${scenarioFilter === scenario ? 'active' : ''}`}
              onClick={() => filterReports(scenario)}
            >
              {scenario}
            </button>
          ))}
          </div>
          <button className="button-link ncc-record-button" type="button" onClick={openForm}>+ Record report</button>
        </div>

        <div className="ncc-report-grid" aria-label="Available reports">
          {visibleReports.length === 0 && <p className="muted">No reports for this scenario yet.</p>}
          {visibleReports.map((report) => (
            <article key={report.id} className="ncc-report-card">
              <button type="button" className="ncc-report-card-hit" onClick={() => viewReport(report)}>
                <span className="ncc-report-card-media">
                  <img src={report.image} alt="" loading="lazy" />
                </span>
                <span className="ncc-report-card-body">
                  <span className="ncc-report-item-head">
                    <span className={`status-pill ${report.level}`}>{levelLabel(report.level)}</span>
                    <span className="ncc-report-scenario">{report.scenario}</span>
                  </span>
                  <strong className="ncc-report-card-title">{report.title}</strong>
                  <span className="ncc-report-card-summary">{report.summary}</span>
                  <span className="fine-print">{report.state}{report.lga ? ` · ${report.lga} LGA` : ''} · {report.time} · {report.source}</span>
                </span>
              </button>
              <div className="ncc-report-card-actions">
                <button className="button-link" type="button" onClick={() => viewReport(report)}>View report</button>
                <button className="button-link secondary" type="button" onClick={() => startRecord(report)}>Record update</button>
              </div>
            </article>
          ))}
        </div>
        <p className="fine-print coord-note">
          This desk records actions in this browser only. No live NCC delivery channel is connected, so a broadcast here is a local record for both parties to review.
        </p>
      </section>

      {viewOpen && selected && (
        <div className="ncc-modal-backdrop" role="dialog" aria-modal="true" aria-label="Incident report" onClick={() => setViewOpen(false)}>
          <article className="ncc-modal" onClick={(event) => event.stopPropagation()}>
            <div className="ncc-modal-head">
              <div>
                <p className="map-kicker">Incident report</p>
                <h2>{selected.title}</h2>
                <p className="fine-print">{selected.scenario} · {selected.state}{selected.lga ? ` · ${selected.lga} LGA` : ''} · {selected.time} · {selected.source}</p>
              </div>
              <div className="ncc-modal-head-side">
                <span className={`status-pill ${selected.level}`}>{levelLabel(selected.level)}</span>
                <button className="icon-button" type="button" aria-label="Close report" onClick={() => setViewOpen(false)}>×</button>
              </div>
            </div>
            <div className="ncc-modal-body">
              <div className="ncc-report-media ncc-report-media-modal">
                <img src={selected.image} alt={selected.imageAlt} loading="lazy" />
              </div>
              <div className="ncc-report-section">
                <p className="eyebrow dark">Situation</p>
                <p>{selected.summary}</p>
              </div>
              <div className="ncc-report-section">
                <p className="eyebrow dark">Expected impact</p>
                <p>{selected.impact}</p>
              </div>
              <div className="ncc-report-section ncc-action-box">
                <p className="eyebrow dark">What people should do</p>
                <p>{selected.action}</p>
              </div>
              <div className="ncc-status-grid">
                <div><span>NEMA source</span><strong>{selected.origin === 'feed' ? 'From NEWS feed' : 'Recorded at NCC desk'}</strong></div>
                <div><span>Recorded</span><strong>{formatWhen(statuses[selected.id]?.recordedAt)}</strong></div>
                <div><span>NCC broadcast</span><strong>{statuses[selected.id]?.broadcastAt ? 'Recorded' : 'Not yet recorded'}</strong></div>
                <div><span>Broadcast time</span><strong>{formatWhen(statuses[selected.id]?.broadcastAt)}</strong></div>
              </div>
              <div className="ncc-report-actions">
                <button className="button-link secondary" type="button" onClick={() => void shareReport(selected)}>Share</button>
                <button className="button-link secondary" type="button" onClick={() => { setViewOpen(false); startRecord(selected); }}>Record update</button>
                <button className="button-link secondary" type="button" onClick={() => markBroadcast(selected)}>Send broadcast</button>
                {selectedProfile && <Link className="button-link secondary" to={`/forecast/${selectedProfile.slug}`}>Open forecast</Link>}
                {selected.origin === 'local' && (
                  confirmDelete ? (
                    <button className="button-link danger" type="button" onClick={() => deleteReport(selected)}>Confirm delete</button>
                  ) : (
                    <button className="button-link secondary" type="button" onClick={() => setConfirmDelete(true)}>Delete record</button>
                  )
                )}
              </div>
              {notice && <p className="ncc-notice" role="status">{notice}</p>}
              {shareUrl && <label className="ncc-share-field">Share link<input readOnly value={shareUrl} onFocus={(event) => event.currentTarget.select()} /></label>}
            </div>
          </article>
        </div>
      )}

      {formOpen && (
        <div className="ncc-modal-backdrop" role="dialog" aria-modal="true" aria-label="Record report" onClick={() => setFormOpen(false)}>
          <section className="ncc-modal" onClick={(event) => event.stopPropagation()}>
            <div className="ncc-modal-head">
              <div>
                <p className="map-kicker">New incident report</p>
                <h2>Record report details</h2>
                <p className="fine-print">Save this record for NEMA/NCC review and broadcast logging.</p>
              </div>
              <button className="icon-button" type="button" aria-label="Close report form" onClick={() => setFormOpen(false)}>×</button>
            </div>
            <form className="ncc-form ncc-form-modal" onSubmit={saveReport}>
              <label>
                Report title
                <input value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} placeholder="e.g. Flood report for Rivers" />
              </label>
              <label>
                Hazard scenario
                <select value={form.scenario} onChange={(event) => setForm({ ...form, scenario: event.target.value })}>
                  {HAZARD_PROFILES.map((profile) => <option key={profile.key} value={profile.label}>{profile.label}</option>)}
                </select>
              </label>
              <label>
                State or area
                <input value={form.state} onChange={(event) => setForm({ ...form, state: event.target.value })} placeholder="e.g. Rivers" />
              </label>
              <label>
                LGA (optional)
                <input value={form.lga} onChange={(event) => setForm({ ...form, lga: event.target.value })} placeholder="e.g. Port Harcourt" />
              </label>
              <label>
                Level
                <select value={form.level} onChange={(event) => setForm({ ...form, level: event.target.value as AlertLevel })}>
                  <option value="warning">Warning</option>
                  <option value="watch">Watch</option>
                  <option value="normal">Normal</option>
                </select>
              </label>
              <label className="ncc-form-wide">
                What happened
                <textarea value={form.summary} onChange={(event) => setForm({ ...form, summary: event.target.value })} rows={4} placeholder="Describe the incident and the area affected." />
              </label>
              <div className="ncc-form-actions">
                <button className="button-link" type="submit">Save report</button>
                <button className="button-link secondary" type="button" onClick={() => setFormOpen(false)}>Cancel</button>
              </div>
            </form>
          </section>
        </div>
      )}
    </>
  );
}
