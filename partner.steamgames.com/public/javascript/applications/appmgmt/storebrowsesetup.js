/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { At as e, cn as t, it as n, rt as r } from "./chunk~de7f2df91c.js";
import { t as i } from "./chunk~0a99e05c44.js";
import { r as a, t as o } from "./chunk~70c16cc80c.js";
import { t as s } from "./chunk~3ee5188744.js";
var c = t(e());
function l(e) {
  let [t, n] = (0, c.useState)(!1),
    [a] = (0, c.useState)(() => d()),
    o = (0, c.useMemo)(
      () => ({ country: r.COUNTRY, language: r.LANGUAGE, bUsePartnerAPI: !0 }),
      [],
    );
  return (
    (0, c.useEffect)(() => (n(!0), f(a)), [a]),
    t
      ? (0, c.createElement)(i, {
          context: o,
          serviceTransportOverride: a.GetServiceTransport(),
          children: e.children,
        })
      : null
  );
}
function u(e) {
  let [t] = (0, c.useState)(() => d()),
    n = (0, c.useMemo)(
      () => ({
        country: r.COUNTRY,
        language: r.LANGUAGE,
        bUsePartnerAPI: !0,
        bIncludeUnpublished: e.bIncludeUnpublished,
      }),
      [e.bIncludeUnpublished],
    );
  return (0, c.createElement)(i, {
    context: n,
    serviceTransportOverride: t.GetServiceTransport(),
    children: e.children,
  });
}
function d() {
  return o(new a(r.WEBAPI_BASE_URL));
}
function f(e) {
  return s.Initialize(e.GetServiceTransport(), n.is_partner_member);
}
export { u as n, l as t };
