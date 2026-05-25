import "./PhoneBar.css";

const PHONE_DISPLAY = "0400 000 000";
const PHONE_DIAL = "0400000000";

export default function PhoneBar() {
  return (
    <section className="phonebar">
      <div className="container phonebar-inner">
        <div className="phonebar-left">
          <span className="phonebar-label">
            <PulseDot /> Available now &middot; call an electrician
          </span>
          <a className="phonebar-number" href={`tel:${PHONE_DIAL}`}>
            {PHONE_DISPLAY}
          </a>
        </div>

        <a className="btn phonebar-call" href={`tel:${PHONE_DIAL}`}>
          <PhoneIcon /> Call now
        </a>
      </div>
    </section>
  );
}

function PhoneIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M6.5 3h3l1.5 4-2 1.5a12 12 0 0 0 5 5L15.5 11l4 1.5v3a2 2 0 0 1-2.2 2A16 16 0 0 1 4.5 5.2 2 2 0 0 1 6.5 3Z"
        fill="currentColor"
      />
    </svg>
  );
}

function PulseDot() {
  return <span className="pulse-dot" aria-hidden="true" />;
}
