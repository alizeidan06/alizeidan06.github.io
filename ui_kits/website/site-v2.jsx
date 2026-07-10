/* sifr homepage v2 — sparse DR page with integrated scroll-depth pipeline. */
(function () {
  const { useEffect, useMemo, useState } = React;

  const BOOKING_URL = 'https://links.sifr.marketing/widget/booking/mmL0JDCItpZhvupyPVj6';
  const CLIENT_LOGIN_URL = 'https://app.sifr.marketing/';
  const CONTACT_EMAIL = 'sifr.agency@gmail.com';
  const MARK_PAPER = '../../assets/logo-mark-paper.svg';
  const MARK_INK = '../../assets/logo-mark-ink.svg';

  function useScrollScene() {
    const [scene, setScene] = useState({ progress: 0, phase: 0 });
    useEffect(() => {
      let raf = 0;
      const update = () => {
        raf = 0;
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const p = Math.min(1, Math.max(0, window.scrollY / max));
        const phase = p < 0.22 ? 0 : p < 0.48 ? 1 : p < 0.74 ? 2 : 3;
        document.documentElement.style.setProperty('--sifr-scroll', p.toFixed(4));
        document.documentElement.style.setProperty('--sifr-phase', phase);
        setScene({ progress: p, phase });
      };
      const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
      update();
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll, { passive: true });
      return () => {
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onScroll);
        if (raf) cancelAnimationFrame(raf);
      };
    }, []);
    return scene;
  }

  function openBooking() {
    window.open(BOOKING_URL, '_blank', 'noopener,noreferrer');
  }

  function Logo({ dark = true }) {
    return (
      <a className="v2-logo" href="#top" onClick={(e) => { e.preventDefault(); document.getElementById('top')?.scrollIntoView({ behavior: 'smooth' }); }}>
        <img src={dark ? MARK_PAPER : MARK_INK} width="28" height="28" alt="sifr" />
        <span>sifr</span>
      </a>
    );
  }

  function Header() {
    return (
      <header className="v2-header">
        <Logo />
        <nav className="v2-nav" aria-label="Main">
          <a href="#leaks">Leaks</a>
          <a href="#system">System</a>
          <a href="#proof">Proof</a>
        </nav>
        <button className="v2-ghost" onClick={() => document.getElementById('cta')?.scrollIntoView({ behavior: 'smooth' })}>Book call</button>
      </header>
    );
  }

  function PipelineObject({ phase }) {
    const labels = [
      ['LEAK', 'Money escaping after the click'],
      ['SEAL', 'Follow-up and booking fixed'],
      ['PROVE', 'Revenue tied back to spend'],
      ['BOOK', 'Free Leak Audit']
    ];
    const [word, note] = labels[phase] || labels[0];
    return (
      <aside className={'v2-depth phase-' + phase} aria-hidden="true">
        <div className="v2-depth-track">
          <span /><span /><span /><span />
        </div>
        <div className="v2-depth-orb">
          <div className="v2-orb-core">
            {phase === 0 && <LeakIcon />}
            {phase === 1 && <SealIcon />}
            {phase === 2 && <ProofIcon />}
            {phase === 3 && <CalendarIcon />}
          </div>
          <div className="v2-orb-label">
            <strong>{word}</strong>
            <span>{note}</span>
          </div>
        </div>
      </aside>
    );
  }

  function LeakIcon() {
    return <div className="v2-icon-leak"><i /><i /><i /></div>;
  }
  function SealIcon() {
    return <div className="v2-icon-seal"><span /><span /><span /></div>;
  }
  function ProofIcon() {
    return <div className="v2-icon-proof"><span style={{ height: '34%' }} /><span style={{ height: '58%' }} /><span style={{ height: '86%' }} /></div>;
  }
  function CalendarIcon() {
    return <div className="v2-icon-calendar"><span /><span /><span /><span /></div>;
  }

  function Hero() {
    return (
      <section id="top" className="v2-section v2-hero">
        <div className="v2-hero-copy">
          <p className="v2-kicker">HIGH-TICKET LEAD GEN · RUN END TO END</p>
          <h1>Stop buying leads that leak.</h1>
          <p className="v2-hero-sub">sifr plugs the gap between Meta ads, instant follow-up, and booked appointments — so ad spend turns into sales calls your team can actually close.</p>
          <div className="v2-actions">
            <button className="v2-primary" onClick={() => document.getElementById('cta')?.scrollIntoView({ behavior: 'smooth' })}>Book my free strategy call <span>→</span></button>
            <button className="v2-secondary" onClick={() => document.getElementById('proof')?.scrollIntoView({ behavior: 'smooth' })}>See proof</button>
          </div>
        </div>
        <div className="v2-hero-proof">
          <div className="v2-proof-main">
            <span>Total client revenue</span>
            <strong>$13.7M</strong>
            <em>from $300K ad spend · 24 months</em>
          </div>
          <div className="v2-proof-split">
            <div><strong>$1.274M</strong><span>ReadyMotors revenue from $120K ad spend</span></div>
            <div><strong>27</strong><span>long-term clients across 13 niches</span></div>
          </div>
        </div>
      </section>
    );
  }

  function Leaks() {
    const leaks = [
      ['Traffic', 'Clicks without buyers.'],
      ['Speed', 'Leads cooling before anyone calls.'],
      ['Ownership', 'Ads here. CRM there. Blame everywhere.']
    ];
    return (
      <section id="leaks" className="v2-section v2-simple">
        <p className="v2-kicker">WHERE THE MONEY GOES</p>
        <h2>Three leaks. One fix.</h2>
        <div className="v2-leak-grid">
          {leaks.map(([title, copy], i) => (
            <div className="v2-leak" key={title}>
              <span>0{i + 1}</span>
              <strong>{title}</strong>
              <p>{copy}</p>
            </div>
          ))}
        </div>
      </section>
    );
  }

  function System() {
    const steps = [
      ['Attract', 'Meta ads built for buyers, not vanity metrics.'],
      ['Respond', 'Instant follow-up before the lead goes cold.'],
      ['Book', 'Appointments land directly on the calendar.'],
      ['Prove', 'Spend tied back to revenue, not impressions.']
    ];
    return (
      <section id="system" className="v2-section v2-system">
        <div>
          <p className="v2-kicker">THE ZERO-LEAK PIPELINE</p>
          <h2>One connected system.</h2>
        </div>
        <div className="v2-flow">
          {steps.map(([title, copy], i) => (
            <div className="v2-flow-step" key={title}>
              <span>{String(i + 1).padStart(2, '0')}</span>
              <strong>{title}</strong>
              <p>{copy}</p>
            </div>
          ))}
        </div>
      </section>
    );
  }

  function Proof() {
    const stats = [
      ['$13.7M', 'client revenue'],
      ['$300K', 'ad spend'],
      ['$1.274M', 'ReadyMotors revenue'],
      ['−87%', 'lead-cost reduction'],
      ['12.5×', 'ROAS engagement'],
      ['27', 'long-term clients']
    ];
    return (
      <section id="proof" className="v2-section v2-proof-section">
        <p className="v2-kicker">PROOF</p>
        <h2>Numbers, not adjectives.</h2>
        <div className="v2-stat-wall">
          {stats.map(([fig, label]) => (
            <div className="v2-stat" key={fig + label}>
              <strong>{fig}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
        <blockquote className="v2-case">
          <p>“sifr rebuilt the whole thing — the ads, the follow-up, the booking. My sales floor stopped chasing ghosts and started working a full calendar.”</p>
          <footer>
            <strong>Moe El-Serji</strong>
            <span>Owner · ReadyMotors · $120K ad spend → $1,274,000 revenue in 12 months</span>
          </footer>
        </blockquote>
      </section>
    );
  }

  function Fit() {
    return (
      <section className="v2-section v2-fit">
        <div>
          <p className="v2-kicker">WHO THIS IS FOR</p>
          <h2>High-ticket operators only.</h2>
        </div>
        <div className="v2-fit-grid">
          <div>
            <strong>Yes</strong>
            <p>Dealerships. HVAC. Mortgage. Studios. Any business where one closed customer matters.</p>
          </div>
          <div>
            <strong>No</strong>
            <p>Cheap leads, brand-awareness campaigns, committee decisions, or “make my Instagram prettier.”</p>
          </div>
        </div>
      </section>
    );
  }

  function Guarantee() {
    return (
      <section className="v2-section v2-guarantee">
        <p className="v2-kicker">THE BET</p>
        <h2>Double your ROI in 90 days. Or you don’t pay.</h2>
        <p>We can make that promise because the system is measured from click to close. No long contracts. No hiding behind reach reports.</p>
      </section>
    );
  }

  function CTA() {
    const [sent, setSent] = useState(false);
    return (
      <section id="cta" className="v2-section v2-cta">
        <div>
          <p className="v2-kicker">FREE LEAK AUDIT · 20 MINUTES</p>
          <h2>Find the leak. Fill the calendar.</h2>
          <p>Answer the quick fit check. The calendar opens next.</p>
        </div>
        <form className="v2-form" onSubmit={(e) => { e.preventDefault(); openBooking(); setSent(true); }}>
          <label>First name<input required placeholder="Ali" /></label>
          <label>Email<input required type="email" placeholder="you@company.com" /></label>
          <label>Monthly ad spend<select required defaultValue=""><option value="" disabled>Select range</option><option>Not spending yet</option><option>Under $5K</option><option>$5K–$20K</option><option>$20K+</option></select></label>
          <label>Customer value<select required defaultValue=""><option value="" disabled>Select range</option><option>Under $1K</option><option>$1K–$5K</option><option>$5K–$25K</option><option>$25K+</option></select></label>
          <button className="v2-primary" type="submit">Book my free strategy call <span>→</span></button>
          {sent && <p className="v2-success">Calendar opened. If it was blocked, <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">open it here</a>.</p>}
          <p className="v2-email">Prefer email? <a href={'mailto:' + CONTACT_EMAIL}>{CONTACT_EMAIL}</a></p>
        </form>
      </section>
    );
  }

  function Footer() {
    return (
      <footer className="v2-footer">
        <Logo />
        <p>sifr means zero. Zero leaks. Zero guesswork. Zero wasted ad spend.</p>
        <a href={CLIENT_LOGIN_URL} target="_blank" rel="noopener noreferrer">Client login</a>
      </footer>
    );
  }

  function MobileCTA() {
    return <button className="v2-mobile-cta" onClick={() => document.getElementById('cta')?.scrollIntoView({ behavior: 'smooth' })}>Book my free strategy call →</button>;
  }

  function Styles() {
    return (
      <style>{`
        :root {
          --v2-black: #030303;
          --v2-panel: #0b0c0b;
          --v2-panel-2: #11130f;
          --v2-text: #f5f5ef;
          --v2-muted: #9da197;
          --v2-faint: #62675e;
          --v2-line: rgba(222, 244, 207, .16);
          --v2-lime: #c8f542;
          --v2-lime-2: #e4ff7a;
          --v2-ink: #101500;
        }
        html { scroll-behavior: smooth; background: var(--v2-black); }
        body { margin: 0; background: var(--v2-black); color: var(--v2-text); font-family: var(--font-sans); -webkit-font-smoothing: antialiased; }
        body:has(.sifr-v2) { padding-bottom: 0; }
        .sifr-v2, .sifr-v2 * { box-sizing: border-box; }
        .sifr-v2 { min-height: 100vh; background: radial-gradient(circle at 68% 12%, rgba(200,245,66,.10), transparent 28rem), linear-gradient(180deg,#030303 0%,#070807 48%,#030303 100%); color: var(--v2-text); overflow: hidden; }
        .sifr-v2 a { color: inherit; }
        .v2-header { position: fixed; z-index: 80; top: 0; left: 0; right: 0; height: 76px; display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 24px; padding: 0 clamp(20px,4vw,56px); background: linear-gradient(180deg, rgba(3,3,3,.84), rgba(3,3,3,.42)); border-bottom: 1px solid var(--v2-line); backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px); }
        .v2-logo { display: inline-flex; align-items: center; gap: 10px; text-decoration: none; font-weight: 800; letter-spacing: -.04em; font-size: 23px; justify-self: start; }
        .v2-logo img { display: block; }
        .v2-nav { display: flex; align-items: center; gap: 28px; justify-self: center; }
        .v2-nav a { text-decoration: none; color: var(--v2-muted); font-size: 14px; font-weight: 500; }
        .v2-nav a:hover { color: var(--v2-text); }
        .v2-ghost { justify-self: end; border: 1px solid var(--v2-line); background: rgba(255,255,255,.04); color: var(--v2-text); border-radius: 999px; padding: 10px 16px; font: 700 14px var(--font-sans); cursor: pointer; }
        .v2-section { width: min(1160px, calc(100vw - 40px)); margin: 0 auto; min-height: 88vh; padding: clamp(96px,13vh,150px) 0; position: relative; z-index: 2; scroll-margin-top: 92px; }
        .v2-kicker { margin: 0 0 18px; color: var(--v2-lime); font: 700 12px/1.2 var(--font-mono); letter-spacing: .16em; text-transform: uppercase; }
        .v2-hero { min-height: 100vh; display: grid; grid-template-columns: minmax(0, .96fr) minmax(360px, .7fr); align-items: center; gap: clamp(40px,7vw,92px); padding-top: 150px; }
        .v2-hero h1, .v2-section h2 { margin: 0; color: var(--v2-text); font-family: var(--font-display); font-weight: 800; letter-spacing: -.075em; line-height: .9; text-wrap: balance; }
        .v2-hero h1 { font-size: clamp(4.4rem, 10.4vw, 9.6rem); max-width: 8.4ch; }
        .v2-section h2 { font-size: clamp(3.1rem, 7.8vw, 7.2rem); max-width: 9ch; }
        .v2-hero-sub { max-width: 54ch; margin: 28px 0 0; color: var(--v2-muted); font-size: clamp(18px,1.55vw,22px); line-height: 1.42; }
        .v2-actions { display: flex; flex-wrap: wrap; gap: 14px; margin-top: 34px; }
        .v2-primary, .v2-secondary { border: 0; border-radius: 999px; min-height: 52px; padding: 0 22px; font: 800 15px var(--font-sans); cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 10px; text-decoration: none; transition: transform .16s ease, background .16s ease, border-color .16s ease; }
        .v2-primary { background: var(--v2-lime); color: var(--v2-ink); box-shadow: 0 0 0 1px rgba(200,245,66,.28), 0 16px 60px rgba(200,245,66,.18); }
        .v2-primary:hover { transform: translateY(-2px); background: var(--v2-lime-2); }
        .v2-secondary { background: transparent; color: var(--v2-text); border: 1px solid var(--v2-line); }
        .v2-secondary:hover, .v2-ghost:hover { background: rgba(255,255,255,.08); }
        .v2-hero-proof { position: relative; border: 1px solid var(--v2-line); border-radius: 30px; padding: 24px; background: linear-gradient(180deg,rgba(255,255,255,.07),rgba(255,255,255,.025)); box-shadow: inset 0 1px rgba(255,255,255,.08), 0 40px 120px rgba(0,0,0,.38); overflow: hidden; }
        .v2-hero-proof:before { content: ''; position: absolute; inset: -1px; background: radial-gradient(circle at 65% 0%, rgba(200,245,66,.25), transparent 18rem); pointer-events: none; }
        .v2-proof-main, .v2-proof-split { position: relative; }
        .v2-proof-main span, .v2-proof-main em, .v2-proof-split span, .v2-stat span, .v2-case footer span { color: var(--v2-muted); }
        .v2-proof-main span, .v2-proof-main em { display: block; font: 600 13px var(--font-mono); letter-spacing: .08em; text-transform: uppercase; font-style: normal; }
        .v2-proof-main strong { display: block; margin: 12px 0 8px; color: var(--v2-text); font-size: clamp(5rem,9vw,8.5rem); line-height: .78; letter-spacing: -.08em; }
        .v2-proof-split { display: grid; grid-template-columns: 1fr 1fr; gap: 1px; margin-top: 24px; border: 1px solid var(--v2-line); border-radius: 22px; overflow: hidden; background: var(--v2-line); }
        .v2-proof-split div { padding: 18px; background: rgba(3,3,3,.58); }
        .v2-proof-split strong { display: block; color: var(--v2-lime); font-size: 28px; letter-spacing: -.04em; }
        .v2-proof-split span { display: block; margin-top: 8px; font-size: 13px; line-height: 1.35; }
        .v2-simple, .v2-system, .v2-proof-section, .v2-fit, .v2-guarantee, .v2-cta { display: grid; grid-template-columns: minmax(0,.82fr) minmax(0,1fr); align-items: center; gap: clamp(34px,6vw,80px); }
        .v2-simple > h2, .v2-proof-section > h2, .v2-guarantee > h2 { grid-column: 1; }
        .v2-leak-grid, .v2-flow, .v2-stat-wall, .v2-fit-grid, .v2-form { grid-column: 2; }
        .v2-leak-grid { display: grid; gap: 14px; }
        .v2-leak { border: 1px solid var(--v2-line); border-radius: 22px; padding: 22px; background: rgba(255,255,255,.035); }
        .v2-leak span, .v2-flow-step span { display: block; color: var(--v2-lime); font: 700 12px var(--font-mono); letter-spacing: .14em; }
        .v2-leak strong, .v2-flow-step strong, .v2-fit-grid strong { display: block; margin-top: 10px; font-size: clamp(26px,3vw,42px); letter-spacing: -.055em; line-height: 1; }
        .v2-leak p, .v2-flow-step p, .v2-fit-grid p, .v2-guarantee p, .v2-cta p { margin: 12px 0 0; color: var(--v2-muted); font-size: 16px; line-height: 1.45; }
        .v2-flow { display: grid; grid-template-columns: repeat(4,1fr); border: 1px solid var(--v2-line); border-radius: 28px; overflow: hidden; background: var(--v2-line); }
        .v2-flow-step { min-height: 260px; padding: 22px; background: rgba(9,10,9,.84); display: flex; flex-direction: column; justify-content: flex-end; }
        .v2-flow-step:nth-child(even) { background: rgba(17,19,15,.9); }
        .v2-stat-wall { display: grid; grid-template-columns: repeat(3,1fr); gap: 1px; border: 1px solid var(--v2-line); border-radius: 28px; overflow: hidden; background: var(--v2-line); }
        .v2-stat { background: rgba(255,255,255,.035); min-height: 150px; padding: 22px; display: flex; flex-direction: column; justify-content: space-between; }
        .v2-stat strong { font-size: clamp(2.5rem,5vw,4.5rem); line-height: .88; letter-spacing: -.08em; color: var(--v2-text); }
        .v2-stat span { font-size: 13px; font-weight: 600; }
        .v2-case { grid-column: 1 / -1; margin: 28px 0 0; border: 1px solid rgba(200,245,66,.28); border-radius: 28px; padding: clamp(24px,4vw,44px); background: linear-gradient(135deg, rgba(200,245,66,.13), rgba(255,255,255,.035)); }
        .v2-case p { margin: 0; max-width: 900px; font-size: clamp(25px,3.2vw,44px); line-height: 1.05; letter-spacing: -.055em; font-weight: 750; }
        .v2-case footer { margin-top: 24px; display: flex; flex-wrap: wrap; gap: 10px 18px; align-items: baseline; }
        .v2-case footer strong { color: var(--v2-lime); }
        .v2-fit-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
        .v2-fit-grid div { min-height: 230px; border: 1px solid var(--v2-line); border-radius: 24px; padding: 24px; background: rgba(255,255,255,.035); }
        .v2-fit-grid div:last-child { opacity: .72; }
        .v2-guarantee { min-height: 70vh; border-top: 1px solid var(--v2-line); border-bottom: 1px solid var(--v2-line); }
        .v2-guarantee p { grid-column: 2; font-size: clamp(20px,2.3vw,30px); line-height: 1.22; letter-spacing: -.035em; }
        .v2-cta { align-items: start; min-height: 86vh; }
        .v2-form { border: 1px solid var(--v2-line); border-radius: 30px; padding: clamp(20px,3vw,30px); background: rgba(255,255,255,.05); display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
        .v2-form label { display: grid; gap: 8px; color: var(--v2-muted); font: 700 11px var(--font-mono); letter-spacing: .12em; text-transform: uppercase; }
        .v2-form input, .v2-form select { width: 100%; min-height: 52px; border: 1px solid var(--v2-line); border-radius: 14px; background: rgba(0,0,0,.36); color: var(--v2-text); padding: 0 14px; font: 500 16px var(--font-sans); outline: none; }
        .v2-form input:focus, .v2-form select:focus { border-color: rgba(200,245,66,.55); box-shadow: 0 0 0 3px rgba(200,245,66,.1); }
        .v2-form .v2-primary, .v2-success, .v2-email { grid-column: 1 / -1; }
        .v2-success, .v2-email { margin: 4px 0 0; color: var(--v2-muted); font-size: 14px; line-height: 1.4; }
        .v2-success a, .v2-email a { color: var(--v2-lime); }
        .v2-footer { min-height: 220px; border-top: 1px solid var(--v2-line); display: grid; grid-template-columns: 1fr auto auto; align-items: center; gap: 28px; width: min(1160px, calc(100vw - 40px)); margin: 0 auto; color: var(--v2-muted); }
        .v2-footer p { max-width: 42ch; margin: 0; line-height: 1.5; }
        .v2-footer > a:last-child { color: var(--v2-muted); text-decoration: none; }
        .v2-depth { position: fixed; z-index: 1; top: 106px; right: max(8px, calc((100vw - 1430px) / 2)); width: 112px; height: calc(100vh - 180px); pointer-events: none; display: block; perspective: 900px; }
        .v2-depth-track { position: absolute; top: 0; bottom: 0; left: 50%; width: 1px; background: linear-gradient(180deg, transparent, rgba(200,245,66,.22), transparent); }
        .v2-depth-track span { position: absolute; left: 50%; width: 9px; height: 9px; margin-left: -4px; border-radius: 999px; border: 1px solid rgba(200,245,66,.45); background: #030303; }
        .v2-depth-track span:nth-child(1) { top: 4%; } .v2-depth-track span:nth-child(2) { top: 33%; } .v2-depth-track span:nth-child(3) { top: 64%; } .v2-depth-track span:nth-child(4) { top: 94%; }
        .v2-depth-orb { position: absolute; left: 50%; top: 0; transform: translateX(-50%) translateY(calc(var(--sifr-scroll, 0) * (100vh - 290px))) rotateX(calc(var(--sifr-scroll,0) * 28deg)) rotateZ(calc(var(--sifr-scroll,0) * 38deg)); transform-style: preserve-3d; transition: transform .24s ease-out; }
        .v2-orb-core { width: 74px; height: 74px; border-radius: 22px; border: 1px solid rgba(200,245,66,.42); background: radial-gradient(circle at 35% 25%, rgba(228,255,122,.95), rgba(200,245,66,.62) 36%, rgba(20,26,9,.92) 72%); box-shadow: 0 28px 80px rgba(200,245,66,.22), inset 0 1px rgba(255,255,255,.35); display: grid; place-items: center; transform: translateZ(34px); }
        .v2-orb-label { width: 112px; margin-top: 10px; padding: 8px 9px; border: 1px solid var(--v2-line); border-radius: 13px; background: rgba(3,3,3,.72); box-shadow: 0 20px 70px rgba(0,0,0,.35); transform: translateZ(16px); }
        .v2-orb-label strong { display: block; color: var(--v2-lime); font: 800 12px var(--font-mono); letter-spacing: .14em; }
        .v2-orb-label span { display: block; margin-top: 4px; color: var(--v2-muted); font-size: 12px; line-height: 1.25; }
        .v2-icon-leak, .v2-icon-seal, .v2-icon-proof, .v2-icon-calendar { width: 36px; height: 36px; position: relative; }
        .v2-icon-leak { border: 4px solid #101500; border-radius: 999px; }
        .v2-icon-leak i { position: absolute; bottom: -13px; width: 8px; height: 16px; border-radius: 999px; background: #101500; }
        .v2-icon-leak i:nth-child(1) { left: 8px; } .v2-icon-leak i:nth-child(2) { left: 21px; height: 23px; } .v2-icon-leak i:nth-child(3) { right: 8px; }
        .v2-icon-seal span { position: absolute; left: 4px; right: 4px; height: 9px; border-radius: 999px; background: #101500; }
        .v2-icon-seal span:nth-child(1) { top: 8px; } .v2-icon-seal span:nth-child(2) { top: 20px; } .v2-icon-seal span:nth-child(3) { top: 32px; }
        .v2-icon-proof { display: flex; align-items: end; gap: 7px; padding: 4px; }
        .v2-icon-proof span { flex: 1; background: #101500; border-radius: 4px 4px 0 0; }
        .v2-icon-calendar { border: 4px solid #101500; border-radius: 10px; display: grid; grid-template-columns: 1fr 1fr; gap: 5px; padding: 12px 7px 7px; }
        .v2-icon-calendar:before { content: ''; position: absolute; left: 7px; right: 7px; top: 10px; height: 4px; background: #101500; border-radius: 999px; }
        .v2-icon-calendar span { background: #101500; border-radius: 4px; }
        .v2-mobile-cta { display: none; }
        @media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } .v2-depth-orb, .v2-primary, .v2-secondary, .v2-ghost { transition: none !important; } }
        @media (max-width: 1060px) { .v2-depth { display: none; } .v2-hero, .v2-simple, .v2-system, .v2-proof-section, .v2-fit, .v2-guarantee, .v2-cta { grid-template-columns: 1fr; } .v2-leak-grid, .v2-flow, .v2-stat-wall, .v2-fit-grid, .v2-form, .v2-guarantee p { grid-column: auto; } .v2-flow { grid-template-columns: 1fr 1fr; } }
        @media (max-width: 760px) { .v2-header { height: 72px; grid-template-columns: 1fr auto; } .v2-nav { display: none; } .v2-hero { padding-top: 118px; min-height: 94vh; } #top.v2-hero { padding-bottom: 104px !important; } .v2-section { width: min(100% - 32px, 1160px); min-height: auto; padding: 84px 0 118px; scroll-margin-top: 84px; } .v2-hero h1 { font-size: clamp(4rem, 18vw, 5.8rem); max-width: 7.4ch; } .v2-section h2 { font-size: clamp(3.2rem, 14vw, 5rem); } .v2-hero-proof { display: none; } .v2-hero .v2-actions .v2-primary { display: none; } .v2-proof-split, .v2-flow, .v2-stat-wall, .v2-fit-grid, .v2-form, .v2-footer { grid-template-columns: 1fr; } .v2-flow-step { min-height: 170px; } .v2-stat { min-height: 120px; } .v2-footer { padding: 52px 0 108px; justify-items: start; } .v2-mobile-cta { display: block; position: fixed; z-index: 90; left: 14px; right: 14px; bottom: calc(12px + env(safe-area-inset-bottom)); min-height: 54px; border: 1px solid rgba(200,245,66,.42); border-radius: 999px; background: var(--v2-lime); color: var(--v2-ink); font: 850 15px var(--font-sans); box-shadow: 0 20px 80px rgba(0,0,0,.35), 0 0 0 1px rgba(0,0,0,.3); } body:has(.sifr-v2) { padding-bottom: calc(86px + env(safe-area-inset-bottom)); } }
      `}</style>
    );
  }

  function App() {
    const scene = useScrollScene();
    return (
      <main className="sifr-v2">
        <Styles />
        <Header />
        <PipelineObject phase={scene.phase} />
        <Hero />
        <Leaks />
        <System />
        <Proof />
        <Fit />
        <Guarantee />
        <CTA />
        <Footer />
        <MobileCTA />
      </main>
    );
  }

  window.SifrShared = { BOOKING_URL, CLIENT_LOGIN_URL, CONTACT_EMAIL };
  window.SifrSite = Object.assign(window.SifrSite || {}, { App });
})();
