/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import { It as t, U as n, dt as r, ot as i } from "./chunk~01cfc309bf.js";
import {
  Ft as a,
  Gt as o,
  Kn as s,
  Lt as c,
  Pt as l,
  Ua as u,
  ot as d,
  za as f,
} from "./chunk~6b8ddcaac8.js";
import {
  C as p,
  P as m,
  S as h,
  St as g,
  b as ee,
  ct as _,
  gt as te,
  l as v,
  lt as ne,
  t as re,
  ut as y,
  wt as b,
  y as x,
} from "./chunk~2185942436.js";
import { k as ie } from "./chunk~4eed35ad1f.js";
import { bt as ae } from "./chunk~cf3721cc1c.js";
import { o as S, s as oe } from "./chunk~f4c928a27a.js";
import { t as se } from "./chunk~92931c6310.js";
import { t as C } from "./chunk~eefd71512b.js";
import { v as w } from "./chunk~a19d1add1e.js";
import { t as ce } from "./chunk~466a63c735.js";
import { i as le, n as ue, t as de } from "./chunk~4180b1a25d.js";
import { n as fe, s as T } from "./chunk~5a091db425.js";
import { c as E } from "./chunk~618fb52a90.js";
import { t as D } from "./chunk~c55d6473b2.js";
import { n as O } from "./chunk~fc8a9e4879.js";
import {
  $y as k,
  Al as A,
  Cx as j,
  Gc as M,
  Rc as N,
  Uo as P,
  Wy as F,
  Zc as I,
  ca as L,
  cb as R,
  go as z,
  ib as B,
  lx as V,
  od as H,
  pr as pe,
  sb as U,
  uS as W,
  ul as me,
  xc as he,
  xx as ge,
} from "./main.js";
import { a as _e } from "./chunk~7401689b78.js";
import { t as ve } from "./chunk~383ae316bd.js";
async function ye() {
  let e = await u(`ajaxgetuserdeckcompatcounts`, new URLSearchParams());
  if (!e.counts)
    throw Error(`ajaxgetuserdeckcompatcounts answered without counts`);
  return e.counts;
}
var be = 3e5;
function xe() {
  return [`DeckCompatCounts`];
}
function Se() {
  return { queryKey: xe(), queryFn: () => ye(), staleTime: be, retry: !1 };
}
function Ce() {
  let { data: e } = i(Se());
  return e;
}
function we(e, t) {
  switch (t) {
    case 2:
      return e?.playable;
    case 1:
      return e?.unsupported;
    default:
      return e?.verified;
  }
}
var G = e(t(), 1),
  K = r();
function q(e) {
  let { event: t } = e.context,
    n = Number.parseInt(w(e.args)),
    r = G.useMemo(() => {
      if (t)
        return t.jsondata.sale_sections?.find(
          (e) =>
            e.section_type == `vo_internal` &&
            (e.internal_section_data?.internal_type == `reservation_widget` ||
              e.internal_section_data?.internal_type == `while_supplies_last`),
        );
    }, [t]);
  if (n && r) {
    let t = Number.parseInt(w(e.args, `depositpackageid`)),
      i = Number.parseInt(w(e.args, `psulesspackageid`)),
      a = w(e.args, `out_of_stock_override`),
      o = w(e.args, `delivery_override`),
      s = w(e.args, `delivery_override_out_of_stock`);
    return (0, K.jsx)(Te, {
      section: r,
      reservationPackageID: n,
      depositPackageID: t,
      psuLessPackageID: i,
      strOutOfStockOverride: a,
      strDeliveryOverride: s || o,
      bDeliveryOverrideOnlyIfOutOfStock: !!s,
      PreviewActions: e.PreviewActions,
    });
  }
  return (0, K.jsx)(K.Fragment, {});
}
function Te(e) {
  let {
      reservationPackageID: t,
      depositPackageID: n,
      bIsPreview: r,
      psuLessPackageID: i,
      strOutOfStockOverride: a,
      strDeliveryOverride: o,
      bDeliveryOverrideOnlyIfOutOfStock: c,
      section: l,
      PreviewActions: u,
    } = e,
    { data: d } = s(t),
    { data: f } = s(i),
    p = (0, G.useMemo)(
      () => [
        {
          unique_id: `reservation_bbcode_` + t,
          reservation_package: t,
          deposit_package: n,
          localized_reservation_desc: W([], 32, null),
          localized_out_of_stock_override: W([a || null], 32, null),
          localized_delivery_override_desc: W([o || null], 32, null),
          override_delivery_only_out_of_stock: !!c,
          psu_less_package: i,
        },
      ],
      [t, n, a, o, c, i],
    );
  if (!d || (i && !f))
    return (0, K.jsx)(C, {
      string: U(`#Loading`),
      size: `small`,
      position: `center`,
    });
  let m = !V.logged_in || !d.account_restricted_from_purchasing,
    h =
      d.reservation_state == te.k_EPurchaseReservationState_Reserved
        ? d
        : void 0;
  return (0, K.jsxs)(me, {
    children: [
      u &&
        (0, K.jsx)(G.Suspense, {
          fallback: null,
          children: (0, K.jsx)(u, { bIsPreview: !!r, rgReservationDef: p }),
        }),
      !!d.allow_purchase_in_country &&
        (0, K.jsxs)(`div`, {
          className: p[0].unique_id,
          children: [
            (0, K.jsx)(y, {
              reservationDef: p[0],
              hardwareDetail: d,
              bPSULessModel: !1,
              reservedHardwareDetail: h,
            }),
            m &&
              (0, K.jsx)(ne, {
                section: l,
                reservationDef: p[0],
                hardwareDetail: d,
                reservedHardwareDetail: h,
              }),
            f &&
              f?.allow_purchase_in_country &&
              (0, K.jsx)(y, {
                reservationDef: p[0],
                hardwareDetail: f,
                bPSULessModel: !0,
                reservedHardwareDetail: void 0,
              }),
          ],
        }),
    ],
  });
}
var Ee = `wKSQT4ZMQNA-`,
  De = `NQcSXUQ7jyY-`;
function Oe(e) {
  let { appID: t, classOverride: n, styleOverride: r } = e,
    [i, s] = (0, G.useState)(!1),
    c = se(`GameHoverFollowButton`),
    { elDialogElement: u, fnShowLogonDialog: d } = o(),
    f = a(t),
    { mutateAsync: p } = l(t, !f, void 0);
  return (0, K.jsxs)(M, {
    className: N(Ee, n),
    onClick: async (e) => {
      (e.preventDefault(),
        e.stopPropagation(),
        j.logged_in ? (s(!0), await p(), c.token.reason || s(!1)) : d());
    },
    style: r,
    children: [
      f ? (0, K.jsx)(he, {}) : (0, K.jsx)(P, {}),
      (0, K.jsx)(`div`, {
        className: N(De, i && `ijKnSJ3VcqM-`, `FollowGameButton`),
        children: U(f ? `#Sale_StopFollowingGame` : `#Sale_FollowGame`),
      }),
      u,
    ],
  });
}
var ke = e(ce());
function Ae(e) {
  let t = Number(e.args.packageid);
  return t
    ? (0, K.jsx)(de, { packageID: t, display_style: le(e.args.display) })
    : null;
}
function je(e) {
  let t = Number(e.args.packageid),
    n = Number(e.args.compareid);
  return !t || !n ? null : (0, K.jsx)(ue, { packageID: t, compareID: n });
}
function Me(e) {
  let t = e.args[``]?.trim();
  return t
    ? (0, K.jsx)(`div`, { className: t, children: e.children })
    : (0, K.jsx)(K.Fragment, { children: e.children });
}
var Ne = `_8XhS5eUF7W0-`;
function Pe(e) {
  let { clanAccountID: t, color: n, bgcolor: r } = e,
    [i, a] = G.useState(!1);
  return (0, K.jsx)(`div`, {
    className: N(Ne, i && `Cc5dEagASNE-`),
    onMouseEnter: () => a(!0),
    onMouseLeave: () => a(!1),
    children: (0, K.jsx)(d, {
      nCreatorAccountID: t,
      classOverride: S,
      styleOverride: { color: n, backgroundColor: r },
      followType: `group`,
    }),
  });
}
function Fe(e) {
  let { event: t } = e.context,
    n = Number(e.args.groupid) || t?.clanSteamID.GetAccountID();
  if (!n) return null;
  let r = T(e.args.color, `black`),
    i = T(e.args.bgcolor, `white`);
  return (0, K.jsx)(Pe, { clanAccountID: n, color: r, bgcolor: i });
}
var Ie = `FClDTpQrpCc-`,
  Le = `MYmTqhwexFc-`;
function Re(e) {
  let { appid: t, color: n, bgcolor: r } = e,
    i = H(),
    a = ie(t),
    o = I(i);
  return (0, K.jsx)(`div`, {
    className: Ie,
    children: (0, K.jsx)(f, {
      snr: o,
      id: a,
      classOverride: N(oe, Le, `WishlistButton`),
      styleOverride: { color: n, backgroundColor: r },
      bShowInGamepadUI: !0,
    }),
  });
}
function ze(e) {
  let t = Number(e.args.appid);
  if (!t) return null;
  let n = T(e.args.color, `black`),
    r = T(e.args.bgcolor, `white`);
  return (0, K.jsx)(Re, { appid: t, color: n, bgcolor: r });
}
var J = null;
function Be() {
  return (
    (J ??= new Map([
      [`wishlist`, { Constructor: ze, autocloses: !1 }],
      [`followgroup`, { Constructor: Fe, autocloses: !1 }],
      [`classname`, { Constructor: Me, autocloses: !1 }],
      [`price`, { Constructor: Ae, autocloses: !1 }],
      [`pricesavings`, { Constructor: je, autocloses: !1 }],
      [`reservationbutton`, { Constructor: q, autocloses: !1 }],
    ])),
    J
  );
}
var Ve = `XJDpqo3kSV4-`;
function He(e) {
  let { appid: t, color: n, bgcolor: r } = e;
  return (
    H(),
    (0, K.jsx)(Oe, {
      appID: t,
      classOverride: N(S, Ve),
      styleOverride: { color: n, backgroundColor: r },
    })
  );
}
function Ue(e) {
  let t = Number(e.args.appid);
  if (!t) return null;
  let n = T(e.args.color, `black`),
    r = T(e.args.bgcolor, `white`);
  return (0, K.jsx)(He, { appid: t, color: n, bgcolor: r });
}
var We = `PrWjrQm2y8g-`;
function Y(e) {
  return e < 10 ? `0` + e : e;
}
function Ge(e) {
  let { giveawayid: t } = e,
    {
      bLoadingGiveawayInfo: n,
      winner_count: r,
      closed: i,
      seconds_until_drawing: a,
    } = ve(t);
  return n
    ? null
    : (0, K.jsxs)(`div`, {
        className: We,
        children: [
          !!i &&
            (0, K.jsx)(`div`, {
              className: `baDBPeinwws-`,
              children:
                r > 0
                  ? U(`#Giveaway_Closed`, L(r))
                  : U(`#Giveaway_Closed_NoWinnerInfo`),
            }),
          !i &&
            (0, K.jsxs)(G.Fragment, {
              children: [
                a <= 0
                  ? (0, K.jsxs)(`div`, {
                      className: `Yb8JolxIPe0-`,
                      children: [
                        (0, K.jsx)(C, { size: `small` }),
                        (0, K.jsx)(`div`, {
                          children: U(`#Giveaway_RandomDraw`),
                        }),
                      ],
                    })
                  : (0, K.jsxs)(`div`, {
                      className: `YnCoxa3m5cw-`,
                      children: [
                        (0, K.jsx)(`div`, {
                          className: `aOXiLwSp1Xc-`,
                          children: Y(Math.floor(a / 60)) + `:` + Y(a % 60),
                        }),
                        (0, K.jsxs)(`div`, {
                          className: `pnbvcAjswZk-`,
                          children: [
                            U(`#Giveaway_CountDown2`),
                            ` `,
                            U(`#Giveaway_KeepWatching`),
                          ],
                        }),
                      ],
                    }),
                r > 0 &&
                  (0, K.jsxs)(`div`, {
                    className: `-Q8aSdniAKw-`,
                    children: [
                      (0, K.jsx)(`div`, {
                        className: `_4V6epCns4jI-`,
                        children: L(r),
                      }),
                      (0, K.jsx)(`div`, {
                        className: `EVJMTmpF-Vc-`,
                        children: U(`#Giveaway_Congratulation`),
                      }),
                    ],
                  }),
              ],
            }),
        ],
      });
}
function Ke(e) {
  let { eventModel: t, nEventBadgeID: n } = e,
    r = h(n);
  if ((r?.level ?? 0) > 0) {
    let e = r.level;
    if (t?.BHasSaleEnabled()) {
      let r = t.GetSaleSectionsByType(`badge_progress`);
      if (r?.length == 1) {
        let i = r[0].badge_progress;
        if (i?.event_badgeid == n && i?.granted_by_discovery_queue) {
          let n = i.levels[i.levels.length - 1].level;
          return (0, K.jsx)(qe, {
            eventModel: t,
            nBadgeLevel: e,
            nMaxLevel: n,
          });
        }
      }
    }
    return (0, K.jsx)(`span`, {
      className: `DisplayBadgeProgress`,
      children: L(e),
    });
  }
  return null;
}
function qe(e) {
  let { eventModel: t, nBadgeLevel: n, nMaxLevel: r } = e,
    i = G.useMemo(() => {
      let e = t
        .GetSaleSections()
        .filter((e) => e.section_type == `discoveryqueue`);
      return e?.length > 0 ? e[0] : null;
    }, [t]),
    { storePageFilter: a, eStoreDiscoveryQueueType: o } = G.useMemo(
      () => x(t, i),
      [t, i],
    ),
    s = _e(o, a),
    c = Math.min(n + s, r);
  return (0, K.jsx)(`span`, {
    className: `DisplayBadgeProgress`,
    children: L(c),
  });
}
function Je(e) {
  let { event: t } = e.context,
    n = Number.parseInt(w(e.args, `eventid`));
  return j.logged_in && n
    ? (0, K.jsx)(Ke, { nEventBadgeID: n, eventModel: t })
    : null;
}
function Ye(e) {
  let { nDoorIndex: t, children: n } = e,
    r = g(t),
    i = b(),
    [a, s] = G.useState(!1),
    [c, l] = G.useState(!1),
    { elDialogElement: u, fnShowLogonDialog: d } = o();
  return (0, K.jsxs)(K.Fragment, {
    children: [
      (0, K.jsx)(pe, {
        disabled: r,
        onClick: (e) => {
          a ||
            (j.logged_in
              ? (s(!0),
                i({ iDoorIndex: t })
                  .then((e) => {
                    (e || l(!0), s(!1));
                  })
                  .catch(() => {
                    (l(!0), s(!1));
                  }))
              : d());
        },
        children: c
          ? (0, K.jsx)(`div`, { children: U(`#GrantAwardError_Busy`) })
          : (0, K.jsxs)(K.Fragment, {
              children: [
                !!a && (0, K.jsx)(C, { size: `small` }),
                !!r && (0, K.jsx)(z, {}),
                n,
              ],
            }),
      }),
      u,
    ],
  });
}
function Xe(e) {
  let t = Number.parseInt(w(e.args)) || 0;
  return t >= 0 && t < 32
    ? (0, K.jsx)(Ye, { nDoorIndex: t, children: e.children })
    : null;
}
var Ze = n(re);
function X(e) {
  let t = Number.parseInt(w(e.args)),
    { event: n, showErrorInfo: r } = e.context;
  if (t) {
    let i = n?.jsondata?.sale_sections?.findIndex((e) => e.unique_id == t);
    if (i >= 0) {
      let t = n.GetDayIndexFromEventStart();
      return (0, K.jsx)(c, {
        location: r ? 2 : 0,
        children: (0, K.jsx)(Ze, {
          event: n,
          section: n.jsondata.sale_sections[i],
          activeTab: new ee(null, t),
          language: e.language,
          nSaleDayIndex: t,
          promotionName: ``,
          appVisibilityTracker: null,
          ePreviewMode: r ? v.EPreviewMode_Enabled : v.EPreviewMode_Disabled,
        }),
      });
    }
    if (r)
      return (0, K.jsxs)(`div`, {
        className: ae,
        children: [`Error could not find sale section `, t],
      });
  }
  return null;
}
var Z = null;
function Qe() {
  return (
    (Z ??= new Map([
      ...Array.from(Be().entries()),
      [
        `itemdef`,
        {
          Constructor: $e,
          autocloses: !1,
          skipInternalNewline: !0,
          allowWrapTextForCopying: !0,
        },
      ],
      [`followgame`, { Constructor: Ue, autocloses: !1 }],
      [`deckcompatcount`, { Constructor: et, autocloses: !1 }],
      [`deckcompatuserlibrarycount`, { Constructor: tt, autocloses: !1 }],
      [`giveawayinfo`, { Constructor: at, autocloses: !1 }],
      [`eventdoorvisibility`, { Constructor: nt, autocloses: !1 }],
      [`badgecurrentlevel`, { Constructor: Je, autocloses: !1 }],
      [`optindoorquest`, { Constructor: Xe, autocloses: !1 }],
      [`localize`, { Constructor: it, autocloses: !1 }],
      [`salesection`, { Constructor: X, autocloses: !1 }],
      [`reservationbutton`, { Constructor: st, autocloses: !1 }],
    ])),
    Z
  );
}
function $e(e) {
  let { event: t } = e.context,
    n = Number.parseInt(w(e.args, `appid`)),
    r = Number.parseInt(w(e.args, `itemdefid`)),
    i = Number.parseInt(w(e.args, `maxquantity`)),
    a = w(e.args, `calltoaction`);
  return !_(n, r, !1) || !t
    ? (0, K.jsx)(C, {
        size: `small`,
        position: `center`,
        string: U(`#Loading`),
      })
    : (0, K.jsx)(p, {
        language: e.language,
        clanAccountID: t.clanSteamID.GetAccountID(),
        itemDefSetting: { nAppID: n, nItemDefID: r, max_quantity: i },
        strCallToAction: a,
      });
}
function et(e) {
  let t = Ce();
  if (!t) return (0, K.jsx)(C, { size: `small` });
  let n = Number.parseInt(w(e.args));
  return (0, K.jsx)(`span`, { children: L(Number(we(t, n))) });
}
function tt(e) {
  let t = m(j.accountid, `library`);
  if (!t) return (0, K.jsx)(C, { size: `small` });
  let n = Number.parseInt(w(e.args)),
    r = t.verifiedList?.length || 0;
  switch (n) {
    case 2:
      r = t.playableList?.length || 0;
      break;
    case 1:
      r = t.unsupportedList?.length || 0;
      break;
    case 0:
      r = t.unknownList?.length || 0;
  }
  return (0, K.jsx)(`span`, { children: L(Number(r)) });
}
function nt(e) {
  let t = Number.parseInt(w(e.args)),
    n = `hide` in e.args && !!Number.parseInt(w(e.args, `hide`));
  return t >= 0
    ? (0, K.jsx)(rt, { nDoorIndex: t, bHide: n, children: e.children })
    : null;
}
function rt(e) {
  let { nDoorIndex: t, bHide: n, children: r } = e,
    i = g(t);
  return i == null
    ? null
    : (i && !n) || (!i && n)
      ? (0, K.jsx)(K.Fragment, { children: e.children })
      : null;
}
function it(e) {
  return (0, K.jsx)(`span`, {
    className: E,
    children: R(
      e.children,
      (0, K.jsx)(`b`, {}),
      (0, K.jsx)(`b`, {}),
      (0, K.jsx)(`b`, {}),
      (0, K.jsx)(`b`, {}),
    ),
  });
}
function at(e) {
  let t = w(e.args);
  return t ? (0, K.jsx)(Ge, { giveawayid: t }) : (0, K.jsx)(G.Fragment, {});
}
var ot = void 0;
function st(e) {
  return (0, K.jsx)(q, { ...e, PreviewActions: ot });
}
var Q = 0;
function $(e, t) {
  (0, G.useEffect)(() => {
    if (!(e || t))
      return (
        Q++,
        () => {
          --Q == 0 && A();
        }
      );
  }, [e, t]);
}
function ct(e) {
  let [t, n] = (0, G.useState)(!1);
  ((0, G.useEffect)(() => {
    let t = window.setTimeout(() => n(!0), e);
    return () => window.clearTimeout(t);
  }, [e]),
    $(t));
}
function lt(e) {
  let { bSalePage: t } = e,
    [n, r] = G.useState(!1);
  return (
    $(n, t),
    G.useEffect(() => {
      (D.Init(k(new F(ge.WEBAPI_BASE_URL))), O.Init(), r(!0));
    }, []),
    G.useEffect(() => {
      let e = B();
      e && ke.locale(e);
    }, []),
    n
      ? t
        ? (0, K.jsx)(fe, { dictionary: Qe(), children: e.children })
        : e.children
      : null
  );
}
export { ct as n, lt as t };
