/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import { It as t, dt as n, l as r } from "./chunk~01cfc309bf.js";
import {
  C as i,
  H as a,
  Hn as o,
  In as s,
  Ko as c,
  Pn as l,
  Tn as u,
  Vn as d,
  bo as f,
  br as p,
  fn as m,
  gn as h,
  gr as g,
  hn as _,
  i as v,
  m as y,
  mn as b,
  nn as x,
  on as S,
  os as C,
  pn as w,
  r as T,
  xn as E,
  yn as D,
} from "./chunk~6b8ddcaac8.js";
import {
  A as O,
  C as k,
  D as ee,
  E as te,
  F as ne,
  at as re,
  c as ie,
  k as A,
  s as j,
} from "./chunk~f57d770d64.js";
import { o as ae } from "./chunk~961c06e93e.js";
import {
  m as oe,
  n as se,
  p as ce,
  r as le,
  s as ue,
  u as de,
} from "./chunk~4eed35ad1f.js";
import { r as fe } from "./chunk~5adf866415.js";
import { i as M } from "./chunk~2f085f1384.js";
import { n as pe, t as N } from "./chunk~f4c928a27a.js";
import { t as me } from "./chunk~eefd71512b.js";
import { t as P } from "./chunk~4e9767668d.js";
import { O as he, n as ge, t as _e } from "./chunk~2f8c67b4de.js";
import { f as ve } from "./chunk~618fb52a90.js";
import { r as F } from "./chunk~21cdc464a1.js";
import { n as ye } from "./chunk~710e3cfd2f.js";
import { n as be, r as xe } from "./chunk~3ea79bd96d.js";
import { l as Se, m as Ce } from "./chunk~3720b337f3.js";
import {
  Al as we,
  Cn as Te,
  Eb as I,
  Fl as Ee,
  Fr as De,
  Gl as Oe,
  Gr as ke,
  Lx as L,
  Qc as R,
  Sx as z,
  al as Ae,
  bt as je,
  kx as Me,
  ly as Ne,
  oS as Pe,
  sn as Fe,
  tC as Ie,
  xb as Le,
  xy as Re,
  yx as ze,
} from "./main.js";
var B = e(t()),
  V = n();
function Be(e, t) {
  return e == null || e == null || !We(t)
    ? !0
    : t.reverse_show_on_tabs
      ? !(!t.show_on_tabs || t.show_on_tabs.includes(e))
      : !!(t.show_on_tabs && t.show_on_tabs.includes(e));
}
function Ve(e) {
  return e.template_tab_id ?? e.unique_id;
}
function He(e) {
  return H(e, `[Feature] Adult Only Sexual Content`);
}
function Ue(e) {
  return H(e, `[Feature] Coming Soon`);
}
function H(e, t) {
  if (e?.sale_tag_filter?.clauses?.length == 1) {
    let n = e.sale_tag_filter.clauses[0];
    return (
      n.type === `Must have` && n.or_tags.length === 1 && n.or_tags[0] === t
    );
  }
  return !1;
}
function We(e) {
  return !!(
    e.show_on_tabs &&
    e.show_on_tabs.length > 0 &&
    !e.diable_tab_id_filtering
  );
}
function Ge(e, t) {
  return e.show_deck_compability_details ||
    e.display_hw_compatibility_details == 1 ||
    t?.BFilterRequiresSteamDeckVerifiedOrPlayable()
    ? 1
    : e.display_hw_compatibility_details == 4 ||
        t?.BFilterRequiresSteamFrameVerifiedOrPlayable()
      ? 4
      : e.display_hw_compatibility_details == 3 ||
          t?.BFilterRequiresSteamMachineVerifiedOrPlayable()
        ? 3
        : 0;
}
function U(e, t, n) {
  let r = n,
    i = 0;
  for (i = 0; i < t; i++) {
    let t = e[i % e.length];
    if (r < t) break;
    r -= t;
  }
  return i;
}
function Ke(e, t) {
  if (t === void 0 || !e.capsule_layout_by_item_count) return e;
  let n = e.capsule_layout_by_item_count.find(
    (e) => e.max_items === void 0 || t <= e.max_items,
  );
  return n
    ? {
        ...e,
        capsules_per_row_array: n.capsules_per_row_array,
        carousel_rows: n.carousel_rows,
      }
    : e;
}
function W(e, t) {
  if (A(e)) return 0;
  let n = te(e);
  return n <= 0 ? 0 : n + t;
}
function qe(e, t, n, r, i) {
  let a =
    `section_` +
    r +
    `_` +
    e.GID +
    (i || 0) +
    Fe(t.unique_id ? t.unique_id.toString() : JSON.stringify(t)).toString();
  return (
    n &&
      e.rtime32_last_local_modification &&
      (a += `_` + e.rtime32_last_local_modification),
    a
  );
}
function Je(e) {
  let { id: t, type: n } = e,
    r = p({ id: t, type: n }),
    { data: i } = Ne(r);
  return (0, V.jsx)(`div`, {
    className: C,
    children: (0, V.jsx)(N, {
      ...e,
      bShowReviewSummary: !0,
      bShowDemoButton: e.bShowDemoButton || i?.type == 1,
      bPreferDemoStorePage: e.bPreferDemoStorePage,
    }),
  });
}
var Ye = `SppL95yx9BU-`,
  Xe = `_7Na7-QNyAn4-`,
  Ze = `zdh0LkaHoKw-`,
  Qe = `vZlB-C6RUio-`;
function $e(e) {
  let {
      id: t,
      type: n,
      bShowDemoButton: r,
      bHidePrice: i,
      bHidePlatforms: a,
      bShowDeckCompatibilityDialog: o,
      eHardwareCompatibilityDisplay: s,
      bAutoFocus: c,
    } = e,
    l = p({ id: t, type: n }),
    { data: u } = Ne(l),
    { data: d } = Re(l),
    [f, m] = oe(o, s),
    h = u?.item_type == 0;
  return (0, V.jsx)(ce, {
    appid: h ? u.id : void 0,
    children: (0, V.jsxs)(Ae, {
      "flow-children": `grid`,
      navEntryPreferPosition: Oe.PREFERRED_CHILD,
      autoFocus: c,
      navKey: `purchase_only_` + u?.id,
      children: [
        `	`,
        (0, V.jsxs)(`div`, {
          className: Xe,
          children: [
            (0, V.jsx)(`div`, {
              className: void 0,
              children: (0, V.jsx)(`div`, { className: Ye, children: u?.name }),
            }),
            (0, V.jsxs)(`div`, {
              className: Qe,
              children: [
                !a &&
                  u?.type != 10 &&
                  (0, V.jsxs)(`div`, {
                    className: void 0,
                    children: [
                      (0, V.jsx)(g, { id: l }),
                      !!(f && u?.item_type == 0 && d) &&
                        (0, V.jsx)(Te, {
                          eDisplay: m,
                          storeItemPlatform: d,
                          className: void 0,
                        }),
                    ],
                  }),
                (0, V.jsx)(pe, {
                  id: l,
                  className: Ze,
                  bShowDemoButton: r,
                  bShowCartButton: !0,
                  bHidePrice: i,
                  bHideWishlistButton: !0,
                  bShowDeckCompatibilityDialog: o,
                  eHardwareCompatibilityDisplay: s,
                }),
              ],
            }),
          ],
        }),
      ],
    }),
  });
}
function G(e) {
  let { displayStyle: t, requestCompact: n, bNarrowScreen: r, ...i } = e,
    { type: a } = e,
    o = r ?? M(),
    s = ze();
  if (t === `purchaseonlydisplay`) return (0, V.jsx)($e, { ...i });
  if (s) return (0, V.jsx)(N, { ...i });
  if (n && !o) return (0, V.jsx)(Je, { ...i });
  if (a == `bundle` || a == `sub`) return (0, V.jsx)(N, { ...i });
  if (o && (t == `library` || t == `animated`))
    return (0, V.jsx)(N, { ...i, bShowReviewSummary: !0 });
  switch (t) {
    case `library`:
      return (0, V.jsx)(P, { ...i });
    case `animated`:
      return (0, V.jsx)(P, { ...i });
    default:
      return (0, V.jsx)(N, { ...i, bShowReviewSummary: !0 });
  }
}
function et(e, t, n = M()) {
  return !(e === `purchaseonlydisplay` || t || n);
}
var tt = `h4e3CZE5mfI-`,
  nt = `lJc7R9Bil2I-`,
  rt = `IS179RoYT1Q-`,
  it = `SZeormjSwYo-`,
  K = 258;
function q(e, t) {
  return Y(e, t).every((e) => e === 1);
}
function at(e) {
  let t = !1,
    n = O(e);
  return (
    n && (t = [`dlc`, `dlc_onsale`, `dlc_music_onsale`].includes(n)),
    !!(t || e.show_parent_app)
  );
}
function J(e, t) {
  if (A(e)) return 0;
  let n = te(e);
  return n <= 0 ? 0 : n + t;
}
function Y(e, t) {
  return !e || e.enable_faceted_browsing
    ? [1]
    : e.capsules_per_row_array
      ? t
        ? e.capsules_per_row_array.map((t, n) => {
            let r =
              e.capsule_style_per_row_array &&
              e.capsule_style_per_row_array?.length > n
                ? e.capsule_style_per_row_array[n]
                : `grid`;
            return Pe(t, 1, r == `tall` ? 4 : 3);
          })
        : e.capsules_per_row_array
      : e.adaptive_capsules_per_row
        ? t
          ? [2, 3]
          : [2, 3, 4, 3]
        : [Pe(e.capsules_per_row || 1, 1, t ? 3 : 5) || 1];
}
function ot(e, t, n) {
  let r = Y(e, n),
    i = A(e) ? ee(e) : J(e, t),
    a = 0;
  for (let e = 0; e < i; e++) a += r[e % r.length];
  return a;
}
function X(e, t) {
  return e.capsule_style_per_row_array
    ? e.capsule_style_per_row_array
    : q(e, t)
      ? [`fullrow`]
      : [`grid`];
}
function st(e, t) {
  let { saleEvent: n, language: r, index: i, section: a } = t;
  return (0, V.jsx)(
    Ut,
    {
      link: e,
      language: r,
      clanAccountID: n.clanSteamID.GetAccountID(),
      strClassName: u,
    },
    a.unique_id + `_` + i,
  );
}
var ct = B.createContext(void 0);
function lt(e) {
  let t = B.useContext(ct)?.(e.capsule);
  return t === void 0 ? (0, V.jsx)(be, { ...e }) : t;
}
function ut(e, t) {
  let {
    capsuleStyle: n,
    index: r,
    section: i,
    saleEvent: a,
    rowElements: o,
  } = t;
  if (ae(e)) return null;
  let s = at(i),
    c = a.BUseSubscriptionLayout(),
    l = A(i) && !t.bIsSingleCapsule,
    u = Ge(i, t.activeTab),
    d = i.unique_id + `_` + r + `_` + e.type + `_` + e.id;
  if (n !== `fullrow`) {
    let a = R(l && `FolDBzXMW2I-`, l && n === `tall` && `E6LHQcm-39c-`);
    return (0, V.jsx)(
      `div`,
      {
        className: a,
        children: (0, V.jsx)(
          lt,
          {
            imageType: n === `tall` ? `library` : `header`,
            navKey: d,
            capsule: e,
            bShowParentApp: s,
            bUseSubscriptionLayout: c,
            bShowDemoButton:
              i.show_as_demos || t.activeTab?.BFilterRequiresFeatureDemo(),
            bPreferDemoStorePage: i.prefer_demo_store_page,
            bHidePrice: i.hide_prices,
            bHidePlatforms: o >= 5,
            index: r,
            bPreferAssetWithoutOverride: !!i.prefer_assets_without_overrides,
            eHardwareCompatibilityDisplay: u,
          },
          d,
        ),
      },
      d,
    );
  }
  {
    let n = i.single_item_style ? i.single_item_style : ne,
      a;
    (`overrideNavigation` in e &&
      (a = (t) => (
        e.overrideNavigation(t),
        t && (t.preventDefault(), t.stopPropagation()),
        !1
      )),
      M() && (n == `library` || n == `animated`) && (n = `bordered`));
    let o = R({
      [m]: !l && n == `bordered`,
      [b]: l && n == `bordered`,
      [w]: l && n == `animated`,
      [xe + r]: r === 0,
    });
    return (0, V.jsx)(
      `div`,
      {
        className: o,
        children: (0, V.jsx)(G, {
          id: e.id,
          type: e.type,
          displayStyle: n,
          bShowPurchaseOptionsButton: i.show_purchase_options,
          bUseSubscriptionLayout: c,
          bShowDemoButton:
            i.show_as_demos || t.activeTab?.BFilterRequiresFeatureDemo(),
          bPreferDemoStorePage: i.prefer_demo_store_page,
          bHidePrice: i.hide_prices,
          eHardwareCompatibilityDisplay: u,
          fnOnClickOverride: a,
          bPreferAssetWithoutOverride: !!i.prefer_assets_without_overrides,
        }),
      },
      d,
    );
  }
}
function dt(e, t, n, r, i, a, o, s, c, l) {
  let {
    RenderEvent: u,
    RenderEventSummary: d,
    RenderItemDef: f,
    RenderLoyaltyReward: p,
    RenderCuratorList: m,
  } = c || {};
  return e.section_type === `events` || e.section_type === `sale_events`
    ? i && d
      ? i.map((e) => ({ Render: (t) => d(e, t) }))
      : !r || !u
        ? []
        : r.filter((e) => !!e).map((e) => ({ Render: (t) => u(e, t) }))
    : e.section_type === `links` ||
        e.section_type === `title_image` ||
        O(e) === `sale_tabhub`
      ? (e.section_type === `title_image` &&
          e.title_image_selected === `title`) ||
        !n
        ? []
        : n.map((e) => ({ Render: (t) => st(e, t) }))
      : ie(e.section_type)
        ? t
          ? t
              .filter((e) => !ae(e))
              .map((e) => ({ Render: (t) => ut(e, t), bNoTallArt: l?.(e) }))
          : []
        : e.section_type === `itemdef`
          ? !a || !f
            ? []
            : a.map((e) => ({ Render: (t) => f(e, t) }))
          : e.section_type === `point_shop_smart`
            ? !o || !p
              ? []
              : o.map((e) => ({ Render: (t) => p(e, t) }))
            : e.section_type === `creator_list_of_lists`
              ? !s || !m
                ? []
                : s.map((e) => ({ Render: (t) => m(e, t) }))
              : [];
}
function Z(e, t) {
  return t[e % t.length];
}
function Q(e, t) {
  return e === `tall` ? t + 1 : t;
}
var ft = 3;
function pt(e, t, n, r, i, a, o, s, c, l) {
  let {
    nMaxCapsulesPerRow: u,
    bScreenIsWide: d,
    nShowAdditionalRows: f,
    bShowAsCarousel: p,
    bAutoAdvance: m,
    bHideIfTooFewItems: g,
    strCarouselKey: _,
    bPaginationPills: v,
    bDropShortLastCarouselPage: y,
  } = t;
  if (n.length === 0) return { content: null, bAdditionalContent: !1 };
  let b = n.length === 1,
    x = (e, t, n, r, i) => {
      let a = [];
      for (let o = t; o < n; o++) {
        let t = {
            capsuleStyle: i,
            index: o,
            rowElements: r,
            bIsSingleCapsule: b,
            ...s,
          },
          n = e[o].Render(t);
        n && a.push(n);
      }
      return a;
    },
    S = null,
    C = !1,
    w = b ? [1] : r,
    T = i,
    E = n.length;
  (v &&
  d &&
  E > 1 &&
  E <= Math.min(4, u) &&
  (E < w[0] || (E > w[0] && (!p || a > 1)))
    ? ((w = [E]), (T = [`grid`]))
    : v &&
      d &&
      p &&
      a > 1 &&
      E > w[0] &&
      E < mt(w, T, a, u, d) &&
      (w = Array.from({ length: a }, (e, t) => Math.floor((E + t) / a))),
    b && (u > 1 || T[0] == `tall`)
      ? (T = [`fullrow`])
      : v && n.length === 2 && T[0] === `tall` && (T = [`grid`]));
  let D = p && (a <= 1 || (!!v && !d)),
    O = Math.min(w[0], u);
  if (
    (D &&
      !c &&
      T.every((e) => e === `tall`) &&
      n.length > O &&
      n.some((e) => e.bNoTallArt) &&
      (n = gt(n, d ? O : void 0)),
    p && y)
  ) {
    let e = D ? O : mt(w, T, a, u, d);
    n = ht(n, e, !D);
  }
  if (D && n.length > O)
    S = (0, B.createElement)(
      F,
      {
        ...t,
        key: _,
        hideArrows: !d,
        visibleElements: O,
        className: R({
          SaleSectionCarousel: !0,
          SaleSectionCarouselPadding: !l,
          ItemCount_4: w[0] == 4,
          [rt]:
            t && t.section && t.section.section_type == `creator_list_of_lists`,
        }),
        useTestScrollbar: !0,
        bLazyRenderChildren: !0,
        bAutoAdvance: !!m,
        hidePips: c,
        padded: !l,
        screenIsWide: d,
        navKey: e,
        lazyRenderPlaceholderWidth: K,
      },
      x(n, 0, n.length, O, Z(0, T)),
    );
  else {
    let e = o(f),
      r = !0;
    if (p) ((e = a), (r = D));
    else if (f == 0 && e > 0) {
      let t = 0,
        r = 0;
      for (; t < e && r < n.length; t++) {
        let e = Math.min(w[t % w.length], u);
        r += e;
      }
      e = Math.max(2, t);
    }
    let i = [],
      s = [],
      l = 0;
    for (let t = 0; l < n.length; t++) {
      let a = Z(0, T);
      for (let t = 0; (e == 0 || t < e) && l < n.length; t++) {
        (t == 0 || d) && (a = Z(t, T));
        let e = Q(a, u),
          r = Math.min(w[t % w.length], e),
          i = Math.min(r, n.length - l);
        if (i < r && t === 0) {
          if (g) return { content: null, bAdditionalContent: !1 };
          r = Math.max(a === `tall` ? 3 : 2, i);
        }
        (s.push(
          (0, V.jsx)(
            $,
            { nMaxItems: r, nItems: i, children: x(n, l, l + i, r, a) },
            `Row_` + t,
          ),
        ),
          (l += i));
      }
      if (r || (l >= n.length && i.length === 0)) break;
      let o = i.length || void 0;
      (i.push(
        (0, V.jsx)(
          `div`,
          { className: h, children: (0, V.jsx)(je, { depth: o, children: s }) },
          `Page_${t}`,
        ),
      ),
        (s = []));
    }
    i.length == 0
      ? ((C = n.length > l),
        (S = (0, V.jsx)(Ae, {
          "flow-children": `grid`,
          focusable: !1,
          children: s,
        })))
      : (S = (0, B.createElement)(
          F,
          {
            ...t,
            key: _,
            hideArrows: !d,
            visibleElements: 1,
            className: `SaleSectionCarousel`,
            useTestScrollbar: !0,
            bLazyRenderChildren: !0,
            lazyRenderPlaceholderWidth: K,
            hidePips: c,
            screenIsWide: d,
          },
          i,
        ));
  }
  return { content: S, bAdditionalContent: C };
}
function mt(e, t, n, r, i) {
  let a = 0;
  for (let o = 0; o < n; o++) {
    let n = Z(i ? o : 0, t);
    a += Math.min(e[o % e.length], Q(n, r));
  }
  return a;
}
function ht(e, t, n) {
  if (e.length <= t) return e;
  let r = n ? t - 1 : Math.min(t - 2, ft),
    i = e.length % t;
  return i === 0 || i > r ? e : e.slice(0, e.length - i);
}
function gt(e, t) {
  let n = [];
  for (let t = 0; t < e.length; t++) {
    let r = e[t],
      i = r.bNoTallArt ? e[t + 1] : void 0;
    i
      ? (t++,
        n.push({
          column: {
            Render: (e) =>
              (0, V.jsxs)(
                `div`,
                {
                  className: o,
                  children: [
                    r.Render({ ...e, capsuleStyle: `grid` }),
                    i.Render({ ...e, capsuleStyle: `grid` }),
                  ],
                },
                `HalfColumn_` + e.index,
              ),
          },
          bHalf: !0,
        }))
      : n.push({ column: r, bHalf: !1 });
  }
  if (!t) return n.map((e) => e.column);
  let r = n.length > t ? n.length - (n.length % t) : n.length,
    i = [];
  for (let e = 0; e < r; e += t)
    i.push(
      ...n
        .slice(e, e + t)
        .sort((e, t) => Number(e.bHalf) - Number(t.bHalf))
        .map((e) => e.column),
    );
  return i;
}
function _t(e) {
  let {
    saleEvent: t,
    section: n,
    language: r,
    bInGamepadUI: i,
    activeTab: a,
  } = e;
  (n.carousel_rows || 0) > 1 &&
    (i && (n.carousel_rows = 1),
    (i ||
      (!j(n) &&
        n.capsules_per_row_array?.length &&
        n.capsules_per_row_array[0] >= (n.capsules?.length || 0))) &&
      (n.carousel_rows = 1));
  let o = dt(
    n,
    e.capsules,
    e.links,
    e.events,
    e.eventSummaries,
    e.itemdefs,
    e.rewards,
    e.curatorLists,
    e.renderers,
    e.fnBCapsuleHasNoTallArt,
  );
  if (o.length === 0) return { content: null, bAdditionalContent: !1 };
  let s = Y(n, i),
    c = X(n, i),
    l = ee(n),
    u = (e) => J(n, e),
    d = { section: n, saleEvent: t, language: r, activeTab: a },
    f = { ...e, strCarouselKey: y(a?.GetTagSelection()) };
  return pt(n.unique_id, f, o, s, c, l, u, d, i);
}
var $ = (e) => {
  let { nMaxItems: t, nItems: n } = e,
    r = t - n,
    i = r % 2 == 0 ? `repeat(${t}, 1fr)` : `0.5fr repeat(${t - 1}, 1fr) 0.5fr`,
    a = null,
    o = null;
  if (r > 0) {
    let e = Math.floor((r + 1) / 2);
    ((a = []), (o = []));
    for (let t = 0; t < e; t++)
      (a.push((0, V.jsx)(`div`, {}, `front_` + t)),
        o.push((0, V.jsx)(`div`, {}, `back_` + t)));
  }
  return (0, V.jsxs)(`div`, {
    className: R(
      he,
      s,
      `SaleSectionContainer`,
      `center_row_trgt`,
      `ItemCount_` + t,
    ),
    style: { gridTemplateColumns: t > 1 ? i : void 0 },
    children: [a, e.children, o],
  });
};
function vt(e) {
  let { section: t, nMaxCapsulesPerRow: n, bInGamepadUI: r } = e,
    i = Z(0, X(t, r)),
    a = Math.min(Y(t, r)[0], Q(i, n)),
    o = R(
      it,
      i === `tall` && `_9Xrgw1NkKg8-`,
      i === `fullrow` && `hbaqi-sk8nE-`,
    );
  return (0, V.jsx)($, {
    nMaxItems: a,
    nItems: a,
    children: Array.from({ length: a }, (e, t) =>
      (0, V.jsx)(`div`, { className: o }, t),
    ),
  });
}
function yt(e) {
  let {
      event: t,
      section: n,
      language: r,
      bInGamepadUI: i,
      placeholderHeight: a,
      nHiddenCapsules: o,
      personalizedCarousels: s,
      title: c,
      subtitle: u,
      children: f,
    } = e,
    [p, m] = B.useState(void 0),
    h = xt(t, n),
    g = i && !!h && !p,
    { bShowSeeMoreHint: v, panelProps: y } = le(g ? h : p, `X`);
  return (0, V.jsxs)(ye, {
    placeholderHeight: a,
    className: R({
      [l]: !0,
      [_]: A(n),
      [D]: n.disable_background,
      [ve]: !0,
      SaleSectionForCustomCSS: !0,
      [n.sale_section_classname || ``]: !!n.sale_section_classname,
      [void 0]: n.background_repeat == `coverBlur`,
    }),
    rootMargin: ue,
    holdGamepadFocus: i,
    ...y,
    children: [
      (0, V.jsx)(`div`, {
        className: R(_e, n.background_repeat == `coverBlur` ? ge : ``),
        style: x(n, t, i),
      }),
      (0, V.jsxs)(`div`, {
        className: d,
        children: [
          (0, V.jsx)(S, {
            section: n,
            event: t,
            language: r,
            nHiddenCapsules: o,
            personalizedCarousels: s,
            title: c,
            subtitle: u,
            bShowSeeMoreHint: v,
            bUseGamepadLinkHint: !0,
            eGamepadLinkHintButton: `X`,
            onLinkResolved: (e) => m(e ?? void 0),
          }),
          g
            ? (0, V.jsx)(se, {
                label: I(`#EventBrowse_AllEventsBtn`),
                shown: v,
                button: `X`,
              })
            : (0, V.jsx)(bt, { event: t, section: n }),
        ],
      }),
      f,
      (0, V.jsx)(T, { section: n }),
    ],
  });
}
function bt(e) {
  let t = xt(e.event, e.section);
  return t
    ? (0, V.jsx)(`div`, {
        className: E,
        children: (0, V.jsx)(De, {
          onClick: (e) => ke(e, t),
          children: I(`#EventBrowse_AllEventsBtn`),
        }),
      })
    : null;
}
function xt(e, t) {
  let n = B.useMemo(
    () =>
      t.section_type == `events`
        ? Me(`ch_newshub`, `application_config`)
        : void 0,
    [t.section_type],
  );
  if (t.hide_view_all_events_link) return;
  let r = null;
  if (t.section_type == `events`) {
    if (!n || !e.BUsesContentHubForItemSource() || !j(t)) return;
    r = L.STORE_BASE_URL + `news/` + n;
  } else
    t.section_type == `sale_events`
      ? (r = L.STORE_BASE_URL + `news/collection/sales/`)
      : t.section_type == `calendar` &&
        (r = L.STORE_BASE_URL + `personalcalendar`);
  return r ?? void 0;
}
function St(e) {
  let { saleEvent: t, section: n, bInGamepadUI: r } = e,
    i = {
      ...e,
      bShowAsCarousel: A(n),
      bAutoAdvance: !!n.carousel_auto_advance,
      bHideIfTooFewItems: !!n.hide_section_if_too_few_items,
      ...k(t.jsondata),
    },
    a = W(n, i.nShowAdditionalRows),
    o = U(Y(n, r), a, i.capsules?.length ?? 0);
  return (o < a && j(n) && (i.nShowAdditionalRows -= a - o), i);
}
var Ct = `NQebVMQULto-`;
function wt(e) {
  let {
      section: t,
      nRowsWithNext: n,
      nCapsules: r,
      rgRowSizes: i,
      bLoading: a,
      onShowMore: o,
    } = e,
    s = U(i, n, r) < n;
  return (0, V.jsx)(`div`, {
    className: R(Ct, `ShowContentsContainer`),
    children: a
      ? (0, V.jsx)(me, { size: `small`, string: I(`#Loading`) })
      : !s &&
        t.cap_section_content &&
        (0, V.jsx)(Ee, {
          onClick: o,
          className: R(`XQ46KRNpLMk-`, `ShowContentsButton`),
          children: I(`#Sale_ShowMore`),
        }),
  });
}
function Tt(e) {
  return Math.max(W(e, 0), 4);
}
var Et = {
  1: `salesmartdiscountreason-wishlist`,
  2: `salesmartdiscountreason-firsttimeonsale`,
  3: `salesmartdiscountreason-largestdiscount`,
  4: `salesmartdiscountreason-endingsoon`,
  5: `salesmartdiscountreason-newlyonsale`,
  6: `salesmartdiscountreason-wellreviewed`,
  7: `salesmartdiscountreason-topseller`,
  8: `salesmartdiscountreason-hotdeal`,
  9: `salesmartdiscountreason-deepdiscount`,
  10: `salesmartdiscountreason-popularinregion`,
  11: `salesmartdiscountreason-justupdated`,
};
function Dt(e, t, n = ``, r = 0) {
  if (e.enable_faceted_browsing && r > 0)
    return { feature: `salefacetbrowse` + n, depth: r };
  if (j(e) && e.section_type != `crosspromotesalepage`) {
    let r = O(e);
    if (r)
      switch (r) {
        case `wishlist`:
          return { feature: `salesmartwishlist` + n };
        case `wishlist_onsale`:
          return { feature: `salesmartwishlist_allsale` + n };
        case `interactive_recommender`:
          return { feature: `salesmartir` + n };
        case `interactive_recommender_onsale`:
          return { feature: `salesmartir_allsale` + n };
        case `ml_wishlist_recommender`:
          return { feature: `salesmartwr` + n };
        case `ml_playtime_recommender`:
          return { feature: `salesmartpr` + n };
        case `dlc`:
        case `dlc_onsale`:
        case `dlc_music_onsale`:
          return { feature: `salesmartdlc` + n };
        case `tag_recommender`:
          return { feature: `salesmarttagrec` + n };
        case `personalized_carousel`:
          return {
            feature: `salesmartpersonalizedcarousel` + n,
            depth: i(e, t).nSectionIndex,
          };
        case `discount_reason`: {
          let t = e.smart_section_discount_reason;
          return {
            feature: (t !== void 0 && Et[t]) || `salesmartdiscountreason`,
          };
        }
        case `tag`:
          return { feature: `autopopulatetag` + n };
        case `category`:
          return { feature: `autopopulatecategory` + n };
        default:
          return { feature: `salesmart` + r + n };
      }
  }
  switch (e.section_type) {
    case `sale_events`:
    case `events`:
      return { feature: `saleeventsection` + n };
    case `links`:
      return { feature: `salesectionlinks` + n };
    case `title_image`:
      return { feature: `salesectiontitle` + n };
    case `discoveryqueue`:
      return { feature: `discoveryqueue2022` + n };
    case `trailercarousel`:
      return { feature: `trailercarousel` + n };
    case `rewards`:
      return { feature: `rewardshelf` + n };
    case `event_description`:
    case `text_section`:
      return { feature: `salesectiontext` + n };
    case `event_schedule`:
      return { feature: `saleeventsched` + n };
    case `broadcast`:
      return { feature: `salesectionbroadcast` + n };
    case `dlc_for_you`:
      return { feature: `saledlcforyou` + n };
    case `calendar`:
      return { feature: `salecalendar` + n };
    case `itemdef`:
      return { feature: `saleitemdef` + n };
    case `crosspromotesalepage`:
      return { feature: `crosspromotesalepage` + n };
    case `vo_internal`:
      if (e.internal_section_data?.internal_type === `just_updated`)
        return { feature: Et[11] ?? `salesmartdiscountreason` };
  }
  return { feature: `salesection` + n };
}
var Ot = `partnereventaction/eventsummary`;
function kt(e) {
  let t = new URLSearchParams();
  return (
    t.set(`clan_account_id`, String(e.clanAccountID)),
    t.set(`event_gid`, e.strEventGID),
    t.set(`language`, String(e.eLanguage)),
    t.toString()
  );
}
var At = `partnereventaction/eventsummaries`;
function jt(e) {
  let t = new Map();
  for (let n of e) {
    let e = Mt(n);
    t.has(e) ||
      t.set(e, {
        clanAccountID: n.clanAccountID,
        strEventGID: n.strEventGID,
        bAnnouncementGID: n.bAnnouncementGID,
      });
  }
  return [...t.values()].sort(
    (e, t) =>
      e.strEventGID.length - t.strEventGID.length ||
      (e.strEventGID < t.strEventGID ? -1 : +(e.strEventGID > t.strEventGID)),
  );
}
function Mt(e) {
  return `${e.clanAccountID}:${e.strEventGID}${e.bAnnouncementGID ? `:a` : ``}`;
}
function Nt(e) {
  return jt(e).map(Mt).join(`,`);
}
function Pt(e) {
  let t = new URLSearchParams();
  return (
    t.set(`events`, Nt(e.rgEvents)),
    t.set(`language`, String(e.eLanguage)),
    t.toString()
  );
}
async function Ft(e) {
  let t = `${z.STORE_BASE_URL}${Ot}?${kt(e)}`,
    n = await fetch(t);
  if (!n.ok) throw Error(`${t} answered ${n.status}`);
  let r = await n.json();
  if (r?.success !== 1) throw Error(`${t} answered EResult ${r?.success}`);
  return r.summary ?? null;
}
async function It(e) {
  if (e.rgEvents.length === 0) return [];
  let t = `${z.STORE_BASE_URL}${At}?${Pt(e)}`,
    n = await fetch(t);
  if (!n.ok) throw Error(`${t} answered ${n.status}`);
  let r = await n.json();
  if (r?.success !== 1) throw Error(`${t} answered EResult ${r?.success}`);
  return r.summaries ?? [];
}
function Lt(e, t, n) {
  return [`PartnerEventSummary`, e, t, n];
}
function Rt(e, t) {
  return {
    queryKey: Lt(e.clanAccountID, e.strEventGID, e.eLanguage),
    queryFn: () => Ft(e),
    select: t,
    staleTime: 6e5,
  };
}
function zt(e) {
  return [`PartnerEventSummaries`, e.eLanguage, Nt(e.rgEvents)];
}
function Bt(e) {
  return { queryKey: zt(e), queryFn: () => It(e), staleTime: 3e5 };
}
function Vt(e) {
  let { event: t, section: n, rgSlides: r, onSlide: i, onNavIntent: o } = e,
    s = ze(),
    { bScreenIsWide: c } = de(n.section_type);
  return r.length === 0
    ? null
    : r.length === 1
      ? (0, V.jsx)(V.Fragment, { children: r[0] })
      : !c || s || !a(n)
        ? (0, V.jsx)(`div`, {
            className: Ce,
            children: r.map((e, t) =>
              (0, V.jsx)(Ht, { nSlide: t, onSlide: i, children: e }, t),
            ),
          })
        : (0, V.jsx)(`div`, {
            className: R(l, Se),
            children: (0, V.jsx)(F, {
              ...k(t.jsondata),
              visibleElements: 1,
              screenIsWide: !0,
              useTestScrollbar: !0,
              navKey: n.unique_id,
              onSlide: i,
              onNavIntent: o,
              children: r,
            }),
          });
}
function Ht(e) {
  let { nSlide: t, onSlide: n, children: r } = e,
    i = we({ onEnter: () => n?.(t) });
  return (0, V.jsx)(`div`, { ref: i, children: r });
}
function Ut(e) {
  let { language: t, link: n } = e,
    i = z.EREALM === Ie.k_ESteamRealmChina,
    [a, o, s] = r(() => [
      Le.GetWithFallback(n.localized_link_capsule, t),
      i ? n.sc_url : n.url,
      n.materialized_link_capsule,
    ]),
    l = a ? re.GenerateURLFromHashAndExt(e.clanAccountID, a) : void 0;
  return (0, V.jsx)(v, {
    url: o,
    className: e.strClassName,
    bSkipForcingStoreLink: !1,
    bOpenInline: !!n.open_in_place,
    children: (0, V.jsxs)(`div`, {
      className: R(f, e.link.url ? c : ``),
      children: [
        !!l && (0, V.jsx)(fe, { className: `_-4JZsb8K2FY-`, src: l }),
        !!s &&
          (0, V.jsx)(`img`, { className: `_-4JZsb8K2FY-`, src: s, alt: o }),
      ],
    }),
  });
}
export {
  Ke as C,
  Ue as D,
  He as E,
  Be as O,
  G as S,
  W as T,
  pt as _,
  Tt as a,
  nt as b,
  yt as c,
  ot as d,
  X as f,
  vt as g,
  _t as h,
  Dt as i,
  Ve as k,
  at as l,
  J as m,
  Bt as n,
  wt as o,
  Y as p,
  Rt as r,
  St as s,
  Vt as t,
  q as u,
  ct as v,
  qe as w,
  et as x,
  tt as y,
};
