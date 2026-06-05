// nav.jsx — top navigation with scroll-aware state, theme + language toggles.

const Nav = ({ lang, setLang, theme, setTheme, t, data }) => {
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const active = useScrollSpy(
    ["hero", "about", "skills", "experience", "projects", "education", "contact"],
    140
  );

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { id: "about", label: t.nav.about },
    { id: "skills", label: t.nav.skills },
    { id: "experience", label: t.nav.experience },
    { id: "projects", label: t.nav.projects },
    { id: "education", label: t.nav.education },
    { id: "contact", label: t.nav.contact },
  ];

  return (
    <nav className={`nav ${scrolled ? "scrolled" : ""}`}>
      <div className="container nav-inner">
        <a href="#hero" className="nav-brand">
          <span className="nav-brand-dot"></span>
          <span>MB</span>
        </a>
        <ul className="nav-links">
          {links.map((l) => (
            <li key={l.id}>
              <a href={`#${l.id}`} className={active === l.id ? "active" : ""}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="nav-tools">
          <div className="lang-toggle" role="group" aria-label="Language">
            {["en", "fr", "it", "ar"].map((l) => (
              <button
                key={l}
                className={lang === l ? "on" : ""}
                onClick={() => setLang(l)}
                aria-label={`Switch to ${l}`}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>
          <button
            className="nav-tool-btn"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label="Toggle theme"
            title="Toggle theme"
          >
            <Icon name={theme === "dark" ? "sun" : "moon"} size={15} />
          </button>
          <button
            className="nav-tool-btn nav-burger"
            onClick={() => setOpen((o) => !o)}
            aria-label="Menu"
          >
            <Icon name={open ? "x" : "menu"} size={16} />
          </button>
        </div>
      </div>
      {open && (
        <div
          style={{
            position: "absolute",
            top: "100%",
            left: 0,
            right: 0,
            background: "var(--bg)",
            borderBottom: "1px solid var(--border)",
            padding: "20px var(--gutter)",
            display: "flex",
            flexDirection: "column",
            gap: 14,
          }}
        >
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onClick={() => setOpen(false)}
              style={{
                color: "var(--text)",
                fontFamily: "var(--font-display)",
                fontSize: 18,
                fontWeight: 700,
              }}
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

window.Nav = Nav;
