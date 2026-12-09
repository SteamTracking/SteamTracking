/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { cn as e, rt as t } from "./chunk~de7f2df91c.js";
import { t as n } from "./chunk~ede3e357a2.js";
import { t as r } from "./chunk~f4e4ed5c17.js";
import { r as i, t as a } from "./chunk~70c16cc80c.js";
var o = class e {
  m_steamInterface;
  GetPromotionTransport() {
    return this.m_steamInterface;
  }
  static s_Singleton;
  static Get() {
    return ((e.s_Singleton ||= new e()), e.s_Singleton);
  }
  constructor() {
    this.m_steamInterface = a(new i(t.WEBAPI_BASE_URL));
  }
};
function s() {
  return o.Get().GetPromotionTransport().GetServiceTransport();
}
var c = e(r());
function l() {
  let e = n({
    queryKey: [`useValveAccounts`],
    queryFn: async () => {
      let e = `${t.PARTNER_BASE_URL}actions/ajaxgetadminusers`,
        n = await c.default.get(e);
      return n?.status == 200 && n.data?.success == 1
        ? n.data.admins
        : (console.error(`ValveAccounts:`, n?.status), []);
    },
  });
  return e.isLoading ? null : e.data;
}
function u(e) {
  return l()?.find((t) => t.id == e);
}
function d(e, t) {
  return e.getQueryData([`useValveAccounts`])?.find((e) => e.id === t);
}
export { s as a, o as i, u as n, l as r, d as t };
