/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import {
  At as e,
  W as t,
  cn as n,
  j as r,
  rt as i,
  vt as a,
  z as o,
} from "./chunk~de7f2df91c.js";
import { L as s } from "./chunk~25a6634263.js";
import { mn as c } from "./chunk~1fa4b8f2ff.js";
import {
  A as l,
  T as u,
  _ as d,
  a as f,
  b as p,
  c as m,
  h,
  i as g,
  m as _,
  u as v,
  x as y,
  y as b,
} from "./chunk~0a99e05c44.js";
import {
  $ as ee,
  At as x,
  Dn as S,
  H as C,
  J as te,
  Jt as w,
  On as T,
  Q as E,
  St as D,
  U as O,
  Ut as ne,
  Vt as re,
  W as ie,
  X as ae,
  Xt as k,
  Yt as oe,
  Z as se,
  Zt as A,
  an as ce,
  cn as le,
  ct as j,
  dn as ue,
  dt as de,
  en as fe,
  et as pe,
  fn as M,
  ft as me,
  gn as he,
  gt as N,
  in as ge,
  ln as P,
  lt as _e,
  mn as ve,
  nt as ye,
  on as be,
  ot as xe,
  pn as Se,
  pt as Ce,
  rn as we,
  sn as Te,
  st as Ee,
  t as F,
  tn as I,
  un as De,
  ut as Oe,
  xt as ke,
} from "./chunk~6b8ddcaac8.js";
import "./chunk~c0bc1e08f9.js";
import { i as L } from "./chunk~8fb30ea08b.js";
import { t as Ae } from "./chunk~ede3e357a2.js";
import {
  C as R,
  H as z,
  K as je,
  _ as Me,
  et as B,
  r as V,
  tt as H,
  w as Ne,
} from "./chunk~31ad425656.js";
import { C as U, F as W, U as G } from "./chunk~934e5cbcc5.js";
import { n as Pe } from "./chunk~b390ee0f78.js";
import { o as Fe } from "./chunk~bd90a5fce7.js";
import {
  m as Ie,
  n as Le,
  p as Re,
  r as ze,
  t as Be,
  u as Ve,
} from "./chunk~cbbb6ae37c.js";
import { r as He } from "./chunk~9a06851bec.js";
import { d as Ue, n as K } from "./chunk~2201b8cb3d.js";
function We(e) {
  return e == null
    ? !1
    : e == 0 ||
        e == 4 ||
        e == 6 ||
        e == 11 ||
        e == 1 ||
        e == 10 ||
        e == 2 ||
        e == 7 ||
        e == 12 ||
        e == 14;
}
var q = n(e(), 1),
  J = a(),
  Ge = 6;
function Ke(e) {
  let { id: t, bHideInLibraryApps: n } = e,
    { data: r } = d(t),
    i = r?.item_type == 2,
    { data: a } = T(),
    o = q.useMemo(() => {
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
  return (0, J.jsxs)(`div`, {
    className: D,
    children: [
      (0, J.jsxs)(`div`, {
        className: x,
        children: [
          i &&
            (0, J.jsx)(`span`, {
              className: `_8o-dkC5O1co-`,
              children: B.Localize(`#AppType_bundle`),
            }),
          c,
        ],
      }),
      (0, J.jsx)(`div`, {
        className: w,
        children: o
          .slice(0, Ge)
          .map((e) => (0, J.jsx)(qe, { id: e }, `preview${l(e)}`)),
      }),
    ],
  });
}
function qe(e) {
  let { id: t } = e,
    { data: n } = p(t),
    { data: r } = b(t);
  if (!n || !r) return null;
  let i = G(n, `small_capsule`);
  return (0, J.jsx)(E, {
    id: t,
    className: k,
    hoverProps: { direction: `right`, style: { minWidth: `350px` } },
    children: (0, J.jsx)(`img`, {
      src: i,
      className: oe,
      loading: `lazy`,
      alt: r.name || ``,
    }),
  });
}
var Je = `WYXlhoxwBlU-`,
  Y = `Ypf4QLCxqQU-`,
  Ye = `rDvoly1XGQk-`,
  Xe = `n2t7u-oXiwM-`,
  Ze = `a1UUU8zD1Lg-`,
  Qe = `jP-Qr-tpETg-`,
  X = `triBTPpfZNQ-`,
  $e = `Ep0wQ-6tJLw-`,
  et = `-Rp0JgQXMoA-`,
  tt = `QWDBAVIUpho-`,
  nt = `JAphvRffM9M-`,
  rt = `FQQL32BdomI-`,
  it = `xNRz-0kPOeE-`,
  Z = `-F6L5ywkZiU-`,
  at = `_4eS9H8fFOdo-`,
  Q = `_7fjzkXY-Nhs-`,
  ot = `qNcrltVSVzI-`,
  st = `A-4nfbw4-fY-`,
  ct = `oe2Jr-slLMU-`,
  lt = `DGZ5Ptl37g4-`,
  ut = `zstB61TOiBA-`,
  dt = `-ZEsfMgRePw-`,
  ft = `P-N-CSZ-VX8-`,
  pt = `aZng9sDwNZg-`,
  mt = `x80z1JoR9dc-`,
  ht = `X-2r-tUH1gQ-`,
  gt = `-A11cjkYCU8-`,
  _t = `_10gRNaJtPOU-`,
  vt = `UskT6FngUB8-`,
  yt = `L03Y6ydPSDM-`,
  bt = `rX8DGzBU5pU-`,
  xt = `_8mKyAzWvx8I-`,
  St = `RfxR9kxm2-o-`,
  Ct = `_3EpVljmp8Bg-`,
  wt = `h1-hm2PiNH0-`,
  Tt = `ruaMViMLvdA-`;
function Et(e) {
  let {
    capsules_per_row: t,
    is_generic: n,
    is_generic_trailer: i,
    is_event_dash_row: a,
    is_trailer_carousel: o,
    is_spotlights: s,
    is_item_browser: c,
    is_maincap: l,
    is_expanded_maincap: u,
    is_expanded_display: d,
    show_auto_advance_bar: f,
    swipe_row: p,
  } = e;
  if (typeof p == `string`)
    return (0, J.jsx)($, {
      children: (0, J.jsx)(`div`, {
        className: r(Ye, Xe),
        children: [0, 1, 2, 3, 4].map((e) =>
          (0, J.jsx)(
            `div`,
            {
              className: r(Ze, p === `tall_capsule` && `RDPLi3Xo-Mk-`),
              children: (0, J.jsx)(`div`, { className: Y }),
            },
            e,
          ),
        ),
      }),
    });
  if (p)
    return (0, J.jsx)($, {
      children: (0, J.jsx)(`div`, {
        className: Ye,
        children: [0, 1].map((e) =>
          (0, J.jsx)(
            `div`,
            { className: Y, style: { width: p.width, height: p.height } },
            e,
          ),
        ),
      }),
    });
  if (!t) return null;
  if (n)
    return (0, J.jsx)($, {
      children: (0, J.jsx)(`div`, {
        className: Qe,
        children: (0, J.jsx)(`div`, { className: X }),
      }),
    });
  if (i)
    return (0, J.jsx)($, {
      children: (0, J.jsx)(`div`, {
        className: $e,
        children: (0, J.jsx)(`div`, { className: X }),
      }),
    });
  if (o)
    return (0, J.jsxs)($, {
      children: [
        (0, J.jsxs)(`div`, {
          className: gt,
          children: [
            (0, J.jsx)(`div`, {
              className: _t,
              children: (0, J.jsx)(`div`, { className: X }),
            }),
            (0, J.jsx)(`div`, {
              className: vt,
              children: (0, J.jsx)(`div`, { className: X }),
            }),
          ],
        }),
        f &&
          (0, J.jsx)(`div`, {
            className: `lvoTx8-ZMMw-`,
            children: (0, J.jsx)(`div`, { className: `triBTPpfZNQ-` }),
          }),
      ],
    });
  if (a)
    return (0, J.jsx)($, {
      children: (0, J.jsxs)(`div`, {
        className: ut,
        children: [
          (0, J.jsx)(`div`, { className: r(dt, Y) }),
          (0, J.jsxs)(`div`, {
            className: r(ft),
            children: [
              (0, J.jsx)(`div`, { className: r(pt, Y) }),
              (0, J.jsx)(`div`, { className: r(mt, Y) }),
              (0, J.jsx)(`div`, { className: r(ht, Y) }),
            ],
          }),
        ],
      }),
    });
  if (s)
    return (0, J.jsx)($, {
      children: (0, J.jsxs)(`div`, {
        className: ct,
        children: [
          (0, J.jsx)(`div`, { className: Y }),
          (0, J.jsx)(`div`, { className: Y }),
          (0, J.jsxs)(`div`, {
            className: lt,
            children: [
              (0, J.jsx)(`div`, { className: Y }),
              (0, J.jsx)(`div`, { className: Y }),
            ],
          }),
        ],
      }),
    });
  if (l)
    return (0, J.jsx)($, {
      children: (0, J.jsxs)(`div`, {
        className: r({ [St]: !0, [void 0]: u }),
        children: [
          (0, J.jsx)(`div`, { className: Y }),
          (0, J.jsxs)(`div`, {
            className: r(ft),
            children: [
              (0, J.jsx)(`div`, { className: r(pt, Y) }),
              (0, J.jsx)(`div`, { className: r(mt, Y) }),
              (0, J.jsx)(`div`, { className: r(Ct, Y) }),
              (0, J.jsx)(`div`, { className: r(wt, Y) }),
              (0, J.jsx)(`div`, { className: r(Tt, Y) }),
            ],
          }),
        ],
      }),
    });
  if (d)
    return (0, J.jsx)($, {
      children: (0, J.jsxs)(`div`, {
        className: yt,
        children: [
          (0, J.jsx)(`div`, { className: r(bt, Y) }),
          (0, J.jsx)(`div`, { className: r(xt, Y) }),
        ],
      }),
    });
  if (c) {
    let e = [];
    for (let n = 0; n < t[0]; n++)
      e.push(
        (0, J.jsx)(
          H,
          {
            className: rt,
            focusable: !0,
            children: (0, J.jsx)(`div`, { className: Y }),
          },
          `item_browse_ghost_` + n,
        ),
      );
    return (0, J.jsx)($, { children: e });
  }
  return t?.length == 1
    ? t[0] == 1
      ? (0, J.jsx)($, {
          children: (0, J.jsx)(`div`, {
            className: nt,
            children: (0, J.jsx)(`div`, { className: Y }),
          }),
        })
      : t[0] == 4
        ? (0, J.jsx)($, {
            children: (0, J.jsxs)(`div`, {
              className: tt,
              children: [
                (0, J.jsx)(`div`, { className: Y }),
                (0, J.jsx)(`div`, { className: Y }),
                (0, J.jsx)(`div`, { className: Y }),
                (0, J.jsx)(`div`, { className: Y }),
              ],
            }),
          })
        : (0, J.jsx)($, {
            children: (0, J.jsxs)(`div`, {
              className: et,
              children: [
                (0, J.jsx)(`div`, { className: Y }),
                (0, J.jsx)(`div`, { className: Y }),
                (0, J.jsx)(`div`, { className: Y }),
              ],
            }),
          })
    : t?.length == 2
      ? t[0] == 3 && t[1] == 3
        ? (0, J.jsx)($, {
            children: (0, J.jsxs)(`div`, {
              className: it,
              children: [
                (0, J.jsxs)(`div`, {
                  className: r(Z, Q),
                  children: [
                    (0, J.jsx)(`div`, { className: Y }),
                    (0, J.jsx)(`div`, { className: Y }),
                    (0, J.jsx)(`div`, { className: Y }),
                  ],
                }),
                (0, J.jsxs)(`div`, {
                  className: r(Z, Q),
                  children: [
                    (0, J.jsx)(`div`, { className: Y }),
                    (0, J.jsx)(`div`, { className: Y }),
                    (0, J.jsx)(`div`, { className: Y }),
                  ],
                }),
              ],
            }),
          })
        : (0, J.jsx)($, {
            children: (0, J.jsxs)(`div`, {
              className: it,
              children: [
                (0, J.jsxs)(`div`, {
                  className: r(Z, at),
                  children: [
                    (0, J.jsx)(`div`, { className: Y }),
                    (0, J.jsx)(`div`, { className: Y }),
                  ],
                }),
                (0, J.jsxs)(`div`, {
                  className: r(Z, Q),
                  children: [
                    (0, J.jsx)(`div`, { className: Y }),
                    (0, J.jsx)(`div`, { className: Y }),
                    (0, J.jsx)(`div`, { className: Y }),
                  ],
                }),
              ],
            }),
          })
      : (0, J.jsx)($, {
          children: (0, J.jsxs)(`div`, {
            className: ot,
            children: [
              (0, J.jsxs)(`div`, {
                className: r(Z, at),
                children: [
                  (0, J.jsx)(`div`, { className: Y }),
                  (0, J.jsx)(`div`, { className: Y }),
                ],
              }),
              (0, J.jsxs)(`div`, {
                className: r(Z, Q),
                children: [
                  (0, J.jsx)(`div`, { className: Y }),
                  (0, J.jsx)(`div`, { className: Y }),
                  (0, J.jsx)(`div`, { className: Y }),
                ],
              }),
              (0, J.jsxs)(`div`, {
                className: r(Z, st),
                children: [
                  (0, J.jsx)(`div`, { className: Y }),
                  (0, J.jsx)(`div`, { className: Y }),
                  (0, J.jsx)(`div`, { className: Y }),
                  (0, J.jsx)(`div`, { className: Y }),
                ],
              }),
            ],
          }),
        });
}
function $(e) {
  return (0, J.jsx)(H, {
    className: r(Je, e.className),
    focusableIfEmpty: !0,
    children: e.children,
  });
}
function Dt(e) {
  let [t, n] = (0, q.useState)(void 0),
    { data: r } = d(e),
    { data: i } = u(e),
    a = L(),
    o = g();
  return (
    (0, q.useEffect)(() => {
      if (r) {
        if (i && i.length > 0) n(i);
        else if (r.related_items?.parent_appid) {
          let e = { appid: r.related_items?.parent_appid };
          (async () => {
            let t = await a.fetchQuery(v(o, e));
            t && t.length > 0 && n(t);
          })();
        }
      }
    }, [o, a, r, i]),
    t
  );
}
function Ot(e) {
  let { id: t } = e;
  return t ? (0, J.jsx)(kt, { id: t }) : null;
}
function kt(e) {
  let { id: t } = e,
    n = Dt(t);
  return n
    ? (0, J.jsx)(`div`, {
        className: M,
        children: n
          .slice(0, 10)
          .map((e) =>
            (0, J.jsx)(F, { tagid: e.tagid, className: N }, `tag_` + e.tagid),
          ),
      })
    : null;
}
function At(e) {
  let {
      id: t,
      bShowDemoButton: n,
      bShowPurchaseOptionsButton: i,
      fnOnPurchaseOptionsClick: a,
      bHidePrice: o,
      bShowDeckCompatibilityDialog: s,
      eHardwareCompatibilityDisplay: l,
      className: u,
      bShowCartButton: f,
    } = e,
    { data: p } = d(t),
    { data: m } = y(t),
    { data: g } = h(t),
    { bIsOwned: _ } = S(t),
    [v, b] = pe(s, l);
  if (!p) return null;
  let ee =
      (p.type === 1 && !m?.is_coming_soon) ||
      (p.related_items?.demo_appid && p.related_items?.demo_appid.length > 0),
    x = We(p.type),
    te = n && x && ee,
    w = null;
  if (!_ && g?.is_free_to_keep && g?.free_to_keep_ends) {
    let e = g.free_to_keep_ends,
      t = R(
        `#Sale_default_label_Free_Promo_Description_Short`,
        je(e) + ` @ ` + z(e, { bForce24HourClock: !1 }),
      );
    w = (0, J.jsxs)(`div`, {
      className: A,
      children: [
        t,
        (0, J.jsx)(c, {
          tooltip: R(`#Sale_default_Tooltip_Free_Promo_Limitation`),
        }),
      ],
    });
  }
  return (0, J.jsxs)(`div`, {
    className: r(I, u),
    children: [
      w,
      (0, J.jsxs)(`div`, {
        className: we,
        children: [
          !!te && (0, J.jsx)(C, { id: t, className: `R0sGSaFdUWo-` }),
          !o &&
            p.type !== 1 &&
            (0, J.jsxs)(J.Fragment, {
              children: [
                !(!i || p.is_free) &&
                  (0, J.jsx)(jt, { fnOnPurchaseOptionsClick: a }),
                !(!f || p.is_free) &&
                  (0, J.jsx)(O, { id: t, className: `CartBtn` }),
              ],
            }),
          !o && (0, J.jsx)(ae, { id: t }),
          v && (0, J.jsx)(K, { id: t, compatibility: b }),
        ],
      }),
    ],
  });
}
function jt(e) {
  return (0, J.jsx)(`div`, {
    className: Ce,
    onClick: e.fnOnPurchaseOptionsClick,
    children: (0, J.jsx)(`span`, {
      children: R(`#EventDisplay_CallToAction_ShowPurchaseOptions_Button`),
    }),
  });
}
function Mt(e) {
  let {
      id: t,
      type: n,
      bShowDemoButton: a,
      bPreferDemoStorePage: c,
      bHidePrice: u,
      bUseSubscriptionLayout: d,
      bHidePlatforms: f,
      bHideContainedApps: p,
      bAllowTwoLinesForHeader: m,
      bShowReviewSummary: g,
      bShowDeckCompatibilityDialog: _,
      eHardwareCompatibilityDisplay: v,
      bAutoFocus: x,
      fnOnClickOverride: S,
      bIsMarketingMessage: C,
      bPreferAssetWithoutOverride: w,
    } = e,
    E = Ve(t, n),
    [D, O] = (0, q.useState)(!1),
    re = He(),
    { data: k, isPending: oe } = b(E),
    { data: A } = h(E),
    { data: j } = y(E),
    { data: ue } = T(),
    M = Pe(E),
    N = (0, q.useRef)(null),
    [P, Ce] = (0, q.useState)(!1),
    F = o(),
    [L, Ae] = (0, q.useState)(!1);
  ((0, q.useEffect)(() => {
    if (!L) {
      O(!1);
      return;
    }
    let e = window.setTimeout(() => O(!0), 500);
    return () => window.clearTimeout(e);
  }, [L]),
    (0, q.useEffect)(() => {
      N.current && Ce(N.current.offsetWidth < 370);
    }, [N]));
  let R = (0, q.useMemo)(
      () => (c && k && _e(k) ? { appid: Oe(k)[0] } : E),
      [c, E, k],
    ),
    { strStoreURL: z, snr: je } = ie(k, c),
    Me = Le(C ? void 0 : E);
  if (!k)
    return oe
      ? (0, J.jsx)(Et, { capsules_per_row: [1], is_item_browser: !0 })
      : null;
  let B = k.included_appids?.length || 0,
    V = k.included_appids?.filter((e) => ue?.has(e))?.length || 0,
    Ne = k.item_type == 2 && !!A?.must_purchase_as_set,
    U = !p && B > 1,
    W = k.item_type == 1 && B == 1,
    G = k.item_type == 0 || W,
    K = W && k.appid,
    We = k.name || ``,
    Ge = Ee(j, A),
    qe = F || !j?.is_coming_soon || Ge,
    [Je, Y] = pe(_, v);
  return (0, J.jsxs)(H, {
    className: r({ [le]: !0, [void 0]: m, StoreSaleWidgetOuterContainer: !0 }),
    "flow-children": `grid`,
    navEntryPreferPosition: s.PREFERRED_CHILD,
    autoFocus: x,
    navKey: `preview_widget_` + l(E),
    ...Me,
    children: [
      (0, J.jsx)(ee, {
        appid: G && `appid` in E ? E.appid : void 0,
        children: (0, J.jsxs)(Fe, {
          onClick: C ? S : void 0,
          className: r({ [ce]: !0, [fe]: !0, [ne]: C }),
          ...Be(k, re, F, !!c, void 0, S),
          preferredFocus: U,
          onFocusWithin: F ? Ae : void 0,
          children: [
            (0, J.jsx)(`div`, {
              className: r(be),
              children: (0, J.jsx)(Nt, {
                id: R,
                strURL: z,
                children: (0, J.jsxs)(`div`, {
                  className: Te,
                  children: [
                    (0, J.jsx)(ze, { appids: M }),
                    (0, J.jsx)(Ie, {
                      id: E,
                      imageType: `header`,
                      bPreferAssetWithoutOverride: w,
                    }),
                    (0, J.jsx)(Re, { id: E }),
                    (0, J.jsx)(de, {
                      id: E,
                      active: E && D,
                      bIsHoverMode: !0,
                      eGrowOnActivate: F
                        ? void 0
                        : me.k_ETrailerGrowAmount_Medium,
                    }),
                  ],
                }),
              }),
            }),
            (0, J.jsxs)(`div`, {
              className: r({ [De]: !0, [ke]: U }),
              children: [
                !(!G || S) &&
                  (0, J.jsx)(ye, {
                    id: E,
                    classOverride: r(`x33TRfA9NLE-`, `WishlistButton`),
                    snr: je,
                  }),
                (0, J.jsx)(`div`, {
                  className: ve,
                  children: (0, J.jsx)(`a`, {
                    href: S ? void 0 : z,
                    target: i.IN_CLIENT ? void 0 : `_blank`,
                    onClick: S,
                    children: (0, J.jsx)(`div`, {
                      className: r(Se, `StoreSaleWidgetTitle`),
                      children: We,
                    }),
                  }),
                }),
                !U && (0, J.jsx)(Ot, { id: E }),
                (0, J.jsxs)(`div`, {
                  className: he,
                  ref: N,
                  children: [
                    G && (0, J.jsx)(Pt, { id: E }),
                    !U &&
                      !f &&
                      E &&
                      (0, J.jsxs)(J.Fragment, {
                        children: [
                          (0, J.jsx)(se, {
                            id: E,
                            bMinimizePlatforms: P,
                            bHideWindows: P,
                          }),
                          !!(Je && k.item_type == 0) &&
                            (0, J.jsx)(Ue, {
                              eHWCompat: Y,
                              className: `tUIs-i3NWoU-`,
                              id: E,
                            }),
                        ],
                      }),
                  ],
                }),
                !U &&
                  g &&
                  E &&
                  (0, J.jsx)(`div`, {
                    className: `BZ9dZKOmXqE-`,
                    children: (0, J.jsx)(xe, { id: E }),
                  }),
                U &&
                  E &&
                  (0, J.jsx)(Ke, {
                    id: E,
                    bHideInLibraryApps: !Ne && k.item_type == 2 && V < B,
                  }),
                !!G && (0, J.jsx)(Ft, { id: E }),
                S
                  ? (0, J.jsx)(`div`, {
                      className: I,
                      children: (0, J.jsx)(`div`, {
                        className: we,
                        children: (0, J.jsx)(ae, { id: E }),
                      }),
                    })
                  : (0, J.jsx)(J.Fragment, {
                      children:
                        d && G && K
                          ? (0, J.jsx)(te, { appid: K, bIsMuted: !!D })
                          : (0, J.jsx)(At, {
                              id: E,
                              bShowDemoButton: a,
                              bHidePrice: u,
                              bHideWishlistButton: qe,
                              eHardwareCompatibilityDisplay: Y,
                            }),
                    }),
                (0, J.jsx)(`div`, {
                  className: ge,
                  children: (0, J.jsx)(Ie, {
                    id: E,
                    bPreferAssetWithoutOverride: w,
                    imageType: `header`,
                  }),
                }),
              ],
            }),
          ],
        }),
      }),
      !!(e.strReason && e.strReason.length > 0) &&
        (0, J.jsx)(`div`, { className: `-cW4bgqyLAo-`, children: e.strReason }),
    ],
  });
}
function Nt(e) {
  let { id: t, strURL: n, children: r } = e;
  return `appid` in t
    ? (0, J.jsxs)(E, { id: t, children: [r, ` `] })
    : (0, J.jsx)(`a`, { href: n, children: r });
}
function Pt(e) {
  let { id: t } = e,
    { data: n } = y(t);
  return n ? (0, J.jsx)(`div`, { className: P, children: j(n) }) : null;
}
function Ft(e) {
  let { id: t } = e,
    { data: n } = b(t),
    { data: i } = h(t),
    { data: a } = _(t),
    { data: o } = T();
  if (!n || !a || !a.short_description || !o) return null;
  let s = i?.discount_pct || 0,
    c = n.included_appids?.length || 0,
    l = n.included_appids?.filter((e) => o?.has(e))?.length || 0,
    u = a.short_description,
    d = n.item_type == 1 && c == 1,
    f = n.item_type == 2 && !!i?.must_purchase_as_set;
  return (
    (n.item_type == 2 || (n.item_type == 1 && !d)) &&
      (u =
        !f && l > 0 && l < c
          ? R(`#Sale_Bundle_CompletePartialSet`, l, c)
          : s > 0
            ? R(`#Sale_BundleSave_WithDiscount`, s, c)
            : R(`#Sale_BundleSave`, c)),
    (0, J.jsx)(`div`, {
      className: r(ue, `StoreSaleWidgetShortDesc`),
      children:
        u.startsWith(`#`) && u.indexOf(` `) == -1
          ? (0, J.jsx)(`span`, {
              className: re,
              children: Ne(
                u,
                (0, J.jsx)(`i`, {}),
                (0, J.jsx)(`i`, {}),
                (0, J.jsx)(`i`, {}),
                (0, J.jsx)(`i`, {}),
              ),
            })
          : u,
    })
  );
}
function It(e, n, r) {
  return {
    queryKey: Lt(r),
    enabled: !!r?.GID,
    queryFn: async () => {
      if (!r) return null;
      let i = r.appid
          ? await e.ensureQueryData(m(n, { appid: r.appid }))
          : null,
        a = await e.ensureQueryData(W(r.clanSteamID.GetAccountID(), e));
      if (r.appid) {
        if (i) {
          if (i.all_ages_screenshots && i.all_ages_screenshots.length > 0) {
            let e = Number(
              r.bOldAnnouncement
                ? r.AnnouncementGID
                : r.GID == null
                  ? 0
                  : r.GID,
            );
            return (
              (e %= i.all_ages_screenshots.length),
              `${t.STORE_ITEM_BASE_URL}${i.all_ages_screenshots[e].filename}`
            );
          }
        } else return ``;
      }
      return r.GetEventType() != 36 &&
        a &&
        ((a.is_creator_home && !a.is_ogg) || a.is_curator)
        ? (a.avatar_full_url ?? null)
        : null;
    },
  };
}
function Lt(e) {
  return [`useFallbackArtworkScreenshot`, e?.GID];
}
function Rt(e, t, n, r = U.full, i = !0) {
  let a = L(),
    o = g();
  return Ae(Bt(a, o, e, t, n, r, i)).data ?? void 0;
}
function zt(e, t, n, r = U.full, i = !0) {
  return [`useEventImageURLWithFallback`, e?.GID, t, n, r, i];
}
function Bt(e, n, r, i, a, o = U.full, s = !0) {
  return {
    queryKey: zt(r, i, a, o, s),
    enabled: !!r?.GID,
    initialData: () => Vt(r, i, a, o, s),
    queryFn: async () => {
      if (!r) return null;
      let c = Vt(r, i, a, o, s);
      if (c) return c;
      let l = await e.ensureQueryData(W(r.clanSteamID.GetAccountID(), e));
      if (i == `capsule`) {
        let i = r.appid;
        if (!i && l && ((l.is_creator_home && !l.is_ogg) || l.is_curator)) {
          if (r.jsondata?.referenced_appids?.length)
            i = r.jsondata.referenced_appids[0];
          else return l.avatar_full_url ?? null;
        }
        let a = await e.ensureQueryData(f(n, { appid: i }));
        return a
          ? (G(a, `main_capsule`) ?? null)
          : l?.avatar_full_url
            ? l.avatar_full_url
            : `${t.STORE_ITEM_BASE_URL}steam/apps/${i}/header.jpg`;
      }
      return i == `background` &&
        l &&
        ((l.is_creator_home && !l.is_ogg) || l.is_curator)
        ? (l.creator_page_bg_url ?? null)
        : await e.ensureQueryData(It(e, n, r));
    },
  };
}
function Vt(e, t, n, r = U.full, i = !0) {
  if (!e) return;
  let a = e.GetImageURL(t, n, r);
  if (a && a.trim().length > 0) return a;
  let o = Me.GetELanguageFallback(n);
  if (n != o) {
    let n = e.GetImageURL(t, o, r);
    if (n && n.trim().length > 0) return n;
  }
  if (t == `capsule`) {
    let t = e.GetImageFromBeginningOfDescription(n, Number.MAX_VALUE);
    if (t && (i || V(t))) return t;
  }
}
export { At as a, Mt as i, Rt as n, It as r, Bt as t };
