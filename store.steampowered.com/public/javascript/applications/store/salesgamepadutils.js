/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { A as e, C as t, g as n, h as r } from "./chunk~4eed35ad1f.js";
import { t as i } from "./chunk~4c13037b22.js";
import {
  OS as a,
  Td as o,
  Tx as s,
  _l as c,
  gn as l,
  ld as u,
  ll as d,
  ly as f,
  tx as p,
  yx as m,
} from "./main.js";
function h(e, t, n, o, s, l) {
  if (!n) return;
  if (!r(e.item_type)) {
    a(!1, `StoreItemWidgetSalePageAction: unexpected type: ` + e.item_type);
    return;
  }
  let f = d(`${i(e, o)}${s ? `?${s}` : ``}`, t);
  return {
    onClick: (e) => {
      let t = u(e) || window;
      l ? l(e) : f.startsWith(`steam://`) || (t.location.href = c(f));
    },
    onOKActionDescription: p.Localize(`#Sale_Gamepad_Action_Select`),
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
function _(r) {
  let i = m(),
    { data: a } = f(i ? r : void 0),
    c = g(a),
    u = !!l(c),
    { bIsOwned: d } = t(e(c)),
    h = o(),
    { mutate: _ } = n(c, !u, h),
    v = !!d && a?.type != 10;
  return !i || !s.logged_in || !c || v
    ? {}
    : {
        onOptionsButton: () => _(),
        onOptionsActionDescription: p.Localize(
          u ? `#Sale_RemoveFromWishlist` : `#Sale_AddToWishlist`,
        ),
      };
}
export { _ as n, h as t };
