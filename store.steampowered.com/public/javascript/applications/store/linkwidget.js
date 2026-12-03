/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import { It as t, dt as n, l as r } from "./chunk~01cfc309bf.js";
import {
  $o as i,
  $t as a,
  Dn as o,
  Fn as s,
  N as c,
  Pn as l,
  Yt as u,
  an as d,
  cn as f,
  fn as p,
  i as m,
  kn as h,
  ln as ee,
  lr as g,
  mn as _,
  on as v,
  po as y,
  pr as b,
  r as x,
  sn as S,
  vn as C,
  x as w,
  zo as T,
} from "./chunk~6b8ddcaac8.js";
import {
  A as E,
  D,
  I as te,
  O,
  c as ne,
  j as k,
  s as A,
  st as re,
  w as j,
} from "./chunk~f57d770d64.js";
import { o as M } from "./chunk~961c06e93e.js";
import {
  m as ie,
  n as ae,
  p as oe,
  r as se,
  s as ce,
  u as le,
} from "./chunk~4eed35ad1f.js";
import { r as ue } from "./chunk~5adf866415.js";
import { i as N } from "./chunk~2f085f1384.js";
import { n as de, t as P } from "./chunk~f4c928a27a.js";
import { t as fe } from "./chunk~eefd71512b.js";
import { i as pe } from "./chunk~e867464c75.js";
import { t as me } from "./chunk~4e9767668d.js";
import { O as he, n as ge, t as _e } from "./chunk~2f8c67b4de.js";
import { f as ve } from "./chunk~618fb52a90.js";
import { r as F } from "./chunk~21cdc464a1.js";
import { n as ye } from "./chunk~710e3cfd2f.js";
import { n as be, r as xe } from "./chunk~3ea79bd96d.js";
import { l as Se, m as Ce } from "./chunk~3720b337f3.js";
import {
  Gc as I,
  Jv as L,
  Pr as we,
  Rc as R,
  Wx as z,
  _t as Te,
  dn as Ee,
  ex as De,
  gl as Oe,
  jl as ke,
  nb as Ae,
  ox as B,
  oy as je,
  px as Me,
  rx as V,
  sb as H,
  wr as Ne,
  xl as Pe,
  xx as U,
} from "./main.js";
var W = e(t()),
  G = n();
function Fe(e, t) {
  return e == null || e == null || !ze(t)
    ? !0
    : t.reverse_show_on_tabs
      ? !(!t.show_on_tabs || t.show_on_tabs.includes(e))
      : !!(t.show_on_tabs && t.show_on_tabs.includes(e));
}
function Ie(e) {
  return e.template_tab_id ?? e.unique_id;
}
function Le(e) {
  return K(e, `[Feature] Adult Only Sexual Content`);
}
function Re(e) {
  return K(e, `[Feature] Coming Soon`);
}
function K(e, t) {
  if (e?.sale_tag_filter?.clauses?.length == 1) {
    let n = e.sale_tag_filter.clauses[0];
    return (
      n.type === `Must have` && n.or_tags.length === 1 && n.or_tags[0] === t
    );
  }
  return !1;
}
function ze(e) {
  return !!(
    e.show_on_tabs &&
    e.show_on_tabs.length > 0 &&
    !e.diable_tab_id_filtering
  );
}
function Be(e, t) {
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
function q(e, t, n) {
  let r = n,
    i = 0;
  for (i = 0; i < t; i++) {
    let t = e[i % e.length];
    if (r < t) break;
    r -= t;
  }
  return i;
}
function Ve(e, t) {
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
function J(e, t) {
  if (E(e)) return 0;
  let n = D(e);
  return n <= 0 ? 0 : n + t;
}
function He(e, t, n, r, i) {
  let a =
    `section_` +
    r +
    `_` +
    e.GID +
    (i || 0) +
    pe(t.unique_id ? t.unique_id.toString() : JSON.stringify(t)).toString();
  return (
    n &&
      e.rtime32_last_local_modification &&
      (a += `_` + e.rtime32_last_local_modification),
    a
  );
}
function Ue(e) {
  let { id: t, type: n } = e,
    r = b({ id: t, type: n }),
    { data: a } = L(r);
  return (0, G.jsx)(`div`, {
    className: i,
    children: (0, G.jsx)(P, {
      ...e,
      bShowReviewSummary: !0,
      bShowDemoButton: e.bShowDemoButton || a?.type == 1,
      bPreferDemoStorePage: e.bPreferDemoStorePage,
    }),
  });
}
var We = `SppL95yx9BU-`,
  Ge = `_7Na7-QNyAn4-`,
  Ke = `zdh0LkaHoKw-`,
  qe = `vZlB-C6RUio-`;
function Je(e) {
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
    l = b({ id: t, type: n }),
    { data: u } = L(l),
    { data: d } = je(l),
    [f, p] = ie(o, s),
    m = u?.item_type == 0;
  return (0, G.jsx)(oe, {
    appid: m ? u.id : void 0,
    children: (0, G.jsxs)(I, {
      "flow-children": `grid`,
      navEntryPreferPosition: ke.PREFERRED_CHILD,
      autoFocus: c,
      navKey: `purchase_only_` + u?.id,
      children: [
        `	`,
        (0, G.jsxs)(`div`, {
          className: Ge,
          children: [
            (0, G.jsx)(`div`, {
              className: void 0,
              children: (0, G.jsx)(`div`, { className: We, children: u?.name }),
            }),
            (0, G.jsxs)(`div`, {
              className: qe,
              children: [
                !a &&
                  u?.type != 10 &&
                  (0, G.jsxs)(`div`, {
                    className: void 0,
                    children: [
                      (0, G.jsx)(g, { id: l }),
                      !!(f && u?.item_type == 0 && d) &&
                        (0, G.jsx)(Ee, {
                          eDisplay: p,
                          storeItemPlatform: d,
                          className: void 0,
                        }),
                    ],
                  }),
                (0, G.jsx)(de, {
                  id: l,
                  className: Ke,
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
function Ye(e) {
  let { displayStyle: t, requestCompact: n, bNarrowScreen: r, ...i } = e,
    { type: a } = e,
    o = r ?? N(),
    s = V();
  if (t === `purchaseonlydisplay`) return (0, G.jsx)(Je, { ...i });
  if (s) return (0, G.jsx)(P, { ...i });
  if (n && !o) return (0, G.jsx)(Ue, { ...i });
  if (a == `bundle` || a == `sub`) return (0, G.jsx)(P, { ...i });
  if (o && (t == `library` || t == `animated`))
    return (0, G.jsx)(P, { ...i, bShowReviewSummary: !0 });
  switch (t) {
    case `library`:
      return (0, G.jsx)(me, { ...i });
    case `animated`:
      return (0, G.jsx)(me, { ...i });
    default:
      return (0, G.jsx)(P, { ...i, bShowReviewSummary: !0 });
  }
}
function Xe(e, t, n = N()) {
  return !(e === `purchaseonlydisplay` || t || n);
}
var Ze = `h4e3CZE5mfI-`,
  Qe = `lJc7R9Bil2I-`,
  $e = `IS179RoYT1Q-`,
  et = `SZeormjSwYo-`,
  tt = 258;
function nt(e, t) {
  return X(e, t).every((e) => e === 1);
}
function rt(e) {
  let t = !1,
    n = k(e);
  return (
    n && (t = [`dlc`, `dlc_onsale`, `dlc_music_onsale`].includes(n)),
    !!(t || e.show_parent_app)
  );
}
function Y(e, t) {
  if (E(e)) return 0;
  let n = D(e);
  return n <= 0 ? 0 : n + t;
}
function X(e, t) {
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
            return z(t, 1, r == `tall` ? 4 : 3);
          })
        : e.capsules_per_row_array
      : e.adaptive_capsules_per_row
        ? t
          ? [2, 3]
          : [2, 3, 4, 3]
        : [z(e.capsules_per_row || 1, 1, t ? 3 : 5) || 1];
}
function it(e, t, n) {
  let r = X(e, n),
    i = E(e) ? O(e) : Y(e, t),
    a = 0;
  for (let e = 0; e < i; e++) a += r[e % r.length];
  return a;
}
function Z(e, t) {
  return e.capsule_style_per_row_array
    ? e.capsule_style_per_row_array
    : nt(e, t)
      ? [`fullrow`]
      : [`grid`];
}
function at(e, t) {
  let { saleEvent: n, language: r, index: i, section: a } = t;
  return (0, G.jsx)(
    Vt,
    {
      link: e,
      language: r,
      clanAccountID: n.clanSteamID.GetAccountID(),
      strClassName: C,
    },
    a.unique_id + `_` + i,
  );
}
var ot = W.createContext(void 0);
function st(e) {
  let t = W.useContext(ot)?.(e.capsule);
  return t === void 0 ? (0, G.jsx)(be, { ...e }) : t;
}
function ct(e, t) {
  let {
    capsuleStyle: n,
    index: r,
    section: i,
    saleEvent: a,
    rowElements: o,
  } = t;
  if (M(e)) return null;
  let s = rt(i),
    c = a.BUseSubscriptionLayout(),
    l = E(i) && !t.bIsSingleCapsule,
    u = Be(i, t.activeTab),
    f = i.unique_id + `_` + r + `_` + e.type + `_` + e.id;
  if (n !== `fullrow`) {
    let a = R(l && `FolDBzXMW2I-`, l && n === `tall` && `E6LHQcm-39c-`);
    return (0, G.jsx)(
      `div`,
      {
        className: a,
        children: (0, G.jsx)(
          st,
          {
            imageType: n === `tall` ? `library` : `header`,
            navKey: f,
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
          f,
        ),
      },
      f,
    );
  }
  {
    let n = i.single_item_style ? i.single_item_style : te,
      a;
    (`overrideNavigation` in e &&
      (a = (t) => (
        e.overrideNavigation(t),
        t && (t.preventDefault(), t.stopPropagation()),
        !1
      )),
      N() && (n == `library` || n == `animated`) && (n = `bordered`));
    let o = R({
      [d]: !l && n == `bordered`,
      [S]: l && n == `bordered`,
      [v]: l && n == `animated`,
      [xe + r]: r === 0,
    });
    return (0, G.jsx)(
      `div`,
      {
        className: o,
        children: (0, G.jsx)(Ye, {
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
      f,
    );
  }
}
function lt(e, t, n, r, i, a, o, s, c, l) {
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
        k(e) === `sale_tabhub`
      ? (e.section_type === `title_image` &&
          e.title_image_selected === `title`) ||
        !n
        ? []
        : n.map((e) => ({ Render: (t) => at(e, t) }))
      : ne(e.section_type)
        ? t
          ? t
              .filter((e) => !M(e))
              .map((e) => ({ Render: (t) => ct(e, t), bNoTallArt: l?.(e) }))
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
function Q(e, t) {
  return t[e % t.length];
}
function $(e, t) {
  return e === `tall` ? t + 1 : t;
}
var ut = 3;
function dt(e, t, n, r, i, a, o, s, c, l) {
  let {
    nMaxCapsulesPerRow: u,
    bScreenIsWide: d,
    nShowAdditionalRows: f,
    bShowAsCarousel: p,
    bAutoAdvance: m,
    bHideIfTooFewItems: h,
    strCarouselKey: g,
    bPaginationPills: _,
    bDropShortLastCarouselPage: v,
  } = t;
  if (n.length === 0) return { content: null, bAdditionalContent: !1 };
  let y = n.length === 1,
    b = (e, t, n, r, i) => {
      let a = [];
      for (let o = t; o < n; o++) {
        let t = {
            capsuleStyle: i,
            index: o,
            rowElements: r,
            bIsSingleCapsule: y,
            ...s,
          },
          n = e[o].Render(t);
        n && a.push(n);
      }
      return a;
    },
    x = null,
    S = !1,
    C = y ? [1] : r,
    w = i,
    T = n.length;
  (_ &&
  d &&
  T > 1 &&
  T <= Math.min(4, u) &&
  (T < C[0] || (T > C[0] && (!p || a > 1)))
    ? ((C = [T]), (w = [`grid`]))
    : _ &&
      d &&
      p &&
      a > 1 &&
      T > C[0] &&
      T < ft(C, w, a, u, d) &&
      (C = Array.from({ length: a }, (e, t) => Math.floor((T + t) / a))),
    y && (u > 1 || w[0] == `tall`)
      ? (w = [`fullrow`])
      : _ && n.length === 2 && w[0] === `tall` && (w = [`grid`]));
  let E = p && (a <= 1 || (!!_ && !d)),
    D = Math.min(C[0], u);
  if (
    (E &&
      !c &&
      w.every((e) => e === `tall`) &&
      n.length > D &&
      n.some((e) => e.bNoTallArt) &&
      (n = mt(n, d ? D : void 0)),
    p && v)
  ) {
    let e = E ? D : ft(C, w, a, u, d);
    n = pt(n, e, !E);
  }
  if (E && n.length > D)
    x = (0, W.createElement)(
      F,
      {
        ...t,
        key: g,
        hideArrows: !d,
        visibleElements: D,
        className: R({
          SaleSectionCarousel: !0,
          SaleSectionCarouselPadding: !l,
          ItemCount_4: C[0] == 4,
          [$e]:
            t && t.section && t.section.section_type == `creator_list_of_lists`,
        }),
        useTestScrollbar: !0,
        bLazyRenderChildren: !0,
        bAutoAdvance: !!m,
        hidePips: c,
        padded: !l,
        screenIsWide: d,
        navKey: e,
        lazyRenderPlaceholderWidth: tt,
      },
      b(n, 0, n.length, D, Q(0, w)),
    );
  else {
    let e = o(f),
      r = !0;
    if (p) ((e = a), (r = E));
    else if (f == 0 && e > 0) {
      let t = 0,
        r = 0;
      for (; t < e && r < n.length; t++) {
        let e = Math.min(C[t % C.length], u);
        r += e;
      }
      e = Math.max(2, t);
    }
    let i = [],
      s = [],
      l = 0;
    for (let t = 0; l < n.length; t++) {
      let a = Q(0, w);
      for (let t = 0; (e == 0 || t < e) && l < n.length; t++) {
        (t == 0 || d) && (a = Q(t, w));
        let e = $(a, u),
          r = Math.min(C[t % C.length], e),
          i = Math.min(r, n.length - l);
        if (i < r && t === 0) {
          if (h) return { content: null, bAdditionalContent: !1 };
          r = Math.max(a === `tall` ? 3 : 2, i);
        }
        (s.push(
          (0, G.jsx)(
            gt,
            { nMaxItems: r, nItems: i, children: b(n, l, l + i, r, a) },
            `Row_` + t,
          ),
        ),
          (l += i));
      }
      if (r || (l >= n.length && i.length === 0)) break;
      let o = i.length || void 0;
      (i.push(
        (0, G.jsx)(
          `div`,
          {
            className: ee,
            children: (0, G.jsx)(Te, { depth: o, children: s }),
          },
          `Page_${t}`,
        ),
      ),
        (s = []));
    }
    i.length == 0
      ? ((S = n.length > l),
        (x = (0, G.jsx)(I, {
          "flow-children": `grid`,
          focusable: !1,
          children: s,
        })))
      : (x = (0, W.createElement)(
          F,
          {
            ...t,
            key: g,
            hideArrows: !d,
            visibleElements: 1,
            className: `SaleSectionCarousel`,
            useTestScrollbar: !0,
            bLazyRenderChildren: !0,
            lazyRenderPlaceholderWidth: tt,
            hidePips: c,
            screenIsWide: d,
          },
          i,
        ));
  }
  return { content: x, bAdditionalContent: S };
}
function ft(e, t, n, r, i) {
  let a = 0;
  for (let o = 0; o < n; o++) {
    let n = Q(i ? o : 0, t);
    a += Math.min(e[o % e.length], $(n, r));
  }
  return a;
}
function pt(e, t, n) {
  if (e.length <= t) return e;
  let r = n ? t - 1 : Math.min(t - 2, ut),
    i = e.length % t;
  return i === 0 || i > r ? e : e.slice(0, e.length - i);
}
function mt(e, t) {
  let n = [];
  for (let t = 0; t < e.length; t++) {
    let r = e[t],
      i = r.bNoTallArt ? e[t + 1] : void 0;
    i
      ? (t++,
        n.push({
          column: {
            Render: (e) =>
              (0, G.jsxs)(
                `div`,
                {
                  className: s,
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
function ht(e) {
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
      (!A(n) &&
        n.capsules_per_row_array?.length &&
        n.capsules_per_row_array[0] >= (n.capsules?.length || 0))) &&
      (n.carousel_rows = 1));
  let o = lt(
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
  let s = X(n, i),
    c = Z(n, i),
    l = O(n),
    u = (e) => Y(n, e),
    d = { section: n, saleEvent: t, language: r, activeTab: a },
    f = { ...e, strCarouselKey: w(a?.GetTagSelection()) };
  return dt(n.unique_id, f, o, s, c, l, u, d, i);
}
var gt = (e) => {
  let { nMaxItems: t, nItems: n } = e,
    r = t - n,
    i = r % 2 == 0 ? `repeat(${t}, 1fr)` : `0.5fr repeat(${t - 1}, 1fr) 0.5fr`,
    a = null,
    o = null;
  if (r > 0) {
    let e = Math.floor((r + 1) / 2);
    ((a = []), (o = []));
    for (let t = 0; t < e; t++)
      (a.push((0, G.jsx)(`div`, {}, `front_` + t)),
        o.push((0, G.jsx)(`div`, {}, `back_` + t)));
  }
  return (0, G.jsxs)(`div`, {
    className: R(
      he,
      h,
      `SaleSectionContainer`,
      `center_row_trgt`,
      `ItemCount_` + t,
    ),
    style: { gridTemplateColumns: t > 1 ? i : void 0 },
    children: [a, e.children, o],
  });
};
function _t(e) {
  let { section: t, nMaxCapsulesPerRow: n, bInGamepadUI: r } = e,
    i = Q(0, Z(t, r)),
    a = Math.min(X(t, r)[0], $(i, n)),
    o = R(
      et,
      i === `tall` && `_9Xrgw1NkKg8-`,
      i === `fullrow` && `hbaqi-sk8nE-`,
    );
  return (0, G.jsx)(gt, {
    nMaxItems: a,
    nItems: a,
    children: Array.from({ length: a }, (e, t) =>
      (0, G.jsx)(`div`, { className: o }, t),
    ),
  });
}
function vt(e) {
  let {
      event: t,
      section: n,
      language: r,
      bInGamepadUI: i,
      placeholderHeight: s,
      nHiddenCapsules: c,
      personalizedCarousels: d,
      children: m,
    } = e,
    [h, ee] = W.useState(void 0),
    g = bt(t, n),
    _ = i && !!g && !h,
    { bShowSeeMoreHint: v, panelProps: y } = se(_ ? g : h, `X`);
  return (0, G.jsxs)(ye, {
    placeholderHeight: s,
    className: R({
      [o]: !0,
      [f]: E(n),
      [p]: n.disable_background,
      [ve]: !0,
      SaleSectionForCustomCSS: !0,
      [n.sale_section_classname || ``]: !!n.sale_section_classname,
      [void 0]: n.background_repeat == `coverBlur`,
    }),
    rootMargin: ce,
    holdGamepadFocus: i,
    ...y,
    children: [
      (0, G.jsx)(`div`, {
        className: R(_e, n.background_repeat == `coverBlur` ? ge : ``),
        style: u(n, t, i),
      }),
      (0, G.jsxs)(`div`, {
        className: l,
        children: [
          (0, G.jsx)(a, {
            section: n,
            event: t,
            language: r,
            nHiddenCapsules: c,
            personalizedCarousels: d,
            bShowSeeMoreHint: v,
            bUseGamepadLinkHint: !0,
            eGamepadLinkHintButton: `X`,
            onLinkResolved: (e) => ee(e ?? void 0),
          }),
          _
            ? (0, G.jsx)(ae, {
                label: H(`#EventBrowse_AllEventsBtn`),
                shown: v,
                button: `X`,
              })
            : (0, G.jsx)(yt, { event: t, section: n }),
        ],
      }),
      m,
      (0, G.jsx)(x, { section: n }),
    ],
  });
}
function yt(e) {
  let t = bt(e.event, e.section);
  return t
    ? (0, G.jsx)(`div`, {
        className: _,
        children: (0, G.jsx)(Ne, {
          onClick: (e) => we(e, t),
          children: H(`#EventBrowse_AllEventsBtn`),
        }),
      })
    : null;
}
function bt(e, t) {
  let n = W.useMemo(
    () =>
      t.section_type == `events`
        ? Me(`ch_newshub`, `application_config`)
        : void 0,
    [t.section_type],
  );
  if (t.hide_view_all_events_link) return;
  let r = null;
  if (t.section_type == `events`) {
    if (!n || !e.BUsesContentHubForItemSource() || !A(t)) return;
    r = U.STORE_BASE_URL + `news/` + n;
  } else
    t.section_type == `sale_events`
      ? (r = U.STORE_BASE_URL + `news/collection/sales/`)
      : t.section_type == `calendar` &&
        (r = U.STORE_BASE_URL + `personalcalendar`);
  return r ?? void 0;
}
function xt(e) {
  let { saleEvent: t, section: n, bInGamepadUI: r } = e,
    i = {
      ...e,
      bShowAsCarousel: E(n),
      bAutoAdvance: !!n.carousel_auto_advance,
      bHideIfTooFewItems: !!n.hide_section_if_too_few_items,
      ...j(t.jsondata),
    },
    a = J(n, i.nShowAdditionalRows),
    o = q(X(n, r), a, i.capsules?.length ?? 0);
  return (o < a && A(n) && (i.nShowAdditionalRows -= a - o), i);
}
var St = `NQebVMQULto-`;
function Ct(e) {
  let {
      section: t,
      nRowsWithNext: n,
      nCapsules: r,
      rgRowSizes: i,
      bLoading: a,
      onShowMore: o,
    } = e,
    s = q(i, n, r) < n;
  return (0, G.jsx)(`div`, {
    className: R(St, `ShowContentsContainer`),
    children: a
      ? (0, G.jsx)(fe, { size: `small`, string: H(`#Loading`) })
      : !s &&
        t.cap_section_content &&
        (0, G.jsx)(Pe, {
          onClick: o,
          className: R(`XQ46KRNpLMk-`, `ShowContentsButton`),
          children: H(`#Sale_ShowMore`),
        }),
  });
}
function wt(e) {
  return Math.max(J(e, 0), 4);
}
var Tt = {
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
function Et(e, t, n = ``, r = 0) {
  if (e.enable_faceted_browsing && r > 0)
    return { feature: `salefacetbrowse` + n, depth: r };
  if (A(e) && e.section_type != `crosspromotesalepage`) {
    let r = k(e);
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
            depth: c(e, t).nSectionIndex,
          };
        case `discount_reason`: {
          let t = e.smart_section_discount_reason;
          return {
            feature: (t !== void 0 && Tt[t]) || `salesmartdiscountreason`,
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
        return { feature: Tt[11] ?? `salesmartdiscountreason` };
  }
  return { feature: `salesection` + n };
}
var Dt = `partnereventaction/eventsummary`;
function Ot(e) {
  let t = new URLSearchParams();
  return (
    t.set(`clan_account_id`, String(e.clanAccountID)),
    t.set(`event_gid`, e.strEventGID),
    t.set(`language`, String(e.eLanguage)),
    t.toString()
  );
}
var kt = `partnereventaction/eventsummaries`;
function At(e) {
  let t = new Map();
  for (let n of e)
    t.has(n.strEventGID) ||
      t.set(n.strEventGID, {
        clanAccountID: n.clanAccountID,
        strEventGID: n.strEventGID,
      });
  return [...t.values()].sort(
    (e, t) =>
      e.strEventGID.length - t.strEventGID.length ||
      (e.strEventGID < t.strEventGID ? -1 : +(e.strEventGID > t.strEventGID)),
  );
}
function jt(e) {
  return At(e)
    .map((e) => `${e.clanAccountID}:${e.strEventGID}`)
    .join(`,`);
}
function Mt(e) {
  let t = new URLSearchParams();
  return (
    t.set(`events`, jt(e.rgEvents)),
    t.set(`language`, String(e.eLanguage)),
    t.toString()
  );
}
async function Nt(e) {
  let t = `${B.STORE_BASE_URL}${Dt}?${Ot(e)}`,
    n = await fetch(t);
  if (!n.ok) throw Error(`${t} answered ${n.status}`);
  let r = await n.json();
  if (r?.success !== 1) throw Error(`${t} answered EResult ${r?.success}`);
  return r.summary ?? null;
}
async function Pt(e) {
  if (e.rgEvents.length === 0) return [];
  let t = `${B.STORE_BASE_URL}${kt}?${Mt(e)}`,
    n = await fetch(t);
  if (!n.ok) throw Error(`${t} answered ${n.status}`);
  let r = await n.json();
  if (r?.success !== 1) throw Error(`${t} answered EResult ${r?.success}`);
  return r.summaries ?? [];
}
function Ft(e, t, n) {
  return [`PartnerEventSummary`, e, t, n];
}
function It(e, t) {
  return {
    queryKey: Ft(e.clanAccountID, e.strEventGID, e.eLanguage),
    queryFn: () => Nt(e),
    select: t,
    staleTime: 6e5,
  };
}
function Lt(e) {
  return [`PartnerEventSummaries`, e.eLanguage, jt(e.rgEvents)];
}
function Rt(e) {
  return { queryKey: Lt(e), queryFn: () => Pt(e), staleTime: 3e5 };
}
function zt(e) {
  let { event: t, section: n, rgSlides: r, onSlide: i, onNavIntent: a } = e,
    s = V(),
    { bScreenIsWide: c } = le(n.section_type);
  return r.length === 0
    ? null
    : r.length === 1
      ? (0, G.jsx)(G.Fragment, { children: r[0] })
      : !c || s
        ? (0, G.jsx)(`div`, {
            className: Ce,
            children: r.map((e, t) =>
              (0, G.jsx)(Bt, { nSlide: t, onSlide: i, children: e }, t),
            ),
          })
        : (0, G.jsx)(`div`, {
            className: R(o, Se),
            children: (0, G.jsx)(F, {
              ...j(t.jsondata),
              visibleElements: 1,
              screenIsWide: !0,
              useTestScrollbar: !0,
              navKey: n.unique_id,
              onSlide: i,
              onNavIntent: a,
              children: r,
            }),
          });
}
function Bt(e) {
  let { nSlide: t, onSlide: n, children: r } = e,
    i = Oe({ onEnter: () => n?.(t) });
  return (0, G.jsx)(`div`, { ref: i, children: r });
}
function Vt(e) {
  let { language: t, link: n } = e,
    i = De(),
    [a, o, s] = r(() => [
      Ae.GetWithFallback(n.localized_link_capsule, t),
      i ? n.sc_url : n.url,
      n.materialized_link_capsule,
    ]),
    c = a ? re.GenerateURLFromHashAndExt(e.clanAccountID, a) : void 0;
  return (0, G.jsx)(m, {
    url: o,
    className: e.strClassName,
    bSkipForcingStoreLink: !1,
    bOpenInline: !!n.open_in_place,
    children: (0, G.jsxs)(`div`, {
      className: R(y, e.link.url ? T : ``),
      children: [
        !!c && (0, G.jsx)(ue, { className: `_-4JZsb8K2FY-`, src: c }),
        !!s &&
          (0, G.jsx)(`img`, { className: `_-4JZsb8K2FY-`, src: s, alt: o }),
      ],
    }),
  });
}
export {
  Ve as C,
  Re as D,
  Le as E,
  Fe as O,
  Ye as S,
  J as T,
  dt as _,
  wt as a,
  Qe as b,
  vt as c,
  it as d,
  Z as f,
  _t as g,
  ht as h,
  Et as i,
  Ie as k,
  rt as l,
  Y as m,
  Rt as n,
  Ct as o,
  X as p,
  It as r,
  xt as s,
  zt as t,
  nt as u,
  ot as v,
  He as w,
  Xe as x,
  Ze as y,
};
