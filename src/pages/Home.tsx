import { useEffect, useState } from "react";

const C = {
  night: "#0A2A21",
  line: "#23463B",
  paper: "#F4F0E6",
  sand: "#EAE4D6",
  rule: "#C9C1B0",
  ink: "#13261E",
  body: "#4A5C53",
  muted: "#5E6E66",
  brass: "#E2B867",
  brassDeep: "#86611F",
  mist: "#B9C9C1",
  fog: "#9FB5AA",
  sage: "#7E988C",
};

const serif = "'IBM Plex Serif', Georgia, serif";
const mono = "'IBM Plex Mono', ui-monospace, monospace";

const css = `
.sr-home a:hover{opacity:.8}
.sr-w{max-width:1320px;margin:0 auto;padding:0 56px;box-sizing:border-box}
.sr-trace{stroke-dasharray:1600;stroke-dashoffset:1600;animation:sr-draw 3.2s ease-out .3s forwards}
@keyframes sr-draw{to{stroke-dashoffset:0}}
.sr-pin{opacity:0;animation:sr-fade .6s ease-out 2.6s forwards}
@keyframes sr-fade{to{opacity:1}}
.sr-flow{stroke-dasharray:6 7;animation:sr-flow 1.4s linear infinite}
.sr-flowin{stroke-dasharray:6 7;opacity:0;animation:sr-fade .8s ease-out .3s forwards,sr-flow 1.4s linear infinite}
@keyframes sr-flow{to{stroke-dashoffset:-26}}
.sr-scan{opacity:0;animation:sr-scan 11s linear 3.6s infinite}
@keyframes sr-scan{0%{transform:translateX(0);opacity:0}4%{opacity:1}96%{opacity:1}100%{transform:translateX(1440px);opacity:0}}
.sr-pulse{transform-box:fill-box;transform-origin:center;opacity:0;animation:sr-pulse 2.4s ease-out 2.8s infinite}
@keyframes sr-pulse{0%{transform:scale(1);opacity:.8}100%{transform:scale(5);opacity:0}}
.sr-spin{animation:sr-spin 60s linear infinite}
@keyframes sr-spin{to{transform:rotate(360deg)}}
.sr-marq{display:flex;gap:56px;width:max-content;animation:sr-marq 48s linear infinite}
@keyframes sr-marq{to{transform:translateX(-50%)}}
.sr-travel{position:absolute;left:-4px;top:0;width:7px;height:60px;border-radius:4px;background:linear-gradient(rgba(226,184,103,0),#E2B867);animation:sr-travel 6s ease-in-out infinite}
@keyframes sr-travel{from{top:0}to{top:calc(100% - 60px)}}
.sr-blink{animation:sr-blink 1.1s steps(1) infinite}
@keyframes sr-blink{50%{opacity:0}}
.sr-act{font:400 15px Inter,Arial,sans-serif;text-align:left;cursor:pointer;padding:12px 14px;min-height:44px;border-radius:0}
.sr-act:focus-visible,.sr-home a:focus-visible{outline:2px solid #E2B867;outline-offset:3px}
@media (prefers-reduced-motion:reduce){
.sr-trace{animation:none;stroke-dashoffset:0}.sr-pin,.sr-flowin{animation:none;opacity:1}
.sr-flow,.sr-spin,.sr-marq,.sr-blink,.sr-pulse{animation:none}.sr-travel,.sr-scan{display:none}}
@media (max-width:760px){.sr-w{padding:0 20px}.sr-big{font-size:52px!important}.sr-mid{font-size:28px!important}.sr-giant{font-size:56px!important}.sr-hero-svg{height:260px!important}}
`;

type StepKey = "tel" | "exp" | "hyp" | "rec";
const STEPS: { k: StepKey; label: string; log: string }[] = [
  { k: "tel", label: "Inspect telemetry", log: "Telemetry: reported charge falls about 40 points while measured discharge barely moves. Evidence recorded." },
  { k: "exp", label: "Request diagnostic experiment", log: "Rest-voltage check ordered: compare open-circuit voltage with the reported charge." },
  { k: "hyp", label: "Test competing hypotheses", log: "Sensor fault ruled out. Cell imbalance weakened. Estimation drift leads." },
  { k: "rec", label: "Verify recovery conditions", log: "Recalibration restores agreement between voltage and charge. Cause verified: state-of-charge estimation drift." },
];

const pad = (n: number) => String(n).padStart(2, "0");

const Label = ({ children }: { children: React.ReactNode }) => (
  <p style={{ flex: "0 1 240px", margin: "10px 0 0", font: `400 13px/1.7 ${mono}`, color: C.brassDeep }}>{children}</p>
);

const Experience = () => {
  const [done, setDone] = useState<StepKey[]>([]);
  const [last, setLast] = useState<StepKey | null>(null);
  const [premature, setPremature] = useState(false);

  const has = (k: StepKey) => done.includes(k);
  const next = STEPS.find((s) => !has(s.k))?.k;
  const tested = has("hyp");
  const verified = has("rec") && tested;

  let reward = 0;
  if (has("tel")) reward += 1;
  if (has("exp")) reward += 1;
  if (tested) reward += has("tel") ? 1 : -1;
  if (has("rec")) reward += tested ? 2 : -2;

  const lastStep = STEPS.find((s) => s.k === last);
  const log = lastStep
    ? lastStep.log + (premature ? " Penalty: acted before the evidence supported it." : "")
    : "Choose an action. The agent is scored on how it reasons, not only on the answer.";

  const hyps = [
    { name: "State-of-charge drift", state: verified ? "verified" : tested ? "leading" : "open", hot: tested },
    { name: "Cell imbalance", state: tested ? "weakened" : "open", hot: false },
    { name: "Sensor fault", state: tested ? "ruled out" : "open", hot: false, strike: tested },
  ];

  return (
    <div style={{ border: `1px solid ${C.line}`, display: "flex", flexWrap: "wrap" }}>
      <div style={{ flex: "1.3 1 420px", minWidth: 0, padding: 28, borderRight: `1px solid ${C.line}` }}>
        <p style={{ margin: "0 0 6px", font: `400 26px ${serif}` }}>The hidden battery failure</p>
        <p style={{ margin: "0 0 18px", fontSize: 15, color: C.mist, lineHeight: 1.5 }}>
          Find the physical cause with limited evidence and experiments.
        </p>
        <svg viewBox="0 0 520 150" width="100%" height="150" role="img" aria-label="Reported charge drops sharply while measured discharge stays nearly flat" style={{ display: "block" }}>
          <line x1="0" y1="140" x2="520" y2="140" stroke={C.line} />
          <polyline points="0,24 170,28 225,30 245,98 285,104 520,110" fill="none" stroke={C.brass} strokeWidth="2.5" />
          <polyline className="sr-flow" points="0,32 520,44" fill="none" stroke={C.sage} strokeWidth="2" />
        </svg>
        <p aria-live="polite" style={{ margin: "20px 0 0", font: `400 14px/1.6 ${mono}`, color: "#D7E1DB", minHeight: 68 }}>
          {log} <span className="sr-blink" style={{ color: C.brass }}>▍</span>
        </p>
      </div>
      <div style={{ flex: "1 1 260px", minWidth: 0, padding: 28, borderRight: `1px solid ${C.line}` }}>
        <p style={{ margin: "0 0 14px", font: `400 13px ${mono}`, color: C.fog }}>Actions</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {STEPS.map((s) => {
            const isDone = has(s.k);
            const isNext = s.k === next;
            const style = isDone
              ? { background: "transparent", border: `1px solid ${C.line}`, color: "#6F8A7E" }
              : isNext
                ? { background: C.brass, border: `1px solid ${C.brass}`, color: C.night }
                : { background: "transparent", border: "1px solid #3A6355", color: C.paper };
            return (
              <button
                key={s.k}
                type="button"
                className="sr-act"
                style={style}
                onClick={() => {
                  if (isDone) return;
                  setDone([...done, s.k]);
                  setLast(s.k);
                  setPremature(!isNext);
                }}
              >
                {isDone ? "✓ " : ""}
                {s.label}
              </button>
            );
          })}
        </div>
        <button
          type="button"
          className="sr-act"
          onClick={() => {
            setDone([]);
            setLast(null);
            setPremature(false);
          }}
          style={{ marginTop: 14, background: "transparent", border: "none", color: C.fog, textDecoration: "underline", padding: "12px 0" }}
        >
          Start again
        </button>
      </div>
      <div style={{ flex: "1 1 260px", minWidth: 0, padding: 28 }}>
        <p style={{ margin: "0 0 14px", font: `400 13px ${mono}`, color: C.fog }}>Hypotheses</p>
        {hyps.map((h) => (
          <div key={h.name} style={{ display: "flex", justifyContent: "space-between", gap: 8, padding: "10px 0", borderBottom: `1px solid ${C.line}`, fontSize: 15 }}>
            <span>{h.name}</span>
            <span style={{ color: h.hot ? C.brass : C.fog, fontWeight: h.hot ? 600 : 400, textDecoration: h.strike ? "line-through" : "none" }}>{h.state}</span>
          </div>
        ))}
        <p style={{ margin: "26px 0 4px", font: `400 13px ${mono}`, color: C.fog }}>Reward</p>
        <p style={{ margin: 0, font: `300 56px ${serif}`, color: C.brass }}>{(reward > 0 ? "+" : "") + reward}</p>
        <p style={{ margin: "8px 0 0", fontSize: 13, color: C.fog, lineHeight: 1.5 }}>
          Rewards correct diagnosis and evidence. Penalizes unnecessary experiments and unsupported conclusions.
        </p>
      </div>
    </div>
  );
};

const Marquee = () => {
  const items = ["Battery systems", "Autonomous vehicles", "Heavy machinery", "Robot fleets", "Energy storage", "EV powertrains", "Industrial equipment"];
  const row = [...items, ...items];
  return (
    <div aria-hidden="true" style={{ overflow: "hidden", borderBottom: `1px solid ${C.rule}`, background: C.paper, padding: "22px 0" }}>
      <div className="sr-marq" style={{ font: `300 26px ${serif}`, color: C.body, whiteSpace: "nowrap" }}>
        {row.map((t, i) => (
          <span key={i} style={{ display: "inline-flex", gap: 56 }}>
            <span>{t}</span>
            <span style={{ color: C.brass }}>◦</span>
          </span>
        ))}
      </div>
    </div>
  );
};

const LOOP = [
  ["Failure", "A machine does something no manual predicts."],
  ["Investigation", "Teams rebuild the event from scattered logs and hunches."],
  ["Intervention", "A test or a fix reveals what the logs could not."],
  ["Verified outcome", "The real cause is finally known."],
];

const AUDIENCES = [
  ["For AI labs and environment builders", "Paid evaluations of your models on real engineering tasks, then annual licenses to experience data and environments."],
  ["For physical AI companies", "Real failure experience and benchmarks before your fleet scales, from machines and brands you don’t operate."],
  ["For OEMs, fleets and insurers", "Failure investigations, warranty disputes and battery truth checks, priced per case, with anonymized reuse agreed up front."],
];

const NOTES = [
  ["Note 003", "We changed the physics. The model’s uncertainty barely noticed."],
  ["Note 002", "Does each deployment make the next one cheaper?"],
  ["Note 001", "Who pays when a robot fails?"],
];

const FIGURES = [
  ["16 of 16", "actionable next checks, vs 8 for the model alone"],
  ["0 of 120", "false alarms on simulated healthy cases"],
  ["8,514", "runnable task configurations from 3 real data sources"],
  ["~60 s", "per investigation, $0.44 of inference"],
];

const LINKEDIN = "https://www.linkedin.com/company/145546297/";
const EMAIL = "hello@silkenreason.com";

const Home = () => {
  const [t, setT] = useState(0);
  useEffect(() => {
    document.title = "Silken Reason | Physical Experience Infrastructure";
    const iv = window.setInterval(() => setT((x) => x + 1), 1000);
    return () => window.clearInterval(iv);
  }, []);
  const clock = `live trace  t+${pad(Math.floor(t / 3600))}:${pad(Math.floor(t / 60) % 60)}:${pad(t % 60)}`;

  return (
    <div className="sr-home" style={{ fontFamily: "Inter, Arial, sans-serif", color: C.ink, background: C.paper, minHeight: "100vh" }}>
      <style>{css}</style>

      <section style={{ background: C.night, color: C.paper, position: "relative", overflow: "hidden" }}>
        <a
          href="/veyra"
          style={{ display: "block", textDecoration: "none", borderBottom: `1px solid ${C.line}`, background: "#082219" }}
        >
          <div className="sr-w" style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "center", gap: 12, paddingTop: 12, paddingBottom: 12, fontSize: 14, color: C.mist, textAlign: "center" }}>
            <span style={{ width: 7, height: 7, borderRadius: "50%", background: C.brass, display: "inline-block" }} aria-hidden="true" />
            <span>
              <b style={{ color: C.paper, fontWeight: 500 }}>Veyra is live:</b> our first product, the engineering investigator for physical AI.
            </span>
            <span style={{ color: C.brass, textDecoration: "underline", textUnderlineOffset: 4 }}>See Veyra</span>
          </div>
        </a>
        <div className="sr-w" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 20, paddingTop: 28, paddingBottom: 28 }}>
          <a href="/" style={{ display: "flex", alignItems: "center", gap: 12, textDecoration: "none" }}>
            <img src="/brand/mark-ivory.png" alt="" width={28} height={28} />
            <span style={{ font: `400 20px ${serif}`, color: C.paper }}>Silken Reason</span>
          </a>
          <nav aria-label="Main" style={{ display: "flex", flexWrap: "wrap", gap: 32, fontSize: 15 }}>
            <a href="/veyra" style={{ color: C.mist, textDecoration: "none" }}>Veyra</a>
            <a href="#engine" style={{ color: C.mist, textDecoration: "none" }}>Engine</a>
            <a href="#experience" style={{ color: C.mist, textDecoration: "none" }}>Experience 001</a>
            <a href="#case" style={{ color: C.mist, textDecoration: "none" }}>Evidence</a>
            <a href="#notes" style={{ color: C.mist, textDecoration: "none" }}>Notes</a>
            <a href="#contact" style={{ color: C.paper, textDecoration: "underline", textUnderlineOffset: 5 }}>Contact</a>
          </nav>
        </div>

        <svg className="sr-hero-svg" viewBox="0 0 1440 420" width="100%" height="420" preserveAspectRatio="none" role="img" aria-label="A battery trace: reported charge falls about 40 points in minutes while measured discharge stays almost flat" style={{ display: "block" }}>
          <g stroke="#163D31" strokeWidth="1">
            <line x1="0" y1="70" x2="1440" y2="70" />
            <line x1="0" y1="170" x2="1440" y2="170" />
            <line x1="0" y1="270" x2="1440" y2="270" />
            <line x1="0" y1="370" x2="1440" y2="370" />
          </g>
          <polyline className="sr-flowin" points="0,96 1440,128" fill="none" stroke={C.sage} strokeWidth="2" />
          <polyline className="sr-trace" points="0,82 420,88 610,92 668,300 760,312 1440,322" fill="none" stroke={C.brass} strokeWidth="3" />
          <g className="sr-pin" fontFamily={mono} fontSize="14">
            <line x1="668" y1="92" x2="668" y2="300" stroke={C.brass} strokeDasharray="3 5" />
            <circle cx="668" cy="300" r="5" fill={C.brass} />
            <circle className="sr-pulse" cx="668" cy="300" r="5" fill="none" stroke={C.brass} strokeWidth="1.5" />
            <text x="684" y="210" fill={C.brass}>reported charge −40 pts</text>
            <text x="1080" y="118" fill={C.fog}>measured discharge, nearly flat</text>
          </g>
          <g className="sr-scan">
            <line x1="0" y1="40" x2="0" y2="400" stroke={C.brass} strokeOpacity=".55" strokeWidth="1" />
          </g>
          <text x="1416" y="40" textAnchor="end" fontFamily={mono} fontSize="13" fill={C.fog}>{clock}</text>
        </svg>

        <div className="sr-w" style={{ paddingTop: 40, paddingBottom: 96, display: "flex", flexWrap: "wrap", gap: 48, alignItems: "flex-end", justifyContent: "space-between" }}>
          <h1 className="sr-big" style={{ margin: 0, font: `300 96px/1.0 ${serif}`, letterSpacing: "-0.02em", maxWidth: 900, flex: "1 1 560px", textWrap: "balance" } as React.CSSProperties}>
            Every machine has something to teach AI.
          </h1>
          <div style={{ flex: "0 1 340px", minWidth: 0 }}>
            <p style={{ margin: 0, fontSize: 17, lineHeight: 1.6, color: C.mist }}>
              Silken Reason builds Physical Experience Infrastructure. We turn real failures, interventions and verified outcomes into experience that AI can learn from.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 24, marginTop: 20, fontSize: 16 }}>
              <a href="/veyra" style={{ color: C.brass, textUnderlineOffset: 5 }}>Meet Veyra, our first product</a>
              <a href="#experience" style={{ color: C.mist, textUnderlineOffset: 5 }}>Step into a real failure</a>
            </div>
          </div>
        </div>
      </section>

      <Marquee />

      <section className="sr-w" style={{ paddingTop: 140, paddingBottom: 120, display: "flex", flexWrap: "wrap", gap: 56 }}>
        <Label>
          What we see
          <br />
          in every investigation
        </Label>
        <div style={{ flex: "1 1 640px", minWidth: 0 }}>
          <p className="sr-mid" style={{ margin: 0, font: `300 40px/1.35 ${serif}` }}>
            The physical world generates experience every day. A battery drifts. A robot stalls in a doorway. An excavator stops at a remote mine. Engineers work out why, and then the lesson stays in one ticket, one team, one company.
          </p>
          <p className="sr-mid" style={{ margin: "40px 0 0", font: `300 40px/1.35 ${serif}`, color: C.brassDeep }}>
            Companies can build their own AI. No single company can generate all the experience it needs.
          </p>
        </div>
      </section>

      <section className="sr-w" style={{ paddingBottom: 140, display: "flex", flexWrap: "wrap", gap: 56 }}>
        <Label>The lost loop</Label>
        <ol style={{ flex: "1 1 640px", minWidth: 0, listStyle: "none", margin: 0, padding: 0, borderLeft: `1px solid ${C.rule}`, position: "relative" }}>
          <span className="sr-travel" aria-hidden="true" />
          {LOOP.map(([h, d]) => (
            <li key={h} style={{ padding: "0 0 34px 36px", position: "relative" }}>
              <span style={{ position: "absolute", left: -5, top: 14, width: 9, height: 9, borderRadius: "50%", background: C.ink }} />
              <p style={{ margin: 0, font: `400 30px ${serif}` }}>{h}</p>
              <p style={{ margin: "6px 0 0", color: C.body, fontSize: 17 }}>{d}</p>
            </li>
          ))}
          <li style={{ padding: "0 0 0 36px", position: "relative" }}>
            <span style={{ position: "absolute", left: -6, top: 13, width: 11, height: 11, borderRadius: "50%", background: C.brass, border: `1px solid ${C.brassDeep}` }} />
            <p style={{ margin: 0, font: `400 30px ${serif}`, color: C.brassDeep }}>Usually, the end. With us, the beginning.</p>
            <p style={{ margin: "6px 0 0", color: C.body, fontSize: 17 }}>
              We keep it, with the rights to reuse it, and turn it into data, environments and benchmarks.
            </p>
          </li>
        </ol>
      </section>

      <section id="experience" style={{ background: C.night, color: C.paper, padding: "110px 0" }}>
        <div className="sr-w">
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: 24, marginBottom: 40 }}>
            <h2 className="sr-mid" style={{ margin: 0, font: `300 52px/1.1 ${serif}`, maxWidth: 760 }}>
              An AI model steps into a real failure and is scored on how it reasons.
            </h2>
            <p style={{ margin: 0, font: `400 13px/1.7 ${mono}`, color: C.fog }}>
              Experience 001 · battery systems
              <br />
              Illustrative concept
            </p>
          </div>
          <Experience />
        </div>
      </section>

      <section id="engine" className="sr-w" style={{ paddingTop: 140, paddingBottom: 120, display: "flex", flexWrap: "wrap", gap: 56 }}>
        <Label>
          The Physical
          <br />
          Experience Engine
        </Label>
        <div style={{ flex: "1 1 640px", minWidth: 0 }}>
          <h2 className="sr-mid" style={{ margin: 0, font: `300 52px/1.12 ${serif}`, maxWidth: 820 }}>
            Real incidents in. Experience AI can practise on, out.
          </h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 32, marginTop: 60, alignItems: "center" }}>
            <div style={{ flex: "1 1 200px", minWidth: 0, font: `400 19px/2 ${serif}`, color: C.body }}>
              Machine telemetry<br />Failure incidents<br />Engineering experiments<br />Interventions and outcomes
            </div>
            <svg aria-hidden="true" width="48" height="10" style={{ flex: "0 0 48px" }}>
              <line className="sr-flow" x1="0" y1="5" x2="48" y2="5" stroke={C.brassDeep} strokeWidth="1.5" />
            </svg>
            <img className="sr-spin" src="/brand/mark-green.png" alt="" width={120} height={120} style={{ flex: "0 0 auto" }} />
            <svg aria-hidden="true" width="48" height="10" style={{ flex: "0 0 48px" }}>
              <line className="sr-flow" x1="0" y1="5" x2="48" y2="5" stroke={C.brassDeep} strokeWidth="1.5" />
            </svg>
            <div style={{ flex: "1 1 220px", minWidth: 0, fontSize: 16, lineHeight: 2 }}>
              Reconstruct the evidence<br />Test and falsify causes<br />Verify the intervention<br />Compile it into an executable task
            </div>
            <div style={{ flex: "1 1 220px", minWidth: 0, font: `400 19px/2 ${serif}`, color: C.brassDeep }}>
              Experience data<br />Experience environments<br />Experience benchmarks
            </div>
          </div>
          <p style={{ margin: "44px 0 0", fontSize: 15, color: C.muted }}>
            The target architecture, commercialized in stages. Its investigation core is{" "}
            <a href="/veyra" style={{ color: C.brassDeep, textUnderlineOffset: 4 }}>Veyra</a>, our first product, proven on real field failures. First experiences: Failure-to-Recovery.
          </p>
        </div>
      </section>

      <section id="case" style={{ background: C.sand, padding: "130px 0" }}>
        <div className="sr-w" style={{ display: "flex", flexWrap: "wrap", gap: 56 }}>
          <Label>
            Case file
            <br />
            Autonomous-vehicle OEM
            <br />
            100+ vehicles in service
          </Label>
          <div style={{ flex: "1 1 560px", minWidth: 0 }}>
            <p className="sr-mid" style={{ margin: 0, font: `300 36px/1.4 ${serif}` }}>
              A battery’s reported charge fell about forty points with almost no matching discharge. Three explanations were still possible. Our system kept all three, named the missing evidence and proposed the test that would separate them. The manufacturer later confirmed the cause: state-of-charge estimation drift.
            </p>
            <p style={{ margin: "48px 0 0", font: `italic 300 28px/1.45 ${serif}`, color: C.body, maxWidth: 720 }}>
              Then we changed the physics of a simulated system. The model’s errors grew; its uncertainty barely moved. AI doesn’t know what it hasn’t experienced.
            </p>
          </div>
          <div style={{ flex: "0 1 260px", minWidth: 0, fontSize: 15, lineHeight: 1.5, color: C.body }}>
            {FIGURES.map(([n, d], i) => (
              <p key={n} style={{ margin: 0, padding: "14px 0", borderTop: `1px solid ${C.rule}`, borderBottom: i === FIGURES.length - 1 ? `1px solid ${C.rule}` : undefined }}>
                <b style={{ font: `400 28px ${serif}`, color: C.ink }}>{n}</b>
                <br />
                {d}
              </p>
            ))}
            <p style={{ margin: "14px 0 0", fontSize: 13, color: C.muted }}>
              Technical validation on historical data, not a paid deployment. Training results are early research.
            </p>
          </div>
        </div>
      </section>

      <section className="sr-w" style={{ paddingTop: 140, paddingBottom: 120, display: "flex", flexWrap: "wrap", gap: 56 }}>
        <Label>
          Earned once.
          <br />
          Licensed many times.
        </Label>
        <div style={{ flex: "1 1 640px", minWidth: 0 }}>
          {AUDIENCES.map(([h, d], i) => (
            <div key={h} style={{ display: "flex", flexWrap: "wrap", gap: 24, padding: "30px 0", borderTop: `1px solid ${C.rule}`, borderBottom: i === AUDIENCES.length - 1 ? `1px solid ${C.rule}` : undefined }}>
              <p style={{ flex: "1 1 300px", margin: 0, font: `300 34px/1.2 ${serif}` }}>{h}</p>
              <p style={{ flex: "1 1 300px", margin: 0, fontSize: 17, lineHeight: 1.6, color: C.body }}>{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="notes" className="sr-w" style={{ paddingBottom: 130, display: "flex", flexWrap: "wrap", gap: 56 }}>
        <Label>Notes from the field</Label>
        <div style={{ flex: "1 1 640px", minWidth: 0 }}>
          {NOTES.map(([n, h], i) => (
            <a
              key={n}
              href={LINKEDIN}
              target="_blank"
              rel="noreferrer"
              style={{ display: "flex", flexWrap: "wrap", gap: 20, alignItems: "baseline", padding: "22px 0", borderTop: `1px solid ${C.rule}`, borderBottom: i === NOTES.length - 1 ? `1px solid ${C.rule}` : undefined, textDecoration: "none", color: C.ink }}
            >
              <span style={{ flex: "0 0 90px", font: `400 13px ${mono}`, color: C.muted }}>{n}</span>
              <span style={{ flex: "1 1 400px", font: `400 24px/1.35 ${serif}` }}>{h}</span>
            </a>
          ))}
        </div>
      </section>

      <section className="sr-w" style={{ paddingBottom: 140, display: "flex", flexWrap: "wrap", gap: 56 }}>
        <Label>Who we are</Label>
        <div style={{ flex: "1 1 640px", minWidth: 0 }}>
          <p className="sr-mid" style={{ margin: 0, font: `300 32px/1.45 ${serif}` }}>
            Founded by Yue He after seven years inside machine data at smart cranes and Bosch connected fleets, and five months building and selling AI for real industrial failures. With founding engineers on board, a technical advisor from ETH Zürich and another with 25 years of solving machine faults in the field.
          </p>
          <p style={{ margin: "28px 0 0", fontSize: 15, color: C.muted }}>Warsaw · NVIDIA Inception member</p>
        </div>
      </section>

      <section id="contact" style={{ background: C.night, color: C.paper, padding: "150px 0 60px" }}>
        <div className="sr-w">
          <img className="sr-spin" src="/brand/mark-ivory.png" alt="" width={64} height={64} style={{ marginBottom: 40 }} />
          <h2 className="sr-giant" style={{ margin: 0, font: `300 120px/0.98 ${serif}`, letterSpacing: "-0.02em", maxWidth: 1180 }}>
            Let your failures teach something.
          </h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 48, marginTop: 64, justifyContent: "space-between", alignItems: "flex-end" }}>
            <p style={{ margin: 0, fontSize: 19, lineHeight: 1.6, color: C.mist, maxWidth: 520 }}>
              Request an evaluation of your models, or partner with us on experience from your machines.
            </p>
            <a href={`mailto:${EMAIL}`} style={{ font: `400 28px ${serif}`, color: C.brass, textUnderlineOffset: 6 }}>
              {EMAIL}
            </a>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 16, marginTop: 120, paddingTop: 24, borderTop: `1px solid ${C.line}`, fontSize: 14, color: C.sage }}>
            <span>© 2026 Silken Reason · Physical Experience Infrastructure</span>
            <span style={{ display: "flex", gap: 24 }}>
              <a href={LINKEDIN} target="_blank" rel="noreferrer" style={{ color: C.sage }}>LinkedIn</a>
              <a href="/research" style={{ color: C.sage }}>Research archive</a>
            </span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
