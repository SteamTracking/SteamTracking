/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { ot as e } from "./chunk~01cfc309bf.js";
import "./chunk~d382bdf2cf.js";
import { n as t, t as n } from "./chunk~73f829e6f9.js";
import {
  Ey as r,
  Qy as i,
  Sy as a,
  Y as o,
  Z as s,
  dt as c,
  kx as l,
} from "./main.js";
function u() {
  let t = a(),
    n = r();
  return e(d(t, n));
}
function d(e, r) {
  return {
    queryKey: [`GetFriendsList`, r],
    queryFn: async () => {
      let r = l.Init(n),
        a = await t.GetFriendsList(e, r),
        o = [];
      for (let e of a.Body().friendslist()?.friends() ?? []) {
        let t = e.ulfriendid();
        t &&
          (e.efriendrelationship() == 3 || e.efriendrelationship() == 6) &&
          new i(t).BIsIndividualAccount() &&
          o.push(t);
      }
      return o;
    },
  };
}
function f() {
  let o = a(),
    s = r();
  return e({
    queryKey: [`GetIgnoredAccounts`, s],
    queryFn: async () => {
      let e = l.Init(n);
      return (await t.GetFriendsList(o, e))
        .Body()
        .friendslist()
        ?.friends()
        ?.filter((e) => {
          let t = new i(e.ulfriendid());
          return (
            (e.efriendrelationship() == 5 || e.efriendrelationship() == 6) &&
            t.BIsIndividualAccount()
          );
        })
        .map((e) => e.ulfriendid());
    },
  });
}
function p(e, t) {
  return {
    queryKey: [`GetFriendNicknameList`, t],
    queryFn: async () => {
      let t = l.Init(s);
      return (await c.GetNicknameList(e, t)).Body().toObject();
    },
  };
}
function m(t = {}) {
  let n = a(),
    i = r();
  return e({ ...p(n, i), ...t, select: (e) => h(e.nicknames) });
}
function h(e) {
  let t = new Map();
  for (let n of e ?? [])
    n.accountid !== void 0 &&
      n.nickname !== void 0 &&
      t.set(n.accountid, n.nickname);
  return t;
}
async function g(e, t) {
  let n = l.Init(o);
  n.Body().set_appid(t);
  let r = await c.GetFriendsGameplayInfo(e, n);
  return (
    r.BSuccess() ||
      console.warn(`Failed to get gameplay info: ${r.GetEResult()}`),
    r.Body().toObject()
  );
}
function _(t, n = {}) {
  let i = a(),
    o = r();
  return e({
    queryKey: [`GameplayInfo_${o}_${t}`],
    queryFn: async () => await g(i, t),
    ...n,
  });
}
export { f as i, u as n, _ as r, m as t };
