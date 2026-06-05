// app.jsx — top-level App.

const { useState, useEffect } = React;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "#6abb52",
  "fontPair": "syne",
  "density": "regular",
  "bg": "atmosphere",
  "dark": true
}/*EDITMODE-END*/;

const ACCENT_OPTIONS = [
  "#6abb52", // green — default
  "#a8e090", // sage
  "#c8a84b", // gold
  "#38bdf8", // sky
  "#f59e0b", // amber
  "#a78bfa", // violet
];

const FONT_PAIRS = {
  syne: {
    display: '"Syne", "Space Grotesk", system-ui, sans-serif',
    body: '"DM Sans", "Inter", system-ui, sans-serif',
    mono: '"JetBrains Mono", "DM Mono", ui-monospace, monospace',
  },
  editorial: {
    display: '"Instrument Serif", "Cormorant Garamond", Georgia, serif',
    body: '"DM Sans", "Geist", system-ui, sans-serif',
    mono: '"JetBrains Mono", "DM Mono", ui-monospace, monospace',
  },
  modern: {
    display: '"Space Grotesk", "Syne", system-ui, sans-serif',
    body: '"DM Sans", "Inter", system-ui, sans-serif',
    mono: '"JetBrains Mono", "DM Mono", ui-monospace, monospace',
  },
};

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [lang, setLang] = useState(() => localStorage.getItem("mb-lang") || "en");
  const [theme, setTheme] = useState(() =>
    t.dark === false ? "light" : (localStorage.getItem("mb-theme") || "dark")
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("mb-theme", theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute("lang", lang);
    document.documentElement.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    localStorage.setItem("mb-lang", lang);
  }, [lang]);

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--accent", t.accent);
    root.style.setProperty("--accent-glow", `color-mix(in oklab, ${t.accent} 22%, transparent)`);
    const pair = FONT_PAIRS[t.fontPair] || FONT_PAIRS.syne;
    root.style.setProperty("--font-display", pair.display);
    root.style.setProperty("--font-body", pair.body);
    root.style.setProperty("--font-mono", pair.mono);
    root.setAttribute("data-density", t.density);
    root.setAttribute("data-bg", t.bg);
  }, [t.accent, t.fontPair, t.density, t.bg]);

  useEffect(() => {
    if (typeof t.dark === "boolean") setTheme(t.dark ? "dark" : "light");
  }, [t.dark]);

  const data = window.PORTFOLIO_DATA;
  const tr = window.I18N[lang];
  const progress = useScrollProgress();

  return (
    <React.Fragment>
      <div className="scroll-progress" style={{ transform: `scaleX(${progress})` }}></div>
      <div className="bg-atmosphere"></div>

      <div className="wip-banner" role="status" aria-live="polite">
        <span className="wip-tag">
          <span className="wip-dot"></span>
          WIP
        </span>
        <span className="wip-text">{tr.wip}</span>
      </div>

      <Nav lang={lang} setLang={setLang} theme={theme} setTheme={setTheme} t={tr} data={data} />

      <main>
        <Hero data={data} t={tr} />
        <About data={data} t={tr} />
        <Skills data={data} t={tr} />
        <Experience data={data} t={tr} />
        <Featured data={data} t={tr} />
        <Projects data={data} t={tr} />
        <Education data={data} t={tr} />
        <Contact data={data} t={tr} />
      </main>

      <Footer data={data} t={tr} />

      <TweaksPanel>
        <TweakSection label="Look & feel" />
        <TweakColor
          label="Accent"
          value={t.accent}
          options={ACCENT_OPTIONS}
          onChange={(v) => setTweak("accent", v)}
        />
        <TweakToggle
          label="Dark mode"
          value={t.dark}
          onChange={(v) => setTweak("dark", v)}
        />
        <TweakSection label="Typography" />
        <TweakRadio
          label="Font pair"
          value={t.fontPair}
          options={["syne", "editorial", "modern"]}
          onChange={(v) => setTweak("fontPair", v)}
        />
        <TweakSection label="Layout" />
        <TweakRadio
          label="Density"
          value={t.density}
          options={["compact", "regular", "comfy"]}
          onChange={(v) => setTweak("density", v)}
        />
        <TweakRadio
          label="Background"
          value={t.bg}
          options={["atmosphere", "grid", "organic", "solid"]}
          onChange={(v) => setTweak("bg", v)}
        />
      </TweaksPanel>
    </React.Fragment>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
