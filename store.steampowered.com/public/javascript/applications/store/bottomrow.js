/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import { It as t, dt as n } from "./chunk~01cfc309bf.js";
import {
  $a as r,
  Do as i,
  Kn as a,
  Oo as o,
  Xo as s,
  Yo as c,
  _o as l,
  _r as u,
  bo as d,
  co as f,
  ir as p,
  n as m,
  pr as h,
  sr as g,
  xo as _,
  yr as v,
} from "./chunk~6b8ddcaac8.js";
import {
  A as y,
  C as b,
  k as x,
  p as S,
  v as C,
  y as w,
} from "./chunk~4eed35ad1f.js";
import { t as T } from "./chunk~4c13037b22.js";
import { d as E, p as D, r as O } from "./chunk~cbbb6ae37c.js";
import { n as k, t as A } from "./chunk~56437c278a.js";
import { t as j } from "./chunk~4d16ce5d1a.js";
import { n as M } from "./chunk~d902bc74d6.js";
import {
  Ed as N,
  Fc as P,
  G as F,
  Hc as I,
  Lc as ee,
  Ol as te,
  Qt as L,
  Wv as R,
  Zv as ne,
  _l as re,
  el as ie,
  ex as z,
  qc as ae,
  rd as B,
  ry as V,
  sb as H,
  yl as U,
  zv as W,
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
      index: i,
      navKey: a,
      bHideStoreHover: o,
      onlyOneDiscountPct: s,
      bPreferDemoStorePage: d,
      bShowEarlyAccessBanner: f,
    } = e,
    p = z(),
    [m, h] = K.useState(!1),
    [g, _] = K.useState(!1),
    [b, x] = K.useState(!1),
    C = K.useRef(!1);
  K.useEffect(() => {
    if (g && !C.current) {
      let e = window.setTimeout(() => {
        ((C.current = !0), x(!0));
      }, 500);
      return () => window.clearTimeout(e);
    }
    return (x(g || m), () => {});
  }, [g, m]);
  let { data: w } = N(),
    T = !!w?.preferences?.disable_microtrailers,
    E = u(t),
    { data: D } = R(E),
    O = y(n ? D?.related_items?.parent_appid : void 0),
    { data: A } = R(O),
    j = k(E);
  if (!D || !E) return null;
  let M = !!A && !!O,
    F = (0, Z.jsx)(Ie, {
      ...e,
      strExtraParams: e.strExtraParams,
      id: E,
      bIsHovered: b && !T,
      bHasParentAppToDisplay: M,
      onlyOneDiscountPct: s,
      bShowEarlyAccessBanner: f,
      bUsePanel: !o && !p,
    });
  return (0, Z.jsxs)(I, {
    className: P({ [c]: !0, [Q + i]: i == 0 }),
    navEntryPreferPosition: te.PREFERRED_CHILD,
    navKey: a,
    onFocusWithin: _,
    ...j,
    children: [
      (0, Z.jsxs)(S, {
        appid: D.appid,
        children: [
          o
            ? (0, Z.jsx)(`div`, {
                onMouseEnter: () => h(!0),
                onMouseLeave: () => h(!1),
                children: F,
              })
            : (0, Z.jsx)(v, {
                className: l,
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
                children: F,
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
          bPreferDemoStorePage: !!d,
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
    o = B(),
    c = z(),
    { data: l } = W(n),
    u = k(n);
  return l
    ? (0, Z.jsx)(U, {
        className: _,
        ...A(r, o, c, a, t),
        ...u,
        children: (0, Z.jsxs)(S, {
          appid: r.appid,
          children: [
            (0, Z.jsx)(`div`, {
              className: s,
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
                src: ee(l, `small_capsule`),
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
    m = L(),
    h = z(),
    g = x(t),
    { data: _ } = R(t);
  if (!_) return null;
  let v = r ? void 0 : ie(ae(`${T(_, u)}${i ? `?${i}` : ``}`, p, m)),
    y = r ? I : re,
    b = c && h,
    S = b && o == `library`,
    k = !!l;
  return (0, Z.jsxs)(Z.Fragment, {
    children: [
      (0, Z.jsxs)(`div`, {
        className: P({ [Oe]: k }),
        children: [
          (0, Z.jsxs)(y, {
            href: v,
            style: {
              display: `block`,
              cursor: `pointer`,
              position: h ? `relative` : void 0,
            },
            className: P({ [ke]: k }),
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
                className: P({ [Me]: b, [Ne]: S }),
                children: (0, Z.jsx)(C, {
                  id: t,
                  active: c,
                  bIsHoverMode: !0,
                  eGrowOnActivate: S ? w.k_ETrailerGrowAmount_Implicit : void 0,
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
  let { id: t, strDoubleCapsuleMessage: n, index: i } = e,
    { data: a } = ne(t),
    { data: o } = V(t);
  return (0, Z.jsxs)(`div`, {
    className: P(Ae, `TwoWidthSideInfo`),
    children: [
      (0, Z.jsx)(`div`, { className: X, children: n }),
      (0, Z.jsx)(`div`, {
        className: je,
        children: (0, Z.jsx)(`span`, { children: a ? r(a) : `` }),
      }),
      (0, Z.jsx)(m, {
        bHideTitle: !0,
        rgTagIDs: o?.map((e) => e.tagid) || [],
        instanceNum: i,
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
      bIsHovered: l,
      onlyOneDiscountPct: u,
      strDoubleCapsuleMessage: d,
    } = e,
    { data: f } = R(t),
    { bIsOwned: m } = b(t);
  return i && f && f.item_type == 0 && f.appid
    ? (0, Z.jsx)(p, { appid: f.appid, bIsMuted: l })
    : a
      ? null
      : (0, Z.jsx)($, {
          id: t,
          bHidePrice: o,
          bShowInLibraryInsteadOfPrice: !!(m && n),
          bHidePlatforms: s,
          creatorAccountID: c,
          bShowName: e.bShowName,
          onlyOneDiscountPct: u,
          bShowWishlistButton: !!d,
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
    [p, m] = (0, K.useState)(!1),
    { data: _ } = R(t);
  if (
    ((0, K.useEffect)(() => {
      f.current && m(f.current.offsetWidth < 370);
    }, [f]),
    !t || !(`appid` in t || `bundleid` in t || `packageid` in t))
  )
    return null;
  let v = !!(d && _?.item_type == 0);
  return (0, Z.jsxs)(Z.Fragment, {
    children: [
      !(!s && !u && !v && i && n) &&
        (0, Z.jsxs)(`div`, {
          ref: f,
          className: P(`fNtXEMzHz58-`, `CapsuleBottomBar`, o),
          children: [
            s && (0, Z.jsx)(Be, { creatorAccountID: s, ...e }),
            u &&
              (0, Z.jsx)(a, {
                id: t,
                className: P(`RAahmG4F6sc-`, `oqhyMK1Krt0-`),
              }),
            v &&
              `appid` in t &&
              (0, Z.jsx)(M, {
                appid: t.appid,
                className: P(`RAahmG4F6sc-`, `GRw4r5TpD5s-`),
              }),
            !i &&
              (0, Z.jsx)(h, { id: t, bMinimizePlatforms: p, bHideWindows: !0 }),
            !n &&
              (0, Z.jsx)(`span`, {
                className: `_0MLgqm-W-nA-`,
                children: (0, Z.jsx)(g, {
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
    { data: n } = R(t);
  return n?.name ? (0, Z.jsx)(`div`, { className: d, children: n.name }) : null;
}
function Be(e) {
  let { creatorAccountID: t, strClassName: n } = e,
    r = (0, K.useMemo)(() => ({ creatorid: t }), [t]),
    { data: a } = R(r),
    { data: s } = W(r);
  if (!a) return null;
  let c = F(s?.clan_avatar, `Medium`),
    l = a.name || ``;
  return (0, Z.jsxs)(`div`, {
    className: P(f, n),
    children: [
      (0, Z.jsx)(`img`, { className: P(i), src: c, alt: l }),
      (0, Z.jsx)(`span`, { className: o, children: l }),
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
