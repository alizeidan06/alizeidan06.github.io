/* sifr site — shared helpers, header, marquee, hero + case-file panel.
   Attaches helpers to window.SifrShared and sections to window.SifrSite. */
(function () {
  const { useState, useEffect, useRef } = React;
  const prims = () => window.SifrDesignSystem_ae19d6 || {};
  const MARK_INK = '../../assets/logo-mark-ink.svg';
  const MARK_PAPER = '../../assets/logo-mark-paper.svg';
  const BOOKING_URL = 'https://links.sifr.marketing/widget/booking/mmL0JDCItpZhvupyPVj6';
  const CLIENT_LOGIN_URL = 'https://app.sifr.marketing/';
  const CONTACT_EMAIL = 'sifr.agency@gmail.com';
  const container = { width: '100%', maxWidth: '1200px', margin: '0 auto', padding: '0 clamp(1.25rem,4vw,3rem)', boxSizing: 'border-box' };

  const Arrow = () => <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700 }}>→</span>;
  function Sparkle({ size = 14, color = 'var(--ink-900)', spin = false }) {
    return <span aria-hidden="true" className={spin ? 'sifr-spin' : ''} style={{ display: 'inline-block', width: size, height: size, flex: 'none', background: color, clipPath: 'polygon(50% 0,62% 38%,100% 50%,62% 62%,50% 100%,38% 62%,0 50%,38% 38%)' }} />;
  }

  /* Reveal is intentionally inert: the preview environment freezes animations
     at frame 0, so nothing may start hidden. Base state = finished page. */
  function Reveal({ children, delay = 0, y = 0, as = 'div', style, ...rest }) {
    const Tag = as;
    return <Tag style={style} {...rest}>{children}</Tag>;
  }

  /* Count-up renders the final value directly — animated counters would show
     false numbers at frame 0 (the live site's mid-count bug). */
  function CountUp({ to, prefix = '', suffix = '', decimals = 0, style }) {
    return <span style={style}>{prefix}{Number(to).toFixed(decimals)}{suffix}</span>;
  }

  /* Pointer tilt for the Case File panel. Base transform is the tilted state
     (visible at frame 0); pointer tracking is enhancement only, gated on
     hover-capable, motion-tolerant devices. */
  const TILT_BASE = 'perspective(1100px) rotateX(1.5deg) rotateY(-4deg)';
  function useTilt(max = 4) {
    const ref = useRef(null);
    const enabled = () => window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches;
    const onMouseMove = (e) => {
      const el = ref.current; if (!el || !enabled()) return;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = 'perspective(1100px) rotateX(' + (-y * max).toFixed(2) + 'deg) rotateY(' + (x * max).toFixed(2) + 'deg)';
    };
    const onMouseLeave = () => { if (ref.current) ref.current.style.transform = TILT_BASE; };
    return { ref, onMouseMove, onMouseLeave };
  }

  /* The "4D" depth field: a site-wide pointer-reactive 3D layer. A single
     throttled listener publishes the cursor position (−1..1 from viewport
     center) as CSS vars; .sifr-4d surfaces lean toward it and .sifr-parallax
     watermarks drift, so the whole page reads as one plane responding to the
     viewer over time. Base vars are 0 → everything sits flat and fully
     visible at frame 0 (safe under the frozen-animation preview). Gated to
     hover-capable, motion-tolerant devices; touch/reduced-motion stay flat. */
  function useDepthField() {
    useEffect(() => {
      if (!window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return;
      const root = document.documentElement;
      let raf = 0, mx = 0, my = 0;
      const apply = () => { raf = 0; root.style.setProperty('--sifr-mx', mx.toFixed(3)); root.style.setProperty('--sifr-my', my.toFixed(3)); };
      const onMove = (e) => {
        mx = (e.clientX / window.innerWidth - 0.5) * 2;
        my = (e.clientY / window.innerHeight - 0.5) * 2;
        if (!raf) raf = requestAnimationFrame(apply);
      };
      window.addEventListener('mousemove', onMove, { passive: true });
      return () => { window.removeEventListener('mousemove', onMove); if (raf) cancelAnimationFrame(raf); };
    }, []);
  }

  /* Inline conversion row — placed after each belief milestone so a formed
     "yes" is always bookable within a viewport. */
  function CTARow({ line, onNav, tone = 'paper' }) {
    const { Button } = prims();
    const inv = tone === 'ink';
    return (
      <div style={{ marginTop: 44, display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: 18, padding: '22px 24px', border: inv ? '1.5px solid var(--signal-500)' : '2px solid var(--ink-900)', borderRadius: 'var(--radius-3)', background: inv ? 'var(--ink-800)' : 'var(--paper-raised)', boxShadow: inv ? 'none' : 'var(--shadow-block-sm)' }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', color: inv ? 'var(--text-on-ink-muted)' : 'var(--ink-600)', textAlign: 'center' }}>{line}</span>
        <Button variant="primary" size="md" iconRight={<Arrow/>} onClick={() => onNav('cta')}>Book my free strategy call</Button>
      </div>
    );
  }

  /* ---------------------------------------------------------------- Header */
  function Header({ onNav }) {
    const { Button } = prims();
    const [scrolled, setScrolled] = useState(false);
    useEffect(() => {
      const f = () => setScrolled(window.scrollY > 24);
      window.addEventListener('scroll', f, { passive: true }); f();
      return () => window.removeEventListener('scroll', f);
    }, []);
    const links = [['Results', 'proof'], ['How it works', 'process'], ['Guarantee', 'guarantee'], ['FAQ', 'faq']];
    return (
      <header style={{ position: 'sticky', top: 0, zIndex: 50, background: scrolled ? 'rgba(250,250,247,0.96)' : 'rgba(250,250,247,0)', backdropFilter: scrolled ? 'blur(12px)' : 'none', WebkitBackdropFilter: scrolled ? 'blur(12px)' : 'none', borderBottom: '1.5px solid ' + (scrolled ? 'var(--border-hairline)' : 'transparent'), transition: 'background .3s, border-color .3s' }}>
        <div style={{ ...container, display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 72 }}>
          <a href="#top" onClick={(e)=>{e.preventDefault();onNav('top');}} style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
            <img src={MARK_INK} width="30" height="30" alt="sifr" />
            <span style={{ fontFamily: 'var(--font-display)', fontSize: 26, color: 'var(--ink-900)', letterSpacing: '.02em' }}>sifr</span>
          </a>
          <nav style={{ display: 'flex', alignItems: 'center', gap: 30 }} className="sifr-desktop-nav">
            {links.map(([l, id]) => (
              <a key={id} href={'#' + id} onClick={(e)=>{e.preventDefault();onNav(id);}} className="sifr-navlink" style={{ fontFamily: 'var(--font-sans)', fontSize: 14.5, fontWeight: 600, color: 'var(--ink-700)', textDecoration: 'none', whiteSpace: 'nowrap' }}>{l}</a>
            ))}
          </nav>
          <Button variant="primary" size="sm" iconRight={<Arrow/>} onClick={()=>onNav('cta')}>Book my free strategy call</Button>
        </div>
      </header>
    );
  }

  /* --------------------------------------------------------------- Marquee */
  function Marquee() {
    const items = ['$13.7M CLIENT REVENUE FROM $300K AD SPEND · 24 MONTHS', '$120K IN → $1,274,000 OUT · ONE CLIENT, ONE YEAR', '12.5× ROAS · ONE CLIENT ENGAGEMENT', '−87% LEAD COST · VS THAT CLIENT\'S PRIOR AGENCY', '27 LONG-TERM CLIENTS · 13 NICHES', 'DOUBLE YOUR ROI IN 90 DAYS — OR YOU DON\'T PAY', 'ZERO LONG CONTRACTS', 'SIFR MEANS ZERO'];
    const row = [...items, ...items];
    return (
      <div className="sifr-marquee-wrap" style={{ background: 'var(--ink-900)', borderTop: '1.5px solid var(--ink-900)', borderBottom: '1.5px solid var(--ink-900)', overflow: 'hidden', padding: '14px 0' }}>
        <ul className="sifr-visually-hidden">
          {items.map((t, i) => <li key={i}>{t}</li>)}
        </ul>
        <div className="sifr-marquee" aria-hidden="true" style={{ display: 'flex', gap: 0, whiteSpace: 'nowrap', width: 'max-content' }}>
          {row.map((t, i) => (
            <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: 24, paddingRight: 24 }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 700, letterSpacing: '.1em', color: 'var(--paper)' }}>{t}</span>
              <Sparkle size={11} color="var(--accent)" />
            </span>
          ))}
        </div>
      </div>
    );
  }

  /* ------------------------------------------------------------------ Hero */
  function Hero({ onNav }) {
    const { Button } = prims();
    const niches = ['DEALERSHIPS', 'HVAC', 'MORTGAGE', 'STUDIOS'];
    return (
      <section id="top" style={{ background: 'var(--paper)', paddingTop: 'clamp(2.5rem,6vw,5rem)', paddingBottom: 'clamp(3rem,6vw,5rem)', position: 'relative', overflow: 'hidden' }}>
        <div aria-hidden="true" style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(var(--ink-100) 1px, transparent 1px), linear-gradient(90deg, var(--ink-100) 1px, transparent 1px)', backgroundSize: '64px 64px', opacity: 0.5, maskImage: 'radial-gradient(120% 90% at 70% 10%, #000 30%, transparent 75%)', WebkitMaskImage: 'radial-gradient(120% 90% at 70% 10%, #000 30%, transparent 75%)' }} />
        <div style={{ ...container, position: 'relative', display: 'grid', gridTemplateColumns: 'minmax(0,1.1fr) minmax(0,0.9fr)', gap: 'clamp(2rem,5vw,4.5rem)', alignItems: 'center' }} className="sifr-hero-grid">
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700, letterSpacing: '.10em', textTransform: 'uppercase', color: 'var(--ink-600)', display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              <Sparkle size={12} color="var(--ink-900)" /> FOR DEALERSHIPS · HVAC · MORTGAGE · STUDIOS — HIGH-TICKET LEAD GEN, DONE FOR YOU
            </div>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.4rem,5.6vw,4.9rem)', lineHeight: 1.04, letterSpacing: '-0.01em', textTransform: 'uppercase', color: 'var(--ink-900)', margin: '16px 0 0' }}>
              $13.7M<br/>
              <span style={{ position: 'relative' }}><span style={{ position: 'relative', zIndex: 1 }}>in client revenue.</span><span aria-hidden="true" style={{ position: 'absolute', left: '-.04em', right: '-.04em', bottom: '.16em', height: '.24em', background: 'var(--accent)', zIndex: 0 }} /></span><br/>
              In 24 months.
            </h1>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700, letterSpacing: '.10em', textTransform: 'uppercase', color: 'var(--ink-600)', marginTop: 14 }}>
              Aggregate across sifr's high-ticket clients · from $300K in ad spend
            </div>
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--fs-body-lg)', lineHeight: 1.5, color: 'var(--ink-600)', maxWidth: '46ch', margin: '16px 0 0' }}>
              Ads don't fail — <strong style={{ color: 'var(--ink-900)' }}>pipelines leak.</strong> sifr seals the gap between click and close — <strong style={{ color: 'var(--ink-900)' }}>Meta ads, instant follow-up, and booked appointments, run by one accountable team.</strong>
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, marginTop: 22, alignItems: 'center' }}>
              <Button variant="primary" size="lg" iconRight={<Arrow/>} onClick={()=>onNav('cta')}>Book my free strategy call</Button>
              <Button variant="outline" size="lg" onClick={()=>onNav('proof')}>See the proof</Button>
            </div>
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: 15.5, lineHeight: 1.55, color: 'var(--ink-600)', maxWidth: '48ch', margin: '18px 0 0' }}>
              You close the deals. We fill the calendar.
            </p>
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: 15, lineHeight: 1.55, color: 'var(--ink-700)', maxWidth: '48ch', margin: '12px 0 0' }}>
              We didn't learn this in a boardroom. We learned it spending our own money to save our own HVAC company.
            </p>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', color: 'var(--ink-600)', marginTop: 14 }}>
              THE LEAK AUDIT · FREE · 20 MINUTES · WE FIND YOUR LEAK LIVE · YOU KEEP THE ZERO-LEAK TEARDOWN
            </div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginTop: 14, padding: '8px 14px', border: '1.5px solid var(--ink-900)', borderLeft: '5px solid var(--accent)', borderRadius: 'var(--radius-pill)', background: 'var(--paper-raised)', fontFamily: 'var(--font-sans)', fontSize: 13.5, fontWeight: 600, color: 'var(--ink-800)' }}>
              <Sparkle size={12} color="var(--ink-900)" />
              Backed by our 90-day guarantee: <strong style={{ color: 'var(--ink-900)' }}>double your ROI or you don't pay</strong>.
            </div>
            <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginTop: 22 }}>
              <span style={{ fontFamily: 'var(--font-sans)', fontSize: 13.5, color: 'var(--ink-600)', fontWeight: 500 }}><strong style={{ color: 'var(--ink-900)' }}>27 long-term clients</strong> across 13 niches. Zero long contracts. That's the retention plan: results.</span>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12 }}>
              {niches.map(n => (
                <span key={n} style={{ fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700, letterSpacing: '.1em', color: 'var(--ink-700)', border: '1.5px solid var(--ink-900)', borderRadius: 'var(--radius-pill)', padding: '5px 12px', background: 'var(--paper-raised)' }}>{n}</span>
              ))}
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700, letterSpacing: '.1em', color: 'var(--ink-600)', padding: '5px 2px' }}>+ 9 MORE NICHES</span>
            </div>
          </div>
          <CaseFile/>
        </div>
      </section>
    );
  }

  /* Case File panel — the flagship stat, framed honestly as a historical case
     (never as a fake "live" dashboard). Shows ONLY the $120K→$1,274,000
     engagement; 12.5×/−87% belong to a different engagement (see Proof). */
  function CaseFile() {
    const { Card, Badge } = prims();
    const tilt = useTilt(4);
    const bars = [22, 31, 28, 40, 55, 63, 78, 96];
    return (
      <div ref={tilt.ref} onMouseMove={tilt.onMouseMove} onMouseLeave={tilt.onMouseLeave}
        style={{ transform: TILT_BASE, transformStyle: 'preserve-3d', transition: 'transform .35s var(--ease-out)', willChange: 'transform' }}>
      <Card variant="block" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ background: 'var(--ink-900)', padding: '15px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700, letterSpacing: '.10em', textTransform: 'uppercase', color: 'var(--paper)' }}>One client, up close · 12 mo</span>
          <Badge variant="signal" size="sm">Verified on your call</Badge>
        </div>
        <div style={{ padding: 22 }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--ink-600)', marginBottom: 4 }}>One client · revenue generated</div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 46, color: 'var(--ink-900)', lineHeight: 1 }}>
            $1,274,000
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--ink-600)', marginTop: 4, letterSpacing: '.06em' }}>from $120,000 in ad spend · one year</div>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: 80, marginTop: 16 }}>
            {bars.map((h, i) => (
              <div key={i} style={{ flex: 1, height: h + '%', borderRadius: 3, background: i === bars.length - 1 ? 'var(--accent)' : 'var(--ink-200)', border: i === bars.length - 1 ? '1.5px solid var(--ink-900)' : 'none' }} />
            ))}
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--ink-600)', marginTop: 6, letterSpacing: '.08em', textTransform: 'uppercase' }}>Monthly revenue, indexed</div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 16, paddingTop: 16, borderTop: '1.5px solid var(--border-hairline)' }}>
            {[['In', '$120K'], ['Out', '$1.274M'], ['Timeline', '12 mo']].map(([k, v]) => (
              <div key={k}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--ink-600)' }}>{k}</div>
                <div style={{ fontFamily: 'var(--font-sans)', fontSize: 18, fontWeight: 800, color: 'var(--ink-900)' }}>{v}</div>
              </div>
            ))}
          </div>
        </div>
      </Card>
      </div>
    );
  }

  window.SifrShared = { prims, container, Arrow, Sparkle, Reveal, CountUp, CTARow, useTilt, useDepthField, TILT_BASE, MARK_INK, MARK_PAPER, BOOKING_URL, CLIENT_LOGIN_URL, CONTACT_EMAIL };
  window.SifrSite = Object.assign(window.SifrSite || {}, { Header, Marquee, Hero });
})();
