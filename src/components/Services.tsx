import "./Services.css";

const services = [
  {
    title: "Switchboard upgrades",
    text: "Tripping fuses or an ageing board? Safe, compliant upgrades that keep up with a modern home.",
    icon: "board",
  },
  {
    title: "Lighting & downlights",
    text: "LED upgrades, feature lighting and dimmers — brighter rooms, lower bills.",
    icon: "light",
  },
  {
    title: "Power points & wiring",
    text: "New outlets, USB points and rewiring done neatly and to code.",
    icon: "plug",
  },
  {
    title: "Safety inspections",
    text: "Thorough checks, smoke alarms and safety switches to protect your family.",
    icon: "shield",
  },
  {
    title: "Renovations & new builds",
    text: "Full electrical fit-outs planned and wired alongside your project timeline.",
    icon: "home",
  },
  {
    title: "Fault finding",
    text: "Something not working right? We track down the cause fast and fix it properly.",
    icon: "bolt",
  },
];

export default function Services() {
  return (
    <section className="services" id="services">
      <div className="container">
        <div className="section-head">
          <span className="section-eyebrow">What we do</span>
          <h2 className="section-title">Quality electrical work, done right</h2>
          <p className="section-lead">
            From a single power point to a full rewire — same friendly,
            tidy, by-the-book service every time.
          </p>
        </div>

        <div className="services-grid">
          {services.map((s) => (
            <article className="service-card" key={s.title}>
              <span className="service-icon">
                <Icon name={s.icon} />
              </span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Icon({ name }: { name: string }) {
  const common = {
    width: 22,
    height: 22,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  switch (name) {
    case "board":
      return (
        <svg {...common}>
          <rect x="4" y="3" width="16" height="18" rx="2" />
          <path d="M9 7v4M15 7v4M9 15h6" />
        </svg>
      );
    case "light":
      return (
        <svg {...common}>
          <path d="M9 18h6M10 21h4M12 3a6 6 0 0 1 4 10.5c-.6.5-1 1.2-1 2H9c0-.8-.4-1.5-1-2A6 6 0 0 1 12 3Z" />
        </svg>
      );
    case "plug":
      return (
        <svg {...common}>
          <path d="M9 2v6M15 2v6M6 8h12v3a6 6 0 0 1-12 0V8ZM12 17v5" />
        </svg>
      );
    case "shield":
      return (
        <svg {...common}>
          <path d="M12 3 5 6v5c0 4.5 3 7.7 7 9 4-1.3 7-4.5 7-9V6l-7-3Z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
    case "home":
      return (
        <svg {...common}>
          <path d="M4 11.5 12 4l8 7.5M6 10v9h12v-9" />
        </svg>
      );
    default:
      return (
        <svg {...common} fill="currentColor" stroke="none">
          <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z" />
        </svg>
      );
  }
}
