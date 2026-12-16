/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import { It as t, Ot as n, kt as r } from "./chunk~01cfc309bf.js";
import {
  Jx as i,
  Ox as a,
  Ql as o,
  Yy as s,
  Zy as c,
  an as l,
  au as u,
  bb as d,
  dt as f,
  dx as p,
  eb as m,
  ft as h,
  fx as g,
  vS as _,
  zx as v,
} from "./main.js";
var y = e(t());
function b(e, t) {
  let n = e.toString();
  if (
    t?.strContentHubType != `newreleases` &&
    t?.strContentHubType != `upcoming`
  ) {
    let e = t?.nSaleTagID,
      r = t?.strContentHubType,
      i = t?.strContentHubCategory,
      a = t?.nContentHubTagID,
      o = t?.bDiscountsOnly,
      s = t?.bPrioritizeDiscounts,
      c = t?.strOptInName,
      l = t?.nOptInTagID,
      u = t?.nPruneTagID;
    e
      ? (n += `_` + e)
      : r &&
        ((n += `_` + r),
        r === `category` && i
          ? (n += `_` + i)
          : r === `tags` && a && (n += `_` + a),
        o ? (n += `_d`) : s && (n += `_p`),
        c && l && u && (n += `_` + c));
  }
  return n;
}
function x(e) {
  return l(JSON.stringify(e));
}
var S = class e {
  m_transport;
  m_mapDiscoveryQueues = new Map();
  m_mapSkippedApps = new Map();
  m_mapSkippedAppCount = new Map();
  m_mapInClientCompleted = new Map();
  m_mapInClientCompletedCallback = new Map();
  m_setExhuasted = new Set();
  m_mapExhuastedCallback = new Map();
  GetTotalSkippedAppsForDiscoveryQueue(e, t) {
    let n = b(e, t);
    return this.m_mapDiscoveryQueues.get(n)?.skipped ?? 0;
  }
  GetNumAppsSeenForDiscoveryQueue(e, t) {
    let n = b(e, t);
    return this.m_mapSkippedAppCount.get(n) || 0;
  }
  GetSkippedAppKey(e, t, n) {
    return `${e}_${b(t, n)}`;
  }
  GetInClientCompletedQueues(e, t) {
    let n = b(e, t);
    return this.m_mapInClientCompleted.get(n) || 0;
  }
  GetInClientCompletedQueuesCallback(e, t) {
    let n = b(e, t);
    return (
      this.m_mapInClientCompletedCallback.has(n) ||
        this.m_mapInClientCompletedCallback.set(n, new _()),
      this.m_mapInClientCompletedCallback.get(n)
    );
  }
  GetExhaustedCallback(e, t) {
    let n = b(e, t);
    return (
      this.m_mapExhuastedCallback.has(n) ||
        this.m_mapExhuastedCallback.set(n, p(!1)),
      this.m_mapExhuastedCallback.get(n)
    );
  }
  BIsExhausted(e, t) {
    let n = b(e, t);
    return this.m_setExhuasted.has(n);
  }
  async LoadDiscoveryQueue(e, t, n) {
    let r = b(e, n);
    if (!this.m_transport) return 2;
    try {
      let i = f(this.m_transport, e, t, n);
      t && (await d.invalidateQueries({ queryKey: i.queryKey }));
      let a = await d.fetchQuery(i);
      return (
        this.m_mapDiscoveryQueues.set(r, a),
        a.exhausted
          ? (this.m_setExhuasted.add(r),
            this.GetExhaustedCallback(e, n).Set(!0))
          : (this.m_setExhuasted.delete(r),
            this.GetExhaustedCallback(e, n).Set(!1)),
        this.m_mapSkippedAppCount.set(r, a.skipped || 0),
        1
      );
    } catch (t) {
      return (
        console.warn(
          `Error`,
          t,
          `failed to get discovery queue type`,
          e,
          `key`,
          r,
        ),
        2
      );
    }
  }
  async GetDiscoveryQueueAppsOfType(e, t, n) {
    let r = b(e, n);
    return (
      (!t && this.m_mapDiscoveryQueues.has(r)) ||
        (await this.LoadDiscoveryQueue(e, t, n)),
      {
        appids: this.m_mapDiscoveryQueues.get(r).appids,
        exhausted: !!this.m_mapDiscoveryQueues.get(r).exhausted,
      }
    );
  }
  async SkipDiscoveryQueueItem(e, t, n) {
    let r = this.GetSkippedAppKey(e, t, n);
    if (!this.m_mapSkippedApps.has(r)) {
      let a = b(t, n),
        o = this.m_mapDiscoveryQueues.get(a)?.appids,
        s = o?.[o.length - 1] == e;
      (this.m_mapSkippedApps.set(r, !0),
        this.m_mapSkippedAppCount.set(
          a,
          (this.m_mapSkippedAppCount.get(a) || 0) + 1,
        ));
      let l = i.Init(c);
      if (
        (l.Body().set_appid(e),
        l.Body().set_queue_type(t),
        (n?.nSaleTagID || n?.strContentHubType) &&
          l.Body().set_store_page_filter(h(n, !0)),
        !this.m_transport)
      ) {
        (console.warn(`Error`, `no transport`, `failed to skip appid `, e),
          this.m_mapSkippedApps.delete(r));
        return;
      }
      let u = (
        await m.SkipDiscoveryQueueItem(this.m_transport, l)
      ).GetEResult();
      u != 1 && u != 29
        ? (console.warn(`Error`, u, `failed to skip appid `, e),
          this.m_mapSkippedApps.delete(r))
        : s && this.MarkDiscoveryQueueCompleted(t, n);
    }
  }
  MarkDiscoveryQueueCompleted(e, t) {
    let n = b(e, t);
    if (this.m_mapInClientCompleted.has(n)) {
      let r = this.m_mapInClientCompleted.get(n) + 1;
      (this.m_mapInClientCompleted.set(n, r),
        this.GetInClientCompletedQueuesCallback(e, t).Dispatch(r));
    } else
      (this.m_mapInClientCompleted.set(n, 0),
        this.GetInClientCompletedQueuesCallback(e, t).Dispatch(0));
  }
  async LoadSkippedApps(e, t) {
    b(e, t);
    let n = i.Init(s);
    if (
      (n.Body().set_steamid(v.steamid),
      n.Body().set_queue_type(e),
      (t?.nSaleTagID || t?.strContentHubType) &&
        n.Body().set_store_page_filter(h(t, !0)),
      !this.m_transport)
    )
      return (
        console.warn(
          `Failed to retrieve skipped apps for discovery queue, no transport.`,
          e,
          t,
        ),
        []
      );
    let r = await m.GetDiscoveryQueueSkippedApps(this.m_transport, n);
    return r.GetEResult() === 1
      ? r.Body().appids() || []
      : (console.warn(
          `Failed to retrieve skipped apps for discovery queue.`,
          e,
          t,
          r.GetEResult(),
        ),
        []);
  }
  static s_DiscoveryQueueStore = null;
  static Init(t) {
    e.Get().m_transport = t;
  }
  static BHasTransport() {
    return !!e.Get().m_transport;
  }
  static Get() {
    return (
      (this.s_DiscoveryQueueStore ||= new e()), this.s_DiscoveryQueueStore
    );
  }
  constructor() {
    n(this);
  }
};
g([r], S.prototype, `m_mapDiscoveryQueues`, void 0);
function C(e, t) {
  let [n, r] = (0, y.useState)(S.Get().GetInClientCompletedQueues(e, t));
  return (o(S.Get().GetInClientCompletedQueuesCallback(e, t), r), n);
}
function w(e, t) {
  return u(S.Get().GetExhaustedCallback(e, t));
}
function T(e, t) {
  let n = y.useMemo(() => a(`discovery_queue_name`, `application_config`), []);
  return typeof n == `string` && n.length > 0 ? n : ``;
}
export { w as a, C as i, S as n, T as r, x as t };
