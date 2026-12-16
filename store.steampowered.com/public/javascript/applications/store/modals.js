/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import { It as t, dt as n } from "./chunk~01cfc309bf.js";
import {
  $i as r,
  Dr as i,
  El as a,
  Er as o,
  Jr as s,
  Ml as c,
  Mn as l,
  Qc as u,
  cr as d,
  dr as f,
  ei as p,
  gu as m,
  ir as h,
  no as g,
  nr as _,
  pd as v,
  ro as y,
  rr as b,
  sr as x,
  ur as S,
  yx as C,
} from "./main.js";
var w = e(t()),
  T = n();
function E(e) {
  let { popup: t, className: n, ...r } = e,
    i = d(t),
    a = w.useRef(null);
  return (
    w.useEffect(() => {
      let e = a.current;
      if (e && v(t, `Window.SetResizeGrip`)) {
        let n = 0,
          r = 0,
          a = e.getBoundingClientRect(),
          o = e.ownerDocument.defaultView;
        (a &&
          o &&
          !i &&
          ((n = Math.ceil(o.innerWidth - a.left)),
          (r = Math.ceil(o.innerHeight - a.top))),
          t.SteamClient.Window.SetResizeGrip(n, r));
      }
      return () => {
        v(t, `Window.SetResizeGrip`) &&
          t.SteamClient.Window.SetResizeGrip(0, 0);
      };
    }, [t, i]),
    i
      ? null
      : (0, T.jsx)(`div`, {
          className: u(`window_resize_grip`, n),
          ref: a,
          ...r,
        })
  );
}
var D = (e) => O({ modal: !0, ...e });
function O(e) {
  let t = y().ownerWindow,
    n = C(),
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
    ? (0, T.jsx)(l, { active: !0, children: e.children })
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
    s = c(o);
  return (0, T.jsx)(`div`, {
    className: u(`PopupFullWindow`, r && `FitToContent`, i),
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
      popupHeight: o,
      browserType: c,
      onDismiss: l,
      bFitToContent: u,
      refPopup: d,
      children: _,
      titleBarClassName: v,
      saveDimensionsKey: C,
    } = e,
    D = y()?.ownerWindow,
    O = h(),
    A = { ...f(C), onClose: l },
    M = 0;
  (e.resizable && (M |= s.Resizable),
    (e.minWidth || e.minHeight) && (M |= s.ApplyBrowserScaleToDimensions),
    e.fullscreen && (M |= s.FullScreen));
  let N = `PopupWindow_` + (t ? `${t}_` : ``) + w.useId(),
    { popup: P, element: F } = S(
      N,
      {
        title: n,
        dimensions: { width: i, height: o },
        html_class: `client_chat_frame fullheight ModalDialogPopup`,
        body_class: `fullheight ModalDialogBody`,
        popup_class: `fullheight`,
        browserType: c,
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
    (w.useEffect(() => (m(d, P), () => m(d, void 0)), [d, P]),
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
      a(
        (0, T.jsx)(g, {
          ownerWindow: P,
          children: (0, T.jsxs)(r, {
            children: [
              (0, T.jsxs)(k, {
                popup: P,
                bFitToContent: u,
                onContextMenu: p,
                children: [
                  (0, T.jsx)(x, {
                    className: v,
                    hideMin: L,
                    hideMax: L,
                    popup: P,
                    hideActions: !l,
                  }),
                  (0, T.jsx)(b, {
                    bCenterPopupsOnWindow: O?.BCenterPopupsOnWindow(),
                    browserInfo: O?.GetBrowserInfo(),
                    children: (0, T.jsx)(w.Suspense, {
                      fallback: null,
                      children: _,
                    }),
                  }),
                ],
              }),
              e.resizable && !u && (0, T.jsx)(E, { popup: P }),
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
    (0, T.jsx)(l, {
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
      modalClassName: a,
      bGamepadUIScrollWithin: s,
      children: c,
      ...u
    } = e,
    { headerId: d, context: f } = M({ labelledBy: e[`aria-labelledby`] });
  return (0, T.jsx)(i.Provider, {
    value: f,
    children: (0, T.jsx)(l, {
      active: t,
      children: (0, T.jsx)(_, {
        onEscKeypress: n,
        className: a,
        bGamepadUIScrollWithin: s,
        children: (0, T.jsx)(o, {
          role: `dialog`,
          "aria-labelledby": d,
          className: r,
          ...u,
          children: c,
        }),
      }),
    }),
  });
}
function P(e) {
  let { className: t, children: n } = e;
  return (0, T.jsx)(l, {
    active: !0,
    children: (0, T.jsx)(`div`, { className: t, children: n }),
  });
}
export { P as n, D as r, N as t };
