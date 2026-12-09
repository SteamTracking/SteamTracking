/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import { It as t, ct as n, dt as r, ot as i } from "./chunk~01cfc309bf.js";
import {
  Fc as a,
  Lb as o,
  Rb as s,
  Sy as c,
  ca as l,
  dt as u,
  rx as d,
} from "./main.js";
function f(e) {
  let { appid: t, profileUrl: n, dlc: r } = e,
    i = n
      ? `${n}/achievements/${t}`
      : `${d.COMMUNITY_BASE_URL}achievements/${t}`;
  return r === void 0 ? i : `${i}?dlc=${r}`;
}
function p(e) {
  return f(e);
}
var m = e(t(), 1),
  ee = `CK7wluN09Eo-`,
  h = `dc7pWlMQLmU-`,
  g = `gKxbRyrbiIU-`,
  _ = {};
((_.arabic = () =>
  o(() => import(`./chunk~9465be5be3.js`), [], import.meta.url)),
  (_.brazilian = () =>
    o(() => import(`./chunk~2027cf6ba7.js`), [], import.meta.url)),
  (_.bulgarian = () =>
    o(() => import(`./chunk~68086bdbd2.js`), [], import.meta.url)),
  (_.czech = () =>
    o(() => import(`./chunk~395548bcfb.js`), [], import.meta.url)),
  (_.danish = () =>
    o(() => import(`./chunk~f5cd104b90.js`), [], import.meta.url)),
  (_.dutch = () =>
    o(() => import(`./chunk~b9b23c4881.js`), [], import.meta.url)),
  (_.english = () =>
    o(() => import(`./chunk~30012300b3.js`), [], import.meta.url)),
  (_.finnish = () =>
    o(() => import(`./chunk~85dbf37835.js`), [], import.meta.url)),
  (_.french = () =>
    o(() => import(`./chunk~7310bd1e9f.js`), [], import.meta.url)),
  (_.german = () =>
    o(() => import(`./chunk~faafba15c1.js`), [], import.meta.url)),
  (_.greek = () =>
    o(() => import(`./chunk~3344aa5ba1.js`), [], import.meta.url)),
  (_.hungarian = () =>
    o(() => import(`./chunk~e4e799e129.js`), [], import.meta.url)),
  (_.indonesian = () =>
    o(() => import(`./chunk~2c42a49fc3.js`), [], import.meta.url)),
  (_.italian = () =>
    o(() => import(`./chunk~c4e900cbd8.js`), [], import.meta.url)),
  (_.japanese = () =>
    o(() => import(`./chunk~4d9917879e.js`), [], import.meta.url)),
  (_.koreana = () =>
    o(() => import(`./chunk~87dcf8f3e0.js`), [], import.meta.url)),
  (_.latam = () =>
    o(() => import(`./chunk~b2f33036b0.js`), [], import.meta.url)),
  (_.malay = () =>
    o(() => import(`./chunk~1af5cd205c.js`), [], import.meta.url)),
  (_.norwegian = () =>
    o(() => import(`./chunk~621e94d76e.js`), [], import.meta.url)),
  (_.polish = () =>
    o(() => import(`./chunk~538bc539b9.js`), [], import.meta.url)),
  (_.portuguese = () =>
    o(() => import(`./chunk~c422b65626.js`), [], import.meta.url)),
  (_.romanian = () =>
    o(() => import(`./chunk~db8db31702.js`), [], import.meta.url)),
  (_.russian = () =>
    o(() => import(`./chunk~ced2be1757.js`), [], import.meta.url)),
  (_.sc_schinese = () =>
    o(() => import(`./chunk~c6041e7242.js`), [], import.meta.url)),
  (_.schinese = () =>
    o(() => import(`./chunk~78dc5c618e.js`), [], import.meta.url)),
  (_.spanish = () =>
    o(() => import(`./chunk~219e0af30d.js`), [], import.meta.url)),
  (_.swedish = () =>
    o(() => import(`./chunk~c0138fb192.js`), [], import.meta.url)),
  (_.tchinese = () =>
    o(() => import(`./chunk~5bf062d8db.js`), [], import.meta.url)),
  (_.thai = () =>
    o(() => import(`./chunk~b394970be5.js`), [], import.meta.url)),
  (_.turkish = () =>
    o(() => import(`./chunk~9f9803f307.js`), [], import.meta.url)),
  (_.ukrainian = () =>
    o(() => import(`./chunk~068f0b42dc.js`), [], import.meta.url)),
  (_.vietnamese = () =>
    o(() => import(`./chunk~56c8ff51ea.js`), [], import.meta.url)));
async function v(e) {
  if (_[e]) return await _[e]();
}
var y = s(v);
function b(e) {
  return e !== void 0 && e < 10;
}
function te(e, t) {
  return new Intl.DateTimeFormat(l(), {
    year: `numeric`,
    month: `short`,
    day: `numeric`,
    hour: `numeric`,
    minute: `numeric`,
    hourCycle: t ? `h23` : void 0,
  }).format(new Date(e * 1e3));
}
function x(e, t) {
  return y.Localize(`#Achievements_PercentFormat`, e.toLocaleString(l(), t));
}
function S() {
  return y.Localize(`#Achievements_Set_DLCLabel`);
}
function C(e) {
  return e === void 0
    ? ``
    : x(e, { maximumFractionDigits: 1, minimumFractionDigits: 1 });
}
function w(e) {
  return y.Localize(`#Achievements_Tooltip_GlobalUnlockPercent`, C(e));
}
function T(e, t) {
  return t
    ? {
        name: y.Localize(`#AchievementSpoilerName`),
        description: y.Localize(`#AchievementSpoilerDescription`),
      }
    : { name: e.name ?? ``, description: e.description ?? `` };
}
var E = `steamQueryPersist`,
  D = m.createContext(void 0);
D.Provider;
function O(e) {
  let { area: t, maxAgeSeconds: n, meta: r, ...a } = e,
    o = m.useContext(D),
    s = m.useMemo(() => A(r, t, n), [r, t, n]);
  return i({ ...a, meta: s, persister: o?.GetPersister(t) });
}
function k(e) {
  let t = m.useContext(D),
    r = m.useMemo(
      () =>
        e.queries.map((e) => {
          let { area: n, maxAgeSeconds: r, meta: i, ...a } = e;
          return { ...a, meta: A(i, n, r), persister: t?.GetPersister(n) };
        }),
      [e.queries, t],
    );
  return n({ queries: r, combine: e.combine });
}
function A(e, t, n) {
  return { ...e, [E]: { area: t, maxAgeSeconds: n } };
}
function j(e, ...t) {
  return [`achievements`, e, ...t];
}
var ne = (e) => j(e, `schema_v2`);
async function re(e, t, n, r) {
  return (await r?.(t)) ?? ie(e, t, n);
}
async function ie(e, t, n) {
  let r = await u.GetGameAchievements(e, { appid: t, language: n });
  if (r.GetEResult() === 42)
    return {
      appid: t,
      language: n,
      groups: [],
      schema_hash: 0,
      schema_version: 0,
    };
  if (z(r)) throw new R();
  if (r.GetEResult() !== 1)
    throw (
      console.error(`Received error from GetGameAchievements`, r.GetEResult()),
      Error(`Error from GetGameAchievements: ${r.GetEResult()}`)
    );
  let i = {};
  return (
    (i[0] = {
      id: 0,
      archived: !1,
      developeronly: !1,
      ispublic: !0,
      dlcappid: 0,
      order: -1,
      achievements: [],
    }),
    r.Body().groups().toString(),
    r
      .Body()
      .groups()
      .forEach((e) => {
        let t = e.groupid();
        i[t] = {
          id: t,
          name: e.localized_name(),
          archived: e.archived() ?? !1,
          ispublic: e.ispublic() ?? !0,
          developeronly: e.developeronly() ?? !1,
          dlcappid: e.dlcappid() ?? 0,
          order: e.order() ?? 0,
          achievements: [],
        };
      }),
    r
      .Body()
      .toObject()
      ?.achievements?.forEach((e) => {
        let t = e.groupid ?? 0;
        i[t].achievements.push({
          internal_key: e.internal_key ?? 0,
          api_name: e.internal_name ?? ``,
          name: e.localized_name,
          description: e.localized_desc,
          hidden: e.hidden ?? !1,
          archived: e.archived ?? !1,
          icon_achieved: e.icon || void 0,
          icon_unachieved: e.icon_gray || void 0,
          groupid: e.groupid ?? 0,
          min_progress: e.min_progress_int ?? e.min_progress_float,
          max_progress: e.max_progress_int ?? e.max_progress_float,
        });
      }),
    {
      appid: t,
      language: n,
      groups: Object.values(i)
        .filter((e) => e.achievements.length > 0)
        .sort((e, t) => e.order - t.order),
      schema_hash: r.Body()?.schema_hash() ?? 0,
      schema_version: r.Body()?.schema_version() ?? 0,
    }
  );
}
var M = (e) => j(e, `globalpercentages`);
async function N(e, t) {
  let n = await u.GetGlobalAchievementPercentages(e, { appid: t });
  if (n.GetEResult() === 42) return { percentages: {} };
  if (z(n)) throw new R();
  if (n.GetEResult() !== 1)
    throw (
      console.error(
        `Received error from GetGlobalAchievementPercentages`,
        n.GetEResult(),
      ),
      Error(`Error from GetGlobalAchievementPercentages: ${n.GetEResult()}`)
    );
  return {
    percentages: n
      .Body()
      .achievements()
      .reduce((e, t) => {
        let n = t.internal_key();
        return (n === void 0 || (e[n] = t.player_percent_unlocked() ?? 0.1), e);
      }, {}),
  };
}
function P(e, t) {
  return j(e, `user_achievements`, t);
}
function F(e, t) {
  return j(e, `local_user_achievements`, t);
}
function I(e, t, n, r) {
  return {
    appid: e,
    steamid: t,
    achievements: (n?.achievements() ?? []).reduce((e, t) => {
      let n = t.internal_key();
      return (
        (e[n] = {
          internal_key: n,
          unlocked: t.unlocked(),
          unlock_time: t.unlock_time(),
          progress: t.progress_int() ?? t.progress_float(),
        }),
        e
      );
    }, {}),
    groups: (n?.groups() ?? []).reduce((e, t) => {
      let n = t.groupid(),
        r = t.is_completed(),
        i = t.time_completed();
      return (
        (e[n] = {
          groupid: n,
          is_achievable: t.is_achievable(),
          completed_achievements: t.completed_achievements() ?? 0,
          is_completed: r !== void 0 && r,
          time_completed: i || void 0,
        }),
        e
      );
    }, {}),
    schema_hash: r,
  };
}
function L(e, t) {
  if (!e) return t;
  let n = { ...e.groups };
  for (let r of Object.values(t.groups)) {
    let t = e.groups[r.groupid];
    n[r.groupid] = {
      ...r,
      is_completed: (t?.is_completed ?? !1) || r.is_completed,
      time_completed: t?.time_completed ?? r.time_completed,
    };
  }
  let r = { ...e.achievements };
  for (let e of Object.values(t.achievements))
    r[e.internal_key]?.unlocked || (r[e.internal_key] = e);
  return { ...e, achievements: r, groups: n };
}
var R = class extends Error {
  constructor() {
    super(`Achievements request: server unreachable`);
  }
};
function z(e) {
  let t = e.Hdr().transport_error();
  return t === 2 || t === 3 || e.GetEResult() === 3;
}
async function B(e, t, n) {
  if (n == `` || n == `0`) return I(t, n, void 0, 0);
  let r = await u.GetUserAchievements(e, { appid: t, steamid: n });
  if (r.GetEResult() === 15 || r.GetEResult() === 18) return I(t, n, void 0, 0);
  if (z(r)) throw new R();
  if (r.GetEResult() !== 1)
    throw (
      console.error(`Received error from GetUserAchievements`, r.GetEResult()),
      Error(`Error from GetUserAchievements: ${r.GetEResult()}`)
    );
  return I(t, n, r.Body(), r.Body()?.schema_hash() ?? 0);
}
var V = r(),
  H = (0, m.createContext)({});
function U() {
  return (0, m.useContext)(H);
}
function W(e) {
  return e?.bNoRetryOnError
    ? {
        retry: !1,
        retryOnMount: !1,
        refetchOnWindowFocus: !1,
        refetchOnReconnect: !1,
      }
    : {};
}
function G(e, t) {
  return !(t instanceof R) && e < 3;
}
function K(e, t) {
  return `${d.BASE_URL_SHARED_CDN}community_assets/images/apps/${e}/${t}`;
}
function q(e, t, n) {
  return {
    ...t,
    icon_achieved: t.icon_achieved ? n(e, t.icon_achieved) : void 0,
    icon_unachieved: t.icon_unachieved ? n(e, t.icon_unachieved) : void 0,
  };
}
function J(e, t) {
  return {
    ...e,
    groups: e.groups.map((n) => ({
      ...n,
      name: n.id === 0 ? y.Localize(`#Achievements_Set_BaseGame`) : n.name,
      achievements: n.achievements.map((n) => q(e.appid, n, t)),
    })),
  };
}
function Y(e, t, n) {
  return {
    queryKey: ne(t),
    queryFn: () => re(e, t, d.LANGUAGE, n),
    staleTime: 864e5,
    retry: G,
    area: `achievements`,
  };
}
function ae(e, t) {
  let n = c(),
    { fnGetAchievementIconURL: r = K, fnFetchLocalGameAchievements: i } = U(),
    a = (0, m.useCallback)((e) => J(e, r), [r]);
  return O({ ...Y(n, e, i), select: a, ...W(t) });
}
function oe(e) {
  return e.map((e) => e.data);
}
function se(e) {
  let t = c(),
    { fnGetAchievementIconURL: n = K, fnFetchLocalGameAchievements: r } = U();
  return k({
    queries: (0, m.useMemo)(
      () => e.map((e) => ({ ...Y(t, e, r), select: (e) => J(e, n) })),
      [t, e, r, n],
    ),
    combine: oe,
  });
}
function ce(e, t) {
  return {
    queryKey: M(t),
    queryFn: async () => N(e, t),
    staleTime: 864e5,
    retry: G,
    area: `achievements`,
  };
}
function X(e, t) {
  return O({ ...ce(c(), e), ...W(t) });
}
function Z(e, t) {
  let { data: n } = X(e);
  if (n) return n.percentages[t] ?? void 0;
}
function le(e, t, n) {
  return {
    queryKey: P(t, n),
    queryFn: async () => B(e, t, n),
    staleTime: 6e5,
    retry: G,
    area: `achievements`,
  };
}
function ue(e, t, n) {
  let { fnFetchLocalUserAchievements: r } = U(),
    a = !!r && !!t,
    o = i({
      queryKey: F(e, t),
      queryFn: async () => (await r(e, t)) ?? null,
      enabled: a,
      staleTime: 1 / 0,
    }),
    s = o.data,
    c = o.dataUpdatedAt,
    l = a && o.isPending;
  return (0, m.useMemo)(
    () =>
      l && n.data === void 0
        ? {
            ...n,
            status: `pending`,
            isPending: !0,
            isLoading: !0,
            isError: !1,
            error: null,
          }
        : s
          ? {
              ...n,
              data: L(n.data, s),
              dataUpdatedAt: Math.max(n.dataUpdatedAt, c),
              ...(n.isPending && {
                status: `success`,
                isPending: !1,
                isLoading: !1,
                isSuccess: !0,
              }),
            }
          : n,
    [n, s, c, l],
  );
}
function de(e, t) {
  return ue(e, t, O(le(c(), e, t)));
}
function Q(e) {
  if (e !== void 0) return { "--icon-size": e == `fill` ? `100%` : `${e}px` };
}
function $(e) {
  let {
      imgURL: t,
      glow: n,
      pauseAnimation: r,
      hidden: i,
      alt: o,
      hideNativeTooltip: s = !1,
      className: c,
      size: l,
      ...u
    } = e,
    [d, f] = m.useState(!1),
    p = m.useCallback((e) => {
      e &&
        (e.complete
          ? f(!0)
          : (e.onload = () => {
              f(!0);
            }));
    }, []),
    _ = n && (i || d),
    v = Q(l);
  return (0, V.jsxs)(`div`, {
    className: a(h, c, r && `QitWOKeXzIo-`),
    style: v,
    ...u,
    children: [
      _ &&
        (0, V.jsx)(`div`, {
          className: `pZot2CAG0rQ-`,
          children: (0, V.jsx)(`div`, {
            className: `tzerkVxSWek-`,
            children: (0, V.jsx)(`div`, { className: `rl2nPtOHt2k-` }),
          }),
        }),
      i
        ? (0, V.jsx)(`div`, {
            className: a(g, _ && `HTU-WDYrxMw-`),
            children: `?`,
          })
        : (0, V.jsx)(`img`, {
            ref: p,
            className: a(ee, _ && `HTU-WDYrxMw-`),
            src: t == `` ? void 0 : t,
            loading: `lazy`,
            alt: o,
            title: s ? void 0 : o,
          }),
    ],
  });
}
function fe(e) {
  let {
      achievement: t,
      globalUnlockPercentage: n,
      unlocked: r,
      forceVisible: i = !1,
      hidden: a,
      ...o
    } = e,
    s = a ?? (!r && !i && t.hidden),
    c = (r ? t.icon_achieved : t.icon_unachieved) ?? ``,
    l = r && b(n),
    u = s ? y.Localize(`#AchievementSpoilerName`) : (t.name ?? ` `);
  return (0, V.jsx)($, { hidden: s, imgURL: c, glow: l, alt: u, ...o });
}
export {
  se as a,
  de as c,
  T as d,
  S as f,
  p as g,
  y as h,
  ae as i,
  U as l,
  b as m,
  $ as n,
  Z as o,
  w as p,
  Q as r,
  X as s,
  fe as t,
  te as u,
};
