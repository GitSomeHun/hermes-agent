/* global React */
// V3 — "Ascent to the Seventh Floor" — shared page chrome & primitives.
// 10 pages, every interior page carries an elevator rail down the left.

const FLOORS = [
  { n: 7, label: "The Floor" },
  { n: 6, label: "Hotel" },
  { n: 5, label: "Hotel" },
  { n: 4, label: "Hotel" },
  { n: 3, label: "Hotel" },
  { n: 2, label: "Hotel" },
  { n: 1, label: "Lobby" },
];

// ─── Print crop marks (toggle via Tweaks) ──────────────────
const PrintMarks = () => (
  <div className="print-marks" aria-hidden="true">
    {/* top-left */}
    <i className="pm-h" style={{ top: 14, left: 14 }} />
    <i className="pm-v" style={{ top: 14, left: 14 }} />
    {/* top-right */}
    <i className="pm-h" style={{ top: 14, right: 14 }} />
    <i className="pm-v" style={{ top: 14, right: 14 }} />
    {/* bottom-left */}
    <i className="pm-h" style={{ bottom: 14, left: 14 }} />
    <i className="pm-v" style={{ bottom: 14 - 18, left: 14 }} />
    {/* bottom-right */}
    <i className="pm-h" style={{ bottom: 14, right: 14 }} />
    <i className="pm-v" style={{ bottom: 14 - 18, right: 14 }} />
    {/* center registration mark */}
    <i style={{ top: "50%", left: 6, width: 12, height: 1, transform: "translateY(-0.5px)" }} />
    <i style={{ top: "50%", right: 6, width: 12, height: 1, transform: "translateY(-0.5px)" }} />
  </div>
);

// ─── ElevatorRail (vertical floor indicator on left margin) ──
// `floor` = current floor (1–7). Pass `null` to hide pip highlight.
// `compact` = used on covers (rail is purely decorative)
const ElevatorRail = ({ floor = 7, compact = false }) => {
  const top = 0;     // % of available rail
  const bot = 100;
  const stepCount = FLOORS.length - 1;
  return (
    <div className="v3-rail" aria-hidden="true">
      <div className="v3-rail__top-label">▲ Floor 7</div>
      <div className="v3-rail__line" />
      {FLOORS.map((f, i) => {
        const y = top + ((bot - top) * (i / stepCount));
        const on = f.n === floor;
        return (
          <div
            key={f.n}
            className={`v3-rail__floor ${on ? "v3-rail__floor--on" : ""}`}
            style={{ top: `calc(${y}% - 8px)` }}
          >
            <div className={`v3-rail__pip ${on ? "v3-rail__pip--on" : ""}`} />
            <div className="v3-rail__num">{`F${f.n}`}</div>
          </div>
        );
      })}
      <div className="v3-rail__bot-label">▽ Lobby</div>
    </div>
  );
};

// ─── FloorTag (chapter label, top-left of body) ───────────────
const FloorTag = ({ floor, name }) => (
  <div className="v3-floortag">
    <span className="v3-floortag__num">{floor}</span>
    <span>Floor {floor} · {name}</span>
  </div>
);

// ─── V3Page — main wrapper for every interior page ────────────
const V3Page = ({
  tone = "cream",
  floor = 7,
  floorName = "The Floor",
  section,
  pageNo,
  totalPages = 10,
  footTag = "7TH FLOOR · MERITZ HOTEL · MIRI, SARAWAK",
  footRight = "Santai 三代 · Brand Profile · 2026",
  noRail = false,
  noHead = false,
  noFoot = false,
  bodyStyle,
  bodyClass = "",
  children,
}) => {
  return (
    <div className={`v3 t-${tone}`}>
      <PrintMarks />
      {!noHead && (
        <div className="v3-head">
          <span className="v3-head__brand">Santai<span className="han">三代</span></span>
          <span className="v3-head__rule" />
          {section && <span className="v3-head__section">{section}</span>}
          <span className="v3-head__pageno">{String(pageNo).padStart(2, "0")}<span style={{ opacity: 0.5, fontSize: "0.7em", fontStyle: "italic", fontFamily: "var(--font-serif-elegant)", marginLeft: 4 }}>/ {totalPages}</span></span>
        </div>
      )}
      {!noRail && <ElevatorRail floor={floor} />}
      <div className={`v3-body ${bodyClass}`} style={bodyStyle}>{children}</div>
      {!noFoot && (
        <div className="v3-foot">
          <span className="v3-foot__pin">●</span>
          <span>{footTag}</span>
          <span className="v3-foot__right">{footRight}</span>
        </div>
      )}
    </div>
  );
};

// ─── Photo with brief-mode placeholder ────────────────────────
// When `photo-brief-on` is active on root, the dashed overlay shows
// the photographer brief; otherwise the real `src` shows full-bleed.
const V3Photo = ({
  src,
  tone = "blue",
  caption,
  briefNum,
  briefDesc,
  briefTag,
  style,
  className = "",
}) => (
  <div className={`v3-photo v3-photo--${tone} ${className}`} style={style}>
    {src && <img src={src} alt={caption || briefDesc || ""} />}
    {(briefNum || briefDesc) && (
      <div className="v3-photo__brief">
        {briefNum && <div className="v3-photo__bnum">{briefNum}</div>}
        {briefDesc && <div className="v3-photo__bdesc">{briefDesc}</div>}
        {briefTag && <div className="v3-photo__btag">{briefTag}</div>}
      </div>
    )}
    {caption && <div className="v3-photo__caption">{caption}</div>}
  </div>
);

// ─── Three-meaning badge (Thai/Malay/Chinese) ─────────────────
// .han class on the cn span lets the Tweaks panel hide Chinese readings.
const MeaningBadgeV3 = ({ style }) => (
  <div className="v3-meaning" style={style}>
    <span><span className="lang">th</span>peace</span>
    <span className="dot" />
    <span><span className="lang">ms</span>chill</span>
    <span className="dot" />
    <span className="han"><span className="lang">cn</span>三代</span>
  </div>
);

// ─── Han stamp (Chinese script display element) ───────────────
const HanStamp = ({ size = 32, color, style }) => (
  <span
    className="v3-han han"
    style={{ fontSize: size, color: color || "currentColor", lineHeight: 1, ...style }}
  >三代</span>
);

// ─── Motif helper ─────────────────────────────────────────────
const V3Motif = ({ name, style, opacity = 0.16 }) => (
  <img src={`assets/motif-${name}.png`} alt="" className="v3-motif" style={{ opacity, ...style }} />
);

// ─── Logo helper ──────────────────────────────────────────────
const V3Logo = ({ size = 72, style }) => (
  <img src="assets/logo-circle.png" alt="Santai 三代"
    style={{ width: size, height: size, borderRadius: "50%", display: "block", objectFit: "contain", ...style }} />
);

// ─── Compact map-of-Borneo SVG (light-on-dark + dark-on-light) ─
const BorneoMap = ({ dark = true }) => {
  const ink = dark ? "var(--santai-cream-100)" : "var(--santai-brown-700)";
  const fill = dark ? "rgba(247,242,228,0.08)" : "rgba(46,89,119,0.08)";
  const accent = "var(--santai-orange)";
  return (
    <svg viewBox="0 0 240 220" style={{ width: "100%", height: "auto", display: "block" }}>
      <path
        d="M 78 30 C 100 22 130 26 150 38 C 170 48 185 64 192 84 C 200 102 204 122 198 142 C 192 162 178 178 158 188 C 140 196 118 198 100 192 C 82 186 64 178 50 162 C 38 148 30 130 28 110 C 26 92 32 72 44 58 C 54 46 64 36 78 30 Z"
        fill={fill} stroke={ink} strokeWidth="1.4"
      />
      {/* inner contour */}
      <path
        d="M 90 50 C 108 46 130 52 146 64 C 162 76 172 90 174 108 C 176 126 170 144 154 154 C 138 164 118 166 100 158 C 84 150 72 134 70 116 C 68 98 76 60 90 50 Z"
        fill="none" stroke={ink} strokeOpacity="0.32" strokeWidth="0.8" strokeDasharray="2 3"
      />
      {/* Miri pin (NW coast) */}
      <g transform="translate(54, 76)">
        <circle r="22" fill="none" stroke={accent} strokeOpacity="0.22" strokeWidth="1" />
        <circle r="14" fill="none" stroke={accent} strokeOpacity="0.55" strokeWidth="1.2" />
        <circle r="6" fill={accent} />
      </g>
      <text x="32" y="64" fontFamily="serif" fontStyle="italic" fontSize="10" fill={accent} letterSpacing="0.06em">MIRI</text>
      {/* "BORNEO" wide label */}
      <text x="120" y="118" textAnchor="middle" fontFamily="serif" fontWeight="700" fontSize="14" fill={ink} letterSpacing="0.32em" opacity="0.65">BORNEO</text>
      <text x="120" y="134" textAnchor="middle" fontFamily="serif" fontStyle="italic" fontSize="8.5" fill={ink} opacity="0.55" letterSpacing="0.06em">— the third largest island —</text>
      {/* Compass */}
      <g transform="translate(208, 28)" fill={ink}>
        <path d="M 0 -8 L 2 0 L 0 8 L -2 0 Z" />
        <text x="0" y="-12" fontSize="7" textAnchor="middle" fontFamily="sans-serif" letterSpacing="0.16em" opacity="0.7">N</text>
      </g>
    </svg>
  );
};

Object.assign(window, {
  FLOORS, V3Page, ElevatorRail, FloorTag, V3Photo,
  MeaningBadgeV3, HanStamp, V3Motif, V3Logo, BorneoMap, PrintMarks,
});
