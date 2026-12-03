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
  Ln as m,
  Mo as h,
  NS as g,
  Qy as _,
  Rc as v,
  Sr as y,
  Wl as b,
  Ys as x,
  Zr as S,
  _c as C,
  bn as w,
  dx as T,
  es as E,
  fS as D,
  kr as O,
  pr as k,
  sb as A,
  xx as j,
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
    r = b(() => new _(t, j.EUNIVERSE, 7, 0)),
    { bIsFetching: i, rgEventModels: a, fnRefetch: o } = U(r),
    s = `${j.COMMUNITY_BASE_URL}gid/${r.ConvertTo64BitString()}/partnerevents/create?type=creatorhome`,
    u = () => window.location.assign(s),
    d = () => window.location.assign(s + `sale`),
    { creatorHome: f, isFetching: p, refetch: m } = l(t),
    h = f?.GetLinkedEventGID(),
    g = h && a?.some((e) => h == e.GID),
    v = i || p,
    x = () => {
      (o(), m());
    },
    C = M.useMemo(
      () => [...(a ?? [])].sort((e, t) => t.startTime - e.startTime),
      [a],
    ),
    w = C.filter((e) => h && h == e.GID),
    T = C.filter((e) => !h || h != e.GID);
  return (0, V.jsxs)(V.Fragment, {
    children: [
      (0, V.jsx)(S, {
        toolTipContent: A(`#CreatorHome_EventLink_Create_ttip`),
        style: { width: `25%` },
        children: (0, V.jsx)(y, {
          onClick: u,
          children: A(`#CreatorHome_EventLink_Create`),
        }),
      }),
      n &&
        g &&
        (0, V.jsx)(S, {
          toolTipContent: A(`#CreatorHome_EventLink_CreateSale_ttip`),
          style: { width: `25%` },
          children: (0, V.jsx)(k, {
            onClick: d,
            children: `(VO) ` + A(`#CreatorHome_EventLink_CreateSale`),
          }),
        }),
      (0, V.jsx)(`h4`, { children: A(`#CreatorHome_EventLink_Title`) }),
      (0, V.jsx)(`p`, { children: A(`#CreatorHome_EventLink_Desc`) }),
      (0, V.jsx)(`br`, {}),
      (0, V.jsxs)(`div`, {
        className: P,
        children: [
          !g &&
            (0, V.jsxs)(V.Fragment, {
              children: [
                (0, V.jsx)(`h5`, {
                  children: A(`#CreatorHome_EventLink_ActiveListTitle`),
                }),
                (0, V.jsx)(`p`, {
                  children: A(`#CreatorHome_EventLink_BasicActive`),
                }),
              ],
            }),
          v && (0, V.jsx)(c, {}),
          !v &&
            (0, V.jsxs)(V.Fragment, {
              children: [
                w.length > 0 &&
                  (0, V.jsxs)(V.Fragment, {
                    children: [
                      (0, V.jsx)(`h5`, {
                        children: A(`#CreatorHome_EventLink_ActiveListTitle`),
                      }),
                      (0, V.jsx)(`div`, {
                        className: `hDuFdbr41vs-`,
                        children: w.map((e) =>
                          (0, V.jsx)(
                            W,
                            {
                              creatorHome: f,
                              clanSteamID: r,
                              eventModel: e,
                              refetch: x,
                            },
                            e.GID,
                          ),
                        ),
                      }),
                    ],
                  }),
                T.length > 0 &&
                  (0, V.jsxs)(V.Fragment, {
                    children: [
                      (0, V.jsx)(`h5`, {
                        children: A(`#CreatorHome_EventLink_InactiveListTitle`),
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
                              refetch: x,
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
          j.STORE_BASE_URL +
          `/curator/` +
          e.GetAccountID() +
          `/admin/ajaxgetcreatorhomeevents`,
        n = { l: j.LANGUAGE },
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
    _ = n?.GetLinkedEventGID(),
    y = _ && _ == r.GID,
    b = !y && r.BIsVisibleEvent(),
    S = `${j.COMMUNITY_BASE_URL}gid/${t.ConvertTo64BitString()}/partnerevents/clone/${r.GID}?redir=${window.location.href}`;
  return (0, V.jsxs)(V.Fragment, {
    children: [
      (0, V.jsx)(G, {
        active: a,
        mutateAsync: () => c.mutateAsync({ clanSteamID: t, gid: r.GID }),
        onClose: (e) => {
          (s(!1), e && i());
        },
        strTitle: A(`#Button_Delete`),
        strDescription: A(`#CreatorHome_EventLink_Delete_Dialog_Desc`),
        strError: A(`#CreatorHome_EventLink_Delete_Dialog_Error`),
      }),
      (0, V.jsx)(G, {
        active: l,
        mutateAsync: () => m.mutateAsync({ clanSteamID: t, gid: r.GID }),
        onClose: (e) => {
          (u(!1), e && i());
        },
        strTitle: A(`#CreatorHome_EventLink_Select`),
        strDescription: A(`#CreatorHome_EventLink_Select_Dialog_Desc`),
        strError: A(`#CreatorHome_EventLink_Select_Dialog_Error`),
      }),
      (0, V.jsx)(G, {
        active: d,
        mutateAsync: () => m.mutateAsync({ clanSteamID: t, gid: `0` }),
        onClose: (e) => {
          (f(!1), e && i());
        },
        strTitle: A(`#CreatorHome_EventLink_Clear`),
        strDescription: A(`#CreatorHome_EventLink_Clear_Dialog_Desc`),
        strError: A(`#CreatorHome_EventLink_Clear_Dialog_Error`),
      }),
      (0, V.jsxs)(`div`, {
        className: v(F, y && `rh4o7L-VRbU-`),
        children: [
          (0, V.jsxs)(`div`, {
            className: L,
            children: [
              (0, V.jsx)(`span`, {
                className: I,
                children: r.GetNameWithFallback(g(j.LANGUAGE)),
              }),
              !r.BIsVisibleEvent() &&
                (0, V.jsxs)(`span`, {
                  className: `_-4utxQA1wCE-`,
                  children: [
                    (0, V.jsx)(`span`, {
                      children: A(`#CreatorHome_EventLink_Unpublished`),
                    }),
                    (0, V.jsx)(O, {
                      tooltip: A(`#CreatorHome_EventLink_Unpublished_ttip`),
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
                      children: A(
                        `#CreatorHome_EventLink_PublishedAndNotSelected`,
                      ),
                    }),
                    (0, V.jsx)(O, {
                      tooltip: A(
                        `#CreatorHome_EventLink_PublishedAndNotSelected_ttip`,
                      ),
                      small: !0,
                    }),
                  ],
                }),
              b
                ? (0, V.jsx)(J, {
                    eventModel: r,
                    label: A(`#CreatorHome_EventLink_Select`),
                    icon: (0, V.jsx)(x, {}),
                    onClick: () => u(!0),
                    tooltip: A(`#CreatorHome_EventLink_Select_ttip`),
                  })
                : !y &&
                  (0, V.jsxs)(`div`, {
                    className: `_5nnQGBHwxWw-`,
                    children: [
                      A(`#CreatorHome_EventLink_MustPublish`),
                      (0, V.jsx)(O, {
                        tooltip: A(`#CreatorHome_EventLink_MustPublish_ttip`),
                        small: !0,
                      }),
                    ],
                  }),
              y &&
                (0, V.jsx)(J, {
                  eventModel: r,
                  label: A(`#CreatorHome_EventLink_Clear`),
                  icon: (0, V.jsx)(x, { filled: !0 }),
                  onClick: () => f(!0),
                  tooltip: A(`#CreatorHome_EventLink_Clear_ttip`),
                }),
            ],
          }),
          (0, V.jsxs)(`div`, {
            className: z,
            children: [
              (0, V.jsx)(J, {
                eventModel: r,
                label: A(`#Button_Edit`),
                icon: (0, V.jsx)(h, {}),
                route: o.k_eCommunityEdit,
              }),
              (0, V.jsx)(J, {
                eventModel: r,
                label: A(`#Button_Preview`),
                icon: (0, V.jsx)(p, {}),
                route: o.k_eCommunityPreviewSale,
              }),
              (0, V.jsx)(J, {
                eventModel: r,
                label: A(`#Button_Clone`),
                icon: (0, V.jsx)(E, {}),
                onClick: () => window.location.assign(S),
              }),
              !y &&
                (0, V.jsx)(J, {
                  eventModel: r,
                  label: A(`#Button_Delete`),
                  icon: (0, V.jsx)(C, {}),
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
      ? (0, V.jsx)(w, {
          active: !0,
          children: (0, V.jsx)(d, { state: s, strDialogTitle: i }),
        })
      : (0, V.jsx)(w, {
          active: !0,
          children: (0, V.jsx)(m, {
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
          j.STORE_BASE_URL +
          `/curator/` +
          e.clanSteamID.GetAccountID() +
          `/admin/ajaxselectcreatorhome`,
        n = new FormData();
      return (
        n.append(`sessionid`, T()),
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
          j.STORE_BASE_URL +
          `/curator/` +
          e.clanSteamID.GetAccountID() +
          `/admin/ajaxdeletecreatorhomeevent`,
        n = new FormData();
      return (
        n.append(`sessionid`, T()),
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
  D(a || o, `Must specify route or onClick`);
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
      r && (0, V.jsx)(O, { tooltip: r, small: !0 }),
    ],
  });
}
export { H as default };
