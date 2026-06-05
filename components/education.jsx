// education.jsx — education + certifications + languages.

const Education = ({ data, t }) => {
  const ref = useReveal();
  return (
    <section id="education" className="section-alt reveal" ref={ref}>
      <div className="container">
        <div className="section-label">{t.section.education}</div>
        <h2 className="section-title">{t.section.education_title}</h2>

        <div className="edu-grid">
          {data.education.map((e) => (
            <div key={e.degree} className={`edu-card ${e.primary ? "primary" : ""}`}>
              {e.badge && <div className="featured-badge">{e.badge}</div>}
              <div className="edu-degree">{e.degree}</div>
              <div className="edu-school">{e.school}</div>
              <div className="edu-field">{e.field}</div>
              <div className="edu-date">{e.date}</div>
              {e.note && <div className="edu-note">{e.note}</div>}
            </div>
          ))}
        </div>

        <div className="split-grid" style={{ marginTop: "var(--space-7)" }}>
          <div>
            <div className="eyebrow-mini">{t.section.cert_header}</div>
            <div className="certs-grid">
              {data.certifications.map((c) => (
                <div key={c.name} className={`cert-badge ${c.award ? "award" : ""}`}>
                  <span className="cert-dot"></span>
                  {c.name}
                </div>
              ))}
            </div>
          </div>
          <div>
            <div className="eyebrow-mini">{t.section.languages_title}</div>
            <div className="lang-grid">
              {data.languages.map((l) => (
                <div className="lang-row" key={l.name}>
                  <div className="top">
                    <span className="lang-name">{l.name}</span>
                    <span className="lang-level">{l.level}</span>
                  </div>
                  <div className="lang-bar">
                    <div className="lang-bar-fill" style={{ "--w": l.w }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

window.Education = Education;
