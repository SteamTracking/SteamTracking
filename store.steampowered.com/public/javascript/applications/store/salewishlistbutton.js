/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import { It as t, dt as n } from "./chunk~01cfc309bf.js";
import { Yt as r, zs as i } from "./chunk~6b8ddcaac8.js";
import { A as a, C as o, g as s } from "./chunk~4eed35ad1f.js";
import { n as c } from "./chunk~90b9831ad2.js";
import {
  Ac as l,
  Fc as u,
  Jc as d,
  Wv as f,
  Xr as p,
  Zv as m,
  bx as h,
  in as g,
  kc as _,
  rd as v,
  sb as y,
} from "./main.js";
var b = e(t(), 1),
  x = n();
function S(e) {
  let { appid: t, className: n, bTextMode: r } = e,
    i = a(t),
    { data: o } = f(i),
    { data: s } = m(i);
  return (0, x.jsx)(C, {
    appid: t,
    bIsFree: !!o?.is_free,
    bIsComingSoon: !!s?.is_coming_soon,
    bTextMode: r,
    className: n,
  });
}
function C(e) {
  let [t, n] = b.useState(!1),
    f = v(),
    { appid: m, bIsFree: S, bIsComingSoon: C, className: T, bTextMode: E } = e,
    D = a(m),
    { bIsOwned: O } = o(D),
    k = g(m),
    { mutateAsync: A } = s(m, !k, d(f)),
    { elDialogElement: j, fnShowLogonDialog: M } = r(),
    N = async () => {
      h.logged_in ? t || (n(!0), await A(), n(!1)) : M();
    };
  if (O || (!C && S)) return S ? (0, x.jsx)(w, { possibleDemoAppID: m }) : null;
  let P = null;
  return (
    t && !E
      ? (P = (0, x.jsx)(c, { size: 18 }))
      : k
        ? k && (P = E ? y(`#OnWishlist`) : (0, x.jsx)(_, {}))
        : (P = E ? y(`#wishlist_add_to_wishlist`) : (0, x.jsx)(l, {})),
    (0, x.jsxs)(x.Fragment, {
      children: [
        (0, x.jsx)(p, {
          toolTipContent: y(`#AddToWishlist_ttip`),
          children: (0, x.jsx)(`div`, {
            className: u(i, T),
            onClick: N,
            children: P,
          }),
        }),
        j,
      ],
    })
  );
}
function w(e) {
  let { possibleDemoAppID: t, className: n } = e,
    r = a(t),
    { data: i } = f(r);
  return i && (i.type == 1 || i.type == 12) && i.related_items?.parent_appid
    ? (0, x.jsx)(T, {
        parentAppID: i.related_items?.parent_appid,
        className: n,
      })
    : null;
}
function T(e) {
  let { parentAppID: t, className: n } = e,
    r = a(t),
    { data: i } = f(r),
    { data: o } = m(r);
  return !i || !o
    ? null
    : (0, x.jsx)(C, {
        appid: t,
        bIsComingSoon: !!o.is_coming_soon,
        bIsFree: !!i.is_free,
        className: n,
      });
}
export { S as n, C as t };
