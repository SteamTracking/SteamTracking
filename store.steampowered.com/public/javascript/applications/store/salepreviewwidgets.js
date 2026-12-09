/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import { It as t, dt as n, ut as r } from "./chunk~01cfc309bf.js";
import {
  $a as i,
  $o as a,
  As as o,
  Eo as s,
  Es as c,
  Gn as l,
  Is as u,
  Kn as d,
  Ko as f,
  Ms as p,
  Ns as m,
  Ps as ee,
  Qa as te,
  Qo as h,
  Rs as ne,
  Ss as re,
  Ts as ie,
  Ua as g,
  Wa as ae,
  Wo as oe,
  Zo as _,
  _s as se,
  bs as ce,
  do as v,
  es as y,
  gr as le,
  io as b,
  ir as ue,
  is as de,
  js as fe,
  ks as pe,
  lo as me,
  pr as he,
  sr as ge,
  ss as _e,
  t as x,
  to as S,
  tr as ve,
  wr as ye,
  yr as C,
} from "./chunk~6b8ddcaac8.js";
import { n as be } from "./chunk~751f63337e.js";
import {
  C as w,
  k as xe,
  m as Se,
  p as Ce,
  v as we,
  w as T,
  y as Te,
} from "./chunk~4eed35ad1f.js";
import { i as Ee, r as De } from "./chunk~4c13037b22.js";
import { d as Oe, p as E, r as ke } from "./chunk~cbbb6ae37c.js";
import { n as Ae, t as je } from "./chunk~56437c278a.js";
import {
  Fc as D,
  Fv as O,
  Hc as k,
  Hv as A,
  Ib as j,
  Lc as Me,
  Ol as Ne,
  Or as M,
  Sb as N,
  Tb as P,
  Vv as F,
  Wv as I,
  Xv as Pe,
  Yv as L,
  Zv as R,
  bv as Fe,
  cb as z,
  dy as Ie,
  ex as Le,
  fn as Re,
  rd as ze,
  ry as Be,
  sb as B,
  vx as Ve,
  yl as He,
} from "./main.js";
var V = e(t(), 1),
  H = `x33TRfA9NLE-`,
  Ue = `UWpi28gEMso-`,
  U = n(),
  We = 6;
function Ge(e) {
  let { id: t, bHideInLibraryApps: n } = e,
    { data: r } = I(t),
    i = r?.item_type == 2,
    { data: a } = T(),
    o = V.useMemo(() => {
      if (r)
        return r.item_type === 1 || r.item_type === 2
          ? (r.included_appids || [])
              .filter((e) => !i || !n || !a?.has(e))
              .map((e) => ({ appid: e }))
          : (console.error(
              `ContentsPreviewList unexpected store item type:`,
              r.item_type,
            ),
            null);
    }, [r, n, i, a]);
  if (!o || o.length == 0) return null;
  let c = o.length,
    l = j.LocalizePlural(`#Sale_ContentPreview`, c);
  if (i && r) {
    let e = r.included_appids?.length || 0;
    e != c && (l = j.Localize(`#Sale_Bundle_CompletePartialSet`, e - c, e));
  }
  return (0, U.jsxs)(`div`, {
    className: v,
    children: [
      (0, U.jsxs)(`div`, {
        className: s,
        children: [
          i &&
            (0, U.jsx)(`span`, {
              className: `_8o-dkC5O1co-`,
              children: j.Localize(`#AppType_bundle`),
            }),
          l,
        ],
      }),
      (0, U.jsx)(`div`, {
        className: _,
        children: o
          .slice(0, We)
          .map((e) => (0, U.jsx)(W, { id: e }, `preview${Ie(e)}`)),
      }),
    ],
  });
}
function W(e) {
  let { id: t } = e,
    { data: n } = Pe(t),
    { data: r } = L(t);
  if (!n || !r) return null;
  let i = Me(n, `small_capsule`);
  return (0, U.jsx)(C, {
    id: t,
    className: a,
    hoverProps: { direction: `right`, style: { minWidth: `350px` } },
    children: (0, U.jsx)(`img`, {
      src: i,
      className: h,
      loading: `lazy`,
      alt: r.name || ``,
    }),
  });
}
var G = `WYXlhoxwBlU-`,
  K = `Ypf4QLCxqQU-`,
  q = `rDvoly1XGQk-`,
  Ke = `n2t7u-oXiwM-`,
  qe = `a1UUU8zD1Lg-`,
  Je = `jP-Qr-tpETg-`,
  J = `triBTPpfZNQ-`,
  Y = `Ep0wQ-6tJLw-`,
  Ye = `-Rp0JgQXMoA-`,
  Xe = `QWDBAVIUpho-`,
  Ze = `JAphvRffM9M-`,
  Qe = `FQQL32BdomI-`,
  $e = `xNRz-0kPOeE-`,
  X = `-F6L5ywkZiU-`,
  et = `_4eS9H8fFOdo-`,
  Z = `_7fjzkXY-Nhs-`,
  tt = `qNcrltVSVzI-`,
  nt = `A-4nfbw4-fY-`,
  rt = `oe2Jr-slLMU-`,
  it = `DGZ5Ptl37g4-`,
  at = `zstB61TOiBA-`,
  ot = `-ZEsfMgRePw-`,
  st = `P-N-CSZ-VX8-`,
  ct = `aZng9sDwNZg-`,
  lt = `x80z1JoR9dc-`,
  ut = `X-2r-tUH1gQ-`,
  dt = `-A11cjkYCU8-`,
  ft = `_10gRNaJtPOU-`,
  pt = `UskT6FngUB8-`,
  mt = `L03Y6ydPSDM-`,
  ht = `rX8DGzBU5pU-`,
  gt = `_8mKyAzWvx8I-`,
  _t = `RfxR9kxm2-o-`,
  vt = `_3EpVljmp8Bg-`,
  yt = `h1-hm2PiNH0-`,
  bt = `ruaMViMLvdA-`;
function xt(e) {
  let {
    capsules_per_row: t,
    is_generic: n,
    is_generic_trailer: r,
    is_event_dash_row: i,
    is_trailer_carousel: a,
    is_spotlights: o,
    is_item_browser: s,
    is_maincap: c,
    is_expanded_maincap: l,
    is_expanded_display: u,
    show_auto_advance_bar: d,
    swipe_row: f,
  } = e;
  if (typeof f == `string`)
    return (0, U.jsx)(Q, {
      children: (0, U.jsx)(`div`, {
        className: D(q, Ke),
        children: [0, 1, 2, 3, 4].map((e) =>
          (0, U.jsx)(
            `div`,
            {
              className: D(qe, f === `tall_capsule` && `RDPLi3Xo-Mk-`),
              children: (0, U.jsx)(`div`, { className: K }),
            },
            e,
          ),
        ),
      }),
    });
  if (f)
    return (0, U.jsx)(Q, {
      children: (0, U.jsx)(`div`, {
        className: q,
        children: [0, 1].map((e) =>
          (0, U.jsx)(
            `div`,
            { className: K, style: { width: f.width, height: f.height } },
            e,
          ),
        ),
      }),
    });
  if (!t) return null;
  if (n)
    return (0, U.jsx)(Q, {
      children: (0, U.jsx)(`div`, {
        className: Je,
        children: (0, U.jsx)(`div`, { className: J }),
      }),
    });
  if (r)
    return (0, U.jsx)(Q, {
      children: (0, U.jsx)(`div`, {
        className: Y,
        children: (0, U.jsx)(`div`, { className: J }),
      }),
    });
  if (a)
    return (0, U.jsxs)(Q, {
      children: [
        (0, U.jsxs)(`div`, {
          className: dt,
          children: [
            (0, U.jsx)(`div`, {
              className: ft,
              children: (0, U.jsx)(`div`, { className: J }),
            }),
            (0, U.jsx)(`div`, {
              className: pt,
              children: (0, U.jsx)(`div`, { className: J }),
            }),
          ],
        }),
        d &&
          (0, U.jsx)(`div`, {
            className: `lvoTx8-ZMMw-`,
            children: (0, U.jsx)(`div`, { className: `triBTPpfZNQ-` }),
          }),
      ],
    });
  if (i)
    return (0, U.jsx)(Q, {
      children: (0, U.jsxs)(`div`, {
        className: at,
        children: [
          (0, U.jsx)(`div`, { className: D(ot, K) }),
          (0, U.jsxs)(`div`, {
            className: D(st),
            children: [
              (0, U.jsx)(`div`, { className: D(ct, K) }),
              (0, U.jsx)(`div`, { className: D(lt, K) }),
              (0, U.jsx)(`div`, { className: D(ut, K) }),
            ],
          }),
        ],
      }),
    });
  if (o)
    return (0, U.jsx)(Q, {
      children: (0, U.jsxs)(`div`, {
        className: rt,
        children: [
          (0, U.jsx)(`div`, { className: K }),
          (0, U.jsx)(`div`, { className: K }),
          (0, U.jsxs)(`div`, {
            className: it,
            children: [
              (0, U.jsx)(`div`, { className: K }),
              (0, U.jsx)(`div`, { className: K }),
            ],
          }),
        ],
      }),
    });
  if (c)
    return (0, U.jsx)(Q, {
      children: (0, U.jsxs)(`div`, {
        className: D({ [_t]: !0, [void 0]: l }),
        children: [
          (0, U.jsx)(`div`, { className: K }),
          (0, U.jsxs)(`div`, {
            className: D(st),
            children: [
              (0, U.jsx)(`div`, { className: D(ct, K) }),
              (0, U.jsx)(`div`, { className: D(lt, K) }),
              (0, U.jsx)(`div`, { className: D(vt, K) }),
              (0, U.jsx)(`div`, { className: D(yt, K) }),
              (0, U.jsx)(`div`, { className: D(bt, K) }),
            ],
          }),
        ],
      }),
    });
  if (u)
    return (0, U.jsx)(Q, {
      children: (0, U.jsxs)(`div`, {
        className: mt,
        children: [
          (0, U.jsx)(`div`, { className: D(ht, K) }),
          (0, U.jsx)(`div`, { className: D(gt, K) }),
        ],
      }),
    });
  if (s) {
    let e = [];
    for (let n = 0; n < t[0]; n++)
      e.push(
        (0, U.jsx)(
          k,
          {
            className: Qe,
            focusable: !0,
            children: (0, U.jsx)(`div`, { className: K }),
          },
          `item_browse_ghost_` + n,
        ),
      );
    return (0, U.jsx)(Q, { children: e });
  }
  return t?.length == 1
    ? t[0] == 1
      ? (0, U.jsx)(Q, {
          children: (0, U.jsx)(`div`, {
            className: Ze,
            children: (0, U.jsx)(`div`, { className: K }),
          }),
        })
      : t[0] == 4
        ? (0, U.jsx)(Q, {
            children: (0, U.jsxs)(`div`, {
              className: Xe,
              children: [
                (0, U.jsx)(`div`, { className: K }),
                (0, U.jsx)(`div`, { className: K }),
                (0, U.jsx)(`div`, { className: K }),
                (0, U.jsx)(`div`, { className: K }),
              ],
            }),
          })
        : (0, U.jsx)(Q, {
            children: (0, U.jsxs)(`div`, {
              className: Ye,
              children: [
                (0, U.jsx)(`div`, { className: K }),
                (0, U.jsx)(`div`, { className: K }),
                (0, U.jsx)(`div`, { className: K }),
              ],
            }),
          })
    : t?.length == 2
      ? t[0] == 3 && t[1] == 3
        ? (0, U.jsx)(Q, {
            children: (0, U.jsxs)(`div`, {
              className: $e,
              children: [
                (0, U.jsxs)(`div`, {
                  className: D(X, Z),
                  children: [
                    (0, U.jsx)(`div`, { className: K }),
                    (0, U.jsx)(`div`, { className: K }),
                    (0, U.jsx)(`div`, { className: K }),
                  ],
                }),
                (0, U.jsxs)(`div`, {
                  className: D(X, Z),
                  children: [
                    (0, U.jsx)(`div`, { className: K }),
                    (0, U.jsx)(`div`, { className: K }),
                    (0, U.jsx)(`div`, { className: K }),
                  ],
                }),
              ],
            }),
          })
        : (0, U.jsx)(Q, {
            children: (0, U.jsxs)(`div`, {
              className: $e,
              children: [
                (0, U.jsxs)(`div`, {
                  className: D(X, et),
                  children: [
                    (0, U.jsx)(`div`, { className: K }),
                    (0, U.jsx)(`div`, { className: K }),
                  ],
                }),
                (0, U.jsxs)(`div`, {
                  className: D(X, Z),
                  children: [
                    (0, U.jsx)(`div`, { className: K }),
                    (0, U.jsx)(`div`, { className: K }),
                    (0, U.jsx)(`div`, { className: K }),
                  ],
                }),
              ],
            }),
          })
      : (0, U.jsx)(Q, {
          children: (0, U.jsxs)(`div`, {
            className: tt,
            children: [
              (0, U.jsxs)(`div`, {
                className: D(X, et),
                children: [
                  (0, U.jsx)(`div`, { className: K }),
                  (0, U.jsx)(`div`, { className: K }),
                ],
              }),
              (0, U.jsxs)(`div`, {
                className: D(X, Z),
                children: [
                  (0, U.jsx)(`div`, { className: K }),
                  (0, U.jsx)(`div`, { className: K }),
                  (0, U.jsx)(`div`, { className: K }),
                ],
              }),
              (0, U.jsxs)(`div`, {
                className: D(X, nt),
                children: [
                  (0, U.jsx)(`div`, { className: K }),
                  (0, U.jsx)(`div`, { className: K }),
                  (0, U.jsx)(`div`, { className: K }),
                  (0, U.jsx)(`div`, { className: K }),
                ],
              }),
            ],
          }),
        });
}
function Q(e) {
  return (0, U.jsx)(k, {
    className: D(G, e.className),
    focusableIfEmpty: !0,
    children: e.children,
  });
}
function St(e) {
  let [t, n] = (0, V.useState)(void 0),
    { data: i } = I(e),
    { data: a } = Be(e),
    o = r(),
    s = Fe();
  return (
    (0, V.useEffect)(() => {
      if (i) {
        if (a && a.length > 0) n(a);
        else if (i.related_items?.parent_appid) {
          let e = { appid: i.related_items?.parent_appid };
          (async () => {
            let t = await o.fetchQuery(O(s, e));
            t && t.length > 0 && n(t);
          })();
        }
      }
    }, [s, o, i, a]),
    t
  );
}
function Ct(e) {
  let { id: t } = e;
  return t ? (0, U.jsx)(wt, { id: t }) : null;
}
function wt(e) {
  let { id: t } = e,
    n = St(t);
  return n
    ? (0, U.jsx)(`div`, {
        className: m,
        children: n
          .slice(0, 10)
          .map((e) =>
            (0, U.jsx)(x, { tagid: e.tagid, className: b }, `tag_` + e.tagid),
          ),
      })
    : null;
}
function $(e) {
  let {
      id: t,
      bShowDemoButton: n,
      bShowPurchaseOptionsButton: r,
      fnOnPurchaseOptionsClick: i,
      bHidePrice: a,
      bShowDeckCompatibilityDialog: o,
      eHardwareCompatibilityDisplay: s,
      className: c,
      bShowCartButton: u,
    } = e,
    { data: f } = I(t),
    { data: p } = R(t),
    { data: m } = A(t),
    { bIsOwned: ee } = w(t),
    [te, h] = Se(o, s);
  if (!f) return null;
  let ne =
      (f.type === 1 && !p?.is_coming_soon) ||
      (f.related_items?.demo_appid && f.related_items?.demo_appid.length > 0),
    re = be(f.type),
    ie = n && re && ne,
    g = null;
  if (!ee && m?.is_free_to_keep && m?.free_to_keep_ends) {
    let e = m.free_to_keep_ends,
      t = B(
        `#Sale_default_label_Free_Promo_Description_Short`,
        P(e) + ` @ ` + N(e, { bForce24HourClock: !1 }),
      );
    g = (0, U.jsxs)(`div`, {
      className: y,
      children: [
        t,
        (0, U.jsx)(M, {
          tooltip: B(`#Sale_default_Tooltip_Free_Promo_Limitation`),
        }),
      ],
    });
  }
  return (0, U.jsxs)(`div`, {
    className: D(_e, c),
    children: [
      g,
      (0, U.jsxs)(`div`, {
        className: se,
        children: [
          !!ie && (0, U.jsx)(l, { id: t, className: `R0sGSaFdUWo-` }),
          !a &&
            f.type !== 1 &&
            (0, U.jsxs)(U.Fragment, {
              children: [
                !(!r || f.is_free) &&
                  (0, U.jsx)(Tt, { fnOnPurchaseOptionsClick: i }),
                !(!u || f.is_free) &&
                  (0, U.jsx)(d, { id: t, className: `CartBtn` }),
              ],
            }),
          !a && (0, U.jsx)(ge, { id: t }),
          te && (0, U.jsx)(ye, { id: t, compatibility: h }),
        ],
      }),
    ],
  });
}
function Tt(e) {
  return (0, U.jsx)(`div`, {
    className: S,
    onClick: e.fnOnPurchaseOptionsClick,
    children: (0, U.jsx)(`span`, {
      children: B(`#EventDisplay_CallToAction_ShowPurchaseOptions_Button`),
    }),
  });
}
function Et(e) {
  let {
      id: t,
      type: n,
      bShowDemoButton: r,
      bPreferDemoStorePage: i,
      bHidePrice: a,
      bUseSubscriptionLayout: o,
      bHidePlatforms: s,
      bHideContainedApps: l,
      bAllowTwoLinesForHeader: d,
      bShowReviewSummary: p,
      bShowDeckCompatibilityDialog: m,
      eHardwareCompatibilityDisplay: h,
      bAutoFocus: oe,
      fnOnClickOverride: _,
      bIsMarketingMessage: v,
      bPreferAssetWithoutOverride: y,
    } = e,
    b = le(t, n),
    [x, S] = (0, V.useState)(!1),
    ye = ze(),
    { data: C, isPending: be } = L(b),
    { data: w } = A(b),
    { data: O } = R(b),
    { data: j } = T(),
    Me = xe(b),
    M = (0, V.useRef)(null),
    [N, P] = (0, V.useState)(!1),
    F = Le(),
    [I, Pe] = (0, V.useState)(!1);
  ((0, V.useEffect)(() => {
    if (!I) {
      S(!1);
      return;
    }
    let e = window.setTimeout(() => S(!0), 500);
    return () => window.clearTimeout(e);
  }, [I]),
    (0, V.useEffect)(() => {
      M.current && P(M.current.offsetWidth < 370);
    }, [M]));
  let Fe = (0, V.useMemo)(
      () => (i && C && De(C) ? { appid: Ee(C)[0] } : b),
      [i, b, C],
    ),
    { strStoreURL: z, snr: Be } = ve(C, i),
    B = Ae(v ? void 0 : b);
  if (!C)
    return be
      ? (0, U.jsx)(xt, { capsules_per_row: [1], is_item_browser: !0 })
      : null;
  let H = C.included_appids?.length || 0,
    Ue = C.included_appids?.filter((e) => j?.has(e))?.length || 0,
    We = C.item_type == 2 && !!w?.must_purchase_as_set,
    W = !l && H > 1,
    G = C.item_type == 1 && H == 1,
    K = C.item_type == 0 || G,
    q = G && C.appid,
    Ke = C.name || ``,
    qe = te(O, w),
    Je = F || !O?.is_coming_soon || qe,
    [J, Y] = Se(m, h);
  return (0, U.jsxs)(k, {
    className: D({ [pe]: !0, [void 0]: d, StoreSaleWidgetOuterContainer: !0 }),
    "flow-children": `grid`,
    navEntryPreferPosition: Ne.PREFERRED_CHILD,
    autoFocus: oe,
    navKey: `preview_widget_` + Ie(b),
    ...B,
    children: [
      (0, U.jsx)(Ce, {
        appid: K && `appid` in b ? b.appid : void 0,
        children: (0, U.jsxs)(He, {
          onClick: v ? _ : void 0,
          className: D({ [re]: !0, [de]: !0, [f]: v }),
          ...je(C, ye, F, !!i, void 0, _),
          preferredFocus: W,
          onFocusWithin: F ? Pe : void 0,
          children: [
            (0, U.jsx)(`div`, {
              className: D(ie),
              children: (0, U.jsx)(Dt, {
                id: Fe,
                strURL: z,
                children: (0, U.jsxs)(`div`, {
                  className: c,
                  children: [
                    (0, U.jsx)(ke, { appids: Me }),
                    (0, U.jsx)(E, {
                      id: b,
                      imageType: `header`,
                      bPreferAssetWithoutOverride: y,
                    }),
                    (0, U.jsx)(Oe, { id: b }),
                    (0, U.jsx)(we, {
                      id: b,
                      active: b && x,
                      bIsHoverMode: !0,
                      eGrowOnActivate: F
                        ? void 0
                        : Te.k_ETrailerGrowAmount_Medium,
                    }),
                  ],
                }),
              }),
            }),
            (0, U.jsxs)(`div`, {
              className: D({ [fe]: !0, [me]: W }),
              children: [
                !(!K || _) &&
                  (0, U.jsx)(g, {
                    id: b,
                    classOverride: D(`x33TRfA9NLE-`, `WishlistButton`),
                    snr: Be,
                  }),
                (0, U.jsx)(`div`, {
                  className: u,
                  children: (0, U.jsx)(`a`, {
                    href: _ ? void 0 : z,
                    target: Ve.IN_CLIENT ? void 0 : `_blank`,
                    onClick: _,
                    children: (0, U.jsx)(`div`, {
                      className: D(ee, `StoreSaleWidgetTitle`),
                      children: Ke,
                    }),
                  }),
                }),
                !W && (0, U.jsx)(Ct, { id: b }),
                (0, U.jsxs)(`div`, {
                  className: ne,
                  ref: M,
                  children: [
                    K && (0, U.jsx)(Ot, { id: b }),
                    !W &&
                      !s &&
                      b &&
                      (0, U.jsxs)(U.Fragment, {
                        children: [
                          (0, U.jsx)(he, {
                            id: b,
                            bMinimizePlatforms: N,
                            bHideWindows: N,
                          }),
                          !!(J && C.item_type == 0) &&
                            (0, U.jsx)(Re, {
                              eHWCompat: Y,
                              className: `tUIs-i3NWoU-`,
                              id: b,
                            }),
                        ],
                      }),
                  ],
                }),
                !W &&
                  p &&
                  b &&
                  (0, U.jsx)(`div`, {
                    className: `BZ9dZKOmXqE-`,
                    children: (0, U.jsx)(ae, { id: b }),
                  }),
                W &&
                  b &&
                  (0, U.jsx)(Ge, {
                    id: b,
                    bHideInLibraryApps: !We && C.item_type == 2 && Ue < H,
                  }),
                !!K && (0, U.jsx)(kt, { id: b }),
                _
                  ? (0, U.jsx)(`div`, {
                      className: _e,
                      children: (0, U.jsx)(`div`, {
                        className: se,
                        children: (0, U.jsx)(ge, { id: b }),
                      }),
                    })
                  : (0, U.jsx)(U.Fragment, {
                      children:
                        o && K && q
                          ? (0, U.jsx)(ue, { appid: q, bIsMuted: !!x })
                          : (0, U.jsx)($, {
                              id: b,
                              bShowDemoButton: r,
                              bHidePrice: a,
                              bHideWishlistButton: Je,
                              eHardwareCompatibilityDisplay: Y,
                            }),
                    }),
                (0, U.jsx)(`div`, {
                  className: ce,
                  children: (0, U.jsx)(E, {
                    id: b,
                    bPreferAssetWithoutOverride: y,
                    imageType: `header`,
                  }),
                }),
              ],
            }),
          ],
        }),
      }),
      !!(e.strReason && e.strReason.length > 0) &&
        (0, U.jsx)(`div`, { className: `-cW4bgqyLAo-`, children: e.strReason }),
    ],
  });
}
function Dt(e) {
  let { id: t, strURL: n, children: r } = e;
  return `appid` in t
    ? (0, U.jsxs)(C, { id: t, children: [r, ` `] })
    : (0, U.jsx)(`a`, { href: n, children: r });
}
function Ot(e) {
  let { id: t } = e,
    { data: n } = R(t);
  return n ? (0, U.jsx)(`div`, { className: o, children: i(n) }) : null;
}
function kt(e) {
  let { id: t } = e,
    { data: n } = L(t),
    { data: r } = A(t),
    { data: i } = F(t),
    { data: a } = T();
  if (!n || !i || !i.short_description || !a) return null;
  let o = r?.discount_pct || 0,
    s = n.included_appids?.length || 0,
    c = n.included_appids?.filter((e) => a?.has(e))?.length || 0,
    l = i.short_description,
    u = n.item_type == 1 && s == 1,
    d = n.item_type == 2 && !!r?.must_purchase_as_set;
  return (
    (n.item_type == 2 || (n.item_type == 1 && !u)) &&
      (l =
        !d && c > 0 && c < s
          ? B(`#Sale_Bundle_CompletePartialSet`, c, s)
          : o > 0
            ? B(`#Sale_BundleSave_WithDiscount`, o, s)
            : B(`#Sale_BundleSave`, s)),
    (0, U.jsx)(`div`, {
      className: D(p, `StoreSaleWidgetShortDesc`),
      children:
        l.startsWith(`#`) && l.indexOf(` `) == -1
          ? (0, U.jsx)(`span`, {
              className: oe,
              children: z(
                l,
                (0, U.jsx)(`i`, {}),
                (0, U.jsx)(`i`, {}),
                (0, U.jsx)(`i`, {}),
                (0, U.jsx)(`i`, {}),
              ),
            })
          : l,
    })
  );
}
export { K as a, Q as i, $ as n, Ue as o, xt as r, H as s, Et as t };
