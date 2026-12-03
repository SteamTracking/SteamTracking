/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import {
  At as e,
  cn as t,
  j as n,
  q as r,
  vt as i,
  z as a,
} from "./chunk~de7f2df91c.js";
import { Ua as o, _a as s, da as c, er as l } from "./chunk~1fa4b8f2ff.js";
import {
  R as u,
  a as d,
  ar as f,
  i as p,
  ir as m,
  r as h,
} from "./chunk~6b8ddcaac8.js";
import { n as g } from "./chunk~e70aabe4d7.js";
import { i as _ } from "./chunk~7b4b9eb713.js";
import { c as v } from "./chunk~fc8a9e4879.js";
import { c as y } from "./chunk~3f4314f3b4.js";
var b = t(e(), 1);
function x(e, t) {
  let n = g(e ?? void 0, `capsule`, t);
  if (!e) return;
  let r = e.clanSteamID.GetAccountID();
  return {
    clanAccountID: r,
    strEventGID: e.GID ?? ``,
    strName: e.GetNameWithFallback(t) ?? ``,
    rtEndTime: e.endTime || void 0,
    strSummary: e.GetSummaryWithFallback(t) || void 0,
    strCapsuleURL: n,
    strSaleURL: _(e) ?? void 0,
    strBackgroundURL: y(
      r,
      e.jsondata.sale_cross_promo_carousel_background?.image,
    ),
    strScrimColor: e.jsondata.sale_cross_promo_scrim_color || void 0,
    strLogoURL: d(e, t),
    eDesktopLayout:
      e.jsondata.sale_cross_promo_desktop_layout === `logo_top`
        ? `logo_top`
        : void 0,
  };
}
function S(e) {
  return (e ?? []).slice(0, 48).map((e) => ({ appid: e }));
}
var C = `Es-UANTRhdg-`,
  w = `dv9UZEOxkuA-`,
  T = `FsYxDNcAXaI-`,
  E = `cSFkUHyVW24-`,
  D = `yT92BfNEvpw-`,
  O = `gxh8RxFKhr8-`,
  k = `xKMeNFV4-6I-`,
  A = `AZSEWyNPfhc-`,
  j = `gZNFN-cKUHw-`,
  M = i();
b.createContext(!1);
var N = b.createContext(void 0);
(b.createContext(!1), b.createContext(null));
function P(e) {
  let { event: t, language: r, strSaleURL: i } = e,
    a = x(t, r);
  if (!a) return null;
  let s = i ? { ...a, strSaleURL: i } : a;
  return s.strSaleURL
    ? (0, M.jsx)(o, {
        className: n(C, T, E),
        "flow-children": `row`,
        children: (0, M.jsx)(F, { saleEvent: s, bExploreButtonBelow: !0 }),
      })
    : null;
}
function F(e) {
  let {
      saleEvent: t,
      bExploreButtonBelow: r,
      bShowExploreHint: i,
      bExploreHintInHeading: o,
      children: s,
    } = e,
    d = t?.strSaleURL,
    p = t?.eCreatorRole,
    m = p || !e.strExploreLabel ? V(p) : e.strExploreLabel,
    g = t?.strCapsuleURL,
    _ = t?.strSummary,
    y = v(),
    x = a(),
    S = x && i !== void 0,
    C = b.useContext(N),
    T = t?.rtEndTime
      ? f(t.rtEndTime, {
          weekday: void 0,
          year: void 0,
          month: `short`,
          day: `numeric`,
          timeZone: y,
        })
      : void 0;
  return (0, M.jsxs)(M.Fragment, {
    children: [
      (0, M.jsxs)(`div`, {
        className: w,
        children: [
          g &&
            !p &&
            (0, M.jsx)(`div`, {
              className: `qbRGxo4aWcc-`,
              style: { backgroundImage: `url(${g})` },
            }),
          g &&
            (0, M.jsx)(`div`, {
              className: n(`HgvxVtFlDis-`, p && `Lp2CuPiW8Lo-`),
              style: { backgroundImage: `url(${g})` },
            }),
          p && (0, M.jsx)(R, { rgAppIDs: t?.rgCreatorAppIDs, strAvatarURL: g }),
        ],
      }),
      (0, M.jsxs)(`div`, {
        className: D,
        children: [
          p &&
            g &&
            (0, M.jsx)(h, {
              url: d,
              className: `X4LW9zxgdTo-`,
              bFocusable: !1,
              children: (0, M.jsx)(`img`, { src: g, alt: `` }),
            }),
          p &&
            t &&
            (0, M.jsxs)(`div`, {
              className: `_6jMisrq5Zfo-`,
              children: [
                (0, M.jsx)(`div`, {
                  className: `XBv92QzB8Xc-`,
                  children: B(t),
                }),
                e.strCreatorSubtitle &&
                  (0, M.jsx)(`div`, {
                    className: `_6iUHDist0Jc-`,
                    children: e.strCreatorSubtitle,
                  }),
              ],
            }),
          !p &&
            (0, M.jsxs)(`div`, {
              className: `_6jMisrq5Zfo-`,
              children: [
                (0, M.jsx)(`div`, {
                  className: `XBv92QzB8Xc-`,
                  children: (0, M.jsx)(h, {
                    url: d,
                    className: `NjUCqxvhkHk-`,
                    bFocusable: !1,
                    children: t?.strName,
                  }),
                }),
                C === void 0
                  ? T &&
                    (0, M.jsx)(`div`, {
                      className: `_6iUHDist0Jc-`,
                      children: c(`#Sale_CrossPromoSale_NowThrough`, T),
                    })
                  : C &&
                    (0, M.jsx)(`div`, {
                      className: `_6iUHDist0Jc-`,
                      children: C,
                    }),
              ],
            }),
          d &&
            !r &&
            !S &&
            (0, M.jsx)(h, {
              url: d,
              className: n(`_6O6T0vupYYc-`, `DuNM8zA4oz0-`),
              fnCanTakeFocus: l,
              children: m,
            }),
          d && S && !o && (0, M.jsx)(u, { label: m, shown: !!i, button: `X` }),
        ],
      }),
      (0, M.jsxs)(`div`, {
        className: n(O, p && `ZONqp3dzTMI-`),
        children: [
          g &&
            (0, M.jsxs)(h, {
              url: d,
              className: n(`oztjxXYIBAk-`, p && `CDF-2WDX3lg-`),
              bFocusable: !!x,
              children: [
                (0, M.jsx)(`img`, { src: g, alt: `` }),
                _ &&
                  (0, M.jsx)(`div`, {
                    className: `_7CUHH8Trg28-`,
                    children: (0, M.jsx)(`div`, {
                      className: `ZMGnYjKDOEI-`,
                      children: _,
                    }),
                  }),
              ],
            }),
          s,
        ],
      }),
      d &&
        !S &&
        (0, M.jsx)(`div`, {
          className: n(`T1fHkhyvNkM-`, r && `SAqjQ-F71kA-`),
          children: (0, M.jsx)(h, {
            url: d,
            className: `_6O6T0vupYYc-`,
            fnCanTakeFocus: l,
            children: m,
          }),
        }),
    ],
  });
}
var I = 60,
  L = 4;
function R(e) {
  let { rgAppIDs: t, strAvatarURL: n } = e,
    r = b.useMemo(() => S(t), [t]),
    i = p(r, !1),
    a = b.useMemo(() => {
      let e = (i ?? []).slice(0, 24);
      return e.length < L
        ? []
        : Array.from({ length: I }, (t, n) => e[n % e.length]);
    }, [i]);
  return a.length
    ? (0, M.jsxs)(`div`, {
        className: A,
        "aria-hidden": !0,
        children: [
          n &&
            (0, M.jsx)(`div`, {
              className: `ODb7GVMZzG8-`,
              style: { backgroundImage: `url(${n})` },
            }),
          (0, M.jsx)(`div`, {
            className: j,
            children: a.map((e, t) => (0, M.jsx)(z, { id: e }, t)),
          }),
        ],
      })
    : null;
}
function z(e) {
  let t = m(e.id, `header`);
  return t
    ? (0, M.jsx)(`img`, { src: t, alt: ``, loading: `lazy` })
    : (0, M.jsx)(`div`, {});
}
function B(e) {
  let t = r.logged_in ? `Recommended_` : ``,
    n = e.strSaleURL
      ? (0, M.jsx)(h, {
          url: e.strSaleURL,
          className: k,
          bFocusable: !1,
          children: e.strName,
        })
      : e.strName;
  return s(`#Sale_CrossPromoCreator_Heading_${t}${e.eCreatorRole}`, n);
}
function V(e) {
  return c(
    e
      ? `#Sale_CrossPromoCreator_Visit_${e}`
      : `#Sale_CrossPromoSale_ExploreEvent`,
  );
}
export { P as t };
