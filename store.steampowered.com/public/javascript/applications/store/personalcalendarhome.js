/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import { It as t, dt as n } from "./chunk~01cfc309bf.js";
import { _ as r, l as i, n as a, r as o, v as s } from "./chunk~4eed35ad1f.js";
import { n as c } from "./chunk~56437c278a.js";
import { r as l } from "./chunk~21cdc464a1.js";
import { n as u } from "./chunk~710e3cfd2f.js";
import { t as d } from "./chunk~4d16ce5d1a.js";
import {
  Ca as f,
  Gd as p,
  Gl as m,
  Lx as h,
  Pl as g,
  Qc as _,
  Sd as v,
  Sx as y,
  Td as b,
  Tx as x,
  _d as S,
  al as C,
  b as w,
  d as T,
  eu as E,
  in as D,
  iy as O,
  rl as k,
  tn as A,
  ub as j,
  ul as M,
  wy as N,
  xa as P,
  yx as F,
} from "./main.js";
import { t as I } from "./chunk~6417efccc1.js";
import { n as L, r as R } from "./chunk~06708cbb41.js";
import { t as ee } from "./chunk~4d6f892b8c.js";
var z = e(t(), 1),
  B = `nHdn-Ea4zSg-`,
  te = `_37RLKwjtCwE-`,
  ne = `U-HkHHn6qDk-`,
  re = `IdjQXo6E9yc-`,
  V = `sGDLZ2AYREY-`,
  H = `maxz19gKOQc-`,
  U = `CAnATFwmik4-`,
  W = `N83ri6QShHM-`,
  G = `yD3gdO7T1NY-`,
  K = `-UQT03dsikU-`,
  q = `e217oOT2n-w-`,
  J = `ojxRGZ9ipx0-`,
  Y = `DgabeNaTSbY-`,
  ie = `_1P6OIcWhV5A-`,
  X = n(),
  ae = {
    name: `personalcalendarPrefs`,
    options: { path: `/personalcalendar`, secure: !0, maxAge: 31536e6 },
    preferenceControls: { isTechnicallyNecessary: !0 },
  };
function oe(e) {
  let {
      bShowNewBadge: t,
      bHasFooterActionLegend: n,
      onSeeMore: r,
      eGamepadSeeMoreButton: s = `Y`,
    } = e,
    c = j(ae),
    u = c ? JSON.parse(c) : void 0,
    d = i(940),
    f = v(),
    p = A(),
    h = F(),
    g = new Date().getDay(),
    _ = 13 + g,
    b = 22 - g,
    x = R(0, _, b),
    S = L(_, b, !0, !0).flat(),
    T = M(`${y.STORE_BASE_URL}personalcalendar`, f, p),
    { bShowSeeMoreHint: E, panelProps: D } = o(T, s),
    O = w.Localize(`#PersonalCalendar_Explore`),
    k = z.useCallback(() => r?.(T), [r, T]),
    N = r ? k : (D.onOptionsButton ?? D.onSecondaryButton),
    P =
      s == `X`
        ? { onSecondaryButton: N, onSecondaryActionDescription: O }
        : { onOptionsButton: N, onOptionsActionDescription: O };
  if (!x.data) return (0, X.jsx)(C, { className: B });
  let I = x.data.arrAppInfos;
  return (
    u &&
      ((I = I.filter((e) => !u.bHideOwned || !e.bIsOwned)),
      (I = I.filter((e) => !u.bHideEarlyAccess || !e.bIsEarlyAccess)),
      (I = I.filter((e) => {
        switch (u.eWishlistDisplay) {
          case 0:
            return !0;
          case 1:
            return e.bIsWishlisted;
          case 2:
            return !e.bIsWishlisted;
          default:
            return !0;
        }
      }))),
    (0, X.jsxs)(C, {
      className: B,
      navEntryPreferPosition: m.PREFERRED_CHILD,
      ...D,
      ...P,
      children: [
        (0, X.jsxs)(`div`, {
          className: te,
          children: [
            (0, X.jsxs)(`div`, {
              className: ne,
              children: [
                (0, X.jsxs)(`div`, {
                  className: re,
                  children: [
                    t &&
                      (0, X.jsx)(`span`, {
                        className: `x8jWPgfdVoI-`,
                        children: w.Localize(`#NewBadge`),
                      }),
                    w.Localize(`#PersonalCalendar_Title`),
                  ],
                }),
                (0, X.jsx)(`div`, {
                  className: V,
                  children: w.Localize(`#PersonalCalendar_Subtitle`),
                }),
              ],
            }),
            !h && (0, X.jsx)(Z, { calendarURL: T, location: `desktop` }),
            h && !n && (0, X.jsx)(a, { label: O, shown: E, button: s }),
          ],
        }),
        (0, X.jsx)(l, {
          visibleElements: 5,
          hideArrows: !1,
          disableEdgeWrap: !0,
          hidePips: h,
          screenIsWide: d,
          startingSlide: 10,
          className: h ? void 0 : `fiveElementEightGap`,
          children: S.map((e, t) =>
            (0, X.jsx)(
              Q,
              {
                bInitialFocus: t === 10,
                nTimestamp: e,
                arrAppInfos: I,
                nRankThreshold: u?.nResultsToShow ?? 100,
                bGamepadWishlist: s == `X`,
              },
              e,
            ),
          ),
        }),
        !h && (0, X.jsx)(Z, { calendarURL: T, location: `mobile` }),
      ],
    })
  );
}
function Z(e) {
  let { calendarURL: t, location: n } = e;
  return (0, X.jsx)(`div`, {
    className: `see_more_link ${n == `mobile` ? `see_more_mobile` : `see_more_desktop`} home_section_button`,
    children: (0, X.jsx)(`a`, {
      href: t,
      className: `btn_small btn_medium btnv6_white_transparent`,
      children: (0, X.jsx)(`span`, {
        children: w.Localize(`#PersonalCalendar_Explore`),
      }),
    }),
  });
}
function se(e) {
  let t = new Date(e * 1e3);
  t.getDay() == 1 && t.setDate(t.getDate() - 2);
  let n = new Date(e * 1e3);
  return (
    n.setDate(n.getDate() + 1),
    [Math.floor(t.getTime() / 1e3), Math.floor(n.getTime() / 1e3)]
  );
}
function Q(e) {
  let {
      nTimestamp: t,
      bInitialFocus: n,
      arrAppInfos: r,
      nRankThreshold: i,
      bGamepadWishlist: a,
    } = e,
    o = v(),
    s = A(),
    c = M(`${y.STORE_BASE_URL}personalcalendar`, o, s),
    l = { weekday: `short` },
    u = { day: `numeric`, month: `numeric` },
    d = new Date(t * 1e3),
    p = new Date(),
    h =
      d.getDate() === p.getDate() &&
      d.getMonth() === p.getMonth() &&
      d.getFullYear() === p.getFullYear(),
    b = d > p,
    x = d.toLocaleDateString(P(), l),
    S = d.toLocaleString(P(), u),
    [T, E] = se(t),
    D = r
      .filter((e) => e.nReleaseDate >= T && e.nReleaseDate < E)
      .sort((e, t) =>
        e.bIsWishlisted && !t.bIsWishlisted
          ? -1
          : t.bIsWishlisted && !e.bIsWishlisted
            ? 1
            : e.nRank - t.nRank,
      ),
    O = i ?? 100,
    k = D.filter((e) => e.nRank <= O).length - 2,
    j = D.length == 0,
    [N, I] = z.useState(!1),
    L = F(),
    R = z.useRef(null);
  return (
    z.useEffect(() => {
      if (n && L && R.current) {
        let e = R.current.closest(`.carousel__slide`),
          t = R.current.closest(`.carousel__slider-tray-wrapper`);
        t && e && (t.scrollLeft = e.offsetLeft);
      }
    }, [n, L]),
    (0, X.jsxs)(C, {
      className: _(H, h && `_8XPG-IbvHHs-`, b && `N3v3VnhKgU8-`, j && void 0),
      "flow-children": `column`,
      children: [
        (0, X.jsxs)(`div`, {
          className: U,
          children: [
            !h && (0, X.jsx)(`div`, { className: `FeN6na6SvAg-`, children: x }),
            !h && (0, X.jsx)(`div`, { className: `bLQQ-syFWHg-`, children: S }),
            h &&
              (0, X.jsx)(`div`, {
                className: `lGsGMjZ-9IE-`,
                children: w.Localize(`#Time_Today`),
              }),
          ],
        }),
        (0, X.jsx)(C, {
          className: W,
          "flow-children": `column`,
          navEntryPreferPosition: m.MAINTAIN_Y,
          preferredFocus: n && !N,
          ref: R,
          onFocusWithin: () => I(!0),
          children: (0, X.jsxs)(X.Fragment, {
            children: [
              D.slice(0, 2).map((e) =>
                (0, X.jsx)(
                  ce,
                  { nAppID: e.nAppID, bGamepadWishlist: a },
                  e.nAppID,
                ),
              ),
              j &&
                (0, X.jsx)(`div`, {
                  className: `MDx-yf8h-Ww-`,
                  children: f(
                    w.Localize(`#PersonalCalendar_EmptyDay`),
                    (0, X.jsx)(`a`, { href: c }),
                  ),
                }),
            ],
          }),
        }),
        !L &&
          k > 0 &&
          (0, X.jsx)(g, {
            href: c,
            className: `rsPEubiF9HI-`,
            children: w.Localize(`#PersonalCalendar_More`, k),
          }),
      ],
    })
  );
}
var $ = `personalcalendar-homepage`;
function ce(e) {
  let t = O({ appid: e.nAppID }),
    n = c(e.bGamepadWishlist ? { appid: e.nAppID } : void 0),
    a = i(940),
    o = F(),
    [l, u] = z.useState(!1),
    [f, m] = z.useState(!1),
    [h, g] = z.useState(!1),
    v = b($),
    y = t.data === null ? void 0 : t.data,
    x = ee(y, a || o ? `main_capsule` : `hero_capsule`),
    { data: w } = p(),
    E = w?.preferences?.disable_microtrailers,
    k = l || f || h,
    { data: A } = N({ appid: e.nAppID }),
    j = !!A?.excluded_content_descriptorids?.length,
    M = A === void 0 || j;
  return (0, X.jsx)(S, {
    feature: $,
    children: (0, X.jsx)(T, {
      itemid: { appid: e.nAppID },
      preferOwnedOrWishlistedOverExcluded: !0,
      children: (0, X.jsxs)(C, {
        className: G,
        onGamepadFocus: () => m(!0),
        onGamepadBlur: () => m(!1),
        ...n,
        onOKActionDescription: n.onOptionsButton ? null : void 0,
        children: [
          (0, X.jsx)(d, {
            id: { appid: e.nAppID },
            hoverClassName: K,
            disableScreenshots: !0,
            children: (0, X.jsx)(D, {
              appID: e.nAppID,
              children: (0, X.jsxs)(C, {
                className: _(q, (l || h) && `T5zU104tmR0-`),
                onMouseOver: () => u(!0),
                onMouseOut: () => u(!1),
                children: [
                  (0, X.jsx)(`img`, {
                    className: _(J, M && `oHnt-uNqzYw-`),
                    src: x,
                    alt: ``,
                  }),
                  M && k && (0, X.jsx)(r, { id: { appid: e.nAppID } }),
                  !M &&
                    E &&
                    k &&
                    (0, X.jsx)(le, {
                      id: { appid: e.nAppID },
                      nIntervalMS: 1e3,
                    }),
                  !M &&
                    !E &&
                    (0, X.jsx)(s, {
                      id: { appid: e.nAppID },
                      active: k,
                      bIsHoverMode: !0,
                    }),
                ],
              }),
            }),
          }),
          (0, X.jsx)(I, { appid: e.nAppID, snr: v, onActiveChange: g }),
        ],
      }),
    }),
  });
}
function le(e) {
  let t = k(e.id) ?? [],
    [n, r] = z.useState(0);
  return (
    E(() => {
      t.length > 0 && r((n + 1) % t.length);
    }, e.nIntervalMS),
    !t?.length || n == -1
      ? null
      : (0, X.jsx)(`div`, {
          className: Y,
          children: t.map((e, t) =>
            (0, X.jsx)(
              `img`,
              {
                className: _(ie, t == n && `B638L5YAOi8-`),
                src: h.BASE_URL_SHARED_CDN + `/store_item_assets/` + e.filename,
                alt: ``,
              },
              e.filename,
            ),
          ),
        })
  );
}
function ue(e) {
  return x.logged_in
    ? (0, X.jsx)(u, {
        placeholderHeight: 390,
        rootMargin: `100% 0px 100% 0px`,
        children: (0, X.jsx)(oe, {
          ...e,
          bHasFooterActionLegend: !0,
          eGamepadSeeMoreButton: `X`,
        }),
      })
    : null;
}
export { ue as default };
