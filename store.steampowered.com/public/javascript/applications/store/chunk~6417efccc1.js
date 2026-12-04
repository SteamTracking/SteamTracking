/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import { It as t, M as n, dt as r, ut as i } from "./chunk~01cfc309bf.js";
import { g as a, t as o } from "./chunk~4eed35ad1f.js";
import {
  Bb as s,
  Br as c,
  Cy as l,
  Hr as u,
  Kr as d,
  Rr as f,
  Vr as p,
  b as m,
  ht as h,
  in as g,
  ix as _,
  mi as v,
  mt as y,
  rn as b,
  sx as x,
  ux as S,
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
    a = _(),
    o = i(),
    s = l(),
    [c, u] = C.useState(!1),
    [p, h] = C.useState(!1),
    g = c || p;
  return (
    C.useEffect(() => r?.(g), [g, r]),
    !S.logged_in || a
      ? null
      : (0, k.jsx)(`div`, {
          className: (0, w.default)(T, p && `-IgNR6MyqQY-`),
          onPointerEnter: () => {
            (u(!0),
              o.prefetchQuery(b(s, S.accountid)),
              o.prefetchQuery(y(s, S.accountid)));
          },
          onPointerLeave: () => u(!1),
          children: (0, k.jsx)(`button`, {
            type: `button`,
            className: E,
            "aria-label": m(`#CapsuleOptions_Label`),
            "aria-expanded": p,
            onClick: (e) => {
              (f((0, k.jsx)(M, { appid: t, snr: n }), e.currentTarget, {
                bOverlapHorizontal: !0,
                bOverlapVertical: !0,
                bPreferPopLeft: !0,
                bDisableMouseOverlay: !0,
                strClassName: (0, w.default)(d, D),
              }).SetOnHideCallback(() => h(!1)),
                h(!0));
            },
            children: (0, k.jsx)(v, { width: 16, height: 16 }),
          }),
        })
  );
}
function M(e) {
  let { appid: t, snr: n } = e,
    { instance: r } = C.useContext(p),
    i = g(t),
    l = h(t),
    { mutate: d } = a(t, !i, n),
    { mutate: f } = o(t, !l, n);
  return (0, k.jsxs)(c, {
    onMouseEnter: () => r.CancelHideMenuTimer(),
    onMouseLeave: () => r.Hide(A),
    children: [
      (0, k.jsx)(u, {
        className: (0, w.default)(O, i === void 0 && `UAGSKkYCRlo-`),
        disabled: i === void 0,
        onSelected: () => d(),
        children: s.Localize(
          i ? `#Sale_RemoveFromWishlist` : `#Sale_AddToWishlist`,
        ),
      }),
      (0, k.jsx)(u, {
        className: (0, w.default)(O, l === void 0 && `UAGSKkYCRlo-`),
        disabled: l === void 0,
        onSelected: () => f(),
        children: s.Localize(l ? `#Sale_RemoveFromIgnored` : `#Sale_Ignore`),
      }),
      (0, k.jsx)(u, {
        className: O,
        onSelected: () => {
          window.location.href = `${x.STORE_BASE_URL}account/preferences/`;
        },
        children: m(`#Menu_Popover_Preferences`),
      }),
    ],
  });
}
export { j as t };
