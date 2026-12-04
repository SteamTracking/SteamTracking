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
  Ya as u,
  _s as d,
  bs as f,
  co as p,
  ds as m,
  er as h,
  fo as ee,
  fr as te,
  fs as ne,
  gs as g,
  is as _,
  ko as v,
  lo as y,
  lr as b,
  n as x,
  ns as S,
  oo as C,
  uo as w,
  us as re,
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
  Bb as V,
  Gv as H,
  Hv as U,
  Rc as W,
  Zc as G,
  od as K,
  py as q,
  sy as J,
  ty as Y,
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
    { data: s } = U(t),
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
              className: p,
              children: l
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
                        bPreferAssetWithoutOverride: o,
                      }),
                    },
                    `purchaseitem_` + q(t) + `_` + e.packageid,
                  ),
                ),
            }),
            (0, Z.jsx)(`div`, {
              onClick: r,
              className: w,
              children: (0, Z.jsx)(`button`, {
                className: S,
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
    r = te(t, n),
    {
      bHidePrice: i,
      bShowDemoButton: a,
      bPreferDemoStorePage: p,
      bShowPurchaseOptionsButton: v,
      bUseSubscriptionLayout: y,
      bPreferAssetWithoutOverride: S,
    } = e,
    [C, w] = X.useState(!1),
    D = () => w(!C),
    { data: R } = B(r),
    { data: U } = H(r),
    { data: q } = Y(r),
    { data: Q } = J(r),
    oe = A(r),
    se = K();
  if (!R || !U)
    return (0, Z.jsx)(L, { capsules_per_row: [1], is_expanded_display: !0 });
  let ce = G(se),
    $ = R.item_type == 0;
  return (0, Z.jsx)(`div`, {
    className: W(T, c, `LibraryAssetExpandedDisplay`),
    children: (0, Z.jsxs)(j, {
      appid: $ ? R.appid : void 0,
      children: [
        (0, Z.jsxs)(`div`, {
          className: E,
          children: [
            (0, Z.jsx)(`div`, {
              className: W(s),
              children: (0, Z.jsx)(ie, {
                id: r,
                bPreferDemoStorePage: p,
                children: (0, Z.jsxs)(`div`, {
                  className: l,
                  children: [
                    (0, Z.jsx)(F, { appids: oe }),
                    (0, Z.jsx)(P, {
                      id: r,
                      imageType: `library`,
                      bPreferAssetWithoutOverride: S,
                    }),
                    (0, Z.jsx)(M, { id: r }),
                  ],
                }),
              }),
            }),
            (0, Z.jsxs)(`div`, {
              className: f,
              children: [
                $ &&
                  (0, Z.jsx)(k, {
                    id: r,
                    classOverride: W(`x33TRfA9NLE-`, `WishlistButton`),
                    snr: ce,
                  }),
                (0, Z.jsxs)(`div`, {
                  className: O,
                  children: [
                    (0, Z.jsxs)(`div`, {
                      className: d,
                      children: [
                        U.short_description &&
                          U.short_description.length > 0 &&
                          (0, Z.jsx)(`div`, {
                            className: W(
                              `lsjYiHotCwA-`,
                              `StoreSaleWidgetShortDesc`,
                            ),
                            children: U.short_description,
                          }),
                        (0, Z.jsx)(x, {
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
                              className: re,
                              children: V.LocalizeReact(
                                `#Sale_ReleaseDate`,
                                (0, Z.jsx)(`span`, { children: u(q) }),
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
                      className: ne,
                      children: (0, Z.jsx)(z, {
                        id: r,
                        bPopOutTrailerPlayback: !0,
                      }),
                    }),
                  ],
                }),
                (0, Z.jsx)(`div`, {
                  className: m,
                  children: (0, Z.jsx)(o, { id: r }),
                }),
                (0, Z.jsx)(`div`, {
                  className: ee,
                  children:
                    y && $
                      ? (0, Z.jsx)(h, { appid: R.appid, bIsMuted: !1 })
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
                    (0, Z.jsx)(N, { id: r, bPreferAssetWithoutOverride: S }),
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
          fnCollapseOptions: D,
          bPreferAssetWithoutOverride: S,
        }),
      ],
    }),
  });
});
export { Q as t };
