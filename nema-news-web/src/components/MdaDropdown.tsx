import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';

interface MdaItem {
  name: string;
  role: string;
  logo: string;
  url: string;
  internal?: boolean;
}

const MDAS: MdaItem[] = [
  { name: 'NEMA', role: 'National Emergency Management Agency', logo: '/logos/nema.png', url: 'https://nema.gov.ng/' },
  { name: 'NiMet', role: 'Nigerian Meteorological Agency', logo: '/logos/nimet.png', url: 'https://nimet.gov.ng/' },
  { name: 'NIHSA', role: 'Nigeria Hydrological Services Agency', logo: '/logos/nihsa.png', url: 'https://nihsa.gov.ng/' },
  { name: 'NASRDA', role: 'National Space Research and Development Agency', logo: '/logos/nasrda.png', url: 'https://nasrda.gov.ng/' },
  { name: 'NCC', role: 'Nigerian Communications Commission', logo: '/logos/ncc.png', url: '/mda/ncc', internal: true },
  { name: 'NCDC', role: 'Nigeria Centre for Disease Control', logo: '/logos/ncdc.jpg', url: 'https://ncdc.gov.ng/' },
  { name: 'Federal Ministry of Health & Social Welfare', role: 'Health emergencies & epidemic response', logo: '/logos/fmoh.png', url: 'https://health.gov.ng/' },
  { name: 'Federal Ministry of Environment', role: 'Environment, drought & climate risk', logo: '/logos/fmenv.png', url: 'https://environment.gov.ng/' },
  { name: 'Federal Ministry of Water Resources', role: 'Dams, reservoirs & flood routing', logo: '/logos/fmwr.webp', url: 'https://waterresources.gov.ng/' },
  { name: 'Federal Ministry of Agriculture & Food Security', role: 'Food security & livestock support', logo: '/logos/fmagric.png', url: 'https://agriculture.gov.ng/' },
  { name: 'FRSC', role: 'Federal Road Safety Corps', logo: '/logos/frsc.png', url: 'https://frsc.gov.ng/' },
  { name: 'NSCDC', role: 'Nigeria Security & Civil Defence Corps', logo: '/logos/nscdc.png', url: 'https://nscdc.gov.ng/' },
  { name: 'NOA', role: 'National Orientation Agency', logo: '/logos/noa.png', url: 'https://www.noa.gov.ng/' },
  { name: 'ECOWAS', role: 'Economic Community of West African States', logo: '/logos/ecowas.png', url: 'https://www.ecowas.int/' },
];

export function MdaDropdown() {
  const [open, setOpen] = useState(false);
  const [menuStyle, setMenuStyle] = useState<React.CSSProperties>({});
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const closeTimer = useRef<number | null>(null);

  function positionMenu() {
    const el = triggerRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const width = Math.min(760, window.innerWidth - 24);
    let left = r.left;
    if (left + width > window.innerWidth - 12) left = window.innerWidth - width - 12;
    if (left < 12) left = 12;
    setMenuStyle({ position: 'fixed', top: r.bottom + 8, left, width });
  }

  function show() {
    if (closeTimer.current) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
    positionMenu();
    setOpen(true);
  }

  function hideSoon() {
    closeTimer.current = window.setTimeout(() => setOpen(false), 120);
  }

  useEffect(() => {
    function onDoc(e: MouseEvent) {
      const t = e.target as Node;
      if (triggerRef.current?.contains(t) || menuRef.current?.contains(t)) return;
      setOpen(false);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false);
    }
    document.addEventListener('mousedown', onDoc);
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', positionMenu);
    window.addEventListener('scroll', positionMenu, true);
    return () => {
      document.removeEventListener('mousedown', onDoc);
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', positionMenu);
      window.removeEventListener('scroll', positionMenu, true);
      if (closeTimer.current) window.clearTimeout(closeTimer.current);
    };
  }, []);

  const menu = (
    <div
      className={`mda-menu ${open ? 'open' : ''}`}
      ref={menuRef}
      role="menu"
      aria-label="MDA list"
      style={menuStyle}
      onMouseEnter={show}
      onMouseLeave={hideSoon}
    >
      <div className="mda-menu-head">
        <strong>Partner MDAs & Agencies</strong>
        <span>All agencies in the NEWS coordination network</span>
      </div>
      <div className="mda-grid">
        {MDAS.map((mda) => {
          const content = (
            <>
              <span className="mda-logo-wrap">
                <img src={mda.logo} alt={`${mda.name} logo`} className="mda-logo" loading="lazy" />
              </span>
              <span className="mda-text">
                <span className="mda-name">{mda.name}</span>
                <span className="mda-role">{mda.role}</span>
                {mda.internal && <span className="mda-note">Open report desk</span>}
              </span>
            </>
          );
          return mda.internal ? (
            <Link
              key={mda.name}
              className="mda-item"
              to={mda.url}
              role="menuitem"
              onClick={() => setOpen(false)}
            >
              {content}
            </Link>
          ) : (
            <a
              key={mda.name}
              className="mda-item"
              href={mda.url}
              target="_blank"
              rel="noreferrer noopener"
              role="menuitem"
              onClick={() => setOpen(false)}
            >
              {content}
            </a>
          );
        })}
      </div>
    </div>
  );

  return (
    <div
      className={`mda-dropdown ${open ? 'open' : ''}`}
      onMouseEnter={show}
      onMouseLeave={hideSoon}
    >
      <button
        type="button"
        ref={triggerRef}
        className="mda-trigger"
        aria-haspopup="true"
        aria-expanded={open}
        onClick={(event) => {
          // Hover already opens the menu for pointer users; a pointer click should keep it open.
          // Keyboard activation has no hover, so it keeps the normal toggle behaviour.
          if (event.detail === 0) open ? setOpen(false) : show();
          else show();
        }}
      >
        <span className="nav-dot nav-dot-blue" aria-hidden="true" />
        MDAs
        <span className={`mda-caret ${open ? 'open' : ''}`} aria-hidden="true">▾</span>
      </button>
      {open && createPortal(menu, document.body)}
    </div>
  );
}
