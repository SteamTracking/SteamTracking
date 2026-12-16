/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import { It as t, M as n, dt as r } from "./chunk~01cfc309bf.js";
import {
  Hl as i,
  Ul as a,
  Xc as o,
  al as s,
  io as c,
  yx as l,
} from "./main.js";
var u = e(t(), 1),
  d = e(n(), 1),
  f = `YAxuZ29pC9k-`,
  p = `u0AMI7eXw6w-`,
  m = r(),
  h = Object.assign(g, { Root: _, Content: y });
function g(e) {
  let { children: t, className: n, ...r } = e;
  return (0, m.jsx)(h.Root, {
    ...r,
    children: (0, m.jsx)(h.Content, { className: n, children: t }),
  });
}
function _(e) {
  let {
      onClose: t,
      className: n,
      navID: r,
      children: i,
      allowScrollBehind: a,
      onPointerDown: o,
      onPointerUp: s,
      ...l
    } = e,
    [p, h] = u.useState(!1),
    g = u.useCallback((e) => {
      e &&
        (e.showModal(),
        e.ownerDocument.defaultView &&
          h(
            e.ownerDocument.body.scrollHeight >
              e.ownerDocument.defaultView.innerHeight,
          ));
    }, []),
    _ = u.useRef(!1),
    y = u.useCallback(
      (e) => {
        ((_.current = e.target == e.currentTarget), o?.(e));
      },
      [o],
    ),
    b = u.useCallback(
      (e) => {
        (e.target != e.currentTarget && (_.current = !1), s?.(e));
      },
      [s],
    ),
    x = u.useCallback(
      (e) => {
        e.target == e.currentTarget && _.current && t(`backdropclick`);
      },
      [t],
    );
  return (0, m.jsx)(v, {
    navID: r ?? `ModalDialog`,
    onClose: t,
    children: (0, m.jsx)(`dialog`, {
      ref: g,
      className: (0, d.default)(f, !a && p && `egtbEvvs2Oc-`, n),
      onClose: () => t(`onclose`),
      onClick: x,
      ...l,
      onPointerDown: y,
      onPointerUp: b,
      children: (0, m.jsx)(c, { children: i }),
    }),
  });
}
function v(e) {
  let { navID: t, onClose: n, children: r } = e,
    o = u.useCallback(() => n(`cancelbutton`), [n]),
    s = u.useRef(void 0);
  return (
    i(s, !0, !0),
    l()
      ? (0, m.jsx)(a, {
          navID: t ?? `ModalDialog`,
          onCancelButton: o,
          modal: !0,
          navTreeRef: s,
          children: r,
        })
      : (0, m.jsx)(m.Fragment, { children: r })
  );
}
function y(e) {
  let { className: t, children: n } = e;
  return (0, m.jsx)(`div`, {
    className: (0, d.default)(p, t),
    onClick: (e) => e.stopPropagation(),
    children: n,
  });
}
var b = `sgMEGCsNg7c-`,
  x = `zSTkW-sxkis-`,
  S = `s682fjGpPIQ-`,
  C = `_3FHQnSAvzY8-`;
function w(e) {
  let {
    onClose: t,
    className: n,
    navID: r,
    children: i,
    strTitle: a,
    wideMode: c,
    ...l
  } = e;
  return (0, m.jsx)(h, {
    onClose: t,
    navID: r ?? `SimpleModalDialog`,
    ...l,
    children: (0, m.jsxs)(`div`, {
      className: (0, d.default)(n, b, c && `GJxb9L6ppZw-`),
      children: [
        ` `,
        (0, m.jsxs)(s, {
          className: x,
          children: [
            a && (0, m.jsx)(`div`, { className: `pxN-7GRnbkY-`, children: a }),
            (0, m.jsx)(`button`, {
              onClick: (e) => (t(`xclick`), e.preventDefault(), !1),
              className: S,
              children: (0, m.jsx)(o, {}),
            }),
          ],
        }),
        (0, m.jsx)(`div`, { className: C, children: i }),
      ],
    }),
  });
}
export { h as n, w as t };
