/* global React, Page, Photo, Motif, Cipher,
   IconPin, IconPhone, IconClock, IconIG, IconFB, IconWA, IconLeaf, IconMail, IconCake, IconCoffee */
// V2 · Heritage Navy — pages 5–7

const TOTAL_V2C = 7;

// Borneo SVG — light-on-dark variant
const BorneoSVGdark = () => (
  <svg viewBox="0 0 220 220" style={{ width: "100%", height: "auto", display: "block" }}>
    <path
      d="M 80 30 C 100 22 130 26 148 38 C 165 48 178 62 184 80 C 192 96 196 116 192 134 C 188 152 178 168 162 178 C 148 188 130 192 112 188 C 96 184 78 178 64 168 C 50 158 38 142 32 122 C 28 104 30 84 40 68 C 50 52 64 38 80 30 Z"
      fill="rgba(247,242,228,0.10)"
      stroke="var(--santai-cream-100)"
      strokeWidth="1.4"
    />
    <path
      d="M 90 50 C 108 46 128 52 142 64 C 155 76 162 90 162 106 C 162 122 156 138 142 148 C 128 158 110 160 94 152 C 80 144 70 130 68 114 C 66 96 76 60 90 50 Z"
      fill="none"
      stroke="rgba(247,242,228,0.45)"
      strokeWidth="0.8"
      strokeDasharray="2 3"
    />
    <g transform="translate(58, 78)">
      <circle r="6" fill="var(--santai-orange)" />
      <circle r="14" fill="none" stroke="var(--santai-orange)" strokeOpacity="0.55" strokeWidth="1.2" />
      <circle r="22" fill="none" stroke="var(--santai-orange)" strokeOpacity="0.3" strokeWidth="1" />
    </g>
    <text x="34" y="68" fontFamily="serif" fontStyle="italic" fontSize="9" fill="var(--santai-orange-300)" letterSpacing="0.06em">MIRI</text>
    <g transform="translate(190, 24)" fill="var(--santai-cream-100)">
      <path d="M 0 -8 L 2 0 L 0 8 L -2 0 Z" />
      <text x="0" y="-12" fontSize="6" textAnchor="middle" fontFamily="sans-serif" letterSpacing="0.15em">N</text>
    </g>
    <text x="110" y="208" textAnchor="middle" fontFamily="serif" fontStyle="italic" fontSize="9" fill="rgba(247,242,228,0.7)" letterSpacing="0.04em">Borneo · the third largest island</text>
  </svg>
);

// ──────────────── 05 · Cultural Integration ────────────────
const V2Cultural = () => (
  <Page tone="cream-50" section="III · Rooted in Borneo" pageNo={5} total={TOTAL_V2C}>
    <Motif name="flower-rafflesia" className="motif--corner-tr" opacity={0.14} />
    <Motif name="fern" style={{ width: 320, bottom: -60, left: -120, opacity: 0.10, transform: "rotate(15deg)" }} className="motif" />

    <div style={{ display: "grid", gridTemplateColumns: "120px 1fr", gap: 28, alignItems: "start" }}>
      <Cipher n="III" color="var(--santai-brown-100)" />
      <div>
        <div className="eyebrow">Cultural Integration</div>
        <h2 className="dh dh--xl dh--playfair">
          Rooted in Borneo.<br/><em style={{ fontFamily: "var(--font-serif-elegant)", fontWeight: 500, color: "var(--santai-blue-700)" }}>Deep roots, lasting bonds.</em>
        </h2>
      </div>
    </div>

    <div className="mt-16" style={{ display: "grid", gridTemplateColumns: "1.05fr 1fr", gap: 32, alignItems: "start" }}>
      <div>
        <p className="lede">
          Sarawak is home to more than two dozen indigenous and resident
          communities. Santai is built for all of them — and for everyone who
          finds their way to the seventh floor.
        </p>

        {/* the three-language block — dark navy block, bunting feel */}
        <div className="mt-24" style={{ background: "var(--santai-blue)", color: "var(--santai-cream-100)", padding: "22px 22px", borderRadius: 12, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", position: "relative", overflow: "hidden" }}>
          <Motif name="fern" style={{ width: 200, top: -40, right: -40, opacity: 0.3 }} className="motif" invert />
          <div className="vmv-col" style={{ padding: "0 14px", position: "relative" }}>
            <div className="vmv-col__label" style={{ color: "var(--santai-orange-300)" }}>Thai</div>
            <div className="dh dh--playfair" style={{ fontSize: 30, lineHeight: 1, color: "var(--santai-cream-100)" }}>peace</div>
            <div style={{ fontFamily: "var(--font-serif-elegant)", fontStyle: "italic", fontSize: 11.5, opacity: 0.85 }}>สันติ · the quiet kind</div>
          </div>
          <div className="vmv-col" style={{ padding: "0 14px", position: "relative" }}>
            <div className="vmv-col__label" style={{ color: "var(--santai-orange-300)" }}>Malay</div>
            <div className="dh dh--playfair" style={{ fontSize: 30, lineHeight: 1, color: "var(--santai-cream-100)" }}>chill</div>
            <div style={{ fontFamily: "var(--font-serif-elegant)", fontStyle: "italic", fontSize: 11.5, opacity: 0.85 }}>santai · take your time</div>
          </div>
          <div className="vmv-col" style={{ padding: "0 14px", position: "relative" }}>
            <div className="vmv-col__label" style={{ color: "var(--santai-orange-300)" }}>Mandarin</div>
            <div style={{ fontFamily: "var(--font-serif)", fontWeight: 700, fontSize: 36, lineHeight: 1, color: "var(--santai-cream-100)" }}>三代</div>
            <div style={{ fontFamily: "var(--font-serif-elegant)", fontStyle: "italic", fontSize: 11.5, opacity: 0.85 }}>sān dài · three generations</div>
          </div>
        </div>

        <p style={{ fontFamily: "var(--font-serif-body)", fontSize: 12.5, lineHeight: 1.7, color: "var(--santai-brown-500)", marginTop: 22 }}>
          One word, three readings. Whichever language you bring to the table,
          the meaning is the same: relax, sit a while, eat well. The kitchen is
          halal — anyone in Miri can pull up a chair without checking first.
        </p>
      </div>

      <div className="borneo-frame" style={{ background: "var(--santai-blue-900)", color: "var(--santai-cream-100)", borderColor: "transparent" }}>
        <div className="mini-head" style={{ marginBottom: 6, color: "var(--santai-orange-300)" }}>Where we are on the island</div>
        <BorneoSVGdark />
        <div style={{ marginTop: 14, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, fontFamily: "var(--font-serif-body)", fontSize: 11.5 }}>
          <div><strong style={{ color: "var(--santai-orange-300)", fontFamily: "var(--font-display)", textTransform: "uppercase", letterSpacing: "0.18em", fontSize: 10 }}>City</strong><br/>Miri, Sarawak</div>
          <div><strong style={{ color: "var(--santai-orange-300)", fontFamily: "var(--font-display)", textTransform: "uppercase", letterSpacing: "0.18em", fontSize: 10 }}>Coast</strong><br/>South China Sea</div>
        </div>
      </div>
    </div>

    <div className="mt-16" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
      {[
        { label: "Native flora", title: "Rafflesia", note: "The world's largest flower — Sarawak's signature.", motif: "flower-rafflesia" },
        { label: "Native fauna", title: "Hornbill", note: "Sarawak's state bird, the spirit guardian.", motif: null },
        { label: "Heritage textile", title: "Iban pua kumbu", note: "Patterns from the longhouse loom.", motif: null },
        { label: "Living forest", title: "Pitcher plant", note: "Borneo's carnivorous cup, a quiet wonder.", motif: "pitcher-plant" },
      ].map((c, i) => (
        <div key={i} style={{ padding: 16, background: "var(--santai-brown-700)", color: "var(--santai-cream-100)", borderRadius: 10, position: "relative", overflow: "hidden", minHeight: 100 }}>
          {c.motif && <img src={`assets/motif-${c.motif}.png`} alt="" style={{ position: "absolute", right: -20, bottom: -20, width: 90, opacity: 0.18, filter: "brightness(0) saturate(100%) invert(94%) sepia(7%) saturate(411%) hue-rotate(7deg)" }} />}
          <div className="mini-head" style={{ margin: 0, color: "var(--santai-orange-300)" }}>{c.label}</div>
          <div style={{ fontFamily: "var(--font-serif)", fontWeight: 700, fontSize: 16, marginTop: 4 }}>{c.title}</div>
          <div style={{ fontFamily: "var(--font-serif-body)", fontSize: 11.5, lineHeight: 1.5, opacity: 0.82, marginTop: 4, position: "relative", zIndex: 1 }}>{c.note}</div>
        </div>
      ))}
    </div>
  </Page>
);

// ──────────────── 06 · The Venue ────────────────
const V2Venue = () => (
  <Page tone="cream" section="IV · The Venue" pageNo={6} total={TOTAL_V2C}>
    <Motif name="coffee-branch" className="motif--corner-tr" opacity={0.12} />
    <div style={{ display: "grid", gridTemplateColumns: "120px 1fr", gap: 28, alignItems: "start" }}>
      <Cipher n="IV" color="var(--santai-brown-100)" />
      <div>
        <div className="eyebrow">The Venue</div>
        <h2 className="dh dh--xl dh--playfair">Seven floors up,<br/><em style={{ fontFamily: "var(--font-serif-elegant)", fontWeight: 500, color: "var(--santai-blue-700)" }}>looking out at Miri.</em></h2>
        <p className="lede mt-16" style={{ maxWidth: 520 }}>
          A long marble bar, warm bulb-lit lettering, a banquet hall for the
          long table — and a terrace facing the MIRI sign on Canada Hill.
        </p>
      </div>
    </div>

    <div className="mt-24" style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr", gap: 16 }}>
      <Photo tone="dark" style={{ minHeight: 240, borderRadius: 14 }} label="main floor · the Santai bulb signage" />

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <div style={{ background: "var(--santai-blue-900)", color: "var(--santai-cream-100)", padding: 18, borderRadius: 12, position: "relative", overflow: "hidden" }}>
          <Motif name="fern" style={{ width: 180, top: -30, right: -40, opacity: 0.25 }} className="motif" invert />
          <div style={{ display: "flex", alignItems: "center", gap: 10, color: "var(--santai-orange-300)" }}>
            <IconPin w={16} />
            <div className="mini-head" style={{ margin: 0, color: "var(--santai-orange-300)" }}>Address</div>
          </div>
          <div style={{ fontFamily: "var(--font-serif)", fontWeight: 700, fontSize: 15, marginTop: 6, lineHeight: 1.4, position: "relative" }}>
            7th Floor, Meritz Hotel<br/>Lot 1873 &amp; 1874, Miri, Sarawak
          </div>
        </div>
        <div className="info-card" style={{ padding: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <IconClock w={16} />
            <div className="mini-head" style={{ margin: 0 }}>Hours</div>
          </div>
          <div style={{ fontFamily: "var(--font-serif-body)", fontSize: 12, marginTop: 6, lineHeight: 1.55 }}>
            Mon–Thu · 11:30 – 22:00<br/>
            Fri–Sat · 11:30 – 23:00<br/>
            Sunday · 10:00 – 22:00
          </div>
        </div>
        <div className="info-card" style={{ padding: 16, background: "var(--santai-orange-300)", color: "var(--santai-brown-700)", borderColor: "transparent" }}>
          <div className="mini-head" style={{ margin: 0, color: "var(--santai-brown-700)" }}>Reservations</div>
          <div style={{ fontFamily: "var(--font-serif-body)", fontSize: 12, marginTop: 6, lineHeight: 1.6 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}><IconWA w={12} /> +60 11 3310 3688</div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}><IconIG w={12} /> @santaisandai</div>
          </div>
        </div>
      </div>
    </div>

    <div className="mt-24">
      <div className="mini-head" style={{ marginBottom: 12 }}>Three spaces, one floor</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
        {[
          {
            label: "Private Room I",
            t: "The Quiet Room",
            cap: "Up to 14 guests",
            note: "Closed-door dining for small gatherings. Single table, single menu, dedicated host. Ideal for family dinners and small corporate lunches.",
            tone: "warm",
          },
          {
            label: "Private Room II",
            t: "The Long Room",
            cap: "Up to 30 guests",
            note: "A larger private space for celebrations. Round Chinese banquet tables or one continuous long table — configurable to the occasion.",
            tone: "blue",
          },
          {
            label: "Outdoor Terrace",
            t: "Canada Hill Terrace",
            cap: "Up to 40 · al fresco",
            note: "Open-air seating facing Miri and the famous MIRI sign on Canada Hill. Sunset hour is the quiet flex — book ahead.",
            tone: "green",
          },
        ].map((r, i) => (
          <div key={i} style={{ background: "var(--santai-cream-50)", border: "1px solid rgba(63,23,4,0.08)", borderRadius: 12, padding: 0, overflow: "hidden", display: "flex", flexDirection: "column" }}>
            <Photo tone={r.tone} style={{ height: 130 }} label={r.label.toLowerCase()} />
            <div style={{ padding: 16 }}>
              <div className="mini-head" style={{ margin: 0 }}>{r.label} · {r.cap}</div>
              <h3 style={{ fontFamily: "var(--font-serif)", fontSize: 18, margin: "4px 0 6px" }}>{r.t}</h3>
              <p style={{ fontFamily: "var(--font-serif-body)", fontSize: 11.5, lineHeight: 1.55, color: "var(--santai-brown-500)", margin: 0 }}>{r.note}</p>
            </div>
          </div>
        ))}
      </div>
    </div>

    <div style={{ background: "var(--santai-blue-900)", color: "var(--santai-orange-300)", padding: "14px 22px", display: "flex", alignItems: "center", gap: 14, borderRadius: 6, marginTop: 20 }}>
      <span style={{ color: "var(--santai-orange)" }}>●</span>
      <span style={{ fontFamily: "var(--font-display)", fontWeight: 600, letterSpacing: "0.18em", fontSize: 13, textTransform: "uppercase" }}>
        VIEW OF MIRI SIGN · CANADA HILL
      </span>
      <span style={{ marginLeft: "auto", fontFamily: "var(--font-serif-elegant)", fontStyle: "italic", fontSize: 12, color: "var(--santai-cream-100)" }}>
        Best at sunset
      </span>
    </div>
  </Page>
);

// ──────────────── 07 · Product Catalog ────────────────
const V2Catalog = () => (
  <Page tone="navy" section="V · Product Catalog" pageNo={7} total={TOTAL_V2C} footLabel="End of profile · Santai 三代 · 2026">
    <Motif name="flower-rafflesia" className="motif--corner-bl" opacity={0.14} invert />
    <Motif name="fern" style={{ width: 280, top: -40, right: -80, opacity: 0.22, transform: "rotate(-12deg)" }} className="motif" invert />

    <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 24, alignItems: "end" }}>
      <div>
        <Cipher n="V" color="rgba(247,242,228,0.18)" />
        <div className="eyebrow" style={{ marginTop: -32, position: "relative", color: "var(--santai-orange-300)" }}>Product Catalog</div>
        <h2 className="dh dh--xl dh--playfair" style={{ color: "var(--santai-cream-100)" }}>
          From our kitchen,<br/><em style={{ fontFamily: "var(--font-serif-elegant)", fontWeight: 500, color: "var(--santai-orange-300)" }}>to your shelf.</em>
        </h2>
      </div>
      <div style={{ fontFamily: "var(--font-serif-elegant)", fontStyle: "italic", color: "var(--santai-cream-100)", opacity: 0.85, fontSize: 13, textAlign: "right", lineHeight: 1.45 }}>
        Order at the counter,<br/>or in-room via Meritz hospitality.
      </div>
    </div>

    {/* HERO — Santai Menu */}
    <div className="mt-24" style={{ display: "grid", gridTemplateColumns: "1fr 1.3fr", gap: 18 }}>
      <div className="info-card info-card--dark" style={{ display: "flex", flexDirection: "column", gap: 8, padding: 22, justifyContent: "center" }}>
        <span className="chip chip--cream-on-dark" style={{ alignSelf: "flex-start" }}>The flagship</span>
        <h3 className="dh dh--playfair" style={{ fontSize: 30, margin: "4px 0 0", color: "var(--santai-cream-100)" }}>The Santai Menu</h3>
        <div className="mini-head" style={{ margin: 0, color: "var(--santai-orange-300)" }}>Restaurant · Kopitiam · Bar</div>
        <p style={{ margin: 0, fontFamily: "var(--font-serif-body)", fontSize: 12.5, lineHeight: 1.6, color: "rgba(247,242,228,0.82)" }}>
          The full dine-in offering — Sarawak laksa, kolo mee, ayam pansuh, midin
          belacan, plus a kopitiam list and an evening bar. Halal throughout.
        </p>
        <hr className="rule" style={{ margin: "8px 0", background: "rgba(247,242,228,0.2)" }} />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 12 }}>
          <div>
            <div className="mini-head" style={{ margin: 0, color: "var(--santai-orange-300)" }}>Average</div>
            <div className="price" style={{ fontSize: 22, color: "var(--santai-orange-300)" }}>RM 25 – 60</div>
          </div>
          <div style={{ fontFamily: "var(--font-serif-elegant)", fontStyle: "italic", fontSize: 12, color: "rgba(247,242,228,0.7)" }}>per head</div>
        </div>
      </div>
      <Photo tone="warm" style={{ minHeight: 220, borderRadius: 14 }} label="hero · Santai signature menu spread" />
    </div>

    {/* GRID — take-home shelf */}
    <div className="mt-24">
      <div className="mini-head" style={{ marginBottom: 10, color: "var(--santai-orange-300)" }}>Take-home shelf</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14 }}>
        {[
          { name: "Santai Dumplings", sku: "SAN-DUMP-01", note: "Frozen, hand-folded · pack of 12", price: "28", tone: "warm" },
          { name: "Santai Roasted Peanuts", sku: "SAN-NUTS-01", note: "House-roasted · 150g jar", price: "16", tone: "warm" },
          { name: "Santai House Kopi", sku: "SAN-KOPI-01", note: "Whole bean · 250g bag", price: "42", tone: "brown" },
          { name: "Sambal Belacan Jar", sku: "SAN-SAM-01", note: "Shrimp paste · chilli · 180g", price: "18", tone: "warm" },
          { name: "Pandan Kaya", sku: "SAN-KAYA-01", note: "Coconut egg jam · 200g jar", price: "22", tone: "green" },
          { name: "Sarawak Black Pepper", sku: "SAN-PEP-01", note: "Single estate · 100g tin", price: "32", tone: "brown" },
        ].map((p) => (
          <div className="cat-card info-card--dark" key={p.sku} style={{ background: "rgba(247,242,228,0.06)", borderColor: "rgba(247,242,228,0.14)", padding: 12, gap: 8 }}>
            <Photo tone={p.tone} className="cat-card__photo" label="" />
            <div>
              <div className="cat-card__row">
                <h4 className="cat-card__name" style={{ color: "var(--santai-cream-100)", fontSize: 13 }}>{p.name}</h4>
                <div className="price" style={{ fontSize: 14, color: "var(--santai-orange-300)" }}>RM {p.price}</div>
              </div>
              <div className="cat-card__sku" style={{ color: "var(--santai-orange-300)", fontSize: 10.5 }}>{p.sku}</div>
              <p className="cat-card__desc" style={{ marginTop: 3, color: "rgba(247,242,228,0.75)", fontSize: 11 }}>{p.note}</p>
            </div>
          </div>
        ))}
      </div>
    </div>

    <div style={{ background: "var(--santai-orange-300)", color: "var(--santai-brown-700)", padding: "14px 22px", display: "flex", alignItems: "center", gap: 14, borderRadius: 6, marginTop: 14 }}>
      <span style={{ color: "var(--santai-brown-700)" }}>●</span>
      <span style={{ fontFamily: "var(--font-display)", fontWeight: 600, letterSpacing: "0.18em", fontSize: 13, textTransform: "uppercase" }}>
        SELAMAT MAKAN · 三代 · ONE LONG TABLE
      </span>
      <span style={{ marginLeft: "auto", fontFamily: "var(--font-serif-elegant)", fontStyle: "italic", fontSize: 12 }}>
        Thank you for reading.
      </span>
    </div>
  </Page>
);

Object.assign(window, { V2Cultural, V2Venue, V2Catalog });
