/* sifr site — end sections: Founders, Process, Guarantee, FAQ, CTA, Footer, MobileCTA, App. */
(function () {
  const { useState } = React;
  const S = window.SifrShared;
  const { prims, container, Arrow, Sparkle, CTARow, BOOKING_URL, CLIENT_LOGIN_URL, CONTACT_EMAIL } = S;
  const SectionLabel = (p) => (window.SifrSite.SectionLabel ? window.SifrSite.SectionLabel(p) : null);

  /* ------------------------------------------------------------- Founders */
  function Founders() {
    const creds = ['10+ YRS IN SALES', '27 CLIENTS', '13 NICHES', 'FOUNDER-RUN ACCOUNTS'];
    return (
      <section style={{ background: 'var(--paper)', padding: 'clamp(4rem,8vw,7rem) 0' }}>
        <div style={container}>
          <div className="sifr-founders" style={{ display: 'grid', gridTemplateColumns: '0.8fr 1.2fr', gap: 'clamp(2rem,5vw,4rem)', alignItems: 'center' }}>
            {/* OWNER: replace this duotone placeholder with a real photo of Mustafa & Ali
                (hard 2px ink border + block shadow). Section stays out of the nav until then. */}
            <div style={{ border: '2px solid var(--ink-900)', borderRadius: 'var(--radius-3)', boxShadow: 'var(--shadow-block)', background: 'var(--ink-900)', aspectRatio: '4 / 5', display: 'grid', placeItems: 'center', position: 'relative', overflow: 'hidden' }}>
              <div aria-hidden="true" style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(var(--ink-800) 1px, transparent 1px), linear-gradient(90deg, var(--ink-800) 1px, transparent 1px)', backgroundSize: '32px 32px', opacity: 0.5 }} />
              <div style={{ textAlign: 'center', position: 'relative', padding: 24 }}>
                <img src={S.MARK_PAPER} width="64" height="64" alt="" style={{ opacity: 0.95 }} />
                <div style={{ fontFamily: 'var(--font-sans)', fontSize: 16, fontWeight: 800, color: 'var(--paper)', marginTop: 18 }}>Mustafa &amp; Ali Zeidan</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700, letterSpacing: '.10em', textTransform: 'uppercase', color: 'var(--signal-500)', marginTop: 10 }}>Founder-run accounts</div>
              </div>
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700, letterSpacing: '.10em', textTransform: 'uppercase', color: 'var(--ink-600)' }}>Meet the founders</div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem,4vw,3.2rem)', lineHeight: 1.02, textTransform: 'uppercase', color: 'var(--ink-900)', margin: '14px 0 0' }}>Built from the trenches. Not a boardroom.</h2>
              <p style={{ fontFamily: 'var(--font-sans)', fontSize: 16.5, lineHeight: 1.6, color: 'var(--ink-600)', margin: '18px 0 0', maxWidth: '52ch' }}>
                We're two brothers — Mustafa and Ali. Ten years in high-ticket sales, and one HVAC company we started with almost nothing. To keep the trucks running we needed customers, so we taught ourselves Meta ads and spent our own money to get them. The ads worked. Leads came in. And the revenue barely moved. So we did what everyone does — spent more, tested more, blamed the creative, blamed the algorithm, blamed ourselves.
              </p>
              <p style={{ fontFamily: 'var(--font-sans)', fontSize: 16.5, lineHeight: 1.6, color: 'var(--ink-600)', margin: '14px 0 0', maxWidth: '52ch' }}>
                Then we actually watched what happened <em>after</em> the click. The leads were just sitting there — nobody called them back fast enough, follow-up was a sticky note, appointments never got booked. The ads weren't failing at all. The money was pouring out of the gap between the click and the close. It was never an ads problem. It was a leak. So we stopped buying more leads and started sealing the pipeline — instant follow-up, a CRM that actually ran, appointments booked before the lead cooled. Same ad spend. A different business. We'd built the <strong style={{ color: 'var(--ink-900)' }}>Zero-Leak Pipeline</strong>, and it worked in our own company before it ever touched a client's.
              </p>
              <p style={{ fontFamily: 'var(--font-sans)', fontSize: 16.5, lineHeight: 1.6, color: 'var(--ink-600)', margin: '14px 0 0', maxWidth: '52ch' }}>
                Then we ran it for other high-ticket operators — dealerships, mortgage brokers, a recording studio, luxury auto. Across those clients, $300K of ad spend became $13.7M in revenue over 24 months, and 27 of them stayed long-term across 13 niches — on zero long contracts. That's why sifr isn't an ad agency. We're the team that finds the leak and seals it — and we still run every account ourselves, because we learned this with our own money on the line.
              </p>
              <p style={{ fontFamily: 'var(--font-sans)', fontSize: 16.5, lineHeight: 1.6, color: 'var(--ink-900)', margin: '18px 0 0', maxWidth: '52ch', fontWeight: 700 }}>
                We answer the strategy calls ourselves.
              </p>
              <p style={{ fontFamily: 'var(--font-sans)', fontSize: 15.5, lineHeight: 1.55, color: 'var(--ink-700)', margin: '10px 0 0', maxWidth: '52ch' }}>
                When we say "double your ROI in 90 days or you don't pay," it's the same bet we once made on ourselves.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 22 }}>
                {creds.map(c => (
                  <span key={c} style={{ fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700, letterSpacing: '.1em', color: 'var(--ink-700)', border: '1.5px solid var(--ink-900)', borderRadius: 'var(--radius-pill)', padding: '5px 12px' }}>{c}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  /* -------------------------------------------------------------- Process */
  function Process() {
    const steps = [
      ['The Leak Audit', 'Your free 20-minute call, live on your numbers. We find where your pipeline leaks — targeting, follow-up, booking, tracking — and map exactly what a Zero-Leak Pipeline looks like for your business. No pitch deck. No pressure. You keep the Zero-Leak Teardown whether we ever speak again.'],
      ['The Rebuild', 'First 30 days: new ads built for buyers, not clicks. Your CRM wired for follow-up in minutes and automatic appointment booking. Every lead tracked from first impression to closed deal — the baseline our double-your-ROI guarantee is measured against.'],
      ['The Compounding', 'Ongoing, month to month. Budget flows only to what provably converts; what leaks, dies. You get reporting on qualified appointments and revenue — never impressions — and we re-earn the engagement every 30 days. No lock-in.'],
    ];
    return (
      <section id="process" style={{ background: 'var(--paper-sunken)', padding: 'clamp(4rem,8vw,7rem) 0', borderTop: '1.5px solid var(--border-hairline)', borderBottom: '1.5px solid var(--border-hairline)' }}>
        <div style={container}>
          <div style={{ marginBottom: 44 }}>
            <SectionLabel n="06" kicker="How it works" title={<>Three steps to a pipeline that doesn't leak.</>} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: 0, borderTop: '2px solid var(--ink-900)' }} className="sifr-steps">
            {steps.map(([t, d], i) => (
              <div key={t} style={{ padding: '28px 28px 28px 0', borderRight: i < 2 ? '1.5px solid var(--border-hairline)' : 'none', paddingLeft: i > 0 ? 28 : 0, height: '100%' }} className="sifr-step">
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: 26, color: 'var(--ink-900)' }}>0{i + 1}</span>
                  <Sparkle size={14} color="var(--ink-900)" />
                </div>
                <h3 style={{ fontFamily: 'var(--font-sans)', fontSize: 20, fontWeight: 800, color: 'var(--ink-900)', margin: '0 0 8px' }}>{t}</h3>
                <p style={{ fontFamily: 'var(--font-sans)', fontSize: 15, lineHeight: 1.55, color: 'var(--ink-600)', margin: 0 }}>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  /* ------------------------------------------------------------ Guarantee */
  function Guarantee({ onNav }) {
    const { Button } = prims();
    return (
      <section id="guarantee" style={{ background: 'var(--paper)', padding: 'clamp(4rem,8vw,7rem) 0' }}>
        <div style={container}>
          <div style={{ background: 'var(--accent)', border: '2px solid var(--ink-900)', borderRadius: 'var(--radius-3)', boxShadow: 'var(--shadow-block)', padding: 'clamp(28px,4vw,52px)', display: 'grid', gridTemplateColumns: 'auto 1fr auto', gap: 'clamp(20px,4vw,44px)', alignItems: 'center' }} className="sifr-guarantee">
            <div style={{ width: 96, height: 96, flex: 'none', display: 'grid', placeItems: 'center', background: 'var(--ink-900)', borderRadius: '50%' }} className="sifr-guarantee-badge">
              <Sparkle size={44} color="var(--accent)" spin />
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700, letterSpacing: '.10em', textTransform: 'uppercase', color: 'var(--signal-ink)', marginBottom: 10 }}>The sifr guarantee</div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.85rem,3.4vw,2.85rem)', lineHeight: 1.02, textTransform: 'uppercase', color: 'var(--signal-ink)', margin: 0 }}>
                We'll double your ROI in 90 days. Or you don't pay.
              </h2>
              <p style={{ fontFamily: 'var(--font-sans)', fontSize: 16, lineHeight: 1.55, color: 'var(--signal-ink)', margin: '14px 0 0', maxWidth: '58ch' }}>
                Here's the promise, in writing. On day one we set your baseline — the return you're getting on every dollar of ad spend today, straight from your ad account and CRM. If we haven't doubled it within 90 days — 30 to rebuild the pipeline, 60 to let it compound — you pay nothing for that month, you keep everything we built (the ads, the funnel, the automations), and you walk. No long contracts. We can offer this because we're not guessing with your money, and because we're month to month we have to re-earn your business every 30 days anyway. The risk sits with us. The upside sits with you.
              </p>
            </div>
            <div className="sifr-guarantee-cta">
              <Button variant="ink" size="lg" iconRight={<Arrow/>} onClick={()=>onNav('cta')}>Book my free strategy call</Button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  /* ------------------------------------------------------------------- FAQ */
  function FAQ({ onNav }) {
    const qs = [
      ['Who do you work with — and who do you turn away?', "We work exclusively with high-ticket businesses: car dealerships, HVAC companies, mortgage brokers, studios, and similar operations where a single new customer is worth serious money. We turn away more than we take: if your average sale is small, if you have no one to answer the phone when appointments come in, or if you want a logo refresh instead of a pipeline — we're not your team, and we'll tell you that on the call instead of taking your money."],
      ["I've been burned by an agency before. Why is this different?", "Probably by an agency that ran your ads, owned none of the outcome, and mailed you a PDF of impressions. That model is the leak. Here's the difference: we run the entire pipeline — ads, follow-up automation, appointment booking — as one accountable system, tracked from click to closed deal. Then we back it two ways your last agency wouldn't: a 90-day guarantee to double your ROI — or you don't pay — and month-to-month terms so we have to re-earn the engagement every 30 days. One client turned $120,000 of ad spend into $1,274,000 in a year on this model. We'll show you how, line by line, on the call."],
      ["You're a small team. Can you actually handle my account?", "Deliberately small — and that's exactly why it works. The people who built the systems behind our numbers are the people running your account. No juniors learning on your budget, no account manager relaying messages. The trade-off is honest: we can only run a fixed number of accounts at once, so when the roster is full, we close the calendar and run a waitlist. Small is the feature. It's also the scarcity — neither is manufactured."],
      ['How much ad spend do I need?', "You need a budget that fits your market and your customer value — high-ticket math is forgiving, because a handful of closed deals can carry an entire month of spend. On the call we'll tell you the realistic number for your niche, and if your budget genuinely can't support the system yet, we'll say exactly that and tell you what to do in the meantime. We'd rather lose the deal than take money a pipeline can't pay back."],
      ['Will this work in my niche?', "We've built pipelines in 13 different niches — dealerships, HVAC, mortgages, studios, and more. The system transfers because high-ticket buyer psychology transfers; the targeting, creative, and follow-up get rebuilt for your market. The honest answer for YOUR niche takes one call, and if it's a no, you'll hear it from us first — free, in the first ten minutes."],
      ['What actually happens on the free strategy call?', "Twenty minutes, three parts. First: your numbers — where leads come from now, what they cost, what closes. Second: the leak audit — we show you exactly where money is escaping between click and close. Third: the map — what a Zero-Leak Pipeline looks like for your business. If we can help, we'll say how. If we can't, we'll say that. Either way, the teardown is yours to keep."],
      ['Do you lock me into a contract?', "No. Month to month, always. Add the guarantee — we double your ROI in 90 days or you don't pay, and you keep everything we build — and the risk of trying us rounds to zero. Fitting, given the name. 27 clients have stayed long-term anyway. That's the retention plan: results."],
    ];
    const [open, setOpen] = useState(0);
    return (
      <section id="faq" style={{ background: 'var(--paper)', padding: 'clamp(4rem,8vw,7rem) 0' }}>
        <div style={{ ...container, maxWidth: '880px' }}>
          <div style={{ marginBottom: 40 }}>
            <SectionLabel n="07" kicker="Objections, handled" title={<>You've got questions. Good.</>} center />
          </div>
          <div style={{ borderTop: '2px solid var(--ink-900)' }}>
            {qs.map(([q, a], i) => {
              const isOpen = open === i;
              return (
                <div key={i} style={{ borderBottom: '1.5px solid var(--border-hairline)' }}>
                  <button className="sifr-faq-btn" onClick={()=>setOpen(isOpen ? -1 : i)} style={{ all: 'unset', cursor: 'pointer', display: 'flex', width: '100%', boxSizing: 'border-box', alignItems: 'center', justifyContent: 'space-between', gap: 16, padding: '22px 4px', minHeight: 44 }}>
                    <span style={{ fontFamily: 'var(--font-sans)', fontSize: 'clamp(1.05rem,1.8vw,1.3rem)', fontWeight: 800, color: 'var(--ink-900)', letterSpacing: '-.01em' }}>{q}</span>
                    <span style={{ flex: 'none', width: 30, height: 30, borderRadius: '50%', border: '1.5px solid var(--ink-900)', display: 'grid', placeItems: 'center', background: isOpen ? 'var(--accent)' : 'transparent', transition: 'background .2s', fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 16, color: 'var(--ink-900)' }}>{isOpen ? '–' : '+'}</span>
                  </button>
                  <div style={{ display: 'grid', gridTemplateRows: isOpen ? '1fr' : '0fr', transition: 'grid-template-rows .35s var(--ease-out)' }}>
                    <div style={{ minHeight: 0, overflow: 'hidden' }}>
                      <p style={{ fontFamily: 'var(--font-sans)', fontSize: 16, lineHeight: 1.6, color: 'var(--ink-600)', margin: '0 0 24px', maxWidth: '68ch' }}>{a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div style={{ textAlign: 'center', marginTop: 28 }}>
            <a href="#cta" onClick={(e)=>{e.preventDefault();onNav('cta');}} style={{ fontFamily: 'var(--font-sans)', fontSize: 15, fontWeight: 700, color: 'var(--ink-900)', textDecoration: 'none', borderBottom: '2px solid var(--accent)' }}>Question we didn't answer? Ask it on the call →</a>
          </div>
        </div>
      </section>
    );
  }

  /* ------------------------------------------------------------------ CTA */
  function CTA() {
    const { Eyebrow, Input, Button } = prims();
    const [sent, setSent] = useState(false);
    const selectStyle = { fontFamily: 'var(--font-sans)', fontSize: 16, fontWeight: 500, color: 'var(--paper)', background: 'var(--surface-ink-raised)', padding: '0.8rem 1rem', border: '1.5px solid var(--border-on-ink)', borderRadius: 'var(--radius-2)', width: '100%', boxSizing: 'border-box', appearance: 'none', WebkitAppearance: 'none' };
    const labelStyle = { fontFamily: 'var(--font-mono)', fontSize: 'var(--fs-eyebrow)', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-on-ink-muted)', display: 'block', marginBottom: '0.45rem' };
    return (
      <section id="cta" style={{ background: 'var(--ink-900)', padding: 'clamp(4rem,8vw,7rem) 0', position: 'relative', overflow: 'hidden' }}>
        <div aria-hidden="true" className="sifr-parallax" style={{ position: 'absolute', right: '-6%', top: '-30%', width: 460, height: 460, background: 'var(--signal-500)', opacity: 0.10, clipPath: 'polygon(50% 0,62% 38%,100% 50%,62% 62%,50% 100%,38% 62%,0 50%,38% 38%)' }} />
        <div style={{ ...container, maxWidth: '1120px', position: 'relative' }} className="sifr-cta-layout">
          <div className="sifr-cta-copy">
            <Eyebrow tone="inverse">The Leak Audit</Eyebrow>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem,5.4vw,5rem)', lineHeight: 1.0, textTransform: 'uppercase', color: 'var(--paper)', margin: '14px 0 0' }}>
              Find the leak.<br/>And <span style={{ color: 'var(--accent)' }}>fill</span> your pipeline.
            </h2>
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--fs-body-lg)', lineHeight: 1.55, color: 'var(--text-on-ink-muted)', maxWidth: '42ch', margin: '20px 0 0' }}>
              Book the free 20-minute Leak Audit. We'll pull up your funnel, find where money leaks between click and close, and map the Zero-Leak Pipeline for your business.
            </p>
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: 15.5, lineHeight: 1.55, color: 'var(--ink-300)', maxWidth: '42ch', margin: '12px 0 0' }}>
              If we're not the right fit, we'll say so. You keep the teardown either way.
            </p>
          </div>
          <div className="sifr-cta-panel">
            {sent ? (
              <div style={{ display: 'inline-flex', alignItems: 'flex-start', gap: 12, background: 'var(--ink-800)', border: '1.5px solid var(--border-on-ink)', borderRadius: 12, padding: '20px 28px', maxWidth: '100%' }}>
                <Sparkle size={18} color="var(--accent)" />
                <span style={{ fontFamily: 'var(--font-sans)', fontSize: 16, fontWeight: 600, color: 'var(--paper)', textAlign: 'left' }}>
                  Calendar opened. If your browser blocked it, pick your time here:&nbsp;
                  <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent)', textDecoration: 'underline' }}>open the calendar →</a>
                  <br/><span style={{ color: 'var(--text-on-ink-muted)', fontSize: 13.5, fontWeight: 500 }}>Still stuck? Email us below and we'll send booking options manually.</span>
                </span>
              </div>
            ) : (
              <form onSubmit={(e)=>{e.preventDefault(); window.open(BOOKING_URL, '_blank', 'noopener,noreferrer'); setSent(true);}} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, textAlign: 'left' }} className="sifr-cta-form">
                <div style={{ gridColumn: '1 / -1', background: 'var(--ink-800)', border: '1.5px solid var(--border-on-ink)', borderRadius: 'var(--radius-2)', padding: '14px 16px', fontFamily: 'var(--font-sans)', fontSize: 14.5, lineHeight: 1.45, color: 'var(--text-on-ink-muted)' }}>
                  <strong style={{ color: 'var(--paper)' }}>Quick fit check:</strong> answer four fields, then the booking calendar opens. The full application lives inside the calendar widget.
                </div>
                <Input tone="inverse" label="First name" type="text" placeholder="First name" required />
                <Input tone="inverse" label="Business email" type="email" placeholder="you@company.com" required />
                <div style={{ width: '100%' }}>
                  <label style={labelStyle} htmlFor="cta-spend">Monthly ad spend</label>
                  <select id="cta-spend" required defaultValue="" style={selectStyle}>
                    <option value="" disabled>Select a range</option>
                    <option>Not spending yet</option>
                    <option>Under $5K</option>
                    <option>$5K–$20K</option>
                    <option>$20K+</option>
                  </select>
                </div>
                <div style={{ width: '100%' }}>
                  <label style={labelStyle} htmlFor="cta-worth">A new customer is worth…</label>
                  <select id="cta-worth" required defaultValue="" style={selectStyle}>
                    <option value="" disabled>Select a range</option>
                    <option>Under $1K</option>
                    <option>$1K–$5K</option>
                    <option>$5K–$25K</option>
                    <option>$25K+</option>
                  </select>
                </div>
                <div style={{ gridColumn: '1 / -1', marginTop: 6 }}>
                  <Button variant="primary" size="lg" type="submit" full iconRight={<Arrow/>}>Book my free strategy call</Button>
                </div>
              </form>
            )}
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', color: 'var(--ink-300)', marginTop: 18 }}>The Leak Audit · free · 20 minutes · no pitch · you keep the teardown</div>
            <div style={{ fontFamily: 'var(--font-sans)', fontSize: 14, color: 'var(--text-on-ink-muted)', marginTop: 12 }}>
              Prefer email? <a href={'mailto:' + CONTACT_EMAIL} style={{ color: 'var(--paper)', textDecoration: 'underline' }}>{CONTACT_EMAIL}</a>
            </div>
          </div>
        </div>
      </section>
    );
  }

  /* --------------------------------------------------------------- Footer */
  function Footer({ onNav }) {
    const { Button } = prims();
    const links = [['Results', 'proof'], ['How it works', 'process'], ['Guarantee', 'guarantee'], ['FAQ', 'faq']];
    return (
      <footer style={{ background: 'var(--ink-900)', borderTop: '1.5px solid var(--border-on-ink)', padding: 'clamp(2.5rem,5vw,4rem) 0 calc(clamp(2.5rem,5vw,4rem) + 72px)' }}>
        <div style={{ ...container }}>
          <div className="sifr-footer-grid" style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr', gap: 32, alignItems: 'start' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                <img src={S.MARK_PAPER} width="26" height="26" alt="sifr" />
                <span style={{ fontFamily: 'var(--font-display)', fontSize: 22, color: 'var(--paper)' }}>sifr</span>
              </div>
              <p style={{ fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: 1.55, color: 'var(--text-on-ink-muted)', margin: 0, maxWidth: '34ch' }}>
                sifr means zero. Zero leaks. Zero guesswork. Zero wasted ad spend.
              </p>
              <a href={'mailto:' + CONTACT_EMAIL} style={{ fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700, letterSpacing: '.06em', color: 'var(--paper)', textDecoration: 'none', display: 'inline-block', marginTop: 14 }}>{CONTACT_EMAIL}</a>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700, letterSpacing: '.10em', textTransform: 'uppercase', color: 'var(--ink-300)', marginBottom: 4 }}>Explore</div>
              {links.map(([l, id]) => (
                <a key={id} href={'#' + id} onClick={(e)=>{e.preventDefault();onNav(id);}} style={{ fontFamily: 'var(--font-sans)', fontSize: 14, fontWeight: 600, color: 'var(--text-on-ink-muted)', textDecoration: 'none' }}>{l}</a>
              ))}
              <a href={CLIENT_LOGIN_URL} target="_blank" rel="noopener noreferrer" style={{ fontFamily: 'var(--font-sans)', fontSize: 14, fontWeight: 600, color: 'var(--text-on-ink-muted)', textDecoration: 'none' }}>Client login</a>
            </div>
            <div style={{ border: '1.5px solid var(--border-on-ink)', borderRadius: 'var(--radius-3)', padding: 22 }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--signal-500)', marginBottom: 12 }}>Still scrolling? That's a yes.</div>
              <Button variant="primary" size="sm" full iconRight={<Arrow/>} onClick={()=>onNav('cta')}>Book my free strategy call</Button>
            </div>
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', color: 'var(--ink-300)', marginTop: 32, paddingTop: 20, borderTop: '1.5px solid var(--border-on-ink)' }}>© 2026 sifr · High-ticket lead generation, run end to end</div>
        </div>
      </footer>
    );
  }

  /* -------------------------------------------------------- Mobile CTA bar */
  function MobileCTA({ onNav }) {
    return (
      <div className="sifr-mobile-cta" style={{ position: 'fixed', left: 0, right: 0, bottom: 0, zIndex: 60, background: 'var(--paper)', borderTop: '1.5px solid var(--ink-900)', padding: '10px 16px calc(10px + env(safe-area-inset-bottom))' }}>
        <button onClick={()=>onNav('cta')} className="sifr-btn-3d" style={{ all: 'unset', boxSizing: 'border-box', cursor: 'pointer', width: '100%', textAlign: 'center', background: 'var(--accent)', color: 'var(--accent-on)', border: '2px solid var(--ink-900)', borderRadius: 'var(--radius-2)', padding: '13px', fontFamily: 'var(--font-sans)', fontWeight: 800, fontSize: 15.5, boxShadow: 'var(--shadow-block-sm)' }}>
          Book my free strategy call →
        </button>
      </div>
    );
  }

  /* ------------------------------------------------------------------ App */
  function App() {
    const K = window.SifrSite;
    S.useDepthField();
    const scrollTo = (id) => {
      const el = document.getElementById(id === 'top' ? 'top' : id);
      if (el) window.scrollTo({ top: id === 'top' ? 0 : el.getBoundingClientRect().top + window.scrollY - 92, behavior: 'smooth' });
    };
    return (
      <div style={{ background: 'var(--paper)' }}>
        <K.Header onNav={scrollTo} />
        <K.Hero onNav={scrollTo} />
        <K.Marquee />
        <K.Leak />
        <K.Services onNav={scrollTo} />
        <K.Machine onNav={scrollTo} />
        <K.Compare onNav={scrollTo} />
        <K.Proof onNav={scrollTo} />
        <K.Filter onNav={scrollTo} />
        <K.Testimonials onNav={scrollTo} />
        <K.Founders />
        <K.Process />
        <K.Guarantee onNav={scrollTo} />
        <K.FAQ onNav={scrollTo} />
        <K.CTA />
        <K.Footer onNav={scrollTo} />
        <K.MobileCTA onNav={scrollTo} />
      </div>
    );
  }

  window.SifrSite = Object.assign(window.SifrSite || {}, { Founders, Process, Guarantee, FAQ, CTA, Footer, MobileCTA, App });
})();
