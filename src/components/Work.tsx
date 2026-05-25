import "./Work.css";

const projects = [
  { title: "Switchboard rebuild", tag: "Safety upgrade", tone: "a" },
  { title: "Kitchen LED fit-out", tag: "Lighting", tone: "b" },
  { title: "New build wiring", tag: "Construction", tone: "c" },
  { title: "Outdoor & garden power", tag: "Power points", tone: "d" },
  { title: "Home EV charger", tag: "Installation", tone: "e" },
  { title: "Fault find & repair", tag: "Repairs", tone: "f" },
];

export default function Work() {
  return (
    <section className="work" id="work">
      <div className="container">
        <div className="section-head">
          <span className="section-eyebrow">Recent work</span>
          <h2 className="section-title">Tidy jobs we&rsquo;re proud of</h2>
          <p className="section-lead">
            A few recent projects. Swap these tiles for real photos of your
            finished jobs.
          </p>
        </div>

        <div className="work-grid">
          {projects.map((p) => (
            <figure className={`work-tile tone-${p.tone}`} key={p.title}>
              <span className="work-tile-ph" aria-hidden="true">
                photo
              </span>
              <figcaption>
                <span className="work-tag">{p.tag}</span>
                <strong>{p.title}</strong>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
