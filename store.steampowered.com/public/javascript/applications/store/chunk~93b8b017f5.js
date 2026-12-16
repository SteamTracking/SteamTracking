/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import { It as t, dt as n, ot as r } from "./chunk~01cfc309bf.js";
import { m as i } from "./chunk~f57d770d64.js";
import { n as a, o } from "./chunk~673650a653.js";
import { t as s } from "./chunk~eefd71512b.js";
import {
  Eb as c,
  Go as l,
  Lx as u,
  Nr as d,
  Qc as f,
  Wb as p,
  YS as m,
  _b as h,
  ci as g,
  ho as _,
  hs as v,
  iu as y,
  jc as b,
  wr as x,
  yr as S,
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
    n = y(() => new h(t, u.EUNIVERSE, 7, 0)),
    { bIsFetching: i, rgSaleModels: a, fnRefetch: o } = R(n),
    [l, f] = H.useState(``),
    p = () => window.location.assign(D(n, `creatorhomesale`)),
    m = H.useMemo(() => G(a ?? [], Math.floor(Date.now() / 1e3)), [a]),
    _ = (a?.length ?? 0) > 0,
    v = H.useMemo(() => K(m, l), [m, l]),
    b = l.trim().length > 0,
    x =
      !!v.activeSale ||
      v.rgUpcoming.length > 0 ||
      v.rgDrafts.length > 0 ||
      v.rgArchive.length > 0,
    C = H.useMemo(
      () =>
        (m.activeSale ? [m.activeSale, ...m.rgArchive] : m.rgArchive).map(
          (e) => e.GID,
        ),
      [m],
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
      (0, U.jsx)(g, {
        toolTipContent: c(`#CreatorHome_EventLink_CreateSale_ttip_2`, `30`),
        style: { width: `25%` },
        children: (0, U.jsx)(d, {
          onClick: p,
          children: c(`#CreatorHome_EventLink_CreateSale`),
        }),
      }),
      (0, U.jsx)(T, { clanSteamID: n }),
      w && (0, U.jsx)(q, { rgStats: Array.from(w.values()) }),
      (0, U.jsx)(`h4`, {
        children: c(`#CreatorHome_EventLink_SalesListTitle`),
      }),
      (0, U.jsx)(`p`, { children: c(`#CreatorHome_EventLink_SalesListDesc`) }),
      (0, U.jsx)(`br`, {}),
      (0, U.jsxs)(`div`, {
        className: A,
        children: [
          i && (0, U.jsx)(s, {}),
          !i &&
            !_ &&
            (0, U.jsx)(`p`, { children: c(`#CreatorHome_EventLink_NoSales`) }),
          !i &&
            _ &&
            (0, U.jsxs)(U.Fragment, {
              children: [
                (0, U.jsx)(S, {
                  type: `text`,
                  value: l,
                  placeholder: c(`#CreatorHome_EventLink_SearchSales`),
                  onChange: (e) => f(e.target.value),
                }),
                b &&
                  !x &&
                  (0, U.jsx)(`p`, {
                    children: c(`#CreatorHome_EventLink_NoSearchMatches`),
                  }),
                (!b || v.activeSale) &&
                  (0, U.jsxs)(U.Fragment, {
                    children: [
                      (0, U.jsx)(`h5`, {
                        children: c(`#CreatorHome_EventLink_ActiveListTitle`),
                      }),
                      v.activeSale
                        ? (0, U.jsx)(`div`, {
                            className: `hDuFdbr41vs-`,
                            children: (0, U.jsx)($, {
                              eventModel: v.activeSale,
                              eState: 0,
                              stats: w?.get(v.activeSale.GID),
                              fnRefetch: o,
                            }),
                          })
                        : (0, U.jsx)(`p`, {
                            children: c(`#CreatorHome_EventLink_NoActiveSale`),
                          }),
                    ],
                  }),
                (0, U.jsx)(Z, {
                  strTitle: c(`#CreatorHome_EventLink_UpcomingListTitle`),
                  rgSales: v.rgUpcoming,
                  eState: 1,
                  fnRefetch: o,
                }),
                (0, U.jsx)(Z, {
                  strTitle: c(`#CreatorHome_EventLink_DraftsListTitle`),
                  rgSales: v.rgDrafts,
                  eState: 2,
                  fnRefetch: o,
                }),
                (0, U.jsx)(Z, {
                  strTitle: c(`#CreatorHome_EventLink_ArchiveListTitle`),
                  rgSales: v.rgArchive,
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
  let r = m(u.LANGUAGE),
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
      strTitle: c(`#CreatorHome_EventLink_SalesStatsTitle`),
      strTooltip: c(`#CreatorHome_EventLink_SalesStatsDesc`),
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
  let l = o ? n : n.slice(0, X),
    u = n.length - l.length;
  return (0, U.jsxs)(U.Fragment, {
    children: [
      (0, U.jsx)(`h5`, { children: t }),
      (0, U.jsx)(`div`, {
        className: j,
        children: l.map((e) =>
          (0, U.jsx)(
            $,
            { eventModel: e, eState: r, stats: a?.get(e.GID), fnRefetch: i },
            e.GID,
          ),
        ),
      }),
      u > 0 &&
        (0, U.jsx)(x, {
          className: `XlyTHGOEoBM-`,
          onClick: () => s(!0),
          children: c(`#CreatorHome_EventLink_ShowMoreSales`, u),
        }),
    ],
  });
}
function Q(e, t) {
  let n = Math.floor(Date.now() / 1e3);
  switch (t) {
    case 0:
      return c(`#CreatorHome_EventLink_SaleRunning`);
    case 1:
      return c(`#CreatorHome_EventLink_SaleScheduled`);
    case 2:
      return c(`#CreatorHome_EventLink_Unpublished`);
    case 3:
      return e.endTime <= n
        ? c(`#CreatorHome_EventLink_SaleEnded`)
        : e.BIsVisibleEvent(n) && !e.BIsUnlistedEvent()
          ? c(`#CreatorHome_EventLink_SaleReplaced`)
          : c(`#CreatorHome_EventLink_SaleHidden`);
  }
}
function $(e) {
  let { eventModel: t, eState: n, stats: r, fnRefetch: i } = e,
    [s, d] = H.useState(!1),
    h = L(),
    g = n == 2 || n == 1;
  return (0, U.jsxs)(U.Fragment, {
    children: [
      (0, U.jsx)(C, {
        active: s,
        mutateAsync: () =>
          h.mutateAsync({ clanSteamID: t.clanSteamID, gid: t.GID }),
        onClose: (e) => {
          (d(!1), e && i());
        },
        strTitle: c(`#Button_Delete`),
        strDescription: c(`#CreatorHome_EventLink_DeleteSale_Dialog_Desc`),
        strError: c(`#CreatorHome_EventLink_Delete_Dialog_Error`),
      }),
      (0, U.jsxs)(`div`, {
        className: f(N, n == 0 && `rh4o7L-VRbU-`),
        children: [
          (0, U.jsxs)(`div`, {
            className: M,
            children: [
              (0, U.jsx)(`span`, {
                className: P,
                children: t.GetNameWithFallback(m(u.LANGUAGE)),
              }),
              (0, U.jsx)(`span`, { className: I, children: Q(t, n) }),
              (0, U.jsx)(`span`, {
                children: c(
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
                label: c(`#Button_Edit`),
                icon: (0, U.jsx)(l, {}),
                href: o(t, null, a.k_eCommunityEdit, `absolute`),
              }),
              (0, U.jsx)(w, {
                label: c(`#Button_Preview`),
                icon: (0, U.jsx)(_, {}),
                href: O(t),
              }),
              (0, U.jsx)(w, {
                label: c(`#Button_Clone`),
                icon: (0, U.jsx)(v, {}),
                href: E(t),
              }),
              (0, U.jsx)(k, { eventModel: t }),
              g &&
                (0, U.jsx)(w, {
                  label: c(`#Button_Delete`),
                  icon: (0, U.jsx)(b, {}),
                  onClick: () => d(!0),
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
