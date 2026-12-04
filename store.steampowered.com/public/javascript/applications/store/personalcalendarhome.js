/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import { It as t, dt as n } from "./chunk~01cfc309bf.js";
import { _ as r, l as i, n as a, r as o } from "./chunk~4eed35ad1f.js";
import { n as s } from "./chunk~56437c278a.js";
import { r as c } from "./chunk~21cdc464a1.js";
import { n as l } from "./chunk~710e3cfd2f.js";
import { t as u } from "./chunk~4d16ce5d1a.js";
import {
  Ad as d,
  Bl as f,
  Gc as p,
  Ky as m,
  Qt as h,
  Rc as g,
  Sx as _,
  Uc as v,
  Uv as y,
  Xc as b,
  bl as x,
  d as S,
  da as C,
  ix as w,
  jl as T,
  la as E,
  ld as D,
  od as O,
  rd as k,
  sx as A,
  tn as j,
  ux as M,
  x as N,
} from "./main.js";
import { t as P } from "./chunk~6417efccc1.js";
import { n as F, r as I } from "./chunk~06708cbb41.js";
import { t as L } from "./chunk~4d6f892b8c.js";
var R = e(t(), 1),
  z = `nHdn-Ea4zSg-`,
  B = `_37RLKwjtCwE-`,
  V = `U-HkHHn6qDk-`,
  H = `IdjQXo6E9yc-`,
  U = `sGDLZ2AYREY-`,
  W = `maxz19gKOQc-`,
  G = `CAnATFwmik4-`,
  K = `N83ri6QShHM-`,
  q = `yD3gdO7T1NY-`,
  J = `-UQT03dsikU-`,
  Y = `e217oOT2n-w-`,
  X = `ojxRGZ9ipx0-`,
  ee = `DgabeNaTSbY-`,
  te = `_1P6OIcWhV5A-`,
  Z = n(),
  ne = {
    name: `personalcalendarPrefs`,
    options: { path: `/personalcalendar`, secure: !0, maxAge: 31536e6 },
    preferenceControls: { isTechnicallyNecessary: !0 },
  };
function re(e) {
  let {
      bShowNewBadge: t,
      bHasFooterActionLegend: n,
      onSeeMore: r,
      eGamepadSeeMoreButton: s = `Y`,
    } = e,
    l = m(ne),
    u = l ? JSON.parse(l) : void 0,
    d = i(940),
    f = O(),
    g = h(),
    _ = w(),
    v = new Date().getDay(),
    y = 13 + v,
    x = 22 - v,
    S = I(0, y, x),
    C = F(y, x, !0, !0).flat(),
    E = b(`${A.STORE_BASE_URL}personalcalendar`, f, g),
    { bShowSeeMoreHint: D, panelProps: k } = o(E, s),
    j = N.Localize(`#PersonalCalendar_Explore`),
    M = R.useCallback(() => r?.(E), [r, E]),
    P = r ? M : (k.onOptionsButton ?? k.onSecondaryButton),
    L =
      s == `X`
        ? { onSecondaryButton: P, onSecondaryActionDescription: j }
        : { onOptionsButton: P, onOptionsActionDescription: j };
  if (!S.data) return (0, Z.jsx)(p, { className: z });
  let W = S.data.arrAppInfos;
  return (
    u &&
      ((W = W.filter((e) => !u.bHideOwned || !e.bIsOwned)),
      (W = W.filter((e) => !u.bHideEarlyAccess || !e.bIsEarlyAccess)),
      (W = W.filter((e) => {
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
    (0, Z.jsxs)(p, {
      className: z,
      navEntryPreferPosition: T.PREFERRED_CHILD,
      ...k,
      ...L,
      children: [
        (0, Z.jsxs)(`div`, {
          className: B,
          children: [
            (0, Z.jsxs)(`div`, {
              className: V,
              children: [
                (0, Z.jsxs)(`div`, {
                  className: H,
                  children: [
                    t &&
                      (0, Z.jsx)(`span`, {
                        className: `x8jWPgfdVoI-`,
                        children: N.Localize(`#NewBadge`),
                      }),
                    N.Localize(`#PersonalCalendar_Title`),
                  ],
                }),
                (0, Z.jsx)(`div`, {
                  className: U,
                  children: N.Localize(`#PersonalCalendar_Subtitle`),
                }),
              ],
            }),
            !_ && (0, Z.jsx)(Q, { calendarURL: E, location: `desktop` }),
            _ && !n && (0, Z.jsx)(a, { label: j, shown: D, button: s }),
          ],
        }),
        (0, Z.jsx)(c, {
          visibleElements: 5,
          hideArrows: !1,
          disableEdgeWrap: !0,
          hidePips: _,
          screenIsWide: d,
          startingSlide: 10,
          className: _ ? void 0 : `fiveElementEightGap`,
          children: C.map((e, t) =>
            (0, Z.jsx)(
              ae,
              {
                bInitialFocus: t === 10,
                nTimestamp: e,
                arrAppInfos: W,
                nRankThreshold: u?.nResultsToShow ?? 100,
                bGamepadWishlist: s == `X`,
              },
              e,
            ),
          ),
        }),
        !_ && (0, Z.jsx)(Q, { calendarURL: E, location: `mobile` }),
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
        children: N.Localize(`#PersonalCalendar_Explore`),
      }),
    }),
  });
}
function ie(e) {
  let t = new Date(e * 1e3);
  t.getDay() == 1 && t.setDate(t.getDate() - 2);
  let n = new Date(e * 1e3);
  return (
    n.setDate(n.getDate() + 1),
    [Math.floor(t.getTime() / 1e3), Math.floor(n.getTime() / 1e3)]
  );
}
function ae(e) {
  let {
      nTimestamp: t,
      bInitialFocus: n,
      arrAppInfos: r,
      nRankThreshold: i,
      bGamepadWishlist: a,
    } = e,
    o = O(),
    s = h(),
    c = b(`${A.STORE_BASE_URL}personalcalendar`, o, s),
    l = { weekday: `short` },
    u = { day: `numeric`, month: `numeric` },
    d = new Date(t * 1e3),
    f = new Date(),
    m =
      d.getDate() === f.getDate() &&
      d.getMonth() === f.getMonth() &&
      d.getFullYear() === f.getFullYear(),
    _ = d > f,
    v = d.toLocaleDateString(E(), l),
    y = d.toLocaleString(E(), u),
    [S, D] = ie(t),
    k = r
      .filter((e) => e.nReleaseDate >= S && e.nReleaseDate < D)
      .sort((e, t) =>
        e.bIsWishlisted && !t.bIsWishlisted
          ? -1
          : t.bIsWishlisted && !e.bIsWishlisted
            ? 1
            : e.nRank - t.nRank,
      ),
    j = i ?? 100,
    M = k.filter((e) => e.nRank <= j).length - 2,
    P = k.length == 0,
    [F, I] = R.useState(!1),
    L = w(),
    z = R.useRef(null);
  return (
    R.useEffect(() => {
      if (n && L && z.current) {
        let e = z.current.closest(`.carousel__slide`),
          t = z.current.closest(`.carousel__slider-tray-wrapper`);
        t && e && (t.scrollLeft = e.offsetLeft);
      }
    }, [n, L]),
    (0, Z.jsxs)(p, {
      className: g(W, m && `_8XPG-IbvHHs-`, _ && `N3v3VnhKgU8-`, P && void 0),
      "flow-children": `column`,
      children: [
        (0, Z.jsxs)(`div`, {
          className: G,
          children: [
            !m && (0, Z.jsx)(`div`, { className: `FeN6na6SvAg-`, children: v }),
            !m && (0, Z.jsx)(`div`, { className: `bLQQ-syFWHg-`, children: y }),
            m &&
              (0, Z.jsx)(`div`, {
                className: `lGsGMjZ-9IE-`,
                children: N.Localize(`#Time_Today`),
              }),
          ],
        }),
        (0, Z.jsx)(p, {
          className: K,
          "flow-children": `column`,
          navEntryPreferPosition: T.MAINTAIN_Y,
          preferredFocus: n && !F,
          ref: z,
          onFocusWithin: () => I(!0),
          children: (0, Z.jsxs)(Z.Fragment, {
            children: [
              k
                .slice(0, 2)
                .map((e) =>
                  (0, Z.jsx)(
                    oe,
                    { nAppID: e.nAppID, bGamepadWishlist: a },
                    e.nAppID,
                  ),
                ),
              P &&
                (0, Z.jsx)(`div`, {
                  className: `MDx-yf8h-Ww-`,
                  children: C(
                    N.Localize(`#PersonalCalendar_EmptyDay`),
                    (0, Z.jsx)(`a`, { href: c }),
                  ),
                }),
            ],
          }),
        }),
        !L &&
          M > 0 &&
          (0, Z.jsx)(x, {
            href: c,
            className: `rsPEubiF9HI-`,
            children: N.Localize(`#PersonalCalendar_More`, M),
          }),
      ],
    })
  );
}
var $ = `personalcalendar-homepage`;
function oe(e) {
  let t = y({ appid: e.nAppID }),
    n = s(e.bGamepadWishlist ? { appid: e.nAppID } : void 0),
    a = i(940),
    o = w(),
    [c, l] = R.useState(!1),
    [f, m] = R.useState(!1),
    [h, _] = R.useState(!1),
    v = D($),
    b = t.data === null ? void 0 : t.data,
    x = L(b, a || o ? `main_capsule` : `hero_capsule`),
    { data: C } = d(),
    T = C?.preferences?.disable_microtrailers,
    E = c || f || h;
  return (0, Z.jsx)(k, {
    feature: $,
    children: (0, Z.jsx)(S, {
      itemid: { appid: e.nAppID },
      children: (0, Z.jsxs)(p, {
        className: q,
        onGamepadFocus: () => m(!0),
        onGamepadBlur: () => m(!1),
        ...n,
        onOKActionDescription: n.onOptionsButton ? null : void 0,
        children: [
          (0, Z.jsx)(u, {
            id: { appid: e.nAppID },
            hoverClassName: J,
            disableScreenshots: !0,
            children: (0, Z.jsx)(j, {
              appID: e.nAppID,
              children: (0, Z.jsxs)(p, {
                className: g(Y, (c || h) && `T5zU104tmR0-`),
                onMouseOver: () => l(!0),
                onMouseOut: () => l(!1),
                children: [
                  (0, Z.jsx)(`img`, { className: X, src: x, alt: `` }),
                  T &&
                    E &&
                    (0, Z.jsx)(se, {
                      id: { appid: e.nAppID },
                      nIntervalMS: 1e3,
                    }),
                  !T &&
                    (0, Z.jsx)(r, {
                      id: { appid: e.nAppID },
                      active: E,
                      bIsHoverMode: !0,
                    }),
                ],
              }),
            }),
          }),
          (0, Z.jsx)(P, { appid: e.nAppID, snr: v, onActiveChange: _ }),
        ],
      }),
    }),
  });
}
function se(e) {
  let t = v(e.id) ?? [],
    [n, r] = R.useState(0);
  return (
    f(() => {
      t.length > 0 && r((n + 1) % t.length);
    }, e.nIntervalMS),
    !t?.length || n == -1
      ? null
      : (0, Z.jsx)(`div`, {
          className: ee,
          children: t.map((e, t) =>
            (0, Z.jsx)(
              `img`,
              {
                className: g(te, t == n && `B638L5YAOi8-`),
                src: _.BASE_URL_SHARED_CDN + `/store_item_assets/` + e.filename,
                alt: ``,
              },
              e.filename,
            ),
          ),
        })
  );
}
function ce(e) {
  return M.logged_in
    ? (0, Z.jsx)(l, {
        placeholderHeight: 390,
        rootMargin: `100% 0px 100% 0px`,
        children: (0, Z.jsx)(re, {
          ...e,
          bHasFooterActionLegend: !0,
          eGamepadSeeMoreButton: `X`,
        }),
      })
    : null;
}
export { ce as default };
