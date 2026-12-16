/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import {
  At as t,
  Ft as n,
  It as r,
  Ot as i,
  U as a,
  c as o,
  ct as s,
  dt as c,
  et as l,
  kt as u,
  l as d,
  z as f,
} from "./chunk~01cfc309bf.js";
import {
  A as p,
  Bn as m,
  Dn as h,
  En as g,
  Fn as _,
  Jt as v,
  K as y,
  Ln as b,
  Rn as x,
  S,
  Sn as C,
  Un as ee,
  Wn as te,
  Wt as ne,
  Xt as re,
  b as ie,
  jn as ae,
  ln as w,
  rn as oe,
  un as se,
  wn as ce,
  x as le,
  y as ue,
} from "./chunk~6b8ddcaac8.js";
import {
  B as de,
  U as fe,
  at as T,
  it as pe,
  m as me,
  rt as E,
  v as he,
  w as ge,
} from "./chunk~f57d770d64.js";
import {
  H as _e,
  J as ve,
  Q as ye,
  U as be,
  W as xe,
  X as Se,
  Y as Ce,
  Z as we,
  a as Te,
  c as Ee,
  d as De,
  f as Oe,
  ft as ke,
  g as Ae,
  gt as je,
  h as Me,
  i as Ne,
  k as Pe,
  l as Fe,
  mt as Ie,
  n as Le,
  o as Re,
  q as ze,
  r as Be,
  s as Ve,
  t as He,
  u as D,
} from "./chunk~3135e25ddf.js";
import { c as Ue, i as We } from "./chunk~4eed35ad1f.js";
import { o as Ge } from "./chunk~7b4b9eb713.js";
import { t as Ke } from "./chunk~f0141d9521.js";
import { Bt as qe, a as Je, yt as Ye } from "./chunk~cf3721cc1c.js";
import { n as Xe } from "./chunk~16aefcf65f.js";
import "./chunk~8681f5c764.js";
import { i as Ze } from "./chunk~2f085f1384.js";
import { a as Qe, o as $e } from "./chunk~af36c62e9f.js";
import { t as O } from "./chunk~eefd71512b.js";
import {
  E as et,
  M as tt,
  N as nt,
  f as k,
  n as rt,
  p as it,
  t as at,
  u as ot,
  v as st,
  y as ct,
} from "./chunk~2f8c67b4de.js";
import { n as lt, r as ut, t as dt } from "./chunk~91ae5e1167.js";
import { o as ft, s as pt } from "./chunk~95ecbf576c.js";
import { a as mt } from "./chunk~5a091db425.js";
import { n as ht, r as gt } from "./chunk~e70aabe4d7.js";
import { n as _t, t as vt } from "./chunk~710e3cfd2f.js";
import { O as yt } from "./chunk~b8ca037aae.js";
import { r as bt } from "./chunk~a243b6a34b.js";
import {
  a as xt,
  c as St,
  f as Ct,
  h as wt,
  i as Tt,
  l as Et,
  m as Dt,
  n as Ot,
  p as A,
  r as kt,
  s as At,
  u as jt,
} from "./chunk~0be5d7b286.js";
import { a as Mt, n as Nt } from "./chunk~a7c5e71e12.js";
import { n as Pt } from "./chunk~da10f84ec7.js";
import { t as Ft } from "./chunk~e60a8972cb.js";
import { n as It } from "./chunk~fc8a9e4879.js";
import {
  Ar as j,
  Br as Lt,
  DS as Rt,
  Dl as zt,
  ES as Bt,
  Eb as M,
  Go as Vt,
  Hr as Ht,
  Il as Ut,
  Ix as Wt,
  Kd as Gt,
  Kl as Kt,
  Lx as N,
  Mn as P,
  Ms as qt,
  Nr as Jt,
  OS as F,
  Ox as Yt,
  Qc as I,
  Rx as Xt,
  Sb as Zt,
  Sx as Qt,
  Tr as L,
  WS as R,
  Xn as $t,
  YS as z,
  Yc as en,
  Yn as B,
  Yr as tn,
  _b as V,
  a as nn,
  aS as rn,
  al as an,
  bl as on,
  bt as sn,
  ci as cn,
  er as ln,
  fx as un,
  hr as H,
  iS as dn,
  jb as fn,
  ki as pn,
  ld as mn,
  md as hn,
  mx as gn,
  nd as _n,
  oS as U,
  oi as vn,
  ra as yn,
  t as bn,
  tC as xn,
  tr as W,
  tu as G,
  tx as K,
  wd as Sn,
  wl as q,
  wr as J,
  xb as Cn,
  xt as wn,
  yS as Tn,
  yu as En,
  yx as Dn,
  zx as On,
} from "./main.js";
import { n as kn, t as An } from "./chunk~ec644f97c6.js";
import { t as jn } from "./chunk~cf8a297cc4.js";
function Mn([e, t, n]) {
  let r = Math.max(e, t, n),
    i = Math.min(e, t, n),
    a = r,
    o,
    s;
  if (r !== 0) s = (r - i) / r;
  else return ((s = 0), (o = 0), [o, s, a]);
  if (s === 0) o = 0;
  else {
    let a = r - i;
    ((o = e === r ? (t - n) / a : t === r ? 2 + (n - e) / a : 4 + (e - t) / a),
      (o *= 60),
      o < 0 && (o += 360));
  }
  return [o, s, a];
}
function Nn([e, t, n]) {
  if (t === 0) return [n, n, n];
  ((e = ((e % 360) + 360) % 360), (e /= 60));
  let r = Math.floor(e),
    i = e - r,
    a = n * (1 - t),
    o = n * (1 - t * i),
    s = n * (1 - t * (1 - i));
  switch (r) {
    case 0:
      return [n, s, a];
    case 1:
      return [o, n, a];
    case 2:
      return [a, n, s];
    case 3:
      return [a, o, n];
    case 4:
      return [s, a, n];
    case 5:
      return [n, a, o];
    default:
      return [0, 0, 0];
  }
}
function Pn(e) {
  if (
    typeof e == `string` &&
    (e.startsWith(`#`) && (e = e.substring(1)),
    e.length == 6 && (e += `FF`),
    e.match(/^[0-9a-fA-F]{8}$/))
  )
    return {
      r: parseInt(e.substring(0, 2), 16),
      g: parseInt(e.substring(2, 4), 16),
      b: parseInt(e.substring(4, 6), 16),
      a: parseInt(e.substring(6, 8), 16) / 255,
    };
}
function Fn(e) {
  if (e == null) return;
  let t = (e) => Math.round(e).toString(16).padStart(2, `0`),
    n = `#`;
  return (
    (n += t(e.r)),
    (n += t(e.g)),
    (n += t(e.b)),
    e.a != 1 && (n += t(e.a * 255)),
    n
  );
}
function In(e) {
  if (e == null) return;
  let t = { r: e.r / 255, g: e.g / 255, b: e.b / 255 },
    n = Math.min(t.r, t.g, t.b),
    r = Math.max(t.r, t.g, t.b),
    i = r - n,
    a = (n + r) / 2,
    o;
  o = i == 0 ? 0 : i / (1 - Math.abs(2 * a - 1));
  let s = 0;
  return (
    i == 0
      ? (s = 0)
      : r == t.r
        ? (s = ((t.g - t.b) / i) % 6)
        : r == t.g
          ? (s = 2 + (t.b - t.r) / i)
          : r == t.b && (s = 4 + (t.r - t.g) / i),
    (s *= 60),
    s < 0 && (s += 360),
    { h: s, s: o, l: a, a: e.a }
  );
}
function Ln(e) {
  let t = Mn([e.r / 255, e.g / 255, e.b / 255]);
  return { h: t[0], s: t[1], v: t[2], a: e.a };
}
function Rn(e) {
  let t = Nn([e.h, e.s, e.v]);
  return { r: t[0] * 255, g: t[1] * 255, b: t[2] * 255, a: e.a };
}
var zn = [`hex`, `rgb`, `hsl`];
function Bn(e) {
  return Math.round(e * 100) / 100;
}
function Vn(e) {
  let { r: t, g: n, b: r, a: i } = Rn(e);
  return { r: Math.round(t), g: Math.round(n), b: Math.round(r), a: i };
}
function Hn(e, t) {
  let { r: n, g: r, b: i, a } = e,
    o = a >= 1;
  switch (t) {
    case `hex`:
      return Fn(e);
    case `rgb`:
      return o ? `rgb(${n}, ${r}, ${i})` : `rgba(${n}, ${r}, ${i}, ${Bn(a)})`;
    case `hsl`: {
      let { h: t, s: n, l: r } = In(e),
        i = `${Math.round(t)}, ${Math.round(n * 100)}%, ${Math.round(r * 100)}%`;
      return o ? `hsl(${i})` : `hsla(${i}, ${Bn(a)})`;
    }
  }
}
function Un(e) {
  return `rgba(${e.r}, ${e.g}, ${e.b}, ${Bn(e.a)})`;
}
function Wn(e) {
  let t = /^#?([0-9a-f]{3,4})$/i.exec(e)?.[1],
    n = Pn(t ? t.replace(/./g, `$&$&`) : e);
  return n && { ...n, a: Bn(n.a) };
}
function Gn(e) {
  let t =
    /^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)\s*(?:[,/]\s*([\d.]+)(%?)\s*)?\)$/i.exec(
      e,
    );
  if (!t) return;
  let [, n, r, i, a, o] = t,
    s = a === void 0 ? 1 : parseFloat(a);
  return (
    o && (s /= 100),
    {
      r: U(Math.round(parseFloat(n)), 0, 255),
      g: U(Math.round(parseFloat(r)), 0, 255),
      b: U(Math.round(parseFloat(i)), 0, 255),
      a: U(s, 0, 1),
    }
  );
}
var Kn;
function qn(e) {
  if (typeof CSS > `u` || !CSS.supports(`color`, e)) return;
  if (Kn === void 0) {
    let e = document.createElement(`canvas`);
    ((e.width = e.height = 1),
      (Kn = e.getContext(`2d`, { willReadFrequently: !0 })));
  }
  let t = Kn;
  if (!t) return;
  (t.clearRect(0, 0, 1, 1),
    (t.fillStyle = `#000000`),
    (t.fillStyle = e),
    t.fillRect(0, 0, 1, 1));
  let [n, r, i, a] = t.getImageData(0, 0, 1, 1).data;
  return { r: n, g: r, b: i, a: Bn(a / 255) };
}
function Jn(e) {
  let t = e?.trim();
  if (t) return Wn(t) ?? Gn(t) ?? qn(t);
}
var Yn = `FcfcNn7MYQM-`,
  Xn = `mBPBMKMRyFc-`,
  Zn = `Wi9Z0cIQBJQ-`,
  Qn = `CG-aPa5ETcg-`,
  $n = `XqWa8m4TS-o-`,
  er = `CT-fGhlJtb8-`,
  tr = `_-1iQ2DUgeIw-`,
  nr = `_6empc5TVW6c-`,
  rr = `X3PwdzXulJQ-`,
  ir = `_362FAsYdx9w-`,
  ar = `f8RIg1qa2ts-`,
  or = `IzorRe2k8io-`,
  sr = `qWqNnw1hGLY-`,
  cr = `xVJaIlx-dnY-`,
  lr = `GOiXAHGmWGg-`,
  ur = `CJ0nwSBwrpE-`,
  dr = `pS4NM2hdvRk-`,
  fr = `VSND6o6qGDA-`,
  Y = e(r(), 1),
  X = c(),
  pr =
    `#000000.#1b1b1b.#333333.#4d4d4d.#666666.#808080.#999999.#b3b3b3.#d9d9d9.#ffffff.#e53935.#fb8c00.#fdd835.#7cb342.#43a047.#00897b.#00acc1.#1e88e5.#8e24aa.#d81b60.#ef9a9a.#ffcc80.#fff59d.#c5e1a5.#a5d6a7.#80cbc4.#80deea.#90caf9.#ce93d8.#f48fb1.#b71c1c.#e65100.#f57f17.#33691e.#1b5e20.#004d40.#006064.#0d47a1.#4a148c.#880e4f`.split(
      `.`,
    ),
  mr = `rgba(255, 255, 255, 1)`,
  hr = `SharedColorPicker_Format`,
  gr = `ColorPickerSampling`,
  _r = 0.01,
  vr = 0.1;
function yr(e) {
  let {
      color: t,
      onChange: n,
      strTitle: r,
      disableAlpha: i,
      onSubmit: a,
      children: o,
    } = e,
    [s, c] = (0, Y.useState)(() => xr(t, i)),
    l = (0, Y.useRef)(void 0);
  (0, Y.useEffect)(() => {
    let e = Jn(t);
    !e || (l.current && br(e, l.current, i)) || c((e) => Z(t, e.h, i) ?? e);
  }, [t, i]);
  let u = (0, Y.useCallback)(
      (e) => {
        let t = i ? { ...e, a: 1 } : e;
        c(t);
        let r = Vn(t);
        ((l.current = r), n(Un(r)));
      },
      [i, n],
    ),
    d = Vn(s),
    f = Hn({ ...d, a: 1 }, `hex`),
    p = Un(d);
  return (0, X.jsxs)(`div`, {
    className: I(Yn, `noOpinionatedGlobalStyles`),
    style: {
      "--colorpicker-hue": `hsl( ${s.h}deg 100% 50% )`,
      "--colorpicker-opaque": f,
      "--colorpicker-current": p,
    },
    children: [
      !!r && (0, X.jsx)(`div`, { className: `GEaX-EfeXNg-`, children: r }),
      (0, X.jsx)(wr, { hsva: s, fnSetColor: u }),
      (0, X.jsx)(Tr, {
        className: er,
        strLabel: K.Localize(`#ColorPicker_Hue`),
        nMax: 360,
        nValue: Math.round(s.h),
        strValueText: `${Math.round(s.h)}°`,
        fnSetValue: (e) => u({ ...s, h: e }),
      }),
      !i &&
        (0, X.jsx)(Tr, {
          className: `xV4lUfTUFc4-`,
          strLabel: K.Localize(`#ColorPicker_Opacity`),
          nMax: 100,
          nValue: Math.round(s.a * 100),
          strValueText: `${Math.round(s.a * 100)}%`,
          fnSetValue: (e) => u({ ...s, a: e / 100 }),
        }),
      (0, X.jsx)(Er, { hsva: s, disableAlpha: i, fnSetColor: u, onSubmit: a }),
      (0, X.jsx)(Or, {
        strCurrentHex: f,
        bOpaque: d.a >= 1,
        fnPick: (e) => {
          let t = Z(e, s.h, i);
          t && u(t);
        },
      }),
      o,
    ],
  });
}
function br(e, t, n) {
  return (
    e.r === t.r &&
    e.g === t.g &&
    e.b === t.b &&
    (n || Math.abs(e.a - t.a) < 0.01)
  );
}
function xr(e, t) {
  return Z(e, 0, t) ?? Z(mr, 0, t);
}
function Z(e, t, n) {
  let r = Jn(e);
  if (!r) return;
  let i = Ln(n ? { ...r, a: 1 } : r);
  return i.s === 0 || i.v === 0 ? { ...i, h: t } : i;
}
function Sr(e) {
  let t = (t) => {
    let n = t.currentTarget.getBoundingClientRect(),
      r = n.width ? (t.clientX - n.left) / n.width : 0,
      i = n.height ? (t.clientY - n.top) / n.height : 0;
    e(U(r, 0, 1), U(i, 0, 1));
  };
  return {
    onPointerDown: (e) => {
      e.button === 0 &&
        (e.preventDefault(),
        e.currentTarget.setPointerCapture(e.pointerId),
        e.currentTarget.focus(),
        t(e));
    },
    onPointerMove: (e) => {
      e.currentTarget.hasPointerCapture(e.pointerId) && t(e);
    },
  };
}
function Cr(e, t, n) {
  let r = e.shiftKey ? vr : _r;
  if (e.key === t) return r;
  if (e.key === n) return -r;
}
function wr(e) {
  let { hsva: t, fnSetColor: n } = e,
    r = Sr((e, r) => n({ ...t, s: e, v: 1 - r }));
  return (0, X.jsx)(`div`, {
    className: Zn,
    role: `slider`,
    tabIndex: 0,
    "aria-label": K.Localize(`#ColorPicker_SaturationBrightness`),
    "aria-valuemin": 0,
    "aria-valuemax": 100,
    "aria-valuenow": Math.round(t.v * 100),
    "aria-valuetext": `${Math.round(t.s * 100)}%, ${Math.round(t.v * 100)}%`,
    onKeyDown: (e) => {
      let r = Cr(e, `ArrowRight`, `ArrowLeft`),
        i = Cr(e, `ArrowUp`, `ArrowDown`);
      (r !== void 0 || i !== void 0) &&
        (e.preventDefault(),
        n({ ...t, s: U(t.s + (r ?? 0), 0, 1), v: U(t.v + (i ?? 0), 0, 1) }));
    },
    ...r,
    children: (0, X.jsx)(`div`, {
      className: Xn,
      style: { left: `${t.s * 100}%`, top: `${(1 - t.v) * 100}%` },
    }),
  });
}
function Tr(e) {
  let {
    className: t,
    strLabel: n,
    nMax: r,
    nValue: i,
    strValueText: a,
    fnSetValue: o,
  } = e;
  return (0, X.jsx)(`div`, {
    className: Qn,
    children: (0, X.jsx)(Xe.Root, {
      min: 0,
      max: r,
      value: [i],
      onValueChange: (e) => o(e[0]),
      children: (0, X.jsx)(Xe.Track, {
        render: (0, X.jsx)(`div`, { className: I($n, t) }),
        children: (0, X.jsx)(Xe.Handle, {
          render: (e) =>
            (0, X.jsx)(`span`, {
              ...e,
              className: Xn,
              style: { insetInlineStart: `${(i / r) * 100}%` },
              "aria-label": n,
              "aria-valuetext": a,
            }),
        }),
      }),
    }),
  });
}
function Er(e) {
  let { hsva: t, disableAlpha: n, fnSetColor: r, onSubmit: i } = e,
    [a, o] = Ie(hr),
    s = zn.find((e) => e === a) ?? `hex`,
    [c, l] = (0, Y.useState)(void 0),
    u = Hn(Vn(t), s),
    d = c !== void 0 && c.trim() !== `` && !Jn(c),
    f = (e) => {
      l(e);
      let i = Z(e, t.h, n);
      i && r(i);
    },
    p = (e) => {
      (o(e), l(void 0));
    };
  return (0, X.jsxs)(`div`, {
    className: tr,
    children: [
      (0, X.jsxs)(`div`, {
        className: nr,
        children: [
          (0, X.jsx)(`div`, { className: rr, "aria-hidden": !0 }),
          (0, X.jsx)(`input`, {
            className: I(ir, d && `_5Zk11eFAaLo-`),
            type: `text`,
            spellCheck: !1,
            autoComplete: `off`,
            "aria-label": K.Localize(`#ColorPicker_ColorValue`),
            "aria-invalid": d,
            value: c ?? u,
            onChange: (e) => f(e.currentTarget.value),
            onBlur: () => l(void 0),
            onKeyDown: (e) => {
              e.key === `Enter` && (e.preventDefault(), l(void 0), i?.());
            },
          }),
          (0, X.jsx)(Dr, { hsva: t, disableAlpha: n, fnSetColor: r }),
        ],
      }),
      d &&
        (0, X.jsx)(`div`, {
          className: `tHsVe8Ptn-s-`,
          children: K.Localize(`#ColorPicker_InvalidColor`),
        }),
      (0, X.jsx)(`div`, {
        className: or,
        role: `radiogroup`,
        children: zn.map((e) =>
          (0, X.jsx)(
            `button`,
            {
              type: `button`,
              role: `radio`,
              "aria-checked": e === s,
              className: I(sr, e === s && `wBwV8sUsuTo-`),
              onClick: () => p(e),
              children: e.toUpperCase(),
            },
            e,
          ),
        ),
      }),
    ],
  });
}
function Dr(e) {
  let { hsva: t, disableAlpha: n, fnSetColor: r } = e,
    [i, a] = (0, Y.useState)(!1);
  (0, Y.useEffect)(() => a(`EyeDropper` in window), []);
  let o = async () => {
    let e = document.documentElement;
    e.classList.add(gr);
    try {
      let e = Z((await new window.EyeDropper().open()).sRGBHex, t.h, n);
      e && r({ ...e, a: t.a });
    } catch (e) {
      console.warn(K.Localize(`#Sale_EyeDropperFailed`), e);
    } finally {
      e.classList.remove(gr);
    }
  };
  if (!i) return null;
  let s = K.Localize(`#Sale_BackgroundColorPicker`);
  return (0, X.jsx)(vn, {
    toolTipContent: s,
    children: (0, X.jsx)(`button`, {
      type: `button`,
      className: ar,
      "aria-label": s,
      onClick: o,
      children: (0, X.jsx)(pn, {}),
    }),
  });
}
function Or(e) {
  let { strCurrentHex: t, bOpaque: n, fnPick: r } = e;
  return (0, X.jsx)(`div`, {
    className: cr,
    role: `group`,
    "aria-label": K.Localize(`#ColorPicker_Palette`),
    children: pr.map((e) => {
      let i = n && e === t;
      return (0, X.jsx)(
        `button`,
        {
          type: `button`,
          className: I(lr, i && `wBwV8sUsuTo-`),
          style: { background: e },
          "aria-label": e,
          "aria-pressed": i,
          title: e,
          onClick: () => r(e),
        },
        e,
      );
    }),
  });
}
var kr = Y.createContext(void 0);
function Ar(e) {
  let {
      color: t,
      onChange: n,
      onRequestClose: r,
      disableAlpha: i,
      strTitle: a,
      bLivePreview: o = !0,
      fnRestoreChanges: s,
    } = e,
    c = (0, Y.useRef)(null),
    l = (0, Y.useRef)(void 0),
    u = (0, Y.useRef)(!1),
    d = (0, Y.useRef)({
      color: t,
      onChange: n,
      fnRestoreChanges: s,
      bLivePreview: o,
    });
  d.current = { color: t, onChange: n, fnRestoreChanges: s, bLivePreview: o };
  let f = (0, Y.useCallback)(
      (e) => {
        ((l.current = e), o && n(e));
      },
      [o, n],
    ),
    p = (0, Y.useCallback)(() => {
      ((u.current = !0), !o && l.current !== void 0 && n(l.current), r());
    }, [o, n, r]);
  return (
    (0, Y.useEffect)(
      () => () => {
        let e = d.current;
        if (!u.current && e.bLivePreview && l.current !== void 0)
          try {
            (e.onChange(e.color), e.fnRestoreChanges?.());
          } catch (e) {
            console.error(`Color picker: could not undo a previewed color`, e);
          }
      },
      [],
    ),
    (0, Y.useEffect)(() => {
      let e = c.current?.ownerDocument ?? document,
        t = (e) => {
          c.current && !c.current.contains(e.target) && r();
        },
        n = (e) => {
          e.key === `Escape` && (e.stopPropagation(), e.preventDefault(), r());
        };
      return (
        e.addEventListener(`pointerdown`, t, !0),
        e.addEventListener(`keydown`, n, !0),
        () => {
          (e.removeEventListener(`pointerdown`, t, !0),
            e.removeEventListener(`keydown`, n, !0));
        }
      );
    }, [r]),
    (0, X.jsx)(`div`, {
      ref: c,
      children: (0, X.jsx)(yr, {
        color: t,
        disableAlpha: i,
        strTitle: a ?? K.Localize(`#Button_Color`),
        onChange: f,
        onSubmit: p,
        children: (0, X.jsxs)(`div`, {
          className: ur,
          children: [
            (0, X.jsx)(`button`, {
              type: `button`,
              className: I(dr, fr),
              onClick: p,
              children: K.Localize(`#Button_Save`),
            }),
            (0, X.jsx)(`button`, {
              type: `button`,
              className: dr,
              onClick: r,
              children: K.Localize(`#Button_Cancel`),
            }),
          ],
        }),
      }),
    })
  );
}
function jr(e, t, n) {
  let r = t.bLivePreview ?? !0,
    i = r ? n?.fnSnapshot() : void 0,
    a = null,
    o = !1,
    s = (0, X.jsx)(Ar, {
      color: t.color,
      disableAlpha: t.disableAlpha,
      strTitle: t.strTitle,
      onChange: t.onChange,
      bLivePreview: r,
      fnRestoreChanges: i,
      onRequestClose: () => {
        o || ((o = !0), a?.Hide(), t.onClose?.());
      },
    });
  a = (e instanceof HTMLElement, tn(s, e, { bDisablePopTop: !0 }));
}
function Mr() {
  let e = (0, Y.useContext)(kr);
  return { openColorPicker: (0, Y.useCallback)((t, n) => jr(t, n, e), [e]) };
}
var Nr = `Vvgd20dCqjc-`;
function Pr(e) {
  return (0, X.jsx)(`div`, {
    className: I(Nr, e.bValveOnly && `zt09NDfGU3s-`),
    children: (0, X.jsx)(`div`, { children: e.children }),
  });
}
function Fr(e) {
  let { eventModel: t } = e,
    { data: n } = qe(t.clanSteamID.GetAccountID());
  if (!n || (!n.can_edit && !n.support_user) || gn() == `community`) return;
  let r = t.GetAllTags(),
    i = [];
  if (
    (r.includes(`hide_store`) &&
      i.push(K.Localize(`#Sale_SaleEventIsHidden_Reason_ProductHide`)),
    r.includes(`mod_hide_store`) &&
      n.support_user &&
      i.push(K.Localize(`#Sale_SaleEventIsHidden_Reason_Mod`)),
    !t.BIsVisibleEvent() &&
      r.includes(`contenthub`) &&
      i.push(K.Localize(`#Sale_SaleEventIsHidden_ContentHub_Preview`)),
    !(t.BIsVisibleEvent() && i.length == 0))
  )
    return (0, X.jsxs)(Pr, {
      children: [
        !t.BIsVisibleEvent() &&
          (0, X.jsx)(`div`, {
            className: `XZUb9Zq6ctI-`,
            children: K.Localize(`#Sale_SaleEventIsHidden`),
          }),
        i.length > 0 &&
          (0, X.jsxs)(`div`, {
            className: `XZUb9Zq6ctI-`,
            children: [
              K.LocalizePlural(`#Sale_SaleEventIsHidden_Reason`, i.length),
              (0, X.jsx)(`ul`, {
                children: i.map((e) => (0, X.jsx)(`li`, { children: e }, e)),
              }),
            ],
          }),
      ],
    });
}
var Ir = `_4rizx-X0oWo-`,
  Lr = `_4gV3IvLrY6c-`;
function Rr(e) {
  return (
    !e.jsondata.sale_logo_cross_promo_only &&
    (e.jsondata.localized_sale_logo?.filter(Boolean).length ?? 0) > 0
  );
}
function zr(e) {
  let { eventModel: t, language: n } = e,
    [r, i, a] = d(() => [
      t.jsondata.sale_logo_url,
      t.jsondata.sale_logo_links_to_store_home,
      Cn.GetWithFallback(t.jsondata.localized_sale_logo, n),
    ]);
  return a && a?.length > 0
    ? i || r
      ? (0, X.jsx)(`a`, {
          className: I(Ir, Lr, `SalePageLogoCtn`),
          href: i ? N.STORE_BASE_URL : N.STORE_BASE_URL + r,
          children: (0, X.jsx)(Br, { ...e }),
        })
      : (0, X.jsx)(`div`, {
          className: I(Ir, `SalePageLogoCtn`),
          children: (0, X.jsx)(Br, { ...e }),
        })
    : null;
}
function Br(e) {
  let { eventModel: t, language: n } = e,
    r = gt(t, `sale_logo`, n);
  return (0, X.jsx)(`img`, { src: r, alt: `logo` });
}
var Vr = `_1Bceni0-cAw-`;
function Hr(e) {
  let { strURL: t } = e;
  return t
    ? (0, X.jsx)(`div`, {
        className: Vr,
        children: (0, X.jsx)(`img`, { alt: ``, src: t }),
      })
    : null;
}
function Ur(e) {
  let { event: t, bIsPreview: n } = e,
    r = t.jsondata.sale_background_video_webm,
    i = t.jsondata.sale_background_video_mp4;
  return i || r
    ? (0, X.jsx)(q, {
        children: (0, X.jsxs)(`video`, {
          loop: !0,
          muted: !0,
          autoPlay: !0,
          playsInline: !0,
          className: I(
            h,
            te[`CustomStyle_${t.jsondata.sale_vanity_id}`],
            `SaleBackground`,
            ee,
          ),
          style: {
            backgroundColor: n ? t.jsondata.sale_background_color : void 0,
          },
          children: [
            r && (0, X.jsx)(`source`, { src: r, type: `video/webm` }),
            i &&
              !N.IN_CLIENT &&
              (0, X.jsx)(`source`, { src: i, type: `video/mp4` }),
          ],
        }),
      })
    : null;
}
function Wr(e) {
  let {
      event: t,
      language: n,
      children: r,
      bIsPreview: i,
      personalizedCarousels: a,
    } = e,
    o = Y.useRef(null),
    s = gt(t, `sale_header`, n),
    c = d(() => ht(t, `sale_secondary_background`, n)),
    [l] = d(() => [t.jsondata.sale_sub_menu]);
  Y.useEffect(() => {
    if (!s) return;
    let e = new Image();
    ((e.onload = () => {
      let t = (100 * e.width) / 950 + `%`;
      o.current && o.current.style.setProperty(`--background-scale`, t);
    }),
      (e.src = s));
  }, [s]);
  let u = t.jsondata.sale_sections?.some(
      (e) => e.section_type === `contenthubmaincarousel`,
    ),
    f =
      t.jsondata.item_source_type === he.k_EContentHub &&
      ((t.jsondata.sale_vanity_id &&
        t.jsondata.sale_vanity_id.includes(`contenthubsalepage_`)) ||
        u),
    p = s ? `url(${s})` : `none`;
  return (0, X.jsxs)(X.Fragment, {
    children: [
      l
        ? (0, X.jsx)(be, {
            event: t,
            language: n,
            bIsPreview: i,
            subMenu: l,
            styleVariation: xe.k_SubMenu,
            personalizedCarousels: a,
          })
        : (0, X.jsx)(Hr, { strURL: s }),
      (0, X.jsx)(`div`, {
        className: I({ SaleBackgroundCtn: !0, ContentHubSalePage: f }),
        children: (0, X.jsxs)(`div`, {
          className: I(
            te[`CustomStyle_${t.jsondata.sale_vanity_id}`],
            `SaleCustomCSS`,
            h,
            `SaleBackground`,
          ),
          style: {
            display: `flex`,
            position: `relative`,
            flexDirection: `column`,
            backgroundColor: t.jsondata.sale_background_color,
          },
          ref: o,
          children: [
            s && t.jsondata.sale_background_repeat == `coverBlur`
              ? (0, X.jsx)(`img`, {
                  className: I(et, at, rt),
                  src: s,
                  alt: `Header`,
                })
              : (0, X.jsx)(`div`, {
                  className: I(et, at),
                  style: {
                    backgroundImage: p,
                    backgroundRepeat: t.jsondata.sale_background_repeat,
                  },
                }),
            (0, X.jsx)(Ur, { event: t, bIsPreview: i }),
            c &&
              (0, X.jsx)(`div`, {
                className: I(`I8KIyXU8ZWk-`, `SaleSecondaryBackground`),
                style: {
                  backgroundImage: `url(${c})`,
                  backgroundRepeat:
                    t.jsondata.sale_secondary_background_repeat || `no-repeat`,
                },
              }),
            (0, X.jsx)(X.Fragment, { children: r }),
          ],
        }),
      }),
    ],
  });
}
var Gr = e(n()),
  Kr = e(l());
function qr(e) {
  let { nSectionID: t, children: n } = e,
    [r, i] = Y.useState(!1),
    [a, o] = Y.useState(!1);
  Y.useEffect(() => {
    ze.Get().SetMouseOverSection(t, r);
  }, [t, r]);
  let s = d(() => ze.Get().GetMouseOverSectionID()),
    c = t && t == s,
    l = () => ze.Get().JumpToSection(t),
    u = Y.useRef(null);
  return (
    Se((e) => t == e && (u.current?.scrollIntoView(), o(!0), !0)),
    (0, X.jsxs)(`div`, {
      ref: u,
      className: I({ [x]: !0, [C]: !!c, [ce]: !!a }),
      onAnimationEnd: () => o(!1),
      onMouseEnter: () => i(!0),
      onMouseLeave: () => i(!1),
      children: [
        r &&
          (0, X.jsx)(vn, {
            toolTipContent: M(`#Sale_SaleEditor_JumpTo_ttip`),
            direction: `top`,
            children: (0, X.jsx)(`button`, {
              className: `BxPO-muNnTI-`,
              onClick: l,
              children: (0, X.jsx)(Vt, {}),
            }),
          }),
        n,
      ],
    })
  );
}
var Jr = `oj4yraCGjDk-`,
  Yr = `oBMBeb6Ow8M-`;
function Xr(e) {
  let { rgPresenters: t } = e;
  if (!t || t.length == 0) return null;
  let n = z(N.LANGUAGE);
  return t.length == 1
    ? (0, X.jsx)(`div`, {
        className: I(Jr, `PresenterDisclaimer`),
        children: K.LocalizeReact(
          `#SalePresented_By`,
          (0, X.jsx)(Zr, { presentor: t[0], lang: n }),
        ),
      })
    : (0, X.jsx)(`div`, {
        className: I(Jr, `PresenterDisclaimer`),
        children: K.LocalizeReact(
          `#SalePresented_By_Multi`,
          t
            .slice(0, t.length - 1)
            .map((e, r) =>
              (0, X.jsxs)(
                Y.Fragment,
                {
                  children: [
                    (0, X.jsx)(Zr, { presentor: e, lang: n }),
                    t.length > 2 && `, `,
                  ],
                },
                e.url,
              ),
            ),
          (0, X.jsx)(Zr, { presentor: t[t.length - 1], lang: n }),
        ),
      });
}
function Zr(e) {
  let { presentor: t, lang: n } = e,
    r = Sn(t.url);
  return (0, X.jsx)(Ht, {
    href: r,
    bUseLinkFilter: !0,
    className: Yr,
    children: Cn.GetWithFallback(t.localized_presenter_name, n),
  });
}
function Qr(e) {
  let t = z(Qt.LANGUAGE),
    n = se(t),
    r = [...new Set(e.flatMap((e) => y(e) || []))].join(`,`),
    i = Y.useMemo(() => (r ? r.split(`,`) : []), [r]),
    a = s({ queries: i.map((e) => w(e, t, n)), combine: $r });
  return Y.useCallback(
    (e) => {
      let t = y(e),
        n = t ? i.indexOf(t) : -1;
      return n >= 0 ? a[n] : void 0;
    },
    [i, a],
  );
}
function $r(e) {
  return e.map((e) => e.data);
}
function ei(e) {
  let { event: t, broadcastEmbedContext: n } = e,
    r = !!t?.jsondata?.broadcast_display_wide_player,
    i = !!t?.jsondata?.broadcast_dispaly_wide_player_allow_chat;
  return (0, X.jsx)(X.Fragment, {
    children:
      !!(
        t.BEventCanShowBroadcastWidget() && t.BSaleShowBroadcastAtTopOfPage()
      ) &&
      (0, X.jsx)(Oe, {
        event: t,
        broadcastEmbedContext: n,
        bWideBroadcastDisplay: r,
        bWideBroadcastPermitChat: i,
      }),
  });
}
var ti = `Fh-jFuR9Yvo-`,
  ni = `_4rNPfhfRBrc-`,
  ri = `Bc2anSpsdzg-`,
  ii = `HxVKtqJLU2k-`,
  ai = `_4oPueAzMcGE-`,
  oi = `kqyJu6iojzM-`,
  si = `UhkkMgNIeQo-`,
  ci = `YSYpQ5wCRA0-`,
  li = `gOxlo3KMChI-`,
  ui = `WUODlv8V5dM-`,
  di = `_7grqK8KjlHk-`;
function fi(e, t) {
  return e ? (t ? !!e.valve_admin : !!(e.valve_admin || e.support_user)) : !1;
}
function pi(e, t) {
  let n = !!(e && e.BIsClanAccount()),
    { data: r } = qe(n ? e.GetAccountID() : 0);
  return n && fi(r, t);
}
function mi(e) {
  let { clanSteamID: t, id: n } = e;
  return pi(t, e.requireAdmin)
    ? (0, X.jsx)(`div`, {
        id: n,
        className: I(e.className, e.requireAdmin ? tt : nt),
        children: e.children,
      })
    : null;
}
var hi = 12,
  gi = 240;
function _i(e) {
  let { event: t } = e,
    [n] = je(fe, void 0),
    [r, i] = Y.useState(!1),
    a = Yt(`rgMLRecommenderWishlist`, `application_config`),
    o = Array.isArray(a) && a.length > 0 && Number.isInteger(a[0]);
  return !t.BIsNextFest() || !o || n == de.Random || ge(t) > 0
    ? null
    : (0, X.jsxs)(mi, {
        clanSteamID: t.clanSteamID,
        className: ti,
        children: [
          (0, X.jsxs)(Ut, {
            className: ni,
            onClick: () => i(!r),
            children: [r ? `▼` : `▶`, ` Next Fest personalized order (VO)`],
          }),
          r && (0, X.jsx)(vi, { event: t, rgRecommendedAppIDs: a }),
        ],
      });
}
function vi(e) {
  let { event: t, rgRecommendedAppIDs: n } = e,
    [r, i] = Y.useState(void 0);
  Mt(n, bt);
  let [a, o] = Y.useState(void 0),
    [s, c] = Y.useState(``),
    l = t.jsondata.sale_ml_recommender_weight_exponent || 2.5,
    u = parseFloat(s),
    d = a ?? Fe(t),
    f = u || l,
    p = Y.useMemo(() => Ee(n, n, (e) => e, d, f), [n, d, f]),
    m = Y.useMemo(() => new Map(n.map((e, t) => [e, t])), [n]),
    h = Y.useMemo(() => new Map(p.map((e, t) => [e, t])), [p]),
    g = n.length,
    _ = (e) => m.get(e) ?? 0,
    v = (e) => h.get(e) ?? 0,
    y = (e) => En.Get().GetApp(e)?.GetName() ?? `App ${e}`,
    b = (e) => `hsl(${Math.round((240 * _(e)) / g)}, 80%, 65%)`,
    x = (e, t) =>
      (0, X.jsx)(
        `div`,
        {
          className: I(di, r == e && `It6LJnFk-X8-`),
          style: { height: hi, color: b(e) },
          title: `${y(e)} (${e}): recommended #${_(e) + 1}, shuffled to #${v(e) + 1}`,
          onMouseEnter: () => i(e),
          children: t,
        },
        e,
      ),
    S = (e, t) =>
      (0, X.jsx)(
        `line`,
        {
          x1: 0,
          y1: (_(e) + 0.5) * hi,
          x2: gi,
          y2: (v(e) + 0.5) * hi,
          stroke: t ? `white` : b(e),
          strokeWidth: t ? 2 : 1,
          strokeOpacity: t ? 1 : r === void 0 ? 0.6 : 0.15,
        },
        e,
      );
  return (0, X.jsxs)(`div`, {
    className: ri,
    children: [
      (0, X.jsxs)(`div`, {
        className: ii,
        children: [
          g,
          ` recommendations, exponent `,
          f,
          f < 0 && ` (shuffle disabled)`,
          `, seed `,
          d,
          `. Apps that aren't recommended are placed after these in a uniform random order. Each section shows the apps it contains in this same relative order. Hover a row to highlight it.`,
        ],
      }),
      (0, X.jsxs)(`div`, {
        className: ai,
        children: [
          (0, X.jsx)(J, {
            className: oi,
            onClick: () => o(dn()),
            children: `Reshuffle`,
          }),
          (0, X.jsxs)(`label`, {
            children: [
              `Exponent`,
              ` `,
              (0, X.jsx)(`input`, {
                type: `number`,
                min: -1,
                step: 0.1,
                className: si,
                placeholder: String(l),
                value: s,
                onChange: (e) => c(e.target.value),
              }),
            ],
          }),
          (a !== void 0 || s != ``) &&
            (0, X.jsx)(J, {
              className: `kqyJu6iojzM-`,
              onClick: () => {
                (o(void 0), c(``));
              },
              children: `Reset to page's order`,
            }),
          (0, X.jsx)(`span`, {
            children: `Only affects this chart, not the page`,
          }),
        ],
      }),
      (0, X.jsxs)(`div`, {
        className: ci,
        onMouseLeave: () => i(void 0),
        children: [
          (0, X.jsxs)(`div`, {
            className: li,
            children: [
              (0, X.jsx)(`div`, {
                className: ui,
                children: `Recommended order`,
              }),
              n.map((e, t) => x(e, `#${t + 1} ${y(e)}`)),
            ],
          }),
          (0, X.jsxs)(`div`, {
            className: li,
            children: [
              (0, X.jsx)(`div`, { className: ui, children: `\xA0` }),
              (0, X.jsxs)(`svg`, {
                width: gi,
                height: g * hi,
                children: [
                  n.filter((e) => e != r).map((e) => S(e, !1)),
                  r !== void 0 && m.has(r) && S(r, !0),
                ],
              }),
            ],
          }),
          (0, X.jsxs)(`div`, {
            className: li,
            children: [
              (0, X.jsx)(`div`, { className: ui, children: `Shuffled order` }),
              p.map((e) => x(e, `#${_(e) + 1} ${y(e)}`)),
            ],
          }),
        ],
      }),
    ],
  });
}
function yi(e) {
  let { event: t, fnOnChangeDayIndex: n, addtionalAdminButtons: r } = e;
  return (0, X.jsxs)(X.Fragment, {
    children: [
      (0, X.jsx)(_i, { event: t }),
      (0, X.jsx)(Ft, {
        eventModel: t,
        fnOnUpdateSaleDayIndex: n,
        addtionalAdminButtons: r,
        bSupportsSticky: !0,
      }),
    ],
  });
}
var bi = new Map();
function xi(e, t) {
  let n = e.findIndex((e) => e.section_type === `tabs`);
  if (n >= 0 && t !== void 0) {
    let r = e[n],
      i = r.tabs?.findIndex((e) => e.unique_id === t);
    if (i !== void 0 && i >= 0 && r.tabs)
      return {
        selectedTabBackgroundDef: r.tabs[i].tab_background_img_groups,
        nTabSaleSectionIndex: n,
      };
  }
  return { selectedTabBackgroundDef: void 0, nTabSaleSectionIndex: void 0 };
}
function Si(e, t, n) {
  let r = new Map(),
    i = new Map(),
    a = new Map(),
    o,
    s,
    c = 0,
    { selectedTabBackgroundDef: l, nTabSaleSectionIndex: u } = xi(t, n);
  if (e?.enabled) {
    let d = e.groups?.length;
    if (
      (e.groups?.forEach((n, o) => {
        if (c >= t.length || t[c].section_type == `tabs`) return;
        let s = [];
        for (
          let e = 0;
          e < (n?.num_sections || 0) &&
          c < t.length &&
          t[c].section_type != `tabs`;
          ++e, ++c
        ) {
          let r = t[c].unique_id;
          (s.push(r),
            i.set(r, n.background_id),
            e === 0 && a.set(r, n.background_id));
        }
        if (
          (r.set(n.background_id, {
            nBackgroundGroupID: n.background_id,
            sectionUniqueIDs: s,
            nSaleSectionLastIndex: c - 1,
            nUniqueIDNextSaleSection:
              c < t.length && (u === void 0 || c < u) ? t[c].unique_id : void 0,
          }),
          o + 1 == d && e.last_group_until_cover_section_until_end)
        )
          for (
            let e = c;
            e < t.length &&
            (!l || !l.enabled || e < u) &&
            !(t[e].section_type == `tabs` && l?.enabled);
            ++e
          ) {
            let r = t[e].unique_id;
            i.set(r, n.background_id);
          }
      }),
      c < t.length && (u === void 0 || c < u) && (o = t[c].unique_id),
      l?.enabled && u !== void 0)
    ) {
      let e = u,
        o = l.groups.length;
      for (
        l.groups.forEach((s, c) => {
          if (e >= t.length) return;
          let u = [];
          for (let r = 0; r < s.num_sections && e < t.length; ++r, ++e) {
            let o = t[e],
              c = o.unique_id;
            yt(n, o)
              ? (u.push(c),
                i.set(c, s.background_id),
                r === 0 && a.set(c, s.background_id))
              : --r;
          }
          let d = e;
          for (; d < t.length && !yt(n, t[d]);) d += 1;
          if (
            (r.set(s.background_id, {
              nBackgroundGroupID: s.background_id,
              sectionUniqueIDs: u,
              nSaleSectionLastIndex: e - 1,
              nUniqueIDNextSaleSection: d < t.length ? t[d].unique_id : void 0,
            }),
            c + 1 == o && l.last_group_until_cover_section_until_end)
          )
            for (let r = e; r < t.length; ++r) {
              let e = t[r];
              if (e.section_type == `tabs` && l?.enabled) break;
              yt(n, e) && i.set(e.unique_id, s.background_id);
            }
        });
        e < t.length && !yt(n, t[e]);
      )
        e++;
      e < t.length && (s = t[e].unique_id);
    }
  } else t?.length > 0 && (o = t[0].unique_id);
  return {
    mapGroupToSections: r,
    nFirstSaleSectionIDWithoutGroup: o,
    mapSectionToGroup: i,
    mapFirstSectionToGroup: a,
    selectedTabBackgroundDef: l,
    nTabSaleSectionIndex: u,
    nFirstTabSectionIDWithoutGroup: s,
  };
}
function Ci(e, t, n, r) {
  let i = e.jsondata.sale_background_img_groups.groups.find(
    (e) => e.background_id === t.groupID,
  );
  return (
    !i &&
      r >= 0 &&
      (i = e
        .GetSaleSectionFirstMatchByType(`tabs`)
        ?.tabs?.find((e) => e.unique_id == r)
        ?.tab_background_img_groups?.groups?.find(
          (e) => e.background_id == t.groupID,
        )),
    (0, X.jsx)(
      Ti,
      {
        eventModel: e,
        displayDef: i,
        derivedGroupInfo: t.derivedGroupInfo,
        children:
          i && i.randomize_section_order && n !== D.EPreviewMode_EditBackground
            ? (0, X.jsx)(wi, {
                clanEventGID: e.GID,
                elSaleSections: t.elSaleSections,
              })
            : t.elSaleSections,
      },
      `background_group_` + t.groupID,
    )
  );
}
function wi(e) {
  let { clanEventGID: t, elSaleSections: n } = e,
    [r, i] = Ie(`sale_section_seed_${t}`, dn());
  if (!n || n.length === 0) return null;
  if (n.length > 1 && r !== void 0) {
    let e = rn(r);
    return (0, X.jsx)(X.Fragment, { children: Rt(n, 0, e) });
  }
  return (0, X.jsx)(X.Fragment, { children: n });
}
function Ti(e) {
  let { displayDef: t, children: n, eventModel: r, derivedGroupInfo: i } = e,
    a = ut(),
    o = Y.useCallback(
      (e, t) => {
        bi.set(i.nBackgroundGroupID, t);
      },
      [i],
    ),
    s = zt(o);
  if (!n || (Array.isArray(n) && n.length == 0)) return null;
  if (!t) return (0, X.jsx)(X.Fragment, { children: n });
  let c;
  if (t.localized_background_art) {
    let e = R(a),
      n =
        e in t.localized_background_art
          ? e
          : Zt.GetLanguageFallback(N.LANGUAGE),
      i = t.localized_background_art[n];
    i && (c = T.GenerateURLFromHashAndExt(r.clanSteamID, i));
  }
  let l = `linear-gradient(`;
  switch (t.gradient_setting) {
    case `top-to-bottom`:
      l += `to bottom,`;
      break;
    case `left-to-right`:
      l += `to right,`;
      break;
    case `top-left-to-bottom-right`:
      l += `to bottom right,`;
      break;
    case `single-color`:
      l = void 0;
  }
  t.background_color1 &&
  t.background_color2 &&
  t.background_color1 != t.background_color2
    ? ((l += ` ` + t.background_color1),
      (l += `, ` + t.background_color2),
      (l += `)`))
    : (l = null);
  let u =
      t.background_color1 &&
      (!t.background_color2 ||
        t.gradient_setting == `single-color` ||
        t.background_color1 == t.background_color2),
    d = t.scaling_setting !== `cover` && t.position_setting !== `unset`,
    f = {
      backgroundImage: l ? `url(${c}), ${l}` : `url(${c})`,
      backgroundSize: t.scaling_setting,
      backgroundRepeat: t.repeat_setting,
      backgroundPosition: d ? t.position_setting : void 0,
      backgroundColor: u ? t.background_color1 : void 0,
      overflowY: `hidden`,
    };
  return (0, X.jsx)(`div`, {
    ref: s,
    style: f,
    id: `background_group_` + t.background_id,
    children: n,
  });
}
function Ei(e) {
  return typeof e == `string` || typeof e == `number` ? e : JSON.stringify(e);
}
var Di = class {
    Keyify = (e) => Ei(e);
    m_mapVisible = new Map();
    m_mapOwners = new Map();
    IsAlreadyVisible(e) {
      return this.m_mapVisible.has(this.Keyify(e));
    }
    SortKey(e, t) {
      return (
        (this.m_mapVisible.get(this.Keyify(e)) || 0) -
        (this.m_mapVisible.get(this.Keyify(t)) || 0)
      );
    }
    BMarkAppVisibile(e, t) {
      let n = this.EnsureOwnerSetExists(e),
        r = this.Keyify(t);
      return (
        n.add(r),
        this.IsAlreadyVisible(t)
          ? (this.m_mapVisible.set(r, (this.m_mapVisible.get(r) ?? 0) + 1), !1)
          : (this.m_mapVisible.set(r, 1), !0)
      );
    }
    BMarkAppNotVisible(e, t) {
      if (!this.IsAlreadyVisible(t)) return !1;
      let n = this.EnsureOwnerSetExists(e),
        r = this.Keyify(t);
      return n.has(r) ? (this.DecrementAppVisibility(r), !0) : !1;
    }
    MarkAllAppsNotVisible(e) {
      this.m_mapOwners.has(e) &&
        (this.m_mapOwners
          .get(e)
          .forEach(this.DecrementAppVisibility.bind(this)),
        this.m_mapOwners.delete(e));
    }
    EnsureOwnerSetExists(e) {
      let t = this.m_mapOwners.get(e);
      return (
        (t ||= (this.m_mapOwners.set(e, new Set()), this.m_mapOwners.get(e))), t
      );
    }
    DecrementAppVisibility(e) {
      let t = (this.m_mapVisible.get(e) ?? 0) - 1;
      t > 0 ? this.m_mapVisible.set(e, t) : this.m_mapVisible.delete(e);
    }
  },
  Oi = `H8RsG3p9zyI-`,
  ki = `-ayc8iJmBgg-`,
  Ai = `_6D2hAhDIwmY-`,
  ji = `ZP-iX4isxNw-`,
  Mi = `AzJ42SXvU7g-`,
  Ni = `DKOEqISmqI8-`,
  Pi = `TMYfiVXl17Q-`,
  Fi = `j5T-MrFgQ20-`,
  Ii = class e {
    m_curLocImageGroup = null;
    m_curLocImageGroupType = null;
    constructor() {
      i(this);
    }
    static async BDoesClanImageFileExistsOnCDNOrOrigin(e, t, n, r) {
      let i =
          N.COMMUNITY_BASE_URL +
          `gid/` +
          t.ConvertTo64BitString() +
          `/hasclanimagefile`,
        a = { image_hash_and_ext: n, lang: `` + r };
      return (
        (await Kr.default.get(i, { params: a, cancelToken: e && e.token })).data
          .success == 1
      );
    }
    SetPrimaryImageForImageGroup(e, t) {
      (this.m_curLocImageGroup &&
        this.m_curLocImageGroup.primaryImage.imageid == e.imageid &&
        t == this.m_curLocImageGroupType) ||
        ((this.m_curLocImageGroup = { primaryImage: e, localized_images: [] }),
        (this.m_curLocImageGroupType = t),
        (this.m_curLocImageGroup.localized_images = Bt(
          this.m_curLocImageGroup.localized_images,
          32,
          null,
        )));
    }
    GetPrimaryImageForImageGroup() {
      return this.m_curLocImageGroup?.primaryImage;
    }
    ClearImageGroup() {
      ((this.m_curLocImageGroup = null), (this.m_curLocImageGroupType = null));
    }
    GetLocalizedImageGroupForEdit() {
      return this.m_curLocImageGroup;
    }
    GetLocalizedImageGroupForEditAsURL(e, t) {
      if (this.m_curLocImageGroup) {
        let n = this.m_curLocImageGroup.primaryImage;
        return this.m_curLocImageGroup.localized_images[t]
          ? this.m_curLocImageGroup.localized_images[t]
          : T.GenerateURLFromHashAndExt(e, T.GetHashAndExt(n) ?? ``);
      }
      return null;
    }
    async DetermineAvailableLocalizationForGroup(n) {
      if (!this.m_curLocImageGroup) return;
      let r = this.m_curLocImageGroup.primaryImage,
        i = V.InitFromClanID(r.clanAccountID, N.EUNIVERSE),
        a = T.GetHashAndExt(r) ?? ``,
        o = [];
      for (let t = 0; t < 32; ++t)
        o.push(e.BDoesClanImageFileExistsOnCDNOrOrigin(n, i, a, t));
      let s = await Promise.all(o);
      t(() => {
        for (let e = 0; e < 32; ++e)
          s[e] &&
            (this.m_curLocImageGroup.localized_images[e] =
              T.GenerateURLFromHashAndExtAndLang(
                i,
                a,
                E.full,
                e,
                this.m_curLocImageGroupType ?? void 0,
              ));
      });
    }
    SetLocalizedImageGroupAtLang(e, t, n) {
      this.m_curLocImageGroup &&
        (this.m_curLocImageGroup.localized_images[e] = n
          ? T.GenerateURLFromHashAndExtAndLang(
              t,
              n,
              E.full,
              e,
              this.m_curLocImageGroupType ?? void 0,
            )
          : null);
    }
    AddLocalizeImageUploaded(e, t) {
      if (!this.m_curLocImageGroup) return;
      let n = this.m_curLocImageGroup.primaryImage;
      if (n?.image_hash == e) {
        let e = V.InitFromClanID(n.clanAccountID, N.EUNIVERSE),
          r = T.GetHashAndExt(n);
        r &&
          (this.m_curLocImageGroup.localized_images[t] =
            T.GenerateURLFromHashAndExtAndLang(
              e,
              r,
              E.full,
              t,
              this.m_curLocImageGroupType ?? void 0,
            ));
      }
    }
    GetAllLocalizedGroupImages() {
      return (
        (this.m_curLocImageGroup && this.m_curLocImageGroup.localized_images) ||
        []
      );
    }
    GetAllLocalizedGroupImageHashAndExts() {
      return this.GetAllLocalizedGroupImages()
        .filter(Boolean)
        .map((e) => T.GetHashAndExtFromURL(e));
    }
  };
un([u], Ii.prototype, `m_curLocImageGroup`, void 0);
var Q = new Ii();
function Li(e, t) {
  let n = Y.useRef(null),
    r = Y.useCallback(
      (t) => {
        t.currentTarget.files.length > 0 &&
          (e(t.currentTarget.files), (t.currentTarget.value = ``));
      },
      [e],
    ),
    i = Y.useCallback(() => n.current?.click(), []);
  return [
    Gr.createPortal(
      (0, X.jsx)(`form`, {
        onSubmit: zi,
        style: { display: `none` },
        children: (0, X.jsx)(`input`, {
          ...t,
          type: `file`,
          ref: n,
          onChange: r,
        }),
      }),
      window.document.body,
    ),
    i,
  ];
}
function Ri(e) {
  let [t, n] = Y.useState(!1);
  return [
    {
      onDragEnter: Y.useCallback((e) => {
        ((e.dataTransfer.files && e.dataTransfer.files[0]) ||
          (e.dataTransfer.types && e.dataTransfer.types[0] == `Files`)) &&
          n(!0);
      }, []),
      onDragLeave: Y.useCallback((e) => {
        _n(e) && n(!1);
      }, []),
      onDragEnd: Y.useCallback(() => n(!1), []),
      onDragOver: t ? zi : void 0,
      onDrop: Y.useCallback(
        (t) => {
          (t.dataTransfer.files?.length &&
            (e(t.dataTransfer.files, t),
            t.preventDefault(),
            t.stopPropagation()),
            n(!1));
        },
        [e],
      ),
    },
    t,
  ];
}
function zi(e) {
  e.preventDefault();
}
var Bi = `wxWVRBKbQ6Y-`,
  Vi = `_1hQVgn9Glyw-`,
  Hi = `OQ-ETv0yIhg-`,
  Ui = `wVGLukava5E-`;
function Wi(e) {
  let {
      onDropFiles: t,
      renderDesciption: n,
      elAdditonalButtons: r,
      elOverrideDragAndDropText: i,
    } = e,
    [a, o] = Ri(t),
    [s, c] = Li(t, {
      accept: `image/png, image/jpeg, image/gif, image/webp`,
      multiple: !0,
    });
  return (0, X.jsxs)(`div`, {
    ...a,
    className: I(o ? Vi : Bi, `DragAndDropContainer`),
    children: [
      n?.(),
      (0, X.jsx)(`div`, { children: i || M(`#ImagePicker_DragAndDrop`) }),
      (0, X.jsxs)(`div`, {
        className: Hi,
        children: [
          s,
          (0, X.jsxs)(`label`, {
            onClick: c,
            children: [
              (0, X.jsxs)(`span`, {
                children: [M(`#ImagePicker_OrBrowse`), ` `],
              }),
              (0, X.jsx)(`span`, {
                className: Ui,
                children: M(`#selectimage_select_file`),
              }),
            ],
          }),
        ],
      }),
      r,
      e.children,
    ],
  });
}
var Gi = `_5RINCHFuy0Y-`,
  Ki = `GWe0Hc-fT2A-`,
  qi = `Wmeqy6nXS1Y-`,
  Ji = `_698Kbr-wNSM-`,
  Yi = `_4l0OY5qTFkk-`,
  Xi = `_4StKqHsfdjg-`,
  Zi = `dp7SyRphVOo-`,
  Qi = `OoUlU8pBBN4-`;
function $i(e) {
  let {
      imageUploader: t,
      fnUploadComplete: n,
      elOverrideDragAndDropText: r,
      forceResolution: i,
      elAdditonalButtons: a,
      rgRealmList: o,
    } = e,
    [s, c] = d(() => [t.GetUploadImages(), lt.Get().GetCurEditLanguage()]),
    l = Y.useCallback(
      async (e) => {
        let n = Array.from(e),
          r = !0;
        for (let e = 0; e < n.length; e++) {
          let i = n[e],
            { language: a } = kt(i?.name, c);
          try {
            let n = Tt(a, c, o);
            ((r = await t.AddImageForLanguage(i, n)),
              r ||
                (console.error(
                  `ImageUploaderPanel.OnDropFiles: failed on i=` +
                    e +
                    ` file=` +
                    i.name,
                ),
                W(
                  (0, X.jsx)($t, {
                    strDescription: M(`#ImagePicker_Error`, i.name),
                  }),
                  window,
                )));
          } catch (e) {
            let t = hn(e);
            (console.error(
              `ImageUploaderPanel.OnDropFiles: ` + t.strErrorMsg,
              t,
            ),
              W(
                (0, X.jsx)($t, {
                  strDescription: M(`#EventError_Code`, t.strErrorMsg ?? ``),
                }),
                window,
              ));
          }
        }
        return r;
      },
      [c, t, o],
    ),
    u = Y.useMemo(
      () =>
        a instanceof Array
          ? a
          : [(0, X.jsx)(Y.Fragment, { children: a }, `elAdditonalButtons`)],
      [a],
    );
  return (
    d(() => s.map((e) => ({ a: e.GetCurrentImageOption(), b: e.language }))),
    (0, X.jsxs)(Wi, {
      onDropFiles: l,
      elAdditonalButtons: u,
      elOverrideDragAndDropText: r,
      children: [
        (0, X.jsx)(Y.Fragment, {
          children: (0, X.jsx)(`div`, {
            className: Ki,
            children: s.map((e) =>
              (0, X.jsx)(
                ta,
                {
                  asset: e,
                  forceResolution: i,
                  fnOnRemove: () => t.DeleteUploadImage(e),
                  languageRealms: o,
                },
                `arttabupload_` + e.filename + `_` + e.uploadTime,
              ),
            ),
          }),
        }),
        (0, X.jsx)(ea, {
          imageUploader: t,
          fnOnUploadImageRequested: async () => {
            let e = await t.UploadAllImages(i);
            n?.(e);
          },
        }),
      ],
    })
  );
}
function ea(e) {
  let { imageUploader: t, fnOnUploadImageRequested: n } = e,
    [r] = d(() => [t.GetUploadImages()]),
    i = r.some((e) => e.status == `pending`),
    a = r.some(
      (e) =>
        e.status == `waiting` ||
        e.status == `uploading` ||
        e.status == `processing`,
    );
  return (0, X.jsxs)(`div`, {
    style: { display: `flex` },
    className: qi,
    children: [
      !!r.length &&
        (0, X.jsx)(J, {
          style: { margin: `8px` },
          onClick: n,
          disabled: !i,
          children: M(`#ImageUpload_Upload`),
        }),
      !!r.length &&
        (0, X.jsx)(J, {
          style: { margin: `8px` },
          onClick: t.ClearImages,
          disabled: a,
          children: M(`#ImageUpload_Clear`),
        }),
    ],
  });
}
var ta = o(na);
function na(e) {
  let t = (t) => {
      if (t instanceof xt) {
        t.ResetImage();
        let n = window,
          r = (0, X.jsx)(Et, {
            ownerWin: n,
            uploadFile: t,
            forceResolution: e.forceResolution,
            fileType: e.forceFileType || 3,
          });
        ln(r, n, `CropModal`, { strTitle: M(`#ImageUpload_CropModalTitle`) });
      } else
        console.log(
          `ImageUploadEmbeddedDialog trying to crop non image`,
          t.fileType,
          JSON.stringify(t.GetCurrentImageOption()),
        );
    },
    { asset: n, fnOnRemove: r, languageRealms: i } = e,
    a = n.ImageOptions?.map((e) => {
      let t = e?.fnGetLabelText(),
        r;
      (e.bEnforceDimensions && (t += ` - ${e.width}x${e.height}`),
        e.bDeprecated &&
          ((t += ` ${M(`#ImageUpload_Deprecated`)}`),
          (r = M(`#ImageUpload_Deprecated_ttip`))));
      let i;
      return (
        (n.BIsOriginalMinimumDimensions(e) && n.FileTypeMatchesImageTypes(e)) ||
          (i = Gi),
        { label: t, data: e, strOptionClass: i, tooltip: r }
      );
    }).filter((e) => !e.data.bHiddenFromDropdown),
    o = {
      pending: M(`#ImageUpload_Pending`),
      waiting: M(`#ImageUpload_Waiting`),
      uploading: M(`#ImageUpload_Uploading`),
      processing: M(`#ImageUpload_Processing`),
      success: M(`#ImageUpload_SuccessCard`),
      failed: M(`#ImageUpload_Failed`),
    },
    s = n.BSupportsLanguages()
      ? aa(Zt.GetLanguageListForRealms(i ?? [xn.k_ESteamRealmGlobal]))
      : null,
    c = n.IsValidAssetType(e.forceResolution, e.forceFileType),
    l = n.status == `pending`,
    u = o[n.status];
  n.status == `pending` &&
    (c.needsCrop
      ? (u = M(`#ImageUpload_NeedsCrop`))
      : c.error && (u = M(`#ImageUpload_Invalid`)));
  let d,
    f = n.GetCurrentImageOption();
  return (
    f && (d = a?.find((e) => e.data.sKey == f.sKey)?.data),
    (d ||= a?.[0]?.data),
    (0, X.jsxs)(`div`, {
      className: Xi,
      children: [
        (0, X.jsx)(`div`, {
          className: Ji,
          onClick: () => r(n),
          children: (0, X.jsx)(en, {}),
        }),
        (0, X.jsx)(ra, { asset: n }),
        s &&
          (0, X.jsx)(H, {
            strDropDownClassName: `ZsXFGEgobIY-`,
            rgOptions: s,
            selectedOption: n.language,
            onChange: (e) => (n.language = e.data),
            disabled: !l,
          }),
        a &&
          a?.length > 1 &&
          (0, X.jsx)(H, {
            label: n.GetImageOptionLabel(),
            rgOptions: a,
            selectedOption: d,
            onChange: (e) => n.SetCurrentImageOption(e.data),
            disabled: !l,
          }),
        l &&
          c.warnings?.map((e, t) =>
            (0, X.jsx)(
              `div`,
              { className: `hb0m5mPiE2A-`, children: e },
              `warning${t}`,
            ),
          ),
        l &&
          c.messages?.map((e, t) =>
            (0, X.jsx)(
              `div`,
              { className: `CGM5a4V3nBU-`, children: e },
              `message${t}`,
            ),
          ),
        (0, X.jsxs)(`div`, {
          className: I({ [st]: !0, [Yi]: n.status == `failed` }),
          children: [
            u,
            At(n.status) &&
              (0, X.jsx)(`div`, {
                className: `RPxGbDpMPvc-`,
                children: (0, X.jsx)(O, { size: `small` }),
              }),
          ],
        }),
        (0, X.jsx)(`div`, { className: Yi, children: n.message }),
        l &&
          c.error &&
          (0, X.jsx)(`div`, { className: `_4l0OY5qTFkk-`, children: c.error }),
        l &&
          c.needsCrop &&
          (0, X.jsx)(Jt, {
            onClick: () => t(n),
            children: M(`#ImageUpload_OpenEditor`),
          }),
      ],
    })
  );
}
function ra(e) {
  let { asset: t } = e;
  return t.BIsVideo()
    ? (0, X.jsxs)(`div`, {
        className: Zi,
        onClick: (e) => W((0, X.jsx)(ia, { asset: t }), mn(e)),
        children: [
          (0, X.jsxs)(`span`, {
            className: Qi,
            children: [t.width, ` x `, t.height],
          }),
          (0, X.jsx)(`video`, {
            height: 120,
            controls: !1,
            autoPlay: !0,
            loop: !0,
            muted: !0,
            children: (0, X.jsx)(`source`, { src: t.dataUrl }),
          }),
        ],
      })
    : (0, X.jsx)(`div`, {
        className: Zi,
        style: { backgroundImage: `url(${t.dataUrl})` },
        children: (0, X.jsxs)(`span`, {
          className: Qi,
          children: [t.width, ` x `, t.height],
        }),
      });
}
function ia(e) {
  let { asset: t, closeModal: n } = e;
  return (0, X.jsx)(B, {
    bAlertDialog: !0,
    closeModal: n,
    bAllowFullSize: !0,
    children: (0, X.jsx)(`video`, {
      controls: !0,
      autoPlay: !0,
      loop: !0,
      muted: !0,
      children: (0, X.jsx)(`source`, { src: t.dataUrl }),
    }),
  });
}
function aa(e) {
  let t = [],
    n = [];
  for (let t of e) {
    if (t == 25) continue;
    let e = M(`#Language_` + R(t));
    n.push({ label: e, data: t });
  }
  return (
    n.sort((e, t) => e.label.localeCompare(t.label)),
    n.forEach((e) => t.push({ label: e.label, data: e.data })),
    n
  );
}
var oa = (function (e) {
    return (
      (e[(e.k_eInsertThumbnail = 1)] = `k_eInsertThumbnail`),
      (e[(e.k_eInsertFullImage = 2)] = `k_eInsertFullImage`),
      (e[(e.k_eShowImageGroup = 3)] = `k_eShowImageGroup`),
      (e[(e.k_eInsertVideo = 4)] = `k_eInsertVideo`),
      e
    );
  })({}),
  sa = `MBOGLVBsJno-`,
  ca = `W-3Dq3-54Lg-`,
  la = `quLSuE3pc1o-`,
  ua = `lnTEZ3RD-vc-`,
  da = `kpa9FPV-AL0-`,
  fa = `n8uggtUd8lI-`,
  pa = `PNoxLvZvnxs-`,
  ma = `iGpmTErZND8-`,
  ha = `hAZUPjOGGxE-`,
  ga = `crDJadcMi8A-`,
  _a = `AmP7BU2J8Pw-`;
function va(e) {
  let { fnSetImageSearch: t } = e,
    n = (0, Y.useRef)(null);
  return (0, X.jsx)(`div`, {
    className: _a,
    children: (0, X.jsx)(`input`, {
      ref: n,
      className: ga,
      type: `text`,
      placeholder: M(`#ImagePicker_Search`),
      onChange: (e) => t(e.currentTarget.value),
      onKeyDown: (e) => {
        e.key == `Escape` && (t(``), n.current && (n.current.value = ``));
      },
    }),
  });
}
var ya = Y.memo(function (e) {
  let {
    fileNameSearch: t,
    clanAccountID: n,
    imageInsertCallBack: r,
    fnOnExpandImage: i,
    showImageActions: a = !0,
    InternalOpenLocalizeImageGroup: o,
  } = e;
  return (0, X.jsx)(ba, {
    clanAccountID: n,
    fileNameSearch: t,
    children: (e, t) =>
      e.map((e) =>
        (0, X.jsx)(
          xa,
          {
            clanImage: e,
            searchStringHilight: t,
            imageInsertCallBack: r,
            showImageActions: a,
            fnOnOpenLocalizedImageGroup: o,
            OnImageClick: i,
          },
          e.imageid,
        ),
      ),
  });
});
function ba(e) {
  let { clanAccountID: t, fileNameSearch: n, children: r } = e,
    i = Dt(t),
    a = n.trim().toLowerCase() || ``,
    o = A.GetFilteredClanImagesList(i, a);
  if (o.length == 0) {
    let e = V.InitFromClanID(t, N.EUNIVERSE),
      n = A.GetLoadState(e);
    return n && n.loaded
      ? (0, X.jsx)(
          `div`,
          {
            className: da,
            children:
              a.length > 0
                ? M(`#ImagePicker_EmptySearch`)
                : M(`#ImagePicker_Empty`),
          },
          `ImagePicker_Result`,
        )
      : n && n.errMsg
        ? (0, X.jsx)(
            `div`,
            { className: fa, children: M(`#ImagePicker_Error`, n.errMsg) },
            `ImagePicker_Result`,
          )
        : (0, X.jsx)(
            `div`,
            { className: da, children: M(`#Loading`) },
            `ImagePicker_Result`,
          );
  }
  return r(o, a);
}
function xa(e) {
  let {
      clanImage: t,
      searchStringHilight: n,
      imageInsertCallBack: r,
      OnImageClick: i,
      showImageActions: a,
      fnOnOpenLocalizedImageGroup: o,
    } = e,
    [s, c] = Y.useState(!1),
    l = () => r(t, oa.k_eInsertFullImage),
    u = () => r(t, oa.k_eInsertVideo),
    d = () => r(t, oa.k_eInsertThumbnail),
    f = (e) => {
      t.url &&
        (e.dataTransfer.setData(`text`, t.url),
        A.GetClanImageDragListener().forEach((e) => {
          e(V.InitFromClanID(t.clanAccountID, N.EUNIVERSE), !0);
        }));
    },
    p = (e) => {
      t.url &&
        A.GetClanImageDragListener().forEach((e) => {
          e(V.InitFromClanID(t.clanAccountID, N.EUNIVERSE), !1);
        });
    },
    m = (e) => {
      W(
        (0, X.jsx)(B, {
          strTitle: M(`#ImagePicker_DeleteImageTitle`),
          strDescription: ``,
          onOK: g,
          onCancel: _,
          closeModal: _,
          children: (0, X.jsxs)(Y.Fragment, {
            children: [
              (0, X.jsx)(`div`, {
                children: M(`#ImagePicker_DeleteAreYouSure`, t.file_name ?? ``),
              }),
              (0, X.jsx)(`br`, {}),
              (0, X.jsx)(`br`, {}),
              (0, X.jsx)(`div`, { children: M(`#ImagePicker_DeleteWarning`) }),
            ],
          }),
        }),
        mn(e) ?? window,
      );
    },
    h = (e) => {
      (console.log(`ClanImageWrapper on delete error: ` + e),
        W(
          (0, X.jsx)($t, {
            strTitle: M(`#Error_FailureNotice`),
            strDescription: M(`#EventDisplay_DeleteEvent_Error`),
            children: (0, X.jsx)(`p`, { children: e }),
          }),
          window,
        ));
    },
    g = () => {
      c(!0);
      let e = V.InitFromClanID(t.clanAccountID, N.EUNIVERSE);
      A.DeleteClanImage(e, t)
        .then((e) => {
          (e.success != 1 && h(hn(e).strErrorMsg), c(!1));
        })
        .catch((e) => {
          (h(hn(e).strErrorMsg), c(!1));
        });
    },
    _ = () => {},
    v = () => {
      i && i(t);
    },
    y = t.file_name ? t.file_name : ``,
    b = Pt(n, y, String(t.imageid), pa),
    x = T.BIsClanImageVideo(t),
    S = a && !s && !x,
    C = a && !s && !x,
    ee = a && !s && x,
    te = a && !s && !x;
  return (0, X.jsx)(_t, {
    placeholderHeight: `100vh`,
    className: sa,
    rootMargin: `0px 0px 100% 0px`,
    children: (0, X.jsxs)(`div`, {
      className: ma,
      children: [
        (0, X.jsx)(`div`, {
          className: ca,
          style: { backgroundImage: x ? `` : `url( '${t.thumb_url}' )` },
          draggable: !0,
          onDragStart: f,
          onDragEnd: p,
          onDoubleClick: l,
          onClick: v,
          children: (0, X.jsx)(Ca, { clanImage: t, className: la }),
        }),
        S &&
          (0, X.jsx)(`span`, {
            className: `escPuFxqCbM-`,
            onClick: l,
            children: M(`#ImagePicker_FullSize`),
          }),
        s && (0, X.jsx)(O, { size: `medium`, className: `_9dVXPw6twXc-` }),
        C &&
          (0, X.jsx)(`span`, {
            className: `_9em3bZdejR0-`,
            onClick: d,
            children: M(`#ImagePicker_Thumbnail`),
          }),
        te &&
          o &&
          (0, X.jsx)(Sa, {
            bDeleting: s,
            clanImage: t,
            fnOnOpenLocalizedImageGroup: o,
          }),
        ee &&
          (0, X.jsx)(`span`, {
            className: `escPuFxqCbM-`,
            onClick: u,
            children: M(`#ImagePicker_Video`),
          }),
        !s &&
          (0, X.jsx)(`span`, {
            className: `LzW73RDKl40-`,
            onClick: m,
            children: (0, X.jsx)(`img`, {}),
          }),
        (0, X.jsx)(`div`, { className: ua, title: y, children: b }),
      ],
    }),
  });
}
function Sa(e) {
  let { clanImage: t, fnOnOpenLocalizedImageGroup: n, bDeleting: r } = e,
    { data: i } = qe(t.clanAccountID);
  return r || !i?.valve_admin
    ? null
    : (0, X.jsx)(`span`, {
        className: I(ha, nt),
        onClick: () => n?.(t),
        children: `(VO) ` + M(`#ImagePicker_Localized`),
      });
}
function Ca(e) {
  let { clanImage: t, className: n } = e;
  return T.BIsClanImageVideo(t)
    ? (0, X.jsx)(`video`, {
        autoPlay: !0,
        loop: !0,
        muted: !0,
        className: n,
        children: (0, X.jsx)(`source`, {
          src: t.url,
          type: `video/` + (t.file_type == 4 ? `mp4` : `webm`),
        }),
      })
    : null;
}
function wa(e) {
  let { clanSteamID: t, closeModal: n, OnClanImageSelected: r } = e,
    i = Y.useCallback(
      (e, t) => {
        (r?.(e, t), n?.());
      },
      [r, n],
    ),
    [a, o] = Y.useState(``);
  return (0, X.jsxs)(B, {
    strTitle: M(`#ImagePicker_Images`),
    strDescription: M(`#ImagePicker_DoubleClickToSelect`),
    bAlertDialog: !0,
    onOK: n,
    onCancel: n,
    children: [
      (0, X.jsx)(va, { fnSetImageSearch: o }),
      (0, X.jsx)(ya, {
        clanAccountID: t.GetAccountID(),
        fileNameSearch: a,
        imageInsertCallBack: i,
        showImageActions: !1,
      }),
    ],
  });
}
function Ta(e) {
  let { clanSteamID: t, OnClanImageSelected: n } = e;
  return (0, X.jsxs)(`div`, {
    className: Hi,
    children: [
      (0, X.jsxs)(`label`, {
        htmlFor: `clanimagedialog`,
        children: [
          (0, X.jsxs)(`span`, {
            children: [M(`#ImagePicker_PreviousImages`), ` `],
          }),
          (0, X.jsx)(`span`, {
            className: Ui,
            children: M(`#ImagePicker_PreviousImages2`),
          }),
        ],
      }),
      (0, X.jsx)(`input`, {
        style: { display: `none` },
        id: `clanimagedialog`,
        type: `button`,
        onClick: (e) => {
          W(
            (0, X.jsx)(wa, { clanSteamID: t, OnClanImageSelected: n }),
            mn(e) ?? window,
          );
        },
      }),
    ],
  });
}
function Ea(e) {
  let {
      clanSteamID: t,
      rgSupportArtwork: n,
      localizedPrimaryImage: r,
      bAllowPreviousClanImageSelection: i,
      fnSetImageURL: a,
      rgRealmList: o,
    } = e,
    [s] = d(() => [lt.Get().GetCurEditLanguage()]),
    c = Ot(t, n, r),
    l = e.uploaderOverride || c,
    [u, f] = Y.useState(!1),
    p = Y.useCallback(
      async (e, t) => {
        if (!u) {
          f(!0);
          try {
            let { language: t } = kt(e.file_name ?? ``, s),
              n = Tt(t, s, o);
            await l.AddExistingClanImage(e, n);
          } catch (e) {
            let t = hn(e);
            (console.error(`AddExistingClanImage: ` + t.strErrorMsg, t),
              W(
                (0, X.jsx)($t, {
                  strDescription: M(`#EventError_Code`, t.strErrorMsg ?? ``),
                }),
                window,
              ));
          }
          f(!1);
        }
      },
      [u, l, s, o],
    ),
    m = Y.useMemo(
      () =>
        i
          ? [
              [
                (0, X.jsx)(
                  Ta,
                  { clanSteamID: t, OnClanImageSelected: p },
                  `clanartworkpicker`,
                ),
              ],
            ]
          : null,
      [p, i, t],
    ),
    h = (e) => {
      for (let n of e) {
        let e = n.uploadResult;
        if (e?.origimagehash) {
          let t = Tt(e.language, s, o);
          Q.AddLocalizeImageUploaded(e.origimagehash, t);
        } else {
          let r = A.GetClanImageByImageHash(t, e?.image_hash ?? ``),
            i = n.image.GetCurrentImageOption();
          if (r && i) {
            let e = Tt(n.image.language, s, o);
            a(i.artworkType, r, e);
          }
        }
      }
    };
  return (0, X.jsx)($i, {
    ...e,
    imageUploader: l,
    rgRealmList: o,
    elAdditonalButtons: u
      ? [
          (0, X.jsx)(
            O,
            { position: `center`, size: `medium`, string: M(`#Loading`) },
            `throbbing`,
          ),
        ]
      : m,
    fnUploadComplete: h,
  });
}
var Da = `x0kXRDaNEsY-`,
  Oa = `tggLx72V-Ck-`,
  ka = `DVwf02s2GtI-`,
  Aa = `zREkqfL42-U-`,
  ja = `_7zBg1-UuADM-`,
  Ma = `TMQhyilc41c-`,
  Na = `t2inDYSKOto-`,
  Pa = `-FHzhwwvQvA-`,
  Fa = `ZUy8iSsvilc-`,
  Ia = `XRZj1OeBHRk-`,
  La = `_2lViMA09hm4-`,
  Ra = `BTC1IyUleCA-`,
  za = `lEWE2I7Rsj8-`,
  Ba = `_12sYjoMc9wE-`,
  Va = `_8hs8sf5-YPQ-`,
  Ha = `Hy2GxVyZVDA-`;
function Ua(e) {
  let {
      clanImage: t,
      closeModal: n,
      lang: r,
      fnOnArtworkLangChange: i,
      realms: a,
      fnLangHasData: o,
    } = e,
    [s, c] = (0, Y.useState)(r),
    l = V.InitFromClanID(t.clanAccountID, N.EUNIVERSE),
    u = d(() => T.GenerateURLFromHashAndExt(l, T.GetHashAndExt(t) ?? ``));
  return (0, X.jsx)(B, {
    strTitle: M(`#selectimage_change_artwork_lang_title`),
    strDescription: M(`#selectimage_change_artworl_lang_desc`),
    onOK: () => i?.(t, r, s),
    onCancel: n,
    closeModal: n,
    children: (0, X.jsxs)(`div`, {
      className: I(st, Oa),
      children: [
        (0, X.jsx)(`div`, {
          className: ka,
          children: (0, X.jsx)(`img`, { className: Da, src: u }),
        }),
        (0, X.jsx)(dt, {
          selectedLang: s,
          fnLangHasData: o,
          fnOnLanguageChanged: c,
          realms: a,
        }),
      ],
    }),
  });
}
function Wa(e) {
  if (!e) return e;
  let t = e.lastIndexOf(`.`);
  return t === -1 ? e : e.substring(0, t);
}
var Ga = `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAFo9M/3AAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAyJpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDUuMy1jMDExIDY2LjE0NTY2MSwgMjAxMi8wMi8wNi0xNDo1NjoyNyAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIgeG1sbnM6c3RSZWY9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZVJlZiMiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIENTNiAoV2luZG93cykiIHhtcE1NOkluc3RhbmNlSUQ9InhtcC5paWQ6NzcyREYxMUExREVBMTFFOUJFQTREQjZGQTJEQ0UzOTMiIHhtcE1NOkRvY3VtZW50SUQ9InhtcC5kaWQ6NzcyREYxMUIxREVBMTFFOUJFQTREQjZGQTJEQ0UzOTMiPiA8eG1wTU06RGVyaXZlZEZyb20gc3RSZWY6aW5zdGFuY2VJRD0ieG1wLmlpZDo3NzJERjExODFERUExMUU5QkVBNERCNkZBMkRDRTM5MyIgc3RSZWY6ZG9jdW1lbnRJRD0ieG1wLmRpZDo3NzJERjExOTFERUExMUU5QkVBNERCNkZBMkRDRTM5MyIvPiA8L3JkZjpEZXNjcmlwdGlvbj4gPC9yZGY6UkRGPiA8L3g6eG1wbWV0YT4gPD94cGFja2V0IGVuZD0iciI/Pmk/vzIAAAFiSURBVHjaYnz79i0DCDAB8X8gVgUIIEaoSBmIIQRkvAMIIBADJMUIxBVArI0sAAYAAQTTAwNlTEgcXZDpLFDOHCC+A8Sd6FoEAAIIJBAOZKxAEoTZmAPEKSxQSZitFVCz10D5O1iQdE4AYgsouwOKBUBWvAEyRKF+RQa+QLwFIIDQHYUM/gAxC8hfb6C6QTgLKvkaiGtAikBuUAHiD0g6QZJzob5gYUEz9jXUPU+AWAYWETDwG+o9mGQGLLAFoFbcBGJFIGaDagDHCrIV6ti8ArLCFoc3wf4HCDB84YANVEC9HwPEU4B4EiycQKEqgAUjx+F3INYHYkOoZh6YC0CeEUQLS2Qbi4HYCYgvQ8P8AhC3QOMaJRjRNf4C4m3QcP8ODd4QqM0dyIGEDgKgCtmgUf8dypeBamSERoEALi8sAuUnID4AxIegbHQA18OCRTKOlGgBeSECmuH+E4nfQPWAXQwAHbJ3VkYR2TIAAAAASUVORK5CYII=`;
function Ka(e) {
  let {
    clanSteamID: t,
    fnGetImageHash: n,
    fnLangHasData: r,
    fnOnRemoveImage: i,
  } = e;
  wt(t.GetAccountID());
  let a = Y.useMemo(() => {
      let e = [],
        t = Zt.GetLanguageListForRealms([
          xn.k_ESteamRealmGlobal,
          xn.k_ESteamRealmChina,
        ]);
      for (let r of t) {
        let t = n(r);
        if (t) {
          let n = R(r),
            i = M(`#Language_` + n);
          e.push({ lang: r, strLang: n, locLang: i, imgHash: t });
        }
      }
      return (
        (e = e.sort((e, t) =>
          e.locLang > t.locLang ? 1 : e.locLang < t.locLang ? -1 : 0,
        )),
        e
      );
    }, [n]),
    [o, s, c] = G();
  return (0, X.jsxs)(`div`, {
    className: Ra,
    children: [
      (0, X.jsx)(`div`, {
        className: za,
        children: M(`#selectimage_uploaded_languages`),
      }),
      (0, X.jsx)(`div`, {
        className: Fa,
        children: a.map((n) =>
          (0, X.jsx)(
            qa,
            { langData: n, ...e },
            `lang_select_` + t.GetAccountID() + ` ` + n.strLang,
          ),
        ),
      }),
      !!i &&
        (0, X.jsxs)(J, {
          className: `_1k0t2Q-C2OU-`,
          onClick: s,
          children: [
            M(`#Sale_RemoveAll`),
            (0, X.jsx)(Lt, { tooltip: M(`#Sale_RemoveAll_Tooltip`) }),
          ],
        }),
      (0, X.jsx)(P, {
        active: o,
        children: (0, X.jsx)(B, {
          strTitle: M(`#Dialog_AreYouSure`),
          strDescription: M(`#ImageUpload_DeleteAll_Confirm`),
          closeModal: c,
          onOK: () => {
            for (let e = 0; e < 32; e++) r && i && r(e) && i(e);
          },
        }),
      }),
    ],
  });
}
function qa(e) {
  let {
      clanSteamID: t,
      langData: n,
      langOverride: r,
      fnOnLanguagePreviewChange: i,
      fnOnArtworkLangChange: a,
      fnOnRemoveImage: o,
    } = e,
    [s, c] = d(() => {
      let e = A.GetClanImageByImageHash(t, n.imgHash),
        i = ``;
      e &&
        (i = T.GenerateURLFromHashAndExtAndLang(
          t,
          T.GetHashAndExt(e),
          E.full,
          n.lang,
        ));
      let a = ja;
      return (r != n.lang && (a = n.imgHash ? Aa : Ma), [i, a]);
    });
  return (0, X.jsxs)(`div`, {
    id: n.strLang,
    className: Na,
    onClick: (e) => {
      let t = z(e.currentTarget.id);
      i(t);
    },
    children: [
      (0, X.jsx)(`div`, { className: c, children: n.locLang }),
      (0, X.jsxs)(`span`, {
        className: Pa,
        children: [
          !!s &&
            (0, X.jsx)(`a`, {
              href: s,
              target: `_blank`,
              children: (0, X.jsx)(cn, {
                toolTipContent: M(`#selectimage_viewimage_ttip`),
                children: qt(),
              }),
            }),
          !!a && (0, X.jsx)(Ja, { ...e }),
          !!o && (0, X.jsx)(Ya, { fnOnRemoveImage: o, langData: n }),
        ],
      }),
    ],
  });
}
function Ja(e) {
  let {
      clanSteamID: t,
      langData: n,
      fnOnArtworkLangChange: r,
      fnGetImageHash: i,
      fnLangHasData: a,
      realms: o,
    } = e,
    [s, c, l] = G(),
    u = d(() => {
      let e = i(n.lang);
      return (
        F(
          !e || !e.includes(`.`),
          `ChangeLanguageButton: Unexpected File Extension: ` + e,
        ),
        A.GetClanImageByImageHash(t, e)
      );
    });
  if (!u) console.error(`image does not exists on server`);
  else
    return (0, X.jsxs)(X.Fragment, {
      children: [
        (0, X.jsx)(cn, {
          toolTipContent: M(`#selectimage_reassign_image_ttip`),
          children: (0, X.jsx)(`img`, {
            "data-lang": n.lang,
            src: Ga,
            onClick: () => c(),
          }),
        }),
        (0, X.jsx)(q, {
          children: (0, X.jsx)(P, {
            active: s,
            children: (0, X.jsx)(Ua, {
              clanImage: u,
              lang: n.lang,
              fnOnArtworkLangChange: r,
              fnLangHasData: a,
              realms: o,
              closeModal: l,
            }),
          }),
        }),
      ],
    });
}
function Ya(e) {
  let { fnOnRemoveImage: t, langData: n } = e,
    [r, i, a] = G();
  return (0, X.jsxs)(X.Fragment, {
    children: [
      (0, X.jsx)(cn, {
        toolTipContent: M(`#selectimage_delete_image_ttip`),
        children: (0, X.jsx)(`img`, {
          "data-lang": n.lang,
          src: jn,
          onClick: i,
        }),
      }),
      (0, X.jsx)(q, {
        children: (0, X.jsx)(P, {
          active: r,
          children: (0, X.jsx)(B, {
            strTitle: M(`#selectimage_remove_image`),
            strDescription: M(
              `#selectimage_remove_details`,
              M(`#Language_` + R(n.lang)),
            ),
            onOK: () => {
              t(n.lang);
            },
            closeModal: a,
          }),
        }),
      }),
    ],
  });
}
var Xa = `dGiOZKKuxfQ-`,
  Za = `h7-04bl97uc-`,
  Qa = `MhIotXf5RFA-`,
  $a = `mSMnUkR7SZM-`,
  eo = `aWAciZoU3Zo-`,
  to = `_8AV36Rh-Ve4-`,
  no = `lxYifi3D8mU-`,
  ro = `MwNTpeRZ8FM-`,
  io = `RdR4GEnIG5Q-`,
  ao = `epGy6XXAGPQ-`;
function oo(e) {
  let {
      event: t,
      spotlightURLOverride: n,
      fnHandleOpenEvent: r,
      fnImageFailureCallback: i,
      fnFilterImageURLsForKnownFailures: a,
      langOverride: o,
    } = e,
    s = Ze(),
    c = Y.useCallback(
      (e) => {
        (e.preventDefault(), r && r(t));
      },
      [t, r],
    ),
    l = o || z(N.LANGUAGE),
    [u, f, p] = d(() => [
      t.GetSummaryWithFallback(l),
      t.GetNameWithFallback(l),
      t.BShowLibrarySpotlightText(),
    ]),
    m = `spotlight`,
    h = E.spotlight_main;
  (t.appid == 2434320 || N.EUNIVERSE == 2) &&
    ((m = s
      ? `localized_store_app_spotlight_mobile`
      : `localized_store_app_spotlight`),
    (h = E.full));
  let g = mt(n === void 0 ? t : void 0, m, l, h) ?? (n === void 0 ? [] : [n]);
  a && g && (g = a(g));
  let _ = u.replace(/https:\/\/[^ ]*/gi, ``).trimLeft();
  return (0, X.jsx)(Y.Fragment, {
    children: (0, X.jsx)(`div`, {
      className: io,
      ref: e.containerRef,
      children: (0, X.jsxs)(an, {
        className: I(ao, Xa),
        onActivate: c,
        focusable: !0,
        children: [
          (0, X.jsx)(`div`, {
            className: no,
            children: (0, X.jsx)(Ke, {
              className: ro,
              rgSources: g,
              onIncrementalError: (e, t, n) => i && i(t),
            }),
          }),
          (0, X.jsxs)(`div`, {
            className: Za,
            children: [
              (0, X.jsx)(Ke, {
                className: Qa,
                rgSources: g,
                onIncrementalError: (e, t, n) => i && i(t),
              }),
              (0, X.jsx)(`div`, { className: to }),
              (0, X.jsx)(`div`, {
                className: eo,
                children:
                  p &&
                  (0, X.jsxs)(`div`, {
                    className: `Kirdf-ZVux8-`,
                    children: [
                      (0, X.jsx)(Ke, {
                        className: `D6QCZmpoq5M-`,
                        rgSources: g,
                        onIncrementalError: (e, t, n) => i && i(t),
                      }),
                      (0, X.jsxs)(`div`, {
                        className: `SPJgXF8Oqn4-`,
                        children: [
                          (0, X.jsx)(`div`, {
                            className: `mTAOqZLWhOo-`,
                            children: f,
                          }),
                          (0, X.jsx)(`div`, {
                            className: `_9RjQ-a9Uc6o-`,
                            children: _,
                          }),
                        ],
                      }),
                    ],
                  }),
              }),
            ],
          }),
          (0, X.jsx)(`div`, { className: $a }),
        ],
      }),
    }),
  });
}
var so = `JMbtQkd0K8E-`,
  co = `snS7KDov-nE-`,
  lo = `nvWdGclp6FI-`,
  uo = `xK18jc4N1cw-`,
  fo = `IQEedJq4bc8-`,
  po = `fCimlPrmscM-`,
  mo = `e6k9OpDXG-Q-`,
  ho = `seprbrMSMhI-`,
  go = `_4CNssq7QFLI-`,
  _o = `yzbYtn5vgZU-`,
  vo = `idlQxtNGVBg-`,
  yo = `mELVvJo8G3c-`,
  bo = `fF5tI3UN-YY-`;
function xo(e) {
  let {
      langOverride: t,
      artworkType: n,
      fnOnLanguagePreviewChange: r,
      clanSteamID: i,
      eventModel: a,
      partnerEventStore: o,
      fnOnRemoveImage: s,
      fnOnArtworkLangChange: c,
      realms: l,
      fnLangHasData: u,
      fnGetImageHashAndExt: f,
    } = e,
    p = f(n, t),
    m = p ? T.GenerateURLFromHashAndExtAndLang(i, p, E.full, t) : ``,
    [h] = d(() => [Ao(n, f)]);
  return h == 0
    ? (0, X.jsxs)(`div`, {
        className: ka,
        children: [
          n === `capsule` &&
            (0, X.jsx)(wo, {
              imgURL: N.IMG_URL + `events/defaults/default_img_cover.jpg`,
              eventModel: a,
            }),
          n === `background` &&
            (0, X.jsx)(To, {
              imgURL: N.IMG_URL + `events/defaults/default_img_header.jpg`,
              lang: t,
              eventModel: a,
              partnerEventStore: o,
            }),
          !![
            `spotlight`,
            `localized_store_app_spotlight`,
            `localized_store_app_spotlight_mobile`,
          ].includes(n) &&
            (0, X.jsx)(So, { langOverride: t, artworkType: n, eventModel: a }),
          (0, X.jsx)(`div`, { children: M(`#EventEditor_ArtworkMissing`) }),
        ],
      })
    : (0, X.jsxs)(`div`, {
        className: ka,
        children: [
          n === `capsule` &&
            (0, X.jsx)(wo, { imgURL: m, eventModel: a, langOverride: t }),
          n === `background` &&
            (0, X.jsx)(To, {
              imgURL: m,
              lang: t,
              eventModel: a,
              partnerEventStore: o,
            }),
          n === `spotlight` && (0, X.jsx)(Eo, { imgURL: m, event: a, lang: t }),
          n === `localized_store_app_spotlight` &&
            (0, X.jsx)(Eo, { imgURL: m, event: a, lang: t }),
          n === `localized_store_app_spotlight_mobile` &&
            (0, X.jsx)(Eo, { imgURL: m, event: a, lang: t }),
          (n === `broadcast_left` || n === `broadcast_right`) &&
            (0, X.jsx)(Do, {
              imgURL: m,
              side: n === `broadcast_right` ? `right` : `left`,
            }),
          n === `sale_header` && (0, X.jsx)(Oo, { imgURL: m }),
          n === `sale_secondary_background` && (0, X.jsx)(Oo, { imgURL: m }),
          n === `sale_overlay` && (0, X.jsx)(ko, { imgURL: m }),
          pe.includes(n) &&
            (0, X.jsx)(`img`, {
              className: `_1MBhWd0--I8-`,
              src: Q.GetLocalizedImageGroupForEditAsURL(i, t) ?? void 0,
            }),
          n === `product_banner` && (0, X.jsx)($, { imgURL: m }),
          n === `product_mobile_banner` && (0, X.jsx)($, { imgURL: m }),
          n === `sale_logo` && (0, X.jsx)($, { imgURL: m }),
          n === `sale_cross_promo_logo` && (0, X.jsx)($, { imgURL: m }),
          n === `bestofyear_banner` && (0, X.jsx)($, { imgURL: m }),
          n === `bestofyear_banner_mobile` && (0, X.jsx)($, { imgURL: m }),
          (0, X.jsx)(Ka, {
            langOverride: t,
            clanSteamID: i,
            fnOnLanguagePreviewChange: r,
            fnOnRemoveImage: s,
            fnOnArtworkLangChange: c,
            realms: l,
            fnLangHasData: u,
            fnGetImageHash: (e) => Wa(f(n, e) ?? ``),
          }),
        ],
      });
}
function So(e) {
  let { artworkType: t, langOverride: n, eventModel: r } = e,
    i = jt[t],
    a = Y.useMemo(
      () => Co(M(`#EventEditor_ArtworkType_` + t), `${i.width} X ${i.height}`),
      [i.height, i.width, t],
    );
  return (0, X.jsx)(Eo, { lang: n, imgURL: a, event: r });
}
function Co(e, t) {
  let n = document.createElement(`canvas`);
  ((n.width = 780), (n.height = 200));
  let r = n.getContext(`2d`);
  for (let e = 0; e < 200; e += 20)
    for (let t = 0; t < 780; t += 20)
      ((r.fillStyle = (t / 20 + e / 20) % 2 == 0 ? `#a405e3ff` : `#000000`),
        r.fillRect(t, e, 20, 20));
  let i = r.createLinearGradient(0, 0, 780, 0);
  (i.addColorStop(0, `rgba(32,32,32,0.8)`),
    i.addColorStop(1, `rgba(60,60,60,0.8)`),
    (r.fillStyle = i),
    r.fillRect(0, 0, 780, 200));
  let a = r.createRadialGradient(390, 100, 0, 390, 100, 650);
  return (
    a.addColorStop(0, `rgba(0,0,0,0)`),
    a.addColorStop(1, `rgba(0,0,0,0.6)`),
    (r.fillStyle = a),
    r.fillRect(0, 0, 780, 200),
    (r.fillStyle = `#fff`),
    (r.font = `32px Arial`),
    (r.textAlign = `center`),
    (r.textBaseline = `middle`),
    r.fillText(e, 390, 80),
    t && ((r.font = `18px Arial`), r.fillText(t, 390, 125)),
    n.toDataURL(`image/png`)
  );
}
function wo(e) {
  let { imgURL: t, eventModel: n, langOverride: r } = e,
    i = ut();
  return (0, X.jsx)(`div`, {
    style: { display: `flex`, width: `304px` },
    children: (0, X.jsx)(Pe, {
      event: n,
      imageURLOverride: t,
      langOverride: r ?? i,
    }),
  });
}
function To(e) {
  let { lang: t, eventModel: n, partnerEventStore: r } = e,
    i = nn(),
    [a, o, s, c, l] = d(() => [
      n.GetNameWithFallback(t),
      n.GetDescriptionWithFallback(t),
      n.GetSubTitleWithLanguageFallback(t),
      n.type,
      n.AnnouncementGID,
    ]),
    u = o
      ? (0, X.jsx)(Ye, {
          text: o || ``,
          showErrorInfo: !1,
          event: n,
          languageOverride: lt.Get().GetCurEditLanguage(),
        })
      : M(`#selectimage_display_event_body`);
  return (0, X.jsxs)(`div`, {
    className: so,
    children: [
      (0, X.jsx)(`div`, {
        className: co,
        children: M(`#selectimage_preview_title_1`),
      }),
      (0, X.jsx)(`div`, {
        className: I(lo, `DetailPageExample`),
        children: (0, X.jsxs)(`div`, {
          className: uo,
          children: [
            (0, X.jsx)(`div`, {
              className: fo,
              children: (0, X.jsx)(`img`, { src: e.imgURL }),
            }),
            (0, X.jsx)(`div`, {
              className: po,
              children: (0, X.jsxs)(`div`, {
                className: mo,
                children: [
                  (0, X.jsx)(`div`, {
                    className: ho,
                    children: a || M(`#selectimage_display_event_title`),
                  }),
                  (0, X.jsx)(`div`, {
                    className: go,
                    children: s || M(`#selectimage_display_event_subtitle`),
                  }),
                  (0, X.jsx)(`div`, { className: _o, children: u }),
                ],
              }),
            }),
          ],
        }),
      }),
      c != 12 &&
        (0, X.jsxs)(Y.Fragment, {
          children: [
            (0, X.jsx)(`div`, { className: `y-gExtn9yi8-` }),
            (0, X.jsx)(`div`, {
              className: `snS7KDov-nE-`,
              children: M(`#selectimage_preview_title_2`),
            }),
            (0, X.jsx)(`div`, {
              className: I(`nvWdGclp6FI-`, `DetailPageExample`),
              children: (0, X.jsx)(`div`, {
                className: `wm--jcPYtBE-`,
                children: (0, X.jsx)(
                  Je,
                  {
                    event: n,
                    emoticonStore: i,
                    partnerEventStore: r,
                    headerClassnames: `editor`,
                    langOverride: t,
                    bDisableBroadcastPlayer: !0,
                  },
                  l,
                ),
              }),
            }),
          ],
        }),
    ],
  });
}
var Eo = (e) => {
    let [t] = Nt(e.event.appid, { include_assets: !0 });
    if (!t) return null;
    let n = t.GetName(),
      r = t.GetAssets()?.GetCommunityIconURL();
    return (0, X.jsx)(`div`, {
      className: vo,
      children: (0, X.jsx)(oo, {
        event: e.event,
        strDisplayName: n ?? ``,
        gameIconUrl: r,
        spotlightURLOverride: e.imgURL,
        langOverride: e.lang,
      }),
    });
  },
  Do = (e) => {
    let t = [
      (0, X.jsx)(`img`, { src: e.imgURL }, `img`),
      (0, X.jsx)(`div`, { className: Va }, `video`),
    ];
    return (
      e.side === `right` && t.reverse(),
      (0, X.jsx)(`div`, { className: yo, children: t })
    );
  },
  Oo = (e) =>
    (0, X.jsx)(`div`, {
      className: bo,
      children: (0, X.jsx)(`img`, { style: { width: `100%` }, src: e.imgURL }),
    }),
  ko = (e) =>
    (0, X.jsx)(`div`, {
      className: bo,
      children: (0, X.jsx)(`img`, { style: { width: `100%` }, src: e.imgURL }),
    }),
  $ = (e) =>
    (0, X.jsx)(`div`, {
      className: bo,
      children: (0, X.jsx)(`img`, { style: { width: `100%` }, src: e.imgURL }),
    });
function Ao(e, t) {
  let n = 0;
  for (let r = 0; r < 32; ++r) (t(e, r)?.length ?? 0) > 0 && (n += 1);
  return n;
}
var jo = `https://partner.steamgames.com/doc/store/localization#supported_languages`;
function Mo(e) {
  let {
      artworkType: t,
      headerHint: n,
      appid: r,
      fnToggleMinimize: i,
      realms: a,
      eventModel: o,
      fnLangHasData: s,
      fnGetImageHashAndExt: c,
      fnSetImageURL: l,
      partnerEventStore: u,
    } = e,
    [f] = Nt(r, { include_assets: !0 }),
    [p, m, h] = d(() => [
      o?.GetEventType(),
      o?.BHasTag(`vo_marketing_message`),
      o?.BHasSaleEnabled(),
    ]),
    g = p == 36,
    _ = null;
  n === 2
    ? (_ = (0, X.jsx)(`span`, {
        style: { color: `#C6512B` },
        children: M(`#EventEditor_Required`),
      }))
    : n === 1
      ? (_ = (0, X.jsx)(`span`, {
          style: { color: `#D7BC86` },
          children: M(`#EventEditor_Suggested`),
        }))
      : n === 3 &&
        (_ = (0, X.jsx)(`span`, {
          style: { color: `#D7BC86` },
          children: M(`#EventEditor_Requested`),
        }));
  let v = null;
  t === `capsule`
    ? (v = g
        ? (0, X.jsxs)(X.Fragment, {
            children: [
              (0, X.jsxs)(`p`, {
                children: [
                  (0, X.jsx)(`strong`, {
                    children: M(`#selectimage_tip_design_title`),
                  }),
                  `: `,
                  M(`#selectimage_tip_capsule_creatorhome_1`),
                ],
              }),
              (0, X.jsxs)(`p`, {
                children: [
                  (0, X.jsx)(`strong`, {
                    children: M(`#selectimage_tip_usage_title`),
                  }),
                  `: `,
                  M(`#selectimage_tip_capsule_creatorhome_2`),
                ],
              }),
            ],
          })
        : (0, X.jsxs)(X.Fragment, {
            children: [
              !!m &&
                (0, X.jsxs)(`div`, {
                  className: `GF-R3pK6u-A-`,
                  children: [
                    (0, X.jsx)(`p`, {
                      children: M(`#PartnerEvent_MM_ArtworkTip`),
                    }),
                    (0, X.jsx)(`p`, {
                      children: (0, X.jsx)(`a`, {
                        href: `${N.PARTNER_BASE_URL}doc/store/assets/promos#popup_update`,
                        children: M(`#PartnerEvent_MM_LearnMore`),
                      }),
                    }),
                  ],
                }),
              (0, X.jsxs)(`p`, {
                children: [
                  (0, X.jsx)(`strong`, {
                    children: M(`#selectimage_tip_design_title`),
                  }),
                  `: `,
                  M(
                    h
                      ? `#selectimage_tip_capsule_sale_1`
                      : `#selectimage_tip_capsule_1`,
                  ),
                ],
              }),
              (0, X.jsxs)(`p`, {
                children: [
                  (0, X.jsx)(`strong`, {
                    children: M(`#selectimage_tip_usage_title`),
                  }),
                  `: `,
                  M(
                    h
                      ? `#selectimage_tip_capsule_sale_2`
                      : `#selectimage_tip_capsule_2`,
                  ),
                ],
              }),
            ],
          }))
    : t === `background`
      ? (v = (0, X.jsx)(X.Fragment, {
          children: (0, X.jsxs)(`p`, {
            children: [
              (0, X.jsx)(`strong`, {
                children: M(`#selectimage_tip_design_title`),
              }),
              `: `,
              M(
                h
                  ? `#selectimage_tip_background_sale_1`
                  : `#selectimage_tip_background_1`,
              ),
            ],
          }),
        }))
      : t === `spotlight` || t === `localized_store_app_spotlight`
        ? (v = (0, X.jsx)(X.Fragment, {
            children: (0, X.jsxs)(`p`, {
              children: [
                (0, X.jsx)(`strong`, {
                  children: M(`#selectimage_tip_usage_title`),
                }),
                `: `,
                M(`#selectimage_tip_store_spotlight_1`),
              ],
            }),
          }))
        : t === `localized_store_app_spotlight_mobile`
          ? (v = (0, X.jsx)(X.Fragment, {
              children: (0, X.jsxs)(`p`, {
                children: [
                  (0, X.jsx)(`strong`, {
                    children: M(`#selectimage_tip_usage_title`),
                  }),
                  `: `,
                  M(`#selectimage_tip_store_mobile_spotlight`),
                ],
              }),
            }))
          : t === `broadcast_left` || t === `broadcast_right`
            ? (v = (0, X.jsx)(X.Fragment, {
                children: (0, X.jsx)(`p`, {
                  children: M(`#selectimage_tip_broadcast_1`),
                }),
              }))
            : t === `sale_header`
              ? (v = (0, X.jsxs)(X.Fragment, {
                  children: [
                    (0, X.jsx)(`div`, {
                      className: it,
                      children: M(`#selectimage_tip_required_title`),
                    }),
                    (0, X.jsxs)(`p`, {
                      children: [
                        (0, X.jsx)(`b`, {
                          children: M(`#selectimage_tip_usage_title`),
                        }),
                        `: `,
                        M(`#selectimage_tip_sale_header_1`),
                      ],
                    }),
                    (0, X.jsxs)(`p`, {
                      children: [
                        (0, X.jsx)(`b`, {
                          children: M(`#selectimage_tip_design_title`),
                        }),
                        `: `,
                        M(`#selectimage_tip_sale_header_2`),
                      ],
                    }),
                    (0, X.jsx)(`p`, {
                      children: M(`#selectimage_tip_sale_header_4`),
                    }),
                    (0, X.jsxs)(`p`, {
                      children: [
                        (0, X.jsx)(`b`, {
                          children: M(`#selectimage_tip_template_title`),
                        }),
                        `: `,
                        (0, X.jsx)(`a`, {
                          href: `https://www.dropbox.com/scl/fo/mhf604o6bdbcfr1scq7bx/h?rlkey=9bk0ggiwuvs4o1jdnej4xsy0c&dl=0`,
                          children: M(`#selectimage_tip_sale_header_3`),
                        }),
                      ],
                    }),
                    (0, X.jsx)(`br`, {}),
                  ],
                }))
              : t === `hero`
                ? f &&
                  (v = (0, X.jsxs)(X.Fragment, {
                    children: [
                      (0, X.jsx)(`p`, {
                        children: M(`#selectimage_tip_hero_1`),
                      }),
                      !f.GetAssets()?.GetLibraryHeroURL() &&
                        (0, X.jsx)(`p`, {
                          className: `_9rhLFCwqjPg-`,
                          children: M(`#EventEdtior_ArtworkType_hero_warning`),
                        }),
                    ],
                  }))
                : t === `localized_image_group` ||
                    t === `link_capsule` ||
                    t === `sale_section_title` ||
                    t === `schedule_track_art` ||
                    t === `localized_background_art`
                  ? (v = (0, X.jsxs)(X.Fragment, {
                      children: [
                        (0, X.jsx)(`p`, {
                          children: M(`#ImagePickerLoc_Desc`),
                        }),
                        (0, X.jsx)(`p`, {
                          children: fn(
                            `#ImagePickerLoc_Files`,
                            (0, X.jsx)(`a`, {
                              href: jo,
                              target: N.IN_CLIENT ? void 0 : `_blank`,
                              children: M(`#ImagePickerLoc_URL`),
                            }),
                          ),
                        }),
                      ],
                    }))
                  : t === `product_banner`
                    ? (v = (0, X.jsxs)(X.Fragment, {
                        children: [
                          (0, X.jsx)(`div`, {
                            className: k,
                            children: M(`#selectimage_tip_optional_title`),
                          }),
                          (0, X.jsxs)(`p`, {
                            children: [
                              (0, X.jsx)(`b`, {
                                children: M(`#selectimage_tip_usage_title`),
                              }),
                              `: `,
                              M(`#selectimage_tip_sale_product_banner`),
                            ],
                          }),
                        ],
                      }))
                    : t === `product_mobile_banner` ||
                        t === `product_banner_override` ||
                        t === `product_mobile_banner_override`
                      ? (v = (0, X.jsxs)(X.Fragment, {
                          children: [
                            (0, X.jsx)(`div`, {
                              className: k,
                              children: M(`#selectimage_tip_optional_title`),
                            }),
                            (0, X.jsxs)(`p`, {
                              children: [
                                (0, X.jsx)(`b`, {
                                  children: M(`#selectimage_tip_usage_title`),
                                }),
                                `: `,
                                M(`#selectimage_tip_sale_product_banner`),
                                t === `product_mobile_banner` &&
                                  (0, X.jsxs)(`span`, {
                                    children: [
                                      `  `,
                                      M(
                                        `#selectimage_tip_sale_product_banner_mobile`,
                                      ),
                                    ],
                                  }),
                              ],
                            }),
                          ],
                        }))
                      : t === `tab_bar_background`
                        ? (v = (0, X.jsxs)(X.Fragment, {
                            children: [
                              (0, X.jsxs)(`p`, {
                                children: [
                                  (0, X.jsx)(`strong`, {
                                    children: M(
                                      `#selectimage_tip_design_title`,
                                    ),
                                  }),
                                  `:`,
                                  M(`#Sale_Tabs_Background_Design`),
                                ],
                              }),
                              (0, X.jsxs)(`p`, {
                                children: [
                                  (0, X.jsx)(`strong`, {
                                    children: M(`#selectimage_tip_usage_title`),
                                  }),
                                  `:`,
                                  M(`#Sale_Tabs_Background_Usage`),
                                ],
                              }),
                            ],
                          }))
                        : t === `sale_logo`
                          ? (v = (0, X.jsxs)(X.Fragment, {
                              children: [
                                (0, X.jsx)(`div`, {
                                  className: k,
                                  children: M(
                                    `#selectimage_tip_optional_title`,
                                  ),
                                }),
                                (0, X.jsxs)(`p`, {
                                  children: [
                                    (0, X.jsx)(`b`, {
                                      children: M(
                                        `#selectimage_tip_usage_title`,
                                      ),
                                    }),
                                    `: `,
                                    M(`#selectimage_tip_pageLogo`),
                                  ],
                                }),
                              ],
                            }))
                          : t === `sale_cross_promo_logo`
                            ? (v = (0, X.jsxs)(X.Fragment, {
                                children: [
                                  (0, X.jsx)(`div`, {
                                    className: k,
                                    children: M(
                                      `#selectimage_tip_optional_title`,
                                    ),
                                  }),
                                  (0, X.jsxs)(`p`, {
                                    children: [
                                      (0, X.jsx)(`b`, {
                                        children: M(
                                          `#selectimage_tip_usage_title`,
                                        ),
                                      }),
                                      `: `,
                                      M(
                                        `#selectimage_tip_sale_cross_promo_logo`,
                                      ),
                                    ],
                                  }),
                                ],
                              }))
                            : t === `sale_secondary_background`
                              ? (v = (0, X.jsxs)(X.Fragment, {
                                  children: [
                                    (0, X.jsx)(`div`, {
                                      className: k,
                                      children: M(
                                        `#selectimage_tip_optional_title`,
                                      ),
                                    }),
                                    (0, X.jsxs)(`p`, {
                                      children: [
                                        (0, X.jsx)(`b`, {
                                          children: M(
                                            `#selectimage_tip_usage_title`,
                                          ),
                                        }),
                                        `: `,
                                        M(
                                          `#selectimage_tip_sale_secondary_background`,
                                        ),
                                      ],
                                    }),
                                  ],
                                }))
                              : (t === `bestofyear_banner` ||
                                  t === `bestofyear_banner_mobile`) &&
                                (v = (0, X.jsxs)(X.Fragment, {
                                  children: [
                                    (0, X.jsx)(`div`, {
                                      className: it,
                                      children: M(
                                        `#selectimage_tip_required_title`,
                                      ),
                                    }),
                                    (0, X.jsxs)(`p`, {
                                      children: [
                                        (0, X.jsx)(`b`, {
                                          children: M(
                                            `#selectimage_tip_usage_title`,
                                          ),
                                        }),
                                        `: `,
                                        M(`#selectimage_tip_bestofyear`),
                                      ],
                                    }),
                                  ],
                                }));
  let y = jt[e.artworkType].width,
    b = jt[e.artworkType].height;
  return (0, X.jsxs)(`div`, {
    id: e.id,
    className: Ba,
    children: [
      !!e.title &&
        (0, X.jsxs)(`div`, {
          className: I(`Y63LZFKwGXE-`, i && `tU9SaxlQ-9k-`),
          onClick: i,
          children: [
            e.title,
            (0, X.jsx)(`span`, { children: `\xA0` }),
            _,
            i &&
              (0, X.jsx)(An, {
                bIsMinimized: !!e.bIsMinimized,
                fnToggleMinimize: i,
              }),
          ],
        }),
      !e.bIsMinimized &&
        (0, X.jsxs)(`div`, {
          className: I(`XRZj1OeBHRk-`, `hvd5bQPy4pQ-`),
          children: [
            v,
            !!(y && b) &&
              (0, X.jsxs)(`p`, {
                children: [
                  (0, X.jsx)(`b`, {
                    children: M(`#selectimage_tip_dimensions_title`),
                  }),
                  `:\xA0`,
                  fn(`#selectimage_tip1`, Ct(y), Ct(b)),
                ],
              }),
            !!e.strWarning &&
              (0, X.jsx)(`div`, {
                children: (0, X.jsx)(`p`, {
                  className: `n7RXDTH-Wf8-`,
                  children: e.strWarning,
                }),
              }),
            e.elEventArtworkExample,
            !!(e.elAdditionalControls || e.fnRemoveAllArtwork) &&
              (0, X.jsxs)(`div`, {
                className: `WWzuGfx5KX0-`,
                children: [
                  e.elAdditionalControls,
                  !!e.fnRemoveAllArtwork &&
                    (0, X.jsx)(J, {
                      className: `_1k0t2Q-C2OU-`,
                      onClick: (t) => {
                        W(
                          (0, X.jsx)(No, {
                            fnRemoveAllArtwork: e.fnRemoveAllArtwork,
                          }),
                          mn(t) ?? window,
                        );
                      },
                      children: M(`#Sale_RemoveAll`),
                    }),
                ],
              }),
          ],
        }),
      !e.bIsMinimized &&
        (0, X.jsx)(Po, {
          clanSteamID: e.clanSteamID,
          title: e.title ?? ``,
          eventModel: o,
          artworkType: e.artworkType,
          realms: a,
          appid: r,
          fnGetImageHashAndExt: c,
          fnSetImageURL: l,
          fnLangHasData: s,
          partnerEventStore: u,
        }),
    ],
  });
}
function No(e) {
  let { fnRemoveAllArtwork: t, closeModal: n } = e;
  return (0, X.jsx)(B, {
    strTitle: M(`#Sale_RemoveAll`),
    strDescription: M(`#ImageUpload_DeleteAll_Confirm`),
    onOK: () => {
      (t?.(), n?.());
    },
    onCancel: n,
  });
}
function Po(e) {
  let {
      artworkType: n,
      realms: r,
      clanSteamID: i,
      fnLangHasData: a,
      fnGetImageHashAndExt: o,
      fnSetImageURL: s,
      eventModel: c,
      appid: l,
      partnerEventStore: u,
    } = e,
    d = n === `localized_image_group`,
    [f, p] = Y.useState(ut()),
    [m, h] = Y.useState([]),
    g = Y.useCallback(
      (e, t, n) => {
        let r = [];
        (m.find((t) => t.clanImage.imageid == e.imageid)
          ? (r = m.map((n) =>
              n.clanImage.imageid == e.imageid ? { clanImage: e, lang: t } : n,
            ))
          : n && (r = m.concat({ clanImage: e, lang: t })),
          h(r));
      },
      [m],
    ),
    _ = Y.useCallback(
      (e, r, i) => {
        t(() => {
          (Wa(o(n, r) ?? ``) == e.image_hash && s(n, null, r),
            s(n, e, i),
            g(e, i, !1));
        });
      },
      [o, n, s, g],
    );
  return n === `hero`
    ? (0, X.jsx)(`div`, {
        style: { padding: `16px` },
        children: (0, X.jsx)(J, {
          style: { textTransform: `uppercase`, width: `200px` },
          onClick: () =>
            window.open(
              `${N.PARTNER_BASE_URL}admin/game/editbyappid/${l}?activetab=tab_graphicalassets`,
            ),
          children: M(`#ImageUpload_EditHeroImage`),
        }),
      })
    : (0, X.jsxs)(`div`, {
        children: [
          (0, X.jsx)(Fo, {
            list: m,
            fnOnArtworkLanguageChange: _,
            realms: r,
            fnLangHasData: a,
          }),
          (0, X.jsx)(`div`, {
            children: (0, X.jsx)(`div`, {
              className: I(Ia, La),
              children: (0, X.jsx)(xo, {
                eventModel: c,
                clanSteamID: i,
                fnOnLanguagePreviewChange: (e) => {
                  e != f && p(e);
                },
                langOverride: f,
                fnOnArtworkLangChange: d ? null : _,
                artworkType: n,
                fnOnRemoveImage: d ? null : (e) => s(n, null, e),
                realms: r,
                fnLangHasData: a,
                fnGetImageHashAndExt: o,
                partnerEventStore: u,
              }),
            }),
          }),
        ],
      });
}
var Fo = class extends Y.Component {
  ShowLangChangeDialog(e, t) {
    let {
      fnOnArtworkLanguageChange: n,
      realms: r,
      fnLangHasData: i,
    } = this.props;
    W(
      (0, X.jsx)(Ua, {
        clanImage: e,
        lang: t,
        fnOnArtworkLangChange: n,
        fnLangHasData: i,
        realms: r,
      }),
      window,
    );
  }
  GenerateImageMappings() {
    let e = [],
      { list: t } = this.props;
    return (
      t.forEach((t) => {
        let { clanImage: n, lang: r } = t,
          i = M(`#Language_` + R(r));
        e.push(
          (0, X.jsxs)(
            `div`,
            {
              className: ct,
              children: [
                (0, X.jsx)(`span`, {
                  children: M(
                    `#ImageUpload_Success_Mapping`,
                    n.file_name ?? ``,
                    i,
                  ),
                }),
                (0, X.jsx)(`a`, {
                  onClick: () => this.ShowLangChangeDialog(n, r),
                  children: M(`#ImageUpload_Success_Mapping_Change`),
                }),
              ],
            },
            `img_lang_` + t.clanImage.imageid + `_` + r,
          ),
        );
      }),
      e
    );
  }
  render() {
    let { list: e } = this.props;
    if (!e || e.length == 0) return (0, X.jsx)(`div`, {});
    let t = this.GenerateImageMappings();
    return (0, X.jsx)(`div`, { className: Ha, children: t });
  }
};
(un([Tn], Fo.prototype, `ShowLangChangeDialog`, null), (Fo = un([o], Fo)));
function Io(e) {
  let {
      clanSteamID: t,
      appid: n,
      eventModel: r,
      realms: i,
      loc_images: a,
      artworkType: o,
      fnLangHasData: s,
      closeModal: c,
      fnSetImageURL: l,
      partnerEventStore: u,
    } = e,
    [f, p] = (0, Y.useState)(!1),
    m = Ot(t, o),
    h = t.GetAccountID(),
    [g] = d(() => [m.GetFilesToUpload().length - m.GetCompletedFiles()]);
  (0, Y.useEffect)(() => {
    (p(!1),
      Q.ClearImageGroup(),
      a?.forEach((e, t) => {
        let n = V.InitFromClanID(h, N.EUNIVERSE);
        if (Q.GetAllLocalizedGroupImages().length == 0) {
          let t = e && T.GetHashFromHashAndExt(e),
            r = t && A.GetClanImageByImageHash(n, t);
          r && Q.SetPrimaryImageForImageGroup(r, o);
        }
        Q.SetLocalizedImageGroupAtLang(t, n, e ?? null);
      }),
      p(!0));
  }, [a, h, o]);
  let _ = (0, Y.useCallback)(
      (e, t, n = 0) => {
        let r = V.InitFromClanID(h, N.EUNIVERSE),
          i = T.GetHashAndExt(t ?? null);
        if (Q.GetAllLocalizedGroupImages().length == 0) {
          let t = i && T.GetHashFromHashAndExt(i),
            n = t && A.GetClanImageByImageHash(r, t);
          n && Q.SetPrimaryImageForImageGroup(n, e);
        }
        Q.SetLocalizedImageGroupAtLang(n, r, i);
      },
      [h],
    ),
    v = (0, Y.useCallback)((e, t) => {
      let n = Q.GetLocalizedImageGroupForEdit()?.localized_images[t];
      return n && n.split(`/`).pop();
    }, []);
  return (0, X.jsxs)(B, {
    onCancel: c,
    closeModal: c,
    bDisableBackgroundDismiss: !0,
    bAllowFullSize: !0,
    className: I(pt, ft),
    strTitle: e.strLocalizedTitle || M(`#ImagePickerLoc_Title`),
    strDescription: e.strLocalizedDescription,
    bOKDisabled: g > 0,
    onOK: () => {
      let t = Q.GetLocalizedImageGroupForEdit();
      for (let e = 0; e < 32; ++e) {
        let n = t?.localized_images[e];
        if (n) {
          let t = n.split(`/`).pop() || ``;
          l(
            o,
            {
              image_hash: Wa(t),
              clanAccountID: h,
              file_type: St(t) ?? 0,
              imageid: 0,
            },
            e,
          );
        } else l(o, null, e);
      }
      (Q.ClearImageGroup(), e.onOK ? e.onOK() : c?.());
    },
    strOKButtonText: g > 0 ? M(`#ImagePickerLoc_DismissWarning`) : void 0,
    children: [
      f
        ? (0, X.jsxs)(X.Fragment, {
            children: [
              (0, X.jsx)(Ea, {
                clanSteamID: t,
                rgSupportArtwork: [o],
                fnSetImageURL: _,
                bAllowPreviousClanImageSelection: !1,
                rgRealmList: i ?? [],
                uploaderOverride: m,
              }),
              (0, X.jsx)(Mo, {
                clanSteamID: t,
                eventModel: r,
                artworkType: o,
                title: null,
                appid: n,
                realms: i,
                fnRemoveAllArtwork: () => Q.ClearImageGroup(),
                fnSetImageURL: _,
                fnGetImageHashAndExt: v,
                fnLangHasData: s,
                partnerEventStore: u,
              }),
            ],
          })
        : (0, X.jsx)(O, {
            size: `medium`,
            position: `center`,
            string: M(`#Loading`),
          }),
      e.children,
    ],
  });
}
function Lo(e) {
  let { setting: t, fnUpdateSetting: n, label: r, bHideBlur: i } = e,
    a = Y.useMemo(() => {
      let e = [];
      return (
        e.push({ label: M(`#EventEditor_Tile_NoRepeat`), data: `no-repeat` }),
        e.push({ label: M(`#EventEditor_Tile_RepeatX`), data: `repeat-x` }),
        e.push({ label: M(`#EventEditor_Tile_RepeatY`), data: `repeat-y` }),
        e.push({ label: M(`#EventEditor_Tile_Repeat`), data: `repeat` }),
        i ||
          e.push({
            label: M(`#EventEditor_Tile_NoRepeatAndBlur`),
            data: `coverBlur`,
          }),
        e
      );
    }, [i]);
  return (0, X.jsxs)(X.Fragment, {
    children: [
      (0, X.jsx)(j, { children: r || M(`#EventEditor_Tile_Title`) }),
      (0, X.jsx)(H, {
        strDropDownClassName: ot,
        rgOptions: a,
        selectedOption: t || `no-repeat`,
        onChange: (e) => n(e.data),
        bDisableMouseOverlay: !0,
        contextMenuPositionOptions: { bDisableMouseOverlay: !0 },
      }),
    ],
  });
}
function Ro(e) {
  let { closeModal: t, imgGroup: n, fnUpdateImageGroup: r, eventModel: i } = e,
    { openColorPicker: a } = Mr(),
    [o, s] = (0, Y.useState)(() => n),
    [c, l, u, f, p, m, h, g] = d(() => [
      o.repeat_setting,
      o.scaling_setting,
      o.background_color1,
      o.background_color2,
      o.gradient_setting,
      o.position_setting,
      i.GetIncludedRealmList(),
      o.randomize_section_order,
    ]),
    [_] = (0, Y.useState)(() => zo(o.localized_background_art ?? {}));
  return (0, X.jsxs)(Io, {
    strLocalizedTitle: M(`#BackgroundGroups_Configure`),
    strLocalizedDescription: M(`#BackgroundGroups_DialogDesc`),
    appid: i.appid,
    eventModel: i,
    clanSteamID: i.clanSteamID,
    closeModal: t,
    partnerEventStore: It,
    artworkType: `localized_background_art`,
    realms: h,
    loc_images: _,
    fnLangHasData: (e) => !!_[e],
    fnGetImageHash: (e, t) => _[t],
    fnSetImageURL: async (e, t, n) => {
      s((e) => {
        let r = { ...e.localized_background_art },
          i = T.GetHashAndExt(t);
        return (
          i ? (r[R(n)] = i) : delete r[R(n)],
          { ...e, localized_background_art: r }
        );
      });
    },
    onOK: () => {
      s((e) => (r(e), t && setTimeout(t, 1), { ...e }));
    },
    children: [
      (0, X.jsxs)(`div`, {
        className: Mi,
        children: [
          (0, X.jsxs)(`div`, {
            className: Ni,
            children: [
              (0, X.jsx)(Lo, {
                setting: c,
                fnUpdateSetting: (e) => {
                  s(
                    e === `no-repeat`
                      ? { ...o, repeat_setting: e }
                      : { ...o, repeat_setting: e, scaling_setting: `auto` },
                  );
                },
                label: M(`#BackgroundGroups_Repeating`),
              }),
              (0, X.jsx)(Bo, {
                scaling_setting: l ?? `contain`,
                disable: c !== `no-repeat`,
                fnUpdateSetting: (e) => s({ ...o, scaling_setting: e }),
              }),
              l != `cover` &&
                (0, X.jsx)(Ho, {
                  position_settings: m,
                  fnUpdateSetting: (e) => s({ ...o, position_setting: e }),
                }),
            ],
          }),
          (0, X.jsxs)(`div`, {
            className: Pi,
            children: [
              (0, X.jsx)(j, { children: M(`#BackgroundGroups_Color`) }),
              (0, X.jsxs)(`div`, {
                className: Fi,
                children: [
                  (0, X.jsx)(J, {
                    style: { backgroundColor: u },
                    onClick: (e) =>
                      a(e, {
                        color: u,
                        onChange: (e) =>
                          s({ ...o, background_color1: e || void 0 }),
                      }),
                    children: M(
                      u === void 0
                        ? `#BackgroundGroups_ColorNum_unset`
                        : `#BackgroundGroups_ColorNum`,
                      1,
                    ),
                  }),
                  `\xA0`,
                  (0, X.jsx)(J, {
                    onClick: () => s({ ...o, background_color1: void 0 }),
                    children: M(`#BackgroundGroups_Color_Clear`),
                  }),
                ],
              }),
              (0, X.jsx)(`div`, {
                className: Ai,
                children: (0, X.jsx)(J, {
                  onClick: () =>
                    s({ ...o, background_color1: f, background_color2: u }),
                  children: M(`#BackgroundGroups_Color_Swap`),
                }),
              }),
              p !== `single-color` &&
                (0, X.jsxs)(`div`, {
                  className: `j5T-MrFgQ20-`,
                  children: [
                    (0, X.jsx)(J, {
                      style: { backgroundColor: f },
                      onClick: (e) =>
                        a(e, {
                          color: f,
                          onChange: (e) =>
                            s({ ...o, background_color2: e || void 0 }),
                        }),
                      children: M(
                        f === void 0
                          ? `#BackgroundGroups_ColorNum_unset`
                          : `#BackgroundGroups_ColorNum`,
                        2,
                      ),
                    }),
                    `\xA0`,
                    (0, X.jsx)(J, {
                      onClick: () => s({ ...o, background_color2: void 0 }),
                      children: M(`#BackgroundGroups_Color_Clear`),
                    }),
                  ],
                }),
              (0, X.jsx)(Vo, {
                gradient: p ?? `top-to-bottom`,
                fnUpdateSetting: (e) => s({ ...o, gradient_setting: e }),
              }),
            ],
          }),
        ],
      }),
      (0, X.jsx)(mi, {
        clanSteamID: i.clanSteamID,
        children: (0, X.jsx)(yn, {
          checked: !!g,
          onChange: (e) => {
            o.randomize_section_order = e;
          },
          children: M(`#BackgroundGroups_RandomizeSectionOrder`),
        }),
      }),
    ],
  });
}
function zo(e) {
  let t = Bt([], 32, null);
  for (let n in e) {
    let r = z(n);
    r != -1 && (t[r] = e[n]);
  }
  return t;
}
function Bo(e) {
  let { scaling_setting: t, fnUpdateSetting: n, label: r, disable: i } = e,
    a = Y.useMemo(() => {
      let e = [];
      return (
        e.push({ label: M(`#BackgroundGroups_Scaling_cover`), data: `cover` }),
        e.push({
          label: M(`#BackgroundGroups_Scaling_contain`),
          data: `contain`,
        }),
        e.push({ label: M(`#BackgroundGroups_Scaling_fixed`), data: `auto` }),
        e
      );
    }, []);
  return (0, X.jsxs)(X.Fragment, {
    children: [
      (0, X.jsx)(j, { children: r || M(`#BackgroundGroups_Scaling`) }),
      (0, X.jsx)(H, {
        strDropDownClassName: ot,
        disabled: i,
        rgOptions: a,
        selectedOption: t || `cover`,
        onChange: (e) => n(e.data),
        bDisableMouseOverlay: !0,
        contextMenuPositionOptions: { bDisableMouseOverlay: !0 },
      }),
    ],
  });
}
function Vo(e) {
  let { gradient: t, fnUpdateSetting: n, label: r } = e,
    i = Y.useMemo(() => {
      let e = [];
      return (
        e.push({
          label: M(`#BackgroundGroups_Gradient_Top`),
          data: `top-to-bottom`,
        }),
        e.push({
          label: M(`#BackgroundGroups_Gradient_Left`),
          data: `left-to-right`,
        }),
        e.push({
          label: M(`#BackgroundGroups_Gradient_TopLeft`),
          data: `top-left-to-bottom-right`,
        }),
        e
      );
    }, []);
  return (0, X.jsxs)(X.Fragment, {
    children: [
      (0, X.jsx)(j, { children: r || M(`#EventEditor_ColorSetting_Title`) }),
      (0, X.jsx)(H, {
        strDropDownClassName: ot,
        rgOptions: i,
        selectedOption: t || `top-to-bottom`,
        onChange: (e) => n(e.data),
        bDisableMouseOverlay: !0,
        contextMenuPositionOptions: { bDisableMouseOverlay: !0 },
      }),
    ],
  });
}
function Ho(e) {
  let { position_settings: t, fnUpdateSetting: n, label: r } = e,
    i = Y.useMemo(() => {
      let e = [];
      return (
        e.push({ label: M(`#BackgroundGroups_Position_Unset`), data: `unset` }),
        e.push({
          label: M(`#BackgroundGroups_Position_Centered`),
          data: `center`,
        }),
        e.push({
          label: M(`#BackgroundGroups_Position_CenteredTop`),
          data: `top center`,
        }),
        e.push({
          label: M(`#BackgroundGroups_Position_TopLeft`),
          data: `top left`,
        }),
        e.push({
          label: M(`#BackgroundGroups_Position_BottomRight`),
          data: `bottom right`,
        }),
        e
      );
    }, []);
  return (0, X.jsxs)(X.Fragment, {
    children: [
      (0, X.jsx)(j, { children: r || M(`#BackgroundGroups_Position`) }),
      (0, X.jsx)(H, {
        strDropDownClassName: ot,
        rgOptions: i,
        selectedOption: t || `unset`,
        onChange: (e) => n(e.data),
        bDisableMouseOverlay: !0,
        contextMenuPositionOptions: { bDisableMouseOverlay: !0 },
      }),
    ],
  });
}
function Uo(e) {
  let {
      backgroundImageEditModel: t,
      bBackgroundImgGroupEditMode: n,
      fnSetBackgroundImgGroupEditMode: r,
      bShowAsValveOnly: i,
    } = e,
    [a, o] = (0, Y.useState)(t.BIsBackgroundImageEnabled()),
    [s, c, l] = G(),
    u = d(() => t.GetSalePageLastCoverSectionUntilEnd());
  return (0, X.jsx)(`div`, {
    className: I(Oi, i && `u6DPgTclyv4-`),
    children: (0, X.jsxs)(q, {
      children: [
        (0, X.jsx)(L, {
          label: M(`#BackgroundGroups_Setting`),
          checked: a,
          onChange: (e) => {
            (o(e), t.SetBackgroundImageEnabled(e));
          },
        }),
        a
          ? (0, X.jsxs)(X.Fragment, {
              children: [
                (0, X.jsx)(L, {
                  label: M(`#BackgroundGroups_EditMode`),
                  tooltip: M(`#BackgroundGroups_EditMode_ttip`),
                  checked: n,
                  onChange: r,
                }),
                (0, X.jsx)(L, {
                  label: M(`#BackgroundGroups_ExtendToEnd`),
                  tooltip: M(`#BackgroundGroups_ExtendToEnd_ttip`),
                  checked: u,
                  onChange: (e) => t.SetSalePageLastCoverSectionUntilEnd(e),
                }),
                (0, X.jsx)(`hr`, {}),
                (0, X.jsx)(J, {
                  onClick: c,
                  children: M(`#BackgroundGroups_ClearAllSettings`),
                }),
                (0, X.jsx)(P, {
                  active: s,
                  children: (0, X.jsx)(B, {
                    strTitle: M(`#EventEditor_GenericAreYouSure`),
                    strDescription: M(
                      `#BackgroundGroups_ClearAllSettings_Desc`,
                    ),
                    bDestructiveWarning: !0,
                    onOK: () => {
                      (t.ClearAllBackgroundImageGroupSettings(), o(!1));
                    },
                    closeModal: l,
                  }),
                }),
              ],
            })
          : (0, X.jsx)(`p`, { children: M(`#BackgroundGroups_Desc`) }),
        (0, X.jsx)(`br`, {}),
        (0, X.jsx)(`a`, {
          href: `${N.PARTNER_BASE_URL}doc/marketing/event_tools/sales/groups`,
          target: `_blank`,
          children: M(`#EventGeneric_SeeDocs`),
        }),
      ],
    }),
  });
}
var Wo = Y.forwardRef(function (e, t) {
  let {
      imgGroupDerivedMapping: n,
      backgroundImageEditModel: r,
      groupIndex: i,
      imgGroup: a,
      eventModel: o,
      nTabIndex: s,
    } = e,
    c = ut(),
    [l, u, f, p] = d(() => [
      a && n.mapGroupToSections.get(a.background_id),
      (a && n.mapGroupToSections.get(a.background_id)?.sectionUniqueIDs) ?? [],
      s == null
        ? r?.GetSalePageLastCoverSectionUntilEnd()
        : r?.GetTabLastCoverSectionUntilEnd(s),
      s == null ? r?.GetSalePageGroupCount() : r?.GetTabGroupCount(s),
    ]),
    m = f && i + 1 === p,
    [h, g, _] = G(),
    [v, y, b] = G(),
    x;
  l?.nUniqueIDNextSaleSection &&
    (x = oe(
      2,
      r.GetSaleSectionByID(l?.nUniqueIDNextSaleSection),
      c,
      o,
      l.nSaleSectionLastIndex + 1,
    ));
  let S;
  if (l && u?.length > 1) {
    let e = u[u.length - 1];
    S = oe(2, r?.GetSaleSectionByID(e), c, o, l.nSaleSectionLastIndex);
  }
  return (0, X.jsx)(kn, {
    bStartMinimized: !1,
    title: M(
      s == null
        ? `#BackgroundGroups_Sale_GroupNum`
        : `#BackgroundGroups_Sale_Tab_GroupNum`,
      i + 1,
    ),
    className: e.classNameHeader,
    children: (0, X.jsxs)(`div`, {
      ref: t,
      children: [
        (0, X.jsx)(J, {
          onClick: g,
          children: M(`#BackgroundGroups_Configure`),
        }),
        (0, X.jsx)(P, {
          active: h,
          children: (0, X.jsx)(Ro, {
            imgGroup: a,
            closeModal: _,
            eventModel: o,
            fnUpdateImageGroup: (e) =>
              s == null
                ? r.SetSalePageBackgroundGroup(i, e)
                : r.SetTabBackgroundGroup(s, i, e),
          }),
        }),
        (0, X.jsx)(`br`, {}),
        (0, X.jsx)(`div`, {
          className: ji,
          children: M(`#BackgroundGroups_ContentTitle`),
        }),
        (0, X.jsxs)(`ul`, {
          children: [
            u.map((e) =>
              (0, X.jsx)(
                `li`,
                {
                  children: oe(
                    3,
                    r.GetSaleSectionByID(e),
                    c,
                    o,
                    r.GetSaleSectionIndexByID(e, !0),
                  ),
                },
                `li_` + e,
              ),
            ),
            !!m &&
              (0, X.jsx)(`li`, { children: M(`#BackgroundGroups_EndOfList`) }),
          ],
        }),
        !!S &&
          (0, X.jsx)(J, {
            onClick: () =>
              s == null
                ? r.SetSalePageBackgroundGroup(i, {
                    ...a,
                    num_sections: a.num_sections - 1,
                  })
                : r.SetTabBackgroundGroup(s, i, {
                    ...a,
                    num_sections: a.num_sections - 1,
                  }),
            children: M(`#BackgroundGroups_Reduce`, S),
          }),
        !!x &&
          (0, X.jsx)(J, {
            onClick: () =>
              s == null
                ? r.SetSalePageBackgroundGroup(i, {
                    ...a,
                    num_sections: a.num_sections + 1,
                  })
                : r.SetTabBackgroundGroup(s, i, {
                    ...a,
                    num_sections: a.num_sections + 1,
                  }),
            children: M(`#BackgroundGroups_Extend`, x),
          }),
        i > 0 &&
          (0, X.jsxs)(X.Fragment, {
            children: [
              (0, X.jsx)(`hr`, {}),
              (0, X.jsx)(J, {
                className: `_1k0t2Q-C2OU-`,
                onClick: y,
                children: M(`#BackgroundGroups_RemoveThisGroup`),
              }),
              (0, X.jsx)(P, {
                active: v,
                children: (0, X.jsx)(B, {
                  strTitle: M(`#Dialog_AreYouSure`),
                  bDestructiveWarning: !0,
                  strDescription: M(`#BackgroundGroups_RemoveThisGroup_Desc`),
                  onOK: () =>
                    s == null
                      ? r.RemoveSalePageBackgroundGroup(i)
                      : r.RemoveTabBackgroundGroup(s, i),
                  closeModal: b,
                }),
              }),
            ],
          }),
      ],
    }),
  });
});
function Go(e) {
  let { backgroundImageEditModel: t, nTabID: n } = e;
  return (0, X.jsx)(`div`, {
    className: ki,
    children: (0, X.jsx)(J, {
      onClick: (e) =>
        n !== void 0 && n >= 0
          ? t?.AddTabBackgroundGroup(n)
          : t?.AddSalePageBackgroundGroup(),
      children: M(
        n !== void 0 && n >= 0
          ? `#BackgroundGroups_AddNewGroupTab`
          : `#BackgroundGroups_AddNewGroup`,
      ),
    }),
  });
}
function Ko(e) {
  let {
      nTabID: t,
      nSectionUniqueID: n,
      salePageBackgroundDerivedConfig: r,
      backgroundImageEditModel: i,
    } = e,
    a = r.mapFirstSectionToGroup.get(n);
  return n == r.nFirstSaleSectionIDWithoutGroup ||
    n == r.nFirstTabSectionIDWithoutGroup
    ? (0, X.jsx)(Go, { backgroundImageEditModel: i, nTabID: t })
    : a
      ? (0, X.jsx)(qo, { ...e, groupID: a })
      : null;
}
function qo(e) {
  let {
      groupID: t,
      nTabID: n,
      salePageBackgroundDerivedConfig: r,
      backgroundImageEditModel: i,
    } = e,
    a =
      n && n >= 0
        ? r.selectedTabBackgroundDef.groups
        : i.GetSalePageGroupDefinition().groups,
    o = a.findIndex((e) => e.background_id === t),
    s = a[o],
    [c, l] = (0, Y.useState)(!1);
  (0, Y.useEffect)(() => {
    if (!c) return;
    let e = W(
      (0, X.jsx)(B, {
        bAlertDialog: !0,
        closeModal: () => l(!1),
        children: (0, X.jsx)(Wo, {
          backgroundImageEditModel: i,
          groupIndex: o,
          imgGroup: s,
          imgGroupDerivedMapping: r,
          eventModel: i.GetEventModel(),
          nTabIndex: n,
        }),
      }),
      window,
    );
    return () => {
      e.then((e) => e.Close());
    };
  }, [c, i, s, o, n, r]);
  let u = d(() => bi.get(t)),
    [f, p] = (0, Y.useState)(null),
    m = Y.useCallback((e, t) => {
      p(t);
    }, []),
    h = zt(m);
  return (0, X.jsxs)(`div`, {
    className: ki,
    ref: h,
    children: [
      !!(u && f && f > u) &&
        (0, X.jsx)(J, {
          onClick: (e) => l(!0),
          children: M(`#BackgroundGroups_EditBackgroundGroup`),
        }),
      (0, X.jsx)(Wo, {
        backgroundImageEditModel: i,
        groupIndex: o,
        imgGroup: s,
        imgGroupDerivedMapping: r,
        eventModel: i.GetEventModel(),
        nTabIndex: n,
      }),
    ],
  });
}
var Jo = `Bn58KEX1KcI-`;
function Yo(e) {
  let { imgGroupDerivedMapping: t } = e,
    [n, r] = (0, Y.useState)(!1);
  (0, Y.useEffect)(() => {
    if (!n) return;
    let t = W(
      (0, X.jsx)(B, {
        bAlertDialog: !0,
        closeModal: () => r(!1),
        children: (0, X.jsx)(Xo, { ...e }),
      }),
      window,
    );
    return () => {
      t.then((e) => e.Close());
    };
  }, [n, e]);
  let i = d(() => {
      let e = t.selectedTabBackgroundDef?.groups?.[0].background_id;
      if (e) {
        let n = t.mapGroupToSections.get(e);
        if (n) return bi.get(n?.nBackgroundGroupID) ?? 0;
      }
      return 0;
    }),
    [a, o] = (0, Y.useState)(null),
    s = Y.useCallback((e, t) => {
      o(t);
    }, []),
    c = zt(s),
    l = !!(i >= 0 && a && a > i);
  return (0, X.jsxs)(`div`, {
    className: I(ki, Jo),
    ref: c,
    children: [
      l &&
        (0, X.jsx)(J, {
          onClick: (e) => r(!0),
          children: M(`#BackgroundGroups_EditBackgroundGroup`),
        }),
      (0, X.jsx)(Xo, { ...e }),
    ],
  });
}
function Xo(e) {
  let { backgroundImageEditModel: t, imgGroupDerivedMapping: n, nTabID: r } = e,
    [i, a] = (0, Y.useState)(null),
    [o, s, c, l] = d(() => [
      t?.GetTabLastCoverSectionUntilEnd(r),
      t?.BIsTabEnabled(r),
      n.selectedTabBackgroundDef,
      t?.GetEventModel(),
    ]);
  return (0, X.jsxs)(q, {
    children: [
      (0, X.jsx)(L, {
        label: M(`#BackgroundGroups_TaSetting`),
        checked: s,
        onChange: (e) => {
          if (
            (F(t, `edit model mising`),
            F(r !== void 0, `tab setting missing`),
            r !== void 0 && t)
          ) {
            let n = t.SetTabEnabled(r, e);
            (F(!!n, `Failed to create model TabID ${r}backgroundModel`), a(n));
          } else
            console.error(
              `Failed to enable table group, edit mode: ${!!t}, TabID: ${r}.`,
            );
        },
      }),
      !!s &&
        (0, X.jsxs)(X.Fragment, {
          children: [
            (0, X.jsx)(L, {
              label: M(`#BackgroundGroups_ExtendToEnd`),
              tooltip: M(`#BackgroundGroups_ExtendToEnd_Tab_ttip`),
              checked: o,
              onChange: (e) => t.SetTabLastCoverSectionUntilEnd(r, e),
            }),
            (0, X.jsx)(Wo, {
              backgroundImageEditModel: t,
              groupIndex: 0,
              imgGroup: (c || i)?.groups[0],
              imgGroupDerivedMapping: n,
              eventModel: l,
              nTabIndex: r,
              classNameHeader: `a0LGsk01Sc0-`,
            }),
          ],
        }),
    ],
  });
}
function Zo(e) {
  let {
      promotionName: t,
      eventModel: n,
      bIsPreview: r,
      language: i,
      backgroundImageEditModel: a,
      addtionalAdminButtons: o,
      bDynamicallyCreatedSale: s,
    } = e,
    [c, l] = Y.useState(n?.GetDayIndexFromEventStart()),
    [u, f] = Y.useState(null),
    m = d(() => n.jsondata.sale_header_disable_top_margin),
    h = Re(n, !!p(n)),
    g = Qo(n, i, c, Te(!!r)),
    [_, v] = (0, Y.useState)(!1);
  Y.useEffect(() => {
    if (
      n.jsondata.sale_custom_css &&
      !u &&
      r &&
      n.jsondata.sale_vanity_id_valve_approved_for_sale_subpath &&
      gn() == `community`
    ) {
      let e = document.getElementsByTagName(`HEAD`)[0],
        t = document.createElement(`style`);
      ((t.innerText = on(n.jsondata.sale_custom_css)), f(t), e.appendChild(t));
    }
    let e = document.getElementsByClassName(`react_landing_background`);
    return (
      F(e.length <= 1, `Must have at most one react_landing_background`),
      e.length >= 1 && (e[0].style.backgroundImage = ``),
      () => {
        u && (u.remove(), f(null));
      }
    );
  }, [n, u, r]);
  let y = n?.jsondata,
    b = Y.useMemo(
      () => ({
        promotionName: t,
        clanid: Number(Wt.CLANACCOUNTID),
        nAppIDVOD: Number(y?.broadcast_preroll_vod_appid),
        event: n,
        bIsPreview: r,
        language: i,
        accountIDs: r ? y?.broadcast_whitelist : void 0,
        chat_announcement_giveaway: y?.broadcast_chat_announcement_giveaway,
      }),
      [r, n, y, i, t],
    ),
    x = d(() => a?.BIsBackgroundImageEnabled() ?? !1),
    S = pi(n?.clanSteamID);
  if (!n || c === void 0)
    return (0, X.jsx)(`div`, {
      className: bn,
      style: { height: `500px` },
      children: (0, X.jsx)(O, { size: `medium`, string: M(`#Loading`) }),
    });
  {
    let e = Rr(n),
      u = n.BUsesContentHubForItemSource(),
      d = n.GetSaleSections().some((e) => e.section_type === `contenthubtitle`),
      f = u && d,
      p,
      y = !0;
    e
      ? (p = 0)
      : n.BUsesContentHubForItemSource()
        ? (p = n.jsondata.sale_header_offset === 530 ? 530 : 20)
        : n.GetEventType() == 36
          ? ((p = 0), (y = !1))
          : (p = n.jsondata.sale_header_offset || 0);
    let C = y && n.jsondata.sale_header_offset === 530,
      ee = !Me.Get().BIsPartnerTakeoverActive(
        n.GetContentHubType(),
        n.GetContentHubCategory(),
        n.GetContentHubTag(),
      ),
      re = r
        ? !_ && a?.BIsBackgroundImageEnabled()
          ? D.EPreviewMode_EditBackground
          : D.EPreviewMode_Enabled
        : D.EPreviewMode_Disabled,
      ie = x || n.GetEventType() != 36,
      w = u ? Kt.NoTransform : Kt.NoTransformSparseContent,
      oe = I(
        ae,
        m && `_9D3431c8-XE-`,
        C && `_5NaHSqwUb-k-`,
        te[`CustomStyle_${n.jsondata.sale_vanity_id}`],
        `SaleOuterContainer`,
        e && `RG63SnOtLk0-`,
        f && void 0,
      );
    return (0, X.jsx)(q, {
      children: (0, X.jsx)(ye, {
        eventModel: n,
        language: i,
        children: (0, X.jsx)(ne, {
          location: r ? 2 : 0,
          children: (0, X.jsxs)(Wr, {
            event: n,
            language: i,
            bIsPreview: !!r,
            personalizedCarousels: h,
            children: [
              ee && (0, X.jsx)(we, {}),
              (0, X.jsx)(Fr, { eventModel: n }),
              !!a &&
                (ie || S) &&
                (0, X.jsx)(Uo, {
                  backgroundImageEditModel: a,
                  bBackgroundImgGroupEditMode: _,
                  fnSetBackgroundImgGroupEditMode: v,
                  bShowAsValveOnly: !ie,
                }),
              (0, X.jsxs)(an, {
                style: !f || (C && !e) ? { marginTop: `${p || 0}px` } : void 0,
                className: oe,
                scrollIntoViewType: w,
                children: [
                  e && (0, X.jsx)(zr, { eventModel: n, language: i }),
                  (0, X.jsx)(Xr, { rgPresenters: n.jsondata.sale_presenters }),
                  (0, X.jsx)(ei, { event: n, broadcastEmbedContext: b }),
                  (0, X.jsx)(ts, {
                    ePreviewMode: re,
                    event: n,
                    backgroundImageEditModel: a,
                    language: i,
                    promotionName: t,
                    nSaleDayIndex: c,
                    broadcastEmbedContext: b,
                    selectedTab: g,
                    tagSelection: g?.GetTagSelection(),
                  }),
                  !s &&
                    (0, X.jsx)(yi, {
                      event: n,
                      addtionalAdminButtons: o,
                      fnOnChangeDayIndex: (e) => {
                        e != c && ((n.m_overrideCurrentDay = e), l(e));
                      },
                    }),
                ],
              }),
            ],
          }),
        }),
      }),
    });
  }
}
function Qo(e, t, n, r) {
  let i = d(() => e.GetSaleSectionFirstMatchByType(`tabs`)),
    a = _e(i, t),
    [o] = $e(`tab`, void 0),
    [s] = $e(S, void 0),
    [c] = $e(le, void 0),
    l = Y.useMemo(() => {
      let e = a?.filter((e) => !e.hide);
      if (e && e.length > 0) {
        let t = o > 0 ? e.find((e) => e.unique_id == o) : void 0;
        t ||= e[0];
        let n = t === e[0];
        return { selTab: t, bIsDefaultTab: n };
      }
    }, [a, o]),
    u = ie(ue(s, c), l?.selTab.tab_tag_filter, r),
    f = u?.strParentKey,
    p = u?.strChildKey;
  return Y.useMemo(() => {
    if (!l) return;
    let t;
    f && (t = { strParentKey: f, strChildKey: p });
    let r =
      e.jsondata.sale_opt_in_page_name || e.jsondata.prune_list_optin_name;
    return new Ae(l.selTab, n, l.bIsDefaultTab, t, r);
  }, [e, n, l, f, p]);
}
function $o() {
  if (window?.location?.hash)
    return decodeURIComponent(window.location.hash.substring(1).toLowerCase());
}
function es(e) {
  let {
      event: t,
      language: n,
      nSaleDayIndex: r,
      ePreviewMode: i,
      selectedTab: a,
      backgroundImageEditModel: o,
    } = e,
    [s, c] = Y.useState(We()),
    l = Y.useMemo(() => new Di(), []),
    u = Y.useCallback(() => c(We()), []);
  (Y.useEffect(
    () => (
      window.addEventListener(`resize`, u),
      () => window.removeEventListener(`resize`, u)
    ),
    [u],
  ),
    Y.useEffect(() => {
      let e = ``,
        t = () => {
          let t = $o();
          if (t && t != e) {
            let n = document.getElementById(t);
            n && ((e = t), n.scrollIntoView({ block: `start` }));
          }
        },
        n = setTimeout(() => t(), 150);
      return (
        window.addEventListener(`hashchange`, t),
        () => {
          (clearTimeout(n), window.removeEventListener(`hashchange`, t));
        }
      );
    }, []));
  let p = f(),
    h = (e, t) => {
      Qe(p, { ...(t || {}), tab: e.toString() });
    },
    [g, _] = $e(`controller`),
    [y, b] = d(() => {
      let e = Ge.GetCreatorHome(t.clanSteamID)?.GetAppIDList().length ?? 0,
        n = t.GetSaleSectionIncludingFooterSections(e);
      return [
        Si(
          t.jsondata.sale_background_img_groups,
          n,
          a && a.GetSectionTabUniqueID(),
        ),
        n,
      ];
    }),
    x = !1,
    S = [{ elements: [], activeTab: new Ae(void 0, r) }],
    C = null,
    ee = Dn(),
    te = ve(),
    ne = Ne(t),
    ie = Qr(b),
    ae = Y.useMemo(() => {
      let e = $o();
      if (!e) return;
      let t = b.findIndex((t) => t.section_anchor === e);
      return t > -1 ? t : void 0;
    }, [b]);
  (b.forEach((r, c) => {
    let u = S[S.length - 1].activeTab;
    if (u && !u.ShouldShowSection(r)) return;
    let d = Me.Get().BIsPartnerTakeoverActive(
        t.GetContentHubType(),
        t.GetContentHubCategory(),
        t.GetContentHubTag(),
      ),
      f = s && !d && !t.jsondata.content_hub_restricted_width,
      p = De(r, i, t, n, ee, ne, ie(r));
    if (p === void 0) return;
    if (!p) {
      if (v(r, Ve()) && !On.logged_in)
        x ||= ((p = (0, X.jsx)(re, { section: r, event: t, language: n })), !0);
      else {
        let t = r.diable_tab_id_filtering
          ? new Ae(void 0, u && u.GetSaleDay())
          : u;
        (r.section_type == `tabs` &&
          r.tabs?.some((e) => e.unique_id == a?.GetSectionTabUniqueID()) &&
          S.push({ activeTab: a, elements: [] }),
          (p = (0, X.jsx)(Be, {
            ...e,
            section: r,
            activeTab: t,
            appVisibilityTracker: l,
            selectedTab: a,
            setTabUniqueIDQueryParam: h,
            expanded: f,
            controllerCategory: g,
            setControllerCategory: _,
          })));
      }
    }
    te && (p = (0, X.jsx)(qr, { nSectionID: r.unique_id, children: p }));
    let m = S && S.length && S[S.length - 1],
      b = (0, X.jsx)(
        as,
        {
          section: r,
          nActiveTabID: m && m.activeTab && m.activeTab.GetSectionTabUniqueID(),
          saleSectionIndex: c,
          ePreviewMode: i,
          salePageBackgroundDerivedConfig: y,
          backgroundImageEditModel: o,
          bExpanded: f,
          children: (0, X.jsx)(vt, { enabled: !ae || c > ae, children: p }),
        },
        `SaleSectionIndex_` + r.unique_id + `_` + c,
      ),
      w = y.mapSectionToGroup.get(r.unique_id);
    (C &&
      C.groupID != w &&
      (S[S.length - 1].elements.push(
        Ci(t, C, i, a && a?.GetSectionTabUniqueID()),
      ),
      (C = null)),
      w
        ? ((C ||= {
            groupID: w,
            elSaleSections: [],
            derivedGroupInfo: y.mapGroupToSections.get(w),
          }),
          C.elSaleSections.push(b))
        : S[S.length - 1].elements.push(b));
  }),
    (C &&=
      (S[S.length - 1].elements.push(
        Ci(t, C, i, a && a?.GetSectionTabUniqueID()),
      ),
      null)));
  let w = S.map((e, t) =>
    (0, X.jsx)(
      `div`,
      { className: I(m, `SaleSectionTabListContainer`), children: e.elements },
      `TabSection_` + t,
    ),
  );
  return (0, X.jsx)(an, {
    focusable: !1,
    focusableIfEmpty: !0,
    navKey: `SaleSectionListContainer`,
    children: w,
  });
}
var ts = a(es);
function ns(e) {
  let {
    visibility_by_door_index_state: t,
    door_index_visibility: n,
    children: r,
  } = e;
  return t && n != null
    ? (0, X.jsx)(rs, {
        visibility_by_door_index_state: t,
        door_index_visibility: n,
        children: r,
      })
    : (0, X.jsx)(X.Fragment, { children: r });
}
function rs(e) {
  let {
      visibility_by_door_index_state: t,
      door_index_visibility: n,
      children: r,
    } = e,
    i = ke(n);
  return (t == `hide_when_open_door_index` && i) ||
    (t == `show_when_open_door_index` && !i)
    ? null
    : (0, X.jsx)(X.Fragment, { children: r });
}
function is({ children: e, onChange: t }) {
  return (
    Y.useRef(null),
    (0, Y.useEffect)(() => {
      t(!!Y.Children.toArray(e).filter(Boolean).length);
    }, [e, t]),
    e
  );
}
function as(e) {
  let {
      section: t,
      saleSectionIndex: n,
      nActiveTabID: r,
      ePreviewMode: i,
      salePageBackgroundDerivedConfig: a,
      backgroundImageEditModel: o,
      bExpanded: s,
      children: c,
    } = e,
    l = t.section_anchor ? t.section_anchor : Ue + (t.unique_id || n),
    u = t.section_type != `tabs`,
    [d, f] = (0, Y.useState)(!0);
  return d
    ? (0, X.jsx)(q, {
        children: (0, X.jsx)(ns, {
          visibility_by_door_index_state: t.visibility_by_door_index_state,
          door_index_visibility: t.door_index_visibility,
          children: u
            ? (0, X.jsx)(an, {
                navKey: l,
                id: l,
                className: I({
                  [b]: !0,
                  SaleSectionCtn: !0,
                  [t.section_type]: !0,
                  [t.internal_section_data?.internal_type || ``]: !0,
                  expanded: s,
                  [t.single_item_style || ``]: !0,
                  [_]: i == D.EPreviewMode_EditBackground,
                  [g]: t.collapse_header_space,
                }),
                children:
                  i === D.EPreviewMode_EditBackground && o
                    ? (0, X.jsxs)(X.Fragment, {
                        children: [
                          c,
                          (0, X.jsx)(Ko, {
                            nSectionUniqueID: t.unique_id || n,
                            nTabID: r,
                            salePageBackgroundDerivedConfig: a,
                            backgroundImageEditModel: o,
                          }),
                        ],
                      })
                    : (0, X.jsx)(is, { onChange: f, children: c }),
              })
            : (0, X.jsx)(X.Fragment, {
                children:
                  i === D.EPreviewMode_EditBackground && o
                    ? (0, X.jsxs)(`div`, {
                        id: l,
                        className: I({
                          [b]: !0,
                          [_]: !0,
                          [g]: t.collapse_header_space,
                        }),
                        children: [
                          c,
                          (0, X.jsx)(Yo, {
                            backgroundImageEditModel: o,
                            nTabID: r,
                            imgGroupDerivedMapping: a,
                          }),
                        ],
                      })
                    : (0, X.jsx)(is, { onChange: f, children: c }),
              }),
        }),
      })
    : null;
}
function os(e) {
  let { eventModel: t } = e;
  return (0, X.jsx)(He, {
    bSalePage: !0,
    children: (0, X.jsx)(ss, { ...e, overrideEventModel: t }),
  });
}
function ss(e) {
  let { promotionName: t, language: n, overrideEventModel: r } = e,
    [i, a] = Y.useState(
      r ?? It.GetClanEventFromAnnouncementGID(Xt.ANNOUNCEMENT_GID),
    );
  Y.useEffect(() => {
    if (!r && i?.AnnouncementGID != Xt.ANNOUNCEMENT_GID) {
      let e = new V(Wt.CLANSTEAMID);
      It.LoadPartnerEventFromAnnoucementGIDAndClanSteamID(
        e,
        Xt.ANNOUNCEMENT_GID,
        null,
      ).then(a);
    }
  }, [i, r]);
  let o = Ce() ?? i,
    s = ve();
  if ((Le(1500), !o))
    return (0, X.jsx)(`div`, {
      className: bn,
      style: { height: `500px` },
      children: (0, X.jsx)(O, { size: `medium`, string: M(`#Loading`) }),
    });
  let c =
    (o.visibility_state !== me.k_EEventStateVisible &&
      o.visibility_state !== me.k_EEventStateUnlisted) ||
    s;
  return (0, X.jsx)(cs, {
    eventModel: o,
    children: (0, X.jsx)(wn, {
      children: (0, X.jsx)(sn, {
        curator_clanid: o?.clanSteamID?.GetAccountID(),
        children: (0, X.jsx)(Zo, {
          promotionName: t,
          language: n,
          eventModel: o,
          bIsPreview: c,
        }),
      }),
    }),
  });
}
function cs(e) {
  let { eventModel: t, children: n } = e,
    r = t.GetContentHubType() == `adultonly`;
  return (0, X.jsx)(Gt, {
    eAdultOnlyMediaBehavior: r ? `allowed` : `masked`,
    children: n,
  });
}
export { os as default };
