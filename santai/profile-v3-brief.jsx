/* global React */
// Asset & Print-Ready Brief — sits next to the 10 pages in the canvas.
// One sheet. Photographer brief + print spec + missing-assets checklist.

const V3Brief = () => (
  <div className="brief-page">
    <div style={{ display: "grid", gridTemplateColumns: "1fr auto", alignItems: "end", marginBottom: 18 }}>
      <div>
        <div style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 10, letterSpacing: "0.26em", textTransform: "uppercase", color: "var(--santai-orange-700)", marginBottom: 6 }}>
          Print Production · v3 Brief
        </div>
        <h1 className="brief-h">
          Print-ready <em>asset list.</em>
        </h1>
        <div style={{ fontFamily: "var(--font-serif-elegant)", fontStyle: "italic", fontSize: 13, color: "var(--santai-brown-500)", marginTop: 4 }}>
          What's missing, what's needed, and how to deliver it for the press.
        </div>
      </div>
      <div style={{ textAlign: "right", fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 10, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--santai-brown-500)" }}>
        Santai Brand Profile<br/>Vol. 01 · 2026<br/>10 pages · A4 portrait
      </div>
    </div>

    {/* PRINT SPEC */}
    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10, marginBottom: 18 }}>
      {[
        { h: "Trim size", b: "210 × 297 mm (A4 portrait)" },
        { h: "Bleed", b: "3 mm all sides → 216 × 303 mm" },
        { h: "Safe area", b: "10 mm inside trim — keep text inside" },
        { h: "Color", b: "CMYK · profile FOGRA 39 · 300 dpi" },
      ].map((s, i) => (
        <div key={i} className="brief-spec-box">
          <h4>{s.h}</h4>
          <p>{s.b}</p>
        </div>
      ))}
    </div>

    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10, marginBottom: 22 }}>
      {[
        { h: "Binding · recommend", b: "12-page saddle-stitched booklet (10 + inside-cover endpapers). Saddle-stitch requires multiples of 4." },
        { h: "Paper · inside", b: "130–150 gsm uncoated cream stock (Munken Lynx or similar). Reads warm." },
        { h: "Paper · cover", b: "250–300 gsm matte uncoated, soft-touch lamination optional. Cream same family." },
        { h: "Finishing", b: "Optional spot-UV on the Santai wordmark · cover. Optional foil (orange) on '7'." },
      ].map((s, i) => (
        <div key={i} className="brief-spec-box">
          <h4>{s.h}</h4>
          <p>{s.b}</p>
        </div>
      ))}
    </div>

    {/* TYPOGRAPHY */}
    <div className="brief-spec-box" style={{ marginBottom: 22, background: "var(--santai-blue-900)", color: "var(--santai-cream-100)", borderColor: "transparent" }}>
      <h4 style={{ color: "var(--santai-orange-300)" }}>Typography · brand fonts to embed</h4>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 14, marginTop: 8, fontFamily: "var(--font-serif-body)", fontSize: 11.5, lineHeight: 1.55 }}>
        <div>
          <strong style={{ color: "var(--santai-orange-300)" }}>Display / headlines:</strong><br/>
          Playfair Display (Castiloga substitute) — used as Bold + Italic.<br/>
          <strong style={{ color: "var(--santai-orange-300)" }}>Editorial / wordmark:</strong><br/>
          Libre Baskerville — Bold + Italic.<br/>
          <strong style={{ color: "var(--santai-orange-300)" }}>Body text:</strong><br/>
          Source Serif Pro — Regular + Italic.
        </div>
        <div>
          <strong style={{ color: "var(--santai-orange-300)" }}>Italic accents:</strong><br/>
          Cormorant Garamond (Codex substitute) — Italic Medium.<br/>
          <strong style={{ color: "var(--santai-orange-300)" }}>UI / micro caps:</strong><br/>
          Familjen Grotesk (Agrandir substitute) — Medium + SemiBold.<br/>
          <strong style={{ color: "var(--santai-orange-300)" }}>To do:</strong> drop licensed Agrandir, Codex, Castiloga .woff2 into <code>fonts/</code> before press.
        </div>
      </div>
    </div>

    {/* PHOTOGRAPHER BRIEF TABLE */}
    <h3 style={{ fontFamily: "var(--font-serif-display)", fontWeight: 700, fontSize: 18, margin: "0 0 8px", color: "var(--santai-brown-700)" }}>
      Photographer shot list · 22 images
    </h3>
    <div style={{ fontFamily: "var(--font-serif-elegant)", fontStyle: "italic", fontSize: 11.5, color: "var(--santai-brown-500)", marginBottom: 8 }}>
      Deliver as 300 dpi TIFF (or sRGB JPEG ≥ 4000 px on long edge). Embed photographer credit + date in EXIF.
    </div>

    <div className="brief-table">
      <div className="brief-table__head">#</div>
      <div className="brief-table__head">Subject</div>
      <div className="brief-table__head">Brief</div>
      <div className="brief-table__head">Aspect</div>
      <div className="brief-table__head">Status</div>

      {[
        { id: "A·01", s: "Bulb-sign hero", b: "Wide shot of illuminated bulb-letter SANTAI sign over marble buffet counter.", a: "3:2 L", st: "HAVE" },
        { id: "A·02", s: "Dining hall", b: "Wooden chairs, dish-photo paintings on the wall, soft daylight.", a: "3:2 L", st: "HAVE" },
        { id: "A·03", s: "Entrance / host", b: "Host stand with orangutan logo card, flower arrangements, welcome sign.", a: "3:4 P", st: "HAVE" },
        { id: "B·01", s: "Main floor wide", b: "Dining tables foreground, bulb sign + terrace doors in frame.", a: "3:2 L", st: "HAVE" },
        { id: "B·02", s: "Private Room I", b: "Closed-door, single round table set for 8, dressed for service.", a: "4:3 L", st: "SHOOT" },
        { id: "B·03", s: "Private Room II", b: "Banquet setup with round tables, full-floral milestone-meal styling.", a: "4:3 L", st: "SHOOT" },
        { id: "B·04", s: "Terrace · golden hour", b: "Al-fresco tables with MIRI sign visible in distance, sunset light.", a: "4:3 L", st: "SHOOT" },
        { id: "C·01", s: "Menu hero", b: "Top-down spread: laksa, kolo mee, ayam pansuh, midin belacan, satay.", a: "16:9 L", st: "SHOOT" },
        { id: "D·01", s: "Coffee packshot", b: "Borneo Rice Coffee bag upright on dark wood, beans + rice spilled in front.", a: "3:4 P", st: "SHOOT" },
        { id: "E·01", s: "Dumpling hero", b: "Printed dumpling box (from your PDF) with 4–5 dumplings + chopsticks. Steam preferred.", a: "3:2 L", st: "SHOOT" },
        { id: "E·02", s: "Kek Lapis Sarawak", b: "Tin opened, slice removed to show 12 layers, cake board prop.", a: "1:1 S", st: "SHOOT" },
        { id: "E·03", s: "Pandan Chiffon", b: "Whole 8\" cake on cream plate, single slice on side, pandan leaf prop.", a: "1:1 S", st: "SHOOT" },
        { id: "E·04", s: "Peanut jar", b: "House-roasted peanuts jar with label, lid off, peanuts spilling on wood.", a: "1:1 S", st: "SHOOT" },
        { id: "E·05", s: "Sambal jar", b: "Sambal belacan jar with red sambal visible through clear glass.", a: "1:1 S", st: "SHOOT" },
        { id: "F·01", s: "Costume hero", b: "Guest in full Iban or Bidayuh costume, three-quarter angle, tungsten warm light.", a: "3:4 P", st: "SHOOT" },
        { id: "F·02–06", s: "Five costumes", b: "Studio packshots (mannequin or flat-lay) of Iban / Bidayuh / Orang Ulu / Malay / Chinese outfits.", a: "1:1 S × 5", st: "SHOOT" },
        { id: "G·01", s: "Logo · vector", b: "Hi-res circular logo .svg or .ai, with safe-zone guides.", a: "Vector", st: "HAVE" },
        { id: "G·02", s: "Logo · monochrome", b: "Single-colour cream and single-colour brown variants.", a: "Vector", st: "HAVE" },
      ].map((r, i) => (
        <React.Fragment key={i}>
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 9, letterSpacing: "0.16em", color: "var(--santai-orange-700)" }}>{r.id}</div>
          <div style={{ fontFamily: "var(--font-serif)", fontWeight: 700, fontSize: 11.5, color: "var(--santai-brown-700)" }}>{r.s}</div>
          <div style={{ fontFamily: "var(--font-serif-body)", fontSize: 10.5, lineHeight: 1.45, color: "var(--santai-brown-500)" }}>{r.b}</div>
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 9, letterSpacing: "0.14em", color: "var(--santai-brown-500)" }}>{r.a}</div>
          <div style={{
            fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 9, letterSpacing: "0.16em",
            color: r.st === "HAVE" ? "var(--santai-green-700)" : "var(--santai-orange-700)",
          }}>{r.st === "HAVE" ? "● HAVE" : "○ SHOOT"}</div>
        </React.Fragment>
      ))}
    </div>

    {/* Copy & data still needed */}
    <div style={{ marginTop: 22, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
      <div className="brief-spec-box">
        <h4>Copy &amp; data still needed</h4>
        <p style={{ marginTop: 4 }}>
          1. Confirm final menu (12 items on p7 are placeholders) ·
          2. Confirm Borneo Rice Coffee origin estates ·
          3. Confirm dumpling flavours &amp; allergens ·
          4. Confirm cake roster &amp; pricing ·
          5. Confirm costume rental price (RM 35 placeholder) ·
          6. Director's foreword (optional · could replace p3 intro paragraph) ·
          7. Inside-back-cover content (currently blank for binding).
        </p>
      </div>
      <div className="brief-spec-box" style={{ background: "var(--santai-orange-300)", color: "var(--santai-brown-700)", borderColor: "transparent" }}>
        <h4 style={{ color: "var(--santai-brown-700)" }}>Before sending to press · 5-step check</h4>
        <p style={{ marginTop: 4 }}>
          1. Replace all <em>TO SHOOT</em> photos with final approved files ·
          2. Embed all fonts &amp; convert text to outline for the cover ·
          3. Flatten transparency, set overprint on black to ON for thin rules ·
          4. Export PDF/X-4 with 3 mm bleed + crop marks ·
          5. Final proof on stock with binder &mdash; check spine ink doesn't crack.
        </p>
      </div>
    </div>
  </div>
);

Object.assign(window, { V3Brief });
