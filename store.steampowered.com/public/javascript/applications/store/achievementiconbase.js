/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import { It as t, ct as n, dt as r, ot as i } from "./chunk~01cfc309bf.js";
import {
  Ia as a,
  La as o,
  Qc as s,
  Sx as c,
  Vy as l,
  nx as u,
  rx as d,
  ut as f,
  xa as p,
} from "./main.js";
var m = `WKhffzvaq2A-`;
function h() {
  return m;
}
var g = e(t(), 1),
  _ = r(),
  v = (e) => (0, _.jsx)(a, { icon: !0, ...e }),
  y = (e) => (0, _.jsx)(o, { icon: !0, ...e });
function ee(e) {
  let { appid: t, profileUrl: n, dlc: r } = e,
    i = n
      ? `${n}/achievements/${t}`
      : `${c.COMMUNITY_BASE_URL}achievements/${t}`;
  return r === void 0 ? i : `${i}?dlc=${r}`;
}
function b(e) {
  return ee(e);
}
var x = `CK7wluN09Eo-`,
  S = `dc7pWlMQLmU-`,
  te = `gKxbRyrbiIU-`,
  C = {};
((C.arabic = () =>
  u(() => import(`./chunk~9465be5be3.js`), [], import.meta.url)),
  (C.brazilian = () =>
    u(() => import(`./chunk~2027cf6ba7.js`), [], import.meta.url)),
  (C.bulgarian = () =>
    u(() => import(`./chunk~68086bdbd2.js`), [], import.meta.url)),
  (C.czech = () =>
    u(() => import(`./chunk~395548bcfb.js`), [], import.meta.url)),
  (C.danish = () =>
    u(() => import(`./chunk~f5cd104b90.js`), [], import.meta.url)),
  (C.dutch = () =>
    u(() => import(`./chunk~b9b23c4881.js`), [], import.meta.url)),
  (C.english = () =>
    u(() => import(`./chunk~30012300b3.js`), [], import.meta.url)),
  (C.finnish = () =>
    u(() => import(`./chunk~85dbf37835.js`), [], import.meta.url)),
  (C.french = () =>
    u(() => import(`./chunk~7310bd1e9f.js`), [], import.meta.url)),
  (C.german = () =>
    u(() => import(`./chunk~faafba15c1.js`), [], import.meta.url)),
  (C.greek = () =>
    u(() => import(`./chunk~3344aa5ba1.js`), [], import.meta.url)),
  (C.hungarian = () =>
    u(() => import(`./chunk~e4e799e129.js`), [], import.meta.url)),
  (C.indonesian = () =>
    u(() => import(`./chunk~2c42a49fc3.js`), [], import.meta.url)),
  (C.italian = () =>
    u(() => import(`./chunk~c4e900cbd8.js`), [], import.meta.url)),
  (C.japanese = () =>
    u(() => import(`./chunk~4d9917879e.js`), [], import.meta.url)),
  (C.koreana = () =>
    u(() => import(`./chunk~87dcf8f3e0.js`), [], import.meta.url)),
  (C.latam = () =>
    u(() => import(`./chunk~b2f33036b0.js`), [], import.meta.url)),
  (C.malay = () =>
    u(() => import(`./chunk~1af5cd205c.js`), [], import.meta.url)),
  (C.norwegian = () =>
    u(() => import(`./chunk~621e94d76e.js`), [], import.meta.url)),
  (C.polish = () =>
    u(() => import(`./chunk~538bc539b9.js`), [], import.meta.url)),
  (C.portuguese = () =>
    u(() => import(`./chunk~c422b65626.js`), [], import.meta.url)),
  (C.romanian = () =>
    u(() => import(`./chunk~db8db31702.js`), [], import.meta.url)),
  (C.russian = () =>
    u(() => import(`./chunk~ced2be1757.js`), [], import.meta.url)),
  (C.sc_schinese = () =>
    u(() => import(`./chunk~c6041e7242.js`), [], import.meta.url)),
  (C.schinese = () =>
    u(() => import(`./chunk~78dc5c618e.js`), [], import.meta.url)),
  (C.spanish = () =>
    u(() => import(`./chunk~219e0af30d.js`), [], import.meta.url)),
  (C.swedish = () =>
    u(() => import(`./chunk~c0138fb192.js`), [], import.meta.url)),
  (C.tchinese = () =>
    u(() => import(`./chunk~5bf062d8db.js`), [], import.meta.url)),
  (C.thai = () =>
    u(() => import(`./chunk~b394970be5.js`), [], import.meta.url)),
  (C.turkish = () =>
    u(() => import(`./chunk~9f9803f307.js`), [], import.meta.url)),
  (C.ukrainian = () =>
    u(() => import(`./chunk~068f0b42dc.js`), [], import.meta.url)),
  (C.vietnamese = () =>
    u(() => import(`./chunk~56c8ff51ea.js`), [], import.meta.url)));
async function ne(e) {
  if (C[e]) return await C[e]();
}
var w = d(ne);
function T(e) {
  return e !== void 0 && e < 10;
}
function E(e, t) {
  return new Intl.DateTimeFormat(p(), {
    year: `numeric`,
    month: `short`,
    day: `numeric`,
    hour: `numeric`,
    minute: `numeric`,
    hourCycle: t ? `h23` : void 0,
  }).format(new Date(e * 1e3));
}
function D(e, t) {
  return w.Localize(`#Achievements_PercentFormat`, e.toLocaleString(p(), t));
}
function re() {
  return w.Localize(`#Achievements_Set_DLCLabel`);
}
function ie(e) {
  return e === void 0
    ? ``
    : D(e, { maximumFractionDigits: 1, minimumFractionDigits: 1 });
}
function ae(e) {
  return w.Localize(`#Achievements_Tooltip_GlobalUnlockPercent`, ie(e));
}
function oe(e, t) {
  return t
    ? {
        name: w.Localize(`#AchievementSpoilerName`),
        description: w.Localize(`#AchievementSpoilerDescription`),
      }
    : { name: e.name ?? ``, description: e.description ?? `` };
}
var se = `steamQueryPersist`,
  O = g.createContext(void 0);
O.Provider;
function k(e) {
  let { area: t, maxAgeSeconds: n, meta: r, ...a } = e,
    o = g.useContext(O),
    s = g.useMemo(() => A(r, t, n), [r, t, n]);
  return i({ ...a, meta: s, persister: o?.GetPersister(t) });
}
function ce(e) {
  let t = g.useContext(O),
    r = g.useMemo(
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
  return { ...e, [se]: { area: t, maxAgeSeconds: n } };
}
function j(e, ...t) {
  return [`achievements`, e, ...t];
}
var M = (e) => j(e, `schema_v2`);
async function N(e, t, n, r) {
  return (await r?.(t)) ?? P(e, t, n);
}
async function P(e, t, n) {
  let r = await f.GetGameAchievements(e, { appid: t, language: n });
  if (r.GetEResult() === 42)
    return {
      appid: t,
      language: n,
      groups: [],
      schema_hash: 0,
      schema_version: 0,
    };
  if (H(r)) throw new V();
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
var F = (e) => j(e, `globalpercentages`);
async function I(e, t) {
  let n = await f.GetGlobalAchievementPercentages(e, { appid: t });
  if (n.GetEResult() === 42) return { percentages: {} };
  if (H(n)) throw new V();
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
function L(e, t) {
  return j(e, `user_achievements`, t);
}
function R(e, t) {
  return j(e, `local_user_achievements`, t);
}
function z(e, t, n, r) {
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
function B(e, t) {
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
var V = class extends Error {
  constructor() {
    super(`Achievements request: server unreachable`);
  }
};
function H(e) {
  let t = e.Hdr().transport_error();
  return t === 2 || t === 3 || e.GetEResult() === 3;
}
async function U(e, t, n) {
  if (n == `` || n == `0`) return z(t, n, void 0, 0);
  let r = await f.GetUserAchievements(e, { appid: t, steamid: n });
  if (r.GetEResult() === 15 || r.GetEResult() === 18) return z(t, n, void 0, 0);
  if (H(r)) throw new V();
  if (r.GetEResult() !== 1)
    throw (
      console.error(`Received error from GetUserAchievements`, r.GetEResult()),
      Error(`Error from GetUserAchievements: ${r.GetEResult()}`)
    );
  return z(t, n, r.Body(), r.Body()?.schema_hash() ?? 0);
}
var W = (0, g.createContext)({});
function G() {
  return (0, g.useContext)(W);
}
function K(e) {
  return e?.bNoRetryOnError
    ? {
        retry: !1,
        retryOnMount: !1,
        refetchOnWindowFocus: !1,
        refetchOnReconnect: !1,
      }
    : {};
}
function q(e, t) {
  return !(t instanceof V) && e < 3;
}
function J(e, t) {
  return `${c.BASE_URL_SHARED_CDN}community_assets/images/apps/${e}/${t}`;
}
function le(e, t, n) {
  return {
    ...t,
    icon_achieved: t.icon_achieved ? n(e, t.icon_achieved) : void 0,
    icon_unachieved: t.icon_unachieved ? n(e, t.icon_unachieved) : void 0,
  };
}
function Y(e, t) {
  return {
    ...e,
    groups: e.groups.map((n) => ({
      ...n,
      name: n.id === 0 ? w.Localize(`#Achievements_Set_BaseGame`) : n.name,
      achievements: n.achievements.map((n) => le(e.appid, n, t)),
    })),
  };
}
function X(e, t, n) {
  return {
    queryKey: M(t),
    queryFn: () => N(e, t, c.LANGUAGE, n),
    staleTime: 864e5,
    retry: q,
    area: `achievements`,
  };
}
function ue(e, t) {
  let n = l(),
    { fnGetAchievementIconURL: r = J, fnFetchLocalGameAchievements: i } = G(),
    a = (0, g.useCallback)((e) => Y(e, r), [r]);
  return k({ ...X(n, e, i), select: a, ...K(t) });
}
function de(e) {
  return e.map((e) => e.data);
}
function fe(e) {
  let t = l(),
    { fnGetAchievementIconURL: n = J, fnFetchLocalGameAchievements: r } = G();
  return ce({
    queries: (0, g.useMemo)(
      () => e.map((e) => ({ ...X(t, e, r), select: (e) => Y(e, n) })),
      [t, e, r, n],
    ),
    combine: de,
  });
}
function pe(e, t) {
  return {
    queryKey: F(t),
    queryFn: async () => I(e, t),
    staleTime: 864e5,
    retry: q,
    area: `achievements`,
  };
}
function Z(e, t) {
  return k({ ...pe(l(), e), ...K(t) });
}
function me(e, t) {
  let { data: n } = Z(e);
  if (n) return n.percentages[t] ?? void 0;
}
function he(e, t, n) {
  return {
    queryKey: L(t, n),
    queryFn: async () => U(e, t, n),
    staleTime: 6e5,
    retry: q,
    area: `achievements`,
  };
}
function ge(e, t, n) {
  let { fnFetchLocalUserAchievements: r } = G(),
    a = !!r && !!t,
    o = i({
      queryKey: R(e, t),
      queryFn: async () => (await r(e, t)) ?? null,
      enabled: a,
      staleTime: 1 / 0,
    }),
    s = o.data,
    c = o.dataUpdatedAt,
    l = a && o.isPending;
  return (0, g.useMemo)(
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
              data: B(n.data, s),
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
function _e(e, t) {
  return ge(e, t, k(he(l(), e, t)));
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
    [d, f] = g.useState(!1),
    p = g.useCallback((e) => {
      e &&
        (e.complete
          ? f(!0)
          : (e.onload = () => {
              f(!0);
            }));
    }, []),
    m = n && (i || d),
    h = Q(l);
  return (0, _.jsxs)(`div`, {
    className: s(S, c, r && `QitWOKeXzIo-`),
    style: h,
    ...u,
    children: [
      m &&
        (0, _.jsx)(`div`, {
          className: `pZot2CAG0rQ-`,
          children: (0, _.jsx)(`div`, {
            className: `tzerkVxSWek-`,
            children: (0, _.jsx)(`div`, { className: `rl2nPtOHt2k-` }),
          }),
        }),
      i
        ? (0, _.jsx)(`div`, {
            className: s(te, m && `HTU-WDYrxMw-`),
            children: `?`,
          })
        : (0, _.jsx)(`img`, {
            ref: p,
            className: s(x, m && `HTU-WDYrxMw-`),
            src: t == `` ? void 0 : t,
            loading: `lazy`,
            alt: a,
            title: o ? void 0 : a,
          }),
    ],
  });
}
function ve(e) {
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
    l = r && T(n),
    u = s ? w.Localize(`#AchievementSpoilerName`) : (t.name ?? ` `);
  return (0, _.jsx)($, { hidden: s, imgURL: c, glow: l, alt: u, ...o });
}
export {
  v as _,
  fe as a,
  _e as c,
  oe as d,
  re as f,
  b as g,
  w as h,
  ue as i,
  G as l,
  T as m,
  $ as n,
  me as o,
  ae as p,
  Q as r,
  Z as s,
  ve as t,
  E as u,
  y as v,
  h as y,
};
