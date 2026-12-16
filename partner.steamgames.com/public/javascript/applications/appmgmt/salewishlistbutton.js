/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import {
  At as e,
  cn as t,
  it as n,
  j as r,
  vt as i,
} from "./chunk~de7f2df91c.js";
import { Fi as a, Ii as o, _n as s } from "./chunk~1fa4b8f2ff.js";
import { _ as c, x as l } from "./chunk~0a99e05c44.js";
import {
  Dn as u,
  N as d,
  _n as f,
  it as p,
  rt as m,
} from "./chunk~6b8ddcaac8.js";
import "./chunk~c0bc1e08f9.js";
import { C as h } from "./chunk~31ad425656.js";
import { r as g } from "./chunk~b390ee0f78.js";
import { r as _ } from "./chunk~9a06851bec.js";
import { l as v } from "./chunk~8ceeb46076.js";
import { t as y } from "./chunk~ada233e34d.js";
var b = t(e(), 1),
  x = i();
function S(e) {
  let { appid: t, className: n, bTextMode: r } = e,
    i = g(t),
    { data: a } = c(i),
    { data: o } = l(i);
  return (0, x.jsx)(C, {
    appid: t,
    bIsFree: !!a?.is_free,
    bIsComingSoon: !!o?.is_coming_soon,
    bTextMode: r,
    className: n,
  });
}
function C(e) {
  let [t, i] = b.useState(!1),
    c = _(),
    { appid: l, bIsFree: S, bIsComingSoon: C, className: T, bTextMode: E } = e,
    D = g(l),
    { bIsOwned: O } = u(D),
    k = p(l),
    { mutateAsync: A } = m(l, !k, v(c)),
    { elDialogElement: j, fnShowLogonDialog: M } = d(),
    N = async () => {
      n.logged_in ? t || (i(!0), await A(), i(!1)) : M();
    };
  if (O || (!C && S)) return S ? (0, x.jsx)(w, { possibleDemoAppID: l }) : null;
  let P = null;
  return (
    t && !E
      ? (P = (0, x.jsx)(y, { size: 18 }))
      : k
        ? k && (P = E ? h(`#OnWishlist`) : (0, x.jsx)(a, {}))
        : (P = E ? h(`#wishlist_add_to_wishlist`) : (0, x.jsx)(o, {})),
    (0, x.jsxs)(x.Fragment, {
      children: [
        (0, x.jsx)(s, {
          toolTipContent: h(`#AddToWishlist_ttip`),
          children: (0, x.jsx)(`div`, {
            className: r(f, T),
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
    r = g(t),
    { data: i } = c(r);
  return i && (i.type == 1 || i.type == 12) && i.related_items?.parent_appid
    ? (0, x.jsx)(T, {
        parentAppID: i.related_items?.parent_appid,
        className: n,
      })
    : null;
}
function T(e) {
  let { parentAppID: t, className: n } = e,
    r = g(t),
    { data: i } = c(r),
    { data: a } = l(r);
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
