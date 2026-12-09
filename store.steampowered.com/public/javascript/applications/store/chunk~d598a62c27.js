/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { Gy as e, Wy as t, Yy as n } from "./main.js";
function r() {
  return e(n) === `desktop`;
}
function i() {
  (r() && t(n), `location` in window && location.reload());
}
export { i as n, r as t };
