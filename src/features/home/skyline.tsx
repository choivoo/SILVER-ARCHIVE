/** 직접 그린 빅토리아풍 도시 야경. */
export function Skyline({ className }: { className?: string }) {
  const windows = [[96, 268], [112, 268], [96, 292], [284, 300], [300, 300], [300, 322], [452, 246], [452, 272], [470, 272], [640, 312], [656, 312], [640, 334], [812, 262], [828, 262], [828, 288], [1010, 304], [1026, 304], [1120, 276], [1136, 300]];
  return (
    <svg viewBox="0 0 1200 420" preserveAspectRatio="xMidYMax slice" className={className} aria-hidden>
      <defs>
        <radialGradient id="moon"><stop offset="0" stopColor="#f4f1e9" /><stop offset=".55" stopColor="#d9dbe0" /><stop offset="1" stopColor="#aab8cf" /></radialGradient>
        <radialGradient id="halo"><stop offset="0" stopColor="#aab8cf" stopOpacity=".34" /><stop offset="1" stopColor="#aab8cf" stopOpacity="0" /></radialGradient>
        <linearGradient id="fog" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#0d111b" stopOpacity="0" /><stop offset="1" stopColor="#0d111b" /></linearGradient>
      </defs>
      <circle cx="880" cy="120" r="210" fill="url(#halo)" /><circle cx="880" cy="120" r="58" fill="url(#moon)" />
      <path fill="#1b2437" d="M0 420V260h50v-30l24-34 24 34v30h60v-40h20v-26h10v26h22v70h54v-62l34-40 34 40v62h60V196l16-60 16 60v64h70v-34h70v-30h12v30h24v52h62v-90l22-64 4-34 4 34 22 64v90h64v-44h84v-30l30-36 30 36v66h70v-40h22v-34h12v34h30v60h60v-50l30-30 30 30v210Z" />
      <path fill="#121929" d="M0 420V310h70v-70h16v-22h12v22h36v84h66v-34h60v-14h50l20-26 20 26v52h76v-104l16-50 3-28 3 28 16 50v104h70v-50h60v-24h14v24h30v50h76v-90h12v-24h14v24h50v96h70v-34h64v-20h14v20h46v-66l28-38 28 38v80h46v70Z" />
      {windows.map(([x, y]) => <rect key={`${x}-${y}`} x={x} y={y} width="6" height="10" fill="#d6b878" opacity=".85" />)}
      {[210, 560, 960].map((x) => <g key={x}><path d={`M${x} 420v-86m-7 0h14m-12 0v-14h10v14`} stroke="#0a0e17" strokeWidth="4" fill="#d6b878" /><circle cx={x} cy="327" r="26" fill="#d6b878" opacity=".16" /></g>)}
      <rect y="330" width="1200" height="90" fill="url(#fog)" />
    </svg>
  );
}
