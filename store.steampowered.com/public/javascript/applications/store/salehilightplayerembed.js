/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import { It as t, dt as n } from "./chunk~01cfc309bf.js";
import { a as r } from "./chunk~5adf866415.js";
import "./chunk~8681f5c764.js";
import { t as i } from "./chunk~eefd71512b.js";
import { n as a, r as o, t as s } from "./chunk~38061b7abb.js";
import {
  Bn as c,
  Fc as l,
  Id as u,
  Jv as d,
  Rc as f,
  Uc as p,
  Vc as m,
  bn as h,
  cb as g,
  cu as _,
  cy as v,
  du as y,
  lu as b,
  mu as x,
  ps as S,
  py as C,
  sx as w,
  uu as T,
} from "./main.js";
var E = e(t(), 1),
  D = `_7OxSOadMubQ-`,
  O = `SoeJSTHTKi4-`,
  k = `_5tpsR11QFTo-`,
  A = `_4av218OCtYs-`,
  j = `RylL--hTWB0-`,
  M = `mGOBKozFlf0-`,
  N = `r048Hv39npI-`,
  P = `EjUPF3bt2-A-`,
  F = `ZvA83f32Rb8-`,
  I = `Mlx3eU2LaJ0-`,
  L = `DSoaCiA4Ylg-`,
  R = `kTZDgZ5dX-8-`,
  z = `WDTUiOfZjRM-`,
  B = `bgTVZST3FaE-`,
  V = `B4zxAgrjjQU-`,
  H = `ZQJlDRLSD2I-`,
  U = `NxfxOoNRnJc-`,
  W = `_6hGeFUDe5X0-`,
  G = n();
function K(e) {
  let { id: t, bPopOutTrailerPlayback: n } = e,
    { data: r } = v(t),
    a = p(t),
    { data: o } = d(t),
    [s, c] = (0, E.useState)(!1),
    [l, m] = (0, E.useState)(!1),
    h = u(),
    g = r?.highlights?.filter((e) => !h || e.all_ages),
    _ = g && g?.length > 0 ? g[0] : void 0,
    y = E.useCallback(() => {
      _ && (n ? m(!0) : c((e) => !e));
    }, [_, n]);
  if (!o)
    return (0, G.jsx)(`div`, {
      className: f(k, D),
      children: (0, G.jsx)(i, { size: `medium` }),
    });
  let b = _
    ? (0, G.jsx)(Q, { trailer: _, bPlayVideo: s, fnTogglePlayTrailer: y })
    : null;
  return !_ && !a?.length
    ? null
    : (0, G.jsxs)(`div`, {
        className: f(k, D),
        children: [
          (0, G.jsx)(q, {
            elFeaturedInCenter: b,
            trailer: _,
            id: t,
            name: o.name || ``,
          }),
          n
            ? (0, G.jsx)(Y, { id: t, bShowModal: l, hideModal: () => m(!1) })
            : (0, G.jsx)(J, {
                name: o.name || ``,
                trailer: _,
                bPlayVideo: s,
                fnTogglePlayTrailer: y,
                bControls: !0,
              }),
        ],
      });
}
function q(e) {
  let {
      elFeaturedInCenter: t,
      id: n,
      name: i,
      trailer: a,
      featureElementclassName: o,
      bUseTrailerAsFirstThumb: s,
      bNoScreenShotModals: c,
    } = e,
    [l, u] = E.useState(void 0),
    [d, h] = r(),
    g = p(n),
    _ = (0, E.useRef)(null),
    [v, y] = (0, E.useState)(0);
  if (!n) return null;
  let b = t || (l !== void 0 && l !== -1) ? l : 0,
    x = [],
    S = [];
  if (
    (s &&
      a &&
      (x.push(
        (0, G.jsx)(
          Q,
          {
            trailer: a,
            bPlayVideo: !1,
            fnTogglePlayTrailer: () => {},
            onMouseEnter: () => u(0),
            onMouseLeave: () => {
              let e = _.current;
              e && y(e.currentTime);
            },
          },
          `trail_thumb_`,
        ),
      ),
      S.push(
        (0, G.jsx)(
          J,
          {
            ref: _,
            name: i,
            trailer: a,
            bControls: !1,
            bPlayVideo: !0,
            startTime: v,
            fnTogglePlayTrailer: () => {},
          },
          `trail_inline`,
        ),
      )),
    g?.forEach((e, n) => {
      if ((t || n > 0) && x.length < 3) {
        let t = m(e, `thumb`),
          r = m(e, `600x338`),
          a = x.length;
        (x.push(
          (0, G.jsx)(
            `div`,
            {
              className: f({ [z]: !0, [R]: !c }),
              onMouseEnter: () => u(a),
              children: c
                ? (0, G.jsx)(`img`, { src: t, alt: i })
                : (0, G.jsx)(`button`, {
                    type: `button`,
                    className: B,
                    onClick: () => {
                      let e = [...(g || [])];
                      if (e.length > 0) {
                        for (let t = 0; t < n; ++t) {
                          let t = e.shift();
                          t && e.push(t);
                        }
                        d(e.map((e) => m(e, `full`)));
                      }
                    },
                    children: (0, G.jsx)(`img`, { src: t, alt: i }),
                  }),
            },
            n + `_small_` + t,
          ),
        ),
          S.push(
            (0, G.jsx)(
              `div`,
              { className: M, children: (0, G.jsx)(`img`, { src: r, alt: i }) },
              n + `_big_` + t,
            ),
          ));
      }
    }),
    !t && (!S || S.length == 0))
  )
    return null;
  let w = x.slice(0, 3),
    T = Array.from({ length: Math.max(0, 3 - w.length) });
  return (0, G.jsxs)(G.Fragment, {
    children: [
      h,
      (0, G.jsx)(`div`, {
        className: o || `_4av218OCtYs-`,
        children:
          t && (b === -1 || b === void 0)
            ? (0, G.jsx)(G.Fragment, { children: t })
            : (0, G.jsx)(G.Fragment, { children: b !== void 0 && S[b] }),
      }),
      w.length > 0 &&
        (0, G.jsxs)(`div`, {
          className: `zPYR9--wLLQ-`,
          onMouseLeave: () => u(-1),
          children: [
            w,
            T.map((e, t) =>
              (0, G.jsx)(
                `div`,
                { className: `WDTUiOfZjRM-` },
                `app_${C(n)}_${t}`,
              ),
            ),
          ],
        }),
    ],
  });
}
function J(e) {
  let {
    ref: t,
    name: n,
    trailer: r,
    bControls: i,
    bPlayVideo: a,
    fnTogglePlayTrailer: o,
    startTime: c,
  } = e;
  if (
    ((0, E.useEffect)(() => {
      let e = t?.current;
      if (c != null && c > 0 && e) {
        let t = () => {
          e.currentTime = c || 0;
        };
        return (
          e.addEventListener(`loadedmetadata`, t),
          () => {
            e.removeEventListener(`loadedmetadata`, t);
          }
        );
      }
    }, [t, c]),
    !r)
  )
    return null;
  let u = f(U, a && `B4zxAgrjjQU-`);
  return (0, G.jsxs)(`div`, {
    className: u,
    onClick: o,
    role: `presentation`,
    children: [
      (0, G.jsx)(s, {
        name: n,
        trailerCategory: r.trailer_category,
        trailerDisplay: 1,
        mouseOver: !1,
      }),
      !!(a && r.microtrailer) &&
        (0, G.jsx)(`video`, {
          className: `YL-tCU7ggsU-`,
          ref: t,
          controls: i,
          autoPlay: !0,
          loop: !0,
          muted: !0,
          poster: c != null && c > 0 ? void 0 : r.screenshot_full,
          children: r.microtrailer?.map((e) =>
            w.IN_CLIENT && e.type == `video/mp4`
              ? null
              : (0, G.jsx)(
                  `source`,
                  { src: T(r, e.filename || ``), type: e.type },
                  e.filename,
                ),
          ),
        }),
      i &&
        (0, G.jsx)(`button`, {
          type: `button`,
          className: `wrm1TrwYv0M-`,
          "aria-label": g(`#Button_Close`),
          children: (0, G.jsx)(l, {}),
        }),
    ],
  });
}
function Y(e) {
  return e.bShowModal ? (0, G.jsx)(X, { ...e }) : null;
}
function X(e) {
  let { id: t, bShowModal: n, trailerBaseID: r, hideModal: i } = e,
    { data: s } = d(t),
    l = x(t),
    u = (0, E.useMemo)(() => {
      if (l && l.length != 0) {
        if (r) {
          let e = l.find((e) => e.trailer_base_id == r);
          if (e) return e;
        }
        return l[0];
      }
    }, [l, r]),
    f = E.useId(),
    p = E.useId(),
    {
      rgDashTrailers: m,
      rgHlsTrailers: g,
      strCaptionManufest: v,
      strScreenshot: S,
    } = (0, E.useMemo)(() => {
      if (!u)
        return {
          rgDashTrailers: [],
          rgHlsTrailers: [],
          strCaptionManufest: ``,
          strScreenshot: ``,
        };
      let { rgDashTrailers: e, rgHlsTrailers: t } = y(u);
      return {
        rgDashTrailers: e,
        rgHlsTrailers: t,
        strCaptionManufest: _(u),
        strScreenshot: b(u),
      };
    }, [u]);
  return !u || !u.adaptive_trailers || m.length == 0
    ? null
    : (0, G.jsx)(h, {
        active: n,
        children: (0, G.jsxs)(c, {
          "aria-labelledby": a(f, p),
          bAllowFullSize: !0,
          bOKDisabled: !0,
          closeModal: i,
          children: [
            (0, G.jsx)(`div`, {
              className: W,
              children: (0, G.jsx)(o, {
                dashManifests: m,
                hlsManifest: g[0] || ``,
                screenshot: S,
                altText: u.trailer_name,
                muteWhenAutoplayBlocked: !0,
                captionManifest: v,
              }),
            }),
            (0, G.jsx)(`div`, {
              id: f,
              style: { display: `none` },
              children: s?.name || ``,
            }),
            (0, G.jsx)(`div`, {
              id: p,
              style: { display: `none` },
              children: u.trailer_name,
            }),
          ],
        }),
      });
}
function Z(e) {
  let { appid: t, trailerBaseID: n, bShowModal: r, hideModal: i } = e,
    a = (0, E.useMemo)(() => ({ appid: t }), [t]);
  return (0, G.jsx)(Y, {
    id: a,
    trailerBaseID: n,
    bShowModal: r,
    hideModal: i,
  });
}
function Q(e) {
  let {
    trailer: t,
    fnTogglePlayTrailer: n,
    bPlayVideo: r,
    onMouseEnter: i,
    onMouseLeave: a,
  } = e;
  return (0, G.jsxs)(`div`, {
    className: f({ [j]: !r, [V]: r, [z]: !0 }),
    onClick: n,
    onMouseEnter: i,
    onMouseLeave: a,
    role: `presentation`,
    children: [
      (0, G.jsx)(`img`, { src: b(t), alt: t.trailer_name }),
      (0, G.jsx)(`button`, {
        type: `button`,
        className: H,
        "aria-label": g(`#Playback_Play_Tooltip`),
        children: (0, G.jsx)(S, {}),
      }),
    ],
  });
}
export {
  F as a,
  P as c,
  D as d,
  O as f,
  Z as i,
  N as l,
  W as m,
  Y as n,
  I as o,
  L as p,
  K as r,
  k as s,
  q as t,
  A as u,
};
