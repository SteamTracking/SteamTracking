/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import { It as t, at as n, ot as r, ut as i } from "./chunk~01cfc309bf.js";
import {
  Dy as a,
  Oy as o,
  Py as s,
  Sy as c,
  kx as l,
  ky as u,
  ox as d,
} from "./main.js";
var f = e(t()),
  p = `PlaytestInvites`;
function m() {
  let e = c();
  return r({
    queryKey: [p],
    queryFn: async () => {
      let t = l.Init(a),
        n = await s.GetInvites(e, t);
      if (n.GetEResult() != 1)
        throw Error(
          `Error from usePlaytestInvite: ${n.GetEResult()} ${n.GetErrorMessage()}`,
        );
      return n.Body()?.toObject().invites ?? [];
    },
  });
}
function h(e) {
  let t = c(),
    r = i();
  return n({
    mutationFn: async (n) => {
      let r = l.Init(u);
      (r.Body().add_invite_ids(e), r.Body().set_status(n.bAccept ? 3 : 2));
      let i = await s.UpdateInvites(t, r);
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
  let t = c();
  return r({
    queryKey: g(e),
    queryFn: async () => {
      if (d.logged_in) {
        let n = l.Init(o);
        e && n.Body().set_appid(e);
        let r = await s.GetUserStatus(t, n);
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
