/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import { It as t, M as n, dt as r, ut as i } from "./chunk~01cfc309bf.js";
import { g as a, t as o } from "./chunk~4eed35ad1f.js";
import {
  $r as s,
  Qr as c,
  Sx as l,
  Ti as u,
  Tx as d,
  Vy as f,
  Yr as p,
  Zr as m,
  _t as h,
  gn as g,
  hn as _,
  ri as v,
  tx as y,
  vt as b,
  y as x,
  yx as S,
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
    a = S(),
    o = i(),
    s = f(),
    [c, l] = C.useState(!1),
    [m, g] = C.useState(!1),
    y = c || m;
  return (
    C.useEffect(() => r?.(y), [y, r]),
    !d.logged_in || a
      ? null
      : (0, k.jsx)(`div`, {
          className: (0, w.default)(T, m && `-IgNR6MyqQY-`),
          onPointerEnter: () => {
            (l(!0),
              o.prefetchQuery(_(s, d.accountid)),
              o.prefetchQuery(h(s, d.accountid)));
          },
          onPointerLeave: () => l(!1),
          children: (0, k.jsx)(`button`, {
            type: `button`,
            className: E,
            "aria-label": x(`#CapsuleOptions_Label`),
            "aria-expanded": m,
            onClick: (e) => {
              (p((0, k.jsx)(M, { appid: t, snr: n }), e.currentTarget, {
                bOverlapHorizontal: !0,
                bOverlapVertical: !0,
                bPreferPopLeft: !0,
                bDisableMouseOverlay: !0,
                strClassName: (0, w.default)(v, D),
              }).SetOnHideCallback(() => g(!1)),
                g(!0));
            },
            children: (0, k.jsx)(u, { width: 16, height: 16 }),
          }),
        })
  );
}
function M(e) {
  let { appid: t, snr: n } = e,
    { instance: r } = C.useContext(c),
    i = g(t),
    u = b(t),
    { mutate: d } = a(t, !i, n),
    { mutate: f } = o(t, !u, n);
  return (0, k.jsxs)(m, {
    onMouseEnter: () => r.CancelHideMenuTimer(),
    onMouseLeave: () => r.Hide(A),
    children: [
      (0, k.jsx)(s, {
        className: (0, w.default)(O, i === void 0 && `UAGSKkYCRlo-`),
        disabled: i === void 0,
        onSelected: () => d(),
        children: y.Localize(
          i ? `#Sale_RemoveFromWishlist` : `#Sale_AddToWishlist`,
        ),
      }),
      (0, k.jsx)(s, {
        className: (0, w.default)(O, u === void 0 && `UAGSKkYCRlo-`),
        disabled: u === void 0,
        onSelected: () => f(),
        children: y.Localize(u ? `#Sale_RemoveFromIgnored` : `#Sale_Ignore`),
      }),
      (0, k.jsx)(s, {
        className: O,
        onSelected: () => {
          window.location.href = `${l.STORE_BASE_URL}account/preferences/`;
        },
        children: x(`#Menu_Popover_Preferences`),
      }),
    ],
  });
}
export { j as t };
