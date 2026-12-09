/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import { It as t, dt as n } from "./chunk~01cfc309bf.js";
import { eu as r, pl as i } from "./main.js";
var a = e(t(), 1),
  o = n();
function s(e) {
  let t = i(e, e.options);
  return (0, o.jsx)(`span`, { ref: t, style: { fontSize: 0 } });
}
var c = a.forwardRef(function (e, t) {
  let { onLeave: n, onEnter: a, options: s, ...c } = e,
    l = i(e, e.options),
    u = r(l, t);
  return (0, o.jsx)(`div`, { ref: u, ...c });
});
export { c as n, s as t };
