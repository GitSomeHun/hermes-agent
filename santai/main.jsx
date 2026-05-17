/* global React, ReactDOM, DesignCanvas, DCSection, DCArtboard,
   V1Cover, V1Contents, V1History, V1Values, V1Cultural, V1Venue, V1Catalog,
   V2Cover, V2Contents, V2History, V2Values, V2Cultural, V2Venue, V2Catalog,
   V3Cover, V3Contents, V3History, V3Values, V3Borneo, V3Venue,
   V3Menu, V3Coffee, V3Shelf, V3Costume, V3Brief,
   TweaksPanel, useTweaks, TweakSection, TweakRadio, TweakToggle, TweakButton */

const A4_W = 794;
const A4_H = 1123;

// ─── EditMode defaults ───────────────────────────────────────────────────
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "showChinese": true,
  "palette": "navy",
  "photoBrief": false,
  "printMarks": false
}/*EDITMODE-END*/;

// ─── V3 pages (the new definitive 10-page profile) ───────────────────────
const V3_PAGES = [
  { id: "v3-01", label: "01 · Cover",                          el: V3Cover },
  { id: "v3-02", label: "02 · Contents",                       el: V3Contents },
  { id: "v3-03", label: "03 · History & Overview",             el: V3History },
  { id: "v3-04", label: "04 · Vision · Mission · Values",      el: V3Values },
  { id: "v3-05", label: "05 · Rooted in Borneo",               el: V3Borneo },
  { id: "v3-06", label: "06 · The Venue",                      el: V3Venue },
  { id: "v3-07", label: "07 · The Restaurant Menu",            el: V3Menu },
  { id: "v3-08", label: "08 · Borneo Rice Coffee",             el: V3Coffee },
  { id: "v3-09", label: "09 · The Take-Home Shelf",            el: V3Shelf },
  { id: "v3-10", label: "10 · Costume & Photo Room",           el: V3Costume },
];

const V1_PAGES = [
  { id: "v1-01", label: "01 · Cover", el: V1Cover },
  { id: "v1-02", label: "02 · Contents", el: V1Contents },
  { id: "v1-03", label: "03 · History & Overview", el: V1History },
  { id: "v1-04", label: "04 · Vision · Mission · Values", el: V1Values },
  { id: "v1-05", label: "05 · Rooted in Borneo", el: V1Cultural },
  { id: "v1-06", label: "06 · The Venue", el: V1Venue },
  { id: "v1-07", label: "07 · Product Catalog", el: V1Catalog },
];

const V2_PAGES = [
  { id: "v2-01", label: "01 · Cover", el: V2Cover },
  { id: "v2-02", label: "02 · Contents", el: V2Contents },
  { id: "v2-03", label: "03 · History & Overview", el: V2History },
  { id: "v2-04", label: "04 · Vision · Mission · Values", el: V2Values },
  { id: "v2-05", label: "05 · Rooted in Borneo", el: V2Cultural },
  { id: "v2-06", label: "06 · The Venue", el: V2Venue },
  { id: "v2-07", label: "07 · Product Catalog", el: V2Catalog },
];

// ─── App ────────────────────────────────────────────────────────────────
function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  // Apply global classes that the CSS reacts to
  React.useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("hide-han", !t.showChinese);
    root.classList.toggle("photo-brief-on", !!t.photoBrief);
    root.classList.toggle("print-marks-on", !!t.printMarks);
    root.classList.remove("palette-cream", "palette-brown", "palette-navy");
    root.classList.add(`palette-${t.palette || "navy"}`);
  }, [t]);

  return (
    <React.Fragment>
      <DesignCanvas>
        <DCSection
          id="v3"
          title="v3 — Heritage Navy + · Ascent to the Seventh Floor"
          subtitle="10 pages · A4 portrait · the new definitive direction. Every interior page carries a vertical elevator rail down the left margin; an orange pip lights the current floor as the booklet rides up to F7."
        >
          {V3_PAGES.map((p) => {
            const Page = p.el;
            return (
              <DCArtboard key={p.id} id={p.id} label={p.label} width={A4_W} height={A4_H}>
                <Page />
              </DCArtboard>
            );
          })}
          <DCArtboard id="v3-brief" label="Print & Photography Brief" width={A4_W} height={A4_H}>
            <V3Brief />
          </DCArtboard>
        </DCSection>

        <DCSection
          id="v1"
          title="v1 — Editorial Cream (reference)"
          subtitle="Original 7-page draft. Kept for comparison."
        >
          {V1_PAGES.map((p) => {
            const Page = p.el;
            return (
              <DCArtboard key={p.id} id={p.id} label={p.label} width={A4_W} height={A4_H}>
                <Page />
              </DCArtboard>
            );
          })}
        </DCSection>

        <DCSection
          id="v2"
          title="v2 — Heritage Navy (reference)"
          subtitle="Original 7-page draft. v3 expands this direction."
        >
          {V2_PAGES.map((p) => {
            const Page = p.el;
            return (
              <DCArtboard key={p.id} id={p.id} label={p.label} width={A4_W} height={A4_H}>
                <Page />
              </DCArtboard>
            );
          })}
        </DCSection>
      </DesignCanvas>

      <TweaksPanel title="Profile Tweaks">
        <TweakSection label="Language" />
        <TweakToggle
          label="Show Chinese 三代"
          value={!!t.showChinese}
          onChange={(v) => setTweak("showChinese", v)}
        />

        <TweakSection label="Palette" />
        <TweakRadio
          label="Cover & accents"
          value={t.palette || "navy"}
          options={[
            { value: "navy", label: "Navy" },
            { value: "cream", label: "Cream" },
            { value: "brown", label: "Brown" },
          ]}
          onChange={(v) => setTweak("palette", v)}
        />

        <TweakSection label="Print preview" />
        <TweakToggle
          label="Crop & bleed marks"
          value={!!t.printMarks}
          onChange={(v) => setTweak("printMarks", v)}
        />
        <TweakToggle
          label="Photo brief overlay"
          value={!!t.photoBrief}
          onChange={(v) => setTweak("photoBrief", v)}
        />

        <TweakSection label="" />
        <div style={{ fontSize: 10.5, lineHeight: 1.45, color: "rgba(41,38,27,0.6)", padding: "4px 14px 12px" }}>
          The photo brief overlay turns every image into a numbered shot description for handing to a photographer.
        </div>
      </TweaksPanel>
    </React.Fragment>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
