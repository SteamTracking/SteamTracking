/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import { It as t, M as n, dt as r, ut as i } from "./chunk~01cfc309bf.js";
import { g as a, t as o } from "./chunk~4eed35ad1f.js";
import {
  Br as s,
  Cy as c,
  Hr as l,
  Kr as u,
  Rr as d,
  Vr as f,
  b as p,
  ht as m,
  in as h,
  lx as g,
  mi as _,
  mt as v,
  ox as y,
  rn as b,
  rx as x,
  zb as S,
} from "./main.js";
var C = e(t(), 1),
  w = e(n(), 1),
  T = `pJ01R8Rviwk-`,
  E = `_7U7Xu4nDCJA-`,
  D = `_653656tCiGM-`,
  O = `uFpeqSdc1hU-`,
  k = r(),
  A = 150;
function j(e) {
  let { appid: t, snr: n, onActiveChange: r } = e,
    a = x(),
    o = i(),
    s = c(),
    [l, f] = C.useState(!1),
    [m, h] = C.useState(!1),
    y = l || m;
  return (
    C.useEffect(() => r?.(y), [y, r]),
    !g.logged_in || a
      ? null
      : (0, k.jsx)(`div`, {
          className: (0, w.default)(T, m && `-IgNR6MyqQY-`),
          onPointerEnter: () => {
            (f(!0),
              o.prefetchQuery(b(s, g.accountid)),
              o.prefetchQuery(v(s, g.accountid)));
          },
          onPointerLeave: () => f(!1),
          children: (0, k.jsx)(`button`, {
            type: `button`,
            className: E,
            "aria-label": p(`#CapsuleOptions_Label`),
            "aria-expanded": m,
            onClick: (e) => {
              (d((0, k.jsx)(M, { appid: t, snr: n }), e.currentTarget, {
                bOverlapHorizontal: !0,
                bOverlapVertical: !0,
                bPreferPopLeft: !0,
                bDisableMouseOverlay: !0,
                strClassName: (0, w.default)(u, D),
              }).SetOnHideCallback(() => h(!1)),
                h(!0));
            },
            children: (0, k.jsx)(_, { width: 16, height: 16 }),
          }),
        })
  );
}
function M(e) {
  let { appid: t, snr: n } = e,
    { instance: r } = C.useContext(f),
    i = h(t),
    c = m(t),
    { mutate: u } = a(t, !i, n),
    { mutate: d } = o(t, !c, n);
  return (0, k.jsxs)(s, {
    onMouseEnter: () => r.CancelHideMenuTimer(),
    onMouseLeave: () => r.Hide(A),
    children: [
      (0, k.jsx)(l, {
        className: (0, w.default)(O, i === void 0 && `UAGSKkYCRlo-`),
        disabled: i === void 0,
        onSelected: () => u(),
        children: S.Localize(
          i ? `#Sale_RemoveFromWishlist` : `#Sale_AddToWishlist`,
        ),
      }),
      (0, k.jsx)(l, {
        className: (0, w.default)(O, c === void 0 && `UAGSKkYCRlo-`),
        disabled: c === void 0,
        onSelected: () => d(),
        children: S.Localize(c ? `#Sale_RemoveFromIgnored` : `#Sale_Ignore`),
      }),
      (0, k.jsx)(l, {
        className: O,
        onSelected: () => {
          window.location.href = `${y.STORE_BASE_URL}account/preferences/`;
        },
        children: p(`#Menu_Popover_Preferences`),
      }),
    ],
  });
}
export { j as t };
