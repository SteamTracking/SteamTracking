/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import { It as t, dt as n } from "./chunk~01cfc309bf.js";
import { i as r, r as i } from "./chunk~9a587079be.js";
import { _ as a, v as o } from "./chunk~4c65b375ad.js";
import { a as s, o as c } from "./chunk~af36c62e9f.js";
import {
  Aa as l,
  Bi as u,
  Bn as d,
  Db as f,
  Eb as p,
  Fl as m,
  Ha as h,
  Jc as g,
  Pa as _,
  Pl as v,
  Qc as y,
  Sx as b,
  Tx as x,
  Ua as S,
  al as C,
  as as w,
  ba as T,
  ci as E,
  h as D,
  ht as O,
  mt as k,
  pt as A,
  yx as j,
} from "./main.js";
import { t as M } from "./chunk~237be05bcf.js";
import { c as N, l as P, o as F, s as I } from "./chunk~4d7555c417.js";
var L = e(t(), 1),
  R = `JhE-VIaOh20-`,
  z = `_5pch4ZkEsrU-`,
  B = `TgnTV5wwjXI-`,
  V = `DOoZf2WttwQ-`,
  H = `T6Cml7K-44s-`,
  U = `tZqOA9Q93s4-`,
  W = `KRPWJkCT3yY-`,
  G = `U5rtQqR05aI-`,
  K = `_0DrosDTE6xc-`,
  q = `q-9FM04sm3I-`,
  J = `_7eM2xmUWww8-`,
  Y = n();
function X(e) {
  let { appID: t, strQueueName: n, bSSRPage: r = !1, bInPageRow: i = !1 } = e,
    a = M(),
    [o] = c(`inqueue`),
    [l] = c(`queue`),
    u = o ?? (r ? A(l) : void 0),
    f = d(),
    m = u ?? ``,
    [h, _] = (0, L.useState)(!1),
    v = j(),
    { eStoreDiscoveryQueueType: y, storePageFilter: b } = L.useMemo(
      () => k(m),
      [m],
    ),
    S = L.useMemo(() => ({ includeAppID: t, storePageFilter: b }), [t, b]),
    { showDiscoveryQueue: T } = D(y, S),
    E = L.useCallback(() => {
      _(!0);
    }, []);
  return h
    ? null
    : r
      ? (u !== void 0 &&
          x.logged_in &&
          (0, Y.jsx)(Z, {
            appID: t,
            strQueueParam: m,
            eStoreDiscoveryQueueType: y,
            storePageFilter: b,
            bWizardReady: a,
            showDiscoveryQueue: T,
            bInPageRow: i,
            onExit: () => s(f, { inqueue: null, queue: null }, !0),
          })) ||
        (i ? (0, Y.jsx)($, { appID: t, bWizardReady: a }) : null)
      : a
        ? (0, Y.jsxs)(C, {
            focusable: !0,
            className: W,
            onSecondaryButton: E,
            onOKButton: T,
            onOKActionDescription: p(`#DiscoveryQueue_ResumeWizard`),
            onSecondaryActionDescription: p(`#Button_Close`),
            children: [
              (0, Y.jsxs)(`button`, {
                type: `button`,
                onClick: T,
                className: G,
                children: [
                  (0, Y.jsx)(w, {}),
                  p(`#DiscoveryQueue_ResumeWizard`),
                  !!n && `: ` + n,
                ],
              }),
              !v &&
                (0, Y.jsx)(`button`, {
                  type: `button`,
                  className: `CqOWAiNFmcU-`,
                  onClick: E,
                  "aria-label": p(`#Button_Close`),
                  children: (0, Y.jsx)(g, {}),
                }),
            ],
          })
        : null;
}
function Z(e) {
  let {
      appID: t,
      strQueueParam: n,
      eStoreDiscoveryQueueType: s,
      storePageFilter: c,
      bWizardReady: d,
      showDiscoveryQueue: f,
      bInPageRow: p,
      onExit: m,
    } = e,
    g = j(),
    v = !!i(),
    { refCtn: x, nPinnedHeight: w, bSettled: T } = Q(p);
  (0, L.use)(P.Ready());
  let D = P.Localize(`#AppPage_DiscoveryQueue_Exit`),
    O = P.Localize(`#AppPage_DiscoveryQueue_Customize`),
    k = (0, Y.jsx)(C, {
      className: y(R, p && `mSFk1vTx8fk-`),
      onSecondaryButton: m,
      onSecondaryActionDescription: D,
      children: (0, Y.jsx)(r, {
        marginX: g ? `7` : { initial: `4`, md: `0` },
        children: (0, Y.jsxs)(h, {
          direction: `column`,
          gap: `1`,
          className: B,
          children: [
            (0, Y.jsx)(ee, {}),
            (0, Y.jsxs)(h, {
              direction: `row`,
              align: `center`,
              justify: `between`,
              gap: `2`,
              wrap: `wrap`,
              children: [
                (0, Y.jsxs)(h, {
                  direction: `row`,
                  align: `center`,
                  gap: `2`,
                  wrap: `wrap`,
                  children: [
                    (0, Y.jsx)(N, { appid: t, color: `blue`, bQueueBar: !0 }),
                    (0, Y.jsx)(F, { appid: t, bQueueBar: !0 }),
                    !v && (0, Y.jsx)(I, {}),
                    (0, Y.jsx)(E, {
                      toolTipContent: O,
                      children: (0, Y.jsx)(o, {
                        title: ``,
                        "aria-label": O,
                        color: `greyneutral`,
                        width: `30px`,
                        href: `${b.STORE_BASE_URL}account/preferences/#DiscoveryQueuePreferences`,
                        children: (0, Y.jsx)(S, {
                          width: `16px`,
                          className: U,
                          children: (0, Y.jsx)(u, {}),
                        }),
                      }),
                    }),
                  ],
                }),
                (0, Y.jsxs)(h, {
                  direction: `row`,
                  align: `center`,
                  gap: `2`,
                  children: [
                    (0, Y.jsx)(E, {
                      toolTipContent: P.Localize(
                        `#AppPage_DiscoveryQueue_Exit_Desc`,
                      ),
                      children: (0, Y.jsx)(a, {
                        title: ``,
                        "aria-label": D,
                        color: `greyneutral`,
                        width: `30px`,
                        minWidth: `30px`,
                        onClick: m,
                        children: (0, Y.jsx)(l, {}),
                      }),
                    }),
                    (0, Y.jsx)(E, {
                      toolTipContent: P.Localize(
                        `#AppPage_DiscoveryQueue_TrailerMode_Desc`,
                      ),
                      children: (0, Y.jsx)(_, {
                        color: `greyneutral`,
                        disabled: !d,
                        onClick: f,
                        children: P.Localize(
                          `#AppPage_DiscoveryQueue_TrailerMode`,
                        ),
                      }),
                    }),
                    (0, Y.jsx)(te, {
                      appID: t,
                      strQueueParam: n,
                      eStoreDiscoveryQueueType: s,
                      storePageFilter: c,
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
      }),
    });
  return p
    ? (0, Y.jsx)(`div`, {
        ref: x,
        className: y(V, w !== void 0 && `NDJ-5q-FPfM-`, T && `-WmvD-VsGLk-`),
        style: { "--pinned-height": `${w ?? 0}px` },
        children: k,
      })
    : k;
}
function Q(e) {
  let t = L.useRef(null),
    [n, r] = L.useState();
  L.useEffect(() => {
    let n = t.current;
    if (!e || !n) return;
    let i = () => {
      let e =
          parseFloat(
            getComputedStyle(n).getPropertyValue(
              `--store-menu-floating-height`,
            ),
          ) || 0,
        t = n.getBoundingClientRect().top < e;
      r((e) => (t ? (e ?? n.offsetHeight) : void 0));
    };
    return (
      i(),
      document.addEventListener(`scroll`, i, { capture: !0, passive: !0 }),
      () => document.removeEventListener(`scroll`, i, { capture: !0 })
    );
  }, [e]);
  let i = n !== void 0,
    [a, o] = L.useState(!1);
  return (
    L.useEffect(() => {
      if (!i) {
        o(!1);
        return;
      }
      let e = requestAnimationFrame(() => o(!0));
      return () => cancelAnimationFrame(e);
    }, [i]),
    { refCtn: t, nPinnedHeight: n, bSettled: a }
  );
}
function $(e) {
  let { appID: t, bWizardReady: n } = e,
    r = !!i(),
    { showDiscoveryQueue: a } = D(0);
  (0, L.use)(P.Ready());
  let o = P.Localize(`#AppPage_DiscoveryQueue_Start`);
  return (0, Y.jsx)(C, {
    className: z,
    children: (0, Y.jsxs)(h, {
      direction: `row`,
      align: `center`,
      justify: `between`,
      gap: `2`,
      wrap: `wrap`,
      children: [
        (0, Y.jsxs)(h, {
          direction: `row`,
          align: `center`,
          gap: `2`,
          wrap: `wrap`,
          children: [
            (0, Y.jsx)(N, { appid: t, color: `blue`, bQueueBar: !0 }),
            (0, Y.jsx)(F, { appid: t, bQueueBar: !0 }),
            !r && (0, Y.jsx)(I, {}),
          ],
        }),
        (0, Y.jsx)(E, {
          toolTipContent: P.Localize(`#AppPage_DiscoveryQueue_Start_Desc`),
          children: (0, Y.jsx)(m, {
            type: `button`,
            className: y(K, J),
            disabled: !n,
            onClick: a,
            onOKActionDescription: o,
            children: (0, Y.jsx)(`span`, { className: q, children: o }),
          }),
        }),
      ],
    }),
  });
}
function ee() {
  return (0, Y.jsx)(`div`, {
    className: H,
    children: f(
      P.Localize(`#AppPage_DiscoveryQueue_Reason_Default`),
      (0, Y.jsx)(`a`, { href: `${b.STORE_BASE_URL}explore/` }),
    ),
  });
}
function te(e) {
  let {
      appID: t,
      strQueueParam: n,
      eStoreDiscoveryQueueType: r,
      storePageFilter: i,
    } = e,
    { data: a } = O(r, i);
  if (!a) return null;
  let o = a.appids ?? [],
    s = o.slice(o.indexOf(t) + 1),
    c = s[0],
    l = c
      ? P.Localize(`#AppPage_DiscoveryQueue_NextInQueue_Count`, T(s.length))
      : P.Localize(`#AppPage_DiscoveryQueue_FinishQueue`),
    u = c
      ? `${b.STORE_BASE_URL}newapp/${c}/?inqueue=${encodeURIComponent(n)}`
      : `${b.STORE_BASE_URL}explore/`;
  return (0, Y.jsx)(E, {
    toolTipContent: c
      ? P.Localize(`#AppPage_DiscoveryQueue_NextInQueue_Desc`)
      : void 0,
    children: (0, Y.jsx)(v, {
      className: K,
      href: u,
      onOKActionDescription: l,
      noFocusRing: !0,
      children: (0, Y.jsx)(`span`, { className: q, children: l }),
    }),
  });
}
export { X as default };
