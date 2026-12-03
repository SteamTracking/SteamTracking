/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import { It as t, c as n, dt as r, r as i } from "./chunk~01cfc309bf.js";
import {
  Ao as a,
  Ba as o,
  Cs as s,
  Fo as c,
  Ss as l,
  Ya as ee,
  _s as u,
  bs as d,
  co as f,
  ds as te,
  er as ne,
  fo as p,
  fr as m,
  fs as h,
  gs as g,
  is as _,
  ko as v,
  lo as y,
  lr as b,
  n as re,
  ns as x,
  oo as S,
  uo as C,
  us as w,
  vs as T,
  ws as E,
  xo as D,
  ys as O,
  za as k,
} from "./chunk~6b8ddcaac8.js";
import { O as A, p as j } from "./chunk~4eed35ad1f.js";
import { d as M, n as N, p as P, r as F } from "./chunk~cbbb6ae37c.js";
import { n as I, r as L, t as R } from "./chunk~f4c928a27a.js";
import { r as z } from "./chunk~7dcf2f426f.js";
import { t as ie } from "./chunk~4d16ce5d1a.js";
import {
  $v as B,
  Gv as V,
  Hv as H,
  Rc as U,
  Zc as W,
  od as G,
  py as K,
  sy as q,
  ty as J,
  zb as Y,
} from "./main.js";
var X = e(t(), 1),
  Z = r();
function ae(e) {
  let {
      id: t,
      bPurchaseOptionsExpanded: n,
      fnCollapseOptions: r,
      bPreferAssetWithoutOverride: o,
    } = e,
    { data: s } = H(t),
    c = (0, X.useRef)(null);
  if (!s) return null;
  let l = s.purchase_options;
  return l
    ? (0, Z.jsx)(i, {
        nodeRef: c,
        in: n,
        mountOnEnter: !0,
        unmountOnExit: !0,
        timeout: 2e3,
        classNames: { enterActive: a, enterDone: v, exit: v, exitActive: D },
        children: (0, Z.jsxs)(`div`, {
          ref: c,
          className: y,
          children: [
            (0, Z.jsx)(`div`, {
              className: f,
              children: l
                .filter((e) => !!e.packageid)
                .map((e) =>
                  (0, Z.jsx)(
                    `div`,
                    {
                      className: S,
                      children: (0, Z.jsx)(R, {
                        id: e.packageid || 0,
                        type: `sub`,
                        bForceSmallCapsuleArt: !0,
                        bPreferAssetWithoutOverride: o,
                      }),
                    },
                    `purchaseitem_` + K(t) + `_` + e.packageid,
                  ),
                ),
            }),
            (0, Z.jsx)(`div`, {
              onClick: r,
              className: C,
              children: (0, Z.jsx)(`button`, {
                className: x,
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
    r = m(t, n),
    {
      bHidePrice: i,
      bShowDemoButton: a,
      bPreferDemoStorePage: f,
      bShowPurchaseOptionsButton: v,
      bUseSubscriptionLayout: y,
      bPreferAssetWithoutOverride: x,
    } = e,
    [S, C] = X.useState(!1),
    D = () => C(!S),
    { data: R } = B(r),
    { data: H } = V(r),
    { data: K } = J(r),
    { data: Q } = q(r),
    oe = A(r),
    se = G();
  if (!R || !H)
    return (0, Z.jsx)(L, { capsules_per_row: [1], is_expanded_display: !0 });
  let ce = W(se),
    $ = R.item_type == 0;
  return (0, Z.jsx)(`div`, {
    className: U(T, c, `LibraryAssetExpandedDisplay`),
    children: (0, Z.jsxs)(j, {
      appid: $ ? R.appid : void 0,
      children: [
        (0, Z.jsxs)(`div`, {
          className: E,
          children: [
            (0, Z.jsx)(`div`, {
              className: U(s),
              children: (0, Z.jsx)(ie, {
                id: r,
                bPreferDemoStorePage: f,
                children: (0, Z.jsxs)(`div`, {
                  className: l,
                  children: [
                    (0, Z.jsx)(F, { appids: oe }),
                    (0, Z.jsx)(P, {
                      id: r,
                      imageType: `library`,
                      bPreferAssetWithoutOverride: x,
                    }),
                    (0, Z.jsx)(M, { id: r }),
                  ],
                }),
              }),
            }),
            (0, Z.jsxs)(`div`, {
              className: d,
              children: [
                $ &&
                  (0, Z.jsx)(k, {
                    id: r,
                    classOverride: U(`x33TRfA9NLE-`, `WishlistButton`),
                    snr: ce,
                  }),
                (0, Z.jsxs)(`div`, {
                  className: O,
                  children: [
                    (0, Z.jsxs)(`div`, {
                      className: u,
                      children: [
                        H.short_description &&
                          H.short_description.length > 0 &&
                          (0, Z.jsx)(`div`, {
                            className: U(
                              `lsjYiHotCwA-`,
                              `StoreSaleWidgetShortDesc`,
                            ),
                            children: H.short_description,
                          }),
                        (0, Z.jsx)(re, {
                          rgTagIDs: Q
                            ? Q.slice(0, 10).map((e) => e.tagid || 0)
                            : [],
                          instanceNum: 0,
                          bNoStoreLinks: !1,
                        }),
                        (0, Z.jsxs)(`div`, {
                          className: _,
                          children: [
                            (0, Z.jsx)(`div`, {
                              className: w,
                              children: Y.LocalizeReact(
                                `#Sale_ReleaseDate`,
                                (0, Z.jsx)(`span`, { children: ee(K) }),
                              ),
                            }),
                            H.developers &&
                              H.developers.length > 0 &&
                              (0, Z.jsxs)(`div`, {
                                className: `llT8dhJgnqw-`,
                                children: [
                                  Y.Localize(`#CreatorHome_DevelopedBy`),
                                  (0, Z.jsx)(`span`, {
                                    children: H.developers[0].name,
                                  }),
                                ],
                              }),
                            H.publishers &&
                              H.publishers.length > 0 &&
                              (0, Z.jsxs)(`div`, {
                                className: `llT8dhJgnqw-`,
                                children: [
                                  Y.Localize(`#CreatorHome_PublishedBy`),
                                  (0, Z.jsx)(`span`, {
                                    children: H.publishers[0].name,
                                  }),
                                ],
                              }),
                          ],
                        }),
                      ],
                    }),
                    (0, Z.jsx)(`div`, {
                      className: h,
                      children: (0, Z.jsx)(z, {
                        id: r,
                        bPopOutTrailerPlayback: !0,
                      }),
                    }),
                  ],
                }),
                (0, Z.jsx)(`div`, {
                  className: te,
                  children: (0, Z.jsx)(o, { id: r }),
                }),
                (0, Z.jsx)(`div`, {
                  className: p,
                  children:
                    y && $
                      ? (0, Z.jsx)(ne, { appid: R.appid, bIsMuted: !1 })
                      : (0, Z.jsxs)(Z.Fragment, {
                          children: [
                            (0, Z.jsx)(b, { id: r }),
                            (0, Z.jsx)(I, {
                              id: r,
                              bShowDemoButton: a,
                              bHidePrice: i,
                              bShowPurchaseOptionsButton: v,
                              fnOnPurchaseOptionsClick: D,
                              bHideWishlistButton: R.is_coming_soon,
                            }),
                          ],
                        }),
                }),
                (0, Z.jsxs)(`div`, {
                  className: g,
                  children: [
                    (0, Z.jsx)(N, { id: r, bPreferAssetWithoutOverride: x }),
                    (0, Z.jsx)(M, { id: r }),
                  ],
                }),
              ],
            }),
          ],
        }),
        (0, Z.jsx)(ae, {
          id: r,
          bPurchaseOptionsExpanded: S,
          fnCollapseOptions: D,
          bPreferAssetWithoutOverride: x,
        }),
      ],
    }),
  });
});
export { Q as t };
