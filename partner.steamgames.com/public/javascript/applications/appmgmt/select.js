/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import {
  At as e,
  an as t,
  cn as n,
  vt as r,
  z as i,
} from "./chunk~de7f2df91c.js";
import { Et as a, m as o, wt as s } from "./chunk~25a6634263.js";
import { o as c } from "./chunk~c0bc1e08f9.js";
import { lt as l } from "./chunk~31ad425656.js";
import { u } from "./chunk~bd90a5fce7.js";
import { t as d } from "./chunk~25a66342632.js";
import { n as f, r as p, t as m } from "./chunk~95681666c7.js";
import { a as h, n as g, o as _, t as v } from "./chunk~5f339e9a5f.js";
import { i as y, r as b } from "./chunk~a292304e38.js";
import { n as x } from "./chunk~a58194c5d9.js";
import {
  _ as S,
  a as ee,
  b as te,
  c as ne,
  d as C,
  f as re,
  g as w,
  h as T,
  i as E,
  l as ie,
  m as D,
  n as O,
  o as k,
  p as A,
  r as ae,
  s as oe,
  u as se,
  v as ce,
  x as le,
  y as ue,
} from "./chunk~ecf04667fe.js";
import { t as j } from "./chunk~0c46413ed4.js";
var M = n(e(), 1),
  N = r(),
  P = n(a(), 1),
  de = t({
    Color: () => F,
    HitSlop: () => L,
    "IconSize-1": () => fe,
    "IconSize-2": () => pe,
    "IconSize-3": () => me,
    "IconSize-4": () => he,
    "IconSize-5": () => ge,
    "IconSize-6": () => _e,
    "IconSize-7": () => ve,
    "IconSize-8": () => ye,
    "IconSize-9": () => be,
    IconSizeDefault: () => I,
    default: () => xe,
  }),
  F = `Py4CKUGbeYs-`,
  I = `CcnpuN34m4k-`,
  fe = `_42i2I16T4iU-`,
  pe = `ZMI1sXEbQLE-`,
  me = `CJFGcwfGWVs-`,
  he = `EK1eBcIytP0-`,
  ge = `UK-YwUaPj-w-`,
  _e = `dUpX0I6s3ls-`,
  ve = `_4e235KgOqgQ-`,
  ye = `MFsWRuG-oYE-`,
  be = `neq5gxHejKE-`,
  L = `f4EiHXJjIDM-`,
  xe = {
    Color: F,
    IconSizeDefault: I,
    "IconSize-1": `_42i2I16T4iU-`,
    "IconSize-2": `ZMI1sXEbQLE-`,
    "IconSize-3": `CJFGcwfGWVs-`,
    "IconSize-4": `EK1eBcIytP0-`,
    "IconSize-5": `UK-YwUaPj-w-`,
    "IconSize-6": `dUpX0I6s3ls-`,
    "IconSize-7": `_4e235KgOqgQ-`,
    "IconSize-8": `MFsWRuG-oYE-`,
    "IconSize-9": `neq5gxHejKE-`,
    HitSlop: L,
  };
function R(e) {
  return (0, N.jsx)(`svg`, { ...we(e) });
}
var Se = [
  ...g,
  { prop: `size`, responsive: !0, className: (e) => de[`IconSize-${e}`] },
  { prop: `color`, className: F, cssProperty: (e) => [`--icon-color`, Ce(e)] },
  {
    prop: `hitSlop`,
    className: L,
    cssProperty: (e) => [`--hit-slop-custom`, typeof e == `string` ? e : ``],
  },
  v.find(({ prop: e }) => e === `cursor`),
];
function Ce(e) {
  return !e || e[0] === `#` ? e : h(e);
}
function we(e) {
  let { viewBox: t, ...n } = e,
    r = { className: n.size ? void 0 : I, ...n };
  return (t && (r.viewBox = Te(t)), _(r, Se));
}
function Te(e) {
  if (e)
    return typeof e == `number`
      ? `0 0 ${e} ${e}`
      : typeof e == `string`
        ? e
        : `0 0 ${e.width} ${e.height}`;
}
function z(e) {
  return (0, N.jsx)(R, {
    ...e,
    viewBox: 12,
    children: (0, N.jsx)(`path`, {
      d: `M10.7068 2.46964L9.53012 1.29297L6.00012 4.81964L2.47012 1.29297L1.29346 2.46964L4.82012 5.99964L1.29346 9.52964L2.47012 10.7063L6.00012 7.17964L9.53012 10.7063L10.7068 9.52964L7.18012 5.99964L10.7068 2.46964Z`,
      fill: `currentColor`,
    }),
  });
}
var B = `_3jpwJsAoUYI-`,
  V = `_1ogKYNGwSuc-`,
  H = `bd8TgcyHNCM-`;
function Ee(e) {
  let { render: t, ...n } = e,
    r = i()
      ? (0, N.jsx)(p, {
          background: `greyneutral-6`,
          className: (0, P.default)(B, H),
        })
      : (0, N.jsx)(p, { radius: `sm`, background: `dull-8`, className: B });
  return j(t, r, { role: `listbox`, ...n });
}
function De(e) {
  let {
      selected: t,
      focused: n,
      label: r = null,
      render: a,
      disabled: o,
      ...s
    } = e,
    c = t ? `true` : `false`,
    l = n ? `true` : void 0,
    u = i()
      ? (0, N.jsx)(p, {
          focusable: !0,
          navProps: { noFocusRing: !0 },
          "data-selected": c,
          "data-focused": l,
          "aria-disabled": o,
          className: (0, P.default)(V, H),
          paddingY: `3`,
          paddingX: `4`,
        })
      : (0, N.jsx)(p, {
          focusable: !0,
          "data-selected": c,
          "data-focused": l,
          "aria-disabled": o,
          className: V,
          paddingY: `2`,
          paddingX: `3`,
        });
  return j(
    a,
    u,
    { role: `option`, ...s },
    { selected: t, focused: n, disabled: o },
  );
}
var U = Object.assign(Ee, { Option: De });
(0, M.createContext)(null);
function Oe(e, t, n) {
  let { onOpenChange: r, placement: i } = e,
    a = n === `anchor`;
  return ne({
    open: t,
    onOpenChange: r,
    middleware: a ? ke(e) : [],
    whileElementsMounted: a ? te : void 0,
    placement: i && typeof i == `object` ? i.initial : i,
    strategy: `fixed`,
    platform: {
      ...le,
      getOffsetParent: (e) => e?.ownerDocument?.defaultView ?? window,
    },
  });
}
function ke(e) {
  let { gutter: t = 0, placement: n } = e,
    r = [],
    i = n && typeof n == `object`;
  return (
    i && n.offset
      ? r.push(S(n.offset))
      : (i && n.offset !== void 0) || r.push(S(2)),
    i && n.flip ? r.push(w(n.flip)) : (i && n.flip !== void 0) || r.push(w()),
    i && n.shift
      ? r.push(ce(n.shift))
      : (i && n.shift !== void 0) || r.push(ce()),
    r.push(
      ue({
        apply: (n) => {
          let { rects: r, elements: i, availableHeight: a } = n,
            o = {
              boxSizing: `border-box`,
              zIndex: `1`,
              "-webkit-app-region": `no-drag`,
            };
          switch ((e.scroll && (o.overflowY = `auto`), e.width)) {
            case `target`:
              o.width = `${r.reference.width}px`;
              break;
            case `content`:
              o.width = `${r.floating.width}px`;
              break;
            case `dropdown`: {
              let e = r.reference.width;
              (r.floating.width > e && e < 200 && (e = r.floating.width),
                (o.width = `${e}px`));
            }
          }
          typeof e.width == `function` &&
            (o.width = e.width({
              unContentWidth: r.floating.width,
              unTargetWidth: r.reference.width,
            }));
          let s = typeof t == `number` ? `${t}px` : `var(--spacing-${t})`;
          ((o.maxHeight =
            typeof e.maxHeight == `function`
              ? e.maxHeight({ unAvailableHeight: a, gutter: s })
              : typeof e.maxHeight == `number`
                ? `min( calc( ${a}px - ${s} ), ${e.maxHeight}px )`
                : typeof t == `number`
                  ? `${a - t}px`
                  : `calc( ${a}px - var(--spacing-${t}) )`),
            Object.assign(i.floating.style, o),
            i.floating.style.setProperty(`--popover-max-height`, o.maxHeight));
        },
      }),
    ),
    r
  );
}
var W = (0, M.createContext)(null);
function Ae(e) {
  let { children: t, state: n } = e;
  return (0, N.jsx)(W.Provider, { value: n, children: t });
}
function je(e) {
  let { children: t } = e,
    n = M.Children.only(t),
    r = (0, M.useContext)(W),
    i = A([r?.floating.refs.setReference, n?.props.ref]);
  if (!n) return null;
  if (!r)
    return (
      console.error(
        `<PopoverListAnchor> must be a child of <PopoverListRoot>.`,
      ),
      null
    );
  let { ref: a, ...o } = n.props;
  return (0, M.cloneElement)(n, { ref: i, ...r.getReferenceProps(o) });
}
function Me(e) {
  let { children: t, render: n, ref: r, label: i } = e,
    a = (0, M.useContext)(W),
    o = A([r, a?.floating.refs.setFloating]);
  return a
    ? a.open
      ? (0, N.jsx)(Ne, {
          state: a,
          children: (0, N.jsx)(O, {
            presentation: a.presentation,
            sizing: a.sizing,
            floatingRef: o,
            floatingProps: a.getFloatingProps(),
            floatingStyles: a.floating.floatingStyles,
            referenceElement: a.floating.elements.domReference,
            label: i,
            children: (0, N.jsx)(U, {
              render: n,
              children: (0, N.jsx)(ee, {
                elementsRef: a.elementsRef,
                labelsRef: a.labelsRef,
                children: t,
              }),
            }),
          }),
        })
      : null
    : (console.error(
        `<PopoverListPositioner> must be a child of <PopoverListRoot>.`,
      ),
      null);
}
function Ne(e) {
  return i() ? (0, N.jsx)(Pe, { ...e }) : (0, N.jsx)(Fe, { ...e });
}
function Pe(e) {
  let { state: t, children: n } = e,
    r = () => t.floating.context.onOpenChange(!1),
    i = M.useRef(void 0);
  return (
    u(i, !0, !0),
    (0, N.jsx)(o, {
      navID: `PopoverList`,
      onCancelButton: r,
      modal: !0,
      navTreeRef: i,
      children: n,
    })
  );
}
function Fe(e) {
  let { state: t, children: n } = e;
  return (0, N.jsx)(E, {
    context: t.floating.context,
    initialFocus: t.initialFocus,
    returnFocus: !1,
    children: n,
  });
}
function Ie(e) {
  let {
      children: t,
      label: n,
      selected: r,
      onSelect: i,
      ref: a,
      disabled: o,
      ...s
    } = e,
    c = (0, M.useContext)(W),
    { ref: l, index: u } = C({ label: n }),
    d = A([a, l]);
  if (!c)
    return (
      console.error(`<PopoverListItem> must be a child of <PopoverListRoot>.`),
      null
    );
  let f = u === c.activeIndex,
    p = u === c.selectedIndex || !!r;
  return (0, N.jsx)(U.Option, {
    ref: d,
    selected: p,
    focused: f,
    role: `option`,
    tabIndex: 0,
    ...c.getItemProps({
      onClick: o ? void 0 : i,
      onKeyDown: (e) => {
        !o &&
          (e.key === `Enter` || (e.key === ` ` && !c.typingRef.current)) &&
          (i(e), e.preventDefault(), e.stopPropagation());
      },
      active: f,
      selected: p,
      disabled: o,
      ...s,
    }),
    children: t,
  });
}
function Le(e) {
  let {
      open: t,
      activeIndex: n,
      setActiveIndex: r,
      selectedIndex: i,
      setSelectedIndex: a,
      interactions: o = {},
      role: s,
      width: c,
      maxHeight: l,
      gutter: u,
      scroll: d,
    } = e,
    f = t,
    p = ae(e.presentation),
    m = Oe(e, f, p),
    h = k(m.context, { enabled: !!o.click }),
    g = ie(m.context, { enabled: !!o.focus }),
    _ = oe(m.context),
    v = (0, M.useRef)([]),
    y = re(m.context, {
      listRef: v,
      activeIndex: n,
      selectedIndex: i,
      onNavigate: r,
      virtual: !!o.virtualItemFocus,
      loop: !0,
      focusItemOnOpen: !1,
    }),
    b = (0, M.useRef)([]),
    x = (0, M.useRef)(!1),
    S = T(m.context, {
      enabled: !!o.typeahead,
      listRef: b,
      activeIndex: n,
      selectedIndex: i,
      onMatch: f ? r : a,
      onTypingChange: (e) => (x.current = e),
    }),
    ee = D(m.context, { role: s }),
    {
      getFloatingProps: te,
      getReferenceProps: ne,
      getItemProps: C,
    } = se([ee, h, g, _, y, S]);
  return {
    floating: m,
    getFloatingProps: te,
    getReferenceProps: ne,
    getItemProps: C,
    open: f,
    activeIndex: n,
    selectedIndex: i,
    setSelectedIndex: a,
    elementsRef: v,
    labelsRef: b,
    typingRef: x,
    initialFocus: o.virtualItemFocus ? -1 : void 0,
    presentation: p,
    sizing: { width: c, maxHeight: l, gutter: u, scroll: d },
  };
}
var G = { Root: Ae, Anchor: je, Positioner: Me, Item: Ie },
  Re = t({
    Clickable: () => Xe,
    ControlBox: () => q,
    Disabled: () => Ze,
    Focusable: () => Ue,
    Hoverable: () => Ye,
    SimpleFocus: () => K,
    "Size-1": () => Qe,
    "Size-2": () => $e,
    "Size-3": () => Be,
    "Variant-bare": () => Je,
    "Variant-basic": () => ze,
    "Variant-dim": () => Ke,
    "Variant-highlight": () => qe,
    "Variant-inset": () => Ve,
    "Variant-inset-focus": () => He,
    "Variant-inset-glass": () => We,
    "Variant-underline": () => Ge,
    default: () => et,
  }),
  ze = `WvP1Y18EUvo-`,
  Be = `jwWjaxXPsDM-`,
  K = `v-iPLczD4mw-`,
  Ve = `cD3sooLYRIw-`,
  He = `D6wVVV-X5y0-`,
  Ue = `DNP-2w2VuQY-`,
  We = `_9bvc1oT8XTs-`,
  Ge = `_5saG3OpKKtQ-`,
  Ke = `cnHW45U8yJQ-`,
  qe = `rVesyBhAePM-`,
  Je = `k9-hKA0sTXo-`,
  q = `SPBgilcrPoU-`,
  Ye = `CUrvQemWr-k-`,
  Xe = `ab1HL9HJUk8-`,
  Ze = `Ln--Xddyrmk-`,
  Qe = `tV5yUd0n1-I-`,
  $e = `_0OUc2St8owc-`,
  et = {
    "Variant-basic": `WvP1Y18EUvo-`,
    "Size-3": `jwWjaxXPsDM-`,
    SimpleFocus: K,
    "Variant-inset": `cD3sooLYRIw-`,
    "Variant-inset-focus": `D6wVVV-X5y0-`,
    Focusable: Ue,
    "Variant-inset-glass": `_9bvc1oT8XTs-`,
    "Variant-underline": `_5saG3OpKKtQ-`,
    "Variant-dim": `cnHW45U8yJQ-`,
    "Variant-highlight": `rVesyBhAePM-`,
    "Variant-bare": `k9-hKA0sTXo-`,
    ControlBox: q,
    Hoverable: Ye,
    Clickable: Xe,
    Disabled: Ze,
    "Size-1": `tV5yUd0n1-I-`,
    "Size-2": `_0OUc2St8owc-`,
  };
function tt(e) {
  let {
      children: t,
      beforeContent: n,
      afterContent: r,
      hasValue: a,
      className: o,
      navProps: s,
      ...c
    } = e,
    l = i() && c.focusable !== !1,
    u = l ? m() : K,
    d = nt({ ...c, className: (0, P.default)(o, u) });
  return (0, N.jsxs)(f, {
    navProps: l ? { ...s, noFocusRing: !0 } : s,
    ...d,
    align: `center`,
    "data-has-value": !!a,
    minWidth: `0`,
    children: [
      n && (0, N.jsx)(f, { paddingRight: `2`, children: n }),
      (0, N.jsx)(p, { flexGrow: `1`, minWidth: `0`, children: t }),
      r && (0, N.jsx)(f, { paddingLeft: `2`, children: r }),
    ],
  });
}
function nt(e) {
  let {
      variant: t = `basic`,
      size: n,
      radius: r,
      focusable: i = !0,
      hoverable: a = !0,
      clickable: o = !0,
      disabled: s,
      className: c,
      status: l,
      color: u,
      ...d
    } = e,
    f = b(n),
    p = t === `underline` ? `none` : r;
  return _(
    {
      ...d,
      radius: p,
      "data-status": l,
      "data-dull-color": u && u !== `dull` ? u : void 0,
      className: (0, P.default)(
        q,
        i && !s && `DNP-2w2VuQY-`,
        a && !s && `CUrvQemWr-k-`,
        o && !s && `ab1HL9HJUk8-`,
        s && `Ln--Xddyrmk-`,
        Re[`Variant-${t}`],
        Re[`Size-${f}`],
        c,
      ),
    },
    v,
  );
}
var rt = {
  up: `rotate( 180, 10, 10 )`,
  left: `rotate( 90, 10, 10 )`,
  right: `rotate( 270, 10, 10 )`,
};
function it(e) {
  let { direction: t = `down` } = e,
    n = rt[t];
  return (0, N.jsx)(R, {
    ...e,
    viewBox: 20,
    children: (0, N.jsx)(`path`, {
      transform: n,
      d: `M5.14541 6.89977L10.0063 12.2027L14.8671 6.89977C15.3557 6.36674 16.145 6.36674 16.6336 6.89977C17.1221 7.4328 17.1221 8.29385 16.6336 8.82688L10.8832 15.1002C10.3946 15.6333 9.60537 15.6333 9.11678 15.1002L3.36644 8.82688C2.87785 8.29385 2.87785 7.4328 3.36644 6.89977C3.85503 6.38041 4.65682 6.36674 5.14541 6.89977Z`,
      fill: `currentColor`,
    }),
  });
}
function at(e) {
  return (0, N.jsx)(R, {
    ...e,
    viewBox: 16,
    children: (0, N.jsx)(`path`, {
      d: `M13.8182 1.94629L5.77816 9.98184L2.40483 6.61296L0.835938 8.18184L5.77816 13.1285L15.387 3.51518L13.8182 1.94629Z`,
      fill: `currentColor`,
    }),
  });
}
var ot = t({
    Checkbox: () => Y,
    Disabled: () => ut,
    Icon: () => dt,
    Root: () => J,
    "Variant-dark": () => ct,
    "Variant-light": () => st,
    "Variant-outline": () => lt,
    default: () => ft,
  }),
  J = `rSf9Bk02W2U-`,
  st = `cOnQpHU2Y6g-`,
  ct = `nF9VRIidlqs-`,
  lt = `UmL2HbEtBt4-`,
  ut = `W-krBS4he0U-`,
  Y = `iOKN2zGTVXQ-`,
  dt = `JYjG3daoLWk-`,
  ft = {
    Root: J,
    "Variant-light": `cOnQpHU2Y6g-`,
    "Variant-dark": `nF9VRIidlqs-`,
    "Variant-outline": `UmL2HbEtBt4-`,
    Disabled: ut,
    Checkbox: Y,
    Icon: dt,
  };
function pt(e) {
  let {
      checked: t,
      onChange: n,
      disabled: r,
      children: i,
      ref: a,
      variant: o,
      color: s,
      align: c = `center`,
      icon: l,
      ...u
    } = e,
    d = t === `indeterminate`,
    p = l ?? (d ? ht : at),
    m = () => {
      r || (n && n(d ? !0 : !t));
    },
    h = (e) => {
      r || (e.key === ` ` && (m(), e.preventDefault(), e.stopPropagation()));
    },
    g = y(`Checkbox`, o);
  return (0, N.jsxs)(f, {
    align: c,
    ref: a,
    role: `checkbox`,
    "aria-checked": d ? `mixed` : t,
    "data-state": mt(t),
    className: (0, P.default)(J, ot[`Variant-${g}`], r && `W-krBS4he0U-`),
    onClick: m,
    tabIndex: 0,
    onKeyDown: h,
    cursor: `default`,
    "aria-disabled": r,
    "data-accent-color": s,
    ...u,
    children: [
      (0, N.jsx)(`div`, {
        className: Y,
        children: t && (0, N.jsx)(p, { className: `JYjG3daoLWk-` }),
      }),
      i,
    ],
  });
}
function mt(e) {
  return e === `indeterminate` ? e : e ? `checked` : `unchecked`;
}
function ht(e) {
  return (0, N.jsx)(`svg`, {
    viewBox: `0 0 16 16`,
    fill: `none`,
    xmlns: `http://www.w3.org/2000/svg`,
    children: (0, N.jsx)(`path`, {
      d: `M14.6663 7.11133H1.33301V9.33355H14.6663V7.11133Z`,
      fill: `currentColor`,
    }),
  });
}
var X = {};
((X.arabic = () =>
  l(() => import(`./chunk~771cf66f24.js`), [], import.meta.url)),
  (X.brazilian = () =>
    l(() => import(`./chunk~1330e2f002.js`), [], import.meta.url)),
  (X.bulgarian = () =>
    l(() => import(`./chunk~49231d77ec.js`), [], import.meta.url)),
  (X.czech = () =>
    l(() => import(`./chunk~44db72c5a4.js`), [], import.meta.url)),
  (X.danish = () =>
    l(() => import(`./chunk~2777feae50.js`), [], import.meta.url)),
  (X.dutch = () =>
    l(() => import(`./chunk~2e10adb49e.js`), [], import.meta.url)),
  (X.english = () =>
    l(() => import(`./chunk~df81c6c5fc.js`), [], import.meta.url)),
  (X.finnish = () =>
    l(() => import(`./chunk~45ecfc97ea.js`), [], import.meta.url)),
  (X.french = () =>
    l(() => import(`./chunk~59ec2dd130.js`), [], import.meta.url)),
  (X.german = () =>
    l(() => import(`./chunk~89428c5240.js`), [], import.meta.url)),
  (X.greek = () =>
    l(() => import(`./chunk~21c9ff9591.js`), [], import.meta.url)),
  (X.hungarian = () =>
    l(() => import(`./chunk~14d758cb29.js`), [], import.meta.url)),
  (X.indonesian = () =>
    l(() => import(`./chunk~d48f37f295.js`), [], import.meta.url)),
  (X.italian = () =>
    l(() => import(`./chunk~5dfbf4d6cd.js`), [], import.meta.url)),
  (X.japanese = () =>
    l(() => import(`./chunk~4339dde4bc.js`), [], import.meta.url)),
  (X.koreana = () =>
    l(() => import(`./chunk~2c0a4e6b9e.js`), [], import.meta.url)),
  (X.latam = () =>
    l(() => import(`./chunk~846c762b61.js`), [], import.meta.url)),
  (X.malay = () =>
    l(() => import(`./chunk~273d0a3c6d.js`), [], import.meta.url)),
  (X.norwegian = () =>
    l(() => import(`./chunk~b98fc44e6c.js`), [], import.meta.url)),
  (X.polish = () =>
    l(() => import(`./chunk~ce234124b9.js`), [], import.meta.url)),
  (X.portuguese = () =>
    l(() => import(`./chunk~e51df7f1a8.js`), [], import.meta.url)),
  (X.romanian = () =>
    l(() => import(`./chunk~01c42398bb.js`), [], import.meta.url)),
  (X.russian = () =>
    l(() => import(`./chunk~e1be9be6db.js`), [], import.meta.url)),
  (X.sc_schinese = () =>
    l(() => import(`./chunk~79314b6b7e.js`), [], import.meta.url)),
  (X.schinese = () =>
    l(() => import(`./chunk~942a8cfb44.js`), [], import.meta.url)),
  (X.spanish = () =>
    l(() => import(`./chunk~78512764a7.js`), [], import.meta.url)),
  (X.swedish = () =>
    l(() => import(`./chunk~63cd4ce11c.js`), [], import.meta.url)),
  (X.tchinese = () =>
    l(() => import(`./chunk~50ba23d991.js`), [], import.meta.url)),
  (X.thai = () =>
    l(() => import(`./chunk~809fd3f292.js`), [], import.meta.url)),
  (X.turkish = () =>
    l(() => import(`./chunk~d56ce600a7.js`), [], import.meta.url)),
  (X.ukrainian = () =>
    l(() => import(`./chunk~0c06f02b2f.js`), [], import.meta.url)),
  (X.vietnamese = () =>
    l(() => import(`./chunk~b7b0d5907a.js`), [], import.meta.url)));
async function gt(e) {
  if (X[e]) return await X[e]();
}
var _t = c(gt);
function vt(e) {
  let {
      children: t,
      state: n,
      placement: r = `bottom-end`,
      popoverWidth: i = `dropdown`,
      popoverMaxHeight: a,
      popoverPresentation: o,
      popoverLabel: s,
      ...c
    } = e,
    [l, u] = (0, M.useState)(null),
    [d, f] = (0, M.useState)(null),
    p = (0, M.useMemo)(
      () =>
        n.rgOptions.findIndex((e) =>
          n.multiselect ? n.selectedValue.includes(e) : e === n.selectedValue,
        ),
      [n.selectedValue, n.rgOptions, n.multiselect],
    ),
    m = (0, M.useRef)(null),
    h = {
      ...n,
      ...c,
      focusedValue: l,
      onFocusChange: u,
      refPopover: m,
      popoverLabel: s,
      setOpen: (e) => {
        (e && u(n.multiselect ? n.selectedValue[0] : n.selectedValue),
          n.setOpen(e));
      },
      focusedIndex: d,
      onFocusedIndexChange: f,
    },
    g = Le({
      open: n.bOpen,
      onOpenChange: n.setOpen,
      width: i,
      maxHeight: a,
      placement: r,
      presentation: o,
      selectedIndex: p,
      setSelectedIndex: (e) => n.onItemSelectionChange(n.rgOptions[e]),
      activeIndex: d,
      setActiveIndex: f,
      gutter: `4`,
      interactions: { click: !0, typeahead: !0 },
      role: `select`,
      scroll: !0,
    });
  return (0, N.jsx)(Mt.Provider, {
    value: h,
    children: (0, N.jsx)(G.Root, { state: g, children: t }),
  });
}
function yt(e) {
  let { refPopover: t, popoverLabel: n } = $(`<Select.Options>`);
  return (0, N.jsx)(G.Positioner, { ref: t, label: n, children: e.children });
}
function bt(e) {
  let { value: t, children: n, disabled: r, ...i } = e,
    {
      onItemSelectionChange: a,
      multiselect: o,
      selectedValue: s,
      maxSelected: c,
    } = $(`<Select.Option>`),
    l = typeof t == `string` ? t : void 0,
    u = !1,
    d = !1;
  o
    ? ((u = Array.isArray(s) && s.includes(t)),
      (d = !!c && Array.isArray(s) && s.length >= c))
    : (u = t === s);
  let p = r || (d && !u);
  return (0, N.jsxs)(G.Item, {
    label: l,
    onSelect: () => a(t),
    selected: u,
    disabled: p,
    ...i,
    children: [
      o &&
        (0, N.jsxs)(f, {
          gap: `2`,
          align: `center`,
          children: [(0, N.jsx)(pt, { checked: u, variant: `dark` }), n],
        }),
      !o && n,
    ],
  });
}
function xt(e) {
  let { children: t, render: n } = e,
    {
      bOpen: r,
      setOpen: i,
      selectedValue: a,
      variant: o,
      size: c,
      radius: l,
      status: u,
      color: d,
      rgOptions: f,
      multiselect: p,
      onClear: m,
      focusedValue: h,
      onFocusChange: g,
      onSelectionChange: _,
      clearable: v,
      focusedIndex: b,
      onItemSelectionChange: x,
      onFocusedIndexChange: S,
      refPopover: ee,
      popoverLabel: te,
      placeholder: ne,
      maxSelected: C,
      ...re
    } = $(`<SelectTrigger>`),
    w = { tabIndex: 0, role: `combobox`, onClick: () => i(!r), children: t },
    T = p ? Array.isArray(a) && a.length > 0 : a != null,
    E = T && v,
    ie = E
      ? (0, N.jsx)(z, { onClick: m, cursor: `pointer`, hitSlop: !0 })
      : (0, N.jsx)(it, {}),
    D = E
      ? {
          onSecondaryButton: m,
          actionDescriptionMap: { [s.SECONDARY]: _t.Localize(`#Clear`) },
        }
      : void 0,
    O = y(`Select`, o),
    k = (0, N.jsx)(tt, {
      afterContent: ie,
      variant: O,
      size: c,
      radius: l,
      status: u,
      color: d,
      hasValue: T,
      tabIndex: 0,
      cursor: `pointer`,
      navProps: D,
      ...re,
    }),
    A = j(n, k, w, void 0);
  return (0, N.jsx)(G.Anchor, { children: A });
}
function St(e) {
  return (0, N.jsx)(x, {
    weight: `medium`,
    truncate: !0,
    contrast: `title`,
    ...e,
  });
}
function Ct(e) {
  return (0, N.jsx)(x, { contrast: `description`, truncate: !0, ...e });
}
function wt(e) {
  return Tt(e, !1);
}
function Tt(e, t) {
  let { onSelectionChange: n, selectedValue: r, ...i } = e,
    [a, o] = (0, M.useState)(!1),
    s = (0, M.useCallback)(
      (e) => {
        (n(e), t || o(!1));
      },
      [n, t],
    ),
    c = (0, M.useCallback)(
      (e) => {
        (s(t ? [] : null), e?.stopPropagation(), e?.preventDefault());
      },
      [s, t],
    );
  return {
    onSelectionChange: s,
    onItemSelectionChange: (0, M.useCallback)(
      (e) => {
        if (!t) s(e);
        else {
          let t = r,
            n = t.indexOf(e);
          if (n === -1) s(t.concat(e));
          else return s(t.slice(0, n).concat(t.slice(n + 1)));
        }
      },
      [s, r, t],
    ),
    onClear: c,
    bOpen: a,
    setOpen: o,
    multiselect: t,
    selectedValue: r,
    ...i,
  };
}
var Et = {
  Root: vt,
  Option: bt,
  Options: yt,
  Trigger: xt,
  Value: St,
  Placeholder: Ct,
};
function Dt(e) {
  return typeof e == `string`
    ? e
    : typeof e == `number`
      ? e.toString()
      : (console.error(
          `Could not use default option labeler on Select option value. Custom labeler requried`,
          e,
        ),
        ``);
}
function Ot(e) {
  let {
      selectedValue: t,
      onSelectionChange: n,
      options: r,
      placeholder: i,
      getOptionLabel: a = Dt,
      ...o
    } = e,
    s = wt({
      onSelectionChange: n,
      selectedValue: t,
      rgOptions: r,
      placeholder: i,
    }),
    c = t != null,
    l = c ? a(t) : ``;
  return (0, N.jsxs)(Z.Root, {
    state: s,
    ...o,
    children: [
      (0, N.jsxs)(Z.Trigger, {
        children: [
          c && (0, N.jsx)(Z.Value, { children: l }),
          !c && (0, N.jsx)(Z.Placeholder, { children: i }),
        ],
      }),
      (0, N.jsx)(Z.Options, {
        children: s.rgOptions.map((e, t) =>
          (0, N.jsx)(Z.Option, { value: e, children: a(e) }, t),
        ),
      }),
    ],
  });
}
var Z = Object.assign(Ot, Et);
function kt(e) {
  return Tt(e, !0);
}
var At = Et;
function jt(e) {
  let {
      selectedValue: t,
      onSelectionChange: n,
      options: r,
      placeholder: i,
      getOptionLabel: a = Dt,
      maxSelected: o,
      ...s
    } = e,
    c = kt({
      onSelectionChange: n,
      selectedValue: t,
      rgOptions: r,
      placeholder: i,
      maxSelected: o,
    }),
    l = Array.isArray(t) && t.length > 0,
    u = ``;
  if (l) {
    let e = t.map((e) => a(e));
    u =
      `ListFormat` in Intl
        ? new Intl.ListFormat(d().strISOCode).format(e)
        : e.join(`, `);
  }
  return (0, N.jsxs)(Q.Root, {
    state: c,
    ...s,
    children: [
      (0, N.jsxs)(Q.Trigger, {
        children: [
          l && (0, N.jsx)(Q.Value, { children: u }),
          !l && (0, N.jsx)(Q.Placeholder, { children: i }),
        ],
      }),
      (0, N.jsx)(Q.Options, {
        children: c.rgOptions.map((e, t) =>
          (0, N.jsx)(Q.Option, { value: e, children: a(e) }, t),
        ),
      }),
    ],
  });
}
var Q = Object.assign(jt, At),
  Mt = (0, M.createContext)(null);
function $(e) {
  let t = (0, M.useContext)(Mt);
  return (t || console.error(`${e} must be used within a <Select>!`), t);
}
export {
  pt as a,
  tt as c,
  Le as d,
  z as f,
  _t as i,
  nt as l,
  Z as n,
  at as o,
  wt as r,
  it as s,
  Q as t,
  G as u,
};
