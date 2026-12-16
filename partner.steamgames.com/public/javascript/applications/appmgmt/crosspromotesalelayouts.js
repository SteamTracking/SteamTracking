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
import { zn as o } from "./chunk~1fa4b8f2ff.js";
import { I as s, a as c, i as l, r as u, xn as d } from "./chunk~6b8ddcaac8.js";
import { n as f } from "./chunk~e70aabe4d7.js";
import { C as p, k as m, tt as h } from "./chunk~31ad425656.js";
import { q as g } from "./chunk~934e5cbcc5.js";
import { c as _ } from "./chunk~fc8a9e4879.js";
import { i as v } from "./chunk~7b4b9eb713.js";
import "./chunk~618fb52a90.js";
import { c as y } from "./chunk~3f4314f3b4.js";
var b = t(e(), 1);
function x(e, t) {
  let n = f(e ?? void 0, `capsule`, t);
  if (!e) return;
  let r = e.clanSteamID.GetAccountID();
  return {
    clanAccountID: r,
    strEventGID: e.GID ?? ``,
    strName: e.GetNameWithFallback(t) ?? ``,
    rtEndTime: e.endTime || void 0,
    strSummary: e.GetSummaryWithFallback(t) || void 0,
    strCapsuleURL: n,
    strSaleURL: v(e) ?? void 0,
    strBackgroundURL: y(
      r,
      e.jsondata.sale_cross_promo_carousel_background?.image,
    ),
    strScrimColor: e.jsondata.sale_cross_promo_scrim_color || void 0,
    strLogoURL: c(e, t),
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
  let o = i ? { ...a, strSaleURL: i } : a;
  return o.strSaleURL
    ? (0, M.jsx)(h, {
        className: n(C, T, E),
        "flow-children": `row`,
        children: (0, M.jsx)(F, { saleEvent: o, bExploreButtonBelow: !0 }),
      })
    : null;
}
function F(e) {
  let {
      saleEvent: t,
      bExploreButtonBelow: r,
      bShowExploreHint: i,
      bExploreHintInHeading: c,
      children: l,
    } = e,
    f = t?.strSaleURL,
    m = t?.eCreatorRole,
    h = m || !e.strExploreLabel ? V(m) : e.strExploreLabel,
    g = t?.strCapsuleURL,
    v = t?.strSummary,
    y = _(),
    x = a(),
    S = x && i !== void 0,
    C = b.useContext(N),
    T = t?.rtEndTime
      ? d(t.rtEndTime, {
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
            !m &&
            (0, M.jsx)(`div`, {
              className: `qbRGxo4aWcc-`,
              style: { backgroundImage: `url(${g})` },
            }),
          g &&
            (0, M.jsx)(`div`, {
              className: n(`HgvxVtFlDis-`, m && `Lp2CuPiW8Lo-`),
              style: { backgroundImage: `url(${g})` },
            }),
          m && (0, M.jsx)(R, { rgAppIDs: t?.rgCreatorAppIDs, strAvatarURL: g }),
        ],
      }),
      (0, M.jsxs)(`div`, {
        className: D,
        children: [
          m &&
            g &&
            (0, M.jsx)(u, {
              url: f,
              className: `X4LW9zxgdTo-`,
              bFocusable: !1,
              children: (0, M.jsx)(`img`, { src: g, alt: `` }),
            }),
          m &&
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
          !m &&
            (0, M.jsxs)(`div`, {
              className: `_6jMisrq5Zfo-`,
              children: [
                (0, M.jsx)(`div`, {
                  className: `XBv92QzB8Xc-`,
                  children: (0, M.jsx)(u, {
                    url: f,
                    className: `NjUCqxvhkHk-`,
                    bFocusable: !1,
                    children: t?.strName,
                  }),
                }),
                C === void 0
                  ? T &&
                    (0, M.jsx)(`div`, {
                      className: `_6iUHDist0Jc-`,
                      children: p(`#Sale_CrossPromoSale_NowThrough`, T),
                    })
                  : C &&
                    (0, M.jsx)(`div`, {
                      className: `_6iUHDist0Jc-`,
                      children: C,
                    }),
              ],
            }),
          f &&
            !r &&
            !S &&
            (0, M.jsx)(u, {
              url: f,
              className: n(`_6O6T0vupYYc-`, `DuNM8zA4oz0-`),
              fnCanTakeFocus: o,
              children: h,
            }),
          f && S && !c && (0, M.jsx)(s, { label: h, shown: !!i, button: `X` }),
        ],
      }),
      (0, M.jsxs)(`div`, {
        className: n(O, m && `ZONqp3dzTMI-`),
        children: [
          g &&
            (0, M.jsxs)(u, {
              url: f,
              className: n(`oztjxXYIBAk-`, m && `CDF-2WDX3lg-`),
              bFocusable: !!x,
              children: [
                (0, M.jsx)(`img`, { src: g, alt: `` }),
                v &&
                  (0, M.jsx)(`div`, {
                    className: `_7CUHH8Trg28-`,
                    children: (0, M.jsx)(`div`, {
                      className: `ZMGnYjKDOEI-`,
                      children: v,
                    }),
                  }),
              ],
            }),
          l,
        ],
      }),
      f &&
        !S &&
        (0, M.jsx)(`div`, {
          className: n(`T1fHkhyvNkM-`, r && `SAqjQ-F71kA-`),
          children: (0, M.jsx)(u, {
            url: f,
            className: `_6O6T0vupYYc-`,
            fnCanTakeFocus: o,
            children: h,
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
    i = l(r, !1),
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
  let t = g(e.id, `header`);
  return t
    ? (0, M.jsx)(`img`, { src: t, alt: ``, loading: `lazy` })
    : (0, M.jsx)(`div`, {});
}
function B(e) {
  let t = r.logged_in ? `Recommended_` : ``,
    n = e.strSaleURL
      ? (0, M.jsx)(u, {
          url: e.strSaleURL,
          className: k,
          bFocusable: !1,
          children: e.strName,
        })
      : e.strName;
  return m(`#Sale_CrossPromoCreator_Heading_${t}${e.eCreatorRole}`, n);
}
function V(e) {
  return p(
    e
      ? `#Sale_CrossPromoCreator_Visit_${e}`
      : `#Sale_CrossPromoSale_ExploreEvent`,
  );
}
export { P as t };
