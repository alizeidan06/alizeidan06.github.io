/* sifr site — mid sections: Leak, Services, Machine, Compare, Proof, Filter, Testimonials. */
(function () {
  const S = window.SifrShared;
  const { prims, container, Sparkle, CTARow } = S;

  /* Oversized numbered section header */
  function SectionLabel({ n, kicker, title, tone = 'ink', max = 'none', center = false }) {
    const inv = tone === 'inverse';
    return (
      <div style={{ maxWidth: center ? 'none' : max, textAlign: center ? 'center' : 'left', margin: center ? '0 auto' : undefined }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, justifyContent: center ? 'center' : 'flex-start', marginBottom: 14 }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700, letterSpacing: '.10em', textTransform: 'uppercase', color: inv ? 'var(--signal-500)' : 'var(--ink-600)' }}>({n})</span>
          <span style={{ height: 1.5, width: 40, background: inv ? 'var(--border-on-ink)' : 'var(--ink-200)' }} />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700, letterSpacing: '.10em', textTransform: 'uppercase', color: inv ? 'var(--text-on-ink-muted)' : 'var(--ink-600)' }}>{kicker}</span>
        </div>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem,4.2vw,3.4rem)', lineHeight: 1.02, textTransform: 'uppercase', color: inv ? 'var(--paper)' : 'var(--ink-900)', margin: 0 }}>{title}</h2>
      </div>
    );
  }

  /* --------------------------------------------------------------- The leak */
  function Leak() {
    const leaks = [
      ['Leak #1 · The traffic leak', "Ads tuned for clicks, not buyers. You pay for tire-kickers, price-shoppers, and people who will never spend what your customers spend. The report says “great CTR.” Your sales floor says otherwise."],
      ['Leak #2 · The follow-up leak', "A real buyer fills out your form… and hears nothing for two days. High-ticket buyers don't wait — they call your competitor. No instant response, no nurture, no booking system. The lead didn't die. It leaked."],
      ['Leak #3 · The accountability leak', "Your agency runs the ads. Someone else owns the CRM. Nobody owns the outcome. When results tank, you get a PDF of impressions and a shrug: “the algorithm is learning.” Guesswork, invoiced monthly."],
    ];
    return (
      <section style={{ background: 'var(--ink-900)', padding: 'clamp(4rem,8vw,7rem) 0', color: 'var(--paper)', position: 'relative', overflow: 'hidden' }}>
        <div aria-hidden="true" className="sifr-parallax" style={{ position: 'absolute', left: '-4%', bottom: '-30%', width: 360, height: 360, background: 'var(--signal-500)', opacity: 0.07, clipPath: 'polygon(50% 0,62% 38%,100% 50%,62% 62%,50% 100%,38% 62%,0 50%,38% 38%)' }} />
        <div style={{ ...container, maxWidth: '980px', textAlign: 'center', position: 'relative' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700, letterSpacing: '.10em', textTransform: 'uppercase', color: 'var(--signal-500)' }}>The leak</div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem,4.6vw,3.6rem)', lineHeight: 1.02, textTransform: 'uppercase', margin: '16px 0 0', color: 'var(--paper)' }}>
            Every month, your ad budget springs the same three leaks. Your agency calls them <span style={{ color: 'var(--accent)' }}>"brand awareness."</span>
          </h2>
          <p style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--fs-body-lg)', lineHeight: 1.6, color: 'var(--text-on-ink-muted)', maxWidth: '58ch', margin: '22px auto 0' }}>
            Here's what nobody running your ads will say out loud: the money isn't disappearing. It's leaking — in three exact places between the click and the close. And the longer nobody's accountable for the whole pipeline, the longer each leak stays open and billing you.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: 16, marginTop: 40, textAlign: 'left' }}>
            {leaks.map(([t, d]) => (
              <div key={t} style={{ background: 'var(--ink-800)', border: '1.5px solid var(--border-on-ink)', borderRadius: 'var(--radius-3)', padding: 22 }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700, letterSpacing: '.10em', textTransform: 'uppercase', color: 'var(--signal-500)', marginBottom: 10 }}>{t}</div>
                <p style={{ fontFamily: 'var(--font-sans)', fontSize: 14.5, lineHeight: 1.55, color: 'var(--paper)', margin: 0 }}>{d}</p>
              </div>
            ))}
          </div>
          <p style={{ fontFamily: 'var(--font-sans)', fontSize: 16.5, lineHeight: 1.6, color: 'var(--paper)', maxWidth: '54ch', margin: '36px auto 0', fontWeight: 600 }}>
            We built sifr to do one thing: find every leak, plug every leak, and run the whole pipeline as one system — accountable to revenue and nothing else. It's in the name. <span style={{ color: 'var(--accent)' }}>sifr means zero.</span>
          </p>
        </div>
      </section>
    );
  }

  /* ------------------------------------------------------------- Services */
  function Services() {
    const { Card } = prims();
    const items = [
      ['01', 'High-ticket lead generation', "Meta ads engineered for one job: put qualified buyers in front of your sales team. Not clicks. Not “engagement.” People with the money and the intent to spend what your product costs.", 'RAN FOR: DEALERSHIPS · STUDIOS'],
      ['02', 'SaaS pipeline automation', "Speed wins high-ticket. We wire your CRM so every lead gets a response in minutes — automated follow-up, nurture, and appointment booking that runs while your competitors are still checking their inbox.", 'RAN FOR: HVAC · MORTGAGE'],
      ['03', 'Ruthless spend optimization', "Every dollar tracked from first click to closed deal. We cut what leaks, scale what converts, and show you the receipts. If a campaign can't prove it pays, it dies.", 'TRACKED: CLICK → CLOSE'],
      ['04', 'Done-for-you. All of it.', "Strategy, creative, targeting, funnel, automation, reporting — one team, one throat to choke. You do exactly one thing: close the appointments we book.", 'ONE ACCOUNTABLE TEAM'],
    ];
    return (
      <section id="services" style={{ background: 'var(--paper)', padding: 'clamp(4rem,8vw,7rem) 0' }}>
        <div style={container}>
          <div style={{ marginBottom: 48 }}>
            <SectionLabel n="01" kicker="What we run" title={<>One system. Zero leaks.<br/>A calendar full of buyers.</>} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(250px,1fr))', gap: 20 }}>
            {items.map(([n, t, d, tag]) => (
              <Card key={n} variant="block" interactive style={{ height: '100%', display: 'flex', flexDirection: 'column', boxSizing: 'border-box' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: 30, color: 'var(--ink-200)' }}>{n}</span>
                  <Sparkle size={16} color="var(--ink-900)" />
                </div>
                <h3 style={{ fontFamily: 'var(--font-sans)', fontSize: 19, fontWeight: 800, color: 'var(--ink-900)', margin: '0 0 8px', letterSpacing: '-.01em' }}>{t}</h3>
                <p style={{ fontFamily: 'var(--font-sans)', fontSize: 14.5, lineHeight: 1.55, color: 'var(--ink-600)', margin: '0 0 14px', flex: 1 }}>{d}</p>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700, letterSpacing: '.10em', textTransform: 'uppercase', color: 'var(--ink-600)', borderTop: '1.5px solid var(--border-hairline)', paddingTop: 12 }}>{tag}</div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    );
  }

  /* --------------------------------------------------- Machine (copy system) */
  function Machine({ onNav }) {
    const { Button, Card } = prims();
    const Arrow = S.Arrow;
    const loop = [
      ['Write', 'direct-response angles for your exact buyer'],
      ['Test', 'variants live against real spend'],
      ['Kill', 'losers cut before they leak budget'],
      ['Scale', 'winners get the budget they earned'],
    ];
    return (
      <section style={{ background: 'var(--paper-sunken)', padding: 'clamp(4rem,8vw,7rem) 0', borderTop: '1.5px solid var(--border-hairline)', borderBottom: '1.5px solid var(--border-hairline)' }}>
        <div style={container}>
          <Card variant="block" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0, padding: 0, overflow: 'hidden' }} className="sifr-writing">
            <div style={{ padding: 'clamp(28px,4vw,48px)' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700, letterSpacing: '.10em', textTransform: 'uppercase', color: 'var(--ink-600)' }}>Built into every account</div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.9rem,3.2vw,2.8rem)', lineHeight: 1.02, textTransform: 'uppercase', color: 'var(--ink-900)', margin: '14px 0 0' }}>Direct-response copy, written to sell — then tested until it proves it.</h2>
              <p style={{ fontFamily: 'var(--font-sans)', fontSize: 16.5, lineHeight: 1.6, color: 'var(--ink-600)', margin: '18px 0 0', maxWidth: '46ch' }}>
                Here's what that means: every sifr account runs on direct-response copy built for high-ticket buyers in your niche — hooks, angles, and follow-up sequences — backed by an AI-assisted testing system that generates variants, kills losers fast, and doubles down on what converts. You'll see the winning ads. You'll see why they won. And you'll see it in booked appointments, not screenshots.
              </p>
              <div style={{ marginTop: 26 }}>
                <Button variant="ink" size="md" iconRight={<Arrow/>} onClick={()=>onNav('cta')}>Book my free strategy call</Button>
              </div>
            </div>
            <div style={{ background: 'var(--ink-900)', padding: 'clamp(24px,3vw,36px)', alignSelf: 'stretch', display: 'flex', flexDirection: 'column', gap: 14, justifyContent: 'center' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700, letterSpacing: '.10em', textTransform: 'uppercase', color: 'var(--paper)' }}>sifr testing loop</div>
              {loop.map(([k, v]) => (
                <div key={k} style={{ background: 'var(--ink-800)', border: '1.5px solid var(--border-on-ink)', borderRadius: 10, padding: 16, display: 'flex', alignItems: 'baseline', gap: 12 }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--signal-500)', flex: 'none', width: 58 }}>{k}</span>
                  <span style={{ fontFamily: 'var(--font-sans)', fontSize: 15, lineHeight: 1.5, color: 'var(--paper)' }}>{v}</span>
                </div>
              ))}
            </div>
          </Card>
          <CTARow line={'This is the system your current agency calls "not our department"'} onNav={onNav} />
        </div>
      </section>
    );
  }

  /* --------------------------------------------------------------- Compare */
  function Compare({ onNav }) {
    const [expanded, setExpanded] = React.useState(false);
    const rows = [
      ['Lead quality', 'Clicks, tire-kickers, no-shows', 'Qualified buyers with money and intent', false],
      ['What they sell you', 'Reach, impressions, "brand awareness"', 'Booked appointments and revenue. Only.', false],
      ['Follow-up', '"Not our department"', 'Automated in minutes, wired into your CRM', true],
      ['Reporting', 'A monthly PDF of vanity metrics', 'Live numbers tied to closed deals', true],
      ['Accountability', 'Ads here, CRM there, blame everywhere', 'One team owns the entire pipeline', true],
      ['Contracts', '6–12 month lock-ins', 'Month to month. We re-earn it every 30 days.', false],
      ['Receipts', "Case studies you can't verify", '$120K → $1,274,000 for one client in one year — walked through, line by line, on your call', false],
    ];
    return (
      <section id="compare" style={{ background: 'var(--paper-sunken)', padding: 'clamp(4rem,8vw,7rem) 0', borderBottom: '1.5px solid var(--border-hairline)' }}>
        <div style={container}>
          <div style={{ marginBottom: 44 }}>
            <SectionLabel n="02" kicker="Us vs them" title={<>The difference shows up in your bank account.</>} center />
          </div>
          <div className={'sifr-cmp' + (expanded ? ' expanded' : '')} style={{ border: '2px solid var(--ink-900)', borderRadius: 'var(--radius-3)', overflow: 'hidden', background: 'var(--paper-raised)', boxShadow: 'var(--shadow-block)' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr 1fr' }} className="sifr-cmp-head">
              <div style={{ padding: '18px 22px', fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--ink-600)', display: 'flex', alignItems: 'center' }}>The difference</div>
              <div style={{ padding: '18px 22px', borderLeft: '1.5px solid var(--border-hairline)', textAlign: 'center', fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--ink-600)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Typical agency</div>
              <div style={{ padding: '18px 22px', background: 'var(--ink-900)', textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                <img src={S.MARK_PAPER} width="18" height="18" alt="" />
                <span style={{ fontFamily: 'var(--font-display)', fontSize: 20, color: 'var(--paper)' }}>sifr</span>
              </div>
            </div>
            {rows.map((r, i) => (
              <div key={i} className={'sifr-cmp-row' + (r[3] ? ' sifr-cmp-extra' : '')} style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr 1fr', borderTop: '1.5px solid var(--border-hairline)' }}>
                <div style={{ padding: '16px 22px', fontFamily: 'var(--font-sans)', fontSize: 14.5, fontWeight: 700, color: 'var(--ink-900)' }}>{r[0]}</div>
                <div style={{ padding: '16px 22px', borderLeft: '1.5px solid var(--border-hairline)', fontFamily: 'var(--font-sans)', fontSize: 14, color: 'var(--ink-600)', display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                  <span style={{ color: 'var(--negative)', fontWeight: 800, flex: 'none', lineHeight: 1.4 }}>✕</span><span>{r[1]}</span>
                </div>
                <div style={{ padding: '16px 22px', background: 'rgba(200,245,66,0.10)', fontFamily: 'var(--font-sans)', fontSize: 14, fontWeight: 600, color: 'var(--ink-900)', display: 'flex', gap: 10, alignItems: 'flex-start', borderLeft: '1.5px solid var(--border-hairline)' }}>
                  <Sparkle size={13} color="var(--ink-900)" /><span>{r[2]}</span>
                </div>
              </div>
            ))}
            <button className="sifr-cmp-more" onClick={()=>setExpanded(!expanded)} style={{ all: 'unset', cursor: 'pointer', boxSizing: 'border-box', width: '100%', padding: '14px 22px', borderTop: '1.5px solid var(--border-hairline)', fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--ink-700)', textAlign: 'center' }}>
              {expanded ? '− Show fewer' : '+ 3 more differences'}
            </button>
          </div>
          <CTARow line="Stop paying for the left column." onNav={onNav} />
        </div>
      </section>
    );
  }

  /* ---------------------------------------------------------------- Proof */
  function Proof() {
    const { Card, Badge } = prims();
    /* Anton renders × and % as small/thin glyphs; set units in sized sans so
       they read at the same visual weight as the Anton digits. */
    const renderFig = (fig) => [...fig].map((ch, i) =>
      (ch === '×' || ch === '%')
        ? <span key={i} style={{ fontFamily: 'var(--font-sans)', fontWeight: 800, fontSize: '0.5em', verticalAlign: '0.28em', marginLeft: '0.02em' }}>{ch}</span>
        : <span key={i}>{ch}</span>
    );
    const stats = [
      { fig: '$13.7M', l: 'Total client revenue · from $300K ad spend · across clients · 24 months', acc: true },
      { fig: '$1.27M', l: 'ReadyMotors · from $120K ad spend · one year' },
      { fig: '12.5×', l: 'One client engagement · return on ad spend' },
      { fig: '−87%', l: 'Lead-cost reduction · vs that client\'s prior agency' },
      { fig: '27', l: 'Long-term clients across 13 niches' },
    ];
    return (
      <section id="proof" style={{ background: 'var(--paper)', padding: 'clamp(4rem,8vw,7rem) 0' }}>
        <div style={container}>
          <div style={{ marginBottom: 44 }}>
            <SectionLabel n="03" kicker="The proof" title={<>Numbers, not adjectives.</>} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(170px,1fr))', gap: 28, marginBottom: 44 }}>
            {stats.map((st, i) => (
              <div key={i} style={{ borderTop: '2px solid var(--ink-900)', paddingTop: 16 }}>
                <div style={{ display: 'inline-block' }}>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.75rem,5vw,4rem)', lineHeight: 0.9, color: 'var(--ink-900)' }}>{renderFig(st.fig)}</div>
                  {st.acc && <div aria-hidden="true" style={{ height: 6, background: 'var(--accent)', marginTop: 6 }} />}
                </div>
                <div style={{ fontFamily: 'var(--font-sans)', fontSize: 12.5, fontWeight: 700, letterSpacing: '.01em', color: 'var(--ink-600)', marginTop: 10, maxWidth: '26ch' }}>{st.l}</div>
              </div>
            ))}
          </div>
          <div style={{ fontFamily: 'var(--font-sans)', fontSize: 13.5, fontWeight: 500, lineHeight: 1.6, color: 'var(--ink-600)', margin: '-24px 0 44px', maxWidth: '68ch' }}>
            Here's the part most agencies blur: these are different clients, engagements, and scales — not one account divided four ways. $13.7M is our total across all clients over 24 months; $1.27M is one client's single best year; 12.5× and −87% are standout individual results. Every figure, walked through on your call.
          </div>
          <Card variant="ink" style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 40, alignItems: 'center' }} className="sifr-case">
            <div>
              <Badge variant="signal" size="sm">Case study · ReadyMotors</Badge>
              <p style={{ fontFamily: 'var(--font-sans)', fontSize: 'clamp(1.25rem,2vw,1.6rem)', lineHeight: 1.35, fontWeight: 600, color: 'var(--paper)', margin: '18px 0 0' }}>
                Moe's dealership put $120K into ads over 12 months and tracked $1,274,000 in revenue after the ad-to-appointment pipeline was rebuilt end to end.
              </p>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', color: 'var(--text-on-ink-muted)', marginTop: 18 }}>— Moe El-Serji, Owner · ReadyMotors</div>
            </div>
            <div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
                {[['$120K', 'Ad spend · 12 months'], ['$1,274,000', 'Revenue · same 12 months'], ['ZERO', 'Long-term contract required'], ['1', 'Accountable team, end to end']].map(([v, l]) => (
                  <div key={l}>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: 26, color: 'var(--paper)', lineHeight: 1 }}>{v}</div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', color: 'var(--text-on-ink-muted)', marginTop: 6 }}>{l}</div>
                  </div>
                ))}
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', color: 'var(--signal-500)', marginTop: 18, paddingTop: 14, borderTop: '1.5px solid var(--border-on-ink)' }}>
                Figures from the ad account and CRM. We'll walk you through them on your call.
              </div>
            </div>
          </Card>
        </div>
      </section>
    );
  }

  /* --------------------------------------------------------------- Filter */
  function Filter({ onNav }) {
    const yes = [
      'You sell something high-ticket — a customer is worth four figures or more to you.',
      "You're already spending on ads (or funded and ready to) and you suspect half of it leaks.",
      'You have someone to pick up the phone when booked appointments start landing.',
      "You want revenue reports, not reach reports — and you'll hold us to that standard.",
    ];
    const no = [
      "You're pre-revenue, or a new customer is worth less than a car payment.",
      'You want "brand awareness," followers, or a prettier feed.',
      'You need six committee meetings to make a business decision.',
      "You're shopping for the cheapest vendor. We're the accountable one. Different aisle.",
    ];
    return (
      <section style={{ background: 'var(--paper-sunken)', padding: 'clamp(4rem,8vw,7rem) 0', borderTop: '1.5px solid var(--border-hairline)', borderBottom: '1.5px solid var(--border-hairline)' }}>
        <div style={container}>
          <div style={{ marginBottom: 44 }}>
            <SectionLabel n="04" kicker="Who we take" title={<>We're selective.<br/>Here's the filter.</>} center />
          </div>
          <div className="sifr-filter-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
            <div className="sifr-4d" style={{ border: '2px solid var(--ink-900)', borderRadius: 'var(--radius-3)', background: 'var(--paper-raised)', boxShadow: 'var(--shadow-block)', padding: 'clamp(22px,3vw,34px)' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700, letterSpacing: '.10em', textTransform: 'uppercase', color: 'var(--ink-900)', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 10 }}><Sparkle size={13} color="var(--ink-900)"/> This is for you if</div>
              {yes.map((t, i) => (
                <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', padding: '12px 0', borderTop: i ? '1.5px solid var(--border-hairline)' : 'none' }}>
                  <span style={{ marginTop: 4 }}><Sparkle size={12} color="var(--ink-900)" /></span>
                  <span style={{ fontFamily: 'var(--font-sans)', fontSize: 15, lineHeight: 1.5, color: 'var(--ink-700)', fontWeight: 500 }}>{t}</span>
                </div>
              ))}
            </div>
            <div className="sifr-4d" style={{ border: '2px solid var(--ink-900)', borderRadius: 'var(--radius-3)', background: 'var(--ink-900)', padding: 'clamp(22px,3vw,34px)' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700, letterSpacing: '.10em', textTransform: 'uppercase', color: 'var(--paper)', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 10 }}><span style={{ color: 'var(--negative)', fontWeight: 800 }}>✕</span> This is not for you if</div>
              {no.map((t, i) => (
                <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', padding: '12px 0', borderTop: i ? '1.5px solid var(--border-on-ink)' : 'none' }}>
                  <span style={{ color: 'var(--negative)', fontWeight: 800, flex: 'none', fontFamily: 'var(--font-sans)' }}>✕</span>
                  <span style={{ fontFamily: 'var(--font-sans)', fontSize: 15, lineHeight: 1.5, color: 'var(--text-on-ink-muted)', fontWeight: 500 }}>{t}</span>
                </div>
              ))}
            </div>
          </div>
          <CTARow line="Cleared the list? Book the call. If not, we've saved us both twenty minutes." onNav={onNav} />
        </div>
      </section>
    );
  }

  /* ----------------------------------------------------------- Testimonials */
  function Testimonials({ onNav }) {
    const featured = {
      q: <>"Three agencies before sifr, and every one of them sold us 'leads' that never showed up. sifr rebuilt the whole thing — the ads, the follow-up, the booking. My sales floor stopped chasing ghosts and started working a full calendar. <strong>Best stretch of months in this dealership's history.</strong>"</>,
      name: 'Moe El-Serji', role: 'Owner · ReadyMotors', ini: 'ME',
    };
    const items = [
      [<>"Everyone promises HVAC guys cheap leads. Then the 'leads' are renters, price-shoppers, or nobody at all. sifr sent us homeowners with real jobs that needed doing — and the follow-up system books them before they can call around. My techs stopped burning drive time, and <strong>my close rate finally makes sense</strong>."</>, 'Charlie', 'Owner · CK Heating & Cooling', 'CK'],
      [<>"I didn't think Meta ads could work for a studio — I'd tried, and it was money down the drain. sifr found the exact artists who take their sound seriously and can afford to invest in it. I went from chasing clients in my DMs to <strong>a booked-out calendar</strong>."</>, 'Deflare', 'Deflare Studios', 'DS'],
      [<>"Mortgage leads are the most expensive and the most flaky in the game. sifr cut the waste out of my spend, and the leads actually pick up the phone. <strong>My closers spend the day closing now</strong> — not dialing dead numbers."</>, 'Abbas', 'Abbas Mortgages', 'AM'],
      [<>"Luxury buyers don't click ads that look like ads — most agencies never figure that out. sifr got it immediately. The people walking into my showroom now are serious: right car, right money, ready to move. <strong>We've had record months since bringing them on.</strong>"</>, 'Nick', 'Owner · Rev Motors', 'RM'],
    ];
    const Avatar = ({ ini }) => (
      <span style={{ width: 38, height: 38, borderRadius: '50%', background: 'var(--ink-700)', color: 'var(--paper)', display: 'grid', placeItems: 'center', fontFamily: 'var(--font-sans)', fontWeight: 800, fontSize: 13, border: '1.5px solid var(--border-on-ink)', flex: 'none' }}>{ini}</span>
    );
    const chips = ['AUTO', 'HVAC', 'MORTGAGE', 'STUDIO', 'LUXURY'];
    return (
      <section style={{ background: 'var(--ink-900)', padding: 'clamp(4rem,8vw,7rem) 0' }}>
        <div style={container}>
          <div style={{ marginBottom: 24 }}>
            <SectionLabel n="05" kicker="Client results" title={<>Don't take our word.<br/>Take theirs.</>} tone="inverse" />
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 28 }}>
            {chips.map(c => (
              <span key={c} style={{ fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700, letterSpacing: '.1em', color: 'var(--paper)', border: '1.5px solid var(--border-on-ink)', borderRadius: 'var(--radius-pill)', padding: '5px 12px' }}>{c}</span>
            ))}
          </div>
          <div className="sifr-4d" style={{ background: 'var(--ink-800)', border: '1.5px solid var(--border-on-ink)', borderRadius: 'var(--radius-3)', padding: 'clamp(24px,3.5vw,40px)', marginBottom: 20 }}>
            <div style={{ fontFamily: 'var(--font-mono)', color: 'var(--signal-500)', fontSize: 12, fontWeight: 700, letterSpacing: '.10em', textTransform: 'uppercase', marginBottom: 14 }}>Client words</div>
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: 'clamp(1.1rem,1.8vw,1.35rem)', lineHeight: 1.5, color: 'var(--paper)', margin: 0, fontWeight: 500, maxWidth: '75ch' }}>{featured.q}</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 20 }}>
              <Avatar ini={featured.ini} />
              <div>
                <div style={{ fontFamily: 'var(--font-sans)', fontSize: 14, fontWeight: 800, color: 'var(--paper)' }}>{featured.name}</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase', color: 'var(--text-on-ink-muted)' }}>{featured.role}</div>
              </div>
            </div>
          </div>
          <div className="sifr-t-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0,1fr))', gap: 20 }}>
            {items.map(([q, name, role, ini], i) => (
              <div key={i} className="sifr-4d" style={{ background: 'var(--ink-800)', border: '1.5px solid var(--border-on-ink)', borderRadius: 'var(--radius-3)', padding: 26, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 20, boxSizing: 'border-box' }}>
                <div>
                  <div style={{ fontFamily: 'var(--font-mono)', color: 'var(--signal-500)', fontSize: 12, fontWeight: 700, letterSpacing: '.10em', textTransform: 'uppercase', marginBottom: 14 }}>Owner feedback</div>
                  <p style={{ fontFamily: 'var(--font-sans)', fontSize: 16, lineHeight: 1.5, color: 'var(--paper)', margin: 0, fontWeight: 500 }}>{q}</p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <Avatar ini={ini} />
                  <div>
                    <div style={{ fontFamily: 'var(--font-sans)', fontSize: 14, fontWeight: 800, color: 'var(--paper)' }}>{name}</div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase', color: 'var(--text-on-ink-muted)' }}>{role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <CTARow line="27 clients stayed. Find out why." onNav={onNav} tone="ink" />
        </div>
      </section>
    );
  }

  window.SifrSite = Object.assign(window.SifrSite || {}, { SectionLabel, Leak, Services, Machine, Compare, Proof, Filter, Testimonials });
})();
