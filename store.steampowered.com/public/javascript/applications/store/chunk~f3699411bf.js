/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import { It as t, ct as n, dt as r, ut as i } from "./chunk~01cfc309bf.js";
import {
  $t as a,
  B as o,
  Dn as s,
  F as c,
  H as l,
  Pn as u,
  Q as d,
  U as f,
  V as p,
  W as m,
  Z as h,
  a as g,
  c as _,
  d as v,
  et as y,
  f as b,
  it as x,
  l as ee,
  m as te,
  nt as S,
  o as ne,
  p as re,
  rt as C,
  s as ie,
  tt as w,
  ur as T,
  v as ae,
  y as oe,
  zt as se,
} from "./chunk~6b8ddcaac8.js";
import { A as ce, s as E } from "./chunk~f57d770d64.js";
import {
  a as le,
  f as ue,
  n as D,
  s as O,
  u as de,
} from "./chunk~4eed35ad1f.js";
import { f as k, i as fe, o as A, t as pe } from "./chunk~cbbb6ae37c.js";
import { r as j } from "./chunk~f4c928a27a.js";
import "./chunk~21cdc464a1.js";
import { n as me, t as he } from "./chunk~710e3cfd2f.js";
import {
  C as ge,
  T as M,
  a as _e,
  c as ve,
  d as ye,
  f as be,
  h as xe,
  i as Se,
  l as Ce,
  o as we,
  p as N,
  r as Te,
  s as Ee,
  t as De,
  u as Oe,
} from "./chunk~b8ca037aae.js";
import {
  c as ke,
  f as Ae,
  g as je,
  h as P,
  n as Me,
  p as Ne,
  r as Pe,
  s as F,
  t as Fe,
  u as Ie,
} from "./chunk~3720b337f3.js";
import { t as Le } from "./chunk~379edc388d.js";
import {
  Av as I,
  Dv as L,
  Fv as Re,
  Ov as R,
  PS as ze,
  Pv as Be,
  Rc as z,
  Rv as Ve,
  Vv as B,
  _t as He,
  cb as V,
  ix as H,
  kv as Ue,
  sx as We,
  ux as Ge,
  wv as U,
  zv as Ke,
} from "./main.js";
async function W(e, t = 1e3) {
  return await new Promise((n, r) => {
    let i = new Image();
    ((i.src = e),
      (i.onload = () => n(`success`)),
      (i.onerror = () => n(`error`)),
      t > 0 && window.setTimeout(() => n(`timeout`), t));
  });
}
var G = e(t(), 1);
async function K(e, t, n, r, i) {
  let { queryClient: a, storeItemLoader: o } = e,
    s = b(t, n),
    c = n.prefer_assets_without_overrides ? R : L,
    l = r.flatMap((e) => {
      let t = T(e);
      return t ? [t] : [];
    }),
    u = await Promise.all(
      l.map(async (e) => {
        try {
          let [t, n, r] = await Promise.all([
            a.fetchQuery(B(o, e)),
            a.fetchQuery(I(o, e)),
            a.fetchQuery(c(o, e)),
          ]);
          if (!n?.visible || v(t, s)) return;
          let i = r,
            l = pe(n, r, `header`);
          if (l) {
            let [e, t] = await Promise.all([
              a.fetchQuery(I(o, l)),
              a.fetchQuery(c(o, l)),
            ]);
            e?.visible && (i = t);
          }
          return i ? k(i, !0)[0] : void 0;
        } catch {
          return;
        }
      }),
    );
  for (let e of u.filter((e) => !!e).slice(0, i)) W(e, 0);
}
async function q(e, t, n, r = qe(t, n)) {
  let { queryClient: i, storeItemLoader: a } = e,
    o = t.prefer_assets_without_overrides ? R : L,
    s = n.flatMap((e) => {
      let t = T(e);
      return t ? [t] : [];
    });
  if (
    (await Promise.all([
      i.ensureQueryData(A()).catch(() => void 0),
      ...s.flatMap((e) => [
        i.prefetchQuery(I(a, e)),
        i.prefetchQuery(o(a, e)),
        i.prefetchQuery(Be(a, e)),
        i.prefetchQuery(Ke(a, e)),
        i.prefetchQuery(Ve(a, e)),
        i.prefetchQuery(B(a, e)),
        ...(r ? [i.prefetchQuery(Ue(a, e)), i.prefetchQuery(Re(a, e))] : []),
      ]),
    ]),
    !Ce(t))
  )
    return;
  let c = new Set();
  for (let e of s) {
    let t = i.getQueryData(I(a, e).queryKey)?.related_items?.parent_appid;
    t && c.add(t);
  }
  await Promise.all(Array.from(c, (e) => i.prefetchQuery(I(a, { appid: e }))));
}
function qe(e, t) {
  return t.length === 1
    ? !0
    : e.capsule_style_per_row_array
      ? e.capsule_style_per_row_array.includes(`fullrow`)
      : Oe(e, !1);
}
var Je = G.createContext(void 0),
  Ye = G.createContext(void 0);
function Xe(e) {
  return (
    (E(e) || !!e.sale_tag_filter) &&
    !e.enable_faceted_browsing &&
    !e.disable_visibility_tracking &&
    e.section_type !== `trailercarousel`
  );
}
function Ze(e, t, n, r) {
  let i = [],
    a = [];
  for (let n of e) (t(n) ? a : i).push(n);
  return a.length ? (r && i.length < n ? i : i.concat(a)) : e;
}
function Qe(e, t, n, r) {
  let i = G.useContext(Je),
    a = G.useContext(fe),
    o = G.useContext(Ye),
    s = G.useMemo(
      () =>
        o ?? (a ? e.GetSaleSectionIncludingFooterSections().indexOf(a) : -1),
      [e, a, o],
    ),
    c = G.useId(),
    l = ye(t, 0, r) || n?.length || 0,
    u = G.useMemo(() => {
      if (!i || !n || s < 0) return n;
      let e = Xe(t)
        ? Ze(
            n,
            (e) => i.BSeenAbove(e, s),
            l,
            !!t.visibility_tracking_drop_duplicates,
          )
        : n;
      return (i.SetFirstPage(c, s, e.slice(0, l)), e);
    }, [i, n, s, t, l, c]);
  return (
    G.useEffect(() => {
      if (!(!i || !u || s < 0))
        return (i.SetFirstPage(c, s, u.slice(0, l)), () => i.Remove(c));
    }, [i, u, s, l, c]),
    u
  );
}
var J = r(),
  Y = 250;
function X(e) {
  let {
      event: t,
      section: n,
      language: r,
      promotedSaleEvent: i,
      Frame: a = ve,
      nMaxCapsules: o,
    } = e,
    s = H(),
    l = se(),
    { nMaxCapsulesPerRow: u, bScreenIsWide: d } = de(n.section_type),
    f = G.useContext(ue),
    p = G.useContext(le),
    m = ee(t, n, !0),
    h = Qe(t, n, m, s),
    { capsules: v, nHiddenCapsules: y } = te(t, n, h, void 0, !0),
    b = o ? v?.slice(0, o) : v,
    x = G.useMemo(() => ge(n, b?.length), [n, b?.length]),
    S = $e(x, b),
    C = _(t, n),
    w = oe(t, n),
    [T, ae] = G.useState(0),
    E = N(x, s),
    D = f && !d && !s && ce(n),
    O = D ? nt(x, E, s) : void 0;
  if (ne(t, n) === `personalized_carousel`) {
    let e = g(t, n, C);
    if (e === void 0)
      return (0, J.jsx)(j, { capsules_per_row: E, swipe_row: O });
    if (e === null || (v && v.length < c(n) && !l)) return null;
  }
  let k;
  if (!b) k = (0, J.jsx)(j, { capsules_per_row: E, swipe_row: O });
  else {
    let e = Ee({
        saleEvent: t,
        section: x,
        capsules: b,
        language: r,
        bInGamepadUI: s,
        nMaxCapsulesPerRow: u,
        bScreenIsWide: d,
        nShowAdditionalRows: T,
        bPaginationPills: f,
        bDropShortLastCarouselPage: p,
      }),
      { content: i, bAdditionalContent: a } = xe({
        ...e,
        fnBCapsuleHasNoTallArt: S,
      });
    if (((k = i), !k && !l)) return null;
    k &&
      a &&
      (k = (0, J.jsxs)(J.Fragment, {
        children: [
          k,
          (0, J.jsx)(we, {
            section: x,
            nRowsWithNext: M(x, T) + 1,
            nCapsules: b.length,
            rgRowSizes: E,
            onShowMore: () => ae(T + _e(n)),
          }),
        ],
      }));
  }
  let { feature: fe, depth: A } = Se(n, t, w);
  return (0, J.jsx)(He, {
    feature: fe,
    depth: A,
    children: (0, J.jsxs)(a, {
      event: t,
      section: n,
      language: r,
      bInGamepadUI: s,
      placeholderHeight: (D ? Y : rt(x, b?.length ?? 0, E)) + `px`,
      nHiddenCapsules: y,
      personalizedCarousels: C,
      promotedSaleEvent: i,
      children: [
        (0, J.jsx)(ie, { event: t, section: n }),
        (0, J.jsx)(re, { capsules: m }),
        k,
      ],
    }),
  });
}
function $e(e, t) {
  let r = U(),
    i = e.prefer_assets_without_overrides ? R : L,
    a = e.fallback_tall_half_capsule
      ? (t ?? []).filter((e) => `appid` in (T(e) ?? {}))
      : [],
    o = n({ queries: a.map((e) => i(r, T(e))) }),
    s = e.fallback_tall_half_capsule === `no_store_vertical`,
    c = new Set(
      a.filter((e, t) => {
        let n = o[t].data;
        return !!n && (s ? !n.hero_capsule : !tt(n));
      }),
    );
  return (e) => c.has(e);
}
var et = `portrait.png`;
function tt(e) {
  return !!e.hero_capsule || (!!e.library_capsule && e.library_capsule !== et);
}
function nt(e, t, n) {
  return t[0] === 1
    ? { width: `80vw`, height: `320px` }
    : be(e, n)[0] === `tall`
      ? `tall_capsule`
      : `capsule`;
}
function rt(e, t, n) {
  let r = 0;
  if (n.length > 0) for (let e = t; e > 0; r++) e -= n[r % n.length];
  let i = Math.min(r, M(e, 0));
  return Math.max(1, i) * Y;
}
function it(e) {
  let { bLoadNow: t = !1, ...r } = e,
    { event: i, section: a } = r,
    o = ze(We.LANGUAGE),
    c = G.useMemo(() => w(a), [a]),
    [l] = ae(x),
    u = n({ queries: c.map((e) => ({ ...Q(e, o), enabled: !1 })) }),
    d = P(c, !0),
    f = c.map((e, t) => (p(e) ? d[t].data : u[t].data)),
    g = c.some((e, t) => (Z(e) && u[t].isPending) || d[t].bPending),
    [_] = G.useState(g);
  if (C(a).length <= 1 || g) {
    let e = c[0] ?? a,
      n = f[0],
      s = (0, J.jsx)($, {
        ...r,
        section: e,
        bPageItems: !m(a),
        promotedSaleEvent: n,
        bPending: g,
        strForcedLayout: null,
        bDrawAtOnce: _,
      }),
      l = m(a) ? (0, J.jsx)(ot, { section: e, children: s }) : s,
      u = (0, J.jsx)(at, {
        event: i,
        rgSlideSections: c,
        eLanguage: o,
        strForcedLayout: null,
        bSideBySide: m(a),
      }),
      d = g
        ? (0, J.jsxs)(J.Fragment, {
            children: [
              l,
              t ? u : (0, J.jsx)(me, { rootMargin: O, children: u }),
            ],
          })
        : l;
    return !g && S(e, n) !== null
      ? d
      : (0, J.jsx)(st, {
          ...r,
          rgLayouts: [h(e, n, null)],
          strHeading: F([n]),
          children: d,
        });
  }
  let v = c.flatMap((e, t) => {
    let n = f[t];
    return S(e, n) === null ? [{ slide: e, promotedSaleEvent: n }] : [];
  });
  if (v.length === 0)
    return (0, J.jsx)($, {
      ...r,
      section: c[0],
      promotedSaleEvent: f[0],
      bPending: !1,
      strForcedLayout: null,
      bDrawAtOnce: _,
    });
  let y = v.map(({ slide: e, promotedSaleEvent: t }, n) =>
      (0, J.jsx)(
        $,
        {
          ...r,
          section: e,
          promotedSaleEvent: t,
          bPending: !1,
          strForcedLayout: null,
          bDrawAtOnce: _,
        },
        n,
      ),
    ),
    b = m(a);
  return (0, J.jsx)(st, {
    ...r,
    rgLayouts: v.map(({ slide: e, promotedSaleEvent: t }) => h(e, t, null)),
    strHeading: F(v.map(({ promotedSaleEvent: e }) => e)),
    children: b
      ? (0, J.jsx)(`div`, {
          className: z(s, Ne),
          children: y.map((e, t) =>
            (0, J.jsx)(ot, { section: v[t].slide, children: e }, t),
          ),
        })
      : (0, J.jsx)(De, { event: i, section: a, rgSlides: y }),
  });
}
function Z(e) {
  let t = C(e)[0];
  return !!t?.event_gid && !!t.clan_account_id;
}
function Q(e, t) {
  let n = C(e)[0];
  return {
    ...Te(
      {
        clanAccountID: n?.clan_account_id ?? 0,
        strEventGID: n?.event_gid ?? ``,
        eLanguage: t,
      },
      je,
    ),
    enabled: Z(e),
  };
}
function at(e) {
  let {
    event: t,
    rgSlideSections: r,
    eLanguage: a,
    strForcedLayout: o,
    bSideBySide: s,
  } = e;
  (n({ queries: r.map((e) => Q(e, a)) }), P(r));
  let c = i(),
    l = U();
  return (
    G.useEffect(() => {
      let e = { queryClient: c, storeItemLoader: l };
      r.forEach((n, r) => {
        let i = n.capsules ?? [];
        if (i.length && (q(e, n, i), r === 0 || s)) {
          let r = d(h(n, void 0, o));
          K(e, t, n, i, r);
        }
      });
    }, [t, r, o, s, c, l]),
    null
  );
}
function ot(e) {
  let { section: t, children: n } = e,
    r = C(t)[0]?.comparison_label;
  return (0, J.jsxs)(`div`, {
    className: Ie,
    children: [
      r && (0, J.jsx)(`div`, { className: `P1C9O-r-7FI-`, children: r }),
      n,
    ],
  });
}
function st(e) {
  let { section: t, language: n, rgLayouts: r, strHeading: i, children: a } = e,
    s = G.useContext(Pe),
    c = y(t, n);
  if (o(t) || (!c && i && ct(r)) || (!c && (!r.some(l) || (s && !i))))
    return (0, J.jsx)(J.Fragment, { children: a });
  let u = i;
  return (
    c
      ? (u = c)
      : u == null &&
        Ge.logged_in &&
        (u = V(`#Sale_CrossPromoSale_EventCapsuleHeading_Recommended`)),
    (0, J.jsx)(lt, {
      ...e,
      strHeading: u,
      bOneSlide: r.length === 1,
      children: (0, J.jsx)(Me, { value: !0, children: a }),
    })
  );
}
function ct(e) {
  return e.length === 1 && e[0] === `event_capsule`;
}
function lt(e) {
  let {
      event: t,
      section: n,
      language: r,
      strHeading: i,
      bOneSlide: o,
      children: c,
    } = e,
    l = H(),
    [d, f] = G.useState(null);
  return (0, J.jsxs)(`div`, {
    className: z(s, Ae),
    children: [
      (0, J.jsxs)(`div`, {
        className: u,
        children: [
          (0, J.jsx)(a, {
            section: n,
            event: t,
            language: r,
            promotedSale: null,
            title: i || V(`#Sale_CrossPromoSale_EventCapsuleHeading`),
          }),
          l &&
            d &&
            (0, J.jsx)(D, { label: d.strLabel, shown: d.bShown, button: `X` }),
        ],
      }),
      (0, J.jsx)(Fe, { value: o ? f : null, children: c }),
    ],
  });
}
function $(e) {
  let {
      section: t,
      language: n,
      promotedSaleEvent: r,
      bPending: i,
      strForcedLayout: a,
      bDrawAtOnce: o = !1,
      bPageItems: s = !1,
      ...c
    } = e,
    l = H(),
    u = h(t, r, a),
    p = d(u),
    m = l ? 2 : p,
    g = f(u),
    _ = G.useMemo(
      () => ({
        ...t,
        capsules_per_row_array: [m],
        show_as_carousel: g ? !0 : t.show_as_carousel,
        carousel_rows: g ? 1 : t.carousel_rows,
      }),
      [t, m, g],
    );
  if (i) return (0, J.jsx)(j, { capsules_per_row: N(_, l) });
  if (S(t, r) !== null) return null;
  let v = (0, J.jsx)(X, {
    ...c,
    section: _,
    language: n,
    promotedSaleEvent: r ?? void 0,
    Frame: ke[u],
    nMaxCapsules: g ? (s ? 12 : p) : void 0,
  });
  return o ? (0, J.jsx)(he, { enabled: !1, children: v }) : v;
}
function ut(e, t) {
  return {
    ...Le(`crosspromotesalepage`, ``),
    sale_page_cross_promo_sales: e,
    use_random_order: !1,
    show_as_carousel: !0,
    sale_page_cross_promo_layout: t,
    capsules_per_row_array: [4],
    carousel_rows: 1,
  };
}
export { X as a, W as c, Q as i, lt as n, q as o, it as r, K as s, ut as t };
