/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e, r as t } from "./chunk~f025431ab0.js";
import { It as n, dt as r } from "./chunk~01cfc309bf.js";
import { A as i } from "./chunk~4eed35ad1f.js";
import { t as a } from "./chunk~4c13037b22.js";
import { r as o } from "./chunk~2cd73352d8.js";
import { n as s, t as c } from "./chunk~cfd048ddd7.js";
import { n as l } from "./chunk~a7c5e71e12.js";
import { n as u, o as d } from "./chunk~fc8a9e4879.js";
import {
  Aa as f,
  Da as p,
  Ea as m,
  Fc as h,
  Gv as g,
  Kc as ee,
  Ma as te,
  Wv as ne,
  Zv as re,
  _t as _,
  cb as v,
  fb as y,
  fu as b,
  ja as x,
  oy as S,
  rb as C,
  rd as w,
  rx as T,
  sb as E,
  va as D,
  yb as O,
} from "./main.js";
import { t as k } from "./chunk~6eb508043a.js";
import { a as A } from "./chunk~4d7555c417.js";
var j = t({
    Separator: () => M,
    "Size-1": () => N,
    "Size-2": () => P,
    "Size-3": () => F,
    "Size-4": () => I,
    default: () => ie,
  }),
  M = `vNNhEahPBA0-`,
  N = `cG3Bl0aMLsI-`,
  P = `sTGfTmWlAtM-`,
  F = `SaUen44WwpY-`,
  I = `KZc7C2EnUyw-`,
  ie = {
    Separator: M,
    "Size-1": `cG3Bl0aMLsI-`,
    "Size-2": `sTGfTmWlAtM-`,
    "Size-3": `SaUen44WwpY-`,
    "Size-4": `KZc7C2EnUyw-`,
  },
  L = e(n(), 1),
  R = r();
function z(e) {
  let { orientation: t = `horizontal`, size: n = `1`, ...r } = e;
  return (0, R.jsx)(`div`, {
    role: `separator`,
    "aria-orientation": t,
    ...te({ ...r, size: n, className: M }, B),
  });
}
var B = [
    ...f,
    { prop: `size`, className: (e) => j[`Size-${e}`], responsive: !0 },
    { prop: `color`, cssProperty: (e) => [`--separator-color`, x(e)] },
  ],
  V = `vZHzprwxhsg-`,
  H = `CptO57fOS6U-`,
  U = `PBHL2qey-s8-`,
  W = { include_assets: !0, include_basic_info: !0 };
function G(e) {
  let { appid: t } = e,
    [n] = l(t, W),
    r = w(),
    i = n?.GetAssets();
  return !n || !t || !i
    ? null
    : (0, R.jsx)(`div`, {
        className: V,
        children: (0, R.jsx)(`div`, {
          className: H,
          children: (0, R.jsxs)(`a`, {
            href: ee(n.GetStorePageURL(), r),
            children: [
              (0, R.jsx)(`img`, { src: i.GetSmallCapsuleURL() }),
              (0, R.jsxs)(`div`, {
                className: U,
                children: [n.GetShortDescription(), ` `],
              }),
            ],
          }),
        }),
      });
}
var K = `XCSfP0iDbaQ-`,
  q = `wZYYf-C8qCk-`,
  J = `orYooiMnaz8-`;
function Y(e) {
  let { appid: t } = e,
    n = i(t),
    { data: r } = g(n);
  return r?.season_pass ? (0, R.jsx)(X, { season_pass: r.season_pass }) : null;
}
function X(e) {
  let { season_pass: t } = e,
    n = t?.milestones ?? [],
    r = S(n.map((e) => (e.shipped && e.appid ? { appid: e.appid } : void 0)));
  if (n.length == 0) return null;
  let i = n.every((e) => !!e.shipped);
  return (0, R.jsx)(_, {
    feature: `seasonpassproductpage`,
    children: (0, R.jsxs)(p, {
      marginTop: `5`,
      children: [
        (0, R.jsx)(o, {
          level: `2`,
          size: `2`,
          weight: `heavy`,
          contrast: `title`,
          marginBottom: `2`,
          children: E(`#SeasonPass_Header`),
        }),
        !i &&
          (0, R.jsxs)(R.Fragment, {
            children: [
              (0, R.jsx)(D, {
                as: `p`,
                size: `4`,
                contrast: `body`,
                marginBottom: `2`,
                children: v(`#SeasonPass_Incomplete_Desc`),
              }),
              (0, R.jsx)(D, {
                as: `p`,
                size: `4`,
                contrast: `body`,
                marginBottom: `2`,
                children: v(
                  `#SeasonPass_Incomplete_Desc2`,
                  (0, R.jsx)(c, {
                    href: `${T.STORE_BASE_URL}account/notificationsettings`,
                    contrast: `title`,
                  }),
                ),
              }),
            ],
          }),
        n
          .map((e, t) => ({ m: e, rtShipped: Q(e, r[t]) }))
          .sort((e, t) =>
            e.m.shipped && t.m.shipped
              ? e.rtShipped - t.rtShipped
              : e.m.shipped
                ? -1
                : t.m.shipped
                  ? 1
                  : Z(e.m) - Z(t.m),
          )
          .map(({ m: e }) =>
            (0, R.jsx)(
              ae,
              { baseGameAppID: t.appid, milestone: e },
              `ms_` + e.milestone_id,
            ),
          ),
      ],
    }),
  });
}
function Z(e) {
  let t = e.dates ?? [];
  return t[t.length - 1]?.rtime ?? 0;
}
function Q(e, t) {
  return t?.steam_release_date || e.rtime_complete || 0;
}
function ae(e) {
  let { milestone: t, baseGameAppID: n } = e,
    r = (t.milestone_desc?.length ?? 0) > 0;
  return (0, R.jsxs)(p, {
    className: K,
    marginBottom: `2`,
    children: [
      (0, R.jsxs)(m, {
        className: h(q, !!t.shipped && `W-wx69qVbdY-`),
        justify: `between`,
        align: `center`,
        padding: `3`,
        children: [
          (0, R.jsxs)(D, {
            size: `4`,
            weight: `medium`,
            color: t.shipped ? `lime-11` : void 0,
            contrast: `title`,
            children: [
              !!t.shipped && `✓`,
              `\xA0`,
              C.GetTokenWithFallback(t.title ?? []),
            ],
          }),
          (0, R.jsx)(se, { milestone: t }),
        ],
      }),
      r && (0, R.jsx)(oe, { milestone: t, baseGameAppID: n }),
    ],
  });
}
function oe(e) {
  let { milestone: t, baseGameAppID: n } = e,
    r = C.GetTokenWithFallback(t.milestone_desc ?? []),
    i = t.appid || t.coming_soon_appid;
  return (0, R.jsxs)(R.Fragment, {
    children: [
      i ? (0, R.jsx)(G, { appid: i }) : null,
      (0, R.jsx)(p, {
        padding: `4`,
        children: (0, R.jsxs)(D, {
          as: `div`,
          size: `4`,
          color: `greyneutral-12`,
          children: [
            (0, R.jsx)(A, { text: r }),
            !!t.shipped && (0, R.jsx)(le, { milestone: t, baseGameAppID: n }),
          ],
        }),
      }),
    ],
  });
}
function se(e) {
  let { milestone: t } = e;
  if (t.shipped) return (0, R.jsx)(ce, { milestone: t });
  let n = t.dates ?? [],
    r = n[0]?.rtime ?? 0,
    i = n.filter((e, t) => t == 0 || (e.rtime ?? 0) < r);
  return (0, R.jsx)(D, {
    as: `div`,
    size: `3`,
    weight: `light`,
    color: `greyneutral-12`,
    align: `end`,
    children: y(
      `#SeasonPass_Release_Date`,
      (0, R.jsx)(`br`, {}),
      [...i].reverse().map((e, t) => {
        let n = b(e.coming_soon_display_type, e.rtime ?? 0, void 0, !0);
        return (0, R.jsx)(
          `div`,
          { className: t + 1 < i.length ? J : void 0, children: n },
          `dd` + e.rtime + e.coming_soon_display_type,
        );
      }),
    ),
  });
}
function ce(e) {
  let { milestone: t } = e,
    n = i(t.appid),
    { data: r } = re(n),
    a = Q(t, r);
  return (0, R.jsx)(D, {
    as: `div`,
    size: `2`,
    weight: `light`,
    color: `lime-11`,
    align: `end`,
    children: y(`#SeasonPass_Released_Date`, (0, R.jsx)(`br`, {}), O(a)),
  });
}
function le(e) {
  let { milestone: t, baseGameAppID: n } = e;
  return (0, R.jsxs)(R.Fragment, {
    children: [
      (0, R.jsx)(z, { size: `4`, color: `greyneutral-4`, marginY: `3` }),
      (0, R.jsx)(`div`, {
        children: y(
          t.appid ? `#SeasonPass_DLC_Status` : `#SeasonPass_Event_Status`,
        ),
      }),
      (0, R.jsxs)(m, {
        gap: `2`,
        children: [
          !!t.appid && (0, R.jsx)($, { milestone: t }),
          !!t.event_gid && (0, R.jsx)(ue, { milestone: t, baseGameAppID: n }),
        ],
      }),
    ],
  });
}
function $(e) {
  let { milestone: t } = e,
    n = i(t.appid),
    { data: r } = ne(n);
  return (0, R.jsx)(c, {
    href: a(r) || `${T.STORE_BASE_URL}app/${t.appid}`,
    underline: `always`,
    contrast: `title`,
    children: E(`#SeasonPass_ShowStore`),
  });
}
function ue(e) {
  let { milestone: t, baseGameAppID: n } = e,
    [r, i] = (0, L.useState)(!1),
    a = d(t.event_gid ?? ``);
  return a
    ? (0, R.jsxs)(R.Fragment, {
        children: [
          (0, R.jsx)(s, {
            underline: `always`,
            contrast: `title`,
            onClick: (e) => {
              (e.preventDefault(), e.stopPropagation(), i(!0));
            },
            children: E(`#SeasonPass_ReadEvent`),
          }),
          !!r &&
            (0, R.jsx)(k, {
              appid: n,
              eventModel: a,
              announcementGID: a.AnnouncementGID,
              closeModal: () => i(!1),
              partnerEventStore: u,
              bShowOnlyInitialEvent: !0,
              showAppHeader: !0,
              trackingLocation: 3,
            }),
        ],
      })
    : (0, R.jsx)(c, {
        href: `${T.STORE_BASE_URL}news/app/${n}/view/${t.event_gid}`,
        underline: `always`,
        contrast: `title`,
        children: E(`#SeasonPass_ReadEvent`),
      });
}
export { Y as SeasonPassDisplayFromStoreBrowse, X as default };
