import "./Home.css";
import { useEffect, useState } from "react";

const EMAIL = "hello@silkenreason.com";
const AK = "https://akiln.silkenreason.com";
const LINKEDIN = "https://www.linkedin.com/company/145546297/";

const Arrow = () => <svg width="19" height="19" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.35" aria-hidden="true"><path d="M3 17 17 3M4 3H17V16"/></svg>;

export const USES: [string, string][] = [
  ["Training data", "Examples a model learns a capability from."],
  ["Evaluation data", "Held-out cases that test whether a model or system actually works."],
  ["Operational data", "Records of real operations, behaviour and environments."],
  ["Reference data", "Specialist knowledge, parameters and reference information."],
  ["Experimental data", "Interventions, measurements and the outcomes that followed."],
];

const CAPABILITIES: [string, string][] = [
  ["Specialized data acquisition", "Sourcing existing data against defined technical requirements."],
  ["Custom collection", "Designing collection protocols around specific research and operational needs."],
  ["Context and metadata", "Connecting observations, actions, conditions and outcomes."],
  ["Quality validation", "Checking completeness, consistency and technical suitability before delivery."],
  ["Provenance and licensing", "Documenting where data came from, the permissions behind it and its permitted uses."],
  ["Secure delivery", "Controlled access and delivery for commercial and research use."],
];

const STEPS: [string, string][] = [
  ["Requirements", "You describe the data, its intended use and the technical specification it must meet."],
  ["Technical assessment", "We identify relevant data sources and provide representative samples or technical documentation for qualified requirements."],
  ["Agreement", "Scope, volume, acceptance criteria, licence terms and delivery schedule are agreed in writing."],
  ["Delivery", "Data is validated against the agreed criteria and delivered through controlled access."],
];

const EVIDENCE = [
  "Sensor configuration and recording conditions",
  "Timestamp alignment and completeness",
  "Task, action and outcome metadata",
  "Hardware and environment specifications",
  "Known limitations and quality findings",
  "Data provenance and licensing scope",
];

const FIELDS = [
  { id: "org", label: "Organisation", type: "input", ph: "Company or lab" },
  { id: "requirements", label: "Data requirements", type: "area", ph: "What data do you need? Modalities, tasks, environments, hardware." },
  { id: "use", label: "Intended use", type: "select", options: USES.map(u => u[0]) },
  { id: "specs", label: "Technical specifications", type: "area", ph: "Formats, sensors, sampling rates, annotation, quality thresholds." },
  { id: "volume", label: "Required volume", type: "input", ph: "e.g. hours, episodes or records" },
  { id: "timeline", label: "Delivery timeline", type: "input", ph: "e.g. first batch in 4 weeks" },
  { id: "licensing", label: "Licensing requirements", type: "input", ph: "e.g. commercial training rights, exclusivity" },
] as const;

const css = `
.sr-data .sr-w{max-width:1320px;margin-inline:auto;padding-inline:56px;box-sizing:border-box}
@media(max-width:850px){.sr-data .sr-w{padding-inline:6vw}}
.sr-data .sr-intro{min-height:min(620px,calc(100svh - 160px))}
.sr-data .sr-intro h1{max-width:13ch}
.sr-data .sr-intro p{max-width:46ch}
.sr-data section{padding-block:clamp(62px,8vw,120px)}
.sr-data .sr-caps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:40px 4vw;margin-top:48px}
.sr-data .sr-caps div{border-top:1px solid #bab19c;padding-top:20px}
.sr-data h2{font:300 clamp(34px,4.2vw,60px)/1.1 var(--display);letter-spacing:-.04em;margin:24px 0 0;max-width:22ch}
.sr-data h3{font:400 clamp(21px,1.8vw,27px)/1.2 var(--display);letter-spacing:-.03em;margin:0}
.sr-data .sr-caps p,.sr-data .sr-row p,.sr-data .sr-step p{margin:12px 0 0;color:#465b50;line-height:1.55;font-size:17px}
.sr-data .sr-uses{background:#eae4d6}
.sr-data .sr-row{display:grid;grid-template-columns:minmax(0,280px) minmax(0,1fr);gap:24px;padding:22px 0;border-top:1px solid #c9c1b0}
.sr-data .sr-row:last-child{border-bottom:1px solid #c9c1b0}
.sr-data .sr-row p{margin:0}
.sr-data .sr-list{margin-top:44px}
.sr-data .sr-steps{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:3vw;margin-top:48px}
.sr-data .sr-step span{font:400 13px var(--type);color:#86611f}
.sr-data .sr-step h3{margin-top:10px}
.sr-data .sr-note{font-size:15px;color:#5e6e66;margin-top:36px;max-width:70ch;line-height:1.6}
.sr-data .sr-why{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:6vw;align-items:start}
.sr-data .sr-why p{font-size:18px;line-height:1.6;color:#465b50;margin:20px 0 0;max-width:52ch}
.sr-data .sr-why a{display:inline-flex;gap:10px;align-items:center;margin-top:28px;border-bottom:1px solid #98855f;padding-bottom:5px}
.sr-data .sr-evidence{background:#eae4d6}
.sr-data .sr-ev{list-style:none;margin:22px 0 0;padding:0}
.sr-data .sr-ev li{padding:14px 0;border-top:1px solid #c9c1b0;font:400 clamp(19px,1.6vw,23px)/1.3 var(--display);letter-spacing:-.02em;color:#13261e}
.sr-data .sr-ev li:last-child{border-bottom:1px solid #c9c1b0}
.sr-data #request{background:#0a2a21;color:#f4f0e6}
.sr-data #request h2{color:#f4f0e6}
.sr-data form{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:22px 28px;margin-top:48px}
.sr-data label{display:block;font:400 13px var(--type);color:#9fb5aa;margin-bottom:8px}
.sr-data .full{grid-column:1/-1}
.sr-data input,.sr-data textarea,.sr-data select{width:100%;box-sizing:border-box;background:transparent;color:#f4f0e6;border:1px solid #3a6355;padding:13px 14px;font:400 16px Inter,Arial,sans-serif;border-radius:0}
.sr-data select option{color:#13261e}
.sr-data textarea{min-height:110px;resize:vertical}
.sr-data input:focus-visible,.sr-data textarea:focus-visible,.sr-data select:focus-visible,.sr-data button:focus-visible{outline:2px solid #e2b867;outline-offset:2px}
.sr-data button.sr-gold{border:0;cursor:pointer;margin-top:0}
.sr-data .sr-after{font-size:16px;line-height:1.6;color:#b9c9c1;margin:0;align-self:center}
.sr-data .sr-after a{color:#e2b867}
.sr-data footer{display:flex;flex-wrap:wrap;justify-content:space-between;gap:16px;margin-top:96px;padding-top:24px;border-top:1px solid #23463b;font-size:14px;color:#7e988c}
.sr-data footer a{color:#7e988c}
@media(max-width:850px){.sr-data .sr-caps{grid-template-columns:repeat(2,minmax(0,1fr))}.sr-data .sr-steps{grid-template-columns:repeat(2,minmax(0,1fr))}.sr-data .sr-why{grid-template-columns:1fr}}
@media(max-width:650px){.sr-data .sr-caps,.sr-data .sr-steps,.sr-data form{grid-template-columns:1fr}.sr-data .sr-row{grid-template-columns:1fr;gap:6px}}
`;

const Data = () => {
  const [sent, setSent] = useState(false);
  useEffect(() => { document.title = "Data Partnerships | Silken Reason"; }, []);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = FIELDS.map(x => `${x.label}:\n${(f.get(x.id) as string || "").trim() || "-"}`).join("\n\n");
    const org = (f.get("org") as string || "").trim();
    const subject = `Data requirements${org ? " - " + org : ""}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <div className="sr-home sr-data" style={{ fontFamily: "Inter, Arial, sans-serif", color: "#13261E", background: "#F4F0E6", minHeight: "100vh" }}>
      <style>{css}</style>
      <header className="sr-mast">
        <div className="sr-w">
          <div className="sr-top">
            <a className="sr-logo" href="/"><img src="/brand/mark-ivory.png" alt="" width="34" height="34"/>Silken Reason</a>
            <nav aria-label="Main"><a href={AK}>Akiln <Arrow/></a><a href="/veyra">Veyra</a><a href="/data" aria-current="page">Data</a><a href="/research">Research</a><a href="/about">About</a><a href="#request">Contact</a></nav>
          </div>
          <div className="sr-intro" style={{ display: "block" }}>
            <div className="sr-copy">
              <div className="sr-caption">Data partnerships</div>
              <h1>Specialized data.<br/><em>Real-world context.</em></h1>
              <p>Data acquisition, validation and licensing for research, training, evaluation and deployment.</p>
              <a className="sr-gold" href="#request">Discuss your data requirements <Arrow/></a>
            </div>
          </div>
        </div>
      </header>

      <section className="sr-w" aria-labelledby="caps">
        <div className="sr-caption">What we do</div>
        <h2 id="caps">From finding the right data to delivering it with the rights attached.</h2>
        <div className="sr-caps">
          {CAPABILITIES.map(([h, p]) => <div key={h}><h3>{h}</h3><p>{p}</p></div>)}
        </div>
      </section>

      <section className="sr-uses" aria-labelledby="uses">
        <div className="sr-w">
          <div className="sr-caption">What the data is for</div>
          <h2 id="uses">Organised by how you will use it.</h2>
          <div className="sr-list">
            {USES.map(([h, p]) => <div className="sr-row" key={h}><h3>{h}</h3><p>{p}</p></div>)}
          </div>
        </div>
      </section>

      <section className="sr-w" aria-labelledby="how">
        <div className="sr-caption">How we work</div>
        <h2 id="how">Requirements first. Evidence before commitment.</h2>
        <div className="sr-steps">
          {STEPS.map(([h, p], i) => <div className="sr-step" key={h}><span>{String(i + 1).padStart(2, "0")}</span><h3>{h}</h3><p>{p}</p></div>)}
        </div>
        <p className="sr-note">Data provenance, permitted uses, privacy requirements and any necessary de-identification are established for each engagement before delivery.</p>
      </section>

      <section className="sr-evidence" aria-labelledby="evidence">
        <div className="sr-w sr-why">
          <div>
            <div className="sr-caption">Technical evidence</div>
            <h2 id="evidence">Data quality, made inspectable.</h2>
          </div>
          <div>
            <p>Depending on the dataset, technical documentation may include:</p>
            <ul className="sr-ev">{EVIDENCE.map(e => <li key={e}>{e}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="sr-w sr-why" style={{ borderTop: "1px solid #c9c1b0" }} aria-labelledby="why">
        <div>
          <div className="sr-caption">Why Silken Reason</div>
          <h2 id="why">We understand the systems behind the data.</h2>
        </div>
        <div>
          <p>Our background is in industrial machines, connected systems and the investigation of real engineering failures. We know what a useful record of a physical system has to contain: the conditions, what was done, and what actually happened.</p>
          <p>That shapes how we specify, check and document every dataset. Our research lab, Akiln, studies how AI learns from real-world experiments and how to verify their outcomes.</p>
          <a href={AK}>Visit Akiln Research Lab <Arrow/></a>
        </div>
      </section>

      <section id="request" aria-labelledby="req">
        <div className="sr-w">
          <div className="sr-caption" style={{ color: "#e5c486" }}>Discuss your data requirements</div>
          <h2 id="req">Tell us what you need. We will assess your requirements and respond with feasibility, available data sources and proposed next steps.</h2>
          <form onSubmit={submit}>
            {FIELDS.map(x => (
              <div key={x.id} className={x.type === "area" ? "full" : undefined}>
                <label htmlFor={x.id}>{x.label}</label>
                {x.type === "area" ? <textarea id={x.id} name={x.id} placeholder={x.ph} required={x.id === "requirements"} />
                  : x.type === "select" ? <select id={x.id} name={x.id} defaultValue="">{[<option key="" value="">Select</option>, ...x.options.map(o => <option key={o}>{o}</option>)]}</select>
                  : <input id={x.id} name={x.id} placeholder={x.ph} />}
              </div>
            ))}
            <button type="submit" className="sr-gold">Prepare email <Arrow/></button>
            <p className="sr-after" aria-live="polite">
              {sent ? <>Your email app should open with the request filled in. If it doesn't, write to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</>
                : <>This opens an email draft for you to review. You can also write to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</>}
            </p>
          </form>
          <footer>
            <span>© 2026 Silken Reason · Intelligence, technology and experience</span>
            <span style={{ display: "flex", gap: 24 }}><a href="/">Home</a><a href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn</a><a href="/research">Research archive</a></span>
          </footer>
        </div>
      </section>
    </div>
  );
};

export default Data;
