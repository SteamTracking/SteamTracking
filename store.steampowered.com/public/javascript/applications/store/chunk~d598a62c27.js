/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { Gy as e, Ky as t, Yy as n } from "./main.js";
function r() {
  return t(n) === `desktop`;
}
function i() {
  (r() && e(n), `location` in window && location.reload());
}
export { i as n, r as t };
