/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import { It as t, dt as n, ot as r, ut as i } from "./chunk~01cfc309bf.js";
import {
  Zs as a,
  ar as o,
  dn as s,
  or as c,
  st as l,
  xr as u,
  yr as d,
} from "./chunk~6b8ddcaac8.js";
import { Y as f, ot as p, rt as m } from "./chunk~f57d770d64.js";
import { A as h, f as g, l as ee } from "./chunk~4eed35ad1f.js";
import { d as _, u as v } from "./chunk~8c66e1c7a5.js";
import { t as y } from "./chunk~f0141d9521.js";
import { n as te, r as ne } from "./chunk~673650a653.js";
import { o as re, r as ie, t as ae } from "./chunk~5adf866415.js";
import { t as oe } from "./chunk~f4c928a27a.js";
import { t as se } from "./chunk~eefd71512b.js";
import {
  $ as ce,
  B as le,
  C as ue,
  D as de,
  E as fe,
  F as b,
  G as pe,
  I as me,
  K as he,
  L as ge,
  M as _e,
  N as ve,
  O as ye,
  P as be,
  Q as xe,
  R as Se,
  T as Ce,
  W as we,
  Y as x,
  _ as Te,
  a as Ee,
  b as De,
  et as S,
  g as C,
  j as Oe,
  k as ke,
  nt as Ae,
  r as je,
  t as Me,
  tt as Ne,
  v as w,
  w as Pe,
  x as Fe,
  y as Ie,
  z as T,
} from "./chunk~a19d1add1e.js";
import { s as Le } from "./chunk~6cf3fe3e07.js";
import {
  a as Re,
  h as ze,
  i as Be,
  l as Ve,
  m as He,
  n as Ue,
  o as We,
  p as Ge,
  r as Ke,
  s as qe,
  t as Je,
  u as Ye,
} from "./chunk~618fb52a90.js";
import { i as Xe, t as E } from "./chunk~e70aabe4d7.js";
import { r as Ze } from "./chunk~38061b7abb.js";
import { m as Qe, n as $e } from "./chunk~7dcf2f426f.js";
import { r as et } from "./chunk~21cdc464a1.js";
import { h as tt } from "./chunk~4e18b7e430.js";
import {
  Cu as nt,
  Db as D,
  Eb as O,
  Hr as rt,
  Ku as it,
  Nc as at,
  Os as ot,
  Ou as st,
  Pc as k,
  Pl as ct,
  Qc as A,
  Rb as lt,
  Su as ut,
  Sx as j,
  Tu as dt,
  YS as M,
  _b as N,
  _c as ft,
  bl as P,
  cb as pt,
  ci as mt,
  eS as F,
  hl as I,
  jb as ht,
  ju as gt,
  lS as _t,
  ly as L,
  ml as R,
  tC as vt,
  vb as yt,
  wy as bt,
  yx as xt,
  zv as St,
} from "./main.js";
var z = e(t(), 1),
  B = n();
function Ct(e) {
  return (0, B.jsxs)(`a`, {
    href: e.strURL,
    className: b.Box,
    "data-modal-content-sizetofit": !!e.bSizeToFit,
    "data-appid": e.appid,
    "data-publishedfileid": e.publishedfileid,
    children: [
      (0, B.jsx)(le, { strURL: e.strPreviewURL }),
      (0, B.jsxs)(me, {
        children: [
          (0, B.jsx)(T, { children: e.strTitle }),
          (0, B.jsx)(`div`, {
            children: (0, B.jsx)(`span`, {
              className: b.Type,
              children: e.strType,
            }),
          }),
          e.author && (0, B.jsx)(ve, { children: e.author }),
          (0, B.jsx)(Se, { children: e.strDescription }),
        ],
      }),
    ],
  });
}
var wt = class extends S {
    m_LinkFilter = F;
    m_parentNode = void 0;
    m_mapHostToComponent;
    m_globalStoreLink;
    constructor(e, t, n, r) {
      (super(e),
        (this.m_parentNode = t),
        (this.m_mapHostToComponent = n),
        (this.m_globalStoreLink = r));
    }
    AppendText(e, t = !1) {
      let n = e;
      if (
        (t || this.m_parentNode?.tag == `*`) &&
        (this.m_parentNode == null || this.m_parentNode.tag != `img`)
      ) {
        let e = this.m_LinkFilter.exec(n);
        for (; e;) {
          if (e.index > 0) {
            let n = e.input.substring(0, e.index);
            super.AppendText(n, t);
          }
          let r = e[0],
            i = !1;
          if (this.m_mapHostToComponent) {
            for (let e = 0; e < this.m_mapHostToComponent.length; ++e)
              if (this.m_mapHostToComponent[e].urlRegExp.exec(r)) {
                ((i = !0),
                  super.AppendNode(
                    this.m_mapHostToComponent[e].fnBBComponent(
                      r,
                      this.m_globalStoreLink,
                    ),
                  ));
                break;
              }
          }
          (i || super.AppendNode(o(r)),
            (n = e.input.substring(e.index + r.length)),
            (e = this.m_LinkFilter.exec(n)));
        }
      }
      n.length > 0 && super.AppendText(n, t);
    }
  },
  Tt = class extends S {
    m_parentNode = void 0;
    constructor(e, t) {
      (super(e), (this.m_parentNode = t));
    }
    AppendText(e, t = !1) {
      let n = e;
      if (!this.m_parentNode || !f.includes(this.m_parentNode.tag))
        for (let e = F.exec(n); e; e = F.exec(n))
          (e.index > 0 && super.AppendText(n.substring(0, e.index), t),
            (n = n.substring(e.index + e[0].length)));
      n.length > 0 && super.AppendText(n, t);
    }
  },
  Et = `[ː:]([a-zA-Z0-9_]+)[ː:]`,
  Dt = class extends S {
    m_EmoteRegex = new RegExp(Et);
    AppendText(e, t = !1) {
      let n = e;
      if (e.length >= 3) {
        let e = this.m_EmoteRegex.exec(n);
        for (; e;) {
          if (e.index > 0) {
            let n = e.input.substring(0, e.index);
            super.AppendText(n, t);
          }
          let r = e[1];
          (super.AppendNode(z.createElement(Ee, { emoticon: r }, [])),
            (n = e.input.substring(e.index + r.length + 2)),
            (e = this.m_EmoteRegex.exec(n)));
        }
      }
      n.length > 0 && super.AppendText(n, t);
    }
  },
  Ot = class extends S {
    m_parentNode = void 0;
    constructor(e, t) {
      (super(e), (this.m_parentNode = t));
    }
    AppendText(e, t = !1) {
      let n = e;
      (this.m_parentNode &&
        this.m_parentNode.tag == `img` &&
        !kt(n) &&
        (n = P(n)),
        super.AppendText(n, t));
    }
  };
function kt(e) {
  let t = e.trim();
  return (
    t.startsWith(`{STEAM_CLAN_IMAGE}`) || t.startsWith(`{STEAM_CLAN_LOC_IMAGE}`)
  );
}
var At =
  /^(#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})|[a-z-]+\([^;{}]*\)|[a-z]+)$/i;
function jt(e) {
  return e ? At.test(e.trim()) : !1;
}
function V(e, t) {
  return jt(e) ? e : t;
}
var Mt = `NiXfRuagfO4-`;
function Nt(e) {
  let { inputType: t, id: n, bApplyUserContentPref: r } = e,
    i = t == `bundle` ? `bundle` : t == `sub` ? `sub` : `game`,
    a = d(n, i),
    { data: o } = L(a),
    { data: s, isPending: c } = bt(r ? a : void 0);
  if (!o) return null;
  if (r) {
    if (c) return null;
    if (s?.filter_failure == 40 || s?.filter_failure == 50) {
      let e = `#StoreCapsule_App_Excluded`;
      switch (t) {
        case `sub`:
          e = `#StoreCapsule_Package_Excluded`;
          break;
        case `bundle`:
          e = `#StoreCapsule_Bundle_Excluded`;
      }
      return (0, B.jsx)(`div`, {
        className: A(Mt, `AppSummaryWidgetCtn`),
        children: D(
          e,
          (0, B.jsx)(`a`, { href: j.STORE_BASE_URL + `account/preferences/` }),
        ),
      });
    }
  }
  return (0, B.jsx)(`div`, {
    className: A(Mt, `AppSummaryWidgetCtn`),
    children: (0, B.jsx)(oe, {
      id: n,
      type: i,
      bShowDemoButton: o.type == 1,
      bAllowTwoLinesForHeader: !0,
      bPreferAssetWithoutOverride: !1,
    }),
  });
}
var H =
    /(?:steamcommunity\.com|valve\.org\/community|community\.\S+\.steam\.dev|steam\.dev\/community)\/(games|app|ogg|gid|groups)\/(\w+)\/partnerevents\/view\/(\d+)/i,
  U =
    /(?:steampowered\.com|valve\.org\/store|store\.\S+\.steam\.dev|steam\.dev\/store|store\.steamchina\.com)\/(?:news|newshub)\/(group|app)\/(\w+)\/view\/(\d+)/i,
  W =
    /(?:steamcommunity\.com|valve\.org\/community|steam\.dev\/community|community\.\S+\.steam\.dev|my\.steamchina\.com)\/(games|app|ogg|gid|groups)\/(\w+)\/(?:announcements\/detail|partnerevents\/view_old_announcement)\/(\d+)/i;
function Pt(e, t) {
  let n = new RegExp(e).exec(t);
  if (!n || n.length <= 3) return;
  let r = n[3];
  if (r)
    switch (n[1]) {
      case `gid`:
        return { eventGID: r, strClanSteamID64: n[2] };
      case `group`:
        return { eventGID: r, clanAccountID: Number.parseInt(n[2]) };
      case `groups`:
        return { eventGID: r, strGroupVanity: n[2] };
      default:
        return isNaN(+n[2])
          ? { eventGID: r, strOGGVanity: n[2] }
          : { eventGID: r, appid: Number(n[2]) };
    }
}
function Ft(e, t, n, a, o) {
  let s = i(),
    c = St();
  return r(Lt(s, c, e, t, n, a, o)).data ?? void 0;
}
function It(e, t, n, r, i) {
  return [`useEventImageForSizeAsArrayWithFallback`, e?.GID, t, n, r, i];
}
function Lt(e, t, n, r, i, a, o) {
  return {
    queryKey: It(n, r, i, a, o),
    enabled: n && !!n.GID,
    queryFn: async () => {
      if (!n) return null;
      let s = [];
      if (!n.BImageNeedScreenshotFallback(r, i)) {
        let o = await e.ensureQueryData(E(e, t, n, r, i, a));
        if ((o && s.push(o), a != m.full)) {
          let a = await e.ensureQueryData(E(e, t, n, r, i, m.full));
          a && s.push(a);
        }
      }
      if (!o && s.length == 0) {
        let r = await e.ensureQueryData(Xe(e, t, n));
        r && s.push(r);
      }
      return s;
    },
  };
}
function Rt({ clanSteamID: e, strVanity: t, strGroupVanity: n }) {
  let r = t !== void 0 || n !== void 0,
    { data: i, isPending: a } = _(
      r ? (t ?? n ?? ``) : ``,
      t === void 0 ? `group` : `store`,
    );
  if (!r) return e?.GetAccountID();
  if (!a) return i?.clanAccountID ?? null;
}
function zt(e) {
  let { appid: t, announcementGID: n, eventGID: r, strURL: i } = e,
    a = Rt(e),
    c = a === null,
    {
      data: l,
      isPending: u,
      isError: d,
    } = s(
      c
        ? void 0
        : {
            clanAccountID: a ?? void 0,
            appid: t,
            eventGID: r,
            announcementGID: n,
          },
    ),
    f = h(t || l?.appid || void 0),
    { data: p } = L(f);
  if (c || d || l === null) return o(i);
  if (u || !l) return (0, B.jsx)(se, {});
  let m = M(j.LANGUAGE),
    g = l.GetNameWithFallback(m),
    ee = l.GetSubTitleWithSummaryFallback(m),
    _ = p?.name,
    v = lt(l.GetStartTimeAndDateUnixSeconds());
  return (0, B.jsxs)(ne, {
    eventModel: l,
    route: te.k_eView,
    className: b.Box,
    "data-modal-content-sizetofit": !0,
    "data-appid": t,
    children: [
      (0, B.jsx)(Bt, { ...e, event: l }),
      (0, B.jsxs)(me, {
        children: [
          (0, B.jsxs)(ve, {
            children: [
              O(
                l.type == 28
                  ? `#EventDisplay_Share_Announcement`
                  : `#EventDisplay_Share_Event`,
                _ ?? ``,
              ),
              (0, B.jsx)(ge, { children: v }),
            ],
          }),
          (0, B.jsx)(T, {
            children: (0, B.jsx)(`div`, { className: b.Type, children: g }),
          }),
          (0, B.jsx)(Se, { children: ee }),
        ],
      }),
    ],
  });
}
function Bt(e) {
  let {
      event: t,
      fnFilterImageURLsForKnownFailures: n,
      fnImageFailureCallback: r,
    } = e,
    i = Ft(t, `capsule`, M(j.LANGUAGE), m.capsule_main) ?? [];
  return (
    i && n && (i = n(i)),
    (0, B.jsx)(y, {
      className: b.Preview,
      rgSources: i ?? [],
      onIncrementalError: (e, t, n) => r && r(t),
    })
  );
}
var G =
    /(?:steampowered\.com|store\.steamchina\.com|store[\w-]*\.(?:[\w.-]+\.)?(?:steam\.dev|valve\.org)|valve\.org\/store)\/(app|bundle|sub)\/(\d+)/i,
  Vt = [`store.steampowered.com`, `store.steamchina.com`],
  Ht = [`steampowered.com`, `steamcommunity.com`],
  K = [`steamchina.com`],
  Ut = [`steam.dev`, `valve.org`];
function q(e, t) {
  return t.some((t) => e == t || e.endsWith(`.${t}`));
}
function J(e) {
  let t = I(e).toLocaleLowerCase(),
    n = I(j.STORE_BASE_URL).toLocaleLowerCase(),
    r = I(j.COMMUNITY_BASE_URL).toLocaleLowerCase();
  return t == n || t == r
    ? !0
    : Vt.includes(n)
      ? q(t, q(n, K) ? K : Ht)
      : q(t, [...Ht, ...K, ...Ut]);
}
function Wt(e) {
  if (J(e)) return Gt(e);
}
function Gt(e) {
  let t = new RegExp(G).exec(e);
  if (!t || t.length <= 2) return;
  let n = t[1].toLowerCase(),
    r = Number(t[2]);
  if (r > 0 && gt(n))
    return {
      id: r,
      strItemType: n,
      storeItemKey:
        n == `sub`
          ? { packageid: r }
          : n == `bundle`
            ? { bundleid: r }
            : { appid: r },
    };
}
function Kt(e) {
  return !!e && (e.GetEventType() == 36 || e.GetEventType() == 20);
}
function qt(e) {
  let t = Kt(e),
    n = t ? e.clanSteamID.GetAccountID() : void 0,
    { data: r, isLoading: i } = v(n),
    { data: o, isLoading: s } = a(n);
  if (!t) return null;
  if (!(i || s)) return !o || !r || !l(e, r) ? null : (o.appids ?? []);
}
function Jt(e, t) {
  return e === null || (t.length > 0 && t.every((t) => e.includes(t)));
}
function Yt(e, t) {
  let n = qt(t);
  if (e.appid === void 0) return !0;
  if (!(e.appid > 0)) return !1;
  if (n !== void 0) return Jt(n, [e.appid]);
}
function Xt({ link: e, strURL: t, eventModel: n, bAnnouncement: r }) {
  let i = Yt(e, n);
  if (i === void 0) return null;
  if (!i) return o(t, n);
  let a =
    e.strClanSteamID64 === void 0
      ? e.clanAccountID === void 0
        ? void 0
        : N.InitFromClanID(e.clanAccountID, j.EUNIVERSE)
      : new N(e.strClanSteamID64);
  return (0, B.jsx)(zt, {
    appid: e.appid,
    clanSteamID: a,
    strVanity: e.strOGGVanity,
    strGroupVanity: e.strGroupVanity,
    eventGID: r ? void 0 : e.eventGID,
    announcementGID: r ? e.eventGID : void 0,
    strURL: t,
  });
}
function Y(e, t, n, r = !1) {
  if (J(t)) {
    let i = Pt(e, t);
    if (i)
      return (0, B.jsx)(Xt, {
        link: i,
        strURL: t,
        eventModel: n?.event,
        bAnnouncement: r,
      });
  }
  return o(t, n?.event);
}
function Zt(e, t) {
  return Y(U, e, t);
}
function Qt(e, t) {
  return Y(H, e, t);
}
function $t(e, t) {
  return Y(W, e, t, !0);
}
var en = /community.+sharedfiles\/filedetails\/\?id=\d+/i;
function tn(e) {
  if (!en.test(e)) return;
  let t = e.split(`?`);
  if (t.length == 2) return new URLSearchParams(t[1]).get(`id`) ?? void 0;
}
function nn(e) {
  let { sharedFileID: t } = e,
    { data: n } = _e(t),
    r = j.COMMUNITY_BASE_URL + `sharedfiles/filedetails/?id=`,
    i = n ?? {
      sharedfileid: t,
      title: O(`#Loading`),
      description: ``,
      type: ``,
      previewurl: ``,
      appid: 0,
      url: r + t,
    },
    a = _t(i.url) ? r + i.url : i.url,
    o = i.personnaname !== void 0 && i.personnaname.length > 0;
  return (0, B.jsx)(Ct, {
    strURL: a,
    strTitle: i.title,
    strPreviewURL: i.previewurl,
    strType: i.type,
    strDescription: i.description,
    author:
      o &&
      ht(`#EventEditor_Author`, (0, B.jsx)(be, { children: i.personnaname })),
    publishedfileid: t,
    appid: i.appid,
    bSizeToFit: i.bSizeToFit,
  });
}
var rn = `x-q4pa21GtQ-`,
  an = `jjfjy77nkEg-`,
  on = `xk1sG-uqpwY-`,
  sn = `XZqUhfrxufg-`,
  cn = `h4V9nI3kyqU-`,
  ln = `gCqj4CIOecY-`,
  un = /sketchfab\.com\/(?:models\/(?:[^/\s]+-)?)([a-z0-9]{32})/i;
function dn(e) {
  return [`sketchfab_oembed`, e];
}
function fn(e) {
  return `https://sketchfab.com/oembed?url=https://sketchfab.com/models/${encodeURIComponent(e)}`;
}
function pn(e) {
  return {
    queryKey: dn(e),
    queryFn: async () => {
      let t = await fetch(fn(e));
      if (t.status === 404) return null;
      if (!t.ok) throw Error(`sketchfab oembed returned ${t.status}`);
      return await t.json();
    },
    enabled: !0,
    staleTime: 36e5,
    retry: !1,
  };
}
function mn(e) {
  return r(pn(e));
}
function hn(e) {
  let { modelID: t } = e,
    [n, r] = z.useState(!0),
    { data: i } = mn(t);
  if (n) {
    let e = () => r(!1);
    return (0, B.jsxs)(`div`, {
      className: on,
      role: `button`,
      tabIndex: 0,
      onClick: e,
      onKeyDown: (t) => {
        (t.key === `Enter` || t.key === ` `) && (t.preventDefault(), e());
      },
      children: [
        i?.thumbnail_url &&
          (0, B.jsx)(`img`, {
            className: `FFbDls5-Ssk-`,
            src: i.thumbnail_url,
            alt: i.title,
          }),
        (0, B.jsx)(`img`, { className: rn, alt: `` }),
        (0, B.jsxs)(`div`, {
          className: sn,
          children: [
            (0, B.jsxs)(`div`, {
              className: cn,
              children: [
                (0, B.jsx)(`span`, {
                  className: ln,
                  children: O(`#EventDisplay_Sketchfab`),
                }),
                i?.title && (0, B.jsxs)(`div`, { children: [i.title, `\xA0`] }),
              ],
            }),
            i?.author_name &&
              (0, B.jsx)(`div`, {
                className: `-r4s23p52-0-`,
                children: i.author_name,
              }),
          ],
        }),
      ],
    });
  }
  return (0, B.jsx)(`div`, {
    className: an,
    children: (0, B.jsx)(`iframe`, {
      className: an,
      title: i?.title ?? t,
      src: `https://sketchfab.com/models/${encodeURIComponent(t)}/embed?autostart=1`,
      frameBorder: 0,
      allowFullScreen: !0,
    }),
  });
}
var gn =
  /(?:steampowered\.com|valve\.org\/store|steam\.dev\/store|store\.[\w.-]+\.steam\.dev|store\.steamchina\.com)\/points\/shop\/.*reward\/(\d+)$/i;
function _n(e) {
  let t = gn.exec(e),
    n = t ? Number(t[1]) : 0;
  return n > 0 ? n : void 0;
}
function vn(e) {
  return J(e) ? _n(e) : void 0;
}
var yn = `_8mFolns3-hw-`;
function bn(e) {
  let { defid: t } = e,
    n = xr(t);
  if (!n || !n.community_item_data) return null;
  let r = n.appid,
    i = n.community_item_data.item_image_large,
    a = `${j.MEDIA_CDN_COMMUNITY_URL}images/items/${r}/${i}`;
  return (0, B.jsx)(`div`, {
    className: yn,
    children: (0, B.jsx)(mt, {
      toolTipContent: n.community_item_data.item_description,
      children: (0, B.jsx)(`img`, {
        src: a,
        alt: n.community_item_data.item_title,
      }),
    }),
  });
}
var xn = /:\/\/medal.tv\/(?:clip|clips)\/([a-z0-9]+)/i,
  Sn = /twitter\.com\/(\w+)(\/?)$/i,
  Cn = /twitter\.com\/hashtag\/(\w+)(\/?)$/i,
  wn = /twitch\.tv\/(\w+)(\/?)$/i,
  Tn =
    /(?:steamcommunity\.com|valve\.org\/community|steam\.dev\/community|community\.\S+\.steam\.dev|my\.steamchina\.com)\/id\/(\w+)(\/?)$/i;
function X() {
  return j.EREALM === vt.k_ESteamRealmChina;
}
var En = new Map();
function Dn() {
  let e = j.EREALM,
    t = En.get(e);
  return (
    t ||
      ((t = X()
        ? [
            { urlRegExp: new RegExp(G), fnBBComponent: Nn },
            { urlRegExp: new RegExp(H), fnBBComponent: Qt },
            { urlRegExp: new RegExp(U), fnBBComponent: Zt },
            { urlRegExp: new RegExp(W), fnBBComponent: $t },
            { urlRegExp: new RegExp(Tn), fnBBComponent: zn },
          ]
        : [
            {
              urlRegExp: new RegExp(/youtu.be|youtube.com/i),
              fnBBComponent: Oe,
            },
            { urlRegExp: new RegExp(en), fnBBComponent: Mn },
            { urlRegExp: new RegExp(G), fnBBComponent: Nn },
            { urlRegExp: new RegExp(H), fnBBComponent: Qt },
            { urlRegExp: new RegExp(U), fnBBComponent: Zt },
            { urlRegExp: new RegExp(W), fnBBComponent: $t },
            { urlRegExp: new RegExp(xn), fnBBComponent: An },
            { urlRegExp: new RegExp(un), fnBBComponent: jn },
            { urlRegExp: new RegExp(Sn), fnBBComponent: In },
            { urlRegExp: new RegExp(Cn), fnBBComponent: Ln },
            { urlRegExp: new RegExp(wn), fnBBComponent: Rn },
            { urlRegExp: new RegExp(Tn), fnBBComponent: zn },
            { urlRegExp: new RegExp(gn), fnBBComponent: Fn },
          ]),
      En.set(e, t)),
    t
  );
}
function On(e) {
  return Dn().find((t) => !!t.urlRegExp.exec(e));
}
function kn(e) {
  return z.useMemo(() => On(e), [e]);
}
function An(e, t) {
  if (X()) return null;
  let n = new RegExp(xn).exec(e);
  if (n && n.length > 1) {
    let e = n[1];
    if (e?.length > 0) {
      let n =
        `https://medal.tv/clip/` +
        e +
        `/?autoplay=0&donate=0` +
        (t && t.event ? `&steamappid=` + t.event.appid : ``);
      return (0, B.jsx)(`iframe`, {
        className: Ye,
        src: n,
        title: e,
        frameBorder: 0,
        allow: `autoplay`,
      });
    }
  }
  return o(e, t?.event);
}
function jn(e, t) {
  let n = new RegExp(un).exec(e);
  if (n && n.length > 1) {
    let e = n[1];
    if (e && e.length > 1) return (0, B.jsx)(hn, { modelID: e });
  }
  return o(e, t?.event);
}
function Mn(e, t) {
  let n = tn(e);
  return n === void 0 ? o(e, t?.event) : (0, B.jsx)(nn, { sharedFileID: n });
}
function Nn(e, t) {
  let n = Wt(e);
  return n
    ? (0, B.jsx)(Pn, {
        eventModel: t?.event,
        inputID: n.id,
        inputType: n.strItemType,
        fallbackUrl: e,
      })
    : o(e, t?.event);
}
function Pn(e) {
  let { inputID: t, inputType: n, eventModel: r, fallbackUrl: i } = e,
    a = u(t, n),
    { data: s } = L(a),
    c = qt(r),
    l;
  return (
    c === null
      ? (l = !0)
      : c && s && (l = Jt(c, s.appid ? [s.appid] : (s.included_appids ?? []))),
    l === void 0
      ? null
      : l
        ? (0, B.jsx)(Nt, { id: t, inputType: n, bApplyUserContentPref: !0 })
        : o(i, r)
  );
}
function Fn(e, t) {
  let n = vn(e);
  return n
    ? (0, B.jsx)(`div`, {
        className: A(Ve),
        children: (0, B.jsx)(bn, { defid: n, url: e }),
      })
    : o(e, t?.event);
}
function In(e, t) {
  return X() ? null : Z(e, (0, B.jsx)(k, {}), `@`, t);
}
function Ln(e, t) {
  return X() ? null : Z(e, (0, B.jsx)(k, {}), `#`, t);
}
function Rn(e, t) {
  return X() ? null : Z(e, (0, B.jsx)(at, {}), void 0, t);
}
function zn(e, t) {
  return Z(e, (0, B.jsx)(ft, {}), void 0, t);
}
function Z(e, t, n, r) {
  let i,
    a = e.endsWith(`/`) ? e.length - 1 : e.length,
    s = e.lastIndexOf(`/`, a - 1);
  (s != -1 && s + 1 < e.length && (i = e.substring(s + 1, a)),
    n && i && (i = n + i));
  let c = o(e, r?.event, i ?? e);
  return (0, B.jsxs)(`div`, {
    className: ze,
    children: [(0, B.jsx)(`div`, { className: He, children: t }), c],
  });
}
function Bn(e) {
  switch (e) {
    case `button`:
      return A(We, `LinkButton`);
    case `pill`:
      return A(qe, `LinkPill`);
    default:
      return A(Re, `Link`);
  }
}
function Vn(e, t, n) {
  let r;
  return (
    (e == `button` || e == `pill`) && t && (r = { backgroundColor: t }),
    (e == `button` || e == `pill`) && n && (r = { ...(r ?? {}), color: n }),
    r
  );
}
function Hn(e, t) {
  let n = (
    typeof e == `string`
      ? e
      : Array.isArray(e) && e.length == 1 && typeof e[0] == `string`
        ? e[0]
        : void 0
  )?.trim();
  return !n || !t || n != t.trim();
}
function Un(e) {
  let t = xe(w(e.args) || w(e.args, `href`)),
    n = w(e.args, `style`),
    r = w(e.args, `id`),
    i = V(w(e.args, `buttoncolor`) || w(e.args, `bgcolor`), void 0),
    a = V(w(e.args, `labelcolor`) || w(e.args, `color`), void 0),
    o = Bn(n),
    s = e.context.event,
    l = p(t, e.language, s?.rtime32_last_modified),
    u = kn(Hn(e.children, t) ? `` : (t ?? ``));
  if (e.context.bStripLinks) return e.children || ``;
  if (u && t) return u.fnBBComponent(t, { event: e.context.event });
  if (l === void 0 || l == null) return e.children || ``;
  t = typeof l == `string` ? l : l[1];
  let d = Vn(n, i, a);
  return typeof t == `string` && t.length > 0 && t[0] == `#`
    ? (0, B.jsx)(ct, { className: o, href: t, style: d, children: e.children })
    : t == `steam://settings/account`
      ? (0, B.jsx)(rt, {
          className: o,
          href: `steam://settings/account`,
          children: e.children,
        })
      : (0, B.jsx)(c, {
          className: o,
          url: t,
          event: e.context.event,
          id: r,
          style: d,
          children: e.children,
        });
}
function Wn(e) {
  let t = w(e.args, `href`),
    n = kn(t);
  return e.context.bStripLinks
    ? e.children || ``
    : n
      ? n.fnBBComponent(t, { event: e.context.event })
      : (0, B.jsx)(Un, { ...e });
}
var Gn = `v87a6zGhXmo-`,
  Kn = `XkrNZp-zaXw-`,
  Q = (function (e) {
    return (
      (e.k_TrailerAsButton = `button`),
      (e.k_TrailerAsPill = `pill`),
      (e.k_TrailerAsFull = `full`),
      (e.k_TrailerAsPoster = `poster`),
      (e.k_TrailerAsMicro = `micro`),
      e
    );
  })({});
function qn(e) {
  let {
      embedStyle: t,
      appid: n,
      color: r,
      bgcolor: i,
      children: a,
      trailerBaseID: o,
      subtitles: s,
    } = e,
    [c, l] = (0, z.useState)(!1),
    u = (0, z.useMemo)(() => ({ appid: n }), [n]);
  switch (t) {
    case `button`:
    case `pill`:
      return (0, B.jsxs)(B.Fragment, {
        children: [
          (0, B.jsxs)(`button`, {
            type: `button`,
            className: A({ [Gn]: t == `pill`, [Kn]: t == `button` }),
            onClick: () => l(!0),
            style: { color: r, backgroundColor: i },
            children: [(0, B.jsx)(ot, {}), a || O(`#EventEmail_WatchNow`)],
          }),
          (0, B.jsx)($e, {
            id: u,
            bShowModal: c,
            trailerBaseID: o,
            hideModal: () => l(!1),
          }),
        ],
      });
    default:
    case `full`:
      return (0, B.jsx)(Jn, { ...e });
  }
}
function Jn(e) {
  let { appid: t, trailerBaseID: n } = e,
    r = h(t),
    { data: i } = L(r),
    [a, o] = (0, z.useState)(() =>
      !t || !n ? O(`#TrailerPlayer_ID_NotProvided`) : null,
    ),
    s = st(r),
    c = (0, z.useMemo)(
      () => (s ? s.find((e) => e.trailer_base_id === n) : null),
      [s, n],
    );
  return (
    (0, z.useEffect)(() => {
      (i?.unvailable_for_country_restriction &&
        o(O(`#TrailerPlayer_CouldNotLoad`, t, n)),
        s &&
          !c &&
          o(O(`#TrailerPlayer_CouldNotLoad`, e.appid, e.trailerBaseID)));
    }, [
      t,
      e.appid,
      e.trailerBaseID,
      i?.unvailable_for_country_restriction,
      n,
      c,
      s,
    ]),
    a
      ? e.bIsPreviewMode
        ? (0, B.jsx)(`div`, { className: re, children: a })
        : null
      : c
        ? (0, B.jsx)(Yn, { trailerToPlay: c })
        : (0, B.jsx)(se, { string: O(`#Loading`), size: `small` })
  );
}
function Yn(e) {
  let { trailerToPlay: t } = e,
    {
      rgDashTrailers: n,
      rgHlsTrailers: r,
      strCaptionManufest: i,
    } = (0, z.useMemo)(() => {
      let { rgDashTrailers: e, rgHlsTrailers: n } = dt(t);
      return { rgDashTrailers: e, rgHlsTrailers: n, strCaptionManufest: ut(t) };
    }, [t]);
  return n?.length == 0
    ? null
    : (0, B.jsx)(`div`, {
        className: Qe,
        children: (0, B.jsx)(Ze, {
          dashManifests: n || [],
          hlsManifest: (r.length > 0 && r?.[0]) || ``,
          screenshot: nt(t),
          altText: t.trailer_name,
          muteWhenAutoplayBlocked: !0,
          captionManifest: i,
        }),
      });
}
function Xn(e) {
  let t = xt(),
    n = ee(940),
    r = String(w(e.args, `autoadvance`)).toLowerCase() === `true`,
    i = z.useContext(g);
  return (0, B.jsx)(g.Provider, {
    value: i || !n,
    children: (0, B.jsx)(et, {
      hideArrows: !n,
      hidePips: t,
      visibleElements: 1,
      useTestScrollbar: !1,
      bLazyRenderChildren: !0,
      screenIsWide: n,
      bAutoAdvance: r,
      className: Ge,
      children: e.children,
    }),
  });
}
var Zn = `FQV2hlT8BYs-`;
function Qn(e) {
  let { strURL: t, children: n } = e;
  return (typeof t == `string` ? !R(t) : t.some((e) => !R(e)))
    ? (0, B.jsx)($n, { children: n })
    : (0, B.jsx)(B.Fragment, { children: n });
}
function $n(e) {
  let { children: t } = e;
  return Le()
    ? (0, B.jsx)(B.Fragment, { children: t })
    : (0, B.jsx)(`div`, {
        className: Zn,
        children: D(
          `#Image_Externally_Hosted_Hidden`,
          (0, B.jsx)(`a`, {
            href: j.STORE_BASE_URL + `account/cookiepreferences`,
          }),
        ),
      });
}
var er = null;
function tr() {
  return (
    (er ??= new Map([
      [`url`, { Constructor: Un, autocloses: !1 }],
      [`dynamiclink`, { Constructor: Wn, autocloses: !1 }],
      [
        `h1`,
        { Constructor: C(Ie, Ue), autocloses: !1, skipFollowingNewline: !0 },
      ],
      [
        `h2`,
        { Constructor: C(De, Ke), autocloses: !1, skipFollowingNewline: !0 },
      ],
      [
        `h3`,
        { Constructor: C(Fe, Be), autocloses: !1, skipFollowingNewline: !0 },
      ],
      [`quote`, { Constructor: C(de, Je), autocloses: !1 }],
      [`list`, { Constructor: ue, autocloses: !1, skipInternalNewline: !0 }],
      [`olist`, { Constructor: Ce, autocloses: !1, skipInternalNewline: !0 }],
      [`*`, { Constructor: Pe, autocloses: !0, skipInternalNewline: !0 }],
      [`p`, { Constructor: fe, autocloses: !1, skipFollowingNewline: !0 }],
      [`img`, { Constructor: nr, autocloses: !1 }],
      [`previewyoutube`, { Constructor: ye, autocloses: !1 }],
      [`looping_media`, { Constructor: we, autocloses: !1 }],
      [`video`, { Constructor: he, autocloses: !1 }],
      [`youtubeorvideo`, { Constructor: ke, autocloses: !1 }],
      [`trailer`, { Constructor: ir, autocloses: !1 }],
      [
        `speaker`,
        {
          Constructor: ar,
          autocloses: !1,
          skipInternalNewline: !0,
          allowWrapTextForCopying: !0,
        },
      ],
      [`docimg`, { Constructor: rr, autocloses: !1 }],
      [`carousel`, { Constructor: Xn, autocloses: !1 }],
    ])),
    er
  );
}
function nr(e) {
  let { showErrorInfo: t, event: n } = e.context,
    r = w(e.args, `src`) || e.children?.toString();
  ((r ||= w(e.args)), (r = xe(r ?? ``) || void 0));
  let i = w(e.args, `style`) === `inline`,
    a = p(r, e.language, n?.rtime32_last_modified);
  if (a == null) return null;
  if (typeof a == `string`) {
    r = a;
    let e;
    return (
      (e = !R(r)),
      n?.BHasTag(`auto_rssfeed`) && (e = !1),
      t
        ? (0, B.jsx)(ae, {
            className: A({ [x]: i }),
            src: r,
            crossOrigin: e ? `anonymous` : void 0,
          })
        : ((r = P(r)),
          (0, B.jsx)(Qn, {
            strURL: r,
            children: (0, B.jsx)(ie, {
              className: A({ [x]: i }),
              src: r,
              crossOrigin: e ? `anonymous` : void 0,
            }),
          }))
    );
  }
  return (0, B.jsx)(Qn, {
    strURL: a,
    children: (0, B.jsx)(y, { rgSources: a }),
  });
}
function rr(e) {
  let t = w(e.args);
  if (t == null || t == null || t.length == 0) return ``;
  let n = e.children?.toString(),
    r = [];
  return (
    r.push(
      `${j.MEDIA_CDN_COMMUNITY_URL}images/steamworks_docs/${j.LANGUAGE}/${t}`,
    ),
    j.LANGUAGE != `english` &&
      r.push(`${j.MEDIA_CDN_COMMUNITY_URL}images/steamworks_docs/english/${t}`),
    (0, B.jsx)(y, { rgSources: r, alt: n })
  );
}
function ir(e) {
  let t = $(e.args, `appid`, e.context.event?.appid ?? 0),
    n = $(e.args, `trailerid`, 0),
    r = w(e.args, `style`)?.toLocaleLowerCase() ?? Q.k_TrailerAsFull;
  r = Object.values(Q).includes(r) ? r : Q.k_TrailerAsFull;
  let i = V(e.args.color, `black`),
    a = V(e.args.bgcolor, `white`),
    o = pe(e.args);
  return (0, B.jsx)(qn, {
    appid: t,
    trailerBaseID: n,
    bIsPreviewMode: e.context.showErrorInfo,
    embedStyle: r,
    color: i,
    bgcolor: a,
    subtitles: o.rgVideoTracks,
    children: e.children,
  });
}
function ar(e) {
  let t = w(e.args, `name`),
    n = w(e.args, `title`),
    r = w(e.args, `company`),
    i = w(e.args, `photo`);
  return e.context.bShowShortSpeakerInfo
    ? (0, B.jsx)(je, {
        name: t,
        title: n,
        company: r,
        photo: i,
        bio: e.children,
      })
    : (0, B.jsx)(Me, {
        name: t,
        title: n,
        company: r,
        photo: i,
        bio: e.children,
      });
}
function $(e, t, n) {
  let r = w(e, t);
  return r === void 0 || r == null ? n : Number.parseInt(r);
}
var or = null;
function sr() {
  return (
    (or ??= new Map([
      ...Array.from(Te.entries()),
      ...Array.from(tr().entries()),
    ])),
    or
  );
}
var cr = z.createContext(null);
function lr() {
  return z.useContext(cr) ?? sr();
}
function ur(e) {
  let t = lr(),
    n = z.useMemo(
      () =>
        new Map([
          ...Array.from(t.entries()),
          ...Array.from(e.dictionary.entries()),
        ]),
      [t, e.dictionary],
    );
  return (0, B.jsx)(cr.Provider, { value: n, children: e.children });
}
function dr(e) {
  let {
      text: t,
      languageOverride: n,
      event: r,
      showErrorInfo: i,
      bShowShortSpeakerInfo: a,
      bStripLinks: o,
    } = e,
    s = Dn(),
    c = z.useCallback(
      (e) => {
        let t = new Ae(new Ne());
        return new Ot(
          new Dt(o ? new Tt(t, e) : new wt(t, e, s, { event: r })),
          e,
        );
      },
      [r, s, o],
    ),
    l = lr();
  return z
    .useMemo(() => new ce(l, c, n || j.LANGUAGE), [l, c, n])
    .ParseBBCode(t, {
      showErrorInfo: i,
      event: r,
      bShowShortSpeakerInfo: a,
      bStripLinks: o,
      bbcode: t,
    });
}
async function fr(e, t) {
  let { rgDefIDs: n, strCategory: r, itemClass: i } = t,
    a = await tt.QueryRewardItems(e, {
      definitionids: n,
      community_item_classes: i ? [i] : void 0,
      filter_match_any_category_tags: r ? [r] : void 0,
    });
  if (!a.BSuccess())
    throw Error(`LoyaltyRewards.QueryRewardItems answered ` + a.GetEResult());
  return a.Body().toObject().definitions ?? [];
}
var pr;
function mr() {
  let e = it();
  return e
    ? e.GetAnonymousServiceTransport()
    : ((pr ||= yt(new pt(j.WEBAPI_BASE_URL))),
      pr.GetAnonymousServiceTransport());
}
async function hr(e) {
  return fr(mr(), e);
}
var gr = 36e5;
function _r(e) {
  return [`LoyaltyRewardDef`, e];
}
function vr(e, t) {
  return [`LoyaltyRewardDefsByCategoryAndClass`, e, t];
}
function yr(e) {
  return {
    queryKey: _r(e),
    queryFn: async () => {
      let t = await hr({ rgDefIDs: [e] }),
        n = t.length == 1 ? t[0] : void 0;
      if (!n)
        throw Error(
          `Asked for point shop item ${e} and got ${t.length} items back, wanted exactly one.`,
        );
      return n;
    },
    enabled: e > 0,
    staleTime: gr,
    retry: !1,
  };
}
function br(e, t) {
  return {
    queryKey: vr(e, t),
    queryFn: () => hr({ strCategory: e, itemClass: t }),
    enabled: !!(e && t),
    staleTime: gr,
    retry: !1,
  };
}
function xr(e) {
  let { data: t } = r(yr(e));
  return t;
}
function Sr(e, t) {
  let n = i(),
    { data: a } = r(br(e, t));
  return (
    (0, z.useEffect)(() => {
      a?.forEach((e) => {
        e.defid !== void 0 && n.setQueryData(_r(e.defid), e);
      });
    }, [a, n]),
    a
  );
}
export { Ft as a, Ct as c, $ as i, ur as n, Nt as o, dr as r, V as s, Sr as t };
