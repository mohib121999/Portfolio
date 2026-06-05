// featured.jsx — CircularIQ deep-dive with animated circular diagram.

const CircularDiagram = () => {
  const pathways = ["Algae", "Struvite", "Biogas", "Reuse", "Compost", "Bioplastic"];
  const cx = 200, cy = 200, r = 140;
  return (
    <svg className="cir-diagram" viewBox="0 0 400 400">
      <defs>
        <radialGradient id="cir-grad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.15" />
          <stop offset="80%" stopColor="var(--accent)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx={cx} cy={cy} r={r + 40} fill="url(#cir-grad)" />
      <circle className="ring-bg" cx={cx} cy={cy} r={r} />
      <circle className="ring-bg" cx={cx} cy={cy} r={r - 30} />
      <circle className="ring-bg" cx={cx} cy={cy} r={r - 60} />
      <circle
        className="arc"
        cx={cx}
        cy={cy}
        r={r}
        strokeDasharray={`${2 * Math.PI * r * 0.66} ${2 * Math.PI * r}`}
        transform={`rotate(-90 ${cx} ${cy})`}
      >
        <animateTransform
          attributeName="transform"
          type="rotate"
          from={`0 ${cx} ${cy}`}
          to={`360 ${cx} ${cy}`}
          dur="30s"
          repeatCount="indefinite"
        />
      </circle>
      <circle
        className="arc-2"
        cx={cx}
        cy={cy}
        r={r - 30}
        strokeDasharray={`${2 * Math.PI * (r - 30) * 0.4} ${2 * Math.PI * (r - 30)}`}
      >
        <animateTransform
          attributeName="transform"
          type="rotate"
          from={`360 ${cx} ${cy}`}
          to={`0 ${cx} ${cy}`}
          dur="45s"
          repeatCount="indefinite"
        />
      </circle>
      {pathways.map((p, i) => {
        const a = (i / pathways.length) * Math.PI * 2 - Math.PI / 2;
        const x = cx + Math.cos(a) * r;
        const y = cy + Math.sin(a) * r;
        const lx = cx + Math.cos(a) * (r + 22);
        const ly = cy + Math.sin(a) * (r + 22);
        const anchor = Math.abs(Math.cos(a)) < 0.2 ? "middle" : Math.cos(a) > 0 ? "start" : "end";
        return (
          <g key={p}>
            <line x1={cx} y1={cy} x2={x} y2={y} stroke="var(--border-strong)" strokeDasharray="2 3" />
            <circle cx={x} cy={y} r={8} fill="var(--bg)" stroke="var(--accent)" strokeWidth="1.5" />
            <circle cx={x} cy={y} r={3} fill="var(--accent)" />
            <text x={lx} y={ly + 3} className="label label-strong" textAnchor={anchor}>
              {p}
            </text>
          </g>
        );
      })}
      <circle cx={cx} cy={cy} r="46" fill="var(--bg)" stroke="var(--border-strong)" />
      <text x={cx} y={cy - 4} className="center-num" textAnchor="middle" fontSize="32">6</text>
      <text x={cx} y={cy + 16} className="label" textAnchor="middle" fontSize="9">PATHWAYS</text>
    </svg>
  );
};

const Featured = ({ data, t }) => {
  const ref = useReveal();
  const d = data.featured;
  return (
    <section id="featured" className="reveal" ref={ref}>
      <div className="container">
        <div className="section-label">{t.section.featured}</div>
        <h2 className="section-title" dangerouslySetInnerHTML={{ __html: t.section.featured_title }} />
        <div className="featured-card">
          <div className="featured-left">
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {d.tags.map((tg) => <span key={tg} className="featured-badge">{tg}</span>)}
            </div>
            <div className="featured-title" dangerouslySetInnerHTML={{ __html: d.title }} />
            <p className="featured-desc">{d.desc}</p>
            <ul className="featured-list">
              {d.points.map((p, i) => (
                <li key={i}>
                  <span className="bullet"><Icon name="check" size={12} /></span>
                  <span dangerouslySetInnerHTML={{ __html: p }} />
                </li>
              ))}
            </ul>
          </div>
          <div className="featured-right">
            <div className="featured-diagram">
              <CircularDiagram />
            </div>
            <div className="featured-stats">
              {d.stats.map((s) => (
                <div className="featured-stat" key={s.label}>
                  <div className="num">{s.num}</div>
                  <div className="lbl">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
window.Featured = Featured;
