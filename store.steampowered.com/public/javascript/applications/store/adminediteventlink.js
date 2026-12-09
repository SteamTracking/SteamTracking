/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import {
  It as t,
  at as n,
  dt as r,
  et as i,
  ot as a,
} from "./chunk~01cfc309bf.js";
import { m as o } from "./chunk~f57d770d64.js";
import { s } from "./chunk~7b4b9eb713.js";
import { n as c, o as l } from "./chunk~673650a653.js";
import { t as u } from "./chunk~eefd71512b.js";
import { n as d, t as f } from "./chunk~95ecbf576c.js";
import { r as p } from "./chunk~fc8a9e4879.js";
import {
  AS as m,
  Fc as h,
  Ks as g,
  Ln as _,
  Or as v,
  Qa as y,
  Qo as b,
  Qy as x,
  Vl as S,
  Xr as C,
  bn as w,
  cx as T,
  ko as ee,
  lS as te,
  mc as E,
  qo as D,
  sb as O,
  vx as k,
  xr as A,
} from "./main.js";
var j = e(t()),
  M = e(i()),
  N = `_4hPz4YeujBg-`,
  P = `hDuFdbr41vs-`,
  F = `p4so9IR0aGE-`,
  I = `rh4o7L-VRbU-`,
  L = `xFTpIMdpqCY-`,
  R = `_-4utxQA1wCE-`,
  z = `DIRIJGRo8us-`,
  B = `FqVVL--jZ-o-`,
  V = `yTvMODmO0CY-`,
  H = `XlyTHGOEoBM-`,
  U = `y6-aRjcfGiY-`,
  ne = `s4rSfzcETAg-`,
  W = r();
function re(e) {
  let { clanAccountID: t } = e,
    n = S(() => new x(t, k.EUNIVERSE, 7, 0)),
    { bIsFetching: r, rgEventModels: i, fnRefetch: a } = K(n),
    o = () => window.location.assign(G(n, `creatorhome`)),
    { creatorHome: c, isFetching: l, refetch: d } = s(t),
    f = c?.GetLinkedEventGID(),
    p = f && i?.some((e) => f == e.GID),
    m = r || l,
    h = () => {
      (a(), d());
    },
    g = j.useMemo(
      () => [...(i ?? [])].sort((e, t) => t.startTime - e.startTime),
      [i],
    ),
    _ = g.filter((e) => f && f == e.GID),
    v = g.filter((e) => !f || f != e.GID);
  return (0, W.jsxs)(W.Fragment, {
    children: [
      (0, W.jsx)(C, {
        toolTipContent: O(`#CreatorHome_EventLink_Create_ttip`),
        style: { width: `25%` },
        children: (0, W.jsx)(A, {
          onClick: o,
          children: O(`#CreatorHome_EventLink_CreateLandingPage`),
        }),
      }),
      (0, W.jsx)(`h4`, { children: O(`#CreatorHome_EventLink_Title`) }),
      (0, W.jsx)(`p`, { children: O(`#CreatorHome_EventLink_Desc`) }),
      (0, W.jsx)(`br`, {}),
      (0, W.jsxs)(`div`, {
        className: N,
        children: [
          !p &&
            (0, W.jsxs)(W.Fragment, {
              children: [
                (0, W.jsx)(`h5`, {
                  children: O(`#CreatorHome_EventLink_ActiveListTitle`),
                }),
                (0, W.jsx)(`p`, {
                  children: O(`#CreatorHome_EventLink_BasicActive`),
                }),
              ],
            }),
          m && (0, W.jsx)(u, {}),
          !m &&
            (0, W.jsxs)(W.Fragment, {
              children: [
                _.length > 0 &&
                  (0, W.jsxs)(W.Fragment, {
                    children: [
                      (0, W.jsx)(`h5`, {
                        children: O(`#CreatorHome_EventLink_ActiveListTitle`),
                      }),
                      (0, W.jsx)(`div`, {
                        className: `hDuFdbr41vs-`,
                        children: _.map((e) =>
                          (0, W.jsx)(
                            q,
                            {
                              creatorHome: c,
                              clanSteamID: n,
                              eventModel: e,
                              refetch: h,
                            },
                            e.GID,
                          ),
                        ),
                      }),
                    ],
                  }),
                v.length > 0 &&
                  (0, W.jsxs)(W.Fragment, {
                    children: [
                      (0, W.jsx)(`h5`, {
                        children: O(`#CreatorHome_EventLink_InactiveListTitle`),
                      }),
                      (0, W.jsx)(`div`, {
                        className: `hDuFdbr41vs-`,
                        children: v.map((e) =>
                          (0, W.jsx)(
                            q,
                            {
                              creatorHome: c,
                              clanSteamID: n,
                              eventModel: e,
                              refetch: h,
                            },
                            e.GID,
                          ),
                        ),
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
function G(e, t) {
  return `${k.COMMUNITY_BASE_URL}gid/${e.ConvertTo64BitString()}/partnerevents/create?type=${t}`;
}
function ie(e) {
  let { clanSteamID: t } = e;
  return (0, W.jsx)(`p`, {
    children: (0, W.jsx)(`a`, {
      href: `${k.COMMUNITY_BASE_URL}gid/${t.ConvertTo64BitString()}/partnerevents`,
      children: O(`#RSSManager_EventDashBoard`),
    }),
  });
}
function K(e) {
  let {
    data: t,
    isFetching: n,
    refetch: r,
  } = a({
    queryKey: [`DraftAndHiddenPartnerEvents`, e.ConvertTo64BitString()],
    queryFn: async () => {
      let t =
          k.STORE_BASE_URL +
          `/curator/` +
          e.GetAccountID() +
          `/admin/ajaxgetcreatorhomeevents`,
        n = { l: k.LANGUAGE },
        r = await M.default.get(t, { params: n }).catch(() => void 0),
        i = [];
      i.push(
        ...r.data.creatorhome_event_gids.map((t) =>
          p.LoadHiddenPartnerEvent(e, t),
        ),
      );
      let a = (r.data.creatorhome_sale_gids ?? []).map((t) =>
          p.LoadHiddenPartnerEvent(e, t),
        ),
        o = (e) => e.filter((e) => !!e),
        [s, c] = await Promise.all([Promise.all(i), Promise.all(a)]);
      return { rgEventModels: o(s), rgSaleModels: o(c) };
    },
  });
  return {
    bIsFetching: n,
    rgEventModels: t?.rgEventModels,
    rgSaleModels: t?.rgSaleModels,
    fnRefetch: r,
  };
}
function q(e) {
  let { clanSteamID: t, creatorHome: n, eventModel: r, refetch: i } = e,
    [a, o] = j.useState(!1),
    s = Y(),
    [u, d] = j.useState(!1),
    [f, p] = j.useState(!1),
    _ = ae(),
    x = n?.GetLinkedEventGID(),
    S = x && x == r.GID,
    C = !S && r.BIsVisibleEvent();
  return (0, W.jsxs)(W.Fragment, {
    children: [
      (0, W.jsx)(J, {
        active: a,
        mutateAsync: () => s.mutateAsync({ clanSteamID: t, gid: r.GID }),
        onClose: (e) => {
          (o(!1), e && i());
        },
        strTitle: O(`#Button_Delete`),
        strDescription: O(`#CreatorHome_EventLink_Delete_Dialog_Desc`),
        strError: O(`#CreatorHome_EventLink_Delete_Dialog_Error`),
      }),
      (0, W.jsx)(J, {
        active: u,
        mutateAsync: () => _.mutateAsync({ clanSteamID: t, gid: r.GID }),
        onClose: (e) => {
          (d(!1), e && i());
        },
        strTitle: O(`#CreatorHome_EventLink_Select`),
        strDescription: O(`#CreatorHome_EventLink_Select_Dialog_Desc`),
        strError: O(`#CreatorHome_EventLink_Select_Dialog_Error`),
      }),
      (0, W.jsx)(J, {
        active: f,
        mutateAsync: () => _.mutateAsync({ clanSteamID: t, gid: `0` }),
        onClose: (e) => {
          (p(!1), e && i());
        },
        strTitle: O(`#CreatorHome_EventLink_Clear`),
        strDescription: O(`#CreatorHome_EventLink_Clear_Dialog_Desc`),
        strError: O(`#CreatorHome_EventLink_Clear_Dialog_Error`),
      }),
      (0, W.jsxs)(`div`, {
        className: h(F, S && `rh4o7L-VRbU-`),
        children: [
          (0, W.jsxs)(`div`, {
            className: z,
            children: [
              (0, W.jsx)(`span`, {
                className: L,
                children: r.GetNameWithFallback(m(k.LANGUAGE)),
              }),
              !r.BIsVisibleEvent() &&
                (0, W.jsxs)(`span`, {
                  className: `_-4utxQA1wCE-`,
                  children: [
                    (0, W.jsx)(`span`, {
                      children: O(`#CreatorHome_EventLink_Unpublished`),
                    }),
                    (0, W.jsx)(v, {
                      tooltip: O(`#CreatorHome_EventLink_Unpublished_ttip`),
                      small: !0,
                    }),
                  ],
                }),
              r.BIsVisibleEvent() &&
                !S &&
                (0, W.jsxs)(`span`, {
                  className: `MWHiEZVKTsA-`,
                  children: [
                    (0, W.jsx)(`span`, {
                      children: O(
                        `#CreatorHome_EventLink_PublishedAndNotSelected`,
                      ),
                    }),
                    (0, W.jsx)(v, {
                      tooltip: O(
                        `#CreatorHome_EventLink_PublishedAndNotSelected_ttip`,
                      ),
                      small: !0,
                    }),
                  ],
                }),
              C
                ? (0, W.jsx)($, {
                    label: O(`#CreatorHome_EventLink_Select`),
                    icon: (0, W.jsx)(g, {}),
                    onClick: () => d(!0),
                    tooltip: O(`#CreatorHome_EventLink_Select_ttip`),
                  })
                : !S &&
                  (0, W.jsxs)(`div`, {
                    className: `_5nnQGBHwxWw-`,
                    children: [
                      O(`#CreatorHome_EventLink_MustPublish`),
                      (0, W.jsx)(v, {
                        tooltip: O(`#CreatorHome_EventLink_MustPublish_ttip`),
                        small: !0,
                      }),
                    ],
                  }),
              S &&
                (0, W.jsx)($, {
                  label: O(`#CreatorHome_EventLink_Clear`),
                  icon: (0, W.jsx)(g, { filled: !0 }),
                  onClick: () => p(!0),
                  tooltip: O(`#CreatorHome_EventLink_Clear_ttip`),
                }),
            ],
          }),
          (0, W.jsxs)(`div`, {
            className: V,
            children: [
              (0, W.jsx)($, {
                label: O(`#Button_Edit`),
                icon: (0, W.jsx)(ee, {}),
                href: l(r, null, c.k_eCommunityEdit, `absolute`),
              }),
              (0, W.jsx)($, {
                label: O(`#Button_Preview`),
                icon: (0, W.jsx)(y, {}),
                href: X(r),
              }),
              (0, W.jsx)($, {
                label: O(`#Button_Clone`),
                icon: (0, W.jsx)(b, {}),
                href: Z(r),
              }),
              (0, W.jsx)(Q, { eventModel: r }),
              !S &&
                (0, W.jsx)($, {
                  label: O(`#Button_Delete`),
                  icon: (0, W.jsx)(E, {}),
                  onClick: () => o(!0),
                }),
            ],
          }),
        ],
      }),
    ],
  });
}
function J(e) {
  let {
      active: t,
      mutateAsync: n,
      onClose: r,
      strTitle: i,
      strDescription: a,
      strError: o,
    } = e,
    s = d();
  if (t)
    return s.bLoading
      ? (0, W.jsx)(w, {
          active: !0,
          children: (0, W.jsx)(f, { state: s, strDialogTitle: i }),
        })
      : (0, W.jsx)(w, {
          active: !0,
          children: (0, W.jsx)(_, {
            strTitle: i,
            strDescription: a,
            onCancel: () => r(!1),
            bOKDisabled: s.bLoading,
            onOK: async () => {
              s.fnSetLoading(!0);
              try {
                (await n()) ? r(!0) : s.fnSetElError(o);
              } catch {
                s.fnSetElError(o);
              }
            },
          }),
        });
}
function ae() {
  return n({
    mutationFn: async (e) => {
      let t =
          k.STORE_BASE_URL +
          `/curator/` +
          e.clanSteamID.GetAccountID() +
          `/admin/ajaxselectcreatorhome`,
        n = new FormData();
      return (
        n.append(`sessionid`, T()),
        n.append(`gid`, e.gid),
        (await M.default.post(t, n, { withCredentials: !0 }))?.data?.success ==
          1
      );
    },
  });
}
function Y() {
  return n({
    mutationFn: async (e) => {
      let t =
          k.STORE_BASE_URL +
          `/curator/` +
          e.clanSteamID.GetAccountID() +
          `/admin/ajaxdeletecreatorhomeevent`,
        n = new FormData();
      return (
        n.append(`sessionid`, T()),
        n.append(`gid`, e.gid),
        (await M.default.post(t, n, { withCredentials: !0 }))?.data?.success ==
          1
      );
    },
  });
}
function X(e) {
  return `${k.STORE_BASE_URL}curator/${e.clanSteamID.GetAccountID()}/?previewsale=${e.GID}`;
}
function Z(e) {
  return `${k.COMMUNITY_BASE_URL}gid/${e.clanSteamID.ConvertTo64BitString()}/partnerevents/clone/${e.GID}?redir=${window.location.href}`;
}
function Q(e) {
  let { eventModel: t } = e;
  return t.visibility_state == o.k_EEventStateUnpublished
    ? (0, W.jsx)($, {
        label: O(`#Button_Publish`),
        icon: (0, W.jsx)(D, {}),
        href: l(t, null, c.k_eCommunityPublish, `absolute`),
      })
    : null;
}
function $(e) {
  let { href: t, label: n, tooltip: r, icon: i, onClick: a } = e;
  te(t || a, `Must specify href or onClick`);
  let o = (0, W.jsxs)(W.Fragment, {
    children: [
      (0, W.jsx)(`div`, { className: ne, children: i }),
      n,
      r && (0, W.jsx)(v, { tooltip: r, small: !0 }),
    ],
  });
  return t
    ? (0, W.jsx)(`a`, { className: B, href: t, children: o })
    : (0, W.jsx)(`div`, { className: B, onClick: a, children: o });
}
export {
  J as ConfirmDialog,
  $ as CreatorHomeLinkButton,
  ie as EventsDashboardLink,
  Z as GetCloneURL,
  G as GetCreateCreatorHomeEventURL,
  X as GetCreatorHomePreviewURL,
  Q as PublishButton,
  U as a,
  N as c,
  re as default,
  P as i,
  H as l,
  I as n,
  z as o,
  F as r,
  L as s,
  V as t,
  R as u,
  Y as useDeleteCreatorHomeMutation,
  K as useDraftAndHiddenCreatorHomeEvents,
};
