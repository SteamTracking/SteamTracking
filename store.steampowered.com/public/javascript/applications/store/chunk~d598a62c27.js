/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { lb as e, mb as t, ub as n } from "./main.js";
function r() {
  return n(t) === `desktop`;
}
function i() {
  (r() && e(t), `location` in window && location.reload());
}
export { i as n, r as t };
