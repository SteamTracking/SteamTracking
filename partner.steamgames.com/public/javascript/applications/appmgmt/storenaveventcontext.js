/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { At as e, W as t, cn as n, vt as r } from "./chunk~de7f2df91c.js";
import { t as i } from "./chunk~f23141dfba.js";
var a = n(e(), 1),
  o = r(),
  s = a.createContext({});
a.createContext(void 0);
function c(e) {
  let { children: t, ...n } = e,
    r = l(),
    i = a.useMemo(
      () => ({ ...r, ...n }),
      [
        r,
        n.domain,
        n.controller,
        n.method,
        n.submethod,
        n.feature,
        n.depth,
        n.curator_clanid,
      ],
    );
  return (0, o.jsx)(s.Provider, { value: i, children: t });
}
function l() {
  return a.useContext(s);
}
function u(e, t) {
  return d(l(), e, t);
}
function d(e, n, r) {
  return {
    ...e,
    feature: n || e.feature,
    depth: r || e.depth,
    countrycode: t.COUNTRY,
    is_client: t.IN_CLIENT,
  };
}
function f(e, t, n) {
  let r = l();
  return a.useMemo(() => e && m(r, e, t, n), [e, r, t, n]);
}
function p(e, t) {
  let n = l();
  return a.useMemo(
    () => i.GetSNRLinkParam({ ...n, feature: e || n.feature }, t),
    [n, e, t],
  );
}
function m(e, t, n, r) {
  let a = i.GetSNRLinkParam({ ...e, feature: n || e.feature }, r),
    o = i.GetCuratorClanIDParam(e);
  return i.AddNavParamToURL(t, a, o);
}
export { f as a, u as i, c as n, p as o, l as r, m as t };
