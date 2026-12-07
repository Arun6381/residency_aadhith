// Illustrated hotel for the home banner. Colours follow the selected theme.
// Change the board text below, or the number of floors, to edit the building.
const COLS = [640, 696, 752, 808, 864, 920];

function Windows({ y, skip = [], seed }) {
  return COLS.map((x, i) =>
    skip.includes(i) ? null : (
      <rect key={x} className="win" x={x} y={y} width="32" height="30" rx="2"
        style={{ animationDelay: `${((i * 7 + seed * 5) % 11) * 0.9}s` }} />
    )
  );
}

function Tree({ x }) {
  return (
    <g className="tree" style={{ transformOrigin: `${x}px 300px` }}>
      <rect x={x - 3} y="262" width="6" height="40" fill="#5b3a29" />
      <circle cx={x} cy="246" r="24" fill="var(--hill2)" />
      <circle cx={x - 14} cy="258" r="15" fill="var(--hill2)" />
      <circle cx={x + 15} cy="257" r="16" fill="var(--hill3)" />
    </g>
  );
}

export default function HeroScene() {
  return (
    <svg className="scene" viewBox="0 0 1200 340" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
      <circle className="sun" cx="1110" cy="70" r="32" fill="var(--hill1)" />
      <g className="cloud c1"><ellipse cx="300" cy="70" rx="46" ry="14" /><ellipse cx="330" cy="58" rx="30" ry="14" /><ellipse cx="270" cy="60" rx="24" ry="11" /></g>
      <g className="cloud c2"><ellipse cx="760" cy="40" rx="40" ry="12" /><ellipse cx="786" cy="30" rx="26" ry="12" /></g>
      <g className="cloud c3"><ellipse cx="1000" cy="110" rx="34" ry="10" /><ellipse cx="1020" cy="101" rx="20" ry="9" /></g>

      {/* far hills with windmills */}
      <path fill="var(--hill1)" d="M0 230 140 150 260 205 400 120 560 220 700 170 900 215 1060 160 1200 205V320H0Z" />
      <g stroke="#fff" strokeWidth="4" strokeLinecap="round" fill="none">
        <path d="M400 124V70" />
        <path className="blades" style={{ transformOrigin: "400px 70px", animationDuration: "7s" }} d="M400 70v-34m0 34 29 17m-29-17-29 17" />
        <path d="M150 156V112" />
        <path className="blades" style={{ transformOrigin: "150px 112px", animationDuration: "5s" }} d="M150 112v-26m0 26 22 13m-22-13-22 13" />
      </g>

      {/* ground and road */}
      <path fill="var(--hill2)" d="M0 275Q300 240 620 270T1200 262V340H0Z" />
      <rect x="0" y="298" width="1200" height="42" fill="var(--hill3)" />
      <path d="M0 322H1200" stroke="#fff" strokeOpacity=".55" strokeWidth="3" strokeDasharray="26 22" className="dash" />

      <Tree x={560} />
      <Tree x={1040} />

      {/* building */}
      <rect x="610" y="120" width="380" height="180" fill="var(--paper)" stroke="var(--hill3)" strokeWidth="3" />
      <rect x="600" y="112" width="400" height="12" fill="var(--hill3)" />
      <rect x="610" y="176" width="380" height="4" fill="var(--hill1)" />
      <rect x="610" y="228" width="380" height="4" fill="var(--hill1)" />
      <g fill="#ffd36b" stroke="var(--hill3)" strokeWidth="2">
        <Windows y={136} seed={1} />
        <Windows y={188} seed={2} />
        <Windows y={240} skip={[2, 3]} seed={3} />
      </g>
      {/* entrance */}
      <rect x="742" y="224" width="116" height="10" fill="var(--accent)" />
      <rect x="764" y="238" width="72" height="62" fill="#ffd36b" stroke="var(--hill3)" strokeWidth="2" className="door" />
      <path d="M800 238V300" stroke="var(--hill3)" strokeWidth="2" />

      {/* name board on the roof */}
      <g>
        <rect x="690" y="76" width="6" height="38" fill="var(--hill3)" />
        <rect x="904" y="76" width="6" height="38" fill="var(--hill3)" />
        <g className="board">
          <rect x="660" y="34" width="280" height="50" rx="4" fill="var(--brand)" stroke="var(--accent)" strokeWidth="3" />
          <text x="800" y="59" textAnchor="middle" fill="var(--on-brand)"
            style={{ font: '700 25px "Cormorant Garamond", Georgia, serif', letterSpacing: "3px" }}>AADHITH</text>
          <text x="800" y="77" textAnchor="middle" fill="var(--accent)"
            style={{ font: '700 11px Mulish, sans-serif', letterSpacing: "7px" }}>RESIDENCY</text>
        </g>
      </g>

      {/* car passing on the road */}
      <g className="car">
        <rect x="0" y="302" width="64" height="16" rx="5" fill="var(--accent)" />
        <path d="M12 302 22 288h22l10 14Z" fill="var(--accent)" />
        <path d="M24 291h8v10h-14ZM35 291h8l6 10H35Z" fill="#cfe9ff" />
        <circle cx="16" cy="319" r="6" fill="#222" /><circle cx="50" cy="319" r="6" fill="#222" />
        <path className="beam" d="M64 308 96 300v16Z" fill="#ffd36b" />
      </g>
    </svg>
  );
}