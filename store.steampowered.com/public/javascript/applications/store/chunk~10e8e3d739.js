/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { Yu as e } from "./main.js";
function t(t) {
  if (!e(`BrowserView.RegisterForMessageFromParent`))
    return { unregister: () => {} };
  let r = n(),
    i = (e, n) => t(e, n);
  return (r.add(i), { unregister: () => r.delete(i) });
}
function n() {
  let e = window.g_BrowserViewMessageListeners;
  if (e) return e;
  let t = new Set();
  return (
    SteamClient.BrowserView.RegisterForMessageFromParent((e, n) => {
      t.forEach((t) => {
        try {
          t(e, n);
        } catch (e) {
          console.error(e);
        }
      });
    }),
    (window.g_BrowserViewMessageListeners = t),
    t
  );
}
export { t };
