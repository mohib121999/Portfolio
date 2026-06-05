// skills.jsx — technical + soft skills.
const Skills = ({ data, t }) => {
  const ref = useReveal();
  return (
    <section id="skills" className="reveal" ref={ref}>
      <div className="container">
        <div className="section-label">{t.section.skills}</div>
        <h2 className="section-title">{t.section.skills_title}</h2>

        <div className="eyebrow-mini">{t.section.tech_header}</div>
        <div className="skills-grid">
          {data.skills.technical.map((c) => (
            <div className="skill-group" key={c.cat}>
              <div className="skill-group-header">
                <span className="skill-icon"><Icon name={c.icon} size={18} /></span>
                <span className="skill-group-title">{c.cat}</span>
              </div>
              <div className="skill-pills">
                {c.items.map((i) => <span key={i} className="skill-pill">{i}</span>)}
              </div>
            </div>
          ))}
        </div>

        <div className="eyebrow-mini">{t.section.soft_header}</div>
        <div className="soft-pills">
          {data.skills.soft.map((s) => <span key={s} className="soft-pill">{s}</span>)}
        </div>
      </div>
    </section>
  );
};
window.Skills = Skills;
