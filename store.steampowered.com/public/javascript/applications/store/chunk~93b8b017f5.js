/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import { It as t, dt as n, ot as r } from "./chunk~01cfc309bf.js";
import { m as i } from "./chunk~f57d770d64.js";
import { n as a, o } from "./chunk~673650a653.js";
import { t as s } from "./chunk~eefd71512b.js";
import {
  AS as c,
  Fc as l,
  Qa as u,
  Qo as d,
  Qy as f,
  Tb as p,
  Vl as m,
  Xr as h,
  fr as g,
  ko as _,
  mc as v,
  sb as y,
  sr as b,
  vx as x,
  xr as S,
} from "./main.js";
import {
  ConfirmDialog as C,
  CreatorHomeLinkButton as w,
  EventsDashboardLink as T,
  GetCloneURL as E,
  GetCreateCreatorHomeEventURL as D,
  GetCreatorHomePreviewURL as O,
  PublishButton as k,
  c as A,
  i as j,
  o as M,
  r as N,
  s as P,
  t as F,
  u as I,
  useDeleteCreatorHomeMutation as L,
  useDraftAndHiddenCreatorHomeEvents as R,
} from "./chunk~c8e8dafd29.js";
import { n as z, r as B, t as V } from "./chunk~06db2bef89.js";
var H = e(t()),
  U = n();
function W(e) {
  let { clanAccountID: t } = e,
    n = m(() => new f(t, x.EUNIVERSE, 7, 0)),
    { bIsFetching: i, rgSaleModels: a, fnRefetch: o } = R(n),
    [c, l] = H.useState(``),
    u = () => window.location.assign(D(n, `creatorhomesale`)),
    d = H.useMemo(() => G(a ?? [], Math.floor(Date.now() / 1e3)), [a]),
    p = (a?.length ?? 0) > 0,
    g = H.useMemo(() => K(d, c), [d, c]),
    _ = c.trim().length > 0,
    v =
      !!g.activeSale ||
      g.rgUpcoming.length > 0 ||
      g.rgDrafts.length > 0 ||
      g.rgArchive.length > 0,
    C = H.useMemo(
      () =>
        (d.activeSale ? [d.activeSale, ...d.rgArchive] : d.rgArchive).map(
          (e) => e.GID,
        ),
      [d],
    ),
    { data: w } = r({
      queryKey: [`CreatorHomeSaleStats`, t, C],
      queryFn: async () => (
        await V.LoadStatsForEvents(n, C),
        new Map(C.map((e) => [e, V.GetStatsFor(n, e).m_stats]))
      ),
      enabled: C.length > 0,
    });
  return (0, U.jsxs)(U.Fragment, {
    children: [
      (0, U.jsx)(h, {
        toolTipContent: y(`#CreatorHome_EventLink_CreateSale_ttip_2`, `30`),
        style: { width: `25%` },
        children: (0, U.jsx)(S, {
          onClick: u,
          children: y(`#CreatorHome_EventLink_CreateSale`),
        }),
      }),
      (0, U.jsx)(T, { clanSteamID: n }),
      w && (0, U.jsx)(q, { rgStats: Array.from(w.values()) }),
      (0, U.jsx)(`h4`, {
        children: y(`#CreatorHome_EventLink_SalesListTitle`),
      }),
      (0, U.jsx)(`p`, { children: y(`#CreatorHome_EventLink_SalesListDesc`) }),
      (0, U.jsx)(`br`, {}),
      (0, U.jsxs)(`div`, {
        className: A,
        children: [
          i && (0, U.jsx)(s, {}),
          !i &&
            !p &&
            (0, U.jsx)(`p`, { children: y(`#CreatorHome_EventLink_NoSales`) }),
          !i &&
            p &&
            (0, U.jsxs)(U.Fragment, {
              children: [
                (0, U.jsx)(b, {
                  type: `text`,
                  value: c,
                  placeholder: y(`#CreatorHome_EventLink_SearchSales`),
                  onChange: (e) => l(e.target.value),
                }),
                _ &&
                  !v &&
                  (0, U.jsx)(`p`, {
                    children: y(`#CreatorHome_EventLink_NoSearchMatches`),
                  }),
                (!_ || g.activeSale) &&
                  (0, U.jsxs)(U.Fragment, {
                    children: [
                      (0, U.jsx)(`h5`, {
                        children: y(`#CreatorHome_EventLink_ActiveListTitle`),
                      }),
                      g.activeSale
                        ? (0, U.jsx)(`div`, {
                            className: `hDuFdbr41vs-`,
                            children: (0, U.jsx)($, {
                              eventModel: g.activeSale,
                              eState: 0,
                              stats: w?.get(g.activeSale.GID),
                              fnRefetch: o,
                            }),
                          })
                        : (0, U.jsx)(`p`, {
                            children: y(`#CreatorHome_EventLink_NoActiveSale`),
                          }),
                    ],
                  }),
                (0, U.jsx)(Z, {
                  strTitle: y(`#CreatorHome_EventLink_UpcomingListTitle`),
                  rgSales: g.rgUpcoming,
                  eState: 1,
                  fnRefetch: o,
                }),
                (0, U.jsx)(Z, {
                  strTitle: y(`#CreatorHome_EventLink_DraftsListTitle`),
                  rgSales: g.rgDrafts,
                  eState: 2,
                  fnRefetch: o,
                }),
                (0, U.jsx)(Z, {
                  strTitle: y(`#CreatorHome_EventLink_ArchiveListTitle`),
                  rgSales: g.rgArchive,
                  eState: 3,
                  fnRefetch: o,
                  mapSaleStats: w,
                }),
              ],
            }),
        ],
      }),
    ],
  });
}
function G(e, t) {
  let n = e.filter((e) => e.visibility_state != i.k_EEventStateUnpublished),
    r;
  for (let e of n)
    e.BIsVisibleEvent(t) &&
      !e.BIsUnlistedEvent() &&
      e.startTime <= t &&
      t < e.endTime &&
      (!r || e.startTime >= r.startTime) &&
      (r = e);
  let a = (e, t) => t.startTime - e.startTime,
    o = n
      .filter(
        (e) =>
          e != r &&
          !e.BIsUnlistedEvent() &&
          t < e.endTime &&
          (t < e.startTime || e.BIsStagedEvent()),
      )
      .sort((e, t) => e.startTime - t.startTime),
    s = n.filter((e) => e != r && !o.includes(e)).sort(a),
    c = e
      .filter((e) => e.visibility_state == i.k_EEventStateUnpublished)
      .sort(a);
  return { activeSale: r, rgUpcoming: o, rgDrafts: c, rgArchive: s };
}
function K(e, t) {
  let n = t.trim().toLocaleLowerCase();
  if (!n) return e;
  let r = c(x.LANGUAGE),
    i = (e) => e.GetNameWithFallback(r).toLocaleLowerCase().includes(n);
  return {
    activeSale: e.activeSale && i(e.activeSale) ? e.activeSale : void 0,
    rgUpcoming: e.rgUpcoming.filter(i),
    rgDrafts: e.rgDrafts.filter(i),
    rgArchive: e.rgArchive.filter(i),
  };
}
function q(e) {
  let { rgStats: t } = e,
    [n, r] = H.useState(!1),
    i = H.useMemo(() => Y(t), [t]);
  return (0, U.jsx)(B, {
    summary: i,
    bExpanded: n,
    bShowStoreHub: !0,
    header: (0, U.jsx)(z, {
      strTitle: y(`#CreatorHome_EventLink_SalesStatsTitle`),
      strTooltip: y(`#CreatorHome_EventLink_SalesStatsDesc`),
      bExpanded: n,
      fnSetExpanded: r,
    }),
  });
}
var J = [
  `library_overview_shown`,
  `library_overview_read`,
  `app_details_spotlight_shown`,
  `app_details_spotlight_read`,
  `app_details_activity_shown`,
  `app_details_activity_read`,
  `store_app_page_shown`,
  `store_app_page_read`,
  `store_front_page_shown`,
  `store_front_page_read`,
  `community_hub_shown`,
  `community_hub_read`,
  `news_hub_shown`,
  `news_hub_read`,
  `store_hub_shown`,
  `event_scroller_read`,
  `total_showm`,
  `total_read`,
];
function Y(e) {
  let t = { ...e[0], event_gid: void 0 };
  for (let n of e.slice(1)) for (let e of J) t[e] = (t[e] ?? 0) + (n[e] ?? 0);
  return t;
}
var X = 20;
function Z(e) {
  let { strTitle: t, rgSales: n, eState: r, fnRefetch: i, mapSaleStats: a } = e,
    [o, s] = H.useState(!1);
  if (n.length == 0) return null;
  let c = o ? n : n.slice(0, X),
    l = n.length - c.length;
  return (0, U.jsxs)(U.Fragment, {
    children: [
      (0, U.jsx)(`h5`, { children: t }),
      (0, U.jsx)(`div`, {
        className: j,
        children: c.map((e) =>
          (0, U.jsx)(
            $,
            { eventModel: e, eState: r, stats: a?.get(e.GID), fnRefetch: i },
            e.GID,
          ),
        ),
      }),
      l > 0 &&
        (0, U.jsx)(g, {
          className: `XlyTHGOEoBM-`,
          onClick: () => s(!0),
          children: y(`#CreatorHome_EventLink_ShowMoreSales`, l),
        }),
    ],
  });
}
function Q(e, t) {
  let n = Math.floor(Date.now() / 1e3);
  switch (t) {
    case 0:
      return y(`#CreatorHome_EventLink_SaleRunning`);
    case 1:
      return y(`#CreatorHome_EventLink_SaleScheduled`);
    case 2:
      return y(`#CreatorHome_EventLink_Unpublished`);
    case 3:
      return e.endTime <= n
        ? y(`#CreatorHome_EventLink_SaleEnded`)
        : e.BIsVisibleEvent(n) && !e.BIsUnlistedEvent()
          ? y(`#CreatorHome_EventLink_SaleReplaced`)
          : y(`#CreatorHome_EventLink_SaleHidden`);
  }
}
function $(e) {
  let { eventModel: t, eState: n, stats: r, fnRefetch: i } = e,
    [s, f] = H.useState(!1),
    m = L(),
    h = n == 2 || n == 1;
  return (0, U.jsxs)(U.Fragment, {
    children: [
      (0, U.jsx)(C, {
        active: s,
        mutateAsync: () =>
          m.mutateAsync({ clanSteamID: t.clanSteamID, gid: t.GID }),
        onClose: (e) => {
          (f(!1), e && i());
        },
        strTitle: y(`#Button_Delete`),
        strDescription: y(`#CreatorHome_EventLink_DeleteSale_Dialog_Desc`),
        strError: y(`#CreatorHome_EventLink_Delete_Dialog_Error`),
      }),
      (0, U.jsxs)(`div`, {
        className: l(N, n == 0 && `rh4o7L-VRbU-`),
        children: [
          (0, U.jsxs)(`div`, {
            className: M,
            children: [
              (0, U.jsx)(`span`, {
                className: P,
                children: t.GetNameWithFallback(c(x.LANGUAGE)),
              }),
              (0, U.jsx)(`span`, { className: I, children: Q(t, n) }),
              (0, U.jsx)(`span`, {
                children: y(
                  `#CreatorHome_EventLink_SaleDates`,
                  p(t.startTime),
                  p(t.endTime),
                ),
              }),
            ],
          }),
          (0, U.jsxs)(`div`, {
            className: F,
            children: [
              (0, U.jsx)(w, {
                label: y(`#Button_Edit`),
                icon: (0, U.jsx)(_, {}),
                href: o(t, null, a.k_eCommunityEdit, `absolute`),
              }),
              (0, U.jsx)(w, {
                label: y(`#Button_Preview`),
                icon: (0, U.jsx)(u, {}),
                href: O(t),
              }),
              (0, U.jsx)(w, {
                label: y(`#Button_Clone`),
                icon: (0, U.jsx)(d, {}),
                href: E(t),
              }),
              (0, U.jsx)(k, { eventModel: t }),
              h &&
                (0, U.jsx)(w, {
                  label: y(`#Button_Delete`),
                  icon: (0, U.jsx)(v, {}),
                  onClick: () => f(!0),
                }),
              r &&
                (0, U.jsx)(`div`, {
                  className: `y6-aRjcfGiY-`,
                  children: (0, U.jsx)(B, {
                    summary: r,
                    bCompact: !0,
                    bSmall: !0,
                    bShowStoreHub: !0,
                  }),
                }),
            ],
          }),
        ],
      }),
    ],
  });
}
export { W as default };
