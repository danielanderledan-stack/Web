import "./Hero.css";

const ELECTRIC_BOX =
  "https://res.cloudinary.com/dtb9zaauz/image/upload/v1779752313/Gemini_Generated_Image_h91ztph91ztph91z-fotor-bg-remover-2026052692245_1_l7ksg2.jpg";

export default function Hero() {
  return (
    <section className="hero" id="home">
      {/* Swap the background by setting --hero-image on .hero-media to a real photo url */}
      <div className="hero-media" aria-hidden="true">
        <span className="hero-media-tag">site photo placeholder</span>
      </div>

      <div className="container hero-inner">
        <div className="hero-copy">
          <span className="hero-eyebrow">Family run &middot; Fully licensed</span>
          <h1 className="hero-title">
            Dan&rsquo;s
            <br />
            Electrical
          </h1>
          <p className="hero-sub">
            Fast, quality electrical work you can rely on — and an instant quote
            before we even pick up a tool.
          </p>

          <ul className="hero-chips">
            <li>Instant quotes</li>
            <li>Licensed &amp; insured</li>
            <li>Local &amp; family run</li>
          </ul>

          <div className="hero-actions">
            <a className="btn btn-accent" href="#quote">
              Get an instant quote <span aria-hidden="true">&rarr;</span>
            </a>
            <a className="btn btn-ghost-light" href="#work">
              See our work
            </a>
          </div>
        </div>

        <div className="hero-box">
          <img
            src={ELECTRIC_BOX}
            alt="Neatly wired electrical switchboard installed by Dan's Electrical"
            loading="eager"
            width="640"
            height="820"
          />
        </div>
      </div>
    </section>
  );
}
