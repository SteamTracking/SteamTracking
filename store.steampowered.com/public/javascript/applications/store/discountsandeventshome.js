/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import {
  It as t,
  M as n,
  ct as r,
  dt as i,
  ot as a,
} from "./chunk~01cfc309bf.js";
import { i as o, r as s, t as c } from "./chunk~f3699411bf.js";
import { hr as l, tt as u } from "./chunk~6b8ddcaac8.js";
import { _ as d, l as f, n as p, r as m, v as h } from "./chunk~4eed35ad1f.js";
import { n as g } from "./chunk~56437c278a.js";
import { r as _ } from "./chunk~21cdc464a1.js";
import { n as v } from "./chunk~710e3cfd2f.js";
import { n as y } from "./chunk~4d16ce5d1a.js";
import { v as b } from "./chunk~b8ca037aae.js";
import { h as x, n as S, r as C } from "./chunk~3720b337f3.js";
import { n as w } from "./chunk~379edc388d.js";
import {
  Ad as T,
  Av as E,
  Et as ee,
  Gc as D,
  Jv as O,
  Kv as te,
  NS as k,
  Ru as A,
  Tt as j,
  Uv as ne,
  _t as M,
  bl as re,
  c as N,
  cd as ie,
  d as ae,
  jl as P,
  ld as oe,
  ox as F,
  rd as I,
  rx as L,
  tn as se,
  wv as ce,
  x as R,
  zS as z,
  zb as B,
  zc as le,
} from "./main.js";
import { t as ue } from "./chunk~6417efccc1.js";
var V = e(t(), 1),
  H = i();
function U(e) {
  let { sale: t, bValveOnly: n, bLoadNow: r } = e,
    { event: i, section: a } = V.useMemo(() => W(t, !!n), [t, n]);
  return (0, H.jsx)(s, {
    event: i,
    section: a,
    language: k(F.LANGUAGE),
    bLoadNow: r,
  });
}
function de(e) {
  let t = V.useMemo(() => e.flatMap((e) => u(c([e], `event_capsule`))), [e]),
    n = k(F.LANGUAGE);
  (r({ queries: t.map((e) => o(e, n)) }), x(t));
}
function W(e, t) {
  let n = {
      ...c([e], `event_capsule`),
      hide_owned_items: !0,
      test_show_on_valve_ip_only: t,
    },
    r = e.clan_account_id || e.creator_clan_account_id || 0,
    i = w(r, 1, `crosspromote`, Math.floor(Date.now() / 1e3));
  return ((i.jsondata.sale_sections = [n]), { event: i, section: n });
}
var G = e(n(), 1),
  K = `911px`,
  q = `700px`,
  fe = `12px`,
  J = `IvpvUTAlgCY-`,
  pe = `Ew9l-x2T9c0-`,
  me = `tW10-at9cMc-`,
  he = `txCSzBxQT1Q-`,
  ge = `_9wiEHoTVAzs-`,
  _e = `vVq04EOZM2Y-`,
  ve = `oVUMaC22Mz0-`,
  ye = `znS2DqGQQHM-`,
  be = `_3VC9z5N0wHE-`,
  xe = `F6Wso3e7oqk-`,
  Se = `h8E3fLYHMcw-`,
  Ce = `C3aRBmfT1yQ-`,
  we = `_3eoksPgeP-E-`,
  Te = `_5w6AlYMyKXw-`,
  Ee = `I5xcEcLqHQE-`,
  De = `OahpVA-2mkI-`,
  Oe = `nL4oSzmS8Ds-`,
  ke = `cV6I71ujCms-`,
  Ae = `VqHCjCKSpdg-`,
  Y = `Wv-2-GahLGE-`,
  je = `-qUG2JW7G8E-`,
  Me = `TSCZ-XXe31E-`,
  Ne = `NCC9qjeD1o8-`,
  Pe = `baOqlTJHsx8-`,
  Fe = {
    deal: `_3bi1SSQ1KQg-`,
    new: `_1wXSD0PiGyA-`,
    popular: `OthFRkqj-40-`,
    quality: `AQj-ehWmZNY-`,
    urgent: `YaIHfPAnyiE-`,
  };
function Ie(e) {
  return (0, G.default)(Pe, Fe[e]);
}
function Le(e) {
  switch (e) {
    case `first_time_on_sale`:
    case `newly_on_sale`:
    case `just_updated`:
      return `new`;
    case `top_seller`:
    case `popular_in_region`:
      return `popular`;
    case `wishlist`:
    case `well_reviewed`:
    case `none`:
      return `quality`;
    case `ending_soon`:
      return `urgent`;
    default:
      return `deal`;
  }
}
var X = 3,
  Re = 6,
  ze = 2,
  Be = 1,
  Ve = 3,
  He = 2,
  Ue = parseInt(K),
  We = parseInt(q),
  Ge = parseInt(fe),
  Z = `DiscountsAndEventsReady`;
function Q(e) {
  return e.appid ? `app_${e.appid}` : `url_${e.url ?? ``}`;
}
function Ke(e, t, n, r, i) {
  let a = e.filter((e) => e.style === `full`),
    o = e.filter((e) => e.style !== `full` && e.banner === `daily_deal`),
    s = e.filter((e) => e.style !== `full` && e.banner !== `daily_deal`),
    c = [],
    l = 0,
    u = 0,
    d = 0;
  for (; c.length < i && (l < a.length || u < o.length || d < s.length);) {
    let e = [],
      i = u < o.length || d < s.length,
      f = Math.min(i ? n : t, a.length - l);
    for (let t = 0; t < f; t++) {
      let t = a[l++];
      e.push({ key: `full_${Q(t)}`, items: [t] });
    }
    let p = (t - e.length) * 2,
      m = Math.min(r, p, o.length - u),
      h = o.slice(u, u + m);
    u += m;
    let g = Math.min(p - m, s.length - d);
    (h.push(...s.slice(d, d + g)), (d += g));
    for (let t = 0; t < h.length; t += 2) {
      let n = h.slice(t, t + 2);
      e.push({ key: `half_${Q(n[0])}`, items: n });
    }
    c.push(e);
  }
  return c;
}
function qe(e) {
  switch (e.banner) {
    case `weekend_deal`:
      return R.Localize(`#DiscountsAndEvents_Banner_WeekendDeal`);
    case `midweek_deal`:
      return R.Localize(`#DiscountsAndEvents_Banner_MidweekDeal`);
    case `daily_deal`:
      return R.Localize(`#DiscountsAndEvents_Banner_DailyDeal`);
    case `largest_discount`:
      return R.Localize(`#DiscountsAndEvents_Banner_LargestDiscount`);
    case `wishlist`:
      return R.Localize(`#DiscountsAndEvents_Banner_Wishlist`);
    case `first_time_on_sale`:
      return R.Localize(`#DiscountsAndEvents_Banner_FirstTimeOnSale`);
    case `ending_soon`:
      return R.Localize(`#DiscountsAndEvents_Banner_EndingSoon`);
    case `newly_on_sale`:
      return R.Localize(`#DiscountsAndEvents_Banner_NewlyOnSale`);
    case `well_reviewed`:
      return R.Localize(`#DiscountsAndEvents_Banner_WellReviewed`);
    case `top_seller`:
      return R.Localize(`#DiscountsAndEvents_Banner_TopSeller`);
    case `hot_deal`:
      return R.Localize(`#DiscountsAndEvents_Banner_HotDeal`);
    case `deep_discount`:
      return R.Localize(`#DiscountsAndEvents_Banner_DeepDiscount`);
    case `popular_in_region`:
      return R.Localize(`#DiscountsAndEvents_Banner_PopularInRegion`);
    case `just_updated`:
      return R.Localize(`#DiscountsAndEvents_Banner_JustUpdated`);
    case `custom`:
      return e.title || void 0;
    case `none`:
      return e.feature === `discounts-none`
        ? B.Localize(`#Sale_Specials_Label_BasedOnWhatYouPlay`)
        : void 0;
    default:
      return;
  }
}
function Je(e) {
  return e.feature
    ? e.feature
    : e.style === `full`
      ? `spotlight`
      : e.banner === `daily_deal`
        ? `daily-deal`
        : `spotlight-specials`;
}
function Ye(e) {
  let {
      rgItems: t,
      bLoadError: n = !1,
      bHideTitle: r = !1,
      bReactHover: i = !1,
      bFrontPage: a = !1,
      strTheme: o,
      rgPageFooters: s = [],
      bHasFooterActionLegend: c = !1,
      onNavIntent: l,
    } = e,
    u = f(Ue),
    d = L(),
    h = u && !d,
    g = F.EREALM == z.k_ESteamRealmChina,
    v = a && !g,
    y = R.Localize(
      v
        ? `#DiscountsAndEvents_ExploreSpecialsPage`
        : `#DiscountsAndEvents_SeeMore`,
    ),
    { rgPages: b, rgColumns: x } = V.useMemo(() => {
      let e = a && g,
        n = Ke(t ?? [], X, e ? Ve : ze, He, e ? Be : Re);
      return (
        a && n.length > 1 && n[n.length - 1].length < X && (n = n.slice(0, -1)),
        { rgPages: n, rgColumns: n.flat() }
      );
    }, [t, a, g]),
    [S, C] = V.useState(0),
    w = h ? b.slice(0, S + 1).flat() : x,
    T = v
      ? w.reduce(
          (e, t) => e + t.items.filter((e) => e.appid && !e.sale_page).length,
          0,
        )
      : 0,
    E = `${F.STORE_BASE_URL}specials${T ? `?recnextbatch=${T}` : ``}`,
    ee = e.strSeeMoreURL === null ? void 0 : (e.strSeeMoreURL ?? E),
    O = ie(ee),
    { bShowSeeMoreHint: te, panelProps: k } = m(O, `X`);
  if (!t && n) return (0, H.jsx)(Xe, { bHideTitle: r });
  if (!t) return (0, H.jsx)(`div`, { className: (0, G.default)(J, pe, Z) });
  let A = s[0] ? (0, H.jsx)(`div`, { className: we, children: s[0] }) : null;
  if (!x.length) return A;
  let j = (0, H.jsx)(_, {
    visibleElements: 1,
    disableEdgeWrap: !1,
    hideArrows: !1,
    hidePips: d,
    screenIsWide: u,
    bForceSimpleCarousel: d,
    gap: Ge,
    className: (0, G.default)(xe, !h && `tvKN6VPvEYo-`),
    onNavIntent: h ? l : void 0,
    onSlide: h ? (e) => C((t) => Math.max(t, e)) : void 0,
    children: h
      ? b.map((e, t) =>
          (0, H.jsxs)(
            `div`,
            {
              className: Ce,
              children: [
                (0, H.jsx)(D, {
                  className: Te,
                  "flow-children": `row`,
                  role: `list`,
                  "aria-labelledby": `discounts_and_events_title`,
                  children: e.map((e) =>
                    (0, H.jsx)(
                      $e,
                      { column: e, depth: t + 1, bReactHover: i },
                      e.key,
                    ),
                  ),
                }),
                s.length > 0 &&
                  (0, H.jsx)(`div`, {
                    className: `_3eoksPgeP-E-`,
                    children: s[t % s.length],
                  }),
              ],
            },
            e[0].key,
          ),
        )
      : x.map((e, t) =>
          (0, H.jsx)(
            $e,
            { column: e, depth: Math.floor(t / X) + 1, bReactHover: i },
            e.key,
          ),
        ),
  });
  return (0, H.jsxs)(H.Fragment, {
    children: [
      (0, H.jsxs)(D, {
        className: (0, G.default)(
          J,
          Z,
          v && `P-5zAQV9Nrw-`,
          v && o === `blackfriday` && `D7k0v382WJU-`,
        ),
        navEntryPreferPosition: P.PREFERRED_CHILD,
        ...k,
        onSecondaryActionDescription: O
          ? B.Localize(`#Sale_SectionLink_BrowseAll`)
          : void 0,
        children: [
          (0, H.jsxs)(Ze, {
            bHideTitle: r,
            children: [
              !d &&
                O &&
                (0, H.jsx)(Qe, {
                  url: O,
                  label: y,
                  location: `desktop`,
                  bShine: v,
                }),
              d && !c && (0, H.jsx)(p, { label: y, shown: te, button: `X` }),
            ],
          }),
          j,
          !d &&
            O &&
            (0, H.jsx)(Qe, { url: O, label: y, location: `mobile`, bShine: v }),
          !h && !d && A,
        ],
      }),
      d && A,
    ],
  });
}
function Xe(e) {
  return (0, H.jsxs)(`div`, {
    className: (0, G.default)(J, Z),
    children: [
      (0, H.jsx)(Ze, { bHideTitle: e.bHideTitle }),
      (0, H.jsx)(`div`, {
        className: be,
        children: R.Localize(`#DiscountsAndEvents_LoadError`),
      }),
    ],
  });
}
function Ze(e) {
  let { bHideTitle: t, children: n } = e;
  return (0, H.jsxs)(`div`, {
    className: (0, G.default)(me, t && `lwTekD10gdM-`),
    children: [
      (0, H.jsx)(`div`, {
        className: (0, G.default)(he, t && `mMcECT5lSy0-`),
        id: `discounts_and_events_title`,
        role: `heading`,
        "aria-level": 2,
        children: R.Localize(`#DiscountsAndEvents_Title`),
      }),
      n,
    ],
  });
}
function Qe(e) {
  let { url: t, label: n, location: r, bShine: i = !1 } = e;
  return (0, H.jsx)(`div`, {
    className: (0, G.default)(ge, r == `mobile` ? ve : _e),
    children: (0, H.jsx)(`a`, {
      href: t,
      className: (0, G.default)(ye, i && `TP90UHYnpbo-`),
      children: n,
    }),
  });
}
function $e(e) {
  let { column: t, depth: n, bReactHover: r } = e,
    i = t.items[0]?.style === `full`;
  return (0, H.jsx)(D, {
    className: (0, G.default)(Se, i && `C4YUDj4Nzy4-`),
    "flow-children": `column`,
    navEntryPreferPosition: P.MAINTAIN_Y,
    children: t.items.map((e) =>
      (0, H.jsx)(tt, { item: e, depth: n, bReactHover: r }, Q(e)),
    ),
  });
}
function et(e) {
  let { appid: t, feature: n } = e,
    r = V.useMemo(
      () => ({ appid: t, style: `half`, banner: `none`, feature: n }),
      [t, n],
    );
  return (0, H.jsx)(tt, { item: r, depth: 1, bReactHover: !1 });
}
function tt(e) {
  let { item: t, depth: n, bReactHover: r } = e,
    i = t.style === `full`,
    a = V.useMemo(() => (t.appid ? { appid: t.appid } : void 0), [t.appid]),
    o = !!t.url,
    s = t.alt !== void 0,
    c = !!t.image,
    u = !!t.price || !!t.is_free || !!t.discount_text,
    f = !o || !s || !u,
    p = !c,
    m = !u,
    { data: _ } = O(f ? a : void 0),
    { data: v } = ne(p ? a : void 0),
    { data: b } = te(m ? a : void 0),
    { data: x } = T(),
    S = x?.preferences?.disable_microtrailers,
    [C, w] = V.useState(!1),
    [E, k] = V.useState(!1),
    [A, M] = V.useState(!1),
    N = g(a),
    P = !!a && !t.sale_page && !S,
    F = P && (C || E || A),
    I = Je(t),
    L = ie(t.url, I, n),
    ce = oe(I, n),
    R = ee(_, I, n),
    z = t.image || (i ? le(v, `hero_capsule`, `header`) : le(v, `header`)),
    B = i && !!t.image_letterbox,
    U = qe(t),
    de = t.alt ?? _?.name ?? ``;
  if (a && ((!o && _ === null) || (!c && v === null))) return null;
  let W = (0, H.jsxs)(H.Fragment, {
      children: [
        (0, H.jsxs)(`div`, {
          className: Oe,
          children: [
            z &&
              B &&
              (0, H.jsx)(`div`, {
                className: `_4SKFun4gro0-`,
                style: { backgroundImage: `url(${z})` },
              }),
            z &&
              (0, H.jsx)(`img`, {
                className: (0, G.default)(`auc77O9GIek-`, B && `Xu-5DhWCEgM-`),
                src: z,
                alt: de,
              }),
            P &&
              (0, H.jsx)(d, {
                id: a,
                active: F,
                bIsHoverMode: !0,
                eGrowOnActivate: i ? h.k_ETrailerGrowAmount_Implicit : void 0,
              }),
            U &&
              (0, H.jsx)(`div`, {
                className: (0, G.default)(`jxYpM-g5fRs-`, Ie(Le(t.banner))),
                children: U,
              }),
          ],
        }),
        (0, H.jsx)(`div`, {
          className: ke,
          children: (0, H.jsx)(nt, {
            item: t,
            storeItem: _,
            purchaseOption: b,
          }),
        }),
      ],
    }),
    K;
  if (L) {
    let e = (0, H.jsx)(re, { href: L, className: je, children: W });
    K = a
      ? (0, H.jsx)(se, { appID: a.appid, feature: I, depth: n, children: e })
      : e;
  } else
    K = (0, H.jsx)(j, {
      storeItem: _,
      feature: I,
      depth: n,
      className: je,
      children: W,
    });
  let q = (0, H.jsxs)(D, {
    className: (0, G.default)(
      Ee,
      i ? De : Ae,
      t.banner === `daily_deal` && void 0,
      U && `i6bxdYcZVss-`,
      F && `l6QUbDlbEUk-`,
    ),
    onGamepadFocus: () => k(!0),
    onGamepadBlur: () => k(!1),
    ...N,
    onOKActionDescription: N.onOptionsButton ? null : void 0,
    children: [
      a
        ? r
          ? (0, H.jsx)(l, {
              id: a,
              className: Y,
              strChildLinkURL: L ?? R,
              children: K,
            })
          : (0, H.jsx)(y, {
              id: a,
              hoverClassName: Y,
              fnHoverState: w,
              disableScreenshots: !0,
              children: K,
            })
        : (0, H.jsx)(`div`, { className: Y, children: K }),
      a &&
        !t.sale_page &&
        (0, H.jsx)(ue, { appid: a.appid, snr: ce, onActiveChange: M }),
    ],
  });
  return a ? (0, H.jsx)(ae, { itemid: a, children: q }) : q;
}
function nt(e) {
  let { item: t, storeItem: n, purchaseOption: r } = e;
  if (t.discount_text)
    return (0, H.jsx)(`div`, { className: Me, children: t.discount_text });
  let i = t.price ?? r;
  return i
    ? (0, H.jsx)(N, { purchaseOption: i, size: `inline`, legacyStyle: !0 })
    : t.is_free || n?.is_free
      ? (0, H.jsx)(`div`, {
          className: Ne,
          children: R.Localize(`#Price_Free`),
        })
      : null;
}
var rt = 2e4,
  it = 3e5;
function at(e, t, n, r, i = {}) {
  return a(ot(e, t, n, r, i));
}
function ot(e, t, n, r, i = {}) {
  let a = new URLSearchParams(r);
  n && a.set(`t`, n);
  let o = `${F.STORE_BASE_URL}default/discounts_and_events_data/`,
    s = a.toString();
  return (
    s && (o += `?${s}`),
    {
      queryKey: [`discountsandevents`, n ?? null, s],
      initialData: e,
      initialDataUpdatedAt: t,
      queryFn: async () => {
        let e = await fetch(o, {
          credentials: `include`,
          signal: AbortSignal.timeout(rt),
        });
        if (!e.ok) throw Error(`discounts_and_events_data failed: ${e.status}`);
        let t = await e.json();
        return { items: Array.isArray(t.items) ? t.items : [] };
      },
      staleTime: it,
      ...i,
    }
  );
}
var st = 3,
  ct = st,
  lt = 6,
  ut = Date.UTC(2026, 10, 26, 18),
  dt = Date.UTC(2026, 10, 30, 18);
function ft(e) {
  let t = (e && Date.parse(e)) || Date.now();
  return t >= ut && t < dt ? `blackfriday` : void 0;
}
function pt(e) {
  let { sale: t, bValveOnly: n, bLoadNow: r } = e,
    i = t.creator_clan_account_id,
    a = V.useCallback(
      (e) => {
        if (e.type === `game`)
          return (0, H.jsx)(I, {
            curator_clanid: i,
            children: (0, H.jsx)(et, {
              appid: e.id,
              feature: `home-sale-crosspromo`,
            }),
          });
      },
      [i],
    );
  return (0, H.jsx)(M, {
    feature: `home-sale-crosspromo`,
    children: (0, H.jsx)(b, {
      value: a,
      children: (0, H.jsx)(C, {
        value: !0,
        children: (0, H.jsx)(S, {
          value: !0,
          children: (0, H.jsx)(U, { sale: t, bValveOnly: n, bLoadNow: r }),
        }),
      }),
    }),
  });
}
function mt(e) {
  let t = ce(),
    n = V.useMemo(() => {
      let t = new Set();
      for (let n of e ?? [])
        for (let e of n.capsules ?? [])
          e.type === `game` && e.id && t.add(e.id);
      return [...t];
    }, [e]),
    i = V.useCallback(
      (e) => {
        if (e.some((e) => e.isLoading)) return;
        let t = new Set();
        return (
          e.forEach((e, r) => {
            (e.data?.best_purchase_option?.discount_pct ?? 0) > 0 &&
              t.add(n[r]);
          }),
          t
        );
      },
      [n],
    );
  return r({ queries: n.map((e) => E(t, { appid: e })), combine: i });
}
function ht(e, t) {
  let n = new Set(),
    r = [];
  for (let i of e) {
    if (r.length >= lt) break;
    let e = (i.capsules ?? []).filter((e) => !n.has(e.id) && !t(e.id));
    if (e.length >= ct) {
      let t = e.slice(0, st);
      (t.forEach((e) => n.add(e.id)), r.push({ ...i, capsules: t }));
    }
  }
  return r;
}
function $(e) {
  return e.event_gid ?? `creator_${e.creator_clan_account_id}`;
}
function gt(e) {
  let [t, n] = V.useState(() => new Set()),
    r = V.useRef(e);
  return (
    (r.current = e),
    [
      t,
      V.useCallback((e) => {
        let t = r.current,
          i = t.length ? t[e % t.length] : void 0;
        if (!i) return;
        let a = $(i);
        n((e) => (e.has(a) ? e : new Set([...e, a])));
      }, []),
    ]
  );
}
function _t(e) {
  let {
      initialData: t,
      initialDataUpdatedAt: n,
      previewTime: r,
      switches: i,
      crossPromoSales: a,
      crossPromoValveOnly: o,
      setDiscountedAppIDs: s,
    } = e,
    c = at(t, n, r, i),
    [l, u] = A(),
    d = !!i?.as_anon && i.as_anon !== `0`,
    f = !!i?.accountid && i.accountid !== `0`,
    p = d || f,
    m = V.useMemo(
      () =>
        !c.data || l || p
          ? c.data?.items
          : c.data.items.filter(
              (e) =>
                !e.appid ||
                e.sale_page ||
                (!u.BIsGameOwned(e.appid) && !u.BIsGameIgnored(e.appid)),
            ),
      [c.data, l, p, u],
    ),
    h = V.useMemo(() => {
      if (!a?.length || !m || l || !s) return [];
      let e = new Set(m.map((e) => e.appid));
      return ht(
        a,
        (t) =>
          e.has(t) ||
          !s.has(t) ||
          (!p && (u.BIsGameOwned(t) || u.BIsGameIgnored(t))),
      );
    }, [a, m, l, s, p, u]),
    [g, _] = gt(h);
  de(h);
  let v = h.map((e) =>
    (0, H.jsx)(pt, { sale: e, bValveOnly: o, bLoadNow: g.has($(e)) }, $(e)),
  );
  return (0, H.jsx)(Ye, {
    rgItems: m,
    bLoadError: c.isError,
    bFrontPage: !0,
    strTheme: ft(r),
    rgPageFooters: v,
    bHasFooterActionLegend: !0,
    onNavIntent: _,
  });
}
function vt(e) {
  let t = mt(e.crossPromoSales);
  return (0, H.jsx)(v, {
    placeholderHeight: We,
    rootMargin: `100% 0px 100% 0px`,
    children: (0, H.jsx)(_t, { ...e, setDiscountedAppIDs: t }),
  });
}
export { vt as default };
