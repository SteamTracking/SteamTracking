/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import { It as t, dt as n } from "./chunk~01cfc309bf.js";
import { Fs as r, Gt as i } from "./chunk~6b8ddcaac8.js";
import { S as a, g as o, k as s } from "./chunk~4eed35ad1f.js";
import { n as c } from "./chunk~90b9831ad2.js";
import {
  Cx as l,
  Jv as u,
  Mc as d,
  Nc as f,
  Rc as p,
  Zc as m,
  Zr as h,
  in as g,
  od as _,
  sb as v,
  ty as y,
} from "./main.js";
var b = e(t(), 1),
  x = n();
function S(e) {
  let { appid: t, className: n, bTextMode: r } = e,
    i = s(t),
    { data: a } = u(i),
    { data: o } = y(i);
  return (0, x.jsx)(C, {
    appid: t,
    bIsFree: !!a?.is_free,
    bIsComingSoon: !!o?.is_coming_soon,
    bTextMode: r,
    className: n,
  });
}
function C(e) {
  let [t, n] = b.useState(!1),
    u = _(),
    { appid: y, bIsFree: S, bIsComingSoon: C, className: T, bTextMode: E } = e,
    D = s(y),
    { bIsOwned: O } = a(D),
    k = g(y),
    { mutateAsync: A } = o(y, !k, m(u)),
    { elDialogElement: j, fnShowLogonDialog: M } = i(),
    N = async () => {
      l.logged_in ? t || (n(!0), await A(), n(!1)) : M();
    };
  if (O || (!C && S)) return S ? (0, x.jsx)(w, { possibleDemoAppID: y }) : null;
  let P = null;
  return (
    t && !E
      ? (P = (0, x.jsx)(c, { size: 18 }))
      : k
        ? k && (P = E ? v(`#OnWishlist`) : (0, x.jsx)(d, {}))
        : (P = E ? v(`#wishlist_add_to_wishlist`) : (0, x.jsx)(f, {})),
    (0, x.jsxs)(x.Fragment, {
      children: [
        (0, x.jsx)(h, {
          toolTipContent: v(`#AddToWishlist_ttip`),
          children: (0, x.jsx)(`div`, {
            className: p(r, T),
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
    r = s(t),
    { data: i } = u(r);
  return i && (i.type == 1 || i.type == 12) && i.related_items?.parent_appid
    ? (0, x.jsx)(T, {
        parentAppID: i.related_items?.parent_appid,
        className: n,
      })
    : null;
}
function T(e) {
  let { parentAppID: t, className: n } = e,
    r = s(t),
    { data: i } = u(r),
    { data: a } = y(r);
  return !i || !a
    ? null
    : (0, x.jsx)(C, {
        appid: t,
        bIsComingSoon: !!a.is_coming_soon,
        bIsFree: !!i.is_free,
        className: n,
      });
}
export { S as n, C as t };
