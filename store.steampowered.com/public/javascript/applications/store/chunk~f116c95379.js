/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import { It as t, ct as n, dt as r } from "./chunk~01cfc309bf.js";
import { l as i, r as a } from "./chunk~4eed35ad1f.js";
import { r as o } from "./chunk~21cdc464a1.js";
import { n as s } from "./chunk~3ea79bd96d.js";
import {
  Eb as c,
  Fa as l,
  Gl as u,
  Gv as d,
  Qc as f,
  al as p,
  io as m,
  ly as h,
  ny as g,
  wd as _,
  yx as v,
  zv as y,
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
      scorePenaltyIfOwned: c,
      capsuleSize: l,
      maxItemCount: u,
      mapAppToCreatorClan: p,
      strFeatureFirstAppMsg: m,
      setNumberVisibleItems: h,
      bLazyRender: _ = !0,
    } = e,
    b = i(910),
    x = v(),
    S = y(),
    C = n({ queries: a.map((e) => d(S, { appid: e })), combine: I }),
    T = n({ queries: a.map((e) => g(S, { appid: e })), combine: L }),
    D = C.some((e) => e === void 0),
    O = !D && !!m && b && !x && !!C[0],
    k = w.useMemo(() => {
      if (D) return a;
      let e = a.filter((e, t) => C[t]);
      return O ? [e[0], M, ...e.slice(1)] : e;
    }, [a, D, O, C]);
  w.useEffect(() => {
    D || h?.(k.length);
  }, [D, k, h]);
  let A = z(
      k,
      w.useMemo(() => new Map(a.map((e, t) => [e, T[t]])), [a, T]),
      s ?? `none`,
      c ?? 3,
    ),
    F = x;
  return (0, j.jsx)(o, {
    className: f(r, { SaleSectionCarousel: !0, [E]: !0 }),
    visibleElements: u,
    useTestScrollbar: !0,
    bLazyRenderChildren: _,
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
          size: l,
          creatorClanAccountID: p?.get(e),
          strFeaturingMsg: t == 0 && O ? m : void 0,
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
    { data: o } = h(a ? void 0 : { appid: t });
  if (a)
    return (0, j.jsx)(`div`, { className: f({ [D]: !0, [O]: n == `small` }) });
  if (!o) return (0, j.jsx)(`div`, { className: f(D, A) });
  let l = !!i;
  return (0, j.jsx)(`div`, {
    className: f({ [D]: !0, [k]: l, [O]: n == `small` }),
    children: (0, j.jsx)(s, {
      capsule: { id: t },
      imageType: `header`,
      bHidePlatforms: !0,
      bHideStoreHover: l,
      creatorAccountID: r,
      strDoubleCapsuleMessage: i ? c(i) : void 0,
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
    ? (0, j.jsx)(l, {
        href: t,
        minWidth: `max-content`,
        children: c(`#StoreApp_SeeAll`),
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
      capsuleSize: l,
      bFullWidth: d,
      bLazyRender: h,
    } = e,
    g = _(r),
    y = v(),
    { panelProps: w } = a(g, `X`);
  return (0, j.jsx)(p, {
    className: f(x, d && `SM0cpitFrNE-`),
    navEntryPreferPosition: u.PREFERRED_CHILD,
    ...w,
    onSecondaryActionDescription: g ? c(`#StoreApp_SeeAll`) : void 0,
    children: (0, j.jsxs)(m, {
      children: [
        (0, j.jsxs)(`div`, {
          className: b,
          children: [
            (0, j.jsx)(`div`, { className: C, children: t }),
            !y && (0, j.jsx)(B, { url: g }),
          ],
        }),
        (0, j.jsx)(p, {
          preferredFocus: !0,
          children: (0, j.jsx)(F, {
            navKey: n,
            classes: S,
            appIDs: i,
            maxItemCount: 4,
            sortOrder: o,
            scorePenaltyIfOwned: s,
            capsuleSize: l,
            bLazyRender: h,
          }),
        }),
      ],
    }),
  });
}
export { V as default, B as n, F as t };
