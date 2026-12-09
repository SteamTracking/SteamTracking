/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import { It as t, M as n, dt as r, ut as i } from "./chunk~01cfc309bf.js";
import { g as a, t as o } from "./chunk~4eed35ad1f.js";
import {
  Br as s,
  Gr as c,
  Ib as l,
  Lr as u,
  Sy as d,
  Vr as f,
  b as p,
  ex as m,
  ht as h,
  in as g,
  mt as _,
  ox as v,
  pi as y,
  rn as b,
  rx as x,
  zr as S,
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
    a = m(),
    o = i(),
    s = d(),
    [l, f] = C.useState(!1),
    [h, g] = C.useState(!1),
    x = l || h;
  return (
    C.useEffect(() => r?.(x), [x, r]),
    !v.logged_in || a
      ? null
      : (0, k.jsx)(`div`, {
          className: (0, w.default)(T, h && `-IgNR6MyqQY-`),
          onPointerEnter: () => {
            (f(!0),
              o.prefetchQuery(b(s, v.accountid)),
              o.prefetchQuery(_(s, v.accountid)));
          },
          onPointerLeave: () => f(!1),
          children: (0, k.jsx)(`button`, {
            type: `button`,
            className: E,
            "aria-label": p(`#CapsuleOptions_Label`),
            "aria-expanded": h,
            onClick: (e) => {
              (u((0, k.jsx)(M, { appid: t, snr: n }), e.currentTarget, {
                bOverlapHorizontal: !0,
                bOverlapVertical: !0,
                bPreferPopLeft: !0,
                bDisableMouseOverlay: !0,
                strClassName: (0, w.default)(c, D),
              }).SetOnHideCallback(() => g(!1)),
                g(!0));
            },
            children: (0, k.jsx)(y, { width: 16, height: 16 }),
          }),
        })
  );
}
function M(e) {
  let { appid: t, snr: n } = e,
    { instance: r } = C.useContext(s),
    i = g(t),
    c = h(t),
    { mutate: u } = a(t, !i, n),
    { mutate: d } = o(t, !c, n);
  return (0, k.jsxs)(S, {
    onMouseEnter: () => r.CancelHideMenuTimer(),
    onMouseLeave: () => r.Hide(A),
    children: [
      (0, k.jsx)(f, {
        className: (0, w.default)(O, i === void 0 && `UAGSKkYCRlo-`),
        disabled: i === void 0,
        onSelected: () => u(),
        children: l.Localize(
          i ? `#Sale_RemoveFromWishlist` : `#Sale_AddToWishlist`,
        ),
      }),
      (0, k.jsx)(f, {
        className: (0, w.default)(O, c === void 0 && `UAGSKkYCRlo-`),
        disabled: c === void 0,
        onSelected: () => d(),
        children: l.Localize(c ? `#Sale_RemoveFromIgnored` : `#Sale_Ignore`),
      }),
      (0, k.jsx)(f, {
        className: O,
        onSelected: () => {
          window.location.href = `${x.STORE_BASE_URL}account/preferences/`;
        },
        children: p(`#Menu_Popover_Preferences`),
      }),
    ],
  });
}
export { j as t };
