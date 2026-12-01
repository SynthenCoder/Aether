/** Demographic Transition Model: births, deaths, Nepal at stage 3 (late expanding). Schematic. */
export default function DTMCurve() {
  return (
    <svg className="hud dtm" viewBox="0 0 200 100">
      <path d="M0 20C70 20 90 30 120 55S170 68 200 70" fill="none" stroke="#ffb454" strokeWidth="2" />
      <path d="M0 22C40 22 60 45 90 68S150 75 200 74" fill="none" stroke="#5ee1ff" strokeWidth="2" />
      <circle cx="125" cy="58" r="5" fill="#ff5c8a"><animate attributeName="r" values="4;8;4" dur="2s" repeatCount="indefinite" /></circle>
      <text x="2" y="12" fill="#ffb454" fontSize="9">births</text><text x="150" y="88" fill="#5ee1ff" fontSize="9">deaths</text>
      <text x="100" y="45" fill="#ff5c8a" fontSize="9">Nepal</text><text x="0" y="97" fill="#8aa0c0" fontSize="9">Stage 1 · 2 · 3 · 4 · 5</text>
    </svg>);
}
