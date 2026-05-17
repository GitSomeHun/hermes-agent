/* global React, V3Page, V3Photo, V3Motif, MeaningBadgeV3, HanStamp, BorneoMap, FloorTag, V3_TOTAL */
// V3 · Pages 5–6 — Rooted in Borneo, The Venue

// ╔══════════════════════════════════════════════════════════════╗
// ║ 05 · ROOTED IN BORNEO ── Floor 3                              ║
// ╚══════════════════════════════════════════════════════════════╝
const V3Borneo = () => (
  <V3Page tone="cream" floor={3} floorName="The Map Room" section="III · Rooted in Borneo" pageNo={5} totalPages={V3_TOTAL}
    footTag="ROOTED IN BORNEO · OPEN TO EVERYONE">
    <V3Motif name="flower-rafflesia" style={{ width: 320, top: -50, right: -80 }} opacity={0.13} />
    <V3Motif name="fern" style={{ width: 360, bottom: 90, left: -120, transform: "rotate(14deg)" }} opacity={0.10} />

    <FloorTag floor={3} name="The Map Room" />

    <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 28, alignItems: "start", marginTop: 18 }}>
      <div>
        <div className="v3-eyebrow">Cultural Integration</div>
        <h2 className="v3-display v3-display--xl" style={{ color: "var(--santai-brown-700)" }}>
          Rooted in Borneo.<br/>
          <em style={{ color: "var(--santai-blue-700)" }}>Open to everyone.</em>
        </h2>
        <p className="v3-lede" style={{ color: "var(--santai-brown-500)", marginTop: 16 }}>
          Sarawak is home to more than two dozen indigenous and resident
          communities. Santai is built for all of them — and for everyone who
          finds their way to the seventh floor.
        </p>
      </div>
      <div className="v3-card" style={{ background: "var(--santai-blue-900)", color: "var(--santai-cream-100)", borderColor: "transparent", padding: 20 }}>
        <div className="v3-mini-head" style={{ color: "var(--santai-orange-300)" }}>Where we sit on the island</div>
        <BorneoMap dark />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 14, fontFamily: "var(--font-serif-body)", fontSize: 11.5, lineHeight: 1.5 }}>
          <div>
            <div className="v3-micro" style={{ color: "var(--santai-orange-300)" }}>City</div>
            Miri, Sarawak
          </div>
          <div>
            <div className="v3-micro" style={{ color: "var(--santai-orange-300)" }}>Coast</div>
            South China Sea
          </div>
        </div>
      </div>
    </div>

    {/* One word, three readings — navy panel */}
    <div style={{ marginTop: 24, background: "var(--santai-blue)", color: "var(--santai-cream-100)", padding: "24px 24px", borderRadius: 4, position: "relative", overflow: "hidden" }}>
      <V3Motif name="fern" style={{ width: 220, top: -40, right: -50 }} opacity={0.28} />
      <div className="v3-micro" style={{ color: "var(--santai-orange-300)", position: "relative" }}>One word · three readings · same welcome</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", marginTop: 12, position: "relative" }}>
        {[
          { l: "Thai", big: "peace", trans: "สันติ · the quiet kind", isHan: false },
          { l: "Malay", big: "chill", trans: "santai · take your time", isHan: false },
          { l: "Mandarin", big: "三代", trans: "sān dài · three generations", isHan: true },
        ].map((b, i) => (
          <div key={i} style={{ padding: "0 18px", borderRight: i < 2 ? "1px solid rgba(247,242,228,0.22)" : "none" }}>
            <div className="v3-micro" style={{ color: "var(--santai-orange-300)" }}>{b.l}</div>
            <div className={b.isHan ? "han" : ""} style={{
              fontFamily: b.isHan ? "var(--font-serif)" : "var(--font-serif-display)",
              fontStyle: b.isHan ? "normal" : "italic",
              fontWeight: 700, fontSize: 40, lineHeight: 1, color: "var(--santai-cream-100)", marginTop: 6,
              letterSpacing: b.isHan ? "0.06em" : "-0.01em",
            }}>{b.big}</div>
            <div style={{ fontFamily: "var(--font-serif-elegant)", fontStyle: "italic", fontSize: 11.5, opacity: 0.82, marginTop: 4 }}>{b.trans}</div>
          </div>
        ))}
      </div>
    </div>

    {/* Native flora/fauna cards */}
    <div style={{ marginTop: 22, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
      {[
        { kicker: "Native flora", title: "Rafflesia", note: "The world's largest flower. Sarawak's signature bloom — and our background motif.", motif: "flower-rafflesia" },
        { kicker: "Native fauna", title: "Hornbill", note: "Sarawak's state bird. Spirit guardian of the longhouse.", motif: null },
        { kicker: "Heritage textile", title: "Pua kumbu", note: "Iban patterns from the longhouse loom — woven from forest dyes.", motif: null },
        { kicker: "Living forest", title: "Pitcher plant", note: "Borneo's carnivorous cup, a quiet wonder of the rainforest.", motif: "pitcher-plant" },
      ].map((c, i) => (
        <div key={i} className="v3-card" style={{ background: "var(--santai-brown-700)", color: "var(--santai-cream-100)", borderColor: "transparent", padding: 14, position: "relative", overflow: "hidden", minHeight: 120 }}>
          {c.motif && (
            <img src={`assets/motif-${c.motif}.png`} alt="" style={{ position: "absolute", right: -22, bottom: -22, width: 96, opacity: 0.20,
              filter: "brightness(0) saturate(100%) invert(94%) sepia(7%) saturate(411%) hue-rotate(7deg)" }} />
          )}
          <div className="v3-mini-head" style={{ color: "var(--santai-orange-300)", margin: 0 }}>{c.kicker}</div>
          <div style={{ fontFamily: "var(--font-serif)", fontWeight: 700, fontSize: 18, marginTop: 4, position: "relative" }}>{c.title}</div>
          <div style={{ fontFamily: "var(--font-serif-body)", fontSize: 11, lineHeight: 1.55, opacity: 0.78, marginTop: 6, position: "relative" }}>{c.note}</div>
        </div>
      ))}
    </div>

    <p className="v3-body-text" style={{ color: "var(--santai-brown-500)", marginTop: 22, maxWidth: "62ch" }}>
      One word, three readings. Whichever language you bring to the table, the meaning
      is the same: relax, sit a while, eat well. The kitchen is halal — anyone in Miri
      can pull up a chair without checking first.
    </p>
  </V3Page>
);

// ╔══════════════════════════════════════════════════════════════╗
// ║ 06 · THE VENUE ── Floor 7 (we arrive)                         ║
// ╚══════════════════════════════════════════════════════════════╝
const V3Venue = () => (
  <V3Page tone="cream-50" floor={7} floorName="The Floor" section="IV · The Venue" pageNo={6} totalPages={V3_TOTAL}
    footTag="THE FLOOR · CANADA HILL TERRACE · MIRI SIGN VIEW">
    <V3Motif name="coffee-branch" style={{ width: 340, top: -60, right: -80, transform: "rotate(8deg)" }} opacity={0.12} />

    <FloorTag floor={7} name="The Floor · we've arrived" />

    <div style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr", gap: 28, alignItems: "start", marginTop: 18 }}>
      <div>
        <div className="v3-eyebrow">The Venue</div>
        <h2 className="v3-display v3-display--xl" style={{ color: "var(--santai-brown-700)" }}>
          The doors open.<br/>
          <em style={{ color: "var(--santai-blue-700)" }}>Welcome to the floor.</em>
        </h2>
        <p className="v3-lede" style={{ color: "var(--santai-brown-500)", marginTop: 14 }}>
          A long marble bar. Bulb-lit lettering. Wooden chairs, soft daylight,
          a terrace facing the MIRI sign on Canada Hill. Three distinct spaces —
          one single floor.
        </p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <V3Photo tone="dark" src="assets/photo-dining-wide.jpg"
          briefNum="B·01"
          briefDesc="Main floor — wide shot. Dining tables in foreground, bulb-letter SANTAI sign over marble counter in background, terrace doors visible right."
          briefTag="Required · landscape 3:2"
          style={{ height: 200, borderRadius: 6 }}
        />
      </div>
    </div>

    {/* Address + Hours + Reservations strip */}
    <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr 1fr", gap: 12, marginTop: 22 }}>
      <div className="v3-card" style={{ background: "var(--santai-blue-900)", color: "var(--santai-cream-100)", borderColor: "transparent", padding: 16, position: "relative", overflow: "hidden" }}>
        <V3Motif name="fern" style={{ width: 160, top: -28, right: -36 }} opacity={0.22} />
        <div className="v3-mini-head" style={{ color: "var(--santai-orange-300)", position: "relative" }}>Address</div>
        <div style={{ fontFamily: "var(--font-serif)", fontWeight: 700, fontSize: 14.5, lineHeight: 1.45, marginTop: 4, position: "relative" }}>
          7th Floor, Meritz Hotel<br/>
          Lot 1873 &amp; 1874, Miri, Sarawak<br/>
          <span style={{ fontFamily: "var(--font-serif-elegant)", fontStyle: "italic", fontWeight: 400, fontSize: 11.5, opacity: 0.82, marginTop: 4, display: "inline-block" }}>
            Borneo · Malaysia
          </span>
        </div>
      </div>
      <div className="v3-card" style={{ padding: 16 }}>
        <div className="v3-mini-head" style={{ color: "var(--santai-orange-700)", margin: 0 }}>Hours</div>
        <div style={{ fontFamily: "var(--font-serif-body)", fontSize: 11.5, lineHeight: 1.6, marginTop: 4 }}>
          Mon–Thu · 11:30–22:00<br/>
          Fri–Sat · 11:30–23:00<br/>
          Sunday · 10:00–22:00
        </div>
      </div>
      <div className="v3-card" style={{ background: "var(--santai-orange-300)", color: "var(--santai-brown-900)", borderColor: "transparent", padding: 16 }}>
        <div className="v3-mini-head" style={{ color: "var(--santai-brown-700)", margin: 0 }}>Reservations</div>
        <div style={{ fontFamily: "var(--font-serif-body)", fontSize: 11.5, lineHeight: 1.65, marginTop: 4 }}>
          WhatsApp · +60 11 3310 3688<br/>
          Phone · +60 11 1266 6044<br/>
          IG · <strong>@santaisandai</strong>
        </div>
      </div>
    </div>

    {/* Three spaces */}
    <div style={{ marginTop: 24 }}>
      <div className="v3-eyebrow" style={{ color: "var(--santai-orange-700)" }}>Three spaces · one floor</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14, marginTop: 8 }}>
        {[
          {
            label: "Private Room I",
            t: "The Quiet Room",
            cap: "Up to 14 guests",
            note: "Closed-door dining for small gatherings. Single table, single menu, dedicated host. Family dinners, small corporate lunches.",
            tone: "warm",
            src: "assets/photo-lounge.jpg",
            brief: { n: "B·02", d: "Private Room I — closed-door, single round table set for 8.", tag: "Required · landscape 4:3" },
          },
          {
            label: "Private Room II",
            t: "The Long Room",
            cap: "Up to 30 guests",
            note: "A larger private space for celebrations. Round Chinese banquet tables or one continuous long table — configured to the occasion.",
            tone: "brown",
            src: "assets/photo-event-setup.jpg",
            brief: { n: "B·03", d: "Private Room II — banquet setup with round tables, milestone-meal style.", tag: "Required · landscape 4:3" },
          },
          {
            label: "Outdoor Terrace",
            t: "Canada Hill Terrace",
            cap: "Up to 40 · al fresco",
            note: "Open-air seating facing the MIRI sign on Canada Hill. Sunset hour is the quiet flex — book ahead.",
            tone: "green",
            src: null,
            brief: { n: "B·04", d: "Outdoor terrace — al fresco tables at golden hour, MIRI sign visible in distance.", tag: "TO SHOOT · landscape 4:3" },
          },
        ].map((r, i) => (
          <div key={i} className="v3-card" style={{ padding: 0, overflow: "hidden", background: "var(--santai-cream-100)", borderColor: "rgba(63,23,4,0.10)" }}>
            <V3Photo tone={r.tone} src={r.src}
              briefNum={r.brief.n} briefDesc={r.brief.d} briefTag={r.brief.tag}
              style={{ height: 130, borderRadius: 0 }} />
            <div style={{ padding: "12px 14px 14px" }}>
              <div className="v3-micro" style={{ color: "var(--santai-orange-700)" }}>{r.label} · {r.cap}</div>
              <h3 style={{ fontFamily: "var(--font-serif)", fontWeight: 700, fontSize: 17, margin: "4px 0 6px", letterSpacing: "-0.005em" }}>{r.t}</h3>
              <p style={{ fontFamily: "var(--font-serif-body)", fontSize: 11, lineHeight: 1.55, color: "var(--santai-brown-500)", margin: 0 }}>{r.note}</p>
            </div>
          </div>
        ))}
      </div>
    </div>

    {/* "Best at sunset" pull-line */}
    <div style={{ marginTop: 16, padding: "10px 16px", background: "var(--santai-blue-900)", color: "var(--santai-orange-300)", borderRadius: 2,
      display: "grid", gridTemplateColumns: "auto 1fr auto", alignItems: "center", gap: 14,
      fontFamily: "var(--font-display)", fontWeight: 600, letterSpacing: "0.22em", fontSize: 11, textTransform: "uppercase" }}>
      <span style={{ color: "var(--santai-orange)" }}>●</span>
      <span>View of MIRI sign · Canada Hill</span>
      <span style={{ fontFamily: "var(--font-serif-elegant)", fontStyle: "italic", fontWeight: 400, fontSize: 11, color: "var(--santai-cream-100)", letterSpacing: "0.05em", textTransform: "none" }}>
        Best at sunset · book the terrace
      </span>
    </div>
  </V3Page>
);

Object.assign(window, { V3Borneo, V3Venue });
