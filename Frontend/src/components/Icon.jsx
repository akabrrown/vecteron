const paths = {
  cloud: 'M7 18a5 5 0 1 1 1-10 6 6 0 0 1 11 3 3.5 3.5 0 0 1-1 7H7Z',
  code: 'M3 4h18v16H3V4Zm0 4h18M9 11l-3 3 3 3M15 11l3 3-3 3',
  chart: 'M4 3v18h17M8 16v-4M13 16V8M18 16V5',
  check: 'm5 12 4 4L19 6',
  settings: 'M4 7h16M4 17h16M8 4v6M16 14v6M4 12h16',
  download: 'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',
  arrow: 'M7 17 17 7M7 7h10v10', down: 'm6 9 6 6 6-6', up: 'M12 19V5m-6 6 6-6 6 6',
  eye: 'M2 12s3-7 10-7 10 7 10 7-3 7-10 7S2 12 2 12Zm13 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
  rocket: 'M14 5c3-3 7-3 7-3s0 4-3 7l-7 7-5-5 8-6ZM6 11H2l4-6h8M11 16v6l6-6v-5M5 16l-3 6 6-3',
  people: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M17 4a4 4 0 0 1 0 8M22 21v-2a4 4 0 0 0-3-4',
  case: 'M8 6V3h8v3M3 6h18v15H3V6Zm0 7h18M10 12h4v3h-4',
  story: 'M4 3h16v18H4V3Zm4 5h8M8 12h8M8 16h5',
  globe: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM3 12h18M12 3c-5 5-5 13 0 18 5-5 5-13 0-18',
  shield: 'm12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6l8-3Zm-4 9 3 3 5-6',
  menu: 'M4 6h16M4 12h16M4 18h16', close: 'm6 6 12 12M6 18 18 6',
}
export default function Icon({ name, size = 22 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name] || paths.arrow} /></svg>
}

