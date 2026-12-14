import { jsx as u, jsxs as A, Fragment as pe } from "react/jsx-runtime";
import P, { keyframes as U1, css as Q3, useTheme as N2 } from "styled-components";
import * as Je from "react";
import me, { useState as he, useEffect as ee, useReducer as Po, useRef as ne, useCallback as ie, isValidElement as ko, cloneElement as j1, createContext as wn, useLayoutEffect as K1, useMemo as Nt, useContext as o2, Component as J3, Children as ia } from "react";
import { isValidPublicKey as To, Conversions as Jr, PublicKey as ed, AuctionManagerEntryPoint as bt, InfoGetDeployResultV1Compatible as td, ExecutionResult as nd, InfoGetTransactionResultV1Compatible as rd, CLValueParser as q1, Args as od, CLTypeUInt256 as id, Transaction as ad } from "casper-js-sdk";
import sd, { flushSync as Y1, createPortal as aa } from "react-dom";
const Le = (e, t) => {
  const n = e[t];
  if (n == null)
    throw Error(`Missing size declaration: ${t}`);
  return n;
}, cd = me.createContext({}), X1 = !0;
function ld({ baseColor: e, highlightColor: t, width: n, height: r, borderRadius: o, circle: i, direction: a, duration: s, enableAnimation: c = X1, customHighlightBackground: l }) {
  const d = {};
  return a === "rtl" && (d["--animation-direction"] = "reverse"), typeof s == "number" && (d["--animation-duration"] = `${s}s`), c || (d["--pseudo-element-display"] = "none"), (typeof n == "string" || typeof n == "number") && (d.width = n), (typeof r == "string" || typeof r == "number") && (d.height = r), (typeof o == "string" || typeof o == "number") && (d.borderRadius = o), i && (d.borderRadius = "50%"), typeof e < "u" && (d["--base-color"] = e), typeof t < "u" && (d["--highlight-color"] = t), typeof l == "string" && (d["--custom-highlight-background"] = l), d;
}
function i2({ count: e = 1, wrapper: t, className: n, containerClassName: r, containerTestId: o, circle: i = !1, style: a, ...s }) {
  var c, l, d;
  const f = me.useContext(cd), h = { ...s };
  for (const [y, w] of Object.entries(s))
    typeof w > "u" && delete h[y];
  const p = {
    ...f,
    ...h,
    circle: i
  }, g = {
    ...a,
    ...ld(p)
  };
  let m = "react-loading-skeleton";
  n && (m += ` ${n}`);
  const v = (c = p.inline) !== null && c !== void 0 ? c : !1, x = [], C = Math.ceil(e);
  for (let y = 0; y < C; y++) {
    let w = g;
    if (C > e && y === C - 1) {
      const I = (l = w.width) !== null && l !== void 0 ? l : "100%", D = e % 1, Z = typeof I == "number" ? I * D : `calc(${I} * ${D})`;
      w = { ...w, width: Z };
    }
    const b = me.createElement("span", { className: m, style: w, key: y }, "‌");
    v ? x.push(b) : x.push(me.createElement(
      me.Fragment,
      { key: y },
      b,
      me.createElement("br", null)
    ));
  }
  return me.createElement("span", { className: r, "data-testid": o, "aria-live": "polite", "aria-busy": (d = p.enableAnimation) !== null && d !== void 0 ? d : X1 }, t ? x.map((y, w) => me.createElement(t, { key: w }, y)) : x);
}
const sa = P("span").withConfig({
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
  wordBreak: c = !1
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
  ...c && {
    wordBreak: "break-word"
  },
  "-webkit-text-size-adjust": "100%"
})), a2 = me.forwardRef(function({
  tag: t = "span",
  ...n
}, r) {
  const o = ["h1", "h2", "h3", "h4", "h5", "h6", "span"].includes(t) ? t : "span";
  return n.loading ? /* @__PURE__ */ u(sa, { ref: r, ...n, as: o, children: /* @__PURE__ */ u(i2, {}) }) : /* @__PURE__ */ u(sa, { ref: r, ...n, as: o });
}), ud = P(a2).withConfig({
  displayName: "body-text__StyledText",
  componentId: "sc-2827zm-0"
})(({
  theme: e,
  size: t = 3,
  scale: n = "sm",
  lineHeight: r = "sm"
}) => ({
  fontWeight: Le({
    1: e.typography.fontWeight.semiBold,
    2: e.typography.fontWeight.medium,
    3: e.typography.fontWeight.regular,
    4: e.typography.fontWeight.light
  }, t),
  fontSize: Le({
    xl: "1.25rem",
    lg: "1.125rem",
    md: "1rem",
    sm: "0.875rem",
    xs: "0.813rem"
  }, n),
  lineHeight: Le({
    sm: "1.5rem",
    xs: "1.25rem"
  }, r),
  "&:where(h1, h2, h3, h4, h5, h6)": {
    margin: 0
  }
})), O = me.forwardRef(function(t, n) {
  return /* @__PURE__ */ u(ud, { ref: n, ...t });
}), dd = P("div").withConfig({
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
  gap: c,
  onClick: l
}) => ({
  display: "flex",
  gap: c,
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
  ...l && {
    cursor: "pointer"
  }
})), Ho = me.forwardRef((e, t) => {
  const {
    tag: n = "div"
  } = e, r = ["div", "span"].includes(n) ? n : "div";
  return /* @__PURE__ */ u(dd, { ref: t, ...e, as: r });
}), G = me.forwardRef((e, t) => /* @__PURE__ */ u(Ho, { ref: t, direction: "row", ...e })), Ne = me.forwardRef((e, t) => /* @__PURE__ */ u(Ho, { ref: t, direction: "column", ...e }));
var fd = (e) => typeof e != "string" ? {} : e.split(/ ?; ?/).reduce((t, n) => {
  const [r, o] = n.split(/ ?: ?/).map((i, a) => a === 0 ? i.replace(/\s+/g, "") : i.trim());
  if (r && o) {
    const i = r.replace(/(\w)-(\w)/g, (s, c, l) => `${c}${l.toUpperCase()}`);
    let a = o.trim();
    Number.isNaN(Number(o)) || (a = Number(o)), t[r.startsWith("-") ? r : i] = a;
  }
  return t;
}, {});
function hd(e = 6) {
  const t = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
  let n = "";
  for (let r = e; r > 0; --r)
    n += t[Math.round(Math.random() * (t.length - 1))];
  return n;
}
var pd = [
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
], ca = {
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
function md(e, t) {
  const { key: n, level: r, ...o } = t;
  switch (e.nodeType) {
    case 1:
      return Je.createElement(
        vd(e.nodeName),
        gd(e, n),
        la(e.childNodes, r, o)
      );
    case 3: {
      const i = e.nodeValue?.toString() ?? "";
      if (!o.allowWhiteSpaces && /^\s+$/.test(i) && !/[\u00A0\u202F]/.test(i))
        return null;
      if (!e.parentNode)
        return i;
      const a = e.parentNode.nodeName.toLowerCase();
      return pd.includes(a) ? (/\S/.test(i) && console.warn(
        `A textNode is not allowed inside '${a}'. Your text "${i}" will be ignored`
      ), null) : i;
    }
    case 8:
      return null;
    case 11:
      return la(e.childNodes, r, t);
    /* c8 ignore next 3 */
    default:
      return null;
  }
}
function gd(e, t) {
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
          n[o.name] = fd(o.value);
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
          n[ca[o.name] || o.name] = !0;
          break;
        default:
          n[ca[o.name] || o.name] = o.value;
      }
    });
  }
  return n;
}
function la(e, t, n) {
  const r = [...e].map(
    (o, i) => O0(o, {
      ...n,
      index: i,
      level: t + 1
    })
  ).filter(Boolean);
  return r.length ? r : null;
}
function vd(e) {
  return /[a-z]+[A-Z]+[a-z]+/.test(e) ? e : e.toLowerCase();
}
function Q1(e, t = {}) {
  return typeof e == "string" ? yd(e, t) : e instanceof Node ? O0(e, t) : null;
}
function O0(e, t = {}) {
  if (!e || !(e instanceof Node))
    return null;
  const { actions: n = [], index: r = 0, level: o = 0, randomKey: i } = t;
  let a = e, s = `${o}-${r}`;
  const c = [];
  return i && o === 0 && (s = `${hd()}-${s}`), Array.isArray(n) && n.forEach((l) => {
    l.condition(a, s, o) && (typeof l.pre == "function" && (a = l.pre(a, s, o), a instanceof Node || (a = e, process.env.NODE_ENV !== "production" && console.warn(
      "The `pre` method always must return a valid DomNode (instanceof Node) - your modification will be ignored (Hint: if you want to render a React-component, use the `post` method instead)"
    ))), typeof l.post == "function" && c.push(l.post(a, s, o)));
  }), c.length ? c : md(a, { key: s, level: o, ...t });
}
function yd(e, t = {}) {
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
      const { childNodes: l } = s.body;
      return r ? l : [...l].map((d) => O0(d, t));
    }
    const c = s.querySelector(o) || s.body.childNodes[0];
    if (!(c instanceof Node))
      throw new TypeError("Error parsing input");
    return r ? c : O0(c, t);
  } catch (a) {
    process.env.NODE_ENV !== "production" && console.error(a);
  }
  return null;
}
var Cd = Object.defineProperty, wd = (e, t, n) => t in e ? Cd(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n, n0 = (e, t, n) => wd(e, typeof t != "symbol" ? t + "" : t, n), ua = "react-inlinesvg", bd = 10, Te = {
  IDLE: "idle",
  LOADING: "loading",
  LOADED: "loaded",
  FAILED: "failed",
  READY: "ready",
  UNSUPPORTED: "unsupported"
};
function xd(e) {
  return e[Math.floor(Math.random() * e.length)];
}
function _2() {
  return !!(typeof window < "u" && window.document?.createElement);
}
function _d() {
  return Ed() && typeof window < "u" && window !== null;
}
function Ld(e, ...t) {
  const n = {};
  for (const r in e)
    ({}).hasOwnProperty.call(e, r) && (t.includes(r) || (n[r] = e[r]));
  return n;
}
function Sd(e) {
  const t = "abcdefghijklmnopqrstuvwxyz", r = `${t}${t.toUpperCase()}1234567890`;
  let o = "";
  for (let i = 0; i < e; i++)
    o += xd(r);
  return o;
}
async function J1(e, t) {
  const n = await fetch(e, t), r = n.headers.get("content-type"), [o] = (r ?? "").split(/ ?; ?/);
  if (n.status > 299)
    throw new Error("Not found");
  if (!["image/svg+xml", "text/plain"].some((i) => o.includes(i)))
    throw new Error(`Content type isn't valid: ${o}`);
  return n.text();
}
function Md(e = 1) {
  return new Promise((t) => {
    setTimeout(t, e * 1e3);
  });
}
function Ed() {
  if (!document)
    return !1;
  const e = document.createElement("div");
  e.innerHTML = "<svg />";
  const t = e.firstChild;
  return !!t && t.namespaceURI === "http://www.w3.org/2000/svg";
}
var Id = class {
  constructor() {
    n0(this, "cacheApi"), n0(this, "cacheStore"), n0(this, "subscribers", []), n0(this, "isReady", !1), this.cacheStore = /* @__PURE__ */ new Map();
    let e = ua, t = !1;
    _2() && (e = window.REACT_INLINESVG_CACHE_NAME ?? ua, t = !!window.REACT_INLINESVG_PERSISTENT_CACHE && "caches" in window), t ? caches.open(e).then((n) => {
      this.cacheApi = n;
    }).catch((n) => {
      console.error(`Failed to open cache: ${n.message}`), this.cacheApi = void 0;
    }).finally(() => {
      this.isReady = !0;
      const n = [...this.subscribers];
      this.subscribers.length = 0, n.forEach((r) => {
        try {
          r();
        } catch (o) {
          console.error(`Error in CacheStore subscriber callback: ${o.message}`);
        }
      });
    }) : this.isReady = !0;
  }
  onReady(e) {
    this.isReady ? e() : this.subscribers.push(e);
  }
  async get(e, t) {
    return await (this.cacheApi ? this.fetchAndAddToPersistentCache(e, t) : this.fetchAndAddToInternalCache(e, t)), this.cacheStore.get(e)?.content ?? "";
  }
  set(e, t) {
    this.cacheStore.set(e, t);
  }
  isCached(e) {
    return this.cacheStore.get(e)?.status === Te.LOADED;
  }
  async fetchAndAddToInternalCache(e, t) {
    const n = this.cacheStore.get(e);
    if (n?.status === Te.LOADING) {
      await this.handleLoading(e, async () => {
        this.cacheStore.set(e, { content: "", status: Te.IDLE }), await this.fetchAndAddToInternalCache(e, t);
      });
      return;
    }
    if (!n?.content) {
      this.cacheStore.set(e, { content: "", status: Te.LOADING });
      try {
        const r = await J1(e, t);
        this.cacheStore.set(e, { content: r, status: Te.LOADED });
      } catch (r) {
        throw this.cacheStore.set(e, { content: "", status: Te.FAILED }), r;
      }
    }
  }
  async fetchAndAddToPersistentCache(e, t) {
    const n = this.cacheStore.get(e);
    if (n?.status === Te.LOADED)
      return;
    if (n?.status === Te.LOADING) {
      await this.handleLoading(e, async () => {
        this.cacheStore.set(e, { content: "", status: Te.IDLE }), await this.fetchAndAddToPersistentCache(e, t);
      });
      return;
    }
    this.cacheStore.set(e, { content: "", status: Te.LOADING });
    const r = await this.cacheApi?.match(e);
    if (r) {
      const o = await r.text();
      this.cacheStore.set(e, { content: o, status: Te.LOADED });
      return;
    }
    try {
      await this.cacheApi?.add(new Request(e, t));
      const i = await (await this.cacheApi?.match(e))?.text() ?? "";
      this.cacheStore.set(e, { content: i, status: Te.LOADED });
    } catch (o) {
      throw this.cacheStore.set(e, { content: "", status: Te.FAILED }), o;
    }
  }
  async handleLoading(e, t) {
    for (let n = 0; n < bd; n++) {
      if (this.cacheStore.get(e)?.status !== Te.LOADING)
        return;
      await Md(0.1);
    }
    await t();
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
function da(e) {
  const t = ne(void 0);
  return ee(() => {
    t.current = e;
  }), t.current;
}
function Pd(e) {
  const {
    baseURL: t,
    content: n,
    description: r,
    handleError: o,
    hash: i,
    preProcessor: a,
    title: s,
    uniquifyIDs: c = !1
  } = e;
  try {
    const l = kd(n, a), d = Q1(l, { nodeOnly: !0 });
    if (!d || !(d instanceof SVGSVGElement))
      throw new Error("Could not convert the src to a DOM Node");
    const f = ec(d, { baseURL: t, hash: i, uniquifyIDs: c });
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
  } catch (l) {
    return o(l);
  }
}
function kd(e, t) {
  return t ? t(e) : e;
}
function ec(e, t) {
  const { baseURL: n = "", hash: r, uniquifyIDs: o } = t, i = ["id", "href", "xlink:href", "xlink:role", "xlink:arcrole"], a = ["href", "xlink:href"], s = (c, l) => a.includes(c) && (l ? !l.includes("#") : !1);
  return o && [...e.children].forEach((c) => {
    if (c.attributes?.length) {
      const l = Object.values(c.attributes).map((d) => {
        const f = d, h = /url\((.*?)\)/.exec(d.value);
        return h?.[1] && (f.value = d.value.replace(h[0], `url(${n}${h[1]}__${r})`)), f;
      });
      i.forEach((d) => {
        const f = l.find((h) => h.name === d);
        f && !s(d, f.value) && (f.value = `${f.value}__${r}`);
      });
    }
    return c.children.length ? ec(c, t) : c;
  }), e;
}
var qn;
function Td(e) {
  const {
    cacheRequests: t = !0,
    children: n = null,
    description: r,
    fetchOptions: o,
    innerRef: i,
    loader: a = null,
    onError: s,
    onLoad: c,
    src: l,
    title: d,
    uniqueHash: f
  } = e, [h, p] = Po(
    (_, k) => ({
      ..._,
      ...k
    }),
    {
      content: "",
      element: null,
      isCached: t && qn.isCached(e.src),
      status: Te.IDLE
    }
  ), { content: g, element: m, isCached: v, status: x } = h, C = da(e), y = da(h), w = ne(f ?? Sd(8)), b = ne(!1), I = ne(!1), D = ie(
    (_) => {
      b.current && (p({
        status: _.message === "Browser does not support SVG" ? Te.UNSUPPORTED : Te.FAILED
      }), s?.(_));
    },
    [s]
  ), Z = ie((_, k = !1) => {
    b.current && p({
      content: _,
      isCached: k,
      status: Te.LOADED
    });
  }, []), $ = ie(async () => {
    const _ = await J1(l, o);
    Z(_);
  }, [o, Z, l]), V = ie(() => {
    try {
      const _ = Pd({ ...e, handleError: D, hash: w.current, content: g }), k = Q1(_);
      if (!k || !ko(k))
        throw new Error("Could not convert the src to a React element");
      p({
        element: k,
        status: Te.READY
      });
    } catch (_) {
      D(_);
    }
  }, [g, D, e]), M = ie(async () => {
    const _ = /^data:image\/svg[^,]*?(;base64)?,(.*)/u.exec(l);
    let k;
    if (_ ? k = _[1] ? window.atob(_[2]) : decodeURIComponent(_[2]) : l.includes("<svg") && (k = l), k) {
      Z(k);
      return;
    }
    try {
      if (t) {
        const R = await qn.get(l, o);
        Z(R, !0);
      } else
        await $();
    } catch (R) {
      D(R);
    }
  }, [t, $, o, D, Z, l]), T = ie(async () => {
    b.current && p({
      content: "",
      element: null,
      isCached: !1,
      status: Te.LOADING
    });
  }, []);
  ee(
    () => {
      if (b.current = !0, !(!_2() || I.current)) {
        try {
          if (x === Te.IDLE) {
            if (!_d())
              throw new Error("Browser does not support SVG");
            if (!l)
              throw new Error("Missing src");
            T();
          }
        } catch (_) {
          D(_);
        }
        return I.current = !0, () => {
          b.current = !1;
        };
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  ), ee(() => {
    if (!(!_2() || !C) && C.src !== l) {
      if (!l) {
        D(new Error("Missing src"));
        return;
      }
      T();
    }
  }, [D, T, C, l]), ee(() => {
    x === Te.LOADED && V();
  }, [x, V]), ee(() => {
    !_2() || !C || C.src !== l || (C.title !== d || C.description !== r) && V();
  }, [r, V, C, l, d]), ee(() => {
    if (y)
      switch (x) {
        case Te.LOADING: {
          y.status !== Te.LOADING && M();
          break;
        }
        case Te.LOADED: {
          y.status !== Te.LOADED && V();
          break;
        }
        case Te.READY: {
          y.status !== Te.READY && c?.(l, v);
          break;
        }
      }
  }, [M, V, v, c, y, l, x]);
  const H = Ld(
    e,
    "baseURL",
    "cacheRequests",
    "children",
    "description",
    "fetchOptions",
    "innerRef",
    "loader",
    "onError",
    "onLoad",
    "preProcessor",
    "src",
    "title",
    "uniqueHash",
    "uniquifyIDs"
  );
  return _2() ? m ? j1(m, {
    ref: i,
    ...H
  }) : [Te.UNSUPPORTED, Te.FAILED].includes(x) ? n : a : a;
}
function Hd(e) {
  qn || (qn = new Id());
  const { loader: t } = e, [n, r] = he(qn.isReady);
  return ee(() => {
    n || qn.onReady(() => {
      r(!0);
    });
  }, [n]), n ? /* @__PURE__ */ me.createElement(Td, { ...e }) : t;
}
const Dd = P("span").withConfig({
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
  marginRight: c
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
  marginRight: c ? 8 : "initial"
})), Ad = P(Hd).withConfig({
  displayName: "svg-icon__StyledReactSVG",
  componentId: "sc-kfvmzi-1"
})(({
  theme: e
}) => ({
  display: "flex"
})), ge = me.forwardRef(({
  src: e,
  alt: t,
  size: n = 16,
  color: r,
  onClick: o,
  rotate: i = !1,
  ...a
}, s) => /* @__PURE__ */ u(Dd, { ref: s, role: "img", "aria-label": t, size: n, color: r, rotate: i, onClick: (d) => {
  o && o(d);
}, ...a, children: /* @__PURE__ */ u(Ad, { src: e, preProcessor: (d) => d, title: t, "aria-hidden": "true", cacheRequests: !0 }) })), R2 = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M12.8686%204.39382L7.91888%209.34357L2.96911%204.3938L1.83774%205.52517L7.91886%2011.6063L14%205.52519L12.8686%204.39382Z'/%3e%3c/svg%3e", $L = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='12'%20height='14'%20viewBox='0%200%2012%2014'%20fill='none'%3e%3cpath%20d='M6.65678%2013.0811L0.575724%206.99999L6.65683%200.918864L7.7882%202.05023L3.6385%206.19993L11.9568%206.19993L11.9568%207.79994L3.6384%207.79993L7.78815%2011.9497L6.65678%2013.0811Z'%20fill='%23BABCBF'/%3e%3c/svg%3e", r0 = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M4.86867%203.05032L9.81842%208.00006L4.86865%2012.9498L6.00002%2014.0812L12.0811%208.00009L6.00004%201.91895L4.86867%203.05032Z'/%3e%3c/svg%3e", Do = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M3.05032%2011.1313L8.00006%206.18158L12.9498%2011.1313L14.0812%209.99998L8.00009%203.91886L1.91895%209.99996L3.05032%2011.1313Z'/%3e%3c/svg%3e", WL = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M8.6569%2014.082L2.57585%208.00097L8.65695%201.91984L9.78832%203.05121L5.63862%207.20091L13.9569%207.20091L13.9569%208.80091L5.63853%208.80091L9.78827%2012.9507L8.6569%2014.082Z'/%3e%3c/svg%3e", tc = "data:image/svg+xml,%3csvg%20width='20'%20height='20'%20viewBox='0%200%2020%2020'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M11.4092%202.08932C11.109%201.78905%2011.109%201.30223%2011.4092%201.00196L12.186%200.225199C12.4862%20-0.0750661%2012.9731%20-0.0750664%2013.2733%200.225199L18.7104%205.66225C19.0107%205.96252%2019.0107%206.44934%2018.7104%206.74961L17.9336%207.52637C17.6334%207.82664%2017.1465%207.82664%2016.8463%207.52637L11.4092%202.08932Z'%20fill='%237490FF'/%3e%3cpath%20d='M0.225199%2012.1869C-0.075066%2012.4872%20-0.0750665%2012.974%200.225198%2013.2742L5.66225%2018.7113C5.96252%2019.0116%206.44934%2019.0116%206.74961%2018.7113L7.52637%2017.9345C7.82664%2017.6343%207.82664%2017.1474%207.52637%2016.8472L2.08932%2011.4101C1.78905%2011.1099%201.30223%2011.1099%201.00196%2011.4101L0.225199%2012.1869Z'%20fill='%237490FF'/%3e%3cpath%20d='M11.3319%202.94358L2.94338%2011.3321L7.60367%2015.9924L11.0525%2012.5436L18.5089%2020L20.0002%2018.5087L12.5438%2011.0523L15.9922%207.60387L11.3319%202.94358Z'%20fill='%237490FF'/%3e%3c/svg%3e", ZL = "data:image/svg+xml,%3csvg%20width='32'%20height='32'%20viewBox='0%200%2032%2032'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3crect%20width='32'%20height='32'%20rx='2'%20fill='%237490FF'/%3e%3cpath%20d='M7.15407%2016.8252C6.94864%2017.0306%206.94864%2017.3637%207.15407%2017.5691L11.6177%2022.0327C11.8231%2022.2382%2012.1562%2022.2382%2012.3616%2022.0327L13.1055%2021.2888C13.311%2021.0834%2013.311%2020.7503%2013.1055%2020.5449L8.64194%2016.0813C8.43651%2015.8758%208.10344%2015.8758%207.89801%2016.0813L7.15407%2016.8252Z'%20fill='white'/%3e%3cpath%20d='M16.0813%209.38587L9.38587%2016.0813L13.1055%2019.8009L15.8579%2017.0485L21.8094%2023L22.9997%2021.8097L17.0482%2015.8582L19.8009%2013.1055L16.0813%209.38587Z'%20fill='white'/%3e%3cpath%20d='M16.0813%208.64194C15.8758%208.43651%2015.8758%208.10344%2016.0813%207.89801L16.8252%207.15407C17.0306%206.94864%2017.3637%206.94864%2017.5691%207.15407L22.0327%2011.6177C22.2382%2011.8231%2022.2382%2012.1562%2022.0327%2012.3616L21.2888%2013.1055C21.0834%2013.311%2020.7503%2013.311%2020.5449%2013.1055L16.0813%208.64194Z'%20fill='white'/%3e%3c/svg%3e", Nd = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='10'%20height='7'%20viewBox='0%200%2010%207'%20fill='none'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M3.88865%206.81867L-6.05909e-07%203.02203L1.24334%201.80811L4.07404%204.57183L8.75666%208.44978e-07L10%201.21393L5.31776%205.78539L4.07383%207L3.88865%206.81867Z'%20fill='white'/%3e%3c/svg%3e", Rd = "data:image/svg+xml,%3csvg%20width='20'%20height='20'%20viewBox='0%200%2020%2020'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3crect%20x='1'%20y='1'%20width='18'%20height='18'%20rx='3'%20stroke='%23DFE1E4'%20stroke-width='2'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M17%206.58391L15.4161%205L9.29847%2011.1176L5.58391%207.40306L4%208.98697L9.27971%2014.2667L9.29847%2014.2479L9.31723%2014.2667L17%206.58391Z'%20fill='%23DFE1E4'/%3e%3c/svg%3e", Od = "data:image/svg+xml,%3csvg%20width='20'%20height='20'%20viewBox='0%200%2020%2020'%20xmlns='http://www.w3.org/2000/svg'%3e%3crect%20width='20'%20height='20'%20rx='4'%20/%3e%3cpath%20d='M17%206.58391L15.4161%205L9.29847%2011.1176L5.58391%207.40306L4%208.98697L9.27971%2014.2667L9.29847%2014.2479L9.31723%2014.2667L17%206.58391Z'%20fill='white'/%3e%3c/svg%3e", Bd = "data:image/svg+xml,%3csvg%20width='20'%20height='20'%20viewBox='0%200%2020%2020'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3crect%20x='1'%20y='1'%20width='18'%20height='18'%20rx='3'%20stroke='%230021A5'%20stroke-width='2'/%3e%3c/svg%3e", Fd = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M5.4%2011.4686L2.36569%208.43432C2.05327%208.1219%201.54673%208.1219%201.23431%208.43432C0.921895%208.74673%200.921895%209.25327%201.23431%209.56569L4.83431%2013.1657C5.14673%2013.4781%205.65327%2013.4781%205.96569%2013.1657L14.7657%204.36569C15.0781%204.05327%2015.0781%203.54673%2014.7657%203.23431C14.4533%202.9219%2013.9467%202.9219%2013.6343%203.23431L5.4%2011.4686Z'/%3e%3c/svg%3e", nc = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%3e%3cg%20clip-path='url(%23clip0)'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M8%2016C12.4183%2016%2016%2012.4183%2016%208C16%203.58172%2012.4183%200%208%200C3.58172%200%200%203.58172%200%208C0%2012.4183%203.58172%2016%208%2016ZM7.19988%203.99989L7.19988%208.99863L7.19583%209.00565L10.6599%2011.0056L11.4599%209.62001L8.79988%208.08423L8.79988%203.99989H7.19988Z'%20fill='%23536ED9'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0'%3e%3crect%20width='16'%20height='16'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", Vd = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M14%2014L2%202'%20stroke='%23BABBBF'%20stroke-width='1.6'/%3e%3cpath%20d='M2%2014L14%202.00001'%20stroke='%23BABBBF'%20stroke-width='1.6'/%3e%3c/svg%3e", rc = "data:image/svg+xml,%3csvg%20width='14'%20height='14'%20viewBox='0%200%2014%2014'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M4%202C4%200.89543%204.89543%200%206%200L12%200C13.1046%200%2014%200.895431%2014%202L14%208C14%209.10457%2013.1046%2010%2012%2010L6%2010C4.89543%2010%204%209.10457%204%208L4%202ZM2%204H3L3%208C3%209.65685%204.34315%2011%206%2011L10%2011V12C10%2013.1046%209.10457%2014%208%2014L2%2014C0.89543%2014%200%2013.1046%200%2012L0%206C0%204.89543%200.895431%204%202%204Z'%20fill='%230021A5'/%3e%3c/svg%3e", $d = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20clip-path='url(%23clip0_1_7591)'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M8%200C3.58172%200%200%203.58172%200%208C0%2012.4183%203.58172%2016%208%2016C12.4183%2016%2016%2012.4183%2016%208C16%203.58172%2012.4183%200%208%200ZM11.5655%2010.4343L10.4341%2011.5657L7.99993%209.13154L5.56573%2011.5657L4.43435%2010.4344L6.86856%208.00017L4.43408%205.5657L5.56545%204.43433L7.99993%206.8688L10.4344%204.43437L11.5657%205.56575L9.1313%208.00017L11.5655%2010.4343Z'%20fill='%23BABBBF'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0_1_7591'%3e%3crect%20width='16'%20height='16'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", zL = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20clip-path='url(%23clip0_11475_8527)'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M3.59999%200C4.04181%200%204.39998%200.358323%204.39998%200.800338V0.889584C6.00316%201.25352%207.19996%202.68786%207.19996%204.40185V5.09408C7.19996%205.53609%206.84179%205.89441%206.39996%205.89441C5.95813%205.89441%205.59996%205.53609%205.59996%205.09408V4.40185C5.59996%203.58138%205.10633%202.87626%204.39998%202.56751V7.49491L4.96715%207.76319C6.33048%208.40806%207.19996%209.78151%207.19996%2011.2902L7.19997%2011.5883C7.19997%2013.3014%206.00404%2014.7364%204.39998%2015.1005V15.1997C4.39998%2015.6417%204.04181%2016%203.59999%2016C3.15816%2016%202.79999%2015.6417%202.79999%2015.1997V15.1006C1.19767%2014.7369%200%2013.3032%200%2011.5883V10.912C0%2010.47%200.358171%2010.1116%200.799997%2010.1116C1.24182%2010.1116%201.59999%2010.47%201.59999%2010.912V11.5883C1.59999%2012.4091%202.09392%2013.114%202.79999%2013.4227V8.50867L2.2369%208.24232C0.871072%207.59626%200%206.22029%200%204.70885V4.40185C0%202.68786%201.1968%201.25351%202.79999%200.88958V0.800338C2.79999%200.358323%203.15816%200%203.59999%200ZM1.59999%204.40185C1.59999%203.58138%202.09363%202.87625%202.79999%202.5675V6.7337C2.06332%206.33087%201.59999%205.55589%201.59999%204.70885V4.40185ZM4.39998%2013.4226V9.26959C5.13652%209.6706%205.59997%2010.4444%205.59997%2011.2902L5.59997%2011.5883C5.59997%2012.4084%205.10663%2013.1138%204.39998%2013.4226Z'%20fill='%230021A5'/%3e%3cpath%20d='M10.4%208.00338C10.4%207.73778%2010.4117%207.47724%2010.4344%207.22278L11.1998%207.22269C11.6416%207.22264%2011.9998%206.86428%2011.9997%206.42226C11.9997%205.98025%2011.6414%205.62197%2011.1996%205.62202L10.7382%205.62207C10.932%204.97556%2011.2005%204.40023%2011.5213%203.92169C12.2015%202.90672%2013.0547%202.40101%2013.891%202.40101C14.1932%202.40101%2014.5191%202.49427%2014.745%202.64902C15.1095%202.8988%2015.6074%202.80566%2015.857%202.44099C16.1067%202.07631%2016.0136%201.5782%2015.6491%201.32842C15.1228%200.967796%2014.4718%200.800338%2013.891%200.800338C12.3575%200.800338%2011.0652%201.72793%2010.1923%203.03028C9.69764%203.7684%209.31776%204.65091%209.08071%205.62226L7.99986%205.62239C7.55804%205.62244%207.19991%205.9808%207.19996%206.42282C7.20001%206.86483%207.55822%207.22311%208.00005%207.22306L8.8291%207.22297C8.80982%207.4798%208.79997%207.74021%208.79997%208.00338C8.79997%208.01059%208.79998%208.0178%208.79999%208.02501L7.99938%208.02567C7.55755%208.02603%207.19968%208.38465%207.20004%208.82666C7.20041%209.26868%207.55887%209.62671%208.0007%209.62634L8.92778%209.62558C9.13162%2010.8967%209.57159%2012.0503%2010.1923%2012.9765C11.0652%2014.2788%2012.3575%2015.2064%2013.891%2015.2064C14.4491%2015.2064%2015.1196%2015.0669%2015.6687%2014.6696C16.0267%2014.4106%2016.1071%2013.9103%2015.8482%2013.5521C15.5893%2013.1939%2015.0892%2013.1135%2014.7312%2013.3725C14.5282%2013.5194%2014.2159%2013.6057%2013.891%2013.6057C13.0547%2013.6057%2012.2015%2013.1%2011.5213%2012.0851C11.0796%2011.4261%2010.7368%2010.5835%2010.552%209.62424L11.2006%209.62371C11.6424%209.62334%2012.0003%209.26472%2011.9999%208.82271C11.9996%208.3807%2011.6411%208.02267%2011.1993%208.02303L10.4%208.02369C10.4%208.01692%2010.4%208.01015%2010.4%208.00338Z'%20fill='%230021A5'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0_11475_8527'%3e%3crect%20width='16'%20height='16'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", GL = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20clip-path='url(%23clip0_6262_38149)'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M9.87986%201.90074C8.81536%202.88858%208.20001%204.26907%208.20001%205.75C8.20001%208.6495%2010.5505%2011%2013.45%2011C13.5589%2011%2013.6673%2010.9967%2013.7752%2010.9901L15.2824%2010.8982L14.445%2012.1547C13.0632%2014.2279%2010.739%2015.5%208.20001%2015.5C4.05787%2015.5%200.70001%2012.1421%200.700011%208C0.700012%203.85786%204.05788%200.500001%208.20001%200.500001C8.63852%200.500001%209.07259%200.537715%209.49877%200.612172L10.9881%200.872358L9.87986%201.90074Z'%20fill='%230021A5'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0_6262_38149'%3e%3crect%20width='16'%20height='16'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", Wd = "data:image/svg+xml,%3csvg%20width='32'%20height='32'%20viewBox='0%200%2032%2032'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3crect%20width='32'%20height='32'%20rx='2'%20fill='%23D2D3D9'/%3e%3cpath%20d='M8.29714%2020H5.71902V12.7273H8.31845C9.04998%2012.7273%209.67972%2012.8729%2010.2077%2013.1641C10.7356%2013.4529%2011.1416%2013.8684%2011.4257%2014.4105C11.7122%2014.9527%2011.8554%2015.6013%2011.8554%2016.3565C11.8554%2017.1141%2011.7122%2017.7652%2011.4257%2018.3097C11.1416%2018.8542%2010.7332%2019.272%2010.2006%2019.5632C9.67025%2019.8544%209.03578%2020%208.29714%2020ZM7.25666%2018.6825H8.23322C8.68777%2018.6825%209.07011%2018.602%209.38024%2018.4411C9.69274%2018.2777%209.92711%2018.0256%2010.0834%2017.6847C10.242%2017.3414%2010.3213%2016.8987%2010.3213%2016.3565C10.3213%2015.8191%2010.242%2015.38%2010.0834%2015.0391C9.92711%2014.6982%209.69392%2014.4472%209.38379%2014.2862C9.07366%2014.1252%208.69132%2014.0447%208.23677%2014.0447H7.25666V18.6825ZM15.4518%2020.1065C14.8907%2020.1065%2014.4078%2019.9929%2014.0029%2019.7656C13.6005%2019.536%2013.2903%2019.2116%2013.0725%2018.7926C12.8547%2018.3712%2012.7458%2017.8729%2012.7458%2017.2976C12.7458%2016.7365%2012.8547%2016.2441%2013.0725%2015.8203C13.2903%2015.3965%2013.5969%2015.0663%2013.9923%2014.8295C14.39%2014.5928%2014.8564%2014.4744%2015.3914%2014.4744C15.7513%2014.4744%2016.0863%2014.5324%2016.3964%2014.6484C16.7089%2014.7621%2016.9811%2014.9337%2017.2132%2015.1634C17.4475%2015.393%2017.6298%2015.6818%2017.76%2016.0298C17.8902%2016.3755%2017.9553%2016.7803%2017.9553%2017.2443V17.6598H13.3495V16.7223H16.5313C16.5313%2016.5045%2016.484%2016.3116%2016.3893%2016.1435C16.2946%2015.9754%2016.1632%2015.844%2015.9951%2015.7493C15.8294%2015.6522%2015.6365%2015.6037%2015.4163%2015.6037C15.1866%2015.6037%2014.983%2015.657%2014.8055%2015.7635C14.6303%2015.8677%2014.493%2016.0085%2014.3936%2016.1861C14.2941%2016.3613%2014.2432%2016.5566%2014.2409%2016.772V17.6634C14.2409%2017.9332%2014.2906%2018.1664%2014.39%2018.3629C14.4918%2018.5594%2014.635%2018.7109%2014.8197%2018.8175C15.0044%2018.924%2015.2233%2018.9773%2015.4767%2018.9773C15.6447%2018.9773%2015.7986%2018.9536%2015.9383%2018.9062C16.078%2018.8589%2016.1975%2018.7879%2016.297%2018.6932C16.3964%2018.5985%2016.4722%2018.4825%2016.5242%2018.3452L17.9234%2018.4375C17.8524%2018.7737%2017.7068%2019.0672%2017.4866%2019.3182C17.2688%2019.5668%2016.9871%2019.7609%2016.6414%2019.9006C16.2981%2020.0379%2015.9016%2020.1065%2015.4518%2020.1065ZM18.971%2020V12.7273H23.7863V13.995H20.5086V15.728H23.4667V16.9957H20.5086V20H18.971ZM24.7922%2020V14.5455H26.305V20H24.7922ZM25.5521%2013.8423C25.3272%2013.8423%2025.1343%2013.7678%2024.9733%2013.6186C24.8147%2013.4671%2024.7354%2013.286%2024.7354%2013.0753C24.7354%2012.867%2024.8147%2012.6882%2024.9733%2012.5391C25.1343%2012.3875%2025.3272%2012.3118%2025.5521%2012.3118C25.777%2012.3118%2025.9688%2012.3875%2026.1274%2012.5391C26.2884%2012.6882%2026.3689%2012.867%2026.3689%2013.0753C26.3689%2013.286%2026.2884%2013.4671%2026.1274%2013.6186C25.9688%2013.7678%2025.777%2013.8423%2025.5521%2013.8423Z'%20fill='white'/%3e%3c/svg%3e", I2 = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M4%204L8%208L12%2012'%20stroke='%23BABCBF'%20stroke-width='1.6'/%3e%3cpath%20d='M4%2012L8%208L12%204'%20stroke='%23BABCBF'%20stroke-width='1.6'/%3e%3c/svg%3e", UL = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M11.9765%209.32548C12.3425%209.69151%2012.9359%209.69151%2013.3019%209.32548L14.6274%208L14.7681%207.8532C16.4563%206.01451%2016.4094%203.15453%2014.6274%201.37258C12.7973%20-0.457527%209.83011%20-0.457528%208%201.37258L6.67452%202.69806L6.60169%202.77981C6.31036%203.1477%206.33464%203.68367%206.67452%204.02355C7.04054%204.38957%207.63398%204.38957%208%204.02355L9.32548%202.69807L9.44568%202.58462C10.5498%201.6014%2012.2431%201.63922%2013.3019%202.69807C14.4%203.79613%2014.4%205.57645%2013.3019%206.67452L11.9765%208L11.9036%208.08175C11.6123%208.44964%2011.6366%208.98561%2011.9765%209.32548ZM1.37258%2014.6274C3.20269%2016.4575%206.16989%2016.4575%208%2014.6274L9.32548%2013.3019L9.39831%2013.2202C9.68964%2012.8523%209.66536%2012.3163%209.32548%2011.9764C8.95946%2011.6104%208.36602%2011.6104%208%2011.9764L6.67452%2013.3019L6.55432%2013.4154C5.45015%2014.3986%203.75692%2014.3608%202.69807%2013.3019C1.6%2012.2039%201.6%2010.4235%202.69807%209.32548L4.02355%208L4.09638%207.91825C4.3877%207.55036%204.36343%207.01439%204.02355%206.67451C3.65753%206.30849%203.06409%206.30849%202.69807%206.67451L1.37258%208L1.2319%208.1468C-0.456262%209.98549%20-0.409368%2012.8455%201.37258%2014.6274ZM13.5292%2013.3963C13.8953%2013.0303%2013.8953%2012.4368%2013.5292%2012.0708L4.25085%202.79241C3.88483%202.42638%203.29139%202.42638%202.92537%202.79241C2.55935%203.15843%202.55935%203.75187%202.92537%204.11789L12.2038%2013.3963C12.5698%2013.7623%2013.1632%2013.7623%2013.5292%2013.3963Z'%20fill='%230021A5'/%3e%3c/svg%3e", jL = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20clip-path='url(%23clip0)'%3e%3cpath%20d='M13.7833%203.31103C12.3985%202.19758%2010.208%202.00922%2010.1149%202.00122C9.96873%201.98885%209.82982%202.07176%209.77018%202.20558C9.76582%202.21431%209.71782%202.32412%209.66473%202.49503C10.5804%202.64922%2011.7055%202.96049%2012.7236%203.59249C12.8865%203.69358%2012.9367%203.90812%2012.8356%204.07176C12.7702%204.17794%2012.656%204.23612%2012.5396%204.23612C12.4771%204.23612%2012.4138%204.2194%2012.3564%204.18376C10.6065%203.09867%208.42036%203.04412%208%203.04412C7.57964%203.04412%205.39273%203.09867%203.64436%204.18376C3.48073%204.28558%203.26691%204.23467%203.16509%204.07176C3.06327%203.90812%203.11418%203.69431%203.27709%203.59249C4.29527%202.96122%205.41964%202.64922%206.336%202.49503C6.28218%202.3234%206.23418%202.21431%206.23055%202.20558C6.17018%202.07176%206.032%201.9874%205.88509%202.00194C5.79273%202.00922%203.60218%202.19758%202.19855%203.32703C1.46545%204.00412%200%207.96631%200%2011.3918C0%2011.4521%200.016%2011.5118%200.0458182%2011.5641C1.05745%2013.3409%203.81673%2013.8063%204.44582%2013.8267C4.44945%2013.8267%204.45309%2013.8267%204.45673%2013.8267C4.568%2013.8267%204.67273%2013.7736%204.73818%2013.6834L5.37455%2012.8092C3.65891%2012.3656%202.78255%2011.6129%202.73164%2011.5685C2.58764%2011.4412%202.57382%2011.2216%202.70109%2011.0776C2.82836%2010.9336%203.04727%2010.9198%203.19127%2011.0463C3.21236%2011.0652%204.82618%2012.4347%208%2012.4347C11.1796%2012.4347%2012.7935%2011.0594%2012.8095%2011.0456C12.9535%2010.9205%2013.1731%2010.9336%2013.2996%2011.0783C13.4262%2011.2223%2013.4124%2011.4412%2013.2691%2011.5678C13.2182%2011.6129%2012.3418%2012.3649%2010.6262%2012.8085L11.2625%2013.6827C11.328%2013.7729%2011.4327%2013.8259%2011.544%2013.8259C11.5476%2013.8259%2011.5513%2013.8259%2011.5549%2013.8259C12.184%2013.8063%2014.9433%2013.3409%2015.9549%2011.5634C15.984%2011.511%2016%2011.4521%2016%2011.3918C16%207.96631%2014.5345%204.00412%2013.7833%203.31103ZM5.73891%2010.0005C5.06691%2010.0005%204.52145%209.37722%204.52145%208.60922C4.52145%207.84122%205.06618%207.21794%205.73891%207.21794C6.41164%207.21794%206.95636%207.84122%206.95636%208.60922C6.95636%209.37722%206.41164%2010.0005%205.73891%2010.0005ZM10.2611%2010.0005C9.58909%2010.0005%209.04364%209.37722%209.04364%208.60922C9.04364%207.84122%209.58836%207.21794%2010.2611%207.21794C10.9331%207.21794%2011.4785%207.84122%2011.4785%208.60922C11.4785%209.37722%2010.9331%2010.0005%2010.2611%2010.0005Z'%20/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0'%3e%3crect%20width='16'%20height='16'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", KL = "data:image/svg+xml,%3csvg%20width='120'%20height='120'%20viewBox='0%200%20120%20120'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M16%2027.9612L42.9822%200H95.6923C100.111%200%20103.692%203.58172%20103.692%208V112C103.692%20116.418%20100.111%20120%2095.6923%20120H24C19.5817%20120%2016%20116.418%2016%20112V27.9612Z'%20fill='url(%23paint0_linear_111_12912)'/%3e%3cpath%20opacity='0.66'%20d='M29.8457%2077.3846C29.8457%2075.4729%2031.3955%2073.9231%2033.3072%2073.9231H88.6919C90.6036%2073.9231%2092.1534%2075.4729%2092.1534%2077.3846C92.1534%2079.2964%2090.6036%2080.8462%2088.6919%2080.8462H33.3072C31.3955%2080.8462%2029.8457%2079.2964%2029.8457%2077.3846Z'%20fill='white'/%3e%3cpath%20opacity='0.66'%20d='M29.8457%2090.3077C29.8457%2088.3959%2031.3955%2086.8462%2033.3072%2086.8462H88.6919C90.6036%2086.8462%2092.1534%2088.3959%2092.1534%2090.3077C92.1534%2092.2195%2090.6036%2093.7692%2088.6919%2093.7692H33.3072C31.3955%2093.7692%2029.8457%2092.2195%2029.8457%2090.3077Z'%20fill='white'/%3e%3cpath%20opacity='0.66'%20d='M29.8457%20103.231C29.8457%20101.319%2031.3955%2099.7692%2033.3072%2099.7692H64.4611C66.3728%2099.7692%2067.9226%20101.319%2067.9226%20103.231C67.9226%20105.143%2066.3728%20106.692%2064.4611%20106.692H33.3072C31.3955%20106.692%2029.8457%20105.143%2029.8457%20103.231Z'%20fill='white'/%3e%3cpath%20opacity='0.82'%20d='M16%2027.6923L43.6923%200V19.6923C43.6923%2024.1106%2040.1106%2027.6923%2035.6923%2027.6923H16Z'%20fill='url(%23paint1_linear_111_12912)'/%3e%3ccircle%20opacity='0.66'%20cx='60.5'%20cy='43.5'%20r='19.5'%20fill='white'/%3e%3cpath%20d='M59.7969%2054V34H61.0781V54H59.7969ZM63.1953%2040.6016C63.1328%2039.9714%2062.8646%2039.4818%2062.3906%2039.1328C61.9167%2038.7839%2061.2734%2038.6094%2060.4609%2038.6094C59.9089%2038.6094%2059.4427%2038.6875%2059.0625%2038.8438C58.6823%2038.9948%2058.3906%2039.2057%2058.1875%2039.4766C57.9896%2039.7474%2057.8906%2040.0547%2057.8906%2040.3984C57.8802%2040.6849%2057.9401%2040.9349%2058.0703%2041.1484C58.2057%2041.362%2058.3906%2041.5469%2058.625%2041.7031C58.8594%2041.8542%2059.1302%2041.987%2059.4375%2042.1016C59.7448%2042.2109%2060.0729%2042.3047%2060.4219%2042.3828L61.8594%2042.7266C62.5573%2042.8828%2063.1979%2043.0911%2063.7812%2043.3516C64.3646%2043.612%2064.8698%2043.9323%2065.2969%2044.3125C65.724%2044.6927%2066.0547%2045.1406%2066.2891%2045.6562C66.5286%2046.1719%2066.651%2046.763%2066.6563%2047.4297C66.651%2048.4089%2066.401%2049.2578%2065.9062%2049.9766C65.4167%2050.6901%2064.7083%2051.2448%2063.7812%2051.6406C62.8594%2052.0312%2061.7474%2052.2266%2060.4453%2052.2266C59.1536%2052.2266%2058.0286%2052.0286%2057.0703%2051.6328C56.1172%2051.237%2055.3724%2050.651%2054.8359%2049.875C54.3047%2049.0938%2054.026%2048.1276%2054%2046.9766H57.2734C57.3099%2047.513%2057.4635%2047.9609%2057.7344%2048.3203C58.0104%2048.6745%2058.3776%2048.9427%2058.8359%2049.125C59.2995%2049.3021%2059.8229%2049.3906%2060.4062%2049.3906C60.9792%2049.3906%2061.4766%2049.3073%2061.8984%2049.1406C62.3255%2048.974%2062.6563%2048.7422%2062.8906%2048.4453C63.125%2048.1484%2063.2422%2047.8073%2063.2422%2047.4219C63.2422%2047.0625%2063.1354%2046.7604%2062.9219%2046.5156C62.7135%2046.2708%2062.4063%2046.0625%2062%2045.8906C61.599%2045.7188%2061.1068%2045.5625%2060.5234%2045.4219L58.7813%2044.9844C57.4323%2044.6562%2056.3672%2044.1432%2055.5859%2043.4453C54.8047%2042.7474%2054.4167%2041.8073%2054.4219%2040.625C54.4167%2039.6562%2054.6745%2038.8099%2055.1953%2038.0859C55.7214%2037.362%2056.4427%2036.7969%2057.3594%2036.3906C58.276%2035.9844%2059.3177%2035.7813%2060.4844%2035.7813C61.6719%2035.7813%2062.7083%2035.9844%2063.5938%2036.3906C64.4844%2036.7969%2065.1771%2037.362%2065.6719%2038.0859C66.1667%2038.8099%2066.4219%2039.6484%2066.4375%2040.6016H63.1953Z'%20fill='%23C6C9CD'/%3e%3cdefs%3e%3clinearGradient%20id='paint0_linear_111_12912'%20x1='59.8467'%20y1='113.749'%20x2='59.8467'%20y2='2.02065'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23DEE0E2'/%3e%3cstop%20offset='1'%20stop-color='%23EFEFEF'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint1_linear_111_12912'%20x1='29.8462'%20y1='-5.37093'%20x2='29.8462'%20y2='26.6472'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23DEE0E2'/%3e%3cstop%20offset='1'%20stop-color='%23B4B9BE'/%3e%3c/linearGradient%3e%3c/defs%3e%3c/svg%3e", qL = "data:image/svg+xml,%3csvg%20width='128'%20height='132'%20viewBox='0%200%20128%20132'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M0%2016C0%207.16344%207.16344%200%2016%200L112%200C120.837%200%20128%207.16344%20128%2016V116C128%20124.837%20120.837%20132%20112%20132H16C7.16344%20132%200%20124.837%200%20116L0%2016ZM10%2018C10%2013.5817%2013.5817%2010%2018%2010L110%2010C114.418%2010%20118%2013.5817%20118%2018V98C118%20102.418%20114.418%20106%20110%20106H18C13.5817%20106%2010%20102.418%2010%2098L10%2018ZM84.7688%2073.1945L77.0277%2083.243L56.8552%2054.5613C55.2801%2052.3218%2051.9713%2052.2911%2050.3549%2054.5009L24.6532%2089.6385C22.7202%2092.2811%2024.6075%2096%2027.8817%2096H75.3309H78.2964H100.059C103.344%2096%20105.229%2092.259%20103.273%2089.6191L91.1518%2073.2547C89.5714%2071.1212%2086.3891%2071.0912%2084.7688%2073.1945ZM90.5%2024C84.1487%2024%2079%2029.1487%2079%2035.5C79%2041.8513%2084.1487%2047%2090.5%2047C96.8513%2047%20102%2041.8513%20102%2035.5C102%2029.1487%2096.8513%2024%2090.5%2024Z'%20fill='%23F2F3F5'/%3e%3c/svg%3e", YL = "data:image/svg+xml,%3csvg%20width='32'%20height='32'%20viewBox='0%200%2032%2032'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3crect%20width='32'%20height='32'%20rx='2'%20fill='%23D2D3D9'/%3e%3cpath%20d='M6.52957%2014V6.72727H11.4301V7.99503H8.06721V9.72798H11.178V10.9957H8.06721V12.7322H11.4443V14H6.52957Z'%20fill='white'/%3e%3cpath%20d='M12.6526%2014V6.72727H15.5219C16.0712%206.72727%2016.5399%206.82552%2016.9282%207.02201C17.3188%207.21614%2017.6159%207.49195%2017.8195%207.84943C18.0255%208.20454%2018.1285%208.62239%2018.1285%209.10298C18.1285%209.58593%2018.0243%2010.0014%2017.816%2010.3494C17.6076%2010.6951%2017.3058%2010.9602%2016.9104%2011.1449C16.5174%2011.3295%2016.0416%2011.4219%2015.4829%2011.4219H13.5617V10.1861H15.2343C15.5279%2010.1861%2015.7717%2010.1458%2015.9658%2010.0653C16.16%209.98485%2016.3044%209.86411%2016.3991%209.70312C16.4961%209.54214%2016.5447%209.34209%2016.5447%209.10298C16.5447%208.8615%2016.4961%208.6579%2016.3991%208.49219C16.3044%208.32647%2016.1588%208.20099%2015.9623%208.11576C15.7681%208.02817%2015.5231%207.98437%2015.2272%207.98437H14.1903V14H12.6526ZM16.5802%2010.6903L18.3877%2014H16.6903L14.9218%2010.6903H16.5802Z'%20fill='white'/%3e%3cpath%20d='M25.632%209.27344H24.0766C24.0482%209.0722%2023.9902%208.89346%2023.9026%208.73721C23.815%208.5786%2023.7026%208.44365%2023.5653%208.33238C23.4279%208.22111%2023.2693%208.13589%2023.0894%208.0767C22.9118%208.01752%2022.7189%207.98792%2022.5106%207.98792C22.1342%207.98792%2021.8063%208.08144%2021.5269%208.26846C21.2476%208.45312%2021.0309%208.72301%2020.8771%209.07812C20.7232%209.43087%2020.6462%209.85937%2020.6462%2010.3636C20.6462%2010.8821%2020.7232%2011.3177%2020.8771%2011.6705C21.0333%2012.0232%2021.2511%2012.2895%2021.5305%2012.4695C21.8098%2012.6494%2022.133%2012.7393%2022.4999%2012.7393C22.7059%2012.7393%2022.8965%2012.7121%2023.0717%2012.6577C23.2492%2012.6032%2023.4066%2012.5239%2023.544%2012.4197C23.6813%2012.3132%2023.7949%2012.1842%2023.8849%2012.0327C23.9772%2011.8812%2024.0411%2011.7083%2024.0766%2011.5142L25.632%2011.5213C25.5918%2011.8551%2025.4912%2012.1771%2025.3302%2012.4872C25.1716%2012.795%2024.9573%2013.0708%2024.6874%2013.3146C24.4199%2013.5561%2024.1003%2013.7479%2023.7286%2013.8899C23.3593%2014.0296%2022.9414%2014.0994%2022.4751%2014.0994C21.8264%2014.0994%2021.2464%2013.9526%2020.735%2013.6591C20.226%2013.3655%2019.8235%2012.9406%2019.5276%2012.3842C19.2341%2011.8279%2019.0873%2011.1544%2019.0873%2010.3636C19.0873%209.57055%2019.2364%208.89583%2019.5347%208.33949C19.833%207.78314%2020.2378%207.35937%2020.7492%207.06818C21.2606%206.77462%2021.8359%206.62784%2022.4751%206.62784C22.8965%206.62784%2023.2871%206.68702%2023.6469%206.8054C24.0092%206.92377%2024.3299%207.09659%2024.6093%207.32386C24.8887%207.54877%2025.1159%207.82457%2025.2911%208.15128C25.4687%208.47798%2025.5823%208.85203%2025.632%209.27344Z'%20fill='white'/%3e%3cpath%20d='M9.9977%2026V24.892L12.5865%2022.495C12.8066%2022.282%2012.9913%2022.0902%2013.1405%2021.9197C13.292%2021.7493%2013.4068%2021.5824%2013.4849%2021.419C13.563%2021.2533%2013.6021%2021.0746%2013.6021%2020.8828C13.6021%2020.6697%2013.5536%2020.4863%2013.4565%2020.3324C13.3594%2020.1761%2013.2269%2020.0566%2013.0588%2019.9737C12.8907%2019.8885%2012.7001%2019.8459%2012.487%2019.8459C12.2645%2019.8459%2012.0704%2019.8909%2011.9047%2019.9808C11.7389%2020.0708%2011.6111%2020.1998%2011.5211%2020.3679C11.4312%2020.536%2011.3862%2020.736%2011.3862%2020.968H9.92668C9.92668%2020.4922%2010.0344%2020.0791%2010.2498%2019.7287C10.4653%2019.3783%2010.7671%2019.1072%2011.1554%2018.9155C11.5436%2018.7237%2011.9911%2018.6278%2012.4977%2018.6278C13.0185%2018.6278%2013.4719%2018.7202%2013.8578%2018.9048C14.246%2019.0871%2014.5479%2019.3404%2014.7633%2019.6648C14.9788%2019.9891%2015.0865%2020.3608%2015.0865%2020.7798C15.0865%2021.0544%2015.032%2021.3255%2014.9231%2021.593C14.8166%2021.8606%2014.626%2022.1577%2014.3514%2022.4844C14.0768%2022.8087%2013.6897%2023.1982%2013.1902%2023.6527L12.1284%2024.6932V24.7429H15.1824V26H9.9977Z'%20fill='white'/%3e%3cpath%20d='M19.1481%2026.1598C18.5373%2026.1574%2018.0117%2026.0071%2017.5714%2025.7088C17.1334%2025.4105%2016.7961%2024.9785%2016.5593%2024.4126C16.3249%2023.8468%2016.2089%2023.1662%2016.2113%2022.3707C16.2113%2021.5777%2016.3285%2020.9017%2016.5629%2020.343C16.7996%2019.7843%2017.137%2019.3594%2017.5749%2019.0682C18.0153%2018.7746%2018.5397%2018.6278%2019.1481%2018.6278C19.7565%2018.6278%2020.2797%2018.7746%2020.7177%2019.0682C21.158%2019.3617%2021.4966%2019.7879%2021.7333%2020.3466C21.9701%2020.9029%2022.0872%2021.5777%2022.0849%2022.3707C22.0849%2023.1686%2021.9665%2023.8504%2021.7298%2024.4162C21.4954%2024.982%2021.1592%2025.4141%2020.7212%2025.7124C20.2833%2026.0107%2019.7589%2026.1598%2019.1481%2026.1598ZM19.1481%2024.8849C19.5648%2024.8849%2019.8974%2024.6754%2020.146%2024.2564C20.3945%2023.8374%2020.5176%2023.2088%2020.5153%2022.3707C20.5153%2021.8191%2020.4585%2021.3598%2020.3448%2020.9929C20.2336%2020.6259%2020.0749%2020.3501%2019.869%2020.1655C19.6654%2019.9808%2019.4251%2019.8885%2019.1481%2019.8885C18.7338%2019.8885%2018.4024%2020.0956%2018.1538%2020.5099C17.9052%2020.9242%2017.7797%2021.5445%2017.7774%2022.3707C17.7774%2022.9294%2017.833%2023.3958%2017.9443%2023.7699C18.0579%2024.1416%2018.2177%2024.4209%2018.4237%2024.608C18.6296%2024.7926%2018.8711%2024.8849%2019.1481%2024.8849Z'%20fill='white'/%3e%3c/svg%3e", rr = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20clip-path='url(%23clip0)'%3e%3cpath%20fill-rule='evenodd'%20d='M10.4995%202.43824L15.5942%2011.1476C16.1244%2012.0438%2016.1358%2013.1548%2015.6242%2014.0618C15.1119%2014.9698%2014.1545%2015.5337%2013.1002%2015.544L2.89104%2015.5439C1.84761%2015.5354%200.888332%2014.9698%200.376015%2014.061C-0.135877%2013.1529%20-0.123921%2012.0394%200.404559%2011.1508L5.50114%202.43828C6.01898%201.54687%206.97263%200.998795%208.00371%201C9.03469%201.00121%209.988%201.55155%2010.4995%202.43824ZM8.73038%205.36255H7.27539V10.4534H8.73038V5.36255ZM8.72819%2011.9077C8.72819%2012.3093%208.40248%2012.6349%208.00069%2012.6349C7.5989%2012.6349%207.27319%2012.3093%207.27319%2011.9077C7.27319%2011.506%207.5989%2011.1804%208.00069%2011.1804C8.40248%2011.1804%208.72819%2011.506%208.72819%2011.9077Z'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0'%3e%3crect%20width='16'%20height='16'%20fill='white'%20transform='translate(16%2016)%20rotate(-180)'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", Zd = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20clip-path='url(%23clip0)'%3e%3cpath%20d='M8%200C3.58182%200%200%203.58182%200%208C0%2012.0109%202.95455%2015.3225%206.80436%2015.9011V10.1204H4.82509V8.01746H6.80436V6.61818C6.80436%204.30146%207.93309%203.28436%209.85855%203.28436C10.7807%203.28436%2011.2684%203.35273%2011.4993%203.384V5.21964H10.1858C9.36836%205.21964%209.08291%205.99455%209.08291%206.868V8.01746H11.4785L11.1535%2010.1204H9.08291V15.9182C12.9876%2015.3884%2016%2012.0498%2016%208C16%203.58182%2012.4182%200%208%200Z'%20/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0'%3e%3crect%20width='16'%20height='16'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", XL = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20clip-path='url(%23clip0_808_32960)'%3e%3cpath%20d='M8.4%200V4.8C8.4%205.68366%209.11634%206.4%2010%206.4H14.8V14.4C14.8%2015.2837%2014.0837%2016%2013.2%2016H3.6C2.71634%2016%202%2015.2837%202%2014.4V1.6C2%200.716345%202.71634%200%203.6%200H8.4Z'%20fill='%230021A5'/%3e%3cpath%20d='M9.6%200.4V4.8C9.6%205.02091%209.77909%205.2%2010%205.2H14.4L9.6%200.4Z'%20fill='%230021A5'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0_808_32960'%3e%3crect%20width='16'%20height='16'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", zd = "data:image/svg+xml,%3csvg%20width='32'%20height='32'%20viewBox='0%200%2032%2032'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3crect%20width='32'%20height='32'%20rx='2'%20fill='%23D2D3D9'/%3e%3cpath%20d='M15.8571%206V12C15.8571%2013.1046%2016.7366%2014%2017.8214%2014H23.7143V24C23.7143%2025.1046%2022.8348%2026%2021.75%2026H9.96429C8.87944%2026%208%2025.1046%208%2024V8C8%206.89543%208.87944%206%209.96429%206H15.8571Z'%20fill='white'/%3e%3cpath%20d='M17.3304%206.5V12C17.3304%2012.2761%2017.5502%2012.5%2017.8214%2012.5H23.2232L17.3304%206.5Z'%20fill='white'/%3e%3c/svg%3e", Gd = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20clip-path='url(%23clip0)'%3e%3cpath%20d='M8%200C3.58267%200%200%203.67255%200%208.20224C0%2011.8263%202.292%2014.9007%205.47133%2015.9855C5.87067%2016.0614%206%2015.8071%206%2015.5911V14.0641C3.77467%2014.5603%203.31133%2013.0962%203.31133%2013.0962C2.94733%2012.1482%202.42267%2011.896%202.42267%2011.896C1.69667%2011.3868%202.478%2011.3977%202.478%2011.3977C3.28133%2011.4551%203.704%2012.2432%203.704%2012.2432C4.41733%2013.4968%205.57533%2013.1345%206.032%2012.9247C6.10333%2012.395%206.31067%2012.0327%206.54%2011.8283C4.76333%2011.6198%202.89533%2010.9165%202.89533%207.77436C2.89533%206.87826%203.208%206.1469%203.71933%205.57274C3.63667%205.36563%203.36267%204.53106%203.79733%203.40188C3.79733%203.40188%204.46933%203.18179%205.998%204.24261C6.636%204.06079%207.32%203.96989%208%203.96647C8.68%203.96989%209.36467%204.06079%2010.004%204.24261C11.5313%203.18179%2012.202%203.40188%2012.202%203.40188C12.6373%204.53174%2012.3633%205.36632%2012.2807%205.57274C12.794%206.1469%2013.104%206.87895%2013.104%207.77436C13.104%2010.9247%2011.2327%2011.6185%209.45133%2011.8215C9.738%2012.0758%2010%2012.5747%2010%2013.3403V15.5911C10%2015.8091%2010.128%2016.0655%2010.534%2015.9848C13.7107%2014.8987%2016%2011.8249%2016%208.20224C16%203.67255%2012.418%200%208%200Z'%20/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0'%3e%3crect%20width='16'%20height='16'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", QL = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20clip-path='url(%23clip0_6539_810)'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M8%20-7.62939e-05C12.4183%20-7.62939e-05%2016%203.58165%2016%207.99992C16%2012.4182%2012.4183%2015.9999%208%2015.9999C3.58172%2015.9999%200%2012.4182%200%207.99992C0%203.58165%203.58172%20-7.62939e-05%208%20-7.62939e-05ZM14.488%208.87015C13.717%209.27118%2012.7015%209.60652%2011.5485%209.83773C11.3846%2011.5118%2010.997%2012.9896%2010.4331%2014.0781C12.5851%2013.2159%2014.1726%2011.2439%2014.488%208.87015ZM10.1718%208.5851C10.1783%208.39244%2010.1817%208.19724%2010.1817%207.99984C10.1817%204.35183%209.02275%201.45438%207.99991%201.45438C6.97708%201.45438%205.81809%204.35183%205.81809%207.99984C5.81809%208.2086%205.82189%208.4149%205.82924%208.61834C6.51149%208.68967%207.24049%208.72728%207.99994%208.72728C8.7476%208.72728%209.48118%208.67454%2010.1718%208.5851ZM11.6336%208.33026C11.6354%208.22067%2011.6364%208.11054%2011.6364%207.99992C11.6364%205.57979%2011.1959%203.39426%2010.433%201.92153C12.5975%202.78877%2014.1911%204.77869%2014.4934%207.17101C14.1512%207.55514%2013.0717%208.01144%2011.6336%208.33026ZM5.94823%2010.0926C6.60067%2010.1514%207.28785%2010.1818%207.99994%2010.1818C8.70052%2010.1818%209.39078%2010.1421%2010.0546%2010.0685C9.72657%2012.6848%208.81953%2014.5453%207.99991%2014.5453C7.18282%2014.5453%206.27883%2012.6962%205.94823%2010.0926ZM4.36768%208.40017C3.95023%208.3169%203.56117%208.21884%203.20594%208.10728C2.30375%207.82397%201.71418%207.47672%201.50219%207.20534C1.79352%204.79765%203.39205%202.79278%205.56703%201.92144C4.80408%203.39417%204.36364%205.57973%204.36364%207.99992C4.36364%208.13409%204.36499%208.26753%204.36768%208.40017ZM4.45756%209.8988C4.62486%2011.5478%205.00994%2013.0029%205.56691%2014.0782C3.45219%2013.2309%201.88244%2011.3121%201.52937%208.9933C2.28827%209.38858%203.28968%209.6958%204.45756%209.8988Z'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0_6539_810'%3e%3crect%20width='16'%20height='16'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", Ud = "data:image/svg+xml,%3csvg%20width='19'%20height='18'%20viewBox='0%200%2019%2018'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M5.90629%204.15942L6.3825%202.21968C6.59237%201.3617%207.45803%200.836303%208.31601%201.04617C9.10249%201.23855%209.60951%201.98198%209.5269%202.76541L9.48952%202.97968L9.19874%204.15942H12.3291L12.7701%202.24253C12.9509%201.45331%2013.6868%200.935429%2014.4714%201.00653L14.6862%201.04076C15.4754%201.22157%2015.9933%201.95748%2015.9222%202.74204L15.888%202.95683L15.6109%204.15942L16.4128%204.15972C17.2224%204.15972%2017.8916%204.76139%2017.9975%205.54202L18.0121%205.75903C18.0121%206.5687%2017.4104%207.23784%2016.6298%207.34374L16.4128%207.35834L14.8774%207.35804L14.1033%2010.74L15.3757%2010.742C16.1853%2010.742%2016.8545%2011.3437%2016.9604%2012.1243L16.975%2012.3414C16.975%2013.151%2016.3733%2013.8202%2015.5927%2013.9261L15.3757%2013.9407L13.3697%2013.9387L12.9553%2015.7575C12.7745%2016.5467%2012.0386%2017.0646%2011.2541%2016.9935L11.0393%2016.9592C10.25%2016.7784%209.73216%2016.0425%209.80326%2015.258L9.83749%2015.0432L10.088%2013.9387H6.80617L6.35836%2015.7803C6.16598%2016.5668%205.42256%2017.0738%204.63912%2016.9912L4.42485%2016.9538C3.63837%2016.7614%203.13135%2016.018%203.21396%2015.2346L3.25135%2015.0203L3.51372%2013.9387L2.59919%2013.9407C1.78952%2013.9407%201.12038%2013.339%201.01448%2012.5584L0.999878%2012.3414C0.999878%2011.5317%201.60155%2010.8625%202.38217%2010.7566L2.59919%2010.742L4.29632%2010.74L5.1237%207.35804L3.62463%207.35834C2.81496%207.35834%202.14582%206.75667%202.03992%205.97605L2.02532%205.75903C2.02532%204.94936%202.62699%204.28022%203.40762%204.17432L3.62463%204.15972L5.90629%204.15942ZM11.5957%207.35805H8.41626L7.58888%2010.7401H10.8216L11.5957%207.35805Z'%20fill='white'/%3e%3cpath%20d='M6.3825%202.21968L6.86808%202.33889L6.86818%202.33848L6.3825%202.21968ZM5.90629%204.15942L5.90636%204.65942L6.2984%204.65937L6.39187%204.27863L5.90629%204.15942ZM8.31601%201.04617L8.43481%200.560492L8.43481%200.560492L8.31601%201.04617ZM9.5269%202.76541L10.0195%202.85135L10.0224%202.83468L10.0241%202.81785L9.5269%202.76541ZM9.48952%202.97968L9.97499%203.09934L9.97911%203.0826L9.98208%203.06562L9.48952%202.97968ZM9.19874%204.15942L8.71327%204.03977L8.56054%204.65942H9.19874V4.15942ZM12.3291%204.15942V4.65942H12.7271L12.8164%204.27153L12.3291%204.15942ZM12.7701%202.24253L13.2574%202.35463L13.2575%202.35419L12.7701%202.24253ZM14.4714%201.00653L14.5501%200.512759L14.5334%200.510095L14.5165%200.508568L14.4714%201.00653ZM14.6862%201.04076L14.7979%200.553386L14.7815%200.549634L14.7649%200.54699L14.6862%201.04076ZM15.9222%202.74204L16.416%202.82073L16.4186%202.80401L16.4202%202.78716L15.9222%202.74204ZM15.888%202.95683L16.3752%203.06909L16.3791%203.05242L16.3817%203.03552L15.888%202.95683ZM15.6109%204.15942L15.1237%204.04717L14.9827%204.65919L15.6107%204.65942L15.6109%204.15942ZM16.4128%204.15972L16.4126%204.65972H16.4128V4.15972ZM17.9975%205.54202L18.4964%205.50846L18.4952%205.49157L18.4929%205.4748L17.9975%205.54202ZM18.0121%205.75903H18.5121V5.74223L18.511%205.72548L18.0121%205.75903ZM16.6298%207.34374L16.6634%207.84261L16.6802%207.84148L16.697%207.8392L16.6298%207.34374ZM16.4128%207.35834L16.4127%207.85834L16.4295%207.85834L16.4463%207.85721L16.4128%207.35834ZM14.8774%207.35804L14.8775%206.85804L14.4789%206.85797L14.39%207.24649L14.8774%207.35804ZM14.1033%2010.74L13.6159%2010.6285L13.4761%2011.2391L14.1025%2011.24L14.1033%2010.74ZM15.3757%2010.742L15.3749%2011.242H15.3757V10.742ZM16.9604%2012.1243L17.4592%2012.0908L17.4581%2012.0739L17.4558%2012.0571L16.9604%2012.1243ZM16.975%2012.3414H17.475V12.3246L17.4738%2012.3078L16.975%2012.3414ZM15.5927%2013.9261L15.6262%2014.4249L15.6431%2014.4238L15.6599%2014.4215L15.5927%2013.9261ZM15.3757%2013.9407L15.3752%2014.4407L15.3922%2014.4407L15.4092%2014.4395L15.3757%2013.9407ZM13.3697%2013.9387L13.3702%2013.4387L12.9709%2013.4383L12.8822%2013.8276L13.3697%2013.9387ZM12.9553%2015.7575L13.4427%2015.8691L13.4428%2015.8685L12.9553%2015.7575ZM11.2541%2016.9935L11.1754%2017.4872L11.1921%2017.4899L11.2089%2017.4914L11.2541%2016.9935ZM11.0393%2016.9592L10.9276%2017.4466L10.944%2017.4504L10.9606%2017.453L11.0393%2016.9592ZM9.80326%2015.258L9.30949%2015.1793L9.30682%2015.196L9.3053%2015.2128L9.80326%2015.258ZM9.83749%2015.0432L9.34987%2014.9326L9.34628%2014.9484L9.34372%2014.9645L9.83749%2015.0432ZM10.088%2013.9387L10.5756%2014.0492L10.714%2013.4387H10.088V13.9387ZM6.80617%2013.9387V13.4387H6.41318L6.32033%2013.8205L6.80617%2013.9387ZM6.35836%2015.7803L6.84404%2015.8991L6.84421%2015.8985L6.35836%2015.7803ZM4.63912%2016.9912L4.55319%2017.4838L4.56986%2017.4867L4.58669%2017.4885L4.63912%2016.9912ZM4.42485%2016.9538L4.30605%2017.4395L4.32237%2017.4435L4.33892%2017.4464L4.42485%2016.9538ZM3.21396%2015.2346L2.7214%2015.1487L2.71849%2015.1653L2.71672%2015.1822L3.21396%2015.2346ZM3.25135%2015.0203L2.76544%2014.9025L2.76159%2014.9183L2.75879%2014.9344L3.25135%2015.0203ZM3.51372%2013.9387L3.99963%2014.0565L4.14985%2013.4373L3.51263%2013.4387L3.51372%2013.9387ZM2.59919%2013.9407L2.59919%2014.4407L2.60028%2014.4407L2.59919%2013.9407ZM1.01448%2012.5584L0.515605%2012.5919L0.516741%2012.6088L0.519016%2012.6256L1.01448%2012.5584ZM0.999878%2012.3414H0.499878V12.3582L0.501006%2012.3749L0.999878%2012.3414ZM2.38217%2010.7566L2.34862%2010.2578L2.33173%2010.2589L2.31496%2010.2612L2.38217%2010.7566ZM2.59919%2010.742L2.5986%2010.242L2.5821%2010.2421L2.56563%2010.2432L2.59919%2010.742ZM4.29632%2010.74L4.29691%2011.24L4.68886%2011.2396L4.782%2010.8589L4.29632%2010.74ZM5.1237%207.35804L5.60937%207.47686L5.76079%206.85792L5.1236%206.85804L5.1237%207.35804ZM3.62463%207.35834L3.62463%207.85834L3.62473%207.85834L3.62463%207.35834ZM2.03992%205.97605L1.54105%206.00961L1.54219%206.0265L1.54446%206.04327L2.03992%205.97605ZM2.02532%205.75903H1.52532V5.77583L1.52645%205.79259L2.02532%205.75903ZM3.40762%204.17432L3.37405%203.67545L3.35717%203.67659L3.3404%203.67886L3.40762%204.17432ZM3.62463%204.15972L3.62457%203.65972L3.6078%203.65972L3.59107%203.66085L3.62463%204.15972ZM8.41626%207.35805V6.85805H8.02384L7.93058%207.23923L8.41626%207.35805ZM11.5957%207.35805L12.0831%207.4696L12.2231%206.85805H11.5957V7.35805ZM7.58888%2010.7401L7.10321%2010.6212L6.95182%2011.2401H7.58888V10.7401ZM10.8216%2010.7401V11.2401H11.2201L11.309%2010.8516L10.8216%2010.7401ZM5.89692%202.10047L5.42071%204.04021L6.39187%204.27863L6.86808%202.33889L5.89692%202.10047ZM8.43481%200.560492C7.3086%200.28501%206.1723%200.974664%205.89682%202.10088L6.86818%202.33848C7.01244%201.74874%207.60746%201.3876%208.19721%201.53185L8.43481%200.560492ZM10.0241%202.81785C10.1326%201.789%209.46757%200.813115%208.43481%200.560492L8.19721%201.53185C8.73741%201.66399%209.08639%202.17497%209.02966%202.71298L10.0241%202.81785ZM9.98208%203.06562L10.0195%202.85135L9.03434%202.67948L8.99696%202.89375L9.98208%203.06562ZM9.68421%204.27908L9.97499%203.09934L9.00405%202.86003L8.71327%204.03977L9.68421%204.27908ZM12.3291%203.65942H9.19874V4.65942H12.3291V3.65942ZM12.2829%202.13043L11.8418%204.04732L12.8164%204.27153L13.2574%202.35463L12.2829%202.13043ZM14.5165%200.508568C13.4862%200.415197%2012.5202%201.09452%2012.2828%202.13087L13.2575%202.35419C13.3817%201.8121%2013.8875%201.45566%2014.4263%201.50449L14.5165%200.508568ZM14.7649%200.54699L14.5501%200.512759L14.3927%201.5003L14.6075%201.53453L14.7649%200.54699ZM16.4202%202.78716C16.5135%201.75683%2015.8342%200.790818%2014.7979%200.553386L14.5745%201.52813C15.1166%201.65232%2015.4731%202.15812%2015.4242%202.69691L16.4202%202.78716ZM16.3817%203.03552L16.416%202.82073L15.4284%202.66335L15.3942%202.87814L16.3817%203.03552ZM16.0981%204.27168L16.3752%203.06909L15.4007%202.84458L15.1237%204.04717L16.0981%204.27168ZM16.413%203.65972L15.6111%203.65942L15.6107%204.65942L16.4126%204.65972L16.413%203.65972ZM18.4929%205.4748C18.3539%204.44963%2017.476%203.65972%2016.4128%203.65972V4.65972C16.9689%204.65972%2017.4293%205.07314%2017.502%205.60923L18.4929%205.4748ZM18.511%205.72548L18.4964%205.50846L17.4986%205.57557L17.5132%205.79259L18.511%205.72548ZM16.697%207.8392C17.7222%207.70013%2018.5121%206.82224%2018.5121%205.75903H17.5121C17.5121%206.31516%2017.0987%206.77555%2016.5626%206.84828L16.697%207.8392ZM16.4463%207.85721L16.6634%207.84261L16.5962%206.84487L16.3792%206.85947L16.4463%207.85721ZM14.8773%207.85804L16.4127%207.85834L16.4129%206.85834L14.8775%206.85804L14.8773%207.85804ZM14.5907%2010.8516L15.3648%207.4696L14.39%207.24649L13.6159%2010.6285L14.5907%2010.8516ZM15.3764%2010.242L14.1041%2010.2401L14.1025%2011.24L15.3749%2011.242L15.3764%2010.242ZM17.4558%2012.0571C17.3167%2011.032%2016.4389%2010.242%2015.3757%2010.242V11.242C15.9318%2011.242%2016.3922%2011.6555%2016.4649%2012.1916L17.4558%2012.0571ZM17.4738%2012.3078L17.4592%2012.0908L16.4615%2012.1579L16.4761%2012.3749L17.4738%2012.3078ZM15.6599%2014.4215C16.685%2014.2825%2017.475%2013.4046%2017.475%2012.3414H16.475C16.475%2012.8975%2016.0615%2013.3579%2015.5255%2013.4306L15.6599%2014.4215ZM15.4092%2014.4395L15.6262%2014.4249L15.5591%2013.4272L15.3421%2013.4418L15.4092%2014.4395ZM13.3692%2014.4387L15.3752%2014.4407L15.3761%2013.4407L13.3702%2013.4387L13.3692%2014.4387ZM13.4428%2015.8685L13.8572%2014.0497L12.8822%2013.8276L12.4678%2015.6464L13.4428%2015.8685ZM11.2089%2017.4914C12.2393%2017.5848%2013.2053%2016.9055%2013.4427%2015.8691L12.468%2015.6458C12.3438%2016.1879%2011.838%2016.5443%2011.2992%2016.4955L11.2089%2017.4914ZM10.9606%2017.453L11.1754%2017.4872L11.3328%2016.4997L11.118%2016.4655L10.9606%2017.453ZM9.3053%2015.2128C9.21192%2016.2432%209.89124%2017.2092%2010.9276%2017.4466L11.1509%2016.4719C10.6088%2016.3477%2010.2524%2015.8419%2010.3012%2015.3031L9.3053%2015.2128ZM9.34372%2014.9645L9.30949%2015.1793L10.297%2015.3367L10.3313%2015.1219L9.34372%2014.9645ZM9.60033%2013.8281L9.34987%2014.9326L10.3251%2015.1537L10.5756%2014.0492L9.60033%2013.8281ZM6.80617%2014.4387H10.088V13.4387H6.80617V14.4387ZM6.84421%2015.8985L7.29201%2014.0568L6.32033%2013.8205L5.87252%2015.6622L6.84421%2015.8985ZM4.58669%2017.4885C5.61554%2017.5969%206.59142%2016.9319%206.84404%2015.8991L5.87268%2015.6615C5.74054%2016.2017%205.22957%2016.5507%204.69156%2016.494L4.58669%2017.4885ZM4.33892%2017.4464L4.55319%2017.4838L4.72506%2016.4986L4.51079%2016.4613L4.33892%2017.4464ZM2.71672%2015.1822C2.60823%2016.211%203.27329%2017.1869%204.30605%2017.4395L4.54365%2016.4681C4.00345%2016.336%203.65447%2015.825%203.71121%2015.287L2.71672%2015.1822ZM2.75879%2014.9344L2.7214%2015.1487L3.70652%2015.3205L3.74391%2015.1063L2.75879%2014.9344ZM3.02782%2013.8208L2.76544%2014.9025L3.73725%2015.1382L3.99963%2014.0565L3.02782%2013.8208ZM2.60028%2014.4407L3.51482%2014.4387L3.51263%2013.4387L2.5981%2013.4407L2.60028%2014.4407ZM0.519016%2012.6256C0.658092%2013.6507%201.53598%2014.4407%202.59919%2014.4407V13.4407C2.04306%2013.4407%201.58267%2013.0272%201.50994%2012.4912L0.519016%2012.6256ZM0.501006%2012.3749L0.515605%2012.5919L1.51335%2012.5248L1.49875%2012.3078L0.501006%2012.3749ZM2.31496%2010.2612C1.28979%2010.4003%200.499878%2011.2781%200.499878%2012.3414H1.49988C1.49988%2011.7852%201.9133%2011.3248%202.44939%2011.2521L2.31496%2010.2612ZM2.56563%2010.2432L2.34862%2010.2578L2.41573%2011.2555L2.63274%2011.2409L2.56563%2010.2432ZM4.29573%2010.24L2.5986%2010.242L2.59978%2011.242L4.29691%2011.24L4.29573%2010.24ZM4.63802%207.23923L3.81064%2010.6212L4.782%2010.8589L5.60937%207.47686L4.63802%207.23923ZM3.62473%207.85834L5.1238%207.85804L5.1236%206.85804L3.62453%206.85834L3.62473%207.85834ZM1.54446%206.04327C1.68354%207.06843%202.56143%207.85834%203.62463%207.85834V6.85834C3.0685%206.85834%202.60811%206.44492%202.53538%205.90884L1.54446%206.04327ZM1.52645%205.79259L1.54105%206.00961L2.53879%205.94249L2.52419%205.72547L1.52645%205.79259ZM3.3404%203.67886C2.31524%203.81794%201.52532%204.69582%201.52532%205.75903H2.52532C2.52532%205.2029%202.93874%204.74251%203.47483%204.66978L3.3404%203.67886ZM3.59107%203.66085L3.37405%203.67545L3.44118%204.67319L3.6582%204.65859L3.59107%203.66085ZM5.90623%203.65942L3.62457%203.65972L3.6247%204.65972L5.90636%204.65942L5.90623%203.65942ZM8.41626%207.85805H11.5957V6.85805H8.41626V7.85805ZM8.07456%2010.8589L8.90194%207.47687L7.93058%207.23923L7.10321%2010.6212L8.07456%2010.8589ZM10.8216%2010.2401H7.58888V11.2401H10.8216V10.2401ZM11.1083%207.2465L10.3342%2010.6285L11.309%2010.8516L12.0831%207.4696L11.1083%207.2465Z'%20fill='%23DFE1E4'/%3e%3c/svg%3e", JL = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M4.5%202.75C4.5%203.7165%203.7165%204.5%202.75%204.5C1.7835%204.5%201%203.7165%201%202.75C1%201.7835%201.7835%201%202.75%201C3.7165%201%204.5%201.7835%204.5%202.75ZM4.5%208C4.5%208.9665%203.7165%209.75%202.75%209.75C1.7835%209.75%201%208.9665%201%208C1%207.0335%201.7835%206.25%202.75%206.25C3.7165%206.25%204.5%207.0335%204.5%208ZM2.75%2015C3.7165%2015%204.5%2014.2165%204.5%2013.25C4.5%2012.2835%203.7165%2011.5%202.75%2011.5C1.7835%2011.5%201%2012.2835%201%2013.25C1%2014.2165%201.7835%2015%202.75%2015ZM9.75%202.75C9.75%203.7165%208.9665%204.5%208%204.5C7.0335%204.5%206.25%203.7165%206.25%202.75C6.25%201.7835%207.0335%201%208%201C8.9665%201%209.75%201.7835%209.75%202.75ZM8%209.75C8.9665%209.75%209.75%208.9665%209.75%208C9.75%207.0335%208.9665%206.25%208%206.25C7.0335%206.25%206.25%207.0335%206.25%208C6.25%208.9665%207.0335%209.75%208%209.75ZM9.75%2013.25C9.75%2014.2165%208.9665%2015%208%2015C7.0335%2015%206.25%2014.2165%206.25%2013.25C6.25%2012.2835%207.0335%2011.5%208%2011.5C8.9665%2011.5%209.75%2012.2835%209.75%2013.25ZM13.25%204.5C14.2165%204.5%2015%203.7165%2015%202.75C15%201.7835%2014.2165%201%2013.25%201C12.2835%201%2011.5%201.7835%2011.5%202.75C11.5%203.7165%2012.2835%204.5%2013.25%204.5ZM15%208C15%208.9665%2014.2165%209.75%2013.25%209.75C12.2835%209.75%2011.5%208.9665%2011.5%208C11.5%207.0335%2012.2835%206.25%2013.25%206.25C14.2165%206.25%2015%207.0335%2015%208ZM13.25%2015C14.2165%2015%2015%2014.2165%2015%2013.25C15%2012.2835%2014.2165%2011.5%2013.25%2011.5C12.2835%2011.5%2011.5%2012.2835%2011.5%2013.25C11.5%2014.2165%2012.2835%2015%2013.25%2015Z'%20fill='%23BABBBF'/%3e%3c/svg%3e", eS = "data:image/svg+xml,%3csvg%20width='14'%20height='13'%20viewBox='0%200%2014%2013'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M7.54319%201.85467L6.99604%202.40301L6.44721%201.85417C5.04783%200.454793%202.77899%200.454793%201.37961%201.85417C-0.019767%203.25355%20-0.0197674%205.52239%201.37961%206.92177L6.64319%2012.1853C6.83845%2012.3806%207.15503%2012.3806%207.3503%2012.1853L12.6179%206.9208C14.0142%205.51678%2014.0166%203.2543%2012.617%201.85467C11.215%200.452742%208.94512%200.452744%207.54319%201.85467Z'%20fill='%230021A5'/%3e%3c/svg%3e", jd = "data:image/svg+xml,%3csvg%20width='17'%20height='16'%20viewBox='0%200%2017%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20clip-path='url(%23clip0_1979_107)'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M0.5%208C0.5%2012.4183%204.08172%2016%208.5%2016C12.9183%2016%2016.5%2012.4183%2016.5%208C16.5%203.58172%2012.9183%200%208.5%200C4.08172%200%200.5%203.58172%200.5%208ZM8.49705%203.91047C8.89884%203.91047%209.22455%204.23608%209.22455%204.63773C9.22455%205.03939%208.89884%205.36499%208.49705%205.36499C8.09527%205.36499%207.76956%205.03939%207.76956%204.63773C7.76956%204.23608%208.09527%203.91047%208.49705%203.91047ZM7.77175%2012H9.22675L9.22675%206.90919H7.77175L7.77175%2012Z'%20fill='%237490FF'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0_1979_107'%3e%3crect%20width='16'%20height='16'%20fill='white'%20transform='translate(0.5)'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", Kd = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='ic-info-important'%20clip-path='url(%23clip0_2276_37408)'%3e%3cpath%20id='Exclude'%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M0%208C0%2012.4183%203.58172%2016%208%2016C12.4183%2016%2016%2012.4183%2016%208C16%203.58172%2012.4183%200%208%200C3.58172%200%200%203.58172%200%208ZM8.72455%203.91047L7.26956%203.91047V9.00128H8.72455L8.72455%203.91047ZM7.99925%2012C7.59746%2012%207.27175%2011.6744%207.27175%2011.2727C7.27175%2010.8711%207.59746%2010.5455%207.99925%2010.5455C8.40103%2010.5455%208.72675%2010.8711%208.72675%2011.2727C8.72675%2011.6744%208.40103%2012%207.99925%2012Z'%20fill='%2384868C'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0_2276_37408'%3e%3crect%20width='16'%20height='16'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", qd = "data:image/svg+xml,%3csvg%20width='17'%20height='16'%20viewBox='0%200%2017%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M2.9%208C2.9%204.90721%205.40721%202.4%208.5%202.4C11.5928%202.4%2014.1%204.9072%2014.1%208C14.1%2011.0928%2011.5928%2013.6%208.5%2013.6C5.40721%2013.6%202.9%2011.0928%202.9%208ZM1.5%208C1.5%204.13401%204.63401%201%208.5%201C12.366%201%2015.5%204.13401%2015.5%208C15.5%2011.866%2012.366%2015%208.5%2015C4.63401%2015%201.5%2011.866%201.5%208ZM9.22437%2012.0896L7.76937%2012.0896L7.76937%206.99879H9.22437L9.22437%2012.0896ZM8.49906%204.00007C8.09728%204.00007%207.77157%204.32568%207.77157%204.72733C7.77157%205.12899%208.09728%205.45459%208.49906%205.45459C8.90085%205.45459%209.22656%205.12899%209.22656%204.72733C9.22656%204.32568%208.90085%204.00007%208.49906%204.00007Z'/%3e%3c/svg%3e", tS = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20clip-path='url(%23clip0_5849_32677)'%3e%3cpath%20d='M15.3137%2015.3137C14.9232%2015.7042%2014.29%2015.7042%2013.8995%2015.3137L13.1924%2014.6066L12.4853%2015.3137C12.0948%2015.7042%2011.4616%2015.7042%2011.0711%2015.3137C10.7084%2014.9511%2010.6825%2014.3792%2010.9934%2013.9867L11.0711%2013.8995L11.7782%2013.1924L11.0711%2012.4853L9.65685%2013.8995C9.26633%2014.29%208.63316%2014.29%208.24264%2013.8995C7.88001%2013.5369%207.85411%2012.965%208.16493%2012.5725L8.24264%2012.4853L9.65685%2011.0711L6.12132%207.53553C6.09145%207.50566%206.06387%207.47438%206.03857%207.44188C4.50396%208.35294%202.49136%208.14821%201.17157%206.82843C-0.390524%205.26633%20-0.390524%202.73367%201.17157%201.17157C2.73367%20-0.390524%205.26633%20-0.390524%206.82843%201.17157C8.14821%202.49136%208.35294%204.50396%207.4426%206.03868L7.48978%206.07824L15.3137%2013.8995C15.7042%2014.29%2015.7042%2014.9232%2015.3137%2015.3137ZM5.41421%205.41421C6.19526%204.63316%206.19526%203.36684%205.41421%202.58579C4.63316%201.80474%203.36684%201.80474%202.58579%202.58579C1.80474%203.36684%201.80474%204.63316%202.58579%205.41421C3.36684%206.19526%204.63316%206.19526%205.41421%205.41421Z'%20fill='%230021A5'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0_5849_32677'%3e%3crect%20width='16'%20height='16'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", Yd = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M7.80176%200.000738715C7.72498%200.00571141%207.64954%200.0357854%207.58916%200.089923C7.54734%200.127767%207.0296%200.601432%206.52617%201.36485C6.42266%201.17268%206.22%201.03784%205.9875%201.03784H4.4125C4.07823%201.03784%203.8%201.31283%203.8%201.64322V3.19989C3.8%203.53027%204.07823%203.80526%204.4125%203.80526H5.5835C5.56337%203.97507%205.55%204.14734%205.55%204.32415C5.55%205.7549%206.7274%206.9186%208.175%206.9186C9.6226%206.9186%2010.8%205.7549%2010.8%204.32415C10.8%202.8934%209.6226%201.7297%208.175%201.7297C8.0427%201.7297%208.01463%201.68856%208.00273%201.67092C7.86518%201.47097%207.99991%200.847287%208.14971%200.473686C8.20991%200.324245%208.15798%200.153217%208.02393%200.0615462C7.95673%200.0158838%207.87854%20-0.00423398%207.80176%200.000738715ZM4.5%201.7297H5.9V2.56614C5.83114%202.74221%205.76958%202.92403%205.71816%203.1134H4.5V1.7297ZM5.07627%205.50652C2.47647%206.71207%201%209.44456%201%2013.1453V14.1831L1.60361%2013.3878C1.73203%2013.842%201.90143%2014.2786%202.11631%2014.6884C2.13749%2014.7288%202.16651%2014.7646%202.2017%2014.7938C2.23688%2014.8231%202.27755%2014.8452%202.32139%2014.8589C2.36522%2014.8726%202.41135%2014.8776%202.45715%2014.8737C2.50296%2014.8698%202.54753%2014.857%202.58833%2014.8361C2.62913%2014.8151%202.66536%2014.7865%202.69495%2014.7517C2.72453%2014.7169%202.7469%2014.6767%202.76077%2014.6334C2.77464%2014.5901%202.77974%2014.5445%202.77578%2014.4992C2.77182%2014.4539%202.75888%2014.4099%202.7377%2014.3695C2.46475%2013.8489%202.26885%2013.2857%202.15732%2012.6933C2.68552%2012.0638%203.26536%2011.458%203.82324%2010.9488C3.63844%2011.4365%203.51433%2011.9248%203.45273%2012.4109L3.34268%2013.2804L4.02422%2012.719C4.04382%2012.7027%206.05295%2011.0697%208.35%2011.0697C9.47665%2011.0697%2010.0927%2011.173%2010.6359%2011.2643C11.1014%2011.3421%2011.5413%2011.4157%2012.2%2011.4157C13.285%2011.4157%2013.879%2010.8676%2014.138%2010.2103C14.2069%2010.5023%2014.2553%2010.8008%2014.2802%2011.1049C14.2928%2011.265%2014.3%2011.426%2014.3%2011.5886C14.3%2012.5634%2014.068%2013.4985%2013.6109%2014.3695C13.522%2014.539%2013.5891%2014.7485%2013.7606%2014.8364C13.8121%2014.8627%2013.8677%2014.8749%2013.922%2014.8749C14.0483%2014.8749%2014.1707%2014.8074%2014.233%2014.6884C14.7423%2013.7185%2015%2012.6755%2015%2011.5886C15%2011.4077%2014.9925%2011.2276%2014.9781%2011.0495C14.8094%208.91924%2013.6446%207.03984%2011.8712%205.9173C11.8568%205.90831%2011.8425%205.8986%2011.8281%205.8896C11.7105%205.81661%2011.5897%205.74792%2011.4672%205.68151C11.4241%205.65798%2011.3817%205.63373%2011.338%205.61124C11.3093%205.59637%2011.2795%205.58353%2011.2505%205.56935C11.03%206.09897%2010.6735%206.55943%2010.2244%206.90847L11.3975%208.06786C11.5343%208.20312%2011.5343%208.42177%2011.3975%208.55702C11.3292%208.62448%2011.2396%208.65837%2011.15%208.65837C11.0604%208.65837%2010.9708%208.62448%2010.9025%208.55702L10.6093%208.26785L9.97695%208.89282C9.9087%208.95993%209.81909%208.99416%209.72949%208.99416C9.63989%208.99416%209.55028%208.96027%209.48203%208.89282C9.34518%208.75756%209.34518%208.53891%209.48203%208.40365L10.115%207.77801L9.75%207.4179L9.29746%207.86517C9.22921%207.93263%209.1396%207.96652%209.05%207.96652C8.9604%207.96652%208.87079%207.93263%208.80254%207.86517C8.71994%207.78353%208.69345%207.67205%208.71025%207.56654C8.53595%207.59456%208.35735%207.61045%208.175%207.61045C6.76345%207.61045%205.55787%206.73559%205.07627%205.50652ZM6.425%2012.7994C6.28576%2012.7994%206.15223%2012.854%206.05377%2012.9513C5.95531%2013.0486%205.9%2013.1806%205.9%2013.3182C5.9%2013.4559%205.95531%2013.5878%206.05377%2013.6852C6.15223%2013.7825%206.28576%2013.8371%206.425%2013.8371C6.56424%2013.8371%206.69777%2013.7825%206.79623%2013.6852C6.89469%2013.5878%206.95%2013.4559%206.95%2013.3182C6.95%2013.1806%206.89469%2013.0486%206.79623%2012.9513C6.69777%2012.854%206.56424%2012.7994%206.425%2012.7994ZM10.275%2012.7994C10.1358%2012.7994%2010.0022%2012.854%209.90377%2012.9513C9.80531%2013.0486%209.75%2013.1806%209.75%2013.3182C9.75%2013.4559%209.80531%2013.5878%209.90377%2013.6852C10.0022%2013.7825%2010.1358%2013.8371%2010.275%2013.8371C10.4142%2013.8371%2010.5478%2013.7825%2010.6462%2013.6852C10.7447%2013.5878%2010.8%2013.4559%2010.8%2013.3182C10.8%2013.1806%2010.7447%2013.0486%2010.6462%2012.9513C10.5478%2012.854%2010.4142%2012.7994%2010.275%2012.7994Z'%20/%3e%3c/svg%3e", nS = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M7.27273%2013.0394C7.51026%2013.0733%207.75308%2013.0909%208%2013.0909C8.24692%2013.0909%208.48974%2013.0733%208.72727%2013.0394L8.72727%2015.9674C8.48774%2015.989%208.24516%2016%208%2016C7.75484%2016%207.51226%2015.989%207.27273%2015.9674L7.27273%2013.0394ZM11.6365%207.99989C11.6365%205.99158%2010.0084%204.36353%208.00013%204.36353C5.99182%204.36353%204.36377%205.99158%204.36377%207.99989C4.36377%2010.0082%205.99182%2011.6363%208.00013%2011.6363C10.0084%2011.6363%2011.6365%2010.0082%2011.6365%207.99989ZM5.81831%207.99989C5.81831%206.7949%206.79515%205.81807%208.00013%205.81807C9.20512%205.81807%2010.182%206.7949%2010.182%207.99989C10.182%209.20487%209.20512%2010.1817%208.00013%2010.1817C6.79515%2010.1817%205.81831%209.20487%205.81831%207.99989ZM7.27273%200.0325497L7.27273%202.96058C7.51026%202.92661%207.75307%202.90903%208%202.90903C8.24692%202.90903%208.48974%202.92661%208.72727%202.96058L8.72727%200.0325495C8.48774%200.0109641%208.24515%20-6.41719e-05%208%20-6.41505e-05C7.75484%20-6.4129e-05%207.51226%200.0109642%207.27273%200.0325497ZM2.96058%208.72727L0.0325483%208.72727C0.0109628%208.48774%20-6.55278e-05%208.24516%20-6.55492e-05%208C-6.55707e-05%207.75485%200.0109627%207.51226%200.0325481%207.27273L2.96058%207.27273C2.92661%207.51026%202.90903%207.75308%202.90903%208C2.90903%208.24693%202.92661%208.48974%202.96058%208.72727ZM13.0909%208C13.0909%208.24692%2013.0733%208.48974%2013.0394%208.72727L15.9674%208.72727C15.989%208.48774%2016%208.24516%2016%208C16%207.75484%2015.989%207.51226%2015.9674%207.27273L13.0394%207.27273C13.0733%207.51026%2013.0909%207.75308%2013.0909%208ZM4.95099%2012.0774L2.88053%2014.1479C2.50741%2013.8369%202.16305%2013.4925%201.85201%2013.1194L3.92248%2011.0489C4.21448%2011.4388%204.56111%2011.7854%204.95099%2012.0774ZM14.1477%2013.1194L12.0773%2011.0489C11.7853%2011.4388%2011.4386%2011.7854%2011.0487%2012.0774L13.1192%2014.1479C13.4923%2013.8369%2013.8367%2013.4925%2014.1477%2013.1194ZM3.92247%204.95117L1.85201%202.88071C2.16305%202.50759%202.50741%202.16323%202.88053%201.85219L4.95099%203.92265C4.5611%204.21466%204.21448%204.56128%203.92247%204.95117ZM13.1192%201.85219L11.0487%203.92265C11.4386%204.21466%2011.7853%204.56128%2012.0773%204.95117L14.1477%202.88071C13.8367%202.50759%2013.4923%202.16323%2013.1192%201.85219Z'%20fill='%23BABBBF'/%3e%3c/svg%3e", rS = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M2.69807%206.67452C3.06409%206.30849%203.65753%206.30849%204.02355%206.67452C4.36343%207.01439%204.3877%207.55036%204.09638%207.91825L4.02355%208L2.69807%209.32548C1.6%2010.4235%201.6%2012.2039%202.69807%2013.3019C3.75692%2014.3608%205.45015%2014.3986%206.55432%2013.4154L6.67452%2013.3019L8%2011.9764C8.36602%2011.6104%208.95946%2011.6104%209.32548%2011.9764C9.66536%2012.3163%209.68964%2012.8523%209.39831%2013.2202L9.32548%2013.3019L8%2014.6274C6.16989%2016.4575%203.20269%2016.4575%201.37258%2014.6274C-0.409367%2012.8455%20-0.45626%209.98549%201.2319%208.1468L1.37258%208L2.69807%206.67452ZM8%201.37258C9.83011%20-0.457528%2012.7973%20-0.457528%2014.6274%201.37258C16.4094%203.15453%2016.4563%206.01451%2014.7681%207.8532L14.6274%208L13.3019%209.32548C12.9359%209.6915%2012.3425%209.6915%2011.9764%209.32548C11.6366%208.98561%2011.6123%208.44964%2011.9036%208.08175L11.9764%208L13.3019%206.67452C14.4%205.57645%2014.4%203.79613%2013.3019%202.69807C12.2431%201.63922%2010.5498%201.6014%209.44568%202.58462L9.32548%202.69807L8%204.02355C7.63398%204.38957%207.04054%204.38957%206.67452%204.02355C6.33464%203.68367%206.31036%203.1477%206.60169%202.77981L6.67452%202.69807L8%201.37258ZM4.02355%2010.651L10.651%204.02355C11.017%203.65753%2011.6104%203.65753%2011.9764%204.02355C12.3163%204.36343%2012.3406%204.89939%2012.0493%205.26728L11.9764%205.34903L5.34903%2011.9764C4.98301%2012.3425%204.38957%2012.3425%204.02355%2011.9764C3.68367%2011.6366%203.6594%2011.1006%203.95072%2010.7327L4.02355%2010.651Z'%20fill='%23E6332A'/%3e%3c/svg%3e", Xd = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M1%205.08333H3.91667V15H1V5.08333ZM2.44958%203.91667H2.43325C1.56292%203.91667%201%203.268%201%202.45775C1%201.63%201.58042%201%202.4665%201C3.35375%201%203.90033%201.63%203.91667%202.45775C3.91667%203.26742%203.35375%203.91667%202.44958%203.91667ZM15%2015H12.0833V9.69225C12.0833%208.41008%2011.3687%207.53508%2010.2213%207.53508C9.34575%207.53508%208.87208%208.12542%208.64225%208.69592C8.55825%208.90008%208.58333%209.46475%208.58333%209.75V15H5.66667V5.08333H8.58333V6.60933C9.00392%205.95833%209.6625%205.08333%2011.3472%205.08333C13.4343%205.08333%2014.9994%206.39583%2014.9994%209.3265L15%2015Z'%20fill='white'/%3e%3c/svg%3e", oS = "data:image/svg+xml,%3csvg%20width='120'%20height='120'%20viewBox='0%200%20120%20120'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M87.2879%2034.8122V45.6259C87.2879%2048.0112%2085.3542%2049.9449%2082.9689%2049.9449C80.5836%2049.9449%2078.65%2048.0112%2078.65%2045.6259V38.1073C78.6517%2036.5089%2078.5636%2034.9117%2078.3858%2033.3232C77.007%2021.1967%2070.2184%2011.5241%2057.2351%2011.5241C50.7%2011.5241%2045.6906%2014.0245%2042.1674%2018.093C41.8001%2018.5169%2041.4488%2018.9583%2041.1135%2019.4174C38.0593%2023.5926%2036.3401%2029.1021%2035.9163%2035.1385C35.8456%2036.1147%2035.8139%2037.1064%2035.8139%2038.1051V49.9427H27.1816V34.8122C27.1816%2025.9907%2030.6823%2017.9878%2036.297%2012.2601C41.7012%206.74707%2049.0627%203.34108%2057.1496%203.34108H57.3184C73.8115%203.34108%2087.2879%2017.504%2087.2879%2034.8122Z'%20fill='url(%23paint0_linear_111_12776)'/%3e%3cpath%20d='M103.207%2077.4251V79.8585C103.207%2092.1439%2097.0839%20102.998%2087.7235%20109.536C86.4961%20110.395%2085.2163%20111.176%2083.8916%20111.875C83.8026%20111.922%2083.715%20111.967%2083.6267%20112.016C78.4964%20114.67%2072.8034%20116.05%2067.0276%20116.042H49.9221C29.9411%20116.042%2013.7461%2099.8466%2013.7461%2079.8656V77.4322C13.7461%2076.239%2013.8031%2075.0594%2013.917%2073.8934C14.8798%2063.9785%2019.8468%2055.2326%2027.18%2049.2979C27.4503%2049.078%2027.7239%2048.8628%2028.0008%2048.6523C28.9865%2047.8996%2030.0107%2047.1987%2031.0691%2046.5523C31.3145%2046.4012%2031.5615%2046.2535%2031.8101%2046.1094C37.3127%2042.9195%2043.5618%2041.2433%2049.9221%2041.2512H67.0305C69.3367%2041.2502%2071.6377%2041.4687%2073.9025%2041.9039C78.6941%2042.8267%2083.2481%2044.7141%2087.2877%2047.4515C95.9757%2053.3332%20101.968%2062.8914%20103.036%2073.8899C103.149%2075.0516%20103.206%2076.23%20103.207%2077.4251Z'%20fill='url(%23paint1_linear_111_12776)'/%3e%3cpath%20opacity='0.5'%20d='M62.6441%20116.035H49.9229C29.9418%20116.035%2013.7461%2099.8403%2013.7461%2079.8585V77.4252C13.7461%2076.2314%2013.8033%2075.0519%2013.9177%2073.8864C14.9158%2063.6056%2020.2183%2054.5827%2028.0008%2048.6459C34.2965%2043.8376%2042.0017%2041.2386%2049.9236%2041.2512H59.9473C55.6682%2043.6486%2051.6407%2046.7734%2051.1258%2051.4897C50.2831%2059.2241%2059.955%2061.4555%2062.0585%2072.0442C64.8521%2086.1266%2049.9659%2093.4302%2052.4381%20104.842C53.5669%20110.049%2057.7421%20113.477%2062.6441%20116.035Z'%20fill='url(%23paint2_linear_111_12776)'/%3e%3cpath%20opacity='0.42'%20d='M103.209%2077.425V79.8583C103.209%2093.75%2095.3805%20105.812%2083.8933%20111.874C85.1944%20110.673%2086.5067%20109.282%2087.6411%20107.679C97.3625%2093.9011%2092.5552%2065.6383%2076.9273%2053.4545C61.2833%2041.2574%2043.4742%2045.2553%2031.8125%2046.1015C37.3154%2042.9131%2043.5646%2041.2388%2049.9246%2041.2489H67.0315C85.8202%2041.2489%20101.26%2055.5708%20103.037%2073.8869C103.151%2075.051%20103.208%2076.2303%20103.209%2077.425Z'%20fill='url(%23paint3_linear_111_12776)'/%3e%3cpath%20d='M53.7293%20116.035H49.9229C29.9418%20116.035%2013.7461%2099.8401%2013.7461%2079.8584V77.425C13.7461%2076.2313%2013.8033%2075.0517%2013.9177%2073.8862C14.9158%2063.6054%2020.2183%2054.5826%2028.0008%2048.6458C22.0315%2062.5734%2020.7339%2085.1044%2028.3681%2099.2263C35.8292%20113.027%2048.2057%20115.13%2053.7293%20116.035Z'%20fill='url(%23paint4_linear_111_12776)'/%3e%3cpath%20d='M66.7173%2092.5054C66.7986%2092.8359%2066.8037%2093.1805%2066.7322%2093.5132C66.6606%2093.8459%2066.5144%2094.158%2066.3044%2094.4258C66.0945%2094.6937%2065.8264%2094.9103%2065.5204%2095.0592C65.2144%2095.2082%2064.8786%2095.2856%2064.5382%2095.2856H52.1984C51.8581%2095.2856%2051.5223%2095.2082%2051.2163%2095.0592C50.9103%2094.9103%2050.6422%2094.6937%2050.4323%2094.4258C50.2223%2094.158%2050.076%2093.8459%2050.0045%2093.5132C49.933%2093.1805%2049.9381%2092.8359%2050.0194%2092.5054L53.0884%2080.0236C53.1865%2079.6264%2053.174%2079.2099%2053.0522%2078.8193C52.9304%2078.4287%2052.7041%2078.0789%2052.3976%2077.8078C51.4087%2076.9387%2050.6222%2075.8634%2050.0937%2074.6576C49.5651%2073.4517%2049.3073%2072.1447%2049.3385%2070.8285C49.4402%2066.1518%2053.14%2062.3361%2057.7489%2062.0204C57.9325%2062.0069%2058.1176%2061.9999%2058.3033%2061.9985C60.145%2061.9852%2061.9466%2062.5352%2063.4669%2063.5748C64.9871%2064.6143%2066.1533%2066.0937%2066.809%2067.8147C67.4648%2069.5357%2067.5788%2071.416%2067.1358%2073.2036C66.6928%2074.9912%2065.714%2076.6007%2064.3306%2077.8163C64.026%2078.0868%2063.8014%2078.4355%2063.6811%2078.8247C63.5609%2079.2138%2063.5495%2079.6285%2063.6483%2080.0236L66.7173%2092.5054Z'%20fill='white'/%3e%3cpath%20d='M53.0876%2080.0236L50.0185%2092.5054C49.9372%2092.8359%2049.9321%2093.1805%2050.0037%2093.5132C50.0752%2093.8459%2050.2215%2094.158%2050.4314%2094.4258C50.6413%2094.6937%2050.9094%2094.9103%2051.2154%2095.0592C51.5214%2095.2082%2051.8573%2095.2856%2052.1976%2095.2856H50.9608C50.6205%2095.2856%2050.2846%2095.2082%2049.9786%2095.0592C49.6726%2094.9103%2049.4045%2094.6937%2049.1946%2094.4258C48.9847%2094.158%2048.8384%2093.8459%2048.7669%2093.5132C48.6953%2093.1805%2048.7004%2092.8359%2048.7817%2092.5054L51.8515%2080.0236C51.9493%2079.6263%2051.9365%2079.2098%2051.8145%2078.8192C51.6925%2078.4286%2051.4659%2078.0788%2051.1593%2077.8078C50.1707%2076.9384%2049.3845%2075.863%2048.856%2074.6573C48.3275%2073.4515%2048.0695%2072.1446%2048.1001%2070.8285C48.206%2065.966%2052.2011%2062.0331%2057.0657%2061.9992C57.2967%2061.9992%2057.5241%2062.0048%2057.7502%2062.0211C53.1413%2062.3368%2049.4414%2066.1525%2049.3397%2070.8292C49.3086%2072.1454%2049.5664%2073.4524%2050.0949%2074.6583C50.6235%2075.8641%2051.4099%2076.9394%2052.3989%2077.8085C52.7048%2078.0798%2052.9307%2078.4296%2053.0521%2078.82C53.1735%2079.2105%2053.1858%2079.6267%2053.0876%2080.0236Z'%20fill='url(%23paint5_linear_111_12776)'/%3e%3cpath%20opacity='0.82'%20d='M27.1823%2040.1472C29.8062%2037.845%2032.7494%2035.9345%2035.9205%2034.4753C35.8527%2035.4514%2035.8188%2036.4403%2035.8188%2037.4419V44.0321C32.8611%2045.4034%2029.666%2047.1685%2027.1816%2049.2795L27.1823%2040.1472Z'%20fill='url(%23paint6_linear_111_12776)'/%3e%3cdefs%3e%3clinearGradient%20id='paint0_linear_111_12776'%20x1='57.2351'%20y1='47.5172'%20x2='57.2351'%20y2='4.12583'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23DEE0E2'/%3e%3cstop%20offset='1'%20stop-color='%23EFEFEF'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint1_linear_111_12776'%20x1='58.4766'%20y1='116.198'%20x2='58.4766'%20y2='35.8604'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23DEE0E2'/%3e%3cstop%20offset='1'%20stop-color='%23EFEFEF'/%3e%3cstop%20offset='1'%20stop-color='%23EFEFEF'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint2_linear_111_12776'%20x1='-9.05252'%20y1='78.6422'%20x2='53.9553'%20y2='78.6422'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23FCFDFE'/%3e%3cstop%20offset='0.09'%20stop-color='%23FEFEFC'%20stop-opacity='0.96'/%3e%3cstop%20offset='0.25'%20stop-color='%23FEFEFC'%20stop-opacity='0.86'/%3e%3cstop%20offset='0.44'%20stop-color='%23FEFEFD'%20stop-opacity='0.7'/%3e%3cstop%20offset='0.68'%20stop-color='%23FFFFFE'%20stop-opacity='0.47'/%3e%3cstop%20offset='0.93'%20stop-color='white'%20stop-opacity='0.18'/%3e%3cstop%20offset='1'%20stop-color='white'%20stop-opacity='0.1'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint3_linear_111_12776'%20x1='97.7552'%20y1='92.2525'%20x2='26.5778'%20y2='14.1868'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23DEE0E2'/%3e%3cstop%20offset='1'%20stop-color='%23B4B9BE'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint4_linear_111_12776'%20x1='17.2538'%20y1='62.3997'%20x2='60.7956'%20y2='141.011'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23DEE1E2'/%3e%3cstop%20offset='0.3'%20stop-color='%23D7DBDC'/%3e%3cstop%20offset='0.75'%20stop-color='%23C3C9CB'/%3e%3cstop%20offset='1'%20stop-color='%23B4BCBE'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint5_linear_111_12776'%20x1='52.5027'%20y1='59.8766'%20x2='54.0334'%20y2='97.0465'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23DEE0E2'/%3e%3cstop%20offset='1'%20stop-color='%23B4B9BE'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint6_linear_111_12776'%20x1='31.5511'%20y1='31.604'%20x2='31.5511'%20y2='48.7208'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23DEE0E2'/%3e%3cstop%20offset='1'%20stop-color='%23B4B9BE'/%3e%3c/linearGradient%3e%3c/defs%3e%3c/svg%3e", iS = "data:image/svg+xml,%3csvg%20width='296'%20height='121'%20viewBox='0%200%20296%20121'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20clip-path='url(%23clip0_1874_29372)'%3e%3cpath%20opacity='0.1'%20d='M224.307%2058.1573C223.618%2076.5232%20214.133%2092.0992%20198.188%20101.65C166.5%20120.628%20111.181%20123.651%2067.9739%20113.192C67.3195%20113.036%2066.6845%20112.876%2066.0464%20112.695C65.9658%20112.684%2065.882%20112.65%2065.8014%20112.639C59.342%20110.972%2053.159%20108.882%2047.3235%20106.314C37.7811%20102.12%2029.2157%2096.7261%2022.138%2089.9697C21.8424%2089.6949%2021.5661%2089.4173%2021.2899%2089.1398C14.5184%2082.4533%209.14699%2074.4844%205.6957%2065.1372C5.43762%2064.4276%205.20203%2063.7374%204.96645%2063.0472C-4.32987%2034.5176%2012.2478%207.58645%2041.517%206.35541C68.2912%205.22731%2076.5487%2015.7283%2097.7011%2021.5411C118.85%2027.3319%20144.793%2019.7401%20166.232%2015.9503C173.577%2014.6441%20181.393%2015.2833%20186.54%2016.0499C205.177%2018.8717%20225.328%2030.9412%20224.307%2058.1573Z'%20fill='%234182EC'/%3e%3cellipse%20opacity='0.3'%20cx='120'%20cy='111.5'%20rx='72'%20ry='4'%20fill='url(%23paint0_radial_1874_29372)'/%3e%3cpath%20d='M115.975%205.5C108.584%2012.539%2089.6625%2019.6433%2067.6026%2034.7176C67.6026%2034.7176%2068.9808%2085.6566%20115.975%20113.5V5.5Z'%20fill='url(%23paint1_linear_1874_29372)'/%3e%3cpath%20d='M115.976%205.5C123.367%2012.539%20142.289%2019.6433%20164.349%2034.7176C164.349%2034.7176%20162.97%2085.6566%20115.976%20113.5V5.5Z'%20fill='url(%23paint2_linear_1874_29372)'/%3e%3cpath%20d='M115.975%209.83691C107.052%2016.1634%2091.592%2022.1913%2071.1501%2036.1599C71.1501%2036.1599%2072.4271%2083.363%20115.975%20109.164C159.523%2083.363%20160.8%2036.1599%20160.8%2036.1599C140.358%2022.1913%20124.967%2016.1634%20115.975%209.83691Z'%20fill='url(%23paint3_linear_1874_29372)'/%3e%3cpath%20d='M153.162%2031.1445C121.979%2040.5791%2098.1674%2067.9837%2087.3748%2082.4362C94.8166%2093.349%20104.584%20102.477%20115.975%20109.163C159.523%2083.3623%20160.8%2036.1592%20160.8%2036.1592C158.169%2034.3613%20155.623%2032.6969%20153.162%2031.1445Z'%20fill='url(%23paint4_linear_1874_29372)'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M75.3904%2063.9797C71.1616%2068.3999%2068.1403%2072.6126%2066.5226%2076.3427C64.9008%2080.0821%2064.7483%2083.1856%2065.9779%2085.5494C67.1817%2087.8636%2069.7257%2089.4999%2073.5809%2090.3364C77.4285%2091.1712%2082.4353%2091.1714%2088.2871%2090.3367C95.6364%2089.2884%20104.229%2086.9362%20113.371%2083.3714C109.337%2081.6551%20105.229%2079.7188%20101.1%2077.571C85.7509%2069.5869%2073.5044%2060.1714%2065.5407%2051.2282C61.56%2046.758%2058.6237%2042.377%2056.9168%2038.3242C55.2137%2034.2803%2054.6979%2030.4709%2055.712%2027.2175C57.2553%2022.2659%2062.5918%2020.8214%2067.5749%2021.1682C70.1238%2021.3456%2072.7269%2021.9879%2074.9927%2022.9664C77.2453%2023.9393%2079.2429%2025.2787%2080.4983%2026.9037L78.9157%2028.1264C77.9397%2026.8633%2076.2722%2025.6976%2074.1998%2024.8025C72.1406%2023.9132%2069.7586%2023.325%2067.436%2023.1633C62.676%2022.8321%2058.7238%2024.2757%2057.6214%2027.8126C56.7988%2030.4517%2057.1602%2033.7493%2058.76%2037.5479C60.3561%2041.3376%2063.1485%2045.5345%2067.0343%2049.8982C74.8035%2058.6229%2086.8407%2067.8994%20102.023%2075.7967C106.75%2078.2559%20111.444%2080.431%20116.019%2082.311C120.595%2080.431%20125.288%2078.2558%20130.016%2075.7966L130.042%2075.783L130.069%2075.771C143.134%2069.9261%20154.369%2060.4483%20162.226%2051.1316C166.153%2046.4751%20169.219%2041.8794%20171.244%2037.8251C173.287%2033.7351%20174.206%2030.3218%20174.011%2027.9864C173.824%2025.7487%20172.953%2024.2767%20171.721%2023.3559C170.463%2022.4151%20168.708%2021.9618%20166.621%2022.0207C162.433%2022.1389%20157.252%2024.3196%20153.247%2027.929L151.908%2026.4433C156.199%2022.5759%20161.819%2020.1554%20166.565%2020.0215C168.945%2019.9543%20171.19%2020.4621%20172.919%2021.7539C174.674%2023.0658%20175.777%2025.0978%20176.004%2027.8198C176.246%2030.7124%20175.125%2034.5313%20173.033%2038.7187C170.924%2042.9418%20167.763%2047.6688%20163.755%2052.421C155.748%2061.9157%20144.291%2071.5936%20130.913%2077.5845C126.793%2079.7269%20122.693%2081.6587%20118.667%2083.3714C127.809%2086.9362%20136.402%2089.2884%20143.751%2090.3367C149.603%2091.1715%20154.61%2091.1712%20158.458%2090.3364C162.313%2089.4999%20164.857%2087.8636%20166.061%2085.5494C167.29%2083.1856%20167.138%2080.0821%20165.516%2076.3427C163.898%2072.6126%20160.877%2068.3999%20156.648%2063.9797L158.093%2062.5972C162.412%2067.1109%20165.604%2071.5193%20167.351%2075.547C169.094%2079.5652%20169.456%2083.356%20167.835%2086.4724C166.248%2089.5233%20163.039%2091.3888%20158.882%2092.2909C154.716%2093.1947%20149.45%2093.1698%20143.469%2092.3167C135.429%2091.1698%20125.995%2088.5108%20116.019%2084.4709C106.044%2088.5108%2096.61%2091.1697%2088.5695%2092.3167C82.5887%2093.1698%2077.3222%2093.1947%2073.1568%2092.2909C68.9991%2091.3888%2065.7906%2089.5232%2064.2036%2086.4724C62.5825%2083.356%2062.945%2079.5652%2064.6877%2075.547C66.4344%2071.5193%2069.6269%2067.1109%2073.9452%2062.5972L75.3904%2063.9797Z'%20fill='url(%23paint5_linear_1874_29372)'/%3e%3cg%20filter='url(%23filter0_d_1874_29372)'%3e%3cpath%20d='M130.818%2059.714H101.601C100.957%2059.714%20100.34%2059.4582%2099.8844%2059.0028C99.4291%2058.5475%2099.1733%2057.93%2099.1732%2057.286V43.5245C99.1732%2039.0062%20100.968%2034.673%20104.163%2031.4781C107.358%2028.2832%20111.691%2026.4883%20116.209%2026.4883C120.728%2026.4883%20125.061%2028.2832%20128.256%2031.4781C131.451%2034.673%20133.246%2039.0062%20133.246%2043.5245V57.286C133.246%2057.93%20132.99%2058.5475%20132.535%2059.0029C132.079%2059.4582%20131.462%2059.714%20130.818%2059.714ZM104.029%2054.8581H128.39V43.5245C128.39%2040.2941%20127.107%2037.196%20124.822%2034.9117C122.538%2032.6275%20119.44%2031.3442%20116.209%2031.3442C112.979%2031.3442%20109.881%2032.6275%20107.597%2034.9117C105.312%2037.196%20104.029%2040.2941%20104.029%2043.5245V54.8581Z'%20fill='url(%23paint6_linear_1874_29372)'%20stroke='url(%23paint7_linear_1874_29372)'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M98.5618%2052.7402H133.428C134.284%2052.7402%20134.979%2053.4346%20134.979%2054.2912V83.0044C134.979%2083.861%20134.284%2084.5554%20133.428%2084.5554H98.5618C97.7052%2084.5554%2097.0109%2083.861%2097.0109%2083.0044V54.2912C97.0109%2053.4346%2097.7052%2052.7402%2098.5618%2052.7402Z'%20fill='url(%23paint8_linear_1874_29372)'%20stroke='url(%23paint9_linear_1874_29372)'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M121.121%2065.5109C121.121%2064.6153%20120.881%2063.7357%20120.425%2062.9617C119.969%2062.1877%20119.313%2061.547%20118.525%2061.1049C117.737%2060.6627%20116.844%2060.4349%20115.938%2060.4446C115.032%2060.4544%20114.145%2060.7013%20113.366%2061.1603C112.588%2061.6192%20111.947%2062.2739%20111.508%2063.0574C111.069%2063.841%20110.848%2064.7256%20110.868%2065.621C110.887%2066.5164%20111.147%2067.3907%20111.62%2068.1549C112.092%2068.919%20112.762%2069.5456%20113.559%2069.9709L112.698%2078.9029H119.29L118.429%2069.9709C119.243%2069.5369%20119.923%2068.8931%20120.397%2068.1079C120.871%2067.3226%20121.122%2066.4252%20121.121%2065.5109Z'%20fill='url(%23paint10_linear_1874_29372)'/%3e%3cpath%20d='M121.121%2065.5109C121.121%2064.6153%20120.881%2063.7357%20120.425%2062.9617C119.969%2062.1877%20119.313%2061.547%20118.525%2061.1049C117.737%2060.6627%20116.844%2060.4349%20115.938%2060.4446C115.032%2060.4544%20114.145%2060.7013%20113.366%2061.1603C112.588%2061.6192%20111.947%2062.2739%20111.508%2063.0574C111.069%2063.841%20110.848%2064.7256%20110.868%2065.621C110.887%2066.5164%20111.147%2067.3907%20111.62%2068.1549C112.092%2068.919%20112.762%2069.5456%20113.559%2069.9709L112.698%2078.9029H119.29L118.429%2069.9709C119.243%2069.5369%20119.923%2068.8931%20120.397%2068.1079C120.871%2067.3226%20121.122%2066.4252%20121.121%2065.5109Z'%20stroke='url(%23paint11_linear_1874_29372)'%20stroke-opacity='0.7'%20stroke-width='0.485591'%20stroke-linecap='round'%20stroke-linejoin='round'%20style='mix-blend-mode:overlay'/%3e%3c/g%3e%3cg%20filter='url(%23filter1_d_1874_29372)'%3e%3crect%20x='124.088'%20y='36.5'%20width='65.8242'%20height='19.9824'%20rx='4.2126'%20fill='url(%23paint12_linear_1874_29372)'%20shape-rendering='crispEdges'/%3e%3crect%20x='124.588'%20y='37'%20width='64.8242'%20height='18.9824'%20rx='3.7126'%20stroke='url(%23paint13_linear_1874_29372)'%20shape-rendering='crispEdges'/%3e%3ccircle%20cx='133.491'%20cy='46.4911'%20r='3.5263'%20fill='%23D9D9D9'/%3e%3ccircle%20cx='133.491'%20cy='46.4911'%20r='3.5263'%20fill='url(%23paint14_linear_1874_29372)'/%3e%3ccircle%20cx='133.491'%20cy='46.4911'%20r='3.5263'%20fill='url(%23paint15_radial_1874_29372)'/%3e%3ccircle%20cx='142.895'%20cy='46.4911'%20r='3.5263'%20fill='%23D9D9D9'/%3e%3ccircle%20cx='142.895'%20cy='46.4911'%20r='3.5263'%20fill='url(%23paint16_linear_1874_29372)'/%3e%3ccircle%20cx='142.895'%20cy='46.4911'%20r='3.5263'%20fill='url(%23paint17_radial_1874_29372)'/%3e%3ccircle%20cx='152.298'%20cy='46.4911'%20r='3.5263'%20fill='%23D9D9D9'/%3e%3ccircle%20cx='152.298'%20cy='46.4911'%20r='3.5263'%20fill='url(%23paint18_linear_1874_29372)'/%3e%3ccircle%20cx='152.298'%20cy='46.4911'%20r='3.5263'%20fill='url(%23paint19_radial_1874_29372)'/%3e%3ccircle%20cx='161.702'%20cy='46.4911'%20r='3.5263'%20fill='%23D9D9D9'/%3e%3ccircle%20cx='161.702'%20cy='46.4911'%20r='3.5263'%20fill='url(%23paint20_linear_1874_29372)'/%3e%3ccircle%20cx='161.702'%20cy='46.4911'%20r='3.5263'%20fill='url(%23paint21_radial_1874_29372)'/%3e%3ccircle%20cx='171.105'%20cy='46.4911'%20r='3.5263'%20fill='%23D9D9D9'/%3e%3ccircle%20cx='171.105'%20cy='46.4911'%20r='3.5263'%20fill='url(%23paint22_linear_1874_29372)'/%3e%3ccircle%20cx='171.105'%20cy='46.4911'%20r='3.5263'%20fill='url(%23paint23_radial_1874_29372)'/%3e%3ccircle%20cx='180.508'%20cy='46.4911'%20r='3.5263'%20fill='%23D9D9D9'/%3e%3ccircle%20cx='180.508'%20cy='46.4911'%20r='3.5263'%20fill='url(%23paint24_linear_1874_29372)'/%3e%3ccircle%20cx='180.508'%20cy='46.4911'%20r='3.5263'%20fill='url(%23paint25_radial_1874_29372)'/%3e%3c/g%3e%3c/g%3e%3cdefs%3e%3cfilter%20id='filter0_d_1874_29372'%20x='92.6132'%20y='25.9883'%20width='46.7633'%20height='66.8626'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeFlood%20flood-opacity='0'%20result='BackgroundImageFix'/%3e%3cfeColorMatrix%20in='SourceAlpha'%20type='matrix'%20values='0%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%20127%200'%20result='hardAlpha'/%3e%3cfeOffset%20dy='3.89763'/%3e%3cfeGaussianBlur%20stdDeviation='1.94882'/%3e%3cfeComposite%20in2='hardAlpha'%20operator='out'/%3e%3cfeColorMatrix%20type='matrix'%20values='0%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200.21%200'/%3e%3cfeBlend%20mode='normal'%20in2='BackgroundImageFix'%20result='effect1_dropShadow_1874_29372'/%3e%3cfeBlend%20mode='normal'%20in='SourceGraphic'%20in2='effect1_dropShadow_1874_29372'%20result='shape'/%3e%3c/filter%3e%3cfilter%20id='filter1_d_1874_29372'%20x='121.983'%20y='35.4476'%20width='74.2433'%20height='28.4016'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeFlood%20flood-opacity='0'%20result='BackgroundImageFix'/%3e%3cfeColorMatrix%20in='SourceAlpha'%20type='matrix'%20values='0%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%20127%200'%20result='hardAlpha'/%3e%3cfeOffset%20dx='2.10478'%20dy='3.15718'/%3e%3cfeGaussianBlur%20stdDeviation='2.10478'/%3e%3cfeComposite%20in2='hardAlpha'%20operator='out'/%3e%3cfeColorMatrix%20type='matrix'%20values='0%200%200%200%200.130752%200%200%200%200%200.15853%200%200%200%200%200.219642%200%200%200%200.08%200'/%3e%3cfeBlend%20mode='normal'%20in2='BackgroundImageFix'%20result='effect1_dropShadow_1874_29372'/%3e%3cfeBlend%20mode='normal'%20in='SourceGraphic'%20in2='effect1_dropShadow_1874_29372'%20result='shape'/%3e%3c/filter%3e%3cradialGradient%20id='paint0_radial_1874_29372'%20cx='0'%20cy='0'%20r='1'%20gradientUnits='userSpaceOnUse'%20gradientTransform='translate(120%20111.5)%20rotate(90)%20scale(4%2072)'%3e%3cstop%20stop-color='%237988B1'/%3e%3cstop%20offset='0.864583'%20stop-color='%237988B1'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3clinearGradient%20id='paint1_linear_1874_29372'%20x1='114.245'%20y1='113.376'%20x2='80.8764'%20y2='27.4415'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='0.0767182'%20stop-color='%23448D7E'/%3e%3cstop%20offset='0.666476'%20stop-color='%2373B599'/%3e%3cstop%20offset='1'%20stop-color='%23ADF7C2'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint2_linear_1874_29372'%20x1='176.392'%20y1='78.1993'%20x2='109.113'%20y2='-12.2583'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23003C30'/%3e%3cstop%20offset='0.561878'%20stop-color='%23246A5B'/%3e%3cstop%20offset='0.851096'%20stop-color='%2354A695'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint3_linear_1874_29372'%20x1='155.933'%20y1='80.6185'%20x2='121.445'%20y2='7.66183'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%2314554E'/%3e%3cstop%20offset='0.44'%20stop-color='%232F7A72'/%3e%3cstop%20offset='1'%20stop-color='%2373B599'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint4_linear_1874_29372'%20x1='150.009'%20y1='123.929'%20x2='84.3449'%20y2='6.6723'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='0.148171'%20stop-color='%230B3531'/%3e%3cstop%20offset='0.579606'%20stop-color='%2373B599'%20stop-opacity='0.28'/%3e%3cstop%20offset='0.970837'%20stop-color='%23ADF7C2'%20stop-opacity='0'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint5_linear_1874_29372'%20x1='88.2556'%20y1='104.212'%20x2='90.8789'%20y2='-7.3154'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%237288CB'/%3e%3cstop%20offset='0.293969'%20stop-color='%23909FC9'/%3e%3cstop%20offset='0.642674'%20stop-color='%23B9C5EA'/%3e%3cstop%20offset='0.991093'%20stop-color='%23D5E0FF'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint6_linear_1874_29372'%20x1='97.5844'%20y1='24.9971'%20x2='140.3'%20y2='42.3365'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='white'/%3e%3cstop%20offset='0.250901'%20stop-color='%23E5ECFF'/%3e%3cstop%20offset='1'%20stop-color='%237385B5'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint7_linear_1874_29372'%20x1='116.209'%20y1='26.1597'%20x2='116.209'%20y2='59.7142'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23BDCEFE'/%3e%3cstop%20offset='1'%20stop-color='white'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint8_linear_1874_29372'%20x1='94.6938'%20y1='50.7675'%20x2='141.299'%20y2='72.6746'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='white'/%3e%3cstop%20offset='0.250901'%20stop-color='%23E5ECFF'/%3e%3cstop%20offset='1'%20stop-color='%237385B5'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint9_linear_1874_29372'%20x1='118.287'%20y1='85.132'%20x2='118.287'%20y2='53.4736'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23BDCEFE'/%3e%3cstop%20offset='1'%20stop-color='white'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint10_linear_1874_29372'%20x1='119.648'%20y1='99.0707'%20x2='96.1057'%20y2='62.7609'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23425892'/%3e%3cstop%20offset='0.368422'%20stop-color='%232E3D75'/%3e%3cstop%20offset='1'%20stop-color='%2309143F'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint11_linear_1874_29372'%20x1='121.451'%20y1='79.5645'%20x2='122.42'%20y2='61.4267'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='white'/%3e%3cstop%20offset='1'%20stop-color='%23091E59'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint12_linear_1874_29372'%20x1='164.65'%20y1='55.2245'%20x2='157.245'%20y2='29.9592'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='0.164324'%20stop-color='%23122D82'/%3e%3cstop%20offset='0.690489'%20stop-color='%235473C3'/%3e%3cstop%20offset='1'%20stop-color='%23709AD8'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint13_linear_1874_29372'%20x1='172.952'%20y1='35.3295'%20x2='169.51'%20y2='58.266'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%239DADDB'/%3e%3cstop%20offset='1'%20stop-color='white'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint14_linear_1874_29372'%20x1='134.311'%20y1='49.5735'%20x2='129.472'%20y2='44.5617'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='0.164324'%20stop-color='%23122D82'/%3e%3cstop%20offset='0.690489'%20stop-color='%235473C3'/%3e%3cstop%20offset='1'%20stop-color='%23709AD8'/%3e%3c/linearGradient%3e%3cradialGradient%20id='paint15_radial_1874_29372'%20cx='0'%20cy='0'%20r='1'%20gradientUnits='userSpaceOnUse'%20gradientTransform='translate(133.491%2046.4911)%20rotate(45.0335)%20scale(7.48479%206.69013)'%3e%3cstop%20stop-color='white'/%3e%3cstop%20offset='1'%20stop-color='%237385B5'/%3e%3c/radialGradient%3e%3clinearGradient%20id='paint16_linear_1874_29372'%20x1='143.714'%20y1='49.5735'%20x2='138.876'%20y2='44.5617'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='0.164324'%20stop-color='%23122D82'/%3e%3cstop%20offset='0.690489'%20stop-color='%235473C3'/%3e%3cstop%20offset='1'%20stop-color='%23709AD8'/%3e%3c/linearGradient%3e%3cradialGradient%20id='paint17_radial_1874_29372'%20cx='0'%20cy='0'%20r='1'%20gradientUnits='userSpaceOnUse'%20gradientTransform='translate(142.895%2046.4911)%20rotate(45.0335)%20scale(7.48479%206.69013)'%3e%3cstop%20stop-color='white'/%3e%3cstop%20offset='1'%20stop-color='%237385B5'/%3e%3c/radialGradient%3e%3clinearGradient%20id='paint18_linear_1874_29372'%20x1='153.118'%20y1='49.5735'%20x2='148.279'%20y2='44.5617'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='0.164324'%20stop-color='%23122D82'/%3e%3cstop%20offset='0.690489'%20stop-color='%235473C3'/%3e%3cstop%20offset='1'%20stop-color='%23709AD8'/%3e%3c/linearGradient%3e%3cradialGradient%20id='paint19_radial_1874_29372'%20cx='0'%20cy='0'%20r='1'%20gradientUnits='userSpaceOnUse'%20gradientTransform='translate(152.298%2046.4911)%20rotate(45.0335)%20scale(7.48479%206.69013)'%3e%3cstop%20stop-color='white'/%3e%3cstop%20offset='1'%20stop-color='%237385B5'/%3e%3c/radialGradient%3e%3clinearGradient%20id='paint20_linear_1874_29372'%20x1='162.521'%20y1='49.5735'%20x2='157.683'%20y2='44.5617'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='0.164324'%20stop-color='%23122D82'/%3e%3cstop%20offset='0.690489'%20stop-color='%235473C3'/%3e%3cstop%20offset='1'%20stop-color='%23709AD8'/%3e%3c/linearGradient%3e%3cradialGradient%20id='paint21_radial_1874_29372'%20cx='0'%20cy='0'%20r='1'%20gradientUnits='userSpaceOnUse'%20gradientTransform='translate(161.702%2046.4911)%20rotate(45.0335)%20scale(7.48479%206.69013)'%3e%3cstop%20stop-color='white'/%3e%3cstop%20offset='1'%20stop-color='%237385B5'/%3e%3c/radialGradient%3e%3clinearGradient%20id='paint22_linear_1874_29372'%20x1='171.925'%20y1='49.5735'%20x2='167.086'%20y2='44.5617'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='0.164324'%20stop-color='%23122D82'/%3e%3cstop%20offset='0.690489'%20stop-color='%235473C3'/%3e%3cstop%20offset='1'%20stop-color='%23709AD8'/%3e%3c/linearGradient%3e%3cradialGradient%20id='paint23_radial_1874_29372'%20cx='0'%20cy='0'%20r='1'%20gradientUnits='userSpaceOnUse'%20gradientTransform='translate(171.105%2046.4911)%20rotate(45.0335)%20scale(7.48479%206.69013)'%3e%3cstop%20stop-color='white'/%3e%3cstop%20offset='1'%20stop-color='%237385B5'/%3e%3c/radialGradient%3e%3clinearGradient%20id='paint24_linear_1874_29372'%20x1='181.328'%20y1='49.5735'%20x2='176.489'%20y2='44.5617'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='0.164324'%20stop-color='%23122D82'/%3e%3cstop%20offset='0.690489'%20stop-color='%235473C3'/%3e%3cstop%20offset='1'%20stop-color='%23709AD8'/%3e%3c/linearGradient%3e%3cradialGradient%20id='paint25_radial_1874_29372'%20cx='0'%20cy='0'%20r='1'%20gradientUnits='userSpaceOnUse'%20gradientTransform='translate(180.508%2046.4911)%20rotate(45.0335)%20scale(7.48479%206.69013)'%3e%3cstop%20stop-color='white'/%3e%3cstop%20offset='1'%20stop-color='%237385B5'/%3e%3c/radialGradient%3e%3cclipPath%20id='clip0_1874_29372'%3e%3crect%20width='296'%20height='120'%20fill='white'%20transform='translate(0%200.5)'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", aS = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M4.0001%204L4.0001%206.3999L3.2001%206.3999C2.34542%206.3999%201.6001%207.021%201.6001%207.86657L1.6001%2014.5332C1.6001%2015.3788%202.34542%2015.9999%203.2001%2015.9999L12.8001%2015.9999C13.6548%2015.9999%2014.4001%2015.3788%2014.4001%2014.5332L14.4001%207.86657C14.4001%207.021%2013.6548%206.3999%2012.8001%206.3999H12.0001V4C12.0001%201.79086%2010.2092%200%208.0001%200C5.79096%200%204.0001%201.79086%204.0001%204ZM10.4001%204V6.3999L5.6001%206.3999L5.6001%204C5.6001%202.67452%206.67461%201.6%208.0001%201.6C9.32558%201.6%2010.4001%202.67452%2010.4001%204ZM3.2%2014.3998L3.2%207.9998L12.8%207.9998L12.8%2014.3998L3.2%2014.3998ZM8.8002%2011.2001C8.8002%2011.6419%208.44202%2012.0001%208.0002%2012.0001C7.55837%2012.0001%207.20019%2011.6419%207.20019%2011.2001C7.20019%2010.7583%207.55837%2010.4001%208.0002%2010.4001C8.44202%2010.4001%208.8002%2010.7583%208.8002%2011.2001Z'/%3e%3c/svg%3e", sS = "data:image/svg+xml,%3csvg%20width='14'%20height='16'%20viewBox='0%200%2014%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M6.99961%200C8.76692%200%2010.1996%201.43269%2010.1996%203.2V4.8H12.1996C12.8624%204.8%2013.3996%205.33726%2013.3996%206V14.8C13.3996%2015.4627%2012.8624%2016%2012.1996%2016H1.79961C1.13687%2016%200.599609%2015.4627%200.599609%2014.8V6C0.599609%205.33726%201.13687%204.8%201.79961%204.8H3.79961V3.2C3.79961%201.43269%205.2323%200%206.99961%200ZM6.99971%209.2C6.33697%209.2%205.79971%209.73726%205.79971%2010.4C5.79971%2011.0627%206.33697%2011.6%206.99971%2011.6C7.66245%2011.6%208.19971%2011.0627%208.19971%2010.4C8.19971%209.73726%207.66245%209.2%206.99971%209.2ZM6.99961%201.6C6.11595%201.6%205.39961%202.31634%205.39961%203.2V4.8H8.59961V3.2C8.59961%202.31634%207.88327%201.6%206.99961%201.6Z'%20fill='%2384858C'/%3e%3c/svg%3e", cS = "data:image/svg+xml,%3csvg%20width='128'%20height='132'%20viewBox='0%200%20128%20132'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M0%2016C0%207.16344%207.16344%200%2016%200L112%200C120.837%200%20128%207.16344%20128%2016V116C128%20124.837%20120.837%20132%20112%20132H16C7.16344%20132%200%20124.837%200%20116L0%2016ZM10%2018C10%2013.5817%2013.5817%2010%2018%2010L110%2010C114.418%2010%20118%2013.5817%20118%2018V98C118%20102.418%20114.418%20106%20110%20106H18C13.5817%20106%2010%20102.418%2010%2098L10%2018ZM84.7688%2073.1945L77.0277%2083.243L56.8552%2054.5613C55.2801%2052.3218%2051.9713%2052.2911%2050.3549%2054.5009L24.6532%2089.6385C22.7202%2092.2811%2024.6075%2096%2027.8817%2096H75.3309H78.2964H100.059C103.344%2096%20105.229%2092.259%20103.273%2089.6191L91.1518%2073.2547C89.5714%2071.1212%2086.3891%2071.0912%2084.7688%2073.1945ZM90.5%2024C84.1487%2024%2079%2029.1487%2079%2035.5C79%2041.8513%2084.1487%2047%2090.5%2047C96.8513%2047%20102%2041.8513%20102%2035.5C102%2029.1487%2096.8513%2024%2090.5%2024Z'%20fill='%23F2F3F5'/%3e%3c/svg%3e", Qd = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M2.66017%204.32061C2.67767%204.14449%202.61175%203.97076%202.48342%203.85255L1.17675%202.2406V2H5.23558L8.37275%209.04184L11.1307%202H15V2.2406L13.8823%203.33732C13.7861%203.41255%2013.7382%203.53613%2013.7581%203.65852V11.7171C13.7382%2011.8389%2013.7861%2011.9625%2013.8823%2012.0377L14.9737%2013.1344V13.375H9.48342V13.1344L10.6145%2012.0108C10.7253%2011.8974%2010.7253%2011.8639%2010.7253%2011.6902V5.17674L7.58175%2013.3487H7.15708L3.49667%205.17674V10.6538C3.46633%2010.8836%203.541%2011.1159%203.69908%2011.2819L5.16967%2013.1075V13.3487H1V13.1075L2.47058%2011.2819C2.62808%2011.1153%202.69808%2010.8818%202.66017%2010.6538V4.32061Z'%20/%3e%3c/svg%3e", lS = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M4%201.5L16%201.5V3.1L4%203.1V1.5ZM0%207L16%207V8.6L0%208.6L0%207ZM16%2012.5L4%2012.5V14.1L16%2014.1V12.5Z'/%3e%3c/svg%3e", uS = "data:image/svg+xml,%3csvg%20width='26'%20height='26'%20viewBox='0%200%2026%2026'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M16.2908%203C16.2908%204.65685%2014.9476%206%2013.2908%206C11.6339%206%2010.2908%204.65685%2010.2908%203C10.2908%201.34315%2011.6339%200%2013.2908%200C14.9476%200%2016.2908%201.34315%2016.2908%203Z'/%3e%3cpath%20d='M23.7285%2012.763C22.1527%2013.275%2020.4602%2012.4127%2019.9483%2010.8369C19.4363%209.26115%2020.2986%207.56869%2021.8744%207.05669C23.4501%206.54469%2025.1426%207.40705%2025.6546%208.98281C26.1666%2010.5586%2025.3042%2012.251%2023.7285%2012.763Z'%20/%3e%3cpath%20d='M16.7417%2022.8536C15.7678%2021.5131%2016.0649%2019.637%2017.4054%2018.6632C18.7458%2017.6893%2020.6219%2017.9864%2021.5958%2019.3269C22.5696%2020.6673%2022.2725%2022.5434%2020.9321%2023.5173C19.5917%2024.4911%2017.7155%2024.194%2016.7417%2022.8536Z'%20/%3e%3cpath%20d='M4.70727%207.05665C6.28303%207.56865%207.14539%209.26111%206.63339%2010.8369C6.12139%2012.4126%204.42893%2013.275%202.85317%2012.763C1.27741%2012.251%200.415055%2010.5585%200.927051%208.98277C1.43905%207.40701%203.13151%206.54465%204.70727%207.05665Z'%20/%3e%3cpath%20d='M4.98591%2019.3268C5.95979%2017.9863%207.8359%2017.6892%209.17632%2018.6631C10.5167%2019.6369%2010.8139%2021.513%209.84002%2022.8535C8.86614%2024.1939%206.99003%2024.491%205.64961%2023.5172C4.30919%2022.5433%204.01204%2020.6672%204.98591%2019.3268Z'%20/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M17.5845%203.96609C17.4649%204.5001%2017.2482%204.99744%2016.9539%205.43861C17.8536%205.87529%2018.6637%206.46781%2019.3489%207.1811C19.6773%206.76485%2020.0831%206.40497%2020.5537%206.12602C19.7103%205.23525%2018.7049%204.49953%2017.5845%203.96609ZM23.2082%2014.2919C22.6634%2014.343%2022.1236%2014.2905%2021.6132%2014.1468C21.4757%2015.1537%2021.1598%2016.1038%2020.6984%2016.9642C21.1958%2017.1481%2021.6634%2017.423%2022.0741%2017.7846C22.6539%2016.7224%2023.0467%2015.5434%2023.2082%2014.2919ZM15.127%2022.8318C14.91%2022.3294%2014.7931%2021.7997%2014.772%2021.2698C14.2912%2021.3554%2013.7962%2021.4%2013.2908%2021.4C12.7854%2021.4%2012.2904%2021.3553%2011.8096%2021.2698C11.7884%2021.7997%2011.6715%2022.3294%2011.4545%2022.8317C12.0498%2022.9422%2012.6636%2023%2013.2908%2023C13.9181%2023%2014.5318%2022.9422%2015.127%2022.8318ZM4.50751%2017.7844C4.91818%2017.4228%205.38581%2017.1479%205.88317%2016.9641C5.4218%2016.1037%205.10593%2015.1537%204.96848%2014.1469C4.4581%2014.2905%203.91827%2014.3431%203.37354%2014.292C3.53496%2015.5434%203.92771%2016.7223%204.50751%2017.7844ZM6.02783%206.12618C6.49843%206.40515%206.90417%206.76503%207.23254%207.18129C7.91788%206.4679%208.72802%205.8753%209.62784%205.43859C9.33356%204.99742%209.11686%204.50008%208.99724%203.96606C7.87678%204.49954%206.87124%205.23532%206.02783%206.12618Z'%20/%3e%3c/svg%3e", g2 = "data:image/svg+xml,%3csvg%20width='32'%20height='32'%20viewBox='0%200%2032%2032'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3crect%20width='32'%20height='32'%20rx='2'%20fill='%23D2D3D9'/%3e%3cpath%20d='M12.7738%2012.7273V20H11.4457L8.28161%2015.4226H8.22834V20H6.6907V12.7273H8.04013L11.1793%2017.3011H11.2433V12.7273H12.7738ZM14.0442%2020V12.7273H18.8596V13.995H15.5819V15.728H18.54V16.9957H15.5819V20H14.0442ZM19.6168%2013.995V12.7273H25.5898V13.995H23.3633V20H21.8434V13.995H19.6168Z'%20fill='white'/%3e%3c/svg%3e", dS = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M8%202.34326V8.00012V13.657'%20stroke-width='1.6'/%3e%3cpath%20d='M2.34375%208H8.0006H13.6575'%20stroke-width='1.6'/%3e%3c/svg%3e", Jd = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20clip-path='url(%23clip0)'%3e%3cpath%20d='M12.9051%201C12.693%201.00025%2012.4843%201.05271%2012.2974%201.15274C12.1104%201.25278%2011.951%201.3973%2011.8331%201.57356L9.1222%201.08576L8.67879%201.00555L8.53048%201.46662L7.25876%205.421C5.54568%205.55454%204.03067%206.14788%202.95277%207.02213C2.79541%206.83501%202.59908%206.68452%202.3775%206.58118C2.15592%206.47784%201.91444%206.42415%201.66995%206.42385C1.25753%206.42603%200.860341%206.57994%200.554143%206.85624C0.247944%207.13253%200.0541631%207.51187%200.00976141%207.9219C-0.0346403%208.33193%200.0734443%208.74396%200.313399%209.07939C0.553355%209.41483%200.908388%209.6502%201.31078%209.74061C1.29317%209.88174%201.28253%2010.0245%201.28253%2010.1689C1.28253%2012.8085%204.2889%2014.9471%207.99778%2014.9471C11.7067%2014.9471%2014.713%2012.8085%2014.713%2010.1689C14.713%2010.0248%2014.7023%209.88243%2014.6848%209.74162C15.0882%209.65213%2015.4444%209.41702%2015.6853%209.08128C15.9261%208.74555%2016.0347%208.33277%2015.9902%207.92197C15.9458%207.51117%2015.7514%207.1312%2015.4442%206.85479C15.1371%206.57838%2014.7388%206.42494%2014.3256%206.42385C14.0811%206.42415%2013.8396%206.47784%2013.6181%206.58118C13.3965%206.68452%2013.2002%206.83501%2013.0428%207.02213C11.9839%206.16327%2010.5022%205.57757%208.82609%205.43059L9.44202%202.19252L11.649%202.59003C11.7162%202.87267%2011.8767%203.12441%2012.1046%203.30455C12.3325%203.48469%2012.6146%203.58272%2012.9051%203.58279C13.2476%203.58279%2013.576%203.44673%2013.8182%203.20455C14.0604%202.96236%2014.1965%202.63389%2014.1965%202.29139C14.1965%201.94889%2014.0604%201.62042%2013.8182%201.37824C13.576%201.13606%2013.2476%201%2012.9051%201ZM5.19556%207.97353C5.88774%207.97353%206.44811%208.55207%206.44811%209.26492C6.44811%209.97777%205.88774%2010.5563%205.19556%2010.5563C4.50595%2010.5718%203.94301%209.97777%203.94301%209.26492C3.94301%208.55207%204.50595%207.97353%205.19556%207.97353ZM10.8%207.97353C11.4896%207.97353%2012.0526%208.55207%2012.0526%209.26492C12.0526%209.97777%2011.4896%2010.5718%2010.8%2010.5563C10.1078%2010.5563%209.54745%209.97777%209.54745%209.26492C9.54745%208.55207%2010.1078%207.97353%2010.8%207.97353ZM5.46645%2011.6928C5.4742%2011.698%206.4042%2012.4677%207.99778%2012.4677C9.59136%2012.4677%2010.6091%2011.8115%2010.6169%2011.8063L11.1486%2012.5191C11.0995%2012.5553%209.95553%2013.3974%207.99778%2013.3974C6.04003%2013.3974%204.89605%2012.5553%204.84698%2012.5191L5.46645%2011.6928Z'%20/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0'%3e%3crect%20width='16'%20height='16'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", fS = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M12.6455%204C11.5572%202.46296%209.9149%201.6%208%201.6C4.46538%201.6%201.6%204.46538%201.6%208C1.6%2011.5346%204.46538%2014.4%208%2014.4C11.5346%2014.4%2014.4%2011.5346%2014.4%208H16C16%2012.4183%2012.4183%2016%208%2016C3.58172%2016%200%2012.4183%200%208C0%203.58172%203.58172%200%208%200C10.2434%200%2012.2199%200.946009%2013.6%202.61628V0H15.2V5.6H9.6V4H12.6455Z'/%3e%3c/svg%3e", hS = "data:image/svg+xml,%3csvg%20width='48'%20height='48'%20viewBox='0%200%2048%2048'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M31.9651%2038.7576V33.3695C31.9651%2031.1413%2031.0701%2029.0956%2029.6203%2027.6344C28.4568%2026.4472%2026.9354%2025.6071%2025.2349%2025.3331V27.0521C25.2349%2027.7462%2024.6801%2028.294%2023.9997%2028.294C23.3194%2028.294%2022.7826%2027.746%2022.7826%2027.0521V25.3333C21.0821%2025.6073%2019.5429%2026.4475%2018.3794%2027.6347C16.9296%2029.0959%2016.0346%2031.1416%2016.0346%2033.3698V38.6482C22.6577%2036.0729%2025.3423%2035.6159%2031.9651%2038.7576ZM10.2171%206.50226C9.55484%206.50226%209%205.93614%209%205.24192C9%204.56614%209.55482%204%2010.2171%204H37.7829C38.4632%204%2039%204.56612%2039%205.24192C39%205.93611%2038.463%206.50226%2037.7829%206.50226H34.4177V14.63C34.4177%2017.5524%2033.2364%2020.2008%2031.3567%2022.1185C30.6228%2022.8674%2029.7995%2023.5066%2028.8864%2023.9999C29.7995%2024.4929%2030.6228%2025.1324%2031.3567%2025.8629C33.2361%2027.7806%2034.4177%2030.4474%2034.4177%2033.37V41.4977H37.7829C38.4632%2041.4977%2039%2042.0457%2039%2042.7397C39%2043.4338%2038.463%2044%2037.7829%2044H10.2171C9.55484%2044%209%2043.4339%209%2042.7397C9%2042.0454%209.55482%2041.4977%2010.2171%2041.4977H13.6001V33.37C13.6001%2030.4476%2014.7636%2027.781%2016.643%2025.8629C17.3769%2025.1324%2018.2003%2024.4929%2019.1133%2023.9999C18.2003%2023.4885%2017.3769%2022.8674%2016.643%2022.1185C14.7636%2020.2008%2013.6001%2017.5524%2013.6001%2014.63V6.50226H10.2171ZM31.9651%206.50226H16.0342V10.9771H31.9651V6.50226Z'%20fill='url(%23paint0_linear_9782_4526)'%20fill-opacity='0.4'/%3e%3cpath%20d='M25.25%2030.25C25.25%2030.9404%2024.6904%2031.5%2024%2031.5C23.3096%2031.5%2022.75%2030.9404%2022.75%2030.25C22.75%2029.5596%2023.3096%2029%2024%2029C24.6904%2029%2025.25%2029.5596%2025.25%2030.25Z'%20fill='url(%23paint1_linear_9782_4526)'%20fill-opacity='0.4'/%3e%3cpath%20d='M25.25%2030.25C25.25%2030.9404%2024.6904%2031.5%2024%2031.5C23.3096%2031.5%2022.75%2030.9404%2022.75%2030.25C22.75%2029.5596%2023.3096%2029%2024%2029C24.6904%2029%2025.25%2029.5596%2025.25%2030.25Z'%20fill='url(%23paint2_linear_9782_4526)'%20fill-opacity='0.4'/%3e%3cdefs%3e%3clinearGradient%20id='paint0_linear_9782_4526'%20x1='27.5'%20y1='44'%20x2='19'%20y2='4'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%238D92A6'/%3e%3cstop%20offset='1'%20stop-color='%23D1D3DA'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint1_linear_9782_4526'%20x1='27.5'%20y1='44'%20x2='19'%20y2='4'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%238D92A6'/%3e%3cstop%20offset='1'%20stop-color='%23D1D3DA'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint2_linear_9782_4526'%20x1='27.5'%20y1='44'%20x2='19'%20y2='4'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%238D92A6'/%3e%3cstop%20offset='1'%20stop-color='%23D1D3DA'/%3e%3c/linearGradient%3e%3c/defs%3e%3c/svg%3e", pS = "data:image/svg+xml,%3csvg%20width='48'%20height='48'%20viewBox='0%200%2048%2048'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M31.9651%2038.7576V33.3695C31.9651%2031.1413%2031.0701%2029.0956%2029.6203%2027.6344C28.4568%2026.4472%2026.9354%2025.6071%2025.2349%2025.3331V27.0521C25.2349%2027.7462%2024.6801%2028.294%2023.9997%2028.294C23.3194%2028.294%2022.7826%2027.746%2022.7826%2027.0521V25.3333C21.0821%2025.6073%2019.5429%2026.4475%2018.3794%2027.6347C16.9296%2029.0959%2016.0346%2031.1416%2016.0346%2033.3698V38.6482C22.6577%2036.0729%2025.3423%2035.6159%2031.9651%2038.7576ZM10.2171%206.50226C9.55484%206.50226%209%205.93614%209%205.24192C9%204.56614%209.55482%204%2010.2171%204H37.7829C38.4632%204%2039%204.56612%2039%205.24192C39%205.93611%2038.463%206.50226%2037.7829%206.50226H34.4177V14.63C34.4177%2017.5524%2033.2364%2020.2008%2031.3567%2022.1185C30.6228%2022.8674%2029.7995%2023.5066%2028.8864%2023.9999C29.7995%2024.4929%2030.6228%2025.1324%2031.3567%2025.8629C33.2361%2027.7806%2034.4177%2030.4474%2034.4177%2033.37V41.4977H37.7829C38.4632%2041.4977%2039%2042.0457%2039%2042.7397C39%2043.4338%2038.463%2044%2037.7829%2044H10.2171C9.55484%2044%209%2043.4339%209%2042.7397C9%2042.0454%209.55482%2041.4977%2010.2171%2041.4977H13.6001V33.37C13.6001%2030.4476%2014.7636%2027.781%2016.643%2025.8629C17.3769%2025.1324%2018.2003%2024.4929%2019.1133%2023.9999C18.2003%2023.4885%2017.3769%2022.8674%2016.643%2022.1185C14.7636%2020.2008%2013.6001%2017.5524%2013.6001%2014.63V6.50226H10.2171ZM31.9651%206.50226H16.0342V10.9771H31.9651V6.50226Z'%20fill='url(%23paint0_linear_8564_5674)'/%3e%3cpath%20d='M25.25%2030.25C25.25%2030.9404%2024.6904%2031.5%2024%2031.5C23.3096%2031.5%2022.75%2030.9404%2022.75%2030.25C22.75%2029.5596%2023.3096%2029%2024%2029C24.6904%2029%2025.25%2029.5596%2025.25%2030.25Z'%20fill='url(%23paint1_linear_8564_5674)'/%3e%3cpath%20d='M25.25%2030.25C25.25%2030.9404%2024.6904%2031.5%2024%2031.5C23.3096%2031.5%2022.75%2030.9404%2022.75%2030.25C22.75%2029.5596%2023.3096%2029%2024%2029C24.6904%2029%2025.25%2029.5596%2025.25%2030.25Z'%20fill='url(%23paint2_linear_8564_5674)'/%3e%3cdefs%3e%3clinearGradient%20id='paint0_linear_8564_5674'%20x1='27.5'%20y1='44'%20x2='19'%20y2='4'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23D9DCDE'/%3e%3cstop%20offset='1'%20stop-color='%23EFEFEF'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint1_linear_8564_5674'%20x1='27.5'%20y1='44'%20x2='19'%20y2='4'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23D9DCDE'/%3e%3cstop%20offset='1'%20stop-color='%23EFEFEF'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint2_linear_8564_5674'%20x1='27.5'%20y1='44'%20x2='19'%20y2='4'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23D9DCDE'/%3e%3cstop%20offset='1'%20stop-color='%23EFEFEF'/%3e%3c/linearGradient%3e%3c/defs%3e%3c/svg%3e", oc = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%3e%3cpath%20d='M10.4958%2011.6272L14.5593%2015.6907L15.6907%2014.5594L11.6271%2010.4958C12.4874%209.3935%2013%208.00661%2013%206.5C13%202.91015%2010.0898%203.13835e-07%206.5%200C2.91015%206.3984e-07%20-6.3984e-07%202.91015%200%206.5C-3.13835e-07%2010.0899%202.91015%2013%206.5%2013C8.0066%2013%209.39347%2012.4874%2010.4958%2011.6272ZM11.4%206.5C11.4%209.2062%209.20619%2011.4%206.5%2011.4C3.7938%2011.4%201.6%209.2062%201.6%206.5C1.6%203.7938%203.7938%201.6%206.5%201.6C9.20619%201.6%2011.4%203.7938%2011.4%206.5Z'/%3e%3c/svg%3e", mS = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20clip-path='url(%23clip0_11475_5045)'%3e%3cpath%20d='M7.6903%200C8.29254%200.00694115%208.89242%200.076523%209.48026%200.207622C9.73687%200.26485%209.92878%200.478779%209.95791%200.740074L10.0976%201.99287C10.1608%202.5681%2010.6464%203.00377%2011.2254%203.00438C11.3811%203.00463%2011.535%202.97222%2011.6788%202.90859L12.8281%202.40375C13.0671%202.29875%2013.3463%202.35599%2013.5248%202.54656C14.3553%203.43356%2014.9738%204.49736%2015.3338%205.65793C15.4114%205.90818%2015.3221%206.18015%2015.1112%206.33561L14.0925%207.08645C13.802%207.29995%2013.6303%207.639%2013.6303%207.99958C13.6303%208.36015%2013.802%208.6992%2014.0932%208.91317L15.1127%209.66427C15.3237%209.81971%2015.4131%2010.0917%2015.3355%2010.342C14.9756%2011.5024%2014.3574%2012.5661%2013.5274%2013.4532C13.3491%2013.6438%2013.0701%2013.7012%2012.8311%2013.5965L11.6772%2013.0909C11.3471%2012.9464%2010.9679%2012.9676%2010.6559%2013.1479C10.344%2013.3282%2010.1363%2013.6461%2010.0967%2014.0043L9.95796%2015.257C9.92935%2015.5153%209.74157%2015.7278%209.48874%2015.7879C8.30027%2016.0707%207.06204%2016.0707%205.87356%2015.7879C5.62074%2015.7278%205.43296%2015.5153%205.40435%2015.257L5.26583%2014.0062C5.22514%2013.6487%205.0172%2013.3317%204.70547%2013.152C4.39374%2012.9723%204.01524%2012.9513%203.68621%2013.0949L2.53205%2013.6006C2.29299%2013.7053%202.01386%2013.6479%201.8356%2013.4572C1.00511%2012.569%200.38691%2011.5041%200.0275302%2010.3424C-0.0498761%2010.0922%200.0395596%209.82044%200.250419%209.66509L1.27059%208.91352C1.56117%208.70002%201.73278%208.36097%201.73278%208.0004C1.73278%207.63982%201.56117%207.30077%201.27021%207.087L0.250678%206.33671C0.0395057%206.18131%20-0.0500122%205.90917%200.0276669%205.65875C0.387669%204.49819%201.00619%203.43438%201.8367%202.54738C2.01514%202.35681%202.2944%202.29957%202.53342%202.40457L3.68245%202.90932C4.01307%203.05441%204.39316%203.0325%204.70657%202.8494C5.01863%202.66839%205.22638%202.35014%205.26649%201.99192L5.40604%200.740074C5.43518%200.478647%205.62727%200.264649%205.88404%200.207543C6.47257%200.0766523%207.07309%200.00710051%207.6903%200ZM7.68006%205.53844C6.32059%205.53844%205.21851%206.64051%205.21851%207.99998C5.21851%209.35945%206.32059%2010.4615%207.68006%2010.4615C9.03953%2010.4615%2010.1416%209.35945%2010.1416%207.99998C10.1416%206.64051%209.03953%205.53844%207.68006%205.53844Z'%20fill='%230021A5'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0_11475_5045'%3e%3crect%20width='16'%20height='16'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", gS = "data:image/svg+xml,%3csvg%20width='10'%20height='7'%20viewBox='0%200%2010%207'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M8.55808%200.868984L5.02255%204.40452L1.48699%200.868962L0.35562%202.00033L5.02253%206.66724L9.68945%202.00035L8.55808%200.868984Z'%20fill='%23D2D5D9'/%3e%3c/svg%3e", vS = "data:image/svg+xml,%3csvg%20width='10'%20height='7'%20viewBox='0%200%2010%207'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M5.02255%200.333317L9.68945%205.00022L8.55808%206.13159L5.02255%202.59606L1.48702%206.13159L0.355645%205.00022L5.02255%200.333317Z'%20fill='%23BABCBF'/%3e%3c/svg%3e", or = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M8%2016C12.4183%2016%2016%2012.4183%2016%208C16%203.58172%2012.4183%203.13124e-07%208%206.99382e-07C3.58172%202.03931e-06%20-2.99299e-06%203.58172%20-2.60673e-06%208C-3.13124e-07%2012.4183%203.58172%2016%208%2016ZM4.3462%208.17149L7.31585%2011.1411L7.45727%2011.283L8.40722%2010.3329L11.9829%206.75723L11.0334%205.80772L7.45743%209.3837L5.2957%207.22198L4.3462%208.17149Z'/%3e%3c/svg%3e", e4 = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M15.2167%200.987644C14.9609%200.770669%2014.559%200.739624%2014.1435%200.906449H14.1428C13.7058%201.0818%201.77211%206.20052%201.2863%206.40965C1.19794%206.44035%200.426245%206.72829%200.505734%207.36966C0.576695%207.94792%201.19692%208.18741%201.27265%208.21505L4.30656%209.25387C4.50784%209.9239%205.24986%2012.3959%205.41395%2012.924C5.5163%2013.2532%205.68313%2013.6858%205.9755%2013.7749C6.23205%2013.8738%206.48723%2013.7834%206.65235%2013.6538L8.50722%2011.9333L11.5016%2014.2685L11.5729%2014.3112C11.7762%2014.4012%2011.971%2014.4463%2012.1569%2014.4463C12.3005%2014.4463%2012.4384%2014.4193%2012.5701%2014.3654C13.0187%2014.1812%2013.1981%2013.7537%2013.2169%2013.7053L15.4535%202.07969C15.59%201.45878%2015.4003%201.14287%2015.2167%200.987644ZM6.98225%209.6694L5.95878%2012.3986L4.93531%208.98708L12.7819%203.18742L6.98225%209.6694Z'%20/%3e%3c/svg%3e", fa = "data:image/svg+xml,%3csvg%20width='32'%20height='32'%20viewBox='0%200%2032%2032'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3crect%20width='32'%20height='32'%20rx='2'%20fill='%23D2D3D9'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M6%2016C6%2010.4772%2010.4772%206%2016%206C21.5228%206%2026%2010.4772%2026%2016C26%2021.5228%2021.5228%2026%2016%2026C10.4772%2026%206%2021.5228%206%2016ZM16%208C11.5817%208%208%2011.5817%208%2016C8%2020.4183%2011.5817%2024%2016%2024C20.4183%2024%2024%2020.4183%2024%2016C24%2011.5817%2020.4183%208%2016%208ZM9%2016C9%2012.134%2012.134%209%2016%209C19.866%209%2023%2012.134%2023%2016C23%2019.866%2019.866%2023%2016%2023C12.134%2023%209%2019.866%209%2016Z'%20fill='white'/%3e%3c/svg%3e", t4 = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M15.266%203.42054C14.7227%203.66148%2014.1388%203.82432%2013.526%203.89756C14.1515%203.52262%2014.6319%202.92893%2014.8581%202.22155C14.2727%202.56868%2013.6244%202.8208%2012.9344%202.95669C12.3817%202.36792%2011.5944%202%2010.7231%202C9.05001%202%207.69358%203.35637%207.69358%205.02936C7.69358%205.26679%207.72043%205.49801%207.77206%205.71972C5.2543%205.59339%203.02209%204.38733%201.52793%202.55453C1.26717%203.00195%201.11777%203.52235%201.11777%204.07752C1.11777%205.12852%201.65264%206.05578%202.46551%206.59902C1.96888%206.5833%201.50179%206.44703%201.09331%206.22013C1.09309%206.23277%201.09309%206.24546%201.09309%206.25821C1.09309%207.726%202.13734%208.95043%203.5232%209.22869C3.26897%209.29793%203.00135%209.33493%202.72503%209.33493C2.52983%209.33493%202.34004%209.31597%202.15511%209.28059C2.54058%2010.4842%203.65936%2011.36%204.985%2011.3845C3.94821%2012.197%202.64196%2012.6813%201.22266%2012.6813C0.978157%2012.6813%200.736999%2012.667%200.5%2012.639C1.84065%2013.4985%203.43305%2014%205.14384%2014C10.716%2014%2013.7631%209.38386%2013.7631%205.38064C13.7631%205.24929%2013.7602%205.11863%2013.7543%204.98874C14.3462%204.56162%2014.8598%204.02805%2015.266%203.42054Z'%20/%3e%3c/svg%3e", n4 = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20clip-path='url(%23clip0_2878_567)'%3e%3cpath%20d='M0.0390096%200.5L6.21643%208.7598L0%2015.4754H1.39907L6.84154%209.59578L11.2389%2015.4754H16L9.47501%206.75096L15.2612%200.5H13.8621L8.8499%205.91498L4.8001%200.5H0.0390096ZM2.09644%201.53056H4.2837L13.9422%2014.4446H11.755L2.09644%201.53056Z'%20fill='white'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0_2878_567'%3e%3crect%20width='16'%20height='16'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", yS = "data:image/svg+xml,%3csvg%20width='20'%20height='20'%20viewBox='0%200%2020%2020'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M10.8176%202.82687L9.99707%203.64922L9.17397%202.82613C7.0753%200.727454%203.67268%200.727453%201.574%202.82613C-0.524669%204.9248%20-0.52467%208.32742%201.574%2010.4261L9.46789%2018.32C9.76073%2018.6128%2010.2355%2018.6128%2010.5283%2018.32L18.4283%2010.4246C20.5223%208.319%2020.5259%204.92593%2018.4269%202.82687C16.3244%200.724378%2012.9201%200.724381%2010.8176%202.82687Z'%20fill='%23FECA00'/%3e%3cmask%20id='mask0_12658_6636'%20style='mask-type:alpha'%20maskUnits='userSpaceOnUse'%20x='0'%20y='1'%20width='20'%20height='18'%3e%3cpath%20d='M10.8176%202.82687L9.99707%203.64922L9.17397%202.82613C7.0753%200.727454%203.67268%200.727453%201.574%202.82613C-0.524669%204.9248%20-0.52467%208.32742%201.574%2010.4261L9.46789%2018.32C9.76073%2018.6128%2010.2355%2018.6128%2010.5283%2018.32L18.4283%2010.4246C20.5223%208.319%2020.5259%204.92593%2018.4269%202.82687C16.3244%200.724378%2012.9201%200.724381%2010.8176%202.82687Z'%20fill='url(%23paint0_linear_12658_6636)'/%3e%3c/mask%3e%3cg%20mask='url(%23mask0_12658_6636)'%3e%3crect%20y='1.25'%20width='20'%20height='7.5'%20fill='url(%23paint1_linear_12658_6636)'/%3e%3c/g%3e%3cdefs%3e%3clinearGradient%20id='paint0_linear_12658_6636'%20x1='10'%20y1='9'%20x2='9.99999'%20y2='18.5396'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23FECE00'/%3e%3cstop%20offset='1'%20stop-color='%23FEBB00'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint1_linear_12658_6636'%20x1='10'%20y1='1.25'%20x2='10'%20y2='8.75'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%2353DFFD'/%3e%3cstop%20offset='1'%20stop-color='%23359FFA'/%3e%3c/linearGradient%3e%3c/defs%3e%3c/svg%3e", CS = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20clip-path='url(%23clip0_4711_40488)'%3e%3cpath%20d='M7.9982%209.53674e-07C9.36526%209.53674e-07%2010.5677%200.865134%2011.0159%202.13364C11.1632%202.55033%2010.9447%203.00748%2010.5281%203.15471C10.1411%203.29142%209.71933%203.11285%209.54316%202.75301L9.50699%202.66682C9.28305%202.03305%208.68168%201.60038%207.9982%201.60038C7.15495%201.60038%206.4641%202.2529%206.40304%203.08056L6.39865%203.19993L6.39862%204.79954L12.5993%204.80031C13.5522%204.80031%2014.3322%205.54062%2014.3956%206.47747L14.3997%206.60074L14.3997%2014.1996C14.3997%2015.1525%2013.6594%2015.9325%2012.7226%2015.9958L12.5993%2016H3.39711C2.44419%2016%201.66418%2015.2597%201.60083%2014.3228L1.59668%2014.1996L1.59668%206.60074C1.59668%205.64782%202.33698%204.86781%203.27384%204.80447L3.39711%204.80031L4.79824%204.79954L4.79827%203.19993C4.79827%201.43266%206.23093%209.53674e-07%207.9982%209.53674e-07ZM7.9982%209.20098C7.33592%209.20098%206.79903%209.73787%206.79903%2010.4002C6.79903%2011.0624%207.33592%2011.5993%207.9982%2011.5993C8.66049%2011.5993%209.19738%2011.0624%209.19738%2010.4002C9.19738%209.73787%208.66049%209.20098%207.9982%209.20098Z'%20fill='%2331DE91'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0_4711_40488'%3e%3crect%20width='16'%20height='16'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", wS = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20clip-path='url(%23clip0_9_444)'%3e%3cpath%20d='M13.0025%209.59794C13.9963%209.59794%2014.8019%2010.4036%2014.8019%2011.3974V12.1323C14.8019%2012.591%2014.6585%2013.0383%2014.3917%2013.4116C13.1548%2015.1425%2011.135%2016%208.3983%2016C5.66104%2016%203.64231%2015.1421%202.40837%2013.4103C2.14275%2013.0376%202%2012.5912%202%2012.1335V11.3974C2%2010.4036%202.80563%209.59794%203.79942%209.59794H13.0025ZM8.3983%200C10.6078%200%2012.399%201.79118%2012.399%204.00071C12.399%206.21024%2010.6078%208.00142%208.3983%208.00142C6.18877%208.00142%204.39759%206.21024%204.39759%204.00071C4.39759%201.79118%206.18877%200%208.3983%200Z'%20fill='%230021A5'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0_9_444'%3e%3crect%20width='16'%20height='16'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", bS = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20clip-path='url(%23clip0)'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M8.04545%2016C3.68182%2014.0561%201.5%2012.1167%201.5%2010.1818L1.5%202.90909C1.5%202.18182%201.86364%202.18182%202.95455%201.45455C3.07221%201.3761%205.54597%200%208.04545%200C10.2238%200%2012.0455%200.727273%2013.1364%201.45455C14.2273%202.18182%2014.5909%202.18182%2014.5909%202.90909C14.6101%203.12096%2014.5909%209.09091%2014.5909%2010.1818C14.5909%2012.1212%2012.4091%2014.0606%208.04545%2016ZM7.31815%208.42606L10.4403%205.30396L11.4688%206.33247L7.31815%2010.4831L4.62207%207.78702L5.65059%206.7585L7.31815%208.42606Z'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0'%3e%3crect%20width='16'%20height='16'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", xS = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20clip-path='url(%23clip0)'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M0.353553%209.54586C0.158291%209.74112%200.158291%2010.0577%200.353554%2010.253L4.59619%2014.4956C4.79146%2014.6909%205.10804%2014.6909%205.3033%2014.4956L6.01041%2013.7885C6.20567%2013.5932%206.20567%2013.2767%206.01041%2013.0814L1.76777%208.83875C1.5725%208.64349%201.25592%208.64349%201.06066%208.83875L0.353553%209.54586ZM8.83883%202.47479L2.47487%208.83875L6.01041%2012.3743L8.62656%209.75813L14.2834%2015.415L15.4148%2014.2836L9.75794%208.62676L12.3744%206.01033L8.83883%202.47479ZM8.83883%201.76769C8.64357%201.57242%208.64357%201.25584%208.83883%201.06058L9.54594%200.353473C9.7412%200.158211%2010.0578%200.158211%2010.253%200.353473L14.4957%204.59611C14.691%204.79138%2014.691%205.10796%2014.4957%205.30322L13.7886%206.01033C13.5933%206.20559%2013.2767%206.20559%2013.0815%206.01033L8.83883%201.76769Z'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0'%3e%3crect%20width='16'%20height='16'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", _S = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20clip-path='url(%23clip0)'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M0.454139%209.64645C0.258877%209.84171%200.258877%2010.1583%200.454139%2010.3536L4.69678%2014.5962C4.89204%2014.7915%205.20862%2014.7915%205.40389%2014.5962L6.11099%2013.8891C6.30626%2013.6938%206.30626%2013.3772%206.11099%2013.182L1.86835%208.93934C1.67309%208.74408%201.35651%208.74408%201.16125%208.93934L0.454139%209.64645ZM8.93942%202.57538L2.57546%208.93934L6.11099%2012.4749L8.72715%209.85872L14.384%2015.5156L15.5154%2014.3842L9.85852%208.72735L12.475%206.11091L8.93942%202.57538ZM8.93942%201.86827C8.74416%201.67301%208.74416%201.35643%208.93942%201.16117L9.64653%200.454059C9.84179%200.258797%2010.1584%200.258796%2010.3536%200.454059L14.5963%204.6967C14.7915%204.89196%2014.7915%205.20854%2014.5963%205.40381L13.8892%206.11091C13.6939%206.30617%2013.3773%206.30617%2013.1821%206.11091L8.93942%201.86827Z'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0'%3e%3crect%20width='16'%20height='16'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", LS = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20clip-path='url(%23clip0)'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M2.99207%203.63636H5.09091V5.09091H0.727273V0.720881H2.18182V2.36833C3.80878%200.662224%205.663%200%208%200C12.4183%200%2016%203.58172%2016%208C16%2012.4183%2012.4183%2016%208%2016C3.58172%2016%200%2012.4183%200%208H1.45455C1.45455%2011.615%204.38505%2014.5455%208%2014.5455C11.615%2014.5455%2014.5455%2011.615%2014.5455%208C14.5455%204.38505%2011.615%201.45455%208%201.45455C5.93397%201.45455%204.39611%202.03009%202.99207%203.63636Z'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M8.45455%207.63636H11.3636V9.09091H7V4H8.45455V7.63636Z'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0'%3e%3crect%20width='16'%20height='16'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", SS = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cmask%20id='path-1-inside-1'%20fill='white'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M8.04545%2016C3.68182%2014.0561%201.5%2012.1167%201.5%2010.1818V2.90909C1.5%202.18182%201.86364%202.18182%202.95455%201.45455C3.07221%201.3761%205.54597%200%208.04545%200C10.2238%200%2012.0455%200.727273%2013.1364%201.45455C14.2273%202.18182%2014.5909%202.18182%2014.5909%202.90909C14.6101%203.12096%2014.5909%209.09091%2014.5909%2010.1818C14.5909%2012.1212%2012.4091%2014.0606%208.04545%2016Z'/%3e%3c/mask%3e%3cpath%20d='M8.04545%2016L7.39436%2017.4615L8.04469%2017.7512L8.69528%2017.4621L8.04545%2016ZM2.95455%201.45455L3.84207%202.78583L2.95455%201.45455ZM14.5909%202.90909H12.9909V2.98153L12.9975%203.05367L14.5909%202.90909ZM14.5909%2010.1818H12.9909H14.5909ZM8.69655%2014.5385C6.58223%2013.5966%205.11437%2012.705%204.19935%2011.8916C3.27547%2011.0704%203.1%2010.5016%203.1%2010.1818H-0.1C-0.1%2011.7969%200.815443%2013.1652%202.07338%2014.2834C3.34018%2015.4094%205.14505%2016.4595%207.39436%2017.4615L8.69655%2014.5385ZM3.1%2010.1818V2.90909H-0.1V10.1818H3.1ZM3.1%202.90909C3.1%202.85035%203.10935%202.96404%203.03294%203.13386C2.94838%203.32177%202.83149%203.42018%202.81769%203.43121C2.81663%203.43206%202.83318%203.41892%202.88465%203.38558C2.93655%203.35197%203.00118%203.31234%203.09633%203.25468C3.27933%203.14377%203.53597%202.98989%203.84207%202.78583L2.06703%200.123265C1.82767%200.282838%201.62976%200.401683%201.43776%200.518047C1.27249%200.618213%201.02919%200.764014%200.81867%200.932428C0.577606%201.12528%200.301621%201.40551%200.114789%201.82069C-0.0638995%202.21778%20-0.1%202.60419%20-0.1%202.90909H3.1ZM3.84207%202.78583C3.76643%202.83625%204.29376%202.52335%205.16756%202.19638C6.02381%201.87598%207.06419%201.6%208.04545%201.6L8.04545%20-1.6C6.52723%20-1.6%205.08099%20-1.18793%204.04608%20-0.800668C3.02871%20-0.419974%202.26033%20-0.0056029%202.06703%200.123265L3.84207%202.78583ZM8.04545%201.6C9.88229%201.6%2011.3986%202.21898%2012.2488%202.78583L14.0239%200.123265C12.6923%20-0.764437%2010.5653%20-1.6%208.04545%20-1.6L8.04545%201.6ZM12.2488%202.78583C12.5549%202.98989%2012.8116%203.14377%2012.9946%203.25468C13.0897%203.31234%2013.1544%203.35197%2013.2063%203.38558C13.2577%203.41892%2013.2743%203.43206%2013.2732%203.43121C13.2594%203.42018%2013.1425%203.32177%2013.058%203.13386C12.9816%202.96404%2012.9909%202.85035%2012.9909%202.90909H16.1909C16.1909%202.60419%2016.1548%202.21778%2015.9761%201.82069C15.7893%201.40551%2015.5133%201.12528%2015.2722%200.932428C15.0617%200.764014%2014.8184%200.618213%2014.6531%200.518047C14.4611%200.401683%2014.2632%200.282838%2014.0239%200.123265L12.2488%202.78583ZM12.9975%203.05367C12.992%202.99374%2012.9948%203.01208%2012.9965%203.249C12.9978%203.43011%2012.9986%203.68141%2012.999%203.9838C12.9999%204.58786%2012.9993%205.38611%2012.9981%206.21349C12.9957%207.86392%2012.9909%209.63543%2012.9909%2010.1818H16.1909C16.1909%209.6373%2016.1957%207.87838%2016.1981%206.21814C16.1993%205.39018%2016.1999%204.58804%2016.199%203.97905C16.1986%203.67492%2016.1977%203.41653%2016.1964%203.22635C16.1954%203.09198%2016.1946%202.87741%2016.1844%202.76451L12.9975%203.05367ZM12.9909%2010.1818C12.9909%2010.5048%2012.8144%2011.0748%2011.8916%2011.8951C10.977%2012.708%209.50968%2013.5983%207.39563%2014.5379L8.69528%2017.4621C10.9449%2016.4623%2012.7503%2015.4132%2014.0175%2014.2868C15.2765%2013.1677%2016.1909%2011.7982%2016.1909%2010.1818H12.9909Z'%20mask='url(%23path-1-inside-1)'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M7.31815%208.42606L10.4403%205.30396L11.4688%206.33247L7.31815%2010.4831L4.62207%207.78702L5.65059%206.7585L7.31815%208.42606Z'/%3e%3c/svg%3e", MS = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20clip-path='url(%23clip0)'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M2.81463%2013.1855C2.19849%2012.5694%202.02173%2011.6295%202.21495%2010.3964C1.20633%209.661%200.666748%208.87144%200.666748%208.00008C0.666748%207.12873%201.20633%206.33916%202.21495%205.6038C2.02173%204.37063%202.19849%203.43077%202.81463%202.81463C3.43077%202.19849%204.37063%202.02173%205.6038%202.21495C6.33916%201.20633%207.12873%200.666748%208.00008%200.666748C8.87144%200.666748%209.661%201.20633%2010.3964%202.21495C11.6295%202.02173%2012.5694%202.19849%2013.1855%202.81463C13.8017%203.43077%2013.9784%204.37063%2013.7852%205.6038C14.7938%206.33916%2015.3334%207.12873%2015.3334%208.00008C15.3334%208.87144%2014.7938%209.661%2013.7852%2010.3964C13.9784%2011.6295%2013.8017%2012.5694%2013.1855%2013.1855C12.5694%2013.8017%2011.6295%2013.9784%2010.3964%2013.7852C9.661%2014.7938%208.87144%2015.3334%208.00008%2015.3334C7.12873%2015.3334%206.33916%2014.7938%205.6038%2013.7852C4.37063%2013.9784%203.43077%2013.8017%202.81463%2013.1855ZM7.33347%208.39049L10.1954%205.52856L11.1382%206.47137L7.33347%2010.2761L4.86206%207.80471L5.80487%206.8619L7.33347%208.39049Z'%20fill='%23536ED9'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0'%3e%3crect%20width='16'%20height='16'%20fill='white'%20transform='translate(16%2016)%20rotate(-180)'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", r4 = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M10.4996%201.43824L15.5943%2010.1476C16.1245%2011.0438%2016.1359%2012.1548%2015.6243%2013.0618C15.112%2013.9698%2014.1546%2014.5337%2013.1003%2014.544L2.89116%2014.5439C1.84773%2014.5354%200.888457%2013.9698%200.37614%2013.061C-0.135752%2012.1529%20-0.123797%2011.0394%200.404683%2010.1508L5.50126%201.43828C6.0191%200.546865%206.97275%20-0.00120619%208.00383%205.89964e-07C9.03481%200.00120724%209.98812%200.55155%2010.4996%201.43824ZM8.73051%204.36255L7.27551%204.36255L7.27551%209.45336L8.73051%209.45336L8.73051%204.36255ZM8.72831%2010.9077C8.72831%2011.3093%208.4026%2011.6349%208.00081%2011.6349C7.59903%2011.6349%207.27332%2011.3093%207.27332%2010.9077C7.27332%2010.506%207.59903%2010.1804%208.00081%2010.1804C8.4026%2010.1804%208.72831%2010.506%208.72831%2010.9077Z'%20fill='%23F1BF0B'/%3e%3c/svg%3e", ES = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M9.84239%202.69128V1L14.9999%201V6.04246H13.286V3.92409L8.78942%208.42064L7.55658%207.18779L12.0532%202.69128L9.84239%202.69128ZM14.0194%2014.7963L14.0194%206.99373H12.3054L12.3054%2013.105L2.71569%2013.105L2.71569%203.64255L8.86185%203.64255V1.95127L1%201.95127L1%2014.7963L14.0194%2014.7963Z'%20fill='%23BABCBF'/%3e%3c/svg%3e", o4 = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20clip-path='url(%23clip0_2878_561)'%3e%3cpath%20d='M5.52545%2011.6008H10.4794C9.98334%2014.2183%208.99007%2016%208.00241%2016C7.04467%2016%206.08167%2014.3246%205.5719%2011.8364L5.52545%2011.6008H10.4794H5.52545ZM0.854008%2011.6009L4.29902%2011.6007C4.59088%2013.2668%205.08558%2014.6842%205.73298%2015.6761C3.68241%2015.0705%201.97524%2013.6665%200.971106%2011.8241L0.854008%2011.6009ZM11.7058%2011.6007L15.1508%2011.6009C14.1656%2013.5529%2012.4044%2015.0463%2010.2726%2015.6758C10.8764%2014.7496%2011.3474%2013.4534%2011.6448%2011.9305L11.7058%2011.6007L15.1508%2011.6009L11.7058%2011.6007ZM11.9482%206.40002L15.8447%206.39953C15.9497%206.91666%2016.0048%207.4519%2016.0048%208C16.0048%208.83638%2015.8765%209.64279%2015.6385%2010.4007H11.8758C11.9601%209.63447%2012.0042%208.82948%2012.0042%208C12.0042%207.63649%2011.9958%207.27768%2011.9791%206.92479L11.9482%206.40002L15.8447%206.39953L11.9482%206.40002ZM0.160074%206.39953L4.05666%206.40002C4.01966%206.92005%204.00058%207.45473%204.00058%208C4.00058%208.66359%204.02884%209.3115%204.08327%209.93641L4.12897%2010.4007H0.366322C0.128311%209.64279%200%208.83638%200%208C0%207.4519%200.0551039%206.91666%200.160074%206.39953ZM5.2624%206.39956H10.7424C10.7826%206.91615%2010.8041%207.4513%2010.8041%208C10.8041%208.67021%2010.7721%209.32022%2010.713%209.94087L10.6636%2010.4007H5.34118C5.25073%209.64396%205.20076%208.83777%205.20076%208C5.20076%207.58848%205.21282%207.18457%205.23581%206.79041L5.2624%206.39956H10.7424H5.2624ZM10.3582%200.460157L10.2718%200.323955C12.6868%201.03684%2014.6263%202.85839%2015.501%205.19933L11.8278%205.19956C11.5753%203.26574%2011.0625%201.60495%2010.3582%200.460157L10.2718%200.323955L10.3582%200.460157ZM5.63548%200.353412L5.73292%200.323985C5.02821%201.40375%204.50445%202.98767%204.22628%204.84764L4.17702%205.19956L0.503775%205.19933C1.36667%202.88998%203.26583%201.08609%205.63548%200.353412L5.73292%200.323985L5.63548%200.353412ZM8.00241%200C9.0576%200%2010.1192%202.0337%2010.574%204.94748L10.6114%205.19936H5.39337C5.82496%202.15157%206.91707%200%208.00241%200Z'%20fill='white'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0_2878_561'%3e%3crect%20width='16'%20height='16'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", i4 = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20clip-path='url(%23clip0)'%3e%3cpath%20d='M5.91304%201C2.65217%201%200%203.26223%200%206.04348C0%207.52853%200.716033%208.86413%202.0231%209.83152L1.10598%2012.5842L3.97418%2010.8084C4.77038%2011.0584%205.74185%2011.1467%206.67935%2011.0435C7.44022%2012.5163%209.15897%2013.5217%2011.1304%2013.5217C11.7296%2013.5217%2012.284%2013.409%2012.7989%2013.2554L15.1807%2014.5883L14.5163%2012.3098C15.413%2011.5652%2016%2010.5285%2016%209.34783C16%207.1875%2014.1209%205.46467%2011.7391%205.2106C11.2717%202.79212%208.82337%201%205.91304%201ZM3.82609%203.78261C4.20924%203.78261%204.52174%204.09511%204.52174%204.47826C4.52174%204.86141%204.20924%205.17391%203.82609%205.17391C3.44293%205.17391%203.13043%204.86141%203.13043%204.47826C3.13043%204.09511%203.44293%203.78261%203.82609%203.78261ZM8%203.78261C8.38315%203.78261%208.69565%204.09511%208.69565%204.47826C8.69565%204.86141%208.38315%205.17391%208%205.17391C7.61685%205.17391%207.30435%204.86141%207.30435%204.47826C7.30435%204.09511%207.61685%203.78261%208%203.78261ZM11.1304%205.86957C13.4769%205.86957%2015.3043%207.44701%2015.3043%209.34783C15.3043%2010.3764%2014.7799%2011.2785%2013.9144%2011.9198L13.7201%2012.0652L14.0367%2013.1508L12.9062%2012.5163L12.7595%2012.5652C12.2731%2012.7283%2011.7174%2012.8261%2011.1304%2012.8261C8.78397%2012.8261%206.95652%2011.2486%206.95652%209.34783C6.95652%207.44701%208.78397%205.86957%2011.1304%205.86957ZM9.56522%207.95652C9.28668%207.95652%209.04348%208.19973%209.04348%208.47826C9.04348%208.75679%209.28668%209%209.56522%209C9.84375%209%2010.087%208.75679%2010.087%208.47826C10.087%208.19973%209.84375%207.95652%209.56522%207.95652ZM12.6957%207.95652C12.4171%207.95652%2012.1739%208.19973%2012.1739%208.47826C12.1739%208.75679%2012.4171%209%2012.6957%209C12.9742%209%2013.2174%208.75679%2013.2174%208.47826C13.2174%208.19973%2012.9742%207.95652%2012.6957%207.95652Z'%20/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0'%3e%3crect%20width='16'%20height='16'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", a4 = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20clip-path='url(%23clip0)'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M13.9651%2013.2098C14.8029%2013.0935%2015.4811%2012.4727%2015.6407%2011.6582C15.8004%2010.7662%2015.96%209.44727%2016%207.81818C16%206.18909%2015.8004%204.87018%2015.6407%203.97818C15.4815%203.16364%2014.8029%202.54291%2013.9651%202.42655C12.6084%202.23273%2010.4538%202%207.98%202C5.50618%202%203.31164%202.23273%201.99491%202.42655C1.15709%202.54291%200.478909%203.16364%200.319273%203.97818C0.159636%204.87018%200%206.18909%200%207.81818C0%209.44727%200.159636%2010.7662%200.319273%2011.6582C0.478545%2012.4727%201.15709%2013.0935%201.99491%2013.2098C3.35164%2013.4036%205.54618%2013.6364%207.98%2013.6364C10.4538%2013.6364%2012.6484%2013.4036%2013.9651%2013.2098ZM6.18182%205.06651V10.5701C6.18182%2010.8407%206.48291%2011.0018%206.708%2010.8523L10.836%208.10033C11.0371%207.96615%2011.0371%207.67088%2010.836%207.53706L6.708%204.78506C6.48291%204.63488%206.18182%204.79633%206.18182%205.06651Z'%20/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0'%3e%3crect%20width='16'%20height='16'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", IS = "data:image/svg+xml,%3csvg%20width='22'%20height='16'%20viewBox='0%200%2022%2016%20'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20filter='url(%23filter0_d_5985_49497)'%3e%3cmask%20id='mask0_5985_49497'%20style='mask-type:alpha'%20maskUnits='userSpaceOnUse'%20x='3'%20y='2'%20width='16'%20height='12'%3e%3crect%20x='3'%20y='2'%20width='16'%20height='12'%20fill='white'/%3e%3c/mask%3e%3cg%20mask='url(%23mask0_5985_49497)'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M3%202V14H19V2H3Z'%20fill='%23AF0100'/%3e%3cmask%20id='mask1_5985_49497'%20style='mask-type:alpha'%20maskUnits='userSpaceOnUse'%20x='3'%20y='2'%20width='16'%20height='12'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M3%202V14H19V2H3Z'%20fill='white'/%3e%3c/mask%3e%3cg%20mask='url(%23mask1_5985_49497)'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M3%202V6H19V2H3Z'%20fill='%233CA5D9'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M3%2010V14H19V10H3Z'%20fill='%2373BE4A'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M11.581%209.45333C10.9075%209.29804%2010.3805%208.76856%2010.3875%207.9916C10.394%207.2643%2010.8632%206.64905%2011.6039%206.48185C12.3446%206.31465%2012.9962%206.66724%2012.9962%206.66724C12.7921%206.21328%2012.0814%205.89496%2011.4984%205.89649C10.4133%205.89934%209.2556%206.72775%209.24422%207.9928C9.23242%209.30432%2010.4806%2010.0499%2011.5792%2010.047C12.4598%2010.0447%2012.8782%209.47795%2012.965%209.23694C12.965%209.23694%2012.2545%209.60862%2011.581%209.45333ZM12.009%208.71035L12.5968%208.30133L13.1846%208.71035L12.9772%208.02494L13.5479%207.59231L12.8319%207.57772L12.5968%206.90133L12.3617%207.57772L11.6457%207.59231L12.2164%208.02494L12.009%208.71035Z'%20fill='%23F7FCFF'/%3e%3c/g%3e%3c/g%3e%3crect%20x='3'%20y='2'%20width='16'%20height='12'%20fill='url(%23paint0_linear_5985_49497)'%20style='mix-blend-mode:overlay'/%3e%3c/g%3e%3cdefs%3e%3cfilter%20id='filter0_d_5985_49497'%20x='0'%20y='1'%20width='22'%20height='18'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeFlood%20flood-opacity='0'%20result='BackgroundImageFix'/%3e%3cfeColorMatrix%20in='SourceAlpha'%20type='matrix'%20values='0%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%20127%200'%20result='hardAlpha'/%3e%3cfeOffset%20dy='2'/%3e%3cfeGaussianBlur%20stdDeviation='1.5'/%3e%3cfeColorMatrix%20type='matrix'%20values='0%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200.1%200'/%3e%3cfeBlend%20mode='normal'%20in2='BackgroundImageFix'%20result='effect1_dropShadow_5985_49497'/%3e%3cfeBlend%20mode='normal'%20in='SourceGraphic'%20in2='effect1_dropShadow_5985_49497'%20result='shape'/%3e%3c/filter%3e%3clinearGradient%20id='paint0_linear_5985_49497'%20x1='11'%20y1='2'%20x2='11'%20y2='14'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='white'%20stop-opacity='0.7'/%3e%3cstop%20offset='1'%20stop-opacity='0.3'/%3e%3c/linearGradient%3e%3c/defs%3e%3c/svg%3e", PS = "data:image/svg+xml,%3csvg%20width='22'%20height='16'%20viewBox='0%200%2022%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20filter='url(%23filter0_d)'%3e%3cmask%20id='mask0'%20mask-type='alpha'%20maskUnits='userSpaceOnUse'%20x='3'%20y='2'%20width='16'%20height='12'%3e%3crect%20x='3'%20y='2'%20width='16'%20height='12'%20fill='white'/%3e%3c/mask%3e%3cg%20mask='url(%23mask0)'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M3%202H19V14H3V2Z'%20fill='%23E31D1C'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M3%203V4H19V3H3ZM3%205V6H19V5H3ZM3%208V7H19V8H3ZM3%209V10H19V9H3ZM3%2012V11H19V12H3ZM3%2014V13H19V14H3Z'%20fill='%23F7FCFF'/%3e%3crect%20x='3'%20y='2'%20width='9'%20height='7'%20fill='%232E42A5'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M4.04005%204.17375L4.56997%203.80462L4.98103%204.10055H4.74829L5.21896%204.51685L5.05999%205.10055H4.811L4.56923%204.56445L4.36305%205.10055H3.74829L4.21896%205.51685L4.04005%206.17375L4.56997%205.80462L4.98103%206.10055H4.74829L5.21896%206.51685L5.05999%207.10055H4.811L4.56923%206.56445L4.36305%207.10055H3.74829L4.21896%207.51685L4.04005%208.17375L4.56997%207.80462L5.08271%208.17375L4.92329%207.51685L5.33506%207.10055H5.14514L5.56997%206.80462L5.98103%207.10055H5.74829L6.21896%207.51685L6.04005%208.17375L6.56997%207.80462L7.08271%208.17375L6.92329%207.51685L7.33506%207.10055H7.14514L7.56997%206.80462L7.98103%207.10055H7.74829L8.21896%207.51685L8.04005%208.17375L8.56997%207.80462L9.08271%208.17375L8.92329%207.51685L9.33506%207.10055H9.14514L9.56997%206.80462L9.98103%207.10055H9.74829L10.219%207.51685L10.0401%208.17375L10.57%207.80462L11.0827%208.17375L10.9233%207.51685L11.3351%207.10055H10.811L10.5692%206.56445L10.363%207.10055H10.0649L9.92329%206.51685L10.3351%206.10055H10.1451L10.57%205.80462L11.0827%206.17375L10.9233%205.51685L11.3351%205.10055H10.811L10.5692%204.56445L10.363%205.10055H10.0649L9.92329%204.51685L10.3351%204.10055H10.1451L10.57%203.80462L11.0827%204.17375L10.9233%203.51685L11.3351%203.10055H10.811L10.5692%202.56445L10.363%203.10055H9.74829L10.219%203.51685L10.06%204.10055H9.811L9.56923%203.56445L9.36305%204.10055H9.06494L8.92329%203.51685L9.33506%203.10055H8.811L8.56923%202.56445L8.36305%203.10055H7.74829L8.21896%203.51685L8.05999%204.10055H7.811L7.56923%203.56445L7.36305%204.10055H7.06494L6.92329%203.51685L7.33506%203.10055H6.811L6.56923%202.56445L6.36305%203.10055H5.74829L6.21896%203.51685L6.05999%204.10055H5.811L5.56923%203.56445L5.36305%204.10055H5.06494L4.92329%203.51685L5.33506%203.10055H4.811L4.56923%202.56445L4.36305%203.10055H3.74829L4.21896%203.51685L4.04005%204.17375ZM10.06%206.10055L10.219%205.51685L9.74829%205.10055H9.98103L9.56997%204.80462L9.14514%205.10055H9.33506L8.92329%205.51685L9.06494%206.10055H9.36305L9.56923%205.56445L9.811%206.10055H10.06ZM8.98103%206.10055L8.56997%205.80462L8.14514%206.10055H8.33506L7.92329%206.51685L8.06494%207.10055H8.36305L8.56923%206.56445L8.811%207.10055H9.05999L9.21896%206.51685L8.74829%206.10055H8.98103ZM7.21896%206.51685L7.05999%207.10055H6.811L6.56923%206.56445L6.36305%207.10055H6.06494L5.92329%206.51685L6.33506%206.10055H6.14514L6.56997%205.80462L6.98103%206.10055H6.74829L7.21896%206.51685ZM7.36305%206.10055H7.06494L6.92329%205.51685L7.33506%205.10055H7.14514L7.56997%204.80462L7.98103%205.10055H7.74829L8.21896%205.51685L8.05999%206.10055H7.811L7.56923%205.56445L7.36305%206.10055ZM6.05999%206.10055L6.21896%205.51685L5.74829%205.10055H5.98103L5.56997%204.80462L5.14514%205.10055H5.33506L4.92329%205.51685L5.06494%206.10055H5.36305L5.56923%205.56445L5.811%206.10055H6.05999ZM9.21896%204.51685L9.05999%205.10055H8.811L8.56923%204.56445L8.36305%205.10055H8.06494L7.92329%204.51685L8.33506%204.10055H8.14514L8.56997%203.80462L8.98103%204.10055H8.74829L9.21896%204.51685ZM6.98103%204.10055L6.56997%203.80462L6.14514%204.10055H6.33506L5.92329%204.51685L6.06494%205.10055H6.36305L6.56923%204.56445L6.811%205.10055H7.05999L7.21896%204.51685L6.74829%204.10055H6.98103Z'%20fill='%23F7FCFF'/%3e%3c/g%3e%3crect%20x='3'%20y='2'%20width='16'%20height='12'%20fill='url(%23paint0_linear)'%20style='mix-blend-mode:overlay'/%3e%3c/g%3e%3cdefs%3e%3cfilter%20id='filter0_d'%20x='0'%20y='1'%20width='22'%20height='18'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeFlood%20flood-opacity='0'%20result='BackgroundImageFix'/%3e%3cfeColorMatrix%20in='SourceAlpha'%20type='matrix'%20values='0%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%20127%200'/%3e%3cfeOffset%20dy='2'/%3e%3cfeGaussianBlur%20stdDeviation='1.5'/%3e%3cfeColorMatrix%20type='matrix'%20values='0%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200.1%200'/%3e%3cfeBlend%20mode='normal'%20in2='BackgroundImageFix'%20result='effect1_dropShadow'/%3e%3cfeBlend%20mode='normal'%20in='SourceGraphic'%20in2='effect1_dropShadow'%20result='shape'/%3e%3c/filter%3e%3clinearGradient%20id='paint0_linear'%20x1='11'%20y1='2'%20x2='11'%20y2='14'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='white'%20stop-opacity='0.7'/%3e%3cstop%20offset='1'%20stop-opacity='0.3'/%3e%3c/linearGradient%3e%3c/defs%3e%3c/svg%3e", kS = "data:image/svg+xml,%3csvg%20width='22'%20height='16'%20viewBox='0%200%2022%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20filter='url(%23filter0_d_5985_49731)'%3e%3cg%20clip-path='url(%23clip0_5985_49731)'%3e%3cmask%20id='mask0_5985_49731'%20style='mask-type:alpha'%20maskUnits='userSpaceOnUse'%20x='1'%20y='0'%20width='20'%20height='15'%3e%3crect%20x='1'%20width='20'%20height='15'%20fill='white'/%3e%3c/mask%3e%3cg%20mask='url(%23mask0_5985_49731)'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M1%200V15H21V0H1Z'%20fill='%23FFB400'/%3e%3cmask%20id='mask1_5985_49731'%20style='mask-type:alpha'%20maskUnits='userSpaceOnUse'%20x='1'%20y='0'%20width='20'%20height='15'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M1%200V15H21V0H1Z'%20fill='white'/%3e%3c/mask%3e%3cg%20mask='url(%23mask1_5985_49731)'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M1%200V3.75H21V0H1Z'%20fill='%23C51918'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M1%2011.25V15H21V11.25H1Z'%20fill='%23C51918'/%3e%3crect%20x='4.12891'%20y='6.41992'%20width='0.7'%20height='3.64'%20fill='%23F1F9FF'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M5.10961%205.79004H3.84961V6.14004H4.05961V6.42004H4.89961V6.14004H5.10961V5.79004Z'%20fill='%23C88A02'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M4.89961%2010.2697H5.10961V10.6197H3.84961V10.2697H4.05961V9.98975H4.89961V10.2697Z'%20fill='%23C88A02'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M4.48023%205.85984C4.63257%205.85984%204.64805%205.80248%204.73792%205.71681C4.80771%205.65029%204.97023%205.56778%204.97023%205.47484C4.97023%205.26221%204.75085%205.08984%204.48023%205.08984C4.20961%205.08984%203.99023%205.26221%203.99023%205.47484C3.99023%205.57839%204.10216%205.64762%204.18679%205.71681C4.27595%205.78971%204.3414%205.85984%204.48023%205.85984Z'%20fill='%23AD1619'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M3.84961%2010.6196H5.10961V11.1796C5.10961%2011.1796%204.95211%2011.1096%204.79461%2011.1096C4.63711%2011.1096%204.47961%2011.1796%204.47961%2011.1796C4.47961%2011.1796%204.32211%2011.1096%204.16461%2011.1096C4.00711%2011.1096%203.84961%2011.1796%203.84961%2011.1796V10.6196Z'%20fill='%23005BBF'/%3e%3cmask%20id='mask2_5985_49731'%20style='mask-type:alpha'%20maskUnits='userSpaceOnUse'%20x='3'%20y='10'%20width='3'%20height='2'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M3.84961%2010.6196H5.10961V11.1796C5.10961%2011.1796%204.95211%2011.1096%204.79461%2011.1096C4.63711%2011.1096%204.47961%2011.1796%204.47961%2011.1796C4.47961%2011.1796%204.32211%2011.1096%204.16461%2011.1096C4.00711%2011.1096%203.84961%2011.1796%203.84961%2011.1796V10.6196Z'%20fill='white'/%3e%3c/mask%3e%3cg%20mask='url(%23mask2_5985_49731)'%3e%3cpath%20d='M3.83805%2011.0697L3.81055%2011.0026C3.92403%2010.9521%204.03792%2010.9268%204.15199%2010.9268C4.22568%2010.9268%204.26416%2010.937%204.32958%2010.9661C4.38705%2010.9917%204.41683%2010.9997%204.47968%2010.9997C4.54252%2010.9997%204.57231%2010.9917%204.62977%2010.9661C4.69519%2010.937%204.73367%2010.9268%204.80737%2010.9268C4.92143%2010.9268%205.03532%2010.9521%205.14881%2011.0026L5.1213%2011.0697C5.01633%2011.0229%204.91176%2010.9997%204.80737%2010.9997C4.74452%2010.9997%204.71473%2011.0076%204.65727%2011.0332C4.59185%2011.0623%204.55337%2011.0726%204.47968%2011.0726C4.40598%2011.0726%204.3675%2011.0623%204.30208%2011.0332C4.24462%2011.0076%204.21483%2010.9997%204.15199%2010.9997C4.04759%2010.9997%203.94302%2011.0229%203.83805%2011.0697Z'%20fill='white'/%3e%3cpath%20d='M3.83805%2010.8597L3.81055%2010.7926C3.92403%2010.7421%204.03792%2010.7168%204.15199%2010.7168C4.22568%2010.7168%204.26416%2010.7271%204.32958%2010.7562C4.38705%2010.7818%204.41683%2010.7897%204.47968%2010.7897C4.54252%2010.7897%204.57231%2010.7818%204.62977%2010.7562C4.69519%2010.7271%204.73367%2010.7168%204.80737%2010.7168C4.92143%2010.7168%205.03532%2010.7421%205.14881%2010.7926L5.1213%2010.8597C5.01633%2010.813%204.91176%2010.7897%204.80737%2010.7897C4.74452%2010.7897%204.71473%2010.7977%204.65727%2010.8232C4.59185%2010.8524%204.55337%2010.8626%204.47968%2010.8626C4.40598%2010.8626%204.3675%2010.8524%204.30208%2010.8232C4.24462%2010.7977%204.21483%2010.7897%204.15199%2010.7897C4.04759%2010.7897%203.94302%2010.813%203.83805%2010.8597Z'%20fill='white'/%3e%3c/g%3e%3crect%20x='10.9902'%20y='6.41992'%20width='0.7'%20height='3.64'%20fill='%23F1F9FF'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M11.969%205.79004H10.709V6.14004H10.919V6.42004H11.759V6.14004H11.969V5.79004Z'%20fill='%23C88A02'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M11.759%2010.2697H11.969V10.6197H10.709V10.2697H10.919V9.98975H11.759V10.2697Z'%20fill='%23C88A02'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M11.3396%205.85984C11.4919%205.85984%2011.5074%205.80248%2011.5973%205.71681C11.6671%205.65029%2011.8296%205.56778%2011.8296%205.47484C11.8296%205.26221%2011.6102%205.08984%2011.3396%205.08984C11.069%205.08984%2010.8496%205.26221%2010.8496%205.47484C10.8496%205.57839%2010.9615%205.64762%2011.0462%205.71681C11.1353%205.78971%2011.2008%205.85984%2011.3396%205.85984Z'%20fill='%23AD1619'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M10.709%2010.6196H11.969V11.1796C11.969%2011.1796%2011.8115%2011.1096%2011.654%2011.1096C11.4965%2011.1096%2011.339%2011.1796%2011.339%2011.1796C11.339%2011.1796%2011.1815%2011.1096%2011.024%2011.1096C10.8665%2011.1096%2010.709%2011.1796%2010.709%2011.1796V10.6196Z'%20fill='%23005BBF'/%3e%3cmask%20id='mask3_5985_49731'%20style='mask-type:alpha'%20maskUnits='userSpaceOnUse'%20x='10'%20y='10'%20width='2'%20height='2'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M10.709%2010.6196H11.969V11.1796C11.969%2011.1796%2011.8115%2011.1096%2011.654%2011.1096C11.4965%2011.1096%2011.339%2011.1796%2011.339%2011.1796C11.339%2011.1796%2011.1815%2011.1096%2011.024%2011.1096C10.8665%2011.1096%2010.709%2011.1796%2010.709%2011.1796V10.6196Z'%20fill='white'/%3e%3c/mask%3e%3cg%20mask='url(%23mask3_5985_49731)'%3e%3cpath%20d='M10.6974%2011.0697L10.6699%2011.0026C10.7834%2010.9521%2010.8973%2010.9268%2011.0114%2010.9268C11.0851%2010.9268%2011.1235%2010.937%2011.189%2010.9661C11.2464%2010.9917%2011.2762%2010.9997%2011.3391%2010.9997C11.4019%2010.9997%2011.4317%2010.9917%2011.4891%2010.9661C11.5546%2010.937%2011.593%2010.9268%2011.6667%2010.9268C11.7808%2010.9268%2011.8947%2010.9521%2012.0082%2011.0026L11.9807%2011.0697C11.8757%2011.0229%2011.7711%2010.9997%2011.6667%2010.9997C11.6039%2010.9997%2011.5741%2011.0076%2011.5166%2011.0332C11.4512%2011.0623%2011.4127%2011.0726%2011.3391%2011.0726C11.2654%2011.0726%2011.2269%2011.0623%2011.1615%2011.0332C11.104%2011.0076%2011.0742%2010.9997%2011.0114%2010.9997C10.907%2010.9997%2010.8024%2011.0229%2010.6974%2011.0697Z'%20fill='white'/%3e%3cpath%20d='M10.6974%2010.8597L10.6699%2010.7926C10.7834%2010.7421%2010.8973%2010.7168%2011.0114%2010.7168C11.0851%2010.7168%2011.1235%2010.7271%2011.189%2010.7562C11.2464%2010.7818%2011.2762%2010.7897%2011.3391%2010.7897C11.4019%2010.7897%2011.4317%2010.7818%2011.4891%2010.7562C11.5546%2010.7271%2011.593%2010.7168%2011.6667%2010.7168C11.7808%2010.7168%2011.8947%2010.7421%2012.0082%2010.7926L11.9807%2010.8597C11.8757%2010.813%2011.7711%2010.7897%2011.6667%2010.7897C11.6039%2010.7897%2011.5741%2010.7977%2011.5166%2010.8232C11.4512%2010.8524%2011.4127%2010.8626%2011.3391%2010.8626C11.2654%2010.8626%2011.2269%2010.8524%2011.1615%2010.8232C11.104%2010.7977%2011.0742%2010.7897%2011.0114%2010.7897C10.907%2010.7897%2010.8024%2010.813%2010.6974%2010.8597Z'%20fill='white'/%3e%3c/g%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M4.11723%209.79969C4.24343%209.64667%204.314%209.50748%204.314%209.35964C4.314%209.26643%204.28626%209.18591%204.23766%209.12014L4.24588%209.11645C4.24512%209.11679%204.38433%209.05611%204.43279%209.03287C4.52289%208.98967%204.60226%208.94392%204.67965%208.88764C4.72905%208.85171%204.79525%208.81257%204.89617%208.75839L4.991%208.70795L5.0166%208.69435C5.06565%208.66818%205.10217%208.64813%205.1361%208.62844C5.24183%208.56712%205.3117%208.51643%205.36514%208.44866C5.49172%208.28815%205.46544%208.07058%205.28807%207.94982C5.20117%207.89065%205.0839%207.8567%204.91201%207.82998L4.87641%207.82447L4.66616%207.79187C4.5839%207.77896%204.51051%207.7669%204.44506%207.75547C4.87542%207.68386%205.48994%207.71018%205.76025%207.84974L6.01716%207.35215C5.46632%207.06775%204.21124%207.09679%203.74241%207.41966C3.39854%207.65648%203.44468%208.01445%203.80246%208.1686C3.95197%208.23301%204.14686%208.27575%204.50751%208.3337C4.44708%208.36876%204.39697%208.40079%204.35028%208.43474C4.30293%208.46917%204.2522%208.49842%204.19067%208.52792C4.16125%208.54203%204.07415%208.58027%204.0342%208.59782L4.03416%208.59783L4.03415%208.59784L4.01408%208.60668C3.72265%208.73919%203.58121%208.9225%203.62348%209.25342L3.64636%209.43255L3.68739%209.44516L4.11723%209.79969ZM3.75699%209.33676L3.7561%209.33933L3.75678%209.33751L3.75699%209.33676ZM11.441%209.35964C11.441%209.50748%2011.5115%209.64667%2011.6378%209.79969L12.0676%209.44516L12.1086%209.43255L12.1315%209.25342C12.1738%208.9225%2012.0323%208.73919%2011.7409%208.60668L11.7208%208.59784L11.7207%208.5978C11.6808%208.58025%2011.5937%208.54202%2011.5643%208.52792C11.5028%208.49842%2011.452%208.46917%2011.4047%208.43474C11.358%208.40079%2011.3079%208.36876%2011.2475%208.3337C11.6081%208.27575%2011.803%208.23301%2011.9525%208.1686C12.3103%208.01445%2012.3564%207.65648%2012.0126%207.41966C11.5437%207.09679%2010.2887%207.06775%209.73781%207.35215L9.99472%207.84974C10.265%207.71018%2010.8796%207.68386%2011.3099%207.75547C11.2445%207.7669%2011.1711%207.77896%2011.0888%207.79187L10.8785%207.82447L10.843%207.82998C10.6711%207.8567%2010.5538%207.89065%2010.4669%207.94982C10.2895%208.07058%2010.2633%208.28815%2010.3898%208.44866C10.4433%208.51643%2010.5131%208.56712%2010.6189%208.62845C10.6528%208.64813%2010.6893%208.66818%2010.7384%208.69435L10.764%208.70798L10.8588%208.75839C10.9597%208.81257%2011.0259%208.85171%2011.0753%208.88764C11.1527%208.94392%2011.2321%208.98967%2011.3222%209.03287C11.3707%209.05611%2011.5099%209.11679%2011.5091%209.11645L11.5173%209.12014C11.4687%209.18591%2011.441%209.26643%2011.441%209.35964Z'%20fill='%23AD1619'/%3e%3cpath%20d='M4.701%207.75L4.90762%207.79274V8.1007C4.68756%208.27629%204.12891%208.57223%204.12891%208.57223V7.75H4.701Z'%20fill='%23F1F9FF'/%3e%3cpath%20d='M11.1955%207.75L10.9889%207.79274V8.1007C11.2089%208.27629%2011.7676%208.57223%2011.7676%208.57223V7.75H11.1955Z'%20fill='%23F1F9FF'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M10.2357%204.50361V4.40112C9.87565%204.14272%209.4986%204.01352%209.10456%204.01352C8.72679%203.84635%208.34442%203.78145%207.95744%203.81885C7.95755%203.81765%207.9576%203.81704%207.9576%203.81704C7.37574%203.76011%206.78934%204.01352%206.78934%204.01352C6.19828%204.01352%205.6582%204.40112%205.6582%204.40112V4.50361L6.36422%205.21269C6.36422%205.21269%206.56295%205.89519%207.95473%205.73479V5.73652C7.95473%205.73652%208.87619%205.71137%208.94094%205.68983C8.96663%205.68129%208.99328%205.67351%209.0205%205.66556C9.20099%205.61287%209.40703%205.55271%209.52968%205.21269L10.2357%204.50361ZM7.95473%203.8502C7.93463%204.08628%207.81991%205.50936%207.95473%205.72999V3.8502Z'%20fill='%23AD1619'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M6.19544%205.09358L6.19591%205.09142L5.69922%204.62412L5.74718%204.57313L6.21326%205.01163L6.22519%204.95678C6.30144%204.97336%206.35717%204.97945%206.38966%204.976V4.88088L6.49297%204.93679C6.54379%204.96429%206.61657%204.97168%206.71242%204.95609C6.78282%204.94463%206.83033%204.86287%206.84586%204.68864L6.87722%204.33691L6.98241%204.67401C7.03%204.82654%207.10262%204.89378%207.20599%204.89378C7.30696%204.89378%207.34754%204.85677%207.35202%204.76347L7.36473%204.49886L7.48439%204.73521C7.5275%204.82035%207.58696%204.85899%207.67149%204.85899C7.7924%204.85899%207.87316%204.75819%207.87316%204.60004H7.87544H8.01316H8.01544C8.01544%204.75819%208.09621%204.85899%208.21711%204.85899C8.30165%204.85899%208.3611%204.82035%208.40421%204.73521L8.52388%204.49886L8.53658%204.76347C8.54106%204.85677%208.58165%204.89378%208.68261%204.89378C8.78599%204.89378%208.8586%204.82654%208.9062%204.67401L9.01139%204.33691L9.04275%204.68864C9.05828%204.86287%209.10578%204.94463%209.17619%204.95609C9.27204%204.97168%209.34481%204.96429%209.39563%204.93679L9.49895%204.88088V4.976C9.53143%204.97945%209.58717%204.97336%209.66341%204.95678L9.68555%205.05857L10.2015%204.57313L10.2495%204.62412L9.60741%205.22819C9.51374%205.40071%209.46656%205.51458%209.46656%205.56188C9.46656%205.63404%209.27882%205.67687%208.91241%205.72086C8.62535%205.75533%208.28658%205.77846%208.00948%205.78192V5.78237L7.97435%205.78225L7.93922%205.78237V5.78192C7.66211%205.77846%207.32334%205.75533%207.03629%205.72086C6.66987%205.67687%206.48213%205.63404%206.48213%205.56188C6.48213%205.55293%206.48044%205.5416%206.47707%205.52794C6.44012%205.48089%206.41414%205.40391%206.39686%205.33447C6.38064%205.302%206.36211%205.26655%206.34128%205.22819L6.19903%205.09436L6.19544%205.09358ZM9.63635%205.10485C9.52171%205.12514%209.43893%205.12309%209.395%205.08733C9.3263%205.10732%209.24571%205.10924%209.1537%205.09427C9.05543%205.07828%208.98699%205.01291%208.94581%204.90447C8.89205%204.97296%208.82408%205.01525%208.74265%205.02892C9.1906%205.09245%209.50439%205.18174%209.50439%205.18174C9.50439%205.18174%209.49665%205.24808%209.47784%205.32608C9.49775%205.28525%209.52134%205.23988%209.54861%205.1898L9.55536%205.18105L9.63635%205.10485ZM8.53127%205.00231C8.49231%204.98295%208.4612%204.95488%208.43871%204.91871C8.40531%204.9482%208.36733%204.96977%208.32514%204.98308C8.39557%204.98847%208.46444%204.99498%208.53127%205.00231ZM8.07803%204.96946C8.0235%204.94426%207.97816%204.90391%207.9443%204.85221C7.91068%204.90355%207.86575%204.94369%207.81174%204.96893C7.84373%204.96797%207.87592%204.9673%207.90825%204.96694V4.96662L7.93632%204.9667L7.96439%204.96662V4.96694C8.0025%204.96737%208.0404%204.96822%208.07803%204.96946ZM6.38824%205.17626L6.32298%205.11486C6.40132%205.12263%206.45931%205.11525%206.4936%205.08733C6.56231%205.10732%206.64289%205.10924%206.73491%205.09427C6.83318%205.07828%206.90161%205.01291%206.94279%204.90447C6.995%204.97098%207.0606%205.01277%207.13891%205.02766C6.75269%205.08192%206.46454%205.15575%206.38824%205.17626ZM7.56043%204.98211C7.49261%204.98715%207.42621%204.99324%207.36164%205.00012C7.39859%204.98086%207.42824%204.95354%207.4499%204.91871C7.48249%204.94749%207.51945%204.96873%207.56043%204.98211ZM9.28252%205.56325C9.33156%205.5862%209.37088%205.5633%209.40196%205.51936C9.39927%205.53149%209.39759%205.54247%209.39691%205.5523C9.3928%205.55498%209.38651%205.55822%209.37825%205.56169C9.35519%205.57139%209.31998%205.58171%209.27417%205.59216C9.18412%205.6127%209.05596%205.63313%208.90406%205.65136C8.60745%205.68698%208.25474%205.71041%207.97435%205.71225C7.69395%205.71041%207.34125%205.68698%207.04463%205.65136C6.89274%205.63313%206.76457%205.6127%206.67453%205.59216C6.63613%205.5834%206.60518%205.57473%206.58259%205.56644C6.58507%205.5655%206.58759%205.56443%206.59012%205.56325C6.74304%205.49169%207.75422%205.42455%207.93632%205.41296C8.11842%205.42455%209.1296%205.49169%209.28252%205.56325ZM9.47535%205.55042L9.47429%205.55165L9.47493%205.55076L9.47535%205.55042Z'%20fill='%23C88A02'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M7.94437%203.34187C8.06035%203.34187%208.15437%203.24785%208.15437%203.13187C8.15437%203.0159%208.06035%202.92188%207.94437%202.92188C7.8284%202.92188%207.73438%203.0159%207.73438%203.13187C7.73438%203.24785%207.8284%203.34187%207.94437%203.34187Z'%20fill='%23005BBF'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M7.80905%204.37318C7.81353%204.39622%207.82053%204.41768%207.82937%204.4368C7.80225%204.42644%207.77005%204.42044%207.73552%204.42044C7.63887%204.42044%207.56052%204.46745%207.56052%204.52544C7.56052%204.58343%207.63887%204.63044%207.73552%204.63044C7.83217%204.63044%207.91052%204.58343%207.91052%204.52544C7.91052%204.58343%207.98887%204.63044%208.08552%204.63044C8.18217%204.63044%208.26052%204.58343%208.26052%204.52544C8.26052%204.46745%208.18217%204.42044%208.08552%204.42044C8.06119%204.42044%208.03802%204.42342%208.01696%204.4288C8.02204%204.4001%208.02182%204.36718%208.0152%204.33311C7.99675%204.23823%207.93566%204.17029%207.87873%204.18136C7.82181%204.19242%207.79061%204.2783%207.80905%204.37318ZM7.91052%204.52544L7.91044%204.52224L7.91059%204.52229L7.91052%204.52544ZM6.77937%204.5068C6.77053%204.48768%206.76353%204.46622%206.75905%204.44318C6.74061%204.3483%206.77181%204.26242%206.82873%204.25136C6.88566%204.24029%206.94675%204.30823%206.9652%204.40311C6.97182%204.43718%206.97204%204.4701%206.96696%204.4988C6.98802%204.49342%207.01119%204.49044%207.03552%204.49044C7.13217%204.49044%207.21052%204.53745%207.21052%204.59544C7.21052%204.65343%207.13217%204.70044%207.03552%204.70044C6.93887%204.70044%206.86052%204.65343%206.86052%204.59544L6.86059%204.59229L6.86044%204.59224L6.86052%204.59544C6.86052%204.65343%206.78217%204.70044%206.68552%204.70044C6.58887%204.70044%206.51052%204.65343%206.51052%204.59544C6.51052%204.53745%206.58887%204.49044%206.68552%204.49044C6.72005%204.49044%206.75225%204.49644%206.77937%204.5068ZM8.97172%204.57079C8.96365%204.62822%208.87952%204.66387%208.78381%204.65041C8.6881%204.63696%208.61706%204.57951%208.62513%204.52208C8.6332%204.46465%208.71733%204.42901%208.81304%204.44246C8.84724%204.44726%208.87829%204.45769%208.90371%204.47172C8.89761%204.45156%208.89367%204.42933%208.89244%204.40589C8.88738%204.30937%208.93023%204.22867%208.98814%204.22563C9.04605%204.2226%209.09709%204.29838%209.10215%204.3949C9.10397%204.42956%209.09961%204.46219%209.09059%204.48991C9.11218%204.48751%209.13554%204.48778%209.15963%204.49117C9.25534%204.50462%209.32639%204.56208%209.31832%204.6195C9.31025%204.67693%209.22612%204.71258%209.13041%204.69912C9.0347%204.68567%208.96365%204.62822%208.97172%204.57079ZM8.97172%204.57079L8.97209%204.56761L8.97224%204.56768L8.97172%204.57079ZM9.63823%204.84845C9.72357%204.89382%209.81482%204.8891%209.84204%204.8379L9.84348%204.83503C9.85189%204.84393%209.86184%204.85041%209.87319%204.85388C9.92865%204.87083%209.99651%204.80965%2010.0248%204.71722C10.053%204.62479%2010.031%204.53612%209.97552%204.51917C9.92006%204.50221%209.8522%204.5634%209.82394%204.65582C9.81708%204.67828%209.81318%204.70051%209.81201%204.72154C9.79293%204.69966%209.76732%204.67925%209.73682%204.66303C9.65149%204.61766%209.56024%204.62238%209.53301%204.67358C9.50579%204.72479%209.5529%204.80308%209.63823%204.84845ZM6.20353%204.86989C6.11819%204.91527%206.02694%204.91054%205.99972%204.85934C5.99921%204.8584%205.99874%204.85744%205.99828%204.85647C5.98988%204.86537%205.97992%204.87185%205.96857%204.87532C5.91312%204.89227%205.84525%204.83109%205.817%204.73866C5.78874%204.64624%205.81079%204.55757%205.86624%204.54061C5.9217%204.52366%205.98956%204.58484%206.01782%204.67727C6.02468%204.69972%206.02858%204.72195%206.02975%204.74299C6.04883%204.7211%206.07445%204.70069%206.10494%204.68447C6.19028%204.6391%206.28152%204.64382%206.30875%204.69503C6.33597%204.74623%206.28886%204.82452%206.20353%204.86989Z'%20fill='%23C88A02'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M7.8663%202.54785H8.01213V2.63998H8.10742V2.78581H8.01213V3.07748H8.10742V3.22331H7.76953V3.07748H7.8663V2.78581H7.76953V2.63998H7.8663V2.54785Z'%20fill='%23C88A02'/%3e%3crect%20x='7.83984'%20y='3.33984'%20width='0.28'%20height='0.91'%20fill='%23C88A02'/%3e%3cpath%20d='M6.71286%203.49259L6.71164%203.56258C6.09095%203.55174%205.73492%203.64232%205.64454%203.82285C5.5511%204.0095%205.56848%204.23638%205.6994%204.5059L5.63644%204.53649C5.49675%204.24893%205.47767%203.99981%205.58194%203.79152C5.68928%203.57712%206.06591%203.4813%206.71286%203.49259Z'%20fill='white'/%3e%3cpath%20d='M6.83246%204.11321L6.79657%204.17332C6.6614%204.09261%206.59375%203.95487%206.59375%203.76506C6.59375%203.49226%206.73428%203.33229%207.04512%203.22281C7.24351%203.15295%207.51452%203.18159%207.8589%203.30645L7.83504%203.37226C7.50444%203.2524%207.24863%203.22536%207.06838%203.28884C6.78326%203.38925%206.66375%203.5253%206.66375%203.76506C6.66375%203.93163%206.71994%204.04603%206.83246%204.11321Z'%20fill='white'/%3e%3cpath%20d='M5.78714%204.39857L5.65505%204.44497C5.518%204.05475%205.55714%203.78974%205.79132%203.67543C5.99768%203.5747%206.29842%203.5337%206.69504%203.54977L6.68937%203.68966C6.31385%203.67444%206.03447%203.71252%205.85274%203.80124C5.69883%203.87636%205.67068%204.06698%205.78714%204.39857Z'%20fill='%23C88A02'/%3e%3cpath%20d='M7.33131%203.39928C7.01122%203.39928%206.87978%203.47724%206.80468%203.70742C6.75683%203.8541%206.80324%203.9793%206.95373%204.09617L6.86787%204.20674C6.67303%204.05544%206.60433%203.87014%206.67159%203.66399C6.76729%203.37065%206.95507%203.25928%207.33131%203.25928C7.57791%203.25928%207.77%203.32406%207.90376%203.45591L7.92462%203.47648V4.15145H7.78462V3.53631C7.68016%203.44558%207.5301%203.39928%207.33131%203.39928Z'%20fill='%23C88A02'/%3e%3cpath%20d='M9.15628%203.56241L9.1575%203.6324C9.77819%203.62157%2010.1342%203.71215%2010.2246%203.89268C10.318%204.07932%2010.3007%204.30621%2010.1697%204.57573L10.2327%204.60631C10.3724%204.31875%2010.3915%204.06963%2010.2872%203.86134C10.1799%203.64694%209.80323%203.55112%209.15628%203.56241Z'%20fill='white'/%3e%3cpath%20d='M8.93707%204.12786L8.97296%204.18796C9.10813%204.10726%209.17578%203.96952%209.17578%203.77971C9.17578%203.50691%209.03525%203.34694%208.72441%203.23746C8.52602%203.16759%208.25501%203.19624%207.91063%203.3211L7.93449%203.38691C8.26509%203.26705%208.5209%203.24001%208.70116%203.30349C8.98627%203.4039%209.10578%203.53995%209.10578%203.77971C9.10578%203.94628%209.04959%204.06068%208.93707%204.12786Z'%20fill='white'/%3e%3cpath%20d='M10.125%204.4684L10.2571%204.51479C10.3941%204.12457%2010.355%203.85957%2010.1208%203.74525C9.91443%203.64452%209.61369%203.60353%209.21707%203.6196L9.22274%203.75948C9.59826%203.74427%209.87764%203.78235%2010.0594%203.87106C10.2133%203.94619%2010.2414%204.13681%2010.125%204.4684Z'%20fill='%23C88A02'/%3e%3cpath%20d='M8.57298%203.41002C8.89307%203.41002%209.02452%203.48798%209.09961%203.71816C9.14747%203.86485%209.10106%203.99004%208.95056%204.10691L9.03643%204.21748C9.23127%204.06618%209.29996%203.88088%209.23271%203.67474C9.13701%203.38139%208.94922%203.27002%208.57298%203.27002C8.32639%203.27002%208.13429%203.33481%208.00054%203.46666L7.97968%203.48722V4.1622H8.11968V3.54706C8.22414%203.45632%208.37419%203.41002%208.57298%203.41002Z'%20fill='%23C88A02'/%3e%3cpath%20opacity='0.3'%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M5.66992%205.79004H10.2199V9.87806C10.2199%209.87806%209.88194%2011.25%207.94492%2011.25C6.00791%2011.25%205.66992%209.84188%205.66992%209.84188V5.79004Z'%20fill='%23E1E5E8'/%3e%3cmask%20id='mask4_5985_49731'%20style='mask-type:alpha'%20maskUnits='userSpaceOnUse'%20x='5'%20y='5'%20width='6'%20height='7'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M5.66992%205.79004H10.2199V9.87806C10.2199%209.87806%209.88194%2011.25%207.94492%2011.25C6.00791%2011.25%205.66992%209.84188%205.66992%209.84188V5.79004Z'%20fill='white'/%3e%3c/mask%3e%3cg%20mask='url(%23mask4_5985_49731)'%3e%3crect%20x='5.66992'%20y='8.31006'%20width='2.31'%20height='2.73'%20fill='%23FFC034'/%3e%3crect%20x='5.94922'%20y='8.4502'%20width='0.28'%20height='2.59'%20fill='%23AD1619'/%3e%3crect%20x='6.92969'%20y='8.4502'%20width='0.28'%20height='2.59'%20fill='%23AD1619'/%3e%3crect%20x='6.43945'%20y='8.4502'%20width='0.28'%20height='2.59'%20fill='%23AD1619'/%3e%3crect%20x='7.41992'%20y='8.4502'%20width='0.28'%20height='2.59'%20fill='%23AD1619'/%3e%3crect%20x='5.66992'%20y='5.72021'%20width='2.31'%20height='2.66'%20fill='%23AD1619'/%3e%3crect%20x='7.91016'%20y='8.24023'%20width='2.31'%20height='2.66'%20fill='%23AD1619'/%3e%3crect%20x='7.91016'%20y='5.79004'%20width='2.45'%20height='2.59'%20fill='%23F1F9FF'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M6.65016%206H6.86016V6.58074H7.00016V6.29037H7.21016V6.58074H7.42016V6.9437H7.21016V7.59704H7.42016V7.96H6.16016V7.59704H6.37016V6.9437H6.16016V6.58074H6.30016V6.29037H6.51016V6.58074H6.65016V6Z'%20fill='%23C88A02'/%3e%3cpath%20d='M9.11133%206.12172L9.25468%205.96826L9.55564%206.2494L9.41229%206.40286L9.11133%206.12172Z'%20fill='%23C88A02'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M9.97461%2010.0877V8.55518H8.22461V10.0749L8.22739%2010.0867C8.31597%2010.4642%208.61766%2010.6552%209.09961%2010.6552C9.5811%2010.6552%209.88274%2010.4691%209.97169%2010.0998L9.97461%2010.0877ZM9.09961%2010.4452C8.71292%2010.4452%208.50174%2010.3149%208.43461%2010.0501V8.76518H9.76461V10.0623C9.69765%2010.3184%209.48645%2010.4452%209.09961%2010.4452Z'%20fill='%23FFC034'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M9.17144%208.68311H9.0256V9.3779L8.45072%208.75264L8.34766%208.84739L8.86756%209.41285H8.3965V9.62285H8.75836H8.87902L8.34766%2010.2008L8.45072%2010.2955L9.0256%209.67027V10.4824H9.17144V9.74335L9.67913%2010.2955L9.78219%2010.2008L9.25083%209.62285H9.84393V9.41285H9.26228L9.78219%208.84739L9.67913%208.75264L9.17144%209.30481V8.68311Z'%20fill='%23FFC034'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M9.42575%2010.9017C9.42575%2010.9017%207.94312%2011.0182%207.94312%2010.062C7.94312%2010.062%207.92898%2010.9017%206.38086%2010.9017V11.6566H9.42575V10.9017Z'%20fill='%23F1F9FF'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M7.94492%208.87C8.23487%208.87%208.46992%208.61928%208.46992%208.31C8.46992%208.00072%208.23487%207.75%207.94492%207.75C7.65497%207.75%207.41992%208.00072%207.41992%208.31C7.41992%208.61928%207.65497%208.87%207.94492%208.87Z'%20fill='%23005BBF'%20stroke='%23AD1619'%20stroke-width='0.729167'/%3e%3c/g%3e%3c/g%3e%3c/g%3e%3crect%20x='3'%20y='2'%20width='16'%20height='12'%20fill='url(%23paint0_linear_5985_49731)'%20style='mix-blend-mode:overlay'/%3e%3c/g%3e%3c/g%3e%3cdefs%3e%3cfilter%20id='filter0_d_5985_49731'%20x='0'%20y='1'%20width='22'%20height='18'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeFlood%20flood-opacity='0'%20result='BackgroundImageFix'/%3e%3cfeColorMatrix%20in='SourceAlpha'%20type='matrix'%20values='0%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%20127%200'%20result='hardAlpha'/%3e%3cfeOffset%20dy='2'/%3e%3cfeGaussianBlur%20stdDeviation='1.5'/%3e%3cfeColorMatrix%20type='matrix'%20values='0%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200.1%200'/%3e%3cfeBlend%20mode='normal'%20in2='BackgroundImageFix'%20result='effect1_dropShadow_5985_49731'/%3e%3cfeBlend%20mode='normal'%20in='SourceGraphic'%20in2='effect1_dropShadow_5985_49731'%20result='shape'/%3e%3c/filter%3e%3clinearGradient%20id='paint0_linear_5985_49731'%20x1='11'%20y1='2'%20x2='11'%20y2='14'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='white'%20stop-opacity='0.7'/%3e%3cstop%20offset='1'%20stop-opacity='0.3'/%3e%3c/linearGradient%3e%3cclipPath%20id='clip0_5985_49731'%3e%3crect%20x='3'%20y='2'%20width='16'%20height='12'%20rx='1.5'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", TS = "data:image/svg+xml,%3csvg%20width='22'%20height='16'%20viewBox='0%200%2022%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20filter='url(%23filter0_d_5985_47079)'%3e%3cmask%20id='mask0_5985_47079'%20style='mask-type:alpha'%20maskUnits='userSpaceOnUse'%20x='3'%20y='2'%20width='16'%20height='12'%3e%3crect%20x='3'%20y='2'%20width='16'%20height='12'%20fill='white'/%3e%3c/mask%3e%3cg%20mask='url(%23mask0_5985_47079)'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M14%202H19V14H14V2Z'%20fill='%23F50100'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M3%202H9V14H3V2Z'%20fill='%232E42A5'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M8%202H14V14H8V2Z'%20fill='%23F7FCFF'/%3e%3c/g%3e%3crect%20x='3'%20y='2'%20width='16'%20height='12'%20fill='url(%23paint0_linear_5985_47079)'%20style='mix-blend-mode:overlay'/%3e%3c/g%3e%3cdefs%3e%3cfilter%20id='filter0_d_5985_47079'%20x='0'%20y='1'%20width='22'%20height='18'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeFlood%20flood-opacity='0'%20result='BackgroundImageFix'/%3e%3cfeColorMatrix%20in='SourceAlpha'%20type='matrix'%20values='0%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%20127%200'%20result='hardAlpha'/%3e%3cfeOffset%20dy='2'/%3e%3cfeGaussianBlur%20stdDeviation='1.5'/%3e%3cfeColorMatrix%20type='matrix'%20values='0%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200.1%200'/%3e%3cfeBlend%20mode='normal'%20in2='BackgroundImageFix'%20result='effect1_dropShadow_5985_47079'/%3e%3cfeBlend%20mode='normal'%20in='SourceGraphic'%20in2='effect1_dropShadow_5985_47079'%20result='shape'/%3e%3c/filter%3e%3clinearGradient%20id='paint0_linear_5985_47079'%20x1='11'%20y1='2'%20x2='11'%20y2='14'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='white'%20stop-opacity='0.7'/%3e%3cstop%20offset='1'%20stop-opacity='0.3'/%3e%3c/linearGradient%3e%3c/defs%3e%3c/svg%3e", HS = "data:image/svg+xml,%3csvg%20width='22'%20height='16'%20viewBox='0%200%2022%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20filter='url(%23filter0_d_5985_46885)'%3e%3cmask%20id='mask0_5985_46885'%20style='mask-type:alpha'%20maskUnits='userSpaceOnUse'%20x='3'%20y='2'%20width='16'%20height='12'%3e%3crect%20x='3'%20y='2'%20width='16'%20height='12'%20fill='white'/%3e%3c/mask%3e%3cg%20mask='url(%23mask0_5985_46885)'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M3%202V14H19V2H3Z'%20fill='%23F7FCFF'/%3e%3cmask%20id='mask1_5985_46885'%20style='mask-type:alpha'%20maskUnits='userSpaceOnUse'%20x='3'%20y='2'%20width='16'%20height='12'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M3%202V14H19V2H3Z'%20fill='white'/%3e%3c/mask%3e%3cg%20mask='url(%23mask1_5985_46885)'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M3%202V6H19V2H3Z'%20fill='%23E31D1C'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M3%2010V14H19V10H3Z'%20fill='%233D58DB'/%3e%3c/g%3e%3c/g%3e%3crect%20x='3'%20y='2'%20width='16'%20height='12'%20fill='url(%23paint0_linear_5985_46885)'%20style='mix-blend-mode:overlay'/%3e%3c/g%3e%3cdefs%3e%3cfilter%20id='filter0_d_5985_46885'%20x='0'%20y='1'%20width='22'%20height='18'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeFlood%20flood-opacity='0'%20result='BackgroundImageFix'/%3e%3cfeColorMatrix%20in='SourceAlpha'%20type='matrix'%20values='0%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%20127%200'%20result='hardAlpha'/%3e%3cfeOffset%20dy='2'/%3e%3cfeGaussianBlur%20stdDeviation='1.5'/%3e%3cfeColorMatrix%20type='matrix'%20values='0%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200.1%200'/%3e%3cfeBlend%20mode='normal'%20in2='BackgroundImageFix'%20result='effect1_dropShadow_5985_46885'/%3e%3cfeBlend%20mode='normal'%20in='SourceGraphic'%20in2='effect1_dropShadow_5985_46885'%20result='shape'/%3e%3c/filter%3e%3clinearGradient%20id='paint0_linear_5985_46885'%20x1='11'%20y1='2'%20x2='11'%20y2='14'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='white'%20stop-opacity='0.7'/%3e%3cstop%20offset='1'%20stop-opacity='0.3'/%3e%3c/linearGradient%3e%3c/defs%3e%3c/svg%3e", DS = "data:image/svg+xml,%3csvg%20width='22'%20height='16'%20viewBox='0%200%2022%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20filter='url(%23filter0_d_1940_2103)'%3e%3cmask%20id='mask0_1940_2103'%20style='mask-type:alpha'%20maskUnits='userSpaceOnUse'%20x='3'%20y='2'%20width='16'%20height='12'%3e%3crect%20x='3'%20y='2'%20width='16'%20height='12'%20fill='white'/%3e%3c/mask%3e%3cg%20mask='url(%23mask0_1940_2103)'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M3%202V14H19V2H3Z'%20fill='%23F7FCFF'/%3e%3cmask%20id='mask1_1940_2103'%20style='mask-type:alpha'%20maskUnits='userSpaceOnUse'%20x='3'%20y='2'%20width='16'%20height='12'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M3%202V14H19V2H3Z'%20fill='white'/%3e%3c/mask%3e%3cg%20mask='url(%23mask1_1940_2103)'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M3%208V14H19V8H3Z'%20fill='%23C51918'/%3e%3c/g%3e%3c/g%3e%3crect%20x='3'%20y='2'%20width='16'%20height='12'%20fill='url(%23paint0_linear_1940_2103)'%20style='mix-blend-mode:overlay'/%3e%3c/g%3e%3cdefs%3e%3cfilter%20id='filter0_d_1940_2103'%20x='0'%20y='1'%20width='22'%20height='18'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeFlood%20flood-opacity='0'%20result='BackgroundImageFix'/%3e%3cfeColorMatrix%20in='SourceAlpha'%20type='matrix'%20values='0%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%20127%200'%20result='hardAlpha'/%3e%3cfeOffset%20dy='2'/%3e%3cfeGaussianBlur%20stdDeviation='1.5'/%3e%3cfeColorMatrix%20type='matrix'%20values='0%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200.1%200'/%3e%3cfeBlend%20mode='normal'%20in2='BackgroundImageFix'%20result='effect1_dropShadow_1940_2103'/%3e%3cfeBlend%20mode='normal'%20in='SourceGraphic'%20in2='effect1_dropShadow_1940_2103'%20result='shape'/%3e%3c/filter%3e%3clinearGradient%20id='paint0_linear_1940_2103'%20x1='11'%20y1='2'%20x2='11'%20y2='14'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='white'%20stop-opacity='0.7'/%3e%3cstop%20offset='1'%20stop-opacity='0.3'/%3e%3c/linearGradient%3e%3c/defs%3e%3c/svg%3e", AS = "data:image/svg+xml,%3csvg%20width='22'%20height='16'%20viewBox='0%200%2022%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20filter='url(%23filter0_d_1940_2418)'%3e%3cmask%20id='mask0_1940_2418'%20style='mask-type:alpha'%20maskUnits='userSpaceOnUse'%20x='3'%20y='2'%20width='16'%20height='12'%3e%3crect%20x='3'%20y='2'%20width='16'%20height='12'%20fill='white'/%3e%3c/mask%3e%3cg%20mask='url(%23mask0_1940_2418)'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M3%202V14H19V2H3Z'%20fill='%233D58DB'/%3e%3cmask%20id='mask1_1940_2418'%20style='mask-type:alpha'%20maskUnits='userSpaceOnUse'%20x='3'%20y='2'%20width='16'%20height='12'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M3%202V14H19V2H3Z'%20fill='white'/%3e%3c/mask%3e%3cg%20mask='url(%23mask1_1940_2418)'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M3%202V6H19V2H3Z'%20fill='%23F7FCFF'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M3%2010V14H19V10H3Z'%20fill='%23C51918'/%3e%3c/g%3e%3c/g%3e%3crect%20x='3'%20y='2'%20width='16'%20height='12'%20fill='url(%23paint0_linear_1940_2418)'%20style='mix-blend-mode:overlay'/%3e%3c/g%3e%3cdefs%3e%3cfilter%20id='filter0_d_1940_2418'%20x='0'%20y='1'%20width='22'%20height='18'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeFlood%20flood-opacity='0'%20result='BackgroundImageFix'/%3e%3cfeColorMatrix%20in='SourceAlpha'%20type='matrix'%20values='0%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%20127%200'%20result='hardAlpha'/%3e%3cfeOffset%20dy='2'/%3e%3cfeGaussianBlur%20stdDeviation='1.5'/%3e%3cfeColorMatrix%20type='matrix'%20values='0%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200.1%200'/%3e%3cfeBlend%20mode='normal'%20in2='BackgroundImageFix'%20result='effect1_dropShadow_1940_2418'/%3e%3cfeBlend%20mode='normal'%20in='SourceGraphic'%20in2='effect1_dropShadow_1940_2418'%20result='shape'/%3e%3c/filter%3e%3clinearGradient%20id='paint0_linear_1940_2418'%20x1='11'%20y1='2'%20x2='11'%20y2='14'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='white'%20stop-opacity='0.7'/%3e%3cstop%20offset='1'%20stop-opacity='0.3'/%3e%3c/linearGradient%3e%3c/defs%3e%3c/svg%3e", NS = "data:image/svg+xml,%3csvg%20width='15'%20height='10'%20viewBox='0%200%2015%2010'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cmask%20id='mask0_8977_6319'%20style='mask-type:alpha'%20maskUnits='userSpaceOnUse'%20x='0'%20y='0'%20width='15'%20height='10'%3e%3crect%20x='0.513672'%20width='14'%20height='10'%20fill='white'/%3e%3c/mask%3e%3cg%20mask='url(%23mask0_8977_6319)'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M0.513672%200V10H14.5137V0H0.513672Z'%20fill='%233195F9'/%3e%3cmask%20id='mask1_8977_6319'%20style='mask-type:alpha'%20maskUnits='userSpaceOnUse'%20x='0'%20y='0'%20width='15'%20height='10'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M0.513672%200V10H14.5137V0H0.513672Z'%20fill='white'/%3e%3c/mask%3e%3cg%20mask='url(%23mask1_8977_6319)'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M0.513672%205V10H14.5137V5H0.513672Z'%20fill='%23FECA00'/%3e%3c/g%3e%3c/g%3e%3c/svg%3e", RS = "data:image/svg+xml,%3csvg%20width='22'%20height='16'%20viewBox='0%200%2022%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20filter='url(%23filter0_d_5985_48133)'%3e%3cmask%20id='mask0_5985_48133'%20style='mask-type:alpha'%20maskUnits='userSpaceOnUse'%20x='3'%20y='2'%20width='16'%20height='12'%3e%3crect%20x='3'%20y='2'%20width='16'%20height='12'%20fill='white'/%3e%3c/mask%3e%3cg%20mask='url(%23mask0_5985_48133)'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M3%202H19V14H3V2Z'%20fill='%23F7FCFF'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M3%202V14H19V2H3Z'%20fill='%23E31D1C'/%3e%3cmask%20id='mask1_5985_48133'%20style='mask-type:alpha'%20maskUnits='userSpaceOnUse'%20x='3'%20y='2'%20width='16'%20height='12'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M3%202V14H19V2H3Z'%20fill='white'/%3e%3c/mask%3e%3cg%20mask='url(%23mask1_5985_48133)'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M11.0323%209.98993L8.45681%2011.6274L9.32066%208.76088L7.4837%206.88805L10.0163%206.83272L11.1368%204.00281L12.1578%206.8701L14.6843%206.91421L12.7857%208.82136L13.6723%2011.5484L11.0323%209.98993Z'%20fill='%23FFD221'/%3e%3c/g%3e%3c/g%3e%3crect%20x='3'%20y='2'%20width='16'%20height='12'%20fill='url(%23paint0_linear_5985_48133)'%20style='mix-blend-mode:screen'/%3e%3c/g%3e%3cdefs%3e%3cfilter%20id='filter0_d_5985_48133'%20x='0'%20y='1'%20width='22'%20height='18'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeFlood%20flood-opacity='0'%20result='BackgroundImageFix'/%3e%3cfeColorMatrix%20in='SourceAlpha'%20type='matrix'%20values='0%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%20127%200'%20result='hardAlpha'/%3e%3cfeOffset%20dy='2'/%3e%3cfeGaussianBlur%20stdDeviation='1.5'/%3e%3cfeColorMatrix%20type='matrix'%20values='0%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200.1%200'/%3e%3cfeBlend%20mode='normal'%20in2='BackgroundImageFix'%20result='effect1_dropShadow_5985_48133'/%3e%3cfeBlend%20mode='normal'%20in='SourceGraphic'%20in2='effect1_dropShadow_5985_48133'%20result='shape'/%3e%3c/filter%3e%3clinearGradient%20id='paint0_linear_5985_48133'%20x1='11'%20y1='2'%20x2='11'%20y2='14'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='white'%20stop-opacity='0.7'/%3e%3cstop%20offset='1'%20stop-opacity='0.3'/%3e%3c/linearGradient%3e%3c/defs%3e%3c/svg%3e", OS = "data:image/svg+xml,%3csvg%20width='88'%20height='32'%20viewBox='0%200%20110%2041'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M39.8064%2013.5905C40.2107%2014.72%2039.3215%2015.8409%2038.1218%2015.8409H27.9545C26.9252%2015.8409%2026.0909%2015.0065%2026.0909%2013.9773L26.0909%2011.7298C26.0909%209.41123%2023.4309%208.10047%2021.5923%209.51303L9.87389%2018.5162C8.41743%2019.6352%208.41743%2021.8307%209.87389%2022.9497L21.5923%2031.9529C23.4309%2033.3654%2026.0909%2032.0547%2026.0909%2029.7361L26.0909%2027.0227C26.0909%2025.9935%2026.9252%2025.1591%2027.9545%2025.1591H38.1218C39.3215%2025.1591%2040.2107%2026.28%2039.8064%2027.4095C36.9708%2035.3318%2029.3974%2041%2020.5%2041C9.17816%2041%200%2031.8218%200%2020.5C0%209.17816%209.17816%200%2020.5%200C29.3974%200%2036.9708%205.66817%2039.8064%2013.5905Z'%20fill='%23FF0012'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M64.3994%205.76989H63.0539C62.9538%204.82471%2062.4645%204.35769%2061.5082%204.35769C60.7299%204.35769%2060.0404%204.69128%2060.0404%205.50302C60.0404%206.21468%2060.7855%206.51491%2061.8196%206.7929L61.954%206.82943C63.2596%207.18354%2064.6106%207.54999%2064.6106%209.19476C64.6106%2010.8182%2063.065%2011.5521%2061.6083%2011.5521C59.8514%2011.5521%2058.4948%2010.6737%2058.4059%208.78333H59.7847C59.8181%209.85082%2060.5742%2010.429%2061.6083%2010.429C62.4979%2010.429%2063.2763%2010.0287%2063.2763%209.20588C63.2763%208.40527%2062.5183%208.20156%2061.6059%207.95631L61.6058%207.9563L61.6057%207.95628C61.5297%207.93585%2061.4526%207.91513%2061.3748%207.89375C60.0627%207.53792%2058.7172%207.07089%2058.695%205.51414C58.6727%203.99074%2060.096%203.2346%2061.5305%203.2346C63.1428%203.2346%2064.2993%204.03521%2064.3994%205.76989ZM56.2769%208.92788H57.6112C57.2443%2010.4068%2055.9322%2011.5077%2053.9417%2011.5077C51.462%2011.5077%2049.9053%209.75074%2049.9053%207.39336C49.9053%205.05823%2051.4732%203.27907%2053.9528%203.27907C55.9544%203.27907%2057.122%204.31321%2057.6112%205.85885H56.2769C55.8543%204.90255%2055.1649%204.41328%2053.9528%204.41328C52.2627%204.41328%2051.2508%205.73653%2051.2508%207.39336C51.2508%209.0502%2052.2627%2010.3734%2053.9528%2010.3734C55.2539%2010.3734%2055.9544%209.79522%2056.2769%208.92788ZM68.5775%203.42363H65.742V11.3631H67.0875V8.38302H68.5775C70.2121%208.38302%2071.3908%207.30441%2071.3908%205.86997C71.3908%204.46888%2070.3011%203.42363%2068.5775%203.42363ZM68.4663%207.25993H67.0875V4.54672H68.4663C69.4671%204.54672%2070.0453%204.99151%2070.0453%205.88109C70.0453%206.77066%2069.4671%207.25993%2068.4663%207.25993ZM73.6438%2011.3631H72.2983V3.42363H75.3228C77.1353%203.42363%2078.125%204.37993%2078.125%205.68093C78.125%206.70394%2077.4689%207.53792%2076.5349%207.77143C77.2132%207.99383%2077.4689%208.58317%2077.7469%209.50611C77.7758%209.59549%2077.803%209.6813%2077.8292%209.76406C78.0149%2010.3506%2078.1523%2010.7842%2078.5031%2011.2519V11.3631H77.0575C76.7972%2011.0239%2076.6656%2010.5617%2076.5317%2010.0915C76.4769%209.89877%2076.4216%209.70471%2076.357%209.51723C76.1012%208.78333%2075.7899%208.24958%2074.8224%208.24958H73.6438V11.3631ZM73.6438%204.52448V7.13761H75.2561C76.2569%207.13761%2076.7906%206.60387%2076.7906%205.78101C76.7906%205.08047%2076.3458%204.52448%2075.2116%204.52448H73.6438ZM67.0461%2015.7109V36.5581H70.433V15.7109H67.0461ZM64.7669%2031.682H61.526C61.0004%2033.4047%2059.6573%2034.2806%2057.7887%2034.2806C55.2193%2034.2806%2053.2338%2032.2368%2053.2338%2029.0251C53.2338%2025.7549%2055.2485%2023.7403%2057.7887%2023.7403C59.7741%2023.7403%2060.9128%2024.733%2061.4676%2026.2513H64.7085C64.1246%2023.1563%2061.5844%2021.0541%2057.847%2021.0541C53.3214%2021.0541%2049.9053%2024.1782%2049.9053%2029.0251C49.9053%2033.8135%2053.3214%2036.9668%2057.847%2036.9668C61.4676%2036.9668%2064.0662%2035.0982%2064.7669%2031.682ZM77.0013%2015.7693V19.0978H73.4684V15.7693H77.0013ZM76.9137%2036.5581H73.556V21.4628H76.9137V36.5581ZM93.9687%2031.682H90.7278C90.2022%2033.4047%2088.8592%2034.2806%2086.9905%2034.2806C84.4211%2034.2806%2082.4357%2032.2368%2082.4357%2029.0251C82.4357%2025.7549%2084.4503%2023.7403%2086.9905%2023.7403C88.9759%2023.7403%2090.1147%2024.733%2090.6694%2026.2513H93.9104C93.3264%2023.1563%2090.7862%2021.0541%2087.0489%2021.0541C82.5233%2021.0541%2079.1071%2024.1782%2079.1071%2029.0251C79.1071%2033.8135%2082.5233%2036.9668%2087.0489%2036.9668C90.6694%2036.9668%2093.268%2035.0982%2093.9687%2031.682ZM110%2036.5581H105.854L100.978%2030.2222L99.5181%2031.7112V36.5581H96.1311V15.7109H99.5181V27.7112L105.474%2021.4628H109.533L103.226%2027.9155L110%2036.5581Z'%20fill='white'/%3e%3c/svg%3e", BS = "data:image/svg+xml,%3csvg%20width='88'%20height='32'%20viewBox='0%200%2088%2032'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M31.0684%2010.6072C31.384%2011.4888%2030.6899%2012.3636%2029.7536%2012.3636H21.8181C21.0148%2012.3636%2020.3636%2011.7124%2020.3636%2010.9091L20.3636%209.15495C20.3636%207.34535%2018.2875%206.32232%2016.8525%207.42481L7.70645%2014.4517C6.5697%2015.325%206.5697%2017.0386%207.70645%2017.912L16.8525%2024.9388C18.2875%2026.0413%2020.3636%2025.0183%2020.3636%2023.2087L20.3636%2021.0909C20.3636%2020.2876%2021.0148%2019.6364%2021.8181%2019.6364H29.7536C30.6899%2019.6364%2031.384%2020.5112%2031.0684%2021.3928C28.8553%2027.5761%2022.9443%2032%2016%2032C7.16344%2032%200%2024.8366%200%2016C0%207.16344%207.16344%200%2016%200C22.9443%200%2028.8553%204.42394%2031.0684%2010.6072Z'%20fill='%23FF0012'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M50.6785%204.54058H49.6197C49.541%203.79678%2049.1559%203.42925%2048.4034%203.42925C47.7908%203.42925%2047.2483%203.69177%2047.2483%204.33056C47.2483%204.8906%2047.8346%205.12687%2048.6484%205.34564L48.7542%205.37438C49.7816%205.65304%2050.8448%205.94142%2050.8448%207.23577C50.8448%208.51336%2049.6285%209.0909%2048.4821%209.0909C47.0995%209.0909%2046.032%208.3996%2045.962%206.91199H47.047C47.0733%207.75205%2047.6683%208.20708%2048.4821%208.20708C49.1822%208.20708%2049.7947%207.89206%2049.7947%207.24452C49.7947%206.61449%2049.1983%206.45417%2048.4802%206.26118L48.4801%206.26116C48.4203%206.24508%2048.3596%206.22877%2048.2984%206.21195C47.2658%205.93193%2046.207%205.5644%2046.1895%204.33932C46.172%203.14048%2047.2921%202.54544%2048.4209%202.54544C49.6897%202.54544%2050.5998%203.17548%2050.6785%204.54058ZM44.2866%207.02575H45.3366C45.0479%208.18958%2044.0153%209.05589%2042.4489%209.05589C40.4975%209.05589%2039.2725%207.6733%2039.2725%205.81817C39.2725%203.98054%2040.5063%202.58044%2042.4577%202.58044C44.0328%202.58044%2044.9516%203.39425%2045.3366%204.61058H44.2866C43.954%203.85803%2043.4115%203.47301%2042.4577%203.47301C41.1276%203.47301%2040.3313%204.51433%2040.3313%205.81817C40.3313%207.12201%2041.1276%208.16333%2042.4577%208.16333C43.4815%208.16333%2044.0328%207.7083%2044.2866%207.02575ZM53.9665%202.6942H51.7351V8.94214H52.7939V6.59697H53.9665C55.2528%206.59697%2056.1804%205.74816%2056.1804%204.61933C56.1804%203.51676%2055.3229%202.6942%2053.9665%202.6942ZM53.879%205.71316H52.7939V3.57801H53.879C54.6666%203.57801%2055.1216%203.92804%2055.1216%204.62809C55.1216%205.32813%2054.6666%205.71316%2053.879%205.71316ZM57.9534%208.94214H56.8945V2.6942H59.2747C60.7011%202.6942%2061.4799%203.44675%2061.4799%204.47057C61.4799%205.27563%2060.9636%205.93193%2060.2285%206.11569C60.7623%206.2907%2060.9636%206.75448%2061.1823%207.48078C61.2051%207.55113%2061.2265%207.61866%2061.2471%207.68379C61.3933%208.14534%2061.5013%208.48654%2061.7774%208.85463V8.94214H60.6398C60.435%208.67524%2060.3314%208.31149%2060.226%207.94144L60.226%207.94135C60.1829%207.78973%2060.1394%207.63704%2060.0885%207.48953C59.8873%206.91199%2059.6422%206.49197%2058.8809%206.49197H57.9534V8.94214ZM57.9534%203.56051V5.6169H59.2222C60.0098%205.6169%2060.4298%205.19687%2060.4298%204.54933C60.4298%203.99804%2060.0798%203.56051%2059.1872%203.56051H57.9534ZM52.7614%2012.3636V28.7692H55.4267V12.3636H52.7614ZM50.9678%2024.9321H48.4173C48.0037%2026.2877%2046.9468%2026.977%2045.4763%2026.977C43.4543%2026.977%2041.8918%2025.3686%2041.8918%2022.8411C41.8918%2020.2677%2043.4773%2018.6823%2045.4763%2018.6823C47.0387%2018.6823%2047.9348%2019.4635%2048.3714%2020.6583H50.9218C50.4623%2018.2228%2048.4633%2016.5684%2045.5222%2016.5684C41.9608%2016.5684%2039.2725%2019.027%2039.2725%2022.8411C39.2725%2026.6094%2041.9608%2029.0909%2045.5222%2029.0909C48.3714%2029.0909%2050.4163%2027.6204%2050.9678%2024.9321ZM60.5956%2012.4096V15.029H57.8154V12.4096H60.5956ZM60.5266%2028.7692H57.8843V16.8901H60.5266V28.7692ZM73.948%2024.9321H71.3976C70.984%2026.2877%2069.9271%2026.977%2068.4565%2026.977C66.4346%2026.977%2064.8721%2025.3686%2064.8721%2022.8411C64.8721%2020.2677%2066.4575%2018.6823%2068.4565%2018.6823C70.019%2018.6823%2070.9151%2019.4635%2071.3516%2020.6583H73.9021C73.4426%2018.2228%2071.4436%2016.5684%2068.5025%2016.5684C64.9411%2016.5684%2062.2527%2019.027%2062.2527%2022.8411C62.2527%2026.6094%2064.9411%2029.0909%2068.5025%2029.0909C71.3516%2029.0909%2073.3966%2027.6204%2073.948%2024.9321ZM86.5638%2028.7692H83.3011L79.4639%2023.7832L78.3151%2024.955V28.7692H75.6497V12.3636H78.3151V21.8072L83.0024%2016.8901H86.1962L81.2331%2021.968L86.5638%2028.7692Z'%20fill='%230021A5'/%3e%3c/svg%3e", FS = "data:image/svg+xml,%3csvg%20width='60'%20height='48'%20viewBox='0%200%2060%2048'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M51.7442%2021.6348C52.0093%2020.513%2052.1495%2019.343%2052.1495%2018.1402C52.1495%209.77849%2045.371%203%2037.0093%203C29.7289%203%2023.6487%208.13876%2022.198%2014.987C21.2624%2014.494%2020.1965%2014.215%2019.0654%2014.215C15.3491%2014.215%2012.3364%2017.2276%2012.3364%2020.9439C5.52322%2020.9439%200%2026.4671%200%2033.2804C0%2040.0936%205.52322%2045.6168%2012.3364%2045.6168H47.6636C54.4768%2045.6168%2060%2040.0936%2060%2033.2804C60%2027.8973%2056.5521%2023.3194%2051.7442%2021.6348ZM41.6224%2023.0391C42.9251%2021.8119%2043.7383%2020.071%2043.7383%2018.1402C43.7383%2014.4239%2040.7257%2011.4112%2037.0093%2011.4112C33.293%2011.4112%2030.2804%2014.4239%2030.2804%2018.1402C30.2804%2018.1691%2030.2806%2018.1979%2030.2809%2018.2267L20.9245%2019.6886C20.5213%2019.0927%2019.8391%2018.7009%2019.0654%2018.7009C17.8267%2018.7009%2016.8224%2019.7052%2016.8224%2020.9439C16.8224%2022.1827%2017.8267%2023.1869%2019.0654%2023.1869C20.0861%2023.1869%2020.9475%2022.5052%2021.2192%2021.5722L30.5735%2020.1106C30.6468%2020.3506%2030.7332%2020.5848%2030.8319%2020.8125L16.0619%2029.8758C15.1391%2028.8666%2013.8117%2028.2336%2012.3364%2028.2336C9.54922%2028.2336%207.28972%2030.4931%207.28972%2033.2804C7.28972%2036.0676%209.54922%2038.3271%2012.3364%2038.3271C14.3806%2038.3271%2016.1409%2037.1117%2016.9342%2035.3642L22.9951%2036.8188C23.0856%2038.5961%2024.5553%2040.0093%2026.3551%2040.0093C28.2133%2040.0093%2029.7196%2038.503%2029.7196%2036.6449C29.7196%2034.7867%2028.2133%2033.2804%2026.3551%2033.2804C25.1089%2033.2804%2024.0209%2033.9579%2023.4395%2034.9648L17.378%2033.51C17.3815%2033.4339%2017.3832%2033.3573%2017.3832%2033.2804C17.3832%2032.6537%2017.269%2032.0537%2017.0602%2031.5001L31.8304%2022.4366C32.8221%2023.6308%2034.219%2024.4764%2035.8102%2024.7626L35.5712%2031.2155C34.7685%2031.557%2034.2056%2032.353%2034.2056%2033.2804C34.2056%2034.5191%2035.2098%2035.5234%2036.4486%2035.5234C37.6874%2035.5234%2038.6916%2034.5191%2038.6916%2033.2804C38.6916%2032.4121%2038.1982%2031.659%2037.4764%2031.2862L37.7155%2024.8326C38.5537%2024.7451%2039.3461%2024.5039%2040.0641%2024.1374L44.0319%2029.776C43.1558%2030.6837%2042.6168%2031.9191%2042.6168%2033.2804C42.6168%2036.0676%2044.8763%2038.3271%2047.6635%2038.3271C50.4508%2038.3271%2052.7103%2036.0676%2052.7103%2033.2804C52.7103%2030.4931%2050.4508%2028.2336%2047.6635%2028.2336C46.9247%2028.2336%2046.2228%2028.3924%2045.5904%2028.6778L41.6224%2023.0391Z'%20fill='%23FF0012'/%3e%3c/svg%3e", VS = "data:image/svg+xml,%3csvg%20width='89'%20height='40'%20viewBox='0%200%2089%2040'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M18.9775%2024.5388L25.3847%208.964L20.8842%2039.511C20.4451%2039.5405%2020.0021%2039.5554%2019.5556%2039.5554C10.3179%2039.5554%202.57618%2033.1502%200.52946%2024.5388H18.0842H18.9775ZM0.088462%2021.8721C0.0299345%2021.2559%200%2020.6314%200%2019.9999C0%209.19966%208.75532%200.444336%2019.5556%200.444336C21.6697%200.444336%2023.7055%200.779832%2025.6127%201.40049L17.191%2021.8721H0.088462ZM28.9793%202.86063L24.4643%2033.5062L30.8703%2021.8721H39.0226C39.0812%2021.2559%2039.1111%2020.6314%2039.1111%2019.9999C39.1111%2012.6164%2035.0192%206.18863%2028.9793%202.86063ZM38.5816%2024.5388H32.4462L24.5289%2038.9174C31.4767%2037.0958%2036.9157%2031.5482%2038.5816%2024.5388Z'%20fill='%23FF0012'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M61.9408%206.4385H60.6466C60.5504%205.52941%2060.0798%205.08021%2059.16%205.08021C58.4113%205.08021%2057.7482%205.40107%2057.7482%206.18182C57.7482%206.86631%2058.4648%207.15508%2059.4595%207.42246L59.5888%207.4576C60.8445%207.79818%2062.144%208.15065%2062.144%209.73262C62.144%2011.2941%2060.6573%2012%2059.2563%2012C57.5664%2012%2056.2616%2011.1551%2056.1761%209.3369H57.5023C57.5343%2010.3636%2058.2616%2010.9198%2059.2563%2010.9198C60.1119%2010.9198%2060.8605%2010.5348%2060.8605%209.74332C60.8605%208.97328%2060.1315%208.77734%2059.2539%208.54146L59.2539%208.54145L59.2537%208.5414C59.1806%208.52176%2059.1065%208.50184%2059.0317%208.48128C57.7696%208.13904%2056.4755%207.68984%2056.4541%206.19251C56.4327%204.72727%2057.8017%204%2059.1814%204C60.7322%204%2061.8445%204.77005%2061.9408%206.4385ZM54.1283%209.47594H55.4118C55.0588%2010.8984%2053.7968%2011.9572%2051.8824%2011.9572C49.4973%2011.9572%2048%2010.2674%2048%208C48%205.75401%2049.508%204.04278%2051.893%204.04278C53.8182%204.04278%2054.9412%205.03743%2055.4118%206.52406H54.1283C53.7219%205.60428%2053.0588%205.13369%2051.893%205.13369C50.2674%205.13369%2049.2941%206.40642%2049.2941%208C49.2941%209.59358%2050.2674%2010.8663%2051.893%2010.8663C53.1444%2010.8663%2053.8182%2010.3102%2054.1283%209.47594ZM65.9594%204.18182H63.2321V11.8182H64.5262V8.95187H65.9594C67.5316%208.95187%2068.6653%207.91444%2068.6653%206.53476C68.6653%205.18717%2067.6171%204.18182%2065.9594%204.18182ZM65.8524%207.87166H64.5262V5.26203H65.8524C66.815%205.26203%2067.3712%205.68984%2067.3712%206.54545C67.3712%207.40107%2066.815%207.87166%2065.8524%207.87166ZM70.8322%2011.8182H69.5381V4.18182H72.4472C74.1905%204.18182%2075.1424%205.1016%2075.1424%206.35294C75.1424%207.3369%2074.5114%208.13904%2073.613%208.36364C74.2654%208.57754%2074.5114%209.14439%2074.7787%2010.0321C74.8065%2010.1181%2074.8327%2010.2006%2074.8579%2010.2802C75.0365%2010.8443%2075.1686%2011.2613%2075.506%2011.7112V11.8182H74.1156C73.8653%2011.492%2073.7387%2011.0474%2073.6099%2010.5951C73.5572%2010.4097%2073.504%2010.2231%2073.4418%2010.0428C73.1959%209.3369%2072.8964%208.82353%2071.9659%208.82353H70.8322V11.8182ZM70.8322%205.24064V7.75401H72.383C73.3456%207.75401%2073.859%207.24064%2073.859%206.4492C73.859%205.7754%2073.4312%205.24064%2072.3402%205.24064H70.8322ZM48.4444%2036.0598V16.4444H51.6313V36.0598H48.4444ZM57.8114%2016.4994V19.6313H54.4873V16.4994H57.8114ZM57.729%2036.0598H54.5697V21.8565H57.729V36.0598ZM59.4082%2021.8565C60.2736%2024.2191%2061.1321%2026.5886%2061.9906%2028.9581C62.8491%2031.3276%2063.7077%2033.6972%2064.5731%2036.0598H68.117L73.2819%2021.8565H69.9302C69.5715%2022.9734%2069.2056%2024.0974%2068.8417%2025.2151L68.8411%2025.217L68.8411%2025.2171L68.841%2025.2172L68.841%2025.2173C67.9788%2027.8655%2067.1284%2030.4779%2066.4137%2032.873H66.3588C65.7228%2030.8288%2065.0701%2028.8263%2064.4146%2026.815C63.8807%2025.1771%2063.345%2023.5334%2062.8148%2021.8565H59.4082ZM80.7902%2021.4719C85.6253%2021.4719%2087.6034%2025.2082%2087.6308%2029.2192V29.8236H76.6968C76.9165%2032.406%2078.5649%2033.8895%2080.7902%2033.8895C82.411%2033.8895%2083.7572%2033.2851%2084.2792%2031.8565H87.4385C86.5869%2034.7411%2084.1418%2036.4444%2080.7902%2036.4444C76.5319%2036.4444%2073.6198%2033.395%2073.6198%2028.917C73.6198%2024.6038%2076.6418%2021.4719%2080.7902%2021.4719ZM80.7627%2023.9444C78.5649%2023.9444%2077.0814%2025.3455%2076.7517%2027.5159H84.4715C84.2517%2025.2906%2082.9605%2023.9444%2080.7627%2023.9444Z'%20fill='white'/%3e%3c/svg%3e", $S = "data:image/svg+xml,%3csvg%20width='48'%20height='48'%20viewBox='0%200%2048%2048'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M23.2905%2029.5705L31.1539%2010.456L25.6306%2047.9455C25.0917%2047.9816%2024.548%2048%2024%2048C12.6629%2048%203.16172%2040.1391%200.649807%2029.5705H22.1943H23.2905ZM0.108573%2026.2978C0.0367399%2025.5415%200%2024.7751%200%2024C0%2010.7452%2010.7452%200%2024%200C26.5947%200%2029.0932%200.411748%2031.4338%201.17347L21.098%2026.2978H0.108573ZM35.5656%202.96546L30.0244%2040.576L37.8863%2026.2978H47.8914C47.9633%2025.5415%2048%2024.7751%2048%2024C48%2014.9384%2042.9781%207.04982%2035.5656%202.96546ZM47.3502%2029.5705H39.8203L30.1037%2047.2169C38.6305%2044.9814%2045.3056%2038.1729%2047.3502%2029.5705Z'%20fill='%23FF0012'/%3e%3c/svg%3e", WS = "data:image/svg+xml,%3csvg%20width='48'%20height='48'%20viewBox='0%200%2048%2048'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M3.13043%205C1.40154%205%200%206.40154%200%208.13043C0%209.85933%201.40154%2011.2609%203.13043%2011.2609H11.4783C13.2072%2011.2609%2014.6087%209.85933%2014.6087%208.13043C14.6087%206.40154%2013.2072%205%2011.4783%205H3.13043ZM0%2019.6087C0%2016.7272%202.33591%2014.3913%205.21739%2014.3913H9.39131C12.2728%2014.3913%2014.6087%2016.7272%2014.6087%2019.6087C14.6087%2022.4902%2012.2728%2024.8261%209.3913%2024.8261H5.21739C2.3359%2024.8261%200%2022.4902%200%2019.6087ZM0%2035.2608C0%2031.2267%203.27027%2027.9565%207.30435%2027.9565C11.3384%2027.9565%2014.6087%2031.2267%2014.6087%2035.2608C14.6087%2039.2949%2011.3384%2042.5652%207.30435%2042.5652C3.27027%2042.5652%200%2039.2949%200%2035.2608ZM16.6954%208.13043C16.6954%206.40154%2018.0969%205%2019.8258%205H28.1737C29.9026%205%2031.3041%206.40154%2031.3041%208.13043C31.3041%209.85933%2029.9025%2011.2609%2028.1737%2011.2609H19.8258C18.0969%2011.2609%2016.6954%209.85933%2016.6954%208.13043ZM21.9128%2014.3913C19.0313%2014.3913%2016.6954%2016.7272%2016.6954%2019.6087C16.6954%2022.4902%2019.0313%2024.8261%2021.9128%2024.8261H26.0867C28.9682%2024.8261%2031.3041%2022.4902%2031.3041%2019.6087C31.3041%2016.7272%2028.9682%2014.3913%2026.0867%2014.3913H21.9128ZM16.6954%2035.2608C16.6954%2031.2267%2019.9657%2027.9565%2023.9997%2027.9565C28.0338%2027.9565%2031.3041%2031.2267%2031.3041%2035.2608C31.3041%2039.2949%2028.0338%2042.5652%2023.9997%2042.5652C19.9657%2042.5652%2016.6954%2039.2949%2016.6954%2035.2608ZM36.522%205C34.7931%205%2033.3916%206.40154%2033.3916%208.13043C33.3916%209.85933%2034.7931%2011.2609%2036.522%2011.2609H44.8698C46.5987%2011.2609%2048.0003%209.85933%2048.0003%208.13043C48.0003%206.40154%2046.5987%205%2044.8698%205H36.522ZM33.3916%2019.6087C33.3916%2016.7272%2035.7275%2014.3913%2038.609%2014.3913H42.7829C45.6644%2014.3913%2048.0003%2016.7272%2048.0003%2019.6087C48.0003%2022.4902%2045.6643%2024.8261%2042.7829%2024.8261H38.6089C35.7275%2024.8261%2033.3916%2022.4902%2033.3916%2019.6087ZM40.6959%2027.9565C36.6618%2027.9565%2033.3916%2031.2267%2033.3916%2035.2608C33.3916%2039.2949%2036.6618%2042.5652%2040.6959%2042.5652C44.73%2042.5652%2048.0003%2039.2949%2048.0003%2035.2608C48.0003%2031.2267%2044.73%2027.9565%2040.6959%2027.9565Z'%20fill='%23FF0012'/%3e%3c/svg%3e", ZS = "data:image/svg+xml,%3csvg%20width='48'%20height='48'%20viewBox='0%200%2048%2048'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M18.5159%207.99926C20.2258%207.41333%2021.1369%205.55222%2020.551%203.84235C19.9651%202.13247%2018.104%201.22133%2016.3941%201.80726C14.097%202.59439%2011.9626%203.72705%2010.0525%205.14176C4.29115%209.40907%200.545898%2016.2675%200.545898%2024C0.545898%2031.7325%204.29115%2038.5909%2010.0525%2042.8582C11.9571%2044.2688%2014.0848%2045.3991%2016.3744%2046.1859C18.0837%2046.7734%2019.9457%2045.8639%2020.5331%2044.1546C21.1206%2042.4452%2020.2111%2040.5833%2018.5017%2039.9958C16.8559%2039.4302%2015.3232%2038.6167%2013.9483%2037.5984C9.78185%2034.5124%207.09135%2029.5707%207.09135%2024C7.09135%2018.4292%209.78185%2013.4876%2013.9483%2010.4016C15.3271%209.38036%2016.8647%208.56507%2018.5159%207.99926Z'%20fill='%23FF0012'/%3e%3cpath%20d='M31.6068%201.80726C29.8969%201.22133%2028.0358%202.13247%2027.4499%203.84235C26.864%205.55222%2027.7751%207.41333%2029.485%207.99926C31.1362%208.56507%2032.6738%209.38036%2034.0525%2010.4016C38.219%2013.4876%2040.9095%2018.4292%2040.9095%2024C40.9095%2029.5707%2038.219%2034.5124%2034.0525%2037.5984C32.6777%2038.6167%2031.145%2039.4302%2029.4991%2039.9958C27.7898%2040.5833%2026.8803%2042.4452%2027.4678%2044.1546C28.0552%2045.8639%2029.9171%2046.7734%2031.6265%2046.1859C33.9161%2045.3991%2036.0438%2044.2688%2037.9483%2042.8582C43.7097%2038.5909%2047.455%2031.7325%2047.455%2024C47.455%2016.2675%2043.7097%209.40907%2037.9483%205.14176C36.0383%203.72705%2033.9039%202.59439%2031.6068%201.80726Z'%20fill='%23FF0012'/%3e%3cpath%20d='M24.0004%2034.3636C29.7241%2034.3636%2034.3641%2029.7236%2034.3641%2024C34.3641%2018.2763%2029.7241%2013.6363%2024.0004%2013.6363C18.2768%2013.6363%2013.6368%2018.2763%2013.6368%2024C13.6368%2029.7236%2018.2768%2034.3636%2024.0004%2034.3636Z'%20fill='%23FF0012'/%3e%3c/svg%3e", zS = "data:image/svg+xml,%3csvg%20width='48'%20height='48'%20viewBox='0%200%2048%2048'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M31.3131%206.85714C31.3131%2010.6442%2028.2431%2013.7143%2024.456%2013.7143C23.3283%2013.7143%2022.2642%2013.4421%2021.3259%2012.9598C21.6992%2010.225%2020.8347%207.3537%2018.7324%205.25143C18.493%205.01199%2018.2436%204.78862%2017.9855%204.58129C18.9241%201.91284%2021.4666%200%2024.456%200C28.2431%200%2031.3131%203.07005%2031.3131%206.85714ZM17.1169%206.86806C19.7948%209.54595%2019.7948%2013.8876%2017.1169%2016.5655C16.2327%2017.4498%2015.167%2018.042%2014.0397%2018.3423C12.3654%2016.2198%209.77049%2014.8574%206.85731%2014.8574C6.63055%2014.8574%206.40571%2014.8656%206.18309%2014.8818C4.83822%2012.2979%205.25033%209.03717%207.41944%206.86806C10.0973%204.19018%2014.439%204.19018%2017.1169%206.86806ZM33.5996%206.85736C33.5996%209.94847%2032.0656%2012.6813%2029.7173%2014.3361C30.0512%2015.2076%2030.5695%2016.0246%2031.272%2016.7271C33.9499%2019.405%2038.2916%2019.405%2040.9694%2016.7271C43.6473%2014.0492%2043.6473%209.70752%2040.9694%207.02964C38.9515%205.01167%2035.9887%204.51438%2033.5051%205.53776C33.5673%205.96863%2033.5996%206.40923%2033.5996%206.85736ZM18.3769%2033.933C18.0504%2032.9609%2017.5%2032.0475%2016.7257%2031.2731C14.0478%2028.5953%209.7061%2028.5953%207.02822%2031.2731C4.35034%2033.951%204.35034%2038.2927%207.02822%2040.9706C9.16476%2043.1071%2012.3604%2043.5391%2014.9252%2042.2663C14.8801%2041.8982%2014.8568%2041.5233%2014.8568%2041.143C14.8568%2038.2137%2016.2344%2035.6062%2018.3769%2033.933ZM41.1419%2033.1428C41.5171%2033.1428%2041.8871%2033.1202%2042.2505%2033.0763C43.6219%2035.6668%2043.2171%2038.9512%2041.0362%2041.1321C38.3584%2043.81%2034.0167%2043.81%2031.3388%2041.1321C28.6609%2038.4542%2028.6609%2034.1125%2031.3388%2031.4346C32.126%2030.6474%2033.0569%2030.0916%2034.0471%2029.7673C35.7236%2031.827%2038.2791%2033.1428%2041.1419%2033.1428ZM30.4695%2043.4181C30.2115%2043.2109%2029.9622%2042.9875%2029.7228%2042.7482C27.6206%2040.646%2026.7561%2037.7747%2027.1293%2035.0401C26.1909%2034.5577%2025.1267%2034.2854%2023.9989%2034.2854C20.2118%2034.2854%2017.1418%2037.3555%2017.1418%2041.1426C17.1418%2044.9297%2020.2118%2047.9997%2023.9989%2047.9997C26.9884%2047.9997%2029.531%2046.0867%2030.4695%2043.4181ZM13.0785%2026.8874C13.4865%2026.0098%2013.7143%2025.0315%2013.7143%2023.9999C13.7143%2020.2128%2010.6442%2017.1428%206.85714%2017.1428C3.07005%2017.1428%200%2020.2128%200%2023.9999C0%2027.0043%201.93218%2029.5574%204.62171%2030.4844C4.88024%2030.1396%205.16632%2029.8088%205.47995%2029.4952C7.55409%2027.4211%2010.3769%2026.5518%2013.0785%2026.8874ZM42.9775%2018.505C40.7936%2020.6888%2037.7799%2021.537%2034.9515%2021.0494C34.5248%2021.9431%2034.2859%2022.9437%2034.2859%2024C34.2859%2027.7871%2037.356%2030.8572%2041.1431%2030.8572C44.9302%2030.8572%2048.0002%2027.7871%2048.0002%2024C48.0002%2021.1296%2046.2366%2018.6712%2043.7338%2017.6492C43.5025%2017.9461%2043.2504%2018.232%2042.9775%2018.505Z'%20fill='%23FF0012'/%3e%3c/svg%3e", GS = "data:image/svg+xml,%3csvg%20width='104'%20height='68'%20viewBox='0%200%20104%2068'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M8%200C3.58172%200%200%203.58172%200%208V60C0%2064.4183%203.58172%2068%208%2068H96C100.418%2068%20104%2064.4183%20104%2060V8C104%203.58172%20100.418%200%2096%200H8ZM72.7618%209.14397C71.2365%207.61868%2068.7635%207.61868%2067.2382%209.14397L45.144%2031.2382C43.6187%2032.7635%2043.6187%2035.2365%2045.144%2036.7618L67.2382%2058.856C68.7635%2060.3813%2071.2365%2060.3813%2072.7618%2058.856L85.1898%2046.428C85.9524%2045.6654%2085.9524%2044.4289%2085.1898%2043.6662L79.6662%2038.1427C78.9036%2037.38%2077.6671%2037.38%2076.9045%2038.1427L72.0713%2042.9758C70.9274%2044.1198%2069.0726%2044.1198%2067.9287%2042.9758L61.0242%2036.0713C59.8802%2034.9274%2059.8802%2033.0726%2061.0242%2031.9287L67.9287%2025.0242C69.0726%2023.8802%2070.9274%2023.8802%2072.0713%2025.0242L76.9044%2029.8573C77.6671%2030.62%2078.9036%2030.62%2079.6662%2029.8573L85.1898%2024.3338C85.9524%2023.5711%2085.9524%2022.3346%2085.1898%2021.572L72.7618%209.14397Z'%20fill='%23FF0012'/%3e%3c/svg%3e", US = "data:image/svg+xml,%3csvg%20width='400'%20height='122'%20viewBox='0%200%20400%20122'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M60.9176%200C27.2737%20-2.94124e-06%202.94135e-06%2027.2737%200%2060.9176C-2.94112e-06%2094.5614%2027.2737%20121.835%2060.9176%20121.835C94.5614%20121.835%20121.835%2094.5614%20121.835%2060.9176C121.835%2027.2737%2094.5614%202.94124e-06%2060.9176%200ZM60.9179%20103.56C84.4686%20103.56%20103.56%2084.4683%20103.56%2060.9176C103.56%2037.3669%2084.4686%2018.2753%2060.9179%2018.2753C37.3672%2018.2753%2018.2756%2037.3669%2018.2756%2060.9176C18.2756%2084.4683%2037.3672%20103.56%2060.9179%20103.56ZM60.9179%20109.652C87.8329%20109.652%20109.652%2087.8327%20109.652%2060.9176C109.652%2034.0026%2087.8329%2012.1836%2060.9179%2012.1836C34.0028%2012.1836%2012.1838%2034.0026%2012.1838%2060.9176C12.1838%2087.8327%2034.0028%20109.652%2060.9179%20109.652ZM49.2875%2044.7644C48.0386%2043.5154%2046.0136%2043.5154%2044.7646%2044.7644C43.5157%2046.0134%2043.5157%2048.0383%2044.7647%2049.2873L56.395%2060.9176L44.7647%2072.5479C43.5157%2073.7969%2043.5157%2075.8219%2044.7647%2077.0708C46.0136%2078.3198%2048.0386%2078.3198%2049.2876%2077.0708L60.9179%2065.4405L72.5482%2077.0708C73.7971%2078.3198%2075.8221%2078.3198%2077.0711%2077.0708C78.32%2075.8219%2078.32%2073.7969%2077.0711%2072.5479L65.4408%2060.9176L77.0711%2049.2873C78.3201%2048.0384%2078.32%2046.0134%2077.0711%2044.7644C75.8221%2043.5155%2073.7971%2043.5154%2072.5482%2044.7644L60.9179%2056.3947L49.2875%2044.7644Z'%20fill='%2388BB5E'/%3e%3cpath%20d='M198.432%20106.606V24.6281L184.472%2075.9294H173.644L159.685%2024.6281V106.606H149.248V15.2294H167.643L179.515%2061.9619L191.256%2015.2294H209.26V106.606H198.432Z'%20fill='white'/%3e%3cpath%20d='M251.926%2023.8449L241.359%2073.7102H262.624L251.926%2023.8449ZM269.669%20106.606L264.711%2083.5006H239.271L234.183%20106.606H222.572L244.62%2015.2294H259.623L281.28%20106.606H269.669Z'%20fill='white'/%3e%3cpath%20d='M331.883%20106.606L311.531%2064.7031L306.834%2072.5354V106.606H295.484V15.2294H306.834V55.3044L331.23%2015.2294H343.363L318.576%2055.1739L344.668%20106.606H331.883Z'%20fill='white'/%3e%3cpath%20d='M357.209%20106.606V15.2294H400V24.7586H368.559V54.6517H396.738V64.181H368.559V97.0765H400V106.606H357.209Z'%20fill='white'/%3e%3c/svg%3e";
var s4 = /* @__PURE__ */ ((e) => (e.Success = "success", e.Error = "error", e.Info = "info", e.Pending = "pending", e.Warning = "warning", e))(s4 || {});
const c4 = {
  success: or,
  info: Kd,
  pending: nc,
  error: rr,
  warning: r4
}, l4 = {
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
}, u4 = {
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
}, d4 = {
  success: "contentGreen",
  info: "contentSecondary",
  warning: "contentSecondary",
  error: "contentRed",
  pending: "contentLightBlue"
}, ha = P(G).withConfig({
  displayName: "alert__Container",
  componentId: "sc-h63w8q-0"
})(({
  theme: e,
  status: t,
  variant: n
}) => {
  const r = n === "default" ? l4[t] : u4[t], o = r ? e.styleguideColors[r.color] : void 0, i = o && /^#[\da-f]{6}$/i.test(o) ? `${o}${r.alpha ?? ""}` : o;
  return {
    minHeight: 52,
    padding: 16,
    borderRadius: e.borderRadius.base,
    backgroundColor: i,
    svg: {
      color: e.styleguideColors[d4[t]]
    }
  };
}), jS = (e) => {
  const {
    message: t,
    title: n,
    status: r,
    scale: o = "sm",
    lineHeight: i = "sm",
    variant: a = "default"
  } = e, s = e.iconSrc ? e.iconSrc : c4[r], c = e.iconSrc ? "" : r;
  return n ? /* @__PURE__ */ u(ha, { status: c, itemsSpacing: 8, variant: a, children: /* @__PURE__ */ A(Ne, { itemsSpacing: 8, children: [
    /* @__PURE__ */ A(G, { align: "center", itemsSpacing: 8, children: [
      /* @__PURE__ */ u(ge, { src: s, alt: `Alert icon with ${c} status` }),
      /* @__PURE__ */ u(O, { size: 1, lineHeight: i, scale: o, variation: "black", children: n })
    ] }),
    /* @__PURE__ */ u(O, { variation: "black", size: 3, lineHeight: i, scale: o, children: t })
  ] }) }) : /* @__PURE__ */ A(ha, { status: c, align: "center", itemsSpacing: 8, variant: a, children: [
    /* @__PURE__ */ u(ge, { src: s }),
    /* @__PURE__ */ u(O, { size: 3, lineHeight: i, scale: o, variation: "black", children: t })
  ] });
}, f4 = (e, {
  ttl: t,
  width: n
}) => {
  if (e)
    return e;
};
function Mr(e, t) {
  var n = e[0], r = e[1], o = e[2], i = e[3];
  n = nt(n, r, o, i, t[0], 7, -680876936), i = nt(i, n, r, o, t[1], 12, -389564586), o = nt(o, i, n, r, t[2], 17, 606105819), r = nt(r, o, i, n, t[3], 22, -1044525330), n = nt(n, r, o, i, t[4], 7, -176418897), i = nt(i, n, r, o, t[5], 12, 1200080426), o = nt(o, i, n, r, t[6], 17, -1473231341), r = nt(r, o, i, n, t[7], 22, -45705983), n = nt(n, r, o, i, t[8], 7, 1770035416), i = nt(i, n, r, o, t[9], 12, -1958414417), o = nt(o, i, n, r, t[10], 17, -42063), r = nt(r, o, i, n, t[11], 22, -1990404162), n = nt(n, r, o, i, t[12], 7, 1804603682), i = nt(i, n, r, o, t[13], 12, -40341101), o = nt(o, i, n, r, t[14], 17, -1502002290), r = nt(r, o, i, n, t[15], 22, 1236535329), n = rt(n, r, o, i, t[1], 5, -165796510), i = rt(i, n, r, o, t[6], 9, -1069501632), o = rt(o, i, n, r, t[11], 14, 643717713), r = rt(r, o, i, n, t[0], 20, -373897302), n = rt(n, r, o, i, t[5], 5, -701558691), i = rt(i, n, r, o, t[10], 9, 38016083), o = rt(o, i, n, r, t[15], 14, -660478335), r = rt(r, o, i, n, t[4], 20, -405537848), n = rt(n, r, o, i, t[9], 5, 568446438), i = rt(i, n, r, o, t[14], 9, -1019803690), o = rt(o, i, n, r, t[3], 14, -187363961), r = rt(r, o, i, n, t[8], 20, 1163531501), n = rt(n, r, o, i, t[13], 5, -1444681467), i = rt(i, n, r, o, t[2], 9, -51403784), o = rt(o, i, n, r, t[7], 14, 1735328473), r = rt(r, o, i, n, t[12], 20, -1926607734), n = ot(n, r, o, i, t[5], 4, -378558), i = ot(i, n, r, o, t[8], 11, -2022574463), o = ot(o, i, n, r, t[11], 16, 1839030562), r = ot(r, o, i, n, t[14], 23, -35309556), n = ot(n, r, o, i, t[1], 4, -1530992060), i = ot(i, n, r, o, t[4], 11, 1272893353), o = ot(o, i, n, r, t[7], 16, -155497632), r = ot(r, o, i, n, t[10], 23, -1094730640), n = ot(n, r, o, i, t[13], 4, 681279174), i = ot(i, n, r, o, t[0], 11, -358537222), o = ot(o, i, n, r, t[3], 16, -722521979), r = ot(r, o, i, n, t[6], 23, 76029189), n = ot(n, r, o, i, t[9], 4, -640364487), i = ot(i, n, r, o, t[12], 11, -421815835), o = ot(o, i, n, r, t[15], 16, 530742520), r = ot(r, o, i, n, t[2], 23, -995338651), n = it(n, r, o, i, t[0], 6, -198630844), i = it(i, n, r, o, t[7], 10, 1126891415), o = it(o, i, n, r, t[14], 15, -1416354905), r = it(r, o, i, n, t[5], 21, -57434055), n = it(n, r, o, i, t[12], 6, 1700485571), i = it(i, n, r, o, t[3], 10, -1894986606), o = it(o, i, n, r, t[10], 15, -1051523), r = it(r, o, i, n, t[1], 21, -2054922799), n = it(n, r, o, i, t[8], 6, 1873313359), i = it(i, n, r, o, t[15], 10, -30611744), o = it(o, i, n, r, t[6], 15, -1560198380), r = it(r, o, i, n, t[13], 21, 1309151649), n = it(n, r, o, i, t[4], 6, -145523070), i = it(i, n, r, o, t[11], 10, -1120210379), o = it(o, i, n, r, t[2], 15, 718787259), r = it(r, o, i, n, t[9], 21, -343485551), e[0] = pn(n, e[0]), e[1] = pn(r, e[1]), e[2] = pn(o, e[2]), e[3] = pn(i, e[3]);
}
function ir(e, t, n, r, o, i) {
  return t = pn(pn(t, e), pn(r, i)), pn(t << o | t >>> 32 - o, n);
}
function nt(e, t, n, r, o, i, a) {
  return ir(t & n | ~t & r, e, t, o, i, a);
}
function rt(e, t, n, r, o, i, a) {
  return ir(t & r | n & ~r, e, t, o, i, a);
}
function ot(e, t, n, r, o, i, a) {
  return ir(t ^ n ^ r, e, t, o, i, a);
}
function it(e, t, n, r, o, i, a) {
  return ir(n ^ (t | ~r), e, t, o, i, a);
}
function h4(e) {
  var t = e.length, n = [1732584193, -271733879, -1732584194, 271733878], r;
  for (r = 64; r <= e.length; r += 64)
    Mr(n, p4(e.substring(r - 64, r)));
  e = e.substring(r - 64);
  var o = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
  for (r = 0; r < e.length; r++) o[r >> 2] |= e.charCodeAt(r) << (r % 4 << 3);
  if (o[r >> 2] |= 128 << (r % 4 << 3), r > 55)
    for (Mr(n, o), r = 0; r < 16; r++) o[r] = 0;
  return o[14] = t * 8, Mr(n, o), n;
}
function p4(e) {
  var t = [], n;
  for (n = 0; n < 64; n += 4)
    t[n >> 2] = e.charCodeAt(n) + (e.charCodeAt(n + 1) << 8) + (e.charCodeAt(n + 2) << 16) + (e.charCodeAt(n + 3) << 24);
  return t;
}
var pa = "0123456789abcdef".split("");
function m4(e) {
  for (var t = "", n = 0; n < 4; n++) t += pa[e >> n * 8 + 4 & 15] + pa[e >> n * 8 & 15];
  return t;
}
function g4(e) {
  for (var t = 0; t < e.length; t++) e[t] = m4(e[t]);
  return e.join("");
}
function ic(e) {
  return g4(h4(e));
}
function pn(e, t) {
  return e + t & 4294967295;
}
ic("hello") != "5d41402abc4b2a76b9719d911017c592";
const v4 = (e, t, n = 20, r = 5) => {
  let o = "white", i = ic(t), a = Math.floor(n / r), s = i.slice(0, 6), c = i.split("").map((d) => parseInt(d, 16) < 8 ? 0 : 1), l = [];
  l[0] = l[4] = c.slice(0, 5), l[1] = l[3] = c.slice(5, 10), l[2] = c.slice(10, 15), e.imageSmoothingEnabled = !1, e.clearRect(0, 0, n, n), l.forEach((d, f) => {
    d.forEach((h, p) => {
      h ? (e.fillStyle = "#" + s, e.fillRect(a * f, a * p, a, a)) : (e.fillStyle = o, e.fillRect(a * f, a * p, a, a));
    });
  });
}, y4 = (e, t = 20) => {
  const n = Math.floor(0.6 * t), r = Math.floor(1 / 5 * t), o = `<svg width="${n}" height="${n}" viewBox="0 0 19 18" fill="none" xmlns="http://www.w3.org/2000/svg" class="sc-eCssSg hqywXm"><path fill-rule="evenodd" clip-rule="evenodd" d="M5.90629 4.15942L6.3825 2.21968C6.59237 1.3617 7.45803 0.836303 8.31601 1.04617C9.10249 1.23855 9.60951 1.98198 9.5269 2.76541L9.48952 2.97968L9.19874 4.15942H12.3291L12.7701 2.24253C12.9509 1.45331 13.6868 0.935429 14.4714 1.00653L14.6862 1.04076C15.4754 1.22157 15.9933 1.95748 15.9222 2.74204L15.888 2.95683L15.6109 4.15942L16.4128 4.15972C17.2224 4.15972 17.8916 4.76139 17.9975 5.54202L18.0121 5.75903C18.0121 6.5687 17.4104 7.23784 16.6298 7.34374L16.4128 7.35834L14.8774 7.35804L14.1033 10.74L15.3757 10.742C16.1853 10.742 16.8545 11.3437 16.9604 12.1243L16.975 12.3414C16.975 13.151 16.3733 13.8202 15.5927 13.9261L15.3757 13.9407L13.3697 13.9387L12.9553 15.7575C12.7745 16.5467 12.0386 17.0646 11.2541 16.9935L11.0393 16.9592C10.25 16.7784 9.73216 16.0425 9.80326 15.258L9.83749 15.0432L10.088 13.9387H6.80617L6.35836 15.7803C6.16598 16.5668 5.42256 17.0738 4.63912 16.9912L4.42485 16.9538C3.63837 16.7614 3.13135 16.018 3.21396 15.2346L3.25135 15.0203L3.51372 13.9387L2.59919 13.9407C1.78952 13.9407 1.12038 13.339 1.01448 12.5584L0.999878 12.3414C0.999878 11.5317 1.60155 10.8625 2.38217 10.7566L2.59919 10.742L4.29632 10.74L5.1237 7.35804L3.62463 7.35834C2.81496 7.35834 2.14582 6.75667 2.03992 5.97605L2.02532 5.75903C2.02532 4.94936 2.62699 4.28022 3.40762 4.17432L3.62463 4.15972L5.90629 4.15942ZM11.5957 7.35805H8.41626L7.58888 10.7401H10.8216L11.5957 7.35805Z" fill="white"></path><path d="M6.3825 2.21968L6.86808 2.33889L6.86818 2.33848L6.3825 2.21968ZM5.90629 4.15942L5.90636 4.65942L6.2984 4.65937L6.39187 4.27863L5.90629 4.15942ZM8.31601 1.04617L8.43481 0.560492L8.43481 0.560492L8.31601 1.04617ZM9.5269 2.76541L10.0195 2.85135L10.0224 2.83468L10.0241 2.81785L9.5269 2.76541ZM9.48952 2.97968L9.97499 3.09934L9.97911 3.0826L9.98208 3.06562L9.48952 2.97968ZM9.19874 4.15942L8.71327 4.03977L8.56054 4.65942H9.19874V4.15942ZM12.3291 4.15942V4.65942H12.7271L12.8164 4.27153L12.3291 4.15942ZM12.7701 2.24253L13.2574 2.35463L13.2575 2.35419L12.7701 2.24253ZM14.4714 1.00653L14.5501 0.512759L14.5334 0.510095L14.5165 0.508568L14.4714 1.00653ZM14.6862 1.04076L14.7979 0.553386L14.7815 0.549634L14.7649 0.54699L14.6862 1.04076ZM15.9222 2.74204L16.416 2.82073L16.4186 2.80401L16.4202 2.78716L15.9222 2.74204ZM15.888 2.95683L16.3752 3.06909L16.3791 3.05242L16.3817 3.03552L15.888 2.95683ZM15.6109 4.15942L15.1237 4.04717L14.9827 4.65919L15.6107 4.65942L15.6109 4.15942ZM16.4128 4.15972L16.4126 4.65972H16.4128V4.15972ZM17.9975 5.54202L18.4964 5.50846L18.4952 5.49157L18.4929 5.4748L17.9975 5.54202ZM18.0121 5.75903H18.5121V5.74223L18.511 5.72548L18.0121 5.75903ZM16.6298 7.34374L16.6634 7.84261L16.6802 7.84148L16.697 7.8392L16.6298 7.34374ZM16.4128 7.35834L16.4127 7.85834L16.4295 7.85834L16.4463 7.85721L16.4128 7.35834ZM14.8774 7.35804L14.8775 6.85804L14.4789 6.85797L14.39 7.24649L14.8774 7.35804ZM14.1033 10.74L13.6159 10.6285L13.4761 11.2391L14.1025 11.24L14.1033 10.74ZM15.3757 10.742L15.3749 11.242H15.3757V10.742ZM16.9604 12.1243L17.4592 12.0908L17.4581 12.0739L17.4558 12.0571L16.9604 12.1243ZM16.975 12.3414H17.475V12.3246L17.4738 12.3078L16.975 12.3414ZM15.5927 13.9261L15.6262 14.4249L15.6431 14.4238L15.6599 14.4215L15.5927 13.9261ZM15.3757 13.9407L15.3752 14.4407L15.3922 14.4407L15.4092 14.4395L15.3757 13.9407ZM13.3697 13.9387L13.3702 13.4387L12.9709 13.4383L12.8822 13.8276L13.3697 13.9387ZM12.9553 15.7575L13.4427 15.8691L13.4428 15.8685L12.9553 15.7575ZM11.2541 16.9935L11.1754 17.4872L11.1921 17.4899L11.2089 17.4914L11.2541 16.9935ZM11.0393 16.9592L10.9276 17.4466L10.944 17.4504L10.9606 17.453L11.0393 16.9592ZM9.80326 15.258L9.30949 15.1793L9.30682 15.196L9.3053 15.2128L9.80326 15.258ZM9.83749 15.0432L9.34987 14.9326L9.34628 14.9484L9.34372 14.9645L9.83749 15.0432ZM10.088 13.9387L10.5756 14.0492L10.714 13.4387H10.088V13.9387ZM6.80617 13.9387V13.4387H6.41318L6.32033 13.8205L6.80617 13.9387ZM6.35836 15.7803L6.84404 15.8991L6.84421 15.8985L6.35836 15.7803ZM4.63912 16.9912L4.55319 17.4838L4.56986 17.4867L4.58669 17.4885L4.63912 16.9912ZM4.42485 16.9538L4.30605 17.4395L4.32237 17.4435L4.33892 17.4464L4.42485 16.9538ZM3.21396 15.2346L2.7214 15.1487L2.71849 15.1653L2.71672 15.1822L3.21396 15.2346ZM3.25135 15.0203L2.76544 14.9025L2.76159 14.9183L2.75879 14.9344L3.25135 15.0203ZM3.51372 13.9387L3.99963 14.0565L4.14985 13.4373L3.51263 13.4387L3.51372 13.9387ZM2.59919 13.9407L2.59919 14.4407L2.60028 14.4407L2.59919 13.9407ZM1.01448 12.5584L0.515605 12.5919L0.516741 12.6088L0.519016 12.6256L1.01448 12.5584ZM0.999878 12.3414H0.499878V12.3582L0.501006 12.3749L0.999878 12.3414ZM2.38217 10.7566L2.34862 10.2578L2.33173 10.2589L2.31496 10.2612L2.38217 10.7566ZM2.59919 10.742L2.5986 10.242L2.5821 10.2421L2.56563 10.2432L2.59919 10.742ZM4.29632 10.74L4.29691 11.24L4.68886 11.2396L4.782 10.8589L4.29632 10.74ZM5.1237 7.35804L5.60937 7.47686L5.76079 6.85792L5.1236 6.85804L5.1237 7.35804ZM3.62463 7.35834L3.62463 7.85834L3.62473 7.85834L3.62463 7.35834ZM2.03992 5.97605L1.54105 6.00961L1.54219 6.0265L1.54446 6.04327L2.03992 5.97605ZM2.02532 5.75903H1.52532V5.77583L1.52645 5.79259L2.02532 5.75903ZM3.40762 4.17432L3.37405 3.67545L3.35717 3.67659L3.3404 3.67886L3.40762 4.17432ZM3.62463 4.15972L3.62457 3.65972L3.6078 3.65972L3.59107 3.66085L3.62463 4.15972ZM8.41626 7.35805V6.85805H8.02384L7.93058 7.23923L8.41626 7.35805ZM11.5957 7.35805L12.0831 7.4696L12.2231 6.85805H11.5957V7.35805ZM7.58888 10.7401L7.10321 10.6212L6.95182 11.2401H7.58888V10.7401ZM10.8216 10.7401V11.2401H11.2201L11.309 10.8516L10.8216 10.7401ZM5.89692 2.10047L5.42071 4.04021L6.39187 4.27863L6.86808 2.33889L5.89692 2.10047ZM8.43481 0.560492C7.3086 0.28501 6.1723 0.974664 5.89682 2.10088L6.86818 2.33848C7.01244 1.74874 7.60746 1.3876 8.19721 1.53185L8.43481 0.560492ZM10.0241 2.81785C10.1326 1.789 9.46757 0.813115 8.43481 0.560492L8.19721 1.53185C8.73741 1.66399 9.08639 2.17497 9.02966 2.71298L10.0241 2.81785ZM9.98208 3.06562L10.0195 2.85135L9.03434 2.67948L8.99696 2.89375L9.98208 3.06562ZM9.68421 4.27908L9.97499 3.09934L9.00405 2.86003L8.71327 4.03977L9.68421 4.27908ZM12.3291 3.65942H9.19874V4.65942H12.3291V3.65942ZM12.2829 2.13043L11.8418 4.04732L12.8164 4.27153L13.2574 2.35463L12.2829 2.13043ZM14.5165 0.508568C13.4862 0.415197 12.5202 1.09452 12.2828 2.13087L13.2575 2.35419C13.3817 1.8121 13.8875 1.45566 14.4263 1.50449L14.5165 0.508568ZM14.7649 0.54699L14.5501 0.512759L14.3927 1.5003L14.6075 1.53453L14.7649 0.54699ZM16.4202 2.78716C16.5135 1.75683 15.8342 0.790818 14.7979 0.553386L14.5745 1.52813C15.1166 1.65232 15.4731 2.15812 15.4242 2.69691L16.4202 2.78716ZM16.3817 3.03552L16.416 2.82073L15.4284 2.66335L15.3942 2.87814L16.3817 3.03552ZM16.0981 4.27168L16.3752 3.06909L15.4007 2.84458L15.1237 4.04717L16.0981 4.27168ZM16.413 3.65972L15.6111 3.65942L15.6107 4.65942L16.4126 4.65972L16.413 3.65972ZM18.4929 5.4748C18.3539 4.44963 17.476 3.65972 16.4128 3.65972V4.65972C16.9689 4.65972 17.4293 5.07314 17.502 5.60923L18.4929 5.4748ZM18.511 5.72548L18.4964 5.50846L17.4986 5.57557L17.5132 5.79259L18.511 5.72548ZM16.697 7.8392C17.7222 7.70013 18.5121 6.82224 18.5121 5.75903H17.5121C17.5121 6.31516 17.0987 6.77555 16.5626 6.84828L16.697 7.8392ZM16.4463 7.85721L16.6634 7.84261L16.5962 6.84487L16.3792 6.85947L16.4463 7.85721ZM14.8773 7.85804L16.4127 7.85834L16.4129 6.85834L14.8775 6.85804L14.8773 7.85804ZM14.5907 10.8516L15.3648 7.4696L14.39 7.24649L13.6159 10.6285L14.5907 10.8516ZM15.3764 10.242L14.1041 10.2401L14.1025 11.24L15.3749 11.242L15.3764 10.242ZM17.4558 12.0571C17.3167 11.032 16.4389 10.242 15.3757 10.242V11.242C15.9318 11.242 16.3922 11.6555 16.4649 12.1916L17.4558 12.0571ZM17.4738 12.3078L17.4592 12.0908L16.4615 12.1579L16.4761 12.3749L17.4738 12.3078ZM15.6599 14.4215C16.685 14.2825 17.475 13.4046 17.475 12.3414H16.475C16.475 12.8975 16.0615 13.3579 15.5255 13.4306L15.6599 14.4215ZM15.4092 14.4395L15.6262 14.4249L15.5591 13.4272L15.3421 13.4418L15.4092 14.4395ZM13.3692 14.4387L15.3752 14.4407L15.3761 13.4407L13.3702 13.4387L13.3692 14.4387ZM13.4428 15.8685L13.8572 14.0497L12.8822 13.8276L12.4678 15.6464L13.4428 15.8685ZM11.2089 17.4914C12.2393 17.5848 13.2053 16.9055 13.4427 15.8691L12.468 15.6458C12.3438 16.1879 11.838 16.5443 11.2992 16.4955L11.2089 17.4914ZM10.9606 17.453L11.1754 17.4872L11.3328 16.4997L11.118 16.4655L10.9606 17.453ZM9.3053 15.2128C9.21192 16.2432 9.89124 17.2092 10.9276 17.4466L11.1509 16.4719C10.6088 16.3477 10.2524 15.8419 10.3012 15.3031L9.3053 15.2128ZM9.34372 14.9645L9.30949 15.1793L10.297 15.3367L10.3313 15.1219L9.34372 14.9645ZM9.60033 13.8281L9.34987 14.9326L10.3251 15.1537L10.5756 14.0492L9.60033 13.8281ZM6.80617 14.4387H10.088V13.4387H6.80617V14.4387ZM6.84421 15.8985L7.29201 14.0568L6.32033 13.8205L5.87252 15.6622L6.84421 15.8985ZM4.58669 17.4885C5.61554 17.5969 6.59142 16.9319 6.84404 15.8991L5.87268 15.6615C5.74054 16.2017 5.22957 16.5507 4.69156 16.494L4.58669 17.4885ZM4.33892 17.4464L4.55319 17.4838L4.72506 16.4986L4.51079 16.4613L4.33892 17.4464ZM2.71672 15.1822C2.60823 16.211 3.27329 17.1869 4.30605 17.4395L4.54365 16.4681C4.00345 16.336 3.65447 15.825 3.71121 15.287L2.71672 15.1822ZM2.75879 14.9344L2.7214 15.1487L3.70652 15.3205L3.74391 15.1063L2.75879 14.9344ZM3.02782 13.8208L2.76544 14.9025L3.73725 15.1382L3.99963 14.0565L3.02782 13.8208ZM2.60028 14.4407L3.51482 14.4387L3.51263 13.4387L2.5981 13.4407L2.60028 14.4407ZM0.519016 12.6256C0.658092 13.6507 1.53598 14.4407 2.59919 14.4407V13.4407C2.04306 13.4407 1.58267 13.0272 1.50994 12.4912L0.519016 12.6256ZM0.501006 12.3749L0.515605 12.5919L1.51335 12.5248L1.49875 12.3078L0.501006 12.3749ZM2.31496 10.2612C1.28979 10.4003 0.499878 11.2781 0.499878 12.3414H1.49988C1.49988 11.7852 1.9133 11.3248 2.44939 11.2521L2.31496 10.2612ZM2.56563 10.2432L2.34862 10.2578L2.41573 11.2555L2.63274 11.2409L2.56563 10.2432ZM4.29573 10.24L2.5986 10.242L2.59978 11.242L4.29691 11.24L4.29573 10.24ZM4.63802 7.23923L3.81064 10.6212L4.782 10.8589L5.60937 7.47686L4.63802 7.23923ZM3.62473 7.85834L5.1238 7.85804L5.1236 6.85804L3.62453 6.85834L3.62473 7.85834ZM1.54446 6.04327C1.68354 7.06843 2.56143 7.85834 3.62463 7.85834V6.85834C3.0685 6.85834 2.60811 6.44492 2.53538 5.90884L1.54446 6.04327ZM1.52645 5.79259L1.54105 6.00961L2.53879 5.94249L2.52419 5.72547L1.52645 5.79259ZM3.3404 3.67886C2.31524 3.81794 1.52532 4.69582 1.52532 5.75903H2.52532C2.52532 5.2029 2.93874 4.74251 3.47483 4.66978L3.3404 3.67886ZM3.59107 3.66085L3.37405 3.67545L3.44118 4.67319L3.6582 4.65859L3.59107 3.66085ZM5.90623 3.65942L3.62457 3.65972L3.6247 4.65972L5.90636 4.65942L5.90623 3.65942ZM8.41626 7.85805H11.5957V6.85805H8.41626V7.85805ZM8.07456 10.8589L8.90194 7.47687L7.93058 7.23923L7.10321 10.6212L8.07456 10.8589ZM10.8216 10.2401H7.58888V11.2401H10.8216V10.2401ZM11.1083 7.2465L10.3342 10.6285L11.309 10.8516L12.0831 7.4696L11.1083 7.2465Z" fill="#DFE1E4"></path></svg>`, i = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(o), a = new Image();
  a.onload = function() {
    e.drawImage(a, r, r);
  }, a.src = i;
}, o0 = 5, C4 = ({
  hexString: e,
  size: t = 20
}) => {
  const n = e.toLowerCase();
  let r = Math.floor(t / o0);
  const i = {
    borderRadius: `${Math.floor(1 / 10 * t)}px`,
    backgroundColor: "rgb(152, 157, 178)"
  }, a = ne(null), s = ne(0);
  return ee(() => {
    if (a.current) {
      const c = a.current.getContext("2d");
      c && (c.canvas.height = r * o0, c.canvas.width = r * o0, n.startsWith("01") && n.length === 66 || n.startsWith("02") && n.length === 68 ? s.current = requestAnimationFrame(() => v4(c, n, t, o0)) : s.current = requestAnimationFrame(() => y4(c, t)));
    }
    return () => cancelAnimationFrame(s.current);
  }, [r, e]), /* @__PURE__ */ u("canvas", { className: "account-identicon", style: i, ref: a });
}, w4 = (e) => e == null ? !1 : new RegExp("^([0-9A-Fa-f]){64}$").test(e.trim()), ma = (e = "default") => {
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
}, eo = (e = "default") => {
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
}, b4 = (e = "default") => {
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
}, ac = (e = "default") => ({
  tiny: 0,
  small: 0,
  default: 4,
  average: 4,
  semiMedium: 4,
  medium: 4,
  big: 0
})[e], Er = P.div.withConfig({
  displayName: "avatar__BackgroundWrapper",
  componentId: "sc-1p1ar3a-0"
})(({
  theme: e,
  sizeType: t,
  withBgColor: n = !1
}) => ({
  borderRadius: ma(t),
  height: eo(t),
  width: eo(t),
  padding: 0,
  margin: ac(t),
  backgroundColor: n ? e.styleguideColors[b4(t)] : "transparent",
  "& > canvas": {
    borderRadius: ma(t)
  }
})), x4 = P.div.withConfig({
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
})), _t = me.forwardRef(function(t, n) {
  const {
    loading: r,
    hash: o,
    src: i,
    size: a = "default",
    transparentBg: s = !1,
    ...c
  } = t, l = eo(a), d = 2, f = "86400";
  if (r || !o && !i)
    return /* @__PURE__ */ u("div", { ...c, children: /* @__PURE__ */ u(i2, { style: {
      borderRadius: 2,
      width: l,
      fontSize: `${l}px`,
      margin: ac(a)
    } }) });
  if (i) {
    const h = f4(i, {
      ttl: f,
      width: l * d
    });
    return /* @__PURE__ */ u("span", { ref: n, ...c, children: /* @__PURE__ */ u(Er, { sizeType: a, style: {
      background: `url("${h}") center / contain no-repeat`
    }, children: /* @__PURE__ */ u("div", { style: {
      width: l,
      height: l
    } }) }) });
  }
  return o && w4(o) ? /* @__PURE__ */ u("span", { ref: n, ...c, children: /* @__PURE__ */ u(Er, { sizeType: a, withBgColor: !s, children: /* @__PURE__ */ u(x4, { children: /* @__PURE__ */ u(ge, { src: Ud, size: l - 8 }) }) }) }) : /* @__PURE__ */ u("span", { ref: n, ...c, children: /* @__PURE__ */ u(Er, { sizeType: a, children: o && /* @__PURE__ */ u(C4, { hexString: o, size: l, ...c }) }) });
});
_t.displayName = "Avatar";
function ar(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
function _4(e) {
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
var Ir, ga;
function L4() {
  return ga || (ga = 1, Ir = function() {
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
  }), Ir;
}
var Pr, va;
function S4() {
  if (va) return Pr;
  va = 1;
  var e = L4(), t = {
    "text/plain": "Text",
    "text/html": "Url",
    default: "Text"
  }, n = "Copy to clipboard: #{key}, Enter";
  function r(i) {
    var a = (/mac os x/i.test(navigator.userAgent) ? "⌘" : "Ctrl") + "+C";
    return i.replace(/#{\s*key\s*}/g, a);
  }
  function o(i, a) {
    var s, c, l, d, f, h, p = !1;
    a || (a = {}), s = a.debug || !1;
    try {
      l = e(), d = document.createRange(), f = document.getSelection(), h = document.createElement("span"), h.textContent = i, h.ariaHidden = "true", h.style.all = "unset", h.style.position = "fixed", h.style.top = 0, h.style.clip = "rect(0, 0, 0, 0)", h.style.whiteSpace = "pre", h.style.webkitUserSelect = "text", h.style.MozUserSelect = "text", h.style.msUserSelect = "text", h.style.userSelect = "text", h.addEventListener("copy", function(m) {
        if (m.stopPropagation(), a.format)
          if (m.preventDefault(), typeof m.clipboardData > "u") {
            s && console.warn("unable to use e.clipboardData"), s && console.warn("trying IE specific stuff"), window.clipboardData.clearData();
            var v = t[a.format] || t.default;
            window.clipboardData.setData(v, i);
          } else
            m.clipboardData.clearData(), m.clipboardData.setData(a.format, i);
        a.onCopy && (m.preventDefault(), a.onCopy(m.clipboardData));
      }), document.body.appendChild(h), d.selectNodeContents(h), f.addRange(d);
      var g = document.execCommand("copy");
      if (!g)
        throw new Error("copy command was unsuccessful");
      p = !0;
    } catch (m) {
      s && console.error("unable to copy using execCommand: ", m), s && console.warn("trying IE specific stuff");
      try {
        window.clipboardData.setData(a.format || "text", i), a.onCopy && a.onCopy(window.clipboardData), p = !0;
      } catch (v) {
        s && console.error("unable to copy using clipboardData: ", v), s && console.error("falling back to prompt"), c = r("message" in a ? a.message : n), window.prompt(c, i);
      }
    } finally {
      f && (typeof f.removeRange == "function" ? f.removeRange(d) : f.removeAllRanges()), h && document.body.removeChild(h), l();
    }
    return p;
  }
  return Pr = o, Pr;
}
var M4 = S4();
const sc = /* @__PURE__ */ ar(M4), ya = {
  blue: "contentBlue",
  gray: "contentTertiary",
  green: "contentGreen"
}, E4 = U1(["0%{opacity:0;}25%{opacity:1;}75%{opacity:1;}100%{opacity:0;}"]), I4 = P.span.withConfig({
  displayName: "copy__StyledContainer",
  componentId: "sc-1fp6ltg-0"
})(["line-height:20px;cursor:pointer;position:relative;> :not(:first-child){margin-left:8px;}pointer-events:", ";animation:", ";& svg{color:", ";path{fill:", ";}:hover{color:", ";path{fill:", ";}}:active{color:", ";path{fill:", ";}}}"], (e) => e.isCopied ? "none" : "initial", (e) => e.isCopied ? Q3(["", " 3s"], E4) : "none", (e) => e.isCopied ? e.theme.styleguideColors.contentGreen : e.theme.styleguideColors.contentTertiary, (e) => e.isCopied ? e.theme.styleguideColors.contentGreen : e.theme.styleguideColors.contentTertiary, (e) => e.theme.styleguideColors.fillPrimaryBlue, (e) => e.theme.styleguideColors.fillPrimaryBlue, (e) => e.theme.styleguideColors.fillPrimaryBlueClick, (e) => e.theme.styleguideColors.fillPrimaryBlueClick), P4 = P(ge).withConfig({
  displayName: "copy__StyledSvgIcon",
  componentId: "sc-1fp6ltg-1"
})(({
  theme: e,
  variation: t = "blue"
}) => e.withMedia({
  color: e.styleguideColors[ya[t]],
  path: {
    fill: e.styleguideColors[ya[t]]
  }
})), sr = ({
  value: e,
  label: t,
  copiedLabel: n = "Copied!",
  variation: r,
  styles: o,
  minified: i = !1
}) => {
  const [a, s] = he(!1), c = a ? or : rc, l = a ? n : t ?? (i ? "Copy" : "Copy Public Key"), d = a ? "green" : "black", f = (h) => {
    h?.stopPropagation(), e && (sc(e), s(!0), setTimeout(() => s(!1), 2800));
  };
  return /* @__PURE__ */ u(G, { style: o, align: "center", itemsSpacing: 8, children: /* @__PURE__ */ A(I4, { onClick: f, isCopied: a, role: "button", "aria-label": l, tabIndex: 0, onKeyDown: (h) => {
    (h.key === "Enter" || h.key === " ") && (h.preventDefault(), f());
  }, children: [
    /* @__PURE__ */ u(P4, { variation: r, size: 16, src: c, role: "img", alt: "Copy button" }),
    !i && /* @__PURE__ */ u(O, { size: 3, variation: d, children: l })
  ] }) });
}, k4 = (e, t) => ({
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
}, T4 = P.a.withConfig({
  displayName: "link__StyledLink",
  componentId: "sc-npzuii-0"
})(({
  theme: e,
  color: t,
  lineHeight: n = "sm"
}) => {
  const r = k4(e, t);
  return {
    textDecoration: "none",
    lineHeight: Le({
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
}), st = me.forwardRef(function({
  color: t = "primaryRed",
  ...n
}, r) {
  return /* @__PURE__ */ u(T4, { ref: r, target: "_blank", color: t, ...n });
});
var to = function(e, t) {
  return to = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(n, r) {
    n.__proto__ = r;
  } || function(n, r) {
    for (var o in r) Object.prototype.hasOwnProperty.call(r, o) && (n[o] = r[o]);
  }, to(e, t);
};
function Ot(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Class extends value " + String(t) + " is not a constructor or null");
  to(e, t);
  function n() {
    this.constructor = e;
  }
  e.prototype = t === null ? Object.create(t) : (n.prototype = t.prototype, new n());
}
var oe = function() {
  return oe = Object.assign || function(t) {
    for (var n, r = 1, o = arguments.length; r < o; r++) {
      n = arguments[r];
      for (var i in n) Object.prototype.hasOwnProperty.call(n, i) && (t[i] = n[i]);
    }
    return t;
  }, oe.apply(this, arguments);
};
function H4(e, t) {
  var n = {};
  for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var o = 0, r = Object.getOwnPropertySymbols(e); o < r.length; o++)
      t.indexOf(r[o]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[o]) && (n[r[o]] = e[r[o]]);
  return n;
}
function nn(e, t, n) {
  if (n || arguments.length === 2) for (var r = 0, o = t.length, i; r < o; r++)
    (i || !(r in t)) && (i || (i = Array.prototype.slice.call(t, 0, r)), i[r] = t[r]);
  return e.concat(i || Array.prototype.slice.call(t));
}
function $t(e, t) {
  var n = t && t.cache ? t.cache : F4, r = t && t.serializer ? t.serializer : O4, o = t && t.strategy ? t.strategy : N4;
  return o(e, {
    cache: n,
    serializer: r
  });
}
function D4(e) {
  return e == null || typeof e == "number" || typeof e == "boolean";
}
function A4(e, t, n, r) {
  var o = D4(r) ? r : n(r), i = t.get(o);
  return typeof i > "u" && (i = e.call(this, r), t.set(o, i)), i;
}
function cc(e, t, n) {
  var r = Array.prototype.slice.call(arguments, 3), o = n(r), i = t.get(o);
  return typeof i > "u" && (i = e.apply(this, r), t.set(o, i)), i;
}
function lc(e, t, n, r, o) {
  return n.bind(t, e, r, o);
}
function N4(e, t) {
  var n = e.length === 1 ? A4 : cc;
  return lc(e, this, n, t.cache.create(), t.serializer);
}
function R4(e, t) {
  return lc(e, this, cc, t.cache.create(), t.serializer);
}
var O4 = function() {
  return JSON.stringify(arguments);
}, B4 = (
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
), F4 = {
  create: function() {
    return new B4();
  }
}, Wt = {
  variadic: R4
}, ye;
(function(e) {
  e[e.EXPECT_ARGUMENT_CLOSING_BRACE = 1] = "EXPECT_ARGUMENT_CLOSING_BRACE", e[e.EMPTY_ARGUMENT = 2] = "EMPTY_ARGUMENT", e[e.MALFORMED_ARGUMENT = 3] = "MALFORMED_ARGUMENT", e[e.EXPECT_ARGUMENT_TYPE = 4] = "EXPECT_ARGUMENT_TYPE", e[e.INVALID_ARGUMENT_TYPE = 5] = "INVALID_ARGUMENT_TYPE", e[e.EXPECT_ARGUMENT_STYLE = 6] = "EXPECT_ARGUMENT_STYLE", e[e.INVALID_NUMBER_SKELETON = 7] = "INVALID_NUMBER_SKELETON", e[e.INVALID_DATE_TIME_SKELETON = 8] = "INVALID_DATE_TIME_SKELETON", e[e.EXPECT_NUMBER_SKELETON = 9] = "EXPECT_NUMBER_SKELETON", e[e.EXPECT_DATE_TIME_SKELETON = 10] = "EXPECT_DATE_TIME_SKELETON", e[e.UNCLOSED_QUOTE_IN_ARGUMENT_STYLE = 11] = "UNCLOSED_QUOTE_IN_ARGUMENT_STYLE", e[e.EXPECT_SELECT_ARGUMENT_OPTIONS = 12] = "EXPECT_SELECT_ARGUMENT_OPTIONS", e[e.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE = 13] = "EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE", e[e.INVALID_PLURAL_ARGUMENT_OFFSET_VALUE = 14] = "INVALID_PLURAL_ARGUMENT_OFFSET_VALUE", e[e.EXPECT_SELECT_ARGUMENT_SELECTOR = 15] = "EXPECT_SELECT_ARGUMENT_SELECTOR", e[e.EXPECT_PLURAL_ARGUMENT_SELECTOR = 16] = "EXPECT_PLURAL_ARGUMENT_SELECTOR", e[e.EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT = 17] = "EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT", e[e.EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT = 18] = "EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT", e[e.INVALID_PLURAL_ARGUMENT_SELECTOR = 19] = "INVALID_PLURAL_ARGUMENT_SELECTOR", e[e.DUPLICATE_PLURAL_ARGUMENT_SELECTOR = 20] = "DUPLICATE_PLURAL_ARGUMENT_SELECTOR", e[e.DUPLICATE_SELECT_ARGUMENT_SELECTOR = 21] = "DUPLICATE_SELECT_ARGUMENT_SELECTOR", e[e.MISSING_OTHER_CLAUSE = 22] = "MISSING_OTHER_CLAUSE", e[e.INVALID_TAG = 23] = "INVALID_TAG", e[e.INVALID_TAG_NAME = 25] = "INVALID_TAG_NAME", e[e.UNMATCHED_CLOSING_TAG = 26] = "UNMATCHED_CLOSING_TAG", e[e.UNCLOSED_TAG = 27] = "UNCLOSED_TAG";
})(ye || (ye = {}));
var Be;
(function(e) {
  e[e.literal = 0] = "literal", e[e.argument = 1] = "argument", e[e.number = 2] = "number", e[e.date = 3] = "date", e[e.time = 4] = "time", e[e.select = 5] = "select", e[e.plural = 6] = "plural", e[e.pound = 7] = "pound", e[e.tag = 8] = "tag";
})(Be || (Be = {}));
var Jn;
(function(e) {
  e[e.number = 0] = "number", e[e.dateTime = 1] = "dateTime";
})(Jn || (Jn = {}));
function Ca(e) {
  return e.type === Be.literal;
}
function V4(e) {
  return e.type === Be.argument;
}
function uc(e) {
  return e.type === Be.number;
}
function dc(e) {
  return e.type === Be.date;
}
function fc(e) {
  return e.type === Be.time;
}
function hc(e) {
  return e.type === Be.select;
}
function pc(e) {
  return e.type === Be.plural;
}
function $4(e) {
  return e.type === Be.pound;
}
function mc(e) {
  return e.type === Be.tag;
}
function gc(e) {
  return !!(e && typeof e == "object" && e.type === Jn.number);
}
function no(e) {
  return !!(e && typeof e == "object" && e.type === Jn.dateTime);
}
var vc = /[ \xA0\u1680\u2000-\u200A\u202F\u205F\u3000]/, W4 = /(?:[Eec]{1,6}|G{1,5}|[Qq]{1,5}|(?:[yYur]+|U{1,5})|[ML]{1,5}|d{1,2}|D{1,3}|F{1}|[abB]{1,5}|[hkHK]{1,2}|w{1,2}|W{1}|m{1,2}|s{1,2}|[zZOvVxX]{1,4})(?=([^']*'[^']*')*[^']*$)/g;
function Z4(e) {
  var t = {};
  return e.replace(W4, function(n) {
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
var z4 = /[\t-\r \x85\u200E\u200F\u2028\u2029]/i;
function G4(e) {
  if (e.length === 0)
    throw new Error("Number skeleton cannot be empty");
  for (var t = e.split(z4).filter(function(h) {
    return h.length > 0;
  }), n = [], r = 0, o = t; r < o.length; r++) {
    var i = o[r], a = i.split("/");
    if (a.length === 0)
      throw new Error("Invalid number skeleton");
    for (var s = a[0], c = a.slice(1), l = 0, d = c; l < d.length; l++) {
      var f = d[l];
      if (f.length === 0)
        throw new Error("Invalid number skeleton");
    }
    n.push({ stem: s, options: c });
  }
  return n;
}
function U4(e) {
  return e.replace(/^(.*?)-/, "");
}
var wa = /^\.(?:(0+)(\*)?|(#+)|(0+)(#+))$/g, yc = /^(@+)?(\+|#+)?[rs]?$/g, j4 = /(\*)(0+)|(#+)(0+)|(0+)/g, Cc = /^(0+)$/;
function ba(e) {
  var t = {};
  return e[e.length - 1] === "r" ? t.roundingPriority = "morePrecision" : e[e.length - 1] === "s" && (t.roundingPriority = "lessPrecision"), e.replace(yc, function(n, r, o) {
    return typeof o != "string" ? (t.minimumSignificantDigits = r.length, t.maximumSignificantDigits = r.length) : o === "+" ? t.minimumSignificantDigits = r.length : r[0] === "#" ? t.maximumSignificantDigits = r.length : (t.minimumSignificantDigits = r.length, t.maximumSignificantDigits = r.length + (typeof o == "string" ? o.length : 0)), "";
  }), t;
}
function wc(e) {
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
function K4(e) {
  var t;
  if (e[0] === "E" && e[1] === "E" ? (t = {
    notation: "engineering"
  }, e = e.slice(2)) : e[0] === "E" && (t = {
    notation: "scientific"
  }, e = e.slice(1)), t) {
    var n = e.slice(0, 2);
    if (n === "+!" ? (t.signDisplay = "always", e = e.slice(2)) : n === "+?" && (t.signDisplay = "exceptZero", e = e.slice(2)), !Cc.test(e))
      throw new Error("Malformed concise eng/scientific notation");
    t.minimumIntegerDigits = e.length;
  }
  return t;
}
function xa(e) {
  var t = {}, n = wc(e);
  return n || t;
}
function q4(e) {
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
        t.style = "unit", t.unit = U4(o.options[0]);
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
        t = oe(oe(oe({}, t), { notation: "scientific" }), o.options.reduce(function(c, l) {
          return oe(oe({}, c), xa(l));
        }, {}));
        continue;
      case "engineering":
        t = oe(oe(oe({}, t), { notation: "engineering" }), o.options.reduce(function(c, l) {
          return oe(oe({}, c), xa(l));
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
        o.options[0].replace(j4, function(c, l, d, f, h, p) {
          if (l)
            t.minimumIntegerDigits = d.length;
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
    if (Cc.test(o.stem)) {
      t.minimumIntegerDigits = o.stem.length;
      continue;
    }
    if (wa.test(o.stem)) {
      if (o.options.length > 1)
        throw new RangeError("Fraction-precision stems only accept a single optional option");
      o.stem.replace(wa, function(c, l, d, f, h, p) {
        return d === "*" ? t.minimumFractionDigits = l.length : f && f[0] === "#" ? t.maximumFractionDigits = f.length : h && p ? (t.minimumFractionDigits = h.length, t.maximumFractionDigits = h.length + p.length) : (t.minimumFractionDigits = l.length, t.maximumFractionDigits = l.length), "";
      });
      var i = o.options[0];
      i === "w" ? t = oe(oe({}, t), { trailingZeroDisplay: "stripIfInteger" }) : i && (t = oe(oe({}, t), ba(i)));
      continue;
    }
    if (yc.test(o.stem)) {
      t = oe(oe({}, t), ba(o.stem));
      continue;
    }
    var a = wc(o.stem);
    a && (t = oe(oe({}, t), a));
    var s = K4(o.stem);
    s && (t = oe(oe({}, t), s));
  }
  return t;
}
var i0 = {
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
function Y4(e, t) {
  for (var n = "", r = 0; r < e.length; r++) {
    var o = e.charAt(r);
    if (o === "j") {
      for (var i = 0; r + 1 < e.length && e.charAt(r + 1) === o; )
        i++, r++;
      var a = 1 + (i & 1), s = i < 2 ? 1 : 3 + (i >> 1), c = "a", l = X4(t);
      for ((l == "H" || l == "k") && (s = 0); s-- > 0; )
        n += c;
      for (; a-- > 0; )
        n = l + n;
    } else o === "J" ? n += "H" : n += o;
  }
  return n;
}
function X4(e) {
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
  var o = i0[r || ""] || i0[n || ""] || i0["".concat(n, "-001")] || i0["001"];
  return o[0];
}
var kr, Q4 = new RegExp("^".concat(vc.source, "*")), J4 = new RegExp("".concat(vc.source, "*$"));
function be(e, t) {
  return { start: e, end: t };
}
var e5 = !!String.prototype.startsWith && "_a".startsWith("a", 1), t5 = !!String.fromCodePoint, n5 = !!Object.fromEntries, r5 = !!String.prototype.codePointAt, o5 = !!String.prototype.trimStart, i5 = !!String.prototype.trimEnd, a5 = !!Number.isSafeInteger, s5 = a5 ? Number.isSafeInteger : function(e) {
  return typeof e == "number" && isFinite(e) && Math.floor(e) === e && Math.abs(e) <= 9007199254740991;
}, ro = !0;
try {
  var c5 = xc("([^\\p{White_Space}\\p{Pattern_Syntax}]*)", "yu");
  ro = ((kr = c5.exec("a")) === null || kr === void 0 ? void 0 : kr[0]) === "a";
} catch {
  ro = !1;
}
var _a = e5 ? (
  // Native
  function(t, n, r) {
    return t.startsWith(n, r);
  }
) : (
  // For IE11
  function(t, n, r) {
    return t.slice(r, r + n.length) === n;
  }
), oo = t5 ? String.fromCodePoint : (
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
), La = (
  // native
  n5 ? Object.fromEntries : (
    // Ponyfill
    function(t) {
      for (var n = {}, r = 0, o = t; r < o.length; r++) {
        var i = o[r], a = i[0], s = i[1];
        n[a] = s;
      }
      return n;
    }
  )
), bc = r5 ? (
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
), l5 = o5 ? (
  // Native
  function(t) {
    return t.trimStart();
  }
) : (
  // Ponyfill
  function(t) {
    return t.replace(Q4, "");
  }
), u5 = i5 ? (
  // Native
  function(t) {
    return t.trimEnd();
  }
) : (
  // Ponyfill
  function(t) {
    return t.replace(J4, "");
  }
);
function xc(e, t) {
  return new RegExp(e, t);
}
var io;
if (ro) {
  var Sa = xc("([^\\p{White_Space}\\p{Pattern_Syntax}]*)", "yu");
  io = function(t, n) {
    var r;
    Sa.lastIndex = n;
    var o = Sa.exec(t);
    return (r = o[1]) !== null && r !== void 0 ? r : "";
  };
} else
  io = function(t, n) {
    for (var r = []; ; ) {
      var o = bc(t, n);
      if (o === void 0 || _c(o) || p5(o))
        break;
      r.push(o), n += o >= 65536 ? 2 : 1;
    }
    return oo.apply(void 0, r);
  };
var d5 = (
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
              type: Be.pound,
              location: be(s, this.clonePosition())
            });
          } else if (i === 60 && !this.ignoreTag && this.peek() === 47) {
            if (r)
              break;
            return this.error(ye.UNMATCHED_CLOSING_TAG, be(this.clonePosition(), this.clonePosition()));
          } else if (i === 60 && !this.ignoreTag && ao(this.peek() || 0)) {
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
            type: Be.literal,
            value: "<".concat(o, "/>"),
            location: be(r, this.clonePosition())
          },
          err: null
        };
      if (this.bumpIf(">")) {
        var i = this.parseMessage(t + 1, n, !0);
        if (i.err)
          return i;
        var a = i.val, s = this.clonePosition();
        if (this.bumpIf("</")) {
          if (this.isEOF() || !ao(this.char()))
            return this.error(ye.INVALID_TAG, be(s, this.clonePosition()));
          var c = this.clonePosition(), l = this.parseTagName();
          return o !== l ? this.error(ye.UNMATCHED_CLOSING_TAG, be(c, this.clonePosition())) : (this.bumpSpace(), this.bumpIf(">") ? {
            val: {
              type: Be.tag,
              value: o,
              children: a,
              location: be(r, this.clonePosition())
            },
            err: null
          } : this.error(ye.INVALID_TAG, be(s, this.clonePosition())));
        } else
          return this.error(ye.UNCLOSED_TAG, be(r, this.clonePosition()));
      } else
        return this.error(ye.INVALID_TAG, be(r, this.clonePosition()));
    }, e.prototype.parseTagName = function() {
      var t = this.offset();
      for (this.bump(); !this.isEOF() && h5(this.char()); )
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
      var c = be(r, this.clonePosition());
      return {
        val: { type: Be.literal, value: o, location: c },
        err: null
      };
    }, e.prototype.tryParseLeftAngleBracket = function() {
      return !this.isEOF() && this.char() === 60 && (this.ignoreTag || // If at the opening tag or closing tag position, bail.
      !f5(this.peek() || 0)) ? (this.bump(), "<") : null;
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
      return oo.apply(void 0, n);
    }, e.prototype.tryParseUnquoted = function(t, n) {
      if (this.isEOF())
        return null;
      var r = this.char();
      return r === 60 || r === 123 || r === 35 && (n === "plural" || n === "selectordinal") || r === 125 && t > 0 ? null : (this.bump(), oo(r));
    }, e.prototype.parseArgument = function(t, n) {
      var r = this.clonePosition();
      if (this.bump(), this.bumpSpace(), this.isEOF())
        return this.error(ye.EXPECT_ARGUMENT_CLOSING_BRACE, be(r, this.clonePosition()));
      if (this.char() === 125)
        return this.bump(), this.error(ye.EMPTY_ARGUMENT, be(r, this.clonePosition()));
      var o = this.parseIdentifierIfPossible().value;
      if (!o)
        return this.error(ye.MALFORMED_ARGUMENT, be(r, this.clonePosition()));
      if (this.bumpSpace(), this.isEOF())
        return this.error(ye.EXPECT_ARGUMENT_CLOSING_BRACE, be(r, this.clonePosition()));
      switch (this.char()) {
        // Simple argument: `{name}`
        case 125:
          return this.bump(), {
            val: {
              type: Be.argument,
              // value does not include the opening and closing braces.
              value: o,
              location: be(r, this.clonePosition())
            },
            err: null
          };
        // Argument with options: `{name, format, ...}`
        case 44:
          return this.bump(), this.bumpSpace(), this.isEOF() ? this.error(ye.EXPECT_ARGUMENT_CLOSING_BRACE, be(r, this.clonePosition())) : this.parseArgumentOptions(t, n, o, r);
        default:
          return this.error(ye.MALFORMED_ARGUMENT, be(r, this.clonePosition()));
      }
    }, e.prototype.parseIdentifierIfPossible = function() {
      var t = this.clonePosition(), n = this.offset(), r = io(this.message, n), o = n + r.length;
      this.bumpTo(o);
      var i = this.clonePosition(), a = be(t, i);
      return { value: r, location: a };
    }, e.prototype.parseArgumentOptions = function(t, n, r, o) {
      var i, a = this.clonePosition(), s = this.parseIdentifierIfPossible().value, c = this.clonePosition();
      switch (s) {
        case "":
          return this.error(ye.EXPECT_ARGUMENT_TYPE, be(a, c));
        case "number":
        case "date":
        case "time": {
          this.bumpSpace();
          var l = null;
          if (this.bumpIf(",")) {
            this.bumpSpace();
            var d = this.clonePosition(), f = this.parseSimpleArgStyleIfPossible();
            if (f.err)
              return f;
            var h = u5(f.val);
            if (h.length === 0)
              return this.error(ye.EXPECT_ARGUMENT_STYLE, be(this.clonePosition(), this.clonePosition()));
            var p = be(d, this.clonePosition());
            l = { style: h, styleLocation: p };
          }
          var g = this.tryParseArgumentClose(o);
          if (g.err)
            return g;
          var m = be(o, this.clonePosition());
          if (l && _a(l?.style, "::", 0)) {
            var v = l5(l.style.slice(2));
            if (s === "number") {
              var f = this.parseNumberSkeletonFromString(v, l.styleLocation);
              return f.err ? f : {
                val: { type: Be.number, value: r, location: m, style: f.val },
                err: null
              };
            } else {
              if (v.length === 0)
                return this.error(ye.EXPECT_DATE_TIME_SKELETON, m);
              var x = v;
              this.locale && (x = Y4(v, this.locale));
              var h = {
                type: Jn.dateTime,
                pattern: x,
                location: l.styleLocation,
                parsedOptions: this.shouldParseSkeletons ? Z4(x) : {}
              }, C = s === "date" ? Be.date : Be.time;
              return {
                val: { type: C, value: r, location: m, style: h },
                err: null
              };
            }
          }
          return {
            val: {
              type: s === "number" ? Be.number : s === "date" ? Be.date : Be.time,
              value: r,
              location: m,
              style: (i = l?.style) !== null && i !== void 0 ? i : null
            },
            err: null
          };
        }
        case "plural":
        case "selectordinal":
        case "select": {
          var y = this.clonePosition();
          if (this.bumpSpace(), !this.bumpIf(","))
            return this.error(ye.EXPECT_SELECT_ARGUMENT_OPTIONS, be(y, oe({}, y)));
          this.bumpSpace();
          var w = this.parseIdentifierIfPossible(), b = 0;
          if (s !== "select" && w.value === "offset") {
            if (!this.bumpIf(":"))
              return this.error(ye.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE, be(this.clonePosition(), this.clonePosition()));
            this.bumpSpace();
            var f = this.tryParseDecimalInteger(ye.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE, ye.INVALID_PLURAL_ARGUMENT_OFFSET_VALUE);
            if (f.err)
              return f;
            this.bumpSpace(), w = this.parseIdentifierIfPossible(), b = f.val;
          }
          var I = this.tryParsePluralOrSelectOptions(t, s, n, w);
          if (I.err)
            return I;
          var g = this.tryParseArgumentClose(o);
          if (g.err)
            return g;
          var D = be(o, this.clonePosition());
          return s === "select" ? {
            val: {
              type: Be.select,
              value: r,
              options: La(I.val),
              location: D
            },
            err: null
          } : {
            val: {
              type: Be.plural,
              value: r,
              options: La(I.val),
              offset: b,
              pluralType: s === "plural" ? "cardinal" : "ordinal",
              location: D
            },
            err: null
          };
        }
        default:
          return this.error(ye.INVALID_ARGUMENT_TYPE, be(a, c));
      }
    }, e.prototype.tryParseArgumentClose = function(t) {
      return this.isEOF() || this.char() !== 125 ? this.error(ye.EXPECT_ARGUMENT_CLOSING_BRACE, be(t, this.clonePosition())) : (this.bump(), { val: !0, err: null });
    }, e.prototype.parseSimpleArgStyleIfPossible = function() {
      for (var t = 0, n = this.clonePosition(); !this.isEOF(); ) {
        var r = this.char();
        switch (r) {
          case 39: {
            this.bump();
            var o = this.clonePosition();
            if (!this.bumpUntil("'"))
              return this.error(ye.UNCLOSED_QUOTE_IN_ARGUMENT_STYLE, be(o, this.clonePosition()));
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
        r = G4(t);
      } catch {
        return this.error(ye.INVALID_NUMBER_SKELETON, n);
      }
      return {
        val: {
          type: Jn.number,
          tokens: r,
          location: n,
          parsedOptions: this.shouldParseSkeletons ? q4(r) : {}
        },
        err: null
      };
    }, e.prototype.tryParsePluralOrSelectOptions = function(t, n, r, o) {
      for (var i, a = !1, s = [], c = /* @__PURE__ */ new Set(), l = o.value, d = o.location; ; ) {
        if (l.length === 0) {
          var f = this.clonePosition();
          if (n !== "select" && this.bumpIf("=")) {
            var h = this.tryParseDecimalInteger(ye.EXPECT_PLURAL_ARGUMENT_SELECTOR, ye.INVALID_PLURAL_ARGUMENT_SELECTOR);
            if (h.err)
              return h;
            d = be(f, this.clonePosition()), l = this.message.slice(f.offset, this.offset());
          } else
            break;
        }
        if (c.has(l))
          return this.error(n === "select" ? ye.DUPLICATE_SELECT_ARGUMENT_SELECTOR : ye.DUPLICATE_PLURAL_ARGUMENT_SELECTOR, d);
        l === "other" && (a = !0), this.bumpSpace();
        var p = this.clonePosition();
        if (!this.bumpIf("{"))
          return this.error(n === "select" ? ye.EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT : ye.EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT, be(this.clonePosition(), this.clonePosition()));
        var g = this.parseMessage(t + 1, n, r);
        if (g.err)
          return g;
        var m = this.tryParseArgumentClose(p);
        if (m.err)
          return m;
        s.push([
          l,
          {
            value: g.val,
            location: be(p, this.clonePosition())
          }
        ]), c.add(l), this.bumpSpace(), i = this.parseIdentifierIfPossible(), l = i.value, d = i.location;
      }
      return s.length === 0 ? this.error(n === "select" ? ye.EXPECT_SELECT_ARGUMENT_SELECTOR : ye.EXPECT_PLURAL_ARGUMENT_SELECTOR, be(this.clonePosition(), this.clonePosition())) : this.requiresOtherClause && !a ? this.error(ye.MISSING_OTHER_CLAUSE, be(this.clonePosition(), this.clonePosition())) : { val: s, err: null };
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
      var c = be(o, this.clonePosition());
      return i ? (a *= r, s5(a) ? { val: a, err: null } : this.error(n, c)) : this.error(t, c);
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
      var n = bc(this.message, t);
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
      if (_a(this.message, t, this.offset())) {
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
      for (; !this.isEOF() && _c(this.char()); )
        this.bump();
    }, e.prototype.peek = function() {
      if (this.isEOF())
        return null;
      var t = this.char(), n = this.offset(), r = this.message.charCodeAt(n + (t >= 65536 ? 2 : 1));
      return r ?? null;
    }, e;
  })()
);
function ao(e) {
  return e >= 97 && e <= 122 || e >= 65 && e <= 90;
}
function f5(e) {
  return ao(e) || e === 47;
}
function h5(e) {
  return e === 45 || e === 46 || e >= 48 && e <= 57 || e === 95 || e >= 97 && e <= 122 || e >= 65 && e <= 90 || e == 183 || e >= 192 && e <= 214 || e >= 216 && e <= 246 || e >= 248 && e <= 893 || e >= 895 && e <= 8191 || e >= 8204 && e <= 8205 || e >= 8255 && e <= 8256 || e >= 8304 && e <= 8591 || e >= 11264 && e <= 12271 || e >= 12289 && e <= 55295 || e >= 63744 && e <= 64975 || e >= 65008 && e <= 65533 || e >= 65536 && e <= 983039;
}
function _c(e) {
  return e >= 9 && e <= 13 || e === 32 || e === 133 || e >= 8206 && e <= 8207 || e === 8232 || e === 8233;
}
function p5(e) {
  return e >= 33 && e <= 35 || e === 36 || e >= 37 && e <= 39 || e === 40 || e === 41 || e === 42 || e === 43 || e === 44 || e === 45 || e >= 46 && e <= 47 || e >= 58 && e <= 59 || e >= 60 && e <= 62 || e >= 63 && e <= 64 || e === 91 || e === 92 || e === 93 || e === 94 || e === 96 || e === 123 || e === 124 || e === 125 || e === 126 || e === 161 || e >= 162 && e <= 165 || e === 166 || e === 167 || e === 169 || e === 171 || e === 172 || e === 174 || e === 176 || e === 177 || e === 182 || e === 187 || e === 191 || e === 215 || e === 247 || e >= 8208 && e <= 8213 || e >= 8214 && e <= 8215 || e === 8216 || e === 8217 || e === 8218 || e >= 8219 && e <= 8220 || e === 8221 || e === 8222 || e === 8223 || e >= 8224 && e <= 8231 || e >= 8240 && e <= 8248 || e === 8249 || e === 8250 || e >= 8251 && e <= 8254 || e >= 8257 && e <= 8259 || e === 8260 || e === 8261 || e === 8262 || e >= 8263 && e <= 8273 || e === 8274 || e === 8275 || e >= 8277 && e <= 8286 || e >= 8592 && e <= 8596 || e >= 8597 && e <= 8601 || e >= 8602 && e <= 8603 || e >= 8604 && e <= 8607 || e === 8608 || e >= 8609 && e <= 8610 || e === 8611 || e >= 8612 && e <= 8613 || e === 8614 || e >= 8615 && e <= 8621 || e === 8622 || e >= 8623 && e <= 8653 || e >= 8654 && e <= 8655 || e >= 8656 && e <= 8657 || e === 8658 || e === 8659 || e === 8660 || e >= 8661 && e <= 8691 || e >= 8692 && e <= 8959 || e >= 8960 && e <= 8967 || e === 8968 || e === 8969 || e === 8970 || e === 8971 || e >= 8972 && e <= 8991 || e >= 8992 && e <= 8993 || e >= 8994 && e <= 9e3 || e === 9001 || e === 9002 || e >= 9003 && e <= 9083 || e === 9084 || e >= 9085 && e <= 9114 || e >= 9115 && e <= 9139 || e >= 9140 && e <= 9179 || e >= 9180 && e <= 9185 || e >= 9186 && e <= 9254 || e >= 9255 && e <= 9279 || e >= 9280 && e <= 9290 || e >= 9291 && e <= 9311 || e >= 9472 && e <= 9654 || e === 9655 || e >= 9656 && e <= 9664 || e === 9665 || e >= 9666 && e <= 9719 || e >= 9720 && e <= 9727 || e >= 9728 && e <= 9838 || e === 9839 || e >= 9840 && e <= 10087 || e === 10088 || e === 10089 || e === 10090 || e === 10091 || e === 10092 || e === 10093 || e === 10094 || e === 10095 || e === 10096 || e === 10097 || e === 10098 || e === 10099 || e === 10100 || e === 10101 || e >= 10132 && e <= 10175 || e >= 10176 && e <= 10180 || e === 10181 || e === 10182 || e >= 10183 && e <= 10213 || e === 10214 || e === 10215 || e === 10216 || e === 10217 || e === 10218 || e === 10219 || e === 10220 || e === 10221 || e === 10222 || e === 10223 || e >= 10224 && e <= 10239 || e >= 10240 && e <= 10495 || e >= 10496 && e <= 10626 || e === 10627 || e === 10628 || e === 10629 || e === 10630 || e === 10631 || e === 10632 || e === 10633 || e === 10634 || e === 10635 || e === 10636 || e === 10637 || e === 10638 || e === 10639 || e === 10640 || e === 10641 || e === 10642 || e === 10643 || e === 10644 || e === 10645 || e === 10646 || e === 10647 || e === 10648 || e >= 10649 && e <= 10711 || e === 10712 || e === 10713 || e === 10714 || e === 10715 || e >= 10716 && e <= 10747 || e === 10748 || e === 10749 || e >= 10750 && e <= 11007 || e >= 11008 && e <= 11055 || e >= 11056 && e <= 11076 || e >= 11077 && e <= 11078 || e >= 11079 && e <= 11084 || e >= 11085 && e <= 11123 || e >= 11124 && e <= 11125 || e >= 11126 && e <= 11157 || e === 11158 || e >= 11159 && e <= 11263 || e >= 11776 && e <= 11777 || e === 11778 || e === 11779 || e === 11780 || e === 11781 || e >= 11782 && e <= 11784 || e === 11785 || e === 11786 || e === 11787 || e === 11788 || e === 11789 || e >= 11790 && e <= 11798 || e === 11799 || e >= 11800 && e <= 11801 || e === 11802 || e === 11803 || e === 11804 || e === 11805 || e >= 11806 && e <= 11807 || e === 11808 || e === 11809 || e === 11810 || e === 11811 || e === 11812 || e === 11813 || e === 11814 || e === 11815 || e === 11816 || e === 11817 || e >= 11818 && e <= 11822 || e === 11823 || e >= 11824 && e <= 11833 || e >= 11834 && e <= 11835 || e >= 11836 && e <= 11839 || e === 11840 || e === 11841 || e === 11842 || e >= 11843 && e <= 11855 || e >= 11856 && e <= 11857 || e === 11858 || e >= 11859 && e <= 11903 || e >= 12289 && e <= 12291 || e === 12296 || e === 12297 || e === 12298 || e === 12299 || e === 12300 || e === 12301 || e === 12302 || e === 12303 || e === 12304 || e === 12305 || e >= 12306 && e <= 12307 || e === 12308 || e === 12309 || e === 12310 || e === 12311 || e === 12312 || e === 12313 || e === 12314 || e === 12315 || e === 12316 || e === 12317 || e >= 12318 && e <= 12319 || e === 12320 || e === 12336 || e === 64830 || e === 64831 || e >= 65093 && e <= 65094;
}
function so(e) {
  e.forEach(function(t) {
    if (delete t.location, hc(t) || pc(t))
      for (var n in t.options)
        delete t.options[n].location, so(t.options[n].value);
    else uc(t) && gc(t.style) || (dc(t) || fc(t)) && no(t.style) ? delete t.style.location : mc(t) && so(t.children);
  });
}
function m5(e, t) {
  t === void 0 && (t = {}), t = oe({ shouldParseSkeletons: !0, requiresOtherClause: !0 }, t);
  var n = new d5(e, t).parse();
  if (n.err) {
    var r = SyntaxError(ye[n.err.kind]);
    throw r.location = n.err.location, r.originalMessage = n.err.message, r;
  }
  return t?.captureLocation || so(n.val), n.val;
}
var jt;
(function(e) {
  e.MISSING_VALUE = "MISSING_VALUE", e.INVALID_VALUE = "INVALID_VALUE", e.MISSING_INTL_API = "MISSING_INTL_API";
})(jt || (jt = {}));
var bn = (
  /** @class */
  (function(e) {
    Ot(t, e);
    function t(n, r, o) {
      var i = e.call(this, n) || this;
      return i.code = r, i.originalMessage = o, i;
    }
    return t.prototype.toString = function() {
      return "[formatjs Error: ".concat(this.code, "] ").concat(this.message);
    }, t;
  })(Error)
), Ma = (
  /** @class */
  (function(e) {
    Ot(t, e);
    function t(n, r, o, i) {
      return e.call(this, 'Invalid values for "'.concat(n, '": "').concat(r, '". Options are "').concat(Object.keys(o).join('", "'), '"'), jt.INVALID_VALUE, i) || this;
    }
    return t;
  })(bn)
), g5 = (
  /** @class */
  (function(e) {
    Ot(t, e);
    function t(n, r, o) {
      return e.call(this, 'Value for "'.concat(n, '" must be of type ').concat(r), jt.INVALID_VALUE, o) || this;
    }
    return t;
  })(bn)
), v5 = (
  /** @class */
  (function(e) {
    Ot(t, e);
    function t(n, r) {
      return e.call(this, 'The intl string context variable "'.concat(n, '" was not provided to the string "').concat(r, '"'), jt.MISSING_VALUE, r) || this;
    }
    return t;
  })(bn)
), dt;
(function(e) {
  e[e.literal = 0] = "literal", e[e.object = 1] = "object";
})(dt || (dt = {}));
function y5(e) {
  return e.length < 2 ? e : e.reduce(function(t, n) {
    var r = t[t.length - 1];
    return !r || r.type !== dt.literal || n.type !== dt.literal ? t.push(n) : r.value += n.value, t;
  }, []);
}
function C5(e) {
  return typeof e == "function";
}
function I0(e, t, n, r, o, i, a) {
  if (e.length === 1 && Ca(e[0]))
    return [
      {
        type: dt.literal,
        value: e[0].value
      }
    ];
  for (var s = [], c = 0, l = e; c < l.length; c++) {
    var d = l[c];
    if (Ca(d)) {
      s.push({
        type: dt.literal,
        value: d.value
      });
      continue;
    }
    if ($4(d)) {
      typeof i == "number" && s.push({
        type: dt.literal,
        value: n.getNumberFormat(t).format(i)
      });
      continue;
    }
    var f = d.value;
    if (!(o && f in o))
      throw new v5(f, a);
    var h = o[f];
    if (V4(d)) {
      (!h || typeof h == "string" || typeof h == "number") && (h = typeof h == "string" || typeof h == "number" ? String(h) : ""), s.push({
        type: typeof h == "string" ? dt.literal : dt.object,
        value: h
      });
      continue;
    }
    if (dc(d)) {
      var p = typeof d.style == "string" ? r.date[d.style] : no(d.style) ? d.style.parsedOptions : void 0;
      s.push({
        type: dt.literal,
        value: n.getDateTimeFormat(t, p).format(h)
      });
      continue;
    }
    if (fc(d)) {
      var p = typeof d.style == "string" ? r.time[d.style] : no(d.style) ? d.style.parsedOptions : r.time.medium;
      s.push({
        type: dt.literal,
        value: n.getDateTimeFormat(t, p).format(h)
      });
      continue;
    }
    if (uc(d)) {
      var p = typeof d.style == "string" ? r.number[d.style] : gc(d.style) ? d.style.parsedOptions : void 0;
      p && p.scale && (h = h * (p.scale || 1)), s.push({
        type: dt.literal,
        value: n.getNumberFormat(t, p).format(h)
      });
      continue;
    }
    if (mc(d)) {
      var g = d.children, m = d.value, v = o[m];
      if (!C5(v))
        throw new g5(m, "function", a);
      var x = I0(g, t, n, r, o, i), C = v(x.map(function(b) {
        return b.value;
      }));
      Array.isArray(C) || (C = [C]), s.push.apply(s, C.map(function(b) {
        return {
          type: typeof b == "string" ? dt.literal : dt.object,
          value: b
        };
      }));
    }
    if (hc(d)) {
      var y = d.options[h] || d.options.other;
      if (!y)
        throw new Ma(d.value, h, Object.keys(d.options), a);
      s.push.apply(s, I0(y.value, t, n, r, o));
      continue;
    }
    if (pc(d)) {
      var y = d.options["=".concat(h)];
      if (!y) {
        if (!Intl.PluralRules)
          throw new bn(`Intl.PluralRules is not available in this environment.
Try polyfilling it using "@formatjs/intl-pluralrules"
`, jt.MISSING_INTL_API, a);
        var w = n.getPluralRules(t, { type: d.pluralType }).select(h - (d.offset || 0));
        y = d.options[w] || d.options.other;
      }
      if (!y)
        throw new Ma(d.value, h, Object.keys(d.options), a);
      s.push.apply(s, I0(y.value, t, n, r, o, h - (d.offset || 0)));
      continue;
    }
  }
  return y5(s);
}
function w5(e, t) {
  return t ? oe(oe(oe({}, e || {}), t || {}), Object.keys(e).reduce(function(n, r) {
    return n[r] = oe(oe({}, e[r]), t[r] || {}), n;
  }, {})) : e;
}
function b5(e, t) {
  return t ? Object.keys(e).reduce(function(n, r) {
    return n[r] = w5(e[r], t[r]), n;
  }, oe({}, e)) : e;
}
function Tr(e) {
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
function x5(e) {
  return e === void 0 && (e = {
    number: {},
    dateTime: {},
    pluralRules: {}
  }), {
    getNumberFormat: $t(function() {
      for (var t, n = [], r = 0; r < arguments.length; r++)
        n[r] = arguments[r];
      return new ((t = Intl.NumberFormat).bind.apply(t, nn([void 0], n, !1)))();
    }, {
      cache: Tr(e.number),
      strategy: Wt.variadic
    }),
    getDateTimeFormat: $t(function() {
      for (var t, n = [], r = 0; r < arguments.length; r++)
        n[r] = arguments[r];
      return new ((t = Intl.DateTimeFormat).bind.apply(t, nn([void 0], n, !1)))();
    }, {
      cache: Tr(e.dateTime),
      strategy: Wt.variadic
    }),
    getPluralRules: $t(function() {
      for (var t, n = [], r = 0; r < arguments.length; r++)
        n[r] = arguments[r];
      return new ((t = Intl.PluralRules).bind.apply(t, nn([void 0], n, !1)))();
    }, {
      cache: Tr(e.pluralRules),
      strategy: Wt.variadic
    })
  };
}
var Lc = (
  /** @class */
  (function() {
    function e(t, n, r, o) {
      n === void 0 && (n = e.defaultLocale);
      var i = this;
      if (this.formatterCache = {
        number: {},
        dateTime: {},
        pluralRules: {}
      }, this.format = function(c) {
        var l = i.formatToParts(c);
        if (l.length === 1)
          return l[0].value;
        var d = l.reduce(function(f, h) {
          return !f.length || h.type !== dt.literal || typeof f[f.length - 1] != "string" ? f.push(h.value) : f[f.length - 1] += h.value, f;
        }, []);
        return d.length <= 1 ? d[0] || "" : d;
      }, this.formatToParts = function(c) {
        return I0(i.ast, i.locales, i.formatters, i.formats, c, void 0, i.message);
      }, this.resolvedOptions = function() {
        var c;
        return {
          locale: ((c = i.resolvedLocale) === null || c === void 0 ? void 0 : c.toString()) || Intl.NumberFormat.supportedLocalesOf(i.locales)[0]
        };
      }, this.getAst = function() {
        return i.ast;
      }, this.locales = n, this.resolvedLocale = e.resolveLocale(n), typeof t == "string") {
        if (this.message = t, !e.__parse)
          throw new TypeError("IntlMessageFormat.__parse must be set to process `message` of type `string`");
        var a = o || {};
        a.formatters;
        var s = H4(a, ["formatters"]);
        this.ast = e.__parse(t, oe(oe({}, s), { locale: this.resolvedLocale }));
      } else
        this.ast = t;
      if (!Array.isArray(this.ast))
        throw new TypeError("A message must be provided as a String or AST.");
      this.formats = b5(e.formats, r), this.formatters = o && o.formatters || x5(this.formatterCache);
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
    }, e.__parse = m5, e.formats = {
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
), Hn;
(function(e) {
  e.FORMAT_ERROR = "FORMAT_ERROR", e.UNSUPPORTED_FORMATTER = "UNSUPPORTED_FORMATTER", e.INVALID_CONFIG = "INVALID_CONFIG", e.MISSING_DATA = "MISSING_DATA", e.MISSING_TRANSLATION = "MISSING_TRANSLATION";
})(Hn || (Hn = {}));
var O2 = (
  /** @class */
  (function(e) {
    Ot(t, e);
    function t(n, r, o) {
      var i = this, a = o ? o instanceof Error ? o : new Error(String(o)) : void 0;
      return i = e.call(this, "[@formatjs/intl Error ".concat(n, "] ").concat(r, `
`).concat(a ? `
`.concat(a.message, `
`).concat(a.stack) : "")) || this, i.code = n, typeof Error.captureStackTrace == "function" && Error.captureStackTrace(i, t), i;
    }
    return t;
  })(Error)
), _5 = (
  /** @class */
  (function(e) {
    Ot(t, e);
    function t(n, r) {
      return e.call(this, Hn.UNSUPPORTED_FORMATTER, n, r) || this;
    }
    return t;
  })(O2)
), L5 = (
  /** @class */
  (function(e) {
    Ot(t, e);
    function t(n, r) {
      return e.call(this, Hn.INVALID_CONFIG, n, r) || this;
    }
    return t;
  })(O2)
), Ea = (
  /** @class */
  (function(e) {
    Ot(t, e);
    function t(n, r) {
      return e.call(this, Hn.MISSING_DATA, n, r) || this;
    }
    return t;
  })(O2)
), kt = (
  /** @class */
  (function(e) {
    Ot(t, e);
    function t(n, r, o) {
      var i = e.call(this, Hn.FORMAT_ERROR, "".concat(n, `
Locale: `).concat(r, `
`), o) || this;
      return i.locale = r, i;
    }
    return t;
  })(O2)
), Hr = (
  /** @class */
  (function(e) {
    Ot(t, e);
    function t(n, r, o, i) {
      var a = e.call(this, "".concat(n, `
MessageID: `).concat(o?.id, `
Default Message: `).concat(o?.defaultMessage, `
Description: `).concat(o?.description, `
`), r, i) || this;
      return a.descriptor = o, a.locale = r, a;
    }
    return t;
  })(kt)
), S5 = (
  /** @class */
  (function(e) {
    Ot(t, e);
    function t(n, r) {
      var o = e.call(this, Hn.MISSING_TRANSLATION, 'Missing message: "'.concat(n.id, '" for locale "').concat(r, '", using ').concat(n.defaultMessage ? "default message (".concat(typeof n.defaultMessage == "string" ? n.defaultMessage : n.defaultMessage.map(function(i) {
        var a;
        return (a = i.value) !== null && a !== void 0 ? a : JSON.stringify(i);
      }).join(), ")") : "id", " as fallback.")) || this;
      return o.descriptor = n, o;
    }
    return t;
  })(O2)
);
function M5(e, t, n) {
  if (n === void 0 && (n = Error), !e)
    throw new n(t);
}
function s2(e, t, n) {
  return n === void 0 && (n = {}), t.reduce(function(r, o) {
    return o in e ? r[o] = e[o] : o in n && (r[o] = n[o]), r;
  }, {});
}
var E5 = function(e) {
  process.env.NODE_ENV !== "production" && console.error(e);
}, I5 = function(e) {
  process.env.NODE_ENV !== "production" && console.warn(e);
}, P5 = {
  formats: {},
  messages: {},
  timeZone: void 0,
  defaultLocale: "en",
  defaultFormats: {},
  fallbackOnEmptyString: !0,
  onError: E5,
  onWarn: I5
};
function Sc() {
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
function Ln(e) {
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
function k5(e) {
  e === void 0 && (e = Sc());
  var t = Intl.RelativeTimeFormat, n = Intl.ListFormat, r = Intl.DisplayNames, o = $t(function() {
    for (var s, c = [], l = 0; l < arguments.length; l++)
      c[l] = arguments[l];
    return new ((s = Intl.DateTimeFormat).bind.apply(s, nn([void 0], c, !1)))();
  }, {
    cache: Ln(e.dateTime),
    strategy: Wt.variadic
  }), i = $t(function() {
    for (var s, c = [], l = 0; l < arguments.length; l++)
      c[l] = arguments[l];
    return new ((s = Intl.NumberFormat).bind.apply(s, nn([void 0], c, !1)))();
  }, {
    cache: Ln(e.number),
    strategy: Wt.variadic
  }), a = $t(function() {
    for (var s, c = [], l = 0; l < arguments.length; l++)
      c[l] = arguments[l];
    return new ((s = Intl.PluralRules).bind.apply(s, nn([void 0], c, !1)))();
  }, {
    cache: Ln(e.pluralRules),
    strategy: Wt.variadic
  });
  return {
    getDateTimeFormat: o,
    getNumberFormat: i,
    getMessageFormat: $t(function(s, c, l, d) {
      return new Lc(s, c, l, oe({ formatters: {
        getNumberFormat: i,
        getDateTimeFormat: o,
        getPluralRules: a
      } }, d || {}));
    }, {
      cache: Ln(e.message),
      strategy: Wt.variadic
    }),
    getRelativeTimeFormat: $t(function() {
      for (var s = [], c = 0; c < arguments.length; c++)
        s[c] = arguments[c];
      return new (t.bind.apply(t, nn([void 0], s, !1)))();
    }, {
      cache: Ln(e.relativeTime),
      strategy: Wt.variadic
    }),
    getPluralRules: a,
    getListFormat: $t(function() {
      for (var s = [], c = 0; c < arguments.length; c++)
        s[c] = arguments[c];
      return new (n.bind.apply(n, nn([void 0], s, !1)))();
    }, {
      cache: Ln(e.list),
      strategy: Wt.variadic
    }),
    getDisplayNames: $t(function() {
      for (var s = [], c = 0; c < arguments.length; c++)
        s[c] = arguments[c];
      return new (r.bind.apply(r, nn([void 0], s, !1)))();
    }, {
      cache: Ln(e.displayNames),
      strategy: Wt.variadic
    })
  };
}
function Ao(e, t, n, r) {
  var o = e && e[t], i;
  if (o && (i = o[n]), i)
    return i;
  r(new _5("No ".concat(t, " format named: ").concat(n)));
}
function a0(e, t) {
  return Object.keys(e).reduce(function(n, r) {
    return n[r] = oe({ timeZone: t }, e[r]), n;
  }, {});
}
function Ia(e, t) {
  var n = Object.keys(oe(oe({}, e), t));
  return n.reduce(function(r, o) {
    return r[o] = oe(oe({}, e[o] || {}), t[o] || {}), r;
  }, {});
}
function Pa(e, t) {
  if (!t)
    return e;
  var n = Lc.formats;
  return oe(oe(oe({}, n), e), { date: Ia(a0(n.date, t), a0(e.date || {}, t)), time: Ia(a0(n.time, t), a0(e.time || {}, t)) });
}
var ka = function(e, t, n, r, o) {
  var i = e.locale, a = e.formats, s = e.messages, c = e.defaultLocale, l = e.defaultFormats, d = e.fallbackOnEmptyString, f = e.onError, h = e.timeZone, p = e.defaultRichTextElements;
  n === void 0 && (n = { id: "" });
  var g = n.id, m = n.defaultMessage;
  M5(!!g, "[@formatjs/intl] An `id` must be provided to format a message. You can either:\n1. Configure your build toolchain with [babel-plugin-formatjs](https://formatjs.github.io/docs/tooling/babel-plugin)\nor [@formatjs/ts-transformer](https://formatjs.github.io/docs/tooling/ts-transformer) OR\n2. Configure your `eslint` config to include [eslint-plugin-formatjs](https://formatjs.github.io/docs/tooling/linter#enforce-id)\nto autofix this issue");
  var v = String(g), x = (
    // In case messages is Object.create(null)
    // e.g import('foo.json') from webpack)
    // See https://github.com/formatjs/formatjs/issues/1914
    s && Object.prototype.hasOwnProperty.call(s, v) && s[v]
  );
  if (Array.isArray(x) && x.length === 1 && x[0].type === Be.literal)
    return x[0].value;
  if (!r && x && typeof x == "string" && !p)
    return x.replace(/'\{(.*?)\}'/gi, "{$1}");
  if (r = oe(oe({}, p), r || {}), a = Pa(a, h), l = Pa(l, h), !x) {
    if (d === !1 && x === "")
      return x;
    if ((!m || i && i.toLowerCase() !== c.toLowerCase()) && f(new S5(n, i)), m)
      try {
        var C = t.getMessageFormat(m, c, l, o);
        return C.format(r);
      } catch (y) {
        return f(new Hr('Error formatting default message for: "'.concat(v, '", rendering default message verbatim'), i, n, y)), typeof m == "string" ? m : v;
      }
    return v;
  }
  try {
    var C = t.getMessageFormat(x, i, a, oe({ formatters: t }, o || {}));
    return C.format(r);
  } catch (y) {
    f(new Hr('Error formatting message: "'.concat(v, '", using ').concat(m ? "default message" : "id", " as fallback."), i, n, y));
  }
  if (m)
    try {
      var C = t.getMessageFormat(m, c, l, o);
      return C.format(r);
    } catch (y) {
      f(new Hr('Error formatting the default message for: "'.concat(v, '", rendering message verbatim'), i, n, y));
    }
  return typeof x == "string" ? x : typeof m == "string" ? m : v;
}, T5 = [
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
function B2(e, t, n, r) {
  var o = e.locale, i = e.formats, a = e.onError, s = e.timeZone;
  r === void 0 && (r = {});
  var c = r.format, l = oe(oe({}, s && { timeZone: s }), c && Ao(i, t, c, a)), d = s2(r, T5, l);
  return t === "time" && !d.hour && !d.minute && !d.second && !d.timeStyle && !d.dateStyle && (d = oe(oe({}, d), { hour: "numeric", minute: "numeric" })), n(o, d);
}
function H5(e, t) {
  for (var n = [], r = 2; r < arguments.length; r++)
    n[r - 2] = arguments[r];
  var o = n[0], i = n[1], a = i === void 0 ? {} : i, s = typeof o == "string" ? new Date(o || 0) : o;
  try {
    return B2(e, "date", t, a).format(s);
  } catch (c) {
    e.onError(new kt("Error formatting date.", e.locale, c));
  }
  return String(s);
}
function D5(e, t) {
  for (var n = [], r = 2; r < arguments.length; r++)
    n[r - 2] = arguments[r];
  var o = n[0], i = n[1], a = i === void 0 ? {} : i, s = typeof o == "string" ? new Date(o || 0) : o;
  try {
    return B2(e, "time", t, a).format(s);
  } catch (c) {
    e.onError(new kt("Error formatting time.", e.locale, c));
  }
  return String(s);
}
function A5(e, t) {
  for (var n = [], r = 2; r < arguments.length; r++)
    n[r - 2] = arguments[r];
  var o = n[0], i = n[1], a = n[2], s = a === void 0 ? {} : a, c = typeof o == "string" ? new Date(o || 0) : o, l = typeof i == "string" ? new Date(i || 0) : i;
  try {
    return B2(e, "dateTimeRange", t, s).formatRange(c, l);
  } catch (d) {
    e.onError(new kt("Error formatting date time range.", e.locale, d));
  }
  return String(c);
}
function N5(e, t) {
  for (var n = [], r = 2; r < arguments.length; r++)
    n[r - 2] = arguments[r];
  var o = n[0], i = n[1], a = i === void 0 ? {} : i, s = typeof o == "string" ? new Date(o || 0) : o;
  try {
    return B2(e, "date", t, a).formatToParts(s);
  } catch (c) {
    e.onError(new kt("Error formatting date.", e.locale, c));
  }
  return [];
}
function R5(e, t) {
  for (var n = [], r = 2; r < arguments.length; r++)
    n[r - 2] = arguments[r];
  var o = n[0], i = n[1], a = i === void 0 ? {} : i, s = typeof o == "string" ? new Date(o || 0) : o;
  try {
    return B2(e, "time", t, a).formatToParts(s);
  } catch (c) {
    e.onError(new kt("Error formatting time.", e.locale, c));
  }
  return [];
}
var O5 = [
  "style",
  "type",
  "fallback",
  "languageDisplay"
];
function B5(e, t, n, r) {
  var o = e.locale, i = e.onError, a = Intl.DisplayNames;
  a || i(new bn(`Intl.DisplayNames is not available in this environment.
Try polyfilling it using "@formatjs/intl-displaynames"
`, jt.MISSING_INTL_API));
  var s = s2(r, O5);
  try {
    return t(o, s).of(n);
  } catch (c) {
    i(new kt("Error formatting display name.", o, c));
  }
}
var F5 = [
  "type",
  "style"
], Ta = Date.now();
function V5(e) {
  return "".concat(Ta, "_").concat(e, "_").concat(Ta);
}
function $5(e, t, n, r) {
  r === void 0 && (r = {});
  var o = Mc(e, t, n, r).reduce(function(i, a) {
    var s = a.value;
    return typeof s != "string" ? i.push(s) : typeof i[i.length - 1] == "string" ? i[i.length - 1] += s : i.push(s), i;
  }, []);
  return o.length === 1 ? o[0] : o.length === 0 ? "" : o;
}
function Mc(e, t, n, r) {
  var o = e.locale, i = e.onError;
  r === void 0 && (r = {});
  var a = Intl.ListFormat;
  a || i(new bn(`Intl.ListFormat is not available in this environment.
Try polyfilling it using "@formatjs/intl-listformat"
`, jt.MISSING_INTL_API));
  var s = s2(r, F5);
  try {
    var c = {}, l = n.map(function(d, f) {
      if (typeof d == "object") {
        var h = V5(f);
        return c[h] = d, h;
      }
      return String(d);
    });
    return t(o, s).formatToParts(l).map(function(d) {
      return d.type === "literal" ? d : oe(oe({}, d), { value: c[d.value] || d.value });
    });
  } catch (d) {
    i(new kt("Error formatting list.", o, d));
  }
  return n;
}
var W5 = ["type"];
function Z5(e, t, n, r) {
  var o = e.locale, i = e.onError;
  r === void 0 && (r = {}), Intl.PluralRules || i(new bn(`Intl.PluralRules is not available in this environment.
Try polyfilling it using "@formatjs/intl-pluralrules"
`, jt.MISSING_INTL_API));
  var a = s2(r, W5);
  try {
    return t(o, a).select(n);
  } catch (s) {
    i(new kt("Error formatting plural.", o, s));
  }
  return "other";
}
var z5 = ["numeric", "style"];
function G5(e, t, n) {
  var r = e.locale, o = e.formats, i = e.onError;
  n === void 0 && (n = {});
  var a = n.format, s = !!a && Ao(o, "relative", a, i) || {}, c = s2(n, z5, s);
  return t(r, c);
}
function U5(e, t, n, r, o) {
  o === void 0 && (o = {}), r || (r = "second");
  var i = Intl.RelativeTimeFormat;
  i || e.onError(new bn(`Intl.RelativeTimeFormat is not available in this environment.
Try polyfilling it using "@formatjs/intl-relativetimeformat"
`, jt.MISSING_INTL_API));
  try {
    return G5(e, t, o).format(n, r);
  } catch (a) {
    e.onError(new kt("Error formatting relative time.", e.locale, a));
  }
  return String(n);
}
var j5 = [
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
function Ec(e, t, n) {
  var r = e.locale, o = e.formats, i = e.onError;
  n === void 0 && (n = {});
  var a = n.format, s = a && Ao(o, "number", a, i) || {}, c = s2(n, j5, s);
  return t(r, c);
}
function K5(e, t, n, r) {
  r === void 0 && (r = {});
  try {
    return Ec(e, t, r).format(n);
  } catch (o) {
    e.onError(new kt("Error formatting number.", e.locale, o));
  }
  return String(n);
}
function q5(e, t, n, r) {
  r === void 0 && (r = {});
  try {
    return Ec(e, t, r).formatToParts(n);
  } catch (o) {
    e.onError(new kt("Error formatting number.", e.locale, o));
  }
  return [];
}
function Y5(e) {
  var t = e ? e[Object.keys(e)[0]] : void 0;
  return typeof t == "string";
}
function X5(e) {
  e.onWarn && e.defaultRichTextElements && Y5(e.messages || {}) && e.onWarn(`[@formatjs/intl] "defaultRichTextElements" was specified but "message" was not pre-compiled. 
Please consider using "@formatjs/cli" to pre-compile your messages for performance.
For more details see https://formatjs.github.io/docs/getting-started/message-distribution`);
}
function Q5(e, t) {
  var n = k5(t), r = oe(oe({}, P5), e), o = r.locale, i = r.defaultLocale, a = r.onError;
  return o ? !Intl.NumberFormat.supportedLocalesOf(o).length && a ? a(new Ea('Missing locale data for locale: "'.concat(o, '" in Intl.NumberFormat. Using default locale: "').concat(i, '" as fallback. See https://formatjs.github.io/docs/react-intl#runtime-requirements for more details'))) : !Intl.DateTimeFormat.supportedLocalesOf(o).length && a && a(new Ea('Missing locale data for locale: "'.concat(o, '" in Intl.DateTimeFormat. Using default locale: "').concat(i, '" as fallback. See https://formatjs.github.io/docs/react-intl#runtime-requirements for more details'))) : (a && a(new L5('"locale" was not configured, using "'.concat(i, '" as fallback. See https://formatjs.github.io/docs/react-intl/api#intlshape for more details'))), r.locale = r.defaultLocale || "en"), X5(r), oe(oe({}, r), { formatters: n, formatNumber: K5.bind(null, r, n.getNumberFormat), formatNumberToParts: q5.bind(null, r, n.getNumberFormat), formatRelativeTime: U5.bind(null, r, n.getRelativeTimeFormat), formatDate: H5.bind(null, r, n.getDateTimeFormat), formatDateToParts: N5.bind(null, r, n.getDateTimeFormat), formatTime: D5.bind(null, r, n.getDateTimeFormat), formatDateTimeRange: A5.bind(null, r, n.getDateTimeFormat), formatTimeToParts: R5.bind(null, r, n.getDateTimeFormat), formatPlural: Z5.bind(null, r, n.getPluralRules), formatMessage: ka.bind(null, r, n), $t: ka.bind(null, r, n), formatList: $5.bind(null, r, n.getListFormat), formatListToParts: Mc.bind(null, r, n.getListFormat), formatDisplayName: B5.bind(null, r, n.getDisplayNames) });
}
const Ha = 6e4, Da = 525600, Aa = 43200, Na = 1440, Ra = /* @__PURE__ */ Symbol.for("constructDateFrom");
function No(e, t) {
  return typeof e == "function" ? e(t) : e && typeof e == "object" && Ra in e ? e[Ra](t) : e instanceof Date ? new e.constructor(t) : new Date(t);
}
function Dn(e, t) {
  return No(t || e, e);
}
let J5 = {};
function Ic() {
  return J5;
}
function Oa(e, t) {
  const n = Ic(), r = t?.weekStartsOn ?? t?.locale?.options?.weekStartsOn ?? n.weekStartsOn ?? n.locale?.options?.weekStartsOn ?? 0, o = Dn(e, t?.in), i = o.getDay(), a = (i < r ? 7 : 0) + i - r;
  return o.setDate(o.getDate() - a), o.setHours(0, 0, 0, 0), o;
}
function Ba(e) {
  const t = Dn(e), n = new Date(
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
function Pc(e, ...t) {
  const n = No.bind(
    null,
    e || t.find((r) => typeof r == "object")
  );
  return t.map(n);
}
function e6(e, t) {
  const n = +Dn(e) - +Dn(t);
  return n < 0 ? -1 : n > 0 ? 1 : n;
}
function t6(e) {
  return No(e, Date.now());
}
function n6(e) {
  return (t) => {
    const r = (e ? Math[e] : Math.trunc)(t);
    return r === 0 ? 0 : r;
  };
}
const r6 = {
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
}, o6 = (e, t, n) => {
  let r;
  const o = r6[e];
  return typeof o == "string" ? r = o : t === 1 ? r = o.one : r = o.other.replace("{{count}}", t.toString()), n?.addSuffix ? n.comparison && n.comparison > 0 ? "in " + r : r + " ago" : r;
};
function De(e) {
  return (t = {}) => {
    const n = t.width ? String(t.width) : e.defaultWidth;
    return e.formats[n] || e.formats[e.defaultWidth];
  };
}
const i6 = {
  full: "EEEE, MMMM do, y",
  long: "MMMM do, y",
  medium: "MMM d, y",
  short: "MM/dd/yyyy"
}, a6 = {
  full: "h:mm:ss a zzzz",
  long: "h:mm:ss a z",
  medium: "h:mm:ss a",
  short: "h:mm a"
}, s6 = {
  full: "{{date}} 'at' {{time}}",
  long: "{{date}} 'at' {{time}}",
  medium: "{{date}}, {{time}}",
  short: "{{date}}, {{time}}"
}, c6 = {
  date: De({
    formats: i6,
    defaultWidth: "full"
  }),
  time: De({
    formats: a6,
    defaultWidth: "full"
  }),
  dateTime: De({
    formats: s6,
    defaultWidth: "full"
  })
}, l6 = {
  lastWeek: "'last' eeee 'at' p",
  yesterday: "'yesterday at' p",
  today: "'today at' p",
  tomorrow: "'tomorrow at' p",
  nextWeek: "eeee 'at' p",
  other: "P"
}, u6 = (e, t, n, r) => l6[e];
function se(e) {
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
const d6 = {
  narrow: ["B", "A"],
  abbreviated: ["BC", "AD"],
  wide: ["Before Christ", "Anno Domini"]
}, f6 = {
  narrow: ["1", "2", "3", "4"],
  abbreviated: ["Q1", "Q2", "Q3", "Q4"],
  wide: ["1st quarter", "2nd quarter", "3rd quarter", "4th quarter"]
}, h6 = {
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
}, p6 = {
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
}, m6 = {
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
}, g6 = {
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
}, v6 = (e, t) => {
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
}, y6 = {
  ordinalNumber: v6,
  era: se({
    values: d6,
    defaultWidth: "wide"
  }),
  quarter: se({
    values: f6,
    defaultWidth: "wide",
    argumentCallback: (e) => e - 1
  }),
  month: se({
    values: h6,
    defaultWidth: "wide"
  }),
  day: se({
    values: p6,
    defaultWidth: "wide"
  }),
  dayPeriod: se({
    values: m6,
    defaultWidth: "wide",
    formattingValues: g6,
    defaultFormattingWidth: "wide"
  })
};
function ce(e) {
  return (t, n = {}) => {
    const r = n.width, o = r && e.matchPatterns[r] || e.matchPatterns[e.defaultMatchWidth], i = t.match(o);
    if (!i)
      return null;
    const a = i[0], s = r && e.parsePatterns[r] || e.parsePatterns[e.defaultParseWidth], c = Array.isArray(s) ? w6(s, (f) => f.test(a)) : (
      // [TODO] -- I challenge you to fix the type
      C6(s, (f) => f.test(a))
    );
    let l;
    l = e.valueCallback ? e.valueCallback(c) : c, l = n.valueCallback ? (
      // [TODO] -- I challenge you to fix the type
      n.valueCallback(l)
    ) : l;
    const d = t.slice(a.length);
    return { value: l, rest: d };
  };
}
function C6(e, t) {
  for (const n in e)
    if (Object.prototype.hasOwnProperty.call(e, n) && t(e[n]))
      return n;
}
function w6(e, t) {
  for (let n = 0; n < e.length; n++)
    if (t(e[n]))
      return n;
}
function Jt(e) {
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
const b6 = /^(\d+)(th|st|nd|rd)?/i, x6 = /\d+/i, _6 = {
  narrow: /^(b|a)/i,
  abbreviated: /^(b\.?\s?c\.?|b\.?\s?c\.?\s?e\.?|a\.?\s?d\.?|c\.?\s?e\.?)/i,
  wide: /^(before christ|before common era|anno domini|common era)/i
}, L6 = {
  any: [/^b/i, /^(a|c)/i]
}, S6 = {
  narrow: /^[1234]/i,
  abbreviated: /^q[1234]/i,
  wide: /^[1234](th|st|nd|rd)? quarter/i
}, M6 = {
  any: [/1/i, /2/i, /3/i, /4/i]
}, E6 = {
  narrow: /^[jfmasond]/i,
  abbreviated: /^(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/i,
  wide: /^(january|february|march|april|may|june|july|august|september|october|november|december)/i
}, I6 = {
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
}, P6 = {
  narrow: /^[smtwf]/i,
  short: /^(su|mo|tu|we|th|fr|sa)/i,
  abbreviated: /^(sun|mon|tue|wed|thu|fri|sat)/i,
  wide: /^(sunday|monday|tuesday|wednesday|thursday|friday|saturday)/i
}, k6 = {
  narrow: [/^s/i, /^m/i, /^t/i, /^w/i, /^t/i, /^f/i, /^s/i],
  any: [/^su/i, /^m/i, /^tu/i, /^w/i, /^th/i, /^f/i, /^sa/i]
}, T6 = {
  narrow: /^(a|p|mi|n|(in the|at) (morning|afternoon|evening|night))/i,
  any: /^([ap]\.?\s?m\.?|midnight|noon|(in the|at) (morning|afternoon|evening|night))/i
}, H6 = {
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
}, D6 = {
  ordinalNumber: Jt({
    matchPattern: b6,
    parsePattern: x6,
    valueCallback: (e) => parseInt(e, 10)
  }),
  era: ce({
    matchPatterns: _6,
    defaultMatchWidth: "wide",
    parsePatterns: L6,
    defaultParseWidth: "any"
  }),
  quarter: ce({
    matchPatterns: S6,
    defaultMatchWidth: "wide",
    parsePatterns: M6,
    defaultParseWidth: "any",
    valueCallback: (e) => e + 1
  }),
  month: ce({
    matchPatterns: E6,
    defaultMatchWidth: "wide",
    parsePatterns: I6,
    defaultParseWidth: "any"
  }),
  day: ce({
    matchPatterns: P6,
    defaultMatchWidth: "wide",
    parsePatterns: k6,
    defaultParseWidth: "any"
  }),
  dayPeriod: ce({
    matchPatterns: T6,
    defaultMatchWidth: "any",
    parsePatterns: H6,
    defaultParseWidth: "any"
  })
}, Ro = {
  code: "en-US",
  formatDistance: o6,
  formatLong: c6,
  formatRelative: u6,
  localize: y6,
  match: D6,
  options: {
    weekStartsOn: 0,
    firstWeekContainsDate: 1
  }
};
function Dr(e, t) {
  const n = e < 0 ? "-" : "", r = Math.abs(e).toString().padStart(t, "0");
  return n + r;
}
function A6(e, t, n) {
  const r = Ic(), o = n?.locale ?? r.locale ?? Ro, i = e6(e, t);
  if (isNaN(i))
    throw new RangeError("Invalid time value");
  const a = Object.assign({}, n, {
    addSuffix: n?.addSuffix,
    comparison: i
  }), [s, c] = Pc(
    n?.in,
    ...i > 0 ? [t, e] : [e, t]
  ), l = n6(n?.roundingMethod ?? "round"), d = c.getTime() - s.getTime(), f = d / Ha, h = Ba(c) - Ba(s), p = (d - h) / Ha, g = n?.unit;
  let m;
  if (g ? m = g : f < 1 ? m = "second" : f < 60 ? m = "minute" : f < Na ? m = "hour" : p < Aa ? m = "day" : p < Da ? m = "month" : m = "year", m === "second") {
    const v = l(d / 1e3);
    return o.formatDistance("xSeconds", v, a);
  } else if (m === "minute") {
    const v = l(f);
    return o.formatDistance("xMinutes", v, a);
  } else if (m === "hour") {
    const v = l(f / 60);
    return o.formatDistance("xHours", v, a);
  } else if (m === "day") {
    const v = l(p / Na);
    return o.formatDistance("xDays", v, a);
  } else if (m === "month") {
    const v = l(p / Aa);
    return v === 12 && g !== "month" ? o.formatDistance("xYears", 1, a) : o.formatDistance("xMonths", v, a);
  } else {
    const v = l(p / Da);
    return o.formatDistance("xYears", v, a);
  }
}
function N6(e, t) {
  return A6(e, t6(e), t);
}
function R6(e, t) {
  const n = Dn(e, t?.in);
  if (isNaN(+n))
    throw new RangeError("Invalid time value");
  const r = t?.format ?? "extended";
  let o = "";
  const i = r === "extended" ? "-" : "";
  {
    const a = Dr(n.getDate(), 2), s = Dr(n.getMonth() + 1, 2);
    o = `${Dr(n.getFullYear(), 4)}${i}${s}${i}${a}`;
  }
  return o;
}
function P2(e, t, n) {
  const [r, o] = Pc(
    n?.in,
    e,
    t
  );
  return +Oa(r, n) == +Oa(o, n);
}
const O6 = {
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
}, B6 = (e, t, n) => {
  let r;
  const o = O6[e];
  return typeof o == "string" ? r = o : t === 1 ? r = o.one : r = o.other.replace("{{count}}", String(t)), n?.addSuffix ? n.comparison && n.comparison > 0 ? r + " sonra" : r + " əvvəl" : r;
}, F6 = {
  full: "EEEE, do MMMM y 'il'",
  long: "do MMMM y 'il'",
  medium: "d MMM y 'il'",
  short: "dd.MM.yyyy"
}, V6 = {
  full: "H:mm:ss zzzz",
  long: "H:mm:ss z",
  medium: "H:mm:ss",
  short: "H:mm"
}, $6 = {
  full: "{{date}} {{time}} - 'də'",
  long: "{{date}} {{time}} - 'də'",
  medium: "{{date}}, {{time}}",
  short: "{{date}}, {{time}}"
}, W6 = {
  date: De({
    formats: F6,
    defaultWidth: "full"
  }),
  time: De({
    formats: V6,
    defaultWidth: "full"
  }),
  dateTime: De({
    formats: $6,
    defaultWidth: "full"
  })
}, Z6 = {
  lastWeek: "'sonuncu' eeee p -'də'",
  yesterday: "'dünən' p -'də'",
  today: "'bugün' p -'də'",
  tomorrow: "'sabah' p -'də'",
  nextWeek: "eeee p -'də'",
  other: "P"
}, z6 = (e, t, n, r) => Z6[e], G6 = {
  narrow: ["e.ə", "b.e"],
  abbreviated: ["e.ə", "b.e"],
  wide: ["eramızdan əvvəl", "bizim era"]
}, U6 = {
  narrow: ["1", "2", "3", "4"],
  abbreviated: ["K1", "K2", "K3", "K4"],
  wide: ["1ci kvartal", "2ci kvartal", "3cü kvartal", "4cü kvartal"]
}, j6 = {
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
}, K6 = {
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
}, q6 = {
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
}, Y6 = {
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
}, v2 = {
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
}, X6 = (e) => {
  if (e === 0)
    return e + "-ıncı";
  const t = e % 10, n = e % 100 - t, r = e >= 100 ? 100 : null;
  return v2[t] ? v2[t] : v2[n] ? v2[n] : r !== null ? v2[r] : "";
}, Q6 = (e, t) => {
  const n = Number(e), r = X6(n);
  return n + r;
}, J6 = {
  ordinalNumber: Q6,
  era: se({
    values: G6,
    defaultWidth: "wide"
  }),
  quarter: se({
    values: U6,
    defaultWidth: "wide",
    argumentCallback: (e) => e - 1
  }),
  month: se({
    values: j6,
    defaultWidth: "wide"
  }),
  day: se({
    values: K6,
    defaultWidth: "wide"
  }),
  dayPeriod: se({
    values: q6,
    defaultWidth: "wide",
    formattingValues: Y6,
    defaultFormattingWidth: "wide"
  })
}, e9 = /^(\d+)(-?(ci|inci|nci|uncu|üncü|ncı))?/i, t9 = /\d+/i, n9 = {
  narrow: /^(b|a)$/i,
  abbreviated: /^(b\.?\s?c\.?|b\.?\s?c\.?\s?e\.?|a\.?\s?d\.?|c\.?\s?e\.?)$/i,
  wide: /^(bizim eradan əvvəl|bizim era)$/i
}, r9 = {
  any: [/^b$/i, /^(a|c)$/i]
}, o9 = {
  narrow: /^[1234]$/i,
  abbreviated: /^K[1234]$/i,
  wide: /^[1234](ci)? kvartal$/i
}, i9 = {
  any: [/1/i, /2/i, /3/i, /4/i]
}, a9 = {
  narrow: /^[(?-i)yfmaisond]$/i,
  abbreviated: /^(Yan|Fev|Mar|Apr|May|İyun|İyul|Avq|Sen|Okt|Noy|Dek)$/i,
  wide: /^(Yanvar|Fevral|Mart|Aprel|May|İyun|İyul|Avgust|Sentyabr|Oktyabr|Noyabr|Dekabr)$/i
}, s9 = {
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
}, c9 = {
  narrow: /^(B\.|B\.e|Ç\.a|Ç\.|C\.a|C\.|Ş\.)$/i,
  short: /^(B\.|B\.e|Ç\.a|Ç\.|C\.a|C\.|Ş\.)$/i,
  abbreviated: /^(Baz\.e|Çər|Çər\.a|Cüm|Cüm\.a|Şə)$/i,
  wide: /^(Bazar|Bazar ertəsi|Çərşənbə axşamı|Çərşənbə|Cümə axşamı|Cümə|Şənbə)$/i
}, l9 = {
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
}, u9 = {
  narrow: /^(a|p|gecəyarı|gün|səhər|gündüz|axşam|gecə)$/i,
  any: /^(am|pm|a\.m\.|p\.m\.|AM|PM|gecəyarı|gün|səhər|gündüz|axşam|gecə)$/i
}, d9 = {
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
}, f9 = {
  ordinalNumber: Jt({
    matchPattern: e9,
    parsePattern: t9,
    valueCallback: (e) => parseInt(e, 10)
  }),
  era: ce({
    matchPatterns: n9,
    defaultMatchWidth: "wide",
    parsePatterns: r9,
    defaultParseWidth: "any"
  }),
  quarter: ce({
    matchPatterns: o9,
    defaultMatchWidth: "wide",
    parsePatterns: i9,
    defaultParseWidth: "any",
    valueCallback: (e) => e + 1
  }),
  month: ce({
    matchPatterns: a9,
    defaultMatchWidth: "wide",
    parsePatterns: s9,
    defaultParseWidth: "narrow"
  }),
  day: ce({
    matchPatterns: c9,
    defaultMatchWidth: "wide",
    parsePatterns: l9,
    defaultParseWidth: "any"
  }),
  dayPeriod: ce({
    matchPatterns: u9,
    defaultMatchWidth: "any",
    parsePatterns: d9,
    defaultParseWidth: "any"
  })
}, h9 = {
  code: "az",
  formatDistance: B6,
  formatLong: W6,
  formatRelative: z6,
  localize: J6,
  match: f9,
  options: {
    weekStartsOn: 1,
    firstWeekContainsDate: 1
  }
}, p9 = {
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
}, m9 = (e, t, n) => {
  let r;
  const o = p9[e];
  return typeof o == "string" ? r = o : t === 1 ? r = o.one : r = o.other.replace("{{count}}", t.toString()), n?.addSuffix ? n.comparison && n.comparison > 0 ? "en " + r : "hace " + r : r;
}, g9 = {
  full: "EEEE, d 'de' MMMM 'de' y",
  long: "d 'de' MMMM 'de' y",
  medium: "d MMM y",
  short: "dd/MM/y"
}, v9 = {
  full: "HH:mm:ss zzzz",
  long: "HH:mm:ss z",
  medium: "HH:mm:ss",
  short: "HH:mm"
}, y9 = {
  full: "{{date}} 'a las' {{time}}",
  long: "{{date}} 'a las' {{time}}",
  medium: "{{date}}, {{time}}",
  short: "{{date}}, {{time}}"
}, C9 = {
  date: De({
    formats: g9,
    defaultWidth: "full"
  }),
  time: De({
    formats: v9,
    defaultWidth: "full"
  }),
  dateTime: De({
    formats: y9,
    defaultWidth: "full"
  })
}, w9 = {
  lastWeek: "'el' eeee 'pasado a la' p",
  yesterday: "'ayer a la' p",
  today: "'hoy a la' p",
  tomorrow: "'mañana a la' p",
  nextWeek: "eeee 'a la' p",
  other: "P"
}, b9 = {
  lastWeek: "'el' eeee 'pasado a las' p",
  yesterday: "'ayer a las' p",
  today: "'hoy a las' p",
  tomorrow: "'mañana a las' p",
  nextWeek: "eeee 'a las' p",
  other: "P"
}, x9 = (e, t, n, r) => t.getHours() !== 1 ? b9[e] : w9[e], _9 = {
  narrow: ["AC", "DC"],
  abbreviated: ["AC", "DC"],
  wide: ["antes de cristo", "después de cristo"]
}, L9 = {
  narrow: ["1", "2", "3", "4"],
  abbreviated: ["T1", "T2", "T3", "T4"],
  wide: ["1º trimestre", "2º trimestre", "3º trimestre", "4º trimestre"]
}, S9 = {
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
}, M9 = {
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
}, E9 = {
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
}, I9 = {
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
}, P9 = (e, t) => Number(e) + "º", k9 = {
  ordinalNumber: P9,
  era: se({
    values: _9,
    defaultWidth: "wide"
  }),
  quarter: se({
    values: L9,
    defaultWidth: "wide",
    argumentCallback: (e) => Number(e) - 1
  }),
  month: se({
    values: S9,
    defaultWidth: "wide"
  }),
  day: se({
    values: M9,
    defaultWidth: "wide"
  }),
  dayPeriod: se({
    values: E9,
    defaultWidth: "wide",
    formattingValues: I9,
    defaultFormattingWidth: "wide"
  })
}, T9 = /^(\d+)(º)?/i, H9 = /\d+/i, D9 = {
  narrow: /^(ac|dc|a|d)/i,
  abbreviated: /^(a\.?\s?c\.?|a\.?\s?e\.?\s?c\.?|d\.?\s?c\.?|e\.?\s?c\.?)/i,
  wide: /^(antes de cristo|antes de la era com[uú]n|despu[eé]s de cristo|era com[uú]n)/i
}, A9 = {
  any: [/^ac/i, /^dc/i],
  wide: [
    /^(antes de cristo|antes de la era com[uú]n)/i,
    /^(despu[eé]s de cristo|era com[uú]n)/i
  ]
}, N9 = {
  narrow: /^[1234]/i,
  abbreviated: /^T[1234]/i,
  wide: /^[1234](º)? trimestre/i
}, R9 = {
  any: [/1/i, /2/i, /3/i, /4/i]
}, O9 = {
  narrow: /^[efmajsond]/i,
  abbreviated: /^(ene|feb|mar|abr|may|jun|jul|ago|sep|oct|nov|dic)/i,
  wide: /^(enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre)/i
}, B9 = {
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
}, F9 = {
  narrow: /^[dlmjvs]/i,
  short: /^(do|lu|ma|mi|ju|vi|s[áa])/i,
  abbreviated: /^(dom|lun|mar|mi[ée]|jue|vie|s[áa]b)/i,
  wide: /^(domingo|lunes|martes|mi[ée]rcoles|jueves|viernes|s[áa]bado)/i
}, V9 = {
  narrow: [/^d/i, /^l/i, /^m/i, /^m/i, /^j/i, /^v/i, /^s/i],
  any: [/^do/i, /^lu/i, /^ma/i, /^mi/i, /^ju/i, /^vi/i, /^sa/i]
}, $9 = {
  narrow: /^(a|p|mn|md|(de la|a las) (mañana|tarde|noche))/i,
  any: /^([ap]\.?\s?m\.?|medianoche|mediodia|(de la|a las) (mañana|tarde|noche))/i
}, W9 = {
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
}, Z9 = {
  ordinalNumber: Jt({
    matchPattern: T9,
    parsePattern: H9,
    valueCallback: function(e) {
      return parseInt(e, 10);
    }
  }),
  era: ce({
    matchPatterns: D9,
    defaultMatchWidth: "wide",
    parsePatterns: A9,
    defaultParseWidth: "any"
  }),
  quarter: ce({
    matchPatterns: N9,
    defaultMatchWidth: "wide",
    parsePatterns: R9,
    defaultParseWidth: "any",
    valueCallback: (e) => e + 1
  }),
  month: ce({
    matchPatterns: O9,
    defaultMatchWidth: "wide",
    parsePatterns: B9,
    defaultParseWidth: "any"
  }),
  day: ce({
    matchPatterns: F9,
    defaultMatchWidth: "wide",
    parsePatterns: V9,
    defaultParseWidth: "any"
  }),
  dayPeriod: ce({
    matchPatterns: $9,
    defaultMatchWidth: "any",
    parsePatterns: W9,
    defaultParseWidth: "any"
  })
}, z9 = {
  code: "es",
  formatDistance: m9,
  formatLong: C9,
  formatRelative: x9,
  localize: k9,
  match: Z9,
  options: {
    weekStartsOn: 1,
    firstWeekContainsDate: 1
  }
}, G9 = {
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
}, U9 = (e, t, n) => {
  let r;
  const o = G9[e];
  return typeof o == "string" ? r = o : t === 1 ? r = o.one : r = o.other.replace("{{count}}", String(t)), n?.addSuffix ? n.comparison && n.comparison > 0 ? "dans " + r : "il y a " + r : r;
}, j9 = {
  full: "EEEE d MMMM y",
  long: "d MMMM y",
  medium: "d MMM y",
  short: "dd/MM/y"
}, K9 = {
  full: "HH:mm:ss zzzz",
  long: "HH:mm:ss z",
  medium: "HH:mm:ss",
  short: "HH:mm"
}, q9 = {
  full: "{{date}} 'à' {{time}}",
  long: "{{date}} 'à' {{time}}",
  medium: "{{date}}, {{time}}",
  short: "{{date}}, {{time}}"
}, Y9 = {
  date: De({
    formats: j9,
    defaultWidth: "full"
  }),
  time: De({
    formats: K9,
    defaultWidth: "full"
  }),
  dateTime: De({
    formats: q9,
    defaultWidth: "full"
  })
}, X9 = {
  lastWeek: "eeee 'dernier à' p",
  yesterday: "'hier à' p",
  today: "'aujourd’hui à' p",
  tomorrow: "'demain à' p'",
  nextWeek: "eeee 'prochain à' p",
  other: "P"
}, Q9 = (e, t, n, r) => X9[e], J9 = {
  narrow: ["av. J.-C", "ap. J.-C"],
  abbreviated: ["av. J.-C", "ap. J.-C"],
  wide: ["avant Jésus-Christ", "après Jésus-Christ"]
}, e8 = {
  narrow: ["T1", "T2", "T3", "T4"],
  abbreviated: ["1er trim.", "2ème trim.", "3ème trim.", "4ème trim."],
  wide: ["1er trimestre", "2ème trimestre", "3ème trimestre", "4ème trimestre"]
}, t8 = {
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
}, n8 = {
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
}, r8 = {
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
}, o8 = (e, t) => {
  const n = Number(e), r = t?.unit;
  if (n === 0) return "0";
  const o = ["year", "week", "hour", "minute", "second"];
  let i;
  return n === 1 ? i = r && o.includes(r) ? "ère" : "er" : i = "ème", n + i;
}, i8 = ["MMM", "MMMM"], a8 = {
  preprocessor: (e, t) => e.getDate() === 1 || !t.some(
    (r) => r.isToken && i8.includes(r.value)
  ) ? t : t.map(
    (r) => r.isToken && r.value === "do" ? { isToken: !0, value: "d" } : r
  ),
  ordinalNumber: o8,
  era: se({
    values: J9,
    defaultWidth: "wide"
  }),
  quarter: se({
    values: e8,
    defaultWidth: "wide",
    argumentCallback: (e) => e - 1
  }),
  month: se({
    values: t8,
    defaultWidth: "wide"
  }),
  day: se({
    values: n8,
    defaultWidth: "wide"
  }),
  dayPeriod: se({
    values: r8,
    defaultWidth: "wide"
  })
}, s8 = /^(\d+)(ième|ère|ème|er|e)?/i, c8 = /\d+/i, l8 = {
  narrow: /^(av\.J\.C|ap\.J\.C|ap\.J\.-C)/i,
  abbreviated: /^(av\.J\.-C|av\.J-C|apr\.J\.-C|apr\.J-C|ap\.J-C)/i,
  wide: /^(avant Jésus-Christ|après Jésus-Christ)/i
}, u8 = {
  any: [/^av/i, /^ap/i]
}, d8 = {
  narrow: /^T?[1234]/i,
  abbreviated: /^[1234](er|ème|e)? trim\.?/i,
  wide: /^[1234](er|ème|e)? trimestre/i
}, f8 = {
  any: [/1/i, /2/i, /3/i, /4/i]
}, h8 = {
  narrow: /^[jfmasond]/i,
  abbreviated: /^(janv|févr|mars|avr|mai|juin|juill|juil|août|sept|oct|nov|déc)\.?/i,
  wide: /^(janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre)/i
}, p8 = {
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
}, m8 = {
  narrow: /^[lmjvsd]/i,
  short: /^(di|lu|ma|me|je|ve|sa)/i,
  abbreviated: /^(dim|lun|mar|mer|jeu|ven|sam)\.?/i,
  wide: /^(dimanche|lundi|mardi|mercredi|jeudi|vendredi|samedi)/i
}, g8 = {
  narrow: [/^d/i, /^l/i, /^m/i, /^m/i, /^j/i, /^v/i, /^s/i],
  any: [/^di/i, /^lu/i, /^ma/i, /^me/i, /^je/i, /^ve/i, /^sa/i]
}, v8 = {
  narrow: /^(a|p|minuit|midi|mat\.?|ap\.?m\.?|soir|nuit)/i,
  any: /^([ap]\.?\s?m\.?|du matin|de l'après[-\s]midi|du soir|de la nuit)/i
}, y8 = {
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
}, C8 = {
  ordinalNumber: Jt({
    matchPattern: s8,
    parsePattern: c8,
    valueCallback: (e) => parseInt(e)
  }),
  era: ce({
    matchPatterns: l8,
    defaultMatchWidth: "wide",
    parsePatterns: u8,
    defaultParseWidth: "any"
  }),
  quarter: ce({
    matchPatterns: d8,
    defaultMatchWidth: "wide",
    parsePatterns: f8,
    defaultParseWidth: "any",
    valueCallback: (e) => e + 1
  }),
  month: ce({
    matchPatterns: h8,
    defaultMatchWidth: "wide",
    parsePatterns: p8,
    defaultParseWidth: "any"
  }),
  day: ce({
    matchPatterns: m8,
    defaultMatchWidth: "wide",
    parsePatterns: g8,
    defaultParseWidth: "any"
  }),
  dayPeriod: ce({
    matchPatterns: v8,
    defaultMatchWidth: "any",
    parsePatterns: y8,
    defaultParseWidth: "any"
  })
}, w8 = {
  code: "fr",
  formatDistance: U9,
  formatLong: Y9,
  formatRelative: Q9,
  localize: a8,
  match: C8,
  options: {
    weekStartsOn: 1,
    firstWeekContainsDate: 4
  }
}, b8 = {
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
}, x8 = (e, t, n) => {
  let r;
  const o = b8[e];
  return typeof o == "string" ? r = o : t === 1 ? r = o.one : r = o.other.replace("{{count}}", String(t)), n?.addSuffix ? n.comparison && n.comparison > 0 ? "over " + r : r + " geleden" : r;
}, _8 = {
  full: "EEEE d MMMM y",
  long: "d MMMM y",
  medium: "d MMM y",
  short: "dd-MM-y"
}, L8 = {
  full: "HH:mm:ss zzzz",
  long: "HH:mm:ss z",
  medium: "HH:mm:ss",
  short: "HH:mm"
}, S8 = {
  full: "{{date}} 'om' {{time}}",
  long: "{{date}} 'om' {{time}}",
  medium: "{{date}}, {{time}}",
  short: "{{date}}, {{time}}"
}, M8 = {
  date: De({
    formats: _8,
    defaultWidth: "full"
  }),
  time: De({
    formats: L8,
    defaultWidth: "full"
  }),
  dateTime: De({
    formats: S8,
    defaultWidth: "full"
  })
}, E8 = {
  lastWeek: "'afgelopen' eeee 'om' p",
  yesterday: "'gisteren om' p",
  today: "'vandaag om' p",
  tomorrow: "'morgen om' p",
  nextWeek: "eeee 'om' p",
  other: "P"
}, I8 = (e, t, n, r) => E8[e], P8 = {
  narrow: ["v.C.", "n.C."],
  abbreviated: ["v.Chr.", "n.Chr."],
  wide: ["voor Christus", "na Christus"]
}, k8 = {
  narrow: ["1", "2", "3", "4"],
  abbreviated: ["K1", "K2", "K3", "K4"],
  wide: ["1e kwartaal", "2e kwartaal", "3e kwartaal", "4e kwartaal"]
}, T8 = {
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
}, H8 = {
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
}, D8 = {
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
}, A8 = (e, t) => Number(e) + "e", N8 = {
  ordinalNumber: A8,
  era: se({
    values: P8,
    defaultWidth: "wide"
  }),
  quarter: se({
    values: k8,
    defaultWidth: "wide",
    argumentCallback: (e) => e - 1
  }),
  month: se({
    values: T8,
    defaultWidth: "wide"
  }),
  day: se({
    values: H8,
    defaultWidth: "wide"
  }),
  dayPeriod: se({
    values: D8,
    defaultWidth: "wide"
  })
}, R8 = /^(\d+)e?/i, O8 = /\d+/i, B8 = {
  narrow: /^([vn]\.? ?C\.?)/,
  abbreviated: /^([vn]\. ?Chr\.?)/,
  wide: /^((voor|na) Christus)/
}, F8 = {
  any: [/^v/, /^n/]
}, V8 = {
  narrow: /^[1234]/i,
  abbreviated: /^K[1234]/i,
  wide: /^[1234]e kwartaal/i
}, $8 = {
  any: [/1/i, /2/i, /3/i, /4/i]
}, W8 = {
  narrow: /^[jfmasond]/i,
  abbreviated: /^(jan.|feb.|mrt.|apr.|mei|jun.|jul.|aug.|sep.|okt.|nov.|dec.)/i,
  wide: /^(januari|februari|maart|april|mei|juni|juli|augustus|september|oktober|november|december)/i
}, Z8 = {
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
}, z8 = {
  narrow: /^[zmdwv]/i,
  short: /^(zo|ma|di|wo|do|vr|za)/i,
  abbreviated: /^(zon|maa|din|woe|don|vri|zat)/i,
  wide: /^(zondag|maandag|dinsdag|woensdag|donderdag|vrijdag|zaterdag)/i
}, G8 = {
  narrow: [/^z/i, /^m/i, /^d/i, /^w/i, /^d/i, /^v/i, /^z/i],
  any: [/^zo/i, /^ma/i, /^di/i, /^wo/i, /^do/i, /^vr/i, /^za/i]
}, U8 = {
  any: /^(am|pm|middernacht|het middaguur|'s (ochtends|middags|avonds|nachts))/i
}, j8 = {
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
}, K8 = {
  ordinalNumber: Jt({
    matchPattern: R8,
    parsePattern: O8,
    valueCallback: (e) => parseInt(e, 10)
  }),
  era: ce({
    matchPatterns: B8,
    defaultMatchWidth: "wide",
    parsePatterns: F8,
    defaultParseWidth: "any"
  }),
  quarter: ce({
    matchPatterns: V8,
    defaultMatchWidth: "wide",
    parsePatterns: $8,
    defaultParseWidth: "any",
    valueCallback: (e) => e + 1
  }),
  month: ce({
    matchPatterns: W8,
    defaultMatchWidth: "wide",
    parsePatterns: Z8,
    defaultParseWidth: "any"
  }),
  day: ce({
    matchPatterns: z8,
    defaultMatchWidth: "wide",
    parsePatterns: G8,
    defaultParseWidth: "any"
  }),
  dayPeriod: ce({
    matchPatterns: U8,
    defaultMatchWidth: "any",
    parsePatterns: j8,
    defaultParseWidth: "any"
  })
}, q8 = {
  code: "nl",
  formatDistance: x8,
  formatLong: M8,
  formatRelative: I8,
  localize: N8,
  match: K8,
  options: {
    weekStartsOn: 1,
    firstWeekContainsDate: 4
  }
}, Y8 = {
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
function X8(e, t) {
  if (t === 1)
    return e.one;
  const n = t % 100;
  if (n <= 20 && n > 10)
    return e.other;
  const r = n % 10;
  return r >= 2 && r <= 4 ? e.twoFour : e.other;
}
function Ar(e, t, n) {
  const r = X8(e, t);
  return (typeof r == "string" ? r : r[n]).replace("{{count}}", String(t));
}
const Q8 = (e, t, n) => {
  const r = Y8[e];
  return n?.addSuffix ? n.comparison && n.comparison > 0 ? "za " + Ar(r, t, "future") : Ar(r, t, "past") + " temu" : Ar(r, t, "regular");
}, J8 = {
  full: "EEEE, do MMMM y",
  long: "do MMMM y",
  medium: "do MMM y",
  short: "dd.MM.y"
}, ef = {
  full: "HH:mm:ss zzzz",
  long: "HH:mm:ss z",
  medium: "HH:mm:ss",
  short: "HH:mm"
}, tf = {
  full: "{{date}} {{time}}",
  long: "{{date}} {{time}}",
  medium: "{{date}}, {{time}}",
  short: "{{date}}, {{time}}"
}, nf = {
  date: De({
    formats: J8,
    defaultWidth: "full"
  }),
  time: De({
    formats: ef,
    defaultWidth: "full"
  }),
  dateTime: De({
    formats: tf,
    defaultWidth: "full"
  })
}, rf = {
  masculine: "ostatni",
  feminine: "ostatnia"
}, of = {
  masculine: "ten",
  feminine: "ta"
}, af = {
  masculine: "następny",
  feminine: "następna"
}, sf = {
  0: "feminine",
  1: "masculine",
  2: "masculine",
  3: "feminine",
  4: "masculine",
  5: "masculine",
  6: "feminine"
};
function Fa(e, t, n, r) {
  let o;
  if (P2(t, n, r))
    o = of;
  else if (e === "lastWeek")
    o = rf;
  else if (e === "nextWeek")
    o = af;
  else
    throw new Error(`Cannot determine adjectives for token ${e}`);
  const i = t.getDay(), a = sf[i];
  return `'${o[a]}' eeee 'o' p`;
}
const cf = {
  lastWeek: Fa,
  yesterday: "'wczoraj o' p",
  today: "'dzisiaj o' p",
  tomorrow: "'jutro o' p",
  nextWeek: Fa,
  other: "P"
}, lf = (e, t, n, r) => {
  const o = cf[e];
  return typeof o == "function" ? o(e, t, n, r) : o;
}, uf = {
  narrow: ["p.n.e.", "n.e."],
  abbreviated: ["p.n.e.", "n.e."],
  wide: ["przed naszą erą", "naszej ery"]
}, df = {
  narrow: ["1", "2", "3", "4"],
  abbreviated: ["I kw.", "II kw.", "III kw.", "IV kw."],
  wide: ["I kwartał", "II kwartał", "III kwartał", "IV kwartał"]
}, ff = {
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
}, hf = {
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
}, pf = {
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
}, mf = {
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
}, gf = {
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
}, vf = {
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
}, yf = (e, t) => String(e), Cf = {
  ordinalNumber: yf,
  era: se({
    values: uf,
    defaultWidth: "wide"
  }),
  quarter: se({
    values: df,
    defaultWidth: "wide",
    argumentCallback: (e) => e - 1
  }),
  month: se({
    values: ff,
    defaultWidth: "wide",
    formattingValues: hf,
    defaultFormattingWidth: "wide"
  }),
  day: se({
    values: pf,
    defaultWidth: "wide",
    formattingValues: mf,
    defaultFormattingWidth: "wide"
  }),
  dayPeriod: se({
    values: gf,
    defaultWidth: "wide",
    formattingValues: vf,
    defaultFormattingWidth: "wide"
  })
}, wf = /^(\d+)?/i, bf = /\d+/i, xf = {
  narrow: /^(p\.?\s*n\.?\s*e\.?\s*|n\.?\s*e\.?\s*)/i,
  abbreviated: /^(p\.?\s*n\.?\s*e\.?\s*|n\.?\s*e\.?\s*)/i,
  wide: /^(przed\s*nasz(ą|a)\s*er(ą|a)|naszej\s*ery)/i
}, _f = {
  any: [/^p/i, /^n/i]
}, Lf = {
  narrow: /^[1234]/i,
  abbreviated: /^(I|II|III|IV)\s*kw\.?/i,
  wide: /^(I|II|III|IV)\s*kwarta(ł|l)/i
}, Sf = {
  narrow: [/1/i, /2/i, /3/i, /4/i],
  any: [/^I kw/i, /^II kw/i, /^III kw/i, /^IV kw/i]
}, Mf = {
  narrow: /^[slmkcwpg]/i,
  abbreviated: /^(sty|lut|mar|kwi|maj|cze|lip|sie|wrz|pa(ź|z)|lis|gru)/i,
  wide: /^(stycznia|stycze(ń|n)|lutego|luty|marca|marzec|kwietnia|kwiecie(ń|n)|maja|maj|czerwca|czerwiec|lipca|lipiec|sierpnia|sierpie(ń|n)|wrze(ś|s)nia|wrzesie(ń|n)|pa(ź|z)dziernika|pa(ź|z)dziernik|listopada|listopad|grudnia|grudzie(ń|n))/i
}, Ef = {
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
}, If = {
  narrow: /^[npwścs]/i,
  short: /^(nie|pon|wto|(ś|s)ro|czw|pi(ą|a)|sob)/i,
  abbreviated: /^(niedz|pon|wt|(ś|s)r|czw|pt|sob)\.?/i,
  wide: /^(niedziela|poniedzia(ł|l)ek|wtorek|(ś|s)roda|czwartek|pi(ą|a)tek|sobota)/i
}, Pf = {
  narrow: [/^n/i, /^p/i, /^w/i, /^ś/i, /^c/i, /^p/i, /^s/i],
  abbreviated: [/^n/i, /^po/i, /^w/i, /^(ś|s)r/i, /^c/i, /^pt/i, /^so/i],
  any: [/^n/i, /^po/i, /^w/i, /^(ś|s)r/i, /^c/i, /^pi/i, /^so/i]
}, kf = {
  narrow: /^(^a$|^p$|pó(ł|l)n\.?|o\s*pó(ł|l)n\.?|po(ł|l)\.?|w\s*po(ł|l)\.?|po\s*po(ł|l)\.?|rano|wiecz\.?|noc|w\s*nocy)/i,
  any: /^(am|pm|pó(ł|l)noc|o\s*pó(ł|l)nocy|po(ł|l)udnie|w\s*po(ł|l)udnie|popo(ł|l)udnie|po\s*po(ł|l)udniu|rano|wieczór|wieczorem|noc|w\s*nocy)/i
}, Tf = {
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
}, Hf = {
  ordinalNumber: Jt({
    matchPattern: wf,
    parsePattern: bf,
    valueCallback: (e) => parseInt(e, 10)
  }),
  era: ce({
    matchPatterns: xf,
    defaultMatchWidth: "wide",
    parsePatterns: _f,
    defaultParseWidth: "any"
  }),
  quarter: ce({
    matchPatterns: Lf,
    defaultMatchWidth: "wide",
    parsePatterns: Sf,
    defaultParseWidth: "any",
    valueCallback: (e) => e + 1
  }),
  month: ce({
    matchPatterns: Mf,
    defaultMatchWidth: "wide",
    parsePatterns: Ef,
    defaultParseWidth: "any"
  }),
  day: ce({
    matchPatterns: If,
    defaultMatchWidth: "wide",
    parsePatterns: Pf,
    defaultParseWidth: "any"
  }),
  dayPeriod: ce({
    matchPatterns: kf,
    defaultMatchWidth: "any",
    parsePatterns: Tf,
    defaultParseWidth: "any"
  })
}, Df = {
  code: "pl",
  formatDistance: Q8,
  formatLong: nf,
  formatRelative: lf,
  localize: Cf,
  match: Hf,
  options: {
    weekStartsOn: 1,
    firstWeekContainsDate: 4
  }
};
function y2(e, t) {
  if (e.one !== void 0 && t === 1)
    return e.one;
  const n = t % 10, r = t % 100;
  return n === 1 && r !== 11 ? e.singularNominative.replace("{{count}}", String(t)) : n >= 2 && n <= 4 && (r < 10 || r > 20) ? e.singularGenitive.replace("{{count}}", String(t)) : e.pluralGenitive.replace("{{count}}", String(t));
}
function lt(e) {
  return (t, n) => n?.addSuffix ? n.comparison && n.comparison > 0 ? e.future ? y2(e.future, t) : "через " + y2(e.regular, t) : e.past ? y2(e.past, t) : y2(e.regular, t) + " назад" : y2(e.regular, t);
}
const Af = {
  lessThanXSeconds: lt({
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
  xSeconds: lt({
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
  lessThanXMinutes: lt({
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
  xMinutes: lt({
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
  aboutXHours: lt({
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
  xHours: lt({
    regular: {
      singularNominative: "{{count}} час",
      singularGenitive: "{{count}} часа",
      pluralGenitive: "{{count}} часов"
    }
  }),
  xDays: lt({
    regular: {
      singularNominative: "{{count}} день",
      singularGenitive: "{{count}} дня",
      pluralGenitive: "{{count}} дней"
    }
  }),
  aboutXWeeks: lt({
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
  xWeeks: lt({
    regular: {
      singularNominative: "{{count}} неделя",
      singularGenitive: "{{count}} недели",
      pluralGenitive: "{{count}} недель"
    }
  }),
  aboutXMonths: lt({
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
  xMonths: lt({
    regular: {
      singularNominative: "{{count}} месяц",
      singularGenitive: "{{count}} месяца",
      pluralGenitive: "{{count}} месяцев"
    }
  }),
  aboutXYears: lt({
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
  xYears: lt({
    regular: {
      singularNominative: "{{count}} год",
      singularGenitive: "{{count}} года",
      pluralGenitive: "{{count}} лет"
    }
  }),
  overXYears: lt({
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
  almostXYears: lt({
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
}, Nf = (e, t, n) => Af[e](t, n), Rf = {
  full: "EEEE, d MMMM y 'г.'",
  long: "d MMMM y 'г.'",
  medium: "d MMM y 'г.'",
  short: "dd.MM.y"
}, Of = {
  full: "H:mm:ss zzzz",
  long: "H:mm:ss z",
  medium: "H:mm:ss",
  short: "H:mm"
}, Bf = {
  any: "{{date}}, {{time}}"
}, Ff = {
  date: De({
    formats: Rf,
    defaultWidth: "full"
  }),
  time: De({
    formats: Of,
    defaultWidth: "full"
  }),
  dateTime: De({
    formats: Bf,
    defaultWidth: "any"
  })
}, Oo = [
  "воскресенье",
  "понедельник",
  "вторник",
  "среду",
  "четверг",
  "пятницу",
  "субботу"
];
function Vf(e) {
  const t = Oo[e];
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
function Va(e) {
  const t = Oo[e];
  return e === 2 ? "'во " + t + " в' p" : "'в " + t + " в' p";
}
function $f(e) {
  const t = Oo[e];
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
const Wf = {
  lastWeek: (e, t, n) => {
    const r = e.getDay();
    return P2(e, t, n) ? Va(r) : Vf(r);
  },
  yesterday: "'вчера в' p",
  today: "'сегодня в' p",
  tomorrow: "'завтра в' p",
  nextWeek: (e, t, n) => {
    const r = e.getDay();
    return P2(e, t, n) ? Va(r) : $f(r);
  },
  other: "P"
}, Zf = (e, t, n, r) => {
  const o = Wf[e];
  return typeof o == "function" ? o(t, n, r) : o;
}, zf = {
  narrow: ["до н.э.", "н.э."],
  abbreviated: ["до н. э.", "н. э."],
  wide: ["до нашей эры", "нашей эры"]
}, Gf = {
  narrow: ["1", "2", "3", "4"],
  abbreviated: ["1-й кв.", "2-й кв.", "3-й кв.", "4-й кв."],
  wide: ["1-й квартал", "2-й квартал", "3-й квартал", "4-й квартал"]
}, Uf = {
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
}, jf = {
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
}, Kf = {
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
}, qf = {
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
}, Yf = {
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
}, Xf = (e, t) => {
  const n = Number(e), r = t?.unit;
  let o;
  return r === "date" ? o = "-е" : r === "week" || r === "minute" || r === "second" ? o = "-я" : o = "-й", n + o;
}, Qf = {
  ordinalNumber: Xf,
  era: se({
    values: zf,
    defaultWidth: "wide"
  }),
  quarter: se({
    values: Gf,
    defaultWidth: "wide",
    argumentCallback: (e) => e - 1
  }),
  month: se({
    values: Uf,
    defaultWidth: "wide",
    formattingValues: jf,
    defaultFormattingWidth: "wide"
  }),
  day: se({
    values: Kf,
    defaultWidth: "wide"
  }),
  dayPeriod: se({
    values: qf,
    defaultWidth: "any",
    formattingValues: Yf,
    defaultFormattingWidth: "wide"
  })
}, Jf = /^(\d+)(-?(е|я|й|ое|ье|ая|ья|ый|ой|ий|ый))?/i, e7 = /\d+/i, t7 = {
  narrow: /^((до )?н\.?\s?э\.?)/i,
  abbreviated: /^((до )?н\.?\s?э\.?)/i,
  wide: /^(до нашей эры|нашей эры|наша эра)/i
}, n7 = {
  any: [/^д/i, /^н/i]
}, r7 = {
  narrow: /^[1234]/i,
  abbreviated: /^[1234](-?[ыои]?й?)? кв.?/i,
  wide: /^[1234](-?[ыои]?й?)? квартал/i
}, o7 = {
  any: [/1/i, /2/i, /3/i, /4/i]
}, i7 = {
  narrow: /^[яфмаисонд]/i,
  abbreviated: /^(янв|фев|март?|апр|ма[йя]|июн[ья]?|июл[ья]?|авг|сент?|окт|нояб?|дек)\.?/i,
  wide: /^(январ[ья]|феврал[ья]|марта?|апрел[ья]|ма[йя]|июн[ья]|июл[ья]|августа?|сентябр[ья]|октябр[ья]|октябр[ья]|ноябр[ья]|декабр[ья])/i
}, a7 = {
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
}, s7 = {
  narrow: /^[впсч]/i,
  short: /^(вс|во|пн|по|вт|ср|чт|че|пт|пя|сб|су)\.?/i,
  abbreviated: /^(вск|вос|пнд|пон|втр|вто|срд|сре|чтв|чет|птн|пят|суб).?/i,
  wide: /^(воскресень[ея]|понедельника?|вторника?|сред[аы]|четверга?|пятниц[аы]|суббот[аы])/i
}, c7 = {
  narrow: [/^в/i, /^п/i, /^в/i, /^с/i, /^ч/i, /^п/i, /^с/i],
  any: [/^в[ос]/i, /^п[он]/i, /^в/i, /^ср/i, /^ч/i, /^п[ят]/i, /^с[уб]/i]
}, l7 = {
  narrow: /^([дп]п|полн\.?|полд\.?|утр[оа]|день|дня|веч\.?|ноч[ьи])/i,
  abbreviated: /^([дп]п|полн\.?|полд\.?|утр[оа]|день|дня|веч\.?|ноч[ьи])/i,
  wide: /^([дп]п|полночь|полдень|утр[оа]|день|дня|вечера?|ноч[ьи])/i
}, u7 = {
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
}, d7 = {
  ordinalNumber: Jt({
    matchPattern: Jf,
    parsePattern: e7,
    valueCallback: (e) => parseInt(e, 10)
  }),
  era: ce({
    matchPatterns: t7,
    defaultMatchWidth: "wide",
    parsePatterns: n7,
    defaultParseWidth: "any"
  }),
  quarter: ce({
    matchPatterns: r7,
    defaultMatchWidth: "wide",
    parsePatterns: o7,
    defaultParseWidth: "any",
    valueCallback: (e) => e + 1
  }),
  month: ce({
    matchPatterns: i7,
    defaultMatchWidth: "wide",
    parsePatterns: a7,
    defaultParseWidth: "any"
  }),
  day: ce({
    matchPatterns: s7,
    defaultMatchWidth: "wide",
    parsePatterns: c7,
    defaultParseWidth: "any"
  }),
  dayPeriod: ce({
    matchPatterns: l7,
    defaultMatchWidth: "wide",
    parsePatterns: u7,
    defaultParseWidth: "any"
  })
}, f7 = {
  code: "ru",
  formatDistance: Nf,
  formatLong: Ff,
  formatRelative: Zf,
  localize: Qf,
  match: d7,
  options: {
    weekStartsOn: 1,
    firstWeekContainsDate: 1
  }
}, h7 = {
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
}, p7 = (e, t, n) => {
  let r;
  const o = h7[e];
  return typeof o == "string" ? r = o : t === 1 ? r = o.one : r = o.other.replace("{{count}}", t.toString()), n?.addSuffix ? n.comparison && n.comparison > 0 ? r + " sonra" : r + " önce" : r;
}, m7 = {
  full: "d MMMM y EEEE",
  long: "d MMMM y",
  medium: "d MMM y",
  short: "dd.MM.yyyy"
}, g7 = {
  full: "HH:mm:ss zzzz",
  long: "HH:mm:ss z",
  medium: "HH:mm:ss",
  short: "HH:mm"
}, v7 = {
  full: "{{date}} 'saat' {{time}}",
  long: "{{date}} 'saat' {{time}}",
  medium: "{{date}}, {{time}}",
  short: "{{date}}, {{time}}"
}, y7 = {
  date: De({
    formats: m7,
    defaultWidth: "full"
  }),
  time: De({
    formats: g7,
    defaultWidth: "full"
  }),
  dateTime: De({
    formats: v7,
    defaultWidth: "full"
  })
}, C7 = {
  lastWeek: "'geçen hafta' eeee 'saat' p",
  yesterday: "'dün saat' p",
  today: "'bugün saat' p",
  tomorrow: "'yarın saat' p",
  nextWeek: "eeee 'saat' p",
  other: "P"
}, w7 = (e, t, n, r) => C7[e], b7 = {
  narrow: ["MÖ", "MS"],
  abbreviated: ["MÖ", "MS"],
  wide: ["Milattan Önce", "Milattan Sonra"]
}, x7 = {
  narrow: ["1", "2", "3", "4"],
  abbreviated: ["1Ç", "2Ç", "3Ç", "4Ç"],
  wide: ["İlk çeyrek", "İkinci Çeyrek", "Üçüncü çeyrek", "Son çeyrek"]
}, _7 = {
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
}, L7 = {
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
}, S7 = {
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
}, M7 = {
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
}, E7 = (e, t) => Number(e) + ".", I7 = {
  ordinalNumber: E7,
  era: se({
    values: b7,
    defaultWidth: "wide"
  }),
  quarter: se({
    values: x7,
    defaultWidth: "wide",
    argumentCallback: (e) => Number(e) - 1
  }),
  month: se({
    values: _7,
    defaultWidth: "wide"
  }),
  day: se({
    values: L7,
    defaultWidth: "wide"
  }),
  dayPeriod: se({
    values: S7,
    defaultWidth: "wide",
    formattingValues: M7,
    defaultFormattingWidth: "wide"
  })
}, P7 = /^(\d+)(\.)?/i, k7 = /\d+/i, T7 = {
  narrow: /^(mö|ms)/i,
  abbreviated: /^(mö|ms)/i,
  wide: /^(milattan önce|milattan sonra)/i
}, H7 = {
  any: [/(^mö|^milattan önce)/i, /(^ms|^milattan sonra)/i]
}, D7 = {
  narrow: /^[1234]/i,
  abbreviated: /^[1234]ç/i,
  wide: /^((i|İ)lk|(i|İ)kinci|üçüncü|son) çeyrek/i
}, A7 = {
  any: [/1/i, /2/i, /3/i, /4/i],
  abbreviated: [/1ç/i, /2ç/i, /3ç/i, /4ç/i],
  wide: [
    /^(i|İ)lk çeyrek/i,
    /(i|İ)kinci çeyrek/i,
    /üçüncü çeyrek/i,
    /son çeyrek/i
  ]
}, N7 = {
  narrow: /^[oşmnhtaek]/i,
  abbreviated: /^(oca|şub|mar|nis|may|haz|tem|ağu|eyl|eki|kas|ara)/i,
  wide: /^(ocak|şubat|mart|nisan|mayıs|haziran|temmuz|ağustos|eylül|ekim|kasım|aralık)/i
}, R7 = {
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
}, O7 = {
  narrow: /^[psçc]/i,
  short: /^(pz|pt|sa|ça|pe|cu|ct)/i,
  abbreviated: /^(paz|pzt|sal|çar|per|cum|cts)/i,
  wide: /^(pazar(?!tesi)|pazartesi|salı|çarşamba|perşembe|cuma(?!rtesi)|cumartesi)/i
}, B7 = {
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
}, F7 = {
  narrow: /^(öö|ös|gy|ö|sa|ös|ak|ge)/i,
  any: /^(ö\.?\s?[ös]\.?|öğleden sonra|gece yarısı|öğle|(sabah|öğ|akşam|gece)(leyin))/i
}, V7 = {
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
}, $7 = {
  ordinalNumber: Jt({
    matchPattern: P7,
    parsePattern: k7,
    valueCallback: function(e) {
      return parseInt(e, 10);
    }
  }),
  era: ce({
    matchPatterns: T7,
    defaultMatchWidth: "wide",
    parsePatterns: H7,
    defaultParseWidth: "any"
  }),
  quarter: ce({
    matchPatterns: D7,
    defaultMatchWidth: "wide",
    parsePatterns: A7,
    defaultParseWidth: "any",
    valueCallback: (e) => e + 1
  }),
  month: ce({
    matchPatterns: N7,
    defaultMatchWidth: "wide",
    parsePatterns: R7,
    defaultParseWidth: "any"
  }),
  day: ce({
    matchPatterns: O7,
    defaultMatchWidth: "wide",
    parsePatterns: B7,
    defaultParseWidth: "any"
  }),
  dayPeriod: ce({
    matchPatterns: F7,
    defaultMatchWidth: "any",
    parsePatterns: V7,
    defaultParseWidth: "any"
  })
}, W7 = {
  code: "tr",
  formatDistance: p7,
  formatLong: y7,
  formatRelative: w7,
  localize: I7,
  match: $7,
  options: {
    weekStartsOn: 1,
    firstWeekContainsDate: 1
  }
};
function C2(e, t) {
  if (e.one !== void 0 && t === 1)
    return e.one;
  const n = t % 10, r = t % 100;
  return n === 1 && r !== 11 ? e.singularNominative.replace("{{count}}", String(t)) : n >= 2 && n <= 4 && (r < 10 || r > 20) ? e.singularGenitive.replace("{{count}}", String(t)) : e.pluralGenitive.replace("{{count}}", String(t));
}
function ut(e) {
  return (t, n) => n && n.addSuffix ? n.comparison && n.comparison > 0 ? e.future ? C2(e.future, t) : "за " + C2(e.regular, t) : e.past ? C2(e.past, t) : C2(e.regular, t) + " тому" : C2(e.regular, t);
}
const Z7 = (e, t) => t && t.addSuffix ? t.comparison && t.comparison > 0 ? "за півхвилини" : "півхвилини тому" : "півхвилини", z7 = {
  lessThanXSeconds: ut({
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
  xSeconds: ut({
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
  halfAMinute: Z7,
  lessThanXMinutes: ut({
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
  xMinutes: ut({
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
  aboutXHours: ut({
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
  xHours: ut({
    regular: {
      singularNominative: "{{count}} годину",
      singularGenitive: "{{count}} години",
      pluralGenitive: "{{count}} годин"
    }
  }),
  xDays: ut({
    regular: {
      singularNominative: "{{count}} день",
      singularGenitive: "{{count}} днi",
      pluralGenitive: "{{count}} днів"
    }
  }),
  aboutXWeeks: ut({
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
  xWeeks: ut({
    regular: {
      singularNominative: "{{count}} тиждень",
      singularGenitive: "{{count}} тижні",
      pluralGenitive: "{{count}} тижнів"
    }
  }),
  aboutXMonths: ut({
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
  xMonths: ut({
    regular: {
      singularNominative: "{{count}} місяць",
      singularGenitive: "{{count}} місяці",
      pluralGenitive: "{{count}} місяців"
    }
  }),
  aboutXYears: ut({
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
  xYears: ut({
    regular: {
      singularNominative: "{{count}} рік",
      singularGenitive: "{{count}} роки",
      pluralGenitive: "{{count}} років"
    }
  }),
  overXYears: ut({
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
  almostXYears: ut({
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
}, G7 = (e, t, n) => (n = n || {}, z7[e](t, n)), U7 = {
  full: "EEEE, do MMMM y 'р.'",
  long: "do MMMM y 'р.'",
  medium: "d MMM y 'р.'",
  short: "dd.MM.y"
}, j7 = {
  full: "H:mm:ss zzzz",
  long: "H:mm:ss z",
  medium: "H:mm:ss",
  short: "H:mm"
}, K7 = {
  full: "{{date}} 'о' {{time}}",
  long: "{{date}} 'о' {{time}}",
  medium: "{{date}}, {{time}}",
  short: "{{date}}, {{time}}"
}, q7 = {
  date: De({
    formats: U7,
    defaultWidth: "full"
  }),
  time: De({
    formats: j7,
    defaultWidth: "full"
  }),
  dateTime: De({
    formats: K7,
    defaultWidth: "full"
  })
}, Bo = [
  "неділю",
  "понеділок",
  "вівторок",
  "середу",
  "четвер",
  "п’ятницю",
  "суботу"
];
function Y7(e) {
  const t = Bo[e];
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
function kc(e) {
  return "'у " + Bo[e] + " о' p";
}
function X7(e) {
  const t = Bo[e];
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
const Q7 = (e, t, n) => {
  const r = Dn(e), o = r.getDay();
  return P2(r, t, n) ? kc(o) : Y7(o);
}, J7 = (e, t, n) => {
  const r = Dn(e), o = r.getDay();
  return P2(r, t, n) ? kc(o) : X7(o);
}, eh = {
  lastWeek: Q7,
  yesterday: "'вчора о' p",
  today: "'сьогодні о' p",
  tomorrow: "'завтра о' p",
  nextWeek: J7,
  other: "P"
}, th = (e, t, n, r) => {
  const o = eh[e];
  return typeof o == "function" ? o(t, n, r) : o;
}, nh = {
  narrow: ["до н.е.", "н.е."],
  abbreviated: ["до н. е.", "н. е."],
  wide: ["до нашої ери", "нашої ери"]
}, rh = {
  narrow: ["1", "2", "3", "4"],
  abbreviated: ["1-й кв.", "2-й кв.", "3-й кв.", "4-й кв."],
  wide: ["1-й квартал", "2-й квартал", "3-й квартал", "4-й квартал"]
}, oh = {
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
}, ih = {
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
}, ah = {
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
}, sh = {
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
}, ch = {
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
}, lh = (e, t) => {
  const n = String(t?.unit), r = Number(e);
  let o;
  return n === "date" ? r === 3 || r === 23 ? o = "-є" : o = "-е" : n === "minute" || n === "second" || n === "hour" ? o = "-а" : o = "-й", r + o;
}, uh = {
  ordinalNumber: lh,
  era: se({
    values: nh,
    defaultWidth: "wide"
  }),
  quarter: se({
    values: rh,
    defaultWidth: "wide",
    argumentCallback: (e) => e - 1
  }),
  month: se({
    values: oh,
    defaultWidth: "wide",
    formattingValues: ih,
    defaultFormattingWidth: "wide"
  }),
  day: se({
    values: ah,
    defaultWidth: "wide"
  }),
  dayPeriod: se({
    values: sh,
    defaultWidth: "any",
    formattingValues: ch,
    defaultFormattingWidth: "wide"
  })
}, dh = /^(\d+)(-?(е|й|є|а|я))?/i, fh = /\d+/i, hh = {
  narrow: /^((до )?н\.?\s?е\.?)/i,
  abbreviated: /^((до )?н\.?\s?е\.?)/i,
  wide: /^(до нашої ери|нашої ери|наша ера)/i
}, ph = {
  any: [/^д/i, /^н/i]
}, mh = {
  narrow: /^[1234]/i,
  abbreviated: /^[1234](-?[иі]?й?)? кв.?/i,
  wide: /^[1234](-?[иі]?й?)? квартал/i
}, gh = {
  any: [/1/i, /2/i, /3/i, /4/i]
}, vh = {
  narrow: /^[слбктчвжг]/i,
  abbreviated: /^(січ|лют|бер(ез)?|квіт|трав|черв|лип|серп|вер(ес)?|жовт|лис(топ)?|груд)\.?/i,
  wide: /^(січень|січня|лютий|лютого|березень|березня|квітень|квітня|травень|травня|червня|червень|липень|липня|серпень|серпня|вересень|вересня|жовтень|жовтня|листопад[а]?|грудень|грудня)/i
}, yh = {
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
}, Ch = {
  narrow: /^[нпвсч]/i,
  short: /^(нд|пн|вт|ср|чт|пт|сб)\.?/i,
  abbreviated: /^(нед|пон|вів|сер|че?тв|птн?|суб)\.?/i,
  wide: /^(неділ[яі]|понеділ[ок][ка]|вівтор[ок][ка]|серед[аи]|четвер(га)?|п\W*?ятниц[яі]|субот[аи])/i
}, wh = {
  narrow: [/^н/i, /^п/i, /^в/i, /^с/i, /^ч/i, /^п/i, /^с/i],
  any: [/^н/i, /^п[он]/i, /^в/i, /^с[ер]/i, /^ч/i, /^п\W*?[ят]/i, /^с[уб]/i]
}, bh = {
  narrow: /^([дп]п|півн\.?|пол\.?|ранок|ранку|день|дня|веч\.?|ніч|ночі)/i,
  abbreviated: /^([дп]п|півн\.?|пол\.?|ранок|ранку|день|дня|веч\.?|ніч|ночі)/i,
  wide: /^([дп]п|північ|полудень|ранок|ранку|день|дня|вечір|вечора|ніч|ночі)/i
}, xh = {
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
}, _h = {
  ordinalNumber: Jt({
    matchPattern: dh,
    parsePattern: fh,
    valueCallback: (e) => parseInt(e, 10)
  }),
  era: ce({
    matchPatterns: hh,
    defaultMatchWidth: "wide",
    parsePatterns: ph,
    defaultParseWidth: "any"
  }),
  quarter: ce({
    matchPatterns: mh,
    defaultMatchWidth: "wide",
    parsePatterns: gh,
    defaultParseWidth: "any",
    valueCallback: (e) => e + 1
  }),
  month: ce({
    matchPatterns: vh,
    defaultMatchWidth: "wide",
    parsePatterns: yh,
    defaultParseWidth: "any"
  }),
  day: ce({
    matchPatterns: Ch,
    defaultMatchWidth: "wide",
    parsePatterns: wh,
    defaultParseWidth: "any"
  }),
  dayPeriod: ce({
    matchPatterns: bh,
    defaultMatchWidth: "wide",
    parsePatterns: xh,
    defaultParseWidth: "any"
  })
}, Lh = {
  code: "uk",
  formatDistance: G7,
  formatLong: q7,
  formatRelative: th,
  localize: uh,
  match: _h,
  options: {
    weekStartsOn: 1,
    firstWeekContainsDate: 1
  }
}, Sh = {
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
}, Mh = (e, t, n) => {
  let r;
  const o = Sh[e];
  return typeof o == "string" ? r = o : t === 1 ? r = o.one : r = o.other.replace("{{count}}", String(t)), n?.addSuffix ? n.comparison && n.comparison > 0 ? r + " nữa" : r + " trước" : r;
}, Eh = {
  // thứ Sáu, ngày 25 tháng 08 năm 2017
  full: "EEEE, 'ngày' d MMMM 'năm' y",
  // ngày 25 tháng 08 năm 2017
  long: "'ngày' d MMMM 'năm' y",
  // 25 thg 08 năm 2017
  medium: "d MMM 'năm' y",
  // 25/08/2017
  short: "dd/MM/y"
}, Ih = {
  full: "HH:mm:ss zzzz",
  long: "HH:mm:ss z",
  medium: "HH:mm:ss",
  short: "HH:mm"
}, Ph = {
  // thứ Sáu, ngày 25 tháng 08 năm 2017 23:25:59
  full: "{{date}} {{time}}",
  // ngày 25 tháng 08 năm 2017 23:25
  long: "{{date}} {{time}}",
  medium: "{{date}} {{time}}",
  short: "{{date}} {{time}}"
}, kh = {
  date: De({
    formats: Eh,
    defaultWidth: "full"
  }),
  time: De({
    formats: Ih,
    defaultWidth: "full"
  }),
  dateTime: De({
    formats: Ph,
    defaultWidth: "full"
  })
}, Th = {
  lastWeek: "eeee 'tuần trước vào lúc' p",
  yesterday: "'hôm qua vào lúc' p",
  today: "'hôm nay vào lúc' p",
  tomorrow: "'ngày mai vào lúc' p",
  nextWeek: "eeee 'tới vào lúc' p",
  other: "P"
}, Hh = (e, t, n, r) => Th[e], Dh = {
  narrow: ["TCN", "SCN"],
  abbreviated: ["trước CN", "sau CN"],
  wide: ["trước Công Nguyên", "sau Công Nguyên"]
}, Ah = {
  narrow: ["1", "2", "3", "4"],
  abbreviated: ["Q1", "Q2", "Q3", "Q4"],
  wide: ["Quý 1", "Quý 2", "Quý 3", "Quý 4"]
}, Nh = {
  narrow: ["1", "2", "3", "4"],
  abbreviated: ["Q1", "Q2", "Q3", "Q4"],
  // I notice many news outlet use this "quý II/2018"
  wide: ["quý I", "quý II", "quý III", "quý IV"]
}, Rh = {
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
}, Oh = {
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
}, Bh = {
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
}, Fh = {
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
}, Vh = {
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
}, $h = (e, t) => {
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
}, Wh = {
  ordinalNumber: $h,
  era: se({
    values: Dh,
    defaultWidth: "wide"
  }),
  quarter: se({
    values: Ah,
    defaultWidth: "wide",
    formattingValues: Nh,
    defaultFormattingWidth: "wide",
    argumentCallback: (e) => e - 1
  }),
  month: se({
    values: Rh,
    defaultWidth: "wide",
    formattingValues: Oh,
    defaultFormattingWidth: "wide"
  }),
  day: se({
    values: Bh,
    defaultWidth: "wide"
  }),
  dayPeriod: se({
    values: Fh,
    defaultWidth: "wide",
    formattingValues: Vh,
    defaultFormattingWidth: "wide"
  })
}, Zh = /^(\d+)/i, zh = /\d+/i, Gh = {
  narrow: /^(tcn|scn)/i,
  abbreviated: /^(trước CN|sau CN)/i,
  wide: /^(trước Công Nguyên|sau Công Nguyên)/i
}, Uh = {
  any: [/^t/i, /^s/i]
}, jh = {
  narrow: /^([1234]|i{1,3}v?)/i,
  abbreviated: /^q([1234]|i{1,3}v?)/i,
  wide: /^quý ([1234]|i{1,3}v?)/i
}, Kh = {
  any: [/(1|i)$/i, /(2|ii)$/i, /(3|iii)$/i, /(4|iv)$/i]
}, qh = {
  // month number may contain leading 0, 'thg' prefix may have space, underscore or empty before number
  // note the order of '1' since it is a sub-string of '10', so must be lower priority
  narrow: /^(0?[2-9]|10|11|12|0?1)/i,
  // note the order of 'thg 1' since it is sub-string of 'thg 10', so must be lower priority
  abbreviated: /^thg[ _]?(0?[1-9](?!\d)|10|11|12)/i,
  // note the order of 'Mười' since it is sub-string of Mười Một, so must be lower priority
  wide: /^tháng ?(Một|Hai|Ba|Tư|Năm|Sáu|Bảy|Tám|Chín|Mười|Mười ?Một|Mười ?Hai|0?[1-9](?!\d)|10|11|12)/i
}, Yh = {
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
}, Xh = {
  narrow: /^(CN|T2|T3|T4|T5|T6|T7)/i,
  short: /^(CN|Th ?2|Th ?3|Th ?4|Th ?5|Th ?6|Th ?7)/i,
  abbreviated: /^(CN|Th ?2|Th ?3|Th ?4|Th ?5|Th ?6|Th ?7)/i,
  wide: /^(Chủ ?Nhật|Chúa ?Nhật|thứ ?Hai|thứ ?Ba|thứ ?Tư|thứ ?Năm|thứ ?Sáu|thứ ?Bảy)/i
}, Qh = {
  narrow: [/CN/i, /2/i, /3/i, /4/i, /5/i, /6/i, /7/i],
  short: [/CN/i, /2/i, /3/i, /4/i, /5/i, /6/i, /7/i],
  abbreviated: [/CN/i, /2/i, /3/i, /4/i, /5/i, /6/i, /7/i],
  wide: [/(Chủ|Chúa) ?Nhật/i, /Hai/i, /Ba/i, /Tư/i, /Năm/i, /Sáu/i, /Bảy/i]
}, Jh = {
  narrow: /^(a|p|nửa đêm|trưa|(giờ) (sáng|chiều|tối|đêm))/i,
  abbreviated: /^(am|pm|nửa đêm|trưa|(giờ) (sáng|chiều|tối|đêm))/i,
  wide: /^(ch[^i]*|sa|nửa đêm|trưa|(giờ) (sáng|chiều|tối|đêm))/i
}, ep = {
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
}, tp = {
  ordinalNumber: Jt({
    matchPattern: Zh,
    parsePattern: zh,
    valueCallback: (e) => parseInt(e, 10)
  }),
  era: ce({
    matchPatterns: Gh,
    defaultMatchWidth: "wide",
    parsePatterns: Uh,
    defaultParseWidth: "any"
  }),
  quarter: ce({
    matchPatterns: jh,
    defaultMatchWidth: "wide",
    parsePatterns: Kh,
    defaultParseWidth: "any",
    valueCallback: (e) => e + 1
  }),
  month: ce({
    matchPatterns: qh,
    defaultMatchWidth: "wide",
    parsePatterns: Yh,
    defaultParseWidth: "wide"
  }),
  day: ce({
    matchPatterns: Xh,
    defaultMatchWidth: "wide",
    parsePatterns: Qh,
    defaultParseWidth: "wide"
  }),
  dayPeriod: ce({
    matchPatterns: Jh,
    defaultMatchWidth: "wide",
    parsePatterns: ep,
    defaultParseWidth: "any"
  })
}, np = {
  code: "vi",
  formatDistance: Mh,
  formatLong: kh,
  formatRelative: Hh,
  localize: Wh,
  match: tp,
  options: {
    weekStartsOn: 1,
    firstWeekContainsDate: 1
  }
}, KS = window.navigator.userAgent.includes("Safari") && !window.navigator.userAgent.includes("Chrome"), rp = Intl && Intl.RelativeTimeFormat, qS = 1e-5, Tc = 4, Hc = 2, k2 = 5, op = 9, $a = {
  en: Ro,
  es: z9,
  uk: Lh,
  tr: W7,
  nl: q8,
  ru: f7,
  pl: Df,
  vi: np,
  fr: w8,
  az: h9
}, ip = Sc(), An = Q5({
  locale: "en-US",
  messages: {
    "components.transaction_status": "Success"
  }
}, ip), Rt = (e, {
  precision: t,
  notation: n,
  compactDisplay: r
} = {}) => An.formatNumber(e, {
  minimumFractionDigits: t || 0,
  maximumFractionDigits: t || 0,
  notation: n,
  compactDisplay: r
}), ap = [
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
], sp = (e) => {
  const t = Math.log10(Math.abs(e)) / 3 | 0;
  if ([0, 1, 2].includes(t))
    return Rt(e, {
      precision: k2
    });
  const r = ap[t], o = Math.pow(10, t * 3);
  return (e / o).toFixed(5) + r;
}, cp = (e, t, {
  precision: n
} = {}) => An.formatNumber(e, {
  style: "currency",
  currency: t,
  minimumFractionDigits: n,
  maximumFractionDigits: n
}), YS = (e, {
  precision: t
} = {}) => e.toFixed(t || 2), lp = (e, t = "en") => {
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
}, up = {
  lessThanXSeconds: "second",
  xSeconds: "second",
  lessThanXMinutes: "minute",
  xMinutes: "minute",
  xHours: "hour",
  xDays: "day",
  xMonths: "month",
  xYears: "year"
}, dp = (e, t, n) => {
  n = n || {};
  const r = n.locale.code || "en";
  return new Intl.RelativeTimeFormat(r, {
    style: "short"
  }).format(-t, up[e]).replace(".", "");
}, Dc = (e, t = "en") => {
  const n = new Date(e), r = t.split("-")[0], o = r !== "az" && rp;
  return `${N6(n, {
    addSuffix: !0,
    locale: {
      ...$a[t] ?? $a[r] ?? Ro,
      ...o && {
        code: t,
        formatDistance: dp
      }
    },
    roundingMethod: "floor"
  })}`;
}, XS = (e) => {
  const t = new Date(e);
  return `${An.formatDate(t, {
    month: "short",
    day: "numeric",
    year: "numeric"
  })}, ${An.formatTime(t, {
    hour: "numeric",
    minute: "numeric"
  })}`;
}, QS = (e) => {
  const t = new Date(e);
  return `${An.formatDate(t, {
    month: "short",
    day: "numeric",
    year: "numeric",
    weekday: "long"
  })}`;
}, JS = (e) => {
  const t = new Date(e);
  return `${An.formatDate(t, {
    month: "short",
    day: "numeric"
  })}`;
}, eM = (e) => {
  const t = new Date(e);
  return `${An.formatDate(t, {
    month: "short",
    year: "numeric"
  })}`;
};
var fp = /* @__PURE__ */ ((e) => (e.default = "default", e.big = "big", e))(fp || {}), He = /* @__PURE__ */ ((e) => (e[e.FULL = 0] = "FULL", e[e.TINY = 5] = "TINY", e[e.LITTLE = 10] = "LITTLE", e[e.SMALL = 15] = "SMALL", e[e.MEDIUM = 20] = "MEDIUM", e[e.LARGE = 25] = "LARGE", e))(He || {});
const hp = (e, t = 5) => {
  const n = e.length;
  if (n <= t)
    return e;
  const r = e.substring(0, t), o = e.substring(n - t);
  return `${r}...${o}`;
}, Pt = (e, t = 5) => {
  const [r, o] = e.split("-"), i = r.length;
  if (t === 0 || i <= 13)
    return e;
  const a = hp(r, t);
  return o ? `${a}-${o}` : `${a}`;
}, tM = (e) => R6(e, {}), nM = (e) => `${Rt(e, {
  notation: "compact",
  compactDisplay: "short"
})}`, rM = (e) => Rt(e, {
  precision: 4
}), Ac = (e, t) => e && e.length > t ? e.substring(0, t - 1) + "..." : e, co = (e, t = 15) => {
  const [n, r] = e.split(/(.cspr)$/), o = 13, i = n.length;
  if (i === 0 || i <= o)
    return e;
  const a = n.substring(0, t), s = n.substring(i - t);
  return `${a}...${s}${r}`;
}, pp = 24, lo = ({
  hash: e,
  href: t = "./",
  csprName: n,
  hashLength: r = void 0,
  minified: o = !0,
  align: i = "center"
}) => {
  const a = n || e || "", s = n && r === He.TINY ? Ac(n, pp) : n, c = e ? Pt(e, r) : null;
  return /* @__PURE__ */ A(G, { itemsSpacing: 4, align: i, children: [
    /* @__PURE__ */ u(st, { color: "primaryBlue", href: t, children: s || c }),
    /* @__PURE__ */ u(sr, { value: a, minified: o })
  ] });
}, mp = (e) => Le({
  0: 7.8,
  1: 10,
  1.6: 16,
  2: 23,
  3: 35,
  4: 45,
  5: 55
}, e), gp = P("div").withConfig({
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
  maxWidth: `${mp(e)}em`,
  // fix for Tooltip over Truncated Text in Safari
  "&:after": {
    content: "''",
    display: "block"
  },
  lineHeight: t ? Le({
    sm: "1.5rem",
    xs: "1.25rem"
  }, t) : "unset"
})), cr = me.forwardRef((e, t) => /* @__PURE__ */ u(gp, { ref: t, ...e })), vp = P(a2).withConfig({
  displayName: "caption-text__StyledText",
  componentId: "sc-39xfy6-0"
})(({
  theme: e,
  size: t = 2
}) => ({
  fontWeight: Le({
    1: e.typography.fontWeight.medium,
    2: e.typography.fontWeight.regular
  }, t),
  fontSize: "0.688rem",
  lineHeight: Le({
    1: "1.25rem",
    2: "1rem"
  }, t)
}));
function sn(e) {
  return /* @__PURE__ */ u(vp, { ...e });
}
const Nc = wn(!0);
function L2(...e) {
}
function yp(e, t) {
  return Cp(e) ? e(wp(t) ? t() : t) : e;
}
function Cp(e) {
  return typeof e == "function";
}
function wp(e) {
  return typeof e == "function";
}
function Kt(e, t) {
  return typeof Object.hasOwn == "function" ? Object.hasOwn(e, t) : Object.prototype.hasOwnProperty.call(e, t);
}
function tt(...e) {
  return (...t) => {
    for (const n of e) typeof n == "function" && n(...t);
  };
}
function bp(e, t) {
  const n = { ...e };
  for (const r of t) Kt(n, r) && delete n[r];
  return n;
}
function xp(e, t) {
  const n = {};
  for (const r of t) Kt(e, r) && (n[r] = e[r]);
  return n;
}
function _p(e) {
  return e;
}
function Lp(e = L2) {
  let t = requestAnimationFrame(() => {
    t = requestAnimationFrame(e);
  });
  return () => cancelAnimationFrame(t);
}
function xn(e, t) {
  if (!e)
    throw typeof t != "string" ? new Error("Invariant failed") : new Error(t);
}
function Rc(e) {
  return Object.keys(e);
}
function B0(e, ...t) {
  const n = typeof e == "function" ? e(...t) : e;
  return n == null ? !1 : !n;
}
function Oc(e) {
  return e.disabled || e["aria-disabled"] === !0 || e["aria-disabled"] === "true";
}
function Sp(e) {
  return e.getAttribute("aria-disabled") === "true" || "disabled" in e && e.disabled === !0;
}
function Fo(e) {
  const t = {};
  for (const n in e)
    Kt(e, n) && n !== "__proto__" && e[n] !== void 0 && (t[n] = e[n]);
  return t;
}
function et(...e) {
  for (const t of e) if (t !== void 0) return t;
}
const $n = Mp();
function Mp() {
  return typeof window < "u" && !!window.document?.createElement;
}
function Bc(e, t) {
  let n = e;
  for (; n; ) {
    const r = Object.getOwnPropertyDescriptor(n, t);
    if (r?.get) return r.get;
    n = Object.getPrototypeOf(n);
  }
}
const Wa = $n ? Bc(Object.getPrototypeOf(window.document), "nodeType") : void 0, Za = $n ? Bc(Object.getPrototypeOf(window.document), "activeElement") : void 0;
function uo(e) {
  return e ? e.window === e : !1;
}
function za(e) {
  if (!e) return !1;
  if (!Wa) return e.nodeType === 9;
  try {
    return Wa.call(e) === 9;
  } catch {
    return !1;
  }
}
function Ep(e, t) {
  try {
    return e.document === t;
  } catch {
    return !1;
  }
}
function Ve(e) {
  if (!e) return document;
  if (za(e)) return e;
  if (uo(e)) return e.document;
  const t = e.ownerDocument;
  return za(t) ? t : document;
}
function In(e) {
  if (!e) return self;
  if (uo(e)) return e;
  const t = Ve(e), { defaultView: n } = t;
  return uo(n) && Ep(n, t) ? n : window;
}
function mn(e, { frame: t = !0, activeDescendant: n = !1 } = {}) {
  const r = Ve(e), o = Za ? Za.call(r) : r.activeElement;
  if (!o?.nodeName) return null;
  if (t && T2(o) && o.contentDocument?.body) return mn(o.contentDocument.body, {
    frame: t,
    activeDescendant: n
  });
  if (n) {
    const i = o.getAttribute("aria-activedescendant");
    if (i) {
      const a = Ve(o).getElementById(i);
      if (a) return a;
    }
  }
  return o;
}
function ze(e, t) {
  return e === t || e.contains(t);
}
function At(e) {
  return e?.nodeType === 1;
}
function fo(e) {
  return typeof e?.nodeType == "number";
}
function T2(e) {
  return e.tagName === "IFRAME";
}
function Ip(e) {
  const t = e.tagName.toLowerCase();
  return t === "button" ? !0 : t === "input" && e.type ? Pp.indexOf(e.type) !== -1 : !1;
}
const Pp = [
  "button",
  "color",
  "file",
  "image",
  "reset",
  "submit"
];
function kp(e) {
  if (typeof e.checkVisibility == "function") return e.checkVisibility();
  const t = e;
  return t.offsetWidth > 0 || t.offsetHeight > 0 || e.getClientRects().length > 0;
}
function Tp() {
  return $n && !!navigator.maxTouchPoints;
}
function Fc() {
  return $n ? /mac|iphone|ipad|ipod/i.test(navigator.platform) : !1;
}
function Vc() {
  return $n && Fc() && /apple/i.test(navigator.vendor);
}
function Hp() {
  return $n && navigator.platform.startsWith("Mac") && !Tp();
}
function Ga(e) {
  return e.target === e.currentTarget;
}
function Kn(e, t) {
  const n = t || e.currentTarget, r = e.relatedTarget;
  return !fo(r) || !ze(n, r);
}
function Ua(e, t, n, r) {
  const i = ((s) => {
    const c = requestAnimationFrame(s);
    return () => cancelAnimationFrame(c);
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
function Xe(e, t, n, r = window) {
  const o = [];
  try {
    r.document.addEventListener(e, t, n);
    for (const a of Array.from(r.frames)) o.push(Xe(e, t, n, a));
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
const lr = "input:not([type='hidden']):not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href], button:not([disabled]), [tabindex], summary, iframe, object, embed, area[href], audio[controls], video[controls], [contenteditable]:not([contenteditable='false'])";
function Dp(e) {
  return Number.parseInt(e.getAttribute("tabindex") || "0", 10) < 0;
}
function xt(e) {
  return !(!e.matches(lr) || !kp(e) || e.closest("[inert]"));
}
function e2(e) {
  if (!xt(e) || Dp(e)) return !1;
  if (!("form" in e) || !e.form || e.checked || e.type !== "radio") return !0;
  const t = e.form.elements.namedItem(e.name);
  if (!t || !("length" in t)) return !0;
  const n = mn(e);
  return !n || n === e || !("form" in n) || n.form !== e.form || !("name" in n) || n.name !== e.name;
}
function Vo(e, t) {
  const n = Array.from(e.querySelectorAll(lr));
  t && n.unshift(e);
  const r = n.filter(xt);
  return r.forEach((o, i) => {
    if (!T2(o)) return;
    const a = o.contentDocument?.body;
    a && r.splice(i, 1, ...Vo(a));
  }), r;
}
function Ap(e, t) {
  const [n] = Vo(e, t);
  return n || null;
}
function $o(e, t, n) {
  const r = Array.from(e.querySelectorAll(lr)).filter(e2);
  return t && e2(e) && r.unshift(e), r.forEach((o, i) => {
    if (!T2(o)) return;
    const a = o.contentDocument?.body;
    if (!a) return;
    const s = $o(a, !1, n);
    r.splice(i, 1, ...s);
  }), r.length, r;
}
function ho(e, t, n) {
  if (t && e2(e)) {
    if (!T2(e)) return e;
    const o = e.contentDocument?.body;
    if (!o) return e;
    const i = ho(o, !1, n);
    if (i) return i;
  }
  const r = e.querySelectorAll(lr);
  for (const o of r)
    if (e2(o)) {
      if (T2(o)) {
        const i = o.contentDocument?.body;
        if (!i) return o;
        const a = ho(i, !1, n);
        if (a) return a;
        continue;
      }
      return o;
    }
  return n ? Ap(e) : null;
}
function $c({ container: e, includeContainer: t, reverse: n, fallbackToEdge: r, fallbackToFocusable: o }) {
  const i = mn(e), a = Vo(e, t);
  n && a.reverse();
  const s = a.indexOf(i), c = a.slice(s + 1);
  return c.find(e2) || (r ? a.find(e2) : null) || (o ? c[0] : null) || null;
}
function Np(e, t, n, r) {
  return $c({
    container: e,
    includeContainer: t,
    fallbackToEdge: n,
    fallbackToFocusable: r
  });
}
function Nr(e, t) {
  return Np(document.body, !1, e, t);
}
function Rp(e, t, n, r) {
  return $c({
    container: e,
    includeContainer: t,
    reverse: !0,
    fallbackToEdge: n,
    fallbackToFocusable: r
  });
}
function ja(e, t) {
  return Rp(document.body, !1, e, t);
}
function Ka(e) {
  const t = mn(e);
  if (!t) return !1;
  if (t === e) return !0;
  const n = t.getAttribute("aria-activedescendant");
  return n ? n === e.id : !1;
}
function qa(e) {
  const t = mn(e);
  if (!t) return !1;
  if (ze(e, t)) return !0;
  const n = t.getAttribute("aria-activedescendant");
  return !n || !("id" in e) ? !1 : n === e.id ? !0 : !!e.querySelector(`#${CSS.escape(n)}`);
}
function Op(e) {
  const t = e.getAttribute("tabindex") ?? "";
  e.setAttribute("data-tabindex", t), e.setAttribute("tabindex", "-1");
}
function Bp(e, t) {
  const n = $o(e, t);
  for (const r of n) Op(r);
}
function Fp(e) {
  const t = e.querySelectorAll("[data-tabindex]"), n = (r) => {
    const o = r.getAttribute("data-tabindex");
    r.removeAttribute("data-tabindex"), o ? r.setAttribute("tabindex", o) : r.removeAttribute("tabindex");
  };
  e.hasAttribute("data-tabindex") && n(e);
  for (const r of t) n(r);
}
function Wc(e) {
  return async () => {
    const t = await e?.();
    return Wc(async () => (await t?.(), e));
  };
}
Vp();
function Vp({ limit: e = 100 } = {}) {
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
    execute: async (l, d) => {
      if (!l) return;
      const f = d === r;
      r = d ?? null;
      const h = f ? Math.max(0, t.length - 1) : t.length, p = await l();
      if (!p) return;
      n = [];
      const g = t[h];
      for (t[h] = Wc(async () => {
        await p?.();
        const m = await g?.();
        return async () => {
          await m?.(), await l?.();
        };
      }); t.length > e; ) t.shift();
    }
  };
}
function F0(e, t) {
  if (typeof e == "function") {
    const n = e(t);
    if (typeof n == "function") return n;
  } else e && (e.current = t);
}
function $p(e) {
  return !e || !ko(e) ? !1 : "ref" in e.props || "ref" in e;
}
function Wp(e) {
  return $p(e) ? { ...e.props }.ref || e.ref : null;
}
function Zp(e, t) {
  const n = { ...e };
  for (const r in t) {
    if (!Kt(t, r) || r === "__proto__") continue;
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
const Zc = { ...Je }, zc = Zc.useId, zp = Zc.useInsertionEffect ?? ((e) => e()), _e = $n ? K1 : ee;
function Gp(e) {
  const [t] = he(e);
  return t;
}
function Wo(e) {
  const t = ne(e);
  return _e(() => {
    t.current = e;
  }), t;
}
function Fe(e) {
  const t = ne(() => {
    throw new Error("Cannot call an event handler while rendering.");
  });
  return zp(() => {
    t.current = e;
  }), ie((...n) => t.current?.(...n), []);
}
function un(...e) {
  return Nt(() => {
    if (e.some(Boolean))
      return (t) => {
        const n = [];
        for (const r of e) {
          if (!r) continue;
          const o = F0(r, t);
          n.push({
            ref: r,
            cleanup: typeof o == "function" ? o : void 0
          });
        }
        if (n.some((r) => r.cleanup))
          return () => {
            for (const { ref: r, cleanup: o } of n) o ? o() : F0(r, null);
          };
      };
  }, e);
}
function Up(e) {
  const [t, n] = he(e);
  return _e(() => {
    if (e || t) return;
    const r = Math.random().toString(36).slice(2, 8);
    n(`id-${r}`);
  }, [e, t]), e || t;
}
function jp(e) {
  const t = zc();
  return e || t;
}
const Kp = zc ? jp : Up;
function Gc(e) {
  return Kp(e);
}
function qp(e, t, n) {
  const r = Gp(n), [o, i] = he(r);
  return ee(() => {
    const a = e && "current" in e ? e.current : e;
    if (!a) return;
    const s = () => {
      const l = a.getAttribute(t);
      i(l ?? r);
    }, c = new MutationObserver(s);
    return c.observe(a, { attributeFilter: [t] }), s(), () => c.disconnect();
  }, [
    e,
    t,
    r
  ]), o;
}
function Uc(e, t) {
  const n = ne(!1);
  ee(() => {
    if (n.current) return e();
    n.current = !0;
  }, t), ee(() => () => {
    n.current = !1;
  }, []);
}
function Yp() {
  return Po(() => [], []);
}
function Pn(e) {
  return Fe(typeof e == "function" ? e : () => e);
}
function Et(e, t, n = []) {
  const r = ie((o) => (e.wrapElement && (o = e.wrapElement(o)), t(o)), [...n, e.wrapElement]);
  return {
    ...e,
    wrapElement: r
  };
}
function Zo(e = !1, t) {
  const [n, r] = he(null);
  return {
    portalRef: un(r, t),
    portalNode: n,
    domReady: !e || n
  };
}
function Xp(e, t, n) {
  const r = e.onLoadedMetadataCapture, o = Nt(() => Object.assign(() => {
  }, r, ...n !== void 0 ? [{ [t]: n }] : []), [
    r,
    t,
    n
  ]);
  return [r?.[t], { onLoadedMetadataCapture: o }];
}
let Ya = !1;
function jc() {
  return ee(() => {
    Ya || (Xe("mousemove", Jp, !0), Xe("mousedown", s0, !0), Xe("mouseup", s0, !0), Xe("keydown", s0, !0), Xe("scroll", s0, !0), Ya = !0);
  }, []), Fe(() => zo);
}
let zo = !1, Xa = 0, Qa = 0;
function Qp(e) {
  const t = e.movementX || e.screenX - Xa, n = e.movementY || e.screenY - Qa;
  return Xa = e.screenX, Qa = e.screenY, t || n || process.env.NODE_ENV === "test";
}
function Jp(e) {
  Qp(e) && (zo = !0);
}
function s0() {
  zo = !1;
}
function Qe(e) {
  const t = Je.forwardRef((n, r) => e(Fo({
    ...n,
    ref: r
  })));
  return t.displayName = e.displayName || e.name, t;
}
function vt(e, t) {
  const { wrapElement: n, render: r, ...o } = t, i = un(t.ref, Wp(r));
  let a;
  if (Je.isValidElement(r)) {
    const s = {
      ...r.props,
      ref: i
    };
    a = Je.cloneElement(r, Zp(o, s));
  } else r ? a = r(o) : a = /* @__PURE__ */ u(e, { ...o });
  return n ? n(a) : a;
}
function yt(e) {
  const t = (n = {}) => e(n);
  return t.displayName = e.name, t;
}
function F2(e = [], t = []) {
  const n = Je.createContext(void 0), r = Je.createContext(void 0), o = () => Je.useContext(n), i = (l = !1) => {
    const d = Je.useContext(r), f = o();
    return l ? d : d || f;
  }, a = () => {
    const l = Je.useContext(r), d = o();
    if (!(l && l === d))
      return d;
  }, s = (l) => e.reduceRight((d, f) => /* @__PURE__ */ u(f, {
    ...l,
    children: d
  }), /* @__PURE__ */ u(n.Provider, { ...l }));
  return {
    context: n,
    scopedContext: r,
    useContext: o,
    useScopedContext: i,
    useProviderContext: a,
    ContextProvider: s,
    ScopedContextProvider: (l) => /* @__PURE__ */ u(s, {
      ...l,
      children: t.reduceRight((d, f) => /* @__PURE__ */ u(f, {
        ...l,
        children: d
      }), /* @__PURE__ */ u(r.Provider, { ...l }))
    })
  };
}
const em = /* @__PURE__ */ Symbol("accessibleWhenDisabled"), Kc = "data-truly-disabled";
function tm(e) {
  return e.getAttribute(Kc) === "true";
}
function qc(e) {
  return e === "ArrowUp" || e === "ArrowRight" || e === "ArrowDown" || e === "ArrowLeft" || e === "Home" || e === "End" || e === "PageUp" || e === "PageDown";
}
const nm = "div", Yc = Vc(), Xc = 1, Qc = 2, Ja = 3, rm = [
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
function om(e) {
  const { tagName: t, readOnly: n, type: r } = e;
  return t === "TEXTAREA" && !n || t === "SELECT" && !n ? !0 : t === "INPUT" && !n ? rm.includes(r) : !!(e.isContentEditable || e.getAttribute("role") === "combobox" && e.dataset.name);
}
function im(e) {
  return e ? e === "button" || e === "summary" || e === "input" || e === "select" || e === "textarea" || e === "a" : !0;
}
function am(e) {
  return e ? e === "button" || e === "input" || e === "select" || e === "textarea" : !0;
}
function sm(e) {
  let t = 0;
  return im(e) && (t |= Xc), am(e) && (t |= Qc), t;
}
function cm(e) {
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
function lm({ focusable: e, trulyDisabled: t, nativeTabbable: n, supportsDisabled: r, safariTabIndex: o, tabIndexProp: i }) {
  return e ? t ? n && !r ? -1 : void 0 : n ? o && i == null ? 0 : i : i ?? 0 : i;
}
function c0(e, t) {
  return Fe((n) => {
    e?.(n), !n.defaultPrevented && t && (n.stopPropagation(), n.preventDefault());
  });
}
let es = !1, V0 = !0;
function um(e) {
  const t = e.target;
  At(t) && !t.hasAttribute("data-focus-visible") && (V0 = !1);
}
function dm(e) {
  if (qc(e.key)) {
    V0 = !0;
    return;
  }
  e.metaKey || e.ctrlKey || e.altKey && (!Yc || e.key !== "Tab") || (V0 = !0);
}
const Go = yt(function({ focusable: t = !0, accessibleWhenDisabled: n, autoFocus: r, onFocusVisible: o, ...i }) {
  const a = ne(null), [s, c] = Xp(i, em, n);
  n ??= s, ee(() => {
    t && (es || (Xe("mousedown", um, !0), Xe("keydown", dm, !0), es = !0));
  }, [t]);
  const l = t && Oc(i), d = l && !n, [f, h] = he(!1), p = ne(!1), g = ne(null), m = Fe((E) => {
    g.current?.(), g.current = null, p.current = !1, E?.removeAttribute("data-focus-visible");
  });
  ee(() => {
    t && !d || (m(a.current), f && h(!1));
  }, [
    t,
    d,
    f,
    m
  ]), ee(() => {
    if (!t || !f) return;
    const E = a.current;
    if (!E || typeof IntersectionObserver > "u") return;
    const B = new IntersectionObserver(() => {
      xt(E) || (p.current = !1, h(!1));
    });
    return B.observe(E), () => B.disconnect();
  }, [t, f]), ee(() => () => g.current?.(), []);
  const v = c0(i.onKeyPressCapture, l), x = c0(i.onMouseDownCapture, l), C = c0(i.onClickCapture, l), y = c0(i.onAuxClickCapture, l), w = (E, B) => {
    if (B && (E.currentTarget = B), !t) return;
    const F = E.currentTarget;
    if (F && Ka(F) && (o?.(E), !E.defaultPrevented)) {
      if (F.dataset.focusVisible = "true", p.current = !0, cm(F)) {
        if (g.current?.(), g.current = null, typeof IntersectionObserver < "u") {
          const z = new IntersectionObserver(() => {
            xt(F) || m(F);
          });
          z.observe(F), g.current = () => z.disconnect();
        }
        return;
      }
      h(!0);
    }
  }, b = i.onKeyDownCapture, I = Fe((E) => {
    if (b?.(E), E.defaultPrevented || !t || f || p.current || (E.metaKey || E.altKey || E.ctrlKey) && !qc(E.key) || !Ga(E)) return;
    const B = E.currentTarget;
    Ua(B, "focusout", () => w(E, B));
  }), D = i.onFocusCapture, Z = Fe((E) => {
    if (D?.(E), E.defaultPrevented || !t) return;
    if (!Ga(E)) {
      h(!1);
      return;
    }
    const B = E.currentTarget, F = () => w(E, B);
    V0 || om(E.target) ? Ua(E.target, "focusout", F) : h(!1);
  }), $ = i.onBlur, V = Fe((E) => {
    $?.(E), t && Kn(E) && (m(E.currentTarget), h(!1));
  }), M = o2(Nc), T = Fe((E) => {
    t && r && E && M && queueMicrotask(() => {
      Ka(E) || xt(E) && E.focus();
    });
  }), [H, _] = he(Ja);
  _e(() => {
    const E = a.current;
    if (!E) return;
    const B = sm(E.tagName.toLowerCase());
    B !== Ja && _(B);
  }, []);
  const k = t && !!(H & Xc), R = t && !!(H & Qc), [L, N] = he(!1);
  Yc && ee(() => {
    if (!t) return;
    const E = a.current;
    if (!E) return;
    const { type: B } = E, F = E.tagName === "INPUT" && (B === "checkbox" || B === "radio");
    N(Ip(E) || F);
  }, [t]);
  const W = i.style, S = Nt(() => d ? {
    pointerEvents: "none",
    ...W
  } : W, [d, W]);
  return i = {
    "data-focus-visible": t && f || void 0,
    "data-autofocus": r || void 0,
    "aria-disabled": l || void 0,
    ...i,
    ...c,
    ref: un(a, T, i.ref),
    style: S,
    tabIndex: lm({
      focusable: t,
      trulyDisabled: d,
      nativeTabbable: k,
      supportsDisabled: R,
      safariTabIndex: L,
      tabIndexProp: i.tabIndex
    }),
    disabled: R && d ? !0 : void 0,
    [Kc]: l ? d : void 0,
    contentEditable: l ? void 0 : i.contentEditable,
    onKeyPressCapture: v,
    onClickCapture: C,
    onAuxClickCapture: y,
    onMouseDownCapture: x,
    onKeyDownCapture: I,
    onFocusCapture: Z,
    onBlur: V
  }, Fo(i);
});
Qe(function(t) {
  const n = Go(t);
  return vt(nm, n);
});
const Uo = F2(), Jc = Uo.useProviderContext, fm = Uo.ContextProvider, hm = Uo.ScopedContextProvider, jo = F2([fm], [hm]), ur = jo.useProviderContext, pm = jo.ContextProvider, Ko = jo.ScopedContextProvider, mm = wn(void 0), gm = wn(void 0);
function c2(e, t) {
  const n = e.__unstableInternals;
  return xn(n, "Invalid store"), n[t];
}
function el(e, t) {
  if (!e) return !0;
  for (const n of e) if (t instanceof Set) {
    if (t.has(n)) return !0;
  } else if (S2(n, t)) return !0;
  return !1;
}
function S2(e, t) {
  return e === t || e !== e && t !== t;
}
function tl(e, t, n, r) {
  let o;
  for (const i of Rc(t))
    S2(t[i], n[i]) || r !== void 0 && el([i], r) || (o ??= { ...e }, o[i] = t[i]);
  return o;
}
const ts = 100;
function vm(e, t, n) {
  if (t)
    for (const r of t) {
      let o = e.get(r);
      o || (o = /* @__PURE__ */ new Set(), e.set(r, o)), o.add(n);
    }
}
function ym(e, t, n) {
  if (e && t)
    for (const r of t) {
      const o = e.get(r);
      o && (o.delete(n), o.size || e.delete(r));
    }
}
function nl(e) {
  const t = /* @__PURE__ */ new Set(), n = e.currentListener;
  if (!n) return t;
  for (const r of e.keyedListeners)
    if (t.add(r), r === n) return t;
  return t.clear(), t.add(n), t;
}
function $0(e) {
  e.notifiedListeners ??= nl(e);
}
function qo(e, t) {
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
function Rr(e, t, n) {
  for (const r of e)
    if (r.group === t && !r.recovering && !(n && !r.keyedListeners.has(n))) {
      $0(r);
      for (const o of r.group.listeners) {
        if (o === r.currentListener) break;
        qo(r, o) && r.notifiedListeners?.add(o);
      }
    }
}
function Cm(e, t, n) {
  for (const r of e)
    r.group === t && (r.recovering || qo(r, n) && ($0(r), r.notifiedListeners?.add(n)));
}
function wm({ fastPathFrames: e, group: t, keys: n, listener: r }) {
  const o = t.listeners.has(r);
  for (const i of e)
    i.group === t && (i.recovering || n.includes(i.updatedKey) && (qo(i, r) ? ($0(i), i.notifiedListeners?.add(r)) : o && ($0(i), i.recoverToLive = !0)));
}
function bm(e, t, n) {
  for (const r of e)
    r.group === t && r.notifiedListeners?.delete(n);
}
function xm({ fastPathFrames: e, group: t, keys: n, listener: r }) {
  for (const o of e)
    o.group === t && (o.recovering || n.includes(o.updatedKey) && o.keyedListeners.add(r));
}
function _m(e, t) {
  if (!e.disposables.size) return;
  const n = e.disposables.get(t);
  n && (e.disposables.delete(t), n());
}
function rl(e, t, n) {
  const r = e.disposables.get(t);
  if (!r) {
    e.disposables.set(t, n);
    return;
  }
  e.disposables.set(t, () => {
    r(), n();
  });
}
function ol(e, t, n, r, o, i) {
  if (e.suspendCounts?.has(t)) return;
  const { disposables: a } = e, s = a.size ? a.get(t) : void 0;
  if (s) {
    a.delete(t);
    const l = n;
    s(), n = o?.() ?? n, n !== l && (r = tl(r, n, l, i) ?? r);
  }
  const c = t(n, r);
  c && rl(e, t, c);
}
function ns({ group: e, getState: t, prevState: n, updatedKey: r, notifiedListeners: o }) {
  const i = e.allKeysListeners;
  for (const a of e.listeners)
    o?.has(a) || !i?.has(a) && !el(e.listenerKeys.get(a), r) || (o?.add(a), ol(e, a, t(), n, t, r));
}
function cn(e, ...t) {
  let n = e, r = n, o = L2, i = !1, a = !1, s = /* @__PURE__ */ new Set();
  const c = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Set(), d = {
    listeners: /* @__PURE__ */ new Set(),
    disposables: /* @__PURE__ */ new Map(),
    listenerKeys: /* @__PURE__ */ new WeakMap()
  }, f = {
    listeners: /* @__PURE__ */ new Set(),
    disposables: /* @__PURE__ */ new Map(),
    listenerKeys: /* @__PURE__ */ new WeakMap()
  }, h = (M) => (l.add(M), () => l.delete(M)), p = () => {
    const M = c.size, T = /* @__PURE__ */ Symbol();
    c.add(T);
    const H = () => {
      c.delete(T) && (c.size || o());
    };
    if (M) return H;
    const _ = Rc(n), k = [];
    for (const N of t) {
      const W = N?.getState?.();
      if (!W) continue;
      const S = _.filter((E) => Kt(W, E));
      if (S.length) {
        if (t.length === 1 || S.length === _.length) {
          for (const E of S) k.push(qt(N, [E], (B) => {
            $(E, B[E], !0);
          }));
          continue;
        }
        k.push(V2(N, S, (E, B) => {
          for (const F of S)
            E[F] !== B[F] && $(F, E[F], !0);
        }));
        for (const E of S) {
          const B = N?.getState?.();
          B && $(E, B[E], !0);
        }
      }
    }
    const R = [];
    for (const N of l) R.push(N());
    const L = t.map(il);
    return o = tt(...k, ...R, ...L), H;
  }, g = (M, T, H) => {
    H !== void 0 && (H ? ym(M.listenersByKey, H, T) : M.allKeysListeners?.delete(T));
  }, m = [], v = (M, T, H = d) => {
    const _ = M ? [...M] : null, k = H.listeners.has(T);
    return k || bm(m, H, T), _ ? wm({
      fastPathFrames: m,
      group: H,
      keys: _,
      listener: T
    }) : (k && Rr(m, H), Cm(m, H, T)), k && (Rr(m, H, T), g(H, T, H.listenerKeys.get(T))), H.listeners.add(T), _ ? (H.listenersByKey ??= /* @__PURE__ */ new Map(), vm(H.listenersByKey, _, T), xm({
      fastPathFrames: m,
      group: H,
      keys: _,
      listener: T
    })) : (H.allKeysListeners ??= /* @__PURE__ */ new Set(), H.allKeysListeners.add(T)), H.listenerKeys.set(T, _), () => {
      const R = H.disposables.get(T);
      H.disposables.delete(T), Rr(m, H, T);
      const L = H.listenerKeys.get(T);
      g(H, T, _), L !== _ && g(H, T, L), H.listenerKeys.delete(T), H.listeners.delete(T), R?.();
    };
  }, x = (M, T) => v(M, T), C = (M, T, H) => {
    const _ = M.listeners.has(T);
    if (_) {
      M.suspendCounts ??= /* @__PURE__ */ new Map();
      const R = M.suspendCounts.get(T) ?? 0;
      M.suspendCounts.set(T, R + 1);
    }
    let k;
    try {
      const R = n;
      _m(M, T), n !== R && (k = tl(H, n, R));
      const L = T(n, k ?? H);
      L && rl(M, T, L);
    } finally {
      if (_) {
        const R = M.suspendCounts, L = R?.get(T);
        L && L > 1 ? R?.set(T, L - 1) : R?.delete(T), R?.size || delete M.suspendCounts;
      }
    }
  }, y = (M, T) => (C(d, T, n), v(M, T)), w = (M, T) => (!f.listeners.size && !a && (r = n), C(f, T, r), v(M, T, f)), b = (M) => cn(xp(n, M), V), I = (M) => cn(bp(n, M), V), D = () => n, Z = (M, T, H) => {
    if (!(H instanceof Set) && !M.allKeysListeners?.size) {
      const _ = M.listenersByKey?.get(H);
      if (!_) return;
      const k = {
        group: M,
        keyedListeners: _,
        updatedKey: H,
        currentListener: null
      };
      m.push(k);
      try {
        for (const R of _) {
          if (k.notifiedListeners?.has(R) || (k.currentListener = R, k.notifiedListeners?.add(R), ol(M, R, n, T, D, H), !M.allKeysListeners?.size && !k.recoverToLive)) continue;
          const L = k.notifiedListeners ?? nl(k);
          k.notifiedListeners = L, k.recovering = !0, ns({
            group: M,
            getState: D,
            prevState: T,
            updatedKey: H,
            notifiedListeners: L
          });
          return;
        }
      } finally {
        m.pop();
      }
      return;
    }
    ns({
      group: M,
      getState: D,
      prevState: T,
      updatedKey: H
    });
  }, $ = (M, T, H = !1) => {
    if (!Kt(n, M)) return;
    const _ = n[M], k = yp(T, () => _);
    if (S2(k, _)) return;
    const R = a;
    a = !0;
    const L = n, N = {
      ...n,
      [M]: k
    };
    n = N;
    let W = !1;
    try {
      if (!H && t.length) {
        for (const S of t)
          if (S?.setState?.(M, k), !S2(n[M], k)) {
            W = !0;
            break;
          }
        if (W) {
          let S = 0;
          for (; S < ts; S += 1) {
            let E = !1;
            for (const B of t) {
              const F = n[M];
              B?.setState?.(M, F), S2(n[M], F) || (E = !0);
            }
            if (!E) break;
          }
          process.env.NODE_ENV !== "production" && S === ts && console.warn("Parent stores did not converge after a superseded fan-out; a parent listener may be rewriting this key in a cycle.");
        }
      }
      if (!W) {
        const S = n === N ? L : {
          ...n,
          [M]: L[M]
        };
        Z(d, S, M);
      }
    } finally {
      a = R;
    }
    if (!f.listeners.size) {
      a || (r = n);
      return;
    }
    s.add(M), !i && (i = !0, queueMicrotask(() => {
      i = !1;
      const S = n, E = s;
      s = /* @__PURE__ */ new Set();
      const B = r;
      Z(f, B, E), r === B && (r = S);
    }));
  }, V = {
    getState: D,
    setState: $,
    __unstableInternals: {
      setup: h,
      init: p,
      subscribe: x,
      sync: y,
      batch: w,
      pick: b,
      omit: I
    }
  };
  return V;
}
function P0(e, ...t) {
  if (e)
    return c2(e, "setup")(...t);
}
function il(e, ...t) {
  if (e)
    return c2(e, "init")(...t);
}
function V2(e, ...t) {
  if (e)
    return c2(e, "subscribe")(...t);
}
function qt(e, ...t) {
  if (e)
    return c2(e, "sync")(...t);
}
function Lm(e, ...t) {
  if (e)
    return c2(e, "batch")(...t);
}
function al(e, ...t) {
  if (e)
    return c2(e, "omit")(...t);
}
function sl(...e) {
  const t = {};
  for (const r of e) {
    const o = r?.getState?.();
    o && Object.assign(t, o);
  }
  const n = cn(t, ...e);
  return Object.assign({}, ...e, n);
}
function cl(e, t) {
  if (process.env.NODE_ENV === "production" || !t) return;
  const n = Object.entries(e).filter(([o, i]) => o.startsWith("default") && i !== void 0).map(([o]) => {
    const i = o.replace("default", "");
    return `${i[0]?.toLowerCase() || ""}${i.slice(1)}`;
  });
  if (!n.length) return;
  const r = t.getState();
  if (n.filter((o) => Kt(r, o)).length)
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
var l0 = { exports: {} }, Or = {};
var rs;
function Sm() {
  if (rs) return Or;
  rs = 1;
  var e = me;
  function t(f, h) {
    return f === h && (f !== 0 || 1 / f === 1 / h) || f !== f && h !== h;
  }
  var n = typeof Object.is == "function" ? Object.is : t, r = e.useState, o = e.useEffect, i = e.useLayoutEffect, a = e.useDebugValue;
  function s(f, h) {
    var p = h(), g = r({ inst: { value: p, getSnapshot: h } }), m = g[0].inst, v = g[1];
    return i(
      function() {
        m.value = p, m.getSnapshot = h, c(m) && v({ inst: m });
      },
      [f, p, h]
    ), o(
      function() {
        return c(m) && v({ inst: m }), f(function() {
          c(m) && v({ inst: m });
        });
      },
      [f]
    ), a(p), p;
  }
  function c(f) {
    var h = f.getSnapshot;
    f = f.value;
    try {
      var p = h();
      return !n(f, p);
    } catch {
      return !0;
    }
  }
  function l(f, h) {
    return h();
  }
  var d = typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u" ? l : s;
  return Or.useSyncExternalStore = e.useSyncExternalStore !== void 0 ? e.useSyncExternalStore : d, Or;
}
var Br = {};
var os;
function Mm() {
  return os || (os = 1, process.env.NODE_ENV !== "production" && (function() {
    function e(p, g) {
      return p === g && (p !== 0 || 1 / p === 1 / g) || p !== p && g !== g;
    }
    function t(p, g) {
      d || o.startTransition === void 0 || (d = !0, console.error(
        "You are using an outdated, pre-release alpha of React 18 that does not support useSyncExternalStore. The use-sync-external-store shim will not work correctly. Upgrade to a newer pre-release."
      ));
      var m = g();
      if (!f) {
        var v = g();
        i(m, v) || (console.error(
          "The result of getSnapshot should be cached to avoid an infinite loop"
        ), f = !0);
      }
      v = a({
        inst: { value: m, getSnapshot: g }
      });
      var x = v[0].inst, C = v[1];
      return c(
        function() {
          x.value = m, x.getSnapshot = g, n(x) && C({ inst: x });
        },
        [p, m, g]
      ), s(
        function() {
          return n(x) && C({ inst: x }), p(function() {
            n(x) && C({ inst: x });
          });
        },
        [p]
      ), l(m), m;
    }
    function n(p) {
      var g = p.getSnapshot;
      p = p.value;
      try {
        var m = g();
        return !i(p, m);
      } catch {
        return !0;
      }
    }
    function r(p, g) {
      return g();
    }
    typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error());
    var o = me, i = typeof Object.is == "function" ? Object.is : e, a = o.useState, s = o.useEffect, c = o.useLayoutEffect, l = o.useDebugValue, d = !1, f = !1, h = typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u" ? r : t;
    Br.useSyncExternalStore = o.useSyncExternalStore !== void 0 ? o.useSyncExternalStore : h, typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error());
  })()), Br;
}
var is;
function Em() {
  return is || (is = 1, process.env.NODE_ENV === "production" ? l0.exports = Sm() : l0.exports = Mm()), l0.exports;
}
var ll = Em();
const W0 = () => () => {
};
function Z0(e) {
  return Array.isArray(e);
}
function po(e, t) {
  return e === t || e !== e && t !== t;
}
function Im(e, t) {
  if (e?.length !== t.length) return !1;
  for (let n = 0; n < e.length; n += 1) {
    const r = e[n];
    if (!po(r, t[n]))
      return !1;
  }
  return !0;
}
function ul(e) {
  const [t, n] = Je.useState(() => e === null ? null : [...e]);
  if (e === null)
    return t !== null && n(null), null;
  if (Im(t, e)) return t;
  const r = [...e];
  return n(r), r;
}
function Re(e, t = _p, n) {
  const r = ul(Z0(t) ? t : typeof t == "function" ? null : [t]), o = Je.useCallback((a) => !e || r?.length === 0 ? W0() : V2(e, r, a), [e, r]), i = () => {
    const a = e?.getState();
    if (Z0(t)) return n?.(a);
    if (typeof t == "function") return t(a);
    if (a && Kt(a, t))
      return a[t];
  };
  return ll.useSyncExternalStore(o, i, i);
}
function Pm(e, t) {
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
function km(e, t, n) {
  const r = Z0(t) ? {} : t, o = Z0(t) ? t : void 0, i = Je.useRef({}), a = ul(Pm(r, o)), s = Je.useCallback((l) => !e || a?.length === 0 ? W0() : V2(e, a, l), [e, a]), c = () => {
    const l = e?.getState();
    let d = !1;
    const f = i.current;
    for (const h in r) {
      const p = r[h];
      if (p === void 0) continue;
      if (typeof p == "function") {
        const m = p(l);
        Object.is(m, f[h]) || (f[h] = m, d = !0);
      }
      if (typeof p == "function") continue;
      const g = l && Kt(l, p) ? l[p] : void 0;
      Object.is(g, f[h]) || (f[h] = g, d = !0);
    }
    return d && (i.current = { ...f }), i.current;
  };
  return ll.useSyncExternalStore(s, c, c);
}
function rn(e, t, n, r) {
  const o = Kt(t, n) ? t[n] : void 0, i = r ? t[r] : void 0, a = !!i, s = Wo({
    value: o,
    setValue: i
  });
  _e(() => {
    if (a)
      return V2(e, [n], (c, l) => {
        const { value: d, setValue: f } = s.current;
        f && (po(c[n], l[n]) || po(c[n], d) || f(c[n]));
      });
  }, [
    e,
    n,
    a,
    s
  ]), _e(() => {
    if (o !== void 0)
      return e.setState(n, o), Lm(e, [n], () => {
        o !== void 0 && e.setState(n, o);
      });
  });
}
function Yo(e, t) {
  const [n, r] = Je.useState(() => e(t));
  _e(() => il(n), [n]);
  const o = Je.useCallback((i) => Re(n, i), [n]);
  return [Je.useMemo(() => ({
    ...n,
    useState: o
  }), [n, o]), Fe(() => {
    r((i) => e({
      ...t,
      ...i.getState()
    }));
  })];
}
const Tm = "div";
function as(e, t) {
  const n = setTimeout(t, e);
  return () => clearTimeout(n);
}
function ss(e) {
  const t = e?.trim() || "0s", n = t.endsWith("ms") ? 1 : 1e3, r = Number.parseFloat(t) * n;
  return Number.isNaN(r) ? 0 : r;
}
function cs(e, t, n) {
  const r = e.split(","), o = t.split(","), i = n.split(",");
  let a = 0;
  for (const [s, c] of r.entries()) {
    if (c.trim() === "none") continue;
    const l = ss(o[s % o.length]), d = ss(i[s % i.length]);
    a = Math.max(a, l + d);
  }
  return a;
}
function Hm(e) {
  const { transitionProperty: t, transitionDuration: n, transitionDelay: r, animationName: o, animationDuration: i, animationDelay: a } = getComputedStyle(e);
  return Math.max(cs(t, r, n), cs(o, a, i));
}
function Xo(e, t, n) {
  return !n && t !== !1 && (!e || !!t);
}
const Qo = yt(function({ store: t, alwaysVisible: n, unstable_otherElementRef: r, ...o }) {
  const i = Jc();
  t = t || i, xn(t, process.env.NODE_ENV !== "production" && "DisclosureContent must receive a `store` prop or be wrapped in a DisclosureProvider component.");
  const a = ne(null), s = Gc(o.id), [c, l] = he(null), { open: d, mounted: f, animated: h, contentElement: p } = km(t, {
    open: "open",
    mounted: "mounted",
    animated: "animated",
    contentElement: "contentElement"
  }), g = Re(t.disclosure, "contentElement"), m = ne(!1);
  _e(() => {
    a.current && t?.setContentElement(a.current);
  }, [t]), _e(() => {
    let y;
    return t?.setState("animated", (w) => (y = w, !0)), () => {
      y !== void 0 && t?.setState("animated", y);
    };
  }, [t]), _e(() => {
    if (!h) {
      d ? m.current && (m.current = !1, l("enter")) : (m.current = !0, l(null));
      return;
    }
    if (!p?.isConnected) {
      l(null);
      return;
    }
    return Lp(() => {
      l(d ? "enter" : f ? "leave" : null);
    });
  }, [
    h,
    p,
    d,
    f
  ]), _e(() => {
    if (!t || !h || !c || !p) return;
    const y = () => t?.setState("animating", !1), w = () => Y1(y);
    if (c === "leave" && d || c === "enter" && !d) return;
    if (typeof h == "number") return as(h, w);
    const b = [p];
    g && b.push(g);
    const I = r?.current;
    I && b.push(I);
    const D = Math.max(...b.map(Hm));
    if (!D) {
      c === "enter" && t.setState("animated", !1), y();
      return;
    }
    return as(Math.max(D - 1e3 / 60, 0), w);
  }, [
    t,
    h,
    p,
    g,
    r,
    d,
    c
  ]), o = Et(o, (y) => /* @__PURE__ */ u(Ko, {
    value: t,
    children: y
  }), [t]);
  const v = Xo(f, o.hidden, n), x = o.style, C = Nt(() => v ? {
    ...x,
    display: "none"
  } : x, [v, x]);
  return o = {
    "data-open": d || void 0,
    "data-enter": c === "enter" || void 0,
    "data-leave": c === "leave" || void 0,
    hidden: v,
    ...o,
    id: s,
    ref: un(s ? t.setContentElement : null, a, o.ref),
    style: C
  }, Fo(o);
}), Dm = Qe(function(t) {
  const n = Qo(t);
  return vt(Tm, n);
});
Qe(function({ unmountOnHide: t, ...n }) {
  const r = Jc(), o = n.store || r;
  return Re(o, ["mounted"], (i) => !t || i?.mounted) === !1 ? null : /* @__PURE__ */ u(Dm, { ...n });
});
const Am = "div", dl = yt(function({ autoFocusOnShow: t = !0, ...n }) {
  return n = Et(n, (r) => /* @__PURE__ */ u(Nc.Provider, {
    value: t,
    children: r
  }), [t]), n;
});
Qe(function(t) {
  const n = dl(t);
  return vt(Am, n);
});
const ls = wn(0);
function Nm({ level: e, children: t }) {
  const n = o2(ls), r = Math.max(Math.min(e || n + 1, 6), 1);
  return /* @__PURE__ */ u(ls.Provider, {
    value: r,
    children: t
  });
}
const Rm = "span";
function fl(e) {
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
const hl = yt(function(t) {
  return t = {
    ...t,
    style: fl(t.style)
  }, t;
});
Qe(function(t) {
  const n = hl(t);
  return vt(Rm, n);
});
const Om = "span", Bm = yt(function(t) {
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
  }, t = hl(t), t;
}), u0 = Qe(function(t) {
  const n = Bm(t);
  return vt(Om, n);
}), us = wn(null), Fm = "div";
function ds(e) {
  const t = Ve(e), { fullscreenElement: n } = t, r = In(e).HTMLElement;
  return r && n instanceof r ? n : t.body;
}
function Vm(e, t) {
  return t ? typeof t == "function" ? t(e) : t : Ve(e).createElement("div");
}
function $m(e = "id") {
  return `${e ? `${e}-` : ""}${Math.random().toString(36).slice(2, 8)}`;
}
function fn(e) {
  queueMicrotask(() => {
    e?.focus();
  });
}
function fs(e, t) {
  return {
    ref: e,
    node: t,
    cleanup: F0(e, t)
  };
}
function hs(e) {
  typeof e.cleanup == "function" ? e.cleanup() : F0(e.ref, null);
}
const pl = yt(function({ preserveTabOrder: t, preserveTabOrderAnchor: n, portalElement: r, portalRef: o, portal: i = !0, ...a }) {
  const s = ne(null), c = un(s, a.ref), l = o2(us), [d, f] = he(null), [h, p] = he(null), g = ne(null), m = ne(null), v = ne(null), x = ne(null), C = Wo(o), y = ne(null);
  return _e(() => {
    const w = s.current;
    if (!w || !i) {
      f(null);
      return;
    }
    const b = Vm(w, r);
    if (!b) {
      f(null);
      return;
    }
    const I = b.isConnected;
    return I || (l || ds(w)).appendChild(b), b.id || (b.id = w.id ? `portal/${w.id}` : $m()), f(b), y.current = fs(C.current, b), () => {
      const D = y.current;
      D && (y.current = null, hs(D)), I || b.remove();
    };
  }, [
    i,
    r,
    l,
    C
  ]), _e(() => {
    const w = y.current;
    w && w.ref !== o && (hs(w), y.current = fs(o, w.node));
  }, [o]), ee(() => {
    if (!d || l || r) return;
    const w = Ve(d), b = () => {
      const I = ds(d);
      d.parentElement !== I && I.appendChild(d);
    };
    return d.isConnected && b(), w.addEventListener("fullscreenchange", b), () => {
      w.removeEventListener("fullscreenchange", b);
    };
  }, [
    d,
    l,
    r
  ]), _e(() => {
    if (!i || !t || !n) return;
    const w = Ve(n).createElement("span");
    return w.style.position = "fixed", n.insertAdjacentElement("afterend", w), p(w), () => {
      w.remove(), p(null);
    };
  }, [
    i,
    t,
    n
  ]), ee(() => {
    if (!d || !t) return;
    let w = 0;
    const b = (I) => {
      if (!Kn(I)) return;
      const D = I.type === "focusin";
      if (cancelAnimationFrame(w), D) return Fp(d);
      w = requestAnimationFrame(() => {
        Bp(d, !0);
      });
    };
    return d.addEventListener("focusin", b, !0), d.addEventListener("focusout", b, !0), () => {
      cancelAnimationFrame(w), d.removeEventListener("focusin", b, !0), d.removeEventListener("focusout", b, !0);
    };
  }, [d, t]), a = Et(a, (w) => {
    if (w = /* @__PURE__ */ u(us.Provider, {
      value: d || l,
      children: w
    }), !i) return w;
    if (!d) return /* @__PURE__ */ u("span", {
      ref: c,
      id: a.id,
      style: { position: "fixed" },
      hidden: !0
    });
    w = /* @__PURE__ */ A(pe, { children: [
      t && /* @__PURE__ */ u(u0, {
        ref: m,
        "data-focus-trap": a.id,
        className: "__focus-trap-inner-before",
        onFocus: (I) => {
          Kn(I, d) ? fn(Nr()) : fn(g.current);
        }
      }),
      w,
      t && /* @__PURE__ */ u(u0, {
        ref: v,
        "data-focus-trap": a.id,
        className: "__focus-trap-inner-after",
        onFocus: (I) => {
          Kn(I, d) ? fn(ja()) : fn(x.current);
        }
      })
    ] }), w = aa(w, d);
    let b = /* @__PURE__ */ A(pe, { children: [
      t && /* @__PURE__ */ u(u0, {
        ref: g,
        "data-focus-trap": a.id,
        className: "__focus-trap-outer-before",
        onFocus: (I) => {
          I.relatedTarget !== x.current && Kn(I, d) ? fn(m.current) : fn(ja());
        }
      }),
      t && /* @__PURE__ */ u("span", {
        "aria-owns": d.id,
        style: { position: "fixed" }
      }),
      t && /* @__PURE__ */ u(u0, {
        ref: x,
        "data-focus-trap": a.id,
        className: "__focus-trap-outer-after",
        onFocus: (I) => {
          if (Kn(I, d)) fn(v.current);
          else {
            const D = Nr();
            if (D === m.current) {
              requestAnimationFrame(() => Nr()?.focus());
              return;
            }
            fn(D);
          }
        }
      })
    ] });
    return h && t && (b = aa(b, h)), /* @__PURE__ */ A(pe, { children: [b, w] });
  }, [
    d,
    l,
    i,
    a.id,
    t,
    h
  ]), a = {
    ...a,
    ref: c
  }, a;
});
Qe(function(t) {
  const n = pl(t);
  return vt(Fm, n);
});
function ml(e, ...t) {
  if (!e) return !1;
  const n = e.getAttribute("data-backdrop");
  return n == null ? !1 : n === "" || n === "true" || !t.length ? !0 : t.some((r) => n === r);
}
const ps = /* @__PURE__ */ new WeakMap();
function Wm(e, t, n) {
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
function $2(e, t, n) {
  let r = ps.get(e);
  r || (r = /* @__PURE__ */ new Map(), ps.set(e, r));
  const o = r.get(t) ?? [], i = {
    cleanup: n(),
    disposed: !1
  };
  return o.length || r.set(t, o), o.push(i), () => {
    o.includes(i) && (i.disposed = !0, Wm(r, t, o));
  };
}
function Jo(e, t, n) {
  return $2(e, t, () => {
    const o = e.getAttribute(t);
    return e.setAttribute(t, n), () => {
      o == null ? e.removeAttribute(t) : e.setAttribute(t, o);
    };
  });
}
function Nn(e, t, n) {
  return $2(e, t, () => {
    const o = t in e, i = e[t];
    return e[t] = n, () => {
      o ? e[t] = i : delete e[t];
    };
  });
}
function k0(e, t) {
  return e ? $2(e, "style", () => {
    const r = e.style.cssText;
    return Object.assign(e.style, t), () => {
      e.style.cssText = r;
    };
  }) : () => {
  };
}
function d0(e, t, n) {
  return e ? $2(e, t, () => {
    const o = e.style.getPropertyValue(t), i = e.style.getPropertyPriority(t);
    return e.style.setProperty(t, n), () => {
      o ? e.style.setProperty(t, o, i) : e.style.removeProperty(t);
    };
  }) : () => {
  };
}
const T0 = /* @__PURE__ */ new WeakMap();
function t2(e = "", t = "outside") {
  return `__ariakit-dialog-${t}${e ? `-${e}` : ""}`;
}
function Zm(e, t = "") {
  return tt(Nn(e, t2(), !0), Nn(e, t2(t), !0));
}
function gl(e, t = "") {
  return tt(Nn(e, t2("", "ancestor"), !0), Nn(e, t2(t, "ancestor"), !0));
}
function zm(e, t) {
  const n = /* @__PURE__ */ new WeakSet();
  T0.set(e, n);
  for (const r of t) r && n.add(r);
  return () => {
    T0.get(e) === n && T0.delete(e);
  };
}
function vl(e, t) {
  const n = T0.get(t);
  if (!n) return !1;
  do {
    if (n.has(e)) return !0;
    if (!e.parentElement) return !1;
    e = e.parentElement;
  } while (!0);
}
function z0(e, t) {
  const n = t2(t, "ancestor");
  if (e[n]) return !0;
  const r = t2(t);
  do {
    if (e[r]) return !0;
    if (!e.parentElement) return !1;
    e = e.parentElement;
  } while (!0);
}
function yl({ cleanups: e, element: t, id: n, ids: r }) {
  ml(t, ...r) || e.push(Zm(t, n));
}
function Cl({ cleanups: e, ancestor: t, element: n, id: r }) {
  n.hasAttribute("data-dialog") && n.id !== r || e.push(gl(t, r));
}
function wl(e) {
  for (let t = e.length - 1; t >= 0; t -= 1) e[t]?.();
}
const Gm = ["SCRIPT", "STYLE"];
function mo(e) {
  return `__ariakit-dialog-snapshot-${e}`;
}
function Um(e, t) {
  const n = Ve(t), r = mo(e);
  if (!n.body[r]) return !0;
  do {
    if (t === n.body) return !1;
    if (t[r]) return !0;
    if (!t.parentElement) return !1;
    t = t.parentElement;
  } while (!0);
}
function jm(e, t, n) {
  return Gm.includes(t.tagName) || !Um(e, t) ? !1 : !n.some((r) => r && ze(t, r));
}
function ei(e, t, n, r) {
  for (let o of t) {
    if (!o?.isConnected) continue;
    const i = t.some((c) => !c || c === o ? !1 : c.contains(o)), a = Ve(o), s = o;
    for (; o.parentElement && o !== a.body; ) {
      if (r?.(o.parentElement, s), !i)
        for (const c of o.parentElement.children) jm(e, c, t) && n(c, s);
      o = o.parentElement;
    }
  }
}
function Km(e, t) {
  const { body: n } = Ve(t[0]), r = [];
  return ei(e, t, (i) => {
    r.push(Nn(i, mo(e), !0));
  }), tt(Nn(n, mo(e), !0), () => {
    for (const i of r) i();
  });
}
function qm(e, t) {
  const n = [], r = t.map((i) => i?.id);
  return ei(e, t, (i) => {
    yl({
      cleanups: n,
      element: i,
      id: e,
      ids: r
    });
  }, (i, a) => {
    Cl({
      cleanups: n,
      ancestor: i,
      element: a,
      id: e
    });
  }), () => {
    wl(n);
  };
}
function bl(e = {}) {
  const t = e.store || e.disclosure ? sl(e.store, al(e.disclosure, ["contentElement", "disclosureElement"])) : void 0;
  cl(e, t);
  const n = t?.getState(), r = et(e.open, n?.open, e.defaultOpen, !1), o = et(e.animated, n?.animated, !1), i = {
    open: r,
    animated: o,
    animating: !!o && r,
    mounted: r,
    contentElement: et(n?.contentElement, null),
    disclosureElement: et(n?.disclosureElement, null)
  }, a = t ? cn(i, t) : cn(i);
  return P0(a, () => qt(a, ["animated", "animating"], (s) => {
    s.animated || a.setState("animating", !1);
  })), P0(a, () => V2(a, ["open"], () => {
    a.getState().animated && a.setState("animating", !0);
  })), P0(a, () => qt(a, ["open", "animating"], (s) => {
    a.setState("mounted", s.open || s.animating);
  })), {
    ...a,
    disclosure: e.disclosure,
    setOpen: (s) => a.setState("open", s),
    show: () => a.setState("open", !0),
    hide: () => a.setState("open", !1),
    toggle: () => a.setState("open", (s) => !s),
    stopAnimation: () => a.setState("animating", !1),
    setContentElement: (s) => a.setState("contentElement", s),
    setDisclosureElement: (s) => a.setState("disclosureElement", s)
  };
}
function xl(e, t, n) {
  return Uc(t, [
    n.store,
    n.disclosure,
    t
  ]), rn(e, n, "open", "setOpen"), rn(e, n, "mounted", "setMounted"), rn(e, n, "animated"), Object.assign(e, { disclosure: n.disclosure });
}
function Ym(e = {}) {
  const [t, n] = Yo(bl, e);
  return xl(t, n, e);
}
const Xm = "div", Qm = [
  "a",
  "button",
  "details",
  "dialog",
  "div",
  "form",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "header",
  "img",
  "input",
  "label",
  "li",
  "nav",
  "ol",
  "p",
  "section",
  "select",
  "span",
  "summary",
  "textarea",
  "ul",
  "svg"
];
yt(function(t) {
  return t;
});
const go = Qe(function(t) {
  return vt(Xm, t);
});
Object.assign(go, Qm.reduce((e, t) => (e[t] = Qe(function(r) {
  return vt(t, r);
}), e), {}));
function Jm({ store: e, backdrop: t, backdropRef: n, alwaysVisible: r, hidden: o }) {
  const i = ne(null), a = Ym({ disclosure: e }), s = Re(e, "contentElement");
  _e(() => {
    const d = i.current, f = s;
    d && f && (d.style.zIndex = getComputedStyle(f).zIndex);
  }, [s]), _e(() => {
    const d = s?.id;
    if (!d) return;
    const f = i.current;
    if (f)
      return gl(f, d);
  }, [s]);
  const c = Qo({
    ref: un(i, n),
    store: a,
    role: "presentation",
    "data-backdrop": s?.id || "",
    alwaysVisible: r,
    ...o != null && { hidden: o },
    style: {
      position: "fixed",
      top: 0,
      right: 0,
      bottom: 0,
      left: 0
    }
  });
  return t ? ko(t) ? /* @__PURE__ */ u(go, {
    ...c,
    render: t
  }) : /* @__PURE__ */ u(go, {
    ...c,
    render: /* @__PURE__ */ u(typeof t != "boolean" ? t : "div", {})
  }) : null;
}
function _l(e = {}) {
  return bl(e);
}
function Ll(e, t, n) {
  return xl(e, t, n);
}
function Sl(e = {}) {
  const [t, n] = Yo(_l, e);
  return Ll(t, n, e);
}
function dr(e, ...t) {
  if (!e) return !1;
  const n = e.getAttribute("data-dialog-hidden-dismiss");
  return n == null ? !1 : n === "" || !t.length ? !0 : t.some((r) => n === r);
}
function Ml() {
  return "inert" in HTMLElement.prototype;
}
function eg(e) {
  return Jo(e, "aria-hidden", "true");
}
function tg(e, ...t) {
  if (!e) return !1;
  const n = e.getAttribute("data-focus-trap");
  return n == null ? !1 : t.length ? n === "" ? !1 : t.some((r) => n === r) : !0;
}
function El(e, t) {
  if (!("style" in e)) return L2;
  if (Ml()) return Nn(e, "inert", !0);
  const n = $o(e, !0).map((r) => {
    if (t?.some((i) => i && ze(i, r))) return L2;
    const o = $2(r, "focus", () => (r.focus = L2, () => {
      delete r.focus;
    }));
    return tt(Jo(r, "tabindex", "-1"), o);
  });
  return tt(...n, eg(e), k0(e, {
    pointerEvents: "none",
    userSelect: "none",
    cursor: "default"
  }));
}
function ng({ cleanups: e, element: t, elements: n, ids: r }) {
  ml(t, ...r) || tg(t, ...r) || dr(t, ...r) || e.push(El(t, n));
}
function rg(e, t, n) {
  t.hasAttribute("role") && (n.some((r) => r && ze(r, t)) || e.push(Jo(t, "role", "none")));
}
function og(e, t) {
  const n = [], r = t.map((i) => i?.id);
  return ei(e, t, (i) => {
    yl({
      cleanups: n,
      element: i,
      id: e,
      ids: r
    }), ng({
      cleanups: n,
      element: i,
      elements: t,
      ids: r
    });
  }, (i, a) => {
    Cl({
      cleanups: n,
      ancestor: i,
      element: a,
      id: e
    }), rg(n, i, t);
  }), () => {
    wl(n);
  };
}
function Il(e) {
  const t = [e];
  for (; ; ) {
    let n;
    try {
      n = In(e).frameElement;
    } catch {
      return t;
    }
    if (!At(n)) return t;
    t.push(n), e = n;
  }
}
function Pl(e, t) {
  const n = e.composedPath().filter(At);
  !n.length && At(e.target) && n.push(e.target);
  const r = n[0];
  if (r)
    for (const i of Il(r).slice(1)) n.includes(i) || n.push(i);
  const o = t?.getRootNode();
  return {
    elements: n,
    rootTarget: o ? n.find((i) => i.getRootNode() === o) || e.target : n[0] || e.target
  };
}
function ig(e, t, n) {
  const r = ne(null);
  return ee(() => {
    if (!e) {
      r.current = null;
      return;
    }
    return Xe("mousedown", (i) => {
      r.current = Pl(i, n);
    }, !0, t);
  }, [
    e,
    t,
    n
  ]), r;
}
function kl(e) {
  const t = Il(e).at(-1);
  return In(t ?? e);
}
function ms(e) {
  return e.isConnected;
}
function ag(e, t) {
  if (!e) return !1;
  if (ze(e, t)) return !0;
  const n = t.getAttribute("aria-activedescendant");
  if (n) {
    const r = Ve(t).getElementById(n);
    if (r) return ze(e, r);
  }
  return !1;
}
function sg(e, t) {
  if (!("clientY" in e)) return !1;
  const n = t.getBoundingClientRect();
  return n.width === 0 || n.height === 0 ? !1 : n.top <= e.clientY && e.clientY <= n.top + n.height && n.left <= e.clientX && e.clientX <= n.left + n.width;
}
function cg(e, t, n) {
  return ze(t, e) || ag(n, e) || e.hasAttribute("data-focus-trap") || dr(e, t.id) ? !0 : vl(e, t);
}
function Tl(e, t, n) {
  return e.elements.some((r) => cg(r, t, n));
}
function Fr({ store: e, type: t, listener: n, capture: r, open: o, contentElement: i, focusedRef: a }) {
  const s = Fe(n);
  ee(() => {
    if (!o) return;
    const c = (d) => {
      const { contentElement: f, disclosureElement: h } = e.getState();
      if (!f) return;
      const p = Pl(d, f), g = p.elements[0], m = p.rootTarget;
      if (!At(m) || g && !ms(g) || !ms(m) || Tl(p, f, h)) return;
      const v = Ve(f);
      if (Ve(m) !== v) {
        s(d);
        return;
      }
      Ve(g ?? m) === v && sg(d, f) || a.current && !z0(m, f.id) || s(d);
    }, l = i ? kl(i) : void 0;
    return Xe(t, c, r, l);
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
function Vr(e, t) {
  return typeof e == "function" ? e(t) : !!e;
}
function lg({ store: e, hideOnInteractOutside: t, domReady: n, interactedOutsideRef: r, focusedStoreRef: o }) {
  const i = Re(e, "open"), a = Re(e, "contentElement"), s = a ? kl(a) : void 0, c = ig(i, s, a), l = ne(!1);
  _e(() => {
    if (!i || !n || !a) return;
    l.current = !1;
    const f = () => {
      l.current = !0, o.current = e;
    };
    return a.addEventListener("focusin", f, !0), () => a.removeEventListener("focusin", f, !0);
  }, [
    i,
    n,
    a,
    e,
    o
  ]);
  const d = {
    store: e,
    capture: !0,
    open: i,
    contentElement: a,
    focusedRef: l
  };
  Fr({
    ...d,
    type: "click",
    listener: (f) => {
      const { contentElement: h, disclosureElement: p } = e.getState(), g = c.current;
      if (!g || !h || Tl(g, h, p)) return;
      const m = g.rootTarget;
      At(m) && (Ve(m) === Ve(h) && !z0(m, h.id) || Vr(t, f) && (r.current = !0, e.hide()));
    }
  }), Fr({
    ...d,
    type: "focusin",
    listener: (f) => {
      const { contentElement: h } = e.getState();
      if (!h || f.target === Ve(h) || !Vr(t, f)) return;
      const p = f.target;
      At(p) && Ve(p) !== Ve(h) && (r.current = !0), e.hide();
    }
  }), Fr({
    ...d,
    type: "contextmenu",
    listener: (f) => {
      Vr(t, f) && (r.current = !0, e.hide());
    }
  });
}
const gs = wn({});
function ug(e) {
  const t = o2(gs), [n, r] = he([]), o = ie((a) => (r((s) => [...s, a]), tt(t.add?.(a), () => {
    r((s) => s.filter((c) => c !== a));
  })), [t]);
  _e(() => qt(e, ["open", "contentElement"], (a) => {
    if (a.open && a.contentElement)
      return t.add?.(e);
  }), [e, t]);
  const i = Nt(() => ({
    store: e,
    add: o
  }), [e, o]);
  return {
    wrapElement: ie((a) => /* @__PURE__ */ u(gs.Provider, {
      value: i,
      children: a
    }), [i]),
    nestedDialogs: n
  };
}
function dg({ attribute: e, contentId: t, contentElement: n, enabled: r }) {
  const [o, i] = Yp(), a = ie(() => {
    if (!r || !n) return !1;
    const { body: s } = Ve(n), c = s.getAttribute(e);
    return !c || c === t;
  }, [
    o,
    r,
    n,
    e,
    t
  ]);
  return _e(() => {
    if (!r || !t || !n) return;
    const { body: s } = Ve(n);
    if (a())
      return s.setAttribute(e, t), () => s.removeAttribute(e);
    const c = new MutationObserver(() => Y1(i));
    return c.observe(s, { attributeFilter: [e] }), () => c.disconnect();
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
const Hl = Fc() && !Hp(), fg = Hl ? ee : _e;
function hg(e) {
  const { CSS: t } = e;
  return !!t?.supports("scrollbar-gutter", "stable");
}
function vs(e) {
  const t = e.getBoundingClientRect().left;
  return Math.round(t) + e.scrollLeft ? "paddingLeft" : "paddingRight";
}
function pg(e, t, n) {
  const r = dg({
    attribute: "data-dialog-prevent-body-scroll",
    contentElement: e,
    contentId: t,
    enabled: n
  });
  fg(() => {
    if (!r() || !e) return;
    const o = Ve(e), i = In(e), { documentElement: a, body: s } = o, c = a.style.getPropertyValue("--scrollbar-width"), l = c ? Number.parseInt(c, 10) : i.innerWidth - a.clientWidth, d = () => {
      const p = i.getComputedStyle(a), g = p.getPropertyValue("scrollbar-gutter"), m = g.includes("stable"), v = (w) => !w || w === "visible", x = !v(p.getPropertyValue("overflow-x")) || !v(p.getPropertyValue("overflow-y")), C = () => tt(d0(a, "overflow-x", "hidden"), d0(a, "overflow-y", "hidden")), y = (w) => x ? tt(w, C()) : w;
      return !m && !l ? y(k0(s, { overflow: "hidden" })) : m || hg(i) ? tt(d0(a, "scrollbar-gutter", m ? g : "stable"), C()) : y(tt(d0(a, "--scrollbar-width", `${l}px`), k0(s, {
        overflow: "hidden",
        [vs(a)]: `${l}px`
      })));
    }, f = () => {
      const { scrollX: p, scrollY: g, visualViewport: m } = i, v = m?.offsetLeft ?? 0, x = m?.offsetTop ?? 0, C = k0(s, {
        position: "fixed",
        overflow: "hidden",
        top: `${-(g - Math.floor(x))}px`,
        left: `${-(p - Math.floor(v))}px`,
        right: "0",
        [vs(a)]: `${l}px`
      });
      return () => {
        C(), process.env.NODE_ENV !== "test" && i.scrollTo({
          left: p,
          top: g,
          behavior: "instant"
        });
      };
    };
    if (Hl) return f();
    const h = d();
    return () => {
      queueMicrotask(h);
    };
  }, [r, e]);
}
const Dl = /* @__PURE__ */ new WeakSet();
function mg(e) {
  Dl.add(e);
}
function gg(e) {
  return Dl.has(e);
}
const vg = "div", yg = Vc(), vo = /* @__PURE__ */ new WeakSet();
function Cg(e) {
  const t = mn(e);
  return !t || e && ze(e, t) || dr(t, e?.id) ? !1 : !!xt(t);
}
function wg(e) {
  let t = e;
  for (; t.shadowRoot; ) {
    const n = t.shadowRoot.activeElement;
    if (!At(n)) break;
    t = n;
  }
  return t;
}
function ys(e, t, n) {
  return ze(t, e) || n && ze(n, e) ? !0 : vl(e, t);
}
function bg(e) {
  const t = e.querySelectorAll("[data-dialog-dismiss]");
  for (const n of t) if (n.closest("[data-dialog]") === e) return !0;
  return !1;
}
function Cs(e, t = !1) {
  if (!e) return null;
  const n = "current" in e ? e.current : e;
  return n ? t ? xt(n) ? n : null : n : null;
}
function xg(e) {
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
    !s || !ze(s, i) || vo.has(s) || r.push(s);
  }
  return r;
}
const Al = yt(function({ store: t, open: n, onClose: r, focusable: o = !0, modal: i = !0, portal: a = i, backdrop: s = i, hideOnEscape: c = !0, hideOnInteractOutside: l = !0, getPersistentElements: d, preventBodyScroll: f = i, autoFocusOnShow: h = !0, autoFocusOnHide: p = !0, initialFocus: g, finalFocus: m, unmountOnHide: v, unstable_treeSnapshotKey: x, ...C }) {
  const y = ur(), w = ne(null), b = ne(null), I = i && a && !C.portalElement, D = Sl({
    store: t || y,
    open: n,
    setOpen(X) {
      if (X) return;
      const fe = w.current;
      if (!fe) return;
      const xe = new Event("close", {
        bubbles: !1,
        cancelable: !0
      });
      r && fe.addEventListener("close", r, { once: !0 }), fe.dispatchEvent(xe), xe.defaultPrevented && D.setOpen(!0);
    }
  }), { portalRef: Z, portalNode: $, domReady: V } = Zo(a, C.portalRef), M = C.preserveTabOrder, T = Re(D, ["mounted"], (X) => M && !i && X.mounted), H = Gc(C.id), _ = Re(D, "open"), k = Re(D, "mounted"), R = Re(D, "contentElement"), L = Xo(k, C.hidden, C.alwaysVisible);
  pg(R, H, f && !L);
  const N = ne(!1), W = ne(null);
  _e(() => qt(D, ["open"], (X) => {
    if (!X.open) {
      W.current = null;
      return;
    }
    N.current = !1, W.current !== D && (W.current = null);
  }), [D]), lg({
    store: D,
    hideOnInteractOutside: l,
    domReady: V,
    interactedOutsideRef: N,
    focusedStoreRef: W
  });
  const { wrapElement: S, nestedDialogs: E } = ug(D);
  C = Et(C, S, [S]);
  const B = ne(null);
  yg && ee(() => {
    if (!V) return;
    const X = w.current;
    if (!X) return;
    const fe = Ve(X), xe = (ue) => {
      B.current = ue.target;
    };
    return fe.addEventListener("mousedown", xe, !0), () => {
      fe.removeEventListener("mousedown", xe, !0);
    };
  }, [V]), _e(() => {
    if (!_ || W.current === D) return;
    const X = w.current;
    if ((() => {
      const { disclosureElement: Me } = D.getState();
      return !(!Me || gg(Me) || !Me.isConnected || X && ze(X, Me));
    })()) return;
    const xe = (Me) => {
      mg(Me), D.setDisclosureElement(Me);
    }, ue = mn(X, { activeDescendant: !0 });
    if (ue) {
      if (ue.tagName === "BODY") {
        const Me = B.current;
        if (B.current = null, !Me?.isConnected || !xt(Me) || X && ze(X, Me)) return;
        xe(Me);
        return;
      }
      X && ze(X, ue) || xe(ue);
    }
  }, [D, _]), ee(() => {
    if (!k || !V) return;
    const X = w.current;
    if (!X) return;
    const fe = In(X), xe = fe.visualViewport || fe, ue = () => {
      const Me = fe.visualViewport?.height ?? fe.innerHeight;
      X.style.setProperty("--dialog-viewport-height", `${Me}px`);
    };
    return ue(), xe.addEventListener("resize", ue), () => {
      xe.removeEventListener("resize", ue);
    };
  }, [k, V]);
  const [F, z] = he(!1);
  _e(() => {
    if (!(i && _ && V) || !R) {
      z(!1);
      return;
    }
    const X = () => {
      z(!bg(R));
    };
    X();
    const { MutationObserver: fe } = In(R), xe = new fe(X);
    return xe.observe(R, {
      childList: !0,
      subtree: !0
    }), () => xe.disconnect();
  }, [
    i,
    _,
    V,
    R
  ]), _e(() => {
    if (!Ml() || _ || !k || !V) return;
    const X = w.current;
    if (X)
      return El(X);
  }, [
    _,
    k,
    V
  ]);
  const q = _ && V, Y = ne(null);
  _e(() => {
    if (!H || !I || !q || !$) {
      Y.current = null;
      return;
    }
    const X = w.current;
    if (!X || !ze($, X)) {
      Y.current = null;
      return;
    }
    return Y.current?.portal !== $ && (Y.current = {
      portal: $,
      peers: xg(X)
    }), vo.add($), () => {
      vo.delete($);
    };
  }, [
    H,
    q,
    I,
    $
  ]), _e(() => {
    if (!H || !q) return;
    const X = w.current;
    return Km(H, [X]);
  }, [
    H,
    q,
    x
  ]);
  const Q = Fe(d);
  _e(() => {
    if (!H || !q) return;
    const { disclosureElement: X } = D.getState(), fe = R ?? w.current;
    if (!fe) return;
    const xe = [
      fe,
      ...Q() || [],
      ...Y.current?.peers || [],
      ...E.map((Me) => Me.getState().contentElement)
    ], ue = zm(fe, xe);
    return i ? tt(ue, og(H, xe)) : tt(ue, qm(H, [X, ...xe]));
  }, [
    H,
    D,
    q,
    R,
    i,
    I,
    Q,
    E,
    x
  ]);
  const j = !!h, re = Pn(h), [te, de] = he(!1);
  ee(() => {
    if (!_ || !j || !V || !R?.isConnected) return;
    const X = Cs(g, !0) || R.querySelector("[data-autofocus=true],[autofocus]") || ho(R, !0, a && T) || R, fe = xt(X);
    re(fe ? X : null) && (de(!0), queueMicrotask(() => {
      const { open: xe, disclosureElement: ue } = D.getState();
      if (!xe) return;
      const Me = mn(R, { frame: !1 }), Ue = Me && wg(Me);
      W.current === D && Me && Ue && xt(Ue) && !ys(Me, R, ue) && !ys(Ue, R, ue) || (xt(X) && X.scrollIntoView({
        block: "nearest",
        inline: "nearest"
      }), X.focus({ preventScroll: !0 }));
    }));
  }, [
    _,
    j,
    V,
    R,
    g,
    a,
    T,
    D,
    re,
    W
  ]);
  const U = !!p, we = Pn(p), [J, We] = he(!1);
  _e(() => {
    if (_)
      return We(!0), () => We(!1);
  }, [_]);
  const le = ie((X, fe = !0) => {
    if (N.current) return;
    const { disclosureElement: xe } = D.getState();
    if (Cg(X)) return;
    let ue = Cs(m) || xe;
    if (ue?.id) {
      const Ue = Ve(ue), Un = `[aria-activedescendant="${ue.id}"]`, m2 = Ue.querySelector(Un);
      m2 && (ue = m2);
    }
    if (ue && !xt(ue)) {
      const Ue = ue.closest("[data-dialog]");
      if (Ue?.id) {
        const Un = Ve(Ue), m2 = `[aria-controls~="${Ue.id}"]`, oa = Un.querySelector(m2);
        oa && (ue = oa);
      }
    }
    const Me = ue && xt(ue);
    if (!Me && fe) {
      requestAnimationFrame(() => le(X, !1));
      return;
    }
    we(Me ? ue : null) && Me && ue?.focus();
  }, [
    D,
    m,
    we
  ]), ve = ne(!1);
  _e(() => {
    if (_ || !J || !U) return;
    const X = w.current;
    ve.current = !0, le(X);
  }, [
    _,
    J,
    V,
    U,
    le
  ]), ee(() => {
    if (!J || !U) return;
    const X = w.current;
    return () => {
      if (ve.current) {
        ve.current = !1;
        return;
      }
      le(X);
    };
  }, [
    J,
    U,
    le
  ]);
  const $e = Pn(c), [Oe] = he(() => /* @__PURE__ */ new WeakMap()), en = C.onKeyDown, Ze = C.onKeyDownCapture, qe = C.onFocusCapture, Bt = Fe((X) => {
    if (qe?.(X), !D.getState().open) return;
    const fe = X.target;
    fo(fe) && ze(X.currentTarget, fe) && (W.current = D);
  }), Ct = Fe((X) => {
    if (X.key !== "Escape" || !X.bubbles) return !1;
    const fe = Oe.get(X);
    if (fe)
      return X.defaultPrevented && !fe.defaultPrevented ? !1 : fe.accepted;
    if (X.defaultPrevented) return !1;
    const xe = w.current;
    if (!k || !xe || z0(xe)) return !1;
    const ue = $e(X);
    return Oe.set(X, {
      accepted: ue,
      defaultPrevented: X.defaultPrevented
    }), ue;
  }), Ge = Fe((X) => {
    const fe = Ct(X);
    return Oe.delete(X), fe ? (D.hide(), !0) : !1;
  }), Lt = Fe((X) => {
    const fe = X.nativeEvent, xe = fe.cancelBubble;
    if (en?.(X), xe) {
      Oe.delete(fe);
      return;
    }
    Ge(fe) && X.stopPropagation();
  }), wt = Fe((X) => {
    const fe = X.nativeEvent, xe = fe.cancelBubble;
    if (Ze?.(X), xe) {
      Oe.delete(fe);
      return;
    }
    (X.isPropagationStopped() || fe.cancelBubble) && Ge(fe);
  });
  ee(() => {
    if (!V || !k) return;
    const X = (ue) => {
      if (ue.key !== "Escape" || !ue.bubbles) return;
      if (ue.cancelBubble) {
        Oe.delete(ue);
        return;
      }
      if (Oe.has(ue)) return;
      const Me = w.current;
      if (!Me) return;
      const Ue = ue.target;
      if (!fo(Ue)) return;
      const { disclosureElement: Un } = D.getState();
      (At(Ue) && Ue.tagName === "BODY" || ze(Me, Ue) || !Un || ze(Un, Ue) || At(Ue) && z0(Ue, Me.id) || At(Ue) && dr(Ue, Me.id)) && Ct(ue) && ue.cancelBubble && Ge(ue);
    }, fe = (ue) => {
      if (Oe.has(ue)) {
        if (ue.cancelBubble) {
          Oe.delete(ue);
          return;
        }
        Ge(ue) && ue.stopPropagation();
      }
    }, xe = R ? In(R) : void 0;
    return tt(Xe("keydown", X, !0, xe), Xe("keydown", fe, !1, xe));
  }, [
    D,
    V,
    k,
    R,
    Ge,
    Ct,
    Oe
  ]), C = Et(C, (X) => /* @__PURE__ */ u(Nm, {
    level: i ? 1 : void 0,
    children: X
  }), [i]);
  const pt = C.hidden, t0 = C.alwaysVisible;
  C = Et(C, (X) => /* @__PURE__ */ A(pe, { children: [F && /* @__PURE__ */ u("button", {
    type: "button",
    tabIndex: -1,
    "data-dialog-hidden-dismiss": H || "",
    style: fl(),
    onClick: D.hide,
    children: "Dismiss popup"
  }), X] }), [
    F,
    H,
    D
  ]), C = Et(C, (X) => /* @__PURE__ */ A(pe, { children: [!!s && /* @__PURE__ */ u(Jm, {
    store: D,
    backdrop: s,
    backdropRef: b,
    hidden: pt,
    alwaysVisible: t0
  }), X] }), [
    D,
    s,
    pt,
    t0
  ]);
  const [K3, q3] = he(), [Y3, X3] = he();
  return C = Et(C, (X) => /* @__PURE__ */ u(Ko, {
    value: D,
    children: /* @__PURE__ */ u(mm.Provider, {
      value: q3,
      children: /* @__PURE__ */ u(gm.Provider, {
        value: X3,
        children: X
      })
    })
  }), [D]), C = {
    "data-dialog": "",
    role: "dialog",
    tabIndex: o ? -1 : void 0,
    "aria-labelledby": C["aria-label"] != null ? void 0 : K3,
    "aria-describedby": Y3,
    ...C,
    "data-dialog-portal": I ? $?.id : void 0,
    id: H,
    ref: un(w, C.ref),
    onFocusCapture: Bt,
    onKeyDown: Lt,
    onKeyDownCapture: wt
  }, C = dl({
    ...C,
    autoFocusOnShow: te
  }), C = Qo({
    store: D,
    ...C,
    unstable_otherElementRef: b
  }), C = Go({
    ...C,
    focusable: o
  }), C = pl({
    portal: a,
    ...C,
    portalRef: Z,
    preserveTabOrder: T
  }), C;
});
function fr(e, t = ur) {
  return Qe(function(r) {
    const o = t(), i = r.store || o;
    return Re(i, ["mounted"], (a) => !r.unmountOnHide || a?.mounted || !!r.open) ? /* @__PURE__ */ u(e, { ...r }) : null;
  });
}
const Nl = fr(Qe(function(t) {
  const n = Al(t);
  return vt(vg, n);
}), ur), _g = Qe(function(t) {
  const n = Sl({ open: t.open });
  return /* @__PURE__ */ u(Nl, {
    ...t,
    store: n
  });
});
Qe(function(t) {
  const n = ur();
  return t.store || n || !t.unmountOnHide ? /* @__PURE__ */ u(Nl, { ...t }) : /* @__PURE__ */ u(_g, { ...t });
});
const W2 = F2([pm], [Ko]);
W2.useContext;
W2.useScopedContext;
const Rl = W2.useProviderContext, Lg = W2.ContextProvider, Ol = W2.ScopedContextProvider;
function Sg(e) {
  return e.split("-")[0];
}
const gn = Math.min, on = Math.max, G0 = Math.round, f0 = Math.floor, an = (e) => ({
  x: e,
  y: e
}), Mg = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function Bl(e, t, n) {
  return on(e, gn(t, n));
}
function vn(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function yn(e) {
  return e.split("-")[0];
}
function l2(e) {
  return e.split("-")[1];
}
function ti(e) {
  return e === "x" ? "y" : "x";
}
function ni(e) {
  return e === "y" ? "height" : "width";
}
function Zt(e) {
  const t = e[0];
  return t === "t" || t === "b" ? "y" : "x";
}
function ri(e) {
  return ti(Zt(e));
}
function Eg(e, t, n) {
  n === void 0 && (n = !1);
  const r = l2(e), o = ri(e), i = ni(o);
  let a = o === "x" ? r === (n ? "end" : "start") ? "right" : "left" : r === "start" ? "bottom" : "top";
  return t.reference[i] > t.floating[i] && (a = U0(a)), [a, U0(a)];
}
function Ig(e) {
  const t = U0(e);
  return [yo(e), t, yo(t)];
}
function yo(e) {
  return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
const ws = ["left", "right"], bs = ["right", "left"], Pg = ["top", "bottom"], kg = ["bottom", "top"];
function Tg(e, t, n) {
  switch (e) {
    case "top":
    case "bottom":
      return n ? t ? bs : ws : t ? ws : bs;
    case "left":
    case "right":
      return t ? Pg : kg;
    default:
      return [];
  }
}
function Hg(e, t, n, r) {
  const o = l2(e);
  let i = Tg(yn(e), n === "start", r);
  return o && (i = i.map((a) => a + "-" + o), t && (i = i.concat(i.map(yo)))), i;
}
function U0(e) {
  const t = yn(e);
  return Mg[t] + e.slice(t.length);
}
function Dg(e) {
  var t, n, r, o;
  return {
    top: (t = e.top) != null ? t : 0,
    right: (n = e.right) != null ? n : 0,
    bottom: (r = e.bottom) != null ? r : 0,
    left: (o = e.left) != null ? o : 0
  };
}
function Fl(e) {
  return typeof e != "number" ? Dg(e) : {
    top: e,
    right: e,
    bottom: e,
    left: e
  };
}
function j0(e) {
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
function xs(e, t, n) {
  let {
    reference: r,
    floating: o
  } = e;
  const i = Zt(t), a = ri(t), s = ni(a), c = yn(t), l = i === "y", d = r.x + r.width / 2 - o.width / 2, f = r.y + r.height / 2 - o.height / 2, h = r[s] / 2 - o[s] / 2;
  let p;
  switch (c) {
    case "top":
      p = {
        x: d,
        y: r.y - o.height
      };
      break;
    case "bottom":
      p = {
        x: d,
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
  const g = l2(t);
  return g && (p[a] += h * (g === "end" ? 1 : -1) * (n && l ? -1 : 1)), p;
}
async function Ag(e, t) {
  var n;
  t === void 0 && (t = {});
  const {
    x: r,
    y: o,
    platform: i,
    rects: a,
    elements: s,
    strategy: c
  } = e, {
    boundary: l = "clippingAncestors",
    rootBoundary: d = "viewport",
    elementContext: f = "floating",
    altBoundary: h = !1,
    padding: p = 0
  } = vn(t, e), g = Fl(p), v = s[h ? f === "floating" ? "reference" : "floating" : f], x = j0(await i.getClippingRect({
    element: (n = await (i.isElement == null ? void 0 : i.isElement(v))) == null || n ? v : v.contextElement || await (i.getDocumentElement == null ? void 0 : i.getDocumentElement(s.floating)),
    boundary: l,
    rootBoundary: d,
    strategy: c
  })), C = f === "floating" ? {
    x: r,
    y: o,
    width: a.floating.width,
    height: a.floating.height
  } : a.reference, y = await (i.getOffsetParent == null ? void 0 : i.getOffsetParent(s.floating)), w = await (i.isElement == null ? void 0 : i.isElement(y)) && await (i.getScale == null ? void 0 : i.getScale(y)) || {
    x: 1,
    y: 1
  }, b = j0(i.convertOffsetParentRelativeRectToViewportRelativeRect ? await i.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: s,
    rect: C,
    offsetParent: y,
    strategy: c
  }) : C);
  return {
    top: (x.top - b.top + g.top) / w.y,
    bottom: (b.bottom - x.bottom + g.bottom) / w.y,
    left: (x.left - b.left + g.left) / w.x,
    right: (b.right - x.right + g.right) / w.x
  };
}
const Ng = 50, Rg = async (e, t, n) => {
  const {
    placement: r = "bottom",
    strategy: o = "absolute",
    middleware: i = [],
    platform: a
  } = n, s = a.detectOverflow ? a : {
    ...a,
    detectOverflow: Ag
  }, c = await (a.isRTL == null ? void 0 : a.isRTL(t));
  let l = await a.getElementRects({
    reference: e,
    floating: t,
    strategy: o
  }), {
    x: d,
    y: f
  } = xs(l, r, c), h = r, p = 0;
  const g = {};
  for (let m = 0; m < i.length; m++) {
    const v = i[m];
    if (!v)
      continue;
    const {
      name: x,
      fn: C
    } = v, {
      x: y,
      y: w,
      data: b,
      reset: I
    } = await C({
      x: d,
      y: f,
      initialPlacement: r,
      placement: h,
      strategy: o,
      middlewareData: g,
      rects: l,
      platform: s,
      elements: {
        reference: e,
        floating: t
      }
    });
    d = y ?? d, f = w ?? f, g[x] = {
      ...g[x],
      ...b
    }, I && p < Ng && (p++, typeof I == "object" && (I.placement && (h = I.placement), I.rects && (l = I.rects === !0 ? await a.getElementRects({
      reference: e,
      floating: t,
      strategy: o
    }) : I.rects), {
      x: d,
      y: f
    } = xs(l, h, c)), m = -1);
  }
  return {
    x: d,
    y: f,
    placement: h,
    strategy: o,
    middlewareData: g
  };
}, Og = (e) => ({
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
      middlewareData: c
    } = t, {
      element: l,
      padding: d = 0
    } = vn(e, t) || {};
    if (l == null)
      return {};
    const f = Fl(d), h = {
      x: n,
      y: r
    }, p = ri(o), g = ni(p), m = await a.getDimensions(l), v = p === "y", x = v ? "top" : "left", C = v ? "bottom" : "right", y = v ? "clientHeight" : "clientWidth", w = i.reference[g] + i.reference[p] - h[p] - i.floating[g], b = h[p] - i.reference[p], I = await (a.getOffsetParent == null ? void 0 : a.getOffsetParent(l));
    let D = I ? I[y] : 0;
    (!D || !await (a.isElement == null ? void 0 : a.isElement(I))) && (D = s.floating[y] || i.floating[g]);
    const Z = w / 2 - b / 2, $ = D / 2 - m[g] / 2 - 1, V = gn(f[x], $), M = gn(f[C], $), T = D - m[g] - M, H = D / 2 - m[g] / 2 + Z, _ = Bl(V, H, T), k = !c.arrow && l2(o) != null && H !== _ && i.reference[g] / 2 - (H < V ? V : M) - m[g] / 2 < 0, R = k ? H < V ? H - V : H - T : 0;
    return {
      [p]: h[p] + R,
      data: {
        [p]: _,
        centerOffset: H - _ - R,
        ...k && {
          alignmentOffset: R
        }
      },
      reset: k
    };
  }
}), Bg = function(e) {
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
        platform: c,
        elements: l
      } = t, {
        mainAxis: d = !0,
        crossAxis: f = !0,
        fallbackPlacements: h,
        fallbackStrategy: p = "bestFit",
        fallbackAxisSideDirection: g = "none",
        flipAlignment: m = !0,
        ...v
      } = vn(e, t);
      if ((n = i.arrow) != null && n.alignmentOffset)
        return {};
      const x = yn(o), C = Zt(s), y = yn(s) === s, w = await (c.isRTL == null ? void 0 : c.isRTL(l.floating)), b = h || (y || !m ? [U0(s)] : Ig(s)), I = g !== "none";
      !h && I && b.push(...Hg(s, m, g, w));
      const D = [s, ...b], Z = await c.detectOverflow(t, v), $ = [];
      let V = ((r = i.flip) == null ? void 0 : r.overflows) || [];
      if (d && $.push(Z[x]), f) {
        const _ = Eg(o, a, w);
        $.push(Z[_[0]], Z[_[1]]);
      }
      if (V = [...V, {
        placement: o,
        overflows: $
      }], !$.every((_) => _ <= 0)) {
        var M, T;
        const _ = (((M = i.flip) == null ? void 0 : M.index) || 0) + 1, k = D[_];
        if (k && (!(f === "alignment" ? C !== Zt(k) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        V.every((N) => Zt(N.placement) === C ? N.overflows[0] > 0 : !0)))
          return {
            data: {
              index: _,
              overflows: V
            },
            reset: {
              placement: k
            }
          };
        let R = (T = V.filter((L) => L.overflows[0] <= 0).sort((L, N) => L.overflows[1] - N.overflows[1])[0]) == null ? void 0 : T.placement;
        if (!R)
          switch (p) {
            case "bestFit": {
              var H;
              const L = (H = V.filter((N) => {
                if (I) {
                  const W = Zt(N.placement);
                  return W === C || // Create a bias to the `y` side axis due to horizontal
                  // reading directions favoring greater width.
                  W === "y";
                }
                return !0;
              }).map((N) => [N.placement, N.overflows.filter((W) => W > 0).reduce((W, S) => W + S, 0)]).sort((N, W) => N[1] - W[1])[0]) == null ? void 0 : H[0];
              L && (R = L);
              break;
            }
            case "initialPlacement":
              R = s;
              break;
          }
        if (o !== R)
          return {
            reset: {
              placement: R
            }
          };
      }
      return {};
    }
  };
}, Vl = /* @__PURE__ */ new Set(["left", "top"]);
async function Fg(e, t) {
  const {
    placement: n,
    platform: r,
    elements: o
  } = e, i = await (r.isRTL == null ? void 0 : r.isRTL(o.floating)), a = yn(n), s = l2(n), c = Zt(n) === "y", l = Vl.has(a) ? -1 : 1, d = i && c ? -1 : 1, f = vn(t, e);
  let {
    mainAxis: h,
    crossAxis: p,
    alignmentAxis: g
  } = typeof f == "number" ? {
    mainAxis: f,
    crossAxis: 0,
    alignmentAxis: null
  } : {
    mainAxis: f.mainAxis || 0,
    crossAxis: f.crossAxis || 0,
    alignmentAxis: f.alignmentAxis
  };
  return s && typeof g == "number" && (p = s === "end" ? g * -1 : g), c ? {
    x: p * d,
    y: h * l
  } : {
    x: h * l,
    y: p * d
  };
}
const Vg = function(e) {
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
      } = t, c = await Fg(t, e);
      return a === ((n = s.offset) == null ? void 0 : n.placement) && (r = s.arrow) != null && r.alignmentOffset ? {} : {
        x: o + c.x,
        y: i + c.y,
        data: {
          ...c,
          placement: a
        }
      };
    }
  };
}, $g = function(e) {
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
        limiter: c = {
          fn: (C) => {
            let {
              x: y,
              y: w
            } = C;
            return {
              x: y,
              y: w
            };
          }
        },
        ...l
      } = vn(e, t), d = {
        x: n,
        y: r
      }, f = await i.detectOverflow(t, l), h = Zt(o), p = ti(h);
      let g = d[p], m = d[h];
      const v = (C, y) => Bl(y + f[C === "y" ? "top" : "left"], y, y - f[C === "y" ? "bottom" : "right"]);
      a && (g = v(p, g)), s && (m = v(h, m));
      const x = c.fn({
        ...t,
        [p]: g,
        [h]: m
      });
      return {
        ...x,
        data: {
          x: x.x - n,
          y: x.y - r,
          enabled: {
            [p]: a,
            [h]: s
          }
        }
      };
    }
  };
}, Wg = function(e) {
  return e === void 0 && (e = {}), {
    options: e,
    fn(t) {
      var n, r;
      const {
        x: o,
        y: i,
        placement: a,
        rects: s,
        middlewareData: c
      } = t, {
        offset: l = 0,
        mainAxis: d = !0,
        crossAxis: f = !0
      } = vn(e, t), h = {
        x: o,
        y: i
      }, p = Zt(a), g = ti(p);
      let m = h[g], v = h[p];
      const x = vn(l, t), C = typeof x == "number" ? {
        mainAxis: x,
        crossAxis: 0
      } : {
        mainAxis: (n = x.mainAxis) != null ? n : 0,
        crossAxis: (r = x.crossAxis) != null ? r : 0
      };
      if (d) {
        const b = g === "y" ? "height" : "width", I = s.reference[g] - s.floating[b] + C.mainAxis, D = s.reference[g] + s.reference[b] - C.mainAxis;
        m < I ? m = I : m > D && (m = D);
      }
      if (f) {
        var y, w;
        const b = g === "y" ? "width" : "height", I = Vl.has(yn(a)), D = s.reference[p] - s.floating[b] + (I && ((y = c.offset) == null ? void 0 : y[p]) || 0) + (I ? 0 : C.crossAxis), Z = s.reference[p] + s.reference[b] + (I ? 0 : ((w = c.offset) == null ? void 0 : w[p]) || 0) - (I ? C.crossAxis : 0);
        v < D ? v = D : v > Z && (v = Z);
      }
      return {
        [g]: m,
        [p]: v
      };
    }
  };
}, Zg = function(e) {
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
      } = vn(e, t), c = await o.detectOverflow(t, s), l = yn(n), d = l2(n), f = Zt(n) === "y", {
        width: h,
        height: p
      } = r.floating;
      let g, m;
      l === "top" || l === "bottom" ? (g = l, m = d === (await (o.isRTL == null ? void 0 : o.isRTL(i.floating)) ? "start" : "end") ? "left" : "right") : (m = l, g = d === "end" ? "top" : "bottom");
      const v = p - c.top - c.bottom, x = h - c.left - c.right, C = gn(p - c[g], v), y = gn(h - c[m], x), w = t.middlewareData.shift, b = !w;
      let I = C, D = y;
      w != null && w.enabled.x && (D = x), w != null && w.enabled.y && (I = v), b && !d && (f ? D = h - 2 * on(c.left, c.right) : I = p - 2 * on(c.top, c.bottom)), await a({
        ...t,
        availableWidth: D,
        availableHeight: I
      });
      const Z = await o.getDimensions(i.floating);
      return h !== Z.width || p !== Z.height ? {
        reset: {
          rects: !0
        }
      } : {};
    }
  };
};
function hr() {
  return typeof window < "u";
}
function u2(e) {
  return $l(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function gt(e) {
  var t;
  return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function dn(e) {
  var t;
  return (t = ($l(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement;
}
function $l(e) {
  return hr() ? e instanceof Node || e instanceof gt(e).Node : !1;
}
function Yt(e) {
  return hr() ? e instanceof Element || e instanceof gt(e).Element : !1;
}
function _n(e) {
  return hr() ? e instanceof HTMLElement || e instanceof gt(e).HTMLElement : !1;
}
function _s(e) {
  return !hr() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof gt(e).ShadowRoot;
}
function pr(e) {
  const {
    overflow: t,
    overflowX: n,
    overflowY: r,
    display: o
  } = Xt(e);
  return /auto|scroll|overlay|hidden|clip/.test(t + r + n) && o !== "inline" && o !== "contents";
}
function zg(e) {
  return /^(table|td|th)$/.test(u2(e));
}
function mr(e) {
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
const Gg = /transform|translate|scale|rotate|perspective|filter/, Ug = /paint|layout|strict|content/, Sn = (e) => !!e && e !== "none";
let $r;
function oi(e) {
  const t = Yt(e) ? Xt(e) : e;
  return Sn(t.transform) || Sn(t.translate) || Sn(t.scale) || Sn(t.rotate) || Sn(t.perspective) || !ii() && (Sn(t.backdropFilter) || Sn(t.filter)) || Gg.test(t.willChange || "") || Ug.test(t.contain || "");
}
function jg(e) {
  let t = Rn(e);
  for (; _n(t) && !H2(t); ) {
    if (oi(t))
      return t;
    if (mr(t))
      return null;
    t = Rn(t);
  }
  return null;
}
function ii() {
  return $r == null && ($r = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), $r;
}
function H2(e) {
  return /^(html|body|#document)$/.test(u2(e));
}
function Xt(e) {
  return gt(e).getComputedStyle(e);
}
function gr(e) {
  return Yt(e) ? {
    scrollLeft: e.scrollLeft,
    scrollTop: e.scrollTop
  } : {
    scrollLeft: e.scrollX,
    scrollTop: e.scrollY
  };
}
function Rn(e) {
  if (u2(e) === "html")
    return e;
  const t = (
    // Step into the shadow DOM of the parent of a slotted node.
    e.assignedSlot || // DOM Element detected.
    e.parentNode || // ShadowRoot detected.
    _s(e) && e.host || // Fallback.
    dn(e)
  );
  return _s(t) ? t.host : t;
}
function Wl(e) {
  const t = Rn(e);
  return H2(t) ? (e.ownerDocument || e).body : _n(t) && pr(t) ? t : Wl(t);
}
function D2(e, t, n) {
  var r;
  t === void 0 && (t = []), n === void 0 && (n = !0);
  const o = Wl(e), i = o === ((r = e.ownerDocument) == null ? void 0 : r.body), a = gt(o);
  if (i) {
    const s = Co(a);
    return t.concat(a, a.visualViewport || [], pr(o) ? o : [], s && n ? D2(s) : []);
  } else
    return t.concat(o, D2(o, [], n));
}
function Co(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
function Zl(e) {
  const t = Xt(e);
  let n = parseFloat(t.width) || 0, r = parseFloat(t.height) || 0;
  const o = _n(e), i = o ? e.offsetWidth : n, a = o ? e.offsetHeight : r, s = G0(n) !== i || G0(r) !== a;
  return s && (n = i, r = a), {
    width: n,
    height: r,
    $: s
  };
}
function ai(e) {
  return Yt(e) ? e : e.contextElement;
}
function Yn(e) {
  const t = ai(e);
  if (!_n(t))
    return an(1);
  const n = t.getBoundingClientRect(), {
    width: r,
    height: o,
    $: i
  } = Zl(t);
  let a = (i ? G0(n.width) : n.width) / r, s = (i ? G0(n.height) : n.height) / o;
  return (!a || !Number.isFinite(a)) && (a = 1), (!s || !Number.isFinite(s)) && (s = 1), {
    x: a,
    y: s
  };
}
const Kg = /* @__PURE__ */ an(0);
function zl(e) {
  const t = gt(e);
  return !ii() || !t.visualViewport ? Kg : {
    x: t.visualViewport.offsetLeft,
    y: t.visualViewport.offsetTop
  };
}
function qg(e, t, n) {
  return t === void 0 && (t = !1), !!n && t && n === gt(e);
}
function On(e, t, n, r) {
  t === void 0 && (t = !1), n === void 0 && (n = !1);
  const o = e.getBoundingClientRect(), i = ai(e);
  let a = an(1);
  t && (r ? Yt(r) && (a = Yn(r)) : a = Yn(e));
  const s = qg(i, n, r) ? zl(i) : an(0);
  let c = (o.left + s.x) / a.x, l = (o.top + s.y) / a.y, d = o.width / a.x, f = o.height / a.y;
  if (i && r) {
    const h = gt(i), p = Yt(r) ? gt(r) : r;
    let g = h, m = Co(g);
    for (; m && p !== g; ) {
      const v = Yn(m), x = m.getBoundingClientRect(), C = Xt(m), y = x.left + (m.clientLeft + parseFloat(C.paddingLeft)) * v.x, w = x.top + (m.clientTop + parseFloat(C.paddingTop)) * v.y;
      c *= v.x, l *= v.y, d *= v.x, f *= v.y, c += y, l += w, g = gt(m), m = Co(g);
    }
  }
  return j0({
    width: d,
    height: f,
    x: c,
    y: l
  });
}
function vr(e, t) {
  const n = gr(e).scrollLeft;
  return t ? t.left + n : On(dn(e)).left + n;
}
function Gl(e, t) {
  const n = e.getBoundingClientRect(), r = n.left + t.scrollLeft - vr(e, n), o = n.top + t.scrollTop;
  return {
    x: r,
    y: o
  };
}
function Yg(e) {
  let {
    elements: t,
    rect: n,
    offsetParent: r,
    strategy: o
  } = e;
  const i = o === "fixed", a = dn(r), s = t ? mr(t.floating) : !1;
  if (r === a || s && i)
    return n;
  let c = {
    scrollLeft: 0,
    scrollTop: 0
  }, l = an(1);
  const d = an(0), f = _n(r);
  if ((f || !i) && ((u2(r) !== "body" || pr(a)) && (c = gr(r)), f)) {
    const p = On(r);
    l = Yn(r), d.x = p.x + r.clientLeft, d.y = p.y + r.clientTop;
  }
  const h = a && !f && !i ? Gl(a, c) : an(0);
  return {
    width: n.width * l.x,
    height: n.height * l.y,
    x: n.x * l.x - c.scrollLeft * l.x + d.x + h.x,
    y: n.y * l.y - c.scrollTop * l.y + d.y + h.y
  };
}
function Xg(e) {
  return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function Qg(e) {
  const t = gr(e), n = e.ownerDocument.body, r = on(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth), o = on(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight);
  let i = -t.scrollLeft + vr(e);
  const a = -t.scrollTop;
  return Xt(n).direction === "rtl" && (i += on(e.clientWidth, n.clientWidth) - r), {
    width: r,
    height: o,
    x: i,
    y: a
  };
}
const Jg = 25;
function ev(e, t, n) {
  n === void 0 && (n = "viewport");
  const r = n === "layoutViewport", o = gt(e), i = dn(e), a = o.visualViewport;
  let s = i.clientWidth, c = i.clientHeight, l = 0, d = 0;
  if (a) {
    const h = !ii() || t === "fixed";
    r ? h || (l = -a.offsetLeft, d = -a.offsetTop) : (s = a.width, c = a.height, h && (l = a.offsetLeft, d = a.offsetTop));
  }
  if (vr(i) <= 0) {
    const h = i.ownerDocument, p = h.body, g = getComputedStyle(p), m = h.compatMode === "CSS1Compat" && parseFloat(g.marginLeft) + parseFloat(g.marginRight) || 0, v = Math.abs(i.clientWidth - p.clientWidth - m), x = getComputedStyle(i).scrollbarGutter === "stable both-edges" ? v / 2 : v;
    x <= Jg && (s -= x);
  }
  return {
    width: s,
    height: c,
    x: l,
    y: d
  };
}
function tv(e, t) {
  const n = On(e, !0, t === "fixed"), r = n.top + e.clientTop, o = n.left + e.clientLeft, i = Yn(e), a = e.clientWidth * i.x, s = e.clientHeight * i.y, c = o * i.x, l = r * i.y;
  return {
    width: a,
    height: s,
    x: c,
    y: l
  };
}
function Ls(e, t, n) {
  let r;
  if (t === "viewport" || t === "layoutViewport")
    r = ev(e, n, t);
  else if (t === "document")
    r = Qg(dn(e));
  else if (Yt(t))
    r = tv(t, n);
  else {
    const o = zl(e);
    r = {
      x: t.x - o.x,
      y: t.y - o.y,
      width: t.width,
      height: t.height
    };
  }
  return j0(r);
}
function nv(e, t) {
  const n = t.get(e);
  if (n)
    return n;
  let r = D2(e, [], !1).filter((s) => Yt(s) && u2(s) !== "body"), o = null;
  const i = Xt(e).position === "fixed";
  let a = i ? Rn(e) : e;
  for (; Yt(a) && !H2(a); ) {
    const s = Xt(a), c = oi(a), l = o ? o.position : i ? "fixed" : "";
    !c && (l === "fixed" || l === "absolute" && s.position === "static") ? r = r.filter((f) => f !== a) : o = s, a = Rn(a);
  }
  return t.set(e, r), r;
}
function rv(e) {
  let {
    element: t,
    boundary: n,
    rootBoundary: r,
    strategy: o
  } = e;
  const a = [...n === "clippingAncestors" ? mr(t) ? [] : nv(t, this._c) : [].concat(n), r], s = Ls(t, a[0], o);
  let c = s.top, l = s.right, d = s.bottom, f = s.left;
  for (let h = 1; h < a.length; h++) {
    const p = Ls(t, a[h], o);
    c = on(p.top, c), l = gn(p.right, l), d = gn(p.bottom, d), f = on(p.left, f);
  }
  return {
    width: l - f,
    height: d - c,
    x: f,
    y: c
  };
}
function ov(e) {
  const {
    width: t,
    height: n
  } = Zl(e);
  return {
    width: t,
    height: n
  };
}
function iv(e, t, n) {
  const r = _n(t), o = dn(t), i = n === "fixed", a = On(e, !0, i, t);
  let s = {
    scrollLeft: 0,
    scrollTop: 0
  };
  const c = an(0);
  if ((r || !i) && ((u2(t) !== "body" || pr(o)) && (s = gr(t)), r)) {
    const h = On(t, !0, i, t);
    c.x = h.x + t.clientLeft, c.y = h.y + t.clientTop;
  }
  !r && o && (c.x = vr(o));
  const l = o && !r && !i ? Gl(o, s) : an(0), d = a.left + s.scrollLeft - c.x - l.x, f = a.top + s.scrollTop - c.y - l.y;
  return {
    x: d,
    y: f,
    width: a.width,
    height: a.height
  };
}
function Wr(e) {
  return Xt(e).position === "static";
}
function Ss(e, t) {
  if (!_n(e) || Xt(e).position === "fixed")
    return null;
  if (t)
    return t(e);
  let n = e.offsetParent;
  return dn(e) === n && (n = n.ownerDocument.body), n;
}
function Ul(e, t) {
  const n = gt(e);
  if (mr(e))
    return n;
  if (!_n(e)) {
    let o = Rn(e);
    for (; o && !H2(o); ) {
      if (Yt(o) && !Wr(o))
        return o;
      o = Rn(o);
    }
    return n;
  }
  let r = Ss(e, t);
  for (; r && zg(r) && Wr(r); )
    r = Ss(r, t);
  return r && H2(r) && Wr(r) && !oi(r) ? n : r || jg(e) || n;
}
const av = async function(e) {
  const t = this.getOffsetParent || Ul, n = this.getDimensions, r = await n(e.floating);
  return {
    reference: iv(e.reference, await t(e.floating), e.strategy),
    floating: {
      x: 0,
      y: 0,
      width: r.width,
      height: r.height
    }
  };
};
function sv(e) {
  return Xt(e).direction === "rtl";
}
const cv = {
  convertOffsetParentRelativeRectToViewportRelativeRect: Yg,
  getDocumentElement: dn,
  getClippingRect: rv,
  getOffsetParent: Ul,
  getElementRects: av,
  getClientRects: Xg,
  getDimensions: ov,
  getScale: Yn,
  isElement: Yt,
  isRTL: sv
};
function jl(e, t) {
  return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function lv(e, t, n) {
  let r = null, o;
  const i = dn(e);
  function a() {
    var d;
    clearTimeout(o), (d = r) == null || d.disconnect(), r = null;
  }
  function s(d, f) {
    d === void 0 && (d = !1), f === void 0 && (f = 1), a();
    const h = e.getBoundingClientRect(), {
      left: p,
      top: g,
      width: m,
      height: v
    } = h;
    if (d || t(), !m || !v)
      return;
    const x = f0(g), C = f0(i.clientWidth - (p + m)), y = f0(i.clientHeight - (g + v)), w = f0(p), I = {
      rootMargin: -x + "px " + -C + "px " + -y + "px " + -w + "px",
      threshold: on(0, gn(1, f)) || 1
    };
    let D = !0;
    function Z($) {
      const V = $[0].intersectionRatio;
      if (!jl(h, e.getBoundingClientRect()))
        return s();
      if (V !== f) {
        if (!D)
          return s();
        V ? s(!1, V) : o = setTimeout(() => {
          s(!1, 1e-7);
        }, 1e3);
      }
      D = !1;
    }
    try {
      r = new IntersectionObserver(Z, {
        ...I,
        // Handle <iframe>s
        root: i.ownerDocument
      });
    } catch {
      r = new IntersectionObserver(Z, I);
    }
    r.observe(e);
  }
  const c = gt(e), l = () => s(n);
  return c.addEventListener("resize", l), s(!0), () => {
    c.removeEventListener("resize", l), a();
  };
}
function uv(e, t, n, r) {
  r === void 0 && (r = {});
  const {
    ancestorScroll: o = !0,
    ancestorResize: i = !0,
    elementResize: a = typeof ResizeObserver == "function",
    layoutShift: s = typeof IntersectionObserver == "function",
    animationFrame: c = !1
  } = r, l = ai(e), d = o || i ? [...l ? D2(l) : [], ...t ? D2(t) : []] : [];
  d.forEach((x) => {
    o && x.addEventListener("scroll", n), i && x.addEventListener("resize", n);
  });
  const f = l && s ? lv(l, n, i) : null;
  let h = -1, p = null;
  a && (p = new ResizeObserver((x) => {
    let [C] = x;
    C && C.target === l && p && t && (p.unobserve(t), cancelAnimationFrame(h), h = requestAnimationFrame(() => {
      var y;
      (y = p) == null || y.observe(t);
    })), n();
  }), l && !c && p.observe(l), t && p.observe(t));
  let g, m = c ? On(e) : null;
  c && v();
  function v() {
    const x = On(e);
    m && !jl(m, x) && n(), m = x, g = requestAnimationFrame(v);
  }
  return n(), () => {
    var x;
    d.forEach((C) => {
      o && C.removeEventListener("scroll", n), i && C.removeEventListener("resize", n);
    }), f?.(), (x = p) == null || x.disconnect(), p = null, c && cancelAnimationFrame(g);
  };
}
const dv = Vg, fv = $g, hv = Bg, pv = Zg, mv = Og, gv = Wg, vv = (e, t, n) => {
  const r = /* @__PURE__ */ new Map(), o = n ?? {}, i = {
    ...cv,
    ...o.platform,
    _c: r
  };
  return Rg(e, t, {
    ...o,
    platform: i
  });
}, yv = "div", w2 = /* @__PURE__ */ new WeakMap();
function Ms(e = 0, t = 0, n = 0, r = 0) {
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
function Cv(e) {
  if (!e) return Ms();
  const { x: t, y: n, width: r, height: o } = e;
  return Ms(t, n, r, o);
}
function wv(e, t) {
  return {
    contextElement: e || void 0,
    getBoundingClientRect: () => {
      const n = e, r = t?.(n);
      return r || !n ? Cv(r) : n.getBoundingClientRect();
    }
  };
}
function bv(e) {
  return /^(?:top|bottom|left|right)(?:-(?:start|end))?$/.test(e);
}
function Es(e) {
  const t = window.devicePixelRatio || 1;
  return Math.round(e * t) / t;
}
function xv(e) {
  return typeof e == "number" ? e : Math.max(e.left ?? 0, e.right ?? 0);
}
function _v(e, t) {
  return dv(({ placement: n }) => {
    const r = (e?.clientHeight || 0) / 2, o = typeof t.gutter == "number" ? t.gutter + r : t.gutter ?? r;
    return {
      crossAxis: n.split("-")[1] ? void 0 : t.shift,
      mainAxis: o,
      alignmentAxis: t.shift
    };
  });
}
function Lv(e) {
  if (e.flip === !1) return;
  const t = typeof e.flip == "string" ? e.flip.split(" ") : void 0;
  return xn(!t || t.every(bv), process.env.NODE_ENV !== "production" && "`flip` expects a spaced-delimited list of placements"), hv({
    padding: e.overflowPadding,
    fallbackPlacements: t
  });
}
function Sv(e) {
  if (!(!e.slide && !e.overlap))
    return fv({
      mainAxis: e.slide,
      crossAxis: e.overlap,
      padding: e.overflowPadding,
      limiter: gv()
    });
}
function Mv(e, t) {
  return pv({
    padding: e.overflowPadding,
    apply({ elements: n, availableWidth: r, availableHeight: o, rects: i }) {
      if (t?.()) return;
      const a = n.floating, s = Math.round(i.reference.width);
      r = Math.floor(r), o = Math.floor(o), a.style.setProperty("--popover-anchor-width", `${s}px`), a.style.setProperty("--popover-available-width", `${r}px`), a.style.setProperty("--popover-available-height", `${o}px`), e.sameWidth && (a.style.width = `${s}px`), e.fitViewport && (a.style.maxWidth = `${r}px`, a.style.maxHeight = `${o}px`);
    }
  });
}
function Ev(e, t) {
  if (e)
    return mv({
      element: e,
      padding: t.arrowPadding
    });
}
const Kl = yt(function({ store: t, modal: n = !1, portal: r = n, preserveTabOrder: o = !0, autoFocusOnShow: i = !0, wrapperProps: a, fixed: s = !1, flip: c = !0, shift: l = 0, slide: d = !0, overlap: f = !1, sameWidth: h = !1, fitViewport: p = !1, gutter: g, arrowPadding: m = 4, overflowPadding: v = 8, getAnchorRect: x, updatePosition: C, ...y }) {
  const w = Rl();
  t = t || w, xn(t, process.env.NODE_ENV !== "production" && "Popover must receive a `store` prop or be wrapped in a PopoverProvider component.");
  const b = Re(t, "arrowElement"), I = Re(t, "anchorElement"), D = o && r && !n, Z = Re(t, D ? ["disclosureElement"] : [], (j) => D ? j.disclosureElement : null), $ = Re(t, "popoverElement"), V = Re(t, "unstable_placing"), M = Re(t, "contentElement"), T = Re(t, "placement"), H = Re(t, "mounted"), _ = Re(t, "rendered"), k = ne(null), R = !V, { portalRef: L, domReady: N } = Zo(r, y.portalRef), W = Fe(x), S = Fe(C), E = !!C, B = typeof v == "number" ? v : v.top ?? 0, F = typeof v == "number" ? v : v.right ?? 0, z = typeof v == "number" ? v : v.bottom ?? 0, q = typeof v == "number" ? v : v.left ?? 0, Y = !H && Xo(H, y.hidden, y.alwaysVisible);
  _e(() => {
    if (H && t?.setState("unstable_placing", !0), !$?.isConnected) return;
    const j = {
      top: B,
      right: F,
      bottom: z,
      left: q
    };
    if ($.style.setProperty("--popover-overflow-padding", `${xv(j)}px`), Y && !E) return;
    const re = wv(I, W);
    let te = !1, de = !1;
    const U = () => !!(te || !$.isConnected), we = async () => {
      if (U() || !H) return;
      b || (k.current = k.current || document.createElement("div"));
      const le = b || k.current, ve = [
        _v(le, {
          gutter: g,
          shift: l
        }),
        Lv({
          flip: c,
          overflowPadding: j
        }),
        Sv({
          slide: d,
          overlap: f,
          overflowPadding: j
        }),
        Ev(le, { arrowPadding: m }),
        Mv({
          sameWidth: h,
          fitViewport: p,
          overflowPadding: j
        }, U)
      ], $e = await vv(re, $, {
        placement: T,
        strategy: s ? "fixed" : "absolute",
        middleware: ve
      });
      if (U()) return;
      t?.setState("currentPlacement", $e.placement);
      const Oe = Es($e.x), en = Es($e.y);
      if (Object.assign($.style, {
        top: "0",
        left: "0",
        transform: `translate3d(${Oe}px,${en}px,0)`
      }), de = !0, le && $e.middlewareData.arrow) {
        const { x: Ze, y: qe } = $e.middlewareData.arrow, Bt = Sg($e.placement), Ct = le.clientWidth / 2, Ge = le.clientHeight / 2, Lt = Ze != null ? Ze + Ct : -Ct, wt = qe != null ? qe + Ge : -Ge;
        $.style.setProperty("--popover-transform-origin", {
          top: `${Lt}px calc(100% + ${Ge}px)`,
          bottom: `${Lt}px ${-Ge}px`,
          left: `calc(100% + ${Ct}px) ${wt}px`,
          right: `${-Ct}px ${wt}px`
        }[Bt]), Object.assign(le.style, {
          left: Ze != null ? `${Ze}px` : "",
          top: qe != null ? `${qe}px` : "",
          right: "",
          bottom: "",
          [Bt]: "100%"
        });
      }
    }, We = uv(re, $, async () => {
      if (!U()) {
        try {
          E ? await S({ updatePosition: we }) : await we();
        } catch (le) {
          throw de && !U() && t?.setState("unstable_placing", !1), le;
        }
        U() || t?.setState("unstable_placing", !1);
      }
    }, { elementResize: typeof ResizeObserver == "function" });
    return () => {
      te = !0, We();
    };
  }, [
    t,
    _,
    $,
    b,
    I,
    T,
    H,
    Y,
    N,
    s,
    c,
    l,
    d,
    f,
    h,
    p,
    g,
    m,
    B,
    F,
    z,
    q,
    W,
    E,
    S
  ]), _e(() => {
    if (!H || !N || !$?.isConnected || !M?.isConnected) return;
    const j = () => {
      $.style.zIndex = getComputedStyle(M).zIndex;
    };
    j();
    let re = requestAnimationFrame(() => {
      re = requestAnimationFrame(j);
    });
    return () => cancelAnimationFrame(re);
  }, [
    H,
    N,
    $,
    M
  ]), _e(() => {
    if (!t) return;
    const j = t;
    w2.set(j, (w2.get(j) ?? 0) + 1);
    const re = qt(j, ["mounted"], (te) => {
      j.setState("unstable_placing", te.mounted);
    });
    return () => {
      re(), w2.set(j, (w2.get(j) ?? 1) - 1), queueMicrotask(() => {
        w2.get(j) || j.setState("unstable_placing", !1);
      });
    };
  }, [t]);
  const Q = s ? "fixed" : "absolute";
  return y = Et(y, (j) => /* @__PURE__ */ u("div", {
    ...a,
    style: {
      position: Q,
      top: 0,
      left: 0,
      width: "max-content",
      ...a?.style
    },
    ref: t?.setPopoverElement,
    children: j
  }), [
    t,
    Q,
    a
  ]), y = Et(y, (j) => /* @__PURE__ */ u(Ol, {
    value: t,
    children: j
  }), [t]), y = {
    "data-placing": V || void 0,
    ...y,
    style: {
      position: "relative",
      ...y.style
    }
  }, y = Al({
    store: t,
    modal: n,
    portal: r,
    preserveTabOrder: o,
    preserveTabOrderAnchor: Z || I,
    autoFocusOnShow: R && i,
    ...y,
    portalRef: L
  }), y;
});
fr(Qe(function(t) {
  const n = Kl(t);
  return vt(yv, n);
}), Rl);
const Z2 = F2([Lg], [Ol]);
Z2.useContext;
Z2.useScopedContext;
const si = Z2.useProviderContext, Iv = Z2.ContextProvider, ql = Z2.ScopedContextProvider;
function Yl(e) {
  return [e.clientX, e.clientY];
}
function Pv(e, t) {
  const [n, r] = e;
  let o = !1;
  const i = t.length;
  for (let a = i, s = 0, c = a - 1; s < a; c = s++) {
    const l = t[s], d = t[c], f = t[c === 0 ? a - 1 : c - 1];
    if (l == null || d == null || f == null) return !1;
    const [h, p] = l, [g, m] = d, [, v] = f, x = (p - m) * (n - h) - (h - g) * (r - p);
    if (m < p) {
      if (r >= m && r < p) {
        if (x === 0) return !0;
        x > 0 && (r === m ? r > v && (o = !o) : o = !o);
      }
    } else if (p < m) {
      if (r > p && r <= m) {
        if (x === 0) return !0;
        x < 0 && (r === m ? r < v && (o = !o) : o = !o);
      }
    } else if (r === p && (n >= g && n <= h || n >= h && n <= g)) return !0;
  }
  return o;
}
function kv(e, t) {
  const { top: n, right: r, bottom: o, left: i } = t, [a, s] = e;
  return [a < i ? "left" : a > r ? "right" : null, s < n ? "top" : s > o ? "bottom" : null];
}
function Tv(e, t) {
  const n = e.getBoundingClientRect(), { top: r, right: o, bottom: i, left: a } = n, [s, c] = kv(t, n), l = [t];
  return s ? (c !== "top" && l.push([s === "left" ? a : o, r]), l.push([s === "left" ? o : a, r]), l.push([s === "left" ? o : a, i]), c !== "bottom" && l.push([s === "left" ? a : o, i])) : c === "top" ? (l.push([a, r]), l.push([a, i]), l.push([o, i]), l.push([o, r])) : (l.push([a, i]), l.push([a, r]), l.push([o, r]), l.push([o, i])), l;
}
const Hv = "div";
function Dv(e, t, n, r) {
  return !!(qa(t) || e.includes(t) || n.some((o) => o && e.includes(o)) || r?.some((o) => qa(o) || e.includes(o)));
}
function Is({ event: e, element: t, enterPointRef: n, disablePointerEvents: r, refreshEnterPoint: o = !1 }) {
  const i = n.current;
  if (!i) return !1;
  const a = Yl(e), s = Tv(t, i);
  return Pv(a, s) ? (o && (n.current = a), r(e) && (e.preventDefault(), e.stopPropagation()), !0) : !1;
}
function Av({ store: e, ...t }) {
  const [n, r] = he(!1), o = Re(e, "mounted");
  ee(() => {
    o || r(!1);
  }, [o]);
  const i = t.onFocus, a = Fe((c) => {
    i?.(c), !c.defaultPrevented && r(!0);
  }), s = ne(null);
  return ee(() => qt(e, ["anchorElement"], (c) => {
    s.current = c.anchorElement;
  }), [e]), t = {
    autoFocusOnHide: n,
    finalFocus: s,
    ...t,
    onFocus: a
  }, t;
}
const Ps = wn(null), Xl = yt(function({ store: t, modal: n = !1, portal: r = n, hideOnEscape: o = !0, hideOnHoverOutside: i = !0, disablePointerEventsOnApproach: a = !!i, ...s }) {
  const c = si();
  t = t || c, xn(t, process.env.NODE_ENV !== "production" && "Hovercard must receive a `store` prop or be wrapped in a HovercardProvider component.");
  const l = ne(null), d = ne([]), f = ne(0), h = ne(null), { portalRef: p, domReady: g } = Zo(r, s.portalRef), m = jc(), v = !!i, x = Pn(i), C = !!a, y = Pn(a), w = Re(t, "open"), b = Re(t, "mounted"), I = ie(() => {
    window.clearTimeout(f.current), f.current = 0;
  }, []);
  ee(() => {
    if (!g || !b || !v && !C) return;
    const M = l.current;
    return M ? tt(Xe("mousemove", (H) => {
      if (!t || !m()) return;
      const { anchorElement: _, disclosureElement: k, hideTimeout: R, timeout: L } = t.getState(), N = H.composedPath(), W = [_, k], S = W.find((E) => E && N.includes(E));
      if (Dv(N, M, W, d.current)) {
        h.current = S ? Yl(H) : null, I();
        return;
      }
      f.current || Is({
        event: H,
        element: M,
        enterPointRef: h,
        disablePointerEvents: y,
        refreshEnterPoint: !0
      }) || x(H) && (f.current = window.setTimeout(() => {
        f.current = 0, t?.hide();
      }, R ?? L));
    }, !0), I) : void 0;
  }, [
    t,
    m,
    g,
    b,
    v,
    C,
    d,
    I,
    y,
    x
  ]), ee(() => {
    if (!g || !b || !C) return;
    const M = (T) => {
      const H = l.current;
      H && Is({
        event: T,
        element: H,
        enterPointRef: h,
        disablePointerEvents: y
      });
    };
    return tt(Xe("mouseenter", M, !0), Xe("mouseover", M, !0), Xe("mouseout", M, !0), Xe("mouseleave", M, !0));
  }, [
    g,
    b,
    C,
    y
  ]), ee(() => {
    g && (w || t?.setAutoFocusOnShow(!1));
  }, [
    t,
    g,
    w
  ]);
  const D = Wo(w);
  ee(() => {
    if (g)
      return () => {
        D.current || t?.setAutoFocusOnShow(!1);
      };
  }, [t, g]);
  const Z = o2(Ps);
  _e(() => {
    if (n || !r || !b || !g) return;
    const M = l.current;
    if (M)
      return Z?.(M);
  }, [
    n,
    r,
    b,
    g,
    Z
  ]);
  const $ = ie((M) => {
    I(), d.current = [...d.current, M];
    const T = Z?.(M);
    return () => {
      I(), d.current = d.current.filter((H) => H !== M), T?.();
    };
  }, [I, Z]);
  s = Et(s, (M) => /* @__PURE__ */ u(ql, {
    value: t,
    children: /* @__PURE__ */ u(Ps.Provider, {
      value: $,
      children: M
    })
  }), [t, $]), s = {
    ...s,
    ref: un(l, s.ref)
  }, s = Av({
    store: t,
    ...s
  });
  const V = Re(t, ["autoFocusOnShow"], (M) => n || M.autoFocusOnShow);
  return s = Kl({
    store: t,
    modal: n,
    portal: r,
    autoFocusOnShow: V,
    ...s,
    portalRef: p,
    hideOnEscape(M) {
      return B0(o, M) ? !1 : (requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          t?.hide();
        });
      }), !0);
    }
  }), s;
});
fr(Qe(function(t) {
  const n = Xl(t);
  return vt(Hv, n);
}), si);
const Ql = F2([Iv], [ql]), ci = Ql.useProviderContext, Nv = Ql.ScopedContextProvider, Rv = "div", Ov = yt(function({ store: t, portal: n = !0, gutter: r = 8, preserveTabOrder: o = !1, hideOnHoverOutside: i = !0, hideOnInteractOutside: a = !0, ...s }) {
  const c = ci();
  return t = t || c, xn(t, process.env.NODE_ENV !== "production" && "Tooltip must receive a `store` prop or be wrapped in a TooltipProvider component."), s = Et(s, (l) => /* @__PURE__ */ u(Nv, {
    value: t,
    children: l
  }), [t]), s = {
    role: Re(t, ["type"], (l) => l.type === "description" ? "tooltip" : "none"),
    ...s
  }, s = Xl({
    ...s,
    store: t,
    portal: n,
    gutter: r,
    preserveTabOrder: o,
    hideOnHoverOutside(l) {
      if (B0(i, l)) return !1;
      const d = t?.getState().anchorElement;
      return d ? !("focusVisible" in d.dataset) : !0;
    },
    hideOnInteractOutside: (l) => {
      if (B0(a, l)) return !1;
      const d = t?.getState().anchorElement;
      return d ? !ze(d, l.target) : !0;
    }
  }), s;
}), Bv = fr(Qe(function(t) {
  const n = Ov(t);
  return vt(Rv, n);
}), ci), Fv = yt(function({ store: t, showOnHover: n = !0, unstable_showOnHoverWhenDisabled: r = !0, setAnchorElement: o = !1, ...i }) {
  const a = Oc(i), s = i.focusable !== !1, c = ne(null), l = ne(0), d = Fe((y) => a && !s ? !0 : tm(y));
  ee(() => () => window.clearTimeout(l.current), []), ee(() => Xe("mouseleave", (w) => {
    const b = c.current;
    b && w.target === b && (window.clearTimeout(l.current), l.current = 0);
  }, !0), []);
  const f = i.onMouseMove, h = Pn(n), p = Pn(r), g = jc(), m = Fe((y) => {
    if (f?.(y), y.defaultPrevented || l.current || !g()) return;
    const w = y.currentTarget;
    if (d(w) || (a || Sp(w)) && !p(y) || !h(y)) return;
    o && t.setAnchorElement(w), t.setDisclosureElement(w);
    const { showTimeout: b, timeout: I } = t.getState(), D = () => {
      l.current = 0, g() && (d(w) || (o && t.setAnchorElement(w), t.show(), queueMicrotask(() => {
        t.setDisclosureElement(w);
      })));
    }, Z = b ?? I;
    Z === 0 ? D() : l.current = window.setTimeout(D, Z);
  }), v = i.onClick, x = Fe((y) => {
    v?.(y), window.clearTimeout(l.current), l.current = 0;
  }), C = ie((y) => {
    if (c.current = y, !o) return;
    const { anchorElement: w } = t.getState();
    w?.isConnected || t.setAnchorElement(y);
  }, [t, o]);
  return i = {
    ...i,
    ref: un(C, i.ref),
    onMouseMove: m,
    onClick: x
  }, i = Go(i), i;
}), Vv = "a", Jl = yt(function({ store: t, showOnHover: n = !0, ...r }) {
  const o = si();
  return t = t || o, xn(t, process.env.NODE_ENV !== "production" && "HovercardAnchor must receive a `store` prop or be wrapped in a HovercardProvider component."), Fv({
    store: t,
    showOnHover: n,
    setAnchorElement: !0,
    ...r
  });
});
Qe(function(t) {
  const n = Jl(t);
  return vt(Vv, n);
});
const $v = "div", En = cn({ activeStore: null }), wo = /* @__PURE__ */ new WeakSet();
function Wv(e) {
  return () => {
    const { activeStore: t } = En.getState();
    t === e && En.setState("activeStore", null);
  };
}
function Zv(e) {
  e && (wo.add(e), e.hide(), queueMicrotask(() => wo.delete(e)));
}
const zv = yt(function({ store: t, showOnHover: n = !0, ...r }) {
  const o = ci();
  t = t || o, xn(t, process.env.NODE_ENV !== "production" && "TooltipAnchor must receive a `store` prop or be wrapped in a TooltipProvider component.");
  const i = ne(!1);
  ee(() => qt(t, ["mounted"], (g) => {
    g.mounted || (i.current = !1);
  }), [t]), ee(() => {
    if (!t) return;
    const g = Wv(t);
    return tt(g, qt(t, ["mounted"], (m) => {
      if (!t) return;
      if (m.mounted) {
        const { activeStore: x } = En.getState();
        if (x !== t) {
          if (wo.has(t)) return;
          Zv(x);
        }
        return En.setState("activeStore", t);
      }
      const v = setTimeout(g, t.getState().skipTimeout);
      return () => clearTimeout(v);
    }));
  }, [t]);
  const a = r.onMouseEnter, s = Fe((g) => {
    a?.(g), i.current = !0;
  }), c = r.onFocusVisible, l = Fe((g) => {
    c?.(g), !g.defaultPrevented && (t?.setAnchorElement(g.currentTarget), t?.show());
  }), d = r.onBlur, f = Fe((g) => {
    if (d?.(g), g.defaultPrevented) return;
    const { activeStore: m } = En.getState();
    i.current = !1, m === t && En.setState("activeStore", null);
  }), h = Re(t, ["type", "contentElement"], (g) => g.type === "label" ? g.contentElement : null);
  qp(h, "id");
  const p = h?.id;
  return r = {
    "aria-labelledby": r["aria-label"] == null ? p : void 0,
    ...r,
    onMouseEnter: s,
    onFocusVisible: l,
    onBlur: f
  }, r = Jl({
    store: t,
    showOnHover(g) {
      if (!i.current || B0(n, g)) return !1;
      const { activeStore: m } = En.getState();
      return m ? (t?.show(), !1) : !0;
    },
    ...r
  }), r;
}), Gv = Qe(function(t) {
  const n = zv(t);
  return vt($v, n);
});
function Uv({ popover: e, ...t } = {}) {
  const n = sl(t.store, al(e, [
    "arrowElement",
    "anchorElement",
    "contentElement",
    "popoverElement",
    "disclosureElement",
    "unstable_placing"
  ]));
  cl(t, n);
  const r = n?.getState(), o = _l({
    ...t,
    store: n
  }), i = et(t.placement, r?.placement, "bottom"), a = {
    ...o.getState(),
    placement: i,
    currentPlacement: i,
    anchorElement: et(r?.anchorElement, null),
    popoverElement: et(r?.popoverElement, null),
    arrowElement: et(r?.arrowElement, null),
    rendered: /* @__PURE__ */ Symbol("rendered"),
    unstable_placing: !1
  }, s = cn(a, o, n);
  let c = a.anchorElement === a.disclosureElement ? a.anchorElement : null;
  return P0(s, () => qt(s, ["anchorElement", "disclosureElement"], (l) => {
    if (l.anchorElement && l.anchorElement !== c) {
      c = null;
      return;
    }
    c = l.disclosureElement, s.setState("anchorElement", c);
  })), {
    ...o,
    ...s,
    setAnchorElement: (l) => s.setState("anchorElement", l),
    setPopoverElement: (l) => s.setState("popoverElement", l),
    setArrowElement: (l) => s.setState("arrowElement", l),
    render: () => s.setState("rendered", /* @__PURE__ */ Symbol("rendered"))
  };
}
function jv(e, t, n) {
  return Uc(t, [n.popover, t]), rn(e, n, "placement"), Ll(e, t, n);
}
function Kv(e = {}) {
  const t = e.store?.getState(), n = Uv({
    ...e,
    placement: et(e.placement, t?.placement, "bottom")
  }), r = et(e.timeout, t?.timeout, 500), o = {
    ...n.getState(),
    timeout: r,
    showTimeout: et(e.showTimeout, t?.showTimeout),
    hideTimeout: et(e.hideTimeout, t?.hideTimeout),
    autoFocusOnShow: et(t?.autoFocusOnShow, !1)
  }, i = cn(o, n, e.store);
  return {
    ...n,
    ...i,
    setAutoFocusOnShow: (a) => i.setState("autoFocusOnShow", a)
  };
}
function qv(e, t, n) {
  return rn(e, n, "timeout"), rn(e, n, "showTimeout"), rn(e, n, "hideTimeout"), jv(e, t, n);
}
function Yv(e = {}) {
  process.env.NODE_ENV !== "production" && e.type === "label" && console.warn("The `type` option on the tooltip store is deprecated.", "Render a visually hidden label or use the `aria-label` or `aria-labelledby` attributes on the anchor element instead.", "See https://ariakit.com/components/tooltip#tooltip-anchors-must-have-accessible-names");
  const t = e.store?.getState(), n = Kv({
    ...e,
    placement: et(e.placement, t?.placement, "top"),
    hideTimeout: et(e.hideTimeout, t?.hideTimeout, 0)
  }), r = {
    ...n.getState(),
    type: et(e.type, t?.type, "description"),
    skipTimeout: et(e.skipTimeout, t?.skipTimeout, 300)
  }, o = cn(r, n, e.store);
  return {
    ...n,
    ...o
  };
}
function Xv(e, t, n) {
  return rn(e, n, "type"), rn(e, n, "skipTimeout"), qv(e, t, n);
}
function Qv(e = {}) {
  const [t, n] = Yo(Yv, e);
  return Xv(t, n, e);
}
const Jv = P(Bv).withConfig({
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
  fontSize: Le({
    sm: "1.3rem",
    xs: "0.8125rem"
  }, n),
  lineHeight: Le({
    sm: "1.5rem",
    xs: "1.25rem"
  }, t),
  "&[data-enter]": {
    opacity: 1
  }
})), Ke = me.forwardRef(({
  children: e,
  limitWidth: t,
  tooltipContent: n,
  caption: r,
  additionalBlock: o,
  monotype: i,
  lineHeight: a = "sm",
  scale: s = "sm",
  paddingScale: c = 2,
  padding: l,
  ...d
}, f) => {
  const h = Qv({
    showTimeout: 0
  }), p = me.useId(), g = d.id || p, m = t ? typeof t == "string" ? t : "500px" : void 0;
  return e == null ? null : n == null ? /* @__PURE__ */ u(pe, { children: e }) : /* @__PURE__ */ A(pe, { children: [
    /* @__PURE__ */ u(Gv, { store: h, render: me.cloneElement(e, {
      // Modern Ariakit tooltips are visual-only by default. Preserve the
      // Reakit description contract without replacing the child's name.
      "aria-describedby": [e.props["aria-describedby"], g].filter(Boolean).join(" ")
    }) }),
    /* @__PURE__ */ u(Jv, { paddingScale: c, padding: l, store: h, ref: f, gutter: 12, ...d, id: g, children: /* @__PURE__ */ u("div", { style: {
      maxWidth: m
    }, children: /* @__PURE__ */ A(Ne, { itemsSpacing: 8, children: [
      /* @__PURE__ */ A(Ne, { children: [
        /* @__PURE__ */ u(sn, { size: 2, variation: "gray", children: r }),
        /* @__PURE__ */ u(O, { size: 3, monotype: i, lineHeight: a, scale: s, children: n })
      ] }),
      o
    ] }) }) })
  ] });
}), z2 = ({
  extendedLine: e,
  hash: t,
  tooltipCaption: n,
  children: r
}) => {
  const o = e?.title != null, i = n || (To(t) ? "Public Key" : "Account hash"), a = o ? e?.title : t, s = o ? e?.caption : i;
  return /* @__PURE__ */ u(Ke, { monotype: !o, tooltipContent: a, caption: s, additionalBlock: o && /* @__PURE__ */ A(Ne, { children: [
    /* @__PURE__ */ u(sn, { size: 1, variation: "gray", children: i }),
    /* @__PURE__ */ u(O, { scale: "xs", lineHeight: "xs", size: 3, monotype: !0, children: t })
  ] }), scale: "xs", lineHeight: "xs", children: r });
}, ey = P(cr).withConfig({
  displayName: "address__StyledTruncateBox",
  componentId: "sc-yrlbi9-0"
})(() => ({
  height: "20px"
})), ty = P(O).withConfig({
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
})), ks = ({
  navigateToPath: e,
  csprName: t,
  hash: n,
  hashLength: r,
  align: o,
  minified: i,
  hashFontSize: a
}) => {
  if (!e || e === "") {
    const c = t || n || "", l = t && r === He.TINY ? Ac(t, 24) : t, d = n ? Pt(n, r) : null;
    return /* @__PURE__ */ A(G, { itemsSpacing: 4, align: o, children: [
      /* @__PURE__ */ u(O, { size: 3, scale: a, lineHeight: "xs", monotype: !t, children: l || d }),
      /* @__PURE__ */ u(sr, { value: c, minified: i })
    ] });
  }
  return /* @__PURE__ */ u(ty, { size: 3, scale: a, monotype: !t, children: /* @__PURE__ */ u(lo, { href: e, hash: n, csprName: t && co(t, He.TINY), hashLength: r, minified: i, align: o }) });
}, Wn = me.forwardRef(function(t, n) {
  const {
    hash: r,
    csprName: o,
    logo: i,
    name: a,
    loading: s,
    hashLength: c,
    minifiedCopyNotification: l,
    navigateToPath: d,
    tooltipCaption: f,
    hashFontSize: h,
    nameTruncateSize: p = 5,
    avatarSize: g = "default",
    horizonalAlign: m = "center",
    itemsSpacing: v = 12
  } = t;
  if (s || !r)
    return /* @__PURE__ */ u(G, { align: "center", itemsSpacing: v, children: /* @__PURE__ */ u(_t, { hash: r, loading: s, size: g }) });
  if (r === "00")
    return /* @__PURE__ */ A(G, { align: "center", itemsSpacing: v, children: [
      /* @__PURE__ */ u(_t, { hash: r, loading: s, size: g }),
      /* @__PURE__ */ A(Ne, { children: [
        /* @__PURE__ */ u(O, { size: 2, monotype: !0, lineHeight: "xs", children: r }),
        /* @__PURE__ */ u(O, { size: 3, variation: "darkGray", noWrap: !0, children: "System" })
      ] })
    ] });
  const x = f || (To(r) ? "Public Key" : "Account hash");
  return /* @__PURE__ */ A(G, { ref: n, align: m, itemsSpacing: v, children: [
    i ? /* @__PURE__ */ u(_t, { src: i, loading: s, size: g, alt: "Account logo" }) : /* @__PURE__ */ u(_t, { hash: r, loading: s, size: g }),
    /* @__PURE__ */ u(z2, { extendedLine: {
      title: o,
      caption: "CSPR.name"
    }, tooltipCaption: x, hash: r, children: /* @__PURE__ */ u(Ne, { children: a ? /* @__PURE__ */ A(pe, { children: [
      /* @__PURE__ */ u(ks, { hashFontSize: h, navigateToPath: d, hash: r, csprName: o && co(o, He.TINY), hashLength: c, minified: l, align: m }),
      /* @__PURE__ */ u(G, { itemsSpacing: 6, align: m, children: /* @__PURE__ */ u(ey, { size: p, children: /* @__PURE__ */ u(O, { scale: "xs", lineHeight: "xs", size: 3, variation: "darkGray", noWrap: !0, children: a }) }) })
    ] }) : /* @__PURE__ */ u(ks, { hashFontSize: h, navigateToPath: d, hash: r, csprName: o && co(o, He.TINY), hashLength: c, minified: l, align: m }) }) })
  ] });
});
Wn.displayName = "Address";
const G2 = P.button.withConfig({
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
  fontWeight: Le({
    24: e.typography.fontWeight.medium,
    36: e.typography.fontWeight.medium,
    40: e.typography.fontWeight.semiBold
  }, n),
  fontSize: Le({
    24: "0.688rem",
    36: "0.875rem",
    40: "0.875rem"
  }, n),
  minHeight: Le({
    24: 24,
    36: 36,
    40: 40
  }, n),
  lineHeight: Le({
    sm: "1.5rem",
    xs: "1.25rem"
  }, o),
  padding: Le({
    24: "2px 10px",
    36: "8px 25px",
    40: "10px 30px"
  }, n),
  width: Le({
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
})), eu = P(G2).withConfig({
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
})), ny = P(G2).withConfig({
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
})), ry = P(G2).withConfig({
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
})), oy = P(G2).withConfig({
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
})), iy = P(G2).withConfig({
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
})), ay = {
  primaryBlue: eu,
  primaryRed: ny,
  secondaryBlue: ry,
  secondaryRed: oy,
  utility: iy
}, n2 = me.forwardRef(function({
  color: t = "primaryBlue",
  ...n
}, r) {
  const o = ay[t] || eu;
  return /* @__PURE__ */ u(o, { ref: r, color: t, "aria-disabled": !!n.disabled, tabIndex: 0, ...n });
}), sy = P(a2).withConfig({
  displayName: "label__StyledText",
  componentId: "sc-1nad54u-0"
})(({
  theme: e,
  size: t = 2,
  transform: n = "unset",
  lineHeight: r = "sm"
}) => ({
  fontWeight: Le({
    1: e.typography.fontWeight.bold,
    2: e.typography.fontWeight.medium
  }, t),
  lineHeight: Le({
    sm: "1.5rem",
    xs: "1.25rem",
    xxs: "0.75rem"
  }, r),
  fontSize: "0.625rem",
  textTransform: n
}));
function cy(e) {
  return /* @__PURE__ */ u(sy, { ...e });
}
const ly = (e, t) => ({
  green: e.styleguideColors.fillGreen,
  violet: e.styleguideColors.fillVioletGradient,
  blue: e.colorSpecialCase.blueBanner2,
  gray: e.styleguideColors.contentQuaternary,
  fillBlueGradient: e.styleguideColors.fillBlueGradient,
  lightBlue: e.styleguideColors.contentLightBlue
})[t] || t, uy = P.div.withConfig({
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
  background: ly(e, t),
  borderRadius: "40px",
  minHeight: "17px",
  padding: "0 6px 1px 6px"
})), dy = P.div.withConfig({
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
})), M2 = me.forwardRef((e, t) => /* @__PURE__ */ u(uy, { ref: t, bgColor: e.variation || "green", textColor: e.textColor, children: /* @__PURE__ */ u(cy, { size: 2, capitalize: e.capitalize || !0, lineHeight: e.lineHeight || "sm", children: /* @__PURE__ */ u(dy, { children: e.label }) }) })), Ts = {
  blue: "contentBlue",
  gray: "contentTertiary"
}, fy = P(ge).withConfig({
  displayName: "copy-hash__SuccessIconWrapper",
  componentId: "sc-1gbsp0v-0"
})(({
  theme: e
}) => ({
  color: e.styleguideColors.contentGreen
})), hy = P(ge).withConfig({
  displayName: "copy-hash__StyledSvgIcon",
  componentId: "sc-1gbsp0v-1"
})(({
  theme: e,
  variation: t = "blue"
}) => e.withMedia({
  color: e.styleguideColors[Ts[t]],
  path: {
    fill: e.styleguideColors[Ts[t]]
  }
})), tu = ({
  value: e,
  label: t = "Copy Public Key",
  copiedLabel: n = "Copied!",
  variation: r,
  styles: o,
  minified: i = !1
}) => {
  const [a, s] = he(!1);
  return /* @__PURE__ */ u(G, { style: o, align: "center", onClick: () => {
    sc(e), s(!0), setTimeout(() => s(!1), 3e3);
  }, children: a ? /* @__PURE__ */ A(G, { align: "center", children: [
    /* @__PURE__ */ u(fy, { src: or, marginRight: !0 }),
    !i && /* @__PURE__ */ u(O, { size: 3, variation: "green", children: n })
  ] }) : /* @__PURE__ */ A(G, { align: "center", children: [
    /* @__PURE__ */ u(hy, { src: rc, marginRight: !0, variation: r }),
    !i && /* @__PURE__ */ u(O, { size: 3, variation: "black", children: t })
  ] }) });
}, py = P(a2).withConfig({
  displayName: "subtitle-text__StyledText",
  componentId: "sc-66nqe4-0"
})(({
  theme: e,
  size: t,
  scale: n = "md",
  monotype: r = !1
}) => ({
  fontWeight: r ? e.typography.fontWeight.regular : Le({
    1: e.typography.fontWeight.semiBold,
    2: e.typography.fontWeight.regular,
    3: e.typography.fontWeight.light
  }, t),
  fontSize: Le({
    lg: "1.5rem",
    md: "1.25rem"
  }, n),
  lineHeight: "2rem",
  "&:where(h1, h2, h3, h4, h5, h6)": {
    margin: 0
  }
})), U2 = me.forwardRef((e, t) => /* @__PURE__ */ u(py, { ref: t, ...e })), my = P(G).withConfig({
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
var nu = /* @__PURE__ */ ((e) => (e.default = "default", e.small = "small", e))(nu || {});
const gy = ({
  checkboxFontSize: e,
  ...t
}) => e === "small" ? /* @__PURE__ */ u(O, { size: 3, lineHeight: "xs", ...t }) : /* @__PURE__ */ u(U2, { size: 2, ...t });
function vy({
  checked: e,
  onChange: t,
  label: n,
  disabled: r,
  customCheckedColor: o,
  customUncheckedColor: i,
  checkboxFontSize: a = "default"
  /* default */
}) {
  const s = (l) => {
    t && t(l);
  };
  return /* @__PURE__ */ A(my, { itemsSpacing: 8, align: "center", checked: e, disabled: r, onClick: s, onKeyDown: (l) => {
    l.key === "Enter" && s(l);
  }, customCheckedColor: o, customUncheckedColor: i, role: "checkbox", "aria-checked": e, "aria-disabled": r, "aria-label": e ? "Checked" : "Not checked", tabIndex: 0, children: [
    /* @__PURE__ */ u(ge, { src: e ? r ? Rd : Od : Bd }),
    /* @__PURE__ */ u(gy, { checkboxFontSize: a, children: n })
  ] });
}
var yy = /* @__PURE__ */ ((e) => (e[e.small = 1] = "small", e[e.default = 2] = "default", e))(yy || {});
const Cy = {
  1: "darkGray",
  2: "black"
}, wy = P(a2).withConfig({
  displayName: "circular-indicator__StyledText",
  componentId: "sc-4hrntg-0"
})(({
  theme: e,
  size: t = 3,
  textSize: n
}) => ({
  fontWeight: Le({
    1: e.typography.fontWeight.semiBold,
    2: e.typography.fontWeight.medium,
    3: e.typography.fontWeight.regular
  }, t),
  fontSize: Le({
    1: "0.813rem",
    2: "0.875rem"
  }, n),
  lineHeight: "1.25rem"
})), h0 = [{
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
}], by = (e) => {
  if (e < 95)
    return `#${h0[0].color}`;
  const r = (e - 95) / 5, o = h0.find((h) => r <= h.limit), i = o.color;
  if (o.id === h0.length)
    return `#${i}`;
  const a = h0.find((h) => h.id === o.id + 1).color, s = (h) => h.toString(16).padStart(2, "0"), c = Math.ceil(parseInt(i.substring(0, 2), 16) * r + parseInt(a.substring(0, 2), 16) * (1 - r)), l = Math.ceil(parseInt(i.substring(2, 4), 16) * r + parseInt(a.substring(2, 4), 16) * (1 - r)), d = Math.ceil(parseInt(i.substring(4, 6), 16) * r + parseInt(a.substring(4, 6), 16) * (1 - r));
  return `#${s(c) + s(l) + s(d)}`;
};
function oM({
  size: e,
  progress: t,
  textSize: n,
  title: r
}) {
  const {
    stroke: o,
    radius: i
  } = Le({
    medium: {
      stroke: 4,
      radius: 12
    }
  }, e);
  (t == null || t < 0 || t > 100) && (t = 0);
  const a = i - o / 2, s = a * 2 * Math.PI, c = s - t / 100 * s, l = t.toPrecision(3), d = by(t);
  return /* @__PURE__ */ A(G, { align: "center", tag: "span", children: [
    /* @__PURE__ */ A("svg", { height: i * 2, width: i * 2, children: [
      /* @__PURE__ */ u("title", { children: r }),
      /* @__PURE__ */ u("circle", { stroke: d, fill: "transparent", strokeWidth: o, strokeDasharray: s + " " + s, style: {
        strokeDashoffset: c,
        transition: "stroke-dashoffset 0.35s",
        transform: "rotate(-90deg)",
        transformOrigin: "50% 50%"
      }, r: a, cx: i, cy: i })
    ] }),
    /* @__PURE__ */ A(wy, { size: 3, style: {
      marginLeft: 8
    }, textSize: n, variation: Cy[n], children: [
      l,
      "%"
    ] })
  ] });
}
function ht(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
    if (t.indexOf(r) !== -1) continue;
    n[r] = e[r];
  }
  return n;
}
function ae() {
  return ae = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t];
      for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
    }
    return e;
  }, ae.apply(null, arguments);
}
function bo(e, t) {
  return bo = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(n, r) {
    return n.__proto__ = r, n;
  }, bo(e, t);
}
function xy(e, t) {
  e.prototype = Object.create(t.prototype), e.prototype.constructor = e, bo(e, t);
}
var p0 = { exports: {} }, m0 = { exports: {} }, Ee = {};
var Hs;
function _y() {
  if (Hs) return Ee;
  Hs = 1;
  var e = typeof Symbol == "function" && Symbol.for, t = e ? /* @__PURE__ */ Symbol.for("react.element") : 60103, n = e ? /* @__PURE__ */ Symbol.for("react.portal") : 60106, r = e ? /* @__PURE__ */ Symbol.for("react.fragment") : 60107, o = e ? /* @__PURE__ */ Symbol.for("react.strict_mode") : 60108, i = e ? /* @__PURE__ */ Symbol.for("react.profiler") : 60114, a = e ? /* @__PURE__ */ Symbol.for("react.provider") : 60109, s = e ? /* @__PURE__ */ Symbol.for("react.context") : 60110, c = e ? /* @__PURE__ */ Symbol.for("react.async_mode") : 60111, l = e ? /* @__PURE__ */ Symbol.for("react.concurrent_mode") : 60111, d = e ? /* @__PURE__ */ Symbol.for("react.forward_ref") : 60112, f = e ? /* @__PURE__ */ Symbol.for("react.suspense") : 60113, h = e ? /* @__PURE__ */ Symbol.for("react.suspense_list") : 60120, p = e ? /* @__PURE__ */ Symbol.for("react.memo") : 60115, g = e ? /* @__PURE__ */ Symbol.for("react.lazy") : 60116, m = e ? /* @__PURE__ */ Symbol.for("react.block") : 60121, v = e ? /* @__PURE__ */ Symbol.for("react.fundamental") : 60117, x = e ? /* @__PURE__ */ Symbol.for("react.responder") : 60118, C = e ? /* @__PURE__ */ Symbol.for("react.scope") : 60119;
  function y(b) {
    if (typeof b == "object" && b !== null) {
      var I = b.$$typeof;
      switch (I) {
        case t:
          switch (b = b.type, b) {
            case c:
            case l:
            case r:
            case i:
            case o:
            case f:
              return b;
            default:
              switch (b = b && b.$$typeof, b) {
                case s:
                case d:
                case g:
                case p:
                case a:
                  return b;
                default:
                  return I;
              }
          }
        case n:
          return I;
      }
    }
  }
  function w(b) {
    return y(b) === l;
  }
  return Ee.AsyncMode = c, Ee.ConcurrentMode = l, Ee.ContextConsumer = s, Ee.ContextProvider = a, Ee.Element = t, Ee.ForwardRef = d, Ee.Fragment = r, Ee.Lazy = g, Ee.Memo = p, Ee.Portal = n, Ee.Profiler = i, Ee.StrictMode = o, Ee.Suspense = f, Ee.isAsyncMode = function(b) {
    return w(b) || y(b) === c;
  }, Ee.isConcurrentMode = w, Ee.isContextConsumer = function(b) {
    return y(b) === s;
  }, Ee.isContextProvider = function(b) {
    return y(b) === a;
  }, Ee.isElement = function(b) {
    return typeof b == "object" && b !== null && b.$$typeof === t;
  }, Ee.isForwardRef = function(b) {
    return y(b) === d;
  }, Ee.isFragment = function(b) {
    return y(b) === r;
  }, Ee.isLazy = function(b) {
    return y(b) === g;
  }, Ee.isMemo = function(b) {
    return y(b) === p;
  }, Ee.isPortal = function(b) {
    return y(b) === n;
  }, Ee.isProfiler = function(b) {
    return y(b) === i;
  }, Ee.isStrictMode = function(b) {
    return y(b) === o;
  }, Ee.isSuspense = function(b) {
    return y(b) === f;
  }, Ee.isValidElementType = function(b) {
    return typeof b == "string" || typeof b == "function" || b === r || b === l || b === i || b === o || b === f || b === h || typeof b == "object" && b !== null && (b.$$typeof === g || b.$$typeof === p || b.$$typeof === a || b.$$typeof === s || b.$$typeof === d || b.$$typeof === v || b.$$typeof === x || b.$$typeof === C || b.$$typeof === m);
  }, Ee.typeOf = y, Ee;
}
var Ie = {};
var Ds;
function Ly() {
  return Ds || (Ds = 1, process.env.NODE_ENV !== "production" && (function() {
    var e = typeof Symbol == "function" && Symbol.for, t = e ? /* @__PURE__ */ Symbol.for("react.element") : 60103, n = e ? /* @__PURE__ */ Symbol.for("react.portal") : 60106, r = e ? /* @__PURE__ */ Symbol.for("react.fragment") : 60107, o = e ? /* @__PURE__ */ Symbol.for("react.strict_mode") : 60108, i = e ? /* @__PURE__ */ Symbol.for("react.profiler") : 60114, a = e ? /* @__PURE__ */ Symbol.for("react.provider") : 60109, s = e ? /* @__PURE__ */ Symbol.for("react.context") : 60110, c = e ? /* @__PURE__ */ Symbol.for("react.async_mode") : 60111, l = e ? /* @__PURE__ */ Symbol.for("react.concurrent_mode") : 60111, d = e ? /* @__PURE__ */ Symbol.for("react.forward_ref") : 60112, f = e ? /* @__PURE__ */ Symbol.for("react.suspense") : 60113, h = e ? /* @__PURE__ */ Symbol.for("react.suspense_list") : 60120, p = e ? /* @__PURE__ */ Symbol.for("react.memo") : 60115, g = e ? /* @__PURE__ */ Symbol.for("react.lazy") : 60116, m = e ? /* @__PURE__ */ Symbol.for("react.block") : 60121, v = e ? /* @__PURE__ */ Symbol.for("react.fundamental") : 60117, x = e ? /* @__PURE__ */ Symbol.for("react.responder") : 60118, C = e ? /* @__PURE__ */ Symbol.for("react.scope") : 60119;
    function y(U) {
      return typeof U == "string" || typeof U == "function" || // Note: its typeof might be other than 'symbol' or 'number' if it's a polyfill.
      U === r || U === l || U === i || U === o || U === f || U === h || typeof U == "object" && U !== null && (U.$$typeof === g || U.$$typeof === p || U.$$typeof === a || U.$$typeof === s || U.$$typeof === d || U.$$typeof === v || U.$$typeof === x || U.$$typeof === C || U.$$typeof === m);
    }
    function w(U) {
      if (typeof U == "object" && U !== null) {
        var we = U.$$typeof;
        switch (we) {
          case t:
            var J = U.type;
            switch (J) {
              case c:
              case l:
              case r:
              case i:
              case o:
              case f:
                return J;
              default:
                var We = J && J.$$typeof;
                switch (We) {
                  case s:
                  case d:
                  case g:
                  case p:
                  case a:
                    return We;
                  default:
                    return we;
                }
            }
          case n:
            return we;
        }
      }
    }
    var b = c, I = l, D = s, Z = a, $ = t, V = d, M = r, T = g, H = p, _ = n, k = i, R = o, L = f, N = !1;
    function W(U) {
      return N || (N = !0, console.warn("The ReactIs.isAsyncMode() alias has been deprecated, and will be removed in React 17+. Update your code to use ReactIs.isConcurrentMode() instead. It has the exact same API.")), S(U) || w(U) === c;
    }
    function S(U) {
      return w(U) === l;
    }
    function E(U) {
      return w(U) === s;
    }
    function B(U) {
      return w(U) === a;
    }
    function F(U) {
      return typeof U == "object" && U !== null && U.$$typeof === t;
    }
    function z(U) {
      return w(U) === d;
    }
    function q(U) {
      return w(U) === r;
    }
    function Y(U) {
      return w(U) === g;
    }
    function Q(U) {
      return w(U) === p;
    }
    function j(U) {
      return w(U) === n;
    }
    function re(U) {
      return w(U) === i;
    }
    function te(U) {
      return w(U) === o;
    }
    function de(U) {
      return w(U) === f;
    }
    Ie.AsyncMode = b, Ie.ConcurrentMode = I, Ie.ContextConsumer = D, Ie.ContextProvider = Z, Ie.Element = $, Ie.ForwardRef = V, Ie.Fragment = M, Ie.Lazy = T, Ie.Memo = H, Ie.Portal = _, Ie.Profiler = k, Ie.StrictMode = R, Ie.Suspense = L, Ie.isAsyncMode = W, Ie.isConcurrentMode = S, Ie.isContextConsumer = E, Ie.isContextProvider = B, Ie.isElement = F, Ie.isForwardRef = z, Ie.isFragment = q, Ie.isLazy = Y, Ie.isMemo = Q, Ie.isPortal = j, Ie.isProfiler = re, Ie.isStrictMode = te, Ie.isSuspense = de, Ie.isValidElementType = y, Ie.typeOf = w;
  })()), Ie;
}
var As;
function ru() {
  return As || (As = 1, process.env.NODE_ENV === "production" ? m0.exports = _y() : m0.exports = Ly()), m0.exports;
}
var Zr, Ns;
function Sy() {
  if (Ns) return Zr;
  Ns = 1;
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
      var c = Object.getOwnPropertyNames(a).map(function(d) {
        return a[d];
      });
      if (c.join("") !== "0123456789")
        return !1;
      var l = {};
      return "abcdefghijklmnopqrst".split("").forEach(function(d) {
        l[d] = d;
      }), Object.keys(Object.assign({}, l)).join("") === "abcdefghijklmnopqrst";
    } catch {
      return !1;
    }
  }
  return Zr = o() ? Object.assign : function(i, a) {
    for (var s, c = r(i), l, d = 1; d < arguments.length; d++) {
      s = Object(arguments[d]);
      for (var f in s)
        t.call(s, f) && (c[f] = s[f]);
      if (e) {
        l = e(s);
        for (var h = 0; h < l.length; h++)
          n.call(s, l[h]) && (c[l[h]] = s[l[h]]);
      }
    }
    return c;
  }, Zr;
}
var zr, Rs;
function li() {
  if (Rs) return zr;
  Rs = 1;
  var e = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED";
  return zr = e, zr;
}
var Gr, Os;
function ou() {
  return Os || (Os = 1, Gr = Function.call.bind(Object.prototype.hasOwnProperty)), Gr;
}
var Ur, Bs;
function My() {
  if (Bs) return Ur;
  Bs = 1;
  var e = function() {
  };
  if (process.env.NODE_ENV !== "production") {
    var t = /* @__PURE__ */ li(), n = {}, r = /* @__PURE__ */ ou();
    e = function(i) {
      var a = "Warning: " + i;
      typeof console < "u" && console.error(a);
      try {
        throw new Error(a);
      } catch {
      }
    };
  }
  function o(i, a, s, c, l) {
    if (process.env.NODE_ENV !== "production") {
      for (var d in i)
        if (r(i, d)) {
          var f;
          try {
            if (typeof i[d] != "function") {
              var h = Error(
                (c || "React class") + ": " + s + " type `" + d + "` is invalid; it must be a function, usually from the `prop-types` package, but received `" + typeof i[d] + "`.This often happens because of typos such as `PropTypes.function` instead of `PropTypes.func`."
              );
              throw h.name = "Invariant Violation", h;
            }
            f = i[d](a, d, c, s, null, t);
          } catch (g) {
            f = g;
          }
          if (f && !(f instanceof Error) && e(
            (c || "React class") + ": type specification of " + s + " `" + d + "` is invalid; the type checker function must return `null` or an `Error` but returned a " + typeof f + ". You may have forgotten to pass an argument to the type checker creator (arrayOf, instanceOf, objectOf, oneOf, oneOfType, and shape all require an argument)."
          ), f instanceof Error && !(f.message in n)) {
            n[f.message] = !0;
            var p = l ? l() : "";
            e(
              "Failed " + s + " type: " + f.message + (p ?? "")
            );
          }
        }
    }
  }
  return o.resetWarningCache = function() {
    process.env.NODE_ENV !== "production" && (n = {});
  }, Ur = o, Ur;
}
var jr, Fs;
function Ey() {
  if (Fs) return jr;
  Fs = 1;
  var e = ru(), t = Sy(), n = /* @__PURE__ */ li(), r = /* @__PURE__ */ ou(), o = /* @__PURE__ */ My(), i = function() {
  };
  process.env.NODE_ENV !== "production" && (i = function(s) {
    var c = "Warning: " + s;
    typeof console < "u" && console.error(c);
    try {
      throw new Error(c);
    } catch {
    }
  });
  function a() {
    return null;
  }
  return jr = function(s, c) {
    var l = typeof Symbol == "function" && Symbol.iterator, d = "@@iterator";
    function f(S) {
      var E = S && (l && S[l] || S[d]);
      if (typeof E == "function")
        return E;
    }
    var h = "<<anonymous>>", p = {
      array: x("array"),
      bigint: x("bigint"),
      bool: x("boolean"),
      func: x("function"),
      number: x("number"),
      object: x("object"),
      string: x("string"),
      symbol: x("symbol"),
      any: C(),
      arrayOf: y,
      element: w(),
      elementType: b(),
      instanceOf: I,
      node: V(),
      objectOf: Z,
      oneOf: D,
      oneOfType: $,
      shape: T,
      exact: H
    };
    function g(S, E) {
      return S === E ? S !== 0 || 1 / S === 1 / E : S !== S && E !== E;
    }
    function m(S, E) {
      this.message = S, this.data = E && typeof E == "object" ? E : {}, this.stack = "";
    }
    m.prototype = Error.prototype;
    function v(S) {
      if (process.env.NODE_ENV !== "production")
        var E = {}, B = 0;
      function F(q, Y, Q, j, re, te, de) {
        if (j = j || h, te = te || Q, de !== n) {
          if (c) {
            var U = new Error(
              "Calling PropTypes validators directly is not supported by the `prop-types` package. Use `PropTypes.checkPropTypes()` to call them. Read more at http://fb.me/use-check-prop-types"
            );
            throw U.name = "Invariant Violation", U;
          } else if (process.env.NODE_ENV !== "production" && typeof console < "u") {
            var we = j + ":" + Q;
            !E[we] && // Avoid spamming the console because they are often not actionable except for lib authors
            B < 3 && (i(
              "You are manually calling a React.PropTypes validation function for the `" + te + "` prop on `" + j + "`. This is deprecated and will throw in the standalone `prop-types` package. You may be seeing this warning due to a third-party PropTypes library. See https://fb.me/react-warning-dont-call-proptypes for details."
            ), E[we] = !0, B++);
          }
        }
        return Y[Q] == null ? q ? Y[Q] === null ? new m("The " + re + " `" + te + "` is marked as required " + ("in `" + j + "`, but its value is `null`.")) : new m("The " + re + " `" + te + "` is marked as required in " + ("`" + j + "`, but its value is `undefined`.")) : null : S(Y, Q, j, re, te);
      }
      var z = F.bind(null, !1);
      return z.isRequired = F.bind(null, !0), z;
    }
    function x(S) {
      function E(B, F, z, q, Y, Q) {
        var j = B[F], re = R(j);
        if (re !== S) {
          var te = L(j);
          return new m(
            "Invalid " + q + " `" + Y + "` of type " + ("`" + te + "` supplied to `" + z + "`, expected ") + ("`" + S + "`."),
            { expectedType: S }
          );
        }
        return null;
      }
      return v(E);
    }
    function C() {
      return v(a);
    }
    function y(S) {
      function E(B, F, z, q, Y) {
        if (typeof S != "function")
          return new m("Property `" + Y + "` of component `" + z + "` has invalid PropType notation inside arrayOf.");
        var Q = B[F];
        if (!Array.isArray(Q)) {
          var j = R(Q);
          return new m("Invalid " + q + " `" + Y + "` of type " + ("`" + j + "` supplied to `" + z + "`, expected an array."));
        }
        for (var re = 0; re < Q.length; re++) {
          var te = S(Q, re, z, q, Y + "[" + re + "]", n);
          if (te instanceof Error)
            return te;
        }
        return null;
      }
      return v(E);
    }
    function w() {
      function S(E, B, F, z, q) {
        var Y = E[B];
        if (!s(Y)) {
          var Q = R(Y);
          return new m("Invalid " + z + " `" + q + "` of type " + ("`" + Q + "` supplied to `" + F + "`, expected a single ReactElement."));
        }
        return null;
      }
      return v(S);
    }
    function b() {
      function S(E, B, F, z, q) {
        var Y = E[B];
        if (!e.isValidElementType(Y)) {
          var Q = R(Y);
          return new m("Invalid " + z + " `" + q + "` of type " + ("`" + Q + "` supplied to `" + F + "`, expected a single ReactElement type."));
        }
        return null;
      }
      return v(S);
    }
    function I(S) {
      function E(B, F, z, q, Y) {
        if (!(B[F] instanceof S)) {
          var Q = S.name || h, j = W(B[F]);
          return new m("Invalid " + q + " `" + Y + "` of type " + ("`" + j + "` supplied to `" + z + "`, expected ") + ("instance of `" + Q + "`."));
        }
        return null;
      }
      return v(E);
    }
    function D(S) {
      if (!Array.isArray(S))
        return process.env.NODE_ENV !== "production" && (arguments.length > 1 ? i(
          "Invalid arguments supplied to oneOf, expected an array, got " + arguments.length + " arguments. A common mistake is to write oneOf(x, y, z) instead of oneOf([x, y, z])."
        ) : i("Invalid argument supplied to oneOf, expected an array.")), a;
      function E(B, F, z, q, Y) {
        for (var Q = B[F], j = 0; j < S.length; j++)
          if (g(Q, S[j]))
            return null;
        var re = JSON.stringify(S, function(de, U) {
          var we = L(U);
          return we === "symbol" ? String(U) : U;
        });
        return new m("Invalid " + q + " `" + Y + "` of value `" + String(Q) + "` " + ("supplied to `" + z + "`, expected one of " + re + "."));
      }
      return v(E);
    }
    function Z(S) {
      function E(B, F, z, q, Y) {
        if (typeof S != "function")
          return new m("Property `" + Y + "` of component `" + z + "` has invalid PropType notation inside objectOf.");
        var Q = B[F], j = R(Q);
        if (j !== "object")
          return new m("Invalid " + q + " `" + Y + "` of type " + ("`" + j + "` supplied to `" + z + "`, expected an object."));
        for (var re in Q)
          if (r(Q, re)) {
            var te = S(Q, re, z, q, Y + "." + re, n);
            if (te instanceof Error)
              return te;
          }
        return null;
      }
      return v(E);
    }
    function $(S) {
      if (!Array.isArray(S))
        return process.env.NODE_ENV !== "production" && i("Invalid argument supplied to oneOfType, expected an instance of array."), a;
      for (var E = 0; E < S.length; E++) {
        var B = S[E];
        if (typeof B != "function")
          return i(
            "Invalid argument supplied to oneOfType. Expected an array of check functions, but received " + N(B) + " at index " + E + "."
          ), a;
      }
      function F(z, q, Y, Q, j) {
        for (var re = [], te = 0; te < S.length; te++) {
          var de = S[te], U = de(z, q, Y, Q, j, n);
          if (U == null)
            return null;
          U.data && r(U.data, "expectedType") && re.push(U.data.expectedType);
        }
        var we = re.length > 0 ? ", expected one of type [" + re.join(", ") + "]" : "";
        return new m("Invalid " + Q + " `" + j + "` supplied to " + ("`" + Y + "`" + we + "."));
      }
      return v(F);
    }
    function V() {
      function S(E, B, F, z, q) {
        return _(E[B]) ? null : new m("Invalid " + z + " `" + q + "` supplied to " + ("`" + F + "`, expected a ReactNode."));
      }
      return v(S);
    }
    function M(S, E, B, F, z) {
      return new m(
        (S || "React class") + ": " + E + " type `" + B + "." + F + "` is invalid; it must be a function, usually from the `prop-types` package, but received `" + z + "`."
      );
    }
    function T(S) {
      function E(B, F, z, q, Y) {
        var Q = B[F], j = R(Q);
        if (j !== "object")
          return new m("Invalid " + q + " `" + Y + "` of type `" + j + "` " + ("supplied to `" + z + "`, expected `object`."));
        for (var re in S) {
          var te = S[re];
          if (typeof te != "function")
            return M(z, q, Y, re, L(te));
          var de = te(Q, re, z, q, Y + "." + re, n);
          if (de)
            return de;
        }
        return null;
      }
      return v(E);
    }
    function H(S) {
      function E(B, F, z, q, Y) {
        var Q = B[F], j = R(Q);
        if (j !== "object")
          return new m("Invalid " + q + " `" + Y + "` of type `" + j + "` " + ("supplied to `" + z + "`, expected `object`."));
        var re = t({}, B[F], S);
        for (var te in re) {
          var de = S[te];
          if (r(S, te) && typeof de != "function")
            return M(z, q, Y, te, L(de));
          if (!de)
            return new m(
              "Invalid " + q + " `" + Y + "` key `" + te + "` supplied to `" + z + "`.\nBad object: " + JSON.stringify(B[F], null, "  ") + `
Valid keys: ` + JSON.stringify(Object.keys(S), null, "  ")
            );
          var U = de(Q, te, z, q, Y + "." + te, n);
          if (U)
            return U;
        }
        return null;
      }
      return v(E);
    }
    function _(S) {
      switch (typeof S) {
        case "number":
        case "string":
        case "undefined":
          return !0;
        case "boolean":
          return !S;
        case "object":
          if (Array.isArray(S))
            return S.every(_);
          if (S === null || s(S))
            return !0;
          var E = f(S);
          if (E) {
            var B = E.call(S), F;
            if (E !== S.entries) {
              for (; !(F = B.next()).done; )
                if (!_(F.value))
                  return !1;
            } else
              for (; !(F = B.next()).done; ) {
                var z = F.value;
                if (z && !_(z[1]))
                  return !1;
              }
          } else
            return !1;
          return !0;
        default:
          return !1;
      }
    }
    function k(S, E) {
      return S === "symbol" ? !0 : E ? E["@@toStringTag"] === "Symbol" || typeof Symbol == "function" && E instanceof Symbol : !1;
    }
    function R(S) {
      var E = typeof S;
      return Array.isArray(S) ? "array" : S instanceof RegExp ? "object" : k(E, S) ? "symbol" : E;
    }
    function L(S) {
      if (typeof S > "u" || S === null)
        return "" + S;
      var E = R(S);
      if (E === "object") {
        if (S instanceof Date)
          return "date";
        if (S instanceof RegExp)
          return "regexp";
      }
      return E;
    }
    function N(S) {
      var E = L(S);
      switch (E) {
        case "array":
        case "object":
          return "an " + E;
        case "boolean":
        case "date":
        case "regexp":
          return "a " + E;
        default:
          return E;
      }
    }
    function W(S) {
      return !S.constructor || !S.constructor.name ? h : S.constructor.name;
    }
    return p.checkPropTypes = o, p.resetWarningCache = o.resetWarningCache, p.PropTypes = p, p;
  }, jr;
}
var Kr, Vs;
function Iy() {
  if (Vs) return Kr;
  Vs = 1;
  var e = /* @__PURE__ */ li();
  function t() {
  }
  function n() {
  }
  return n.resetWarningCache = t, Kr = function() {
    function r(a, s, c, l, d, f) {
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
  }, Kr;
}
var $s;
function ui() {
  if ($s) return p0.exports;
  if ($s = 1, process.env.NODE_ENV !== "production") {
    var e = ru(), t = !0;
    p0.exports = /* @__PURE__ */ Ey()(e.isElement, t);
  } else
    p0.exports = /* @__PURE__ */ Iy()();
  return p0.exports;
}
var Py = /* @__PURE__ */ ui();
const K = /* @__PURE__ */ ar(Py);
var g0 = { exports: {} }, Pe = {};
var Ws;
function ky() {
  if (Ws) return Pe;
  Ws = 1;
  var e = /* @__PURE__ */ Symbol.for("react.element"), t = /* @__PURE__ */ Symbol.for("react.portal"), n = /* @__PURE__ */ Symbol.for("react.fragment"), r = /* @__PURE__ */ Symbol.for("react.strict_mode"), o = /* @__PURE__ */ Symbol.for("react.profiler"), i = /* @__PURE__ */ Symbol.for("react.provider"), a = /* @__PURE__ */ Symbol.for("react.context"), s = /* @__PURE__ */ Symbol.for("react.server_context"), c = /* @__PURE__ */ Symbol.for("react.forward_ref"), l = /* @__PURE__ */ Symbol.for("react.suspense"), d = /* @__PURE__ */ Symbol.for("react.suspense_list"), f = /* @__PURE__ */ Symbol.for("react.memo"), h = /* @__PURE__ */ Symbol.for("react.lazy"), p = /* @__PURE__ */ Symbol.for("react.offscreen"), g;
  g = /* @__PURE__ */ Symbol.for("react.module.reference");
  function m(v) {
    if (typeof v == "object" && v !== null) {
      var x = v.$$typeof;
      switch (x) {
        case e:
          switch (v = v.type, v) {
            case n:
            case o:
            case r:
            case l:
            case d:
              return v;
            default:
              switch (v = v && v.$$typeof, v) {
                case s:
                case a:
                case c:
                case h:
                case f:
                case i:
                  return v;
                default:
                  return x;
              }
          }
        case t:
          return x;
      }
    }
  }
  return Pe.ContextConsumer = a, Pe.ContextProvider = i, Pe.Element = e, Pe.ForwardRef = c, Pe.Fragment = n, Pe.Lazy = h, Pe.Memo = f, Pe.Portal = t, Pe.Profiler = o, Pe.StrictMode = r, Pe.Suspense = l, Pe.SuspenseList = d, Pe.isAsyncMode = function() {
    return !1;
  }, Pe.isConcurrentMode = function() {
    return !1;
  }, Pe.isContextConsumer = function(v) {
    return m(v) === a;
  }, Pe.isContextProvider = function(v) {
    return m(v) === i;
  }, Pe.isElement = function(v) {
    return typeof v == "object" && v !== null && v.$$typeof === e;
  }, Pe.isForwardRef = function(v) {
    return m(v) === c;
  }, Pe.isFragment = function(v) {
    return m(v) === n;
  }, Pe.isLazy = function(v) {
    return m(v) === h;
  }, Pe.isMemo = function(v) {
    return m(v) === f;
  }, Pe.isPortal = function(v) {
    return m(v) === t;
  }, Pe.isProfiler = function(v) {
    return m(v) === o;
  }, Pe.isStrictMode = function(v) {
    return m(v) === r;
  }, Pe.isSuspense = function(v) {
    return m(v) === l;
  }, Pe.isSuspenseList = function(v) {
    return m(v) === d;
  }, Pe.isValidElementType = function(v) {
    return typeof v == "string" || typeof v == "function" || v === n || v === o || v === r || v === l || v === d || v === p || typeof v == "object" && v !== null && (v.$$typeof === h || v.$$typeof === f || v.$$typeof === i || v.$$typeof === a || v.$$typeof === c || v.$$typeof === g || v.getModuleId !== void 0);
  }, Pe.typeOf = m, Pe;
}
var ke = {};
var Zs;
function Ty() {
  return Zs || (Zs = 1, process.env.NODE_ENV !== "production" && (function() {
    var e = /* @__PURE__ */ Symbol.for("react.element"), t = /* @__PURE__ */ Symbol.for("react.portal"), n = /* @__PURE__ */ Symbol.for("react.fragment"), r = /* @__PURE__ */ Symbol.for("react.strict_mode"), o = /* @__PURE__ */ Symbol.for("react.profiler"), i = /* @__PURE__ */ Symbol.for("react.provider"), a = /* @__PURE__ */ Symbol.for("react.context"), s = /* @__PURE__ */ Symbol.for("react.server_context"), c = /* @__PURE__ */ Symbol.for("react.forward_ref"), l = /* @__PURE__ */ Symbol.for("react.suspense"), d = /* @__PURE__ */ Symbol.for("react.suspense_list"), f = /* @__PURE__ */ Symbol.for("react.memo"), h = /* @__PURE__ */ Symbol.for("react.lazy"), p = /* @__PURE__ */ Symbol.for("react.offscreen"), g = !1, m = !1, v = !1, x = !1, C = !1, y;
    y = /* @__PURE__ */ Symbol.for("react.module.reference");
    function w(J) {
      return !!(typeof J == "string" || typeof J == "function" || J === n || J === o || C || J === r || J === l || J === d || x || J === p || g || m || v || typeof J == "object" && J !== null && (J.$$typeof === h || J.$$typeof === f || J.$$typeof === i || J.$$typeof === a || J.$$typeof === c || // This needs to include all possible module reference object
      // types supported by any Flight configuration anywhere since
      // we don't know which Flight build this will end up being used
      // with.
      J.$$typeof === y || J.getModuleId !== void 0));
    }
    function b(J) {
      if (typeof J == "object" && J !== null) {
        var We = J.$$typeof;
        switch (We) {
          case e:
            var le = J.type;
            switch (le) {
              case n:
              case o:
              case r:
              case l:
              case d:
                return le;
              default:
                var ve = le && le.$$typeof;
                switch (ve) {
                  case s:
                  case a:
                  case c:
                  case h:
                  case f:
                  case i:
                    return ve;
                  default:
                    return We;
                }
            }
          case t:
            return We;
        }
      }
    }
    var I = a, D = i, Z = e, $ = c, V = n, M = h, T = f, H = t, _ = o, k = r, R = l, L = d, N = !1, W = !1;
    function S(J) {
      return N || (N = !0, console.warn("The ReactIs.isAsyncMode() alias has been deprecated, and will be removed in React 18+.")), !1;
    }
    function E(J) {
      return W || (W = !0, console.warn("The ReactIs.isConcurrentMode() alias has been deprecated, and will be removed in React 18+.")), !1;
    }
    function B(J) {
      return b(J) === a;
    }
    function F(J) {
      return b(J) === i;
    }
    function z(J) {
      return typeof J == "object" && J !== null && J.$$typeof === e;
    }
    function q(J) {
      return b(J) === c;
    }
    function Y(J) {
      return b(J) === n;
    }
    function Q(J) {
      return b(J) === h;
    }
    function j(J) {
      return b(J) === f;
    }
    function re(J) {
      return b(J) === t;
    }
    function te(J) {
      return b(J) === o;
    }
    function de(J) {
      return b(J) === r;
    }
    function U(J) {
      return b(J) === l;
    }
    function we(J) {
      return b(J) === d;
    }
    ke.ContextConsumer = I, ke.ContextProvider = D, ke.Element = Z, ke.ForwardRef = $, ke.Fragment = V, ke.Lazy = M, ke.Memo = T, ke.Portal = H, ke.Profiler = _, ke.StrictMode = k, ke.Suspense = R, ke.SuspenseList = L, ke.isAsyncMode = S, ke.isConcurrentMode = E, ke.isContextConsumer = B, ke.isContextProvider = F, ke.isElement = z, ke.isForwardRef = q, ke.isFragment = Y, ke.isLazy = Q, ke.isMemo = j, ke.isPortal = re, ke.isProfiler = te, ke.isStrictMode = de, ke.isSuspense = U, ke.isSuspenseList = we, ke.isValidElementType = w, ke.typeOf = b;
  })()), ke;
}
var zs;
function Hy() {
  return zs || (zs = 1, process.env.NODE_ENV === "production" ? g0.exports = ky() : g0.exports = Ty()), g0.exports;
}
var Gs = Hy();
const Us = (e) => typeof e == "object" && e != null && e.nodeType === 1, js = (e, t) => (!t || e !== "hidden") && e !== "visible" && e !== "clip", v0 = (e, t) => {
  if (e.clientHeight < e.scrollHeight || e.clientWidth < e.scrollWidth) {
    const n = getComputedStyle(e, null);
    return js(n.overflowY, t) || js(n.overflowX, t) || ((r) => {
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
}, y0 = (e, t, n, r, o, i, a, s) => i < e && a > t || i > e && a < t ? 0 : i <= e && s <= n || a >= t && s >= n ? i - e - r : a > t && s < n || i < e && s > n ? a - t + o : 0, Dy = (e) => {
  const t = e.parentElement;
  return t ?? (e.getRootNode().host || null);
}, Ay = (e, t) => {
  var n, r, o, i;
  if (typeof document > "u") return [];
  const { inline: a, boundary: s, skipOverflowHiddenElements: c } = t, l = typeof s == "function" ? s : (H) => H !== s;
  if (!Us(e)) throw new TypeError("Invalid target");
  const d = document.scrollingElement || document.documentElement, f = [];
  let h = e;
  for (; Us(h) && l(h); ) {
    if (h = Dy(h), h === d) {
      f.push(h);
      break;
    }
    h != null && h === document.body && v0(h) && !v0(document.documentElement) || h != null && v0(h, c) && f.push(h);
  }
  const p = (r = (n = window.visualViewport) == null ? void 0 : n.width) != null ? r : innerWidth, g = (i = (o = window.visualViewport) == null ? void 0 : o.height) != null ? i : innerHeight, { scrollX: m, scrollY: v } = window, { height: x, width: C, top: y, right: w, bottom: b, left: I } = e.getBoundingClientRect(), { top: D, right: Z, left: $ } = ((H) => {
    const _ = window.getComputedStyle(H);
    return { top: parseFloat(_.scrollMarginTop) || 0, right: parseFloat(_.scrollMarginRight) || 0, bottom: parseFloat(_.scrollMarginBottom) || 0, left: parseFloat(_.scrollMarginLeft) || 0 };
  })(e);
  let V = y - D, M = a === "center" ? I + C / 2 - $ + Z : a === "end" ? w + Z : I - $;
  const T = [];
  for (let H = 0; H < f.length; H++) {
    const _ = f[H], { height: k, width: R, top: L, right: N, bottom: W, left: S } = _.getBoundingClientRect();
    if (y >= 0 && I >= 0 && b <= g && w <= p && (_ === d && !v0(_) || y >= L && b <= W && I >= S && w <= N)) return T;
    const E = getComputedStyle(_), B = parseInt(E.borderLeftWidth, 10), F = parseInt(E.borderTopWidth, 10), z = parseInt(E.borderRightWidth, 10), q = parseInt(E.borderBottomWidth, 10);
    let Y = 0, Q = 0;
    const j = "offsetWidth" in _ ? _.offsetWidth - _.clientWidth - B - z : 0, re = "offsetHeight" in _ ? _.offsetHeight - _.clientHeight - F - q : 0, te = "offsetWidth" in _ ? _.offsetWidth === 0 ? 0 : R / _.offsetWidth : 0, de = "offsetHeight" in _ ? _.offsetHeight === 0 ? 0 : k / _.offsetHeight : 0;
    if (d === _) Y = y0(v, v + g, g, F, q, v + V, v + V + x, x), Q = a === "start" ? M : a === "center" ? M - p / 2 : a === "end" ? M - p : y0(m, m + p, p, B, z, m + M, m + M + C, C), Y = Math.max(0, Y + v), Q = Math.max(0, Q + m);
    else {
      Y = y0(L, W, k, F, q + re, V, V + x, x), Q = a === "start" ? M - S - B : a === "center" ? M - (S + R / 2) + j / 2 : a === "end" ? M - N + z + j : y0(S, N, R, B, z + j, M, M + C, C);
      const { scrollLeft: U, scrollTop: we } = _;
      Y = de === 0 ? 0 : Math.max(0, Math.min(we + Y / de, _.scrollHeight - k / de + re)), Q = te === 0 ? 0 : Math.max(0, Math.min(U + Q / te, _.scrollWidth - R / te + j)), V += we - Y, M += U - Q;
    }
    T.push({ el: _, top: Y, left: Q });
  }
  return T;
};
var Ny = 0;
function Ks(e) {
  return typeof e == "function" ? e : ft;
}
function ft() {
}
function iu(e, t) {
  if (e) {
    var n = Ay(e, {
      boundary: t
    });
    n.forEach(function(r) {
      var o = r.el, i = r.top, a = r.left;
      o.scrollTop = i, o.scrollLeft = a;
    });
  }
}
function qs(e, t, n) {
  var r = e === t || t instanceof n.Node && e.contains && e.contains(t);
  return r;
}
function yr(e, t) {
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
function Se() {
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
function Ht() {
  for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++)
    t[n] = arguments[n];
  return function(r) {
    t.forEach(function(o) {
      typeof o == "function" ? o(r) : o && (o.current = r);
    });
  };
}
function au() {
  return String(Ny++);
}
function Ry(e) {
  var t = e.isOpen, n = e.resultCount, r = e.previousResultCount;
  return t ? n ? n !== r ? n + " result" + (n === 1 ? " is" : "s are") + " available, use up and down arrow keys to navigate. Press Enter key to select." : "" : "No results are available." : "";
}
function Ys(e, t) {
  return e = Array.isArray(e) ? (
    /* istanbul ignore next (preact) */
    e[0]
  ) : e, !e && t ? t : e;
}
function su(e) {
  return typeof e.type == "string";
}
function cu(e) {
  return e.props;
}
function Oy(e, t) {
  console.error('The property "' + t + '" is required in "' + e + '"');
}
var By = ["highlightedIndex", "inputValue", "isOpen", "selectedItem", "type"];
function C0(e) {
  e === void 0 && (e = {});
  var t = {};
  return By.forEach(function(n) {
    e.hasOwnProperty(n) && (t[n] = e[n]);
  }), t;
}
function A2(e, t) {
  return !e || !t ? e : Object.keys(e).reduce(function(n, r) {
    return n[r] = K0(t, r) ? t[r] : e[r], n;
  }, {});
}
function K0(e, t) {
  return e[t] !== void 0;
}
function r2(e) {
  var t = e.key, n = e.keyCode;
  return n >= 37 && n <= 40 && t.indexOf("Arrow") !== 0 ? "Arrow" + t : t;
}
function Fy(e) {
  return Object.prototype.toString.call(e) === "[object Object]";
}
function Dt(e, t, n, r, o) {
  o === void 0 && (o = !1);
  var i = n.length;
  if (i === 0)
    return -1;
  var a = i - 1;
  (typeof e != "number" || e < 0 || e > a) && (e = t > 0 ? -1 : a + 1);
  var s = e + t;
  s < 0 ? s = o ? a : 0 : s > a && (s = o ? 0 : a);
  var c = Cn(s, t < 0, n, r, o);
  return c === -1 ? e >= i ? -1 : e : c;
}
function Cn(e, t, n, r, o) {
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
  return o ? Cn(t ? i - 1 : 0, t, n, r) : -1;
}
function q0(e, t, n, r) {
  return r === void 0 && (r = !0), n && t.some(function(o) {
    return o && (qs(o, e, n) || r && qs(o, n.document.activeElement, n));
  });
}
var di = ft;
process.env.NODE_ENV !== "production" && (di = function(t, n, r) {
  var o = "This prop should not switch from controlled to uncontrolled (or vice versa). Decide between using a controlled or uncontrolled Downshift element for the lifetime of the component. More info: https://github.com/downshift-js/downshift#control-props";
  Object.keys(t).forEach(function(i) {
    n[i] !== void 0 && r[i] === void 0 ? console.error('downshift: A component has changed the controlled prop "' + i + '" to be uncontrolled. ' + o) : n[i] === void 0 && r[i] !== void 0 && console.error('downshift: A component has changed the uncontrolled prop "' + i + '" to be controlled. ' + o);
  });
});
var Vy = yr(function(e) {
  lu(e).textContent = "";
}, 500);
function lu(e) {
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
function uu(e, t) {
  if (!(!e || !t)) {
    var n = lu(t);
    n.textContent = e, Vy(t);
  }
}
function $y(e) {
  var t = e?.getElementById("a11y-status-message");
  t && t.remove();
}
var du = process.env.NODE_ENV !== "production" ? "__autocomplete_unknown__" : 0, fu = process.env.NODE_ENV !== "production" ? "__autocomplete_mouseup__" : 1, hu = process.env.NODE_ENV !== "production" ? "__autocomplete_item_mouseenter__" : 2, H0 = process.env.NODE_ENV !== "production" ? "__autocomplete_keydown_arrow_up__" : 3, D0 = process.env.NODE_ENV !== "production" ? "__autocomplete_keydown_arrow_down__" : 4, pu = process.env.NODE_ENV !== "production" ? "__autocomplete_keydown_escape__" : 5, mu = process.env.NODE_ENV !== "production" ? "__autocomplete_keydown_enter__" : 6, gu = process.env.NODE_ENV !== "production" ? "__autocomplete_keydown_home__" : 7, vu = process.env.NODE_ENV !== "production" ? "__autocomplete_keydown_end__" : 8, yu = process.env.NODE_ENV !== "production" ? "__autocomplete_click_item__" : 9, Cu = process.env.NODE_ENV !== "production" ? "__autocomplete_blur_input__" : 10, wu = process.env.NODE_ENV !== "production" ? "__autocomplete_change_input__" : 11, bu = process.env.NODE_ENV !== "production" ? "__autocomplete_keydown_space_button__" : 12, xo = process.env.NODE_ENV !== "production" ? "__autocomplete_click_button__" : 13, xu = process.env.NODE_ENV !== "production" ? "__autocomplete_blur_button__" : 14, _u = process.env.NODE_ENV !== "production" ? "__autocomplete_controlled_prop_updated_selected_item__" : 15, Lu = process.env.NODE_ENV !== "production" ? "__autocomplete_touchend__" : 16, Wy = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  blurButton: xu,
  blurInput: Cu,
  changeInput: wu,
  clickButton: xo,
  clickItem: yu,
  controlledPropUpdatedSelectedItem: _u,
  itemMouseEnter: hu,
  keyDownArrowDown: D0,
  keyDownArrowUp: H0,
  keyDownEnd: vu,
  keyDownEnter: mu,
  keyDownEscape: pu,
  keyDownHome: gu,
  keyDownSpaceButton: bu,
  mouseUp: fu,
  touchEnd: Lu,
  unknown: du
}), Zy = ["refKey", "ref"], zy = ["onClick", "onPress", "onKeyDown", "onKeyUp", "onBlur"], Gy = ["onKeyDown", "onBlur", "onChange", "onInput", "onChangeText"], Uy = ["refKey", "ref"], jy = ["onMouseMove", "onMouseDown", "onClick", "onPress", "index", "item"], Su = /* @__PURE__ */ (function() {
  var e = /* @__PURE__ */ (function(t) {
    function n(o) {
      var i;
      i = t.call(this, o) || this, i.id = i.props.id || "downshift-" + au(), i.menuId = i.props.menuId || i.id + "-menu", i.labelId = i.props.labelId || i.id + "-label", i.inputId = i.props.inputId || i.id + "-input", i.getItemId = i.props.getItemId || function(C) {
        return i.id + "-item-" + C;
      }, i.items = [], i.itemCount = null, i.previousResultCount = 0, i.timeoutIds = [], i.internalSetTimeout = function(C, y) {
        var w = setTimeout(function() {
          i.timeoutIds = i.timeoutIds.filter(function(b) {
            return b !== w;
          }), C();
        }, y);
        i.timeoutIds.push(w);
      }, i.setItemCount = function(C) {
        i.itemCount = C;
      }, i.unsetItemCount = function() {
        i.itemCount = null;
      }, i.isItemDisabled = function(C, y) {
        var w = i.getItemNodeFromIndex(y);
        return w && w.hasAttribute("disabled");
      }, i.setHighlightedIndex = function(C, y) {
        C === void 0 && (C = i.props.defaultHighlightedIndex), y === void 0 && (y = {}), y = C0(y), i.internalSetState(ae({
          highlightedIndex: C
        }, y));
      }, i.clearSelection = function(C) {
        i.internalSetState({
          selectedItem: null,
          inputValue: "",
          highlightedIndex: i.props.defaultHighlightedIndex,
          isOpen: i.props.defaultIsOpen
        }, C);
      }, i.selectItem = function(C, y, w) {
        y = C0(y), i.internalSetState(ae({
          isOpen: i.props.defaultIsOpen,
          highlightedIndex: i.props.defaultHighlightedIndex,
          selectedItem: C,
          inputValue: i.props.itemToString(C)
        }, y), w);
      }, i.selectItemAtIndex = function(C, y, w) {
        var b = i.items[C];
        b != null && i.selectItem(b, y, w);
      }, i.selectHighlightedItem = function(C, y) {
        return i.selectItemAtIndex(i.getState().highlightedIndex, C, y);
      }, i.internalSetState = function(C, y) {
        var w, b, I = {}, D = typeof C == "function";
        return !D && C.hasOwnProperty("inputValue") && i.props.onInputValueChange(C.inputValue, ae({}, i.getStateAndHelpers(), C)), i.setState(function(Z) {
          var $;
          Z = i.getState(Z);
          var V = D ? C(Z) : C;
          V = i.props.stateReducer(Z, V), w = V.hasOwnProperty("selectedItem");
          var M = {};
          return w && V.selectedItem !== Z.selectedItem && (b = V.selectedItem), ($ = V).type || ($.type = du), Object.keys(V).forEach(function(T) {
            Z[T] !== V[T] && (I[T] = V[T]), T !== "type" && (V[T], K0(i.props, T) || (M[T] = V[T]));
          }), D && V.hasOwnProperty("inputValue") && i.props.onInputValueChange(V.inputValue, ae({}, i.getStateAndHelpers(), V)), M;
        }, function() {
          Ks(y)();
          var Z = Object.keys(I).length > 1;
          Z && i.props.onStateChange(I, i.getStateAndHelpers()), w && i.props.onSelect(C.selectedItem, i.getStateAndHelpers()), b !== void 0 && i.props.onChange(b, i.getStateAndHelpers()), i.props.onUserAction(I, i.getStateAndHelpers());
        });
      }, i.rootRef = function(C) {
        return i._rootNode = C;
      }, i.getRootProps = function(C, y) {
        var w, b = C === void 0 ? {} : C, I = b.refKey, D = I === void 0 ? "ref" : I, Z = b.ref, $ = ht(b, Zy), V = y === void 0 ? {} : y, M = V.suppressRefError, T = M === void 0 ? !1 : M;
        i.getRootProps.called = !0, i.getRootProps.refKey = D, i.getRootProps.suppressRefError = T;
        var H = i.getState(), _ = H.isOpen;
        return ae((w = {}, w[D] = Ht(Z, i.rootRef), w.role = "combobox", w["aria-expanded"] = _, w["aria-haspopup"] = "listbox", w["aria-owns"] = _ ? i.menuId : void 0, w["aria-labelledby"] = i.labelId, w), $);
      }, i.keyDownHandlers = {
        ArrowDown: function(y) {
          var w = this;
          if (y.preventDefault(), this.getState().isOpen) {
            var b = y.shiftKey ? 5 : 1;
            this.moveHighlightedIndex(b, {
              type: D0
            });
          } else
            this.internalSetState({
              isOpen: !0,
              type: D0
            }, function() {
              var I = w.getItemCount();
              if (I > 0) {
                var D = w.getState(), Z = D.highlightedIndex, $ = Dt(Z, 1, {
                  length: I
                }, w.isItemDisabled, !0);
                w.setHighlightedIndex($, {
                  type: D0
                });
              }
            });
        },
        ArrowUp: function(y) {
          var w = this;
          if (y.preventDefault(), this.getState().isOpen) {
            var b = y.shiftKey ? -5 : -1;
            this.moveHighlightedIndex(b, {
              type: H0
            });
          } else
            this.internalSetState({
              isOpen: !0,
              type: H0
            }, function() {
              var I = w.getItemCount();
              if (I > 0) {
                var D = w.getState(), Z = D.highlightedIndex, $ = Dt(Z, -1, {
                  length: I
                }, w.isItemDisabled, !0);
                w.setHighlightedIndex($, {
                  type: H0
                });
              }
            });
        },
        Enter: function(y) {
          if (y.which !== 229) {
            var w = this.getState(), b = w.isOpen, I = w.highlightedIndex;
            if (b && I != null) {
              y.preventDefault();
              var D = this.items[I], Z = this.getItemNodeFromIndex(I);
              if (D == null || Z && Z.hasAttribute("disabled"))
                return;
              this.selectHighlightedItem({
                type: mu
              });
            }
          }
        },
        Escape: function(y) {
          y.preventDefault(), this.reset(ae({
            type: pu
          }, !this.state.isOpen && {
            selectedItem: null,
            inputValue: ""
          }));
        }
      }, i.buttonKeyDownHandlers = ae({}, i.keyDownHandlers, {
        " ": function(y) {
          y.preventDefault(), this.toggleMenu({
            type: bu
          });
        }
      }), i.inputKeyDownHandlers = ae({}, i.keyDownHandlers, {
        Home: function(y) {
          var w = this.getState(), b = w.isOpen;
          if (b) {
            y.preventDefault();
            var I = this.getItemCount();
            if (!(I <= 0 || !b)) {
              var D = Cn(0, !1, {
                length: I
              }, this.isItemDisabled);
              this.setHighlightedIndex(D, {
                type: gu
              });
            }
          }
        },
        End: function(y) {
          var w = this.getState(), b = w.isOpen;
          if (b) {
            y.preventDefault();
            var I = this.getItemCount();
            if (!(I <= 0 || !b)) {
              var D = Cn(I - 1, !0, {
                length: I
              }, this.isItemDisabled);
              this.setHighlightedIndex(D, {
                type: vu
              });
            }
          }
        }
      }), i.getToggleButtonProps = function(C) {
        var y = C === void 0 ? {} : C, w = y.onClick;
        y.onPress;
        var b = y.onKeyDown, I = y.onKeyUp, D = y.onBlur, Z = ht(y, zy), $ = i.getState(), V = $.isOpen, M = {
          onClick: Se(w, i.buttonHandleClick),
          onKeyDown: Se(b, i.buttonHandleKeyDown),
          onKeyUp: Se(I, i.buttonHandleKeyUp),
          onBlur: Se(D, i.buttonHandleBlur)
        }, T = Z.disabled ? {} : M;
        return ae({
          type: "button",
          role: "button",
          "aria-label": V ? "close menu" : "open menu",
          "aria-haspopup": !0,
          "data-toggle": !0
        }, T, Z);
      }, i.buttonHandleKeyUp = function(C) {
        C.preventDefault();
      }, i.buttonHandleKeyDown = function(C) {
        var y = r2(C);
        i.buttonKeyDownHandlers[y] && i.buttonKeyDownHandlers[y].call(i, C);
      }, i.buttonHandleClick = function(C) {
        if (C.preventDefault(), i.props.environment) {
          var y = i.props.environment.document, w = y.body, b = y.activeElement;
          w && w === b && C.target.focus();
        }
        process.env.NODE_ENV === "test" ? i.toggleMenu({
          type: xo
        }) : i.internalSetTimeout(function() {
          return i.toggleMenu({
            type: xo
          });
        });
      }, i.buttonHandleBlur = function(C) {
        var y = C.target;
        i.internalSetTimeout(function() {
          if (!(i.isMouseDown || !i.props.environment)) {
            var w = i.props.environment.document.activeElement;
            (w == null || w.id !== i.inputId) && w !== y && i.reset({
              type: xu
            });
          }
        });
      }, i.getLabelProps = function(C) {
        return ae({
          htmlFor: i.inputId,
          id: i.labelId
        }, C);
      }, i.getInputProps = function(C) {
        var y = C === void 0 ? {} : C, w = y.onKeyDown, b = y.onBlur, I = y.onChange, D = y.onInput;
        y.onChangeText;
        var Z = ht(y, Gy), $, V = {};
        $ = "onChange";
        var M = i.getState(), T = M.inputValue, H = M.isOpen, _ = M.highlightedIndex;
        if (!Z.disabled) {
          var k;
          V = (k = {}, k[$] = Se(I, D, i.inputHandleChange), k.onKeyDown = Se(w, i.inputHandleKeyDown), k.onBlur = Se(b, i.inputHandleBlur), k);
        }
        return ae({
          "aria-autocomplete": "list",
          "aria-activedescendant": H && typeof _ == "number" && _ >= 0 ? i.getItemId(_) : void 0,
          "aria-controls": H ? i.menuId : void 0,
          "aria-labelledby": Z && Z["aria-label"] ? void 0 : i.labelId,
          // https://developer.mozilla.org/en-US/docs/Web/Security/Securing_your_site/Turning_off_form_autocompletion
          // revert back since autocomplete="nope" is ignored on latest Chrome and Opera
          autoComplete: "off",
          value: T,
          id: i.inputId
        }, V, Z);
      }, i.inputHandleKeyDown = function(C) {
        var y = r2(C);
        y && i.inputKeyDownHandlers[y] && i.inputKeyDownHandlers[y].call(i, C);
      }, i.inputHandleChange = function(C) {
        i.internalSetState({
          type: wu,
          isOpen: !0,
          inputValue: C.target.value,
          highlightedIndex: i.props.defaultHighlightedIndex
        });
      }, i.inputHandleBlur = function() {
        i.internalSetTimeout(function() {
          var C;
          if (!(i.isMouseDown || !i.props.environment)) {
            var y = i.props.environment.document.activeElement, w = (y == null || (C = y.dataset) == null ? void 0 : C.toggle) && i._rootNode && i._rootNode.contains(y);
            w || i.reset({
              type: Cu
            });
          }
        });
      }, i.menuRef = function(C) {
        i._menuNode = C;
      }, i.getMenuProps = function(C, y) {
        var w, b = C === void 0 ? {} : C, I = b.refKey, D = I === void 0 ? "ref" : I, Z = b.ref, $ = ht(b, Uy), V = y === void 0 ? {} : y, M = V.suppressRefError, T = M === void 0 ? !1 : M;
        return i.getMenuProps.called = !0, i.getMenuProps.refKey = D, i.getMenuProps.suppressRefError = T, ae((w = {}, w[D] = Ht(Z, i.menuRef), w.role = "listbox", w["aria-labelledby"] = $ && $["aria-label"] ? void 0 : i.labelId, w.id = i.menuId, w), $);
      }, i.getItemProps = function(C) {
        var y, w = C === void 0 ? {} : C, b = w.onMouseMove, I = w.onMouseDown, D = w.onClick;
        w.onPress;
        var Z = w.index, $ = w.item, V = $ === void 0 ? process.env.NODE_ENV === "production" ? (
          /* istanbul ignore next */
          void 0
        ) : Oy("getItemProps", "item") : $, M = ht(w, jy);
        Z === void 0 ? (i.items.push(V), Z = i.items.indexOf(V)) : i.items[Z] = V;
        var T = "onClick", H = D, _ = (y = {
          // onMouseMove is used over onMouseEnter here. onMouseMove
          // is only triggered on actual mouse movement while onMouseEnter
          // can fire on DOM changes, interrupting keyboard navigation
          onMouseMove: Se(b, function() {
            Z !== i.getState().highlightedIndex && (i.setHighlightedIndex(Z, {
              type: hu
            }), i.avoidScrolling = !0, i.internalSetTimeout(function() {
              return i.avoidScrolling = !1;
            }, 250));
          }),
          onMouseDown: Se(I, function(R) {
            R.preventDefault();
          })
        }, y[T] = Se(H, function() {
          i.selectItemAtIndex(Z, {
            type: yu
          });
        }), y), k = M.disabled ? {
          onMouseDown: _.onMouseDown
        } : _;
        return ae({
          id: i.getItemId(Z),
          role: "option",
          "aria-selected": i.getState().highlightedIndex === Z
        }, k, M);
      }, i.clearItems = function() {
        i.items = [];
      }, i.reset = function(C, y) {
        C === void 0 && (C = {}), C = C0(C), i.internalSetState(function(w) {
          var b = w.selectedItem;
          return ae({
            isOpen: i.props.defaultIsOpen,
            highlightedIndex: i.props.defaultHighlightedIndex,
            inputValue: i.props.itemToString(b)
          }, C);
        }, y);
      }, i.toggleMenu = function(C, y) {
        C === void 0 && (C = {}), C = C0(C), i.internalSetState(function(w) {
          var b = w.isOpen;
          return ae({
            isOpen: !b
          }, b && {
            highlightedIndex: i.props.defaultHighlightedIndex
          }, C);
        }, function() {
          var w = i.getState(), b = w.isOpen, I = w.highlightedIndex;
          b && i.getItemCount() > 0 && typeof I == "number" && i.setHighlightedIndex(I, C), Ks(y)();
        });
      }, i.openMenu = function(C) {
        i.internalSetState({
          isOpen: !0
        }, C);
      }, i.closeMenu = function(C) {
        i.internalSetState({
          isOpen: !1
        }, C);
      }, i.updateStatus = yr(function() {
        var C;
        if ((C = i.props) != null && (C = C.environment) != null && C.document) {
          var y = i.getState(), w = i.items[y.highlightedIndex], b = i.getItemCount(), I = i.props.getA11yStatusMessage(ae({
            itemToString: i.props.itemToString,
            previousResultCount: i.previousResultCount,
            resultCount: b,
            highlightedItem: w
          }, y));
          i.previousResultCount = b, uu(I, i.props.environment.document);
        }
      }, 200);
      var a = i.props, s = a.defaultHighlightedIndex, c = a.initialHighlightedIndex, l = c === void 0 ? s : c, d = a.defaultIsOpen, f = a.initialIsOpen, h = f === void 0 ? d : f, p = a.initialInputValue, g = p === void 0 ? "" : p, m = a.initialSelectedItem, v = m === void 0 ? null : m, x = i.getState({
        highlightedIndex: l,
        isOpen: h,
        inputValue: g,
        selectedItem: v
      });
      return x.selectedItem != null && i.props.initialInputValue === void 0 && (x.inputValue = i.props.itemToString(x.selectedItem)), i.state = x, i;
    }
    xy(n, t);
    var r = n.prototype;
    return r.internalClearTimeouts = function() {
      this.timeoutIds.forEach(function(i) {
        clearTimeout(i);
      }), this.timeoutIds = [];
    }, r.getState = function(i) {
      return i === void 0 && (i = this.state), A2(i, this.props);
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
      var s = this.getItemCount(), c = this.getState(), l = c.highlightedIndex;
      if (s > 0) {
        var d = Dt(l, i, {
          length: s
        }, this.isItemDisabled, !0);
        this.setHighlightedIndex(d, a);
      }
    }, r.getStateAndHelpers = function() {
      var i = this.getState(), a = i.highlightedIndex, s = i.inputValue, c = i.selectedItem, l = i.isOpen, d = this.props.itemToString, f = this.id, h = this.getRootProps, p = this.getToggleButtonProps, g = this.getLabelProps, m = this.getMenuProps, v = this.getInputProps, x = this.getItemProps, C = this.openMenu, y = this.closeMenu, w = this.toggleMenu, b = this.selectItem, I = this.selectItemAtIndex, D = this.selectHighlightedItem, Z = this.setHighlightedIndex, $ = this.clearSelection, V = this.clearItems, M = this.reset, T = this.setItemCount, H = this.unsetItemCount, _ = this.internalSetState;
      return {
        // prop getters
        getRootProps: h,
        getToggleButtonProps: p,
        getLabelProps: g,
        getMenuProps: m,
        getInputProps: v,
        getItemProps: x,
        // actions
        reset: M,
        openMenu: C,
        closeMenu: y,
        toggleMenu: w,
        selectItem: b,
        selectItemAtIndex: I,
        selectHighlightedItem: D,
        setHighlightedIndex: Z,
        clearSelection: $,
        clearItems: V,
        setItemCount: T,
        unsetItemCount: H,
        setState: _,
        // props
        itemToString: d,
        // derived
        id: f,
        // state
        highlightedIndex: a,
        inputValue: s,
        isOpen: l,
        selectedItem: c
      };
    }, r.componentDidMount = function() {
      var i = this;
      if (process.env.NODE_ENV !== "production" && this.getMenuProps.called && !this.getMenuProps.suppressRefError && Xs(this._menuNode, this.getMenuProps), !this.props.environment)
        this.cleanup = function() {
          i.internalClearTimeouts();
        };
      else {
        var a = function() {
          i.isMouseDown = !0;
        }, s = function(p) {
          i.isMouseDown = !1;
          var g = q0(p.target, [i._rootNode, i._menuNode], i.props.environment);
          !g && i.getState().isOpen && i.reset({
            type: fu
          }, function() {
            return i.props.onOuterClick(i.getStateAndHelpers());
          });
        }, c = function() {
          i.isTouchMove = !1;
        }, l = function() {
          i.isTouchMove = !0;
        }, d = function(p) {
          var g = q0(p.target, [i._rootNode, i._menuNode], i.props.environment, !1);
          !i.isTouchMove && !g && i.getState().isOpen && i.reset({
            type: Lu
          }, function() {
            return i.props.onOuterClick(i.getStateAndHelpers());
          });
        }, f = this.props.environment;
        f.addEventListener("mousedown", a), f.addEventListener("mouseup", s), f.addEventListener("touchstart", c), f.addEventListener("touchmove", l), f.addEventListener("touchend", d), this.cleanup = function() {
          i.internalClearTimeouts(), i.updateStatus.cancel(), f.removeEventListener("mousedown", a), f.removeEventListener("mouseup", s), f.removeEventListener("touchstart", c), f.removeEventListener("touchmove", l), f.removeEventListener("touchend", d);
        };
      }
    }, r.shouldScroll = function(i, a) {
      var s = this.props.highlightedIndex === void 0 ? this.getState() : this.props, c = s.highlightedIndex, l = a.highlightedIndex === void 0 ? i : a, d = l.highlightedIndex, f = c && this.getState().isOpen && !i.isOpen, h = c !== d;
      return f || h;
    }, r.componentDidUpdate = function(i, a) {
      process.env.NODE_ENV !== "production" && (di(this.state, i, this.props), this.getMenuProps.called && !this.getMenuProps.suppressRefError && Xs(this._menuNode, this.getMenuProps)), K0(this.props, "selectedItem") && this.props.selectedItemChanged(i.selectedItem, this.props.selectedItem) && this.internalSetState({
        type: _u,
        inputValue: this.props.itemToString(this.props.selectedItem)
      }), !this.avoidScrolling && this.shouldScroll(a, i) && this.scrollHighlightedItemIntoView(), this.updateStatus();
    }, r.componentWillUnmount = function() {
      this.cleanup();
    }, r.render = function() {
      var i = Ys(this.props.children, ft);
      this.clearItems(), this.getRootProps.called = !1, this.getRootProps.refKey = void 0, this.getRootProps.suppressRefError = void 0, this.getMenuProps.called = !1, this.getMenuProps.refKey = void 0, this.getMenuProps.suppressRefError = void 0, this.getLabelProps.called = !1, this.getInputProps.called = !1;
      var a = Ys(i(this.getStateAndHelpers()));
      if (!a)
        return null;
      if (this.getRootProps.called || this.props.suppressRefError)
        return process.env.NODE_ENV !== "production" && !this.getRootProps.suppressRefError && !this.props.suppressRefError && Ky(a, this.getRootProps), a;
      if (su(a))
        return /* @__PURE__ */ j1(a, this.getRootProps(cu(a)));
      if (process.env.NODE_ENV !== "production")
        throw new Error("downshift: If you return a non-DOM element, you must apply the getRootProps function");
    }, n;
  })(J3);
  return e.defaultProps = {
    defaultHighlightedIndex: null,
    defaultIsOpen: !1,
    getA11yStatusMessage: Ry,
    itemToString: function(n) {
      return n == null ? "" : (process.env.NODE_ENV !== "production" && Fy(n) && !n.hasOwnProperty("toString") && console.warn("downshift: An object was passed to the default implementation of `itemToString`. You should probably provide your own `itemToString` implementation. Please refer to the `itemToString` API documentation.", "The object that was passed:", n), String(n));
    },
    onStateChange: ft,
    onInputValueChange: ft,
    onUserAction: ft,
    onChange: ft,
    onSelect: ft,
    onOuterClick: ft,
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
    scrollIntoView: iu
  }, e.stateChangeTypes = Wy, e;
})();
process.env.NODE_ENV !== "production" && (Su.propTypes = {
  children: K.func,
  defaultHighlightedIndex: K.number,
  defaultIsOpen: K.bool,
  initialHighlightedIndex: K.number,
  initialSelectedItem: K.any,
  initialInputValue: K.string,
  initialIsOpen: K.bool,
  getA11yStatusMessage: K.func,
  itemToString: K.func,
  onChange: K.func,
  onSelect: K.func,
  onStateChange: K.func,
  onInputValueChange: K.func,
  onUserAction: K.func,
  onOuterClick: K.func,
  selectedItemChanged: K.func,
  stateReducer: K.func,
  itemCount: K.number,
  id: K.string,
  environment: K.shape({
    addEventListener: K.func.isRequired,
    removeEventListener: K.func.isRequired,
    document: K.shape({
      createElement: K.func.isRequired,
      getElementById: K.func.isRequired,
      activeElement: K.any.isRequired,
      body: K.any.isRequired
    }).isRequired,
    Node: K.func.isRequired
  }),
  suppressRefError: K.bool,
  scrollIntoView: K.func,
  // things we keep in state for uncontrolled components
  // but can accept as props for controlled components
  /* eslint-disable react/no-unused-prop-types */
  selectedItem: K.any,
  isOpen: K.bool,
  inputValue: K.string,
  highlightedIndex: K.number,
  labelId: K.string,
  inputId: K.string,
  menuId: K.string,
  getItemId: K.func
  /* eslint-enable react/no-unused-prop-types */
});
function Xs(e, t) {
  var n = t.refKey;
  e || console.error('downshift: The ref prop "' + n + '" from getMenuProps was not applied correctly on your menu element.');
}
function Ky(e, t) {
  var n = t.refKey, r = n !== "ref", o = !su(e);
  o && !r && !Gs.isForwardRef(e) ? console.error("downshift: You returned a non-DOM element. You must specify a refKey in getRootProps") : !o && r && console.error('downshift: You returned a DOM element. You should not specify a refKey in getRootProps. You specified "' + n + '"'), !Gs.isForwardRef(e) && !cu(e)[n] && console.error('downshift: You must apply the ref prop "' + n + '" from getRootProps onto your root element.');
}
var Mu = {
  highlightedIndex: -1,
  isOpen: !1,
  selectedItem: null,
  inputValue: ""
};
function qy(e, t, n) {
  var r = e.props, o = e.type, i = {};
  Object.keys(t).forEach(function(a) {
    Yy(a, e, t, n), n[a] !== t[a] && (i[a] = n[a]);
  }), r.onStateChange && Object.keys(i).length && r.onStateChange(ae({
    type: o
  }, i));
}
function Yy(e, t, n, r) {
  var o = t.props, i = t.type, a = "on" + hi(e) + "Change";
  o[a] && r[e] !== void 0 && r[e] !== n[e] && o[a](ae({
    type: i
  }, r));
}
function Xy(e, t) {
  return t.changes;
}
var Qs = yr(function(e, t) {
  uu(e, t);
}, 200), Qy = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u" ? K1 : ee, Eu = "useId" in me ? function(t) {
  var n = t.id, r = t.labelId, o = t.menuId, i = t.getItemId, a = t.toggleButtonId, s = t.inputId, c = "downshift-" + me.useId();
  n || (n = c);
  var l = ne({
    labelId: r || n + "-label",
    menuId: o || n + "-menu",
    getItemId: i || function(d) {
      return n + "-item-" + d;
    },
    toggleButtonId: a || n + "-toggle-button",
    inputId: s || n + "-input"
  });
  return l.current;
} : function(t) {
  var n = t.id, r = n === void 0 ? "downshift-" + au() : n, o = t.labelId, i = t.menuId, a = t.getItemId, s = t.toggleButtonId, c = t.inputId, l = ne({
    labelId: o || r + "-label",
    menuId: i || r + "-menu",
    getItemId: a || function(d) {
      return r + "-item-" + d;
    },
    toggleButtonId: s || r + "-toggle-button",
    inputId: c || r + "-input"
  });
  return l.current;
};
function fi(e, t, n, r) {
  var o, i;
  if (e === void 0) {
    if (t === void 0)
      throw new Error(r);
    o = n[t], i = t;
  } else
    i = t === void 0 ? n.indexOf(e) : t, o = e;
  return [o, i];
}
function Jy(e) {
  return /^\S{1}$/.test(e);
}
function hi(e) {
  return "" + e.slice(0, 1).toUpperCase() + e.slice(1);
}
function Cr(e) {
  var t = ne(e);
  return t.current = e, t;
}
function Iu(e, t, n, r) {
  var o = ne(), i = ne(), a = ie(function(p, g) {
    i.current = g, p = A2(p, g.props);
    var m = e(p, g), v = g.props.stateReducer(p, ae({}, g, {
      changes: m
    }));
    return v;
  }, [e]), s = Po(a, t, n), c = s[0], l = s[1], d = Cr(t), f = ie(function(p) {
    return l(ae({
      props: d.current
    }, p));
  }, [d]), h = i.current;
  return ee(function() {
    var p = A2(o.current, h?.props), g = h && o.current && !r(p, c);
    g && qy(h, p, c), o.current = c;
  }, [c, h, r]), [c, f];
}
function Pu(e, t, n, r) {
  var o = Iu(e, t, n, r), i = o[0], a = o[1];
  return [A2(i, t), a];
}
var E2 = {
  itemToString: function(t) {
    return t ? String(t) : "";
  },
  itemToKey: function(t) {
    return t;
  },
  stateReducer: Xy,
  scrollIntoView: iu,
  environment: (
    /* istanbul ignore next (ssr) */
    typeof window > "u" ? void 0 : window
  )
};
function Gt(e, t, n) {
  n === void 0 && (n = Mu);
  var r = e["default" + hi(t)];
  return r !== void 0 ? r : n[t];
}
function kn(e, t, n) {
  n === void 0 && (n = Mu);
  var r = e[t];
  if (r !== void 0)
    return r;
  var o = e["initial" + hi(t)];
  return o !== void 0 ? o : Gt(e, t, n);
}
function ku(e) {
  var t = kn(e, "selectedItem"), n = kn(e, "isOpen"), r = eC(e), o = kn(e, "inputValue");
  return {
    highlightedIndex: r < 0 && t && n ? e.items.findIndex(function(i) {
      return e.itemToKey(i) === e.itemToKey(t);
    }) : r,
    isOpen: n,
    selectedItem: t,
    inputValue: o
  };
}
function Tn(e, t, n) {
  var r = e.items, o = e.initialHighlightedIndex, i = e.defaultHighlightedIndex, a = e.isItemDisabled, s = e.itemToKey, c = t.selectedItem, l = t.highlightedIndex;
  return r.length === 0 ? -1 : o !== void 0 && l === o && !a(r[o], o) ? o : i !== void 0 && !a(r[i], i) ? i : c ? r.findIndex(function(d) {
    return s(c) === s(d);
  }) : n < 0 && !a(r[r.length - 1], r.length - 1) ? r.length - 1 : n > 0 && !a(r[0], 0) ? 0 : -1;
}
function Tu(e, t, n) {
  var r = ne({
    isMouseDown: !1,
    isTouchMove: !1,
    isTouchEnd: !1
  });
  return ee(function() {
    if (!e)
      return ft;
    var o = n.map(function(d) {
      return d.current;
    });
    function i() {
      r.current.isTouchEnd = !1, r.current.isMouseDown = !0;
    }
    function a(d) {
      r.current.isMouseDown = !1, q0(d.target, o, e) || t();
    }
    function s() {
      r.current.isTouchEnd = !1, r.current.isTouchMove = !1;
    }
    function c() {
      r.current.isTouchMove = !0;
    }
    function l(d) {
      r.current.isTouchEnd = !0, !r.current.isTouchMove && !q0(d.target, o, e, !1) && t();
    }
    return e.addEventListener("mousedown", i), e.addEventListener("mouseup", a), e.addEventListener("touchstart", s), e.addEventListener("touchmove", c), e.addEventListener("touchend", l), function() {
      e.removeEventListener("mousedown", i), e.removeEventListener("mouseup", a), e.removeEventListener("touchstart", s), e.removeEventListener("touchmove", c), e.removeEventListener("touchend", l);
    };
  }, [n, e, t]), r.current;
}
var wr = function() {
  return ft;
};
process.env.NODE_ENV !== "production" && (wr = function() {
  for (var t = arguments.length, n = new Array(t), r = 0; r < t; r++)
    n[r] = arguments[r];
  var o = ne(n.reduce(function(a, s) {
    return a[s] = {}, a;
  }, {}));
  ee(function() {
    Object.keys(o.current).forEach(function(a) {
      var s = o.current[a];
      if (!Object.keys(s).length) {
        console.error("downshift: You forgot to call the " + a + " getter function on your component / element.");
        return;
      }
      var c = s.suppressRefError, l = s.refKey, d = s.elementRef;
      c || d != null && d.current || console.error('downshift: The ref prop "' + l + '" from ' + a + " was not applied correctly on your element.");
    });
  }, []);
  var i = ie(function(a, s, c, l) {
    o.current[a] = {
      suppressRefError: s,
      refKey: c,
      elementRef: l
    };
  }, []);
  return i;
});
function pi(e, t, n, r) {
  r === void 0 && (r = {});
  var o = r.document, i = j2();
  ee(function() {
    if (!(!e || i || !o)) {
      var a = e(t);
      Qs(a, o);
    }
  }, n), ee(function() {
    return function() {
      Qs.cancel(), $y(o);
    };
  }, [o]);
}
function Hu(e) {
  var t = e.highlightedIndex, n = e.isOpen, r = e.itemRefs, o = e.getItemNodeFromIndex, i = e.menuElement, a = e.scrollIntoView, s = ne(!0);
  return Qy(function() {
    t < 0 || !n || !Object.keys(r.current).length || (s.current === !1 ? s.current = !0 : a(o(t), i));
  }, [t]), s;
}
var br = ft;
process.env.NODE_ENV !== "production" && (br = function(t) {
  var n = t.props, r = t.state, o = ne(n), i = j2();
  ee(function() {
    i || (di(r, o.current, n), o.current = n);
  }, [r, n, i]);
});
function Y0(e, t, n) {
  var r;
  n === void 0 && (n = !0);
  var o = ((r = e.items) == null ? void 0 : r.length) && t >= 0;
  return ae({
    isOpen: !1,
    highlightedIndex: -1
  }, o && ae({
    selectedItem: e.items[t],
    isOpen: Gt(e, "isOpen"),
    highlightedIndex: Gt(e, "highlightedIndex")
  }, n && {
    inputValue: e.itemToString(e.items[t])
  }));
}
function Du(e, t) {
  return e.isOpen === t.isOpen && e.inputValue === t.inputValue && e.highlightedIndex === t.highlightedIndex && e.selectedItem === t.selectedItem;
}
function j2() {
  var e = me.useRef(!0);
  return me.useEffect(function() {
    return e.current = !1, function() {
      e.current = !0;
    };
  }, []), e.current;
}
function X0(e) {
  var t = Gt(e, "highlightedIndex");
  return t > -1 && e.isItemDisabled(e.items[t], t) ? -1 : t;
}
function eC(e) {
  var t = kn(e, "highlightedIndex");
  return t > -1 && e.isItemDisabled(e.items[t], t) ? -1 : t;
}
var A0 = {
  environment: K.shape({
    addEventListener: K.func.isRequired,
    removeEventListener: K.func.isRequired,
    document: K.shape({
      createElement: K.func.isRequired,
      getElementById: K.func.isRequired,
      activeElement: K.any.isRequired,
      body: K.any.isRequired
    }).isRequired,
    Node: K.func.isRequired
  }),
  itemToString: K.func,
  itemToKey: K.func,
  stateReducer: K.func
}, Au = ae({}, A0, {
  getA11yStatusMessage: K.func,
  highlightedIndex: K.number,
  defaultHighlightedIndex: K.number,
  initialHighlightedIndex: K.number,
  isOpen: K.bool,
  defaultIsOpen: K.bool,
  initialIsOpen: K.bool,
  selectedItem: K.any,
  initialSelectedItem: K.any,
  defaultSelectedItem: K.any,
  id: K.string,
  labelId: K.string,
  menuId: K.string,
  getItemId: K.func,
  toggleButtonId: K.string,
  onSelectedItemChange: K.func,
  onHighlightedIndexChange: K.func,
  onStateChange: K.func,
  onIsOpenChange: K.func,
  scrollIntoView: K.func
});
function Nu(e, t, n) {
  var r = t.type, o = t.props, i;
  switch (r) {
    case n.ItemMouseMove:
      i = {
        highlightedIndex: t.disabled ? -1 : t.index
      };
      break;
    case n.MenuMouseLeave:
      i = {
        highlightedIndex: -1
      };
      break;
    case n.ToggleButtonClick:
    case n.FunctionToggleMenu:
      i = {
        isOpen: !e.isOpen,
        highlightedIndex: e.isOpen ? -1 : Tn(o, e, 0)
      };
      break;
    case n.FunctionOpenMenu:
      i = {
        isOpen: !0,
        highlightedIndex: Tn(o, e, 0)
      };
      break;
    case n.FunctionCloseMenu:
      i = {
        isOpen: !1
      };
      break;
    case n.FunctionSetHighlightedIndex:
      i = {
        highlightedIndex: o.isItemDisabled(o.items[t.highlightedIndex], t.highlightedIndex) ? -1 : t.highlightedIndex
      };
      break;
    case n.FunctionSetInputValue:
      i = {
        inputValue: t.inputValue
      };
      break;
    case n.FunctionReset:
      i = {
        highlightedIndex: X0(o),
        isOpen: Gt(o, "isOpen"),
        selectedItem: Gt(o, "selectedItem"),
        inputValue: Gt(o, "inputValue")
      };
      break;
    default:
      throw new Error("Reducer called without proper action type.");
  }
  return ae({}, e, i);
}
function tC(e) {
  for (var t = e.keysSoFar, n = e.highlightedIndex, r = e.items, o = e.itemToString, i = e.isItemDisabled, a = t.toLowerCase(), s = 0; s < r.length; s++) {
    var c = (s + n + (t.length < 2 ? 1 : 0)) % r.length, l = r[c];
    if (l !== void 0 && o(l).toLowerCase().startsWith(a) && !i(l, c))
      return c;
  }
  return n;
}
var nC = oe(oe({}, Au), { items: K.array.isRequired, isItemDisabled: K.func }), rC = oe(oe({}, E2), { isItemDisabled: function() {
  return !1;
} }), Ru = ft;
process.env.NODE_ENV !== "production" && (Ru = function(e, t) {
  K.checkPropTypes(nC, e, "prop", t.name);
});
var N0 = process.env.NODE_ENV !== "production" ? "__togglebutton_click__" : 0, mi = process.env.NODE_ENV !== "production" ? "__togglebutton_keydown_arrow_down__" : 1, gi = process.env.NODE_ENV !== "production" ? "__togglebutton_keydown_arrow_up__" : 2, Q0 = process.env.NODE_ENV !== "production" ? "__togglebutton_keydown_character__" : 3, vi = process.env.NODE_ENV !== "production" ? "__togglebutton_keydown_escape__" : 4, yi = process.env.NODE_ENV !== "production" ? "__togglebutton_keydown_home__" : 5, Ci = process.env.NODE_ENV !== "production" ? "__togglebutton_keydown_end__" : 6, wi = process.env.NODE_ENV !== "production" ? "__togglebutton_keydown_enter__" : 7, bi = process.env.NODE_ENV !== "production" ? "__togglebutton_keydown_space_button__" : 8, xi = process.env.NODE_ENV !== "production" ? "__togglebutton_keydown_page_up__" : 9, _i = process.env.NODE_ENV !== "production" ? "__togglebutton_keydown_page_down__" : 10, J0 = process.env.NODE_ENV !== "production" ? "__togglebutton_blur__" : 11, Ou = process.env.NODE_ENV !== "production" ? "__menu_mouse_leave__" : 12, Bu = process.env.NODE_ENV !== "production" ? "__item_mouse_move__" : 13, Li = process.env.NODE_ENV !== "production" ? "__item_click__" : 14, Fu = process.env.NODE_ENV !== "production" ? "__function_toggle_menu__" : 15, Vu = process.env.NODE_ENV !== "production" ? "__function_open_menu__" : 16, $u = process.env.NODE_ENV !== "production" ? "__function_close_menu__" : 17, Wu = process.env.NODE_ENV !== "production" ? "__function_set_highlighted_index__" : 18, Si = process.env.NODE_ENV !== "production" ? "__function_select_item__" : 19, _o = process.env.NODE_ENV !== "production" ? "__function_set_input_value__" : 20, Zu = process.env.NODE_ENV !== "production" ? "__function_reset__" : 21, zu = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  FunctionCloseMenu: $u,
  FunctionOpenMenu: Vu,
  FunctionReset: Zu,
  FunctionSelectItem: Si,
  FunctionSetHighlightedIndex: Wu,
  FunctionSetInputValue: _o,
  FunctionToggleMenu: Fu,
  ItemClick: Li,
  ItemMouseMove: Bu,
  MenuMouseLeave: Ou,
  ToggleButtonBlur: J0,
  ToggleButtonClick: N0,
  ToggleButtonKeyDownArrowDown: mi,
  ToggleButtonKeyDownArrowUp: gi,
  ToggleButtonKeyDownCharacter: Q0,
  ToggleButtonKeyDownEnd: Ci,
  ToggleButtonKeyDownEnter: wi,
  ToggleButtonKeyDownEscape: vi,
  ToggleButtonKeyDownHome: yi,
  ToggleButtonKeyDownPageDown: _i,
  ToggleButtonKeyDownPageUp: xi,
  ToggleButtonKeyDownSpaceButton: bi
});
function oC(e, t) {
  var n, r = t.type, o = t.props, i = t.altKey, a;
  switch (r) {
    case Li:
      a = {
        isOpen: Gt(o, "isOpen"),
        highlightedIndex: X0(o),
        selectedItem: o.items[t.index]
      };
      break;
    case Q0:
      {
        var s = t.key, c = "" + e.inputValue + s, l = !e.isOpen && e.selectedItem ? o.items.findIndex(function(p) {
          return o.itemToKey(p) === o.itemToKey(e.selectedItem);
        }) : e.highlightedIndex, d = tC({
          keysSoFar: c,
          highlightedIndex: l,
          items: o.items,
          itemToString: o.itemToString,
          isItemDisabled: o.isItemDisabled
        });
        a = {
          inputValue: c,
          highlightedIndex: d,
          isOpen: !0
        };
      }
      break;
    case mi:
      {
        var f = e.isOpen ? Dt(e.highlightedIndex, 1, o.items, o.isItemDisabled) : i && e.selectedItem == null ? -1 : Tn(o, e, 1);
        a = {
          highlightedIndex: f,
          isOpen: !0
        };
      }
      break;
    case gi:
      if (e.isOpen && i)
        a = Y0(o, e.highlightedIndex, !1);
      else {
        var h = e.isOpen ? Dt(e.highlightedIndex, -1, o.items, o.isItemDisabled) : Tn(o, e, -1);
        a = {
          highlightedIndex: h,
          isOpen: !0
        };
      }
      break;
    // only triggered when menu is open.
    case wi:
    case bi:
      a = Y0(o, e.highlightedIndex, !1);
      break;
    case yi:
      a = {
        highlightedIndex: Cn(0, !1, o.items, o.isItemDisabled),
        isOpen: !0
      };
      break;
    case Ci:
      a = {
        highlightedIndex: Cn(o.items.length - 1, !0, o.items, o.isItemDisabled),
        isOpen: !0
      };
      break;
    case xi:
      a = {
        highlightedIndex: Dt(e.highlightedIndex, -10, o.items, o.isItemDisabled)
      };
      break;
    case _i:
      a = {
        highlightedIndex: Dt(e.highlightedIndex, 10, o.items, o.isItemDisabled)
      };
      break;
    case vi:
      a = {
        isOpen: !1,
        highlightedIndex: -1
      };
      break;
    case J0:
      a = ae({
        isOpen: !1,
        highlightedIndex: -1
      }, e.highlightedIndex >= 0 && ((n = o.items) == null ? void 0 : n.length) && {
        selectedItem: o.items[e.highlightedIndex]
      });
      break;
    case Si:
      a = {
        selectedItem: t.selectedItem
      };
      break;
    default:
      return Nu(e, t, zu);
  }
  return ae({}, e, a);
}
var iC = ["onClick"], aC = ["onMouseLeave", "refKey", "ref"], sC = ["onBlur", "onClick", "onPress", "onKeyDown", "refKey", "ref"], cC = ["item", "index", "onMouseMove", "onClick", "onMouseDown", "onPress", "refKey", "disabled", "ref"];
tn.stateChangeTypes = zu;
function tn(e) {
  e === void 0 && (e = {}), Ru(e, tn);
  var t = ae({}, rC, e), n = t.scrollIntoView, r = t.environment, o = t.getA11yStatusMessage, i = Pu(oC, t, ku, Du), a = i[0], s = i[1], c = a.isOpen, l = a.highlightedIndex, d = a.selectedItem, f = a.inputValue, h = ne(null), p = ne(null), g = ne({}), m = ne(null), v = Eu(t), x = Cr({
    state: a,
    props: t
  }), C = ie(function(N) {
    return g.current[v.getItemId(N)];
  }, [v]);
  pi(o, a, [c, l, d, f], r);
  var y = Hu({
    menuElement: p.current,
    highlightedIndex: l,
    isOpen: c,
    itemRefs: g,
    scrollIntoView: n,
    getItemNodeFromIndex: C
  });
  ee(function() {
    return m.current = yr(function(N) {
      N({
        type: _o,
        inputValue: ""
      });
    }, 500), function() {
      m.current.cancel();
    };
  }, []), ee(function() {
    f && m.current(s);
  }, [s, f]), br({
    props: t,
    state: a
  }), ee(function() {
    var N = kn(t, "isOpen");
    N && h.current && h.current.focus();
  }, []);
  var w = Tu(r, ie(function() {
    x.current.state.isOpen && s({
      type: J0
    });
  }, [s, x]), Nt(function() {
    return [p, h];
  }, [p.current, h.current])), b = wr("getMenuProps", "getToggleButtonProps");
  ee(function() {
    c || (g.current = {});
  }, [c]);
  var I = Nt(function() {
    return {
      ArrowDown: function(W) {
        W.preventDefault(), s({
          type: mi,
          altKey: W.altKey
        });
      },
      ArrowUp: function(W) {
        W.preventDefault(), s({
          type: gi,
          altKey: W.altKey
        });
      },
      Home: function(W) {
        W.preventDefault(), s({
          type: yi
        });
      },
      End: function(W) {
        W.preventDefault(), s({
          type: Ci
        });
      },
      Escape: function() {
        x.current.state.isOpen && s({
          type: vi
        });
      },
      Enter: function(W) {
        W.preventDefault(), s({
          type: x.current.state.isOpen ? wi : N0
        });
      },
      PageUp: function(W) {
        x.current.state.isOpen && (W.preventDefault(), s({
          type: xi
        }));
      },
      PageDown: function(W) {
        x.current.state.isOpen && (W.preventDefault(), s({
          type: _i
        }));
      },
      " ": function(W) {
        W.preventDefault();
        var S = x.current.state;
        if (!S.isOpen) {
          s({
            type: N0
          });
          return;
        }
        S.inputValue ? s({
          type: Q0,
          key: " "
        }) : s({
          type: bi
        });
      }
    };
  }, [s, x]), D = ie(function() {
    s({
      type: Fu
    });
  }, [s]), Z = ie(function() {
    s({
      type: $u
    });
  }, [s]), $ = ie(function() {
    s({
      type: Vu
    });
  }, [s]), V = ie(function(N) {
    s({
      type: Wu,
      highlightedIndex: N
    });
  }, [s]), M = ie(function(N) {
    s({
      type: Si,
      selectedItem: N
    });
  }, [s]), T = ie(function() {
    s({
      type: Zu
    });
  }, [s]), H = ie(function(N) {
    s({
      type: _o,
      inputValue: N
    });
  }, [s]), _ = ie(function(N) {
    var W = N === void 0 ? {} : N, S = W.onClick, E = ht(W, iC), B = function() {
      var z;
      (z = h.current) == null || z.focus();
    };
    return ae({
      id: v.labelId,
      htmlFor: v.toggleButtonId,
      onClick: Se(S, B)
    }, E);
  }, [v]), k = ie(function(N, W) {
    var S, E = N === void 0 ? {} : N, B = E.onMouseLeave, F = E.refKey, z = F === void 0 ? "ref" : F, q = E.ref, Y = ht(E, aC), Q = W === void 0 ? {} : W, j = Q.suppressRefError, re = j === void 0 ? !1 : j, te = function() {
      s({
        type: Ou
      });
    };
    return b("getMenuProps", re, z, p), ae((S = {}, S[z] = Ht(q, function(de) {
      p.current = de;
    }), S.id = v.menuId, S.role = "listbox", S["aria-labelledby"] = Y && Y["aria-label"] ? void 0 : "" + v.labelId, S.onMouseLeave = Se(B, te), S), Y);
  }, [s, b, v]), R = ie(function(N, W) {
    var S, E = N === void 0 ? {} : N, B = E.onBlur, F = E.onClick;
    E.onPress;
    var z = E.onKeyDown, q = E.refKey, Y = q === void 0 ? "ref" : q, Q = E.ref, j = ht(E, sC), re = W === void 0 ? {} : W, te = re.suppressRefError, de = te === void 0 ? !1 : te, U = x.current.state, we = function() {
      s({
        type: N0
      });
    }, J = function() {
      U.isOpen && !w.isMouseDown && s({
        type: J0
      });
    }, We = function($e) {
      var Oe = r2($e);
      Oe && I[Oe] ? I[Oe]($e) : Jy(Oe) && s({
        type: Q0,
        key: Oe
      });
    }, le = ae((S = {}, S[Y] = Ht(Q, function(ve) {
      h.current = ve;
    }), S["aria-activedescendant"] = U.isOpen && U.highlightedIndex > -1 ? v.getItemId(U.highlightedIndex) : "", S["aria-controls"] = v.menuId, S["aria-expanded"] = x.current.state.isOpen, S["aria-haspopup"] = "listbox", S["aria-labelledby"] = j && j["aria-label"] ? void 0 : "" + v.labelId, S.id = v.toggleButtonId, S.role = "combobox", S.tabIndex = 0, S.onBlur = Se(B, J), S), j);
    return j.disabled || (le.onClick = Se(F, we), le.onKeyDown = Se(z, We)), b("getToggleButtonProps", de, Y, h), le;
  }, [s, v, x, w, b, I]), L = ie(function(N) {
    var W, S = N === void 0 ? {} : N, E = S.item, B = S.index, F = S.onMouseMove, z = S.onClick, q = S.onMouseDown;
    S.onPress;
    var Y = S.refKey, Q = Y === void 0 ? "ref" : Y, j = S.disabled, re = S.ref, te = ht(S, cC);
    j !== void 0 && console.warn('Passing "disabled" as an argument to getItemProps is not supported anymore. Please use the isItemDisabled prop from useSelect.');
    var de = x.current, U = de.state, we = de.props, J = fi(E, B, we.items, "Pass either item or index to getItemProps!"), We = J[0], le = J[1], ve = we.isItemDisabled(We, le), $e = function() {
      w.isTouchEnd || le === U.highlightedIndex || (y.current = !1, s({
        type: Bu,
        index: le,
        disabled: ve
      }));
    }, Oe = function() {
      s({
        type: Li,
        index: le
      });
    }, en = function(Bt) {
      return Bt.preventDefault();
    }, Ze = ae((W = {}, W[Q] = Ht(re, function(qe) {
      qe && (g.current[v.getItemId(le)] = qe);
    }), W["aria-disabled"] = ve, W["aria-selected"] = We === U.selectedItem, W.id = v.getItemId(le), W.role = "option", W), te);
    return ve || (Ze.onClick = Se(z, Oe)), Ze.onMouseMove = Se(F, $e), Ze.onMouseDown = Se(q, en), Ze;
  }, [x, v, w, y, s]);
  return {
    // prop getters.
    getToggleButtonProps: R,
    getLabelProps: _,
    getMenuProps: k,
    getItemProps: L,
    // actions.
    toggleMenu: D,
    openMenu: $,
    closeMenu: Z,
    setHighlightedIndex: V,
    selectItem: M,
    reset: T,
    setInputValue: H,
    // state.
    highlightedIndex: l,
    isOpen: c,
    selectedItem: d,
    inputValue: f
  };
}
var Mi = process.env.NODE_ENV !== "production" ? "__input_keydown_arrow_down__" : 0, Ei = process.env.NODE_ENV !== "production" ? "__input_keydown_arrow_up__" : 1, Ii = process.env.NODE_ENV !== "production" ? "__input_keydown_escape__" : 2, Pi = process.env.NODE_ENV !== "production" ? "__input_keydown_home__" : 3, ki = process.env.NODE_ENV !== "production" ? "__input_keydown_end__" : 4, Ti = process.env.NODE_ENV !== "production" ? "__input_keydown_page_up__" : 5, Hi = process.env.NODE_ENV !== "production" ? "__input_keydown_page_down__" : 6, Di = process.env.NODE_ENV !== "production" ? "__input_keydown_enter__" : 7, Ai = process.env.NODE_ENV !== "production" ? "__input_change__" : 8, er = process.env.NODE_ENV !== "production" ? "__input_blur__" : 9, Ni = process.env.NODE_ENV !== "production" ? "__input_click__" : 10, Gu = process.env.NODE_ENV !== "production" ? "__menu_mouse_leave__" : 11, Uu = process.env.NODE_ENV !== "production" ? "__item_mouse_move__" : 12, Ri = process.env.NODE_ENV !== "production" ? "__item_click__" : 13, ju = process.env.NODE_ENV !== "production" ? "__togglebutton_click__" : 14, Ku = process.env.NODE_ENV !== "production" ? "__function_toggle_menu__" : 15, qu = process.env.NODE_ENV !== "production" ? "__function_open_menu__" : 16, Yu = process.env.NODE_ENV !== "production" ? "__function_close_menu__" : 17, Xu = process.env.NODE_ENV !== "production" ? "__function_set_highlighted_index__" : 18, Oi = process.env.NODE_ENV !== "production" ? "__function_select_item__" : 19, Qu = process.env.NODE_ENV !== "production" ? "__function_set_input_value__" : 20, Ju = process.env.NODE_ENV !== "production" ? "__function_reset__" : 21, Bi = process.env.NODE_ENV !== "production" ? "__controlled_prop_updated_selected_item__" : 22, e3 = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  ControlledPropUpdatedSelectedItem: Bi,
  FunctionCloseMenu: Yu,
  FunctionOpenMenu: qu,
  FunctionReset: Ju,
  FunctionSelectItem: Oi,
  FunctionSetHighlightedIndex: Xu,
  FunctionSetInputValue: Qu,
  FunctionToggleMenu: Ku,
  InputBlur: er,
  InputChange: Ai,
  InputClick: Ni,
  InputKeyDownArrowDown: Mi,
  InputKeyDownArrowUp: Ei,
  InputKeyDownEnd: ki,
  InputKeyDownEnter: Di,
  InputKeyDownEscape: Ii,
  InputKeyDownHome: Pi,
  InputKeyDownPageDown: Hi,
  InputKeyDownPageUp: Ti,
  ItemClick: Ri,
  ItemMouseMove: Uu,
  MenuMouseLeave: Gu,
  ToggleButtonClick: ju
});
function lC(e) {
  var t = ku(e), n = t.selectedItem, r = t.inputValue;
  return r === "" && n && e.defaultInputValue === void 0 && e.initialInputValue === void 0 && e.inputValue === void 0 && (r = e.itemToString(n)), ae({}, t, {
    inputValue: r
  });
}
var uC = ae({}, Au, {
  items: K.array.isRequired,
  isItemDisabled: K.func,
  inputValue: K.string,
  defaultInputValue: K.string,
  initialInputValue: K.string,
  inputId: K.string,
  onInputValueChange: K.func
});
function dC(e, t, n, r) {
  var o = ne(), i = Iu(e, t, n, r), a = i[0], s = i[1], c = j2();
  return ee(function() {
    if (K0(t, "selectedItem")) {
      if (!c) {
        var l = t.itemToKey(t.selectedItem) !== t.itemToKey(o.current);
        l && s({
          type: Bi,
          inputValue: t.itemToString(t.selectedItem)
        });
      }
      o.current = a.selectedItem === o.current ? t.selectedItem : a.selectedItem;
    }
  }, [a.selectedItem, t.selectedItem]), [A2(a, t), s];
}
var t3 = ft;
process.env.NODE_ENV !== "production" && (t3 = function(t, n) {
  K.checkPropTypes(uC, t, "prop", n.name);
});
var fC = ae({}, E2, {
  isItemDisabled: function() {
    return !1;
  }
});
function hC(e, t) {
  var n, r = t.type, o = t.props, i = t.altKey, a;
  switch (r) {
    case Ri:
      a = {
        isOpen: Gt(o, "isOpen"),
        highlightedIndex: X0(o),
        selectedItem: o.items[t.index],
        inputValue: o.itemToString(o.items[t.index])
      };
      break;
    case Mi:
      e.isOpen ? a = {
        highlightedIndex: Dt(e.highlightedIndex, 1, o.items, o.isItemDisabled, !0)
      } : a = {
        highlightedIndex: i && e.selectedItem == null ? -1 : Tn(o, e, 1),
        isOpen: o.items.length >= 0
      };
      break;
    case Ei:
      e.isOpen ? i ? a = Y0(o, e.highlightedIndex) : a = {
        highlightedIndex: Dt(e.highlightedIndex, -1, o.items, o.isItemDisabled, !0)
      } : a = {
        highlightedIndex: Tn(o, e, -1),
        isOpen: o.items.length >= 0
      };
      break;
    case Di:
      a = Y0(o, e.highlightedIndex);
      break;
    case Ii:
      a = ae({
        isOpen: !1,
        highlightedIndex: -1
      }, !e.isOpen && {
        selectedItem: null,
        inputValue: ""
      });
      break;
    case Ti:
      a = {
        highlightedIndex: Dt(e.highlightedIndex, -10, o.items, o.isItemDisabled, !0)
      };
      break;
    case Hi:
      a = {
        highlightedIndex: Dt(e.highlightedIndex, 10, o.items, o.isItemDisabled, !0)
      };
      break;
    case Pi:
      a = {
        highlightedIndex: Cn(0, !1, o.items, o.isItemDisabled)
      };
      break;
    case ki:
      a = {
        highlightedIndex: Cn(o.items.length - 1, !0, o.items, o.isItemDisabled)
      };
      break;
    case er:
      a = ae({
        isOpen: !1,
        highlightedIndex: -1
      }, e.highlightedIndex >= 0 && ((n = o.items) == null ? void 0 : n.length) && t.selectItem && {
        selectedItem: o.items[e.highlightedIndex],
        inputValue: o.itemToString(o.items[e.highlightedIndex])
      });
      break;
    case Ai:
      a = {
        isOpen: !0,
        highlightedIndex: X0(o),
        inputValue: t.inputValue
      };
      break;
    case Ni:
      a = {
        isOpen: !e.isOpen,
        highlightedIndex: e.isOpen ? -1 : Tn(o, e, 0)
      };
      break;
    case Oi:
      a = {
        selectedItem: t.selectedItem,
        inputValue: o.itemToString(t.selectedItem)
      };
      break;
    case Bi:
      a = {
        inputValue: t.inputValue
      };
      break;
    default:
      return Nu(e, t, e3);
  }
  return ae({}, e, a);
}
var pC = ["onMouseLeave", "refKey", "ref"], mC = ["item", "index", "refKey", "ref", "onMouseMove", "onMouseDown", "onClick", "onPress", "disabled"], gC = ["onClick", "onPress", "refKey", "ref"], vC = ["onKeyDown", "onChange", "onInput", "onBlur", "onChangeText", "onClick", "refKey", "ref"];
Vt.stateChangeTypes = e3;
function Vt(e) {
  e === void 0 && (e = {}), t3(e, Vt);
  var t = ae({}, fC, e), n = t.items, r = t.scrollIntoView, o = t.environment, i = t.getA11yStatusMessage, a = dC(hC, t, lC, Du), s = a[0], c = a[1], l = s.isOpen, d = s.highlightedIndex, f = s.selectedItem, h = s.inputValue, p = ne(null), g = ne({}), m = ne(null), v = ne(null), x = j2(), C = Eu(t), y = ne(), w = Cr({
    state: s,
    props: t
  }), b = ie(function(B) {
    return g.current[C.getItemId(B)];
  }, [C]);
  pi(i, s, [l, d, f, h], o);
  var I = Hu({
    menuElement: p.current,
    highlightedIndex: d,
    isOpen: l,
    itemRefs: g,
    scrollIntoView: r,
    getItemNodeFromIndex: b
  });
  br({
    props: t,
    state: s
  }), ee(function() {
    var B = kn(t, "isOpen");
    B && m.current && m.current.focus();
  }, []), ee(function() {
    x || (y.current = n.length);
  });
  var D = Tu(o, ie(function() {
    w.current.state.isOpen && c({
      type: er,
      selectItem: !1
    });
  }, [c, w]), Nt(function() {
    return [p, v, m];
  }, [p.current, v.current, m.current])), Z = wr("getInputProps", "getMenuProps");
  ee(function() {
    l || (g.current = {});
  }, [l]), ee(function() {
    var B;
    !l || !(o != null && o.document) || !(m != null && (B = m.current) != null && B.focus) || o.document.activeElement !== m.current && m.current.focus();
  }, [l, o]);
  var $ = Nt(function() {
    return {
      ArrowDown: function(F) {
        F.preventDefault(), c({
          type: Mi,
          altKey: F.altKey
        });
      },
      ArrowUp: function(F) {
        F.preventDefault(), c({
          type: Ei,
          altKey: F.altKey
        });
      },
      Home: function(F) {
        w.current.state.isOpen && (F.preventDefault(), c({
          type: Pi
        }));
      },
      End: function(F) {
        w.current.state.isOpen && (F.preventDefault(), c({
          type: ki
        }));
      },
      Escape: function(F) {
        var z = w.current.state;
        (z.isOpen || z.inputValue || z.selectedItem || z.highlightedIndex > -1) && (F.preventDefault(), c({
          type: Ii
        }));
      },
      Enter: function(F) {
        var z = w.current.state;
        !z.isOpen || F.which === 229 || (F.preventDefault(), c({
          type: Di
        }));
      },
      PageUp: function(F) {
        w.current.state.isOpen && (F.preventDefault(), c({
          type: Ti
        }));
      },
      PageDown: function(F) {
        w.current.state.isOpen && (F.preventDefault(), c({
          type: Hi
        }));
      }
    };
  }, [c, w]), V = ie(function(B) {
    return ae({
      id: C.labelId,
      htmlFor: C.inputId
    }, B);
  }, [C]), M = ie(function(B, F) {
    var z, q = B === void 0 ? {} : B, Y = q.onMouseLeave, Q = q.refKey, j = Q === void 0 ? "ref" : Q, re = q.ref, te = ht(q, pC), de = F === void 0 ? {} : F, U = de.suppressRefError, we = U === void 0 ? !1 : U;
    return Z("getMenuProps", we, j, p), ae((z = {}, z[j] = Ht(re, function(J) {
      p.current = J;
    }), z.id = C.menuId, z.role = "listbox", z["aria-labelledby"] = te && te["aria-label"] ? void 0 : "" + C.labelId, z.onMouseLeave = Se(Y, function() {
      c({
        type: Gu
      });
    }), z), te);
  }, [c, Z, C]), T = ie(function(B) {
    var F, z, q = B === void 0 ? {} : B, Y = q.item, Q = q.index, j = q.refKey, re = j === void 0 ? "ref" : j, te = q.ref, de = q.onMouseMove, U = q.onMouseDown, we = q.onClick;
    q.onPress;
    var J = q.disabled, We = ht(q, mC);
    J !== void 0 && console.warn('Passing "disabled" as an argument to getItemProps is not supported anymore. Please use the isItemDisabled prop from useCombobox.');
    var le = w.current, ve = le.props, $e = le.state, Oe = fi(Y, Q, ve.items, "Pass either item or index to getItemProps!"), en = Oe[0], Ze = Oe[1], qe = ve.isItemDisabled(en, Ze), Bt = "onClick", Ct = we, Ge = function() {
      D.isTouchEnd || Ze === $e.highlightedIndex || (I.current = !1, c({
        type: Uu,
        index: Ze,
        disabled: qe
      }));
    }, Lt = function() {
      c({
        type: Ri,
        index: Ze
      });
    }, wt = function(t0) {
      return t0.preventDefault();
    };
    return ae((F = {}, F[re] = Ht(te, function(pt) {
      pt && (g.current[C.getItemId(Ze)] = pt);
    }), F["aria-disabled"] = qe, F["aria-selected"] = Ze === $e.highlightedIndex, F.id = C.getItemId(Ze), F.role = "option", F), !qe && (z = {}, z[Bt] = Se(Ct, Lt), z), {
      onMouseMove: Se(de, Ge),
      onMouseDown: Se(U, wt)
    }, We);
  }, [c, C, w, D, I]), H = ie(function(B) {
    var F, z = B === void 0 ? {} : B, q = z.onClick;
    z.onPress;
    var Y = z.refKey, Q = Y === void 0 ? "ref" : Y, j = z.ref, re = ht(z, gC), te = w.current.state, de = function() {
      c({
        type: ju
      });
    };
    return ae((F = {}, F[Q] = Ht(j, function(U) {
      v.current = U;
    }), F["aria-controls"] = C.menuId, F["aria-expanded"] = te.isOpen, F.id = C.toggleButtonId, F.tabIndex = -1, F), !re.disabled && ae({}, {
      onClick: Se(q, de)
    }), re);
  }, [c, w, C]), _ = ie(function(B, F) {
    var z, q = B === void 0 ? {} : B, Y = q.onKeyDown, Q = q.onChange, j = q.onInput, re = q.onBlur;
    q.onChangeText;
    var te = q.onClick, de = q.refKey, U = de === void 0 ? "ref" : de, we = q.ref, J = ht(q, vC), We = F === void 0 ? {} : F, le = We.suppressRefError, ve = le === void 0 ? !1 : le;
    Z("getInputProps", ve, U, m);
    var $e = w.current.state, Oe = function(wt) {
      var pt = r2(wt);
      pt && $[pt] && $[pt](wt);
    }, en = function(wt) {
      c({
        type: Ai,
        inputValue: wt.target.value
      });
    }, Ze = function(wt) {
      if (o != null && o.document && $e.isOpen && !D.isMouseDown) {
        var pt = wt.relatedTarget === null && o.document.activeElement !== o.document.body;
        c({
          type: er,
          selectItem: !pt
        });
      }
    }, qe = function() {
      c({
        type: Ni
      });
    }, Bt = "onChange", Ct = {};
    if (!J.disabled) {
      var Ge;
      Ct = (Ge = {}, Ge[Bt] = Se(Q, j, en), Ge.onKeyDown = Se(Y, Oe), Ge.onBlur = Se(re, Ze), Ge.onClick = Se(te, qe), Ge);
    }
    return ae((z = {}, z[U] = Ht(we, function(Lt) {
      m.current = Lt;
    }), z["aria-activedescendant"] = $e.isOpen && $e.highlightedIndex > -1 ? C.getItemId($e.highlightedIndex) : "", z["aria-autocomplete"] = "list", z["aria-controls"] = C.menuId, z["aria-expanded"] = $e.isOpen, z["aria-labelledby"] = J && J["aria-label"] ? void 0 : C.labelId, z.autoComplete = "off", z.id = C.inputId, z.role = "combobox", z.value = $e.inputValue, z), Ct, J);
  }, [c, C, o, $, w, D, Z]), k = ie(function() {
    c({
      type: Ku
    });
  }, [c]), R = ie(function() {
    c({
      type: Yu
    });
  }, [c]), L = ie(function() {
    c({
      type: qu
    });
  }, [c]), N = ie(function(B) {
    c({
      type: Xu,
      highlightedIndex: B
    });
  }, [c]), W = ie(function(B) {
    c({
      type: Oi,
      selectedItem: B
    });
  }, [c]), S = ie(function(B) {
    c({
      type: Qu,
      inputValue: B
    });
  }, [c]), E = ie(function() {
    c({
      type: Ju
    });
  }, [c]);
  return {
    // prop getters.
    getItemProps: T,
    getLabelProps: V,
    getMenuProps: M,
    getInputProps: _,
    getToggleButtonProps: H,
    // actions.
    toggleMenu: k,
    openMenu: L,
    closeMenu: R,
    setHighlightedIndex: N,
    setInputValue: S,
    selectItem: W,
    reset: E,
    // state.
    highlightedIndex: d,
    isOpen: l,
    selectedItem: f,
    inputValue: h
  };
}
var n3 = {
  activeIndex: -1,
  selectedItems: []
};
function Js(e, t) {
  return kn(e, t, n3);
}
function e1(e, t) {
  return Gt(e, t, n3);
}
function yC(e) {
  var t = Js(e, "activeIndex"), n = Js(e, "selectedItems");
  return {
    activeIndex: t,
    selectedItems: n
  };
}
function t1(e) {
  if (e.shiftKey || e.metaKey || e.ctrlKey || e.altKey)
    return !1;
  var t = e.target;
  return !(t instanceof HTMLInputElement && // if element is a text input
  t.value !== "" && // and we have text in it
  // and cursor is either not at the start or is currently highlighting text.
  (t.selectionStart !== 0 || t.selectionEnd !== 0));
}
function CC(e, t) {
  return e.selectedItems === t.selectedItems && e.activeIndex === t.activeIndex;
}
var wC = {
  stateReducer: A0.stateReducer,
  itemToKey: A0.itemToKey,
  environment: A0.environment,
  selectedItems: K.array,
  initialSelectedItems: K.array,
  defaultSelectedItems: K.array,
  getA11yStatusMessage: K.func,
  activeIndex: K.number,
  initialActiveIndex: K.number,
  defaultActiveIndex: K.number,
  onActiveIndexChange: K.func,
  onSelectedItemsChange: K.func,
  keyNavigationNext: K.string,
  keyNavigationPrevious: K.string
}, bC = {
  itemToKey: E2.itemToKey,
  stateReducer: E2.stateReducer,
  environment: E2.environment,
  keyNavigationNext: "ArrowRight",
  keyNavigationPrevious: "ArrowLeft"
}, r3 = ft;
process.env.NODE_ENV !== "production" && (r3 = function(t, n) {
  K.checkPropTypes(wC, t, "prop", n.name);
});
var Fi = process.env.NODE_ENV !== "production" ? "__selected_item_click__" : 0, Vi = process.env.NODE_ENV !== "production" ? "__selected_item_keydown_delete__" : 1, $i = process.env.NODE_ENV !== "production" ? "__selected_item_keydown_backspace__" : 2, Wi = process.env.NODE_ENV !== "production" ? "__selected_item_keydown_navigation_next__" : 3, Zi = process.env.NODE_ENV !== "production" ? "__selected_item_keydown_navigation_previous__" : 4, zi = process.env.NODE_ENV !== "production" ? "__dropdown_keydown_navigation_previous__" : 5, Gi = process.env.NODE_ENV !== "production" ? "__dropdown_keydown_backspace__" : 6, Ui = process.env.NODE_ENV !== "production" ? "__dropdown_click__" : 7, ji = process.env.NODE_ENV !== "production" ? "__function_add_selected_item__" : 8, Ki = process.env.NODE_ENV !== "production" ? "__function_remove_selected_item__" : 9, qi = process.env.NODE_ENV !== "production" ? "__function_set_selected_items__" : 10, Yi = process.env.NODE_ENV !== "production" ? "__function_set_active_index__" : 11, Xi = process.env.NODE_ENV !== "production" ? "__function_reset__" : 12, xC = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  DropdownClick: Ui,
  DropdownKeyDownBackspace: Gi,
  DropdownKeyDownNavigationPrevious: zi,
  FunctionAddSelectedItem: ji,
  FunctionRemoveSelectedItem: Ki,
  FunctionReset: Xi,
  FunctionSetActiveIndex: Yi,
  FunctionSetSelectedItems: qi,
  SelectedItemClick: Fi,
  SelectedItemKeyDownBackspace: $i,
  SelectedItemKeyDownDelete: Vi,
  SelectedItemKeyDownNavigationNext: Wi,
  SelectedItemKeyDownNavigationPrevious: Zi
});
function _C(e, t) {
  var n = t.type, r = t.index, o = t.props, i = t.selectedItem, a = e.activeIndex, s = e.selectedItems, c;
  switch (n) {
    case Fi:
      c = {
        activeIndex: r
      };
      break;
    case Zi:
      c = {
        activeIndex: a - 1 < 0 ? 0 : a - 1
      };
      break;
    case Wi:
      c = {
        activeIndex: a + 1 >= s.length ? -1 : a + 1
      };
      break;
    case $i:
    case Vi: {
      if (a < 0)
        break;
      var l = a;
      s.length === 1 ? l = -1 : a === s.length - 1 && (l = s.length - 2), c = ae({
        selectedItems: [].concat(s.slice(0, a), s.slice(a + 1))
      }, {
        activeIndex: l
      });
      break;
    }
    case zi:
      c = {
        activeIndex: s.length - 1
      };
      break;
    case Gi:
      c = {
        selectedItems: s.slice(0, s.length - 1)
      };
      break;
    case ji:
      c = {
        selectedItems: [].concat(s, [i])
      };
      break;
    case Ui:
      c = {
        activeIndex: -1
      };
      break;
    case Ki: {
      var d = a, f = s.findIndex(function(g) {
        return o.itemToKey(g) === o.itemToKey(i);
      });
      if (f < 0)
        break;
      s.length === 1 ? d = -1 : f === s.length - 1 && (d = s.length - 2), c = {
        selectedItems: [].concat(s.slice(0, f), s.slice(f + 1)),
        activeIndex: d
      };
      break;
    }
    case qi: {
      var h = t.selectedItems;
      c = {
        selectedItems: h
      };
      break;
    }
    case Yi: {
      var p = t.activeIndex;
      c = {
        activeIndex: p
      };
      break;
    }
    case Xi:
      c = {
        activeIndex: e1(o, "activeIndex"),
        selectedItems: e1(o, "selectedItems")
      };
      break;
    default:
      throw new Error("Reducer called without proper action type.");
  }
  return ae({}, e, c);
}
var LC = ["refKey", "ref", "onClick", "onKeyDown", "selectedItem", "index"], SC = ["refKey", "ref", "onKeyDown", "onClick", "preventKeyAction"];
xr.stateChangeTypes = xC;
function xr(e) {
  e === void 0 && (e = {}), r3(e, xr);
  var t = ae({}, bC, e), n = t.getA11yStatusMessage, r = t.environment, o = t.keyNavigationNext, i = t.keyNavigationPrevious, a = Pu(_C, t, yC, CC), s = a[0], c = a[1], l = s.activeIndex, d = s.selectedItems, f = j2(), h = ne(null), p = ne();
  p.current = [];
  var g = Cr({
    state: s,
    props: t
  });
  pi(n, s, [l, d], r), ee(function() {
    f || (l === -1 && h.current ? h.current.focus() : p.current[l] && p.current[l].focus());
  }, [l]), br({
    props: t,
    state: s
  });
  var m = wr("getDropdownProps"), v = Nt(function() {
    var $;
    return $ = {}, $[i] = function() {
      c({
        type: Zi
      });
    }, $[o] = function() {
      c({
        type: Wi
      });
    }, $.Delete = function() {
      c({
        type: Vi
      });
    }, $.Backspace = function() {
      c({
        type: $i
      });
    }, $;
  }, [c, o, i]), x = Nt(function() {
    var $;
    return $ = {}, $[i] = function(V) {
      t1(V) && c({
        type: zi
      });
    }, $.Backspace = function(M) {
      t1(M) && c({
        type: Gi
      });
    }, $;
  }, [c, i]), C = ie(function($) {
    var V, M = $ === void 0 ? {} : $, T = M.refKey, H = T === void 0 ? "ref" : T, _ = M.ref, k = M.onClick, R = M.onKeyDown, L = M.selectedItem, N = M.index, W = ht(M, LC), S = g.current.state, E = fi(L, N, S.selectedItems, "Pass either item or index to getSelectedItemProps!"), B = E[1], F = B > -1 && B === S.activeIndex, z = function() {
      c({
        type: Fi,
        index: B
      });
    }, q = function(Q) {
      var j = r2(Q);
      j && v[j] && v[j](Q);
    };
    return ae((V = {}, V[H] = Ht(_, function(Y) {
      Y && p.current.push(Y);
    }), V.tabIndex = F ? 0 : -1, V.onClick = Se(k, z), V.onKeyDown = Se(R, q), V), W);
  }, [c, g, v]), y = ie(function($, V) {
    var M, T = $ === void 0 ? {} : $, H = T.refKey, _ = H === void 0 ? "ref" : H, k = T.ref, R = T.onKeyDown, L = T.onClick, N = T.preventKeyAction, W = N === void 0 ? !1 : N, S = ht(T, SC), E = V === void 0 ? {} : V, B = E.suppressRefError, F = B === void 0 ? !1 : B;
    m("getDropdownProps", F, _, h);
    var z = function(Q) {
      var j = r2(Q);
      j && x[j] && x[j](Q);
    }, q = function() {
      c({
        type: Ui
      });
    };
    return ae((M = {}, M[_] = Ht(k, function(Y) {
      Y && (h.current = Y);
    }), M), !W && {
      onKeyDown: Se(R, z),
      onClick: Se(L, q)
    }, S);
  }, [c, x, m]), w = ie(function($) {
    c({
      type: ji,
      selectedItem: $
    });
  }, [c]), b = ie(function($) {
    c({
      type: Ki,
      selectedItem: $
    });
  }, [c]), I = ie(function($) {
    c({
      type: qi,
      selectedItems: $
    });
  }, [c]), D = ie(function($) {
    c({
      type: Yi,
      activeIndex: $
    });
  }, [c]), Z = ie(function() {
    c({
      type: Xi
    });
  }, [c]);
  return {
    getSelectedItemProps: C,
    getDropdownProps: y,
    addSelectedItem: w,
    removeSelectedItem: b,
    setSelectedItems: I,
    setActiveIndex: D,
    reset: Z,
    selectedItems: d,
    activeIndex: l
  };
}
var qr, n1;
function MC() {
  return n1 || (n1 = 1, qr = function e(t, n) {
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
  }), qr;
}
var EC = MC();
const r1 = /* @__PURE__ */ ar(EC);
var Qi = /* @__PURE__ */ ((e) => (e.mouse = "mouse", e.keyboard = "keyboard", e))(Qi || {});
const o3 = () => {
  const e = ne(
    "mouse"
    /* mouse */
  );
  return ee(() => {
    const t = (r) => {
      ["Tab", "ArrowDown", "ArrowUp"].includes(r.key) && (e.current = "keyboard");
    }, n = () => {
      e.current = "mouse";
    };
    return window.addEventListener("keydown", t), window.addEventListener("mousedown", n), () => {
      window.removeEventListener("keydown", t), window.removeEventListener("mousedown", n);
    };
  }, []), e;
}, i3 = P.div.withConfig({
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
})), IC = P(G).withConfig({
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
})), a3 = P.div.withConfig({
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
})), s3 = P(G).withConfig({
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
})), PC = P(ge).withConfig({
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
})), kC = P(ge).withConfig({
  displayName: "dropdown__ClearSvgIcon",
  componentId: "sc-7mf6mk-5"
})(({
  theme: e
}) => ({
  path: {
    stroke: e.styleguideColors.contentPrimary
  }
})), TC = P(G).withConfig({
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
})), HC = P.span.withConfig({
  displayName: "dropdown__PlaceholderWrapper",
  componentId: "sc-7mf6mk-7"
})(({
  theme: e
}) => ({
  padding: "0 8px"
})), DC = P.span.withConfig({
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
})), AC = P.span.withConfig({
  displayName: "dropdown__OverflowWrapper",
  componentId: "sc-7mf6mk-9"
})(({
  theme: e
}) => ({
  overflow: "hidden",
  whiteSpace: "nowrap",
  textOverflow: "ellipsis"
})), NC = P(G).withConfig({
  displayName: "dropdown__DropdownIconWrapper",
  componentId: "sc-7mf6mk-10"
})(({
  theme: e
}) => ({
  paddingRight: "8px",
  marginLeft: "8px"
})), RC = P(ge).withConfig({
  displayName: "dropdown__CheckIcon",
  componentId: "sc-7mf6mk-11"
})(({
  theme: e
}) => ({
  path: {
    fill: e.styleguideColors.contentBlue
  }
})), OC = P(ge).withConfig({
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
})), b2 = (e) => ({
  target: {
    name: void 0,
    value: e
  }
});
function iM(e) {
  const {
    id: t,
    items: n,
    placeholder: r,
    label: o,
    areItemsRemovable: i,
    value: a,
    style: s,
    onSelect: c,
    onRemove: l,
    noItemsMessage: d = "No Options!",
    isFixedDropdown: f = !1
  } = e, h = (y) => ({
    target: {
      name: void 0,
      value: y
    }
  }), p = (y, w, b) => {
    w.preventDefault(), w.stopPropagation();
    const I = y && g(y);
    l && l(h(I));
  }, g = (y) => y.value, m = (y) => y.label, v = (y) => {
    c && c(y);
  }, x = (y) => y === null ? "" : typeof y == "string" ? y : y.label, C = o3();
  return /* @__PURE__ */ u(Su, { itemToString: x, onSelect: v, selectedItem: a, selectedItemChanged: (y, w) => !r1(y, w), children: (y) => {
    const {
      getItemProps: w,
      getMenuProps: b,
      isOpen: I,
      selectedItem: D,
      getRootProps: Z,
      getToggleButtonProps: $,
      highlightedIndex: V
    } = y, M = !(n && n.length), T = (H) => {
      !I && y.openMenu();
    };
    return /* @__PURE__ */ A(i3, { ...Z(), style: s, isFixedDropdown: f, children: [
      o && /* @__PURE__ */ u(O, { lineHeight: "xs", size: 1, "aria-label": o, id: t, tabIndex: 0, children: o }),
      /* @__PURE__ */ A(IC, { align: "center", justify: "space-between", ...$(), isOpen: I, itemsSpacing: 10, tabIndex: 0, children: [
        /* @__PURE__ */ u(O, { size: 3, lineHeight: "xs", variation: D ? "inherit" : "darkGray", style: {
          overflow: "hidden",
          whiteSpace: "nowrap",
          textOverflow: "ellipsis"
        }, children: m(D) || r }),
        /* @__PURE__ */ u(ge, { src: Do, rotate: !I, onKeyDown: (H) => {
          H.key === "Enter" && T();
        }, tabIndex: 0, alt: "Arrow icon", role: "img", "aria-labelledby": t, "aria-haspopup": "listbox", "aria-expanded": I })
      ] }),
      /* @__PURE__ */ u(a3, { ...b(), isOpen: I, isFixedDropdown: f, "aria-labelledby": t, children: I && (M ? /* @__PURE__ */ u("div", { style: {
        padding: "8px 16px",
        pointerEvents: "none"
      }, children: /* @__PURE__ */ u(O, { size: 3, scale: "xs", lineHeight: "xs", variation: "darkGray", children: d }) }) : n.map((H, _) => {
        const k = r1(H, D), R = C.current === Qi.keyboard && V !== null && V === _;
        return /* @__PURE__ */ A(s3, { align: "center", justify: "space-between", itemsSpacing: 10, ...w({
          item: H,
          index: _
        }), isHighlighted: R, children: [
          /* @__PURE__ */ u(O, { size: k ? 1 : 3, style: {
            overflow: "hidden",
            whiteSpace: "nowrap",
            textOverflow: "ellipsis"
          }, scale: "xs", lineHeight: "xs", children: m(H) }),
          i && /* @__PURE__ */ u(PC, { src: I2, onClick: (L) => p(H, L) })
        ] }, `${H}-${_}`);
      })) })
    ] });
  } });
}
function aM(e) {
  const {
    id: t,
    items: n,
    value: r,
    label: o,
    placeholder: i,
    disabled: a,
    onSelect: s,
    onChange: c,
    onRemove: l,
    onClearAllItems: d,
    isFixedDropdown: f = !1
  } = e, {
    getSelectedItemProps: h,
    getDropdownProps: p,
    addSelectedItem: g,
    removeSelectedItem: m,
    selectedItems: v,
    setSelectedItems: x,
    reset: C
  } = xr({
    initialSelectedItems: r,
    onSelectedItemsChange: (_) => {
      s && s(b2(_.selectedItems));
    }
  }), {
    isOpen: y,
    selectedItem: w,
    getToggleButtonProps: b,
    getLabelProps: I,
    getMenuProps: D,
    getItemProps: Z,
    openMenu: $,
    highlightedIndex: V
  } = tn({
    selectedItem: null,
    defaultHighlightedIndex: 0,
    // after selection, highlight the first item.
    items: n,
    stateReducer: (_, k) => {
      const {
        changes: R,
        type: L
      } = k;
      switch (L) {
        case tn.stateChangeTypes.ToggleButtonKeyDownEnter:
        case tn.stateChangeTypes.ToggleButtonKeyDownSpaceButton:
        case tn.stateChangeTypes.ItemClick:
          return {
            ...R,
            isOpen: !0
            // keep the menu open after selection.
          };
        default:
          return R;
      }
    },
    onStateChange: ({
      type: _,
      selectedItem: k
    }) => {
      switch (_) {
        case tn.stateChangeTypes.ToggleButtonKeyDownEnter:
        case tn.stateChangeTypes.ToggleButtonKeyDownSpaceButton:
        case tn.stateChangeTypes.ItemClick:
          {
            const R = v.some((L) => L.value === k?.value);
            k && (R ? (x(v.filter((L) => L.value !== k.value)), l && l(b2(k))) : (g(k), c && c(b2(k))));
          }
          break;
      }
    }
  });
  ee(() => {
    (!r || r.length < 1) && C();
  }, [r]);
  const M = () => {
    d && d(b2(null)), C();
  }, T = (_) => {
    _.stopPropagation(), !a && !y && $();
  }, H = o3();
  return /* @__PURE__ */ u(i3, { disabled: a, isFixedDropdown: f, children: /* @__PURE__ */ A(Ne, { itemsSpacing: 4, children: [
    o && /* @__PURE__ */ u(O, { lineHeight: "xs", ...I(), size: 1, id: t, children: o }),
    /* @__PURE__ */ A("div", { children: [
      /* @__PURE__ */ A(TC, { align: "center", justify: "space-between", ...b({
        ...p({
          preventKeyAction: y
        }),
        onClick: (_) => _.stopPropagation(),
        isOpen: y
      }), children: [
        /* @__PURE__ */ u("span", { children: /* @__PURE__ */ u(O, { lineHeight: "xs", size: 3, variation: w ? "inherit" : "darkGray", children: /* @__PURE__ */ u(AC, { children: /* @__PURE__ */ u(G, { gap: 8, wrap: "wrap", children: v.length === 0 ? /* @__PURE__ */ u(HC, { children: i }) : v.map((_, k) => /* @__PURE__ */ u(DC, { ...h({
          selectedItem: _,
          index: k
        }), children: /* @__PURE__ */ A(G, { align: "center", gap: 4, children: [
          _?.chipName && /* @__PURE__ */ u(O, { lineHeight: "xs", size: 1, variation: "black", children: _.chipName }),
          _?.chipLabel || _?.label,
          /* @__PURE__ */ u(OC, { onClick: (R) => {
            R.preventDefault(), R.stopPropagation(), m(_), l && l(b2(_));
          }, size: 14, src: I2, alt: "Cross icon to clear", role: "img" })
        ] }) }, `selected-item-${k}`)) }) }) }) }),
        /* @__PURE__ */ A(NC, { children: [
          d && !!v.length && /* @__PURE__ */ u(kC, { src: I2, onClick: M, marginRight: !0, role: "img", alt: "Cross icon to clear items" }),
          /* @__PURE__ */ u(ge, { size: 16, src: y ? Do : R2, rotate: y, onKeyDown: (_) => {
            _.key === "Enter" && T(_);
          }, tabIndex: 0, alt: "Arrow icon", "aria-labelledby": t, "aria-haspopup": "listbox", "aria-expanded": y, role: "button" })
        ] })
      ] }),
      /* @__PURE__ */ u(a3, { ...D(), isOpen: y, isFixedDropdown: f, children: y && n.map((_, k) => {
        const R = v?.some((N) => N.value === _.value), L = H.current === Qi.keyboard && V !== null && V === k;
        return /* @__PURE__ */ A(s3, { align: "center", justify: "space-between", itemsSpacing: 10, ...Z({
          item: _,
          index: k
        }), isHighlighted: L, children: [
          /* @__PURE__ */ u(O, { size: R ? 1 : 3, lineHeight: "xs", scale: "xs", children: _.label }),
          R && /* @__PURE__ */ u(RC, { size: 14, src: Fd })
        ] }, `${_.value}${k}`);
      }) })
    ] })
  ] }) });
}
var K2 = /* @__PURE__ */ ((e) => (e.default = "default", e.small = "small", e))(K2 || {});
const BC = (e) => e == null ? "contentTertiary" : {
  error: "contentRed",
  success: "contentGreen"
}[e], FC = P.div.withConfig({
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
})), VC = P("div").withConfig({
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
})), $C = P("div").withConfig({
  displayName: "form-field__StatusTextContainer",
  componentId: "sc-xzx4qp-2"
})(({
  theme: e,
  status: t
}) => ({
  position: "relative",
  color: e.styleguideColors[BC(t)]
})), WC = P(sn).withConfig({
  displayName: "form-field__StatusCaptionText",
  componentId: "sc-xzx4qp-3"
})(["position:absolute;"]), o1 = ({
  labelFontSize: e,
  ...t
}) => e === K2.small ? /* @__PURE__ */ u(O, { size: 1, lineHeight: "xs", ...t }) : /* @__PURE__ */ u(U2, { size: 1, ...t });
var Ji = /* @__PURE__ */ ((e) => (e.Error = "error", e.Success = "success", e))(Ji || {});
function c3({
  id: e,
  label: t,
  rightLabel: n,
  status: r,
  statusText: o,
  children: i,
  labelFontSize: a = K2.default,
  ...s
}) {
  return /* @__PURE__ */ A(FC, { ...s, children: [
    /* @__PURE__ */ A(VC, { children: [
      t && /* @__PURE__ */ u(o1, { labelFontSize: a, id: e, children: t }),
      n && /* @__PURE__ */ u(o1, { labelFontSize: a, children: n })
    ] }),
    i,
    /* @__PURE__ */ u($C, { status: r, role: "alert", "aria-live": "assertive", children: /* @__PURE__ */ u(WC, { size: 2, children: o }) })
  ] });
}
const ZC = P(a2).withConfig({
  displayName: "header-text__StyledText",
  componentId: "sc-1ohf323-0"
})(({
  theme: e,
  size: t = 2,
  scale: n = "sm",
  monotype: r = !1
}) => ({
  fontWeight: Le(r ? {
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
  fontSize: Le({
    "2xl": "3.25rem",
    xl: "2.875rem",
    lg: "2.5rem",
    md: "2rem",
    sm: "1.75rem",
    xs: "1.5rem"
  }, n),
  lineHeight: Le({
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
function l3(e) {
  return /* @__PURE__ */ u(ZC, { ...e });
}
const zC = P(l3).withConfig({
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
function sM(e) {
  return /* @__PURE__ */ u(zC, { ...e, size: 2 });
}
const GC = (e) => e == null || !e ? "fillSecondary" : "contentRed", UC = P("div").withConfig({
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
  lineHeight: Le({
    36: "20px",
    40: "20px"
  }, o),
  height: Le({
    36: "36px",
    40: "40px"
  }, o),
  path: {
    fill: e.styleguideColors[GC(n)]
  },
  ...n && {
    border: `1px solid ${e.styleguideColors.borderRed}`
  },
  ...t && {
    opacity: 0.5,
    color: e.styleguideColors.contentTertiary
  }
})), jC = P.input.withConfig({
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
})), KC = P("div").withConfig({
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
})), u3 = P("div").withConfig({
  displayName: "input__SuffixContainer",
  componentId: "sc-f6gr5t-3"
})(({
  theme: e
}) => ({
  marginLeft: 16
})), qC = P(u3).withConfig({
  displayName: "input__SuffixTextContainer",
  componentId: "sc-f6gr5t-4"
})(({
  theme: e
}) => ({
  color: e.styleguideColors.contentSecondary
}));
var YC = /* @__PURE__ */ ((e) => (e.PositiveInteger = "positive_int", e.CSPR = "cspr", e.email = "email", e.password = "password", e))(YC || {});
const XC = me.forwardRef(function(t, n) {
  return /* @__PURE__ */ u(jC, { ...t, ref: n });
});
function d3({
  id: e,
  className: t,
  style: n,
  disabled: r,
  monotype: o,
  height: i,
  label: a,
  rightLabel: s,
  prefixIcon: c,
  suffixIcon: l,
  suffixText: d,
  required: f,
  error: h,
  validationType: p,
  validationText: g,
  onFocus: m,
  name: v,
  labelFontSize: x = K2.default,
  ...C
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
  }[p], w = (b) => {
    b.target.select(), m && m(b);
  };
  return h && (l = /* @__PURE__ */ u(ge, { src: rr })), /* @__PURE__ */ u(c3, { id: e, className: t, style: n, label: a, rightLabel: s, status: h ? Ji.Error : void 0, statusText: g, disabled: r, labelFontSize: x, children: /* @__PURE__ */ A(UC, { monotype: o, error: h, height: i, children: [
    c && /* @__PURE__ */ u(KC, { children: c }),
    /* @__PURE__ */ u(XC, { title: "", disabled: r, onFocus: w, name: v, "aria-required": !!f, "aria-labelledby": e, ...y, ...C }),
    l && /* @__PURE__ */ u(u3, { children: l }),
    d && /* @__PURE__ */ u(qC, { children: d })
  ] }) });
}
const QC = P.ul.withConfig({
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
})), cM = ({
  children: e
}) => /* @__PURE__ */ u(QC, { children: e }), JC = P.li.withConfig({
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
})), lM = ({
  selected: e = !1,
  children: t
}) => /* @__PURE__ */ u(JC, { selected: e, children: t }), ew = P.a.withConfig({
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
})), uM = me.forwardRef((e, t) => /* @__PURE__ */ u(ew, { ref: t, ...e })), tw = P.div.withConfig({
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
function f3(e) {
  return /* @__PURE__ */ u(tw, { ...e });
}
const nw = P(l3).withConfig({
  displayName: "page-tile-header__StyledPageTileHeader",
  componentId: "sc-tvmw2e-0"
})(({
  theme: e
}) => e.withMedia({
  padding: ["20px 20px 16px"]
}));
function dM(e) {
  return /* @__PURE__ */ u(nw, { ...e, size: 5 });
}
const rw = P.div.withConfig({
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
})), fM = ({
  tabsCount: e,
  children: t
}) => /* @__PURE__ */ u(rw, { childrenCount: e, children: t }), ow = P.div.withConfig({
  displayName: "radio-button__Container",
  componentId: "sc-1c62lye-0"
})(({
  theme: e
}) => ({
  display: "flex",
  alignItems: "center",
  cursor: "pointer",
  userSelect: "none"
})), iw = P.div.withConfig({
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
})), aw = P.div.withConfig({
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
})), hM = ({
  selected: e,
  onChange: t,
  label: n,
  value: r,
  disabled: o,
  color: i,
  size: a = 24
}) => /* @__PURE__ */ A(ow, { onClick: () => {
  t && t(r);
}, children: [
  /* @__PURE__ */ u(iw, { disabled: o, unselected: r !== e, color: i, size: a, children: /* @__PURE__ */ u(aw, { unslected: r !== e, disabled: o, color: i }) }),
  n
] }), sw = {
  keybase: Yd,
  telegram: e4,
  twitter: t4,
  github: Gd,
  youtube: a4,
  facebook: Zd,
  medium: Qd,
  reddit: Jd,
  wechat: i4,
  twitter_x: n4,
  linkedin: Xd,
  website: o4
}, w0 = (e) => ({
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
})[e], cw = (e, t) => ({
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
})[e], lw = P(st).withConfig({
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
    color: w0(t),
    "svg path": {
      fill: w0(t)
    }
  },
  "&:active": {
    color: w0(t),
    "svg path": {
      fill: w0(t)
    }
  }
})), pM = me.forwardRef(({
  socialMediaType: e,
  userId: t,
  rel: n,
  ...r
}, o) => /* @__PURE__ */ u(lw, { ref: o, color: "inherit", socialMediaType: e, href: cw(e, t), ...r, rel: n ?? "noopener", "aria-label": `Go to ${e}`, children: /* @__PURE__ */ u(ge, { src: sw[e], alt: e }) })), uw = P.div.withConfig({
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
})), mM = ({
  tabsCount: e,
  children: t
}) => /* @__PURE__ */ u(uw, { childrenCount: e, children: t }), dw = P.div.withConfig({
  displayName: "tab-content__StyledTabContent",
  componentId: "sc-11to6ft-0"
})([""]);
function gM(e) {
  return /* @__PURE__ */ u(dw, { ...e });
}
const fw = P.div.withConfig({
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
function vM(e) {
  return /* @__PURE__ */ u(fw, { ...e });
}
const hw = P(n2).withConfig({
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
  fontSize: Le({
    sm: "1.3rem",
    xs: "0.8125rem"
  }, o),
  lineHeight: Le({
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
function yM(e) {
  return /* @__PURE__ */ u(Ke, { tooltipContent: e.tooltip, limitWidth: !0, lineHeight: e.lineHeight, scale: e.scale, paddingScale: e.tooltipPaddingScale, children: /* @__PURE__ */ u(hw, { color: "utility", ...e, children: /* @__PURE__ */ A(G, { gap: 3, align: "center", children: [
    e.children,
    e.tooltip && /* @__PURE__ */ u(ge, { width: 17, height: 16, src: qd })
  ] }) }) });
}
const pw = P.tbody.withConfig({
  displayName: "table-body__StyledTableBody",
  componentId: "sc-5al5ed-0"
})([""]);
function mw(e) {
  return /* @__PURE__ */ u(pw, { ...e });
}
const gw = P.td.withConfig({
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
function vw(e) {
  return /* @__PURE__ */ u(gw, { ...e });
}
const yw = P.thead.withConfig({
  displayName: "table-head__StyledTableHead",
  componentId: "sc-avhi6b-0"
})(({
  theme: e
}) => ({
  background: e.styleguideColors.fillSecondary,
  height: 40
}));
function Cw(e) {
  return /* @__PURE__ */ u(yw, { ...e });
}
var Xn = /* @__PURE__ */ ((e) => (e.TextSingleLine = "TextSingleLine", e.TextWithIcon = "TextWithIcon", e.TextWithAvatar = "TextWithAvatar", e))(Xn || {});
const ww = P.tr.withConfig({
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
function bw({
  loading: e,
  ...t
}) {
  return /* @__PURE__ */ u(ww, { $loading: e || !1, ...t });
}
const xw = P.div.withConfig({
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
})), _w = P.table.withConfig({
  displayName: "table__StyledTable",
  componentId: "sc-owkj1u-1"
})(({
  theme: e
}) => ({
  width: "100%",
  position: "relative",
  borderCollapse: "collapse"
})), Lw = P.div.withConfig({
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
function Sw(e) {
  const {
    renderHeader: t,
    renderDataHeaders: n,
    renderData: r,
    renderFooter: o,
    noData: i,
    noDataMessage: a,
    paddingBottom: s
  } = e;
  return /* @__PURE__ */ A(pe, { children: [
    t && t(),
    /* @__PURE__ */ u(xw, { paddingBottom: s, children: /* @__PURE__ */ A(_w, { children: [
      n && /* @__PURE__ */ u(Cw, { children: n() }),
      r && /* @__PURE__ */ u(mw, { children: r() })
    ] }) }),
    o && o(),
    a && i && /* @__PURE__ */ u(Lw, { children: /* @__PURE__ */ u(O, { size: 1, children: a }) })
  ] });
}
const Mw = P.th.withConfig({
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
})), Ew = P.div.withConfig({
  displayName: "table-data-header__StyledHeaderGroup",
  componentId: "sc-114ffz5-1"
})(({
  theme: e
}) => ({
  display: "inline-flex",
  flexDirection: "row",
  alignItems: "center"
}));
function CM({
  children: e,
  tooltipText: t,
  icon: n,
  ...r
}) {
  return /* @__PURE__ */ u(Mw, { ...r, children: /* @__PURE__ */ u(Ew, { children: /* @__PURE__ */ u(Ke, { tooltipContent: t, limitWidth: !0, children: /* @__PURE__ */ A(G, { gap: 3, align: "center", children: [
    /* @__PURE__ */ u(O, { size: 1, scale: "xs", children: e }),
    n
  ] }) }) }) });
}
const h3 = P(n2).withConfig({
  displayName: "pagination-button__StyledButton",
  componentId: "sc-e7xbtq-0"
})(({
  theme: e
}) => e.withMedia({
  width: "auto",
  fontWeight: e.typography.fontWeight.medium,
  minHeight: 24,
  padding: ["2px 10px"]
})), Iw = P(h3).withConfig({
  displayName: "pagination-button__StyledArrowsButton",
  componentId: "sc-e7xbtq-1"
})(({
  theme: e
}) => e.withMedia({
  padding: ["2px 4px"]
})), b0 = ({
  children: e,
  ...t
}) => /* @__PURE__ */ u(h3, { color: "utility", lineHeight: "xs", ...t, children: /* @__PURE__ */ u(sn, { size: 2, children: e }) }), x0 = ({
  children: e,
  ...t
}) => /* @__PURE__ */ u(Iw, { lineHeight: "xs", ...t, children: e }), Pw = P(Ho).withConfig({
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
})), p3 = ({
  children: e,
  ...t
}) => /* @__PURE__ */ u(Pw, { ...t, align: "center", justify: "center", children: /* @__PURE__ */ u(sn, { size: 2, variation: "black", noWrap: !0, children: e }) });
function d2({
  eventType: e = "click",
  callback: t
}) {
  const n = ne(null), r = ie((o) => {
    n && n.current && (n.current.contains(o.target) || t());
  }, [t, n]);
  return ee(() => (document.addEventListener(e, r), () => {
    document.removeEventListener(e, r, !1);
  }), [r]), {
    ref: n
  };
}
const kw = P.div.withConfig({
  displayName: "pagination-input__PaginationInputContainer",
  componentId: "sc-gh1wzw-0"
})(({
  theme: e
}) => e.withMedia({
  width: ["unset", "160px", "160px"],
  "*": {
    boxSizing: "border-box"
  }
})), Tw = P("input").withConfig({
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
})), Hw = P(p3).withConfig({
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
})), i1 = ({
  currentPage: e,
  pageCount: t,
  onChange: n
}) => {
  const [r, o] = he(!1), [i, a] = he(!1), [s, c] = he(void 0), l = (v) => Number(v?.replace(/[,.]/g, "")) || 0, d = () => {
    a(!1), c(void 0);
  }, {
    ref: f
  } = d2({
    callback: () => {
      d();
    }
  });
  return /* @__PURE__ */ u(kw, { onMouseOver: () => {
    o(!0);
  }, onMouseOut: () => {
    o(!1);
  }, onClick: () => {
    a(!0);
  }, ref: f, children: /* @__PURE__ */ u(Hw, { children: i ? /* @__PURE__ */ u(Tw, { inputMode: "numeric", autoFocus: !0, value: s, onChange: (v) => c(v.target.value), onKeyDown: (v) => {
    if (v.keyCode === 13) {
      const x = l(s);
      n(x > t ? t : x), d();
    }
  } }) : r && !i ? /* @__PURE__ */ u(pe, { children: "Enter page" }) : /* @__PURE__ */ A(pe, { children: [
    "Page ",
    Rt(e),
    " of ",
    Rt(t)
  ] }) }) });
}, a1 = P.div.withConfig({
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
})), Dw = P.div.withConfig({
  displayName: "pagination-dropdown__PaginationDropdownContainer",
  componentId: "sc-1ea24no-0"
})(({
  theme: e
}) => e.withMedia({
  position: "relative",
  minWidth: [58]
})), Aw = P.ul.withConfig({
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
})), Nw = P.li.withConfig({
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
})), Rw = ({
  value: e,
  items: t,
  onChange: n
}) => {
  const [r, o] = he(!1), {
    ref: i
  } = d2({
    callback: () => {
      o(!1);
    }
  });
  return /* @__PURE__ */ A(Dw, { ref: i, onClick: () => {
    o(!r);
  }, children: [
    /* @__PURE__ */ A(a1, { children: [
      /* @__PURE__ */ u(sn, { size: 1, children: e }),
      /* @__PURE__ */ u(ge, { src: R2, marginLeft: !0, rotate: r, role: "img", alt: "Arrow down icon" })
    ] }),
    r && /* @__PURE__ */ u(Aw, { children: t.map((a) => /* @__PURE__ */ u(a1, { onClick: () => {
      n(a);
    }, children: /* @__PURE__ */ A(Nw, { children: [
      /* @__PURE__ */ u("input", { type: "radio", name: "rows", id: `${a}-row`, defaultChecked: a === e, value: a }),
      /* @__PURE__ */ u(sn, { size: 2, children: a })
    ] }) }, a)) })
  ] });
}, s1 = ({
  value: e,
  items: t,
  onChange: n
}) => /* @__PURE__ */ A(G, { itemsSpacing: 4, align: "center", children: [
  /* @__PURE__ */ u(p3, { children: "Show rows" }),
  /* @__PURE__ */ u(Rw, { value: e, items: t, onChange: n })
] });
var Ow = function(e) {
  var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, n = t.literal, r = t.overlap, o = n ? e : ["&"].concat(e);
  function i(a) {
    if (typeof a != "object" || a == null)
      return [];
    if (Array.isArray(a))
      return a.map(i);
    var s = {}, c = {}, l = {};
    return Object.keys(a).forEach(function(d) {
      var f = a[d];
      if (!Array.isArray(f) && n && (f = [f]), (n || Array.isArray(f)) && d.charCodeAt(0) !== 38) {
        var h = void 0;
        f.forEach(function(p, g) {
          if (!(r && h === p) && p != null)
            if (h = p, g === 0 && !n)
              l[d] = p;
            else if (s[o[g]] === void 0) {
              var m;
              s[o[g]] = (m = {}, m[d] = p, m);
            } else
              s[o[g]][d] = p;
        });
      } else typeof f == "object" ? c[d] = i(f) : l[d] = f;
    }), o.forEach(function(d) {
      s[d] && (l[d] = s[d]);
    }), Object.assign(l, c), l;
  }
  return function() {
    for (var a = arguments.length, s = Array(a), c = 0; c < a; c++)
      s[c] = arguments[c];
    return s.map(i);
  };
};
const Yr = {
  // there is NO "mobile breakpoint", because in mobile first
  // styles for mobile are defined by default without media
  tablet: 768,
  laptop: 1024,
  desktop: 1280
}, Qn = {
  // mobile: `(max-width:${Breakpoints['tablet'] - 1}px)`,
  tablet: `(min-width:${Yr.tablet}px)`,
  laptop: `(min-width:${Yr.laptop}px)`,
  desktop: `(min-width:${Yr.desktop}px)`
}, Bw = Ow([`@media ${Qn.tablet}`, `@media ${Qn.laptop}`, `@media ${Qn.desktop}`]), Qt = ([e, t, n, r], o) => {
  const a = [Qn.desktop, Qn.laptop, Qn.tablet].map((d) => window.matchMedia(d)), s = () => {
    const d = a.findIndex((f) => f.matches);
    return [r ?? n ?? t, n ?? t, t][d] ?? e;
  }, [c, l] = he(s);
  return ee(() => {
    const d = () => l(s);
    return d(), a.forEach((f) => f.addListener(d)), () => a.forEach((f) => f.removeListener(d));
  }, [...o]), c;
}, c1 = [5, 10, 25, 50], l1 = P(G).withConfig({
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
})), u1 = P(ge).withConfig({
  displayName: "pagination__MirroredSvgIcon",
  componentId: "sc-1muel29-1"
})(({
  theme: e
}) => ({
  transform: "rotate(180deg)"
})), Fw = ({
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
  const c = r > 1, l = r > 1, d = r < n, f = n < 1, h = () => o(r - 1), p = () => o(r + 1), g = () => o(1), m = () => o(n), v = (w) => o(w), y = Qt([/* @__PURE__ */ A(Ne, { itemsSpacing: 4, children: [
    /* @__PURE__ */ A(G, { itemsSpacing: 4, children: [
      /* @__PURE__ */ u(b0, { color: "secondaryRed", disabled: !c, onClick: g, children: "First" }),
      /* @__PURE__ */ u(x0, { color: "secondaryRed", disabled: !l, onClick: h, children: /* @__PURE__ */ u(u1, { src: r0 }) }),
      /* @__PURE__ */ u(i1, { pageCount: n, currentPage: r, onChange: v }),
      /* @__PURE__ */ u(x0, { color: "secondaryRed", disabled: !d, onClick: p, children: /* @__PURE__ */ u(ge, { src: r0 }) }),
      /* @__PURE__ */ u(b0, { color: "secondaryRed", disabled: !d, onClick: m, children: "Last" })
    ] }),
    !a && /* @__PURE__ */ u(s1, { value: e, items: c1, onChange: i })
  ] }), /* @__PURE__ */ A(G, { itemsSpacing: 40, children: [
    !a && /* @__PURE__ */ u(s1, { value: e, items: c1, onChange: i }),
    /* @__PURE__ */ A(G, { itemsSpacing: 4, align: "center", children: [
      /* @__PURE__ */ u(b0, { disabled: !c, onClick: g, color: "secondaryRed", children: "First" }),
      /* @__PURE__ */ u(x0, { color: "secondaryRed", disabled: !l, onClick: h, children: /* @__PURE__ */ u(u1, { src: r0 }) }),
      /* @__PURE__ */ u(i1, { pageCount: n, currentPage: r, onChange: v }),
      /* @__PURE__ */ u(x0, { color: "secondaryRed", disabled: !d, onClick: p, children: /* @__PURE__ */ u(ge, { src: r0 }) }),
      /* @__PURE__ */ u(b0, { disabled: !d, onClick: m, color: "secondaryRed", children: "Last" })
    ] })
  ] })], [e, r, n]);
  return f ? /* @__PURE__ */ u(l1, { children: /* @__PURE__ */ u("span", { children: " " }) }) : /* @__PURE__ */ A(l1, { children: [
    /* @__PURE__ */ u(G, { align: "center", children: /* @__PURE__ */ A(O, { size: 3, scale: "xs", variation: "darkGray", children: [
      Rt(t),
      " ",
      s,
      t > 1 && "s"
    ] }) }),
    y
  ] });
}, Vw = P(bw).withConfig({
  displayName: "table-loader__TableLoaderRow",
  componentId: "sc-aagv8n-0"
})(({
  theme: e,
  type: t
}) => ({
  height: Le({
    [Xn.TextWithAvatar]: "56px",
    [Xn.TextWithIcon]: "52px",
    [Xn.TextSingleLine]: "48px"
  }, t)
}));
function $w({
  columnsLength: e,
  rowsLength: t = 10,
  tableRowType: n = Xn.TextSingleLine
}) {
  const r = Array(t).fill(void 0), o = Array(e).fill(null);
  return /* @__PURE__ */ u(pe, { children: r.map((i, a) => /* @__PURE__ */ u(Vw, { type: n, loading: !0, children: o.map((s, c) => /* @__PURE__ */ u(vw, { children: /* @__PURE__ */ u(i2, {}) }, "column" + c)) }, "row" + a)) });
}
const Ww = P("div").withConfig({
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
})), Zw = P(O).withConfig({
  displayName: "table-error__StyledBodyText",
  componentId: "sc-1vrch0o-1"
})(({
  theme: e
}) => ({
  marginTop: 8,
  color: e.styleguideColors.contentSecondary
})), zw = P(ge).withConfig({
  displayName: "table-error__StyledSvgIcon",
  componentId: "sc-1vrch0o-2"
})(({
  theme: e
}) => ({
  path: {
    fill: e.styleguideColors.fillPrimaryRed
  },
  marginBottom: 20
})), Gw = () => /* @__PURE__ */ A(Ww, { children: [
  /* @__PURE__ */ u(zw, { src: oc, size: 60 }),
  /* @__PURE__ */ u(O, { scale: "lg", lineHeight: "sm", size: 1, children: "Failed to load data" }),
  /* @__PURE__ */ u(Zw, { size: 3, scale: "xs", children: "Please try again later" })
] }), Uw = ({
  columnsLength: e
}) => /* @__PURE__ */ u("tr", { children: /* @__PURE__ */ u("td", { colSpan: e, children: /* @__PURE__ */ u(Gw, {}) }) });
var jw = /* @__PURE__ */ ((e) => (e.ASC = "ASC", e.DESC = "DESC", e))(jw || {});
const wM = ({
  data: e,
  loading: t,
  error: n,
  renderDataHeaders: r,
  renderPaginatedData: o,
  tableRowType: i = Xn.TextWithAvatar,
  ...a
}) => {
  const s = () => !n && /* @__PURE__ */ u(Fw, { ...a, perPage: a.pageSize ?? 10 });
  return /* @__PURE__ */ u(Sw, { renderHeader: () => s(), renderDataHeaders: () => r({
    sortingProps: null
  }), renderData: () => e == null && !n || t ? /* @__PURE__ */ u($w, { columnsLength: ia.count(r({
    sortingProps: {}
  }).props.children), tableRowType: i }) : n ? /* @__PURE__ */ u(Uw, { columnsLength: ia.count(r({
    sortingProps: {}
  }).props.children) }) : e ? o(e, {
    sortingProps: {}
  }) : /* @__PURE__ */ u(pe, {}), renderFooter: () => s(), ...a });
}, Kw = (e) => e ? "contentRed" : "", qw = P.textarea.withConfig({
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
})), Yw = P("div").withConfig({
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
    fill: e.styleguideColors[Kw(n)]
  },
  ...n && {
    border: `1px solid ${e.styleguideColors.borderRed}`
  },
  ...t && {
    opacity: 0.5,
    color: e.styleguideColors.contentTertiary
  }
})), Xw = P("div").withConfig({
  displayName: "textarea__SuffixContainer",
  componentId: "sc-gghw4d-2"
})(({
  theme: e
}) => ({
  marginLeft: 16
}));
function bM({
  id: e,
  className: t,
  style: n,
  disabled: r,
  label: o,
  rightLabel: i,
  suffixIcon: a,
  prefixIcon: s,
  error: c,
  validationText: l,
  onFocus: d,
  labelFontSize: f = K2.default,
  ...h
}) {
  const p = (g) => {
    g.target.select(), d && d(g);
  };
  return c && (a = /* @__PURE__ */ u(ge, { src: rr })), /* @__PURE__ */ u(c3, { id: e, className: t, style: n, label: o, rightLabel: i, status: c ? Ji.Error : void 0, statusText: l, disabled: r, labelFontSize: f, children: /* @__PURE__ */ A(Yw, { error: c, children: [
    /* @__PURE__ */ u(qw, { title: "", disabled: r, onFocus: p, ...h }),
    a && /* @__PURE__ */ u(Xw, { children: a })
  ] }) });
}
const Qw = P(Ne).withConfig({
  displayName: "accordion__AccordionContainer",
  componentId: "sc-1d5ra64-0"
})(({
  isOpen: e,
  backgroundColor: t = "transparent"
}) => ({
  background: e ? t : "transparent",
  width: "100%"
})), Jw = P.div.withConfig({
  displayName: "accordion__StyledContainer",
  componentId: "sc-1d5ra64-1"
})(() => ({
  cursor: "pointer"
}));
function xM({
  children: e,
  renderContent: t,
  disableClickAway: n,
  isOpen: r = !1,
  ...o
}) {
  const [i, a] = he(r), {
    ref: s
  } = d2({
    callback: () => {
      !n && a(!1);
    }
  }), c = {
    isOpen: i
  };
  return /* @__PURE__ */ A(Qw, { isOpen: i, ...o, children: [
    /* @__PURE__ */ u(Jw, { ref: s, onClick: () => {
      a(!i);
    }, role: "button", "aria-expanded": i, tabIndex: 0, onKeyDown: (l) => {
      l.target === l.currentTarget && (l.key === "Enter" || l.key === " ") && (l.preventDefault(), a(!i));
    }, children: e(c) }),
    i && t(c)
  ] });
}
const eb = P.div.withConfig({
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
function _M(e) {
  return /* @__PURE__ */ u(eb, { ...e });
}
const tb = P.div.withConfig({
  displayName: "containers__SettingsContainer",
  componentId: "sc-keh4pe-0"
})(({
  theme: e
}) => e.withMedia({
  background: e.styleguideColors.backgroundTertiary,
  height: "40px",
  width: "100%",
  display: "flex"
})), LM = ({
  children: e
}) => /* @__PURE__ */ u(tb, { children: e }), d1 = P(O).withConfig({
  displayName: "account__StyledBodyText",
  componentId: "sc-16fucbm-0"
})(({
  theme: e,
  fontSize: t
}) => ({
  color: e.styleguideColors.contentTertiary,
  fontSize: t
})), SM = ({
  name: e,
  hash: t,
  logo: n,
  fontSize: r
}) => /* @__PURE__ */ A(G, { itemsSpacing: 8, align: "center", children: [
  n ? /* @__PURE__ */ u(_t, { src: n, size: "small" }) : /* @__PURE__ */ u(_t, { hash: t, size: "small" }),
  e ? /* @__PURE__ */ u(d1, { size: 2, monotype: !0, fontSize: r, children: e }) : /* @__PURE__ */ u(d1, { size: 2, monotype: !0, fontSize: r, children: Pt(t) })
] }), nb = P(G).withConfig({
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
})), rb = P.div.withConfig({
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
})), m3 = ({
  opened: e = !1,
  onClose: t,
  children: n,
  className: r
}) => {
  const [o, i] = he(e);
  ee(() => {
    i(e);
  }, [e]);
  const {
    ref: a
  } = d2({
    callback: () => {
      i(!1), t && t();
    }
  });
  return /* @__PURE__ */ u(nb, { isOpen: o, ref: a, className: r, children: /* @__PURE__ */ u(rb, { children: n }) });
}, ob = P(Ne).withConfig({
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
})), MM = ({
  children: e,
  multiColumn: t,
  padding: n,
  ...r
}) => /* @__PURE__ */ u(m3, { ...r, children: /* @__PURE__ */ u(ob, { multiColumn: t, padding: n, children: e }) }), ib = P(G).withConfig({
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
})), ab = P.li.withConfig({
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
})), EM = me.forwardRef(function(t, n) {
  const {
    padding: r,
    children: o,
    ...i
  } = t;
  return /* @__PURE__ */ u(ab, { ...i, ref: n, children: /* @__PURE__ */ u(ib, { padding: r, children: o }) });
}), sb = P.ul.withConfig({
  displayName: "products-menu__ProductsMenuWrapper",
  componentId: "sc-n6ukm0-0"
})(({
  theme: e
}) => ({
  maxWidth: "620px",
  padding: "8px",
  margin: 0
})), IM = ({
  opened: e = !1,
  children: t,
  className: n
}) => {
  const r = Qt([Ne, Ne, G], []);
  return /* @__PURE__ */ u(m3, { opened: e, children: /* @__PURE__ */ u(sb, { className: n, children: /* @__PURE__ */ u(r, { wrap: "wrap", children: t }) }) });
};
var Lo = /* @__PURE__ */ ((e) => (e.light = "light", e.dark = "dark", e))(Lo || {});
const cb = P.span.withConfig({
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
})), f1 = P(O).withConfig({
  displayName: "products-menu-item__StyledBodyText",
  componentId: "sc-1ns6tfd-1"
})(({
  theme: e
}) => e.withMedia({
  whiteSpace: "nowrap",
  color: e.styleguideColors.contentPrimary
})), h1 = {
  light: "assets/icons/ic-sand-clock-light.svg",
  dark: "assets/icons/ic-sand-clock-dark.svg"
}, PM = me.forwardRef(function({
  nameLabel: t,
  link: n,
  icon: r,
  descriptionText: o,
  selected: i = !1,
  newBadgeLabel: a,
  comingSoonBadgeLabel: s,
  badge: c,
  ...l
}, d) {
  const f = N2();
  let h;
  c ? h = /* @__PURE__ */ u(M2, { ...c, lineHeight: "xxs" }) : s ? h = /* @__PURE__ */ u(M2, { label: s, variation: "violet", lineHeight: "xxs" }) : a ? h = /* @__PURE__ */ u(M2, { label: a, variation: "green", lineHeight: "xxs" }) : h = /* @__PURE__ */ u(sn, { size: 2, variation: "lightGray", children: o });
  const p = /* @__PURE__ */ u(G, { itemsSpacing: 8, justify: "flex-start", grow: 1, children: /* @__PURE__ */ A(G, { itemsSpacing: 8, grow: 1, children: [
    /* @__PURE__ */ u(ge, { src: r || h1[f.themeName], size: 32 }),
    /* @__PURE__ */ A(Ne, { itemsSpacing: 4, children: [
      h,
      /* @__PURE__ */ u(f1, { size: 1, children: t })
    ] })
  ] }) }), g = /* @__PURE__ */ A(Ne, { itemsSpacing: 16, align: "center", justify: "center", grow: 1, children: [
    /* @__PURE__ */ u(ge, { src: r || h1[f.themeName], size: 48 }),
    /* @__PURE__ */ A(Ne, { itemsSpacing: 4, align: "center", children: [
      h,
      /* @__PURE__ */ u(f1, { size: 1, children: t })
    ] })
  ] }), m = Qt([p, p, g], []);
  return /* @__PURE__ */ u(cb, { onClick: () => !s && window.open(n, "_blank"), onKeyDown: (v) => {
    s || (v.key === "Enter" || v.key === " ") && (v.preventDefault(), window.open(n, "_blank"));
  }, tabIndex: s ? -1 : 0, selected: i, disabled: !!s, ...l, ref: d, children: m });
});
var _0 = { exports: {} }, hn = {}, L0 = { exports: {} }, St = {}, S0 = { exports: {} }, p1;
function g3() {
  return p1 || (p1 = 1, (function(e, t) {
    Object.defineProperty(t, "__esModule", {
      value: !0
    }), t.default = d;
    var n = "none", r = "contents", o = /^(input|select|textarea|button|object|iframe)$/;
    function i(f, h) {
      return h.getPropertyValue("overflow") !== "visible" || // if 'overflow: visible' set, check if there is actually any overflow
      f.scrollWidth <= 0 && f.scrollHeight <= 0;
    }
    function a(f) {
      var h = f.offsetWidth <= 0 && f.offsetHeight <= 0;
      if (h && !f.innerHTML) return !0;
      try {
        var p = window.getComputedStyle(f), g = p.getPropertyValue("display");
        return h ? g !== r && i(f, p) : g === n;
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
    function c(f, h) {
      var p = f.nodeName.toLowerCase(), g = o.test(p) && !f.disabled || p === "a" && f.href || h;
      return g && s(f);
    }
    function l(f) {
      var h = f.getAttribute("tabindex");
      h === null && (h = void 0);
      var p = isNaN(h);
      return (p || h >= 0) && c(f, !p);
    }
    function d(f) {
      var h = [].slice.call(f.querySelectorAll("*"), 0).reduce(function(p, g) {
        return p.concat(g.shadowRoot ? d(g.shadowRoot) : [g]);
      }, []);
      return h.filter(l);
    }
    e.exports = t.default;
  })(S0, S0.exports)), S0.exports;
}
var m1;
function lb() {
  if (m1) return St;
  m1 = 1, Object.defineProperty(St, "__esModule", {
    value: !0
  }), St.resetState = a, St.log = s, St.handleBlur = c, St.handleFocus = l, St.markForFocusLater = d, St.returnFocus = f, St.popWithoutFocus = h, St.setupScopedFocus = p, St.teardownScopedFocus = g;
  var e = g3(), t = n(e);
  function n(m) {
    return m && m.__esModule ? m : { default: m };
  }
  var r = [], o = null, i = !1;
  function a() {
    r = [];
  }
  function s() {
    process.env.NODE_ENV !== "production" && (console.log("focusManager ----------"), r.forEach(function(m) {
      var v = m || {};
      console.log(v.nodeName, v.className, v.id);
    }), console.log("end focusManager ----------"));
  }
  function c() {
    i = !0;
  }
  function l() {
    if (i) {
      if (i = !1, !o)
        return;
      setTimeout(function() {
        if (!o.contains(document.activeElement)) {
          var m = (0, t.default)(o)[0] || o;
          m.focus();
        }
      }, 0);
    }
  }
  function d() {
    r.push(document.activeElement);
  }
  function f() {
    var m = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !1, v = null;
    try {
      r.length !== 0 && (v = r.pop(), v.focus({ preventScroll: m }));
      return;
    } catch {
      console.warn(["You tried to return focus to", v, "but it is not in the DOM anymore"].join(" "));
    }
  }
  function h() {
    r.length > 0 && r.pop();
  }
  function p(m) {
    o = m, window.addEventListener ? (window.addEventListener("blur", c, !1), document.addEventListener("focus", l, !0)) : (window.attachEvent("onBlur", c), document.attachEvent("onFocus", l));
  }
  function g() {
    o = null, window.addEventListener ? (window.removeEventListener("blur", c), document.removeEventListener("focus", l)) : (window.detachEvent("onBlur", c), document.detachEvent("onFocus", l));
  }
  return St;
}
var M0 = { exports: {} }, g1;
function ub() {
  return g1 || (g1 = 1, (function(e, t) {
    Object.defineProperty(t, "__esModule", {
      value: !0
    }), t.default = a;
    var n = g3(), r = o(n);
    function o(s) {
      return s && s.__esModule ? s : { default: s };
    }
    function i() {
      var s = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : document;
      return s.activeElement.shadowRoot ? i(s.activeElement.shadowRoot) : s.activeElement;
    }
    function a(s, c) {
      var l = (0, r.default)(s);
      if (!l.length) {
        c.preventDefault();
        return;
      }
      var d = void 0, f = c.shiftKey, h = l[0], p = l[l.length - 1], g = i();
      if (s === g) {
        if (!f) return;
        d = p;
      }
      if (p === g && !f && (d = h), h === g && f && (d = p), d) {
        c.preventDefault(), d.focus();
        return;
      }
      var m = /(\bChrome\b|\bSafari\b)\//.exec(navigator.userAgent), v = m != null && m[1] != "Chrome" && /\biPod\b|\biPad\b/g.exec(navigator.userAgent) == null;
      if (v) {
        var x = l.indexOf(g);
        if (x > -1 && (x += f ? -1 : 1), d = l[x], typeof d > "u") {
          c.preventDefault(), d = f ? p : h, d.focus();
          return;
        }
        c.preventDefault(), d.focus();
      }
    }
    e.exports = t.default;
  })(M0, M0.exports)), M0.exports;
}
var Tt = {}, Xr, v1;
function db() {
  if (v1) return Xr;
  v1 = 1;
  var e = process.env.NODE_ENV !== "production", t = function() {
  };
  if (e) {
    var n = function(o, i) {
      var a = arguments.length;
      i = new Array(a > 1 ? a - 1 : 0);
      for (var s = 1; s < a; s++)
        i[s - 1] = arguments[s];
      var c = 0, l = "Warning: " + o.replace(/%s/g, function() {
        return i[c++];
      });
      typeof console < "u" && console.error(l);
      try {
        throw new Error(l);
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
  return Xr = t, Xr;
}
var Ft = {}, Qr = { exports: {} };
var y1;
function fb() {
  return y1 || (y1 = 1, (function(e) {
    (function() {
      var t = !!(typeof window < "u" && window.document && window.document.createElement), n = {
        canUseDOM: t,
        canUseWorkers: typeof Worker < "u",
        canUseEventListeners: t && !!(window.addEventListener || window.attachEvent),
        canUseViewport: t && !!window.screen
      };
      e.exports ? e.exports = n : window.ExecutionEnvironment = n;
    })();
  })(Qr)), Qr.exports;
}
var C1;
function ea() {
  if (C1) return Ft;
  C1 = 1, Object.defineProperty(Ft, "__esModule", {
    value: !0
  }), Ft.canUseDOM = Ft.SafeNodeList = Ft.SafeHTMLCollection = void 0;
  var e = fb(), t = n(e);
  function n(i) {
    return i && i.__esModule ? i : { default: i };
  }
  var r = t.default, o = r.canUseDOM ? window.HTMLElement : {};
  return Ft.SafeHTMLCollection = r.canUseDOM ? window.HTMLCollection : {}, Ft.SafeNodeList = r.canUseDOM ? window.NodeList : {}, Ft.canUseDOM = r.canUseDOM, Ft.default = o, Ft;
}
var w1;
function v3() {
  if (w1) return Tt;
  w1 = 1, Object.defineProperty(Tt, "__esModule", {
    value: !0
  }), Tt.resetState = i, Tt.log = a, Tt.assertNodeList = s, Tt.setElement = c, Tt.validateElement = l, Tt.hide = d, Tt.show = f, Tt.documentNotReadyOrSSRTesting = h;
  var e = db(), t = r(e), n = ea();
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
  function s(p, g) {
    if (!p || !p.length)
      throw new Error("react-modal: No elements were found for selector " + g + ".");
  }
  function c(p) {
    var g = p;
    if (typeof g == "string" && n.canUseDOM) {
      var m = document.querySelectorAll(g);
      s(m, g), g = m;
    }
    return o = g || o, o;
  }
  function l(p) {
    var g = p || o;
    return g ? Array.isArray(g) || g instanceof HTMLCollection || g instanceof NodeList ? g : [g] : ((0, t.default)(!1, ["react-modal: App element is not defined.", "Please use `Modal.setAppElement(el)` or set `appElement={el}`.", "This is needed so screen readers don't see main content", "when modal is opened. It is not recommended, but you can opt-out", "by setting `ariaHideApp={false}`."].join(" ")), []);
  }
  function d(p) {
    var g = !0, m = !1, v = void 0;
    try {
      for (var x = l(p)[Symbol.iterator](), C; !(g = (C = x.next()).done); g = !0) {
        var y = C.value;
        y.setAttribute("aria-hidden", "true");
      }
    } catch (w) {
      m = !0, v = w;
    } finally {
      try {
        !g && x.return && x.return();
      } finally {
        if (m)
          throw v;
      }
    }
  }
  function f(p) {
    var g = !0, m = !1, v = void 0;
    try {
      for (var x = l(p)[Symbol.iterator](), C; !(g = (C = x.next()).done); g = !0) {
        var y = C.value;
        y.removeAttribute("aria-hidden");
      }
    } catch (w) {
      m = !0, v = w;
    } finally {
      try {
        !g && x.return && x.return();
      } finally {
        if (m)
          throw v;
      }
    }
  }
  function h() {
    o = null;
  }
  return Tt;
}
var Mn = {}, b1;
function hb() {
  if (b1) return Mn;
  b1 = 1, Object.defineProperty(Mn, "__esModule", {
    value: !0
  }), Mn.resetState = r, Mn.log = o;
  var e = {}, t = {};
  function n(l, d) {
    l.classList.remove(d);
  }
  function r() {
    var l = document.getElementsByTagName("html")[0];
    for (var d in e)
      n(l, e[d]);
    var f = document.body;
    for (var h in t)
      n(f, t[h]);
    e = {}, t = {};
  }
  function o() {
    if (process.env.NODE_ENV !== "production") {
      var l = document.getElementsByTagName("html")[0].className, d = `Show tracked classes:

`;
      d += "<html /> (" + l + `):
  `;
      for (var f in e)
        d += "  " + f + " " + e[f] + `
  `;
      l = document.body.className, d += `

doc.body (` + l + `):
  `;
      for (var h in t)
        d += "  " + h + " " + t[h] + `
  `;
      d += `
`, console.log(d);
    }
  }
  var i = function(d, f) {
    return d[f] || (d[f] = 0), d[f] += 1, f;
  }, a = function(d, f) {
    return d[f] && (d[f] -= 1), f;
  }, s = function(d, f, h) {
    h.forEach(function(p) {
      i(f, p), d.add(p);
    });
  }, c = function(d, f, h) {
    h.forEach(function(p) {
      a(f, p), f[p] === 0 && d.remove(p);
    });
  };
  return Mn.add = function(d, f) {
    return s(d.classList, d.nodeName.toLowerCase() == "html" ? e : t, f.split(" "));
  }, Mn.remove = function(d, f) {
    return c(d.classList, d.nodeName.toLowerCase() == "html" ? e : t, f.split(" "));
  }, Mn;
}
var jn = {}, x1;
function y3() {
  if (x1) return jn;
  x1 = 1, Object.defineProperty(jn, "__esModule", {
    value: !0
  }), jn.log = r, jn.resetState = o;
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
      var c = a.openInstances.indexOf(s);
      if (c === -1) {
        process.env.NODE_ENV !== "production" && console.warn("React-Modal: Unable to deregister " + s + " as it was never registered");
        return;
      }
      a.openInstances.splice(c, 1), a.emit("deregister");
    }, this.subscribe = function(s) {
      a.subscribers.push(s);
    }, this.emit = function(s) {
      a.subscribers.forEach(function(c) {
        return c(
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
  return jn.default = n, jn;
}
var x2 = {}, _1;
function pb() {
  if (_1) return x2;
  _1 = 1, Object.defineProperty(x2, "__esModule", {
    value: !0
  }), x2.resetState = a, x2.log = s;
  var e = y3(), t = n(e);
  function n(d) {
    return d && d.__esModule ? d : { default: d };
  }
  var r = void 0, o = void 0, i = [];
  function a() {
    for (var d = [r, o], f = 0; f < d.length; f++) {
      var h = d[f];
      h && h.parentNode && h.parentNode.removeChild(h);
    }
    r = o = null, i = [];
  }
  function s() {
    console.log("bodyTrap ----------"), console.log(i.length);
    for (var d = [r, o], f = 0; f < d.length; f++) {
      var h = d[f], p = h || {};
      console.log(p.nodeName, p.className, p.id);
    }
    console.log("edn bodyTrap ----------");
  }
  function c() {
    if (i.length === 0) {
      process.env.NODE_ENV !== "production" && console.warn("React-Modal: Open instances > 0 expected");
      return;
    }
    i[i.length - 1].focusContent();
  }
  function l(d, f) {
    !r && !o && (r = document.createElement("div"), r.setAttribute("data-react-modal-body-trap", ""), r.style.position = "absolute", r.style.opacity = "0", r.setAttribute("tabindex", "0"), r.addEventListener("focus", c), o = r.cloneNode(), o.addEventListener("focus", c)), i = f, i.length > 0 ? (document.body.firstChild !== r && document.body.insertBefore(r, document.body.firstChild), document.body.lastChild !== o && document.body.appendChild(o)) : (r.parentElement && r.parentElement.removeChild(r), o.parentElement && o.parentElement.removeChild(o));
  }
  return t.default.subscribe(l), x2;
}
var L1;
function mb() {
  return L1 || (L1 = 1, (function(e, t) {
    Object.defineProperty(t, "__esModule", {
      value: !0
    });
    var n = Object.assign || function(_) {
      for (var k = 1; k < arguments.length; k++) {
        var R = arguments[k];
        for (var L in R)
          Object.prototype.hasOwnProperty.call(R, L) && (_[L] = R[L]);
      }
      return _;
    }, r = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(_) {
      return typeof _;
    } : function(_) {
      return _ && typeof Symbol == "function" && _.constructor === Symbol && _ !== Symbol.prototype ? "symbol" : typeof _;
    }, o = /* @__PURE__ */ (function() {
      function _(k, R) {
        for (var L = 0; L < R.length; L++) {
          var N = R[L];
          N.enumerable = N.enumerable || !1, N.configurable = !0, "value" in N && (N.writable = !0), Object.defineProperty(k, N.key, N);
        }
      }
      return function(k, R, L) {
        return R && _(k.prototype, R), L && _(k, L), k;
      };
    })(), i = me, a = /* @__PURE__ */ ui(), s = b(a), c = lb(), l = w(c), d = ub(), f = b(d), h = v3(), p = w(h), g = hb(), m = w(g), v = ea(), x = b(v), C = y3(), y = b(C);
    pb();
    function w(_) {
      if (_ && _.__esModule)
        return _;
      var k = {};
      if (_ != null)
        for (var R in _)
          Object.prototype.hasOwnProperty.call(_, R) && (k[R] = _[R]);
      return k.default = _, k;
    }
    function b(_) {
      return _ && _.__esModule ? _ : { default: _ };
    }
    function I(_, k) {
      if (!(_ instanceof k))
        throw new TypeError("Cannot call a class as a function");
    }
    function D(_, k) {
      if (!_)
        throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return k && (typeof k == "object" || typeof k == "function") ? k : _;
    }
    function Z(_, k) {
      if (typeof k != "function" && k !== null)
        throw new TypeError("Super expression must either be null or a function, not " + typeof k);
      _.prototype = Object.create(k && k.prototype, { constructor: { value: _, enumerable: !1, writable: !0, configurable: !0 } }), k && (Object.setPrototypeOf ? Object.setPrototypeOf(_, k) : _.__proto__ = k);
    }
    var $ = {
      overlay: "ReactModal__Overlay",
      content: "ReactModal__Content"
    }, V = function(k) {
      return k.code === "Tab" || k.keyCode === 9;
    }, M = function(k) {
      return k.code === "Escape" || k.keyCode === 27;
    }, T = 0, H = (function(_) {
      Z(k, _);
      function k(R) {
        I(this, k);
        var L = D(this, (k.__proto__ || Object.getPrototypeOf(k)).call(this, R));
        return L.setOverlayRef = function(N) {
          L.overlay = N, L.props.overlayRef && L.props.overlayRef(N);
        }, L.setContentRef = function(N) {
          L.content = N, L.props.contentRef && L.props.contentRef(N);
        }, L.afterClose = function() {
          var N = L.props, W = N.appElement, S = N.ariaHideApp, E = N.htmlOpenClassName, B = N.bodyOpenClassName, F = N.parentSelector, z = F && F().ownerDocument || document;
          B && m.remove(z.body, B), E && m.remove(z.getElementsByTagName("html")[0], E), S && T > 0 && (T -= 1, T === 0 && p.show(W)), L.props.shouldFocusAfterRender && (L.props.shouldReturnFocusAfterClose ? (l.returnFocus(L.props.preventScroll), l.teardownScopedFocus()) : l.popWithoutFocus()), L.props.onAfterClose && L.props.onAfterClose(), y.default.deregister(L);
        }, L.open = function() {
          L.beforeOpen(), L.state.afterOpen && L.state.beforeClose ? (clearTimeout(L.closeTimer), L.setState({ beforeClose: !1 })) : (L.props.shouldFocusAfterRender && (l.setupScopedFocus(L.node), l.markForFocusLater()), L.setState({ isOpen: !0 }, function() {
            L.openAnimationFrame = requestAnimationFrame(function() {
              L.setState({ afterOpen: !0 }), L.props.isOpen && L.props.onAfterOpen && L.props.onAfterOpen({
                overlayEl: L.overlay,
                contentEl: L.content
              });
            });
          }));
        }, L.close = function() {
          L.props.closeTimeoutMS > 0 ? L.closeWithTimeout() : L.closeWithoutTimeout();
        }, L.focusContent = function() {
          return L.content && !L.contentHasFocus() && L.content.focus({ preventScroll: !0 });
        }, L.closeWithTimeout = function() {
          var N = Date.now() + L.props.closeTimeoutMS;
          L.setState({ beforeClose: !0, closesAt: N }, function() {
            L.closeTimer = setTimeout(L.closeWithoutTimeout, L.state.closesAt - Date.now());
          });
        }, L.closeWithoutTimeout = function() {
          L.setState({
            beforeClose: !1,
            isOpen: !1,
            afterOpen: !1,
            closesAt: null
          }, L.afterClose);
        }, L.handleKeyDown = function(N) {
          V(N) && (0, f.default)(L.content, N), L.props.shouldCloseOnEsc && M(N) && (N.stopPropagation(), L.requestClose(N));
        }, L.handleOverlayOnClick = function(N) {
          L.shouldClose === null && (L.shouldClose = !0), L.shouldClose && L.props.shouldCloseOnOverlayClick && (L.ownerHandlesClose() ? L.requestClose(N) : L.focusContent()), L.shouldClose = null;
        }, L.handleContentOnMouseUp = function() {
          L.shouldClose = !1;
        }, L.handleOverlayOnMouseDown = function(N) {
          !L.props.shouldCloseOnOverlayClick && N.target == L.overlay && N.preventDefault();
        }, L.handleContentOnClick = function() {
          L.shouldClose = !1;
        }, L.handleContentOnMouseDown = function() {
          L.shouldClose = !1;
        }, L.requestClose = function(N) {
          return L.ownerHandlesClose() && L.props.onRequestClose(N);
        }, L.ownerHandlesClose = function() {
          return L.props.onRequestClose;
        }, L.shouldBeClosed = function() {
          return !L.state.isOpen && !L.state.beforeClose;
        }, L.contentHasFocus = function() {
          return document.activeElement === L.content || L.content.contains(document.activeElement);
        }, L.buildClassName = function(N, W) {
          var S = (typeof W > "u" ? "undefined" : r(W)) === "object" ? W : {
            base: $[N],
            afterOpen: $[N] + "--after-open",
            beforeClose: $[N] + "--before-close"
          }, E = S.base;
          return L.state.afterOpen && (E = E + " " + S.afterOpen), L.state.beforeClose && (E = E + " " + S.beforeClose), typeof W == "string" && W ? E + " " + W : E;
        }, L.attributesFromObject = function(N, W) {
          return Object.keys(W).reduce(function(S, E) {
            return S[N + "-" + E] = W[E], S;
          }, {});
        }, L.state = {
          afterOpen: !1,
          beforeClose: !1
        }, L.shouldClose = null, L.moveFromContentToOverlay = null, L;
      }
      return o(k, [{
        key: "componentDidMount",
        value: function() {
          this.props.isOpen && this.open();
        }
      }, {
        key: "componentDidUpdate",
        value: function(L, N) {
          process.env.NODE_ENV !== "production" && (L.bodyOpenClassName !== this.props.bodyOpenClassName && console.warn('React-Modal: "bodyOpenClassName" prop has been modified. This may cause unexpected behavior when multiple modals are open.'), L.htmlOpenClassName !== this.props.htmlOpenClassName && console.warn('React-Modal: "htmlOpenClassName" prop has been modified. This may cause unexpected behavior when multiple modals are open.')), this.props.isOpen && !L.isOpen ? this.open() : !this.props.isOpen && L.isOpen && this.close(), this.props.shouldFocusAfterRender && this.state.isOpen && !N.isOpen && this.focusContent();
        }
      }, {
        key: "componentWillUnmount",
        value: function() {
          this.state.isOpen && this.afterClose(), clearTimeout(this.closeTimer), cancelAnimationFrame(this.openAnimationFrame);
        }
      }, {
        key: "beforeOpen",
        value: function() {
          var L = this.props, N = L.appElement, W = L.ariaHideApp, S = L.htmlOpenClassName, E = L.bodyOpenClassName, B = L.parentSelector, F = B && B().ownerDocument || document;
          E && m.add(F.body, E), S && m.add(F.getElementsByTagName("html")[0], S), W && (T += 1, p.hide(N)), y.default.register(this);
        }
        // Don't steal focus from inner elements
      }, {
        key: "render",
        value: function() {
          var L = this.props, N = L.id, W = L.className, S = L.overlayClassName, E = L.defaultStyles, B = L.children, F = W ? {} : E.content, z = S ? {} : E.overlay;
          if (this.shouldBeClosed())
            return null;
          var q = {
            ref: this.setOverlayRef,
            className: this.buildClassName("overlay", S),
            style: n({}, z, this.props.style.overlay),
            onClick: this.handleOverlayOnClick,
            onMouseDown: this.handleOverlayOnMouseDown
          }, Y = n({
            id: N,
            ref: this.setContentRef,
            style: n({}, F, this.props.style.content),
            className: this.buildClassName("content", W),
            tabIndex: "-1",
            onKeyDown: this.handleKeyDown,
            onMouseDown: this.handleContentOnMouseDown,
            onMouseUp: this.handleContentOnMouseUp,
            onClick: this.handleContentOnClick,
            role: this.props.role,
            "aria-label": this.props.contentLabel
          }, this.attributesFromObject("aria", n({ modal: !0 }, this.props.aria)), this.attributesFromObject("data", this.props.data || {}), {
            "data-testid": this.props.testId
          }), Q = this.props.contentElement(Y, B);
          return this.props.overlayElement(q, Q);
        }
      }]), k;
    })(i.Component);
    H.defaultProps = {
      style: {
        overlay: {},
        content: {}
      },
      defaultStyles: {}
    }, H.propTypes = {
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
      appElement: s.default.oneOfType([s.default.instanceOf(x.default), s.default.instanceOf(v.SafeHTMLCollection), s.default.instanceOf(v.SafeNodeList), s.default.arrayOf(s.default.instanceOf(x.default))]),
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
    }, t.default = H, e.exports = t.default;
  })(L0, L0.exports)), L0.exports;
}
function C3() {
  var e = this.constructor.getDerivedStateFromProps(this.props, this.state);
  e != null && this.setState(e);
}
function w3(e) {
  function t(n) {
    var r = this.constructor.getDerivedStateFromProps(e, n);
    return r ?? null;
  }
  this.setState(t.bind(this));
}
function b3(e, t) {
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
C3.__suppressDeprecationWarning = !0;
w3.__suppressDeprecationWarning = !0;
b3.__suppressDeprecationWarning = !0;
function gb(e) {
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
  if (typeof e.getDerivedStateFromProps == "function" && (t.componentWillMount = C3, t.componentWillReceiveProps = w3), typeof t.getSnapshotBeforeUpdate == "function") {
    if (typeof t.componentDidUpdate != "function")
      throw new Error(
        "Cannot polyfill getSnapshotBeforeUpdate() for components that do not define componentDidUpdate() on the prototype"
      );
    t.componentWillUpdate = b3;
    var s = t.componentDidUpdate;
    t.componentDidUpdate = function(l, d, f) {
      var h = this.__reactInternalSnapshotFlag ? this.__reactInternalSnapshot : f;
      s.call(this, l, d, h);
    };
  }
  return e;
}
const vb = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  polyfill: gb
}, Symbol.toStringTag, { value: "Module" })), yb = /* @__PURE__ */ _4(vb);
var S1;
function Cb() {
  if (S1) return hn;
  S1 = 1, Object.defineProperty(hn, "__esModule", {
    value: !0
  }), hn.bodyOpenClassName = hn.portalClassName = void 0;
  var e = Object.assign || function(M) {
    for (var T = 1; T < arguments.length; T++) {
      var H = arguments[T];
      for (var _ in H)
        Object.prototype.hasOwnProperty.call(H, _) && (M[_] = H[_]);
    }
    return M;
  }, t = /* @__PURE__ */ (function() {
    function M(T, H) {
      for (var _ = 0; _ < H.length; _++) {
        var k = H[_];
        k.enumerable = k.enumerable || !1, k.configurable = !0, "value" in k && (k.writable = !0), Object.defineProperty(T, k.key, k);
      }
    }
    return function(T, H, _) {
      return H && M(T.prototype, H), _ && M(T, _), T;
    };
  })(), n = me, r = v(n), o = sd, i = v(o), a = /* @__PURE__ */ ui(), s = v(a), c = mb(), l = v(c), d = v3(), f = m(d), h = ea(), p = v(h), g = yb;
  function m(M) {
    if (M && M.__esModule)
      return M;
    var T = {};
    if (M != null)
      for (var H in M)
        Object.prototype.hasOwnProperty.call(M, H) && (T[H] = M[H]);
    return T.default = M, T;
  }
  function v(M) {
    return M && M.__esModule ? M : { default: M };
  }
  function x(M, T) {
    if (!(M instanceof T))
      throw new TypeError("Cannot call a class as a function");
  }
  function C(M, T) {
    if (!M)
      throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return T && (typeof T == "object" || typeof T == "function") ? T : M;
  }
  function y(M, T) {
    if (typeof T != "function" && T !== null)
      throw new TypeError("Super expression must either be null or a function, not " + typeof T);
    M.prototype = Object.create(T && T.prototype, { constructor: { value: M, enumerable: !1, writable: !0, configurable: !0 } }), T && (Object.setPrototypeOf ? Object.setPrototypeOf(M, T) : M.__proto__ = T);
  }
  var w = hn.portalClassName = "ReactModalPortal", b = hn.bodyOpenClassName = "ReactModal__Body--open", I = h.canUseDOM && i.default.createPortal !== void 0, D = function(T) {
    return document.createElement(T);
  }, Z = function() {
    return I ? i.default.createPortal : i.default.unstable_renderSubtreeIntoContainer;
  };
  function $(M) {
    return M();
  }
  var V = (function(M) {
    y(T, M);
    function T() {
      var H, _, k, R;
      x(this, T);
      for (var L = arguments.length, N = Array(L), W = 0; W < L; W++)
        N[W] = arguments[W];
      return R = (_ = (k = C(this, (H = T.__proto__ || Object.getPrototypeOf(T)).call.apply(H, [this].concat(N))), k), k.removePortal = function() {
        !I && i.default.unmountComponentAtNode(k.node);
        var S = $(k.props.parentSelector);
        S && S.contains(k.node) ? S.removeChild(k.node) : console.warn('React-Modal: "parentSelector" prop did not returned any DOM element. Make sure that the parent element is unmounted to avoid any memory leaks.');
      }, k.portalRef = function(S) {
        k.portal = S;
      }, k.renderPortal = function(S) {
        var E = Z(), B = E(k, r.default.createElement(l.default, e({ defaultStyles: T.defaultStyles }, S)), k.node);
        k.portalRef(B);
      }, _), C(k, R);
    }
    return t(T, [{
      key: "componentDidMount",
      value: function() {
        if (h.canUseDOM) {
          I || (this.node = D("div")), this.node.className = this.props.portalClassName;
          var _ = $(this.props.parentSelector);
          _.appendChild(this.node), !I && this.renderPortal(this.props);
        }
      }
    }, {
      key: "getSnapshotBeforeUpdate",
      value: function(_) {
        var k = $(_.parentSelector), R = $(this.props.parentSelector);
        return { prevParent: k, nextParent: R };
      }
    }, {
      key: "componentDidUpdate",
      value: function(_, k, R) {
        if (h.canUseDOM) {
          var L = this.props, N = L.isOpen, W = L.portalClassName;
          _.portalClassName !== W && (this.node.className = W);
          var S = R.prevParent, E = R.nextParent;
          E !== S && (S.removeChild(this.node), E.appendChild(this.node)), !(!_.isOpen && !N) && !I && this.renderPortal(this.props);
        }
      }
    }, {
      key: "componentWillUnmount",
      value: function() {
        if (!(!h.canUseDOM || !this.node || !this.portal)) {
          var _ = this.portal.state, k = Date.now(), R = _.isOpen && this.props.closeTimeoutMS && (_.closesAt || k + this.props.closeTimeoutMS);
          R ? (_.beforeClose || this.portal.closeWithTimeout(), setTimeout(this.removePortal, R - k)) : this.removePortal();
        }
      }
    }, {
      key: "render",
      value: function() {
        if (!h.canUseDOM || !I)
          return null;
        !this.node && I && (this.node = D("div"));
        var _ = Z();
        return _(r.default.createElement(l.default, e({
          ref: this.portalRef,
          defaultStyles: T.defaultStyles
        }, this.props)), this.node);
      }
    }], [{
      key: "setAppElement",
      value: function(_) {
        f.setElement(_);
      }
      /* eslint-disable react/no-unused-prop-types */
      /* eslint-enable react/no-unused-prop-types */
    }]), T;
  })(n.Component);
  return V.propTypes = {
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
  }, V.defaultProps = {
    isOpen: !1,
    portalClassName: w,
    bodyOpenClassName: b,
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
    overlayElement: function(T, H) {
      return r.default.createElement(
        "div",
        T,
        H
      );
    },
    contentElement: function(T, H) {
      return r.default.createElement(
        "div",
        T,
        H
      );
    }
  }, V.defaultStyles = {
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
  }, (0, g.polyfill)(V), process.env.NODE_ENV !== "production" && (V.setCreateHTMLElement = function(M) {
    return D = M;
  }), hn.default = V, hn;
}
var M1;
function wb() {
  return M1 || (M1 = 1, (function(e, t) {
    Object.defineProperty(t, "__esModule", {
      value: !0
    });
    var n = Cb(), r = o(n);
    function o(i) {
      return i && i.__esModule ? i : { default: i };
    }
    t.default = r.default, e.exports = t.default;
  })(_0, _0.exports)), _0.exports;
}
var bb = wb();
const x3 = /* @__PURE__ */ ar(bb), xb = P(G).withConfig({
  displayName: "modal-header__ModalHeaderContainer",
  componentId: "sc-1rinwdo-0"
})(({
  theme: e,
  marginBottom: t
}) => e.withMedia({
  marginBottom: t || "40px"
})), _b = P.div.withConfig({
  displayName: "modal-header__CloseButton",
  componentId: "sc-1rinwdo-1"
})(() => ({
  cursor: "pointer",
  padding: "0 10px"
})), Lb = P(ge).withConfig({
  displayName: "modal-header__StyledSvgIcon",
  componentId: "sc-1rinwdo-2"
})(({
  theme: e
}) => ({
  path: {
    stroke: e.styleguideColors.contentBlue
  }
})), _3 = ({
  onClose: e,
  headerLogo: t,
  marginBottom: n
}) => /* @__PURE__ */ A(xb, { justify: t ? "space-between" : "end", align: "center", marginBottom: n, children: [
  t && t,
  e && /* @__PURE__ */ u(_b, { onClick: e, tabIndex: 0, onKeyDown: (r) => {
    r.key === "Enter" && e && e();
  }, children: /* @__PURE__ */ u(Lb, { src: Vd, size: 20 }) })
] });
var q2 = /* @__PURE__ */ ((e) => (e.TopRight = "topRight", e.Center = "center", e))(q2 || {});
const Sb = {
  left: "50%",
  right: "auto",
  bottom: "auto",
  border: "none",
  borderRadius: "12px",
  padding: "32px 24px 24px 24px",
  top: "50%",
  transform: "translate(-50%, -50%)"
}, Mb = {
  top: "40px",
  left: "auto",
  right: "40px",
  border: "none",
  bottom: "auto",
  borderRadius: "12px",
  padding: "16px 24px 24px 24px"
}, Eb = P(Ne).withConfig({
  displayName: "confirmation-window__ModalContainer",
  componentId: "sc-6fbghq-0"
})(({
  theme: e,
  position: t
}) => e.withMedia({
  width: t === "topRight" ? ["300px", "350px", "350px"] : ["300px", "400px", "446px"],
  background: e.styleguideColors.backgroundPrimary,
  borderColor: e.styleguideColors.backgroundPrimary
})), Ib = P(G).withConfig({
  displayName: "confirmation-window__ImageWrapper",
  componentId: "sc-6fbghq-1"
})(({
  theme: e
}) => e.withMedia({
  margin: "15px 0 35px 0"
})), Pb = P.div.withConfig({
  displayName: "confirmation-window__StyledCaption",
  componentId: "sc-6fbghq-2"
})(({
  theme: e,
  position: t
}) => e.withMedia({
  textAlign: t === "topRight" ? "left" : "center",
  marginBottom: "16px"
})), kb = P(U2).withConfig({
  displayName: "confirmation-window__StyledCaptionText",
  componentId: "sc-6fbghq-3"
})(({
  theme: e
}) => e.withMedia({
  fontWeight: [600, 600, 700],
  fontSize: ["20px", "24px", "24px"],
  color: e.styleguideColors.contentPrimary
})), Tb = P(O).withConfig({
  displayName: "confirmation-window__InformationText",
  componentId: "sc-6fbghq-4"
})(({
  theme: e,
  position: t
}) => e.withMedia({
  textAlign: t === "topRight" ? "left" : "center",
  color: e.styleguideColors.contentSecondary
})), Hb = P(G).withConfig({
  displayName: "confirmation-window__ButtonsContainer",
  componentId: "sc-6fbghq-5"
})(({
  theme: e,
  position: t
}) => e.withMedia({
  marginTop: t === "topRight" ? "40px" : ["32px", "32px", "56px"],
  flexDirection: ["column", "row", "row"]
})), Db = P(n2).withConfig({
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
})), Ab = P(n2).withConfig({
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
})), kM = ({
  isOpen: e,
  position: t,
  title: n,
  withHeader: r,
  headerLogo: o,
  bodyImg: i,
  information: a,
  confirmLabel: s,
  confirmColor: c,
  onConfirm: l,
  dismissLabel: d,
  onDismiss: f,
  themeMode: h,
  portalClass: p = "portal"
}) => {
  const g = N2(), m = {
    overlay: {
      backgroundColor: g.styleguideColors.backgroundOverlay,
      zIndex: 20
    },
    content: t === "topRight" ? {
      ...Mb,
      backgroundColor: g.styleguideColors.backgroundPrimary,
      borderColor: g.styleguideColors.backgroundPrimary,
      boxShadow: h === Lo.dark ? "0px 16px 48px rgba(9, 12, 26, 0.5)" : "0px 16px 48px rgba(26, 25, 25, 0.2)"
    } : {
      ...Sb,
      backgroundColor: g.styleguideColors.backgroundPrimary,
      borderColor: g.styleguideColors.backgroundPrimary,
      boxShadow: h === Lo.dark ? "0px 16px 48px rgba(9, 12, 26, 0.5)" : "0px 16px 48px rgba(26, 25, 25, 0.2)"
    }
  };
  return /* @__PURE__ */ u(pe, { children: e && /* @__PURE__ */ u(x3, { isOpen: e, style: m, onRequestClose: f, shouldCloseOnEsc: !0, shouldCloseOnOverlayClick: !0, portalClassName: p, role: "dialog", "aria-modal": "true", children: /* @__PURE__ */ A(Eb, { position: t, children: [
    r && /* @__PURE__ */ u(_3, { themeMode: h, headerLogo: o, onClose: f }),
    i && /* @__PURE__ */ u(Ib, { justify: "center", children: i }),
    /* @__PURE__ */ u(Pb, { position: t, children: /* @__PURE__ */ u(kb, { size: 1, scale: "lg", children: n }) }),
    /* @__PURE__ */ u(G, { justify: "center", children: /* @__PURE__ */ u(Tb, { position: t, size: 3, scale: "sm", children: a }) }),
    /* @__PURE__ */ A(Hb, { position: t, gap: "16px", justify: "space-between", children: [
      d && /* @__PURE__ */ u(Ab, { color: "utility", hasOutline: !0, onClick: f, tabIndex: 0, onKeyDown: (v) => {
        v.key === "Enter" && f();
      }, children: d }),
      /* @__PURE__ */ u(Db, { onClick: l, hasOutline: !0, tabIndex: 0, onKeyDown: (v) => {
        v.key === "Enter" && l();
      }, children: s })
    ] })
  ] }) }) });
};
var Nb = 20, Rb = 1, Bn = 1e6, E1 = 1e6, Ob = -7, Bb = 21, Fb = !1, Y2 = "[big.js] ", Zn = Y2 + "Invalid ", _r = Zn + "decimal places", Vb = Zn + "rounding mode", L3 = Y2 + "Division by zero", Ae = {}, Ut = void 0, $b = /^-?(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i;
function S3() {
  function e(t) {
    var n = this;
    if (!(n instanceof e))
      return t === Ut && arguments.length === 0 ? S3() : new e(t);
    if (t instanceof e)
      n.s = t.s, n.e = t.e, n.c = t.c.slice();
    else {
      if (typeof t != "string") {
        if (e.strict === !0 && typeof t != "bigint")
          throw TypeError(Zn + "value");
        t = t === 0 && 1 / t < 0 ? "-0" : String(t);
      }
      Wb(n, t);
    }
    n.constructor = e;
  }
  return e.prototype = Ae, e.DP = Nb, e.RM = Rb, e.NE = Ob, e.PE = Bb, e.strict = Fb, e.roundDown = 0, e.roundHalfUp = 1, e.roundHalfEven = 2, e.roundUp = 3, e;
}
function Wb(e, t) {
  var n, r, o;
  if (!$b.test(t))
    throw Error(Zn + "number");
  for (e.s = t.charAt(0) == "-" ? (t = t.slice(1), -1) : 1, (n = t.indexOf(".")) > -1 && (t = t.replace(".", "")), (r = t.search(/e/i)) > 0 ? (n < 0 && (n = r), n += +t.slice(r + 1), t = t.substring(0, r)) : n < 0 && (n = t.length), o = t.length, r = 0; r < o && t.charAt(r) == "0"; ) ++r;
  if (r == o)
    e.c = [e.e = 0];
  else {
    for (; o > 0 && t.charAt(--o) == "0"; ) ;
    for (e.e = n - r - 1, e.c = [], n = 0; r <= o; ) e.c[n++] = +t.charAt(r++);
  }
  return e;
}
function zn(e, t, n, r) {
  var o = e.c;
  if (n === Ut && (n = e.constructor.RM), n !== 0 && n !== 1 && n !== 2 && n !== 3)
    throw Error(Vb);
  if (t < 1)
    r = n === 3 && (r || !!o[0]) || t === 0 && (n === 1 && o[0] >= 5 || n === 2 && (o[0] > 5 || o[0] === 5 && (r || o[1] !== Ut))), o.length = 1, r ? (e.e = e.e - t + 1, o[0] = 1) : o[0] = e.e = 0;
  else if (t < o.length) {
    if (r = n === 1 && o[t] >= 5 || n === 2 && (o[t] > 5 || o[t] === 5 && (r || o[t + 1] !== Ut || o[t - 1] & 1)) || n === 3 && (r || !!o[0]), o.length = t, r) {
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
function Gn(e, t, n) {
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
Ae.abs = function() {
  var e = new this.constructor(this);
  return e.s = 1, e;
};
Ae.cmp = function(e) {
  var t, n = this, r = n.c, o = (e = new n.constructor(e)).c, i = n.s, a = e.s, s = n.e, c = e.e;
  if (!r[0] || !o[0]) return r[0] ? i : o[0] ? -a : 0;
  if (i != a) return i;
  if (t = i < 0, s != c) return s > c ^ t ? 1 : -1;
  for (a = (s = r.length) < (c = o.length) ? s : c, i = -1; ++i < a; )
    if (r[i] != o[i]) return r[i] > o[i] ^ t ? 1 : -1;
  return s == c ? 0 : s > c ^ t ? 1 : -1;
};
Ae.div = function(e) {
  var t = this, n = t.constructor, r = t.c, o = (e = new n(e)).c, i = t.s == e.s ? 1 : -1, a = n.DP;
  if (a !== ~~a || a < 0 || a > Bn)
    throw Error(_r);
  if (!o[0])
    throw Error(L3);
  if (!r[0])
    return e.s = i, e.c = [e.e = 0], e;
  var s, c, l, d, f, h = o.slice(), p = s = o.length, g = r.length, m = r.slice(0, s), v = m.length, x = e, C = x.c = [], y = 0, w = a + (x.e = t.e - e.e) + 1;
  for (x.s = i, i = w < 0 ? 0 : w, h.unshift(0); v++ < s; ) m.push(0);
  do {
    for (l = 0; l < 10; l++) {
      if (s != (v = m.length))
        d = s > v ? 1 : -1;
      else
        for (f = -1, d = 0; ++f < s; )
          if (o[f] != m[f]) {
            d = o[f] > m[f] ? 1 : -1;
            break;
          }
      if (d < 0) {
        for (c = v == s ? o : h; v; ) {
          if (m[--v] < c[v]) {
            for (f = v; f && !m[--f]; ) m[f] = 9;
            --m[f], m[v] += 10;
          }
          m[v] -= c[v];
        }
        for (; !m[0]; ) m.shift();
      } else
        break;
    }
    C[y++] = d ? l : ++l, m[0] && d ? m[v] = r[p] || 0 : m = [r[p]];
  } while ((p++ < g || m[0] !== Ut) && i--);
  return !C[0] && y != 1 && (C.shift(), x.e--, w--), y > w && zn(x, w, n.RM, m[0] !== Ut), x;
};
Ae.eq = function(e) {
  return this.cmp(e) === 0;
};
Ae.gt = function(e) {
  return this.cmp(e) > 0;
};
Ae.gte = function(e) {
  return this.cmp(e) > -1;
};
Ae.lt = function(e) {
  return this.cmp(e) < 0;
};
Ae.lte = function(e) {
  return this.cmp(e) < 1;
};
Ae.minus = Ae.sub = function(e) {
  var t, n, r, o, i = this, a = i.constructor, s = i.s, c = (e = new a(e)).s;
  if (s != c)
    return e.s = -c, i.plus(e);
  var l = i.c.slice(), d = i.e, f = e.c, h = e.e;
  if (!l[0] || !f[0])
    return f[0] ? e.s = -c : l[0] ? e = new a(i) : e.s = 1, e;
  if (s = d - h) {
    for ((o = s < 0) ? (s = -s, r = l) : (h = d, r = f), r.reverse(), c = s; c--; ) r.push(0);
    r.reverse();
  } else
    for (n = ((o = l.length < f.length) ? l : f).length, s = c = 0; c < n; c++)
      if (l[c] != f[c]) {
        o = l[c] < f[c];
        break;
      }
  if (o && (r = l, l = f, f = r, e.s = -e.s), (c = (n = f.length) - (t = l.length)) > 0) for (; c--; ) l[t++] = 0;
  for (c = t; n > s; ) {
    if (l[--n] < f[n]) {
      for (t = n; t && !l[--t]; ) l[t] = 9;
      --l[t], l[n] += 10;
    }
    l[n] -= f[n];
  }
  for (; l[--c] === 0; ) l.pop();
  for (; l[0] === 0; )
    l.shift(), --h;
  return l[0] || (e.s = 1, l = [h = 0]), e.c = l, e.e = h, e;
};
Ae.mod = function(e) {
  var t, n = this, r = n.constructor, o = n.s, i = (e = new r(e)).s;
  if (!e.c[0])
    throw Error(L3);
  return n.s = e.s = 1, t = e.cmp(n) == 1, n.s = o, e.s = i, t ? new r(n) : (o = r.DP, i = r.RM, r.DP = r.RM = 0, n = n.div(e), r.DP = o, r.RM = i, this.minus(n.times(e)));
};
Ae.neg = function() {
  var e = new this.constructor(this);
  return e.s = -e.s, e;
};
Ae.plus = Ae.add = function(e) {
  var t, n, r, o = this, i = o.constructor;
  if (e = new i(e), o.s != e.s)
    return e.s = -e.s, o.minus(e);
  var a = o.e, s = o.c, c = e.e, l = e.c;
  if (!s[0] || !l[0])
    return l[0] || (s[0] ? e = new i(o) : e.s = o.s), e;
  if (s = s.slice(), t = a - c) {
    for (t > 0 ? (c = a, r = l) : (t = -t, r = s), r.reverse(); t--; ) r.push(0);
    r.reverse();
  }
  for (s.length - l.length < 0 && (r = l, l = s, s = r), t = l.length, n = 0; t; s[t] %= 10) n = (s[--t] = s[t] + l[t] + n) / 10 | 0;
  for (n && (s.unshift(n), ++c), t = s.length; s[--t] === 0; ) s.pop();
  return e.c = s, e.e = c, e;
};
Ae.pow = function(e) {
  var t = this, n = new t.constructor("1"), r = n, o = e < 0;
  if (e !== ~~e || e < -E1 || e > E1)
    throw Error(Zn + "exponent");
  for (o && (e = -e); e & 1 && (r = r.times(t)), e >>= 1, !!e; )
    t = t.times(t);
  return o ? n.div(r) : r;
};
Ae.prec = function(e, t) {
  if (e !== ~~e || e < 1 || e > Bn)
    throw Error(Zn + "precision");
  return zn(new this.constructor(this), e, t);
};
Ae.round = function(e, t) {
  if (e === Ut) e = 0;
  else if (e !== ~~e || e < -Bn || e > Bn)
    throw Error(_r);
  return zn(new this.constructor(this), e + this.e + 1, t);
};
Ae.sqrt = function() {
  var e, t, n, r = this, o = r.constructor, i = r.s, a = r.e, s = new o("0.5");
  if (!r.c[0]) return new o(r);
  if (i < 0)
    throw Error(Y2 + "No square root");
  i = Math.sqrt(+Gn(r, !0, !0)), i === 0 || i === 1 / 0 ? (t = r.c.join(""), t.length + a & 1 || (t += "0"), i = Math.sqrt(t), a = ((a + 1) / 2 | 0) - (a < 0 || a & 1), e = new o((i == 1 / 0 ? "5e" : (i = i.toExponential()).slice(0, i.indexOf("e") + 1)) + a)) : e = new o(i + ""), a = e.e + (o.DP += 4);
  do
    n = e, e = s.times(n.plus(r.div(n)));
  while (n.c.slice(0, a).join("") !== e.c.slice(0, a).join(""));
  return zn(e, (o.DP -= 4) + e.e + 1, o.RM);
};
Ae.times = Ae.mul = function(e) {
  var t, n = this, r = n.constructor, o = n.c, i = (e = new r(e)).c, a = o.length, s = i.length, c = n.e, l = e.e;
  if (e.s = n.s == e.s ? 1 : -1, !o[0] || !i[0])
    return e.c = [e.e = 0], e;
  for (e.e = c + l, a < s && (t = o, o = i, i = t, l = a, a = s, s = l), t = new Array(l = a + s); l--; ) t[l] = 0;
  for (c = s; c--; ) {
    for (s = 0, l = a + c; l > c; )
      s = t[l] + i[c] * o[l - c - 1] + s, t[l--] = s % 10, s = s / 10 | 0;
    t[l] = s;
  }
  for (s ? ++e.e : t.shift(), c = t.length; !t[--c]; ) t.pop();
  return e.c = t, e;
};
Ae.toExponential = function(e, t) {
  var n = this, r = n.c[0];
  if (e !== Ut) {
    if (e !== ~~e || e < 0 || e > Bn)
      throw Error(_r);
    for (n = zn(new n.constructor(n), ++e, t); n.c.length < e; ) n.c.push(0);
  }
  return Gn(n, !0, !!r);
};
Ae.toFixed = function(e, t) {
  var n = this, r = n.c[0];
  if (e !== Ut) {
    if (e !== ~~e || e < 0 || e > Bn)
      throw Error(_r);
    for (n = zn(new n.constructor(n), e + n.e + 1, t), e = e + n.e + 1; n.c.length < e; ) n.c.push(0);
  }
  return Gn(n, !1, !!r);
};
Ae.toJSON = Ae.toString = function() {
  var e = this, t = e.constructor;
  return Gn(e, e.e <= t.NE || e.e >= t.PE, !!e.c[0]);
};
typeof Symbol < "u" && (Ae[/* @__PURE__ */ Symbol.for("nodejs.util.inspect.custom")] = Ae.toJSON);
Ae.toNumber = function() {
  var e = +Gn(this, !0, !0);
  if (this.constructor.strict === !0 && !this.eq(e.toString()))
    throw Error(Y2 + "Imprecise conversion");
  return e;
};
Ae.toPrecision = function(e, t) {
  var n = this, r = n.constructor, o = n.c[0];
  if (e !== Ut) {
    if (e !== ~~e || e < 1 || e > Bn)
      throw Error(Zn + "precision");
    for (n = zn(new r(n), e, t); n.c.length < e; ) n.c.push(0);
  }
  return Gn(n, e <= n.e || n.e <= r.NE || n.e >= r.PE, !!o);
};
Ae.valueOf = function() {
  var e = this, t = e.constructor;
  if (t.strict === !0)
    throw Error(Y2 + "valueOf disallowed");
  return Gn(e, e.e <= t.NE || e.e >= t.PE, !0);
};
var ln = S3(), Fn = /* @__PURE__ */ ((e) => (e.none = "none", e.small = "small", e.deployCost = "deployCost", e.full = "full", e))(Fn || {});
const Zb = 9, zb = "1000000000", ta = (e) => {
  switch (e) {
    case "small":
      return Hc;
    case "deployCost":
      return k2;
    case "full":
      return op;
    case "none":
      return 0;
    default:
      return 0;
  }
}, M3 = (e) => ln(e).div(zb).toString(), Gb = (e, t) => ln(e).div(ln(10).pow(t)).toString();
function Ub({
  motes: e,
  precisionCase: t,
  hideCsprCurrency: n
}) {
  const r = ta(t);
  if (e == null)
    return /* @__PURE__ */ u(pe, { children: "N/A" });
  const o = M3(e), i = Rt(o, {
    precision: r
  }), a = i + " CSPR";
  return /* @__PURE__ */ u(pe, { children: n ? i : a });
}
function jb({
  motes: e,
  precision: t,
  decimals: n,
  ticker: r,
  hideCurrency: o
}) {
  if (e == null)
    return /* @__PURE__ */ u(pe, { children: "N/A" });
  const i = Gb(e, n), a = Rt(i, {
    precision: t
  }), s = a + " " + r;
  return /* @__PURE__ */ u(pe, { children: o ? a : s });
}
const Kb = P(G).withConfig({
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
})), qb = P(Ne).withConfig({
  displayName: "account-info-row__StyledFlexColumn",
  componentId: "sc-15hsjvb-1"
})(({
  disabled: e
}) => ({
  ...e && {
    opacity: 0.5
  }
})), Yb = P(O).withConfig({
  displayName: "account-info-row__BalanceText",
  componentId: "sc-15hsjvb-2"
})(({}) => ({
  textAlign: "right"
})), Xb = P.span.withConfig({
  displayName: "account-info-row__StyledIconContainer",
  componentId: "sc-15hsjvb-3"
})(["margin-left:10px;"]), I1 = ({
  ticker: e,
  cep18Config: t,
  ...n
}) => e === "CSPR" ? /* @__PURE__ */ u(Ub, { ...n }) : /* @__PURE__ */ u(jb, { ticker: e, motes: n.motes, decimals: t?.decimals || k2, precision: t?.precision || k2 }), Qb = ({
  accountBalance: e,
  emptyBalance: t,
  loading: n,
  error: r,
  cep18Config: o,
  ticker: i = "CSPR"
}) => /* @__PURE__ */ u(Yb, { size: 3, variation: "black", monotype: !0, children: t ? /* @__PURE__ */ u(I1, { ticker: i, motes: "0", precisionCase: Fn.deployCost, cep18Config: o }) : n ? "Loading..." : r ?? /* @__PURE__ */ u(I1, { ticker: i, motes: e, precisionCase: Fn.deployCost, cep18Config: o }) });
function TM(e) {
  const {
    publicKey: t,
    label: n,
    rightLabel: r = "Balance",
    accountEmpty: o,
    accountBalance: i,
    loading: a,
    error: s,
    ticker: c = "CSPR",
    cep18Config: l
  } = e, d = Qt([He.TINY, He.SMALL, He.SMALL, He.SMALL], []), f = o || !a && i != null && ln(i).lte("0");
  return /* @__PURE__ */ A(qb, { disabled: e.disabled, gap: 4, children: [
    /* @__PURE__ */ A(G, { justify: "space-between", children: [
      /* @__PURE__ */ u(O, { size: 1, variation: "black", children: n }),
      /* @__PURE__ */ u(O, { size: 1, variation: "black", children: r })
    ] }),
    /* @__PURE__ */ u(Kb, { justify: "space-between", align: "center", children: t && /* @__PURE__ */ A(pe, { children: [
      /* @__PURE__ */ A(G, { align: "center", children: [
        /* @__PURE__ */ u(Ke, { tooltipContent: t, children: /* @__PURE__ */ u(O, { size: 3, variation: "black", monotype: !0, children: Pt(t, d) }) }),
        /* @__PURE__ */ u(Xb, { children: /* @__PURE__ */ u(tu, { value: t, minified: !0, variation: "gray" }) })
      ] }),
      /* @__PURE__ */ u(Qb, { accountBalance: i, emptyBalance: f, error: s, loading: a, ticker: c, cep18Config: l })
    ] }) })
  ] });
}
const Jb = P("div").withConfig({
  displayName: "text-row__StyledWrapper",
  componentId: "sc-gez63i-0"
})(({}) => ({
  display: "flex",
  flexDirection: "column"
})), ex = P("div").withConfig({
  displayName: "text-row__LabelContainer",
  componentId: "sc-gez63i-1"
})(({}) => ({
  display: "flex",
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  marginBottom: 4
})), tx = P("div").withConfig({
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
})), E3 = P("div").withConfig({
  displayName: "text-row__SuffixContainer",
  componentId: "sc-gez63i-3"
})(({}) => ({
  marginLeft: 16
})), nx = P(E3).withConfig({
  displayName: "text-row__SuffixTextContainer",
  componentId: "sc-gez63i-4"
})(({
  theme: e
}) => ({
  color: e.styleguideColors.contentSecondary
})), rx = P("div").withConfig({
  displayName: "text-row__PrefixContainer",
  componentId: "sc-gez63i-5"
})(({}) => ({
  marginRight: 16
}));
var ox = /* @__PURE__ */ ((e) => (e.Text = "text", e.Hash = "hash", e.Number = "number", e))(ox || {});
function HM(e) {
  const {
    label: t,
    rightLabel: n,
    text: r,
    prefixIcon: o,
    suffixText: i,
    suffixIcon: a,
    type: s,
    labelIcon: c,
    labelTooltipText: l
  } = e, d = Qt([He.SMALL, He.MEDIUM, He.LARGE], []), f = Qt([2, 3, 4, 5], []);
  return /* @__PURE__ */ A(Jb, { children: [
    /* @__PURE__ */ A(ex, { children: [
      t && /* @__PURE__ */ u(Ke, { tooltipContent: l, limitWidth: !0, children: /* @__PURE__ */ A(G, { gap: 3, align: "center", children: [
        /* @__PURE__ */ u(O, { size: 1, children: t }),
        c
      ] }) }),
      n && /* @__PURE__ */ u(O, { size: 1, children: n })
    ] }),
    /* @__PURE__ */ A(tx, { children: [
      o && /* @__PURE__ */ u(rx, { children: o }),
      /* @__PURE__ */ A(G, { itemsSpacing: 4, children: [
        s === "hash" ? /* @__PURE__ */ u(Ke, { tooltipContent: r, children: /* @__PURE__ */ u(O, { size: 3, monotype: !0, scale: "xs", children: Pt(r || "", d) }) }) : /* @__PURE__ */ u(cr, { size: f, children: /* @__PURE__ */ u(Ke, { tooltipContent: r, children: /* @__PURE__ */ u(O, { size: 3, monotype: s === "number", children: r }) }) }),
        /* @__PURE__ */ u(tu, { value: r || "", minified: !0, variation: "gray" })
      ] }),
      a && /* @__PURE__ */ u(E3, { children: a }),
      i && /* @__PURE__ */ u(nx, { children: /* @__PURE__ */ u(O, { size: 3, children: i }) })
    ] })
  ] });
}
const ix = P(Ne).withConfig({
  displayName: "progress-line__StepWrapper",
  componentId: "sc-1nvheuv-0"
})(({}) => ({
  position: "relative"
})), ax = P(sn).withConfig({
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
})), sx = P(G).withConfig({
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
})), cx = P.div.withConfig({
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
})), P1 = P.div.withConfig({
  displayName: "progress-line__Line",
  componentId: "sc-1nvheuv-4"
})(({
  theme: e,
  disabled: t
}) => ({
  height: 2,
  background: t ? e.styleguideColors.contentQuaternary : e.styleguideColors.contentBlue,
  width: "100%"
})), lx = (e, t, n, r) => {
  const o = t === n, i = t === 0, a = t === r - 1, s = t < n, c = !s && !o, l = s || a;
  return /* @__PURE__ */ A(me.Fragment, { children: [
    !i && /* @__PURE__ */ u(P1, { disabled: c }),
    /* @__PURE__ */ A(ix, { align: "center", children: [
      /* @__PURE__ */ u(ax, { disabled: c, size: 1, isFirstStep: i, isLastStep: a, isCheckedStep: l, children: e }),
      /* @__PURE__ */ u(sx, { disabled: c, checked: l, align: "center", justify: "center", children: l ? /* @__PURE__ */ u(ge, { height: 7, width: 10, src: Nd }) : /* @__PURE__ */ u(cx, { disabled: c }) })
    ] }),
    !a && /* @__PURE__ */ u(P1, { disabled: !i && !s })
  ] }, `${t}-${e}`);
};
function DM({
  steps: e,
  currentIdx: t
}) {
  return /* @__PURE__ */ u(G, { align: "center", children: e.map((n, r) => lx(n, r, t, e.length)) });
}
const ux = "Escape", k1 = "keyup", dx = (e) => {
  const t = ie((n) => {
    n.key === ux && e();
  }, [e]);
  ee(() => (document.addEventListener(k1, t, !1), () => {
    document.removeEventListener(k1, t, !1);
  }), [t]);
}, fx = P.div.withConfig({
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
})), hx = P(G).withConfig({
  displayName: "warning-message__StyledHeaderRow",
  componentId: "sc-pntxqz-1"
})(({
  theme: e
}) => e.withMedia({
  marginBottom: "8px"
})), px = P(O).withConfig({
  displayName: "warning-message__StyledHeaderText",
  componentId: "sc-pntxqz-2"
})(({
  theme: e
}) => e.withMedia({
  marginLeft: "8px",
  lineHeight: ["18px", "1.5rem", "1.5rem"]
})), mx = ({
  iconSrc: e,
  title: t,
  message: n,
  margin: r
}) => /* @__PURE__ */ A(fx, { margin: r, children: [
  /* @__PURE__ */ A(hx, { justify: "flex-start", align: "center", children: [
    e && /* @__PURE__ */ u(ge, { src: e }),
    /* @__PURE__ */ u(px, { size: 1, scale: "xs", variation: "black", margin: e ? "8px" : "0", children: t })
  ] }),
  /* @__PURE__ */ u(O, { size: 3, scale: "xs", variation: "black", children: n })
] });
var gx = /* @__PURE__ */ ((e) => (e[e.HeaderCloseButton = 0] = "HeaderCloseButton", e[e.DismissButton = 1] = "DismissButton", e[e.Overlay = 2] = "Overlay", e[e.ESC = 3] = "ESC", e))(gx || {});
const vx = {
  left: "50%",
  right: "auto",
  bottom: "auto",
  border: "none",
  borderRadius: "12px",
  padding: "32px 24px 24px 24px",
  top: "50%",
  transform: "translate(-50%, -50%)"
}, yx = {
  top: "40px",
  left: "auto",
  right: "40px",
  border: "none",
  bottom: "auto",
  borderRadius: "12px",
  padding: "16px 24px 24px 24px"
}, Cx = P(Ne).withConfig({
  displayName: "user-input-window__ModalContainer",
  componentId: "sc-biy5na-0"
})(({
  theme: e,
  position: t
}) => e.withMedia({
  width: t === q2.TopRight ? ["300px", "350px", "350px"] : ["300px", "440px", "496px"],
  background: e.styleguideColors.backgroundPrimary,
  borderColor: e.styleguideColors.backgroundPrimary
})), wx = P(G).withConfig({
  displayName: "user-input-window__ImageWrapper",
  componentId: "sc-biy5na-1"
})(({
  theme: e
}) => e.withMedia({
  margin: "15px 0 24px 0"
})), bx = P.div.withConfig({
  displayName: "user-input-window__StyledCaption",
  componentId: "sc-biy5na-2"
})(({
  theme: e,
  position: t
}) => e.withMedia({
  textAlign: "left",
  marginBottom: "16px"
})), xx = P(U2).withConfig({
  displayName: "user-input-window__StyledCaptionText",
  componentId: "sc-biy5na-3"
})(({
  theme: e
}) => e.withMedia({
  fontWeight: [600, 600, 700],
  fontSize: ["20px", "24px", "24px"],
  color: e.styleguideColors.contentPrimary
})), _x = P(O).withConfig({
  displayName: "user-input-window__StyledInformationText",
  componentId: "sc-biy5na-4"
})(({
  theme: e,
  position: t
}) => e.withMedia({
  color: e.styleguideColors.contentSecondary
})), Lx = P(G).withConfig({
  displayName: "user-input-window__ButtonsContainer",
  componentId: "sc-biy5na-5"
})(({
  theme: e,
  position: t
}) => e.withMedia({
  marginTop: t === q2.TopRight ? "40px" : ["32px", "32px", "56px"],
  flexDirection: ["column", "row", "row"]
})), T1 = P(d3).withConfig({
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
})), Sx = P.div.withConfig({
  displayName: "user-input-window__CheckBoxContainer",
  componentId: "sc-biy5na-7"
})(({
  theme: e,
  position: t
}) => e.withMedia({
  margin: t === q2.TopRight ? "40px 0 -20px 0" : ["40px 0 -20px 0", "40px 0 -20px 0", "72px 0 -40px 0"]
})), Mx = (e, t) => ({
  overlay: {
    backgroundColor: e.styleguideColors.backgroundOverlay,
    zIndex: 15
  },
  content: t === q2.TopRight ? {
    ...yx,
    backgroundColor: e.styleguideColors.backgroundPrimary,
    borderColor: e.styleguideColors.backgroundPrimary
  } : {
    ...vx,
    backgroundColor: e.styleguideColors.backgroundPrimary,
    borderColor: e.styleguideColors.backgroundPrimary
  }
}), AM = ({
  isOpen: e,
  position: t,
  title: n,
  withHeader: r,
  headerLogo: o,
  bodyImg: i,
  information: a,
  confirmLabel: s,
  confirmDisabled: c,
  confirmColor: l,
  onConfirm: d,
  dismissLabel: f,
  dismissDisabled: h,
  shouldCloseOnEsc: p,
  shouldCloseOnOverlayClick: g,
  onDismiss: m,
  themeMode: v,
  inputType: x,
  placeholder: C,
  required: y = !1,
  inputLabel: w,
  checkboxLabel: b,
  validationSetting: I,
  repeatInput: D,
  warningMessage: Z,
  informationOnlyMode: $,
  isMandatoryCheckBox: V,
  hideXButton: M,
  resetForm: T,
  portalClass: H = "portal"
}) => {
  const _ = N2(), [k, R] = he(""), [L, N] = he(""), [W, S] = he(!1), [E, B] = he(null), [F, z] = he(null), [q, Y] = he(e);
  dx(() => {
    p && (Y(!1), m && m(
      3
      /* ESC */
    ));
  }), ee(() => {
    T && R("");
  }, [T]);
  const {
    ref: Q
  } = d2({
    callback: () => {
      g && (Y(!1), m && m(
        2
        /* Overlay */
      ));
    }
  }), j = (le) => !!le && I?.regexpPattern.test(le), re = (le, ve) => le && ve && le === ve, te = (le) => {
    let ve = le.target.value;
    if (ve && !E)
      le.key === "Enter" && d(ve, W);
    else return;
  }, de = () => {
    d(k, W);
  }, U = (le) => {
    let ve = le.target.value;
    D && L && N(""), I?.regexpPattern && I?.validationMessage && (ve && j(ve) ? B(null) : B(`${I?.validationMessage}`)), R(ve);
  }, we = (le) => {
    let ve = le.target.value;
    D?.validationMessage && (ve && re(k, ve) ? z(null) : z(`${D?.validationMessage}`)), N(ve);
  }, J = () => c || V && !W ? !0 : $ ? !1 : D ? L ? !!F : !0 : k ? !!E : !0, We = () => {
    S(!W);
  };
  return /* @__PURE__ */ u(pe, { children: q && /* @__PURE__ */ u(x3, { isOpen: q, style: Mx(_, t), shouldCloseOnEsc: !0, shouldCloseOnOverlayClick: !0, portalClassName: H, role: "dialog", "aria-modal": "true", children: /* @__PURE__ */ A(Cx, { position: t, ref: Q, children: [
    r && /* @__PURE__ */ u(_3, { themeMode: v, headerLogo: o, onClose: M ? void 0 : () => m && m(
      0
      /* HeaderCloseButton */
    ) }),
    i && /* @__PURE__ */ u(wx, { children: i }),
    /* @__PURE__ */ u(bx, { position: t, children: /* @__PURE__ */ u(xx, { size: 1, scale: "lg", children: n }) }),
    /* @__PURE__ */ u(G, { justify: "left", children: /* @__PURE__ */ u(_x, { position: t, size: 3, scale: "sm", children: a }) }),
    !$ && /* @__PURE__ */ u(G, { children: /* @__PURE__ */ u(T1, { required: y, value: k, onChange: U, onKeyDown: te, label: /* @__PURE__ */ u(O, { size: 2, children: w }), placeholder: C, margin: "16px 0", error: !!E, validationType: x, validationText: E }) }),
    !$ && D && /* @__PURE__ */ u(G, { children: /* @__PURE__ */ u(T1, { required: y, value: L, onChange: we, onKeyDown: te, label: /* @__PURE__ */ u(O, { size: 2, children: D?.label }), placeholder: D?.placeholder, error: !!F, validationType: x, validationText: F }) }),
    Z && /* @__PURE__ */ u(mx, { title: Z.title, message: Z.message, margin: Z.margin, iconSrc: Z.iconSrc }),
    b && /* @__PURE__ */ u(Sx, { position: t, children: /* @__PURE__ */ u(vy, { checked: W, label: b, onChange: We, checkboxFontSize: nu.small }) }),
    /* @__PURE__ */ A(Lx, { position: t, gap: "16px", justify: "space-between", children: [
      f && /* @__PURE__ */ u(n2, { color: "secondaryBlue", onClick: () => m && m(
        1
        /* DismissButton */
      ), disabled: !!h, children: f }),
      /* @__PURE__ */ u(n2, { color: l === "red" ? "primaryRed" : "primaryBlue", onClick: de, disabled: J(), children: s })
    ] })
  ] }) }) });
}, Ex = P("div").withConfig({
  displayName: "multiline-text-row__StyledWrapper",
  componentId: "sc-ulv7c-0"
})(({
  theme: e
}) => e.withMedia({
  display: "flex",
  flexDirection: "column"
})), Ix = P("div").withConfig({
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
})), Px = P("div").withConfig({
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
})), I3 = P("div").withConfig({
  displayName: "multiline-text-row__SuffixContainer",
  componentId: "sc-ulv7c-3"
})(({
  theme: e
}) => e.withMedia({
  marginLeft: 16
})), kx = P(I3).withConfig({
  displayName: "multiline-text-row__SuffixTextContainer",
  componentId: "sc-ulv7c-4"
})(({
  theme: e
}) => e.withMedia({
  color: e.styleguideColors.contentSecondary
})), Tx = P("div").withConfig({
  displayName: "multiline-text-row__PrefixContainer",
  componentId: "sc-ulv7c-5"
})(({
  theme: e
}) => e.withMedia({
  marginRight: 16
}));
function NM(e) {
  const {
    label: t,
    rightLabel: n,
    height: r = "auto",
    width: o,
    text: i,
    prefixIcon: a,
    suffixText: s,
    suffixIcon: c,
    labelIcon: l,
    labelTooltipText: d
  } = e;
  return /* @__PURE__ */ A(Ex, { children: [
    /* @__PURE__ */ A(Ix, { children: [
      t && /* @__PURE__ */ u(Ke, { tooltipContent: d, limitWidth: !0, children: /* @__PURE__ */ A(G, { gap: 3, align: "center", children: [
        /* @__PURE__ */ u(O, { size: 1, children: t }),
        l
      ] }) }),
      n && /* @__PURE__ */ u(O, { size: 1, children: n })
    ] }),
    /* @__PURE__ */ A(Px, { height: r, width: o, children: [
      a && /* @__PURE__ */ u(Tx, { children: a }),
      /* @__PURE__ */ u(G, { itemsSpacing: 4, children: /* @__PURE__ */ u(Ke, { tooltipContent: typeof i == "string" ? i : null, children: /* @__PURE__ */ u(O, { size: 3, monotype: !0, scale: "xs", children: i }) }) }),
      c && /* @__PURE__ */ u(I3, { children: c }),
      s && /* @__PURE__ */ u(kx, { children: /* @__PURE__ */ u(O, { size: 3, children: s }) })
    ] })
  ] });
}
function Hx({
  callback: e
}) {
  const t = ne(null);
  return ee(() => {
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
const Dx = P.div.withConfig({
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
})), Ax = P(G).withConfig({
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
})), Nx = P(G).withConfig({
  displayName: "multiselect-dropdown__InputContainer",
  componentId: "sc-zjn4oc-2"
})(({
  theme: e
}) => ({
  width: "100%"
})), Rx = P(d3).withConfig({
  displayName: "multiselect-dropdown__StyledInput",
  componentId: "sc-zjn4oc-3"
})(() => ({
  width: "100%",
  border: "none",
  height: "24px",
  "> div": {
    padding: "0 8px"
  }
})), Ox = P(G).withConfig({
  displayName: "multiselect-dropdown__DropdownIconWrapper",
  componentId: "sc-zjn4oc-4"
})(({
  theme: e
}) => ({
  paddingRight: "8px",
  marginLeft: "8px"
})), Bx = P(ge).withConfig({
  displayName: "multiselect-dropdown__ArrowSvgIcon",
  componentId: "sc-zjn4oc-5"
})(({
  theme: e
}) => ({
  path: {
    fill: e.styleguideColors.contentPrimary
  }
})), Fx = P(ge).withConfig({
  displayName: "multiselect-dropdown__ClearSvgIcon",
  componentId: "sc-zjn4oc-6"
})(({
  theme: e
}) => ({
  path: {
    stroke: e.styleguideColors.contentPrimary
  }
})), Vx = P.span.withConfig({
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
})), $x = P.div.withConfig({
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
})), Wx = P(G).withConfig({
  displayName: "multiselect-dropdown__ItemsContainerEmpty",
  componentId: "sc-zjn4oc-9"
})(({
  theme: e
}) => ({
  padding: "32px 16px",
  pointerEvents: "none",
  justifyContent: "center"
})), Zx = P(G).withConfig({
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
})), zx = P(ge).withConfig({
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
})), E0 = (e) => ({
  target: {
    name: void 0,
    value: e
  }
});
function RM(e) {
  const {
    items: t,
    value: n,
    label: r,
    placeholder: o,
    disabled: i = !1,
    onSelectItem: a,
    onAddItem: s,
    onRemoveItem: c,
    onChangeInput: l
  } = e, [d, f] = he(""), {
    getSelectedItemProps: h,
    getDropdownProps: p,
    addSelectedItem: g,
    removeSelectedItem: m,
    selectedItems: v,
    setSelectedItems: x,
    reset: C
  } = xr({
    initialSelectedItems: n,
    onSelectedItemsChange: (R) => {
      a && a(E0(R.selectedItems));
    }
  }), w = [...d?.length >= 3 ? [{
    id: d,
    label: d,
    value: d,
    chipLabel: d
  }] : [], ...t], {
    isOpen: b,
    getToggleButtonProps: I,
    getLabelProps: D,
    getMenuProps: Z,
    getInputProps: $,
    getItemProps: V,
    openMenu: M
  } = Vt({
    inputValue: d,
    items: w,
    onStateChange: ({
      inputValue: R,
      type: L,
      selectedItem: N
    }) => {
      switch (L) {
        case Vt.stateChangeTypes.InputChange:
          f(R || ""), l && l(R || "");
          break;
        case Vt.stateChangeTypes.InputKeyDownEnter:
        case Vt.stateChangeTypes.ItemClick:
        case Vt.stateChangeTypes.InputBlur:
          const W = v.some((S) => S.value === N?.value);
          N && (W ? (x(v.filter((S) => S.value !== N.value)), c && c(E0(N))) : (g(N), s && s(E0(N))));
          break;
        case Vt.stateChangeTypes.FunctionCloseMenu:
          H();
          break;
      }
    },
    stateReducer: (R, L) => {
      const {
        changes: N,
        type: W
      } = L;
      switch (W) {
        case Vt.stateChangeTypes.InputKeyDownEnter:
        case Vt.stateChangeTypes.ItemClick:
          return {
            ...N,
            isOpen: R.isOpen
            // keep the menu open after selection.
          };
        default:
          return N;
      }
    }
  }), {
    ref: T
  } = Hx({
    callback: () => {
      b && H();
    }
  });
  ee(() => {
    (!n || n.length < 1) && C();
  }, [n]);
  const H = () => {
    f(""), l && l("");
  }, _ = () => {
    H(), a && a(E0(null)), C();
  }, k = b || v.length === 0;
  return /* @__PURE__ */ u(Dx, { disabled: i, ref: T, children: /* @__PURE__ */ A(Ne, { itemsSpacing: 4, children: [
    r && /* @__PURE__ */ u(O, { lineHeight: "xs", ...D(), size: 1, children: r }),
    /* @__PURE__ */ A("div", { children: [
      /* @__PURE__ */ A(Ax, { isOpen: b, align: "center", justify: "space-between", ...I(p({
        preventKeyAction: b
      })), children: [
        /* @__PURE__ */ A(Nx, { gap: 8, wrap: "wrap", children: [
          v.map((R, L) => /* @__PURE__ */ u(Vx, { ...h({
            selectedItem: R,
            index: L
          }), children: /* @__PURE__ */ u(O, { lineHeight: "xs", size: 3, variation: R ? "inherit" : "darkGray", children: /* @__PURE__ */ A(G, { align: "center", gap: 4, children: [
            R?.chipLabel || R?.label,
            /* @__PURE__ */ u(zx, { onClick: (N) => {
              N.preventDefault(), N.stopPropagation(), m(R);
            }, size: 14, src: I2 })
          ] }) }) }, `selected-item-${L}`)),
          k ? /* @__PURE__ */ u(Rx, { ...$({
            placeholder: o,
            value: d || "",
            disabled: i,
            onFocus() {
              M();
            }
          }, {
            suppressRefError: !0
          }), prefixIcon: /* @__PURE__ */ u(ge, { src: oc }) }) : null
        ] }),
        /* @__PURE__ */ A(Ox, { children: [
          !!v.length && /* @__PURE__ */ u(Fx, { src: I2, onClick: _, marginRight: !0 }),
          /* @__PURE__ */ u(Bx, { src: R2, rotate: b })
        ] })
      ] }),
      /* @__PURE__ */ u($x, { ...Z(), isOpen: b, children: b && (w && w.length ? w.map((R, L) => /* @__PURE__ */ u(Zx, { align: "center", justify: "space-between", itemsSpacing: 10, ...V({
        item: R,
        index: L,
        "aria-selected": v.includes(R)
      }), children: /* @__PURE__ */ u(O, { size: 3, lineHeight: "xs", scale: "xs", children: R.label }) }, `${R.value}${L}`)) : /* @__PURE__ */ u(Wx, { children: /* @__PURE__ */ u(O, { size: 3, lineHeight: "xs", scale: "xs", children: "No items found" }) })) })
    ] })
  ] }) });
}
const Gx = P(Ne).withConfig({
  displayName: "modal-content-header__HeaderContainer",
  componentId: "sc-fyacs1-0"
})(({
  theme: e,
  margin: t
}) => e.withMedia({
  margin: t || "16px 0 16px 0"
})), OM = ({
  title: e,
  subtitle: t,
  appName: n,
  margin: r
}) => /* @__PURE__ */ A(Gx, { align: "center", itemsSpacing: 4, margin: r, children: [
  /* @__PURE__ */ u(U2, { scale: "lg", size: 1, variation: "black", children: e }),
  (t || n) && /* @__PURE__ */ A(O, { scale: "md", size: 3, variation: "darkGray", children: [
    `${t && t} `,
    n && /* @__PURE__ */ u(O, { scale: "md", size: 3, variation: "black", children: n })
  ] })
] }), Ux = P.div.withConfig({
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
})), jx = P(G).withConfig({
  displayName: "searchable-dropdown__StyledContentRow",
  componentId: "sc-14ny1jx-1"
})(({
  theme: e,
  error: t
}) => e.withMedia({
  width: "100%",
  border: t ? `1px solid ${e.styleguideColors.contentRed}` : "none"
})), Kx = P.input.withConfig({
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
})), qx = P.div.withConfig({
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
})), Yx = P.div.withConfig({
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
})), Xx = P.button.withConfig({
  displayName: "searchable-dropdown__ArrowButton",
  componentId: "sc-14ny1jx-5"
})({
  display: "flex",
  alignItems: "center",
  background: "transparent",
  border: 0,
  padding: 0,
  cursor: "pointer"
}), Qx = P(ge).withConfig({
  displayName: "searchable-dropdown__ArrowSvg",
  componentId: "sc-14ny1jx-6"
})(({
  theme: e
}) => ({
  marginRight: "16px",
  path: {
    fill: e.styleguideColors.contentPrimary
  }
})), H1 = P.div.withConfig({
  displayName: "searchable-dropdown__CustomIcon",
  componentId: "sc-14ny1jx-7"
})(({
  inLoop: e
}) => ({
  margin: e ? "0 12px 0 0" : "0 0 0 16px",
  display: "inline",
  position: "relative",
  bottom: e ? "0" : "1px"
})), BM = ({
  items: e,
  value: t,
  height: n,
  isError: r,
  fontSize: o,
  maxHeight: i,
  onSelect: a,
  placeholder: s
}) => {
  const [c, l] = he(""), [d, f] = he(!1), [h, p] = he(null), g = ne(null), {
    ref: m
  } = d2({
    callback: () => {
      f(!1);
    }
  });
  ee(() => {
    t.icon && p(t.icon);
  }, [t]);
  const v = (b) => {
    l(""), a(b), f((I) => !I), f(!d), p(b.icon);
  }, x = (b) => {
    f(!0);
  }, C = () => c || (t ? t.label : ""), w = ((b, I) => b.filter((D) => D.label.toLowerCase().indexOf(I.toLowerCase()) > -1))(e, c);
  return /* @__PURE__ */ A(Ux, { ref: m, children: [
    /* @__PURE__ */ u(G, { align: "center", justify: "space-between", onClick: x, children: /* @__PURE__ */ A(jx, { justify: "space-around", align: "center", error: r, children: [
      h && /* @__PURE__ */ u(H1, { children: h }),
      /* @__PURE__ */ u(Kx, { ref: g, placeholder: s, value: C(), onChange: (b) => {
        l(b.target.value), a({});
      }, fontSize: o, icon: !!h }),
      /* @__PURE__ */ u(Xx, { type: "button", "aria-label": d ? "Close menu" : "Open menu", "aria-expanded": d, onClick: (b) => {
        b.stopPropagation(), f((I) => !I);
      }, children: /* @__PURE__ */ u(Qx, { src: d ? Do : R2, "aria-hidden": "true" }) })
    ] }) }),
    /* @__PURE__ */ u(qx, { isOpen: d, height: n, fontSize: o, maxHeight: i, children: w.map((b, I) => /* @__PURE__ */ A(Yx, { onClick: () => v(b), selected: b.value === t.value, children: [
      b.icon && /* @__PURE__ */ u(H1, { inLoop: !0, children: b.icon }),
      b.label
    ] }, I)) })
  ] });
};
var R0 = /* @__PURE__ */ ((e) => (e.V1 = "1", e.V2 = "2", e))(R0 || {}), Ce = /* @__PURE__ */ ((e) => (e[e.System = 1] = "System", e[e.Cep18 = 2] = "Cep18", e[e.CustomCep18 = 3] = "CustomCep18", e[e.CEP47Nft = 4] = "CEP47Nft", e[e.CustomCEP47Nft = 5] = "CustomCEP47Nft", e[e.DeFi = 6] = "DeFi", e[e.CEP78Nft = 7] = "CEP78Nft", e[e.CustomCEP78Nft = 8] = "CustomCEP78Nft", e[e.NFTMarketplace = 9] = "NFTMarketplace", e[e.CEP95Nft = 10] = "CEP95Nft", e))(Ce || {}), Jx = /* @__PURE__ */ ((e) => (e.accountHash = "account-hash", e.hash = "hash", e))(Jx || {}), Mt = /* @__PURE__ */ ((e) => (e[e.account = 0] = "account", e[e.hash = 1] = "hash", e))(Mt || {});
const e_ = 1, t_ = 7, n_ = {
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
var r_ = /* @__PURE__ */ ((e) => (e.TRANSFER = "transfer", e))(r_ || {});
const P3 = (e, t, n) => e === n && t === "transfer", o_ = (e) => e === e_, tr = (e) => e === t_, FM = (e) => !!(tr(e.executionTypeId) && e.args?.amount && e.args?.attached_value), i_ = (e) => e?.latest_version_contract_type_id === Ce.CustomCep18 || e?.latest_version_contract_type_id === Ce.Cep18, a_ = (e) => ln(10).pow(Number(e || 0)), s_ = (e, t) => ln(e?.toString() || 0).div(a_(Number(t || 0))).toString(), c_ = (e, t, n) => {
  const r = e ? Rt(e, {
    precision: t ?? Tc
  }) : "-";
  return r.length > 7 && n ? sp(e) : r;
};
function k3({
  amount: e,
  decimals: t,
  symbol: n = "",
  precision: r = k2,
  shouldShortenAmount: o = !1
}) {
  if (e == null)
    return /* @__PURE__ */ u(pe, { children: "N/A" });
  const i = t ? s_(e, t) : ln(e.toString() || "0").toString(), s = c_(i, r, o) + ` ${n}`;
  return /* @__PURE__ */ u(pe, { children: s });
}
function So({
  motes: e,
  precisionCase: t,
  hideCsprCurrency: n
}) {
  const r = ta(t);
  return /* @__PURE__ */ u(k3, { decimals: Zb, amount: e != null ? String(e) : null, symbol: n ? "" : "CSPR", precision: r });
}
const X2 = ({
  amount: e,
  rate: t
}) => {
  const n = e ? M3(e) : 0, r = t && n ? ln(n).mul(t).toString() : null;
  return /* @__PURE__ */ A(pe, { children: [
    /* @__PURE__ */ u(O, { size: 3, monotype: !0, variation: "black", children: /* @__PURE__ */ u(So, { motes: e, precisionCase: Fn.small }) }),
    /* @__PURE__ */ A(O, { size: 3, monotype: !0, variation: "darkGray", children: [
      "(",
      cp(r ?? "0", "USD", {
        precision: Hc
      }),
      ")"
    ] })
  ] });
}, T3 = wn({
  getAccountInfo: () => null,
  getPublicKeyAccountHash: () => null,
  getContractInfoByHash: () => null,
  getContractPackageInfoByHash: () => null,
  csprLiveDomainPath: ""
}), {
  Provider: l_
} = T3, ct = () => o2(T3), H3 = (e) => {
  const {
    getAccountInfo: t,
    csprLiveDomainPath: n,
    children: r
  } = e, o = ie((s) => {
    const c = t(s)?.public_key;
    return c || null;
  }, [t]);
  return /* @__PURE__ */ u(l_, { value: {
    getAccountInfo: t,
    getPublicKeyAccountHash: o,
    getContractInfoByHash: (s) => e.getContractInfoByHash ? e.getContractInfoByHash(s) : null,
    getContractPackageInfoByHash: (s) => e.getContractPackageInfoByHash ? e.getContractPackageInfoByHash(s) : null,
    csprLiveDomainPath: n
  }, children: r });
}, u_ = (e) => e == null || Object.keys(e).length === 0, d_ = (e) => {
  const t = () => {
    let i;
    if ("publicKeyHex" in e)
      i = ed.fromHex(e.publicKeyHex);
    else if (!("base64" in e)) throw Error("missing account key");
    return i;
  };
  return {
    getPublicKey: () => t().toHex(),
    getAccountHash: () => Jr.encodeBase16(t().accountHash().toBytes()),
    getBase64AccountHash: () => Jr.encodeBase64(t().accountHash().toBytes())
  };
}, f_ = (e) => {
  if (!e) return null;
  const t = e.info?.owner?.branding?.logo;
  return t?.svg ? t?.svg : t?.png_256 ? t?.png_256 : null;
}, h_ = (e) => {
  if (!e) return null;
  const t = e.avatar_url;
  return t || null;
}, f2 = (e) => e == null ? null : u_(e?.info) ? {
  name: e?.name,
  logo: h_(e)
} : {
  name: e?.info?.owner?.name,
  logo: f_(e)
}, p_ = new RegExp("(?:(entity-)?contract(?:-package)?|account-hash|dictionary|withdraw|balance|deploy|uref|hash|era|bid)-(?=[0-9a-fA-F])", "gi"), Vn = (e) => {
  const t = e.match(p_), n = t ? t[0] : "", r = n ? e.slice(n.length) : e;
  return {
    prefix: n,
    hash: r
  };
}, m_ = ({
  namedKey: e,
  noPrefix: t,
  hashLength: n,
  csprLiveDomainPath: r
}) => {
  const {
    prefix: o,
    hash: i
  } = Vn(e), a = Qt([He.TINY, He.MEDIUM, He.FULL, He.FULL], [n]), s = n ?? a, c = `${r}/search/${e}`, l = Pt(i, s);
  return /* @__PURE__ */ u(G, { children: /* @__PURE__ */ A(st, { color: "hash", href: c, children: [
    !t && o,
    l
  ] }) });
}, g_ = ({
  purse: e,
  fontSize: t = "xs",
  hashLength: n = He.TINY,
  csprLiveDomainPath: r
}) => /* @__PURE__ */ A(G, { itemsSpacing: 4, children: [
  /* @__PURE__ */ u(Ke, { scale: "xs", lineHeight: "xs", tooltipContent: e, children: /* @__PURE__ */ u(O, { lineHeight: "xs", size: 3, monotype: !0, noWrap: !0, scale: t, children: /* @__PURE__ */ u(m_, { namedKey: e, hashLength: n, csprLiveDomainPath: r }) }) }),
  /* @__PURE__ */ u(sr, { value: e, minified: !0 })
] }), D1 = ({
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
    csprLiveDomainPath: c
  } = ct(), l = s(e || t || ""), d = f2(l?.account_info || l?.centralized_account_info || a), f = d && d?.logo, h = d?.name, p = l?.cspr_name;
  return t === i && o ? /* @__PURE__ */ A(G, { itemsSpacing: 8, align: "center", children: [
    /* @__PURE__ */ u(_t, { size: "small", path: tc, loading: n, alt: "Auction contract logo" }),
    /* @__PURE__ */ u(Ke, { tooltipContent: i, caption: "Account Hash", children: /* @__PURE__ */ u(O, { size: 3, monotype: !0, children: /* @__PURE__ */ u(st, { href: `${c}/account/${i}`, color: "hash", "aria-description": "Link to account details", children: "Auction Pool" }) }) })
  ] }) : e || t ? /* @__PURE__ */ u(Wn, { logo: f, name: h, hash: e || t, csprName: p ?? void 0, loading: n, navigateToPath: `${c}/account/${e || t}`, avatarSize: "small", hashFontSize: "sm", minifiedCopyNotification: !0 }) : /* @__PURE__ */ u(g_, { purse: r, fontSize: "sm", csprLiveDomainPath: c });
}, D3 = ({
  timeTransactionCurrencyRate: e,
  transfer: t,
  loading: n,
  actionPoolAccountHash: r,
  renderAsResultAction: o = !1
}) => {
  const i = t.from_purse_public_key ? d_({
    publicKeyHex: t.from_purse_public_key
  }).getAccountHash() : "";
  return n ? /* @__PURE__ */ u(O, { size: 3, children: /* @__PURE__ */ u(i2, {}) }) : /* @__PURE__ */ A(G, { align: "center", itemsSpacing: 8, wrap: "nowrap", children: [
    /* @__PURE__ */ u(O, { size: 3, monotype: !0, variation: "black", children: o ? "Transferred" : "Transfer" }),
    " ",
    /* @__PURE__ */ u(X2, { amount: t.amount, rate: e }),
    o && /* @__PURE__ */ A(pe, { children: [
      /* @__PURE__ */ u(O, { size: 3, variation: "darkGray", children: "from" }),
      /* @__PURE__ */ u(O, { size: 3, monotype: !0, variation: "black", children: /* @__PURE__ */ u(D1, { publicKey: t.from_purse_public_key, accountHash: t.from_purse_public_key ? i : null, purse: t.from_purse, purseAccountInfoFromTransfer: t.from_purse_account_info || t.from_purse_centralized_account_info, loading: n, renderAsResultAction: o, actionPoolAccountHash: r }) })
    ] }),
    /* @__PURE__ */ u(O, { size: 3, variation: "darkGray", children: "to" }),
    /* @__PURE__ */ u(O, { size: 3, monotype: !0, variation: "black", children: /* @__PURE__ */ u(D1, { publicKey: t.to_purse_public_key, accountHash: t.to_account_hash, purse: t.to_purse, purseAccountInfoFromTransfer: t.to_purse_account_info || t.to_purse_centralized_account_info, loading: n, renderAsResultAction: o, actionPoolAccountHash: r }) })
  ] });
}, v_ = {
  [Ce.Cep18]: fa,
  [Ce.CustomCep18]: fa,
  [Ce.CEP47Nft]: g2,
  [Ce.CustomCEP47Nft]: g2,
  [Ce.CEP78Nft]: g2,
  [Ce.CustomCEP78Nft]: g2,
  [Ce.CEP95Nft]: g2,
  [Ce.DeFi]: Wd
}, y_ = zd, Q2 = ({
  src: e,
  size: t = "default",
  loading: n,
  contractTypeId: r
}) => {
  const i = (r ? v_[r] : null) || y_;
  return e ? /* @__PURE__ */ u(_t, { size: t, src: e, loading: n, alt: "Contract logo" }) : /* @__PURE__ */ u(_t, { size: t, path: i, loading: n });
}, Mo = 20, A3 = (e, t) => e && e.length > t ? e.substring(0, t - 1) + "..." : e, C_ = ({
  hash: e,
  contractPackage: t,
  avatarSize: n = "default",
  hashLength: r = He.TINY,
  loading: o,
  path: i
}) => {
  const {
    latest_version_contract_type_id: a,
    icon_url: s,
    name: c,
    contract_name: l
  } = t, d = c || l, f = d && r === He.TINY ? A3(d, Mo) : d;
  return /* @__PURE__ */ A(G, { align: "center", itemsSpacing: 12, children: [
    /* @__PURE__ */ u(Q2, { src: s, size: n, contractTypeId: a, loading: o }),
    /* @__PURE__ */ u(z2, { extendedLine: {
      title: d ?? void 0,
      caption: "Contract package name"
    }, tooltipCaption: "Contract package hash", hash: e, children: /* @__PURE__ */ u(Ne, { children: f ? /* @__PURE__ */ A(pe, { children: [
      /* @__PURE__ */ u(O, { size: 3, monotype: !0, scale: "xs", lineHeight: "xs", children: /* @__PURE__ */ u(lo, { hash: e, href: i, hashLength: r }) }),
      /* @__PURE__ */ u(cr, { size: 2, children: /* @__PURE__ */ u(O, { size: 3, scale: "xs", lineHeight: "xs", variation: "darkGray", noWrap: !0, children: f }) })
    ] }) : /* @__PURE__ */ u(O, { size: 3, monotype: !0, scale: "xs", lineHeight: "xs", children: /* @__PURE__ */ u(lo, { href: i, hash: e, hashLength: r }) }) }) })
  ] });
}, N3 = {
  [Ce.System]: "System Contract",
  [Ce.Cep18]: "CEP-18 Token",
  [Ce.CustomCep18]: "CEP-18 Token",
  [Ce.CEP47Nft]: "CEP-47 NFT",
  [Ce.CustomCEP47Nft]: "CEP-47 NFT",
  [Ce.DeFi]: "DeFi",
  [Ce.CEP78Nft]: "CEP-78 NFT",
  [Ce.CustomCEP78Nft]: "CEP-78 NFT",
  [Ce.NFTMarketplace]: "NFT Marketplace",
  [Ce.CEP95Nft]: "CEP-95 NFT"
}, w_ = ({
  contractTypeId: e
}) => /* @__PURE__ */ u(pe, { children: e ? N3[e] : null }), b_ = ({
  hash: e,
  iconSize: t = "small",
  hashFontSize: n = "sm",
  hashLength: r,
  path: o
}) => {
  const i = t === "default" ? 12 : 4;
  return e ? /* @__PURE__ */ A(G, { itemsSpacing: i, align: "center", children: [
    /* @__PURE__ */ u(Q2, { size: t, contractTypeId: null }),
    /* @__PURE__ */ u(Ke, { tooltipContent: e, caption: "Contract Package Hash", children: /* @__PURE__ */ u(O, { size: 3, variation: "darkGray", noWrap: !0, scale: n, monotype: !0, lineHeight: "xs", children: /* @__PURE__ */ u(st, { href: o, "aria-description": "Link to contract package details", color: "hash", children: Pt(e, r) }) }) }),
    /* @__PURE__ */ u(sr, { value: e, minified: !0 })
  ] }) : null;
}, x_ = ({
  hash: e,
  contractPackage: t,
  hideContractType: n = !1,
  hashLength: r = He.TINY,
  avatarSize: o = "tiny",
  hashFontSize: i = "xs",
  loading: a,
  path: s
}) => {
  const {
    latest_version_contract_type_id: c,
    icon_url: l,
    name: d,
    contract_name: f
  } = t ?? {}, h = A3(d || f, Mo), p = c ? N3[c] : "", g = d ? h : Pt(e, r), m = !n && g.length + p.length < Mo;
  return /* @__PURE__ */ A(G, { itemsSpacing: 4, align: "center", children: [
    /* @__PURE__ */ A(G, { itemsSpacing: o === "default" ? 12 : 4, align: "center", children: [
      /* @__PURE__ */ u(Q2, { size: o, contractTypeId: c, src: l, loading: a }),
      /* @__PURE__ */ u(z2, { hash: e, tooltipCaption: "Contract Package Hash", extendedLine: {
        title: d || f || void 0,
        caption: "Contract name"
      }, children: /* @__PURE__ */ u(O, { size: 3, variation: "darkGray", noWrap: !0, scale: i, monotype: !0, children: /* @__PURE__ */ u(st, { href: s, "aria-description": "Link to contract package details", color: "hash", children: g }) }) })
    ] }),
    m && /* @__PURE__ */ u(O, { size: 3, variation: "darkGray", noWrap: !0, scale: i, children: /* @__PURE__ */ u(w_, { contractTypeId: c }) })
  ] });
}, h2 = ({
  withName: e = !1,
  ...t
}) => t.contractPackage ? e ? /* @__PURE__ */ u(C_, { ...t, contractPackage: t.contractPackage }) : /* @__PURE__ */ u(x_, { ...t }) : /* @__PURE__ */ u(b_, { hash: t.hash, iconSize: t.avatarSize, hashFontSize: t.hashFontSize, hashLength: t.hashLength, path: t.path }), J2 = (e) => e != null, __ = (e) => {
  if (e === void 0)
    return [];
  const t = /* @__PURE__ */ new Set(), n = [];
  for (const r of e)
    t.has(r) || (t.add(r), n.push(r));
  return n;
};
function VM(e, t) {
  const n = e, r = t, o = {};
  for (const i of n) {
    const a = r(i);
    o[a] = i;
  }
  return o;
}
function R3(e) {
  return typeof e == "object" && e !== null;
}
const L_ = ({
  deploy: e
}) => {
  const t = R3(e.args.token_to_trade_contract_hash_key.parsed) ? e.args.token_to_trade_contract_hash_key.parsed?.Hash : e.args.token_to_trade_contract_hash_key.parsed, {
    hash: n
  } = Vn(t || ""), {
    getContractInfoByHash: r,
    csprLiveDomainPath: o
  } = ct(), i = r(n), a = i?.contract_package;
  return /* @__PURE__ */ A(G, { align: "center", itemsSpacing: 8, children: [
    /* @__PURE__ */ u(O, { monotype: !0, size: 3, wordBreak: !0, noWrap: !0, variation: "black", children: "CSPR.fun trade" }),
    a ? /* @__PURE__ */ A(pe, { children: [
      /* @__PURE__ */ u(O, { size: 3, noWrap: !0, variation: "darkGray", children: "with" }),
      /* @__PURE__ */ u(G, { align: "center", itemsSpacing: 2, children: /* @__PURE__ */ u(h2, { hash: i?.contract_package_hash, avatarSize: "small", hashFontSize: "sm", contractPackage: a, hideContractType: !1, path: `${o}/contract-package/${i?.contract_package_hash}` }) })
    ] }) : null
  ] });
}, O3 = {
  [bt.addBid]: "Add",
  [bt.withdrawBid]: "Withdraw",
  [bt.activateBid]: "Activate",
  [bt.delegate]: "Delegate",
  [bt.undelegate]: "Undelegate",
  [bt.redelegate]: "Redelegate"
}, B3 = ({
  identifier: e,
  contract_package_hash: t
}) => {
  const {
    csprLiveDomainPath: n
  } = ct();
  return /* @__PURE__ */ A(G, { align: "center", itemsSpacing: 8, children: [
    /* @__PURE__ */ u(_t, { path: tc, size: "small", alt: "Auction contract logo" }),
    /* @__PURE__ */ u(O, { size: 3, variation: "blue", monotype: !0, children: /* @__PURE__ */ u(st, { href: `${n}/contract-package/${t}`, "aria-description": "Link to contract package details", color: "primaryBlue", children: e }) })
  ] });
}, A1 = ({
  publicKey: e,
  prefix: t,
  avatarSize: n
}) => {
  const {
    getAccountInfo: r,
    csprLiveDomainPath: o
  } = ct(), i = n ?? Qt(["small", "default"], []), a = r(e), s = f2(a?.account_info || a?.centralized_account_info), c = s?.name;
  return e ? /* @__PURE__ */ A(pe, { children: [
    /* @__PURE__ */ u(O, { size: 3, variation: "darkGray", children: t }),
    /* @__PURE__ */ u(Wn, { logo: s?.logo, name: c, hash: e, loading: !e, navigateToPath: `${o}/account/${e}`, avatarSize: i, hashFontSize: "sm", minifiedCopyNotification: !0 })
  ] }) : null;
}, S_ = ({
  deploy: e
}) => /* @__PURE__ */ A(G, { align: "center", itemsSpacing: 8, children: [
  /* @__PURE__ */ u(O, { size: 3, monotype: !0, variation: "black", children: e.entryPoint?.name }),
  /* @__PURE__ */ u(O, { size: 3, variation: "darkGray", children: "with" }),
  /* @__PURE__ */ u(B3, { identifier: "Auction System Contract", contract_package_hash: e.contractPackage?.contract_package_hash })
] }), M_ = ({
  deploy: e
}) => {
  const {
    args: t,
    timeTransactionCurrencyRate: n,
    contractPackage: r,
    entryPoint: o
  } = e, i = t.amount?.parsed;
  return /* @__PURE__ */ A(G, { align: "center", itemsSpacing: 8, children: [
    /* @__PURE__ */ u(O, { size: 3, monotype: !0, variation: "black", children: O3[o?.name || ""] }),
    /* @__PURE__ */ u(B3, { identifier: "Auction", contract_package_hash: r?.contract_package_hash }),
    /* @__PURE__ */ u(O, { size: 3, variation: "black", monotype: !0, children: "bid" }),
    i && /* @__PURE__ */ A(pe, { children: [
      /* @__PURE__ */ u(O, { size: 3, variation: "darkGray", children: "of" }),
      /* @__PURE__ */ u(X2, { amount: i, rate: n })
    ] })
  ] });
}, E_ = ({
  deploy: e
}) => {
  const {
    timeTransactionCurrencyRate: t,
    entryPoint: n,
    args: r
  } = e, o = r.amount?.parsed, i = n?.name === bt.delegate ? "to" : "from";
  return /* @__PURE__ */ A(G, { align: "center", gap: 8, children: [
    /* @__PURE__ */ u(O, { size: 3, monotype: !0, variation: "black", children: O3[n?.name || ""] }),
    o && /* @__PURE__ */ u(X2, { amount: o, rate: t }),
    /* @__PURE__ */ u(A1, { publicKey: r.validator?.parsed, prefix: i, avatarSize: "small" }),
    /* @__PURE__ */ u(A1, { publicKey: r.new_validator?.parsed, prefix: "to", avatarSize: "small" })
  ] });
}, I_ = ({
  deploy: e
}) => {
  const {
    entryPoint: t
  } = e, n = t?.name || "", r = n === bt.activateBid || n === bt.withdrawBid || n === bt.addBid;
  return n === bt.delegate || n === bt.undelegate || n === bt.redelegate ? /* @__PURE__ */ u(E_, { deploy: e }) : r ? /* @__PURE__ */ u(M_, { deploy: e }) : /* @__PURE__ */ u(S_, { deploy: e });
};
var P_ = /* @__PURE__ */ ((e) => (e.Bool = "Bool", e.I32 = "I32", e.I64 = "I64", e.U8 = "U8", e.U32 = "U32", e.U64 = "U64", e.U128 = "U128", e.U256 = "U256", e.U512 = "U512", e.Unit = "Unit", e.String = "String", e.Key = "Key", e.URef = "URef", e.Option = "Option", e.List = "List", e.ByteArray = "ByteArray", e.Result = "Result", e.Map = "Map", e.Tuple1 = "Tuple1", e.Tuple2 = "Tuple2", e.Tuple3 = "Tuple3", e.Any = "Any", e.PublicKey = "PublicKey", e))(P_ || {});
const k_ = (e) => e ? [...e.args.keys()].reduce((n, r) => ({
  ...n,
  [r]: e.getByName(r)?.toJSON()
}), {}) : {}, T_ = (e) => {
  if (!e) return null;
  if (((e.api_version && e.api_version.startsWith("1") ? R0.V1 : R0.V2) || R0.V2) === "1") {
    const r = td.fromJSON(e);
    return r?.executionResults && r?.executionResults[0] ? nd.fromV1(r.executionResults?.[0].result) : null;
  }
  const n = rd.fromJSON(e);
  return n?.executionInfo ? n.executionInfo.executionResult : null;
}, H_ = (e) => {
  const r = (T_(e)?.effects ?? []).filter((i) => i.kind.isWriteAccount());
  return (r?.length > 0 ? r[0] : null)?.kind?.parseAsWriteAccount().toPrefixedString();
};
function D_(e) {
  const t = q1.toJSON(e);
  return k_(od.fromBytes(Jr.decodeBase16(t.bytes.substring(8))));
}
function A_(e) {
  const t = e.args.args.get("args");
  if (!t) return null;
  try {
    return D_(t);
  } catch (n) {
    return console.error("getWasmProxyArgumentsFromRawData", n), null;
  }
}
const $M = (e, t) => {
  const n = [];
  return e ? (e.forEach((r) => {
    t.forEach((o) => {
      if (o in r && r[o] !== null && r[o] !== void 0) {
        const i = r[o];
        if (i) {
          const {
            hash: a
          } = Vn(i);
          n.push(a);
        }
      }
    });
  }), n.length > 0 ? n.filter(J2) : null) : null;
}, WM = (e, t) => {
  const n = [];
  if (!e)
    return null;
  const r = __(t);
  return e.forEach((o) => {
    r.forEach((i) => {
      if (i in o.args && o.args[i] !== null && o.args[i] !== void 0) {
        if (Array.isArray(o.args[i].parsed))
          return;
        const a = R3(o.args[i].parsed) ? Object.values(o.args[i].parsed)[0] : o.args[i].parsed;
        if (a) {
          const {
            hash: s
          } = Vn(a);
          n.push(s);
        }
      }
    });
  }), n.length > 0 ? n.filter(J2) : null;
}, N_ = ({
  deploy_hash: e,
  block_hash: t,
  caller_public_key: n,
  contract_hash: r,
  contract_package_hash: o,
  error_message: i,
  payment_amount: a,
  contract_entrypoint: s,
  contract_package: c,
  execution_type_id: l,
  nft_token_actions: d,
  ft_token_actions: f,
  account_info: h,
  centralized_account_info: p,
  rate: g,
  caller_cspr_name: m,
  caller_hash: v,
  consumed_gas: x,
  refund_amount: C,
  block_height: y,
  ...w
}) => ({
  ...w,
  accountInfo: h,
  blockHash: t,
  blockHeight: y,
  callerCsprName: m,
  callerHash: v,
  callerPublicKey: n,
  centralizedAccountInfo: p,
  consumedGas: x,
  contractHash: r,
  contractPackage: c,
  contractPackageHash: o,
  deployHash: e,
  entryPoint: s,
  errorMessage: i,
  executionTypeId: l,
  ftActions: f,
  nftActions: d,
  paymentAmount: a,
  refundAmount: C,
  timeTransactionCurrencyRate: g
}), ZM = ({
  data: e,
  ...t
}) => ({
  ...t,
  data: e ? e.map(N_) : []
}), F3 = ({
  deploy: e,
  deployRawData: t,
  renderAsResultAction: n = !1
}) => {
  const {
    contractPackage: r
  } = e, o = H_(t?.data), {
    hash: i
  } = Vn(o || ""), {
    getAccountInfo: a,
    getPublicKeyAccountHash: s,
    csprLiveDomainPath: c
  } = ct(), l = s(i), d = a(i), f = f2(d?.account_info || d?.centralized_account_info), h = f?.logo, p = f?.name, g = d?.cspr_name;
  return /* @__PURE__ */ A(G, { align: "center", itemsSpacing: 8, children: [
    /* @__PURE__ */ u(O, { size: 3, monotype: !0, variation: "black", children: n ? "Updated account" : "Update account" }),
    " ",
    (l || !!i) && /* @__PURE__ */ u(Wn, { logo: h, name: p, hash: l || i, csprName: g ?? void 0, loading: !i, navigateToPath: `${c}/account/${l || i}`, avatarSize: "small", hashFontSize: "sm", minifiedCopyNotification: !0 }),
    !n && /* @__PURE__ */ A(G, { itemsSpacing: 8, align: "center", children: [
      /* @__PURE__ */ u(O, { size: 3, variation: "darkGray", children: "with" }),
      /* @__PURE__ */ u(h2, { hash: r.contract_package_hash, contractPackage: r, hashFontSize: "sm", avatarSize: "small", path: `${c}/contract-package/${r.contract_package_hash}` })
    ] })
  ] });
}, p2 = ({
  path: e,
  contractPackage: t
}) => t ? /* @__PURE__ */ A(pe, { children: [
  /* @__PURE__ */ u(Q2, { size: "small", contractTypeId: t?.latest_version_contract_type_id, src: t.icon_url }),
  /* @__PURE__ */ u(z2, { hash: t.contract_package_hash, tooltipCaption: "Contract Package Hash", extendedLine: {
    title: t?.name,
    caption: "Contract name"
  }, children: /* @__PURE__ */ u(O, { size: 3, variation: "black", monotype: !0, children: /* @__PURE__ */ u(st, { href: e, "aria-description": "Link to contract package details", color: "primaryBlue", children: t.name }) }) }),
  /* @__PURE__ */ u(O, { size: 3, variation: "darkGray", children: "NFT(s)" })
] }) : null, R_ = P.div.withConfig({
  displayName: "NftTokenIds__TokenWrapper",
  componentId: "sc-3y9nqg-0"
})(({
  theme: e
}) => ({
  padding: "2px 8px",
  borderRadius: "4px",
  backgroundColor: e.styleguideColors.fillSecondary
})), O_ = He.TINY * 2 + 3, B_ = ({
  token_id: e,
  path: t
}) => {
  const n = /* @__PURE__ */ u(R_, { children: /* @__PURE__ */ u(O, { size: 3, children: /* @__PURE__ */ u(st, { color: "primaryBlue", href: t, "aria-description": "Link to nft token details", children: Pt(e.toString(), He.LITTLE) }) }) }, `token-${e}`);
  return e.length > O_ ? /* @__PURE__ */ u(Ke, { tooltipContent: e, scale: "xs", lineHeight: "xs", caption: "Token ID", children: n }) : n;
}, e0 = ({
  nftTokenIds: e,
  collectionHash: t,
  csprLiveDomainPath: n
}) => /* @__PURE__ */ u(pe, { children: e ? e.map((r) => /* @__PURE__ */ u(B_, { token_id: r, path: `${n}/contracts/${t}/nfts/${r}` }, r)) : null });
var F_ = /* @__PURE__ */ ((e) => (e[e.CEP47 = 1] = "CEP47", e[e.CEP78 = 2] = "CEP78", e))(F_ || {});
const zM = {
  1: "CEP47",
  2: "CEP78"
};
var It = /* @__PURE__ */ ((e) => (e[e.Mint = 1] = "Mint", e[e.Burn = 2] = "Burn", e[e.Approve = 3] = "Approve", e[e.Transfer = 4] = "Transfer", e[e.Metadata = 5] = "Metadata", e[e.Revoke = 6] = "Revoke", e))(It || {});
const GM = {
  1: "Mint",
  2: "Burn",
  3: "Approve",
  4: "Transfer",
  5: "Metadata update",
  6: "Revoke"
};
var je = /* @__PURE__ */ ((e) => (e.approve = "approve", e.burn = "burn", e.mint = "mint", e.transfer = "transfer", e.transfer_from = "transfer_from", e.update_token_meta = "update_token_meta", e.set_approval_for_all = "set_approval_for_all", e))(je || {});
const V_ = {
  1: "mint",
  2: "burn",
  3: "approve",
  4: "transfer",
  5: "update_token_meta"
  /* update_token_meta */
};
var mt = /* @__PURE__ */ ((e) => (e.delist_token = "delist_token", e.list_token = "list_token", e.accept_offer = "accept_offer", e.cancel_offer = "cancel_offer", e.make_offer = "make_offer", e.buy_token = "buy_token", e))(mt || {});
function UM(e) {
  return e;
}
const $_ = (e) => e ? Object.entries(e).map((t) => ({
  key: t[0],
  value: t[1]
})) : [], W_ = (e) => {
  const t = Array.isArray(e?.metadata) ? e?.metadata : $_(e?.metadata);
  return {
    ...e,
    metadata: t
  };
}, jM = (e) => {
  const t = e.data.map(W_);
  return {
    ...e,
    data: t
  };
}, Z_ = (e) => {
  const t = e.token_metas?.parsed || e.token_id?.parsed || e.token_ids?.parsed, n = (r) => r?.parsed ? r?.parsed.map((o) => typeof o == "string" ? o : o.key) : [];
  if (t) {
    const o = [...[...n(e.token_ids), ...n(e.token_metas)], e.token_id?.parsed].filter(J2);
    return [...new Set(o)];
  }
  return null;
}, Ye = (e, t) => {
  if (e && e.parsed) {
    if (e.parsed[t])
      return Vn(e.parsed[t]);
    if (typeof e.parsed != "object")
      return Vn(e.parsed);
  }
  return null;
}, na = {
  [mt.delist_token]: "Delist",
  [mt.list_token]: "List",
  [mt.accept_offer]: "Accept offer",
  [mt.cancel_offer]: "Cancel offer",
  [mt.make_offer]: "Make offer",
  [mt.buy_token]: "Buy token"
}, N1 = (e) => {
  if (!Array.isArray(e)) return e;
  try {
    const {
      result: t
    } = q1.fromBytesByType(Uint8Array.from(e), id);
    return t.toString();
  } catch (t) {
    return console.error("Failed to parse UInt256 bytes. Parsing failed and this likely indicates an invalid token key value", t), null;
  }
}, z_ = (e) => {
  const t = e.tokens?.parsed, n = e.token_id?.parsed;
  if (!t && !n)
    return null;
  const r = (s) => typeof s == "string" ? s : Array.isArray(s?.key) ? N1(s.key) : s?.key, o = Array.isArray(t) ? t.map(r) : [], i = N1(n), a = [...o, i].filter(J2);
  return [...new Set(a)];
}, Lr = ({
  contractPackage: e,
  path: t
}) => {
  const {
    latest_version_contract_type_id: n,
    icon_url: r,
    contract_package_hash: o,
    name: i
  } = e;
  return /* @__PURE__ */ A(G, { itemsSpacing: 4, align: "center", children: [
    /* @__PURE__ */ u(Q2, { contractTypeId: n, src: r, loading: !e, size: "small" }),
    /* @__PURE__ */ u(O, { size: 3, variation: "darkGray", noWrap: !0, scale: "sm", children: o && /* @__PURE__ */ u(st, { href: t, "aria-description": "Link to contract package details", color: "primaryBlue", children: i }) })
  ] });
}, G_ = ({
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
  } = e, c = Ye(i.offerer, "Account"), {
    getAccountInfo: l,
    getPublicKeyAccountHash: d,
    getContractPackageInfoByHash: f,
    csprLiveDomainPath: h
  } = ct(), p = c && l(c?.hash), g = c && d(c?.hash), m = f2(p?.account_info || p?.centralized_account_info), v = m && m.logo, x = m?.name, C = p?.cspr_name;
  return /* @__PURE__ */ A(G, { align: "center", itemsSpacing: 8, children: [
    /* @__PURE__ */ u(O, { monotype: !0, size: 3, wordBreak: !0, noWrap: !0, variation: "black", children: na[o?.name || ""] }),
    r && /* @__PURE__ */ A(pe, { children: [
      /* @__PURE__ */ u(O, { size: 3, variation: "darkGray", children: "of" }),
      /* @__PURE__ */ u(X2, { amount: r, rate: a })
    ] }),
    t && /* @__PURE__ */ A(pe, { children: [
      /* @__PURE__ */ u(O, { size: 3, variation: "darkGray", children: "for" }),
      /* @__PURE__ */ u(p2, { path: `${h}/contract-package/${t}`, contractPackage: f(t) })
    ] }),
    /* @__PURE__ */ u(e0, { nftTokenIds: n, collectionHash: t, csprLiveDomainPath: h }),
    c && /* @__PURE__ */ A(G, { itemsSpacing: 6, align: "center", children: [
      /* @__PURE__ */ u(O, { size: 3, variation: "darkGray", children: "from" }),
      /* @__PURE__ */ u(Wn, { logo: v, name: x, hash: g || c.hash, csprName: C ?? void 0, loading: !c, navigateToPath: `${h}/account/${g || c.hash}`, avatarSize: "small", hashFontSize: "sm", minifiedCopyNotification: !0 })
    ] }),
    /* @__PURE__ */ u(O, { size: 3, variation: "darkGray", children: "on" }),
    /* @__PURE__ */ u(Lr, { contractPackage: s, path: `${h}/contract-package/${s.contract_package_hash}` })
  ] });
}, U_ = ({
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
  } = ct(), s = r?.name === mt.delist_token ? "from" : "on";
  return /* @__PURE__ */ A(G, { align: "center", itemsSpacing: 8, children: [
    /* @__PURE__ */ u(O, { monotype: !0, size: 3, wordBreak: !0, noWrap: !0, variation: "black", children: na[r?.name || ""] }),
    t && /* @__PURE__ */ u(p2, { path: `${i}/contract-package/${t}`, contractPackage: a(t) }),
    /* @__PURE__ */ u(e0, { nftTokenIds: n, collectionHash: t, csprLiveDomainPath: i }),
    /* @__PURE__ */ u(O, { size: 3, variation: "darkGray", children: s }),
    /* @__PURE__ */ u(Lr, { contractPackage: o, path: `${i}/contract-package/${o.contract_package_hash}` })
  ] });
}, j_ = ({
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
    getContractPackageInfoByHash: c
  } = ct(), l = i?.amount?.parsed || i?.amount;
  return /* @__PURE__ */ A(G, { align: "center", itemsSpacing: 8, children: [
    /* @__PURE__ */ u(O, { monotype: !0, size: 3, wordBreak: !0, noWrap: !0, variation: "black", children: na[r?.name || ""] }),
    t && /* @__PURE__ */ u(p2, { contractPackage: c(t), path: `${s}/contract-package/${t}` }),
    /* @__PURE__ */ u(e0, { nftTokenIds: n, collectionHash: t, csprLiveDomainPath: s }),
    /* @__PURE__ */ u(O, { size: 3, variation: "darkGray", children: "for" }),
    l && /* @__PURE__ */ u(X2, { amount: l.toString(), rate: a }),
    /* @__PURE__ */ u(O, { size: 3, variation: "darkGray", children: "on" }),
    /* @__PURE__ */ u(Lr, { contractPackage: o, path: `${s}/contract-package/${o.contract_package_hash}` })
  ] });
}, K_ = ({
  deploy: e
}) => {
  const {
    entryPoint: t,
    contractPackage: n
  } = e, {
    csprLiveDomainPath: r
  } = ct();
  return /* @__PURE__ */ A(G, { align: "center", itemsSpacing: 8, children: [
    /* @__PURE__ */ u(O, { monotype: !0, size: 3, wordBreak: !0, noWrap: !0, variation: "black", children: t?.name }),
    /* @__PURE__ */ u(O, { size: 3, variation: "darkGray", children: "with" }),
    /* @__PURE__ */ u(Lr, { contractPackage: n, path: `${r}/contract-package/${n.contract_package_hash}` })
  ] });
}, q_ = ({
  deploy: e
}) => {
  const {
    entryPoint: t,
    args: n
  } = e, r = t?.name || "", o = n.collection?.parsed ? Ye(n.collection, "Hash")?.hash : n.collection, i = r === mt.accept_offer || r === mt.make_offer || r === mt.cancel_offer, a = r === mt.delist_token || r === mt.list_token, s = r === mt.buy_token, c = z_(e.args);
  return i && o ? /* @__PURE__ */ u(G_, { deploy: e, collectionHash: o, nftTokenIds: c }) : a && o ? /* @__PURE__ */ u(U_, { deploy: e, collectionHash: o, nftTokenIds: c }) : s && o ? /* @__PURE__ */ u(j_, { deploy: e, collectionHash: o, nftTokenIds: c }) : /* @__PURE__ */ u(K_, { deploy: e });
}, ra = ({
  deploy: e
}) => {
  const {
    csprLiveDomainPath: t
  } = ct(), n = Qt([He.TINY, He.TINY, He.FULL, He.FULL], []);
  return /* @__PURE__ */ A(G, { align: "center", itemsSpacing: 8, children: [
    /* @__PURE__ */ u(O, { monotype: !0, size: 3, wordBreak: !0, variation: "black", children: e.entryPoint?.name }),
    /* @__PURE__ */ u(O, { variation: "darkGray", size: 3, children: "with" }),
    /* @__PURE__ */ u(h2, { hash: e.contractPackage.contract_package_hash, contractPackage: e.contractPackage, avatarSize: "small", hashFontSize: "sm", hashLength: n, path: `${t}/contract-package/${e.contractPackage.contract_package_hash}` })
  ] });
}, Y_ = (e) => {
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
}, X_ = (e) => {
  const t = Y_(e?.contractPackageInfo);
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
function Q_({
  amount: e,
  symbol: t,
  contractPackage: n,
  precisionCase: r
}) {
  if (!e)
    return /* @__PURE__ */ u(pe, { children: "-" });
  const o = X_(n ? {
    contractPackageInfo: n
  } : null);
  return /* @__PURE__ */ u(G, { itemsSpacing: 4, children: /* @__PURE__ */ u(G, { children: /* @__PURE__ */ u(k3, { amount: e, symbol: o.symbol || t, decimals: o.decimals ?? void 0, precision: r ? ta(r) : Tc, shouldShortenAmount: !0 }) }) });
}
const nr = ({
  type: e,
  accountInfo: t,
  contractPackage: n,
  publicKey: r,
  hash: o,
  csprName: i,
  loading: a,
  hashLength: s,
  hashFontSize: c = "xs",
  minifiedCopyNotification: l = !0,
  avatarSize: d = "default",
  withName: f = !1,
  csprLiveDomainPath: h
}) => {
  const p = f2(t);
  return e && e === Mt.hash ? /* @__PURE__ */ u(h2, { hash: o || "", hashLength: s, hashFontSize: c, avatarSize: d, loading: a, hideContractType: !0, withName: f, path: `${h}/contract-package/${o}`, contractPackage: n ?? void 0 }) : /* @__PURE__ */ u(Wn, { logo: p && p?.logo, name: p?.name, hash: r || o, csprName: i || void 0, loading: a, hashLength: s, navigateToPath: `${h}/account/${r || o}`, avatarSize: d, hashFontSize: c, minifiedCopyNotification: l });
}, V3 = ({
  amount: e,
  contractPackage: t,
  from_public_key: n,
  from_hash: r,
  from_type: o,
  to_hash: i,
  to_type: a,
  to_public_key: s,
  actionName: c,
  prefix: l,
  senderPrefix: d,
  to_account_info: f,
  from_account_info: h,
  to_centralized_account_info: p,
  from_centralized_account_info: g
}) => {
  const {
    getAccountInfo: m,
    getContractPackageInfoByHash: v,
    csprLiveDomainPath: x
  } = ct(), C = m(n || r || ""), y = m(s || i || "");
  return /* @__PURE__ */ A(G, { align: "center", itemsSpacing: 8, children: [
    /* @__PURE__ */ u(O, { monotype: !0, size: 3, wordBreak: !0, noWrap: !0, variation: "black", children: c }),
    l && /* @__PURE__ */ u(O, { size: 3, noWrap: !0, variation: "darkGray", children: l }),
    e && /* @__PURE__ */ u(O, { size: 3, monotype: !0, variation: "black", children: /* @__PURE__ */ u(Q_, { amount: e, precisionCase: Fn.deployCost, contractPackage: t }) }),
    /* @__PURE__ */ A(G, { align: "center", itemsSpacing: 2, children: [
      /* @__PURE__ */ u(O, { size: 3, noWrap: !0, variation: "darkGray", children: "(" }),
      /* @__PURE__ */ u(h2, { hash: t?.contract_package_hash, avatarSize: "small", hashFontSize: "sm", contractPackage: t, path: `${x}/contract-package/${t?.contract_package_hash}`, hideContractType: !0 }),
      /* @__PURE__ */ u(O, { size: 3, noWrap: !0, variation: "darkGray", children: ") token(s)" })
    ] }),
    r && /* @__PURE__ */ A(pe, { children: [
      /* @__PURE__ */ u(O, { size: 3, noWrap: !0, variation: "darkGray", children: d }),
      /* @__PURE__ */ u(nr, { type: o, accountInfo: C?.account_info || C?.centralized_account_info || g || h || void 0, contractPackage: v(r) ?? void 0, csprName: C?.cspr_name, publicKey: n, hashFontSize: "sm", avatarSize: "small", hash: r, loading: !1, csprLiveDomainPath: x })
    ] }),
    i && /* @__PURE__ */ A(pe, { children: [
      /* @__PURE__ */ u(O, { size: 3, noWrap: !0, variation: "darkGray", children: "to" }),
      /* @__PURE__ */ u(nr, { type: a, accountInfo: y?.account_info || y?.centralized_account_info || p || f || void 0, contractPackage: v(i) ?? void 0, csprName: y?.cspr_name, publicKey: s, hashFontSize: "sm", avatarSize: "small", hash: i, loading: !1, csprLiveDomainPath: x })
    ] })
  ] });
};
var zt = /* @__PURE__ */ ((e) => (e[e.Mint = 1] = "Mint", e[e.Transfer = 2] = "Transfer", e[e.Approve = 3] = "Approve", e[e.Burn = 4] = "Burn", e))(zt || {});
const J_ = {
  1: "Mint",
  2: "Transfer",
  3: "Approve",
  4: "Burn"
};
var at = /* @__PURE__ */ ((e) => (e.approve = "approve", e.mint = "mint", e.burn = "burn", e.transfer = "transfer", e.transfer_with_authorization = "transfer_with_authorization", e))(at || {});
function KM(e) {
  return e;
}
var Sr = /* @__PURE__ */ ((e) => (e.HASH = "hash-", e.CONTRACT = "contract-", e.UREF = "uref-", e.DEPLOY = "deploy-", e.ERA_INFO_PREFIX = "era-", e.BALANCE_PREFIX = "balance-", e.BID_PREFIX = "bid-", e.WITHDRAW_PREFIX = "withdraw-", e.DICTIONARY_PREFIX = "dictionary-", e.ACCOUNT_HASH = "account-hash-", e.CONTRACT_PACKAGE = "contract-package-", e))(Sr || {});
const R1 = new RegExp(/^(?:(entity-)?contract(?:-package)?|account-hash|dictionary|withdraw|balance|deploy|uref|hash|era|bid)-[0-9a-f]{64}(?:-\d{3})?$/gi), qM = new RegExp(`(${Object.values(Sr).join("|")})(?=[0-9a-fA-F])`, "i"), eL = (e) => typeof e == "string" && Object.values(Sr).some((t) => (e || "").includes(t)), YM = (e) => eL(e) && e.match(R1) ? e.match(R1)[0] : "", tL = (e) => {
  const t = Ye(e.recipient, "Hash"), n = Ye(e.recipient, "Account"), r = Ye(e.owner, "Account"), o = Ye(e.spender, "Hash"), i = Ye(e.to, "Account");
  return {
    recipientHash: t,
    recipientAccountHash: n,
    ownerHash: r,
    spenderHash: o,
    toAccountHash: i
  };
}, nL = (e, t) => {
  const {
    entryPoint: n,
    args: r,
    contractPackage: o
  } = e, i = n?.name || "", a = e.args.amount?.parsed, s = {
    [at.transfer]: "Transfer",
    [at.approve]: "Approve transfer rights",
    [at.burn]: "Burn",
    [at.mint]: "Mint",
    [at.transfer_with_authorization]: "Authorized transfer"
  }, c = {
    [at.transfer]: "of",
    [at.transfer_with_authorization]: "of",
    [at.burn]: "of",
    [at.mint]: "of",
    [at.approve]: "for"
  }, l = {
    [at.transfer]: "from",
    [at.transfer_with_authorization]: "from",
    [at.burn]: "owned by",
    [at.mint]: "to",
    [at.approve]: "to"
  }, {
    recipientHash: d,
    recipientAccountHash: f,
    ownerHash: h,
    spenderHash: p,
    toAccountHash: g
  } = tL(r), m = d || f || h || p || g;
  if (s[i] === void 0 || !a || !m)
    return null;
  const v = o.metadata?.symbol, x = l[i], C = c[i], y = (b) => b?.prefix === Sr.ACCOUNT_HASH, w = {
    amount: a,
    ...v && {
      symbol: v
    },
    ...C && {
      contractPrefix: C
    },
    ...h?.hash && {
      prefix1: x,
      account1: {
        hash: h?.hash,
        publicKey: h?.hash && t(h.hash),
        hashType: Mt.account
      }
    },
    ...g?.hash && {
      prefix2: "to",
      account2: {
        hash: g?.hash,
        publicKey: g?.hash && t(g.hash),
        hashType: Mt.account
      }
    },
    ...p?.hash && {
      prefix1: x,
      account1: {
        hash: p?.hash,
        publicKey: y(p) ? p?.hash && t(p.hash) : null,
        hashType: y(p) ? Mt.account : Mt.hash
      }
    },
    // here could be a case when recipientAccountHash and recipientHash are both present
    // so, we need to avoid overwriting recipientAccountHash with recipientHash
    ...f?.hash ? {
      prefix2: "to",
      account2: {
        hash: f?.hash,
        publicKey: f?.hash && t(f.hash),
        hashType: Mt.account
      }
    } : {
      prefix2: "to",
      account2: {
        hash: d?.hash,
        hashType: Mt.hash
      }
    }
  };
  return {
    entryPointName: i,
    actionName: s[i] || i,
    ...w
  };
}, rL = (e) => {
  const t = Ye(e.token_owner, "Account"), n = Ye(e.owner, "Account"), r = Ye(e.from, "Account"), o = Ye(e.source_key, "Account"), i = Ye(e.target_key, "Account"), a = Ye(e.recipient, "Account"), s = Ye(e.spender, "Account"), c = Ye(e.spender, "Hash"), l = Ye(e.operator, "Hash"), d = Ye(e.to, "Account");
  return {
    tokenOwner: t,
    owner: n,
    sourceKey: o,
    targetKey: i,
    recipientHash: a,
    contractSpenderHash: c,
    operatorHash: l,
    accountSpenderHash: s,
    from: r,
    to: d
  };
}, oL = (e, t) => {
  const {
    entryPoint: n,
    args: r
  } = e, o = n?.name || "", i = {
    [je.transfer]: "Transfer",
    [je.transfer_from]: "Transfer",
    [je.approve]: "Approve transfer rights",
    [je.burn]: "Burn",
    [je.mint]: "Mint",
    [je.update_token_meta]: "Update metadata",
    [je.set_approval_for_all]: "Approve transfer rights"
  }, a = {
    [je.approve]: "for",
    [je.update_token_meta]: "for",
    [je.mint]: "of",
    [je.set_approval_for_all]: "of"
  }, s = {
    [je.transfer]: "from",
    [je.transfer_from]: "from",
    [je.burn]: "owned by",
    [je.approve]: "to",
    [je.mint]: "to"
  };
  if (i[o] === void 0)
    return null;
  const c = Z_(r), {
    recipientHash: l,
    tokenOwner: d,
    contractSpenderHash: f,
    operatorHash: h,
    sourceKey: p,
    owner: g,
    targetKey: m,
    accountSpenderHash: v,
    from: x,
    to: C
  } = rL(r), y = d?.hash || p?.hash || g?.hash || v?.hash || x?.hash, w = l?.hash || m?.hash || C?.hash, b = a[o], I = s[o], D = {
    nftTokenIds: c,
    contractPrefix: b,
    ...y && {
      prefix1: I,
      account1: {
        hash: y,
        publicKey: y && t(y),
        hashType: Mt.account
      }
    },
    ...f?.hash && {
      prefix1: I,
      account1: {
        hash: f?.hash,
        hashType: Mt.hash
      }
    },
    ...w && {
      account2: {
        hash: w,
        publicKey: w && t(w),
        hashType: Mt.account
      }
    },
    ...h?.hash && {
      account2: {
        hash: h?.hash,
        hashType: Mt.hash
      }
    }
  };
  return {
    entryPointName: o,
    actionName: i[o] || o,
    ...D
  };
}, iL = ({
  deploy: e
}) => {
  const {
    getPublicKeyAccountHash: t
  } = ct(), n = nL(e, t);
  if (!n)
    return /* @__PURE__ */ u(ra, { deploy: e });
  const {
    amount: r,
    actionName: o,
    contractPrefix: i,
    account1: a,
    prefix1: s,
    account2: c
  } = n;
  return /* @__PURE__ */ u(V3, { amount: r, contractPackage: e.contractPackage, actionName: o, prefix: i, senderPrefix: s, to_hash: c?.hash, to_public_key: c?.publicKey, to_type: c?.hashType, from_type: a?.hashType, from_hash: a?.hash, from_public_key: a?.publicKey });
}, $3 = ({
  actionName: e,
  nftTokenIds: t,
  contractPackage: n
}) => {
  const {
    csprLiveDomainPath: r
  } = ct();
  return /* @__PURE__ */ A(G, { align: "center", itemsSpacing: 8, children: [
    /* @__PURE__ */ u(O, { monotype: !0, size: 3, wordBreak: !0, noWrap: !0, variation: "black", children: e }),
    /* @__PURE__ */ u(O, { size: 3, noWrap: !0, variation: "darkGray", children: "for" }),
    /* @__PURE__ */ u(p2, { contractPackage: n, path: `${r}/contract-package/${n.contract_package_hash}` }),
    /* @__PURE__ */ u(e0, { nftTokenIds: t, collectionHash: n.contract_package_hash, csprLiveDomainPath: r })
  ] });
}, W3 = ({
  actionName: e,
  contractPrefix: t,
  senderPrefix: n,
  nftTokenIds: r,
  contract_package: o,
  from_public_key: i,
  from_hash: a,
  from_type: s,
  to_hash: c,
  to_public_key: l,
  to_type: d
}) => {
  const {
    getAccountInfo: f,
    getContractPackageInfoByHash: h,
    csprLiveDomainPath: p
  } = ct(), g = f(i || a || ""), m = f(l || c || "");
  return /* @__PURE__ */ A(G, { align: "center", itemsSpacing: 8, children: [
    /* @__PURE__ */ u(O, { monotype: !0, size: 3, wordBreak: !0, noWrap: !0, variation: "black", children: e }),
    t && /* @__PURE__ */ u(O, { size: 3, noWrap: !0, variation: "darkGray", children: t }),
    /* @__PURE__ */ u(p2, { contractPackage: o, path: `${p}/contract-package/${o.contract_package_hash}` }),
    /* @__PURE__ */ u(e0, { nftTokenIds: r, collectionHash: o?.contract_package_hash, csprLiveDomainPath: p }),
    a && /* @__PURE__ */ A(pe, { children: [
      n && /* @__PURE__ */ u(O, { size: 3, noWrap: !0, variation: "darkGray", children: n }),
      /* @__PURE__ */ u(nr, { type: s, accountInfo: g?.account_info || g?.centralized_account_info || void 0, contractPackage: h(a) ?? void 0, csprName: g?.cspr_name, loading: !a, publicKey: i, hashFontSize: "sm", avatarSize: "small", hash: a, csprLiveDomainPath: p })
    ] }),
    c && /* @__PURE__ */ A(pe, { children: [
      /* @__PURE__ */ u(O, { size: 3, noWrap: !0, variation: "darkGray", children: "to" }),
      /* @__PURE__ */ u(nr, { type: d, accountInfo: m?.account_info || m?.centralized_account_info || void 0, contractPackage: h(c) ?? void 0, loading: !c, csprName: m?.cspr_name, publicKey: l, hashFontSize: "sm", avatarSize: "small", hash: c, csprLiveDomainPath: p })
    ] })
  ] });
}, aL = ({
  deploy: e
}) => {
  const {
    contractPackage: t,
    args: n
  } = e, {
    csprLiveDomainPath: r,
    getContractPackageInfoByHash: o
  } = ct(), i = n.operator && Ye(n.operator, "Hash");
  return /* @__PURE__ */ A(G, { align: "center", itemsSpacing: 8, children: [
    /* @__PURE__ */ u(O, { monotype: !0, size: 3, wordBreak: !0, noWrap: !0, variation: "black", children: "Approve transfer rights" }),
    /* @__PURE__ */ u(O, { size: 3, noWrap: !0, variation: "darkGray", children: "of" }),
    /* @__PURE__ */ u(O, { monotype: !0, size: 3, wordBreak: !0, noWrap: !0, variation: "black", children: "all" }),
    /* @__PURE__ */ u(p2, { path: `${r}/contract-package/${t.contract_package_hash}`, contractPackage: t }),
    i && /* @__PURE__ */ A(pe, { children: [
      /* @__PURE__ */ u(O, { size: 3, noWrap: !0, variation: "darkGray", children: "to" }),
      /* @__PURE__ */ u(h2, { hash: i.hash, avatarSize: "small", hashFontSize: "sm", path: `${r}/contract-package/${i.hash}`, contractPackage: o(i.hash) ?? void 0 })
    ] })
  ] });
}, sL = ({
  deploy: e
}) => {
  const {
    getPublicKeyAccountHash: t
  } = ct(), n = oL(e, t);
  if (!n)
    return /* @__PURE__ */ u(ra, { deploy: e });
  const {
    entryPointName: r,
    actionName: o,
    nftTokenIds: i,
    contractPrefix: a,
    account1: s,
    account2: c,
    prefix1: l
  } = n;
  return r === je.set_approval_for_all ? /* @__PURE__ */ u(aL, { deploy: e }) : r === je.update_token_meta ? /* @__PURE__ */ u($3, { actionName: o, contractPackage: e.contractPackage, nftTokenIds: i }) : /* @__PURE__ */ u(W3, { actionName: o, senderPrefix: l, contractPrefix: a, nftTokenIds: i, contract_package: e.contractPackage, from_public_key: s?.publicKey, from_hash: s?.hash, from_type: s?.hashType, to_type: c?.hashType, to_public_key: c?.publicKey, to_hash: c?.hash });
}, cL = ({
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
    contractPackageHash: c
  } = e, d = tr(o) && t?.data ? A_(ad.fromJSON(t?.data)) : null, f = {
    ...e,
    args: {
      ...e.args,
      ...d || null
    }
  }, h = n_[o], p = P3(s, i?.name, r?.native_transfer_contract_hash || ""), g = o_(o), m = f.args?.csprfun_contract_hash_key && f?.args?.token_to_trade_contract_hash_key;
  if (n)
    return /* @__PURE__ */ u(O, { size: 3, scale: "xs", lineHeight: "xs", children: /* @__PURE__ */ u(i2, {}) });
  if (p && f.transfers)
    return /* @__PURE__ */ u(D3, { loading: n, timeTransactionCurrencyRate: f.timeTransactionCurrencyRate, transfer: f.transfers[0], actionPoolAccountHash: r.auction_pool_account_hash });
  if (g && !m)
    return /* @__PURE__ */ u(O, { scale: "xs", lineHeight: "xs", size: 3, monotype: !0, children: h });
  if (m)
    return /* @__PURE__ */ u(L_, { deploy: f });
  if (!a)
    return /* @__PURE__ */ u(O, { scale: "xs", lineHeight: "xs", size: 3, monotype: !0, children: "N/A" });
  const v = a.latest_version_contract_type_id || a.contract_type_id;
  return s === r.auction_manager_contract_hash ? /* @__PURE__ */ u(I_, { deploy: f }) : s === r.associated_keys_contract_hash ? /* @__PURE__ */ u(F3, { deploy: f, deployRawData: t }) : c === r.cspr_market_v1_contract_package_hash || c === r.cspr_market_contract_package_hash ? /* @__PURE__ */ u(q_, { deploy: f }) : v === Ce.CustomCep18 || v === Ce.Cep18 ? /* @__PURE__ */ u(iL, { deploy: f }) : v === Ce.CEP78Nft || v === Ce.CEP47Nft || v === Ce.CustomCEP78Nft || v === Ce.CustomCEP47Nft || v === Ce.CEP95Nft ? /* @__PURE__ */ u(sL, { deploy: f }) : /* @__PURE__ */ u(ra, { deploy: f });
}, O1 = (e) => {
  const {
    getAccountInfo: t,
    getContractPackageInfoByHash: n,
    getContractInfoByHash: r,
    deployRawData: o,
    loading: i,
    deploy: a,
    actionIdentificationHashes: s,
    csprLiveDomainPath: c
  } = e;
  return /* @__PURE__ */ u(H3, { getAccountInfo: t, getContractPackageInfoByHash: n, getContractInfoByHash: r, csprLiveDomainPath: c, children: /* @__PURE__ */ u(cL, { deploy: a, deployRawData: o, loading: i, actionIdentificationHashes: s }) });
}, lL = {
  [It.Approve]: "Granted transfer rights",
  [It.Burn]: "Burned",
  [It.Mint]: "Minted",
  [It.Transfer]: "Transferred",
  [It.Metadata]: "Updated metadata"
}, uL = {
  [It.Transfer]: "from",
  [It.Burn]: "owned by"
}, dL = ({
  nftAction: e
}) => {
  const {
    token_id: t,
    nft_action_id: n,
    from_hash: r,
    contract_package: o
  } = e, i = lL[n], a = n === It.Approve ? "for" : null, s = uL[n];
  if (!o) return null;
  if (n === It.Metadata)
    return /* @__PURE__ */ u($3, { nftTokenIds: [t], actionName: i, contractPackage: o });
  const c = n === It.Transfer || n === It.Burn ? r : null;
  return /* @__PURE__ */ u(W3, { ...e, actionName: i, contractPrefix: a, senderPrefix: s, nftTokenIds: [t], from_hash: c });
}, fL = {
  [zt.Approve]: "Granted transfer rights",
  [zt.Transfer]: "Transferred",
  [zt.Burn]: "Burned",
  [zt.Mint]: "Minted"
}, hL = {
  [zt.Transfer]: "from",
  [zt.Approve]: "to",
  [zt.Burn]: "owned by"
}, pL = ({
  ftAction: e
}) => {
  const t = fL[e.ft_action_type_id], n = e.ft_action_type_id === zt.Approve ? "for" : null, r = hL[e.ft_action_type_id];
  return /* @__PURE__ */ u(V3, { ...e, contractPackage: e.contract_package, actionName: t, prefix: n, senderPrefix: r, from_hash: e.ft_action_type_id === zt.Approve ? null : e.from_hash });
}, mL = P(G).withConfig({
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
    [`${ge}`]: {
      path: {
        fill: e.styleguideColors.contentRed
      }
    }
  }
})), Z3 = ({
  expandedLabel: e,
  collapsedLabel: t,
  showArrow: n = !0,
  hasTopMargin: r = !0,
  onExpand: o
}) => {
  const [i, a] = he(!0);
  return /* @__PURE__ */ u(mL, { align: "center", onClick: () => {
    a(!i), o && o(!i);
  }, hasTopMargin: r, children: /* @__PURE__ */ A(O, { scale: "xs", lineHeight: "xs", size: 3, variation: "blue", children: [
    i ? t : e,
    n && /* @__PURE__ */ u(ge, { src: R2, alt: "Arrow icon", marginLeft: !0, rotate: !i })
  ] }) });
};
Z3.displayName = "ExpandCollapsedButton";
var Eo = /* @__PURE__ */ ((e) => (e[e.Small = 14] = "Small", e[e.Medium = 16] = "Medium", e))(Eo || {}), z3 = /* @__PURE__ */ ((e) => (e.Success = "success", e.Processed = "processed", e.Error = "error", e.Executed = "executed", e.Pending = "pending", e.Expired = "expired", e))(z3 || {});
const B1 = {
  success: or,
  pending: nc,
  error: rr,
  expired: $d
}, gL = {
  success: "contentGreen",
  pending: "contentLightBlue",
  error: "contentRed",
  expired: "contentTertiary"
}, F1 = P.span.withConfig({
  displayName: "deploy-status__SvgIconWrapper",
  componentId: "sc-xiowcz-0"
})(({
  theme: e,
  status: t
}) => ({
  color: e.styleguideColors[gL[t]],
  marginRight: 8,
  display: "flex",
  alignItems: "center"
})), G3 = (e) => e && e?.status && e?.status !== "processed" && e?.status !== "executed" ? e?.status : e?.errorMessage ? "error" : "success", V1 = ({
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
  }, o = G3(e), i = e?.errorMessage || r[o];
  return t ? /* @__PURE__ */ A(G, { align: "center", children: [
    /* @__PURE__ */ u(F1, { status: o, children: /* @__PURE__ */ u(ge, { src: B1[o], size: n, role: "img", alt: `Transaction status: ${o} icon` }) }),
    /* @__PURE__ */ u(O, { size: 3, children: i })
  ] }) : /* @__PURE__ */ u(Ke, { scale: "xs", lineHeight: "xs", tooltipContent: i.toString(), children: /* @__PURE__ */ u(F1, { status: o, children: /* @__PURE__ */ u(ge, { src: B1[o], size: n, role: "img", alt: `Transaction status: ${o} icon` }) }) });
}, vL = P(G).withConfig({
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
})), yL = P(G).withConfig({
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
})), U3 = ({
  variation: e,
  ...t
}) => e === "default" ? /* @__PURE__ */ u(vL, { ...t }) : /* @__PURE__ */ u(yL, { ...t }), CL = 3;
var Io = /* @__PURE__ */ ((e) => (e.default = "default", e.gray = "gray", e))(Io || {});
const wL = (e) => {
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
}, bL = ({
  deploy: e,
  deployRawData: t,
  actionIdentificationHashes: n,
  actionComponents: r
}) => {
  const o = wL(e), i = (c) => {
    switch (c.type) {
      case 1:
        return /* @__PURE__ */ u(dL, { nftAction: c }, c.transform_idx);
      case 2:
        return /* @__PURE__ */ u(pL, { ftAction: c }, c.transform_idx);
      case 5:
        return /* @__PURE__ */ u(D3, { loading: !1, timeTransactionCurrencyRate: e.timeTransactionCurrencyRate, transfer: c, actionPoolAccountHash: n.auction_pool_account_hash, renderAsResultAction: !0 }, c.transfer_index);
      default:
        return null;
    }
  }, a = e.contractHash === n.associated_keys_contract_hash ? /* @__PURE__ */ u(F3, { deploy: e, deployRawData: t, renderAsResultAction: !0 }) : null, s = o.map((c) => i(c));
  return [a, ...s, ...r || []].filter(J2);
}, xL = ({
  deploy: e,
  actionIdentificationHashes: t,
  actionsArray: n,
  shouldCollapse: r
}) => {
  if (!r || n.length > 1) return !1;
  const o = e.contractPackage?.latest_version_contract_type_id || e.contractPackage?.contract_type_id;
  if (o === Ce.CustomCep18 || o === Ce.Cep18) {
    const l = e?.entryPoint?.name.toLowerCase() || "", d = e.ftActions && e.ftActions[0] ? J_[e.ftActions[0].ft_action_type_id].toLowerCase() : null;
    return l === d;
  }
  if (o === Ce.CEP78Nft || o === Ce.CEP47Nft || o === Ce.CustomCEP78Nft || o === Ce.CustomCEP47Nft || o === Ce.CEP95Nft) {
    const l = e?.entryPoint?.name || "", d = e.nftActions && e.nftActions[0] ? V_[e.nftActions[0].nft_action_id] : null;
    return l === d;
  }
  const s = P3(e.contractHash, e.entryPoint?.name, t?.native_transfer_contract_hash || ""), c = e.contractHash === t.associated_keys_contract_hash;
  return s || c;
}, _L = (e) => {
  const {
    deploy: t,
    actionIdentificationHashes: n,
    deployRawData: r,
    variation: o = "default",
    shouldCollapse: i = !1,
    actionComponents: a
  } = e, s = bL({
    deploy: t,
    deployRawData: r,
    actionComponents: a,
    actionIdentificationHashes: n
  }), [c, l] = he(i), d = () => {
    l(!c);
  }, f = xL({
    deploy: t,
    actionIdentificationHashes: n,
    actionsArray: s,
    shouldCollapse: i
  });
  ee(() => {
    f && l(!0);
  }, [f]);
  const h = f ? 0 : CL, p = s?.length <= 1 ? `View ${s?.length} result` : `View all ${s?.length} results`, g = s?.length <= 1 ? "Collapse result" : "Collapse results", m = (i || f) && s?.length > h;
  return /* @__PURE__ */ A(Ne, { children: [
    s?.length ? s.filter((v, x) => c ? x < h : !0).map((v, x) => /* @__PURE__ */ u(U3, { variation: o, children: v }, `actions-${x}`)) : null,
    m ? /* @__PURE__ */ u(Z3, { collapsedLabel: p, expandedLabel: g, onExpand: d, hasTopMargin: !1 }) : null
  ] });
}, $1 = (e) => {
  const {
    getAccountInfo: t,
    getContractPackageInfoByHash: n,
    getContractInfoByHash: r,
    csprLiveDomainPath: o,
    ...i
  } = e;
  return G3(e.deploy) === z3.Error ? null : e.loading ? /* @__PURE__ */ u(U3, { variation: e.variation, children: /* @__PURE__ */ u(O, { size: 3, children: /* @__PURE__ */ u(i2, {}) }) }) : e.deploy.transfers || e.deploy.nftActions || e.deploy.ftActions || e.deploy.contractHash === e.actionIdentificationHashes.associated_keys_contract_hash ? /* @__PURE__ */ u(H3, { getAccountInfo: t, getContractPackageInfoByHash: n, getContractInfoByHash: r, csprLiveDomainPath: o, children: /* @__PURE__ */ u(_L, { ...i }) }) : null;
}, W1 = ({
  lineHeight: e
}) => {
  const t = N2();
  return /* @__PURE__ */ u(Ke, { tooltipContent: "This WASM transaction ran the code from the identified smart contract.", children: /* @__PURE__ */ u(G, { gap: 3, align: "center", children: /* @__PURE__ */ u(M2, { lineHeight: e, label: "WASM", variation: t.styleguideColors.contentLightBlue }) }) });
}, LL = P(f3).withConfig({
  displayName: "activity-feed-item__StyledPageTile",
  componentId: "sc-y1jlk1-0"
})(() => ({
  marginBottom: 8,
  height: "auto"
})), j3 = P(Ne).withConfig({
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
})), SL = P(j3).withConfig({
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
})), ML = P(G).withConfig({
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
})), Z1 = P(G).withConfig({
  displayName: "activity-feed-item__WrappedContainer",
  componentId: "sc-y1jlk1-4"
})(({
  theme: e
}) => ({
  "> div": {
    flexWrap: "wrap"
  },
  flexWrap: "wrap"
})), EL = P(Ne).withConfig({
  displayName: "activity-feed-item__StyledFlexColumn",
  componentId: "sc-y1jlk1-5"
})(({
  theme: e
}) => e.withMedia({
  width: "100%"
})), z1 = () => {
  const e = N2();
  return /* @__PURE__ */ u(Ke, { tooltipContent: "Account that submitted and paid for this transaction. Account that authorized this transaction can be checked on Transaction Details page.", children: /* @__PURE__ */ u(G, { gap: 3, align: "center", children: /* @__PURE__ */ u(M2, { lineHeight: "xxs", label: "FACILITATOR", variation: e.styleguideColors.contentLightBlue }) }) });
}, IL = ({
  deploy: e,
  path: t
}) => /* @__PURE__ */ A(G, { itemsSpacing: 8, align: "center", children: [
  /* @__PURE__ */ u(O, { scale: "xs", lineHeight: "xs", size: 3, noWrap: !0, variation: "darkGray", children: "Block:" }),
  /* @__PURE__ */ u(O, { scale: "xs", lineHeight: "xs", size: 3, monotype: !0, children: e.blockHash == null ? "N/A" : /* @__PURE__ */ u(st, { href: t, "aria-description": "Link to block details", color: "primaryBlue", children: Rt(e.blockHeight ?? 0) }) }),
  /* @__PURE__ */ u(O, { scale: "xs", lineHeight: "xs", size: 3, noWrap: !0, children: "·" }),
  /* @__PURE__ */ u(O, { scale: "xs", lineHeight: "xs", size: 3, noWrap: !0, variation: "darkGray", children: Dc(e.timestamp) })
] }), XM = ({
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
    deployHash: c,
    paymentAmount: l,
    refundAmount: d,
    callerCsprName: f,
    entryPoint: h,
    contractPackage: p
  } = e, g = e.callerPublicKey || e.callerHash, m = r(g || s), v = f2(m?.account_info || m?.centralized_account_info), x = v && v?.logo, C = v?.name, y = m?.cspr_name || e.callerCsprName, w = To(g) ? "Public Key" : "Account hash", b = ln(l || "0").minus(d || "0").toString(), D = i_(p) && h?.name === "transfer_with_authorization", Z = /* @__PURE__ */ A(j3, { itemsSpacing: 12, children: [
    /* @__PURE__ */ A(ML, { children: [
      /* @__PURE__ */ A(G, { align: "center", children: [
        /* @__PURE__ */ u(V1, { deployResult: e, size: Eo.Small }),
        /* @__PURE__ */ u(Ke, { scale: "xs", lineHeight: "xs", tooltipContent: c, caption: "Transaction Hash", children: /* @__PURE__ */ u(O, { size: 3, scale: "sm", monotype: !0, children: /* @__PURE__ */ u(st, { href: `${a}/transaction/${e.deployHash}`, "aria-description": "Link to deploy details", color: "primaryBlue", children: Pt(c, He.TINY) }) }) })
      ] }),
      /* @__PURE__ */ A(G, { justify: "flex-end", itemsSpacing: 8, align: "baseline", children: [
        /* @__PURE__ */ u(Ke, { tooltipContent: lp(e.timestamp), children: /* @__PURE__ */ u(O, { scale: "xs", lineHeight: "xs", size: 3, noWrap: !0, variation: "darkGray", children: Dc(e.timestamp) }) }),
        /* @__PURE__ */ u(O, { scale: "xs", lineHeight: "xs", size: 3, noWrap: !0, children: "·" }),
        /* @__PURE__ */ u(O, { scale: "xs", lineHeight: "xs", size: 3, noWrap: !0, variation: "darkGray", children: "Block:" }),
        /* @__PURE__ */ u(O, { size: 3, monotype: !0, children: e.blockHash == null ? "N/A" : /* @__PURE__ */ u(st, { href: `${a}/block/${e.blockHash}`, "aria-description": "Link to block details", color: "primaryBlue", children: Rt(e.blockHeight ?? 0) }) }),
        /* @__PURE__ */ u(O, { scale: "xs", lineHeight: "xs", size: 3, noWrap: !0, children: "·" }),
        /* @__PURE__ */ A(G, { itemsSpacing: 4, align: "baseline", children: [
          /* @__PURE__ */ u(O, { scale: "xs", lineHeight: "xs", size: 3, variation: "darkGray", children: "Charge:" }),
          /* @__PURE__ */ u(O, { scale: "xs", lineHeight: "xs", size: 3, monotype: !0, noWrap: !0, children: /* @__PURE__ */ u(So, { motes: b, precisionCase: Fn.deployCost }) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ A(G, { itemsSpacing: 12, children: [
      x ? /* @__PURE__ */ u(_t, { src: x, loading: t, alt: "Account logo" }) : /* @__PURE__ */ u(_t, { hash: g || s, loading: t }),
      /* @__PURE__ */ A(EL, { itemsSpacing: 12, children: [
        /* @__PURE__ */ u(G, { justify: "space-between", children: /* @__PURE__ */ A(G, { itemsSpacing: 8, children: [
          /* @__PURE__ */ u(z2, { extendedLine: {
            title: y ?? void 0,
            caption: "CSPR.name"
          }, tooltipCaption: w, hash: g || s, children: /* @__PURE__ */ u(Ne, { children: /* @__PURE__ */ u(O, { lineHeight: "xs", size: 3, scale: "sm", monotype: !y, children: /* @__PURE__ */ u(st, { href: `${a}/account/${g}`, "aria-description": "Link to Account page", color: "primaryBlue", children: y || Pt(g, He.TINY) }) }) }) }),
          C ? /* @__PURE__ */ u(G, { children: /* @__PURE__ */ u(cr, { size: 5, children: /* @__PURE__ */ u(O, { size: 3, variation: "darkGray", noWrap: !0, children: C }) }) }) : null,
          D ? /* @__PURE__ */ u(z1, {}) : null
        ] }) }),
        /* @__PURE__ */ u(G, { children: /* @__PURE__ */ A(G, { itemsSpacing: 8, children: [
          tr(e.executionTypeId) && /* @__PURE__ */ u(W1, { lineHeight: "xxs" }),
          /* @__PURE__ */ u(O, { size: 3, scale: "sm", lineHeight: "xs", children: /* @__PURE__ */ u(Z1, { children: /* @__PURE__ */ u(O1, { deploy: e, loading: t, actionIdentificationHashes: n, getAccountInfo: r, getContractInfoByHash: i, getContractPackageInfoByHash: o, csprLiveDomainPath: a }) }) })
        ] }) }),
        /* @__PURE__ */ u($1, { deploy: e, loading: t, actionIdentificationHashes: n, variation: Io.gray, getAccountInfo: r, getContractPackageInfoByHash: o, csprLiveDomainPath: a, shouldCollapse: !0 })
      ] })
    ] })
  ] }), $ = /* @__PURE__ */ A(SL, { children: [
    /* @__PURE__ */ A(G, { justify: "space-between", children: [
      /* @__PURE__ */ A(G, { align: "center", children: [
        /* @__PURE__ */ u(V1, { deployResult: e, size: Eo.Small }),
        /* @__PURE__ */ u(Ke, { tooltipContent: c, scale: "xs", lineHeight: "xs", caption: "Transaction Hash", children: /* @__PURE__ */ u(O, { scale: "xs", lineHeight: "xs", size: 3, monotype: !0, children: /* @__PURE__ */ u(st, { href: `${a}/transaction/${e.deployHash}`, "aria-description": "Link to deploy details", color: "primaryBlue", children: Pt(c, He.TINY) }) }) })
      ] }),
      /* @__PURE__ */ A(G, { itemsSpacing: 4, align: "baseline", children: [
        /* @__PURE__ */ u(O, { scale: "xs", lineHeight: "xs", size: 3, variation: "darkGray", children: "Charge:" }),
        /* @__PURE__ */ u(O, { scale: "xs", lineHeight: "xs", size: 3, monotype: !0, noWrap: !0, children: /* @__PURE__ */ u(So, { motes: b, precisionCase: Fn.deployCost }) })
      ] })
    ] }),
    /* @__PURE__ */ A(Ne, { itemsSpacing: 12, children: [
      /* @__PURE__ */ A(G, { itemsSpacing: 4, align: "center", wrap: "wrap", children: [
        /* @__PURE__ */ u(Wn, { logo: x, name: C, hash: g || s, csprName: f || y || void 0, loading: t, navigateToPath: `${a}/account/${g || s}`, avatarSize: "small", hashFontSize: "sm", minifiedCopyNotification: !0 }),
        D ? /* @__PURE__ */ u(z1, {}) : null
      ] }),
      /* @__PURE__ */ A(G, { itemsSpacing: 8, children: [
        tr(e.executionTypeId) && /* @__PURE__ */ u(W1, { lineHeight: "xxs" }),
        /* @__PURE__ */ u(O, { size: 3, scale: "sm", lineHeight: "xs", children: /* @__PURE__ */ u(Z1, { children: /* @__PURE__ */ u(O1, { deploy: e, loading: t, actionIdentificationHashes: n, getAccountInfo: r, getContractInfoByHash: i, getContractPackageInfoByHash: o, csprLiveDomainPath: a }) }) })
      ] })
    ] }),
    /* @__PURE__ */ A(Ne, { itemsSpacing: 16, children: [
      /* @__PURE__ */ u(IL, { deploy: e, path: `${a}/block/${e.blockHash}` }),
      /* @__PURE__ */ u($1, { deploy: e, loading: t, variation: Io.gray, actionIdentificationHashes: n, getAccountInfo: r, getContractPackageInfoByHash: o, csprLiveDomainPath: a, shouldCollapse: !0 })
    ] })
  ] }), V = Qt([$, Z, Z, Z], [e, m]);
  return /* @__PURE__ */ u(LL, { children: V });
}, PL = P(f3).withConfig({
  displayName: "event-notification-banner__StyledPageTile",
  componentId: "sc-ezkqbd-0"
})(({
  theme: e
}) => e.withMedia({
  margin: "24px 0 0",
  padding: 0,
  maxWidth: e.maxWidth
})), kL = P(G).withConfig({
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
})), TL = P(G).withConfig({
  displayName: "event-notification-banner__TextContainer",
  componentId: "sc-ezkqbd-2"
})(({
  theme: e
}) => e.withMedia({
  flexWrap: "wrap"
})), HL = P(ge).withConfig({
  displayName: "event-notification-banner__StyledSvgIcon",
  componentId: "sc-ezkqbd-3"
})(({
  theme: e
}) => e.withMedia({
  path: {
    fill: e.styleguideColors.contentYellow
  }
})), DL = P(st).withConfig({
  displayName: "event-notification-banner__StyledLink",
  componentId: "sc-ezkqbd-4"
})(({
  theme: e,
  $withPageTile: t
}) => ({
  color: t ? e.styleguideColors.contentBlue : "#8FA6FF"
})), QM = ({
  text: e,
  linkText: t,
  linkSource: n,
  withPageTile: r
}) => {
  if (!e)
    return null;
  const o = /* @__PURE__ */ A(kL, { justify: "center", itemsSpacing: 8, withPageTile: r, children: [
    /* @__PURE__ */ u(HL, { src: jd, alt: "Event notification icon" }),
    /* @__PURE__ */ u(TL, { children: /* @__PURE__ */ A(O, { size: 3, children: [
      e,
      t && n && /* @__PURE__ */ A(pe, { children: [
        " ",
        /* @__PURE__ */ u(DL, { href: n, target: "_blank", rel: "noopener noreferrer", color: "inherit", $withPageTile: r, children: t })
      ] })
    ] }) })
  ] });
  return r ? /* @__PURE__ */ u(PL, { children: o }) : o;
}, AL = 320, NL = 1176, G1 = {
  minWidth: AL,
  maxWidth: NL,
  withMedia: Bw,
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
    fadeIn: U1(["0%{opacity:0;}100%{opacity:1;}"])
  }
}, JM = {
  dark: {
    ...G1,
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
    ...G1,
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
  xM as Accordion,
  SM as Account,
  TM as AccountInfoRow,
  d_ as AccountModel,
  XM as ActivityFeedItem,
  Wn as Address,
  jS as Alert,
  s4 as AlertStatus,
  R2 as ArrowDownIcon,
  $L as ArrowLeftIcon,
  r0 as ArrowRightIcon,
  Do as ArrowUpIcon,
  WL as ArrowWithTailIcon,
  tc as AuctionContractIcon,
  _t as Avatar,
  Er as BackgroundWrapper,
  M2 as Badge,
  ZL as BidContractIcon,
  O as BodyText,
  Yr as Breakpoints,
  n2 as Button,
  jb as CEP18Token,
  P_ as CLType,
  Ub as CSPR,
  Zb as CSPR_DECIMALS,
  sn as CaptionText,
  Nd as CheckIcon,
  vy as Checkbox,
  Od as CheckboxCheckedIcon,
  Rd as CheckboxCheckedInactiveIcon,
  nu as CheckboxFontSize,
  Bd as CheckboxIcon,
  Fd as CheckmarkIcon,
  oM as CircularIndicator,
  yy as CircularIndicatorTextSize,
  Cy as CircularIndicatorTextVariation,
  nc as ClockIcon,
  Vd as CloseIcon,
  kM as ConfirmationWindow,
  l1 as Container,
  Q2 as ContractIcon,
  h2 as ContractIdentifier,
  Ce as ContractTypeId,
  sr as Copy,
  tu as CopyHash,
  rc as CopyIcon,
  $d as CrossIcon,
  So as CsprAmount,
  BS as CsprClickIcon,
  OS as CsprClickLogoDarkIcon,
  FS as CsprCloudIcon,
  VS as CsprLiveFullIcon,
  $S as CsprLiveIcon,
  mt as CsprMarketEntryPoint,
  WS as CsprMarketIcon,
  ZS as CsprNameIcon,
  zS as CsprNftStudioIcon,
  GS as CsprWalletIcon,
  zL as CurrencyIcon,
  Tc as DEFAULT_AMOUNT_PRECISION,
  k2 as DEFAULT_PRECISION,
  GL as DarkModeIcon,
  Wd as DefiContractIcon,
  I2 as DeleteIcon,
  O1 as DeployActionRow,
  cL as DeployActionRowComponent,
  r_ as DeployEntryPointName,
  $1 as DeployResultRow,
  _L as DeployResultRowComponent,
  V1 as DeployStatus,
  Eo as DeployStatusSize,
  UL as DisconnectLinkIcon,
  jL as DiscordIcon,
  gx as DismissOrigin,
  KL as DocumentIcon,
  iM as Dropdown,
  MM as DropdownMenu,
  EM as DropdownMenuItem,
  qL as EmptyImageIcon,
  YL as Erc20AvatarIcon,
  rr as ErrorIcon,
  QM as EventNotificationBanner,
  n_ as ExecutionTypesMap,
  J_ as FTActionType,
  zt as FTActionTypeEnum,
  at as FTEntryPointType,
  KM as FTToken,
  op as FULL_PRECISION,
  Zd as FacebookIcon,
  Gw as FailedToFetch,
  XL as FileIcon,
  IS as FlagAzIcon,
  PS as FlagEnIcon,
  kS as FlagEsIcon,
  TS as FlagFrIcon,
  HS as FlagNlIcon,
  DS as FlagPlIcon,
  AS as FlagRuIcon,
  NS as FlagUaIcon,
  RS as FlagVtIcon,
  Ho as FlexBox,
  Ne as FlexColumn,
  G as FlexRow,
  c3 as FormField,
  Ji as FormFieldStatus,
  zd as GenericContractIcon,
  Gd as GithubIcon,
  QL as GlobeIcon,
  fp as HashFontSize,
  Ud as HashIcon,
  He as HashLength,
  lo as HashLink,
  Jx as HashType,
  JL as HeaderMenuIcon,
  sM as HeaderTabMenuItem,
  l3 as HeaderText,
  eS as HeartIcon,
  C4 as Identicon,
  jd as InfoColourIcon,
  qd as InfoIcon,
  Kd as InfoImportantIcon,
  d3 as Input,
  Qi as InputInteractionType,
  XC as InputRef,
  YC as InputValidationType,
  tS as KeyIcon,
  Yd as KeybaseIcon,
  cy as Label,
  K2 as LabelFontSize,
  nS as LightModeIcon,
  st as Link,
  rS as LinkIcon,
  Xd as LinkedinIcon,
  aS as LockIcon,
  iS as LockImageIcon,
  oS as LockImageSimpleIcon,
  sS as LockedIcon,
  qS as MINIMUM_SHOWING_BALANCE,
  zb as MOTES_PER_CSPR_RATE,
  cM as MainMenu,
  lM as MainMenuItem,
  US as MakeFullIcon,
  N_ as MapDeploy,
  ZM as MapPaginatedDeploys,
  W_ as MapTokenMetadataAsList,
  jM as MapTokensMetadataAsList,
  cS as MediaPlaceholderIcon,
  Qn as MediaQueries,
  Qd as MediumIcon,
  lS as MenuIcon,
  OM as ModalContentHeader,
  _3 as ModalHeader,
  q2 as ModalPosition,
  aM as MultiSelectDropdown,
  NM as MultilineTextRow,
  RM as MultiselectDropdown,
  GM as NFTActivityType,
  UM as NFTToken,
  zM as NFTTokenStandard,
  Sr as NamedKeyPrefix,
  uM as NavLink,
  LM as NavigationSettingsContainer,
  uS as NetworkIcon,
  R0 as NetworkMajorVersion,
  It as NftActivityTypeEnum,
  g2 as NftContractIcon,
  je as NftTokenEntryPoint,
  V_ as NftTypeToEntryPointMap,
  jw as OrderDirection,
  f3 as PageTile,
  dM as PageTileHeader,
  fM as PageTileTabsHeader,
  wM as PaginatedTable,
  Fw as Pagination,
  i1 as PaginationInput,
  kw as PaginationInputContainer,
  dS as PlusIcon,
  Fn as PrecisionCase,
  cb as ProductItemWrapper,
  IM as ProductsMenu,
  PM as ProductsMenuItem,
  h0 as ProgressColorsRange,
  DM as ProgressLine,
  hM as RadioButton,
  Jd as RedditIcon,
  fS as RefreshIcon,
  Io as ResultRowVariation,
  Hc as SMALL_PRECISION,
  hS as SandClockDarkIcon,
  pS as SandClockLightIcon,
  oc as SearchIcon,
  BM as SearchableDropdown,
  mS as SettingsIcon,
  gS as SortingDownIcon,
  vS as SortingUpIcon,
  z3 as Status,
  f1 as StyledBodyText,
  ww as StyledTableRow,
  U2 as SubtitleText,
  or as SuccessIcon,
  ge as SvgIcon,
  pM as SvgIconSocial,
  gM as TabContent,
  vM as TabMenu,
  mM as TabMenuContainer,
  yM as TabMenuItem,
  Sw as Table,
  mw as TableBody,
  xw as TableContainer,
  vw as TableData,
  CM as TableDataHeader,
  Uw as TableError,
  Cw as TableHead,
  $w as TableLoader,
  bw as TableRow,
  Xn as TableRowType,
  e4 as TelegramIcon,
  a2 as Text,
  HM as TextRow,
  ox as TextRowType,
  bM as Textarea,
  Lo as ThemeModeType,
  k3 as TokenAmount,
  fa as TokenContractIcon,
  F_ as TokenStandardEnum,
  Ke as Tooltip,
  Mt as TransactorHashType,
  cr as TruncateBox,
  t4 as TwitterIcon,
  n4 as Twitter_xIcon,
  yS as UaHeartIcon,
  CS as UnlockedIcon,
  wS as UserIcon,
  AM as UserInputWindow,
  bS as ValidatorStatusActiveIcon,
  xS as ValidatorStatusInactiveBidIcon,
  _S as ValidatorStatusTriesIcon,
  LS as ValidatorStatusWasIcon,
  SS as ValidatorStatusWillBeIcon,
  Kb as ValuesRow,
  MS as VerifiedIcon,
  e_ as WASM_DEPLOY,
  t_ as WASM_PROXY_DEPLOY,
  r4 as WarningIcon,
  mx as WarningMessage,
  W1 as WasmProxyBadge,
  o4 as WebsiteIcon,
  ES as WebsiteLinkIcon,
  i4 as WechatIcon,
  _M as WizardTile,
  a4 as YoutubeIcon,
  ta as currencyPrecisionByCase,
  f2 as deriveAccountInfo,
  WM as deriveHashListByKeysFromDeployArgsObject,
  $M as deriveHashListByKeysFromObject,
  Vn as deriveSplitDataFromNamedKeyValue,
  H_ as deriveUpdatedAssociatedKey,
  sp as formatBigNumbers,
  cp as formatCurrency,
  XS as formatDate,
  JS as formatDateShort,
  eM as formatDateWithMonthAndYear,
  QS as formatDateWithWeekday,
  nM as formatDeploysCount,
  Pt as formatHash,
  tM as formatISODateOnly,
  Rt as formatNumber,
  YS as formatPercentage,
  rM as formatRatesToCurrency,
  lp as formatTimestamp,
  Dc as formatTimestampAge,
  f_ as getAccountInfoLogo,
  h_ as getCentralizedAccountInfoLogo,
  G3 as getDeployStatus,
  T_ as getExecutionResultsFromDeployRawData,
  YM as getNamedKeyPrefix,
  D_ as getWasmProxyArguments,
  A_ as getWasmProxyArgumentsFromRawData,
  eL as hasNamedKeyPrefix,
  qM as hashPrefixRegEx,
  R1 as hashPrefixRegExpV2,
  VM as indexBy,
  rp as isBrowserSupportRelativeDateFormat,
  i_ as isContractTypeCep18,
  J2 as isNonNullable,
  FM as isODRAWasmProxyTransaction,
  R3 as isObject,
  KS as isSafariBrowser,
  P3 as isTransferDeploy,
  w4 as isValidAccountHash,
  tr as isWASMProxyTransaction,
  o_ as isWASMTransaction,
  Le as matchSize,
  ic as md5,
  Gb as motesToCEP18Token,
  M3 as motesToCSPR,
  p_ as prefixOnlyRegExp,
  nL as prepareFtActionMessageDataForDeployDetails,
  oL as prepareNftActionMessageDataForDeployDetails,
  co as shortenCsprName,
  hp as shortenString,
  JM as themeConfig,
  Ac as truncateCSPRName,
  __ as uniq,
  Hx as useClickAndTouchAway,
  d2 as useClickAway,
  dx as useEscapeKey,
  o3 as useGetInputInteractionType,
  Qt as useMatchMedia,
  Bw as withMedia
};
