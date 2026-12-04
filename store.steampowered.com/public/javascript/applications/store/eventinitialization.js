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
  gt as v,
  l as y,
  lt as b,
  t as te,
  ut as x,
  wt as ne,
  y as re,
} from "./chunk~2185942436.js";
import { k as ie } from "./chunk~4eed35ad1f.js";
import { bt as ae } from "./chunk~cf3721cc1c.js";
import { o as S, s as C } from "./chunk~f4c928a27a.js";
import { t as oe } from "./chunk~92931c6310.js";
import { t as w } from "./chunk~eefd71512b.js";
import { v as T } from "./chunk~a19d1add1e.js";
import { t as se } from "./chunk~466a63c735.js";
import { i as ce, n as le, t as ue } from "./chunk~4180b1a25d.js";
import { n as de, s as E } from "./chunk~5a091db425.js";
import { c as D } from "./chunk~618fb52a90.js";
import { t as O } from "./chunk~c55d6473b2.js";
import { n as k } from "./chunk~fc8a9e4879.js";
import {
  Al as A,
  Gc as j,
  Rc as M,
  Sx as N,
  Uo as P,
  Wy as F,
  Zc as I,
  ab as L,
  ca as R,
  cb as z,
  dS as B,
  eb as V,
  go as H,
  lb as fe,
  od as U,
  pr as pe,
  ul as me,
  ux as he,
  wx as W,
  xc as ge,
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
    n = Number.parseInt(T(e.args)),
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
    let t = Number.parseInt(T(e.args, `depositpackageid`)),
      i = Number.parseInt(T(e.args, `psulesspackageid`)),
      a = T(e.args, `out_of_stock_override`),
      o = T(e.args, `delivery_override`),
      s = T(e.args, `delivery_override_out_of_stock`);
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
          localized_reservation_desc: B([], 32, null),
          localized_out_of_stock_override: B([a || null], 32, null),
          localized_delivery_override_desc: B([o || null], 32, null),
          override_delivery_only_out_of_stock: !!c,
          psu_less_package: i,
        },
      ],
      [t, n, a, o, c, i],
    );
  if (!d || (i && !f))
    return (0, K.jsx)(w, {
      string: z(`#Loading`),
      size: `small`,
      position: `center`,
    });
  let m = !he.logged_in || !d.account_restricted_from_purchasing,
    h =
      d.reservation_state == v.k_EPurchaseReservationState_Reserved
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
            (0, K.jsx)(x, {
              reservationDef: p[0],
              hardwareDetail: d,
              bPSULessModel: !1,
              reservedHardwareDetail: h,
            }),
            m &&
              (0, K.jsx)(b, {
                section: l,
                reservationDef: p[0],
                hardwareDetail: d,
                reservedHardwareDetail: h,
              }),
            f &&
              f?.allow_purchase_in_country &&
              (0, K.jsx)(x, {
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
var J = `wKSQT4ZMQNA-`,
  Ee = `NQcSXUQ7jyY-`;
function De(e) {
  let { appID: t, classOverride: n, styleOverride: r } = e,
    [i, s] = (0, G.useState)(!1),
    c = oe(`GameHoverFollowButton`),
    { elDialogElement: u, fnShowLogonDialog: d } = o(),
    f = a(t),
    { mutateAsync: p } = l(t, !f, void 0);
  return (0, K.jsxs)(j, {
    className: M(J, n),
    onClick: async (e) => {
      (e.preventDefault(),
        e.stopPropagation(),
        W.logged_in ? (s(!0), await p(), c.token.reason || s(!1)) : d());
    },
    style: r,
    children: [
      f ? (0, K.jsx)(ge, {}) : (0, K.jsx)(P, {}),
      (0, K.jsx)(`div`, {
        className: M(Ee, i && `ijKnSJ3VcqM-`, `FollowGameButton`),
        children: z(f ? `#Sale_StopFollowingGame` : `#Sale_FollowGame`),
      }),
      u,
    ],
  });
}
var Oe = e(se());
function ke(e) {
  let t = Number(e.args.packageid);
  return t
    ? (0, K.jsx)(ue, { packageID: t, display_style: ce(e.args.display) })
    : null;
}
function Ae(e) {
  let t = Number(e.args.packageid),
    n = Number(e.args.compareid);
  return !t || !n ? null : (0, K.jsx)(le, { packageID: t, compareID: n });
}
function je(e) {
  let t = e.args[``]?.trim();
  return t
    ? (0, K.jsx)(`div`, { className: t, children: e.children })
    : (0, K.jsx)(K.Fragment, { children: e.children });
}
var Me = `_8XhS5eUF7W0-`;
function Ne(e) {
  let { clanAccountID: t, color: n, bgcolor: r } = e,
    [i, a] = G.useState(!1);
  return (0, K.jsx)(`div`, {
    className: M(Me, i && `Cc5dEagASNE-`),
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
function Pe(e) {
  let { event: t } = e.context,
    n = Number(e.args.groupid) || t?.clanSteamID.GetAccountID();
  if (!n) return null;
  let r = E(e.args.color, `black`),
    i = E(e.args.bgcolor, `white`);
  return (0, K.jsx)(Ne, { clanAccountID: n, color: r, bgcolor: i });
}
var Fe = `FClDTpQrpCc-`,
  Ie = `MYmTqhwexFc-`;
function Le(e) {
  let { appid: t, color: n, bgcolor: r } = e,
    i = U(),
    a = ie(t),
    o = I(i);
  return (0, K.jsx)(`div`, {
    className: Fe,
    children: (0, K.jsx)(f, {
      snr: o,
      id: a,
      classOverride: M(C, Ie, `WishlistButton`),
      styleOverride: { color: n, backgroundColor: r },
      bShowInGamepadUI: !0,
    }),
  });
}
function Re(e) {
  let t = Number(e.args.appid);
  if (!t) return null;
  let n = E(e.args.color, `black`),
    r = E(e.args.bgcolor, `white`);
  return (0, K.jsx)(Le, { appid: t, color: n, bgcolor: r });
}
var Y = null;
function ze() {
  return (
    (Y ??= new Map([
      [`wishlist`, { Constructor: Re, autocloses: !1 }],
      [`followgroup`, { Constructor: Pe, autocloses: !1 }],
      [`classname`, { Constructor: je, autocloses: !1 }],
      [`price`, { Constructor: ke, autocloses: !1 }],
      [`pricesavings`, { Constructor: Ae, autocloses: !1 }],
      [`reservationbutton`, { Constructor: q, autocloses: !1 }],
    ])),
    Y
  );
}
var Be = `XJDpqo3kSV4-`;
function Ve(e) {
  let { appid: t, color: n, bgcolor: r } = e;
  return (
    U(),
    (0, K.jsx)(De, {
      appID: t,
      classOverride: M(S, Be),
      styleOverride: { color: n, backgroundColor: r },
    })
  );
}
function He(e) {
  let t = Number(e.args.appid);
  if (!t) return null;
  let n = E(e.args.color, `black`),
    r = E(e.args.bgcolor, `white`);
  return (0, K.jsx)(Ve, { appid: t, color: n, bgcolor: r });
}
var Ue = `PrWjrQm2y8g-`;
function X(e) {
  return e < 10 ? `0` + e : e;
}
function We(e) {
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
        className: Ue,
        children: [
          !!i &&
            (0, K.jsx)(`div`, {
              className: `baDBPeinwws-`,
              children:
                r > 0
                  ? z(`#Giveaway_Closed`, R(r))
                  : z(`#Giveaway_Closed_NoWinnerInfo`),
            }),
          !i &&
            (0, K.jsxs)(G.Fragment, {
              children: [
                a <= 0
                  ? (0, K.jsxs)(`div`, {
                      className: `Yb8JolxIPe0-`,
                      children: [
                        (0, K.jsx)(w, { size: `small` }),
                        (0, K.jsx)(`div`, {
                          children: z(`#Giveaway_RandomDraw`),
                        }),
                      ],
                    })
                  : (0, K.jsxs)(`div`, {
                      className: `YnCoxa3m5cw-`,
                      children: [
                        (0, K.jsx)(`div`, {
                          className: `aOXiLwSp1Xc-`,
                          children: X(Math.floor(a / 60)) + `:` + X(a % 60),
                        }),
                        (0, K.jsxs)(`div`, {
                          className: `pnbvcAjswZk-`,
                          children: [
                            z(`#Giveaway_CountDown2`),
                            ` `,
                            z(`#Giveaway_KeepWatching`),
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
                        children: R(r),
                      }),
                      (0, K.jsx)(`div`, {
                        className: `EVJMTmpF-Vc-`,
                        children: z(`#Giveaway_Congratulation`),
                      }),
                    ],
                  }),
              ],
            }),
        ],
      });
}
function Ge(e) {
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
          return (0, K.jsx)(Ke, {
            eventModel: t,
            nBadgeLevel: e,
            nMaxLevel: n,
          });
        }
      }
    }
    return (0, K.jsx)(`span`, {
      className: `DisplayBadgeProgress`,
      children: R(e),
    });
  }
  return null;
}
function Ke(e) {
  let { eventModel: t, nBadgeLevel: n, nMaxLevel: r } = e,
    i = G.useMemo(() => {
      let e = t
        .GetSaleSections()
        .filter((e) => e.section_type == `discoveryqueue`);
      return e?.length > 0 ? e[0] : null;
    }, [t]),
    { storePageFilter: a, eStoreDiscoveryQueueType: o } = G.useMemo(
      () => re(t, i),
      [t, i],
    ),
    s = _e(o, a),
    c = Math.min(n + s, r);
  return (0, K.jsx)(`span`, {
    className: `DisplayBadgeProgress`,
    children: R(c),
  });
}
function qe(e) {
  let { event: t } = e.context,
    n = Number.parseInt(T(e.args, `eventid`));
  return W.logged_in && n
    ? (0, K.jsx)(Ge, { nEventBadgeID: n, eventModel: t })
    : null;
}
function Je(e) {
  let { nDoorIndex: t, children: n } = e,
    r = g(t),
    i = ne(),
    [a, s] = G.useState(!1),
    [c, l] = G.useState(!1),
    { elDialogElement: u, fnShowLogonDialog: d } = o();
  return (0, K.jsxs)(K.Fragment, {
    children: [
      (0, K.jsx)(pe, {
        disabled: r,
        onClick: (e) => {
          a ||
            (W.logged_in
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
          ? (0, K.jsx)(`div`, { children: z(`#GrantAwardError_Busy`) })
          : (0, K.jsxs)(K.Fragment, {
              children: [
                !!a && (0, K.jsx)(w, { size: `small` }),
                !!r && (0, K.jsx)(H, {}),
                n,
              ],
            }),
      }),
      u,
    ],
  });
}
function Ye(e) {
  let t = Number.parseInt(T(e.args)) || 0;
  return t >= 0 && t < 32
    ? (0, K.jsx)(Je, { nDoorIndex: t, children: e.children })
    : null;
}
var Xe = n(te);
function Ze(e) {
  let t = Number.parseInt(T(e.args)),
    { event: n, showErrorInfo: r } = e.context;
  if (t) {
    let i = n?.jsondata?.sale_sections?.findIndex((e) => e.unique_id == t);
    if (i >= 0) {
      let t = n.GetDayIndexFromEventStart();
      return (0, K.jsx)(c, {
        location: r ? 2 : 0,
        children: (0, K.jsx)(Xe, {
          event: n,
          section: n.jsondata.sale_sections[i],
          activeTab: new ee(null, t),
          language: e.language,
          nSaleDayIndex: t,
          promotionName: ``,
          appVisibilityTracker: null,
          ePreviewMode: r ? y.EPreviewMode_Enabled : y.EPreviewMode_Disabled,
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
      ...Array.from(ze().entries()),
      [
        `itemdef`,
        {
          Constructor: $e,
          autocloses: !1,
          skipInternalNewline: !0,
          allowWrapTextForCopying: !0,
        },
      ],
      [`followgame`, { Constructor: He, autocloses: !1 }],
      [`deckcompatcount`, { Constructor: et, autocloses: !1 }],
      [`deckcompatuserlibrarycount`, { Constructor: tt, autocloses: !1 }],
      [`giveawayinfo`, { Constructor: at, autocloses: !1 }],
      [`eventdoorvisibility`, { Constructor: nt, autocloses: !1 }],
      [`badgecurrentlevel`, { Constructor: qe, autocloses: !1 }],
      [`optindoorquest`, { Constructor: Ye, autocloses: !1 }],
      [`localize`, { Constructor: it, autocloses: !1 }],
      [`salesection`, { Constructor: Ze, autocloses: !1 }],
      [`reservationbutton`, { Constructor: st, autocloses: !1 }],
    ])),
    Z
  );
}
function $e(e) {
  let { event: t } = e.context,
    n = Number.parseInt(T(e.args, `appid`)),
    r = Number.parseInt(T(e.args, `itemdefid`)),
    i = Number.parseInt(T(e.args, `maxquantity`)),
    a = T(e.args, `calltoaction`);
  return !_(n, r, !1) || !t
    ? (0, K.jsx)(w, {
        size: `small`,
        position: `center`,
        string: z(`#Loading`),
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
  if (!t) return (0, K.jsx)(w, { size: `small` });
  let n = Number.parseInt(T(e.args));
  return (0, K.jsx)(`span`, { children: R(Number(we(t, n))) });
}
function tt(e) {
  let t = m(W.accountid, `library`);
  if (!t) return (0, K.jsx)(w, { size: `small` });
  let n = Number.parseInt(T(e.args)),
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
  return (0, K.jsx)(`span`, { children: R(Number(r)) });
}
function nt(e) {
  let t = Number.parseInt(T(e.args)),
    n = `hide` in e.args && !!Number.parseInt(T(e.args, `hide`));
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
    className: D,
    children: fe(
      e.children,
      (0, K.jsx)(`b`, {}),
      (0, K.jsx)(`b`, {}),
      (0, K.jsx)(`b`, {}),
      (0, K.jsx)(`b`, {}),
    ),
  });
}
function at(e) {
  let t = T(e.args);
  return t ? (0, K.jsx)(We, { giveawayid: t }) : (0, K.jsx)(G.Fragment, {});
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
      (O.Init(V(new F(N.WEBAPI_BASE_URL))), k.Init(), r(!0));
    }, []),
    G.useEffect(() => {
      let e = L();
      e && Oe.locale(e);
    }, []),
    n
      ? t
        ? (0, K.jsx)(de, { dictionary: Qe(), children: e.children })
        : e.children
      : null
  );
}
export { ct as n, lt as t };
