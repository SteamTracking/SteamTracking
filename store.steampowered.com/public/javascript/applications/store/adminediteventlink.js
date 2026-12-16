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
  Br as m,
  Dx as h,
  Eb as g,
  Go as _,
  Lx as v,
  Mn as y,
  Nr as b,
  OS as x,
  Qc as ee,
  YS as S,
  Yn as C,
  _b as w,
  ci as te,
  ho as T,
  hs as E,
  iu as D,
  jc as ne,
  lc as O,
  ls as k,
} from "./main.js";
var A = e(t()),
  j = e(i()),
  M = `_4hPz4YeujBg-`,
  N = `hDuFdbr41vs-`,
  P = `p4so9IR0aGE-`,
  re = `rh4o7L-VRbU-`,
  F = `xFTpIMdpqCY-`,
  ie = `_-4utxQA1wCE-`,
  I = `DIRIJGRo8us-`,
  L = `FqVVL--jZ-o-`,
  R = `yTvMODmO0CY-`,
  z = `XlyTHGOEoBM-`,
  B = `y6-aRjcfGiY-`,
  V = `s4rSfzcETAg-`,
  H = r();
function U(e) {
  let { clanAccountID: t } = e,
    n = D(() => new w(t, v.EUNIVERSE, 7, 0)),
    { bIsFetching: r, rgEventModels: i, fnRefetch: a } = K(n),
    o = () => window.location.assign(W(n, `creatorhome`)),
    { creatorHome: c, isFetching: l, refetch: d } = s(t),
    f = c?.GetLinkedEventGID(),
    p = f && i?.some((e) => f == e.GID),
    m = r || l,
    h = () => {
      (a(), d());
    },
    _ = A.useMemo(
      () => [...(i ?? [])].sort((e, t) => t.startTime - e.startTime),
      [i],
    ),
    y = _.filter((e) => f && f == e.GID),
    x = _.filter((e) => !f || f != e.GID);
  return (0, H.jsxs)(H.Fragment, {
    children: [
      (0, H.jsx)(te, {
        toolTipContent: g(`#CreatorHome_EventLink_Create_ttip`),
        style: { width: `25%` },
        children: (0, H.jsx)(b, {
          onClick: o,
          children: g(`#CreatorHome_EventLink_CreateLandingPage`),
        }),
      }),
      (0, H.jsx)(`h4`, { children: g(`#CreatorHome_EventLink_Title`) }),
      (0, H.jsx)(`p`, { children: g(`#CreatorHome_EventLink_Desc`) }),
      (0, H.jsx)(`br`, {}),
      (0, H.jsxs)(`div`, {
        className: M,
        children: [
          !p &&
            (0, H.jsxs)(H.Fragment, {
              children: [
                (0, H.jsx)(`h5`, {
                  children: g(`#CreatorHome_EventLink_ActiveListTitle`),
                }),
                (0, H.jsx)(`p`, {
                  children: g(`#CreatorHome_EventLink_BasicActive`),
                }),
              ],
            }),
          m && (0, H.jsx)(u, {}),
          !m &&
            (0, H.jsxs)(H.Fragment, {
              children: [
                y.length > 0 &&
                  (0, H.jsxs)(H.Fragment, {
                    children: [
                      (0, H.jsx)(`h5`, {
                        children: g(`#CreatorHome_EventLink_ActiveListTitle`),
                      }),
                      (0, H.jsx)(`div`, {
                        className: `hDuFdbr41vs-`,
                        children: y.map((e) =>
                          (0, H.jsx)(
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
                x.length > 0 &&
                  (0, H.jsxs)(H.Fragment, {
                    children: [
                      (0, H.jsx)(`h5`, {
                        children: g(`#CreatorHome_EventLink_InactiveListTitle`),
                      }),
                      (0, H.jsx)(`div`, {
                        className: `hDuFdbr41vs-`,
                        children: x.map((e) =>
                          (0, H.jsx)(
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
function W(e, t) {
  return `${v.COMMUNITY_BASE_URL}gid/${e.ConvertTo64BitString()}/partnerevents/create?type=${t}`;
}
function G(e) {
  let { clanSteamID: t } = e;
  return (0, H.jsx)(`p`, {
    children: (0, H.jsx)(`a`, {
      href: `${v.COMMUNITY_BASE_URL}gid/${t.ConvertTo64BitString()}/partnerevents`,
      children: g(`#RSSManager_EventDashBoard`),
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
          v.STORE_BASE_URL +
          `/curator/` +
          e.GetAccountID() +
          `/admin/ajaxgetcreatorhomeevents`,
        n = { l: v.LANGUAGE },
        r = await j.default.get(t, { params: n }).catch(() => void 0),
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
    [a, o] = A.useState(!1),
    s = Y(),
    [u, d] = A.useState(!1),
    [f, p] = A.useState(!1),
    h = ae(),
    y = n?.GetLinkedEventGID(),
    b = y && y == r.GID,
    x = !b && r.BIsVisibleEvent();
  return (0, H.jsxs)(H.Fragment, {
    children: [
      (0, H.jsx)(J, {
        active: a,
        mutateAsync: () => s.mutateAsync({ clanSteamID: t, gid: r.GID }),
        onClose: (e) => {
          (o(!1), e && i());
        },
        strTitle: g(`#Button_Delete`),
        strDescription: g(`#CreatorHome_EventLink_Delete_Dialog_Desc`),
        strError: g(`#CreatorHome_EventLink_Delete_Dialog_Error`),
      }),
      (0, H.jsx)(J, {
        active: u,
        mutateAsync: () => h.mutateAsync({ clanSteamID: t, gid: r.GID }),
        onClose: (e) => {
          (d(!1), e && i());
        },
        strTitle: g(`#CreatorHome_EventLink_Select`),
        strDescription: g(`#CreatorHome_EventLink_Select_Dialog_Desc`),
        strError: g(`#CreatorHome_EventLink_Select_Dialog_Error`),
      }),
      (0, H.jsx)(J, {
        active: f,
        mutateAsync: () => h.mutateAsync({ clanSteamID: t, gid: `0` }),
        onClose: (e) => {
          (p(!1), e && i());
        },
        strTitle: g(`#CreatorHome_EventLink_Clear`),
        strDescription: g(`#CreatorHome_EventLink_Clear_Dialog_Desc`),
        strError: g(`#CreatorHome_EventLink_Clear_Dialog_Error`),
      }),
      (0, H.jsxs)(`div`, {
        className: ee(P, b && `rh4o7L-VRbU-`),
        children: [
          (0, H.jsxs)(`div`, {
            className: I,
            children: [
              (0, H.jsx)(`span`, {
                className: F,
                children: r.GetNameWithFallback(S(v.LANGUAGE)),
              }),
              !r.BIsVisibleEvent() &&
                (0, H.jsxs)(`span`, {
                  className: `_-4utxQA1wCE-`,
                  children: [
                    (0, H.jsx)(`span`, {
                      children: g(`#CreatorHome_EventLink_Unpublished`),
                    }),
                    (0, H.jsx)(m, {
                      tooltip: g(`#CreatorHome_EventLink_Unpublished_ttip`),
                      small: !0,
                    }),
                  ],
                }),
              r.BIsVisibleEvent() &&
                !b &&
                (0, H.jsxs)(`span`, {
                  className: `MWHiEZVKTsA-`,
                  children: [
                    (0, H.jsx)(`span`, {
                      children: g(
                        `#CreatorHome_EventLink_PublishedAndNotSelected`,
                      ),
                    }),
                    (0, H.jsx)(m, {
                      tooltip: g(
                        `#CreatorHome_EventLink_PublishedAndNotSelected_ttip`,
                      ),
                      small: !0,
                    }),
                  ],
                }),
              x
                ? (0, H.jsx)($, {
                    label: g(`#CreatorHome_EventLink_Select`),
                    icon: (0, H.jsx)(O, {}),
                    onClick: () => d(!0),
                    tooltip: g(`#CreatorHome_EventLink_Select_ttip`),
                  })
                : !b &&
                  (0, H.jsxs)(`div`, {
                    className: `_5nnQGBHwxWw-`,
                    children: [
                      g(`#CreatorHome_EventLink_MustPublish`),
                      (0, H.jsx)(m, {
                        tooltip: g(`#CreatorHome_EventLink_MustPublish_ttip`),
                        small: !0,
                      }),
                    ],
                  }),
              b &&
                (0, H.jsx)($, {
                  label: g(`#CreatorHome_EventLink_Clear`),
                  icon: (0, H.jsx)(O, { filled: !0 }),
                  onClick: () => p(!0),
                  tooltip: g(`#CreatorHome_EventLink_Clear_ttip`),
                }),
            ],
          }),
          (0, H.jsxs)(`div`, {
            className: R,
            children: [
              (0, H.jsx)($, {
                label: g(`#Button_Edit`),
                icon: (0, H.jsx)(_, {}),
                href: l(r, null, c.k_eCommunityEdit, `absolute`),
              }),
              (0, H.jsx)($, {
                label: g(`#Button_Preview`),
                icon: (0, H.jsx)(T, {}),
                href: X(r),
              }),
              (0, H.jsx)($, {
                label: g(`#Button_Clone`),
                icon: (0, H.jsx)(E, {}),
                href: Z(r),
              }),
              (0, H.jsx)(Q, { eventModel: r }),
              !b &&
                (0, H.jsx)($, {
                  label: g(`#Button_Delete`),
                  icon: (0, H.jsx)(ne, {}),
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
      ? (0, H.jsx)(y, {
          active: !0,
          children: (0, H.jsx)(f, { state: s, strDialogTitle: i }),
        })
      : (0, H.jsx)(y, {
          active: !0,
          children: (0, H.jsx)(C, {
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
          v.STORE_BASE_URL +
          `/curator/` +
          e.clanSteamID.GetAccountID() +
          `/admin/ajaxselectcreatorhome`,
        n = new FormData();
      return (
        n.append(`sessionid`, h()),
        n.append(`gid`, e.gid),
        (await j.default.post(t, n, { withCredentials: !0 }))?.data?.success ==
          1
      );
    },
  });
}
function Y() {
  return n({
    mutationFn: async (e) => {
      let t =
          v.STORE_BASE_URL +
          `/curator/` +
          e.clanSteamID.GetAccountID() +
          `/admin/ajaxdeletecreatorhomeevent`,
        n = new FormData();
      return (
        n.append(`sessionid`, h()),
        n.append(`gid`, e.gid),
        (await j.default.post(t, n, { withCredentials: !0 }))?.data?.success ==
          1
      );
    },
  });
}
function X(e) {
  return `${v.STORE_BASE_URL}curator/${e.clanSteamID.GetAccountID()}/?previewsale=${e.GID}`;
}
function Z(e) {
  return `${v.COMMUNITY_BASE_URL}gid/${e.clanSteamID.ConvertTo64BitString()}/partnerevents/clone/${e.GID}?redir=${window.location.href}`;
}
function Q(e) {
  let { eventModel: t } = e;
  return t.visibility_state == o.k_EEventStateUnpublished
    ? (0, H.jsx)($, {
        label: g(`#Button_Publish`),
        icon: (0, H.jsx)(k, {}),
        href: l(t, null, c.k_eCommunityPublish, `absolute`),
      })
    : null;
}
function $(e) {
  let { href: t, label: n, tooltip: r, icon: i, onClick: a } = e;
  x(t || a, `Must specify href or onClick`);
  let o = (0, H.jsxs)(H.Fragment, {
    children: [
      (0, H.jsx)(`div`, { className: V, children: i }),
      n,
      r && (0, H.jsx)(m, { tooltip: r, small: !0 }),
    ],
  });
  return t
    ? (0, H.jsx)(`a`, { className: L, href: t, children: o })
    : (0, H.jsx)(`div`, { className: L, onClick: a, children: o });
}
export {
  J as ConfirmDialog,
  $ as CreatorHomeLinkButton,
  G as EventsDashboardLink,
  Z as GetCloneURL,
  W as GetCreateCreatorHomeEventURL,
  X as GetCreatorHomePreviewURL,
  Q as PublishButton,
  B as a,
  M as c,
  U as default,
  N as i,
  z as l,
  re as n,
  I as o,
  P as r,
  F as s,
  R as t,
  ie as u,
  Y as useDeleteCreatorHomeMutation,
  K as useDraftAndHiddenCreatorHomeEvents,
};
