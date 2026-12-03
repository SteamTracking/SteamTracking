/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { S as e, g as t, h as n, k as r } from "./chunk~4eed35ad1f.js";
import { t as i } from "./chunk~4c13037b22.js";
import {
  Jv as a,
  Yc as o,
  Yu as s,
  fS as c,
  in as l,
  ld as u,
  lx as d,
  rl as f,
  rx as p,
  zb as m,
} from "./main.js";
function h(e, t, r, a, l, u) {
  if (!r) return;
  if (!n(e.item_type)) {
    c(!1, `StoreItemWidgetSalePageAction: unexpected type: ` + e.item_type);
    return;
  }
  let d = o(`${i(e, a)}${l ? `?${l}` : ``}`, t);
  return {
    onClick: (e) => {
      let t = s(e) || window;
      u ? u(e) : d.startsWith(`steam://`) || (t.location.href = f(d));
    },
    onOKActionDescription: m.Localize(`#Sale_Gamepad_Action_Select`),
  };
}
function g(e) {
  if (e?.appid && e.item_type == 0)
    switch (e.type) {
      case 14:
        return;
      case 1:
      case 12:
        return e.related_items?.parent_appid || e.appid;
      default:
        return e.appid;
    }
}
function _(n) {
  let i = p(),
    { data: o } = a(i ? n : void 0),
    s = g(o),
    c = !!l(s),
    { bIsOwned: f } = e(r(s)),
    h = u(),
    { mutate: _ } = t(s, !c, h),
    v = !!f && o?.type != 10;
  return !i || !d.logged_in || !s || v
    ? {}
    : {
        onOptionsButton: () => _(),
        onOptionsActionDescription: m.Localize(
          c ? `#Sale_RemoveFromWishlist` : `#Sale_AddToWishlist`,
        ),
      };
}
export { _ as n, h as t };
