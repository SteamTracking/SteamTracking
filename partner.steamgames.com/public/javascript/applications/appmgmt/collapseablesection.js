/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import {
  At as e,
  P as t,
  cn as n,
  it as r,
  j as i,
  rt as a,
  vt as o,
  yt as s,
} from "./chunk~de7f2df91c.js";
import { t as c } from "./chunk~25a6634263.js";
import {
  Gt as l,
  Mr as u,
  gn as d,
  kr as f,
  mn as p,
} from "./chunk~1fa4b8f2ff.js";
import { t as m } from "./chunk~c0bc1e08f9.js";
import { n as h } from "./chunk~f8b6a4beb3.js";
import { i as g } from "./chunk~8fb30ea08b.js";
import { t as _ } from "./chunk~ede3e357a2.js";
import { t as v } from "./chunk~9aa05d2c7d.js";
import { t as y } from "./chunk~4406a7b793.js";
import { C as b } from "./chunk~31ad425656.js";
import { t as x } from "./chunk~bd90a5fce7.js";
import { t as S } from "./chunk~f4e4ed5c17.js";
import { t as C } from "./chunk~c55709d290.js";
import "./chunk~a6b9ae1345.js";
import { i as w } from "./chunk~2f8c67b4de.js";
import { c as T, r as E } from "./chunk~f25232ab1e.js";
var D = n(S()),
  O = n(y()),
  k = n(e()),
  A = `nicknames`;
function j(e) {
  let t = h(),
    { data: n, isLoading: i } = _({
      queryKey: [A],
      queryFn: async () => {
        let e = new Map();
        if (r.logged_in) {
          let n = s.Init(E),
            r = (await T.GetNicknameList(t, n)).Body().toObject();
          r?.nicknames &&
            r.nicknames.length > 0 &&
            r.nicknames.forEach((t) => {
              t.accountid && t.nickname && e.set(t.accountid, t.nickname);
            });
        }
        return e;
      },
    });
  return n ? n.get(e) : null;
}
async function M(e) {
  if (!e || e.length == 0) return [];
  let n = t() == `community` ? a.COMMUNITY_BASE_URL : a.STORE_BASE_URL;
  if (e.length == 1) {
    let t = { accountid: e[0], origin: self.origin },
      r = await D.default.get(`${n}actions/ajaxgetavatarpersona`, {
        params: t,
      });
    if (!r || r.status != 200 || r.data?.success != 1 || !r.data?.userinfo)
      throw `Load single avatar/persona failed ${C(r).strErrorMsg}`;
    return [r.data.userinfo];
  }
  {
    let t = { accountids: e.join(`,`), origin: self.origin },
      r = await D.default.get(`${n}actions/ajaxgetmultiavatarpersona`, {
        params: t,
      });
    if (!r || r.status != 200 || r.data?.success != 1 || !r.data?.userinfos)
      throw `Load single avatar/persona failed ${C(r).strErrorMsg}`;
    let i = new Map();
    return (
      r.data.userinfos.forEach((e) =>
        i.set(new c(e.steamid).GetAccountID(), e),
      ),
      e.map((e) => i.get(e))
    );
  }
}
var N = new O.default((e) => M(e), { cache: !1 }),
  P = `avatarandpersonas`;
function F(e) {
  return [P, e];
}
function I(e) {
  let { data: t, isLoading: n } = _({
    queryKey: F(e),
    queryFn: () => N.load(e),
  });
  return [t, n];
}
function L(e) {
  let t = g(),
    { data: n, isLoading: r } = _({
      queryKey: [P, e],
      queryFn: async () => {
        let n = await N.loadMany(e);
        return (
          n.forEach((e) => {
            if (e instanceof Error) return;
            let n = [P, new c(e.steamid).GetAccountID()];
            t.setQueryData(n, e);
          }),
          n
        );
      },
      enabled: e?.length > 0,
    }),
    i = (0, k.useMemo)(() => {
      let e = [];
      return (
        n?.forEach((t) => {
          t instanceof Error || e.push(t);
        }),
        e
      );
    }, [n]);
  return r ? null : i;
}
function R(e) {
  return v.getQueryData([P, e]);
}
var z = `-POP4zTRo6U-`,
  B = `dzdTC1QVCoU-`,
  V = `p3qQHic3po0-`,
  H = `ryiex66J3pM-`,
  U = o();
function W(e) {
  let {
      title: t,
      tooltip: n,
      getMinimized: r,
      toggleMinimized: a,
      className: o,
      children: s,
      elAdditionalButtons: c,
    } = e,
    l = m(() => r());
  return (0, U.jsxs)(U.Fragment, {
    children: [
      (0, U.jsxs)(`div`, {
        className: i(o, z, V, `SectionTitleHeader`),
        children: [
          (0, U.jsxs)(`div`, {
            className: i(w, `EventEditorTextTitle`),
            children: [t, !!n && (0, U.jsx)(p, { tooltip: n })],
          }),
          (0, U.jsxs)(`div`, {
            className: B,
            children: [
              c,
              (0, U.jsx)(K, { bIsMinimized: l, fnToggleMinimize: a }),
            ],
          }),
        ],
      }),
      !l && (0, U.jsx)(x, { children: s }),
    ],
  });
}
function G(e) {
  let [t, n] = k.useState(!!e.bStartMinimized);
  return (0, U.jsx)(W, {
    ...e,
    getMinimized: () => t,
    toggleMinimized: () => n(!t),
    children: e.children,
  });
}
function K(e) {
  let { bIsMinimized: t, fnToggleMinimize: n } = e;
  return (0, U.jsx)(d, {
    toolTipContent: b(
      t ? `#Section_Maximize_Tooltip` : `#Section_Minimize_Tooltip`,
    ),
    children: (0, U.jsx)(l, {
      className: H,
      onClick: n,
      children: e.bIsMinimized ? (0, U.jsx)(f, {}) : (0, U.jsx)(u, {}),
    }),
  });
}
export { I as a, R as i, W as n, j as o, G as r, L as s, K as t };
