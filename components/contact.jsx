// contact.jsx + footer.

const Contact = ({ data, t }) => {
  const ref = useReveal();
  const [form, setForm] = React.useState({ name: "", email: "", message: "" });
  const [sent, setSent] = React.useState(false);
  const onSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Hello from ${form.name || "your portfolio"}`);
    const body = encodeURIComponent(`${form.message}\n\n—\nFrom: ${form.name}\nReply to: ${form.email}`);
    window.location.href = `mailto:${data.identity.email}?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" className="reveal" ref={ref}>
      <div className="container">
        <div className="contact-box">
          <div className="section-label" style={{ justifyContent: "center", display: "inline-flex" }}>
            {t.contact.label}
          </div>
          <h2 className="contact-title" dangerouslySetInnerHTML={{ __html: t.contact.title }} />
          <p className="contact-sub">{t.contact.sub}</p>

          <div className="contact-links">
            <a href={`mailto:${data.identity.email}`} className="contact-link email">
              <Icon name="mail" size={14} />
              {data.identity.email}
            </a>
            <a href={data.identity.linkedin} target="_blank" rel="noopener noreferrer" className="contact-link">
              <Icon name="linkedin" size={14} />
              LinkedIn
              <Icon name="arrow-up-right" size={12} />
            </a>
            <a href={`tel:${data.identity.phone.replace(/\s/g, "")}`} className="contact-link">
              <Icon name="phone" size={14} />
              {data.identity.phone}
            </a>
          </div>

          <form className="contact-form" onSubmit={onSubmit}>
            <div className="field">
              <label htmlFor="cf-name">{t.contact.name}</label>
              <input id="cf-name" type="text" required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </div>
            <div className="field">
              <label htmlFor="cf-email">{t.contact.email}</label>
              <input id="cf-email" type="email" required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </div>
            <div className="field wide">
              <label htmlFor="cf-msg">{t.contact.message}</label>
              <textarea id="cf-msg" required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}></textarea>
            </div>
            {sent ? (
              <div className="contact-sent">
                <Icon name="check" size={14} />
                {t.contact.sent}
              </div>
            ) : (
              <button type="submit" className="btn btn-primary contact-submit">
                <Icon name="send" size={13} />
                {t.contact.submit}
              </button>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

const Footer = ({ data, t }) => (
  <footer className="footer">
    <div className="container footer-row">
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <span className="nav-brand-dot"></span>
        <span>© {t.footer.year} · {t.footer.built}</span>
      </div>
      <div>{t.footer.tagline}</div>
      <div className="footer-socials">
        <a href={`mailto:${data.identity.email}`} aria-label="Email"><Icon name="mail" size={15} /></a>
        <a href={data.identity.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Icon name="linkedin" size={15} /></a>
        <a href={data.identity.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Icon name="github" size={15} /></a>
      </div>
    </div>
  </footer>
);

window.Contact = Contact;
window.Footer = Footer;
