/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import { It as t, dt as n } from "./chunk~01cfc309bf.js";
import "./chunk~8681f5c764.js";
import {
  Gc as r,
  Rn as i,
  Sx as a,
  Un as o,
  cb as s,
  g as c,
  wx as l,
} from "./main.js";
import { t as u } from "./chunk~237be05bcf.js";
var d = e(t()),
  f = n();
function p(e) {
  let t = u(),
    { showDiscoveryQueue: n } = c(0),
    p = d.useCallback(() => {
      l.logged_in
        ? n()
        : o(
            (0, f.jsx)(i, {
              onOK: () => {
                window.location.href = `${a.STORE_BASE_URL}login?redir=${encodeURIComponent(document.location.href)}`;
              },
              strOKButtonText: s(`#DiscoveryQueue_Error_Login_Title`),
              strDescription: s(`#DiscoveryQueue_Error_Login`),
              strTitle: s(`#DiscoveryQueue_Error_Login_Title`),
            }),
            window,
          );
    }, [n]);
  return t
    ? (0, f.jsx)(r, {
        children: (0, f.jsx)(`a`, {
          onClick: p,
          className: `experiment-button`,
          children: s(`#DiscoveryQueue_OpenWizard`),
        }),
      })
    : (0, f.jsx)(`div`, {
        className: `experiment-button-placeholder`,
        children: `\xA0`,
      });
}
export { p as default };
