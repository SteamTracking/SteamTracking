/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import {
  At as e,
  an as t,
  cn as n,
  vt as r,
  z as i,
} from "./chunk~de7f2df91c.js";
import { Et as a } from "./chunk~25a6634263.js";
import { a as o } from "./chunk~bd90a5fce7.js";
import { n as s, r as c, t as l } from "./chunk~95681666c7.js";
import { n as u, o as d } from "./chunk~5f339e9a5f.js";
import { a as f, i as p, r as m } from "./chunk~a292304e38.js";
import { t as h } from "./chunk~b066ecd357.js";
e();
var g = n(a(), 1),
  _ = t({
    Button: () => v,
    Icon: () => x,
    MinWidth: () => j,
    SimpleFocus: () => y,
    "Size-1": () => b,
    "Size-2": () => S,
    "Size-3": () => C,
    "Variant-basic": () => w,
    "Variant-dark": () => T,
    "Variant-ghost": () => O,
    "Variant-inverted": () => E,
    "Variant-outline": () => D,
    "Variant-vibrant": () => k,
    Width: () => A,
    default: () => M,
  }),
  v = `Yyx5Rkc0C04-`,
  y = `LLan086m3yE-`,
  b = `_-56FHcFNl2U-`,
  x = `hRuF7XXiT3w-`,
  S = `j8iZOirRLc8-`,
  C = `ZTzpqIMdFCM-`,
  w = `XSeLQJSkxyo-`,
  T = `efbor0Of1bY-`,
  E = `qOJkwUKt2Zo-`,
  D = `BvwOpySHMzk-`,
  O = `oKBOG5g3nvk-`,
  k = `_3PvnjdbEKFQ-`,
  A = `_5M7IKs5LW3Y-`,
  j = `n-Q3jnI7IeY-`,
  M = {
    Button: v,
    SimpleFocus: y,
    "Size-1": `_-56FHcFNl2U-`,
    Icon: x,
    "Size-2": `j8iZOirRLc8-`,
    "Size-3": `ZTzpqIMdFCM-`,
    "Variant-basic": `XSeLQJSkxyo-`,
    "Variant-dark": `efbor0Of1bY-`,
    "Variant-inverted": `qOJkwUKt2Zo-`,
    "Variant-outline": `BvwOpySHMzk-`,
    "Variant-ghost": `oKBOG5g3nvk-`,
    "Variant-vibrant": `_3PvnjdbEKFQ-`,
    Width: A,
    MinWidth: j,
  },
  N = t({
    ChildContainer: () => U,
    LoadingSpinnerAmin: () => F,
    "Size-1": () => I,
    "Size-2": () => L,
    "Size-3": () => R,
    "Size-4": () => z,
    "Size-5": () => B,
    Spinner: () => P,
    "Variant-bright": () => H,
    "Variant-solid": () => V,
    default: () => W,
  }),
  P = `ghKPu7ElHI4-`,
  F = `THS4EmXO7Qo-`,
  I = `_2tFyZDh3n70-`,
  L = `y-F5xF-Ar74-`,
  R = `Fqhcc7xFmsM-`,
  z = `h9zlfqYx76Q-`,
  B = `iTGGFwEa2MQ-`,
  V = `_88ugmg-q8D8-`,
  H = `MKSxe-MWyrs-`,
  U = `n-XnuapupJI-`,
  W = {
    Spinner: P,
    LoadingSpinnerAmin: F,
    "Size-1": `_2tFyZDh3n70-`,
    "Size-2": `y-F5xF-Ar74-`,
    "Size-3": `Fqhcc7xFmsM-`,
    "Size-4": `h9zlfqYx76Q-`,
    "Size-5": `iTGGFwEa2MQ-`,
    "Variant-solid": `_88ugmg-q8D8-`,
    "Variant-bright": `MKSxe-MWyrs-`,
    ChildContainer: U,
  },
  G = r();
function K(e) {
  let {
      size: t = `3`,
      loading: n = !0,
      children: r,
      color: i,
      variant: a,
      ...o
    } = e,
    l = p(`LoadingSpinner`, a);
  return r || !n
    ? (0, G.jsxs)(c, {
        position: `relative`,
        ...o,
        width: `fit-content`,
        children: [
          (0, G.jsx)(`div`, {
            "data-visibility": !n,
            className: U,
            children: r,
          }),
          n &&
            (0, G.jsx)(s, {
              position: `absolute`,
              inset: `0`,
              justify: `center`,
              align: `center`,
              children: (0, G.jsx)(q, { size: t, color: i, variant: l }),
            }),
        ],
      })
    : (0, G.jsx)(q, { size: t, color: i, variant: l, ...o });
}
function q(e) {
  let { className: t, color: n, ...r } = d(e, J);
  return (0, G.jsx)(`div`, {
    "data-accent-color": n,
    className: (0, g.default)(t, P),
    ...r,
  });
}
var J = [
  ...u,
  { prop: `size`, responsive: !0, className: (e) => N[`Size-${e}`] },
  { prop: `variant`, className: (e) => N[`Variant-${e}`] },
];
function Y(e) {
  let {
      variant: t,
      size: n,
      minWidth: r = `fit-content`,
      color: a,
      loading: s,
      children: c,
      onClick: u,
      icon: f,
      focusable: h,
      navProps: _,
      ...b
    } = e,
    x = i(),
    S = m(n),
    C = s
      ? (0, G.jsx)(K, { size: S, color: a, variant: `bright`, children: c })
      : c,
    w = s ? void 0 : u,
    T = h ?? _?.focusable ?? !!w,
    E = x && (T || !!_),
    D = p(`Button`, t),
    O = {
      type: `button`,
      ...d(
        {
          ...b,
          variant: D,
          size: S,
          minWidth: r,
          color: a,
          className: (0, g.default)(v, f && `hRuF7XXiT3w-`, E ? l() : y),
          onClick: w,
        },
        Q,
      ),
      children: C,
    };
  return E
    ? (0, G.jsx)(o, { ...O, noFocusRing: !0, ...(_ || {}), focusable: T })
    : (0, G.jsx)(`button`, { ...O });
}
function X(e) {
  let {
      variant: t,
      size: n,
      minWidth: r = `fit-content`,
      disabled: i,
      icon: a,
      onClick: o,
      ...s
    } = e,
    c = p(`Button`, t),
    l = m(n),
    u = d(
      {
        onClick: i ? Z : o,
        "aria-disabled": i,
        ...s,
        variant: c,
        size: l,
        minWidth: r,
        className: (0, g.default)(v, a && `hRuF7XXiT3w-`, y, f()),
      },
      Q,
    );
  return (0, G.jsx)(h, { ...u });
}
function Z(e) {
  e.preventDefault();
}
var Q = [
    ...u,
    { prop: `size`, responsive: !0, className: (e) => _[`Size-${e}`] },
    { prop: `variant`, className: (e) => _[`Variant-${e}`] },
    { prop: `color`, dataProperty: (e) => [`accent-color`, `${e}`] },
    { prop: `width`, className: A, cssProperty: `--width`, responsive: !0 },
    {
      prop: `minWidth`,
      className: j,
      cssProperty: `--min-width`,
      responsive: !0,
    },
  ],
  $ = Y,
  ee = X;
export { ee as n, K as r, $ as t };
