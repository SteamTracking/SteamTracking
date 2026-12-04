/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { S as e, g as t, h as n, k as r } from "./chunk~4eed35ad1f.js";
import { t as i } from "./chunk~4c13037b22.js";
import {
  Bb as a,
  Jv as o,
  Yc as s,
  Yu as c,
  in as l,
  ix as u,
  ld as d,
  pS as f,
  rl as p,
  ux as m,
} from "./main.js";
function h(e, t, r, o, l, u) {
  if (!r) return;
  if (!n(e.item_type)) {
    f(!1, `StoreItemWidgetSalePageAction: unexpected type: ` + e.item_type);
    return;
  }
  let d = s(`${i(e, o)}${l ? `?${l}` : ``}`, t);
  return {
    onClick: (e) => {
      let t = c(e) || window;
      u ? u(e) : d.startsWith(`steam://`) || (t.location.href = p(d));
    },
    onOKActionDescription: a.Localize(`#Sale_Gamepad_Action_Select`),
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
  let i = u(),
    { data: s } = o(i ? n : void 0),
    c = g(s),
    f = !!l(c),
    { bIsOwned: p } = e(r(c)),
    h = d(),
    { mutate: _ } = t(c, !f, h),
    v = !!p && s?.type != 10;
  return !i || !m.logged_in || !c || v
    ? {}
    : {
        onOptionsButton: () => _(),
        onOptionsActionDescription: a.Localize(
          f ? `#Sale_RemoveFromWishlist` : `#Sale_AddToWishlist`,
        ),
      };
}
export { _ as n, h as t };
