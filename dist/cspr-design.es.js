import { jsx as d, jsxs as R, Fragment as ye } from "react/jsx-runtime";
import T, { keyframes as Ic, css as qd, useTheme as Y2 } from "styled-components";
import * as pe from "react";
import Le, { useContext as Yn, createContext as Cn, cloneElement as Pc, useRef as ne, useCallback as le, useReducer as kc, useEffect as ie, isValidElement as Xo, useState as ve, useLayoutEffect as Yd, useMemo as zt, Component as Xd, Children as Qd } from "react";
import { isValidPublicKey as Qo, Conversions as xo, PublicKey as Jd, AuctionManagerEntryPoint as Et, InfoGetDeployResultV1Compatible as e4, ExecutionResult as t4, InfoGetTransactionResultV1Compatible as n4, CLValueParser as Tc, Args as r4, CLTypeUInt256 as o4, Transaction as i4 } from "casper-js-sdk";
import a4, { flushSync as Hc, createPortal as Aa } from "react-dom";
const Ie = (e, t) => {
  const n = e[t];
  if (n == null)
    throw Error(`Missing size declaration: ${t}`);
  return n;
}, s4 = Le.createContext({}), Dc = !0;
function c4({ baseColor: e, highlightColor: t, width: n, height: r, borderRadius: o, circle: i, direction: a, duration: s, enableAnimation: l = Dc, customHighlightBackground: c }) {
  const u = {};
  return a === "rtl" && (u["--animation-direction"] = "reverse"), typeof s == "number" && (u["--animation-duration"] = `${s}s`), l || (u["--pseudo-element-display"] = "none"), (typeof n == "string" || typeof n == "number") && (u.width = n), (typeof r == "string" || typeof r == "number") && (u.height = r), (typeof o == "string" || typeof o == "number") && (u.borderRadius = o), i && (u.borderRadius = "50%"), typeof e < "u" && (u["--base-color"] = e), typeof t < "u" && (u["--highlight-color"] = t), typeof c == "string" && (u["--custom-highlight-background"] = c), u;
}
function y2({ count: e = 1, wrapper: t, className: n, containerClassName: r, containerTestId: o, circle: i = !1, style: a, ...s }) {
  var l, c, u;
  const f = Le.useContext(s4), h = { ...s };
  for (const [y, b] of Object.entries(s))
    typeof b > "u" && delete h[y];
  const p = {
    ...f,
    ...h,
    circle: i
  }, v = {
    ...a,
    ...c4(p)
  };
  let g = "react-loading-skeleton";
  n && (g += ` ${n}`);
  const m = (l = p.inline) !== null && l !== void 0 ? l : !1, _ = [], w = Math.ceil(e);
  for (let y = 0; y < w; y++) {
    let b = v;
    if (w > e && y === w - 1) {
      const P = (c = b.width) !== null && c !== void 0 ? c : "100%", O = e % 1, N = typeof P == "number" ? P * O : `calc(${P} * ${O})`;
      b = { ...b, width: N };
    }
    const C = Le.createElement("span", { className: g, style: b, key: y }, "‌");
    m ? _.push(C) : _.push(Le.createElement(
      Le.Fragment,
      { key: y },
      C,
      Le.createElement("br", null)
    ));
  }
  return Le.createElement("span", { className: r, "data-testid": o, "aria-live": "polite", "aria-busy": (u = p.enableAnimation) !== null && u !== void 0 ? u : Dc }, t ? _.map((y, b) => Le.createElement(t, { key: b }, y)) : _);
}
const Na = T("span").withConfig({
  shouldForwardProp: (e, t) => !["loading"].includes(e) && t(e),
  displayName: "text__StyledText",
  componentId: "sc-1vbqbb2-0"
})(({
  theme: e,
  loading: t,
  variation: n = "inherit",
  monotype: r = !1,
  noWrap: o = !1,
  uppercase: i = !1,
  capitalize: a = !1,
  capitalizeFirstLetter: s = !1,
  wordBreak: l = !1
}) => ({
  fontFamily: r ? e.typography.fontFamily.mono : e.typography.fontFamily.primary,
  fontWeight: r ? e.typography.fontWeight.regular : e.typography.fontWeight.medium,
  color: {
    inherit: "inherit",
    lightGray: e.styleguideColors.contentTertiary,
    contentViolet: e.styleguideColors.contentViolet,
    gray: e.styleguideColors.contentTertiary,
    darkGray: e.styleguideColors.contentSecondary,
    black: e.styleguideColors.contentPrimary,
    white: e.styleguideColors.contentOnFill,
    blue: e.styleguideColors.contentBlue,
    red: e.styleguideColors.contentRed,
    green: e.styleguideColors.contentGreen
  }[n],
  whiteSpace: o ? "nowrap" : "initial",
  ...t && {
    display: "inline-block",
    width: "100%"
  },
  ...i && {
    textTransform: "uppercase"
  },
  ...a && {
    textTransform: "capitalize"
  },
  ...s && {
    "&:first-letter": {
      textTransform: "capitalize"
    }
  },
  ...l && {
    wordBreak: "break-word"
  },
  "-webkit-text-size-adjust": "100%"
})), C2 = Le.forwardRef(function({
  tag: t = "span",
  ...n
}, r) {
  const o = ["h1", "h2", "h3", "h4", "h5", "h6", "span"].includes(t) ? t : "span";
  return n.loading ? /* @__PURE__ */ d(Na, { ref: r, ...n, as: o, children: /* @__PURE__ */ d(y2, {}) }) : /* @__PURE__ */ d(Na, { ref: r, ...n, as: o });
}), l4 = T(C2).withConfig({
  displayName: "body-text__StyledText",
  componentId: "sc-2827zm-0"
})(({
  theme: e,
  size: t = 3,
  scale: n = "sm",
  lineHeight: r = "sm"
}) => ({
  fontWeight: Ie({
    1: e.typography.fontWeight.semiBold,
    2: e.typography.fontWeight.medium,
    3: e.typography.fontWeight.regular,
    4: e.typography.fontWeight.light
  }, t),
  fontSize: Ie({
    xl: "1.25rem",
    lg: "1.125rem",
    md: "1rem",
    sm: "0.875rem",
    xs: "0.813rem"
  }, n),
  lineHeight: Ie({
    sm: "1.5rem",
    xs: "1.25rem"
  }, r),
  "&:where(h1, h2, h3, h4, h5, h6)": {
    margin: 0
  }
})), V = Le.forwardRef(function(t, n) {
  return /* @__PURE__ */ d(l4, { ref: n, ...t });
}), u4 = T("div").withConfig({
  displayName: "flex-box__StyledFlexBox",
  componentId: "sc-9weptk-0"
})(({
  itemsSpacing: e,
  direction: t,
  justify: n,
  wrap: r,
  align: o,
  grow: i,
  shrink: a,
  basis: s = "auto",
  gap: l,
  onClick: c
}) => ({
  display: "flex",
  gap: l,
  flexDirection: t,
  flexWrap: r,
  justifyContent: n,
  alignItems: o,
  flexGrow: i,
  flexShrink: a,
  flexBasis: s,
  ...e != null && {
    "> * + *": {
      [t === "row" ? "marginLeft" : "marginTop"]: e
    },
    "> * + *:where(h1, h2, h3, h4, h5, h6)": {
      [t === "row" ? "marginLeft" : "marginTop"]: `${e}px !important`
    }
  },
  ...c && {
    cursor: "pointer"
  }
})), Jo = Le.forwardRef((e, t) => {
  const {
    tag: n = "div"
  } = e, r = ["div", "span"].includes(n) ? n : "div";
  return /* @__PURE__ */ d(u4, { ref: t, ...e, as: r });
}), j = Le.forwardRef((e, t) => /* @__PURE__ */ d(Jo, { ref: t, direction: "row", ...e })), Fe = Le.forwardRef((e, t) => /* @__PURE__ */ d(Jo, { ref: t, direction: "column", ...e })), d4 = "react-inlinesvg", Ve = {
  IDLE: "idle",
  LOADING: "loading",
  LOADED: "loaded",
  FAILED: "failed",
  READY: "ready",
  UNSUPPORTED: "unsupported"
};
function f4(e) {
  return e[Math.floor(Math.random() * e.length)];
}
function O2() {
  return !!(typeof window < "u" && window.document?.createElement);
}
function h4() {
  return g4() && typeof window < "u" && window !== null;
}
function p4(e, ...t) {
  const n = {};
  for (const r in e) ({}).hasOwnProperty.call(e, r) && !t.includes(r) && (n[r] = e[r]);
  return n;
}
function m4(e) {
  const t = "abcdefghijklmnopqrstuvwxyz", n = `${t}${t.toUpperCase()}1234567890`;
  let r = "";
  for (let o = 0; o < e; o++) r += f4(n);
  return r;
}
async function Ac(e, t) {
  const n = await fetch(e, t), [r] = (n.headers.get("content-type") ?? "").split(/ ?; ?/);
  if (n.status > 299) throw new Error("Not found");
  if (!["image/svg+xml", "text/plain"].some((o) => r.includes(o))) throw new Error(`Content type isn't valid: ${r}`);
  return n.text();
}
function g4() {
  if (!document) return !1;
  const e = document.createElement("div");
  e.innerHTML = "<svg />";
  const t = e.firstChild;
  return !!t && t.namespaceURI === "http://www.w3.org/2000/svg";
}
var v4 = class {
  cacheApi;
  cacheStore;
  subscribers = [];
  isReady = !1;
  constructor(e = {}) {
    const { name: t = d4, persistent: n = !1 } = e;
    this.cacheStore = /* @__PURE__ */ new Map(), n && O2() && "caches" in window ? caches.open(t).then((r) => {
      this.cacheApi = r;
    }).catch((r) => {
      console.error(`Failed to open cache: ${r.message}`), this.cacheApi = void 0;
    }).finally(() => {
      this.isReady = !0;
      const r = [...this.subscribers];
      this.subscribers.length = 0, r.forEach((o) => {
        try {
          o();
        } catch (i) {
          console.error(`Error in CacheStore subscriber callback: ${i.message}`);
        }
      });
    }) : this.isReady = !0;
  }
  onReady(e) {
    return this.isReady ? (e(), () => {
    }) : (this.subscribers.push(e), () => {
      const t = this.subscribers.indexOf(e);
      t >= 0 && this.subscribers.splice(t, 1);
    });
  }
  waitForReady() {
    return this.isReady ? Promise.resolve() : new Promise((e) => {
      this.onReady(e);
    });
  }
  async get(e, t) {
    return await this.fetchAndCache(e, t), this.cacheStore.get(e)?.content ?? "";
  }
  getContent(e) {
    return this.cacheStore.get(e)?.content ?? "";
  }
  set(e, t) {
    this.cacheStore.set(e, t);
  }
  isCached(e) {
    return this.cacheStore.get(e)?.status === Ve.LOADED;
  }
  async fetchAndCache(e, t) {
    this.isReady || await this.waitForReady();
    const n = this.cacheStore.get(e);
    if (n?.status !== Ve.LOADED) {
      if (n?.status === Ve.LOADING) {
        await this.handleLoading(e, t?.signal || void 0, async () => {
          this.cacheStore.set(e, {
            content: "",
            status: Ve.IDLE
          }), await this.fetchAndCache(e, t);
        });
        const r = this.cacheStore.get(e);
        if (r?.status === Ve.FAILED) {
          if (r.error) throw r.error;
          this.cacheStore.delete(e), await this.fetchAndCache(e, t);
        }
        return;
      }
      this.cacheStore.set(e, {
        content: "",
        status: Ve.LOADING
      });
      try {
        const r = this.cacheApi ? await this.fetchFromPersistentCache(e, t) : await Ac(e, t);
        this.cacheStore.set(e, {
          content: r,
          status: Ve.LOADED
        });
      } catch (r) {
        const o = r?.name === "AbortError";
        throw this.cacheStore.set(e, {
          content: "",
          error: o ? void 0 : r,
          status: Ve.FAILED
        }), r;
      }
    }
  }
  async fetchFromPersistentCache(e, t) {
    const n = await this.cacheApi?.match(e);
    return n ? n.text() : (await this.cacheApi?.add(new Request(e, t)), await (await this.cacheApi?.match(e))?.text() ?? "");
  }
  async handleLoading(e, t, n) {
    for (let r = 0; r < 10; r++) {
      if (t?.aborted) throw t.reason instanceof Error ? t.reason : new DOMException("The operation was aborted.", "AbortError");
      if (this.cacheStore.get(e)?.status !== Ve.LOADING) return;
      await y4(0.1);
    }
    await n();
  }
  keys() {
    return [...this.cacheStore.keys()];
  }
  data() {
    return [...this.cacheStore.entries()].map(([e, t]) => ({ [e]: t }));
  }
  async delete(e) {
    this.cacheApi && await this.cacheApi.delete(e), this.cacheStore.delete(e);
  }
  async clear() {
    if (this.cacheApi) {
      const e = await this.cacheApi.keys();
      await Promise.allSettled(e.map((t) => this.cacheApi.delete(t)));
    }
    this.cacheStore.clear();
  }
};
function y4(e = 1) {
  return new Promise((t) => {
    setTimeout(t, e * 1e3);
  });
}
const C4 = Cn(null);
function w4() {
  return Yn(C4);
}
var b4 = (e) => typeof e != "string" ? {} : e.split(/ ?; ?/).reduce((t, n) => {
  const [r, o] = n.split(/ ?: ?/).map((i, a) => a === 0 ? i.replace(/\s+/g, "") : i.trim());
  if (r && o) {
    const i = r.replace(/(\w)-(\w)/g, (s, l, c) => `${l}${c.toUpperCase()}`);
    let a = o.trim();
    Number.isNaN(Number(o)) || (a = Number(o)), t[r.startsWith("-") ? r : i] = a;
  }
  return t;
}, {});
function x4(e = 6) {
  const t = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
  let n = "";
  for (let r = e; r > 0; --r)
    n += t[Math.round(Math.random() * (t.length - 1))];
  return n;
}
var _4 = [
  "br",
  "col",
  "colgroup",
  "dl",
  "hr",
  "iframe",
  "img",
  "input",
  "link",
  "menuitem",
  "meta",
  "ol",
  "param",
  "select",
  "table",
  "tbody",
  "tfoot",
  "thead",
  "tr",
  "ul",
  "wbr"
], Ra = {
  // HTML
  "accept-charset": "acceptCharset",
  acceptcharset: "acceptCharset",
  accesskey: "accessKey",
  allowfullscreen: "allowFullScreen",
  autocapitalize: "autoCapitalize",
  autocomplete: "autoComplete",
  autocorrect: "autoCorrect",
  autofocus: "autoFocus",
  autoplay: "autoPlay",
  autosave: "autoSave",
  cellpadding: "cellPadding",
  cellspacing: "cellSpacing",
  charset: "charSet",
  class: "className",
  classid: "classID",
  classname: "className",
  colspan: "colSpan",
  contenteditable: "contentEditable",
  contextmenu: "contextMenu",
  controlslist: "controlsList",
  crossorigin: "crossOrigin",
  dangerouslysetinnerhtml: "dangerouslySetInnerHTML",
  datetime: "dateTime",
  defaultchecked: "defaultChecked",
  defaultvalue: "defaultValue",
  enctype: "encType",
  for: "htmlFor",
  formmethod: "formMethod",
  formaction: "formAction",
  formenctype: "formEncType",
  formnovalidate: "formNoValidate",
  formtarget: "formTarget",
  frameborder: "frameBorder",
  hreflang: "hrefLang",
  htmlfor: "htmlFor",
  httpequiv: "httpEquiv",
  "http-equiv": "httpEquiv",
  icon: "icon",
  innerhtml: "innerHTML",
  inputmode: "inputMode",
  itemid: "itemID",
  itemprop: "itemProp",
  itemref: "itemRef",
  itemscope: "itemScope",
  itemtype: "itemType",
  keyparams: "keyParams",
  keytype: "keyType",
  marginwidth: "marginWidth",
  marginheight: "marginHeight",
  maxlength: "maxLength",
  mediagroup: "mediaGroup",
  minlength: "minLength",
  nomodule: "noModule",
  novalidate: "noValidate",
  playsinline: "playsInline",
  radiogroup: "radioGroup",
  readonly: "readOnly",
  referrerpolicy: "referrerPolicy",
  rowspan: "rowSpan",
  spellcheck: "spellCheck",
  srcdoc: "srcDoc",
  srclang: "srcLang",
  srcset: "srcSet",
  tabindex: "tabIndex",
  typemustmatch: "typeMustMatch",
  usemap: "useMap",
  // SVG
  accentheight: "accentHeight",
  "accent-height": "accentHeight",
  alignmentbaseline: "alignmentBaseline",
  "alignment-baseline": "alignmentBaseline",
  allowreorder: "allowReorder",
  arabicform: "arabicForm",
  "arabic-form": "arabicForm",
  attributename: "attributeName",
  attributetype: "attributeType",
  autoreverse: "autoReverse",
  basefrequency: "baseFrequency",
  baselineshift: "baselineShift",
  "baseline-shift": "baselineShift",
  baseprofile: "baseProfile",
  calcmode: "calcMode",
  capheight: "capHeight",
  "cap-height": "capHeight",
  clippath: "clipPath",
  "clip-path": "clipPath",
  clippathunits: "clipPathUnits",
  cliprule: "clipRule",
  "clip-rule": "clipRule",
  colorinterpolation: "colorInterpolation",
  "color-interpolation": "colorInterpolation",
  colorinterpolationfilters: "colorInterpolationFilters",
  "color-interpolation-filters": "colorInterpolationFilters",
  colorprofile: "colorProfile",
  "color-profile": "colorProfile",
  colorrendering: "colorRendering",
  "color-rendering": "colorRendering",
  contentscripttype: "contentScriptType",
  contentstyletype: "contentStyleType",
  diffuseconstant: "diffuseConstant",
  dominantbaseline: "dominantBaseline",
  "dominant-baseline": "dominantBaseline",
  edgemode: "edgeMode",
  enablebackground: "enableBackground",
  "enable-background": "enableBackground",
  externalresourcesrequired: "externalResourcesRequired",
  fillopacity: "fillOpacity",
  "fill-opacity": "fillOpacity",
  fillrule: "fillRule",
  "fill-rule": "fillRule",
  filterres: "filterRes",
  filterunits: "filterUnits",
  floodopacity: "floodOpacity",
  "flood-opacity": "floodOpacity",
  floodcolor: "floodColor",
  "flood-color": "floodColor",
  fontfamily: "fontFamily",
  "font-family": "fontFamily",
  fontsize: "fontSize",
  "font-size": "fontSize",
  fontsizeadjust: "fontSizeAdjust",
  "font-size-adjust": "fontSizeAdjust",
  fontstretch: "fontStretch",
  "font-stretch": "fontStretch",
  fontstyle: "fontStyle",
  "font-style": "fontStyle",
  fontvariant: "fontVariant",
  "font-variant": "fontVariant",
  fontweight: "fontWeight",
  "font-weight": "fontWeight",
  glyphname: "glyphName",
  "glyph-name": "glyphName",
  glyphorientationhorizontal: "glyphOrientationHorizontal",
  "glyph-orientation-horizontal": "glyphOrientationHorizontal",
  glyphorientationvertical: "glyphOrientationVertical",
  "glyph-orientation-vertical": "glyphOrientationVertical",
  glyphref: "glyphRef",
  gradienttransform: "gradientTransform",
  gradientunits: "gradientUnits",
  horizadvx: "horizAdvX",
  "horiz-adv-x": "horizAdvX",
  horizoriginx: "horizOriginX",
  "horiz-origin-x": "horizOriginX",
  imagerendering: "imageRendering",
  "image-rendering": "imageRendering",
  kernelmatrix: "kernelMatrix",
  kernelunitlength: "kernelUnitLength",
  keypoints: "keyPoints",
  keysplines: "keySplines",
  keytimes: "keyTimes",
  lengthadjust: "lengthAdjust",
  letterspacing: "letterSpacing",
  "letter-spacing": "letterSpacing",
  lightingcolor: "lightingColor",
  "lighting-color": "lightingColor",
  limitingconeangle: "limitingConeAngle",
  markerend: "markerEnd",
  "marker-end": "markerEnd",
  markerheight: "markerHeight",
  markermid: "markerMid",
  "marker-mid": "markerMid",
  markerstart: "markerStart",
  "marker-start": "markerStart",
  markerunits: "markerUnits",
  markerwidth: "markerWidth",
  maskcontentunits: "maskContentUnits",
  maskunits: "maskUnits",
  numoctaves: "numOctaves",
  overlineposition: "overlinePosition",
  "overline-position": "overlinePosition",
  overlinethickness: "overlineThickness",
  "overline-thickness": "overlineThickness",
  paintorder: "paintOrder",
  "paint-order": "paintOrder",
  "panose-1": "panose1",
  pathlength: "pathLength",
  patterncontentunits: "patternContentUnits",
  patterntransform: "patternTransform",
  patternunits: "patternUnits",
  pointerevents: "pointerEvents",
  "pointer-events": "pointerEvents",
  pointsatx: "pointsAtX",
  pointsaty: "pointsAtY",
  pointsatz: "pointsAtZ",
  preservealpha: "preserveAlpha",
  preserveaspectratio: "preserveAspectRatio",
  primitiveunits: "primitiveUnits",
  refx: "refX",
  refy: "refY",
  renderingintent: "renderingIntent",
  "rendering-intent": "renderingIntent",
  repeatcount: "repeatCount",
  repeatdur: "repeatDur",
  requiredextensions: "requiredExtensions",
  requiredfeatures: "requiredFeatures",
  shaperendering: "shapeRendering",
  "shape-rendering": "shapeRendering",
  specularconstant: "specularConstant",
  specularexponent: "specularExponent",
  spreadmethod: "spreadMethod",
  startoffset: "startOffset",
  stddeviation: "stdDeviation",
  stitchtiles: "stitchTiles",
  stopcolor: "stopColor",
  "stop-color": "stopColor",
  stopopacity: "stopOpacity",
  "stop-opacity": "stopOpacity",
  strikethroughposition: "strikethroughPosition",
  "strikethrough-position": "strikethroughPosition",
  strikethroughthickness: "strikethroughThickness",
  "strikethrough-thickness": "strikethroughThickness",
  strokedasharray: "strokeDasharray",
  "stroke-dasharray": "strokeDasharray",
  strokedashoffset: "strokeDashoffset",
  "stroke-dashoffset": "strokeDashoffset",
  strokelinecap: "strokeLinecap",
  "stroke-linecap": "strokeLinecap",
  strokelinejoin: "strokeLinejoin",
  "stroke-linejoin": "strokeLinejoin",
  strokemiterlimit: "strokeMiterlimit",
  "stroke-miterlimit": "strokeMiterlimit",
  strokewidth: "strokeWidth",
  "stroke-width": "strokeWidth",
  strokeopacity: "strokeOpacity",
  "stroke-opacity": "strokeOpacity",
  suppresscontenteditablewarning: "suppressContentEditableWarning",
  suppresshydrationwarning: "suppressHydrationWarning",
  surfacescale: "surfaceScale",
  systemlanguage: "systemLanguage",
  tablevalues: "tableValues",
  targetx: "targetX",
  targety: "targetY",
  textanchor: "textAnchor",
  "text-anchor": "textAnchor",
  textdecoration: "textDecoration",
  "text-decoration": "textDecoration",
  textlength: "textLength",
  textrendering: "textRendering",
  "text-rendering": "textRendering",
  underlineposition: "underlinePosition",
  "underline-position": "underlinePosition",
  underlinethickness: "underlineThickness",
  "underline-thickness": "underlineThickness",
  unicodebidi: "unicodeBidi",
  "unicode-bidi": "unicodeBidi",
  unicoderange: "unicodeRange",
  "unicode-range": "unicodeRange",
  unitsperem: "unitsPerEm",
  "units-per-em": "unitsPerEm",
  unselectable: "unselectable",
  valphabetic: "vAlphabetic",
  "v-alphabetic": "vAlphabetic",
  vectoreffect: "vectorEffect",
  "vector-effect": "vectorEffect",
  vertadvy: "vertAdvY",
  "vert-adv-y": "vertAdvY",
  vertoriginx: "vertOriginX",
  "vert-origin-x": "vertOriginX",
  vertoriginy: "vertOriginY",
  "vert-origin-y": "vertOriginY",
  vhanging: "vHanging",
  "v-hanging": "vHanging",
  videographic: "vIdeographic",
  "v-ideographic": "vIdeographic",
  viewbox: "viewBox",
  viewtarget: "viewTarget",
  vmathematical: "vMathematical",
  "v-mathematical": "vMathematical",
  wordspacing: "wordSpacing",
  "word-spacing": "wordSpacing",
  writingmode: "writingMode",
  "writing-mode": "writingMode",
  xchannelselector: "xChannelSelector",
  xheight: "xHeight",
  "x-height": "xHeight",
  xlinkactuate: "xlinkActuate",
  "xlink:actuate": "xlinkActuate",
  xlinkarcrole: "xlinkArcrole",
  "xlink:arcrole": "xlinkArcrole",
  xlinkhref: "xlinkHref",
  "xlink:href": "xlinkHref",
  xlinkrole: "xlinkRole",
  "xlink:role": "xlinkRole",
  xlinkshow: "xlinkShow",
  "xlink:show": "xlinkShow",
  xlinktitle: "xlinkTitle",
  "xlink:title": "xlinkTitle",
  xlinktype: "xlinkType",
  "xlink:type": "xlinkType",
  xmlbase: "xmlBase",
  "xml:base": "xmlBase",
  xmllang: "xmlLang",
  "xml:lang": "xmlLang",
  "xml:space": "xmlSpace",
  xmlnsxlink: "xmlnsXlink",
  "xmlns:xlink": "xmlnsXlink",
  xmlspace: "xmlSpace",
  ychannelselector: "yChannelSelector",
  zoomandpan: "zoomAndPan",
  // event handlers
  onblur: "onBlur",
  onchange: "onChange",
  onclick: "onClick",
  oncontextmenu: "onContextMenu",
  ondoubleclick: "onDoubleClick",
  ondrag: "onDrag",
  ondragend: "onDragEnd",
  ondragenter: "onDragEnter",
  ondragexit: "onDragExit",
  ondragleave: "onDragLeave",
  ondragover: "onDragOver",
  ondragstart: "onDragStart",
  ondrop: "onDrop",
  onerror: "onError",
  onfocus: "onFocus",
  oninput: "onInput",
  oninvalid: "onInvalid",
  onkeydown: "onKeyDown",
  onkeypress: "onKeyPress",
  onkeyup: "onKeyUp",
  onload: "onLoad",
  onmousedown: "onMouseDown",
  onmouseenter: "onMouseEnter",
  onmouseleave: "onMouseLeave",
  onmousemove: "onMouseMove",
  onmouseout: "onMouseOut",
  onmouseover: "onMouseOver",
  onmouseup: "onMouseUp",
  onscroll: "onScroll",
  onsubmit: "onSubmit",
  ontouchcancel: "onTouchCancel",
  ontouchend: "onTouchEnd",
  ontouchmove: "onTouchMove",
  ontouchstart: "onTouchStart",
  onwheel: "onWheel"
};
function L4(e, t) {
  const { key: n, level: r, ...o } = t;
  switch (e.nodeType) {
    case 1:
      return pe.createElement(
        E4(e.nodeName),
        S4(e, n),
        Oa(e.childNodes, r, o)
      );
    case 3: {
      const i = e.nodeValue?.toString() ?? "";
      if (!o.allowWhiteSpaces && /^\s+$/.test(i) && !/[\u00A0\u202F]/.test(i))
        return null;
      if (!e.parentNode)
        return i;
      const a = e.parentNode.nodeName.toLowerCase();
      return _4.includes(a) ? (/\S/.test(i) && console.warn(
        `A textNode is not allowed inside '${a}'. Your text "${i}" will be ignored`
      ), null) : i;
    }
    case 8:
      return null;
    case 11:
      return Oa(e.childNodes, r, t);
    /* c8 ignore next 3 */
    default:
      return null;
  }
}
function S4(e, t) {
  const n = {
    key: t
  };
  if (e instanceof Element) {
    const r = e.getAttribute("class");
    r && (n.className = r), [...e.attributes].forEach((o) => {
      switch (o.name) {
        // this is manually handled above, so break;
        case "class":
          break;
        case "style":
          n[o.name] = b4(o.value);
          break;
        case "allowfullscreen":
        case "allowpaymentrequest":
        case "async":
        case "autofocus":
        case "autoplay":
        case "checked":
        case "controls":
        case "default":
        case "defer":
        case "disabled":
        case "formnovalidate":
        case "hidden":
        case "ismap":
        case "itemscope":
        case "loop":
        case "multiple":
        case "muted":
        case "nomodule":
        case "novalidate":
        case "open":
        case "readonly":
        case "required":
        case "reversed":
        case "selected":
        case "typemustmatch":
          n[Ra[o.name] || o.name] = !0;
          break;
        default:
          n[Ra[o.name] || o.name] = o.value;
      }
    });
  }
  return n;
}
function Oa(e, t, n) {
  const r = [...e].map(
    (o, i) => J0(o, {
      ...n,
      index: i,
      level: t + 1
    })
  ).filter(Boolean);
  return r.length ? r : null;
}
function E4(e) {
  return /[a-z]+[A-Z]+[a-z]+/.test(e) ? e : e.toLowerCase();
}
function Nc(e, t = {}) {
  return typeof e == "string" ? M4(e, t) : e instanceof Node ? J0(e, t) : null;
}
function J0(e, t = {}) {
  if (!e || !(e instanceof Node))
    return null;
  const { actions: n = [], index: r = 0, level: o = 0, randomKey: i } = t;
  let a = e, s = `${o}-${r}`;
  const l = [];
  return i && o === 0 && (s = `${x4()}-${s}`), Array.isArray(n) && n.forEach((c) => {
    c.condition(a, s, o) && (typeof c.pre == "function" && (a = c.pre(a, s, o), a instanceof Node || (a = e, process.env.NODE_ENV !== "production" && console.warn(
      "The `pre` method always must return a valid DomNode (instanceof Node) - your modification will be ignored (Hint: if you want to render a React-component, use the `post` method instead)"
    ))), typeof c.post == "function" && l.push(c.post(a, s, o)));
  }), l.length ? l : L4(a, { key: s, level: o, ...t });
}
function M4(e, t = {}) {
  if (!e || typeof e != "string")
    return null;
  const {
    includeAllNodes: n = !1,
    nodeOnly: r = !1,
    selector: o = "body > *",
    type: i = "text/html"
  } = t;
  try {
    const s = new DOMParser().parseFromString(e, i);
    if (n) {
      const { childNodes: c } = s.body;
      return r ? c : [...c].map((u) => J0(u, t));
    }
    const l = s.querySelector(o) || s.body.childNodes[0];
    if (!(l instanceof Node))
      throw new TypeError("Error parsing input");
    return r ? l : J0(l, t);
  } catch (a) {
    process.env.NODE_ENV !== "production" && console.error(a);
  }
  return null;
}
function I4(e) {
  ie(e, []);
}
function Ba(e) {
  const t = ne(void 0);
  return ie(() => {
    t.current = e;
  }), t.current;
}
const Mn = /* @__PURE__ */ new Map();
function P4(e) {
  const t = Mn.get(e);
  return t && (Mn.delete(e), Mn.set(e, t)), t;
}
function k4(e, t) {
  if (Mn.delete(e), Mn.set(e, t), Mn.size > 100) {
    const n = Mn.keys().next().value;
    n !== void 0 && Mn.delete(n);
  }
}
function T4(e, t, n, r, o, i) {
  return JSON.stringify([
    e,
    t === void 0 ? !1 : t,
    n,
    r ? o : null,
    r ? i ?? "" : null
  ]);
}
function H4(e, t, n) {
  const r = e.matchAll(/\bid=(["'])([^"']+)\1/g), o = [...new Set([...r].map((i) => i[2]))];
  return o.length ? (o.sort((i, a) => a.length - i.length), e.replace(/<style[^>]*>([\S\s]*?)<\/style>/gi, (i, a) => {
    let s = a;
    for (const l of o) {
      const c = l.replace(/[$()*+.?[\\\]^{|}]/g, "\\$&");
      s = s.replace(new RegExp(`url\\((['"]?)#${c}\\1\\)`, "g"), `url($1${n}#${l}__${t}$1)`), s = s.replace(new RegExp(`#${c}(?![a-zA-Z0-9_-])`, "g"), `#${l}__${t}`);
    }
    return i.replace(a, s);
  })) : e;
}
function Fa(e) {
  const { baseURL: t, cacheElements: n, content: r, description: o, hash: i, preProcessor: a, title: s, uniquifyIDs: l } = e, c = a ? a(r) : r, u = n ? T4(c, s, o, l, i, t) : null;
  if (u) {
    const p = P4(u);
    if (p) return p;
  }
  const f = D4({
    ...e,
    content: c,
    preProcessor: void 0
  }), h = Nc(f);
  return Xo(h) ? (u && k4(u, h), h) : null;
}
function D4(e) {
  const { baseURL: t, content: n, description: r, handleError: o, hash: i, preProcessor: a, title: s, uniquifyIDs: l = !1 } = e;
  try {
    let c = a ? a(n) : n;
    l && (c = H4(c, i, t ?? ""));
    const u = Nc(c, { nodeOnly: !0 });
    if (!u || !(u instanceof SVGSVGElement)) throw new Error("Could not convert the src to a DOM Node");
    const f = Rc(u, {
      baseURL: t,
      hash: i,
      uniquifyIDs: l
    });
    if (r) {
      const h = f.querySelector("desc");
      h?.parentNode && h.parentNode.removeChild(h);
      const p = document.createElementNS("http://www.w3.org/2000/svg", "desc");
      p.innerHTML = r, f.prepend(p);
    }
    if (typeof s < "u") {
      const h = f.querySelector("title");
      if (h?.parentNode && h.parentNode.removeChild(h), s) {
        const p = document.createElementNS("http://www.w3.org/2000/svg", "title");
        p.innerHTML = s, f.prepend(p);
      }
    }
    return f;
  } catch (c) {
    return o(c);
  }
}
function Rc(e, t) {
  const { baseURL: n = "", hash: r, uniquifyIDs: o } = t, i = [
    "id",
    "href",
    "xlink:href",
    "xlink:role",
    "xlink:arcrole"
  ], a = ["href", "xlink:href"], s = (l, c) => a.includes(l) && (c ? !c.includes("#") : !1);
  return o && [...e.children].forEach((l) => {
    if (l.attributes?.length) {
      const c = Object.values(l.attributes).map((u) => {
        const f = u, h = /url\((.*?)\)/.exec(u.value);
        return h?.[1] && (f.value = u.value.replace(h[0], `url(${n}${h[1]}__${r})`)), f;
      });
      i.forEach((u) => {
        const f = c.find((h) => h.name === u);
        f && !s(u, f.value) && (f.value = `${f.value}__${r}`);
      });
    }
    return l.children.length ? Rc(l, t) : l;
  }), e;
}
function A4(e, t) {
  const { baseURL: n, cacheElements: r = !1, cacheRequests: o = !0, description: i, fetchOptions: a, onError: s, onLoad: l, preProcessor: c, src: u, title: f, uniqueHash: h, uniquifyIDs: p } = e, v = ne(h), g = ne(h !== void 0).current, m = r && !(p && !g), _ = ne(a), w = ne(s), y = ne(l), b = ne(c);
  _.current = a, w.current = s, y.current = l, b.current = c;
  const C = le(() => {
    const k = v.current ?? m4(8);
    return v.current = k, k;
  }, []), [P, O] = kc((k, Z) => ({
    ...k,
    ...Z
  }), {
    content: "",
    element: null,
    isCached: !1,
    status: Ve.IDLE
  }, (k) => {
    if (!(o && t.isCached(u))) return k;
    const Z = t.getContent(u);
    try {
      const M = Fa({
        ...e,
        cacheElements: m,
        handleError: () => {
        },
        hash: p ? C() : "",
        content: Z
      });
      if (M) return {
        content: Z,
        element: M,
        isCached: !0,
        status: Ve.READY
      };
    } catch {
    }
    return {
      ...k,
      content: Z,
      isCached: !0,
      status: Ve.LOADED
    };
  }), { content: N, element: U, isCached: F, status: S } = P, H = Ba(e), I = Ba(P), x = ne(!1), D = ne(!1), B = le((k) => {
    x.current && (O({ status: k.message === "Browser does not support SVG" ? Ve.UNSUPPORTED : Ve.FAILED }), w.current?.(k));
  }, []), E = le(() => {
    try {
      const k = Fa({
        baseURL: n,
        cacheElements: m,
        content: N,
        description: i,
        handleError: B,
        hash: p ? C() : "",
        preProcessor: b.current,
        src: u,
        title: f,
        uniquifyIDs: p
      });
      if (!k) throw new Error("Could not convert the src to a React element");
      O({
        element: k,
        status: Ve.READY
      });
    } catch (k) {
      B(k);
    }
  }, [
    n,
    N,
    i,
    C,
    B,
    m,
    u,
    f,
    p
  ]);
  return I4(() => {
    if (x.current = !0, !(!O2() || D.current)) {
      try {
        if (S === Ve.READY) y.current?.(u, F);
        else if (S === Ve.IDLE) {
          if (!h4()) throw new Error("Browser does not support SVG");
          if (!u) throw new Error("Missing src");
          O({
            content: "",
            element: null,
            isCached: !1,
            status: Ve.LOADING
          });
        }
      } catch (k) {
        B(k);
      }
      return D.current = !0, () => {
        x.current = !1;
      };
    }
  }), ie(() => {
    if (!(!O2() || !H) && H.src !== u) {
      if (!u) {
        B(/* @__PURE__ */ new Error("Missing src"));
        return;
      }
      O({
        content: "",
        element: null,
        isCached: !1,
        status: Ve.LOADING
      });
    }
  }, [
    B,
    H,
    u
  ]), ie(() => {
    if (S !== Ve.LOADING) return;
    const k = new AbortController();
    let Z = !0;
    return (async () => {
      try {
        const M = /^data:image\/svg[^,]*?(;base64)?,(.*)/.exec(u);
        let L;
        if (M ? L = M[1] ? window.atob(M[2]) : decodeURIComponent(M[2]) : u.includes("<svg") && (L = u), L) {
          Z && O({
            content: L,
            isCached: !1,
            status: Ve.LOADED
          });
          return;
        }
        const A = {
          ..._.current,
          signal: k.signal
        };
        let $, W = !1;
        o ? (W = t.isCached(u), $ = await t.get(u, A)) : $ = await Ac(u, A), Z && O({
          content: $,
          isCached: W,
          status: Ve.LOADED
        });
      } catch (M) {
        Z && M.name !== "AbortError" && B(M);
      }
    })(), () => {
      Z = !1, k.abort();
    };
  }, [
    o,
    t,
    B,
    u,
    S
  ]), ie(() => {
    S === Ve.LOADED && N && E();
  }, [
    N,
    E,
    S
  ]), ie(() => {
    !O2() || !H || H.src !== u || (H.title !== f || H.description !== i) && E();
  }, [
    i,
    E,
    H,
    u,
    f
  ]), ie(() => {
    I && S === Ve.READY && I.status !== Ve.READY && y.current?.(u, F);
  }, [
    F,
    I,
    u,
    S
  ]), {
    element: U,
    status: S
  };
}
const N4 = new v4();
function R4(e) {
  const { children: t = null, innerRef: n, loader: r = null } = e, { element: o, status: i } = A4(e, w4() ?? N4);
  return O2() ? o ? Pc(o, {
    ref: n,
    ...p4(e, "baseURL", "cacheElements", "cacheRequests", "children", "description", "fetchOptions", "innerRef", "loader", "onError", "onLoad", "preProcessor", "src", "title", "uniqueHash", "uniquifyIDs")
  }) : [Ve.UNSUPPORTED, Ve.FAILED].includes(i) ? t : r : r;
}
const O4 = T("span").withConfig({
  shouldForwardProp: (e, t) => !["rotate"].includes(e) && t(e),
  displayName: "svg-icon__Container",
  componentId: "sc-kfvmzi-0"
})(({
  theme: e,
  size: t,
  width: n,
  height: r,
  color: o,
  active: i,
  rotate: a,
  marginLeft: s,
  marginRight: l
}) => ({
  display: "inline-block",
  verticalAlign: "middle",
  width: n ?? t,
  height: r ?? t,
  color: o || "inherit",
  svg: {
    display: "block",
    fill: "currentColor",
    color: o || "inherit",
    width: n ?? t,
    height: r ?? t
  },
  transform: a ? "rotateX(180deg)" : "rotateX(0deg)",
  transition: "transform 500ms ease",
  marginLeft: s ? 8 : "initial",
  marginRight: l ? 8 : "initial"
})), B4 = T(R4).withConfig({
  displayName: "svg-icon__StyledReactSVG",
  componentId: "sc-kfvmzi-1"
})(({
  theme: e
}) => ({
  display: "flex"
})), we = Le.forwardRef(({
  src: e,
  alt: t,
  size: n = 16,
  color: r,
  onClick: o,
  rotate: i = !1,
  ...a
}, s) => /* @__PURE__ */ d(O4, { ref: s, role: "img", "aria-label": t, size: n, color: r, rotate: i, onClick: (u) => {
  o && o(u);
}, ...a, children: /* @__PURE__ */ d(B4, { src: e, preProcessor: (u) => u, title: t, "aria-hidden": "true", cacheRequests: !0 }) })), X2 = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M12.8686%204.39382L7.91888%209.34357L2.96911%204.3938L1.83774%205.52517L7.91886%2011.6063L14%205.52519L12.8686%204.39382Z'/%3e%3c/svg%3e", bE = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='12'%20height='14'%20viewBox='0%200%2012%2014'%20fill='none'%3e%3cpath%20d='M6.65678%2013.0811L0.575724%206.99999L6.65683%200.918864L7.7882%202.05023L3.6385%206.19993L11.9568%206.19993L11.9568%207.79994L3.6384%207.79993L7.78815%2011.9497L6.65678%2013.0811Z'%20fill='%23BABCBF'/%3e%3c/svg%3e", y0 = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M4.86867%203.05032L9.81842%208.00006L4.86865%2012.9498L6.00002%2014.0812L12.0811%208.00009L6.00004%201.91895L4.86867%203.05032Z'/%3e%3c/svg%3e", ei = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M3.05032%2011.1313L8.00006%206.18158L12.9498%2011.1313L14.0812%209.99998L8.00009%203.91886L1.91895%209.99996L3.05032%2011.1313Z'/%3e%3c/svg%3e", xE = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M8.6569%2014.082L2.57585%208.00097L8.65695%201.91984L9.78832%203.05121L5.63862%207.20091L13.9569%207.20091L13.9569%208.80091L5.63853%208.80091L9.78827%2012.9507L8.6569%2014.082Z'/%3e%3c/svg%3e", Oc = "data:image/svg+xml,%3csvg%20width='20'%20height='20'%20viewBox='0%200%2020%2020'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M11.4092%202.08932C11.109%201.78905%2011.109%201.30223%2011.4092%201.00196L12.186%200.225199C12.4862%20-0.0750661%2012.9731%20-0.0750664%2013.2733%200.225199L18.7104%205.66225C19.0107%205.96252%2019.0107%206.44934%2018.7104%206.74961L17.9336%207.52637C17.6334%207.82664%2017.1465%207.82664%2016.8463%207.52637L11.4092%202.08932Z'%20fill='%237490FF'/%3e%3cpath%20d='M0.225199%2012.1869C-0.075066%2012.4872%20-0.0750665%2012.974%200.225198%2013.2742L5.66225%2018.7113C5.96252%2019.0116%206.44934%2019.0116%206.74961%2018.7113L7.52637%2017.9345C7.82664%2017.6343%207.82664%2017.1474%207.52637%2016.8472L2.08932%2011.4101C1.78905%2011.1099%201.30223%2011.1099%201.00196%2011.4101L0.225199%2012.1869Z'%20fill='%237490FF'/%3e%3cpath%20d='M11.3319%202.94358L2.94338%2011.3321L7.60367%2015.9924L11.0525%2012.5436L18.5089%2020L20.0002%2018.5087L12.5438%2011.0523L15.9922%207.60387L11.3319%202.94358Z'%20fill='%237490FF'/%3e%3c/svg%3e", _E = "data:image/svg+xml,%3csvg%20width='32'%20height='32'%20viewBox='0%200%2032%2032'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3crect%20width='32'%20height='32'%20rx='2'%20fill='%237490FF'/%3e%3cpath%20d='M7.15407%2016.8252C6.94864%2017.0306%206.94864%2017.3637%207.15407%2017.5691L11.6177%2022.0327C11.8231%2022.2382%2012.1562%2022.2382%2012.3616%2022.0327L13.1055%2021.2888C13.311%2021.0834%2013.311%2020.7503%2013.1055%2020.5449L8.64194%2016.0813C8.43651%2015.8758%208.10344%2015.8758%207.89801%2016.0813L7.15407%2016.8252Z'%20fill='white'/%3e%3cpath%20d='M16.0813%209.38587L9.38587%2016.0813L13.1055%2019.8009L15.8579%2017.0485L21.8094%2023L22.9997%2021.8097L17.0482%2015.8582L19.8009%2013.1055L16.0813%209.38587Z'%20fill='white'/%3e%3cpath%20d='M16.0813%208.64194C15.8758%208.43651%2015.8758%208.10344%2016.0813%207.89801L16.8252%207.15407C17.0306%206.94864%2017.3637%206.94864%2017.5691%207.15407L22.0327%2011.6177C22.2382%2011.8231%2022.2382%2012.1562%2022.0327%2012.3616L21.2888%2013.1055C21.0834%2013.311%2020.7503%2013.311%2020.5449%2013.1055L16.0813%208.64194Z'%20fill='white'/%3e%3c/svg%3e", F4 = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='10'%20height='7'%20viewBox='0%200%2010%207'%20fill='none'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M3.88865%206.81867L-6.05909e-07%203.02203L1.24334%201.80811L4.07404%204.57183L8.75666%208.44978e-07L10%201.21393L5.31776%205.78539L4.07383%207L3.88865%206.81867Z'%20fill='white'/%3e%3c/svg%3e", V4 = "data:image/svg+xml,%3csvg%20width='20'%20height='20'%20viewBox='0%200%2020%2020'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3crect%20x='1'%20y='1'%20width='18'%20height='18'%20rx='3'%20stroke='%23DFE1E4'%20stroke-width='2'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M17%206.58391L15.4161%205L9.29847%2011.1176L5.58391%207.40306L4%208.98697L9.27971%2014.2667L9.29847%2014.2479L9.31723%2014.2667L17%206.58391Z'%20fill='%23DFE1E4'/%3e%3c/svg%3e", $4 = "data:image/svg+xml,%3csvg%20width='20'%20height='20'%20viewBox='0%200%2020%2020'%20xmlns='http://www.w3.org/2000/svg'%3e%3crect%20width='20'%20height='20'%20rx='4'%20/%3e%3cpath%20d='M17%206.58391L15.4161%205L9.29847%2011.1176L5.58391%207.40306L4%208.98697L9.27971%2014.2667L9.29847%2014.2479L9.31723%2014.2667L17%206.58391Z'%20fill='white'/%3e%3c/svg%3e", W4 = "data:image/svg+xml,%3csvg%20width='20'%20height='20'%20viewBox='0%200%2020%2020'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3crect%20x='1'%20y='1'%20width='18'%20height='18'%20rx='3'%20stroke='%230021A5'%20stroke-width='2'/%3e%3c/svg%3e", Z4 = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M5.4%2011.4686L2.36569%208.43432C2.05327%208.1219%201.54673%208.1219%201.23431%208.43432C0.921895%208.74673%200.921895%209.25327%201.23431%209.56569L4.83431%2013.1657C5.14673%2013.4781%205.65327%2013.4781%205.96569%2013.1657L14.7657%204.36569C15.0781%204.05327%2015.0781%203.54673%2014.7657%203.23431C14.4533%202.9219%2013.9467%202.9219%2013.6343%203.23431L5.4%2011.4686Z'/%3e%3c/svg%3e", Bc = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%3e%3cg%20clip-path='url(%23clip0)'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M8%2016C12.4183%2016%2016%2012.4183%2016%208C16%203.58172%2012.4183%200%208%200C3.58172%200%200%203.58172%200%208C0%2012.4183%203.58172%2016%208%2016ZM7.19988%203.99989L7.19988%208.99863L7.19583%209.00565L10.6599%2011.0056L11.4599%209.62001L8.79988%208.08423L8.79988%203.99989H7.19988Z'%20fill='%23536ED9'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0'%3e%3crect%20width='16'%20height='16'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", z4 = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M14%2014L2%202'%20stroke='%23BABBBF'%20stroke-width='1.6'/%3e%3cpath%20d='M2%2014L14%202.00001'%20stroke='%23BABBBF'%20stroke-width='1.6'/%3e%3c/svg%3e", Fc = "data:image/svg+xml,%3csvg%20width='14'%20height='14'%20viewBox='0%200%2014%2014'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M4%202C4%200.89543%204.89543%200%206%200L12%200C13.1046%200%2014%200.895431%2014%202L14%208C14%209.10457%2013.1046%2010%2012%2010L6%2010C4.89543%2010%204%209.10457%204%208L4%202ZM2%204H3L3%208C3%209.65685%204.34315%2011%206%2011L10%2011V12C10%2013.1046%209.10457%2014%208%2014L2%2014C0.89543%2014%200%2013.1046%200%2012L0%206C0%204.89543%200.895431%204%202%204Z'%20fill='%230021A5'/%3e%3c/svg%3e", U4 = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20clip-path='url(%23clip0_1_7591)'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M8%200C3.58172%200%200%203.58172%200%208C0%2012.4183%203.58172%2016%208%2016C12.4183%2016%2016%2012.4183%2016%208C16%203.58172%2012.4183%200%208%200ZM11.5655%2010.4343L10.4341%2011.5657L7.99993%209.13154L5.56573%2011.5657L4.43435%2010.4344L6.86856%208.00017L4.43408%205.5657L5.56545%204.43433L7.99993%206.8688L10.4344%204.43437L11.5657%205.56575L9.1313%208.00017L11.5655%2010.4343Z'%20fill='%23BABBBF'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0_1_7591'%3e%3crect%20width='16'%20height='16'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", LE = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20clip-path='url(%23clip0_11475_8527)'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M3.59999%200C4.04181%200%204.39998%200.358323%204.39998%200.800338V0.889584C6.00316%201.25352%207.19996%202.68786%207.19996%204.40185V5.09408C7.19996%205.53609%206.84179%205.89441%206.39996%205.89441C5.95813%205.89441%205.59996%205.53609%205.59996%205.09408V4.40185C5.59996%203.58138%205.10633%202.87626%204.39998%202.56751V7.49491L4.96715%207.76319C6.33048%208.40806%207.19996%209.78151%207.19996%2011.2902L7.19997%2011.5883C7.19997%2013.3014%206.00404%2014.7364%204.39998%2015.1005V15.1997C4.39998%2015.6417%204.04181%2016%203.59999%2016C3.15816%2016%202.79999%2015.6417%202.79999%2015.1997V15.1006C1.19767%2014.7369%200%2013.3032%200%2011.5883V10.912C0%2010.47%200.358171%2010.1116%200.799997%2010.1116C1.24182%2010.1116%201.59999%2010.47%201.59999%2010.912V11.5883C1.59999%2012.4091%202.09392%2013.114%202.79999%2013.4227V8.50867L2.2369%208.24232C0.871072%207.59626%200%206.22029%200%204.70885V4.40185C0%202.68786%201.1968%201.25351%202.79999%200.88958V0.800338C2.79999%200.358323%203.15816%200%203.59999%200ZM1.59999%204.40185C1.59999%203.58138%202.09363%202.87625%202.79999%202.5675V6.7337C2.06332%206.33087%201.59999%205.55589%201.59999%204.70885V4.40185ZM4.39998%2013.4226V9.26959C5.13652%209.6706%205.59997%2010.4444%205.59997%2011.2902L5.59997%2011.5883C5.59997%2012.4084%205.10663%2013.1138%204.39998%2013.4226Z'%20fill='%230021A5'/%3e%3cpath%20d='M10.4%208.00338C10.4%207.73778%2010.4117%207.47724%2010.4344%207.22278L11.1998%207.22269C11.6416%207.22264%2011.9998%206.86428%2011.9997%206.42226C11.9997%205.98025%2011.6414%205.62197%2011.1996%205.62202L10.7382%205.62207C10.932%204.97556%2011.2005%204.40023%2011.5213%203.92169C12.2015%202.90672%2013.0547%202.40101%2013.891%202.40101C14.1932%202.40101%2014.5191%202.49427%2014.745%202.64902C15.1095%202.8988%2015.6074%202.80566%2015.857%202.44099C16.1067%202.07631%2016.0136%201.5782%2015.6491%201.32842C15.1228%200.967796%2014.4718%200.800338%2013.891%200.800338C12.3575%200.800338%2011.0652%201.72793%2010.1923%203.03028C9.69764%203.7684%209.31776%204.65091%209.08071%205.62226L7.99986%205.62239C7.55804%205.62244%207.19991%205.9808%207.19996%206.42282C7.20001%206.86483%207.55822%207.22311%208.00005%207.22306L8.8291%207.22297C8.80982%207.4798%208.79997%207.74021%208.79997%208.00338C8.79997%208.01059%208.79998%208.0178%208.79999%208.02501L7.99938%208.02567C7.55755%208.02603%207.19968%208.38465%207.20004%208.82666C7.20041%209.26868%207.55887%209.62671%208.0007%209.62634L8.92778%209.62558C9.13162%2010.8967%209.57159%2012.0503%2010.1923%2012.9765C11.0652%2014.2788%2012.3575%2015.2064%2013.891%2015.2064C14.4491%2015.2064%2015.1196%2015.0669%2015.6687%2014.6696C16.0267%2014.4106%2016.1071%2013.9103%2015.8482%2013.5521C15.5893%2013.1939%2015.0892%2013.1135%2014.7312%2013.3725C14.5282%2013.5194%2014.2159%2013.6057%2013.891%2013.6057C13.0547%2013.6057%2012.2015%2013.1%2011.5213%2012.0851C11.0796%2011.4261%2010.7368%2010.5835%2010.552%209.62424L11.2006%209.62371C11.6424%209.62334%2012.0003%209.26472%2011.9999%208.82271C11.9996%208.3807%2011.6411%208.02267%2011.1993%208.02303L10.4%208.02369C10.4%208.01692%2010.4%208.01015%2010.4%208.00338Z'%20fill='%230021A5'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0_11475_8527'%3e%3crect%20width='16'%20height='16'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", SE = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20clip-path='url(%23clip0_6262_38149)'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M9.87986%201.90074C8.81536%202.88858%208.20001%204.26907%208.20001%205.75C8.20001%208.6495%2010.5505%2011%2013.45%2011C13.5589%2011%2013.6673%2010.9967%2013.7752%2010.9901L15.2824%2010.8982L14.445%2012.1547C13.0632%2014.2279%2010.739%2015.5%208.20001%2015.5C4.05787%2015.5%200.70001%2012.1421%200.700011%208C0.700012%203.85786%204.05788%200.500001%208.20001%200.500001C8.63852%200.500001%209.07259%200.537715%209.49877%200.612172L10.9881%200.872358L9.87986%201.90074Z'%20fill='%230021A5'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0_6262_38149'%3e%3crect%20width='16'%20height='16'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", G4 = "data:image/svg+xml,%3csvg%20width='32'%20height='32'%20viewBox='0%200%2032%2032'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3crect%20width='32'%20height='32'%20rx='2'%20fill='%23D2D3D9'/%3e%3cpath%20d='M8.29714%2020H5.71902V12.7273H8.31845C9.04998%2012.7273%209.67972%2012.8729%2010.2077%2013.1641C10.7356%2013.4529%2011.1416%2013.8684%2011.4257%2014.4105C11.7122%2014.9527%2011.8554%2015.6013%2011.8554%2016.3565C11.8554%2017.1141%2011.7122%2017.7652%2011.4257%2018.3097C11.1416%2018.8542%2010.7332%2019.272%2010.2006%2019.5632C9.67025%2019.8544%209.03578%2020%208.29714%2020ZM7.25666%2018.6825H8.23322C8.68777%2018.6825%209.07011%2018.602%209.38024%2018.4411C9.69274%2018.2777%209.92711%2018.0256%2010.0834%2017.6847C10.242%2017.3414%2010.3213%2016.8987%2010.3213%2016.3565C10.3213%2015.8191%2010.242%2015.38%2010.0834%2015.0391C9.92711%2014.6982%209.69392%2014.4472%209.38379%2014.2862C9.07366%2014.1252%208.69132%2014.0447%208.23677%2014.0447H7.25666V18.6825ZM15.4518%2020.1065C14.8907%2020.1065%2014.4078%2019.9929%2014.0029%2019.7656C13.6005%2019.536%2013.2903%2019.2116%2013.0725%2018.7926C12.8547%2018.3712%2012.7458%2017.8729%2012.7458%2017.2976C12.7458%2016.7365%2012.8547%2016.2441%2013.0725%2015.8203C13.2903%2015.3965%2013.5969%2015.0663%2013.9923%2014.8295C14.39%2014.5928%2014.8564%2014.4744%2015.3914%2014.4744C15.7513%2014.4744%2016.0863%2014.5324%2016.3964%2014.6484C16.7089%2014.7621%2016.9811%2014.9337%2017.2132%2015.1634C17.4475%2015.393%2017.6298%2015.6818%2017.76%2016.0298C17.8902%2016.3755%2017.9553%2016.7803%2017.9553%2017.2443V17.6598H13.3495V16.7223H16.5313C16.5313%2016.5045%2016.484%2016.3116%2016.3893%2016.1435C16.2946%2015.9754%2016.1632%2015.844%2015.9951%2015.7493C15.8294%2015.6522%2015.6365%2015.6037%2015.4163%2015.6037C15.1866%2015.6037%2014.983%2015.657%2014.8055%2015.7635C14.6303%2015.8677%2014.493%2016.0085%2014.3936%2016.1861C14.2941%2016.3613%2014.2432%2016.5566%2014.2409%2016.772V17.6634C14.2409%2017.9332%2014.2906%2018.1664%2014.39%2018.3629C14.4918%2018.5594%2014.635%2018.7109%2014.8197%2018.8175C15.0044%2018.924%2015.2233%2018.9773%2015.4767%2018.9773C15.6447%2018.9773%2015.7986%2018.9536%2015.9383%2018.9062C16.078%2018.8589%2016.1975%2018.7879%2016.297%2018.6932C16.3964%2018.5985%2016.4722%2018.4825%2016.5242%2018.3452L17.9234%2018.4375C17.8524%2018.7737%2017.7068%2019.0672%2017.4866%2019.3182C17.2688%2019.5668%2016.9871%2019.7609%2016.6414%2019.9006C16.2981%2020.0379%2015.9016%2020.1065%2015.4518%2020.1065ZM18.971%2020V12.7273H23.7863V13.995H20.5086V15.728H23.4667V16.9957H20.5086V20H18.971ZM24.7922%2020V14.5455H26.305V20H24.7922ZM25.5521%2013.8423C25.3272%2013.8423%2025.1343%2013.7678%2024.9733%2013.6186C24.8147%2013.4671%2024.7354%2013.286%2024.7354%2013.0753C24.7354%2012.867%2024.8147%2012.6882%2024.9733%2012.5391C25.1343%2012.3875%2025.3272%2012.3118%2025.5521%2012.3118C25.777%2012.3118%2025.9688%2012.3875%2026.1274%2012.5391C26.2884%2012.6882%2026.3689%2012.867%2026.3689%2013.0753C26.3689%2013.286%2026.2884%2013.4671%2026.1274%2013.6186C25.9688%2013.7678%2025.777%2013.8423%2025.5521%2013.8423Z'%20fill='white'/%3e%3c/svg%3e", Z2 = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M4%204L8%208L12%2012'%20stroke='%23BABCBF'%20stroke-width='1.6'/%3e%3cpath%20d='M4%2012L8%208L12%204'%20stroke='%23BABCBF'%20stroke-width='1.6'/%3e%3c/svg%3e", EE = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M11.9765%209.32548C12.3425%209.69151%2012.9359%209.69151%2013.3019%209.32548L14.6274%208L14.7681%207.8532C16.4563%206.01451%2016.4094%203.15453%2014.6274%201.37258C12.7973%20-0.457527%209.83011%20-0.457528%208%201.37258L6.67452%202.69806L6.60169%202.77981C6.31036%203.1477%206.33464%203.68367%206.67452%204.02355C7.04054%204.38957%207.63398%204.38957%208%204.02355L9.32548%202.69807L9.44568%202.58462C10.5498%201.6014%2012.2431%201.63922%2013.3019%202.69807C14.4%203.79613%2014.4%205.57645%2013.3019%206.67452L11.9765%208L11.9036%208.08175C11.6123%208.44964%2011.6366%208.98561%2011.9765%209.32548ZM1.37258%2014.6274C3.20269%2016.4575%206.16989%2016.4575%208%2014.6274L9.32548%2013.3019L9.39831%2013.2202C9.68964%2012.8523%209.66536%2012.3163%209.32548%2011.9764C8.95946%2011.6104%208.36602%2011.6104%208%2011.9764L6.67452%2013.3019L6.55432%2013.4154C5.45015%2014.3986%203.75692%2014.3608%202.69807%2013.3019C1.6%2012.2039%201.6%2010.4235%202.69807%209.32548L4.02355%208L4.09638%207.91825C4.3877%207.55036%204.36343%207.01439%204.02355%206.67451C3.65753%206.30849%203.06409%206.30849%202.69807%206.67451L1.37258%208L1.2319%208.1468C-0.456262%209.98549%20-0.409368%2012.8455%201.37258%2014.6274ZM13.5292%2013.3963C13.8953%2013.0303%2013.8953%2012.4368%2013.5292%2012.0708L4.25085%202.79241C3.88483%202.42638%203.29139%202.42638%202.92537%202.79241C2.55935%203.15843%202.55935%203.75187%202.92537%204.11789L12.2038%2013.3963C12.5698%2013.7623%2013.1632%2013.7623%2013.5292%2013.3963Z'%20fill='%230021A5'/%3e%3c/svg%3e", ME = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20clip-path='url(%23clip0)'%3e%3cpath%20d='M13.7833%203.31103C12.3985%202.19758%2010.208%202.00922%2010.1149%202.00122C9.96873%201.98885%209.82982%202.07176%209.77018%202.20558C9.76582%202.21431%209.71782%202.32412%209.66473%202.49503C10.5804%202.64922%2011.7055%202.96049%2012.7236%203.59249C12.8865%203.69358%2012.9367%203.90812%2012.8356%204.07176C12.7702%204.17794%2012.656%204.23612%2012.5396%204.23612C12.4771%204.23612%2012.4138%204.2194%2012.3564%204.18376C10.6065%203.09867%208.42036%203.04412%208%203.04412C7.57964%203.04412%205.39273%203.09867%203.64436%204.18376C3.48073%204.28558%203.26691%204.23467%203.16509%204.07176C3.06327%203.90812%203.11418%203.69431%203.27709%203.59249C4.29527%202.96122%205.41964%202.64922%206.336%202.49503C6.28218%202.3234%206.23418%202.21431%206.23055%202.20558C6.17018%202.07176%206.032%201.9874%205.88509%202.00194C5.79273%202.00922%203.60218%202.19758%202.19855%203.32703C1.46545%204.00412%200%207.96631%200%2011.3918C0%2011.4521%200.016%2011.5118%200.0458182%2011.5641C1.05745%2013.3409%203.81673%2013.8063%204.44582%2013.8267C4.44945%2013.8267%204.45309%2013.8267%204.45673%2013.8267C4.568%2013.8267%204.67273%2013.7736%204.73818%2013.6834L5.37455%2012.8092C3.65891%2012.3656%202.78255%2011.6129%202.73164%2011.5685C2.58764%2011.4412%202.57382%2011.2216%202.70109%2011.0776C2.82836%2010.9336%203.04727%2010.9198%203.19127%2011.0463C3.21236%2011.0652%204.82618%2012.4347%208%2012.4347C11.1796%2012.4347%2012.7935%2011.0594%2012.8095%2011.0456C12.9535%2010.9205%2013.1731%2010.9336%2013.2996%2011.0783C13.4262%2011.2223%2013.4124%2011.4412%2013.2691%2011.5678C13.2182%2011.6129%2012.3418%2012.3649%2010.6262%2012.8085L11.2625%2013.6827C11.328%2013.7729%2011.4327%2013.8259%2011.544%2013.8259C11.5476%2013.8259%2011.5513%2013.8259%2011.5549%2013.8259C12.184%2013.8063%2014.9433%2013.3409%2015.9549%2011.5634C15.984%2011.511%2016%2011.4521%2016%2011.3918C16%207.96631%2014.5345%204.00412%2013.7833%203.31103ZM5.73891%2010.0005C5.06691%2010.0005%204.52145%209.37722%204.52145%208.60922C4.52145%207.84122%205.06618%207.21794%205.73891%207.21794C6.41164%207.21794%206.95636%207.84122%206.95636%208.60922C6.95636%209.37722%206.41164%2010.0005%205.73891%2010.0005ZM10.2611%2010.0005C9.58909%2010.0005%209.04364%209.37722%209.04364%208.60922C9.04364%207.84122%209.58836%207.21794%2010.2611%207.21794C10.9331%207.21794%2011.4785%207.84122%2011.4785%208.60922C11.4785%209.37722%2010.9331%2010.0005%2010.2611%2010.0005Z'%20/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0'%3e%3crect%20width='16'%20height='16'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", IE = "data:image/svg+xml,%3csvg%20width='120'%20height='120'%20viewBox='0%200%20120%20120'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M16%2027.9612L42.9822%200H95.6923C100.111%200%20103.692%203.58172%20103.692%208V112C103.692%20116.418%20100.111%20120%2095.6923%20120H24C19.5817%20120%2016%20116.418%2016%20112V27.9612Z'%20fill='url(%23paint0_linear_111_12912)'/%3e%3cpath%20opacity='0.66'%20d='M29.8457%2077.3846C29.8457%2075.4729%2031.3955%2073.9231%2033.3072%2073.9231H88.6919C90.6036%2073.9231%2092.1534%2075.4729%2092.1534%2077.3846C92.1534%2079.2964%2090.6036%2080.8462%2088.6919%2080.8462H33.3072C31.3955%2080.8462%2029.8457%2079.2964%2029.8457%2077.3846Z'%20fill='white'/%3e%3cpath%20opacity='0.66'%20d='M29.8457%2090.3077C29.8457%2088.3959%2031.3955%2086.8462%2033.3072%2086.8462H88.6919C90.6036%2086.8462%2092.1534%2088.3959%2092.1534%2090.3077C92.1534%2092.2195%2090.6036%2093.7692%2088.6919%2093.7692H33.3072C31.3955%2093.7692%2029.8457%2092.2195%2029.8457%2090.3077Z'%20fill='white'/%3e%3cpath%20opacity='0.66'%20d='M29.8457%20103.231C29.8457%20101.319%2031.3955%2099.7692%2033.3072%2099.7692H64.4611C66.3728%2099.7692%2067.9226%20101.319%2067.9226%20103.231C67.9226%20105.143%2066.3728%20106.692%2064.4611%20106.692H33.3072C31.3955%20106.692%2029.8457%20105.143%2029.8457%20103.231Z'%20fill='white'/%3e%3cpath%20opacity='0.82'%20d='M16%2027.6923L43.6923%200V19.6923C43.6923%2024.1106%2040.1106%2027.6923%2035.6923%2027.6923H16Z'%20fill='url(%23paint1_linear_111_12912)'/%3e%3ccircle%20opacity='0.66'%20cx='60.5'%20cy='43.5'%20r='19.5'%20fill='white'/%3e%3cpath%20d='M59.7969%2054V34H61.0781V54H59.7969ZM63.1953%2040.6016C63.1328%2039.9714%2062.8646%2039.4818%2062.3906%2039.1328C61.9167%2038.7839%2061.2734%2038.6094%2060.4609%2038.6094C59.9089%2038.6094%2059.4427%2038.6875%2059.0625%2038.8438C58.6823%2038.9948%2058.3906%2039.2057%2058.1875%2039.4766C57.9896%2039.7474%2057.8906%2040.0547%2057.8906%2040.3984C57.8802%2040.6849%2057.9401%2040.9349%2058.0703%2041.1484C58.2057%2041.362%2058.3906%2041.5469%2058.625%2041.7031C58.8594%2041.8542%2059.1302%2041.987%2059.4375%2042.1016C59.7448%2042.2109%2060.0729%2042.3047%2060.4219%2042.3828L61.8594%2042.7266C62.5573%2042.8828%2063.1979%2043.0911%2063.7812%2043.3516C64.3646%2043.612%2064.8698%2043.9323%2065.2969%2044.3125C65.724%2044.6927%2066.0547%2045.1406%2066.2891%2045.6562C66.5286%2046.1719%2066.651%2046.763%2066.6563%2047.4297C66.651%2048.4089%2066.401%2049.2578%2065.9062%2049.9766C65.4167%2050.6901%2064.7083%2051.2448%2063.7812%2051.6406C62.8594%2052.0312%2061.7474%2052.2266%2060.4453%2052.2266C59.1536%2052.2266%2058.0286%2052.0286%2057.0703%2051.6328C56.1172%2051.237%2055.3724%2050.651%2054.8359%2049.875C54.3047%2049.0938%2054.026%2048.1276%2054%2046.9766H57.2734C57.3099%2047.513%2057.4635%2047.9609%2057.7344%2048.3203C58.0104%2048.6745%2058.3776%2048.9427%2058.8359%2049.125C59.2995%2049.3021%2059.8229%2049.3906%2060.4062%2049.3906C60.9792%2049.3906%2061.4766%2049.3073%2061.8984%2049.1406C62.3255%2048.974%2062.6563%2048.7422%2062.8906%2048.4453C63.125%2048.1484%2063.2422%2047.8073%2063.2422%2047.4219C63.2422%2047.0625%2063.1354%2046.7604%2062.9219%2046.5156C62.7135%2046.2708%2062.4063%2046.0625%2062%2045.8906C61.599%2045.7188%2061.1068%2045.5625%2060.5234%2045.4219L58.7813%2044.9844C57.4323%2044.6562%2056.3672%2044.1432%2055.5859%2043.4453C54.8047%2042.7474%2054.4167%2041.8073%2054.4219%2040.625C54.4167%2039.6562%2054.6745%2038.8099%2055.1953%2038.0859C55.7214%2037.362%2056.4427%2036.7969%2057.3594%2036.3906C58.276%2035.9844%2059.3177%2035.7813%2060.4844%2035.7813C61.6719%2035.7813%2062.7083%2035.9844%2063.5938%2036.3906C64.4844%2036.7969%2065.1771%2037.362%2065.6719%2038.0859C66.1667%2038.8099%2066.4219%2039.6484%2066.4375%2040.6016H63.1953Z'%20fill='%23C6C9CD'/%3e%3cdefs%3e%3clinearGradient%20id='paint0_linear_111_12912'%20x1='59.8467'%20y1='113.749'%20x2='59.8467'%20y2='2.02065'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23DEE0E2'/%3e%3cstop%20offset='1'%20stop-color='%23EFEFEF'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint1_linear_111_12912'%20x1='29.8462'%20y1='-5.37093'%20x2='29.8462'%20y2='26.6472'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23DEE0E2'/%3e%3cstop%20offset='1'%20stop-color='%23B4B9BE'/%3e%3c/linearGradient%3e%3c/defs%3e%3c/svg%3e", PE = "data:image/svg+xml,%3csvg%20width='128'%20height='132'%20viewBox='0%200%20128%20132'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M0%2016C0%207.16344%207.16344%200%2016%200L112%200C120.837%200%20128%207.16344%20128%2016V116C128%20124.837%20120.837%20132%20112%20132H16C7.16344%20132%200%20124.837%200%20116L0%2016ZM10%2018C10%2013.5817%2013.5817%2010%2018%2010L110%2010C114.418%2010%20118%2013.5817%20118%2018V98C118%20102.418%20114.418%20106%20110%20106H18C13.5817%20106%2010%20102.418%2010%2098L10%2018ZM84.7688%2073.1945L77.0277%2083.243L56.8552%2054.5613C55.2801%2052.3218%2051.9713%2052.2911%2050.3549%2054.5009L24.6532%2089.6385C22.7202%2092.2811%2024.6075%2096%2027.8817%2096H75.3309H78.2964H100.059C103.344%2096%20105.229%2092.259%20103.273%2089.6191L91.1518%2073.2547C89.5714%2071.1212%2086.3891%2071.0912%2084.7688%2073.1945ZM90.5%2024C84.1487%2024%2079%2029.1487%2079%2035.5C79%2041.8513%2084.1487%2047%2090.5%2047C96.8513%2047%20102%2041.8513%20102%2035.5C102%2029.1487%2096.8513%2024%2090.5%2024Z'%20fill='%23F2F3F5'/%3e%3c/svg%3e", kE = "data:image/svg+xml,%3csvg%20width='32'%20height='32'%20viewBox='0%200%2032%2032'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3crect%20width='32'%20height='32'%20rx='2'%20fill='%23D2D3D9'/%3e%3cpath%20d='M6.52957%2014V6.72727H11.4301V7.99503H8.06721V9.72798H11.178V10.9957H8.06721V12.7322H11.4443V14H6.52957Z'%20fill='white'/%3e%3cpath%20d='M12.6526%2014V6.72727H15.5219C16.0712%206.72727%2016.5399%206.82552%2016.9282%207.02201C17.3188%207.21614%2017.6159%207.49195%2017.8195%207.84943C18.0255%208.20454%2018.1285%208.62239%2018.1285%209.10298C18.1285%209.58593%2018.0243%2010.0014%2017.816%2010.3494C17.6076%2010.6951%2017.3058%2010.9602%2016.9104%2011.1449C16.5174%2011.3295%2016.0416%2011.4219%2015.4829%2011.4219H13.5617V10.1861H15.2343C15.5279%2010.1861%2015.7717%2010.1458%2015.9658%2010.0653C16.16%209.98485%2016.3044%209.86411%2016.3991%209.70312C16.4961%209.54214%2016.5447%209.34209%2016.5447%209.10298C16.5447%208.8615%2016.4961%208.6579%2016.3991%208.49219C16.3044%208.32647%2016.1588%208.20099%2015.9623%208.11576C15.7681%208.02817%2015.5231%207.98437%2015.2272%207.98437H14.1903V14H12.6526ZM16.5802%2010.6903L18.3877%2014H16.6903L14.9218%2010.6903H16.5802Z'%20fill='white'/%3e%3cpath%20d='M25.632%209.27344H24.0766C24.0482%209.0722%2023.9902%208.89346%2023.9026%208.73721C23.815%208.5786%2023.7026%208.44365%2023.5653%208.33238C23.4279%208.22111%2023.2693%208.13589%2023.0894%208.0767C22.9118%208.01752%2022.7189%207.98792%2022.5106%207.98792C22.1342%207.98792%2021.8063%208.08144%2021.5269%208.26846C21.2476%208.45312%2021.0309%208.72301%2020.8771%209.07812C20.7232%209.43087%2020.6462%209.85937%2020.6462%2010.3636C20.6462%2010.8821%2020.7232%2011.3177%2020.8771%2011.6705C21.0333%2012.0232%2021.2511%2012.2895%2021.5305%2012.4695C21.8098%2012.6494%2022.133%2012.7393%2022.4999%2012.7393C22.7059%2012.7393%2022.8965%2012.7121%2023.0717%2012.6577C23.2492%2012.6032%2023.4066%2012.5239%2023.544%2012.4197C23.6813%2012.3132%2023.7949%2012.1842%2023.8849%2012.0327C23.9772%2011.8812%2024.0411%2011.7083%2024.0766%2011.5142L25.632%2011.5213C25.5918%2011.8551%2025.4912%2012.1771%2025.3302%2012.4872C25.1716%2012.795%2024.9573%2013.0708%2024.6874%2013.3146C24.4199%2013.5561%2024.1003%2013.7479%2023.7286%2013.8899C23.3593%2014.0296%2022.9414%2014.0994%2022.4751%2014.0994C21.8264%2014.0994%2021.2464%2013.9526%2020.735%2013.6591C20.226%2013.3655%2019.8235%2012.9406%2019.5276%2012.3842C19.2341%2011.8279%2019.0873%2011.1544%2019.0873%2010.3636C19.0873%209.57055%2019.2364%208.89583%2019.5347%208.33949C19.833%207.78314%2020.2378%207.35937%2020.7492%207.06818C21.2606%206.77462%2021.8359%206.62784%2022.4751%206.62784C22.8965%206.62784%2023.2871%206.68702%2023.6469%206.8054C24.0092%206.92377%2024.3299%207.09659%2024.6093%207.32386C24.8887%207.54877%2025.1159%207.82457%2025.2911%208.15128C25.4687%208.47798%2025.5823%208.85203%2025.632%209.27344Z'%20fill='white'/%3e%3cpath%20d='M9.9977%2026V24.892L12.5865%2022.495C12.8066%2022.282%2012.9913%2022.0902%2013.1405%2021.9197C13.292%2021.7493%2013.4068%2021.5824%2013.4849%2021.419C13.563%2021.2533%2013.6021%2021.0746%2013.6021%2020.8828C13.6021%2020.6697%2013.5536%2020.4863%2013.4565%2020.3324C13.3594%2020.1761%2013.2269%2020.0566%2013.0588%2019.9737C12.8907%2019.8885%2012.7001%2019.8459%2012.487%2019.8459C12.2645%2019.8459%2012.0704%2019.8909%2011.9047%2019.9808C11.7389%2020.0708%2011.6111%2020.1998%2011.5211%2020.3679C11.4312%2020.536%2011.3862%2020.736%2011.3862%2020.968H9.92668C9.92668%2020.4922%2010.0344%2020.0791%2010.2498%2019.7287C10.4653%2019.3783%2010.7671%2019.1072%2011.1554%2018.9155C11.5436%2018.7237%2011.9911%2018.6278%2012.4977%2018.6278C13.0185%2018.6278%2013.4719%2018.7202%2013.8578%2018.9048C14.246%2019.0871%2014.5479%2019.3404%2014.7633%2019.6648C14.9788%2019.9891%2015.0865%2020.3608%2015.0865%2020.7798C15.0865%2021.0544%2015.032%2021.3255%2014.9231%2021.593C14.8166%2021.8606%2014.626%2022.1577%2014.3514%2022.4844C14.0768%2022.8087%2013.6897%2023.1982%2013.1902%2023.6527L12.1284%2024.6932V24.7429H15.1824V26H9.9977Z'%20fill='white'/%3e%3cpath%20d='M19.1481%2026.1598C18.5373%2026.1574%2018.0117%2026.0071%2017.5714%2025.7088C17.1334%2025.4105%2016.7961%2024.9785%2016.5593%2024.4126C16.3249%2023.8468%2016.2089%2023.1662%2016.2113%2022.3707C16.2113%2021.5777%2016.3285%2020.9017%2016.5629%2020.343C16.7996%2019.7843%2017.137%2019.3594%2017.5749%2019.0682C18.0153%2018.7746%2018.5397%2018.6278%2019.1481%2018.6278C19.7565%2018.6278%2020.2797%2018.7746%2020.7177%2019.0682C21.158%2019.3617%2021.4966%2019.7879%2021.7333%2020.3466C21.9701%2020.9029%2022.0872%2021.5777%2022.0849%2022.3707C22.0849%2023.1686%2021.9665%2023.8504%2021.7298%2024.4162C21.4954%2024.982%2021.1592%2025.4141%2020.7212%2025.7124C20.2833%2026.0107%2019.7589%2026.1598%2019.1481%2026.1598ZM19.1481%2024.8849C19.5648%2024.8849%2019.8974%2024.6754%2020.146%2024.2564C20.3945%2023.8374%2020.5176%2023.2088%2020.5153%2022.3707C20.5153%2021.8191%2020.4585%2021.3598%2020.3448%2020.9929C20.2336%2020.6259%2020.0749%2020.3501%2019.869%2020.1655C19.6654%2019.9808%2019.4251%2019.8885%2019.1481%2019.8885C18.7338%2019.8885%2018.4024%2020.0956%2018.1538%2020.5099C17.9052%2020.9242%2017.7797%2021.5445%2017.7774%2022.3707C17.7774%2022.9294%2017.833%2023.3958%2017.9443%2023.7699C18.0579%2024.1416%2018.2177%2024.4209%2018.4237%2024.608C18.6296%2024.7926%2018.8711%2024.8849%2019.1481%2024.8849Z'%20fill='white'/%3e%3c/svg%3e", br = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20clip-path='url(%23clip0)'%3e%3cpath%20fill-rule='evenodd'%20d='M10.4995%202.43824L15.5942%2011.1476C16.1244%2012.0438%2016.1358%2013.1548%2015.6242%2014.0618C15.1119%2014.9698%2014.1545%2015.5337%2013.1002%2015.544L2.89104%2015.5439C1.84761%2015.5354%200.888332%2014.9698%200.376015%2014.061C-0.135877%2013.1529%20-0.123921%2012.0394%200.404559%2011.1508L5.50114%202.43828C6.01898%201.54687%206.97263%200.998795%208.00371%201C9.03469%201.00121%209.988%201.55155%2010.4995%202.43824ZM8.73038%205.36255H7.27539V10.4534H8.73038V5.36255ZM8.72819%2011.9077C8.72819%2012.3093%208.40248%2012.6349%208.00069%2012.6349C7.5989%2012.6349%207.27319%2012.3093%207.27319%2011.9077C7.27319%2011.506%207.5989%2011.1804%208.00069%2011.1804C8.40248%2011.1804%208.72819%2011.506%208.72819%2011.9077Z'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0'%3e%3crect%20width='16'%20height='16'%20fill='white'%20transform='translate(16%2016)%20rotate(-180)'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", j4 = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20clip-path='url(%23clip0)'%3e%3cpath%20d='M8%200C3.58182%200%200%203.58182%200%208C0%2012.0109%202.95455%2015.3225%206.80436%2015.9011V10.1204H4.82509V8.01746H6.80436V6.61818C6.80436%204.30146%207.93309%203.28436%209.85855%203.28436C10.7807%203.28436%2011.2684%203.35273%2011.4993%203.384V5.21964H10.1858C9.36836%205.21964%209.08291%205.99455%209.08291%206.868V8.01746H11.4785L11.1535%2010.1204H9.08291V15.9182C12.9876%2015.3884%2016%2012.0498%2016%208C16%203.58182%2012.4182%200%208%200Z'%20/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0'%3e%3crect%20width='16'%20height='16'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", TE = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20clip-path='url(%23clip0_808_32960)'%3e%3cpath%20d='M8.4%200V4.8C8.4%205.68366%209.11634%206.4%2010%206.4H14.8V14.4C14.8%2015.2837%2014.0837%2016%2013.2%2016H3.6C2.71634%2016%202%2015.2837%202%2014.4V1.6C2%200.716345%202.71634%200%203.6%200H8.4Z'%20fill='%230021A5'/%3e%3cpath%20d='M9.6%200.4V4.8C9.6%205.02091%209.77909%205.2%2010%205.2H14.4L9.6%200.4Z'%20fill='%230021A5'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0_808_32960'%3e%3crect%20width='16'%20height='16'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", K4 = "data:image/svg+xml,%3csvg%20width='32'%20height='32'%20viewBox='0%200%2032%2032'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3crect%20width='32'%20height='32'%20rx='2'%20fill='%23D2D3D9'/%3e%3cpath%20d='M15.8571%206V12C15.8571%2013.1046%2016.7366%2014%2017.8214%2014H23.7143V24C23.7143%2025.1046%2022.8348%2026%2021.75%2026H9.96429C8.87944%2026%208%2025.1046%208%2024V8C8%206.89543%208.87944%206%209.96429%206H15.8571Z'%20fill='white'/%3e%3cpath%20d='M17.3304%206.5V12C17.3304%2012.2761%2017.5502%2012.5%2017.8214%2012.5H23.2232L17.3304%206.5Z'%20fill='white'/%3e%3c/svg%3e", q4 = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20clip-path='url(%23clip0)'%3e%3cpath%20d='M8%200C3.58267%200%200%203.67255%200%208.20224C0%2011.8263%202.292%2014.9007%205.47133%2015.9855C5.87067%2016.0614%206%2015.8071%206%2015.5911V14.0641C3.77467%2014.5603%203.31133%2013.0962%203.31133%2013.0962C2.94733%2012.1482%202.42267%2011.896%202.42267%2011.896C1.69667%2011.3868%202.478%2011.3977%202.478%2011.3977C3.28133%2011.4551%203.704%2012.2432%203.704%2012.2432C4.41733%2013.4968%205.57533%2013.1345%206.032%2012.9247C6.10333%2012.395%206.31067%2012.0327%206.54%2011.8283C4.76333%2011.6198%202.89533%2010.9165%202.89533%207.77436C2.89533%206.87826%203.208%206.1469%203.71933%205.57274C3.63667%205.36563%203.36267%204.53106%203.79733%203.40188C3.79733%203.40188%204.46933%203.18179%205.998%204.24261C6.636%204.06079%207.32%203.96989%208%203.96647C8.68%203.96989%209.36467%204.06079%2010.004%204.24261C11.5313%203.18179%2012.202%203.40188%2012.202%203.40188C12.6373%204.53174%2012.3633%205.36632%2012.2807%205.57274C12.794%206.1469%2013.104%206.87895%2013.104%207.77436C13.104%2010.9247%2011.2327%2011.6185%209.45133%2011.8215C9.738%2012.0758%2010%2012.5747%2010%2013.3403V15.5911C10%2015.8091%2010.128%2016.0655%2010.534%2015.9848C13.7107%2014.8987%2016%2011.8249%2016%208.20224C16%203.67255%2012.418%200%208%200Z'%20/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0'%3e%3crect%20width='16'%20height='16'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", HE = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20clip-path='url(%23clip0_6539_810)'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M8%20-7.62939e-05C12.4183%20-7.62939e-05%2016%203.58165%2016%207.99992C16%2012.4182%2012.4183%2015.9999%208%2015.9999C3.58172%2015.9999%200%2012.4182%200%207.99992C0%203.58165%203.58172%20-7.62939e-05%208%20-7.62939e-05ZM14.488%208.87015C13.717%209.27118%2012.7015%209.60652%2011.5485%209.83773C11.3846%2011.5118%2010.997%2012.9896%2010.4331%2014.0781C12.5851%2013.2159%2014.1726%2011.2439%2014.488%208.87015ZM10.1718%208.5851C10.1783%208.39244%2010.1817%208.19724%2010.1817%207.99984C10.1817%204.35183%209.02275%201.45438%207.99991%201.45438C6.97708%201.45438%205.81809%204.35183%205.81809%207.99984C5.81809%208.2086%205.82189%208.4149%205.82924%208.61834C6.51149%208.68967%207.24049%208.72728%207.99994%208.72728C8.7476%208.72728%209.48118%208.67454%2010.1718%208.5851ZM11.6336%208.33026C11.6354%208.22067%2011.6364%208.11054%2011.6364%207.99992C11.6364%205.57979%2011.1959%203.39426%2010.433%201.92153C12.5975%202.78877%2014.1911%204.77869%2014.4934%207.17101C14.1512%207.55514%2013.0717%208.01144%2011.6336%208.33026ZM5.94823%2010.0926C6.60067%2010.1514%207.28785%2010.1818%207.99994%2010.1818C8.70052%2010.1818%209.39078%2010.1421%2010.0546%2010.0685C9.72657%2012.6848%208.81953%2014.5453%207.99991%2014.5453C7.18282%2014.5453%206.27883%2012.6962%205.94823%2010.0926ZM4.36768%208.40017C3.95023%208.3169%203.56117%208.21884%203.20594%208.10728C2.30375%207.82397%201.71418%207.47672%201.50219%207.20534C1.79352%204.79765%203.39205%202.79278%205.56703%201.92144C4.80408%203.39417%204.36364%205.57973%204.36364%207.99992C4.36364%208.13409%204.36499%208.26753%204.36768%208.40017ZM4.45756%209.8988C4.62486%2011.5478%205.00994%2013.0029%205.56691%2014.0782C3.45219%2013.2309%201.88244%2011.3121%201.52937%208.9933C2.28827%209.38858%203.28968%209.6958%204.45756%209.8988Z'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0_6539_810'%3e%3crect%20width='16'%20height='16'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", Y4 = "data:image/svg+xml,%3csvg%20width='19'%20height='18'%20viewBox='0%200%2019%2018'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M5.90629%204.15942L6.3825%202.21968C6.59237%201.3617%207.45803%200.836303%208.31601%201.04617C9.10249%201.23855%209.60951%201.98198%209.5269%202.76541L9.48952%202.97968L9.19874%204.15942H12.3291L12.7701%202.24253C12.9509%201.45331%2013.6868%200.935429%2014.4714%201.00653L14.6862%201.04076C15.4754%201.22157%2015.9933%201.95748%2015.9222%202.74204L15.888%202.95683L15.6109%204.15942L16.4128%204.15972C17.2224%204.15972%2017.8916%204.76139%2017.9975%205.54202L18.0121%205.75903C18.0121%206.5687%2017.4104%207.23784%2016.6298%207.34374L16.4128%207.35834L14.8774%207.35804L14.1033%2010.74L15.3757%2010.742C16.1853%2010.742%2016.8545%2011.3437%2016.9604%2012.1243L16.975%2012.3414C16.975%2013.151%2016.3733%2013.8202%2015.5927%2013.9261L15.3757%2013.9407L13.3697%2013.9387L12.9553%2015.7575C12.7745%2016.5467%2012.0386%2017.0646%2011.2541%2016.9935L11.0393%2016.9592C10.25%2016.7784%209.73216%2016.0425%209.80326%2015.258L9.83749%2015.0432L10.088%2013.9387H6.80617L6.35836%2015.7803C6.16598%2016.5668%205.42256%2017.0738%204.63912%2016.9912L4.42485%2016.9538C3.63837%2016.7614%203.13135%2016.018%203.21396%2015.2346L3.25135%2015.0203L3.51372%2013.9387L2.59919%2013.9407C1.78952%2013.9407%201.12038%2013.339%201.01448%2012.5584L0.999878%2012.3414C0.999878%2011.5317%201.60155%2010.8625%202.38217%2010.7566L2.59919%2010.742L4.29632%2010.74L5.1237%207.35804L3.62463%207.35834C2.81496%207.35834%202.14582%206.75667%202.03992%205.97605L2.02532%205.75903C2.02532%204.94936%202.62699%204.28022%203.40762%204.17432L3.62463%204.15972L5.90629%204.15942ZM11.5957%207.35805H8.41626L7.58888%2010.7401H10.8216L11.5957%207.35805Z'%20fill='white'/%3e%3cpath%20d='M6.3825%202.21968L6.86808%202.33889L6.86818%202.33848L6.3825%202.21968ZM5.90629%204.15942L5.90636%204.65942L6.2984%204.65937L6.39187%204.27863L5.90629%204.15942ZM8.31601%201.04617L8.43481%200.560492L8.43481%200.560492L8.31601%201.04617ZM9.5269%202.76541L10.0195%202.85135L10.0224%202.83468L10.0241%202.81785L9.5269%202.76541ZM9.48952%202.97968L9.97499%203.09934L9.97911%203.0826L9.98208%203.06562L9.48952%202.97968ZM9.19874%204.15942L8.71327%204.03977L8.56054%204.65942H9.19874V4.15942ZM12.3291%204.15942V4.65942H12.7271L12.8164%204.27153L12.3291%204.15942ZM12.7701%202.24253L13.2574%202.35463L13.2575%202.35419L12.7701%202.24253ZM14.4714%201.00653L14.5501%200.512759L14.5334%200.510095L14.5165%200.508568L14.4714%201.00653ZM14.6862%201.04076L14.7979%200.553386L14.7815%200.549634L14.7649%200.54699L14.6862%201.04076ZM15.9222%202.74204L16.416%202.82073L16.4186%202.80401L16.4202%202.78716L15.9222%202.74204ZM15.888%202.95683L16.3752%203.06909L16.3791%203.05242L16.3817%203.03552L15.888%202.95683ZM15.6109%204.15942L15.1237%204.04717L14.9827%204.65919L15.6107%204.65942L15.6109%204.15942ZM16.4128%204.15972L16.4126%204.65972H16.4128V4.15972ZM17.9975%205.54202L18.4964%205.50846L18.4952%205.49157L18.4929%205.4748L17.9975%205.54202ZM18.0121%205.75903H18.5121V5.74223L18.511%205.72548L18.0121%205.75903ZM16.6298%207.34374L16.6634%207.84261L16.6802%207.84148L16.697%207.8392L16.6298%207.34374ZM16.4128%207.35834L16.4127%207.85834L16.4295%207.85834L16.4463%207.85721L16.4128%207.35834ZM14.8774%207.35804L14.8775%206.85804L14.4789%206.85797L14.39%207.24649L14.8774%207.35804ZM14.1033%2010.74L13.6159%2010.6285L13.4761%2011.2391L14.1025%2011.24L14.1033%2010.74ZM15.3757%2010.742L15.3749%2011.242H15.3757V10.742ZM16.9604%2012.1243L17.4592%2012.0908L17.4581%2012.0739L17.4558%2012.0571L16.9604%2012.1243ZM16.975%2012.3414H17.475V12.3246L17.4738%2012.3078L16.975%2012.3414ZM15.5927%2013.9261L15.6262%2014.4249L15.6431%2014.4238L15.6599%2014.4215L15.5927%2013.9261ZM15.3757%2013.9407L15.3752%2014.4407L15.3922%2014.4407L15.4092%2014.4395L15.3757%2013.9407ZM13.3697%2013.9387L13.3702%2013.4387L12.9709%2013.4383L12.8822%2013.8276L13.3697%2013.9387ZM12.9553%2015.7575L13.4427%2015.8691L13.4428%2015.8685L12.9553%2015.7575ZM11.2541%2016.9935L11.1754%2017.4872L11.1921%2017.4899L11.2089%2017.4914L11.2541%2016.9935ZM11.0393%2016.9592L10.9276%2017.4466L10.944%2017.4504L10.9606%2017.453L11.0393%2016.9592ZM9.80326%2015.258L9.30949%2015.1793L9.30682%2015.196L9.3053%2015.2128L9.80326%2015.258ZM9.83749%2015.0432L9.34987%2014.9326L9.34628%2014.9484L9.34372%2014.9645L9.83749%2015.0432ZM10.088%2013.9387L10.5756%2014.0492L10.714%2013.4387H10.088V13.9387ZM6.80617%2013.9387V13.4387H6.41318L6.32033%2013.8205L6.80617%2013.9387ZM6.35836%2015.7803L6.84404%2015.8991L6.84421%2015.8985L6.35836%2015.7803ZM4.63912%2016.9912L4.55319%2017.4838L4.56986%2017.4867L4.58669%2017.4885L4.63912%2016.9912ZM4.42485%2016.9538L4.30605%2017.4395L4.32237%2017.4435L4.33892%2017.4464L4.42485%2016.9538ZM3.21396%2015.2346L2.7214%2015.1487L2.71849%2015.1653L2.71672%2015.1822L3.21396%2015.2346ZM3.25135%2015.0203L2.76544%2014.9025L2.76159%2014.9183L2.75879%2014.9344L3.25135%2015.0203ZM3.51372%2013.9387L3.99963%2014.0565L4.14985%2013.4373L3.51263%2013.4387L3.51372%2013.9387ZM2.59919%2013.9407L2.59919%2014.4407L2.60028%2014.4407L2.59919%2013.9407ZM1.01448%2012.5584L0.515605%2012.5919L0.516741%2012.6088L0.519016%2012.6256L1.01448%2012.5584ZM0.999878%2012.3414H0.499878V12.3582L0.501006%2012.3749L0.999878%2012.3414ZM2.38217%2010.7566L2.34862%2010.2578L2.33173%2010.2589L2.31496%2010.2612L2.38217%2010.7566ZM2.59919%2010.742L2.5986%2010.242L2.5821%2010.2421L2.56563%2010.2432L2.59919%2010.742ZM4.29632%2010.74L4.29691%2011.24L4.68886%2011.2396L4.782%2010.8589L4.29632%2010.74ZM5.1237%207.35804L5.60937%207.47686L5.76079%206.85792L5.1236%206.85804L5.1237%207.35804ZM3.62463%207.35834L3.62463%207.85834L3.62473%207.85834L3.62463%207.35834ZM2.03992%205.97605L1.54105%206.00961L1.54219%206.0265L1.54446%206.04327L2.03992%205.97605ZM2.02532%205.75903H1.52532V5.77583L1.52645%205.79259L2.02532%205.75903ZM3.40762%204.17432L3.37405%203.67545L3.35717%203.67659L3.3404%203.67886L3.40762%204.17432ZM3.62463%204.15972L3.62457%203.65972L3.6078%203.65972L3.59107%203.66085L3.62463%204.15972ZM8.41626%207.35805V6.85805H8.02384L7.93058%207.23923L8.41626%207.35805ZM11.5957%207.35805L12.0831%207.4696L12.2231%206.85805H11.5957V7.35805ZM7.58888%2010.7401L7.10321%2010.6212L6.95182%2011.2401H7.58888V10.7401ZM10.8216%2010.7401V11.2401H11.2201L11.309%2010.8516L10.8216%2010.7401ZM5.89692%202.10047L5.42071%204.04021L6.39187%204.27863L6.86808%202.33889L5.89692%202.10047ZM8.43481%200.560492C7.3086%200.28501%206.1723%200.974664%205.89682%202.10088L6.86818%202.33848C7.01244%201.74874%207.60746%201.3876%208.19721%201.53185L8.43481%200.560492ZM10.0241%202.81785C10.1326%201.789%209.46757%200.813115%208.43481%200.560492L8.19721%201.53185C8.73741%201.66399%209.08639%202.17497%209.02966%202.71298L10.0241%202.81785ZM9.98208%203.06562L10.0195%202.85135L9.03434%202.67948L8.99696%202.89375L9.98208%203.06562ZM9.68421%204.27908L9.97499%203.09934L9.00405%202.86003L8.71327%204.03977L9.68421%204.27908ZM12.3291%203.65942H9.19874V4.65942H12.3291V3.65942ZM12.2829%202.13043L11.8418%204.04732L12.8164%204.27153L13.2574%202.35463L12.2829%202.13043ZM14.5165%200.508568C13.4862%200.415197%2012.5202%201.09452%2012.2828%202.13087L13.2575%202.35419C13.3817%201.8121%2013.8875%201.45566%2014.4263%201.50449L14.5165%200.508568ZM14.7649%200.54699L14.5501%200.512759L14.3927%201.5003L14.6075%201.53453L14.7649%200.54699ZM16.4202%202.78716C16.5135%201.75683%2015.8342%200.790818%2014.7979%200.553386L14.5745%201.52813C15.1166%201.65232%2015.4731%202.15812%2015.4242%202.69691L16.4202%202.78716ZM16.3817%203.03552L16.416%202.82073L15.4284%202.66335L15.3942%202.87814L16.3817%203.03552ZM16.0981%204.27168L16.3752%203.06909L15.4007%202.84458L15.1237%204.04717L16.0981%204.27168ZM16.413%203.65972L15.6111%203.65942L15.6107%204.65942L16.4126%204.65972L16.413%203.65972ZM18.4929%205.4748C18.3539%204.44963%2017.476%203.65972%2016.4128%203.65972V4.65972C16.9689%204.65972%2017.4293%205.07314%2017.502%205.60923L18.4929%205.4748ZM18.511%205.72548L18.4964%205.50846L17.4986%205.57557L17.5132%205.79259L18.511%205.72548ZM16.697%207.8392C17.7222%207.70013%2018.5121%206.82224%2018.5121%205.75903H17.5121C17.5121%206.31516%2017.0987%206.77555%2016.5626%206.84828L16.697%207.8392ZM16.4463%207.85721L16.6634%207.84261L16.5962%206.84487L16.3792%206.85947L16.4463%207.85721ZM14.8773%207.85804L16.4127%207.85834L16.4129%206.85834L14.8775%206.85804L14.8773%207.85804ZM14.5907%2010.8516L15.3648%207.4696L14.39%207.24649L13.6159%2010.6285L14.5907%2010.8516ZM15.3764%2010.242L14.1041%2010.2401L14.1025%2011.24L15.3749%2011.242L15.3764%2010.242ZM17.4558%2012.0571C17.3167%2011.032%2016.4389%2010.242%2015.3757%2010.242V11.242C15.9318%2011.242%2016.3922%2011.6555%2016.4649%2012.1916L17.4558%2012.0571ZM17.4738%2012.3078L17.4592%2012.0908L16.4615%2012.1579L16.4761%2012.3749L17.4738%2012.3078ZM15.6599%2014.4215C16.685%2014.2825%2017.475%2013.4046%2017.475%2012.3414H16.475C16.475%2012.8975%2016.0615%2013.3579%2015.5255%2013.4306L15.6599%2014.4215ZM15.4092%2014.4395L15.6262%2014.4249L15.5591%2013.4272L15.3421%2013.4418L15.4092%2014.4395ZM13.3692%2014.4387L15.3752%2014.4407L15.3761%2013.4407L13.3702%2013.4387L13.3692%2014.4387ZM13.4428%2015.8685L13.8572%2014.0497L12.8822%2013.8276L12.4678%2015.6464L13.4428%2015.8685ZM11.2089%2017.4914C12.2393%2017.5848%2013.2053%2016.9055%2013.4427%2015.8691L12.468%2015.6458C12.3438%2016.1879%2011.838%2016.5443%2011.2992%2016.4955L11.2089%2017.4914ZM10.9606%2017.453L11.1754%2017.4872L11.3328%2016.4997L11.118%2016.4655L10.9606%2017.453ZM9.3053%2015.2128C9.21192%2016.2432%209.89124%2017.2092%2010.9276%2017.4466L11.1509%2016.4719C10.6088%2016.3477%2010.2524%2015.8419%2010.3012%2015.3031L9.3053%2015.2128ZM9.34372%2014.9645L9.30949%2015.1793L10.297%2015.3367L10.3313%2015.1219L9.34372%2014.9645ZM9.60033%2013.8281L9.34987%2014.9326L10.3251%2015.1537L10.5756%2014.0492L9.60033%2013.8281ZM6.80617%2014.4387H10.088V13.4387H6.80617V14.4387ZM6.84421%2015.8985L7.29201%2014.0568L6.32033%2013.8205L5.87252%2015.6622L6.84421%2015.8985ZM4.58669%2017.4885C5.61554%2017.5969%206.59142%2016.9319%206.84404%2015.8991L5.87268%2015.6615C5.74054%2016.2017%205.22957%2016.5507%204.69156%2016.494L4.58669%2017.4885ZM4.33892%2017.4464L4.55319%2017.4838L4.72506%2016.4986L4.51079%2016.4613L4.33892%2017.4464ZM2.71672%2015.1822C2.60823%2016.211%203.27329%2017.1869%204.30605%2017.4395L4.54365%2016.4681C4.00345%2016.336%203.65447%2015.825%203.71121%2015.287L2.71672%2015.1822ZM2.75879%2014.9344L2.7214%2015.1487L3.70652%2015.3205L3.74391%2015.1063L2.75879%2014.9344ZM3.02782%2013.8208L2.76544%2014.9025L3.73725%2015.1382L3.99963%2014.0565L3.02782%2013.8208ZM2.60028%2014.4407L3.51482%2014.4387L3.51263%2013.4387L2.5981%2013.4407L2.60028%2014.4407ZM0.519016%2012.6256C0.658092%2013.6507%201.53598%2014.4407%202.59919%2014.4407V13.4407C2.04306%2013.4407%201.58267%2013.0272%201.50994%2012.4912L0.519016%2012.6256ZM0.501006%2012.3749L0.515605%2012.5919L1.51335%2012.5248L1.49875%2012.3078L0.501006%2012.3749ZM2.31496%2010.2612C1.28979%2010.4003%200.499878%2011.2781%200.499878%2012.3414H1.49988C1.49988%2011.7852%201.9133%2011.3248%202.44939%2011.2521L2.31496%2010.2612ZM2.56563%2010.2432L2.34862%2010.2578L2.41573%2011.2555L2.63274%2011.2409L2.56563%2010.2432ZM4.29573%2010.24L2.5986%2010.242L2.59978%2011.242L4.29691%2011.24L4.29573%2010.24ZM4.63802%207.23923L3.81064%2010.6212L4.782%2010.8589L5.60937%207.47686L4.63802%207.23923ZM3.62473%207.85834L5.1238%207.85804L5.1236%206.85804L3.62453%206.85834L3.62473%207.85834ZM1.54446%206.04327C1.68354%207.06843%202.56143%207.85834%203.62463%207.85834V6.85834C3.0685%206.85834%202.60811%206.44492%202.53538%205.90884L1.54446%206.04327ZM1.52645%205.79259L1.54105%206.00961L2.53879%205.94249L2.52419%205.72547L1.52645%205.79259ZM3.3404%203.67886C2.31524%203.81794%201.52532%204.69582%201.52532%205.75903H2.52532C2.52532%205.2029%202.93874%204.74251%203.47483%204.66978L3.3404%203.67886ZM3.59107%203.66085L3.37405%203.67545L3.44118%204.67319L3.6582%204.65859L3.59107%203.66085ZM5.90623%203.65942L3.62457%203.65972L3.6247%204.65972L5.90636%204.65942L5.90623%203.65942ZM8.41626%207.85805H11.5957V6.85805H8.41626V7.85805ZM8.07456%2010.8589L8.90194%207.47687L7.93058%207.23923L7.10321%2010.6212L8.07456%2010.8589ZM10.8216%2010.2401H7.58888V11.2401H10.8216V10.2401ZM11.1083%207.2465L10.3342%2010.6285L11.309%2010.8516L12.0831%207.4696L11.1083%207.2465Z'%20fill='%23DFE1E4'/%3e%3c/svg%3e", DE = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M4.5%202.75C4.5%203.7165%203.7165%204.5%202.75%204.5C1.7835%204.5%201%203.7165%201%202.75C1%201.7835%201.7835%201%202.75%201C3.7165%201%204.5%201.7835%204.5%202.75ZM4.5%208C4.5%208.9665%203.7165%209.75%202.75%209.75C1.7835%209.75%201%208.9665%201%208C1%207.0335%201.7835%206.25%202.75%206.25C3.7165%206.25%204.5%207.0335%204.5%208ZM2.75%2015C3.7165%2015%204.5%2014.2165%204.5%2013.25C4.5%2012.2835%203.7165%2011.5%202.75%2011.5C1.7835%2011.5%201%2012.2835%201%2013.25C1%2014.2165%201.7835%2015%202.75%2015ZM9.75%202.75C9.75%203.7165%208.9665%204.5%208%204.5C7.0335%204.5%206.25%203.7165%206.25%202.75C6.25%201.7835%207.0335%201%208%201C8.9665%201%209.75%201.7835%209.75%202.75ZM8%209.75C8.9665%209.75%209.75%208.9665%209.75%208C9.75%207.0335%208.9665%206.25%208%206.25C7.0335%206.25%206.25%207.0335%206.25%208C6.25%208.9665%207.0335%209.75%208%209.75ZM9.75%2013.25C9.75%2014.2165%208.9665%2015%208%2015C7.0335%2015%206.25%2014.2165%206.25%2013.25C6.25%2012.2835%207.0335%2011.5%208%2011.5C8.9665%2011.5%209.75%2012.2835%209.75%2013.25ZM13.25%204.5C14.2165%204.5%2015%203.7165%2015%202.75C15%201.7835%2014.2165%201%2013.25%201C12.2835%201%2011.5%201.7835%2011.5%202.75C11.5%203.7165%2012.2835%204.5%2013.25%204.5ZM15%208C15%208.9665%2014.2165%209.75%2013.25%209.75C12.2835%209.75%2011.5%208.9665%2011.5%208C11.5%207.0335%2012.2835%206.25%2013.25%206.25C14.2165%206.25%2015%207.0335%2015%208ZM13.25%2015C14.2165%2015%2015%2014.2165%2015%2013.25C15%2012.2835%2014.2165%2011.5%2013.25%2011.5C12.2835%2011.5%2011.5%2012.2835%2011.5%2013.25C11.5%2014.2165%2012.2835%2015%2013.25%2015Z'%20fill='%23BABBBF'/%3e%3c/svg%3e", AE = "data:image/svg+xml,%3csvg%20width='14'%20height='13'%20viewBox='0%200%2014%2013'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M7.54319%201.85467L6.99604%202.40301L6.44721%201.85417C5.04783%200.454793%202.77899%200.454793%201.37961%201.85417C-0.019767%203.25355%20-0.0197674%205.52239%201.37961%206.92177L6.64319%2012.1853C6.83845%2012.3806%207.15503%2012.3806%207.3503%2012.1853L12.6179%206.9208C14.0142%205.51678%2014.0166%203.2543%2012.617%201.85467C11.215%200.452742%208.94512%200.452744%207.54319%201.85467Z'%20fill='%230021A5'/%3e%3c/svg%3e", X4 = "data:image/svg+xml,%3csvg%20width='17'%20height='16'%20viewBox='0%200%2017%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20clip-path='url(%23clip0_1979_107)'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M0.5%208C0.5%2012.4183%204.08172%2016%208.5%2016C12.9183%2016%2016.5%2012.4183%2016.5%208C16.5%203.58172%2012.9183%200%208.5%200C4.08172%200%200.5%203.58172%200.5%208ZM8.49705%203.91047C8.89884%203.91047%209.22455%204.23608%209.22455%204.63773C9.22455%205.03939%208.89884%205.36499%208.49705%205.36499C8.09527%205.36499%207.76956%205.03939%207.76956%204.63773C7.76956%204.23608%208.09527%203.91047%208.49705%203.91047ZM7.77175%2012H9.22675L9.22675%206.90919H7.77175L7.77175%2012Z'%20fill='%237490FF'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0_1979_107'%3e%3crect%20width='16'%20height='16'%20fill='white'%20transform='translate(0.5)'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", Q4 = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='ic-info-important'%20clip-path='url(%23clip0_2276_37408)'%3e%3cpath%20id='Exclude'%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M0%208C0%2012.4183%203.58172%2016%208%2016C12.4183%2016%2016%2012.4183%2016%208C16%203.58172%2012.4183%200%208%200C3.58172%200%200%203.58172%200%208ZM8.72455%203.91047L7.26956%203.91047V9.00128H8.72455L8.72455%203.91047ZM7.99925%2012C7.59746%2012%207.27175%2011.6744%207.27175%2011.2727C7.27175%2010.8711%207.59746%2010.5455%207.99925%2010.5455C8.40103%2010.5455%208.72675%2010.8711%208.72675%2011.2727C8.72675%2011.6744%208.40103%2012%207.99925%2012Z'%20fill='%2384868C'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0_2276_37408'%3e%3crect%20width='16'%20height='16'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", J4 = "data:image/svg+xml,%3csvg%20width='17'%20height='16'%20viewBox='0%200%2017%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M2.9%208C2.9%204.90721%205.40721%202.4%208.5%202.4C11.5928%202.4%2014.1%204.9072%2014.1%208C14.1%2011.0928%2011.5928%2013.6%208.5%2013.6C5.40721%2013.6%202.9%2011.0928%202.9%208ZM1.5%208C1.5%204.13401%204.63401%201%208.5%201C12.366%201%2015.5%204.13401%2015.5%208C15.5%2011.866%2012.366%2015%208.5%2015C4.63401%2015%201.5%2011.866%201.5%208ZM9.22437%2012.0896L7.76937%2012.0896L7.76937%206.99879H9.22437L9.22437%2012.0896ZM8.49906%204.00007C8.09728%204.00007%207.77157%204.32568%207.77157%204.72733C7.77157%205.12899%208.09728%205.45459%208.49906%205.45459C8.90085%205.45459%209.22656%205.12899%209.22656%204.72733C9.22656%204.32568%208.90085%204.00007%208.49906%204.00007Z'/%3e%3c/svg%3e", NE = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20clip-path='url(%23clip0_5849_32677)'%3e%3cpath%20d='M15.3137%2015.3137C14.9232%2015.7042%2014.29%2015.7042%2013.8995%2015.3137L13.1924%2014.6066L12.4853%2015.3137C12.0948%2015.7042%2011.4616%2015.7042%2011.0711%2015.3137C10.7084%2014.9511%2010.6825%2014.3792%2010.9934%2013.9867L11.0711%2013.8995L11.7782%2013.1924L11.0711%2012.4853L9.65685%2013.8995C9.26633%2014.29%208.63316%2014.29%208.24264%2013.8995C7.88001%2013.5369%207.85411%2012.965%208.16493%2012.5725L8.24264%2012.4853L9.65685%2011.0711L6.12132%207.53553C6.09145%207.50566%206.06387%207.47438%206.03857%207.44188C4.50396%208.35294%202.49136%208.14821%201.17157%206.82843C-0.390524%205.26633%20-0.390524%202.73367%201.17157%201.17157C2.73367%20-0.390524%205.26633%20-0.390524%206.82843%201.17157C8.14821%202.49136%208.35294%204.50396%207.4426%206.03868L7.48978%206.07824L15.3137%2013.8995C15.7042%2014.29%2015.7042%2014.9232%2015.3137%2015.3137ZM5.41421%205.41421C6.19526%204.63316%206.19526%203.36684%205.41421%202.58579C4.63316%201.80474%203.36684%201.80474%202.58579%202.58579C1.80474%203.36684%201.80474%204.63316%202.58579%205.41421C3.36684%206.19526%204.63316%206.19526%205.41421%205.41421Z'%20fill='%230021A5'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0_5849_32677'%3e%3crect%20width='16'%20height='16'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", e5 = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M7.80176%200.000738715C7.72498%200.00571141%207.64954%200.0357854%207.58916%200.089923C7.54734%200.127767%207.0296%200.601432%206.52617%201.36485C6.42266%201.17268%206.22%201.03784%205.9875%201.03784H4.4125C4.07823%201.03784%203.8%201.31283%203.8%201.64322V3.19989C3.8%203.53027%204.07823%203.80526%204.4125%203.80526H5.5835C5.56337%203.97507%205.55%204.14734%205.55%204.32415C5.55%205.7549%206.7274%206.9186%208.175%206.9186C9.6226%206.9186%2010.8%205.7549%2010.8%204.32415C10.8%202.8934%209.6226%201.7297%208.175%201.7297C8.0427%201.7297%208.01463%201.68856%208.00273%201.67092C7.86518%201.47097%207.99991%200.847287%208.14971%200.473686C8.20991%200.324245%208.15798%200.153217%208.02393%200.0615462C7.95673%200.0158838%207.87854%20-0.00423398%207.80176%200.000738715ZM4.5%201.7297H5.9V2.56614C5.83114%202.74221%205.76958%202.92403%205.71816%203.1134H4.5V1.7297ZM5.07627%205.50652C2.47647%206.71207%201%209.44456%201%2013.1453V14.1831L1.60361%2013.3878C1.73203%2013.842%201.90143%2014.2786%202.11631%2014.6884C2.13749%2014.7288%202.16651%2014.7646%202.2017%2014.7938C2.23688%2014.8231%202.27755%2014.8452%202.32139%2014.8589C2.36522%2014.8726%202.41135%2014.8776%202.45715%2014.8737C2.50296%2014.8698%202.54753%2014.857%202.58833%2014.8361C2.62913%2014.8151%202.66536%2014.7865%202.69495%2014.7517C2.72453%2014.7169%202.7469%2014.6767%202.76077%2014.6334C2.77464%2014.5901%202.77974%2014.5445%202.77578%2014.4992C2.77182%2014.4539%202.75888%2014.4099%202.7377%2014.3695C2.46475%2013.8489%202.26885%2013.2857%202.15732%2012.6933C2.68552%2012.0638%203.26536%2011.458%203.82324%2010.9488C3.63844%2011.4365%203.51433%2011.9248%203.45273%2012.4109L3.34268%2013.2804L4.02422%2012.719C4.04382%2012.7027%206.05295%2011.0697%208.35%2011.0697C9.47665%2011.0697%2010.0927%2011.173%2010.6359%2011.2643C11.1014%2011.3421%2011.5413%2011.4157%2012.2%2011.4157C13.285%2011.4157%2013.879%2010.8676%2014.138%2010.2103C14.2069%2010.5023%2014.2553%2010.8008%2014.2802%2011.1049C14.2928%2011.265%2014.3%2011.426%2014.3%2011.5886C14.3%2012.5634%2014.068%2013.4985%2013.6109%2014.3695C13.522%2014.539%2013.5891%2014.7485%2013.7606%2014.8364C13.8121%2014.8627%2013.8677%2014.8749%2013.922%2014.8749C14.0483%2014.8749%2014.1707%2014.8074%2014.233%2014.6884C14.7423%2013.7185%2015%2012.6755%2015%2011.5886C15%2011.4077%2014.9925%2011.2276%2014.9781%2011.0495C14.8094%208.91924%2013.6446%207.03984%2011.8712%205.9173C11.8568%205.90831%2011.8425%205.8986%2011.8281%205.8896C11.7105%205.81661%2011.5897%205.74792%2011.4672%205.68151C11.4241%205.65798%2011.3817%205.63373%2011.338%205.61124C11.3093%205.59637%2011.2795%205.58353%2011.2505%205.56935C11.03%206.09897%2010.6735%206.55943%2010.2244%206.90847L11.3975%208.06786C11.5343%208.20312%2011.5343%208.42177%2011.3975%208.55702C11.3292%208.62448%2011.2396%208.65837%2011.15%208.65837C11.0604%208.65837%2010.9708%208.62448%2010.9025%208.55702L10.6093%208.26785L9.97695%208.89282C9.9087%208.95993%209.81909%208.99416%209.72949%208.99416C9.63989%208.99416%209.55028%208.96027%209.48203%208.89282C9.34518%208.75756%209.34518%208.53891%209.48203%208.40365L10.115%207.77801L9.75%207.4179L9.29746%207.86517C9.22921%207.93263%209.1396%207.96652%209.05%207.96652C8.9604%207.96652%208.87079%207.93263%208.80254%207.86517C8.71994%207.78353%208.69345%207.67205%208.71025%207.56654C8.53595%207.59456%208.35735%207.61045%208.175%207.61045C6.76345%207.61045%205.55787%206.73559%205.07627%205.50652ZM6.425%2012.7994C6.28576%2012.7994%206.15223%2012.854%206.05377%2012.9513C5.95531%2013.0486%205.9%2013.1806%205.9%2013.3182C5.9%2013.4559%205.95531%2013.5878%206.05377%2013.6852C6.15223%2013.7825%206.28576%2013.8371%206.425%2013.8371C6.56424%2013.8371%206.69777%2013.7825%206.79623%2013.6852C6.89469%2013.5878%206.95%2013.4559%206.95%2013.3182C6.95%2013.1806%206.89469%2013.0486%206.79623%2012.9513C6.69777%2012.854%206.56424%2012.7994%206.425%2012.7994ZM10.275%2012.7994C10.1358%2012.7994%2010.0022%2012.854%209.90377%2012.9513C9.80531%2013.0486%209.75%2013.1806%209.75%2013.3182C9.75%2013.4559%209.80531%2013.5878%209.90377%2013.6852C10.0022%2013.7825%2010.1358%2013.8371%2010.275%2013.8371C10.4142%2013.8371%2010.5478%2013.7825%2010.6462%2013.6852C10.7447%2013.5878%2010.8%2013.4559%2010.8%2013.3182C10.8%2013.1806%2010.7447%2013.0486%2010.6462%2012.9513C10.5478%2012.854%2010.4142%2012.7994%2010.275%2012.7994Z'%20/%3e%3c/svg%3e", RE = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M7.27273%2013.0394C7.51026%2013.0733%207.75308%2013.0909%208%2013.0909C8.24692%2013.0909%208.48974%2013.0733%208.72727%2013.0394L8.72727%2015.9674C8.48774%2015.989%208.24516%2016%208%2016C7.75484%2016%207.51226%2015.989%207.27273%2015.9674L7.27273%2013.0394ZM11.6365%207.99989C11.6365%205.99158%2010.0084%204.36353%208.00013%204.36353C5.99182%204.36353%204.36377%205.99158%204.36377%207.99989C4.36377%2010.0082%205.99182%2011.6363%208.00013%2011.6363C10.0084%2011.6363%2011.6365%2010.0082%2011.6365%207.99989ZM5.81831%207.99989C5.81831%206.7949%206.79515%205.81807%208.00013%205.81807C9.20512%205.81807%2010.182%206.7949%2010.182%207.99989C10.182%209.20487%209.20512%2010.1817%208.00013%2010.1817C6.79515%2010.1817%205.81831%209.20487%205.81831%207.99989ZM7.27273%200.0325497L7.27273%202.96058C7.51026%202.92661%207.75307%202.90903%208%202.90903C8.24692%202.90903%208.48974%202.92661%208.72727%202.96058L8.72727%200.0325495C8.48774%200.0109641%208.24515%20-6.41719e-05%208%20-6.41505e-05C7.75484%20-6.4129e-05%207.51226%200.0109642%207.27273%200.0325497ZM2.96058%208.72727L0.0325483%208.72727C0.0109628%208.48774%20-6.55278e-05%208.24516%20-6.55492e-05%208C-6.55707e-05%207.75485%200.0109627%207.51226%200.0325481%207.27273L2.96058%207.27273C2.92661%207.51026%202.90903%207.75308%202.90903%208C2.90903%208.24693%202.92661%208.48974%202.96058%208.72727ZM13.0909%208C13.0909%208.24692%2013.0733%208.48974%2013.0394%208.72727L15.9674%208.72727C15.989%208.48774%2016%208.24516%2016%208C16%207.75484%2015.989%207.51226%2015.9674%207.27273L13.0394%207.27273C13.0733%207.51026%2013.0909%207.75308%2013.0909%208ZM4.95099%2012.0774L2.88053%2014.1479C2.50741%2013.8369%202.16305%2013.4925%201.85201%2013.1194L3.92248%2011.0489C4.21448%2011.4388%204.56111%2011.7854%204.95099%2012.0774ZM14.1477%2013.1194L12.0773%2011.0489C11.7853%2011.4388%2011.4386%2011.7854%2011.0487%2012.0774L13.1192%2014.1479C13.4923%2013.8369%2013.8367%2013.4925%2014.1477%2013.1194ZM3.92247%204.95117L1.85201%202.88071C2.16305%202.50759%202.50741%202.16323%202.88053%201.85219L4.95099%203.92265C4.5611%204.21466%204.21448%204.56128%203.92247%204.95117ZM13.1192%201.85219L11.0487%203.92265C11.4386%204.21466%2011.7853%204.56128%2012.0773%204.95117L14.1477%202.88071C13.8367%202.50759%2013.4923%202.16323%2013.1192%201.85219Z'%20fill='%23BABBBF'/%3e%3c/svg%3e", OE = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M2.69807%206.67452C3.06409%206.30849%203.65753%206.30849%204.02355%206.67452C4.36343%207.01439%204.3877%207.55036%204.09638%207.91825L4.02355%208L2.69807%209.32548C1.6%2010.4235%201.6%2012.2039%202.69807%2013.3019C3.75692%2014.3608%205.45015%2014.3986%206.55432%2013.4154L6.67452%2013.3019L8%2011.9764C8.36602%2011.6104%208.95946%2011.6104%209.32548%2011.9764C9.66536%2012.3163%209.68964%2012.8523%209.39831%2013.2202L9.32548%2013.3019L8%2014.6274C6.16989%2016.4575%203.20269%2016.4575%201.37258%2014.6274C-0.409367%2012.8455%20-0.45626%209.98549%201.2319%208.1468L1.37258%208L2.69807%206.67452ZM8%201.37258C9.83011%20-0.457528%2012.7973%20-0.457528%2014.6274%201.37258C16.4094%203.15453%2016.4563%206.01451%2014.7681%207.8532L14.6274%208L13.3019%209.32548C12.9359%209.6915%2012.3425%209.6915%2011.9764%209.32548C11.6366%208.98561%2011.6123%208.44964%2011.9036%208.08175L11.9764%208L13.3019%206.67452C14.4%205.57645%2014.4%203.79613%2013.3019%202.69807C12.2431%201.63922%2010.5498%201.6014%209.44568%202.58462L9.32548%202.69807L8%204.02355C7.63398%204.38957%207.04054%204.38957%206.67452%204.02355C6.33464%203.68367%206.31036%203.1477%206.60169%202.77981L6.67452%202.69807L8%201.37258ZM4.02355%2010.651L10.651%204.02355C11.017%203.65753%2011.6104%203.65753%2011.9764%204.02355C12.3163%204.36343%2012.3406%204.89939%2012.0493%205.26728L11.9764%205.34903L5.34903%2011.9764C4.98301%2012.3425%204.38957%2012.3425%204.02355%2011.9764C3.68367%2011.6366%203.6594%2011.1006%203.95072%2010.7327L4.02355%2010.651Z'%20fill='%23E6332A'/%3e%3c/svg%3e", t5 = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M1%205.08333H3.91667V15H1V5.08333ZM2.44958%203.91667H2.43325C1.56292%203.91667%201%203.268%201%202.45775C1%201.63%201.58042%201%202.4665%201C3.35375%201%203.90033%201.63%203.91667%202.45775C3.91667%203.26742%203.35375%203.91667%202.44958%203.91667ZM15%2015H12.0833V9.69225C12.0833%208.41008%2011.3687%207.53508%2010.2213%207.53508C9.34575%207.53508%208.87208%208.12542%208.64225%208.69592C8.55825%208.90008%208.58333%209.46475%208.58333%209.75V15H5.66667V5.08333H8.58333V6.60933C9.00392%205.95833%209.6625%205.08333%2011.3472%205.08333C13.4343%205.08333%2014.9994%206.39583%2014.9994%209.3265L15%2015Z'%20fill='white'/%3e%3c/svg%3e", BE = "data:image/svg+xml,%3csvg%20width='120'%20height='120'%20viewBox='0%200%20120%20120'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M87.2879%2034.8122V45.6259C87.2879%2048.0112%2085.3542%2049.9449%2082.9689%2049.9449C80.5836%2049.9449%2078.65%2048.0112%2078.65%2045.6259V38.1073C78.6517%2036.5089%2078.5636%2034.9117%2078.3858%2033.3232C77.007%2021.1967%2070.2184%2011.5241%2057.2351%2011.5241C50.7%2011.5241%2045.6906%2014.0245%2042.1674%2018.093C41.8001%2018.5169%2041.4488%2018.9583%2041.1135%2019.4174C38.0593%2023.5926%2036.3401%2029.1021%2035.9163%2035.1385C35.8456%2036.1147%2035.8139%2037.1064%2035.8139%2038.1051V49.9427H27.1816V34.8122C27.1816%2025.9907%2030.6823%2017.9878%2036.297%2012.2601C41.7012%206.74707%2049.0627%203.34108%2057.1496%203.34108H57.3184C73.8115%203.34108%2087.2879%2017.504%2087.2879%2034.8122Z'%20fill='url(%23paint0_linear_111_12776)'/%3e%3cpath%20d='M103.207%2077.4251V79.8585C103.207%2092.1439%2097.0839%20102.998%2087.7235%20109.536C86.4961%20110.395%2085.2163%20111.176%2083.8916%20111.875C83.8026%20111.922%2083.715%20111.967%2083.6267%20112.016C78.4964%20114.67%2072.8034%20116.05%2067.0276%20116.042H49.9221C29.9411%20116.042%2013.7461%2099.8466%2013.7461%2079.8656V77.4322C13.7461%2076.239%2013.8031%2075.0594%2013.917%2073.8934C14.8798%2063.9785%2019.8468%2055.2326%2027.18%2049.2979C27.4503%2049.078%2027.7239%2048.8628%2028.0008%2048.6523C28.9865%2047.8996%2030.0107%2047.1987%2031.0691%2046.5523C31.3145%2046.4012%2031.5615%2046.2535%2031.8101%2046.1094C37.3127%2042.9195%2043.5618%2041.2433%2049.9221%2041.2512H67.0305C69.3367%2041.2502%2071.6377%2041.4687%2073.9025%2041.9039C78.6941%2042.8267%2083.2481%2044.7141%2087.2877%2047.4515C95.9757%2053.3332%20101.968%2062.8914%20103.036%2073.8899C103.149%2075.0516%20103.206%2076.23%20103.207%2077.4251Z'%20fill='url(%23paint1_linear_111_12776)'/%3e%3cpath%20opacity='0.5'%20d='M62.6441%20116.035H49.9229C29.9418%20116.035%2013.7461%2099.8403%2013.7461%2079.8585V77.4252C13.7461%2076.2314%2013.8033%2075.0519%2013.9177%2073.8864C14.9158%2063.6056%2020.2183%2054.5827%2028.0008%2048.6459C34.2965%2043.8376%2042.0017%2041.2386%2049.9236%2041.2512H59.9473C55.6682%2043.6486%2051.6407%2046.7734%2051.1258%2051.4897C50.2831%2059.2241%2059.955%2061.4555%2062.0585%2072.0442C64.8521%2086.1266%2049.9659%2093.4302%2052.4381%20104.842C53.5669%20110.049%2057.7421%20113.477%2062.6441%20116.035Z'%20fill='url(%23paint2_linear_111_12776)'/%3e%3cpath%20opacity='0.42'%20d='M103.209%2077.425V79.8583C103.209%2093.75%2095.3805%20105.812%2083.8933%20111.874C85.1944%20110.673%2086.5067%20109.282%2087.6411%20107.679C97.3625%2093.9011%2092.5552%2065.6383%2076.9273%2053.4545C61.2833%2041.2574%2043.4742%2045.2553%2031.8125%2046.1015C37.3154%2042.9131%2043.5646%2041.2388%2049.9246%2041.2489H67.0315C85.8202%2041.2489%20101.26%2055.5708%20103.037%2073.8869C103.151%2075.051%20103.208%2076.2303%20103.209%2077.425Z'%20fill='url(%23paint3_linear_111_12776)'/%3e%3cpath%20d='M53.7293%20116.035H49.9229C29.9418%20116.035%2013.7461%2099.8401%2013.7461%2079.8584V77.425C13.7461%2076.2313%2013.8033%2075.0517%2013.9177%2073.8862C14.9158%2063.6054%2020.2183%2054.5826%2028.0008%2048.6458C22.0315%2062.5734%2020.7339%2085.1044%2028.3681%2099.2263C35.8292%20113.027%2048.2057%20115.13%2053.7293%20116.035Z'%20fill='url(%23paint4_linear_111_12776)'/%3e%3cpath%20d='M66.7173%2092.5054C66.7986%2092.8359%2066.8037%2093.1805%2066.7322%2093.5132C66.6606%2093.8459%2066.5144%2094.158%2066.3044%2094.4258C66.0945%2094.6937%2065.8264%2094.9103%2065.5204%2095.0592C65.2144%2095.2082%2064.8786%2095.2856%2064.5382%2095.2856H52.1984C51.8581%2095.2856%2051.5223%2095.2082%2051.2163%2095.0592C50.9103%2094.9103%2050.6422%2094.6937%2050.4323%2094.4258C50.2223%2094.158%2050.076%2093.8459%2050.0045%2093.5132C49.933%2093.1805%2049.9381%2092.8359%2050.0194%2092.5054L53.0884%2080.0236C53.1865%2079.6264%2053.174%2079.2099%2053.0522%2078.8193C52.9304%2078.4287%2052.7041%2078.0789%2052.3976%2077.8078C51.4087%2076.9387%2050.6222%2075.8634%2050.0937%2074.6576C49.5651%2073.4517%2049.3073%2072.1447%2049.3385%2070.8285C49.4402%2066.1518%2053.14%2062.3361%2057.7489%2062.0204C57.9325%2062.0069%2058.1176%2061.9999%2058.3033%2061.9985C60.145%2061.9852%2061.9466%2062.5352%2063.4669%2063.5748C64.9871%2064.6143%2066.1533%2066.0937%2066.809%2067.8147C67.4648%2069.5357%2067.5788%2071.416%2067.1358%2073.2036C66.6928%2074.9912%2065.714%2076.6007%2064.3306%2077.8163C64.026%2078.0868%2063.8014%2078.4355%2063.6811%2078.8247C63.5609%2079.2138%2063.5495%2079.6285%2063.6483%2080.0236L66.7173%2092.5054Z'%20fill='white'/%3e%3cpath%20d='M53.0876%2080.0236L50.0185%2092.5054C49.9372%2092.8359%2049.9321%2093.1805%2050.0037%2093.5132C50.0752%2093.8459%2050.2215%2094.158%2050.4314%2094.4258C50.6413%2094.6937%2050.9094%2094.9103%2051.2154%2095.0592C51.5214%2095.2082%2051.8573%2095.2856%2052.1976%2095.2856H50.9608C50.6205%2095.2856%2050.2846%2095.2082%2049.9786%2095.0592C49.6726%2094.9103%2049.4045%2094.6937%2049.1946%2094.4258C48.9847%2094.158%2048.8384%2093.8459%2048.7669%2093.5132C48.6953%2093.1805%2048.7004%2092.8359%2048.7817%2092.5054L51.8515%2080.0236C51.9493%2079.6263%2051.9365%2079.2098%2051.8145%2078.8192C51.6925%2078.4286%2051.4659%2078.0788%2051.1593%2077.8078C50.1707%2076.9384%2049.3845%2075.863%2048.856%2074.6573C48.3275%2073.4515%2048.0695%2072.1446%2048.1001%2070.8285C48.206%2065.966%2052.2011%2062.0331%2057.0657%2061.9992C57.2967%2061.9992%2057.5241%2062.0048%2057.7502%2062.0211C53.1413%2062.3368%2049.4414%2066.1525%2049.3397%2070.8292C49.3086%2072.1454%2049.5664%2073.4524%2050.0949%2074.6583C50.6235%2075.8641%2051.4099%2076.9394%2052.3989%2077.8085C52.7048%2078.0798%2052.9307%2078.4296%2053.0521%2078.82C53.1735%2079.2105%2053.1858%2079.6267%2053.0876%2080.0236Z'%20fill='url(%23paint5_linear_111_12776)'/%3e%3cpath%20opacity='0.82'%20d='M27.1823%2040.1472C29.8062%2037.845%2032.7494%2035.9345%2035.9205%2034.4753C35.8527%2035.4514%2035.8188%2036.4403%2035.8188%2037.4419V44.0321C32.8611%2045.4034%2029.666%2047.1685%2027.1816%2049.2795L27.1823%2040.1472Z'%20fill='url(%23paint6_linear_111_12776)'/%3e%3cdefs%3e%3clinearGradient%20id='paint0_linear_111_12776'%20x1='57.2351'%20y1='47.5172'%20x2='57.2351'%20y2='4.12583'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23DEE0E2'/%3e%3cstop%20offset='1'%20stop-color='%23EFEFEF'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint1_linear_111_12776'%20x1='58.4766'%20y1='116.198'%20x2='58.4766'%20y2='35.8604'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23DEE0E2'/%3e%3cstop%20offset='1'%20stop-color='%23EFEFEF'/%3e%3cstop%20offset='1'%20stop-color='%23EFEFEF'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint2_linear_111_12776'%20x1='-9.05252'%20y1='78.6422'%20x2='53.9553'%20y2='78.6422'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23FCFDFE'/%3e%3cstop%20offset='0.09'%20stop-color='%23FEFEFC'%20stop-opacity='0.96'/%3e%3cstop%20offset='0.25'%20stop-color='%23FEFEFC'%20stop-opacity='0.86'/%3e%3cstop%20offset='0.44'%20stop-color='%23FEFEFD'%20stop-opacity='0.7'/%3e%3cstop%20offset='0.68'%20stop-color='%23FFFFFE'%20stop-opacity='0.47'/%3e%3cstop%20offset='0.93'%20stop-color='white'%20stop-opacity='0.18'/%3e%3cstop%20offset='1'%20stop-color='white'%20stop-opacity='0.1'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint3_linear_111_12776'%20x1='97.7552'%20y1='92.2525'%20x2='26.5778'%20y2='14.1868'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23DEE0E2'/%3e%3cstop%20offset='1'%20stop-color='%23B4B9BE'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint4_linear_111_12776'%20x1='17.2538'%20y1='62.3997'%20x2='60.7956'%20y2='141.011'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23DEE1E2'/%3e%3cstop%20offset='0.3'%20stop-color='%23D7DBDC'/%3e%3cstop%20offset='0.75'%20stop-color='%23C3C9CB'/%3e%3cstop%20offset='1'%20stop-color='%23B4BCBE'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint5_linear_111_12776'%20x1='52.5027'%20y1='59.8766'%20x2='54.0334'%20y2='97.0465'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23DEE0E2'/%3e%3cstop%20offset='1'%20stop-color='%23B4B9BE'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint6_linear_111_12776'%20x1='31.5511'%20y1='31.604'%20x2='31.5511'%20y2='48.7208'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23DEE0E2'/%3e%3cstop%20offset='1'%20stop-color='%23B4B9BE'/%3e%3c/linearGradient%3e%3c/defs%3e%3c/svg%3e", FE = "data:image/svg+xml,%3csvg%20width='296'%20height='121'%20viewBox='0%200%20296%20121'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20clip-path='url(%23clip0_1874_29372)'%3e%3cpath%20opacity='0.1'%20d='M224.307%2058.1573C223.618%2076.5232%20214.133%2092.0992%20198.188%20101.65C166.5%20120.628%20111.181%20123.651%2067.9739%20113.192C67.3195%20113.036%2066.6845%20112.876%2066.0464%20112.695C65.9658%20112.684%2065.882%20112.65%2065.8014%20112.639C59.342%20110.972%2053.159%20108.882%2047.3235%20106.314C37.7811%20102.12%2029.2157%2096.7261%2022.138%2089.9697C21.8424%2089.6949%2021.5661%2089.4173%2021.2899%2089.1398C14.5184%2082.4533%209.14699%2074.4844%205.6957%2065.1372C5.43762%2064.4276%205.20203%2063.7374%204.96645%2063.0472C-4.32987%2034.5176%2012.2478%207.58645%2041.517%206.35541C68.2912%205.22731%2076.5487%2015.7283%2097.7011%2021.5411C118.85%2027.3319%20144.793%2019.7401%20166.232%2015.9503C173.577%2014.6441%20181.393%2015.2833%20186.54%2016.0499C205.177%2018.8717%20225.328%2030.9412%20224.307%2058.1573Z'%20fill='%234182EC'/%3e%3cellipse%20opacity='0.3'%20cx='120'%20cy='111.5'%20rx='72'%20ry='4'%20fill='url(%23paint0_radial_1874_29372)'/%3e%3cpath%20d='M115.975%205.5C108.584%2012.539%2089.6625%2019.6433%2067.6026%2034.7176C67.6026%2034.7176%2068.9808%2085.6566%20115.975%20113.5V5.5Z'%20fill='url(%23paint1_linear_1874_29372)'/%3e%3cpath%20d='M115.976%205.5C123.367%2012.539%20142.289%2019.6433%20164.349%2034.7176C164.349%2034.7176%20162.97%2085.6566%20115.976%20113.5V5.5Z'%20fill='url(%23paint2_linear_1874_29372)'/%3e%3cpath%20d='M115.975%209.83691C107.052%2016.1634%2091.592%2022.1913%2071.1501%2036.1599C71.1501%2036.1599%2072.4271%2083.363%20115.975%20109.164C159.523%2083.363%20160.8%2036.1599%20160.8%2036.1599C140.358%2022.1913%20124.967%2016.1634%20115.975%209.83691Z'%20fill='url(%23paint3_linear_1874_29372)'/%3e%3cpath%20d='M153.162%2031.1445C121.979%2040.5791%2098.1674%2067.9837%2087.3748%2082.4362C94.8166%2093.349%20104.584%20102.477%20115.975%20109.163C159.523%2083.3623%20160.8%2036.1592%20160.8%2036.1592C158.169%2034.3613%20155.623%2032.6969%20153.162%2031.1445Z'%20fill='url(%23paint4_linear_1874_29372)'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M75.3904%2063.9797C71.1616%2068.3999%2068.1403%2072.6126%2066.5226%2076.3427C64.9008%2080.0821%2064.7483%2083.1856%2065.9779%2085.5494C67.1817%2087.8636%2069.7257%2089.4999%2073.5809%2090.3364C77.4285%2091.1712%2082.4353%2091.1714%2088.2871%2090.3367C95.6364%2089.2884%20104.229%2086.9362%20113.371%2083.3714C109.337%2081.6551%20105.229%2079.7188%20101.1%2077.571C85.7509%2069.5869%2073.5044%2060.1714%2065.5407%2051.2282C61.56%2046.758%2058.6237%2042.377%2056.9168%2038.3242C55.2137%2034.2803%2054.6979%2030.4709%2055.712%2027.2175C57.2553%2022.2659%2062.5918%2020.8214%2067.5749%2021.1682C70.1238%2021.3456%2072.7269%2021.9879%2074.9927%2022.9664C77.2453%2023.9393%2079.2429%2025.2787%2080.4983%2026.9037L78.9157%2028.1264C77.9397%2026.8633%2076.2722%2025.6976%2074.1998%2024.8025C72.1406%2023.9132%2069.7586%2023.325%2067.436%2023.1633C62.676%2022.8321%2058.7238%2024.2757%2057.6214%2027.8126C56.7988%2030.4517%2057.1602%2033.7493%2058.76%2037.5479C60.3561%2041.3376%2063.1485%2045.5345%2067.0343%2049.8982C74.8035%2058.6229%2086.8407%2067.8994%20102.023%2075.7967C106.75%2078.2559%20111.444%2080.431%20116.019%2082.311C120.595%2080.431%20125.288%2078.2558%20130.016%2075.7966L130.042%2075.783L130.069%2075.771C143.134%2069.9261%20154.369%2060.4483%20162.226%2051.1316C166.153%2046.4751%20169.219%2041.8794%20171.244%2037.8251C173.287%2033.7351%20174.206%2030.3218%20174.011%2027.9864C173.824%2025.7487%20172.953%2024.2767%20171.721%2023.3559C170.463%2022.4151%20168.708%2021.9618%20166.621%2022.0207C162.433%2022.1389%20157.252%2024.3196%20153.247%2027.929L151.908%2026.4433C156.199%2022.5759%20161.819%2020.1554%20166.565%2020.0215C168.945%2019.9543%20171.19%2020.4621%20172.919%2021.7539C174.674%2023.0658%20175.777%2025.0978%20176.004%2027.8198C176.246%2030.7124%20175.125%2034.5313%20173.033%2038.7187C170.924%2042.9418%20167.763%2047.6688%20163.755%2052.421C155.748%2061.9157%20144.291%2071.5936%20130.913%2077.5845C126.793%2079.7269%20122.693%2081.6587%20118.667%2083.3714C127.809%2086.9362%20136.402%2089.2884%20143.751%2090.3367C149.603%2091.1715%20154.61%2091.1712%20158.458%2090.3364C162.313%2089.4999%20164.857%2087.8636%20166.061%2085.5494C167.29%2083.1856%20167.138%2080.0821%20165.516%2076.3427C163.898%2072.6126%20160.877%2068.3999%20156.648%2063.9797L158.093%2062.5972C162.412%2067.1109%20165.604%2071.5193%20167.351%2075.547C169.094%2079.5652%20169.456%2083.356%20167.835%2086.4724C166.248%2089.5233%20163.039%2091.3888%20158.882%2092.2909C154.716%2093.1947%20149.45%2093.1698%20143.469%2092.3167C135.429%2091.1698%20125.995%2088.5108%20116.019%2084.4709C106.044%2088.5108%2096.61%2091.1697%2088.5695%2092.3167C82.5887%2093.1698%2077.3222%2093.1947%2073.1568%2092.2909C68.9991%2091.3888%2065.7906%2089.5232%2064.2036%2086.4724C62.5825%2083.356%2062.945%2079.5652%2064.6877%2075.547C66.4344%2071.5193%2069.6269%2067.1109%2073.9452%2062.5972L75.3904%2063.9797Z'%20fill='url(%23paint5_linear_1874_29372)'/%3e%3cg%20filter='url(%23filter0_d_1874_29372)'%3e%3cpath%20d='M130.818%2059.714H101.601C100.957%2059.714%20100.34%2059.4582%2099.8844%2059.0028C99.4291%2058.5475%2099.1733%2057.93%2099.1732%2057.286V43.5245C99.1732%2039.0062%20100.968%2034.673%20104.163%2031.4781C107.358%2028.2832%20111.691%2026.4883%20116.209%2026.4883C120.728%2026.4883%20125.061%2028.2832%20128.256%2031.4781C131.451%2034.673%20133.246%2039.0062%20133.246%2043.5245V57.286C133.246%2057.93%20132.99%2058.5475%20132.535%2059.0029C132.079%2059.4582%20131.462%2059.714%20130.818%2059.714ZM104.029%2054.8581H128.39V43.5245C128.39%2040.2941%20127.107%2037.196%20124.822%2034.9117C122.538%2032.6275%20119.44%2031.3442%20116.209%2031.3442C112.979%2031.3442%20109.881%2032.6275%20107.597%2034.9117C105.312%2037.196%20104.029%2040.2941%20104.029%2043.5245V54.8581Z'%20fill='url(%23paint6_linear_1874_29372)'%20stroke='url(%23paint7_linear_1874_29372)'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M98.5618%2052.7402H133.428C134.284%2052.7402%20134.979%2053.4346%20134.979%2054.2912V83.0044C134.979%2083.861%20134.284%2084.5554%20133.428%2084.5554H98.5618C97.7052%2084.5554%2097.0109%2083.861%2097.0109%2083.0044V54.2912C97.0109%2053.4346%2097.7052%2052.7402%2098.5618%2052.7402Z'%20fill='url(%23paint8_linear_1874_29372)'%20stroke='url(%23paint9_linear_1874_29372)'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M121.121%2065.5109C121.121%2064.6153%20120.881%2063.7357%20120.425%2062.9617C119.969%2062.1877%20119.313%2061.547%20118.525%2061.1049C117.737%2060.6627%20116.844%2060.4349%20115.938%2060.4446C115.032%2060.4544%20114.145%2060.7013%20113.366%2061.1603C112.588%2061.6192%20111.947%2062.2739%20111.508%2063.0574C111.069%2063.841%20110.848%2064.7256%20110.868%2065.621C110.887%2066.5164%20111.147%2067.3907%20111.62%2068.1549C112.092%2068.919%20112.762%2069.5456%20113.559%2069.9709L112.698%2078.9029H119.29L118.429%2069.9709C119.243%2069.5369%20119.923%2068.8931%20120.397%2068.1079C120.871%2067.3226%20121.122%2066.4252%20121.121%2065.5109Z'%20fill='url(%23paint10_linear_1874_29372)'/%3e%3cpath%20d='M121.121%2065.5109C121.121%2064.6153%20120.881%2063.7357%20120.425%2062.9617C119.969%2062.1877%20119.313%2061.547%20118.525%2061.1049C117.737%2060.6627%20116.844%2060.4349%20115.938%2060.4446C115.032%2060.4544%20114.145%2060.7013%20113.366%2061.1603C112.588%2061.6192%20111.947%2062.2739%20111.508%2063.0574C111.069%2063.841%20110.848%2064.7256%20110.868%2065.621C110.887%2066.5164%20111.147%2067.3907%20111.62%2068.1549C112.092%2068.919%20112.762%2069.5456%20113.559%2069.9709L112.698%2078.9029H119.29L118.429%2069.9709C119.243%2069.5369%20119.923%2068.8931%20120.397%2068.1079C120.871%2067.3226%20121.122%2066.4252%20121.121%2065.5109Z'%20stroke='url(%23paint11_linear_1874_29372)'%20stroke-opacity='0.7'%20stroke-width='0.485591'%20stroke-linecap='round'%20stroke-linejoin='round'%20style='mix-blend-mode:overlay'/%3e%3c/g%3e%3cg%20filter='url(%23filter1_d_1874_29372)'%3e%3crect%20x='124.088'%20y='36.5'%20width='65.8242'%20height='19.9824'%20rx='4.2126'%20fill='url(%23paint12_linear_1874_29372)'%20shape-rendering='crispEdges'/%3e%3crect%20x='124.588'%20y='37'%20width='64.8242'%20height='18.9824'%20rx='3.7126'%20stroke='url(%23paint13_linear_1874_29372)'%20shape-rendering='crispEdges'/%3e%3ccircle%20cx='133.491'%20cy='46.4911'%20r='3.5263'%20fill='%23D9D9D9'/%3e%3ccircle%20cx='133.491'%20cy='46.4911'%20r='3.5263'%20fill='url(%23paint14_linear_1874_29372)'/%3e%3ccircle%20cx='133.491'%20cy='46.4911'%20r='3.5263'%20fill='url(%23paint15_radial_1874_29372)'/%3e%3ccircle%20cx='142.895'%20cy='46.4911'%20r='3.5263'%20fill='%23D9D9D9'/%3e%3ccircle%20cx='142.895'%20cy='46.4911'%20r='3.5263'%20fill='url(%23paint16_linear_1874_29372)'/%3e%3ccircle%20cx='142.895'%20cy='46.4911'%20r='3.5263'%20fill='url(%23paint17_radial_1874_29372)'/%3e%3ccircle%20cx='152.298'%20cy='46.4911'%20r='3.5263'%20fill='%23D9D9D9'/%3e%3ccircle%20cx='152.298'%20cy='46.4911'%20r='3.5263'%20fill='url(%23paint18_linear_1874_29372)'/%3e%3ccircle%20cx='152.298'%20cy='46.4911'%20r='3.5263'%20fill='url(%23paint19_radial_1874_29372)'/%3e%3ccircle%20cx='161.702'%20cy='46.4911'%20r='3.5263'%20fill='%23D9D9D9'/%3e%3ccircle%20cx='161.702'%20cy='46.4911'%20r='3.5263'%20fill='url(%23paint20_linear_1874_29372)'/%3e%3ccircle%20cx='161.702'%20cy='46.4911'%20r='3.5263'%20fill='url(%23paint21_radial_1874_29372)'/%3e%3ccircle%20cx='171.105'%20cy='46.4911'%20r='3.5263'%20fill='%23D9D9D9'/%3e%3ccircle%20cx='171.105'%20cy='46.4911'%20r='3.5263'%20fill='url(%23paint22_linear_1874_29372)'/%3e%3ccircle%20cx='171.105'%20cy='46.4911'%20r='3.5263'%20fill='url(%23paint23_radial_1874_29372)'/%3e%3ccircle%20cx='180.508'%20cy='46.4911'%20r='3.5263'%20fill='%23D9D9D9'/%3e%3ccircle%20cx='180.508'%20cy='46.4911'%20r='3.5263'%20fill='url(%23paint24_linear_1874_29372)'/%3e%3ccircle%20cx='180.508'%20cy='46.4911'%20r='3.5263'%20fill='url(%23paint25_radial_1874_29372)'/%3e%3c/g%3e%3c/g%3e%3cdefs%3e%3cfilter%20id='filter0_d_1874_29372'%20x='92.6132'%20y='25.9883'%20width='46.7633'%20height='66.8626'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeFlood%20flood-opacity='0'%20result='BackgroundImageFix'/%3e%3cfeColorMatrix%20in='SourceAlpha'%20type='matrix'%20values='0%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%20127%200'%20result='hardAlpha'/%3e%3cfeOffset%20dy='3.89763'/%3e%3cfeGaussianBlur%20stdDeviation='1.94882'/%3e%3cfeComposite%20in2='hardAlpha'%20operator='out'/%3e%3cfeColorMatrix%20type='matrix'%20values='0%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200.21%200'/%3e%3cfeBlend%20mode='normal'%20in2='BackgroundImageFix'%20result='effect1_dropShadow_1874_29372'/%3e%3cfeBlend%20mode='normal'%20in='SourceGraphic'%20in2='effect1_dropShadow_1874_29372'%20result='shape'/%3e%3c/filter%3e%3cfilter%20id='filter1_d_1874_29372'%20x='121.983'%20y='35.4476'%20width='74.2433'%20height='28.4016'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeFlood%20flood-opacity='0'%20result='BackgroundImageFix'/%3e%3cfeColorMatrix%20in='SourceAlpha'%20type='matrix'%20values='0%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%20127%200'%20result='hardAlpha'/%3e%3cfeOffset%20dx='2.10478'%20dy='3.15718'/%3e%3cfeGaussianBlur%20stdDeviation='2.10478'/%3e%3cfeComposite%20in2='hardAlpha'%20operator='out'/%3e%3cfeColorMatrix%20type='matrix'%20values='0%200%200%200%200.130752%200%200%200%200%200.15853%200%200%200%200%200.219642%200%200%200%200.08%200'/%3e%3cfeBlend%20mode='normal'%20in2='BackgroundImageFix'%20result='effect1_dropShadow_1874_29372'/%3e%3cfeBlend%20mode='normal'%20in='SourceGraphic'%20in2='effect1_dropShadow_1874_29372'%20result='shape'/%3e%3c/filter%3e%3cradialGradient%20id='paint0_radial_1874_29372'%20cx='0'%20cy='0'%20r='1'%20gradientUnits='userSpaceOnUse'%20gradientTransform='translate(120%20111.5)%20rotate(90)%20scale(4%2072)'%3e%3cstop%20stop-color='%237988B1'/%3e%3cstop%20offset='0.864583'%20stop-color='%237988B1'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3clinearGradient%20id='paint1_linear_1874_29372'%20x1='114.245'%20y1='113.376'%20x2='80.8764'%20y2='27.4415'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='0.0767182'%20stop-color='%23448D7E'/%3e%3cstop%20offset='0.666476'%20stop-color='%2373B599'/%3e%3cstop%20offset='1'%20stop-color='%23ADF7C2'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint2_linear_1874_29372'%20x1='176.392'%20y1='78.1993'%20x2='109.113'%20y2='-12.2583'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23003C30'/%3e%3cstop%20offset='0.561878'%20stop-color='%23246A5B'/%3e%3cstop%20offset='0.851096'%20stop-color='%2354A695'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint3_linear_1874_29372'%20x1='155.933'%20y1='80.6185'%20x2='121.445'%20y2='7.66183'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%2314554E'/%3e%3cstop%20offset='0.44'%20stop-color='%232F7A72'/%3e%3cstop%20offset='1'%20stop-color='%2373B599'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint4_linear_1874_29372'%20x1='150.009'%20y1='123.929'%20x2='84.3449'%20y2='6.6723'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='0.148171'%20stop-color='%230B3531'/%3e%3cstop%20offset='0.579606'%20stop-color='%2373B599'%20stop-opacity='0.28'/%3e%3cstop%20offset='0.970837'%20stop-color='%23ADF7C2'%20stop-opacity='0'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint5_linear_1874_29372'%20x1='88.2556'%20y1='104.212'%20x2='90.8789'%20y2='-7.3154'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%237288CB'/%3e%3cstop%20offset='0.293969'%20stop-color='%23909FC9'/%3e%3cstop%20offset='0.642674'%20stop-color='%23B9C5EA'/%3e%3cstop%20offset='0.991093'%20stop-color='%23D5E0FF'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint6_linear_1874_29372'%20x1='97.5844'%20y1='24.9971'%20x2='140.3'%20y2='42.3365'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='white'/%3e%3cstop%20offset='0.250901'%20stop-color='%23E5ECFF'/%3e%3cstop%20offset='1'%20stop-color='%237385B5'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint7_linear_1874_29372'%20x1='116.209'%20y1='26.1597'%20x2='116.209'%20y2='59.7142'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23BDCEFE'/%3e%3cstop%20offset='1'%20stop-color='white'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint8_linear_1874_29372'%20x1='94.6938'%20y1='50.7675'%20x2='141.299'%20y2='72.6746'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='white'/%3e%3cstop%20offset='0.250901'%20stop-color='%23E5ECFF'/%3e%3cstop%20offset='1'%20stop-color='%237385B5'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint9_linear_1874_29372'%20x1='118.287'%20y1='85.132'%20x2='118.287'%20y2='53.4736'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23BDCEFE'/%3e%3cstop%20offset='1'%20stop-color='white'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint10_linear_1874_29372'%20x1='119.648'%20y1='99.0707'%20x2='96.1057'%20y2='62.7609'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23425892'/%3e%3cstop%20offset='0.368422'%20stop-color='%232E3D75'/%3e%3cstop%20offset='1'%20stop-color='%2309143F'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint11_linear_1874_29372'%20x1='121.451'%20y1='79.5645'%20x2='122.42'%20y2='61.4267'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='white'/%3e%3cstop%20offset='1'%20stop-color='%23091E59'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint12_linear_1874_29372'%20x1='164.65'%20y1='55.2245'%20x2='157.245'%20y2='29.9592'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='0.164324'%20stop-color='%23122D82'/%3e%3cstop%20offset='0.690489'%20stop-color='%235473C3'/%3e%3cstop%20offset='1'%20stop-color='%23709AD8'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint13_linear_1874_29372'%20x1='172.952'%20y1='35.3295'%20x2='169.51'%20y2='58.266'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%239DADDB'/%3e%3cstop%20offset='1'%20stop-color='white'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint14_linear_1874_29372'%20x1='134.311'%20y1='49.5735'%20x2='129.472'%20y2='44.5617'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='0.164324'%20stop-color='%23122D82'/%3e%3cstop%20offset='0.690489'%20stop-color='%235473C3'/%3e%3cstop%20offset='1'%20stop-color='%23709AD8'/%3e%3c/linearGradient%3e%3cradialGradient%20id='paint15_radial_1874_29372'%20cx='0'%20cy='0'%20r='1'%20gradientUnits='userSpaceOnUse'%20gradientTransform='translate(133.491%2046.4911)%20rotate(45.0335)%20scale(7.48479%206.69013)'%3e%3cstop%20stop-color='white'/%3e%3cstop%20offset='1'%20stop-color='%237385B5'/%3e%3c/radialGradient%3e%3clinearGradient%20id='paint16_linear_1874_29372'%20x1='143.714'%20y1='49.5735'%20x2='138.876'%20y2='44.5617'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='0.164324'%20stop-color='%23122D82'/%3e%3cstop%20offset='0.690489'%20stop-color='%235473C3'/%3e%3cstop%20offset='1'%20stop-color='%23709AD8'/%3e%3c/linearGradient%3e%3cradialGradient%20id='paint17_radial_1874_29372'%20cx='0'%20cy='0'%20r='1'%20gradientUnits='userSpaceOnUse'%20gradientTransform='translate(142.895%2046.4911)%20rotate(45.0335)%20scale(7.48479%206.69013)'%3e%3cstop%20stop-color='white'/%3e%3cstop%20offset='1'%20stop-color='%237385B5'/%3e%3c/radialGradient%3e%3clinearGradient%20id='paint18_linear_1874_29372'%20x1='153.118'%20y1='49.5735'%20x2='148.279'%20y2='44.5617'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='0.164324'%20stop-color='%23122D82'/%3e%3cstop%20offset='0.690489'%20stop-color='%235473C3'/%3e%3cstop%20offset='1'%20stop-color='%23709AD8'/%3e%3c/linearGradient%3e%3cradialGradient%20id='paint19_radial_1874_29372'%20cx='0'%20cy='0'%20r='1'%20gradientUnits='userSpaceOnUse'%20gradientTransform='translate(152.298%2046.4911)%20rotate(45.0335)%20scale(7.48479%206.69013)'%3e%3cstop%20stop-color='white'/%3e%3cstop%20offset='1'%20stop-color='%237385B5'/%3e%3c/radialGradient%3e%3clinearGradient%20id='paint20_linear_1874_29372'%20x1='162.521'%20y1='49.5735'%20x2='157.683'%20y2='44.5617'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='0.164324'%20stop-color='%23122D82'/%3e%3cstop%20offset='0.690489'%20stop-color='%235473C3'/%3e%3cstop%20offset='1'%20stop-color='%23709AD8'/%3e%3c/linearGradient%3e%3cradialGradient%20id='paint21_radial_1874_29372'%20cx='0'%20cy='0'%20r='1'%20gradientUnits='userSpaceOnUse'%20gradientTransform='translate(161.702%2046.4911)%20rotate(45.0335)%20scale(7.48479%206.69013)'%3e%3cstop%20stop-color='white'/%3e%3cstop%20offset='1'%20stop-color='%237385B5'/%3e%3c/radialGradient%3e%3clinearGradient%20id='paint22_linear_1874_29372'%20x1='171.925'%20y1='49.5735'%20x2='167.086'%20y2='44.5617'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='0.164324'%20stop-color='%23122D82'/%3e%3cstop%20offset='0.690489'%20stop-color='%235473C3'/%3e%3cstop%20offset='1'%20stop-color='%23709AD8'/%3e%3c/linearGradient%3e%3cradialGradient%20id='paint23_radial_1874_29372'%20cx='0'%20cy='0'%20r='1'%20gradientUnits='userSpaceOnUse'%20gradientTransform='translate(171.105%2046.4911)%20rotate(45.0335)%20scale(7.48479%206.69013)'%3e%3cstop%20stop-color='white'/%3e%3cstop%20offset='1'%20stop-color='%237385B5'/%3e%3c/radialGradient%3e%3clinearGradient%20id='paint24_linear_1874_29372'%20x1='181.328'%20y1='49.5735'%20x2='176.489'%20y2='44.5617'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='0.164324'%20stop-color='%23122D82'/%3e%3cstop%20offset='0.690489'%20stop-color='%235473C3'/%3e%3cstop%20offset='1'%20stop-color='%23709AD8'/%3e%3c/linearGradient%3e%3cradialGradient%20id='paint25_radial_1874_29372'%20cx='0'%20cy='0'%20r='1'%20gradientUnits='userSpaceOnUse'%20gradientTransform='translate(180.508%2046.4911)%20rotate(45.0335)%20scale(7.48479%206.69013)'%3e%3cstop%20stop-color='white'/%3e%3cstop%20offset='1'%20stop-color='%237385B5'/%3e%3c/radialGradient%3e%3cclipPath%20id='clip0_1874_29372'%3e%3crect%20width='296'%20height='120'%20fill='white'%20transform='translate(0%200.5)'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", VE = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M4.0001%204L4.0001%206.3999L3.2001%206.3999C2.34542%206.3999%201.6001%207.021%201.6001%207.86657L1.6001%2014.5332C1.6001%2015.3788%202.34542%2015.9999%203.2001%2015.9999L12.8001%2015.9999C13.6548%2015.9999%2014.4001%2015.3788%2014.4001%2014.5332L14.4001%207.86657C14.4001%207.021%2013.6548%206.3999%2012.8001%206.3999H12.0001V4C12.0001%201.79086%2010.2092%200%208.0001%200C5.79096%200%204.0001%201.79086%204.0001%204ZM10.4001%204V6.3999L5.6001%206.3999L5.6001%204C5.6001%202.67452%206.67461%201.6%208.0001%201.6C9.32558%201.6%2010.4001%202.67452%2010.4001%204ZM3.2%2014.3998L3.2%207.9998L12.8%207.9998L12.8%2014.3998L3.2%2014.3998ZM8.8002%2011.2001C8.8002%2011.6419%208.44202%2012.0001%208.0002%2012.0001C7.55837%2012.0001%207.20019%2011.6419%207.20019%2011.2001C7.20019%2010.7583%207.55837%2010.4001%208.0002%2010.4001C8.44202%2010.4001%208.8002%2010.7583%208.8002%2011.2001Z'/%3e%3c/svg%3e", $E = "data:image/svg+xml,%3csvg%20width='14'%20height='16'%20viewBox='0%200%2014%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M6.99961%200C8.76692%200%2010.1996%201.43269%2010.1996%203.2V4.8H12.1996C12.8624%204.8%2013.3996%205.33726%2013.3996%206V14.8C13.3996%2015.4627%2012.8624%2016%2012.1996%2016H1.79961C1.13687%2016%200.599609%2015.4627%200.599609%2014.8V6C0.599609%205.33726%201.13687%204.8%201.79961%204.8H3.79961V3.2C3.79961%201.43269%205.2323%200%206.99961%200ZM6.99971%209.2C6.33697%209.2%205.79971%209.73726%205.79971%2010.4C5.79971%2011.0627%206.33697%2011.6%206.99971%2011.6C7.66245%2011.6%208.19971%2011.0627%208.19971%2010.4C8.19971%209.73726%207.66245%209.2%206.99971%209.2ZM6.99961%201.6C6.11595%201.6%205.39961%202.31634%205.39961%203.2V4.8H8.59961V3.2C8.59961%202.31634%207.88327%201.6%206.99961%201.6Z'%20fill='%2384858C'/%3e%3c/svg%3e", WE = "data:image/svg+xml,%3csvg%20width='128'%20height='132'%20viewBox='0%200%20128%20132'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M0%2016C0%207.16344%207.16344%200%2016%200L112%200C120.837%200%20128%207.16344%20128%2016V116C128%20124.837%20120.837%20132%20112%20132H16C7.16344%20132%200%20124.837%200%20116L0%2016ZM10%2018C10%2013.5817%2013.5817%2010%2018%2010L110%2010C114.418%2010%20118%2013.5817%20118%2018V98C118%20102.418%20114.418%20106%20110%20106H18C13.5817%20106%2010%20102.418%2010%2098L10%2018ZM84.7688%2073.1945L77.0277%2083.243L56.8552%2054.5613C55.2801%2052.3218%2051.9713%2052.2911%2050.3549%2054.5009L24.6532%2089.6385C22.7202%2092.2811%2024.6075%2096%2027.8817%2096H75.3309H78.2964H100.059C103.344%2096%20105.229%2092.259%20103.273%2089.6191L91.1518%2073.2547C89.5714%2071.1212%2086.3891%2071.0912%2084.7688%2073.1945ZM90.5%2024C84.1487%2024%2079%2029.1487%2079%2035.5C79%2041.8513%2084.1487%2047%2090.5%2047C96.8513%2047%20102%2041.8513%20102%2035.5C102%2029.1487%2096.8513%2024%2090.5%2024Z'%20fill='%23F2F3F5'/%3e%3c/svg%3e", n5 = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M2.66017%204.32061C2.67767%204.14449%202.61175%203.97076%202.48342%203.85255L1.17675%202.2406V2H5.23558L8.37275%209.04184L11.1307%202H15V2.2406L13.8823%203.33732C13.7861%203.41255%2013.7382%203.53613%2013.7581%203.65852V11.7171C13.7382%2011.8389%2013.7861%2011.9625%2013.8823%2012.0377L14.9737%2013.1344V13.375H9.48342V13.1344L10.6145%2012.0108C10.7253%2011.8974%2010.7253%2011.8639%2010.7253%2011.6902V5.17674L7.58175%2013.3487H7.15708L3.49667%205.17674V10.6538C3.46633%2010.8836%203.541%2011.1159%203.69908%2011.2819L5.16967%2013.1075V13.3487H1V13.1075L2.47058%2011.2819C2.62808%2011.1153%202.69808%2010.8818%202.66017%2010.6538V4.32061Z'%20/%3e%3c/svg%3e", ZE = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M4%201.5L16%201.5V3.1L4%203.1V1.5ZM0%207L16%207V8.6L0%208.6L0%207ZM16%2012.5L4%2012.5V14.1L16%2014.1V12.5Z'/%3e%3c/svg%3e", zE = "data:image/svg+xml,%3csvg%20width='26'%20height='26'%20viewBox='0%200%2026%2026'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M16.2908%203C16.2908%204.65685%2014.9476%206%2013.2908%206C11.6339%206%2010.2908%204.65685%2010.2908%203C10.2908%201.34315%2011.6339%200%2013.2908%200C14.9476%200%2016.2908%201.34315%2016.2908%203Z'/%3e%3cpath%20d='M23.7285%2012.763C22.1527%2013.275%2020.4602%2012.4127%2019.9483%2010.8369C19.4363%209.26115%2020.2986%207.56869%2021.8744%207.05669C23.4501%206.54469%2025.1426%207.40705%2025.6546%208.98281C26.1666%2010.5586%2025.3042%2012.251%2023.7285%2012.763Z'%20/%3e%3cpath%20d='M16.7417%2022.8536C15.7678%2021.5131%2016.0649%2019.637%2017.4054%2018.6632C18.7458%2017.6893%2020.6219%2017.9864%2021.5958%2019.3269C22.5696%2020.6673%2022.2725%2022.5434%2020.9321%2023.5173C19.5917%2024.4911%2017.7155%2024.194%2016.7417%2022.8536Z'%20/%3e%3cpath%20d='M4.70727%207.05665C6.28303%207.56865%207.14539%209.26111%206.63339%2010.8369C6.12139%2012.4126%204.42893%2013.275%202.85317%2012.763C1.27741%2012.251%200.415055%2010.5585%200.927051%208.98277C1.43905%207.40701%203.13151%206.54465%204.70727%207.05665Z'%20/%3e%3cpath%20d='M4.98591%2019.3268C5.95979%2017.9863%207.8359%2017.6892%209.17632%2018.6631C10.5167%2019.6369%2010.8139%2021.513%209.84002%2022.8535C8.86614%2024.1939%206.99003%2024.491%205.64961%2023.5172C4.30919%2022.5433%204.01204%2020.6672%204.98591%2019.3268Z'%20/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M17.5845%203.96609C17.4649%204.5001%2017.2482%204.99744%2016.9539%205.43861C17.8536%205.87529%2018.6637%206.46781%2019.3489%207.1811C19.6773%206.76485%2020.0831%206.40497%2020.5537%206.12602C19.7103%205.23525%2018.7049%204.49953%2017.5845%203.96609ZM23.2082%2014.2919C22.6634%2014.343%2022.1236%2014.2905%2021.6132%2014.1468C21.4757%2015.1537%2021.1598%2016.1038%2020.6984%2016.9642C21.1958%2017.1481%2021.6634%2017.423%2022.0741%2017.7846C22.6539%2016.7224%2023.0467%2015.5434%2023.2082%2014.2919ZM15.127%2022.8318C14.91%2022.3294%2014.7931%2021.7997%2014.772%2021.2698C14.2912%2021.3554%2013.7962%2021.4%2013.2908%2021.4C12.7854%2021.4%2012.2904%2021.3553%2011.8096%2021.2698C11.7884%2021.7997%2011.6715%2022.3294%2011.4545%2022.8317C12.0498%2022.9422%2012.6636%2023%2013.2908%2023C13.9181%2023%2014.5318%2022.9422%2015.127%2022.8318ZM4.50751%2017.7844C4.91818%2017.4228%205.38581%2017.1479%205.88317%2016.9641C5.4218%2016.1037%205.10593%2015.1537%204.96848%2014.1469C4.4581%2014.2905%203.91827%2014.3431%203.37354%2014.292C3.53496%2015.5434%203.92771%2016.7223%204.50751%2017.7844ZM6.02783%206.12618C6.49843%206.40515%206.90417%206.76503%207.23254%207.18129C7.91788%206.4679%208.72802%205.8753%209.62784%205.43859C9.33356%204.99742%209.11686%204.50008%208.99724%203.96606C7.87678%204.49954%206.87124%205.23532%206.02783%206.12618Z'%20/%3e%3c/svg%3e", k2 = "data:image/svg+xml,%3csvg%20width='32'%20height='32'%20viewBox='0%200%2032%2032'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3crect%20width='32'%20height='32'%20rx='2'%20fill='%23D2D3D9'/%3e%3cpath%20d='M12.7738%2012.7273V20H11.4457L8.28161%2015.4226H8.22834V20H6.6907V12.7273H8.04013L11.1793%2017.3011H11.2433V12.7273H12.7738ZM14.0442%2020V12.7273H18.8596V13.995H15.5819V15.728H18.54V16.9957H15.5819V20H14.0442ZM19.6168%2013.995V12.7273H25.5898V13.995H23.3633V20H21.8434V13.995H19.6168Z'%20fill='white'/%3e%3c/svg%3e", UE = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M8%202.34326V8.00012V13.657'%20stroke-width='1.6'/%3e%3cpath%20d='M2.34375%208H8.0006H13.6575'%20stroke-width='1.6'/%3e%3c/svg%3e", r5 = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20clip-path='url(%23clip0)'%3e%3cpath%20d='M12.9051%201C12.693%201.00025%2012.4843%201.05271%2012.2974%201.15274C12.1104%201.25278%2011.951%201.3973%2011.8331%201.57356L9.1222%201.08576L8.67879%201.00555L8.53048%201.46662L7.25876%205.421C5.54568%205.55454%204.03067%206.14788%202.95277%207.02213C2.79541%206.83501%202.59908%206.68452%202.3775%206.58118C2.15592%206.47784%201.91444%206.42415%201.66995%206.42385C1.25753%206.42603%200.860341%206.57994%200.554143%206.85624C0.247944%207.13253%200.0541631%207.51187%200.00976141%207.9219C-0.0346403%208.33193%200.0734443%208.74396%200.313399%209.07939C0.553355%209.41483%200.908388%209.6502%201.31078%209.74061C1.29317%209.88174%201.28253%2010.0245%201.28253%2010.1689C1.28253%2012.8085%204.2889%2014.9471%207.99778%2014.9471C11.7067%2014.9471%2014.713%2012.8085%2014.713%2010.1689C14.713%2010.0248%2014.7023%209.88243%2014.6848%209.74162C15.0882%209.65213%2015.4444%209.41702%2015.6853%209.08128C15.9261%208.74555%2016.0347%208.33277%2015.9902%207.92197C15.9458%207.51117%2015.7514%207.1312%2015.4442%206.85479C15.1371%206.57838%2014.7388%206.42494%2014.3256%206.42385C14.0811%206.42415%2013.8396%206.47784%2013.6181%206.58118C13.3965%206.68452%2013.2002%206.83501%2013.0428%207.02213C11.9839%206.16327%2010.5022%205.57757%208.82609%205.43059L9.44202%202.19252L11.649%202.59003C11.7162%202.87267%2011.8767%203.12441%2012.1046%203.30455C12.3325%203.48469%2012.6146%203.58272%2012.9051%203.58279C13.2476%203.58279%2013.576%203.44673%2013.8182%203.20455C14.0604%202.96236%2014.1965%202.63389%2014.1965%202.29139C14.1965%201.94889%2014.0604%201.62042%2013.8182%201.37824C13.576%201.13606%2013.2476%201%2012.9051%201ZM5.19556%207.97353C5.88774%207.97353%206.44811%208.55207%206.44811%209.26492C6.44811%209.97777%205.88774%2010.5563%205.19556%2010.5563C4.50595%2010.5718%203.94301%209.97777%203.94301%209.26492C3.94301%208.55207%204.50595%207.97353%205.19556%207.97353ZM10.8%207.97353C11.4896%207.97353%2012.0526%208.55207%2012.0526%209.26492C12.0526%209.97777%2011.4896%2010.5718%2010.8%2010.5563C10.1078%2010.5563%209.54745%209.97777%209.54745%209.26492C9.54745%208.55207%2010.1078%207.97353%2010.8%207.97353ZM5.46645%2011.6928C5.4742%2011.698%206.4042%2012.4677%207.99778%2012.4677C9.59136%2012.4677%2010.6091%2011.8115%2010.6169%2011.8063L11.1486%2012.5191C11.0995%2012.5553%209.95553%2013.3974%207.99778%2013.3974C6.04003%2013.3974%204.89605%2012.5553%204.84698%2012.5191L5.46645%2011.6928Z'%20/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0'%3e%3crect%20width='16'%20height='16'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", GE = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M12.6455%204C11.5572%202.46296%209.9149%201.6%208%201.6C4.46538%201.6%201.6%204.46538%201.6%208C1.6%2011.5346%204.46538%2014.4%208%2014.4C11.5346%2014.4%2014.4%2011.5346%2014.4%208H16C16%2012.4183%2012.4183%2016%208%2016C3.58172%2016%200%2012.4183%200%208C0%203.58172%203.58172%200%208%200C10.2434%200%2012.2199%200.946009%2013.6%202.61628V0H15.2V5.6H9.6V4H12.6455Z'/%3e%3c/svg%3e", jE = "data:image/svg+xml,%3csvg%20width='48'%20height='48'%20viewBox='0%200%2048%2048'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M31.9651%2038.7576V33.3695C31.9651%2031.1413%2031.0701%2029.0956%2029.6203%2027.6344C28.4568%2026.4472%2026.9354%2025.6071%2025.2349%2025.3331V27.0521C25.2349%2027.7462%2024.6801%2028.294%2023.9997%2028.294C23.3194%2028.294%2022.7826%2027.746%2022.7826%2027.0521V25.3333C21.0821%2025.6073%2019.5429%2026.4475%2018.3794%2027.6347C16.9296%2029.0959%2016.0346%2031.1416%2016.0346%2033.3698V38.6482C22.6577%2036.0729%2025.3423%2035.6159%2031.9651%2038.7576ZM10.2171%206.50226C9.55484%206.50226%209%205.93614%209%205.24192C9%204.56614%209.55482%204%2010.2171%204H37.7829C38.4632%204%2039%204.56612%2039%205.24192C39%205.93611%2038.463%206.50226%2037.7829%206.50226H34.4177V14.63C34.4177%2017.5524%2033.2364%2020.2008%2031.3567%2022.1185C30.6228%2022.8674%2029.7995%2023.5066%2028.8864%2023.9999C29.7995%2024.4929%2030.6228%2025.1324%2031.3567%2025.8629C33.2361%2027.7806%2034.4177%2030.4474%2034.4177%2033.37V41.4977H37.7829C38.4632%2041.4977%2039%2042.0457%2039%2042.7397C39%2043.4338%2038.463%2044%2037.7829%2044H10.2171C9.55484%2044%209%2043.4339%209%2042.7397C9%2042.0454%209.55482%2041.4977%2010.2171%2041.4977H13.6001V33.37C13.6001%2030.4476%2014.7636%2027.781%2016.643%2025.8629C17.3769%2025.1324%2018.2003%2024.4929%2019.1133%2023.9999C18.2003%2023.4885%2017.3769%2022.8674%2016.643%2022.1185C14.7636%2020.2008%2013.6001%2017.5524%2013.6001%2014.63V6.50226H10.2171ZM31.9651%206.50226H16.0342V10.9771H31.9651V6.50226Z'%20fill='url(%23paint0_linear_9782_4526)'%20fill-opacity='0.4'/%3e%3cpath%20d='M25.25%2030.25C25.25%2030.9404%2024.6904%2031.5%2024%2031.5C23.3096%2031.5%2022.75%2030.9404%2022.75%2030.25C22.75%2029.5596%2023.3096%2029%2024%2029C24.6904%2029%2025.25%2029.5596%2025.25%2030.25Z'%20fill='url(%23paint1_linear_9782_4526)'%20fill-opacity='0.4'/%3e%3cpath%20d='M25.25%2030.25C25.25%2030.9404%2024.6904%2031.5%2024%2031.5C23.3096%2031.5%2022.75%2030.9404%2022.75%2030.25C22.75%2029.5596%2023.3096%2029%2024%2029C24.6904%2029%2025.25%2029.5596%2025.25%2030.25Z'%20fill='url(%23paint2_linear_9782_4526)'%20fill-opacity='0.4'/%3e%3cdefs%3e%3clinearGradient%20id='paint0_linear_9782_4526'%20x1='27.5'%20y1='44'%20x2='19'%20y2='4'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%238D92A6'/%3e%3cstop%20offset='1'%20stop-color='%23D1D3DA'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint1_linear_9782_4526'%20x1='27.5'%20y1='44'%20x2='19'%20y2='4'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%238D92A6'/%3e%3cstop%20offset='1'%20stop-color='%23D1D3DA'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint2_linear_9782_4526'%20x1='27.5'%20y1='44'%20x2='19'%20y2='4'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%238D92A6'/%3e%3cstop%20offset='1'%20stop-color='%23D1D3DA'/%3e%3c/linearGradient%3e%3c/defs%3e%3c/svg%3e", KE = "data:image/svg+xml,%3csvg%20width='48'%20height='48'%20viewBox='0%200%2048%2048'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M31.9651%2038.7576V33.3695C31.9651%2031.1413%2031.0701%2029.0956%2029.6203%2027.6344C28.4568%2026.4472%2026.9354%2025.6071%2025.2349%2025.3331V27.0521C25.2349%2027.7462%2024.6801%2028.294%2023.9997%2028.294C23.3194%2028.294%2022.7826%2027.746%2022.7826%2027.0521V25.3333C21.0821%2025.6073%2019.5429%2026.4475%2018.3794%2027.6347C16.9296%2029.0959%2016.0346%2031.1416%2016.0346%2033.3698V38.6482C22.6577%2036.0729%2025.3423%2035.6159%2031.9651%2038.7576ZM10.2171%206.50226C9.55484%206.50226%209%205.93614%209%205.24192C9%204.56614%209.55482%204%2010.2171%204H37.7829C38.4632%204%2039%204.56612%2039%205.24192C39%205.93611%2038.463%206.50226%2037.7829%206.50226H34.4177V14.63C34.4177%2017.5524%2033.2364%2020.2008%2031.3567%2022.1185C30.6228%2022.8674%2029.7995%2023.5066%2028.8864%2023.9999C29.7995%2024.4929%2030.6228%2025.1324%2031.3567%2025.8629C33.2361%2027.7806%2034.4177%2030.4474%2034.4177%2033.37V41.4977H37.7829C38.4632%2041.4977%2039%2042.0457%2039%2042.7397C39%2043.4338%2038.463%2044%2037.7829%2044H10.2171C9.55484%2044%209%2043.4339%209%2042.7397C9%2042.0454%209.55482%2041.4977%2010.2171%2041.4977H13.6001V33.37C13.6001%2030.4476%2014.7636%2027.781%2016.643%2025.8629C17.3769%2025.1324%2018.2003%2024.4929%2019.1133%2023.9999C18.2003%2023.4885%2017.3769%2022.8674%2016.643%2022.1185C14.7636%2020.2008%2013.6001%2017.5524%2013.6001%2014.63V6.50226H10.2171ZM31.9651%206.50226H16.0342V10.9771H31.9651V6.50226Z'%20fill='url(%23paint0_linear_8564_5674)'/%3e%3cpath%20d='M25.25%2030.25C25.25%2030.9404%2024.6904%2031.5%2024%2031.5C23.3096%2031.5%2022.75%2030.9404%2022.75%2030.25C22.75%2029.5596%2023.3096%2029%2024%2029C24.6904%2029%2025.25%2029.5596%2025.25%2030.25Z'%20fill='url(%23paint1_linear_8564_5674)'/%3e%3cpath%20d='M25.25%2030.25C25.25%2030.9404%2024.6904%2031.5%2024%2031.5C23.3096%2031.5%2022.75%2030.9404%2022.75%2030.25C22.75%2029.5596%2023.3096%2029%2024%2029C24.6904%2029%2025.25%2029.5596%2025.25%2030.25Z'%20fill='url(%23paint2_linear_8564_5674)'/%3e%3cdefs%3e%3clinearGradient%20id='paint0_linear_8564_5674'%20x1='27.5'%20y1='44'%20x2='19'%20y2='4'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23D9DCDE'/%3e%3cstop%20offset='1'%20stop-color='%23EFEFEF'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint1_linear_8564_5674'%20x1='27.5'%20y1='44'%20x2='19'%20y2='4'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23D9DCDE'/%3e%3cstop%20offset='1'%20stop-color='%23EFEFEF'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint2_linear_8564_5674'%20x1='27.5'%20y1='44'%20x2='19'%20y2='4'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23D9DCDE'/%3e%3cstop%20offset='1'%20stop-color='%23EFEFEF'/%3e%3c/linearGradient%3e%3c/defs%3e%3c/svg%3e", Vc = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%3e%3cpath%20d='M10.4958%2011.6272L14.5593%2015.6907L15.6907%2014.5594L11.6271%2010.4958C12.4874%209.3935%2013%208.00661%2013%206.5C13%202.91015%2010.0898%203.13835e-07%206.5%200C2.91015%206.3984e-07%20-6.3984e-07%202.91015%200%206.5C-3.13835e-07%2010.0899%202.91015%2013%206.5%2013C8.0066%2013%209.39347%2012.4874%2010.4958%2011.6272ZM11.4%206.5C11.4%209.2062%209.20619%2011.4%206.5%2011.4C3.7938%2011.4%201.6%209.2062%201.6%206.5C1.6%203.7938%203.7938%201.6%206.5%201.6C9.20619%201.6%2011.4%203.7938%2011.4%206.5Z'/%3e%3c/svg%3e", qE = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20clip-path='url(%23clip0_11475_5045)'%3e%3cpath%20d='M7.6903%200C8.29254%200.00694115%208.89242%200.076523%209.48026%200.207622C9.73687%200.26485%209.92878%200.478779%209.95791%200.740074L10.0976%201.99287C10.1608%202.5681%2010.6464%203.00377%2011.2254%203.00438C11.3811%203.00463%2011.535%202.97222%2011.6788%202.90859L12.8281%202.40375C13.0671%202.29875%2013.3463%202.35599%2013.5248%202.54656C14.3553%203.43356%2014.9738%204.49736%2015.3338%205.65793C15.4114%205.90818%2015.3221%206.18015%2015.1112%206.33561L14.0925%207.08645C13.802%207.29995%2013.6303%207.639%2013.6303%207.99958C13.6303%208.36015%2013.802%208.6992%2014.0932%208.91317L15.1127%209.66427C15.3237%209.81971%2015.4131%2010.0917%2015.3355%2010.342C14.9756%2011.5024%2014.3574%2012.5661%2013.5274%2013.4532C13.3491%2013.6438%2013.0701%2013.7012%2012.8311%2013.5965L11.6772%2013.0909C11.3471%2012.9464%2010.9679%2012.9676%2010.6559%2013.1479C10.344%2013.3282%2010.1363%2013.6461%2010.0967%2014.0043L9.95796%2015.257C9.92935%2015.5153%209.74157%2015.7278%209.48874%2015.7879C8.30027%2016.0707%207.06204%2016.0707%205.87356%2015.7879C5.62074%2015.7278%205.43296%2015.5153%205.40435%2015.257L5.26583%2014.0062C5.22514%2013.6487%205.0172%2013.3317%204.70547%2013.152C4.39374%2012.9723%204.01524%2012.9513%203.68621%2013.0949L2.53205%2013.6006C2.29299%2013.7053%202.01386%2013.6479%201.8356%2013.4572C1.00511%2012.569%200.38691%2011.5041%200.0275302%2010.3424C-0.0498761%2010.0922%200.0395596%209.82044%200.250419%209.66509L1.27059%208.91352C1.56117%208.70002%201.73278%208.36097%201.73278%208.0004C1.73278%207.63982%201.56117%207.30077%201.27021%207.087L0.250678%206.33671C0.0395057%206.18131%20-0.0500122%205.90917%200.0276669%205.65875C0.387669%204.49819%201.00619%203.43438%201.8367%202.54738C2.01514%202.35681%202.2944%202.29957%202.53342%202.40457L3.68245%202.90932C4.01307%203.05441%204.39316%203.0325%204.70657%202.8494C5.01863%202.66839%205.22638%202.35014%205.26649%201.99192L5.40604%200.740074C5.43518%200.478647%205.62727%200.264649%205.88404%200.207543C6.47257%200.0766523%207.07309%200.00710051%207.6903%200ZM7.68006%205.53844C6.32059%205.53844%205.21851%206.64051%205.21851%207.99998C5.21851%209.35945%206.32059%2010.4615%207.68006%2010.4615C9.03953%2010.4615%2010.1416%209.35945%2010.1416%207.99998C10.1416%206.64051%209.03953%205.53844%207.68006%205.53844Z'%20fill='%230021A5'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0_11475_5045'%3e%3crect%20width='16'%20height='16'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", YE = "data:image/svg+xml,%3csvg%20width='10'%20height='7'%20viewBox='0%200%2010%207'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M8.55808%200.868984L5.02255%204.40452L1.48699%200.868962L0.35562%202.00033L5.02253%206.66724L9.68945%202.00035L8.55808%200.868984Z'%20fill='%23D2D5D9'/%3e%3c/svg%3e", XE = "data:image/svg+xml,%3csvg%20width='10'%20height='7'%20viewBox='0%200%2010%207'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M5.02255%200.333317L9.68945%205.00022L8.55808%206.13159L5.02255%202.59606L1.48702%206.13159L0.355645%205.00022L5.02255%200.333317Z'%20fill='%23BABCBF'/%3e%3c/svg%3e", xr = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M8%2016C12.4183%2016%2016%2012.4183%2016%208C16%203.58172%2012.4183%203.13124e-07%208%206.99382e-07C3.58172%202.03931e-06%20-2.99299e-06%203.58172%20-2.60673e-06%208C-3.13124e-07%2012.4183%203.58172%2016%208%2016ZM4.3462%208.17149L7.31585%2011.1411L7.45727%2011.283L8.40722%2010.3329L11.9829%206.75723L11.0334%205.80772L7.45743%209.3837L5.2957%207.22198L4.3462%208.17149Z'/%3e%3c/svg%3e", o5 = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M15.2167%200.987644C14.9609%200.770669%2014.559%200.739624%2014.1435%200.906449H14.1428C13.7058%201.0818%201.77211%206.20052%201.2863%206.40965C1.19794%206.44035%200.426245%206.72829%200.505734%207.36966C0.576695%207.94792%201.19692%208.18741%201.27265%208.21505L4.30656%209.25387C4.50784%209.9239%205.24986%2012.3959%205.41395%2012.924C5.5163%2013.2532%205.68313%2013.6858%205.9755%2013.7749C6.23205%2013.8738%206.48723%2013.7834%206.65235%2013.6538L8.50722%2011.9333L11.5016%2014.2685L11.5729%2014.3112C11.7762%2014.4012%2011.971%2014.4463%2012.1569%2014.4463C12.3005%2014.4463%2012.4384%2014.4193%2012.5701%2014.3654C13.0187%2014.1812%2013.1981%2013.7537%2013.2169%2013.7053L15.4535%202.07969C15.59%201.45878%2015.4003%201.14287%2015.2167%200.987644ZM6.98225%209.6694L5.95878%2012.3986L4.93531%208.98708L12.7819%203.18742L6.98225%209.6694Z'%20/%3e%3c/svg%3e", Va = "data:image/svg+xml,%3csvg%20width='32'%20height='32'%20viewBox='0%200%2032%2032'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3crect%20width='32'%20height='32'%20rx='2'%20fill='%23D2D3D9'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M6%2016C6%2010.4772%2010.4772%206%2016%206C21.5228%206%2026%2010.4772%2026%2016C26%2021.5228%2021.5228%2026%2016%2026C10.4772%2026%206%2021.5228%206%2016ZM16%208C11.5817%208%208%2011.5817%208%2016C8%2020.4183%2011.5817%2024%2016%2024C20.4183%2024%2024%2020.4183%2024%2016C24%2011.5817%2020.4183%208%2016%208ZM9%2016C9%2012.134%2012.134%209%2016%209C19.866%209%2023%2012.134%2023%2016C23%2019.866%2019.866%2023%2016%2023C12.134%2023%209%2019.866%209%2016Z'%20fill='white'/%3e%3c/svg%3e", i5 = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M15.266%203.42054C14.7227%203.66148%2014.1388%203.82432%2013.526%203.89756C14.1515%203.52262%2014.6319%202.92893%2014.8581%202.22155C14.2727%202.56868%2013.6244%202.8208%2012.9344%202.95669C12.3817%202.36792%2011.5944%202%2010.7231%202C9.05001%202%207.69358%203.35637%207.69358%205.02936C7.69358%205.26679%207.72043%205.49801%207.77206%205.71972C5.2543%205.59339%203.02209%204.38733%201.52793%202.55453C1.26717%203.00195%201.11777%203.52235%201.11777%204.07752C1.11777%205.12852%201.65264%206.05578%202.46551%206.59902C1.96888%206.5833%201.50179%206.44703%201.09331%206.22013C1.09309%206.23277%201.09309%206.24546%201.09309%206.25821C1.09309%207.726%202.13734%208.95043%203.5232%209.22869C3.26897%209.29793%203.00135%209.33493%202.72503%209.33493C2.52983%209.33493%202.34004%209.31597%202.15511%209.28059C2.54058%2010.4842%203.65936%2011.36%204.985%2011.3845C3.94821%2012.197%202.64196%2012.6813%201.22266%2012.6813C0.978157%2012.6813%200.736999%2012.667%200.5%2012.639C1.84065%2013.4985%203.43305%2014%205.14384%2014C10.716%2014%2013.7631%209.38386%2013.7631%205.38064C13.7631%205.24929%2013.7602%205.11863%2013.7543%204.98874C14.3462%204.56162%2014.8598%204.02805%2015.266%203.42054Z'%20/%3e%3c/svg%3e", a5 = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20clip-path='url(%23clip0_2878_567)'%3e%3cpath%20d='M0.0390096%200.5L6.21643%208.7598L0%2015.4754H1.39907L6.84154%209.59578L11.2389%2015.4754H16L9.47501%206.75096L15.2612%200.5H13.8621L8.8499%205.91498L4.8001%200.5H0.0390096ZM2.09644%201.53056H4.2837L13.9422%2014.4446H11.755L2.09644%201.53056Z'%20fill='white'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0_2878_567'%3e%3crect%20width='16'%20height='16'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", QE = "data:image/svg+xml,%3csvg%20width='20'%20height='20'%20viewBox='0%200%2020%2020'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M10.8176%202.82687L9.99707%203.64922L9.17397%202.82613C7.0753%200.727454%203.67268%200.727453%201.574%202.82613C-0.524669%204.9248%20-0.52467%208.32742%201.574%2010.4261L9.46789%2018.32C9.76073%2018.6128%2010.2355%2018.6128%2010.5283%2018.32L18.4283%2010.4246C20.5223%208.319%2020.5259%204.92593%2018.4269%202.82687C16.3244%200.724378%2012.9201%200.724381%2010.8176%202.82687Z'%20fill='%23FECA00'/%3e%3cmask%20id='mask0_12658_6636'%20style='mask-type:alpha'%20maskUnits='userSpaceOnUse'%20x='0'%20y='1'%20width='20'%20height='18'%3e%3cpath%20d='M10.8176%202.82687L9.99707%203.64922L9.17397%202.82613C7.0753%200.727454%203.67268%200.727453%201.574%202.82613C-0.524669%204.9248%20-0.52467%208.32742%201.574%2010.4261L9.46789%2018.32C9.76073%2018.6128%2010.2355%2018.6128%2010.5283%2018.32L18.4283%2010.4246C20.5223%208.319%2020.5259%204.92593%2018.4269%202.82687C16.3244%200.724378%2012.9201%200.724381%2010.8176%202.82687Z'%20fill='url(%23paint0_linear_12658_6636)'/%3e%3c/mask%3e%3cg%20mask='url(%23mask0_12658_6636)'%3e%3crect%20y='1.25'%20width='20'%20height='7.5'%20fill='url(%23paint1_linear_12658_6636)'/%3e%3c/g%3e%3cdefs%3e%3clinearGradient%20id='paint0_linear_12658_6636'%20x1='10'%20y1='9'%20x2='9.99999'%20y2='18.5396'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23FECE00'/%3e%3cstop%20offset='1'%20stop-color='%23FEBB00'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint1_linear_12658_6636'%20x1='10'%20y1='1.25'%20x2='10'%20y2='8.75'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%2353DFFD'/%3e%3cstop%20offset='1'%20stop-color='%23359FFA'/%3e%3c/linearGradient%3e%3c/defs%3e%3c/svg%3e", JE = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20clip-path='url(%23clip0_4711_40488)'%3e%3cpath%20d='M7.9982%209.53674e-07C9.36526%209.53674e-07%2010.5677%200.865134%2011.0159%202.13364C11.1632%202.55033%2010.9447%203.00748%2010.5281%203.15471C10.1411%203.29142%209.71933%203.11285%209.54316%202.75301L9.50699%202.66682C9.28305%202.03305%208.68168%201.60038%207.9982%201.60038C7.15495%201.60038%206.4641%202.2529%206.40304%203.08056L6.39865%203.19993L6.39862%204.79954L12.5993%204.80031C13.5522%204.80031%2014.3322%205.54062%2014.3956%206.47747L14.3997%206.60074L14.3997%2014.1996C14.3997%2015.1525%2013.6594%2015.9325%2012.7226%2015.9958L12.5993%2016H3.39711C2.44419%2016%201.66418%2015.2597%201.60083%2014.3228L1.59668%2014.1996L1.59668%206.60074C1.59668%205.64782%202.33698%204.86781%203.27384%204.80447L3.39711%204.80031L4.79824%204.79954L4.79827%203.19993C4.79827%201.43266%206.23093%209.53674e-07%207.9982%209.53674e-07ZM7.9982%209.20098C7.33592%209.20098%206.79903%209.73787%206.79903%2010.4002C6.79903%2011.0624%207.33592%2011.5993%207.9982%2011.5993C8.66049%2011.5993%209.19738%2011.0624%209.19738%2010.4002C9.19738%209.73787%208.66049%209.20098%207.9982%209.20098Z'%20fill='%2331DE91'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0_4711_40488'%3e%3crect%20width='16'%20height='16'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", eM = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20clip-path='url(%23clip0_9_444)'%3e%3cpath%20d='M13.0025%209.59794C13.9963%209.59794%2014.8019%2010.4036%2014.8019%2011.3974V12.1323C14.8019%2012.591%2014.6585%2013.0383%2014.3917%2013.4116C13.1548%2015.1425%2011.135%2016%208.3983%2016C5.66104%2016%203.64231%2015.1421%202.40837%2013.4103C2.14275%2013.0376%202%2012.5912%202%2012.1335V11.3974C2%2010.4036%202.80563%209.59794%203.79942%209.59794H13.0025ZM8.3983%200C10.6078%200%2012.399%201.79118%2012.399%204.00071C12.399%206.21024%2010.6078%208.00142%208.3983%208.00142C6.18877%208.00142%204.39759%206.21024%204.39759%204.00071C4.39759%201.79118%206.18877%200%208.3983%200Z'%20fill='%230021A5'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0_9_444'%3e%3crect%20width='16'%20height='16'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", tM = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20clip-path='url(%23clip0)'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M8.04545%2016C3.68182%2014.0561%201.5%2012.1167%201.5%2010.1818L1.5%202.90909C1.5%202.18182%201.86364%202.18182%202.95455%201.45455C3.07221%201.3761%205.54597%200%208.04545%200C10.2238%200%2012.0455%200.727273%2013.1364%201.45455C14.2273%202.18182%2014.5909%202.18182%2014.5909%202.90909C14.6101%203.12096%2014.5909%209.09091%2014.5909%2010.1818C14.5909%2012.1212%2012.4091%2014.0606%208.04545%2016ZM7.31815%208.42606L10.4403%205.30396L11.4688%206.33247L7.31815%2010.4831L4.62207%207.78702L5.65059%206.7585L7.31815%208.42606Z'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0'%3e%3crect%20width='16'%20height='16'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", nM = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20clip-path='url(%23clip0)'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M0.353553%209.54586C0.158291%209.74112%200.158291%2010.0577%200.353554%2010.253L4.59619%2014.4956C4.79146%2014.6909%205.10804%2014.6909%205.3033%2014.4956L6.01041%2013.7885C6.20567%2013.5932%206.20567%2013.2767%206.01041%2013.0814L1.76777%208.83875C1.5725%208.64349%201.25592%208.64349%201.06066%208.83875L0.353553%209.54586ZM8.83883%202.47479L2.47487%208.83875L6.01041%2012.3743L8.62656%209.75813L14.2834%2015.415L15.4148%2014.2836L9.75794%208.62676L12.3744%206.01033L8.83883%202.47479ZM8.83883%201.76769C8.64357%201.57242%208.64357%201.25584%208.83883%201.06058L9.54594%200.353473C9.7412%200.158211%2010.0578%200.158211%2010.253%200.353473L14.4957%204.59611C14.691%204.79138%2014.691%205.10796%2014.4957%205.30322L13.7886%206.01033C13.5933%206.20559%2013.2767%206.20559%2013.0815%206.01033L8.83883%201.76769Z'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0'%3e%3crect%20width='16'%20height='16'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", rM = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20clip-path='url(%23clip0)'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M0.454139%209.64645C0.258877%209.84171%200.258877%2010.1583%200.454139%2010.3536L4.69678%2014.5962C4.89204%2014.7915%205.20862%2014.7915%205.40389%2014.5962L6.11099%2013.8891C6.30626%2013.6938%206.30626%2013.3772%206.11099%2013.182L1.86835%208.93934C1.67309%208.74408%201.35651%208.74408%201.16125%208.93934L0.454139%209.64645ZM8.93942%202.57538L2.57546%208.93934L6.11099%2012.4749L8.72715%209.85872L14.384%2015.5156L15.5154%2014.3842L9.85852%208.72735L12.475%206.11091L8.93942%202.57538ZM8.93942%201.86827C8.74416%201.67301%208.74416%201.35643%208.93942%201.16117L9.64653%200.454059C9.84179%200.258797%2010.1584%200.258796%2010.3536%200.454059L14.5963%204.6967C14.7915%204.89196%2014.7915%205.20854%2014.5963%205.40381L13.8892%206.11091C13.6939%206.30617%2013.3773%206.30617%2013.1821%206.11091L8.93942%201.86827Z'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0'%3e%3crect%20width='16'%20height='16'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", oM = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20clip-path='url(%23clip0)'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M2.99207%203.63636H5.09091V5.09091H0.727273V0.720881H2.18182V2.36833C3.80878%200.662224%205.663%200%208%200C12.4183%200%2016%203.58172%2016%208C16%2012.4183%2012.4183%2016%208%2016C3.58172%2016%200%2012.4183%200%208H1.45455C1.45455%2011.615%204.38505%2014.5455%208%2014.5455C11.615%2014.5455%2014.5455%2011.615%2014.5455%208C14.5455%204.38505%2011.615%201.45455%208%201.45455C5.93397%201.45455%204.39611%202.03009%202.99207%203.63636Z'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M8.45455%207.63636H11.3636V9.09091H7V4H8.45455V7.63636Z'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0'%3e%3crect%20width='16'%20height='16'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", iM = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cmask%20id='path-1-inside-1'%20fill='white'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M8.04545%2016C3.68182%2014.0561%201.5%2012.1167%201.5%2010.1818V2.90909C1.5%202.18182%201.86364%202.18182%202.95455%201.45455C3.07221%201.3761%205.54597%200%208.04545%200C10.2238%200%2012.0455%200.727273%2013.1364%201.45455C14.2273%202.18182%2014.5909%202.18182%2014.5909%202.90909C14.6101%203.12096%2014.5909%209.09091%2014.5909%2010.1818C14.5909%2012.1212%2012.4091%2014.0606%208.04545%2016Z'/%3e%3c/mask%3e%3cpath%20d='M8.04545%2016L7.39436%2017.4615L8.04469%2017.7512L8.69528%2017.4621L8.04545%2016ZM2.95455%201.45455L3.84207%202.78583L2.95455%201.45455ZM14.5909%202.90909H12.9909V2.98153L12.9975%203.05367L14.5909%202.90909ZM14.5909%2010.1818H12.9909H14.5909ZM8.69655%2014.5385C6.58223%2013.5966%205.11437%2012.705%204.19935%2011.8916C3.27547%2011.0704%203.1%2010.5016%203.1%2010.1818H-0.1C-0.1%2011.7969%200.815443%2013.1652%202.07338%2014.2834C3.34018%2015.4094%205.14505%2016.4595%207.39436%2017.4615L8.69655%2014.5385ZM3.1%2010.1818V2.90909H-0.1V10.1818H3.1ZM3.1%202.90909C3.1%202.85035%203.10935%202.96404%203.03294%203.13386C2.94838%203.32177%202.83149%203.42018%202.81769%203.43121C2.81663%203.43206%202.83318%203.41892%202.88465%203.38558C2.93655%203.35197%203.00118%203.31234%203.09633%203.25468C3.27933%203.14377%203.53597%202.98989%203.84207%202.78583L2.06703%200.123265C1.82767%200.282838%201.62976%200.401683%201.43776%200.518047C1.27249%200.618213%201.02919%200.764014%200.81867%200.932428C0.577606%201.12528%200.301621%201.40551%200.114789%201.82069C-0.0638995%202.21778%20-0.1%202.60419%20-0.1%202.90909H3.1ZM3.84207%202.78583C3.76643%202.83625%204.29376%202.52335%205.16756%202.19638C6.02381%201.87598%207.06419%201.6%208.04545%201.6L8.04545%20-1.6C6.52723%20-1.6%205.08099%20-1.18793%204.04608%20-0.800668C3.02871%20-0.419974%202.26033%20-0.0056029%202.06703%200.123265L3.84207%202.78583ZM8.04545%201.6C9.88229%201.6%2011.3986%202.21898%2012.2488%202.78583L14.0239%200.123265C12.6923%20-0.764437%2010.5653%20-1.6%208.04545%20-1.6L8.04545%201.6ZM12.2488%202.78583C12.5549%202.98989%2012.8116%203.14377%2012.9946%203.25468C13.0897%203.31234%2013.1544%203.35197%2013.2063%203.38558C13.2577%203.41892%2013.2743%203.43206%2013.2732%203.43121C13.2594%203.42018%2013.1425%203.32177%2013.058%203.13386C12.9816%202.96404%2012.9909%202.85035%2012.9909%202.90909H16.1909C16.1909%202.60419%2016.1548%202.21778%2015.9761%201.82069C15.7893%201.40551%2015.5133%201.12528%2015.2722%200.932428C15.0617%200.764014%2014.8184%200.618213%2014.6531%200.518047C14.4611%200.401683%2014.2632%200.282838%2014.0239%200.123265L12.2488%202.78583ZM12.9975%203.05367C12.992%202.99374%2012.9948%203.01208%2012.9965%203.249C12.9978%203.43011%2012.9986%203.68141%2012.999%203.9838C12.9999%204.58786%2012.9993%205.38611%2012.9981%206.21349C12.9957%207.86392%2012.9909%209.63543%2012.9909%2010.1818H16.1909C16.1909%209.6373%2016.1957%207.87838%2016.1981%206.21814C16.1993%205.39018%2016.1999%204.58804%2016.199%203.97905C16.1986%203.67492%2016.1977%203.41653%2016.1964%203.22635C16.1954%203.09198%2016.1946%202.87741%2016.1844%202.76451L12.9975%203.05367ZM12.9909%2010.1818C12.9909%2010.5048%2012.8144%2011.0748%2011.8916%2011.8951C10.977%2012.708%209.50968%2013.5983%207.39563%2014.5379L8.69528%2017.4621C10.9449%2016.4623%2012.7503%2015.4132%2014.0175%2014.2868C15.2765%2013.1677%2016.1909%2011.7982%2016.1909%2010.1818H12.9909Z'%20mask='url(%23path-1-inside-1)'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M7.31815%208.42606L10.4403%205.30396L11.4688%206.33247L7.31815%2010.4831L4.62207%207.78702L5.65059%206.7585L7.31815%208.42606Z'/%3e%3c/svg%3e", aM = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20clip-path='url(%23clip0)'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M2.81463%2013.1855C2.19849%2012.5694%202.02173%2011.6295%202.21495%2010.3964C1.20633%209.661%200.666748%208.87144%200.666748%208.00008C0.666748%207.12873%201.20633%206.33916%202.21495%205.6038C2.02173%204.37063%202.19849%203.43077%202.81463%202.81463C3.43077%202.19849%204.37063%202.02173%205.6038%202.21495C6.33916%201.20633%207.12873%200.666748%208.00008%200.666748C8.87144%200.666748%209.661%201.20633%2010.3964%202.21495C11.6295%202.02173%2012.5694%202.19849%2013.1855%202.81463C13.8017%203.43077%2013.9784%204.37063%2013.7852%205.6038C14.7938%206.33916%2015.3334%207.12873%2015.3334%208.00008C15.3334%208.87144%2014.7938%209.661%2013.7852%2010.3964C13.9784%2011.6295%2013.8017%2012.5694%2013.1855%2013.1855C12.5694%2013.8017%2011.6295%2013.9784%2010.3964%2013.7852C9.661%2014.7938%208.87144%2015.3334%208.00008%2015.3334C7.12873%2015.3334%206.33916%2014.7938%205.6038%2013.7852C4.37063%2013.9784%203.43077%2013.8017%202.81463%2013.1855ZM7.33347%208.39049L10.1954%205.52856L11.1382%206.47137L7.33347%2010.2761L4.86206%207.80471L5.80487%206.8619L7.33347%208.39049Z'%20fill='%23536ED9'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0'%3e%3crect%20width='16'%20height='16'%20fill='white'%20transform='translate(16%2016)%20rotate(-180)'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", s5 = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M10.4996%201.43824L15.5943%2010.1476C16.1245%2011.0438%2016.1359%2012.1548%2015.6243%2013.0618C15.112%2013.9698%2014.1546%2014.5337%2013.1003%2014.544L2.89116%2014.5439C1.84773%2014.5354%200.888457%2013.9698%200.37614%2013.061C-0.135752%2012.1529%20-0.123797%2011.0394%200.404683%2010.1508L5.50126%201.43828C6.0191%200.546865%206.97275%20-0.00120619%208.00383%205.89964e-07C9.03481%200.00120724%209.98812%200.55155%2010.4996%201.43824ZM8.73051%204.36255L7.27551%204.36255L7.27551%209.45336L8.73051%209.45336L8.73051%204.36255ZM8.72831%2010.9077C8.72831%2011.3093%208.4026%2011.6349%208.00081%2011.6349C7.59903%2011.6349%207.27332%2011.3093%207.27332%2010.9077C7.27332%2010.506%207.59903%2010.1804%208.00081%2010.1804C8.4026%2010.1804%208.72831%2010.506%208.72831%2010.9077Z'%20fill='%23F1BF0B'/%3e%3c/svg%3e", sM = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M9.84239%202.69128V1L14.9999%201V6.04246H13.286V3.92409L8.78942%208.42064L7.55658%207.18779L12.0532%202.69128L9.84239%202.69128ZM14.0194%2014.7963L14.0194%206.99373H12.3054L12.3054%2013.105L2.71569%2013.105L2.71569%203.64255L8.86185%203.64255V1.95127L1%201.95127L1%2014.7963L14.0194%2014.7963Z'%20fill='%23BABCBF'/%3e%3c/svg%3e", c5 = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20clip-path='url(%23clip0_2878_561)'%3e%3cpath%20d='M5.52545%2011.6008H10.4794C9.98334%2014.2183%208.99007%2016%208.00241%2016C7.04467%2016%206.08167%2014.3246%205.5719%2011.8364L5.52545%2011.6008H10.4794H5.52545ZM0.854008%2011.6009L4.29902%2011.6007C4.59088%2013.2668%205.08558%2014.6842%205.73298%2015.6761C3.68241%2015.0705%201.97524%2013.6665%200.971106%2011.8241L0.854008%2011.6009ZM11.7058%2011.6007L15.1508%2011.6009C14.1656%2013.5529%2012.4044%2015.0463%2010.2726%2015.6758C10.8764%2014.7496%2011.3474%2013.4534%2011.6448%2011.9305L11.7058%2011.6007L15.1508%2011.6009L11.7058%2011.6007ZM11.9482%206.40002L15.8447%206.39953C15.9497%206.91666%2016.0048%207.4519%2016.0048%208C16.0048%208.83638%2015.8765%209.64279%2015.6385%2010.4007H11.8758C11.9601%209.63447%2012.0042%208.82948%2012.0042%208C12.0042%207.63649%2011.9958%207.27768%2011.9791%206.92479L11.9482%206.40002L15.8447%206.39953L11.9482%206.40002ZM0.160074%206.39953L4.05666%206.40002C4.01966%206.92005%204.00058%207.45473%204.00058%208C4.00058%208.66359%204.02884%209.3115%204.08327%209.93641L4.12897%2010.4007H0.366322C0.128311%209.64279%200%208.83638%200%208C0%207.4519%200.0551039%206.91666%200.160074%206.39953ZM5.2624%206.39956H10.7424C10.7826%206.91615%2010.8041%207.4513%2010.8041%208C10.8041%208.67021%2010.7721%209.32022%2010.713%209.94087L10.6636%2010.4007H5.34118C5.25073%209.64396%205.20076%208.83777%205.20076%208C5.20076%207.58848%205.21282%207.18457%205.23581%206.79041L5.2624%206.39956H10.7424H5.2624ZM10.3582%200.460157L10.2718%200.323955C12.6868%201.03684%2014.6263%202.85839%2015.501%205.19933L11.8278%205.19956C11.5753%203.26574%2011.0625%201.60495%2010.3582%200.460157L10.2718%200.323955L10.3582%200.460157ZM5.63548%200.353412L5.73292%200.323985C5.02821%201.40375%204.50445%202.98767%204.22628%204.84764L4.17702%205.19956L0.503775%205.19933C1.36667%202.88998%203.26583%201.08609%205.63548%200.353412L5.73292%200.323985L5.63548%200.353412ZM8.00241%200C9.0576%200%2010.1192%202.0337%2010.574%204.94748L10.6114%205.19936H5.39337C5.82496%202.15157%206.91707%200%208.00241%200Z'%20fill='white'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0_2878_561'%3e%3crect%20width='16'%20height='16'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", l5 = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20clip-path='url(%23clip0)'%3e%3cpath%20d='M5.91304%201C2.65217%201%200%203.26223%200%206.04348C0%207.52853%200.716033%208.86413%202.0231%209.83152L1.10598%2012.5842L3.97418%2010.8084C4.77038%2011.0584%205.74185%2011.1467%206.67935%2011.0435C7.44022%2012.5163%209.15897%2013.5217%2011.1304%2013.5217C11.7296%2013.5217%2012.284%2013.409%2012.7989%2013.2554L15.1807%2014.5883L14.5163%2012.3098C15.413%2011.5652%2016%2010.5285%2016%209.34783C16%207.1875%2014.1209%205.46467%2011.7391%205.2106C11.2717%202.79212%208.82337%201%205.91304%201ZM3.82609%203.78261C4.20924%203.78261%204.52174%204.09511%204.52174%204.47826C4.52174%204.86141%204.20924%205.17391%203.82609%205.17391C3.44293%205.17391%203.13043%204.86141%203.13043%204.47826C3.13043%204.09511%203.44293%203.78261%203.82609%203.78261ZM8%203.78261C8.38315%203.78261%208.69565%204.09511%208.69565%204.47826C8.69565%204.86141%208.38315%205.17391%208%205.17391C7.61685%205.17391%207.30435%204.86141%207.30435%204.47826C7.30435%204.09511%207.61685%203.78261%208%203.78261ZM11.1304%205.86957C13.4769%205.86957%2015.3043%207.44701%2015.3043%209.34783C15.3043%2010.3764%2014.7799%2011.2785%2013.9144%2011.9198L13.7201%2012.0652L14.0367%2013.1508L12.9062%2012.5163L12.7595%2012.5652C12.2731%2012.7283%2011.7174%2012.8261%2011.1304%2012.8261C8.78397%2012.8261%206.95652%2011.2486%206.95652%209.34783C6.95652%207.44701%208.78397%205.86957%2011.1304%205.86957ZM9.56522%207.95652C9.28668%207.95652%209.04348%208.19973%209.04348%208.47826C9.04348%208.75679%209.28668%209%209.56522%209C9.84375%209%2010.087%208.75679%2010.087%208.47826C10.087%208.19973%209.84375%207.95652%209.56522%207.95652ZM12.6957%207.95652C12.4171%207.95652%2012.1739%208.19973%2012.1739%208.47826C12.1739%208.75679%2012.4171%209%2012.6957%209C12.9742%209%2013.2174%208.75679%2013.2174%208.47826C13.2174%208.19973%2012.9742%207.95652%2012.6957%207.95652Z'%20/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0'%3e%3crect%20width='16'%20height='16'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", u5 = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20clip-path='url(%23clip0)'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M13.9651%2013.2098C14.8029%2013.0935%2015.4811%2012.4727%2015.6407%2011.6582C15.8004%2010.7662%2015.96%209.44727%2016%207.81818C16%206.18909%2015.8004%204.87018%2015.6407%203.97818C15.4815%203.16364%2014.8029%202.54291%2013.9651%202.42655C12.6084%202.23273%2010.4538%202%207.98%202C5.50618%202%203.31164%202.23273%201.99491%202.42655C1.15709%202.54291%200.478909%203.16364%200.319273%203.97818C0.159636%204.87018%200%206.18909%200%207.81818C0%209.44727%200.159636%2010.7662%200.319273%2011.6582C0.478545%2012.4727%201.15709%2013.0935%201.99491%2013.2098C3.35164%2013.4036%205.54618%2013.6364%207.98%2013.6364C10.4538%2013.6364%2012.6484%2013.4036%2013.9651%2013.2098ZM6.18182%205.06651V10.5701C6.18182%2010.8407%206.48291%2011.0018%206.708%2010.8523L10.836%208.10033C11.0371%207.96615%2011.0371%207.67088%2010.836%207.53706L6.708%204.78506C6.48291%204.63488%206.18182%204.79633%206.18182%205.06651Z'%20/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0'%3e%3crect%20width='16'%20height='16'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", cM = "data:image/svg+xml,%3csvg%20width='22'%20height='16'%20viewBox='0%200%2022%2016%20'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20filter='url(%23filter0_d_5985_49497)'%3e%3cmask%20id='mask0_5985_49497'%20style='mask-type:alpha'%20maskUnits='userSpaceOnUse'%20x='3'%20y='2'%20width='16'%20height='12'%3e%3crect%20x='3'%20y='2'%20width='16'%20height='12'%20fill='white'/%3e%3c/mask%3e%3cg%20mask='url(%23mask0_5985_49497)'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M3%202V14H19V2H3Z'%20fill='%23AF0100'/%3e%3cmask%20id='mask1_5985_49497'%20style='mask-type:alpha'%20maskUnits='userSpaceOnUse'%20x='3'%20y='2'%20width='16'%20height='12'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M3%202V14H19V2H3Z'%20fill='white'/%3e%3c/mask%3e%3cg%20mask='url(%23mask1_5985_49497)'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M3%202V6H19V2H3Z'%20fill='%233CA5D9'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M3%2010V14H19V10H3Z'%20fill='%2373BE4A'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M11.581%209.45333C10.9075%209.29804%2010.3805%208.76856%2010.3875%207.9916C10.394%207.2643%2010.8632%206.64905%2011.6039%206.48185C12.3446%206.31465%2012.9962%206.66724%2012.9962%206.66724C12.7921%206.21328%2012.0814%205.89496%2011.4984%205.89649C10.4133%205.89934%209.2556%206.72775%209.24422%207.9928C9.23242%209.30432%2010.4806%2010.0499%2011.5792%2010.047C12.4598%2010.0447%2012.8782%209.47795%2012.965%209.23694C12.965%209.23694%2012.2545%209.60862%2011.581%209.45333ZM12.009%208.71035L12.5968%208.30133L13.1846%208.71035L12.9772%208.02494L13.5479%207.59231L12.8319%207.57772L12.5968%206.90133L12.3617%207.57772L11.6457%207.59231L12.2164%208.02494L12.009%208.71035Z'%20fill='%23F7FCFF'/%3e%3c/g%3e%3c/g%3e%3crect%20x='3'%20y='2'%20width='16'%20height='12'%20fill='url(%23paint0_linear_5985_49497)'%20style='mix-blend-mode:overlay'/%3e%3c/g%3e%3cdefs%3e%3cfilter%20id='filter0_d_5985_49497'%20x='0'%20y='1'%20width='22'%20height='18'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeFlood%20flood-opacity='0'%20result='BackgroundImageFix'/%3e%3cfeColorMatrix%20in='SourceAlpha'%20type='matrix'%20values='0%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%20127%200'%20result='hardAlpha'/%3e%3cfeOffset%20dy='2'/%3e%3cfeGaussianBlur%20stdDeviation='1.5'/%3e%3cfeColorMatrix%20type='matrix'%20values='0%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200.1%200'/%3e%3cfeBlend%20mode='normal'%20in2='BackgroundImageFix'%20result='effect1_dropShadow_5985_49497'/%3e%3cfeBlend%20mode='normal'%20in='SourceGraphic'%20in2='effect1_dropShadow_5985_49497'%20result='shape'/%3e%3c/filter%3e%3clinearGradient%20id='paint0_linear_5985_49497'%20x1='11'%20y1='2'%20x2='11'%20y2='14'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='white'%20stop-opacity='0.7'/%3e%3cstop%20offset='1'%20stop-opacity='0.3'/%3e%3c/linearGradient%3e%3c/defs%3e%3c/svg%3e", lM = "data:image/svg+xml,%3csvg%20width='22'%20height='16'%20viewBox='0%200%2022%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20filter='url(%23filter0_d)'%3e%3cmask%20id='mask0'%20mask-type='alpha'%20maskUnits='userSpaceOnUse'%20x='3'%20y='2'%20width='16'%20height='12'%3e%3crect%20x='3'%20y='2'%20width='16'%20height='12'%20fill='white'/%3e%3c/mask%3e%3cg%20mask='url(%23mask0)'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M3%202H19V14H3V2Z'%20fill='%23E31D1C'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M3%203V4H19V3H3ZM3%205V6H19V5H3ZM3%208V7H19V8H3ZM3%209V10H19V9H3ZM3%2012V11H19V12H3ZM3%2014V13H19V14H3Z'%20fill='%23F7FCFF'/%3e%3crect%20x='3'%20y='2'%20width='9'%20height='7'%20fill='%232E42A5'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M4.04005%204.17375L4.56997%203.80462L4.98103%204.10055H4.74829L5.21896%204.51685L5.05999%205.10055H4.811L4.56923%204.56445L4.36305%205.10055H3.74829L4.21896%205.51685L4.04005%206.17375L4.56997%205.80462L4.98103%206.10055H4.74829L5.21896%206.51685L5.05999%207.10055H4.811L4.56923%206.56445L4.36305%207.10055H3.74829L4.21896%207.51685L4.04005%208.17375L4.56997%207.80462L5.08271%208.17375L4.92329%207.51685L5.33506%207.10055H5.14514L5.56997%206.80462L5.98103%207.10055H5.74829L6.21896%207.51685L6.04005%208.17375L6.56997%207.80462L7.08271%208.17375L6.92329%207.51685L7.33506%207.10055H7.14514L7.56997%206.80462L7.98103%207.10055H7.74829L8.21896%207.51685L8.04005%208.17375L8.56997%207.80462L9.08271%208.17375L8.92329%207.51685L9.33506%207.10055H9.14514L9.56997%206.80462L9.98103%207.10055H9.74829L10.219%207.51685L10.0401%208.17375L10.57%207.80462L11.0827%208.17375L10.9233%207.51685L11.3351%207.10055H10.811L10.5692%206.56445L10.363%207.10055H10.0649L9.92329%206.51685L10.3351%206.10055H10.1451L10.57%205.80462L11.0827%206.17375L10.9233%205.51685L11.3351%205.10055H10.811L10.5692%204.56445L10.363%205.10055H10.0649L9.92329%204.51685L10.3351%204.10055H10.1451L10.57%203.80462L11.0827%204.17375L10.9233%203.51685L11.3351%203.10055H10.811L10.5692%202.56445L10.363%203.10055H9.74829L10.219%203.51685L10.06%204.10055H9.811L9.56923%203.56445L9.36305%204.10055H9.06494L8.92329%203.51685L9.33506%203.10055H8.811L8.56923%202.56445L8.36305%203.10055H7.74829L8.21896%203.51685L8.05999%204.10055H7.811L7.56923%203.56445L7.36305%204.10055H7.06494L6.92329%203.51685L7.33506%203.10055H6.811L6.56923%202.56445L6.36305%203.10055H5.74829L6.21896%203.51685L6.05999%204.10055H5.811L5.56923%203.56445L5.36305%204.10055H5.06494L4.92329%203.51685L5.33506%203.10055H4.811L4.56923%202.56445L4.36305%203.10055H3.74829L4.21896%203.51685L4.04005%204.17375ZM10.06%206.10055L10.219%205.51685L9.74829%205.10055H9.98103L9.56997%204.80462L9.14514%205.10055H9.33506L8.92329%205.51685L9.06494%206.10055H9.36305L9.56923%205.56445L9.811%206.10055H10.06ZM8.98103%206.10055L8.56997%205.80462L8.14514%206.10055H8.33506L7.92329%206.51685L8.06494%207.10055H8.36305L8.56923%206.56445L8.811%207.10055H9.05999L9.21896%206.51685L8.74829%206.10055H8.98103ZM7.21896%206.51685L7.05999%207.10055H6.811L6.56923%206.56445L6.36305%207.10055H6.06494L5.92329%206.51685L6.33506%206.10055H6.14514L6.56997%205.80462L6.98103%206.10055H6.74829L7.21896%206.51685ZM7.36305%206.10055H7.06494L6.92329%205.51685L7.33506%205.10055H7.14514L7.56997%204.80462L7.98103%205.10055H7.74829L8.21896%205.51685L8.05999%206.10055H7.811L7.56923%205.56445L7.36305%206.10055ZM6.05999%206.10055L6.21896%205.51685L5.74829%205.10055H5.98103L5.56997%204.80462L5.14514%205.10055H5.33506L4.92329%205.51685L5.06494%206.10055H5.36305L5.56923%205.56445L5.811%206.10055H6.05999ZM9.21896%204.51685L9.05999%205.10055H8.811L8.56923%204.56445L8.36305%205.10055H8.06494L7.92329%204.51685L8.33506%204.10055H8.14514L8.56997%203.80462L8.98103%204.10055H8.74829L9.21896%204.51685ZM6.98103%204.10055L6.56997%203.80462L6.14514%204.10055H6.33506L5.92329%204.51685L6.06494%205.10055H6.36305L6.56923%204.56445L6.811%205.10055H7.05999L7.21896%204.51685L6.74829%204.10055H6.98103Z'%20fill='%23F7FCFF'/%3e%3c/g%3e%3crect%20x='3'%20y='2'%20width='16'%20height='12'%20fill='url(%23paint0_linear)'%20style='mix-blend-mode:overlay'/%3e%3c/g%3e%3cdefs%3e%3cfilter%20id='filter0_d'%20x='0'%20y='1'%20width='22'%20height='18'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeFlood%20flood-opacity='0'%20result='BackgroundImageFix'/%3e%3cfeColorMatrix%20in='SourceAlpha'%20type='matrix'%20values='0%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%20127%200'/%3e%3cfeOffset%20dy='2'/%3e%3cfeGaussianBlur%20stdDeviation='1.5'/%3e%3cfeColorMatrix%20type='matrix'%20values='0%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200.1%200'/%3e%3cfeBlend%20mode='normal'%20in2='BackgroundImageFix'%20result='effect1_dropShadow'/%3e%3cfeBlend%20mode='normal'%20in='SourceGraphic'%20in2='effect1_dropShadow'%20result='shape'/%3e%3c/filter%3e%3clinearGradient%20id='paint0_linear'%20x1='11'%20y1='2'%20x2='11'%20y2='14'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='white'%20stop-opacity='0.7'/%3e%3cstop%20offset='1'%20stop-opacity='0.3'/%3e%3c/linearGradient%3e%3c/defs%3e%3c/svg%3e", uM = "data:image/svg+xml,%3csvg%20width='22'%20height='16'%20viewBox='0%200%2022%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20filter='url(%23filter0_d_5985_49731)'%3e%3cg%20clip-path='url(%23clip0_5985_49731)'%3e%3cmask%20id='mask0_5985_49731'%20style='mask-type:alpha'%20maskUnits='userSpaceOnUse'%20x='1'%20y='0'%20width='20'%20height='15'%3e%3crect%20x='1'%20width='20'%20height='15'%20fill='white'/%3e%3c/mask%3e%3cg%20mask='url(%23mask0_5985_49731)'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M1%200V15H21V0H1Z'%20fill='%23FFB400'/%3e%3cmask%20id='mask1_5985_49731'%20style='mask-type:alpha'%20maskUnits='userSpaceOnUse'%20x='1'%20y='0'%20width='20'%20height='15'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M1%200V15H21V0H1Z'%20fill='white'/%3e%3c/mask%3e%3cg%20mask='url(%23mask1_5985_49731)'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M1%200V3.75H21V0H1Z'%20fill='%23C51918'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M1%2011.25V15H21V11.25H1Z'%20fill='%23C51918'/%3e%3crect%20x='4.12891'%20y='6.41992'%20width='0.7'%20height='3.64'%20fill='%23F1F9FF'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M5.10961%205.79004H3.84961V6.14004H4.05961V6.42004H4.89961V6.14004H5.10961V5.79004Z'%20fill='%23C88A02'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M4.89961%2010.2697H5.10961V10.6197H3.84961V10.2697H4.05961V9.98975H4.89961V10.2697Z'%20fill='%23C88A02'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M4.48023%205.85984C4.63257%205.85984%204.64805%205.80248%204.73792%205.71681C4.80771%205.65029%204.97023%205.56778%204.97023%205.47484C4.97023%205.26221%204.75085%205.08984%204.48023%205.08984C4.20961%205.08984%203.99023%205.26221%203.99023%205.47484C3.99023%205.57839%204.10216%205.64762%204.18679%205.71681C4.27595%205.78971%204.3414%205.85984%204.48023%205.85984Z'%20fill='%23AD1619'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M3.84961%2010.6196H5.10961V11.1796C5.10961%2011.1796%204.95211%2011.1096%204.79461%2011.1096C4.63711%2011.1096%204.47961%2011.1796%204.47961%2011.1796C4.47961%2011.1796%204.32211%2011.1096%204.16461%2011.1096C4.00711%2011.1096%203.84961%2011.1796%203.84961%2011.1796V10.6196Z'%20fill='%23005BBF'/%3e%3cmask%20id='mask2_5985_49731'%20style='mask-type:alpha'%20maskUnits='userSpaceOnUse'%20x='3'%20y='10'%20width='3'%20height='2'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M3.84961%2010.6196H5.10961V11.1796C5.10961%2011.1796%204.95211%2011.1096%204.79461%2011.1096C4.63711%2011.1096%204.47961%2011.1796%204.47961%2011.1796C4.47961%2011.1796%204.32211%2011.1096%204.16461%2011.1096C4.00711%2011.1096%203.84961%2011.1796%203.84961%2011.1796V10.6196Z'%20fill='white'/%3e%3c/mask%3e%3cg%20mask='url(%23mask2_5985_49731)'%3e%3cpath%20d='M3.83805%2011.0697L3.81055%2011.0026C3.92403%2010.9521%204.03792%2010.9268%204.15199%2010.9268C4.22568%2010.9268%204.26416%2010.937%204.32958%2010.9661C4.38705%2010.9917%204.41683%2010.9997%204.47968%2010.9997C4.54252%2010.9997%204.57231%2010.9917%204.62977%2010.9661C4.69519%2010.937%204.73367%2010.9268%204.80737%2010.9268C4.92143%2010.9268%205.03532%2010.9521%205.14881%2011.0026L5.1213%2011.0697C5.01633%2011.0229%204.91176%2010.9997%204.80737%2010.9997C4.74452%2010.9997%204.71473%2011.0076%204.65727%2011.0332C4.59185%2011.0623%204.55337%2011.0726%204.47968%2011.0726C4.40598%2011.0726%204.3675%2011.0623%204.30208%2011.0332C4.24462%2011.0076%204.21483%2010.9997%204.15199%2010.9997C4.04759%2010.9997%203.94302%2011.0229%203.83805%2011.0697Z'%20fill='white'/%3e%3cpath%20d='M3.83805%2010.8597L3.81055%2010.7926C3.92403%2010.7421%204.03792%2010.7168%204.15199%2010.7168C4.22568%2010.7168%204.26416%2010.7271%204.32958%2010.7562C4.38705%2010.7818%204.41683%2010.7897%204.47968%2010.7897C4.54252%2010.7897%204.57231%2010.7818%204.62977%2010.7562C4.69519%2010.7271%204.73367%2010.7168%204.80737%2010.7168C4.92143%2010.7168%205.03532%2010.7421%205.14881%2010.7926L5.1213%2010.8597C5.01633%2010.813%204.91176%2010.7897%204.80737%2010.7897C4.74452%2010.7897%204.71473%2010.7977%204.65727%2010.8232C4.59185%2010.8524%204.55337%2010.8626%204.47968%2010.8626C4.40598%2010.8626%204.3675%2010.8524%204.30208%2010.8232C4.24462%2010.7977%204.21483%2010.7897%204.15199%2010.7897C4.04759%2010.7897%203.94302%2010.813%203.83805%2010.8597Z'%20fill='white'/%3e%3c/g%3e%3crect%20x='10.9902'%20y='6.41992'%20width='0.7'%20height='3.64'%20fill='%23F1F9FF'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M11.969%205.79004H10.709V6.14004H10.919V6.42004H11.759V6.14004H11.969V5.79004Z'%20fill='%23C88A02'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M11.759%2010.2697H11.969V10.6197H10.709V10.2697H10.919V9.98975H11.759V10.2697Z'%20fill='%23C88A02'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M11.3396%205.85984C11.4919%205.85984%2011.5074%205.80248%2011.5973%205.71681C11.6671%205.65029%2011.8296%205.56778%2011.8296%205.47484C11.8296%205.26221%2011.6102%205.08984%2011.3396%205.08984C11.069%205.08984%2010.8496%205.26221%2010.8496%205.47484C10.8496%205.57839%2010.9615%205.64762%2011.0462%205.71681C11.1353%205.78971%2011.2008%205.85984%2011.3396%205.85984Z'%20fill='%23AD1619'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M10.709%2010.6196H11.969V11.1796C11.969%2011.1796%2011.8115%2011.1096%2011.654%2011.1096C11.4965%2011.1096%2011.339%2011.1796%2011.339%2011.1796C11.339%2011.1796%2011.1815%2011.1096%2011.024%2011.1096C10.8665%2011.1096%2010.709%2011.1796%2010.709%2011.1796V10.6196Z'%20fill='%23005BBF'/%3e%3cmask%20id='mask3_5985_49731'%20style='mask-type:alpha'%20maskUnits='userSpaceOnUse'%20x='10'%20y='10'%20width='2'%20height='2'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M10.709%2010.6196H11.969V11.1796C11.969%2011.1796%2011.8115%2011.1096%2011.654%2011.1096C11.4965%2011.1096%2011.339%2011.1796%2011.339%2011.1796C11.339%2011.1796%2011.1815%2011.1096%2011.024%2011.1096C10.8665%2011.1096%2010.709%2011.1796%2010.709%2011.1796V10.6196Z'%20fill='white'/%3e%3c/mask%3e%3cg%20mask='url(%23mask3_5985_49731)'%3e%3cpath%20d='M10.6974%2011.0697L10.6699%2011.0026C10.7834%2010.9521%2010.8973%2010.9268%2011.0114%2010.9268C11.0851%2010.9268%2011.1235%2010.937%2011.189%2010.9661C11.2464%2010.9917%2011.2762%2010.9997%2011.3391%2010.9997C11.4019%2010.9997%2011.4317%2010.9917%2011.4891%2010.9661C11.5546%2010.937%2011.593%2010.9268%2011.6667%2010.9268C11.7808%2010.9268%2011.8947%2010.9521%2012.0082%2011.0026L11.9807%2011.0697C11.8757%2011.0229%2011.7711%2010.9997%2011.6667%2010.9997C11.6039%2010.9997%2011.5741%2011.0076%2011.5166%2011.0332C11.4512%2011.0623%2011.4127%2011.0726%2011.3391%2011.0726C11.2654%2011.0726%2011.2269%2011.0623%2011.1615%2011.0332C11.104%2011.0076%2011.0742%2010.9997%2011.0114%2010.9997C10.907%2010.9997%2010.8024%2011.0229%2010.6974%2011.0697Z'%20fill='white'/%3e%3cpath%20d='M10.6974%2010.8597L10.6699%2010.7926C10.7834%2010.7421%2010.8973%2010.7168%2011.0114%2010.7168C11.0851%2010.7168%2011.1235%2010.7271%2011.189%2010.7562C11.2464%2010.7818%2011.2762%2010.7897%2011.3391%2010.7897C11.4019%2010.7897%2011.4317%2010.7818%2011.4891%2010.7562C11.5546%2010.7271%2011.593%2010.7168%2011.6667%2010.7168C11.7808%2010.7168%2011.8947%2010.7421%2012.0082%2010.7926L11.9807%2010.8597C11.8757%2010.813%2011.7711%2010.7897%2011.6667%2010.7897C11.6039%2010.7897%2011.5741%2010.7977%2011.5166%2010.8232C11.4512%2010.8524%2011.4127%2010.8626%2011.3391%2010.8626C11.2654%2010.8626%2011.2269%2010.8524%2011.1615%2010.8232C11.104%2010.7977%2011.0742%2010.7897%2011.0114%2010.7897C10.907%2010.7897%2010.8024%2010.813%2010.6974%2010.8597Z'%20fill='white'/%3e%3c/g%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M4.11723%209.79969C4.24343%209.64667%204.314%209.50748%204.314%209.35964C4.314%209.26643%204.28626%209.18591%204.23766%209.12014L4.24588%209.11645C4.24512%209.11679%204.38433%209.05611%204.43279%209.03287C4.52289%208.98967%204.60226%208.94392%204.67965%208.88764C4.72905%208.85171%204.79525%208.81257%204.89617%208.75839L4.991%208.70795L5.0166%208.69435C5.06565%208.66818%205.10217%208.64813%205.1361%208.62844C5.24183%208.56712%205.3117%208.51643%205.36514%208.44866C5.49172%208.28815%205.46544%208.07058%205.28807%207.94982C5.20117%207.89065%205.0839%207.8567%204.91201%207.82998L4.87641%207.82447L4.66616%207.79187C4.5839%207.77896%204.51051%207.7669%204.44506%207.75547C4.87542%207.68386%205.48994%207.71018%205.76025%207.84974L6.01716%207.35215C5.46632%207.06775%204.21124%207.09679%203.74241%207.41966C3.39854%207.65648%203.44468%208.01445%203.80246%208.1686C3.95197%208.23301%204.14686%208.27575%204.50751%208.3337C4.44708%208.36876%204.39697%208.40079%204.35028%208.43474C4.30293%208.46917%204.2522%208.49842%204.19067%208.52792C4.16125%208.54203%204.07415%208.58027%204.0342%208.59782L4.03416%208.59783L4.03415%208.59784L4.01408%208.60668C3.72265%208.73919%203.58121%208.9225%203.62348%209.25342L3.64636%209.43255L3.68739%209.44516L4.11723%209.79969ZM3.75699%209.33676L3.7561%209.33933L3.75678%209.33751L3.75699%209.33676ZM11.441%209.35964C11.441%209.50748%2011.5115%209.64667%2011.6378%209.79969L12.0676%209.44516L12.1086%209.43255L12.1315%209.25342C12.1738%208.9225%2012.0323%208.73919%2011.7409%208.60668L11.7208%208.59784L11.7207%208.5978C11.6808%208.58025%2011.5937%208.54202%2011.5643%208.52792C11.5028%208.49842%2011.452%208.46917%2011.4047%208.43474C11.358%208.40079%2011.3079%208.36876%2011.2475%208.3337C11.6081%208.27575%2011.803%208.23301%2011.9525%208.1686C12.3103%208.01445%2012.3564%207.65648%2012.0126%207.41966C11.5437%207.09679%2010.2887%207.06775%209.73781%207.35215L9.99472%207.84974C10.265%207.71018%2010.8796%207.68386%2011.3099%207.75547C11.2445%207.7669%2011.1711%207.77896%2011.0888%207.79187L10.8785%207.82447L10.843%207.82998C10.6711%207.8567%2010.5538%207.89065%2010.4669%207.94982C10.2895%208.07058%2010.2633%208.28815%2010.3898%208.44866C10.4433%208.51643%2010.5131%208.56712%2010.6189%208.62845C10.6528%208.64813%2010.6893%208.66818%2010.7384%208.69435L10.764%208.70798L10.8588%208.75839C10.9597%208.81257%2011.0259%208.85171%2011.0753%208.88764C11.1527%208.94392%2011.2321%208.98967%2011.3222%209.03287C11.3707%209.05611%2011.5099%209.11679%2011.5091%209.11645L11.5173%209.12014C11.4687%209.18591%2011.441%209.26643%2011.441%209.35964Z'%20fill='%23AD1619'/%3e%3cpath%20d='M4.701%207.75L4.90762%207.79274V8.1007C4.68756%208.27629%204.12891%208.57223%204.12891%208.57223V7.75H4.701Z'%20fill='%23F1F9FF'/%3e%3cpath%20d='M11.1955%207.75L10.9889%207.79274V8.1007C11.2089%208.27629%2011.7676%208.57223%2011.7676%208.57223V7.75H11.1955Z'%20fill='%23F1F9FF'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M10.2357%204.50361V4.40112C9.87565%204.14272%209.4986%204.01352%209.10456%204.01352C8.72679%203.84635%208.34442%203.78145%207.95744%203.81885C7.95755%203.81765%207.9576%203.81704%207.9576%203.81704C7.37574%203.76011%206.78934%204.01352%206.78934%204.01352C6.19828%204.01352%205.6582%204.40112%205.6582%204.40112V4.50361L6.36422%205.21269C6.36422%205.21269%206.56295%205.89519%207.95473%205.73479V5.73652C7.95473%205.73652%208.87619%205.71137%208.94094%205.68983C8.96663%205.68129%208.99328%205.67351%209.0205%205.66556C9.20099%205.61287%209.40703%205.55271%209.52968%205.21269L10.2357%204.50361ZM7.95473%203.8502C7.93463%204.08628%207.81991%205.50936%207.95473%205.72999V3.8502Z'%20fill='%23AD1619'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M6.19544%205.09358L6.19591%205.09142L5.69922%204.62412L5.74718%204.57313L6.21326%205.01163L6.22519%204.95678C6.30144%204.97336%206.35717%204.97945%206.38966%204.976V4.88088L6.49297%204.93679C6.54379%204.96429%206.61657%204.97168%206.71242%204.95609C6.78282%204.94463%206.83033%204.86287%206.84586%204.68864L6.87722%204.33691L6.98241%204.67401C7.03%204.82654%207.10262%204.89378%207.20599%204.89378C7.30696%204.89378%207.34754%204.85677%207.35202%204.76347L7.36473%204.49886L7.48439%204.73521C7.5275%204.82035%207.58696%204.85899%207.67149%204.85899C7.7924%204.85899%207.87316%204.75819%207.87316%204.60004H7.87544H8.01316H8.01544C8.01544%204.75819%208.09621%204.85899%208.21711%204.85899C8.30165%204.85899%208.3611%204.82035%208.40421%204.73521L8.52388%204.49886L8.53658%204.76347C8.54106%204.85677%208.58165%204.89378%208.68261%204.89378C8.78599%204.89378%208.8586%204.82654%208.9062%204.67401L9.01139%204.33691L9.04275%204.68864C9.05828%204.86287%209.10578%204.94463%209.17619%204.95609C9.27204%204.97168%209.34481%204.96429%209.39563%204.93679L9.49895%204.88088V4.976C9.53143%204.97945%209.58717%204.97336%209.66341%204.95678L9.68555%205.05857L10.2015%204.57313L10.2495%204.62412L9.60741%205.22819C9.51374%205.40071%209.46656%205.51458%209.46656%205.56188C9.46656%205.63404%209.27882%205.67687%208.91241%205.72086C8.62535%205.75533%208.28658%205.77846%208.00948%205.78192V5.78237L7.97435%205.78225L7.93922%205.78237V5.78192C7.66211%205.77846%207.32334%205.75533%207.03629%205.72086C6.66987%205.67687%206.48213%205.63404%206.48213%205.56188C6.48213%205.55293%206.48044%205.5416%206.47707%205.52794C6.44012%205.48089%206.41414%205.40391%206.39686%205.33447C6.38064%205.302%206.36211%205.26655%206.34128%205.22819L6.19903%205.09436L6.19544%205.09358ZM9.63635%205.10485C9.52171%205.12514%209.43893%205.12309%209.395%205.08733C9.3263%205.10732%209.24571%205.10924%209.1537%205.09427C9.05543%205.07828%208.98699%205.01291%208.94581%204.90447C8.89205%204.97296%208.82408%205.01525%208.74265%205.02892C9.1906%205.09245%209.50439%205.18174%209.50439%205.18174C9.50439%205.18174%209.49665%205.24808%209.47784%205.32608C9.49775%205.28525%209.52134%205.23988%209.54861%205.1898L9.55536%205.18105L9.63635%205.10485ZM8.53127%205.00231C8.49231%204.98295%208.4612%204.95488%208.43871%204.91871C8.40531%204.9482%208.36733%204.96977%208.32514%204.98308C8.39557%204.98847%208.46444%204.99498%208.53127%205.00231ZM8.07803%204.96946C8.0235%204.94426%207.97816%204.90391%207.9443%204.85221C7.91068%204.90355%207.86575%204.94369%207.81174%204.96893C7.84373%204.96797%207.87592%204.9673%207.90825%204.96694V4.96662L7.93632%204.9667L7.96439%204.96662V4.96694C8.0025%204.96737%208.0404%204.96822%208.07803%204.96946ZM6.38824%205.17626L6.32298%205.11486C6.40132%205.12263%206.45931%205.11525%206.4936%205.08733C6.56231%205.10732%206.64289%205.10924%206.73491%205.09427C6.83318%205.07828%206.90161%205.01291%206.94279%204.90447C6.995%204.97098%207.0606%205.01277%207.13891%205.02766C6.75269%205.08192%206.46454%205.15575%206.38824%205.17626ZM7.56043%204.98211C7.49261%204.98715%207.42621%204.99324%207.36164%205.00012C7.39859%204.98086%207.42824%204.95354%207.4499%204.91871C7.48249%204.94749%207.51945%204.96873%207.56043%204.98211ZM9.28252%205.56325C9.33156%205.5862%209.37088%205.5633%209.40196%205.51936C9.39927%205.53149%209.39759%205.54247%209.39691%205.5523C9.3928%205.55498%209.38651%205.55822%209.37825%205.56169C9.35519%205.57139%209.31998%205.58171%209.27417%205.59216C9.18412%205.6127%209.05596%205.63313%208.90406%205.65136C8.60745%205.68698%208.25474%205.71041%207.97435%205.71225C7.69395%205.71041%207.34125%205.68698%207.04463%205.65136C6.89274%205.63313%206.76457%205.6127%206.67453%205.59216C6.63613%205.5834%206.60518%205.57473%206.58259%205.56644C6.58507%205.5655%206.58759%205.56443%206.59012%205.56325C6.74304%205.49169%207.75422%205.42455%207.93632%205.41296C8.11842%205.42455%209.1296%205.49169%209.28252%205.56325ZM9.47535%205.55042L9.47429%205.55165L9.47493%205.55076L9.47535%205.55042Z'%20fill='%23C88A02'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M7.94437%203.34187C8.06035%203.34187%208.15437%203.24785%208.15437%203.13187C8.15437%203.0159%208.06035%202.92188%207.94437%202.92188C7.8284%202.92188%207.73438%203.0159%207.73438%203.13187C7.73438%203.24785%207.8284%203.34187%207.94437%203.34187Z'%20fill='%23005BBF'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M7.80905%204.37318C7.81353%204.39622%207.82053%204.41768%207.82937%204.4368C7.80225%204.42644%207.77005%204.42044%207.73552%204.42044C7.63887%204.42044%207.56052%204.46745%207.56052%204.52544C7.56052%204.58343%207.63887%204.63044%207.73552%204.63044C7.83217%204.63044%207.91052%204.58343%207.91052%204.52544C7.91052%204.58343%207.98887%204.63044%208.08552%204.63044C8.18217%204.63044%208.26052%204.58343%208.26052%204.52544C8.26052%204.46745%208.18217%204.42044%208.08552%204.42044C8.06119%204.42044%208.03802%204.42342%208.01696%204.4288C8.02204%204.4001%208.02182%204.36718%208.0152%204.33311C7.99675%204.23823%207.93566%204.17029%207.87873%204.18136C7.82181%204.19242%207.79061%204.2783%207.80905%204.37318ZM7.91052%204.52544L7.91044%204.52224L7.91059%204.52229L7.91052%204.52544ZM6.77937%204.5068C6.77053%204.48768%206.76353%204.46622%206.75905%204.44318C6.74061%204.3483%206.77181%204.26242%206.82873%204.25136C6.88566%204.24029%206.94675%204.30823%206.9652%204.40311C6.97182%204.43718%206.97204%204.4701%206.96696%204.4988C6.98802%204.49342%207.01119%204.49044%207.03552%204.49044C7.13217%204.49044%207.21052%204.53745%207.21052%204.59544C7.21052%204.65343%207.13217%204.70044%207.03552%204.70044C6.93887%204.70044%206.86052%204.65343%206.86052%204.59544L6.86059%204.59229L6.86044%204.59224L6.86052%204.59544C6.86052%204.65343%206.78217%204.70044%206.68552%204.70044C6.58887%204.70044%206.51052%204.65343%206.51052%204.59544C6.51052%204.53745%206.58887%204.49044%206.68552%204.49044C6.72005%204.49044%206.75225%204.49644%206.77937%204.5068ZM8.97172%204.57079C8.96365%204.62822%208.87952%204.66387%208.78381%204.65041C8.6881%204.63696%208.61706%204.57951%208.62513%204.52208C8.6332%204.46465%208.71733%204.42901%208.81304%204.44246C8.84724%204.44726%208.87829%204.45769%208.90371%204.47172C8.89761%204.45156%208.89367%204.42933%208.89244%204.40589C8.88738%204.30937%208.93023%204.22867%208.98814%204.22563C9.04605%204.2226%209.09709%204.29838%209.10215%204.3949C9.10397%204.42956%209.09961%204.46219%209.09059%204.48991C9.11218%204.48751%209.13554%204.48778%209.15963%204.49117C9.25534%204.50462%209.32639%204.56208%209.31832%204.6195C9.31025%204.67693%209.22612%204.71258%209.13041%204.69912C9.0347%204.68567%208.96365%204.62822%208.97172%204.57079ZM8.97172%204.57079L8.97209%204.56761L8.97224%204.56768L8.97172%204.57079ZM9.63823%204.84845C9.72357%204.89382%209.81482%204.8891%209.84204%204.8379L9.84348%204.83503C9.85189%204.84393%209.86184%204.85041%209.87319%204.85388C9.92865%204.87083%209.99651%204.80965%2010.0248%204.71722C10.053%204.62479%2010.031%204.53612%209.97552%204.51917C9.92006%204.50221%209.8522%204.5634%209.82394%204.65582C9.81708%204.67828%209.81318%204.70051%209.81201%204.72154C9.79293%204.69966%209.76732%204.67925%209.73682%204.66303C9.65149%204.61766%209.56024%204.62238%209.53301%204.67358C9.50579%204.72479%209.5529%204.80308%209.63823%204.84845ZM6.20353%204.86989C6.11819%204.91527%206.02694%204.91054%205.99972%204.85934C5.99921%204.8584%205.99874%204.85744%205.99828%204.85647C5.98988%204.86537%205.97992%204.87185%205.96857%204.87532C5.91312%204.89227%205.84525%204.83109%205.817%204.73866C5.78874%204.64624%205.81079%204.55757%205.86624%204.54061C5.9217%204.52366%205.98956%204.58484%206.01782%204.67727C6.02468%204.69972%206.02858%204.72195%206.02975%204.74299C6.04883%204.7211%206.07445%204.70069%206.10494%204.68447C6.19028%204.6391%206.28152%204.64382%206.30875%204.69503C6.33597%204.74623%206.28886%204.82452%206.20353%204.86989Z'%20fill='%23C88A02'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M7.8663%202.54785H8.01213V2.63998H8.10742V2.78581H8.01213V3.07748H8.10742V3.22331H7.76953V3.07748H7.8663V2.78581H7.76953V2.63998H7.8663V2.54785Z'%20fill='%23C88A02'/%3e%3crect%20x='7.83984'%20y='3.33984'%20width='0.28'%20height='0.91'%20fill='%23C88A02'/%3e%3cpath%20d='M6.71286%203.49259L6.71164%203.56258C6.09095%203.55174%205.73492%203.64232%205.64454%203.82285C5.5511%204.0095%205.56848%204.23638%205.6994%204.5059L5.63644%204.53649C5.49675%204.24893%205.47767%203.99981%205.58194%203.79152C5.68928%203.57712%206.06591%203.4813%206.71286%203.49259Z'%20fill='white'/%3e%3cpath%20d='M6.83246%204.11321L6.79657%204.17332C6.6614%204.09261%206.59375%203.95487%206.59375%203.76506C6.59375%203.49226%206.73428%203.33229%207.04512%203.22281C7.24351%203.15295%207.51452%203.18159%207.8589%203.30645L7.83504%203.37226C7.50444%203.2524%207.24863%203.22536%207.06838%203.28884C6.78326%203.38925%206.66375%203.5253%206.66375%203.76506C6.66375%203.93163%206.71994%204.04603%206.83246%204.11321Z'%20fill='white'/%3e%3cpath%20d='M5.78714%204.39857L5.65505%204.44497C5.518%204.05475%205.55714%203.78974%205.79132%203.67543C5.99768%203.5747%206.29842%203.5337%206.69504%203.54977L6.68937%203.68966C6.31385%203.67444%206.03447%203.71252%205.85274%203.80124C5.69883%203.87636%205.67068%204.06698%205.78714%204.39857Z'%20fill='%23C88A02'/%3e%3cpath%20d='M7.33131%203.39928C7.01122%203.39928%206.87978%203.47724%206.80468%203.70742C6.75683%203.8541%206.80324%203.9793%206.95373%204.09617L6.86787%204.20674C6.67303%204.05544%206.60433%203.87014%206.67159%203.66399C6.76729%203.37065%206.95507%203.25928%207.33131%203.25928C7.57791%203.25928%207.77%203.32406%207.90376%203.45591L7.92462%203.47648V4.15145H7.78462V3.53631C7.68016%203.44558%207.5301%203.39928%207.33131%203.39928Z'%20fill='%23C88A02'/%3e%3cpath%20d='M9.15628%203.56241L9.1575%203.6324C9.77819%203.62157%2010.1342%203.71215%2010.2246%203.89268C10.318%204.07932%2010.3007%204.30621%2010.1697%204.57573L10.2327%204.60631C10.3724%204.31875%2010.3915%204.06963%2010.2872%203.86134C10.1799%203.64694%209.80323%203.55112%209.15628%203.56241Z'%20fill='white'/%3e%3cpath%20d='M8.93707%204.12786L8.97296%204.18796C9.10813%204.10726%209.17578%203.96952%209.17578%203.77971C9.17578%203.50691%209.03525%203.34694%208.72441%203.23746C8.52602%203.16759%208.25501%203.19624%207.91063%203.3211L7.93449%203.38691C8.26509%203.26705%208.5209%203.24001%208.70116%203.30349C8.98627%203.4039%209.10578%203.53995%209.10578%203.77971C9.10578%203.94628%209.04959%204.06068%208.93707%204.12786Z'%20fill='white'/%3e%3cpath%20d='M10.125%204.4684L10.2571%204.51479C10.3941%204.12457%2010.355%203.85957%2010.1208%203.74525C9.91443%203.64452%209.61369%203.60353%209.21707%203.6196L9.22274%203.75948C9.59826%203.74427%209.87764%203.78235%2010.0594%203.87106C10.2133%203.94619%2010.2414%204.13681%2010.125%204.4684Z'%20fill='%23C88A02'/%3e%3cpath%20d='M8.57298%203.41002C8.89307%203.41002%209.02452%203.48798%209.09961%203.71816C9.14747%203.86485%209.10106%203.99004%208.95056%204.10691L9.03643%204.21748C9.23127%204.06618%209.29996%203.88088%209.23271%203.67474C9.13701%203.38139%208.94922%203.27002%208.57298%203.27002C8.32639%203.27002%208.13429%203.33481%208.00054%203.46666L7.97968%203.48722V4.1622H8.11968V3.54706C8.22414%203.45632%208.37419%203.41002%208.57298%203.41002Z'%20fill='%23C88A02'/%3e%3cpath%20opacity='0.3'%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M5.66992%205.79004H10.2199V9.87806C10.2199%209.87806%209.88194%2011.25%207.94492%2011.25C6.00791%2011.25%205.66992%209.84188%205.66992%209.84188V5.79004Z'%20fill='%23E1E5E8'/%3e%3cmask%20id='mask4_5985_49731'%20style='mask-type:alpha'%20maskUnits='userSpaceOnUse'%20x='5'%20y='5'%20width='6'%20height='7'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M5.66992%205.79004H10.2199V9.87806C10.2199%209.87806%209.88194%2011.25%207.94492%2011.25C6.00791%2011.25%205.66992%209.84188%205.66992%209.84188V5.79004Z'%20fill='white'/%3e%3c/mask%3e%3cg%20mask='url(%23mask4_5985_49731)'%3e%3crect%20x='5.66992'%20y='8.31006'%20width='2.31'%20height='2.73'%20fill='%23FFC034'/%3e%3crect%20x='5.94922'%20y='8.4502'%20width='0.28'%20height='2.59'%20fill='%23AD1619'/%3e%3crect%20x='6.92969'%20y='8.4502'%20width='0.28'%20height='2.59'%20fill='%23AD1619'/%3e%3crect%20x='6.43945'%20y='8.4502'%20width='0.28'%20height='2.59'%20fill='%23AD1619'/%3e%3crect%20x='7.41992'%20y='8.4502'%20width='0.28'%20height='2.59'%20fill='%23AD1619'/%3e%3crect%20x='5.66992'%20y='5.72021'%20width='2.31'%20height='2.66'%20fill='%23AD1619'/%3e%3crect%20x='7.91016'%20y='8.24023'%20width='2.31'%20height='2.66'%20fill='%23AD1619'/%3e%3crect%20x='7.91016'%20y='5.79004'%20width='2.45'%20height='2.59'%20fill='%23F1F9FF'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M6.65016%206H6.86016V6.58074H7.00016V6.29037H7.21016V6.58074H7.42016V6.9437H7.21016V7.59704H7.42016V7.96H6.16016V7.59704H6.37016V6.9437H6.16016V6.58074H6.30016V6.29037H6.51016V6.58074H6.65016V6Z'%20fill='%23C88A02'/%3e%3cpath%20d='M9.11133%206.12172L9.25468%205.96826L9.55564%206.2494L9.41229%206.40286L9.11133%206.12172Z'%20fill='%23C88A02'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M9.97461%2010.0877V8.55518H8.22461V10.0749L8.22739%2010.0867C8.31597%2010.4642%208.61766%2010.6552%209.09961%2010.6552C9.5811%2010.6552%209.88274%2010.4691%209.97169%2010.0998L9.97461%2010.0877ZM9.09961%2010.4452C8.71292%2010.4452%208.50174%2010.3149%208.43461%2010.0501V8.76518H9.76461V10.0623C9.69765%2010.3184%209.48645%2010.4452%209.09961%2010.4452Z'%20fill='%23FFC034'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M9.17144%208.68311H9.0256V9.3779L8.45072%208.75264L8.34766%208.84739L8.86756%209.41285H8.3965V9.62285H8.75836H8.87902L8.34766%2010.2008L8.45072%2010.2955L9.0256%209.67027V10.4824H9.17144V9.74335L9.67913%2010.2955L9.78219%2010.2008L9.25083%209.62285H9.84393V9.41285H9.26228L9.78219%208.84739L9.67913%208.75264L9.17144%209.30481V8.68311Z'%20fill='%23FFC034'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M9.42575%2010.9017C9.42575%2010.9017%207.94312%2011.0182%207.94312%2010.062C7.94312%2010.062%207.92898%2010.9017%206.38086%2010.9017V11.6566H9.42575V10.9017Z'%20fill='%23F1F9FF'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M7.94492%208.87C8.23487%208.87%208.46992%208.61928%208.46992%208.31C8.46992%208.00072%208.23487%207.75%207.94492%207.75C7.65497%207.75%207.41992%208.00072%207.41992%208.31C7.41992%208.61928%207.65497%208.87%207.94492%208.87Z'%20fill='%23005BBF'%20stroke='%23AD1619'%20stroke-width='0.729167'/%3e%3c/g%3e%3c/g%3e%3c/g%3e%3crect%20x='3'%20y='2'%20width='16'%20height='12'%20fill='url(%23paint0_linear_5985_49731)'%20style='mix-blend-mode:overlay'/%3e%3c/g%3e%3c/g%3e%3cdefs%3e%3cfilter%20id='filter0_d_5985_49731'%20x='0'%20y='1'%20width='22'%20height='18'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeFlood%20flood-opacity='0'%20result='BackgroundImageFix'/%3e%3cfeColorMatrix%20in='SourceAlpha'%20type='matrix'%20values='0%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%20127%200'%20result='hardAlpha'/%3e%3cfeOffset%20dy='2'/%3e%3cfeGaussianBlur%20stdDeviation='1.5'/%3e%3cfeColorMatrix%20type='matrix'%20values='0%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200.1%200'/%3e%3cfeBlend%20mode='normal'%20in2='BackgroundImageFix'%20result='effect1_dropShadow_5985_49731'/%3e%3cfeBlend%20mode='normal'%20in='SourceGraphic'%20in2='effect1_dropShadow_5985_49731'%20result='shape'/%3e%3c/filter%3e%3clinearGradient%20id='paint0_linear_5985_49731'%20x1='11'%20y1='2'%20x2='11'%20y2='14'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='white'%20stop-opacity='0.7'/%3e%3cstop%20offset='1'%20stop-opacity='0.3'/%3e%3c/linearGradient%3e%3cclipPath%20id='clip0_5985_49731'%3e%3crect%20x='3'%20y='2'%20width='16'%20height='12'%20rx='1.5'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", dM = "data:image/svg+xml,%3csvg%20width='22'%20height='16'%20viewBox='0%200%2022%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20filter='url(%23filter0_d_5985_47079)'%3e%3cmask%20id='mask0_5985_47079'%20style='mask-type:alpha'%20maskUnits='userSpaceOnUse'%20x='3'%20y='2'%20width='16'%20height='12'%3e%3crect%20x='3'%20y='2'%20width='16'%20height='12'%20fill='white'/%3e%3c/mask%3e%3cg%20mask='url(%23mask0_5985_47079)'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M14%202H19V14H14V2Z'%20fill='%23F50100'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M3%202H9V14H3V2Z'%20fill='%232E42A5'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M8%202H14V14H8V2Z'%20fill='%23F7FCFF'/%3e%3c/g%3e%3crect%20x='3'%20y='2'%20width='16'%20height='12'%20fill='url(%23paint0_linear_5985_47079)'%20style='mix-blend-mode:overlay'/%3e%3c/g%3e%3cdefs%3e%3cfilter%20id='filter0_d_5985_47079'%20x='0'%20y='1'%20width='22'%20height='18'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeFlood%20flood-opacity='0'%20result='BackgroundImageFix'/%3e%3cfeColorMatrix%20in='SourceAlpha'%20type='matrix'%20values='0%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%20127%200'%20result='hardAlpha'/%3e%3cfeOffset%20dy='2'/%3e%3cfeGaussianBlur%20stdDeviation='1.5'/%3e%3cfeColorMatrix%20type='matrix'%20values='0%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200.1%200'/%3e%3cfeBlend%20mode='normal'%20in2='BackgroundImageFix'%20result='effect1_dropShadow_5985_47079'/%3e%3cfeBlend%20mode='normal'%20in='SourceGraphic'%20in2='effect1_dropShadow_5985_47079'%20result='shape'/%3e%3c/filter%3e%3clinearGradient%20id='paint0_linear_5985_47079'%20x1='11'%20y1='2'%20x2='11'%20y2='14'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='white'%20stop-opacity='0.7'/%3e%3cstop%20offset='1'%20stop-opacity='0.3'/%3e%3c/linearGradient%3e%3c/defs%3e%3c/svg%3e", fM = "data:image/svg+xml,%3csvg%20width='22'%20height='16'%20viewBox='0%200%2022%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20filter='url(%23filter0_d_5985_46885)'%3e%3cmask%20id='mask0_5985_46885'%20style='mask-type:alpha'%20maskUnits='userSpaceOnUse'%20x='3'%20y='2'%20width='16'%20height='12'%3e%3crect%20x='3'%20y='2'%20width='16'%20height='12'%20fill='white'/%3e%3c/mask%3e%3cg%20mask='url(%23mask0_5985_46885)'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M3%202V14H19V2H3Z'%20fill='%23F7FCFF'/%3e%3cmask%20id='mask1_5985_46885'%20style='mask-type:alpha'%20maskUnits='userSpaceOnUse'%20x='3'%20y='2'%20width='16'%20height='12'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M3%202V14H19V2H3Z'%20fill='white'/%3e%3c/mask%3e%3cg%20mask='url(%23mask1_5985_46885)'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M3%202V6H19V2H3Z'%20fill='%23E31D1C'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M3%2010V14H19V10H3Z'%20fill='%233D58DB'/%3e%3c/g%3e%3c/g%3e%3crect%20x='3'%20y='2'%20width='16'%20height='12'%20fill='url(%23paint0_linear_5985_46885)'%20style='mix-blend-mode:overlay'/%3e%3c/g%3e%3cdefs%3e%3cfilter%20id='filter0_d_5985_46885'%20x='0'%20y='1'%20width='22'%20height='18'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeFlood%20flood-opacity='0'%20result='BackgroundImageFix'/%3e%3cfeColorMatrix%20in='SourceAlpha'%20type='matrix'%20values='0%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%20127%200'%20result='hardAlpha'/%3e%3cfeOffset%20dy='2'/%3e%3cfeGaussianBlur%20stdDeviation='1.5'/%3e%3cfeColorMatrix%20type='matrix'%20values='0%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200.1%200'/%3e%3cfeBlend%20mode='normal'%20in2='BackgroundImageFix'%20result='effect1_dropShadow_5985_46885'/%3e%3cfeBlend%20mode='normal'%20in='SourceGraphic'%20in2='effect1_dropShadow_5985_46885'%20result='shape'/%3e%3c/filter%3e%3clinearGradient%20id='paint0_linear_5985_46885'%20x1='11'%20y1='2'%20x2='11'%20y2='14'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='white'%20stop-opacity='0.7'/%3e%3cstop%20offset='1'%20stop-opacity='0.3'/%3e%3c/linearGradient%3e%3c/defs%3e%3c/svg%3e", hM = "data:image/svg+xml,%3csvg%20width='22'%20height='16'%20viewBox='0%200%2022%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20filter='url(%23filter0_d_1940_2103)'%3e%3cmask%20id='mask0_1940_2103'%20style='mask-type:alpha'%20maskUnits='userSpaceOnUse'%20x='3'%20y='2'%20width='16'%20height='12'%3e%3crect%20x='3'%20y='2'%20width='16'%20height='12'%20fill='white'/%3e%3c/mask%3e%3cg%20mask='url(%23mask0_1940_2103)'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M3%202V14H19V2H3Z'%20fill='%23F7FCFF'/%3e%3cmask%20id='mask1_1940_2103'%20style='mask-type:alpha'%20maskUnits='userSpaceOnUse'%20x='3'%20y='2'%20width='16'%20height='12'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M3%202V14H19V2H3Z'%20fill='white'/%3e%3c/mask%3e%3cg%20mask='url(%23mask1_1940_2103)'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M3%208V14H19V8H3Z'%20fill='%23C51918'/%3e%3c/g%3e%3c/g%3e%3crect%20x='3'%20y='2'%20width='16'%20height='12'%20fill='url(%23paint0_linear_1940_2103)'%20style='mix-blend-mode:overlay'/%3e%3c/g%3e%3cdefs%3e%3cfilter%20id='filter0_d_1940_2103'%20x='0'%20y='1'%20width='22'%20height='18'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeFlood%20flood-opacity='0'%20result='BackgroundImageFix'/%3e%3cfeColorMatrix%20in='SourceAlpha'%20type='matrix'%20values='0%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%20127%200'%20result='hardAlpha'/%3e%3cfeOffset%20dy='2'/%3e%3cfeGaussianBlur%20stdDeviation='1.5'/%3e%3cfeColorMatrix%20type='matrix'%20values='0%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200.1%200'/%3e%3cfeBlend%20mode='normal'%20in2='BackgroundImageFix'%20result='effect1_dropShadow_1940_2103'/%3e%3cfeBlend%20mode='normal'%20in='SourceGraphic'%20in2='effect1_dropShadow_1940_2103'%20result='shape'/%3e%3c/filter%3e%3clinearGradient%20id='paint0_linear_1940_2103'%20x1='11'%20y1='2'%20x2='11'%20y2='14'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='white'%20stop-opacity='0.7'/%3e%3cstop%20offset='1'%20stop-opacity='0.3'/%3e%3c/linearGradient%3e%3c/defs%3e%3c/svg%3e", pM = "data:image/svg+xml,%3csvg%20width='22'%20height='16'%20viewBox='0%200%2022%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20filter='url(%23filter0_d_1940_2418)'%3e%3cmask%20id='mask0_1940_2418'%20style='mask-type:alpha'%20maskUnits='userSpaceOnUse'%20x='3'%20y='2'%20width='16'%20height='12'%3e%3crect%20x='3'%20y='2'%20width='16'%20height='12'%20fill='white'/%3e%3c/mask%3e%3cg%20mask='url(%23mask0_1940_2418)'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M3%202V14H19V2H3Z'%20fill='%233D58DB'/%3e%3cmask%20id='mask1_1940_2418'%20style='mask-type:alpha'%20maskUnits='userSpaceOnUse'%20x='3'%20y='2'%20width='16'%20height='12'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M3%202V14H19V2H3Z'%20fill='white'/%3e%3c/mask%3e%3cg%20mask='url(%23mask1_1940_2418)'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M3%202V6H19V2H3Z'%20fill='%23F7FCFF'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M3%2010V14H19V10H3Z'%20fill='%23C51918'/%3e%3c/g%3e%3c/g%3e%3crect%20x='3'%20y='2'%20width='16'%20height='12'%20fill='url(%23paint0_linear_1940_2418)'%20style='mix-blend-mode:overlay'/%3e%3c/g%3e%3cdefs%3e%3cfilter%20id='filter0_d_1940_2418'%20x='0'%20y='1'%20width='22'%20height='18'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeFlood%20flood-opacity='0'%20result='BackgroundImageFix'/%3e%3cfeColorMatrix%20in='SourceAlpha'%20type='matrix'%20values='0%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%20127%200'%20result='hardAlpha'/%3e%3cfeOffset%20dy='2'/%3e%3cfeGaussianBlur%20stdDeviation='1.5'/%3e%3cfeColorMatrix%20type='matrix'%20values='0%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200.1%200'/%3e%3cfeBlend%20mode='normal'%20in2='BackgroundImageFix'%20result='effect1_dropShadow_1940_2418'/%3e%3cfeBlend%20mode='normal'%20in='SourceGraphic'%20in2='effect1_dropShadow_1940_2418'%20result='shape'/%3e%3c/filter%3e%3clinearGradient%20id='paint0_linear_1940_2418'%20x1='11'%20y1='2'%20x2='11'%20y2='14'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='white'%20stop-opacity='0.7'/%3e%3cstop%20offset='1'%20stop-opacity='0.3'/%3e%3c/linearGradient%3e%3c/defs%3e%3c/svg%3e", mM = "data:image/svg+xml,%3csvg%20width='15'%20height='10'%20viewBox='0%200%2015%2010'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cmask%20id='mask0_8977_6319'%20style='mask-type:alpha'%20maskUnits='userSpaceOnUse'%20x='0'%20y='0'%20width='15'%20height='10'%3e%3crect%20x='0.513672'%20width='14'%20height='10'%20fill='white'/%3e%3c/mask%3e%3cg%20mask='url(%23mask0_8977_6319)'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M0.513672%200V10H14.5137V0H0.513672Z'%20fill='%233195F9'/%3e%3cmask%20id='mask1_8977_6319'%20style='mask-type:alpha'%20maskUnits='userSpaceOnUse'%20x='0'%20y='0'%20width='15'%20height='10'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M0.513672%200V10H14.5137V0H0.513672Z'%20fill='white'/%3e%3c/mask%3e%3cg%20mask='url(%23mask1_8977_6319)'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M0.513672%205V10H14.5137V5H0.513672Z'%20fill='%23FECA00'/%3e%3c/g%3e%3c/g%3e%3c/svg%3e", gM = "data:image/svg+xml,%3csvg%20width='22'%20height='16'%20viewBox='0%200%2022%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20filter='url(%23filter0_d_5985_48133)'%3e%3cmask%20id='mask0_5985_48133'%20style='mask-type:alpha'%20maskUnits='userSpaceOnUse'%20x='3'%20y='2'%20width='16'%20height='12'%3e%3crect%20x='3'%20y='2'%20width='16'%20height='12'%20fill='white'/%3e%3c/mask%3e%3cg%20mask='url(%23mask0_5985_48133)'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M3%202H19V14H3V2Z'%20fill='%23F7FCFF'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M3%202V14H19V2H3Z'%20fill='%23E31D1C'/%3e%3cmask%20id='mask1_5985_48133'%20style='mask-type:alpha'%20maskUnits='userSpaceOnUse'%20x='3'%20y='2'%20width='16'%20height='12'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M3%202V14H19V2H3Z'%20fill='white'/%3e%3c/mask%3e%3cg%20mask='url(%23mask1_5985_48133)'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M11.0323%209.98993L8.45681%2011.6274L9.32066%208.76088L7.4837%206.88805L10.0163%206.83272L11.1368%204.00281L12.1578%206.8701L14.6843%206.91421L12.7857%208.82136L13.6723%2011.5484L11.0323%209.98993Z'%20fill='%23FFD221'/%3e%3c/g%3e%3c/g%3e%3crect%20x='3'%20y='2'%20width='16'%20height='12'%20fill='url(%23paint0_linear_5985_48133)'%20style='mix-blend-mode:screen'/%3e%3c/g%3e%3cdefs%3e%3cfilter%20id='filter0_d_5985_48133'%20x='0'%20y='1'%20width='22'%20height='18'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeFlood%20flood-opacity='0'%20result='BackgroundImageFix'/%3e%3cfeColorMatrix%20in='SourceAlpha'%20type='matrix'%20values='0%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%20127%200'%20result='hardAlpha'/%3e%3cfeOffset%20dy='2'/%3e%3cfeGaussianBlur%20stdDeviation='1.5'/%3e%3cfeColorMatrix%20type='matrix'%20values='0%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200.1%200'/%3e%3cfeBlend%20mode='normal'%20in2='BackgroundImageFix'%20result='effect1_dropShadow_5985_48133'/%3e%3cfeBlend%20mode='normal'%20in='SourceGraphic'%20in2='effect1_dropShadow_5985_48133'%20result='shape'/%3e%3c/filter%3e%3clinearGradient%20id='paint0_linear_5985_48133'%20x1='11'%20y1='2'%20x2='11'%20y2='14'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='white'%20stop-opacity='0.7'/%3e%3cstop%20offset='1'%20stop-opacity='0.3'/%3e%3c/linearGradient%3e%3c/defs%3e%3c/svg%3e", vM = "data:image/svg+xml,%3csvg%20width='88'%20height='32'%20viewBox='0%200%20110%2041'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M39.8064%2013.5905C40.2107%2014.72%2039.3215%2015.8409%2038.1218%2015.8409H27.9545C26.9252%2015.8409%2026.0909%2015.0065%2026.0909%2013.9773L26.0909%2011.7298C26.0909%209.41123%2023.4309%208.10047%2021.5923%209.51303L9.87389%2018.5162C8.41743%2019.6352%208.41743%2021.8307%209.87389%2022.9497L21.5923%2031.9529C23.4309%2033.3654%2026.0909%2032.0547%2026.0909%2029.7361L26.0909%2027.0227C26.0909%2025.9935%2026.9252%2025.1591%2027.9545%2025.1591H38.1218C39.3215%2025.1591%2040.2107%2026.28%2039.8064%2027.4095C36.9708%2035.3318%2029.3974%2041%2020.5%2041C9.17816%2041%200%2031.8218%200%2020.5C0%209.17816%209.17816%200%2020.5%200C29.3974%200%2036.9708%205.66817%2039.8064%2013.5905Z'%20fill='%23FF0012'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M64.3994%205.76989H63.0539C62.9538%204.82471%2062.4645%204.35769%2061.5082%204.35769C60.7299%204.35769%2060.0404%204.69128%2060.0404%205.50302C60.0404%206.21468%2060.7855%206.51491%2061.8196%206.7929L61.954%206.82943C63.2596%207.18354%2064.6106%207.54999%2064.6106%209.19476C64.6106%2010.8182%2063.065%2011.5521%2061.6083%2011.5521C59.8514%2011.5521%2058.4948%2010.6737%2058.4059%208.78333H59.7847C59.8181%209.85082%2060.5742%2010.429%2061.6083%2010.429C62.4979%2010.429%2063.2763%2010.0287%2063.2763%209.20588C63.2763%208.40527%2062.5183%208.20156%2061.6059%207.95631L61.6058%207.9563L61.6057%207.95628C61.5297%207.93585%2061.4526%207.91513%2061.3748%207.89375C60.0627%207.53792%2058.7172%207.07089%2058.695%205.51414C58.6727%203.99074%2060.096%203.2346%2061.5305%203.2346C63.1428%203.2346%2064.2993%204.03521%2064.3994%205.76989ZM56.2769%208.92788H57.6112C57.2443%2010.4068%2055.9322%2011.5077%2053.9417%2011.5077C51.462%2011.5077%2049.9053%209.75074%2049.9053%207.39336C49.9053%205.05823%2051.4732%203.27907%2053.9528%203.27907C55.9544%203.27907%2057.122%204.31321%2057.6112%205.85885H56.2769C55.8543%204.90255%2055.1649%204.41328%2053.9528%204.41328C52.2627%204.41328%2051.2508%205.73653%2051.2508%207.39336C51.2508%209.0502%2052.2627%2010.3734%2053.9528%2010.3734C55.2539%2010.3734%2055.9544%209.79522%2056.2769%208.92788ZM68.5775%203.42363H65.742V11.3631H67.0875V8.38302H68.5775C70.2121%208.38302%2071.3908%207.30441%2071.3908%205.86997C71.3908%204.46888%2070.3011%203.42363%2068.5775%203.42363ZM68.4663%207.25993H67.0875V4.54672H68.4663C69.4671%204.54672%2070.0453%204.99151%2070.0453%205.88109C70.0453%206.77066%2069.4671%207.25993%2068.4663%207.25993ZM73.6438%2011.3631H72.2983V3.42363H75.3228C77.1353%203.42363%2078.125%204.37993%2078.125%205.68093C78.125%206.70394%2077.4689%207.53792%2076.5349%207.77143C77.2132%207.99383%2077.4689%208.58317%2077.7469%209.50611C77.7758%209.59549%2077.803%209.6813%2077.8292%209.76406C78.0149%2010.3506%2078.1523%2010.7842%2078.5031%2011.2519V11.3631H77.0575C76.7972%2011.0239%2076.6656%2010.5617%2076.5317%2010.0915C76.4769%209.89877%2076.4216%209.70471%2076.357%209.51723C76.1012%208.78333%2075.7899%208.24958%2074.8224%208.24958H73.6438V11.3631ZM73.6438%204.52448V7.13761H75.2561C76.2569%207.13761%2076.7906%206.60387%2076.7906%205.78101C76.7906%205.08047%2076.3458%204.52448%2075.2116%204.52448H73.6438ZM67.0461%2015.7109V36.5581H70.433V15.7109H67.0461ZM64.7669%2031.682H61.526C61.0004%2033.4047%2059.6573%2034.2806%2057.7887%2034.2806C55.2193%2034.2806%2053.2338%2032.2368%2053.2338%2029.0251C53.2338%2025.7549%2055.2485%2023.7403%2057.7887%2023.7403C59.7741%2023.7403%2060.9128%2024.733%2061.4676%2026.2513H64.7085C64.1246%2023.1563%2061.5844%2021.0541%2057.847%2021.0541C53.3214%2021.0541%2049.9053%2024.1782%2049.9053%2029.0251C49.9053%2033.8135%2053.3214%2036.9668%2057.847%2036.9668C61.4676%2036.9668%2064.0662%2035.0982%2064.7669%2031.682ZM77.0013%2015.7693V19.0978H73.4684V15.7693H77.0013ZM76.9137%2036.5581H73.556V21.4628H76.9137V36.5581ZM93.9687%2031.682H90.7278C90.2022%2033.4047%2088.8592%2034.2806%2086.9905%2034.2806C84.4211%2034.2806%2082.4357%2032.2368%2082.4357%2029.0251C82.4357%2025.7549%2084.4503%2023.7403%2086.9905%2023.7403C88.9759%2023.7403%2090.1147%2024.733%2090.6694%2026.2513H93.9104C93.3264%2023.1563%2090.7862%2021.0541%2087.0489%2021.0541C82.5233%2021.0541%2079.1071%2024.1782%2079.1071%2029.0251C79.1071%2033.8135%2082.5233%2036.9668%2087.0489%2036.9668C90.6694%2036.9668%2093.268%2035.0982%2093.9687%2031.682ZM110%2036.5581H105.854L100.978%2030.2222L99.5181%2031.7112V36.5581H96.1311V15.7109H99.5181V27.7112L105.474%2021.4628H109.533L103.226%2027.9155L110%2036.5581Z'%20fill='white'/%3e%3c/svg%3e", yM = "data:image/svg+xml,%3csvg%20width='88'%20height='32'%20viewBox='0%200%2088%2032'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M31.0684%2010.6072C31.384%2011.4888%2030.6899%2012.3636%2029.7536%2012.3636H21.8181C21.0148%2012.3636%2020.3636%2011.7124%2020.3636%2010.9091L20.3636%209.15495C20.3636%207.34535%2018.2875%206.32232%2016.8525%207.42481L7.70645%2014.4517C6.5697%2015.325%206.5697%2017.0386%207.70645%2017.912L16.8525%2024.9388C18.2875%2026.0413%2020.3636%2025.0183%2020.3636%2023.2087L20.3636%2021.0909C20.3636%2020.2876%2021.0148%2019.6364%2021.8181%2019.6364H29.7536C30.6899%2019.6364%2031.384%2020.5112%2031.0684%2021.3928C28.8553%2027.5761%2022.9443%2032%2016%2032C7.16344%2032%200%2024.8366%200%2016C0%207.16344%207.16344%200%2016%200C22.9443%200%2028.8553%204.42394%2031.0684%2010.6072Z'%20fill='%23FF0012'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M50.6785%204.54058H49.6197C49.541%203.79678%2049.1559%203.42925%2048.4034%203.42925C47.7908%203.42925%2047.2483%203.69177%2047.2483%204.33056C47.2483%204.8906%2047.8346%205.12687%2048.6484%205.34564L48.7542%205.37438C49.7816%205.65304%2050.8448%205.94142%2050.8448%207.23577C50.8448%208.51336%2049.6285%209.0909%2048.4821%209.0909C47.0995%209.0909%2046.032%208.3996%2045.962%206.91199H47.047C47.0733%207.75205%2047.6683%208.20708%2048.4821%208.20708C49.1822%208.20708%2049.7947%207.89206%2049.7947%207.24452C49.7947%206.61449%2049.1983%206.45417%2048.4802%206.26118L48.4801%206.26116C48.4203%206.24508%2048.3596%206.22877%2048.2984%206.21195C47.2658%205.93193%2046.207%205.5644%2046.1895%204.33932C46.172%203.14048%2047.2921%202.54544%2048.4209%202.54544C49.6897%202.54544%2050.5998%203.17548%2050.6785%204.54058ZM44.2866%207.02575H45.3366C45.0479%208.18958%2044.0153%209.05589%2042.4489%209.05589C40.4975%209.05589%2039.2725%207.6733%2039.2725%205.81817C39.2725%203.98054%2040.5063%202.58044%2042.4577%202.58044C44.0328%202.58044%2044.9516%203.39425%2045.3366%204.61058H44.2866C43.954%203.85803%2043.4115%203.47301%2042.4577%203.47301C41.1276%203.47301%2040.3313%204.51433%2040.3313%205.81817C40.3313%207.12201%2041.1276%208.16333%2042.4577%208.16333C43.4815%208.16333%2044.0328%207.7083%2044.2866%207.02575ZM53.9665%202.6942H51.7351V8.94214H52.7939V6.59697H53.9665C55.2528%206.59697%2056.1804%205.74816%2056.1804%204.61933C56.1804%203.51676%2055.3229%202.6942%2053.9665%202.6942ZM53.879%205.71316H52.7939V3.57801H53.879C54.6666%203.57801%2055.1216%203.92804%2055.1216%204.62809C55.1216%205.32813%2054.6666%205.71316%2053.879%205.71316ZM57.9534%208.94214H56.8945V2.6942H59.2747C60.7011%202.6942%2061.4799%203.44675%2061.4799%204.47057C61.4799%205.27563%2060.9636%205.93193%2060.2285%206.11569C60.7623%206.2907%2060.9636%206.75448%2061.1823%207.48078C61.2051%207.55113%2061.2265%207.61866%2061.2471%207.68379C61.3933%208.14534%2061.5013%208.48654%2061.7774%208.85463V8.94214H60.6398C60.435%208.67524%2060.3314%208.31149%2060.226%207.94144L60.226%207.94135C60.1829%207.78973%2060.1394%207.63704%2060.0885%207.48953C59.8873%206.91199%2059.6422%206.49197%2058.8809%206.49197H57.9534V8.94214ZM57.9534%203.56051V5.6169H59.2222C60.0098%205.6169%2060.4298%205.19687%2060.4298%204.54933C60.4298%203.99804%2060.0798%203.56051%2059.1872%203.56051H57.9534ZM52.7614%2012.3636V28.7692H55.4267V12.3636H52.7614ZM50.9678%2024.9321H48.4173C48.0037%2026.2877%2046.9468%2026.977%2045.4763%2026.977C43.4543%2026.977%2041.8918%2025.3686%2041.8918%2022.8411C41.8918%2020.2677%2043.4773%2018.6823%2045.4763%2018.6823C47.0387%2018.6823%2047.9348%2019.4635%2048.3714%2020.6583H50.9218C50.4623%2018.2228%2048.4633%2016.5684%2045.5222%2016.5684C41.9608%2016.5684%2039.2725%2019.027%2039.2725%2022.8411C39.2725%2026.6094%2041.9608%2029.0909%2045.5222%2029.0909C48.3714%2029.0909%2050.4163%2027.6204%2050.9678%2024.9321ZM60.5956%2012.4096V15.029H57.8154V12.4096H60.5956ZM60.5266%2028.7692H57.8843V16.8901H60.5266V28.7692ZM73.948%2024.9321H71.3976C70.984%2026.2877%2069.9271%2026.977%2068.4565%2026.977C66.4346%2026.977%2064.8721%2025.3686%2064.8721%2022.8411C64.8721%2020.2677%2066.4575%2018.6823%2068.4565%2018.6823C70.019%2018.6823%2070.9151%2019.4635%2071.3516%2020.6583H73.9021C73.4426%2018.2228%2071.4436%2016.5684%2068.5025%2016.5684C64.9411%2016.5684%2062.2527%2019.027%2062.2527%2022.8411C62.2527%2026.6094%2064.9411%2029.0909%2068.5025%2029.0909C71.3516%2029.0909%2073.3966%2027.6204%2073.948%2024.9321ZM86.5638%2028.7692H83.3011L79.4639%2023.7832L78.3151%2024.955V28.7692H75.6497V12.3636H78.3151V21.8072L83.0024%2016.8901H86.1962L81.2331%2021.968L86.5638%2028.7692Z'%20fill='%230021A5'/%3e%3c/svg%3e", CM = "data:image/svg+xml,%3csvg%20width='60'%20height='48'%20viewBox='0%200%2060%2048'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M51.7442%2021.6348C52.0093%2020.513%2052.1495%2019.343%2052.1495%2018.1402C52.1495%209.77849%2045.371%203%2037.0093%203C29.7289%203%2023.6487%208.13876%2022.198%2014.987C21.2624%2014.494%2020.1965%2014.215%2019.0654%2014.215C15.3491%2014.215%2012.3364%2017.2276%2012.3364%2020.9439C5.52322%2020.9439%200%2026.4671%200%2033.2804C0%2040.0936%205.52322%2045.6168%2012.3364%2045.6168H47.6636C54.4768%2045.6168%2060%2040.0936%2060%2033.2804C60%2027.8973%2056.5521%2023.3194%2051.7442%2021.6348ZM41.6224%2023.0391C42.9251%2021.8119%2043.7383%2020.071%2043.7383%2018.1402C43.7383%2014.4239%2040.7257%2011.4112%2037.0093%2011.4112C33.293%2011.4112%2030.2804%2014.4239%2030.2804%2018.1402C30.2804%2018.1691%2030.2806%2018.1979%2030.2809%2018.2267L20.9245%2019.6886C20.5213%2019.0927%2019.8391%2018.7009%2019.0654%2018.7009C17.8267%2018.7009%2016.8224%2019.7052%2016.8224%2020.9439C16.8224%2022.1827%2017.8267%2023.1869%2019.0654%2023.1869C20.0861%2023.1869%2020.9475%2022.5052%2021.2192%2021.5722L30.5735%2020.1106C30.6468%2020.3506%2030.7332%2020.5848%2030.8319%2020.8125L16.0619%2029.8758C15.1391%2028.8666%2013.8117%2028.2336%2012.3364%2028.2336C9.54922%2028.2336%207.28972%2030.4931%207.28972%2033.2804C7.28972%2036.0676%209.54922%2038.3271%2012.3364%2038.3271C14.3806%2038.3271%2016.1409%2037.1117%2016.9342%2035.3642L22.9951%2036.8188C23.0856%2038.5961%2024.5553%2040.0093%2026.3551%2040.0093C28.2133%2040.0093%2029.7196%2038.503%2029.7196%2036.6449C29.7196%2034.7867%2028.2133%2033.2804%2026.3551%2033.2804C25.1089%2033.2804%2024.0209%2033.9579%2023.4395%2034.9648L17.378%2033.51C17.3815%2033.4339%2017.3832%2033.3573%2017.3832%2033.2804C17.3832%2032.6537%2017.269%2032.0537%2017.0602%2031.5001L31.8304%2022.4366C32.8221%2023.6308%2034.219%2024.4764%2035.8102%2024.7626L35.5712%2031.2155C34.7685%2031.557%2034.2056%2032.353%2034.2056%2033.2804C34.2056%2034.5191%2035.2098%2035.5234%2036.4486%2035.5234C37.6874%2035.5234%2038.6916%2034.5191%2038.6916%2033.2804C38.6916%2032.4121%2038.1982%2031.659%2037.4764%2031.2862L37.7155%2024.8326C38.5537%2024.7451%2039.3461%2024.5039%2040.0641%2024.1374L44.0319%2029.776C43.1558%2030.6837%2042.6168%2031.9191%2042.6168%2033.2804C42.6168%2036.0676%2044.8763%2038.3271%2047.6635%2038.3271C50.4508%2038.3271%2052.7103%2036.0676%2052.7103%2033.2804C52.7103%2030.4931%2050.4508%2028.2336%2047.6635%2028.2336C46.9247%2028.2336%2046.2228%2028.3924%2045.5904%2028.6778L41.6224%2023.0391Z'%20fill='%23FF0012'/%3e%3c/svg%3e", wM = "data:image/svg+xml,%3csvg%20width='89'%20height='40'%20viewBox='0%200%2089%2040'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M18.9775%2024.5388L25.3847%208.964L20.8842%2039.511C20.4451%2039.5405%2020.0021%2039.5554%2019.5556%2039.5554C10.3179%2039.5554%202.57618%2033.1502%200.52946%2024.5388H18.0842H18.9775ZM0.088462%2021.8721C0.0299345%2021.2559%200%2020.6314%200%2019.9999C0%209.19966%208.75532%200.444336%2019.5556%200.444336C21.6697%200.444336%2023.7055%200.779832%2025.6127%201.40049L17.191%2021.8721H0.088462ZM28.9793%202.86063L24.4643%2033.5062L30.8703%2021.8721H39.0226C39.0812%2021.2559%2039.1111%2020.6314%2039.1111%2019.9999C39.1111%2012.6164%2035.0192%206.18863%2028.9793%202.86063ZM38.5816%2024.5388H32.4462L24.5289%2038.9174C31.4767%2037.0958%2036.9157%2031.5482%2038.5816%2024.5388Z'%20fill='%23FF0012'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M61.9408%206.4385H60.6466C60.5504%205.52941%2060.0798%205.08021%2059.16%205.08021C58.4113%205.08021%2057.7482%205.40107%2057.7482%206.18182C57.7482%206.86631%2058.4648%207.15508%2059.4595%207.42246L59.5888%207.4576C60.8445%207.79818%2062.144%208.15065%2062.144%209.73262C62.144%2011.2941%2060.6573%2012%2059.2563%2012C57.5664%2012%2056.2616%2011.1551%2056.1761%209.3369H57.5023C57.5343%2010.3636%2058.2616%2010.9198%2059.2563%2010.9198C60.1119%2010.9198%2060.8605%2010.5348%2060.8605%209.74332C60.8605%208.97328%2060.1315%208.77734%2059.2539%208.54146L59.2539%208.54145L59.2537%208.5414C59.1806%208.52176%2059.1065%208.50184%2059.0317%208.48128C57.7696%208.13904%2056.4755%207.68984%2056.4541%206.19251C56.4327%204.72727%2057.8017%204%2059.1814%204C60.7322%204%2061.8445%204.77005%2061.9408%206.4385ZM54.1283%209.47594H55.4118C55.0588%2010.8984%2053.7968%2011.9572%2051.8824%2011.9572C49.4973%2011.9572%2048%2010.2674%2048%208C48%205.75401%2049.508%204.04278%2051.893%204.04278C53.8182%204.04278%2054.9412%205.03743%2055.4118%206.52406H54.1283C53.7219%205.60428%2053.0588%205.13369%2051.893%205.13369C50.2674%205.13369%2049.2941%206.40642%2049.2941%208C49.2941%209.59358%2050.2674%2010.8663%2051.893%2010.8663C53.1444%2010.8663%2053.8182%2010.3102%2054.1283%209.47594ZM65.9594%204.18182H63.2321V11.8182H64.5262V8.95187H65.9594C67.5316%208.95187%2068.6653%207.91444%2068.6653%206.53476C68.6653%205.18717%2067.6171%204.18182%2065.9594%204.18182ZM65.8524%207.87166H64.5262V5.26203H65.8524C66.815%205.26203%2067.3712%205.68984%2067.3712%206.54545C67.3712%207.40107%2066.815%207.87166%2065.8524%207.87166ZM70.8322%2011.8182H69.5381V4.18182H72.4472C74.1905%204.18182%2075.1424%205.1016%2075.1424%206.35294C75.1424%207.3369%2074.5114%208.13904%2073.613%208.36364C74.2654%208.57754%2074.5114%209.14439%2074.7787%2010.0321C74.8065%2010.1181%2074.8327%2010.2006%2074.8579%2010.2802C75.0365%2010.8443%2075.1686%2011.2613%2075.506%2011.7112V11.8182H74.1156C73.8653%2011.492%2073.7387%2011.0474%2073.6099%2010.5951C73.5572%2010.4097%2073.504%2010.2231%2073.4418%2010.0428C73.1959%209.3369%2072.8964%208.82353%2071.9659%208.82353H70.8322V11.8182ZM70.8322%205.24064V7.75401H72.383C73.3456%207.75401%2073.859%207.24064%2073.859%206.4492C73.859%205.7754%2073.4312%205.24064%2072.3402%205.24064H70.8322ZM48.4444%2036.0598V16.4444H51.6313V36.0598H48.4444ZM57.8114%2016.4994V19.6313H54.4873V16.4994H57.8114ZM57.729%2036.0598H54.5697V21.8565H57.729V36.0598ZM59.4082%2021.8565C60.2736%2024.2191%2061.1321%2026.5886%2061.9906%2028.9581C62.8491%2031.3276%2063.7077%2033.6972%2064.5731%2036.0598H68.117L73.2819%2021.8565H69.9302C69.5715%2022.9734%2069.2056%2024.0974%2068.8417%2025.2151L68.8411%2025.217L68.8411%2025.2171L68.841%2025.2172L68.841%2025.2173C67.9788%2027.8655%2067.1284%2030.4779%2066.4137%2032.873H66.3588C65.7228%2030.8288%2065.0701%2028.8263%2064.4146%2026.815C63.8807%2025.1771%2063.345%2023.5334%2062.8148%2021.8565H59.4082ZM80.7902%2021.4719C85.6253%2021.4719%2087.6034%2025.2082%2087.6308%2029.2192V29.8236H76.6968C76.9165%2032.406%2078.5649%2033.8895%2080.7902%2033.8895C82.411%2033.8895%2083.7572%2033.2851%2084.2792%2031.8565H87.4385C86.5869%2034.7411%2084.1418%2036.4444%2080.7902%2036.4444C76.5319%2036.4444%2073.6198%2033.395%2073.6198%2028.917C73.6198%2024.6038%2076.6418%2021.4719%2080.7902%2021.4719ZM80.7627%2023.9444C78.5649%2023.9444%2077.0814%2025.3455%2076.7517%2027.5159H84.4715C84.2517%2025.2906%2082.9605%2023.9444%2080.7627%2023.9444Z'%20fill='white'/%3e%3c/svg%3e", bM = "data:image/svg+xml,%3csvg%20width='48'%20height='48'%20viewBox='0%200%2048%2048'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M23.2905%2029.5705L31.1539%2010.456L25.6306%2047.9455C25.0917%2047.9816%2024.548%2048%2024%2048C12.6629%2048%203.16172%2040.1391%200.649807%2029.5705H22.1943H23.2905ZM0.108573%2026.2978C0.0367399%2025.5415%200%2024.7751%200%2024C0%2010.7452%2010.7452%200%2024%200C26.5947%200%2029.0932%200.411748%2031.4338%201.17347L21.098%2026.2978H0.108573ZM35.5656%202.96546L30.0244%2040.576L37.8863%2026.2978H47.8914C47.9633%2025.5415%2048%2024.7751%2048%2024C48%2014.9384%2042.9781%207.04982%2035.5656%202.96546ZM47.3502%2029.5705H39.8203L30.1037%2047.2169C38.6305%2044.9814%2045.3056%2038.1729%2047.3502%2029.5705Z'%20fill='%23FF0012'/%3e%3c/svg%3e", xM = "data:image/svg+xml,%3csvg%20width='48'%20height='48'%20viewBox='0%200%2048%2048'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M3.13043%205C1.40154%205%200%206.40154%200%208.13043C0%209.85933%201.40154%2011.2609%203.13043%2011.2609H11.4783C13.2072%2011.2609%2014.6087%209.85933%2014.6087%208.13043C14.6087%206.40154%2013.2072%205%2011.4783%205H3.13043ZM0%2019.6087C0%2016.7272%202.33591%2014.3913%205.21739%2014.3913H9.39131C12.2728%2014.3913%2014.6087%2016.7272%2014.6087%2019.6087C14.6087%2022.4902%2012.2728%2024.8261%209.3913%2024.8261H5.21739C2.3359%2024.8261%200%2022.4902%200%2019.6087ZM0%2035.2608C0%2031.2267%203.27027%2027.9565%207.30435%2027.9565C11.3384%2027.9565%2014.6087%2031.2267%2014.6087%2035.2608C14.6087%2039.2949%2011.3384%2042.5652%207.30435%2042.5652C3.27027%2042.5652%200%2039.2949%200%2035.2608ZM16.6954%208.13043C16.6954%206.40154%2018.0969%205%2019.8258%205H28.1737C29.9026%205%2031.3041%206.40154%2031.3041%208.13043C31.3041%209.85933%2029.9025%2011.2609%2028.1737%2011.2609H19.8258C18.0969%2011.2609%2016.6954%209.85933%2016.6954%208.13043ZM21.9128%2014.3913C19.0313%2014.3913%2016.6954%2016.7272%2016.6954%2019.6087C16.6954%2022.4902%2019.0313%2024.8261%2021.9128%2024.8261H26.0867C28.9682%2024.8261%2031.3041%2022.4902%2031.3041%2019.6087C31.3041%2016.7272%2028.9682%2014.3913%2026.0867%2014.3913H21.9128ZM16.6954%2035.2608C16.6954%2031.2267%2019.9657%2027.9565%2023.9997%2027.9565C28.0338%2027.9565%2031.3041%2031.2267%2031.3041%2035.2608C31.3041%2039.2949%2028.0338%2042.5652%2023.9997%2042.5652C19.9657%2042.5652%2016.6954%2039.2949%2016.6954%2035.2608ZM36.522%205C34.7931%205%2033.3916%206.40154%2033.3916%208.13043C33.3916%209.85933%2034.7931%2011.2609%2036.522%2011.2609H44.8698C46.5987%2011.2609%2048.0003%209.85933%2048.0003%208.13043C48.0003%206.40154%2046.5987%205%2044.8698%205H36.522ZM33.3916%2019.6087C33.3916%2016.7272%2035.7275%2014.3913%2038.609%2014.3913H42.7829C45.6644%2014.3913%2048.0003%2016.7272%2048.0003%2019.6087C48.0003%2022.4902%2045.6643%2024.8261%2042.7829%2024.8261H38.6089C35.7275%2024.8261%2033.3916%2022.4902%2033.3916%2019.6087ZM40.6959%2027.9565C36.6618%2027.9565%2033.3916%2031.2267%2033.3916%2035.2608C33.3916%2039.2949%2036.6618%2042.5652%2040.6959%2042.5652C44.73%2042.5652%2048.0003%2039.2949%2048.0003%2035.2608C48.0003%2031.2267%2044.73%2027.9565%2040.6959%2027.9565Z'%20fill='%23FF0012'/%3e%3c/svg%3e", _M = "data:image/svg+xml,%3csvg%20width='48'%20height='48'%20viewBox='0%200%2048%2048'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M18.5159%207.99926C20.2258%207.41333%2021.1369%205.55222%2020.551%203.84235C19.9651%202.13247%2018.104%201.22133%2016.3941%201.80726C14.097%202.59439%2011.9626%203.72705%2010.0525%205.14176C4.29115%209.40907%200.545898%2016.2675%200.545898%2024C0.545898%2031.7325%204.29115%2038.5909%2010.0525%2042.8582C11.9571%2044.2688%2014.0848%2045.3991%2016.3744%2046.1859C18.0837%2046.7734%2019.9457%2045.8639%2020.5331%2044.1546C21.1206%2042.4452%2020.2111%2040.5833%2018.5017%2039.9958C16.8559%2039.4302%2015.3232%2038.6167%2013.9483%2037.5984C9.78185%2034.5124%207.09135%2029.5707%207.09135%2024C7.09135%2018.4292%209.78185%2013.4876%2013.9483%2010.4016C15.3271%209.38036%2016.8647%208.56507%2018.5159%207.99926Z'%20fill='%23FF0012'/%3e%3cpath%20d='M31.6068%201.80726C29.8969%201.22133%2028.0358%202.13247%2027.4499%203.84235C26.864%205.55222%2027.7751%207.41333%2029.485%207.99926C31.1362%208.56507%2032.6738%209.38036%2034.0525%2010.4016C38.219%2013.4876%2040.9095%2018.4292%2040.9095%2024C40.9095%2029.5707%2038.219%2034.5124%2034.0525%2037.5984C32.6777%2038.6167%2031.145%2039.4302%2029.4991%2039.9958C27.7898%2040.5833%2026.8803%2042.4452%2027.4678%2044.1546C28.0552%2045.8639%2029.9171%2046.7734%2031.6265%2046.1859C33.9161%2045.3991%2036.0438%2044.2688%2037.9483%2042.8582C43.7097%2038.5909%2047.455%2031.7325%2047.455%2024C47.455%2016.2675%2043.7097%209.40907%2037.9483%205.14176C36.0383%203.72705%2033.9039%202.59439%2031.6068%201.80726Z'%20fill='%23FF0012'/%3e%3cpath%20d='M24.0004%2034.3636C29.7241%2034.3636%2034.3641%2029.7236%2034.3641%2024C34.3641%2018.2763%2029.7241%2013.6363%2024.0004%2013.6363C18.2768%2013.6363%2013.6368%2018.2763%2013.6368%2024C13.6368%2029.7236%2018.2768%2034.3636%2024.0004%2034.3636Z'%20fill='%23FF0012'/%3e%3c/svg%3e", LM = "data:image/svg+xml,%3csvg%20width='48'%20height='48'%20viewBox='0%200%2048%2048'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M31.3131%206.85714C31.3131%2010.6442%2028.2431%2013.7143%2024.456%2013.7143C23.3283%2013.7143%2022.2642%2013.4421%2021.3259%2012.9598C21.6992%2010.225%2020.8347%207.3537%2018.7324%205.25143C18.493%205.01199%2018.2436%204.78862%2017.9855%204.58129C18.9241%201.91284%2021.4666%200%2024.456%200C28.2431%200%2031.3131%203.07005%2031.3131%206.85714ZM17.1169%206.86806C19.7948%209.54595%2019.7948%2013.8876%2017.1169%2016.5655C16.2327%2017.4498%2015.167%2018.042%2014.0397%2018.3423C12.3654%2016.2198%209.77049%2014.8574%206.85731%2014.8574C6.63055%2014.8574%206.40571%2014.8656%206.18309%2014.8818C4.83822%2012.2979%205.25033%209.03717%207.41944%206.86806C10.0973%204.19018%2014.439%204.19018%2017.1169%206.86806ZM33.5996%206.85736C33.5996%209.94847%2032.0656%2012.6813%2029.7173%2014.3361C30.0512%2015.2076%2030.5695%2016.0246%2031.272%2016.7271C33.9499%2019.405%2038.2916%2019.405%2040.9694%2016.7271C43.6473%2014.0492%2043.6473%209.70752%2040.9694%207.02964C38.9515%205.01167%2035.9887%204.51438%2033.5051%205.53776C33.5673%205.96863%2033.5996%206.40923%2033.5996%206.85736ZM18.3769%2033.933C18.0504%2032.9609%2017.5%2032.0475%2016.7257%2031.2731C14.0478%2028.5953%209.7061%2028.5953%207.02822%2031.2731C4.35034%2033.951%204.35034%2038.2927%207.02822%2040.9706C9.16476%2043.1071%2012.3604%2043.5391%2014.9252%2042.2663C14.8801%2041.8982%2014.8568%2041.5233%2014.8568%2041.143C14.8568%2038.2137%2016.2344%2035.6062%2018.3769%2033.933ZM41.1419%2033.1428C41.5171%2033.1428%2041.8871%2033.1202%2042.2505%2033.0763C43.6219%2035.6668%2043.2171%2038.9512%2041.0362%2041.1321C38.3584%2043.81%2034.0167%2043.81%2031.3388%2041.1321C28.6609%2038.4542%2028.6609%2034.1125%2031.3388%2031.4346C32.126%2030.6474%2033.0569%2030.0916%2034.0471%2029.7673C35.7236%2031.827%2038.2791%2033.1428%2041.1419%2033.1428ZM30.4695%2043.4181C30.2115%2043.2109%2029.9622%2042.9875%2029.7228%2042.7482C27.6206%2040.646%2026.7561%2037.7747%2027.1293%2035.0401C26.1909%2034.5577%2025.1267%2034.2854%2023.9989%2034.2854C20.2118%2034.2854%2017.1418%2037.3555%2017.1418%2041.1426C17.1418%2044.9297%2020.2118%2047.9997%2023.9989%2047.9997C26.9884%2047.9997%2029.531%2046.0867%2030.4695%2043.4181ZM13.0785%2026.8874C13.4865%2026.0098%2013.7143%2025.0315%2013.7143%2023.9999C13.7143%2020.2128%2010.6442%2017.1428%206.85714%2017.1428C3.07005%2017.1428%200%2020.2128%200%2023.9999C0%2027.0043%201.93218%2029.5574%204.62171%2030.4844C4.88024%2030.1396%205.16632%2029.8088%205.47995%2029.4952C7.55409%2027.4211%2010.3769%2026.5518%2013.0785%2026.8874ZM42.9775%2018.505C40.7936%2020.6888%2037.7799%2021.537%2034.9515%2021.0494C34.5248%2021.9431%2034.2859%2022.9437%2034.2859%2024C34.2859%2027.7871%2037.356%2030.8572%2041.1431%2030.8572C44.9302%2030.8572%2048.0002%2027.7871%2048.0002%2024C48.0002%2021.1296%2046.2366%2018.6712%2043.7338%2017.6492C43.5025%2017.9461%2043.2504%2018.232%2042.9775%2018.505Z'%20fill='%23FF0012'/%3e%3c/svg%3e", SM = "data:image/svg+xml,%3csvg%20width='104'%20height='68'%20viewBox='0%200%20104%2068'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M8%200C3.58172%200%200%203.58172%200%208V60C0%2064.4183%203.58172%2068%208%2068H96C100.418%2068%20104%2064.4183%20104%2060V8C104%203.58172%20100.418%200%2096%200H8ZM72.7618%209.14397C71.2365%207.61868%2068.7635%207.61868%2067.2382%209.14397L45.144%2031.2382C43.6187%2032.7635%2043.6187%2035.2365%2045.144%2036.7618L67.2382%2058.856C68.7635%2060.3813%2071.2365%2060.3813%2072.7618%2058.856L85.1898%2046.428C85.9524%2045.6654%2085.9524%2044.4289%2085.1898%2043.6662L79.6662%2038.1427C78.9036%2037.38%2077.6671%2037.38%2076.9045%2038.1427L72.0713%2042.9758C70.9274%2044.1198%2069.0726%2044.1198%2067.9287%2042.9758L61.0242%2036.0713C59.8802%2034.9274%2059.8802%2033.0726%2061.0242%2031.9287L67.9287%2025.0242C69.0726%2023.8802%2070.9274%2023.8802%2072.0713%2025.0242L76.9044%2029.8573C77.6671%2030.62%2078.9036%2030.62%2079.6662%2029.8573L85.1898%2024.3338C85.9524%2023.5711%2085.9524%2022.3346%2085.1898%2021.572L72.7618%209.14397Z'%20fill='%23FF0012'/%3e%3c/svg%3e", EM = "data:image/svg+xml,%3csvg%20width='400'%20height='122'%20viewBox='0%200%20400%20122'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M60.9176%200C27.2737%20-2.94124e-06%202.94135e-06%2027.2737%200%2060.9176C-2.94112e-06%2094.5614%2027.2737%20121.835%2060.9176%20121.835C94.5614%20121.835%20121.835%2094.5614%20121.835%2060.9176C121.835%2027.2737%2094.5614%202.94124e-06%2060.9176%200ZM60.9179%20103.56C84.4686%20103.56%20103.56%2084.4683%20103.56%2060.9176C103.56%2037.3669%2084.4686%2018.2753%2060.9179%2018.2753C37.3672%2018.2753%2018.2756%2037.3669%2018.2756%2060.9176C18.2756%2084.4683%2037.3672%20103.56%2060.9179%20103.56ZM60.9179%20109.652C87.8329%20109.652%20109.652%2087.8327%20109.652%2060.9176C109.652%2034.0026%2087.8329%2012.1836%2060.9179%2012.1836C34.0028%2012.1836%2012.1838%2034.0026%2012.1838%2060.9176C12.1838%2087.8327%2034.0028%20109.652%2060.9179%20109.652ZM49.2875%2044.7644C48.0386%2043.5154%2046.0136%2043.5154%2044.7646%2044.7644C43.5157%2046.0134%2043.5157%2048.0383%2044.7647%2049.2873L56.395%2060.9176L44.7647%2072.5479C43.5157%2073.7969%2043.5157%2075.8219%2044.7647%2077.0708C46.0136%2078.3198%2048.0386%2078.3198%2049.2876%2077.0708L60.9179%2065.4405L72.5482%2077.0708C73.7971%2078.3198%2075.8221%2078.3198%2077.0711%2077.0708C78.32%2075.8219%2078.32%2073.7969%2077.0711%2072.5479L65.4408%2060.9176L77.0711%2049.2873C78.3201%2048.0384%2078.32%2046.0134%2077.0711%2044.7644C75.8221%2043.5155%2073.7971%2043.5154%2072.5482%2044.7644L60.9179%2056.3947L49.2875%2044.7644Z'%20fill='%2388BB5E'/%3e%3cpath%20d='M198.432%20106.606V24.6281L184.472%2075.9294H173.644L159.685%2024.6281V106.606H149.248V15.2294H167.643L179.515%2061.9619L191.256%2015.2294H209.26V106.606H198.432Z'%20fill='white'/%3e%3cpath%20d='M251.926%2023.8449L241.359%2073.7102H262.624L251.926%2023.8449ZM269.669%20106.606L264.711%2083.5006H239.271L234.183%20106.606H222.572L244.62%2015.2294H259.623L281.28%20106.606H269.669Z'%20fill='white'/%3e%3cpath%20d='M331.883%20106.606L311.531%2064.7031L306.834%2072.5354V106.606H295.484V15.2294H306.834V55.3044L331.23%2015.2294H343.363L318.576%2055.1739L344.668%20106.606H331.883Z'%20fill='white'/%3e%3cpath%20d='M357.209%20106.606V15.2294H400V24.7586H368.559V54.6517H396.738V64.181H368.559V97.0765H400V106.606H357.209Z'%20fill='white'/%3e%3c/svg%3e";
var d5 = /* @__PURE__ */ ((e) => (e.Success = "success", e.Error = "error", e.Info = "info", e.Pending = "pending", e.Warning = "warning", e))(d5 || {});
const f5 = {
  success: xr,
  info: Q4,
  pending: Bc,
  error: br,
  warning: s5
}, h5 = {
  success: {
    color: "borderPrimary",
    alpha: "FF"
  },
  info: {
    color: "borderPrimary",
    alpha: "FF"
  },
  warning: {
    color: "borderPrimary",
    alpha: "FF"
  },
  error: {
    color: "fillSecondaryRedHover",
    alpha: "FF"
  },
  pending: {
    color: "fillSecondary",
    alpha: "FF"
  }
}, p5 = {
  success: {
    color: "contentGreen",
    alpha: "1A"
  },
  info: {
    color: "borderPrimary",
    alpha: "FF"
  },
  warning: {
    color: "contentLightYellow",
    alpha: "CC"
  },
  error: {
    color: "borderRed",
    alpha: "1A"
  },
  pending: {
    color: "fillSecondary",
    alpha: "FF"
  }
}, m5 = {
  success: "contentGreen",
  info: "contentSecondary",
  warning: "contentSecondary",
  error: "contentRed",
  pending: "contentLightBlue"
}, $a = T(j).withConfig({
  displayName: "alert__Container",
  componentId: "sc-h63w8q-0"
})(({
  theme: e,
  status: t,
  variant: n
}) => {
  const r = n === "default" ? h5[t] : p5[t], o = r ? e.styleguideColors[r.color] : void 0, i = o && /^#[\da-f]{6}$/i.test(o) ? `${o}${r.alpha ?? ""}` : o;
  return {
    minHeight: 52,
    padding: 16,
    borderRadius: e.borderRadius.base,
    backgroundColor: i,
    svg: {
      color: e.styleguideColors[m5[t]]
    }
  };
}), MM = (e) => {
  const {
    message: t,
    title: n,
    status: r,
    scale: o = "sm",
    lineHeight: i = "sm",
    variant: a = "default"
  } = e, s = e.iconSrc ? e.iconSrc : f5[r], l = e.iconSrc ? "" : r;
  return n ? /* @__PURE__ */ d($a, { status: l, itemsSpacing: 8, variant: a, children: /* @__PURE__ */ R(Fe, { itemsSpacing: 8, children: [
    /* @__PURE__ */ R(j, { align: "center", itemsSpacing: 8, children: [
      /* @__PURE__ */ d(we, { src: s, alt: `Alert icon with ${l} status` }),
      /* @__PURE__ */ d(V, { size: 1, lineHeight: i, scale: o, variation: "black", children: n })
    ] }),
    /* @__PURE__ */ d(V, { variation: "black", size: 3, lineHeight: i, scale: o, children: t })
  ] }) }) : /* @__PURE__ */ R($a, { status: l, align: "center", itemsSpacing: 8, variant: a, children: [
    /* @__PURE__ */ d(we, { src: s }),
    /* @__PURE__ */ d(V, { size: 3, lineHeight: i, scale: o, variation: "black", children: t })
  ] });
}, g5 = (e, {
  ttl: t,
  width: n
}) => {
  if (e)
    return e;
};
function Gr(e, t) {
  var n = e[0], r = e[1], o = e[2], i = e[3];
  n = rt(n, r, o, i, t[0], 7, -680876936), i = rt(i, n, r, o, t[1], 12, -389564586), o = rt(o, i, n, r, t[2], 17, 606105819), r = rt(r, o, i, n, t[3], 22, -1044525330), n = rt(n, r, o, i, t[4], 7, -176418897), i = rt(i, n, r, o, t[5], 12, 1200080426), o = rt(o, i, n, r, t[6], 17, -1473231341), r = rt(r, o, i, n, t[7], 22, -45705983), n = rt(n, r, o, i, t[8], 7, 1770035416), i = rt(i, n, r, o, t[9], 12, -1958414417), o = rt(o, i, n, r, t[10], 17, -42063), r = rt(r, o, i, n, t[11], 22, -1990404162), n = rt(n, r, o, i, t[12], 7, 1804603682), i = rt(i, n, r, o, t[13], 12, -40341101), o = rt(o, i, n, r, t[14], 17, -1502002290), r = rt(r, o, i, n, t[15], 22, 1236535329), n = ot(n, r, o, i, t[1], 5, -165796510), i = ot(i, n, r, o, t[6], 9, -1069501632), o = ot(o, i, n, r, t[11], 14, 643717713), r = ot(r, o, i, n, t[0], 20, -373897302), n = ot(n, r, o, i, t[5], 5, -701558691), i = ot(i, n, r, o, t[10], 9, 38016083), o = ot(o, i, n, r, t[15], 14, -660478335), r = ot(r, o, i, n, t[4], 20, -405537848), n = ot(n, r, o, i, t[9], 5, 568446438), i = ot(i, n, r, o, t[14], 9, -1019803690), o = ot(o, i, n, r, t[3], 14, -187363961), r = ot(r, o, i, n, t[8], 20, 1163531501), n = ot(n, r, o, i, t[13], 5, -1444681467), i = ot(i, n, r, o, t[2], 9, -51403784), o = ot(o, i, n, r, t[7], 14, 1735328473), r = ot(r, o, i, n, t[12], 20, -1926607734), n = it(n, r, o, i, t[5], 4, -378558), i = it(i, n, r, o, t[8], 11, -2022574463), o = it(o, i, n, r, t[11], 16, 1839030562), r = it(r, o, i, n, t[14], 23, -35309556), n = it(n, r, o, i, t[1], 4, -1530992060), i = it(i, n, r, o, t[4], 11, 1272893353), o = it(o, i, n, r, t[7], 16, -155497632), r = it(r, o, i, n, t[10], 23, -1094730640), n = it(n, r, o, i, t[13], 4, 681279174), i = it(i, n, r, o, t[0], 11, -358537222), o = it(o, i, n, r, t[3], 16, -722521979), r = it(r, o, i, n, t[6], 23, 76029189), n = it(n, r, o, i, t[9], 4, -640364487), i = it(i, n, r, o, t[12], 11, -421815835), o = it(o, i, n, r, t[15], 16, 530742520), r = it(r, o, i, n, t[2], 23, -995338651), n = at(n, r, o, i, t[0], 6, -198630844), i = at(i, n, r, o, t[7], 10, 1126891415), o = at(o, i, n, r, t[14], 15, -1416354905), r = at(r, o, i, n, t[5], 21, -57434055), n = at(n, r, o, i, t[12], 6, 1700485571), i = at(i, n, r, o, t[3], 10, -1894986606), o = at(o, i, n, r, t[10], 15, -1051523), r = at(r, o, i, n, t[1], 21, -2054922799), n = at(n, r, o, i, t[8], 6, 1873313359), i = at(i, n, r, o, t[15], 10, -30611744), o = at(o, i, n, r, t[6], 15, -1560198380), r = at(r, o, i, n, t[13], 21, 1309151649), n = at(n, r, o, i, t[4], 6, -145523070), i = at(i, n, r, o, t[11], 10, -1120210379), o = at(o, i, n, r, t[2], 15, 718787259), r = at(r, o, i, n, t[9], 21, -343485551), e[0] = In(n, e[0]), e[1] = In(r, e[1]), e[2] = In(o, e[2]), e[3] = In(i, e[3]);
}
function _r(e, t, n, r, o, i) {
  return t = In(In(t, e), In(r, i)), In(t << o | t >>> 32 - o, n);
}
function rt(e, t, n, r, o, i, a) {
  return _r(t & n | ~t & r, e, t, o, i, a);
}
function ot(e, t, n, r, o, i, a) {
  return _r(t & r | n & ~r, e, t, o, i, a);
}
function it(e, t, n, r, o, i, a) {
  return _r(t ^ n ^ r, e, t, o, i, a);
}
function at(e, t, n, r, o, i, a) {
  return _r(n ^ (t | ~r), e, t, o, i, a);
}
function v5(e) {
  var t = e.length, n = [1732584193, -271733879, -1732584194, 271733878], r;
  for (r = 64; r <= e.length; r += 64)
    Gr(n, y5(e.substring(r - 64, r)));
  e = e.substring(r - 64);
  var o = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
  for (r = 0; r < e.length; r++) o[r >> 2] |= e.charCodeAt(r) << (r % 4 << 3);
  if (o[r >> 2] |= 128 << (r % 4 << 3), r > 55)
    for (Gr(n, o), r = 0; r < 16; r++) o[r] = 0;
  return o[14] = t * 8, Gr(n, o), n;
}
function y5(e) {
  var t = [], n;
  for (n = 0; n < 64; n += 4)
    t[n >> 2] = e.charCodeAt(n) + (e.charCodeAt(n + 1) << 8) + (e.charCodeAt(n + 2) << 16) + (e.charCodeAt(n + 3) << 24);
  return t;
}
var Wa = "0123456789abcdef".split("");
function C5(e) {
  for (var t = "", n = 0; n < 4; n++) t += Wa[e >> n * 8 + 4 & 15] + Wa[e >> n * 8 & 15];
  return t;
}
function w5(e) {
  for (var t = 0; t < e.length; t++) e[t] = C5(e[t]);
  return e.join("");
}
function $c(e) {
  return w5(v5(e));
}
function In(e, t) {
  return e + t & 4294967295;
}
$c("hello") != "5d41402abc4b2a76b9719d911017c592";
const b5 = (e, t, n = 20, r = 5) => {
  let o = "white", i = $c(t), a = Math.floor(n / r), s = i.slice(0, 6), l = i.split("").map((u) => parseInt(u, 16) < 8 ? 0 : 1), c = [];
  c[0] = c[4] = l.slice(0, 5), c[1] = c[3] = l.slice(5, 10), c[2] = l.slice(10, 15), e.imageSmoothingEnabled = !1, e.clearRect(0, 0, n, n), c.forEach((u, f) => {
    u.forEach((h, p) => {
      h ? (e.fillStyle = "#" + s, e.fillRect(a * f, a * p, a, a)) : (e.fillStyle = o, e.fillRect(a * f, a * p, a, a));
    });
  });
}, x5 = (e, t = 20) => {
  const n = Math.floor(0.6 * t), r = Math.floor(1 / 5 * t), o = `<svg width="${n}" height="${n}" viewBox="0 0 19 18" fill="none" xmlns="http://www.w3.org/2000/svg" class="sc-eCssSg hqywXm"><path fill-rule="evenodd" clip-rule="evenodd" d="M5.90629 4.15942L6.3825 2.21968C6.59237 1.3617 7.45803 0.836303 8.31601 1.04617C9.10249 1.23855 9.60951 1.98198 9.5269 2.76541L9.48952 2.97968L9.19874 4.15942H12.3291L12.7701 2.24253C12.9509 1.45331 13.6868 0.935429 14.4714 1.00653L14.6862 1.04076C15.4754 1.22157 15.9933 1.95748 15.9222 2.74204L15.888 2.95683L15.6109 4.15942L16.4128 4.15972C17.2224 4.15972 17.8916 4.76139 17.9975 5.54202L18.0121 5.75903C18.0121 6.5687 17.4104 7.23784 16.6298 7.34374L16.4128 7.35834L14.8774 7.35804L14.1033 10.74L15.3757 10.742C16.1853 10.742 16.8545 11.3437 16.9604 12.1243L16.975 12.3414C16.975 13.151 16.3733 13.8202 15.5927 13.9261L15.3757 13.9407L13.3697 13.9387L12.9553 15.7575C12.7745 16.5467 12.0386 17.0646 11.2541 16.9935L11.0393 16.9592C10.25 16.7784 9.73216 16.0425 9.80326 15.258L9.83749 15.0432L10.088 13.9387H6.80617L6.35836 15.7803C6.16598 16.5668 5.42256 17.0738 4.63912 16.9912L4.42485 16.9538C3.63837 16.7614 3.13135 16.018 3.21396 15.2346L3.25135 15.0203L3.51372 13.9387L2.59919 13.9407C1.78952 13.9407 1.12038 13.339 1.01448 12.5584L0.999878 12.3414C0.999878 11.5317 1.60155 10.8625 2.38217 10.7566L2.59919 10.742L4.29632 10.74L5.1237 7.35804L3.62463 7.35834C2.81496 7.35834 2.14582 6.75667 2.03992 5.97605L2.02532 5.75903C2.02532 4.94936 2.62699 4.28022 3.40762 4.17432L3.62463 4.15972L5.90629 4.15942ZM11.5957 7.35805H8.41626L7.58888 10.7401H10.8216L11.5957 7.35805Z" fill="white"></path><path d="M6.3825 2.21968L6.86808 2.33889L6.86818 2.33848L6.3825 2.21968ZM5.90629 4.15942L5.90636 4.65942L6.2984 4.65937L6.39187 4.27863L5.90629 4.15942ZM8.31601 1.04617L8.43481 0.560492L8.43481 0.560492L8.31601 1.04617ZM9.5269 2.76541L10.0195 2.85135L10.0224 2.83468L10.0241 2.81785L9.5269 2.76541ZM9.48952 2.97968L9.97499 3.09934L9.97911 3.0826L9.98208 3.06562L9.48952 2.97968ZM9.19874 4.15942L8.71327 4.03977L8.56054 4.65942H9.19874V4.15942ZM12.3291 4.15942V4.65942H12.7271L12.8164 4.27153L12.3291 4.15942ZM12.7701 2.24253L13.2574 2.35463L13.2575 2.35419L12.7701 2.24253ZM14.4714 1.00653L14.5501 0.512759L14.5334 0.510095L14.5165 0.508568L14.4714 1.00653ZM14.6862 1.04076L14.7979 0.553386L14.7815 0.549634L14.7649 0.54699L14.6862 1.04076ZM15.9222 2.74204L16.416 2.82073L16.4186 2.80401L16.4202 2.78716L15.9222 2.74204ZM15.888 2.95683L16.3752 3.06909L16.3791 3.05242L16.3817 3.03552L15.888 2.95683ZM15.6109 4.15942L15.1237 4.04717L14.9827 4.65919L15.6107 4.65942L15.6109 4.15942ZM16.4128 4.15972L16.4126 4.65972H16.4128V4.15972ZM17.9975 5.54202L18.4964 5.50846L18.4952 5.49157L18.4929 5.4748L17.9975 5.54202ZM18.0121 5.75903H18.5121V5.74223L18.511 5.72548L18.0121 5.75903ZM16.6298 7.34374L16.6634 7.84261L16.6802 7.84148L16.697 7.8392L16.6298 7.34374ZM16.4128 7.35834L16.4127 7.85834L16.4295 7.85834L16.4463 7.85721L16.4128 7.35834ZM14.8774 7.35804L14.8775 6.85804L14.4789 6.85797L14.39 7.24649L14.8774 7.35804ZM14.1033 10.74L13.6159 10.6285L13.4761 11.2391L14.1025 11.24L14.1033 10.74ZM15.3757 10.742L15.3749 11.242H15.3757V10.742ZM16.9604 12.1243L17.4592 12.0908L17.4581 12.0739L17.4558 12.0571L16.9604 12.1243ZM16.975 12.3414H17.475V12.3246L17.4738 12.3078L16.975 12.3414ZM15.5927 13.9261L15.6262 14.4249L15.6431 14.4238L15.6599 14.4215L15.5927 13.9261ZM15.3757 13.9407L15.3752 14.4407L15.3922 14.4407L15.4092 14.4395L15.3757 13.9407ZM13.3697 13.9387L13.3702 13.4387L12.9709 13.4383L12.8822 13.8276L13.3697 13.9387ZM12.9553 15.7575L13.4427 15.8691L13.4428 15.8685L12.9553 15.7575ZM11.2541 16.9935L11.1754 17.4872L11.1921 17.4899L11.2089 17.4914L11.2541 16.9935ZM11.0393 16.9592L10.9276 17.4466L10.944 17.4504L10.9606 17.453L11.0393 16.9592ZM9.80326 15.258L9.30949 15.1793L9.30682 15.196L9.3053 15.2128L9.80326 15.258ZM9.83749 15.0432L9.34987 14.9326L9.34628 14.9484L9.34372 14.9645L9.83749 15.0432ZM10.088 13.9387L10.5756 14.0492L10.714 13.4387H10.088V13.9387ZM6.80617 13.9387V13.4387H6.41318L6.32033 13.8205L6.80617 13.9387ZM6.35836 15.7803L6.84404 15.8991L6.84421 15.8985L6.35836 15.7803ZM4.63912 16.9912L4.55319 17.4838L4.56986 17.4867L4.58669 17.4885L4.63912 16.9912ZM4.42485 16.9538L4.30605 17.4395L4.32237 17.4435L4.33892 17.4464L4.42485 16.9538ZM3.21396 15.2346L2.7214 15.1487L2.71849 15.1653L2.71672 15.1822L3.21396 15.2346ZM3.25135 15.0203L2.76544 14.9025L2.76159 14.9183L2.75879 14.9344L3.25135 15.0203ZM3.51372 13.9387L3.99963 14.0565L4.14985 13.4373L3.51263 13.4387L3.51372 13.9387ZM2.59919 13.9407L2.59919 14.4407L2.60028 14.4407L2.59919 13.9407ZM1.01448 12.5584L0.515605 12.5919L0.516741 12.6088L0.519016 12.6256L1.01448 12.5584ZM0.999878 12.3414H0.499878V12.3582L0.501006 12.3749L0.999878 12.3414ZM2.38217 10.7566L2.34862 10.2578L2.33173 10.2589L2.31496 10.2612L2.38217 10.7566ZM2.59919 10.742L2.5986 10.242L2.5821 10.2421L2.56563 10.2432L2.59919 10.742ZM4.29632 10.74L4.29691 11.24L4.68886 11.2396L4.782 10.8589L4.29632 10.74ZM5.1237 7.35804L5.60937 7.47686L5.76079 6.85792L5.1236 6.85804L5.1237 7.35804ZM3.62463 7.35834L3.62463 7.85834L3.62473 7.85834L3.62463 7.35834ZM2.03992 5.97605L1.54105 6.00961L1.54219 6.0265L1.54446 6.04327L2.03992 5.97605ZM2.02532 5.75903H1.52532V5.77583L1.52645 5.79259L2.02532 5.75903ZM3.40762 4.17432L3.37405 3.67545L3.35717 3.67659L3.3404 3.67886L3.40762 4.17432ZM3.62463 4.15972L3.62457 3.65972L3.6078 3.65972L3.59107 3.66085L3.62463 4.15972ZM8.41626 7.35805V6.85805H8.02384L7.93058 7.23923L8.41626 7.35805ZM11.5957 7.35805L12.0831 7.4696L12.2231 6.85805H11.5957V7.35805ZM7.58888 10.7401L7.10321 10.6212L6.95182 11.2401H7.58888V10.7401ZM10.8216 10.7401V11.2401H11.2201L11.309 10.8516L10.8216 10.7401ZM5.89692 2.10047L5.42071 4.04021L6.39187 4.27863L6.86808 2.33889L5.89692 2.10047ZM8.43481 0.560492C7.3086 0.28501 6.1723 0.974664 5.89682 2.10088L6.86818 2.33848C7.01244 1.74874 7.60746 1.3876 8.19721 1.53185L8.43481 0.560492ZM10.0241 2.81785C10.1326 1.789 9.46757 0.813115 8.43481 0.560492L8.19721 1.53185C8.73741 1.66399 9.08639 2.17497 9.02966 2.71298L10.0241 2.81785ZM9.98208 3.06562L10.0195 2.85135L9.03434 2.67948L8.99696 2.89375L9.98208 3.06562ZM9.68421 4.27908L9.97499 3.09934L9.00405 2.86003L8.71327 4.03977L9.68421 4.27908ZM12.3291 3.65942H9.19874V4.65942H12.3291V3.65942ZM12.2829 2.13043L11.8418 4.04732L12.8164 4.27153L13.2574 2.35463L12.2829 2.13043ZM14.5165 0.508568C13.4862 0.415197 12.5202 1.09452 12.2828 2.13087L13.2575 2.35419C13.3817 1.8121 13.8875 1.45566 14.4263 1.50449L14.5165 0.508568ZM14.7649 0.54699L14.5501 0.512759L14.3927 1.5003L14.6075 1.53453L14.7649 0.54699ZM16.4202 2.78716C16.5135 1.75683 15.8342 0.790818 14.7979 0.553386L14.5745 1.52813C15.1166 1.65232 15.4731 2.15812 15.4242 2.69691L16.4202 2.78716ZM16.3817 3.03552L16.416 2.82073L15.4284 2.66335L15.3942 2.87814L16.3817 3.03552ZM16.0981 4.27168L16.3752 3.06909L15.4007 2.84458L15.1237 4.04717L16.0981 4.27168ZM16.413 3.65972L15.6111 3.65942L15.6107 4.65942L16.4126 4.65972L16.413 3.65972ZM18.4929 5.4748C18.3539 4.44963 17.476 3.65972 16.4128 3.65972V4.65972C16.9689 4.65972 17.4293 5.07314 17.502 5.60923L18.4929 5.4748ZM18.511 5.72548L18.4964 5.50846L17.4986 5.57557L17.5132 5.79259L18.511 5.72548ZM16.697 7.8392C17.7222 7.70013 18.5121 6.82224 18.5121 5.75903H17.5121C17.5121 6.31516 17.0987 6.77555 16.5626 6.84828L16.697 7.8392ZM16.4463 7.85721L16.6634 7.84261L16.5962 6.84487L16.3792 6.85947L16.4463 7.85721ZM14.8773 7.85804L16.4127 7.85834L16.4129 6.85834L14.8775 6.85804L14.8773 7.85804ZM14.5907 10.8516L15.3648 7.4696L14.39 7.24649L13.6159 10.6285L14.5907 10.8516ZM15.3764 10.242L14.1041 10.2401L14.1025 11.24L15.3749 11.242L15.3764 10.242ZM17.4558 12.0571C17.3167 11.032 16.4389 10.242 15.3757 10.242V11.242C15.9318 11.242 16.3922 11.6555 16.4649 12.1916L17.4558 12.0571ZM17.4738 12.3078L17.4592 12.0908L16.4615 12.1579L16.4761 12.3749L17.4738 12.3078ZM15.6599 14.4215C16.685 14.2825 17.475 13.4046 17.475 12.3414H16.475C16.475 12.8975 16.0615 13.3579 15.5255 13.4306L15.6599 14.4215ZM15.4092 14.4395L15.6262 14.4249L15.5591 13.4272L15.3421 13.4418L15.4092 14.4395ZM13.3692 14.4387L15.3752 14.4407L15.3761 13.4407L13.3702 13.4387L13.3692 14.4387ZM13.4428 15.8685L13.8572 14.0497L12.8822 13.8276L12.4678 15.6464L13.4428 15.8685ZM11.2089 17.4914C12.2393 17.5848 13.2053 16.9055 13.4427 15.8691L12.468 15.6458C12.3438 16.1879 11.838 16.5443 11.2992 16.4955L11.2089 17.4914ZM10.9606 17.453L11.1754 17.4872L11.3328 16.4997L11.118 16.4655L10.9606 17.453ZM9.3053 15.2128C9.21192 16.2432 9.89124 17.2092 10.9276 17.4466L11.1509 16.4719C10.6088 16.3477 10.2524 15.8419 10.3012 15.3031L9.3053 15.2128ZM9.34372 14.9645L9.30949 15.1793L10.297 15.3367L10.3313 15.1219L9.34372 14.9645ZM9.60033 13.8281L9.34987 14.9326L10.3251 15.1537L10.5756 14.0492L9.60033 13.8281ZM6.80617 14.4387H10.088V13.4387H6.80617V14.4387ZM6.84421 15.8985L7.29201 14.0568L6.32033 13.8205L5.87252 15.6622L6.84421 15.8985ZM4.58669 17.4885C5.61554 17.5969 6.59142 16.9319 6.84404 15.8991L5.87268 15.6615C5.74054 16.2017 5.22957 16.5507 4.69156 16.494L4.58669 17.4885ZM4.33892 17.4464L4.55319 17.4838L4.72506 16.4986L4.51079 16.4613L4.33892 17.4464ZM2.71672 15.1822C2.60823 16.211 3.27329 17.1869 4.30605 17.4395L4.54365 16.4681C4.00345 16.336 3.65447 15.825 3.71121 15.287L2.71672 15.1822ZM2.75879 14.9344L2.7214 15.1487L3.70652 15.3205L3.74391 15.1063L2.75879 14.9344ZM3.02782 13.8208L2.76544 14.9025L3.73725 15.1382L3.99963 14.0565L3.02782 13.8208ZM2.60028 14.4407L3.51482 14.4387L3.51263 13.4387L2.5981 13.4407L2.60028 14.4407ZM0.519016 12.6256C0.658092 13.6507 1.53598 14.4407 2.59919 14.4407V13.4407C2.04306 13.4407 1.58267 13.0272 1.50994 12.4912L0.519016 12.6256ZM0.501006 12.3749L0.515605 12.5919L1.51335 12.5248L1.49875 12.3078L0.501006 12.3749ZM2.31496 10.2612C1.28979 10.4003 0.499878 11.2781 0.499878 12.3414H1.49988C1.49988 11.7852 1.9133 11.3248 2.44939 11.2521L2.31496 10.2612ZM2.56563 10.2432L2.34862 10.2578L2.41573 11.2555L2.63274 11.2409L2.56563 10.2432ZM4.29573 10.24L2.5986 10.242L2.59978 11.242L4.29691 11.24L4.29573 10.24ZM4.63802 7.23923L3.81064 10.6212L4.782 10.8589L5.60937 7.47686L4.63802 7.23923ZM3.62473 7.85834L5.1238 7.85804L5.1236 6.85804L3.62453 6.85834L3.62473 7.85834ZM1.54446 6.04327C1.68354 7.06843 2.56143 7.85834 3.62463 7.85834V6.85834C3.0685 6.85834 2.60811 6.44492 2.53538 5.90884L1.54446 6.04327ZM1.52645 5.79259L1.54105 6.00961L2.53879 5.94249L2.52419 5.72547L1.52645 5.79259ZM3.3404 3.67886C2.31524 3.81794 1.52532 4.69582 1.52532 5.75903H2.52532C2.52532 5.2029 2.93874 4.74251 3.47483 4.66978L3.3404 3.67886ZM3.59107 3.66085L3.37405 3.67545L3.44118 4.67319L3.6582 4.65859L3.59107 3.66085ZM5.90623 3.65942L3.62457 3.65972L3.6247 4.65972L5.90636 4.65942L5.90623 3.65942ZM8.41626 7.85805H11.5957V6.85805H8.41626V7.85805ZM8.07456 10.8589L8.90194 7.47687L7.93058 7.23923L7.10321 10.6212L8.07456 10.8589ZM10.8216 10.2401H7.58888V11.2401H10.8216V10.2401ZM11.1083 7.2465L10.3342 10.6285L11.309 10.8516L12.0831 7.4696L11.1083 7.2465Z" fill="#DFE1E4"></path></svg>`, i = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(o), a = new Image();
  a.onload = function() {
    e.drawImage(a, r, r);
  }, a.src = i;
}, C0 = 5, _5 = ({
  hexString: e,
  size: t = 20
}) => {
  const n = e.toLowerCase();
  let r = Math.floor(t / C0);
  const i = {
    borderRadius: `${Math.floor(1 / 10 * t)}px`,
    backgroundColor: "rgb(152, 157, 178)"
  }, a = ne(null), s = ne(0);
  return ie(() => {
    if (a.current) {
      const l = a.current.getContext("2d");
      l && (l.canvas.height = r * C0, l.canvas.width = r * C0, n.startsWith("01") && n.length === 66 || n.startsWith("02") && n.length === 68 ? s.current = requestAnimationFrame(() => b5(l, n, t, C0)) : s.current = requestAnimationFrame(() => x5(l, t)));
    }
    return () => cancelAnimationFrame(s.current);
  }, [r, e]), /* @__PURE__ */ d("canvas", { className: "account-identicon", style: i, ref: a });
}, L5 = (e) => e == null ? !1 : new RegExp("^([0-9A-Fa-f]){64}$").test(e.trim()), Za = (e = "default") => {
  const t = {
    tiny: 2,
    small: 2,
    default: 2,
    average: 4,
    semiMedium: 4,
    medium: 12,
    big: 12
  };
  return t[e] || t.default;
}, _o = (e = "default") => {
  const t = {
    tiny: 16,
    small: 20,
    average: 28,
    default: 32,
    semiMedium: 56,
    medium: 80,
    big: 124
  };
  return t[e] || t.default;
}, S5 = (e = "default") => {
  const t = {
    tiny: "contentTertiary",
    small: "contentTertiary",
    default: "contentQuaternary",
    average: "contentQuaternary",
    semiMedium: "contentQuaternary",
    medium: "contentQuaternary",
    big: "contentQuaternary"
  };
  return t[e] || t.default;
}, Wc = (e = "default") => ({
  tiny: 0,
  small: 0,
  default: 4,
  average: 4,
  semiMedium: 4,
  medium: 4,
  big: 0
})[e], jr = T.div.withConfig({
  displayName: "avatar__BackgroundWrapper",
  componentId: "sc-1p1ar3a-0"
})(({
  theme: e,
  sizeType: t,
  withBgColor: n = !1
}) => ({
  borderRadius: Za(t),
  height: _o(t),
  width: _o(t),
  padding: 0,
  margin: Wc(t),
  backgroundColor: n ? e.styleguideColors[S5(t)] : "transparent",
  "& > canvas": {
    borderRadius: Za(t)
  }
})), E5 = T.div.withConfig({
  displayName: "avatar__IconHashWrapper",
  componentId: "sc-1p1ar3a-1"
})(({
  theme: e
}) => ({
  color: e.styleguideColors.contentOnFill,
  height: "100%",
  display: "flex",
  justifyContent: "center",
  alignItems: "center"
})), It = Le.forwardRef(function(t, n) {
  const {
    loading: r,
    hash: o,
    src: i,
    size: a = "default",
    transparentBg: s = !1,
    ...l
  } = t, c = _o(a), u = 2, f = "86400";
  if (r || !o && !i)
    return /* @__PURE__ */ d("div", { ...l, children: /* @__PURE__ */ d(y2, { style: {
      borderRadius: 2,
      width: c,
      fontSize: `${c}px`,
      margin: Wc(a)
    } }) });
  if (i) {
    const h = g5(i, {
      ttl: f,
      width: c * u
    });
    return /* @__PURE__ */ d("span", { ref: n, ...l, children: /* @__PURE__ */ d(jr, { sizeType: a, style: {
      background: `url("${h}") center / contain no-repeat`
    }, children: /* @__PURE__ */ d("div", { style: {
      width: c,
      height: c
    } }) }) });
  }
  return o && L5(o) ? /* @__PURE__ */ d("span", { ref: n, ...l, children: /* @__PURE__ */ d(jr, { sizeType: a, withBgColor: !s, children: /* @__PURE__ */ d(E5, { children: /* @__PURE__ */ d(we, { src: Y4, size: c - 8 }) }) }) }) : /* @__PURE__ */ d("span", { ref: n, ...l, children: /* @__PURE__ */ d(jr, { sizeType: a, children: o && /* @__PURE__ */ d(_5, { hexString: o, size: c, ...l }) }) });
});
It.displayName = "Avatar";
function Lr(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
function M5(e) {
  if (Object.prototype.hasOwnProperty.call(e, "__esModule")) return e;
  var t = e.default;
  if (typeof t == "function") {
    var n = function r() {
      var o = !1;
      try {
        o = this instanceof r;
      } catch {
      }
      return o ? Reflect.construct(t, arguments, this.constructor) : t.apply(this, arguments);
    };
    n.prototype = t.prototype;
  } else n = {};
  return Object.defineProperty(n, "__esModule", { value: !0 }), Object.keys(e).forEach(function(r) {
    var o = Object.getOwnPropertyDescriptor(e, r);
    Object.defineProperty(n, r, o.get ? o : {
      enumerable: !0,
      get: function() {
        return e[r];
      }
    });
  }), n;
}
var Kr, za;
function I5() {
  return za || (za = 1, Kr = function() {
    var e = document.getSelection();
    if (!e.rangeCount)
      return function() {
      };
    for (var t = document.activeElement, n = [], r = 0; r < e.rangeCount; r++)
      n.push(e.getRangeAt(r));
    switch (t.tagName.toUpperCase()) {
      // .toUpperCase handles XHTML
      case "INPUT":
      case "TEXTAREA":
        t.blur();
        break;
      default:
        t = null;
        break;
    }
    return e.removeAllRanges(), function() {
      e.type === "Caret" && e.removeAllRanges(), e.rangeCount || n.forEach(function(o) {
        e.addRange(o);
      }), t && t.focus();
    };
  }), Kr;
}
var qr, Ua;
function P5() {
  if (Ua) return qr;
  Ua = 1;
  var e = I5(), t = {
    "text/plain": "Text",
    "text/html": "Url",
    default: "Text"
  }, n = "Copy to clipboard: #{key}, Enter";
  function r(i) {
    var a = (/mac os x/i.test(navigator.userAgent) ? "⌘" : "Ctrl") + "+C";
    return i.replace(/#{\s*key\s*}/g, a);
  }
  function o(i, a) {
    var s, l, c, u, f, h, p = !1;
    a || (a = {}), s = a.debug || !1;
    try {
      c = e(), u = document.createRange(), f = document.getSelection(), h = document.createElement("span"), h.textContent = i, h.ariaHidden = "true", h.style.all = "unset", h.style.position = "fixed", h.style.top = 0, h.style.clip = "rect(0, 0, 0, 0)", h.style.whiteSpace = "pre", h.style.webkitUserSelect = "text", h.style.MozUserSelect = "text", h.style.msUserSelect = "text", h.style.userSelect = "text", h.addEventListener("copy", function(g) {
        if (g.stopPropagation(), a.format)
          if (g.preventDefault(), typeof g.clipboardData > "u") {
            s && console.warn("unable to use e.clipboardData"), s && console.warn("trying IE specific stuff"), window.clipboardData.clearData();
            var m = t[a.format] || t.default;
            window.clipboardData.setData(m, i);
          } else
            g.clipboardData.clearData(), g.clipboardData.setData(a.format, i);
        a.onCopy && (g.preventDefault(), a.onCopy(g.clipboardData));
      }), document.body.appendChild(h), u.selectNodeContents(h), f.addRange(u);
      var v = document.execCommand("copy");
      if (!v)
        throw new Error("copy command was unsuccessful");
      p = !0;
    } catch (g) {
      s && console.error("unable to copy using execCommand: ", g), s && console.warn("trying IE specific stuff");
      try {
        window.clipboardData.setData(a.format || "text", i), a.onCopy && a.onCopy(window.clipboardData), p = !0;
      } catch (m) {
        s && console.error("unable to copy using clipboardData: ", m), s && console.error("falling back to prompt"), l = r("message" in a ? a.message : n), window.prompt(l, i);
      }
    } finally {
      f && (typeof f.removeRange == "function" ? f.removeRange(u) : f.removeAllRanges()), h && document.body.removeChild(h), c();
    }
    return p;
  }
  return qr = o, qr;
}
var k5 = P5();
const Zc = /* @__PURE__ */ Lr(k5), Ga = {
  blue: "contentBlue",
  gray: "contentTertiary",
  green: "contentGreen"
}, T5 = Ic(["0%{opacity:0;}25%{opacity:1;}75%{opacity:1;}100%{opacity:0;}"]), H5 = T.span.withConfig({
  displayName: "copy__StyledContainer",
  componentId: "sc-1fp6ltg-0"
})(["line-height:20px;cursor:pointer;position:relative;> :not(:first-child){margin-left:8px;}pointer-events:", ";animation:", ";& svg{color:", ";path{fill:", ";}:hover{color:", ";path{fill:", ";}}:active{color:", ";path{fill:", ";}}}"], (e) => e.isCopied ? "none" : "initial", (e) => e.isCopied ? qd(["", " 3s"], T5) : "none", (e) => e.isCopied ? e.theme.styleguideColors.contentGreen : e.theme.styleguideColors.contentTertiary, (e) => e.isCopied ? e.theme.styleguideColors.contentGreen : e.theme.styleguideColors.contentTertiary, (e) => e.theme.styleguideColors.fillPrimaryBlue, (e) => e.theme.styleguideColors.fillPrimaryBlue, (e) => e.theme.styleguideColors.fillPrimaryBlueClick, (e) => e.theme.styleguideColors.fillPrimaryBlueClick), D5 = T(we).withConfig({
  displayName: "copy__StyledSvgIcon",
  componentId: "sc-1fp6ltg-1"
})(({
  theme: e,
  variation: t = "blue"
}) => e.withMedia({
  color: e.styleguideColors[Ga[t]],
  path: {
    fill: e.styleguideColors[Ga[t]]
  }
})), Sr = ({
  value: e,
  label: t,
  copiedLabel: n = "Copied!",
  variation: r,
  styles: o,
  minified: i = !1
}) => {
  const [a, s] = ve(!1), l = a ? xr : Fc, c = a ? n : t ?? (i ? "Copy" : "Copy Public Key"), u = a ? "green" : "black", f = (h) => {
    h?.stopPropagation(), e && (Zc(e), s(!0), setTimeout(() => s(!1), 2800));
  };
  return /* @__PURE__ */ d(j, { style: o, align: "center", itemsSpacing: 8, children: /* @__PURE__ */ R(H5, { onClick: f, isCopied: a, role: "button", "aria-label": c, tabIndex: 0, onKeyDown: (h) => {
    (h.key === "Enter" || h.key === " ") && (h.preventDefault(), f());
  }, children: [
    /* @__PURE__ */ d(D5, { variation: r, size: 16, src: l, role: "img", alt: "Copy button" }),
    !i && /* @__PURE__ */ d(V, { size: 3, variation: u, children: c })
  ] }) });
}, A5 = (e, t) => ({
  primaryBlue: {
    color: e.styleguideColors.contentBlue,
    hover: e.styleguideColors.fillPrimaryBlueHover,
    active: e.styleguideColors.fillPrimaryBlueClick
  },
  primaryRed: {
    color: e.styleguideColors.fillPrimaryRed,
    hover: e.styleguideColors.fillPrimaryRedHover,
    active: e.styleguideColors.fillPrimaryRedClick
  },
  hash: {
    color: e.styleguideColors.contentBlue,
    hover: e.styleguideColors.contentRed,
    active: e.styleguideColors.fillPrimaryRedClick
  }
})[t] || {
  color: "inherit",
  hover: "inherit",
  active: "inherit"
}, N5 = T.a.withConfig({
  displayName: "link__StyledLink",
  componentId: "sc-npzuii-0"
})(({
  theme: e,
  color: t,
  lineHeight: n = "sm"
}) => {
  const r = A5(e, t);
  return {
    textDecoration: "none",
    lineHeight: Ie({
      sm: "1.5rem",
      xs: "1.25rem"
    }, n),
    color: r.color,
    "&:hover, &:hover > *": {
      color: r.hover
    },
    "&:active, &:active > *": {
      color: r.active
    }
  };
}), ct = Le.forwardRef(function({
  color: t = "primaryRed",
  ...n
}, r) {
  return /* @__PURE__ */ d(N5, { ref: r, target: "_blank", color: t, ...n });
});
var Lo = function(e, t) {
  return Lo = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(n, r) {
    n.__proto__ = r;
  } || function(n, r) {
    for (var o in r) Object.prototype.hasOwnProperty.call(r, o) && (n[o] = r[o]);
  }, Lo(e, t);
};
function Kt(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Class extends value " + String(t) + " is not a constructor or null");
  Lo(e, t);
  function n() {
    this.constructor = e;
  }
  e.prototype = t === null ? Object.create(t) : (n.prototype = t.prototype, new n());
}
var se = function() {
  return se = Object.assign || function(t) {
    for (var n, r = 1, o = arguments.length; r < o; r++) {
      n = arguments[r];
      for (var i in n) Object.prototype.hasOwnProperty.call(n, i) && (t[i] = n[i]);
    }
    return t;
  }, se.apply(this, arguments);
};
function R5(e, t) {
  var n = {};
  for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var o = 0, r = Object.getOwnPropertySymbols(e); o < r.length; o++)
      t.indexOf(r[o]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[o]) && (n[r[o]] = e[r[o]]);
  return n;
}
function dn(e, t, n) {
  if (n || arguments.length === 2) for (var r = 0, o = t.length, i; r < o; r++)
    (i || !(r in t)) && (i || (i = Array.prototype.slice.call(t, 0, r)), i[r] = t[r]);
  return e.concat(i || Array.prototype.slice.call(t));
}
function Yt(e, t) {
  var n = t && t.cache ? t.cache : Z5, r = t && t.serializer ? t.serializer : $5, o = t && t.strategy ? t.strategy : F5;
  return o(e, {
    cache: n,
    serializer: r
  });
}
function O5(e) {
  return e == null || typeof e == "number" || typeof e == "boolean";
}
function B5(e, t, n, r) {
  var o = O5(r) ? r : n(r), i = t.get(o);
  return typeof i > "u" && (i = e.call(this, r), t.set(o, i)), i;
}
function zc(e, t, n) {
  var r = Array.prototype.slice.call(arguments, 3), o = n(r), i = t.get(o);
  return typeof i > "u" && (i = e.apply(this, r), t.set(o, i)), i;
}
function Uc(e, t, n, r, o) {
  return n.bind(t, e, r, o);
}
function F5(e, t) {
  var n = e.length === 1 ? B5 : zc;
  return Uc(e, this, n, t.cache.create(), t.serializer);
}
function V5(e, t) {
  return Uc(e, this, zc, t.cache.create(), t.serializer);
}
var $5 = function() {
  return JSON.stringify(arguments);
}, W5 = (
  /** @class */
  (function() {
    function e() {
      this.cache = /* @__PURE__ */ Object.create(null);
    }
    return e.prototype.get = function(t) {
      return this.cache[t];
    }, e.prototype.set = function(t, n) {
      this.cache[t] = n;
    }, e;
  })()
), Z5 = {
  create: function() {
    return new W5();
  }
}, Xt = {
  variadic: V5
}, xe;
(function(e) {
  e[e.EXPECT_ARGUMENT_CLOSING_BRACE = 1] = "EXPECT_ARGUMENT_CLOSING_BRACE", e[e.EMPTY_ARGUMENT = 2] = "EMPTY_ARGUMENT", e[e.MALFORMED_ARGUMENT = 3] = "MALFORMED_ARGUMENT", e[e.EXPECT_ARGUMENT_TYPE = 4] = "EXPECT_ARGUMENT_TYPE", e[e.INVALID_ARGUMENT_TYPE = 5] = "INVALID_ARGUMENT_TYPE", e[e.EXPECT_ARGUMENT_STYLE = 6] = "EXPECT_ARGUMENT_STYLE", e[e.INVALID_NUMBER_SKELETON = 7] = "INVALID_NUMBER_SKELETON", e[e.INVALID_DATE_TIME_SKELETON = 8] = "INVALID_DATE_TIME_SKELETON", e[e.EXPECT_NUMBER_SKELETON = 9] = "EXPECT_NUMBER_SKELETON", e[e.EXPECT_DATE_TIME_SKELETON = 10] = "EXPECT_DATE_TIME_SKELETON", e[e.UNCLOSED_QUOTE_IN_ARGUMENT_STYLE = 11] = "UNCLOSED_QUOTE_IN_ARGUMENT_STYLE", e[e.EXPECT_SELECT_ARGUMENT_OPTIONS = 12] = "EXPECT_SELECT_ARGUMENT_OPTIONS", e[e.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE = 13] = "EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE", e[e.INVALID_PLURAL_ARGUMENT_OFFSET_VALUE = 14] = "INVALID_PLURAL_ARGUMENT_OFFSET_VALUE", e[e.EXPECT_SELECT_ARGUMENT_SELECTOR = 15] = "EXPECT_SELECT_ARGUMENT_SELECTOR", e[e.EXPECT_PLURAL_ARGUMENT_SELECTOR = 16] = "EXPECT_PLURAL_ARGUMENT_SELECTOR", e[e.EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT = 17] = "EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT", e[e.EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT = 18] = "EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT", e[e.INVALID_PLURAL_ARGUMENT_SELECTOR = 19] = "INVALID_PLURAL_ARGUMENT_SELECTOR", e[e.DUPLICATE_PLURAL_ARGUMENT_SELECTOR = 20] = "DUPLICATE_PLURAL_ARGUMENT_SELECTOR", e[e.DUPLICATE_SELECT_ARGUMENT_SELECTOR = 21] = "DUPLICATE_SELECT_ARGUMENT_SELECTOR", e[e.MISSING_OTHER_CLAUSE = 22] = "MISSING_OTHER_CLAUSE", e[e.INVALID_TAG = 23] = "INVALID_TAG", e[e.INVALID_TAG_NAME = 25] = "INVALID_TAG_NAME", e[e.UNMATCHED_CLOSING_TAG = 26] = "UNMATCHED_CLOSING_TAG", e[e.UNCLOSED_TAG = 27] = "UNCLOSED_TAG";
})(xe || (xe = {}));
var Ze;
(function(e) {
  e[e.literal = 0] = "literal", e[e.argument = 1] = "argument", e[e.number = 2] = "number", e[e.date = 3] = "date", e[e.time = 4] = "time", e[e.select = 5] = "select", e[e.plural = 6] = "plural", e[e.pound = 7] = "pound", e[e.tag = 8] = "tag";
})(Ze || (Ze = {}));
var u2;
(function(e) {
  e[e.number = 0] = "number", e[e.dateTime = 1] = "dateTime";
})(u2 || (u2 = {}));
function ja(e) {
  return e.type === Ze.literal;
}
function z5(e) {
  return e.type === Ze.argument;
}
function Gc(e) {
  return e.type === Ze.number;
}
function jc(e) {
  return e.type === Ze.date;
}
function Kc(e) {
  return e.type === Ze.time;
}
function qc(e) {
  return e.type === Ze.select;
}
function Yc(e) {
  return e.type === Ze.plural;
}
function U5(e) {
  return e.type === Ze.pound;
}
function Xc(e) {
  return e.type === Ze.tag;
}
function Qc(e) {
  return !!(e && typeof e == "object" && e.type === u2.number);
}
function So(e) {
  return !!(e && typeof e == "object" && e.type === u2.dateTime);
}
var Jc = /[ \xA0\u1680\u2000-\u200A\u202F\u205F\u3000]/, G5 = /(?:[Eec]{1,6}|G{1,5}|[Qq]{1,5}|(?:[yYur]+|U{1,5})|[ML]{1,5}|d{1,2}|D{1,3}|F{1}|[abB]{1,5}|[hkHK]{1,2}|w{1,2}|W{1}|m{1,2}|s{1,2}|[zZOvVxX]{1,4})(?=([^']*'[^']*')*[^']*$)/g;
function j5(e) {
  var t = {};
  return e.replace(G5, function(n) {
    var r = n.length;
    switch (n[0]) {
      // Era
      case "G":
        t.era = r === 4 ? "long" : r === 5 ? "narrow" : "short";
        break;
      // Year
      case "y":
        t.year = r === 2 ? "2-digit" : "numeric";
        break;
      case "Y":
      case "u":
      case "U":
      case "r":
        throw new RangeError("`Y/u/U/r` (year) patterns are not supported, use `y` instead");
      // Quarter
      case "q":
      case "Q":
        throw new RangeError("`q/Q` (quarter) patterns are not supported");
      // Month
      case "M":
      case "L":
        t.month = ["numeric", "2-digit", "short", "long", "narrow"][r - 1];
        break;
      // Week
      case "w":
      case "W":
        throw new RangeError("`w/W` (week) patterns are not supported");
      case "d":
        t.day = ["numeric", "2-digit"][r - 1];
        break;
      case "D":
      case "F":
      case "g":
        throw new RangeError("`D/F/g` (day) patterns are not supported, use `d` instead");
      // Weekday
      case "E":
        t.weekday = r === 4 ? "long" : r === 5 ? "narrow" : "short";
        break;
      case "e":
        if (r < 4)
          throw new RangeError("`e..eee` (weekday) patterns are not supported");
        t.weekday = ["short", "long", "narrow", "short"][r - 4];
        break;
      case "c":
        if (r < 4)
          throw new RangeError("`c..ccc` (weekday) patterns are not supported");
        t.weekday = ["short", "long", "narrow", "short"][r - 4];
        break;
      // Period
      case "a":
        t.hour12 = !0;
        break;
      case "b":
      // am, pm, noon, midnight
      case "B":
        throw new RangeError("`b/B` (period) patterns are not supported, use `a` instead");
      // Hour
      case "h":
        t.hourCycle = "h12", t.hour = ["numeric", "2-digit"][r - 1];
        break;
      case "H":
        t.hourCycle = "h23", t.hour = ["numeric", "2-digit"][r - 1];
        break;
      case "K":
        t.hourCycle = "h11", t.hour = ["numeric", "2-digit"][r - 1];
        break;
      case "k":
        t.hourCycle = "h24", t.hour = ["numeric", "2-digit"][r - 1];
        break;
      case "j":
      case "J":
      case "C":
        throw new RangeError("`j/J/C` (hour) patterns are not supported, use `h/H/K/k` instead");
      // Minute
      case "m":
        t.minute = ["numeric", "2-digit"][r - 1];
        break;
      // Second
      case "s":
        t.second = ["numeric", "2-digit"][r - 1];
        break;
      case "S":
      case "A":
        throw new RangeError("`S/A` (second) patterns are not supported, use `s` instead");
      // Zone
      case "z":
        t.timeZoneName = r < 4 ? "short" : "long";
        break;
      case "Z":
      // 1..3, 4, 5: The ISO8601 varios formats
      case "O":
      // 1, 4: milliseconds in day short, long
      case "v":
      // 1, 4: generic non-location format
      case "V":
      // 1, 2, 3, 4: time zone ID or city
      case "X":
      // 1, 2, 3, 4: The ISO8601 varios formats
      case "x":
        throw new RangeError("`Z/O/v/V/X/x` (timeZone) patterns are not supported, use `z` instead");
    }
    return "";
  }), t;
}
var K5 = /[\t-\r \x85\u200E\u200F\u2028\u2029]/i;
function q5(e) {
  if (e.length === 0)
    throw new Error("Number skeleton cannot be empty");
  for (var t = e.split(K5).filter(function(h) {
    return h.length > 0;
  }), n = [], r = 0, o = t; r < o.length; r++) {
    var i = o[r], a = i.split("/");
    if (a.length === 0)
      throw new Error("Invalid number skeleton");
    for (var s = a[0], l = a.slice(1), c = 0, u = l; c < u.length; c++) {
      var f = u[c];
      if (f.length === 0)
        throw new Error("Invalid number skeleton");
    }
    n.push({ stem: s, options: l });
  }
  return n;
}
function Y5(e) {
  return e.replace(/^(.*?)-/, "");
}
var Ka = /^\.(?:(0+)(\*)?|(#+)|(0+)(#+))$/g, el = /^(@+)?(\+|#+)?[rs]?$/g, X5 = /(\*)(0+)|(#+)(0+)|(0+)/g, tl = /^(0+)$/;
function qa(e) {
  var t = {};
  return e[e.length - 1] === "r" ? t.roundingPriority = "morePrecision" : e[e.length - 1] === "s" && (t.roundingPriority = "lessPrecision"), e.replace(el, function(n, r, o) {
    return typeof o != "string" ? (t.minimumSignificantDigits = r.length, t.maximumSignificantDigits = r.length) : o === "+" ? t.minimumSignificantDigits = r.length : r[0] === "#" ? t.maximumSignificantDigits = r.length : (t.minimumSignificantDigits = r.length, t.maximumSignificantDigits = r.length + (typeof o == "string" ? o.length : 0)), "";
  }), t;
}
function nl(e) {
  switch (e) {
    case "sign-auto":
      return {
        signDisplay: "auto"
      };
    case "sign-accounting":
    case "()":
      return {
        currencySign: "accounting"
      };
    case "sign-always":
    case "+!":
      return {
        signDisplay: "always"
      };
    case "sign-accounting-always":
    case "()!":
      return {
        signDisplay: "always",
        currencySign: "accounting"
      };
    case "sign-except-zero":
    case "+?":
      return {
        signDisplay: "exceptZero"
      };
    case "sign-accounting-except-zero":
    case "()?":
      return {
        signDisplay: "exceptZero",
        currencySign: "accounting"
      };
    case "sign-never":
    case "+_":
      return {
        signDisplay: "never"
      };
  }
}
function Q5(e) {
  var t;
  if (e[0] === "E" && e[1] === "E" ? (t = {
    notation: "engineering"
  }, e = e.slice(2)) : e[0] === "E" && (t = {
    notation: "scientific"
  }, e = e.slice(1)), t) {
    var n = e.slice(0, 2);
    if (n === "+!" ? (t.signDisplay = "always", e = e.slice(2)) : n === "+?" && (t.signDisplay = "exceptZero", e = e.slice(2)), !tl.test(e))
      throw new Error("Malformed concise eng/scientific notation");
    t.minimumIntegerDigits = e.length;
  }
  return t;
}
function Ya(e) {
  var t = {}, n = nl(e);
  return n || t;
}
function J5(e) {
  for (var t = {}, n = 0, r = e; n < r.length; n++) {
    var o = r[n];
    switch (o.stem) {
      case "percent":
      case "%":
        t.style = "percent";
        continue;
      case "%x100":
        t.style = "percent", t.scale = 100;
        continue;
      case "currency":
        t.style = "currency", t.currency = o.options[0];
        continue;
      case "group-off":
      case ",_":
        t.useGrouping = !1;
        continue;
      case "precision-integer":
      case ".":
        t.maximumFractionDigits = 0;
        continue;
      case "measure-unit":
      case "unit":
        t.style = "unit", t.unit = Y5(o.options[0]);
        continue;
      case "compact-short":
      case "K":
        t.notation = "compact", t.compactDisplay = "short";
        continue;
      case "compact-long":
      case "KK":
        t.notation = "compact", t.compactDisplay = "long";
        continue;
      case "scientific":
        t = se(se(se({}, t), { notation: "scientific" }), o.options.reduce(function(l, c) {
          return se(se({}, l), Ya(c));
        }, {}));
        continue;
      case "engineering":
        t = se(se(se({}, t), { notation: "engineering" }), o.options.reduce(function(l, c) {
          return se(se({}, l), Ya(c));
        }, {}));
        continue;
      case "notation-simple":
        t.notation = "standard";
        continue;
      // https://github.com/unicode-org/icu/blob/master/icu4c/source/i18n/unicode/unumberformatter.h
      case "unit-width-narrow":
        t.currencyDisplay = "narrowSymbol", t.unitDisplay = "narrow";
        continue;
      case "unit-width-short":
        t.currencyDisplay = "code", t.unitDisplay = "short";
        continue;
      case "unit-width-full-name":
        t.currencyDisplay = "name", t.unitDisplay = "long";
        continue;
      case "unit-width-iso-code":
        t.currencyDisplay = "symbol";
        continue;
      case "scale":
        t.scale = parseFloat(o.options[0]);
        continue;
      case "rounding-mode-floor":
        t.roundingMode = "floor";
        continue;
      case "rounding-mode-ceiling":
        t.roundingMode = "ceil";
        continue;
      case "rounding-mode-down":
        t.roundingMode = "trunc";
        continue;
      case "rounding-mode-up":
        t.roundingMode = "expand";
        continue;
      case "rounding-mode-half-even":
        t.roundingMode = "halfEven";
        continue;
      case "rounding-mode-half-down":
        t.roundingMode = "halfTrunc";
        continue;
      case "rounding-mode-half-up":
        t.roundingMode = "halfExpand";
        continue;
      // https://unicode-org.github.io/icu/userguide/format_parse/numbers/skeletons.html#integer-width
      case "integer-width":
        if (o.options.length > 1)
          throw new RangeError("integer-width stems only accept a single optional option");
        o.options[0].replace(X5, function(l, c, u, f, h, p) {
          if (c)
            t.minimumIntegerDigits = u.length;
          else {
            if (f && h)
              throw new Error("We currently do not support maximum integer digits");
            if (p)
              throw new Error("We currently do not support exact integer digits");
          }
          return "";
        });
        continue;
    }
    if (tl.test(o.stem)) {
      t.minimumIntegerDigits = o.stem.length;
      continue;
    }
    if (Ka.test(o.stem)) {
      if (o.options.length > 1)
        throw new RangeError("Fraction-precision stems only accept a single optional option");
      o.stem.replace(Ka, function(l, c, u, f, h, p) {
        return u === "*" ? t.minimumFractionDigits = c.length : f && f[0] === "#" ? t.maximumFractionDigits = f.length : h && p ? (t.minimumFractionDigits = h.length, t.maximumFractionDigits = h.length + p.length) : (t.minimumFractionDigits = c.length, t.maximumFractionDigits = c.length), "";
      });
      var i = o.options[0];
      i === "w" ? t = se(se({}, t), { trailingZeroDisplay: "stripIfInteger" }) : i && (t = se(se({}, t), qa(i)));
      continue;
    }
    if (el.test(o.stem)) {
      t = se(se({}, t), qa(o.stem));
      continue;
    }
    var a = nl(o.stem);
    a && (t = se(se({}, t), a));
    var s = Q5(o.stem);
    s && (t = se(se({}, t), s));
  }
  return t;
}
var w0 = {
  "001": [
    "H",
    "h"
  ],
  419: [
    "h",
    "H",
    "hB",
    "hb"
  ],
  AC: [
    "H",
    "h",
    "hb",
    "hB"
  ],
  AD: [
    "H",
    "hB"
  ],
  AE: [
    "h",
    "hB",
    "hb",
    "H"
  ],
  AF: [
    "H",
    "hb",
    "hB",
    "h"
  ],
  AG: [
    "h",
    "hb",
    "H",
    "hB"
  ],
  AI: [
    "H",
    "h",
    "hb",
    "hB"
  ],
  AL: [
    "h",
    "H",
    "hB"
  ],
  AM: [
    "H",
    "hB"
  ],
  AO: [
    "H",
    "hB"
  ],
  AR: [
    "h",
    "H",
    "hB",
    "hb"
  ],
  AS: [
    "h",
    "H"
  ],
  AT: [
    "H",
    "hB"
  ],
  AU: [
    "h",
    "hb",
    "H",
    "hB"
  ],
  AW: [
    "H",
    "hB"
  ],
  AX: [
    "H"
  ],
  AZ: [
    "H",
    "hB",
    "h"
  ],
  BA: [
    "H",
    "hB",
    "h"
  ],
  BB: [
    "h",
    "hb",
    "H",
    "hB"
  ],
  BD: [
    "h",
    "hB",
    "H"
  ],
  BE: [
    "H",
    "hB"
  ],
  BF: [
    "H",
    "hB"
  ],
  BG: [
    "H",
    "hB",
    "h"
  ],
  BH: [
    "h",
    "hB",
    "hb",
    "H"
  ],
  BI: [
    "H",
    "h"
  ],
  BJ: [
    "H",
    "hB"
  ],
  BL: [
    "H",
    "hB"
  ],
  BM: [
    "h",
    "hb",
    "H",
    "hB"
  ],
  BN: [
    "hb",
    "hB",
    "h",
    "H"
  ],
  BO: [
    "h",
    "H",
    "hB",
    "hb"
  ],
  BQ: [
    "H"
  ],
  BR: [
    "H",
    "hB"
  ],
  BS: [
    "h",
    "hb",
    "H",
    "hB"
  ],
  BT: [
    "h",
    "H"
  ],
  BW: [
    "H",
    "h",
    "hb",
    "hB"
  ],
  BY: [
    "H",
    "h"
  ],
  BZ: [
    "H",
    "h",
    "hb",
    "hB"
  ],
  CA: [
    "h",
    "hb",
    "H",
    "hB"
  ],
  CC: [
    "H",
    "h",
    "hb",
    "hB"
  ],
  CD: [
    "hB",
    "H"
  ],
  CF: [
    "H",
    "h",
    "hB"
  ],
  CG: [
    "H",
    "hB"
  ],
  CH: [
    "H",
    "hB",
    "h"
  ],
  CI: [
    "H",
    "hB"
  ],
  CK: [
    "H",
    "h",
    "hb",
    "hB"
  ],
  CL: [
    "h",
    "H",
    "hB",
    "hb"
  ],
  CM: [
    "H",
    "h",
    "hB"
  ],
  CN: [
    "H",
    "hB",
    "hb",
    "h"
  ],
  CO: [
    "h",
    "H",
    "hB",
    "hb"
  ],
  CP: [
    "H"
  ],
  CR: [
    "h",
    "H",
    "hB",
    "hb"
  ],
  CU: [
    "h",
    "H",
    "hB",
    "hb"
  ],
  CV: [
    "H",
    "hB"
  ],
  CW: [
    "H",
    "hB"
  ],
  CX: [
    "H",
    "h",
    "hb",
    "hB"
  ],
  CY: [
    "h",
    "H",
    "hb",
    "hB"
  ],
  CZ: [
    "H"
  ],
  DE: [
    "H",
    "hB"
  ],
  DG: [
    "H",
    "h",
    "hb",
    "hB"
  ],
  DJ: [
    "h",
    "H"
  ],
  DK: [
    "H"
  ],
  DM: [
    "h",
    "hb",
    "H",
    "hB"
  ],
  DO: [
    "h",
    "H",
    "hB",
    "hb"
  ],
  DZ: [
    "h",
    "hB",
    "hb",
    "H"
  ],
  EA: [
    "H",
    "h",
    "hB",
    "hb"
  ],
  EC: [
    "h",
    "H",
    "hB",
    "hb"
  ],
  EE: [
    "H",
    "hB"
  ],
  EG: [
    "h",
    "hB",
    "hb",
    "H"
  ],
  EH: [
    "h",
    "hB",
    "hb",
    "H"
  ],
  ER: [
    "h",
    "H"
  ],
  ES: [
    "H",
    "hB",
    "h",
    "hb"
  ],
  ET: [
    "hB",
    "hb",
    "h",
    "H"
  ],
  FI: [
    "H"
  ],
  FJ: [
    "h",
    "hb",
    "H",
    "hB"
  ],
  FK: [
    "H",
    "h",
    "hb",
    "hB"
  ],
  FM: [
    "h",
    "hb",
    "H",
    "hB"
  ],
  FO: [
    "H",
    "h"
  ],
  FR: [
    "H",
    "hB"
  ],
  GA: [
    "H",
    "hB"
  ],
  GB: [
    "H",
    "h",
    "hb",
    "hB"
  ],
  GD: [
    "h",
    "hb",
    "H",
    "hB"
  ],
  GE: [
    "H",
    "hB",
    "h"
  ],
  GF: [
    "H",
    "hB"
  ],
  GG: [
    "H",
    "h",
    "hb",
    "hB"
  ],
  GH: [
    "h",
    "H"
  ],
  GI: [
    "H",
    "h",
    "hb",
    "hB"
  ],
  GL: [
    "H",
    "h"
  ],
  GM: [
    "h",
    "hb",
    "H",
    "hB"
  ],
  GN: [
    "H",
    "hB"
  ],
  GP: [
    "H",
    "hB"
  ],
  GQ: [
    "H",
    "hB",
    "h",
    "hb"
  ],
  GR: [
    "h",
    "H",
    "hb",
    "hB"
  ],
  GT: [
    "h",
    "H",
    "hB",
    "hb"
  ],
  GU: [
    "h",
    "hb",
    "H",
    "hB"
  ],
  GW: [
    "H",
    "hB"
  ],
  GY: [
    "h",
    "hb",
    "H",
    "hB"
  ],
  HK: [
    "h",
    "hB",
    "hb",
    "H"
  ],
  HN: [
    "h",
    "H",
    "hB",
    "hb"
  ],
  HR: [
    "H",
    "hB"
  ],
  HU: [
    "H",
    "h"
  ],
  IC: [
    "H",
    "h",
    "hB",
    "hb"
  ],
  ID: [
    "H"
  ],
  IE: [
    "H",
    "h",
    "hb",
    "hB"
  ],
  IL: [
    "H",
    "hB"
  ],
  IM: [
    "H",
    "h",
    "hb",
    "hB"
  ],
  IN: [
    "h",
    "H"
  ],
  IO: [
    "H",
    "h",
    "hb",
    "hB"
  ],
  IQ: [
    "h",
    "hB",
    "hb",
    "H"
  ],
  IR: [
    "hB",
    "H"
  ],
  IS: [
    "H"
  ],
  IT: [
    "H",
    "hB"
  ],
  JE: [
    "H",
    "h",
    "hb",
    "hB"
  ],
  JM: [
    "h",
    "hb",
    "H",
    "hB"
  ],
  JO: [
    "h",
    "hB",
    "hb",
    "H"
  ],
  JP: [
    "H",
    "K",
    "h"
  ],
  KE: [
    "hB",
    "hb",
    "H",
    "h"
  ],
  KG: [
    "H",
    "h",
    "hB",
    "hb"
  ],
  KH: [
    "hB",
    "h",
    "H",
    "hb"
  ],
  KI: [
    "h",
    "hb",
    "H",
    "hB"
  ],
  KM: [
    "H",
    "h",
    "hB",
    "hb"
  ],
  KN: [
    "h",
    "hb",
    "H",
    "hB"
  ],
  KP: [
    "h",
    "H",
    "hB",
    "hb"
  ],
  KR: [
    "h",
    "H",
    "hB",
    "hb"
  ],
  KW: [
    "h",
    "hB",
    "hb",
    "H"
  ],
  KY: [
    "h",
    "hb",
    "H",
    "hB"
  ],
  KZ: [
    "H",
    "hB"
  ],
  LA: [
    "H",
    "hb",
    "hB",
    "h"
  ],
  LB: [
    "h",
    "hB",
    "hb",
    "H"
  ],
  LC: [
    "h",
    "hb",
    "H",
    "hB"
  ],
  LI: [
    "H",
    "hB",
    "h"
  ],
  LK: [
    "H",
    "h",
    "hB",
    "hb"
  ],
  LR: [
    "h",
    "hb",
    "H",
    "hB"
  ],
  LS: [
    "h",
    "H"
  ],
  LT: [
    "H",
    "h",
    "hb",
    "hB"
  ],
  LU: [
    "H",
    "h",
    "hB"
  ],
  LV: [
    "H",
    "hB",
    "hb",
    "h"
  ],
  LY: [
    "h",
    "hB",
    "hb",
    "H"
  ],
  MA: [
    "H",
    "h",
    "hB",
    "hb"
  ],
  MC: [
    "H",
    "hB"
  ],
  MD: [
    "H",
    "hB"
  ],
  ME: [
    "H",
    "hB",
    "h"
  ],
  MF: [
    "H",
    "hB"
  ],
  MG: [
    "H",
    "h"
  ],
  MH: [
    "h",
    "hb",
    "H",
    "hB"
  ],
  MK: [
    "H",
    "h",
    "hb",
    "hB"
  ],
  ML: [
    "H"
  ],
  MM: [
    "hB",
    "hb",
    "H",
    "h"
  ],
  MN: [
    "H",
    "h",
    "hb",
    "hB"
  ],
  MO: [
    "h",
    "hB",
    "hb",
    "H"
  ],
  MP: [
    "h",
    "hb",
    "H",
    "hB"
  ],
  MQ: [
    "H",
    "hB"
  ],
  MR: [
    "h",
    "hB",
    "hb",
    "H"
  ],
  MS: [
    "H",
    "h",
    "hb",
    "hB"
  ],
  MT: [
    "H",
    "h"
  ],
  MU: [
    "H",
    "h"
  ],
  MV: [
    "H",
    "h"
  ],
  MW: [
    "h",
    "hb",
    "H",
    "hB"
  ],
  MX: [
    "h",
    "H",
    "hB",
    "hb"
  ],
  MY: [
    "hb",
    "hB",
    "h",
    "H"
  ],
  MZ: [
    "H",
    "hB"
  ],
  NA: [
    "h",
    "H",
    "hB",
    "hb"
  ],
  NC: [
    "H",
    "hB"
  ],
  NE: [
    "H"
  ],
  NF: [
    "H",
    "h",
    "hb",
    "hB"
  ],
  NG: [
    "H",
    "h",
    "hb",
    "hB"
  ],
  NI: [
    "h",
    "H",
    "hB",
    "hb"
  ],
  NL: [
    "H",
    "hB"
  ],
  NO: [
    "H",
    "h"
  ],
  NP: [
    "H",
    "h",
    "hB"
  ],
  NR: [
    "H",
    "h",
    "hb",
    "hB"
  ],
  NU: [
    "H",
    "h",
    "hb",
    "hB"
  ],
  NZ: [
    "h",
    "hb",
    "H",
    "hB"
  ],
  OM: [
    "h",
    "hB",
    "hb",
    "H"
  ],
  PA: [
    "h",
    "H",
    "hB",
    "hb"
  ],
  PE: [
    "h",
    "H",
    "hB",
    "hb"
  ],
  PF: [
    "H",
    "h",
    "hB"
  ],
  PG: [
    "h",
    "H"
  ],
  PH: [
    "h",
    "hB",
    "hb",
    "H"
  ],
  PK: [
    "h",
    "hB",
    "H"
  ],
  PL: [
    "H",
    "h"
  ],
  PM: [
    "H",
    "hB"
  ],
  PN: [
    "H",
    "h",
    "hb",
    "hB"
  ],
  PR: [
    "h",
    "H",
    "hB",
    "hb"
  ],
  PS: [
    "h",
    "hB",
    "hb",
    "H"
  ],
  PT: [
    "H",
    "hB"
  ],
  PW: [
    "h",
    "H"
  ],
  PY: [
    "h",
    "H",
    "hB",
    "hb"
  ],
  QA: [
    "h",
    "hB",
    "hb",
    "H"
  ],
  RE: [
    "H",
    "hB"
  ],
  RO: [
    "H",
    "hB"
  ],
  RS: [
    "H",
    "hB",
    "h"
  ],
  RU: [
    "H"
  ],
  RW: [
    "H",
    "h"
  ],
  SA: [
    "h",
    "hB",
    "hb",
    "H"
  ],
  SB: [
    "h",
    "hb",
    "H",
    "hB"
  ],
  SC: [
    "H",
    "h",
    "hB"
  ],
  SD: [
    "h",
    "hB",
    "hb",
    "H"
  ],
  SE: [
    "H"
  ],
  SG: [
    "h",
    "hb",
    "H",
    "hB"
  ],
  SH: [
    "H",
    "h",
    "hb",
    "hB"
  ],
  SI: [
    "H",
    "hB"
  ],
  SJ: [
    "H"
  ],
  SK: [
    "H"
  ],
  SL: [
    "h",
    "hb",
    "H",
    "hB"
  ],
  SM: [
    "H",
    "h",
    "hB"
  ],
  SN: [
    "H",
    "h",
    "hB"
  ],
  SO: [
    "h",
    "H"
  ],
  SR: [
    "H",
    "hB"
  ],
  SS: [
    "h",
    "hb",
    "H",
    "hB"
  ],
  ST: [
    "H",
    "hB"
  ],
  SV: [
    "h",
    "H",
    "hB",
    "hb"
  ],
  SX: [
    "H",
    "h",
    "hb",
    "hB"
  ],
  SY: [
    "h",
    "hB",
    "hb",
    "H"
  ],
  SZ: [
    "h",
    "hb",
    "H",
    "hB"
  ],
  TA: [
    "H",
    "h",
    "hb",
    "hB"
  ],
  TC: [
    "h",
    "hb",
    "H",
    "hB"
  ],
  TD: [
    "h",
    "H",
    "hB"
  ],
  TF: [
    "H",
    "h",
    "hB"
  ],
  TG: [
    "H",
    "hB"
  ],
  TH: [
    "H",
    "h"
  ],
  TJ: [
    "H",
    "h"
  ],
  TL: [
    "H",
    "hB",
    "hb",
    "h"
  ],
  TM: [
    "H",
    "h"
  ],
  TN: [
    "h",
    "hB",
    "hb",
    "H"
  ],
  TO: [
    "h",
    "H"
  ],
  TR: [
    "H",
    "hB"
  ],
  TT: [
    "h",
    "hb",
    "H",
    "hB"
  ],
  TW: [
    "hB",
    "hb",
    "h",
    "H"
  ],
  TZ: [
    "hB",
    "hb",
    "H",
    "h"
  ],
  UA: [
    "H",
    "hB",
    "h"
  ],
  UG: [
    "hB",
    "hb",
    "H",
    "h"
  ],
  UM: [
    "h",
    "hb",
    "H",
    "hB"
  ],
  US: [
    "h",
    "hb",
    "H",
    "hB"
  ],
  UY: [
    "h",
    "H",
    "hB",
    "hb"
  ],
  UZ: [
    "H",
    "hB",
    "h"
  ],
  VA: [
    "H",
    "h",
    "hB"
  ],
  VC: [
    "h",
    "hb",
    "H",
    "hB"
  ],
  VE: [
    "h",
    "H",
    "hB",
    "hb"
  ],
  VG: [
    "h",
    "hb",
    "H",
    "hB"
  ],
  VI: [
    "h",
    "hb",
    "H",
    "hB"
  ],
  VN: [
    "H",
    "h"
  ],
  VU: [
    "h",
    "H"
  ],
  WF: [
    "H",
    "hB"
  ],
  WS: [
    "h",
    "H"
  ],
  XK: [
    "H",
    "hB",
    "h"
  ],
  YE: [
    "h",
    "hB",
    "hb",
    "H"
  ],
  YT: [
    "H",
    "hB"
  ],
  ZA: [
    "H",
    "h",
    "hb",
    "hB"
  ],
  ZM: [
    "h",
    "hb",
    "H",
    "hB"
  ],
  ZW: [
    "H",
    "h"
  ],
  "af-ZA": [
    "H",
    "h",
    "hB",
    "hb"
  ],
  "ar-001": [
    "h",
    "hB",
    "hb",
    "H"
  ],
  "ca-ES": [
    "H",
    "h",
    "hB"
  ],
  "en-001": [
    "h",
    "hb",
    "H",
    "hB"
  ],
  "en-HK": [
    "h",
    "hb",
    "H",
    "hB"
  ],
  "en-IL": [
    "H",
    "h",
    "hb",
    "hB"
  ],
  "en-MY": [
    "h",
    "hb",
    "H",
    "hB"
  ],
  "es-BR": [
    "H",
    "h",
    "hB",
    "hb"
  ],
  "es-ES": [
    "H",
    "h",
    "hB",
    "hb"
  ],
  "es-GQ": [
    "H",
    "h",
    "hB",
    "hb"
  ],
  "fr-CA": [
    "H",
    "h",
    "hB"
  ],
  "gl-ES": [
    "H",
    "h",
    "hB"
  ],
  "gu-IN": [
    "hB",
    "hb",
    "h",
    "H"
  ],
  "hi-IN": [
    "hB",
    "h",
    "H"
  ],
  "it-CH": [
    "H",
    "h",
    "hB"
  ],
  "it-IT": [
    "H",
    "h",
    "hB"
  ],
  "kn-IN": [
    "hB",
    "h",
    "H"
  ],
  "ml-IN": [
    "hB",
    "h",
    "H"
  ],
  "mr-IN": [
    "hB",
    "hb",
    "h",
    "H"
  ],
  "pa-IN": [
    "hB",
    "hb",
    "h",
    "H"
  ],
  "ta-IN": [
    "hB",
    "h",
    "hb",
    "H"
  ],
  "te-IN": [
    "hB",
    "h",
    "H"
  ],
  "zu-ZA": [
    "H",
    "hB",
    "hb",
    "h"
  ]
};
function e6(e, t) {
  for (var n = "", r = 0; r < e.length; r++) {
    var o = e.charAt(r);
    if (o === "j") {
      for (var i = 0; r + 1 < e.length && e.charAt(r + 1) === o; )
        i++, r++;
      var a = 1 + (i & 1), s = i < 2 ? 1 : 3 + (i >> 1), l = "a", c = t6(t);
      for ((c == "H" || c == "k") && (s = 0); s-- > 0; )
        n += l;
      for (; a-- > 0; )
        n = c + n;
    } else o === "J" ? n += "H" : n += o;
  }
  return n;
}
function t6(e) {
  var t = e.hourCycle;
  if (t === void 0 && // @ts-ignore hourCycle(s) is not identified yet
  e.hourCycles && // @ts-ignore
  e.hourCycles.length && (t = e.hourCycles[0]), t)
    switch (t) {
      case "h24":
        return "k";
      case "h23":
        return "H";
      case "h12":
        return "h";
      case "h11":
        return "K";
      default:
        throw new Error("Invalid hourCycle");
    }
  var n = e.language, r;
  n !== "root" && (r = e.maximize().region);
  var o = w0[r || ""] || w0[n || ""] || w0["".concat(n, "-001")] || w0["001"];
  return o[0];
}
var Yr, n6 = new RegExp("^".concat(Jc.source, "*")), r6 = new RegExp("".concat(Jc.source, "*$"));
function Ee(e, t) {
  return { start: e, end: t };
}
var o6 = !!String.prototype.startsWith && "_a".startsWith("a", 1), i6 = !!String.fromCodePoint, a6 = !!Object.fromEntries, s6 = !!String.prototype.codePointAt, c6 = !!String.prototype.trimStart, l6 = !!String.prototype.trimEnd, u6 = !!Number.isSafeInteger, d6 = u6 ? Number.isSafeInteger : function(e) {
  return typeof e == "number" && isFinite(e) && Math.floor(e) === e && Math.abs(e) <= 9007199254740991;
}, Eo = !0;
try {
  var f6 = ol("([^\\p{White_Space}\\p{Pattern_Syntax}]*)", "yu");
  Eo = ((Yr = f6.exec("a")) === null || Yr === void 0 ? void 0 : Yr[0]) === "a";
} catch {
  Eo = !1;
}
var Xa = o6 ? (
  // Native
  function(t, n, r) {
    return t.startsWith(n, r);
  }
) : (
  // For IE11
  function(t, n, r) {
    return t.slice(r, r + n.length) === n;
  }
), Mo = i6 ? String.fromCodePoint : (
  // IE11
  function() {
    for (var t = [], n = 0; n < arguments.length; n++)
      t[n] = arguments[n];
    for (var r = "", o = t.length, i = 0, a; o > i; ) {
      if (a = t[i++], a > 1114111)
        throw RangeError(a + " is not a valid code point");
      r += a < 65536 ? String.fromCharCode(a) : String.fromCharCode(((a -= 65536) >> 10) + 55296, a % 1024 + 56320);
    }
    return r;
  }
), Qa = (
  // native
  a6 ? Object.fromEntries : (
    // Ponyfill
    function(t) {
      for (var n = {}, r = 0, o = t; r < o.length; r++) {
        var i = o[r], a = i[0], s = i[1];
        n[a] = s;
      }
      return n;
    }
  )
), rl = s6 ? (
  // Native
  function(t, n) {
    return t.codePointAt(n);
  }
) : (
  // IE 11
  function(t, n) {
    var r = t.length;
    if (!(n < 0 || n >= r)) {
      var o = t.charCodeAt(n), i;
      return o < 55296 || o > 56319 || n + 1 === r || (i = t.charCodeAt(n + 1)) < 56320 || i > 57343 ? o : (o - 55296 << 10) + (i - 56320) + 65536;
    }
  }
), h6 = c6 ? (
  // Native
  function(t) {
    return t.trimStart();
  }
) : (
  // Ponyfill
  function(t) {
    return t.replace(n6, "");
  }
), p6 = l6 ? (
  // Native
  function(t) {
    return t.trimEnd();
  }
) : (
  // Ponyfill
  function(t) {
    return t.replace(r6, "");
  }
);
function ol(e, t) {
  return new RegExp(e, t);
}
var Io;
if (Eo) {
  var Ja = ol("([^\\p{White_Space}\\p{Pattern_Syntax}]*)", "yu");
  Io = function(t, n) {
    var r;
    Ja.lastIndex = n;
    var o = Ja.exec(t);
    return (r = o[1]) !== null && r !== void 0 ? r : "";
  };
} else
  Io = function(t, n) {
    for (var r = []; ; ) {
      var o = rl(t, n);
      if (o === void 0 || il(o) || y6(o))
        break;
      r.push(o), n += o >= 65536 ? 2 : 1;
    }
    return Mo.apply(void 0, r);
  };
var m6 = (
  /** @class */
  (function() {
    function e(t, n) {
      n === void 0 && (n = {}), this.message = t, this.position = { offset: 0, line: 1, column: 1 }, this.ignoreTag = !!n.ignoreTag, this.locale = n.locale, this.requiresOtherClause = !!n.requiresOtherClause, this.shouldParseSkeletons = !!n.shouldParseSkeletons;
    }
    return e.prototype.parse = function() {
      if (this.offset() !== 0)
        throw Error("parser can only be used once");
      return this.parseMessage(0, "", !1);
    }, e.prototype.parseMessage = function(t, n, r) {
      for (var o = []; !this.isEOF(); ) {
        var i = this.char();
        if (i === 123) {
          var a = this.parseArgument(t, r);
          if (a.err)
            return a;
          o.push(a.val);
        } else {
          if (i === 125 && t > 0)
            break;
          if (i === 35 && (n === "plural" || n === "selectordinal")) {
            var s = this.clonePosition();
            this.bump(), o.push({
              type: Ze.pound,
              location: Ee(s, this.clonePosition())
            });
          } else if (i === 60 && !this.ignoreTag && this.peek() === 47) {
            if (r)
              break;
            return this.error(xe.UNMATCHED_CLOSING_TAG, Ee(this.clonePosition(), this.clonePosition()));
          } else if (i === 60 && !this.ignoreTag && Po(this.peek() || 0)) {
            var a = this.parseTag(t, n);
            if (a.err)
              return a;
            o.push(a.val);
          } else {
            var a = this.parseLiteral(t, n);
            if (a.err)
              return a;
            o.push(a.val);
          }
        }
      }
      return { val: o, err: null };
    }, e.prototype.parseTag = function(t, n) {
      var r = this.clonePosition();
      this.bump();
      var o = this.parseTagName();
      if (this.bumpSpace(), this.bumpIf("/>"))
        return {
          val: {
            type: Ze.literal,
            value: "<".concat(o, "/>"),
            location: Ee(r, this.clonePosition())
          },
          err: null
        };
      if (this.bumpIf(">")) {
        var i = this.parseMessage(t + 1, n, !0);
        if (i.err)
          return i;
        var a = i.val, s = this.clonePosition();
        if (this.bumpIf("</")) {
          if (this.isEOF() || !Po(this.char()))
            return this.error(xe.INVALID_TAG, Ee(s, this.clonePosition()));
          var l = this.clonePosition(), c = this.parseTagName();
          return o !== c ? this.error(xe.UNMATCHED_CLOSING_TAG, Ee(l, this.clonePosition())) : (this.bumpSpace(), this.bumpIf(">") ? {
            val: {
              type: Ze.tag,
              value: o,
              children: a,
              location: Ee(r, this.clonePosition())
            },
            err: null
          } : this.error(xe.INVALID_TAG, Ee(s, this.clonePosition())));
        } else
          return this.error(xe.UNCLOSED_TAG, Ee(r, this.clonePosition()));
      } else
        return this.error(xe.INVALID_TAG, Ee(r, this.clonePosition()));
    }, e.prototype.parseTagName = function() {
      var t = this.offset();
      for (this.bump(); !this.isEOF() && v6(this.char()); )
        this.bump();
      return this.message.slice(t, this.offset());
    }, e.prototype.parseLiteral = function(t, n) {
      for (var r = this.clonePosition(), o = ""; ; ) {
        var i = this.tryParseQuote(n);
        if (i) {
          o += i;
          continue;
        }
        var a = this.tryParseUnquoted(t, n);
        if (a) {
          o += a;
          continue;
        }
        var s = this.tryParseLeftAngleBracket();
        if (s) {
          o += s;
          continue;
        }
        break;
      }
      var l = Ee(r, this.clonePosition());
      return {
        val: { type: Ze.literal, value: o, location: l },
        err: null
      };
    }, e.prototype.tryParseLeftAngleBracket = function() {
      return !this.isEOF() && this.char() === 60 && (this.ignoreTag || // If at the opening tag or closing tag position, bail.
      !g6(this.peek() || 0)) ? (this.bump(), "<") : null;
    }, e.prototype.tryParseQuote = function(t) {
      if (this.isEOF() || this.char() !== 39)
        return null;
      switch (this.peek()) {
        case 39:
          return this.bump(), this.bump(), "'";
        // '{', '<', '>', '}'
        case 123:
        case 60:
        case 62:
        case 125:
          break;
        case 35:
          if (t === "plural" || t === "selectordinal")
            break;
          return null;
        default:
          return null;
      }
      this.bump();
      var n = [this.char()];
      for (this.bump(); !this.isEOF(); ) {
        var r = this.char();
        if (r === 39)
          if (this.peek() === 39)
            n.push(39), this.bump();
          else {
            this.bump();
            break;
          }
        else
          n.push(r);
        this.bump();
      }
      return Mo.apply(void 0, n);
    }, e.prototype.tryParseUnquoted = function(t, n) {
      if (this.isEOF())
        return null;
      var r = this.char();
      return r === 60 || r === 123 || r === 35 && (n === "plural" || n === "selectordinal") || r === 125 && t > 0 ? null : (this.bump(), Mo(r));
    }, e.prototype.parseArgument = function(t, n) {
      var r = this.clonePosition();
      if (this.bump(), this.bumpSpace(), this.isEOF())
        return this.error(xe.EXPECT_ARGUMENT_CLOSING_BRACE, Ee(r, this.clonePosition()));
      if (this.char() === 125)
        return this.bump(), this.error(xe.EMPTY_ARGUMENT, Ee(r, this.clonePosition()));
      var o = this.parseIdentifierIfPossible().value;
      if (!o)
        return this.error(xe.MALFORMED_ARGUMENT, Ee(r, this.clonePosition()));
      if (this.bumpSpace(), this.isEOF())
        return this.error(xe.EXPECT_ARGUMENT_CLOSING_BRACE, Ee(r, this.clonePosition()));
      switch (this.char()) {
        // Simple argument: `{name}`
        case 125:
          return this.bump(), {
            val: {
              type: Ze.argument,
              // value does not include the opening and closing braces.
              value: o,
              location: Ee(r, this.clonePosition())
            },
            err: null
          };
        // Argument with options: `{name, format, ...}`
        case 44:
          return this.bump(), this.bumpSpace(), this.isEOF() ? this.error(xe.EXPECT_ARGUMENT_CLOSING_BRACE, Ee(r, this.clonePosition())) : this.parseArgumentOptions(t, n, o, r);
        default:
          return this.error(xe.MALFORMED_ARGUMENT, Ee(r, this.clonePosition()));
      }
    }, e.prototype.parseIdentifierIfPossible = function() {
      var t = this.clonePosition(), n = this.offset(), r = Io(this.message, n), o = n + r.length;
      this.bumpTo(o);
      var i = this.clonePosition(), a = Ee(t, i);
      return { value: r, location: a };
    }, e.prototype.parseArgumentOptions = function(t, n, r, o) {
      var i, a = this.clonePosition(), s = this.parseIdentifierIfPossible().value, l = this.clonePosition();
      switch (s) {
        case "":
          return this.error(xe.EXPECT_ARGUMENT_TYPE, Ee(a, l));
        case "number":
        case "date":
        case "time": {
          this.bumpSpace();
          var c = null;
          if (this.bumpIf(",")) {
            this.bumpSpace();
            var u = this.clonePosition(), f = this.parseSimpleArgStyleIfPossible();
            if (f.err)
              return f;
            var h = p6(f.val);
            if (h.length === 0)
              return this.error(xe.EXPECT_ARGUMENT_STYLE, Ee(this.clonePosition(), this.clonePosition()));
            var p = Ee(u, this.clonePosition());
            c = { style: h, styleLocation: p };
          }
          var v = this.tryParseArgumentClose(o);
          if (v.err)
            return v;
          var g = Ee(o, this.clonePosition());
          if (c && Xa(c?.style, "::", 0)) {
            var m = h6(c.style.slice(2));
            if (s === "number") {
              var f = this.parseNumberSkeletonFromString(m, c.styleLocation);
              return f.err ? f : {
                val: { type: Ze.number, value: r, location: g, style: f.val },
                err: null
              };
            } else {
              if (m.length === 0)
                return this.error(xe.EXPECT_DATE_TIME_SKELETON, g);
              var _ = m;
              this.locale && (_ = e6(m, this.locale));
              var h = {
                type: u2.dateTime,
                pattern: _,
                location: c.styleLocation,
                parsedOptions: this.shouldParseSkeletons ? j5(_) : {}
              }, w = s === "date" ? Ze.date : Ze.time;
              return {
                val: { type: w, value: r, location: g, style: h },
                err: null
              };
            }
          }
          return {
            val: {
              type: s === "number" ? Ze.number : s === "date" ? Ze.date : Ze.time,
              value: r,
              location: g,
              style: (i = c?.style) !== null && i !== void 0 ? i : null
            },
            err: null
          };
        }
        case "plural":
        case "selectordinal":
        case "select": {
          var y = this.clonePosition();
          if (this.bumpSpace(), !this.bumpIf(","))
            return this.error(xe.EXPECT_SELECT_ARGUMENT_OPTIONS, Ee(y, se({}, y)));
          this.bumpSpace();
          var b = this.parseIdentifierIfPossible(), C = 0;
          if (s !== "select" && b.value === "offset") {
            if (!this.bumpIf(":"))
              return this.error(xe.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE, Ee(this.clonePosition(), this.clonePosition()));
            this.bumpSpace();
            var f = this.tryParseDecimalInteger(xe.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE, xe.INVALID_PLURAL_ARGUMENT_OFFSET_VALUE);
            if (f.err)
              return f;
            this.bumpSpace(), b = this.parseIdentifierIfPossible(), C = f.val;
          }
          var P = this.tryParsePluralOrSelectOptions(t, s, n, b);
          if (P.err)
            return P;
          var v = this.tryParseArgumentClose(o);
          if (v.err)
            return v;
          var O = Ee(o, this.clonePosition());
          return s === "select" ? {
            val: {
              type: Ze.select,
              value: r,
              options: Qa(P.val),
              location: O
            },
            err: null
          } : {
            val: {
              type: Ze.plural,
              value: r,
              options: Qa(P.val),
              offset: C,
              pluralType: s === "plural" ? "cardinal" : "ordinal",
              location: O
            },
            err: null
          };
        }
        default:
          return this.error(xe.INVALID_ARGUMENT_TYPE, Ee(a, l));
      }
    }, e.prototype.tryParseArgumentClose = function(t) {
      return this.isEOF() || this.char() !== 125 ? this.error(xe.EXPECT_ARGUMENT_CLOSING_BRACE, Ee(t, this.clonePosition())) : (this.bump(), { val: !0, err: null });
    }, e.prototype.parseSimpleArgStyleIfPossible = function() {
      for (var t = 0, n = this.clonePosition(); !this.isEOF(); ) {
        var r = this.char();
        switch (r) {
          case 39: {
            this.bump();
            var o = this.clonePosition();
            if (!this.bumpUntil("'"))
              return this.error(xe.UNCLOSED_QUOTE_IN_ARGUMENT_STYLE, Ee(o, this.clonePosition()));
            this.bump();
            break;
          }
          case 123: {
            t += 1, this.bump();
            break;
          }
          case 125: {
            if (t > 0)
              t -= 1;
            else
              return {
                val: this.message.slice(n.offset, this.offset()),
                err: null
              };
            break;
          }
          default:
            this.bump();
            break;
        }
      }
      return {
        val: this.message.slice(n.offset, this.offset()),
        err: null
      };
    }, e.prototype.parseNumberSkeletonFromString = function(t, n) {
      var r = [];
      try {
        r = q5(t);
      } catch {
        return this.error(xe.INVALID_NUMBER_SKELETON, n);
      }
      return {
        val: {
          type: u2.number,
          tokens: r,
          location: n,
          parsedOptions: this.shouldParseSkeletons ? J5(r) : {}
        },
        err: null
      };
    }, e.prototype.tryParsePluralOrSelectOptions = function(t, n, r, o) {
      for (var i, a = !1, s = [], l = /* @__PURE__ */ new Set(), c = o.value, u = o.location; ; ) {
        if (c.length === 0) {
          var f = this.clonePosition();
          if (n !== "select" && this.bumpIf("=")) {
            var h = this.tryParseDecimalInteger(xe.EXPECT_PLURAL_ARGUMENT_SELECTOR, xe.INVALID_PLURAL_ARGUMENT_SELECTOR);
            if (h.err)
              return h;
            u = Ee(f, this.clonePosition()), c = this.message.slice(f.offset, this.offset());
          } else
            break;
        }
        if (l.has(c))
          return this.error(n === "select" ? xe.DUPLICATE_SELECT_ARGUMENT_SELECTOR : xe.DUPLICATE_PLURAL_ARGUMENT_SELECTOR, u);
        c === "other" && (a = !0), this.bumpSpace();
        var p = this.clonePosition();
        if (!this.bumpIf("{"))
          return this.error(n === "select" ? xe.EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT : xe.EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT, Ee(this.clonePosition(), this.clonePosition()));
        var v = this.parseMessage(t + 1, n, r);
        if (v.err)
          return v;
        var g = this.tryParseArgumentClose(p);
        if (g.err)
          return g;
        s.push([
          c,
          {
            value: v.val,
            location: Ee(p, this.clonePosition())
          }
        ]), l.add(c), this.bumpSpace(), i = this.parseIdentifierIfPossible(), c = i.value, u = i.location;
      }
      return s.length === 0 ? this.error(n === "select" ? xe.EXPECT_SELECT_ARGUMENT_SELECTOR : xe.EXPECT_PLURAL_ARGUMENT_SELECTOR, Ee(this.clonePosition(), this.clonePosition())) : this.requiresOtherClause && !a ? this.error(xe.MISSING_OTHER_CLAUSE, Ee(this.clonePosition(), this.clonePosition())) : { val: s, err: null };
    }, e.prototype.tryParseDecimalInteger = function(t, n) {
      var r = 1, o = this.clonePosition();
      this.bumpIf("+") || this.bumpIf("-") && (r = -1);
      for (var i = !1, a = 0; !this.isEOF(); ) {
        var s = this.char();
        if (s >= 48 && s <= 57)
          i = !0, a = a * 10 + (s - 48), this.bump();
        else
          break;
      }
      var l = Ee(o, this.clonePosition());
      return i ? (a *= r, d6(a) ? { val: a, err: null } : this.error(n, l)) : this.error(t, l);
    }, e.prototype.offset = function() {
      return this.position.offset;
    }, e.prototype.isEOF = function() {
      return this.offset() === this.message.length;
    }, e.prototype.clonePosition = function() {
      return {
        offset: this.position.offset,
        line: this.position.line,
        column: this.position.column
      };
    }, e.prototype.char = function() {
      var t = this.position.offset;
      if (t >= this.message.length)
        throw Error("out of bound");
      var n = rl(this.message, t);
      if (n === void 0)
        throw Error("Offset ".concat(t, " is at invalid UTF-16 code unit boundary"));
      return n;
    }, e.prototype.error = function(t, n) {
      return {
        val: null,
        err: {
          kind: t,
          message: this.message,
          location: n
        }
      };
    }, e.prototype.bump = function() {
      if (!this.isEOF()) {
        var t = this.char();
        t === 10 ? (this.position.line += 1, this.position.column = 1, this.position.offset += 1) : (this.position.column += 1, this.position.offset += t < 65536 ? 1 : 2);
      }
    }, e.prototype.bumpIf = function(t) {
      if (Xa(this.message, t, this.offset())) {
        for (var n = 0; n < t.length; n++)
          this.bump();
        return !0;
      }
      return !1;
    }, e.prototype.bumpUntil = function(t) {
      var n = this.offset(), r = this.message.indexOf(t, n);
      return r >= 0 ? (this.bumpTo(r), !0) : (this.bumpTo(this.message.length), !1);
    }, e.prototype.bumpTo = function(t) {
      if (this.offset() > t)
        throw Error("targetOffset ".concat(t, " must be greater than or equal to the current offset ").concat(this.offset()));
      for (t = Math.min(t, this.message.length); ; ) {
        var n = this.offset();
        if (n === t)
          break;
        if (n > t)
          throw Error("targetOffset ".concat(t, " is at invalid UTF-16 code unit boundary"));
        if (this.bump(), this.isEOF())
          break;
      }
    }, e.prototype.bumpSpace = function() {
      for (; !this.isEOF() && il(this.char()); )
        this.bump();
    }, e.prototype.peek = function() {
      if (this.isEOF())
        return null;
      var t = this.char(), n = this.offset(), r = this.message.charCodeAt(n + (t >= 65536 ? 2 : 1));
      return r ?? null;
    }, e;
  })()
);
function Po(e) {
  return e >= 97 && e <= 122 || e >= 65 && e <= 90;
}
function g6(e) {
  return Po(e) || e === 47;
}
function v6(e) {
  return e === 45 || e === 46 || e >= 48 && e <= 57 || e === 95 || e >= 97 && e <= 122 || e >= 65 && e <= 90 || e == 183 || e >= 192 && e <= 214 || e >= 216 && e <= 246 || e >= 248 && e <= 893 || e >= 895 && e <= 8191 || e >= 8204 && e <= 8205 || e >= 8255 && e <= 8256 || e >= 8304 && e <= 8591 || e >= 11264 && e <= 12271 || e >= 12289 && e <= 55295 || e >= 63744 && e <= 64975 || e >= 65008 && e <= 65533 || e >= 65536 && e <= 983039;
}
function il(e) {
  return e >= 9 && e <= 13 || e === 32 || e === 133 || e >= 8206 && e <= 8207 || e === 8232 || e === 8233;
}
function y6(e) {
  return e >= 33 && e <= 35 || e === 36 || e >= 37 && e <= 39 || e === 40 || e === 41 || e === 42 || e === 43 || e === 44 || e === 45 || e >= 46 && e <= 47 || e >= 58 && e <= 59 || e >= 60 && e <= 62 || e >= 63 && e <= 64 || e === 91 || e === 92 || e === 93 || e === 94 || e === 96 || e === 123 || e === 124 || e === 125 || e === 126 || e === 161 || e >= 162 && e <= 165 || e === 166 || e === 167 || e === 169 || e === 171 || e === 172 || e === 174 || e === 176 || e === 177 || e === 182 || e === 187 || e === 191 || e === 215 || e === 247 || e >= 8208 && e <= 8213 || e >= 8214 && e <= 8215 || e === 8216 || e === 8217 || e === 8218 || e >= 8219 && e <= 8220 || e === 8221 || e === 8222 || e === 8223 || e >= 8224 && e <= 8231 || e >= 8240 && e <= 8248 || e === 8249 || e === 8250 || e >= 8251 && e <= 8254 || e >= 8257 && e <= 8259 || e === 8260 || e === 8261 || e === 8262 || e >= 8263 && e <= 8273 || e === 8274 || e === 8275 || e >= 8277 && e <= 8286 || e >= 8592 && e <= 8596 || e >= 8597 && e <= 8601 || e >= 8602 && e <= 8603 || e >= 8604 && e <= 8607 || e === 8608 || e >= 8609 && e <= 8610 || e === 8611 || e >= 8612 && e <= 8613 || e === 8614 || e >= 8615 && e <= 8621 || e === 8622 || e >= 8623 && e <= 8653 || e >= 8654 && e <= 8655 || e >= 8656 && e <= 8657 || e === 8658 || e === 8659 || e === 8660 || e >= 8661 && e <= 8691 || e >= 8692 && e <= 8959 || e >= 8960 && e <= 8967 || e === 8968 || e === 8969 || e === 8970 || e === 8971 || e >= 8972 && e <= 8991 || e >= 8992 && e <= 8993 || e >= 8994 && e <= 9e3 || e === 9001 || e === 9002 || e >= 9003 && e <= 9083 || e === 9084 || e >= 9085 && e <= 9114 || e >= 9115 && e <= 9139 || e >= 9140 && e <= 9179 || e >= 9180 && e <= 9185 || e >= 9186 && e <= 9254 || e >= 9255 && e <= 9279 || e >= 9280 && e <= 9290 || e >= 9291 && e <= 9311 || e >= 9472 && e <= 9654 || e === 9655 || e >= 9656 && e <= 9664 || e === 9665 || e >= 9666 && e <= 9719 || e >= 9720 && e <= 9727 || e >= 9728 && e <= 9838 || e === 9839 || e >= 9840 && e <= 10087 || e === 10088 || e === 10089 || e === 10090 || e === 10091 || e === 10092 || e === 10093 || e === 10094 || e === 10095 || e === 10096 || e === 10097 || e === 10098 || e === 10099 || e === 10100 || e === 10101 || e >= 10132 && e <= 10175 || e >= 10176 && e <= 10180 || e === 10181 || e === 10182 || e >= 10183 && e <= 10213 || e === 10214 || e === 10215 || e === 10216 || e === 10217 || e === 10218 || e === 10219 || e === 10220 || e === 10221 || e === 10222 || e === 10223 || e >= 10224 && e <= 10239 || e >= 10240 && e <= 10495 || e >= 10496 && e <= 10626 || e === 10627 || e === 10628 || e === 10629 || e === 10630 || e === 10631 || e === 10632 || e === 10633 || e === 10634 || e === 10635 || e === 10636 || e === 10637 || e === 10638 || e === 10639 || e === 10640 || e === 10641 || e === 10642 || e === 10643 || e === 10644 || e === 10645 || e === 10646 || e === 10647 || e === 10648 || e >= 10649 && e <= 10711 || e === 10712 || e === 10713 || e === 10714 || e === 10715 || e >= 10716 && e <= 10747 || e === 10748 || e === 10749 || e >= 10750 && e <= 11007 || e >= 11008 && e <= 11055 || e >= 11056 && e <= 11076 || e >= 11077 && e <= 11078 || e >= 11079 && e <= 11084 || e >= 11085 && e <= 11123 || e >= 11124 && e <= 11125 || e >= 11126 && e <= 11157 || e === 11158 || e >= 11159 && e <= 11263 || e >= 11776 && e <= 11777 || e === 11778 || e === 11779 || e === 11780 || e === 11781 || e >= 11782 && e <= 11784 || e === 11785 || e === 11786 || e === 11787 || e === 11788 || e === 11789 || e >= 11790 && e <= 11798 || e === 11799 || e >= 11800 && e <= 11801 || e === 11802 || e === 11803 || e === 11804 || e === 11805 || e >= 11806 && e <= 11807 || e === 11808 || e === 11809 || e === 11810 || e === 11811 || e === 11812 || e === 11813 || e === 11814 || e === 11815 || e === 11816 || e === 11817 || e >= 11818 && e <= 11822 || e === 11823 || e >= 11824 && e <= 11833 || e >= 11834 && e <= 11835 || e >= 11836 && e <= 11839 || e === 11840 || e === 11841 || e === 11842 || e >= 11843 && e <= 11855 || e >= 11856 && e <= 11857 || e === 11858 || e >= 11859 && e <= 11903 || e >= 12289 && e <= 12291 || e === 12296 || e === 12297 || e === 12298 || e === 12299 || e === 12300 || e === 12301 || e === 12302 || e === 12303 || e === 12304 || e === 12305 || e >= 12306 && e <= 12307 || e === 12308 || e === 12309 || e === 12310 || e === 12311 || e === 12312 || e === 12313 || e === 12314 || e === 12315 || e === 12316 || e === 12317 || e >= 12318 && e <= 12319 || e === 12320 || e === 12336 || e === 64830 || e === 64831 || e >= 65093 && e <= 65094;
}
function ko(e) {
  e.forEach(function(t) {
    if (delete t.location, qc(t) || Yc(t))
      for (var n in t.options)
        delete t.options[n].location, ko(t.options[n].value);
    else Gc(t) && Qc(t.style) || (jc(t) || Kc(t)) && So(t.style) ? delete t.style.location : Xc(t) && ko(t.children);
  });
}
function C6(e, t) {
  t === void 0 && (t = {}), t = se({ shouldParseSkeletons: !0, requiresOtherClause: !0 }, t);
  var n = new m6(e, t).parse();
  if (n.err) {
    var r = SyntaxError(xe[n.err.kind]);
    throw r.location = n.err.location, r.originalMessage = n.err.message, r;
  }
  return t?.captureLocation || ko(n.val), n.val;
}
var on;
(function(e) {
  e.MISSING_VALUE = "MISSING_VALUE", e.INVALID_VALUE = "INVALID_VALUE", e.MISSING_INTL_API = "MISSING_INTL_API";
})(on || (on = {}));
var An = (
  /** @class */
  (function(e) {
    Kt(t, e);
    function t(n, r, o) {
      var i = e.call(this, n) || this;
      return i.code = r, i.originalMessage = o, i;
    }
    return t.prototype.toString = function() {
      return "[formatjs Error: ".concat(this.code, "] ").concat(this.message);
    }, t;
  })(Error)
), es = (
  /** @class */
  (function(e) {
    Kt(t, e);
    function t(n, r, o, i) {
      return e.call(this, 'Invalid values for "'.concat(n, '": "').concat(r, '". Options are "').concat(Object.keys(o).join('", "'), '"'), on.INVALID_VALUE, i) || this;
    }
    return t;
  })(An)
), w6 = (
  /** @class */
  (function(e) {
    Kt(t, e);
    function t(n, r, o) {
      return e.call(this, 'Value for "'.concat(n, '" must be of type ').concat(r), on.INVALID_VALUE, o) || this;
    }
    return t;
  })(An)
), b6 = (
  /** @class */
  (function(e) {
    Kt(t, e);
    function t(n, r) {
      return e.call(this, 'The intl string context variable "'.concat(n, '" was not provided to the string "').concat(r, '"'), on.MISSING_VALUE, r) || this;
    }
    return t;
  })(An)
), mt;
(function(e) {
  e[e.literal = 0] = "literal", e[e.object = 1] = "object";
})(mt || (mt = {}));
function x6(e) {
  return e.length < 2 ? e : e.reduce(function(t, n) {
    var r = t[t.length - 1];
    return !r || r.type !== mt.literal || n.type !== mt.literal ? t.push(n) : r.value += n.value, t;
  }, []);
}
function _6(e) {
  return typeof e == "function";
}
function U0(e, t, n, r, o, i, a) {
  if (e.length === 1 && ja(e[0]))
    return [
      {
        type: mt.literal,
        value: e[0].value
      }
    ];
  for (var s = [], l = 0, c = e; l < c.length; l++) {
    var u = c[l];
    if (ja(u)) {
      s.push({
        type: mt.literal,
        value: u.value
      });
      continue;
    }
    if (U5(u)) {
      typeof i == "number" && s.push({
        type: mt.literal,
        value: n.getNumberFormat(t).format(i)
      });
      continue;
    }
    var f = u.value;
    if (!(o && f in o))
      throw new b6(f, a);
    var h = o[f];
    if (z5(u)) {
      (!h || typeof h == "string" || typeof h == "number") && (h = typeof h == "string" || typeof h == "number" ? String(h) : ""), s.push({
        type: typeof h == "string" ? mt.literal : mt.object,
        value: h
      });
      continue;
    }
    if (jc(u)) {
      var p = typeof u.style == "string" ? r.date[u.style] : So(u.style) ? u.style.parsedOptions : void 0;
      s.push({
        type: mt.literal,
        value: n.getDateTimeFormat(t, p).format(h)
      });
      continue;
    }
    if (Kc(u)) {
      var p = typeof u.style == "string" ? r.time[u.style] : So(u.style) ? u.style.parsedOptions : r.time.medium;
      s.push({
        type: mt.literal,
        value: n.getDateTimeFormat(t, p).format(h)
      });
      continue;
    }
    if (Gc(u)) {
      var p = typeof u.style == "string" ? r.number[u.style] : Qc(u.style) ? u.style.parsedOptions : void 0;
      p && p.scale && (h = h * (p.scale || 1)), s.push({
        type: mt.literal,
        value: n.getNumberFormat(t, p).format(h)
      });
      continue;
    }
    if (Xc(u)) {
      var v = u.children, g = u.value, m = o[g];
      if (!_6(m))
        throw new w6(g, "function", a);
      var _ = U0(v, t, n, r, o, i), w = m(_.map(function(C) {
        return C.value;
      }));
      Array.isArray(w) || (w = [w]), s.push.apply(s, w.map(function(C) {
        return {
          type: typeof C == "string" ? mt.literal : mt.object,
          value: C
        };
      }));
    }
    if (qc(u)) {
      var y = u.options[h] || u.options.other;
      if (!y)
        throw new es(u.value, h, Object.keys(u.options), a);
      s.push.apply(s, U0(y.value, t, n, r, o));
      continue;
    }
    if (Yc(u)) {
      var y = u.options["=".concat(h)];
      if (!y) {
        if (!Intl.PluralRules)
          throw new An(`Intl.PluralRules is not available in this environment.
Try polyfilling it using "@formatjs/intl-pluralrules"
`, on.MISSING_INTL_API, a);
        var b = n.getPluralRules(t, { type: u.pluralType }).select(h - (u.offset || 0));
        y = u.options[b] || u.options.other;
      }
      if (!y)
        throw new es(u.value, h, Object.keys(u.options), a);
      s.push.apply(s, U0(y.value, t, n, r, o, h - (u.offset || 0)));
      continue;
    }
  }
  return x6(s);
}
function L6(e, t) {
  return t ? se(se(se({}, e || {}), t || {}), Object.keys(e).reduce(function(n, r) {
    return n[r] = se(se({}, e[r]), t[r] || {}), n;
  }, {})) : e;
}
function S6(e, t) {
  return t ? Object.keys(e).reduce(function(n, r) {
    return n[r] = L6(e[r], t[r]), n;
  }, se({}, e)) : e;
}
function Xr(e) {
  return {
    create: function() {
      return {
        get: function(t) {
          return e[t];
        },
        set: function(t, n) {
          e[t] = n;
        }
      };
    }
  };
}
function E6(e) {
  return e === void 0 && (e = {
    number: {},
    dateTime: {},
    pluralRules: {}
  }), {
    getNumberFormat: Yt(function() {
      for (var t, n = [], r = 0; r < arguments.length; r++)
        n[r] = arguments[r];
      return new ((t = Intl.NumberFormat).bind.apply(t, dn([void 0], n, !1)))();
    }, {
      cache: Xr(e.number),
      strategy: Xt.variadic
    }),
    getDateTimeFormat: Yt(function() {
      for (var t, n = [], r = 0; r < arguments.length; r++)
        n[r] = arguments[r];
      return new ((t = Intl.DateTimeFormat).bind.apply(t, dn([void 0], n, !1)))();
    }, {
      cache: Xr(e.dateTime),
      strategy: Xt.variadic
    }),
    getPluralRules: Yt(function() {
      for (var t, n = [], r = 0; r < arguments.length; r++)
        n[r] = arguments[r];
      return new ((t = Intl.PluralRules).bind.apply(t, dn([void 0], n, !1)))();
    }, {
      cache: Xr(e.pluralRules),
      strategy: Xt.variadic
    })
  };
}
var al = (
  /** @class */
  (function() {
    function e(t, n, r, o) {
      n === void 0 && (n = e.defaultLocale);
      var i = this;
      if (this.formatterCache = {
        number: {},
        dateTime: {},
        pluralRules: {}
      }, this.format = function(l) {
        var c = i.formatToParts(l);
        if (c.length === 1)
          return c[0].value;
        var u = c.reduce(function(f, h) {
          return !f.length || h.type !== mt.literal || typeof f[f.length - 1] != "string" ? f.push(h.value) : f[f.length - 1] += h.value, f;
        }, []);
        return u.length <= 1 ? u[0] || "" : u;
      }, this.formatToParts = function(l) {
        return U0(i.ast, i.locales, i.formatters, i.formats, l, void 0, i.message);
      }, this.resolvedOptions = function() {
        var l;
        return {
          locale: ((l = i.resolvedLocale) === null || l === void 0 ? void 0 : l.toString()) || Intl.NumberFormat.supportedLocalesOf(i.locales)[0]
        };
      }, this.getAst = function() {
        return i.ast;
      }, this.locales = n, this.resolvedLocale = e.resolveLocale(n), typeof t == "string") {
        if (this.message = t, !e.__parse)
          throw new TypeError("IntlMessageFormat.__parse must be set to process `message` of type `string`");
        var a = o || {};
        a.formatters;
        var s = R5(a, ["formatters"]);
        this.ast = e.__parse(t, se(se({}, s), { locale: this.resolvedLocale }));
      } else
        this.ast = t;
      if (!Array.isArray(this.ast))
        throw new TypeError("A message must be provided as a String or AST.");
      this.formats = S6(e.formats, r), this.formatters = o && o.formatters || E6(this.formatterCache);
    }
    return Object.defineProperty(e, "defaultLocale", {
      get: function() {
        return e.memoizedDefaultLocale || (e.memoizedDefaultLocale = new Intl.NumberFormat().resolvedOptions().locale), e.memoizedDefaultLocale;
      },
      enumerable: !1,
      configurable: !0
    }), e.memoizedDefaultLocale = null, e.resolveLocale = function(t) {
      if (!(typeof Intl.Locale > "u")) {
        var n = Intl.NumberFormat.supportedLocalesOf(t);
        return n.length > 0 ? new Intl.Locale(n[0]) : new Intl.Locale(typeof t == "string" ? t : t[0]);
      }
    }, e.__parse = C6, e.formats = {
      number: {
        integer: {
          maximumFractionDigits: 0
        },
        currency: {
          style: "currency"
        },
        percent: {
          style: "percent"
        }
      },
      date: {
        short: {
          month: "numeric",
          day: "numeric",
          year: "2-digit"
        },
        medium: {
          month: "short",
          day: "numeric",
          year: "numeric"
        },
        long: {
          month: "long",
          day: "numeric",
          year: "numeric"
        },
        full: {
          weekday: "long",
          month: "long",
          day: "numeric",
          year: "numeric"
        }
      },
      time: {
        short: {
          hour: "numeric",
          minute: "numeric"
        },
        medium: {
          hour: "numeric",
          minute: "numeric",
          second: "numeric"
        },
        long: {
          hour: "numeric",
          minute: "numeric",
          second: "numeric",
          timeZoneName: "short"
        },
        full: {
          hour: "numeric",
          minute: "numeric",
          second: "numeric",
          timeZoneName: "short"
        }
      }
    }, e;
  })()
), $n;
(function(e) {
  e.FORMAT_ERROR = "FORMAT_ERROR", e.UNSUPPORTED_FORMATTER = "UNSUPPORTED_FORMATTER", e.INVALID_CONFIG = "INVALID_CONFIG", e.MISSING_DATA = "MISSING_DATA", e.MISSING_TRANSLATION = "MISSING_TRANSLATION";
})($n || ($n = {}));
var Q2 = (
  /** @class */
  (function(e) {
    Kt(t, e);
    function t(n, r, o) {
      var i = this, a = o ? o instanceof Error ? o : new Error(String(o)) : void 0;
      return i = e.call(this, "[@formatjs/intl Error ".concat(n, "] ").concat(r, `
`).concat(a ? `
`.concat(a.message, `
`).concat(a.stack) : "")) || this, i.code = n, typeof Error.captureStackTrace == "function" && Error.captureStackTrace(i, t), i;
    }
    return t;
  })(Error)
), M6 = (
  /** @class */
  (function(e) {
    Kt(t, e);
    function t(n, r) {
      return e.call(this, $n.UNSUPPORTED_FORMATTER, n, r) || this;
    }
    return t;
  })(Q2)
), I6 = (
  /** @class */
  (function(e) {
    Kt(t, e);
    function t(n, r) {
      return e.call(this, $n.INVALID_CONFIG, n, r) || this;
    }
    return t;
  })(Q2)
), ts = (
  /** @class */
  (function(e) {
    Kt(t, e);
    function t(n, r) {
      return e.call(this, $n.MISSING_DATA, n, r) || this;
    }
    return t;
  })(Q2)
), Bt = (
  /** @class */
  (function(e) {
    Kt(t, e);
    function t(n, r, o) {
      var i = e.call(this, $n.FORMAT_ERROR, "".concat(n, `
Locale: `).concat(r, `
`), o) || this;
      return i.locale = r, i;
    }
    return t;
  })(Q2)
), Qr = (
  /** @class */
  (function(e) {
    Kt(t, e);
    function t(n, r, o, i) {
      var a = e.call(this, "".concat(n, `
MessageID: `).concat(o?.id, `
Default Message: `).concat(o?.defaultMessage, `
Description: `).concat(o?.description, `
`), r, i) || this;
      return a.descriptor = o, a.locale = r, a;
    }
    return t;
  })(Bt)
), P6 = (
  /** @class */
  (function(e) {
    Kt(t, e);
    function t(n, r) {
      var o = e.call(this, $n.MISSING_TRANSLATION, 'Missing message: "'.concat(n.id, '" for locale "').concat(r, '", using ').concat(n.defaultMessage ? "default message (".concat(typeof n.defaultMessage == "string" ? n.defaultMessage : n.defaultMessage.map(function(i) {
        var a;
        return (a = i.value) !== null && a !== void 0 ? a : JSON.stringify(i);
      }).join(), ")") : "id", " as fallback.")) || this;
      return o.descriptor = n, o;
    }
    return t;
  })(Q2)
);
function k6(e, t, n) {
  if (n === void 0 && (n = Error), !e)
    throw new n(t);
}
function w2(e, t, n) {
  return n === void 0 && (n = {}), t.reduce(function(r, o) {
    return o in e ? r[o] = e[o] : o in n && (r[o] = n[o]), r;
  }, {});
}
var T6 = function(e) {
  process.env.NODE_ENV !== "production" && console.error(e);
}, H6 = function(e) {
  process.env.NODE_ENV !== "production" && console.warn(e);
}, D6 = {
  formats: {},
  messages: {},
  timeZone: void 0,
  defaultLocale: "en",
  defaultFormats: {},
  fallbackOnEmptyString: !0,
  onError: T6,
  onWarn: H6
};
function sl() {
  return {
    dateTime: {},
    number: {},
    message: {},
    relativeTime: {},
    pluralRules: {},
    list: {},
    displayNames: {}
  };
}
function Rn(e) {
  return {
    create: function() {
      return {
        get: function(t) {
          return e[t];
        },
        set: function(t, n) {
          e[t] = n;
        }
      };
    }
  };
}
function A6(e) {
  e === void 0 && (e = sl());
  var t = Intl.RelativeTimeFormat, n = Intl.ListFormat, r = Intl.DisplayNames, o = Yt(function() {
    for (var s, l = [], c = 0; c < arguments.length; c++)
      l[c] = arguments[c];
    return new ((s = Intl.DateTimeFormat).bind.apply(s, dn([void 0], l, !1)))();
  }, {
    cache: Rn(e.dateTime),
    strategy: Xt.variadic
  }), i = Yt(function() {
    for (var s, l = [], c = 0; c < arguments.length; c++)
      l[c] = arguments[c];
    return new ((s = Intl.NumberFormat).bind.apply(s, dn([void 0], l, !1)))();
  }, {
    cache: Rn(e.number),
    strategy: Xt.variadic
  }), a = Yt(function() {
    for (var s, l = [], c = 0; c < arguments.length; c++)
      l[c] = arguments[c];
    return new ((s = Intl.PluralRules).bind.apply(s, dn([void 0], l, !1)))();
  }, {
    cache: Rn(e.pluralRules),
    strategy: Xt.variadic
  });
  return {
    getDateTimeFormat: o,
    getNumberFormat: i,
    getMessageFormat: Yt(function(s, l, c, u) {
      return new al(s, l, c, se({ formatters: {
        getNumberFormat: i,
        getDateTimeFormat: o,
        getPluralRules: a
      } }, u || {}));
    }, {
      cache: Rn(e.message),
      strategy: Xt.variadic
    }),
    getRelativeTimeFormat: Yt(function() {
      for (var s = [], l = 0; l < arguments.length; l++)
        s[l] = arguments[l];
      return new (t.bind.apply(t, dn([void 0], s, !1)))();
    }, {
      cache: Rn(e.relativeTime),
      strategy: Xt.variadic
    }),
    getPluralRules: a,
    getListFormat: Yt(function() {
      for (var s = [], l = 0; l < arguments.length; l++)
        s[l] = arguments[l];
      return new (n.bind.apply(n, dn([void 0], s, !1)))();
    }, {
      cache: Rn(e.list),
      strategy: Xt.variadic
    }),
    getDisplayNames: Yt(function() {
      for (var s = [], l = 0; l < arguments.length; l++)
        s[l] = arguments[l];
      return new (r.bind.apply(r, dn([void 0], s, !1)))();
    }, {
      cache: Rn(e.displayNames),
      strategy: Xt.variadic
    })
  };
}
function ti(e, t, n, r) {
  var o = e && e[t], i;
  if (o && (i = o[n]), i)
    return i;
  r(new M6("No ".concat(t, " format named: ").concat(n)));
}
function b0(e, t) {
  return Object.keys(e).reduce(function(n, r) {
    return n[r] = se({ timeZone: t }, e[r]), n;
  }, {});
}
function ns(e, t) {
  var n = Object.keys(se(se({}, e), t));
  return n.reduce(function(r, o) {
    return r[o] = se(se({}, e[o] || {}), t[o] || {}), r;
  }, {});
}
function rs(e, t) {
  if (!t)
    return e;
  var n = al.formats;
  return se(se(se({}, n), e), { date: ns(b0(n.date, t), b0(e.date || {}, t)), time: ns(b0(n.time, t), b0(e.time || {}, t)) });
}
var os = function(e, t, n, r, o) {
  var i = e.locale, a = e.formats, s = e.messages, l = e.defaultLocale, c = e.defaultFormats, u = e.fallbackOnEmptyString, f = e.onError, h = e.timeZone, p = e.defaultRichTextElements;
  n === void 0 && (n = { id: "" });
  var v = n.id, g = n.defaultMessage;
  k6(!!v, "[@formatjs/intl] An `id` must be provided to format a message. You can either:\n1. Configure your build toolchain with [babel-plugin-formatjs](https://formatjs.github.io/docs/tooling/babel-plugin)\nor [@formatjs/ts-transformer](https://formatjs.github.io/docs/tooling/ts-transformer) OR\n2. Configure your `eslint` config to include [eslint-plugin-formatjs](https://formatjs.github.io/docs/tooling/linter#enforce-id)\nto autofix this issue");
  var m = String(v), _ = (
    // In case messages is Object.create(null)
    // e.g import('foo.json') from webpack)
    // See https://github.com/formatjs/formatjs/issues/1914
    s && Object.prototype.hasOwnProperty.call(s, m) && s[m]
  );
  if (Array.isArray(_) && _.length === 1 && _[0].type === Ze.literal)
    return _[0].value;
  if (!r && _ && typeof _ == "string" && !p)
    return _.replace(/'\{(.*?)\}'/gi, "{$1}");
  if (r = se(se({}, p), r || {}), a = rs(a, h), c = rs(c, h), !_) {
    if (u === !1 && _ === "")
      return _;
    if ((!g || i && i.toLowerCase() !== l.toLowerCase()) && f(new P6(n, i)), g)
      try {
        var w = t.getMessageFormat(g, l, c, o);
        return w.format(r);
      } catch (y) {
        return f(new Qr('Error formatting default message for: "'.concat(m, '", rendering default message verbatim'), i, n, y)), typeof g == "string" ? g : m;
      }
    return m;
  }
  try {
    var w = t.getMessageFormat(_, i, a, se({ formatters: t }, o || {}));
    return w.format(r);
  } catch (y) {
    f(new Qr('Error formatting message: "'.concat(m, '", using ').concat(g ? "default message" : "id", " as fallback."), i, n, y));
  }
  if (g)
    try {
      var w = t.getMessageFormat(g, l, c, o);
      return w.format(r);
    } catch (y) {
      f(new Qr('Error formatting the default message for: "'.concat(m, '", rendering message verbatim'), i, n, y));
    }
  return typeof _ == "string" ? _ : typeof g == "string" ? g : m;
}, N6 = [
  "formatMatcher",
  "timeZone",
  "hour12",
  "weekday",
  "era",
  "year",
  "month",
  "day",
  "hour",
  "minute",
  "second",
  "timeZoneName",
  "hourCycle",
  "dateStyle",
  "timeStyle",
  "calendar",
  // 'dayPeriod',
  "numberingSystem",
  "fractionalSecondDigits"
];
function J2(e, t, n, r) {
  var o = e.locale, i = e.formats, a = e.onError, s = e.timeZone;
  r === void 0 && (r = {});
  var l = r.format, c = se(se({}, s && { timeZone: s }), l && ti(i, t, l, a)), u = w2(r, N6, c);
  return t === "time" && !u.hour && !u.minute && !u.second && !u.timeStyle && !u.dateStyle && (u = se(se({}, u), { hour: "numeric", minute: "numeric" })), n(o, u);
}
function R6(e, t) {
  for (var n = [], r = 2; r < arguments.length; r++)
    n[r - 2] = arguments[r];
  var o = n[0], i = n[1], a = i === void 0 ? {} : i, s = typeof o == "string" ? new Date(o || 0) : o;
  try {
    return J2(e, "date", t, a).format(s);
  } catch (l) {
    e.onError(new Bt("Error formatting date.", e.locale, l));
  }
  return String(s);
}
function O6(e, t) {
  for (var n = [], r = 2; r < arguments.length; r++)
    n[r - 2] = arguments[r];
  var o = n[0], i = n[1], a = i === void 0 ? {} : i, s = typeof o == "string" ? new Date(o || 0) : o;
  try {
    return J2(e, "time", t, a).format(s);
  } catch (l) {
    e.onError(new Bt("Error formatting time.", e.locale, l));
  }
  return String(s);
}
function B6(e, t) {
  for (var n = [], r = 2; r < arguments.length; r++)
    n[r - 2] = arguments[r];
  var o = n[0], i = n[1], a = n[2], s = a === void 0 ? {} : a, l = typeof o == "string" ? new Date(o || 0) : o, c = typeof i == "string" ? new Date(i || 0) : i;
  try {
    return J2(e, "dateTimeRange", t, s).formatRange(l, c);
  } catch (u) {
    e.onError(new Bt("Error formatting date time range.", e.locale, u));
  }
  return String(l);
}
function F6(e, t) {
  for (var n = [], r = 2; r < arguments.length; r++)
    n[r - 2] = arguments[r];
  var o = n[0], i = n[1], a = i === void 0 ? {} : i, s = typeof o == "string" ? new Date(o || 0) : o;
  try {
    return J2(e, "date", t, a).formatToParts(s);
  } catch (l) {
    e.onError(new Bt("Error formatting date.", e.locale, l));
  }
  return [];
}
function V6(e, t) {
  for (var n = [], r = 2; r < arguments.length; r++)
    n[r - 2] = arguments[r];
  var o = n[0], i = n[1], a = i === void 0 ? {} : i, s = typeof o == "string" ? new Date(o || 0) : o;
  try {
    return J2(e, "time", t, a).formatToParts(s);
  } catch (l) {
    e.onError(new Bt("Error formatting time.", e.locale, l));
  }
  return [];
}
var $6 = [
  "style",
  "type",
  "fallback",
  "languageDisplay"
];
function W6(e, t, n, r) {
  var o = e.locale, i = e.onError, a = Intl.DisplayNames;
  a || i(new An(`Intl.DisplayNames is not available in this environment.
Try polyfilling it using "@formatjs/intl-displaynames"
`, on.MISSING_INTL_API));
  var s = w2(r, $6);
  try {
    return t(o, s).of(n);
  } catch (l) {
    i(new Bt("Error formatting display name.", o, l));
  }
}
var Z6 = [
  "type",
  "style"
], is = Date.now();
function z6(e) {
  return "".concat(is, "_").concat(e, "_").concat(is);
}
function U6(e, t, n, r) {
  r === void 0 && (r = {});
  var o = cl(e, t, n, r).reduce(function(i, a) {
    var s = a.value;
    return typeof s != "string" ? i.push(s) : typeof i[i.length - 1] == "string" ? i[i.length - 1] += s : i.push(s), i;
  }, []);
  return o.length === 1 ? o[0] : o.length === 0 ? "" : o;
}
function cl(e, t, n, r) {
  var o = e.locale, i = e.onError;
  r === void 0 && (r = {});
  var a = Intl.ListFormat;
  a || i(new An(`Intl.ListFormat is not available in this environment.
Try polyfilling it using "@formatjs/intl-listformat"
`, on.MISSING_INTL_API));
  var s = w2(r, Z6);
  try {
    var l = {}, c = Array.from(n).map(function(u, f) {
      if (typeof u == "object" && u !== null) {
        var h = z6(f);
        return l[h] = u, h;
      }
      return String(u);
    });
    return t(o, s).formatToParts(c).map(function(u) {
      return u.type === "literal" ? u : se(se({}, u), { value: l[u.value] || u.value });
    });
  } catch (u) {
    i(new Bt("Error formatting list.", o, u));
  }
  return n;
}
var G6 = ["type"];
function j6(e, t, n, r) {
  var o = e.locale, i = e.onError;
  r === void 0 && (r = {}), Intl.PluralRules || i(new An(`Intl.PluralRules is not available in this environment.
Try polyfilling it using "@formatjs/intl-pluralrules"
`, on.MISSING_INTL_API));
  var a = w2(r, G6);
  try {
    return t(o, a).select(n);
  } catch (s) {
    i(new Bt("Error formatting plural.", o, s));
  }
  return "other";
}
var K6 = ["numeric", "style"];
function q6(e, t, n) {
  var r = e.locale, o = e.formats, i = e.onError;
  n === void 0 && (n = {});
  var a = n.format, s = !!a && ti(o, "relative", a, i) || {}, l = w2(n, K6, s);
  return t(r, l);
}
function Y6(e, t, n, r, o) {
  o === void 0 && (o = {}), r || (r = "second");
  var i = Intl.RelativeTimeFormat;
  i || e.onError(new An(`Intl.RelativeTimeFormat is not available in this environment.
Try polyfilling it using "@formatjs/intl-relativetimeformat"
`, on.MISSING_INTL_API));
  try {
    return q6(e, t, o).format(n, r);
  } catch (a) {
    e.onError(new Bt("Error formatting relative time.", e.locale, a));
  }
  return String(n);
}
var X6 = [
  "style",
  "currency",
  "unit",
  "unitDisplay",
  "useGrouping",
  "minimumIntegerDigits",
  "minimumFractionDigits",
  "maximumFractionDigits",
  "minimumSignificantDigits",
  "maximumSignificantDigits",
  // ES2020 NumberFormat
  "compactDisplay",
  "currencyDisplay",
  "currencySign",
  "notation",
  "signDisplay",
  "unit",
  "unitDisplay",
  "numberingSystem",
  // ES2023 NumberFormat
  "trailingZeroDisplay",
  "roundingPriority",
  "roundingIncrement",
  "roundingMode"
];
function ll(e, t, n) {
  var r = e.locale, o = e.formats, i = e.onError;
  n === void 0 && (n = {});
  var a = n.format, s = a && ti(o, "number", a, i) || {}, l = w2(n, X6, s);
  return t(r, l);
}
function Q6(e, t, n, r) {
  r === void 0 && (r = {});
  try {
    return ll(e, t, r).format(n);
  } catch (o) {
    e.onError(new Bt("Error formatting number.", e.locale, o));
  }
  return String(n);
}
function J6(e, t, n, r) {
  r === void 0 && (r = {});
  try {
    return ll(e, t, r).formatToParts(n);
  } catch (o) {
    e.onError(new Bt("Error formatting number.", e.locale, o));
  }
  return [];
}
function e9(e) {
  var t = e ? e[Object.keys(e)[0]] : void 0;
  return typeof t == "string";
}
function t9(e) {
  e.onWarn && e.defaultRichTextElements && e9(e.messages || {}) && e.onWarn(`[@formatjs/intl] "defaultRichTextElements" was specified but "message" was not pre-compiled. 
Please consider using "@formatjs/cli" to pre-compile your messages for performance.
For more details see https://formatjs.github.io/docs/getting-started/message-distribution`);
}
function n9(e, t) {
  var n = A6(t), r = se(se({}, D6), e), o = r.locale, i = r.defaultLocale, a = r.onError;
  return o ? !Intl.NumberFormat.supportedLocalesOf(o).length && a ? a(new ts('Missing locale data for locale: "'.concat(o, '" in Intl.NumberFormat. Using default locale: "').concat(i, '" as fallback. See https://formatjs.github.io/docs/react-intl#runtime-requirements for more details'))) : !Intl.DateTimeFormat.supportedLocalesOf(o).length && a && a(new ts('Missing locale data for locale: "'.concat(o, '" in Intl.DateTimeFormat. Using default locale: "').concat(i, '" as fallback. See https://formatjs.github.io/docs/react-intl#runtime-requirements for more details'))) : (a && a(new I6('"locale" was not configured, using "'.concat(i, '" as fallback. See https://formatjs.github.io/docs/react-intl/api#intlshape for more details'))), r.locale = r.defaultLocale || "en"), t9(r), se(se({}, r), { formatters: n, formatNumber: Q6.bind(null, r, n.getNumberFormat), formatNumberToParts: J6.bind(null, r, n.getNumberFormat), formatRelativeTime: Y6.bind(null, r, n.getRelativeTimeFormat), formatDate: R6.bind(null, r, n.getDateTimeFormat), formatDateToParts: F6.bind(null, r, n.getDateTimeFormat), formatTime: O6.bind(null, r, n.getDateTimeFormat), formatDateTimeRange: B6.bind(null, r, n.getDateTimeFormat), formatTimeToParts: V6.bind(null, r, n.getDateTimeFormat), formatPlural: j6.bind(null, r, n.getPluralRules), formatMessage: os.bind(null, r, n), $t: os.bind(null, r, n), formatList: U6.bind(null, r, n.getListFormat), formatListToParts: cl.bind(null, r, n.getListFormat), formatDisplayName: W6.bind(null, r, n.getDisplayNames) });
}
const as = 6e4, ss = 525600, cs = 43200, ls = 1440, us = /* @__PURE__ */ Symbol.for("constructDateFrom");
function ni(e, t) {
  return typeof e == "function" ? e(t) : e && typeof e == "object" && us in e ? e[us](t) : e instanceof Date ? new e.constructor(t) : new Date(t);
}
function Wn(e, t) {
  return ni(t || e, e);
}
let r9 = {};
function ul() {
  return r9;
}
function ds(e, t) {
  const n = ul(), r = t?.weekStartsOn ?? t?.locale?.options?.weekStartsOn ?? n.weekStartsOn ?? n.locale?.options?.weekStartsOn ?? 0, o = Wn(e, t?.in), i = o.getDay(), a = (i < r ? 7 : 0) + i - r;
  return o.setDate(o.getDate() - a), o.setHours(0, 0, 0, 0), o;
}
function fs(e) {
  const t = Wn(e), n = new Date(
    Date.UTC(
      t.getFullYear(),
      t.getMonth(),
      t.getDate(),
      t.getHours(),
      t.getMinutes(),
      t.getSeconds(),
      t.getMilliseconds()
    )
  );
  return n.setUTCFullYear(t.getFullYear()), +e - +n;
}
function dl(e, ...t) {
  const n = ni.bind(
    null,
    e || t.find((r) => typeof r == "object")
  );
  return t.map(n);
}
function o9(e, t) {
  const n = +Wn(e) - +Wn(t);
  return n < 0 ? -1 : n > 0 ? 1 : n;
}
function i9(e) {
  return ni(e, Date.now());
}
function a9(e) {
  return (t) => {
    const r = (e ? Math[e] : Math.trunc)(t);
    return r === 0 ? 0 : r;
  };
}
const s9 = {
  lessThanXSeconds: {
    one: "less than a second",
    other: "less than {{count}} seconds"
  },
  xSeconds: {
    one: "1 second",
    other: "{{count}} seconds"
  },
  halfAMinute: "half a minute",
  lessThanXMinutes: {
    one: "less than a minute",
    other: "less than {{count}} minutes"
  },
  xMinutes: {
    one: "1 minute",
    other: "{{count}} minutes"
  },
  aboutXHours: {
    one: "about 1 hour",
    other: "about {{count}} hours"
  },
  xHours: {
    one: "1 hour",
    other: "{{count}} hours"
  },
  xDays: {
    one: "1 day",
    other: "{{count}} days"
  },
  aboutXWeeks: {
    one: "about 1 week",
    other: "about {{count}} weeks"
  },
  xWeeks: {
    one: "1 week",
    other: "{{count}} weeks"
  },
  aboutXMonths: {
    one: "about 1 month",
    other: "about {{count}} months"
  },
  xMonths: {
    one: "1 month",
    other: "{{count}} months"
  },
  aboutXYears: {
    one: "about 1 year",
    other: "about {{count}} years"
  },
  xYears: {
    one: "1 year",
    other: "{{count}} years"
  },
  overXYears: {
    one: "over 1 year",
    other: "over {{count}} years"
  },
  almostXYears: {
    one: "almost 1 year",
    other: "almost {{count}} years"
  }
}, c9 = (e, t, n) => {
  let r;
  const o = s9[e];
  return typeof o == "string" ? r = o : t === 1 ? r = o.one : r = o.other.replace("{{count}}", t.toString()), n?.addSuffix ? n.comparison && n.comparison > 0 ? "in " + r : r + " ago" : r;
};
function Ne(e) {
  return (t = {}) => {
    const n = t.width ? String(t.width) : e.defaultWidth;
    return e.formats[n] || e.formats[e.defaultWidth];
  };
}
const l9 = {
  full: "EEEE, MMMM do, y",
  long: "MMMM do, y",
  medium: "MMM d, y",
  short: "MM/dd/yyyy"
}, u9 = {
  full: "h:mm:ss a zzzz",
  long: "h:mm:ss a z",
  medium: "h:mm:ss a",
  short: "h:mm a"
}, d9 = {
  full: "{{date}} 'at' {{time}}",
  long: "{{date}} 'at' {{time}}",
  medium: "{{date}}, {{time}}",
  short: "{{date}}, {{time}}"
}, f9 = {
  date: Ne({
    formats: l9,
    defaultWidth: "full"
  }),
  time: Ne({
    formats: u9,
    defaultWidth: "full"
  }),
  dateTime: Ne({
    formats: d9,
    defaultWidth: "full"
  })
}, h9 = {
  lastWeek: "'last' eeee 'at' p",
  yesterday: "'yesterday at' p",
  today: "'today at' p",
  tomorrow: "'tomorrow at' p",
  nextWeek: "eeee 'at' p",
  other: "P"
}, p9 = (e, t, n, r) => h9[e];
function ue(e) {
  return (t, n) => {
    const r = n?.context ? String(n.context) : "standalone";
    let o;
    if (r === "formatting" && e.formattingValues) {
      const a = e.defaultFormattingWidth || e.defaultWidth, s = n?.width ? String(n.width) : a;
      o = e.formattingValues[s] || e.formattingValues[a];
    } else {
      const a = e.defaultWidth, s = n?.width ? String(n.width) : e.defaultWidth;
      o = e.values[s] || e.values[a];
    }
    const i = e.argumentCallback ? e.argumentCallback(t) : t;
    return o[i];
  };
}
const m9 = {
  narrow: ["B", "A"],
  abbreviated: ["BC", "AD"],
  wide: ["Before Christ", "Anno Domini"]
}, g9 = {
  narrow: ["1", "2", "3", "4"],
  abbreviated: ["Q1", "Q2", "Q3", "Q4"],
  wide: ["1st quarter", "2nd quarter", "3rd quarter", "4th quarter"]
}, v9 = {
  narrow: ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"],
  abbreviated: [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec"
  ],
  wide: [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December"
  ]
}, y9 = {
  narrow: ["S", "M", "T", "W", "T", "F", "S"],
  short: ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"],
  abbreviated: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
  wide: [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday"
  ]
}, C9 = {
  narrow: {
    am: "a",
    pm: "p",
    midnight: "mi",
    noon: "n",
    morning: "morning",
    afternoon: "afternoon",
    evening: "evening",
    night: "night"
  },
  abbreviated: {
    am: "AM",
    pm: "PM",
    midnight: "midnight",
    noon: "noon",
    morning: "morning",
    afternoon: "afternoon",
    evening: "evening",
    night: "night"
  },
  wide: {
    am: "a.m.",
    pm: "p.m.",
    midnight: "midnight",
    noon: "noon",
    morning: "morning",
    afternoon: "afternoon",
    evening: "evening",
    night: "night"
  }
}, w9 = {
  narrow: {
    am: "a",
    pm: "p",
    midnight: "mi",
    noon: "n",
    morning: "in the morning",
    afternoon: "in the afternoon",
    evening: "in the evening",
    night: "at night"
  },
  abbreviated: {
    am: "AM",
    pm: "PM",
    midnight: "midnight",
    noon: "noon",
    morning: "in the morning",
    afternoon: "in the afternoon",
    evening: "in the evening",
    night: "at night"
  },
  wide: {
    am: "a.m.",
    pm: "p.m.",
    midnight: "midnight",
    noon: "noon",
    morning: "in the morning",
    afternoon: "in the afternoon",
    evening: "in the evening",
    night: "at night"
  }
}, b9 = (e, t) => {
  const n = Number(e), r = n % 100;
  if (r > 20 || r < 10)
    switch (r % 10) {
      case 1:
        return n + "st";
      case 2:
        return n + "nd";
      case 3:
        return n + "rd";
    }
  return n + "th";
}, x9 = {
  ordinalNumber: b9,
  era: ue({
    values: m9,
    defaultWidth: "wide"
  }),
  quarter: ue({
    values: g9,
    defaultWidth: "wide",
    argumentCallback: (e) => e - 1
  }),
  month: ue({
    values: v9,
    defaultWidth: "wide"
  }),
  day: ue({
    values: y9,
    defaultWidth: "wide"
  }),
  dayPeriod: ue({
    values: C9,
    defaultWidth: "wide",
    formattingValues: w9,
    defaultFormattingWidth: "wide"
  })
};
function de(e) {
  return (t, n = {}) => {
    const r = n.width, o = r && e.matchPatterns[r] || e.matchPatterns[e.defaultMatchWidth], i = t.match(o);
    if (!i)
      return null;
    const a = i[0], s = r && e.parsePatterns[r] || e.parsePatterns[e.defaultParseWidth], l = Array.isArray(s) ? L9(s, (f) => f.test(a)) : (
      // [TODO] -- I challenge you to fix the type
      _9(s, (f) => f.test(a))
    );
    let c;
    c = e.valueCallback ? e.valueCallback(l) : l, c = n.valueCallback ? (
      // [TODO] -- I challenge you to fix the type
      n.valueCallback(c)
    ) : c;
    const u = t.slice(a.length);
    return { value: c, rest: u };
  };
}
function _9(e, t) {
  for (const n in e)
    if (Object.prototype.hasOwnProperty.call(e, n) && t(e[n]))
      return n;
}
function L9(e, t) {
  for (let n = 0; n < e.length; n++)
    if (t(e[n]))
      return n;
}
function ln(e) {
  return (t, n = {}) => {
    const r = t.match(e.matchPattern);
    if (!r) return null;
    const o = r[0], i = t.match(e.parsePattern);
    if (!i) return null;
    let a = e.valueCallback ? e.valueCallback(i[0]) : i[0];
    a = n.valueCallback ? n.valueCallback(a) : a;
    const s = t.slice(o.length);
    return { value: a, rest: s };
  };
}
const S9 = /^(\d+)(th|st|nd|rd)?/i, E9 = /\d+/i, M9 = {
  narrow: /^(b|a)/i,
  abbreviated: /^(b\.?\s?c\.?|b\.?\s?c\.?\s?e\.?|a\.?\s?d\.?|c\.?\s?e\.?)/i,
  wide: /^(before christ|before common era|anno domini|common era)/i
}, I9 = {
  any: [/^b/i, /^(a|c)/i]
}, P9 = {
  narrow: /^[1234]/i,
  abbreviated: /^q[1234]/i,
  wide: /^[1234](th|st|nd|rd)? quarter/i
}, k9 = {
  any: [/1/i, /2/i, /3/i, /4/i]
}, T9 = {
  narrow: /^[jfmasond]/i,
  abbreviated: /^(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/i,
  wide: /^(january|february|march|april|may|june|july|august|september|october|november|december)/i
}, H9 = {
  narrow: [
    /^j/i,
    /^f/i,
    /^m/i,
    /^a/i,
    /^m/i,
    /^j/i,
    /^j/i,
    /^a/i,
    /^s/i,
    /^o/i,
    /^n/i,
    /^d/i
  ],
  any: [
    /^ja/i,
    /^f/i,
    /^mar/i,
    /^ap/i,
    /^may/i,
    /^jun/i,
    /^jul/i,
    /^au/i,
    /^s/i,
    /^o/i,
    /^n/i,
    /^d/i
  ]
}, D9 = {
  narrow: /^[smtwf]/i,
  short: /^(su|mo|tu|we|th|fr|sa)/i,
  abbreviated: /^(sun|mon|tue|wed|thu|fri|sat)/i,
  wide: /^(sunday|monday|tuesday|wednesday|thursday|friday|saturday)/i
}, A9 = {
  narrow: [/^s/i, /^m/i, /^t/i, /^w/i, /^t/i, /^f/i, /^s/i],
  any: [/^su/i, /^m/i, /^tu/i, /^w/i, /^th/i, /^f/i, /^sa/i]
}, N9 = {
  narrow: /^(a|p|mi|n|(in the|at) (morning|afternoon|evening|night))/i,
  any: /^([ap]\.?\s?m\.?|midnight|noon|(in the|at) (morning|afternoon|evening|night))/i
}, R9 = {
  any: {
    am: /^a/i,
    pm: /^p/i,
    midnight: /^mi/i,
    noon: /^no/i,
    morning: /morning/i,
    afternoon: /afternoon/i,
    evening: /evening/i,
    night: /night/i
  }
}, O9 = {
  ordinalNumber: ln({
    matchPattern: S9,
    parsePattern: E9,
    valueCallback: (e) => parseInt(e, 10)
  }),
  era: de({
    matchPatterns: M9,
    defaultMatchWidth: "wide",
    parsePatterns: I9,
    defaultParseWidth: "any"
  }),
  quarter: de({
    matchPatterns: P9,
    defaultMatchWidth: "wide",
    parsePatterns: k9,
    defaultParseWidth: "any",
    valueCallback: (e) => e + 1
  }),
  month: de({
    matchPatterns: T9,
    defaultMatchWidth: "wide",
    parsePatterns: H9,
    defaultParseWidth: "any"
  }),
  day: de({
    matchPatterns: D9,
    defaultMatchWidth: "wide",
    parsePatterns: A9,
    defaultParseWidth: "any"
  }),
  dayPeriod: de({
    matchPatterns: N9,
    defaultMatchWidth: "any",
    parsePatterns: R9,
    defaultParseWidth: "any"
  })
}, ri = {
  code: "en-US",
  formatDistance: c9,
  formatLong: f9,
  formatRelative: p9,
  localize: x9,
  match: O9,
  options: {
    weekStartsOn: 0,
    firstWeekContainsDate: 1
  }
};
function Jr(e, t) {
  const n = e < 0 ? "-" : "", r = Math.abs(e).toString().padStart(t, "0");
  return n + r;
}
function B9(e, t, n) {
  const r = ul(), o = n?.locale ?? r.locale ?? ri, i = o9(e, t);
  if (isNaN(i))
    throw new RangeError("Invalid time value");
  const a = Object.assign({}, n, {
    addSuffix: n?.addSuffix,
    comparison: i
  }), [s, l] = dl(
    n?.in,
    ...i > 0 ? [t, e] : [e, t]
  ), c = a9(n?.roundingMethod ?? "round"), u = l.getTime() - s.getTime(), f = u / as, h = fs(l) - fs(s), p = (u - h) / as, v = n?.unit;
  let g;
  if (v ? g = v : f < 1 ? g = "second" : f < 60 ? g = "minute" : f < ls ? g = "hour" : p < cs ? g = "day" : p < ss ? g = "month" : g = "year", g === "second") {
    const m = c(u / 1e3);
    return o.formatDistance("xSeconds", m, a);
  } else if (g === "minute") {
    const m = c(f);
    return o.formatDistance("xMinutes", m, a);
  } else if (g === "hour") {
    const m = c(f / 60);
    return o.formatDistance("xHours", m, a);
  } else if (g === "day") {
    const m = c(p / ls);
    return o.formatDistance("xDays", m, a);
  } else if (g === "month") {
    const m = c(p / cs);
    return m === 12 && v !== "month" ? o.formatDistance("xYears", 1, a) : o.formatDistance("xMonths", m, a);
  } else {
    const m = c(p / ss);
    return o.formatDistance("xYears", m, a);
  }
}
function F9(e, t) {
  return B9(e, i9(e), t);
}
function V9(e, t) {
  const n = Wn(e, t?.in);
  if (isNaN(+n))
    throw new RangeError("Invalid time value");
  const r = t?.format ?? "extended";
  let o = "";
  const i = r === "extended" ? "-" : "";
  {
    const a = Jr(n.getDate(), 2), s = Jr(n.getMonth() + 1, 2);
    o = `${Jr(n.getFullYear(), 4)}${i}${s}${i}${a}`;
  }
  return o;
}
function z2(e, t, n) {
  const [r, o] = dl(
    n?.in,
    e,
    t
  );
  return +ds(r, n) == +ds(o, n);
}
const $9 = {
  lessThanXSeconds: {
    one: "bir saniyədən az",
    other: "{{count}} bir saniyədən az"
  },
  xSeconds: {
    one: "1 saniyə",
    other: "{{count}} saniyə"
  },
  halfAMinute: "yarım dəqiqə",
  lessThanXMinutes: {
    one: "bir dəqiqədən az",
    other: "{{count}} bir dəqiqədən az"
  },
  xMinutes: {
    one: "bir dəqiqə",
    other: "{{count}} dəqiqə"
  },
  aboutXHours: {
    one: "təxminən 1 saat",
    other: "təxminən {{count}} saat"
  },
  xHours: {
    one: "1 saat",
    other: "{{count}} saat"
  },
  xDays: {
    one: "1 gün",
    other: "{{count}} gün"
  },
  aboutXWeeks: {
    one: "təxminən 1 həftə",
    other: "təxminən {{count}} həftə"
  },
  xWeeks: {
    one: "1 həftə",
    other: "{{count}} həftə"
  },
  aboutXMonths: {
    one: "təxminən 1 ay",
    other: "təxminən {{count}} ay"
  },
  xMonths: {
    one: "1 ay",
    other: "{{count}} ay"
  },
  aboutXYears: {
    one: "təxminən 1 il",
    other: "təxminən {{count}} il"
  },
  xYears: {
    one: "1 il",
    other: "{{count}} il"
  },
  overXYears: {
    one: "1 ildən çox",
    other: "{{count}} ildən çox"
  },
  almostXYears: {
    one: "demək olar ki 1 il",
    other: "demək olar ki {{count}} il"
  }
}, W9 = (e, t, n) => {
  let r;
  const o = $9[e];
  return typeof o == "string" ? r = o : t === 1 ? r = o.one : r = o.other.replace("{{count}}", String(t)), n?.addSuffix ? n.comparison && n.comparison > 0 ? r + " sonra" : r + " əvvəl" : r;
}, Z9 = {
  full: "EEEE, do MMMM y 'il'",
  long: "do MMMM y 'il'",
  medium: "d MMM y 'il'",
  short: "dd.MM.yyyy"
}, z9 = {
  full: "H:mm:ss zzzz",
  long: "H:mm:ss z",
  medium: "H:mm:ss",
  short: "H:mm"
}, U9 = {
  full: "{{date}} {{time}} - 'də'",
  long: "{{date}} {{time}} - 'də'",
  medium: "{{date}}, {{time}}",
  short: "{{date}}, {{time}}"
}, G9 = {
  date: Ne({
    formats: Z9,
    defaultWidth: "full"
  }),
  time: Ne({
    formats: z9,
    defaultWidth: "full"
  }),
  dateTime: Ne({
    formats: U9,
    defaultWidth: "full"
  })
}, j9 = {
  lastWeek: "'sonuncu' eeee p -'də'",
  yesterday: "'dünən' p -'də'",
  today: "'bugün' p -'də'",
  tomorrow: "'sabah' p -'də'",
  nextWeek: "eeee p -'də'",
  other: "P"
}, K9 = (e, t, n, r) => j9[e], q9 = {
  narrow: ["e.ə", "b.e"],
  abbreviated: ["e.ə", "b.e"],
  wide: ["eramızdan əvvəl", "bizim era"]
}, Y9 = {
  narrow: ["1", "2", "3", "4"],
  abbreviated: ["K1", "K2", "K3", "K4"],
  wide: ["1ci kvartal", "2ci kvartal", "3cü kvartal", "4cü kvartal"]
}, X9 = {
  narrow: ["Y", "F", "M", "A", "M", "İ", "İ", "A", "S", "O", "N", "D"],
  abbreviated: [
    "Yan",
    "Fev",
    "Mar",
    "Apr",
    "May",
    "İyun",
    "İyul",
    "Avq",
    "Sen",
    "Okt",
    "Noy",
    "Dek"
  ],
  wide: [
    "Yanvar",
    "Fevral",
    "Mart",
    "Aprel",
    "May",
    "İyun",
    "İyul",
    "Avqust",
    "Sentyabr",
    "Oktyabr",
    "Noyabr",
    "Dekabr"
  ]
}, Q9 = {
  narrow: ["B.", "B.e", "Ç.a", "Ç.", "C.a", "C.", "Ş."],
  short: ["B.", "B.e", "Ç.a", "Ç.", "C.a", "C.", "Ş."],
  abbreviated: ["Baz", "Baz.e", "Çər.a", "Çər", "Cüm.a", "Cüm", "Şə"],
  wide: [
    "Bazar",
    "Bazar ertəsi",
    "Çərşənbə axşamı",
    "Çərşənbə",
    "Cümə axşamı",
    "Cümə",
    "Şənbə"
  ]
}, J9 = {
  narrow: {
    am: "am",
    pm: "pm",
    midnight: "gecəyarı",
    noon: "gün",
    morning: "səhər",
    afternoon: "gündüz",
    evening: "axşam",
    night: "gecə"
  },
  abbreviated: {
    am: "AM",
    pm: "PM",
    midnight: "gecəyarı",
    noon: "gün",
    morning: "səhər",
    afternoon: "gündüz",
    evening: "axşam",
    night: "gecə"
  },
  wide: {
    am: "a.m.",
    pm: "p.m.",
    midnight: "gecəyarı",
    noon: "gün",
    morning: "səhər",
    afternoon: "gündüz",
    evening: "axşam",
    night: "gecə"
  }
}, ef = {
  narrow: {
    am: "a",
    pm: "p",
    midnight: "gecəyarı",
    noon: "gün",
    morning: "səhər",
    afternoon: "gündüz",
    evening: "axşam",
    night: "gecə"
  },
  abbreviated: {
    am: "AM",
    pm: "PM",
    midnight: "gecəyarı",
    noon: "gün",
    morning: "səhər",
    afternoon: "gündüz",
    evening: "axşam",
    night: "gecə"
  },
  wide: {
    am: "a.m.",
    pm: "p.m.",
    midnight: "gecəyarı",
    noon: "gün",
    morning: "səhər",
    afternoon: "gündüz",
    evening: "axşam",
    night: "gecə"
  }
}, T2 = {
  1: "-inci",
  5: "-inci",
  8: "-inci",
  70: "-inci",
  80: "-inci",
  2: "-nci",
  7: "-nci",
  20: "-nci",
  50: "-nci",
  3: "-üncü",
  4: "-üncü",
  100: "-üncü",
  6: "-ncı",
  9: "-uncu",
  10: "-uncu",
  30: "-uncu",
  60: "-ıncı",
  90: "-ıncı"
}, tf = (e) => {
  if (e === 0)
    return e + "-ıncı";
  const t = e % 10, n = e % 100 - t, r = e >= 100 ? 100 : null;
  return T2[t] ? T2[t] : T2[n] ? T2[n] : r !== null ? T2[r] : "";
}, nf = (e, t) => {
  const n = Number(e), r = tf(n);
  return n + r;
}, rf = {
  ordinalNumber: nf,
  era: ue({
    values: q9,
    defaultWidth: "wide"
  }),
  quarter: ue({
    values: Y9,
    defaultWidth: "wide",
    argumentCallback: (e) => e - 1
  }),
  month: ue({
    values: X9,
    defaultWidth: "wide"
  }),
  day: ue({
    values: Q9,
    defaultWidth: "wide"
  }),
  dayPeriod: ue({
    values: J9,
    defaultWidth: "wide",
    formattingValues: ef,
    defaultFormattingWidth: "wide"
  })
}, of = /^(\d+)(-?(ci|inci|nci|uncu|üncü|ncı))?/i, af = /\d+/i, sf = {
  narrow: /^(b|a)$/i,
  abbreviated: /^(b\.?\s?c\.?|b\.?\s?c\.?\s?e\.?|a\.?\s?d\.?|c\.?\s?e\.?)$/i,
  wide: /^(bizim eradan əvvəl|bizim era)$/i
}, cf = {
  any: [/^b$/i, /^(a|c)$/i]
}, lf = {
  narrow: /^[1234]$/i,
  abbreviated: /^K[1234]$/i,
  wide: /^[1234](ci)? kvartal$/i
}, uf = {
  any: [/1/i, /2/i, /3/i, /4/i]
}, df = {
  narrow: /^[(?-i)yfmaisond]$/i,
  abbreviated: /^(Yan|Fev|Mar|Apr|May|İyun|İyul|Avq|Sen|Okt|Noy|Dek)$/i,
  wide: /^(Yanvar|Fevral|Mart|Aprel|May|İyun|İyul|Avgust|Sentyabr|Oktyabr|Noyabr|Dekabr)$/i
}, ff = {
  narrow: [
    /^[(?-i)y]$/i,
    /^[(?-i)f]$/i,
    /^[(?-i)m]$/i,
    /^[(?-i)a]$/i,
    /^[(?-i)m]$/i,
    /^[(?-i)i]$/i,
    /^[(?-i)i]$/i,
    /^[(?-i)a]$/i,
    /^[(?-i)s]$/i,
    /^[(?-i)o]$/i,
    /^[(?-i)n]$/i,
    /^[(?-i)d]$/i
  ],
  abbreviated: [
    /^Yan$/i,
    /^Fev$/i,
    /^Mar$/i,
    /^Apr$/i,
    /^May$/i,
    /^İyun$/i,
    /^İyul$/i,
    /^Avg$/i,
    /^Sen$/i,
    /^Okt$/i,
    /^Noy$/i,
    /^Dek$/i
  ],
  wide: [
    /^Yanvar$/i,
    /^Fevral$/i,
    /^Mart$/i,
    /^Aprel$/i,
    /^May$/i,
    /^İyun$/i,
    /^İyul$/i,
    /^Avgust$/i,
    /^Sentyabr$/i,
    /^Oktyabr$/i,
    /^Noyabr$/i,
    /^Dekabr$/i
  ]
}, hf = {
  narrow: /^(B\.|B\.e|Ç\.a|Ç\.|C\.a|C\.|Ş\.)$/i,
  short: /^(B\.|B\.e|Ç\.a|Ç\.|C\.a|C\.|Ş\.)$/i,
  abbreviated: /^(Baz\.e|Çər|Çər\.a|Cüm|Cüm\.a|Şə)$/i,
  wide: /^(Bazar|Bazar ertəsi|Çərşənbə axşamı|Çərşənbə|Cümə axşamı|Cümə|Şənbə)$/i
}, pf = {
  narrow: [
    /^B\.$/i,
    /^B\.e$/i,
    /^Ç\.a$/i,
    /^Ç\.$/i,
    /^C\.a$/i,
    /^C\.$/i,
    /^Ş\.$/i
  ],
  abbreviated: [
    /^Baz$/i,
    /^Baz\.e$/i,
    /^Çər\.a$/i,
    /^Çər$/i,
    /^Cüm\.a$/i,
    /^Cüm$/i,
    /^Şə$/i
  ],
  wide: [
    /^Bazar$/i,
    /^Bazar ertəsi$/i,
    /^Çərşənbə axşamı$/i,
    /^Çərşənbə$/i,
    /^Cümə axşamı$/i,
    /^Cümə$/i,
    /^Şənbə$/i
  ],
  any: [
    /^B\.$/i,
    /^B\.e$/i,
    /^Ç\.a$/i,
    /^Ç\.$/i,
    /^C\.a$/i,
    /^C\.$/i,
    /^Ş\.$/i
  ]
}, mf = {
  narrow: /^(a|p|gecəyarı|gün|səhər|gündüz|axşam|gecə)$/i,
  any: /^(am|pm|a\.m\.|p\.m\.|AM|PM|gecəyarı|gün|səhər|gündüz|axşam|gecə)$/i
}, gf = {
  any: {
    am: /^a$/i,
    pm: /^p$/i,
    midnight: /^gecəyarı$/i,
    noon: /^gün$/i,
    morning: /səhər$/i,
    afternoon: /gündüz$/i,
    evening: /axşam$/i,
    night: /gecə$/i
  }
}, vf = {
  ordinalNumber: ln({
    matchPattern: of,
    parsePattern: af,
    valueCallback: (e) => parseInt(e, 10)
  }),
  era: de({
    matchPatterns: sf,
    defaultMatchWidth: "wide",
    parsePatterns: cf,
    defaultParseWidth: "any"
  }),
  quarter: de({
    matchPatterns: lf,
    defaultMatchWidth: "wide",
    parsePatterns: uf,
    defaultParseWidth: "any",
    valueCallback: (e) => e + 1
  }),
  month: de({
    matchPatterns: df,
    defaultMatchWidth: "wide",
    parsePatterns: ff,
    defaultParseWidth: "narrow"
  }),
  day: de({
    matchPatterns: hf,
    defaultMatchWidth: "wide",
    parsePatterns: pf,
    defaultParseWidth: "any"
  }),
  dayPeriod: de({
    matchPatterns: mf,
    defaultMatchWidth: "any",
    parsePatterns: gf,
    defaultParseWidth: "any"
  })
}, yf = {
  code: "az",
  formatDistance: W9,
  formatLong: G9,
  formatRelative: K9,
  localize: rf,
  match: vf,
  options: {
    weekStartsOn: 1,
    firstWeekContainsDate: 1
  }
}, Cf = {
  lessThanXSeconds: {
    one: "menos de un segundo",
    other: "menos de {{count}} segundos"
  },
  xSeconds: {
    one: "1 segundo",
    other: "{{count}} segundos"
  },
  halfAMinute: "medio minuto",
  lessThanXMinutes: {
    one: "menos de un minuto",
    other: "menos de {{count}} minutos"
  },
  xMinutes: {
    one: "1 minuto",
    other: "{{count}} minutos"
  },
  aboutXHours: {
    one: "alrededor de 1 hora",
    other: "alrededor de {{count}} horas"
  },
  xHours: {
    one: "1 hora",
    other: "{{count}} horas"
  },
  xDays: {
    one: "1 día",
    other: "{{count}} días"
  },
  aboutXWeeks: {
    one: "alrededor de 1 semana",
    other: "alrededor de {{count}} semanas"
  },
  xWeeks: {
    one: "1 semana",
    other: "{{count}} semanas"
  },
  aboutXMonths: {
    one: "alrededor de 1 mes",
    other: "alrededor de {{count}} meses"
  },
  xMonths: {
    one: "1 mes",
    other: "{{count}} meses"
  },
  aboutXYears: {
    one: "alrededor de 1 año",
    other: "alrededor de {{count}} años"
  },
  xYears: {
    one: "1 año",
    other: "{{count}} años"
  },
  overXYears: {
    one: "más de 1 año",
    other: "más de {{count}} años"
  },
  almostXYears: {
    one: "casi 1 año",
    other: "casi {{count}} años"
  }
}, wf = (e, t, n) => {
  let r;
  const o = Cf[e];
  return typeof o == "string" ? r = o : t === 1 ? r = o.one : r = o.other.replace("{{count}}", t.toString()), n?.addSuffix ? n.comparison && n.comparison > 0 ? "en " + r : "hace " + r : r;
}, bf = {
  full: "EEEE, d 'de' MMMM 'de' y",
  long: "d 'de' MMMM 'de' y",
  medium: "d MMM y",
  short: "dd/MM/y"
}, xf = {
  full: "HH:mm:ss zzzz",
  long: "HH:mm:ss z",
  medium: "HH:mm:ss",
  short: "HH:mm"
}, _f = {
  full: "{{date}} 'a las' {{time}}",
  long: "{{date}} 'a las' {{time}}",
  medium: "{{date}}, {{time}}",
  short: "{{date}}, {{time}}"
}, Lf = {
  date: Ne({
    formats: bf,
    defaultWidth: "full"
  }),
  time: Ne({
    formats: xf,
    defaultWidth: "full"
  }),
  dateTime: Ne({
    formats: _f,
    defaultWidth: "full"
  })
}, Sf = {
  lastWeek: "'el' eeee 'pasado a la' p",
  yesterday: "'ayer a la' p",
  today: "'hoy a la' p",
  tomorrow: "'mañana a la' p",
  nextWeek: "eeee 'a la' p",
  other: "P"
}, Ef = {
  lastWeek: "'el' eeee 'pasado a las' p",
  yesterday: "'ayer a las' p",
  today: "'hoy a las' p",
  tomorrow: "'mañana a las' p",
  nextWeek: "eeee 'a las' p",
  other: "P"
}, Mf = (e, t, n, r) => t.getHours() !== 1 ? Ef[e] : Sf[e], If = {
  narrow: ["AC", "DC"],
  abbreviated: ["AC", "DC"],
  wide: ["antes de cristo", "después de cristo"]
}, Pf = {
  narrow: ["1", "2", "3", "4"],
  abbreviated: ["T1", "T2", "T3", "T4"],
  wide: ["1º trimestre", "2º trimestre", "3º trimestre", "4º trimestre"]
}, kf = {
  narrow: ["e", "f", "m", "a", "m", "j", "j", "a", "s", "o", "n", "d"],
  abbreviated: [
    "ene",
    "feb",
    "mar",
    "abr",
    "may",
    "jun",
    "jul",
    "ago",
    "sep",
    "oct",
    "nov",
    "dic"
  ],
  wide: [
    "enero",
    "febrero",
    "marzo",
    "abril",
    "mayo",
    "junio",
    "julio",
    "agosto",
    "septiembre",
    "octubre",
    "noviembre",
    "diciembre"
  ]
}, Tf = {
  narrow: ["d", "l", "m", "m", "j", "v", "s"],
  short: ["do", "lu", "ma", "mi", "ju", "vi", "sá"],
  abbreviated: ["dom", "lun", "mar", "mié", "jue", "vie", "sáb"],
  wide: [
    "domingo",
    "lunes",
    "martes",
    "miércoles",
    "jueves",
    "viernes",
    "sábado"
  ]
}, Hf = {
  narrow: {
    am: "a",
    pm: "p",
    midnight: "mn",
    noon: "md",
    morning: "mañana",
    afternoon: "tarde",
    evening: "tarde",
    night: "noche"
  },
  abbreviated: {
    am: "AM",
    pm: "PM",
    midnight: "medianoche",
    noon: "mediodia",
    morning: "mañana",
    afternoon: "tarde",
    evening: "tarde",
    night: "noche"
  },
  wide: {
    am: "a.m.",
    pm: "p.m.",
    midnight: "medianoche",
    noon: "mediodia",
    morning: "mañana",
    afternoon: "tarde",
    evening: "tarde",
    night: "noche"
  }
}, Df = {
  narrow: {
    am: "a",
    pm: "p",
    midnight: "mn",
    noon: "md",
    morning: "de la mañana",
    afternoon: "de la tarde",
    evening: "de la tarde",
    night: "de la noche"
  },
  abbreviated: {
    am: "AM",
    pm: "PM",
    midnight: "medianoche",
    noon: "mediodia",
    morning: "de la mañana",
    afternoon: "de la tarde",
    evening: "de la tarde",
    night: "de la noche"
  },
  wide: {
    am: "a.m.",
    pm: "p.m.",
    midnight: "medianoche",
    noon: "mediodia",
    morning: "de la mañana",
    afternoon: "de la tarde",
    evening: "de la tarde",
    night: "de la noche"
  }
}, Af = (e, t) => Number(e) + "º", Nf = {
  ordinalNumber: Af,
  era: ue({
    values: If,
    defaultWidth: "wide"
  }),
  quarter: ue({
    values: Pf,
    defaultWidth: "wide",
    argumentCallback: (e) => Number(e) - 1
  }),
  month: ue({
    values: kf,
    defaultWidth: "wide"
  }),
  day: ue({
    values: Tf,
    defaultWidth: "wide"
  }),
  dayPeriod: ue({
    values: Hf,
    defaultWidth: "wide",
    formattingValues: Df,
    defaultFormattingWidth: "wide"
  })
}, Rf = /^(\d+)(º)?/i, Of = /\d+/i, Bf = {
  narrow: /^(ac|dc|a|d)/i,
  abbreviated: /^(a\.?\s?c\.?|a\.?\s?e\.?\s?c\.?|d\.?\s?c\.?|e\.?\s?c\.?)/i,
  wide: /^(antes de cristo|antes de la era com[uú]n|despu[eé]s de cristo|era com[uú]n)/i
}, Ff = {
  any: [/^ac/i, /^dc/i],
  wide: [
    /^(antes de cristo|antes de la era com[uú]n)/i,
    /^(despu[eé]s de cristo|era com[uú]n)/i
  ]
}, Vf = {
  narrow: /^[1234]/i,
  abbreviated: /^T[1234]/i,
  wide: /^[1234](º)? trimestre/i
}, $f = {
  any: [/1/i, /2/i, /3/i, /4/i]
}, Wf = {
  narrow: /^[efmajsond]/i,
  abbreviated: /^(ene|feb|mar|abr|may|jun|jul|ago|sep|oct|nov|dic)/i,
  wide: /^(enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre)/i
}, Zf = {
  narrow: [
    /^e/i,
    /^f/i,
    /^m/i,
    /^a/i,
    /^m/i,
    /^j/i,
    /^j/i,
    /^a/i,
    /^s/i,
    /^o/i,
    /^n/i,
    /^d/i
  ],
  any: [
    /^en/i,
    /^feb/i,
    /^mar/i,
    /^abr/i,
    /^may/i,
    /^jun/i,
    /^jul/i,
    /^ago/i,
    /^sep/i,
    /^oct/i,
    /^nov/i,
    /^dic/i
  ]
}, zf = {
  narrow: /^[dlmjvs]/i,
  short: /^(do|lu|ma|mi|ju|vi|s[áa])/i,
  abbreviated: /^(dom|lun|mar|mi[ée]|jue|vie|s[áa]b)/i,
  wide: /^(domingo|lunes|martes|mi[ée]rcoles|jueves|viernes|s[áa]bado)/i
}, Uf = {
  narrow: [/^d/i, /^l/i, /^m/i, /^m/i, /^j/i, /^v/i, /^s/i],
  any: [/^do/i, /^lu/i, /^ma/i, /^mi/i, /^ju/i, /^vi/i, /^sa/i]
}, Gf = {
  narrow: /^(a|p|mn|md|(de la|a las) (mañana|tarde|noche))/i,
  any: /^([ap]\.?\s?m\.?|medianoche|mediodia|(de la|a las) (mañana|tarde|noche))/i
}, jf = {
  any: {
    am: /^a/i,
    pm: /^p/i,
    midnight: /^mn/i,
    noon: /^md/i,
    morning: /mañana/i,
    afternoon: /tarde/i,
    evening: /tarde/i,
    night: /noche/i
  }
}, Kf = {
  ordinalNumber: ln({
    matchPattern: Rf,
    parsePattern: Of,
    valueCallback: function(e) {
      return parseInt(e, 10);
    }
  }),
  era: de({
    matchPatterns: Bf,
    defaultMatchWidth: "wide",
    parsePatterns: Ff,
    defaultParseWidth: "any"
  }),
  quarter: de({
    matchPatterns: Vf,
    defaultMatchWidth: "wide",
    parsePatterns: $f,
    defaultParseWidth: "any",
    valueCallback: (e) => e + 1
  }),
  month: de({
    matchPatterns: Wf,
    defaultMatchWidth: "wide",
    parsePatterns: Zf,
    defaultParseWidth: "any"
  }),
  day: de({
    matchPatterns: zf,
    defaultMatchWidth: "wide",
    parsePatterns: Uf,
    defaultParseWidth: "any"
  }),
  dayPeriod: de({
    matchPatterns: Gf,
    defaultMatchWidth: "any",
    parsePatterns: jf,
    defaultParseWidth: "any"
  })
}, qf = {
  code: "es",
  formatDistance: wf,
  formatLong: Lf,
  formatRelative: Mf,
  localize: Nf,
  match: Kf,
  options: {
    weekStartsOn: 1,
    firstWeekContainsDate: 1
  }
}, Yf = {
  lessThanXSeconds: {
    one: "moins d’une seconde",
    other: "moins de {{count}} secondes"
  },
  xSeconds: {
    one: "1 seconde",
    other: "{{count}} secondes"
  },
  halfAMinute: "30 secondes",
  lessThanXMinutes: {
    one: "moins d’une minute",
    other: "moins de {{count}} minutes"
  },
  xMinutes: {
    one: "1 minute",
    other: "{{count}} minutes"
  },
  aboutXHours: {
    one: "environ 1 heure",
    other: "environ {{count}} heures"
  },
  xHours: {
    one: "1 heure",
    other: "{{count}} heures"
  },
  xDays: {
    one: "1 jour",
    other: "{{count}} jours"
  },
  aboutXWeeks: {
    one: "environ 1 semaine",
    other: "environ {{count}} semaines"
  },
  xWeeks: {
    one: "1 semaine",
    other: "{{count}} semaines"
  },
  aboutXMonths: {
    one: "environ 1 mois",
    other: "environ {{count}} mois"
  },
  xMonths: {
    one: "1 mois",
    other: "{{count}} mois"
  },
  aboutXYears: {
    one: "environ 1 an",
    other: "environ {{count}} ans"
  },
  xYears: {
    one: "1 an",
    other: "{{count}} ans"
  },
  overXYears: {
    one: "plus d’un an",
    other: "plus de {{count}} ans"
  },
  almostXYears: {
    one: "presqu’un an",
    other: "presque {{count}} ans"
  }
}, Xf = (e, t, n) => {
  let r;
  const o = Yf[e];
  return typeof o == "string" ? r = o : t === 1 ? r = o.one : r = o.other.replace("{{count}}", String(t)), n?.addSuffix ? n.comparison && n.comparison > 0 ? "dans " + r : "il y a " + r : r;
}, Qf = {
  full: "EEEE d MMMM y",
  long: "d MMMM y",
  medium: "d MMM y",
  short: "dd/MM/y"
}, Jf = {
  full: "HH:mm:ss zzzz",
  long: "HH:mm:ss z",
  medium: "HH:mm:ss",
  short: "HH:mm"
}, e8 = {
  full: "{{date}} 'à' {{time}}",
  long: "{{date}} 'à' {{time}}",
  medium: "{{date}}, {{time}}",
  short: "{{date}}, {{time}}"
}, t8 = {
  date: Ne({
    formats: Qf,
    defaultWidth: "full"
  }),
  time: Ne({
    formats: Jf,
    defaultWidth: "full"
  }),
  dateTime: Ne({
    formats: e8,
    defaultWidth: "full"
  })
}, n8 = {
  lastWeek: "eeee 'dernier à' p",
  yesterday: "'hier à' p",
  today: "'aujourd’hui à' p",
  tomorrow: "'demain à' p'",
  nextWeek: "eeee 'prochain à' p",
  other: "P"
}, r8 = (e, t, n, r) => n8[e], o8 = {
  narrow: ["av. J.-C", "ap. J.-C"],
  abbreviated: ["av. J.-C", "ap. J.-C"],
  wide: ["avant Jésus-Christ", "après Jésus-Christ"]
}, i8 = {
  narrow: ["T1", "T2", "T3", "T4"],
  abbreviated: ["1er trim.", "2ème trim.", "3ème trim.", "4ème trim."],
  wide: ["1er trimestre", "2ème trimestre", "3ème trimestre", "4ème trimestre"]
}, a8 = {
  narrow: ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"],
  abbreviated: [
    "janv.",
    "févr.",
    "mars",
    "avr.",
    "mai",
    "juin",
    "juil.",
    "août",
    "sept.",
    "oct.",
    "nov.",
    "déc."
  ],
  wide: [
    "janvier",
    "février",
    "mars",
    "avril",
    "mai",
    "juin",
    "juillet",
    "août",
    "septembre",
    "octobre",
    "novembre",
    "décembre"
  ]
}, s8 = {
  narrow: ["D", "L", "M", "M", "J", "V", "S"],
  short: ["di", "lu", "ma", "me", "je", "ve", "sa"],
  abbreviated: ["dim.", "lun.", "mar.", "mer.", "jeu.", "ven.", "sam."],
  wide: [
    "dimanche",
    "lundi",
    "mardi",
    "mercredi",
    "jeudi",
    "vendredi",
    "samedi"
  ]
}, c8 = {
  narrow: {
    am: "AM",
    pm: "PM",
    midnight: "minuit",
    noon: "midi",
    morning: "mat.",
    afternoon: "ap.m.",
    evening: "soir",
    night: "mat."
  },
  abbreviated: {
    am: "AM",
    pm: "PM",
    midnight: "minuit",
    noon: "midi",
    morning: "matin",
    afternoon: "après-midi",
    evening: "soir",
    night: "matin"
  },
  wide: {
    am: "AM",
    pm: "PM",
    midnight: "minuit",
    noon: "midi",
    morning: "du matin",
    afternoon: "de l’après-midi",
    evening: "du soir",
    night: "du matin"
  }
}, l8 = (e, t) => {
  const n = Number(e), r = t?.unit;
  if (n === 0) return "0";
  const o = ["year", "week", "hour", "minute", "second"];
  let i;
  return n === 1 ? i = r && o.includes(r) ? "ère" : "er" : i = "ème", n + i;
}, u8 = ["MMM", "MMMM"], d8 = {
  preprocessor: (e, t) => e.getDate() === 1 || !t.some(
    (r) => r.isToken && u8.includes(r.value)
  ) ? t : t.map(
    (r) => r.isToken && r.value === "do" ? { isToken: !0, value: "d" } : r
  ),
  ordinalNumber: l8,
  era: ue({
    values: o8,
    defaultWidth: "wide"
  }),
  quarter: ue({
    values: i8,
    defaultWidth: "wide",
    argumentCallback: (e) => e - 1
  }),
  month: ue({
    values: a8,
    defaultWidth: "wide"
  }),
  day: ue({
    values: s8,
    defaultWidth: "wide"
  }),
  dayPeriod: ue({
    values: c8,
    defaultWidth: "wide"
  })
}, f8 = /^(\d+)(ième|ère|ème|er|e)?/i, h8 = /\d+/i, p8 = {
  narrow: /^(av\.J\.C|ap\.J\.C|ap\.J\.-C)/i,
  abbreviated: /^(av\.J\.-C|av\.J-C|apr\.J\.-C|apr\.J-C|ap\.J-C)/i,
  wide: /^(avant Jésus-Christ|après Jésus-Christ)/i
}, m8 = {
  any: [/^av/i, /^ap/i]
}, g8 = {
  narrow: /^T?[1234]/i,
  abbreviated: /^[1234](er|ème|e)? trim\.?/i,
  wide: /^[1234](er|ème|e)? trimestre/i
}, v8 = {
  any: [/1/i, /2/i, /3/i, /4/i]
}, y8 = {
  narrow: /^[jfmasond]/i,
  abbreviated: /^(janv|févr|mars|avr|mai|juin|juill|juil|août|sept|oct|nov|déc)\.?/i,
  wide: /^(janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre)/i
}, C8 = {
  narrow: [
    /^j/i,
    /^f/i,
    /^m/i,
    /^a/i,
    /^m/i,
    /^j/i,
    /^j/i,
    /^a/i,
    /^s/i,
    /^o/i,
    /^n/i,
    /^d/i
  ],
  any: [
    /^ja/i,
    /^f/i,
    /^mar/i,
    /^av/i,
    /^ma/i,
    /^juin/i,
    /^juil/i,
    /^ao/i,
    /^s/i,
    /^o/i,
    /^n/i,
    /^d/i
  ]
}, w8 = {
  narrow: /^[lmjvsd]/i,
  short: /^(di|lu|ma|me|je|ve|sa)/i,
  abbreviated: /^(dim|lun|mar|mer|jeu|ven|sam)\.?/i,
  wide: /^(dimanche|lundi|mardi|mercredi|jeudi|vendredi|samedi)/i
}, b8 = {
  narrow: [/^d/i, /^l/i, /^m/i, /^m/i, /^j/i, /^v/i, /^s/i],
  any: [/^di/i, /^lu/i, /^ma/i, /^me/i, /^je/i, /^ve/i, /^sa/i]
}, x8 = {
  narrow: /^(a|p|minuit|midi|mat\.?|ap\.?m\.?|soir|nuit)/i,
  any: /^([ap]\.?\s?m\.?|du matin|de l'après[-\s]midi|du soir|de la nuit)/i
}, _8 = {
  any: {
    am: /^a/i,
    pm: /^p/i,
    midnight: /^min/i,
    noon: /^mid/i,
    morning: /mat/i,
    afternoon: /ap/i,
    evening: /soir/i,
    night: /nuit/i
  }
}, L8 = {
  ordinalNumber: ln({
    matchPattern: f8,
    parsePattern: h8,
    valueCallback: (e) => parseInt(e)
  }),
  era: de({
    matchPatterns: p8,
    defaultMatchWidth: "wide",
    parsePatterns: m8,
    defaultParseWidth: "any"
  }),
  quarter: de({
    matchPatterns: g8,
    defaultMatchWidth: "wide",
    parsePatterns: v8,
    defaultParseWidth: "any",
    valueCallback: (e) => e + 1
  }),
  month: de({
    matchPatterns: y8,
    defaultMatchWidth: "wide",
    parsePatterns: C8,
    defaultParseWidth: "any"
  }),
  day: de({
    matchPatterns: w8,
    defaultMatchWidth: "wide",
    parsePatterns: b8,
    defaultParseWidth: "any"
  }),
  dayPeriod: de({
    matchPatterns: x8,
    defaultMatchWidth: "any",
    parsePatterns: _8,
    defaultParseWidth: "any"
  })
}, S8 = {
  code: "fr",
  formatDistance: Xf,
  formatLong: t8,
  formatRelative: r8,
  localize: d8,
  match: L8,
  options: {
    weekStartsOn: 1,
    firstWeekContainsDate: 4
  }
}, E8 = {
  lessThanXSeconds: {
    one: "minder dan een seconde",
    other: "minder dan {{count}} seconden"
  },
  xSeconds: {
    one: "1 seconde",
    other: "{{count}} seconden"
  },
  halfAMinute: "een halve minuut",
  lessThanXMinutes: {
    one: "minder dan een minuut",
    other: "minder dan {{count}} minuten"
  },
  xMinutes: {
    one: "een minuut",
    other: "{{count}} minuten"
  },
  aboutXHours: {
    one: "ongeveer 1 uur",
    other: "ongeveer {{count}} uur"
  },
  xHours: {
    one: "1 uur",
    other: "{{count}} uur"
  },
  xDays: {
    one: "1 dag",
    other: "{{count}} dagen"
  },
  aboutXWeeks: {
    one: "ongeveer 1 week",
    other: "ongeveer {{count}} weken"
  },
  xWeeks: {
    one: "1 week",
    other: "{{count}} weken"
  },
  aboutXMonths: {
    one: "ongeveer 1 maand",
    other: "ongeveer {{count}} maanden"
  },
  xMonths: {
    one: "1 maand",
    other: "{{count}} maanden"
  },
  aboutXYears: {
    one: "ongeveer 1 jaar",
    other: "ongeveer {{count}} jaar"
  },
  xYears: {
    one: "1 jaar",
    other: "{{count}} jaar"
  },
  overXYears: {
    one: "meer dan 1 jaar",
    other: "meer dan {{count}} jaar"
  },
  almostXYears: {
    one: "bijna 1 jaar",
    other: "bijna {{count}} jaar"
  }
}, M8 = (e, t, n) => {
  let r;
  const o = E8[e];
  return typeof o == "string" ? r = o : t === 1 ? r = o.one : r = o.other.replace("{{count}}", String(t)), n?.addSuffix ? n.comparison && n.comparison > 0 ? "over " + r : r + " geleden" : r;
}, I8 = {
  full: "EEEE d MMMM y",
  long: "d MMMM y",
  medium: "d MMM y",
  short: "dd-MM-y"
}, P8 = {
  full: "HH:mm:ss zzzz",
  long: "HH:mm:ss z",
  medium: "HH:mm:ss",
  short: "HH:mm"
}, k8 = {
  full: "{{date}} 'om' {{time}}",
  long: "{{date}} 'om' {{time}}",
  medium: "{{date}}, {{time}}",
  short: "{{date}}, {{time}}"
}, T8 = {
  date: Ne({
    formats: I8,
    defaultWidth: "full"
  }),
  time: Ne({
    formats: P8,
    defaultWidth: "full"
  }),
  dateTime: Ne({
    formats: k8,
    defaultWidth: "full"
  })
}, H8 = {
  lastWeek: "'afgelopen' eeee 'om' p",
  yesterday: "'gisteren om' p",
  today: "'vandaag om' p",
  tomorrow: "'morgen om' p",
  nextWeek: "eeee 'om' p",
  other: "P"
}, D8 = (e, t, n, r) => H8[e], A8 = {
  narrow: ["v.C.", "n.C."],
  abbreviated: ["v.Chr.", "n.Chr."],
  wide: ["voor Christus", "na Christus"]
}, N8 = {
  narrow: ["1", "2", "3", "4"],
  abbreviated: ["K1", "K2", "K3", "K4"],
  wide: ["1e kwartaal", "2e kwartaal", "3e kwartaal", "4e kwartaal"]
}, R8 = {
  narrow: ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"],
  abbreviated: [
    "jan.",
    "feb.",
    "mrt.",
    "apr.",
    "mei",
    "jun.",
    "jul.",
    "aug.",
    "sep.",
    "okt.",
    "nov.",
    "dec."
  ],
  wide: [
    "januari",
    "februari",
    "maart",
    "april",
    "mei",
    "juni",
    "juli",
    "augustus",
    "september",
    "oktober",
    "november",
    "december"
  ]
}, O8 = {
  narrow: ["Z", "M", "D", "W", "D", "V", "Z"],
  short: ["zo", "ma", "di", "wo", "do", "vr", "za"],
  abbreviated: ["zon", "maa", "din", "woe", "don", "vri", "zat"],
  wide: [
    "zondag",
    "maandag",
    "dinsdag",
    "woensdag",
    "donderdag",
    "vrijdag",
    "zaterdag"
  ]
}, B8 = {
  narrow: {
    am: "AM",
    pm: "PM",
    midnight: "middernacht",
    noon: "het middaguur",
    morning: "'s ochtends",
    afternoon: "'s middags",
    evening: "'s avonds",
    night: "'s nachts"
  },
  abbreviated: {
    am: "AM",
    pm: "PM",
    midnight: "middernacht",
    noon: "het middaguur",
    morning: "'s ochtends",
    afternoon: "'s middags",
    evening: "'s avonds",
    night: "'s nachts"
  },
  wide: {
    am: "AM",
    pm: "PM",
    midnight: "middernacht",
    noon: "het middaguur",
    morning: "'s ochtends",
    afternoon: "'s middags",
    evening: "'s avonds",
    night: "'s nachts"
  }
}, F8 = (e, t) => Number(e) + "e", V8 = {
  ordinalNumber: F8,
  era: ue({
    values: A8,
    defaultWidth: "wide"
  }),
  quarter: ue({
    values: N8,
    defaultWidth: "wide",
    argumentCallback: (e) => e - 1
  }),
  month: ue({
    values: R8,
    defaultWidth: "wide"
  }),
  day: ue({
    values: O8,
    defaultWidth: "wide"
  }),
  dayPeriod: ue({
    values: B8,
    defaultWidth: "wide"
  })
}, $8 = /^(\d+)e?/i, W8 = /\d+/i, Z8 = {
  narrow: /^([vn]\.? ?C\.?)/,
  abbreviated: /^([vn]\. ?Chr\.?)/,
  wide: /^((voor|na) Christus)/
}, z8 = {
  any: [/^v/, /^n/]
}, U8 = {
  narrow: /^[1234]/i,
  abbreviated: /^K[1234]/i,
  wide: /^[1234]e kwartaal/i
}, G8 = {
  any: [/1/i, /2/i, /3/i, /4/i]
}, j8 = {
  narrow: /^[jfmasond]/i,
  abbreviated: /^(jan.|feb.|mrt.|apr.|mei|jun.|jul.|aug.|sep.|okt.|nov.|dec.)/i,
  wide: /^(januari|februari|maart|april|mei|juni|juli|augustus|september|oktober|november|december)/i
}, K8 = {
  narrow: [
    /^j/i,
    /^f/i,
    /^m/i,
    /^a/i,
    /^m/i,
    /^j/i,
    /^j/i,
    /^a/i,
    /^s/i,
    /^o/i,
    /^n/i,
    /^d/i
  ],
  any: [
    /^jan/i,
    /^feb/i,
    /^m(r|a)/i,
    /^apr/i,
    /^mei/i,
    /^jun/i,
    /^jul/i,
    /^aug/i,
    /^sep/i,
    /^okt/i,
    /^nov/i,
    /^dec/i
  ]
}, q8 = {
  narrow: /^[zmdwv]/i,
  short: /^(zo|ma|di|wo|do|vr|za)/i,
  abbreviated: /^(zon|maa|din|woe|don|vri|zat)/i,
  wide: /^(zondag|maandag|dinsdag|woensdag|donderdag|vrijdag|zaterdag)/i
}, Y8 = {
  narrow: [/^z/i, /^m/i, /^d/i, /^w/i, /^d/i, /^v/i, /^z/i],
  any: [/^zo/i, /^ma/i, /^di/i, /^wo/i, /^do/i, /^vr/i, /^za/i]
}, X8 = {
  any: /^(am|pm|middernacht|het middaguur|'s (ochtends|middags|avonds|nachts))/i
}, Q8 = {
  any: {
    am: /^am/i,
    pm: /^pm/i,
    midnight: /^middernacht/i,
    noon: /^het middaguur/i,
    morning: /ochtend/i,
    afternoon: /middag/i,
    evening: /avond/i,
    night: /nacht/i
  }
}, J8 = {
  ordinalNumber: ln({
    matchPattern: $8,
    parsePattern: W8,
    valueCallback: (e) => parseInt(e, 10)
  }),
  era: de({
    matchPatterns: Z8,
    defaultMatchWidth: "wide",
    parsePatterns: z8,
    defaultParseWidth: "any"
  }),
  quarter: de({
    matchPatterns: U8,
    defaultMatchWidth: "wide",
    parsePatterns: G8,
    defaultParseWidth: "any",
    valueCallback: (e) => e + 1
  }),
  month: de({
    matchPatterns: j8,
    defaultMatchWidth: "wide",
    parsePatterns: K8,
    defaultParseWidth: "any"
  }),
  day: de({
    matchPatterns: q8,
    defaultMatchWidth: "wide",
    parsePatterns: Y8,
    defaultParseWidth: "any"
  }),
  dayPeriod: de({
    matchPatterns: X8,
    defaultMatchWidth: "any",
    parsePatterns: Q8,
    defaultParseWidth: "any"
  })
}, e7 = {
  code: "nl",
  formatDistance: M8,
  formatLong: T8,
  formatRelative: D8,
  localize: V8,
  match: J8,
  options: {
    weekStartsOn: 1,
    firstWeekContainsDate: 4
  }
}, t7 = {
  lessThanXSeconds: {
    one: {
      regular: "mniej niż sekunda",
      past: "mniej niż sekundę",
      future: "mniej niż sekundę"
    },
    twoFour: "mniej niż {{count}} sekundy",
    other: "mniej niż {{count}} sekund"
  },
  xSeconds: {
    one: {
      regular: "sekunda",
      past: "sekundę",
      future: "sekundę"
    },
    twoFour: "{{count}} sekundy",
    other: "{{count}} sekund"
  },
  halfAMinute: {
    one: "pół minuty",
    twoFour: "pół minuty",
    other: "pół minuty"
  },
  lessThanXMinutes: {
    one: {
      regular: "mniej niż minuta",
      past: "mniej niż minutę",
      future: "mniej niż minutę"
    },
    twoFour: "mniej niż {{count}} minuty",
    other: "mniej niż {{count}} minut"
  },
  xMinutes: {
    one: {
      regular: "minuta",
      past: "minutę",
      future: "minutę"
    },
    twoFour: "{{count}} minuty",
    other: "{{count}} minut"
  },
  aboutXHours: {
    one: {
      regular: "około godziny",
      past: "około godziny",
      future: "około godzinę"
    },
    twoFour: "około {{count}} godziny",
    other: "około {{count}} godzin"
  },
  xHours: {
    one: {
      regular: "godzina",
      past: "godzinę",
      future: "godzinę"
    },
    twoFour: "{{count}} godziny",
    other: "{{count}} godzin"
  },
  xDays: {
    one: {
      regular: "dzień",
      past: "dzień",
      future: "1 dzień"
    },
    twoFour: "{{count}} dni",
    other: "{{count}} dni"
  },
  aboutXWeeks: {
    one: "około tygodnia",
    twoFour: "około {{count}} tygodni",
    other: "około {{count}} tygodni"
  },
  xWeeks: {
    one: "tydzień",
    twoFour: "{{count}} tygodnie",
    other: "{{count}} tygodni"
  },
  aboutXMonths: {
    one: "około miesiąc",
    twoFour: "około {{count}} miesiące",
    other: "około {{count}} miesięcy"
  },
  xMonths: {
    one: "miesiąc",
    twoFour: "{{count}} miesiące",
    other: "{{count}} miesięcy"
  },
  aboutXYears: {
    one: "około rok",
    twoFour: "około {{count}} lata",
    other: "około {{count}} lat"
  },
  xYears: {
    one: "rok",
    twoFour: "{{count}} lata",
    other: "{{count}} lat"
  },
  overXYears: {
    one: "ponad rok",
    twoFour: "ponad {{count}} lata",
    other: "ponad {{count}} lat"
  },
  almostXYears: {
    one: "prawie rok",
    twoFour: "prawie {{count}} lata",
    other: "prawie {{count}} lat"
  }
};
function n7(e, t) {
  if (t === 1)
    return e.one;
  const n = t % 100;
  if (n <= 20 && n > 10)
    return e.other;
  const r = n % 10;
  return r >= 2 && r <= 4 ? e.twoFour : e.other;
}
function eo(e, t, n) {
  const r = n7(e, t);
  return (typeof r == "string" ? r : r[n]).replace("{{count}}", String(t));
}
const r7 = (e, t, n) => {
  const r = t7[e];
  return n?.addSuffix ? n.comparison && n.comparison > 0 ? "za " + eo(r, t, "future") : eo(r, t, "past") + " temu" : eo(r, t, "regular");
}, o7 = {
  full: "EEEE, do MMMM y",
  long: "do MMMM y",
  medium: "do MMM y",
  short: "dd.MM.y"
}, i7 = {
  full: "HH:mm:ss zzzz",
  long: "HH:mm:ss z",
  medium: "HH:mm:ss",
  short: "HH:mm"
}, a7 = {
  full: "{{date}} {{time}}",
  long: "{{date}} {{time}}",
  medium: "{{date}}, {{time}}",
  short: "{{date}}, {{time}}"
}, s7 = {
  date: Ne({
    formats: o7,
    defaultWidth: "full"
  }),
  time: Ne({
    formats: i7,
    defaultWidth: "full"
  }),
  dateTime: Ne({
    formats: a7,
    defaultWidth: "full"
  })
}, c7 = {
  masculine: "ostatni",
  feminine: "ostatnia"
}, l7 = {
  masculine: "ten",
  feminine: "ta"
}, u7 = {
  masculine: "następny",
  feminine: "następna"
}, d7 = {
  0: "feminine",
  1: "masculine",
  2: "masculine",
  3: "feminine",
  4: "masculine",
  5: "masculine",
  6: "feminine"
};
function hs(e, t, n, r) {
  let o;
  if (z2(t, n, r))
    o = l7;
  else if (e === "lastWeek")
    o = c7;
  else if (e === "nextWeek")
    o = u7;
  else
    throw new Error(`Cannot determine adjectives for token ${e}`);
  const i = t.getDay(), a = d7[i];
  return `'${o[a]}' eeee 'o' p`;
}
const f7 = {
  lastWeek: hs,
  yesterday: "'wczoraj o' p",
  today: "'dzisiaj o' p",
  tomorrow: "'jutro o' p",
  nextWeek: hs,
  other: "P"
}, h7 = (e, t, n, r) => {
  const o = f7[e];
  return typeof o == "function" ? o(e, t, n, r) : o;
}, p7 = {
  narrow: ["p.n.e.", "n.e."],
  abbreviated: ["p.n.e.", "n.e."],
  wide: ["przed naszą erą", "naszej ery"]
}, m7 = {
  narrow: ["1", "2", "3", "4"],
  abbreviated: ["I kw.", "II kw.", "III kw.", "IV kw."],
  wide: ["I kwartał", "II kwartał", "III kwartał", "IV kwartał"]
}, g7 = {
  narrow: ["S", "L", "M", "K", "M", "C", "L", "S", "W", "P", "L", "G"],
  abbreviated: [
    "sty",
    "lut",
    "mar",
    "kwi",
    "maj",
    "cze",
    "lip",
    "sie",
    "wrz",
    "paź",
    "lis",
    "gru"
  ],
  wide: [
    "styczeń",
    "luty",
    "marzec",
    "kwiecień",
    "maj",
    "czerwiec",
    "lipiec",
    "sierpień",
    "wrzesień",
    "październik",
    "listopad",
    "grudzień"
  ]
}, v7 = {
  narrow: ["s", "l", "m", "k", "m", "c", "l", "s", "w", "p", "l", "g"],
  abbreviated: [
    "sty",
    "lut",
    "mar",
    "kwi",
    "maj",
    "cze",
    "lip",
    "sie",
    "wrz",
    "paź",
    "lis",
    "gru"
  ],
  wide: [
    "stycznia",
    "lutego",
    "marca",
    "kwietnia",
    "maja",
    "czerwca",
    "lipca",
    "sierpnia",
    "września",
    "października",
    "listopada",
    "grudnia"
  ]
}, y7 = {
  narrow: ["N", "P", "W", "Ś", "C", "P", "S"],
  short: ["nie", "pon", "wto", "śro", "czw", "pią", "sob"],
  abbreviated: ["niedz.", "pon.", "wt.", "śr.", "czw.", "pt.", "sob."],
  wide: [
    "niedziela",
    "poniedziałek",
    "wtorek",
    "środa",
    "czwartek",
    "piątek",
    "sobota"
  ]
}, C7 = {
  narrow: ["n", "p", "w", "ś", "c", "p", "s"],
  short: ["nie", "pon", "wto", "śro", "czw", "pią", "sob"],
  abbreviated: ["niedz.", "pon.", "wt.", "śr.", "czw.", "pt.", "sob."],
  wide: [
    "niedziela",
    "poniedziałek",
    "wtorek",
    "środa",
    "czwartek",
    "piątek",
    "sobota"
  ]
}, w7 = {
  narrow: {
    am: "a",
    pm: "p",
    midnight: "półn.",
    noon: "poł",
    morning: "rano",
    afternoon: "popoł.",
    evening: "wiecz.",
    night: "noc"
  },
  abbreviated: {
    am: "AM",
    pm: "PM",
    midnight: "północ",
    noon: "południe",
    morning: "rano",
    afternoon: "popołudnie",
    evening: "wieczór",
    night: "noc"
  },
  wide: {
    am: "AM",
    pm: "PM",
    midnight: "północ",
    noon: "południe",
    morning: "rano",
    afternoon: "popołudnie",
    evening: "wieczór",
    night: "noc"
  }
}, b7 = {
  narrow: {
    am: "a",
    pm: "p",
    midnight: "o półn.",
    noon: "w poł.",
    morning: "rano",
    afternoon: "po poł.",
    evening: "wiecz.",
    night: "w nocy"
  },
  abbreviated: {
    am: "AM",
    pm: "PM",
    midnight: "o północy",
    noon: "w południe",
    morning: "rano",
    afternoon: "po południu",
    evening: "wieczorem",
    night: "w nocy"
  },
  wide: {
    am: "AM",
    pm: "PM",
    midnight: "o północy",
    noon: "w południe",
    morning: "rano",
    afternoon: "po południu",
    evening: "wieczorem",
    night: "w nocy"
  }
}, x7 = (e, t) => String(e), _7 = {
  ordinalNumber: x7,
  era: ue({
    values: p7,
    defaultWidth: "wide"
  }),
  quarter: ue({
    values: m7,
    defaultWidth: "wide",
    argumentCallback: (e) => e - 1
  }),
  month: ue({
    values: g7,
    defaultWidth: "wide",
    formattingValues: v7,
    defaultFormattingWidth: "wide"
  }),
  day: ue({
    values: y7,
    defaultWidth: "wide",
    formattingValues: C7,
    defaultFormattingWidth: "wide"
  }),
  dayPeriod: ue({
    values: w7,
    defaultWidth: "wide",
    formattingValues: b7,
    defaultFormattingWidth: "wide"
  })
}, L7 = /^(\d+)?/i, S7 = /\d+/i, E7 = {
  narrow: /^(p\.?\s*n\.?\s*e\.?\s*|n\.?\s*e\.?\s*)/i,
  abbreviated: /^(p\.?\s*n\.?\s*e\.?\s*|n\.?\s*e\.?\s*)/i,
  wide: /^(przed\s*nasz(ą|a)\s*er(ą|a)|naszej\s*ery)/i
}, M7 = {
  any: [/^p/i, /^n/i]
}, I7 = {
  narrow: /^[1234]/i,
  abbreviated: /^(I|II|III|IV)\s*kw\.?/i,
  wide: /^(I|II|III|IV)\s*kwarta(ł|l)/i
}, P7 = {
  narrow: [/1/i, /2/i, /3/i, /4/i],
  any: [/^I kw/i, /^II kw/i, /^III kw/i, /^IV kw/i]
}, k7 = {
  narrow: /^[slmkcwpg]/i,
  abbreviated: /^(sty|lut|mar|kwi|maj|cze|lip|sie|wrz|pa(ź|z)|lis|gru)/i,
  wide: /^(stycznia|stycze(ń|n)|lutego|luty|marca|marzec|kwietnia|kwiecie(ń|n)|maja|maj|czerwca|czerwiec|lipca|lipiec|sierpnia|sierpie(ń|n)|wrze(ś|s)nia|wrzesie(ń|n)|pa(ź|z)dziernika|pa(ź|z)dziernik|listopada|listopad|grudnia|grudzie(ń|n))/i
}, T7 = {
  narrow: [
    /^s/i,
    /^l/i,
    /^m/i,
    /^k/i,
    /^m/i,
    /^c/i,
    /^l/i,
    /^s/i,
    /^w/i,
    /^p/i,
    /^l/i,
    /^g/i
  ],
  any: [
    /^st/i,
    /^lu/i,
    /^mar/i,
    /^k/i,
    /^maj/i,
    /^c/i,
    /^lip/i,
    /^si/i,
    /^w/i,
    /^p/i,
    /^lis/i,
    /^g/i
  ]
}, H7 = {
  narrow: /^[npwścs]/i,
  short: /^(nie|pon|wto|(ś|s)ro|czw|pi(ą|a)|sob)/i,
  abbreviated: /^(niedz|pon|wt|(ś|s)r|czw|pt|sob)\.?/i,
  wide: /^(niedziela|poniedzia(ł|l)ek|wtorek|(ś|s)roda|czwartek|pi(ą|a)tek|sobota)/i
}, D7 = {
  narrow: [/^n/i, /^p/i, /^w/i, /^ś/i, /^c/i, /^p/i, /^s/i],
  abbreviated: [/^n/i, /^po/i, /^w/i, /^(ś|s)r/i, /^c/i, /^pt/i, /^so/i],
  any: [/^n/i, /^po/i, /^w/i, /^(ś|s)r/i, /^c/i, /^pi/i, /^so/i]
}, A7 = {
  narrow: /^(^a$|^p$|pó(ł|l)n\.?|o\s*pó(ł|l)n\.?|po(ł|l)\.?|w\s*po(ł|l)\.?|po\s*po(ł|l)\.?|rano|wiecz\.?|noc|w\s*nocy)/i,
  any: /^(am|pm|pó(ł|l)noc|o\s*pó(ł|l)nocy|po(ł|l)udnie|w\s*po(ł|l)udnie|popo(ł|l)udnie|po\s*po(ł|l)udniu|rano|wieczór|wieczorem|noc|w\s*nocy)/i
}, N7 = {
  narrow: {
    am: /^a$/i,
    pm: /^p$/i,
    midnight: /pó(ł|l)n/i,
    noon: /po(ł|l)/i,
    morning: /rano/i,
    afternoon: /po\s*po(ł|l)/i,
    evening: /wiecz/i,
    night: /noc/i
  },
  any: {
    am: /^am/i,
    pm: /^pm/i,
    midnight: /pó(ł|l)n/i,
    noon: /po(ł|l)/i,
    morning: /rano/i,
    afternoon: /po\s*po(ł|l)/i,
    evening: /wiecz/i,
    night: /noc/i
  }
}, R7 = {
  ordinalNumber: ln({
    matchPattern: L7,
    parsePattern: S7,
    valueCallback: (e) => parseInt(e, 10)
  }),
  era: de({
    matchPatterns: E7,
    defaultMatchWidth: "wide",
    parsePatterns: M7,
    defaultParseWidth: "any"
  }),
  quarter: de({
    matchPatterns: I7,
    defaultMatchWidth: "wide",
    parsePatterns: P7,
    defaultParseWidth: "any",
    valueCallback: (e) => e + 1
  }),
  month: de({
    matchPatterns: k7,
    defaultMatchWidth: "wide",
    parsePatterns: T7,
    defaultParseWidth: "any"
  }),
  day: de({
    matchPatterns: H7,
    defaultMatchWidth: "wide",
    parsePatterns: D7,
    defaultParseWidth: "any"
  }),
  dayPeriod: de({
    matchPatterns: A7,
    defaultMatchWidth: "any",
    parsePatterns: N7,
    defaultParseWidth: "any"
  })
}, O7 = {
  code: "pl",
  formatDistance: r7,
  formatLong: s7,
  formatRelative: h7,
  localize: _7,
  match: R7,
  options: {
    weekStartsOn: 1,
    firstWeekContainsDate: 4
  }
};
function H2(e, t) {
  if (e.one !== void 0 && t === 1)
    return e.one;
  const n = t % 10, r = t % 100;
  return n === 1 && r !== 11 ? e.singularNominative.replace("{{count}}", String(t)) : n >= 2 && n <= 4 && (r < 10 || r > 20) ? e.singularGenitive.replace("{{count}}", String(t)) : e.pluralGenitive.replace("{{count}}", String(t));
}
function ht(e) {
  return (t, n) => n?.addSuffix ? n.comparison && n.comparison > 0 ? e.future ? H2(e.future, t) : "через " + H2(e.regular, t) : e.past ? H2(e.past, t) : H2(e.regular, t) + " назад" : H2(e.regular, t);
}
const B7 = {
  lessThanXSeconds: ht({
    regular: {
      one: "меньше секунды",
      singularNominative: "меньше {{count}} секунды",
      singularGenitive: "меньше {{count}} секунд",
      pluralGenitive: "меньше {{count}} секунд"
    },
    future: {
      one: "меньше, чем через секунду",
      singularNominative: "меньше, чем через {{count}} секунду",
      singularGenitive: "меньше, чем через {{count}} секунды",
      pluralGenitive: "меньше, чем через {{count}} секунд"
    }
  }),
  xSeconds: ht({
    regular: {
      singularNominative: "{{count}} секунда",
      singularGenitive: "{{count}} секунды",
      pluralGenitive: "{{count}} секунд"
    },
    past: {
      singularNominative: "{{count}} секунду назад",
      singularGenitive: "{{count}} секунды назад",
      pluralGenitive: "{{count}} секунд назад"
    },
    future: {
      singularNominative: "через {{count}} секунду",
      singularGenitive: "через {{count}} секунды",
      pluralGenitive: "через {{count}} секунд"
    }
  }),
  halfAMinute: (e, t) => t?.addSuffix ? t.comparison && t.comparison > 0 ? "через полминуты" : "полминуты назад" : "полминуты",
  lessThanXMinutes: ht({
    regular: {
      one: "меньше минуты",
      singularNominative: "меньше {{count}} минуты",
      singularGenitive: "меньше {{count}} минут",
      pluralGenitive: "меньше {{count}} минут"
    },
    future: {
      one: "меньше, чем через минуту",
      singularNominative: "меньше, чем через {{count}} минуту",
      singularGenitive: "меньше, чем через {{count}} минуты",
      pluralGenitive: "меньше, чем через {{count}} минут"
    }
  }),
  xMinutes: ht({
    regular: {
      singularNominative: "{{count}} минута",
      singularGenitive: "{{count}} минуты",
      pluralGenitive: "{{count}} минут"
    },
    past: {
      singularNominative: "{{count}} минуту назад",
      singularGenitive: "{{count}} минуты назад",
      pluralGenitive: "{{count}} минут назад"
    },
    future: {
      singularNominative: "через {{count}} минуту",
      singularGenitive: "через {{count}} минуты",
      pluralGenitive: "через {{count}} минут"
    }
  }),
  aboutXHours: ht({
    regular: {
      singularNominative: "около {{count}} часа",
      singularGenitive: "около {{count}} часов",
      pluralGenitive: "около {{count}} часов"
    },
    future: {
      singularNominative: "приблизительно через {{count}} час",
      singularGenitive: "приблизительно через {{count}} часа",
      pluralGenitive: "приблизительно через {{count}} часов"
    }
  }),
  xHours: ht({
    regular: {
      singularNominative: "{{count}} час",
      singularGenitive: "{{count}} часа",
      pluralGenitive: "{{count}} часов"
    }
  }),
  xDays: ht({
    regular: {
      singularNominative: "{{count}} день",
      singularGenitive: "{{count}} дня",
      pluralGenitive: "{{count}} дней"
    }
  }),
  aboutXWeeks: ht({
    regular: {
      singularNominative: "около {{count}} недели",
      singularGenitive: "около {{count}} недель",
      pluralGenitive: "около {{count}} недель"
    },
    future: {
      singularNominative: "приблизительно через {{count}} неделю",
      singularGenitive: "приблизительно через {{count}} недели",
      pluralGenitive: "приблизительно через {{count}} недель"
    }
  }),
  xWeeks: ht({
    regular: {
      singularNominative: "{{count}} неделя",
      singularGenitive: "{{count}} недели",
      pluralGenitive: "{{count}} недель"
    }
  }),
  aboutXMonths: ht({
    regular: {
      singularNominative: "около {{count}} месяца",
      singularGenitive: "около {{count}} месяцев",
      pluralGenitive: "около {{count}} месяцев"
    },
    future: {
      singularNominative: "приблизительно через {{count}} месяц",
      singularGenitive: "приблизительно через {{count}} месяца",
      pluralGenitive: "приблизительно через {{count}} месяцев"
    }
  }),
  xMonths: ht({
    regular: {
      singularNominative: "{{count}} месяц",
      singularGenitive: "{{count}} месяца",
      pluralGenitive: "{{count}} месяцев"
    }
  }),
  aboutXYears: ht({
    regular: {
      singularNominative: "около {{count}} года",
      singularGenitive: "около {{count}} лет",
      pluralGenitive: "около {{count}} лет"
    },
    future: {
      singularNominative: "приблизительно через {{count}} год",
      singularGenitive: "приблизительно через {{count}} года",
      pluralGenitive: "приблизительно через {{count}} лет"
    }
  }),
  xYears: ht({
    regular: {
      singularNominative: "{{count}} год",
      singularGenitive: "{{count}} года",
      pluralGenitive: "{{count}} лет"
    }
  }),
  overXYears: ht({
    regular: {
      singularNominative: "больше {{count}} года",
      singularGenitive: "больше {{count}} лет",
      pluralGenitive: "больше {{count}} лет"
    },
    future: {
      singularNominative: "больше, чем через {{count}} год",
      singularGenitive: "больше, чем через {{count}} года",
      pluralGenitive: "больше, чем через {{count}} лет"
    }
  }),
  almostXYears: ht({
    regular: {
      singularNominative: "почти {{count}} год",
      singularGenitive: "почти {{count}} года",
      pluralGenitive: "почти {{count}} лет"
    },
    future: {
      singularNominative: "почти через {{count}} год",
      singularGenitive: "почти через {{count}} года",
      pluralGenitive: "почти через {{count}} лет"
    }
  })
}, F7 = (e, t, n) => B7[e](t, n), V7 = {
  full: "EEEE, d MMMM y 'г.'",
  long: "d MMMM y 'г.'",
  medium: "d MMM y 'г.'",
  short: "dd.MM.y"
}, $7 = {
  full: "H:mm:ss zzzz",
  long: "H:mm:ss z",
  medium: "H:mm:ss",
  short: "H:mm"
}, W7 = {
  any: "{{date}}, {{time}}"
}, Z7 = {
  date: Ne({
    formats: V7,
    defaultWidth: "full"
  }),
  time: Ne({
    formats: $7,
    defaultWidth: "full"
  }),
  dateTime: Ne({
    formats: W7,
    defaultWidth: "any"
  })
}, oi = [
  "воскресенье",
  "понедельник",
  "вторник",
  "среду",
  "четверг",
  "пятницу",
  "субботу"
];
function z7(e) {
  const t = oi[e];
  switch (e) {
    case 0:
      return "'в прошлое " + t + " в' p";
    case 1:
    case 2:
    case 4:
      return "'в прошлый " + t + " в' p";
    case 3:
    case 5:
    case 6:
      return "'в прошлую " + t + " в' p";
  }
}
function ps(e) {
  const t = oi[e];
  return e === 2 ? "'во " + t + " в' p" : "'в " + t + " в' p";
}
function U7(e) {
  const t = oi[e];
  switch (e) {
    case 0:
      return "'в следующее " + t + " в' p";
    case 1:
    case 2:
    case 4:
      return "'в следующий " + t + " в' p";
    case 3:
    case 5:
    case 6:
      return "'в следующую " + t + " в' p";
  }
}
const G7 = {
  lastWeek: (e, t, n) => {
    const r = e.getDay();
    return z2(e, t, n) ? ps(r) : z7(r);
  },
  yesterday: "'вчера в' p",
  today: "'сегодня в' p",
  tomorrow: "'завтра в' p",
  nextWeek: (e, t, n) => {
    const r = e.getDay();
    return z2(e, t, n) ? ps(r) : U7(r);
  },
  other: "P"
}, j7 = (e, t, n, r) => {
  const o = G7[e];
  return typeof o == "function" ? o(t, n, r) : o;
}, K7 = {
  narrow: ["до н.э.", "н.э."],
  abbreviated: ["до н. э.", "н. э."],
  wide: ["до нашей эры", "нашей эры"]
}, q7 = {
  narrow: ["1", "2", "3", "4"],
  abbreviated: ["1-й кв.", "2-й кв.", "3-й кв.", "4-й кв."],
  wide: ["1-й квартал", "2-й квартал", "3-й квартал", "4-й квартал"]
}, Y7 = {
  narrow: ["Я", "Ф", "М", "А", "М", "И", "И", "А", "С", "О", "Н", "Д"],
  abbreviated: [
    "янв.",
    "фев.",
    "март",
    "апр.",
    "май",
    "июнь",
    "июль",
    "авг.",
    "сент.",
    "окт.",
    "нояб.",
    "дек."
  ],
  wide: [
    "январь",
    "февраль",
    "март",
    "апрель",
    "май",
    "июнь",
    "июль",
    "август",
    "сентябрь",
    "октябрь",
    "ноябрь",
    "декабрь"
  ]
}, X7 = {
  narrow: ["Я", "Ф", "М", "А", "М", "И", "И", "А", "С", "О", "Н", "Д"],
  abbreviated: [
    "янв.",
    "фев.",
    "мар.",
    "апр.",
    "мая",
    "июн.",
    "июл.",
    "авг.",
    "сент.",
    "окт.",
    "нояб.",
    "дек."
  ],
  wide: [
    "января",
    "февраля",
    "марта",
    "апреля",
    "мая",
    "июня",
    "июля",
    "августа",
    "сентября",
    "октября",
    "ноября",
    "декабря"
  ]
}, Q7 = {
  narrow: ["В", "П", "В", "С", "Ч", "П", "С"],
  short: ["вс", "пн", "вт", "ср", "чт", "пт", "сб"],
  abbreviated: ["вск", "пнд", "втр", "срд", "чтв", "птн", "суб"],
  wide: [
    "воскресенье",
    "понедельник",
    "вторник",
    "среда",
    "четверг",
    "пятница",
    "суббота"
  ]
}, J7 = {
  narrow: {
    am: "ДП",
    pm: "ПП",
    midnight: "полн.",
    noon: "полд.",
    morning: "утро",
    afternoon: "день",
    evening: "веч.",
    night: "ночь"
  },
  abbreviated: {
    am: "ДП",
    pm: "ПП",
    midnight: "полн.",
    noon: "полд.",
    morning: "утро",
    afternoon: "день",
    evening: "веч.",
    night: "ночь"
  },
  wide: {
    am: "ДП",
    pm: "ПП",
    midnight: "полночь",
    noon: "полдень",
    morning: "утро",
    afternoon: "день",
    evening: "вечер",
    night: "ночь"
  }
}, eh = {
  narrow: {
    am: "ДП",
    pm: "ПП",
    midnight: "полн.",
    noon: "полд.",
    morning: "утра",
    afternoon: "дня",
    evening: "веч.",
    night: "ночи"
  },
  abbreviated: {
    am: "ДП",
    pm: "ПП",
    midnight: "полн.",
    noon: "полд.",
    morning: "утра",
    afternoon: "дня",
    evening: "веч.",
    night: "ночи"
  },
  wide: {
    am: "ДП",
    pm: "ПП",
    midnight: "полночь",
    noon: "полдень",
    morning: "утра",
    afternoon: "дня",
    evening: "вечера",
    night: "ночи"
  }
}, th = (e, t) => {
  const n = Number(e), r = t?.unit;
  let o;
  return r === "date" ? o = "-е" : r === "week" || r === "minute" || r === "second" ? o = "-я" : o = "-й", n + o;
}, nh = {
  ordinalNumber: th,
  era: ue({
    values: K7,
    defaultWidth: "wide"
  }),
  quarter: ue({
    values: q7,
    defaultWidth: "wide",
    argumentCallback: (e) => e - 1
  }),
  month: ue({
    values: Y7,
    defaultWidth: "wide",
    formattingValues: X7,
    defaultFormattingWidth: "wide"
  }),
  day: ue({
    values: Q7,
    defaultWidth: "wide"
  }),
  dayPeriod: ue({
    values: J7,
    defaultWidth: "any",
    formattingValues: eh,
    defaultFormattingWidth: "wide"
  })
}, rh = /^(\d+)(-?(е|я|й|ое|ье|ая|ья|ый|ой|ий|ый))?/i, oh = /\d+/i, ih = {
  narrow: /^((до )?н\.?\s?э\.?)/i,
  abbreviated: /^((до )?н\.?\s?э\.?)/i,
  wide: /^(до нашей эры|нашей эры|наша эра)/i
}, ah = {
  any: [/^д/i, /^н/i]
}, sh = {
  narrow: /^[1234]/i,
  abbreviated: /^[1234](-?[ыои]?й?)? кв.?/i,
  wide: /^[1234](-?[ыои]?й?)? квартал/i
}, ch = {
  any: [/1/i, /2/i, /3/i, /4/i]
}, lh = {
  narrow: /^[яфмаисонд]/i,
  abbreviated: /^(янв|фев|март?|апр|ма[йя]|июн[ья]?|июл[ья]?|авг|сент?|окт|нояб?|дек)\.?/i,
  wide: /^(январ[ья]|феврал[ья]|марта?|апрел[ья]|ма[йя]|июн[ья]|июл[ья]|августа?|сентябр[ья]|октябр[ья]|октябр[ья]|ноябр[ья]|декабр[ья])/i
}, uh = {
  narrow: [
    /^я/i,
    /^ф/i,
    /^м/i,
    /^а/i,
    /^м/i,
    /^и/i,
    /^и/i,
    /^а/i,
    /^с/i,
    /^о/i,
    /^н/i,
    /^я/i
  ],
  any: [
    /^я/i,
    /^ф/i,
    /^мар/i,
    /^ап/i,
    /^ма[йя]/i,
    /^июн/i,
    /^июл/i,
    /^ав/i,
    /^с/i,
    /^о/i,
    /^н/i,
    /^д/i
  ]
}, dh = {
  narrow: /^[впсч]/i,
  short: /^(вс|во|пн|по|вт|ср|чт|че|пт|пя|сб|су)\.?/i,
  abbreviated: /^(вск|вос|пнд|пон|втр|вто|срд|сре|чтв|чет|птн|пят|суб).?/i,
  wide: /^(воскресень[ея]|понедельника?|вторника?|сред[аы]|четверга?|пятниц[аы]|суббот[аы])/i
}, fh = {
  narrow: [/^в/i, /^п/i, /^в/i, /^с/i, /^ч/i, /^п/i, /^с/i],
  any: [/^в[ос]/i, /^п[он]/i, /^в/i, /^ср/i, /^ч/i, /^п[ят]/i, /^с[уб]/i]
}, hh = {
  narrow: /^([дп]п|полн\.?|полд\.?|утр[оа]|день|дня|веч\.?|ноч[ьи])/i,
  abbreviated: /^([дп]п|полн\.?|полд\.?|утр[оа]|день|дня|веч\.?|ноч[ьи])/i,
  wide: /^([дп]п|полночь|полдень|утр[оа]|день|дня|вечера?|ноч[ьи])/i
}, ph = {
  any: {
    am: /^дп/i,
    pm: /^пп/i,
    midnight: /^полн/i,
    noon: /^полд/i,
    morning: /^у/i,
    afternoon: /^д[ен]/i,
    evening: /^в/i,
    night: /^н/i
  }
}, mh = {
  ordinalNumber: ln({
    matchPattern: rh,
    parsePattern: oh,
    valueCallback: (e) => parseInt(e, 10)
  }),
  era: de({
    matchPatterns: ih,
    defaultMatchWidth: "wide",
    parsePatterns: ah,
    defaultParseWidth: "any"
  }),
  quarter: de({
    matchPatterns: sh,
    defaultMatchWidth: "wide",
    parsePatterns: ch,
    defaultParseWidth: "any",
    valueCallback: (e) => e + 1
  }),
  month: de({
    matchPatterns: lh,
    defaultMatchWidth: "wide",
    parsePatterns: uh,
    defaultParseWidth: "any"
  }),
  day: de({
    matchPatterns: dh,
    defaultMatchWidth: "wide",
    parsePatterns: fh,
    defaultParseWidth: "any"
  }),
  dayPeriod: de({
    matchPatterns: hh,
    defaultMatchWidth: "wide",
    parsePatterns: ph,
    defaultParseWidth: "any"
  })
}, gh = {
  code: "ru",
  formatDistance: F7,
  formatLong: Z7,
  formatRelative: j7,
  localize: nh,
  match: mh,
  options: {
    weekStartsOn: 1,
    firstWeekContainsDate: 1
  }
}, vh = {
  lessThanXSeconds: {
    one: "bir saniyeden az",
    other: "{{count}} saniyeden az"
  },
  xSeconds: {
    one: "1 saniye",
    other: "{{count}} saniye"
  },
  halfAMinute: "yarım dakika",
  lessThanXMinutes: {
    one: "bir dakikadan az",
    other: "{{count}} dakikadan az"
  },
  xMinutes: {
    one: "1 dakika",
    other: "{{count}} dakika"
  },
  aboutXHours: {
    one: "yaklaşık 1 saat",
    other: "yaklaşık {{count}} saat"
  },
  xHours: {
    one: "1 saat",
    other: "{{count}} saat"
  },
  xDays: {
    one: "1 gün",
    other: "{{count}} gün"
  },
  aboutXWeeks: {
    one: "yaklaşık 1 hafta",
    other: "yaklaşık {{count}} hafta"
  },
  xWeeks: {
    one: "1 hafta",
    other: "{{count}} hafta"
  },
  aboutXMonths: {
    one: "yaklaşık 1 ay",
    other: "yaklaşık {{count}} ay"
  },
  xMonths: {
    one: "1 ay",
    other: "{{count}} ay"
  },
  aboutXYears: {
    one: "yaklaşık 1 yıl",
    other: "yaklaşık {{count}} yıl"
  },
  xYears: {
    one: "1 yıl",
    other: "{{count}} yıl"
  },
  overXYears: {
    one: "1 yıldan fazla",
    other: "{{count}} yıldan fazla"
  },
  almostXYears: {
    one: "neredeyse 1 yıl",
    other: "neredeyse {{count}} yıl"
  }
}, yh = (e, t, n) => {
  let r;
  const o = vh[e];
  return typeof o == "string" ? r = o : t === 1 ? r = o.one : r = o.other.replace("{{count}}", t.toString()), n?.addSuffix ? n.comparison && n.comparison > 0 ? r + " sonra" : r + " önce" : r;
}, Ch = {
  full: "d MMMM y EEEE",
  long: "d MMMM y",
  medium: "d MMM y",
  short: "dd.MM.yyyy"
}, wh = {
  full: "HH:mm:ss zzzz",
  long: "HH:mm:ss z",
  medium: "HH:mm:ss",
  short: "HH:mm"
}, bh = {
  full: "{{date}} 'saat' {{time}}",
  long: "{{date}} 'saat' {{time}}",
  medium: "{{date}}, {{time}}",
  short: "{{date}}, {{time}}"
}, xh = {
  date: Ne({
    formats: Ch,
    defaultWidth: "full"
  }),
  time: Ne({
    formats: wh,
    defaultWidth: "full"
  }),
  dateTime: Ne({
    formats: bh,
    defaultWidth: "full"
  })
}, _h = {
  lastWeek: "'geçen hafta' eeee 'saat' p",
  yesterday: "'dün saat' p",
  today: "'bugün saat' p",
  tomorrow: "'yarın saat' p",
  nextWeek: "eeee 'saat' p",
  other: "P"
}, Lh = (e, t, n, r) => _h[e], Sh = {
  narrow: ["MÖ", "MS"],
  abbreviated: ["MÖ", "MS"],
  wide: ["Milattan Önce", "Milattan Sonra"]
}, Eh = {
  narrow: ["1", "2", "3", "4"],
  abbreviated: ["1Ç", "2Ç", "3Ç", "4Ç"],
  wide: ["İlk çeyrek", "İkinci Çeyrek", "Üçüncü çeyrek", "Son çeyrek"]
}, Mh = {
  narrow: ["O", "Ş", "M", "N", "M", "H", "T", "A", "E", "E", "K", "A"],
  abbreviated: [
    "Oca",
    "Şub",
    "Mar",
    "Nis",
    "May",
    "Haz",
    "Tem",
    "Ağu",
    "Eyl",
    "Eki",
    "Kas",
    "Ara"
  ],
  wide: [
    "Ocak",
    "Şubat",
    "Mart",
    "Nisan",
    "Mayıs",
    "Haziran",
    "Temmuz",
    "Ağustos",
    "Eylül",
    "Ekim",
    "Kasım",
    "Aralık"
  ]
}, Ih = {
  narrow: ["P", "P", "S", "Ç", "P", "C", "C"],
  short: ["Pz", "Pt", "Sa", "Ça", "Pe", "Cu", "Ct"],
  abbreviated: ["Paz", "Pzt", "Sal", "Çar", "Per", "Cum", "Cts"],
  wide: [
    "Pazar",
    "Pazartesi",
    "Salı",
    "Çarşamba",
    "Perşembe",
    "Cuma",
    "Cumartesi"
  ]
}, Ph = {
  narrow: {
    am: "öö",
    pm: "ös",
    midnight: "gy",
    noon: "ö",
    morning: "sa",
    afternoon: "ös",
    evening: "ak",
    night: "ge"
  },
  abbreviated: {
    am: "ÖÖ",
    pm: "ÖS",
    midnight: "gece yarısı",
    noon: "öğle",
    morning: "sabah",
    afternoon: "öğleden sonra",
    evening: "akşam",
    night: "gece"
  },
  wide: {
    am: "Ö.Ö.",
    pm: "Ö.S.",
    midnight: "gece yarısı",
    noon: "öğle",
    morning: "sabah",
    afternoon: "öğleden sonra",
    evening: "akşam",
    night: "gece"
  }
}, kh = {
  narrow: {
    am: "öö",
    pm: "ös",
    midnight: "gy",
    noon: "ö",
    morning: "sa",
    afternoon: "ös",
    evening: "ak",
    night: "ge"
  },
  abbreviated: {
    am: "ÖÖ",
    pm: "ÖS",
    midnight: "gece yarısı",
    noon: "öğlen",
    morning: "sabahleyin",
    afternoon: "öğleden sonra",
    evening: "akşamleyin",
    night: "geceleyin"
  },
  wide: {
    am: "ö.ö.",
    pm: "ö.s.",
    midnight: "gece yarısı",
    noon: "öğlen",
    morning: "sabahleyin",
    afternoon: "öğleden sonra",
    evening: "akşamleyin",
    night: "geceleyin"
  }
}, Th = (e, t) => Number(e) + ".", Hh = {
  ordinalNumber: Th,
  era: ue({
    values: Sh,
    defaultWidth: "wide"
  }),
  quarter: ue({
    values: Eh,
    defaultWidth: "wide",
    argumentCallback: (e) => Number(e) - 1
  }),
  month: ue({
    values: Mh,
    defaultWidth: "wide"
  }),
  day: ue({
    values: Ih,
    defaultWidth: "wide"
  }),
  dayPeriod: ue({
    values: Ph,
    defaultWidth: "wide",
    formattingValues: kh,
    defaultFormattingWidth: "wide"
  })
}, Dh = /^(\d+)(\.)?/i, Ah = /\d+/i, Nh = {
  narrow: /^(mö|ms)/i,
  abbreviated: /^(mö|ms)/i,
  wide: /^(milattan önce|milattan sonra)/i
}, Rh = {
  any: [/(^mö|^milattan önce)/i, /(^ms|^milattan sonra)/i]
}, Oh = {
  narrow: /^[1234]/i,
  abbreviated: /^[1234]ç/i,
  wide: /^((i|İ)lk|(i|İ)kinci|üçüncü|son) çeyrek/i
}, Bh = {
  any: [/1/i, /2/i, /3/i, /4/i],
  abbreviated: [/1ç/i, /2ç/i, /3ç/i, /4ç/i],
  wide: [
    /^(i|İ)lk çeyrek/i,
    /(i|İ)kinci çeyrek/i,
    /üçüncü çeyrek/i,
    /son çeyrek/i
  ]
}, Fh = {
  narrow: /^[oşmnhtaek]/i,
  abbreviated: /^(oca|şub|mar|nis|may|haz|tem|ağu|eyl|eki|kas|ara)/i,
  wide: /^(ocak|şubat|mart|nisan|mayıs|haziran|temmuz|ağustos|eylül|ekim|kasım|aralık)/i
}, Vh = {
  narrow: [
    /^o/i,
    /^ş/i,
    /^m/i,
    /^n/i,
    /^m/i,
    /^h/i,
    /^t/i,
    /^a/i,
    /^e/i,
    /^e/i,
    /^k/i,
    /^a/i
  ],
  any: [
    /^o/i,
    /^ş/i,
    /^mar/i,
    /^n/i,
    /^may/i,
    /^h/i,
    /^t/i,
    /^ağ/i,
    /^ey/i,
    /^ek/i,
    /^k/i,
    /^ar/i
  ]
}, $h = {
  narrow: /^[psçc]/i,
  short: /^(pz|pt|sa|ça|pe|cu|ct)/i,
  abbreviated: /^(paz|pzt|sal|çar|per|cum|cts)/i,
  wide: /^(pazar(?!tesi)|pazartesi|salı|çarşamba|perşembe|cuma(?!rtesi)|cumartesi)/i
}, Wh = {
  narrow: [/^p/i, /^p/i, /^s/i, /^ç/i, /^p/i, /^c/i, /^c/i],
  any: [/^pz/i, /^pt/i, /^sa/i, /^ça/i, /^pe/i, /^cu/i, /^ct/i],
  wide: [
    /^pazar(?!tesi)/i,
    /^pazartesi/i,
    /^salı/i,
    /^çarşamba/i,
    /^perşembe/i,
    /^cuma(?!rtesi)/i,
    /^cumartesi/i
  ]
}, Zh = {
  narrow: /^(öö|ös|gy|ö|sa|ös|ak|ge)/i,
  any: /^(ö\.?\s?[ös]\.?|öğleden sonra|gece yarısı|öğle|(sabah|öğ|akşam|gece)(leyin))/i
}, zh = {
  any: {
    am: /^ö\.?ö\.?/i,
    pm: /^ö\.?s\.?/i,
    midnight: /^(gy|gece yarısı)/i,
    noon: /^öğ/i,
    morning: /^sa/i,
    afternoon: /^öğleden sonra/i,
    evening: /^ak/i,
    night: /^ge/i
  }
}, Uh = {
  ordinalNumber: ln({
    matchPattern: Dh,
    parsePattern: Ah,
    valueCallback: function(e) {
      return parseInt(e, 10);
    }
  }),
  era: de({
    matchPatterns: Nh,
    defaultMatchWidth: "wide",
    parsePatterns: Rh,
    defaultParseWidth: "any"
  }),
  quarter: de({
    matchPatterns: Oh,
    defaultMatchWidth: "wide",
    parsePatterns: Bh,
    defaultParseWidth: "any",
    valueCallback: (e) => e + 1
  }),
  month: de({
    matchPatterns: Fh,
    defaultMatchWidth: "wide",
    parsePatterns: Vh,
    defaultParseWidth: "any"
  }),
  day: de({
    matchPatterns: $h,
    defaultMatchWidth: "wide",
    parsePatterns: Wh,
    defaultParseWidth: "any"
  }),
  dayPeriod: de({
    matchPatterns: Zh,
    defaultMatchWidth: "any",
    parsePatterns: zh,
    defaultParseWidth: "any"
  })
}, Gh = {
  code: "tr",
  formatDistance: yh,
  formatLong: xh,
  formatRelative: Lh,
  localize: Hh,
  match: Uh,
  options: {
    weekStartsOn: 1,
    firstWeekContainsDate: 1
  }
};
function D2(e, t) {
  if (e.one !== void 0 && t === 1)
    return e.one;
  const n = t % 10, r = t % 100;
  return n === 1 && r !== 11 ? e.singularNominative.replace("{{count}}", String(t)) : n >= 2 && n <= 4 && (r < 10 || r > 20) ? e.singularGenitive.replace("{{count}}", String(t)) : e.pluralGenitive.replace("{{count}}", String(t));
}
function pt(e) {
  return (t, n) => n && n.addSuffix ? n.comparison && n.comparison > 0 ? e.future ? D2(e.future, t) : "за " + D2(e.regular, t) : e.past ? D2(e.past, t) : D2(e.regular, t) + " тому" : D2(e.regular, t);
}
const jh = (e, t) => t && t.addSuffix ? t.comparison && t.comparison > 0 ? "за півхвилини" : "півхвилини тому" : "півхвилини", Kh = {
  lessThanXSeconds: pt({
    regular: {
      one: "менше секунди",
      singularNominative: "менше {{count}} секунди",
      singularGenitive: "менше {{count}} секунд",
      pluralGenitive: "менше {{count}} секунд"
    },
    future: {
      one: "менше, ніж за секунду",
      singularNominative: "менше, ніж за {{count}} секунду",
      singularGenitive: "менше, ніж за {{count}} секунди",
      pluralGenitive: "менше, ніж за {{count}} секунд"
    }
  }),
  xSeconds: pt({
    regular: {
      singularNominative: "{{count}} секунда",
      singularGenitive: "{{count}} секунди",
      pluralGenitive: "{{count}} секунд"
    },
    past: {
      singularNominative: "{{count}} секунду тому",
      singularGenitive: "{{count}} секунди тому",
      pluralGenitive: "{{count}} секунд тому"
    },
    future: {
      singularNominative: "за {{count}} секунду",
      singularGenitive: "за {{count}} секунди",
      pluralGenitive: "за {{count}} секунд"
    }
  }),
  halfAMinute: jh,
  lessThanXMinutes: pt({
    regular: {
      one: "менше хвилини",
      singularNominative: "менше {{count}} хвилини",
      singularGenitive: "менше {{count}} хвилин",
      pluralGenitive: "менше {{count}} хвилин"
    },
    future: {
      one: "менше, ніж за хвилину",
      singularNominative: "менше, ніж за {{count}} хвилину",
      singularGenitive: "менше, ніж за {{count}} хвилини",
      pluralGenitive: "менше, ніж за {{count}} хвилин"
    }
  }),
  xMinutes: pt({
    regular: {
      singularNominative: "{{count}} хвилина",
      singularGenitive: "{{count}} хвилини",
      pluralGenitive: "{{count}} хвилин"
    },
    past: {
      singularNominative: "{{count}} хвилину тому",
      singularGenitive: "{{count}} хвилини тому",
      pluralGenitive: "{{count}} хвилин тому"
    },
    future: {
      singularNominative: "за {{count}} хвилину",
      singularGenitive: "за {{count}} хвилини",
      pluralGenitive: "за {{count}} хвилин"
    }
  }),
  aboutXHours: pt({
    regular: {
      singularNominative: "близько {{count}} години",
      singularGenitive: "близько {{count}} годин",
      pluralGenitive: "близько {{count}} годин"
    },
    future: {
      singularNominative: "приблизно за {{count}} годину",
      singularGenitive: "приблизно за {{count}} години",
      pluralGenitive: "приблизно за {{count}} годин"
    }
  }),
  xHours: pt({
    regular: {
      singularNominative: "{{count}} годину",
      singularGenitive: "{{count}} години",
      pluralGenitive: "{{count}} годин"
    }
  }),
  xDays: pt({
    regular: {
      singularNominative: "{{count}} день",
      singularGenitive: "{{count}} днi",
      pluralGenitive: "{{count}} днів"
    }
  }),
  aboutXWeeks: pt({
    regular: {
      singularNominative: "близько {{count}} тижня",
      singularGenitive: "близько {{count}} тижнів",
      pluralGenitive: "близько {{count}} тижнів"
    },
    future: {
      singularNominative: "приблизно за {{count}} тиждень",
      singularGenitive: "приблизно за {{count}} тижні",
      pluralGenitive: "приблизно за {{count}} тижнів"
    }
  }),
  xWeeks: pt({
    regular: {
      singularNominative: "{{count}} тиждень",
      singularGenitive: "{{count}} тижні",
      pluralGenitive: "{{count}} тижнів"
    }
  }),
  aboutXMonths: pt({
    regular: {
      singularNominative: "близько {{count}} місяця",
      singularGenitive: "близько {{count}} місяців",
      pluralGenitive: "близько {{count}} місяців"
    },
    future: {
      singularNominative: "приблизно за {{count}} місяць",
      singularGenitive: "приблизно за {{count}} місяці",
      pluralGenitive: "приблизно за {{count}} місяців"
    }
  }),
  xMonths: pt({
    regular: {
      singularNominative: "{{count}} місяць",
      singularGenitive: "{{count}} місяці",
      pluralGenitive: "{{count}} місяців"
    }
  }),
  aboutXYears: pt({
    regular: {
      singularNominative: "близько {{count}} року",
      singularGenitive: "близько {{count}} років",
      pluralGenitive: "близько {{count}} років"
    },
    future: {
      singularNominative: "приблизно за {{count}} рік",
      singularGenitive: "приблизно за {{count}} роки",
      pluralGenitive: "приблизно за {{count}} років"
    }
  }),
  xYears: pt({
    regular: {
      singularNominative: "{{count}} рік",
      singularGenitive: "{{count}} роки",
      pluralGenitive: "{{count}} років"
    }
  }),
  overXYears: pt({
    regular: {
      singularNominative: "більше {{count}} року",
      singularGenitive: "більше {{count}} років",
      pluralGenitive: "більше {{count}} років"
    },
    future: {
      singularNominative: "більше, ніж за {{count}} рік",
      singularGenitive: "більше, ніж за {{count}} роки",
      pluralGenitive: "більше, ніж за {{count}} років"
    }
  }),
  almostXYears: pt({
    regular: {
      singularNominative: "майже {{count}} рік",
      singularGenitive: "майже {{count}} роки",
      pluralGenitive: "майже {{count}} років"
    },
    future: {
      singularNominative: "майже за {{count}} рік",
      singularGenitive: "майже за {{count}} роки",
      pluralGenitive: "майже за {{count}} років"
    }
  })
}, qh = (e, t, n) => (n = n || {}, Kh[e](t, n)), Yh = {
  full: "EEEE, do MMMM y 'р.'",
  long: "do MMMM y 'р.'",
  medium: "d MMM y 'р.'",
  short: "dd.MM.y"
}, Xh = {
  full: "H:mm:ss zzzz",
  long: "H:mm:ss z",
  medium: "H:mm:ss",
  short: "H:mm"
}, Qh = {
  full: "{{date}} 'о' {{time}}",
  long: "{{date}} 'о' {{time}}",
  medium: "{{date}}, {{time}}",
  short: "{{date}}, {{time}}"
}, Jh = {
  date: Ne({
    formats: Yh,
    defaultWidth: "full"
  }),
  time: Ne({
    formats: Xh,
    defaultWidth: "full"
  }),
  dateTime: Ne({
    formats: Qh,
    defaultWidth: "full"
  })
}, ii = [
  "неділю",
  "понеділок",
  "вівторок",
  "середу",
  "четвер",
  "п’ятницю",
  "суботу"
];
function ep(e) {
  const t = ii[e];
  switch (e) {
    case 0:
    case 3:
    case 5:
    case 6:
      return "'у минулу " + t + " о' p";
    case 1:
    case 2:
    case 4:
      return "'у минулий " + t + " о' p";
  }
}
function fl(e) {
  return "'у " + ii[e] + " о' p";
}
function tp(e) {
  const t = ii[e];
  switch (e) {
    case 0:
    case 3:
    case 5:
    case 6:
      return "'у наступну " + t + " о' p";
    case 1:
    case 2:
    case 4:
      return "'у наступний " + t + " о' p";
  }
}
const np = (e, t, n) => {
  const r = Wn(e), o = r.getDay();
  return z2(r, t, n) ? fl(o) : ep(o);
}, rp = (e, t, n) => {
  const r = Wn(e), o = r.getDay();
  return z2(r, t, n) ? fl(o) : tp(o);
}, op = {
  lastWeek: np,
  yesterday: "'вчора о' p",
  today: "'сьогодні о' p",
  tomorrow: "'завтра о' p",
  nextWeek: rp,
  other: "P"
}, ip = (e, t, n, r) => {
  const o = op[e];
  return typeof o == "function" ? o(t, n, r) : o;
}, ap = {
  narrow: ["до н.е.", "н.е."],
  abbreviated: ["до н. е.", "н. е."],
  wide: ["до нашої ери", "нашої ери"]
}, sp = {
  narrow: ["1", "2", "3", "4"],
  abbreviated: ["1-й кв.", "2-й кв.", "3-й кв.", "4-й кв."],
  wide: ["1-й квартал", "2-й квартал", "3-й квартал", "4-й квартал"]
}, cp = {
  // ДСТУ 3582:2013
  narrow: ["С", "Л", "Б", "К", "Т", "Ч", "Л", "С", "В", "Ж", "Л", "Г"],
  abbreviated: [
    "січ.",
    "лют.",
    "берез.",
    "квіт.",
    "трав.",
    "черв.",
    "лип.",
    "серп.",
    "верес.",
    "жовт.",
    "листоп.",
    "груд."
  ],
  wide: [
    "січень",
    "лютий",
    "березень",
    "квітень",
    "травень",
    "червень",
    "липень",
    "серпень",
    "вересень",
    "жовтень",
    "листопад",
    "грудень"
  ]
}, lp = {
  narrow: ["С", "Л", "Б", "К", "Т", "Ч", "Л", "С", "В", "Ж", "Л", "Г"],
  abbreviated: [
    "січ.",
    "лют.",
    "берез.",
    "квіт.",
    "трав.",
    "черв.",
    "лип.",
    "серп.",
    "верес.",
    "жовт.",
    "листоп.",
    "груд."
  ],
  wide: [
    "січня",
    "лютого",
    "березня",
    "квітня",
    "травня",
    "червня",
    "липня",
    "серпня",
    "вересня",
    "жовтня",
    "листопада",
    "грудня"
  ]
}, up = {
  narrow: ["Н", "П", "В", "С", "Ч", "П", "С"],
  short: ["нд", "пн", "вт", "ср", "чт", "пт", "сб"],
  abbreviated: ["нед", "пон", "вів", "сер", "чтв", "птн", "суб"],
  wide: [
    "неділя",
    "понеділок",
    "вівторок",
    "середа",
    "четвер",
    "п’ятниця",
    "субота"
  ]
}, dp = {
  narrow: {
    am: "ДП",
    pm: "ПП",
    midnight: "півн.",
    noon: "пол.",
    morning: "ранок",
    afternoon: "день",
    evening: "веч.",
    night: "ніч"
  },
  abbreviated: {
    am: "ДП",
    pm: "ПП",
    midnight: "півн.",
    noon: "пол.",
    morning: "ранок",
    afternoon: "день",
    evening: "веч.",
    night: "ніч"
  },
  wide: {
    am: "ДП",
    pm: "ПП",
    midnight: "північ",
    noon: "полудень",
    morning: "ранок",
    afternoon: "день",
    evening: "вечір",
    night: "ніч"
  }
}, fp = {
  narrow: {
    am: "ДП",
    pm: "ПП",
    midnight: "півн.",
    noon: "пол.",
    morning: "ранку",
    afternoon: "дня",
    evening: "веч.",
    night: "ночі"
  },
  abbreviated: {
    am: "ДП",
    pm: "ПП",
    midnight: "півн.",
    noon: "пол.",
    morning: "ранку",
    afternoon: "дня",
    evening: "веч.",
    night: "ночі"
  },
  wide: {
    am: "ДП",
    pm: "ПП",
    midnight: "північ",
    noon: "полудень",
    morning: "ранку",
    afternoon: "дня",
    evening: "веч.",
    night: "ночі"
  }
}, hp = (e, t) => {
  const n = String(t?.unit), r = Number(e);
  let o;
  return n === "date" ? r === 3 || r === 23 ? o = "-є" : o = "-е" : n === "minute" || n === "second" || n === "hour" ? o = "-а" : o = "-й", r + o;
}, pp = {
  ordinalNumber: hp,
  era: ue({
    values: ap,
    defaultWidth: "wide"
  }),
  quarter: ue({
    values: sp,
    defaultWidth: "wide",
    argumentCallback: (e) => e - 1
  }),
  month: ue({
    values: cp,
    defaultWidth: "wide",
    formattingValues: lp,
    defaultFormattingWidth: "wide"
  }),
  day: ue({
    values: up,
    defaultWidth: "wide"
  }),
  dayPeriod: ue({
    values: dp,
    defaultWidth: "any",
    formattingValues: fp,
    defaultFormattingWidth: "wide"
  })
}, mp = /^(\d+)(-?(е|й|є|а|я))?/i, gp = /\d+/i, vp = {
  narrow: /^((до )?н\.?\s?е\.?)/i,
  abbreviated: /^((до )?н\.?\s?е\.?)/i,
  wide: /^(до нашої ери|нашої ери|наша ера)/i
}, yp = {
  any: [/^д/i, /^н/i]
}, Cp = {
  narrow: /^[1234]/i,
  abbreviated: /^[1234](-?[иі]?й?)? кв.?/i,
  wide: /^[1234](-?[иі]?й?)? квартал/i
}, wp = {
  any: [/1/i, /2/i, /3/i, /4/i]
}, bp = {
  narrow: /^[слбктчвжг]/i,
  abbreviated: /^(січ|лют|бер(ез)?|квіт|трав|черв|лип|серп|вер(ес)?|жовт|лис(топ)?|груд)\.?/i,
  wide: /^(січень|січня|лютий|лютого|березень|березня|квітень|квітня|травень|травня|червня|червень|липень|липня|серпень|серпня|вересень|вересня|жовтень|жовтня|листопад[а]?|грудень|грудня)/i
}, xp = {
  narrow: [
    /^с/i,
    /^л/i,
    /^б/i,
    /^к/i,
    /^т/i,
    /^ч/i,
    /^л/i,
    /^с/i,
    /^в/i,
    /^ж/i,
    /^л/i,
    /^г/i
  ],
  any: [
    /^сі/i,
    /^лю/i,
    /^б/i,
    /^к/i,
    /^т/i,
    /^ч/i,
    /^лип/i,
    /^се/i,
    /^в/i,
    /^ж/i,
    /^лис/i,
    /^г/i
  ]
}, _p = {
  narrow: /^[нпвсч]/i,
  short: /^(нд|пн|вт|ср|чт|пт|сб)\.?/i,
  abbreviated: /^(нед|пон|вів|сер|че?тв|птн?|суб)\.?/i,
  wide: /^(неділ[яі]|понеділ[ок][ка]|вівтор[ок][ка]|серед[аи]|четвер(га)?|п\W*?ятниц[яі]|субот[аи])/i
}, Lp = {
  narrow: [/^н/i, /^п/i, /^в/i, /^с/i, /^ч/i, /^п/i, /^с/i],
  any: [/^н/i, /^п[он]/i, /^в/i, /^с[ер]/i, /^ч/i, /^п\W*?[ят]/i, /^с[уб]/i]
}, Sp = {
  narrow: /^([дп]п|півн\.?|пол\.?|ранок|ранку|день|дня|веч\.?|ніч|ночі)/i,
  abbreviated: /^([дп]п|півн\.?|пол\.?|ранок|ранку|день|дня|веч\.?|ніч|ночі)/i,
  wide: /^([дп]п|північ|полудень|ранок|ранку|день|дня|вечір|вечора|ніч|ночі)/i
}, Ep = {
  any: {
    am: /^дп/i,
    pm: /^пп/i,
    midnight: /^півн/i,
    noon: /^пол/i,
    morning: /^р/i,
    afternoon: /^д[ен]/i,
    evening: /^в/i,
    night: /^н/i
  }
}, Mp = {
  ordinalNumber: ln({
    matchPattern: mp,
    parsePattern: gp,
    valueCallback: (e) => parseInt(e, 10)
  }),
  era: de({
    matchPatterns: vp,
    defaultMatchWidth: "wide",
    parsePatterns: yp,
    defaultParseWidth: "any"
  }),
  quarter: de({
    matchPatterns: Cp,
    defaultMatchWidth: "wide",
    parsePatterns: wp,
    defaultParseWidth: "any",
    valueCallback: (e) => e + 1
  }),
  month: de({
    matchPatterns: bp,
    defaultMatchWidth: "wide",
    parsePatterns: xp,
    defaultParseWidth: "any"
  }),
  day: de({
    matchPatterns: _p,
    defaultMatchWidth: "wide",
    parsePatterns: Lp,
    defaultParseWidth: "any"
  }),
  dayPeriod: de({
    matchPatterns: Sp,
    defaultMatchWidth: "wide",
    parsePatterns: Ep,
    defaultParseWidth: "any"
  })
}, Ip = {
  code: "uk",
  formatDistance: qh,
  formatLong: Jh,
  formatRelative: ip,
  localize: pp,
  match: Mp,
  options: {
    weekStartsOn: 1,
    firstWeekContainsDate: 1
  }
}, Pp = {
  lessThanXSeconds: {
    one: "dưới 1 giây",
    other: "dưới {{count}} giây"
  },
  xSeconds: {
    one: "1 giây",
    other: "{{count}} giây"
  },
  halfAMinute: "nửa phút",
  lessThanXMinutes: {
    one: "dưới 1 phút",
    other: "dưới {{count}} phút"
  },
  xMinutes: {
    one: "1 phút",
    other: "{{count}} phút"
  },
  aboutXHours: {
    one: "khoảng 1 giờ",
    other: "khoảng {{count}} giờ"
  },
  xHours: {
    one: "1 giờ",
    other: "{{count}} giờ"
  },
  xDays: {
    one: "1 ngày",
    other: "{{count}} ngày"
  },
  aboutXWeeks: {
    one: "khoảng 1 tuần",
    other: "khoảng {{count}} tuần"
  },
  xWeeks: {
    one: "1 tuần",
    other: "{{count}} tuần"
  },
  aboutXMonths: {
    one: "khoảng 1 tháng",
    other: "khoảng {{count}} tháng"
  },
  xMonths: {
    one: "1 tháng",
    other: "{{count}} tháng"
  },
  aboutXYears: {
    one: "khoảng 1 năm",
    other: "khoảng {{count}} năm"
  },
  xYears: {
    one: "1 năm",
    other: "{{count}} năm"
  },
  overXYears: {
    one: "hơn 1 năm",
    other: "hơn {{count}} năm"
  },
  almostXYears: {
    one: "gần 1 năm",
    other: "gần {{count}} năm"
  }
}, kp = (e, t, n) => {
  let r;
  const o = Pp[e];
  return typeof o == "string" ? r = o : t === 1 ? r = o.one : r = o.other.replace("{{count}}", String(t)), n?.addSuffix ? n.comparison && n.comparison > 0 ? r + " nữa" : r + " trước" : r;
}, Tp = {
  // thứ Sáu, ngày 25 tháng 08 năm 2017
  full: "EEEE, 'ngày' d MMMM 'năm' y",
  // ngày 25 tháng 08 năm 2017
  long: "'ngày' d MMMM 'năm' y",
  // 25 thg 08 năm 2017
  medium: "d MMM 'năm' y",
  // 25/08/2017
  short: "dd/MM/y"
}, Hp = {
  full: "HH:mm:ss zzzz",
  long: "HH:mm:ss z",
  medium: "HH:mm:ss",
  short: "HH:mm"
}, Dp = {
  // thứ Sáu, ngày 25 tháng 08 năm 2017 23:25:59
  full: "{{date}} {{time}}",
  // ngày 25 tháng 08 năm 2017 23:25
  long: "{{date}} {{time}}",
  medium: "{{date}} {{time}}",
  short: "{{date}} {{time}}"
}, Ap = {
  date: Ne({
    formats: Tp,
    defaultWidth: "full"
  }),
  time: Ne({
    formats: Hp,
    defaultWidth: "full"
  }),
  dateTime: Ne({
    formats: Dp,
    defaultWidth: "full"
  })
}, Np = {
  lastWeek: "eeee 'tuần trước vào lúc' p",
  yesterday: "'hôm qua vào lúc' p",
  today: "'hôm nay vào lúc' p",
  tomorrow: "'ngày mai vào lúc' p",
  nextWeek: "eeee 'tới vào lúc' p",
  other: "P"
}, Rp = (e, t, n, r) => Np[e], Op = {
  narrow: ["TCN", "SCN"],
  abbreviated: ["trước CN", "sau CN"],
  wide: ["trước Công Nguyên", "sau Công Nguyên"]
}, Bp = {
  narrow: ["1", "2", "3", "4"],
  abbreviated: ["Q1", "Q2", "Q3", "Q4"],
  wide: ["Quý 1", "Quý 2", "Quý 3", "Quý 4"]
}, Fp = {
  narrow: ["1", "2", "3", "4"],
  abbreviated: ["Q1", "Q2", "Q3", "Q4"],
  // I notice many news outlet use this "quý II/2018"
  wide: ["quý I", "quý II", "quý III", "quý IV"]
}, Vp = {
  narrow: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"],
  abbreviated: [
    "Thg 1",
    "Thg 2",
    "Thg 3",
    "Thg 4",
    "Thg 5",
    "Thg 6",
    "Thg 7",
    "Thg 8",
    "Thg 9",
    "Thg 10",
    "Thg 11",
    "Thg 12"
  ],
  wide: [
    "Tháng Một",
    "Tháng Hai",
    "Tháng Ba",
    "Tháng Tư",
    "Tháng Năm",
    "Tháng Sáu",
    "Tháng Bảy",
    "Tháng Tám",
    "Tháng Chín",
    "Tháng Mười",
    "Tháng Mười Một",
    "Tháng Mười Hai"
  ]
}, $p = {
  narrow: [
    "01",
    "02",
    "03",
    "04",
    "05",
    "06",
    "07",
    "08",
    "09",
    "10",
    "11",
    "12"
  ],
  abbreviated: [
    "thg 1",
    "thg 2",
    "thg 3",
    "thg 4",
    "thg 5",
    "thg 6",
    "thg 7",
    "thg 8",
    "thg 9",
    "thg 10",
    "thg 11",
    "thg 12"
  ],
  wide: [
    "tháng 01",
    "tháng 02",
    "tháng 03",
    "tháng 04",
    "tháng 05",
    "tháng 06",
    "tháng 07",
    "tháng 08",
    "tháng 09",
    "tháng 10",
    "tháng 11",
    "tháng 12"
  ]
}, Wp = {
  narrow: ["CN", "T2", "T3", "T4", "T5", "T6", "T7"],
  short: ["CN", "Th 2", "Th 3", "Th 4", "Th 5", "Th 6", "Th 7"],
  abbreviated: ["CN", "Thứ 2", "Thứ 3", "Thứ 4", "Thứ 5", "Thứ 6", "Thứ 7"],
  wide: [
    "Chủ Nhật",
    "Thứ Hai",
    "Thứ Ba",
    "Thứ Tư",
    "Thứ Năm",
    "Thứ Sáu",
    "Thứ Bảy"
  ]
}, Zp = {
  // narrow date period is extremely rare in Vietnamese
  // I used abbreviated form for noon, morning and afternoon
  // which are regconizable by Vietnamese, others cannot be any shorter
  narrow: {
    am: "am",
    pm: "pm",
    midnight: "nửa đêm",
    noon: "tr",
    morning: "sg",
    afternoon: "ch",
    evening: "tối",
    night: "đêm"
  },
  abbreviated: {
    am: "AM",
    pm: "PM",
    midnight: "nửa đêm",
    noon: "trưa",
    morning: "sáng",
    afternoon: "chiều",
    evening: "tối",
    night: "đêm"
  },
  wide: {
    am: "SA",
    pm: "CH",
    midnight: "nửa đêm",
    noon: "trưa",
    morning: "sáng",
    afternoon: "chiều",
    evening: "tối",
    night: "đêm"
  }
}, zp = {
  narrow: {
    am: "am",
    pm: "pm",
    midnight: "nửa đêm",
    noon: "tr",
    morning: "sg",
    afternoon: "ch",
    evening: "tối",
    night: "đêm"
  },
  abbreviated: {
    am: "AM",
    pm: "PM",
    midnight: "nửa đêm",
    noon: "trưa",
    morning: "sáng",
    afternoon: "chiều",
    evening: "tối",
    night: "đêm"
  },
  wide: {
    am: "SA",
    pm: "CH",
    midnight: "nửa đêm",
    noon: "giữa trưa",
    morning: "vào buổi sáng",
    afternoon: "vào buổi chiều",
    evening: "vào buổi tối",
    night: "vào ban đêm"
  }
}, Up = (e, t) => {
  const n = Number(e), r = t?.unit;
  if (r === "quarter")
    switch (n) {
      case 1:
        return "I";
      case 2:
        return "II";
      case 3:
        return "III";
      case 4:
        return "IV";
    }
  else if (r === "day")
    switch (n) {
      case 1:
        return "thứ 2";
      // meaning 2nd day but it's the first day of the week :D
      case 2:
        return "thứ 3";
      // meaning 3rd day
      case 3:
        return "thứ 4";
      // meaning 4th day and so on
      case 4:
        return "thứ 5";
      case 5:
        return "thứ 6";
      case 6:
        return "thứ 7";
      case 7:
        return "chủ nhật";
    }
  else {
    if (r === "week")
      return n === 1 ? "thứ nhất" : "thứ " + n;
    if (r === "dayOfYear")
      return n === 1 ? "đầu tiên" : "thứ " + n;
  }
  return String(n);
}, Gp = {
  ordinalNumber: Up,
  era: ue({
    values: Op,
    defaultWidth: "wide"
  }),
  quarter: ue({
    values: Bp,
    defaultWidth: "wide",
    formattingValues: Fp,
    defaultFormattingWidth: "wide",
    argumentCallback: (e) => e - 1
  }),
  month: ue({
    values: Vp,
    defaultWidth: "wide",
    formattingValues: $p,
    defaultFormattingWidth: "wide"
  }),
  day: ue({
    values: Wp,
    defaultWidth: "wide"
  }),
  dayPeriod: ue({
    values: Zp,
    defaultWidth: "wide",
    formattingValues: zp,
    defaultFormattingWidth: "wide"
  })
}, jp = /^(\d+)/i, Kp = /\d+/i, qp = {
  narrow: /^(tcn|scn)/i,
  abbreviated: /^(trước CN|sau CN)/i,
  wide: /^(trước Công Nguyên|sau Công Nguyên)/i
}, Yp = {
  any: [/^t/i, /^s/i]
}, Xp = {
  narrow: /^([1234]|i{1,3}v?)/i,
  abbreviated: /^q([1234]|i{1,3}v?)/i,
  wide: /^quý ([1234]|i{1,3}v?)/i
}, Qp = {
  any: [/(1|i)$/i, /(2|ii)$/i, /(3|iii)$/i, /(4|iv)$/i]
}, Jp = {
  // month number may contain leading 0, 'thg' prefix may have space, underscore or empty before number
  // note the order of '1' since it is a sub-string of '10', so must be lower priority
  narrow: /^(0?[2-9]|10|11|12|0?1)/i,
  // note the order of 'thg 1' since it is sub-string of 'thg 10', so must be lower priority
  abbreviated: /^thg[ _]?(0?[1-9](?!\d)|10|11|12)/i,
  // note the order of 'Mười' since it is sub-string of Mười Một, so must be lower priority
  wide: /^tháng ?(Một|Hai|Ba|Tư|Năm|Sáu|Bảy|Tám|Chín|Mười|Mười ?Một|Mười ?Hai|0?[1-9](?!\d)|10|11|12)/i
}, em = {
  narrow: [
    /0?1$/i,
    /0?2/i,
    /3/,
    /4/,
    /5/,
    /6/,
    /7/,
    /8/,
    /9/,
    /10/,
    /11/,
    /12/
  ],
  abbreviated: [
    /^thg[ _]?0?1(?!\d)/i,
    /^thg[ _]?0?2/i,
    /^thg[ _]?0?3/i,
    /^thg[ _]?0?4/i,
    /^thg[ _]?0?5/i,
    /^thg[ _]?0?6/i,
    /^thg[ _]?0?7/i,
    /^thg[ _]?0?8/i,
    /^thg[ _]?0?9/i,
    /^thg[ _]?10/i,
    /^thg[ _]?11/i,
    /^thg[ _]?12/i
  ],
  wide: [
    /^tháng ?(Một|0?1(?!\d))/i,
    /^tháng ?(Hai|0?2)/i,
    /^tháng ?(Ba|0?3)/i,
    /^tháng ?(Tư|0?4)/i,
    /^tháng ?(Năm|0?5)/i,
    /^tháng ?(Sáu|0?6)/i,
    /^tháng ?(Bảy|0?7)/i,
    /^tháng ?(Tám|0?8)/i,
    /^tháng ?(Chín|0?9)/i,
    /^tháng ?(Mười|10)/i,
    /^tháng ?(Mười ?Một|11)/i,
    /^tháng ?(Mười ?Hai|12)/i
  ]
}, tm = {
  narrow: /^(CN|T2|T3|T4|T5|T6|T7)/i,
  short: /^(CN|Th ?2|Th ?3|Th ?4|Th ?5|Th ?6|Th ?7)/i,
  abbreviated: /^(CN|Th ?2|Th ?3|Th ?4|Th ?5|Th ?6|Th ?7)/i,
  wide: /^(Chủ ?Nhật|Chúa ?Nhật|thứ ?Hai|thứ ?Ba|thứ ?Tư|thứ ?Năm|thứ ?Sáu|thứ ?Bảy)/i
}, nm = {
  narrow: [/CN/i, /2/i, /3/i, /4/i, /5/i, /6/i, /7/i],
  short: [/CN/i, /2/i, /3/i, /4/i, /5/i, /6/i, /7/i],
  abbreviated: [/CN/i, /2/i, /3/i, /4/i, /5/i, /6/i, /7/i],
  wide: [/(Chủ|Chúa) ?Nhật/i, /Hai/i, /Ba/i, /Tư/i, /Năm/i, /Sáu/i, /Bảy/i]
}, rm = {
  narrow: /^(a|p|nửa đêm|trưa|(giờ) (sáng|chiều|tối|đêm))/i,
  abbreviated: /^(am|pm|nửa đêm|trưa|(giờ) (sáng|chiều|tối|đêm))/i,
  wide: /^(ch[^i]*|sa|nửa đêm|trưa|(giờ) (sáng|chiều|tối|đêm))/i
}, om = {
  any: {
    am: /^(a|sa)/i,
    pm: /^(p|ch[^i]*)/i,
    midnight: /nửa đêm/i,
    noon: /trưa/i,
    morning: /sáng/i,
    afternoon: /chiều/i,
    evening: /tối/i,
    night: /^đêm/i
  }
}, im = {
  ordinalNumber: ln({
    matchPattern: jp,
    parsePattern: Kp,
    valueCallback: (e) => parseInt(e, 10)
  }),
  era: de({
    matchPatterns: qp,
    defaultMatchWidth: "wide",
    parsePatterns: Yp,
    defaultParseWidth: "any"
  }),
  quarter: de({
    matchPatterns: Xp,
    defaultMatchWidth: "wide",
    parsePatterns: Qp,
    defaultParseWidth: "any",
    valueCallback: (e) => e + 1
  }),
  month: de({
    matchPatterns: Jp,
    defaultMatchWidth: "wide",
    parsePatterns: em,
    defaultParseWidth: "wide"
  }),
  day: de({
    matchPatterns: tm,
    defaultMatchWidth: "wide",
    parsePatterns: nm,
    defaultParseWidth: "wide"
  }),
  dayPeriod: de({
    matchPatterns: rm,
    defaultMatchWidth: "wide",
    parsePatterns: om,
    defaultParseWidth: "any"
  })
}, am = {
  code: "vi",
  formatDistance: kp,
  formatLong: Ap,
  formatRelative: Rp,
  localize: Gp,
  match: im,
  options: {
    weekStartsOn: 1,
    firstWeekContainsDate: 1
  }
}, IM = window.navigator.userAgent.includes("Safari") && !window.navigator.userAgent.includes("Chrome"), sm = Intl && Intl.RelativeTimeFormat, PM = 1e-5, hl = 4, pl = 2, U2 = 5, cm = 9, ms = {
  en: ri,
  es: qf,
  uk: Ip,
  tr: Gh,
  nl: e7,
  ru: gh,
  pl: O7,
  vi: am,
  fr: S8,
  az: yf
}, lm = sl(), Zn = n9({
  locale: "en-US",
  messages: {
    "components.transaction_status": "Success"
  }
}, lm), Ut = (e, {
  precision: t,
  notation: n,
  compactDisplay: r
} = {}) => Zn.formatNumber(e, {
  minimumFractionDigits: t || 0,
  maximumFractionDigits: t || 0,
  notation: n,
  compactDisplay: r
}), um = [
  "",
  "k",
  //Thousand
  "M",
  //Million
  "B",
  //Billion
  "T",
  //Trillion
  "e15",
  //Quadrillion
  "e18",
  //Quintillion
  "e21",
  //Sextillion
  "e24",
  //Septillion
  "e27",
  //Octillion
  "e30",
  //Nonillion
  "e33",
  //Decillion
  "e36",
  //Undecillion
  "e39",
  //Duodecillion
  "e42",
  //Tredecillion
  "e45",
  //Quattuordecillion
  "e48",
  //Quindecillion
  "e51",
  //Sexdecillion
  "e54",
  //Septendecillion
  "e57",
  //Octodecillion
  "e60",
  //Novemdecillion
  "e63",
  //Vigintillion
  "e66",
  //Unvigintillion
  "e69",
  //Duovigintillion
  "e72",
  //Trevigintillion
  "e75",
  //Quattuorvigintillion
  "e78",
  //Quinvigintillion
  "e81",
  //Sexvigintillion
  "e84",
  //Septenvigintillion
  "e87",
  //Octovigintillion
  "e90",
  //Novemvigintillion
  "e93",
  //Trigintillion
  "e96",
  //Untrigintillion
  "e99",
  //Duotrigintillion
  "e101",
  //Googol
  "e104"
  //Tretrigintillion
], dm = (e) => {
  const t = Math.log10(Math.abs(e)) / 3 | 0;
  if ([0, 1, 2].includes(t))
    return Ut(e, {
      precision: U2
    });
  const r = um[t], o = Math.pow(10, t * 3);
  return (e / o).toFixed(5) + r;
}, fm = (e, t, {
  precision: n
} = {}) => Zn.formatNumber(e, {
  style: "currency",
  currency: t,
  minimumFractionDigits: n,
  maximumFractionDigits: n
}), kM = (e, {
  precision: t
} = {}) => e.toFixed(t || 2), hm = (e, t = "en") => {
  const n = new Date(e);
  return `${new Intl.DateTimeFormat(t, {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "numeric",
    second: "numeric",
    timeZoneName: "short"
  }).format(n)}`;
}, pm = {
  lessThanXSeconds: "second",
  xSeconds: "second",
  lessThanXMinutes: "minute",
  xMinutes: "minute",
  xHours: "hour",
  xDays: "day",
  xMonths: "month",
  xYears: "year"
}, mm = (e, t, n) => {
  n = n || {};
  const r = n.locale.code || "en";
  return new Intl.RelativeTimeFormat(r, {
    style: "short"
  }).format(-t, pm[e]).replace(".", "");
}, ml = (e, t = "en") => {
  const n = new Date(e), r = t.split("-")[0], o = r !== "az" && sm;
  return `${F9(n, {
    addSuffix: !0,
    locale: {
      ...ms[t] ?? ms[r] ?? ri,
      ...o && {
        code: t,
        formatDistance: mm
      }
    },
    roundingMethod: "floor"
  })}`;
}, TM = (e) => {
  const t = new Date(e);
  return `${Zn.formatDate(t, {
    month: "short",
    day: "numeric",
    year: "numeric"
  })}, ${Zn.formatTime(t, {
    hour: "numeric",
    minute: "numeric"
  })}`;
}, HM = (e) => {
  const t = new Date(e);
  return `${Zn.formatDate(t, {
    month: "short",
    day: "numeric",
    year: "numeric",
    weekday: "long"
  })}`;
}, DM = (e) => {
  const t = new Date(e);
  return `${Zn.formatDate(t, {
    month: "short",
    day: "numeric"
  })}`;
}, AM = (e) => {
  const t = new Date(e);
  return `${Zn.formatDate(t, {
    month: "short",
    year: "numeric"
  })}`;
};
var gm = /* @__PURE__ */ ((e) => (e.default = "default", e.big = "big", e))(gm || {}), Ae = /* @__PURE__ */ ((e) => (e[e.FULL = 0] = "FULL", e[e.TINY = 5] = "TINY", e[e.LITTLE = 10] = "LITTLE", e[e.SMALL = 15] = "SMALL", e[e.MEDIUM = 20] = "MEDIUM", e[e.LARGE = 25] = "LARGE", e))(Ae || {});
const vm = (e, t = 5) => {
  const n = e.length;
  if (n <= t)
    return e;
  const r = e.substring(0, t), o = e.substring(n - t);
  return `${r}...${o}`;
}, Ot = (e, t = 5) => {
  const [r, o] = e.split("-"), i = r.length;
  if (t === 0 || i <= 13)
    return e;
  const a = vm(r, t);
  return o ? `${a}-${o}` : `${a}`;
}, NM = (e) => V9(e, {}), RM = (e) => `${Ut(e, {
  notation: "compact",
  compactDisplay: "short"
})}`, OM = (e) => Ut(e, {
  precision: 4
}), gl = (e, t) => e && e.length > t ? e.substring(0, t - 1) + "..." : e, To = (e, t = 15) => {
  const [n, r] = e.split(/(.cspr)$/), o = 13, i = n.length;
  if (i === 0 || i <= o)
    return e;
  const a = n.substring(0, t), s = n.substring(i - t);
  return `${a}...${s}${r}`;
}, ym = 24, Ho = ({
  hash: e,
  href: t = "./",
  csprName: n,
  hashLength: r = void 0,
  minified: o = !0,
  align: i = "center"
}) => {
  const a = n || e || "", s = n && r === Ae.TINY ? gl(n, ym) : n, l = e ? Ot(e, r) : null;
  return /* @__PURE__ */ R(j, { itemsSpacing: 4, align: i, children: [
    /* @__PURE__ */ d(ct, { color: "primaryBlue", href: t, children: s || l }),
    /* @__PURE__ */ d(Sr, { value: a, minified: o })
  ] });
}, Cm = (e) => Ie({
  0: 7.8,
  1: 10,
  1.6: 16,
  2: 23,
  3: 35,
  4: 45,
  5: 55
}, e), wm = T("div").withConfig({
  displayName: "truncate-box__StyledTruncateBox",
  componentId: "sc-17n13k-0"
})(({
  size: e = 2,
  lineHeight: t
}) => ({
  display: "inline-block",
  whiteSpace: "nowrap",
  overflow: "hidden",
  textOverflow: "ellipsis",
  width: "100%",
  maxWidth: `${Cm(e)}em`,
  // fix for Tooltip over Truncated Text in Safari
  "&:after": {
    content: "''",
    display: "block"
  },
  lineHeight: t ? Ie({
    sm: "1.5rem",
    xs: "1.25rem"
  }, t) : "unset"
})), Er = Le.forwardRef((e, t) => /* @__PURE__ */ d(wm, { ref: t, ...e })), bm = T(C2).withConfig({
  displayName: "caption-text__StyledText",
  componentId: "sc-39xfy6-0"
})(({
  theme: e,
  size: t = 2
}) => ({
  fontWeight: Ie({
    1: e.typography.fontWeight.medium,
    2: e.typography.fontWeight.regular
  }, t),
  fontSize: "0.688rem",
  lineHeight: Ie({
    1: "1.25rem",
    2: "1rem"
  }, t)
}));
function mn(e) {
  return /* @__PURE__ */ d(bm, { ...e });
}
function Zt(...e) {
}
function vl(e, t) {
  return xm(e) ? e(_m(t) ? t() : t) : e;
}
function xm(e) {
  return typeof e == "function";
}
function _m(e) {
  return typeof e == "function";
}
function Gt(e, t) {
  return typeof Object.hasOwn == "function" ? Object.hasOwn(e, t) : Object.prototype.hasOwnProperty.call(e, t);
}
function lt(...e) {
  return (...t) => {
    for (const n of e) typeof n == "function" && n(...t);
  };
}
function Lm(e, t) {
  const n = { ...e };
  for (const r of t) Gt(n, r) && delete n[r];
  return n;
}
function Sm(e, t) {
  const n = {};
  for (const r of t) Gt(e, r) && (n[r] = e[r]);
  return n;
}
function Em(e) {
  return e;
}
function Mm(e = Zt) {
  let t = requestAnimationFrame(() => {
    t = requestAnimationFrame(e);
  });
  return () => cancelAnimationFrame(t);
}
function Xn(e, t) {
  if (!e)
    throw typeof t != "string" ? new Error("Invariant failed") : new Error(t);
}
function yl(e) {
  return Object.keys(e);
}
function er(e, ...t) {
  const n = typeof e == "function" ? e(...t) : e;
  return n == null ? !1 : !n;
}
function Cl(e) {
  return e.disabled || e["aria-disabled"] === !0 || e["aria-disabled"] === "true";
}
function gs(e) {
  return e.getAttribute("aria-disabled") === "true" || "disabled" in e && e.disabled === !0;
}
function ai(e) {
  const t = {};
  for (const n in e)
    Gt(e, n) && n !== "__proto__" && e[n] !== void 0 && (t[n] = e[n]);
  return t;
}
function tt(...e) {
  for (const t of e) if (t !== void 0) return t;
}
const Qn = Im();
function Im() {
  return typeof window < "u" && !!window.document?.createElement;
}
function wl(e, t) {
  let n = e;
  for (; n; ) {
    const r = Object.getOwnPropertyDescriptor(n, t);
    if (r?.get) return r.get;
    n = Object.getPrototypeOf(n);
  }
}
const vs = Qn ? wl(Object.getPrototypeOf(window.document), "nodeType") : void 0, ys = Qn ? wl(Object.getPrototypeOf(window.document), "activeElement") : void 0;
function Do(e) {
  return e ? e.window === e : !1;
}
function Cs(e) {
  if (!e) return !1;
  if (!vs) return e.nodeType === 9;
  try {
    return vs.call(e) === 9;
  } catch {
    return !1;
  }
}
function Pm(e, t) {
  try {
    return e.document === t;
  } catch {
    return !1;
  }
}
function Be(e) {
  if (!e) return document;
  if (Cs(e)) return e;
  if (Do(e)) return e.document;
  const t = e.ownerDocument;
  return Cs(t) ? t : document;
}
function Pt(e) {
  if (!e) return self;
  if (Do(e)) return e;
  const t = Be(e), { defaultView: n } = t;
  return Do(n) && Pm(n, t) ? n : window;
}
function jt(e, { frame: t = !0, activeDescendant: n = !1 } = {}) {
  const r = Be(e), o = ys ? ys.call(r) : r.activeElement;
  if (!o?.nodeName) return null;
  if (t && kn(o) && o.contentDocument?.body) return jt(o.contentDocument.body, {
    frame: t,
    activeDescendant: n
  });
  if (n) {
    const i = o.getAttribute("aria-activedescendant");
    if (i) {
      const a = Be(o).getElementById(i);
      if (a) return a;
    }
  }
  return o;
}
function Oe(e, t) {
  return e === t || e.contains(t);
}
function vt(e) {
  return e?.nodeType === 1;
}
function tr(e) {
  return typeof e?.nodeType == "number";
}
function kn(e) {
  return e.tagName === "IFRAME";
}
function km(e) {
  const t = e.tagName.toLowerCase();
  return t === "button" ? !0 : t === "input" && e.type ? Tm.indexOf(e.type) !== -1 : !1;
}
const Tm = [
  "button",
  "color",
  "file",
  "image",
  "reset",
  "submit"
];
function Hm(e) {
  if (typeof e.checkVisibility == "function") return e.checkVisibility();
  const t = e;
  return t.offsetWidth > 0 || t.offsetHeight > 0 || e.getClientRects().length > 0;
}
function Dm() {
  return Qn && !!navigator.maxTouchPoints;
}
function si() {
  return Qn ? /mac|iphone|ipad|ipod/i.test(navigator.platform) : !1;
}
function bl() {
  return Qn && si() && /apple/i.test(navigator.vendor);
}
function Am() {
  return Qn && navigator.platform.startsWith("Mac") && !Dm();
}
function ws(e) {
  return e.target === e.currentTarget;
}
function xl(e) {
  if (!vt(e)) return !1;
  const t = e, n = t.tagName.toLowerCase();
  return n === "a" || n === "button" && t.type === "submit" || n === "input" && t.type === "submit";
}
function Nm(e) {
  const t = si();
  return t && !e.metaKey || !t && !e.ctrlKey ? !1 : xl(e.currentTarget);
}
function Rm(e) {
  return e.altKey ? xl(e.currentTarget) : !1;
}
function _l(e, t) {
  const n = t || e.currentTarget, r = e.relatedTarget;
  return !tr(r) || !Oe(n, r);
}
function bs(e, t, n, r) {
  const i = ((s) => {
    const l = requestAnimationFrame(s);
    return () => cancelAnimationFrame(l);
  })(() => {
    e.removeEventListener(t, a, !0), n();
  }), a = () => {
    i(), n();
  };
  return e.addEventListener(t, a, {
    once: !0,
    capture: !0
  }), () => {
    i(), e.removeEventListener(t, a, !0);
  };
}
function ze(e, t, n, r = window) {
  const o = [];
  try {
    r.document.addEventListener(e, t, n);
    for (const a of Array.from(r.frames)) o.push(ze(e, t, n, a));
  } catch {
  }
  return () => {
    try {
      r.document.removeEventListener(e, t, n);
    } catch {
    }
    for (const a of o) a();
  };
}
const Mr = "input:not([type='hidden']):not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href], button:not([disabled]), [tabindex], summary, iframe, object, embed, area[href], audio[controls], video[controls], [contenteditable]:not([contenteditable='false'])";
function Om(e) {
  return Number.parseInt(e.getAttribute("tabindex") || "0", 10) < 0;
}
function Mt(e) {
  return !(!e.matches(Mr) || !Hm(e) || e.closest("[inert]"));
}
function d2(e) {
  if (!Mt(e) || Om(e)) return !1;
  if (!("form" in e) || !e.form || e.checked || e.type !== "radio") return !0;
  const t = e.form.elements.namedItem(e.name);
  if (!t || !("length" in t)) return !0;
  const n = jt(e);
  return !n || n === e || !("form" in n) || n.form !== e.form || !("name" in n) || n.name !== e.name;
}
function ci(e, t) {
  const n = Array.from(e.querySelectorAll(Mr));
  t && n.unshift(e);
  const r = n.filter(Mt);
  return r.forEach((o, i) => {
    if (!kn(o)) return;
    const a = o.contentDocument?.body;
    a && r.splice(i, 1, ...ci(a));
  }), r;
}
function Bm(e, t) {
  const [n] = ci(e, t);
  return n || null;
}
function li(e, t, n) {
  const r = Array.from(e.querySelectorAll(Mr)).filter(d2);
  return t && d2(e) && r.unshift(e), r.forEach((o, i) => {
    if (!kn(o)) return;
    const a = o.contentDocument?.body;
    if (!a) return;
    const s = li(a, !1, n);
    r.splice(i, 1, ...s);
  }), r.length, r;
}
function Ao(e, t, n) {
  if (t && d2(e)) {
    if (!kn(e)) return e;
    const o = e.contentDocument?.body;
    if (!o) return e;
    const i = Ao(o, !1, n);
    if (i) return i;
  }
  const r = e.querySelectorAll(Mr);
  for (const o of r)
    if (d2(o)) {
      if (kn(o)) {
        const i = o.contentDocument?.body;
        if (!i) return o;
        const a = Ao(i, !1, n);
        if (a) return a;
        continue;
      }
      return o;
    }
  return n ? Bm(e) : null;
}
function Ll({ container: e, includeContainer: t, reverse: n, fallbackToEdge: r, fallbackToFocusable: o }) {
  const i = jt(e), a = ci(e, t);
  n && a.reverse();
  const s = a.indexOf(i), l = a.slice(s + 1);
  return l.find(d2) || (r ? a.find(d2) : null) || (o ? l[0] : null) || null;
}
function Fm(e, t, n, r) {
  return Ll({
    container: e,
    includeContainer: t,
    fallbackToEdge: n,
    fallbackToFocusable: r
  });
}
function to(e, t) {
  return Fm(document.body, !1, e, t);
}
function Vm(e, t, n, r) {
  return Ll({
    container: e,
    includeContainer: t,
    reverse: !0,
    fallbackToEdge: n,
    fallbackToFocusable: r
  });
}
function xs(e, t) {
  return Vm(document.body, !1, e, t);
}
function Sl(e) {
  const t = jt(e);
  if (!t) return !1;
  if (t === e) return !0;
  const n = t.getAttribute("aria-activedescendant");
  return n ? n === e.id : !1;
}
function ui(e) {
  const t = jt(e);
  if (!t) return !1;
  if (Oe(e, t)) return !0;
  const n = t.getAttribute("aria-activedescendant");
  return !n || !("id" in e) ? !1 : n === e.id ? !0 : !!e.querySelector(`#${CSS.escape(n)}`);
}
function $m(e) {
  const t = e.getAttribute("tabindex") ?? "";
  e.setAttribute("data-tabindex", t), e.setAttribute("tabindex", "-1");
}
function _s(e, t) {
  const n = li(e, t);
  for (const r of n) $m(r);
}
function No(e) {
  const t = e.querySelectorAll("[data-tabindex]"), n = (o) => {
    const i = o.getAttribute("data-tabindex");
    o.removeAttribute("data-tabindex"), i ? o.setAttribute("tabindex", i) : o.removeAttribute("tabindex");
  };
  e.hasAttribute("data-tabindex") && n(e);
  for (const o of t) n(o);
  const r = Array.from(e.querySelectorAll("iframe"));
  kn(e) && r.unshift(e);
  for (const o of r) {
    const i = o.contentDocument?.body;
    i && No(i);
  }
}
function El(e) {
  return async () => {
    const t = await e?.();
    return El(async () => (await t?.(), e));
  };
}
Wm();
function Wm({ limit: e = 100 } = {}) {
  const t = [];
  let n = [], r = null;
  const o = () => t.length > 0, i = () => n.length > 0;
  return {
    canUndo: o,
    canRedo: i,
    undo: async () => {
      o() && (r = null, n.push(await t.pop()?.()));
    },
    redo: async () => {
      i() && (r = null, t.push(await n.pop()?.()));
    },
    execute: async (c, u) => {
      if (!c) return;
      const f = u === r;
      r = u ?? null;
      const h = f ? Math.max(0, t.length - 1) : t.length, p = await c();
      if (!p) return;
      n = [];
      const v = t[h];
      for (t[h] = El(async () => {
        await p?.();
        const g = await v?.();
        return async () => {
          await g?.(), await c?.();
        };
      }); t.length > e; ) t.shift();
    }
  };
}
function nr(e, t) {
  if (typeof e == "function") {
    const n = e(t);
    if (typeof n == "function") return n;
  } else e && (e.current = t);
}
function Zm(e) {
  return !e || !Xo(e) ? !1 : "ref" in e.props || "ref" in e;
}
function zm(e) {
  return Zm(e) ? { ...e.props }.ref || e.ref : null;
}
function Um(e, t) {
  const n = { ...e };
  for (const r in t) {
    if (!Gt(t, r) || r === "__proto__") continue;
    if (r === "className") {
      const i = "className", a = e[i], s = t[i];
      a && s ? n[i] = `${a} ${s}` : n[i] = s || a;
      continue;
    }
    if (r === "style") {
      const i = "style";
      n[i] = e[i] ? {
        ...e[i],
        ...t[i]
      } : t[i];
      continue;
    }
    const o = t[r];
    if (o !== void 0) {
      if (r.startsWith("on")) {
        if (typeof o != "function") continue;
        const i = e[r];
        if (typeof i == "function") {
          n[r] = (...a) => {
            o(...a), i(...a);
          };
          continue;
        }
      }
      n[r] = o;
    }
  }
  return n;
}
const Ml = { ...pe }, Il = Ml.useId, Gm = Ml.useInsertionEffect ?? ((e) => e()), me = Qn ? Yd : ie;
function jm(e) {
  const [t] = ve(e);
  return t;
}
function G2(e) {
  const t = ne(e);
  return me(() => {
    t.current = e;
  }), t;
}
function Me(e) {
  const t = ne(() => {
    throw new Error("Cannot call an event handler while rendering.");
  });
  return Gm(() => {
    t.current = e;
  }), le((...n) => t.current?.(...n), []);
}
function wn(...e) {
  return zt(() => {
    if (e.some(Boolean))
      return (t) => {
        const n = [];
        for (const r of e) {
          if (!r) continue;
          const o = nr(r, t);
          n.push({
            ref: r,
            cleanup: typeof o == "function" ? o : void 0
          });
        }
        if (n.some((r) => r.cleanup))
          return () => {
            for (const { ref: r, cleanup: o } of n) o ? o() : nr(r, null);
          };
      };
  }, e);
}
function Km(e) {
  const [t, n] = ve(e);
  return me(() => {
    if (e || t) return;
    const r = Math.random().toString(36).slice(2, 8);
    n(`id-${r}`);
  }, [e, t]), e || t;
}
function qm(e) {
  const t = Il();
  return e || t;
}
const Ym = Il ? qm : Km;
function Pl(e) {
  return Ym(e);
}
function Xm(e, t, n) {
  const r = jm(n), [o, i] = ve(r);
  return ie(() => {
    const a = e && "current" in e ? e.current : e;
    if (!a) return;
    const s = () => {
      const c = a.getAttribute(t);
      i(c ?? r);
    }, l = new MutationObserver(s);
    return l.observe(a, { attributeFilter: [t] }), s(), () => l.disconnect();
  }, [
    e,
    t,
    r
  ]), o;
}
function kl(e, t) {
  const n = ne(!1);
  ie(() => {
    if (n.current) return e();
    n.current = !0;
  }, t), ie(() => () => {
    n.current = !1;
  }, []);
}
function Qm() {
  return kc(() => [], []);
}
function Qt(e) {
  return Me(typeof e == "function" ? e : () => e);
}
function Nt(e, t, n = []) {
  const r = le((o) => (e.wrapElement && (o = e.wrapElement(o)), t(o)), [...n, e.wrapElement]);
  return {
    ...e,
    wrapElement: r
  };
}
function di(e = !1, t) {
  const [n, r] = ve(null);
  return {
    portalRef: wn(r, t),
    portalNode: n,
    domReady: !e || n
  };
}
function Jm(e, t, n) {
  const r = e.onLoadedMetadataCapture, o = zt(() => Object.assign(Zt.bind(null), r, ...n !== void 0 ? [{ [t]: n }] : []), [
    r,
    t,
    n
  ]);
  return [r?.[t], { onLoadedMetadataCapture: o }];
}
let Ls = !1;
function Tl() {
  return ie(() => {
    Ls || (ze("mousemove", tg, !0), ze("mousedown", x0, !0), ze("mouseup", x0, !0), ze("keydown", x0, !0), ze("scroll", x0, !0), Ls = !0);
  }, []), Me(() => fi);
}
let fi = !1, Ss = 0, Es = 0;
function eg(e) {
  const t = e.movementX || e.screenX - Ss, n = e.movementY || e.screenY - Es;
  return Ss = e.screenX, Es = e.screenY, t || n || process.env.NODE_ENV === "test";
}
function tg(e) {
  eg(e) && (fi = !0);
}
function x0() {
  fi = !1;
}
function nt(e) {
  const t = pe.forwardRef((n, r) => e(ai({
    ...n,
    ref: r
  })));
  return t.displayName = e.displayName || e.name, t;
}
function Tt(e, t) {
  const { wrapElement: n, render: r, ...o } = t, i = wn(t.ref, zm(r));
  let a;
  if (pe.isValidElement(r)) {
    const s = {
      ...r.props,
      ref: i
    };
    a = pe.cloneElement(r, Um(o, s));
  } else r ? a = r(o) : a = /* @__PURE__ */ d(e, { ...o });
  return n ? n(a) : a;
}
function Ht(e) {
  const t = (n = {}) => e(n);
  return t.displayName = e.name, t;
}
function e0(e = [], t = []) {
  const n = pe.createContext(void 0), r = pe.createContext(void 0), o = () => pe.useContext(n), i = (c = !1) => {
    const u = pe.useContext(r), f = o();
    return c ? u : u || f;
  }, a = () => {
    const c = pe.useContext(r), u = o();
    if (!(c && c === u))
      return u;
  }, s = (c) => e.reduceRight((u, f) => /* @__PURE__ */ d(f, {
    ...c,
    children: u
  }), /* @__PURE__ */ d(n.Provider, { ...c }));
  return {
    context: n,
    scopedContext: r,
    useContext: o,
    useScopedContext: i,
    useProviderContext: a,
    ContextProvider: s,
    ScopedContextProvider: (c) => /* @__PURE__ */ d(s, {
      ...c,
      children: t.reduceRight((u, f) => /* @__PURE__ */ d(f, {
        ...c,
        children: u
      }), /* @__PURE__ */ d(r.Provider, { ...c }))
    })
  };
}
function b2(e, t) {
  const n = e.__unstableInternals;
  return Xn(n, "Invalid store"), n[t];
}
function Hl(e, t) {
  if (!e) return !0;
  for (const n of e) if (t instanceof Set) {
    if (t.has(n)) return !0;
  } else if (B2(n, t)) return !0;
  return !1;
}
function B2(e, t) {
  return e === t || e !== e && t !== t;
}
function Dl(e, t, n, r) {
  let o;
  for (const i of yl(t))
    B2(t[i], n[i]) || r !== void 0 && Hl([i], r) || (o ??= { ...e }, o[i] = t[i]);
  return o;
}
const Ms = 100;
function ng(e, t, n) {
  if (t)
    for (const r of t) {
      let o = e.get(r);
      o || (o = /* @__PURE__ */ new Set(), e.set(r, o)), o.add(n);
    }
}
function rg(e, t, n) {
  if (e && t)
    for (const r of t) {
      const o = e.get(r);
      o && (o.delete(n), o.size || e.delete(r));
    }
}
function Al(e) {
  const t = /* @__PURE__ */ new Set(), n = e.currentListener;
  if (!n) return t;
  for (const r of e.keyedListeners)
    if (t.add(r), r === n) return t;
  return t.clear(), t.add(n), t;
}
function rr(e) {
  e.notifiedListeners ??= Al(e);
}
function hi(e, t) {
  if (!e.currentListener) return !1;
  let n = !1;
  for (const o of e.keyedListeners) {
    if (o === e.currentListener) {
      n = !0;
      continue;
    }
    if (n && o === t)
      return !1;
  }
  let r = !1;
  for (const o of e.group.listeners) {
    if (o === e.currentListener) return r;
    o === t && (r = !0);
  }
  return !1;
}
function no(e, t, n) {
  for (const r of e)
    if (r.group === t && !r.recovering && !(n && !r.keyedListeners.has(n))) {
      rr(r);
      for (const o of r.group.listeners) {
        if (o === r.currentListener) break;
        hi(r, o) && r.notifiedListeners?.add(o);
      }
    }
}
function og(e, t, n) {
  for (const r of e)
    r.group === t && (r.recovering || hi(r, n) && (rr(r), r.notifiedListeners?.add(n)));
}
function ig({ fastPathFrames: e, group: t, keys: n, listener: r }) {
  const o = t.listeners.has(r);
  for (const i of e)
    i.group === t && (i.recovering || n.includes(i.updatedKey) && (hi(i, r) ? (rr(i), i.notifiedListeners?.add(r)) : o && (rr(i), i.recoverToLive = !0)));
}
function ag(e, t, n) {
  for (const r of e)
    r.group === t && r.notifiedListeners?.delete(n);
}
function sg({ fastPathFrames: e, group: t, keys: n, listener: r }) {
  for (const o of e)
    o.group === t && (o.recovering || n.includes(o.updatedKey) && o.keyedListeners.add(r));
}
function cg(e, t) {
  if (!e.disposables.size) return;
  const n = e.disposables.get(t);
  n && (e.disposables.delete(t), n());
}
function Nl(e, t, n) {
  const r = e.disposables.get(t);
  if (!r) {
    e.disposables.set(t, n);
    return;
  }
  e.disposables.set(t, () => {
    r(), n();
  });
}
function Rl(e, t, n, r, o, i) {
  if (e.suspendCounts?.has(t)) return;
  const { disposables: a } = e, s = a.size ? a.get(t) : void 0;
  if (s) {
    a.delete(t);
    const c = n;
    s(), n = o?.() ?? n, n !== c && (r = Dl(r, n, c, i) ?? r);
  }
  const l = t(n, r);
  l && Nl(e, t, l);
}
function Is({ group: e, getState: t, prevState: n, updatedKey: r, notifiedListeners: o }) {
  const i = e.allKeysListeners;
  for (const a of e.listeners)
    o?.has(a) || !i?.has(a) && !Hl(e.listenerKeys.get(a), r) || (o?.add(a), Rl(e, a, t(), n, t, r));
}
function gn(e, ...t) {
  let n = e, r = n, o = Zt, i = !1, a = !1, s = /* @__PURE__ */ new Set();
  const l = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Set(), u = {
    listeners: /* @__PURE__ */ new Set(),
    disposables: /* @__PURE__ */ new Map(),
    listenerKeys: /* @__PURE__ */ new WeakMap()
  }, f = {
    listeners: /* @__PURE__ */ new Set(),
    disposables: /* @__PURE__ */ new Map(),
    listenerKeys: /* @__PURE__ */ new WeakMap()
  }, h = (S) => (c.add(S), () => c.delete(S)), p = () => {
    const S = l.size, H = /* @__PURE__ */ Symbol();
    l.add(H);
    const I = () => {
      l.delete(H) && (l.size || o());
    };
    if (S) return I;
    const x = yl(n), D = [];
    for (const k of t) {
      const Z = k?.getState?.();
      if (!Z) continue;
      const M = x.filter((L) => Gt(Z, L));
      if (M.length) {
        if (t.length === 1 || M.length === x.length) {
          for (const L of M) D.push(kt(k, [L], (A) => {
            U(L, A[L], !0);
          }));
          continue;
        }
        D.push(x2(k, M, (L, A) => {
          for (const $ of M)
            L[$] !== A[$] && U($, L[$], !0);
        }));
        for (const L of M) {
          const A = k?.getState?.();
          A && U(L, A[L], !0);
        }
      }
    }
    const B = [];
    for (const k of c) B.push(k());
    const E = t.map(Ol);
    return o = lt(...D, ...B, ...E), I;
  }, v = (S, H, I) => {
    I !== void 0 && (I ? rg(S.listenersByKey, I, H) : S.allKeysListeners?.delete(H));
  }, g = [], m = (S, H, I = u) => {
    const x = S ? [...S] : null, D = I.listeners.has(H);
    return D || ag(g, I, H), x ? ig({
      fastPathFrames: g,
      group: I,
      keys: x,
      listener: H
    }) : (D && no(g, I), og(g, I, H)), D && (no(g, I, H), v(I, H, I.listenerKeys.get(H))), I.listeners.add(H), x ? (I.listenersByKey ??= /* @__PURE__ */ new Map(), ng(I.listenersByKey, x, H), sg({
      fastPathFrames: g,
      group: I,
      keys: x,
      listener: H
    })) : (I.allKeysListeners ??= /* @__PURE__ */ new Set(), I.allKeysListeners.add(H)), I.listenerKeys.set(H, x), () => {
      const B = I.disposables.get(H);
      I.disposables.delete(H), no(g, I, H);
      const E = I.listenerKeys.get(H);
      v(I, H, x), E !== x && v(I, H, E), I.listenerKeys.delete(H), I.listeners.delete(H), B?.();
    };
  }, _ = (S, H) => m(S, H), w = (S, H, I) => {
    const x = S.listeners.has(H);
    if (x) {
      S.suspendCounts ??= /* @__PURE__ */ new Map();
      const B = S.suspendCounts.get(H) ?? 0;
      S.suspendCounts.set(H, B + 1);
    }
    let D;
    try {
      const B = n;
      cg(S, H), n !== B && (D = Dl(I, n, B));
      const E = H(n, D ?? I);
      E && Nl(S, H, E);
    } finally {
      if (x) {
        const B = S.suspendCounts, E = B?.get(H);
        E && E > 1 ? B?.set(H, E - 1) : B?.delete(H), B?.size || delete S.suspendCounts;
      }
    }
  }, y = (S, H) => (w(u, H, n), m(S, H)), b = (S, H) => (!f.listeners.size && !a && (r = n), w(f, H, r), m(S, H, f)), C = (S) => gn(Sm(n, S), F), P = (S) => gn(Lm(n, S), F), O = () => n, N = (S, H, I) => {
    if (!(I instanceof Set) && !S.allKeysListeners?.size) {
      const x = S.listenersByKey?.get(I);
      if (!x) return;
      const D = {
        group: S,
        keyedListeners: x,
        updatedKey: I,
        currentListener: null
      };
      g.push(D);
      try {
        for (const B of x) {
          if (D.notifiedListeners?.has(B) || (D.currentListener = B, D.notifiedListeners?.add(B), Rl(S, B, n, H, O, I), !S.allKeysListeners?.size && !D.recoverToLive)) continue;
          const E = D.notifiedListeners ?? Al(D);
          D.notifiedListeners = E, D.recovering = !0, Is({
            group: S,
            getState: O,
            prevState: H,
            updatedKey: I,
            notifiedListeners: E
          });
          return;
        }
      } finally {
        g.pop();
      }
      return;
    }
    Is({
      group: S,
      getState: O,
      prevState: H,
      updatedKey: I
    });
  }, U = (S, H, I = !1) => {
    if (!Gt(n, S)) return;
    const x = n[S], D = vl(H, () => x);
    if (B2(D, x)) return;
    const B = a;
    a = !0;
    const E = n, k = {
      ...n,
      [S]: D
    };
    n = k;
    let Z = !1;
    try {
      if (!I && t.length) {
        for (const M of t)
          if (M?.setState?.(S, D), !B2(n[S], D)) {
            Z = !0;
            break;
          }
        if (Z) {
          let M = 0;
          for (; M < Ms; M += 1) {
            let L = !1;
            for (const A of t) {
              const $ = n[S];
              A?.setState?.(S, $), B2(n[S], $) || (L = !0);
            }
            if (!L) break;
          }
          process.env.NODE_ENV !== "production" && M === Ms && console.warn("Parent stores did not converge after a superseded fan-out; a parent listener may be rewriting this key in a cycle.");
        }
      }
      if (!Z) {
        const M = n === k ? E : {
          ...n,
          [S]: E[S]
        };
        N(u, M, S);
      }
    } finally {
      a = B;
    }
    if (!f.listeners.size) {
      a || (r = n);
      return;
    }
    s.add(S), !i && (i = !0, queueMicrotask(() => {
      i = !1;
      const M = n, L = s;
      s = /* @__PURE__ */ new Set();
      const A = r;
      N(f, A, L), r === A && (r = M);
    }));
  }, F = {
    getState: O,
    setState: U,
    __unstableInternals: {
      setup: h,
      init: p,
      subscribe: _,
      sync: y,
      batch: b,
      pick: C,
      omit: P
    }
  };
  return F;
}
function a2(e, ...t) {
  return e ? b2(e, "setup")(...t) : Zt;
}
function Ol(e, ...t) {
  return e ? b2(e, "init")(...t) : Zt;
}
function x2(e, ...t) {
  return e ? b2(e, "subscribe")(...t) : Zt;
}
function kt(e, ...t) {
  return e ? b2(e, "sync")(...t) : Zt;
}
function lg(e, ...t) {
  return e ? b2(e, "batch")(...t) : Zt;
}
function Bl(e, ...t) {
  if (e)
    return b2(e, "omit")(...t);
}
function Fl(...e) {
  const t = {};
  for (const r of e) {
    const o = r?.getState?.();
    o && Object.assign(t, o);
  }
  const n = gn(t, ...e);
  return Object.assign({}, ...e, n);
}
function Vl(e, t) {
  if (process.env.NODE_ENV === "production" || !t) return;
  const n = Object.entries(e).filter(([o, i]) => o.startsWith("default") && i !== void 0).map(([o]) => {
    const i = o.replace("default", "");
    return `${i[0]?.toLowerCase() || ""}${i.slice(1)}`;
  });
  if (!n.length) return;
  const r = t.getState();
  if (n.filter((o) => Gt(r, o)).length)
    throw new Error(`Passing a store prop in conjunction with a default state is not supported.

const store = useSelectStore();
<SelectProvider store={store} defaultValue="Apple" />
                ^             ^

Instead, pass the default state to the topmost store:

const store = useSelectStore({ defaultValue: "Apple" });
<SelectProvider store={store} />

See https://github.com/ariakit/ariakit/pull/2745 for more details.

If there's a particular need for this, please submit a feature request at https://github.com/ariakit/ariakit
`);
}
var _0 = { exports: {} }, ro = {};
/**
 * @license React
 * use-sync-external-store-shim.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Ps;
function ug() {
  if (Ps) return ro;
  Ps = 1;
  var e = Le;
  function t(f, h) {
    return f === h && (f !== 0 || 1 / f === 1 / h) || f !== f && h !== h;
  }
  var n = typeof Object.is == "function" ? Object.is : t, r = e.useState, o = e.useEffect, i = e.useLayoutEffect, a = e.useDebugValue;
  function s(f, h) {
    var p = h(), v = r({ inst: { value: p, getSnapshot: h } }), g = v[0].inst, m = v[1];
    return i(
      function() {
        g.value = p, g.getSnapshot = h, l(g) && m({ inst: g });
      },
      [f, p, h]
    ), o(
      function() {
        return l(g) && m({ inst: g }), f(function() {
          l(g) && m({ inst: g });
        });
      },
      [f]
    ), a(p), p;
  }
  function l(f) {
    var h = f.getSnapshot;
    f = f.value;
    try {
      var p = h();
      return !n(f, p);
    } catch {
      return !0;
    }
  }
  function c(f, h) {
    return h();
  }
  var u = typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u" ? c : s;
  return ro.useSyncExternalStore = e.useSyncExternalStore !== void 0 ? e.useSyncExternalStore : u, ro;
}
var oo = {};
/**
 * @license React
 * use-sync-external-store-shim.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ks;
function dg() {
  return ks || (ks = 1, process.env.NODE_ENV !== "production" && (function() {
    function e(p, v) {
      return p === v && (p !== 0 || 1 / p === 1 / v) || p !== p && v !== v;
    }
    function t(p, v) {
      u || o.startTransition === void 0 || (u = !0, console.error(
        "You are using an outdated, pre-release alpha of React 18 that does not support useSyncExternalStore. The use-sync-external-store shim will not work correctly. Upgrade to a newer pre-release."
      ));
      var g = v();
      if (!f) {
        var m = v();
        i(g, m) || (console.error(
          "The result of getSnapshot should be cached to avoid an infinite loop"
        ), f = !0);
      }
      m = a({
        inst: { value: g, getSnapshot: v }
      });
      var _ = m[0].inst, w = m[1];
      return l(
        function() {
          _.value = g, _.getSnapshot = v, n(_) && w({ inst: _ });
        },
        [p, g, v]
      ), s(
        function() {
          return n(_) && w({ inst: _ }), p(function() {
            n(_) && w({ inst: _ });
          });
        },
        [p]
      ), c(g), g;
    }
    function n(p) {
      var v = p.getSnapshot;
      p = p.value;
      try {
        var g = v();
        return !i(p, g);
      } catch {
        return !0;
      }
    }
    function r(p, v) {
      return v();
    }
    typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error());
    var o = Le, i = typeof Object.is == "function" ? Object.is : e, a = o.useState, s = o.useEffect, l = o.useLayoutEffect, c = o.useDebugValue, u = !1, f = !1, h = typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u" ? r : t;
    oo.useSyncExternalStore = o.useSyncExternalStore !== void 0 ? o.useSyncExternalStore : h, typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error());
  })()), oo;
}
var Ts;
function fg() {
  return Ts || (Ts = 1, process.env.NODE_ENV === "production" ? _0.exports = ug() : _0.exports = dg()), _0.exports;
}
var $l = fg();
const or = () => () => {
};
function ir(e) {
  return Array.isArray(e);
}
function Ro(e, t) {
  return e === t || e !== e && t !== t;
}
function hg(e, t) {
  if (e?.length !== t.length) return !1;
  for (let n = 0; n < e.length; n += 1) {
    const r = e[n];
    if (!Ro(r, t[n]))
      return !1;
  }
  return !0;
}
function Wl(e) {
  const [t, n] = pe.useState(() => e === null ? null : [...e]);
  if (e === null)
    return t !== null && n(null), null;
  if (hg(t, e)) return t;
  const r = [...e];
  return n(r), r;
}
function $e(e, t = Em, n) {
  const r = Wl(ir(t) ? t : typeof t == "function" ? null : [t]), o = pe.useCallback((a) => !e || r?.length === 0 ? or() : x2(e, r, a), [e, r]), i = () => {
    const a = e?.getState();
    if (ir(t)) return n?.(a);
    if (typeof t == "function") return t(a);
    if (a && Gt(a, t))
      return a[t];
  };
  return $l.useSyncExternalStore(o, i, i);
}
function pg(e, t) {
  const n = [];
  let r = !1;
  for (const o in e) {
    const i = e[o];
    if (i !== void 0) {
      if (typeof i == "function") {
        r = !0;
        continue;
      }
      n.includes(i) || n.push(i);
    }
  }
  if (!r) return n;
  if (!t) return null;
  for (const o of t)
    n.includes(o) || n.push(o);
  return n;
}
function mg(e, t) {
  if (typeof t == "function") return t(e);
  if (e && Gt(e, t))
    return e[t];
}
function gg(e, t, n) {
  const r = ir(t) ? {} : t, o = ir(t) ? t : void 0, i = pe.useRef({}), a = Wl(pg(r, o)), s = pe.useCallback((c) => !e || a?.length === 0 ? or() : x2(e, a, c), [e, a]), l = () => {
    const c = e?.getState(), u = i.current;
    let f = u, h = 0;
    const p = () => (f === u && (f = { ...u }), f);
    for (const v in r) {
      const g = r[v];
      if (g === void 0) continue;
      h += 1;
      const m = mg(c, g);
      Gt(f, v) && Object.is(m, f[v]) || (p()[v] = m);
    }
    if (Object.keys(f).length > h) {
      const v = /* @__PURE__ */ new Set();
      for (const m in r)
        r[m] !== void 0 && v.add(m);
      const g = p();
      for (const m of Object.keys(g))
        v.has(m) || delete g[m];
    }
    return i.current = f, f;
  };
  return $l.useSyncExternalStore(s, l, l);
}
function fn(e, t, n, r) {
  const o = Gt(t, n) ? t[n] : void 0, i = r ? t[r] : void 0, a = !!i, s = G2({
    value: o,
    setValue: i
  });
  me(() => {
    if (a)
      return x2(e, [n], (l, c) => {
        const { value: u, setValue: f } = s.current;
        f && (Ro(l[n], c[n]) || Ro(l[n], u) || f(l[n]));
      });
  }, [
    e,
    n,
    a,
    s
  ]), me(() => {
    if (o !== void 0)
      return e.setState(n, o), lg(e, [n], () => {
        o !== void 0 && e.setState(n, o);
      });
  });
}
function pi(e, t) {
  const [n, r] = pe.useState(() => e(t));
  me(() => Ol(n), [n]);
  const o = pe.useCallback((i) => $e(n, i), [n]);
  return [pe.useMemo(() => ({
    ...n,
    useState: o
  }), [n, o]), Me(() => {
    r((i) => e({
      ...t,
      ...i.getState()
    }));
  })];
}
const vg = /* @__PURE__ */ new WeakMap();
function Hs(e) {
  return vg.get(e) ?? e;
}
const mi = e0(), Zl = mi.useProviderContext, yg = mi.ContextProvider, Cg = mi.ScopedContextProvider, gi = e0([yg], [Cg]), Ir = gi.useProviderContext, wg = gi.ContextProvider, vi = gi.ScopedContextProvider, bg = Cn(void 0), xg = Cn(void 0), _g = "div";
function Ds(e, t) {
  const n = setTimeout(t, e);
  return () => clearTimeout(n);
}
function As(e) {
  const t = e?.trim() || "0s", n = t.endsWith("ms") ? 1 : 1e3, r = Number.parseFloat(t) * n;
  return Number.isNaN(r) ? 0 : r;
}
function Ns(e, t, n) {
  const r = e.split(","), o = t.split(","), i = n.split(",");
  let a = 0;
  for (const [s, l] of r.entries()) {
    if (l.trim() === "none") continue;
    const c = As(o[s % o.length]), u = As(i[s % i.length]);
    a = Math.max(a, c + u);
  }
  return a;
}
function Lg(e) {
  const { transitionProperty: t, transitionDuration: n, transitionDelay: r, animationName: o, animationDuration: i, animationDelay: a } = getComputedStyle(e);
  return Math.max(Ns(t, r, n), Ns(o, a, i));
}
function yi(e, t, n) {
  return !n && t !== !1 && (!e || !!t);
}
const Ci = Ht(function({ store: t, alwaysVisible: n, unstable_otherElementRef: r, ...o }) {
  const i = Zl();
  t = t || i, Xn(t, process.env.NODE_ENV !== "production" && "DisclosureContent must receive a `store` prop or be wrapped in a DisclosureProvider component.");
  const a = ne(null), s = Pl(o.id), [l, c] = ve(null), { open: u, mounted: f, animated: h, contentElement: p } = gg(t, {
    open: "open",
    mounted: "mounted",
    animated: "animated",
    contentElement: "contentElement"
  }), v = $e(t.disclosure, "contentElement"), g = ne(!1);
  me(() => {
    a.current && t?.setContentElement(a.current);
  }, [t]), me(() => {
    let y;
    return t?.setState("animated", (b) => (y = b, !0)), () => {
      y !== void 0 && t?.setState("animated", y);
    };
  }, [t]), me(() => {
    if (!h) {
      u ? g.current && (g.current = !1, c("enter")) : (g.current = !0, c(null));
      return;
    }
    if (!p?.isConnected) {
      c(null);
      return;
    }
    return Mm(() => {
      c(u ? "enter" : f ? "leave" : null);
    });
  }, [
    h,
    p,
    u,
    f
  ]), me(() => {
    if (!t || !h || !l || !p) return;
    const y = () => t?.setState("animating", !1), b = () => Hc(y);
    if (l === "leave" && u || l === "enter" && !u) return;
    if (typeof h == "number") return Ds(h, b);
    const C = [p];
    v && C.push(v);
    const P = r?.current;
    P && C.push(P);
    const O = Math.max(...C.map(Lg));
    if (!O) {
      l === "enter" && t.setState("animated", !1), y();
      return;
    }
    return Ds(Math.max(O - 1e3 / 60, 0), b);
  }, [
    t,
    h,
    p,
    v,
    r,
    u,
    l
  ]), o = Nt(o, (y) => /* @__PURE__ */ d(vi, {
    value: t,
    children: y
  }), [t]);
  const m = yi(f, o.hidden, n), _ = o.style, w = zt(() => m ? {
    ..._,
    display: "none"
  } : _, [m, _]);
  return o = {
    "data-open": u || void 0,
    "data-enter": l === "enter" || void 0,
    "data-leave": l === "leave" || void 0,
    hidden: m,
    ...o,
    id: s,
    ref: wn(s ? t.setContentElement : null, a, o.ref),
    style: w
  }, ai(o);
}), Sg = nt(function(t) {
  const n = Ci(t);
  return Tt(_g, n);
});
nt(function({ unmountOnHide: t, ...n }) {
  const r = Zl(), o = n.store || r;
  return $e(o, ["mounted"], (i) => !t || i?.mounted) === !1 ? null : /* @__PURE__ */ d(Sg, { ...n });
});
const zl = Cn(!0), Eg = "div", Ul = Ht(function({ autoFocusOnShow: t = !0, ...n }) {
  return n = Nt(n, (r) => /* @__PURE__ */ d(zl.Provider, {
    value: t,
    children: r
  }), [t]), n;
});
nt(function(t) {
  const n = Ul(t);
  return Tt(Eg, n);
});
const Mg = /* @__PURE__ */ Symbol("accessibleWhenDisabled"), Gl = "data-truly-disabled";
function Ig(e) {
  return e.getAttribute(Gl) === "true";
}
function jl(e) {
  return e === "ArrowUp" || e === "ArrowRight" || e === "ArrowDown" || e === "ArrowLeft" || e === "Home" || e === "End" || e === "PageUp" || e === "PageDown";
}
function Pg(e) {
  return e.nodeType === e.DOCUMENT_FRAGMENT_NODE && "host" in e;
}
function wi(e) {
  const t = e?.getRootNode();
  return t && Pg(t) && t.activeElement ? t.activeElement : jt(e);
}
function kg(e) {
  return Sl(e) || wi(e) === e;
}
const Tg = "div", Kl = bl(), ql = 1, Yl = 2, Rs = 3, Hg = [
  "text",
  "search",
  "url",
  "tel",
  "email",
  "password",
  "number",
  "date",
  "month",
  "week",
  "time",
  "datetime",
  "datetime-local"
];
function Dg(e) {
  const { tagName: t, readOnly: n, type: r } = e;
  return t === "TEXTAREA" && !n || t === "SELECT" && !n ? !0 : t === "INPUT" && !n ? Hg.includes(r) : !!(e.isContentEditable || e.getAttribute("role") === "combobox" && e.dataset.name);
}
function Ag(e) {
  return e ? e === "button" || e === "summary" || e === "input" || e === "select" || e === "textarea" || e === "a" : !0;
}
function Ng(e) {
  return e ? e === "button" || e === "input" || e === "select" || e === "textarea" : !0;
}
function Rg(e) {
  let t = 0;
  return Ag(e) && (t |= ql), Ng(e) && (t |= Yl), t;
}
function Og(e) {
  if (e.tagName === "BUTTON") {
    const { type: t } = e;
    return t === "submit";
  }
  if (e.tagName === "INPUT") {
    const { type: t } = e;
    return t === "submit" || t === "image";
  }
  return !1;
}
function Bg({ focusable: e, trulyDisabled: t, nativeTabbable: n, supportsDisabled: r, safariTabIndex: o, tabIndexProp: i }) {
  return e ? t ? n && !r ? -1 : void 0 : n ? o && i == null ? 0 : i : i ?? 0 : i;
}
function L0(e, t) {
  return Me((n) => {
    e?.(n), !n.defaultPrevented && t && (n.stopPropagation(), n.preventDefault());
  });
}
let Os = !1, ar = !0;
function Fg(e) {
  const t = e.target;
  vt(t) && !t.hasAttribute("data-focus-visible") && (ar = !1);
}
function Vg(e) {
  if (jl(e.key)) {
    ar = !0;
    return;
  }
  e.metaKey || e.ctrlKey || e.altKey && (!Kl || e.key !== "Tab") || (ar = !0);
}
const bi = Ht(function({ focusable: t = !0, accessibleWhenDisabled: n, autoFocus: r, onFocusVisible: o, ...i }) {
  const a = ne(null), [s, l] = Jm(i, Mg, n);
  n ??= s, ie(() => {
    t && (Os || (ze("mousedown", Fg, !0), ze("keydown", Vg, !0), Os = !0));
  }, [t]);
  const c = t && Cl(i), u = c && !n, [f, h] = ve(!1), p = ne(!1), v = ne(null), g = Me((L) => {
    v.current?.(), v.current = null, p.current = !1, L?.removeAttribute("data-focus-visible");
  });
  ie(() => {
    t && !u || (g(a.current), f && h(!1));
  }, [
    t,
    u,
    f,
    g
  ]), ie(() => {
    if (!t || !f) return;
    const L = a.current;
    if (!L || typeof IntersectionObserver > "u") return;
    const A = new IntersectionObserver(() => {
      Mt(L) || (p.current = !1, h(!1));
    });
    return A.observe(L), () => A.disconnect();
  }, [t, f]), ie(() => () => v.current?.(), []);
  const m = L0(i.onKeyPressCapture, c), _ = L0(i.onMouseDownCapture, c), w = L0(i.onClickCapture, c), y = L0(i.onAuxClickCapture, c), b = (L, A) => {
    if (A && (L.currentTarget = A), !t) return;
    const $ = L.currentTarget;
    if ($ && kg($) && (o?.(L), !L.defaultPrevented)) {
      if ($.dataset.focusVisible = "true", p.current = !0, Og($)) {
        if (v.current?.(), v.current = null, typeof IntersectionObserver < "u") {
          const W = new IntersectionObserver(() => {
            Mt($) || g($);
          });
          W.observe($), v.current = () => W.disconnect();
        }
        return;
      }
      h(!0);
    }
  }, C = i.onKeyDownCapture, P = Me((L) => {
    if (C?.(L), L.defaultPrevented || !t || f || p.current || (L.metaKey || L.altKey || L.ctrlKey) && !jl(L.key) || !ws(L)) return;
    const A = L.currentTarget;
    bs(A, "focusout", () => b(L, A));
  }), O = i.onFocusCapture, N = Me((L) => {
    if (O?.(L), L.defaultPrevented || !t) return;
    if (!ws(L)) {
      h(!1);
      return;
    }
    const A = L.currentTarget, $ = () => b(L, A);
    ar || Dg(L.target) ? bs(L.target, "focusout", $) : h(!1);
  }), U = i.onBlur, F = Me((L) => {
    U?.(L), t && _l(L) && (g(L.currentTarget), h(!1));
  }), S = Yn(zl), H = Me((L) => {
    t && r && L && S && queueMicrotask(() => {
      Sl(L) || Mt(L) && L.focus();
    });
  }), [I, x] = ve(Rs);
  me(() => {
    const L = a.current;
    if (!L) return;
    const A = Rg(L.tagName.toLowerCase());
    A !== Rs && x(A);
  }, []);
  const D = t && !!(I & ql), B = t && !!(I & Yl), [E, k] = ve(!1);
  Kl && ie(() => {
    if (!t) return;
    const L = a.current;
    if (!L) return;
    const { type: A } = L, $ = L.tagName === "INPUT" && (A === "checkbox" || A === "radio");
    k(km(L) || $);
  }, [t]);
  const Z = i.style, M = zt(() => u ? {
    pointerEvents: "none",
    ...Z
  } : Z, [u, Z]);
  return i = {
    "data-focus-visible": t && f || void 0,
    "data-autofocus": r || void 0,
    "aria-disabled": c || void 0,
    ...i,
    ...l,
    ref: wn(a, H, i.ref),
    style: M,
    tabIndex: Bg({
      focusable: t,
      trulyDisabled: u,
      nativeTabbable: D,
      supportsDisabled: B,
      safariTabIndex: E,
      tabIndexProp: i.tabIndex
    }),
    disabled: B && u ? !0 : void 0,
    [Gl]: c ? u : void 0,
    contentEditable: c ? void 0 : i.contentEditable,
    onKeyPressCapture: m,
    onClickCapture: w,
    onAuxClickCapture: y,
    onMouseDownCapture: _,
    onKeyDownCapture: P,
    onFocusCapture: N,
    onBlur: F
  }, ai(i);
});
nt(function(t) {
  const n = bi(t);
  return Tt(Tg, n);
});
const Bs = Cn(0);
function $g({ level: e, children: t }) {
  const n = Yn(Bs), r = Math.max(Math.min(e || n + 1, 6), 1);
  return /* @__PURE__ */ d(Bs.Provider, {
    value: r,
    children: t
  });
}
const Wg = "span";
function Xl(e) {
  return {
    borderWidth: 0,
    clipPath: "inset(50%)",
    height: "1px",
    margin: "-1px",
    overflow: "hidden",
    padding: 0,
    position: "absolute",
    whiteSpace: "nowrap",
    width: "1px",
    ...e
  };
}
const Ql = Ht(function(t) {
  return t = {
    ...t,
    style: Xl(t.style)
  }, t;
});
nt(function(t) {
  const n = Ql(t);
  return Tt(Wg, n);
});
const Zg = "span", zg = Ht(function(t) {
  return t = {
    "data-focus-trap": "",
    tabIndex: 0,
    "aria-hidden": !0,
    ...t,
    style: {
      position: "fixed",
      top: 0,
      left: 0,
      ...t.style
    }
  }, t = Ql(t), t;
}), S0 = nt(function(t) {
  const n = zg(t);
  return Tt(Zg, n);
}), Fs = Cn(null), Ug = "div";
function Jl(e, t) {
  const n = Be(e), r = t || n.body, { fullscreenElement: o } = n, i = Pt(e).HTMLElement;
  return !i || !(o instanceof i) || Oe(o, r) ? r : t && !Oe(t, o) ? t : o;
}
function Gg(e, t) {
  return t ? typeof t == "function" ? t(e) : t : Be(e).createElement("div");
}
function jg(e, t) {
  const n = Be(e), r = () => {
    const o = Jl(e, t);
    e.parentElement !== o && (Oe(e, o) || o.appendChild(e));
  };
  return n.addEventListener("fullscreenchange", r), () => {
    n.removeEventListener("fullscreenchange", r);
  };
}
function Kg(e = "id") {
  return `${e ? `${e}-` : ""}${Math.random().toString(36).slice(2, 8)}`;
}
function Ln(e) {
  queueMicrotask(() => {
    e?.focus();
  });
}
function Vs(e, t, n) {
  const r = e.relatedTarget ?? n;
  return _l({
    currentTarget: e.currentTarget,
    relatedTarget: r
  }, t);
}
function $s(e, t) {
  return {
    ref: e,
    node: t,
    cleanup: nr(e, t)
  };
}
function Ws(e) {
  typeof e.cleanup == "function" ? e.cleanup() : nr(e.ref, null);
}
const eu = Ht(function({ preserveTabOrder: t, preserveTabOrderAnchor: n, portalElement: r, portalRef: o, portal: i = !0, ...a }) {
  const s = ne(null), l = wn(s, a.ref), c = Yn(Fs), [u, f] = ve(null), [h, p] = ve(null), v = ne(null), g = ne(null), m = ne(null), _ = ne(null), w = ne(null), y = G2(o), b = ne(null);
  return me(() => {
    const C = s.current;
    if (!C || !i) {
      f(null);
      return;
    }
    const P = Gg(C, r);
    if (!P) {
      f(null);
      return;
    }
    const O = P.isConnected;
    O || Jl(C, c).appendChild(P), P.id || (P.id = C.id ? `portal/${C.id}` : Kg()), f(P), b.current = $s(y.current, P);
    const N = r ? void 0 : jg(P, c);
    return () => {
      N?.();
      const U = b.current;
      U && (b.current = null, Ws(U)), O || P.remove();
    };
  }, [
    i,
    r,
    c,
    y
  ]), me(() => {
    const C = b.current;
    C && C.ref !== o && (Ws(C), b.current = $s(o, C.node));
  }, [o]), me(() => {
    if (!i || !t || !n) return;
    const C = Be(n).createElement("span");
    return C.style.position = "fixed", n.insertAdjacentElement("afterend", C), p(C), () => {
      C.remove(), p(null);
    };
  }, [
    i,
    t,
    n
  ]), ie(() => {
    if (!u || !t) return;
    const C = Be(u), P = Pt(u);
    let O = 0, N = 0;
    const U = (I) => !!I && Oe(u, I), F = (I) => {
      const x = w.current;
      if (!Vs(I, u, x)) return;
      const D = I.type === "focusin";
      if (cancelAnimationFrame(O), D) return No(u);
      O = requestAnimationFrame(() => {
        _s(u, !0);
      });
    }, S = () => {
      cancelAnimationFrame(N);
      const I = C.activeElement;
      w.current = I, U(I) && (cancelAnimationFrame(O), No(u));
    }, H = () => {
      N = requestAnimationFrame(() => {
        const I = w.current;
        w.current = null, U(I) && (U(C.activeElement) || _s(u, !0));
      });
    };
    return u.addEventListener("focusin", F, !0), u.addEventListener("focusout", F, !0), P.addEventListener("blur", S), P.addEventListener("focus", H), () => {
      cancelAnimationFrame(O), cancelAnimationFrame(N), w.current = null, u.removeEventListener("focusin", F, !0), u.removeEventListener("focusout", F, !0), P.removeEventListener("blur", S), P.removeEventListener("focus", H);
    };
  }, [u, t]), a = Nt(a, (C) => {
    if (C = /* @__PURE__ */ d(Fs.Provider, {
      value: u || c,
      children: C
    }), !i) return C;
    if (!u) return /* @__PURE__ */ d("span", {
      ref: l,
      id: a.id,
      style: { position: "fixed" },
      hidden: !0
    });
    const P = (N) => Vs(N, u, w.current);
    C = /* @__PURE__ */ R(ye, { children: [
      t && /* @__PURE__ */ d(S0, {
        ref: g,
        "data-focus-trap": a.id,
        className: "__focus-trap-inner-before",
        onFocus: (N) => {
          P(N) ? Ln(to()) : Ln(v.current);
        }
      }),
      C,
      t && /* @__PURE__ */ d(S0, {
        ref: m,
        "data-focus-trap": a.id,
        className: "__focus-trap-inner-after",
        onFocus: (N) => {
          P(N) ? Ln(xs()) : Ln(_.current);
        }
      })
    ] }), C = Aa(C, u);
    let O = /* @__PURE__ */ R(ye, { children: [
      t && /* @__PURE__ */ d(S0, {
        ref: v,
        "data-focus-trap": a.id,
        className: "__focus-trap-outer-before",
        onFocus: (N) => {
          N.relatedTarget !== _.current && P(N) ? Ln(g.current) : Ln(xs());
        }
      }),
      t && /* @__PURE__ */ d("span", {
        "aria-owns": u.id,
        style: { position: "fixed" }
      }),
      t && /* @__PURE__ */ d(S0, {
        ref: _,
        "data-focus-trap": a.id,
        className: "__focus-trap-outer-after",
        onFocus: (N) => {
          if (P(N)) Ln(m.current);
          else {
            const U = to();
            if (U === g.current) {
              requestAnimationFrame(() => to()?.focus());
              return;
            }
            Ln(U);
          }
        }
      })
    ] });
    return h && t && (O = Aa(O, h)), /* @__PURE__ */ R(ye, { children: [O, C] });
  }, [
    u,
    c,
    i,
    a.id,
    t,
    h
  ]), a = {
    ...a,
    ref: l
  }, a;
});
nt(function(t) {
  const n = eu(t);
  return Tt(Ug, n);
});
function qg(e) {
  const t = e?.unstable_onHideRequest, n = e?.unstable_requestHide;
  if (t && n)
    return {
      onHideRequest: t,
      requestHide: n
    };
}
function tu(e = {}) {
  const t = e.store || e.disclosure ? Fl(e.store, Bl(e.disclosure, ["contentElement", "disclosureElement"])) : void 0;
  Vl(e, t);
  const n = t?.getState(), r = tt(e.open, n?.open, e.defaultOpen, !1), o = tt(e.animated, n?.animated, !1), i = {
    open: r,
    animated: o,
    animating: !!o && r,
    mounted: r,
    contentElement: tt(n?.contentElement, null),
    disclosureElement: tt(n?.disclosureElement, null)
  }, a = t ? gn(i, t) : gn(i);
  a2(a, () => kt(a, ["animated", "animating"], (h) => {
    h.animated || a.setState("animating", !1);
  })), a2(a, () => x2(a, ["open"], () => {
    a.getState().animated && a.setState("animating", !0);
  })), a2(a, () => kt(a, ["open", "animating"], (h) => {
    a.setState("mounted", h.open || h.animating);
  }));
  const s = qg(e.store), l = /* @__PURE__ */ new Map(), c = s?.onHideRequest ?? ((h) => h === u ? () => {
  } : (l.set(h, (l.get(h) ?? 0) + 1), () => {
    const p = l.get(h);
    if (p != null) {
      if (p > 1) {
        l.set(h, p - 1);
        return;
      }
      l.delete(h);
    }
  })), u = s?.requestHide ?? ((h) => {
    const p = [...l.keys()], v = (g) => {
      const m = p[g];
      if (!m) {
        h();
        return;
      }
      m(() => v(g + 1));
    };
    v(0);
  });
  a2(a, () => {
    if (e.disclosure)
      return c(e.disclosure.unstable_requestHide);
  });
  const f = (h) => {
    const { open: p } = a.getState(), v = vl(h, p);
    if (!p || v) {
      a.setState("open", v);
      return;
    }
    u(() => a.setState("open", !1));
  };
  return {
    ...a,
    disclosure: e.disclosure,
    setOpen: f,
    show: () => a.setState("open", !0),
    hide: () => f(!1),
    toggle: () => f((h) => !h),
    unstable_onHideRequest: c,
    unstable_requestHide: u,
    stopAnimation: () => a.setState("animating", !1),
    setContentElement: (h) => a.setState("contentElement", h),
    setDisclosureElement: (h) => a.setState("disclosureElement", h)
  };
}
function nu(e, t, n) {
  return kl(t, [
    n.store,
    n.disclosure,
    t
  ]), fn(e, n, "open", "setOpen"), fn(e, n, "mounted", "setMounted"), fn(e, n, "animated"), Object.assign(e, { disclosure: n.disclosure });
}
function Yg(e = {}) {
  const [t, n] = pi(tu, e);
  return nu(t, n, e);
}
const Xg = [
  "a",
  "abbr",
  "address",
  "area",
  "article",
  "aside",
  "audio",
  "b",
  "base",
  "bdi",
  "bdo",
  "blockquote",
  "body",
  "br",
  "button",
  "canvas",
  "caption",
  "cite",
  "code",
  "col",
  "colgroup",
  "data",
  "datalist",
  "dd",
  "del",
  "details",
  "dfn",
  "dialog",
  "div",
  "dl",
  "dt",
  "em",
  "embed",
  "fieldset",
  "figcaption",
  "figure",
  "footer",
  "form",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "head",
  "header",
  "hgroup",
  "hr",
  "html",
  "i",
  "iframe",
  "img",
  "input",
  "ins",
  "kbd",
  "label",
  "legend",
  "li",
  "link",
  "main",
  "map",
  "mark",
  "menu",
  "meta",
  "meter",
  "nav",
  "noscript",
  "object",
  "ol",
  "optgroup",
  "option",
  "output",
  "p",
  "picture",
  "pre",
  "progress",
  "q",
  "rp",
  "rt",
  "ruby",
  "s",
  "samp",
  "script",
  "section",
  "select",
  "slot",
  "small",
  "source",
  "span",
  "strong",
  "style",
  "sub",
  "summary",
  "sup",
  "table",
  "tbody",
  "td",
  "template",
  "textarea",
  "tfoot",
  "th",
  "thead",
  "time",
  "title",
  "tr",
  "track",
  "u",
  "ul",
  "var",
  "video",
  "wbr",
  "svg"
], Qg = "div";
Ht(function(t) {
  return t;
});
const Oo = nt(function(t) {
  return Tt(Qg, t);
});
Object.assign(Oo, Xg.reduce((e, t) => (e[t] = nt(function(r) {
  return Tt(t, r);
}), e), {}));
function ru(e, ...t) {
  if (!e) return !1;
  const n = e.getAttribute("data-backdrop");
  return n == null ? !1 : n === "" || n === "true" || !t.length ? !0 : t.some((r) => n === r);
}
const Zs = /* @__PURE__ */ new WeakMap();
function Jg(e, t, n) {
  for (; n.length; ) {
    const r = n[n.length - 1];
    if (!r) {
      e.delete(t);
      return;
    }
    if (!r.disposed) return;
    n.pop(), r.cleanup();
  }
  e.delete(t);
}
function t0(e, t, n) {
  let r = Zs.get(e);
  r || (r = /* @__PURE__ */ new Map(), Zs.set(e, r));
  const o = r.get(t) ?? [], i = {
    cleanup: n(),
    disposed: !1
  };
  return o.length || r.set(t, o), o.push(i), () => {
    o.includes(i) && (i.disposed = !0, Jg(r, t, o));
  };
}
function xi(e, t, n) {
  return t0(e, t, () => {
    const o = e.getAttribute(t);
    return e.setAttribute(t, n), () => {
      o == null ? e.removeAttribute(t) : e.setAttribute(t, o);
    };
  });
}
function zn(e, t, n) {
  return t0(e, t, () => {
    const o = t in e, i = e[t];
    return e[t] = n, () => {
      o ? e[t] = i : delete e[t];
    };
  });
}
function G0(e, t) {
  return e ? t0(e, "style", () => {
    const r = e.style.cssText;
    return Object.assign(e.style, t), () => {
      e.style.cssText = r;
    };
  }) : () => {
  };
}
function E0(e, t, n) {
  return e ? t0(e, t, () => {
    const o = e.style.getPropertyValue(t), i = e.style.getPropertyPriority(t);
    return e.style.setProperty(t, n), () => {
      o ? e.style.setProperty(t, o, i) : e.style.removeProperty(t);
    };
  }) : () => {
  };
}
function zs(e, t) {
  if (!t) return !1;
  if (t.get(e)?.has("ancestorMark")) return !0;
  do {
    if (t.get(e)?.has("mark")) return !0;
    if (!e.parentElement) return !1;
    e = e.parentElement;
  } while (!0);
}
const j0 = /* @__PURE__ */ new WeakMap();
function f2(e = "", t = "outside") {
  return `__ariakit-dialog-${t}${e ? `-${e}` : ""}`;
}
function ev(e, t = "") {
  return lt(zn(e, f2(), !0), zn(e, f2(t), !0));
}
function ou(e, t = "") {
  return lt(zn(e, f2("", "ancestor"), !0), zn(e, f2(t, "ancestor"), !0));
}
function tv(e, t) {
  const n = /* @__PURE__ */ new WeakSet();
  j0.set(e, n);
  for (const r of t) r && n.add(r);
  return () => {
    j0.get(e) === n && j0.delete(e);
  };
}
function _i(e, t) {
  const n = j0.get(t);
  if (!n) return !1;
  do {
    if (n.has(e)) return !0;
    if (!e.parentElement) return !1;
    e = e.parentElement;
  } while (!0);
}
function Pr(e, t) {
  const n = f2(t, "ancestor");
  if (e[n]) return !0;
  const r = f2(t);
  do {
    if (e[r]) return !0;
    if (!e.parentElement) return !1;
    e = e.parentElement;
  } while (!0);
}
function iu(e) {
  return {
    cleanups: /* @__PURE__ */ new Map(),
    previousCleanups: e
  };
}
function kr({ walk: e, element: t, kind: n, setup: r }) {
  const o = e.cleanups.get(t) ?? /* @__PURE__ */ new Map();
  if (o.has(n)) return;
  e.cleanups.set(t, o);
  const i = e.previousCleanups?.get(t), a = i?.get(n);
  i?.delete(n), o.set(n, a ?? r());
}
function au(e) {
  return e.previousCleanups && Li(e.previousCleanups), e.cleanups;
}
function su({ walk: e, element: t, id: n, ids: r }) {
  ru(t, ...r) || kr({
    walk: e,
    element: t,
    kind: "mark",
    setup: () => ev(t, n)
  });
}
function cu({ walk: e, ancestor: t, element: n, id: r }) {
  n.hasAttribute("data-dialog") && n.id !== r || kr({
    walk: e,
    element: t,
    kind: "ancestorMark",
    setup: () => ou(t, r)
  });
}
function Li(e) {
  for (const t of e.values()) for (const n of t.values()) n();
  e.clear();
}
function nv({ store: e, backdrop: t, backdropRef: n, onElementChange: r, alwaysVisible: o, hidden: i }) {
  const [a, s] = ve(null), l = Yg({ disclosure: e }), c = $e(e, "contentElement");
  me(() => {
    const h = c;
    if (!a || !h) return;
    const { zIndex: p } = getComputedStyle(h);
    a.style.setProperty("z-index", p);
  }, [c, a]), me(() => {
    const h = c?.id;
    if (h && a)
      return ou(a, h);
  }, [c, a]), me(() => {
    a && r?.();
  }, [a, r]);
  const u = Ci({
    ref: wn(s, n),
    store: l,
    role: "presentation",
    "data-backdrop": c?.id || "",
    alwaysVisible: o,
    ...i != null && { hidden: i },
    style: {
      position: "fixed",
      top: 0,
      right: 0,
      bottom: 0,
      left: 0
    }
  });
  return t ? Xo(t) ? /* @__PURE__ */ d(Oo, {
    ...u,
    render: t
  }) : /* @__PURE__ */ d(Oo, {
    ...u,
    render: /* @__PURE__ */ d(typeof t != "boolean" ? t : "div", {})
  }) : null;
}
function lu(e = {}) {
  return tu(e);
}
function uu(e, t, n) {
  return nu(e, t, n);
}
function du(e = {}) {
  const [t, n] = pi(lu, e);
  return uu(t, n, e);
}
const rv = "[data-autofocus=true],[autofocus]";
function Tr(e, ...t) {
  if (!e) return !1;
  const n = e.getAttribute("data-dialog-hidden-dismiss");
  return n == null ? !1 : n === "" || !t.length ? !0 : t.some((r) => n === r);
}
function Si(e) {
  return `__ariakit-dialog-snapshot-${e}`;
}
function fu(e) {
  return `__ariakit-dialog-snapshotAncestor-${e}`;
}
function hu(e, t) {
  return pu(Si(e), t);
}
function ov(e, t) {
  return pu(fu(e), t);
}
function pu(e, t) {
  const n = [];
  for (const r of t) n.push(zn(r, e, !0));
  return () => {
    for (const r of n) r();
  };
}
const iv = ["SCRIPT", "STYLE"];
function av(e, t) {
  const n = Be(t), r = Si(e);
  if (!n.body[r]) return !0;
  do {
    if (t === n.body) return !1;
    if (t[r]) return !0;
    if (!t.parentElement) return !1;
    t = t.parentElement;
  } while (!0);
}
function mu(e, t) {
  return t.some((n) => n && Oe(e, n));
}
function sv(e, t, n) {
  return iv.includes(t.tagName) || !av(e, t) ? !1 : !mu(t, n);
}
function cv(e, t, n) {
  return t[fu(e)] ? !mu(t, n) : !1;
}
function Ei(e, t, n, r) {
  for (let o of t) {
    if (!o?.isConnected) continue;
    const i = t.some((c) => !c || c === o ? !1 : c.contains(o)), a = Be(o), s = o, l = (c) => {
      for (const u of c.children) {
        if (sv(e, u, t)) {
          n(u, s);
          continue;
        }
        cv(e, u, t) && (r?.(u, s), l(u));
      }
    };
    for (; o.parentElement && o !== a.body; )
      r?.(o.parentElement, s), i || l(o.parentElement), o = o.parentElement;
  }
}
function lv(e, t) {
  const { body: n } = Be(t[0]), r = [], o = [];
  return Ei(e, t, (i) => {
    r.push(i);
  }, (i) => {
    o.push(i);
  }), lt(zn(n, Si(e), !0), hu(e, r), ov(e, o));
}
function uv(e) {
  return xi(e, "aria-hidden", "true");
}
function dv(e, ...t) {
  if (!e) return !1;
  const n = e.getAttribute("data-focus-trap");
  return n == null ? !1 : t.length ? n === "" ? !1 : t.some((r) => n === r) : !0;
}
function Mi() {
  return "inert" in HTMLElement.prototype;
}
function gu(e, t) {
  if (!("style" in e)) return Zt;
  if (Mi()) return zn(e, "inert", !0);
  const n = li(e, !0).map((r) => {
    if (t?.some((i) => i && Oe(i, r))) return Zt;
    const o = t0(r, "focus", () => (r.focus = Zt, () => {
      delete r.focus;
    }));
    return lt(xi(r, "tabindex", "-1"), o);
  });
  return lt(...n, uv(e), G0(e, {
    pointerEvents: "none",
    userSelect: "none",
    cursor: "default"
  }));
}
function fv({ walk: e, element: t, elements: n, ids: r }) {
  ru(t, ...r) || dv(t, ...r) || Tr(t, ...r) || kr({
    walk: e,
    element: t,
    kind: "disable",
    setup: () => gu(t, n)
  });
}
function hv(e, t, n) {
  t.hasAttribute("role") && (n.some((r) => r && Oe(r, t)) || kr({
    walk: e,
    element: t,
    kind: "role",
    setup: () => xi(t, "role", "none")
  }));
}
function pv(e, t, n) {
  n && !Mi() && Li(n);
  const r = iu(n), o = t.map((i) => i?.id);
  return Ei(e, t, (i) => {
    su({
      walk: r,
      element: i,
      id: e,
      ids: o
    }), fv({
      walk: r,
      element: i,
      elements: t,
      ids: o
    });
  }, (i, a) => {
    cu({
      walk: r,
      ancestor: i,
      element: a,
      id: e
    }), hv(r, i, t);
  }), au(r);
}
function mv(e, t, n) {
  const r = iu(n), o = t.map((i) => i?.id);
  return Ei(e, t, (i) => {
    su({
      walk: r,
      element: i,
      id: e,
      ids: o
    });
  }, (i, a) => {
    cu({
      walk: r,
      ancestor: i,
      element: a,
      id: e
    });
  }), au(r);
}
function vu(e) {
  const t = [e];
  for (; ; ) {
    let n;
    try {
      n = Pt(e).frameElement;
    } catch {
      return t;
    }
    if (!vt(n)) return t;
    t.push(n), e = n;
  }
}
function yu(e, t) {
  const n = e.composedPath().filter(vt);
  !n.length && vt(e.target) && n.push(e.target);
  const r = n[0];
  if (r)
    for (const i of vu(r).slice(1)) n.includes(i) || n.push(i);
  const o = t?.getRootNode();
  return {
    elements: n,
    rootTarget: o ? n.find((i) => i.getRootNode() === o) || e.target : n[0] || e.target
  };
}
function gv(e, t, n) {
  const r = ne(null);
  return ie(() => {
    if (!e) {
      r.current = null;
      return;
    }
    return ze("mousedown", (i) => {
      r.current = yu(i, n);
    }, !0, t);
  }, [
    e,
    t,
    n
  ]), r;
}
function Cu(e) {
  const t = vu(e).at(-1);
  return Pt(t ?? e);
}
function Us(e) {
  return e.isConnected;
}
function vv(e, t) {
  if (!e) return !1;
  if (Oe(e, t)) return !0;
  const n = t.getAttribute("aria-activedescendant");
  if (n) {
    const r = Be(t).getElementById(n);
    if (r) return Oe(e, r);
  }
  return !1;
}
function yv(e, t) {
  if (!("clientY" in e)) return !1;
  const n = t.getBoundingClientRect();
  return n.width === 0 || n.height === 0 ? !1 : n.top <= e.clientY && e.clientY <= n.top + n.height && n.left <= e.clientX && e.clientX <= n.left + n.width;
}
function Cv(e, t, n) {
  return Oe(t, e) || vv(n, e) || e.hasAttribute("data-focus-trap") || Tr(e, t.id) ? !0 : _i(e, t);
}
function wu(e, t, n) {
  return e.elements.some((r) => Cv(r, t, n));
}
function io({ store: e, type: t, listener: n, capture: r, open: o, contentElement: i, focusedRef: a }) {
  const s = Me(n);
  ie(() => {
    if (!o) return;
    const l = (u) => {
      const { contentElement: f, disclosureElement: h } = e.getState();
      if (!f) return;
      const p = yu(u, f), v = p.elements[0], g = p.rootTarget;
      if (!vt(g) || v && !Us(v) || !Us(g) || wu(p, f, h)) return;
      const m = Be(f);
      if (Be(g) !== m) {
        s(u);
        return;
      }
      Be(v ?? g) === m && yv(u, f) || a.current && !Pr(g, f.id) || s(u);
    }, c = i ? Cu(i) : void 0;
    return ze(t, l, r, c);
  }, [
    o,
    r,
    e,
    t,
    s,
    i,
    a
  ]);
}
function ao(e, t) {
  return typeof e == "function" ? e(t) : !!e;
}
function wv({ store: e, hideOnInteractOutside: t, domReady: n, interactedOutsideRef: r, focusedStoreRef: o }) {
  const i = $e(e, "open"), a = $e(e, "contentElement"), s = a ? Cu(a) : void 0, l = gv(i, s, a), c = ne(!1);
  me(() => {
    i && (c.current = !1);
  }, [i, e]), me(() => {
    if (!i || !n || !a) return;
    const h = () => {
      c.current = !0, o.current = e;
    };
    return a.addEventListener("focusin", h, !0), () => a.removeEventListener("focusin", h, !0);
  }, [
    i,
    n,
    a,
    e,
    o
  ]);
  const u = {
    store: e,
    capture: !0,
    open: i,
    contentElement: a,
    focusedRef: c
  }, f = () => {
    e.hide(), e.getState().open && (r.current = !1);
  };
  io({
    ...u,
    type: "click",
    listener: (h) => {
      const { contentElement: p, disclosureElement: v } = e.getState(), g = l.current;
      if (!g || !p || wu(g, p, v)) return;
      const m = g.rootTarget;
      vt(m) && (Be(m) === Be(p) && !Pr(m, p.id) || ao(t, h) && (r.current = !0, f()));
    }
  }), io({
    ...u,
    type: "focusin",
    listener: (h) => {
      const { contentElement: p } = e.getState();
      if (!p || h.target === Be(p) || !ao(t, h)) return;
      const v = h.target;
      vt(v) && Be(v) !== Be(p) && (r.current = !0), f();
    }
  }), io({
    ...u,
    type: "contextmenu",
    listener: (h) => {
      ao(t, h) && (r.current = !0, f());
    }
  });
}
const Gs = Cn({});
function bv(e) {
  const t = Yn(Gs), [n, r] = ve([]), o = le((a) => (r((s) => [...s, a]), lt(t.add?.(a), () => {
    r((s) => s.filter((l) => l !== a));
  })), [t]);
  me(() => kt(e, ["open", "contentElement"], (a) => {
    if (a.open && a.contentElement)
      return t.add?.(e);
  }), [e, t]);
  const i = zt(() => ({
    store: e,
    add: o
  }), [e, o]);
  return {
    wrapElement: le((a) => /* @__PURE__ */ d(Gs.Provider, {
      value: i,
      children: a
    }), [i]),
    nestedDialogs: n
  };
}
function xv({ attribute: e, contentId: t, contentElement: n, enabled: r }) {
  const [o, i] = Qm(), a = le(() => {
    if (!r || !n) return !1;
    const { body: s } = Be(n), l = s.getAttribute(e);
    return !l || l === t;
  }, [
    o,
    r,
    n,
    e,
    t
  ]);
  return me(() => {
    if (!r || !t || !n) return;
    const { body: s } = Be(n);
    if (a())
      return s.setAttribute(e, t), () => s.removeAttribute(e);
    const l = new MutationObserver(() => Hc(i));
    return l.observe(s, { attributeFilter: [e] }), () => l.disconnect();
  }, [
    o,
    r,
    t,
    n,
    a,
    e,
    i
  ]), a;
}
const bu = si() && !Am(), _v = bu ? ie : me;
function Lv(e) {
  const { CSS: t } = e;
  return !!t?.supports("scrollbar-gutter", "stable");
}
function js(e) {
  const t = e.getBoundingClientRect().left;
  return Math.round(t) + e.scrollLeft ? "paddingLeft" : "paddingRight";
}
function Sv(e, t, n) {
  const r = xv({
    attribute: "data-dialog-prevent-body-scroll",
    contentElement: e,
    contentId: t,
    enabled: n
  });
  _v(() => {
    if (!r() || !e) return;
    const o = Be(e), i = Pt(e), { documentElement: a, body: s } = o, l = a.style.getPropertyValue("--scrollbar-width"), c = l ? Number.parseInt(l, 10) : i.innerWidth - a.clientWidth, u = () => {
      const p = i.getComputedStyle(a), v = p.getPropertyValue("scrollbar-gutter"), g = v.includes("stable"), m = (b) => !b || b === "visible", _ = !m(p.getPropertyValue("overflow-x")) || !m(p.getPropertyValue("overflow-y")), w = () => lt(E0(a, "overflow-x", "hidden"), E0(a, "overflow-y", "hidden")), y = (b) => _ ? lt(b, w()) : b;
      return !g && !c ? y(G0(s, { overflow: "hidden" })) : g || Lv(i) ? lt(E0(a, "scrollbar-gutter", g ? v : "stable"), w()) : y(lt(E0(a, "--scrollbar-width", `${c}px`), G0(s, {
        overflow: "hidden",
        [js(a)]: `${c}px`
      })));
    }, f = () => {
      const { scrollX: p, scrollY: v, visualViewport: g } = i, m = g?.offsetLeft ?? 0, _ = g?.offsetTop ?? 0, w = G0(s, {
        position: "fixed",
        overflow: "hidden",
        top: `${-(v - Math.floor(_))}px`,
        left: `${-(p - Math.floor(m))}px`,
        right: "0",
        [js(a)]: `${c}px`
      });
      return () => {
        w(), process.env.NODE_ENV !== "test" && i.scrollTo({
          left: p,
          top: v,
          behavior: "instant"
        });
      };
    };
    if (bu) return f();
    const h = u();
    return () => {
      queueMicrotask(h);
    };
  }, [r, e]);
}
const xu = /* @__PURE__ */ new WeakSet();
function Ev(e) {
  xu.add(e);
}
function Mv(e) {
  return xu.has(e);
}
const h2 = /* @__PURE__ */ new Map();
function Iv(e, t = {}) {
  h2.set(e, t);
}
function Pv(e) {
  h2.delete(e);
}
function kv(e) {
  const t = [], n = e.current;
  for (const [r, o] of h2) {
    if (r === e) break;
    const i = [
      o.getPortalNode?.(),
      o.getWrapperElement?.(),
      o.getBackdropElement?.(),
      o.getHiddenDismissElement?.(),
      r.current
    ];
    for (const a of i)
      a?.isConnected && (n && Oe(a, n) || t.push(a));
  }
  return t;
}
function so(e) {
  let t = !1;
  for (const [n, r] of h2) {
    if (n === e) {
      t = !0;
      continue;
    }
    t && r.onEarlierDialogElementChange?.();
  }
}
function Tv(e) {
  const t = e.current;
  if (!t || !Pr(t)) return !1;
  const n = h2.get(e)?.getOutsideCleanups?.();
  let r = !1, o = !1;
  for (const [i, a] of h2) {
    if (i === e) {
      r = !0;
      continue;
    }
    const s = i.current;
    if (s && zs(t, a.getOutsideCleanups?.())) {
      if (r || !zs(s, n)) return !0;
      o = !0;
    }
  }
  return !(r && o);
}
const Hv = "div", Dv = bl(), Bo = /* @__PURE__ */ new WeakSet(), Ks = /* @__PURE__ */ new WeakSet();
function Av(e) {
  const t = jt(e);
  return !t || e && Oe(e, t) || Tr(t, e?.id) ? !1 : !!Mt(t);
}
function Nv(e) {
  let t = e;
  for (; t.shadowRoot; ) {
    const n = t.shadowRoot.activeElement;
    if (!vt(n)) break;
    t = n;
  }
  return t;
}
function qs(e, t, n) {
  return Oe(t, e) || n && Oe(n, e) ? !0 : _i(e, t);
}
function Rv(e) {
  const t = e.querySelectorAll("[data-dialog-dismiss]");
  for (const n of t) if (n.closest("[data-dialog]") === e) return !0;
  return !1;
}
function Ys(e, t = !1) {
  if (!e) return null;
  const n = "current" in e ? e.current : e;
  return n ? t ? Mt(n) ? n : null : n : null;
}
function Ov(e) {
  if (!e.isConnected) return [];
  const t = e.getRootNode(), n = t.querySelectorAll("[data-dialog][data-dialog-portal][data-open]"), r = [];
  let o = !1;
  for (const i of n) {
    if (i === e) {
      o = !0;
      continue;
    }
    if (!o) continue;
    const a = i.getAttribute("data-dialog-portal");
    if (!a) continue;
    const s = t.getElementById(a);
    !s || !Oe(s, i) || Bo.has(s) || r.push(s);
  }
  return r;
}
const _u = Ht(function({ store: t, open: n, onClose: r, focusable: o = !0, modal: i = !0, portal: a = i, backdrop: s = i, hideOnEscape: l = !0, hideOnInteractOutside: c = !0, getPersistentElements: u, preventBodyScroll: f = i, autoFocusOnShow: h = !0, autoFocusOnHide: p = !0, initialFocus: v, finalFocus: g, unmountOnHide: m, unstable_treeSnapshotKey: _, unstable_wrapperElement: w, ...y }) {
  const b = Ir(), C = ne(null), P = ne(null), O = ne(null), N = i && a && !y.portalElement, U = ne(!1), F = Me(() => {
    const Y = C.current;
    if (!Y) return !0;
    const he = new Event("close", {
      bubbles: !1,
      cancelable: !0
    });
    return r && Y.addEventListener("close", r, { once: !0 }), Y.dispatchEvent(he), !he.defaultPrevented;
  }), S = du({
    store: t || b,
    open: n,
    setOpen(Y) {
      Y || U.current || F() || S.setOpen(!0);
    }
  });
  me(() => S.unstable_onHideRequest((Y) => {
    if (!U.current) {
      U.current = !0;
      try {
        if (!F()) return;
        Y();
      } finally {
        U.current = !1;
      }
    }
  }), [S, F]);
  const { portalRef: H, portalNode: I, domReady: x } = di(a, y.portalRef), D = G2(I), B = G2(w), E = y.preserveTabOrder, k = $e(S, ["mounted"], (Y) => E && !i && Y.mounted), Z = Pl(y.id), M = $e(S, "open"), L = $e(S, "mounted"), A = $e(S, "contentElement"), $ = yi(L, y.hidden, y.alwaysVisible);
  Sv(A, Z, f && !$);
  const W = ne(!1), K = ne(null);
  me(() => kt(S, ["open"], (Y) => {
    if (!Y.open) {
      K.current = null;
      return;
    }
    W.current = !1, K.current !== S && (K.current = null);
  }), [S]), wv({
    store: S,
    hideOnInteractOutside: c,
    domReady: x,
    interactedOutsideRef: W,
    focusedStoreRef: K
  });
  const { wrapElement: G, nestedDialogs: q } = bv(S);
  y = Nt(y, G, [G]);
  const re = ne(null);
  Dv && ie(() => {
    if (!x) return;
    const Y = C.current;
    if (!Y) return;
    const he = Be(Y), Se = (ae) => {
      re.current = ae.target;
    };
    return he.addEventListener("mousedown", Se, !0), () => {
      he.removeEventListener("mousedown", Se, !0);
    };
  }, [x]), me(() => {
    if (!M || K.current === S) return;
    const Y = C.current;
    if ((() => {
      const { disclosureElement: be } = S.getState();
      return !(!be || Mv(be) || !be.isConnected || Y && Oe(Y, be));
    })()) return;
    const Se = (be) => {
      Ev(be), S.setDisclosureElement(be);
    }, ae = jt(Y, { activeDescendant: !0 });
    if (ae) {
      if (ae.tagName === "BODY") {
        const be = re.current;
        if (re.current = null, !be?.isConnected || !Mt(be) || Y && Oe(Y, be)) return;
        Se(be);
        return;
      }
      Y && Oe(Y, ae) || Se(ae);
    }
  }, [S, M]), ie(() => {
    if (!L || !x) return;
    const Y = C.current;
    if (!Y) return;
    const he = Pt(Y), Se = he.visualViewport || he, ae = () => {
      const be = he.visualViewport?.height ?? he.innerHeight;
      Y.style.setProperty("--dialog-viewport-height", `${be}px`);
    };
    return ae(), Se.addEventListener("resize", ae), () => {
      Se.removeEventListener("resize", ae);
    };
  }, [L, x]);
  const [oe, X] = ve(!1);
  me(() => {
    if (!(i && M && x) || !A) {
      X(!1);
      return;
    }
    const Y = () => {
      X(!Rv(A));
    };
    Y();
    const { MutationObserver: he } = Pt(A), Se = new he(Y);
    return Se.observe(A, {
      childList: !0,
      subtree: !0
    }), () => Se.disconnect();
  }, [
    i,
    M,
    x,
    A
  ]), me(() => {
    if (!Mi() || M || !L || !x) return;
    const Y = C.current;
    if (Y)
      return gu(Y);
  }, [
    M,
    L,
    x
  ]);
  const te = M && x, z = ne(null);
  me(() => {
    if (!Z || !N || !te || !I) {
      z.current = null;
      return;
    }
    const Y = C.current;
    if (!Y || !Oe(I, Y)) {
      z.current = null;
      return;
    }
    return z.current?.portal !== I && (z.current = {
      portal: I,
      peers: Ov(Y)
    }), Bo.add(I), () => {
      Bo.delete(I);
    };
  }, [
    Z,
    te,
    N,
    I
  ]);
  const ee = !!te, [J, Ce] = ve(0);
  me(() => {
    ee && Iv(C, {
      getOutsideCleanups: () => We.current?.outsideCleanups,
      getPortalNode: () => D.current,
      getWrapperElement: () => B.current,
      getBackdropElement: () => P.current,
      getHiddenDismissElement: () => O.current,
      onEarlierDialogElementChange: () => {
        Ce((Y) => Y + 1);
      }
    });
  }, [
    ee,
    D,
    B
  ]), me(() => {
    if (M)
      return () => Pv(C);
  }, [M]);
  const fe = ne(null);
  me(() => {
    if (!ee) {
      fe.current = null;
      return;
    }
    if (!A) return;
    const Y = fe.current;
    fe.current = A, Y && Y !== A && so(C);
  }, [ee, A]);
  const ge = le(() => {
    so(C);
  }, []);
  me(() => {
    oe && so(C);
  }, [oe]);
  const Ge = ne(null);
  me(() => {
    if (!Z || !te) return;
    const Y = C.current;
    if (!Y) return;
    const he = Y.getRootNode(), Se = Ge.current;
    if (Se?.rootNode === he) return;
    Se?.restore();
    const ae = lv(Z, [Y]);
    Ge.current = {
      rootNode: he,
      restore: ae
    };
  }, [
    Z,
    te,
    _
  ]), me(() => {
    if (M)
      return () => {
        Ge.current?.restore(), Ge.current = null;
      };
  }, [
    Z,
    M,
    _
  ]), me(() => {
    if (!Z || !te) return;
    const Y = kv(C);
    return hu(Z, Y);
  }, [
    Z,
    te,
    J
  ]);
  const je = Me(u), We = ne(null);
  me(() => () => {
    const Y = We.current;
    Y && (We.current = null, Y.restoreInsideMarks(), Li(Y.outsideCleanups));
  }, [
    Z,
    S,
    te,
    A,
    i,
    N,
    je,
    _
  ]), me(() => {
    if (!Z || !te) return;
    const { disclosureElement: Y } = S.getState(), he = A ?? C.current;
    if (!he) return;
    const Se = [
      he,
      ...je() || [],
      ...z.current?.peers || [],
      ...q.map((_n) => _n.getState().contentElement)
    ], ae = We.current;
    ae?.restoreInsideMarks();
    const be = tv(he, Se), St = i ? pv(Z, Se, ae?.outsideCleanups) : mv(Z, [Y, ...Se], ae?.outsideCleanups);
    We.current = {
      restoreInsideMarks: be,
      outsideCleanups: St
    };
  }, [
    Z,
    S,
    te,
    A,
    i,
    N,
    je,
    q,
    _,
    J
  ]);
  const Ke = !!h, _t = Qt(h), [un, qe] = ve(!1);
  ie(() => {
    if (!M || !Ke || !x || !A?.isConnected) return;
    const Y = Ys(v, !0) || A.querySelector(rv) || Ao(A, !0, a && k) || A, he = Mt(Y);
    _t(he ? Y : null) && (qe(!0), queueMicrotask(() => {
      const { open: Se, disclosureElement: ae } = S.getState();
      if (!Se) return;
      const be = jt(A, { frame: !1 }), St = be && Nv(be);
      K.current === S && be && St && Mt(St) && !qs(be, A, ae) && !qs(St, A, ae) || (Mt(Y) && Y.scrollIntoView({
        block: "nearest",
        inline: "nearest"
      }), Y.focus({ preventScroll: !0 }));
    }));
  }, [
    M,
    Ke,
    x,
    A,
    v,
    a,
    k,
    S,
    _t,
    K
  ]);
  const Lt = !!p, Qe = Qt(p), [Ue, dt] = ve(!1);
  me(() => {
    if (M)
      return dt(!0), () => dt(!1);
  }, [M]);
  const et = le((Y, he = !0) => {
    if (W.current) return;
    const { disclosureElement: Se } = S.getState();
    if (Av(Y)) return;
    let ae = Ys(g) || Se;
    if (ae?.id) {
      const St = Be(ae), _n = `[aria-activedescendant="${ae.id}"]`, o2 = St.querySelector(_n);
      o2 && (ae = o2);
    }
    if (ae && !Mt(ae)) {
      const St = ae.closest("[data-dialog]");
      if (St?.id) {
        const _n = Be(St), o2 = `[aria-controls~="${St.id}"]`, Ft = _n.querySelector(o2);
        Ft && (ae = Ft);
      }
    }
    const be = ae && Mt(ae);
    if (!be && he) {
      requestAnimationFrame(() => et(Y, !1));
      return;
    }
    Qe(be ? ae : null) && be && ae?.focus();
  }, [
    S,
    g,
    Qe
  ]), yt = ne(!1);
  me(() => {
    if (M || !Ue || !Lt) return;
    const Y = C.current;
    yt.current = !0, et(Y);
  }, [
    M,
    Ue,
    x,
    Lt,
    et
  ]), ie(() => {
    if (!Ue || !Lt) return;
    const Y = C.current;
    return () => {
      if (yt.current) {
        yt.current = !1;
        return;
      }
      et(Y);
    };
  }, [
    Ue,
    Lt,
    et
  ]);
  const r2 = Qt(l), [ft] = ve(() => /* @__PURE__ */ new WeakMap()), [xn] = ve(() => /* @__PURE__ */ new WeakMap()), m0 = y.onKeyDown, g0 = y.onKeyDownCapture, $d = y.onFocusCapture, Wd = Me((Y) => {
    if ($d?.(Y), !S.getState().open) return;
    const he = Y.target;
    tr(he) && Oe(Y.currentTarget, he) && (K.current = S);
  }), v0 = Me((Y) => {
    if (Y.key !== "Escape" || !Y.bubbles) return !1;
    const he = ft.get(Y);
    if (he)
      return Y.defaultPrevented && !he.defaultPrevented ? !1 : he.accepted;
    if (Y.defaultPrevented) return !1;
    const Se = C.current;
    if (!L || !Se) return !1;
    const ae = Hs(Y);
    let be = xn.get(ae);
    return be || (be = {
      accepted: !Tv(C) && !Ks.has(ae) && r2(Y),
      hidden: !1
    }, xn.set(ae, be)), ft.set(Y, {
      accepted: be.accepted,
      defaultPrevented: Y.defaultPrevented
    }), be.accepted;
  }), P2 = Me((Y) => {
    const he = v0(Y);
    if (ft.delete(Y), !he) return !1;
    const Se = Hs(Y), ae = xn.get(Se);
    return ae?.hidden || (ae && (ae.hidden = !0), Ks.add(Se), S.hide()), !0;
  }), Zd = Me((Y) => {
    const he = Y.nativeEvent, Se = he.cancelBubble;
    if (m0?.(Y), Se) {
      ft.delete(he);
      return;
    }
    P2(he) && Y.stopPropagation();
  }), zd = Me((Y) => {
    const he = Y.nativeEvent, Se = he.cancelBubble;
    if (g0?.(Y), Se) {
      ft.delete(he);
      return;
    }
    v0(he) && (Y.isPropagationStopped() || he.cancelBubble) && P2(he);
  });
  ie(() => {
    if (!x || !L) return;
    const Y = (ae) => {
      if (ae.key !== "Escape" || !ae.bubbles) return;
      if (ae.cancelBubble) {
        ft.delete(ae);
        return;
      }
      if (ft.has(ae)) return;
      const be = C.current;
      if (!be) return;
      const St = [ae.target, ae.composedPath()[0]].filter(tr), { disclosureElement: _n } = S.getState(), o2 = (Ft) => !!(vt(Ft) && Ft.tagName === "BODY" || Oe(be, Ft) || !_n || Oe(_n, Ft) || vt(Ft) && Pr(Ft, be.id) || vt(Ft) && Tr(Ft, be.id));
      St.some(o2) && v0(ae) && ae.cancelBubble && P2(ae);
    }, he = (ae) => {
      if (ft.has(ae)) {
        if (ae.cancelBubble) {
          ft.delete(ae);
          return;
        }
        P2(ae) && ae.stopPropagation();
      }
    }, Se = A ? Pt(A) : void 0;
    return lt(ze("keydown", Y, !0, Se), ze("keydown", he, !1, Se));
  }, [
    S,
    x,
    L,
    A,
    P2,
    v0,
    ft
  ]), y = Nt(y, (Y) => /* @__PURE__ */ d($g, {
    level: i ? 1 : void 0,
    children: Y
  }), [i]);
  const Ha = y.hidden, Da = y.alwaysVisible;
  y = Nt(y, (Y) => /* @__PURE__ */ R(ye, { children: [oe && /* @__PURE__ */ d("button", {
    ref: O,
    type: "button",
    tabIndex: -1,
    "data-dialog-hidden-dismiss": Z || "",
    style: Xl(),
    onClick: S.hide,
    children: "Dismiss popup"
  }), Y] }), [
    oe,
    Z,
    S
  ]), y = Nt(y, (Y) => /* @__PURE__ */ R(ye, { children: [!!s && /* @__PURE__ */ d(nv, {
    store: S,
    backdrop: s,
    backdropRef: P,
    onElementChange: ge,
    hidden: Ha,
    alwaysVisible: Da
  }), Y] }), [
    S,
    s,
    ge,
    Ha,
    Da
  ]);
  const [Ud, Gd] = ve(), [jd, Kd] = ve();
  return y = Nt(y, (Y) => /* @__PURE__ */ d(vi, {
    value: S,
    children: /* @__PURE__ */ d(bg.Provider, {
      value: Gd,
      children: /* @__PURE__ */ d(xg.Provider, {
        value: Kd,
        children: Y
      })
    })
  }), [S]), y = {
    "data-dialog": "",
    role: "dialog",
    tabIndex: o ? -1 : void 0,
    "aria-labelledby": y["aria-label"] != null ? void 0 : Ud,
    "aria-describedby": jd,
    ...y,
    "data-dialog-portal": N ? I?.id : void 0,
    id: Z,
    ref: wn(C, y.ref),
    onFocusCapture: Wd,
    onKeyDown: Zd,
    onKeyDownCapture: zd
  }, y = Ul({
    ...y,
    autoFocusOnShow: un
  }), y = Ci({
    store: S,
    ...y,
    unstable_otherElementRef: P
  }), y = bi({
    ...y,
    focusable: o
  }), y = eu({
    portal: a,
    ...y,
    portalRef: H,
    preserveTabOrder: k
  }), y;
});
function Hr(e, t = Ir) {
  return nt(function(r) {
    const o = t(), i = r.store || o;
    return $e(i, ["mounted"], (a) => !r.unmountOnHide || a?.mounted || !!r.open) ? /* @__PURE__ */ d(e, { ...r }) : null;
  });
}
const Lu = Hr(nt(function(t) {
  const n = _u(t);
  return Tt(Hv, n);
}), Ir), Bv = nt(function(t) {
  const n = du({ open: t.open });
  return /* @__PURE__ */ d(Lu, {
    ...t,
    store: n
  });
});
nt(function(t) {
  const n = Ir();
  return t.store || n || !t.unmountOnHide ? /* @__PURE__ */ d(Lu, { ...t }) : /* @__PURE__ */ d(Bv, { ...t });
});
const Fv = ["top", "right", "bottom", "left"], Tn = Math.min, hn = Math.max, sr = Math.round, M0 = Math.floor, pn = (e) => ({
  x: e,
  y: e
}), Vv = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function Su(e, t, n) {
  return hn(e, Tn(t, n));
}
function vn(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function Hn(e) {
  return e.split("-")[0];
}
function _2(e) {
  return e.split("-")[1];
}
function Ii(e) {
  return e === "x" ? "y" : "x";
}
function Pi(e) {
  return e === "y" ? "height" : "width";
}
function Jt(e) {
  const t = e[0];
  return t === "t" || t === "b" ? "y" : "x";
}
function ki(e) {
  return Ii(Jt(e));
}
function $v(e, t, n) {
  n === void 0 && (n = !1);
  const r = _2(e), o = ki(e), i = Pi(o);
  let a = o === "x" ? r === (n ? "end" : "start") ? "right" : "left" : r === "start" ? "bottom" : "top";
  return t.reference[i] > t.floating[i] && (a = cr(a)), [a, cr(a)];
}
function Wv(e) {
  const t = cr(e);
  return [Fo(e), t, Fo(t)];
}
function Fo(e) {
  return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
const Xs = ["left", "right"], Qs = ["right", "left"], Zv = ["top", "bottom"], zv = ["bottom", "top"];
function Uv(e, t, n) {
  switch (e) {
    case "top":
    case "bottom":
      return n ? t ? Qs : Xs : t ? Xs : Qs;
    case "left":
    case "right":
      return t ? Zv : zv;
    default:
      return [];
  }
}
function Gv(e, t, n, r) {
  const o = _2(e);
  let i = Uv(Hn(e), n === "start", r);
  return o && (i = i.map((a) => a + "-" + o), t && (i = i.concat(i.map(Fo)))), i;
}
function cr(e) {
  const t = Hn(e);
  return Vv[t] + e.slice(t.length);
}
function jv(e) {
  var t, n, r, o;
  return {
    top: (t = e.top) != null ? t : 0,
    right: (n = e.right) != null ? n : 0,
    bottom: (r = e.bottom) != null ? r : 0,
    left: (o = e.left) != null ? o : 0
  };
}
function Eu(e) {
  return typeof e != "number" ? jv(e) : {
    top: e,
    right: e,
    bottom: e,
    left: e
  };
}
function lr(e) {
  const {
    x: t,
    y: n,
    width: r,
    height: o
  } = e;
  return {
    width: r,
    height: o,
    top: n,
    left: t,
    right: t + r,
    bottom: n + o,
    x: t,
    y: n
  };
}
function Js(e, t, n) {
  let {
    reference: r,
    floating: o
  } = e;
  const i = Jt(t), a = ki(t), s = Pi(a), l = Hn(t), c = i === "y", u = r.x + r.width / 2 - o.width / 2, f = r.y + r.height / 2 - o.height / 2, h = r[s] / 2 - o[s] / 2;
  let p;
  switch (l) {
    case "top":
      p = {
        x: u,
        y: r.y - o.height
      };
      break;
    case "bottom":
      p = {
        x: u,
        y: r.y + r.height
      };
      break;
    case "right":
      p = {
        x: r.x + r.width,
        y: f
      };
      break;
    case "left":
      p = {
        x: r.x - o.width,
        y: f
      };
      break;
    default:
      p = {
        x: r.x,
        y: r.y
      };
  }
  const v = _2(t);
  return v && (p[a] += h * (v === "end" ? 1 : -1) * (n && c ? -1 : 1)), p;
}
async function Kv(e, t) {
  var n;
  t === void 0 && (t = {});
  const {
    x: r,
    y: o,
    platform: i,
    rects: a,
    elements: s,
    strategy: l
  } = e, {
    boundary: c = "clippingAncestors",
    rootBoundary: u = "viewport",
    elementContext: f = "floating",
    altBoundary: h = !1,
    padding: p = 0
  } = vn(t, e), v = Eu(p), m = s[h ? f === "floating" ? "reference" : "floating" : f], _ = lr(await i.getClippingRect({
    element: (n = await (i.isElement == null ? void 0 : i.isElement(m))) == null || n ? m : m.contextElement || await (i.getDocumentElement == null ? void 0 : i.getDocumentElement(s.floating)),
    boundary: c,
    rootBoundary: u,
    strategy: l
  })), w = f === "floating" ? {
    x: r,
    y: o,
    width: a.floating.width,
    height: a.floating.height
  } : a.reference, y = await (i.getOffsetParent == null ? void 0 : i.getOffsetParent(s.floating)), b = await (i.isElement == null ? void 0 : i.isElement(y)) && await (i.getScale == null ? void 0 : i.getScale(y)) || {
    x: 1,
    y: 1
  }, C = lr(i.convertOffsetParentRelativeRectToViewportRelativeRect ? await i.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: s,
    rect: w,
    offsetParent: y,
    strategy: l
  }) : w);
  return {
    top: (_.top - C.top + v.top) / b.y,
    bottom: (C.bottom - _.bottom + v.bottom) / b.y,
    left: (_.left - C.left + v.left) / b.x,
    right: (C.right - _.right + v.right) / b.x
  };
}
const qv = 50, Yv = async (e, t, n) => {
  const {
    placement: r = "bottom",
    strategy: o = "absolute",
    middleware: i = [],
    platform: a
  } = n, s = a.detectOverflow ? a : {
    ...a,
    detectOverflow: Kv
  }, l = await (a.isRTL == null ? void 0 : a.isRTL(t));
  let c = await a.getElementRects({
    reference: e,
    floating: t,
    strategy: o
  }), {
    x: u,
    y: f
  } = Js(c, r, l), h = r, p = 0;
  const v = {};
  for (let g = 0; g < i.length; g++) {
    const m = i[g];
    if (!m)
      continue;
    const {
      name: _,
      fn: w
    } = m, {
      x: y,
      y: b,
      data: C,
      reset: P
    } = await w({
      x: u,
      y: f,
      initialPlacement: r,
      placement: h,
      strategy: o,
      middlewareData: v,
      rects: c,
      platform: s,
      elements: {
        reference: e,
        floating: t
      }
    });
    u = y ?? u, f = b ?? f, v[_] = {
      ...v[_],
      ...C
    }, P && p < qv && (p++, typeof P == "object" && (P.placement && (h = P.placement), P.rects && (c = P.rects === !0 ? await a.getElementRects({
      reference: e,
      floating: t,
      strategy: o
    }) : P.rects), {
      x: u,
      y: f
    } = Js(c, h, l)), g = -1);
  }
  return {
    x: u,
    y: f,
    placement: h,
    strategy: o,
    middlewareData: v
  };
}, Xv = (e) => ({
  name: "arrow",
  options: e,
  async fn(t) {
    const {
      x: n,
      y: r,
      placement: o,
      rects: i,
      platform: a,
      elements: s,
      middlewareData: l
    } = t, {
      element: c,
      padding: u = 0
    } = vn(e, t) || {};
    if (c == null)
      return {};
    const f = Eu(u), h = {
      x: n,
      y: r
    }, p = ki(o), v = Pi(p), g = await a.getDimensions(c), m = p === "y", _ = m ? "top" : "left", w = m ? "bottom" : "right", y = m ? "clientHeight" : "clientWidth", b = i.reference[v] + i.reference[p] - h[p] - i.floating[v], C = h[p] - i.reference[p], P = await (a.getOffsetParent == null ? void 0 : a.getOffsetParent(c));
    let O = P ? P[y] : 0;
    (!O || !await (a.isElement == null ? void 0 : a.isElement(P))) && (O = s.floating[y] || i.floating[v]);
    const N = b / 2 - C / 2, U = O / 2 - g[v] / 2 - 1, F = Tn(f[_], U), S = Tn(f[w], U), H = O - g[v] - S, I = O / 2 - g[v] / 2 + N, x = Su(F, I, H), D = !l.arrow && _2(o) != null && I !== x && i.reference[v] / 2 - (I < F ? F : S) - g[v] / 2 < 0, B = D ? I < F ? I - F : I - H : 0;
    return {
      [p]: h[p] + B,
      data: {
        [p]: x,
        centerOffset: I - x - B,
        ...D && {
          alignmentOffset: B
        }
      },
      reset: D
    };
  }
}), Qv = function(e) {
  return e === void 0 && (e = {}), {
    name: "flip",
    options: e,
    async fn(t) {
      var n, r;
      const {
        placement: o,
        middlewareData: i,
        rects: a,
        initialPlacement: s,
        platform: l,
        elements: c
      } = t, {
        mainAxis: u = !0,
        crossAxis: f = !0,
        fallbackPlacements: h,
        fallbackStrategy: p = "bestFit",
        fallbackAxisSideDirection: v = "none",
        flipAlignment: g = !0,
        ...m
      } = vn(e, t);
      if ((n = i.arrow) != null && n.alignmentOffset)
        return {};
      const _ = Hn(o), w = Jt(s), y = Hn(s) === s, b = await (l.isRTL == null ? void 0 : l.isRTL(c.floating)), C = h || (y || !g ? [cr(s)] : Wv(s)), P = v !== "none";
      !h && P && C.push(...Gv(s, g, v, b));
      const O = [s, ...C], N = await l.detectOverflow(t, m), U = [];
      let F = ((r = i.flip) == null ? void 0 : r.overflows) || [];
      if (u && U.push(N[_]), f) {
        const x = $v(o, a, b);
        U.push(N[x[0]], N[x[1]]);
      }
      if (F = [...F, {
        placement: o,
        overflows: U
      }], !U.every((x) => x <= 0)) {
        var S, H;
        const x = (((S = i.flip) == null ? void 0 : S.index) || 0) + 1, D = O[x];
        if (D && (!(f === "alignment" ? w !== Jt(D) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        F.every((k) => Jt(k.placement) === w ? k.overflows[0] > 0 : !0)))
          return {
            data: {
              index: x,
              overflows: F
            },
            reset: {
              placement: D
            }
          };
        let B = (H = F.filter((E) => E.overflows[0] <= 0).sort((E, k) => E.overflows[1] - k.overflows[1])[0]) == null ? void 0 : H.placement;
        if (!B)
          switch (p) {
            case "bestFit": {
              var I;
              const E = (I = F.filter((k) => {
                if (P) {
                  const Z = Jt(k.placement);
                  return Z === w || // Create a bias to the `y` side axis due to horizontal
                  // reading directions favoring greater width.
                  Z === "y";
                }
                return !0;
              }).map((k) => [k.placement, k.overflows.filter((Z) => Z > 0).reduce((Z, M) => Z + M, 0)]).sort((k, Z) => k[1] - Z[1])[0]) == null ? void 0 : I[0];
              E && (B = E);
              break;
            }
            case "initialPlacement":
              B = s;
              break;
          }
        if (o !== B)
          return {
            reset: {
              placement: B
            }
          };
      }
      return {};
    }
  };
};
function e1(e, t) {
  return {
    top: e.top - t.height,
    right: e.right - t.width,
    bottom: e.bottom - t.height,
    left: e.left - t.width
  };
}
function t1(e) {
  return Fv.some((t) => e[t] >= 0);
}
const Jv = function(e) {
  return e === void 0 && (e = {}), {
    name: "hide",
    options: e,
    async fn(t) {
      const {
        rects: n,
        platform: r
      } = t, {
        strategy: o = "referenceHidden",
        ...i
      } = vn(e, t);
      switch (o) {
        case "referenceHidden": {
          const a = await r.detectOverflow(t, {
            ...i,
            elementContext: "reference"
          }), s = e1(a, n.reference);
          return {
            data: {
              referenceHiddenOffsets: s,
              referenceHidden: t1(s)
            }
          };
        }
        case "escaped": {
          const a = await r.detectOverflow(t, {
            ...i,
            altBoundary: !0
          }), s = e1(a, n.floating);
          return {
            data: {
              escapedOffsets: s,
              escaped: t1(s)
            }
          };
        }
        default:
          return {};
      }
    }
  };
}, Mu = /* @__PURE__ */ new Set(["left", "top"]);
async function ey(e, t) {
  const {
    placement: n,
    platform: r,
    elements: o
  } = e, i = await (r.isRTL == null ? void 0 : r.isRTL(o.floating)), a = Hn(n), s = _2(n), l = Jt(n) === "y", c = Mu.has(a) ? -1 : 1, u = i && l ? -1 : 1, f = vn(t, e);
  let {
    mainAxis: h,
    crossAxis: p,
    alignmentAxis: v
  } = typeof f == "number" ? {
    mainAxis: f,
    crossAxis: 0,
    alignmentAxis: null
  } : {
    mainAxis: f.mainAxis || 0,
    crossAxis: f.crossAxis || 0,
    alignmentAxis: f.alignmentAxis
  };
  return s && typeof v == "number" && (p = s === "end" ? v * -1 : v), l ? {
    x: p * u,
    y: h * c
  } : {
    x: h * c,
    y: p * u
  };
}
const ty = function(e) {
  return e === void 0 && (e = 0), {
    name: "offset",
    options: e,
    async fn(t) {
      var n, r;
      const {
        x: o,
        y: i,
        placement: a,
        middlewareData: s
      } = t, l = await ey(t, e);
      return a === ((n = s.offset) == null ? void 0 : n.placement) && (r = s.arrow) != null && r.alignmentOffset ? {} : {
        x: o + l.x,
        y: i + l.y,
        data: {
          ...l,
          placement: a
        }
      };
    }
  };
}, ny = function(e) {
  return e === void 0 && (e = {}), {
    name: "shift",
    options: e,
    async fn(t) {
      const {
        x: n,
        y: r,
        placement: o,
        platform: i
      } = t, {
        mainAxis: a = !0,
        crossAxis: s = !1,
        limiter: l = {
          fn: (w) => {
            let {
              x: y,
              y: b
            } = w;
            return {
              x: y,
              y: b
            };
          }
        },
        ...c
      } = vn(e, t), u = {
        x: n,
        y: r
      }, f = await i.detectOverflow(t, c), h = Jt(o), p = Ii(h);
      let v = u[p], g = u[h];
      const m = (w, y) => Su(y + f[w === "y" ? "top" : "left"], y, y - f[w === "y" ? "bottom" : "right"]);
      a && (v = m(p, v)), s && (g = m(h, g));
      const _ = l.fn({
        ...t,
        [p]: v,
        [h]: g
      });
      return {
        ..._,
        data: {
          x: _.x - n,
          y: _.y - r,
          enabled: {
            [p]: a,
            [h]: s
          }
        }
      };
    }
  };
}, ry = function(e) {
  return e === void 0 && (e = {}), {
    options: e,
    fn(t) {
      var n, r;
      const {
        x: o,
        y: i,
        placement: a,
        rects: s,
        middlewareData: l
      } = t, {
        offset: c = 0,
        mainAxis: u = !0,
        crossAxis: f = !0
      } = vn(e, t), h = {
        x: o,
        y: i
      }, p = Jt(a), v = Ii(p);
      let g = h[v], m = h[p];
      const _ = vn(c, t), w = typeof _ == "number" ? {
        mainAxis: _,
        crossAxis: 0
      } : {
        mainAxis: (n = _.mainAxis) != null ? n : 0,
        crossAxis: (r = _.crossAxis) != null ? r : 0
      };
      if (u) {
        const C = v === "y" ? "height" : "width", P = s.reference[v] - s.floating[C] + w.mainAxis, O = s.reference[v] + s.reference[C] - w.mainAxis;
        g < P ? g = P : g > O && (g = O);
      }
      if (f) {
        var y, b;
        const C = v === "y" ? "width" : "height", P = Mu.has(Hn(a)), O = s.reference[p] - s.floating[C] + (P && ((y = l.offset) == null ? void 0 : y[p]) || 0) + (P ? 0 : w.crossAxis), N = s.reference[p] + s.reference[C] + (P ? 0 : ((b = l.offset) == null ? void 0 : b[p]) || 0) - (P ? w.crossAxis : 0);
        m < O ? m = O : m > N && (m = N);
      }
      return {
        [v]: g,
        [p]: m
      };
    }
  };
}, oy = function(e) {
  return e === void 0 && (e = {}), {
    name: "size",
    options: e,
    async fn(t) {
      const {
        placement: n,
        rects: r,
        platform: o,
        elements: i
      } = t, {
        apply: a = () => {
        },
        ...s
      } = vn(e, t), l = await o.detectOverflow(t, s), c = Hn(n), u = _2(n), f = Jt(n) === "y", {
        width: h,
        height: p
      } = r.floating;
      let v, g;
      c === "top" || c === "bottom" ? (v = c, g = u === (await (o.isRTL == null ? void 0 : o.isRTL(i.floating)) ? "start" : "end") ? "left" : "right") : (g = c, v = u === "end" ? "top" : "bottom");
      const m = p - l.top - l.bottom, _ = h - l.left - l.right, w = Tn(p - l[v], m), y = Tn(h - l[g], _), b = t.middlewareData.shift, C = !b;
      let P = w, O = y;
      b != null && b.enabled.x && (O = _), b != null && b.enabled.y && (P = m), C && !u && (f ? O = h - 2 * hn(l.left, l.right) : P = p - 2 * hn(l.top, l.bottom)), await a({
        ...t,
        availableWidth: O,
        availableHeight: P
      });
      const N = await o.getDimensions(i.floating);
      return h !== N.width || p !== N.height ? {
        reset: {
          rects: !0
        }
      } : {};
    }
  };
};
function Dr() {
  return typeof window < "u";
}
function L2(e) {
  return Iu(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function bt(e) {
  var t;
  return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function bn(e) {
  var t;
  return (t = (Iu(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement;
}
function Iu(e) {
  return Dr() ? e instanceof Node || e instanceof bt(e).Node : !1;
}
function an(e) {
  return Dr() ? e instanceof Element || e instanceof bt(e).Element : !1;
}
function Nn(e) {
  return Dr() ? e instanceof HTMLElement || e instanceof bt(e).HTMLElement : !1;
}
function n1(e) {
  return !Dr() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof bt(e).ShadowRoot;
}
function Ar(e) {
  const {
    overflow: t,
    overflowX: n,
    overflowY: r,
    display: o
  } = sn(e);
  return /auto|scroll|overlay|hidden|clip/.test(t + r + n) && o !== "inline" && o !== "contents";
}
function iy(e) {
  return /^(table|td|th)$/.test(L2(e));
}
function Nr(e) {
  try {
    if (e.matches(":popover-open"))
      return !0;
  } catch {
  }
  try {
    return e.matches(":modal");
  } catch {
    return !1;
  }
}
const ay = /transform|translate|scale|rotate|perspective|filter/, sy = /paint|layout|strict|content/, On = (e) => !!e && e !== "none";
let co;
function Ti(e) {
  const t = an(e) ? sn(e) : e;
  return On(t.transform) || On(t.translate) || On(t.scale) || On(t.rotate) || On(t.perspective) || !Hi() && (On(t.backdropFilter) || On(t.filter)) || ay.test(t.willChange || "") || sy.test(t.contain || "");
}
function cy(e) {
  let t = Un(e);
  for (; Nn(t) && !j2(t); ) {
    if (Ti(t))
      return t;
    if (Nr(t))
      return null;
    t = Un(t);
  }
  return null;
}
function Hi() {
  return co == null && (co = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), co;
}
function j2(e) {
  return /^(html|body|#document)$/.test(L2(e));
}
function sn(e) {
  return bt(e).getComputedStyle(e);
}
function Rr(e) {
  return an(e) ? {
    scrollLeft: e.scrollLeft,
    scrollTop: e.scrollTop
  } : {
    scrollLeft: e.scrollX,
    scrollTop: e.scrollY
  };
}
function Un(e) {
  if (L2(e) === "html")
    return e;
  const t = (
    // Step into the shadow DOM of the parent of a slotted node.
    e.assignedSlot || // DOM Element detected.
    e.parentNode || // ShadowRoot detected.
    n1(e) && e.host || // Fallback.
    bn(e)
  );
  return n1(t) ? t.host : t;
}
function Pu(e) {
  const t = Un(e);
  return j2(t) ? (e.ownerDocument || e).body : Nn(t) && Ar(t) ? t : Pu(t);
}
function K2(e, t, n) {
  var r;
  t === void 0 && (t = []), n === void 0 && (n = !0);
  const o = Pu(e), i = o === ((r = e.ownerDocument) == null ? void 0 : r.body), a = bt(o);
  if (i) {
    const s = Vo(a);
    return t.concat(a, a.visualViewport || [], Ar(o) ? o : [], s && n ? K2(s) : []);
  } else
    return t.concat(o, K2(o, [], n));
}
function Vo(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
function ku(e) {
  const t = sn(e);
  let n = parseFloat(t.width) || 0, r = parseFloat(t.height) || 0;
  const o = Nn(e), i = o ? e.offsetWidth : n, a = o ? e.offsetHeight : r, s = sr(n) !== i || sr(r) !== a;
  return s && (n = i, r = a), {
    width: n,
    height: r,
    $: s
  };
}
function Di(e) {
  return an(e) ? e : e.contextElement;
}
function s2(e) {
  const t = Di(e);
  if (!Nn(t))
    return pn(1);
  const n = t.getBoundingClientRect(), {
    width: r,
    height: o,
    $: i
  } = ku(t);
  let a = (i ? sr(n.width) : n.width) / r, s = (i ? sr(n.height) : n.height) / o;
  return (!a || !Number.isFinite(a)) && (a = 1), (!s || !Number.isFinite(s)) && (s = 1), {
    x: a,
    y: s
  };
}
const ly = /* @__PURE__ */ pn(0);
function Tu(e) {
  const t = bt(e);
  return !Hi() || !t.visualViewport ? ly : {
    x: t.visualViewport.offsetLeft,
    y: t.visualViewport.offsetTop
  };
}
function uy(e, t, n) {
  return t === void 0 && (t = !1), !!n && t && n === bt(e);
}
function Gn(e, t, n, r) {
  t === void 0 && (t = !1), n === void 0 && (n = !1);
  const o = e.getBoundingClientRect(), i = Di(e);
  let a = pn(1);
  t && (r ? an(r) && (a = s2(r)) : a = s2(e));
  const s = uy(i, n, r) ? Tu(i) : pn(0);
  let l = (o.left + s.x) / a.x, c = (o.top + s.y) / a.y, u = o.width / a.x, f = o.height / a.y;
  if (i && r) {
    const h = bt(i), p = an(r) ? bt(r) : r;
    let v = h, g = Vo(v);
    for (; g && p !== v; ) {
      const m = s2(g), _ = g.getBoundingClientRect(), w = sn(g), y = _.left + (g.clientLeft + parseFloat(w.paddingLeft)) * m.x, b = _.top + (g.clientTop + parseFloat(w.paddingTop)) * m.y;
      l *= m.x, c *= m.y, u *= m.x, f *= m.y, l += y, c += b, v = bt(g), g = Vo(v);
    }
  }
  return lr({
    width: u,
    height: f,
    x: l,
    y: c
  });
}
function Or(e, t) {
  const n = Rr(e).scrollLeft;
  return t ? t.left + n : Gn(bn(e)).left + n;
}
function Hu(e, t) {
  const n = e.getBoundingClientRect(), r = n.left + t.scrollLeft - Or(e, n), o = n.top + t.scrollTop;
  return {
    x: r,
    y: o
  };
}
function dy(e) {
  let {
    elements: t,
    rect: n,
    offsetParent: r,
    strategy: o
  } = e;
  const i = o === "fixed", a = bn(r), s = t ? Nr(t.floating) : !1;
  if (r === a || s && i)
    return n;
  let l = {
    scrollLeft: 0,
    scrollTop: 0
  }, c = pn(1);
  const u = pn(0), f = Nn(r);
  if ((f || !i) && ((L2(r) !== "body" || Ar(a)) && (l = Rr(r)), f)) {
    const p = Gn(r);
    c = s2(r), u.x = p.x + r.clientLeft, u.y = p.y + r.clientTop;
  }
  const h = a && !f && !i ? Hu(a, l) : pn(0);
  return {
    width: n.width * c.x,
    height: n.height * c.y,
    x: n.x * c.x - l.scrollLeft * c.x + u.x + h.x,
    y: n.y * c.y - l.scrollTop * c.y + u.y + h.y
  };
}
function fy(e) {
  return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function hy(e) {
  const t = Rr(e), n = e.ownerDocument.body, r = hn(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth), o = hn(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight);
  let i = -t.scrollLeft + Or(e);
  const a = -t.scrollTop;
  return sn(n).direction === "rtl" && (i += hn(e.clientWidth, n.clientWidth) - r), {
    width: r,
    height: o,
    x: i,
    y: a
  };
}
const py = 25;
function my(e, t, n) {
  n === void 0 && (n = "viewport");
  const r = n === "layoutViewport", o = bt(e), i = bn(e), a = o.visualViewport;
  let s = i.clientWidth, l = i.clientHeight, c = 0, u = 0;
  if (a) {
    const h = !Hi() || t === "fixed";
    r ? h || (c = -a.offsetLeft, u = -a.offsetTop) : (s = a.width, l = a.height, h && (c = a.offsetLeft, u = a.offsetTop));
  }
  if (Or(i) <= 0) {
    const h = i.ownerDocument, p = h.body, v = getComputedStyle(p), g = h.compatMode === "CSS1Compat" && parseFloat(v.marginLeft) + parseFloat(v.marginRight) || 0, m = Math.abs(i.clientWidth - p.clientWidth - g), _ = getComputedStyle(i).scrollbarGutter === "stable both-edges" ? m / 2 : m;
    _ <= py && (s -= _);
  }
  return {
    width: s,
    height: l,
    x: c,
    y: u
  };
}
function gy(e, t) {
  const n = Gn(e, !0, t === "fixed"), r = n.top + e.clientTop, o = n.left + e.clientLeft, i = s2(e), a = e.clientWidth * i.x, s = e.clientHeight * i.y, l = o * i.x, c = r * i.y;
  return {
    width: a,
    height: s,
    x: l,
    y: c
  };
}
function r1(e, t, n) {
  let r;
  if (t === "viewport" || t === "layoutViewport")
    r = my(e, n, t);
  else if (t === "document")
    r = hy(bn(e));
  else if (an(t))
    r = gy(t, n);
  else {
    const o = Tu(e);
    r = {
      x: t.x - o.x,
      y: t.y - o.y,
      width: t.width,
      height: t.height
    };
  }
  return lr(r);
}
function vy(e, t) {
  const n = t.get(e);
  if (n)
    return n;
  let r = K2(e, [], !1).filter((s) => an(s) && L2(s) !== "body"), o = null;
  const i = sn(e).position === "fixed";
  let a = i ? Un(e) : e;
  for (; an(a) && !j2(a); ) {
    const s = sn(a), l = Ti(a), c = o ? o.position : i ? "fixed" : "";
    !l && (c === "fixed" || c === "absolute" && s.position === "static") ? r = r.filter((f) => f !== a) : o = s, a = Un(a);
  }
  return t.set(e, r), r;
}
function yy(e) {
  let {
    element: t,
    boundary: n,
    rootBoundary: r,
    strategy: o
  } = e;
  const a = [...n === "clippingAncestors" ? Nr(t) ? [] : vy(t, this._c) : [].concat(n), r], s = r1(t, a[0], o);
  let l = s.top, c = s.right, u = s.bottom, f = s.left;
  for (let h = 1; h < a.length; h++) {
    const p = r1(t, a[h], o);
    l = hn(p.top, l), c = Tn(p.right, c), u = Tn(p.bottom, u), f = hn(p.left, f);
  }
  return {
    width: c - f,
    height: u - l,
    x: f,
    y: l
  };
}
function Cy(e) {
  const {
    width: t,
    height: n
  } = ku(e);
  return {
    width: t,
    height: n
  };
}
function wy(e, t, n) {
  const r = Nn(t), o = bn(t), i = n === "fixed", a = Gn(e, !0, i, t);
  let s = {
    scrollLeft: 0,
    scrollTop: 0
  };
  const l = pn(0);
  if ((r || !i) && ((L2(t) !== "body" || Ar(o)) && (s = Rr(t)), r)) {
    const h = Gn(t, !0, i, t);
    l.x = h.x + t.clientLeft, l.y = h.y + t.clientTop;
  }
  !r && o && (l.x = Or(o));
  const c = o && !r && !i ? Hu(o, s) : pn(0), u = a.left + s.scrollLeft - l.x - c.x, f = a.top + s.scrollTop - l.y - c.y;
  return {
    x: u,
    y: f,
    width: a.width,
    height: a.height
  };
}
function lo(e) {
  return sn(e).position === "static";
}
function o1(e, t) {
  if (!Nn(e) || sn(e).position === "fixed")
    return null;
  if (t)
    return t(e);
  let n = e.offsetParent;
  return bn(e) === n && (n = n.ownerDocument.body), n;
}
function Du(e, t) {
  const n = bt(e);
  if (Nr(e))
    return n;
  if (!Nn(e)) {
    let o = Un(e);
    for (; o && !j2(o); ) {
      if (an(o) && !lo(o))
        return o;
      o = Un(o);
    }
    return n;
  }
  let r = o1(e, t);
  for (; r && iy(r) && lo(r); )
    r = o1(r, t);
  return r && j2(r) && lo(r) && !Ti(r) ? n : r || cy(e) || n;
}
const by = async function(e) {
  const t = this.getOffsetParent || Du, n = this.getDimensions, r = await n(e.floating);
  return {
    reference: wy(e.reference, await t(e.floating), e.strategy),
    floating: {
      x: 0,
      y: 0,
      width: r.width,
      height: r.height
    }
  };
};
function xy(e) {
  return sn(e).direction === "rtl";
}
const _y = {
  convertOffsetParentRelativeRectToViewportRelativeRect: dy,
  getDocumentElement: bn,
  getClippingRect: yy,
  getOffsetParent: Du,
  getElementRects: by,
  getClientRects: fy,
  getDimensions: Cy,
  getScale: s2,
  isElement: an,
  isRTL: xy
};
function Au(e, t) {
  return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function Ly(e, t, n) {
  let r = null, o;
  const i = bn(e);
  function a() {
    var u;
    clearTimeout(o), (u = r) == null || u.disconnect(), r = null;
  }
  function s(u, f) {
    u === void 0 && (u = !1), f === void 0 && (f = 1), a();
    const h = e.getBoundingClientRect(), {
      left: p,
      top: v,
      width: g,
      height: m
    } = h;
    if (u || t(), !g || !m)
      return;
    const _ = M0(v), w = M0(i.clientWidth - (p + g)), y = M0(i.clientHeight - (v + m)), b = M0(p), P = {
      rootMargin: -_ + "px " + -w + "px " + -y + "px " + -b + "px",
      threshold: hn(0, Tn(1, f)) || 1
    };
    let O = !0;
    function N(U) {
      const F = U[0].intersectionRatio;
      if (!Au(h, e.getBoundingClientRect()))
        return s();
      if (F !== f) {
        if (!O)
          return s();
        F ? s(!1, F) : o = setTimeout(() => {
          s(!1, 1e-7);
        }, 1e3);
      }
      O = !1;
    }
    try {
      r = new IntersectionObserver(N, {
        ...P,
        // Handle <iframe>s
        root: i.ownerDocument
      });
    } catch {
      r = new IntersectionObserver(N, P);
    }
    r.observe(e);
  }
  const l = bt(e), c = () => s(n);
  return l.addEventListener("resize", c), s(!0), () => {
    l.removeEventListener("resize", c), a();
  };
}
function Sy(e, t, n, r) {
  r === void 0 && (r = {});
  const {
    ancestorScroll: o = !0,
    ancestorResize: i = !0,
    elementResize: a = typeof ResizeObserver == "function",
    layoutShift: s = typeof IntersectionObserver == "function",
    animationFrame: l = !1
  } = r, c = Di(e), u = o || i ? [...c ? K2(c) : [], ...t ? K2(t) : []] : [];
  u.forEach((_) => {
    o && _.addEventListener("scroll", n), i && _.addEventListener("resize", n);
  });
  const f = c && s ? Ly(c, n, i) : null;
  let h = -1, p = null;
  a && (p = new ResizeObserver((_) => {
    let [w] = _;
    w && w.target === c && p && t && (p.unobserve(t), cancelAnimationFrame(h), h = requestAnimationFrame(() => {
      var y;
      (y = p) == null || y.observe(t);
    })), n();
  }), c && !l && p.observe(c), t && p.observe(t));
  let v, g = l ? Gn(e) : null;
  l && m();
  function m() {
    const _ = Gn(e);
    g && !Au(g, _) && n(), g = _, v = requestAnimationFrame(m);
  }
  return n(), () => {
    var _;
    u.forEach((w) => {
      o && w.removeEventListener("scroll", n), i && w.removeEventListener("resize", n);
    }), f?.(), (_ = p) == null || _.disconnect(), p = null, l && cancelAnimationFrame(v);
  };
}
const Ey = ty, My = ny, Iy = Qv, Py = oy, ky = Jv, i1 = Xv, Ty = ry, Hy = (e, t, n) => {
  const r = /* @__PURE__ */ new Map(), o = n ?? {}, i = {
    ..._y,
    ...o.platform,
    _c: r
  };
  return Yv(e, t, {
    ...o,
    platform: i
  });
};
function Nu(e) {
  return e.split("-")[0];
}
const n0 = e0([wg], [vi]);
n0.useContext;
n0.useScopedContext;
const Ru = n0.useProviderContext, Dy = n0.ContextProvider, Ou = n0.ScopedContextProvider, Ay = "div", A2 = /* @__PURE__ */ new WeakMap(), Bu = 4;
function a1(e = 0, t = 0, n = 0, r = 0) {
  if (typeof DOMRect == "function") return new DOMRect(e, t, n, r);
  const o = {
    x: e,
    y: t,
    width: n,
    height: r,
    top: t,
    right: e + n,
    bottom: t + r,
    left: e
  };
  return {
    ...o,
    toJSON: () => o
  };
}
function Ny(e) {
  if (!e) return a1();
  const { x: t, y: n, width: r, height: o } = e;
  return a1(t, n, r, o);
}
function Ry(e, t) {
  return {
    contextElement: e || void 0,
    getBoundingClientRect: () => {
      const n = e, r = t?.(n);
      return r || !n ? Ny(r) : n.getBoundingClientRect();
    }
  };
}
function Oy(e) {
  return /^(?:top|bottom|left|right)(?:-(?:start|end))?$/.test(e);
}
function s1(e) {
  const t = window.devicePixelRatio || 1;
  return Math.round(e * t) / t;
}
function By(e) {
  return typeof e == "number" ? e : Math.max(e.left ?? 0, e.right ?? 0);
}
function Fy(e, t) {
  return Ey(({ placement: n }) => {
    const r = (e?.clientHeight || 0) / 2, o = typeof t.gutter == "number" ? t.gutter + r : t.gutter ?? r;
    return {
      crossAxis: n.split("-")[1] ? void 0 : t.shift,
      mainAxis: o,
      alignmentAxis: t.shift
    };
  });
}
function Vy(e) {
  if (e.flip === !1) return;
  const t = typeof e.flip == "string" ? e.flip.split(" ") : void 0;
  return Xn(!t || t.every(Oy), process.env.NODE_ENV !== "production" && "`flip` expects a spaced-delimited list of placements"), Iy({
    padding: e.overflowPadding,
    fallbackPlacements: t
  });
}
function $y(e) {
  if (!(!e.slide && !e.overlap))
    return My({
      mainAxis: e.slide,
      crossAxis: e.overlap,
      padding: e.overflowPadding,
      limiter: Ty()
    });
}
function Wy(e, t) {
  return Py({
    padding: e.overflowPadding,
    apply({ elements: n, availableWidth: r, availableHeight: o, rects: i }) {
      if (t?.()) return;
      const a = n.floating, s = Math.round(i.reference.width);
      r = Math.floor(r), o = Math.floor(o), a.style.setProperty("--popover-anchor-width", `${s}px`), a.style.setProperty("--popover-available-width", `${r}px`), a.style.setProperty("--popover-available-height", `${o}px`), e.sameWidth && (a.style.width = `${s}px`), e.fitViewport && (a.style.maxWidth = `${r}px`, a.style.maxHeight = `${o}px`);
    }
  });
}
function c1(e, t) {
  const n = Number.parseFloat(e);
  return Number.isNaN(n) ? 0 : e.endsWith("%") ? n * t / 100 : n;
}
function Zy(e, t, n) {
  const [r = "", o = r] = e.split(" ");
  return {
    x: c1(r, t),
    y: c1(o, n)
  };
}
function I0(e, t, n) {
  const r = t + n;
  return r <= e ? 1 : e / r;
}
function zy(e, t) {
  const n = Pt(e).getComputedStyle(e), r = e.offsetWidth, o = e.offsetHeight, i = (h) => Zy(n.getPropertyValue(h), r, o), a = i("border-top-left-radius"), s = i("border-top-right-radius"), l = i("border-bottom-right-radius"), c = i("border-bottom-left-radius"), u = Math.min(I0(r, a.x, s.x), I0(r, c.x, l.x), I0(o, a.y, c.y), I0(o, s.y, l.y)), f = (h) => Math.max(Bu, h * u);
  switch (Nu(t)) {
    case "top":
      return {
        left: f(c.x),
        right: f(l.x)
      };
    case "bottom":
      return {
        left: f(a.x),
        right: f(s.x)
      };
    case "left":
      return {
        top: f(s.y),
        bottom: f(l.y)
      };
    case "right":
      return {
        top: f(a.y),
        bottom: f(c.y)
      };
  }
}
function Uy(e, t, n) {
  if (e)
    return t.arrowPadding != null || !n ? i1({
      element: e,
      padding: t.arrowPadding ?? Bu
    }) : i1(({ placement: r }) => ({
      element: e,
      padding: zy(n, r)
    }));
}
const Fu = Ht(function({ store: t, modal: n = !1, portal: r = n, preserveTabOrder: o = !0, autoFocusOnShow: i = !0, wrapperProps: a, fixed: s = !1, flip: l = !0, shift: c = 0, slide: u = !0, overlap: f = !1, sameWidth: h = !1, fitViewport: p = !1, gutter: v, arrowPadding: g, overflowPadding: m = 8, getAnchorRect: _, updatePosition: w, hideWhenAnchorHidden: y = !1, ...b }) {
  const C = Ru();
  t = t || C, Xn(t, process.env.NODE_ENV !== "production" && "Popover must receive a `store` prop or be wrapped in a PopoverProvider component.");
  const P = $e(t, "arrowElement"), O = $e(t, "anchorElement"), N = o && r && !n, U = $e(t, N ? ["disclosureElement"] : [], (ee) => N ? ee.disclosureElement : null), F = $e(t, "popoverElement"), S = $e(t, "unstable_placing"), H = $e(t, "contentElement"), I = $e(t, "placement"), x = $e(t, "mounted"), D = $e(t, "rendered"), B = ne(null), E = ne(null), k = !!F && E.current === F, Z = !S || k, M = Qt(i), L = Me((ee) => {
    const J = M(ee);
    return t?.getState().unstable_placing || (E.current = F), J;
  });
  me(() => kt(t, ["open"], () => {
    E.current = null;
  }), [t]);
  const { portalRef: A, domReady: $ } = di(r, b.portalRef), W = Me(_), K = Me(w), G = !!w, q = typeof m == "number" ? m : m.top ?? 0, re = typeof m == "number" ? m : m.right ?? 0, oe = typeof m == "number" ? m : m.bottom ?? 0, X = typeof m == "number" ? m : m.left ?? 0, te = !x && yi(x, b.hidden, b.alwaysVisible);
  me(() => {
    if (x && t?.setState("unstable_placing", !0), !F?.isConnected) return;
    const ee = {
      top: q,
      right: re,
      bottom: oe,
      left: X
    };
    if (F.style.setProperty("--popover-overflow-padding", `${By(ee)}px`), te && !G) return;
    const J = Ry(O, W);
    let Ce = !1, fe = !1, ge = !1;
    const Ge = () => !!(Ce || !F.isConnected), je = () => {
      if (ui(F)) return !0;
      const qe = t?.getState().contentElement, Lt = (dt) => Oe(F, dt) ? !0 : qe ? _i(dt, qe) : !1, Qe = jt(F, { frame: !1 });
      if (Qe && Lt(Qe)) return !0;
      let Ue = wi(F);
      for (; Ue; ) {
        if (Lt(Ue)) return !0;
        Ue = Ue.shadowRoot?.activeElement ?? null;
      }
      return !1;
    }, We = (qe = !1) => {
      if (!qe) {
        ge = !0;
        return;
      }
      ge && (O && !O.isConnected || t?.getState().open && (je() || (ge = !1, t.hide())));
    }, Ke = async () => {
      if (Ge() || !x) return;
      P || (B.current = B.current || document.createElement("div"));
      const qe = P || B.current, Lt = [
        Fy(qe, {
          gutter: v,
          shift: c
        }),
        Vy({
          flip: l,
          overflowPadding: ee
        }),
        $y({
          slide: u,
          overlap: f,
          overflowPadding: ee
        }),
        Uy(qe, { arrowPadding: g }, P && t?.getState().contentElement),
        Wy({
          sameWidth: h,
          fitViewport: p,
          overflowPadding: ee
        }, Ge),
        y && ky({
          strategy: "referenceHidden",
          rootBoundary: "document"
        })
      ], Qe = await Hy(J, F, {
        placement: I,
        strategy: s ? "fixed" : "absolute",
        middleware: Lt
      });
      if (Ge()) return;
      t?.setState("currentPlacement", Qe.placement);
      const Ue = s1(Qe.x), dt = s1(Qe.y);
      if (Object.assign(F.style, {
        top: "0",
        left: "0",
        transform: `translate3d(${Ue}px,${dt}px,0)`
      }), fe = !0, qe && Qe.middlewareData.arrow) {
        const { x: et, y: yt } = Qe.middlewareData.arrow, r2 = Nu(Qe.placement), ft = qe.clientWidth / 2, xn = qe.clientHeight / 2, m0 = et != null ? et + ft : -ft, g0 = yt != null ? yt + xn : -xn;
        F.style.setProperty("--popover-transform-origin", {
          top: `${m0}px calc(100% + ${xn}px)`,
          bottom: `${m0}px ${-xn}px`,
          left: `calc(100% + ${ft}px) ${g0}px`,
          right: `${-ft}px ${g0}px`
        }[r2]), Object.assign(qe.style, {
          left: et != null ? `${et}px` : "",
          top: yt != null ? `${yt}px` : "",
          right: "",
          bottom: "",
          [r2]: "100%"
        });
      }
      y && We(Qe.middlewareData.hide?.referenceHidden);
    }, un = Sy(J, F, async () => {
      if (!Ge()) {
        try {
          G ? await K({ updatePosition: Ke }) : await Ke();
        } catch (qe) {
          throw fe && !Ge() && t?.setState("unstable_placing", !1), qe;
        }
        Ge() || t?.setState("unstable_placing", !1);
      }
    }, { elementResize: typeof ResizeObserver == "function" });
    return () => {
      Ce = !0, un();
    };
  }, [
    t,
    D,
    F,
    P,
    O,
    I,
    x,
    te,
    $,
    s,
    l,
    c,
    u,
    f,
    h,
    p,
    v,
    g,
    q,
    re,
    oe,
    X,
    W,
    G,
    K,
    y
  ]), me(() => {
    if (!x || !$ || !F?.isConnected || !H?.isConnected) return;
    const ee = () => {
      F.style.zIndex = getComputedStyle(H).zIndex;
    };
    ee();
    let J = requestAnimationFrame(() => {
      J = requestAnimationFrame(ee);
    });
    return () => cancelAnimationFrame(J);
  }, [
    x,
    $,
    F,
    H
  ]), me(() => {
    if (!t) return;
    const ee = t;
    A2.set(ee, (A2.get(ee) ?? 0) + 1);
    const J = kt(ee, ["mounted"], (Ce) => {
      ee.setState("unstable_placing", Ce.mounted);
    });
    return () => {
      J(), A2.set(ee, (A2.get(ee) ?? 1) - 1), queueMicrotask(() => {
        A2.get(ee) || ee.setState("unstable_placing", !1);
      });
    };
  }, [t]);
  const z = s ? "fixed" : "absolute";
  return b = Nt(b, (ee) => /* @__PURE__ */ d("div", {
    ...a,
    style: {
      position: z,
      top: 0,
      left: 0,
      width: "max-content",
      ...a?.style
    },
    ref: t?.setPopoverElement,
    children: ee
  }), [
    t,
    z,
    a
  ]), b = Nt(b, (ee) => /* @__PURE__ */ d(Ou, {
    value: t,
    children: ee
  }), [t]), b = {
    "data-placing": S || void 0,
    ...b,
    style: {
      position: "relative",
      ...b.style
    }
  }, b = _u({
    store: t,
    modal: n,
    portal: r,
    preserveTabOrder: o,
    preserveTabOrderAnchor: U || O,
    autoFocusOnShow: Z && !!i && L,
    ...b,
    portalRef: A,
    unstable_wrapperElement: F
  }), b;
});
Hr(nt(function(t) {
  const n = Fu(t);
  return Tt(Ay, n);
}), Ru);
const F2 = /* @__PURE__ */ new Set(), $o = /* @__PURE__ */ new Set();
let p2 = /* @__PURE__ */ new WeakMap(), P0 = null;
function Ai(e) {
  return Be(tr(e.target) ? e.target : null);
}
function l1(e) {
  const t = [];
  for (let n = e; n; n = n.parentElement) t.push(n);
  return t;
}
function Gy() {
  const e = /* @__PURE__ */ new Map();
  for (const t of F2) {
    const n = t.getElement();
    if (!n) continue;
    const r = e.get(n);
    if (r) {
      r.push(t);
      continue;
    }
    e.set(n, [t]);
  }
  return e;
}
function u1(e, t) {
  return e.flatMap((n) => t.get(n) ?? []);
}
const jy = /* @__PURE__ */ new Set([
  "Shift",
  "Control",
  "Alt",
  "Meta"
]);
function Br(e) {
  const t = p2.get(Ai(e));
  t && (t.armed = !1);
}
function Ky(e) {
  jy.has(e.key) || Br(e);
}
function qy(e) {
  if (e.pointerType !== "mouse" || e.buttons) {
    Br(e);
    return;
  }
  const t = Ai(e), n = p2.get(t), r = vt(e.target) ? e.target : null, o = !n || n.armed || n.x !== e.clientX || n.y !== e.clientY, i = !!r && kn(r);
  p2.set(t, {
    x: e.clientX,
    y: e.clientY,
    target: r,
    armed: o && !i
  });
}
function Yy(e) {
  const { relatedTarget: t } = e, n = !t, r = vt(t) && kn(t);
  !n && !r || Br(e);
}
function Xy(e) {
  const t = Ai(e), n = p2.get(t);
  if (!n?.armed) return;
  const r = Gy(), o = new Set(u1(l1(n.target), r));
  n.target = t.elementFromPoint(n.x, n.y);
  const i = l1(n.target);
  for (const s of u1(i, r))
    o.has(s) || s.canHover(e) && s.hover();
  const a = {
    x: n.x,
    y: n.y,
    document: t
  };
  for (const s of $o) s(e, i, a);
}
function Qy(e) {
  return F2.add(e), P0 || (P0 = lt(ze("pointermove", qy, !0), ze("pointerdown", Br, !0), ze("keydown", Ky, !0), ze("mouseout", Yy, !0), ze("scroll", Xy, !0))), () => {
    F2.delete(e), !F2.size && (P0?.(), P0 = null, p2 = /* @__PURE__ */ new WeakMap());
  };
}
function Jy(e) {
  return $o.add(e), () => {
    $o.delete(e);
  };
}
function eC(e, t) {
  for (const n of F2)
    if (n.store === t && n.getElement() === e)
      return n;
  return null;
}
function tC(e) {
  const t = p2.get(Be(e));
  return !t?.armed || !t.target ? !1 : Oe(e, t.target);
}
const r0 = e0([Dy], [Ou]);
r0.useContext;
r0.useScopedContext;
const Vu = r0.useProviderContext, nC = r0.ContextProvider, $u = r0.ScopedContextProvider;
function Wu(e) {
  return [e.clientX, e.clientY];
}
function rC(e, t) {
  const [n, r] = e;
  let o = !1;
  const i = t.length;
  for (let a = i, s = 0, l = a - 1; s < a; l = s++) {
    const c = t[s], u = t[l], f = t[l === 0 ? a - 1 : l - 1];
    if (c == null || u == null || f == null) return !1;
    const [h, p] = c, [v, g] = u, [, m] = f, _ = (p - g) * (n - h) - (h - v) * (r - p);
    if (g < p) {
      if (r >= g && r < p) {
        if (_ === 0) return !0;
        _ > 0 && (r === g ? r > m && (o = !o) : o = !o);
      }
    } else if (p < g) {
      if (r > p && r <= g) {
        if (_ === 0) return !0;
        _ < 0 && (r === g ? r < m && (o = !o) : o = !o);
      }
    } else if (r === p && (n >= v && n <= h || n >= h && n <= v)) return !0;
  }
  return o;
}
function oC(e, t) {
  const { top: n, right: r, bottom: o, left: i } = t, [a, s] = e;
  return [a < i ? "left" : a > r ? "right" : null, s < n ? "top" : s > o ? "bottom" : null];
}
function iC(e, t) {
  const n = e.getBoundingClientRect(), { top: r, right: o, bottom: i, left: a } = n, [s, l] = oC(t, n), c = [t];
  return s ? (l !== "top" && c.push([s === "left" ? a : o, r]), c.push([s === "left" ? o : a, r]), c.push([s === "left" ? o : a, i]), l !== "bottom" && c.push([s === "left" ? a : o, i])) : l === "top" ? (c.push([a, r]), c.push([a, i]), c.push([o, i]), c.push([o, r])) : (c.push([a, i]), c.push([a, r]), c.push([o, r]), c.push([o, i])), c;
}
function aC({ hideOnEscape: e, onClose: t, onEscapeClose: n }) {
  const r = ne(null);
  return {
    hideOnEscape: Me((o) => {
      if (er(e, o)) return !1;
      const i = {};
      return r.current = i, setTimeout(() => {
        r.current === i && (r.current = null);
      }), !0;
    }),
    onClose: Me((o) => {
      const i = r.current;
      r.current = null, t?.(o), !o.defaultPrevented && i && n();
    })
  };
}
const sC = "div", cC = 50;
function lC(e, t) {
  const n = Pt(e);
  if (t === n) return !1;
  let r = t, o = r.parent;
  for (; o !== n; ) {
    if (!o || o === r) return !1;
    r = o, o = r.parent;
  }
  for (const i of e.querySelectorAll("iframe")) if (i.contentWindow === r) return !0;
  return !1;
}
function ur(e) {
  if (ui(e)) return !0;
  const t = jt(e, { frame: !1 });
  if (t && Oe(e, t)) return !0;
  const n = wi(e);
  return n ? Oe(e, n) : !1;
}
function Wo(e, { path: t, view: n }) {
  return t.includes(e) ? !0 : n ? lC(e, n) : !1;
}
function uo({ target: e, card: t, hoverElements: n, nested: r }) {
  return !!(ur(t) || Wo(t, e) || n.some((o) => o && e.path.includes(o)) || r?.some((o) => ur(o) || Wo(o, e)));
}
function uC(e) {
  return e.getRootNode() === Be(e);
}
function d1({ event: e, element: t, enterPointRef: n, disablePointerEvents: r, refreshEnterPoint: o = !1 }) {
  const i = n.current;
  if (!i) return null;
  const a = Wu(e), s = iC(t, i);
  return rC(a, s) ? (o && (n.current = a), r(e) ? (e.preventDefault(), e.stopPropagation(), "blocked") : "passed") : null;
}
function dC({ store: e, ...t }) {
  const [n, r] = ve(!1), o = $e(e, "mounted");
  ie(() => {
    o || r(!1);
  }, [o]);
  const i = t.onFocus, a = Me((l) => {
    i?.(l), !l.defaultPrevented && r(!0);
  }), s = ne(null);
  return ie(() => kt(e, ["anchorElement"], (l) => {
    s.current = l.anchorElement;
  }), [e]), t = {
    autoFocusOnHide: n,
    finalFocus: s,
    ...t,
    onFocus: a
  }, t;
}
const f1 = Cn(null), Zu = Ht(function({ store: t, modal: n = !1, portal: r = n, hideOnEscape: o = !0, hideOnHoverOutside: i = !0, disablePointerEventsOnApproach: a = !!i, hideWhenAnchorHidden: s = !0, ...l }) {
  const c = Vu();
  t = t || c, Xn(t, process.env.NODE_ENV !== "production" && "Hovercard must receive a `store` prop or be wrapped in a HovercardProvider component.");
  const u = ne(null), f = ne([]), h = ne(0), p = ne(null), { portalRef: v, domReady: g } = di(r, l.portalRef), m = Tl(), _ = !!i, w = Qt(i), y = !!a, b = Qt(a), C = $e(t, "open"), P = $e(t, "mounted"), O = le(() => {
    window.clearTimeout(h.current), h.current = 0;
  }, []);
  ie(() => kt(t, ["open"], (I) => {
    I.open && O();
  }), [t, O]), ie(() => {
    if (!g || !P || !_ && !y) return;
    const I = u.current;
    if (!I) return;
    let x = [], D = !1;
    const B = (X) => {
      const te = {
        path: X.composedPath(),
        view: X.view
      };
      D = [I, ...f.current].some((z) => Wo(z, te));
    }, E = Pt(I);
    let k = 0, Z = 0, M = null, L = [], A = !1;
    const $ = () => {
      E.cancelAnimationFrame(k), k = 0;
    }, W = () => {
      if (!t) return;
      $();
      const { hideTimeout: X, timeout: te } = t.getState();
      h.current = window.setTimeout(() => {
        if (h.current = 0, !t) return;
        const { anchorElement: z, disclosureElement: ee } = t.getState();
        z && x.includes(z) || ee && x.includes(ee) || ur(I) || f.current.some(ur) || t.hide();
      }, X ?? te);
    }, K = (X, te) => {
      const z = Pt(te), ee = new z.MouseEvent("mousemove", {
        bubbles: !0,
        cancelable: !0,
        composed: !0,
        view: z,
        clientX: X.clientX,
        clientY: X.clientY,
        screenX: X.screenX,
        screenY: X.screenY,
        buttons: X.buttons,
        altKey: X.altKey,
        ctrlKey: X.ctrlKey,
        metaKey: X.metaKey,
        shiftKey: X.shiftKey
      });
      return te.dispatchEvent(ee), ee;
    }, G = () => {
      if (E.performance.now() - Z < cC) {
        k = E.requestAnimationFrame(G);
        return;
      }
      k = 0, p.current = null;
      const X = M, te = L;
      if (M = null, L = [], !X || !t) return;
      const z = te[0];
      let ee = null;
      if (A && vt(z) && z.isConnected && (ee = K(X, z)), ee && m() || h.current) return;
      const { anchorElement: J, disclosureElement: Ce } = t.getState();
      uo({
        target: {
          path: te,
          view: X.view
        },
        card: I,
        hoverElements: [J, Ce],
        nested: f.current
      }) || w(ee ?? X) && W();
    }, q = (X, te, z) => {
      Z = E.performance.now(), M = X, L = te, A = z, !k && (k = E.requestAnimationFrame(G));
    }, re = (X) => {
      if (!t) return;
      const te = X.composedPath();
      if (x = te, !m()) return;
      if (D && X.buttons) {
        $(), O();
        return;
      }
      const { anchorElement: z, disclosureElement: ee } = t.getState(), J = [z, ee], Ce = J.find((ge) => ge && te.includes(ge));
      if (uo({
        target: {
          path: te,
          view: X.view
        },
        card: I,
        hoverElements: J,
        nested: f.current
      })) {
        p.current = Ce ? Wu(X) : null, $(), O();
        return;
      }
      if (h.current) return;
      const fe = d1({
        event: X,
        element: I,
        enterPointRef: p,
        disablePointerEvents: b,
        refreshEnterPoint: !0
      });
      if (fe) {
        q(X, te, fe === "blocked");
        return;
      }
      $(), w(X) && W();
    }, oe = (X, te, z) => {
      if (!t) return;
      const { anchorElement: ee, disclosureElement: J } = t.getState();
      if (!ee || !eC(ee, t)?.canHover(X)) return;
      const Ce = [ee, J], fe = f.current;
      for (const je of [
        ...Ce,
        I,
        ...fe
      ])
        if (je && !uC(je))
          return;
      x = te;
      const ge = Pt(z.document);
      if (uo({
        target: {
          path: te,
          view: ge
        },
        card: I,
        hoverElements: Ce,
        nested: fe
      })) {
        const je = Ce.some((We) => We && te.includes(We));
        p.current = je ? [z.x, z.y] : null, $(), O();
        return;
      }
      if (h.current) return;
      const Ge = new ge.MouseEvent("mousemove", {
        clientX: z.x,
        clientY: z.y
      });
      w(Ge) && W();
    };
    return lt(ze("pointerdown", B, !0), ze("mousemove", re, !0), Jy(oe), $, O);
  }, [
    t,
    m,
    g,
    P,
    _,
    y,
    f,
    O,
    b,
    w
  ]), ie(() => {
    if (!g || !P || !y) return;
    const I = (x) => {
      const D = u.current;
      D && d1({
        event: x,
        element: D,
        enterPointRef: p,
        disablePointerEvents: b
      });
    };
    return lt(ze("mouseenter", I, !0), ze("mouseover", I, !0), ze("mouseout", I, !0), ze("mouseleave", I, !0));
  }, [
    g,
    P,
    y,
    b
  ]), ie(() => {
    g && (C || t?.setAutoFocusOnShow(!1));
  }, [
    t,
    g,
    C
  ]);
  const N = G2(C);
  ie(() => {
    if (g)
      return () => {
        N.current || t?.setAutoFocusOnShow(!1);
      };
  }, [t, g]);
  const U = Yn(f1);
  me(() => {
    if (n || !r || !P || !g) return;
    const I = u.current;
    if (I)
      return U?.(I);
  }, [
    n,
    r,
    P,
    g,
    U
  ]);
  const F = le((I) => {
    O(), f.current = [...f.current, I];
    const x = U?.(I);
    return () => {
      O(), f.current = f.current.filter((D) => D !== I), x?.();
    };
  }, [O, U]);
  l = Nt(l, (I) => /* @__PURE__ */ d($u, {
    value: t,
    children: /* @__PURE__ */ d(f1.Provider, {
      value: F,
      children: I
    })
  }), [t, F]), l = {
    ...l,
    ref: wn(u, l.ref)
  }, l = dC({
    store: t,
    ...l
  });
  const S = $e(t, ["autoFocusOnShow"], (I) => n || I.autoFocusOnShow), H = aC({
    hideOnEscape: o,
    onClose: l.onClose,
    onEscapeClose() {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          t?.getState().open && t.hide();
        });
      });
    }
  });
  return l = Fu({
    store: t,
    modal: n,
    portal: r,
    autoFocusOnShow: S,
    hideWhenAnchorHidden: s,
    ...l,
    portalRef: v,
    hideOnEscape: H.hideOnEscape,
    onClose: H.onClose
  }), l;
});
Hr(nt(function(t) {
  const n = Zu(t);
  return Tt(sC, n);
}), Vu);
const tn = gn({
  activeStore: null,
  instantVersion: 0
}), K0 = /* @__PURE__ */ new WeakSet(), dr = /* @__PURE__ */ new WeakSet();
function fC(e) {
  return K0.has(e);
}
function m2(e, t) {
  K0.has(e) !== t && (t ? K0.add(e) : K0.delete(e), tn.setState("instantVersion", (n) => n + 1));
}
const zu = e0([nC], [$u]), Ni = zu.useProviderContext, hC = zu.ScopedContextProvider, pC = "div", mC = Ht(function({ store: t, portal: n = !0, gutter: r = 8, preserveTabOrder: o = !1, hideOnHoverOutside: i = !0, hideOnInteractOutside: a = !0, ...s }) {
  const l = Ni();
  t = t || l, Xn(t, process.env.NODE_ENV !== "production" && "Tooltip must receive a `store` prop or be wrapped in a TooltipProvider component."), s = Nt(s, (f) => /* @__PURE__ */ d(hC, {
    value: t,
    children: f
  }), [t]);
  const c = $e(t, ["type"], (f) => f.type === "description" ? "tooltip" : "none"), u = $e(tn, ["instantVersion"], () => t ? fC(t) : !1);
  return ie(() => kt(t, ["open", "mounted"], (f) => {
    if (t) {
      if (f.open) {
        if (tn.getState().activeStore) return;
        m2(t, !1);
        return;
      }
      f.mounted && dr.has(t) || m2(t, !1);
    }
  }), [t]), s = {
    role: c,
    "data-instant": u || void 0,
    ...s
  }, s = Zu({
    ...s,
    store: t,
    portal: n,
    gutter: r,
    preserveTabOrder: o,
    hideOnHoverOutside(f) {
      if (er(i, f)) return !1;
      const h = t?.getState().anchorElement;
      return h ? !("focusVisible" in h.dataset) : !0;
    },
    hideOnInteractOutside: (f) => {
      if (er(a, f)) return !1;
      const h = t?.getState().anchorElement;
      return h ? !Oe(h, f.target) : !0;
    }
  }), s;
}), gC = Hr(nt(function(t) {
  const n = mC(t);
  return Tt(pC, n);
}), Ni), vC = Ht(function({ store: t, showOnHover: n = !0, hoverOnScroll: r = !1, unstable_showOnHoverWhenDisabled: o = !0, showOnScrollHover: i, hideOnClick: a = !1, blockHoverAfterHide: s = !0, setAnchorElement: l = !1, ...c }) {
  const u = Cl(c), f = c.focusable !== !1, h = ne(null), p = ne(0), v = ne(null), g = ne(!1), m = le(() => {
    s && v.current && (g.current = !0);
  }, [s]), _ = le(() => {
    if (v.current) return;
    const k = h.current;
    if (!k) return;
    const Z = () => v.current?.(), L = ze("mousemove", (A) => {
      A.composedPath().includes(k) || Z();
    }, !0);
    k.addEventListener("mouseleave", Z), v.current = () => {
      L(), k.removeEventListener("mouseleave", Z), v.current = null, g.current = !1;
    };
  }, []);
  ie(() => () => v.current?.(), []), ie(() => x2(t, ["open"], (k, Z) => {
    k.open || Z.open && m();
  }), [t, m]);
  const w = Me((k) => u && !f ? !0 : Ig(k));
  ie(() => () => window.clearTimeout(p.current), []), ie(() => ze("mouseleave", (Z) => {
    const M = h.current;
    M && Z.target === M && (window.clearTimeout(p.current), p.current = 0);
  }, !0), []);
  const y = c.onMouseMove, b = Qt(n), C = Qt(o), P = Tl(), O = Me((k, Z) => {
    l && t.setAnchorElement(k), t.setDisclosureElement(k);
    const { showTimeout: M, timeout: L } = t.getState(), A = () => {
      p.current = 0, Z() && (w(k) || (l && t.setAnchorElement(k), t.show(), queueMicrotask(() => {
        t.setDisclosureElement(k);
      })));
    }, $ = M ?? L;
    $ === 0 ? A() : p.current = window.setTimeout(A, $);
  }), N = Me((k) => {
    if (_(), y?.(k), k.defaultPrevented || p.current || g.current || !P()) return;
    const Z = k.currentTarget;
    w(Z) || (u || gs(Z)) && !C(k) || b(k) && O(Z, P);
  }), U = !!r, F = Qt(r), S = Me(() => {
    const k = h.current;
    k && (_(), g.current = !1, window.clearTimeout(p.current), p.current = 0, !w(k) && ((u || gs(k)) && o === !1 || n !== !1 && (i && !i(k) || O(k, () => tC(k)))));
  });
  ie(() => {
    if (U)
      return Qy({
        store: t,
        getElement: () => h.current,
        canHover: F,
        hover: S
      });
  }, [
    U,
    t,
    F,
    S
  ]);
  const H = c.onClick, I = Qt(a), x = Me((k) => {
    k.detail && _(), H?.(k), window.clearTimeout(p.current), p.current = 0, !k.defaultPrevented && (Rm(k) || Nm(k) || I(k) && (m(), t.hide()));
  }), D = c.onBlur, B = Me((k) => {
    D?.(k), !k.defaultPrevented && m();
  }), E = le((k) => {
    if (h.current = k, !l) return;
    const { anchorElement: Z } = t.getState();
    Z?.isConnected || t.setAnchorElement(k);
  }, [t, l]);
  return c = {
    ...c,
    ref: wn(E, c.ref),
    onMouseMove: N,
    onClick: x,
    onBlur: B
  }, c = bi(c), c;
}), yC = "div";
function CC(e) {
  return () => {
    const { activeStore: t } = tn.getState();
    t === e && tn.setState("activeStore", null);
  };
}
function Uu(e) {
  const { activeStore: t } = tn.getState();
  if (t !== e) {
    if (dr.has(e)) return;
    m2(e, !1), bC(t);
  }
  tn.setState("activeStore", e);
}
function h1(e) {
  const { open: t, mounted: n } = e.getState();
  return e.show(), t ? !1 : (n && Uu(e), !0);
}
function wC(e) {
  return "key" in e ? e.key === "Escape" : !1;
}
function bC(e) {
  e && (dr.add(e), e.hide(), e.getState().mounted && m2(e, !0), queueMicrotask(() => {
    dr.delete(e), e.getState().open && m2(e, !1);
  }));
}
const xC = Ht(function({ store: t, showOnHover: n = !0, ...r }) {
  const o = Ni();
  t = t || o, Xn(t, process.env.NODE_ENV !== "production" && "TooltipAnchor must receive a `store` prop or be wrapped in a TooltipProvider component.");
  const i = ne(!1), a = ne(null);
  ie(() => kt(t, ["open"], (m) => {
    if (m.open || !t) return;
    const { contentElement: _ } = t.getState();
    _ && ui(_) && (i.current = !0, setTimeout(() => {
      i.current = !1;
    }));
  }), [t]);
  const s = r.onFocus, l = Me((m) => {
    s?.(m), i.current && (i.current = !1, a.current = m.nativeEvent);
  });
  ie(() => {
    if (!t) return;
    const m = CC(t);
    return lt(m, kt(t, ["mounted"], (_) => {
      if (!t) return;
      if (_.mounted) {
        Uu(t);
        return;
      }
      const w = setTimeout(m, t.getState().skipTimeout);
      return () => clearTimeout(w);
    }));
  }, [t]);
  const c = r.onFocusVisible, u = Me((m) => {
    c?.(m), !m.defaultPrevented && (wC(m.nativeEvent) || m.nativeEvent !== a.current && t && (t.setAnchorElement(m.currentTarget), h1(t)));
  }), f = r.onBlur, h = Me((m) => {
    if (f?.(m), m.defaultPrevented) return;
    const { activeStore: _ } = tn.getState();
    _ === t && tn.setState("activeStore", null);
  }), p = $e(t, ["type", "contentElement"], (m) => m.type === "label" ? m.contentElement : null);
  Xm(p, "id");
  const v = p?.id;
  r = {
    "aria-labelledby": r["aria-label"] == null ? v : void 0,
    ...r,
    onFocus: l,
    onFocusVisible: u,
    onBlur: h
  };
  const g = (m) => {
    if (!t) return !1;
    const { activeStore: _ } = tn.getState();
    return _ ? (t.setAnchorElement(m), h1(t) && m2(t, !0), !1) : !0;
  };
  return r = vC({
    store: t,
    setAnchorElement: !0,
    showOnHover(m) {
      return er(n, m) ? !1 : g(m.currentTarget);
    },
    showOnScrollHover(m) {
      return n === !1 ? !1 : g(m);
    },
    ...r
  }), r;
}), _C = nt(function(t) {
  const n = xC(t);
  return Tt(yC, n);
});
function LC({ popover: e, ...t } = {}) {
  const n = Fl(t.store, Bl(e, [
    "arrowElement",
    "anchorElement",
    "contentElement",
    "popoverElement",
    "disclosureElement",
    "unstable_placing"
  ]));
  Vl(t, n);
  const r = n?.getState(), o = lu({
    ...t,
    store: n
  }), i = tt(t.placement, r?.placement, "bottom"), a = {
    ...o.getState(),
    placement: i,
    currentPlacement: i,
    anchorElement: tt(r?.anchorElement, null),
    popoverElement: tt(r?.popoverElement, null),
    arrowElement: tt(r?.arrowElement, null),
    rendered: /* @__PURE__ */ Symbol("rendered"),
    unstable_placing: !1
  }, s = gn(a, o, n);
  let l = a.anchorElement === a.disclosureElement ? a.anchorElement : null;
  return a2(s, () => kt(s, ["anchorElement", "disclosureElement"], (c) => {
    if (c.anchorElement && c.anchorElement !== l) {
      l = null;
      return;
    }
    l = c.disclosureElement, s.setState("anchorElement", l);
  })), a2(s, () => e?.unstable_onHideRequest(o.unstable_requestHide)), {
    ...o,
    ...s,
    setAnchorElement: (c) => s.setState("anchorElement", c),
    setPopoverElement: (c) => s.setState("popoverElement", c),
    setArrowElement: (c) => s.setState("arrowElement", c),
    render: () => s.setState("rendered", /* @__PURE__ */ Symbol("rendered"))
  };
}
function SC(e = {}) {
  const t = e.store?.getState(), n = LC({
    ...e,
    placement: tt(e.placement, t?.placement, "bottom")
  }), r = tt(e.timeout, t?.timeout, 500), o = {
    ...n.getState(),
    timeout: r,
    showTimeout: tt(e.showTimeout, t?.showTimeout),
    hideTimeout: tt(e.hideTimeout, t?.hideTimeout),
    autoFocusOnShow: tt(t?.autoFocusOnShow, !1)
  }, i = gn(o, n, e.store);
  return {
    ...n,
    ...i,
    setAutoFocusOnShow: (a) => i.setState("autoFocusOnShow", a)
  };
}
function EC(e = {}) {
  process.env.NODE_ENV !== "production" && e.type === "label" && console.warn("The `type` option on the tooltip store is deprecated.", "Render a visually hidden label or use the `aria-label` or `aria-labelledby` attributes on the anchor element instead.", "See https://ariakit.com/components/tooltip#tooltip-anchors-must-have-accessible-names");
  const t = e.store?.getState(), n = SC({
    ...e,
    placement: tt(e.placement, t?.placement, "top"),
    hideTimeout: tt(e.hideTimeout, t?.hideTimeout, 0)
  }), r = {
    ...n.getState(),
    type: tt(e.type, t?.type, "description"),
    skipTimeout: tt(e.skipTimeout, t?.skipTimeout, 300)
  }, o = gn(r, n, e.store);
  return {
    ...n,
    ...o
  };
}
function MC(e, t, n) {
  return kl(t, [n.popover, t]), fn(e, n, "placement"), uu(e, t, n);
}
function IC(e, t, n) {
  return fn(e, n, "timeout"), fn(e, n, "showTimeout"), fn(e, n, "hideTimeout"), MC(e, t, n);
}
function PC(e, t, n) {
  return fn(e, n, "type"), fn(e, n, "skipTimeout"), IC(e, t, n);
}
function kC(e = {}) {
  const [t, n] = pi(EC, e);
  return PC(t, n, e);
}
const TC = T(gC).withConfig({
  shouldForwardProp: (e) => e !== "paddingScale",
  displayName: "tooltip__StyledReactTooltip",
  componentId: "sc-1m82hpm-0"
})(({
  theme: e,
  lineHeight: t = "sm",
  scale: n = "sm",
  paddingScale: r = 2,
  padding: o
}) => ({
  zIndex: e.zIndex.tooltip,
  color: e.styleguideColors.contentPrimary,
  backgroundColor: e.styleguideColors.backgroundPrimary,
  borderRadius: e.borderRadius.base,
  padding: o || e.padding[r],
  boxShadow: e.boxShadow.tooltip,
  transition: "opacity 250ms ease-in-out",
  opacity: 0,
  fontSize: Ie({
    sm: "1.3rem",
    xs: "0.8125rem"
  }, n),
  lineHeight: Ie({
    sm: "1.5rem",
    xs: "1.25rem"
  }, t),
  "&[data-enter]": {
    opacity: 1
  }
})), Xe = Le.forwardRef(({
  children: e,
  limitWidth: t,
  tooltipContent: n,
  caption: r,
  additionalBlock: o,
  monotype: i,
  lineHeight: a = "sm",
  scale: s = "sm",
  paddingScale: l = 2,
  padding: c,
  ...u
}, f) => {
  const h = kC({
    showTimeout: 0
  }), p = Le.useId(), v = u.id || p, g = t ? typeof t == "string" ? t : "500px" : void 0;
  return e == null ? null : n == null ? /* @__PURE__ */ d(ye, { children: e }) : /* @__PURE__ */ R(ye, { children: [
    /* @__PURE__ */ d(_C, { store: h, render: Le.cloneElement(e, {
      // Modern Ariakit tooltips are visual-only by default. Preserve the
      // Reakit description contract without replacing the child's name.
      "aria-describedby": [e.props["aria-describedby"], v].filter(Boolean).join(" ")
    }) }),
    /* @__PURE__ */ d(TC, { paddingScale: l, padding: c, store: h, ref: f, gutter: 12, ...u, id: v, children: /* @__PURE__ */ d("div", { style: {
      maxWidth: g
    }, children: /* @__PURE__ */ R(Fe, { itemsSpacing: 8, children: [
      /* @__PURE__ */ R(Fe, { children: [
        /* @__PURE__ */ d(mn, { size: 2, variation: "gray", children: r }),
        /* @__PURE__ */ d(V, { size: 3, monotype: i, lineHeight: a, scale: s, children: n })
      ] }),
      o
    ] }) }) })
  ] });
}), o0 = ({
  extendedLine: e,
  hash: t,
  tooltipCaption: n,
  children: r
}) => {
  const o = e?.title != null, i = n || (Qo(t) ? "Public Key" : "Account hash"), a = o ? e?.title : t, s = o ? e?.caption : i;
  return /* @__PURE__ */ d(Xe, { monotype: !o, tooltipContent: a, caption: s, additionalBlock: o && /* @__PURE__ */ R(Fe, { children: [
    /* @__PURE__ */ d(mn, { size: 1, variation: "gray", children: i }),
    /* @__PURE__ */ d(V, { scale: "xs", lineHeight: "xs", size: 3, monotype: !0, children: t })
  ] }), scale: "xs", lineHeight: "xs", children: r });
}, HC = T(Er).withConfig({
  displayName: "address__StyledTruncateBox",
  componentId: "sc-yrlbi9-0"
})(() => ({
  height: "20px"
})), DC = T(V).withConfig({
  displayName: "address__StyledBodyText",
  componentId: "sc-yrlbi9-1"
})(({
  theme: e
}) => ({
  color: e.styleguideColors.contentBlue,
  "& > *": {
    color: e.styleguideColors.contentBlue
  },
  "&:hover > *": {
    color: e.styleguideColors.fillPrimaryRed
  },
  "&:active > *": {
    color: e.styleguideColors.fillPrimaryRedClick
  }
})), p1 = ({
  navigateToPath: e,
  csprName: t,
  hash: n,
  hashLength: r,
  align: o,
  minified: i,
  hashFontSize: a
}) => {
  if (!e || e === "") {
    const l = t || n || "", c = t && r === Ae.TINY ? gl(t, 24) : t, u = n ? Ot(n, r) : null;
    return /* @__PURE__ */ R(j, { itemsSpacing: 4, align: o, children: [
      /* @__PURE__ */ d(V, { size: 3, scale: a, lineHeight: "xs", monotype: !t, children: c || u }),
      /* @__PURE__ */ d(Sr, { value: l, minified: i })
    ] });
  }
  return /* @__PURE__ */ d(DC, { size: 3, scale: a, monotype: !t, children: /* @__PURE__ */ d(Ho, { href: e, hash: n, csprName: t && To(t, Ae.TINY), hashLength: r, minified: i, align: o }) });
}, Jn = Le.forwardRef(function(t, n) {
  const {
    hash: r,
    csprName: o,
    logo: i,
    name: a,
    loading: s,
    hashLength: l,
    minifiedCopyNotification: c,
    navigateToPath: u,
    tooltipCaption: f,
    hashFontSize: h,
    nameTruncateSize: p = 5,
    avatarSize: v = "default",
    horizonalAlign: g = "center",
    itemsSpacing: m = 12
  } = t;
  if (s || !r)
    return /* @__PURE__ */ d(j, { align: "center", itemsSpacing: m, children: /* @__PURE__ */ d(It, { hash: r, loading: s, size: v }) });
  if (r === "00")
    return /* @__PURE__ */ R(j, { align: "center", itemsSpacing: m, children: [
      /* @__PURE__ */ d(It, { hash: r, loading: s, size: v }),
      /* @__PURE__ */ R(Fe, { children: [
        /* @__PURE__ */ d(V, { size: 2, monotype: !0, lineHeight: "xs", children: r }),
        /* @__PURE__ */ d(V, { size: 3, variation: "darkGray", noWrap: !0, children: "System" })
      ] })
    ] });
  const _ = f || (Qo(r) ? "Public Key" : "Account hash");
  return /* @__PURE__ */ R(j, { ref: n, align: g, itemsSpacing: m, children: [
    i ? /* @__PURE__ */ d(It, { src: i, loading: s, size: v, alt: "Account logo" }) : /* @__PURE__ */ d(It, { hash: r, loading: s, size: v }),
    /* @__PURE__ */ d(o0, { extendedLine: {
      title: o,
      caption: "CSPR.name"
    }, tooltipCaption: _, hash: r, children: /* @__PURE__ */ d(Fe, { children: a ? /* @__PURE__ */ R(ye, { children: [
      /* @__PURE__ */ d(p1, { hashFontSize: h, navigateToPath: u, hash: r, csprName: o && To(o, Ae.TINY), hashLength: l, minified: c, align: g }),
      /* @__PURE__ */ d(j, { itemsSpacing: 6, align: g, children: /* @__PURE__ */ d(HC, { size: p, children: /* @__PURE__ */ d(V, { scale: "xs", lineHeight: "xs", size: 3, variation: "darkGray", noWrap: !0, children: a }) }) })
    ] }) : /* @__PURE__ */ d(p1, { hashFontSize: h, navigateToPath: u, hash: r, csprName: o && To(o, Ae.TINY), hashLength: l, minified: c, align: g }) }) })
  ] });
});
Jn.displayName = "Address";
const i0 = T.button.withConfig({
  displayName: "button__BaseButton",
  componentId: "sc-e3gw2w-0"
})(({
  theme: e,
  disabled: t,
  height: n = "36",
  width: r = "100%",
  lineHeight: o = "sm",
  hasOutline: i = !1
}) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  border: "none",
  borderRadius: e.borderRadius.base,
  fontFamily: e.typography.fontFamily.primary,
  fontWeight: Ie({
    24: e.typography.fontWeight.medium,
    36: e.typography.fontWeight.medium,
    40: e.typography.fontWeight.semiBold
  }, n),
  fontSize: Ie({
    24: "0.688rem",
    36: "0.875rem",
    40: "0.875rem"
  }, n),
  minHeight: Ie({
    24: 24,
    36: 36,
    40: 40
  }, n),
  lineHeight: Ie({
    sm: "1.5rem",
    xs: "1.25rem"
  }, o),
  padding: Ie({
    24: "2px 10px",
    36: "8px 25px",
    40: "10px 30px"
  }, n),
  width: Ie({
    100: "100px",
    120: "120px",
    140: "140px",
    176: "176px",
    "100%": "100%"
  }, r),
  ...!i && {
    ":focus": {
      outline: "none"
    }
  },
  ...t && {
    pointerEvents: "none"
  }
})), Gu = T(i0).withConfig({
  displayName: "button__PrimaryBlueButton",
  componentId: "sc-e3gw2w-1"
})(({
  theme: e,
  disabled: t
}) => ({
  color: e.styleguideColors.contentOnFill,
  background: e.styleguideColors.fillPrimaryBlue,
  ": hover": {
    background: e.styleguideColors.fillPrimaryBlueHover
  },
  ": active": {
    background: e.styleguideColors.fillPrimaryBlueClick
  },
  ...t && {
    color: e.styleguideColors.contentTertiary,
    background: e.styleguideColors.backgroundSecondary
  }
})), AC = T(i0).withConfig({
  displayName: "button__PrimaryRedButton",
  componentId: "sc-e3gw2w-2"
})(({
  theme: e,
  disabled: t
}) => ({
  color: e.styleguideColors.contentOnFill,
  background: e.styleguideColors.fillPrimaryRed,
  ": hover": {
    background: e.styleguideColors.fillPrimaryRedHover
  },
  ": active": {
    background: e.styleguideColors.fillPrimaryRedClick
  },
  ...t && {
    color: e.styleguideColors.contentTertiary,
    background: e.styleguideColors.fillSecondary
  }
})), NC = T(i0).withConfig({
  displayName: "button__SecondaryBlueButton",
  componentId: "sc-e3gw2w-3"
})(({
  theme: e,
  disabled: t
}) => ({
  color: e.styleguideColors.contentBlue,
  background: e.styleguideColors.fillSecondary,
  ": hover": {
    background: e.styleguideColors.fillSecondaryBlueHover,
    borderColor: "transparent"
  },
  ": active": {
    background: e.styleguideColors.fillSecondaryBlueClick,
    borderColor: "transparent"
  },
  ...t && {
    color: e.styleguideColors.contentTertiary,
    background: e.styleguideColors.backgroundPrimary
  }
})), RC = T(i0).withConfig({
  displayName: "button__SecondaryRedButton",
  componentId: "sc-e3gw2w-4"
})(({
  theme: e,
  disabled: t
}) => ({
  color: e.styleguideColors.contentRed,
  background: e.styleguideColors.fillSecondary,
  ": hover": {
    background: e.styleguideColors.fillSecondaryRedHover
  },
  ": active": {
    background: e.styleguideColors.fillSecondaryRedClick
  },
  ...t && {
    color: e.styleguideColors.contentTertiary,
    background: e.styleguideColors.fillSecondary
  }
})), OC = T(i0).withConfig({
  displayName: "button__UtilityButton",
  componentId: "sc-e3gw2w-5"
})(({
  theme: e,
  disabled: t
}) => ({
  color: e.styleguideColors.fillPrimaryRed,
  background: e.styleguideColors.backgroundSecondary,
  ": hover": {
    background: e.styleguideColors.fillSecondaryRedHover
  },
  ": active": {
    background: e.styleguideColors.fillSecondaryRedClick
  },
  ...t && {
    color: e.styleguideColors.contentTertiary,
    background: e.styleguideColors.backgroundPrimary
  }
})), BC = {
  primaryBlue: Gu,
  primaryRed: AC,
  secondaryBlue: NC,
  secondaryRed: RC,
  utility: OC
}, g2 = Le.forwardRef(function({
  color: t = "primaryBlue",
  ...n
}, r) {
  const o = BC[t] || Gu;
  return /* @__PURE__ */ d(o, { ref: r, color: t, "aria-disabled": !!n.disabled, tabIndex: 0, ...n });
}), FC = T(C2).withConfig({
  displayName: "label__StyledText",
  componentId: "sc-1nad54u-0"
})(({
  theme: e,
  size: t = 2,
  transform: n = "unset",
  lineHeight: r = "sm"
}) => ({
  fontWeight: Ie({
    1: e.typography.fontWeight.bold,
    2: e.typography.fontWeight.medium
  }, t),
  lineHeight: Ie({
    sm: "1.5rem",
    xs: "1.25rem",
    xxs: "0.75rem"
  }, r),
  fontSize: "0.625rem",
  textTransform: n
}));
function VC(e) {
  return /* @__PURE__ */ d(FC, { ...e });
}
const $C = (e, t) => ({
  green: e.styleguideColors.fillGreen,
  violet: e.styleguideColors.fillVioletGradient,
  blue: e.colorSpecialCase.blueBanner2,
  gray: e.styleguideColors.contentQuaternary,
  fillBlueGradient: e.styleguideColors.fillBlueGradient,
  lightBlue: e.styleguideColors.contentLightBlue
})[t] || t, WC = T.div.withConfig({
  displayName: "badge__StyledBadge",
  componentId: "sc-1sbk5zi-0"
})(({
  theme: e,
  bgColor: t,
  textColor: n
}) => ({
  display: "flex",
  alignItems: "center",
  width: "fit-content",
  color: n || e.styleguideColors.contentOnFill,
  background: $C(e, t),
  borderRadius: "40px",
  minHeight: "17px",
  padding: "0 6px 1px 6px"
})), ZC = T.div.withConfig({
  displayName: "badge__StyledLabelContentWrapper",
  componentId: "sc-1sbk5zi-1"
})(({
  theme: e
}) => ({
  a: {
    cursor: "pointer",
    color: e.styleguideColors.contentOnFill
  },
  "a:hover": {
    color: e.styleguideColors.contentQuaternary
  }
})), V2 = Le.forwardRef((e, t) => /* @__PURE__ */ d(WC, { ref: t, bgColor: e.variation || "green", textColor: e.textColor, children: /* @__PURE__ */ d(VC, { size: 2, capitalize: e.capitalize || !0, lineHeight: e.lineHeight || "sm", children: /* @__PURE__ */ d(ZC, { children: e.label }) }) })), m1 = {
  blue: "contentBlue",
  gray: "contentTertiary"
}, zC = T(we).withConfig({
  displayName: "copy-hash__SuccessIconWrapper",
  componentId: "sc-1gbsp0v-0"
})(({
  theme: e
}) => ({
  color: e.styleguideColors.contentGreen
})), UC = T(we).withConfig({
  displayName: "copy-hash__StyledSvgIcon",
  componentId: "sc-1gbsp0v-1"
})(({
  theme: e,
  variation: t = "blue"
}) => e.withMedia({
  color: e.styleguideColors[m1[t]],
  path: {
    fill: e.styleguideColors[m1[t]]
  }
})), ju = ({
  value: e,
  label: t = "Copy Public Key",
  copiedLabel: n = "Copied!",
  variation: r,
  styles: o,
  minified: i = !1
}) => {
  const [a, s] = ve(!1);
  return /* @__PURE__ */ d(j, { style: o, align: "center", onClick: () => {
    Zc(e), s(!0), setTimeout(() => s(!1), 3e3);
  }, children: a ? /* @__PURE__ */ R(j, { align: "center", children: [
    /* @__PURE__ */ d(zC, { src: xr, marginRight: !0 }),
    !i && /* @__PURE__ */ d(V, { size: 3, variation: "green", children: n })
  ] }) : /* @__PURE__ */ R(j, { align: "center", children: [
    /* @__PURE__ */ d(UC, { src: Fc, marginRight: !0, variation: r }),
    !i && /* @__PURE__ */ d(V, { size: 3, variation: "black", children: t })
  ] }) });
}, GC = T(C2).withConfig({
  displayName: "subtitle-text__StyledText",
  componentId: "sc-66nqe4-0"
})(({
  theme: e,
  size: t,
  scale: n = "md",
  monotype: r = !1
}) => ({
  fontWeight: r ? e.typography.fontWeight.regular : Ie({
    1: e.typography.fontWeight.semiBold,
    2: e.typography.fontWeight.regular,
    3: e.typography.fontWeight.light
  }, t),
  fontSize: Ie({
    lg: "1.5rem",
    md: "1.25rem"
  }, n),
  lineHeight: "2rem",
  "&:where(h1, h2, h3, h4, h5, h6)": {
    margin: 0
  }
})), a0 = Le.forwardRef((e, t) => /* @__PURE__ */ d(GC, { ref: t, ...e })), jC = T(j).withConfig({
  displayName: "checkbox__StyledFlexRow",
  componentId: "sc-mn33h4-0"
})(({
  theme: e,
  checked: t,
  disabled: n,
  customCheckedColor: r,
  customUncheckedColor: o
}) => ({
  cursor: n ? "default" : "pointer",
  width: "fit-content",
  pointerEvents: n ? "none" : "auto",
  svg: {
    fill: t && !n && r ? r : t && !n ? e.styleguideColors.contentBlue : "none",
    path: {
      fill: t && !n ? e.styleguideColors.backgroundPrimary : t && n ? e.styleguideColors.contentQuaternary : "none"
    },
    rect: {
      stroke: n ? e.styleguideColors.contentQuaternary : o || e.styleguideColors.contentQuaternary
    }
  },
  span: {
    color: n ? e.styleguideColors.contentQuaternary : e.styleguideColors.contentPrimary
  }
}));
var Ku = /* @__PURE__ */ ((e) => (e.default = "default", e.small = "small", e))(Ku || {});
const KC = ({
  checkboxFontSize: e,
  ...t
}) => e === "small" ? /* @__PURE__ */ d(V, { size: 3, lineHeight: "xs", ...t }) : /* @__PURE__ */ d(a0, { size: 2, ...t });
function qC({
  checked: e,
  onChange: t,
  label: n,
  disabled: r,
  customCheckedColor: o,
  customUncheckedColor: i,
  checkboxFontSize: a = "default"
  /* default */
}) {
  const s = (c) => {
    t && t(c);
  };
  return /* @__PURE__ */ R(jC, { itemsSpacing: 8, align: "center", checked: e, disabled: r, onClick: s, onKeyDown: (c) => {
    c.key === "Enter" && s(c);
  }, customCheckedColor: o, customUncheckedColor: i, role: "checkbox", "aria-checked": e, "aria-disabled": r, "aria-label": e ? "Checked" : "Not checked", tabIndex: 0, children: [
    /* @__PURE__ */ d(we, { src: e ? r ? V4 : $4 : W4 }),
    /* @__PURE__ */ d(KC, { checkboxFontSize: a, children: n })
  ] });
}
var YC = /* @__PURE__ */ ((e) => (e[e.small = 1] = "small", e[e.default = 2] = "default", e))(YC || {});
const XC = {
  1: "darkGray",
  2: "black"
}, QC = T(C2).withConfig({
  displayName: "circular-indicator__StyledText",
  componentId: "sc-4hrntg-0"
})(({
  theme: e,
  size: t = 3,
  textSize: n
}) => ({
  fontWeight: Ie({
    1: e.typography.fontWeight.semiBold,
    2: e.typography.fontWeight.medium,
    3: e.typography.fontWeight.regular
  }, t),
  fontSize: Ie({
    1: "0.813rem",
    2: "0.875rem"
  }, n),
  lineHeight: "1.25rem"
})), k0 = [{
  id: 1,
  limit: 0,
  color: "E6332A"
}, {
  id: 2,
  limit: 0.25,
  color: "ED8417"
}, {
  id: 3,
  limit: 0.5,
  color: "F1BF0B"
}, {
  id: 4,
  limit: 0.75,
  color: "BBDE31"
}, {
  id: 5,
  limit: 0.99,
  color: "86DE56"
}, {
  id: 6,
  limit: 1,
  color: "31DE91"
}], JC = (e) => {
  if (e < 95)
    return `#${k0[0].color}`;
  const r = (e - 95) / 5, o = k0.find((h) => r <= h.limit), i = o.color;
  if (o.id === k0.length)
    return `#${i}`;
  const a = k0.find((h) => h.id === o.id + 1).color, s = (h) => h.toString(16).padStart(2, "0"), l = Math.ceil(parseInt(i.substring(0, 2), 16) * r + parseInt(a.substring(0, 2), 16) * (1 - r)), c = Math.ceil(parseInt(i.substring(2, 4), 16) * r + parseInt(a.substring(2, 4), 16) * (1 - r)), u = Math.ceil(parseInt(i.substring(4, 6), 16) * r + parseInt(a.substring(4, 6), 16) * (1 - r));
  return `#${s(l) + s(c) + s(u)}`;
};
function BM({
  size: e,
  progress: t,
  textSize: n,
  title: r
}) {
  const {
    stroke: o,
    radius: i
  } = Ie({
    medium: {
      stroke: 4,
      radius: 12
    }
  }, e);
  (t == null || t < 0 || t > 100) && (t = 0);
  const a = i - o / 2, s = a * 2 * Math.PI, l = s - t / 100 * s, c = t.toPrecision(3), u = JC(t);
  return /* @__PURE__ */ R(j, { align: "center", tag: "span", children: [
    /* @__PURE__ */ R("svg", { height: i * 2, width: i * 2, children: [
      /* @__PURE__ */ d("title", { children: r }),
      /* @__PURE__ */ d("circle", { stroke: u, fill: "transparent", strokeWidth: o, strokeDasharray: s + " " + s, style: {
        strokeDashoffset: l,
        transition: "stroke-dashoffset 0.35s",
        transform: "rotate(-90deg)",
        transformOrigin: "50% 50%"
      }, r: a, cx: i, cy: i })
    ] }),
    /* @__PURE__ */ R(QC, { size: 3, style: {
      marginLeft: 8
    }, textSize: n, variation: XC[n], children: [
      c,
      "%"
    ] })
  ] });
}
function gt(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
    if (t.indexOf(r) !== -1) continue;
    n[r] = e[r];
  }
  return n;
}
function ce() {
  return ce = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t];
      for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
    }
    return e;
  }, ce.apply(null, arguments);
}
function Zo(e, t) {
  return Zo = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(n, r) {
    return n.__proto__ = r, n;
  }, Zo(e, t);
}
function ew(e, t) {
  e.prototype = Object.create(t.prototype), e.prototype.constructor = e, Zo(e, t);
}
var T0 = { exports: {} }, H0 = { exports: {} }, ke = {};
/** @license React v16.13.1
 * react-is.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var g1;
function tw() {
  if (g1) return ke;
  g1 = 1;
  var e = typeof Symbol == "function" && Symbol.for, t = e ? /* @__PURE__ */ Symbol.for("react.element") : 60103, n = e ? /* @__PURE__ */ Symbol.for("react.portal") : 60106, r = e ? /* @__PURE__ */ Symbol.for("react.fragment") : 60107, o = e ? /* @__PURE__ */ Symbol.for("react.strict_mode") : 60108, i = e ? /* @__PURE__ */ Symbol.for("react.profiler") : 60114, a = e ? /* @__PURE__ */ Symbol.for("react.provider") : 60109, s = e ? /* @__PURE__ */ Symbol.for("react.context") : 60110, l = e ? /* @__PURE__ */ Symbol.for("react.async_mode") : 60111, c = e ? /* @__PURE__ */ Symbol.for("react.concurrent_mode") : 60111, u = e ? /* @__PURE__ */ Symbol.for("react.forward_ref") : 60112, f = e ? /* @__PURE__ */ Symbol.for("react.suspense") : 60113, h = e ? /* @__PURE__ */ Symbol.for("react.suspense_list") : 60120, p = e ? /* @__PURE__ */ Symbol.for("react.memo") : 60115, v = e ? /* @__PURE__ */ Symbol.for("react.lazy") : 60116, g = e ? /* @__PURE__ */ Symbol.for("react.block") : 60121, m = e ? /* @__PURE__ */ Symbol.for("react.fundamental") : 60117, _ = e ? /* @__PURE__ */ Symbol.for("react.responder") : 60118, w = e ? /* @__PURE__ */ Symbol.for("react.scope") : 60119;
  function y(C) {
    if (typeof C == "object" && C !== null) {
      var P = C.$$typeof;
      switch (P) {
        case t:
          switch (C = C.type, C) {
            case l:
            case c:
            case r:
            case i:
            case o:
            case f:
              return C;
            default:
              switch (C = C && C.$$typeof, C) {
                case s:
                case u:
                case v:
                case p:
                case a:
                  return C;
                default:
                  return P;
              }
          }
        case n:
          return P;
      }
    }
  }
  function b(C) {
    return y(C) === c;
  }
  return ke.AsyncMode = l, ke.ConcurrentMode = c, ke.ContextConsumer = s, ke.ContextProvider = a, ke.Element = t, ke.ForwardRef = u, ke.Fragment = r, ke.Lazy = v, ke.Memo = p, ke.Portal = n, ke.Profiler = i, ke.StrictMode = o, ke.Suspense = f, ke.isAsyncMode = function(C) {
    return b(C) || y(C) === l;
  }, ke.isConcurrentMode = b, ke.isContextConsumer = function(C) {
    return y(C) === s;
  }, ke.isContextProvider = function(C) {
    return y(C) === a;
  }, ke.isElement = function(C) {
    return typeof C == "object" && C !== null && C.$$typeof === t;
  }, ke.isForwardRef = function(C) {
    return y(C) === u;
  }, ke.isFragment = function(C) {
    return y(C) === r;
  }, ke.isLazy = function(C) {
    return y(C) === v;
  }, ke.isMemo = function(C) {
    return y(C) === p;
  }, ke.isPortal = function(C) {
    return y(C) === n;
  }, ke.isProfiler = function(C) {
    return y(C) === i;
  }, ke.isStrictMode = function(C) {
    return y(C) === o;
  }, ke.isSuspense = function(C) {
    return y(C) === f;
  }, ke.isValidElementType = function(C) {
    return typeof C == "string" || typeof C == "function" || C === r || C === c || C === i || C === o || C === f || C === h || typeof C == "object" && C !== null && (C.$$typeof === v || C.$$typeof === p || C.$$typeof === a || C.$$typeof === s || C.$$typeof === u || C.$$typeof === m || C.$$typeof === _ || C.$$typeof === w || C.$$typeof === g);
  }, ke.typeOf = y, ke;
}
var Te = {};
/** @license React v16.13.1
 * react-is.development.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var v1;
function nw() {
  return v1 || (v1 = 1, process.env.NODE_ENV !== "production" && (function() {
    var e = typeof Symbol == "function" && Symbol.for, t = e ? /* @__PURE__ */ Symbol.for("react.element") : 60103, n = e ? /* @__PURE__ */ Symbol.for("react.portal") : 60106, r = e ? /* @__PURE__ */ Symbol.for("react.fragment") : 60107, o = e ? /* @__PURE__ */ Symbol.for("react.strict_mode") : 60108, i = e ? /* @__PURE__ */ Symbol.for("react.profiler") : 60114, a = e ? /* @__PURE__ */ Symbol.for("react.provider") : 60109, s = e ? /* @__PURE__ */ Symbol.for("react.context") : 60110, l = e ? /* @__PURE__ */ Symbol.for("react.async_mode") : 60111, c = e ? /* @__PURE__ */ Symbol.for("react.concurrent_mode") : 60111, u = e ? /* @__PURE__ */ Symbol.for("react.forward_ref") : 60112, f = e ? /* @__PURE__ */ Symbol.for("react.suspense") : 60113, h = e ? /* @__PURE__ */ Symbol.for("react.suspense_list") : 60120, p = e ? /* @__PURE__ */ Symbol.for("react.memo") : 60115, v = e ? /* @__PURE__ */ Symbol.for("react.lazy") : 60116, g = e ? /* @__PURE__ */ Symbol.for("react.block") : 60121, m = e ? /* @__PURE__ */ Symbol.for("react.fundamental") : 60117, _ = e ? /* @__PURE__ */ Symbol.for("react.responder") : 60118, w = e ? /* @__PURE__ */ Symbol.for("react.scope") : 60119;
    function y(z) {
      return typeof z == "string" || typeof z == "function" || // Note: its typeof might be other than 'symbol' or 'number' if it's a polyfill.
      z === r || z === c || z === i || z === o || z === f || z === h || typeof z == "object" && z !== null && (z.$$typeof === v || z.$$typeof === p || z.$$typeof === a || z.$$typeof === s || z.$$typeof === u || z.$$typeof === m || z.$$typeof === _ || z.$$typeof === w || z.$$typeof === g);
    }
    function b(z) {
      if (typeof z == "object" && z !== null) {
        var ee = z.$$typeof;
        switch (ee) {
          case t:
            var J = z.type;
            switch (J) {
              case l:
              case c:
              case r:
              case i:
              case o:
              case f:
                return J;
              default:
                var Ce = J && J.$$typeof;
                switch (Ce) {
                  case s:
                  case u:
                  case v:
                  case p:
                  case a:
                    return Ce;
                  default:
                    return ee;
                }
            }
          case n:
            return ee;
        }
      }
    }
    var C = l, P = c, O = s, N = a, U = t, F = u, S = r, H = v, I = p, x = n, D = i, B = o, E = f, k = !1;
    function Z(z) {
      return k || (k = !0, console.warn("The ReactIs.isAsyncMode() alias has been deprecated, and will be removed in React 17+. Update your code to use ReactIs.isConcurrentMode() instead. It has the exact same API.")), M(z) || b(z) === l;
    }
    function M(z) {
      return b(z) === c;
    }
    function L(z) {
      return b(z) === s;
    }
    function A(z) {
      return b(z) === a;
    }
    function $(z) {
      return typeof z == "object" && z !== null && z.$$typeof === t;
    }
    function W(z) {
      return b(z) === u;
    }
    function K(z) {
      return b(z) === r;
    }
    function G(z) {
      return b(z) === v;
    }
    function q(z) {
      return b(z) === p;
    }
    function re(z) {
      return b(z) === n;
    }
    function oe(z) {
      return b(z) === i;
    }
    function X(z) {
      return b(z) === o;
    }
    function te(z) {
      return b(z) === f;
    }
    Te.AsyncMode = C, Te.ConcurrentMode = P, Te.ContextConsumer = O, Te.ContextProvider = N, Te.Element = U, Te.ForwardRef = F, Te.Fragment = S, Te.Lazy = H, Te.Memo = I, Te.Portal = x, Te.Profiler = D, Te.StrictMode = B, Te.Suspense = E, Te.isAsyncMode = Z, Te.isConcurrentMode = M, Te.isContextConsumer = L, Te.isContextProvider = A, Te.isElement = $, Te.isForwardRef = W, Te.isFragment = K, Te.isLazy = G, Te.isMemo = q, Te.isPortal = re, Te.isProfiler = oe, Te.isStrictMode = X, Te.isSuspense = te, Te.isValidElementType = y, Te.typeOf = b;
  })()), Te;
}
var y1;
function qu() {
  return y1 || (y1 = 1, process.env.NODE_ENV === "production" ? H0.exports = tw() : H0.exports = nw()), H0.exports;
}
/*
object-assign
(c) Sindre Sorhus
@license MIT
*/
var fo, C1;
function rw() {
  if (C1) return fo;
  C1 = 1;
  var e = Object.getOwnPropertySymbols, t = Object.prototype.hasOwnProperty, n = Object.prototype.propertyIsEnumerable;
  function r(i) {
    if (i == null)
      throw new TypeError("Object.assign cannot be called with null or undefined");
    return Object(i);
  }
  function o() {
    try {
      if (!Object.assign)
        return !1;
      var i = new String("abc");
      if (i[5] = "de", Object.getOwnPropertyNames(i)[0] === "5")
        return !1;
      for (var a = {}, s = 0; s < 10; s++)
        a["_" + String.fromCharCode(s)] = s;
      var l = Object.getOwnPropertyNames(a).map(function(u) {
        return a[u];
      });
      if (l.join("") !== "0123456789")
        return !1;
      var c = {};
      return "abcdefghijklmnopqrst".split("").forEach(function(u) {
        c[u] = u;
      }), Object.keys(Object.assign({}, c)).join("") === "abcdefghijklmnopqrst";
    } catch {
      return !1;
    }
  }
  return fo = o() ? Object.assign : function(i, a) {
    for (var s, l = r(i), c, u = 1; u < arguments.length; u++) {
      s = Object(arguments[u]);
      for (var f in s)
        t.call(s, f) && (l[f] = s[f]);
      if (e) {
        c = e(s);
        for (var h = 0; h < c.length; h++)
          n.call(s, c[h]) && (l[c[h]] = s[c[h]]);
      }
    }
    return l;
  }, fo;
}
var ho, w1;
function Ri() {
  if (w1) return ho;
  w1 = 1;
  var e = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED";
  return ho = e, ho;
}
var po, b1;
function Yu() {
  return b1 || (b1 = 1, po = Function.call.bind(Object.prototype.hasOwnProperty)), po;
}
var mo, x1;
function ow() {
  if (x1) return mo;
  x1 = 1;
  var e = function() {
  };
  if (process.env.NODE_ENV !== "production") {
    var t = /* @__PURE__ */ Ri(), n = {}, r = /* @__PURE__ */ Yu();
    e = function(i) {
      var a = "Warning: " + i;
      typeof console < "u" && console.error(a);
      try {
        throw new Error(a);
      } catch {
      }
    };
  }
  function o(i, a, s, l, c) {
    if (process.env.NODE_ENV !== "production") {
      for (var u in i)
        if (r(i, u)) {
          var f;
          try {
            if (typeof i[u] != "function") {
              var h = Error(
                (l || "React class") + ": " + s + " type `" + u + "` is invalid; it must be a function, usually from the `prop-types` package, but received `" + typeof i[u] + "`.This often happens because of typos such as `PropTypes.function` instead of `PropTypes.func`."
              );
              throw h.name = "Invariant Violation", h;
            }
            f = i[u](a, u, l, s, null, t);
          } catch (v) {
            f = v;
          }
          if (f && !(f instanceof Error) && e(
            (l || "React class") + ": type specification of " + s + " `" + u + "` is invalid; the type checker function must return `null` or an `Error` but returned a " + typeof f + ". You may have forgotten to pass an argument to the type checker creator (arrayOf, instanceOf, objectOf, oneOf, oneOfType, and shape all require an argument)."
          ), f instanceof Error && !(f.message in n)) {
            n[f.message] = !0;
            var p = c ? c() : "";
            e(
              "Failed " + s + " type: " + f.message + (p ?? "")
            );
          }
        }
    }
  }
  return o.resetWarningCache = function() {
    process.env.NODE_ENV !== "production" && (n = {});
  }, mo = o, mo;
}
var go, _1;
function iw() {
  if (_1) return go;
  _1 = 1;
  var e = qu(), t = rw(), n = /* @__PURE__ */ Ri(), r = /* @__PURE__ */ Yu(), o = /* @__PURE__ */ ow(), i = function() {
  };
  process.env.NODE_ENV !== "production" && (i = function(s) {
    var l = "Warning: " + s;
    typeof console < "u" && console.error(l);
    try {
      throw new Error(l);
    } catch {
    }
  });
  function a() {
    return null;
  }
  return go = function(s, l) {
    var c = typeof Symbol == "function" && Symbol.iterator, u = "@@iterator";
    function f(M) {
      var L = M && (c && M[c] || M[u]);
      if (typeof L == "function")
        return L;
    }
    var h = "<<anonymous>>", p = {
      array: _("array"),
      bigint: _("bigint"),
      bool: _("boolean"),
      func: _("function"),
      number: _("number"),
      object: _("object"),
      string: _("string"),
      symbol: _("symbol"),
      any: w(),
      arrayOf: y,
      element: b(),
      elementType: C(),
      instanceOf: P,
      node: F(),
      objectOf: N,
      oneOf: O,
      oneOfType: U,
      shape: H,
      exact: I
    };
    function v(M, L) {
      return M === L ? M !== 0 || 1 / M === 1 / L : M !== M && L !== L;
    }
    function g(M, L) {
      this.message = M, this.data = L && typeof L == "object" ? L : {}, this.stack = "";
    }
    g.prototype = Error.prototype;
    function m(M) {
      if (process.env.NODE_ENV !== "production")
        var L = {}, A = 0;
      function $(K, G, q, re, oe, X, te) {
        if (re = re || h, X = X || q, te !== n) {
          if (l) {
            var z = new Error(
              "Calling PropTypes validators directly is not supported by the `prop-types` package. Use `PropTypes.checkPropTypes()` to call them. Read more at http://fb.me/use-check-prop-types"
            );
            throw z.name = "Invariant Violation", z;
          } else if (process.env.NODE_ENV !== "production" && typeof console < "u") {
            var ee = re + ":" + q;
            !L[ee] && // Avoid spamming the console because they are often not actionable except for lib authors
            A < 3 && (i(
              "You are manually calling a React.PropTypes validation function for the `" + X + "` prop on `" + re + "`. This is deprecated and will throw in the standalone `prop-types` package. You may be seeing this warning due to a third-party PropTypes library. See https://fb.me/react-warning-dont-call-proptypes for details."
            ), L[ee] = !0, A++);
          }
        }
        return G[q] == null ? K ? G[q] === null ? new g("The " + oe + " `" + X + "` is marked as required " + ("in `" + re + "`, but its value is `null`.")) : new g("The " + oe + " `" + X + "` is marked as required in " + ("`" + re + "`, but its value is `undefined`.")) : null : M(G, q, re, oe, X);
      }
      var W = $.bind(null, !1);
      return W.isRequired = $.bind(null, !0), W;
    }
    function _(M) {
      function L(A, $, W, K, G, q) {
        var re = A[$], oe = B(re);
        if (oe !== M) {
          var X = E(re);
          return new g(
            "Invalid " + K + " `" + G + "` of type " + ("`" + X + "` supplied to `" + W + "`, expected ") + ("`" + M + "`."),
            { expectedType: M }
          );
        }
        return null;
      }
      return m(L);
    }
    function w() {
      return m(a);
    }
    function y(M) {
      function L(A, $, W, K, G) {
        if (typeof M != "function")
          return new g("Property `" + G + "` of component `" + W + "` has invalid PropType notation inside arrayOf.");
        var q = A[$];
        if (!Array.isArray(q)) {
          var re = B(q);
          return new g("Invalid " + K + " `" + G + "` of type " + ("`" + re + "` supplied to `" + W + "`, expected an array."));
        }
        for (var oe = 0; oe < q.length; oe++) {
          var X = M(q, oe, W, K, G + "[" + oe + "]", n);
          if (X instanceof Error)
            return X;
        }
        return null;
      }
      return m(L);
    }
    function b() {
      function M(L, A, $, W, K) {
        var G = L[A];
        if (!s(G)) {
          var q = B(G);
          return new g("Invalid " + W + " `" + K + "` of type " + ("`" + q + "` supplied to `" + $ + "`, expected a single ReactElement."));
        }
        return null;
      }
      return m(M);
    }
    function C() {
      function M(L, A, $, W, K) {
        var G = L[A];
        if (!e.isValidElementType(G)) {
          var q = B(G);
          return new g("Invalid " + W + " `" + K + "` of type " + ("`" + q + "` supplied to `" + $ + "`, expected a single ReactElement type."));
        }
        return null;
      }
      return m(M);
    }
    function P(M) {
      function L(A, $, W, K, G) {
        if (!(A[$] instanceof M)) {
          var q = M.name || h, re = Z(A[$]);
          return new g("Invalid " + K + " `" + G + "` of type " + ("`" + re + "` supplied to `" + W + "`, expected ") + ("instance of `" + q + "`."));
        }
        return null;
      }
      return m(L);
    }
    function O(M) {
      if (!Array.isArray(M))
        return process.env.NODE_ENV !== "production" && (arguments.length > 1 ? i(
          "Invalid arguments supplied to oneOf, expected an array, got " + arguments.length + " arguments. A common mistake is to write oneOf(x, y, z) instead of oneOf([x, y, z])."
        ) : i("Invalid argument supplied to oneOf, expected an array.")), a;
      function L(A, $, W, K, G) {
        for (var q = A[$], re = 0; re < M.length; re++)
          if (v(q, M[re]))
            return null;
        var oe = JSON.stringify(M, function(te, z) {
          var ee = E(z);
          return ee === "symbol" ? String(z) : z;
        });
        return new g("Invalid " + K + " `" + G + "` of value `" + String(q) + "` " + ("supplied to `" + W + "`, expected one of " + oe + "."));
      }
      return m(L);
    }
    function N(M) {
      function L(A, $, W, K, G) {
        if (typeof M != "function")
          return new g("Property `" + G + "` of component `" + W + "` has invalid PropType notation inside objectOf.");
        var q = A[$], re = B(q);
        if (re !== "object")
          return new g("Invalid " + K + " `" + G + "` of type " + ("`" + re + "` supplied to `" + W + "`, expected an object."));
        for (var oe in q)
          if (r(q, oe)) {
            var X = M(q, oe, W, K, G + "." + oe, n);
            if (X instanceof Error)
              return X;
          }
        return null;
      }
      return m(L);
    }
    function U(M) {
      if (!Array.isArray(M))
        return process.env.NODE_ENV !== "production" && i("Invalid argument supplied to oneOfType, expected an instance of array."), a;
      for (var L = 0; L < M.length; L++) {
        var A = M[L];
        if (typeof A != "function")
          return i(
            "Invalid argument supplied to oneOfType. Expected an array of check functions, but received " + k(A) + " at index " + L + "."
          ), a;
      }
      function $(W, K, G, q, re) {
        for (var oe = [], X = 0; X < M.length; X++) {
          var te = M[X], z = te(W, K, G, q, re, n);
          if (z == null)
            return null;
          z.data && r(z.data, "expectedType") && oe.push(z.data.expectedType);
        }
        var ee = oe.length > 0 ? ", expected one of type [" + oe.join(", ") + "]" : "";
        return new g("Invalid " + q + " `" + re + "` supplied to " + ("`" + G + "`" + ee + "."));
      }
      return m($);
    }
    function F() {
      function M(L, A, $, W, K) {
        return x(L[A]) ? null : new g("Invalid " + W + " `" + K + "` supplied to " + ("`" + $ + "`, expected a ReactNode."));
      }
      return m(M);
    }
    function S(M, L, A, $, W) {
      return new g(
        (M || "React class") + ": " + L + " type `" + A + "." + $ + "` is invalid; it must be a function, usually from the `prop-types` package, but received `" + W + "`."
      );
    }
    function H(M) {
      function L(A, $, W, K, G) {
        var q = A[$], re = B(q);
        if (re !== "object")
          return new g("Invalid " + K + " `" + G + "` of type `" + re + "` " + ("supplied to `" + W + "`, expected `object`."));
        for (var oe in M) {
          var X = M[oe];
          if (typeof X != "function")
            return S(W, K, G, oe, E(X));
          var te = X(q, oe, W, K, G + "." + oe, n);
          if (te)
            return te;
        }
        return null;
      }
      return m(L);
    }
    function I(M) {
      function L(A, $, W, K, G) {
        var q = A[$], re = B(q);
        if (re !== "object")
          return new g("Invalid " + K + " `" + G + "` of type `" + re + "` " + ("supplied to `" + W + "`, expected `object`."));
        var oe = t({}, A[$], M);
        for (var X in oe) {
          var te = M[X];
          if (r(M, X) && typeof te != "function")
            return S(W, K, G, X, E(te));
          if (!te)
            return new g(
              "Invalid " + K + " `" + G + "` key `" + X + "` supplied to `" + W + "`.\nBad object: " + JSON.stringify(A[$], null, "  ") + `
Valid keys: ` + JSON.stringify(Object.keys(M), null, "  ")
            );
          var z = te(q, X, W, K, G + "." + X, n);
          if (z)
            return z;
        }
        return null;
      }
      return m(L);
    }
    function x(M) {
      switch (typeof M) {
        case "number":
        case "string":
        case "undefined":
          return !0;
        case "boolean":
          return !M;
        case "object":
          if (Array.isArray(M))
            return M.every(x);
          if (M === null || s(M))
            return !0;
          var L = f(M);
          if (L) {
            var A = L.call(M), $;
            if (L !== M.entries) {
              for (; !($ = A.next()).done; )
                if (!x($.value))
                  return !1;
            } else
              for (; !($ = A.next()).done; ) {
                var W = $.value;
                if (W && !x(W[1]))
                  return !1;
              }
          } else
            return !1;
          return !0;
        default:
          return !1;
      }
    }
    function D(M, L) {
      return M === "symbol" ? !0 : L ? L["@@toStringTag"] === "Symbol" || typeof Symbol == "function" && L instanceof Symbol : !1;
    }
    function B(M) {
      var L = typeof M;
      return Array.isArray(M) ? "array" : M instanceof RegExp ? "object" : D(L, M) ? "symbol" : L;
    }
    function E(M) {
      if (typeof M > "u" || M === null)
        return "" + M;
      var L = B(M);
      if (L === "object") {
        if (M instanceof Date)
          return "date";
        if (M instanceof RegExp)
          return "regexp";
      }
      return L;
    }
    function k(M) {
      var L = E(M);
      switch (L) {
        case "array":
        case "object":
          return "an " + L;
        case "boolean":
        case "date":
        case "regexp":
          return "a " + L;
        default:
          return L;
      }
    }
    function Z(M) {
      return !M.constructor || !M.constructor.name ? h : M.constructor.name;
    }
    return p.checkPropTypes = o, p.resetWarningCache = o.resetWarningCache, p.PropTypes = p, p;
  }, go;
}
var vo, L1;
function aw() {
  if (L1) return vo;
  L1 = 1;
  var e = /* @__PURE__ */ Ri();
  function t() {
  }
  function n() {
  }
  return n.resetWarningCache = t, vo = function() {
    function r(a, s, l, c, u, f) {
      if (f !== e) {
        var h = new Error(
          "Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types"
        );
        throw h.name = "Invariant Violation", h;
      }
    }
    r.isRequired = r;
    function o() {
      return r;
    }
    var i = {
      array: r,
      bigint: r,
      bool: r,
      func: r,
      number: r,
      object: r,
      string: r,
      symbol: r,
      any: r,
      arrayOf: o,
      element: r,
      elementType: r,
      instanceOf: o,
      node: r,
      objectOf: o,
      oneOf: o,
      oneOfType: o,
      shape: o,
      exact: o,
      checkPropTypes: n,
      resetWarningCache: t
    };
    return i.PropTypes = i, i;
  }, vo;
}
var S1;
function Oi() {
  if (S1) return T0.exports;
  if (S1 = 1, process.env.NODE_ENV !== "production") {
    var e = qu(), t = !0;
    T0.exports = /* @__PURE__ */ iw()(e.isElement, t);
  } else
    T0.exports = /* @__PURE__ */ aw()();
  return T0.exports;
}
var sw = /* @__PURE__ */ Oi();
const Q = /* @__PURE__ */ Lr(sw);
var D0 = { exports: {} }, He = {};
/**
 * @license React
 * react-is.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var E1;
function cw() {
  if (E1) return He;
  E1 = 1;
  var e = /* @__PURE__ */ Symbol.for("react.element"), t = /* @__PURE__ */ Symbol.for("react.portal"), n = /* @__PURE__ */ Symbol.for("react.fragment"), r = /* @__PURE__ */ Symbol.for("react.strict_mode"), o = /* @__PURE__ */ Symbol.for("react.profiler"), i = /* @__PURE__ */ Symbol.for("react.provider"), a = /* @__PURE__ */ Symbol.for("react.context"), s = /* @__PURE__ */ Symbol.for("react.server_context"), l = /* @__PURE__ */ Symbol.for("react.forward_ref"), c = /* @__PURE__ */ Symbol.for("react.suspense"), u = /* @__PURE__ */ Symbol.for("react.suspense_list"), f = /* @__PURE__ */ Symbol.for("react.memo"), h = /* @__PURE__ */ Symbol.for("react.lazy"), p = /* @__PURE__ */ Symbol.for("react.offscreen"), v;
  v = /* @__PURE__ */ Symbol.for("react.module.reference");
  function g(m) {
    if (typeof m == "object" && m !== null) {
      var _ = m.$$typeof;
      switch (_) {
        case e:
          switch (m = m.type, m) {
            case n:
            case o:
            case r:
            case c:
            case u:
              return m;
            default:
              switch (m = m && m.$$typeof, m) {
                case s:
                case a:
                case l:
                case h:
                case f:
                case i:
                  return m;
                default:
                  return _;
              }
          }
        case t:
          return _;
      }
    }
  }
  return He.ContextConsumer = a, He.ContextProvider = i, He.Element = e, He.ForwardRef = l, He.Fragment = n, He.Lazy = h, He.Memo = f, He.Portal = t, He.Profiler = o, He.StrictMode = r, He.Suspense = c, He.SuspenseList = u, He.isAsyncMode = function() {
    return !1;
  }, He.isConcurrentMode = function() {
    return !1;
  }, He.isContextConsumer = function(m) {
    return g(m) === a;
  }, He.isContextProvider = function(m) {
    return g(m) === i;
  }, He.isElement = function(m) {
    return typeof m == "object" && m !== null && m.$$typeof === e;
  }, He.isForwardRef = function(m) {
    return g(m) === l;
  }, He.isFragment = function(m) {
    return g(m) === n;
  }, He.isLazy = function(m) {
    return g(m) === h;
  }, He.isMemo = function(m) {
    return g(m) === f;
  }, He.isPortal = function(m) {
    return g(m) === t;
  }, He.isProfiler = function(m) {
    return g(m) === o;
  }, He.isStrictMode = function(m) {
    return g(m) === r;
  }, He.isSuspense = function(m) {
    return g(m) === c;
  }, He.isSuspenseList = function(m) {
    return g(m) === u;
  }, He.isValidElementType = function(m) {
    return typeof m == "string" || typeof m == "function" || m === n || m === o || m === r || m === c || m === u || m === p || typeof m == "object" && m !== null && (m.$$typeof === h || m.$$typeof === f || m.$$typeof === i || m.$$typeof === a || m.$$typeof === l || m.$$typeof === v || m.getModuleId !== void 0);
  }, He.typeOf = g, He;
}
var De = {};
/**
 * @license React
 * react-is.development.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var M1;
function lw() {
  return M1 || (M1 = 1, process.env.NODE_ENV !== "production" && (function() {
    var e = /* @__PURE__ */ Symbol.for("react.element"), t = /* @__PURE__ */ Symbol.for("react.portal"), n = /* @__PURE__ */ Symbol.for("react.fragment"), r = /* @__PURE__ */ Symbol.for("react.strict_mode"), o = /* @__PURE__ */ Symbol.for("react.profiler"), i = /* @__PURE__ */ Symbol.for("react.provider"), a = /* @__PURE__ */ Symbol.for("react.context"), s = /* @__PURE__ */ Symbol.for("react.server_context"), l = /* @__PURE__ */ Symbol.for("react.forward_ref"), c = /* @__PURE__ */ Symbol.for("react.suspense"), u = /* @__PURE__ */ Symbol.for("react.suspense_list"), f = /* @__PURE__ */ Symbol.for("react.memo"), h = /* @__PURE__ */ Symbol.for("react.lazy"), p = /* @__PURE__ */ Symbol.for("react.offscreen"), v = !1, g = !1, m = !1, _ = !1, w = !1, y;
    y = /* @__PURE__ */ Symbol.for("react.module.reference");
    function b(J) {
      return !!(typeof J == "string" || typeof J == "function" || J === n || J === o || w || J === r || J === c || J === u || _ || J === p || v || g || m || typeof J == "object" && J !== null && (J.$$typeof === h || J.$$typeof === f || J.$$typeof === i || J.$$typeof === a || J.$$typeof === l || // This needs to include all possible module reference object
      // types supported by any Flight configuration anywhere since
      // we don't know which Flight build this will end up being used
      // with.
      J.$$typeof === y || J.getModuleId !== void 0));
    }
    function C(J) {
      if (typeof J == "object" && J !== null) {
        var Ce = J.$$typeof;
        switch (Ce) {
          case e:
            var fe = J.type;
            switch (fe) {
              case n:
              case o:
              case r:
              case c:
              case u:
                return fe;
              default:
                var ge = fe && fe.$$typeof;
                switch (ge) {
                  case s:
                  case a:
                  case l:
                  case h:
                  case f:
                  case i:
                    return ge;
                  default:
                    return Ce;
                }
            }
          case t:
            return Ce;
        }
      }
    }
    var P = a, O = i, N = e, U = l, F = n, S = h, H = f, I = t, x = o, D = r, B = c, E = u, k = !1, Z = !1;
    function M(J) {
      return k || (k = !0, console.warn("The ReactIs.isAsyncMode() alias has been deprecated, and will be removed in React 18+.")), !1;
    }
    function L(J) {
      return Z || (Z = !0, console.warn("The ReactIs.isConcurrentMode() alias has been deprecated, and will be removed in React 18+.")), !1;
    }
    function A(J) {
      return C(J) === a;
    }
    function $(J) {
      return C(J) === i;
    }
    function W(J) {
      return typeof J == "object" && J !== null && J.$$typeof === e;
    }
    function K(J) {
      return C(J) === l;
    }
    function G(J) {
      return C(J) === n;
    }
    function q(J) {
      return C(J) === h;
    }
    function re(J) {
      return C(J) === f;
    }
    function oe(J) {
      return C(J) === t;
    }
    function X(J) {
      return C(J) === o;
    }
    function te(J) {
      return C(J) === r;
    }
    function z(J) {
      return C(J) === c;
    }
    function ee(J) {
      return C(J) === u;
    }
    De.ContextConsumer = P, De.ContextProvider = O, De.Element = N, De.ForwardRef = U, De.Fragment = F, De.Lazy = S, De.Memo = H, De.Portal = I, De.Profiler = x, De.StrictMode = D, De.Suspense = B, De.SuspenseList = E, De.isAsyncMode = M, De.isConcurrentMode = L, De.isContextConsumer = A, De.isContextProvider = $, De.isElement = W, De.isForwardRef = K, De.isFragment = G, De.isLazy = q, De.isMemo = re, De.isPortal = oe, De.isProfiler = X, De.isStrictMode = te, De.isSuspense = z, De.isSuspenseList = ee, De.isValidElementType = b, De.typeOf = C;
  })()), De;
}
var I1;
function uw() {
  return I1 || (I1 = 1, process.env.NODE_ENV === "production" ? D0.exports = cw() : D0.exports = lw()), D0.exports;
}
var P1 = uw();
const k1 = (e) => typeof e == "object" && e != null && e.nodeType === 1, T1 = (e, t) => (!t || e !== "hidden") && e !== "visible" && e !== "clip", A0 = (e, t) => {
  if (e.clientHeight < e.scrollHeight || e.clientWidth < e.scrollWidth) {
    const n = getComputedStyle(e, null);
    return T1(n.overflowY, t) || T1(n.overflowX, t) || ((r) => {
      const o = ((i) => {
        if (!i.ownerDocument || !i.ownerDocument.defaultView) return null;
        try {
          return i.ownerDocument.defaultView.frameElement;
        } catch {
          return null;
        }
      })(r);
      return !!o && (o.clientHeight < r.scrollHeight || o.clientWidth < r.scrollWidth);
    })(e);
  }
  return !1;
}, N0 = (e, t, n, r, o, i, a, s) => i < e && a > t || i > e && a < t ? 0 : i <= e && s <= n || a >= t && s >= n ? i - e - r : a > t && s < n || i < e && s > n ? a - t + o : 0, dw = (e) => {
  const t = e.parentElement;
  return t ?? (e.getRootNode().host || null);
}, fw = (e, t) => {
  var n, r, o, i;
  if (typeof document > "u") return [];
  const { inline: a, boundary: s, skipOverflowHiddenElements: l } = t, c = typeof s == "function" ? s : (I) => I !== s;
  if (!k1(e)) throw new TypeError("Invalid target");
  const u = document.scrollingElement || document.documentElement, f = [];
  let h = e;
  for (; k1(h) && c(h); ) {
    if (h = dw(h), h === u) {
      f.push(h);
      break;
    }
    h != null && h === document.body && A0(h) && !A0(document.documentElement) || h != null && A0(h, l) && f.push(h);
  }
  const p = (r = (n = window.visualViewport) == null ? void 0 : n.width) != null ? r : innerWidth, v = (i = (o = window.visualViewport) == null ? void 0 : o.height) != null ? i : innerHeight, { scrollX: g, scrollY: m } = window, { height: _, width: w, top: y, right: b, bottom: C, left: P } = e.getBoundingClientRect(), { top: O, right: N, left: U } = ((I) => {
    const x = window.getComputedStyle(I);
    return { top: parseFloat(x.scrollMarginTop) || 0, right: parseFloat(x.scrollMarginRight) || 0, bottom: parseFloat(x.scrollMarginBottom) || 0, left: parseFloat(x.scrollMarginLeft) || 0 };
  })(e);
  let F = y - O, S = a === "center" ? P + w / 2 - U + N : a === "end" ? b + N : P - U;
  const H = [];
  for (let I = 0; I < f.length; I++) {
    const x = f[I], { height: D, width: B, top: E, right: k, bottom: Z, left: M } = x.getBoundingClientRect();
    if (y >= 0 && P >= 0 && C <= v && b <= p && (x === u && !A0(x) || y >= E && C <= Z && P >= M && b <= k)) return H;
    const L = getComputedStyle(x), A = parseInt(L.borderLeftWidth, 10), $ = parseInt(L.borderTopWidth, 10), W = parseInt(L.borderRightWidth, 10), K = parseInt(L.borderBottomWidth, 10);
    let G = 0, q = 0;
    const re = "offsetWidth" in x ? x.offsetWidth - x.clientWidth - A - W : 0, oe = "offsetHeight" in x ? x.offsetHeight - x.clientHeight - $ - K : 0, X = "offsetWidth" in x ? x.offsetWidth === 0 ? 0 : B / x.offsetWidth : 0, te = "offsetHeight" in x ? x.offsetHeight === 0 ? 0 : D / x.offsetHeight : 0;
    if (u === x) G = N0(m, m + v, v, $, K, m + F, m + F + _, _), q = a === "start" ? S : a === "center" ? S - p / 2 : a === "end" ? S - p : N0(g, g + p, p, A, W, g + S, g + S + w, w), G = Math.max(0, G + m), q = Math.max(0, q + g);
    else {
      G = N0(E, Z, D, $, K + oe, F, F + _, _), q = a === "start" ? S - M - A : a === "center" ? S - (M + B / 2) + re / 2 : a === "end" ? S - k + W + re : N0(M, k, B, A, W + re, S, S + w, w);
      const { scrollLeft: z, scrollTop: ee } = x;
      G = te === 0 ? 0 : Math.max(0, Math.min(ee + G / te, x.scrollHeight - D / te + oe)), q = X === 0 ? 0 : Math.max(0, Math.min(z + q / X, x.scrollWidth - B / X + re)), F += ee - G, S += z - q;
    }
    H.push({ el: x, top: G, left: q });
  }
  return H;
};
var Xu = process.env.NODE_ENV !== "production" ? "__autocomplete_unknown__" : 0, Qu = process.env.NODE_ENV !== "production" ? "__autocomplete_mouseup__" : 1, Ju = process.env.NODE_ENV !== "production" ? "__autocomplete_item_mouseenter__" : 2, q0 = process.env.NODE_ENV !== "production" ? "__autocomplete_keydown_arrow_up__" : 3, Y0 = process.env.NODE_ENV !== "production" ? "__autocomplete_keydown_arrow_down__" : 4, e3 = process.env.NODE_ENV !== "production" ? "__autocomplete_keydown_escape__" : 5, t3 = process.env.NODE_ENV !== "production" ? "__autocomplete_keydown_enter__" : 6, n3 = process.env.NODE_ENV !== "production" ? "__autocomplete_keydown_home__" : 7, r3 = process.env.NODE_ENV !== "production" ? "__autocomplete_keydown_end__" : 8, o3 = process.env.NODE_ENV !== "production" ? "__autocomplete_click_item__" : 9, i3 = process.env.NODE_ENV !== "production" ? "__autocomplete_blur_input__" : 10, a3 = process.env.NODE_ENV !== "production" ? "__autocomplete_change_input__" : 11, s3 = process.env.NODE_ENV !== "production" ? "__autocomplete_keydown_space_button__" : 12, zo = process.env.NODE_ENV !== "production" ? "__autocomplete_click_button__" : 13, c3 = process.env.NODE_ENV !== "production" ? "__autocomplete_blur_button__" : 14, l3 = process.env.NODE_ENV !== "production" ? "__autocomplete_controlled_prop_updated_selected_item__" : 15, u3 = process.env.NODE_ENV !== "production" ? "__autocomplete_touchend__" : 16, hw = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  blurButton: c3,
  blurInput: i3,
  changeInput: a3,
  clickButton: zo,
  clickItem: o3,
  controlledPropUpdatedSelectedItem: l3,
  itemMouseEnter: Ju,
  keyDownArrowDown: Y0,
  keyDownArrowUp: q0,
  keyDownEnd: r3,
  keyDownEnter: t3,
  keyDownEscape: e3,
  keyDownHome: n3,
  keyDownSpaceButton: s3,
  mouseUp: Qu,
  touchEnd: u3,
  unknown: Xu
}), pw = 0;
function d3() {
  return String(pw++);
}
function mw() {
  var e = ce({}, pe);
  return e.useId;
}
var f3 = /* @__PURE__ */ gw();
function gw() {
  var e = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u";
  return e ? pe.useLayoutEffect : pe.useEffect;
}
function Bi(e) {
  var t = pe.useRef(e);
  return f3(function() {
    t.current = e;
  }, [e]), t;
}
function $t() {
  for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++)
    t[n] = arguments[n];
  return function(r) {
    t.forEach(function(o) {
      typeof o == "function" ? o(r) : o && (o.current = r);
    });
  };
}
function Pe() {
  for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++)
    t[n] = arguments[n];
  return function(r) {
    for (var o = arguments.length, i = new Array(o > 1 ? o - 1 : 0), a = 1; a < o; a++)
      i[a - 1] = arguments[a];
    return t.some(function(s) {
      return s && s.apply(void 0, [r].concat(i)), r.preventDownshiftDefault || r.hasOwnProperty("nativeEvent") && r.nativeEvent.preventDownshiftDefault;
    });
  };
}
function Fr(e, t) {
  var n;
  function r() {
    n && clearTimeout(n);
  }
  function o() {
    for (var i = arguments.length, a = new Array(i), s = 0; s < i; s++)
      a[s] = arguments[s];
    r(), n = setTimeout(function() {
      n = null, e.apply(void 0, a);
    }, t);
  }
  return o.cancel = r, o;
}
var vw = /* @__PURE__ */ Fr(function(e) {
  h3(e).textContent = "";
}, 500);
function h3(e) {
  var t = e.getElementById("a11y-status-message");
  return t || (t = e.createElement("div"), t.setAttribute("id", "a11y-status-message"), t.setAttribute("role", "status"), t.setAttribute("aria-live", "polite"), t.setAttribute("aria-relevant", "additions text"), Object.assign(t.style, {
    border: "0",
    clip: "rect(0 0 0 0)",
    height: "1px",
    margin: "-1px",
    overflow: "hidden",
    padding: "0",
    position: "absolute",
    width: "1px"
  }), e.body.appendChild(t), t);
}
function p3(e, t) {
  if (!(!e || !t)) {
    var n = h3(t);
    n.textContent = e, vw(t);
  }
}
function yw(e) {
  var t = e?.getElementById("a11y-status-message");
  t && t.remove();
}
function Ct() {
}
var Fi = Ct;
process.env.NODE_ENV !== "production" && (Fi = function(t, n, r) {
  Q.checkPropTypes(r, t, "prop", n.name);
});
function q2(e, t) {
  if (!t)
    return e;
  var n = Object.keys(e);
  return n.reduce(function(r, o) {
    return t[o] !== void 0 && (r[o] = t[o]), r;
  }, ce({}, e));
}
function m3(e, t) {
  if (e) {
    var n = fw(e, {
      boundary: t
    });
    n.forEach(function(r) {
      var o = r.el, i = r.top, a = r.left;
      o.scrollTop = i, o.scrollLeft = a;
    });
  }
}
function v2(e) {
  var t = e.key, n = e.keyCode;
  return n >= 37 && n <= 40 && !t.startsWith("Arrow") ? "Arrow" + t : t;
}
function Dn(e, t, n, r, o) {
  o === void 0 && (o = !1);
  var i = n.length;
  if (t) {
    for (var a = e; a >= 0; a--)
      if (!r(n[a], a))
        return a;
  } else
    for (var s = e; s < i; s++)
      if (!r(n[s], s))
        return s;
  return o ? Dn(t ? i - 1 : 0, t, n, r) : -1;
}
function Wt(e, t, n, r, o) {
  o === void 0 && (o = !1);
  var i = n.length;
  if (i === 0)
    return -1;
  var a = i - 1;
  (typeof e != "number" || e < 0 || e > a) && (e = t > 0 ? -1 : a + 1);
  var s = e + t;
  s < 0 ? s = o ? a : 0 : s > a && (s = o ? 0 : a);
  var l = Dn(s, t < 0, n, r, o);
  return l === -1 ? e >= i ? -1 : e : l;
}
var Vi = Ct;
process.env.NODE_ENV !== "production" && (Vi = function(t, n, r) {
  var o = "This prop should not switch from controlled to uncontrolled (or vice versa). Decide between using a controlled or uncontrolled Downshift element for the lifetime of the component. More info: https://github.com/downshift-js/downshift#control-props";
  Object.keys(t).forEach(function(i) {
    n[i] !== void 0 && r[i] === void 0 ? console.error('downshift: A component has changed the controlled prop "' + i + '" to be uncontrolled. ' + o) : n[i] === void 0 && r[i] !== void 0 && console.error('downshift: A component has changed the uncontrolled prop "' + i + '" to be controlled. ' + o);
  });
});
function fr(e, t, n, r) {
  return r === void 0 && (r = !0), !!n && t.some(function(o) {
    return o && (H1(o, e, n) || r && H1(o, n.document.activeElement, n));
  });
}
function H1(e, t, n) {
  var r = e === t || t instanceof n.Node && e.contains(t);
  return r;
}
function D1(e) {
  return typeof e == "function" ? e : Ct;
}
function Cw(e) {
  var t = e.isOpen, n = e.resultCount, r = e.previousResultCount;
  return t ? n ? n !== r ? n + " result" + (n === 1 ? " is" : "s are") + " available, use up and down arrow keys to navigate. Press Enter key to select." : "" : "No results are available." : "";
}
function A1(e, t) {
  return e = Array.isArray(e) ? (
    /* istanbul ignore next (preact) */
    e[0]
  ) : e, !e && t ? t : e;
}
function g3(e) {
  return typeof e.type == "string";
}
function v3(e) {
  return e.props;
}
function ww(e, t) {
  console.error('The property "' + t + '" is required in "' + e + '"');
}
var bw = ["highlightedIndex", "inputValue", "isOpen", "selectedItem", "type"];
function R0(e) {
  e === void 0 && (e = {});
  var t = {};
  return bw.forEach(function(n) {
    e.hasOwnProperty(n) && (t[n] = e[n]);
  }), t;
}
function xw(e) {
  return Object.prototype.toString.call(e) === "[object Object]";
}
var _w = ["refKey", "ref"], Lw = ["onClick", "onPress", "onKeyDown", "onKeyUp", "onBlur"], Sw = ["onKeyDown", "onBlur", "onChange", "onInput", "onChangeText"], Ew = ["refKey", "ref"], Mw = ["onMouseMove", "onMouseDown", "onClick", "onPress", "index", "item"], y3 = /* @__PURE__ */ (function() {
  var e = /* @__PURE__ */ (function(t) {
    function n(o) {
      var i;
      i = t.call(this, o) || this, i.id = i.props.id || "downshift-" + d3(), i.menuId = i.props.menuId || i.id + "-menu", i.labelId = i.props.labelId || i.id + "-label", i.inputId = i.props.inputId || i.id + "-input", i.getItemId = i.props.getItemId || function(w) {
        return i.id + "-item-" + w;
      }, i.items = [], i.itemCount = null, i.previousResultCount = 0, i.timeoutIds = [], i.internalSetTimeout = function(w, y) {
        var b = setTimeout(function() {
          i.timeoutIds = i.timeoutIds.filter(function(C) {
            return C !== b;
          }), w();
        }, y);
        i.timeoutIds.push(b);
      }, i.setItemCount = function(w) {
        i.itemCount = w;
      }, i.unsetItemCount = function() {
        i.itemCount = null;
      }, i.isItemDisabled = function(w, y) {
        var b = i.getItemNodeFromIndex(y);
        return b && b.hasAttribute("disabled");
      }, i.setHighlightedIndex = function(w, y) {
        w === void 0 && (w = i.props.defaultHighlightedIndex), y === void 0 && (y = {}), y = R0(y), i.internalSetState(ce({
          highlightedIndex: w
        }, y));
      }, i.clearSelection = function(w) {
        i.internalSetState({
          selectedItem: null,
          inputValue: "",
          highlightedIndex: i.props.defaultHighlightedIndex,
          isOpen: i.props.defaultIsOpen
        }, w);
      }, i.selectItem = function(w, y, b) {
        y = R0(y), i.internalSetState(ce({
          isOpen: i.props.defaultIsOpen,
          highlightedIndex: i.props.defaultHighlightedIndex,
          selectedItem: w,
          inputValue: i.props.itemToString(w)
        }, y), b);
      }, i.selectItemAtIndex = function(w, y, b) {
        var C = i.items[w];
        C != null && i.selectItem(C, y, b);
      }, i.selectHighlightedItem = function(w, y) {
        return i.selectItemAtIndex(i.getState().highlightedIndex, w, y);
      }, i.internalSetState = function(w, y) {
        var b, C, P = {}, O = typeof w == "function";
        return !O && w.hasOwnProperty("inputValue") && i.props.onInputValueChange(w.inputValue, ce({}, i.getStateAndHelpers(), w)), i.setState(function(N) {
          var U;
          N = i.getState(N);
          var F = O ? w(N) : w;
          F = i.props.stateReducer(N, F), b = F.hasOwnProperty("selectedItem");
          var S = {};
          return b && F.selectedItem !== N.selectedItem && (C = F.selectedItem), (U = F).type || (U.type = Xu), Object.keys(F).forEach(function(H) {
            N[H] !== F[H] && (P[H] = F[H]), H !== "type" && (F[H], i.props[H] === void 0 && (S[H] = F[H]));
          }), O && F.hasOwnProperty("inputValue") && i.props.onInputValueChange(F.inputValue, ce({}, i.getStateAndHelpers(), F)), S;
        }, function() {
          D1(y)();
          var N = Object.keys(P).length > 1;
          N && i.props.onStateChange(P, i.getStateAndHelpers()), b && i.props.onSelect(w.selectedItem, i.getStateAndHelpers()), C !== void 0 && i.props.onChange(C, i.getStateAndHelpers()), i.props.onUserAction(P, i.getStateAndHelpers());
        });
      }, i.rootRef = function(w) {
        return i._rootNode = w;
      }, i.getRootProps = function(w, y) {
        var b, C = w === void 0 ? {} : w, P = C.refKey, O = P === void 0 ? "ref" : P, N = C.ref, U = gt(C, _w), F = y === void 0 ? {} : y, S = F.suppressRefError, H = S === void 0 ? !1 : S;
        i.getRootProps.called = !0, i.getRootProps.refKey = O, i.getRootProps.suppressRefError = H;
        var I = i.getState(), x = I.isOpen;
        return ce((b = {}, b[O] = $t(N, i.rootRef), b.role = "combobox", b["aria-expanded"] = x, b["aria-haspopup"] = "listbox", b["aria-owns"] = x ? i.menuId : void 0, b["aria-labelledby"] = i.labelId, b), U);
      }, i.keyDownHandlers = {
        ArrowDown: function(y) {
          var b = this;
          if (y.preventDefault(), this.getState().isOpen) {
            var C = y.shiftKey ? 5 : 1;
            this.moveHighlightedIndex(C, {
              type: Y0
            });
          } else
            this.internalSetState({
              isOpen: !0,
              type: Y0
            }, function() {
              var P = b.getItemCount();
              if (P > 0) {
                var O = b.getState(), N = O.highlightedIndex, U = Wt(N, 1, {
                  length: P
                }, b.isItemDisabled, !0);
                b.setHighlightedIndex(U, {
                  type: Y0
                });
              }
            });
        },
        ArrowUp: function(y) {
          var b = this;
          if (y.preventDefault(), this.getState().isOpen) {
            var C = y.shiftKey ? -5 : -1;
            this.moveHighlightedIndex(C, {
              type: q0
            });
          } else
            this.internalSetState({
              isOpen: !0,
              type: q0
            }, function() {
              var P = b.getItemCount();
              if (P > 0) {
                var O = b.getState(), N = O.highlightedIndex, U = Wt(N, -1, {
                  length: P
                }, b.isItemDisabled, !0);
                b.setHighlightedIndex(U, {
                  type: q0
                });
              }
            });
        },
        Enter: function(y) {
          if (y.which !== 229) {
            var b = this.getState(), C = b.isOpen, P = b.highlightedIndex;
            if (C && P != null) {
              y.preventDefault();
              var O = this.items[P], N = this.getItemNodeFromIndex(P);
              if (O == null || N && N.hasAttribute("disabled"))
                return;
              this.selectHighlightedItem({
                type: t3
              });
            }
          }
        },
        Escape: function(y) {
          y.preventDefault(), this.reset(ce({
            type: e3
          }, !this.state.isOpen && {
            selectedItem: null,
            inputValue: ""
          }));
        }
      }, i.buttonKeyDownHandlers = ce({}, i.keyDownHandlers, {
        " ": function(y) {
          y.preventDefault(), this.toggleMenu({
            type: s3
          });
        }
      }), i.inputKeyDownHandlers = ce({}, i.keyDownHandlers, {
        Home: function(y) {
          var b = this.getState(), C = b.isOpen;
          if (C) {
            y.preventDefault();
            var P = this.getItemCount();
            if (!(P <= 0 || !C)) {
              var O = Dn(0, !1, {
                length: P
              }, this.isItemDisabled);
              this.setHighlightedIndex(O, {
                type: n3
              });
            }
          }
        },
        End: function(y) {
          var b = this.getState(), C = b.isOpen;
          if (C) {
            y.preventDefault();
            var P = this.getItemCount();
            if (!(P <= 0 || !C)) {
              var O = Dn(P - 1, !0, {
                length: P
              }, this.isItemDisabled);
              this.setHighlightedIndex(O, {
                type: r3
              });
            }
          }
        }
      }), i.getToggleButtonProps = function(w) {
        var y = w === void 0 ? {} : w, b = y.onClick;
        y.onPress;
        var C = y.onKeyDown, P = y.onKeyUp, O = y.onBlur, N = gt(y, Lw), U = i.getState(), F = U.isOpen, S = {
          onClick: Pe(b, i.buttonHandleClick),
          onKeyDown: Pe(C, i.buttonHandleKeyDown),
          onKeyUp: Pe(P, i.buttonHandleKeyUp),
          onBlur: Pe(O, i.buttonHandleBlur)
        }, H = N.disabled ? {} : S;
        return ce({
          type: "button",
          role: "button",
          "aria-label": F ? "close menu" : "open menu",
          "aria-haspopup": !0,
          "data-toggle": !0
        }, H, N);
      }, i.buttonHandleKeyUp = function(w) {
        w.preventDefault();
      }, i.buttonHandleKeyDown = function(w) {
        var y = v2(w);
        i.buttonKeyDownHandlers[y] && i.buttonKeyDownHandlers[y].call(i, w);
      }, i.buttonHandleClick = function(w) {
        if (w.preventDefault(), i.props.environment) {
          var y = i.props.environment.document, b = y.body, C = y.activeElement;
          b && b === C && w.target.focus();
        }
        process.env.NODE_ENV === "test" ? i.toggleMenu({
          type: zo
        }) : i.internalSetTimeout(function() {
          return i.toggleMenu({
            type: zo
          });
        });
      }, i.buttonHandleBlur = function(w) {
        var y = w.target;
        i.internalSetTimeout(function() {
          if (!(i.isMouseDown || !i.props.environment)) {
            var b = i.props.environment.document.activeElement;
            (b == null || b.id !== i.inputId) && b !== y && i.reset({
              type: c3
            });
          }
        });
      }, i.getLabelProps = function(w) {
        return ce({
          htmlFor: i.inputId,
          id: i.labelId
        }, w);
      }, i.getInputProps = function(w) {
        var y = w === void 0 ? {} : w, b = y.onKeyDown, C = y.onBlur, P = y.onChange, O = y.onInput;
        y.onChangeText;
        var N = gt(y, Sw), U, F = {};
        U = "onChange";
        var S = i.getState(), H = S.inputValue, I = S.isOpen, x = S.highlightedIndex;
        if (!N.disabled) {
          var D;
          F = (D = {}, D[U] = Pe(P, O, i.inputHandleChange), D.onKeyDown = Pe(b, i.inputHandleKeyDown), D.onBlur = Pe(C, i.inputHandleBlur), D);
        }
        return ce({
          "aria-autocomplete": "list",
          "aria-activedescendant": I && typeof x == "number" && x >= 0 ? i.getItemId(x) : void 0,
          "aria-controls": I ? i.menuId : void 0,
          "aria-labelledby": N && N["aria-label"] ? void 0 : i.labelId,
          // https://developer.mozilla.org/en-US/docs/Web/Security/Securing_your_site/Turning_off_form_autocompletion
          // revert back since autocomplete="nope" is ignored on latest Chrome and Opera
          autoComplete: "off",
          value: H,
          id: i.inputId
        }, F, N);
      }, i.inputHandleKeyDown = function(w) {
        var y = v2(w);
        y && i.inputKeyDownHandlers[y] && i.inputKeyDownHandlers[y].call(i, w);
      }, i.inputHandleChange = function(w) {
        i.internalSetState({
          type: a3,
          isOpen: !0,
          inputValue: w.target.value,
          highlightedIndex: i.props.defaultHighlightedIndex
        });
      }, i.inputHandleBlur = function() {
        i.internalSetTimeout(function() {
          var w;
          if (!(i.isMouseDown || !i.props.environment)) {
            var y = i.props.environment.document.activeElement, b = (y == null || (w = y.dataset) == null ? void 0 : w.toggle) && i._rootNode && i._rootNode.contains(y);
            b || i.reset({
              type: i3
            });
          }
        });
      }, i.menuRef = function(w) {
        i._menuNode = w;
      }, i.getMenuProps = function(w, y) {
        var b, C = w === void 0 ? {} : w, P = C.refKey, O = P === void 0 ? "ref" : P, N = C.ref, U = gt(C, Ew), F = y === void 0 ? {} : y, S = F.suppressRefError, H = S === void 0 ? !1 : S;
        return i.getMenuProps.called = !0, i.getMenuProps.refKey = O, i.getMenuProps.suppressRefError = H, ce((b = {}, b[O] = $t(N, i.menuRef), b.role = "listbox", b["aria-labelledby"] = U && U["aria-label"] ? void 0 : i.labelId, b.id = i.menuId, b), U);
      }, i.getItemProps = function(w) {
        var y, b = w === void 0 ? {} : w, C = b.onMouseMove, P = b.onMouseDown, O = b.onClick;
        b.onPress;
        var N = b.index, U = b.item, F = U === void 0 ? process.env.NODE_ENV === "production" ? (
          /* istanbul ignore next */
          void 0
        ) : ww("getItemProps", "item") : U, S = gt(b, Mw);
        N === void 0 ? (i.items.push(F), N = i.items.indexOf(F)) : i.items[N] = F;
        var H = "onClick", I = O, x = (y = {
          // onMouseMove is used over onMouseEnter here. onMouseMove
          // is only triggered on actual mouse movement while onMouseEnter
          // can fire on DOM changes, interrupting keyboard navigation
          onMouseMove: Pe(C, function() {
            N !== i.getState().highlightedIndex && (i.setHighlightedIndex(N, {
              type: Ju
            }), i.avoidScrolling = !0, i.internalSetTimeout(function() {
              return i.avoidScrolling = !1;
            }, 250));
          }),
          onMouseDown: Pe(P, function(B) {
            B.preventDefault();
          })
        }, y[H] = Pe(I, function() {
          i.selectItemAtIndex(N, {
            type: o3
          });
        }), y), D = S.disabled ? {
          onMouseDown: x.onMouseDown
        } : x;
        return ce({
          id: i.getItemId(N),
          role: "option",
          "aria-selected": i.getState().highlightedIndex === N
        }, D, S);
      }, i.clearItems = function() {
        i.items = [];
      }, i.reset = function(w, y) {
        w === void 0 && (w = {}), w = R0(w), i.internalSetState(function(b) {
          var C = b.selectedItem;
          return ce({
            isOpen: i.props.defaultIsOpen,
            highlightedIndex: i.props.defaultHighlightedIndex,
            inputValue: i.props.itemToString(C)
          }, w);
        }, y);
      }, i.toggleMenu = function(w, y) {
        w === void 0 && (w = {}), w = R0(w), i.internalSetState(function(b) {
          var C = b.isOpen;
          return ce({
            isOpen: !C
          }, C && {
            highlightedIndex: i.props.defaultHighlightedIndex
          }, w);
        }, function() {
          var b = i.getState(), C = b.isOpen, P = b.highlightedIndex;
          C && i.getItemCount() > 0 && typeof P == "number" && i.setHighlightedIndex(P, w), D1(y)();
        });
      }, i.openMenu = function(w) {
        i.internalSetState({
          isOpen: !0
        }, w);
      }, i.closeMenu = function(w) {
        i.internalSetState({
          isOpen: !1
        }, w);
      }, i.updateStatus = Fr(function() {
        var w;
        if ((w = i.props) != null && (w = w.environment) != null && w.document) {
          var y = i.getState(), b = i.items[y.highlightedIndex], C = i.getItemCount(), P = i.props.getA11yStatusMessage(ce({
            itemToString: i.props.itemToString,
            previousResultCount: i.previousResultCount,
            resultCount: C,
            highlightedItem: b
          }, y));
          i.previousResultCount = C, p3(P, i.props.environment.document);
        }
      }, 200);
      var a = i.props, s = a.defaultHighlightedIndex, l = a.initialHighlightedIndex, c = l === void 0 ? s : l, u = a.defaultIsOpen, f = a.initialIsOpen, h = f === void 0 ? u : f, p = a.initialInputValue, v = p === void 0 ? "" : p, g = a.initialSelectedItem, m = g === void 0 ? null : g, _ = i.getState({
        highlightedIndex: c,
        isOpen: h,
        inputValue: v,
        selectedItem: m
      });
      return _.selectedItem != null && i.props.initialInputValue === void 0 && (_.inputValue = i.props.itemToString(_.selectedItem)), i.state = _, i;
    }
    ew(n, t);
    var r = n.prototype;
    return r.internalClearTimeouts = function() {
      this.timeoutIds.forEach(function(i) {
        clearTimeout(i);
      }), this.timeoutIds = [];
    }, r.getState = function(i) {
      return i === void 0 && (i = this.state), q2(i, this.props);
    }, r.getItemCount = function() {
      var i = this.items.length;
      return this.itemCount != null ? i = this.itemCount : this.props.itemCount !== void 0 && (i = this.props.itemCount), i;
    }, r.getItemNodeFromIndex = function(i) {
      return this.props.environment ? this.props.environment.document.getElementById(this.getItemId(i)) : null;
    }, r.scrollHighlightedItemIntoView = function() {
      {
        var i = this.getItemNodeFromIndex(this.getState().highlightedIndex);
        this.props.scrollIntoView(i, this._menuNode);
      }
    }, r.moveHighlightedIndex = function(i, a) {
      var s = this.getItemCount(), l = this.getState(), c = l.highlightedIndex;
      if (s > 0) {
        var u = Wt(c, i, {
          length: s
        }, this.isItemDisabled, !0);
        this.setHighlightedIndex(u, a);
      }
    }, r.getStateAndHelpers = function() {
      var i = this.getState(), a = i.highlightedIndex, s = i.inputValue, l = i.selectedItem, c = i.isOpen, u = this.props.itemToString, f = this.id, h = this.getRootProps, p = this.getToggleButtonProps, v = this.getLabelProps, g = this.getMenuProps, m = this.getInputProps, _ = this.getItemProps, w = this.openMenu, y = this.closeMenu, b = this.toggleMenu, C = this.selectItem, P = this.selectItemAtIndex, O = this.selectHighlightedItem, N = this.setHighlightedIndex, U = this.clearSelection, F = this.clearItems, S = this.reset, H = this.setItemCount, I = this.unsetItemCount, x = this.internalSetState;
      return {
        // prop getters
        getRootProps: h,
        getToggleButtonProps: p,
        getLabelProps: v,
        getMenuProps: g,
        getInputProps: m,
        getItemProps: _,
        // actions
        reset: S,
        openMenu: w,
        closeMenu: y,
        toggleMenu: b,
        selectItem: C,
        selectItemAtIndex: P,
        selectHighlightedItem: O,
        setHighlightedIndex: N,
        clearSelection: U,
        clearItems: F,
        setItemCount: H,
        unsetItemCount: I,
        setState: x,
        // props
        itemToString: u,
        // derived
        id: f,
        // state
        highlightedIndex: a,
        inputValue: s,
        isOpen: c,
        selectedItem: l
      };
    }, r.componentDidMount = function() {
      var i = this;
      if (process.env.NODE_ENV !== "production" && this.getMenuProps.called && !this.getMenuProps.suppressRefError && N1(this._menuNode, this.getMenuProps), !this.props.environment)
        this.cleanup = function() {
          i.internalClearTimeouts();
        };
      else {
        var a = function() {
          i.isMouseDown = !0;
        }, s = function(v) {
          i.isMouseDown = !1;
          var g = fr(v.target, [i._rootNode, i._menuNode], i.props.environment);
          !g && i.getState().isOpen && i.reset({
            type: Qu
          }, function() {
            return i.props.onOuterClick(i.getStateAndHelpers());
          });
        }, l = function() {
          i.isTouchMove = !1;
        }, c = function() {
          i.isTouchMove = !0;
        }, u = function(v) {
          var g = fr(v.target, [i._rootNode, i._menuNode], i.props.environment, !1);
          !i.isTouchMove && !g && i.getState().isOpen && i.reset({
            type: u3
          }, function() {
            return i.props.onOuterClick(i.getStateAndHelpers());
          });
        }, f = this.props.environment, h = {
          passive: !0
        };
        f.addEventListener("mousedown", a, h), f.addEventListener("mouseup", s, h), f.addEventListener("touchstart", l, h), f.addEventListener("touchmove", c, h), f.addEventListener("touchend", u, h), this.cleanup = function() {
          i.internalClearTimeouts(), i.updateStatus.cancel(), f.removeEventListener("mousedown", a, h), f.removeEventListener("mouseup", s, h), f.removeEventListener("touchstart", l, h), f.removeEventListener("touchmove", c, h), f.removeEventListener("touchend", u, h);
        };
      }
    }, r.shouldScroll = function(i, a) {
      var s = this.props.highlightedIndex === void 0 ? this.getState() : this.props, l = s.highlightedIndex, c = a.highlightedIndex === void 0 ? i : a, u = c.highlightedIndex, f = l && this.getState().isOpen && !i.isOpen, h = l !== u;
      return f || h;
    }, r.componentDidUpdate = function(i, a) {
      process.env.NODE_ENV !== "production" && (Vi(this.state, i, this.props), this.getMenuProps.called && !this.getMenuProps.suppressRefError && N1(this._menuNode, this.getMenuProps)), this.props.selectedItem !== void 0 && this.props.selectedItemChanged(i.selectedItem, this.props.selectedItem) && this.internalSetState({
        type: l3,
        inputValue: this.props.itemToString(this.props.selectedItem)
      }), !this.avoidScrolling && this.shouldScroll(a, i) && this.scrollHighlightedItemIntoView(), this.updateStatus();
    }, r.componentWillUnmount = function() {
      this.cleanup();
    }, r.render = function() {
      var i = A1(this.props.children, Ct);
      this.clearItems(), this.getRootProps.called = !1, this.getRootProps.refKey = void 0, this.getRootProps.suppressRefError = void 0, this.getMenuProps.called = !1, this.getMenuProps.refKey = void 0, this.getMenuProps.suppressRefError = void 0, this.getLabelProps.called = !1, this.getInputProps.called = !1;
      var a = A1(i(this.getStateAndHelpers()));
      if (!a)
        return null;
      if (this.getRootProps.called || this.props.suppressRefError)
        return process.env.NODE_ENV !== "production" && !this.getRootProps.suppressRefError && !this.props.suppressRefError && Iw(a, this.getRootProps), a;
      if (g3(a))
        return /* @__PURE__ */ Pc(a, this.getRootProps(v3(a)));
      if (process.env.NODE_ENV !== "production")
        throw new Error("downshift: If you return a non-DOM element, you must apply the getRootProps function");
    }, n;
  })(Xd);
  return e.defaultProps = {
    defaultHighlightedIndex: null,
    defaultIsOpen: !1,
    getA11yStatusMessage: Cw,
    itemToString: function(n) {
      return n == null ? "" : (process.env.NODE_ENV !== "production" && xw(n) && !n.hasOwnProperty("toString") && console.warn("downshift: An object was passed to the default implementation of `itemToString`. You should probably provide your own `itemToString` implementation. Please refer to the `itemToString` API documentation.", "The object that was passed:", n), String(n));
    },
    onStateChange: Ct,
    onInputValueChange: Ct,
    onUserAction: Ct,
    onChange: Ct,
    onSelect: Ct,
    onOuterClick: Ct,
    selectedItemChanged: function(n, r) {
      return n !== r;
    },
    environment: (
      /* istanbul ignore next (ssr) */
      typeof window > "u" ? void 0 : window
    ),
    stateReducer: function(n, r) {
      return r;
    },
    suppressRefError: !1,
    scrollIntoView: m3
  }, e.stateChangeTypes = hw, e;
})();
process.env.NODE_ENV !== "production" && (y3.propTypes = {
  children: Q.func,
  defaultHighlightedIndex: Q.number,
  defaultIsOpen: Q.bool,
  initialHighlightedIndex: Q.number,
  initialSelectedItem: Q.any,
  initialInputValue: Q.string,
  initialIsOpen: Q.bool,
  getA11yStatusMessage: Q.func,
  itemToString: Q.func,
  onChange: Q.func,
  onSelect: Q.func,
  onStateChange: Q.func,
  onInputValueChange: Q.func,
  onUserAction: Q.func,
  onOuterClick: Q.func,
  selectedItemChanged: Q.func,
  stateReducer: Q.func,
  itemCount: Q.number,
  id: Q.string,
  environment: Q.shape({
    addEventListener: Q.func.isRequired,
    removeEventListener: Q.func.isRequired,
    document: Q.shape({
      createElement: Q.func.isRequired,
      getElementById: Q.func.isRequired,
      activeElement: Q.any.isRequired,
      body: Q.any.isRequired
    }).isRequired,
    Node: Q.func.isRequired
  }),
  suppressRefError: Q.bool,
  scrollIntoView: Q.func,
  // things we keep in state for uncontrolled components
  // but can accept as props for controlled components
  /* eslint-disable react/no-unused-prop-types */
  selectedItem: Q.any,
  isOpen: Q.bool,
  inputValue: Q.string,
  highlightedIndex: Q.number,
  labelId: Q.string,
  inputId: Q.string,
  menuId: Q.string,
  getItemId: Q.func
  /* eslint-enable react/no-unused-prop-types */
});
function N1(e, t) {
  var n = t.refKey;
  e || console.error('downshift: The ref prop "' + n + '" from getMenuProps was not applied correctly on your menu element.');
}
function Iw(e, t) {
  var n = t.refKey, r = n !== "ref", o = !g3(e);
  o && !r && !P1.isForwardRef(e) ? console.error("downshift: You returned a non-DOM element. You must specify a refKey in getRootProps") : !o && r && console.error('downshift: You returned a DOM element. You should not specify a refKey in getRootProps. You specified "' + n + '"'), !P1.isForwardRef(e) && !v3(e)[n] && console.error('downshift: You must apply the ref prop "' + n + '" from getRootProps onto your root element.');
}
function Pw(e) {
  return "" + e.slice(0, 1).toUpperCase() + e.slice(1);
}
function kw(e, t, n, r) {
  for (var o = e.type, i = {}, a = Object.keys(n), s = 0, l = a; s < l.length; s++) {
    var c = l[s];
    Tw(c, e, t, n, r), r[c] !== n[c] && (i[c] = r[c]);
  }
  typeof t.onStateChange == "function" && Object.keys(i).length && t.onStateChange(ce({
    type: o
  }, i));
}
function Tw(e, t, n, r, o) {
  if (o[e] !== r[e]) {
    var i = "on" + Pw(e) + "Change", a = n[i];
    if (typeof a == "function") {
      var s = t.type;
      a(ce({
        type: s
      }, o));
    }
  }
}
function C3(e, t, n, r) {
  var o = pe.useRef({}), i = pe.useRef(void 0), a = pe.useCallback(function(v, g) {
    var m = v.state;
    m = q2(m, g.props);
    var _ = e(m, g), w = g.props.stateReducer(m, ce({}, g, {
      changes: _
    }));
    return {
      state: ce({}, m, w),
      lastAction: g
    };
  }, [e]), s = pe.useReducer(a, t, function(v) {
    return {
      state: n(v),
      lastAction: void 0
    };
  }), l = s[0], c = l.state, u = l.lastAction, f = s[1], h = Bi(t), p = pe.useCallback(function(v) {
    return f(ce({}, v, {
      props: h.current
    }));
  }, [h]);
  return pe.useEffect(function() {
    if (u && u !== i.current) {
      i.current = u;
      var v = q2(o.current, u.props), g = !r(v, c);
      g && kw(u, u.props, v, c);
    }
    o.current = c;
  }, [c, u, r]), [c, p];
}
function w3(e, t, n, r) {
  var o = C3(e, t, n, r), i = o[0], a = o[1];
  return [q2(i, t), a];
}
function $i(e, t, n, r) {
  if (e !== void 0 && t !== void 0)
    return [e, t];
  if (e !== void 0) {
    var o = n.indexOf(e);
    if (o < 0)
      throw new Error(r);
    return [e, n.indexOf(e)];
  }
  if (t !== void 0) {
    var i = n[t];
    if (i === void 0)
      throw new Error(r);
    return [i, t];
  }
  throw new Error(r);
}
function s0() {
  var e = pe.useRef(!0);
  return pe.useEffect(function() {
    return e.current = !1, function() {
      e.current = !0;
    };
  }, []), e.current;
}
var Hw = process.env.NODE_ENV === "production" ? (
  /* istanbul ignore next (production only) */
  {}
) : {
  environment: Q.shape({
    addEventListener: Q.func.isRequired,
    removeEventListener: Q.func.isRequired,
    document: Q.shape({
      createElement: Q.func.isRequired,
      getElementById: Q.func.isRequired,
      activeElement: Q.any.isRequired,
      body: Q.any.isRequired
    }).isRequired,
    Node: Q.func.isRequired
  }),
  itemToKey: Q.func,
  stateReducer: Q.func
};
function nn(e, t) {
  return e === void 0 ? t : e;
}
function Pn(e, t, n, r) {
  return e !== void 0 ? e : t !== void 0 ? t : n !== void 0 ? n : r;
}
var R1 = /* @__PURE__ */ Fr(function(e, t) {
  p3(e, t);
}, 200);
function Wi(e, t, n, r) {
  var o = r?.document, i = s0();
  pe.useEffect(function() {
    if (!(!e || i || !o)) {
      var a = e(t);
      R1(a, o);
    }
  }, n), pe.useEffect(function() {
    return function() {
      R1.cancel(), yw(o);
    };
  }, [o]);
}
var $2 = process.env.NODE_ENV === "production" ? (
  /* istanbul ignore next (production only) */
  {}
) : ce({}, Hw, {
  getA11yStatusMessage: Q.func,
  highlightedIndex: Q.number,
  defaultHighlightedIndex: Q.number,
  initialHighlightedIndex: Q.number,
  isOpen: Q.bool,
  defaultIsOpen: Q.bool,
  initialIsOpen: Q.bool,
  selectedItem: Q.any,
  initialSelectedItem: Q.any,
  defaultSelectedItem: Q.any,
  id: Q.string,
  labelId: Q.string,
  menuId: Q.string,
  getItemId: Q.func,
  toggleButtonId: Q.string,
  onSelectedItemChange: Q.func,
  onHighlightedIndexChange: Q.func,
  onStateChange: Q.func,
  onIsOpenChange: Q.func,
  scrollIntoView: Q.func
}), W2 = {
  itemToString: function(t) {
    return t ? String(t) : "";
  },
  itemToKey: function(t) {
    return t;
  },
  isItemDisabled: function(t) {
    return !1;
  },
  stateReducer: function(t, n) {
    return n.changes;
  },
  scrollIntoView: m3,
  // Pure annotation lets bundlers drop this object when nothing uses it.
  environment: /* @__PURE__ */ Dw()
};
function Dw() {
  return typeof window > "u" ? void 0 : window;
}
var xt = {
  highlightedIndex: -1,
  isOpen: !1,
  selectedItem: null,
  inputValue: ""
}, b3 = /* @__PURE__ */ mw(), x3 = typeof b3 == "function" ? Aw : Nw;
function Aw(e) {
  var t = e.id, n = e.labelId, r = e.menuId, o = e.getItemId, i = e.toggleButtonId, a = e.inputId, s = "downshift-" + b3();
  t || (t = s);
  var l = pe.useMemo(function() {
    return {
      labelId: n ?? t + "-label",
      menuId: r ?? t + "-menu",
      getItemId: o ?? function(c) {
        return t + "-item-" + c;
      },
      toggleButtonId: i ?? t + "-toggle-button",
      inputId: a ?? t + "-input"
    };
  }, [o, t, a, n, r, i]);
  return l;
}
function Nw(e) {
  var t = e.id, n = e.labelId, r = e.menuId, o = e.getItemId, i = e.toggleButtonId, a = e.inputId, s = pe.useState(function() {
    return t ?? "downshift-" + d3();
  }), l = s[0], c = pe.useMemo(function() {
    return {
      labelId: n ?? l + "-label",
      menuId: r ?? l + "-menu",
      getItemId: o ?? function(u) {
        return l + "-item-" + u;
      },
      toggleButtonId: i ?? l + "-toggle-button",
      inputId: a ?? l + "-input"
    };
  }, [o, a, n, r, i, l]);
  return c;
}
function hr(e, t, n) {
  var r = nn(n, xt.highlightedIndex);
  return e[r] && t(e[r], r) ? -1 : r;
}
function pr(e, t, n, r, o, i) {
  var a = e.length && o >= 0;
  return ce({
    isOpen: !1,
    highlightedIndex: -1
  }, a && ce({
    selectedItem: e[o],
    isOpen: nn(n, xt.isOpen),
    highlightedIndex: nn(r, xt.highlightedIndex)
  }, i && {
    inputValue: t(e[o])
  }));
}
function Vn(e, t, n, r, o, i, a, s) {
  return e.length === 0 ? -1 : t !== void 0 && a === t && (t === -1 || e[t] !== void 0 && !r(e[t], t)) ? t : n !== void 0 && (n === -1 || e[n] !== void 0 && !r(e[n], n)) ? n : i ? e.findIndex(function(l) {
    return o(i) === o(l);
  }) : s < 0 && e[e.length - 1] && !r(e[e.length - 1], e.length - 1) ? e.length - 1 : s > 0 && e[0] && !r(e[0], 0) ? 0 : -1;
}
function _3(e) {
  var t = Pn(e.selectedItem, e.initialSelectedItem, e.defaultSelectedItem, xt.selectedItem), n = Pn(e.isOpen, e.initialIsOpen, e.defaultIsOpen, xt.isOpen), r = Rw(e), o = Pn(e.inputValue, e.initialInputValue, e.defaultInputValue, xt.inputValue);
  return {
    highlightedIndex: r < 0 && t && n ? e.items.findIndex(function(i) {
      return e.itemToKey(i) === e.itemToKey(t);
    }) : r,
    isOpen: n,
    selectedItem: t,
    inputValue: o
  };
}
function Rw(e) {
  var t = Pn(e.highlightedIndex, e.initialHighlightedIndex, e.defaultHighlightedIndex, xt.highlightedIndex);
  return t > -1 && e.items[t] && e.isItemDisabled(e.items[t], t) ? -1 : t;
}
var Vr = Ct;
process.env.NODE_ENV !== "production" && (Vr = function(t) {
  var n = t.props, r = t.state, o = pe.useRef(n), i = s0();
  pe.useEffect(function() {
    i || (Vi(r, o.current, n), o.current = n);
  }, [r, n, i]);
});
function L3(e, t, n) {
  var r = pe.useRef({
    isMouseDown: !1,
    isTouchMove: !1,
    isTouchEnd: !1
  }), o = pe.useCallback(function() {
    return n.map(function(i) {
      return i.current;
    });
  }, [n]);
  return pe.useEffect(function() {
    if (!e)
      return Ct;
    function i() {
      r.current.isTouchEnd = !1, r.current.isMouseDown = !0;
    }
    function a(f) {
      r.current.isMouseDown = !1, fr(f.target, o(), e) || t();
    }
    function s() {
      r.current.isTouchEnd = !1, r.current.isTouchMove = !1;
    }
    function l() {
      r.current.isTouchMove = !0;
    }
    function c(f) {
      r.current.isTouchEnd = !0, !r.current.isTouchMove && !fr(f.target, o(), e, !1) && t();
    }
    var u = {
      passive: !0
    };
    return e.addEventListener("mousedown", i, u), e.addEventListener("mouseup", a, u), e.addEventListener("touchstart", s, u), e.addEventListener("touchmove", l, u), e.addEventListener("touchend", c, u), function() {
      e.removeEventListener("mousedown", i), e.removeEventListener("mouseup", a), e.removeEventListener("touchstart", s), e.removeEventListener("touchmove", l), e.removeEventListener("touchend", c);
    };
  }, [e, o, t]), r;
}
var $r = function() {
  return Ct;
};
process.env.NODE_ENV !== "production" && ($r = function() {
  for (var t = arguments.length, n = new Array(t), r = 0; r < t; r++)
    n[r] = arguments[r];
  var o = pe.useRef(n.reduce(function(a, s) {
    return a[s] = {}, a;
  }, {}));
  pe.useEffect(function() {
    Object.keys(o.current).forEach(function(a) {
      var s = o.current[a];
      if (!Object.keys(s).length) {
        console.error("downshift: You forgot to call the " + a + " getter function on your component / element.");
        return;
      }
      var l = s.suppressRefError, c = s.refKey, u = s.elementRef;
      l || u != null && u.current || console.error('downshift: The ref prop "' + c + '" from ' + a + " was not applied correctly on your element.");
    });
  }, []);
  var i = pe.useCallback(function(a, s, l, c) {
    o.current[a] = {
      suppressRefError: s,
      refKey: l,
      elementRef: c
    };
  }, []);
  return i;
});
function S3(e, t, n, r, o, i) {
  var a = pe.useRef(!0);
  return f3(function() {
    if (!(t < 0 || !n || !Object.keys(o.current).length))
      if (a.current) {
        var s = o.current[i(t)];
        s && r.current && e(s, r.current);
      } else
        a.current = !0;
  }, [t]), pe.useCallback(function() {
    a.current = !1;
  }, []);
}
function E3(e, t) {
  return e.isOpen === t.isOpen && e.inputValue === t.inputValue && e.highlightedIndex === t.highlightedIndex && e.selectedItem === t.selectedItem;
}
function M3(e, t, n, r) {
  var o = n.type, i;
  switch (o) {
    case r.ItemMouseMove:
      i = {
        highlightedIndex: n.disabled ? -1 : n.index
      };
      break;
    case r.MenuMouseLeave:
      i = {
        highlightedIndex: -1
      };
      break;
    case r.ToggleButtonClick:
    case r.FunctionToggleMenu:
      i = {
        isOpen: !e.isOpen,
        highlightedIndex: e.isOpen ? -1 : Vn(t.items, t.initialHighlightedIndex, t.defaultHighlightedIndex, t.isItemDisabled, t.itemToKey, e.selectedItem, e.highlightedIndex, 0)
      };
      break;
    case r.FunctionOpenMenu:
      i = {
        isOpen: !0,
        highlightedIndex: Vn(t.items, t.initialHighlightedIndex, t.defaultHighlightedIndex, t.isItemDisabled, t.itemToKey, e.selectedItem, e.highlightedIndex, 0)
      };
      break;
    case r.FunctionCloseMenu:
      i = {
        isOpen: !1
      };
      break;
    case r.FunctionSetHighlightedIndex:
      {
        var a = n.highlightedIndex;
        i = {
          highlightedIndex: t.isItemDisabled(t.items[a], a) ? -1 : a
        };
      }
      break;
    case r.FunctionSetInputValue:
      i = {
        inputValue: n.inputValue
      };
      break;
    case r.FunctionReset:
      i = {
        highlightedIndex: hr(t.items, t.isItemDisabled, t.defaultHighlightedIndex),
        isOpen: nn(t.defaultIsOpen, xt.isOpen),
        selectedItem: nn(t.defaultSelectedItem, xt.selectedItem),
        inputValue: nn(t.defaultInputValue, xt.inputValue)
      };
      break;
    default:
      throw new Error("Reducer called without proper action type.");
  }
  return ce({}, e, i);
}
var Ow = process.env.NODE_ENV === "production" ? (
  /* istanbul ignore next (production only) */
  {}
) : ce({}, $2, {
  items: Q.array.isRequired,
  isItemDisabled: Q.func
});
function Bw(e) {
  for (var t = e.keysSoFar, n = e.highlightedIndex, r = e.items, o = e.itemToString, i = e.isItemDisabled, a = t.toLowerCase(), s = 0; s < r.length; s++) {
    var l = (s + n + (t.length < 2 ? 1 : 0)) % r.length, c = r[l];
    if (c !== void 0 && o(c).toLowerCase().startsWith(a) && !i(c, l))
      return l;
  }
  return n;
}
var X0 = process.env.NODE_ENV !== "production" ? "__togglebutton_click__" : 0, Zi = process.env.NODE_ENV !== "production" ? "__togglebutton_keydown_arrow_down__" : 1, zi = process.env.NODE_ENV !== "production" ? "__togglebutton_keydown_arrow_up__" : 2, mr = process.env.NODE_ENV !== "production" ? "__togglebutton_keydown_character__" : 3, Ui = process.env.NODE_ENV !== "production" ? "__togglebutton_keydown_escape__" : 4, Gi = process.env.NODE_ENV !== "production" ? "__togglebutton_keydown_home__" : 5, ji = process.env.NODE_ENV !== "production" ? "__togglebutton_keydown_end__" : 6, Ki = process.env.NODE_ENV !== "production" ? "__togglebutton_keydown_enter__" : 7, qi = process.env.NODE_ENV !== "production" ? "__togglebutton_keydown_space_button__" : 8, Yi = process.env.NODE_ENV !== "production" ? "__togglebutton_keydown_page_up__" : 9, Xi = process.env.NODE_ENV !== "production" ? "__togglebutton_keydown_page_down__" : 10, gr = process.env.NODE_ENV !== "production" ? "__togglebutton_blur__" : 11, I3 = process.env.NODE_ENV !== "production" ? "__menu_mouse_leave__" : 12, P3 = process.env.NODE_ENV !== "production" ? "__item_mouse_move__" : 13, Qi = process.env.NODE_ENV !== "production" ? "__item_click__" : 14, k3 = process.env.NODE_ENV !== "production" ? "__function_toggle_menu__" : 15, T3 = process.env.NODE_ENV !== "production" ? "__function_open_menu__" : 16, H3 = process.env.NODE_ENV !== "production" ? "__function_close_menu__" : 17, D3 = process.env.NODE_ENV !== "production" ? "__function_set_highlighted_index__" : 18, Ji = process.env.NODE_ENV !== "production" ? "__function_select_item__" : 19, Uo = process.env.NODE_ENV !== "production" ? "__function_set_input_value__" : 20, A3 = process.env.NODE_ENV !== "production" ? "__function_reset__" : 21, N3 = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  FunctionCloseMenu: H3,
  FunctionOpenMenu: T3,
  FunctionReset: A3,
  FunctionSelectItem: Ji,
  FunctionSetHighlightedIndex: D3,
  FunctionSetInputValue: Uo,
  FunctionToggleMenu: k3,
  ItemClick: Qi,
  ItemMouseMove: P3,
  MenuMouseLeave: I3,
  ToggleButtonBlur: gr,
  ToggleButtonClick: X0,
  ToggleButtonKeyDownArrowDown: Zi,
  ToggleButtonKeyDownArrowUp: zi,
  ToggleButtonKeyDownCharacter: mr,
  ToggleButtonKeyDownEnd: ji,
  ToggleButtonKeyDownEnter: Ki,
  ToggleButtonKeyDownEscape: Ui,
  ToggleButtonKeyDownHome: Gi,
  ToggleButtonKeyDownPageDown: Xi,
  ToggleButtonKeyDownPageUp: Yi,
  ToggleButtonKeyDownSpaceButton: qi
});
function Fw(e, t) {
  var n = t.type, r = t.props, o;
  switch (n) {
    case Qi:
      o = {
        isOpen: nn(r.defaultIsOpen, xt.isOpen),
        highlightedIndex: hr(r.items, r.isItemDisabled, r.defaultHighlightedIndex),
        selectedItem: r.items[t.index]
      };
      break;
    case mr:
      {
        var i = t.key, a = "" + e.inputValue + i, s = !e.isOpen && e.selectedItem ? r.items.findIndex(function(p) {
          return r.itemToKey(p) === r.itemToKey(e.selectedItem);
        }) : e.highlightedIndex, l = Bw({
          keysSoFar: a,
          highlightedIndex: s,
          items: r.items,
          itemToString: r.itemToString,
          isItemDisabled: r.isItemDisabled
        });
        o = {
          inputValue: a,
          highlightedIndex: l,
          isOpen: !0
        };
      }
      break;
    case Zi:
      {
        var c = t.altKey, u = e.isOpen ? Wt(e.highlightedIndex, 1, r.items, r.isItemDisabled) : c && e.selectedItem == null ? -1 : Vn(r.items, r.initialHighlightedIndex, r.defaultHighlightedIndex, r.isItemDisabled, r.itemToKey, e.selectedItem, e.highlightedIndex, 1);
        o = {
          highlightedIndex: u,
          isOpen: !0
        };
      }
      break;
    case zi:
      {
        var f = t.altKey;
        if (e.isOpen && f)
          o = pr(r.items, r.itemToString, r.defaultIsOpen, r.defaultHighlightedIndex, e.highlightedIndex, !1);
        else {
          var h = e.isOpen ? Wt(e.highlightedIndex, -1, r.items, r.isItemDisabled) : Vn(r.items, r.initialHighlightedIndex, r.defaultHighlightedIndex, r.isItemDisabled, r.itemToKey, e.selectedItem, e.highlightedIndex, -1);
          o = {
            highlightedIndex: h,
            isOpen: !0
          };
        }
      }
      break;
    // only triggered when menu is open.
    case Ki:
    case qi:
      o = pr(r.items, r.itemToString, r.defaultIsOpen, r.defaultHighlightedIndex, e.highlightedIndex, !1);
      break;
    case Gi:
      o = {
        highlightedIndex: Dn(0, !1, r.items, r.isItemDisabled),
        isOpen: !0
      };
      break;
    case ji:
      o = {
        highlightedIndex: Dn(r.items.length - 1, !0, r.items, r.isItemDisabled),
        isOpen: !0
      };
      break;
    case Yi:
      o = {
        highlightedIndex: Wt(e.highlightedIndex, -10, r.items, r.isItemDisabled)
      };
      break;
    case Xi:
      o = {
        highlightedIndex: Wt(e.highlightedIndex, 10, r.items, r.isItemDisabled)
      };
      break;
    case Ui:
      o = {
        isOpen: !1,
        highlightedIndex: -1
      };
      break;
    case gr:
      o = ce({
        isOpen: !1,
        highlightedIndex: -1
      }, e.highlightedIndex >= 0 && r.items.length && {
        selectedItem: r.items[e.highlightedIndex]
      });
      break;
    case Ji:
      o = {
        selectedItem: t.selectedItem
      };
      break;
    default:
      return M3(e, r, t, N3);
  }
  return ce({}, e, o);
}
var Vw = ["onClick"], $w = ["onMouseLeave", "refKey", "ref", "aria-label"], Ww = ["onBlur", "onClick", "onPress", "onKeyDown", "refKey", "ref"], Zw = ["item", "index", "onMouseMove", "onClick", "onMouseDown", "onPress", "refKey", "disabled", "ref"];
function R3(e) {
  e === void 0 && (e = {}), Fi(e, R3, Ow);
  var t = ce({}, W2, e), n = t.items, r = t.isItemDisabled, o = t.scrollIntoView, i = t.environment, a = t.getA11yStatusMessage, s = w3(Fw, t, _3, E3), l = s[0], c = s[1], u = l.isOpen, f = l.highlightedIndex, h = l.selectedItem, p = l.inputValue, v = ne(null), g = ne(null), m = ne({}), _ = ne(null), w = x3(t), y = Bi(l);
  Wi(a, l, [u, f, h, p], i);
  var b = S3(o, f, u, g, m, w.getItemId);
  ie(function() {
    return _.current = Fr(function(L) {
      L({
        type: Uo,
        inputValue: ""
      });
    }, 500), function() {
      var L;
      (L = _.current) == null || L.cancel();
    };
  }, []), ie(function() {
    p && (_.current == null || _.current(c));
  }, [c, p]), Vr({
    props: t,
    state: l
  }), ie(function() {
    var L = Pn(t.isOpen, t.initialIsOpen, t.defaultIsOpen, xt.isOpen);
    L && v.current && v.current.focus();
  }, []);
  var C = le(function() {
    y.current.isOpen && c({
      type: gr,
      source: "outside"
    });
  }, [c, y]), P = zt(function() {
    return [g, v];
  }, []), O = L3(i, C, P), N = $r("getMenuProps", "getToggleButtonProps");
  ie(function() {
    u || (m.current = {});
  }, [u]);
  var U = zt(function() {
    return {
      ArrowDown: function(A) {
        A.preventDefault(), c({
          type: Zi,
          altKey: A.altKey
        });
      },
      ArrowUp: function(A) {
        A.preventDefault(), c({
          type: zi,
          altKey: A.altKey
        });
      },
      Home: function(A) {
        A.preventDefault(), c({
          type: Gi
        });
      },
      End: function(A) {
        A.preventDefault(), c({
          type: ji
        });
      },
      Escape: function() {
        y.current.isOpen && c({
          type: Ui
        });
      },
      Enter: function(A) {
        A.preventDefault(), c({
          type: y.current.isOpen ? Ki : X0
        });
      },
      PageUp: function(A) {
        y.current.isOpen && (A.preventDefault(), c({
          type: Yi
        }));
      },
      PageDown: function(A) {
        y.current.isOpen && (A.preventDefault(), c({
          type: Xi
        }));
      },
      " ": function(A) {
        A.preventDefault();
        var $ = y.current;
        if (!$.isOpen) {
          c({
            type: X0
          });
          return;
        }
        $.inputValue ? c({
          type: mr,
          key: " "
        }) : c({
          type: qi
        });
      }
    };
  }, [c, y]), F = le(function(L) {
    var A = L ?? {}, $ = A.onClick, W = gt(A, Vw), K = function() {
      var q;
      (q = v.current) == null || q.focus();
    };
    return ce({
      id: w.labelId,
      htmlFor: w.toggleButtonId,
      onClick: Pe($, K)
    }, W);
  }, [w]), S = le(function(L, A) {
    var $, W = L ?? {}, K = W.onMouseLeave, G = W.refKey, q = G === void 0 ? "ref" : G, re = W.ref, oe = W["aria-label"], X = gt(W, $w), te = A ?? {}, z = te.suppressRefError, ee = z === void 0 ? !1 : z, J = function() {
      c({
        type: I3
      });
    };
    return N("getMenuProps", ee, q, g), ce(($ = {}, $[q] = $t(re, function(Ce) {
      g.current = Ce;
    }), $.id = w.menuId, $.role = "listbox", $["aria-label"] = oe, $["aria-labelledby"] = oe ? void 0 : "" + w.labelId, $.onMouseLeave = Pe(K, J), $), X);
  }, [c, N, w]), H = le(function(L, A) {
    var $, W = L ?? {}, K = W.onBlur, G = W.onClick;
    W.onPress;
    var q = W.onKeyDown, re = W.refKey, oe = re === void 0 ? "ref" : re, X = W.ref, te = gt(W, Ww), z = A ?? {}, ee = z.suppressRefError, J = ee === void 0 ? !1 : ee, Ce = function() {
      c({
        type: X0
      });
    }, fe = function() {
      y.current.isOpen && !O.current.isMouseDown && c({
        type: gr
      });
    }, ge = function(We) {
      var Ke = v2(We);
      Ke && Ke in U ? U[Ke](We) : /^\S{1}$/.test(Ke) && c({
        type: mr,
        key: Ke
      });
    }, Ge = ce(($ = {}, $[oe] = $t(X, function(je) {
      v.current = je;
    }), $["aria-activedescendant"] = u && f > -1 ? w.getItemId(f) : "", $["aria-controls"] = w.menuId, $["aria-expanded"] = u, $["aria-haspopup"] = "listbox", $["aria-labelledby"] = te["aria-label"] ? void 0 : "" + w.labelId, $.id = w.toggleButtonId, $.role = "combobox", $.tabIndex = 0, $.onBlur = Pe(K, fe), $), te);
    return te.disabled || Object.assign(Ge, {
      onClick: Pe(G, Ce),
      onKeyDown: Pe(q, ge)
    }), N("getToggleButtonProps", J, oe, v), Ge;
  }, [c, w, u, f, O, N, U, y]), I = le(function(L) {
    var A, $ = L ?? {}, W = $.item, K = $.index, G = $.onMouseMove, q = $.onClick, re = $.onMouseDown;
    $.onPress;
    var oe = $.refKey, X = oe === void 0 ? "ref" : oe, te = $.disabled, z = $.ref, ee = gt($, Zw);
    te !== void 0 && console.warn('Passing "disabled" as an argument to getItemProps is not supported anymore. Please use the isItemDisabled prop from useSelect.');
    var J = $i(W, K, n, "Pass either item or index to getItemProps!"), Ce = J[0], fe = J[1], ge = r(Ce, fe), Ge = function() {
      O.current.isTouchEnd || fe === y.current.highlightedIndex || (b(), c({
        type: P3,
        index: fe,
        disabled: ge
      }));
    }, je = function() {
      c({
        type: Qi,
        index: fe
      });
    }, We = function(un) {
      return un.preventDefault();
    }, Ke = ce((A = {}, A[X] = $t(z, function(_t) {
      _t && (m.current[w.getItemId(fe)] = _t);
    }), A["aria-disabled"] = ge, A["aria-selected"] = Ce === h, A.id = w.getItemId(fe), A.role = "option", A.onMouseMove = Pe(G, Ge), A.onMouseDown = Pe(re, We), A), ee);
    return ge || Object.assign(Ke, {
      onClick: Pe(q, je)
    }), Ke;
  }, [n, r, h, w, O, b, c, y]), x = le(function() {
    c({
      type: k3
    });
  }, [c]), D = le(function() {
    c({
      type: H3
    });
  }, [c]), B = le(function() {
    c({
      type: T3
    });
  }, [c]), E = le(function(L) {
    c({
      type: D3,
      highlightedIndex: L
    });
  }, [c]), k = le(function(L) {
    c({
      type: Ji,
      selectedItem: L
    });
  }, [c]), Z = le(function() {
    c({
      type: A3
    });
  }, [c]), M = le(function(L) {
    c({
      type: Uo,
      inputValue: L
    });
  }, [c]);
  return {
    // prop getters.
    getToggleButtonProps: H,
    getLabelProps: F,
    getMenuProps: S,
    getItemProps: I,
    // actions.
    toggleMenu: x,
    openMenu: B,
    closeMenu: D,
    setHighlightedIndex: E,
    selectItem: k,
    reset: Z,
    setInputValue: M,
    // state.
    highlightedIndex: f,
    isOpen: u,
    selectedItem: h,
    inputValue: p
  };
}
var Bn = /* @__PURE__ */ Object.assign(R3, {
  stateChangeTypes: N3
});
function zw(e) {
  var t = _3(e), n = t.selectedItem, r = t.inputValue;
  return r === "" && n && e.defaultInputValue === void 0 && e.initialInputValue === void 0 && e.inputValue === void 0 && (r = e.itemToString(n)), ce({}, t, {
    inputValue: r
  });
}
var ea = process.env.NODE_ENV !== "production" ? "__input_keydown_arrow_down__" : 0, ta = process.env.NODE_ENV !== "production" ? "__input_keydown_arrow_up__" : 1, na = process.env.NODE_ENV !== "production" ? "__input_keydown_escape__" : 2, ra = process.env.NODE_ENV !== "production" ? "__input_keydown_home__" : 3, oa = process.env.NODE_ENV !== "production" ? "__input_keydown_end__" : 4, ia = process.env.NODE_ENV !== "production" ? "__input_keydown_page_up__" : 5, aa = process.env.NODE_ENV !== "production" ? "__input_keydown_page_down__" : 6, sa = process.env.NODE_ENV !== "production" ? "__input_keydown_enter__" : 7, ca = process.env.NODE_ENV !== "production" ? "__input_change__" : 8, vr = process.env.NODE_ENV !== "production" ? "__input_blur__" : 9, la = process.env.NODE_ENV !== "production" ? "__input_click__" : 10, O3 = process.env.NODE_ENV !== "production" ? "__menu_mouse_leave__" : 11, B3 = process.env.NODE_ENV !== "production" ? "__item_mouse_move__" : 12, ua = process.env.NODE_ENV !== "production" ? "__item_click__" : 13, F3 = process.env.NODE_ENV !== "production" ? "__togglebutton_click__" : 14, V3 = process.env.NODE_ENV !== "production" ? "__function_toggle_menu__" : 15, $3 = process.env.NODE_ENV !== "production" ? "__function_open_menu__" : 16, W3 = process.env.NODE_ENV !== "production" ? "__function_close_menu__" : 17, Z3 = process.env.NODE_ENV !== "production" ? "__function_set_highlighted_index__" : 18, da = process.env.NODE_ENV !== "production" ? "__function_select_item__" : 19, z3 = process.env.NODE_ENV !== "production" ? "__function_set_input_value__" : 20, U3 = process.env.NODE_ENV !== "production" ? "__function_reset__" : 21, fa = process.env.NODE_ENV !== "production" ? "__controlled_prop_updated_selected_item__" : 22, G3 = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  ControlledPropUpdatedSelectedItem: fa,
  FunctionCloseMenu: W3,
  FunctionOpenMenu: $3,
  FunctionReset: U3,
  FunctionSelectItem: da,
  FunctionSetHighlightedIndex: Z3,
  FunctionSetInputValue: z3,
  FunctionToggleMenu: V3,
  InputBlur: vr,
  InputChange: ca,
  InputClick: la,
  InputKeyDownArrowDown: ea,
  InputKeyDownArrowUp: ta,
  InputKeyDownEnd: oa,
  InputKeyDownEnter: sa,
  InputKeyDownEscape: na,
  InputKeyDownHome: ra,
  InputKeyDownPageDown: aa,
  InputKeyDownPageUp: ia,
  ItemClick: ua,
  ItemMouseMove: B3,
  MenuMouseLeave: O3,
  ToggleButtonClick: F3
});
function Uw(e, t, n, r) {
  var o = ne(null), i = C3(e, t, n, r), a = i[0], s = i[1], l = s0();
  return ie(function() {
    if (t.selectedItem !== void 0) {
      if (!l) {
        var c = t.itemToKey(t.selectedItem) !== t.itemToKey(o.current);
        c && s({
          type: fa,
          inputValue: t.itemToString(t.selectedItem)
        });
      }
      o.current = a.selectedItem === o.current ? t.selectedItem : a.selectedItem;
    }
  }, [a.selectedItem, t.selectedItem]), [q2(a, t), s];
}
var Gw = process.env.NODE_ENV === "production" ? (
  /* istanbul ignore next (production only) */
  {}
) : ce({}, $2, {
  items: Q.array.isRequired,
  isItemDisabled: Q.func,
  inputValue: Q.string,
  defaultInputValue: Q.string,
  initialInputValue: Q.string,
  inputId: Q.string,
  onInputValueChange: Q.func
});
function jw(e, t) {
  var n = t.type, r = t.props, o;
  switch (n) {
    case ua:
      o = {
        isOpen: nn(r.defaultIsOpen, xt.isOpen),
        highlightedIndex: hr(r.items, r.isItemDisabled, r.defaultHighlightedIndex),
        selectedItem: r.items[t.index],
        inputValue: r.itemToString(r.items[t.index])
      };
      break;
    case ea:
      e.isOpen ? o = {
        highlightedIndex: Wt(e.highlightedIndex, 1, r.items, r.isItemDisabled, !0)
      } : o = {
        highlightedIndex: t.altKey && e.selectedItem == null ? -1 : Vn(r.items, r.initialHighlightedIndex, r.defaultHighlightedIndex, r.isItemDisabled, r.itemToKey, e.selectedItem, e.highlightedIndex, 1),
        isOpen: r.items.length >= 0
      };
      break;
    case ta:
      e.isOpen ? t.altKey ? o = pr(r.items, r.itemToString, r.defaultIsOpen, r.defaultHighlightedIndex, e.highlightedIndex, !0) : o = {
        highlightedIndex: Wt(e.highlightedIndex, -1, r.items, r.isItemDisabled, !0)
      } : o = {
        highlightedIndex: Vn(r.items, r.initialHighlightedIndex, r.defaultHighlightedIndex, r.isItemDisabled, r.itemToKey, e.selectedItem, e.highlightedIndex, -1),
        isOpen: r.items.length >= 0
      };
      break;
    case sa:
      o = pr(r.items, r.itemToString, r.defaultIsOpen, r.defaultHighlightedIndex, e.highlightedIndex, !0);
      break;
    case na:
      o = ce({
        isOpen: !1,
        highlightedIndex: -1
      }, !e.isOpen && {
        selectedItem: null,
        inputValue: ""
      });
      break;
    case ia:
      o = {
        highlightedIndex: Wt(e.highlightedIndex, -10, r.items, r.isItemDisabled, !0)
      };
      break;
    case aa:
      o = {
        highlightedIndex: Wt(e.highlightedIndex, 10, r.items, r.isItemDisabled, !0)
      };
      break;
    case ra:
      o = {
        highlightedIndex: Dn(0, !1, r.items, r.isItemDisabled)
      };
      break;
    case oa:
      o = {
        highlightedIndex: Dn(r.items.length - 1, !0, r.items, r.isItemDisabled)
      };
      break;
    case vr:
      o = ce({
        isOpen: !1,
        highlightedIndex: -1
      }, e.highlightedIndex >= 0 && r.items.length && t.selectItem && {
        selectedItem: r.items[e.highlightedIndex],
        inputValue: r.itemToString(r.items[e.highlightedIndex])
      });
      break;
    case ca:
      o = {
        isOpen: !0,
        highlightedIndex: hr(r.items, r.isItemDisabled, r.defaultHighlightedIndex),
        inputValue: t.inputValue
      };
      break;
    case la:
      o = {
        isOpen: !e.isOpen,
        highlightedIndex: e.isOpen ? -1 : Vn(r.items, r.initialHighlightedIndex, r.defaultHighlightedIndex, r.isItemDisabled, r.itemToKey, e.selectedItem, e.highlightedIndex, 0)
      };
      break;
    case da:
      o = {
        selectedItem: t.selectedItem,
        inputValue: r.itemToString(t.selectedItem)
      };
      break;
    case fa:
      o = {
        inputValue: t.inputValue
      };
      break;
    default:
      return M3(e, r, t, G3);
  }
  return ce({}, e, o);
}
var Kw = ["onMouseLeave", "refKey", "ref", "aria-label"], qw = ["item", "index", "refKey", "ref", "onMouseMove", "onMouseDown", "onClick", "onPress", "disabled"], Yw = ["onClick", "onPress", "refKey", "ref"], Xw = ["aria-label", "onKeyDown", "onChange", "onInput", "onBlur", "onChangeText", "onClick", "refKey", "ref"];
function j3(e) {
  e === void 0 && (e = {}), Fi(e, j3, Gw);
  var t = ce({}, W2, e), n = t.items, r = t.isItemDisabled, o = t.scrollIntoView, i = t.environment, a = t.getA11yStatusMessage, s = Uw(jw, t, zw, E3), l = s[0], c = s[1], u = l.isOpen, f = l.highlightedIndex, h = l.selectedItem, p = l.inputValue, v = ne(null), g = ne({}), m = ne(null), _ = ne(null), w = s0(), y = x3(t), b = ne(), C = Bi(l);
  Wi(a, l, [u, f, h, p], i);
  var P = S3(o, f, u, v, g, y.getItemId);
  Vr({
    state: l,
    props: t
  }), ie(function() {
    var W = Pn(t.isOpen, t.initialIsOpen, t.defaultIsOpen, xt.isOpen);
    W && m.current && m.current.focus();
  }, []), ie(function() {
    w || (b.current = n.length);
  });
  var O = le(function() {
    C.current.isOpen && c({
      type: vr,
      source: "outside"
    });
  }, [c, C]), N = zt(function() {
    return [v, _, m];
  }, []), U = L3(i, O, N), F = $r("getInputProps", "getMenuProps");
  ie(function() {
    u || (g.current = {});
  }, [u]), ie(function() {
    var W;
    !u || !(i != null && i.document) || !((W = m.current) != null && W.focus) || i.document.activeElement !== m.current && m.current.focus();
  }, [u, i]);
  var S = zt(function() {
    return {
      ArrowDown: function(K) {
        K.preventDefault(), c({
          type: ea,
          altKey: K.altKey
        });
      },
      ArrowUp: function(K) {
        K.preventDefault(), c({
          type: ta,
          altKey: K.altKey
        });
      },
      Home: function(K) {
        C.current.isOpen && (K.preventDefault(), c({
          type: ra
        }));
      },
      End: function(K) {
        C.current.isOpen && (K.preventDefault(), c({
          type: oa
        }));
      },
      Escape: function(K) {
        var G = C.current;
        (G.isOpen || G.inputValue || G.selectedItem || G.highlightedIndex > -1) && (K.preventDefault(), c({
          type: na
        }));
      },
      Enter: function(K) {
        var G = C.current;
        !G.isOpen || K.which === 229 || (K.preventDefault(), c({
          type: sa
        }));
      },
      PageUp: function(K) {
        C.current.isOpen && (K.preventDefault(), c({
          type: ia
        }));
      },
      PageDown: function(K) {
        C.current.isOpen && (K.preventDefault(), c({
          type: aa
        }));
      }
    };
  }, [c, C]), H = le(function(W) {
    return ce({
      id: y.labelId,
      htmlFor: y.inputId
    }, W);
  }, [y]), I = le(function(W, K) {
    var G, q = W ?? {}, re = q.onMouseLeave, oe = q.refKey, X = oe === void 0 ? "ref" : oe, te = q.ref, z = q["aria-label"], ee = gt(q, Kw), J = K ?? {}, Ce = J.suppressRefError, fe = Ce === void 0 ? !1 : Ce;
    return F("getMenuProps", fe, X, v), ce((G = {}, G[X] = $t(te, function(ge) {
      v.current = ge;
    }), G.id = y.menuId, G.role = "listbox", G["aria-label"] = z, G["aria-labelledby"] = z ? void 0 : "" + y.labelId, G.onMouseLeave = Pe(re, function() {
      c({
        type: O3
      });
    }), G), ee);
  }, [c, F, y]), x = le(function(W) {
    var K, G, q = W ?? {}, re = q.item, oe = q.index, X = q.refKey, te = X === void 0 ? "ref" : X, z = q.ref, ee = q.onMouseMove, J = q.onMouseDown, Ce = q.onClick;
    q.onPress;
    var fe = q.disabled, ge = gt(q, qw);
    fe !== void 0 && console.warn('Passing "disabled" as an argument to getItemProps is not supported anymore. Please use the isItemDisabled prop from useCombobox.');
    var Ge = $i(re, oe, n, "Pass either item or index to getItemProps!"), je = Ge[0], We = Ge[1], Ke = r(je, We), _t = "onClick", un = Ce, qe = function() {
      U.current.isTouchEnd || We === C.current.highlightedIndex || (P(), c({
        type: B3,
        index: We,
        disabled: Ke
      }));
    }, Lt = function() {
      c({
        type: ua,
        index: We
      });
    }, Qe = function(dt) {
      return dt.preventDefault();
    };
    return ce((K = {}, K[te] = $t(z, function(Ue) {
      Ue && (g.current[y.getItemId(We)] = Ue);
    }), K["aria-disabled"] = Ke, K["aria-selected"] = We === f, K.id = y.getItemId(We), K.role = "option", K), !Ke && (G = {}, G[_t] = Pe(un, Lt), G), {
      onMouseMove: Pe(ee, qe),
      onMouseDown: Pe(J, Qe)
    }, ge);
  }, [c, y, n, r, f, U, P, C]), D = le(function(W) {
    var K, G = W ?? {}, q = G.onClick;
    G.onPress;
    var re = G.refKey, oe = re === void 0 ? "ref" : re, X = G.ref, te = gt(G, Yw), z = function() {
      c({
        type: F3
      });
    };
    return ce((K = {}, K[oe] = $t(X, function(ee) {
      _.current = ee;
    }), K["aria-controls"] = y.menuId, K["aria-expanded"] = u, K.id = y.toggleButtonId, K.tabIndex = -1, K), !te.disabled && ce({}, {
      onClick: Pe(q, z)
    }), te);
  }, [c, u, y]), B = le(function(W, K) {
    var G, q = W ?? {}, re = q["aria-label"], oe = q.onKeyDown, X = q.onChange, te = q.onInput, z = q.onBlur;
    q.onChangeText;
    var ee = q.onClick, J = q.refKey, Ce = J === void 0 ? "ref" : J, fe = q.ref, ge = gt(q, Xw), Ge = K ?? {}, je = Ge.suppressRefError, We = je === void 0 ? !1 : je;
    F("getInputProps", We, Ce, m);
    var Ke = function(et) {
      var yt = v2(et);
      if (yt && yt in S) {
        var r2 = yt;
        S[r2](et);
      }
    }, _t = function(et) {
      c({
        type: ca,
        inputValue: et.target.value
      });
    }, un = function(et) {
      if (i != null && i.document && C.current.isOpen && !U.current.isMouseDown) {
        var yt = et.relatedTarget === null && i.document.activeElement !== i.document.body;
        c({
          type: vr,
          selectItem: !yt
        });
      }
    }, qe = function() {
      c({
        type: la
      });
    }, Lt = "onChange", Qe = {};
    if (!ge.disabled) {
      var Ue;
      Qe = (Ue = {}, Ue[Lt] = Pe(X, te, _t), Ue.onKeyDown = Pe(oe, Ke), Ue.onBlur = Pe(z, un), Ue.onClick = Pe(ee, qe), Ue);
    }
    return ce((G = {}, G[Ce] = $t(fe, function(dt) {
      m.current = dt;
    }), G["aria-activedescendant"] = u && f > -1 ? y.getItemId(f) : "", G["aria-autocomplete"] = "list", G["aria-controls"] = y.menuId, G["aria-expanded"] = u, G["aria-labelledby"] = re ? void 0 : y.labelId, G["aria-label"] = re, G.autoComplete = "off", G.id = y.inputId, G.role = "combobox", G.value = p, G), Qe, ge);
  }, [c, y, i, S, u, f, p, U, F, C]), E = le(function() {
    c({
      type: V3
    });
  }, [c]), k = le(function() {
    c({
      type: W3
    });
  }, [c]), Z = le(function() {
    c({
      type: $3
    });
  }, [c]), M = le(function(W) {
    c({
      type: Z3,
      highlightedIndex: W
    });
  }, [c]), L = le(function(W) {
    c({
      type: da,
      selectedItem: W
    });
  }, [c]), A = le(function(W) {
    c({
      type: z3,
      inputValue: W
    });
  }, [c]), $ = le(function() {
    c({
      type: U3
    });
  }, [c]);
  return {
    // prop getters.
    getItemProps: x,
    getLabelProps: H,
    getMenuProps: I,
    getInputProps: B,
    getToggleButtonProps: D,
    // actions.
    toggleMenu: E,
    openMenu: Z,
    closeMenu: k,
    setHighlightedIndex: M,
    setInputValue: A,
    selectItem: L,
    reset: $,
    // state.
    highlightedIndex: f,
    isOpen: u,
    selectedItem: h,
    inputValue: p
  };
}
var Sn = /* @__PURE__ */ Object.assign(j3, {
  stateChangeTypes: G3
}), yr = {
  activeIndex: -1,
  selectedItems: []
};
function Qw(e) {
  var t = Pn(e.activeIndex, e.initialActiveIndex, e.defaultActiveIndex, yr.activeIndex), n = Pn(e.selectedItems, e.initialSelectedItems, e.defaultSelectedItems, yr.selectedItems);
  return {
    activeIndex: t,
    selectedItems: n
  };
}
function O1(e) {
  if (e.shiftKey || e.metaKey || e.ctrlKey || e.altKey)
    return !1;
  var t = e.target;
  return !(t instanceof HTMLInputElement && // if element is a text input
  t.value !== "" && // and we have text in it
  // and cursor is either not at the start or is currently highlighting text.
  (t.selectionStart !== 0 || t.selectionEnd !== 0));
}
function Jw(e, t) {
  return e.selectedItems === t.selectedItems && e.activeIndex === t.activeIndex;
}
var eb = process.env.NODE_ENV === "production" ? (
  /* istanbul ignore next (production only) */
  {}
) : {
  stateReducer: $2.stateReducer,
  itemToKey: $2.itemToKey,
  environment: $2.environment,
  selectedItems: Q.array,
  initialSelectedItems: Q.array,
  defaultSelectedItems: Q.array,
  getA11yStatusMessage: Q.func,
  activeIndex: Q.number,
  initialActiveIndex: Q.number,
  defaultActiveIndex: Q.number,
  onActiveIndexChange: Q.func,
  onSelectedItemsChange: Q.func,
  keyNavigationNext: Q.string,
  keyNavigationPrevious: Q.string
}, tb = {
  itemToKey: W2.itemToKey,
  stateReducer: W2.stateReducer,
  environment: W2.environment,
  keyNavigationNext: "ArrowRight",
  keyNavigationPrevious: "ArrowLeft"
}, K3 = Ct;
process.env.NODE_ENV !== "production" && (K3 = function(t, n) {
  Q.checkPropTypes(eb, t, "prop", n.name);
});
var ha = process.env.NODE_ENV !== "production" ? "__selected_item_click__" : 0, pa = process.env.NODE_ENV !== "production" ? "__selected_item_keydown_delete__" : 1, ma = process.env.NODE_ENV !== "production" ? "__selected_item_keydown_backspace__" : 2, ga = process.env.NODE_ENV !== "production" ? "__selected_item_keydown_navigation_next__" : 3, va = process.env.NODE_ENV !== "production" ? "__selected_item_keydown_navigation_previous__" : 4, ya = process.env.NODE_ENV !== "production" ? "__dropdown_keydown_navigation_previous__" : 5, Ca = process.env.NODE_ENV !== "production" ? "__dropdown_keydown_backspace__" : 6, wa = process.env.NODE_ENV !== "production" ? "__dropdown_click__" : 7, ba = process.env.NODE_ENV !== "production" ? "__function_add_selected_item__" : 8, xa = process.env.NODE_ENV !== "production" ? "__function_remove_selected_item__" : 9, _a = process.env.NODE_ENV !== "production" ? "__function_set_selected_items__" : 10, La = process.env.NODE_ENV !== "production" ? "__function_set_active_index__" : 11, Sa = process.env.NODE_ENV !== "production" ? "__function_reset__" : 12, nb = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  DropdownClick: wa,
  DropdownKeyDownBackspace: Ca,
  DropdownKeyDownNavigationPrevious: ya,
  FunctionAddSelectedItem: ba,
  FunctionRemoveSelectedItem: xa,
  FunctionReset: Sa,
  FunctionSetActiveIndex: La,
  FunctionSetSelectedItems: _a,
  SelectedItemClick: ha,
  SelectedItemKeyDownBackspace: ma,
  SelectedItemKeyDownDelete: pa,
  SelectedItemKeyDownNavigationNext: ga,
  SelectedItemKeyDownNavigationPrevious: va
});
function rb(e, t) {
  var n = t.type, r = t.index, o = t.selectedItem, i = t.props, a = e.activeIndex, s = e.selectedItems, l;
  switch (n) {
    case ha:
      l = {
        activeIndex: r
      };
      break;
    case va:
      l = {
        activeIndex: a - 1 < 0 ? 0 : a - 1
      };
      break;
    case ga:
      l = {
        activeIndex: a + 1 >= s.length ? -1 : a + 1
      };
      break;
    case ma:
    case pa: {
      if (a < 0)
        break;
      var c = a;
      s.length === 1 ? c = -1 : a === s.length - 1 && (c = s.length - 2), l = ce({
        selectedItems: [].concat(s.slice(0, a).slice(), s.slice(a + 1))
      }, {
        activeIndex: c
      });
      break;
    }
    case ya:
      l = {
        activeIndex: s.length - 1
      };
      break;
    case Ca:
      l = {
        selectedItems: s.slice(0, s.length - 1)
      };
      break;
    case ba:
      l = {
        selectedItems: [].concat(s, [o])
      };
      break;
    case wa:
      l = {
        activeIndex: -1
      };
      break;
    case xa: {
      var u = a, f = s.findIndex(function(v) {
        return i.itemToKey(v) === i.itemToKey(o);
      });
      if (f < 0)
        break;
      s.length === 1 ? u = -1 : f === s.length - 1 && (u = s.length - 2), l = {
        selectedItems: [].concat(s.slice(0, f).slice(), s.slice(f + 1)),
        activeIndex: u
      };
      break;
    }
    case _a: {
      var h = t.selectedItems;
      l = {
        selectedItems: h
      };
      break;
    }
    case La: {
      var p = t.activeIndex;
      l = {
        activeIndex: p
      };
      break;
    }
    case Sa:
      l = {
        activeIndex: nn(i.defaultActiveIndex, yr.activeIndex),
        selectedItems: nn(i.defaultSelectedItems, yr.selectedItems)
      };
      break;
    default:
      throw new Error("Reducer called without proper action type.");
  }
  return ce({}, e, l);
}
var ob = ["refKey", "ref", "onClick", "onKeyDown", "selectedItem", "index"], ib = ["refKey", "ref", "onKeyDown", "onClick", "preventKeyAction"];
function q3(e) {
  e === void 0 && (e = {}), K3(e, q3);
  var t = ce({}, tb, e), n = t.getA11yStatusMessage, r = t.environment, o = t.keyNavigationNext, i = t.keyNavigationPrevious, a = w3(rb, t, Qw, Jw), s = a[0], l = a[1], c = s.activeIndex, u = s.selectedItems, f = s0(), h = ne(null), p = ne(null);
  p.current === null && (p.current = /* @__PURE__ */ new Map()), Wi(n, s, [c, u], r), ie(function() {
    if (!f)
      if (c === -1 && h.current)
        h.current.focus();
      else {
        var N;
        (N = p.current.get(c)) == null || N.focus();
      }
  }, [c]), Vr({
    props: t,
    state: s
  });
  var v = $r("getDropdownProps"), g = zt(function() {
    var N;
    return N = {}, N[i] = function() {
      l({
        type: va
      });
    }, N[o] = function() {
      l({
        type: ga
      });
    }, N.Delete = function() {
      l({
        type: pa
      });
    }, N.Backspace = function() {
      l({
        type: ma
      });
    }, N;
  }, [l, o, i]), m = zt(function() {
    var N;
    return N = {}, N[i] = function(U) {
      O1(U) && l({
        type: ya
      });
    }, N.Backspace = function(F) {
      O1(F) && l({
        type: Ca
      });
    }, N;
  }, [l, i]), _ = le(function(N) {
    var U, F = N === void 0 ? {} : N, S = F.refKey, H = S === void 0 ? "ref" : S, I = F.ref, x = F.onClick, D = F.onKeyDown, B = F.selectedItem, E = F.index, k = gt(F, ob), Z = $i(B, E, u, "Pass either item or index to getSelectedItemProps!"), M = Z[1], L = M > -1 && M === c, A = function() {
      l({
        type: ha,
        index: M
      });
    }, $ = function(K) {
      var G = v2(K);
      G && g[G] && g[G](K);
    };
    return ce((U = {}, U[H] = $t(I, function(W) {
      W ? p.current.set(M, W) : p.current.delete(M);
    }), U.tabIndex = L ? 0 : -1, U.onClick = Pe(x, A), U.onKeyDown = Pe(D, $), U), k);
  }, [l, u, c, g]), w = le(function(N, U) {
    var F, S = N === void 0 ? {} : N, H = S.refKey, I = H === void 0 ? "ref" : H, x = S.ref, D = S.onKeyDown, B = S.onClick, E = S.preventKeyAction, k = E === void 0 ? !1 : E, Z = gt(S, ib), M = U === void 0 ? {} : U, L = M.suppressRefError, A = L === void 0 ? !1 : L;
    v("getDropdownProps", A, I, h);
    var $ = function(G) {
      var q = v2(G);
      q && m[q] && m[q](G);
    }, W = function() {
      l({
        type: wa
      });
    };
    return ce((F = {}, F[I] = $t(x, function(K) {
      K && (h.current = K);
    }), F), !k && {
      onKeyDown: Pe(D, $),
      onClick: Pe(B, W)
    }, Z);
  }, [l, m, v]), y = le(function(N) {
    l({
      type: ba,
      selectedItem: N
    });
  }, [l]), b = le(function(N) {
    l({
      type: xa,
      selectedItem: N
    });
  }, [l]), C = le(function(N) {
    l({
      type: _a,
      selectedItems: N
    });
  }, [l]), P = le(function(N) {
    l({
      type: La,
      activeIndex: N
    });
  }, [l]), O = le(function() {
    l({
      type: Sa
    });
  }, [l]);
  return {
    getSelectedItemProps: _,
    getDropdownProps: w,
    addSelectedItem: y,
    removeSelectedItem: b,
    setSelectedItems: C,
    setActiveIndex: P,
    reset: O,
    selectedItems: u,
    activeIndex: c
  };
}
var Y3 = /* @__PURE__ */ Object.assign(q3, {
  stateChangeTypes: nb
});
process.env.NODE_ENV;
process.env.NODE_ENV;
process.env.NODE_ENV;
process.env.NODE_ENV;
process.env.NODE_ENV;
process.env.NODE_ENV;
process.env.NODE_ENV;
process.env.NODE_ENV === "production" || Q.func;
var yo, B1;
function ab() {
  return B1 || (B1 = 1, yo = function e(t, n) {
    if (t === n) return !0;
    if (t && n && typeof t == "object" && typeof n == "object") {
      if (t.constructor !== n.constructor) return !1;
      var r, o, i;
      if (Array.isArray(t)) {
        if (r = t.length, r != n.length) return !1;
        for (o = r; o-- !== 0; )
          if (!e(t[o], n[o])) return !1;
        return !0;
      }
      if (t.constructor === RegExp) return t.source === n.source && t.flags === n.flags;
      if (t.valueOf !== Object.prototype.valueOf) return t.valueOf() === n.valueOf();
      if (t.toString !== Object.prototype.toString) return t.toString() === n.toString();
      if (i = Object.keys(t), r = i.length, r !== Object.keys(n).length) return !1;
      for (o = r; o-- !== 0; )
        if (!Object.prototype.hasOwnProperty.call(n, i[o])) return !1;
      for (o = r; o-- !== 0; ) {
        var a = i[o];
        if (!e(t[a], n[a])) return !1;
      }
      return !0;
    }
    return t !== t && n !== n;
  }), yo;
}
var sb = ab();
const F1 = /* @__PURE__ */ Lr(sb);
var Ea = /* @__PURE__ */ ((e) => (e.mouse = "mouse", e.keyboard = "keyboard", e))(Ea || {});
const X3 = () => {
  const e = ne(
    "mouse"
    /* mouse */
  );
  return ie(() => {
    const t = (r) => {
      ["Tab", "ArrowDown", "ArrowUp"].includes(r.key) && (e.current = "keyboard");
    }, n = () => {
      e.current = "mouse";
    };
    return window.addEventListener("keydown", t), window.addEventListener("mousedown", n), () => {
      window.removeEventListener("keydown", t), window.removeEventListener("mousedown", n);
    };
  }, []), e;
}, Q3 = T.div.withConfig({
  displayName: "dropdown__StyledDropdown",
  componentId: "sc-7mf6mk-0"
})(({
  theme: e,
  disabled: t,
  isFixedDropdown: n
}) => ({
  outline: "none",
  position: n ? "relative" : "unset",
  ...t && {
    opacity: "0.5",
    pointerEvents: "none"
  }
})), cb = T(j).withConfig({
  displayName: "dropdown__Container",
  componentId: "sc-7mf6mk-1"
})(({
  theme: e,
  isOpen: t
}) => ({
  borderRadius: e.borderRadius.base,
  border: "none",
  height: 36,
  padding: "0 16px",
  background: e.styleguideColors.fillSecondary,
  ":hover, :active": {
    background: e.styleguideColors.fillSecondary,
    svg: {
      color: e.styleguideColors.fillPrimaryRed
    }
  }
})), J3 = T.div.withConfig({
  displayName: "dropdown__ItemsContainer",
  componentId: "sc-7mf6mk-2"
})(({
  theme: e,
  isOpen: t,
  isFixedDropdown: n
}) => ({
  display: t ? "inherit" : "none",
  marginTop: 4,
  borderRadius: e.borderRadius.base,
  background: e.styleguideColors.fillSecondary,
  ...n && {
    position: "absolute",
    top: "60px",
    width: "100%",
    zIndex: 1
  }
})), ed = T(j).withConfig({
  displayName: "dropdown__ItemContainer",
  componentId: "sc-7mf6mk-3"
})(({
  theme: e,
  isHighlighted: t
}) => ({
  cursor: "pointer",
  minHeight: 36,
  padding: "8px 16px",
  ":hover, :active": {
    background: e.styleguideColors.fillSecondaryBlueHover,
    fontWeight: 600
  },
  ...t && {
    "&:not(:hover)": {
      border: `1px solid ${e.styleguideColors.contentBlue}`,
      borderRadius: e.borderRadius.base
    }
  }
})), lb = T(we).withConfig({
  displayName: "dropdown__DeleteSvgIcon",
  componentId: "sc-7mf6mk-4"
})(({
  theme: e
}) => ({
  path: {
    stroke: e.styleguideColors.contentSecondary
  },
  ":hover, :active": {
    path: {
      stroke: e.styleguideColors.fillPrimaryRed
    }
  }
})), ub = T(we).withConfig({
  displayName: "dropdown__ClearSvgIcon",
  componentId: "sc-7mf6mk-5"
})(({
  theme: e
}) => ({
  path: {
    stroke: e.styleguideColors.contentPrimary
  }
})), db = T(j).withConfig({
  displayName: "dropdown__MultiSelectContainer",
  componentId: "sc-7mf6mk-6"
})(({
  theme: e
}) => ({
  borderRadius: e.borderRadius.base,
  padding: "8px",
  background: e.styleguideColors.fillSecondary,
  ":hover, :active": {
    svg: {
      color: e.styleguideColors.fillPrimaryRed
    }
  }
})), fb = T.span.withConfig({
  displayName: "dropdown__PlaceholderWrapper",
  componentId: "sc-7mf6mk-7"
})(({
  theme: e
}) => ({
  padding: "0 8px"
})), hb = T.span.withConfig({
  displayName: "dropdown__ChipItemContainer",
  componentId: "sc-7mf6mk-8"
})(({
  theme: e
}) => ({
  borderRadius: e.borderRadius.base,
  cursor: "pointer",
  padding: "2px 8px",
  background: e.styleguideColors.fillTertiary,
  color: e.styleguideColors.contentPrimary
})), pb = T.span.withConfig({
  displayName: "dropdown__OverflowWrapper",
  componentId: "sc-7mf6mk-9"
})(({
  theme: e
}) => ({
  overflow: "hidden",
  whiteSpace: "nowrap",
  textOverflow: "ellipsis"
})), mb = T(j).withConfig({
  displayName: "dropdown__DropdownIconWrapper",
  componentId: "sc-7mf6mk-10"
})(({
  theme: e
}) => ({
  paddingRight: "8px",
  marginLeft: "8px"
})), gb = T(we).withConfig({
  displayName: "dropdown__CheckIcon",
  componentId: "sc-7mf6mk-11"
})(({
  theme: e
}) => ({
  path: {
    fill: e.styleguideColors.contentBlue
  }
})), vb = T(we).withConfig({
  displayName: "dropdown__MultiSelectDeleteIcon",
  componentId: "sc-7mf6mk-12"
})(({
  theme: e
}) => ({
  path: {
    stroke: e.styleguideColors.contentBlue
  },
  ":hover, :active": {
    path: {
      stroke: e.styleguideColors.contentRed
    }
  }
})), N2 = (e) => ({
  target: {
    name: void 0,
    value: e
  }
});
function FM(e) {
  const {
    id: t,
    items: n,
    placeholder: r,
    label: o,
    areItemsRemovable: i,
    value: a,
    style: s,
    onSelect: l,
    onRemove: c,
    noItemsMessage: u = "No Options!",
    isFixedDropdown: f = !1
  } = e, h = (y) => ({
    target: {
      name: void 0,
      value: y
    }
  }), p = (y, b, C) => {
    b.preventDefault(), b.stopPropagation();
    const P = y && v(y);
    c && c(h(P));
  }, v = (y) => y.value, g = (y) => y.label, m = (y) => {
    l && l(y);
  }, _ = (y) => y === null ? "" : typeof y == "string" ? y : y.label, w = X3();
  return /* @__PURE__ */ d(y3, { itemToString: _, onSelect: m, selectedItem: a, selectedItemChanged: (y, b) => !F1(y, b), children: (y) => {
    const {
      getItemProps: b,
      getMenuProps: C,
      isOpen: P,
      selectedItem: O,
      getRootProps: N,
      getToggleButtonProps: U,
      highlightedIndex: F
    } = y, S = !(n && n.length), H = (I) => {
      !P && y.openMenu();
    };
    return /* @__PURE__ */ R(Q3, { ...N({}, {
      suppressRefError: !0
    }), style: s, isFixedDropdown: f, children: [
      o && /* @__PURE__ */ d(V, { lineHeight: "xs", size: 1, "aria-label": o, id: t, tabIndex: 0, children: o }),
      /* @__PURE__ */ R(cb, { align: "center", justify: "space-between", ...U(), isOpen: P, itemsSpacing: 10, tabIndex: 0, children: [
        /* @__PURE__ */ d(V, { size: 3, lineHeight: "xs", variation: O ? "inherit" : "darkGray", style: {
          overflow: "hidden",
          whiteSpace: "nowrap",
          textOverflow: "ellipsis"
        }, children: g(O) || r }),
        /* @__PURE__ */ d(we, { src: ei, rotate: !P, onKeyDown: (I) => {
          I.key === "Enter" && H();
        }, tabIndex: 0, alt: "Arrow icon", role: "img", "aria-labelledby": t, "aria-haspopup": "listbox", "aria-expanded": P })
      ] }),
      /* @__PURE__ */ d(J3, { ...C(), isOpen: P, isFixedDropdown: f, "aria-labelledby": t, children: P && (S ? /* @__PURE__ */ d("div", { style: {
        padding: "8px 16px",
        pointerEvents: "none"
      }, children: /* @__PURE__ */ d(V, { size: 3, scale: "xs", lineHeight: "xs", variation: "darkGray", children: u }) }) : n.map((I, x) => {
        const D = F1(I, O), B = w.current === Ea.keyboard && F !== null && F === x;
        return /* @__PURE__ */ R(ed, { align: "center", justify: "space-between", itemsSpacing: 10, ...b({
          item: I,
          index: x
        }), isHighlighted: B, children: [
          /* @__PURE__ */ d(V, { size: D ? 1 : 3, style: {
            overflow: "hidden",
            whiteSpace: "nowrap",
            textOverflow: "ellipsis"
          }, scale: "xs", lineHeight: "xs", children: g(I) }),
          i && /* @__PURE__ */ d(lb, { src: Z2, onClick: (E) => p(I, E) })
        ] }, `${I}-${x}`);
      })) })
    ] });
  } });
}
function VM(e) {
  const {
    id: t,
    items: n,
    value: r,
    label: o,
    placeholder: i,
    disabled: a,
    onSelect: s,
    onChange: l,
    onRemove: c,
    onClearAllItems: u,
    isFixedDropdown: f = !1
  } = e, {
    getSelectedItemProps: h,
    getDropdownProps: p,
    addSelectedItem: v,
    removeSelectedItem: g,
    selectedItems: m,
    setSelectedItems: _,
    reset: w
  } = Y3({
    initialSelectedItems: r,
    onSelectedItemsChange: (x) => {
      s && s(N2(x.selectedItems));
    }
  }), {
    isOpen: y,
    selectedItem: b,
    getToggleButtonProps: C,
    getLabelProps: P,
    getMenuProps: O,
    getItemProps: N,
    openMenu: U,
    highlightedIndex: F
  } = Bn({
    selectedItem: null,
    defaultHighlightedIndex: 0,
    // after selection, highlight the first item.
    items: n,
    stateReducer: (x, D) => {
      const {
        changes: B,
        type: E
      } = D;
      switch (E) {
        case Bn.stateChangeTypes.ToggleButtonKeyDownEnter:
        case Bn.stateChangeTypes.ToggleButtonKeyDownSpaceButton:
        case Bn.stateChangeTypes.ItemClick:
          return {
            ...B,
            isOpen: !0
            // keep the menu open after selection.
          };
        default:
          return B;
      }
    },
    onStateChange: ({
      type: x,
      selectedItem: D
    }) => {
      switch (x) {
        case Bn.stateChangeTypes.ToggleButtonKeyDownEnter:
        case Bn.stateChangeTypes.ToggleButtonKeyDownSpaceButton:
        case Bn.stateChangeTypes.ItemClick:
          {
            const B = m.some((E) => E.value === D?.value);
            D && (B ? (_(m.filter((E) => E.value !== D.value)), c && c(N2(D))) : (v(D), l && l(N2(D))));
          }
          break;
      }
    }
  });
  ie(() => {
    (!r || r.length < 1) && w();
  }, [r]);
  const S = () => {
    u && u(N2(null)), w();
  }, H = (x) => {
    x.stopPropagation(), !a && !y && U();
  }, I = X3();
  return /* @__PURE__ */ d(Q3, { disabled: a, isFixedDropdown: f, children: /* @__PURE__ */ R(Fe, { itemsSpacing: 4, children: [
    o && /* @__PURE__ */ d(V, { lineHeight: "xs", ...P(), size: 1, id: t, children: o }),
    /* @__PURE__ */ R("div", { children: [
      /* @__PURE__ */ R(db, { align: "center", justify: "space-between", ...C({
        ...p({
          preventKeyAction: y
        }),
        onClick: (x) => x.stopPropagation(),
        isOpen: y
      }), children: [
        /* @__PURE__ */ d("span", { children: /* @__PURE__ */ d(V, { lineHeight: "xs", size: 3, variation: b ? "inherit" : "darkGray", children: /* @__PURE__ */ d(pb, { children: /* @__PURE__ */ d(j, { gap: 8, wrap: "wrap", children: m.length === 0 ? /* @__PURE__ */ d(fb, { children: i }) : m.map((x, D) => /* @__PURE__ */ d(hb, { ...h({
          selectedItem: x,
          index: D
        }), children: /* @__PURE__ */ R(j, { align: "center", gap: 4, children: [
          x?.chipName && /* @__PURE__ */ d(V, { lineHeight: "xs", size: 1, variation: "black", children: x.chipName }),
          x?.chipLabel || x?.label,
          /* @__PURE__ */ d(vb, { onClick: (B) => {
            B.preventDefault(), B.stopPropagation(), g(x), c && c(N2(x));
          }, size: 14, src: Z2, alt: "Cross icon to clear", role: "img" })
        ] }) }, `selected-item-${D}`)) }) }) }) }),
        /* @__PURE__ */ R(mb, { children: [
          u && !!m.length && /* @__PURE__ */ d(ub, { src: Z2, onClick: S, marginRight: !0, role: "img", alt: "Cross icon to clear items" }),
          /* @__PURE__ */ d(we, { size: 16, src: y ? ei : X2, rotate: y, onKeyDown: (x) => {
            x.key === "Enter" && H(x);
          }, tabIndex: 0, alt: "Arrow icon", "aria-labelledby": t, "aria-haspopup": "listbox", "aria-expanded": y, role: "button" })
        ] })
      ] }),
      /* @__PURE__ */ d(J3, { ...O(), isOpen: y, isFixedDropdown: f, children: y && n.map((x, D) => {
        const B = m?.some((k) => k.value === x.value), E = I.current === Ea.keyboard && F !== null && F === D;
        return /* @__PURE__ */ R(ed, { align: "center", justify: "space-between", itemsSpacing: 10, ...N({
          item: x,
          index: D
        }), isHighlighted: E, children: [
          /* @__PURE__ */ d(V, { size: B ? 1 : 3, lineHeight: "xs", scale: "xs", children: x.label }),
          B && /* @__PURE__ */ d(gb, { size: 14, src: Z4 })
        ] }, `${x.value}${D}`);
      }) })
    ] })
  ] }) });
}
var c0 = /* @__PURE__ */ ((e) => (e.default = "default", e.small = "small", e))(c0 || {});
const yb = (e) => e == null ? "contentTertiary" : {
  error: "contentRed",
  success: "contentGreen"
}[e], Cb = T.div.withConfig({
  displayName: "form-field__StyledContainer",
  componentId: "sc-xzx4qp-0"
})(({
  theme: e,
  disabled: t
}) => ({
  display: "flex",
  flexDirection: "column",
  ...t && {
    opacity: 0.5
  }
})), wb = T("div").withConfig({
  displayName: "form-field__LabelContainer",
  componentId: "sc-xzx4qp-1"
})(({
  theme: e
}) => ({
  display: "flex",
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  "& > *": {
    marginBottom: 4
  }
})), bb = T("div").withConfig({
  displayName: "form-field__StatusTextContainer",
  componentId: "sc-xzx4qp-2"
})(({
  theme: e,
  status: t
}) => ({
  position: "relative",
  color: e.styleguideColors[yb(t)]
})), xb = T(mn).withConfig({
  displayName: "form-field__StatusCaptionText",
  componentId: "sc-xzx4qp-3"
})(["position:absolute;"]), V1 = ({
  labelFontSize: e,
  ...t
}) => e === c0.small ? /* @__PURE__ */ d(V, { size: 1, lineHeight: "xs", ...t }) : /* @__PURE__ */ d(a0, { size: 1, ...t });
var Ma = /* @__PURE__ */ ((e) => (e.Error = "error", e.Success = "success", e))(Ma || {});
function td({
  id: e,
  label: t,
  rightLabel: n,
  status: r,
  statusText: o,
  children: i,
  labelFontSize: a = c0.default,
  ...s
}) {
  return /* @__PURE__ */ R(Cb, { ...s, children: [
    /* @__PURE__ */ R(wb, { children: [
      t && /* @__PURE__ */ d(V1, { labelFontSize: a, id: e, children: t }),
      n && /* @__PURE__ */ d(V1, { labelFontSize: a, children: n })
    ] }),
    i,
    /* @__PURE__ */ d(bb, { status: r, role: "alert", "aria-live": "assertive", children: /* @__PURE__ */ d(xb, { size: 2, children: o }) })
  ] });
}
const _b = T(C2).withConfig({
  displayName: "header-text__StyledText",
  componentId: "sc-1ohf323-0"
})(({
  theme: e,
  size: t = 2,
  scale: n = "sm",
  monotype: r = !1
}) => ({
  fontWeight: Ie(r ? {
    0: e.typography.fontWeight.bold,
    1: e.typography.fontWeight.bold,
    1.6: e.typography.fontWeight.bold,
    2: e.typography.fontWeight.bold,
    3: e.typography.fontWeight.regular,
    4: e.typography.fontWeight.regular,
    5: e.typography.fontWeight.regular
  } : {
    0: e.typography.fontWeight.extraBold,
    1: e.typography.fontWeight.extraBold,
    1.6: e.typography.fontWeight.extraBold,
    2: e.typography.fontWeight.bold,
    3: e.typography.fontWeight.semiBold,
    4: e.typography.fontWeight.semiBold,
    5: e.typography.fontWeight.semiBold
  }, t),
  fontSize: Ie({
    "2xl": "3.25rem",
    xl: "2.875rem",
    lg: "2.5rem",
    md: "2rem",
    sm: "1.75rem",
    xs: "1.5rem"
  }, n),
  lineHeight: Ie({
    "2xl": "4.5rem",
    xl: "4rem",
    lg: "3.5rem",
    md: "3rem",
    sm: "2.5rem",
    xs: "1.75rem"
  }, n),
  "&:where(h1, h2, h3, h4, h5, h6)": {
    margin: 0
  }
}));
function nd(e) {
  return /* @__PURE__ */ d(_b, { ...e });
}
const Lb = T(nd).withConfig({
  displayName: "header-tab-menu-item__StyledHeaderTabMenuItem",
  componentId: "sc-1ohcb8a-0"
})(({
  theme: e,
  active: t
}) => ({
  cursor: "pointer",
  color: e.styleguideColors.contentTertiary,
  ":not(:first-of-type)": {
    marginLeft: 40
  },
  ...t && {
    color: e.styleguideColors.contentPrimary,
    cursor: "default"
  }
}));
function $M(e) {
  return /* @__PURE__ */ d(Lb, { ...e, size: 2 });
}
const Sb = (e) => e == null || !e ? "fillSecondary" : "contentRed", Eb = T("div").withConfig({
  displayName: "input__InputContainer",
  componentId: "sc-f6gr5t-0"
})(({
  theme: e,
  disabled: t,
  error: n,
  monotype: r,
  height: o = "36"
}) => ({
  display: "flex",
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "0 16px",
  borderRadius: e.borderRadius.base,
  color: e.styleguideColors.contentPrimary,
  background: e.styleguideColors.fillSecondary,
  caretColor: e.styleguideColors.fillPrimaryRed,
  fontFamily: r ? e.typography.fontFamily.mono : e.typography.fontFamily.primary,
  fontSize: "0.875rem",
  lineHeight: Ie({
    36: "20px",
    40: "20px"
  }, o),
  height: Ie({
    36: "36px",
    40: "40px"
  }, o),
  path: {
    fill: e.styleguideColors[Sb(n)]
  },
  ...n && {
    border: `1px solid ${e.styleguideColors.borderRed}`
  },
  ...t && {
    opacity: 0.5,
    color: e.styleguideColors.contentTertiary
  }
})), Mb = T.input.withConfig({
  displayName: "input__StyledInput",
  componentId: "sc-f6gr5t-1"
})(({
  theme: e
}) => ({
  color: "inherit",
  background: "inherit",
  fontFamily: "inherit",
  fontSize: "inherit",
  border: "none",
  width: "100%",
  padding: 0,
  "&[type=number]:focus, &[type=number]:blur": {
    "-moz-appearance": "number-input"
  },
  "&[type=number]": {
    "-moz-appearance": "textfield",
    "&::-webkit-inner-spin-button, &::-webkit-outer-spin-button": {
      margin: 0,
      "-webkit-appearance": "none",
      "pointer-events": "none"
    }
  },
  "&::placeholder": {
    color: e.styleguideColors.contentSecondary
  }
})), Ib = T("div").withConfig({
  displayName: "input__PrefixContainer",
  componentId: "sc-f6gr5t-2"
})(({
  theme: e
}) => ({
  marginRight: 16,
  color: e.styleguideColors.contentSecondary,
  path: {
    fill: e.styleguideColors.contentSecondary
  }
})), rd = T("div").withConfig({
  displayName: "input__SuffixContainer",
  componentId: "sc-f6gr5t-3"
})(({
  theme: e
}) => ({
  marginLeft: 16
})), Pb = T(rd).withConfig({
  displayName: "input__SuffixTextContainer",
  componentId: "sc-f6gr5t-4"
})(({
  theme: e
}) => ({
  color: e.styleguideColors.contentSecondary
}));
var kb = /* @__PURE__ */ ((e) => (e.PositiveInteger = "positive_int", e.CSPR = "cspr", e.email = "email", e.password = "password", e))(kb || {});
const Tb = Le.forwardRef(function(t, n) {
  return /* @__PURE__ */ d(Mb, { ...t, ref: n });
});
function od({
  id: e,
  className: t,
  style: n,
  disabled: r,
  monotype: o,
  height: i,
  label: a,
  rightLabel: s,
  prefixIcon: l,
  suffixIcon: c,
  suffixText: u,
  required: f,
  error: h,
  validationType: p,
  validationText: v,
  onFocus: g,
  name: m,
  labelFontSize: _ = c0.default,
  ...w
}) {
  const y = p == null ? void 0 : {
    cspr: {
      type: "number",
      min: "0",
      max: "0",
      step: "0"
    },
    positive_int: {
      type: "number",
      min: "1",
      max: "1",
      step: "0"
    },
    email: {
      type: "email"
    },
    password: {
      type: "password"
    }
  }[p], b = (C) => {
    C.target.select(), g && g(C);
  };
  return h && (c = /* @__PURE__ */ d(we, { src: br })), /* @__PURE__ */ d(td, { id: e, className: t, style: n, label: a, rightLabel: s, status: h ? Ma.Error : void 0, statusText: v, disabled: r, labelFontSize: _, children: /* @__PURE__ */ R(Eb, { monotype: o, error: h, height: i, children: [
    l && /* @__PURE__ */ d(Ib, { children: l }),
    /* @__PURE__ */ d(Tb, { title: "", disabled: r, onFocus: b, name: m, "aria-required": !!f, "aria-labelledby": e, ...y, ...w }),
    c && /* @__PURE__ */ d(rd, { children: c }),
    u && /* @__PURE__ */ d(Pb, { children: u })
  ] }) });
}
const Hb = T.ul.withConfig({
  displayName: "main-menu__MenuContainer",
  componentId: "sc-71ac72-0"
})(({
  theme: e
}) => e.withMedia({
  background: e.styleguideColors.backgroundTertiary,
  display: "flex",
  flexDirection: ["column", "column", "row"],
  justifyContent: "space-between",
  alignItems: ["baseline", "baseline", "center"],
  height: "100%",
  width: "100%",
  padding: ["0px"],
  margin: [0]
})), WM = ({
  children: e
}) => /* @__PURE__ */ d(Hb, { children: e }), Db = T.li.withConfig({
  displayName: "main-menu-item__NavItem",
  componentId: "sc-194vga7-0"
})(({
  theme: e,
  selected: t
}) => e.withMedia({
  display: "flex",
  color: e.styleguideColors.contentTertiary,
  padding: ["16px 32px", "16px 48px", "0 32px 0 0", "0 32px 0 0"],
  height: "100%",
  alignItems: "center",
  ...t && {
    color: e.styleguideColors.contentOnFill
  },
  "& > *:hover": {
    cursor: "pointer",
    color: e.styleguideColors.contentOnFill
  }
})), ZM = ({
  selected: e = !1,
  children: t
}) => /* @__PURE__ */ d(Db, { selected: e, children: t }), Ab = T.a.withConfig({
  displayName: "nav-link__StyledA",
  componentId: "sc-14h6hn0-0"
})(({
  theme: e,
  disabled: t,
  active: n
}) => ({
  color: e.styleguideColors.contentTertiary,
  textDecoration: "none",
  ":hover": {
    fontWeight: e.typography.fontWeight.semiBold,
    color: e.styleguideColors.contentOnFill
  },
  ...n && {
    fontWeight: e.typography.fontWeight.semiBold,
    color: e.styleguideColors.contentOnFill
  },
  ...t && {
    pointerEvents: "none"
  }
})), zM = Le.forwardRef((e, t) => /* @__PURE__ */ d(Ab, { ref: t, ...e })), Nb = T.div.withConfig({
  displayName: "page-tile__StyledPageTile",
  componentId: "sc-2b2p7u-0"
})(({
  theme: e,
  withPadding: t,
  bottomGap: n = 24
}) => e.withMedia({
  height: "100%",
  display: "flex",
  flexDirection: "column",
  justifyContent: "flex-start",
  background: e.styleguideColors.backgroundPrimary,
  boxShadow: e.boxShadow.block,
  borderRadius: e.borderRadius.base,
  marginBottom: n,
  padding: t ? "16px 0" : void 0
}));
function id(e) {
  return /* @__PURE__ */ d(Nb, { ...e });
}
const Rb = T(nd).withConfig({
  displayName: "page-tile-header__StyledPageTileHeader",
  componentId: "sc-tvmw2e-0"
})(({
  theme: e
}) => e.withMedia({
  padding: ["20px 20px 16px"]
}));
function UM(e) {
  return /* @__PURE__ */ d(Rb, { ...e, size: 5 });
}
const Ob = T.div.withConfig({
  displayName: "page-tile-tabs-header__StyledWrapper",
  componentId: "sc-bl3sfh-0"
})(({
  theme: e,
  childrenCount: t
}) => e.withMedia({
  display: "flex",
  flexGrow: 1,
  justifyContent: t > 2 ? ["left", "center"] : ["center"],
  padding: 16,
  overflowX: "auto"
})), GM = ({
  tabsCount: e,
  children: t
}) => /* @__PURE__ */ d(Ob, { childrenCount: e, children: t }), Bb = T.div.withConfig({
  displayName: "radio-button__Container",
  componentId: "sc-1c62lye-0"
})(({
  theme: e
}) => ({
  display: "flex",
  alignItems: "center",
  cursor: "pointer",
  userSelect: "none"
})), Fb = T.div.withConfig({
  displayName: "radio-button__OuterCircle",
  componentId: "sc-1c62lye-1"
})(({
  theme: e,
  unselected: t,
  disabled: n,
  size: r,
  color: o = "contentBlue"
}) => ({
  width: r,
  height: r,
  minWidth: r,
  minHeight: r,
  border: n || t ? `2px solid ${e.styleguideColors.contentQuaternary}` : `2px solid ${e.styleguideColors[o]}`,
  borderRadius: "50%",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  marginRight: 12
})), Vb = T.div.withConfig({
  displayName: "radio-button__InnerCircle",
  componentId: "sc-1c62lye-2"
})(({
  theme: e,
  unslected: t,
  disabled: n,
  color: r = "contentBlue"
}) => ({
  borderRadius: "50%",
  width: t ? 0 : "70%",
  height: t ? 0 : "70%",
  backgroundColor: n ? e.styleguideColors.contentQuaternary : e.styleguideColors[r]
})), jM = ({
  selected: e,
  onChange: t,
  label: n,
  value: r,
  disabled: o,
  color: i,
  size: a = 24
}) => /* @__PURE__ */ R(Bb, { onClick: () => {
  t && t(r);
}, children: [
  /* @__PURE__ */ d(Fb, { disabled: o, unselected: r !== e, color: i, size: a, children: /* @__PURE__ */ d(Vb, { unslected: r !== e, disabled: o, color: i }) }),
  n
] }), $b = {
  keybase: e5,
  telegram: o5,
  twitter: i5,
  github: q4,
  youtube: u5,
  facebook: j4,
  medium: n5,
  reddit: r5,
  wechat: l5,
  twitter_x: a5,
  linkedin: t5,
  website: c5
}, O0 = (e) => ({
  keybase: "#EA773A",
  telegram: "#0088CC",
  twitter: "#1DA1F2",
  github: "#333333",
  youtube: "#FF0000",
  facebook: "#4267B2",
  medium: "#00AB6C",
  reddit: "#FF4500",
  wechat: "#7BB32E",
  twitter_x: "#0f1419",
  linkedin: "#0a66c2",
  website: "#BABBBF"
})[e], Wb = (e, t) => ({
  keybase: "https://keybase.io/" + t.replace("@", ""),
  telegram: "https://t.me/" + t.replace("@", ""),
  twitter: "https://twitter.com/" + t.replace("@", ""),
  twitter_x: "https://twitter.com/" + t.replace("@", ""),
  github: "https://github.com/" + t.replace("@", ""),
  youtube: "https://youtube.com/channel/" + t,
  facebook: "https://facebook.com/" + t,
  medium: "https://medium.com/" + t,
  reddit: "https://reddit.com/" + t,
  wechat: `weixin://dl/chat?${t}/`,
  linkedin: "https://www.linkedin.com/company/" + t,
  website: t
})[e], Zb = T(ct).withConfig({
  displayName: "svg-icon-social__Container",
  componentId: "sc-ng7ji9-0"
})(({
  theme: e,
  socialMediaType: t
}) => ({
  color: e.styleguideColors.contentSecondary,
  "svg path": {
    fill: e.styleguideColors.contentSecondary
  },
  "&:hover": {
    color: O0(t),
    "svg path": {
      fill: O0(t)
    }
  },
  "&:active": {
    color: O0(t),
    "svg path": {
      fill: O0(t)
    }
  }
})), KM = Le.forwardRef(({
  socialMediaType: e,
  userId: t,
  rel: n,
  ...r
}, o) => /* @__PURE__ */ d(Zb, { ref: o, color: "inherit", socialMediaType: e, href: Wb(e, t), ...r, rel: n ?? "noopener", "aria-label": `Go to ${e}`, children: /* @__PURE__ */ d(we, { src: $b[e], alt: e }) })), zb = T.div.withConfig({
  displayName: "tab-menu-container__StyledWrapper",
  componentId: "sc-9x52i1-0"
})(({
  theme: e,
  childrenCount: t
}) => e.withMedia({
  display: "flex",
  flexGrow: 1,
  justifyContent: t > 2 ? ["left", "center"] : ["center"],
  padding: 16,
  overflowX: "auto"
})), qM = ({
  tabsCount: e,
  children: t
}) => /* @__PURE__ */ d(zb, { childrenCount: e, children: t }), Ub = T.div.withConfig({
  displayName: "tab-content__StyledTabContent",
  componentId: "sc-11to6ft-0"
})([""]);
function YM(e) {
  return /* @__PURE__ */ d(Ub, { ...e });
}
const Gb = T.div.withConfig({
  displayName: "tab-menu__StyledTabMenu",
  componentId: "sc-16gm3gg-0"
})(({
  theme: e
}) => ({
  flexShrink: 0,
  display: "flex",
  flexFlow: "row nowrap",
  alignItems: "center"
}));
function XM(e) {
  return /* @__PURE__ */ d(Gb, { ...e });
}
const jb = T(g2).withConfig({
  displayName: "tab-menu-item__StyledButton",
  componentId: "sc-1ybxd9o-0"
})(({
  theme: e,
  active: t,
  disabled: n,
  lineHeight: r = "sm",
  scale: o = "sm"
}) => e.withMedia({
  minWidth: [131, 140],
  padding: "6px",
  maxWidth: "fit-content",
  height: 32,
  fontSize: Ie({
    sm: "1.3rem",
    xs: "0.8125rem"
  }, o),
  lineHeight: Ie({
    sm: "1.5rem",
    xs: "1.25rem"
  }, r),
  fontWeight: e.typography.fontWeight.medium,
  cursor: "pointer",
  marginLeft: 2,
  color: e.styleguideColors.contentBlue,
  borderRadius: 0,
  textTransform: "capitalize",
  ":first-of-type": {
    borderRadius: "4px 0 0 4px"
  },
  ":last-of-type": {
    borderRadius: "0 4px 4px 0"
  },
  ":hover": {
    background: e.styleguideColors.fillSecondaryBlueHover,
    color: e.styleguideColors.contentBlue
  },
  ":active": {
    background: e.styleguideColors.fillSecondaryBlueClick,
    color: e.styleguideColors.contentBlue
  },
  ...t && {
    cursor: "default",
    background: e.styleguideColors.fillPrimaryBlue,
    color: e.styleguideColors.contentOnFill,
    ":hover": {
      background: e.styleguideColors.fillPrimaryBlue
    },
    ":active": {
      background: e.styleguideColors.fillPrimaryBlue
    }
  },
  ...n && {
    cursor: "default",
    pointerEvents: "none",
    color: e.styleguideColors.contentTertiary
  }
}));
function QM(e) {
  return /* @__PURE__ */ d(Xe, { tooltipContent: e.tooltip, limitWidth: !0, lineHeight: e.lineHeight, scale: e.scale, paddingScale: e.tooltipPaddingScale, children: /* @__PURE__ */ d(jb, { color: "utility", ...e, children: /* @__PURE__ */ R(j, { gap: 3, align: "center", children: [
    e.children,
    e.tooltip && /* @__PURE__ */ d(we, { width: 17, height: 16, src: J4 })
  ] }) }) });
}
const Kb = T.tbody.withConfig({
  displayName: "table-body__StyledTableBody",
  componentId: "sc-5al5ed-0"
})([""]);
function qb(e) {
  return /* @__PURE__ */ d(Kb, { ...e });
}
const Yb = T.td.withConfig({
  displayName: "table-data__StyledTableData",
  componentId: "sc-3ev5gc-0"
})(({
  theme: e,
  align: t = "left",
  fitContent: n,
  indented: r
}) => ({
  height: 48,
  padding: 8,
  textAlign: t,
  ":first-of-type": {
    paddingLeft: r ? 60 : 20
  },
  ":last-of-type": {
    paddingRight: 20
  },
  ...n && {
    width: "1%"
  }
}));
function Xb(e) {
  return /* @__PURE__ */ d(Yb, { ...e });
}
const Qb = T.thead.withConfig({
  displayName: "table-head__StyledTableHead",
  componentId: "sc-avhi6b-0"
})(({
  theme: e
}) => ({
  background: e.styleguideColors.fillSecondary,
  height: 40
}));
function Jb(e) {
  return /* @__PURE__ */ d(Qb, { ...e });
}
var c2 = /* @__PURE__ */ ((e) => (e.TextSingleLine = "TextSingleLine", e.TextWithIcon = "TextWithIcon", e.TextWithAvatar = "TextWithAvatar", e))(c2 || {});
const ex = T.tr.withConfig({
  displayName: "table-row__StyledTableRow",
  componentId: "sc-9sq1sp-0"
})(["", ""], ({
  theme: e,
  $loading: t,
  isClickable: n
}) => ({
  ":hover, :active": {
    background: t ? "" : e.styleguideColors.fillSecondary
  },
  ":after": {
    content: "''",
    position: "absolute",
    left: 20,
    right: 20,
    borderBottom: e.border.tableRowSeparator,
    bottom: 0
  },
  position: "relative",
  ...n && {
    cursor: "pointer"
  }
}));
function tx({
  loading: e,
  ...t
}) {
  return /* @__PURE__ */ d(ex, { $loading: e || !1, ...t });
}
const nx = T.div.withConfig({
  displayName: "table__TableContainer",
  componentId: "sc-owkj1u-0"
})(({
  theme: e,
  paddingBottom: t
}) => ({
  overflowX: "auto",
  ...t && {
    paddingBottom: t
  }
})), rx = T.table.withConfig({
  displayName: "table__StyledTable",
  componentId: "sc-owkj1u-1"
})(({
  theme: e
}) => ({
  width: "100%",
  position: "relative",
  borderCollapse: "collapse"
})), ox = T.div.withConfig({
  displayName: "table__NoDataContainer",
  componentId: "sc-owkj1u-2"
})(({
  theme: e
}) => ({
  position: "absolute",
  top: 0,
  width: "100%",
  height: "100%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center"
}));
function ix(e) {
  const {
    renderHeader: t,
    renderDataHeaders: n,
    renderData: r,
    renderFooter: o,
    noData: i,
    noDataMessage: a,
    paddingBottom: s
  } = e;
  return /* @__PURE__ */ R(ye, { children: [
    t && t(),
    /* @__PURE__ */ d(nx, { paddingBottom: s, children: /* @__PURE__ */ R(rx, { children: [
      n && /* @__PURE__ */ d(Jb, { children: n() }),
      r && /* @__PURE__ */ d(qb, { children: r() })
    ] }) }),
    o && o(),
    a && i && /* @__PURE__ */ d(ox, { children: /* @__PURE__ */ d(V, { size: 1, children: a }) })
  ] });
}
const ax = T.th.withConfig({
  displayName: "table-data-header__StyledTableDataHeader",
  componentId: "sc-114ffz5-0"
})(({
  theme: e,
  align: t = "left",
  fitContent: n,
  fixedWidthRem: r
}) => ({
  textAlign: t,
  height: 20,
  padding: 8,
  ":first-of-type": {
    paddingLeft: 20
  },
  ":last-of-type": {
    paddingRight: 20
  },
  ...n && {
    width: "1%"
  },
  ...r && {
    width: `${r}rem`
  },
  textTransform: "capitalize"
})), sx = T.div.withConfig({
  displayName: "table-data-header__StyledHeaderGroup",
  componentId: "sc-114ffz5-1"
})(({
  theme: e
}) => ({
  display: "inline-flex",
  flexDirection: "row",
  alignItems: "center"
}));
function JM({
  children: e,
  tooltipText: t,
  icon: n,
  ...r
}) {
  return /* @__PURE__ */ d(ax, { ...r, children: /* @__PURE__ */ d(sx, { children: /* @__PURE__ */ d(Xe, { tooltipContent: t, limitWidth: !0, children: /* @__PURE__ */ R(j, { gap: 3, align: "center", children: [
    /* @__PURE__ */ d(V, { size: 1, scale: "xs", children: e }),
    n
  ] }) }) }) });
}
const ad = T(g2).withConfig({
  displayName: "pagination-button__StyledButton",
  componentId: "sc-e7xbtq-0"
})(({
  theme: e
}) => e.withMedia({
  width: "auto",
  fontWeight: e.typography.fontWeight.medium,
  minHeight: 24,
  padding: ["2px 10px"]
})), cx = T(ad).withConfig({
  displayName: "pagination-button__StyledArrowsButton",
  componentId: "sc-e7xbtq-1"
})(({
  theme: e
}) => e.withMedia({
  padding: ["2px 4px"]
})), B0 = ({
  children: e,
  ...t
}) => /* @__PURE__ */ d(ad, { color: "utility", lineHeight: "xs", ...t, children: /* @__PURE__ */ d(mn, { size: 2, children: e }) }), F0 = ({
  children: e,
  ...t
}) => /* @__PURE__ */ d(cx, { lineHeight: "xs", ...t, children: e }), lx = T(Jo).withConfig({
  displayName: "pagination-info-text__StyledContainer",
  componentId: "sc-r7uqsw-0"
})(({
  theme: e
}) => e.withMedia({
  textAlign: "center",
  borderRadius: e.borderRadius.base,
  backgroundColor: e.styleguideColors.fillSecondary,
  color: e.styleguideColors.contentPrimary,
  height: 20,
  padding: ["4px 8px", "4px 16px"],
  width: "100%"
})), sd = ({
  children: e,
  ...t
}) => /* @__PURE__ */ d(lx, { ...t, align: "center", justify: "center", children: /* @__PURE__ */ d(mn, { size: 2, variation: "black", noWrap: !0, children: e }) });
function S2({
  eventType: e = "click",
  callback: t
}) {
  const n = ne(null), r = le((o) => {
    n && n.current && (n.current.contains(o.target) || t());
  }, [t, n]);
  return ie(() => (document.addEventListener(e, r), () => {
    document.removeEventListener(e, r, !1);
  }), [r]), {
    ref: n
  };
}
const ux = T.div.withConfig({
  displayName: "pagination-input__PaginationInputContainer",
  componentId: "sc-gh1wzw-0"
})(({
  theme: e
}) => e.withMedia({
  width: ["unset", "160px", "160px"],
  "*": {
    boxSizing: "border-box"
  }
})), dx = T("input").withConfig({
  displayName: "pagination-input__StyledInput",
  componentId: "sc-gh1wzw-1"
})(({
  theme: e
}) => ({
  color: "inherit",
  background: "inherit",
  fontFamily: "inherit",
  fontSize: "inherit",
  border: "none",
  width: "100%",
  padding: 0,
  textAlign: "center",
  caretColor: e.styleguideColors.contentRed,
  "&[type=number]": {
    "&::-webkit-inner-spin-button, &::-webkit-outer-spin-button": {
      margin: 0,
      "-webkit-appearance": "none",
      "pointer-events": "none"
    }
  },
  outline: "none"
})), fx = T(sd).withConfig({
  displayName: "pagination-input__InputInfoText",
  componentId: "sc-gh1wzw-2"
})(({
  theme: e
}) => ({
  width: "100%",
  height: 24,
  cursor: "pointer",
  ":hover": {
    background: e.styleguideColors.fillSecondaryRedHover,
    color: e.styleguideColors.contentRed
  }
})), $1 = ({
  currentPage: e,
  pageCount: t,
  onChange: n
}) => {
  const [r, o] = ve(!1), [i, a] = ve(!1), [s, l] = ve(void 0), c = (m) => Number(m?.replace(/[,.]/g, "")) || 0, u = () => {
    a(!1), l(void 0);
  }, {
    ref: f
  } = S2({
    callback: () => {
      u();
    }
  });
  return /* @__PURE__ */ d(ux, { onMouseOver: () => {
    o(!0);
  }, onMouseOut: () => {
    o(!1);
  }, onClick: () => {
    a(!0);
  }, ref: f, children: /* @__PURE__ */ d(fx, { children: i ? /* @__PURE__ */ d(dx, { inputMode: "numeric", autoFocus: !0, value: s, onChange: (m) => l(m.target.value), onKeyDown: (m) => {
    if (m.keyCode === 13) {
      const _ = c(s);
      n(_ > t ? t : _), u();
    }
  } }) : r && !i ? /* @__PURE__ */ d(ye, { children: "Enter page" }) : /* @__PURE__ */ R(ye, { children: [
    "Page ",
    Ut(e),
    " of ",
    Ut(t)
  ] }) }) });
}, W1 = T.div.withConfig({
  displayName: "pagination-container__PaginationContainer",
  componentId: "sc-1iulzna-0"
})(({
  theme: e
}) => e.withMedia({
  border: "none",
  cursor: "pointer",
  color: e.styleguideColors.contentRed,
  background: e.styleguideColors.fillSecondary,
  borderRadius: e.borderRadius.base,
  fontWeight: e.typography.fontWeight.medium,
  minHeight: 24,
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: ["2px 8px"],
  ":hover": {
    background: e.styleguideColors.fillSecondaryRedHover,
    color: e.styleguideColors.fillPrimaryRedHover
  },
  ":active": {
    background: e.styleguideColors.fillSecondaryRedClick,
    color: e.styleguideColors.fillPrimaryRedClick
  }
})), hx = T.div.withConfig({
  displayName: "pagination-dropdown__PaginationDropdownContainer",
  componentId: "sc-1ea24no-0"
})(({
  theme: e
}) => e.withMedia({
  position: "relative",
  minWidth: [58]
})), px = T.ul.withConfig({
  displayName: "pagination-dropdown__PaginationDropdownMenu",
  componentId: "sc-1ea24no-1"
})(({
  theme: e
}) => e.withMedia({
  width: "100%",
  position: "absolute",
  display: "block",
  background: e.styleguideColors.fillSecondary,
  boxShadow: e.boxShadow.block,
  padding: 0,
  margin: "4px 0",
  borderRadius: e.borderRadius.base,
  zIndex: e.zIndex.dropdown,
  "& > div": {
    borderRadius: 0
  },
  "& > :first-child": {
    borderRadius: e.borderRadius.base,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0
  },
  "& > :last-child": {
    borderRadius: e.borderRadius.base,
    borderTopLeftRadius: 0,
    borderTopRightRadius: 0
  }
})), mx = T.li.withConfig({
  displayName: "pagination-dropdown__PaginationDropdownMenuItem",
  componentId: "sc-1ea24no-2"
})(({
  theme: e
}) => ({
  alignItems: "center",
  display: "flex",
  position: "relative",
  "& > input": {
    display: "none"
  }
})), gx = ({
  value: e,
  items: t,
  onChange: n
}) => {
  const [r, o] = ve(!1), {
    ref: i
  } = S2({
    callback: () => {
      o(!1);
    }
  });
  return /* @__PURE__ */ R(hx, { ref: i, onClick: () => {
    o(!r);
  }, children: [
    /* @__PURE__ */ R(W1, { children: [
      /* @__PURE__ */ d(mn, { size: 1, children: e }),
      /* @__PURE__ */ d(we, { src: X2, marginLeft: !0, rotate: r, role: "img", alt: "Arrow down icon" })
    ] }),
    r && /* @__PURE__ */ d(px, { children: t.map((a) => /* @__PURE__ */ d(W1, { onClick: () => {
      n(a);
    }, children: /* @__PURE__ */ R(mx, { children: [
      /* @__PURE__ */ d("input", { type: "radio", name: "rows", id: `${a}-row`, defaultChecked: a === e, value: a }),
      /* @__PURE__ */ d(mn, { size: 2, children: a })
    ] }) }, a)) })
  ] });
}, Z1 = ({
  value: e,
  items: t,
  onChange: n
}) => /* @__PURE__ */ R(j, { itemsSpacing: 4, align: "center", children: [
  /* @__PURE__ */ d(sd, { children: "Show rows" }),
  /* @__PURE__ */ d(gx, { value: e, items: t, onChange: n })
] });
var vx = function(e) {
  var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, n = t.literal, r = t.overlap, o = n ? e : ["&"].concat(e);
  function i(a) {
    if (typeof a != "object" || a == null)
      return [];
    if (Array.isArray(a))
      return a.map(i);
    var s = {}, l = {}, c = {};
    return Object.keys(a).forEach(function(u) {
      var f = a[u];
      if (!Array.isArray(f) && n && (f = [f]), (n || Array.isArray(f)) && u.charCodeAt(0) !== 38) {
        var h = void 0;
        f.forEach(function(p, v) {
          if (!(r && h === p) && p != null)
            if (h = p, v === 0 && !n)
              c[u] = p;
            else if (s[o[v]] === void 0) {
              var g;
              s[o[v]] = (g = {}, g[u] = p, g);
            } else
              s[o[v]][u] = p;
        });
      } else typeof f == "object" ? l[u] = i(f) : c[u] = f;
    }), o.forEach(function(u) {
      s[u] && (c[u] = s[u]);
    }), Object.assign(c, l), c;
  }
  return function() {
    for (var a = arguments.length, s = Array(a), l = 0; l < a; l++)
      s[l] = arguments[l];
    return s.map(i);
  };
};
const Co = {
  // there is NO "mobile breakpoint", because in mobile first
  // styles for mobile are defined by default without media
  tablet: 768,
  laptop: 1024,
  desktop: 1280
}, l2 = {
  // mobile: `(max-width:${Breakpoints['tablet'] - 1}px)`,
  tablet: `(min-width:${Co.tablet}px)`,
  laptop: `(min-width:${Co.laptop}px)`,
  desktop: `(min-width:${Co.desktop}px)`
}, yx = vx([`@media ${l2.tablet}`, `@media ${l2.laptop}`, `@media ${l2.desktop}`]), cn = ([e, t, n, r], o) => {
  const a = [l2.desktop, l2.laptop, l2.tablet].map((u) => window.matchMedia(u)), s = () => {
    const u = a.findIndex((f) => f.matches);
    return [r ?? n ?? t, n ?? t, t][u] ?? e;
  }, [l, c] = ve(s);
  return ie(() => {
    const u = () => c(s);
    return u(), a.forEach((f) => f.addListener(u)), () => a.forEach((f) => f.removeListener(u));
  }, [...o]), l;
}, z1 = [5, 10, 25, 50], U1 = T(j).withConfig({
  displayName: "pagination__Container",
  componentId: "sc-1muel29-0"
})(({
  theme: e
}) => e.withMedia({
  height: [80, 48],
  flexDirection: ["column", "row", "row"],
  justifyContent: "space-between",
  padding: ["12px 10px", "12px 20px"],
  margin: ["0 0 10px 0", "0"]
})), G1 = T(we).withConfig({
  displayName: "pagination__MirroredSvgIcon",
  componentId: "sc-1muel29-1"
})(({
  theme: e
}) => ({
  transform: "rotate(180deg)"
})), Cx = ({
  perPage: e = 10,
  itemCount: t = 0,
  pageCount: n = 1,
  currentPage: r = 1,
  setCurrentPage: o = () => {
  },
  setPerPage: i = () => {
  },
  hideRowsPerPage: a = !1,
  totalRowsLabel: s = "total row"
}) => {
  const l = r > 1, c = r > 1, u = r < n, f = n < 1, h = () => o(r - 1), p = () => o(r + 1), v = () => o(1), g = () => o(n), m = (b) => o(b), y = cn([/* @__PURE__ */ R(Fe, { itemsSpacing: 4, children: [
    /* @__PURE__ */ R(j, { itemsSpacing: 4, children: [
      /* @__PURE__ */ d(B0, { color: "secondaryRed", disabled: !l, onClick: v, children: "First" }),
      /* @__PURE__ */ d(F0, { color: "secondaryRed", disabled: !c, onClick: h, children: /* @__PURE__ */ d(G1, { src: y0 }) }),
      /* @__PURE__ */ d($1, { pageCount: n, currentPage: r, onChange: m }),
      /* @__PURE__ */ d(F0, { color: "secondaryRed", disabled: !u, onClick: p, children: /* @__PURE__ */ d(we, { src: y0 }) }),
      /* @__PURE__ */ d(B0, { color: "secondaryRed", disabled: !u, onClick: g, children: "Last" })
    ] }),
    !a && /* @__PURE__ */ d(Z1, { value: e, items: z1, onChange: i })
  ] }), /* @__PURE__ */ R(j, { itemsSpacing: 40, children: [
    !a && /* @__PURE__ */ d(Z1, { value: e, items: z1, onChange: i }),
    /* @__PURE__ */ R(j, { itemsSpacing: 4, align: "center", children: [
      /* @__PURE__ */ d(B0, { disabled: !l, onClick: v, color: "secondaryRed", children: "First" }),
      /* @__PURE__ */ d(F0, { color: "secondaryRed", disabled: !c, onClick: h, children: /* @__PURE__ */ d(G1, { src: y0 }) }),
      /* @__PURE__ */ d($1, { pageCount: n, currentPage: r, onChange: m }),
      /* @__PURE__ */ d(F0, { color: "secondaryRed", disabled: !u, onClick: p, children: /* @__PURE__ */ d(we, { src: y0 }) }),
      /* @__PURE__ */ d(B0, { disabled: !u, onClick: g, color: "secondaryRed", children: "Last" })
    ] })
  ] })], [e, r, n]);
  return f ? /* @__PURE__ */ d(U1, { children: /* @__PURE__ */ d("span", { children: " " }) }) : /* @__PURE__ */ R(U1, { children: [
    /* @__PURE__ */ d(j, { align: "center", children: /* @__PURE__ */ R(V, { size: 3, scale: "xs", variation: "darkGray", children: [
      Ut(t),
      " ",
      s,
      t > 1 && "s"
    ] }) }),
    y
  ] });
}, wx = T(tx).withConfig({
  displayName: "table-loader__TableLoaderRow",
  componentId: "sc-aagv8n-0"
})(({
  theme: e,
  type: t
}) => ({
  height: Ie({
    [c2.TextWithAvatar]: "56px",
    [c2.TextWithIcon]: "52px",
    [c2.TextSingleLine]: "48px"
  }, t)
}));
function bx({
  columnsLength: e,
  rowsLength: t = 10,
  tableRowType: n = c2.TextSingleLine
}) {
  const r = Array(t).fill(void 0), o = Array(e).fill(null);
  return /* @__PURE__ */ d(ye, { children: r.map((i, a) => /* @__PURE__ */ d(wx, { type: n, loading: !0, children: o.map((s, l) => /* @__PURE__ */ d(Xb, { children: /* @__PURE__ */ d(y2, {}) }, "column" + l)) }, "row" + a)) });
}
const xx = T("div").withConfig({
  displayName: "table-error__FailedToFetchWrapper",
  componentId: "sc-1vrch0o-0"
})(({
  theme: e
}) => ({
  height: 400,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center"
})), _x = T(V).withConfig({
  displayName: "table-error__StyledBodyText",
  componentId: "sc-1vrch0o-1"
})(({
  theme: e
}) => ({
  marginTop: 8,
  color: e.styleguideColors.contentSecondary
})), Lx = T(we).withConfig({
  displayName: "table-error__StyledSvgIcon",
  componentId: "sc-1vrch0o-2"
})(({
  theme: e
}) => ({
  path: {
    fill: e.styleguideColors.fillPrimaryRed
  },
  marginBottom: 20
})), Sx = () => /* @__PURE__ */ R(xx, { children: [
  /* @__PURE__ */ d(Lx, { src: Vc, size: 60 }),
  /* @__PURE__ */ d(V, { scale: "lg", lineHeight: "sm", size: 1, children: "Failed to load data" }),
  /* @__PURE__ */ d(_x, { size: 3, scale: "xs", children: "Please try again later" })
] }), Ex = ({
  columnsLength: e
}) => /* @__PURE__ */ d("tr", { children: /* @__PURE__ */ d("td", { colSpan: e, children: /* @__PURE__ */ d(Sx, {}) }) });
var Mx = /* @__PURE__ */ ((e) => (e.ASC = "ASC", e.DESC = "DESC", e))(Mx || {});
const eI = ({
  data: e,
  loading: t,
  error: n,
  renderDataHeaders: r,
  renderPaginatedData: o,
  tableRowType: i = c2.TextWithAvatar,
  ...a
}) => {
  const s = () => {
    const c = r({
      sortingProps: {}
    });
    return Le.isValidElement(c) ? Qd.count(c.props.children) : 0;
  }, l = () => !n && /* @__PURE__ */ d(Cx, { ...a, perPage: a.pageSize ?? 10 });
  return /* @__PURE__ */ d(ix, { renderHeader: () => l(), renderDataHeaders: () => r({
    sortingProps: null
  }), renderData: () => e == null && !n || t ? /* @__PURE__ */ d(bx, { columnsLength: s(), tableRowType: i }) : n ? /* @__PURE__ */ d(Ex, { columnsLength: s() }) : e ? o(e, {
    sortingProps: {}
  }) : /* @__PURE__ */ d(ye, {}), renderFooter: () => l(), ...a });
}, Ix = (e) => e ? "contentRed" : "", Px = T.textarea.withConfig({
  displayName: "textarea__StyledTextarea",
  componentId: "sc-gghw4d-0"
})(({
  theme: e
}) => ({
  height: 124,
  borderRadius: e.borderRadius.base,
  width: "100%",
  padding: 0,
  color: "inherit",
  background: "inherit",
  fontFamily: "inherit",
  fontSize: "inherit",
  border: "none",
  "&::placeholder": {
    color: e.styleguideColors.contentSecondary
  },
  resize: "none"
})), kx = T("div").withConfig({
  displayName: "textarea__TextareaContainer",
  componentId: "sc-gghw4d-1"
})(({
  theme: e,
  disabled: t,
  error: n
}) => ({
  display: "flex",
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "16px",
  borderRadius: e.borderRadius.base,
  color: e.styleguideColors.contentPrimary,
  background: e.styleguideColors.fillSecondary,
  fontFamily: e.typography.fontFamily.primary,
  fontSize: "0.875rem",
  path: {
    fill: e.styleguideColors[Ix(n)]
  },
  ...n && {
    border: `1px solid ${e.styleguideColors.borderRed}`
  },
  ...t && {
    opacity: 0.5,
    color: e.styleguideColors.contentTertiary
  }
})), Tx = T("div").withConfig({
  displayName: "textarea__SuffixContainer",
  componentId: "sc-gghw4d-2"
})(({
  theme: e
}) => ({
  marginLeft: 16
}));
function tI({
  id: e,
  className: t,
  style: n,
  disabled: r,
  label: o,
  rightLabel: i,
  suffixIcon: a,
  prefixIcon: s,
  error: l,
  validationText: c,
  onFocus: u,
  labelFontSize: f = c0.default,
  ...h
}) {
  const p = (v) => {
    v.target.select(), u && u(v);
  };
  return l && (a = /* @__PURE__ */ d(we, { src: br })), /* @__PURE__ */ d(td, { id: e, className: t, style: n, label: o, rightLabel: i, status: l ? Ma.Error : void 0, statusText: c, disabled: r, labelFontSize: f, children: /* @__PURE__ */ R(kx, { error: l, children: [
    /* @__PURE__ */ d(Px, { title: "", disabled: r, onFocus: p, ...h }),
    a && /* @__PURE__ */ d(Tx, { children: a })
  ] }) });
}
const Hx = T(Fe).withConfig({
  displayName: "accordion__AccordionContainer",
  componentId: "sc-1d5ra64-0"
})(({
  isOpen: e,
  backgroundColor: t = "transparent"
}) => ({
  background: e ? t : "transparent",
  width: "100%"
})), Dx = T.div.withConfig({
  displayName: "accordion__StyledContainer",
  componentId: "sc-1d5ra64-1"
})(() => ({
  cursor: "pointer"
}));
function nI({
  children: e,
  renderContent: t,
  disableClickAway: n,
  isOpen: r = !1,
  ...o
}) {
  const [i, a] = ve(r), {
    ref: s
  } = S2({
    callback: () => {
      !n && a(!1);
    }
  }), l = {
    isOpen: i
  };
  return /* @__PURE__ */ R(Hx, { isOpen: i, ...o, children: [
    /* @__PURE__ */ d(Dx, { ref: s, onClick: () => {
      a(!i);
    }, role: "button", "aria-expanded": i, tabIndex: 0, onKeyDown: (c) => {
      c.target === c.currentTarget && (c.key === "Enter" || c.key === " ") && (c.preventDefault(), a(!i));
    }, children: e(l) }),
    i && t(l)
  ] });
}
const Ax = T.div.withConfig({
  displayName: "wizard-tile__StyledWizardTile",
  componentId: "sc-1frlsks-0"
})(({
  theme: e
}) => e.withMedia({
  position: "relative",
  background: e.styleguideColors.backgroundPrimary,
  boxShadow: "0px 2px 4px rgba(143, 144, 152, 0.15)",
  borderRadius: e.borderRadius.base,
  marginBottom: 24,
  height: "100%",
  padding: ["80px 20px", "80px 150px", "80px 200px", "80px 300px"]
}));
function rI(e) {
  return /* @__PURE__ */ d(Ax, { ...e });
}
const Nx = T.div.withConfig({
  displayName: "containers__SettingsContainer",
  componentId: "sc-keh4pe-0"
})(({
  theme: e
}) => e.withMedia({
  background: e.styleguideColors.backgroundTertiary,
  height: "40px",
  width: "100%",
  display: "flex"
})), oI = ({
  children: e
}) => /* @__PURE__ */ d(Nx, { children: e }), j1 = T(V).withConfig({
  displayName: "account__StyledBodyText",
  componentId: "sc-16fucbm-0"
})(({
  theme: e,
  fontSize: t
}) => ({
  color: e.styleguideColors.contentTertiary,
  fontSize: t
})), iI = ({
  name: e,
  hash: t,
  logo: n,
  fontSize: r
}) => /* @__PURE__ */ R(j, { itemsSpacing: 8, align: "center", children: [
  n ? /* @__PURE__ */ d(It, { src: n, size: "small" }) : /* @__PURE__ */ d(It, { hash: t, size: "small" }),
  e ? /* @__PURE__ */ d(j1, { size: 2, monotype: !0, fontSize: r, children: e }) : /* @__PURE__ */ d(j1, { size: 2, monotype: !0, fontSize: r, children: Ot(t) })
] }), Rx = T(j).withConfig({
  displayName: "base-dropdown-menu__Container",
  componentId: "sc-wg4h6a-0"
})(({
  theme: e,
  isOpen: t
}) => ({
  borderRadius: e.borderRadius.base,
  ...!t && {
    display: "none"
  }
})), Ox = T.div.withConfig({
  displayName: "base-dropdown-menu__BaseMenuWrapper",
  componentId: "sc-wg4h6a-1"
})(({
  theme: e
}) => ({
  width: "fit-content",
  height: "auto",
  background: e.styleguideColors.backgroundPrimary,
  filter: e.boxShadow.dropdown,
  borderTop: `5px solid ${e.styleguideColors.fillPrimaryRed}`,
  borderRadius: e.borderRadius.base
})), cd = ({
  opened: e = !1,
  onClose: t,
  children: n,
  className: r
}) => {
  const [o, i] = ve(e);
  ie(() => {
    i(e);
  }, [e]);
  const {
    ref: a
  } = S2({
    callback: () => {
      i(!1), t && t();
    }
  });
  return /* @__PURE__ */ d(Rx, { isOpen: o, ref: a, className: r, children: /* @__PURE__ */ d(Ox, { children: n }) });
}, Bx = T(Fe).withConfig({
  displayName: "dropdown-menu__StyledFlexColumn",
  componentId: "sc-1nekj2e-0"
})(({
  theme: e,
  multiColumn: t,
  padding: n
}) => ({
  padding: n ?? "8px",
  ...t && {
    padding: "8px",
    "& li:hover > *": {
      borderRadius: e.borderRadius.base
    }
  }
})), aI = ({
  children: e,
  multiColumn: t,
  padding: n,
  ...r
}) => /* @__PURE__ */ d(cd, { ...r, children: /* @__PURE__ */ d(Bx, { multiColumn: t, padding: n, children: e }) }), Fx = T(j).withConfig({
  displayName: "dropdown-menu-item__ItemContainer",
  componentId: "sc-hjkoc1-0"
})(({
  theme: e,
  padding: t
}) => ({
  width: "100%",
  cursor: "pointer",
  padding: t ?? "12px 16px",
  ":hover, :active": {
    borderRadius: e.borderRadius.base,
    background: e.styleguideColors.fillSecondary
  }
})), Vx = T.li.withConfig({
  displayName: "dropdown-menu-item__MenuItemWrapper",
  componentId: "sc-hjkoc1-1"
})(({
  theme: e
}) => e.withMedia({
  boxSizing: "border-box",
  display: "flex",
  color: e.styleguideColors.contentPrimary,
  "&:hover": {
    cursor: "pointer",
    borderRadius: e.borderRadius.base,
    "> *": {
      color: [e.styleguideColors.contentBlue],
      fill: [e.styleguideColors.contentBlue],
      background: e.styleguideColors.fillSecondary
    }
  }
})), sI = Le.forwardRef(function(t, n) {
  const {
    padding: r,
    children: o,
    ...i
  } = t;
  return /* @__PURE__ */ d(Vx, { ...i, ref: n, children: /* @__PURE__ */ d(Fx, { padding: r, children: o }) });
}), $x = T.ul.withConfig({
  displayName: "products-menu__ProductsMenuWrapper",
  componentId: "sc-n6ukm0-0"
})(({
  theme: e
}) => ({
  maxWidth: "620px",
  padding: "8px",
  margin: 0
})), cI = ({
  opened: e = !1,
  children: t,
  className: n
}) => {
  const r = cn([Fe, Fe, j], []);
  return /* @__PURE__ */ d(cd, { opened: e, children: /* @__PURE__ */ d($x, { className: n, children: /* @__PURE__ */ d(r, { wrap: "wrap", children: t }) }) });
};
var Go = /* @__PURE__ */ ((e) => (e.light = "light", e.dark = "dark", e))(Go || {});
const Wx = T.span.withConfig({
  displayName: "products-menu-item__ProductItemWrapper",
  componentId: "sc-1ns6tfd-0"
})(({
  theme: e,
  isOpen: t,
  selected: n,
  disabled: r
}) => e.withMedia({
  display: "flex",
  flex: "0 1 auto",
  justifyContent: "center",
  alignItems: "center",
  padding: ["8px 12px", "8px 12px", "16px"],
  width: ["208px", "208px", "172px"],
  height: ["56px", "56px", "137px"],
  "&:hover": {
    borderRadius: e.borderRadius.base,
    background: e.styleguideColors.backgroundSecondary
  },
  ...n && {
    background: e.styleguideColors.backgroundSecondary,
    pointerEvents: "none"
  },
  ...r && {
    color: e.styleguideColors.contentSecondary,
    "&:hover > *": {
      pointerEvents: "none",
      color: e.styleguideColors.contentSecondary
    }
  }
})), K1 = T(V).withConfig({
  displayName: "products-menu-item__StyledBodyText",
  componentId: "sc-1ns6tfd-1"
})(({
  theme: e
}) => e.withMedia({
  whiteSpace: "nowrap",
  color: e.styleguideColors.contentPrimary
})), q1 = {
  light: "assets/icons/ic-sand-clock-light.svg",
  dark: "assets/icons/ic-sand-clock-dark.svg"
}, lI = Le.forwardRef(function({
  nameLabel: t,
  link: n,
  icon: r,
  descriptionText: o,
  selected: i = !1,
  newBadgeLabel: a,
  comingSoonBadgeLabel: s,
  badge: l,
  ...c
}, u) {
  const f = Y2();
  let h;
  l ? h = /* @__PURE__ */ d(V2, { ...l, lineHeight: "xxs" }) : s ? h = /* @__PURE__ */ d(V2, { label: s, variation: "violet", lineHeight: "xxs" }) : a ? h = /* @__PURE__ */ d(V2, { label: a, variation: "green", lineHeight: "xxs" }) : h = /* @__PURE__ */ d(mn, { size: 2, variation: "lightGray", children: o });
  const p = /* @__PURE__ */ d(j, { itemsSpacing: 8, justify: "flex-start", grow: 1, children: /* @__PURE__ */ R(j, { itemsSpacing: 8, grow: 1, children: [
    /* @__PURE__ */ d(we, { src: r || q1[f.themeName], size: 32 }),
    /* @__PURE__ */ R(Fe, { itemsSpacing: 4, children: [
      h,
      /* @__PURE__ */ d(K1, { size: 1, children: t })
    ] })
  ] }) }), v = /* @__PURE__ */ R(Fe, { itemsSpacing: 16, align: "center", justify: "center", grow: 1, children: [
    /* @__PURE__ */ d(we, { src: r || q1[f.themeName], size: 48 }),
    /* @__PURE__ */ R(Fe, { itemsSpacing: 4, align: "center", children: [
      h,
      /* @__PURE__ */ d(K1, { size: 1, children: t })
    ] })
  ] }), g = cn([p, p, v], []);
  return /* @__PURE__ */ d(Wx, { onClick: () => !s && window.open(n, "_blank"), onKeyDown: (m) => {
    s || (m.key === "Enter" || m.key === " ") && (m.preventDefault(), window.open(n, "_blank"));
  }, tabIndex: s ? -1 : 0, selected: i, disabled: !!s, ...c, ref: u, children: g });
});
var V0 = { exports: {} }, En = {}, $0 = { exports: {} }, Dt = {}, W0 = { exports: {} }, Y1;
function ld() {
  return Y1 || (Y1 = 1, (function(e, t) {
    Object.defineProperty(t, "__esModule", {
      value: !0
    }), t.default = u;
    /*!
     * Adapted from jQuery UI core
     *
     * http://jqueryui.com
     *
     * Copyright 2014 jQuery Foundation and other contributors
     * Released under the MIT license.
     * http://jquery.org/license
     *
     * http://api.jqueryui.com/category/ui-core/
     */
    var n = "none", r = "contents", o = /^(input|select|textarea|button|object|iframe)$/;
    function i(f, h) {
      return h.getPropertyValue("overflow") !== "visible" || // if 'overflow: visible' set, check if there is actually any overflow
      f.scrollWidth <= 0 && f.scrollHeight <= 0;
    }
    function a(f) {
      var h = f.offsetWidth <= 0 && f.offsetHeight <= 0;
      if (h && !f.innerHTML) return !0;
      try {
        var p = window.getComputedStyle(f), v = p.getPropertyValue("display");
        return h ? v !== r && i(f, p) : v === n;
      } catch {
        return console.warn("Failed to inspect element style"), !1;
      }
    }
    function s(f) {
      for (var h = f, p = f.getRootNode && f.getRootNode(); h && h !== document.body; ) {
        if (p && h === p && (h = p.host.parentNode), a(h)) return !1;
        h = h.parentNode;
      }
      return !0;
    }
    function l(f, h) {
      var p = f.nodeName.toLowerCase(), v = o.test(p) && !f.disabled || p === "a" && f.href || h;
      return v && s(f);
    }
    function c(f) {
      var h = f.getAttribute("tabindex");
      h === null && (h = void 0);
      var p = isNaN(h);
      return (p || h >= 0) && l(f, !p);
    }
    function u(f) {
      var h = [].slice.call(f.querySelectorAll("*"), 0).reduce(function(p, v) {
        return p.concat(v.shadowRoot ? u(v.shadowRoot) : [v]);
      }, []);
      return h.filter(c);
    }
    e.exports = t.default;
  })(W0, W0.exports)), W0.exports;
}
var X1;
function Zx() {
  if (X1) return Dt;
  X1 = 1, Object.defineProperty(Dt, "__esModule", {
    value: !0
  }), Dt.resetState = a, Dt.log = s, Dt.handleBlur = l, Dt.handleFocus = c, Dt.markForFocusLater = u, Dt.returnFocus = f, Dt.popWithoutFocus = h, Dt.setupScopedFocus = p, Dt.teardownScopedFocus = v;
  var e = ld(), t = n(e);
  function n(g) {
    return g && g.__esModule ? g : { default: g };
  }
  var r = [], o = null, i = !1;
  function a() {
    r = [];
  }
  function s() {
    process.env.NODE_ENV !== "production" && (console.log("focusManager ----------"), r.forEach(function(g) {
      var m = g || {};
      console.log(m.nodeName, m.className, m.id);
    }), console.log("end focusManager ----------"));
  }
  function l() {
    i = !0;
  }
  function c() {
    if (i) {
      if (i = !1, !o)
        return;
      setTimeout(function() {
        if (!o.contains(document.activeElement)) {
          var g = (0, t.default)(o)[0] || o;
          g.focus();
        }
      }, 0);
    }
  }
  function u() {
    r.push(document.activeElement);
  }
  function f() {
    var g = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !1, m = null;
    try {
      r.length !== 0 && (m = r.pop(), m.focus({ preventScroll: g }));
      return;
    } catch {
      console.warn(["You tried to return focus to", m, "but it is not in the DOM anymore"].join(" "));
    }
  }
  function h() {
    r.length > 0 && r.pop();
  }
  function p(g) {
    o = g, window.addEventListener ? (window.addEventListener("blur", l, !1), document.addEventListener("focus", c, !0)) : (window.attachEvent("onBlur", l), document.attachEvent("onFocus", c));
  }
  function v() {
    o = null, window.addEventListener ? (window.removeEventListener("blur", l), document.removeEventListener("focus", c)) : (window.detachEvent("onBlur", l), document.detachEvent("onFocus", c));
  }
  return Dt;
}
var Z0 = { exports: {} }, Q1;
function zx() {
  return Q1 || (Q1 = 1, (function(e, t) {
    Object.defineProperty(t, "__esModule", {
      value: !0
    }), t.default = a;
    var n = ld(), r = o(n);
    function o(s) {
      return s && s.__esModule ? s : { default: s };
    }
    function i() {
      var s = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : document;
      return s.activeElement.shadowRoot ? i(s.activeElement.shadowRoot) : s.activeElement;
    }
    function a(s, l) {
      var c = (0, r.default)(s);
      if (!c.length) {
        l.preventDefault();
        return;
      }
      var u = void 0, f = l.shiftKey, h = c[0], p = c[c.length - 1], v = i();
      if (s === v) {
        if (!f) return;
        u = p;
      }
      if (p === v && !f && (u = h), h === v && f && (u = p), u) {
        l.preventDefault(), u.focus();
        return;
      }
      var g = /(\bChrome\b|\bSafari\b)\//.exec(navigator.userAgent), m = g != null && g[1] != "Chrome" && /\biPod\b|\biPad\b/g.exec(navigator.userAgent) == null;
      if (m) {
        var _ = c.indexOf(v);
        if (_ > -1 && (_ += f ? -1 : 1), u = c[_], typeof u > "u") {
          l.preventDefault(), u = f ? p : h, u.focus();
          return;
        }
        l.preventDefault(), u.focus();
      }
    }
    e.exports = t.default;
  })(Z0, Z0.exports)), Z0.exports;
}
var Vt = {}, wo, J1;
function Ux() {
  if (J1) return wo;
  J1 = 1;
  var e = process.env.NODE_ENV !== "production", t = function() {
  };
  if (e) {
    var n = function(o, i) {
      var a = arguments.length;
      i = new Array(a > 1 ? a - 1 : 0);
      for (var s = 1; s < a; s++)
        i[s - 1] = arguments[s];
      var l = 0, c = "Warning: " + o.replace(/%s/g, function() {
        return i[l++];
      });
      typeof console < "u" && console.error(c);
      try {
        throw new Error(c);
      } catch {
      }
    };
    t = function(r, o, i) {
      var a = arguments.length;
      i = new Array(a > 2 ? a - 2 : 0);
      for (var s = 2; s < a; s++)
        i[s - 2] = arguments[s];
      if (o === void 0)
        throw new Error(
          "`warning(condition, format, ...args)` requires a warning message argument"
        );
      r || n.apply(null, [o].concat(i));
    };
  }
  return wo = t, wo;
}
var qt = {}, bo = { exports: {} };
/*!
  Copyright (c) 2015 Jed Watson.
  Based on code that is Copyright 2013-2015, Facebook, Inc.
  All rights reserved.
*/
var ec;
function Gx() {
  return ec || (ec = 1, (function(e) {
    (function() {
      var t = !!(typeof window < "u" && window.document && window.document.createElement), n = {
        canUseDOM: t,
        canUseWorkers: typeof Worker < "u",
        canUseEventListeners: t && !!(window.addEventListener || window.attachEvent),
        canUseViewport: t && !!window.screen
      };
      e.exports ? e.exports = n : window.ExecutionEnvironment = n;
    })();
  })(bo)), bo.exports;
}
var tc;
function Ia() {
  if (tc) return qt;
  tc = 1, Object.defineProperty(qt, "__esModule", {
    value: !0
  }), qt.canUseDOM = qt.SafeNodeList = qt.SafeHTMLCollection = void 0;
  var e = Gx(), t = n(e);
  function n(i) {
    return i && i.__esModule ? i : { default: i };
  }
  var r = t.default, o = r.canUseDOM ? window.HTMLElement : {};
  return qt.SafeHTMLCollection = r.canUseDOM ? window.HTMLCollection : {}, qt.SafeNodeList = r.canUseDOM ? window.NodeList : {}, qt.canUseDOM = r.canUseDOM, qt.default = o, qt;
}
var nc;
function ud() {
  if (nc) return Vt;
  nc = 1, Object.defineProperty(Vt, "__esModule", {
    value: !0
  }), Vt.resetState = i, Vt.log = a, Vt.assertNodeList = s, Vt.setElement = l, Vt.validateElement = c, Vt.hide = u, Vt.show = f, Vt.documentNotReadyOrSSRTesting = h;
  var e = Ux(), t = r(e), n = Ia();
  function r(p) {
    return p && p.__esModule ? p : { default: p };
  }
  var o = null;
  function i() {
    o && (o.removeAttribute ? o.removeAttribute("aria-hidden") : o.length != null ? o.forEach(function(p) {
      return p.removeAttribute("aria-hidden");
    }) : document.querySelectorAll(o).forEach(function(p) {
      return p.removeAttribute("aria-hidden");
    })), o = null;
  }
  function a() {
    if (process.env.NODE_ENV !== "production") {
      var p = o || {};
      console.log("ariaAppHider ----------"), console.log(p.nodeName, p.className, p.id), console.log("end ariaAppHider ----------");
    }
  }
  function s(p, v) {
    if (!p || !p.length)
      throw new Error("react-modal: No elements were found for selector " + v + ".");
  }
  function l(p) {
    var v = p;
    if (typeof v == "string" && n.canUseDOM) {
      var g = document.querySelectorAll(v);
      s(g, v), v = g;
    }
    return o = v || o, o;
  }
  function c(p) {
    var v = p || o;
    return v ? Array.isArray(v) || v instanceof HTMLCollection || v instanceof NodeList ? v : [v] : ((0, t.default)(!1, ["react-modal: App element is not defined.", "Please use `Modal.setAppElement(el)` or set `appElement={el}`.", "This is needed so screen readers don't see main content", "when modal is opened. It is not recommended, but you can opt-out", "by setting `ariaHideApp={false}`."].join(" ")), []);
  }
  function u(p) {
    var v = !0, g = !1, m = void 0;
    try {
      for (var _ = c(p)[Symbol.iterator](), w; !(v = (w = _.next()).done); v = !0) {
        var y = w.value;
        y.setAttribute("aria-hidden", "true");
      }
    } catch (b) {
      g = !0, m = b;
    } finally {
      try {
        !v && _.return && _.return();
      } finally {
        if (g)
          throw m;
      }
    }
  }
  function f(p) {
    var v = !0, g = !1, m = void 0;
    try {
      for (var _ = c(p)[Symbol.iterator](), w; !(v = (w = _.next()).done); v = !0) {
        var y = w.value;
        y.removeAttribute("aria-hidden");
      }
    } catch (b) {
      g = !0, m = b;
    } finally {
      try {
        !v && _.return && _.return();
      } finally {
        if (g)
          throw m;
      }
    }
  }
  function h() {
    o = null;
  }
  return Vt;
}
var Fn = {}, rc;
function jx() {
  if (rc) return Fn;
  rc = 1, Object.defineProperty(Fn, "__esModule", {
    value: !0
  }), Fn.resetState = r, Fn.log = o;
  var e = {}, t = {};
  function n(c, u) {
    c.classList.remove(u);
  }
  function r() {
    var c = document.getElementsByTagName("html")[0];
    for (var u in e)
      n(c, e[u]);
    var f = document.body;
    for (var h in t)
      n(f, t[h]);
    e = {}, t = {};
  }
  function o() {
    if (process.env.NODE_ENV !== "production") {
      var c = document.getElementsByTagName("html")[0].className, u = `Show tracked classes:

`;
      u += "<html /> (" + c + `):
  `;
      for (var f in e)
        u += "  " + f + " " + e[f] + `
  `;
      c = document.body.className, u += `

doc.body (` + c + `):
  `;
      for (var h in t)
        u += "  " + h + " " + t[h] + `
  `;
      u += `
`, console.log(u);
    }
  }
  var i = function(u, f) {
    return u[f] || (u[f] = 0), u[f] += 1, f;
  }, a = function(u, f) {
    return u[f] && (u[f] -= 1), f;
  }, s = function(u, f, h) {
    h.forEach(function(p) {
      i(f, p), u.add(p);
    });
  }, l = function(u, f, h) {
    h.forEach(function(p) {
      a(f, p), f[p] === 0 && u.remove(p);
    });
  };
  return Fn.add = function(u, f) {
    return s(u.classList, u.nodeName.toLowerCase() == "html" ? e : t, f.split(" "));
  }, Fn.remove = function(u, f) {
    return l(u.classList, u.nodeName.toLowerCase() == "html" ? e : t, f.split(" "));
  }, Fn;
}
var i2 = {}, oc;
function dd() {
  if (oc) return i2;
  oc = 1, Object.defineProperty(i2, "__esModule", {
    value: !0
  }), i2.log = r, i2.resetState = o;
  function e(i, a) {
    if (!(i instanceof a))
      throw new TypeError("Cannot call a class as a function");
  }
  var t = function i() {
    var a = this;
    e(this, i), this.register = function(s) {
      if (a.openInstances.indexOf(s) !== -1) {
        process.env.NODE_ENV !== "production" && console.warn("React-Modal: Cannot register modal instance that's already open");
        return;
      }
      a.openInstances.push(s), a.emit("register");
    }, this.deregister = function(s) {
      var l = a.openInstances.indexOf(s);
      if (l === -1) {
        process.env.NODE_ENV !== "production" && console.warn("React-Modal: Unable to deregister " + s + " as it was never registered");
        return;
      }
      a.openInstances.splice(l, 1), a.emit("deregister");
    }, this.subscribe = function(s) {
      a.subscribers.push(s);
    }, this.emit = function(s) {
      a.subscribers.forEach(function(l) {
        return l(
          s,
          // shallow copy to avoid accidental mutation
          a.openInstances.slice()
        );
      });
    }, this.openInstances = [], this.subscribers = [];
  }, n = new t();
  function r() {
    console.log("portalOpenInstances ----------"), console.log(n.openInstances.length), n.openInstances.forEach(function(i) {
      return console.log(i);
    }), console.log("end portalOpenInstances ----------");
  }
  function o() {
    n = new t();
  }
  return i2.default = n, i2;
}
var R2 = {}, ic;
function Kx() {
  if (ic) return R2;
  ic = 1, Object.defineProperty(R2, "__esModule", {
    value: !0
  }), R2.resetState = a, R2.log = s;
  var e = dd(), t = n(e);
  function n(u) {
    return u && u.__esModule ? u : { default: u };
  }
  var r = void 0, o = void 0, i = [];
  function a() {
    for (var u = [r, o], f = 0; f < u.length; f++) {
      var h = u[f];
      h && h.parentNode && h.parentNode.removeChild(h);
    }
    r = o = null, i = [];
  }
  function s() {
    console.log("bodyTrap ----------"), console.log(i.length);
    for (var u = [r, o], f = 0; f < u.length; f++) {
      var h = u[f], p = h || {};
      console.log(p.nodeName, p.className, p.id);
    }
    console.log("edn bodyTrap ----------");
  }
  function l() {
    if (i.length === 0) {
      process.env.NODE_ENV !== "production" && console.warn("React-Modal: Open instances > 0 expected");
      return;
    }
    i[i.length - 1].focusContent();
  }
  function c(u, f) {
    !r && !o && (r = document.createElement("div"), r.setAttribute("data-react-modal-body-trap", ""), r.style.position = "absolute", r.style.opacity = "0", r.setAttribute("tabindex", "0"), r.addEventListener("focus", l), o = r.cloneNode(), o.addEventListener("focus", l)), i = f, i.length > 0 ? (document.body.firstChild !== r && document.body.insertBefore(r, document.body.firstChild), document.body.lastChild !== o && document.body.appendChild(o)) : (r.parentElement && r.parentElement.removeChild(r), o.parentElement && o.parentElement.removeChild(o));
  }
  return t.default.subscribe(c), R2;
}
var ac;
function qx() {
  return ac || (ac = 1, (function(e, t) {
    Object.defineProperty(t, "__esModule", {
      value: !0
    });
    var n = Object.assign || function(x) {
      for (var D = 1; D < arguments.length; D++) {
        var B = arguments[D];
        for (var E in B)
          Object.prototype.hasOwnProperty.call(B, E) && (x[E] = B[E]);
      }
      return x;
    }, r = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(x) {
      return typeof x;
    } : function(x) {
      return x && typeof Symbol == "function" && x.constructor === Symbol && x !== Symbol.prototype ? "symbol" : typeof x;
    }, o = /* @__PURE__ */ (function() {
      function x(D, B) {
        for (var E = 0; E < B.length; E++) {
          var k = B[E];
          k.enumerable = k.enumerable || !1, k.configurable = !0, "value" in k && (k.writable = !0), Object.defineProperty(D, k.key, k);
        }
      }
      return function(D, B, E) {
        return B && x(D.prototype, B), E && x(D, E), D;
      };
    })(), i = Le, a = /* @__PURE__ */ Oi(), s = C(a), l = Zx(), c = b(l), u = zx(), f = C(u), h = ud(), p = b(h), v = jx(), g = b(v), m = Ia(), _ = C(m), w = dd(), y = C(w);
    Kx();
    function b(x) {
      if (x && x.__esModule)
        return x;
      var D = {};
      if (x != null)
        for (var B in x)
          Object.prototype.hasOwnProperty.call(x, B) && (D[B] = x[B]);
      return D.default = x, D;
    }
    function C(x) {
      return x && x.__esModule ? x : { default: x };
    }
    function P(x, D) {
      if (!(x instanceof D))
        throw new TypeError("Cannot call a class as a function");
    }
    function O(x, D) {
      if (!x)
        throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return D && (typeof D == "object" || typeof D == "function") ? D : x;
    }
    function N(x, D) {
      if (typeof D != "function" && D !== null)
        throw new TypeError("Super expression must either be null or a function, not " + typeof D);
      x.prototype = Object.create(D && D.prototype, { constructor: { value: x, enumerable: !1, writable: !0, configurable: !0 } }), D && (Object.setPrototypeOf ? Object.setPrototypeOf(x, D) : x.__proto__ = D);
    }
    var U = {
      overlay: "ReactModal__Overlay",
      content: "ReactModal__Content"
    }, F = function(D) {
      return D.code === "Tab" || D.keyCode === 9;
    }, S = function(D) {
      return D.code === "Escape" || D.keyCode === 27;
    }, H = 0, I = (function(x) {
      N(D, x);
      function D(B) {
        P(this, D);
        var E = O(this, (D.__proto__ || Object.getPrototypeOf(D)).call(this, B));
        return E.setOverlayRef = function(k) {
          E.overlay = k, E.props.overlayRef && E.props.overlayRef(k);
        }, E.setContentRef = function(k) {
          E.content = k, E.props.contentRef && E.props.contentRef(k);
        }, E.afterClose = function() {
          var k = E.props, Z = k.appElement, M = k.ariaHideApp, L = k.htmlOpenClassName, A = k.bodyOpenClassName, $ = k.parentSelector, W = $ && $().ownerDocument || document;
          A && g.remove(W.body, A), L && g.remove(W.getElementsByTagName("html")[0], L), M && H > 0 && (H -= 1, H === 0 && p.show(Z)), E.props.shouldFocusAfterRender && (E.props.shouldReturnFocusAfterClose ? (c.returnFocus(E.props.preventScroll), c.teardownScopedFocus()) : c.popWithoutFocus()), E.props.onAfterClose && E.props.onAfterClose(), y.default.deregister(E);
        }, E.open = function() {
          E.beforeOpen(), E.state.afterOpen && E.state.beforeClose ? (clearTimeout(E.closeTimer), E.setState({ beforeClose: !1 })) : (E.props.shouldFocusAfterRender && (c.setupScopedFocus(E.node), c.markForFocusLater()), E.setState({ isOpen: !0 }, function() {
            E.openAnimationFrame = requestAnimationFrame(function() {
              E.setState({ afterOpen: !0 }), E.props.isOpen && E.props.onAfterOpen && E.props.onAfterOpen({
                overlayEl: E.overlay,
                contentEl: E.content
              });
            });
          }));
        }, E.close = function() {
          E.props.closeTimeoutMS > 0 ? E.closeWithTimeout() : E.closeWithoutTimeout();
        }, E.focusContent = function() {
          return E.content && !E.contentHasFocus() && E.content.focus({ preventScroll: !0 });
        }, E.closeWithTimeout = function() {
          var k = Date.now() + E.props.closeTimeoutMS;
          E.setState({ beforeClose: !0, closesAt: k }, function() {
            E.closeTimer = setTimeout(E.closeWithoutTimeout, E.state.closesAt - Date.now());
          });
        }, E.closeWithoutTimeout = function() {
          E.setState({
            beforeClose: !1,
            isOpen: !1,
            afterOpen: !1,
            closesAt: null
          }, E.afterClose);
        }, E.handleKeyDown = function(k) {
          F(k) && (0, f.default)(E.content, k), E.props.shouldCloseOnEsc && S(k) && (k.stopPropagation(), E.requestClose(k));
        }, E.handleOverlayOnClick = function(k) {
          E.shouldClose === null && (E.shouldClose = !0), E.shouldClose && E.props.shouldCloseOnOverlayClick && (E.ownerHandlesClose() ? E.requestClose(k) : E.focusContent()), E.shouldClose = null;
        }, E.handleContentOnMouseUp = function() {
          E.shouldClose = !1;
        }, E.handleOverlayOnMouseDown = function(k) {
          !E.props.shouldCloseOnOverlayClick && k.target == E.overlay && k.preventDefault();
        }, E.handleContentOnClick = function() {
          E.shouldClose = !1;
        }, E.handleContentOnMouseDown = function() {
          E.shouldClose = !1;
        }, E.requestClose = function(k) {
          return E.ownerHandlesClose() && E.props.onRequestClose(k);
        }, E.ownerHandlesClose = function() {
          return E.props.onRequestClose;
        }, E.shouldBeClosed = function() {
          return !E.state.isOpen && !E.state.beforeClose;
        }, E.contentHasFocus = function() {
          return document.activeElement === E.content || E.content.contains(document.activeElement);
        }, E.buildClassName = function(k, Z) {
          var M = (typeof Z > "u" ? "undefined" : r(Z)) === "object" ? Z : {
            base: U[k],
            afterOpen: U[k] + "--after-open",
            beforeClose: U[k] + "--before-close"
          }, L = M.base;
          return E.state.afterOpen && (L = L + " " + M.afterOpen), E.state.beforeClose && (L = L + " " + M.beforeClose), typeof Z == "string" && Z ? L + " " + Z : L;
        }, E.attributesFromObject = function(k, Z) {
          return Object.keys(Z).reduce(function(M, L) {
            return M[k + "-" + L] = Z[L], M;
          }, {});
        }, E.state = {
          afterOpen: !1,
          beforeClose: !1
        }, E.shouldClose = null, E.moveFromContentToOverlay = null, E;
      }
      return o(D, [{
        key: "componentDidMount",
        value: function() {
          this.props.isOpen && this.open();
        }
      }, {
        key: "componentDidUpdate",
        value: function(E, k) {
          process.env.NODE_ENV !== "production" && (E.bodyOpenClassName !== this.props.bodyOpenClassName && console.warn('React-Modal: "bodyOpenClassName" prop has been modified. This may cause unexpected behavior when multiple modals are open.'), E.htmlOpenClassName !== this.props.htmlOpenClassName && console.warn('React-Modal: "htmlOpenClassName" prop has been modified. This may cause unexpected behavior when multiple modals are open.')), this.props.isOpen && !E.isOpen ? this.open() : !this.props.isOpen && E.isOpen && this.close(), this.props.shouldFocusAfterRender && this.state.isOpen && !k.isOpen && this.focusContent();
        }
      }, {
        key: "componentWillUnmount",
        value: function() {
          this.state.isOpen && this.afterClose(), clearTimeout(this.closeTimer), cancelAnimationFrame(this.openAnimationFrame);
        }
      }, {
        key: "beforeOpen",
        value: function() {
          var E = this.props, k = E.appElement, Z = E.ariaHideApp, M = E.htmlOpenClassName, L = E.bodyOpenClassName, A = E.parentSelector, $ = A && A().ownerDocument || document;
          L && g.add($.body, L), M && g.add($.getElementsByTagName("html")[0], M), Z && (H += 1, p.hide(k)), y.default.register(this);
        }
        // Don't steal focus from inner elements
      }, {
        key: "render",
        value: function() {
          var E = this.props, k = E.id, Z = E.className, M = E.overlayClassName, L = E.defaultStyles, A = E.children, $ = Z ? {} : L.content, W = M ? {} : L.overlay;
          if (this.shouldBeClosed())
            return null;
          var K = {
            ref: this.setOverlayRef,
            className: this.buildClassName("overlay", M),
            style: n({}, W, this.props.style.overlay),
            onClick: this.handleOverlayOnClick,
            onMouseDown: this.handleOverlayOnMouseDown
          }, G = n({
            id: k,
            ref: this.setContentRef,
            style: n({}, $, this.props.style.content),
            className: this.buildClassName("content", Z),
            tabIndex: "-1",
            onKeyDown: this.handleKeyDown,
            onMouseDown: this.handleContentOnMouseDown,
            onMouseUp: this.handleContentOnMouseUp,
            onClick: this.handleContentOnClick,
            role: this.props.role,
            "aria-label": this.props.contentLabel
          }, this.attributesFromObject("aria", n({ modal: !0 }, this.props.aria)), this.attributesFromObject("data", this.props.data || {}), {
            "data-testid": this.props.testId
          }), q = this.props.contentElement(G, A);
          return this.props.overlayElement(K, q);
        }
      }]), D;
    })(i.Component);
    I.defaultProps = {
      style: {
        overlay: {},
        content: {}
      },
      defaultStyles: {}
    }, I.propTypes = {
      isOpen: s.default.bool.isRequired,
      defaultStyles: s.default.shape({
        content: s.default.object,
        overlay: s.default.object
      }),
      style: s.default.shape({
        content: s.default.object,
        overlay: s.default.object
      }),
      className: s.default.oneOfType([s.default.string, s.default.object]),
      overlayClassName: s.default.oneOfType([s.default.string, s.default.object]),
      parentSelector: s.default.func,
      bodyOpenClassName: s.default.string,
      htmlOpenClassName: s.default.string,
      ariaHideApp: s.default.bool,
      appElement: s.default.oneOfType([s.default.instanceOf(_.default), s.default.instanceOf(m.SafeHTMLCollection), s.default.instanceOf(m.SafeNodeList), s.default.arrayOf(s.default.instanceOf(_.default))]),
      onAfterOpen: s.default.func,
      onAfterClose: s.default.func,
      onRequestClose: s.default.func,
      closeTimeoutMS: s.default.number,
      shouldFocusAfterRender: s.default.bool,
      shouldCloseOnOverlayClick: s.default.bool,
      shouldReturnFocusAfterClose: s.default.bool,
      preventScroll: s.default.bool,
      role: s.default.string,
      contentLabel: s.default.string,
      aria: s.default.object,
      data: s.default.object,
      children: s.default.node,
      shouldCloseOnEsc: s.default.bool,
      overlayRef: s.default.func,
      contentRef: s.default.func,
      id: s.default.string,
      overlayElement: s.default.func,
      contentElement: s.default.func,
      testId: s.default.string
    }, t.default = I, e.exports = t.default;
  })($0, $0.exports)), $0.exports;
}
function fd() {
  var e = this.constructor.getDerivedStateFromProps(this.props, this.state);
  e != null && this.setState(e);
}
function hd(e) {
  function t(n) {
    var r = this.constructor.getDerivedStateFromProps(e, n);
    return r ?? null;
  }
  this.setState(t.bind(this));
}
function pd(e, t) {
  try {
    var n = this.props, r = this.state;
    this.props = e, this.state = t, this.__reactInternalSnapshotFlag = !0, this.__reactInternalSnapshot = this.getSnapshotBeforeUpdate(
      n,
      r
    );
  } finally {
    this.props = n, this.state = r;
  }
}
fd.__suppressDeprecationWarning = !0;
hd.__suppressDeprecationWarning = !0;
pd.__suppressDeprecationWarning = !0;
function Yx(e) {
  var t = e.prototype;
  if (!t || !t.isReactComponent)
    throw new Error("Can only polyfill class components");
  if (typeof e.getDerivedStateFromProps != "function" && typeof t.getSnapshotBeforeUpdate != "function")
    return e;
  var n = null, r = null, o = null;
  if (typeof t.componentWillMount == "function" ? n = "componentWillMount" : typeof t.UNSAFE_componentWillMount == "function" && (n = "UNSAFE_componentWillMount"), typeof t.componentWillReceiveProps == "function" ? r = "componentWillReceiveProps" : typeof t.UNSAFE_componentWillReceiveProps == "function" && (r = "UNSAFE_componentWillReceiveProps"), typeof t.componentWillUpdate == "function" ? o = "componentWillUpdate" : typeof t.UNSAFE_componentWillUpdate == "function" && (o = "UNSAFE_componentWillUpdate"), n !== null || r !== null || o !== null) {
    var i = e.displayName || e.name, a = typeof e.getDerivedStateFromProps == "function" ? "getDerivedStateFromProps()" : "getSnapshotBeforeUpdate()";
    throw Error(
      `Unsafe legacy lifecycles will not be called for components using new component APIs.

` + i + " uses " + a + " but also contains the following legacy lifecycles:" + (n !== null ? `
  ` + n : "") + (r !== null ? `
  ` + r : "") + (o !== null ? `
  ` + o : "") + `

The above lifecycles should be removed. Learn more about this warning here:
https://fb.me/react-async-component-lifecycle-hooks`
    );
  }
  if (typeof e.getDerivedStateFromProps == "function" && (t.componentWillMount = fd, t.componentWillReceiveProps = hd), typeof t.getSnapshotBeforeUpdate == "function") {
    if (typeof t.componentDidUpdate != "function")
      throw new Error(
        "Cannot polyfill getSnapshotBeforeUpdate() for components that do not define componentDidUpdate() on the prototype"
      );
    t.componentWillUpdate = pd;
    var s = t.componentDidUpdate;
    t.componentDidUpdate = function(c, u, f) {
      var h = this.__reactInternalSnapshotFlag ? this.__reactInternalSnapshot : f;
      s.call(this, c, u, h);
    };
  }
  return e;
}
const Xx = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  polyfill: Yx
}, Symbol.toStringTag, { value: "Module" })), Qx = /* @__PURE__ */ M5(Xx);
var sc;
function Jx() {
  if (sc) return En;
  sc = 1, Object.defineProperty(En, "__esModule", {
    value: !0
  }), En.bodyOpenClassName = En.portalClassName = void 0;
  var e = Object.assign || function(S) {
    for (var H = 1; H < arguments.length; H++) {
      var I = arguments[H];
      for (var x in I)
        Object.prototype.hasOwnProperty.call(I, x) && (S[x] = I[x]);
    }
    return S;
  }, t = /* @__PURE__ */ (function() {
    function S(H, I) {
      for (var x = 0; x < I.length; x++) {
        var D = I[x];
        D.enumerable = D.enumerable || !1, D.configurable = !0, "value" in D && (D.writable = !0), Object.defineProperty(H, D.key, D);
      }
    }
    return function(H, I, x) {
      return I && S(H.prototype, I), x && S(H, x), H;
    };
  })(), n = Le, r = m(n), o = a4, i = m(o), a = /* @__PURE__ */ Oi(), s = m(a), l = qx(), c = m(l), u = ud(), f = g(u), h = Ia(), p = m(h), v = Qx;
  function g(S) {
    if (S && S.__esModule)
      return S;
    var H = {};
    if (S != null)
      for (var I in S)
        Object.prototype.hasOwnProperty.call(S, I) && (H[I] = S[I]);
    return H.default = S, H;
  }
  function m(S) {
    return S && S.__esModule ? S : { default: S };
  }
  function _(S, H) {
    if (!(S instanceof H))
      throw new TypeError("Cannot call a class as a function");
  }
  function w(S, H) {
    if (!S)
      throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return H && (typeof H == "object" || typeof H == "function") ? H : S;
  }
  function y(S, H) {
    if (typeof H != "function" && H !== null)
      throw new TypeError("Super expression must either be null or a function, not " + typeof H);
    S.prototype = Object.create(H && H.prototype, { constructor: { value: S, enumerable: !1, writable: !0, configurable: !0 } }), H && (Object.setPrototypeOf ? Object.setPrototypeOf(S, H) : S.__proto__ = H);
  }
  var b = En.portalClassName = "ReactModalPortal", C = En.bodyOpenClassName = "ReactModal__Body--open", P = h.canUseDOM && i.default.createPortal !== void 0, O = function(H) {
    return document.createElement(H);
  }, N = function() {
    return P ? i.default.createPortal : i.default.unstable_renderSubtreeIntoContainer;
  };
  function U(S) {
    return S();
  }
  var F = (function(S) {
    y(H, S);
    function H() {
      var I, x, D, B;
      _(this, H);
      for (var E = arguments.length, k = Array(E), Z = 0; Z < E; Z++)
        k[Z] = arguments[Z];
      return B = (x = (D = w(this, (I = H.__proto__ || Object.getPrototypeOf(H)).call.apply(I, [this].concat(k))), D), D.removePortal = function() {
        !P && i.default.unmountComponentAtNode(D.node);
        var M = U(D.props.parentSelector);
        M && M.contains(D.node) ? M.removeChild(D.node) : console.warn('React-Modal: "parentSelector" prop did not returned any DOM element. Make sure that the parent element is unmounted to avoid any memory leaks.');
      }, D.portalRef = function(M) {
        D.portal = M;
      }, D.renderPortal = function(M) {
        var L = N(), A = L(D, r.default.createElement(c.default, e({ defaultStyles: H.defaultStyles }, M)), D.node);
        D.portalRef(A);
      }, x), w(D, B);
    }
    return t(H, [{
      key: "componentDidMount",
      value: function() {
        if (h.canUseDOM) {
          P || (this.node = O("div")), this.node.className = this.props.portalClassName;
          var x = U(this.props.parentSelector);
          x.appendChild(this.node), !P && this.renderPortal(this.props);
        }
      }
    }, {
      key: "getSnapshotBeforeUpdate",
      value: function(x) {
        var D = U(x.parentSelector), B = U(this.props.parentSelector);
        return { prevParent: D, nextParent: B };
      }
    }, {
      key: "componentDidUpdate",
      value: function(x, D, B) {
        if (h.canUseDOM) {
          var E = this.props, k = E.isOpen, Z = E.portalClassName;
          x.portalClassName !== Z && (this.node.className = Z);
          var M = B.prevParent, L = B.nextParent;
          L !== M && (M.removeChild(this.node), L.appendChild(this.node)), !(!x.isOpen && !k) && !P && this.renderPortal(this.props);
        }
      }
    }, {
      key: "componentWillUnmount",
      value: function() {
        if (!(!h.canUseDOM || !this.node || !this.portal)) {
          var x = this.portal.state, D = Date.now(), B = x.isOpen && this.props.closeTimeoutMS && (x.closesAt || D + this.props.closeTimeoutMS);
          B ? (x.beforeClose || this.portal.closeWithTimeout(), setTimeout(this.removePortal, B - D)) : this.removePortal();
        }
      }
    }, {
      key: "render",
      value: function() {
        if (!h.canUseDOM || !P)
          return null;
        !this.node && P && (this.node = O("div"));
        var x = N();
        return x(r.default.createElement(c.default, e({
          ref: this.portalRef,
          defaultStyles: H.defaultStyles
        }, this.props)), this.node);
      }
    }], [{
      key: "setAppElement",
      value: function(x) {
        f.setElement(x);
      }
      /* eslint-disable react/no-unused-prop-types */
      /* eslint-enable react/no-unused-prop-types */
    }]), H;
  })(n.Component);
  return F.propTypes = {
    isOpen: s.default.bool.isRequired,
    style: s.default.shape({
      content: s.default.object,
      overlay: s.default.object
    }),
    portalClassName: s.default.string,
    bodyOpenClassName: s.default.string,
    htmlOpenClassName: s.default.string,
    className: s.default.oneOfType([s.default.string, s.default.shape({
      base: s.default.string.isRequired,
      afterOpen: s.default.string.isRequired,
      beforeClose: s.default.string.isRequired
    })]),
    overlayClassName: s.default.oneOfType([s.default.string, s.default.shape({
      base: s.default.string.isRequired,
      afterOpen: s.default.string.isRequired,
      beforeClose: s.default.string.isRequired
    })]),
    appElement: s.default.oneOfType([s.default.instanceOf(p.default), s.default.instanceOf(h.SafeHTMLCollection), s.default.instanceOf(h.SafeNodeList), s.default.arrayOf(s.default.instanceOf(p.default))]),
    onAfterOpen: s.default.func,
    onRequestClose: s.default.func,
    closeTimeoutMS: s.default.number,
    ariaHideApp: s.default.bool,
    shouldFocusAfterRender: s.default.bool,
    shouldCloseOnOverlayClick: s.default.bool,
    shouldReturnFocusAfterClose: s.default.bool,
    preventScroll: s.default.bool,
    parentSelector: s.default.func,
    aria: s.default.object,
    data: s.default.object,
    role: s.default.string,
    contentLabel: s.default.string,
    shouldCloseOnEsc: s.default.bool,
    overlayRef: s.default.func,
    contentRef: s.default.func,
    id: s.default.string,
    overlayElement: s.default.func,
    contentElement: s.default.func
  }, F.defaultProps = {
    isOpen: !1,
    portalClassName: b,
    bodyOpenClassName: C,
    role: "dialog",
    ariaHideApp: !0,
    closeTimeoutMS: 0,
    shouldFocusAfterRender: !0,
    shouldCloseOnEsc: !0,
    shouldCloseOnOverlayClick: !0,
    shouldReturnFocusAfterClose: !0,
    preventScroll: !1,
    parentSelector: function() {
      return document.body;
    },
    overlayElement: function(H, I) {
      return r.default.createElement(
        "div",
        H,
        I
      );
    },
    contentElement: function(H, I) {
      return r.default.createElement(
        "div",
        H,
        I
      );
    }
  }, F.defaultStyles = {
    overlay: {
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: "rgba(255, 255, 255, 0.75)"
    },
    content: {
      position: "absolute",
      top: "40px",
      left: "40px",
      right: "40px",
      bottom: "40px",
      border: "1px solid #ccc",
      background: "#fff",
      overflow: "auto",
      WebkitOverflowScrolling: "touch",
      borderRadius: "4px",
      outline: "none",
      padding: "20px"
    }
  }, (0, v.polyfill)(F), process.env.NODE_ENV !== "production" && (F.setCreateHTMLElement = function(S) {
    return O = S;
  }), En.default = F, En;
}
var cc;
function e_() {
  return cc || (cc = 1, (function(e, t) {
    Object.defineProperty(t, "__esModule", {
      value: !0
    });
    var n = Jx(), r = o(n);
    function o(i) {
      return i && i.__esModule ? i : { default: i };
    }
    t.default = r.default, e.exports = t.default;
  })(V0, V0.exports)), V0.exports;
}
var t_ = e_();
const md = /* @__PURE__ */ Lr(t_), n_ = T(j).withConfig({
  displayName: "modal-header__ModalHeaderContainer",
  componentId: "sc-1rinwdo-0"
})(({
  theme: e,
  marginBottom: t
}) => e.withMedia({
  marginBottom: t || "40px"
})), r_ = T.div.withConfig({
  displayName: "modal-header__CloseButton",
  componentId: "sc-1rinwdo-1"
})(() => ({
  cursor: "pointer",
  padding: "0 10px"
})), o_ = T(we).withConfig({
  displayName: "modal-header__StyledSvgIcon",
  componentId: "sc-1rinwdo-2"
})(({
  theme: e
}) => ({
  path: {
    stroke: e.styleguideColors.contentBlue
  }
})), gd = ({
  onClose: e,
  headerLogo: t,
  marginBottom: n
}) => /* @__PURE__ */ R(n_, { justify: t ? "space-between" : "end", align: "center", marginBottom: n, children: [
  t && t,
  e && /* @__PURE__ */ d(r_, { onClick: e, tabIndex: 0, onKeyDown: (r) => {
    r.key === "Enter" && e && e();
  }, children: /* @__PURE__ */ d(o_, { src: z4, size: 20 }) })
] });
var l0 = /* @__PURE__ */ ((e) => (e.TopRight = "topRight", e.Center = "center", e))(l0 || {});
const i_ = {
  left: "50%",
  right: "auto",
  bottom: "auto",
  border: "none",
  borderRadius: "12px",
  padding: "32px 24px 24px 24px",
  top: "50%",
  transform: "translate(-50%, -50%)"
}, a_ = {
  top: "40px",
  left: "auto",
  right: "40px",
  border: "none",
  bottom: "auto",
  borderRadius: "12px",
  padding: "16px 24px 24px 24px"
}, s_ = T(Fe).withConfig({
  displayName: "confirmation-window__ModalContainer",
  componentId: "sc-6fbghq-0"
})(({
  theme: e,
  position: t
}) => e.withMedia({
  width: t === "topRight" ? ["300px", "350px", "350px"] : ["300px", "400px", "446px"],
  background: e.styleguideColors.backgroundPrimary,
  borderColor: e.styleguideColors.backgroundPrimary
})), c_ = T(j).withConfig({
  displayName: "confirmation-window__ImageWrapper",
  componentId: "sc-6fbghq-1"
})(({
  theme: e
}) => e.withMedia({
  margin: "15px 0 35px 0"
})), l_ = T.div.withConfig({
  displayName: "confirmation-window__StyledCaption",
  componentId: "sc-6fbghq-2"
})(({
  theme: e,
  position: t
}) => e.withMedia({
  textAlign: t === "topRight" ? "left" : "center",
  marginBottom: "16px"
})), u_ = T(a0).withConfig({
  displayName: "confirmation-window__StyledCaptionText",
  componentId: "sc-6fbghq-3"
})(({
  theme: e
}) => e.withMedia({
  fontWeight: [600, 600, 700],
  fontSize: ["20px", "24px", "24px"],
  color: e.styleguideColors.contentPrimary
})), d_ = T(V).withConfig({
  displayName: "confirmation-window__InformationText",
  componentId: "sc-6fbghq-4"
})(({
  theme: e,
  position: t
}) => e.withMedia({
  textAlign: t === "topRight" ? "left" : "center",
  color: e.styleguideColors.contentSecondary
})), f_ = T(j).withConfig({
  displayName: "confirmation-window__ButtonsContainer",
  componentId: "sc-6fbghq-5"
})(({
  theme: e,
  position: t
}) => e.withMedia({
  marginTop: t === "topRight" ? "40px" : ["32px", "32px", "56px"],
  flexDirection: ["column", "row", "row"]
})), h_ = T(g2).withConfig({
  displayName: "confirmation-window__StyledConfirmButton",
  componentId: "sc-6fbghq-6"
})(({
  theme: e
}) => e.withMedia({
  backgroundColor: e.styleguideColors.fillPrimaryBlue,
  ":hover": {
    background: e.styleguideColors.fillPrimaryBlueHover
  },
  ":active": {
    background: e.styleguideColors.fillPrimaryBlueClick
  }
})), p_ = T(g2).withConfig({
  displayName: "confirmation-window__StyledDismissButton",
  componentId: "sc-6fbghq-7"
})(({
  theme: e
}) => e.withMedia({
  color: e.styleguideColors.contentBlue,
  ":hover": {
    background: e.styleguideColors.fillSecondaryBlueHover
  },
  ":active": {
    background: e.styleguideColors.fillSecondaryBlueClick
  }
})), uI = ({
  isOpen: e,
  position: t,
  title: n,
  withHeader: r,
  headerLogo: o,
  bodyImg: i,
  information: a,
  confirmLabel: s,
  confirmColor: l,
  onConfirm: c,
  dismissLabel: u,
  onDismiss: f,
  themeMode: h,
  portalClass: p = "portal"
}) => {
  const v = Y2(), g = {
    overlay: {
      backgroundColor: v.styleguideColors.backgroundOverlay,
      zIndex: 20
    },
    content: t === "topRight" ? {
      ...a_,
      backgroundColor: v.styleguideColors.backgroundPrimary,
      borderColor: v.styleguideColors.backgroundPrimary,
      boxShadow: h === Go.dark ? "0px 16px 48px rgba(9, 12, 26, 0.5)" : "0px 16px 48px rgba(26, 25, 25, 0.2)"
    } : {
      ...i_,
      backgroundColor: v.styleguideColors.backgroundPrimary,
      borderColor: v.styleguideColors.backgroundPrimary,
      boxShadow: h === Go.dark ? "0px 16px 48px rgba(9, 12, 26, 0.5)" : "0px 16px 48px rgba(26, 25, 25, 0.2)"
    }
  };
  return /* @__PURE__ */ d(ye, { children: e && /* @__PURE__ */ d(md, { isOpen: e, style: g, onRequestClose: f, shouldCloseOnEsc: !0, shouldCloseOnOverlayClick: !0, portalClassName: p, role: "dialog", "aria-modal": "true", children: /* @__PURE__ */ R(s_, { position: t, children: [
    r && /* @__PURE__ */ d(gd, { themeMode: h, headerLogo: o, onClose: f }),
    i && /* @__PURE__ */ d(c_, { justify: "center", children: i }),
    /* @__PURE__ */ d(l_, { position: t, children: /* @__PURE__ */ d(u_, { size: 1, scale: "lg", children: n }) }),
    /* @__PURE__ */ d(j, { justify: "center", children: /* @__PURE__ */ d(d_, { position: t, size: 3, scale: "sm", children: a }) }),
    /* @__PURE__ */ R(f_, { position: t, gap: "16px", justify: "space-between", children: [
      u && /* @__PURE__ */ d(p_, { color: "utility", hasOutline: !0, onClick: f, tabIndex: 0, onKeyDown: (m) => {
        m.key === "Enter" && f();
      }, children: u }),
      /* @__PURE__ */ d(h_, { onClick: c, hasOutline: !0, tabIndex: 0, onKeyDown: (m) => {
        m.key === "Enter" && c();
      }, children: s })
    ] })
  ] }) }) });
};
var m_ = 20, g_ = 1, jn = 1e6, lc = 1e6, v_ = -7, y_ = 21, C_ = !1, u0 = "[big.js] ", e2 = u0 + "Invalid ", Wr = e2 + "decimal places", w_ = e2 + "rounding mode", vd = u0 + "Division by zero", Re = {}, rn = void 0, b_ = /^-?(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i;
function yd() {
  function e(t) {
    var n = this;
    if (!(n instanceof e))
      return t === rn && arguments.length === 0 ? yd() : new e(t);
    if (t instanceof e)
      n.s = t.s, n.e = t.e, n.c = t.c.slice();
    else {
      if (typeof t != "string") {
        if (e.strict === !0 && typeof t != "bigint")
          throw TypeError(e2 + "value");
        t = t === 0 && 1 / t < 0 ? "-0" : String(t);
      }
      x_(n, t);
    }
    n.constructor = e;
  }
  return e.prototype = Re, e.DP = m_, e.RM = g_, e.NE = v_, e.PE = y_, e.strict = C_, e.roundDown = 0, e.roundHalfUp = 1, e.roundHalfEven = 2, e.roundUp = 3, e;
}
function x_(e, t) {
  var n, r, o;
  if (!b_.test(t))
    throw Error(e2 + "number");
  for (e.s = t.charAt(0) == "-" ? (t = t.slice(1), -1) : 1, (n = t.indexOf(".")) > -1 && (t = t.replace(".", "")), (r = t.search(/e/i)) > 0 ? (n < 0 && (n = r), n += +t.slice(r + 1), t = t.substring(0, r)) : n < 0 && (n = t.length), o = t.length, r = 0; r < o && t.charAt(r) == "0"; ) ++r;
  if (r == o)
    e.c = [e.e = 0];
  else {
    for (; o > 0 && t.charAt(--o) == "0"; ) ;
    for (e.e = n - r - 1, e.c = [], n = 0; r <= o; ) e.c[n++] = +t.charAt(r++);
  }
  return e;
}
function t2(e, t, n, r) {
  var o = e.c;
  if (n === rn && (n = e.constructor.RM), n !== 0 && n !== 1 && n !== 2 && n !== 3)
    throw Error(w_);
  if (t < 1)
    r = n === 3 && (r || !!o[0]) || t === 0 && (n === 1 && o[0] >= 5 || n === 2 && (o[0] > 5 || o[0] === 5 && (r || o[1] !== rn))), o.length = 1, r ? (e.e = e.e - t + 1, o[0] = 1) : o[0] = e.e = 0;
  else if (t < o.length) {
    if (r = n === 1 && o[t] >= 5 || n === 2 && (o[t] > 5 || o[t] === 5 && (r || o[t + 1] !== rn || o[t - 1] & 1)) || n === 3 && (r || !!o[0]), o.length = t, r) {
      for (; ++o[--t] > 9; )
        if (o[t] = 0, t === 0) {
          ++e.e, o.unshift(1);
          break;
        }
    }
    for (t = o.length; !o[--t]; ) o.pop();
  }
  return e;
}
function n2(e, t, n) {
  var r = e.e, o = e.c.join(""), i = o.length;
  if (t)
    o = o.charAt(0) + (i > 1 ? "." + o.slice(1) : "") + (r < 0 ? "e" : "e+") + r;
  else if (r < 0) {
    for (; ++r; ) o = "0" + o;
    o = "0." + o;
  } else if (r > 0)
    if (++r > i)
      for (r -= i; r--; ) o += "0";
    else r < i && (o = o.slice(0, r) + "." + o.slice(r));
  else i > 1 && (o = o.charAt(0) + "." + o.slice(1));
  return e.s < 0 && n ? "-" + o : o;
}
Re.abs = function() {
  var e = new this.constructor(this);
  return e.s = 1, e;
};
Re.cmp = function(e) {
  var t, n = this, r = n.c, o = (e = new n.constructor(e)).c, i = n.s, a = e.s, s = n.e, l = e.e;
  if (!r[0] || !o[0]) return r[0] ? i : o[0] ? -a : 0;
  if (i != a) return i;
  if (t = i < 0, s != l) return s > l ^ t ? 1 : -1;
  for (a = (s = r.length) < (l = o.length) ? s : l, i = -1; ++i < a; )
    if (r[i] != o[i]) return r[i] > o[i] ^ t ? 1 : -1;
  return s == l ? 0 : s > l ^ t ? 1 : -1;
};
Re.div = function(e) {
  var t = this, n = t.constructor, r = t.c, o = (e = new n(e)).c, i = t.s == e.s ? 1 : -1, a = n.DP;
  if (a !== ~~a || a < 0 || a > jn)
    throw Error(Wr);
  if (!o[0])
    throw Error(vd);
  if (!r[0])
    return e.s = i, e.c = [e.e = 0], e;
  var s, l, c, u, f, h = o.slice(), p = s = o.length, v = r.length, g = r.slice(0, s), m = g.length, _ = e, w = _.c = [], y = 0, b = a + (_.e = t.e - e.e) + 1;
  for (_.s = i, i = b < 0 ? 0 : b, h.unshift(0); m++ < s; ) g.push(0);
  do {
    for (c = 0; c < 10; c++) {
      if (s != (m = g.length))
        u = s > m ? 1 : -1;
      else
        for (f = -1, u = 0; ++f < s; )
          if (o[f] != g[f]) {
            u = o[f] > g[f] ? 1 : -1;
            break;
          }
      if (u < 0) {
        for (l = m == s ? o : h; m; ) {
          if (g[--m] < l[m]) {
            for (f = m; f && !g[--f]; ) g[f] = 9;
            --g[f], g[m] += 10;
          }
          g[m] -= l[m];
        }
        for (; !g[0]; ) g.shift();
      } else
        break;
    }
    w[y++] = u ? c : ++c, g[0] && u ? g[m] = r[p] || 0 : g = [r[p]];
  } while ((p++ < v || g[0] !== rn) && i--);
  return !w[0] && y != 1 && (w.shift(), _.e--, b--), y > b && t2(_, b, n.RM, g[0] !== rn), _;
};
Re.eq = function(e) {
  return this.cmp(e) === 0;
};
Re.gt = function(e) {
  return this.cmp(e) > 0;
};
Re.gte = function(e) {
  return this.cmp(e) > -1;
};
Re.lt = function(e) {
  return this.cmp(e) < 0;
};
Re.lte = function(e) {
  return this.cmp(e) < 1;
};
Re.minus = Re.sub = function(e) {
  var t, n, r, o, i = this, a = i.constructor, s = i.s, l = (e = new a(e)).s;
  if (s != l)
    return e.s = -l, i.plus(e);
  var c = i.c.slice(), u = i.e, f = e.c, h = e.e;
  if (!c[0] || !f[0])
    return f[0] ? e.s = -l : c[0] ? e = new a(i) : e.s = 1, e;
  if (s = u - h) {
    for ((o = s < 0) ? (s = -s, r = c) : (h = u, r = f), r.reverse(), l = s; l--; ) r.push(0);
    r.reverse();
  } else
    for (n = ((o = c.length < f.length) ? c : f).length, s = l = 0; l < n; l++)
      if (c[l] != f[l]) {
        o = c[l] < f[l];
        break;
      }
  if (o && (r = c, c = f, f = r, e.s = -e.s), (l = (n = f.length) - (t = c.length)) > 0) for (; l--; ) c[t++] = 0;
  for (l = t; n > s; ) {
    if (c[--n] < f[n]) {
      for (t = n; t && !c[--t]; ) c[t] = 9;
      --c[t], c[n] += 10;
    }
    c[n] -= f[n];
  }
  for (; c[--l] === 0; ) c.pop();
  for (; c[0] === 0; )
    c.shift(), --h;
  return c[0] || (e.s = 1, c = [h = 0]), e.c = c, e.e = h, e;
};
Re.mod = function(e) {
  var t, n = this, r = n.constructor, o = n.s, i = (e = new r(e)).s;
  if (!e.c[0])
    throw Error(vd);
  return n.s = e.s = 1, t = e.cmp(n) == 1, n.s = o, e.s = i, t ? new r(n) : (o = r.DP, i = r.RM, r.DP = r.RM = 0, n = n.div(e), r.DP = o, r.RM = i, this.minus(n.times(e)));
};
Re.neg = function() {
  var e = new this.constructor(this);
  return e.s = -e.s, e;
};
Re.plus = Re.add = function(e) {
  var t, n, r, o = this, i = o.constructor;
  if (e = new i(e), o.s != e.s)
    return e.s = -e.s, o.minus(e);
  var a = o.e, s = o.c, l = e.e, c = e.c;
  if (!s[0] || !c[0])
    return c[0] || (s[0] ? e = new i(o) : e.s = o.s), e;
  if (s = s.slice(), t = a - l) {
    for (t > 0 ? (l = a, r = c) : (t = -t, r = s), r.reverse(); t--; ) r.push(0);
    r.reverse();
  }
  for (s.length - c.length < 0 && (r = c, c = s, s = r), t = c.length, n = 0; t; s[t] %= 10) n = (s[--t] = s[t] + c[t] + n) / 10 | 0;
  for (n && (s.unshift(n), ++l), t = s.length; s[--t] === 0; ) s.pop();
  return e.c = s, e.e = l, e;
};
Re.pow = function(e) {
  var t = this, n = new t.constructor("1"), r = n, o = e < 0;
  if (e !== ~~e || e < -lc || e > lc)
    throw Error(e2 + "exponent");
  for (o && (e = -e); e & 1 && (r = r.times(t)), e >>= 1, !!e; )
    t = t.times(t);
  return o ? n.div(r) : r;
};
Re.prec = function(e, t) {
  if (e !== ~~e || e < 1 || e > jn)
    throw Error(e2 + "precision");
  return t2(new this.constructor(this), e, t);
};
Re.round = function(e, t) {
  if (e === rn) e = 0;
  else if (e !== ~~e || e < -jn || e > jn)
    throw Error(Wr);
  return t2(new this.constructor(this), e + this.e + 1, t);
};
Re.sqrt = function() {
  var e, t, n, r = this, o = r.constructor, i = r.s, a = r.e, s = new o("0.5");
  if (!r.c[0]) return new o(r);
  if (i < 0)
    throw Error(u0 + "No square root");
  i = Math.sqrt(+n2(r, !0, !0)), i === 0 || i === 1 / 0 ? (t = r.c.join(""), t.length + a & 1 || (t += "0"), i = Math.sqrt(t), a = ((a + 1) / 2 | 0) - (a < 0 || a & 1), e = new o((i == 1 / 0 ? "5e" : (i = i.toExponential()).slice(0, i.indexOf("e") + 1)) + a)) : e = new o(i + ""), a = e.e + (o.DP += 4);
  do
    n = e, e = s.times(n.plus(r.div(n)));
  while (n.c.slice(0, a).join("") !== e.c.slice(0, a).join(""));
  return t2(e, (o.DP -= 4) + e.e + 1, o.RM);
};
Re.times = Re.mul = function(e) {
  var t, n = this, r = n.constructor, o = n.c, i = (e = new r(e)).c, a = o.length, s = i.length, l = n.e, c = e.e;
  if (e.s = n.s == e.s ? 1 : -1, !o[0] || !i[0])
    return e.c = [e.e = 0], e;
  for (e.e = l + c, a < s && (t = o, o = i, i = t, c = a, a = s, s = c), t = new Array(c = a + s); c--; ) t[c] = 0;
  for (l = s; l--; ) {
    for (s = 0, c = a + l; c > l; )
      s = t[c] + i[l] * o[c - l - 1] + s, t[c--] = s % 10, s = s / 10 | 0;
    t[c] = s;
  }
  for (s ? ++e.e : t.shift(), l = t.length; !t[--l]; ) t.pop();
  return e.c = t, e;
};
Re.toExponential = function(e, t) {
  var n = this, r = n.c[0];
  if (e !== rn) {
    if (e !== ~~e || e < 0 || e > jn)
      throw Error(Wr);
    for (n = t2(new n.constructor(n), ++e, t); n.c.length < e; ) n.c.push(0);
  }
  return n2(n, !0, !!r);
};
Re.toFixed = function(e, t) {
  var n = this, r = n.c[0];
  if (e !== rn) {
    if (e !== ~~e || e < 0 || e > jn)
      throw Error(Wr);
    for (n = t2(new n.constructor(n), e + n.e + 1, t), e = e + n.e + 1; n.c.length < e; ) n.c.push(0);
  }
  return n2(n, !1, !!r);
};
Re.toJSON = Re.toString = function() {
  var e = this, t = e.constructor;
  return n2(e, e.e <= t.NE || e.e >= t.PE, !!e.c[0]);
};
typeof Symbol < "u" && (Re[/* @__PURE__ */ Symbol.for("nodejs.util.inspect.custom")] = Re.toJSON);
Re.toNumber = function() {
  var e = +n2(this, !0, !0);
  if (this.constructor.strict === !0 && !this.eq(e.toString()))
    throw Error(u0 + "Imprecise conversion");
  return e;
};
Re.toPrecision = function(e, t) {
  var n = this, r = n.constructor, o = n.c[0];
  if (e !== rn) {
    if (e !== ~~e || e < 1 || e > jn)
      throw Error(e2 + "precision");
    for (n = t2(new r(n), e, t); n.c.length < e; ) n.c.push(0);
  }
  return n2(n, e <= n.e || n.e <= r.NE || n.e >= r.PE, !!o);
};
Re.valueOf = function() {
  var e = this, t = e.constructor;
  if (t.strict === !0)
    throw Error(u0 + "valueOf disallowed");
  return n2(e, e.e <= t.NE || e.e >= t.PE, !0);
};
var yn = yd(), Kn = /* @__PURE__ */ ((e) => (e.none = "none", e.small = "small", e.deployCost = "deployCost", e.full = "full", e))(Kn || {});
const __ = 9, L_ = "1000000000", Pa = (e) => {
  switch (e) {
    case "small":
      return pl;
    case "deployCost":
      return U2;
    case "full":
      return cm;
    case "none":
      return 0;
    default:
      return 0;
  }
}, Cd = (e) => yn(e).div(L_).toString(), S_ = (e, t) => yn(e).div(yn(10).pow(t)).toString();
function E_({
  motes: e,
  precisionCase: t,
  hideCsprCurrency: n
}) {
  const r = Pa(t);
  if (e == null)
    return /* @__PURE__ */ d(ye, { children: "N/A" });
  const o = Cd(e), i = Ut(o, {
    precision: r
  }), a = i + " CSPR";
  return /* @__PURE__ */ d(ye, { children: n ? i : a });
}
function M_({
  motes: e,
  precision: t,
  decimals: n,
  ticker: r,
  hideCurrency: o
}) {
  if (e == null)
    return /* @__PURE__ */ d(ye, { children: "N/A" });
  const i = S_(e, n), a = Ut(i, {
    precision: t
  }), s = a + " " + r;
  return /* @__PURE__ */ d(ye, { children: o ? a : s });
}
const I_ = T(j).withConfig({
  displayName: "account-info-row__ValuesRow",
  componentId: "sc-15hsjvb-0"
})(({
  theme: e
}) => ({
  height: 36,
  borderRadius: e.borderRadius.base,
  padding: "8px 16px",
  backgroundColor: e.styleguideColors.backgroundPrimary,
  border: e.border.base
})), P_ = T(Fe).withConfig({
  displayName: "account-info-row__StyledFlexColumn",
  componentId: "sc-15hsjvb-1"
})(({
  disabled: e
}) => ({
  ...e && {
    opacity: 0.5
  }
})), k_ = T(V).withConfig({
  displayName: "account-info-row__BalanceText",
  componentId: "sc-15hsjvb-2"
})(({}) => ({
  textAlign: "right"
})), T_ = T.span.withConfig({
  displayName: "account-info-row__StyledIconContainer",
  componentId: "sc-15hsjvb-3"
})(["margin-left:10px;"]), uc = ({
  ticker: e,
  cep18Config: t,
  ...n
}) => e === "CSPR" ? /* @__PURE__ */ d(E_, { ...n }) : /* @__PURE__ */ d(M_, { ticker: e, motes: n.motes, decimals: t?.decimals || U2, precision: t?.precision || U2 }), H_ = ({
  accountBalance: e,
  emptyBalance: t,
  loading: n,
  error: r,
  cep18Config: o,
  ticker: i = "CSPR"
}) => /* @__PURE__ */ d(k_, { size: 3, variation: "black", monotype: !0, children: t ? /* @__PURE__ */ d(uc, { ticker: i, motes: "0", precisionCase: Kn.deployCost, cep18Config: o }) : n ? "Loading..." : r ?? /* @__PURE__ */ d(uc, { ticker: i, motes: e, precisionCase: Kn.deployCost, cep18Config: o }) });
function dI(e) {
  const {
    publicKey: t,
    label: n,
    rightLabel: r = "Balance",
    accountEmpty: o,
    accountBalance: i,
    loading: a,
    error: s,
    ticker: l = "CSPR",
    cep18Config: c
  } = e, u = cn([Ae.TINY, Ae.SMALL, Ae.SMALL, Ae.SMALL], []), f = o || !a && i != null && yn(i).lte("0");
  return /* @__PURE__ */ R(P_, { disabled: e.disabled, gap: 4, children: [
    /* @__PURE__ */ R(j, { justify: "space-between", children: [
      /* @__PURE__ */ d(V, { size: 1, variation: "black", children: n }),
      /* @__PURE__ */ d(V, { size: 1, variation: "black", children: r })
    ] }),
    /* @__PURE__ */ d(I_, { justify: "space-between", align: "center", children: t && /* @__PURE__ */ R(ye, { children: [
      /* @__PURE__ */ R(j, { align: "center", children: [
        /* @__PURE__ */ d(Xe, { tooltipContent: t, children: /* @__PURE__ */ d(V, { size: 3, variation: "black", monotype: !0, children: Ot(t, u) }) }),
        /* @__PURE__ */ d(T_, { children: /* @__PURE__ */ d(ju, { value: t, minified: !0, variation: "gray" }) })
      ] }),
      /* @__PURE__ */ d(H_, { accountBalance: i, emptyBalance: f, error: s, loading: a, ticker: l, cep18Config: c })
    ] }) })
  ] });
}
const D_ = T("div").withConfig({
  displayName: "text-row__StyledWrapper",
  componentId: "sc-gez63i-0"
})(({}) => ({
  display: "flex",
  flexDirection: "column"
})), A_ = T("div").withConfig({
  displayName: "text-row__LabelContainer",
  componentId: "sc-gez63i-1"
})(({}) => ({
  display: "flex",
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  marginBottom: 4
})), N_ = T("div").withConfig({
  displayName: "text-row__InputContainer",
  componentId: "sc-gez63i-2"
})(({
  theme: e
}) => ({
  display: "flex",
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "0 16px",
  height: 36,
  backgroundColor: e.styleguideColors.backgroundPrimary,
  border: e.border.base,
  borderRadius: e.borderRadius.base
})), wd = T("div").withConfig({
  displayName: "text-row__SuffixContainer",
  componentId: "sc-gez63i-3"
})(({}) => ({
  marginLeft: 16
})), R_ = T(wd).withConfig({
  displayName: "text-row__SuffixTextContainer",
  componentId: "sc-gez63i-4"
})(({
  theme: e
}) => ({
  color: e.styleguideColors.contentSecondary
})), O_ = T("div").withConfig({
  displayName: "text-row__PrefixContainer",
  componentId: "sc-gez63i-5"
})(({}) => ({
  marginRight: 16
}));
var B_ = /* @__PURE__ */ ((e) => (e.Text = "text", e.Hash = "hash", e.Number = "number", e))(B_ || {});
function fI(e) {
  const {
    label: t,
    rightLabel: n,
    text: r,
    prefixIcon: o,
    suffixText: i,
    suffixIcon: a,
    type: s,
    labelIcon: l,
    labelTooltipText: c
  } = e, u = cn([Ae.SMALL, Ae.MEDIUM, Ae.LARGE], []), f = cn([2, 3, 4, 5], []);
  return /* @__PURE__ */ R(D_, { children: [
    /* @__PURE__ */ R(A_, { children: [
      t && /* @__PURE__ */ d(Xe, { tooltipContent: c, limitWidth: !0, children: /* @__PURE__ */ R(j, { gap: 3, align: "center", children: [
        /* @__PURE__ */ d(V, { size: 1, children: t }),
        l
      ] }) }),
      n && /* @__PURE__ */ d(V, { size: 1, children: n })
    ] }),
    /* @__PURE__ */ R(N_, { children: [
      o && /* @__PURE__ */ d(O_, { children: o }),
      /* @__PURE__ */ R(j, { itemsSpacing: 4, children: [
        s === "hash" ? /* @__PURE__ */ d(Xe, { tooltipContent: r, children: /* @__PURE__ */ d(V, { size: 3, monotype: !0, scale: "xs", children: Ot(r || "", u) }) }) : /* @__PURE__ */ d(Er, { size: f, children: /* @__PURE__ */ d(Xe, { tooltipContent: r, children: /* @__PURE__ */ d(V, { size: 3, monotype: s === "number", children: r }) }) }),
        /* @__PURE__ */ d(ju, { value: r || "", minified: !0, variation: "gray" })
      ] }),
      a && /* @__PURE__ */ d(wd, { children: a }),
      i && /* @__PURE__ */ d(R_, { children: /* @__PURE__ */ d(V, { size: 3, children: i }) })
    ] })
  ] });
}
const F_ = T(Fe).withConfig({
  displayName: "progress-line__StepWrapper",
  componentId: "sc-1nvheuv-0"
})(({}) => ({
  position: "relative"
})), V_ = T(mn).withConfig({
  displayName: "progress-line__StepText",
  componentId: "sc-1nvheuv-1"
})(({
  theme: e,
  disabled: t,
  isFirstStep: n,
  isLastStep: r,
  isCheckedStep: o
}) => e.withMedia({
  color: t ? e.styleguideColors.contentTertiary : e.styleguideColors.contentBlue,
  position: "absolute",
  bottom: 30,
  whiteSpace: ["inherit", "nowrap", "nowrap"],
  ...o && !r && {
    color: e.styleguideColors.contentTertiary
  },
  ...n && {
    left: 0
  },
  ...r && {
    right: 0
  }
})), $_ = T(j).withConfig({
  displayName: "progress-line__StepContainer",
  componentId: "sc-1nvheuv-2"
})(({
  theme: e,
  disabled: t,
  checked: n
}) => ({
  borderRadius: "50%",
  border: `2px solid ${t ? e.styleguideColors.contentQuaternary : e.styleguideColors.contentBlue}`,
  background: n ? t ? e.styleguideColors.contentQuaternary : e.styleguideColors.contentBlue : e.styleguideColors.backgroundPrimary,
  width: 24,
  height: 24,
  "& svg": {
    path: {
      fill: e.styleguideColors.backgroundPrimary
    }
  }
})), W_ = T.div.withConfig({
  displayName: "progress-line__Circle",
  componentId: "sc-1nvheuv-3"
})(({
  theme: e,
  disabled: t
}) => ({
  borderRadius: "50%",
  background: t ? e.styleguideColors.contentQuaternary : e.styleguideColors.contentBlue,
  width: 12,
  height: 12
})), dc = T.div.withConfig({
  displayName: "progress-line__Line",
  componentId: "sc-1nvheuv-4"
})(({
  theme: e,
  disabled: t
}) => ({
  height: 2,
  background: t ? e.styleguideColors.contentQuaternary : e.styleguideColors.contentBlue,
  width: "100%"
})), Z_ = (e, t, n, r) => {
  const o = t === n, i = t === 0, a = t === r - 1, s = t < n, l = !s && !o, c = s || a;
  return /* @__PURE__ */ R(Le.Fragment, { children: [
    !i && /* @__PURE__ */ d(dc, { disabled: l }),
    /* @__PURE__ */ R(F_, { align: "center", children: [
      /* @__PURE__ */ d(V_, { disabled: l, size: 1, isFirstStep: i, isLastStep: a, isCheckedStep: c, children: e }),
      /* @__PURE__ */ d($_, { disabled: l, checked: c, align: "center", justify: "center", children: c ? /* @__PURE__ */ d(we, { height: 7, width: 10, src: F4 }) : /* @__PURE__ */ d(W_, { disabled: l }) })
    ] }),
    !a && /* @__PURE__ */ d(dc, { disabled: !i && !s })
  ] }, `${t}-${e}`);
};
function hI({
  steps: e,
  currentIdx: t
}) {
  return /* @__PURE__ */ d(j, { align: "center", children: e.map((n, r) => Z_(n, r, t, e.length)) });
}
const z_ = "Escape", fc = "keyup", U_ = (e) => {
  const t = le((n) => {
    n.key === z_ && e();
  }, [e]);
  ie(() => (document.addEventListener(fc, t, !1), () => {
    document.removeEventListener(fc, t, !1);
  }), [t]);
}, G_ = T.div.withConfig({
  displayName: "warning-message__StyledWarningMessage",
  componentId: "sc-pntxqz-0"
})(({
  theme: e,
  margin: t
}) => e.withMedia({
  padding: ["10px", "16px", "16px"],
  alignItems: "center",
  gap: "8px",
  alignSelf: "stretch",
  backgroundColor: e.styleguideColors.fillSecondary,
  borderRadius: "4px",
  margin: t || "0 0 24px 0"
})), j_ = T(j).withConfig({
  displayName: "warning-message__StyledHeaderRow",
  componentId: "sc-pntxqz-1"
})(({
  theme: e
}) => e.withMedia({
  marginBottom: "8px"
})), K_ = T(V).withConfig({
  displayName: "warning-message__StyledHeaderText",
  componentId: "sc-pntxqz-2"
})(({
  theme: e
}) => e.withMedia({
  marginLeft: "8px",
  lineHeight: ["18px", "1.5rem", "1.5rem"]
})), q_ = ({
  iconSrc: e,
  title: t,
  message: n,
  margin: r
}) => /* @__PURE__ */ R(G_, { margin: r, children: [
  /* @__PURE__ */ R(j_, { justify: "flex-start", align: "center", children: [
    e && /* @__PURE__ */ d(we, { src: e }),
    /* @__PURE__ */ d(K_, { size: 1, scale: "xs", variation: "black", margin: e ? "8px" : "0", children: t })
  ] }),
  /* @__PURE__ */ d(V, { size: 3, scale: "xs", variation: "black", children: n })
] });
var Y_ = /* @__PURE__ */ ((e) => (e[e.HeaderCloseButton = 0] = "HeaderCloseButton", e[e.DismissButton = 1] = "DismissButton", e[e.Overlay = 2] = "Overlay", e[e.ESC = 3] = "ESC", e))(Y_ || {});
const X_ = {
  left: "50%",
  right: "auto",
  bottom: "auto",
  border: "none",
  borderRadius: "12px",
  padding: "32px 24px 24px 24px",
  top: "50%",
  transform: "translate(-50%, -50%)"
}, Q_ = {
  top: "40px",
  left: "auto",
  right: "40px",
  border: "none",
  bottom: "auto",
  borderRadius: "12px",
  padding: "16px 24px 24px 24px"
}, J_ = T(Fe).withConfig({
  displayName: "user-input-window__ModalContainer",
  componentId: "sc-biy5na-0"
})(({
  theme: e,
  position: t
}) => e.withMedia({
  width: t === l0.TopRight ? ["300px", "350px", "350px"] : ["300px", "440px", "496px"],
  background: e.styleguideColors.backgroundPrimary,
  borderColor: e.styleguideColors.backgroundPrimary
})), eL = T(j).withConfig({
  displayName: "user-input-window__ImageWrapper",
  componentId: "sc-biy5na-1"
})(({
  theme: e
}) => e.withMedia({
  margin: "15px 0 24px 0"
})), tL = T.div.withConfig({
  displayName: "user-input-window__StyledCaption",
  componentId: "sc-biy5na-2"
})(({
  theme: e,
  position: t
}) => e.withMedia({
  textAlign: "left",
  marginBottom: "16px"
})), nL = T(a0).withConfig({
  displayName: "user-input-window__StyledCaptionText",
  componentId: "sc-biy5na-3"
})(({
  theme: e
}) => e.withMedia({
  fontWeight: [600, 600, 700],
  fontSize: ["20px", "24px", "24px"],
  color: e.styleguideColors.contentPrimary
})), rL = T(V).withConfig({
  displayName: "user-input-window__StyledInformationText",
  componentId: "sc-biy5na-4"
})(({
  theme: e,
  position: t
}) => e.withMedia({
  color: e.styleguideColors.contentSecondary
})), oL = T(j).withConfig({
  displayName: "user-input-window__ButtonsContainer",
  componentId: "sc-biy5na-5"
})(({
  theme: e,
  position: t
}) => e.withMedia({
  marginTop: t === l0.TopRight ? "40px" : ["32px", "32px", "56px"],
  flexDirection: ["column", "row", "row"]
})), hc = T(od).withConfig({
  displayName: "user-input-window__StyledInput",
  componentId: "sc-biy5na-6"
})(({
  theme: e,
  margin: t
}) => e.withMedia({
  width: "100%",
  margin: t,
  ":focus": {
    outline: "none"
  }
})), iL = T.div.withConfig({
  displayName: "user-input-window__CheckBoxContainer",
  componentId: "sc-biy5na-7"
})(({
  theme: e,
  position: t
}) => e.withMedia({
  margin: t === l0.TopRight ? "40px 0 -20px 0" : ["40px 0 -20px 0", "40px 0 -20px 0", "72px 0 -40px 0"]
})), aL = (e, t) => ({
  overlay: {
    backgroundColor: e.styleguideColors.backgroundOverlay,
    zIndex: 15
  },
  content: t === l0.TopRight ? {
    ...Q_,
    backgroundColor: e.styleguideColors.backgroundPrimary,
    borderColor: e.styleguideColors.backgroundPrimary
  } : {
    ...X_,
    backgroundColor: e.styleguideColors.backgroundPrimary,
    borderColor: e.styleguideColors.backgroundPrimary
  }
}), pI = ({
  isOpen: e,
  position: t,
  title: n,
  withHeader: r,
  headerLogo: o,
  bodyImg: i,
  information: a,
  confirmLabel: s,
  confirmDisabled: l,
  confirmColor: c,
  onConfirm: u,
  dismissLabel: f,
  dismissDisabled: h,
  shouldCloseOnEsc: p,
  shouldCloseOnOverlayClick: v,
  onDismiss: g,
  themeMode: m,
  inputType: _,
  placeholder: w,
  required: y = !1,
  inputLabel: b,
  checkboxLabel: C,
  validationSetting: P,
  repeatInput: O,
  warningMessage: N,
  informationOnlyMode: U,
  isMandatoryCheckBox: F,
  hideXButton: S,
  resetForm: H,
  portalClass: I = "portal"
}) => {
  const x = Y2(), [D, B] = ve(""), [E, k] = ve(""), [Z, M] = ve(!1), [L, A] = ve(null), [$, W] = ve(null), [K, G] = ve(e);
  U_(() => {
    p && (G(!1), g && g(
      3
      /* ESC */
    ));
  }), ie(() => {
    H && B("");
  }, [H]);
  const {
    ref: q
  } = S2({
    callback: () => {
      v && (G(!1), g && g(
        2
        /* Overlay */
      ));
    }
  }), re = (fe) => !!fe && P?.regexpPattern.test(fe), oe = (fe, ge) => fe && ge && fe === ge, X = (fe) => {
    let ge = fe.target.value;
    if (ge && !L)
      fe.key === "Enter" && u(ge, Z);
    else return;
  }, te = () => {
    u(D, Z);
  }, z = (fe) => {
    let ge = fe.target.value;
    O && E && k(""), P?.regexpPattern && P?.validationMessage && (ge && re(ge) ? A(null) : A(`${P?.validationMessage}`)), B(ge);
  }, ee = (fe) => {
    let ge = fe.target.value;
    O?.validationMessage && (ge && oe(D, ge) ? W(null) : W(`${O?.validationMessage}`)), k(ge);
  }, J = () => l || F && !Z ? !0 : U ? !1 : O ? E ? !!$ : !0 : D ? !!L : !0, Ce = () => {
    M(!Z);
  };
  return /* @__PURE__ */ d(ye, { children: K && /* @__PURE__ */ d(md, { isOpen: K, style: aL(x, t), shouldCloseOnEsc: !0, shouldCloseOnOverlayClick: !0, portalClassName: I, role: "dialog", "aria-modal": "true", children: /* @__PURE__ */ R(J_, { position: t, ref: q, children: [
    r && /* @__PURE__ */ d(gd, { themeMode: m, headerLogo: o, onClose: S ? void 0 : () => g && g(
      0
      /* HeaderCloseButton */
    ) }),
    i && /* @__PURE__ */ d(eL, { children: i }),
    /* @__PURE__ */ d(tL, { position: t, children: /* @__PURE__ */ d(nL, { size: 1, scale: "lg", children: n }) }),
    /* @__PURE__ */ d(j, { justify: "left", children: /* @__PURE__ */ d(rL, { position: t, size: 3, scale: "sm", children: a }) }),
    !U && /* @__PURE__ */ d(j, { children: /* @__PURE__ */ d(hc, { required: y, value: D, onChange: z, onKeyDown: X, label: /* @__PURE__ */ d(V, { size: 2, children: b }), placeholder: w, margin: "16px 0", error: !!L, validationType: _, validationText: L }) }),
    !U && O && /* @__PURE__ */ d(j, { children: /* @__PURE__ */ d(hc, { required: y, value: E, onChange: ee, onKeyDown: X, label: /* @__PURE__ */ d(V, { size: 2, children: O?.label }), placeholder: O?.placeholder, error: !!$, validationType: _, validationText: $ }) }),
    N && /* @__PURE__ */ d(q_, { title: N.title, message: N.message, margin: N.margin, iconSrc: N.iconSrc }),
    C && /* @__PURE__ */ d(iL, { position: t, children: /* @__PURE__ */ d(qC, { checked: Z, label: C, onChange: Ce, checkboxFontSize: Ku.small }) }),
    /* @__PURE__ */ R(oL, { position: t, gap: "16px", justify: "space-between", children: [
      f && /* @__PURE__ */ d(g2, { color: "secondaryBlue", onClick: () => g && g(
        1
        /* DismissButton */
      ), disabled: !!h, children: f }),
      /* @__PURE__ */ d(g2, { color: c === "red" ? "primaryRed" : "primaryBlue", onClick: te, disabled: J(), children: s })
    ] })
  ] }) }) });
}, sL = T("div").withConfig({
  displayName: "multiline-text-row__StyledWrapper",
  componentId: "sc-ulv7c-0"
})(({
  theme: e
}) => e.withMedia({
  display: "flex",
  flexDirection: "column"
})), cL = T("div").withConfig({
  displayName: "multiline-text-row__LabelContainer",
  componentId: "sc-ulv7c-1"
})(({
  theme: e
}) => e.withMedia({
  display: "flex",
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  marginBottom: 4
})), lL = T("div").withConfig({
  displayName: "multiline-text-row__InputContainer",
  componentId: "sc-ulv7c-2"
})(({
  theme: e,
  height: t,
  width: n
}) => e.withMedia({
  display: "flex",
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "10px 16px",
  height: t,
  width: n,
  backgroundColor: e.styleguideColors.backgroundPrimary,
  border: e.border.base,
  borderRadius: e.borderRadius.base
})), bd = T("div").withConfig({
  displayName: "multiline-text-row__SuffixContainer",
  componentId: "sc-ulv7c-3"
})(({
  theme: e
}) => e.withMedia({
  marginLeft: 16
})), uL = T(bd).withConfig({
  displayName: "multiline-text-row__SuffixTextContainer",
  componentId: "sc-ulv7c-4"
})(({
  theme: e
}) => e.withMedia({
  color: e.styleguideColors.contentSecondary
})), dL = T("div").withConfig({
  displayName: "multiline-text-row__PrefixContainer",
  componentId: "sc-ulv7c-5"
})(({
  theme: e
}) => e.withMedia({
  marginRight: 16
}));
function mI(e) {
  const {
    label: t,
    rightLabel: n,
    height: r = "auto",
    width: o,
    text: i,
    prefixIcon: a,
    suffixText: s,
    suffixIcon: l,
    labelIcon: c,
    labelTooltipText: u
  } = e;
  return /* @__PURE__ */ R(sL, { children: [
    /* @__PURE__ */ R(cL, { children: [
      t && /* @__PURE__ */ d(Xe, { tooltipContent: u, limitWidth: !0, children: /* @__PURE__ */ R(j, { gap: 3, align: "center", children: [
        /* @__PURE__ */ d(V, { size: 1, children: t }),
        c
      ] }) }),
      n && /* @__PURE__ */ d(V, { size: 1, children: n })
    ] }),
    /* @__PURE__ */ R(lL, { height: r, width: o, children: [
      a && /* @__PURE__ */ d(dL, { children: a }),
      /* @__PURE__ */ d(j, { itemsSpacing: 4, children: /* @__PURE__ */ d(Xe, { tooltipContent: typeof i == "string" ? i : null, children: /* @__PURE__ */ d(V, { size: 3, monotype: !0, scale: "xs", children: i }) }) }),
      l && /* @__PURE__ */ d(bd, { children: l }),
      s && /* @__PURE__ */ d(uL, { children: /* @__PURE__ */ d(V, { size: 3, children: s }) })
    ] })
  ] });
}
function fL({
  callback: e
}) {
  const t = ne(null);
  return ie(() => {
    const n = (r) => {
      t.current && !t.current.contains(r.target) && e(r);
    };
    return document.addEventListener("mousedown", n), document.addEventListener("touchstart", n), () => {
      document.removeEventListener("mousedown", n), document.removeEventListener("touchstart", n);
    };
  }, [t, e]), {
    ref: t
  };
}
const hL = T.div.withConfig({
  displayName: "multiselect-dropdown__DropdownContainer",
  componentId: "sc-zjn4oc-0"
})(({
  theme: e,
  disabled: t
}) => ({
  outline: "none",
  ...t && {
    opacity: "0.5",
    pointerEvents: "none"
  }
})), pL = T(j).withConfig({
  displayName: "multiselect-dropdown__MultiSelectContainer",
  componentId: "sc-zjn4oc-1"
})(({
  theme: e
}) => ({
  borderRadius: e.borderRadius.base,
  padding: "8px",
  background: e.styleguideColors.fillSecondary,
  ":hover, :active": {
    svg: {
      color: e.styleguideColors.fillPrimaryRed
    }
  }
})), mL = T(j).withConfig({
  displayName: "multiselect-dropdown__InputContainer",
  componentId: "sc-zjn4oc-2"
})(({
  theme: e
}) => ({
  width: "100%"
})), gL = T(od).withConfig({
  displayName: "multiselect-dropdown__StyledInput",
  componentId: "sc-zjn4oc-3"
})(() => ({
  width: "100%",
  border: "none",
  height: "24px",
  "> div": {
    padding: "0 8px"
  }
})), vL = T(j).withConfig({
  displayName: "multiselect-dropdown__DropdownIconWrapper",
  componentId: "sc-zjn4oc-4"
})(({
  theme: e
}) => ({
  paddingRight: "8px",
  marginLeft: "8px"
})), yL = T(we).withConfig({
  displayName: "multiselect-dropdown__ArrowSvgIcon",
  componentId: "sc-zjn4oc-5"
})(({
  theme: e
}) => ({
  path: {
    fill: e.styleguideColors.contentPrimary
  }
})), CL = T(we).withConfig({
  displayName: "multiselect-dropdown__ClearSvgIcon",
  componentId: "sc-zjn4oc-6"
})(({
  theme: e
}) => ({
  path: {
    stroke: e.styleguideColors.contentPrimary
  }
})), wL = T.span.withConfig({
  displayName: "multiselect-dropdown__ChipItemContainer",
  componentId: "sc-zjn4oc-7"
})(({
  theme: e
}) => ({
  borderRadius: e.borderRadius.base,
  cursor: "pointer",
  padding: "2px 8px",
  background: e.styleguideColors.fillTertiary,
  color: e.styleguideColors.contentPrimary,
  wordBreak: "break-word"
})), bL = T.div.withConfig({
  displayName: "multiselect-dropdown__ItemsContainer",
  componentId: "sc-zjn4oc-8"
})(({
  theme: e,
  isOpen: t
}) => ({
  display: t ? "inherit" : "none",
  marginTop: 4,
  borderRadius: e.borderRadius.base,
  background: e.styleguideColors.fillSecondary,
  maxHeight: "250px",
  overflowY: "scroll"
})), xL = T(j).withConfig({
  displayName: "multiselect-dropdown__ItemsContainerEmpty",
  componentId: "sc-zjn4oc-9"
})(({
  theme: e
}) => ({
  padding: "32px 16px",
  pointerEvents: "none",
  justifyContent: "center"
})), _L = T(j).withConfig({
  displayName: "multiselect-dropdown__ItemContainer",
  componentId: "sc-zjn4oc-10"
})(({
  theme: e
}) => ({
  cursor: "pointer",
  minHeight: 36,
  padding: "8px 16px",
  wordBreak: "break-word",
  ":hover, :active": {
    background: e.styleguideColors.fillSecondaryBlueHover,
    fontWeight: 600
  }
})), LL = T(we).withConfig({
  displayName: "multiselect-dropdown__MultiSelectDeleteIcon",
  componentId: "sc-zjn4oc-11"
})(({
  theme: e
}) => ({
  path: {
    stroke: e.styleguideColors.contentBlue
  },
  ":hover, :active": {
    path: {
      stroke: e.styleguideColors.contentRed
    }
  }
})), z0 = (e) => ({
  target: {
    name: void 0,
    value: e
  }
});
function gI(e) {
  const {
    items: t,
    value: n,
    label: r,
    placeholder: o,
    disabled: i = !1,
    onSelectItem: a,
    onAddItem: s,
    onRemoveItem: l,
    onChangeInput: c
  } = e, [u, f] = ve(""), {
    getSelectedItemProps: h,
    getDropdownProps: p,
    addSelectedItem: v,
    removeSelectedItem: g,
    selectedItems: m,
    setSelectedItems: _,
    reset: w
  } = Y3({
    initialSelectedItems: n,
    onSelectedItemsChange: (B) => {
      a && a(z0(B.selectedItems));
    }
  }), b = [...u?.length >= 3 ? [{
    id: u,
    label: u,
    value: u,
    chipLabel: u
  }] : [], ...t], {
    isOpen: C,
    getToggleButtonProps: P,
    getLabelProps: O,
    getMenuProps: N,
    getInputProps: U,
    getItemProps: F,
    openMenu: S
  } = Sn({
    inputValue: u,
    items: b,
    onStateChange: ({
      inputValue: B,
      type: E,
      selectedItem: k
    }) => {
      switch (E) {
        case Sn.stateChangeTypes.InputChange:
          f(B || ""), c && c(B || "");
          break;
        case Sn.stateChangeTypes.InputKeyDownEnter:
        case Sn.stateChangeTypes.ItemClick:
        case Sn.stateChangeTypes.InputBlur:
          const Z = m.some((M) => M.value === k?.value);
          k && (Z ? (_(m.filter((M) => M.value !== k.value)), l && l(z0(k))) : (v(k), s && s(z0(k))));
          break;
        case Sn.stateChangeTypes.FunctionCloseMenu:
          I();
          break;
      }
    },
    stateReducer: (B, E) => {
      const {
        changes: k,
        type: Z
      } = E;
      switch (Z) {
        case Sn.stateChangeTypes.InputKeyDownEnter:
        case Sn.stateChangeTypes.ItemClick:
          return {
            ...k,
            isOpen: B.isOpen
            // keep the menu open after selection.
          };
        default:
          return k;
      }
    }
  }), {
    ref: H
  } = fL({
    callback: () => {
      C && I();
    }
  });
  ie(() => {
    (!n || n.length < 1) && w();
  }, [n]);
  const I = () => {
    f(""), c && c("");
  }, x = () => {
    I(), a && a(z0(null)), w();
  }, D = C || m.length === 0;
  return /* @__PURE__ */ d(hL, { disabled: i, ref: H, children: /* @__PURE__ */ R(Fe, { itemsSpacing: 4, children: [
    r && /* @__PURE__ */ d(V, { lineHeight: "xs", ...O(), size: 1, children: r }),
    /* @__PURE__ */ R("div", { children: [
      /* @__PURE__ */ R(pL, { isOpen: C, align: "center", justify: "space-between", ...P(p({
        preventKeyAction: C
      })), children: [
        /* @__PURE__ */ R(mL, { gap: 8, wrap: "wrap", children: [
          m.map((B, E) => /* @__PURE__ */ d(wL, { ...h({
            selectedItem: B,
            index: E
          }), children: /* @__PURE__ */ d(V, { lineHeight: "xs", size: 3, variation: B ? "inherit" : "darkGray", children: /* @__PURE__ */ R(j, { align: "center", gap: 4, children: [
            B?.chipLabel || B?.label,
            /* @__PURE__ */ d(LL, { onClick: (k) => {
              k.preventDefault(), k.stopPropagation(), g(B);
            }, size: 14, src: Z2 })
          ] }) }) }, `selected-item-${E}`)),
          D ? /* @__PURE__ */ d(gL, { ...U({
            placeholder: o,
            value: u || "",
            disabled: i,
            onFocus() {
              S();
            }
          }, {
            suppressRefError: !0
          }), prefixIcon: /* @__PURE__ */ d(we, { src: Vc }) }) : null
        ] }),
        /* @__PURE__ */ R(vL, { children: [
          !!m.length && /* @__PURE__ */ d(CL, { src: Z2, onClick: x, marginRight: !0 }),
          /* @__PURE__ */ d(yL, { src: X2, rotate: C })
        ] })
      ] }),
      /* @__PURE__ */ d(bL, { ...N(), isOpen: C, children: C && (b && b.length ? b.map((B, E) => /* @__PURE__ */ d(_L, { align: "center", justify: "space-between", itemsSpacing: 10, ...F({
        item: B,
        index: E,
        "aria-selected": m.includes(B)
      }), children: /* @__PURE__ */ d(V, { size: 3, lineHeight: "xs", scale: "xs", children: B.label }) }, `${B.value}${E}`)) : /* @__PURE__ */ d(xL, { children: /* @__PURE__ */ d(V, { size: 3, lineHeight: "xs", scale: "xs", children: "No items found" }) })) })
    ] })
  ] }) });
}
const SL = T(Fe).withConfig({
  displayName: "modal-content-header__HeaderContainer",
  componentId: "sc-fyacs1-0"
})(({
  theme: e,
  margin: t
}) => e.withMedia({
  margin: t || "16px 0 16px 0"
})), vI = ({
  title: e,
  subtitle: t,
  appName: n,
  margin: r
}) => /* @__PURE__ */ R(SL, { align: "center", itemsSpacing: 4, margin: r, children: [
  /* @__PURE__ */ d(a0, { scale: "lg", size: 1, variation: "black", children: e }),
  (t || n) && /* @__PURE__ */ R(V, { scale: "md", size: 3, variation: "darkGray", children: [
    `${t && t} `,
    n && /* @__PURE__ */ d(V, { scale: "md", size: 3, variation: "black", children: n })
  ] })
] }), EL = T.div.withConfig({
  displayName: "searchable-dropdown__StyledDropdown",
  componentId: "sc-14ny1jx-0"
})(({
  theme: e,
  disabled: t
}) => ({
  outline: "none",
  position: "relative",
  borderRadius: e.borderRadius.base,
  ...t && {
    opacity: "0.5",
    pointerEvents: "none"
  },
  background: e.styleguideColors.fillSecondary,
  ":hover, :active": {
    background: e.styleguideColors.fillSecondary,
    svg: {
      path: {
        fill: e.styleguideColors.fillPrimaryRed
      }
    }
  }
})), ML = T(j).withConfig({
  displayName: "searchable-dropdown__StyledContentRow",
  componentId: "sc-14ny1jx-1"
})(({
  theme: e,
  error: t
}) => e.withMedia({
  width: "100%",
  border: t ? `1px solid ${e.styleguideColors.contentRed}` : "none"
})), IL = T.input.withConfig({
  displayName: "searchable-dropdown__StyledInput",
  componentId: "sc-14ny1jx-2"
})(({
  theme: e,
  fontSize: t,
  icon: n
}) => ({
  lineHeight: "1.5",
  fontSize: t,
  height: "36px",
  borderRadius: e.borderRadius.base,
  outline: "none",
  padding: n ? "0 12px" : "0 16px",
  transition: "all 200ms ease",
  width: "100%",
  color: e.styleguideColors.contentPrimary,
  border: "none",
  background: e.styleguideColors.fillSecondary,
  ":hover": {
    cursor: "pointer"
  }
})), PL = T.div.withConfig({
  displayName: "searchable-dropdown__ItemContainer",
  componentId: "sc-14ny1jx-3"
})(({
  theme: e,
  isOpen: t,
  height: n,
  fontSize: r,
  maxHeight: o
}) => ({
  display: t ? "block" : "none",
  borderRadius: e.borderRadius.base,
  fontSize: r,
  paddingLeft: "6px",
  background: e.styleguideColors.fillSecondary,
  boxShadow: "0 1px 0 rgba(0, 0, 0, 0.06)",
  marginTop: "4px",
  height: n,
  maxHeight: o,
  overflowY: "auto",
  position: "absolute",
  top: "100%",
  width: "100%",
  zIndex: "1000"
})), kL = T.div.withConfig({
  displayName: "searchable-dropdown__Item",
  componentId: "sc-14ny1jx-4"
})(({
  theme: e,
  selected: t
}) => ({
  display: "block",
  cursor: "pointer",
  padding: "8px 10px",
  color: e.styleguideColors.contentPrimary,
  ":hover, :active": {
    background: e.styleguideColors.fillSecondaryBlueHover
  },
  fontWeight: t ? 600 : 400
})), TL = T.button.withConfig({
  displayName: "searchable-dropdown__ArrowButton",
  componentId: "sc-14ny1jx-5"
})({
  display: "flex",
  alignItems: "center",
  background: "transparent",
  border: 0,
  padding: 0,
  cursor: "pointer"
}), HL = T(we).withConfig({
  displayName: "searchable-dropdown__ArrowSvg",
  componentId: "sc-14ny1jx-6"
})(({
  theme: e
}) => ({
  marginRight: "16px",
  path: {
    fill: e.styleguideColors.contentPrimary
  }
})), pc = T.div.withConfig({
  displayName: "searchable-dropdown__CustomIcon",
  componentId: "sc-14ny1jx-7"
})(({
  inLoop: e
}) => ({
  margin: e ? "0 12px 0 0" : "0 0 0 16px",
  display: "inline",
  position: "relative",
  bottom: e ? "0" : "1px"
})), yI = ({
  items: e,
  value: t,
  height: n,
  isError: r,
  fontSize: o,
  maxHeight: i,
  onSelect: a,
  placeholder: s
}) => {
  const [l, c] = ve(""), [u, f] = ve(!1), [h, p] = ve(null), v = ne(null), {
    ref: g
  } = S2({
    callback: () => {
      f(!1);
    }
  });
  ie(() => {
    t.icon && p(t.icon);
  }, [t]);
  const m = (C) => {
    c(""), a(C), f((P) => !P), f(!u), p(C.icon);
  }, _ = (C) => {
    f(!0);
  }, w = () => l || (t ? t.label : ""), b = ((C, P) => C.filter((O) => O.label.toLowerCase().indexOf(P.toLowerCase()) > -1))(e, l);
  return /* @__PURE__ */ R(EL, { ref: g, children: [
    /* @__PURE__ */ d(j, { align: "center", justify: "space-between", onClick: _, children: /* @__PURE__ */ R(ML, { justify: "space-around", align: "center", error: r, children: [
      h && /* @__PURE__ */ d(pc, { children: h }),
      /* @__PURE__ */ d(IL, { ref: v, placeholder: s, value: w(), onChange: (C) => {
        c(C.target.value), a({});
      }, fontSize: o, icon: !!h }),
      /* @__PURE__ */ d(TL, { type: "button", "aria-label": u ? "Close menu" : "Open menu", "aria-expanded": u, onClick: (C) => {
        C.stopPropagation(), f((P) => !P);
      }, children: /* @__PURE__ */ d(HL, { src: u ? ei : X2, "aria-hidden": "true" }) })
    ] }) }),
    /* @__PURE__ */ d(PL, { isOpen: u, height: n, fontSize: o, maxHeight: i, children: b.map((C, P) => /* @__PURE__ */ R(kL, { onClick: () => m(C), selected: C.value === t.value, children: [
      C.icon && /* @__PURE__ */ d(pc, { inLoop: !0, children: C.icon }),
      C.label
    ] }, P)) })
  ] });
};
var Q0 = /* @__PURE__ */ ((e) => (e.V1 = "1", e.V2 = "2", e))(Q0 || {}), _e = /* @__PURE__ */ ((e) => (e[e.System = 1] = "System", e[e.Cep18 = 2] = "Cep18", e[e.CustomCep18 = 3] = "CustomCep18", e[e.CEP47Nft = 4] = "CEP47Nft", e[e.CustomCEP47Nft = 5] = "CustomCEP47Nft", e[e.DeFi = 6] = "DeFi", e[e.CEP78Nft = 7] = "CEP78Nft", e[e.CustomCEP78Nft = 8] = "CustomCEP78Nft", e[e.NFTMarketplace = 9] = "NFTMarketplace", e[e.CEP95Nft = 10] = "CEP95Nft", e))(_e || {}), DL = /* @__PURE__ */ ((e) => (e.accountHash = "account-hash", e.hash = "hash", e))(DL || {}), At = /* @__PURE__ */ ((e) => (e[e.account = 0] = "account", e[e.hash = 1] = "hash", e))(At || {});
const AL = 1, NL = 7, RL = {
  1: "WASM",
  //"ModuleBytes"
  2: "Contract call",
  //"StoredContractByHash"
  3: "Contract call",
  //"StoredContractByName",
  4: "Contract call",
  //"StoredVersionedContractByHash",
  5: "Contract call",
  //"StoredVersionedContractByName",
  6: "Native",
  7: "WASM"
};
var OL = /* @__PURE__ */ ((e) => (e.TRANSFER = "transfer", e))(OL || {});
const xd = (e, t, n) => e === n && t === "transfer", BL = (e) => e === AL, Cr = (e) => e === NL, CI = (e) => !!(Cr(e.executionTypeId) && e.args?.amount && e.args?.attached_value), FL = (e) => e?.latest_version_contract_type_id === _e.CustomCep18 || e?.latest_version_contract_type_id === _e.Cep18, VL = (e) => yn(10).pow(Number(e || 0)), $L = (e, t) => yn(e?.toString() || 0).div(VL(Number(t || 0))).toString(), WL = (e, t, n) => {
  const r = e ? Ut(e, {
    precision: t ?? hl
  }) : "-";
  return r.length > 7 && n ? dm(e) : r;
};
function _d({
  amount: e,
  decimals: t,
  symbol: n = "",
  precision: r = U2,
  shouldShortenAmount: o = !1
}) {
  if (e == null)
    return /* @__PURE__ */ d(ye, { children: "N/A" });
  const i = t ? $L(e, t) : yn(e.toString() || "0").toString(), s = WL(i, r, o) + ` ${n}`;
  return /* @__PURE__ */ d(ye, { children: s });
}
function jo({
  motes: e,
  precisionCase: t,
  hideCsprCurrency: n
}) {
  const r = Pa(t);
  return /* @__PURE__ */ d(_d, { decimals: __, amount: e != null ? String(e) : null, symbol: n ? "" : "CSPR", precision: r });
}
const d0 = ({
  amount: e,
  rate: t
}) => {
  const n = e ? Cd(e) : 0, r = t && n ? yn(n).mul(t).toString() : null;
  return /* @__PURE__ */ R(ye, { children: [
    /* @__PURE__ */ d(V, { size: 3, monotype: !0, variation: "black", children: /* @__PURE__ */ d(jo, { motes: e, precisionCase: Kn.small }) }),
    /* @__PURE__ */ R(V, { size: 3, monotype: !0, variation: "darkGray", children: [
      "(",
      fm(r ?? "0", "USD", {
        precision: pl
      }),
      ")"
    ] })
  ] });
}, Ld = Cn({
  getAccountInfo: () => null,
  getPublicKeyAccountHash: () => null,
  getContractInfoByHash: () => null,
  getContractPackageInfoByHash: () => null,
  csprLiveDomainPath: ""
}), {
  Provider: ZL
} = Ld, ut = () => Yn(Ld), Sd = (e) => {
  const {
    getAccountInfo: t,
    csprLiveDomainPath: n,
    children: r
  } = e, o = le((s) => {
    const l = t(s)?.public_key;
    return l || null;
  }, [t]);
  return /* @__PURE__ */ d(ZL, { value: {
    getAccountInfo: t,
    getPublicKeyAccountHash: o,
    getContractInfoByHash: (s) => e.getContractInfoByHash ? e.getContractInfoByHash(s) : null,
    getContractPackageInfoByHash: (s) => e.getContractPackageInfoByHash ? e.getContractPackageInfoByHash(s) : null,
    csprLiveDomainPath: n
  }, children: r });
}, zL = (e) => e == null || Object.keys(e).length === 0, UL = (e) => {
  const t = () => {
    let i;
    if ("publicKeyHex" in e)
      i = Jd.fromHex(e.publicKeyHex);
    else if (!("base64" in e)) throw Error("missing account key");
    return i;
  };
  return {
    getPublicKey: () => t().toHex(),
    getAccountHash: () => xo.encodeBase16(t().accountHash().toBytes()),
    getBase64AccountHash: () => xo.encodeBase64(t().accountHash().toBytes())
  };
}, GL = (e) => {
  if (!e) return null;
  const t = e.info?.owner?.branding?.logo;
  return t?.svg ? t?.svg : t?.png_256 ? t?.png_256 : null;
}, jL = (e) => {
  if (!e) return null;
  const t = e.avatar_url;
  return t || null;
}, E2 = (e) => e == null ? null : zL(e?.info) ? {
  name: e?.name,
  logo: jL(e)
} : {
  name: e?.info?.owner?.name,
  logo: GL(e)
}, KL = new RegExp("(?:(entity-)?contract(?:-package)?|account-hash|dictionary|withdraw|balance|deploy|uref|hash|era|bid)-(?=[0-9a-fA-F])", "gi"), qn = (e) => {
  const t = e.match(KL), n = t ? t[0] : "", r = n ? e.slice(n.length) : e;
  return {
    prefix: n,
    hash: r
  };
}, qL = ({
  namedKey: e,
  noPrefix: t,
  hashLength: n,
  csprLiveDomainPath: r
}) => {
  const {
    prefix: o,
    hash: i
  } = qn(e), a = cn([Ae.TINY, Ae.MEDIUM, Ae.FULL, Ae.FULL], [n]), s = n ?? a, l = `${r}/search/${e}`, c = Ot(i, s);
  return /* @__PURE__ */ d(j, { children: /* @__PURE__ */ R(ct, { color: "hash", href: l, children: [
    !t && o,
    c
  ] }) });
}, YL = ({
  purse: e,
  fontSize: t = "xs",
  hashLength: n = Ae.TINY,
  csprLiveDomainPath: r
}) => /* @__PURE__ */ R(j, { itemsSpacing: 4, children: [
  /* @__PURE__ */ d(Xe, { scale: "xs", lineHeight: "xs", tooltipContent: e, children: /* @__PURE__ */ d(V, { lineHeight: "xs", size: 3, monotype: !0, noWrap: !0, scale: t, children: /* @__PURE__ */ d(qL, { namedKey: e, hashLength: n, csprLiveDomainPath: r }) }) }),
  /* @__PURE__ */ d(Sr, { value: e, minified: !0 })
] }), mc = ({
  publicKey: e,
  accountHash: t,
  loading: n,
  purse: r,
  renderAsResultAction: o,
  actionPoolAccountHash: i,
  purseAccountInfoFromTransfer: a
}) => {
  const {
    getAccountInfo: s,
    csprLiveDomainPath: l
  } = ut(), c = s(e || t || ""), u = E2(c?.account_info || c?.centralized_account_info || a), f = u && u?.logo, h = u?.name, p = c?.cspr_name;
  return t === i && o ? /* @__PURE__ */ R(j, { itemsSpacing: 8, align: "center", children: [
    /* @__PURE__ */ d(It, { size: "small", path: Oc, loading: n, alt: "Auction contract logo" }),
    /* @__PURE__ */ d(Xe, { tooltipContent: i, caption: "Account Hash", children: /* @__PURE__ */ d(V, { size: 3, monotype: !0, children: /* @__PURE__ */ d(ct, { href: `${l}/account/${i}`, color: "hash", "aria-description": "Link to account details", children: "Auction Pool" }) }) })
  ] }) : e || t ? /* @__PURE__ */ d(Jn, { logo: f, name: h, hash: e || t, csprName: p ?? void 0, loading: n, navigateToPath: `${l}/account/${e || t}`, avatarSize: "small", hashFontSize: "sm", minifiedCopyNotification: !0 }) : /* @__PURE__ */ d(YL, { purse: r, fontSize: "sm", csprLiveDomainPath: l });
}, Ed = ({
  timeTransactionCurrencyRate: e,
  transfer: t,
  loading: n,
  actionPoolAccountHash: r,
  renderAsResultAction: o = !1
}) => {
  const i = t.from_purse_public_key ? UL({
    publicKeyHex: t.from_purse_public_key
  }).getAccountHash() : "";
  return n ? /* @__PURE__ */ d(V, { size: 3, children: /* @__PURE__ */ d(y2, {}) }) : /* @__PURE__ */ R(j, { align: "center", itemsSpacing: 8, wrap: "nowrap", children: [
    /* @__PURE__ */ d(V, { size: 3, monotype: !0, variation: "black", children: o ? "Transferred" : "Transfer" }),
    " ",
    /* @__PURE__ */ d(d0, { amount: t.amount, rate: e }),
    o && /* @__PURE__ */ R(ye, { children: [
      /* @__PURE__ */ d(V, { size: 3, variation: "darkGray", children: "from" }),
      /* @__PURE__ */ d(V, { size: 3, monotype: !0, variation: "black", children: /* @__PURE__ */ d(mc, { publicKey: t.from_purse_public_key, accountHash: t.from_purse_public_key ? i : null, purse: t.from_purse, purseAccountInfoFromTransfer: t.from_purse_account_info || t.from_purse_centralized_account_info, loading: n, renderAsResultAction: o, actionPoolAccountHash: r }) })
    ] }),
    /* @__PURE__ */ d(V, { size: 3, variation: "darkGray", children: "to" }),
    /* @__PURE__ */ d(V, { size: 3, monotype: !0, variation: "black", children: /* @__PURE__ */ d(mc, { publicKey: t.to_purse_public_key, accountHash: t.to_account_hash, purse: t.to_purse, purseAccountInfoFromTransfer: t.to_purse_account_info || t.to_purse_centralized_account_info, loading: n, renderAsResultAction: o, actionPoolAccountHash: r }) })
  ] });
}, XL = {
  [_e.Cep18]: Va,
  [_e.CustomCep18]: Va,
  [_e.CEP47Nft]: k2,
  [_e.CustomCEP47Nft]: k2,
  [_e.CEP78Nft]: k2,
  [_e.CustomCEP78Nft]: k2,
  [_e.CEP95Nft]: k2,
  [_e.DeFi]: G4
}, QL = K4, f0 = ({
  src: e,
  size: t = "default",
  loading: n,
  contractTypeId: r
}) => {
  const i = (r ? XL[r] : null) || QL;
  return e ? /* @__PURE__ */ d(It, { size: t, src: e, loading: n, alt: "Contract logo" }) : /* @__PURE__ */ d(It, { size: t, path: i, loading: n });
}, Ko = 20, Md = (e, t) => e && e.length > t ? e.substring(0, t - 1) + "..." : e, JL = ({
  hash: e,
  contractPackage: t,
  avatarSize: n = "default",
  hashLength: r = Ae.TINY,
  loading: o,
  path: i
}) => {
  const {
    latest_version_contract_type_id: a,
    icon_url: s,
    name: l,
    contract_name: c
  } = t, u = l || c, f = u && r === Ae.TINY ? Md(u, Ko) : u;
  return /* @__PURE__ */ R(j, { align: "center", itemsSpacing: 12, children: [
    /* @__PURE__ */ d(f0, { src: s, size: n, contractTypeId: a, loading: o }),
    /* @__PURE__ */ d(o0, { extendedLine: {
      title: u ?? void 0,
      caption: "Contract package name"
    }, tooltipCaption: "Contract package hash", hash: e, children: /* @__PURE__ */ d(Fe, { children: f ? /* @__PURE__ */ R(ye, { children: [
      /* @__PURE__ */ d(V, { size: 3, monotype: !0, scale: "xs", lineHeight: "xs", children: /* @__PURE__ */ d(Ho, { hash: e, href: i, hashLength: r }) }),
      /* @__PURE__ */ d(Er, { size: 2, children: /* @__PURE__ */ d(V, { size: 3, scale: "xs", lineHeight: "xs", variation: "darkGray", noWrap: !0, children: f }) })
    ] }) : /* @__PURE__ */ d(V, { size: 3, monotype: !0, scale: "xs", lineHeight: "xs", children: /* @__PURE__ */ d(Ho, { href: i, hash: e, hashLength: r }) }) }) })
  ] });
}, Id = {
  [_e.System]: "System Contract",
  [_e.Cep18]: "CEP-18 Token",
  [_e.CustomCep18]: "CEP-18 Token",
  [_e.CEP47Nft]: "CEP-47 NFT",
  [_e.CustomCEP47Nft]: "CEP-47 NFT",
  [_e.DeFi]: "DeFi",
  [_e.CEP78Nft]: "CEP-78 NFT",
  [_e.CustomCEP78Nft]: "CEP-78 NFT",
  [_e.NFTMarketplace]: "NFT Marketplace",
  [_e.CEP95Nft]: "CEP-95 NFT"
}, eS = ({
  contractTypeId: e
}) => /* @__PURE__ */ d(ye, { children: e ? Id[e] : null }), tS = ({
  hash: e,
  iconSize: t = "small",
  hashFontSize: n = "sm",
  hashLength: r,
  path: o
}) => {
  const i = t === "default" ? 12 : 4;
  return e ? /* @__PURE__ */ R(j, { itemsSpacing: i, align: "center", children: [
    /* @__PURE__ */ d(f0, { size: t, contractTypeId: null }),
    /* @__PURE__ */ d(Xe, { tooltipContent: e, caption: "Contract Package Hash", children: /* @__PURE__ */ d(V, { size: 3, variation: "darkGray", noWrap: !0, scale: n, monotype: !0, lineHeight: "xs", children: /* @__PURE__ */ d(ct, { href: o, "aria-description": "Link to contract package details", color: "hash", children: Ot(e, r) }) }) }),
    /* @__PURE__ */ d(Sr, { value: e, minified: !0 })
  ] }) : null;
}, nS = ({
  hash: e,
  contractPackage: t,
  hideContractType: n = !1,
  hashLength: r = Ae.TINY,
  avatarSize: o = "tiny",
  hashFontSize: i = "xs",
  loading: a,
  path: s
}) => {
  const {
    latest_version_contract_type_id: l,
    icon_url: c,
    name: u,
    contract_name: f
  } = t ?? {}, h = Md(u || f, Ko), p = l ? Id[l] : "", v = u ? h : Ot(e, r), g = !n && v.length + p.length < Ko;
  return /* @__PURE__ */ R(j, { itemsSpacing: 4, align: "center", children: [
    /* @__PURE__ */ R(j, { itemsSpacing: o === "default" ? 12 : 4, align: "center", children: [
      /* @__PURE__ */ d(f0, { size: o, contractTypeId: l, src: c, loading: a }),
      /* @__PURE__ */ d(o0, { hash: e, tooltipCaption: "Contract Package Hash", extendedLine: {
        title: u || f || void 0,
        caption: "Contract name"
      }, children: /* @__PURE__ */ d(V, { size: 3, variation: "darkGray", noWrap: !0, scale: i, monotype: !0, children: /* @__PURE__ */ d(ct, { href: s, "aria-description": "Link to contract package details", color: "hash", children: v }) }) })
    ] }),
    g && /* @__PURE__ */ d(V, { size: 3, variation: "darkGray", noWrap: !0, scale: i, children: /* @__PURE__ */ d(eS, { contractTypeId: l }) })
  ] });
}, M2 = ({
  withName: e = !1,
  ...t
}) => t.contractPackage ? e ? /* @__PURE__ */ d(JL, { ...t, contractPackage: t.contractPackage }) : /* @__PURE__ */ d(nS, { ...t }) : /* @__PURE__ */ d(tS, { hash: t.hash, iconSize: t.avatarSize, hashFontSize: t.hashFontSize, hashLength: t.hashLength, path: t.path }), h0 = (e) => e != null, rS = (e) => {
  if (e === void 0)
    return [];
  const t = /* @__PURE__ */ new Set(), n = [];
  for (const r of e)
    t.has(r) || (t.add(r), n.push(r));
  return n;
};
function wI(e, t) {
  const n = e, r = t, o = {};
  for (const i of n) {
    const a = r(i);
    o[a] = i;
  }
  return o;
}
function Pd(e) {
  return typeof e == "object" && e !== null;
}
const oS = ({
  deploy: e
}) => {
  const t = Pd(e.args.token_to_trade_contract_hash_key.parsed) ? e.args.token_to_trade_contract_hash_key.parsed?.Hash : e.args.token_to_trade_contract_hash_key.parsed, {
    hash: n
  } = qn(t || ""), {
    getContractInfoByHash: r,
    csprLiveDomainPath: o
  } = ut(), i = r(n), a = i?.contract_package;
  return /* @__PURE__ */ R(j, { align: "center", itemsSpacing: 8, children: [
    /* @__PURE__ */ d(V, { monotype: !0, size: 3, wordBreak: !0, noWrap: !0, variation: "black", children: "CSPR.fun trade" }),
    a ? /* @__PURE__ */ R(ye, { children: [
      /* @__PURE__ */ d(V, { size: 3, noWrap: !0, variation: "darkGray", children: "with" }),
      /* @__PURE__ */ d(j, { align: "center", itemsSpacing: 2, children: /* @__PURE__ */ d(M2, { hash: i?.contract_package_hash, avatarSize: "small", hashFontSize: "sm", contractPackage: a, hideContractType: !1, path: `${o}/contract-package/${i?.contract_package_hash}` }) })
    ] }) : null
  ] });
}, Zr = (e) => {
  const t = typeof e == "string" ? e : e?.parsed;
  return typeof t == "string" || typeof t == "number" ? String(t) : void 0;
}, iS = (e) => {
  const t = e.token_metas?.parsed || e.token_id?.parsed || e.token_ids?.parsed, n = (r) => r?.parsed ? r?.parsed.map((o) => typeof o == "string" ? o : o.key) : [];
  if (t) {
    const o = [...[...n(e.token_ids), ...n(e.token_metas)], e.token_id?.parsed].filter(h0);
    return [...new Set(o)];
  }
  return null;
}, Je = (e, t) => {
  if (e && e.parsed) {
    if (e.parsed[t])
      return qn(e.parsed[t]);
    if (typeof e.parsed != "object")
      return qn(e.parsed);
  }
  return null;
}, kd = {
  [Et.addBid]: "Add",
  [Et.withdrawBid]: "Withdraw",
  [Et.activateBid]: "Activate",
  [Et.delegate]: "Delegate",
  [Et.undelegate]: "Undelegate",
  [Et.redelegate]: "Redelegate"
}, Td = ({
  identifier: e,
  contract_package_hash: t
}) => {
  const {
    csprLiveDomainPath: n
  } = ut();
  return /* @__PURE__ */ R(j, { align: "center", itemsSpacing: 8, children: [
    /* @__PURE__ */ d(It, { path: Oc, size: "small", alt: "Auction contract logo" }),
    /* @__PURE__ */ d(V, { size: 3, variation: "blue", monotype: !0, children: /* @__PURE__ */ d(ct, { href: `${n}/contract-package/${t}`, "aria-description": "Link to contract package details", color: "primaryBlue", children: e }) })
  ] });
}, gc = ({
  publicKey: e,
  prefix: t,
  avatarSize: n
}) => {
  const {
    getAccountInfo: r,
    csprLiveDomainPath: o
  } = ut(), i = n ?? cn(["small", "default"], []), a = e ? r(e) : void 0, s = E2(a?.account_info || a?.centralized_account_info), l = s?.name;
  return e ? /* @__PURE__ */ R(ye, { children: [
    /* @__PURE__ */ d(V, { size: 3, variation: "darkGray", children: t }),
    /* @__PURE__ */ d(Jn, { logo: s?.logo, name: l, hash: e, loading: !e, navigateToPath: `${o}/account/${e}`, avatarSize: i, hashFontSize: "sm", minifiedCopyNotification: !0 })
  ] }) : null;
}, aS = ({
  deploy: e
}) => /* @__PURE__ */ R(j, { align: "center", itemsSpacing: 8, children: [
  /* @__PURE__ */ d(V, { size: 3, monotype: !0, variation: "black", children: e.entryPoint?.name }),
  /* @__PURE__ */ d(V, { size: 3, variation: "darkGray", children: "with" }),
  /* @__PURE__ */ d(Td, { identifier: "Auction System Contract", contract_package_hash: e.contractPackage?.contract_package_hash })
] }), sS = ({
  deploy: e
}) => {
  const {
    args: t,
    timeTransactionCurrencyRate: n,
    contractPackage: r,
    entryPoint: o
  } = e, i = Zr(t.amount);
  return /* @__PURE__ */ R(j, { align: "center", itemsSpacing: 8, children: [
    /* @__PURE__ */ d(V, { size: 3, monotype: !0, variation: "black", children: kd[o?.name || ""] }),
    /* @__PURE__ */ d(Td, { identifier: "Auction", contract_package_hash: r?.contract_package_hash }),
    /* @__PURE__ */ d(V, { size: 3, variation: "black", monotype: !0, children: "bid" }),
    i && /* @__PURE__ */ R(ye, { children: [
      /* @__PURE__ */ d(V, { size: 3, variation: "darkGray", children: "of" }),
      /* @__PURE__ */ d(d0, { amount: i, rate: n })
    ] })
  ] });
}, cS = ({
  deploy: e
}) => {
  const {
    timeTransactionCurrencyRate: t,
    entryPoint: n,
    args: r
  } = e, o = Zr(r.amount), i = n?.name === Et.delegate ? "to" : "from";
  return /* @__PURE__ */ R(j, { align: "center", gap: 8, children: [
    /* @__PURE__ */ d(V, { size: 3, monotype: !0, variation: "black", children: kd[n?.name || ""] }),
    o && /* @__PURE__ */ d(d0, { amount: o, rate: t }),
    /* @__PURE__ */ d(gc, { publicKey: r.validator?.parsed, prefix: i, avatarSize: "small" }),
    /* @__PURE__ */ d(gc, { publicKey: r.new_validator?.parsed, prefix: "to", avatarSize: "small" })
  ] });
}, lS = ({
  deploy: e
}) => {
  const {
    entryPoint: t
  } = e, n = t?.name || "", r = n === Et.activateBid || n === Et.withdrawBid || n === Et.addBid;
  return n === Et.delegate || n === Et.undelegate || n === Et.redelegate ? /* @__PURE__ */ d(cS, { deploy: e }) : r ? /* @__PURE__ */ d(sS, { deploy: e }) : /* @__PURE__ */ d(aS, { deploy: e });
};
var uS = /* @__PURE__ */ ((e) => (e.Bool = "Bool", e.I32 = "I32", e.I64 = "I64", e.U8 = "U8", e.U32 = "U32", e.U64 = "U64", e.U128 = "U128", e.U256 = "U256", e.U512 = "U512", e.Unit = "Unit", e.String = "String", e.Key = "Key", e.URef = "URef", e.Option = "Option", e.List = "List", e.ByteArray = "ByteArray", e.Result = "Result", e.Map = "Map", e.Tuple1 = "Tuple1", e.Tuple2 = "Tuple2", e.Tuple3 = "Tuple3", e.Any = "Any", e.PublicKey = "PublicKey", e))(uS || {});
const dS = (e) => e ? [...e.args.keys()].reduce((n, r) => ({
  ...n,
  [r]: e.getByName(r)?.toJSON()
}), {}) : {}, fS = (e) => {
  if (!e) return null;
  if (((e.api_version && e.api_version.startsWith("1") ? Q0.V1 : Q0.V2) || Q0.V2) === "1") {
    const r = e4.fromJSON(e);
    return r?.executionResults && r?.executionResults[0] ? t4.fromV1(r.executionResults?.[0].result) : null;
  }
  const n = n4.fromJSON(e);
  return n?.executionInfo ? n.executionInfo.executionResult : null;
}, hS = (e) => {
  const r = (fS(e)?.effects ?? []).filter((i) => i.kind.isWriteAccount());
  return (r?.length > 0 ? r[0] : null)?.kind?.parseAsWriteAccount().toPrefixedString();
};
function pS(e) {
  const t = Tc.toJSON(e);
  return dS(r4.fromBytes(xo.decodeBase16(t.bytes.substring(8))));
}
function mS(e) {
  const t = e.args.args.get("args");
  if (!t) return null;
  try {
    return pS(t);
  } catch (n) {
    return console.error("getWasmProxyArgumentsFromRawData", n), null;
  }
}
const bI = (e, t) => {
  const n = [];
  return e ? (e.forEach((r) => {
    t.forEach((o) => {
      if (o in r && r[o] !== null && r[o] !== void 0) {
        const i = r[o];
        if (i) {
          const {
            hash: a
          } = qn(i);
          n.push(a);
        }
      }
    });
  }), n.length > 0 ? n.filter(h0) : null) : null;
}, xI = (e, t) => {
  const n = [];
  if (!e)
    return null;
  const r = rS(t);
  return e.forEach((o) => {
    r.forEach((i) => {
      if (i in o.args && o.args[i] !== null && o.args[i] !== void 0) {
        if (Array.isArray(o.args[i].parsed))
          return;
        const a = Pd(o.args[i].parsed) ? Object.values(o.args[i].parsed)[0] : o.args[i].parsed;
        if (a) {
          const {
            hash: s
          } = qn(a);
          n.push(s);
        }
      }
    });
  }), n.length > 0 ? n.filter(h0) : null;
}, gS = ({
  deploy_hash: e,
  block_hash: t,
  caller_public_key: n,
  contract_hash: r,
  contract_package_hash: o,
  error_message: i,
  payment_amount: a,
  contract_entrypoint: s,
  contract_package: l,
  execution_type_id: c,
  nft_token_actions: u,
  ft_token_actions: f,
  account_info: h,
  centralized_account_info: p,
  rate: v,
  caller_cspr_name: g,
  caller_hash: m,
  consumed_gas: _,
  refund_amount: w,
  block_height: y,
  ...b
}) => ({
  ...b,
  accountInfo: h,
  blockHash: t,
  blockHeight: y,
  callerCsprName: g,
  callerHash: m,
  callerPublicKey: n,
  centralizedAccountInfo: p,
  consumedGas: _,
  contractHash: r,
  contractPackage: l,
  contractPackageHash: o,
  deployHash: e,
  entryPoint: s,
  errorMessage: i,
  executionTypeId: c,
  ftActions: f,
  nftActions: u,
  paymentAmount: a,
  refundAmount: w,
  timeTransactionCurrencyRate: v
}), _I = ({
  data: e,
  ...t
}) => ({
  ...t,
  data: e ? e.map(gS) : []
}), Hd = ({
  deploy: e,
  deployRawData: t,
  renderAsResultAction: n = !1
}) => {
  const {
    contractPackage: r
  } = e, o = hS(t?.data), {
    hash: i
  } = qn(o || ""), {
    getAccountInfo: a,
    getPublicKeyAccountHash: s,
    csprLiveDomainPath: l
  } = ut(), c = s(i), u = a(i), f = E2(u?.account_info || u?.centralized_account_info), h = f?.logo, p = f?.name, v = u?.cspr_name;
  return /* @__PURE__ */ R(j, { align: "center", itemsSpacing: 8, children: [
    /* @__PURE__ */ d(V, { size: 3, monotype: !0, variation: "black", children: n ? "Updated account" : "Update account" }),
    " ",
    (c || !!i) && /* @__PURE__ */ d(Jn, { logo: h, name: p, hash: c || i, csprName: v ?? void 0, loading: !i, navigateToPath: `${l}/account/${c || i}`, avatarSize: "small", hashFontSize: "sm", minifiedCopyNotification: !0 }),
    !n && /* @__PURE__ */ R(j, { itemsSpacing: 8, align: "center", children: [
      /* @__PURE__ */ d(V, { size: 3, variation: "darkGray", children: "with" }),
      /* @__PURE__ */ d(M2, { hash: r.contract_package_hash, contractPackage: r, hashFontSize: "sm", avatarSize: "small", path: `${l}/contract-package/${r.contract_package_hash}` })
    ] })
  ] });
}, I2 = ({
  path: e,
  contractPackage: t
}) => t ? /* @__PURE__ */ R(ye, { children: [
  /* @__PURE__ */ d(f0, { size: "small", contractTypeId: t?.latest_version_contract_type_id, src: t.icon_url }),
  /* @__PURE__ */ d(o0, { hash: t.contract_package_hash, tooltipCaption: "Contract Package Hash", extendedLine: {
    title: t?.name ?? void 0,
    caption: "Contract name"
  }, children: /* @__PURE__ */ d(V, { size: 3, variation: "black", monotype: !0, children: /* @__PURE__ */ d(ct, { href: e, "aria-description": "Link to contract package details", color: "primaryBlue", children: t.name }) }) }),
  /* @__PURE__ */ d(V, { size: 3, variation: "darkGray", children: "NFT(s)" })
] }) : null, vS = T.div.withConfig({
  displayName: "NftTokenIds__TokenWrapper",
  componentId: "sc-3y9nqg-0"
})(({
  theme: e
}) => ({
  padding: "2px 8px",
  borderRadius: "4px",
  backgroundColor: e.styleguideColors.fillSecondary
})), yS = Ae.TINY * 2 + 3, CS = ({
  token_id: e,
  path: t
}) => {
  const n = /* @__PURE__ */ d(vS, { children: /* @__PURE__ */ d(V, { size: 3, children: /* @__PURE__ */ d(ct, { color: "primaryBlue", href: t, "aria-description": "Link to nft token details", children: Ot(e.toString(), Ae.LITTLE) }) }) }, `token-${e}`);
  return e.length > yS ? /* @__PURE__ */ d(Xe, { tooltipContent: e, scale: "xs", lineHeight: "xs", caption: "Token ID", children: n }) : n;
}, p0 = ({
  nftTokenIds: e,
  collectionHash: t,
  csprLiveDomainPath: n
}) => /* @__PURE__ */ d(ye, { children: e ? e.map((r) => /* @__PURE__ */ d(CS, { token_id: r, path: `${n}/contracts/${t}/nfts/${r}` }, r)) : null });
var wS = /* @__PURE__ */ ((e) => (e[e.CEP47 = 1] = "CEP47", e[e.CEP78 = 2] = "CEP78", e))(wS || {});
const LI = {
  1: "CEP47",
  2: "CEP78"
};
var Rt = /* @__PURE__ */ ((e) => (e[e.Mint = 1] = "Mint", e[e.Burn = 2] = "Burn", e[e.Approve = 3] = "Approve", e[e.Transfer = 4] = "Transfer", e[e.Metadata = 5] = "Metadata", e[e.Revoke = 6] = "Revoke", e))(Rt || {});
const SI = {
  1: "Mint",
  2: "Burn",
  3: "Approve",
  4: "Transfer",
  5: "Metadata update",
  6: "Revoke"
};
var Ye = /* @__PURE__ */ ((e) => (e.approve = "approve", e.burn = "burn", e.mint = "mint", e.transfer = "transfer", e.transfer_from = "transfer_from", e.update_token_meta = "update_token_meta", e.set_approval_for_all = "set_approval_for_all", e))(Ye || {});
const bS = {
  1: "mint",
  2: "burn",
  3: "approve",
  4: "transfer",
  5: "update_token_meta"
  /* update_token_meta */
};
var wt = /* @__PURE__ */ ((e) => (e.delist_token = "delist_token", e.list_token = "list_token", e.accept_offer = "accept_offer", e.cancel_offer = "cancel_offer", e.make_offer = "make_offer", e.buy_token = "buy_token", e))(wt || {});
function EI(e) {
  return e;
}
const xS = (e) => e ? Object.entries(e).map((t) => ({
  key: t[0],
  value: t[1]
})) : [], _S = (e) => {
  const t = Array.isArray(e?.metadata) ? e?.metadata : xS(e?.metadata);
  return {
    ...e,
    metadata: t
  };
}, MI = (e) => {
  const t = e.data.map(_S);
  return {
    ...e,
    data: t
  };
}, ka = {
  [wt.delist_token]: "Delist",
  [wt.list_token]: "List",
  [wt.accept_offer]: "Accept offer",
  [wt.cancel_offer]: "Cancel offer",
  [wt.make_offer]: "Make offer",
  [wt.buy_token]: "Buy token"
}, vc = (e) => {
  if (!Array.isArray(e)) return e;
  try {
    const {
      result: t
    } = Tc.fromBytesByType(Uint8Array.from(e), o4);
    return t.toString();
  } catch (t) {
    return console.error("Failed to parse UInt256 bytes. Parsing failed and this likely indicates an invalid token key value", t), null;
  }
}, LS = (e) => {
  const t = e.tokens?.parsed, n = e.token_id?.parsed;
  if (!t && !n)
    return null;
  const r = (s) => typeof s == "string" ? s : Array.isArray(s?.key) ? vc(s.key) : s?.key, o = Array.isArray(t) ? t.map(r) : [], i = vc(n), a = [...o, i].filter(h0);
  return [...new Set(a)];
}, zr = ({
  contractPackage: e,
  path: t
}) => {
  const {
    latest_version_contract_type_id: n,
    icon_url: r,
    contract_package_hash: o,
    name: i
  } = e;
  return /* @__PURE__ */ R(j, { itemsSpacing: 4, align: "center", children: [
    /* @__PURE__ */ d(f0, { contractTypeId: n, src: r, loading: !e, size: "small" }),
    /* @__PURE__ */ d(V, { size: 3, variation: "darkGray", noWrap: !0, scale: "sm", children: o && /* @__PURE__ */ d(ct, { href: t, "aria-description": "Link to contract package details", color: "primaryBlue", children: i }) })
  ] });
}, SS = ({
  deploy: e,
  collectionHash: t,
  nftTokenIds: n
}) => {
  const {
    amount: r,
    entryPoint: o,
    args: i,
    timeTransactionCurrencyRate: a,
    contractPackage: s
  } = e, l = Je(i.offerer, "Account"), {
    getAccountInfo: c,
    getPublicKeyAccountHash: u,
    getContractPackageInfoByHash: f,
    csprLiveDomainPath: h
  } = ut(), p = l && c(l?.hash), v = l && u(l?.hash), g = E2(p?.account_info || p?.centralized_account_info), m = g && g.logo, _ = g?.name, w = p?.cspr_name;
  return /* @__PURE__ */ R(j, { align: "center", itemsSpacing: 8, children: [
    /* @__PURE__ */ d(V, { monotype: !0, size: 3, wordBreak: !0, noWrap: !0, variation: "black", children: ka[o?.name || ""] }),
    r && /* @__PURE__ */ R(ye, { children: [
      /* @__PURE__ */ d(V, { size: 3, variation: "darkGray", children: "of" }),
      /* @__PURE__ */ d(d0, { amount: r, rate: a })
    ] }),
    t && /* @__PURE__ */ R(ye, { children: [
      /* @__PURE__ */ d(V, { size: 3, variation: "darkGray", children: "for" }),
      /* @__PURE__ */ d(I2, { path: `${h}/contract-package/${t}`, contractPackage: f(t) })
    ] }),
    /* @__PURE__ */ d(p0, { nftTokenIds: n, collectionHash: t, csprLiveDomainPath: h }),
    l && /* @__PURE__ */ R(j, { itemsSpacing: 6, align: "center", children: [
      /* @__PURE__ */ d(V, { size: 3, variation: "darkGray", children: "from" }),
      /* @__PURE__ */ d(Jn, { logo: m, name: _, hash: v || l.hash, csprName: w ?? void 0, loading: !l, navigateToPath: `${h}/account/${v || l.hash}`, avatarSize: "small", hashFontSize: "sm", minifiedCopyNotification: !0 })
    ] }),
    /* @__PURE__ */ d(V, { size: 3, variation: "darkGray", children: "on" }),
    /* @__PURE__ */ d(zr, { contractPackage: s, path: `${h}/contract-package/${s.contract_package_hash}` })
  ] });
}, ES = ({
  deploy: e,
  collectionHash: t,
  nftTokenIds: n
}) => {
  const {
    entryPoint: r,
    contractPackage: o
  } = e, {
    csprLiveDomainPath: i,
    getContractPackageInfoByHash: a
  } = ut(), s = r?.name === wt.delist_token ? "from" : "on";
  return /* @__PURE__ */ R(j, { align: "center", itemsSpacing: 8, children: [
    /* @__PURE__ */ d(V, { monotype: !0, size: 3, wordBreak: !0, noWrap: !0, variation: "black", children: ka[r?.name || ""] }),
    t && /* @__PURE__ */ d(I2, { path: `${i}/contract-package/${t}`, contractPackage: a(t) }),
    /* @__PURE__ */ d(p0, { nftTokenIds: n, collectionHash: t, csprLiveDomainPath: i }),
    /* @__PURE__ */ d(V, { size: 3, variation: "darkGray", children: s }),
    /* @__PURE__ */ d(zr, { contractPackage: o, path: `${i}/contract-package/${o.contract_package_hash}` })
  ] });
}, MS = ({
  deploy: e,
  collectionHash: t,
  nftTokenIds: n
}) => {
  const {
    entryPoint: r,
    contractPackage: o,
    args: i,
    timeTransactionCurrencyRate: a
  } = e, {
    csprLiveDomainPath: s,
    getContractPackageInfoByHash: l
  } = ut(), c = Zr(i?.amount);
  return /* @__PURE__ */ R(j, { align: "center", itemsSpacing: 8, children: [
    /* @__PURE__ */ d(V, { monotype: !0, size: 3, wordBreak: !0, noWrap: !0, variation: "black", children: ka[r?.name || ""] }),
    t && /* @__PURE__ */ d(I2, { contractPackage: l(t), path: `${s}/contract-package/${t}` }),
    /* @__PURE__ */ d(p0, { nftTokenIds: n, collectionHash: t, csprLiveDomainPath: s }),
    /* @__PURE__ */ d(V, { size: 3, variation: "darkGray", children: "for" }),
    c && /* @__PURE__ */ d(d0, { amount: c, rate: a }),
    /* @__PURE__ */ d(V, { size: 3, variation: "darkGray", children: "on" }),
    /* @__PURE__ */ d(zr, { contractPackage: o, path: `${s}/contract-package/${o.contract_package_hash}` })
  ] });
}, IS = ({
  deploy: e
}) => {
  const {
    entryPoint: t,
    contractPackage: n
  } = e, {
    csprLiveDomainPath: r
  } = ut();
  return /* @__PURE__ */ R(j, { align: "center", itemsSpacing: 8, children: [
    /* @__PURE__ */ d(V, { monotype: !0, size: 3, wordBreak: !0, noWrap: !0, variation: "black", children: t?.name }),
    /* @__PURE__ */ d(V, { size: 3, variation: "darkGray", children: "with" }),
    /* @__PURE__ */ d(zr, { contractPackage: n, path: `${r}/contract-package/${n.contract_package_hash}` })
  ] });
}, PS = ({
  deploy: e
}) => {
  const {
    entryPoint: t,
    args: n
  } = e, r = t?.name || "", o = typeof n.collection == "string" ? n.collection : Je(n.collection, "Hash")?.hash, i = r === wt.accept_offer || r === wt.make_offer || r === wt.cancel_offer, a = r === wt.delist_token || r === wt.list_token, s = r === wt.buy_token, l = LS(e.args);
  return i && o ? /* @__PURE__ */ d(SS, { deploy: e, collectionHash: o, nftTokenIds: l }) : a && o ? /* @__PURE__ */ d(ES, { deploy: e, collectionHash: o, nftTokenIds: l }) : s && o ? /* @__PURE__ */ d(MS, { deploy: e, collectionHash: o, nftTokenIds: l }) : /* @__PURE__ */ d(IS, { deploy: e });
}, Ta = ({
  deploy: e
}) => {
  const {
    csprLiveDomainPath: t
  } = ut(), n = cn([Ae.TINY, Ae.TINY, Ae.FULL, Ae.FULL], []);
  return /* @__PURE__ */ R(j, { align: "center", itemsSpacing: 8, children: [
    /* @__PURE__ */ d(V, { monotype: !0, size: 3, wordBreak: !0, variation: "black", children: e.entryPoint?.name }),
    /* @__PURE__ */ d(V, { variation: "darkGray", size: 3, children: "with" }),
    /* @__PURE__ */ d(M2, { hash: e.contractPackage.contract_package_hash, contractPackage: e.contractPackage, avatarSize: "small", hashFontSize: "sm", hashLength: n, path: `${t}/contract-package/${e.contractPackage.contract_package_hash}` })
  ] });
}, kS = (e) => {
  if (!e)
    return {
      price: null,
      volume_24h: null,
      iconPath: null,
      website: null
    };
  const t = e?.coingecko_data, n = e?.friendlymarket_data;
  return t ? {
    ...t,
    iconPath: "assets/icons/logos/coingecko_logo.png",
    website: e?.coingecko_id ? `https://www.coingecko.com/en/coins/${e.coingecko_id}` : null
  } : n ? {
    ...n,
    iconPath: "assets/icons/logos/fm_logo.png",
    website: e?.latest_version_contract_hash ? `https://www.friendly.market/swap/CSPR/${e.latest_version_contract_hash}` : null
  } : {
    price: null,
    volume_24h: null,
    iconPath: null,
    website: null
  };
}, TS = (e) => {
  const t = kS(e?.contractPackageInfo);
  if (e?.isShiboo)
    return {
      symbol: "SHIBOO",
      decimals: 18,
      ...t
    };
  if (!e?.contractPackageInfo)
    return {
      symbol: null,
      decimals: null,
      ...t
    };
  const {
    metadata: n
  } = e.contractPackageInfo;
  return {
    symbol: n?.symbol ?? null,
    decimals: n?.decimals != null ? n?.decimals : null,
    ...t
  };
};
function HS({
  amount: e,
  symbol: t,
  contractPackage: n,
  precisionCase: r
}) {
  if (!e)
    return /* @__PURE__ */ d(ye, { children: "-" });
  const o = TS(n ? {
    contractPackageInfo: n
  } : null);
  return /* @__PURE__ */ d(j, { itemsSpacing: 4, children: /* @__PURE__ */ d(j, { children: /* @__PURE__ */ d(_d, { amount: e, symbol: o.symbol || t, decimals: o.decimals ?? void 0, precision: r ? Pa(r) : hl, shouldShortenAmount: !0 }) }) });
}
const wr = ({
  type: e,
  accountInfo: t,
  contractPackage: n,
  publicKey: r,
  hash: o,
  csprName: i,
  loading: a,
  hashLength: s,
  hashFontSize: l = "xs",
  minifiedCopyNotification: c = !0,
  avatarSize: u = "default",
  withName: f = !1,
  csprLiveDomainPath: h
}) => {
  const p = E2(t);
  return e && e === At.hash ? /* @__PURE__ */ d(M2, { hash: o || "", hashLength: s, hashFontSize: l, avatarSize: u, loading: a, hideContractType: !0, withName: f, path: `${h}/contract-package/${o}`, contractPackage: n ?? void 0 }) : /* @__PURE__ */ d(Jn, { logo: p && p?.logo, name: p?.name, hash: r || o, csprName: i || void 0, loading: a, hashLength: s, navigateToPath: `${h}/account/${r || o}`, avatarSize: u, hashFontSize: l, minifiedCopyNotification: c });
}, Dd = ({
  amount: e,
  contractPackage: t,
  from_public_key: n,
  from_hash: r,
  from_type: o,
  to_hash: i,
  to_type: a,
  to_public_key: s,
  actionName: l,
  prefix: c,
  senderPrefix: u,
  to_account_info: f,
  from_account_info: h,
  to_centralized_account_info: p,
  from_centralized_account_info: v
}) => {
  const {
    getAccountInfo: g,
    getContractPackageInfoByHash: m,
    csprLiveDomainPath: _
  } = ut(), w = g(n || r || ""), y = g(s || i || "");
  return /* @__PURE__ */ R(j, { align: "center", itemsSpacing: 8, children: [
    /* @__PURE__ */ d(V, { monotype: !0, size: 3, wordBreak: !0, noWrap: !0, variation: "black", children: l }),
    c && /* @__PURE__ */ d(V, { size: 3, noWrap: !0, variation: "darkGray", children: c }),
    e && /* @__PURE__ */ d(V, { size: 3, monotype: !0, variation: "black", children: /* @__PURE__ */ d(HS, { amount: e, precisionCase: Kn.deployCost, contractPackage: t }) }),
    /* @__PURE__ */ R(j, { align: "center", itemsSpacing: 2, children: [
      /* @__PURE__ */ d(V, { size: 3, noWrap: !0, variation: "darkGray", children: "(" }),
      /* @__PURE__ */ d(M2, { hash: t?.contract_package_hash, avatarSize: "small", hashFontSize: "sm", contractPackage: t, path: `${_}/contract-package/${t?.contract_package_hash}`, hideContractType: !0 }),
      /* @__PURE__ */ d(V, { size: 3, noWrap: !0, variation: "darkGray", children: ") token(s)" })
    ] }),
    r && /* @__PURE__ */ R(ye, { children: [
      /* @__PURE__ */ d(V, { size: 3, noWrap: !0, variation: "darkGray", children: u }),
      /* @__PURE__ */ d(wr, { type: o, accountInfo: w?.account_info || w?.centralized_account_info || v || h || void 0, contractPackage: m(r) ?? void 0, csprName: w?.cspr_name, publicKey: n, hashFontSize: "sm", avatarSize: "small", hash: r, loading: !1, csprLiveDomainPath: _ })
    ] }),
    i && /* @__PURE__ */ R(ye, { children: [
      /* @__PURE__ */ d(V, { size: 3, noWrap: !0, variation: "darkGray", children: "to" }),
      /* @__PURE__ */ d(wr, { type: a, accountInfo: y?.account_info || y?.centralized_account_info || p || f || void 0, contractPackage: m(i) ?? void 0, csprName: y?.cspr_name, publicKey: s, hashFontSize: "sm", avatarSize: "small", hash: i, loading: !1, csprLiveDomainPath: _ })
    ] })
  ] });
};
var en = /* @__PURE__ */ ((e) => (e[e.Mint = 1] = "Mint", e[e.Transfer = 2] = "Transfer", e[e.Approve = 3] = "Approve", e[e.Burn = 4] = "Burn", e))(en || {});
const DS = {
  1: "Mint",
  2: "Transfer",
  3: "Approve",
  4: "Burn"
};
var st = /* @__PURE__ */ ((e) => (e.approve = "approve", e.mint = "mint", e.burn = "burn", e.transfer = "transfer", e.transfer_with_authorization = "transfer_with_authorization", e))(st || {});
function II(e) {
  return e;
}
var Ur = /* @__PURE__ */ ((e) => (e.HASH = "hash-", e.CONTRACT = "contract-", e.UREF = "uref-", e.DEPLOY = "deploy-", e.ERA_INFO_PREFIX = "era-", e.BALANCE_PREFIX = "balance-", e.BID_PREFIX = "bid-", e.WITHDRAW_PREFIX = "withdraw-", e.DICTIONARY_PREFIX = "dictionary-", e.ACCOUNT_HASH = "account-hash-", e.CONTRACT_PACKAGE = "contract-package-", e))(Ur || {});
const yc = new RegExp(/^(?:(entity-)?contract(?:-package)?|account-hash|dictionary|withdraw|balance|deploy|uref|hash|era|bid)-[0-9a-f]{64}(?:-\d{3})?$/gi), PI = new RegExp(`(${Object.values(Ur).join("|")})(?=[0-9a-fA-F])`, "i"), AS = (e) => typeof e == "string" && Object.values(Ur).some((t) => (e || "").includes(t)), kI = (e) => AS(e) && e.match(yc) ? e.match(yc)[0] : "", NS = (e) => {
  const t = Je(e.recipient, "Hash"), n = Je(e.recipient, "Account"), r = Je(e.owner, "Account"), o = Je(e.spender, "Hash"), i = Je(e.to, "Account");
  return {
    recipientHash: t,
    recipientAccountHash: n,
    ownerHash: r,
    spenderHash: o,
    toAccountHash: i
  };
}, RS = (e, t) => {
  const {
    entryPoint: n,
    args: r,
    contractPackage: o
  } = e, i = n?.name || "", a = Zr(r.amount), s = {
    [st.transfer]: "Transfer",
    [st.approve]: "Approve transfer rights",
    [st.burn]: "Burn",
    [st.mint]: "Mint",
    [st.transfer_with_authorization]: "Authorized transfer"
  }, l = {
    [st.transfer]: "of",
    [st.transfer_with_authorization]: "of",
    [st.burn]: "of",
    [st.mint]: "of",
    [st.approve]: "for"
  }, c = {
    [st.transfer]: "from",
    [st.transfer_with_authorization]: "from",
    [st.burn]: "owned by",
    [st.mint]: "to",
    [st.approve]: "to"
  }, {
    recipientHash: u,
    recipientAccountHash: f,
    ownerHash: h,
    spenderHash: p,
    toAccountHash: v
  } = NS(r), g = u || f || h || p || v;
  if (s[i] === void 0 || !a || !g)
    return null;
  const m = o.metadata?.symbol, _ = c[i], w = l[i], y = (C) => C?.prefix === Ur.ACCOUNT_HASH, b = {
    amount: a,
    ...m && {
      symbol: m
    },
    ...w && {
      contractPrefix: w
    },
    ...h?.hash && {
      prefix1: _,
      account1: {
        hash: h?.hash,
        publicKey: h?.hash && t(h.hash),
        hashType: At.account
      }
    },
    ...v?.hash && {
      prefix2: "to",
      account2: {
        hash: v?.hash,
        publicKey: v?.hash && t(v.hash),
        hashType: At.account
      }
    },
    ...p?.hash && {
      prefix1: _,
      account1: {
        hash: p?.hash,
        publicKey: y(p) ? p?.hash && t(p.hash) : null,
        hashType: y(p) ? At.account : At.hash
      }
    },
    // here could be a case when recipientAccountHash and recipientHash are both present
    // so, we need to avoid overwriting recipientAccountHash with recipientHash
    ...f?.hash ? {
      prefix2: "to",
      account2: {
        hash: f?.hash,
        publicKey: f?.hash && t(f.hash),
        hashType: At.account
      }
    } : {
      prefix2: "to",
      account2: {
        hash: u?.hash,
        hashType: At.hash
      }
    }
  };
  return {
    entryPointName: i,
    actionName: s[i] || i,
    ...b
  };
}, OS = (e) => {
  const t = Je(e.token_owner, "Account"), n = Je(e.owner, "Account"), r = Je(e.from, "Account"), o = Je(e.source_key, "Account"), i = Je(e.target_key, "Account"), a = Je(e.recipient, "Account"), s = Je(e.spender, "Account"), l = Je(e.spender, "Hash"), c = Je(e.operator, "Hash"), u = Je(e.to, "Account");
  return {
    tokenOwner: t,
    owner: n,
    sourceKey: o,
    targetKey: i,
    recipientHash: a,
    contractSpenderHash: l,
    operatorHash: c,
    accountSpenderHash: s,
    from: r,
    to: u
  };
}, BS = (e, t) => {
  const {
    entryPoint: n,
    args: r
  } = e, o = n?.name || "", i = {
    [Ye.transfer]: "Transfer",
    [Ye.transfer_from]: "Transfer",
    [Ye.approve]: "Approve transfer rights",
    [Ye.burn]: "Burn",
    [Ye.mint]: "Mint",
    [Ye.update_token_meta]: "Update metadata",
    [Ye.set_approval_for_all]: "Approve transfer rights"
  }, a = {
    [Ye.approve]: "for",
    [Ye.update_token_meta]: "for",
    [Ye.mint]: "of",
    [Ye.set_approval_for_all]: "of"
  }, s = {
    [Ye.transfer]: "from",
    [Ye.transfer_from]: "from",
    [Ye.burn]: "owned by",
    [Ye.approve]: "to",
    [Ye.mint]: "to"
  };
  if (i[o] === void 0)
    return null;
  const l = iS(r), {
    recipientHash: c,
    tokenOwner: u,
    contractSpenderHash: f,
    operatorHash: h,
    sourceKey: p,
    owner: v,
    targetKey: g,
    accountSpenderHash: m,
    from: _,
    to: w
  } = OS(r), y = u?.hash || p?.hash || v?.hash || m?.hash || _?.hash, b = c?.hash || g?.hash || w?.hash, C = a[o], P = s[o], O = {
    nftTokenIds: l,
    contractPrefix: C,
    ...y && {
      prefix1: P,
      account1: {
        hash: y,
        publicKey: y && t(y),
        hashType: At.account
      }
    },
    ...f?.hash && {
      prefix1: P,
      account1: {
        hash: f?.hash,
        hashType: At.hash
      }
    },
    ...b && {
      account2: {
        hash: b,
        publicKey: b && t(b),
        hashType: At.account
      }
    },
    ...h?.hash && {
      account2: {
        hash: h?.hash,
        hashType: At.hash
      }
    }
  };
  return {
    entryPointName: o,
    actionName: i[o] || o,
    ...O
  };
}, FS = ({
  deploy: e
}) => {
  const {
    getPublicKeyAccountHash: t
  } = ut(), n = RS(e, t);
  if (!n)
    return /* @__PURE__ */ d(Ta, { deploy: e });
  const {
    amount: r,
    actionName: o,
    contractPrefix: i,
    account1: a,
    prefix1: s,
    account2: l
  } = n;
  return /* @__PURE__ */ d(Dd, { amount: r, contractPackage: e.contractPackage, actionName: o, prefix: i, senderPrefix: s, to_hash: l?.hash, to_public_key: l?.publicKey, to_type: l?.hashType, from_type: a?.hashType, from_hash: a?.hash, from_public_key: a?.publicKey });
}, Ad = ({
  actionName: e,
  nftTokenIds: t,
  contractPackage: n
}) => {
  const {
    csprLiveDomainPath: r
  } = ut();
  return /* @__PURE__ */ R(j, { align: "center", itemsSpacing: 8, children: [
    /* @__PURE__ */ d(V, { monotype: !0, size: 3, wordBreak: !0, noWrap: !0, variation: "black", children: e }),
    /* @__PURE__ */ d(V, { size: 3, noWrap: !0, variation: "darkGray", children: "for" }),
    /* @__PURE__ */ d(I2, { contractPackage: n, path: `${r}/contract-package/${n.contract_package_hash}` }),
    /* @__PURE__ */ d(p0, { nftTokenIds: t, collectionHash: n.contract_package_hash, csprLiveDomainPath: r })
  ] });
}, Nd = ({
  actionName: e,
  contractPrefix: t,
  senderPrefix: n,
  nftTokenIds: r,
  contract_package: o,
  from_public_key: i,
  from_hash: a,
  from_type: s,
  to_hash: l,
  to_public_key: c,
  to_type: u
}) => {
  const {
    getAccountInfo: f,
    getContractPackageInfoByHash: h,
    csprLiveDomainPath: p
  } = ut(), v = f(i || a || ""), g = f(c || l || "");
  return /* @__PURE__ */ R(j, { align: "center", itemsSpacing: 8, children: [
    /* @__PURE__ */ d(V, { monotype: !0, size: 3, wordBreak: !0, noWrap: !0, variation: "black", children: e }),
    t && /* @__PURE__ */ d(V, { size: 3, noWrap: !0, variation: "darkGray", children: t }),
    /* @__PURE__ */ d(I2, { contractPackage: o, path: `${p}/contract-package/${o.contract_package_hash}` }),
    /* @__PURE__ */ d(p0, { nftTokenIds: r, collectionHash: o?.contract_package_hash, csprLiveDomainPath: p }),
    a && /* @__PURE__ */ R(ye, { children: [
      n && /* @__PURE__ */ d(V, { size: 3, noWrap: !0, variation: "darkGray", children: n }),
      /* @__PURE__ */ d(wr, { type: s, accountInfo: v?.account_info || v?.centralized_account_info || void 0, contractPackage: h(a) ?? void 0, csprName: v?.cspr_name, loading: !a, publicKey: i, hashFontSize: "sm", avatarSize: "small", hash: a, csprLiveDomainPath: p })
    ] }),
    l && /* @__PURE__ */ R(ye, { children: [
      /* @__PURE__ */ d(V, { size: 3, noWrap: !0, variation: "darkGray", children: "to" }),
      /* @__PURE__ */ d(wr, { type: u, accountInfo: g?.account_info || g?.centralized_account_info || void 0, contractPackage: h(l) ?? void 0, loading: !l, csprName: g?.cspr_name, publicKey: c, hashFontSize: "sm", avatarSize: "small", hash: l, csprLiveDomainPath: p })
    ] })
  ] });
}, VS = ({
  deploy: e
}) => {
  const {
    contractPackage: t,
    args: n
  } = e, {
    csprLiveDomainPath: r,
    getContractPackageInfoByHash: o
  } = ut(), i = n.operator && Je(n.operator, "Hash");
  return /* @__PURE__ */ R(j, { align: "center", itemsSpacing: 8, children: [
    /* @__PURE__ */ d(V, { monotype: !0, size: 3, wordBreak: !0, noWrap: !0, variation: "black", children: "Approve transfer rights" }),
    /* @__PURE__ */ d(V, { size: 3, noWrap: !0, variation: "darkGray", children: "of" }),
    /* @__PURE__ */ d(V, { monotype: !0, size: 3, wordBreak: !0, noWrap: !0, variation: "black", children: "all" }),
    /* @__PURE__ */ d(I2, { path: `${r}/contract-package/${t.contract_package_hash}`, contractPackage: t }),
    i && /* @__PURE__ */ R(ye, { children: [
      /* @__PURE__ */ d(V, { size: 3, noWrap: !0, variation: "darkGray", children: "to" }),
      /* @__PURE__ */ d(M2, { hash: i.hash, avatarSize: "small", hashFontSize: "sm", path: `${r}/contract-package/${i.hash}`, contractPackage: o(i.hash) ?? void 0 })
    ] })
  ] });
}, $S = ({
  deploy: e
}) => {
  const {
    getPublicKeyAccountHash: t
  } = ut(), n = BS(e, t);
  if (!n)
    return /* @__PURE__ */ d(Ta, { deploy: e });
  const {
    entryPointName: r,
    actionName: o,
    nftTokenIds: i,
    contractPrefix: a,
    account1: s,
    account2: l,
    prefix1: c
  } = n;
  return r === Ye.set_approval_for_all ? /* @__PURE__ */ d(VS, { deploy: e }) : r === Ye.update_token_meta ? /* @__PURE__ */ d(Ad, { actionName: o, contractPackage: e.contractPackage, nftTokenIds: i }) : /* @__PURE__ */ d(Nd, { actionName: o, senderPrefix: c, contractPrefix: a, nftTokenIds: i, contract_package: e.contractPackage, from_public_key: s?.publicKey, from_hash: s?.hash, from_type: s?.hashType, to_type: l?.hashType, to_public_key: l?.publicKey, to_hash: l?.hash });
}, WS = ({
  deploy: e,
  deployRawData: t,
  loading: n,
  actionIdentificationHashes: r
}) => {
  const {
    executionTypeId: o,
    entryPoint: i,
    contractPackage: a,
    contractHash: s,
    contractPackageHash: l
  } = e, u = Cr(o) && t?.data ? mS(i4.fromJSON(t?.data)) : null, f = {
    ...e,
    args: {
      ...e.args,
      ...u || null
    }
  }, h = RL[o], p = xd(s, i?.name, r?.native_transfer_contract_hash || ""), v = BL(o), g = f.args?.csprfun_contract_hash_key && f?.args?.token_to_trade_contract_hash_key;
  if (n)
    return /* @__PURE__ */ d(V, { size: 3, scale: "xs", lineHeight: "xs", children: /* @__PURE__ */ d(y2, {}) });
  if (p && f.transfers)
    return /* @__PURE__ */ d(Ed, { loading: n, timeTransactionCurrencyRate: f.timeTransactionCurrencyRate, transfer: f.transfers[0], actionPoolAccountHash: r.auction_pool_account_hash });
  if (v && !g)
    return /* @__PURE__ */ d(V, { scale: "xs", lineHeight: "xs", size: 3, monotype: !0, children: h });
  if (g)
    return /* @__PURE__ */ d(oS, { deploy: f });
  if (!a)
    return /* @__PURE__ */ d(V, { scale: "xs", lineHeight: "xs", size: 3, monotype: !0, children: "N/A" });
  const m = a.latest_version_contract_type_id || a.contract_type_id;
  return s === r.auction_manager_contract_hash ? /* @__PURE__ */ d(lS, { deploy: f }) : s === r.associated_keys_contract_hash ? /* @__PURE__ */ d(Hd, { deploy: f, deployRawData: t }) : l === r.cspr_market_v1_contract_package_hash || l === r.cspr_market_contract_package_hash ? /* @__PURE__ */ d(PS, { deploy: f }) : m === _e.CustomCep18 || m === _e.Cep18 ? /* @__PURE__ */ d(FS, { deploy: f }) : m === _e.CEP78Nft || m === _e.CEP47Nft || m === _e.CustomCEP78Nft || m === _e.CustomCEP47Nft || m === _e.CEP95Nft ? /* @__PURE__ */ d($S, { deploy: f }) : /* @__PURE__ */ d(Ta, { deploy: f });
}, Cc = (e) => {
  const {
    getAccountInfo: t,
    getContractPackageInfoByHash: n,
    getContractInfoByHash: r,
    deployRawData: o,
    loading: i,
    deploy: a,
    actionIdentificationHashes: s,
    csprLiveDomainPath: l
  } = e;
  return /* @__PURE__ */ d(Sd, { getAccountInfo: t, getContractPackageInfoByHash: n, getContractInfoByHash: r, csprLiveDomainPath: l, children: /* @__PURE__ */ d(WS, { deploy: a, deployRawData: o, loading: i, actionIdentificationHashes: s }) });
}, ZS = {
  [Rt.Approve]: "Granted transfer rights",
  [Rt.Burn]: "Burned",
  [Rt.Mint]: "Minted",
  [Rt.Transfer]: "Transferred",
  [Rt.Metadata]: "Updated metadata"
}, zS = {
  [Rt.Transfer]: "from",
  [Rt.Burn]: "owned by"
}, US = ({
  nftAction: e
}) => {
  const {
    token_id: t,
    nft_action_id: n,
    from_hash: r,
    contract_package: o
  } = e, i = ZS[n], a = n === Rt.Approve ? "for" : null, s = zS[n];
  if (!o) return null;
  if (n === Rt.Metadata)
    return /* @__PURE__ */ d(Ad, { nftTokenIds: [t], actionName: i, contractPackage: o });
  const l = n === Rt.Transfer || n === Rt.Burn ? r : null;
  return /* @__PURE__ */ d(Nd, { ...e, actionName: i, contractPrefix: a, senderPrefix: s, nftTokenIds: [t], from_hash: l });
}, GS = {
  [en.Approve]: "Granted transfer rights",
  [en.Transfer]: "Transferred",
  [en.Burn]: "Burned",
  [en.Mint]: "Minted"
}, jS = {
  [en.Transfer]: "from",
  [en.Approve]: "to",
  [en.Burn]: "owned by"
}, KS = ({
  ftAction: e
}) => {
  const t = GS[e.ft_action_type_id], n = e.ft_action_type_id === en.Approve ? "for" : null, r = jS[e.ft_action_type_id];
  return /* @__PURE__ */ d(Dd, { ...e, contractPackage: e.contract_package, actionName: t, prefix: n, senderPrefix: r, from_hash: e.ft_action_type_id === en.Approve ? null : e.from_hash });
}, qS = T(j).withConfig({
  displayName: "expand-collapsed-button__CollapsedRow",
  componentId: "sc-q2dzqr-0"
})(({
  theme: e,
  hasTopMargin: t
}) => ({
  marginTop: t ? "8px" : "unset",
  "&:hover": {
    span: {
      color: e.styleguideColors.contentRed
    },
    [`${we}`]: {
      path: {
        fill: e.styleguideColors.contentRed
      }
    }
  }
})), Rd = ({
  expandedLabel: e,
  collapsedLabel: t,
  showArrow: n = !0,
  hasTopMargin: r = !0,
  onExpand: o
}) => {
  const [i, a] = ve(!0);
  return /* @__PURE__ */ d(qS, { align: "center", onClick: () => {
    a(!i), o && o(!i);
  }, hasTopMargin: r, children: /* @__PURE__ */ R(V, { scale: "xs", lineHeight: "xs", size: 3, variation: "blue", children: [
    i ? t : e,
    n && /* @__PURE__ */ d(we, { src: X2, alt: "Arrow icon", marginLeft: !0, rotate: !i })
  ] }) });
};
Rd.displayName = "ExpandCollapsedButton";
var qo = /* @__PURE__ */ ((e) => (e[e.Small = 14] = "Small", e[e.Medium = 16] = "Medium", e))(qo || {}), Od = /* @__PURE__ */ ((e) => (e.Success = "success", e.Processed = "processed", e.Error = "error", e.Executed = "executed", e.Pending = "pending", e.Expired = "expired", e))(Od || {});
const wc = {
  success: xr,
  pending: Bc,
  error: br,
  expired: U4
}, YS = {
  success: "contentGreen",
  pending: "contentLightBlue",
  error: "contentRed",
  expired: "contentTertiary"
}, bc = T.span.withConfig({
  displayName: "deploy-status__SvgIconWrapper",
  componentId: "sc-xiowcz-0"
})(({
  theme: e,
  status: t
}) => ({
  color: e.styleguideColors[YS[t]],
  marginRight: 8,
  display: "flex",
  alignItems: "center"
})), Bd = (e) => e && e?.status && e?.status !== "processed" && e?.status !== "executed" ? e?.status : e?.errorMessage ? "error" : "success", xc = ({
  deployResult: e,
  iconWithText: t,
  size: n = 16
  /* Medium */
}) => {
  const r = {
    success: "Success",
    processed: "Processed",
    error: "Error",
    executed: "Executed",
    pending: "Pending",
    expired: "Expired"
  }, o = Bd(e), i = e?.errorMessage || r[o];
  return t ? /* @__PURE__ */ R(j, { align: "center", children: [
    /* @__PURE__ */ d(bc, { status: o, children: /* @__PURE__ */ d(we, { src: wc[o], size: n, role: "img", alt: `Transaction status: ${o} icon` }) }),
    /* @__PURE__ */ d(V, { size: 3, children: i })
  ] }) : /* @__PURE__ */ d(Xe, { scale: "xs", lineHeight: "xs", tooltipContent: i.toString(), children: /* @__PURE__ */ d(bc, { status: o, children: /* @__PURE__ */ d(we, { src: wc[o], size: n, role: "img", alt: `Transaction status: ${o} icon` }) }) });
}, XS = T(j).withConfig({
  displayName: "deploy-result-row__DefaultResultItem",
  componentId: "sc-1kjjx0n-0"
})(({
  theme: e
}) => ({
  padding: "14px 0",
  ":not(:first-child):after": {
    content: "''",
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    borderBottom: e.border.tableRowSeparator
  },
  position: "relative"
})), QS = T(j).withConfig({
  displayName: "deploy-result-row__GrayResultItem",
  componentId: "sc-1kjjx0n-1"
})(({
  theme: e
}) => ({
  borderRadius: "4px",
  background: `${e.styleguideColors.backgroundSecondary}73`,
  padding: "10px 16px",
  position: "relative",
  span: {
    fontSize: "13px"
  },
  "> *": {
    flexWrap: "wrap"
  },
  ":not(:first-child)": {
    marginTop: "8px"
  }
})), Fd = ({
  variation: e,
  ...t
}) => e === "default" ? /* @__PURE__ */ d(XS, { ...t }) : /* @__PURE__ */ d(QS, { ...t }), JS = 3;
var Yo = /* @__PURE__ */ ((e) => (e.default = "default", e.gray = "gray", e))(Yo || {});
const eE = (e) => {
  const t = (e.nftActions || []).map((i) => ({
    ...i,
    type: 1
    /* NFT */
  })), n = (e.ftActions || []).map((i) => ({
    ...i,
    type: 2
    /* FT */
  })), r = (e.transfers || []).sort((i, a) => (i.transfer_index ?? 0) - (a.transfer_index ?? 0)).map((i) => ({
    ...i,
    type: 5
    /* NT */
  })), o = [...t, ...n].sort((i, a) => (i.transform_idx ?? 0) - (a.transform_idx ?? 0));
  return [...r, ...o];
}, tE = ({
  deploy: e,
  deployRawData: t,
  actionIdentificationHashes: n,
  actionComponents: r
}) => {
  const o = eE(e), i = (l) => {
    switch (l.type) {
      case 1:
        return /* @__PURE__ */ d(US, { nftAction: l }, l.transform_idx);
      case 2:
        return /* @__PURE__ */ d(KS, { ftAction: l }, l.transform_idx);
      case 5:
        return /* @__PURE__ */ d(Ed, { loading: !1, timeTransactionCurrencyRate: e.timeTransactionCurrencyRate, transfer: l, actionPoolAccountHash: n.auction_pool_account_hash, renderAsResultAction: !0 }, l.transfer_index);
      default:
        return null;
    }
  }, a = e.contractHash === n.associated_keys_contract_hash ? /* @__PURE__ */ d(Hd, { deploy: e, deployRawData: t, renderAsResultAction: !0 }) : null, s = o.map((l) => i(l));
  return [a, ...s, ...r || []].filter(h0);
}, nE = ({
  deploy: e,
  actionIdentificationHashes: t,
  actionsArray: n,
  shouldCollapse: r
}) => {
  if (!r || n.length > 1) return !1;
  const o = e.contractPackage?.latest_version_contract_type_id || e.contractPackage?.contract_type_id;
  if (o === _e.CustomCep18 || o === _e.Cep18) {
    const c = e?.entryPoint?.name.toLowerCase() || "", u = e.ftActions && e.ftActions[0] ? DS[e.ftActions[0].ft_action_type_id].toLowerCase() : null;
    return c === u;
  }
  if (o === _e.CEP78Nft || o === _e.CEP47Nft || o === _e.CustomCEP78Nft || o === _e.CustomCEP47Nft || o === _e.CEP95Nft) {
    const c = e?.entryPoint?.name || "", u = e.nftActions && e.nftActions[0] ? bS[e.nftActions[0].nft_action_id] : null;
    return c === u;
  }
  const s = xd(e.contractHash, e.entryPoint?.name, t?.native_transfer_contract_hash || ""), l = e.contractHash === t.associated_keys_contract_hash;
  return s || l;
}, rE = (e) => {
  const {
    deploy: t,
    actionIdentificationHashes: n,
    deployRawData: r,
    variation: o = "default",
    shouldCollapse: i = !1,
    actionComponents: a
  } = e, s = tE({
    deploy: t,
    deployRawData: r,
    actionComponents: a,
    actionIdentificationHashes: n
  }), [l, c] = ve(i), u = () => {
    c(!l);
  }, f = nE({
    deploy: t,
    actionIdentificationHashes: n,
    actionsArray: s,
    shouldCollapse: i
  });
  ie(() => {
    f && c(!0);
  }, [f]);
  const h = f ? 0 : JS, p = s?.length <= 1 ? `View ${s?.length} result` : `View all ${s?.length} results`, v = s?.length <= 1 ? "Collapse result" : "Collapse results", g = (i || f) && s?.length > h;
  return /* @__PURE__ */ R(Fe, { children: [
    s?.length ? s.filter((m, _) => l ? _ < h : !0).map((m, _) => /* @__PURE__ */ d(Fd, { variation: o, children: m }, `actions-${_}`)) : null,
    g ? /* @__PURE__ */ d(Rd, { collapsedLabel: p, expandedLabel: v, onExpand: u, hasTopMargin: !1 }) : null
  ] });
}, _c = (e) => {
  const {
    getAccountInfo: t,
    getContractPackageInfoByHash: n,
    getContractInfoByHash: r,
    csprLiveDomainPath: o,
    ...i
  } = e;
  return Bd(e.deploy) === Od.Error ? null : e.loading ? /* @__PURE__ */ d(Fd, { variation: e.variation, children: /* @__PURE__ */ d(V, { size: 3, children: /* @__PURE__ */ d(y2, {}) }) }) : e.deploy.transfers || e.deploy.nftActions || e.deploy.ftActions || e.deploy.contractHash === e.actionIdentificationHashes.associated_keys_contract_hash ? /* @__PURE__ */ d(Sd, { getAccountInfo: t, getContractPackageInfoByHash: n, getContractInfoByHash: r, csprLiveDomainPath: o, children: /* @__PURE__ */ d(rE, { ...i }) }) : null;
}, Lc = ({
  lineHeight: e
}) => {
  const t = Y2();
  return /* @__PURE__ */ d(Xe, { tooltipContent: "This WASM transaction ran the code from the identified smart contract.", children: /* @__PURE__ */ d(j, { gap: 3, align: "center", children: /* @__PURE__ */ d(V2, { lineHeight: e, label: "WASM", variation: t.styleguideColors.contentLightBlue }) }) });
}, oE = T(id).withConfig({
  displayName: "activity-feed-item__StyledPageTile",
  componentId: "sc-y1jlk1-0"
})(() => ({
  marginBottom: 8,
  height: "auto"
})), Vd = T(Fe).withConfig({
  displayName: "activity-feed-item__DesktopFeedItemContainer",
  componentId: "sc-y1jlk1-1"
})(({
  theme: e
}) => e.withMedia({
  boxSizing: "border-box",
  padding: "20px",
  width: "100%",
  "> * + *": {
    width: "100%"
  }
})), iE = T(Vd).withConfig({
  displayName: "activity-feed-item__MobileFeedItemContainer",
  componentId: "sc-y1jlk1-2"
})(({
  theme: e
}) => e.withMedia({
  padding: "16px",
  "> * + *": {
    marginTop: [16, 0],
    paddingTop: 16
  },
  "> div:not(:first-child)": {
    position: "relative",
    flexWrap: "wrap"
  },
  ">div:not(:first-child):after": {
    content: "''",
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    borderBottom: e.border.tableRowSeparator
  }
})), aE = T(j).withConfig({
  displayName: "activity-feed-item__CommonDataContainer",
  componentId: "sc-y1jlk1-3"
})(({
  theme: e
}) => ({
  width: "100%",
  justifyContent: "space-between",
  position: "relative",
  paddingBottom: 12,
  ":after": {
    content: "''",
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    borderBottom: e.border.tableRowSeparator
  }
})), Sc = T(j).withConfig({
  displayName: "activity-feed-item__WrappedContainer",
  componentId: "sc-y1jlk1-4"
})(({
  theme: e
}) => ({
  "> div": {
    flexWrap: "wrap"
  },
  flexWrap: "wrap"
})), sE = T(Fe).withConfig({
  displayName: "activity-feed-item__StyledFlexColumn",
  componentId: "sc-y1jlk1-5"
})(({
  theme: e
}) => e.withMedia({
  width: "100%"
})), Ec = () => {
  const e = Y2();
  return /* @__PURE__ */ d(Xe, { tooltipContent: "Account that submitted and paid for this transaction. Account that authorized this transaction can be checked on Transaction Details page.", children: /* @__PURE__ */ d(j, { gap: 3, align: "center", children: /* @__PURE__ */ d(V2, { lineHeight: "xxs", label: "FACILITATOR", variation: e.styleguideColors.contentLightBlue }) }) });
}, cE = ({
  deploy: e,
  path: t
}) => /* @__PURE__ */ R(j, { itemsSpacing: 8, align: "center", children: [
  /* @__PURE__ */ d(V, { scale: "xs", lineHeight: "xs", size: 3, noWrap: !0, variation: "darkGray", children: "Block:" }),
  /* @__PURE__ */ d(V, { scale: "xs", lineHeight: "xs", size: 3, monotype: !0, children: e.blockHash == null ? "N/A" : /* @__PURE__ */ d(ct, { href: t, "aria-description": "Link to block details", color: "primaryBlue", children: Ut(e.blockHeight ?? 0) }) }),
  /* @__PURE__ */ d(V, { scale: "xs", lineHeight: "xs", size: 3, noWrap: !0, children: "·" }),
  /* @__PURE__ */ d(V, { scale: "xs", lineHeight: "xs", size: 3, noWrap: !0, variation: "darkGray", children: ml(e.timestamp) })
] }), TI = ({
  deploy: e,
  loading: t,
  actionIdentificationHashes: n,
  getAccountInfo: r,
  getContractPackageInfoByHash: o,
  getContractInfoByHash: i,
  csprLiveDomainPath: a
}) => {
  const {
    callerHash: s,
    deployHash: l,
    paymentAmount: c,
    refundAmount: u,
    callerCsprName: f,
    entryPoint: h,
    contractPackage: p
  } = e, v = e.callerPublicKey || e.callerHash, g = r(v || s), m = E2(g?.account_info || g?.centralized_account_info), _ = m && m?.logo, w = m?.name, y = g?.cspr_name || e.callerCsprName, b = Qo(v) ? "Public Key" : "Account hash", C = yn(c || "0").minus(u || "0").toString(), O = FL(p) && h?.name === "transfer_with_authorization", N = /* @__PURE__ */ R(Vd, { itemsSpacing: 12, children: [
    /* @__PURE__ */ R(aE, { children: [
      /* @__PURE__ */ R(j, { align: "center", children: [
        /* @__PURE__ */ d(xc, { deployResult: e, size: qo.Small }),
        /* @__PURE__ */ d(Xe, { scale: "xs", lineHeight: "xs", tooltipContent: l, caption: "Transaction Hash", children: /* @__PURE__ */ d(V, { size: 3, scale: "sm", monotype: !0, children: /* @__PURE__ */ d(ct, { href: `${a}/transaction/${e.deployHash}`, "aria-description": "Link to deploy details", color: "primaryBlue", children: Ot(l, Ae.TINY) }) }) })
      ] }),
      /* @__PURE__ */ R(j, { justify: "flex-end", itemsSpacing: 8, align: "baseline", children: [
        /* @__PURE__ */ d(Xe, { tooltipContent: hm(e.timestamp), children: /* @__PURE__ */ d(V, { scale: "xs", lineHeight: "xs", size: 3, noWrap: !0, variation: "darkGray", children: ml(e.timestamp) }) }),
        /* @__PURE__ */ d(V, { scale: "xs", lineHeight: "xs", size: 3, noWrap: !0, children: "·" }),
        /* @__PURE__ */ d(V, { scale: "xs", lineHeight: "xs", size: 3, noWrap: !0, variation: "darkGray", children: "Block:" }),
        /* @__PURE__ */ d(V, { size: 3, monotype: !0, children: e.blockHash == null ? "N/A" : /* @__PURE__ */ d(ct, { href: `${a}/block/${e.blockHash}`, "aria-description": "Link to block details", color: "primaryBlue", children: Ut(e.blockHeight ?? 0) }) }),
        /* @__PURE__ */ d(V, { scale: "xs", lineHeight: "xs", size: 3, noWrap: !0, children: "·" }),
        /* @__PURE__ */ R(j, { itemsSpacing: 4, align: "baseline", children: [
          /* @__PURE__ */ d(V, { scale: "xs", lineHeight: "xs", size: 3, variation: "darkGray", children: "Charge:" }),
          /* @__PURE__ */ d(V, { scale: "xs", lineHeight: "xs", size: 3, monotype: !0, noWrap: !0, children: /* @__PURE__ */ d(jo, { motes: C, precisionCase: Kn.deployCost }) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ R(j, { itemsSpacing: 12, children: [
      _ ? /* @__PURE__ */ d(It, { src: _, loading: t, alt: "Account logo" }) : /* @__PURE__ */ d(It, { hash: v || s, loading: t }),
      /* @__PURE__ */ R(sE, { itemsSpacing: 12, children: [
        /* @__PURE__ */ d(j, { justify: "space-between", children: /* @__PURE__ */ R(j, { itemsSpacing: 8, children: [
          /* @__PURE__ */ d(o0, { extendedLine: {
            title: y ?? void 0,
            caption: "CSPR.name"
          }, tooltipCaption: b, hash: v || s, children: /* @__PURE__ */ d(Fe, { children: /* @__PURE__ */ d(V, { lineHeight: "xs", size: 3, scale: "sm", monotype: !y, children: /* @__PURE__ */ d(ct, { href: `${a}/account/${v}`, "aria-description": "Link to Account page", color: "primaryBlue", children: y || Ot(v, Ae.TINY) }) }) }) }),
          w ? /* @__PURE__ */ d(j, { children: /* @__PURE__ */ d(Er, { size: 5, children: /* @__PURE__ */ d(V, { size: 3, variation: "darkGray", noWrap: !0, children: w }) }) }) : null,
          O ? /* @__PURE__ */ d(Ec, {}) : null
        ] }) }),
        /* @__PURE__ */ d(j, { children: /* @__PURE__ */ R(j, { itemsSpacing: 8, children: [
          Cr(e.executionTypeId) && /* @__PURE__ */ d(Lc, { lineHeight: "xxs" }),
          /* @__PURE__ */ d(V, { size: 3, scale: "sm", lineHeight: "xs", children: /* @__PURE__ */ d(Sc, { children: /* @__PURE__ */ d(Cc, { deploy: e, loading: t, actionIdentificationHashes: n, getAccountInfo: r, getContractInfoByHash: i, getContractPackageInfoByHash: o, csprLiveDomainPath: a }) }) })
        ] }) }),
        /* @__PURE__ */ d(_c, { deploy: e, loading: t, actionIdentificationHashes: n, variation: Yo.gray, getAccountInfo: r, getContractPackageInfoByHash: o, csprLiveDomainPath: a, shouldCollapse: !0 })
      ] })
    ] })
  ] }), U = /* @__PURE__ */ R(iE, { children: [
    /* @__PURE__ */ R(j, { justify: "space-between", children: [
      /* @__PURE__ */ R(j, { align: "center", children: [
        /* @__PURE__ */ d(xc, { deployResult: e, size: qo.Small }),
        /* @__PURE__ */ d(Xe, { tooltipContent: l, scale: "xs", lineHeight: "xs", caption: "Transaction Hash", children: /* @__PURE__ */ d(V, { scale: "xs", lineHeight: "xs", size: 3, monotype: !0, children: /* @__PURE__ */ d(ct, { href: `${a}/transaction/${e.deployHash}`, "aria-description": "Link to deploy details", color: "primaryBlue", children: Ot(l, Ae.TINY) }) }) })
      ] }),
      /* @__PURE__ */ R(j, { itemsSpacing: 4, align: "baseline", children: [
        /* @__PURE__ */ d(V, { scale: "xs", lineHeight: "xs", size: 3, variation: "darkGray", children: "Charge:" }),
        /* @__PURE__ */ d(V, { scale: "xs", lineHeight: "xs", size: 3, monotype: !0, noWrap: !0, children: /* @__PURE__ */ d(jo, { motes: C, precisionCase: Kn.deployCost }) })
      ] })
    ] }),
    /* @__PURE__ */ R(Fe, { itemsSpacing: 12, children: [
      /* @__PURE__ */ R(j, { itemsSpacing: 4, align: "center", wrap: "wrap", children: [
        /* @__PURE__ */ d(Jn, { logo: _, name: w, hash: v || s, csprName: f || y || void 0, loading: t, navigateToPath: `${a}/account/${v || s}`, avatarSize: "small", hashFontSize: "sm", minifiedCopyNotification: !0 }),
        O ? /* @__PURE__ */ d(Ec, {}) : null
      ] }),
      /* @__PURE__ */ R(j, { itemsSpacing: 8, children: [
        Cr(e.executionTypeId) && /* @__PURE__ */ d(Lc, { lineHeight: "xxs" }),
        /* @__PURE__ */ d(V, { size: 3, scale: "sm", lineHeight: "xs", children: /* @__PURE__ */ d(Sc, { children: /* @__PURE__ */ d(Cc, { deploy: e, loading: t, actionIdentificationHashes: n, getAccountInfo: r, getContractInfoByHash: i, getContractPackageInfoByHash: o, csprLiveDomainPath: a }) }) })
      ] })
    ] }),
    /* @__PURE__ */ R(Fe, { itemsSpacing: 16, children: [
      /* @__PURE__ */ d(cE, { deploy: e, path: `${a}/block/${e.blockHash}` }),
      /* @__PURE__ */ d(_c, { deploy: e, loading: t, variation: Yo.gray, actionIdentificationHashes: n, getAccountInfo: r, getContractPackageInfoByHash: o, csprLiveDomainPath: a, shouldCollapse: !0 })
    ] })
  ] }), F = cn([U, N, N, N], [e, g]);
  return /* @__PURE__ */ d(oE, { children: F });
}, lE = T(id).withConfig({
  displayName: "event-notification-banner__StyledPageTile",
  componentId: "sc-ezkqbd-0"
})(({
  theme: e
}) => e.withMedia({
  margin: "24px 0 0",
  padding: 0,
  maxWidth: e.maxWidth
})), uE = T(j).withConfig({
  displayName: "event-notification-banner__EventNotificationContainer",
  componentId: "sc-ezkqbd-1"
})(({
  theme: e,
  withPageTile: t
}) => e.withMedia({
  width: "100%",
  maxWidth: e.maxWidth,
  backgroundColor: `${e.styleguideColors.contentYellow}1F`,
  borderRadius: "4px",
  padding: ["16px 24px", "10px 0"],
  color: t ? e.styleguideColors.contentPrimary : e.styleguideColors.contentYellow,
  alignItems: ["baseline", "center"]
})), dE = T(j).withConfig({
  displayName: "event-notification-banner__TextContainer",
  componentId: "sc-ezkqbd-2"
})(({
  theme: e
}) => e.withMedia({
  flexWrap: "wrap"
})), fE = T(we).withConfig({
  displayName: "event-notification-banner__StyledSvgIcon",
  componentId: "sc-ezkqbd-3"
})(({
  theme: e
}) => e.withMedia({
  path: {
    fill: e.styleguideColors.contentYellow
  }
})), hE = T(ct).withConfig({
  displayName: "event-notification-banner__StyledLink",
  componentId: "sc-ezkqbd-4"
})(({
  theme: e,
  $withPageTile: t
}) => ({
  color: t ? e.styleguideColors.contentBlue : "#8FA6FF"
})), HI = ({
  text: e,
  linkText: t,
  linkSource: n,
  withPageTile: r
}) => {
  if (!e)
    return null;
  const o = /* @__PURE__ */ R(uE, { justify: "center", itemsSpacing: 8, withPageTile: r, children: [
    /* @__PURE__ */ d(fE, { src: X4, alt: "Event notification icon" }),
    /* @__PURE__ */ d(dE, { children: /* @__PURE__ */ R(V, { size: 3, children: [
      e,
      t && n && /* @__PURE__ */ R(ye, { children: [
        " ",
        /* @__PURE__ */ d(hE, { href: n, target: "_blank", rel: "noopener noreferrer", color: "inherit", $withPageTile: r, children: t })
      ] })
    ] }) })
  ] });
  return r ? /* @__PURE__ */ d(lE, { children: o }) : o;
}, pE = 320, mE = 1176, Mc = {
  minWidth: pE,
  maxWidth: mE,
  withMedia: yx,
  zIndex: {
    dropdown: 10,
    modal: 15,
    tooltip: 20
  },
  typography: {
    fontFamily: {
      primary: '"Inter", sans-serif',
      mono: '"JetBrains Mono", serif'
    },
    fontWeight: {
      // thin: 100,
      // extraLight: 200,
      light: 300,
      regular: 400,
      medium: 500,
      semiBold: 600,
      bold: 700,
      extraBold: 800
      // black: 900,
    }
  },
  borderRadius: {
    base: 4
  },
  padding: {
    1: "1.25em",
    2: "2em"
  },
  animations: {
    fadeIn: Ic(["0%{opacity:0;}100%{opacity:1;}"])
  }
}, DI = {
  dark: {
    ...Mc,
    colorSpecialCase: {
      blueBanner: "#294ACC",
      blueBanner2: "#2A5DB2"
    },
    styleguideColors: {
      backgroundPrimary: "#161D3B",
      backgroundSecondary: "#0F1429",
      backgroundTertiary: "#131933",
      backgroundQuaternary: "#0F1429",
      borderPrimary: "#1A2347",
      borderSecondary: "#5C6073",
      backgroundOverlay: "#0E1126A0",
      borderRed: "#FF8680",
      fillPrimaryRed: "#B2332D",
      fillPrimaryRedHover: "#932F30",
      fillPrimaryRedClick: "#742A33",
      fillPrimaryBlue: "#294ACC",
      fillPrimaryBlueHover: "#112A8C",
      fillPrimaryBlueClick: "#14266D",
      fillSecondary: "#1B254A",
      fillSecondaryRedHover: "#FF868029",
      fillSecondaryRedClick: "#FF868014",
      fillSecondaryBlueHover: "#7490FF29",
      fillSecondaryBlueClick: "#7490FF14",
      fillTertiary: "#293667",
      fillGreen: "#2DCC85",
      fillVioletGradient: "linear-gradient(266.5deg, #A880FF 9.3%, #8B5BF1 94.39%)",
      fillBlueGradient: "linear-gradient(89.56deg, #0021A5 0%, #2C53EF 75.01%)",
      fillLoadingInTable: "linear-gradient(90deg, #1B254A 43.6%, rgba(22, 29, 59, 0) 100%)",
      contentPrimary: "#DADCE5",
      contentSecondary: "#A8ADBF",
      contentTertiary: "#989DB2",
      contentQuaternary: "#8D92A6",
      contentOnFill: "#F2F2F2",
      contentBlue: "#8FA6FF",
      contentRed: "#FF8680",
      contentGreen: "#4CD99A",
      contentViolet: "#A880FF",
      contentYellow: "#E0BB38",
      contentLightYellow: "#FDF5DA26",
      contentWarmGreen: "#BDD94C",
      contentLightBlue: "#8FA6FF"
    },
    boxShadow: {
      unset: "unset",
      block: "0px 2px 4px #0F1429",
      dropdown: "drop-shadow(0px 2px 16px #0F1429)",
      tooltip: "0px 4px 8px #0F1429"
    },
    border: {
      base: "1px solid #5C6073",
      // borderSecondary
      separator: "1px solid #1A2347",
      // borderPrimary
      tableRowSeparator: "1px solid #1A2347"
      // borderPrimary
    },
    themeName: "dark"
  },
  light: {
    ...Mc,
    colorSpecialCase: {
      blueBanner: "#294ACC",
      blueBanner2: "#2A5DB2"
    },
    styleguideColors: {
      backgroundPrimary: "#FFFFFF",
      backgroundSecondary: "#F2F3F5",
      backgroundTertiary: "#181D40",
      backgroundQuaternary: "#161A33",
      borderPrimary: "#F2F3F5",
      borderSecondary: "#D2D4D9",
      backgroundOverlay: "#0E1126A0",
      borderRed: "#E6332A",
      fillPrimaryRed: "#E6332A",
      fillPrimaryRedHover: "#D23028",
      fillPrimaryRedClick: "#BD2E27",
      fillPrimaryBlue: "#0021A5",
      fillPrimaryBlueHover: "#051F89",
      fillPrimaryBlueClick: "#081F7B",
      fillSecondary: "#F5F5F7",
      fillSecondaryRedHover: "#E6332A14",
      fillSecondaryRedClick: "#E6332A1F",
      fillSecondaryBlueHover: "#0021A514",
      fillSecondaryBlueClick: "#0021A51F",
      fillTertiary: "#FEFEFF",
      fillGreen: "#2DCC85",
      fillVioletGradient: "linear-gradient(266.5deg, #A880FF 9.3%, #8B5BF1 94.39%)",
      fillBlueGradient: "linear-gradient(89.56deg, #0021A5 0%, #2C53EF 75.01%)",
      fillLoadingInTable: "linear-gradient(90deg, #F2F3F5 0%, rgba(255, 255, 255, 0) 100%)",
      contentPrimary: "#1A1919",
      contentSecondary: "#72737A",
      contentTertiary: "#BABBBF",
      contentQuaternary: "#D2D3D9",
      contentOnFill: "#FFFFFF",
      contentBlue: "#0021A5",
      contentRed: "#D8251C",
      contentGreen: "#31DE91",
      contentViolet: "#8B5BF1",
      contentYellow: "#F1BF0B",
      contentLightYellow: "#FDF5DACC",
      contentWarmGreen: "#BBDE31",
      contentLightBlue: "#375AE9"
    },
    boxShadow: {
      unset: "unset",
      block: "0px 2px 4px rgba(143, 144, 152, 0.15)",
      dropdown: "drop-shadow(0px 4px 8px rgba(26, 25, 25, 0.16))",
      tooltip: "0px 4px 8px rgba(143, 144, 152, 0.2)"
    },
    border: {
      base: "1px solid #D2D4D9",
      separator: "1px solid #F2F3F5",
      // borderPrimary
      tableRowSeparator: "1px solid #F2F3F5"
      // borderPrimary
    },
    themeName: "light"
  }
};
export {
  nI as Accordion,
  iI as Account,
  dI as AccountInfoRow,
  UL as AccountModel,
  TI as ActivityFeedItem,
  Jn as Address,
  MM as Alert,
  d5 as AlertStatus,
  X2 as ArrowDownIcon,
  bE as ArrowLeftIcon,
  y0 as ArrowRightIcon,
  ei as ArrowUpIcon,
  xE as ArrowWithTailIcon,
  Oc as AuctionContractIcon,
  It as Avatar,
  jr as BackgroundWrapper,
  V2 as Badge,
  _E as BidContractIcon,
  V as BodyText,
  Co as Breakpoints,
  g2 as Button,
  M_ as CEP18Token,
  uS as CLType,
  E_ as CSPR,
  __ as CSPR_DECIMALS,
  mn as CaptionText,
  F4 as CheckIcon,
  qC as Checkbox,
  $4 as CheckboxCheckedIcon,
  V4 as CheckboxCheckedInactiveIcon,
  Ku as CheckboxFontSize,
  W4 as CheckboxIcon,
  Z4 as CheckmarkIcon,
  BM as CircularIndicator,
  YC as CircularIndicatorTextSize,
  XC as CircularIndicatorTextVariation,
  Bc as ClockIcon,
  z4 as CloseIcon,
  uI as ConfirmationWindow,
  U1 as Container,
  f0 as ContractIcon,
  M2 as ContractIdentifier,
  _e as ContractTypeId,
  Sr as Copy,
  ju as CopyHash,
  Fc as CopyIcon,
  U4 as CrossIcon,
  jo as CsprAmount,
  yM as CsprClickIcon,
  vM as CsprClickLogoDarkIcon,
  CM as CsprCloudIcon,
  wM as CsprLiveFullIcon,
  bM as CsprLiveIcon,
  wt as CsprMarketEntryPoint,
  xM as CsprMarketIcon,
  _M as CsprNameIcon,
  LM as CsprNftStudioIcon,
  SM as CsprWalletIcon,
  LE as CurrencyIcon,
  hl as DEFAULT_AMOUNT_PRECISION,
  U2 as DEFAULT_PRECISION,
  SE as DarkModeIcon,
  G4 as DefiContractIcon,
  Z2 as DeleteIcon,
  Cc as DeployActionRow,
  WS as DeployActionRowComponent,
  OL as DeployEntryPointName,
  _c as DeployResultRow,
  rE as DeployResultRowComponent,
  xc as DeployStatus,
  qo as DeployStatusSize,
  EE as DisconnectLinkIcon,
  ME as DiscordIcon,
  Y_ as DismissOrigin,
  IE as DocumentIcon,
  FM as Dropdown,
  aI as DropdownMenu,
  sI as DropdownMenuItem,
  PE as EmptyImageIcon,
  kE as Erc20AvatarIcon,
  br as ErrorIcon,
  HI as EventNotificationBanner,
  RL as ExecutionTypesMap,
  DS as FTActionType,
  en as FTActionTypeEnum,
  st as FTEntryPointType,
  II as FTToken,
  cm as FULL_PRECISION,
  j4 as FacebookIcon,
  Sx as FailedToFetch,
  TE as FileIcon,
  cM as FlagAzIcon,
  lM as FlagEnIcon,
  uM as FlagEsIcon,
  dM as FlagFrIcon,
  fM as FlagNlIcon,
  hM as FlagPlIcon,
  pM as FlagRuIcon,
  mM as FlagUaIcon,
  gM as FlagVtIcon,
  Jo as FlexBox,
  Fe as FlexColumn,
  j as FlexRow,
  td as FormField,
  Ma as FormFieldStatus,
  K4 as GenericContractIcon,
  q4 as GithubIcon,
  HE as GlobeIcon,
  gm as HashFontSize,
  Y4 as HashIcon,
  Ae as HashLength,
  Ho as HashLink,
  DL as HashType,
  DE as HeaderMenuIcon,
  $M as HeaderTabMenuItem,
  nd as HeaderText,
  AE as HeartIcon,
  _5 as Identicon,
  X4 as InfoColourIcon,
  J4 as InfoIcon,
  Q4 as InfoImportantIcon,
  od as Input,
  Ea as InputInteractionType,
  Tb as InputRef,
  kb as InputValidationType,
  NE as KeyIcon,
  e5 as KeybaseIcon,
  VC as Label,
  c0 as LabelFontSize,
  RE as LightModeIcon,
  ct as Link,
  OE as LinkIcon,
  t5 as LinkedinIcon,
  VE as LockIcon,
  FE as LockImageIcon,
  BE as LockImageSimpleIcon,
  $E as LockedIcon,
  PM as MINIMUM_SHOWING_BALANCE,
  L_ as MOTES_PER_CSPR_RATE,
  WM as MainMenu,
  ZM as MainMenuItem,
  EM as MakeFullIcon,
  gS as MapDeploy,
  _I as MapPaginatedDeploys,
  _S as MapTokenMetadataAsList,
  MI as MapTokensMetadataAsList,
  WE as MediaPlaceholderIcon,
  l2 as MediaQueries,
  n5 as MediumIcon,
  ZE as MenuIcon,
  vI as ModalContentHeader,
  gd as ModalHeader,
  l0 as ModalPosition,
  VM as MultiSelectDropdown,
  mI as MultilineTextRow,
  gI as MultiselectDropdown,
  SI as NFTActivityType,
  EI as NFTToken,
  LI as NFTTokenStandard,
  Ur as NamedKeyPrefix,
  zM as NavLink,
  oI as NavigationSettingsContainer,
  zE as NetworkIcon,
  Q0 as NetworkMajorVersion,
  Rt as NftActivityTypeEnum,
  k2 as NftContractIcon,
  Ye as NftTokenEntryPoint,
  bS as NftTypeToEntryPointMap,
  Mx as OrderDirection,
  id as PageTile,
  UM as PageTileHeader,
  GM as PageTileTabsHeader,
  eI as PaginatedTable,
  Cx as Pagination,
  $1 as PaginationInput,
  ux as PaginationInputContainer,
  UE as PlusIcon,
  Kn as PrecisionCase,
  Wx as ProductItemWrapper,
  cI as ProductsMenu,
  lI as ProductsMenuItem,
  k0 as ProgressColorsRange,
  hI as ProgressLine,
  jM as RadioButton,
  r5 as RedditIcon,
  GE as RefreshIcon,
  Yo as ResultRowVariation,
  pl as SMALL_PRECISION,
  jE as SandClockDarkIcon,
  KE as SandClockLightIcon,
  Vc as SearchIcon,
  yI as SearchableDropdown,
  qE as SettingsIcon,
  YE as SortingDownIcon,
  XE as SortingUpIcon,
  Od as Status,
  K1 as StyledBodyText,
  ex as StyledTableRow,
  a0 as SubtitleText,
  xr as SuccessIcon,
  we as SvgIcon,
  KM as SvgIconSocial,
  YM as TabContent,
  XM as TabMenu,
  qM as TabMenuContainer,
  QM as TabMenuItem,
  ix as Table,
  qb as TableBody,
  nx as TableContainer,
  Xb as TableData,
  JM as TableDataHeader,
  Ex as TableError,
  Jb as TableHead,
  bx as TableLoader,
  tx as TableRow,
  c2 as TableRowType,
  o5 as TelegramIcon,
  C2 as Text,
  fI as TextRow,
  B_ as TextRowType,
  tI as Textarea,
  Go as ThemeModeType,
  _d as TokenAmount,
  Va as TokenContractIcon,
  wS as TokenStandardEnum,
  Xe as Tooltip,
  At as TransactorHashType,
  Er as TruncateBox,
  i5 as TwitterIcon,
  a5 as Twitter_xIcon,
  QE as UaHeartIcon,
  JE as UnlockedIcon,
  eM as UserIcon,
  pI as UserInputWindow,
  tM as ValidatorStatusActiveIcon,
  nM as ValidatorStatusInactiveBidIcon,
  rM as ValidatorStatusTriesIcon,
  oM as ValidatorStatusWasIcon,
  iM as ValidatorStatusWillBeIcon,
  I_ as ValuesRow,
  aM as VerifiedIcon,
  AL as WASM_DEPLOY,
  NL as WASM_PROXY_DEPLOY,
  s5 as WarningIcon,
  q_ as WarningMessage,
  Lc as WasmProxyBadge,
  c5 as WebsiteIcon,
  sM as WebsiteLinkIcon,
  l5 as WechatIcon,
  rI as WizardTile,
  u5 as YoutubeIcon,
  Pa as currencyPrecisionByCase,
  E2 as deriveAccountInfo,
  xI as deriveHashListByKeysFromDeployArgsObject,
  bI as deriveHashListByKeysFromObject,
  qn as deriveSplitDataFromNamedKeyValue,
  hS as deriveUpdatedAssociatedKey,
  dm as formatBigNumbers,
  fm as formatCurrency,
  TM as formatDate,
  DM as formatDateShort,
  AM as formatDateWithMonthAndYear,
  HM as formatDateWithWeekday,
  RM as formatDeploysCount,
  Ot as formatHash,
  NM as formatISODateOnly,
  Ut as formatNumber,
  kM as formatPercentage,
  OM as formatRatesToCurrency,
  hm as formatTimestamp,
  ml as formatTimestampAge,
  GL as getAccountInfoLogo,
  jL as getCentralizedAccountInfoLogo,
  Bd as getDeployStatus,
  fS as getExecutionResultsFromDeployRawData,
  kI as getNamedKeyPrefix,
  pS as getWasmProxyArguments,
  mS as getWasmProxyArgumentsFromRawData,
  AS as hasNamedKeyPrefix,
  PI as hashPrefixRegEx,
  yc as hashPrefixRegExpV2,
  wI as indexBy,
  sm as isBrowserSupportRelativeDateFormat,
  FL as isContractTypeCep18,
  h0 as isNonNullable,
  CI as isODRAWasmProxyTransaction,
  Pd as isObject,
  IM as isSafariBrowser,
  xd as isTransferDeploy,
  L5 as isValidAccountHash,
  Cr as isWASMProxyTransaction,
  BL as isWASMTransaction,
  Ie as matchSize,
  $c as md5,
  S_ as motesToCEP18Token,
  Cd as motesToCSPR,
  KL as prefixOnlyRegExp,
  RS as prepareFtActionMessageDataForDeployDetails,
  BS as prepareNftActionMessageDataForDeployDetails,
  To as shortenCsprName,
  vm as shortenString,
  DI as themeConfig,
  gl as truncateCSPRName,
  rS as uniq,
  fL as useClickAndTouchAway,
  S2 as useClickAway,
  U_ as useEscapeKey,
  X3 as useGetInputInteractionType,
  cn as useMatchMedia,
  yx as withMedia
};
