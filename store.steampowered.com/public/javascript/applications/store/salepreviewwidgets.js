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
  Bc as k,
  Cb as je,
  Db as Me,
  Gc as A,
  Gv as j,
  Jv as M,
  Kv as N,
  Rc as P,
  Sl as Ne,
  cb as Pe,
  ey as F,
  fn as Fe,
  jl as Ie,
  kr as I,
  od as Le,
  py as Re,
  rx as ze,
  sb as L,
  sy as Be,
  ty as R,
  wv as z,
  xx as Ve,
  zb as B,
  zv as V,
} from "./main.js";
var H = e(t(), 1),
  U = `x33TRfA9NLE-`,
  He = `UWpi28gEMso-`,
  W = n(),
  Ue = 6;
function We(e) {
  let { id: t, bHideInLibraryApps: n } = e,
    { data: r } = M(t),
    i = r?.item_type == 2,
    { data: a } = T(),
    o = H.useMemo(() => {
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
  return (0, W.jsxs)(`div`, {
    className: he,
    children: [
      (0, W.jsxs)(`div`, {
        className: h,
        children: [
          i &&
            (0, W.jsx)(`span`, {
              className: `_8o-dkC5O1co-`,
              children: B.Localize(`#AppType_bundle`),
            }),
          c,
        ],
      }),
      (0, W.jsx)(`div`, {
        className: C,
        children: o
          .slice(0, Ue)
          .map((e) => (0, W.jsx)(G, { id: e }, `preview${Re(e)}`)),
      }),
    ],
  });
}
function G(e) {
  let { id: t } = e,
    { data: n } = F(t),
    { data: r } = O(t);
  if (!n || !r) return null;
  let i = k(n, `small_capsule`);
  return (0, W.jsx)(x, {
    id: t,
    className: _,
    hoverProps: { direction: `right`, style: { minWidth: `350px` } },
    children: (0, W.jsx)(`img`, {
      src: i,
      className: f,
      loading: `lazy`,
      alt: r.name || ``,
    }),
  });
}
var K = `WYXlhoxwBlU-`,
  q = `Ypf4QLCxqQU-`,
  J = `rDvoly1XGQk-`,
  Ge = `n2t7u-oXiwM-`,
  Ke = `a1UUU8zD1Lg-`,
  qe = `jP-Qr-tpETg-`,
  Y = `triBTPpfZNQ-`,
  X = `Ep0wQ-6tJLw-`,
  Je = `-Rp0JgQXMoA-`,
  Ye = `QWDBAVIUpho-`,
  Xe = `JAphvRffM9M-`,
  Ze = `FQQL32BdomI-`,
  Qe = `xNRz-0kPOeE-`,
  Z = `-F6L5ywkZiU-`,
  $e = `_4eS9H8fFOdo-`,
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
    return (0, W.jsx)($, {
      children: (0, W.jsx)(`div`, {
        className: P(J, Ge),
        children: [0, 1, 2, 3, 4].map((e) =>
          (0, W.jsx)(
            `div`,
            {
              className: P(Ke, f === `tall_capsule` && `RDPLi3Xo-Mk-`),
              children: (0, W.jsx)(`div`, { className: q }),
            },
            e,
          ),
        ),
      }),
    });
  if (f)
    return (0, W.jsx)($, {
      children: (0, W.jsx)(`div`, {
        className: J,
        children: [0, 1].map((e) =>
          (0, W.jsx)(
            `div`,
            { className: q, style: { width: f.width, height: f.height } },
            e,
          ),
        ),
      }),
    });
  if (!t) return null;
  if (n)
    return (0, W.jsx)($, {
      children: (0, W.jsx)(`div`, {
        className: qe,
        children: (0, W.jsx)(`div`, { className: Y }),
      }),
    });
  if (r)
    return (0, W.jsx)($, {
      children: (0, W.jsx)(`div`, {
        className: X,
        children: (0, W.jsx)(`div`, { className: Y }),
      }),
    });
  if (a)
    return (0, W.jsxs)($, {
      children: [
        (0, W.jsxs)(`div`, {
          className: ut,
          children: [
            (0, W.jsx)(`div`, {
              className: dt,
              children: (0, W.jsx)(`div`, { className: Y }),
            }),
            (0, W.jsx)(`div`, {
              className: ft,
              children: (0, W.jsx)(`div`, { className: Y }),
            }),
          ],
        }),
        d &&
          (0, W.jsx)(`div`, {
            className: `lvoTx8-ZMMw-`,
            children: (0, W.jsx)(`div`, { className: `triBTPpfZNQ-` }),
          }),
      ],
    });
  if (i)
    return (0, W.jsx)($, {
      children: (0, W.jsxs)(`div`, {
        className: it,
        children: [
          (0, W.jsx)(`div`, { className: P(at, q) }),
          (0, W.jsxs)(`div`, {
            className: P(ot),
            children: [
              (0, W.jsx)(`div`, { className: P(st, q) }),
              (0, W.jsx)(`div`, { className: P(ct, q) }),
              (0, W.jsx)(`div`, { className: P(lt, q) }),
            ],
          }),
        ],
      }),
    });
  if (o)
    return (0, W.jsx)($, {
      children: (0, W.jsxs)(`div`, {
        className: nt,
        children: [
          (0, W.jsx)(`div`, { className: q }),
          (0, W.jsx)(`div`, { className: q }),
          (0, W.jsxs)(`div`, {
            className: rt,
            children: [
              (0, W.jsx)(`div`, { className: q }),
              (0, W.jsx)(`div`, { className: q }),
            ],
          }),
        ],
      }),
    });
  if (c)
    return (0, W.jsx)($, {
      children: (0, W.jsxs)(`div`, {
        className: P({ [gt]: !0, [void 0]: l }),
        children: [
          (0, W.jsx)(`div`, { className: q }),
          (0, W.jsxs)(`div`, {
            className: P(ot),
            children: [
              (0, W.jsx)(`div`, { className: P(st, q) }),
              (0, W.jsx)(`div`, { className: P(ct, q) }),
              (0, W.jsx)(`div`, { className: P(_t, q) }),
              (0, W.jsx)(`div`, { className: P(vt, q) }),
              (0, W.jsx)(`div`, { className: P(yt, q) }),
            ],
          }),
        ],
      }),
    });
  if (u)
    return (0, W.jsx)($, {
      children: (0, W.jsxs)(`div`, {
        className: pt,
        children: [
          (0, W.jsx)(`div`, { className: P(mt, q) }),
          (0, W.jsx)(`div`, { className: P(ht, q) }),
        ],
      }),
    });
  if (s) {
    let e = [];
    for (let n = 0; n < t[0]; n++)
      e.push(
        (0, W.jsx)(
          A,
          {
            className: Ze,
            focusable: !0,
            children: (0, W.jsx)(`div`, { className: q }),
          },
          `item_browse_ghost_` + n,
        ),
      );
    return (0, W.jsx)($, { children: e });
  }
  return t?.length == 1
    ? t[0] == 1
      ? (0, W.jsx)($, {
          children: (0, W.jsx)(`div`, {
            className: Xe,
            children: (0, W.jsx)(`div`, { className: q }),
          }),
        })
      : t[0] == 4
        ? (0, W.jsx)($, {
            children: (0, W.jsxs)(`div`, {
              className: Ye,
              children: [
                (0, W.jsx)(`div`, { className: q }),
                (0, W.jsx)(`div`, { className: q }),
                (0, W.jsx)(`div`, { className: q }),
                (0, W.jsx)(`div`, { className: q }),
              ],
            }),
          })
        : (0, W.jsx)($, {
            children: (0, W.jsxs)(`div`, {
              className: Je,
              children: [
                (0, W.jsx)(`div`, { className: q }),
                (0, W.jsx)(`div`, { className: q }),
                (0, W.jsx)(`div`, { className: q }),
              ],
            }),
          })
    : t?.length == 2
      ? t[0] == 3 && t[1] == 3
        ? (0, W.jsx)($, {
            children: (0, W.jsxs)(`div`, {
              className: Qe,
              children: [
                (0, W.jsxs)(`div`, {
                  className: P(Z, Q),
                  children: [
                    (0, W.jsx)(`div`, { className: q }),
                    (0, W.jsx)(`div`, { className: q }),
                    (0, W.jsx)(`div`, { className: q }),
                  ],
                }),
                (0, W.jsxs)(`div`, {
                  className: P(Z, Q),
                  children: [
                    (0, W.jsx)(`div`, { className: q }),
                    (0, W.jsx)(`div`, { className: q }),
                    (0, W.jsx)(`div`, { className: q }),
                  ],
                }),
              ],
            }),
          })
        : (0, W.jsx)($, {
            children: (0, W.jsxs)(`div`, {
              className: Qe,
              children: [
                (0, W.jsxs)(`div`, {
                  className: P(Z, $e),
                  children: [
                    (0, W.jsx)(`div`, { className: q }),
                    (0, W.jsx)(`div`, { className: q }),
                  ],
                }),
                (0, W.jsxs)(`div`, {
                  className: P(Z, Q),
                  children: [
                    (0, W.jsx)(`div`, { className: q }),
                    (0, W.jsx)(`div`, { className: q }),
                    (0, W.jsx)(`div`, { className: q }),
                  ],
                }),
              ],
            }),
          })
      : (0, W.jsx)($, {
          children: (0, W.jsxs)(`div`, {
            className: et,
            children: [
              (0, W.jsxs)(`div`, {
                className: P(Z, $e),
                children: [
                  (0, W.jsx)(`div`, { className: q }),
                  (0, W.jsx)(`div`, { className: q }),
                ],
              }),
              (0, W.jsxs)(`div`, {
                className: P(Z, Q),
                children: [
                  (0, W.jsx)(`div`, { className: q }),
                  (0, W.jsx)(`div`, { className: q }),
                  (0, W.jsx)(`div`, { className: q }),
                ],
              }),
              (0, W.jsxs)(`div`, {
                className: P(Z, tt),
                children: [
                  (0, W.jsx)(`div`, { className: q }),
                  (0, W.jsx)(`div`, { className: q }),
                  (0, W.jsx)(`div`, { className: q }),
                  (0, W.jsx)(`div`, { className: q }),
                ],
              }),
            ],
          }),
        });
}
function $(e) {
  return (0, W.jsx)(A, {
    className: P(K, e.className),
    focusableIfEmpty: !0,
    children: e.children,
  });
}
function xt(e) {
  let [t, n] = (0, H.useState)(void 0),
    { data: i } = M(e),
    { data: a } = Be(e),
    o = r(),
    s = z();
  return (
    (0, H.useEffect)(() => {
      if (i) {
        if (a && a.length > 0) n(a);
        else if (i.related_items?.parent_appid) {
          let e = { appid: i.related_items?.parent_appid };
          (async () => {
            let t = await o.fetchQuery(V(s, e));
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
  return t ? (0, W.jsx)(Ct, { id: t }) : null;
}
function Ct(e) {
  let { id: t } = e,
    n = xt(t);
  return n
    ? (0, W.jsx)(`div`, {
        className: S,
        children: n
          .slice(0, 10)
          .map((e) =>
            (0, W.jsx)(w, { tagid: e.tagid, className: b }, `tag_` + e.tagid),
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
      bHidePrice: a,
      bShowDeckCompatibilityDialog: o,
      eHardwareCompatibilityDisplay: s,
      className: c,
      bShowCartButton: u,
    } = e,
    { data: d } = M(t),
    { data: f } = R(t),
    { data: p } = N(t),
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
      t = L(
        `#Sale_default_label_Free_Promo_Description_Short`,
        Me(e) + ` @ ` + je(e, { bForce24HourClock: !1 }),
      );
    _ = (0, W.jsxs)(`div`, {
      className: ie,
      children: [
        t,
        (0, W.jsx)(I, {
          tooltip: L(`#Sale_default_Tooltip_Free_Promo_Limitation`),
        }),
      ],
    });
  }
  return (0, W.jsxs)(`div`, {
    className: P(me, c),
    children: [
      _,
      (0, W.jsxs)(`div`, {
        className: fe,
        children: [
          !!g && (0, W.jsx)(re, { id: t, className: `R0sGSaFdUWo-` }),
          !a &&
            d.type !== 1 &&
            (0, W.jsxs)(W.Fragment, {
              children: [
                !(!r || d.is_free) &&
                  (0, W.jsx)(Tt, { fnOnPurchaseOptionsClick: i }),
                !(!u || d.is_free) &&
                  (0, W.jsx)(l, { id: t, className: `CartBtn` }),
              ],
            }),
          !a && (0, W.jsx)(pe, { id: t }),
          ee && (0, W.jsx)(y, { id: t, compatibility: h }),
        ],
      }),
    ],
  });
}
function Tt(e) {
  return (0, W.jsx)(`div`, {
    className: v,
    onClick: e.fnOnPurchaseOptionsClick,
    children: (0, W.jsx)(`span`, {
      children: L(`#EventDisplay_CallToAction_ShowPurchaseOptions_Button`),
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
    [S, C] = (0, H.useState)(!1),
    he = Le(),
    { data: w, isPending: ye } = O(x),
    { data: E } = N(x),
    { data: k } = R(x),
    { data: je } = T(),
    Me = be(x),
    j = (0, H.useRef)(null),
    [M, Pe] = (0, H.useState)(!1),
    F = ze(),
    [I, L] = (0, H.useState)(!1);
  ((0, H.useEffect)(() => {
    if (!I) {
      C(!1);
      return;
    }
    let e = window.setTimeout(() => C(!0), 500);
    return () => window.clearTimeout(e);
  }, [I]),
    (0, H.useEffect)(() => {
      j.current && Pe(j.current.offsetWidth < 370);
    }, [j]));
  let Be = (0, H.useMemo)(
      () => (o && w && Ee(w) ? { appid: Te(w)[0] } : x),
      [o, x, w],
    ),
    { strStoreURL: z, snr: B } = ae(w, o),
    V = ke(y ? void 0 : x);
  if (!w)
    return ye
      ? (0, W.jsx)(bt, { capsules_per_row: [1], is_item_browser: !0 })
      : null;
  let U = w.included_appids?.length || 0,
    He = w.included_appids?.filter((e) => je?.has(e))?.length || 0,
    Ue = w.item_type == 2 && !!E?.must_purchase_as_set,
    G = !m && U > 1,
    K = w.item_type == 1 && U == 1,
    q = w.item_type == 0 || K,
    J = K && w.appid,
    Ge = w.name || ``,
    Ke = d(k, E),
    qe = F || !k?.is_coming_soon || Ke,
    [Y, X] = Se(ie, g);
  return (0, W.jsxs)(A, {
    className: P({ [ne]: !0, [void 0]: h, StoreSaleWidgetOuterContainer: !0 }),
    "flow-children": `grid`,
    navEntryPreferPosition: Ie.PREFERRED_CHILD,
    autoFocus: _,
    navKey: `preview_widget_` + Re(x),
    ...V,
    children: [
      (0, W.jsx)(Ce, {
        appid: q && `appid` in x ? x.appid : void 0,
        children: (0, W.jsxs)(Ne, {
          onClick: y ? v : void 0,
          className: P({ [ge]: !0, [ce]: !0, [u]: y }),
          ...Ae(w, he, F, !!o, void 0, v),
          preferredFocus: G,
          onFocusWithin: F ? L : void 0,
          children: [
            (0, W.jsx)(`div`, {
              className: P(_e),
              children: (0, W.jsx)(Dt, {
                id: Be,
                strURL: z,
                children: (0, W.jsxs)(`div`, {
                  className: te,
                  children: [
                    (0, W.jsx)(Oe, { appids: Me }),
                    (0, W.jsx)(D, {
                      id: x,
                      imageType: `header`,
                      bPreferAssetWithoutOverride: b,
                    }),
                    (0, W.jsx)(De, { id: x }),
                    (0, W.jsx)(xe, {
                      id: x,
                      active: x && S,
                      bIsHoverMode: !0,
                      eGrowOnActivate: F
                        ? void 0
                        : we.k_ETrailerGrowAmount_Medium,
                    }),
                  ],
                }),
              }),
            }),
            (0, W.jsxs)(`div`, {
              className: P({ [s]: !0, [oe]: G }),
              children: [
                !(!q || v) &&
                  (0, W.jsx)(ve, {
                    id: x,
                    classOverride: P(`x33TRfA9NLE-`, `WishlistButton`),
                    snr: B,
                  }),
                (0, W.jsx)(`div`, {
                  className: p,
                  children: (0, W.jsx)(`a`, {
                    href: v ? void 0 : z,
                    target: Ve.IN_CLIENT ? void 0 : `_blank`,
                    onClick: v,
                    children: (0, W.jsx)(`div`, {
                      className: P(i, `StoreSaleWidgetTitle`),
                      children: Ge,
                    }),
                  }),
                }),
                !G && (0, W.jsx)(St, { id: x }),
                (0, W.jsxs)(`div`, {
                  className: ee,
                  ref: j,
                  children: [
                    q && (0, W.jsx)(Ot, { id: x }),
                    !G &&
                      !f &&
                      x &&
                      (0, W.jsxs)(W.Fragment, {
                        children: [
                          (0, W.jsx)(de, {
                            id: x,
                            bMinimizePlatforms: M,
                            bHideWindows: M,
                          }),
                          !!(Y && w.item_type == 0) &&
                            (0, W.jsx)(Fe, {
                              eHWCompat: X,
                              className: `tUIs-i3NWoU-`,
                              id: x,
                            }),
                        ],
                      }),
                  ],
                }),
                !G &&
                  re &&
                  x &&
                  (0, W.jsx)(`div`, {
                    className: `BZ9dZKOmXqE-`,
                    children: (0, W.jsx)(a, { id: x }),
                  }),
                G &&
                  x &&
                  (0, W.jsx)(We, {
                    id: x,
                    bHideInLibraryApps: !Ue && w.item_type == 2 && He < U,
                  }),
                !!q && (0, W.jsx)(kt, { id: x }),
                v
                  ? (0, W.jsx)(`div`, {
                      className: me,
                      children: (0, W.jsx)(`div`, {
                        className: fe,
                        children: (0, W.jsx)(pe, { id: x }),
                      }),
                    })
                  : (0, W.jsx)(W.Fragment, {
                      children:
                        l && q && J
                          ? (0, W.jsx)(se, { appid: J, bIsMuted: !!S })
                          : (0, W.jsx)(wt, {
                              id: x,
                              bShowDemoButton: r,
                              bHidePrice: c,
                              bHideWishlistButton: qe,
                              eHardwareCompatibilityDisplay: X,
                            }),
                    }),
                (0, W.jsx)(`div`, {
                  className: ue,
                  children: (0, W.jsx)(D, {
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
        (0, W.jsx)(`div`, { className: `-cW4bgqyLAo-`, children: e.strReason }),
    ],
  });
}
function Dt(e) {
  let { id: t, strURL: n, children: r } = e;
  return `appid` in t
    ? (0, W.jsxs)(x, { id: t, children: [r, ` `] })
    : (0, W.jsx)(`a`, { href: n, children: r });
}
function Ot(e) {
  let { id: t } = e,
    { data: n } = R(t);
  return n ? (0, W.jsx)(`div`, { className: c, children: g(n) }) : null;
}
function kt(e) {
  let { id: t } = e,
    { data: n } = O(t),
    { data: r } = N(t),
    { data: i } = j(t),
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
          ? L(`#Sale_Bundle_CompletePartialSet`, l, c)
          : s > 0
            ? L(`#Sale_BundleSave_WithDiscount`, s, c)
            : L(`#Sale_BundleSave`, c)),
    (0, W.jsx)(`div`, {
      className: P(m, `StoreSaleWidgetShortDesc`),
      children:
        u.startsWith(`#`) && u.indexOf(` `) == -1
          ? (0, W.jsx)(`span`, {
              className: o,
              children: Pe(
                u,
                (0, W.jsx)(`i`, {}),
                (0, W.jsx)(`i`, {}),
                (0, W.jsx)(`i`, {}),
                (0, W.jsx)(`i`, {}),
              ),
            })
          : u,
    })
  );
}
export { q as a, $ as i, wt as n, He as o, bt as r, U as s, Et as t };
