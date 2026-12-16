/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import { It as t, at as n, ot as r, ut as i } from "./chunk~01cfc309bf.js";
import {
  $y as a,
  Jx as o,
  Jy as s,
  Ky as c,
  Tx as l,
  Vy as u,
  qy as d,
} from "./main.js";
var f = e(t()),
  p = `PlaytestInvites`;
function m() {
  let e = u();
  return r({
    queryKey: [p],
    queryFn: async () => {
      let t = o.Init(c),
        n = await a.GetInvites(e, t);
      if (n.GetEResult() != 1)
        throw Error(
          `Error from usePlaytestInvite: ${n.GetEResult()} ${n.GetErrorMessage()}`,
        );
      return n.Body()?.toObject().invites ?? [];
    },
  });
}
function h(e) {
  let t = u(),
    r = i();
  return n({
    mutationFn: async (n) => {
      let r = o.Init(s);
      (r.Body().add_invite_ids(e), r.Body().set_status(n.bAccept ? 3 : 2));
      let i = await a.UpdateInvites(t, r);
      if (i.GetEResult() != 1)
        throw {
          result: i.GetEResult(),
          message: `Error from UpdatePlaytestInvite: ${i.GetErrorMessage()} ( ${i.GetEResult()} )`,
        };
    },
    onSuccess: (t, n) => {
      r.setQueryData([p], (t) =>
        t.map((t) =>
          t.invite_id === e ? { ...t, status: n.bAccept ? 3 : 2 } : t,
        ),
      );
    },
    onError: () => {
      r.invalidateQueries({ queryKey: [p] });
    },
  });
}
function g(e) {
  return [`PlaytestUserStatus`, e];
}
function _(e) {
  let t = u();
  return r({
    queryKey: g(e),
    queryFn: async () => {
      if (l.logged_in) {
        let n = o.Init(d);
        e && n.Body().set_appid(e);
        let r = await a.GetUserStatus(t, n);
        if (r.GetEResult() != 1)
          throw Error(
            `Error from usePlaytestUserStatus: ${r.GetEResult()} ${r.GetErrorMessage()}`,
          );
        return r.Body()?.toObject().results ?? [];
      }
      return [];
    },
    staleTime: 6e5,
  });
}
function v() {
  let e = i();
  return f.useCallback(
    (t, n) => {
      e.setQueryData(g(t), n);
    },
    [e],
  );
}
export { v as i, _ as n, h as r, m as t };
