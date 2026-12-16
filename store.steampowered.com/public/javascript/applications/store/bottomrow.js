/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import { It as t, dt as n } from "./chunk~01cfc309bf.js";
import {
  $o as r,
  Ao as i,
  Co as a,
  Qo as o,
  Sr as s,
  Yn as c,
  bo as l,
  br as u,
  do as d,
  gr as f,
  jo as p,
  n as m,
  no as h,
  sr as g,
  ur as _,
  wo as v,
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
  Eb as N,
  Gd as P,
  Gl as F,
  Il as ee,
  Pl as te,
  Qc as I,
  Sd as L,
  Sy as R,
  W as ne,
  _l as re,
  al as z,
  el as ie,
  gy as ae,
  iy as B,
  ly as V,
  tn as H,
  ul as U,
  yx as W,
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
      bHideStoreHover: c,
      onlyOneDiscountPct: d,
      bPreferDemoStorePage: f,
      bShowEarlyAccessBanner: p,
    } = e,
    m = W(),
    [h, g] = K.useState(!1),
    [_, v] = K.useState(!1),
    [b, x] = K.useState(!1),
    C = K.useRef(!1);
  K.useEffect(() => {
    if (_ && !C.current) {
      let e = window.setTimeout(() => {
        ((C.current = !0), x(!0));
      }, 500);
      return () => window.clearTimeout(e);
    }
    return (x(_ || h), () => {});
  }, [_, h]);
  let { data: w } = P(),
    T = !!w?.preferences?.disable_microtrailers,
    E = u(t),
    { data: D } = V(E),
    O = y(n ? D?.related_items?.parent_appid : void 0),
    { data: A } = V(O),
    j = k(E);
  if (!D || !E) return null;
  let M = !!A && !!O,
    N = (0, Z.jsx)(Ie, {
      ...e,
      strExtraParams: e.strExtraParams,
      id: E,
      bIsHovered: b && !T,
      bHasParentAppToDisplay: M,
      onlyOneDiscountPct: d,
      bShowEarlyAccessBanner: p,
      bUsePanel: !c && !m,
    });
  return (0, Z.jsxs)(z, {
    className: I({ [o]: !0, [Q + i]: i == 0 }),
    navEntryPreferPosition: F.PREFERRED_CHILD,
    navKey: a,
    onFocusWithin: v,
    ...j,
    children: [
      (0, Z.jsxs)(S, {
        appid: D.appid,
        children: [
          c
            ? (0, Z.jsx)(`div`, {
                onMouseEnter: () => g(!0),
                onMouseLeave: () => g(!1),
                children: N,
              })
            : (0, Z.jsx)(s, {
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
                children: N,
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
          bPreferDemoStorePage: !!f,
        }),
    ],
  });
}
function Fe(e) {
  let {
      strExtraParams: t,
      parentID: n,
      parentStoreItemDefaultInfo: i,
      childAppType: a,
      bPreferDemoStorePage: o,
    } = e,
    s = L(),
    c = W(),
    { data: l } = B(n),
    u = k(n);
  return l
    ? (0, Z.jsx)(ee, {
        className: v,
        ...A(i, s, c, o, t),
        ...u,
        children: (0, Z.jsxs)(S, {
          appid: i.appid,
          children: [
            (0, Z.jsx)(`div`, {
              className: r,
              children: N(
                a == 11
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
                alt: i.name || ``,
                src: ie(l, `small_capsule`),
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
    p = L(),
    m = H(),
    h = W(),
    g = x(t),
    { data: _ } = V(t);
  if (!_) return null;
  let v = r ? void 0 : re(U(`${T(_, u)}${i ? `?${i}` : ``}`, p, m)),
    y = r ? z : te,
    b = c && h,
    S = b && o == `library`,
    k = !!l;
  return (0, Z.jsxs)(Z.Fragment, {
    children: [
      (0, Z.jsxs)(`div`, {
        className: I({ [Oe]: k }),
        children: [
          (0, Z.jsxs)(y, {
            href: v,
            style: {
              display: `block`,
              cursor: `pointer`,
              position: h ? `relative` : void 0,
            },
            className: I({ [ke]: k }),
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
                className: I({ [Me]: b, [Ne]: S }),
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
  let { id: t, strDoubleCapsuleMessage: n, index: r } = e,
    { data: i } = ae(t),
    { data: a } = R(t);
  return (0, Z.jsxs)(`div`, {
    className: I(Ae, `TwoWidthSideInfo`),
    children: [
      (0, Z.jsx)(`div`, { className: X, children: n }),
      (0, Z.jsx)(`div`, {
        className: je,
        children: (0, Z.jsx)(`span`, { children: i ? h(i) : `` }),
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
      bIsHovered: l,
      onlyOneDiscountPct: u,
      strDoubleCapsuleMessage: d,
    } = e,
    { data: f } = V(t),
    { bIsOwned: p } = b(t);
  return i && f && f.item_type == 0 && f.appid
    ? (0, Z.jsx)(g, { appid: f.appid, bIsMuted: l })
    : a
      ? null
      : (0, Z.jsx)($, {
          id: t,
          bHidePrice: o,
          bShowInLibraryInsteadOfPrice: !!(p && n),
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
      strClassName: a,
      creatorAccountID: o,
      bShowName: s,
      onlyOneDiscountPct: l,
      bShowAddToCart: u,
      bShowWishlistButton: d,
    } = e,
    p = (0, K.useRef)(null),
    [m, h] = (0, K.useState)(!1),
    { data: g } = V(t);
  if (
    ((0, K.useEffect)(() => {
      p.current && h(p.current.offsetWidth < 370);
    }, [p]),
    !t || !(`appid` in t || `bundleid` in t || `packageid` in t))
  )
    return null;
  let v = !!(d && g?.item_type == 0);
  return (0, Z.jsxs)(Z.Fragment, {
    children: [
      !(!o && !u && !v && i && n) &&
        (0, Z.jsxs)(`div`, {
          ref: p,
          className: I(`fNtXEMzHz58-`, `CapsuleBottomBar`, a),
          children: [
            o && (0, Z.jsx)(Be, { creatorAccountID: o, ...e }),
            u &&
              (0, Z.jsx)(c, {
                id: t,
                className: I(`RAahmG4F6sc-`, `oqhyMK1Krt0-`),
              }),
            v &&
              `appid` in t &&
              (0, Z.jsx)(M, {
                appid: t.appid,
                className: I(`RAahmG4F6sc-`, `GRw4r5TpD5s-`),
              }),
            !i &&
              (0, Z.jsx)(f, { id: t, bMinimizePlatforms: m, bHideWindows: !0 }),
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
      s && (0, Z.jsx)(ze, { id: t }),
    ],
  });
}
function ze(e) {
  let { id: t } = e,
    { data: n } = V(t);
  return n?.name ? (0, Z.jsx)(`div`, { className: a, children: n.name }) : null;
}
function Be(e) {
  let { creatorAccountID: t, strClassName: n } = e,
    r = (0, K.useMemo)(() => ({ creatorid: t }), [t]),
    { data: a } = V(r),
    { data: o } = B(r);
  if (!a) return null;
  let s = ne(o?.clan_avatar, `Medium`),
    c = a.name || ``;
  return (0, Z.jsxs)(`div`, {
    className: I(d, n),
    children: [
      (0, Z.jsx)(`img`, { className: I(i), src: s, alt: c }),
      (0, Z.jsx)(`span`, { className: p, children: c }),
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
