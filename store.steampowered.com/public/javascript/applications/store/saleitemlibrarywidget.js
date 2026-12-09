/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import { It as t, c as n, dt as r, r as i } from "./chunk~01cfc309bf.js";
import {
  $a as a,
  Cs as o,
  Ds as s,
  Es as c,
  No as l,
  Os as ee,
  Po as u,
  Ss as d,
  To as f,
  Ua as p,
  Wa as m,
  bs as te,
  cs as ne,
  fo as h,
  go as g,
  gr as _,
  gs as v,
  hs as re,
  ir as y,
  mo as b,
  ms as x,
  n as S,
  os as C,
  po as w,
  pr as T,
  uo as E,
  ws as D,
  xs as O,
  zo as k,
} from "./chunk~6b8ddcaac8.js";
import { k as A, p as j } from "./chunk~4eed35ad1f.js";
import { d as M, n as N, p as P, r as F } from "./chunk~cbbb6ae37c.js";
import { n as I, r as L, t as R } from "./chunk~f4c928a27a.js";
import { r as z } from "./chunk~7dcf2f426f.js";
import { t as ie } from "./chunk~4d16ce5d1a.js";
import {
  Fc as B,
  Ib as V,
  Jc as H,
  Rv as U,
  Vv as W,
  Yv as G,
  Zv as K,
  dy as q,
  rd as J,
  ry as Y,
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
    { data: o } = U(t),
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
        classNames: { enterActive: u, enterDone: l, exit: l, exitActive: f },
        children: (0, Z.jsxs)(`div`, {
          ref: s,
          className: w,
          children: [
            (0, Z.jsx)(`div`, {
              className: h,
              children: c
                .filter((e) => !!e.packageid)
                .map((e) =>
                  (0, Z.jsx)(
                    `div`,
                    {
                      className: E,
                      children: (0, Z.jsx)(R, {
                        id: e.packageid || 0,
                        type: `sub`,
                        bForceSmallCapsuleArt: !0,
                        bPreferAssetWithoutOverride: a,
                      }),
                    },
                    `purchaseitem_` + q(t) + `_` + e.packageid,
                  ),
                ),
            }),
            (0, Z.jsx)(`div`, {
              onClick: r,
              className: b,
              children: (0, Z.jsx)(`button`, {
                className: C,
                children: V.Localize(`#Button_Close`),
              }),
            }),
          ],
        }),
      })
    : null;
}
var Q = n((e) => {
  let { id: t, type: n } = e,
    r = _(t, n),
    {
      bHidePrice: i,
      bShowDemoButton: l,
      bPreferDemoStorePage: u,
      bShowPurchaseOptionsButton: f,
      bUseSubscriptionLayout: h,
      bPreferAssetWithoutOverride: b,
    } = e,
    [C, w] = X.useState(!1),
    E = () => w(!C),
    { data: R } = G(r),
    { data: U } = W(r),
    { data: q } = K(r),
    { data: Q } = Y(r),
    oe = A(r),
    se = J();
  if (!R || !U)
    return (0, Z.jsx)(L, { capsules_per_row: [1], is_expanded_display: !0 });
  let ce = H(se),
    $ = R.item_type == 0;
  return (0, Z.jsx)(`div`, {
    className: B(d, k, `LibraryAssetExpandedDisplay`),
    children: (0, Z.jsxs)(j, {
      appid: $ ? R.appid : void 0,
      children: [
        (0, Z.jsxs)(`div`, {
          className: ee,
          children: [
            (0, Z.jsx)(`div`, {
              className: B(s),
              children: (0, Z.jsx)(ie, {
                id: r,
                bPreferDemoStorePage: u,
                children: (0, Z.jsxs)(`div`, {
                  className: c,
                  children: [
                    (0, Z.jsx)(F, { appids: oe }),
                    (0, Z.jsx)(P, {
                      id: r,
                      imageType: `library`,
                      bPreferAssetWithoutOverride: b,
                    }),
                    (0, Z.jsx)(M, { id: r }),
                  ],
                }),
              }),
            }),
            (0, Z.jsxs)(`div`, {
              className: D,
              children: [
                $ &&
                  (0, Z.jsx)(p, {
                    id: r,
                    classOverride: B(`x33TRfA9NLE-`, `WishlistButton`),
                    snr: ce,
                  }),
                (0, Z.jsxs)(`div`, {
                  className: o,
                  children: [
                    (0, Z.jsxs)(`div`, {
                      className: O,
                      children: [
                        U.short_description &&
                          U.short_description.length > 0 &&
                          (0, Z.jsx)(`div`, {
                            className: B(
                              `lsjYiHotCwA-`,
                              `StoreSaleWidgetShortDesc`,
                            ),
                            children: U.short_description,
                          }),
                        (0, Z.jsx)(S, {
                          rgTagIDs: Q
                            ? Q.slice(0, 10).map((e) => e.tagid || 0)
                            : [],
                          instanceNum: 0,
                          bNoStoreLinks: !1,
                        }),
                        (0, Z.jsxs)(`div`, {
                          className: ne,
                          children: [
                            (0, Z.jsx)(`div`, {
                              className: x,
                              children: V.LocalizeReact(
                                `#Sale_ReleaseDate`,
                                (0, Z.jsx)(`span`, { children: a(q) }),
                              ),
                            }),
                            U.developers &&
                              U.developers.length > 0 &&
                              (0, Z.jsxs)(`div`, {
                                className: `llT8dhJgnqw-`,
                                children: [
                                  V.Localize(`#CreatorHome_DevelopedBy`),
                                  (0, Z.jsx)(`span`, {
                                    children: U.developers[0].name,
                                  }),
                                ],
                              }),
                            U.publishers &&
                              U.publishers.length > 0 &&
                              (0, Z.jsxs)(`div`, {
                                className: `llT8dhJgnqw-`,
                                children: [
                                  V.Localize(`#CreatorHome_PublishedBy`),
                                  (0, Z.jsx)(`span`, {
                                    children: U.publishers[0].name,
                                  }),
                                ],
                              }),
                          ],
                        }),
                      ],
                    }),
                    (0, Z.jsx)(`div`, {
                      className: v,
                      children: (0, Z.jsx)(z, {
                        id: r,
                        bPopOutTrailerPlayback: !0,
                      }),
                    }),
                  ],
                }),
                (0, Z.jsx)(`div`, {
                  className: re,
                  children: (0, Z.jsx)(m, { id: r }),
                }),
                (0, Z.jsx)(`div`, {
                  className: g,
                  children:
                    h && $
                      ? (0, Z.jsx)(y, { appid: R.appid, bIsMuted: !1 })
                      : (0, Z.jsxs)(Z.Fragment, {
                          children: [
                            (0, Z.jsx)(T, { id: r }),
                            (0, Z.jsx)(I, {
                              id: r,
                              bShowDemoButton: l,
                              bHidePrice: i,
                              bShowPurchaseOptionsButton: f,
                              fnOnPurchaseOptionsClick: E,
                              bHideWishlistButton: R.is_coming_soon,
                            }),
                          ],
                        }),
                }),
                (0, Z.jsxs)(`div`, {
                  className: te,
                  children: [
                    (0, Z.jsx)(N, { id: r, bPreferAssetWithoutOverride: b }),
                    (0, Z.jsx)(M, { id: r }),
                  ],
                }),
              ],
            }),
          ],
        }),
        (0, Z.jsx)(ae, {
          id: r,
          bPurchaseOptionsExpanded: C,
          fnCollapseOptions: E,
          bPreferAssetWithoutOverride: b,
        }),
      ],
    }),
  });
});
export { Q as t };
