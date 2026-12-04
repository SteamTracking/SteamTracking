/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import { It as t, ct as n, dt as r, ot as i } from "./chunk~01cfc309bf.js";
import {
  Cy as a,
  Hb as o,
  Rc as s,
  Vb as c,
  dt as l,
  la as u,
  sx as d,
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
  h = `CK7wluN09Eo-`,
  g = `dc7pWlMQLmU-`,
  _ = `gKxbRyrbiIU-`,
  v = {};
((v.arabic = () =>
  c(() => import(`./chunk~9465be5be3.js`), [], import.meta.url)),
  (v.brazilian = () =>
    c(() => import(`./chunk~2027cf6ba7.js`), [], import.meta.url)),
  (v.bulgarian = () =>
    c(() => import(`./chunk~68086bdbd2.js`), [], import.meta.url)),
  (v.czech = () =>
    c(() => import(`./chunk~395548bcfb.js`), [], import.meta.url)),
  (v.danish = () =>
    c(() => import(`./chunk~f5cd104b90.js`), [], import.meta.url)),
  (v.dutch = () =>
    c(() => import(`./chunk~b9b23c4881.js`), [], import.meta.url)),
  (v.english = () =>
    c(() => import(`./chunk~30012300b3.js`), [], import.meta.url)),
  (v.finnish = () =>
    c(() => import(`./chunk~85dbf37835.js`), [], import.meta.url)),
  (v.french = () =>
    c(() => import(`./chunk~7310bd1e9f.js`), [], import.meta.url)),
  (v.german = () =>
    c(() => import(`./chunk~faafba15c1.js`), [], import.meta.url)),
  (v.greek = () =>
    c(() => import(`./chunk~3344aa5ba1.js`), [], import.meta.url)),
  (v.hungarian = () =>
    c(() => import(`./chunk~e4e799e129.js`), [], import.meta.url)),
  (v.indonesian = () =>
    c(() => import(`./chunk~2c42a49fc3.js`), [], import.meta.url)),
  (v.italian = () =>
    c(() => import(`./chunk~c4e900cbd8.js`), [], import.meta.url)),
  (v.japanese = () =>
    c(() => import(`./chunk~4d9917879e.js`), [], import.meta.url)),
  (v.koreana = () =>
    c(() => import(`./chunk~87dcf8f3e0.js`), [], import.meta.url)),
  (v.latam = () =>
    c(() => import(`./chunk~b2f33036b0.js`), [], import.meta.url)),
  (v.malay = () =>
    c(() => import(`./chunk~1af5cd205c.js`), [], import.meta.url)),
  (v.norwegian = () =>
    c(() => import(`./chunk~621e94d76e.js`), [], import.meta.url)),
  (v.polish = () =>
    c(() => import(`./chunk~538bc539b9.js`), [], import.meta.url)),
  (v.portuguese = () =>
    c(() => import(`./chunk~c422b65626.js`), [], import.meta.url)),
  (v.romanian = () =>
    c(() => import(`./chunk~db8db31702.js`), [], import.meta.url)),
  (v.russian = () =>
    c(() => import(`./chunk~ced2be1757.js`), [], import.meta.url)),
  (v.sc_schinese = () =>
    c(() => import(`./chunk~c6041e7242.js`), [], import.meta.url)),
  (v.schinese = () =>
    c(() => import(`./chunk~78dc5c618e.js`), [], import.meta.url)),
  (v.spanish = () =>
    c(() => import(`./chunk~219e0af30d.js`), [], import.meta.url)),
  (v.swedish = () =>
    c(() => import(`./chunk~c0138fb192.js`), [], import.meta.url)),
  (v.tchinese = () =>
    c(() => import(`./chunk~5bf062d8db.js`), [], import.meta.url)),
  (v.thai = () =>
    c(() => import(`./chunk~b394970be5.js`), [], import.meta.url)),
  (v.turkish = () =>
    c(() => import(`./chunk~9f9803f307.js`), [], import.meta.url)),
  (v.ukrainian = () =>
    c(() => import(`./chunk~068f0b42dc.js`), [], import.meta.url)),
  (v.vietnamese = () =>
    c(() => import(`./chunk~56c8ff51ea.js`), [], import.meta.url)));
async function y(e) {
  if (v[e]) return await v[e]();
}
var b = o(y);
function x(e) {
  return e !== void 0 && e < 10;
}
function S(e, t) {
  return new Intl.DateTimeFormat(u(), {
    year: `numeric`,
    month: `short`,
    day: `numeric`,
    hour: `numeric`,
    minute: `numeric`,
    hourCycle: t ? `h23` : void 0,
  }).format(new Date(e * 1e3));
}
function C(e, t) {
  return b.Localize(`#Achievements_PercentFormat`, e.toLocaleString(u(), t));
}
function w(e) {
  return e === void 0
    ? ``
    : C(e, { maximumFractionDigits: 1, minimumFractionDigits: 1 });
}
function T(e) {
  return b.Localize(`#Achievements_Tooltip_GlobalUnlockPercent`, w(e));
}
function E(e, t) {
  return t
    ? {
        name: b.Localize(`#AchievementSpoilerName`),
        description: b.Localize(`#AchievementSpoilerDescription`),
      }
    : { name: e.name ?? ``, description: e.description ?? `` };
}
var D = `steamQueryPersist`,
  O = m.createContext(void 0);
O.Provider;
function k(e) {
  let { area: t, maxAgeSeconds: n, meta: r, ...a } = e,
    o = m.useContext(O),
    s = m.useMemo(() => j(r, t, n), [r, t, n]);
  return i({ ...a, meta: s, persister: o?.GetPersister(t) });
}
function A(e) {
  let t = m.useContext(O),
    r = m.useMemo(
      () =>
        e.queries.map((e) => {
          let { area: n, maxAgeSeconds: r, meta: i, ...a } = e;
          return { ...a, meta: j(i, n, r), persister: t?.GetPersister(n) };
        }),
      [e.queries, t],
    );
  return n({ queries: r, combine: e.combine });
}
function j(e, t, n) {
  return { ...e, [D]: { area: t, maxAgeSeconds: n } };
}
function M(e, ...t) {
  return [`achievements`, e, ...t];
}
var ee = (e) => M(e, `schema_v2`);
async function te(e, t, n, r) {
  return (await r?.(t)) ?? ne(e, t, n);
}
async function ne(e, t, n) {
  let r = await l.GetGameAchievements(e, { appid: t, language: n });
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
var re = (e) => M(e, `globalpercentages`);
async function N(e, t) {
  let n = await l.GetGlobalAchievementPercentages(e, { appid: t });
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
  return M(e, `user_achievements`, t);
}
function F(e, t) {
  return M(e, `local_user_achievements`, t);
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
  let r = await l.GetUserAchievements(e, { appid: t, steamid: n });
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
      name: n.id === 0 ? b.Localize(`#Achievements_Set_BaseGame`) : n.name,
      achievements: n.achievements.map((n) => q(e.appid, n, t)),
    })),
  };
}
function Y(e, t, n) {
  return {
    queryKey: ee(t),
    queryFn: () => te(e, t, d.LANGUAGE, n),
    staleTime: 864e5,
    retry: G,
    area: `achievements`,
  };
}
function ie(e, t) {
  let n = a(),
    { fnGetAchievementIconURL: r = K, fnFetchLocalGameAchievements: i } = U(),
    o = (0, m.useCallback)((e) => J(e, r), [r]);
  return k({ ...Y(n, e, i), select: o, ...W(t) });
}
function ae(e) {
  return e.map((e) => e.data);
}
function oe(e) {
  let t = a(),
    { fnGetAchievementIconURL: n = K, fnFetchLocalGameAchievements: r } = U();
  return A({
    queries: (0, m.useMemo)(
      () => e.map((e) => ({ ...Y(t, e, r), select: (e) => J(e, n) })),
      [t, e, r, n],
    ),
    combine: ae,
  });
}
function se(e, t) {
  return {
    queryKey: re(t),
    queryFn: async () => N(e, t),
    staleTime: 864e5,
    retry: G,
    area: `achievements`,
  };
}
function X(e, t) {
  return k({ ...se(a(), e), ...W(t) });
}
function ce(e, t) {
  let { data: n } = X(e);
  if (n) return n.percentages[t] ?? void 0;
}
function Z(e, t, n) {
  return {
    queryKey: P(t, n),
    queryFn: async () => B(e, t, n),
    staleTime: 6e5,
    retry: G,
    area: `achievements`,
  };
}
function le(e, t, n) {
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
function ue(e, t) {
  return le(e, t, k(Z(a(), e, t)));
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
      alt: a,
      hideNativeTooltip: o = !1,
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
    v = n && (i || d),
    y = Q(l);
  return (0, V.jsxs)(`div`, {
    className: s(g, c, r && `QitWOKeXzIo-`),
    style: y,
    ...u,
    children: [
      v &&
        (0, V.jsx)(`div`, {
          className: `pZot2CAG0rQ-`,
          children: (0, V.jsx)(`div`, {
            className: `tzerkVxSWek-`,
            children: (0, V.jsx)(`div`, { className: `rl2nPtOHt2k-` }),
          }),
        }),
      i
        ? (0, V.jsx)(`div`, {
            className: s(_, v && `HTU-WDYrxMw-`),
            children: `?`,
          })
        : (0, V.jsx)(`img`, {
            ref: p,
            className: s(h, v && `HTU-WDYrxMw-`),
            src: t == `` ? void 0 : t,
            loading: `lazy`,
            alt: a,
            title: o ? void 0 : a,
          }),
    ],
  });
}
function de(e) {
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
    l = r && x(n),
    u = s ? b.Localize(`#AchievementSpoilerName`) : (t.name ?? ` `);
  return (0, V.jsx)($, { hidden: s, imgURL: c, glow: l, alt: u, ...o });
}
export {
  oe as a,
  ue as c,
  E as d,
  T as f,
  p as h,
  ie as i,
  U as l,
  b as m,
  $ as n,
  ce as o,
  x as p,
  Q as r,
  X as s,
  de as t,
  S as u,
};
