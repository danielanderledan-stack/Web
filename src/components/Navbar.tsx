import { useEffect, useState } from "react";
import "./Navbar.css";

const links = [
  { label: "Home", href: "#home", home: true },
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="nav-wrap">
      <nav className={`nav ${scrolled ? "is-scrolled" : ""}`} aria-label="Main">
        <a className="nav-brand" href="#home" onClick={() => setOpen(false)}>
          <span className="nav-brand-mark" aria-hidden="true">
            <BoltIcon />
          </span>
          <span className="nav-brand-text">Dan&rsquo;s Electrical</span>
        </a>

        <ul className={`nav-links ${open ? "is-open" : ""}`}>
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setOpen(false)}>
                {l.home && <HomeIcon />}
                {l.label}
              </a>
            </li>
          ))}
          <li className="nav-cta-mobile">
            <a className="btn btn-primary" href="#quote" onClick={() => setOpen(false)}>
              Get a quote <span aria-hidden="true">&rarr;</span>
            </a>
          </li>
        </ul>

        <a className="btn btn-primary nav-cta" href="#quote">
          Get a quote <span aria-hidden="true">&rarr;</span>
        </a>

        <button
          className={`nav-burger ${open ? "is-open" : ""}`}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </nav>
    </header>
  );
}

function HomeIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 11.5 12 4l8 7.5M6 10v9h4v-5h4v5h4v-9"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function BoltIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z"
        fill="currentColor"
      />
    </svg>
  );
}
