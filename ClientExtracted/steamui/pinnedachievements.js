import { o as e } from "./chunk~f025431ab0.js?contenthash=C8f2gWku";
import {
  Pn as t,
  at as n,
  eo as r,
} from "./chunk~3126832f23.js?contenthash=B40GC_DU";
import {
  Vu as i,
  c as a,
  ji as o,
  n as s,
  o as c,
} from "./chunk~6780060d19.js?contenthash=C1EowFDg";
import { t as l } from "./chunk~7f38fefeac.js?contenthash=B2NENpWg";
import { a as u, vt as d } from "./chunk~fac4c69429.js?contenthash=B3cPJHG0";
import { t as f } from "./chunk~9302435e81.js?contenthash=DpC9ZrAj";
import { t as p } from "./chunk~726542bc75.js?contenthash=Pe9U2pKI";
import { n as m, r as h } from "./chunk~95681666c7.js?contenthash=9ZPlzoDO";
import {
  Bt as g,
  Fn as _,
  Ft as v,
  Gt as y,
  Ht as b,
  Jt as x,
  Kt as S,
  Nt as C,
  Qt as w,
  Rt as T,
  Ut as E,
  Vt as D,
  Wt as O,
  Xt as k,
  Yt as A,
  Zt as j,
  qt as M,
  zt as N,
} from "./chunk~5ad53110ba.js?contenthash=B3krLg4g";
var P = e(r(), 1),
  F = `hBLCLdn2tcs-`,
  I = `bN6u4xtOHtc-`,
  L = `U5fKIgoCxiI-`,
  R = `QVhrOAytWng-`,
  z = `OKiuZfoJJfo-`,
  B = `_07VYh0-d89M-`,
  V = `cHbz0FG1fVI-`,
  H = f(),
  U = 4;
function W(e) {
  let t = e.ownerDocument.defaultView;
  for (let n = e.parentElement; n && t; n = n.parentElement)
    if (/auto|scroll/.test(t.getComputedStyle(n).overflowY)) return n;
  return e.ownerDocument.scrollingElement;
}
function G() {
  return n((e) => {
    let t = e?.ownerDocument.defaultView;
    if (!e || !t) return;
    let n = W(e),
      r = n == e.ownerDocument.scrollingElement,
      i = e.offsetHeight,
      a = e.getBoundingClientRect().bottom,
      o = () => {
        ((i = e.offsetHeight), (a = e.getBoundingClientRect().bottom));
      },
      s = new t.ResizeObserver(() => {
        let i = t.devicePixelRatio,
          s =
            (e.getBoundingClientRect().height -
              (parseFloat(e.style.paddingBottom) || 0)) *
            i;
        e.style.paddingBottom = `${Math.max(0, Math.ceil(s - 0.01) - s) / i}px`;
        let c = e.getBoundingClientRect(),
          l =
            r || !n
              ? { top: 0, bottom: t.innerHeight }
              : n.getBoundingClientRect(),
          u = Math.round((c.bottom - a) * i);
        (n &&
          n.scrollTop > 0 &&
          c.top < l.top &&
          a < l.bottom &&
          u != 0 &&
          (n.scrollTop += u / i),
          o());
      });
    s.observe(e);
    let c = () => {
      e.offsetHeight == i && o();
    };
    return (
      e.ownerDocument.addEventListener(`scroll`, c, {
        capture: !0,
        passive: !0,
      }),
      () => {
        (s.disconnect(),
          e.ownerDocument.removeEventListener(`scroll`, c, { capture: !0 }));
      }
    );
  }, []);
}
function K(e) {
  let { appid: t, showGlobalRate: n } = T(),
    { isPinned: r } = N(),
    i = D(),
    a = g(),
    { data: o } = x(t),
    s = G(),
    c = (0, P.useMemo)(() => {
      let e = new Map();
      for (let t of o?.groups ?? [])
        for (let n of t.achievements) e.set(n.api_name, n);
      return e;
    }, [o]),
    [u, d] = (0, P.useState)();
  u && u.basis !== a?.pinnedAchievements && d(void 0);
  let f = u?.names ?? a?.pinnedAchievements,
    h = a?.setPinnedAchievements,
    y = a?.pinnedAchievements,
    b = (0, P.useMemo)(
      () =>
        y &&
        h &&
        ((e) => {
          (d({ basis: y, names: e }), h(e));
        }),
      [y, h],
    ),
    S = (0, P.useMemo)(
      () => (f ?? []).map((e) => c.get(e)).filter((e) => e !== void 0),
      [f, c],
    );
  return !f || !b
    ? null
    : (0, H.jsxs)(m, {
        ref: s,
        direction: `column`,
        gap: S.length > 0 ? `0` : `2`,
        paddingTop: { initial: `2`, sm: `4` },
        className: l(F, r && `Y7YR2ymN-Rk-`, v, n && `eEtCL8zfSBU-`),
        navProps: { focusableIfEmpty: !0 },
        children: [
          (0, H.jsx)(_, {
            contrast: `description`,
            weight: `heavy`,
            marginX: i,
            style: { lineHeight: `20px` },
            className: r ? B : void 0,
            children: w.Localize(
              `#Achievements_Table_PinnedTitle`,
              p(S.length),
            ),
          }),
          S.length > 0
            ? (0, H.jsx)(Y, {
                ...e,
                pinned: S,
                pinnedNames: f,
                setPinnedNames: b,
              })
            : (0, H.jsx)(_, {
                contrast: `description`,
                marginX: i,
                marginBottom: { initial: `2`, sm: `4` },
                children: w.Localize(`#Achievements_Pin_Empty`),
              }),
        ],
      });
}
function q(e) {
  let t = null;
  for (
    let n = e.closest(`[data-accent-color]`);
    n;
    n = n.parentElement?.closest(`[data-accent-color]`) ?? null
  )
    t = n;
  return {
    className: l(
      V,
      `noOpinionatedGlobalStyles`,
      v,
      e.closest(`.eEtCL8zfSBU-`) && `eEtCL8zfSBU-`,
    ),
    "data-accent-color": t?.getAttribute(`data-accent-color`) ?? void 0,
    "data-dull-color": t?.getAttribute(`data-dull-color`) ?? void 0,
    "data-body-text-color": t?.getAttribute(`data-body-text-color`) ?? void 0,
    style: {
      "--icon-size": window.getComputedStyle(e).getPropertyValue(`--icon-size`),
    },
  };
}
function J(e) {
  let {
      provided: n,
      snapshot: r,
      index: i,
      isLast: f,
      achievement: p,
      cloneRootProps: g,
      compareTo: _,
      compareProgress: v,
      globalPercentages: y,
      moveTo: x,
      moveBy: S,
      autoFocus: E,
    } = e,
    { appid: O, targetsteamid: A } = T(),
    { data: j } = k(O, A ?? ``),
    M = j?.achievements[p.internal_key],
    F = t(),
    { isPinned: I } = N(),
    L = D(),
    B = (e) => {
      s(
        (0, H.jsxs)(c, {
          children: [
            (0, H.jsx)(a, {
              onSelected: () => x(p.api_name, `top`),
              children: w.Localize(`#Achievements_Pin_MoveToTop`),
            }),
            (0, H.jsx)(a, {
              onSelected: () => x(p.api_name, `bottom`),
              children: w.Localize(`#Achievements_Pin_MoveToBottom`),
            }),
          ],
        }),
        e,
      );
    },
    V = r.isDropAnimating,
    W = n.draggableProps.onTransitionEnd;
  (0, P.useLayoutEffect)(() => {
    V && W?.({ propertyName: `transform` });
  }, [V, W]);
  let G = F
      ? {
          onButtonDown: (e) => {
            let t =
              e.detail?.button == d.BUMPER_LEFT
                ? -1
                : +(e.detail?.button == d.BUMPER_RIGHT);
            t == 0 ||
              (t < 0 && i == 0) ||
              (t > 0 && f) ||
              (e.stopPropagation(), e.preventDefault(), S(p.api_name, t));
          },
          actionDescriptionMap: {
            [d.BUMPER_LEFT]:
              i > 0 ? w.Localize(`#Achievements_Pin_MoveUp`) : null,
            [d.BUMPER_RIGHT]: f
              ? null
              : w.Localize(`#Achievements_Pin_MoveDown`),
          },
        }
      : void 0,
    K = { ...b(n.draggableProps.style ?? {}), marginBottom: U },
    q = (0, H.jsx)(`div`, {
      className: l(
        R,
        I && `kcFDYe0O-0k-`,
        r.isDragging && `lLrSidtylZE-`,
        r.isDragging && !r.draggingOver && `SUzEIytDHSo-`,
        E && `gRleWv2icIA-`,
      ),
      ref: n.innerRef,
      ...n.draggableProps,
      ...n.dragHandleProps,
      style: K,
      onContextMenu: B,
      children: (0, H.jsx)(h, {
        paddingX: L,
        className: z,
        children: (0, H.jsx)(C, {
          appid: O,
          achievement: p,
          progress: M,
          unlockedForSelf: M?.unlocked ?? !1,
          globalUnlockPercentage: y?.percentages[p.internal_key] ?? void 0,
          showProgress: !0,
          compareTo: _,
          compareProgress: v,
          tableindex: i,
          alwaysPinnable: !0,
          isLast: f || I,
          navProps: G,
          autoFocus: E,
          dragHandle:
            !F &&
            (0, H.jsx)(m, {
              align: `center`,
              flexShrink: `0`,
              alignSelf: `start`,
              height: `var(--icon-size, 48px)`,
              className: `RdF7WIlWeKA-`,
              children: (0, H.jsx)(u, {
                direction: `top`,
                toolTipContent: w.Localize(`#Achievements_Pin_DragToReorder`),
                style: { cursor: `inherit` },
                children: (0, H.jsx)(o, {
                  className: l(`ETIQ7fGYNMw-`, I && `_07VYh0-d89M-`),
                }),
              }),
            }),
        }),
      }),
    });
  return g ? (0, H.jsx)(`div`, { ...g, children: q }) : q;
}
function Y(e) {
  let { pinned: n, pinnedNames: r, setPinnedNames: a, compareTo: o } = e,
    { isPanel: s, appid: c } = T(),
    l = t(),
    { data: u } = A(c),
    d = j(c, o ?? []),
    f = i(),
    p = (0, P.useRef)(null),
    [m, h] = (0, P.useState)(56);
  (0, P.useEffect)(() => {
    if (!p.current) return;
    let e = parseInt(
      window.getComputedStyle(p.current).getPropertyValue(`--icon-size`),
    );
    isNaN(e) || h(e + (l ? 25 : 2));
  }, [l]);
  let g = (0, P.useRef)(0),
    _ = (0, P.useCallback)((e) => {
      let t = p.current?.querySelector(
        `[data-rfd-draggable-id="${CSS.escape(e.draggableId)}"]`,
      );
      g.current = t?.getBoundingClientRect().height ?? 0;
    }, []),
    v = (0, P.useCallback)(
      (e) => {
        e.destination &&
          e.destination.index != e.source.index &&
          a(E(r, e.source.index, e.destination.index));
      },
      [r, a],
    ),
    b = (0, P.useCallback)(
      (e, t) => {
        let n = r.filter((t) => t !== e);
        a(t == `top` ? [e, ...n] : [...n, e]);
      },
      [r, a],
    ),
    [x, C] = (0, P.useState)(),
    w = (0, P.useCallback)(
      (e, t) => {
        let n = r.indexOf(e);
        (a(E(r, n, n + t)), C(e));
      },
      [r, a],
    ),
    D = (0, P.useCallback)(
      (e, t, r) =>
        (0, H.jsx)(J, {
          provided: e,
          snapshot: t,
          index: r.source.index,
          isLast: !0,
          achievement: n[r.source.index],
          cloneRootProps: p.current ? q(p.current) : void 0,
          compareTo: o,
          compareProgress: d,
          globalPercentages: u,
          moveTo: b,
          moveBy: w,
        }),
      [n, o, d, u, b, w],
    ),
    k = (0, P.useCallback)(
      () => f?.ownerWindow?.document.body ?? window.document.body,
      [f],
    ),
    N = (0, P.useCallback)(
      (e, t) => {
        let r = n[e];
        return (0, H.jsxs)(`div`, {
          className: L,
          children: [
            (0, H.jsx)(
              S,
              {
                draggableId: r.api_name,
                index: e,
                children: (t, i) =>
                  (0, H.jsx)(J, {
                    provided: t,
                    snapshot: i,
                    index: e,
                    isLast: e == n.length - 1,
                    achievement: r,
                    compareTo: o,
                    compareProgress: d,
                    globalPercentages: u,
                    moveTo: b,
                    moveBy: w,
                    autoFocus: r.api_name == x,
                  }),
              },
              r.api_name,
            ),
            t == r.api_name &&
              (0, H.jsx)(`div`, { style: { height: g.current + U } }),
          ],
        });
      },
      [n, o, d, u, b, w, x],
    );
  return (0, H.jsx)(y, {
    onBeforeCapture: _,
    onDragEnd: v,
    stylesInsertionPoint: f?.ownerWindow?.document?.head,
    children: (0, H.jsx)(O, {
      droppableId: `pinned-achievements`,
      mode: `virtual`,
      direction: `vertical`,
      isCombineEnabled: !1,
      renderClone: D,
      getContainerForClone: k,
      children: (e, t) =>
        (0, H.jsx)(`div`, {
          className: I,
          style: { marginBottom: -4 },
          ref: (t) => {
            (e.innerRef(t), (p.current = t));
          },
          ...e.droppableProps,
          children: (0, H.jsx)(M, {
            navKey: `PinnedAchievementsList`,
            hintVirtualizeType: s ? `element` : `window`,
            bNativeScrollIntoView: !0,
            bBrowserScrollAnchoring: !0,
            nRows: n.length,
            nItemHeight: m + U,
            nRowGap: 0,
            overscan: 5,
            bDynamic: !0,
            renderItem: (e) => N(e, t.draggingFromThisWith ?? null),
          }),
        }),
    }),
  });
}
export { K as PinnedAchievementsList };
