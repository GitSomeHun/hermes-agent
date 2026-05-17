/* global React, Page, Photo, Motif, Cipher,
   IconPin, IconPhone, IconClock, IconIG, IconFB, IconWA, IconLeaf, IconMail, IconCake, IconCoffee */
// V1 · Editorial Cream — pages 5–7
// Note: `TOTAL` is declared in profile-v1-pages.jsx and shared globally
// across Babel script tags — we reference it here directly.

// SVG of Borneo island (simplified). Used in cultural-integration page.
const BorneoSVG = ({ accent = "var(--santai-blue-700)", fill = "var(--santai-blue-100)", pinColor = "var(--santai-orange)" }) => (
  <svg viewBox="0 0 220 220" style={{ width: "100%", height: "auto", display: "block" }}>
    {/* Simplified Borneo coastline silhouette */}
    <path
      d="M 80 30 C 100 22 130 26 148 38 C 165 48 178 62 184 80 C 192 96 196 116 192 134 C 188 152 178 168 162 178 C 148 188 130 192 112 188 C 96 184 78 178 64 168 C 50 158 38 142 32 122 C 28 104 30 84 40 68 C 50 52 64 38 80 30 Z"
      fill={fill}
      stroke={accent}
      strokeWidth="1.4"
    />
    {/* Inner texture: faint contour */}
    <path
      d="M 90 50 C 108 46 128 52 142 64 C 155 76 162 90 162 106 C 162 122 156 138 142 148 C 128 158 110 160 94 152 C 80 144 70 130 68 114 C 66 96 76 60 90 50 Z"
      fill="none"
      stroke={accent}
      strokeOpacity="0.3"
      strokeWidth="0.8"
      strokeDasharray="2 3"
    />
    {/* Miri pin: NW coast */}
    <g transform="translate(58, 78)">
      <circle r="6" fill={pinColor} />
      <circle r="14" fill="none" stroke={pinColor} strokeOpacity="0.4" strokeWidth="1.2" />
      <circle r="22" fill="none" stroke={pinColor} strokeOpacity="0.2" strokeWidth="1" />
    </g>
    {/* "MIRI" label */}
    <text x="34" y="68" fontFamily="serif" fontStyle="italic" fontSize="9" fill={accent} letterSpacing="0.06em">MIRI</text>
    {/* Compass mark */}
    <g transform="translate(190, 24)" fill={accent}>
      <path d="M 0 -8 L 2 0 L 0 8 L -2 0 Z" />
      <text x="0" y="-12" fontSize="6" textAnchor="middle" fontFamily="sans-serif" letterSpacing="0.15em">N</text>
    </g>
    {/* Caption */}
    <text x="110" y="208" textAnchor="middle" fontFamily="serif" fontStyle="italic" fontSize="9" fill={accent} letterSpacing="0.04em">Borneo · the third largest island</text>
  </svg>
);

// ──────────────── 05 · Cultural Integration — Rooted in Borneo ────────────────
const V1Cultural = () => (
  <Page tone="cream" section="03 · Rooted in Borneo" pageNo={5} total={TOTAL}>
    <Motif name="flower-rafflesia" className="motif--corner-tr" opacity={0.13} />
    <Motif name="pitcher-plant" style={{ width: 280, bottom: -60, left: -80, opacity: 0.11 }} className="motif" />
    <div style={{ display: "grid", gridTemplateColumns: "120px 1fr", gap: 28, alignItems: "start" }}>
      <Cipher n="03" color="var(--santai-blue-300)" />
      <div>
        <div className="eyebrow">Cultural Integration</div>
        <h2 className="dh dh--xl dh--playfair">Rooted in Borneo.<br/><em style={{ fontFamily: "var(--font-serif-elegant)", fontWeight: 500, color: "var(--santai-blue-700)" }}>Open to everyone.</em></h2>
      </div>
    </div>

    <div className="mt-24" style={{ display: "grid", gridTemplateColumns: "1.05fr 1fr", gap: 32, alignItems: "start" }}>
      <div>
        <p className="lede">
          Sarawak is home to more than two dozen indigenous and resident
          communities. Santai is built for all of them — and for everyone who
          finds their way to our floor.
        </p>

        <div className="mt-24" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 0 }}>
          <div className="vmv-col" style={{ padding: "0 16px" }}>
            <div className="vmv-col__label" style={{ color: "var(--santai-blue-700)" }}>Thai</div>
            <div className="dh dh--playfair" style={{ fontSize: 36, lineHeight: 1, color: "var(--santai-brown-700)" }}>peace</div>
            <div style={{ fontFamily: "var(--font-serif-elegant)", fontStyle: "italic", fontSize: 12, color: "var(--santai-brown-500)" }}>สันติ · the quiet kind</div>
          </div>
          <div className="vmv-col" style={{ padding: "0 16px" }}>
            <div className="vmv-col__label" style={{ color: "var(--santai-blue-700)" }}>Malay</div>
            <div className="dh dh--playfair" style={{ fontSize: 36, lineHeight: 1, color: "var(--santai-brown-700)" }}>chill</div>
            <div style={{ fontFamily: "var(--font-serif-elegant)", fontStyle: "italic", fontSize: 12, color: "var(--santai-brown-500)" }}>santai · take your time</div>
          </div>
          <div className="vmv-col" style={{ padding: "0 16px" }}>
            <div className="vmv-col__label" style={{ color: "var(--santai-blue-700)" }}>Mandarin</div>
            <div className="dh" style={{ fontFamily: "var(--font-serif)", fontWeight: 700, fontSize: 40, lineHeight: 1, color: "var(--santai-brown-700)" }}>三代</div>
            <div style={{ fontFamily: "var(--font-serif-elegant)", fontStyle: "italic", fontSize: 12, color: "var(--santai-brown-500)" }}>sān dài · three generations</div>
          </div>
        </div>

        <p style={{ fontFamily: "var(--font-serif-body)", fontSize: 12.5, lineHeight: 1.7, color: "var(--santai-brown-500)", marginTop: 28 }}>
          One word, three readings. Whichever language you bring to the table, the
          meaning is the same: relax, sit a while, eat well. The kitchen is halal,
          so anyone in Miri can pull up a chair without checking first.
        </p>
      </div>

      <div className="borneo-frame">
        <div className="mini-head" style={{ marginBottom: 6 }}>Where we are on the island</div>
        <BorneoSVG />
        <div style={{ marginTop: 14, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, fontFamily: "var(--font-serif-body)", fontSize: 11.5, color: "var(--santai-brown-500)" }}>
          <div><strong style={{ color: "var(--santai-brown-700)" }}>City</strong><br/>Miri, Sarawak</div>
          <div><strong style={{ color: "var(--santai-brown-700)" }}>Coast</strong><br/>South China Sea</div>
        </div>
      </div>
    </div>

    <div className="mt-24" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
      {[
        { label: "Native flora", title: "Rafflesia", note: "The world's largest flower — Sarawak's signature.", motif: "flower-rafflesia" },
        { label: "Native fauna", title: "Hornbill", note: "Sarawak's state bird, the spirit guardian.", motif: null, fallback: "🐦" },
        { label: "Heritage textile", title: "Iban pua kumbu", note: "Patterns from the longhouse loom.", motif: null, fallback: "▦" },
        { label: "Living forest", title: "Pitcher plant", note: "Borneo's carnivorous cup, a quiet wonder.", motif: "pitcher-plant" },
      ].map((c, i) => (
        <div key={i} style={{ padding: "16px 16px", background: "var(--santai-cream-50)", border: "1px solid rgba(63,23,4,0.08)", borderRadius: 10, position: "relative", overflow: "hidden", minHeight: 100 }}>
          {c.motif && <img src={`assets/motif-${c.motif}.png`} alt="" style={{ position: "absolute", right: -20, bottom: -20, width: 90, opacity: 0.16 }} />}
          <div className="mini-head" style={{ margin: 0 }}>{c.label}</div>
          <div style={{ fontFamily: "var(--font-serif)", fontWeight: 700, fontSize: 16, marginTop: 4 }}>{c.title}</div>
          <div style={{ fontFamily: "var(--font-serif-body)", fontSize: 11.5, lineHeight: 1.5, color: "var(--santai-brown-500)", marginTop: 4, position: "relative", zIndex: 1 }}>{c.note}</div>
        </div>
      ))}
    </div>
  </Page>
);

// ──────────────── 06 · The Venue ────────────────
const V1Venue = () => (
  <Page tone="cream-50" section="04 · The Venue" pageNo={6} total={TOTAL}>
    <Motif name="fern" className="motif--corner-tr" opacity={0.10} rotate={20} />
    <div style={{ display: "grid", gridTemplateColumns: "120px 1fr", gap: 28, alignItems: "start" }}>
      <Cipher n="04" color="var(--santai-blue-300)" />
      <div>
        <div className="eyebrow">The Venue</div>
        <h2 className="dh dh--xl dh--playfair">Seven floors up,<br/>looking out at Miri.</h2>
        <p className="lede mt-16" style={{ maxWidth: 520 }}>
          A long marble bar, warm bulb-lit lettering, wooden chairs, and an open
          terrace facing Canada Hill — where the MIRI sign sits above the city.
        </p>
      </div>
    </div>

    <div className="mt-24" style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 18 }}>
      <Photo tone="dark" style={{ minHeight: 220, borderRadius: 14 }} label="main floor · Santai bulb signage · marble counter" />

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <div className="info-card" style={{ padding: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <IconPin w={16} />
            <div className="mini-head" style={{ margin: 0 }}>Address</div>
          </div>
          <div style={{ fontFamily: "var(--font-serif)", fontWeight: 700, fontSize: 14, marginTop: 6, lineHeight: 1.4 }}>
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
        <div className="info-card" style={{ padding: 16, background: "var(--santai-brown-700)", color: "var(--santai-cream-100)", borderColor: "transparent" }}>
          <div className="mini-head" style={{ color: "var(--santai-orange-300)", margin: 0 }}>Reservations</div>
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
            t: "[ The Quiet Room ]",
            cap: "Up to 14 guests",
            note: "A private dining room for small gatherings — closed door, single table, single menu. Perfect for family dinners and small corporate lunches.",
            tone: "warm",
          },
          {
            label: "Private Room II",
            t: "[ The Long Room ]",
            cap: "Up to 30 guests",
            note: "A larger private space for celebrations and milestone meals. Round Chinese banquet tables or one continuous long table — your call.",
            tone: "blue",
          },
          {
            label: "Outdoor Terrace",
            t: "Canada Hill Terrace",
            cap: "Up to 40 guests · al fresco",
            note: "Open-air seating overlooking Miri and the MIRI sign on Canada Hill. Sunset hour is our quiet flex — book ahead.",
            tone: "green",
          },
        ].map((r, i) => (
          <div key={i} className="info-card" style={{ padding: 0, overflow: "hidden", display: "flex", flexDirection: "column" }}>
            <Photo tone={r.tone} style={{ height: 120 }} label={r.label.toLowerCase()} />
            <div style={{ padding: 16 }}>
              <div className="mini-head" style={{ margin: 0 }}>{r.label} · {r.cap}</div>
              <h3 style={{ fontFamily: "var(--font-serif)", fontSize: 18, margin: "4px 0 6px" }}>{r.t}</h3>
              <p style={{ fontFamily: "var(--font-serif-body)", fontSize: 11.5, lineHeight: 1.55, color: "var(--santai-brown-500)", margin: 0 }}>{r.note}</p>
            </div>
          </div>
        ))}
      </div>
    </div>

  </Page>
);

// ──────────────── 07 · Product Catalog ────────────────
const V1Catalog = () => (
  <Page tone="cream" section="05 · Product Catalog" pageNo={7} total={TOTAL} footLabel="End of profile · Santai 三代 · 2026">
    <Motif name="coffee-branch" className="motif--corner-tr" opacity={0.12} />
    <Motif name="flower-rafflesia" style={{ width: 280, bottom: -80, left: -80, opacity: 0.13 }} className="motif" />
    <div style={{ display: "grid", gridTemplateColumns: "1fr auto", alignItems: "end", gap: 24 }}>
      <div>
        <Cipher n="05" color="var(--santai-blue-300)" />
        <div className="eyebrow" style={{ marginTop: -32, position: "relative" }}>Product Catalog</div>
        <h2 className="dh dh--xl dh--playfair">From our kitchen,<br/>to your shelf.</h2>
      </div>
      <div style={{ fontFamily: "var(--font-serif-elegant)", fontStyle: "italic", fontSize: 13, color: "var(--santai-blue-700)", textAlign: "right", lineHeight: 1.45 }}>
        Order at the counter,<br/>or in-room via Meritz hospitality.
      </div>
    </div>

    {/* HERO — Santai Menu */}
    <div className="mt-24" style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr", gap: 18 }}>
      <Photo tone="warm" style={{ minHeight: 220, borderRadius: 14 }} label="hero · Santai signature menu spread" />
      <div className="info-card" style={{ display: "flex", flexDirection: "column", gap: 8, padding: 22, justifyContent: "center" }}>
        <span className="chip chip--blue" style={{ alignSelf: "flex-start" }}>The flagship</span>
        <h3 className="dh dh--playfair" style={{ fontSize: 30, margin: "4px 0 0" }}>The Santai Menu</h3>
        <div className="mini-head">[ Restaurant · Kopitiam · Bar ]</div>
        <p style={{ margin: 0, fontFamily: "var(--font-serif-body)", fontSize: 12.5, lineHeight: 1.6, color: "var(--santai-brown-500)" }}>
          The full dine-in offering — Sarawak laksa, kolo mee, ayam pansuh, midin
          belacan, plus a kopitiam list and an evening bar. Halal throughout.
        </p>
        <hr className="rule" style={{ margin: "8px 0" }} />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 12 }}>
          <div>
            <div className="mini-head" style={{ margin: 0 }}>Average</div>
            <div className="price" style={{ fontSize: 22 }}>RM 25 – 60</div>
          </div>
          <div style={{ fontFamily: "var(--font-serif-elegant)", fontStyle: "italic", fontSize: 12, color: "var(--santai-brown-500)" }}>per head</div>
        </div>
      </div>
    </div>

    {/* GRID — supporting takeaway products */}
    <div className="mt-24">
      <div className="mini-head" style={{ marginBottom: 10 }}>Take-home shelf</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14 }}>
        {[
          { name: "Santai Dumplings", sku: "SAN-DUMP-01", note: "Frozen, hand-folded · pack of 12", price: "28", tone: "warm" },
          { name: "Santai Roasted Peanuts", sku: "SAN-NUTS-01", note: "House-roasted · 150g jar", price: "16", tone: "warm" },
          { name: "Santai House Kopi", sku: "SAN-KOPI-01", note: "Whole bean · 250g bag", price: "42", tone: "brown" },
          { name: "Sambal Belacan Jar", sku: "SAN-SAM-01", note: "Shrimp paste · chilli · 180g", price: "18", tone: "warm" },
          { name: "Pandan Kaya", sku: "SAN-KAYA-01", note: "Coconut egg jam · 200g jar", price: "22", tone: "green" },
          { name: "Sarawak Black Pepper", sku: "SAN-PEP-01", note: "Single estate · 100g tin", price: "32", tone: "brown" },
        ].map((p) => (
          <div className="cat-card" key={p.sku} style={{ padding: 12, gap: 8 }}>
            <Photo tone={p.tone} className="cat-card__photo" label="" />
            <div>
              <div className="cat-card__row">
                <h4 className="cat-card__name" style={{ fontSize: 13 }}>{p.name}</h4>
                <div className="price" style={{ fontSize: 14 }}>RM {p.price}</div>
              </div>
              <div className="cat-card__sku" style={{ fontSize: 10.5 }}>{p.sku}</div>
              <p className="cat-card__desc" style={{ marginTop: 3, fontSize: 11 }}>{p.note}</p>
            </div>
          </div>
        ))}
      </div>
    </div>

    <div className="loc-strip mt-16">
      <span className="loc-strip__pin">●</span>
      <span className="loc-strip__text">SELAMAT MAKAN · 三代 · ONE LONG TABLE</span>
      <span style={{ marginLeft: "auto", fontFamily: "var(--font-serif-elegant)", fontStyle: "italic", fontSize: 12, opacity: 0.85 }}>
        Thank you for reading.
      </span>
    </div>
  </Page>
);

Object.assign(window, { V1Cultural, V1Venue, V1Catalog });
