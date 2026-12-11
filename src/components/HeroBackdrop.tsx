/**
 * Decorative hero background: a Kolkata dusk skyline with the Howrah Bridge, drawn in the site's
 * green and gold palette. Purely illustrative (aria-hidden).
 */
export default function HeroBackdrop() {
  const hangers = Array.from({ length: 40 }, (_, i) => 340 + i * 24);
  // Top chord of the cantilever bridge as a function of x (towers at 520 and 1080, suspended span between).
  const chord = (x: number) => {
    if (x < 520) return 360 - ((x - 300) / 220) ** 1.6 * 190;
    if (x > 1080) return 360 - ((1300 - x) / 220) ** 1.6 * 190;
    const t = (x - 520) / 560;
    return 170 + Math.sin(t * Math.PI) * 74;
  };
  const buildings = [
    [0, 300, 70], [70, 270, 50], [120, 320, 60], [180, 290, 45], [225, 330, 70], [1330, 310, 60], [1390, 275, 55],
    [1445, 320, 50], [1495, 285, 60], [1555, 310, 60],
  ];
  return (
    <svg aria-hidden viewBox="0 0 1600 420" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
      <defs>
        <linearGradient id="hb-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e8e1d1" />
          <stop offset=".5" stopColor="#f6f1e6" />
          <stop offset=".85" stopColor="#f1e3bf" />
          <stop offset="1" stopColor="#c9a24a" />
        </linearGradient>
        <radialGradient id="hb-sun" cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#fff3cf" stopOpacity=".95" />
          <stop offset=".5" stopColor="#c9a24a" stopOpacity=".5" />
          <stop offset="1" stopColor="#c9a24a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hb-river" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ebe4d3" stopOpacity=".7" />
          <stop offset="1" stopColor="#d9cfb6" stopOpacity=".95" />
        </linearGradient>
      </defs>
      <rect width="1600" height="420" fill="url(#hb-sky)" />
      <circle cx="800" cy="330" r="190" fill="url(#hb-sun)" />
      <circle cx="800" cy="335" r="44" fill="#fff3cf" opacity=".9" />

      {/* far skyline */}
      <g fill="#cbc1a8" opacity=".8">
        {buildings.map(([x, y, w]) => (<rect key={x} x={x} y={y} width={w} height={380 - y} />))}
        <rect x="1300" y="300" width="30" height="80" />
      </g>

      {/* Howrah Bridge */}
      <g stroke="#8a6a22" fill="none" strokeLinecap="round">
        <path d={`M300,360 ${Array.from({ length: 56 }, (_, i) => { const x = 300 + i * (1000 / 55); return `L${x.toFixed(1)},${chord(x).toFixed(1)}`; }).join(" ")}`} strokeWidth="7" />
        <path d="M300,362 H1300" strokeWidth="9" />
        <g strokeWidth="2" opacity=".85">
          {hangers.map((x) => (<line key={x} x1={x} x2={x} y1={chord(x)} y2="360" />))}
        </g>
        <g strokeWidth="1.5" opacity=".6">
          {hangers.slice(0, -1).map((x, i) => (<line key={x} x1={x} y1={i % 2 ? chord(x) : 360} x2={x + 24} y2={i % 2 ? 360 : chord(x + 24)} />))}
        </g>
        {[520, 1080].map((x) => (<g key={x} strokeWidth="10"><line x1={x} x2={x} y1="168" y2="372" /><line x1={x - 18} x2={x + 18} y1="205" y2="205" strokeWidth="5" /></g>))}
      </g>

      {/* river */}
      <rect y="364" width="1600" height="56" fill="url(#hb-river)" />
      <g stroke="#fff3cf" strokeOpacity=".35" strokeWidth="2">
        {[[640, 385, 140], [740, 398, 120], [860, 384, 150], [980, 400, 100], [520, 402, 90]].map(([x, y, w]) => (<line key={`${x}-${y}`} x1={x} x2={x + w} y1={y} y2={y} />))}
      </g>
    </svg>
  );
}
