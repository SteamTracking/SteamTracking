/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import { It as t, ct as n, dt as r } from "./chunk~01cfc309bf.js";
import { l as i, r as a } from "./chunk~4eed35ad1f.js";
import { r as o } from "./chunk~21cdc464a1.js";
import { n as s } from "./chunk~3ea79bd96d.js";
import {
  Av as c,
  Gc as l,
  Ha as u,
  Jv as d,
  Rc as f,
  Vv as p,
  bl as m,
  cb as h,
  cd as g,
  ix as _,
  jl as v,
  wv as y,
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
  j = `w1DznW6A1RU-`,
  M = r(),
  N = -1,
  P = parseInt(T),
  F = 250;
function I(e) {
  let {
      navKey: t,
      classes: r,
      appIDs: a,
      sortOrder: s,
      scorePenaltyIfOwned: l,
      capsuleSize: u,
      maxItemCount: d,
      mapAppToCreatorClan: m,
      strFeatureFirstAppMsg: h,
      setNumberVisibleItems: g,
      bLazyRender: v = !0,
    } = e,
    b = i(910),
    x = _(),
    S = y(),
    C = n({ queries: a.map((e) => c(S, { appid: e })), combine: L }),
    T = n({ queries: a.map((e) => p(S, { appid: e })), combine: R }),
    D = C.some((e) => e === void 0),
    O = !D && !!h && b && !x && !!C[0],
    k = w.useMemo(() => {
      if (D) return a;
      let e = a.filter((e, t) => C[t]);
      return O ? [e[0], N, ...e.slice(1)] : e;
    }, [a, D, O, C]);
  w.useEffect(() => {
    D || g?.(k.length);
  }, [D, k, g]);
  let A = B(
      k,
      w.useMemo(() => new Map(a.map((e, t) => [e, T[t]])), [a, T]),
      s ?? `none`,
      l ?? 3,
    ),
    j = x;
  return (0, M.jsx)(o, {
    className: f(r, { SaleSectionCarousel: !0, [E]: !0 }),
    visibleElements: d,
    useTestScrollbar: !0,
    bLazyRenderChildren: v,
    lazyRenderPlaceholderHeight: P,
    lazyRenderPlaceholderWidth: F,
    gap: 12,
    hideArrows: !1,
    screenIsWide: b,
    navKey: t,
    bForceSimpleCarousel: j,
    children: A.map((e, t) =>
      (0, M.jsx)(
        z,
        {
          appID: e,
          size: u,
          creatorClanAccountID: m?.get(e),
          strFeaturingMsg: t == 0 && O ? h : void 0,
        },
        e,
      ),
    ),
  });
}
function L(e) {
  return e.map((e) => (e.isPending ? void 0 : !!e.data?.visible));
}
function R(e) {
  return e.map((e) => e.data);
}
function z(e) {
  let { appID: t, size: n, creatorClanAccountID: r, strFeaturingMsg: i } = e,
    a = t == N,
    { data: o } = d(a ? void 0 : { appid: t });
  if (a)
    return (0, M.jsx)(`div`, { className: f({ [D]: !0, [O]: n == `small` }) });
  if (!o) return (0, M.jsx)(`div`, { className: f(D, A) });
  let c = !!i;
  return (0, M.jsx)(`div`, {
    className: f({ [D]: !0, [k]: c, [O]: n == `small` }),
    children: (0, M.jsx)(s, {
      capsule: { id: t },
      imageType: `header`,
      bHidePlatforms: !0,
      bHideStoreHover: c,
      creatorAccountID: r,
      strDoubleCapsuleMessage: i ? h(i) : void 0,
      bPreferAssetWithoutOverride: !1,
    }),
  });
}
function B(e, t, n, r) {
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
function V(e) {
  let { url: t } = e;
  return t
    ? (0, M.jsx)(m, {
        href: t,
        className: f(j, `btnv6_grey_black btn_medium`),
        children: (0, M.jsx)(`span`, { children: h(`#StoreApp_SeeAll`) }),
      })
    : void 0;
}
function H(e) {
  let {
      title: t,
      navKey: n,
      seeAllLink: r,
      appIDs: i,
      sortOrder: o,
      scorePenaltyIfOwned: s,
      capsuleSize: c,
      bFullWidth: d,
      bLazyRender: p,
    } = e,
    m = g(r),
    y = _(),
    { panelProps: w } = a(m, `X`);
  return (0, M.jsx)(l, {
    className: f(x, d && `SM0cpitFrNE-`),
    navEntryPreferPosition: v.PREFERRED_CHILD,
    ...w,
    onSecondaryActionDescription: m ? h(`#StoreApp_SeeAll`) : void 0,
    children: (0, M.jsxs)(u, {
      children: [
        (0, M.jsxs)(`div`, {
          className: b,
          children: [
            (0, M.jsx)(`div`, { className: C, children: t }),
            !y && (0, M.jsx)(V, { url: m }),
          ],
        }),
        (0, M.jsx)(l, {
          preferredFocus: !0,
          children: (0, M.jsx)(I, {
            navKey: n,
            classes: S,
            appIDs: i,
            maxItemCount: 4,
            sortOrder: o,
            scorePenaltyIfOwned: s,
            capsuleSize: c,
            bLazyRender: p,
          }),
        }),
      ],
    }),
  });
}
export { H as default, V as n, I as t };
