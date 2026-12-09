/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import { It as t, ct as n, dt as r } from "./chunk~01cfc309bf.js";
import { l as i, r as a } from "./chunk~4eed35ad1f.js";
import { r as o } from "./chunk~21cdc464a1.js";
import { n as s } from "./chunk~3ea79bd96d.js";
import {
  Ev as c,
  Fc as l,
  Hc as u,
  Lv as d,
  Ol as f,
  Va as p,
  Wv as m,
  ad as h,
  bv as g,
  ex as _,
  sb as v,
  xa as y,
} from "./main.js";
var b = `suuwCJznXS8-`,
  x = `_4fKmv-vjN18-`,
  S = `aKpddDUlQK8-`,
  C = `ZNuS9-eoo7g-`,
  w = e(t(), 1),
  T = `168px`,
  E = `_1wwZyQdn6xU-`,
  D = `NAAZ7Bod5ME-`,
  O = `gwjlwW1LUMg-`,
  k = `YJubucvqj5U-`,
  A = `_2WFQauzr4Wk-`,
  j = r(),
  M = -1,
  N = parseInt(T),
  P = 250;
function F(e) {
  let {
      navKey: t,
      classes: r,
      appIDs: a,
      sortOrder: s,
      scorePenaltyIfOwned: u,
      capsuleSize: f,
      maxItemCount: p,
      mapAppToCreatorClan: m,
      strFeatureFirstAppMsg: h,
      setNumberVisibleItems: v,
      bLazyRender: y = !0,
    } = e,
    b = i(910),
    x = _(),
    S = g(),
    C = n({ queries: a.map((e) => c(S, { appid: e })), combine: I }),
    T = n({ queries: a.map((e) => d(S, { appid: e })), combine: L }),
    D = C.some((e) => e === void 0),
    O = !D && !!h && b && !x && !!C[0],
    k = w.useMemo(() => {
      if (D) return a;
      let e = a.filter((e, t) => C[t]);
      return O ? [e[0], M, ...e.slice(1)] : e;
    }, [a, D, O, C]);
  w.useEffect(() => {
    D || v?.(k.length);
  }, [D, k, v]);
  let A = z(
      k,
      w.useMemo(() => new Map(a.map((e, t) => [e, T[t]])), [a, T]),
      s ?? `none`,
      u ?? 3,
    ),
    F = x;
  return (0, j.jsx)(o, {
    className: l(r, { SaleSectionCarousel: !0, [E]: !0 }),
    visibleElements: p,
    useTestScrollbar: !0,
    bLazyRenderChildren: y,
    lazyRenderPlaceholderHeight: N,
    lazyRenderPlaceholderWidth: P,
    gap: 12,
    hideArrows: !1,
    screenIsWide: b,
    navKey: t,
    bForceSimpleCarousel: F,
    children: A.map((e, t) =>
      (0, j.jsx)(
        R,
        {
          appID: e,
          size: f,
          creatorClanAccountID: m?.get(e),
          strFeaturingMsg: t == 0 && O ? h : void 0,
        },
        e,
      ),
    ),
  });
}
function I(e) {
  return e.map((e) => (e.isPending ? void 0 : !!e.data?.visible));
}
function L(e) {
  return e.map((e) => e.data);
}
function R(e) {
  let { appID: t, size: n, creatorClanAccountID: r, strFeaturingMsg: i } = e,
    a = t == M,
    { data: o } = m(a ? void 0 : { appid: t });
  if (a)
    return (0, j.jsx)(`div`, { className: l({ [D]: !0, [O]: n == `small` }) });
  if (!o) return (0, j.jsx)(`div`, { className: l(D, A) });
  let c = !!i;
  return (0, j.jsx)(`div`, {
    className: l({ [D]: !0, [k]: c, [O]: n == `small` }),
    children: (0, j.jsx)(s, {
      capsule: { id: t },
      imageType: `header`,
      bHidePlatforms: !0,
      bHideStoreHover: c,
      creatorAccountID: r,
      strDoubleCapsuleMessage: i ? v(i) : void 0,
      bPreferAssetWithoutOverride: !1,
    }),
  });
}
function z(e, t, n, r) {
  let i = w.useMemo(() => e.filter((e) => !t.get(e)?.ignored), [e, t]),
    a = w.useMemo(
      () => Array.from({ length: i.length }, () => Math.random()),
      [i.length],
    );
  return n == `shuffle`
    ? i
        .map((e, n) => ({
          id: e,
          score:
            (t.get(e)?.already_owned ? r : 0) +
            (Math.sqrt(n) + 2) * a[n] +
            Math.sqrt(n),
        }))
        .sort((e, t) => e.score - t.score)
        .map((e) => e.id)
    : n == `scored`
      ? i
          .map((e, n) => ({
            id: e,
            score: t.get(e)?.already_owned ? r + n : n,
          }))
          .sort((e, t) => e.score - t.score)
          .map((e) => e.id)
      : i;
}
function B(e) {
  let { url: t } = e;
  return t
    ? (0, j.jsx)(y, {
        href: t,
        minWidth: `max-content`,
        children: v(`#StoreApp_SeeAll`),
      })
    : void 0;
}
function V(e) {
  let {
      title: t,
      navKey: n,
      seeAllLink: r,
      appIDs: i,
      sortOrder: o,
      scorePenaltyIfOwned: s,
      capsuleSize: c,
      bFullWidth: d,
      bLazyRender: m,
    } = e,
    g = h(r),
    y = _(),
    { panelProps: w } = a(g, `X`);
  return (0, j.jsx)(u, {
    className: l(x, d && `SM0cpitFrNE-`),
    navEntryPreferPosition: f.PREFERRED_CHILD,
    ...w,
    onSecondaryActionDescription: g ? v(`#StoreApp_SeeAll`) : void 0,
    children: (0, j.jsxs)(p, {
      children: [
        (0, j.jsxs)(`div`, {
          className: b,
          children: [
            (0, j.jsx)(`div`, { className: C, children: t }),
            !y && (0, j.jsx)(B, { url: g }),
          ],
        }),
        (0, j.jsx)(u, {
          preferredFocus: !0,
          children: (0, j.jsx)(F, {
            navKey: n,
            classes: S,
            appIDs: i,
            maxItemCount: 4,
            sortOrder: o,
            scorePenaltyIfOwned: s,
            capsuleSize: c,
            bLazyRender: m,
          }),
        }),
      ],
    }),
  });
}
export { V as default, B as n, F as t };
