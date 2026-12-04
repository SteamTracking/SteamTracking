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
import { n as o, o as s } from "./chunk~673650a653.js";
import { t as c } from "./chunk~eefd71512b.js";
import { u as l } from "./chunk~7b4b9eb713.js";
import { n as u, t as d } from "./chunk~95ecbf576c.js";
import { r as f } from "./chunk~fc8a9e4879.js";
import {
  $a as p,
  $y as m,
  Ln as h,
  Mo as g,
  PS as _,
  Rc as v,
  Sr as y,
  Sx as b,
  Wl as x,
  Ys as S,
  Zr as C,
  _c as w,
  bn as T,
  cb as E,
  es as D,
  fx as O,
  kr as k,
  pS as A,
  pr as j,
} from "./main.js";
var M = e(t()),
  N = e(i()),
  P = `_4hPz4YeujBg-`,
  F = `p4so9IR0aGE-`,
  I = `xFTpIMdpqCY-`,
  L = `DIRIJGRo8us-`,
  R = `FqVVL--jZ-o-`,
  z = `yTvMODmO0CY-`,
  B = `s4rSfzcETAg-`,
  V = r();
function H(e) {
  let { clanAccountID: t, bCanCreateSale: n } = e,
    r = x(() => new m(t, b.EUNIVERSE, 7, 0)),
    { bIsFetching: i, rgEventModels: a, fnRefetch: o } = U(r),
    s = `${b.COMMUNITY_BASE_URL}gid/${r.ConvertTo64BitString()}/partnerevents/create?type=creatorhome`,
    u = () => window.location.assign(s),
    d = () => window.location.assign(s + `sale`),
    { creatorHome: f, isFetching: p, refetch: h } = l(t),
    g = f?.GetLinkedEventGID(),
    _ = g && a?.some((e) => g == e.GID),
    v = i || p,
    S = () => {
      (o(), h());
    },
    w = M.useMemo(
      () => [...(a ?? [])].sort((e, t) => t.startTime - e.startTime),
      [a],
    ),
    T = w.filter((e) => g && g == e.GID),
    D = w.filter((e) => !g || g != e.GID);
  return (0, V.jsxs)(V.Fragment, {
    children: [
      (0, V.jsx)(C, {
        toolTipContent: E(`#CreatorHome_EventLink_Create_ttip`),
        style: { width: `25%` },
        children: (0, V.jsx)(y, {
          onClick: u,
          children: E(`#CreatorHome_EventLink_Create`),
        }),
      }),
      n &&
        _ &&
        (0, V.jsx)(C, {
          toolTipContent: E(`#CreatorHome_EventLink_CreateSale_ttip`),
          style: { width: `25%` },
          children: (0, V.jsx)(j, {
            onClick: d,
            children: `(VO) ` + E(`#CreatorHome_EventLink_CreateSale`),
          }),
        }),
      (0, V.jsx)(`h4`, { children: E(`#CreatorHome_EventLink_Title`) }),
      (0, V.jsx)(`p`, { children: E(`#CreatorHome_EventLink_Desc`) }),
      (0, V.jsx)(`br`, {}),
      (0, V.jsxs)(`div`, {
        className: P,
        children: [
          !_ &&
            (0, V.jsxs)(V.Fragment, {
              children: [
                (0, V.jsx)(`h5`, {
                  children: E(`#CreatorHome_EventLink_ActiveListTitle`),
                }),
                (0, V.jsx)(`p`, {
                  children: E(`#CreatorHome_EventLink_BasicActive`),
                }),
              ],
            }),
          v && (0, V.jsx)(c, {}),
          !v &&
            (0, V.jsxs)(V.Fragment, {
              children: [
                T.length > 0 &&
                  (0, V.jsxs)(V.Fragment, {
                    children: [
                      (0, V.jsx)(`h5`, {
                        children: E(`#CreatorHome_EventLink_ActiveListTitle`),
                      }),
                      (0, V.jsx)(`div`, {
                        className: `hDuFdbr41vs-`,
                        children: T.map((e) =>
                          (0, V.jsx)(
                            W,
                            {
                              creatorHome: f,
                              clanSteamID: r,
                              eventModel: e,
                              refetch: S,
                            },
                            e.GID,
                          ),
                        ),
                      }),
                    ],
                  }),
                D.length > 0 &&
                  (0, V.jsxs)(V.Fragment, {
                    children: [
                      (0, V.jsx)(`h5`, {
                        children: E(`#CreatorHome_EventLink_InactiveListTitle`),
                      }),
                      (0, V.jsx)(`div`, {
                        className: `hDuFdbr41vs-`,
                        children: D.map((e) =>
                          (0, V.jsx)(
                            W,
                            {
                              creatorHome: f,
                              clanSteamID: r,
                              eventModel: e,
                              refetch: S,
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
function U(e) {
  let {
    data: t,
    isFetching: n,
    refetch: r,
  } = a({
    queryKey: [`DraftAndHiddenPartnerEvents`, e.ConvertTo64BitString()],
    queryFn: async () => {
      let t =
          b.STORE_BASE_URL +
          `/curator/` +
          e.GetAccountID() +
          `/admin/ajaxgetcreatorhomeevents`,
        n = { l: b.LANGUAGE },
        r = await N.default.get(t, { params: n }).catch(() => void 0),
        i = [];
      return (
        i.push(
          ...r.data.creatorhome_event_gids.map((t) =>
            f.LoadHiddenPartnerEvent(e, t),
          ),
        ),
        await Promise.all(i)
      );
    },
  });
  return { bIsFetching: n, rgEventModels: t, fnRefetch: r };
}
function W(e) {
  let { clanSteamID: t, creatorHome: n, eventModel: r, refetch: i } = e,
    [a, s] = M.useState(!1),
    c = q(),
    [l, u] = M.useState(!1),
    [d, f] = M.useState(!1),
    m = K(),
    h = n?.GetLinkedEventGID(),
    y = h && h == r.GID,
    x = !y && r.BIsVisibleEvent(),
    C = `${b.COMMUNITY_BASE_URL}gid/${t.ConvertTo64BitString()}/partnerevents/clone/${r.GID}?redir=${window.location.href}`;
  return (0, V.jsxs)(V.Fragment, {
    children: [
      (0, V.jsx)(G, {
        active: a,
        mutateAsync: () => c.mutateAsync({ clanSteamID: t, gid: r.GID }),
        onClose: (e) => {
          (s(!1), e && i());
        },
        strTitle: E(`#Button_Delete`),
        strDescription: E(`#CreatorHome_EventLink_Delete_Dialog_Desc`),
        strError: E(`#CreatorHome_EventLink_Delete_Dialog_Error`),
      }),
      (0, V.jsx)(G, {
        active: l,
        mutateAsync: () => m.mutateAsync({ clanSteamID: t, gid: r.GID }),
        onClose: (e) => {
          (u(!1), e && i());
        },
        strTitle: E(`#CreatorHome_EventLink_Select`),
        strDescription: E(`#CreatorHome_EventLink_Select_Dialog_Desc`),
        strError: E(`#CreatorHome_EventLink_Select_Dialog_Error`),
      }),
      (0, V.jsx)(G, {
        active: d,
        mutateAsync: () => m.mutateAsync({ clanSteamID: t, gid: `0` }),
        onClose: (e) => {
          (f(!1), e && i());
        },
        strTitle: E(`#CreatorHome_EventLink_Clear`),
        strDescription: E(`#CreatorHome_EventLink_Clear_Dialog_Desc`),
        strError: E(`#CreatorHome_EventLink_Clear_Dialog_Error`),
      }),
      (0, V.jsxs)(`div`, {
        className: v(F, y && `rh4o7L-VRbU-`),
        children: [
          (0, V.jsxs)(`div`, {
            className: L,
            children: [
              (0, V.jsx)(`span`, {
                className: I,
                children: r.GetNameWithFallback(_(b.LANGUAGE)),
              }),
              !r.BIsVisibleEvent() &&
                (0, V.jsxs)(`span`, {
                  className: `_-4utxQA1wCE-`,
                  children: [
                    (0, V.jsx)(`span`, {
                      children: E(`#CreatorHome_EventLink_Unpublished`),
                    }),
                    (0, V.jsx)(k, {
                      tooltip: E(`#CreatorHome_EventLink_Unpublished_ttip`),
                      small: !0,
                    }),
                  ],
                }),
              r.BIsVisibleEvent() &&
                !y &&
                (0, V.jsxs)(`span`, {
                  className: `MWHiEZVKTsA-`,
                  children: [
                    (0, V.jsx)(`span`, {
                      children: E(
                        `#CreatorHome_EventLink_PublishedAndNotSelected`,
                      ),
                    }),
                    (0, V.jsx)(k, {
                      tooltip: E(
                        `#CreatorHome_EventLink_PublishedAndNotSelected_ttip`,
                      ),
                      small: !0,
                    }),
                  ],
                }),
              x
                ? (0, V.jsx)(J, {
                    eventModel: r,
                    label: E(`#CreatorHome_EventLink_Select`),
                    icon: (0, V.jsx)(S, {}),
                    onClick: () => u(!0),
                    tooltip: E(`#CreatorHome_EventLink_Select_ttip`),
                  })
                : !y &&
                  (0, V.jsxs)(`div`, {
                    className: `_5nnQGBHwxWw-`,
                    children: [
                      E(`#CreatorHome_EventLink_MustPublish`),
                      (0, V.jsx)(k, {
                        tooltip: E(`#CreatorHome_EventLink_MustPublish_ttip`),
                        small: !0,
                      }),
                    ],
                  }),
              y &&
                (0, V.jsx)(J, {
                  eventModel: r,
                  label: E(`#CreatorHome_EventLink_Clear`),
                  icon: (0, V.jsx)(S, { filled: !0 }),
                  onClick: () => f(!0),
                  tooltip: E(`#CreatorHome_EventLink_Clear_ttip`),
                }),
            ],
          }),
          (0, V.jsxs)(`div`, {
            className: z,
            children: [
              (0, V.jsx)(J, {
                eventModel: r,
                label: E(`#Button_Edit`),
                icon: (0, V.jsx)(g, {}),
                route: o.k_eCommunityEdit,
              }),
              (0, V.jsx)(J, {
                eventModel: r,
                label: E(`#Button_Preview`),
                icon: (0, V.jsx)(p, {}),
                route: o.k_eCommunityPreviewSale,
              }),
              (0, V.jsx)(J, {
                eventModel: r,
                label: E(`#Button_Clone`),
                icon: (0, V.jsx)(D, {}),
                onClick: () => window.location.assign(C),
              }),
              !y &&
                (0, V.jsx)(J, {
                  eventModel: r,
                  label: E(`#Button_Delete`),
                  icon: (0, V.jsx)(w, {}),
                  onClick: () => s(!0),
                }),
            ],
          }),
        ],
      }),
    ],
  });
}
function G(e) {
  let {
      active: t,
      mutateAsync: n,
      onClose: r,
      strTitle: i,
      strDescription: a,
      strError: o,
    } = e,
    s = u();
  if (t)
    return s.bLoading
      ? (0, V.jsx)(T, {
          active: !0,
          children: (0, V.jsx)(d, { state: s, strDialogTitle: i }),
        })
      : (0, V.jsx)(T, {
          active: !0,
          children: (0, V.jsx)(h, {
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
function K() {
  return n({
    mutationFn: async (e) => {
      let t =
          b.STORE_BASE_URL +
          `/curator/` +
          e.clanSteamID.GetAccountID() +
          `/admin/ajaxselectcreatorhome`,
        n = new FormData();
      return (
        n.append(`sessionid`, O()),
        n.append(`gid`, e.gid),
        (await N.default.post(t, n, { withCredentials: !0 }))?.data?.success ==
          1
      );
    },
  });
}
function q() {
  return n({
    mutationFn: async (e) => {
      let t =
          b.STORE_BASE_URL +
          `/curator/` +
          e.clanSteamID.GetAccountID() +
          `/admin/ajaxdeletecreatorhomeevent`,
        n = new FormData();
      return (
        n.append(`sessionid`, O()),
        n.append(`gid`, e.gid),
        (await N.default.post(t, n, { withCredentials: !0 }))?.data?.success ==
          1
      );
    },
  });
}
function J(e) {
  let {
    eventModel: t,
    label: n,
    tooltip: r,
    icon: i,
    route: a,
    onClick: o,
  } = e;
  A(a || o, `Must specify route or onClick`);
  let c =
    o ||
    (() => {
      let e = a ? s(t, null, a, `absolute`) : void 0;
      window.location.assign(e);
    });
  return (0, V.jsxs)(`div`, {
    className: R,
    onClick: c,
    children: [
      (0, V.jsx)(`div`, { className: B, children: i }),
      n,
      r && (0, V.jsx)(k, { tooltip: r, small: !0 }),
    ],
  });
}
export { H as default };
