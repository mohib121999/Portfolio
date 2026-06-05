// experience.jsx — interactive timeline.

const Experience = ({ data, t }) => {
  const [open, setOpen] = React.useState({ lum: true });
  const ref = useReveal();
  return (
    <section id="experience" className="section-alt reveal" ref={ref}>
      <div className="container">
        <div className="section-label">{t.section.experience}</div>
        <h2 className="section-title">{t.section.experience_title}</h2>
        <div className="timeline">
          {data.experience.map((e) => {
            const isOpen = !!open[e.id];
            return (
              <div
                key={e.id}
                className={`tl-item ${e.current ? "current" : ""}`}
              >
                <div className="tl-dot"></div>
                <div
                  className={`exp-card ${isOpen ? "open" : ""}`}
                  onClick={() => setOpen((o) => ({ ...o, [e.id]: !o[e.id] }))}
                >
                  {e.featuredLabel && (
                    <div className="featured-badge" style={{ marginBottom: 10 }}>
                      {e.featuredLabel}
                    </div>
                  )}
                  <div className="exp-header">
                    <div>
                      <div className="exp-title">{e.title}</div>
                      <div className="exp-company">{e.org}</div>
                    </div>
                    <div className="exp-date">{e.date} · {e.location}</div>
                  </div>
                  <div className="exp-desc">{e.summary}</div>
                  <div className="exp-detail">
                    <ul className="exp-bullets">
                      {e.bullets.map((b, i) => (
                        <li key={i} dangerouslySetInnerHTML={{ __html: b }} />
                      ))}
                    </ul>
                    <div className="exp-tech">
                      {e.stack.map((s) => <span key={s}>{s}</span>)}
                    </div>
                  </div>
                  <div className="exp-toggle">
                    {isOpen ? t.exp_less : t.exp_more}
                    <Icon name="chevron-down" size={14} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

window.Experience = Experience;
