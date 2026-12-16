/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import { It as t, dt as n } from "./chunk~01cfc309bf.js";
import { d as r } from "./chunk~2f8c67b4de.js";
import {
  $s as i,
  Bs as a,
  Eb as o,
  Gs as s,
  Hs as c,
  Js as l,
  Ks as u,
  Qc as d,
  Qs as f,
  Sx as p,
  Us as m,
  Vs as h,
  Ws as g,
  Xs as _,
  Ys as ee,
  Zs as v,
  _l as y,
  ac as b,
  ci as x,
  ec as S,
  ic as C,
  nc as w,
  oc as T,
  py as E,
  qs as D,
  rc as O,
  sc as k,
  tC as A,
  tc as j,
} from "./main.js";
var M = e(t(), 1),
  N = `m6H2njbbWSs-`,
  te = `BgrsKgSro1E-`,
  P = `z0NFw8S8xoo-`,
  F = `V6ZJUZpOph0-`,
  I = `t-0XbUHeOaw-`,
  L = {
    discord_server: 5,
    youtube: 1,
    facebook: 2,
    twitter: 3,
    twitch: 4,
    reddit: 10,
    instagram: 11,
    tumblr: 12,
    qq: 6,
    qqlink: 18,
    qqchannel: 23,
    bilibili: 8,
    weibo: 9,
    wechat: 17,
    tieba: 13,
    tiktok: 14,
    douyin: 19,
    bluesky: 20,
    mastodon: 21,
    threads: 22,
    vk: 7,
    telegram: 15,
    linkedin: 16,
    rednote: 24,
  };
function R(e) {
  return L[e] ?? 0;
}
var z = new Map(Object.entries(L).map(([e, t]) => [t, e]));
function B(e) {
  return z.get(e);
}
var V = n();
function H(e) {
  let { appid: t } = e;
  return (0, V.jsx)(`div`, {
    className: N,
    children: (0, V.jsx)(U, { appid: t }),
  });
}
function U(e) {
  let { appid: t } = e,
    { data: n } = E({ appid: t });
  return !n || n.length == 0
    ? null
    : (0, V.jsx)(q, {
        strTitle: o(`#EventDisplay_SocialTitle`),
        id: `` + t,
        rgSocialMedia: n,
      });
}
function W(e) {
  return (0, M.useMemo)(
    () =>
      e
        ? e.map((e) => {
            let t = R(e.type);
            return t == 6 || t == 17
              ? { link_type: t, text: e.link }
              : { link_type: t, url: e.link };
          })
        : [],
    [e],
  );
}
function G(e) {
  let { gidClanEvent: t, rgSocial: n, bIsCreatorHomeEvent: r } = e,
    i = W(n);
  if (i.length == 0) return null;
  let a = o(
    r ? `#EventDisplay_Sale_SocialTitle_Dev` : `#EventDisplay_Sale_SocialTitle`,
  );
  return (0, V.jsx)(q, { strTitle: a, id: t, rgSocialMedia: i });
}
function K(e) {
  let { clanAccountID: t, items: n } = e,
    r = W(n);
  return r.length == 0
    ? null
    : (0, V.jsx)(Y, { id: `social_` + t, rgSocialMedia: r });
}
function q(e) {
  let { strTitle: t, id: n, rgSocialMedia: i } = e;
  return (0, V.jsxs)(V.Fragment, {
    children: [
      (0, V.jsx)(`div`, {
        className: d(r, `EventEditorTextTitle`),
        children: t,
      }),
      (0, V.jsx)(Y, { id: n, rgSocialMedia: i }),
    ],
  });
}
var J = [6, 23, 18, 8, 9, 19, 24];
function Y(e) {
  let { id: t, rgSocialMedia: n, className: r } = e,
    i = p.EREALM === A.k_ESteamRealmChina;
  return (0, V.jsx)(`div`, {
    className: d(te, r),
    children: n
      .filter((e) => !i || J.includes(e.link_type || 0))
      .map((e) =>
        e.url
          ? (0, V.jsx)(
              X,
              { social: e },
              `app_social_link_` + t + `_` + e.link_type,
            )
          : (0, V.jsx)(
              Z,
              { social: e },
              `app_social_text_` + t + `_` + e.link_type + `_` + e.text,
            ),
      ),
  });
}
function X(e) {
  let { social: t } = e;
  return t.url
    ? (0, V.jsx)(`a`, {
        href: y(t.url, !0),
        target: p.IN_CLIENT ? void 0 : `_blank`,
        rel: `noopener noreferrer`,
        children: (0, V.jsx)(x, {
          toolTipContent: t.url,
          children: (0, V.jsx)(Q, { social: t }),
        }),
      })
    : null;
}
function Z(e) {
  let { social: t } = e;
  return (0, V.jsxs)(`div`, {
    className: F,
    children: [
      (0, V.jsx)(x, {
        toolTipContent: t.text,
        children: (0, V.jsx)(Q, { social: t }),
      }),
      (0, V.jsx)(`div`, { className: I, children: t.text }),
    ],
  });
}
function Q(e) {
  let { social: t } = e;
  return (0, V.jsx)($, { linkType: t.link_type || 0, className: P });
}
var ne = {
  1: k,
  2: g,
  3: O,
  4: w,
  5: c,
  6: l,
  18: l,
  23: l,
  7: C,
  8: a,
  9: T,
  10: _,
  11: s,
  12: j,
  13: i,
  14: S,
  15: v,
  16: u,
  17: b,
  19: m,
  20: h,
  21: D,
  22: f,
  24: ee,
};
function $(e) {
  let { linkType: t, ...n } = e,
    r = ne[t];
  return r ? (0, V.jsx)(r, { ...n }) : null;
}
export { B as a, $ as i, H as n, G as r, K as t };
