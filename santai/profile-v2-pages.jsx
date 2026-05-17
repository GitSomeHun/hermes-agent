/* global React, Page, Photo, Motif, Logo, Wordmark, Cipher,
   IconPin, IconPhone, IconClock, IconIG, IconFB, IconWA, IconLeaf, IconMail, IconCake, IconCoffee */
// V2 · Heritage Navy — 7 pages
// Visual DNA: the brand bunting. Deep santai-blue field, white serif, italic
// cream sublines, orange location strip, botanical line-art at edges.

const TOTAL_V2 = 7;

// ──────────────── 01 · Cover — Bunting-inspired navy ────────────────
const V2Cover = () => (
  <div className="page page--blue" style={{ background: "var(--santai-blue)" }}>
    {/* fern line-art curving over the top, like the bunting */}
    <Motif name="fern" style={{ width: 460, top: -80, left: -120, opacity: 0.30, transform: "rotate(-20deg)" }} className="motif" invert />
    <Motif name="fern" style={{ width: 460, top: -80, right: -120, opacity: 0.30, transform: "scaleX(-1) rotate(-20deg)" }} className="motif" invert />
    <Motif name="coffee-branch" style={{ width: 380, bottom: -60, left: -100, opacity: 0.16, transform: "rotate(-20deg)" }} className="motif" invert />
    <Motif name="flower-rafflesia" style={{ width: 560, bottom: -200, right: -160, opacity: 0.22 }} className="motif" invert />

    <div className="page__inner" style={{ padding: 72, paddingTop: 64, paddingBottom: 32, justifyContent: "space-between", textAlign: "center" }}>
      {/* Top: edition mark */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", color: "var(--santai-cream-100)", textAlign: "left" }}>
        <div className="vtext" style={{ opacity: 0.7 }}>Brand Profile · Vol. 01 · 2026</div>
        <div style={{ fontFamily: "var(--font-serif-elegant)", fontStyle: "italic", fontSize: 12, color: "var(--santai-orange-300)", textAlign: "right", lineHeight: 1.5, letterSpacing: "0.04em" }}>
          A Company Profile<br/>
          <span style={{ opacity: 0.7 }}>Issue One · Heritage Edition</span>
        </div>
      </div>

      {/* Center: big circle logo + wordmark + tagline */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
        <Logo size={140} />

        <h1 className="dh dh--playfair" style={{ fontSize: 116, lineHeight: 0.92, color: "var(--santai-cream-100)", margin: "16px 0 0", letterSpacing: "-0.025em" }}>
          Santai<span style={{ color: "var(--santai-orange-300)" }}>.</span>
        </h1>
        <div style={{ fontFamily: "var(--font-serif)", fontWeight: 700, fontSize: 52, color: "var(--santai-cream-100)", letterSpacing: "0.18em", lineHeight: 1, marginTop: -8 }}>三代</div>

        <div className="dh--cormorant" style={{ fontFamily: "var(--font-serif-elegant)", fontStyle: "italic", fontSize: 26, color: "var(--santai-orange-300)", marginTop: 18, lineHeight: 1.2 }}>
          Rooted in Borneo. Deep roots, lasting bonds.
        </div>

        <div className="meaning-badge" style={{ color: "var(--santai-cream-100)", marginTop: 18, borderColor: "rgba(247,242,228,0.45)" }}>
          <span><span className="meaning-badge__lang" style={{ color: "var(--santai-orange-300)" }}>th</span>peace</span>
          <span className="meaning-badge__dot" />
          <span><span className="meaning-badge__lang" style={{ color: "var(--santai-orange-300)" }}>ms</span>chill</span>
          <span className="meaning-badge__dot" />
          <span><span className="meaning-badge__lang" style={{ color: "var(--santai-orange-300)" }}>cn</span>三代</span>
        </div>
      </div>

      {/* Bottom: orange location strip (this is the bunting signature) */}
      <div>
        <div style={{ background: "var(--santai-blue-900)", color: "var(--santai-orange-300)", padding: "14px 22px", display: "flex", alignItems: "center", gap: 14, borderRadius: 4, justifyContent: "center" }}>
          <span style={{ color: "var(--santai-orange)", fontSize: 14, lineHeight: 1 }}>●</span>
          <span style={{ fontFamily: "var(--font-display)", fontWeight: 600, letterSpacing: "0.18em", fontSize: 14, textTransform: "uppercase" }}>
            7TH FLOOR · MERITZ HOTEL · MIRI, SARAWAK
          </span>
        </div>
        <div style={{ marginTop: 14, display: "flex", justifyContent: "center", gap: 22, fontFamily: "var(--font-serif-elegant)", fontStyle: "italic", fontSize: 12, color: "var(--santai-cream-100)", opacity: 0.85 }}>
          <span style={{ display: "inline-flex", gap: 6, alignItems: "center" }}><IconFB w={12} /> SantaiSanDai</span>
          <span style={{ opacity: 0.5 }}>·</span>
          <span style={{ display: "inline-flex", gap: 6, alignItems: "center" }}><IconIG w={12} /> @santaisandai</span>
          <span style={{ opacity: 0.5 }}>·</span>
          <span>Est. 16.10.2025</span>
        </div>
      </div>
    </div>
  </div>
);

// ──────────────── 02 · Contents ────────────────
const V2Contents = () => (
  <Page tone="cream" section="Contents" pageNo={2} total={TOTAL_V2}>
    <Motif name="pitcher-plant" className="motif--corner-tr" opacity={0.13} />
    <div style={{ display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: 48, alignItems: "start", flex: 1 }}>
      <div>
        <Cipher n="00" color="var(--santai-brown-100)" />
        <div className="eyebrow" style={{ marginTop: -32, position: "relative" }}>A short company profile</div>
        <h2 className="dh dh--xl dh--playfair">What's inside.</h2>
        <p className="lede mt-16">
          Seven pages. Who we are, what we stand for, where to find us — and
          what's coming out of the kitchen.
        </p>

        <div className="info-card mt-24" style={{ background: "var(--santai-blue-900)", color: "var(--santai-cream-100)", borderColor: "transparent" }}>
          <div className="mini-head" style={{ color: "var(--santai-orange-300)", margin: 0 }}>The promise</div>
          <div style={{ fontFamily: "var(--font-serif-display)", fontStyle: "italic", fontWeight: 500, fontSize: 22, lineHeight: 1.25, marginTop: 6 }}>
            We don't just cook meals — we cook meanings.
          </div>
        </div>
      </div>

      <div>
        <div className="eyebrow">Contents</div>
        <div className="toc mt-16">
          {[
            ["I", "Cover", "", "01"],
            ["II", "Contents", "What's inside", "02"],
            ["III", "History & Overview", "A short story so far", "03"],
            ["IV", "Vision · Mission · Values", "What we live by", "04"],
            ["V", "Rooted in Borneo", "Cultural integration", "05"],
            ["VI", "The Venue", "Private rooms · terrace · the floor", "06"],
            ["VII", "Product Catalog", "Menu · peanuts · dumplings", "07"],
          ].map(([n, t, sub, p]) => (
            <div className="toc__row" key={n}>
              <div className="toc__num" style={{ fontFamily: "var(--font-serif-display)", fontStyle: "normal", fontWeight: 700 }}>{n}.</div>
              <div className="toc__title">{t}{sub && <small>{sub}</small>}</div>
              <div className="toc__page">{p}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </Page>
);

// ──────────────── 03 · History & Overview ────────────────
const V2History = () => (
  <Page tone="cream" section="I · History & Overview" pageNo={3} total={TOTAL_V2}>
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1.1fr", gap: 0, flex: 1, marginLeft: -56, marginRight: -56, marginBottom: -16 }}>
      {/* Navy panel on the left (bunting echo) */}
      <div style={{ background: "var(--santai-blue)", color: "var(--santai-cream-100)", padding: "48px 36px 48px 56px", position: "relative", overflow: "hidden" }}>
        <Motif name="fern" style={{ width: 320, top: -60, right: -90, opacity: 0.3, transform: "rotate(-15deg)" }} className="motif" invert />
        <Motif name="pitcher-plant" style={{ width: 260, bottom: -60, left: -60, opacity: 0.16 }} className="motif" invert />

        <div className="eyebrow" style={{ color: "var(--santai-orange-300)" }}>I · History &amp; Overview</div>
        <h2 className="dh dh--playfair" style={{ fontSize: 76, color: "var(--santai-cream-100)", lineHeight: 0.98 }}>
          A short story,<br/><em style={{ fontFamily: "var(--font-serif-elegant)", fontWeight: 500, color: "var(--santai-orange-300)" }}>still being written.</em>
        </h2>

        <div className="meaning-badge mt-24" style={{ color: "var(--santai-cream-100)", borderColor: "rgba(247,242,228,0.45)" }}>
          <span><span className="meaning-badge__lang" style={{ color: "var(--santai-orange-300)" }}>th</span>peace</span>
          <span className="meaning-badge__dot" />
          <span><span className="meaning-badge__lang" style={{ color: "var(--santai-orange-300)" }}>ms</span>chill</span>
          <span className="meaning-badge__dot" />
          <span><span className="meaning-badge__lang" style={{ color: "var(--santai-orange-300)" }}>cn</span>三代</span>
        </div>

        <div style={{ position: "absolute", bottom: 36, left: 56, right: 36, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, paddingTop: 18, borderTop: "1px solid rgba(247,242,228,0.25)" }}>
          <div>
            <div className="mini-head" style={{ color: "var(--santai-orange-300)", margin: 0 }}>Founded</div>
            <div style={{ fontFamily: "var(--font-serif)", fontWeight: 700, fontSize: 16, marginTop: 4 }}>16 October 2025</div>
          </div>
          <div>
            <div className="mini-head" style={{ color: "var(--santai-orange-300)", margin: 0 }}>Concept</div>
            <div style={{ fontFamily: "var(--font-serif)", fontWeight: 700, fontSize: 16, marginTop: 4 }}>Halal kopitiam,<br/>restaurant &amp; bar</div>
          </div>
        </div>
      </div>

      {/* Cream content panel */}
      <div style={{ padding: "48px 56px 48px 36px", display: "flex", flexDirection: "column", gap: 14 }}>
        <Photo tone="warm" style={{ height: 200, borderRadius: 12 }} label="dining hall · 7F Meritz" />

        <p style={{ fontFamily: "var(--font-serif-body)", fontSize: 13, lineHeight: 1.7, color: "var(--santai-brown-700)", margin: 0 }}>
          <strong style={{ fontFamily: "var(--font-serif)", color: "var(--santai-brown-900)" }}>Santai</strong> is a restaurant,
          kopitiam and bar on the 7th floor of Meritz Hotel, Miri. The name carries
          good vibes in three languages — <em>peace</em> in Thai, <em>chill</em> in
          Malay, and <em>三代</em> in Mandarin: three generations sharing one meal.
        </p>

        <p style={{ fontFamily: "var(--font-serif-body)", fontSize: 13, lineHeight: 1.7, color: "var(--santai-brown-500)", margin: 0 }}>
          We opened our doors on 16 October 2025 with a halal kitchen, a long marble
          bar, and a terrace facing the MIRI sign on Canada Hill. The food is rooted
          in Borneo. The welcome is universal.
        </p>

        <p style={{ fontFamily: "var(--font-serif-body)", fontSize: 13, lineHeight: 1.7, color: "var(--santai-brown-500)", margin: 0 }}>
          Every dish has a story — some inherited, some today's, some pointing forward.
          You may come for the food. We hope you stay for the stories.
        </p>

        <Photo tone="green" style={{ height: 110, borderRadius: 10, marginTop: 4 }} label="terrace · view to Canada Hill" />
      </div>
    </div>
  </Page>
);

// ──────────────── 04 · Vision · Mission · Values ────────────────
const V2Values = () => (
  <Page tone="navy" section="II · Vision · Mission · Values" pageNo={4} total={TOTAL_V2}>
    <Motif name="coffee-branch" className="motif--corner-tr" opacity={0.14} invert />
    <Motif name="flower-rafflesia" style={{ width: 340, bottom: -100, left: -100, opacity: 0.13 }} className="motif" invert />

    <div style={{ display: "grid", gridTemplateColumns: "120px 1fr", gap: 28, alignItems: "start" }}>
      <Cipher n="II" color="rgba(247,242,228,0.18)" />
      <div>
        <div className="eyebrow" style={{ color: "var(--santai-orange-300)" }}>Vision · Mission · Values</div>
        <h2 className="dh dh--xl dh--playfair" style={{ color: "var(--santai-cream-100)" }}>
          What we<br/><em style={{ fontFamily: "var(--font-serif-elegant)", fontWeight: 500, color: "var(--santai-orange-300)" }}>live by.</em>
        </h2>
      </div>
    </div>

    <div className="mt-24" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)" }}>
      <div className="vmv-col">
        <div className="vmv-col__roman">I.</div>
        <div className="vmv-col__label">Vision</div>
        <h3 className="vmv-col__title" style={{ color: "var(--santai-cream-100)" }}>A table that bridges yesterday, today &amp; tomorrow.</h3>
        <p style={{ fontFamily: "var(--font-serif-body)", fontSize: 12.5, lineHeight: 1.65, color: "rgba(247,242,228,0.78)", margin: 0 }}>
          Connecting people across race, culture and generation — all through
          food. A small restaurant carrying a big dream for Miri.
        </p>
      </div>
      <div className="vmv-col">
        <div className="vmv-col__roman">II.</div>
        <div className="vmv-col__label">Mission</div>
        <h3 className="vmv-col__title" style={{ color: "var(--santai-cream-100)" }}>Cook meanings, not just meals.</h3>
        <p style={{ fontFamily: "var(--font-serif-body)", fontSize: 12.5, lineHeight: 1.65, color: "rgba(247,242,228,0.78)", margin: 0 }}>
          Every plate carries a story — heirloom, today's craving, or a hint of
          what's coming next. Halal kitchen, warm room.
        </p>
      </div>
      <div className="vmv-col">
        <div className="vmv-col__roman">III.</div>
        <div className="vmv-col__label">Values</div>
        <h3 className="vmv-col__title" style={{ color: "var(--santai-cream-100)" }}>Move forward together. Celebrate the differences.</h3>
        <p style={{ fontFamily: "var(--font-serif-body)", fontSize: 12.5, lineHeight: 1.65, color: "rgba(247,242,228,0.78)", margin: 0 }}>
          The Sarawak way. Keep what works, adapt what doesn't, never serve a
          meal that argues with the room.
        </p>
      </div>
    </div>

    <div className="mt-24">
      <div className="mini-head" style={{ color: "var(--santai-orange-300)", marginBottom: 14 }}>How those values show up</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
        {[
          { t: "Halal first", sub: "Certified kitchen, universal welcome.", ic: <IconLeaf w={16} /> },
          { t: "Family-style", sub: "Plates that travel the table.", ic: <IconCake w={16} /> },
          { t: "Local hands", sub: "Sarawak suppliers, Borneo farms.", ic: <IconCoffee w={16} /> },
          { t: "Slow welcome", sub: "Santai means unhurried.", ic: <IconClock w={16} /> },
        ].map((v) => (
          <div key={v.t} style={{ padding: "16px 18px", background: "rgba(247,242,228,0.06)", border: "1px solid rgba(247,242,228,0.14)", borderRadius: 10 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, color: "var(--santai-orange-300)" }}>
              {v.ic}
              <div className="mini-head" style={{ margin: 0, color: "var(--santai-orange-300)" }}>{v.t}</div>
            </div>
            <div style={{ fontFamily: "var(--font-serif-body)", fontSize: 12, lineHeight: 1.55, color: "rgba(247,242,228,0.75)", marginTop: 6 }}>{v.sub}</div>
          </div>
        ))}
      </div>
    </div>

    <div className="mt-16" style={{ background: "var(--santai-orange-300)", color: "var(--santai-brown-700)", borderRadius: 14, padding: "16px 22px", display: "grid", gridTemplateColumns: "auto 1fr", gap: 18, alignItems: "center" }}>
      <div className="script" style={{ color: "var(--santai-brown-700)", fontSize: 36, lineHeight: 1 }}>三代</div>
      <div>
        <div className="mini-head" style={{ color: "var(--santai-brown-700)", margin: 0 }}>The through-line</div>
        <div style={{ fontFamily: "var(--font-serif-display)", fontStyle: "italic", fontWeight: 500, fontSize: 19, marginTop: 4 }}>
          Three generations at one table — yesterday's recipe, today's plate, tomorrow's craving.
        </div>
      </div>
    </div>
  </Page>
);

Object.assign(window, { V2Cover, V2Contents, V2History, V2Values });
