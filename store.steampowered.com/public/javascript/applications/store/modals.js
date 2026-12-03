/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import { It as t, dt as n } from "./chunk~01cfc309bf.js";
import {
  $n as r,
  $u as i,
  Ba as a,
  Hi as o,
  Kn as s,
  Lr as c,
  Rc as l,
  Ur as u,
  Va as d,
  Wn as f,
  Xn as p,
  Zn as m,
  bn as h,
  er as g,
  fl as _,
  gr as v,
  hr as y,
  nu as b,
  qn as x,
  rx as S,
  vl as C,
} from "./main.js";
var w = e(t()),
  T = n();
function E(e) {
  let { popup: t, className: n, ...r } = e,
    a = m(t),
    o = w.useRef(null);
  return (
    w.useEffect(() => {
      let e = o.current;
      if (e && i(t, `Window.SetResizeGrip`)) {
        let n = 0,
          r = 0,
          i = e.getBoundingClientRect(),
          o = e.ownerDocument.defaultView;
        (i &&
          o &&
          !a &&
          ((n = Math.ceil(o.innerWidth - i.left)),
          (r = Math.ceil(o.innerHeight - i.top))),
          t.SteamClient.Window.SetResizeGrip(n, r));
      }
      return () => {
        i(t, `Window.SetResizeGrip`) &&
          t.SteamClient.Window.SetResizeGrip(0, 0);
      };
    }, [t, a]),
    a
      ? null
      : (0, T.jsx)(`div`, {
          className: l(`window_resize_grip`, n),
          ref: o,
          ...r,
        })
  );
}
var D = (e) => O({ modal: !0, ...e });
function O(e) {
  let t = d().ownerWindow,
    n = S(),
    [r, i] = w.useState(() =>
      n ||
      (e.onlyPopoutIfNeeded === !0 &&
        e.popupHeight < t.innerHeight * 0.9 &&
        e.popupWidth < t.innerWidth * 0.9 &&
        t.document.visibilityState == `visible`)
        ? `inline`
        : `popout`,
    );
  return r === `inline`
    ? (0, T.jsx)(h, { active: !0, children: e.children })
    : r === `popout`
      ? (0, T.jsx)(A, { ...e })
      : null;
}
function k(e) {
  let { popup: t, children: n, bFitToContent: r, className: i, ...a } = e,
    o = w.useCallback(
      (e) => {
        let n = Math.ceil(e.borderBoxSize[0].inlineSize),
          r = Math.ceil(e.borderBoxSize[0].blockSize);
        t?.SteamClient.Window.ResizeTo(n, r, !0);
      },
      [t],
    ),
    s = C(o);
  return (0, T.jsx)(`div`, {
    className: l(`PopupFullWindow`, r && `FitToContent`, i),
    ref: r ? s : void 0,
    ...a,
    children: n,
  });
}
function A(e) {
  let {
      strName: t,
      strTitle: n,
      popupWidth: i,
      popupHeight: l,
      browserType: f,
      onDismiss: m,
      bFitToContent: h,
      refPopup: v,
      children: y,
      titleBarClassName: S,
      saveDimensionsKey: C,
    } = e,
    D = d()?.ownerWindow,
    O = x(),
    A = { ...g(C), onClose: m },
    M = 0;
  (e.resizable && (M |= c.Resizable),
    (e.minWidth || e.minHeight) && (M |= c.ApplyBrowserScaleToDimensions),
    e.fullscreen && (M |= c.FullScreen));
  let N = `PopupWindow_` + (t ? `${t}_` : ``) + w.useId(),
    { popup: P, element: F } = r(
      N,
      {
        title: n,
        dimensions: { width: i, height: l },
        html_class: `client_chat_frame fullheight ModalDialogPopup`,
        body_class: `fullheight ModalDialogBody`,
        popup_class: `fullheight`,
        browserType: f,
        minWidth: e.minWidth,
        minHeight: e.minHeight,
        replace_existing_popup: !0,
        center_on_window: O?.BCenterPopupsOnWindow() ? D : void 0,
        eCreationFlags: M,
        target_browser: O?.GetBrowserInfo(),
      },
      A,
    );
  if (
    (w.useEffect(() => (b(v, P), () => b(v, void 0)), [v, P]),
    w.useEffect(() => {
      P && (P.document.title = n ?? t);
    }, [P, n, t]),
    !F)
  )
    return null;
  let I = e.modal ?? e.onlyPopoutIfNeeded,
    L = !e.resizable;
  return (0, T.jsxs)(T.Fragment, {
    children: [
      I && (0, T.jsx)(j, { popup: P }),
      _(
        (0, T.jsx)(a, {
          ownerWindow: P,
          children: (0, T.jsxs)(o, {
            children: [
              (0, T.jsxs)(k, {
                popup: P,
                bFitToContent: h,
                onContextMenu: u,
                children: [
                  (0, T.jsx)(p, {
                    className: S,
                    hideMin: L,
                    hideMax: L,
                    popup: P,
                    hideActions: !m,
                  }),
                  (0, T.jsx)(s, {
                    bCenterPopupsOnWindow: O?.BCenterPopupsOnWindow(),
                    browserInfo: O?.GetBrowserInfo(),
                    children: (0, T.jsx)(w.Suspense, {
                      fallback: null,
                      children: y,
                    }),
                  }),
                ],
              }),
              e.resizable && !h && (0, T.jsx)(E, { popup: P }),
            ],
          }),
        }),
        F,
      ),
    ],
  });
}
function j(e) {
  let { popup: t } = e,
    n = w.useCallback(() => {
      t?.SteamClient.Window.BringToFront();
    }, [t]);
  return (
    w.useEffect(n, [n]),
    (0, T.jsx)(h, {
      active: !0,
      children: (0, T.jsx)(`div`, {
        style: { position: `fixed`, left: 0, top: 0, right: 0, bottom: 0 },
        onClick: n,
      }),
    })
  );
}
function M(e) {
  let { labelledBy: t } = e || {},
    [n, r] = w.useState(void 0),
    i = w.useMemo(() => ({ setHeaderId: r }), []);
  return { headerId: t || n, context: i };
}
function N(e) {
  let {
      active: t,
      onDismiss: n,
      className: r,
      modalClassName: i,
      bGamepadUIScrollWithin: a,
      children: o,
      ...s
    } = e,
    { headerId: c, context: l } = M({ labelledBy: e[`aria-labelledby`] });
  return (0, T.jsx)(v.Provider, {
    value: l,
    children: (0, T.jsx)(h, {
      active: t,
      children: (0, T.jsx)(f, {
        onEscKeypress: n,
        className: i,
        bGamepadUIScrollWithin: a,
        children: (0, T.jsx)(y, {
          role: `dialog`,
          "aria-labelledby": c,
          className: r,
          ...s,
          children: o,
        }),
      }),
    }),
  });
}
function P(e) {
  let { className: t, children: n } = e;
  return (0, T.jsx)(h, {
    active: !0,
    children: (0, T.jsx)(`div`, { className: t, children: n }),
  });
}
export { P as n, D as r, N as t };
