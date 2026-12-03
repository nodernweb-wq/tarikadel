const P = {
  menu: <path d="M4 8h16M4 16h16" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  dot: <circle cx="12" cy="12" r="5" fill="currentColor" stroke="none" />,
  check: <><circle cx="12" cy="12" r="9.5" fill="currentColor" stroke="none" /><path d="M8 12.2l2.7 2.7 5.3-5.6" stroke="#fef9ef" strokeWidth="2.2" /></>,
  heart: <><path d="M12 21.5l-8-8a5 5 0 0 1 8-6 5 5 0 0 1 8 6l-8 8z" fill="currentColor" stroke="none" /><path d="M8 11l4 4 4-4M10 9l2 2 2-2" stroke="#fef9ef" strokeWidth="1.6" /></>,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  video: <><rect x="3" y="6.5" width="12.5" height="11" rx="2.5" /><path d="M15.5 10.500l5-3v9l-5-3" /></>,
  camera: <><path d="M4 8a2 2 0 0 1 2-2h2l1.5-2h5L16 6h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8z" /><circle cx="12" cy="12.5" r="3.5" /></>,
  review: <><rect x="3.5" y="4" width="17" height="13" rx="2" /><path d="M12 6.800l1.2 2.5 2.7.4-2 1.9.5 2.7-2.4-1.3-2.4 1.3.5-2.7-2-1.9 2.7-.4zM8 20.500l4-3.5 4 3.5" /></>,
  sun: <><circle cx="12" cy="12" r="3.5" /><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.600L7 7M17 17l1.4 1.400M18.4 5.600L17 7M7 17l-1.4 1.4" /></>,
  calendar: <><rect x="4" y="5" width="16" height="15" rx="2.5" /><path d="M4 10h16M8.5 3v4M15.5 3v4M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01" /></>,
  globe: <><circle cx="12" cy="12" r="9" fill="currentColor" stroke="none" /><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" stroke="#fff" strokeWidth="1.3" opacity=".75" /></>,
  clap: <path d="M4 10h16v9a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-9zM4 10l-.5-3.5 15-3 .8 3.700M8 10l3-5.500M13 10l3-5.500M8 14.500v3M11 14.500v3M14 14.500v3M17 14.500v3" />,
  eye: <><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" /><circle cx="12" cy="12" r="2.8" /></>,
  play: <path d="M8 5.500v13l11-6.500z" fill="currentColor" stroke="none" />,
  chev: <path d="M6 9l6 6 6-6" />,
  box: <><rect x="3.5" y="4" width="17" height="5" rx="1.5" /><path d="M5 9v9a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9M10 13h4" /></>,
  mega: <><path d="M4 10v4a1 1 0 0 0 1 1h2.500l6 4V5l-6 4H5a1 1 0 0 0-1 1z" /><path d="M17 9a4 4 0 0 1 0 6" /></>,
  phone: <><rect x="7" y="2.5" width="10" height="19" rx="2.5" /><path d="M10.5 6.500h3M12 17.500h.01" /></>,
  chat: <><path d="M4 5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H8l-4 4V5z" /><path d="M8 8h8M8 12h5" /></>,
  music: <><path d="M9 17V5l10-2v12" /><circle cx="6.5" cy="17.5" r="2.5" fill="currentColor" /><circle cx="16.5" cy="15.5" r="2.5" fill="currentColor" /></>,
};
export default function Icon({ n, className = "h-5 w-5", ...p }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" {...p}>{P[n]}</svg>;
}
