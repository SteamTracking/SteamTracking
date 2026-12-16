/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import { It as t, dt as n } from "./chunk~01cfc309bf.js";
import "./chunk~8681f5c764.js";
import { t as r } from "./chunk~eefd71512b.js";
import { h as i, p as a } from "./chunk~0be5d7b286.js";
import {
  Cr as o,
  Eb as s,
  Er as c,
  Or as l,
  kr as u,
  nr as d,
  wl as f,
  wr as p,
  xr as m,
  yr as h,
} from "./main.js";
var g = e(t()),
  _ = `_1ZQxfdsiPgM-`,
  v = `NpcSqQhn8sA-`,
  y = `i0pjDy4li-A-`,
  b = `fwAY6BoxoKI-`,
  x = `d-SkXlSVK18-`,
  S = n(),
  C = (e) => {
    let { clanSteamID: t, fnImageSelectCallBack: n } = e,
      [v, y] = (0, g.useState)(``),
      b = i(e.clanSteamID.GetAccountID()),
      x = () => e.closeModal && e.closeModal(),
      C = a.GetFilteredClanImages(t, v),
      T = (e) => {
        (n(e), x());
      };
    return (0, S.jsx)(f, {
      children: (0, S.jsx)(d, {
        onEscKeypress: x,
        children: (0, S.jsxs)(c, {
          children: [
            (0, S.jsx)(u, { children: s(`#ClanImageChooser_Title`) }),
            (0, S.jsx)(m, {
              children: (0, S.jsxs)(o, {
                children: [
                  (0, S.jsx)(`p`, { children: s(`#ClanImageChooser_Desc`) }),
                  (0, S.jsx)(h, {
                    placeholder: s(`#ClanImageChooser_Search`),
                    value: v,
                    onChange: (e) => y(e.currentTarget.value),
                  }),
                  (0, S.jsx)(`div`, {
                    className: _,
                    children: b
                      ? (0, S.jsx)(r, { size: `medium`, string: s(`#Loading`) })
                      : C.length > 0
                        ? C.map((e) =>
                            (0, S.jsx)(
                              w,
                              {
                                clanImage: e,
                                searchStringHilight: v,
                                fnImageClick: T,
                              },
                              `ci` + e.image_hash,
                            ),
                          )
                        : v.trim().length == 0
                          ? (0, S.jsx)(`div`, {
                              children: s(`#ClanImageChooser_None`),
                            })
                          : (0, S.jsx)(`div`, {
                              children: s(
                                `#EventCalendar_GameSearch_NoneFound`,
                              ),
                            }),
                  }),
                ],
              }),
            }),
            (0, S.jsx)(l, {
              children: (0, S.jsx)(p, {
                onClick: x,
                children: s(`#Button_Cancel`),
              }),
            }),
          ],
        }),
      }),
    });
  },
  w = (e) => {
    let { clanImage: t, searchStringHilight: n, fnImageClick: r } = e,
      i = t.file_name ? t.file_name : ``,
      a = T(n, i, String(t.imageid), v);
    return (0, S.jsxs)(`div`, {
      className: y,
      children: [
        (0, S.jsx)(`div`, {
          className: b,
          style: { backgroundImage: `url( '${t.thumb_url}' )` },
          onDoubleClick: () => r(t),
        }),
        (0, S.jsx)(`div`, { className: x, title: i, children: a }),
      ],
    });
  };
function T(e, t, n, r) {
  let i = [];
  if (e.length > 0) {
    let a = t.toLocaleLowerCase();
    for (let o = 0; o < t.length;) {
      let s = a.indexOf(e, o);
      if (s < 0) {
        i.push(
          (0, S.jsx)(`span`, { children: t.substring(o) }, n + `_` + String(o)),
        );
        break;
      }
      (o < s &&
        i.push(
          (0, S.jsx)(
            `span`,
            { children: t.substring(o, s) },
            n + `_` + String(o),
          ),
        ),
        i.push(
          (0, S.jsx)(
            `span`,
            { className: r, children: t.substr(s, e.length) },
            n + `_` + String(o),
          ),
        ),
        (o = s + e.length));
    }
  } else i.push((0, S.jsx)(`span`, { children: t }, n + `_null`));
  return i;
}
export { T as n, C as t };
