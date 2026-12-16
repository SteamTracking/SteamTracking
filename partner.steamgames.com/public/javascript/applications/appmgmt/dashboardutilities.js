/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { At as e, cn as t, vt as n, z as r } from "./chunk~de7f2df91c.js";
import { Et as i, bt as a, wt as o } from "./chunk~25a6634263.js";
import { C as s } from "./chunk~31ad425656.js";
import { s as c } from "./chunk~bd90a5fce7.js";
import { i as l } from "./chunk~95681666c7.js";
import { a as u, i as d } from "./chunk~a292304e38.js";
import { c as f, f as p, i as m } from "./chunk~c12081e677.js";
var h = t(e(), 1),
  g = t(i(), 1),
  _ = `WKhffzvaq2A-`;
function v() {
  return _;
}
var y = n();
function b(e) {
  let { extracted: t, remaining: n } = l(e),
    {
      value: i,
      onTextChange: s,
      onTextClear: c,
      clearable: _,
      onChange: b,
      radius: S,
      variant: C,
      size: w,
      beforeContent: T,
      afterContent: E,
      inputRef: D,
      ref: O,
      disabled: k,
      gamepadFocusable: A = !0,
      status: j,
      ...M
    } = n,
    N = r(),
    P = (e) => {
      k || (s(e.target.value), b && b(e));
    },
    F = () => {
      (s(``), c && c());
    },
    I = !!i && _,
    L = I ? (0, y.jsx)(p, { onClick: F, cursor: `pointer`, hitSlop: !0 }) : E,
    R = d(`TextInput`, C),
    z = {
      ...t,
      variant: R,
      size: w,
      radius: S,
      status: j,
      beforeContent: T,
      afterContent: L,
      ref: O,
      disabled: k,
    },
    B = (0, h.useRef)(null),
    V = (e) => {
      B.current && e.target !== B.current && B.current.focus();
    },
    H = A && N,
    U = H ? x : `input`,
    W =
      H && I && !k
        ? {
            onSecondaryButton: F,
            actionDescriptionMap: { [o.SECONDARY]: m.Localize(`#Clear`) },
          }
        : {};
  return (0, y.jsx)(f, {
    cursor: `text`,
    ...z,
    onClick: V,
    children: (0, y.jsx)(U, {
      ref: a(D, B),
      type: `text`,
      "aria-disabled": k,
      readOnly: k,
      className: (0, g.default)(u(), v()),
      value: i || ``,
      onChange: P,
      ...W,
      ...M,
    }),
  });
}
function x(e) {
  return (0, y.jsx)(c, { noFocusRing: !0, ...e });
}
function S(e) {
  if (!e || e.trim().length == 0) return null;
  try {
    return JSON.parse(e);
  } catch {
    return null;
  }
}
function C(...e) {
  return [...new Set(e.flat())];
}
function w(e) {
  let { href: t, children: n } = e;
  return t
    ? (0, y.jsx)(`a`, { ...e, children: n })
    : (0, y.jsx)(y.Fragment, { children: n });
}
function T(e, t) {
  let n = {
      sText: s(`#Dashboard_UpcomingEvents_AppReleaseState_unavailable`),
      sTooltip: s(
        `#Dashboard_UpcomingEvents_AppReleaseState_unavailable_Description`,
      ),
      bPrereleaseOrReleased: !1,
    },
    r = {
      sText: s(`#Dashboard_UpcomingEvents_AppReleaseState_storepagenotlive`),
      sTooltip: void 0,
      bPrereleaseOrReleased: !1,
    },
    i = {
      released: {
        sText: s(`#Dashboard_UpcomingEvents_AppReleaseState_released`),
        sTooltip: s(
          `#Dashboard_UpcomingEvents_AppReleaseState_released_Description`,
        ),
        bPrereleaseOrReleased: !0,
      },
      prerelease: {
        sText: s(`#Dashboard_UpcomingEvents_AppReleaseState_prerelease`),
        sTooltip: s(
          `#Dashboard_UpcomingEvents_AppReleaseState_prerelease_Description`,
        ),
        bPrereleaseOrReleased: !0,
      },
      ownersonly: {
        sText: s(`#Dashboard_UpcomingEvents_AppReleaseState_ownersonly`),
        sTooltip: s(
          `#Dashboard_UpcomingEvents_AppReleaseState_ownersonly_Description`,
        ),
        bPrereleaseOrReleased: !1,
      },
      preloadonly: {
        sText: s(`#Dashboard_UpcomingEvents_AppReleaseState_preloadonly`),
        sTooltip: s(
          `#Dashboard_UpcomingEvents_AppReleaseState_preloadonly_Description`,
        ),
        bPrereleaseOrReleased: !1,
      },
      disabled: {
        sText: s(`#Dashboard_UpcomingEvents_AppReleaseState_disabled`),
        sTooltip: s(
          `#Dashboard_UpcomingEvents_AppReleaseState_disabled_Description`,
        ),
        bPrereleaseOrReleased: !1,
      },
    },
    a = n;
  return (e in i ? (a = i[e]) : t || (a = r), a);
}
function E(e) {
  if (e.type == `seasonalsale`) {
    let t = e.name.toLowerCase();
    if (t.includes(`spring`)) return `#dd71d4`;
    if (t.includes(`summer`)) return `#29c6ec`;
    if (t.includes(`autumn`)) return `#ac240c`;
    if (t.includes(`winter`)) return `#01704f`;
  }
}
function D(e) {
  let t = 0;
  for (let n = 0; n < e.length; n++) t = e.charCodeAt(n) + ((t << 5) - t);
  return `hsl(${t % 360}, ${50 + (t % 50)}%, ${40 + (t % 30)}%, 0.25)`;
}
export { C as a, v as c, S as i, D as n, E as o, T as r, b as s, w as t };
