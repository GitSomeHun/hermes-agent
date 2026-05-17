/* global React */
// Santai brand profile — shared helpers + page chrome

const { useEffect } = React;

// ─── small icons (lucide-inspired hand stroke) ────────────────────────────
const Icon = ({ d, w = 14, strokeWidth = 1.5 }) => (
  <svg width={w} height={w} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">{d}</svg>
);
const IconPin = (p) => <Icon w={p.w} d={<><path d="M12 22s7-7 7-12a7 7 0 1 0-14 0c0 5 7 12 7 12Z"/><circle cx="12" cy="10" r="2.5"/></>} />;
const IconPhone = (p) => <Icon w={p.w} d={<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.97.36 1.92.7 2.81a2 2 0 0 1-.45 2.11L8.1 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.89.34 1.84.57 2.81.7A2 2 0 0 1 22 16.92Z"/>} />;
const IconClock = (p) => <Icon w={p.w} d={<><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></>} />;
const IconIG = (p) => <Icon w={p.w} d={<><rect x="2.5" y="2.5" width="19" height="19" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.6" cy="6.4" r="0.6" fill="currentColor"/></>} />;
const IconFB = (p) => <Icon w={p.w} d={<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>} />;
const IconWA = (p) => <Icon w={p.w} d={<><path d="M3 21l1.9-5.6A8.5 8.5 0 1 1 9 19.4Z"/><path d="M8.5 9.5c.2 1 .8 2 1.6 2.8.8.8 1.8 1.4 2.8 1.6.3.1.7 0 .9-.3l.6-.7c.2-.2.5-.3.8-.2l1.6.6c.3.1.5.4.5.7v1.2c0 .5-.3.9-.8 1-2.5.4-5-.5-6.8-2.3-1.8-1.8-2.7-4.3-2.3-6.8.1-.5.5-.8 1-.8h1.2c.3 0 .6.2.7.5l.6 1.6c.1.3 0 .6-.2.8l-.7.6c-.3.2-.4.6-.3.9z"/></>} />;
const IconLeaf = (p) => <Icon w={p.w} d={<><path d="M11 20A7 7 0 0 1 4 13c0-6 5-9 14-9 0 7-3 14-9 14-1 0-2-.4-2.7-1"/><path d="M2 21c5-2 8-5 10-9"/></>} />;
const IconAward = (p) => <Icon w={p.w} d={<><circle cx="12" cy="9" r="6"/><path d="m9 14-2 7 5-3 5 3-2-7"/></>} />;
const IconMail = (p) => <Icon w={p.w} d={<><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>} />;
const IconBook = (p) => <Icon w={p.w} d={<path d="M4 4a2 2 0 0 1 2-2h12v18H6a2 2 0 0 0-2 2V4Z"/>} />;
const IconCake = (p) => <Icon w={p.w} d={<><path d="M4 22V12a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10"/><path d="M4 17h16"/><path d="M12 2v4M9 4l3-2 3 2"/></>} />;
const IconCoffee = (p) => <Icon w={p.w} d={<><path d="M5 8h13a3 3 0 0 1 0 6h-2"/><path d="M5 8v8a4 4 0 0 0 4 4h3a4 4 0 0 0 4-4V8Z"/><path d="M8 2v3M12 2v3"/></>} />;
const IconHeart = (p) => <Icon w={p.w} d={<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>} />;
const IconSun = (p) => <Icon w={p.w} d={<><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></>} />;
const IconHands = (p) => <Icon w={p.w} d={<><rect x="3" y="3" width="8" height="8" rx="1"/><rect x="13" y="13" width="8" height="8" rx="1"/><path d="M11 7h2v2M7 13H5"/></>} />;
const IconWave = (p) => <Icon w={p.w} d={<><path d="M2 8c2 0 3 2 5 2s3-2 5-2 3 2 5 2 3-2 5-2"/><path d="M2 14c2 0 3 2 5 2s3-2 5-2 3 2 5 2 3-2 5-2"/></>} />;
const IconUtensils = (p) => <Icon w={p.w} d={<><path d="M3 2v7a2 2 0 0 0 2 2v11M7 2v7a2 2 0 0 1-2 2M5 11v0"/><path d="M19 2v20M15 7c0-3 2-5 4-5"/></>} />;
const IconUsers = (p) => <Icon w={p.w} d={<><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></>} />;
const IconFlower = (p) => <Icon w={p.w} d={<><circle cx="12" cy="12" r="2.5"/><path d="M12 9.5V5a3 3 0 0 1 6 0v0M12 14.5V19a3 3 0 0 1-6 0v0M9.5 12H5a3 3 0 0 1 0-6v0M14.5 12H19a3 3 0 0 1 0 6v0"/></>} />;

// ─── Brand book mini-flower (footer mark) ─────────────────────────────────
const BBFlower = ({ size = 18, color = "var(--bb-orange)" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color} aria-hidden="true">
    {[0, 60, 120, 180, 240, 300].map((deg) => (
      <ellipse key={deg} cx="12" cy="6" rx="2.2" ry="4.2" transform={`rotate(${deg} 12 12)`} />
    ))}
    <circle cx="12" cy="12" r="1.6" fill="var(--bb-cream)" />
  </svg>
);

// ─── Brand-book Page chrome (matches Brand Guidelines v1.0) ─────────────
const BBPage = ({
  tone = "cream",                          // cream | sand | green | brown | blue
  pageNo,
  kicker = "SANTAI 三代  KOPITIAM & RESTAURANT",
  footTag = "GOOD FOOD.  GOOD COMPANY.  GOOD TIMES.",
  footVol = "BRAND PROFILE v1.0",
  children,
  bare = false,                            // hide header/footer (covers only)
}) => {
  return (
    <div className={`bb-page bb-page--${tone}`}>
      {!bare && (
        <div className="bb-page__head">
          <div className="bb-page__head-kicker">{kicker}</div>
          <div className="bb-page__head-rule" />
          <div className="bb-page__head-pageno">{String(pageNo).padStart(2, "0")}</div>
        </div>
      )}
      <div className="bb-page__body" style={bare ? { padding: 0 } : undefined}>
        {children}
      </div>
      {!bare && (
        <div className="bb-page__foot">
          <div className="bb-page__foot-mark"><BBFlower size={18} /></div>
          <div className="bb-page__foot-tag">{footTag}</div>
          <div className="bb-page__foot-vol">{footVol}</div>
        </div>
      )}
    </div>
  );
};

// Photo (now supports real image src; falls back to gradient + label) ────
const Photo = ({ src, caption, label, tone = "blue", style, className = "" }) => {
  return (
    <div className={`bb-photo bb-photo--${tone} ${className}`} style={style}>
      {src ? <img src={src} alt={caption || label || ""} className="bb-photo__img" /> : null}
      {!src && (label ? <div className="bb-photo__placeholder-label">{label}</div> : <div className="bb-photo__placeholder-label">Photo</div>)}
      {caption && <div className="bb-photo__caption">{caption}</div>}
    </div>
  );
};

// Motif (botanical) — light tint on light, knock-out on dark
const Motif = ({ name, className = "", style, opacity = 0.18, invert = false, rotate = 0, flip = false }) => {
  const filter = invert
    ? `brightness(0) saturate(100%) invert(94%) sepia(7%) saturate(411%) hue-rotate(7deg) brightness(102%) contrast(94%)`
    : undefined;
  const transform = `${flip ? "scaleX(-1)" : ""} rotate(${rotate}deg)`.trim();
  return (
    <img src={`assets/motif-${name}.png`} alt="" className={`motif ${className}`}
      style={{ opacity, mixBlendMode: invert ? "normal" : "multiply", filter, transform, ...style }} />
  );
};

// Logo
const Logo = ({ size = 72 }) => (
  <img src="assets/logo-circle.png" alt="Santai 三代"
    style={{ width: size, height: size, borderRadius: "50%", display: "block", objectFit: "contain" }} />
);

// Big number cipher
const Cipher = ({ n, color = "var(--bb-stone)" }) => (
  <span style={{ fontFamily: "var(--font-serif)", fontSize: 220, fontWeight: 900,
    lineHeight: 0.78, color, letterSpacing: "-0.04em", display: "block" }}>{n}</span>
);

// Outline-circle principle badge
const PrincipleIcon = ({ children }) => (
  <div className="bb-icon-circle">{children}</div>
);

// Legacy Page (left for compatibility but new pages use BBPage)
const Page = BBPage;

Object.assign(window, {
  Icon, IconPin, IconPhone, IconClock, IconIG, IconFB, IconWA, IconLeaf, IconAward, IconMail, IconBook,
  IconCake, IconCoffee, IconHeart, IconSun, IconHands, IconWave, IconUtensils, IconUsers, IconFlower,
  BBFlower, BBPage, Page, Photo, Motif, Logo, Cipher, PrincipleIcon,
});
