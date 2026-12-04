/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import { It as t, ct as n, dt as r } from "./chunk~01cfc309bf.js";
import {
  $ as i,
  Bs as a,
  Dn as o,
  G as s,
  K as c,
  cn as l,
  i as u,
  rt as d,
  u as f,
  ur as p,
  zs as m,
} from "./chunk~6b8ddcaac8.js";
import { A as h, st as g } from "./chunk~f57d770d64.js";
import { n as _, r as ee, s as te } from "./chunk~4eed35ad1f.js";
import { a as v, i as y } from "./chunk~f4c928a27a.js";
import { c as ne } from "./chunk~7b4b9eb713.js";
import { f as re } from "./chunk~618fb52a90.js";
import { r as ie } from "./chunk~e70aabe4d7.js";
import { n as ae } from "./chunk~710e3cfd2f.js";
import {
  Bb as b,
  Gc as x,
  Qi as oe,
  Rc as S,
  Wc as se,
  ca as ce,
  cb as C,
  ix as le,
  jl as ue,
  kv as de,
  pb as fe,
  qr as w,
  sx as T,
  ua as pe,
  ux as E,
  wv as me,
} from "./main.js";
var D = e(t(), 1);
function O(e, t) {
  return !t || t.startsWith(`https://`) || t.startsWith(`http://`)
    ? t
    : `${T.CLAN_CDN_ASSET_URL}images/clan/${e}/${t}`;
}
var k = `poster`,
  he = `${k}.avif`,
  ge = /^([0-9a-f]{32})(?:_2x)?\.[a-z0-9.]+$/i;
function _e(e) {
  let t = e.video_webm_src || e.video_mp4_src;
  if (!t || e.image?.includes(`.${k}.`)) return e.image;
  let n = ge.exec(t);
  return n ? `${n[1]}.${he}` : e.image;
}
function ve(e, t) {
  return !e?.creator_clan_id || !e.appids
    ? null
    : {
        clanAccountID: e.creator_clan_id,
        strEventGID: ``,
        strName: e.name ?? ``,
        strCapsuleURL: e.avatar_url_full_size || void 0,
        strSaleURL: a(e, t === `creator` ? null : t),
        eCreatorRole: t,
        rgCreatorAppIDs: e.appids,
      };
}
function ye(e) {
  if (!e?.clan_accountid || !e.clan_event_gid) return null;
  let t = e.cross_promo;
  return {
    clanAccountID: e.clan_accountid,
    strEventGID: e.clan_event_gid,
    strName: e.event_name ?? ``,
    rtEndTime: e.rtime32_end_time || void 0,
    strSummary: e.summary || void 0,
    strCapsuleURL: M(e),
    strSaleURL: e.store_path ? T.STORE_BASE_URL + e.store_path : void 0,
    strBackgroundURL: O(e.clan_accountid, t?.background_image),
    strScrimColor: t?.scrim_color || void 0,
    strLogoURL: j(e.clan_accountid, t?.logo?.image),
    eDesktopLayout: t?.desktop_layout === `logo_top` ? `logo_top` : void 0,
  };
}
function A(e, t) {
  let n = ie(e ?? void 0, `capsule`, t);
  if (!e) return;
  let r = e.clanSteamID.GetAccountID();
  return {
    clanAccountID: r,
    strEventGID: e.GID ?? ``,
    strName: e.GetNameWithFallback(t) ?? ``,
    rtEndTime: e.endTime || void 0,
    strSummary: e.GetSummaryWithFallback(t) || void 0,
    strCapsuleURL: n,
    strSaleURL: ne(e) ?? void 0,
    strBackgroundURL: O(
      r,
      e.jsondata.sale_cross_promo_carousel_background?.image,
    ),
    strScrimColor: e.jsondata.sale_cross_promo_scrim_color || void 0,
    strLogoURL: i(e, t),
    eDesktopLayout:
      e.jsondata.sale_cross_promo_desktop_layout === `logo_top`
        ? `logo_top`
        : void 0,
  };
}
function j(e, t) {
  if (t) return t.startsWith(`http`) ? t : g.GenerateURLFromHashAndExt(e, t);
}
function M(e) {
  let t = e.capsule_image?.image;
  if (t && e.clan_accountid)
    return e.capsule_image?.from_body
      ? g.ReplacementTokenToClanImageURL(t)
      : j(e.clan_accountid, t);
}
function N(e) {
  return (e ?? []).slice(0, 48).map((e) => ({ appid: e }));
}
function P(e) {
  return s(e) ? (d(e)[0]?.capsules ?? []).flatMap((e) => p(e) ?? []) : [];
}
function be(e, t) {
  let r = me(),
    i = n({
      queries: e.map((e) => {
        let n = s(e),
          r = m(n);
        return t ? { ...r, enabled: !1 } : r;
      }),
    }),
    a = e.map(P),
    o = n({
      queries: a.flat().map((e) => {
        let n = de(r, e);
        return t ? { ...n, enabled: !1 } : n;
      }),
    }),
    l = 0;
  return e.map((e, t) => {
    let n = a[t].length,
      r = o.slice(l, l + n);
    l += n;
    let u = s(e);
    if (!u) return { data: void 0, bPending: !1 };
    let d = i[t];
    if (d.isPending || r.some((e) => e.isPending))
      return { data: void 0, bPending: !0 };
    let f = c(
      u,
      r.map((e) => e.data),
    );
    return { data: ve(d.data, f), bPending: !1 };
  });
}
var F = `Es-UANTRhdg-`,
  xe = `dv9UZEOxkuA-`,
  Se = `DsfJ3U7A71o-`,
  Ce = `CUTWfXkiCwY-`,
  we = `KiJVH4vp4eM-`,
  Te = `YJT5S54fzP0-`,
  Ee = `KNEaTOnJJWw-`,
  De = `KoPPnD8UeHY-`,
  Oe = `P-rHowg9bhA-`,
  I = `FsYxDNcAXaI-`,
  ke = `cSFkUHyVW24-`,
  Ae = `oztjxXYIBAk-`,
  L = `yT92BfNEvpw-`,
  je = `_6jMisrq5Zfo-`,
  Me = `XBv92QzB8Xc-`,
  Ne = `_6iUHDist0Jc-`,
  R = `gxh8RxFKhr8-`,
  Pe = `tYvCiFSJDdI-`,
  Fe = `xKMeNFV4-6I-`,
  Ie = `AZSEWyNPfhc-`,
  Le = `gZNFN-cKUHw-`,
  Re = `VCRuNjWNqVc-`,
  ze = `AmB85SkEC3Q-`,
  Be = `P5j4maR0i14-`,
  Ve = `onuExqD0nzM-`,
  He = `LZEiK-08jms-`,
  Ue = `P1C9O-r-7FI-`,
  z = r(),
  B = D.createContext(!1),
  We = D.createContext(void 0),
  Ge = D.createContext(!1),
  V = D.createContext(null);
function H(e, t, n) {
  let { bShowSeeMoreHint: r, panelProps: i } = ee(n ? e : void 0, `X`),
    a = D.useContext(V),
    o = !!a && n && !!e;
  return (
    D.useEffect(() => {
      if (o && a) return (a({ strLabel: t, bShown: r }), () => a(null));
    }, [o, a, t, r]),
    { bShowSeeMoreHint: r, panelProps: i, bHintInHeading: o }
  );
}
var Ke = { logo_left: qe, logo_top: Je, event_capsule: U };
function qe(e) {
  let {
      promotedSaleEvent: t,
      children: n,
      nItemsToFeature: r,
      section: i,
      bInGamepadUI: a,
    } = e,
    o = t?.strSaleURL,
    s = $(i),
    { bShowSeeMoreHint: c, panelProps: l, bHintInHeading: u } = H(o, s, a);
  return (0, z.jsxs)(X, {
    ...e,
    className: Ce,
    panelProps: l,
    children: [
      (0, z.jsx)(Z, { promotedSaleEvent: t }),
      (0, z.jsxs)(`div`, {
        className: De,
        children: [
          (0, z.jsx)(Q, { promotedSaleEvent: t }),
          (0, z.jsx)(Y, {
            nItemsToFeature: r,
            strSaleURL: o,
            strExploreLabel: s,
            exploreHint: a && o ? { bShown: c, bInHeading: u } : void 0,
            children: n,
          }),
        ],
      }),
    ],
  });
}
function Je(e) {
  let {
      promotedSaleEvent: t,
      children: n,
      nItemsToFeature: r,
      section: i,
      bInGamepadUI: a,
    } = e,
    o = t?.strSaleURL,
    s = $(i),
    { bShowSeeMoreHint: c, panelProps: l, bHintInHeading: u } = H(o, s, a);
  return (0, z.jsxs)(X, {
    ...e,
    className: we,
    panelProps: l,
    children: [
      (0, z.jsx)(Z, { promotedSaleEvent: t }),
      (0, z.jsxs)(`div`, {
        className: Oe,
        children: [
          (0, z.jsx)(Q, { promotedSaleEvent: t }),
          (0, z.jsx)(Y, {
            nItemsToFeature: r,
            strSaleURL: o,
            strExploreLabel: s,
            exploreHint: a && o ? { bShown: c, bInHeading: u } : void 0,
            children: n,
          }),
        ],
      }),
    ],
  });
}
function U(e) {
  let {
      promotedSaleEvent: t,
      children: n,
      nItemsToFeature: r,
      bInGamepadUI: i,
      section: a,
    } = e,
    o = t?.eCreatorRole ? J(t.eCreatorRole) : $(a),
    {
      bShowSeeMoreHint: s,
      panelProps: c,
      bHintInHeading: l,
    } = H(t?.strSaleURL, o, i);
  return (0, z.jsx)(X, {
    ...e,
    className: I,
    "flow-children": `row`,
    panelProps: { ...c, navEntryPreferPosition: ue.PREFERRED_CHILD },
    children: (0, z.jsx)(W, {
      saleEvent: t,
      bShowExploreHint: s,
      strCreatorSubtitle: a.default_subtitle ? C(a.default_subtitle) : void 0,
      bExploreHintInHeading: l,
      strExploreLabel: $(a),
      children: (0, z.jsx)(Y, {
        nItemsToFeature: r,
        eCreatorRole: t?.eCreatorRole,
        children: (0, z.jsx)(x, { preferredFocus: !0, children: n }),
      }),
    }),
  });
}
function Ye(e) {
  let { event: t, language: n, strSaleURL: r } = e,
    i = A(t, n);
  if (!i) return null;
  let a = r ? { ...i, strSaleURL: r } : i;
  return a.strSaleURL
    ? (0, z.jsx)(x, {
        className: S(F, I, ke),
        "flow-children": `row`,
        children: (0, z.jsx)(W, { saleEvent: a, bExploreButtonBelow: !0 }),
      })
    : null;
}
function W(e) {
  let {
      saleEvent: t,
      bExploreButtonBelow: n,
      bShowExploreHint: r,
      bExploreHintInHeading: i,
      children: a,
    } = e,
    o = t?.strSaleURL,
    s = t?.eCreatorRole,
    c = s || !e.strExploreLabel ? J(s) : e.strExploreLabel,
    l = t?.strCapsuleURL,
    d = t?.strSummary,
    f = pe(),
    p = le(),
    m = p && r !== void 0,
    h = D.useContext(We),
    g = t?.rtEndTime
      ? oe(t.rtEndTime, {
          weekday: void 0,
          year: void 0,
          month: `short`,
          day: `numeric`,
          timeZone: f,
        })
      : void 0;
  return (0, z.jsxs)(z.Fragment, {
    children: [
      (0, z.jsxs)(`div`, {
        className: xe,
        children: [
          l &&
            !s &&
            (0, z.jsx)(`div`, {
              className: `qbRGxo4aWcc-`,
              style: { backgroundImage: `url(${l})` },
            }),
          l &&
            (0, z.jsx)(`div`, {
              className: S(`HgvxVtFlDis-`, s && `Lp2CuPiW8Lo-`),
              style: { backgroundImage: `url(${l})` },
            }),
          s &&
            (0, z.jsx)(Ze, { rgAppIDs: t?.rgCreatorAppIDs, strAvatarURL: l }),
        ],
      }),
      (0, z.jsxs)(`div`, {
        className: L,
        children: [
          s &&
            l &&
            (0, z.jsx)(u, {
              url: o,
              className: `X4LW9zxgdTo-`,
              bFocusable: !1,
              children: (0, z.jsx)(`img`, { src: l, alt: `` }),
            }),
          s &&
            t &&
            (0, z.jsxs)(`div`, {
              className: `_6jMisrq5Zfo-`,
              children: [
                (0, z.jsx)(`div`, {
                  className: `XBv92QzB8Xc-`,
                  children: q(t),
                }),
                e.strCreatorSubtitle &&
                  (0, z.jsx)(`div`, {
                    className: `_6iUHDist0Jc-`,
                    children: e.strCreatorSubtitle,
                  }),
              ],
            }),
          !s &&
            (0, z.jsxs)(`div`, {
              className: `_6jMisrq5Zfo-`,
              children: [
                (0, z.jsx)(`div`, {
                  className: `XBv92QzB8Xc-`,
                  children: (0, z.jsx)(u, {
                    url: o,
                    className: `NjUCqxvhkHk-`,
                    bFocusable: !1,
                    children: t?.strName,
                  }),
                }),
                h === void 0
                  ? g &&
                    (0, z.jsx)(`div`, {
                      className: `_6iUHDist0Jc-`,
                      children: C(`#Sale_CrossPromoSale_NowThrough`, g),
                    })
                  : h &&
                    (0, z.jsx)(`div`, {
                      className: `_6iUHDist0Jc-`,
                      children: h,
                    }),
              ],
            }),
          o &&
            !n &&
            !m &&
            (0, z.jsx)(u, {
              url: o,
              className: S(`_6O6T0vupYYc-`, `DuNM8zA4oz0-`),
              fnCanTakeFocus: w,
              children: c,
            }),
          o && m && !i && (0, z.jsx)(_, { label: c, shown: !!r, button: `X` }),
        ],
      }),
      (0, z.jsxs)(`div`, {
        className: S(R, s && `ZONqp3dzTMI-`),
        children: [
          l &&
            (0, z.jsxs)(u, {
              url: o,
              className: S(`oztjxXYIBAk-`, s && `CDF-2WDX3lg-`),
              bFocusable: !!p,
              children: [
                (0, z.jsx)(`img`, { src: l, alt: `` }),
                d &&
                  (0, z.jsx)(`div`, {
                    className: `_7CUHH8Trg28-`,
                    children: (0, z.jsx)(`div`, {
                      className: `ZMGnYjKDOEI-`,
                      children: d,
                    }),
                  }),
              ],
            }),
          a,
        ],
      }),
      o &&
        !m &&
        (0, z.jsx)(`div`, {
          className: S(`T1fHkhyvNkM-`, n && `SAqjQ-F71kA-`),
          children: (0, z.jsx)(u, {
            url: o,
            className: `_6O6T0vupYYc-`,
            fnCanTakeFocus: w,
            children: c,
          }),
        }),
    ],
  });
}
var G = 60,
  Xe = 4;
function Ze(e) {
  let { rgAppIDs: t, strAvatarURL: n } = e,
    r = D.useMemo(() => N(t), [t]),
    i = f(r, !1),
    a = D.useMemo(() => {
      let e = (i ?? []).slice(0, 24);
      return e.length < Xe
        ? []
        : Array.from({ length: G }, (t, n) => e[n % e.length]);
    }, [i]);
  return a.length
    ? (0, z.jsxs)(`div`, {
        className: Ie,
        "aria-hidden": !0,
        children: [
          n &&
            (0, z.jsx)(`div`, {
              className: `ODb7GVMZzG8-`,
              style: { backgroundImage: `url(${n})` },
            }),
          (0, z.jsx)(`div`, {
            className: Le,
            children: a.map((e, t) => (0, z.jsx)(Qe, { id: e }, t)),
          }),
        ],
      })
    : null;
}
function Qe(e) {
  let t = se(e.id, `header`);
  return t
    ? (0, z.jsx)(`img`, { src: t, alt: ``, loading: `lazy` })
    : (0, z.jsx)(`div`, {});
}
function $e(e) {
  let { children: t, nItemsToFeature: n } = e;
  return (0, z.jsxs)(X, {
    ...e,
    className: I,
    children: [
      (0, z.jsx)(y, {
        className: L,
        children: (0, z.jsxs)(`div`, {
          className: je,
          children: [
            (0, z.jsx)(`div`, { className: S(Me, v), children: `\xA0` }),
            (0, z.jsx)(`div`, { className: S(Ne, v), children: `\xA0` }),
          ],
        }),
      }),
      (0, z.jsxs)(`div`, {
        className: R,
        children: [
          (0, z.jsx)(y, {
            className: Ae,
            children: (0, z.jsx)(`div`, { className: S(v, Pe) }),
          }),
          (0, z.jsx)(Y, { nItemsToFeature: n, children: t }),
        ],
      }),
    ],
  });
}
var K = {
  strSignedIn: `#Sale_CrossPromoSale_RecommendedFromEvent`,
  strSignedOut: `#Sale_CrossPromoSale_RecommendedFromEvent_notloggedin`,
};
function et(e) {
  let t = e[0];
  if (t?.eCreatorRole && e.every((e) => !!e?.eCreatorRole))
    return e.length > 1
      ? C(
          `#Sale_CrossPromoCreator_Heading_${E.logged_in ? `Recommended_` : ``}Several`,
        )
      : (0, z.jsx)(`div`, { children: q(t) });
}
function q(e) {
  let t = E.logged_in ? `Recommended_` : ``,
    n = e.strSaleURL
      ? (0, z.jsx)(u, {
          url: e.strSaleURL,
          className: Fe,
          bFocusable: !1,
          children: e.strName,
        })
      : e.strName;
  return fe(`#Sale_CrossPromoCreator_Heading_${t}${e.eCreatorRole}`, n);
}
function J(e) {
  return C(
    e
      ? `#Sale_CrossPromoCreator_Visit_${e}`
      : `#Sale_CrossPromoSale_ExploreEvent`,
  );
}
function Y(e) {
  let {
      children: t,
      nItemsToFeature: n,
      strSaleURL: r,
      eCreatorRole: i,
      exploreHint: a,
    } = e,
    o = !!r && !a,
    s = D.useContext(B),
    c = !i && !s,
    l = i || !e.strExploreLabel ? J(i) : e.strExploreLabel,
    d = E.logged_in
      ? b.Localize(K.strSignedIn)
      : b.LocalizePlural(K.strSignedOut, n ?? 0);
  return (0, z.jsxs)(`div`, {
    className: Ee,
    children: [
      (c || o || (a && !a.bInHeading)) &&
        (0, z.jsxs)(`div`, {
          className: `ypQ9RrTsvmE-`,
          children: [
            c && (0, z.jsx)(`div`, { className: `aMHZOpwLiBw-`, children: d }),
            o &&
              (0, z.jsx)(u, {
                url: r,
                className: S(`_6O6T0vupYYc-`, `DuNM8zA4oz0-`),
                fnCanTakeFocus: w,
                children: l,
              }),
            a &&
              !a.bInHeading &&
              (0, z.jsx)(`div`, {
                className: `Ri7uYDYJ-bo-`,
                children: (0, z.jsx)(_, {
                  label: l,
                  shown: a.bShown,
                  button: `X`,
                }),
              }),
          ],
        }),
      t,
      o &&
        (0, z.jsx)(`div`, {
          className: `T1fHkhyvNkM-`,
          children: (0, z.jsx)(u, {
            url: r,
            className: `_6O6T0vupYYc-`,
            fnCanTakeFocus: w,
            children: l,
          }),
        }),
    ],
  });
}
function X(e) {
  let {
    section: t,
    bInGamepadUI: n,
    placeholderHeight: r,
    className: i,
    "flow-children": a,
    panelProps: s,
    children: c,
  } = e;
  return (0, z.jsx)(ae, {
    placeholderHeight: r,
    className: S({
      [o]: !0,
      [l]: h(t),
      [re]: !0,
      SaleSectionForCustomCSS: !0,
      [F]: !0,
      [i]: !0,
    }),
    rootMargin: te,
    holdGamepadFocus: n,
    "flow-children": a,
    ...s,
    children: c,
  });
}
function Z(e) {
  let { promotedSaleEvent: t } = e;
  if (!t) return null;
  let { strBackgroundURL: n, strScrimColor: r } = t,
    i = n ? { backgroundImage: `url(${n})` } : void 0;
  return (0, z.jsxs)(`div`, {
    className: S(Se, r && `Q2Etnziq-Ow-`),
    style: r ? { backgroundColor: r } : void 0,
    children: [
      i && (0, z.jsx)(`div`, { className: `hcF0Za7ucCA-`, style: i }),
      i && (0, z.jsx)(`div`, { className: `Rya5E4ml32o-`, style: i }),
    ],
  });
}
function Q(e) {
  let { promotedSaleEvent: t } = e;
  return t?.strLogoURL
    ? (0, z.jsx)(u, {
        url: t.strSaleURL,
        className: Te,
        bFocusable: !1,
        children: (0, z.jsx)(`img`, { src: t.strLogoURL, alt: t.strName }),
      })
    : null;
}
var tt = [1e3, 500, 250, 100, 50, 20];
function $(e) {
  let t = e.sale_page_cross_promo_sales?.[0]?.total_items ?? 0,
    n = tt.find((e) => t >= e);
  return n
    ? C(`#Sale_CrossPromoSale_ExploreItems`, ce(n))
    : C(`#Sale_CrossPromoSale_ExploreEvent`);
}
export {
  A as _,
  Ye as a,
  Ke as c,
  Ue as d,
  Re as f,
  ye as g,
  be as h,
  U as i,
  ze as l,
  Be as m,
  B as n,
  $e as o,
  Ve as p,
  Ge as r,
  et as s,
  V as t,
  He as u,
  O as v,
  _e as y,
};
