/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import { It as t, dt as n, l as r } from "./chunk~01cfc309bf.js";
import { s as i } from "./chunk~2f8c67b4de.js";
import {
  Br as a,
  Cs as o,
  Eb as s,
  Qc as c,
  bs as l,
  oi as u,
  wl as d,
  wr as f,
} from "./main.js";
var p = e(t()),
  m = `-POP4zTRo6U-`,
  h = `dzdTC1QVCoU-`,
  g = `p3qQHic3po0-`,
  _ = `ryiex66J3pM-`,
  v = n();
function y(e) {
  let {
      title: t,
      tooltip: n,
      getMinimized: o,
      toggleMinimized: s,
      className: l,
      children: u,
      elAdditionalButtons: f,
    } = e,
    p = r(() => o());
  return (0, v.jsxs)(v.Fragment, {
    children: [
      (0, v.jsxs)(`div`, {
        className: c(l, m, g, `SectionTitleHeader`),
        children: [
          (0, v.jsxs)(`div`, {
            className: c(i, `EventEditorTextTitle`),
            children: [t, !!n && (0, v.jsx)(a, { tooltip: n })],
          }),
          (0, v.jsxs)(`div`, {
            className: h,
            children: [
              f,
              (0, v.jsx)(x, { bIsMinimized: p, fnToggleMinimize: s }),
            ],
          }),
        ],
      }),
      !p && (0, v.jsx)(d, { children: u }),
    ],
  });
}
function b(e) {
  let [t, n] = p.useState(!!e.bStartMinimized);
  return (0, v.jsx)(y, {
    ...e,
    getMinimized: () => t,
    toggleMinimized: () => n(!t),
    children: e.children,
  });
}
function x(e) {
  let { bIsMinimized: t, fnToggleMinimize: n } = e;
  return (0, v.jsx)(u, {
    toolTipContent: s(
      t ? `#Section_Maximize_Tooltip` : `#Section_Minimize_Tooltip`,
    ),
    children: (0, v.jsx)(f, {
      className: _,
      onClick: n,
      children: e.bIsMinimized ? (0, v.jsx)(l, {}) : (0, v.jsx)(o, {}),
    }),
  });
}
export { b as n, x as t };
