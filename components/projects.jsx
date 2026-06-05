// projects.jsx — project grid with modal.

const ProjectCard = ({ p, onOpen }) => (
  <div className={`project-card ${p.flagship ? "flagship" : ""}`} onClick={() => onOpen(p)}>
    <span className="project-icon"><Icon name={p.icon} size={22} /></span>
    <div className="project-title">{p.title}</div>
    <div className="project-org">{p.org}</div>
    <p className="project-desc">{p.desc}</p>
    <div className="project-tech">
      {p.stack.map((s) => <span key={s}>{s}</span>)}
    </div>
    {p.award && (
      <div style={{ marginTop: 12 }}>
        <span className="award-badge">{p.award}</span>
      </div>
    )}
  </div>
);

const ProjectModal = ({ p, onClose }) => {
  React.useEffect(() => {
    if (!p) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [p, onClose]);
  if (!p) return null;
  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "color-mix(in oklab, var(--bg) 75%, transparent)",
        backdropFilter: "blur(10px)",
        WebkitBackdropFilter: "blur(10px)",
        zIndex: 300,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          maxWidth: 720,
          width: "100%",
          background: "var(--surface)",
          border: "1px solid var(--border-strong)",
          borderRadius: "var(--radius-lg)",
          padding: "clamp(28px, 4vw, 48px)",
          position: "relative",
        }}
      >
        <button
          onClick={onClose}
          className="nav-tool-btn"
          style={{ position: "absolute", top: 16, right: 16 }}
          aria-label="Close"
        >
          <Icon name="x" size={16} />
        </button>
        <span className="project-icon"><Icon name={p.icon} size={22} /></span>
        <h3 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(26px, 3.4vw, 38px)", marginTop: 14, marginBottom: 6 }}>
          {p.title}
        </h3>
        <div style={{ color: "var(--accent-soft)", fontSize: 14, marginBottom: 18, fontWeight: 500 }}>
          {p.org}
        </div>
        <p style={{ color: "var(--text-muted)", fontSize: 15, lineHeight: 1.8, marginBottom: 22 }}>
          {p.desc}
        </p>
        <div className="project-tech" style={{ marginBottom: 20 }}>
          {p.stack.map((s) => <span key={s}>{s}</span>)}
        </div>
        {p.award && (
          <div style={{ marginBottom: 18 }}>
            <span className="award-badge">{p.award}</span>
          </div>
        )}
        {p.link && p.link.startsWith("http") && (
          <a href={p.link} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            View on GitHub <Icon name="arrow-up-right" size={13} />
          </a>
        )}
      </div>
    </div>
  );
};

const Projects = ({ data, t }) => {
  const ref = useReveal();
  const [open, setOpen] = React.useState(null);
  return (
    <section id="projects" className="reveal" ref={ref}>
      <div className="container">
        <div className="section-label">{t.section.projects}</div>
        <h2 className="section-title">{t.section.projects_title}</h2>
        <div className="projects-grid">
          {data.projects.map((p) => (
            <ProjectCard key={p.title} p={p} onOpen={setOpen} />
          ))}
        </div>
      </div>
      <ProjectModal p={open} onClose={() => setOpen(null)} />
    </section>
  );
};

window.Projects = Projects;
