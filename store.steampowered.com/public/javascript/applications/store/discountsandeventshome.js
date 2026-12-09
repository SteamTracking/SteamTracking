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
import { i as o, o as s, r as c, t as l } from "./chunk~f3699411bf.js";
import { Z as u, yr as d } from "./chunk~6b8ddcaac8.js";
import { l as f, n as p, r as m, v as h, y as g } from "./chunk~4eed35ad1f.js";
import { n as _ } from "./chunk~56437c278a.js";
import { r as v } from "./chunk~21cdc464a1.js";
import { n as y } from "./chunk~710e3cfd2f.js";
import { n as b } from "./chunk~4d16ce5d1a.js";
import { v as x } from "./chunk~b8ca037aae.js";
import { h as S, n as C, r as w } from "./chunk~3720b337f3.js";
import { n as T } from "./chunk~379edc388d.js";
import {
  AS as E,
  Ed as ee,
  Et as te,
  Ev as D,
  Fu as O,
  Hc as k,
  Hv as ne,
  IS as A,
  Ib as j,
  Ic as M,
  Ol as N,
  Tt as P,
  Wv as F,
  _l as re,
  _t as I,
  ad as L,
  bv as R,
  c as ie,
  d as ae,
  ed as oe,
  ex as z,
  od as se,
  rx as B,
  tn as ce,
  x as V,
  zv as le,
} from "./main.js";
import { t as ue } from "./chunk~6417efccc1.js";
var H = e(t(), 1),
  U = i();
function de(e) {
  let { sale: t, bValveOnly: n, bLoadNow: r } = e,
    { event: i, section: a } = H.useMemo(() => G(t, !!n), [t, n]);
  return (0, U.jsx)(c, {
    event: i,
    section: a,
    language: E(B.LANGUAGE),
    bLoadNow: r,
  });
}
function W(e) {
  let t = H.useMemo(() => e.flatMap((e) => u(l([e], `event_capsule`))), [e]),
    n = E(B.LANGUAGE);
  (r({ queries: t.map((e) => o(e, n)) }), S(t));
}
function G(e, t) {
  let n = {
      ...l([e], `event_capsule`),
      hide_owned_items: !0,
      test_show_on_valve_ip_only: t,
    },
    r = e.clan_account_id || e.creator_clan_account_id || 0,
    i = T(r, 1, `crosspromote`, Math.floor(Date.now() / 1e3));
  return ((i.jsondata.sale_sections = [n]), { event: i, section: n });
}
var K = e(n(), 1),
  q = `911px`,
  fe = `700px`,
  pe = `12px`,
  J = `IvpvUTAlgCY-`,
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
  Y = `Wv-2-GahLGE-`,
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
  return (0, K.default)(Fe, Ie[e]);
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
var X = 3,
  ze = 6,
  Be = 2,
  Ve = 1,
  He = 3,
  Ue = 2,
  We = parseInt(q),
  Ge = parseInt(fe),
  Ke = parseInt(pe),
  Z = `DiscountsAndEventsReady`;
function Q(e) {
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
function Je(e) {
  switch (e.banner) {
    case `weekend_deal`:
      return V.Localize(`#DiscountsAndEvents_Banner_WeekendDeal`);
    case `midweek_deal`:
      return V.Localize(`#DiscountsAndEvents_Banner_MidweekDeal`);
    case `daily_deal`:
      return V.Localize(`#DiscountsAndEvents_Banner_DailyDeal`);
    case `largest_discount`:
      return V.Localize(`#DiscountsAndEvents_Banner_LargestDiscount`);
    case `wishlist`:
      return V.Localize(`#DiscountsAndEvents_Banner_Wishlist`);
    case `first_time_on_sale`:
      return V.Localize(`#DiscountsAndEvents_Banner_FirstTimeOnSale`);
    case `ending_soon`:
      return V.Localize(`#DiscountsAndEvents_Banner_EndingSoon`);
    case `newly_on_sale`:
      return V.Localize(`#DiscountsAndEvents_Banner_NewlyOnSale`);
    case `well_reviewed`:
      return V.Localize(`#DiscountsAndEvents_Banner_WellReviewed`);
    case `top_seller`:
      return V.Localize(`#DiscountsAndEvents_Banner_TopSeller`);
    case `hot_deal`:
      return V.Localize(`#DiscountsAndEvents_Banner_HotDeal`);
    case `deep_discount`:
      return V.Localize(`#DiscountsAndEvents_Banner_DeepDiscount`);
    case `popular_in_region`:
      return V.Localize(`#DiscountsAndEvents_Banner_PopularInRegion`);
    case `just_updated`:
      return V.Localize(`#DiscountsAndEvents_Banner_JustUpdated`);
    case `custom`:
      return e.title || void 0;
    case `none`:
      return e.feature === `discounts-none`
        ? j.Localize(`#Sale_Specials_Label_BasedOnWhatYouPlay`)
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
      rgPageFooters: c = [],
      bHasFooterActionLegend: l = !1,
      onNavIntent: u,
    } = e,
    d = f(We),
    h = z(),
    g = d && !h,
    _ = B.EREALM == A.k_ESteamRealmChina,
    y = a && !_,
    b = V.Localize(
      y
        ? `#DiscountsAndEvents_ExploreSpecialsPage`
        : `#DiscountsAndEvents_SeeMore`,
    ),
    { rgPages: x, rgColumns: S } = H.useMemo(() => {
      let e = a && _,
        n = qe(t ?? [], X, e ? He : Be, Ue, e ? Ve : ze);
      return (
        a && n.length > 1 && n[n.length - 1].length < X && (n = n.slice(0, -1)),
        { rgPages: n, rgColumns: n.flat() }
      );
    }, [t, a, _]),
    [C, w] = H.useState(0),
    T = g ? x.slice(0, C + 1).flat() : S,
    E = y
      ? T.reduce(
          (e, t) => e + t.items.filter((e) => e.appid && !e.sale_page).length,
          0,
        )
      : 0,
    ee = `${B.STORE_BASE_URL}specials${E ? `?recnextbatch=${E}` : ``}`,
    te = e.strSeeMoreURL === null ? void 0 : (e.strSeeMoreURL ?? ee),
    D = L(te),
    { bShowSeeMoreHint: O, panelProps: ne } = m(D, `X`);
  if (!t && n) return (0, U.jsx)(Ze, { bHideTitle: r });
  if (!t) return (0, U.jsx)(`div`, { className: (0, K.default)(J, me, Z) });
  let M = a ? 7 : 10,
    P = (e) =>
      (0, U.jsx)(`div`, {
        className: Te,
        children: (0, U.jsx)(s, { value: M, children: e }),
      }),
    F = c[0] ? P(c[0]) : null;
  if (!S.length) return F;
  let re = (0, U.jsx)(v, {
    visibleElements: 1,
    disableEdgeWrap: !1,
    hideArrows: !1,
    hidePips: h,
    screenIsWide: d,
    bForceSimpleCarousel: h,
    gap: Ke,
    className: (0, K.default)(Se, !g && `tvKN6VPvEYo-`),
    onNavIntent: g ? u : void 0,
    onSlide: g ? (e) => w((t) => Math.max(t, e)) : void 0,
    children: g
      ? x.map((e, t) =>
          (0, U.jsxs)(
            `div`,
            {
              className: we,
              children: [
                (0, U.jsx)(k, {
                  className: Ee,
                  "flow-children": `row`,
                  role: `list`,
                  "aria-labelledby": `discounts_and_events_title`,
                  children: e.map((e) =>
                    (0, U.jsx)(
                      et,
                      { column: e, depth: t + 1, bReactHover: i },
                      e.key,
                    ),
                  ),
                }),
                c.length > 0 && P(c[t % c.length]),
              ],
            },
            e[0].key,
          ),
        )
      : S.map((e, t) =>
          (0, U.jsx)(
            et,
            { column: e, depth: Math.floor(t / X) + 1, bReactHover: i },
            e.key,
          ),
        ),
  });
  return (0, U.jsxs)(U.Fragment, {
    children: [
      (0, U.jsxs)(k, {
        className: (0, K.default)(
          J,
          Z,
          y && `P-5zAQV9Nrw-`,
          y && o === `blackfriday` && `D7k0v382WJU-`,
        ),
        navEntryPreferPosition: N.PREFERRED_CHILD,
        ...ne,
        onSecondaryActionDescription: D
          ? j.Localize(`#Sale_SectionLink_BrowseAll`)
          : void 0,
        children: [
          (0, U.jsxs)(Qe, {
            bHideTitle: r,
            children: [
              !h &&
                D &&
                (0, U.jsx)($e, {
                  url: D,
                  label: b,
                  location: `desktop`,
                  bShine: y,
                }),
              h && !l && (0, U.jsx)(p, { label: b, shown: O, button: `X` }),
            ],
          }),
          re,
          !h &&
            D &&
            (0, U.jsx)($e, { url: D, label: b, location: `mobile`, bShine: y }),
          !g && !h && F,
        ],
      }),
      h && F,
    ],
  });
}
function Ze(e) {
  return (0, U.jsxs)(`div`, {
    className: (0, K.default)(J, Z),
    children: [
      (0, U.jsx)(Qe, { bHideTitle: e.bHideTitle }),
      (0, U.jsx)(`div`, {
        className: xe,
        children: V.Localize(`#DiscountsAndEvents_LoadError`),
      }),
    ],
  });
}
function Qe(e) {
  let { bHideTitle: t, children: n } = e;
  return (0, U.jsxs)(`div`, {
    className: (0, K.default)(he, t && `lwTekD10gdM-`),
    children: [
      (0, U.jsx)(`div`, {
        className: (0, K.default)(ge, t && `mMcECT5lSy0-`),
        id: `discounts_and_events_title`,
        role: `heading`,
        "aria-level": 2,
        children: V.Localize(`#DiscountsAndEvents_Title`),
      }),
      n,
    ],
  });
}
function $e(e) {
  let { url: t, label: n, location: r, bShine: i = !1 } = e;
  return (0, U.jsx)(`div`, {
    className: (0, K.default)(_e, r == `mobile` ? ye : ve),
    children: (0, U.jsx)(`a`, {
      href: t,
      className: (0, K.default)(be, i && `TP90UHYnpbo-`),
      children: n,
    }),
  });
}
function et(e) {
  let { column: t, depth: n, bReactHover: r } = e,
    i = t.items[0]?.style === `full`;
  return (0, U.jsx)(k, {
    className: (0, K.default)(Ce, i && `C4YUDj4Nzy4-`),
    "flow-children": `column`,
    navEntryPreferPosition: N.MAINTAIN_Y,
    children: t.items.map((e) =>
      (0, U.jsx)(nt, { item: e, depth: n, bReactHover: r }, Q(e)),
    ),
  });
}
function tt(e) {
  let { appid: t, feature: n } = e,
    r = H.useMemo(
      () => ({ appid: t, style: `half`, banner: `none`, feature: n }),
      [t, n],
    );
  return (0, U.jsx)(nt, { item: r, depth: 1, bReactHover: !1 });
}
function nt(e) {
  let { item: t, depth: n, bReactHover: r } = e,
    i = t.style === `full`,
    a = H.useMemo(() => (t.appid ? { appid: t.appid } : void 0), [t.appid]),
    o = !!t.url,
    s = t.alt !== void 0,
    c = !!t.image,
    l = !!t.price || !!t.is_free || !!t.discount_text,
    u = !o || !s || !l,
    f = !c,
    p = !l,
    { data: m } = F(u ? a : void 0),
    { data: v } = le(f ? a : void 0),
    { data: y } = ne(p ? a : void 0),
    { data: x } = ee(),
    S = x?.preferences?.disable_microtrailers,
    [C, w] = H.useState(!1),
    [T, E] = H.useState(!1),
    [D, O] = H.useState(!1),
    A = _(a),
    j = !!a && !t.sale_page && !S,
    N = j && (C || T || D),
    I = Ye(t),
    R = L(t.url, I, n),
    ie = se(I, n),
    oe = te(m, I, n),
    z = t.image || (i ? M(v, `hero_capsule`, `header`) : M(v, `header`)),
    B = i && !!t.image_letterbox,
    V = Je(t),
    de = t.alt ?? m?.name ?? ``;
  if (a && ((!o && m === null) || (!c && v === null))) return null;
  let W = (0, U.jsxs)(U.Fragment, {
      children: [
        (0, U.jsxs)(`div`, {
          className: ke,
          children: [
            z &&
              B &&
              (0, U.jsx)(`div`, {
                className: `_4SKFun4gro0-`,
                style: { backgroundImage: `url(${z})` },
              }),
            z &&
              (0, U.jsx)(`img`, {
                className: (0, K.default)(`auc77O9GIek-`, B && `Xu-5DhWCEgM-`),
                src: z,
                alt: de,
              }),
            j &&
              (0, U.jsx)(h, {
                id: a,
                active: N,
                bIsHoverMode: !0,
                eGrowOnActivate: i ? g.k_ETrailerGrowAmount_Implicit : void 0,
              }),
            V &&
              (0, U.jsx)(`div`, {
                className: (0, K.default)(`jxYpM-g5fRs-`, Le(Re(t.banner))),
                children: V,
              }),
          ],
        }),
        (0, U.jsx)(`div`, {
          className: Ae,
          children: (0, U.jsx)(rt, {
            item: t,
            storeItem: m,
            purchaseOption: y,
          }),
        }),
      ],
    }),
    G;
  if (R) {
    let e = (0, U.jsx)(re, { href: R, className: Me, children: W });
    G = a
      ? (0, U.jsx)(ce, { appID: a.appid, feature: I, depth: n, children: e })
      : e;
  } else
    G = (0, U.jsx)(P, {
      storeItem: m,
      feature: I,
      depth: n,
      className: Me,
      children: W,
    });
  let q = (0, U.jsxs)(k, {
    className: (0, K.default)(
      De,
      i ? Oe : je,
      t.banner === `daily_deal` && void 0,
      V && `i6bxdYcZVss-`,
      N && `l6QUbDlbEUk-`,
    ),
    onGamepadFocus: () => E(!0),
    onGamepadBlur: () => E(!1),
    ...A,
    onOKActionDescription: A.onOptionsButton ? null : void 0,
    children: [
      a
        ? r
          ? (0, U.jsx)(d, {
              id: a,
              className: Y,
              strChildLinkURL: R ?? oe,
              children: G,
            })
          : (0, U.jsx)(b, {
              id: a,
              hoverClassName: Y,
              fnHoverState: w,
              disableScreenshots: !0,
              children: G,
            })
        : (0, U.jsx)(`div`, { className: Y, children: G }),
      a &&
        !t.sale_page &&
        (0, U.jsx)(ue, { appid: a.appid, snr: ie, onActiveChange: O }),
    ],
  });
  return a ? (0, U.jsx)(ae, { itemid: a, children: q }) : q;
}
function rt(e) {
  let { item: t, storeItem: n, purchaseOption: r } = e;
  if (t.discount_text)
    return (0, U.jsx)(`div`, { className: Ne, children: t.discount_text });
  let i = t.price ?? r;
  return i
    ? (0, U.jsx)(ie, { purchaseOption: i, size: `inline`, legacyStyle: !0 })
    : t.is_free || n?.is_free
      ? (0, U.jsx)(`div`, {
          className: Pe,
          children: V.Localize(`#Price_Free`),
        })
      : null;
}
var it = 2e4,
  at = 3e5;
function ot(e, t, n, r, i = {}) {
  return a(st(e, t, n, r, i));
}
function st(e, t, n, r, i = {}) {
  let a = new URLSearchParams(r);
  n && a.set(`t`, n);
  let o = `${B.STORE_BASE_URL}default/discounts_and_events_data/`,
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
          signal: AbortSignal.timeout(it),
        });
        if (!e.ok) throw Error(`discounts_and_events_data failed: ${e.status}`);
        let t = await e.json();
        return { items: Array.isArray(t.items) ? t.items : [] };
      },
      staleTime: at,
      ...i,
    }
  );
}
var ct = 3,
  lt = ct,
  ut = 6,
  dt = Date.UTC(2026, 10, 26, 18),
  ft = Date.UTC(2026, 10, 30, 18);
function pt(e) {
  let t = (e && Date.parse(e)) || Date.now();
  return t >= dt && t < ft ? `blackfriday` : void 0;
}
function mt(e) {
  let { sale: t, bValveOnly: n, bLoadNow: r } = e,
    i = t.creator_clan_account_id,
    a = H.useCallback(
      (e) => {
        if (e.type === `game`)
          return (0, U.jsx)(oe, {
            curator_clanid: i,
            children: (0, U.jsx)(tt, {
              appid: e.id,
              feature: `home-sale-crosspromo`,
            }),
          });
      },
      [i],
    );
  return (0, U.jsx)(I, {
    feature: `home-sale-crosspromo`,
    children: (0, U.jsx)(x, {
      value: a,
      children: (0, U.jsx)(w, {
        value: !0,
        children: (0, U.jsx)(C, {
          value: !0,
          children: (0, U.jsx)(de, { sale: t, bValveOnly: n, bLoadNow: r }),
        }),
      }),
    }),
  });
}
function ht(e) {
  let t = R(),
    n = H.useMemo(() => {
      let t = new Set();
      for (let n of e ?? [])
        for (let e of n.capsules ?? [])
          e.type === `game` && e.id && t.add(e.id);
      return [...t];
    }, [e]),
    i = H.useCallback(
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
  return r({ queries: n.map((e) => D(t, { appid: e })), combine: i });
}
function gt(e, t) {
  let n = new Set(),
    r = [];
  for (let i of e) {
    if (r.length >= ut) break;
    let e = (i.capsules ?? []).filter((e) => !n.has(e.id) && !t(e.id));
    if (e.length >= lt) {
      let t = e.slice(0, ct);
      (t.forEach((e) => n.add(e.id)), r.push({ ...i, capsules: t }));
    }
  }
  return r;
}
function $(e) {
  return e.event_gid ?? `creator_${e.creator_clan_account_id}`;
}
function _t(e) {
  let [t, n] = H.useState(() => new Set()),
    r = H.useRef(e);
  return (
    (r.current = e),
    [
      t,
      H.useCallback((e) => {
        let t = r.current,
          i = t.length ? t[e % t.length] : void 0;
        if (!i) return;
        let a = $(i);
        n((e) => (e.has(a) ? e : new Set([...e, a])));
      }, []),
    ]
  );
}
function vt(e) {
  let {
      initialData: t,
      initialDataUpdatedAt: n,
      previewTime: r,
      switches: i,
      crossPromoSales: a,
      crossPromoValveOnly: o,
      setDiscountedAppIDs: s,
    } = e,
    c = ot(t, n, r, i),
    [l, u] = O(),
    d = !!i?.as_anon && i.as_anon !== `0`,
    f = !!i?.accountid && i.accountid !== `0`,
    p = d || f,
    m = H.useMemo(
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
    h = H.useMemo(() => {
      if (!a?.length || !m || l || !s) return [];
      let e = new Set(m.map((e) => e.appid));
      return gt(
        a,
        (t) =>
          e.has(t) ||
          !s.has(t) ||
          (!p && (u.BIsGameOwned(t) || u.BIsGameIgnored(t))),
      );
    }, [a, m, l, s, p, u]),
    [g, _] = _t(h);
  W(h);
  let v = h.map((e) =>
    (0, U.jsx)(mt, { sale: e, bValveOnly: o, bLoadNow: g.has($(e)) }, $(e)),
  );
  return (0, U.jsx)(Xe, {
    rgItems: m,
    bLoadError: c.isError,
    bFrontPage: !0,
    strTheme: pt(r),
    rgPageFooters: v,
    bHasFooterActionLegend: !0,
    onNavIntent: _,
  });
}
function yt(e) {
  let t = ht(e.crossPromoSales);
  return (0, U.jsx)(y, {
    placeholderHeight: Ge,
    rootMargin: `100% 0px 100% 0px`,
    children: (0, U.jsx)(vt, { ...e, setDiscountedAppIDs: t }),
  });
}
export { yt as default };
