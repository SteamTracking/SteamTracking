/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { ot as e } from "./chunk~01cfc309bf.js";
import "./chunk~d382bdf2cf.js";
import { n as t, t as n } from "./chunk~73f829e6f9.js";
import {
  Cy as r,
  Dy as i,
  Mx as a,
  Qy as o,
  Y as s,
  Z as c,
  dt as l,
} from "./main.js";
function u() {
  let t = r(),
    n = i();
  return e(d(t, n));
}
function d(e, r) {
  return {
    queryKey: [`GetFriendsList`, r],
    queryFn: async () => {
      let r = a.Init(n),
        i = await t.GetFriendsList(e, r),
        s = [];
      for (let e of i.Body().friendslist()?.friends() ?? []) {
        let t = e.ulfriendid();
        t &&
          (e.efriendrelationship() == 3 || e.efriendrelationship() == 6) &&
          new o(t).BIsIndividualAccount() &&
          s.push(t);
      }
      return s;
    },
  };
}
function f() {
  let s = r(),
    c = i();
  return e({
    queryKey: [`GetIgnoredAccounts`, c],
    queryFn: async () => {
      let e = a.Init(n);
      return (await t.GetFriendsList(s, e))
        .Body()
        .friendslist()
        ?.friends()
        ?.filter((e) => {
          let t = new o(e.ulfriendid());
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
      let t = a.Init(c);
      return (await l.GetNicknameList(e, t)).Body().toObject();
    },
  };
}
function m(t = {}) {
  let n = r(),
    a = i();
  return e({ ...p(n, a), ...t, select: (e) => h(e.nicknames) });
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
  let n = a.Init(s);
  n.Body().set_appid(t);
  let r = await l.GetFriendsGameplayInfo(e, n);
  return (
    r.BSuccess() ||
      console.warn(`Failed to get gameplay info: ${r.GetEResult()}`),
    r.Body().toObject()
  );
}
function _(t, n = {}) {
  let a = r(),
    o = i();
  return e({
    queryKey: [`GameplayInfo_${o}_${t}`],
    queryFn: async () => await g(a, t),
    ...n,
  });
}
export { f as i, u as n, _ as r, m as t };
