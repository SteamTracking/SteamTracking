/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import { It as t, dt as n, ut as r } from "./chunk~01cfc309bf.js";
import {
  As as i,
  Ba as a,
  Bo as o,
  Ds as s,
  Es as c,
  Hn as l,
  Ho as u,
  Ja as d,
  Jo as f,
  Ms as p,
  Os as m,
  Ps as ee,
  So as h,
  Ss as te,
  Ts as ne,
  Vn as re,
  Xo as ie,
  Ya as g,
  Yo as _,
  Za as v,
  Zn as ae,
  ao as oe,
  br as y,
  eo as b,
  er as se,
  es as ce,
  fr as le,
  gs as ue,
  hr as x,
  ks as S,
  lr as de,
  ps as fe,
  qo as C,
  rr as pe,
  rs as me,
  so as he,
  t as w,
  vs as ge,
  xs as _e,
  za as ve,
} from "./chunk~6b8ddcaac8.js";
import { n as ye } from "./chunk~751f63337e.js";
import {
  C as T,
  O as be,
  S as E,
  _ as xe,
  m as Se,
  p as Ce,
  v as we,
} from "./chunk~4eed35ad1f.js";
import { i as Te, r as Ee } from "./chunk~4c13037b22.js";
import { d as De, p as D, r as Oe } from "./chunk~cbbb6ae37c.js";
import { n as ke, t as Ae } from "./chunk~56437c278a.js";
import {
  $v as O,
  Bb as k,
  Bc as je,
  Gc as A,
  Gv as Me,
  Jv as j,
  Kv as M,
  Ob as N,
  Rc as P,
  Sl as Ne,
  Sx as Pe,
  cb as F,
  ey as I,
  fn as Fe,
  ix as Ie,
  jl as Le,
  kr as L,
  lb as R,
  od as Re,
  py as ze,
  sy as Be,
  ty as z,
  wb as B,
  wv as Ve,
  zv as He,
} from "./main.js";
var V = e(t(), 1),
  H = `x33TRfA9NLE-`,
  Ue = `UWpi28gEMso-`,
  U = n(),
  We = 6;
function Ge(e) {
  let { id: t, bHideInLibraryApps: n } = e,
    { data: r } = j(t),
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
  let s = o.length,
    c = k.LocalizePlural(`#Sale_ContentPreview`, s);
  if (i && r) {
    let e = r.included_appids?.length || 0;
    e != s && (c = k.Localize(`#Sale_Bundle_CompletePartialSet`, e - s, e));
  }
  return (0, U.jsxs)(`div`, {
    className: he,
    children: [
      (0, U.jsxs)(`div`, {
        className: h,
        children: [
          i &&
            (0, U.jsx)(`span`, {
              className: `_8o-dkC5O1co-`,
              children: k.Localize(`#AppType_bundle`),
            }),
          c,
        ],
      }),
      (0, U.jsx)(`div`, {
        className: C,
        children: o
          .slice(0, We)
          .map((e) => (0, U.jsx)(W, { id: e }, `preview${ze(e)}`)),
      }),
    ],
  });
}
function W(e) {
  let { id: t } = e,
    { data: n } = I(t),
    { data: r } = O(t);
  if (!n || !r) return null;
  let i = je(n, `small_capsule`);
  return (0, U.jsx)(x, {
    id: t,
    className: _,
    hoverProps: { direction: `right`, style: { minWidth: `350px` } },
    children: (0, U.jsx)(`img`, {
      src: i,
      className: f,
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
        className: P(q, Ke),
        children: [0, 1, 2, 3, 4].map((e) =>
          (0, U.jsx)(
            `div`,
            {
              className: P(qe, f === `tall_capsule` && `RDPLi3Xo-Mk-`),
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
          (0, U.jsx)(`div`, { className: P(ot, K) }),
          (0, U.jsxs)(`div`, {
            className: P(st),
            children: [
              (0, U.jsx)(`div`, { className: P(ct, K) }),
              (0, U.jsx)(`div`, { className: P(lt, K) }),
              (0, U.jsx)(`div`, { className: P(ut, K) }),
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
        className: P({ [_t]: !0, [void 0]: l }),
        children: [
          (0, U.jsx)(`div`, { className: K }),
          (0, U.jsxs)(`div`, {
            className: P(st),
            children: [
              (0, U.jsx)(`div`, { className: P(ct, K) }),
              (0, U.jsx)(`div`, { className: P(lt, K) }),
              (0, U.jsx)(`div`, { className: P(vt, K) }),
              (0, U.jsx)(`div`, { className: P(yt, K) }),
              (0, U.jsx)(`div`, { className: P(bt, K) }),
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
          (0, U.jsx)(`div`, { className: P(ht, K) }),
          (0, U.jsx)(`div`, { className: P(gt, K) }),
        ],
      }),
    });
  if (s) {
    let e = [];
    for (let n = 0; n < t[0]; n++)
      e.push(
        (0, U.jsx)(
          A,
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
                  className: P(X, Z),
                  children: [
                    (0, U.jsx)(`div`, { className: K }),
                    (0, U.jsx)(`div`, { className: K }),
                    (0, U.jsx)(`div`, { className: K }),
                  ],
                }),
                (0, U.jsxs)(`div`, {
                  className: P(X, Z),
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
                  className: P(X, et),
                  children: [
                    (0, U.jsx)(`div`, { className: K }),
                    (0, U.jsx)(`div`, { className: K }),
                  ],
                }),
                (0, U.jsxs)(`div`, {
                  className: P(X, Z),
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
                className: P(X, et),
                children: [
                  (0, U.jsx)(`div`, { className: K }),
                  (0, U.jsx)(`div`, { className: K }),
                ],
              }),
              (0, U.jsxs)(`div`, {
                className: P(X, Z),
                children: [
                  (0, U.jsx)(`div`, { className: K }),
                  (0, U.jsx)(`div`, { className: K }),
                  (0, U.jsx)(`div`, { className: K }),
                ],
              }),
              (0, U.jsxs)(`div`, {
                className: P(X, nt),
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
  return (0, U.jsx)(A, {
    className: P(G, e.className),
    focusableIfEmpty: !0,
    children: e.children,
  });
}
function St(e) {
  let [t, n] = (0, V.useState)(void 0),
    { data: i } = j(e),
    { data: a } = Be(e),
    o = r(),
    s = Ve();
  return (
    (0, V.useEffect)(() => {
      if (i) {
        if (a && a.length > 0) n(a);
        else if (i.related_items?.parent_appid) {
          let e = { appid: i.related_items?.parent_appid };
          (async () => {
            let t = await o.fetchQuery(He(s, e));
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
        className: S,
        children: n
          .slice(0, 10)
          .map((e) =>
            (0, U.jsx)(w, { tagid: e.tagid, className: b }, `tag_` + e.tagid),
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
    { data: d } = j(t),
    { data: f } = z(t),
    { data: p } = M(t),
    { bIsOwned: m } = E(t),
    [ee, h] = Se(o, s);
  if (!d) return null;
  let te =
      (d.type === 1 && !f?.is_coming_soon) ||
      (d.related_items?.demo_appid && d.related_items?.demo_appid.length > 0),
    ne = ye(d.type),
    g = n && ne && te,
    _ = null;
  if (!m && p?.is_free_to_keep && p?.free_to_keep_ends) {
    let e = p.free_to_keep_ends,
      t = F(
        `#Sale_default_label_Free_Promo_Description_Short`,
        N(e) + ` @ ` + B(e, { bForce24HourClock: !1 }),
      );
    _ = (0, U.jsxs)(`div`, {
      className: ie,
      children: [
        t,
        (0, U.jsx)(L, {
          tooltip: F(`#Sale_default_Tooltip_Free_Promo_Limitation`),
        }),
      ],
    });
  }
  return (0, U.jsxs)(`div`, {
    className: P(me, c),
    children: [
      _,
      (0, U.jsxs)(`div`, {
        className: fe,
        children: [
          !!g && (0, U.jsx)(re, { id: t, className: `R0sGSaFdUWo-` }),
          !a &&
            d.type !== 1 &&
            (0, U.jsxs)(U.Fragment, {
              children: [
                !(!r || d.is_free) &&
                  (0, U.jsx)(Tt, { fnOnPurchaseOptionsClick: i }),
                !(!u || d.is_free) &&
                  (0, U.jsx)(l, { id: t, className: `CartBtn` }),
              ],
            }),
          !a && (0, U.jsx)(pe, { id: t }),
          ee && (0, U.jsx)(y, { id: t, compatibility: h }),
        ],
      }),
    ],
  });
}
function Tt(e) {
  return (0, U.jsx)(`div`, {
    className: v,
    onClick: e.fnOnPurchaseOptionsClick,
    children: (0, U.jsx)(`span`, {
      children: F(`#EventDisplay_CallToAction_ShowPurchaseOptions_Button`),
    }),
  });
}
function Et(e) {
  let {
      id: t,
      type: n,
      bShowDemoButton: r,
      bPreferDemoStorePage: o,
      bHidePrice: c,
      bUseSubscriptionLayout: l,
      bHidePlatforms: f,
      bHideContainedApps: m,
      bAllowTwoLinesForHeader: h,
      bShowReviewSummary: re,
      bShowDeckCompatibilityDialog: ie,
      eHardwareCompatibilityDisplay: g,
      bAutoFocus: _,
      fnOnClickOverride: v,
      bIsMarketingMessage: y,
      bPreferAssetWithoutOverride: b,
    } = e,
    x = le(t, n),
    [S, C] = (0, V.useState)(!1),
    he = Re(),
    { data: w, isPending: ye } = O(x),
    { data: E } = M(x),
    { data: k } = z(x),
    { data: je } = T(),
    Me = be(x),
    j = (0, V.useRef)(null),
    [N, F] = (0, V.useState)(!1),
    I = Ie(),
    [L, R] = (0, V.useState)(!1);
  ((0, V.useEffect)(() => {
    if (!L) {
      C(!1);
      return;
    }
    let e = window.setTimeout(() => C(!0), 500);
    return () => window.clearTimeout(e);
  }, [L]),
    (0, V.useEffect)(() => {
      j.current && F(j.current.offsetWidth < 370);
    }, [j]));
  let Be = (0, V.useMemo)(
      () => (o && w && Ee(w) ? { appid: Te(w)[0] } : x),
      [o, x, w],
    ),
    { strStoreURL: B, snr: Ve } = ae(w, o),
    He = ke(y ? void 0 : x);
  if (!w)
    return ye
      ? (0, U.jsx)(xt, { capsules_per_row: [1], is_item_browser: !0 })
      : null;
  let H = w.included_appids?.length || 0,
    Ue = w.included_appids?.filter((e) => je?.has(e))?.length || 0,
    We = w.item_type == 2 && !!E?.must_purchase_as_set,
    W = !m && H > 1,
    G = w.item_type == 1 && H == 1,
    K = w.item_type == 0 || G,
    q = G && w.appid,
    Ke = w.name || ``,
    qe = d(k, E),
    Je = I || !k?.is_coming_soon || qe,
    [J, Y] = Se(ie, g);
  return (0, U.jsxs)(A, {
    className: P({ [ne]: !0, [void 0]: h, StoreSaleWidgetOuterContainer: !0 }),
    "flow-children": `grid`,
    navEntryPreferPosition: Le.PREFERRED_CHILD,
    autoFocus: _,
    navKey: `preview_widget_` + ze(x),
    ...He,
    children: [
      (0, U.jsx)(Ce, {
        appid: K && `appid` in x ? x.appid : void 0,
        children: (0, U.jsxs)(Ne, {
          onClick: y ? v : void 0,
          className: P({ [ge]: !0, [ce]: !0, [u]: y }),
          ...Ae(w, he, I, !!o, void 0, v),
          preferredFocus: W,
          onFocusWithin: I ? R : void 0,
          children: [
            (0, U.jsx)(`div`, {
              className: P(_e),
              children: (0, U.jsx)(Dt, {
                id: Be,
                strURL: B,
                children: (0, U.jsxs)(`div`, {
                  className: te,
                  children: [
                    (0, U.jsx)(Oe, { appids: Me }),
                    (0, U.jsx)(D, {
                      id: x,
                      imageType: `header`,
                      bPreferAssetWithoutOverride: b,
                    }),
                    (0, U.jsx)(De, { id: x }),
                    (0, U.jsx)(xe, {
                      id: x,
                      active: x && S,
                      bIsHoverMode: !0,
                      eGrowOnActivate: I
                        ? void 0
                        : we.k_ETrailerGrowAmount_Medium,
                    }),
                  ],
                }),
              }),
            }),
            (0, U.jsxs)(`div`, {
              className: P({ [s]: !0, [oe]: W }),
              children: [
                !(!K || v) &&
                  (0, U.jsx)(ve, {
                    id: x,
                    classOverride: P(`x33TRfA9NLE-`, `WishlistButton`),
                    snr: Ve,
                  }),
                (0, U.jsx)(`div`, {
                  className: p,
                  children: (0, U.jsx)(`a`, {
                    href: v ? void 0 : B,
                    target: Pe.IN_CLIENT ? void 0 : `_blank`,
                    onClick: v,
                    children: (0, U.jsx)(`div`, {
                      className: P(i, `StoreSaleWidgetTitle`),
                      children: Ke,
                    }),
                  }),
                }),
                !W && (0, U.jsx)(Ct, { id: x }),
                (0, U.jsxs)(`div`, {
                  className: ee,
                  ref: j,
                  children: [
                    K && (0, U.jsx)(Ot, { id: x }),
                    !W &&
                      !f &&
                      x &&
                      (0, U.jsxs)(U.Fragment, {
                        children: [
                          (0, U.jsx)(de, {
                            id: x,
                            bMinimizePlatforms: N,
                            bHideWindows: N,
                          }),
                          !!(J && w.item_type == 0) &&
                            (0, U.jsx)(Fe, {
                              eHWCompat: Y,
                              className: `tUIs-i3NWoU-`,
                              id: x,
                            }),
                        ],
                      }),
                  ],
                }),
                !W &&
                  re &&
                  x &&
                  (0, U.jsx)(`div`, {
                    className: `BZ9dZKOmXqE-`,
                    children: (0, U.jsx)(a, { id: x }),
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
                      className: me,
                      children: (0, U.jsx)(`div`, {
                        className: fe,
                        children: (0, U.jsx)(pe, { id: x }),
                      }),
                    })
                  : (0, U.jsx)(U.Fragment, {
                      children:
                        l && K && q
                          ? (0, U.jsx)(se, { appid: q, bIsMuted: !!S })
                          : (0, U.jsx)($, {
                              id: x,
                              bShowDemoButton: r,
                              bHidePrice: c,
                              bHideWishlistButton: Je,
                              eHardwareCompatibilityDisplay: Y,
                            }),
                    }),
                (0, U.jsx)(`div`, {
                  className: ue,
                  children: (0, U.jsx)(D, {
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
    ? (0, U.jsxs)(x, { id: t, children: [r, ` `] })
    : (0, U.jsx)(`a`, { href: n, children: r });
}
function Ot(e) {
  let { id: t } = e,
    { data: n } = z(t);
  return n ? (0, U.jsx)(`div`, { className: c, children: g(n) }) : null;
}
function kt(e) {
  let { id: t } = e,
    { data: n } = O(t),
    { data: r } = M(t),
    { data: i } = Me(t),
    { data: a } = T();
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
          ? F(`#Sale_Bundle_CompletePartialSet`, l, c)
          : s > 0
            ? F(`#Sale_BundleSave_WithDiscount`, s, c)
            : F(`#Sale_BundleSave`, c)),
    (0, U.jsx)(`div`, {
      className: P(m, `StoreSaleWidgetShortDesc`),
      children:
        u.startsWith(`#`) && u.indexOf(` `) == -1
          ? (0, U.jsx)(`span`, {
              className: o,
              children: R(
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
export { K as a, Q as i, $ as n, Ue as o, xt as r, H as s, Et as t };
