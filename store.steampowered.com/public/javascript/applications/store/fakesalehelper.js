/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { S as e, m as t } from "./chunk~f57d770d64.js";
import { Qy as n, rx as r } from "./main.js";
function i(i, o, s, c) {
  let l = new e();
  return (
    (l.type = o),
    (l.clanSteamID = new n(i, r.EUNIVERSE, 7, 0)),
    (l.GID = `fakeevent_` + a++),
    (l.visibility_state = t.k_EEventStateUnlisted),
    (l.visibilityStartTime = c - 1),
    (l.jsondata.bSaleEnabled = !0),
    (l.jsondata.sale_vanity_id_valve_approved_for_sale_subpath = !0),
    (l.jsondata.sale_vanity_id = s),
    (l.jsondata.sale_header_offset = 0),
    (l.jsondata.sale_header_disable_top_margin = !1),
    l
  );
}
var a = 1234;
function o(e, t) {
  return {
    unique_id: a++,
    capsules: [],
    events: [],
    links: [],
    section_type: e,
    localized_label: [],
    default_label: t,
  };
}
export { i as n, o as t };
