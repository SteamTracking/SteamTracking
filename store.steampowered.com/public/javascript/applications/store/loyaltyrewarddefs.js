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
import { at as f, nt as p } from "./chunk~f57d770d64.js";
import { A as m, f as h, l as g } from "./chunk~4eed35ad1f.js";
import { d as _, u as v } from "./chunk~8c66e1c7a5.js";
import { t as y } from "./chunk~f0141d9521.js";
import { n as ee, r as te } from "./chunk~673650a653.js";
import { o as ne, r as re, t as ie } from "./chunk~5adf866415.js";
import { t as ae } from "./chunk~f4c928a27a.js";
import { t as oe } from "./chunk~eefd71512b.js";
import {
  $ as se,
  B as ce,
  C as le,
  D as ue,
  E as de,
  F as b,
  G as fe,
  I as pe,
  K as me,
  L as he,
  M as ge,
  N as _e,
  O as ve,
  P as ye,
  Q as be,
  R as xe,
  T as Se,
  W as Ce,
  Y as x,
  _ as we,
  a as Te,
  b as Ee,
  et as S,
  g as C,
  j as De,
  k as Oe,
  nt as ke,
  r as Ae,
  t as je,
  tt as Me,
  v as w,
  w as Ne,
  x as Pe,
  y as Fe,
  z as T,
} from "./chunk~a19d1add1e.js";
import { s as Ie } from "./chunk~6cf3fe3e07.js";
import {
  a as Le,
  h as Re,
  i as ze,
  l as Be,
  m as Ve,
  n as He,
  o as Ue,
  p as We,
  r as Ge,
  s as Ke,
  t as qe,
  u as Je,
} from "./chunk~618fb52a90.js";
import { i as Ye, t as E } from "./chunk~e70aabe4d7.js";
import { r as Xe } from "./chunk~38061b7abb.js";
import { m as Ze, n as Qe } from "./chunk~7dcf2f426f.js";
import { r as $e } from "./chunk~21cdc464a1.js";
import { h as et } from "./chunk~4e18b7e430.js";
import {
  Cu as tt,
  Db as D,
  Eb as O,
  Hr as nt,
  Ku as rt,
  Nc as it,
  Os as at,
  Ou as ot,
  Pc as k,
  Pl as st,
  Qc as A,
  Rb as ct,
  Su as lt,
  Sx as j,
  Tu as ut,
  YS as M,
  _b as N,
  _c as dt,
  bl as P,
  cb as ft,
  ci as pt,
  eS as mt,
  hl as F,
  jb as ht,
  ju as gt,
  lS as _t,
  ly as I,
  ml as L,
  tC as vt,
  vb as yt,
  wy as bt,
  yx as xt,
  zv as St,
} from "./main.js";
var R = e(t(), 1),
  z = n();
function Ct(e) {
  return (0, z.jsxs)(`a`, {
    href: e.strURL,
    className: b.Box,
    "data-modal-content-sizetofit": !!e.bSizeToFit,
    "data-appid": e.appid,
    "data-publishedfileid": e.publishedfileid,
    children: [
      (0, z.jsx)(ce, { strURL: e.strPreviewURL }),
      (0, z.jsxs)(pe, {
        children: [
          (0, z.jsx)(T, { children: e.strTitle }),
          (0, z.jsx)(`div`, {
            children: (0, z.jsx)(`span`, {
              className: b.Type,
              children: e.strType,
            }),
          }),
          e.author && (0, z.jsx)(_e, { children: e.author }),
          (0, z.jsx)(xe, { children: e.strDescription }),
        ],
      }),
    ],
  });
}
var wt = class extends S {
    m_LinkFilter = mt;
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
  Tt = `[ː:]([a-zA-Z0-9_]+)[ː:]`,
  Et = class extends S {
    m_EmoteRegex = new RegExp(Tt);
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
          (super.AppendNode(R.createElement(Te, { emoticon: r }, [])),
            (n = e.input.substring(e.index + r.length + 2)),
            (e = this.m_EmoteRegex.exec(n)));
        }
      }
      n.length > 0 && super.AppendText(n, t);
    }
  },
  Dt = class extends S {
    m_parentNode = void 0;
    constructor(e, t) {
      (super(e), (this.m_parentNode = t));
    }
    AppendText(e, t = !1) {
      let n = e;
      (this.m_parentNode &&
        this.m_parentNode.tag == `img` &&
        !Ot(n) &&
        (n = P(n)),
        super.AppendText(n, t));
    }
  };
function Ot(e) {
  let t = e.trim();
  return (
    t.startsWith(`{STEAM_CLAN_IMAGE}`) || t.startsWith(`{STEAM_CLAN_LOC_IMAGE}`)
  );
}
var kt =
  /^(#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})|[a-z-]+\([^;{}]*\)|[a-z]+)$/i;
function At(e) {
  return e ? kt.test(e.trim()) : !1;
}
function B(e, t) {
  return At(e) ? e : t;
}
var jt = `NiXfRuagfO4-`;
function Mt(e) {
  let { inputType: t, id: n, bApplyUserContentPref: r } = e,
    i = t == `bundle` ? `bundle` : t == `sub` ? `sub` : `game`,
    a = d(n, i),
    { data: o } = I(a),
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
      return (0, z.jsx)(`div`, {
        className: A(jt, `AppSummaryWidgetCtn`),
        children: D(
          e,
          (0, z.jsx)(`a`, { href: j.STORE_BASE_URL + `account/preferences/` }),
        ),
      });
    }
  }
  return (0, z.jsx)(`div`, {
    className: A(jt, `AppSummaryWidgetCtn`),
    children: (0, z.jsx)(ae, {
      id: n,
      type: i,
      bShowDemoButton: o.type == 1,
      bAllowTwoLinesForHeader: !0,
      bPreferAssetWithoutOverride: !1,
    }),
  });
}
var V =
    /(?:steamcommunity\.com|valve\.org\/community|community\.\S+\.steam\.dev|steam\.dev\/community)\/(games|app|ogg|gid|groups)\/(\w+)\/partnerevents\/view\/(\d+)/i,
  H =
    /(?:steampowered\.com|valve\.org\/store|store\.\S+\.steam\.dev|steam\.dev\/store|store\.steamchina\.com)\/(?:news|newshub)\/(group|app)\/(\w+)\/view\/(\d+)/i,
  U =
    /(?:steamcommunity\.com|valve\.org\/community|steam\.dev\/community|community\.\S+\.steam\.dev|my\.steamchina\.com)\/(games|app|ogg|gid|groups)\/(\w+)\/(?:announcements\/detail|partnerevents\/view_old_announcement)\/(\d+)/i;
function Nt(e, t) {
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
function Pt(e, t, n, a, o) {
  let s = i(),
    c = St();
  return r(It(s, c, e, t, n, a, o)).data ?? void 0;
}
function Ft(e, t, n, r, i) {
  return [`useEventImageForSizeAsArrayWithFallback`, e?.GID, t, n, r, i];
}
function It(e, t, n, r, i, a, o) {
  return {
    queryKey: Ft(n, r, i, a, o),
    enabled: n && !!n.GID,
    queryFn: async () => {
      if (!n) return null;
      let s = [];
      if (!n.BImageNeedScreenshotFallback(r, i)) {
        let o = await e.ensureQueryData(E(e, t, n, r, i, a));
        if ((o && s.push(o), a != p.full)) {
          let a = await e.ensureQueryData(E(e, t, n, r, i, p.full));
          a && s.push(a);
        }
      }
      if (!o && s.length == 0) {
        let r = await e.ensureQueryData(Ye(e, t, n));
        r && s.push(r);
      }
      return s;
    },
  };
}
function Lt({ clanSteamID: e, strVanity: t, strGroupVanity: n }) {
  let r = t !== void 0 || n !== void 0,
    { data: i, isPending: a } = _(
      r ? (t ?? n ?? ``) : ``,
      t === void 0 ? `group` : `store`,
    );
  if (!r) return e?.GetAccountID();
  if (!a) return i?.clanAccountID ?? null;
}
function Rt(e) {
  let { appid: t, announcementGID: n, eventGID: r, strURL: i } = e,
    a = Lt(e),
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
    f = m(t || l?.appid || void 0),
    { data: p } = I(f);
  if (c || d || l === null) return o(i);
  if (u || !l) return (0, z.jsx)(oe, {});
  let h = M(j.LANGUAGE),
    g = l.GetNameWithFallback(h),
    _ = l.GetSubTitleWithSummaryFallback(h),
    v = p?.name,
    y = ct(l.GetStartTimeAndDateUnixSeconds());
  return (0, z.jsxs)(te, {
    eventModel: l,
    route: ee.k_eView,
    className: b.Box,
    "data-modal-content-sizetofit": !0,
    "data-appid": t,
    children: [
      (0, z.jsx)(zt, { ...e, event: l }),
      (0, z.jsxs)(pe, {
        children: [
          (0, z.jsxs)(_e, {
            children: [
              O(
                l.type == 28
                  ? `#EventDisplay_Share_Announcement`
                  : `#EventDisplay_Share_Event`,
                v ?? ``,
              ),
              (0, z.jsx)(he, { children: y }),
            ],
          }),
          (0, z.jsx)(T, {
            children: (0, z.jsx)(`div`, { className: b.Type, children: g }),
          }),
          (0, z.jsx)(xe, { children: _ }),
        ],
      }),
    ],
  });
}
function zt(e) {
  let {
      event: t,
      fnFilterImageURLsForKnownFailures: n,
      fnImageFailureCallback: r,
    } = e,
    i = Pt(t, `capsule`, M(j.LANGUAGE), p.capsule_main) ?? [];
  return (
    i && n && (i = n(i)),
    (0, z.jsx)(y, {
      className: b.Preview,
      rgSources: i ?? [],
      onIncrementalError: (e, t, n) => r && r(t),
    })
  );
}
var W =
    /(?:steampowered\.com|store\.steamchina\.com|store[\w-]*\.(?:[\w.-]+\.)?(?:steam\.dev|valve\.org)|valve\.org\/store)\/(app|bundle|sub)\/(\d+)/i,
  Bt = [`store.steampowered.com`, `store.steamchina.com`],
  Vt = [`steampowered.com`, `steamcommunity.com`],
  G = [`steamchina.com`],
  Ht = [`steam.dev`, `valve.org`];
function K(e, t) {
  return t.some((t) => e == t || e.endsWith(`.${t}`));
}
function q(e) {
  let t = F(e).toLocaleLowerCase(),
    n = F(j.STORE_BASE_URL).toLocaleLowerCase(),
    r = F(j.COMMUNITY_BASE_URL).toLocaleLowerCase();
  return t == n || t == r
    ? !0
    : Bt.includes(n)
      ? K(t, K(n, G) ? G : Vt)
      : K(t, [...Vt, ...G, ...Ht]);
}
function Ut(e) {
  if (q(e)) return Wt(e);
}
function Wt(e) {
  let t = new RegExp(W).exec(e);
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
function Gt(e) {
  return !!e && (e.GetEventType() == 36 || e.GetEventType() == 20);
}
function Kt(e) {
  let t = Gt(e),
    n = t ? e.clanSteamID.GetAccountID() : void 0,
    { data: r, isLoading: i } = v(n),
    { data: o, isLoading: s } = a(n);
  if (!t) return null;
  if (!(i || s)) return !o || !r || !l(e, r) ? null : (o.appids ?? []);
}
function qt(e, t) {
  return e === null || (t.length > 0 && t.every((t) => e.includes(t)));
}
function Jt(e, t) {
  let n = Kt(t);
  if (e.appid === void 0) return !0;
  if (!(e.appid > 0)) return !1;
  if (n !== void 0) return qt(n, [e.appid]);
}
function Yt({ link: e, strURL: t, eventModel: n, bAnnouncement: r }) {
  let i = Jt(e, n);
  if (i === void 0) return null;
  if (!i) return o(t, n);
  let a =
    e.strClanSteamID64 === void 0
      ? e.clanAccountID === void 0
        ? void 0
        : N.InitFromClanID(e.clanAccountID, j.EUNIVERSE)
      : new N(e.strClanSteamID64);
  return (0, z.jsx)(Rt, {
    appid: e.appid,
    clanSteamID: a,
    strVanity: e.strOGGVanity,
    strGroupVanity: e.strGroupVanity,
    eventGID: r ? void 0 : e.eventGID,
    announcementGID: r ? e.eventGID : void 0,
    strURL: t,
  });
}
function J(e, t, n, r = !1) {
  if (q(t)) {
    let i = Nt(e, t);
    if (i)
      return (0, z.jsx)(Yt, {
        link: i,
        strURL: t,
        eventModel: n?.event,
        bAnnouncement: r,
      });
  }
  return o(t, n?.event);
}
function Y(e, t) {
  return J(H, e, t);
}
function Xt(e, t) {
  return J(V, e, t);
}
function Zt(e, t) {
  return J(U, e, t, !0);
}
var Qt = /community.+sharedfiles\/filedetails\/\?id=\d+/i;
function $t(e) {
  if (!Qt.test(e)) return;
  let t = e.split(`?`);
  if (t.length == 2) return new URLSearchParams(t[1]).get(`id`) ?? void 0;
}
function en(e) {
  let { sharedFileID: t } = e,
    { data: n } = ge(t),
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
  return (0, z.jsx)(Ct, {
    strURL: a,
    strTitle: i.title,
    strPreviewURL: i.previewurl,
    strType: i.type,
    strDescription: i.description,
    author:
      o &&
      ht(`#EventEditor_Author`, (0, z.jsx)(ye, { children: i.personnaname })),
    publishedfileid: t,
    appid: i.appid,
    bSizeToFit: i.bSizeToFit,
  });
}
var tn = `x-q4pa21GtQ-`,
  nn = `jjfjy77nkEg-`,
  rn = `xk1sG-uqpwY-`,
  an = `XZqUhfrxufg-`,
  on = `h4V9nI3kyqU-`,
  sn = `gCqj4CIOecY-`,
  cn = /sketchfab\.com\/(?:models\/(?:[^/\s]+-)?)([a-z0-9]{32})/i;
function ln(e) {
  return [`sketchfab_oembed`, e];
}
function un(e) {
  return `https://sketchfab.com/oembed?url=https://sketchfab.com/models/${encodeURIComponent(e)}`;
}
function dn(e) {
  return {
    queryKey: ln(e),
    queryFn: async () => {
      let t = await fetch(un(e));
      if (t.status === 404) return null;
      if (!t.ok) throw Error(`sketchfab oembed returned ${t.status}`);
      return await t.json();
    },
    enabled: !0,
    staleTime: 36e5,
    retry: !1,
  };
}
function fn(e) {
  return r(dn(e));
}
function pn(e) {
  let { modelID: t } = e,
    [n, r] = R.useState(!0),
    { data: i } = fn(t);
  if (n) {
    let e = () => r(!1);
    return (0, z.jsxs)(`div`, {
      className: rn,
      role: `button`,
      tabIndex: 0,
      onClick: e,
      onKeyDown: (t) => {
        (t.key === `Enter` || t.key === ` `) && (t.preventDefault(), e());
      },
      children: [
        i?.thumbnail_url &&
          (0, z.jsx)(`img`, {
            className: `FFbDls5-Ssk-`,
            src: i.thumbnail_url,
            alt: i.title,
          }),
        (0, z.jsx)(`img`, { className: tn, alt: `` }),
        (0, z.jsxs)(`div`, {
          className: an,
          children: [
            (0, z.jsxs)(`div`, {
              className: on,
              children: [
                (0, z.jsx)(`span`, {
                  className: sn,
                  children: O(`#EventDisplay_Sketchfab`),
                }),
                i?.title && (0, z.jsxs)(`div`, { children: [i.title, `\xA0`] }),
              ],
            }),
            i?.author_name &&
              (0, z.jsx)(`div`, {
                className: `-r4s23p52-0-`,
                children: i.author_name,
              }),
          ],
        }),
      ],
    });
  }
  return (0, z.jsx)(`div`, {
    className: nn,
    children: (0, z.jsx)(`iframe`, {
      className: nn,
      title: i?.title ?? t,
      src: `https://sketchfab.com/models/${encodeURIComponent(t)}/embed?autostart=1`,
      frameBorder: 0,
      allowFullScreen: !0,
    }),
  });
}
var mn =
  /(?:steampowered\.com|valve\.org\/store|steam\.dev\/store|store\.[\w.-]+\.steam\.dev|store\.steamchina\.com)\/points\/shop\/.*reward\/(\d+)$/i;
function hn(e) {
  let t = mn.exec(e),
    n = t ? Number(t[1]) : 0;
  return n > 0 ? n : void 0;
}
function gn(e) {
  return q(e) ? hn(e) : void 0;
}
var _n = `_8mFolns3-hw-`;
function vn(e) {
  let { defid: t } = e,
    n = yr(t);
  if (!n || !n.community_item_data) return null;
  let r = n.appid,
    i = n.community_item_data.item_image_large,
    a = `${j.MEDIA_CDN_COMMUNITY_URL}images/items/${r}/${i}`;
  return (0, z.jsx)(`div`, {
    className: _n,
    children: (0, z.jsx)(pt, {
      toolTipContent: n.community_item_data.item_description,
      children: (0, z.jsx)(`img`, {
        src: a,
        alt: n.community_item_data.item_title,
      }),
    }),
  });
}
var yn = /:\/\/medal.tv\/(?:clip|clips)\/([a-z0-9]+)/i,
  bn = /twitter\.com\/(\w+)(\/?)$/i,
  xn = /twitter\.com\/hashtag\/(\w+)(\/?)$/i,
  Sn = /twitch\.tv\/(\w+)(\/?)$/i,
  Cn =
    /(?:steamcommunity\.com|valve\.org\/community|steam\.dev\/community|community\.\S+\.steam\.dev|my\.steamchina\.com)\/id\/(\w+)(\/?)$/i;
function X() {
  return j.EREALM === vt.k_ESteamRealmChina;
}
var wn = new Map();
function Tn() {
  let e = j.EREALM,
    t = wn.get(e);
  return (
    t ||
      ((t = X()
        ? [
            { urlRegExp: new RegExp(W), fnBBComponent: jn },
            { urlRegExp: new RegExp(V), fnBBComponent: Xt },
            { urlRegExp: new RegExp(H), fnBBComponent: Y },
            { urlRegExp: new RegExp(U), fnBBComponent: Zt },
            { urlRegExp: new RegExp(Cn), fnBBComponent: Ln },
          ]
        : [
            {
              urlRegExp: new RegExp(/youtu.be|youtube.com/i),
              fnBBComponent: De,
            },
            { urlRegExp: new RegExp(Qt), fnBBComponent: An },
            { urlRegExp: new RegExp(W), fnBBComponent: jn },
            { urlRegExp: new RegExp(V), fnBBComponent: Xt },
            { urlRegExp: new RegExp(H), fnBBComponent: Y },
            { urlRegExp: new RegExp(U), fnBBComponent: Zt },
            { urlRegExp: new RegExp(yn), fnBBComponent: On },
            { urlRegExp: new RegExp(cn), fnBBComponent: kn },
            { urlRegExp: new RegExp(bn), fnBBComponent: Pn },
            { urlRegExp: new RegExp(xn), fnBBComponent: Fn },
            { urlRegExp: new RegExp(Sn), fnBBComponent: In },
            { urlRegExp: new RegExp(Cn), fnBBComponent: Ln },
            { urlRegExp: new RegExp(mn), fnBBComponent: Nn },
          ]),
      wn.set(e, t)),
    t
  );
}
function En(e) {
  return Tn().find((t) => !!t.urlRegExp.exec(e));
}
function Dn(e) {
  return R.useMemo(() => En(e), [e]);
}
function On(e, t) {
  if (X()) return null;
  let n = new RegExp(yn).exec(e);
  if (n && n.length > 1) {
    let e = n[1];
    if (e?.length > 0) {
      let n =
        `https://medal.tv/clip/` +
        e +
        `/?autoplay=0&donate=0` +
        (t && t.event ? `&steamappid=` + t.event.appid : ``);
      return (0, z.jsx)(`iframe`, {
        className: Je,
        src: n,
        title: e,
        frameBorder: 0,
        allow: `autoplay`,
      });
    }
  }
  return o(e, t?.event);
}
function kn(e, t) {
  let n = new RegExp(cn).exec(e);
  if (n && n.length > 1) {
    let e = n[1];
    if (e && e.length > 1) return (0, z.jsx)(pn, { modelID: e });
  }
  return o(e, t?.event);
}
function An(e, t) {
  let n = $t(e);
  return n === void 0 ? o(e, t?.event) : (0, z.jsx)(en, { sharedFileID: n });
}
function jn(e, t) {
  let n = Ut(e);
  return n
    ? (0, z.jsx)(Mn, {
        eventModel: t?.event,
        inputID: n.id,
        inputType: n.strItemType,
        fallbackUrl: e,
      })
    : o(e, t?.event);
}
function Mn(e) {
  let { inputID: t, inputType: n, eventModel: r, fallbackUrl: i } = e,
    a = u(t, n),
    { data: s } = I(a),
    c = Kt(r),
    l;
  return (
    c === null
      ? (l = !0)
      : c && s && (l = qt(c, s.appid ? [s.appid] : (s.included_appids ?? []))),
    l === void 0
      ? null
      : l
        ? (0, z.jsx)(Mt, { id: t, inputType: n, bApplyUserContentPref: !0 })
        : o(i, r)
  );
}
function Nn(e, t) {
  let n = gn(e);
  return n
    ? (0, z.jsx)(`div`, {
        className: A(Be),
        children: (0, z.jsx)(vn, { defid: n, url: e }),
      })
    : o(e, t?.event);
}
function Pn(e, t) {
  return X() ? null : Z(e, (0, z.jsx)(k, {}), `@`, t);
}
function Fn(e, t) {
  return X() ? null : Z(e, (0, z.jsx)(k, {}), `#`, t);
}
function In(e, t) {
  return X() ? null : Z(e, (0, z.jsx)(it, {}), void 0, t);
}
function Ln(e, t) {
  return Z(e, (0, z.jsx)(dt, {}), void 0, t);
}
function Z(e, t, n, r) {
  let i,
    a = e.endsWith(`/`) ? e.length - 1 : e.length,
    s = e.lastIndexOf(`/`, a - 1);
  (s != -1 && s + 1 < e.length && (i = e.substring(s + 1, a)),
    n && i && (i = n + i));
  let c = o(e, r?.event, i ?? e);
  return (0, z.jsxs)(`div`, {
    className: Re,
    children: [(0, z.jsx)(`div`, { className: Ve, children: t }), c],
  });
}
function Rn(e) {
  switch (e) {
    case `button`:
      return A(Ue, `LinkButton`);
    case `pill`:
      return A(Ke, `LinkPill`);
    default:
      return A(Le, `Link`);
  }
}
function zn(e, t, n) {
  let r;
  return (
    (e == `button` || e == `pill`) && t && (r = { backgroundColor: t }),
    (e == `button` || e == `pill`) && n && (r = { ...(r ?? {}), color: n }),
    r
  );
}
function Bn(e, t) {
  let n = (
    typeof e == `string`
      ? e
      : Array.isArray(e) && e.length == 1 && typeof e[0] == `string`
        ? e[0]
        : void 0
  )?.trim();
  return !n || !t || n != t.trim();
}
function Vn(e) {
  let t = be(w(e.args) || w(e.args, `href`)),
    n = w(e.args, `style`),
    r = w(e.args, `id`),
    i = B(w(e.args, `buttoncolor`) || w(e.args, `bgcolor`), void 0),
    a = B(w(e.args, `labelcolor`) || w(e.args, `color`), void 0),
    o = Rn(n),
    s = e.context.event,
    l = f(t, e.language, s?.rtime32_last_modified),
    u = Dn(Bn(e.children, t) ? `` : (t ?? ``));
  if (u && t) return u.fnBBComponent(t, { event: e.context.event });
  if (l === void 0 || l == null) return e.children || ``;
  t = typeof l == `string` ? l : l[1];
  let d = zn(n, i, a);
  return typeof t == `string` && t.length > 0 && t[0] == `#`
    ? (0, z.jsx)(st, { className: o, href: t, style: d, children: e.children })
    : t == `steam://settings/account`
      ? (0, z.jsx)(nt, {
          className: o,
          href: `steam://settings/account`,
          children: e.children,
        })
      : (0, z.jsx)(c, {
          className: o,
          url: t,
          event: e.context.event,
          id: r,
          style: d,
          children: e.children,
        });
}
function Hn(e) {
  let t = w(e.args, `href`),
    n = Dn(t);
  return n
    ? n.fnBBComponent(t, { event: e.context.event })
    : (0, z.jsx)(Vn, { ...e });
}
var Un = `v87a6zGhXmo-`,
  Wn = `XkrNZp-zaXw-`,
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
function Gn(e) {
  let {
      embedStyle: t,
      appid: n,
      color: r,
      bgcolor: i,
      children: a,
      trailerBaseID: o,
      subtitles: s,
    } = e,
    [c, l] = (0, R.useState)(!1),
    u = (0, R.useMemo)(() => ({ appid: n }), [n]);
  switch (t) {
    case `button`:
    case `pill`:
      return (0, z.jsxs)(z.Fragment, {
        children: [
          (0, z.jsxs)(`button`, {
            type: `button`,
            className: A({ [Un]: t == `pill`, [Wn]: t == `button` }),
            onClick: () => l(!0),
            style: { color: r, backgroundColor: i },
            children: [(0, z.jsx)(at, {}), a || O(`#EventEmail_WatchNow`)],
          }),
          (0, z.jsx)(Qe, {
            id: u,
            bShowModal: c,
            trailerBaseID: o,
            hideModal: () => l(!1),
          }),
        ],
      });
    default:
    case `full`:
      return (0, z.jsx)(Kn, { ...e });
  }
}
function Kn(e) {
  let { appid: t, trailerBaseID: n } = e,
    r = m(t),
    { data: i } = I(r),
    [a, o] = (0, R.useState)(() =>
      !t || !n ? O(`#TrailerPlayer_ID_NotProvided`) : null,
    ),
    s = ot(r),
    c = (0, R.useMemo)(
      () => (s ? s.find((e) => e.trailer_base_id === n) : null),
      [s, n],
    );
  return (
    (0, R.useEffect)(() => {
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
        ? (0, z.jsx)(`div`, { className: ne, children: a })
        : null
      : c
        ? (0, z.jsx)(qn, { trailerToPlay: c })
        : (0, z.jsx)(oe, { string: O(`#Loading`), size: `small` })
  );
}
function qn(e) {
  let { trailerToPlay: t } = e,
    {
      rgDashTrailers: n,
      rgHlsTrailers: r,
      strCaptionManufest: i,
    } = (0, R.useMemo)(() => {
      let { rgDashTrailers: e, rgHlsTrailers: n } = ut(t);
      return { rgDashTrailers: e, rgHlsTrailers: n, strCaptionManufest: lt(t) };
    }, [t]);
  return n?.length == 0
    ? null
    : (0, z.jsx)(`div`, {
        className: Ze,
        children: (0, z.jsx)(Xe, {
          dashManifests: n || [],
          hlsManifest: (r.length > 0 && r?.[0]) || ``,
          screenshot: tt(t),
          altText: t.trailer_name,
          muteWhenAutoplayBlocked: !0,
          captionManifest: i,
        }),
      });
}
function Jn(e) {
  let t = xt(),
    n = g(940),
    r = String(w(e.args, `autoadvance`)).toLowerCase() === `true`,
    i = R.useContext(h);
  return (0, z.jsx)(h.Provider, {
    value: i || !n,
    children: (0, z.jsx)($e, {
      hideArrows: !n,
      hidePips: t,
      visibleElements: 1,
      useTestScrollbar: !1,
      bLazyRenderChildren: !0,
      screenIsWide: n,
      bAutoAdvance: r,
      className: We,
      children: e.children,
    }),
  });
}
var Yn = `FQV2hlT8BYs-`;
function Xn(e) {
  let { strURL: t, children: n } = e;
  return (typeof t == `string` ? !L(t) : t.some((e) => !L(e)))
    ? (0, z.jsx)(Zn, { children: n })
    : (0, z.jsx)(z.Fragment, { children: n });
}
function Zn(e) {
  let { children: t } = e;
  return Ie()
    ? (0, z.jsx)(z.Fragment, { children: t })
    : (0, z.jsx)(`div`, {
        className: Yn,
        children: D(
          `#Image_Externally_Hosted_Hidden`,
          (0, z.jsx)(`a`, {
            href: j.STORE_BASE_URL + `account/cookiepreferences`,
          }),
        ),
      });
}
var Qn = null;
function $n() {
  return (
    (Qn ??= new Map([
      [`url`, { Constructor: Vn, autocloses: !1 }],
      [`dynamiclink`, { Constructor: Hn, autocloses: !1 }],
      [
        `h1`,
        { Constructor: C(Fe, He), autocloses: !1, skipFollowingNewline: !0 },
      ],
      [
        `h2`,
        { Constructor: C(Ee, Ge), autocloses: !1, skipFollowingNewline: !0 },
      ],
      [
        `h3`,
        { Constructor: C(Pe, ze), autocloses: !1, skipFollowingNewline: !0 },
      ],
      [`quote`, { Constructor: C(ue, qe), autocloses: !1 }],
      [`list`, { Constructor: le, autocloses: !1, skipInternalNewline: !0 }],
      [`olist`, { Constructor: Se, autocloses: !1, skipInternalNewline: !0 }],
      [`*`, { Constructor: Ne, autocloses: !0, skipInternalNewline: !0 }],
      [`p`, { Constructor: de, autocloses: !1, skipFollowingNewline: !0 }],
      [`img`, { Constructor: er, autocloses: !1 }],
      [`previewyoutube`, { Constructor: ve, autocloses: !1 }],
      [`looping_media`, { Constructor: Ce, autocloses: !1 }],
      [`video`, { Constructor: me, autocloses: !1 }],
      [`youtubeorvideo`, { Constructor: Oe, autocloses: !1 }],
      [`trailer`, { Constructor: nr, autocloses: !1 }],
      [
        `speaker`,
        {
          Constructor: rr,
          autocloses: !1,
          skipInternalNewline: !0,
          allowWrapTextForCopying: !0,
        },
      ],
      [`docimg`, { Constructor: tr, autocloses: !1 }],
      [`carousel`, { Constructor: Jn, autocloses: !1 }],
    ])),
    Qn
  );
}
function er(e) {
  let { showErrorInfo: t, event: n } = e.context,
    r = w(e.args, `src`) || e.children?.toString();
  ((r ||= w(e.args)), (r = be(r ?? ``) || void 0));
  let i = w(e.args, `style`) === `inline`,
    a = f(r, e.language, n?.rtime32_last_modified);
  if (a == null) return null;
  if (typeof a == `string`) {
    r = a;
    let e;
    return (
      (e = !L(r)),
      n?.BHasTag(`auto_rssfeed`) && (e = !1),
      t
        ? (0, z.jsx)(ie, {
            className: A({ [x]: i }),
            src: r,
            crossOrigin: e ? `anonymous` : void 0,
          })
        : ((r = P(r)),
          (0, z.jsx)(Xn, {
            strURL: r,
            children: (0, z.jsx)(re, {
              className: A({ [x]: i }),
              src: r,
              crossOrigin: e ? `anonymous` : void 0,
            }),
          }))
    );
  }
  return (0, z.jsx)(Xn, {
    strURL: a,
    children: (0, z.jsx)(y, { rgSources: a }),
  });
}
function tr(e) {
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
    (0, z.jsx)(y, { rgSources: r, alt: n })
  );
}
function nr(e) {
  let t = $(e.args, `appid`, e.context.event?.appid ?? 0),
    n = $(e.args, `trailerid`, 0),
    r = w(e.args, `style`)?.toLocaleLowerCase() ?? Q.k_TrailerAsFull;
  r = Object.values(Q).includes(r) ? r : Q.k_TrailerAsFull;
  let i = B(e.args.color, `black`),
    a = B(e.args.bgcolor, `white`),
    o = fe(e.args);
  return (0, z.jsx)(Gn, {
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
function rr(e) {
  let t = w(e.args, `name`),
    n = w(e.args, `title`),
    r = w(e.args, `company`),
    i = w(e.args, `photo`);
  return e.context.bShowShortSpeakerInfo
    ? (0, z.jsx)(Ae, {
        name: t,
        title: n,
        company: r,
        photo: i,
        bio: e.children,
      })
    : (0, z.jsx)(je, {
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
var ir = null;
function ar() {
  return (
    (ir ??= new Map([
      ...Array.from(we.entries()),
      ...Array.from($n().entries()),
    ])),
    ir
  );
}
var or = R.createContext(null);
function sr() {
  return R.useContext(or) ?? ar();
}
function cr(e) {
  let t = sr(),
    n = R.useMemo(
      () =>
        new Map([
          ...Array.from(t.entries()),
          ...Array.from(e.dictionary.entries()),
        ]),
      [t, e.dictionary],
    );
  return (0, z.jsx)(or.Provider, { value: n, children: e.children });
}
function lr(e) {
  let {
      text: t,
      languageOverride: n,
      event: r,
      showErrorInfo: i,
      bShowShortSpeakerInfo: a,
    } = e,
    o = Tn(),
    s = R.useCallback(
      (e) => new Dt(new Et(new wt(new ke(new Me()), e, o, { event: r })), e),
      [r, o],
    ),
    c = sr();
  return R.useMemo(() => new se(c, s, n || j.LANGUAGE), [c, s, n]).ParseBBCode(
    t,
    { showErrorInfo: i, event: r, bShowShortSpeakerInfo: a, bbcode: t },
  );
}
async function ur(e, t) {
  let { rgDefIDs: n, strCategory: r, itemClass: i } = t,
    a = await et.QueryRewardItems(e, {
      definitionids: n,
      community_item_classes: i ? [i] : void 0,
      filter_match_any_category_tags: r ? [r] : void 0,
    });
  if (!a.BSuccess())
    throw Error(`LoyaltyRewards.QueryRewardItems answered ` + a.GetEResult());
  return a.Body().toObject().definitions ?? [];
}
var dr;
function fr() {
  let e = rt();
  return e
    ? e.GetAnonymousServiceTransport()
    : ((dr ||= yt(new ft(j.WEBAPI_BASE_URL))),
      dr.GetAnonymousServiceTransport());
}
async function pr(e) {
  return ur(fr(), e);
}
var mr = 36e5;
function hr(e) {
  return [`LoyaltyRewardDef`, e];
}
function gr(e, t) {
  return [`LoyaltyRewardDefsByCategoryAndClass`, e, t];
}
function _r(e) {
  return {
    queryKey: hr(e),
    queryFn: async () => {
      let t = await pr({ rgDefIDs: [e] }),
        n = t.length == 1 ? t[0] : void 0;
      if (!n)
        throw Error(
          `Asked for point shop item ${e} and got ${t.length} items back, wanted exactly one.`,
        );
      return n;
    },
    enabled: e > 0,
    staleTime: mr,
    retry: !1,
  };
}
function vr(e, t) {
  return {
    queryKey: gr(e, t),
    queryFn: () => pr({ strCategory: e, itemClass: t }),
    enabled: !!(e && t),
    staleTime: mr,
    retry: !1,
  };
}
function yr(e) {
  let { data: t } = r(_r(e));
  return t;
}
function br(e, t) {
  let n = i(),
    { data: a } = r(vr(e, t));
  return (
    (0, R.useEffect)(() => {
      a?.forEach((e) => {
        e.defid !== void 0 && n.setQueryData(hr(e.defid), e);
      });
    }, [a, n]),
    a
  );
}
export { Pt as a, Ct as c, $ as i, cr as n, Mt as o, lr as r, B as s, br as t };
