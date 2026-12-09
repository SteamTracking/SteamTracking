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
  Bc as f,
  Ed as p,
  Fc as m,
  Gy as h,
  Hc as g,
  Ll as _,
  Ol as v,
  Qt as y,
  _l as b,
  ay as x,
  ca as S,
  d as C,
  ed as w,
  ex as T,
  od as E,
  ox as D,
  qc as O,
  rd as k,
  rx as A,
  tn as j,
  ua as M,
  vx as N,
  x as P,
  zv as F,
} from "./main.js";
import { t as I } from "./chunk~6417efccc1.js";
import { n as L, r as R } from "./chunk~06708cbb41.js";
import { t as z } from "./chunk~4d6f892b8c.js";
var B = e(t(), 1),
  V = `nHdn-Ea4zSg-`,
  H = `_37RLKwjtCwE-`,
  U = `U-HkHHn6qDk-`,
  W = `IdjQXo6E9yc-`,
  G = `sGDLZ2AYREY-`,
  K = `maxz19gKOQc-`,
  q = `CAnATFwmik4-`,
  J = `N83ri6QShHM-`,
  Y = `yD3gdO7T1NY-`,
  X = `-UQT03dsikU-`,
  ee = `e217oOT2n-w-`,
  te = `ojxRGZ9ipx0-`,
  ne = `DgabeNaTSbY-`,
  re = `_1P6OIcWhV5A-`,
  Z = n(),
  ie = {
    name: `personalcalendarPrefs`,
    options: { path: `/personalcalendar`, secure: !0, maxAge: 31536e6 },
    preferenceControls: { isTechnicallyNecessary: !0 },
  };
function ae(e) {
  let {
      bShowNewBadge: t,
      bHasFooterActionLegend: n,
      onSeeMore: r,
      eGamepadSeeMoreButton: s = `Y`,
    } = e,
    c = h(ie),
    u = c ? JSON.parse(c) : void 0,
    d = i(940),
    f = k(),
    p = y(),
    m = T(),
    _ = new Date().getDay(),
    b = 13 + _,
    x = 22 - _,
    S = R(0, b, x),
    C = L(b, x, !0, !0).flat(),
    w = O(`${A.STORE_BASE_URL}personalcalendar`, f, p),
    { bShowSeeMoreHint: E, panelProps: D } = o(w, s),
    j = P.Localize(`#PersonalCalendar_Explore`),
    M = B.useCallback(() => r?.(w), [r, w]),
    N = r ? M : (D.onOptionsButton ?? D.onSecondaryButton),
    F =
      s == `X`
        ? { onSecondaryButton: N, onSecondaryActionDescription: j }
        : { onOptionsButton: N, onOptionsActionDescription: j };
  if (!S.data) return (0, Z.jsx)(g, { className: V });
  let I = S.data.arrAppInfos;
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
    (0, Z.jsxs)(g, {
      className: V,
      navEntryPreferPosition: v.PREFERRED_CHILD,
      ...D,
      ...F,
      children: [
        (0, Z.jsxs)(`div`, {
          className: H,
          children: [
            (0, Z.jsxs)(`div`, {
              className: U,
              children: [
                (0, Z.jsxs)(`div`, {
                  className: W,
                  children: [
                    t &&
                      (0, Z.jsx)(`span`, {
                        className: `x8jWPgfdVoI-`,
                        children: P.Localize(`#NewBadge`),
                      }),
                    P.Localize(`#PersonalCalendar_Title`),
                  ],
                }),
                (0, Z.jsx)(`div`, {
                  className: G,
                  children: P.Localize(`#PersonalCalendar_Subtitle`),
                }),
              ],
            }),
            !m && (0, Z.jsx)(Q, { calendarURL: w, location: `desktop` }),
            m && !n && (0, Z.jsx)(a, { label: j, shown: E, button: s }),
          ],
        }),
        (0, Z.jsx)(l, {
          visibleElements: 5,
          hideArrows: !1,
          disableEdgeWrap: !0,
          hidePips: m,
          screenIsWide: d,
          startingSlide: 10,
          className: m ? void 0 : `fiveElementEightGap`,
          children: C.map((e, t) =>
            (0, Z.jsx)(
              se,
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
        !m && (0, Z.jsx)(Q, { calendarURL: w, location: `mobile` }),
      ],
    })
  );
}
function Q(e) {
  let { calendarURL: t, location: n } = e;
  return (0, Z.jsx)(`div`, {
    className: `see_more_link ${n == `mobile` ? `see_more_mobile` : `see_more_desktop`} home_section_button`,
    children: (0, Z.jsx)(`a`, {
      href: t,
      className: `btn_small btn_medium btnv6_white_transparent`,
      children: (0, Z.jsx)(`span`, {
        children: P.Localize(`#PersonalCalendar_Explore`),
      }),
    }),
  });
}
function oe(e) {
  let t = new Date(e * 1e3);
  t.getDay() == 1 && t.setDate(t.getDate() - 2);
  let n = new Date(e * 1e3);
  return (
    n.setDate(n.getDate() + 1),
    [Math.floor(t.getTime() / 1e3), Math.floor(n.getTime() / 1e3)]
  );
}
function se(e) {
  let {
      nTimestamp: t,
      bInitialFocus: n,
      arrAppInfos: r,
      nRankThreshold: i,
      bGamepadWishlist: a,
    } = e,
    o = k(),
    s = y(),
    c = O(`${A.STORE_BASE_URL}personalcalendar`, o, s),
    l = { weekday: `short` },
    u = { day: `numeric`, month: `numeric` },
    d = new Date(t * 1e3),
    f = new Date(),
    p =
      d.getDate() === f.getDate() &&
      d.getMonth() === f.getMonth() &&
      d.getFullYear() === f.getFullYear(),
    h = d > f,
    _ = d.toLocaleDateString(S(), l),
    x = d.toLocaleString(S(), u),
    [C, w] = oe(t),
    E = r
      .filter((e) => e.nReleaseDate >= C && e.nReleaseDate < w)
      .sort((e, t) =>
        e.bIsWishlisted && !t.bIsWishlisted
          ? -1
          : t.bIsWishlisted && !e.bIsWishlisted
            ? 1
            : e.nRank - t.nRank,
      ),
    D = i ?? 100,
    j = E.filter((e) => e.nRank <= D).length - 2,
    N = E.length == 0,
    [F, I] = B.useState(!1),
    L = T(),
    R = B.useRef(null);
  return (
    B.useEffect(() => {
      if (n && L && R.current) {
        let e = R.current.closest(`.carousel__slide`),
          t = R.current.closest(`.carousel__slider-tray-wrapper`);
        t && e && (t.scrollLeft = e.offsetLeft);
      }
    }, [n, L]),
    (0, Z.jsxs)(g, {
      className: m(K, p && `_8XPG-IbvHHs-`, h && `N3v3VnhKgU8-`, N && void 0),
      "flow-children": `column`,
      children: [
        (0, Z.jsxs)(`div`, {
          className: q,
          children: [
            !p && (0, Z.jsx)(`div`, { className: `FeN6na6SvAg-`, children: _ }),
            !p && (0, Z.jsx)(`div`, { className: `bLQQ-syFWHg-`, children: x }),
            p &&
              (0, Z.jsx)(`div`, {
                className: `lGsGMjZ-9IE-`,
                children: P.Localize(`#Time_Today`),
              }),
          ],
        }),
        (0, Z.jsx)(g, {
          className: J,
          "flow-children": `column`,
          navEntryPreferPosition: v.MAINTAIN_Y,
          preferredFocus: n && !F,
          ref: R,
          onFocusWithin: () => I(!0),
          children: (0, Z.jsxs)(Z.Fragment, {
            children: [
              E.slice(0, 2).map((e) =>
                (0, Z.jsx)(
                  ce,
                  { nAppID: e.nAppID, bGamepadWishlist: a },
                  e.nAppID,
                ),
              ),
              N &&
                (0, Z.jsx)(`div`, {
                  className: `MDx-yf8h-Ww-`,
                  children: M(
                    P.Localize(`#PersonalCalendar_EmptyDay`),
                    (0, Z.jsx)(`a`, { href: c }),
                  ),
                }),
            ],
          }),
        }),
        !L &&
          j > 0 &&
          (0, Z.jsx)(b, {
            href: c,
            className: `rsPEubiF9HI-`,
            children: P.Localize(`#PersonalCalendar_More`, j),
          }),
      ],
    })
  );
}
var $ = `personalcalendar-homepage`;
function ce(e) {
  let t = F({ appid: e.nAppID }),
    n = c(e.bGamepadWishlist ? { appid: e.nAppID } : void 0),
    a = i(940),
    o = T(),
    [l, u] = B.useState(!1),
    [f, h] = B.useState(!1),
    [_, v] = B.useState(!1),
    y = E($),
    b = t.data === null ? void 0 : t.data,
    S = z(b, a || o ? `main_capsule` : `hero_capsule`),
    { data: D } = p(),
    O = D?.preferences?.disable_microtrailers,
    k = l || f || _,
    { data: A } = x({ appid: e.nAppID }),
    M = !!A?.excluded_content_descriptorids?.length,
    N = A === void 0 || M;
  return (0, Z.jsx)(w, {
    feature: $,
    children: (0, Z.jsx)(C, {
      itemid: { appid: e.nAppID },
      preferOwnedOrWishlistedOverExcluded: !0,
      children: (0, Z.jsxs)(g, {
        className: Y,
        onGamepadFocus: () => h(!0),
        onGamepadBlur: () => h(!1),
        ...n,
        onOKActionDescription: n.onOptionsButton ? null : void 0,
        children: [
          (0, Z.jsx)(d, {
            id: { appid: e.nAppID },
            hoverClassName: X,
            disableScreenshots: !0,
            children: (0, Z.jsx)(j, {
              appID: e.nAppID,
              children: (0, Z.jsxs)(g, {
                className: m(ee, (l || _) && `T5zU104tmR0-`),
                onMouseOver: () => u(!0),
                onMouseOut: () => u(!1),
                children: [
                  (0, Z.jsx)(`img`, {
                    className: m(te, N && `oHnt-uNqzYw-`),
                    src: S,
                    alt: ``,
                  }),
                  N && k && (0, Z.jsx)(r, { id: { appid: e.nAppID } }),
                  !N &&
                    O &&
                    k &&
                    (0, Z.jsx)(le, {
                      id: { appid: e.nAppID },
                      nIntervalMS: 1e3,
                    }),
                  !N &&
                    !O &&
                    (0, Z.jsx)(s, {
                      id: { appid: e.nAppID },
                      active: k,
                      bIsHoverMode: !0,
                    }),
                ],
              }),
            }),
          }),
          (0, Z.jsx)(I, { appid: e.nAppID, snr: y, onActiveChange: v }),
        ],
      }),
    }),
  });
}
function le(e) {
  let t = f(e.id) ?? [],
    [n, r] = B.useState(0);
  return (
    _(() => {
      t.length > 0 && r((n + 1) % t.length);
    }, e.nIntervalMS),
    !t?.length || n == -1
      ? null
      : (0, Z.jsx)(`div`, {
          className: ne,
          children: t.map((e, t) =>
            (0, Z.jsx)(
              `img`,
              {
                className: m(re, t == n && `B638L5YAOi8-`),
                src: N.BASE_URL_SHARED_CDN + `/store_item_assets/` + e.filename,
                alt: ``,
              },
              e.filename,
            ),
          ),
        })
  );
}
function ue(e) {
  return D.logged_in
    ? (0, Z.jsx)(u, {
        placeholderHeight: 390,
        rootMargin: `100% 0px 100% 0px`,
        children: (0, Z.jsx)(ae, {
          ...e,
          bHasFooterActionLegend: !0,
          eGamepadSeeMoreButton: `X`,
        }),
      })
    : null;
}
export { ue as default };
