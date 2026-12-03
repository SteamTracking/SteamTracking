/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import { It as t, dt as n } from "./chunk~01cfc309bf.js";
import {
  Co as r,
  Go as i,
  Hn as a,
  Ko as o,
  Ya as s,
  _o as c,
  er as l,
  go as u,
  hr as d,
  io as f,
  lr as p,
  n as m,
  po as h,
  pr as g,
  rr as _,
  wo as v,
} from "./chunk~6b8ddcaac8.js";
import {
  O as y,
  S as b,
  _ as x,
  k as S,
  p as C,
  v as w,
} from "./chunk~4eed35ad1f.js";
import { t as T } from "./chunk~4c13037b22.js";
import { d as E, p as D, r as O } from "./chunk~cbbb6ae37c.js";
import { n as k, t as A } from "./chunk~56437c278a.js";
import { t as j } from "./chunk~4d16ce5d1a.js";
import { n as M } from "./chunk~d902bc74d6.js";
import {
  Ad as N,
  Bc as P,
  G as ee,
  Gc as F,
  Jv as I,
  Qt as te,
  Rc as L,
  Sl as R,
  Uv as z,
  Xc as ne,
  bl as re,
  jl as ie,
  od as B,
  rl as ae,
  rx as V,
  sb as H,
  sy as U,
  ty as W,
} from "./main.js";
function G() {
  return { width: 231, height: 87 };
}
var K = e(t()),
  q = `KPyQrAYKerM-`,
  J = `wGsVN7BCL-8-`,
  oe = `_3k6zW2BR0Ec-`,
  se = `ALwt1eWVvf0-`,
  ce = `_630lLH8fjII-`,
  le = `_6lXwKbKQRZM-`,
  ue = `O2ZRoYfc1Qk-`,
  de = `WVCDoL13yGg-`,
  fe = `pBwTyvQh7iI-`,
  pe = `lWa9AGKkKhU-`,
  me = `_2w1L-tFibuk-`,
  he = `FNsnxK3tYRI-`,
  ge = `AYD-9JVfXTU-`,
  _e = `R-OtVF8pTAw-`,
  ve = `XfQfXm4a0JE-`,
  ye = `_5IGBtrxnWJ0-`,
  be = `bVbljBZi-wU-`,
  xe = `olyf0KJqJlE-`,
  Se = `v2ki0uInhRU-`,
  Ce = `_7R6l0Of6MJ0-`,
  we = `mjoUDFuJ0D8-`,
  Y = `_4cqzz9ahZPc-`,
  Te = `_4MdgvcokN4Y-`,
  Ee = `oO24eF-LkHU-`,
  De = `KTGJoQErGog-`,
  Oe = `_1i4D-abW7us-`,
  ke = `InaZA4MxyUE-`,
  Ae = `jPVI0mk1nqU-`,
  X = `Ypr-OC7lYjM-`,
  je = `RW-yCN2mjag-`,
  Me = `-GGXIbckfGw-`,
  Ne = `GKABXApBGKQ-`,
  Z = n(),
  Q = `capsule_index_`;
function Pe(e) {
  let {
      capsule: t,
      bShowParentApp: n,
      elElementToAppendToHover: r,
      index: a,
      navKey: o,
      bHideStoreHover: s,
      onlyOneDiscountPct: c,
      bPreferDemoStorePage: l,
      bShowEarlyAccessBanner: u,
    } = e,
    f = V(),
    [p, m] = K.useState(!1),
    [_, v] = K.useState(!1),
    [y, b] = K.useState(!1),
    x = K.useRef(!1);
  K.useEffect(() => {
    if (_ && !x.current) {
      let e = window.setTimeout(() => {
        ((x.current = !0), b(!0));
      }, 500);
      return () => window.clearTimeout(e);
    }
    return (b(_ || p), () => {});
  }, [_, p]);
  let { data: w } = N(),
    T = !!w?.preferences?.disable_microtrailers,
    E = g(t),
    { data: D } = I(E),
    O = S(n ? D?.related_items?.parent_appid : void 0),
    { data: A } = I(O),
    j = k(E);
  if (!D || !E) return null;
  let M = !!A && !!O,
    P = (0, Z.jsx)(Ie, {
      ...e,
      strExtraParams: e.strExtraParams,
      id: E,
      bIsHovered: y && !T,
      bHasParentAppToDisplay: M,
      onlyOneDiscountPct: c,
      bShowEarlyAccessBanner: u,
      bUsePanel: !s && !f,
    });
  return (0, Z.jsxs)(F, {
    className: L({ [i]: !0, [Q + a]: a == 0 }),
    navEntryPreferPosition: ie.PREFERRED_CHILD,
    navKey: o,
    onFocusWithin: v,
    ...j,
    children: [
      (0, Z.jsxs)(C, {
        appid: D.appid,
        children: [
          s
            ? (0, Z.jsx)(`div`, {
                onMouseEnter: () => m(!0),
                onMouseLeave: () => m(!1),
                children: P,
              })
            : (0, Z.jsx)(d, {
                className: h,
                id: E,
                elElementToAppend: e.elElementToAppendToHover,
                bShowDemoButton: e.bShowDemoButton,
                bPreferDemoStorePage: e.bPreferDemoStorePage,
                bShowDeckCompatibilityDialog: e.bShowDeckCompatibilityDialog,
                eHardwareCompatibilityDisplay: e.eHardwareCompatibilityDisplay,
                bHidePrice: e.bHidePrice,
                bUseSubscriptionLayout: e.bUseSubscriptionLayout,
                strExtraParams: e.strExtraParams,
                nCreatorAccountID: e.creatorAccountID,
                nWidthMultiplier: e.nWidthMultiplier,
                bShowIgnoreButton: e.bShowIgnoreButton,
                bShowDescription: e.bShowDescriptionInHover,
                children: P,
              }),
          !!r && (0, Z.jsx)(Z.Fragment, { children: r }),
        ],
      }),
      M &&
        (0, Z.jsx)(Fe, {
          strExtraParams: e.strExtraParams,
          parentID: O,
          parentStoreItemDefaultInfo: A,
          childAppType: D.type,
          bPreferDemoStorePage: !!l,
        }),
    ],
  });
}
function Fe(e) {
  let {
      strExtraParams: t,
      parentID: n,
      parentStoreItemDefaultInfo: r,
      childAppType: i,
      bPreferDemoStorePage: a,
    } = e,
    s = B(),
    l = V(),
    { data: u } = z(n),
    d = k(n);
  return u
    ? (0, Z.jsx)(R, {
        className: c,
        ...A(r, s, l, a, t),
        ...d,
        children: (0, Z.jsxs)(C, {
          appid: r.appid,
          children: [
            (0, Z.jsx)(`div`, {
              className: o,
              children: H(
                i == 11
                  ? `#SalePage_ParentApp_SoundTrack`
                  : `#SalePage_ParentApp_DLC`,
              ),
            }),
            (0, Z.jsx)(j, {
              id: n,
              strExtraParams: t,
              children: (0, Z.jsx)(`img`, {
                loading: `lazy`,
                className: Y,
                alt: r.name || ``,
                src: P(u, `small_capsule`),
                ...G(),
              }),
            }),
          ],
        }),
      })
    : null;
}
function Ie(e) {
  let {
      id: t,
      bHideStatusBanners: n,
      bUsePanel: r,
      strExtraParams: i,
      index: a,
      imageType: o,
      bHasParentAppToDisplay: s,
      bIsHovered: c,
      strDoubleCapsuleMessage: l,
      bPreferDemoStorePage: u,
      bShowEarlyAccessBanner: d,
      bPreferAssetWithoutOverride: f,
    } = e,
    p = B(),
    m = te(),
    h = V(),
    g = y(t),
    { data: _ } = I(t);
  if (!_) return null;
  let v = r ? void 0 : ae(ne(`${T(_, u)}${i ? `?${i}` : ``}`, p, m)),
    b = r ? F : re,
    S = c && h,
    C = S && o == `library`,
    k = !!l;
  return (0, Z.jsxs)(Z.Fragment, {
    children: [
      (0, Z.jsxs)(`div`, {
        className: L({ [Oe]: k }),
        children: [
          (0, Z.jsxs)(b, {
            href: v,
            style: {
              display: `block`,
              cursor: `pointer`,
              position: h ? `relative` : void 0,
            },
            className: L({ [ke]: k }),
            preferredFocus: s,
            focusable: !0,
            children: [
              (0, Z.jsx)(O, {
                appids: g,
                hide_status_banners: n,
                show_early_access: d,
              }),
              o != `none` &&
                (0, Z.jsx)(D, {
                  imageType: o,
                  id: t,
                  bPreferAssetWithoutOverride: f,
                }),
              (0, Z.jsx)(E, { id: t }),
              (0, Z.jsx)(`div`, {
                className: L({ [Me]: S, [Ne]: C }),
                children: (0, Z.jsx)(x, {
                  id: t,
                  active: c,
                  bIsHoverMode: !0,
                  eGrowOnActivate: C ? w.k_ETrailerGrowAmount_Implicit : void 0,
                }),
              }),
            ],
          }),
          k && (0, Z.jsx)(Le, { id: t, strDoubleCapsuleMessage: l, index: a }),
        ],
      }),
      (0, Z.jsx)(Re, { ...e }),
    ],
  });
}
function Le(e) {
  let { id: t, strDoubleCapsuleMessage: n, index: r } = e,
    { data: i } = W(t),
    { data: a } = U(t);
  return (0, Z.jsxs)(`div`, {
    className: L(Ae, `TwoWidthSideInfo`),
    children: [
      (0, Z.jsx)(`div`, { className: X, children: n }),
      (0, Z.jsx)(`div`, {
        className: je,
        children: (0, Z.jsx)(`span`, { children: i ? s(i) : `` }),
      }),
      (0, Z.jsx)(m, {
        bHideTitle: !0,
        rgTagIDs: a?.map((e) => e.tagid) || [],
        instanceNum: r,
      }),
    ],
  });
}
function Re(e) {
  let {
      id: t,
      bHidePriceIfOwned: n,
      bHideStatusBanners: r,
      bUseSubscriptionLayout: i,
      elElementToAppendToHover: a,
      bHidePrice: o,
      bHidePlatforms: s,
      creatorAccountID: c,
      bIsHovered: u,
      onlyOneDiscountPct: d,
      strDoubleCapsuleMessage: f,
    } = e,
    { data: p } = I(t),
    { bIsOwned: m } = b(t);
  return i && p && p.item_type == 0 && p.appid
    ? (0, Z.jsx)(l, { appid: p.appid, bIsMuted: u })
    : a
      ? null
      : (0, Z.jsx)($, {
          id: t,
          bHidePrice: o,
          bShowInLibraryInsteadOfPrice: !!(m && n),
          bHidePlatforms: s,
          creatorAccountID: c,
          bShowName: e.bShowName,
          onlyOneDiscountPct: d,
          bShowWishlistButton: !!f,
        });
}
function $(e) {
  let {
      id: t,
      bHidePrice: n,
      bShowInLibraryInsteadOfPrice: r,
      bHidePlatforms: i,
      strClassName: o,
      creatorAccountID: s,
      bShowName: c,
      onlyOneDiscountPct: l,
      bShowAddToCart: u,
      bShowWishlistButton: d,
    } = e,
    f = (0, K.useRef)(null),
    [m, h] = (0, K.useState)(!1),
    { data: g } = I(t);
  if (
    ((0, K.useEffect)(() => {
      f.current && h(f.current.offsetWidth < 370);
    }, [f]),
    !t || !(`appid` in t || `bundleid` in t || `packageid` in t))
  )
    return null;
  let v = !!(d && g?.item_type == 0);
  return (0, Z.jsxs)(Z.Fragment, {
    children: [
      !(!s && !u && !v && i && n) &&
        (0, Z.jsxs)(`div`, {
          ref: f,
          className: L(`fNtXEMzHz58-`, `CapsuleBottomBar`, o),
          children: [
            s && (0, Z.jsx)(Be, { creatorAccountID: s, ...e }),
            u &&
              (0, Z.jsx)(a, {
                id: t,
                className: L(`RAahmG4F6sc-`, `oqhyMK1Krt0-`),
              }),
            v &&
              `appid` in t &&
              (0, Z.jsx)(M, {
                appid: t.appid,
                className: L(`RAahmG4F6sc-`, `GRw4r5TpD5s-`),
              }),
            !i &&
              (0, Z.jsx)(p, { id: t, bMinimizePlatforms: m, bHideWindows: !0 }),
            !n &&
              (0, Z.jsx)(`span`, {
                className: `_0MLgqm-W-nA-`,
                children: (0, Z.jsx)(_, {
                  id: t,
                  bShowInLibrary: r,
                  onlyOneDiscountPct: l,
                }),
              }),
          ],
        }),
      c && (0, Z.jsx)(ze, { id: t }),
    ],
  });
}
function ze(e) {
  let { id: t } = e,
    { data: n } = I(t);
  return n?.name ? (0, Z.jsx)(`div`, { className: u, children: n.name }) : null;
}
function Be(e) {
  let { creatorAccountID: t, strClassName: n } = e,
    i = (0, K.useMemo)(() => ({ creatorid: t }), [t]),
    { data: a } = I(i),
    { data: o } = z(i);
  if (!a) return null;
  let s = ee(o?.clan_avatar, `Medium`),
    c = a.name || ``;
  return (0, Z.jsxs)(`div`, {
    className: L(f, n),
    children: [
      (0, Z.jsx)(`img`, { className: L(r), src: s, alt: c }),
      (0, Z.jsx)(`span`, { className: v, children: c }),
    ],
  });
}
export {
  J as C,
  ue as D,
  he as E,
  Ce as O,
  ve as S,
  Se as T,
  oe as _,
  Y as a,
  pe as b,
  _e as c,
  le as d,
  ye as f,
  xe as g,
  me as h,
  Ee as i,
  se as l,
  fe as m,
  Pe as n,
  De as o,
  we as p,
  Q as r,
  Te as s,
  $ as t,
  de as u,
  q as v,
  ge as w,
  ce as x,
  be as y,
};
