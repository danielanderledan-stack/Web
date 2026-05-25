import { useEffect, useState } from "react";
import "./QuoteForm.css";

type Urgency = "today" | "3days" | "1week" | "2weeks" | "whenever";

type QuoteData = {
  name: string;
  email: string;
  phone: string;
  urgency: Urgency;
  request: string;
  budget: string;
  priority: number; // 0 = price, 100 = quality
  images: File[];
};

const URGENCY_OPTIONS: { value: Urgency; label: string }[] = [
  { value: "today", label: "Today — it's urgent" },
  { value: "3days", label: "Within 3 days" },
  { value: "1week", label: "Within a week" },
  { value: "2weeks", label: "Within 2 weeks" },
  { value: "whenever", label: "Whenever suits — no rush" },
];

const initial: QuoteData = {
  name: "",
  email: "",
  phone: "",
  urgency: "3days",
  request: "",
  budget: "",
  priority: 60,
  images: [],
};

const TOTAL_STEPS = 3;

export default function QuoteForm() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<QuoteData>(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [previews, setPreviews] = useState<string[]>([]);

  useEffect(() => {
    const urls = data.images.map((f) => URL.createObjectURL(f));
    setPreviews(urls);
    return () => urls.forEach((u) => URL.revokeObjectURL(u));
  }, [data.images]);

  const set = <K extends keyof QuoteData>(key: K, value: QuoteData[K]) => {
    setData((d) => ({ ...d, [key]: value }));
    setErrors((e) => ({ ...e, [key]: "" }));
  };

  const validateStep1 = () => {
    const e: Record<string, string> = {};
    if (!data.name.trim()) e.name = "Please tell us your name.";
    if (!data.email.trim()) e.email = "We need an email to send your quote.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim()))
      e.email = "That email doesn't look right.";
    if (!data.phone.trim()) e.phone = "A phone number helps us confirm fast.";
    else if (data.phone.replace(/\D/g, "").length < 8)
      e.phone = "Please enter a valid phone number.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => {
    if (step === 1 && !validateStep1()) return;
    setStep((s) => Math.min(s + 1, TOTAL_STEPS));
  };

  const back = () => setStep((s) => Math.max(s - 1, 1));

  const addImages = (files: FileList | null) => {
    if (!files) return;
    const incoming = Array.from(files).filter((f) =>
      f.type.startsWith("image/")
    );
    set("images", [...data.images, ...incoming].slice(0, 8));
  };

  const removeImage = (idx: number) => {
    set(
      "images",
      data.images.filter((_, i) => i !== idx)
    );
  };

  const handleSubmit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validateStep1()) {
      setStep(1);
      return;
    }
    // Frontend only for now. This payload is ready to POST to the backend:
    // const body = new FormData(); append fields + each image, then fetch('/api/quote', { method:'POST', body }).
    console.log("Quote submission payload", {
      ...data,
      images: data.images.map((f) => ({ name: f.name, size: f.size })),
    });
    setSubmitted(true);
  };

  const priorityLabel =
    data.priority <= 33
      ? "Leaning towards best price"
      : data.priority >= 67
      ? "Leaning towards top quality"
      : "A balance of price & quality";

  return (
    <section className="quote" id="quote">
      <div className="container quote-inner">
        <aside className="quote-aside">
          <span className="quote-eyebrow">Instant quote</span>
          <h2 className="quote-aside-title">
            Get a price in minutes, not days.
          </h2>
          <p className="quote-aside-text">
            Tell us about the job and we&rsquo;ll come back with a clear,
            no-obligation quote. The more detail you give us, the more accurate
            your price.
          </p>

          <ol className="quote-steps-list">
            <li>
              <span>1</span> Your details
            </li>
            <li>
              <span>2</span> The job + photos
            </li>
            <li>
              <span>3</span> Budget &amp; priorities
            </li>
          </ol>

          <div className="quote-aside-trust">
            <TrustItem text="Licensed & insured" />
            <TrustItem text="No-obligation pricing" />
            <TrustItem text="Family run, local team" />
          </div>
        </aside>

        <div className="quote-card">
          {submitted ? (
            <SuccessPanel
              name={data.name}
              onReset={() => {
                setData(initial);
                setStep(1);
                setSubmitted(false);
              }}
            />
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div className="quote-progress">
                <div className="quote-progress-head">
                  <span>
                    Step {step} of {TOTAL_STEPS}
                  </span>
                  <span>{Math.round((step / TOTAL_STEPS) * 100)}%</span>
                </div>
                <div className="quote-progress-track">
                  <div
                    className="quote-progress-bar"
                    style={{ width: `${(step / TOTAL_STEPS) * 100}%` }}
                  />
                </div>
              </div>

              {step === 1 && (
                <div className="quote-step">
                  <h3 className="quote-step-title">Let&rsquo;s start with you</h3>
                  <p className="quote-step-hint">
                    So we know who we&rsquo;re quoting and how to reach you.
                  </p>

                  <Field label="Full name" required error={errors.name}>
                    <input
                      type="text"
                      autoComplete="name"
                      placeholder="e.g. Sarah Thompson"
                      value={data.name}
                      onChange={(e) => set("name", e.target.value)}
                    />
                  </Field>

                  <Field label="Email" required error={errors.email}>
                    <input
                      type="email"
                      autoComplete="email"
                      placeholder="you@email.com"
                      value={data.email}
                      onChange={(e) => set("email", e.target.value)}
                    />
                  </Field>

                  <Field label="Phone" required error={errors.phone}>
                    <input
                      type="tel"
                      autoComplete="tel"
                      placeholder="0400 000 000"
                      value={data.phone}
                      onChange={(e) => set("phone", e.target.value)}
                    />
                  </Field>
                </div>
              )}

              {step === 2 && (
                <div className="quote-step">
                  <h3 className="quote-step-title">Tell us about the job</h3>
                  <p className="quote-step-hint">
                    The clearer the picture, the sharper the quote.
                  </p>

                  <Field label="How urgent is it?">
                    <select
                      value={data.urgency}
                      onChange={(e) => set("urgency", e.target.value as Urgency)}
                    >
                      {URGENCY_OPTIONS.map((o) => (
                        <option key={o.value} value={o.value}>
                          {o.label}
                        </option>
                      ))}
                    </select>
                  </Field>

                  <Field
                    label="What do you need done?"
                    hint="Please describe it in as much detail as you can — location in the property, what's happening, any fittings or brands involved. Detail = a faster, more accurate quote."
                  >
                    <textarea
                      rows={5}
                      placeholder="e.g. Switchboard keeps tripping when the oven and kettle are on together. Older fuse box, single-storey home, lights flicker in the kitchen too..."
                      value={data.request}
                      onChange={(e) => set("request", e.target.value)}
                    />
                  </Field>

                  <ImageUpload
                    previews={previews}
                    files={data.images}
                    onAdd={addImages}
                    onRemove={removeImage}
                  />
                </div>
              )}

              {step === 3 && (
                <div className="quote-step">
                  <h3 className="quote-step-title">Budget &amp; priorities</h3>
                  <p className="quote-step-hint">
                    Optional, but it helps us tailor the right solution for you.
                  </p>

                  <Field
                    label="Roughly, how much would you like to spend?"
                    hint="A ballpark is fine — it just helps us suggest the best option."
                  >
                    <div className="quote-budget">
                      <span aria-hidden="true">$</span>
                      <input
                        type="text"
                        inputMode="numeric"
                        placeholder="e.g. 300 – 600"
                        value={data.budget}
                        onChange={(e) => set("budget", e.target.value)}
                      />
                    </div>
                  </Field>

                  <Field label="What matters most to you?">
                    <div className="quote-slider">
                      <input
                        type="range"
                        min={0}
                        max={100}
                        step={1}
                        value={data.priority}
                        onChange={(e) =>
                          set("priority", Number(e.target.value))
                        }
                        aria-label="Price versus quality preference"
                      />
                      <div className="quote-slider-ends">
                        <span>Best price</span>
                        <span>Top quality</span>
                      </div>
                      <p className="quote-slider-readout">{priorityLabel}</p>
                    </div>
                  </Field>
                </div>
              )}

              <div className="quote-nav">
                {step > 1 ? (
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={back}
                  >
                    <span aria-hidden="true">&larr;</span> Back
                  </button>
                ) : (
                  <span />
                )}

                {step < TOTAL_STEPS ? (
                  <button
                    type="button"
                    className="btn btn-accent"
                    onClick={next}
                  >
                    Next <span aria-hidden="true">&rarr;</span>
                  </button>
                ) : (
                  <button type="submit" className="btn btn-accent">
                    Get my instant quote
                  </button>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  required,
  hint,
  error,
  children,
}: {
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className={`field ${error ? "has-error" : ""}`}>
      <span className="field-label">
        {label}
        {required && <span className="field-req"> *</span>}
      </span>
      {children}
      {hint && !error && <span className="field-hint">{hint}</span>}
      {error && <span className="field-error">{error}</span>}
    </label>
  );
}

function ImageUpload({
  previews,
  files,
  onAdd,
  onRemove,
}: {
  previews: string[];
  files: File[];
  onAdd: (files: FileList | null) => void;
  onRemove: (idx: number) => void;
}) {
  return (
    <div className="field">
      <span className="field-label">Add photos</span>
      <span className="field-hint">
        A few photos of the problem or area help us quote accurately (up to 8).
      </span>

      <label className="uploader">
        <input
          type="file"
          accept="image/*"
          multiple
          onChange={(e) => {
            onAdd(e.target.files);
            e.target.value = "";
          }}
        />
        <UploadIcon />
        <span className="uploader-text">
          <strong>Tap to upload</strong> or drag images here
        </span>
      </label>

      {files.length > 0 && (
        <ul className="upload-grid">
          {previews.map((src, i) => (
            <li key={src}>
              <img src={src} alt={files[i]?.name ?? "Upload preview"} />
              <button
                type="button"
                aria-label={`Remove ${files[i]?.name ?? "image"}`}
                onClick={() => onRemove(i)}
              >
                &times;
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function SuccessPanel({
  name,
  onReset,
}: {
  name: string;
  onReset: () => void;
}) {
  return (
    <div className="quote-success">
      <div className="quote-success-mark">
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none">
          <path
            d="m5 12.5 4.5 4.5L19 7"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <h3>Thanks{name ? `, ${name.split(" ")[0]}` : ""}!</h3>
      <p>
        Your request is in. We&rsquo;ll review the details and get back to you
        shortly with your quote. Need it sooner? Give us a call anytime.
      </p>
      <div className="quote-success-actions">
        <a className="btn btn-primary" href="tel:0400000000">
          Call us now
        </a>
        <button className="btn btn-ghost" onClick={onReset}>
          Send another request
        </button>
      </div>
    </div>
  );
}

function TrustItem({ text }: { text: string }) {
  return (
    <span className="trust-item">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
        <path
          d="m5 12.5 4.5 4.5L19 7"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {text}
    </span>
  );
}

function UploadIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 16V5m0 0L8 9m4-4 4 4M5 17v2a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-2"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
