/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import { It as t, c as n, dt as r, r as i } from "./chunk~01cfc309bf.js";
import {
  As as a,
  Cs as o,
  Ds as s,
  Es as c,
  Ho as l,
  Io as u,
  Ka as d,
  Lo as f,
  Oo as p,
  Ts as m,
  _o as h,
  _s as ee,
  ds as g,
  go as _,
  gr as v,
  ho as y,
  js as b,
  ks as x,
  ls as S,
  n as te,
  no as ne,
  po as C,
  qa as re,
  sr as w,
  vs as T,
  ws as E,
  yo as D,
  yr as O,
  ys as k,
} from "./chunk~6b8ddcaac8.js";
import { k as A, p as j } from "./chunk~4eed35ad1f.js";
import { d as M, n as N, p as P, r as F } from "./chunk~cbbb6ae37c.js";
import { n as I, r as L, t as R } from "./chunk~f4c928a27a.js";
import { r as z } from "./chunk~7dcf2f426f.js";
import { t as ie } from "./chunk~4d16ce5d1a.js";
import {
  Ay as B,
  Qc as V,
  Sd as H,
  Sy as U,
  dl as W,
  gy as G,
  my as K,
  oy as q,
  ry as J,
  tx as Y,
} from "./main.js";
var X = e(t(), 1),
  Z = r();
function ae(e) {
  let {
      id: t,
      bPurchaseOptionsExpanded: n,
      fnCollapseOptions: r,
      bPreferAssetWithoutOverride: a,
    } = e,
    { data: o } = J(t),
    s = (0, X.useRef)(null);
  if (!o) return null;
  let c = o.purchase_options;
  return c
    ? (0, Z.jsx)(i, {
        nodeRef: s,
        in: n,
        mountOnEnter: !0,
        unmountOnExit: !0,
        timeout: 2e3,
        classNames: { enterActive: f, enterDone: u, exit: u, exitActive: p },
        children: (0, Z.jsxs)(`div`, {
          ref: s,
          className: _,
          children: [
            (0, Z.jsx)(`div`, {
              className: y,
              children: c
                .filter((e) => !!e.packageid)
                .map((e) =>
                  (0, Z.jsx)(
                    `div`,
                    {
                      className: C,
                      children: (0, Z.jsx)(R, {
                        id: e.packageid || 0,
                        type: `sub`,
                        bForceSmallCapsuleArt: !0,
                        bPreferAssetWithoutOverride: a,
                      }),
                    },
                    `purchaseitem_` + B(t) + `_` + e.packageid,
                  ),
                ),
            }),
            (0, Z.jsx)(`div`, {
              onClick: r,
              className: h,
              children: (0, Z.jsx)(`button`, {
                className: S,
                children: Y.Localize(`#Button_Close`),
              }),
            }),
          ],
        }),
      })
    : null;
}
var Q = n((e) => {
  let { id: t, type: n } = e,
    r = O(t, n),
    {
      bHidePrice: i,
      bShowDemoButton: u,
      bPreferDemoStorePage: f,
      bShowPurchaseOptionsButton: p,
      bUseSubscriptionLayout: h,
      bPreferAssetWithoutOverride: _,
    } = e,
    [y, S] = X.useState(!1),
    C = () => S(!y),
    { data: R } = K(r),
    { data: B } = q(r),
    { data: J } = G(r),
    { data: Q } = U(r),
    oe = A(r),
    se = H();
  if (!R || !B)
    return (0, Z.jsx)(L, { capsules_per_row: [1], is_expanded_display: !0 });
  let ce = W(se),
    $ = R.item_type == 0;
  return (0, Z.jsx)(`div`, {
    className: V(m, l, `LibraryAssetExpandedDisplay`),
    children: (0, Z.jsxs)(j, {
      appid: $ ? R.appid : void 0,
      children: [
        (0, Z.jsxs)(`div`, {
          className: b,
          children: [
            (0, Z.jsx)(`div`, {
              className: V(a),
              children: (0, Z.jsx)(ie, {
                id: r,
                bPreferDemoStorePage: f,
                children: (0, Z.jsxs)(`div`, {
                  className: x,
                  children: [
                    (0, Z.jsx)(F, { appids: oe }),
                    (0, Z.jsx)(P, {
                      id: r,
                      imageType: `library`,
                      bPreferAssetWithoutOverride: _,
                    }),
                    (0, Z.jsx)(M, { id: r }),
                  ],
                }),
              }),
            }),
            (0, Z.jsxs)(`div`, {
              className: s,
              children: [
                $ &&
                  (0, Z.jsx)(d, {
                    id: r,
                    classOverride: V(`x33TRfA9NLE-`, `WishlistButton`),
                    snr: ce,
                  }),
                (0, Z.jsxs)(`div`, {
                  className: c,
                  children: [
                    (0, Z.jsxs)(`div`, {
                      className: E,
                      children: [
                        B.short_description &&
                          B.short_description.length > 0 &&
                          (0, Z.jsx)(`div`, {
                            className: V(
                              `lsjYiHotCwA-`,
                              `StoreSaleWidgetShortDesc`,
                            ),
                            children: B.short_description,
                          }),
                        (0, Z.jsx)(te, {
                          rgTagIDs: Q
                            ? Q.slice(0, 10).map((e) => e.tagid || 0)
                            : [],
                          instanceNum: 0,
                          bNoStoreLinks: !1,
                        }),
                        (0, Z.jsxs)(`div`, {
                          className: g,
                          children: [
                            (0, Z.jsx)(`div`, {
                              className: ee,
                              children: Y.LocalizeReact(
                                `#Sale_ReleaseDate`,
                                (0, Z.jsx)(`span`, { children: ne(J) }),
                              ),
                            }),
                            B.developers &&
                              B.developers.length > 0 &&
                              (0, Z.jsxs)(`div`, {
                                className: `llT8dhJgnqw-`,
                                children: [
                                  Y.Localize(`#CreatorHome_DevelopedBy`),
                                  (0, Z.jsx)(`span`, {
                                    children: B.developers[0].name,
                                  }),
                                ],
                              }),
                            B.publishers &&
                              B.publishers.length > 0 &&
                              (0, Z.jsxs)(`div`, {
                                className: `llT8dhJgnqw-`,
                                children: [
                                  Y.Localize(`#CreatorHome_PublishedBy`),
                                  (0, Z.jsx)(`span`, {
                                    children: B.publishers[0].name,
                                  }),
                                ],
                              }),
                          ],
                        }),
                      ],
                    }),
                    (0, Z.jsx)(`div`, {
                      className: k,
                      children: (0, Z.jsx)(z, {
                        id: r,
                        bPopOutTrailerPlayback: !0,
                      }),
                    }),
                  ],
                }),
                (0, Z.jsx)(`div`, {
                  className: T,
                  children: (0, Z.jsx)(re, { id: r }),
                }),
                (0, Z.jsx)(`div`, {
                  className: D,
                  children:
                    h && $
                      ? (0, Z.jsx)(w, { appid: R.appid, bIsMuted: !1 })
                      : (0, Z.jsxs)(Z.Fragment, {
                          children: [
                            (0, Z.jsx)(v, { id: r }),
                            (0, Z.jsx)(I, {
                              id: r,
                              bShowDemoButton: u,
                              bHidePrice: i,
                              bShowPurchaseOptionsButton: p,
                              fnOnPurchaseOptionsClick: C,
                              bHideWishlistButton: R.is_coming_soon,
                            }),
                          ],
                        }),
                }),
                (0, Z.jsxs)(`div`, {
                  className: o,
                  children: [
                    (0, Z.jsx)(N, { id: r, bPreferAssetWithoutOverride: _ }),
                    (0, Z.jsx)(M, { id: r }),
                  ],
                }),
              ],
            }),
          ],
        }),
        (0, Z.jsx)(ae, {
          id: r,
          bPurchaseOptionsExpanded: y,
          fnCollapseOptions: C,
          bPreferAssetWithoutOverride: _,
        }),
      ],
    }),
  });
});
export { Q as t };
