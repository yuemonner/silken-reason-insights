import "./Home.css";
import { useEffect, useRef, useState } from "react";
import { USES } from "./Data";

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

const AK = "https://akiln.silkenreason.com";
const Arrow = () => <svg width="19" height="19" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.35" aria-hidden="true"><path d="M3 17 17 3M4 3H17V16"/></svg>;

const threads = Array.from({ length: 136 }, (_, i) => {
  const a = i * Math.PI / 136;
  const x = Math.cos(a), y = Math.sin(a);
  return { x: 142*x, y: 142*y, radius: 62+20*y, opacity: .43+.36*y,
    angle: i*180/136 + 63*x, twist: 9*x, wave: 5*Math.sin(2*a) };
});

const Silk = () => {
  const art = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const svg = art.current!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const frame = svg.querySelector("g")!.transform.baseVal.getItem(0);
    const strands = Array.from(svg.querySelectorAll("ellipse"), (node, i) => ({
      rotation: node.transform.baseVal.getItem(0), thread: threads[i % threads.length]
    }));
    function draw(t: number) {
      // Keep opposite strands paired as the fold travels through the weave.
      const phase = 2*Math.PI*t/48000;
      const twist = Math.sin(phase), wave = Math.sin(2*phase);
      frame.setRotate(-32 + 7*Math.sin(phase/2), 0, 0);
      for (const {rotation, thread} of strands) {
        rotation.setRotate(thread.angle + thread.twist*twist + thread.wave*wave, thread.x, thread.y);
      }
    }
    let id = 0, elapsed = 0, last = 0, visible = false;
    function tick(now: number) {
      if (!last) last = now;
      if (now - last >= 1000/30 - 1) {
        elapsed += Math.min(now - last, 100);
        last = now;
        draw(elapsed);
      }
      id = requestAnimationFrame(tick);
    }
    function sync() {
      cancelAnimationFrame(id);
      last = 0;
      if (reduced.matches) {
        elapsed = 0;
        draw(0);
      } else if (visible && !document.hidden) id = requestAnimationFrame(tick);
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(svg);
    reduced.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      cancelAnimationFrame(id);
    };
  }, []);
  return (
    <svg ref={art} className="silk" viewBox="-320 -320 640 640" fill="none" aria-hidden="true">
      <g transform="rotate(-32)">
        {[0,180].map(rotation => <g key={rotation} transform={`rotate(${rotation})`}>
          {threads.map(({x,y,radius,opacity,angle}, i) =>
            <ellipse key={i} cx={x} cy={y} rx={143} ry={radius}
              transform={`rotate(${angle} ${x} ${y})`}
              stroke={i % 5 === 0 ? "#fff2cc" : "#dfb972"} strokeWidth=".84" opacity={opacity}/>
          )}
        </g>)}
      </g>
    </svg>
  );
};

const Home = () => {
  useEffect(() => {document.title = "Silken Reason | The real world is our starting point."}, []);
  return (
    <div className="sr-home" style={{ fontFamily: "Inter, Arial, sans-serif", color: C.ink, background: C.paper, minHeight: "100vh" }}>
      <style>{css}</style>
      <header className="sr-mast">
      <div className="sr-w">
        <div className="sr-top">
          <a className="sr-logo" href="/"><img src="/brand/mark-ivory.png" alt="" width="34" height="34"/>Silken Reason</a>
          <nav aria-label="Main"><a href={AK}>Akiln <Arrow/></a><a href="/veyra">Veyra</a><a href="/data">Data</a><a href="/research">Research</a><a href="/about">About</a><a href="#contact">Contact</a></nav>
        </div>
        <div className="sr-intro">
          <div className="sr-copy">
            <div className="sr-caption">Intelligence. Technology. Experience.</div>
            <h1>The real world<br/>is our<br/><em>starting point.</em></h1>
            <p>We develop technologies, research methods and data infrastructure that connect artificial intelligence with the real world.</p>
            <div className="sr-ctas"><a className="sr-gold" href={AK}>Explore Akiln Research Lab <Arrow/></a><a className="sr-ghost" href="/data">Data partnerships <Arrow/></a></div>
          </div>
          <Silk/>
        </div>
        <div className="sr-footline"><a href="#data">Data infrastructure ↓</a><span>Silken Reason &nbsp; / &nbsp; 01</span></div>
      </div>
      </header>
      <section className="sr-w sr-datainfra" id="data">
        <div><div className="sr-caption">Data infrastructure</div>
          <h2>The intelligence behind real-world data.</h2>
          <p>We work with data owners, technical specialists and research partners to make complex real-world data accessible, structured and usable.</p>
          <p>From specialized acquisition to custom collection, validation and licensing, we help research and engineering teams obtain the evidence their systems need.</p>
          <div className="sr-links"><a href="/data">Explore data partnerships <Arrow/></a><a href="/data#request">Discuss your requirements <Arrow/></a></div>
        </div>
        <ul aria-label="What the data is for">
          {USES.map(([h, d]) => <li key={h}><b>{h}</b><span>{d}</span></li>)}
        </ul>
      </section>
      <section className="sr-w sr-feature" id="akiln">
        <div><div className="sr-caption">Featured lab</div><h2>Akiln<span>.</span></h2>
          <h3>Real-world research for AI that acts.</h3>
          <p>When a robot loses its grip, what did its model miss? Akiln turns questions like this into controlled experiments, learning environments and tests for robots and AI agents.</p>
          <div className="sr-links"><a href={AK}>Visit Akiln <Arrow/></a><a href={AK+"#contact"}>Propose a study <Arrow/></a></div>
        </div>
        <a className="sr-photo" href={AK+"#demo"}><img src="/brand/akiln.webp" alt="A two-jaw gripper holding a red cylinder" /><span>Interactive simulation <b>Try the grip test <Arrow/></b></span></a>
      </section>
      <section id="engine" className="sr-w sr-veyra">
        <div><div className="sr-caption">Applied intelligence</div><h2>Veyra</h2></div>
        <div><h3>What changed inside the machine?</h3><p>Veyra helps engineers trace a failure across software, electronics and physical behavior, then choose the next check that could explain it.</p>
        <div className="sr-links"><a href="/veyra">Explore Veyra <Arrow/></a><a href="#case">Read the field case ↓</a></div></div>
      </section>
      <section className="sr-philosophy">
        <div className="sr-w">
          <div className="sr-caption">Our philosophy</div>
          <h2>Experience is both how intelligence learns and what technology should enrich.</h2>
          <div className="sr-principles">
            <div><h3>Perceive the world.</h3><p>Make subtle changes in machines and spaces easier to notice and measure.</p></div>
            <div><h3>Learn from the world.</h3><p>Compare what a system predicted with what actually happened, then test what it learned.</p></div>
            <div><h3>Enrich the human experience.</h3><p>Design technology around how people live, work and feel in the spaces they inhabit.</p></div>
          </div>
          <a href="/about">About Silken Reason <Arrow/></a>
        </div>
      </section>
      <section id="experience" style={{ background: C.night, color: C.paper, padding: "110px 0" }}>
        <div className="sr-w">
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: 24, marginBottom: 40 }}>
            <h2 className="sr-mid" style={{ margin: 0, font: `300 52px/1.1 ${serif}`, maxWidth: 760 }}>
              Which evidence would you ask for next?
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
              Then we changed the physics of a simulated system. The model’s errors grew; its uncertainty barely moved. When can we trust a model’s confidence?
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
              Internal evaluation using historical and simulated cases.
            </p>
          </div>
        </div>
      </section>

      <section id="notes" className="sr-w" style={{ paddingTop: 105, paddingBottom: 110, display: "flex", flexWrap: "wrap", gap: 56 }}>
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

      <section id="contact" style={{ background: C.night, color: C.paper, padding: "150px 0 60px" }}>
        <div className="sr-w">
          <img className="sr-spin" src="/brand/mark-ivory.png" alt="" width={64} height={64} style={{ marginBottom: 40 }} />
          <h2 className="sr-giant" style={{ margin: 0, font: `300 120px/0.98 ${serif}`, letterSpacing: "-0.02em", maxWidth: 1180 }}>
            What should we explore together?
          </h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 48, marginTop: 64, justifyContent: "space-between", alignItems: "flex-end" }}>
            <p style={{ margin: 0, fontSize: 19, lineHeight: 1.6, color: C.mist, maxWidth: 520 }}>
              For data requirements, start with <a style={{color:C.brass}} href="/data#request">Data partnerships</a>. For a research proposal, contact <a style={{color:C.brass}} href={AK+"#contact"}>Akiln Research Lab</a>. For engineering collaborations and general inquiries, write to Silken Reason.
            </p>
            <a href={`mailto:${EMAIL}`} style={{ font: `400 28px ${serif}`, color: C.brass, textUnderlineOffset: 6 }}>
              {EMAIL}
            </a>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 16, marginTop: 120, paddingTop: 24, borderTop: `1px solid ${C.line}`, fontSize: 14, color: C.sage }}>
            <span>© 2026 Silken Reason · Intelligence, technology and experience</span>
            <span style={{ display: "flex", gap: 24 }}>
              <a href={LINKEDIN} target="_blank" rel="noreferrer" style={{ color: C.sage }}>LinkedIn</a>
              <a href="/data" style={{ color: C.sage }}>Data partnerships</a>
              <a href="/research" style={{ color: C.sage }}>Research archive</a>
            </span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
