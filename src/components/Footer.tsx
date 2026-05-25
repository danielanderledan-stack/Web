import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="container footer-inner">
        <div className="footer-cta">
          <h2>Ready for a quote?</h2>
          <p>
            Tell us about the job and we&rsquo;ll get straight back to you.
            Friendly advice, no pressure.
          </p>
          <div className="footer-cta-actions">
            <a className="btn btn-accent" href="#quote">
              Get an instant quote <span aria-hidden="true">&rarr;</span>
            </a>
            <a className="btn btn-ghost footer-ghost" href="tel:0400000000">
              Call 0400 000 000
            </a>
          </div>
        </div>

        <div className="footer-details">
          <div className="footer-col">
            <span className="footer-label">Phone</span>
            <a href="tel:0400000000">0400 000 000</a>
          </div>
          <div className="footer-col">
            <span className="footer-label">Email</span>
            <a href="mailto:hello@danselectrical.com.au">
              hello@danselectrical.com.au
            </a>
          </div>
          <div className="footer-col">
            <span className="footer-label">Hours</span>
            <p>Mon–Sat, 7am–6pm</p>
            <p>Emergency callouts available</p>
          </div>
          <div className="footer-col">
            <span className="footer-label">Service area</span>
            <p>Your city &amp; surrounding suburbs</p>
            <p>Licence #00000000</p>
          </div>
        </div>
      </div>

      <div className="container footer-bottom">
        <span className="footer-brand">
          <span className="footer-brand-mark" aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z" />
            </svg>
          </span>
          Dan&rsquo;s Electrical
        </span>
        <span className="footer-copy">
          &copy; {new Date().getFullYear()} Dan&rsquo;s Electrical. Family run &amp; fully
          licensed.
        </span>
      </div>
    </footer>
  );
}
