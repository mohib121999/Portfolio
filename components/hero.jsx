// hero.jsx — landing hero. Photo is STATIC.

const Hero = ({ data, t }) => {
  const typed = useTypewriter(data.hero.typewords);
  const ref = useReveal();

  return (
    <section id="hero" className="hero" ref={ref}>
      <div className="hero-orb" aria-hidden="true"></div>
      <div className="hero-orb-2" aria-hidden="true"></div>
      <div className="container">
        <div className="hero-grid">
          <div className="hero-left">
            <div className="hero-badge reveal in">
              <span className="dot"></span>
              {t.hero.badge}
            </div>
            <h1 className="hero-title">
              <span className="reveal reveal-delay-1 in" style={{ display: "block" }}>
                {data.identity.name}
              </span>
              <em className="reveal reveal-delay-2 in">{t.hero.title_role}</em>
              <span className="reveal reveal-delay-3 in" style={{ display: "block", fontSize: "0.55em", fontWeight: 600, color: "var(--text-muted)", marginTop: 8 }}>
                {t.hero.title_amp}
              </span>
            </h1>
            <p className="hero-sub reveal reveal-delay-3 in">{t.hero.sub}</p>
            <div className="hero-tags reveal reveal-delay-4 in">
              {data.hero.tags.map((tag) => (
                <span key={tag} className="tag">{tag}</span>
              ))}
            </div>
            <div className="hero-ctas reveal reveal-delay-4 in">
              <a className="btn btn-primary" href="#projects">
                {t.hero.cta_primary} <Icon name="arrow-right" size={14} />
              </a>
              <a className="btn btn-ghost" href={data.identity.linkedin} target="_blank" rel="noopener noreferrer">
                {t.hero.cta_secondary} <Icon name="arrow-up-right" size={13} />
              </a>
              <a className="btn btn-ghost" href={data.identity.resume} download>
                <Icon name="download" size={13} />
                {t.hero.cta_resume}
              </a>
            </div>
            <div className="hero-stats reveal reveal-delay-5 in">
              {data.hero.stats.map((s) => (
                <div className="hero-stat" key={s.label}>
                  <div className="num">{s.num}</div>
                  <div className="lbl">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-card reveal reveal-delay-3 in">
            <div className="hero-photo-wrap">
              <div className="hero-photo-meta">
                <span className="chip-live">
                  <span className="dot"></span>
                  {t.hero.live}
                </span>
                <a
                  href={data.identity.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nav-tool-btn"
                  style={{
                    width: 30,
                    height: 30,
                    background: "color-mix(in oklab, var(--bg) 85%, transparent)",
                  }}
                  aria-label="LinkedIn"
                >
                  <Icon name="linkedin" size={13} />
                </a>
              </div>
              <img className="hero-photo" src={data.identity.photo} alt={data.identity.name} draggable="false" />
              <div className="hero-photo-badge">
                <div>
                  <div className="label">{t.hero.now}</div>
                  <div className="value">{t.hero.now_value}</div>
                </div>
                <a
                  href="#featured"
                  className="nav-tool-btn"
                  style={{ width: 30, height: 30 }}
                  aria-label="Featured"
                >
                  <Icon name="arrow-up-right" size={13} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

window.Hero = Hero;
