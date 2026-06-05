// hooks.jsx — small custom hooks used across components.

const { useState, useEffect, useRef, useCallback } = React;

// Track which section is in view for nav highlighting
function useScrollSpy(ids, offset = 120) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY + offset;
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= y) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [ids.join(","), offset]);
  return active;
}

// Reveal an element when it enters the viewport (adds .in to its className)
function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          node.classList.add("in");
          io.unobserve(node);
        }
      },
      { rootMargin: "-50px 0px -10% 0px", threshold: 0.05 }
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);
  return ref;
}

// Type out a sequence of words, deleting between them.
function useTypewriter(words, opts = {}) {
  const { typeMs = 70, deleteMs = 35, pauseMs = 1400 } = opts;
  const [text, setText] = useState("");
  const [idx, setIdx] = useState(0);
  const [phase, setPhase] = useState("typing"); // typing | hold | deleting
  useEffect(() => {
    const target = words[idx % words.length];
    let timer;
    if (phase === "typing") {
      if (text.length < target.length) {
        timer = setTimeout(() => setText(target.slice(0, text.length + 1)), typeMs);
      } else {
        timer = setTimeout(() => setPhase("deleting"), pauseMs);
      }
    } else if (phase === "deleting") {
      if (text.length > 0) {
        timer = setTimeout(() => setText(target.slice(0, text.length - 1)), deleteMs);
      } else {
        setIdx((i) => i + 1);
        setPhase("typing");
      }
    }
    return () => clearTimeout(timer);
  }, [text, phase, idx, words, typeMs, deleteMs, pauseMs]);
  return text;
}

// Scroll-progress 0..1
function useScrollProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const total = h.scrollHeight - h.clientHeight;
      setP(total > 0 ? window.scrollY / total : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return p;
}

window.useScrollSpy = useScrollSpy;
window.useReveal = useReveal;
window.useTypewriter = useTypewriter;
window.useScrollProgress = useScrollProgress;
