/* global React, V3Page, V3Photo, V3Motif, MeaningBadgeV3, HanStamp, FloorTag, V3_TOTAL */
// V3 · Pages 7–10 — Restaurant Menu, Borneo Rice Coffee, Take-Home Shelf, Costume Room

// ╔══════════════════════════════════════════════════════════════╗
// ║ 07 · THE RESTAURANT MENU ── Floor 7 (Kitchen Pass)            ║
// ╚══════════════════════════════════════════════════════════════╝
const V3Menu = () => (
  <V3Page tone="cream" floor={7} floorName="The Kitchen Pass" section="V · The Restaurant Menu" pageNo={7} totalPages={V3_TOTAL}
    footTag="HALAL · SARAWAK · DAILY 11:30 – LATE">
    <V3Motif name="coffee-branch" style={{ width: 320, top: -50, right: -80, transform: "rotate(-6deg)" }} opacity={0.13} />
    <V3Motif name="fern" style={{ width: 280, bottom: 100, left: -100, transform: "rotate(20deg)" }} opacity={0.10} />

    <FloorTag floor={7} name="The Kitchen Pass" />

    <div style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr", gap: 24, alignItems: "end", marginTop: 18 }}>
      <div>
        <div className="v3-eyebrow">The Flagship</div>
        <h2 className="v3-display v3-display--xl" style={{ color: "var(--santai-brown-700)" }}>
          The Santai<br/>
          <em style={{ color: "var(--santai-blue-700)" }}>Menu.</em>
        </h2>
        <div style={{ fontFamily: "var(--font-display)", fontWeight: 600, letterSpacing: "0.22em", fontSize: 11, textTransform: "uppercase", color: "var(--santai-brown-500)", marginTop: 10 }}>
          Restaurant · Kopitiam · Bar
        </div>
      </div>
      <div style={{ textAlign: "right", paddingBottom: 6 }}>
        <div className="v3-micro" style={{ color: "var(--santai-orange-700)" }}>Average per head</div>
        <div style={{ fontFamily: "var(--font-serif-display)", fontWeight: 700, fontSize: 36, color: "var(--santai-orange-700)", lineHeight: 1, marginTop: 2 }}>
          RM 25 – 60
        </div>
        <div style={{ fontFamily: "var(--font-serif-elegant)", fontStyle: "italic", fontSize: 11.5, color: "var(--santai-brown-500)", marginTop: 4 }}>
          dine-in · halal throughout
        </div>
      </div>
    </div>

    {/* Hero image full-bleed */}
    <V3Photo tone="warm" src="assets/photo-dining-detail.jpg"
      briefNum="C·01"
      briefDesc="Hero food spread — at least 5 signature dishes laid out top-down on a wooden table: Sarawak laksa, kolo mee, ayam pansuh, midin belacan, satay. Natural daylight."
      briefTag="Required · landscape 16:9 · top-down"
      style={{ height: 180, marginTop: 16, borderRadius: 6 }}
    />

    {/* Menu sections — two columns */}
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, marginTop: 22 }}>
      <div>
        <div className="v3-eyebrow" style={{ color: "var(--santai-orange-700)" }}>Restaurant · Signature dishes</div>
        <div>
          {[
            { n: "01", name: "Sarawak Laksa", trans: "the morning classic, rich & aromatic", price: "18", diet: "Halal" },
            { n: "02", name: "Kolo Mee", trans: "springy egg noodles, char siu, scallion", price: "14", diet: "Halal" },
            { n: "03", name: "Ayam Pansuh", trans: "chicken cooked in bamboo with lemongrass", price: "28", diet: "Halal" },
            { n: "04", name: "Midin Belacan", trans: "wild jungle fern · shrimp paste · garlic", price: "22", diet: "Halal" },
            { n: "05", name: "Nasi Lemak Rendang", trans: "coconut rice, slow-cooked beef rendang", price: "24", diet: "Halal" },
            { n: "06", name: "Chicken Satay (10)", trans: "charcoal-grilled · house peanut sauce", price: "26", diet: "Halal" },
          ].map((d) => (
            <div key={d.n} className="v3-menu-row">
              <div className="v3-menu-row__num">{d.n}</div>
              <div className="v3-menu-row__name">{d.name}<em>{d.trans}</em></div>
              <div className="v3-menu-row__diet">{d.diet}</div>
              <div className="v3-menu-row__price">RM {d.price}</div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <div className="v3-eyebrow" style={{ color: "var(--santai-orange-700)" }}>Kopitiam · Bar · Bites</div>
        <div>
          {[
            { n: "07", name: "Santai Kopi-O", trans: "traditional black kopi · house-roasted blend", price: "6", diet: "Halal" },
            { n: "08", name: "Borneo Rice Coffee", trans: "our flagship · grown, milled, roasted in Sarawak", price: "9", diet: "Signature" },
            { n: "09", name: "Pandan Kaya Toast", trans: "thick-cut bread · house-stirred coconut kaya", price: "8", diet: "Halal" },
            { n: "10", name: "Roasted Peanuts", trans: "house jar · with cold beer (or kopi)", price: "8", diet: "Snack" },
            { n: "11", name: "Mocktails of the day", trans: "rotating fruit-forward · ask your server", price: "16", diet: "Halal" },
            { n: "12", name: "Coffee Cakes (sliced)", trans: "kek lapis · pandan · today's cake", price: "12", diet: "Sweet" },
          ].map((d) => (
            <div key={d.n} className="v3-menu-row">
              <div className="v3-menu-row__num">{d.n}</div>
              <div className="v3-menu-row__name">{d.name}<em>{d.trans}</em></div>
              <div className="v3-menu-row__diet">{d.diet}</div>
              <div className="v3-menu-row__price">RM {d.price}</div>
            </div>
          ))}
        </div>
      </div>
    </div>

    <div style={{ marginTop: 16, fontFamily: "var(--font-serif-elegant)", fontStyle: "italic", fontSize: 11.5, color: "var(--santai-brown-500)", textAlign: "center", opacity: 0.78 }}>
      Prices in Malaysian Ringgit · taxes included · full menu &amp; daily specials on the QR card at every table.
    </div>
  </V3Page>
);

// ╔══════════════════════════════════════════════════════════════╗
// ║ 08 · BORNEO RICE COFFEE ── Floor 7 (Kopitiam Counter)         ║
// ╚══════════════════════════════════════════════════════════════╝
const V3Coffee = () => (
  <V3Page tone="brown" floor={7} floorName="The Kopitiam Counter" section="VI · Borneo Rice Coffee" pageNo={8} totalPages={V3_TOTAL}
    footTag="BORNEO RICE COFFEE · GROWN · MILLED · ROASTED IN SARAWAK">
    <V3Motif name="coffee-branch" style={{ width: 460, top: -80, left: -120, transform: "rotate(-18deg)" }} opacity={0.22} />
    <V3Motif name="coffee-branch" style={{ width: 360, bottom: -80, right: -100, transform: "scaleX(-1) rotate(-12deg)" }} opacity={0.18} />

    <FloorTag floor={7} name="The Kopitiam Counter" />

    <div style={{ display: "grid", gridTemplateColumns: "1.05fr 1fr", gap: 28, alignItems: "start", marginTop: 18 }}>
      <div>
        <div className="v3-eyebrow" style={{ color: "var(--santai-orange-300)" }}>Flagship · Take-home shelf</div>
        <h2 className="v3-display v3-display--xl" style={{ color: "var(--santai-cream-100)" }}>
          Borneo<br/>
          <em style={{ color: "var(--santai-orange-300)" }}>Rice Coffee.</em>
        </h2>
        <p className="v3-lede" style={{ color: "rgba(247,242,228,0.85)", marginTop: 16 }}>
          A Sarawak-grown blend roasted the kopitiam way — robusta beans dark-roasted with a hint
          of toasted rice and Borneo palm sugar. Bittersweet, smoky, unmistakably ours.
        </p>

        {/* 1 + 1 = 3 equation re-purposed for the coffee */}
        <div style={{ marginTop: 22, padding: "18px 22px", background: "rgba(247,242,228,0.08)", borderRadius: 4, border: "1px solid rgba(247,242,228,0.18)" }}>
          <div className="v3-micro" style={{ color: "var(--santai-orange-300)" }}>The blend, in one line</div>
          <div style={{
            fontFamily: "var(--font-serif-display)", fontWeight: 700, fontSize: 38, lineHeight: 0.95,
            color: "var(--santai-cream-100)", marginTop: 6, letterSpacing: "-0.02em",
          }}>
            Bean <span className="op" style={{ fontFamily: "var(--font-serif-elegant)", fontStyle: "italic", fontWeight: 500, opacity: 0.6 }}>+</span> Rice
            <span className="op" style={{ fontFamily: "var(--font-serif-elegant)", fontStyle: "italic", fontWeight: 500, opacity: 0.6, margin: "0 10px" }}>+</span> Palm sugar
            <span style={{ fontFamily: "var(--font-serif-elegant)", fontStyle: "italic", fontWeight: 500, opacity: 0.6, margin: "0 10px" }}>=</span>
            <span style={{ color: "var(--santai-orange)" }}>Santai Kopi</span>
          </div>
          <div style={{ fontFamily: "var(--font-serif-elegant)", fontStyle: "italic", fontSize: 12, opacity: 0.78, marginTop: 6 }}>
            Roasted slow over wood-coal, batch-cooled on a copper tray.
          </div>
        </div>

        {/* Tasting notes */}
        <div style={{ marginTop: 22 }}>
          <div className="v3-micro" style={{ color: "var(--santai-orange-300)" }}>Tasting notes</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, marginTop: 8 }}>
            {[
              { l: "Aroma", v: "Smoky · toasted grain · dark cocoa" },
              { l: "Body", v: "Full · syrupy · low acidity" },
              { l: "Finish", v: "Caramel · palm sugar · long" },
            ].map((t, i) => (
              <div key={i} style={{ borderTop: "1px solid rgba(247,242,228,0.22)", paddingTop: 8 }}>
                <div className="v3-micro" style={{ opacity: 0.7 }}>{t.l}</div>
                <div style={{ fontFamily: "var(--font-serif-body)", fontSize: 11.5, lineHeight: 1.5, opacity: 0.86, marginTop: 4 }}>{t.v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right: packshot + SKU lineup */}
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <V3Photo tone="brown" src={null}
          briefNum="D·01"
          briefDesc="Hero packshot — Borneo Rice Coffee bag stood up on a dark wooden surface, with a single bowl of beans + rice spilled in front. Warm side-light."
          briefTag="TO SHOOT · portrait 3:4"
          style={{ height: 280, borderRadius: 6 }}
        />

        {/* SKU strip */}
        <div className="v3-card" style={{ padding: 14, background: "rgba(247,242,228,0.06)", borderColor: "rgba(247,242,228,0.16)" }}>
          <div className="v3-micro" style={{ color: "var(--santai-orange-300)" }}>The line · three formats</div>
          <div style={{ display: "grid", gap: 8, marginTop: 8 }}>
            {[
              { sku: "BRC-WB-250", n: "Whole Bean · 250g bag", p: "42" },
              { sku: "BRC-GD-200", n: "Ground for kopitiam sock · 200g pouch", p: "36" },
              { sku: "BRC-DB-10",  n: "Drip-bag pack · 10 single-serve", p: "32" },
            ].map((s) => (
              <div key={s.sku} style={{ display: "grid", gridTemplateColumns: "auto 1fr auto", gap: 10, alignItems: "baseline", paddingBottom: 6, borderBottom: "1px dashed rgba(247,242,228,0.22)" }}>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 9, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--santai-orange-300)", fontWeight: 600 }}>{s.sku}</div>
                <div style={{ fontFamily: "var(--font-serif-body)", fontSize: 11.5, color: "var(--santai-cream-100)" }}>{s.n}</div>
                <div style={{ fontFamily: "var(--font-serif-display)", fontWeight: 700, fontSize: 14, color: "var(--santai-orange-300)" }}>RM {s.p}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>

    {/* Bottom band: provenance + wholesale */}
    <div style={{ marginTop: 24, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
      {[
        { l: "Origin", v: "Sarawak highlands · Long Banga & Bario" },
        { l: "Roast", v: "Medium-dark · 14-min batch · wood-coal" },
        { l: "Best by", v: "12 months from roast date stamp" },
        { l: "Wholesale", v: "MOQ 50 units · trade@santai.my" },
      ].map((f, i) => (
        <div key={i}>
          <div className="v3-micro" style={{ color: "var(--santai-orange-300)" }}>{f.l}</div>
          <div style={{ fontFamily: "var(--font-serif-body)", fontSize: 11.5, lineHeight: 1.5, opacity: 0.88, marginTop: 4 }}>{f.v}</div>
        </div>
      ))}
    </div>
  </V3Page>
);

// ╔══════════════════════════════════════════════════════════════╗
// ║ 09 · THE TAKE-HOME SHELF ── Dumplings + Cakes + Peanuts       ║
// ╚══════════════════════════════════════════════════════════════╝
const V3Shelf = () => (
  <V3Page tone="cream" floor={7} floorName="The Take-Home Shelf" section="VII · The Take-Home Shelf" pageNo={9} totalPages={V3_TOTAL}
    footTag="FROM OUR KITCHEN · TO YOUR SHELF · 三代">
    <V3Motif name="flower-rafflesia" style={{ width: 320, bottom: 80, left: -100 }} opacity={0.12} />
    <V3Motif name="fern" style={{ width: 280, top: -40, right: -80, transform: "rotate(20deg)" }} opacity={0.10} />

    <FloorTag floor={7} name="The Take-Home Shelf" />

    <div style={{ display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: 28, alignItems: "end", marginTop: 18 }}>
      <div>
        <div className="v3-eyebrow">From kitchen, to your shelf</div>
        <h2 className="v3-display v3-display--xl" style={{ color: "var(--santai-brown-700)" }}>
          Take Santai<br/>
          <em style={{ color: "var(--santai-blue-700)" }}>home with you.</em>
        </h2>
      </div>
      <div style={{ paddingBottom: 6 }}>
        <p className="v3-body-text" style={{ color: "var(--santai-brown-500)" }}>
          Buy at the host stand, in-room via Meritz hospitality, or wholesale by the case.
          We ship across Sarawak; Peninsular MY on request. <strong>Trade enquiries:</strong> trade@santai.my
        </p>
      </div>
    </div>

    {/* HERO — Dumplings (full width) */}
    <div style={{ marginTop: 22, display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 16 }}>
      <V3Photo tone="warm" src={null}
        briefNum="E·01"
        briefDesc="Hero packshot — Santai dumpling box (the printed packaging from your existing PDF) with 4-5 dumplings spilled out on a wooden board with chopsticks. Steam rising preferred."
        briefTag="TO SHOOT · landscape 3:2"
        style={{ minHeight: 220, borderRadius: 6 }}
      />
      <div className="v3-card" style={{ display: "flex", flexDirection: "column", gap: 8, padding: 18, justifyContent: "center", background: "var(--santai-brown-700)", color: "var(--santai-cream-100)", borderColor: "transparent" }}>
        <span className="v3-chip v3-chip--filled" style={{ alignSelf: "flex-start" }}>The signature</span>
        <h3 className="v3-display v3-display--md" style={{ color: "var(--santai-cream-100)", margin: "4px 0 0", fontSize: 32 }}>
          Santai Dumplings
        </h3>
        <div className="v3-mini-head" style={{ color: "var(--santai-orange-300)", margin: 0 }}>Hand-folded · frozen · 12 per pack</div>
        <p style={{ fontFamily: "var(--font-serif-body)", fontSize: 11.5, lineHeight: 1.55, opacity: 0.85, margin: 0 }}>
          Halal chicken &amp; cabbage filling, wrapped fresh every morning, snap-frozen
          for the shelf. Pan-fry to crisp, or steam for tender. Three flavours rotating.
        </p>
        <hr className="v3-dots" style={{ margin: "8px 0" }} />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 12 }}>
          <div>
            <div className="v3-micro" style={{ color: "var(--santai-orange-300)" }}>SKU · price</div>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", fontWeight: 600, color: "var(--santai-orange-300)" }}>SAN-DUMP-01 · RM 28</div>
          </div>
          <div style={{ fontFamily: "var(--font-serif-elegant)", fontStyle: "italic", fontSize: 11.5, opacity: 0.78 }}>3 flavours rotating</div>
        </div>
      </div>
    </div>

    {/* GRID — Cakes, Peanuts, Sambal, Kaya */}
    <div style={{ marginTop: 22 }}>
      <div className="v3-eyebrow" style={{ color: "var(--santai-orange-700)" }}>Also on the shelf</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginTop: 8 }}>
        {[
          { sku: "SAN-CAKE-01", name: "Kek Lapis Sarawak", note: "Layered spice cake · 1 lb tin · 12 layers", price: "65", tone: "warm",
            brief: { n: "E·02", d: "Kek Lapis tin opened, slice removed showing layers." } },
          { sku: "SAN-CAKE-02", name: "Pandan Chiffon", note: "Light, fragrant · whole 8\" cake", price: "48", tone: "green",
            brief: { n: "E·03", d: "Whole pandan chiffon on a cream plate, single slice on side." } },
          { sku: "SAN-NUTS-01", name: "Roasted Peanuts", note: "House-roasted with garlic · 150g jar", price: "16", tone: "brown",
            brief: { n: "E·04", d: "Peanut jar with label, lid off, peanuts spilling onto wood." } },
          { sku: "SAN-SAM-01", name: "Sambal Belacan", note: "Shrimp paste · chilli · 180g jar", price: "18", tone: "warm",
            brief: { n: "E·05", d: "Sambal jar with red sambal visible through clear glass." } },
        ].map((p) => (
          <div key={p.sku} className="v3-card" style={{ padding: 12 }}>
            <V3Photo tone={p.tone} src={null}
              briefNum={p.brief.n} briefDesc={p.brief.d} briefTag="TO SHOOT · square 1:1"
              className="v3-cat__img"
            />
            <div className="v3-cat__row" style={{ marginTop: 8 }}>
              <h4 className="v3-cat__name">{p.name}</h4>
              <div className="v3-cat__price">RM {p.price}</div>
            </div>
            <div className="v3-cat__sku">{p.sku}</div>
            <p className="v3-cat__desc" style={{ marginTop: 4 }}>{p.note}</p>
          </div>
        ))}
      </div>
    </div>

    {/* MORE TO COME strip */}
    <div style={{ marginTop: 18, padding: "14px 18px", background: "var(--santai-blue-900)", color: "var(--santai-cream-100)", borderRadius: 4,
      display: "grid", gridTemplateColumns: "auto 1fr", gap: 18, alignItems: "center" }}>
      <div className="v3-eq" style={{ fontSize: 36, color: "var(--santai-cream-100)" }}>
        +<span style={{ color: "var(--santai-orange-300)" }}>?</span>
      </div>
      <div>
        <div className="v3-micro" style={{ color: "var(--santai-orange-300)" }}>More to come · roadmap</div>
        <div style={{ fontFamily: "var(--font-serif-elegant)", fontStyle: "italic", fontSize: 13.5, marginTop: 4, lineHeight: 1.5 }}>
          Pandan kaya jars · Sarawak black pepper · gift hampers · frozen rendang
          packs · an online shop · a second floor (eventually). Watch this space.
        </div>
      </div>
    </div>
  </V3Page>
);

// ╔══════════════════════════════════════════════════════════════╗
// ║ 10 · CULTURAL COSTUME & PHOTO ── Floor 7 (Photo Room)         ║
// ╚══════════════════════════════════════════════════════════════╝
const V3Costume = () => (
  <V3Page tone="navy" floor={7} floorName="The Photo Room" section="VIII · Costume & Photo Experience" pageNo={10} totalPages={V3_TOTAL}
    footTag="THE PHOTO ROOM · WEAR THE STORY · SEND IT HOME"
    footRight="End of profile · Santai 三代 · 2026">
    <V3Motif name="flower-rafflesia" style={{ width: 480, bottom: -150, right: -160 }} opacity={0.18} />
    <V3Motif name="pitcher-plant" style={{ width: 280, top: 80, left: -90, transform: "rotate(-12deg)" }} opacity={0.16} />

    <FloorTag floor={7} name="The Photo Room" />

    <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 28, alignItems: "start", marginTop: 18 }}>
      <div>
        <div className="v3-eyebrow" style={{ color: "var(--santai-orange-300)" }}>Wear the story · send it home</div>
        <h2 className="v3-display v3-display--xl" style={{ color: "var(--santai-cream-100)" }}>
          Sarawak,<br/>
          <em style={{ color: "var(--santai-orange-300)" }}>in your camera roll.</em>
        </h2>
        <p className="v3-lede" style={{ color: "rgba(247,242,228,0.85)", marginTop: 14 }}>
          Borrow a traditional costume — Iban, Bidayuh, Orang Ulu, Malay, or
          Chinese — and step into our dressing nook off the main floor. A
          friendly host helps you frame the shot against our botanical backdrop.
          Twenty minutes, one outfit, one story you take home.
        </p>
      </div>

      <V3Photo tone="brown" src={null}
        briefNum="F·01"
        briefDesc="Hero portrait — a guest in full Iban or Bidayuh costume, posed against a botanical-painted wall. Three-quarter angle, warm tungsten lighting, dignified."
        briefTag="TO SHOOT · portrait 3:4 · model release required"
        style={{ height: 320, borderRadius: 6 }}
      />
    </div>

    {/* Five costume options */}
    <div style={{ marginTop: 24 }}>
      <div className="v3-eyebrow" style={{ color: "var(--santai-orange-300)" }}>Five communities · five outfits</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 10, marginTop: 8 }}>
        {[
          { t: "Iban", sub: "Sirat & rawai", note: "Beadwork, hornbill plumes" },
          { t: "Bidayuh", sub: "Jagoi blouse", note: "Black and red kain" },
          { t: "Orang Ulu", sub: "Sape & bead cap", note: "Beaded headdress" },
          { t: "Malay", sub: "Baju kurung", note: "Songket sash, gold trim" },
          { t: "Chinese", sub: "Cheongsam", note: "Mandarin collar silk" },
        ].map((c, i) => (
          <div key={i} className="v3-card" style={{ padding: 12, background: "rgba(247,242,228,0.06)", borderColor: "rgba(247,242,228,0.16)" }}>
            <V3Photo tone={i % 2 ? "warm" : "brown"} src={null}
              briefNum={`F·0${i + 2}`}
              briefDesc={`Studio packshot — ${c.t} outfit on a mannequin or laid flat, with key accessories.`}
              briefTag="TO SHOOT · square 1:1"
              style={{ aspectRatio: "1 / 1", borderRadius: 4 }}
            />
            <div style={{ marginTop: 8 }}>
              <div className="v3-mini-head" style={{ color: "var(--santai-orange-300)", margin: 0 }}>{c.sub}</div>
              <div style={{ fontFamily: "var(--font-serif)", fontWeight: 700, fontSize: 14, color: "var(--santai-cream-100)", marginTop: 2 }}>{c.t}</div>
              <div style={{ fontFamily: "var(--font-serif-body)", fontSize: 10.5, lineHeight: 1.45, opacity: 0.78, marginTop: 3 }}>{c.note}</div>
            </div>
          </div>
        ))}
      </div>
    </div>

    {/* How it works — three steps */}
    <div style={{ marginTop: 22, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14 }}>
      {[
        { n: "01", h: "Book your slot", b: "Add it to any reservation, or walk in. RM 35 per costume, 20-minute window." },
        { n: "02", h: "Pick your outfit", b: "Five communities, three sizes each. A host helps you wear it correctly — respectfully." },
        { n: "03", h: "Take the photo", b: "Use the botanical backdrop, the terrace, or anywhere on the floor. You keep the photo." },
      ].map((s, i) => (
        <div key={i} style={{ borderTop: "1px solid rgba(247,242,228,0.22)", paddingTop: 12 }}>
          <div style={{ fontFamily: "var(--font-serif-display)", fontWeight: 700, fontSize: 32, color: "var(--santai-orange-300)", lineHeight: 1 }}>{s.n}</div>
          <div style={{ fontFamily: "var(--font-serif)", fontWeight: 700, fontSize: 15, color: "var(--santai-cream-100)", marginTop: 4 }}>{s.h}</div>
          <div style={{ fontFamily: "var(--font-serif-body)", fontSize: 11, lineHeight: 1.55, opacity: 0.82, marginTop: 4 }}>{s.b}</div>
        </div>
      ))}
    </div>

    {/* Sign-off — orange band */}
    <div className="v3-signoff" style={{ marginTop: 22 }}>
      <div>
        <div className="v3-micro" style={{ color: "var(--santai-brown-700)" }}>Selamat makan · 三代 · One long table</div>
        <div style={{ fontFamily: "var(--font-serif-display)", fontStyle: "italic", fontWeight: 500, fontSize: 22, lineHeight: 1.2, marginTop: 4, color: "var(--santai-brown-700)" }}>
          Thank you for riding up with us. The lift returns to the lobby on its own.
        </div>
      </div>
      <div style={{ textAlign: "right", fontFamily: "var(--font-display)", fontWeight: 600, letterSpacing: "0.22em", fontSize: 10, textTransform: "uppercase", color: "var(--santai-brown-700)" }}>
        End of<br/>profile<br/>· 10 / 10 ·
      </div>
    </div>
  </V3Page>
);

Object.assign(window, { V3Menu, V3Coffee, V3Shelf, V3Costume });
