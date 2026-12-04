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
  BS as D,
  Bb as O,
  Et as ee,
  Gc as k,
  Jv as A,
  Kv as te,
  PS as j,
  Ru as M,
  Tt as ne,
  Uv as re,
  _t as N,
  bl as ie,
  c as P,
  cd as ae,
  d as oe,
  ix as F,
  jl as I,
  ld as se,
  rd as ce,
  sx as L,
  tn as le,
  wv as R,
  x as z,
  zc as ue,
} from "./main.js";
import { t as de } from "./chunk~6417efccc1.js";
var B = e(t(), 1),
  V = i();
function H(e) {
  let { sale: t, bValveOnly: n, bLoadNow: r } = e,
    { event: i, section: a } = B.useMemo(() => U(t, !!n), [t, n]);
  return (0, V.jsx)(s, {
    event: i,
    section: a,
    language: j(L.LANGUAGE),
    bLoadNow: r,
  });
}
function fe(e) {
  let t = B.useMemo(() => e.flatMap((e) => u(c([e], `event_capsule`))), [e]),
    n = j(L.LANGUAGE);
  (r({ queries: t.map((e) => o(e, n)) }), x(t));
}
function U(e, t) {
  let n = {
      ...c([e], `event_capsule`),
      hide_owned_items: !0,
      test_show_on_valve_ip_only: t,
    },
    r = e.clan_account_id || e.creator_clan_account_id || 0,
    i = w(r, 1, `crosspromote`, Math.floor(Date.now() / 1e3));
  return ((i.jsondata.sale_sections = [n]), { event: i, section: n });
}
var W = e(n(), 1),
  G = `911px`,
  K = `700px`,
  pe = `12px`,
  q = `IvpvUTAlgCY-`,
  me = `Ew9l-x2T9c0-`,
  he = `tW10-at9cMc-`,
  ge = `txCSzBxQT1Q-`,
  _e = `_9wiEHoTVAzs-`,
  ve = `vVq04EOZM2Y-`,
  ye = `oVUMaC22Mz0-`,
  be = `znS2DqGQQHM-`,
  xe = `_3VC9z5N0wHE-`,
  Se = `F6Wso3e7oqk-`,
  Ce = `h8E3fLYHMcw-`,
  we = `C3aRBmfT1yQ-`,
  Te = `_3eoksPgeP-E-`,
  Ee = `_5w6AlYMyKXw-`,
  De = `I5xcEcLqHQE-`,
  Oe = `OahpVA-2mkI-`,
  ke = `nL4oSzmS8Ds-`,
  Ae = `cV6I71ujCms-`,
  je = `VqHCjCKSpdg-`,
  J = `Wv-2-GahLGE-`,
  Me = `-qUG2JW7G8E-`,
  Ne = `TSCZ-XXe31E-`,
  Pe = `NCC9qjeD1o8-`,
  Fe = `baOqlTJHsx8-`,
  Ie = {
    deal: `_3bi1SSQ1KQg-`,
    new: `_1wXSD0PiGyA-`,
    popular: `OthFRkqj-40-`,
    quality: `AQj-ehWmZNY-`,
    urgent: `YaIHfPAnyiE-`,
  };
function Le(e) {
  return (0, W.default)(Fe, Ie[e]);
}
function Re(e) {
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
var Y = 3,
  ze = 6,
  Be = 2,
  Ve = 1,
  He = 3,
  Ue = 2,
  We = parseInt(G),
  Ge = parseInt(K),
  Ke = parseInt(pe),
  X = `DiscountsAndEventsReady`;
function Z(e) {
  return e.appid ? `app_${e.appid}` : `url_${e.url ?? ``}`;
}
function qe(e, t, n, r, i) {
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
      e.push({ key: `full_${Z(t)}`, items: [t] });
    }
    let p = (t - e.length) * 2,
      m = Math.min(r, p, o.length - u),
      h = o.slice(u, u + m);
    u += m;
    let g = Math.min(p - m, s.length - d);
    (h.push(...s.slice(d, d + g)), (d += g));
    for (let t = 0; t < h.length; t += 2) {
      let n = h.slice(t, t + 2);
      e.push({ key: `half_${Z(n[0])}`, items: n });
    }
    c.push(e);
  }
  return c;
}
function Je(e) {
  switch (e.banner) {
    case `weekend_deal`:
      return z.Localize(`#DiscountsAndEvents_Banner_WeekendDeal`);
    case `midweek_deal`:
      return z.Localize(`#DiscountsAndEvents_Banner_MidweekDeal`);
    case `daily_deal`:
      return z.Localize(`#DiscountsAndEvents_Banner_DailyDeal`);
    case `largest_discount`:
      return z.Localize(`#DiscountsAndEvents_Banner_LargestDiscount`);
    case `wishlist`:
      return z.Localize(`#DiscountsAndEvents_Banner_Wishlist`);
    case `first_time_on_sale`:
      return z.Localize(`#DiscountsAndEvents_Banner_FirstTimeOnSale`);
    case `ending_soon`:
      return z.Localize(`#DiscountsAndEvents_Banner_EndingSoon`);
    case `newly_on_sale`:
      return z.Localize(`#DiscountsAndEvents_Banner_NewlyOnSale`);
    case `well_reviewed`:
      return z.Localize(`#DiscountsAndEvents_Banner_WellReviewed`);
    case `top_seller`:
      return z.Localize(`#DiscountsAndEvents_Banner_TopSeller`);
    case `hot_deal`:
      return z.Localize(`#DiscountsAndEvents_Banner_HotDeal`);
    case `deep_discount`:
      return z.Localize(`#DiscountsAndEvents_Banner_DeepDiscount`);
    case `popular_in_region`:
      return z.Localize(`#DiscountsAndEvents_Banner_PopularInRegion`);
    case `just_updated`:
      return z.Localize(`#DiscountsAndEvents_Banner_JustUpdated`);
    case `custom`:
      return e.title || void 0;
    case `none`:
      return e.feature === `discounts-none`
        ? O.Localize(`#Sale_Specials_Label_BasedOnWhatYouPlay`)
        : void 0;
    default:
      return;
  }
}
function Ye(e) {
  return e.feature
    ? e.feature
    : e.style === `full`
      ? `spotlight`
      : e.banner === `daily_deal`
        ? `daily-deal`
        : `spotlight-specials`;
}
function Xe(e) {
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
    u = f(We),
    d = F(),
    h = u && !d,
    g = L.EREALM == D.k_ESteamRealmChina,
    v = a && !g,
    y = z.Localize(
      v
        ? `#DiscountsAndEvents_ExploreSpecialsPage`
        : `#DiscountsAndEvents_SeeMore`,
    ),
    { rgPages: b, rgColumns: x } = B.useMemo(() => {
      let e = a && g,
        n = qe(t ?? [], Y, e ? He : Be, Ue, e ? Ve : ze);
      return (
        a && n.length > 1 && n[n.length - 1].length < Y && (n = n.slice(0, -1)),
        { rgPages: n, rgColumns: n.flat() }
      );
    }, [t, a, g]),
    [S, C] = B.useState(0),
    w = h ? b.slice(0, S + 1).flat() : x,
    T = v
      ? w.reduce(
          (e, t) => e + t.items.filter((e) => e.appid && !e.sale_page).length,
          0,
        )
      : 0,
    E = `${L.STORE_BASE_URL}specials${T ? `?recnextbatch=${T}` : ``}`,
    ee = e.strSeeMoreURL === null ? void 0 : (e.strSeeMoreURL ?? E),
    A = ae(ee),
    { bShowSeeMoreHint: te, panelProps: j } = m(A, `X`);
  if (!t && n) return (0, V.jsx)(Ze, { bHideTitle: r });
  if (!t) return (0, V.jsx)(`div`, { className: (0, W.default)(q, me, X) });
  let M = s[0] ? (0, V.jsx)(`div`, { className: Te, children: s[0] }) : null;
  if (!x.length) return M;
  let ne = (0, V.jsx)(_, {
    visibleElements: 1,
    disableEdgeWrap: !1,
    hideArrows: !1,
    hidePips: d,
    screenIsWide: u,
    bForceSimpleCarousel: d,
    gap: Ke,
    className: (0, W.default)(Se, !h && `tvKN6VPvEYo-`),
    onNavIntent: h ? l : void 0,
    onSlide: h ? (e) => C((t) => Math.max(t, e)) : void 0,
    children: h
      ? b.map((e, t) =>
          (0, V.jsxs)(
            `div`,
            {
              className: we,
              children: [
                (0, V.jsx)(k, {
                  className: Ee,
                  "flow-children": `row`,
                  role: `list`,
                  "aria-labelledby": `discounts_and_events_title`,
                  children: e.map((e) =>
                    (0, V.jsx)(
                      $e,
                      { column: e, depth: t + 1, bReactHover: i },
                      e.key,
                    ),
                  ),
                }),
                s.length > 0 &&
                  (0, V.jsx)(`div`, {
                    className: `_3eoksPgeP-E-`,
                    children: s[t % s.length],
                  }),
              ],
            },
            e[0].key,
          ),
        )
      : x.map((e, t) =>
          (0, V.jsx)(
            $e,
            { column: e, depth: Math.floor(t / Y) + 1, bReactHover: i },
            e.key,
          ),
        ),
  });
  return (0, V.jsxs)(V.Fragment, {
    children: [
      (0, V.jsxs)(k, {
        className: (0, W.default)(
          q,
          X,
          v && `P-5zAQV9Nrw-`,
          v && o === `blackfriday` && `D7k0v382WJU-`,
        ),
        navEntryPreferPosition: I.PREFERRED_CHILD,
        ...j,
        onSecondaryActionDescription: A
          ? O.Localize(`#Sale_SectionLink_BrowseAll`)
          : void 0,
        children: [
          (0, V.jsxs)(Q, {
            bHideTitle: r,
            children: [
              !d &&
                A &&
                (0, V.jsx)(Qe, {
                  url: A,
                  label: y,
                  location: `desktop`,
                  bShine: v,
                }),
              d && !c && (0, V.jsx)(p, { label: y, shown: te, button: `X` }),
            ],
          }),
          ne,
          !d &&
            A &&
            (0, V.jsx)(Qe, { url: A, label: y, location: `mobile`, bShine: v }),
          !h && !d && M,
        ],
      }),
      d && M,
    ],
  });
}
function Ze(e) {
  return (0, V.jsxs)(`div`, {
    className: (0, W.default)(q, X),
    children: [
      (0, V.jsx)(Q, { bHideTitle: e.bHideTitle }),
      (0, V.jsx)(`div`, {
        className: xe,
        children: z.Localize(`#DiscountsAndEvents_LoadError`),
      }),
    ],
  });
}
function Q(e) {
  let { bHideTitle: t, children: n } = e;
  return (0, V.jsxs)(`div`, {
    className: (0, W.default)(he, t && `lwTekD10gdM-`),
    children: [
      (0, V.jsx)(`div`, {
        className: (0, W.default)(ge, t && `mMcECT5lSy0-`),
        id: `discounts_and_events_title`,
        role: `heading`,
        "aria-level": 2,
        children: z.Localize(`#DiscountsAndEvents_Title`),
      }),
      n,
    ],
  });
}
function Qe(e) {
  let { url: t, label: n, location: r, bShine: i = !1 } = e;
  return (0, V.jsx)(`div`, {
    className: (0, W.default)(_e, r == `mobile` ? ye : ve),
    children: (0, V.jsx)(`a`, {
      href: t,
      className: (0, W.default)(be, i && `TP90UHYnpbo-`),
      children: n,
    }),
  });
}
function $e(e) {
  let { column: t, depth: n, bReactHover: r } = e,
    i = t.items[0]?.style === `full`;
  return (0, V.jsx)(k, {
    className: (0, W.default)(Ce, i && `C4YUDj4Nzy4-`),
    "flow-children": `column`,
    navEntryPreferPosition: I.MAINTAIN_Y,
    children: t.items.map((e) =>
      (0, V.jsx)(tt, { item: e, depth: n, bReactHover: r }, Z(e)),
    ),
  });
}
function et(e) {
  let { appid: t, feature: n } = e,
    r = B.useMemo(
      () => ({ appid: t, style: `half`, banner: `none`, feature: n }),
      [t, n],
    );
  return (0, V.jsx)(tt, { item: r, depth: 1, bReactHover: !1 });
}
function tt(e) {
  let { item: t, depth: n, bReactHover: r } = e,
    i = t.style === `full`,
    a = B.useMemo(() => (t.appid ? { appid: t.appid } : void 0), [t.appid]),
    o = !!t.url,
    s = t.alt !== void 0,
    c = !!t.image,
    u = !!t.price || !!t.is_free || !!t.discount_text,
    f = !o || !s || !u,
    p = !c,
    m = !u,
    { data: _ } = A(f ? a : void 0),
    { data: v } = re(p ? a : void 0),
    { data: b } = te(m ? a : void 0),
    { data: x } = T(),
    S = x?.preferences?.disable_microtrailers,
    [C, w] = B.useState(!1),
    [E, D] = B.useState(!1),
    [O, j] = B.useState(!1),
    M = g(a),
    N = !!a && !t.sale_page && !S,
    P = N && (C || E || O),
    F = Ye(t),
    I = ae(t.url, F, n),
    ce = se(F, n),
    L = ee(_, F, n),
    R = t.image || (i ? ue(v, `hero_capsule`, `header`) : ue(v, `header`)),
    z = i && !!t.image_letterbox,
    H = Je(t),
    fe = t.alt ?? _?.name ?? ``;
  if (a && ((!o && _ === null) || (!c && v === null))) return null;
  let U = (0, V.jsxs)(V.Fragment, {
      children: [
        (0, V.jsxs)(`div`, {
          className: ke,
          children: [
            R &&
              z &&
              (0, V.jsx)(`div`, {
                className: `_4SKFun4gro0-`,
                style: { backgroundImage: `url(${R})` },
              }),
            R &&
              (0, V.jsx)(`img`, {
                className: (0, W.default)(`auc77O9GIek-`, z && `Xu-5DhWCEgM-`),
                src: R,
                alt: fe,
              }),
            N &&
              (0, V.jsx)(d, {
                id: a,
                active: P,
                bIsHoverMode: !0,
                eGrowOnActivate: i ? h.k_ETrailerGrowAmount_Implicit : void 0,
              }),
            H &&
              (0, V.jsx)(`div`, {
                className: (0, W.default)(`jxYpM-g5fRs-`, Le(Re(t.banner))),
                children: H,
              }),
          ],
        }),
        (0, V.jsx)(`div`, {
          className: Ae,
          children: (0, V.jsx)(nt, {
            item: t,
            storeItem: _,
            purchaseOption: b,
          }),
        }),
      ],
    }),
    G;
  if (I) {
    let e = (0, V.jsx)(ie, { href: I, className: Me, children: U });
    G = a
      ? (0, V.jsx)(le, { appID: a.appid, feature: F, depth: n, children: e })
      : e;
  } else
    G = (0, V.jsx)(ne, {
      storeItem: _,
      feature: F,
      depth: n,
      className: Me,
      children: U,
    });
  let K = (0, V.jsxs)(k, {
    className: (0, W.default)(
      De,
      i ? Oe : je,
      t.banner === `daily_deal` && void 0,
      H && `i6bxdYcZVss-`,
      P && `l6QUbDlbEUk-`,
    ),
    onGamepadFocus: () => D(!0),
    onGamepadBlur: () => D(!1),
    ...M,
    onOKActionDescription: M.onOptionsButton ? null : void 0,
    children: [
      a
        ? r
          ? (0, V.jsx)(l, {
              id: a,
              className: J,
              strChildLinkURL: I ?? L,
              children: G,
            })
          : (0, V.jsx)(y, {
              id: a,
              hoverClassName: J,
              fnHoverState: w,
              disableScreenshots: !0,
              children: G,
            })
        : (0, V.jsx)(`div`, { className: J, children: G }),
      a &&
        !t.sale_page &&
        (0, V.jsx)(de, { appid: a.appid, snr: ce, onActiveChange: j }),
    ],
  });
  return a ? (0, V.jsx)(oe, { itemid: a, children: K }) : K;
}
function nt(e) {
  let { item: t, storeItem: n, purchaseOption: r } = e;
  if (t.discount_text)
    return (0, V.jsx)(`div`, { className: Ne, children: t.discount_text });
  let i = t.price ?? r;
  return i
    ? (0, V.jsx)(P, { purchaseOption: i, size: `inline`, legacyStyle: !0 })
    : t.is_free || n?.is_free
      ? (0, V.jsx)(`div`, {
          className: Pe,
          children: z.Localize(`#Price_Free`),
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
  let o = `${L.STORE_BASE_URL}default/discounts_and_events_data/`,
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
    a = B.useCallback(
      (e) => {
        if (e.type === `game`)
          return (0, V.jsx)(ce, {
            curator_clanid: i,
            children: (0, V.jsx)(et, {
              appid: e.id,
              feature: `home-sale-crosspromo`,
            }),
          });
      },
      [i],
    );
  return (0, V.jsx)(N, {
    feature: `home-sale-crosspromo`,
    children: (0, V.jsx)(b, {
      value: a,
      children: (0, V.jsx)(C, {
        value: !0,
        children: (0, V.jsx)(S, {
          value: !0,
          children: (0, V.jsx)(H, { sale: t, bValveOnly: n, bLoadNow: r }),
        }),
      }),
    }),
  });
}
function mt(e) {
  let t = R(),
    n = B.useMemo(() => {
      let t = new Set();
      for (let n of e ?? [])
        for (let e of n.capsules ?? [])
          e.type === `game` && e.id && t.add(e.id);
      return [...t];
    }, [e]),
    i = B.useCallback(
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
  let [t, n] = B.useState(() => new Set()),
    r = B.useRef(e);
  return (
    (r.current = e),
    [
      t,
      B.useCallback((e) => {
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
    [l, u] = M(),
    d = !!i?.as_anon && i.as_anon !== `0`,
    f = !!i?.accountid && i.accountid !== `0`,
    p = d || f,
    m = B.useMemo(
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
    h = B.useMemo(() => {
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
  fe(h);
  let v = h.map((e) =>
    (0, V.jsx)(pt, { sale: e, bValveOnly: o, bLoadNow: g.has($(e)) }, $(e)),
  );
  return (0, V.jsx)(Xe, {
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
  return (0, V.jsx)(v, {
    placeholderHeight: Ge,
    rootMargin: `100% 0px 100% 0px`,
    children: (0, V.jsx)(_t, { ...e, setDiscountedAppIDs: t }),
  });
}
export { vt as default };
