/* global React, Page, Photo, Motif, Logo, Wordmark, Cipher,
   IconPin, IconPhone, IconClock, IconIG, IconFB, IconWA, IconLeaf, IconMail, IconCake, IconCoffee, IconBook */
// V1 · Editorial Cream — 7 pages

const TOTAL = 7;

// ──────────────── 01 · Cover ────────────────
// Magazine-style typographic poster. Cream paper · deep blue ink ·
// rafflesia silhouette · orange location strip echoing the brand bunting.
const V1Cover = () => (
  <div className="page page--cream">
    <Motif name="fern" style={{ width: 420, top: -100, left: -120, opacity: 0.10, transform: "rotate(-20deg)" }} className="motif" />
    <Motif name="fern" style={{ width: 360, top: -60, right: -120, opacity: 0.08, transform: "scaleX(-1) rotate(-12deg)" }} className="motif" />
    <Motif name="flower-rafflesia" style={{ width: 520, bottom: -180, right: -160, opacity: 0.16 }} className="motif" />
    <Motif name="coffee-branch" style={{ width: 280, top: 460, left: -90, opacity: 0.12, transform: "rotate(15deg)" }} className="motif" />

    {/* spine — vertical edition mark */}
    <div className="vtext" style={{ position: "absolute", top: 80, left: 28, color: "var(--santai-brown-500)", zIndex: 3 }}>
      Vol. 01 — MMXXVI — Brand Profile
    </div>
    <div className="vtext" style={{ position: "absolute", bottom: 220, right: 28, color: "var(--santai-blue-700)", zIndex: 3 }}>
      Restaurant · Kopitiam · Bar
    </div>

    <div className="page__inner" style={{ paddingLeft: 72, paddingRight: 72, paddingTop: 56, paddingBottom: 32, justifyContent: "space-between" }}>
      {/* Top row — logo + edition */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", zIndex: 3, position: "relative" }}>
        <Logo size={72} />
        <div style={{ textAlign: "right", fontFamily: "var(--font-serif-elegant)", fontStyle: "italic", fontSize: 12, color: "var(--santai-brown-500)", lineHeight: 1.5 }}>
          <div style={{ fontFamily: "var(--font-display)", fontStyle: "normal", textTransform: "uppercase", letterSpacing: "0.32em", fontSize: 10, color: "var(--santai-blue-700)" }}>
            Company Profile
          </div>
          Issue One · Heritage Edition<br/>
          <span style={{ opacity: 0.7 }}>Miri · Sarawak · Malaysia</span>
        </div>
      </div>

      {/* Centerpiece — trilingual badge + giant wordmark */}
      <div style={{ zIndex: 3, position: "relative", textAlign: "left" }}>
        <div className="meaning-badge" style={{ color: "var(--santai-blue-700)", marginBottom: 24 }}>
          <span><span className="meaning-badge__lang">th</span>peace</span>
          <span className="meaning-badge__dot" />
          <span><span className="meaning-badge__lang">ms</span>chill</span>
          <span className="meaning-badge__dot" />
          <span><span className="meaning-badge__lang">cn</span>三代</span>
        </div>

        <div style={{ position: "relative", marginBottom: 8 }}>
          <h1 className="dh dh--playfair" style={{ fontSize: 220, lineHeight: 0.82, letterSpacing: "-0.035em", color: "var(--santai-brown-700)", margin: 0 }}>
            <em style={{ fontFamily: "var(--font-serif-elegant)", fontWeight: 600, color: "var(--santai-blue-700)" }}>S</em>antai<span style={{ fontFamily: "var(--font-serif-display)", color: "var(--santai-orange-700)" }}>.</span>
          </h1>
          <div style={{ position: "absolute", top: -4, right: -6, fontFamily: "var(--font-serif)", fontWeight: 700, fontSize: 88, color: "var(--santai-brown-700)", letterSpacing: "0.06em", lineHeight: 0.9, opacity: 0.92 }}>三代</div>
        </div>

        <div style={{ display: "flex", alignItems: "baseline", gap: 18, marginTop: 28 }}>
          <hr style={{ flex: 1, height: 1, background: "var(--santai-brown-700)", border: 0, margin: 0 }} />
          <div className="dh--cormorant" style={{ fontFamily: "var(--font-serif-elegant)", fontStyle: "italic", fontSize: 28, color: "var(--santai-blue-700)" }}>
            Rooted in Borneo. Deep roots, lasting bonds.
          </div>
        </div>
      </div>

      {/* Bottom — orange location band (echoing the bunting) */}
      <div style={{ zIndex: 3, position: "relative" }}>
        <div className="loc-strip">
          <span className="loc-strip__pin">●</span>
          <span className="loc-strip__text">7TH FLOOR · MERITZ HOTEL · MIRI, SARAWAK</span>
          <span style={{ marginLeft: "auto", fontFamily: "var(--font-serif-elegant)", fontStyle: "italic", fontSize: 12, opacity: 0.85 }}>
            Est. 16.10.2025
          </span>
        </div>
      </div>
    </div>
  </div>
);

// ──────────────── 02 · Contents ────────────────
const V1Contents = () => (
  <Page tone="cream" section="Contents" pageNo={2} total={TOTAL}>
    <Motif name="coffee-branch" className="motif--corner-tr" opacity={0.12} />
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1.1fr", gap: 48, alignItems: "start", flex: 1 }}>
      <div>
        <div className="eyebrow">A short profile</div>
        <h2 className="dh dh--xl dh--playfair" style={{ marginBottom: 18 }}>What's inside.</h2>
        <p className="lede">
          Seven pages. Who we are, what we stand for, where to find us — and a
          look at what's coming out of the kitchen.
        </p>

        <div className="meaning-badge mt-32" style={{ color: "var(--santai-blue-700)" }}>
          <span><span className="meaning-badge__lang">th</span>peace</span>
          <span className="meaning-badge__dot" />
          <span><span className="meaning-badge__lang">ms</span>chill</span>
          <span className="meaning-badge__dot" />
          <span><span className="meaning-badge__lang">cn</span>三代</span>
        </div>

        <div className="info-card mt-24" style={{ background: "var(--santai-cream-50)" }}>
          <div className="mini-head">The promise, in one line</div>
          <div style={{ fontFamily: "var(--font-serif-display)", fontStyle: "italic", fontWeight: 500, fontSize: 22, lineHeight: 1.25, color: "var(--santai-brown-700)", marginTop: 4 }}>
            We don't just cook meals — we cook meanings.
          </div>
        </div>
      </div>

      <div>
        <div className="eyebrow">Contents</div>
        <div className="toc mt-16">
          {[
            ["01", "Cover", "", "01"],
            ["02", "Contents", "What's inside", "02"],
            ["03", "History & Overview", "A short story so far", "03"],
            ["04", "Vision · Mission · Values", "What we live by", "04"],
            ["05", "Rooted in Borneo", "Cultural integration", "05"],
            ["06", "The Venue", "Two private rooms · terrace · the floor", "06"],
            ["07", "Product Catalog", "Menu · peanuts · dumplings", "07"],
          ].map(([n, t, sub, pg]) => (
            <div key={n} className="toc__row">
              <div className="toc__num">{n}</div>
              <div className="toc__title">{t}{sub && <small>{sub}</small>}</div>
              <div className="toc__page">{pg}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </Page>
);

// ──────────────── 03 · History & Overview ────────────────
const V1History = () => (
  <Page tone="cream-50" section="01 · History & Overview" pageNo={3} total={TOTAL}>
    <Motif name="pitcher-plant" className="motif--corner-tr" opacity={0.13} />
    <div style={{ display: "grid", gridTemplateColumns: "120px 1fr", gap: 28, alignItems: "start" }}>
      <Cipher n="01" color="var(--santai-blue-300)" />
      <div>
        <div className="eyebrow">History &amp; Overview</div>
        <h2 className="dh dh--xl dh--playfair">A short story,<br/>still being written.</h2>
        <p className="lede mt-16" style={{ maxWidth: 520 }}>
          Santai is a restaurant, kopitiam and bar on the 7th floor of Meritz Hotel,
          Miri. The name carries good vibes in three languages — peace in Thai,
          chill in Malay, and <em>三代</em> in Mandarin: three generations sharing
          one meal. One little restaurant, one big dream.
        </p>
      </div>
    </div>

    <div className="mt-32" style={{ display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: 32, alignItems: "start" }}>
      <div className="body-col" style={{ columnCount: 1, fontSize: 13 }}>
        <p>Our doors opened on 16 October 2025, on the seventh floor of Meritz Hotel
          in Miri — a hilltop view of the city, the South China Sea, and the famous
          MIRI sign at Canada Hill. The kitchen is halal, the welcome is universal,
          the food is rooted in Borneo.</p>
        <p>Every dish has a story. Some are recipes passed down from our ancestors,
          some are inspired by our fast-changing tastes today, and some hint at what
          the next generation will crave. Food has always been the bridge between
          yesterday, today, and tomorrow.</p>
        <p>You may come for the food. We hope you stay for the stories, the memories,
          and the spirit you carry home.</p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <Photo tone="blue" style={{ height: 220, borderRadius: 12 }} label="dining hall · Santai signage glow" />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <Photo tone="warm" style={{ aspectRatio: "1 / 1", borderRadius: 10 }} label="kopi counter" />
          <Photo tone="green" style={{ aspectRatio: "1 / 1", borderRadius: 10 }} label="terrace · Canada Hill view" />
        </div>
      </div>
    </div>

    <div className="title-block mt-24" style={{ display: "grid", gridTemplateColumns: "auto 1fr auto auto 1fr auto", gap: 18, padding: "16px 0", alignItems: "center" }}>
      <div className="mini-head" style={{ margin: 0 }}>Founded</div>
      <div style={{ fontFamily: "var(--font-serif)", fontSize: 16, fontWeight: 700 }}>16 October 2025</div>
      <div style={{ width: 1, height: 28, background: "rgba(63,23,4,0.2)" }} />
      <div className="mini-head" style={{ margin: 0 }}>Concept</div>
      <div style={{ fontFamily: "var(--font-serif)", fontSize: 16, fontWeight: 700 }}>Halal kopitiam, restaurant &amp; bar</div>
      <div style={{ fontFamily: "var(--font-serif-elegant)", fontStyle: "italic", fontSize: 12, color: "var(--santai-blue-700)", marginLeft: "auto" }}>三代 · Miri, Sarawak</div>
    </div>
  </Page>
);

// ──────────────── 04 · Vision · Mission · Values ────────────────
const V1Values = () => (
  <Page tone="cream" section="02 · Vision · Mission · Values" pageNo={4} total={TOTAL}>
    <Motif name="fern" className="motif--edge-l" opacity={0.10} />
    <div style={{ display: "grid", gridTemplateColumns: "120px 1fr", gap: 28, alignItems: "start" }}>
      <Cipher n="02" color="var(--santai-blue-300)" />
      <div>
        <div className="eyebrow">Vision · Mission · Values</div>
        <h2 className="dh dh--xl dh--playfair">What we live by.</h2>
      </div>
    </div>

    <div className="mt-32" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)" }}>
      <div className="vmv-col">
        <div className="vmv-col__roman">I.</div>
        <div className="vmv-col__label">Vision</div>
        <h3 className="vmv-col__title">A table that bridges yesterday, today &amp; tomorrow.</h3>
        <p style={{ fontFamily: "var(--font-serif-body)", fontSize: 12.5, lineHeight: 1.65, color: "var(--santai-brown-500)", margin: 0 }}>
          Connecting people across race, culture and generation — all through
          food. A small restaurant carrying a big dream for Miri, Sarawak, and
          beyond.
        </p>
      </div>
      <div className="vmv-col">
        <div className="vmv-col__roman">II.</div>
        <div className="vmv-col__label">Mission</div>
        <h3 className="vmv-col__title">Cook meanings, not just meals.</h3>
        <p style={{ fontFamily: "var(--font-serif-body)", fontSize: 12.5, lineHeight: 1.65, color: "var(--santai-brown-500)", margin: 0 }}>
          Every plate carries a story — heirloom, today's craving, or a hint of
          what's coming next. Halal kitchen, warm room, unhurried hospitality.
        </p>
      </div>
      <div className="vmv-col">
        <div className="vmv-col__roman">III.</div>
        <div className="vmv-col__label">Values</div>
        <h3 className="vmv-col__title">Move forward together. Celebrate the differences.</h3>
        <p style={{ fontFamily: "var(--font-serif-body)", fontSize: 12.5, lineHeight: 1.65, color: "var(--santai-brown-500)", margin: 0 }}>
          The Sarawak way: keep what works, adapt what doesn't, never serve a
          meal that argues with the room.
        </p>
      </div>
    </div>

    <div className="mt-32">
      <div className="mini-head" style={{ marginBottom: 14 }}>How those values show up</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
        {[
          { t: "Halal first", sub: "Certified kitchen, universal welcome.", ic: <IconLeaf w={16} /> },
          { t: "Family-style", sub: "Plates that travel the table.", ic: <IconCake w={16} /> },
          { t: "Local hands", sub: "Sarawak suppliers, Borneo farms.", ic: <IconCoffee w={16} /> },
          { t: "Slow welcome", sub: "Santai means unhurried.", ic: <IconClock w={16} /> },
        ].map((v) => (
          <div key={v.t} style={{ padding: "16px 18px", background: "var(--santai-cream-50)", borderLeft: "2px solid var(--santai-blue-700)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, color: "var(--santai-blue-700)" }}>
              {v.ic}
              <div className="mini-head" style={{ margin: 0 }}>{v.t}</div>
            </div>
            <div style={{ fontFamily: "var(--font-serif-body)", fontSize: 12, lineHeight: 1.55, color: "var(--santai-brown-500)", marginTop: 6 }}>{v.sub}</div>
          </div>
        ))}
      </div>
    </div>

    <div className="mt-24" style={{ background: "var(--santai-brown-700)", color: "var(--santai-cream-100)", borderRadius: 14, padding: "20px 24px", display: "grid", gridTemplateColumns: "auto 1fr", gap: 18, alignItems: "center" }}>
      <div className="script" style={{ color: "var(--santai-orange-300)", fontSize: 36, lineHeight: 1 }}>三代</div>
      <div>
        <div className="mini-head" style={{ color: "var(--santai-orange-300)", margin: 0 }}>The through-line</div>
        <div style={{ fontFamily: "var(--font-serif-display)", fontStyle: "italic", fontWeight: 500, fontSize: 19, marginTop: 4 }}>
          Three generations at one table — yesterday's recipe, today's plate, tomorrow's craving.
        </div>
      </div>
    </div>
  </Page>
);

Object.assign(window, { V1Cover, V1Contents, V1History, V1Values });
