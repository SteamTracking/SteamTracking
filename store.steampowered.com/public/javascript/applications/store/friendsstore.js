/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { ot as e } from "./chunk~01cfc309bf.js";
import "./chunk~d382bdf2cf.js";
import { n as t, t as n } from "./chunk~73f829e6f9.js";
import {
  $y as r,
  Cy as i,
  Dy as a,
  Nx as o,
  Y as s,
  Z as c,
  dt as l,
} from "./main.js";
function u() {
  let t = i(),
    n = a();
  return e(d(t, n));
}
function d(e, i) {
  return {
    queryKey: [`GetFriendsList`, i],
    queryFn: async () => {
      let i = o.Init(n),
        a = await t.GetFriendsList(e, i),
        s = [];
      for (let e of a.Body().friendslist()?.friends() ?? []) {
        let t = e.ulfriendid();
        t &&
          (e.efriendrelationship() == 3 || e.efriendrelationship() == 6) &&
          new r(t).BIsIndividualAccount() &&
          s.push(t);
      }
      return s;
    },
  };
}
function f() {
  let s = i(),
    c = a();
  return e({
    queryKey: [`GetIgnoredAccounts`, c],
    queryFn: async () => {
      let e = o.Init(n);
      return (await t.GetFriendsList(s, e))
        .Body()
        .friendslist()
        ?.friends()
        ?.filter((e) => {
          let t = new r(e.ulfriendid());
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
      let t = o.Init(c);
      return (await l.GetNicknameList(e, t)).Body().toObject();
    },
  };
}
function m(t = {}) {
  let n = i(),
    r = a();
  return e({ ...p(n, r), ...t, select: (e) => h(e.nicknames) });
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
  let n = o.Init(s);
  n.Body().set_appid(t);
  let r = await l.GetFriendsGameplayInfo(e, n);
  return (
    r.BSuccess() ||
      console.warn(`Failed to get gameplay info: ${r.GetEResult()}`),
    r.Body().toObject()
  );
}
function _(t, n = {}) {
  let r = i(),
    o = a();
  return e({
    queryKey: [`GameplayInfo_${o}_${t}`],
    queryFn: async () => await g(r, t),
    ...n,
  });
}
export { f as i, u as n, _ as r, m as t };
