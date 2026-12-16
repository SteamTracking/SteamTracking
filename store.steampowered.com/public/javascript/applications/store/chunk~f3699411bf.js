/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import { It as t, ct as n, dt as r, ut as i } from "./chunk~01cfc309bf.js";
import {
  $ as a,
  B as o,
  D as s,
  E as c,
  Kt as l,
  O as u,
  Pn as d,
  R as f,
  U as p,
  V as m,
  Vn as h,
  X as g,
  Z as _,
  _r as v,
  a as y,
  c as b,
  d as x,
  et as S,
  f as ee,
  it as te,
  j as ne,
  k as re,
  l as ie,
  nt as C,
  o as ae,
  on as oe,
  rt as w,
  s as se,
  tt as T,
  z as E,
} from "./chunk~6b8ddcaac8.js";
import { k as ce, s as D } from "./chunk~f57d770d64.js";
import {
  a as le,
  f as ue,
  n as O,
  s as k,
  u as de,
} from "./chunk~4eed35ad1f.js";
import { f as A, i as j, o as M, t as N } from "./chunk~cbbb6ae37c.js";
import { r as P } from "./chunk~f4c928a27a.js";
import { n as fe } from "./chunk~a393b9c0b6.js";
import "./chunk~21cdc464a1.js";
import { n as pe, t as me } from "./chunk~710e3cfd2f.js";
import {
  C as he,
  T as F,
  a as ge,
  c as _e,
  d as ve,
  f as ye,
  h as be,
  i as xe,
  l as Se,
  o as Ce,
  p as I,
  r as we,
  s as Te,
  t as Ee,
  u as De,
} from "./chunk~b8ca037aae.js";
import {
  c as Oe,
  f as ke,
  g as Ae,
  h as L,
  n as je,
  p as Me,
  r as Ne,
  s as R,
  t as Pe,
  u as Fe,
} from "./chunk~3720b337f3.js";
import { t as Ie } from "./chunk~379edc388d.js";
import {
  $v as Le,
  Eb as z,
  Gv as B,
  Hv as V,
  Qc as H,
  R as Re,
  Sx as ze,
  Tx as Be,
  Uv as U,
  Wv as Ve,
  Xv as He,
  YS as Ue,
  Yv as We,
  bt as Ge,
  ey as Ke,
  ny as W,
  yx as G,
  zv as K,
} from "./main.js";
async function q(e, t = 1e3) {
  return await new Promise((n, r) => {
    let i = new Image();
    ((i.src = e),
      (i.onload = () => n(`success`)),
      (i.onerror = () => n(`error`)),
      t > 0 && window.setTimeout(() => n(`timeout`), t));
  });
}
var J = e(t(), 1);
async function Y(e, t, n, r, i) {
  let { queryClient: a, storeItemLoader: o } = e,
    l = s(t, n),
    u = n.prefer_assets_without_overrides ? U : V,
    d = r.flatMap((e) => {
      let t = v(e);
      return t ? [t] : [];
    }),
    f = await Promise.all(
      d.map(async (e) => {
        try {
          let [t, n, r] = await Promise.all([
            a.fetchQuery(W(o, e)),
            a.fetchQuery(B(o, e)),
            a.fetchQuery(u(o, e)),
          ]);
          if (!n?.visible || c(t, l)) return;
          let i = r,
            s = N(n, r, `header`);
          if (s) {
            let [e, t] = await Promise.all([
              a.fetchQuery(B(o, s)),
              a.fetchQuery(u(o, s)),
            ]);
            e?.visible && (i = t);
          }
          return i ? A(i, !0)[0] : void 0;
        } catch {
          return;
        }
      }),
    );
  for (let e of f.filter((e) => !!e).slice(0, i)) q(e, 0);
}
async function X(e, t, n, r = qe(t, n)) {
  let { queryClient: i, storeItemLoader: a } = e,
    o = t.prefer_assets_without_overrides ? U : V,
    s = n.flatMap((e) => {
      let t = v(e);
      return t ? [t] : [];
    });
  if (
    (await Promise.all([
      i.ensureQueryData(M()).catch(() => void 0),
      ...s.flatMap((e) => [
        i.prefetchQuery(B(a, e)),
        i.prefetchQuery(o(a, e)),
        i.prefetchQuery(We(a, e)),
        i.prefetchQuery(Ke(a, e)),
        i.prefetchQuery(Le(a, e)),
        i.prefetchQuery(W(a, e)),
        ...(r ? [i.prefetchQuery(Ve(a, e)), i.prefetchQuery(He(a, e))] : []),
      ]),
    ]),
    !Se(t))
  )
    return;
  let c = new Set();
  for (let e of s) {
    let t = i.getQueryData(B(a, e).queryKey)?.related_items?.parent_appid;
    t && c.add(t);
  }
  await Promise.all(Array.from(c, (e) => i.prefetchQuery(B(a, { appid: e }))));
}
function qe(e, t) {
  return t.length === 1
    ? !0
    : e.capsule_style_per_row_array
      ? e.capsule_style_per_row_array.includes(`fullrow`)
      : De(e, !1);
}
var Je = J.createContext(10),
  Ye = 500;
function Xe(e, t) {
  let n = J.useContext(Je),
    r = J.useRef(void 0),
    i = J.useCallback(() => {
      (window.clearTimeout(r.current), (r.current = void 0));
    }, []),
    a = J.useCallback(() => {
      r.current === void 0 &&
        n !== null &&
        e &&
        t &&
        (r.current = window.setTimeout(() => {
          ((r.current = void 0), Re().MarkEventShown(t, e, n));
        }, Ye));
    }, [e, t, n]);
  return (J.useEffect(() => i, [i]), { onEnter: a, onLeave: i });
}
var Ze = J.createContext(void 0),
  Qe = J.createContext(void 0);
function $e(e) {
  return (
    (D(e) || !!e.sale_tag_filter) &&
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
  let i = J.useContext(Ze),
    a = J.useContext(j),
    o = J.useContext(Qe),
    s = J.useMemo(
      () =>
        o ?? (a ? e.GetSaleSectionIncludingFooterSections().indexOf(a) : -1),
      [e, a, o],
    ),
    c = J.useId(),
    l = ve(t, 0, r) || n?.length || 0,
    u = J.useMemo(() => {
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
    J.useEffect(() => {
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
      Frame: a = _e,
      nMaxCapsules: o,
    } = e,
    s = G(),
    c = te(t, n),
    d = l(),
    { nMaxCapsulesPerRow: f, bScreenIsWide: p } = de(n.section_type),
    m = J.useContext(ue),
    h = J.useContext(le),
    g = ie(t, n, !0),
    _ = tt(t, n, g, s),
    { capsules: v, nHiddenCapsules: x } = re(t, n, _, void 0, !0),
    S = o ? v?.slice(0, o) : v,
    C = J.useMemo(() => he(n, S?.length), [n, S?.length]),
    oe = it(C, S),
    w = b(t, n),
    T = ee(t, n),
    [E, D] = J.useState(0),
    O = I(C, s),
    k = m && !p && !s && ce(n),
    A = k ? st(C, O, s) : void 0;
  if (ae(t, n) === `personalized_carousel`) {
    let e = y(t, n, w);
    if (e === void 0)
      return (0, Z.jsx)(P, { capsules_per_row: O, swipe_row: A });
    if (e === null || (v && v.length < ne(n) && !d)) return null;
  }
  let j;
  if (!S) j = (0, Z.jsx)(P, { capsules_per_row: O, swipe_row: A });
  else {
    let e = Te({
        saleEvent: t,
        section: C,
        capsules: S,
        language: r,
        bInGamepadUI: s,
        nMaxCapsulesPerRow: f,
        bScreenIsWide: p,
        nShowAdditionalRows: E,
        bPaginationPills: m,
        bDropShortLastCarouselPage: h,
      }),
      { content: i, bAdditionalContent: a } = be({
        ...e,
        fnBCapsuleHasNoTallArt: oe,
      });
    if (((j = i), !j && !d)) return null;
    j &&
      a &&
      (j = (0, Z.jsxs)(Z.Fragment, {
        children: [
          j,
          (0, Z.jsx)(Ce, {
            section: C,
            nRowsWithNext: F(C, E) + 1,
            nCapsules: S.length,
            rgRowSizes: O,
            onShowMore: () => D(E + ge(n)),
          }),
        ],
      }));
  }
  let { feature: M, depth: N } = xe(n, t, T);
  return (0, Z.jsx)(Ge, {
    feature: M,
    depth: N,
    children: (0, Z.jsxs)(a, {
      event: t,
      section: n,
      language: r,
      bInGamepadUI: s,
      placeholderHeight: (k ? nt : ct(C, S?.length ?? 0, O)) + `px`,
      nHiddenCapsules: x,
      personalizedCarousels: w,
      promotedSaleEvent: i,
      title: c?.strTitle,
      subtitle: c?.strDescription,
      children: [
        (0, Z.jsx)(se, { event: t, section: n }),
        (0, Z.jsx)(u, { capsules: g }),
        j,
      ],
    }),
  });
}
function it(e, t) {
  let r = K(),
    i = e.prefer_assets_without_overrides ? U : V,
    a = e.fallback_tall_half_capsule
      ? (t ?? []).filter((e) => `appid` in (v(e) ?? {}))
      : [],
    o = n({ queries: a.map((e) => i(r, v(e))) }),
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
    : ye(e, n)[0] === `tall`
      ? `tall_capsule`
      : `capsule`;
}
function ct(e, t, n) {
  let r = 0;
  if (n.length > 0) for (let e = t; e > 0; r++) e -= n[r % n.length];
  let i = Math.min(r, F(e, 0));
  return Math.max(1, i) * nt;
}
function lt(e) {
  let { bLoadNow: t = !1, ...r } = e,
    { event: i, section: a } = r,
    o = Ue(ze.LANGUAGE),
    s = J.useMemo(() => S(a), [a]),
    [c] = x(w),
    l = n({ queries: s.map((e) => ({ ...Q(e, o), enabled: !1 })) }),
    u = L(s, !0),
    f = s.map((e, t) => (E(e) ? u[t].data : l[t].data)),
    m = s.some((e, t) => (ut(e) && l[t].isPending) || u[t].bPending),
    [h] = J.useState(m);
  if (C(a).length <= 1 || m) {
    let e = s[0] ?? a,
      n = f[0],
      c = (0, Z.jsx)($, {
        ...r,
        section: e,
        bPageItems: !p(a),
        promotedSaleEvent: n,
        bPending: m,
        strForcedLayout: null,
        bDrawAtOnce: h,
      }),
      l = p(a) ? (0, Z.jsx)(ft, { section: e, children: c }) : c,
      u = (0, Z.jsx)(dt, {
        event: i,
        rgSlideSections: s,
        eLanguage: o,
        strForcedLayout: null,
        bSideBySide: p(a),
      }),
      d = m
        ? (0, Z.jsxs)(Z.Fragment, {
            children: [
              l,
              t ? u : (0, Z.jsx)(pe, { rootMargin: k, children: u }),
            ],
          })
        : l;
    return !m && T(e, n) !== null
      ? d
      : (0, Z.jsx)(pt, {
          ...r,
          rgLayouts: [g(e, n, null)],
          strHeading: R([n]),
          children: d,
        });
  }
  let _ = s.flatMap((e, t) => {
    let n = f[t];
    return T(e, n) === null ? [{ slide: e, promotedSaleEvent: n }] : [];
  });
  if (_.length === 0)
    return (0, Z.jsx)($, {
      ...r,
      section: s[0],
      promotedSaleEvent: f[0],
      bPending: !1,
      strForcedLayout: null,
      bDrawAtOnce: h,
    });
  let v = _.map(({ slide: e, promotedSaleEvent: t }, n) =>
      (0, Z.jsx)(
        $,
        {
          ...r,
          section: e,
          promotedSaleEvent: t,
          bPending: !1,
          strForcedLayout: null,
          bDrawAtOnce: h,
        },
        n,
      ),
    ),
    y = p(a);
  return (0, Z.jsx)(pt, {
    ...r,
    rgLayouts: _.map(({ slide: e, promotedSaleEvent: t }) => g(e, t, null)),
    strHeading: R(_.map(({ promotedSaleEvent: e }) => e)),
    children: y
      ? (0, Z.jsx)(`div`, {
          className: H(d, Me),
          children: v.map((e, t) =>
            (0, Z.jsx)(ft, { section: _[t].slide, children: e }, t),
          ),
        })
      : (0, Z.jsx)(Ee, { event: i, section: a, rgSlides: v }),
  });
}
function ut(e) {
  let t = C(e)[0];
  return !!t?.event_gid && !!t.clan_account_id;
}
function Q(e, t) {
  let n = C(e)[0];
  return {
    ...we(
      {
        clanAccountID: n?.clan_account_id ?? 0,
        strEventGID: n?.event_gid ?? ``,
        eLanguage: t,
      },
      Ae,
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
  (n({ queries: r.map((e) => Q(e, a)) }), L(r));
  let c = i(),
    l = K();
  return (
    J.useEffect(() => {
      let e = { queryClient: c, storeItemLoader: l };
      r.forEach((n, r) => {
        let i = n.capsules ?? [];
        if (i.length && (X(e, n, i), r === 0 || s)) {
          let r = _(g(n, void 0, o));
          Y(e, t, n, i, r);
        }
      });
    }, [t, r, o, s, c, l]),
    null
  );
}
function ft(e) {
  let { section: t, children: n } = e,
    r = C(t)[0]?.comparison_label;
  return (0, Z.jsxs)(`div`, {
    className: Fe,
    children: [
      r && (0, Z.jsx)(`div`, { className: `P1C9O-r-7FI-`, children: r }),
      n,
    ],
  });
}
function pt(e) {
  let { section: t, language: n, rgLayouts: r, strHeading: i, children: s } = e,
    c = J.useContext(Ne),
    l = a(t, n);
  if (f(t) || (!l && i && mt(r)) || (!l && (!r.some(o) || (c && !i))))
    return (0, Z.jsx)(Z.Fragment, { children: s });
  let u = i;
  return (
    l
      ? (u = l)
      : u == null &&
        Be.logged_in &&
        (u = z(`#Sale_CrossPromoSale_EventCapsuleHeading_Recommended`)),
    (0, Z.jsx)(ht, {
      ...e,
      strHeading: u,
      bOneSlide: r.length === 1,
      children: (0, Z.jsx)(je, { value: !0, children: s }),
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
    s = G(),
    [c, l] = J.useState(null);
  return (0, Z.jsxs)(`div`, {
    className: H(d, ke),
    children: [
      (0, Z.jsxs)(`div`, {
        className: h,
        children: [
          (0, Z.jsx)(oe, {
            section: n,
            event: t,
            language: r,
            promotedSale: null,
            title: i || z(`#Sale_CrossPromoSale_EventCapsuleHeading`),
          }),
          s &&
            c &&
            (0, Z.jsx)(O, { label: c.strLabel, shown: c.bShown, button: `X` }),
        ],
      }),
      (0, Z.jsx)(Pe, { value: a ? l : null, children: o }),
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
    l = G(),
    u = C(t)[0],
    d = Xe(u?.clan_account_id, u?.event_gid),
    f = g(t, r, a),
    p = _(f),
    h = l ? 2 : p,
    v = m(f),
    y = J.useMemo(
      () => ({
        ...t,
        capsules_per_row_array: [h],
        show_as_carousel: v ? !0 : t.show_as_carousel,
        carousel_rows: v ? 1 : t.carousel_rows,
      }),
      [t, h, v],
    );
  if (i) return (0, Z.jsx)(P, { capsules_per_row: I(y, l) });
  if (T(t, r) !== null) return null;
  let b = (0, Z.jsx)(rt, {
      ...c,
      section: y,
      language: n,
      promotedSaleEvent: r ?? void 0,
      Frame: Oe[f],
      nMaxCapsules: v ? (s ? 12 : p) : void 0,
    }),
    x = o ? (0, Z.jsx)(me, { enabled: !1, children: b }) : b;
  return u?.event_gid ? (0, Z.jsx)(fe, { ...d, children: x }) : x;
}
function gt(e, t) {
  return {
    ...Ie(`crosspromotesalepage`, ``),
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
  Y as c,
  Q as i,
  q as l,
  ht as n,
  Je as o,
  lt as r,
  X as s,
  gt as t,
};
