/* global React, V3Page, V3Photo, V3Motif, V3Logo, MeaningBadgeV3, HanStamp, ElevatorRail, BorneoMap, FloorTag */
// V3 · Pages 1–6 — Cover, Contents, History, Values, Borneo, Venue
// Throughline: "Ascent to the Seventh Floor" — every interior page
// carries an elevator rail and a floor tag.

const V3_TOTAL = 10;

// ╔══════════════════════════════════════════════════════════════╗
// ║ 01 · COVER ── Heritage Navy, big serif wordmark              ║
// ╚══════════════════════════════════════════════════════════════╝
const V3Cover = () => (
  <div className="v3 t-navy">
    {/* botanical motifs — bunting feel */}
    <V3Motif name="fern" style={{ width: 480, top: -90, left: -130, transform: "rotate(-22deg)" }} opacity={0.32} />
    <V3Motif name="fern" style={{ width: 480, top: -90, right: -130, transform: "scaleX(-1) rotate(-22deg)" }} opacity={0.32} />
    <V3Motif name="coffee-branch" style={{ width: 320, top: 380, left: -90, transform: "rotate(14deg)" }} opacity={0.18} />
    <V3Motif name="flower-rafflesia" style={{ width: 580, bottom: -220, right: -180 }} opacity={0.22} />

    {/* inner border frame (subtle) */}
    <div style={{ position: "absolute", inset: 30, border: "1px solid rgba(247,242,228,0.16)", pointerEvents: "none", zIndex: 2 }} />

    {/* spine vertical mark */}
    <div style={{ position: "absolute", top: 70, left: 28, writingMode: "vertical-rl", transform: "rotate(180deg)",
      fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 9.5, letterSpacing: "0.32em", textTransform: "uppercase",
      color: "var(--santai-cream-100)", opacity: 0.7, zIndex: 5 }}>
      Vol. 01 · Issue One · Heritage Edition · MMXXVI
    </div>
    <div style={{ position: "absolute", bottom: 70, right: 28, writingMode: "vertical-rl",
      fontFamily: "var(--font-serif-elegant)", fontStyle: "italic", fontSize: 11, letterSpacing: "0.32em", textTransform: "uppercase",
      color: "var(--santai-orange-300)", opacity: 0.78, zIndex: 5 }}>
      Restaurant · Kopitiam · Bar
    </div>

    <div style={{ position: "relative", zIndex: 3, height: "100%", padding: "64px 72px 32px", boxSizing: "border-box",
      display: "flex", flexDirection: "column", justifyContent: "space-between", textAlign: "center" }}>

      {/* TOP — edition / company profile mark */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", textAlign: "left" }}>
        <div>
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 10, letterSpacing: "0.32em", textTransform: "uppercase",
            color: "var(--santai-orange-300)" }}>A Company Profile</div>
          <div style={{ fontFamily: "var(--font-serif-elegant)", fontStyle: "italic", fontSize: 12, color: "var(--santai-cream-100)", opacity: 0.78, marginTop: 4 }}>
            Santai Kopitiam &amp; Restaurant
          </div>
        </div>
        <div style={{ textAlign: "right", fontFamily: "var(--font-serif-elegant)", fontStyle: "italic", fontSize: 12, color: "var(--santai-cream-100)", opacity: 0.88, lineHeight: 1.55 }}>
          <div style={{ fontFamily: "var(--font-display)", fontStyle: "normal", textTransform: "uppercase", letterSpacing: "0.28em", fontSize: 9.5,
            color: "var(--santai-orange-300)", marginBottom: 4 }}>Miri · Sarawak</div>
          Borneo · Malaysia<br/>
          <span style={{ opacity: 0.7 }}>Est. 16.10.2025</span>
        </div>
      </div>

      {/* CENTER — logo + display headline + elevator badge */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>

        <V3Logo size={132} />

        <h1 className="v3-display v3-display--xl" style={{
          fontSize: 120, color: "var(--santai-cream-100)", letterSpacing: "-0.03em", lineHeight: 0.92,
          margin: "10px 0 0",
        }}>
          Santai<span style={{ color: "var(--santai-orange-300)" }}>.</span>
        </h1>
        <span className="han" style={{
          fontFamily: "var(--font-serif)", fontWeight: 700, fontSize: 52, letterSpacing: "0.18em",
          color: "var(--santai-cream-100)", marginTop: -6,
        }}>三代</span>

        {/* Tagline + meaning badge */}
        <div style={{
          fontFamily: "var(--font-serif-elegant)", fontStyle: "italic", fontSize: 24,
          color: "var(--santai-orange-300)", marginTop: 16, lineHeight: 1.18,
        }}>
          Three generations.<br/>
          <span style={{ color: "var(--santai-cream-100)" }}>One long table.</span>
        </div>

        <MeaningBadgeV3 style={{ marginTop: 14, color: "var(--santai-cream-100)" }} />
      </div>

      {/* BOTTOM — elevator destination badge (the metaphor lands here) */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>

        {/* Tiny elevator panel mark */}
        <div style={{ display: "inline-flex", alignItems: "center", gap: 10, color: "var(--santai-orange-300)",
          fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 10, letterSpacing: "0.28em", textTransform: "uppercase" }}>
          <span style={{ width: 28, height: 1, background: "currentColor", opacity: 0.5 }} />
          You are headed up
          <span style={{ width: 28, height: 1, background: "currentColor", opacity: 0.5 }} />
        </div>

        <div style={{
          background: "var(--santai-orange)", color: "var(--santai-brown-900)",
          padding: "12px 28px", display: "flex", alignItems: "center", gap: 14, borderRadius: 2,
          fontFamily: "var(--font-display)", fontWeight: 700, letterSpacing: "0.22em", fontSize: 13, textTransform: "uppercase",
        }}>
          <span style={{ color: "var(--santai-brown-900)", fontSize: 16 }}>▲</span>
          <span>7th Floor · Meritz Hotel</span>
          <span style={{ opacity: 0.4 }}>│</span>
          <span>Miri, Sarawak</span>
        </div>
        <div style={{ fontFamily: "var(--font-serif-elegant)", fontStyle: "italic", fontSize: 11.5,
          color: "var(--santai-cream-100)", opacity: 0.82, letterSpacing: "0.04em" }}>
          Halal · Restaurant · Kopitiam · Bar · Catering · Private Rooms
        </div>
      </div>
    </div>
    <PrintMarks />
  </div>
);

// ╔══════════════════════════════════════════════════════════════╗
// ║ 02 · CONTENTS ── Elevator directory                           ║
// ╚══════════════════════════════════════════════════════════════╝
const V3Contents = () => (
  <V3Page tone="cream" floor={1} floorName="Lobby" section="Contents · The Directory" pageNo={2} totalPages={V3_TOTAL}>
    <V3Motif name="pitcher-plant" style={{ width: 340, top: -70, right: -90, transform: "rotate(-10deg)" }} opacity={0.13} />
    <V3Motif name="coffee-branch" style={{ width: 280, bottom: 100, left: -80, transform: "rotate(20deg)" }} opacity={0.11} />

    <FloorTag floor={1} name="Lobby · You are here" />

    <div style={{ display: "grid", gridTemplateColumns: "1.1fr 1.4fr", gap: 36, alignItems: "start", marginTop: 18, flex: 1 }}>
      {/* LEFT: intro + promise */}
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <div className="v3-eyebrow">A short profile · ten pages</div>
        <h2 className="v3-display v3-display--xl" style={{ color: "var(--santai-brown-700)" }}>
          Going up.<br/>
          <em style={{ color: "var(--santai-blue-700)" }}>Seventh floor.</em>
        </h2>
        <p className="v3-lede" style={{ color: "var(--santai-brown-500)" }}>
          You're standing in the lobby of Meritz Hotel. This little booklet rides up
          with you. By the time the doors open at the seventh floor, you'll know who
          we are, what we live by, and what's coming out of the kitchen.
        </p>

        <div className="v3-card" style={{ marginTop: 8, background: "var(--santai-blue-900)", color: "var(--santai-cream-100)", borderColor: "transparent" }}>
          <div className="v3-eyebrow" style={{ color: "var(--santai-orange-300)", margin: 0 }}>The promise, in one line</div>
          <div style={{ fontFamily: "var(--font-serif-display)", fontStyle: "italic", fontWeight: 500, fontSize: 22, lineHeight: 1.22, color: "var(--santai-cream-100)", marginTop: 8 }}>
            We don't just cook meals — we cook meanings.
          </div>
        </div>

        <MeaningBadgeV3 style={{ alignSelf: "flex-start", color: "var(--santai-blue-700)", marginTop: 8 }} />
      </div>

      {/* RIGHT: contents = elevator floor directory */}
      <div>
        <div className="v3-eyebrow" style={{ color: "var(--santai-orange-700)" }}>Floor Directory</div>
        <div style={{ fontFamily: "var(--font-display)", fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", fontWeight: 600,
          color: "var(--santai-brown-500)", opacity: 0.7, marginBottom: 8 }}>
          Floor · Chapter · Page
        </div>
        <div className="v3-toc">
          {[
            { fl: "F1", ti: "Cover", sub: "Title page", pg: "01", on: false },
            { fl: "F1", ti: "Contents", sub: "This page · the directory", pg: "02", on: true },
            { fl: "F1", ti: "History & Overview", sub: "A short story so far", pg: "03" },
            { fl: "F2", ti: "Vision · Mission · Values", sub: "What we live by", pg: "04" },
            { fl: "F3", ti: "Rooted in Borneo", sub: "Where we sit on the island", pg: "05" },
            { fl: "F7", ti: "The Venue", sub: "Three spaces on one floor", pg: "06" },
            { fl: "F7", ti: "The Restaurant Menu", sub: "Halal dine-in · kopitiam · bar", pg: "07" },
            { fl: "F7", ti: "Borneo Rice Coffee", sub: "Our flagship drinks line", pg: "08" },
            { fl: "F7", ti: "The Take-Home Shelf", sub: "Dumplings · cakes · peanuts", pg: "09" },
            { fl: "F7", ti: "Costume & Photo Room", sub: "Sarawak in your camera roll", pg: "10" },
          ].map((r, i) => (
            <div key={i} className={`v3-toc__row ${r.on ? "v3-toc__row--on" : ""}`}>
              <div className="v3-toc__floor">{r.fl}</div>
              <div className="v3-toc__title">
                {r.ti}
                {r.sub && <em>{r.sub}</em>}
              </div>
              <div className="v3-toc__pg">{r.pg}</div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 18, fontFamily: "var(--font-serif-elegant)", fontStyle: "italic", fontSize: 11,
          color: "var(--santai-brown-500)", opacity: 0.78, letterSpacing: "0.04em" }}>
          The orange pip on the elevator rail (left margin) shows which floor you're on.
        </div>
      </div>
    </div>
  </V3Page>
);

// ╔══════════════════════════════════════════════════════════════╗
// ║ 03 · HISTORY & OVERVIEW ── Floor 1                            ║
// ╚══════════════════════════════════════════════════════════════╝
const V3History = () => (
  <V3Page tone="cream-50" floor={1} floorName="The Heritage" section="I · History & Overview" pageNo={3} totalPages={V3_TOTAL}>
    <V3Motif name="fern" style={{ width: 380, top: -50, right: -90, transform: "rotate(18deg)" }} opacity={0.10} />
    <V3Motif name="pitcher-plant" style={{ width: 260, bottom: 110, left: -50, transform: "rotate(-8deg)" }} opacity={0.10} />

    <FloorTag floor={1} name="The Heritage" />

    <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 32, alignItems: "start", marginTop: 18 }}>
      <div>
        <div className="v3-eyebrow">A short story, still being written</div>
        <h2 className="v3-display v3-display--xl" style={{ color: "var(--santai-brown-700)" }}>
          One little restaurant,<br/>
          <em style={{ color: "var(--santai-blue-700)" }}>one big dream.</em>
        </h2>
      </div>
      <div style={{ paddingTop: 6 }}>
        <V3Photo
          tone="dark"
          src="assets/photo-neon-sign.jpg"
          briefNum="A·01"
          briefDesc="Wide hero · the illuminated bulb-letter SANTAI sign over the marble bar counter."
          briefTag="Required · landscape 3:2"
          style={{ height: 220, borderRadius: 6 }}
        />
      </div>
    </div>

    <div style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr", gap: 32, alignItems: "start", marginTop: 24 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <p className="v3-body-text" style={{ color: "var(--santai-brown-700)" }}>
          <strong style={{ fontFamily: "var(--font-serif)", fontSize: 13, color: "var(--santai-brown-900)" }}>Santai</strong> is a halal
          restaurant, kopitiam and bar on the seventh floor of Meritz Hotel, Miri.
          The name reads three ways: <em>peace</em> in Thai, <em>chill</em> in Malay, and
          <span className="han"> <em>三代</em></span> in Mandarin — three generations sharing one meal.
        </p>
        <p className="v3-body-text" style={{ color: "var(--santai-brown-500)" }}>
          We opened our doors on 16 October 2025 with a long marble bar, warm
          bulb-lit lettering, wooden chairs, and a terrace overlooking Canada
          Hill — where the MIRI sign sits above the city. The kitchen is halal.
          The welcome is universal. The food is rooted in Borneo.
        </p>
        <p className="v3-body-text" style={{ color: "var(--santai-brown-500)" }}>
          Every dish has a story. Some are heirloom recipes from our grandparents.
          Some are inspired by today's fast-changing palate. Some hint at what
          the next generation will crave. You may come for the food. We hope
          you stay for the stories.
        </p>

        {/* Timeline strip — three generations as anchors */}
        <div style={{ marginTop: 12, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 0, borderTop: "1px solid var(--santai-brown-700)", borderBottom: "1px solid rgba(63,23,4,0.18)", padding: "16px 0" }}>
          {[
            { roman: "I.", h: "Yesterday", k: "Heirloom recipes", note: "Grandmother's kitchen — laksa pastes, kaya stirred for an hour, rendang on charcoal." },
            { roman: "II.", h: "Today", k: "The fast-changing palate", note: "What people in Miri want for lunch right now — halal, fresh, generous, fast." },
            { roman: "III.", h: "Tomorrow", k: "Hints of what's next", note: "A take-home shelf, a costume photo room, a Borneo-grown coffee line." },
          ].map((g, i) => (
            <div key={i} style={{ paddingRight: 14, borderRight: i < 2 ? "1px solid rgba(63,23,4,0.18)" : "none", paddingLeft: i > 0 ? 14 : 0 }}>
              <div style={{ fontFamily: "var(--font-serif-display)", fontStyle: "italic", fontWeight: 700, color: "var(--santai-blue-700)", fontSize: 26, lineHeight: 1 }}>{g.roman}</div>
              <div style={{ fontFamily: "var(--font-serif)", fontWeight: 700, fontSize: 15, color: "var(--santai-brown-700)", marginTop: 4 }}>{g.h}</div>
              <div style={{ fontFamily: "var(--font-serif-elegant)", fontStyle: "italic", color: "var(--santai-blue-700)", fontSize: 11.5, marginTop: 2 }}>{g.k}</div>
              <div style={{ fontFamily: "var(--font-serif-body)", fontSize: 11, lineHeight: 1.5, color: "var(--santai-brown-500)", marginTop: 6 }}>{g.note}</div>
            </div>
          ))}
        </div>

        {/* Fact strip */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginTop: 16 }}>
          {[
            { l: "Founded", v: "16 Oct 2025" },
            { l: "Floor", v: "7F · Meritz" },
            { l: "Kitchen", v: "Halal certified" },
            { l: "Capacity", v: "~120 seats" },
          ].map((f, i) => (
            <div key={i}>
              <div className="v3-micro" style={{ color: "var(--santai-orange-700)" }}>{f.l}</div>
              <div style={{ fontFamily: "var(--font-serif)", fontWeight: 700, fontSize: 14, color: "var(--santai-brown-700)", marginTop: 2 }}>{f.v}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <V3Photo
          tone="warm"
          src="assets/photo-dining-hall.jpg"
          briefNum="A·02"
          briefDesc="Dining hall — wide shot showing wooden chairs, marble counter, dish-photo paintings on the wall."
          briefTag="Required · landscape 3:2"
          style={{ height: 160, borderRadius: 6 }}
        />
        <V3Photo
          tone="cream"
          src="assets/photo-entrance.jpg"
          briefNum="A·03"
          briefDesc="Entrance — host stand with welcome sign, orangutan logo visible."
          briefTag="Required · portrait 3:4"
          style={{ height: 160, borderRadius: 6 }}
        />
        <div className="v3-card" style={{ padding: 14, background: "var(--santai-brown-700)", color: "var(--santai-cream-100)", borderColor: "transparent" }}>
          <div className="v3-mini-head" style={{ color: "var(--santai-orange-300)" }}>The view from up here</div>
          <div style={{ fontFamily: "var(--font-serif-display)", fontStyle: "italic", fontSize: 18, lineHeight: 1.25 }}>
            South China Sea on the horizon, the MIRI sign on Canada Hill, the
            whole city in the foreground.
          </div>
        </div>
      </div>
    </div>
  </V3Page>
);

// ╔══════════════════════════════════════════════════════════════╗
// ║ 04 · VISION · MISSION · VALUES ── Floor 2                     ║
// ╚══════════════════════════════════════════════════════════════╝
const V3Values = () => (
  <V3Page tone="navy" floor={2} floorName="The Compass" section="II · Vision · Mission · Values" pageNo={4} totalPages={V3_TOTAL}
    footTag="WHAT WE LIVE BY · 三代 · MOVE FORWARD TOGETHER">
    <V3Motif name="coffee-branch" style={{ width: 360, top: -60, right: -100, transform: "rotate(-12deg)" }} opacity={0.20} />
    <V3Motif name="flower-rafflesia" style={{ width: 360, bottom: 80, left: -110 }} opacity={0.14} />

    <FloorTag floor={2} name="The Compass" />

    <div style={{ marginTop: 18 }}>
      <div className="v3-eyebrow">Vision · Mission · Values</div>
      <h2 className="v3-display v3-display--xl" style={{ color: "var(--santai-cream-100)" }}>
        What we<br/>
        <em style={{ color: "var(--santai-orange-300)" }}>live by.</em>
      </h2>
    </div>

    {/* Three columns */}
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", marginTop: 28, gap: 0 }}>
      {[
        {
          roman: "I.",
          label: "Vision",
          title: "A table that bridges yesterday, today & tomorrow.",
          body: "Connecting people across race, culture, generation — all through food. A small restaurant carrying a big dream for Miri, Sarawak, and beyond.",
        },
        {
          roman: "II.",
          label: "Mission",
          title: "Cook meanings, not just meals.",
          body: "Every plate carries a story — heirloom recipe, today's craving, or a hint of what's next. Halal kitchen, warm room, unhurried hospitality.",
        },
        {
          roman: "III.",
          label: "Values",
          title: "Move forward together. Celebrate the differences.",
          body: "The Sarawak way. Keep what works, adapt what doesn't, never serve a meal that argues with the room.",
        },
      ].map((v, i) => (
        <div key={i} style={{
          padding: "0 22px",
          borderRight: i < 2 ? "1px solid rgba(247,242,228,0.2)" : "none",
        }}>
          <div style={{ fontFamily: "var(--font-serif-display)", fontStyle: "italic", fontWeight: 700, color: "var(--santai-orange-300)", fontSize: 38, lineHeight: 1 }}>{v.roman}</div>
          <div className="v3-micro" style={{ color: "rgba(247,242,228,0.65)", marginTop: 10 }}>{v.label}</div>
          <h3 style={{ fontFamily: "var(--font-serif)", fontWeight: 700, fontSize: 22, lineHeight: 1.15, margin: "8px 0 10px", color: "var(--santai-cream-100)" }}>{v.title}</h3>
          <p className="v3-body-text" style={{ color: "rgba(247,242,228,0.82)", margin: 0 }}>{v.body}</p>
        </div>
      ))}
    </div>

    {/* How values show up — 4 chips */}
    <div style={{ marginTop: 32 }}>
      <div className="v3-eyebrow" style={{ color: "var(--santai-orange-300)" }}>How those values show up — every shift</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginTop: 12 }}>
        {[
          { t: "Halal first", sub: "Certified kitchen. Universal welcome at the door." },
          { t: "Family-style", sub: "Plates travel the table. Nobody eats alone." },
          { t: "Local hands", sub: "Sarawak suppliers, Borneo farms, Miri staff." },
          { t: "Slow welcome", sub: "Santai means unhurried. We mean it." },
        ].map((v, i) => (
          <div key={i} className="v3-card" style={{ padding: "14px 16px" }}>
            <div className="v3-mini-head" style={{ color: "var(--santai-orange-300)", margin: 0 }}>{String(i + 1).padStart(2, "0")} · {v.t}</div>
            <div style={{ fontFamily: "var(--font-serif-body)", fontSize: 11.5, lineHeight: 1.55, opacity: 0.82, marginTop: 6 }}>
              {v.sub}
            </div>
          </div>
        ))}
      </div>
    </div>

    {/* Big equation — the brand's signature device */}
    <div style={{ marginTop: 28, padding: "22px 26px", background: "var(--santai-orange-300)", color: "var(--santai-brown-900)", borderRadius: 4,
      display: "grid", gridTemplateColumns: "auto 1fr", gap: 28, alignItems: "center" }}>
      <div className="v3-eq" style={{ fontSize: 64, color: "var(--santai-brown-900)" }}>
        1 <span className="op">+</span> 1 <span className="op">=</span> <span className="res" style={{ color: "var(--santai-brown-900)" }}>3</span>
      </div>
      <div>
        <div className="v3-micro" style={{ color: "var(--santai-brown-700)" }}>The through-line · our signature math</div>
        <div style={{ fontFamily: "var(--font-serif-display)", fontStyle: "italic", fontWeight: 500, fontSize: 20, marginTop: 4, lineHeight: 1.25 }}>
          You + us = three generations. Yesterday's recipe, today's plate, tomorrow's craving.
        </div>
      </div>
    </div>
  </V3Page>
);

Object.assign(window, { V3_TOTAL, V3Cover, V3Contents, V3History, V3Values });
