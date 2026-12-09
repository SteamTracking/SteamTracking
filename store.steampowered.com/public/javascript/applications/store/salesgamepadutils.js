/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { A as e, C as t, g as n, h as r } from "./chunk~4eed35ad1f.js";
import { t as i } from "./chunk~4c13037b22.js";
import {
  Ib as a,
  Kc as o,
  Ku as s,
  Wv as c,
  el as l,
  ex as u,
  in as d,
  lS as f,
  od as p,
  ox as m,
} from "./main.js";
function h(e, t, n, c, u, d) {
  if (!n) return;
  if (!r(e.item_type)) {
    f(!1, `StoreItemWidgetSalePageAction: unexpected type: ` + e.item_type);
    return;
  }
  let p = o(`${i(e, c)}${u ? `?${u}` : ``}`, t);
  return {
    onClick: (e) => {
      let t = s(e) || window;
      d ? d(e) : p.startsWith(`steam://`) || (t.location.href = l(p));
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
function _(r) {
  let i = u(),
    { data: o } = c(i ? r : void 0),
    s = g(o),
    l = !!d(s),
    { bIsOwned: f } = t(e(s)),
    h = p(),
    { mutate: _ } = n(s, !l, h),
    v = !!f && o?.type != 10;
  return !i || !m.logged_in || !s || v
    ? {}
    : {
        onOptionsButton: () => _(),
        onOptionsActionDescription: a.Localize(
          l ? `#Sale_RemoveFromWishlist` : `#Sale_AddToWishlist`,
        ),
      };
}
export { _ as n, h as t };
