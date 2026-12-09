/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import { It as t, ct as n, dt as r, ut as i } from "./chunk~01cfc309bf.js";
import {
  $ as a,
  B as o,
  D as s,
  E as c,
  I as l,
  J as u,
  L as d,
  O as f,
  Q as p,
  R as m,
  Rn as h,
  Ut as g,
  X as _,
  Z as v,
  a as y,
  c as b,
  d as x,
  et as S,
  f as C,
  j as ee,
  jn as w,
  k as te,
  l as ne,
  mr as T,
  o as re,
  q as E,
  rn as D,
  s as ie,
  tt as ae,
  z as O,
} from "./chunk~6b8ddcaac8.js";
import { k as oe, s as se } from "./chunk~f57d770d64.js";
import {
  a as ce,
  f as le,
  n as k,
  s as A,
  u as ue,
} from "./chunk~4eed35ad1f.js";
import { f as j, i as M, o as N, t as P } from "./chunk~cbbb6ae37c.js";
import { r as F } from "./chunk~f4c928a27a.js";
import { n as de } from "./chunk~a393b9c0b6.js";
import "./chunk~21cdc464a1.js";
import { n as fe, t as pe } from "./chunk~710e3cfd2f.js";
import {
  C as me,
  T as I,
  a as he,
  c as ge,
  d as _e,
  f as ve,
  h as ye,
  i as be,
  l as xe,
  o as Se,
  p as L,
  r as Ce,
  s as we,
  t as Te,
  u as Ee,
} from "./chunk~b8ca037aae.js";
import {
  c as De,
  f as Oe,
  g as ke,
  h as Ae,
  n as je,
  p as Me,
  r as Ne,
  s as Pe,
  t as Fe,
  u as Ie,
} from "./chunk~3720b337f3.js";
import { t as Le } from "./chunk~379edc388d.js";
import {
  AS as Re,
  Av as ze,
  Cv as R,
  Ev as z,
  Fc as B,
  Fv as Be,
  Lv as V,
  Pv as Ve,
  Tv as He,
  _t as Ue,
  bv as H,
  ex as U,
  jv as We,
  ox as Ge,
  rx as Ke,
  sb as W,
  wv as G,
  z as qe,
} from "./main.js";
async function K(e, t = 1e3) {
  return await new Promise((n, r) => {
    let i = new Image();
    ((i.src = e),
      (i.onload = () => n(`success`)),
      (i.onerror = () => n(`error`)),
      t > 0 && window.setTimeout(() => n(`timeout`), t));
  });
}
var q = e(t(), 1);
async function J(e, t, n, r, i) {
  let { queryClient: a, storeItemLoader: o } = e,
    l = s(t, n),
    u = n.prefer_assets_without_overrides ? G : R,
    d = r.flatMap((e) => {
      let t = T(e);
      return t ? [t] : [];
    }),
    f = await Promise.all(
      d.map(async (e) => {
        try {
          let [t, n, r] = await Promise.all([
            a.fetchQuery(V(o, e)),
            a.fetchQuery(z(o, e)),
            a.fetchQuery(u(o, e)),
          ]);
          if (!n?.visible || c(t, l)) return;
          let i = r,
            s = P(n, r, `header`);
          if (s) {
            let [e, t] = await Promise.all([
              a.fetchQuery(z(o, s)),
              a.fetchQuery(u(o, s)),
            ]);
            e?.visible && (i = t);
          }
          return i ? j(i, !0)[0] : void 0;
        } catch {
          return;
        }
      }),
    );
  for (let e of f.filter((e) => !!e).slice(0, i)) K(e, 0);
}
async function Y(e, t, n, r = Je(t, n)) {
  let { queryClient: i, storeItemLoader: a } = e,
    o = t.prefer_assets_without_overrides ? G : R,
    s = n.flatMap((e) => {
      let t = T(e);
      return t ? [t] : [];
    });
  if (
    (await Promise.all([
      i.ensureQueryData(N()).catch(() => void 0),
      ...s.flatMap((e) => [
        i.prefetchQuery(z(a, e)),
        i.prefetchQuery(o(a, e)),
        i.prefetchQuery(ze(a, e)),
        i.prefetchQuery(Be(a, e)),
        i.prefetchQuery(Ve(a, e)),
        i.prefetchQuery(V(a, e)),
        ...(r ? [i.prefetchQuery(He(a, e)), i.prefetchQuery(We(a, e))] : []),
      ]),
    ]),
    !xe(t))
  )
    return;
  let c = new Set();
  for (let e of s) {
    let t = i.getQueryData(z(a, e).queryKey)?.related_items?.parent_appid;
    t && c.add(t);
  }
  await Promise.all(Array.from(c, (e) => i.prefetchQuery(z(a, { appid: e }))));
}
function Je(e, t) {
  return t.length === 1
    ? !0
    : e.capsule_style_per_row_array
      ? e.capsule_style_per_row_array.includes(`fullrow`)
      : Ee(e, !1);
}
var X = q.createContext(10),
  Ye = 500;
function Xe(e, t) {
  let n = q.useContext(X),
    r = q.useRef(void 0),
    i = q.useCallback(() => {
      (window.clearTimeout(r.current), (r.current = void 0));
    }, []),
    a = q.useCallback(() => {
      r.current === void 0 &&
        n !== null &&
        e &&
        t &&
        (r.current = window.setTimeout(() => {
          ((r.current = void 0), qe().MarkEventShown(t, e, n));
        }, Ye));
    }, [e, t, n]);
  return (q.useEffect(() => i, [i]), { onEnter: a, onLeave: i });
}
var Ze = q.createContext(void 0),
  Qe = q.createContext(void 0);
function $e(e) {
  return (
    (se(e) || !!e.sale_tag_filter) &&
    !e.enable_faceted_browsing &&
    !e.disable_visibility_tracking &&
    e.section_type !== `trailercarousel`
  );
}
function et(e, t, n, r) {
  let i = [],
    a = [];
  for (let n of e) (t(n) ? a : i).push(n);
  return a.length ? (r && i.length < n ? i : i.concat(a)) : e;
}
function tt(e, t, n, r) {
  let i = q.useContext(Ze),
    a = q.useContext(M),
    o = q.useContext(Qe),
    s = q.useMemo(
      () =>
        o ?? (a ? e.GetSaleSectionIncludingFooterSections().indexOf(a) : -1),
      [e, a, o],
    ),
    c = q.useId(),
    l = _e(t, 0, r) || n?.length || 0,
    u = q.useMemo(() => {
      if (!i || !n || s < 0) return n;
      let e = $e(t)
        ? et(
            n,
            (e) => i.BSeenAbove(e, s),
            l,
            !!t.visibility_tracking_drop_duplicates,
          )
        : n;
      return (i.SetFirstPage(c, s, e.slice(0, l)), e);
    }, [i, n, s, t, l, c]);
  return (
    q.useEffect(() => {
      if (!(!i || !u || s < 0))
        return (i.SetFirstPage(c, s, u.slice(0, l)), () => i.Remove(c));
    }, [i, u, s, l, c]),
    u
  );
}
var Z = r(),
  nt = 250;
function rt(e) {
  let {
      event: t,
      section: n,
      language: r,
      promotedSaleEvent: i,
      Frame: a = ge,
      nMaxCapsules: o,
    } = e,
    s = U(),
    c = ae(t, n),
    l = g(),
    { nMaxCapsulesPerRow: u, bScreenIsWide: d } = ue(n.section_type),
    p = q.useContext(le),
    m = q.useContext(ce),
    h = ne(t, n, !0),
    _ = tt(t, n, h, s),
    { capsules: v, nHiddenCapsules: x } = te(t, n, _, void 0, !0),
    S = o ? v?.slice(0, o) : v,
    w = q.useMemo(() => me(n, S?.length), [n, S?.length]),
    T = it(w, S),
    E = b(t, n),
    D = C(t, n),
    [O, se] = q.useState(0),
    k = L(w, s),
    A = p && !d && !s && oe(n),
    j = A ? st(w, k, s) : void 0;
  if (re(t, n) === `personalized_carousel`) {
    let e = y(t, n, E);
    if (e === void 0)
      return (0, Z.jsx)(F, { capsules_per_row: k, swipe_row: j });
    if (e === null || (v && v.length < ee(n) && !l)) return null;
  }
  let M;
  if (!S) M = (0, Z.jsx)(F, { capsules_per_row: k, swipe_row: j });
  else {
    let e = we({
        saleEvent: t,
        section: w,
        capsules: S,
        language: r,
        bInGamepadUI: s,
        nMaxCapsulesPerRow: u,
        bScreenIsWide: d,
        nShowAdditionalRows: O,
        bPaginationPills: p,
        bDropShortLastCarouselPage: m,
      }),
      { content: i, bAdditionalContent: a } = ye({
        ...e,
        fnBCapsuleHasNoTallArt: T,
      });
    if (((M = i), !M && !l)) return null;
    M &&
      a &&
      (M = (0, Z.jsxs)(Z.Fragment, {
        children: [
          M,
          (0, Z.jsx)(Se, {
            section: w,
            nRowsWithNext: I(w, O) + 1,
            nCapsules: S.length,
            rgRowSizes: k,
            onShowMore: () => se(O + he(n)),
          }),
        ],
      }));
  }
  let { feature: N, depth: P } = be(n, t, D);
  return (0, Z.jsx)(Ue, {
    feature: N,
    depth: P,
    children: (0, Z.jsxs)(a, {
      event: t,
      section: n,
      language: r,
      bInGamepadUI: s,
      placeholderHeight: (A ? nt : ct(w, S?.length ?? 0, k)) + `px`,
      nHiddenCapsules: x,
      personalizedCarousels: E,
      promotedSaleEvent: i,
      title: c?.strTitle,
      subtitle: c?.strDescription,
      children: [
        (0, Z.jsx)(ie, { event: t, section: n }),
        (0, Z.jsx)(f, { capsules: h }),
        M,
      ],
    }),
  });
}
function it(e, t) {
  let r = H(),
    i = e.prefer_assets_without_overrides ? G : R,
    a = e.fallback_tall_half_capsule
      ? (t ?? []).filter((e) => `appid` in (T(e) ?? {}))
      : [],
    o = n({ queries: a.map((e) => i(r, T(e))) }),
    s = e.fallback_tall_half_capsule === `no_store_vertical`,
    c = new Set(
      a.filter((e, t) => {
        let n = o[t].data;
        return !!n && (s ? !n.hero_capsule : !ot(n));
      }),
    );
  return (e) => c.has(e);
}
var at = `portrait.png`;
function ot(e) {
  return !!e.hero_capsule || (!!e.library_capsule && e.library_capsule !== at);
}
function st(e, t, n) {
  return t[0] === 1
    ? { width: `80vw`, height: `320px` }
    : ve(e, n)[0] === `tall`
      ? `tall_capsule`
      : `capsule`;
}
function ct(e, t, n) {
  let r = 0;
  if (n.length > 0) for (let e = t; e > 0; r++) e -= n[r % n.length];
  let i = Math.min(r, I(e, 0));
  return Math.max(1, i) * nt;
}
function lt(e) {
  let { bLoadNow: t = !1, ...r } = e,
    { event: i, section: s } = r,
    c = Re(Ke.LANGUAGE),
    l = q.useMemo(() => v(s), [s]),
    [u] = x(S),
    f = n({ queries: l.map((e) => ({ ...Q(e, c), enabled: !1 })) }),
    m = Ae(l, !0),
    h = l.map((e, t) => (d(e) ? m[t].data : f[t].data)),
    g = l.some((e, t) => (ut(e) && f[t].isPending) || m[t].bPending),
    [_] = q.useState(g);
  if (a(s).length <= 1 || g) {
    let e = l[0] ?? s,
      n = h[0],
      a = (0, Z.jsx)($, {
        ...r,
        section: e,
        bPageItems: !o(s),
        promotedSaleEvent: n,
        bPending: g,
        strForcedLayout: null,
        bDrawAtOnce: _,
      }),
      u = o(s) ? (0, Z.jsx)(ft, { section: e, children: a }) : a,
      d = (0, Z.jsx)(dt, {
        event: i,
        rgSlideSections: l,
        eLanguage: c,
        strForcedLayout: null,
        bSideBySide: o(s),
      }),
      f = g
        ? (0, Z.jsxs)(Z.Fragment, {
            children: [
              u,
              t ? d : (0, Z.jsx)(fe, { rootMargin: A, children: d }),
            ],
          })
        : u;
    return !g && p(e, n) !== null
      ? f
      : (0, Z.jsx)(pt, {
          ...r,
          rgLayouts: [E(e, n, null)],
          strHeading: Pe([n]),
          children: f,
        });
  }
  let y = l.flatMap((e, t) => {
    let n = h[t];
    return p(e, n) === null ? [{ slide: e, promotedSaleEvent: n }] : [];
  });
  if (y.length === 0)
    return (0, Z.jsx)($, {
      ...r,
      section: l[0],
      promotedSaleEvent: h[0],
      bPending: !1,
      strForcedLayout: null,
      bDrawAtOnce: _,
    });
  let b = y.map(({ slide: e, promotedSaleEvent: t }, n) =>
      (0, Z.jsx)(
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
    C = o(s);
  return (0, Z.jsx)(pt, {
    ...r,
    rgLayouts: y.map(({ slide: e, promotedSaleEvent: t }) => E(e, t, null)),
    strHeading: Pe(y.map(({ promotedSaleEvent: e }) => e)),
    children: C
      ? (0, Z.jsx)(`div`, {
          className: B(w, Me),
          children: b.map((e, t) =>
            (0, Z.jsx)(ft, { section: y[t].slide, children: e }, t),
          ),
        })
      : (0, Z.jsx)(Te, { event: i, section: s, rgSlides: b }),
  });
}
function ut(e) {
  let t = a(e)[0];
  return !!t?.event_gid && !!t.clan_account_id;
}
function Q(e, t) {
  let n = a(e)[0];
  return {
    ...Ce(
      {
        clanAccountID: n?.clan_account_id ?? 0,
        strEventGID: n?.event_gid ?? ``,
        eLanguage: t,
      },
      ke,
    ),
    enabled: ut(e),
  };
}
function dt(e) {
  let {
    event: t,
    rgSlideSections: r,
    eLanguage: a,
    strForcedLayout: o,
    bSideBySide: s,
  } = e;
  (n({ queries: r.map((e) => Q(e, a)) }), Ae(r));
  let c = i(),
    l = H();
  return (
    q.useEffect(() => {
      let e = { queryClient: c, storeItemLoader: l };
      r.forEach((n, r) => {
        let i = n.capsules ?? [];
        if (i.length && (Y(e, n, i), r === 0 || s)) {
          let r = u(E(n, void 0, o));
          J(e, t, n, i, r);
        }
      });
    }, [t, r, o, s, c, l]),
    null
  );
}
function ft(e) {
  let { section: t, children: n } = e,
    r = a(t)[0]?.comparison_label;
  return (0, Z.jsxs)(`div`, {
    className: Ie,
    children: [
      r && (0, Z.jsx)(`div`, { className: `P1C9O-r-7FI-`, children: r }),
      n,
    ],
  });
}
function pt(e) {
  let { section: t, language: n, rgLayouts: r, strHeading: i, children: a } = e,
    o = q.useContext(Ne),
    s = _(t, n);
  if (l(t) || (!s && i && mt(r)) || (!s && (!r.some(m) || (o && !i))))
    return (0, Z.jsx)(Z.Fragment, { children: a });
  let c = i;
  return (
    s
      ? (c = s)
      : c == null &&
        Ge.logged_in &&
        (c = W(`#Sale_CrossPromoSale_EventCapsuleHeading_Recommended`)),
    (0, Z.jsx)(ht, {
      ...e,
      strHeading: c,
      bOneSlide: r.length === 1,
      children: (0, Z.jsx)(je, { value: !0, children: a }),
    })
  );
}
function mt(e) {
  return e.length === 1 && e[0] === `event_capsule`;
}
function ht(e) {
  let {
      event: t,
      section: n,
      language: r,
      strHeading: i,
      bOneSlide: a,
      children: o,
    } = e,
    s = U(),
    [c, l] = q.useState(null);
  return (0, Z.jsxs)(`div`, {
    className: B(w, Oe),
    children: [
      (0, Z.jsxs)(`div`, {
        className: h,
        children: [
          (0, Z.jsx)(D, {
            section: n,
            event: t,
            language: r,
            promotedSale: null,
            title: i || W(`#Sale_CrossPromoSale_EventCapsuleHeading`),
          }),
          s &&
            c &&
            (0, Z.jsx)(k, { label: c.strLabel, shown: c.bShown, button: `X` }),
        ],
      }),
      (0, Z.jsx)(Fe, { value: a ? l : null, children: o }),
    ],
  });
}
function $(e) {
  let {
      section: t,
      language: n,
      promotedSaleEvent: r,
      bPending: i,
      strForcedLayout: o,
      bDrawAtOnce: s = !1,
      bPageItems: c = !1,
      ...l
    } = e,
    d = U(),
    f = a(t)[0],
    m = Xe(f?.clan_account_id, f?.event_gid),
    h = E(t, r, o),
    g = u(h),
    _ = d ? 2 : g,
    v = O(h),
    y = q.useMemo(
      () => ({
        ...t,
        capsules_per_row_array: [_],
        show_as_carousel: v ? !0 : t.show_as_carousel,
        carousel_rows: v ? 1 : t.carousel_rows,
      }),
      [t, _, v],
    );
  if (i) return (0, Z.jsx)(F, { capsules_per_row: L(y, d) });
  if (p(t, r) !== null) return null;
  let b = (0, Z.jsx)(rt, {
      ...l,
      section: y,
      language: n,
      promotedSaleEvent: r ?? void 0,
      Frame: De[h],
      nMaxCapsules: v ? (c ? 12 : g) : void 0,
    }),
    x = s ? (0, Z.jsx)(pe, { enabled: !1, children: b }) : b;
  return f?.event_gid ? (0, Z.jsx)(de, { ...m, children: x }) : x;
}
function gt(e, t) {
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
export {
  rt as a,
  J as c,
  Q as i,
  K as l,
  ht as n,
  X as o,
  lt as r,
  Y as s,
  gt as t,
};
