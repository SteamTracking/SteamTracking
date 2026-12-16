/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import { It as t, dt as n, ut as r } from "./chunk~01cfc309bf.js";
import {
  Cs as i,
  Dr as a,
  Fs as o,
  Is as s,
  Jn as c,
  Ka as l,
  Ls as u,
  Ms as d,
  Ns as f,
  Os as p,
  Ps as m,
  Sr as h,
  Ts as ee,
  Vs as te,
  Yn as ne,
  Yo as re,
  bs as ie,
  es as g,
  fo as ae,
  gr as _,
  io as oe,
  ir as se,
  ko as ce,
  ks as le,
  mo as v,
  no as y,
  ns as b,
  qa as ue,
  qo as x,
  rs as S,
  so as C,
  sr as de,
  ss as fe,
  t as pe,
  to as me,
  ts as w,
  ur as he,
  us as ge,
  yr as _e,
  zs as ve,
} from "./chunk~6b8ddcaac8.js";
import { n as ye } from "./chunk~751f63337e.js";
import {
  C as T,
  k as be,
  m as xe,
  p as Se,
  v as Ce,
  w as E,
  y as we,
} from "./chunk~4eed35ad1f.js";
import { i as Te, r as Ee } from "./chunk~4c13037b22.js";
import { d as De, p as Oe, r as ke } from "./chunk~cbbb6ae37c.js";
import { n as Ae, t as je } from "./chunk~56437c278a.js";
import {
  Ay as Me,
  Br as D,
  Db as Ne,
  Eb as O,
  Gl as Pe,
  Il as Fe,
  Lx as Ie,
  Qc as k,
  Sd as Le,
  Sy as A,
  Vb as j,
  Wb as Re,
  al as M,
  el as N,
  ey as P,
  gy as F,
  hy as ze,
  ly as I,
  my as L,
  oy as R,
  sy as z,
  tx as B,
  wn as Be,
  yx as Ve,
  zv as He,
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
    { data: a } = E(),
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
  let s = o.length,
    c = B.LocalizePlural(`#Sale_ContentPreview`, s);
  if (i && r) {
    let e = r.included_appids?.length || 0;
    e != s && (c = B.Localize(`#Sale_Bundle_CompletePartialSet`, e - s, e));
  }
  return (0, U.jsxs)(`div`, {
    className: v,
    children: [
      (0, U.jsxs)(`div`, {
        className: ce,
        children: [
          i &&
            (0, U.jsx)(`span`, {
              className: `_8o-dkC5O1co-`,
              children: B.Localize(`#AppType_bundle`),
            }),
          c,
        ],
      }),
      (0, U.jsx)(`div`, {
        className: g,
        children: o
          .slice(0, We)
          .map((e) => (0, U.jsx)(W, { id: e }, `preview${Me(e)}`)),
      }),
    ],
  });
}
function W(e) {
  let { id: t } = e,
    { data: n } = ze(t),
    { data: r } = L(t);
  if (!n || !r) return null;
  let i = N(n, `small_capsule`);
  return (0, U.jsx)(h, {
    id: t,
    className: b,
    hoverProps: { direction: `right`, style: { minWidth: `350px` } },
    children: (0, U.jsx)(`img`, {
      src: i,
      className: w,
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
  Z = `_4eS9H8fFOdo-`,
  Q = `_7fjzkXY-Nhs-`,
  et = `qNcrltVSVzI-`,
  tt = `A-4nfbw4-fY-`,
  nt = `oe2Jr-slLMU-`,
  rt = `DGZ5Ptl37g4-`,
  it = `zstB61TOiBA-`,
  at = `-ZEsfMgRePw-`,
  ot = `P-N-CSZ-VX8-`,
  st = `aZng9sDwNZg-`,
  ct = `x80z1JoR9dc-`,
  lt = `X-2r-tUH1gQ-`,
  ut = `-A11cjkYCU8-`,
  dt = `_10gRNaJtPOU-`,
  ft = `UskT6FngUB8-`,
  pt = `L03Y6ydPSDM-`,
  mt = `rX8DGzBU5pU-`,
  ht = `_8mKyAzWvx8I-`,
  gt = `RfxR9kxm2-o-`,
  _t = `_3EpVljmp8Bg-`,
  vt = `h1-hm2PiNH0-`,
  yt = `ruaMViMLvdA-`;
function bt(e) {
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
    return (0, U.jsx)($, {
      children: (0, U.jsx)(`div`, {
        className: k(q, Ke),
        children: [0, 1, 2, 3, 4].map((e) =>
          (0, U.jsx)(
            `div`,
            {
              className: k(qe, f === `tall_capsule` && `RDPLi3Xo-Mk-`),
              children: (0, U.jsx)(`div`, { className: K }),
            },
            e,
          ),
        ),
      }),
    });
  if (f)
    return (0, U.jsx)($, {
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
    return (0, U.jsx)($, {
      children: (0, U.jsx)(`div`, {
        className: Je,
        children: (0, U.jsx)(`div`, { className: J }),
      }),
    });
  if (r)
    return (0, U.jsx)($, {
      children: (0, U.jsx)(`div`, {
        className: Y,
        children: (0, U.jsx)(`div`, { className: J }),
      }),
    });
  if (a)
    return (0, U.jsxs)($, {
      children: [
        (0, U.jsxs)(`div`, {
          className: ut,
          children: [
            (0, U.jsx)(`div`, {
              className: dt,
              children: (0, U.jsx)(`div`, { className: J }),
            }),
            (0, U.jsx)(`div`, {
              className: ft,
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
    return (0, U.jsx)($, {
      children: (0, U.jsxs)(`div`, {
        className: it,
        children: [
          (0, U.jsx)(`div`, { className: k(at, K) }),
          (0, U.jsxs)(`div`, {
            className: k(ot),
            children: [
              (0, U.jsx)(`div`, { className: k(st, K) }),
              (0, U.jsx)(`div`, { className: k(ct, K) }),
              (0, U.jsx)(`div`, { className: k(lt, K) }),
            ],
          }),
        ],
      }),
    });
  if (o)
    return (0, U.jsx)($, {
      children: (0, U.jsxs)(`div`, {
        className: nt,
        children: [
          (0, U.jsx)(`div`, { className: K }),
          (0, U.jsx)(`div`, { className: K }),
          (0, U.jsxs)(`div`, {
            className: rt,
            children: [
              (0, U.jsx)(`div`, { className: K }),
              (0, U.jsx)(`div`, { className: K }),
            ],
          }),
        ],
      }),
    });
  if (c)
    return (0, U.jsx)($, {
      children: (0, U.jsxs)(`div`, {
        className: k({ [gt]: !0, [void 0]: l }),
        children: [
          (0, U.jsx)(`div`, { className: K }),
          (0, U.jsxs)(`div`, {
            className: k(ot),
            children: [
              (0, U.jsx)(`div`, { className: k(st, K) }),
              (0, U.jsx)(`div`, { className: k(ct, K) }),
              (0, U.jsx)(`div`, { className: k(_t, K) }),
              (0, U.jsx)(`div`, { className: k(vt, K) }),
              (0, U.jsx)(`div`, { className: k(yt, K) }),
            ],
          }),
        ],
      }),
    });
  if (u)
    return (0, U.jsx)($, {
      children: (0, U.jsxs)(`div`, {
        className: pt,
        children: [
          (0, U.jsx)(`div`, { className: k(mt, K) }),
          (0, U.jsx)(`div`, { className: k(ht, K) }),
        ],
      }),
    });
  if (s) {
    let e = [];
    for (let n = 0; n < t[0]; n++)
      e.push(
        (0, U.jsx)(
          M,
          {
            className: Qe,
            focusable: !0,
            children: (0, U.jsx)(`div`, { className: K }),
          },
          `item_browse_ghost_` + n,
        ),
      );
    return (0, U.jsx)($, { children: e });
  }
  return t?.length == 1
    ? t[0] == 1
      ? (0, U.jsx)($, {
          children: (0, U.jsx)(`div`, {
            className: Ze,
            children: (0, U.jsx)(`div`, { className: K }),
          }),
        })
      : t[0] == 4
        ? (0, U.jsx)($, {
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
        : (0, U.jsx)($, {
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
        ? (0, U.jsx)($, {
            children: (0, U.jsxs)(`div`, {
              className: $e,
              children: [
                (0, U.jsxs)(`div`, {
                  className: k(X, Q),
                  children: [
                    (0, U.jsx)(`div`, { className: K }),
                    (0, U.jsx)(`div`, { className: K }),
                    (0, U.jsx)(`div`, { className: K }),
                  ],
                }),
                (0, U.jsxs)(`div`, {
                  className: k(X, Q),
                  children: [
                    (0, U.jsx)(`div`, { className: K }),
                    (0, U.jsx)(`div`, { className: K }),
                    (0, U.jsx)(`div`, { className: K }),
                  ],
                }),
              ],
            }),
          })
        : (0, U.jsx)($, {
            children: (0, U.jsxs)(`div`, {
              className: $e,
              children: [
                (0, U.jsxs)(`div`, {
                  className: k(X, Z),
                  children: [
                    (0, U.jsx)(`div`, { className: K }),
                    (0, U.jsx)(`div`, { className: K }),
                  ],
                }),
                (0, U.jsxs)(`div`, {
                  className: k(X, Q),
                  children: [
                    (0, U.jsx)(`div`, { className: K }),
                    (0, U.jsx)(`div`, { className: K }),
                    (0, U.jsx)(`div`, { className: K }),
                  ],
                }),
              ],
            }),
          })
      : (0, U.jsx)($, {
          children: (0, U.jsxs)(`div`, {
            className: et,
            children: [
              (0, U.jsxs)(`div`, {
                className: k(X, Z),
                children: [
                  (0, U.jsx)(`div`, { className: K }),
                  (0, U.jsx)(`div`, { className: K }),
                ],
              }),
              (0, U.jsxs)(`div`, {
                className: k(X, Q),
                children: [
                  (0, U.jsx)(`div`, { className: K }),
                  (0, U.jsx)(`div`, { className: K }),
                  (0, U.jsx)(`div`, { className: K }),
                ],
              }),
              (0, U.jsxs)(`div`, {
                className: k(X, tt),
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
function $(e) {
  return (0, U.jsx)(M, {
    className: k(G, e.className),
    focusableIfEmpty: !0,
    children: e.children,
  });
}
function xt(e) {
  let [t, n] = (0, V.useState)(void 0),
    { data: i } = I(e),
    { data: a } = A(e),
    o = r(),
    s = He();
  return (
    (0, V.useEffect)(() => {
      if (i) {
        if (a && a.length > 0) n(a);
        else if (i.related_items?.parent_appid) {
          let e = { appid: i.related_items?.parent_appid };
          (async () => {
            let t = await o.fetchQuery(P(s, e));
            t && t.length > 0 && n(t);
          })();
        }
      }
    }, [s, o, i, a]),
    t
  );
}
function St(e) {
  let { id: t } = e;
  return t ? (0, U.jsx)(Ct, { id: t }) : null;
}
function Ct(e) {
  let { id: t } = e,
    n = xt(t);
  return n
    ? (0, U.jsx)(`div`, {
        className: s,
        children: n
          .slice(0, 10)
          .map((e) =>
            (0, U.jsx)(pe, { tagid: e.tagid, className: C }, `tag_` + e.tagid),
          ),
      })
    : null;
}
function wt(e) {
  let {
      id: t,
      bShowDemoButton: n,
      bShowPurchaseOptionsButton: r,
      fnOnPurchaseOptionsClick: i,
      bHidePrice: o,
      bShowDeckCompatibilityDialog: s,
      eHardwareCompatibilityDisplay: l,
      className: u,
      bShowCartButton: d,
    } = e,
    { data: f } = I(t),
    { data: p } = F(t),
    { data: m } = z(t),
    { bIsOwned: h } = T(t),
    [ee, te] = xe(s, l);
  if (!f) return null;
  let re =
      (f.type === 1 && !p?.is_coming_soon) ||
      (f.related_items?.demo_appid && f.related_items?.demo_appid.length > 0),
    g = ye(f.type),
    ae = n && g && re,
    _ = null;
  if (!h && m?.is_free_to_keep && m?.free_to_keep_ends) {
    let e = m.free_to_keep_ends,
      t = O(
        `#Sale_default_label_Free_Promo_Description_Short`,
        Re(e) + ` @ ` + j(e, { bForce24HourClock: !1 }),
      );
    _ = (0, U.jsxs)(`div`, {
      className: S,
      children: [
        t,
        (0, U.jsx)(D, {
          tooltip: O(`#Sale_default_Tooltip_Free_Promo_Limitation`),
        }),
      ],
    });
  }
  return (0, U.jsxs)(`div`, {
    className: k(ge, u),
    children: [
      _,
      (0, U.jsxs)(`div`, {
        className: ie,
        children: [
          !!ae && (0, U.jsx)(c, { id: t, className: `R0sGSaFdUWo-` }),
          !o &&
            f.type !== 1 &&
            (0, U.jsxs)(U.Fragment, {
              children: [
                !(!r || f.is_free) &&
                  (0, U.jsx)(Tt, { fnOnPurchaseOptionsClick: i }),
                !(!d || f.is_free) &&
                  (0, U.jsx)(ne, { id: t, className: `CartBtn` }),
              ],
            }),
          !o && (0, U.jsx)(he, { id: t }),
          ee && (0, U.jsx)(a, { id: t, compatibility: te }),
        ],
      }),
    ],
  });
}
function Tt(e) {
  return (0, U.jsx)(`div`, {
    className: oe,
    onClick: e.fnOnPurchaseOptionsClick,
    children: (0, U.jsx)(`span`, {
      children: O(`#EventDisplay_CallToAction_ShowPurchaseOptions_Button`),
    }),
  });
}
function Et(e) {
  let {
      id: t,
      type: n,
      bShowDemoButton: r,
      bPreferDemoStorePage: a,
      bHidePrice: o,
      bUseSubscriptionLayout: s,
      bHidePlatforms: c,
      bHideContainedApps: f,
      bAllowTwoLinesForHeader: h,
      bShowReviewSummary: ne,
      bShowDeckCompatibilityDialog: g,
      eHardwareCompatibilityDisplay: oe,
      bAutoFocus: ce,
      fnOnClickOverride: v,
      bIsMarketingMessage: y,
      bPreferAssetWithoutOverride: b,
    } = e,
    x = _e(t, n),
    [S, C] = (0, V.useState)(!1),
    pe = Le(),
    { data: w, isPending: ye } = L(x),
    { data: T } = z(x),
    { data: D } = F(x),
    { data: Ne } = E(),
    O = be(x),
    A = (0, V.useRef)(null),
    [j, Re] = (0, V.useState)(!1),
    N = Ve(),
    [P, ze] = (0, V.useState)(!1);
  ((0, V.useEffect)(() => {
    if (!P) {
      C(!1);
      return;
    }
    let e = window.setTimeout(() => C(!0), 500);
    return () => window.clearTimeout(e);
  }, [P]),
    (0, V.useEffect)(() => {
      A.current && Re(A.current.offsetWidth < 370);
    }, [A]));
  let I = (0, V.useMemo)(
      () => (a && w && Ee(w) ? { appid: Te(w)[0] } : x),
      [a, x, w],
    ),
    { strStoreURL: R, snr: B } = se(w, a),
    He = Ae(y ? void 0 : x);
  if (!w)
    return ye
      ? (0, U.jsx)(bt, { capsules_per_row: [1], is_item_browser: !0 })
      : null;
  let H = w.included_appids?.length || 0,
    Ue = w.included_appids?.filter((e) => Ne?.has(e))?.length || 0,
    We = w.item_type == 2 && !!T?.must_purchase_as_set,
    W = !f && H > 1,
    G = w.item_type == 1 && H == 1,
    K = w.item_type == 0 || G,
    q = G && w.appid,
    Ke = w.name || ``,
    qe = me(D, T),
    Je = N || !D?.is_coming_soon || qe,
    [J, Y] = xe(g, oe);
  return (0, U.jsxs)(M, {
    className: k({ [d]: !0, [void 0]: h, StoreSaleWidgetOuterContainer: !0 }),
    "flow-children": `grid`,
    navEntryPreferPosition: Pe.PREFERRED_CHILD,
    autoFocus: ce,
    navKey: `preview_widget_` + Me(x),
    ...He,
    children: [
      (0, U.jsx)(Se, {
        appid: K && `appid` in x ? x.appid : void 0,
        children: (0, U.jsxs)(Fe, {
          onClick: y ? v : void 0,
          className: k({ [ee]: !0, [fe]: !0, [re]: y }),
          ...je(w, pe, N, !!a, void 0, v),
          preferredFocus: W,
          onFocusWithin: N ? ze : void 0,
          children: [
            (0, U.jsx)(`div`, {
              className: k(p),
              children: (0, U.jsx)(Dt, {
                id: I,
                strURL: R,
                children: (0, U.jsxs)(`div`, {
                  className: le,
                  children: [
                    (0, U.jsx)(ke, { appids: O }),
                    (0, U.jsx)(Oe, {
                      id: x,
                      imageType: `header`,
                      bPreferAssetWithoutOverride: b,
                    }),
                    (0, U.jsx)(De, { id: x }),
                    (0, U.jsx)(Ce, {
                      id: x,
                      active: x && S,
                      bIsHoverMode: !0,
                      eGrowOnActivate: N
                        ? void 0
                        : we.k_ETrailerGrowAmount_Medium,
                    }),
                  ],
                }),
              }),
            }),
            (0, U.jsxs)(`div`, {
              className: k({ [m]: !0, [ae]: W }),
              children: [
                !(!K || v) &&
                  (0, U.jsx)(l, {
                    id: x,
                    classOverride: k(`x33TRfA9NLE-`, `WishlistButton`),
                    snr: B,
                  }),
                (0, U.jsx)(`div`, {
                  className: ve,
                  children: (0, U.jsx)(`a`, {
                    href: v ? void 0 : R,
                    target: Ie.IN_CLIENT ? void 0 : `_blank`,
                    onClick: v,
                    children: (0, U.jsx)(`div`, {
                      className: k(u, `StoreSaleWidgetTitle`),
                      children: Ke,
                    }),
                  }),
                }),
                !W && (0, U.jsx)(St, { id: x }),
                (0, U.jsxs)(`div`, {
                  className: te,
                  ref: A,
                  children: [
                    K && (0, U.jsx)(Ot, { id: x }),
                    !W &&
                      !c &&
                      x &&
                      (0, U.jsxs)(U.Fragment, {
                        children: [
                          (0, U.jsx)(_, {
                            id: x,
                            bMinimizePlatforms: j,
                            bHideWindows: j,
                          }),
                          !!(J && w.item_type == 0) &&
                            (0, U.jsx)(Be, {
                              eHWCompat: Y,
                              className: `tUIs-i3NWoU-`,
                              id: x,
                            }),
                        ],
                      }),
                  ],
                }),
                !W &&
                  ne &&
                  x &&
                  (0, U.jsx)(`div`, {
                    className: `BZ9dZKOmXqE-`,
                    children: (0, U.jsx)(ue, { id: x }),
                  }),
                W &&
                  x &&
                  (0, U.jsx)(Ge, {
                    id: x,
                    bHideInLibraryApps: !We && w.item_type == 2 && Ue < H,
                  }),
                !!K && (0, U.jsx)(kt, { id: x }),
                v
                  ? (0, U.jsx)(`div`, {
                      className: ge,
                      children: (0, U.jsx)(`div`, {
                        className: ie,
                        children: (0, U.jsx)(he, { id: x }),
                      }),
                    })
                  : (0, U.jsx)(U.Fragment, {
                      children:
                        s && K && q
                          ? (0, U.jsx)(de, { appid: q, bIsMuted: !!S })
                          : (0, U.jsx)(wt, {
                              id: x,
                              bShowDemoButton: r,
                              bHidePrice: o,
                              bHideWishlistButton: Je,
                              eHardwareCompatibilityDisplay: Y,
                            }),
                    }),
                (0, U.jsx)(`div`, {
                  className: i,
                  children: (0, U.jsx)(Oe, {
                    id: x,
                    bPreferAssetWithoutOverride: b,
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
    ? (0, U.jsxs)(h, { id: t, children: [r, ` `] })
    : (0, U.jsx)(`a`, { href: n, children: r });
}
function Ot(e) {
  let { id: t } = e,
    { data: n } = F(t);
  return n ? (0, U.jsx)(`div`, { className: f, children: y(n) }) : null;
}
function kt(e) {
  let { id: t } = e,
    { data: n } = L(t),
    { data: r } = z(t),
    { data: i } = R(t),
    { data: a } = E();
  if (!n || !i || !i.short_description || !a) return null;
  let s = r?.discount_pct || 0,
    c = n.included_appids?.length || 0,
    l = n.included_appids?.filter((e) => a?.has(e))?.length || 0,
    u = i.short_description,
    d = n.item_type == 1 && c == 1,
    f = n.item_type == 2 && !!r?.must_purchase_as_set;
  return (
    (n.item_type == 2 || (n.item_type == 1 && !d)) &&
      (u =
        !f && l > 0 && l < c
          ? O(`#Sale_Bundle_CompletePartialSet`, l, c)
          : s > 0
            ? O(`#Sale_BundleSave_WithDiscount`, s, c)
            : O(`#Sale_BundleSave`, c)),
    (0, U.jsx)(`div`, {
      className: k(o, `StoreSaleWidgetShortDesc`),
      children:
        u.startsWith(`#`) && u.indexOf(` `) == -1
          ? (0, U.jsx)(`span`, {
              className: x,
              children: Ne(
                u,
                (0, U.jsx)(`i`, {}),
                (0, U.jsx)(`i`, {}),
                (0, U.jsx)(`i`, {}),
                (0, U.jsx)(`i`, {}),
              ),
            })
          : u,
    })
  );
}
export { K as a, $ as i, wt as n, Ue as o, bt as r, H as s, Et as t };
