/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import {
  At as t,
  It as n,
  Ot as r,
  St as i,
  dt as a,
  et as o,
  kt as s,
} from "./chunk~01cfc309bf.js";
import {
  Br as c,
  Dx as l,
  Eb as u,
  Lx as d,
  Ox as f,
  Qc as p,
  Sx as m,
  Tt as h,
  Wr as g,
  _b as _,
  fx as v,
  md as y,
  px as b,
  wr as x,
} from "./main.js";
n();
var S = `hb8M4McjnY0-`,
  C = `_5Oji4nFqXAc-`,
  w = `xYo1g0NDhqo-`,
  T = `A8oYb8l7LVE-`,
  E = `uroGt4fECQw-`,
  D = `xjV-4UVwNKQ-`,
  O = `B6GyVUx4xbY-`,
  k = `R2M6LoJqmRk-`,
  A = `p-InZc-AV6o-`,
  j = a();
function M(e) {
  let {
      summary: t,
      bEventIsInModerationQueue: n,
      bIsAllowedInLibrary: r,
      bCompact: i,
      bExpanded: a,
      header: o,
      bSmall: s,
      bShowStoreHub: c,
    } = e,
    {
      total_showm: l = 0,
      total_read: d = 0,
      library_overview_shown: f = 0,
      library_overview_read: g = 0,
      app_details_spotlight_shown: _ = 0,
      app_details_spotlight_read: v = 0,
      app_details_activity_shown: y = 0,
      app_details_activity_read: b = 0,
      store_app_page_shown: x = 0,
      store_app_page_read: O = 0,
      community_hub_shown: k = 0,
      community_hub_read: A = 0,
      news_hub_shown: M = 0,
      news_hub_read: N = 0,
      store_front_page_shown: P = 0,
      store_front_page_read: F = 0,
      store_hub_shown: I = 0,
      event_scroller_read: L = 0,
    } = t;
  return d + l == 0
    ? null
    : (0, j.jsxs)(`div`, {
        className: p(i ? T : S, s && `G4fSB0aJB0E-`),
        children: [
          (0, j.jsxs)(`div`, {
            className: p(C),
            children: [
              o,
              (0, j.jsxs)(`div`, {
                className: w,
                children: [
                  (0, j.jsxs)(`div`, {
                    className: E,
                    children: [
                      (0, j.jsx)(`span`, {
                        className: void 0,
                        children: u(
                          `#EventDashBoard_SummaryStats_TotalImpressions`,
                        ),
                      }),
                      (0, j.jsx)(`span`, { className: D, children: h(l) }),
                    ],
                  }),
                  (0, j.jsxs)(`div`, {
                    className: E,
                    children: [
                      (0, j.jsx)(`span`, {
                        className: void 0,
                        children: u(`#EventDashBoard_SummaryStats_TotalViews`),
                      }),
                      (0, j.jsx)(`span`, { className: D, children: h(d) }),
                    ],
                  }),
                ],
              }),
            ],
          }),
          !!(r && n) &&
            (0, j.jsxs)(`div`, {
              className: `g2M5qxpNbc0-`,
              children: [
                (0, j.jsx)(`div`, {
                  className: `_5uAuMCFB1mA-`,
                  children: u(`#EventDashBoard_ModerationQueueWarning`),
                }),
                (0, j.jsx)(`a`, {
                  href:
                    m.PARTNER_BASE_URL + `doc/marketing/event_tools/moderation`,
                  children: u(`#EventDashBoard_Location_ModerationTitle`),
                }),
              ],
            }),
          a &&
            (0, j.jsxs)(`div`, {
              className: p(`_7gP-7IL8pWM-`),
              children: [
                r &&
                  (0, j.jsxs)(`div`, {
                    className: p(`txBIc-iUtwo-`, n && `TmD6LK-KQ2g-`),
                    children: [
                      (0, j.jsxs)(`div`, {
                        className: `M2UcssSbqTM-`,
                        children: [
                          (0, j.jsx)(`span`, {
                            children: u(`#EventDashBoard_Location_LibraryHome`),
                          }),
                          (0, j.jsxs)(`span`, {
                            className: `_1E0Xm5nvOIs-`,
                            children: [
                              `( `,
                              u(`#EventDashBoard_Location_WaitingModeraion`),
                              ` )`,
                            ],
                          }),
                        ],
                      }),
                      (0, j.jsxs)(`div`, {
                        className: `pPkrPZbyS28-`,
                        children: [
                          (0, j.jsx)(`span`, {
                            children: u(
                              `#EventDashBoard_Summary_LibraryHome_Shown`,
                            ),
                          }),
                          (0, j.jsx)(`span`, { children: h(f) }),
                        ],
                      }),
                      (0, j.jsxs)(`div`, {
                        className: `pPkrPZbyS28-`,
                        children: [
                          (0, j.jsx)(`span`, {
                            children: u(
                              `#EventDashBoard_Summary_LibraryHome_Read`,
                            ),
                          }),
                          (0, j.jsx)(`span`, { children: h(g) }),
                        ],
                      }),
                      (0, j.jsxs)(`div`, {
                        className: `M2UcssSbqTM-`,
                        children: [
                          (0, j.jsx)(`span`, {
                            children: u(
                              `#EventDashBoard_Location_LibraryDetail`,
                            ),
                          }),
                          (0, j.jsxs)(`span`, {
                            className: `_1E0Xm5nvOIs-`,
                            children: [
                              `( `,
                              u(`#EventDashBoard_Location_WaitingModeraion`),
                              ` )`,
                            ],
                          }),
                        ],
                      }),
                      _ > 0 &&
                        (0, j.jsxs)(j.Fragment, {
                          children: [
                            (0, j.jsxs)(`div`, {
                              className: `pPkrPZbyS28-`,
                              children: [
                                (0, j.jsx)(`span`, {
                                  children: u(
                                    `#EventDashBoard_Summary_AppDetailSpotlight_Shown`,
                                  ),
                                }),
                                (0, j.jsx)(`span`, { children: h(_) }),
                              ],
                            }),
                            (0, j.jsxs)(`div`, {
                              className: `pPkrPZbyS28-`,
                              children: [
                                (0, j.jsx)(`span`, {
                                  children: u(
                                    `#EventDashBoard_Summary_AppDetailSpotlight_Read`,
                                  ),
                                }),
                                (0, j.jsx)(`span`, { children: h(v) }),
                              ],
                            }),
                          ],
                        }),
                      (0, j.jsxs)(`div`, {
                        className: `pPkrPZbyS28-`,
                        children: [
                          (0, j.jsx)(`span`, {
                            children: u(
                              `#EventDashBoard_Summary_AppDetailActivity_Shown`,
                            ),
                          }),
                          (0, j.jsx)(`span`, { children: h(y) }),
                        ],
                      }),
                      (0, j.jsxs)(`div`, {
                        className: `pPkrPZbyS28-`,
                        children: [
                          (0, j.jsx)(`span`, {
                            children: u(
                              `#EventDashBoard_Summary_AppDetailActivity_Read`,
                            ),
                          }),
                          (0, j.jsx)(`span`, { children: h(b) }),
                        ],
                      }),
                    ],
                  }),
                (0, j.jsxs)(`div`, {
                  className: `mev6biKK3PY-`,
                  children: [
                    (0, j.jsx)(`div`, {
                      className: `M2UcssSbqTM-`,
                      children: (0, j.jsx)(`span`, {
                        children: u(`#EventDashBoard_Location_StoreDetail`),
                      }),
                    }),
                    (0, j.jsxs)(`div`, {
                      className: `pPkrPZbyS28-`,
                      children: [
                        (0, j.jsx)(`span`, {
                          children: u(
                            `#EventDashBoard_Summary_StoreAppPage_Shown`,
                          ),
                        }),
                        (0, j.jsx)(`span`, { children: h(x) }),
                      ],
                    }),
                    (0, j.jsxs)(`div`, {
                      className: `pPkrPZbyS28-`,
                      children: [
                        (0, j.jsx)(`span`, {
                          children: u(
                            `#EventDashBoard_Summary_StoreAppPage_Read`,
                          ),
                        }),
                        (0, j.jsx)(`span`, { children: h(O) }),
                      ],
                    }),
                    (c || I > 0) &&
                      (0, j.jsxs)(j.Fragment, {
                        children: [
                          (0, j.jsx)(`div`, {
                            className: `M2UcssSbqTM-`,
                            children: (0, j.jsx)(`span`, {
                              children: u(
                                `#EventDashBoard_Location_StoreHubDetail`,
                              ),
                            }),
                          }),
                          (0, j.jsxs)(`div`, {
                            className: `pPkrPZbyS28-`,
                            children: [
                              (0, j.jsx)(`span`, {
                                children: u(
                                  `#EventDashBoard_Summary_StoreHub_Shown`,
                                ),
                              }),
                              (0, j.jsx)(`span`, { children: h(I) }),
                            ],
                          }),
                        ],
                      }),
                    (!c || k + A > 0) &&
                      (0, j.jsxs)(j.Fragment, {
                        children: [
                          (0, j.jsx)(`div`, {
                            className: `M2UcssSbqTM-`,
                            children: (0, j.jsx)(`span`, {
                              children: u(
                                `#EventDashBoard_Location_CommunityDetail`,
                              ),
                            }),
                          }),
                          (0, j.jsxs)(`div`, {
                            className: `pPkrPZbyS28-`,
                            children: [
                              (0, j.jsx)(`span`, {
                                children: u(
                                  `#EventDashBoard_Summary_Community_Shown`,
                                ),
                              }),
                              (0, j.jsx)(`span`, { children: h(k) }),
                            ],
                          }),
                          (0, j.jsxs)(`div`, {
                            className: `pPkrPZbyS28-`,
                            children: [
                              (0, j.jsx)(`span`, {
                                children: u(
                                  `#EventDashBoard_Summary_Community_Read`,
                                ),
                              }),
                              (0, j.jsx)(`span`, { children: h(A) }),
                            ],
                          }),
                        ],
                      }),
                    (0, j.jsx)(`div`, {
                      className: `M2UcssSbqTM-`,
                      children: (0, j.jsx)(`span`, {
                        children: u(`#EventDashBoard_Location_NewsHubDetail`),
                      }),
                    }),
                    (0, j.jsxs)(`div`, {
                      className: `pPkrPZbyS28-`,
                      children: [
                        (0, j.jsx)(`span`, {
                          children: u(`#EventDashBoard_Summary_NewsHub_Shown`),
                        }),
                        (0, j.jsx)(`span`, { children: h(M) }),
                      ],
                    }),
                    (0, j.jsxs)(`div`, {
                      className: `pPkrPZbyS28-`,
                      children: [
                        (0, j.jsx)(`span`, {
                          children: u(`#EventDashBoard_Summary_NewsHub_Read`),
                        }),
                        (0, j.jsx)(`span`, { children: h(N) }),
                      ],
                    }),
                    P + F > 0 &&
                      (0, j.jsxs)(j.Fragment, {
                        children: [
                          (0, j.jsx)(`div`, {
                            className: `M2UcssSbqTM-`,
                            children: (0, j.jsx)(`span`, {
                              children: u(
                                `#EventDashBoard_Location_StoreFrontPage`,
                              ),
                            }),
                          }),
                          (0, j.jsxs)(`div`, {
                            className: `pPkrPZbyS28-`,
                            children: [
                              (0, j.jsx)(`span`, {
                                children: u(
                                  `#EventDashBoard_Summary_StoreFrontPage_Shown`,
                                ),
                              }),
                              (0, j.jsx)(`span`, { children: h(P) }),
                            ],
                          }),
                          (0, j.jsxs)(`div`, {
                            className: `pPkrPZbyS28-`,
                            children: [
                              (0, j.jsx)(`span`, {
                                children: u(
                                  `#EventDashBoard_Summary_StoreFrontPage_Read`,
                                ),
                              }),
                              (0, j.jsx)(`span`, { children: h(F) }),
                            ],
                          }),
                        ],
                      }),
                    L > 0 &&
                      (0, j.jsxs)(j.Fragment, {
                        children: [
                          (0, j.jsx)(`div`, {
                            className: `M2UcssSbqTM-`,
                            children: (0, j.jsx)(`span`, {
                              children: u(
                                `#EventDashBoard_Location_EventScroller`,
                              ),
                            }),
                          }),
                          (0, j.jsxs)(`div`, {
                            className: `pPkrPZbyS28-`,
                            children: [
                              (0, j.jsx)(`span`, {
                                children: u(
                                  `#EventDashBoard_Summary_EventScroller_Read`,
                                ),
                              }),
                              (0, j.jsx)(`span`, { children: h(L) }),
                            ],
                          }),
                        ],
                      }),
                  ],
                }),
              ],
            }),
        ],
      });
}
function N(e) {
  let {
    strTitle: t,
    strTooltip: n,
    bExpanded: r,
    fnSetExpanded: i,
    children: a,
  } = e;
  return (0, j.jsxs)(`div`, {
    className: O,
    children: [
      (0, j.jsxs)(`div`, {
        className: k,
        children: [t, (0, j.jsx)(c, { tooltip: n })],
      }),
      (0, j.jsxs)(`div`, {
        className: A,
        children: [
          (0, j.jsx)(x, {
            onClick: (e) =>
              g(e, `${m.PARTNER_BASE_URL}/doc/marketing/event_tools/stats`),
            children: u(`#EventDashBoard_SummaryStats_AboutStats`),
          }),
          a,
        ],
      }),
      (0, j.jsx)(`div`, {
        className: A,
        children: (0, j.jsx)(x, {
          onClick: () => i(!r),
          children: u(`#EventDashBoard_SummaryStats_Details`),
        }),
      }),
    ],
  });
}
var P = e(o()),
  F = class {
    constructor(e) {
      (r(this),
        (this.m_stats = {
          event_gid: `0`,
          library_overview_shown: 0,
          library_overview_read: 0,
          app_details_spotlight_shown: 0,
          app_details_spotlight_read: 0,
          app_details_activity_shown: 0,
          app_details_activity_read: 0,
          store_app_page_shown: 0,
          store_app_page_read: 0,
          store_front_page_shown: 0,
          store_front_page_read: 0,
          community_hub_shown: 0,
          community_hub_read: 0,
          news_hub_shown: 0,
          news_hub_read: 0,
          event_scroller_read: 0,
          store_hub_shown: 0,
          ...e,
        }),
        (this.m_stats.total_showm =
          this.m_stats.library_overview_shown +
          this.m_stats.app_details_activity_shown +
          this.m_stats.app_details_spotlight_shown +
          this.m_stats.store_app_page_shown +
          this.m_stats.store_front_page_shown +
          this.m_stats.community_hub_shown +
          this.m_stats.news_hub_shown +
          (this.m_stats.store_hub_shown ?? 0)),
        (this.m_stats.total_read =
          this.m_stats.library_overview_read +
          this.m_stats.app_details_activity_read +
          this.m_stats.app_details_spotlight_read +
          this.m_stats.store_app_page_read +
          this.m_stats.store_front_page_read +
          this.m_stats.community_hub_read +
          this.m_stats.news_hub_read +
          this.m_stats.event_scroller_read),
        (this.m_lastUpdateTime = e ? Math.floor(Date.now() / 1e3) : 0));
    }
    reset(e) {
      ((this.m_stats.library_overview_shown = e.library_overview_shown),
        (this.m_stats.library_overview_read = e.library_overview_read),
        (this.m_stats.app_details_spotlight_shown =
          e.app_details_spotlight_shown),
        (this.m_stats.app_details_spotlight_read =
          e.app_details_spotlight_read),
        (this.m_stats.app_details_activity_shown =
          e.app_details_activity_shown),
        (this.m_stats.app_details_activity_read = e.app_details_activity_read),
        (this.m_stats.store_app_page_shown = e.store_app_page_shown),
        (this.m_stats.store_app_page_read = e.store_app_page_read),
        (this.m_stats.store_front_page_shown = e.store_front_page_shown),
        (this.m_stats.store_front_page_read = e.store_front_page_read),
        (this.m_stats.community_hub_shown = e.community_hub_shown),
        (this.m_stats.community_hub_read = e.community_hub_read),
        (this.m_stats.news_hub_shown = e.news_hub_shown),
        (this.m_stats.news_hub_read = e.news_hub_read),
        (this.m_stats.event_scroller_read = e.event_scroller_read),
        (this.m_stats.store_hub_shown = e.store_hub_shown ?? 0),
        (this.m_stats.total_showm =
          e.library_overview_shown +
          e.app_details_activity_shown +
          e.app_details_spotlight_shown +
          e.store_app_page_shown +
          e.store_front_page_shown +
          e.community_hub_shown +
          e.news_hub_shown +
          (e.store_hub_shown ?? 0)),
        (this.m_stats.total_read =
          e.library_overview_read +
          e.app_details_activity_read +
          e.app_details_spotlight_read +
          e.store_app_page_read +
          e.store_front_page_read +
          e.community_hub_read +
          e.news_hub_read +
          e.event_scroller_read),
        (this.m_lastUpdateTime = Date.now() / 1e3));
    }
    m_stats = void 0;
    m_lastUpdateTime = void 0;
  };
(v([s], F.prototype, `m_stats`, void 0),
  v([s], F.prototype, `m_lastUpdateTime`, void 0));
var I = 3600,
  L = class {
    m_mapPerEventStats = new Map();
    m_mapSummaryStats = new Map();
    m_bLoadedFromConfig = !1;
    constructor() {
      r(this);
    }
    LazyInit() {
      if (!this.m_bLoadedFromConfig) {
        let e = f(`trackingdatasummary`, `application_config`);
        this.ValidateStoreDefault(e) &&
          this.m_mapSummaryStats.set(e.clan_account_id, new F(e));
        let t = f(`trackingdataevents`, `application_config`);
        (this.ValidateStoreDefaultList(t) &&
          t.forEach((e) => {
            let t = _.InitFromClanID(e.clan_account_id, d.EUNIVERSE),
              n = this.GetKey(t, e.event_gid);
            this.m_mapPerEventStats.set(n, new F(e));
          }),
          (this.m_bLoadedFromConfig = !0));
      }
    }
    ValidateStoreDefault(e) {
      let t = e;
      return t && typeof t == `object` && t.clan_account_id
        ? typeof t.clan_account_id == `number` && t.clan_account_id > 0
        : !1;
    }
    ValidateStoreDefaultList(e) {
      let t = e;
      return t && Array.isArray(t) && t.length > 0 && typeof t[0] == `object`
        ? typeof t[0].clan_account_id == `number` && t[0].clan_account_id > 0
        : !1;
    }
    GetStatsFor(e, t) {
      this.LazyInit();
      let n = this.GetKey(e, t),
        r = this.m_mapPerEventStats.get(n);
      return (r || ((r = new F(null)), this.m_mapPerEventStats.set(n, r)), r);
    }
    GetTotalStats(e) {
      this.LazyInit();
      let t = this.m_mapSummaryStats.get(e.GetAccountID());
      return (
        t ||
          ((t = new F(null)), this.m_mapSummaryStats.set(e.GetAccountID(), t)),
        t
      );
    }
    GetKey(e, t) {
      return e.GetAccountID() + `_` + t;
    }
    async LoadStatsForEvents(e, n, r) {
      this.LazyInit();
      let i = Date.now() / 1e3,
        a = n.filter((t) => {
          let n = this.GetKey(e, t),
            r = this.m_mapPerEventStats.get(n);
          return !r || r.m_stats == null || r.m_lastUpdateTime < i - I;
        });
      if (!a || a.length == 0) return !0;
      let o = b() + `actions/ajaxgetpartnereventsreport`,
        s = {
          sessionid: l(),
          clan_account_id: e.GetAccountID(),
          gidlist: a.join(`,`),
        };
      try {
        let n = await P.default.get(o, {
          params: s,
          withCredentials: !0,
          cancelToken: r?.token,
        });
        return (
          t(() => {
            (this.m_mapSummaryStats.set(
              e.GetAccountID(),
              new F(n.data.summary),
            ),
              n.data.events_detail?.forEach((t) => {
                let n = this.GetKey(e, t.event_gid),
                  r = this.m_mapPerEventStats.get(n);
                r ? r.reset(t) : this.m_mapPerEventStats.set(n, new F(t));
              }));
          }),
          !0
        );
      } catch (e) {
        let t = y(e);
        console.error(`CPartnerEventReportingStore ` + t.strErrorMsg, t);
      }
      return !1;
    }
    BHasEventStats(e, t) {
      let n = _.InitFromClanID(e, d.EUNIVERSE),
        r = this.GetKey(n, t),
        i = this.m_mapPerEventStats.get(r);
      return !!(i && i.m_stats);
    }
  };
(v([s], L.prototype, `m_mapPerEventStats`, void 0),
  v([s], L.prototype, `m_mapSummaryStats`, void 0),
  v([i], L.prototype, `LazyInit`, null));
var R = new L();
export { N as n, M as r, R as t };
