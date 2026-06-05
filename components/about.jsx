// about.jsx
const About = ({ data, t }) => {
  const ref = useReveal();
  return (
    <section id="about" className="section-alt reveal" ref={ref}>
      <div className="container">
        <div className="section-label">{t.section.about}</div>
        <h2 className="section-title" dangerouslySetInnerHTML={{ __html: t.section.about_title }} />
        <div className="about-grid">
          <div className="about-text">
            {data.about.paragraphs.map((p, i) => (
              <p key={i} dangerouslySetInnerHTML={{ __html: p }} />
            ))}
          </div>
          <div className="about-values">
            {data.about.values.map((v) => (
              <div className="value-card" key={v.title}>
                <span className="value-icon"><Icon name={v.icon} size={18} /></span>
                <div className="value-title">{v.title}</div>
                <div className="value-desc">{v.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
window.About = About;
