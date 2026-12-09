/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import { It as t, dt as n } from "./chunk~01cfc309bf.js";
import { X as r } from "./chunk~3135e25ddf.js";
import { o as i } from "./chunk~af36c62e9f.js";
import { t as a } from "./chunk~eefd71512b.js";
import { t as o } from "./chunk~0111fcd096.js";
import { v as s } from "./chunk~3720b337f3.js";
import { n as c } from "./chunk~379edc388d.js";
import { i as l } from "./chunk~fc8a9e4879.js";
import { AS as u, vx as d } from "./main.js";
import f from "./chunk~658231aff7.js";
var p = e(t()),
  m = n();
function h(e) {
  let { clanAccountID: t, gidEvent: n, bPreview: r } = e,
    { eventModel: s, bLoading: h } = l(t, n, !!r),
    _ = u(d.LANGUAGE),
    [v] = i(`livepreview`);
  return (
    v && (s = c(t, 36, `creatorhome_fake`, o())),
    g(t),
    p.useEffect(() => {
      if (!h && !s) {
        let e = new URL(window.location.href);
        (e.searchParams.set(`v1`, `1`), window.location.replace(e.toString()));
      }
    }, [h, s]),
    s
      ? (0, m.jsx)(f, {
          eventModel: s,
          promotionName: `creatorhome_${n}`,
          language: _,
        })
      : (0, m.jsx)(a, {})
  );
}
function g(e) {
  let t = r(),
    n = s(e, t?.jsondata.creator_home_header_image),
    i = t?.jsondata.creator_home_header_color;
  p.useEffect(() => {
    let e = document.querySelector(`.background_header_ctn`);
    if (!e || !n) return;
    let t = e.style.backgroundImage;
    e.style.backgroundImage = `url(${JSON.stringify(n)})`;
    let r = e.style.backgroundColor,
      a = e.classList.contains(`filled`);
    return (
      (e.style.backgroundColor = i ?? ``),
      e.classList.toggle(`filled`, !!i),
      () => {
        ((e.style.backgroundImage = t),
          (e.style.backgroundColor = r),
          e.classList.toggle(`filled`, a));
      }
    );
  }, [n, i]);
}
export { h as default };
