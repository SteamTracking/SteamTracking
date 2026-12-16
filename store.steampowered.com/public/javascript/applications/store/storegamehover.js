/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import { It as t, dt as n } from "./chunk~01cfc309bf.js";
import {
  Oy as r,
  Pl as i,
  Sd as a,
  Sx as o,
  _l as s,
  tn as c,
  ul as l,
} from "./main.js";
var u = e(t(), 1),
  d = n();
function f(e) {
  if (e) {
    if (`appid` in e) return `app`;
    if (`bundleid` in e) return `bundle`;
    if (`packageid` in e) return `sub`;
  }
}
function p(e) {
  let {
      id: t,
      hoverClassName: n,
      fnGetIDOverride: i,
      fnHoverState: a,
      disableScreenshots: o,
      children: s,
    } = e,
    c = u.useRef(null),
    l = u.useCallback(
      (e) => {
        let n = f(t);
        n &&
          (a && a(!0),
          window.GameHover &&
            (c.current &&
              o &&
              (c.current.dataset.hoverDisableScreenshots = `true`),
            window.GameHover(i ? i() : c.current, e, `global_hover`, {
              type: n,
              id: r(t).id,
              v6: 1,
            })));
      },
      [a, i, o, t],
    ),
    p = u.useCallback(
      (e) => {
        f(t) &&
          (a && e.relatedTarget && a(!1),
          window.HideGameHover &&
            window.HideGameHover(i ? i() : c.current, e, `global_hover`));
      },
      [t, a, i],
    );
  return (0, d.jsx)(`div`, {
    ref: c,
    className: n,
    onMouseEnter: l,
    onMouseLeave: p,
    onFocus: l,
    onBlur: p,
    children: s,
  });
}
function m(e) {
  let { id: t, strExtraParams: n, fnOnClickOverride: u, strOverrideURL: m } = e,
    h = a(),
    g = c(),
    _ = s(
      m ||
        (t && `creatorid` in t
          ? l(`${o.STORE_BASE_URL}curator/${r(t).id}${n ? `?${n}` : ``}`, h, g)
          : l(
              `${o.STORE_BASE_URL}${f(t)}/${r(t).id}${n ? `?${n}` : ``}`,
              h,
              g,
            )),
    );
  return (0, d.jsx)(p, {
    ...e,
    children: (0, d.jsx)(i, {
      className: e.className,
      href: u ? void 0 : _,
      target: o.IN_CLIENT || u ? void 0 : `_blank`,
      rel: `noopener noreferrer`,
      onClick: u,
      children: e.children,
    }),
  });
}
export { p as n, m as t };
