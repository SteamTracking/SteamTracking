/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import { It as t, dt as n, ot as r, ut as i } from "./chunk~01cfc309bf.js";
import {
  Js as a,
  cn as o,
  gr as s,
  it as c,
  nr as l,
  rr as u,
  vr as d,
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
  $y as tt,
  AS as D,
  Ar as nt,
  Fc as O,
  Fx as rt,
  IS as it,
  Qc as k,
  Qy as A,
  Uy as at,
  Wv as j,
  Wx as ot,
  Xr as st,
  Zc as M,
  _c as N,
  _l as ct,
  au as lt,
  ay as ut,
  bv as dt,
  cb as P,
  cu as ft,
  ds as pt,
  du as mt,
  ec as ht,
  ex as gt,
  fb as _t,
  gc as vt,
  ku as yt,
  mu as bt,
  ou as xt,
  rl as F,
  rx as I,
  sb as L,
  yb as St,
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
    m_LinkFilter = rt;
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
          (i || super.AppendNode(l(r)),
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
        (n = F(n)),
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
    a = s(n, i),
    { data: o } = j(a),
    { data: c, isPending: l } = ut(r ? a : void 0);
  if (!o) return null;
  if (r) {
    if (l) return null;
    if (c?.filter_failure == 40 || c?.filter_failure == 50) {
      let e = `#StoreCapsule_App_Excluded`;
      switch (t) {
        case `sub`:
          e = `#StoreCapsule_Package_Excluded`;
          break;
        case `bundle`:
          e = `#StoreCapsule_Bundle_Excluded`;
      }
      return (0, z.jsx)(`div`, {
        className: O(jt, `AppSummaryWidgetCtn`),
        children: P(
          e,
          (0, z.jsx)(`a`, { href: I.STORE_BASE_URL + `account/preferences/` }),
        ),
      });
    }
  }
  return (0, z.jsx)(`div`, {
    className: O(jt, `AppSummaryWidgetCtn`),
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
    c = dt();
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
    s = a === null,
    {
      data: c,
      isPending: u,
      isError: d,
    } = o(
      s
        ? void 0
        : {
            clanAccountID: a ?? void 0,
            appid: t,
            eventGID: r,
            announcementGID: n,
          },
    ),
    f = m(t || c?.appid || void 0),
    { data: p } = j(f);
  if (s || d || c === null) return l(i);
  if (u || !c) return (0, z.jsx)(oe, {});
  let h = D(I.LANGUAGE),
    g = c.GetNameWithFallback(h),
    _ = c.GetSubTitleWithSummaryFallback(h),
    v = p?.name,
    y = St(c.GetStartTimeAndDateUnixSeconds());
  return (0, z.jsxs)(te, {
    eventModel: c,
    route: ee.k_eView,
    className: b.Box,
    "data-modal-content-sizetofit": !0,
    "data-appid": t,
    children: [
      (0, z.jsx)(zt, { ...e, event: c }),
      (0, z.jsxs)(pe, {
        children: [
          (0, z.jsxs)(_e, {
            children: [
              L(
                c.type == 28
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
    i = Pt(t, `capsule`, D(I.LANGUAGE), p.capsule_main) ?? [];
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
  let t = k(e).toLocaleLowerCase(),
    n = k(I.STORE_BASE_URL).toLocaleLowerCase(),
    r = k(I.COMMUNITY_BASE_URL).toLocaleLowerCase();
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
  if (r > 0 && bt(n))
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
  if (!(i || s)) return !o || !r || !c(e, r) ? null : (o.appids ?? []);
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
  if (!i) return l(t, n);
  let a =
    e.strClanSteamID64 === void 0
      ? e.clanAccountID === void 0
        ? void 0
        : A.InitFromClanID(e.clanAccountID, I.EUNIVERSE)
      : new A(e.strClanSteamID64);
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
  return l(t, n?.event);
}
function Xt(e, t) {
  return J(H, e, t);
}
function Zt(e, t) {
  return J(V, e, t);
}
function Qt(e, t) {
  return J(U, e, t, !0);
}
var $t = /community.+sharedfiles\/filedetails\/\?id=\d+/i;
function en(e) {
  if (!$t.test(e)) return;
  let t = e.split(`?`);
  if (t.length == 2) return new URLSearchParams(t[1]).get(`id`) ?? void 0;
}
function tn(e) {
  let { sharedFileID: t } = e,
    { data: n } = ge(t),
    r = I.COMMUNITY_BASE_URL + `sharedfiles/filedetails/?id=`,
    i = n ?? {
      sharedfileid: t,
      title: L(`#Loading`),
      description: ``,
      type: ``,
      previewurl: ``,
      appid: 0,
      url: r + t,
    },
    a = ot(i.url) ? r + i.url : i.url,
    o = i.personnaname !== void 0 && i.personnaname.length > 0;
  return (0, z.jsx)(Ct, {
    strURL: a,
    strTitle: i.title,
    strPreviewURL: i.previewurl,
    strType: i.type,
    strDescription: i.description,
    author:
      o &&
      _t(`#EventEditor_Author`, (0, z.jsx)(ye, { children: i.personnaname })),
    publishedfileid: t,
    appid: i.appid,
    bSizeToFit: i.bSizeToFit,
  });
}
var nn = `x-q4pa21GtQ-`,
  rn = `jjfjy77nkEg-`,
  an = `xk1sG-uqpwY-`,
  on = `XZqUhfrxufg-`,
  sn = `h4V9nI3kyqU-`,
  cn = `gCqj4CIOecY-`,
  ln = /sketchfab\.com\/(?:models\/(?:[^/\s]+-)?)([a-z0-9]{32})/i;
function un(e) {
  return [`sketchfab_oembed`, e];
}
function dn(e) {
  return `https://sketchfab.com/oembed?url=https://sketchfab.com/models/${encodeURIComponent(e)}`;
}
function fn(e) {
  return {
    queryKey: un(e),
    queryFn: async () => {
      let t = await fetch(dn(e));
      if (t.status === 404) return null;
      if (!t.ok) throw Error(`sketchfab oembed returned ${t.status}`);
      return await t.json();
    },
    enabled: !0,
    staleTime: 36e5,
    retry: !1,
  };
}
function pn(e) {
  return r(fn(e));
}
function mn(e) {
  let { modelID: t } = e,
    [n, r] = R.useState(!0),
    { data: i } = pn(t);
  if (n) {
    let e = () => r(!1);
    return (0, z.jsxs)(`div`, {
      className: an,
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
        (0, z.jsx)(`img`, { className: nn, alt: `` }),
        (0, z.jsxs)(`div`, {
          className: on,
          children: [
            (0, z.jsxs)(`div`, {
              className: sn,
              children: [
                (0, z.jsx)(`span`, {
                  className: cn,
                  children: L(`#EventDisplay_Sketchfab`),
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
    className: rn,
    children: (0, z.jsx)(`iframe`, {
      className: rn,
      title: i?.title ?? t,
      src: `https://sketchfab.com/models/${encodeURIComponent(t)}/embed?autostart=1`,
      frameBorder: 0,
      allowFullScreen: !0,
    }),
  });
}
var hn =
  /(?:steampowered\.com|valve\.org\/store|steam\.dev\/store|store\.[\w.-]+\.steam\.dev|store\.steamchina\.com)\/points\/shop\/.*reward\/(\d+)$/i;
function gn(e) {
  let t = hn.exec(e),
    n = t ? Number(t[1]) : 0;
  return n > 0 ? n : void 0;
}
function _n(e) {
  return q(e) ? gn(e) : void 0;
}
var vn = `_8mFolns3-hw-`;
function yn(e) {
  let { defid: t } = e,
    n = yr(t);
  if (!n || !n.community_item_data) return null;
  let r = n.appid,
    i = n.community_item_data.item_image_large,
    a = `${I.MEDIA_CDN_COMMUNITY_URL}images/items/${r}/${i}`;
  return (0, z.jsx)(`div`, {
    className: vn,
    children: (0, z.jsx)(st, {
      toolTipContent: n.community_item_data.item_description,
      children: (0, z.jsx)(`img`, {
        src: a,
        alt: n.community_item_data.item_title,
      }),
    }),
  });
}
var bn = /:\/\/medal.tv\/(?:clip|clips)\/([a-z0-9]+)/i,
  xn = /twitter\.com\/(\w+)(\/?)$/i,
  Sn = /twitter\.com\/hashtag\/(\w+)(\/?)$/i,
  Cn = /twitch\.tv\/(\w+)(\/?)$/i,
  wn =
    /(?:steamcommunity\.com|valve\.org\/community|steam\.dev\/community|community\.\S+\.steam\.dev|my\.steamchina\.com)\/id\/(\w+)(\/?)$/i;
function Y() {
  return I.EREALM === it.k_ESteamRealmChina;
}
var Tn = new Map();
function En() {
  let e = I.EREALM,
    t = Tn.get(e);
  return (
    t ||
      ((t = Y()
        ? [
            { urlRegExp: new RegExp(W), fnBBComponent: Mn },
            { urlRegExp: new RegExp(V), fnBBComponent: Zt },
            { urlRegExp: new RegExp(H), fnBBComponent: Xt },
            { urlRegExp: new RegExp(U), fnBBComponent: Qt },
            { urlRegExp: new RegExp(wn), fnBBComponent: Rn },
          ]
        : [
            {
              urlRegExp: new RegExp(/youtu.be|youtube.com/i),
              fnBBComponent: De,
            },
            { urlRegExp: new RegExp($t), fnBBComponent: jn },
            { urlRegExp: new RegExp(W), fnBBComponent: Mn },
            { urlRegExp: new RegExp(V), fnBBComponent: Zt },
            { urlRegExp: new RegExp(H), fnBBComponent: Xt },
            { urlRegExp: new RegExp(U), fnBBComponent: Qt },
            { urlRegExp: new RegExp(bn), fnBBComponent: kn },
            { urlRegExp: new RegExp(ln), fnBBComponent: An },
            { urlRegExp: new RegExp(xn), fnBBComponent: Fn },
            { urlRegExp: new RegExp(Sn), fnBBComponent: In },
            { urlRegExp: new RegExp(Cn), fnBBComponent: Ln },
            { urlRegExp: new RegExp(wn), fnBBComponent: Rn },
            { urlRegExp: new RegExp(hn), fnBBComponent: Pn },
          ]),
      Tn.set(e, t)),
    t
  );
}
function Dn(e) {
  return En().find((t) => !!t.urlRegExp.exec(e));
}
function On(e) {
  return R.useMemo(() => Dn(e), [e]);
}
function kn(e, t) {
  if (Y()) return null;
  let n = new RegExp(bn).exec(e);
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
  return l(e, t?.event);
}
function An(e, t) {
  let n = new RegExp(ln).exec(e);
  if (n && n.length > 1) {
    let e = n[1];
    if (e && e.length > 1) return (0, z.jsx)(mn, { modelID: e });
  }
  return l(e, t?.event);
}
function jn(e, t) {
  let n = en(e);
  return n === void 0 ? l(e, t?.event) : (0, z.jsx)(tn, { sharedFileID: n });
}
function Mn(e, t) {
  let n = Ut(e);
  return n
    ? (0, z.jsx)(Nn, {
        eventModel: t?.event,
        inputID: n.id,
        inputType: n.strItemType,
        fallbackUrl: e,
      })
    : l(e, t?.event);
}
function Nn(e) {
  let { inputID: t, inputType: n, eventModel: r, fallbackUrl: i } = e,
    a = d(t, n),
    { data: o } = j(a),
    s = Kt(r),
    c;
  return (
    s === null
      ? (c = !0)
      : s && o && (c = qt(s, o.appid ? [o.appid] : (o.included_appids ?? []))),
    c === void 0
      ? null
      : c
        ? (0, z.jsx)(Mt, { id: t, inputType: n, bApplyUserContentPref: !0 })
        : l(i, r)
  );
}
function Pn(e, t) {
  let n = _n(e);
  return n
    ? (0, z.jsx)(`div`, {
        className: O(Be),
        children: (0, z.jsx)(yn, { defid: n, url: e }),
      })
    : l(e, t?.event);
}
function Fn(e, t) {
  return Y() ? null : X(e, (0, z.jsx)(N, {}), `@`, t);
}
function In(e, t) {
  return Y() ? null : X(e, (0, z.jsx)(N, {}), `#`, t);
}
function Ln(e, t) {
  return Y() ? null : X(e, (0, z.jsx)(vt, {}), void 0, t);
}
function Rn(e, t) {
  return X(e, (0, z.jsx)(ht, {}), void 0, t);
}
function X(e, t, n, r) {
  let i,
    a = e.endsWith(`/`) ? e.length - 1 : e.length,
    o = e.lastIndexOf(`/`, a - 1);
  (o != -1 && o + 1 < e.length && (i = e.substring(o + 1, a)),
    n && i && (i = n + i));
  let s = l(e, r?.event, i ?? e);
  return (0, z.jsxs)(`div`, {
    className: Re,
    children: [(0, z.jsx)(`div`, { className: Ve, children: t }), s],
  });
}
function zn(e) {
  switch (e) {
    case `button`:
      return O(Ue, `LinkButton`);
    case `pill`:
      return O(Ke, `LinkPill`);
    default:
      return O(Le, `Link`);
  }
}
function Bn(e, t, n) {
  let r;
  return (
    (e == `button` || e == `pill`) && t && (r = { backgroundColor: t }),
    (e == `button` || e == `pill`) && n && (r = { ...(r ?? {}), color: n }),
    r
  );
}
function Vn(e, t) {
  let n = (
    typeof e == `string`
      ? e
      : Array.isArray(e) && e.length == 1 && typeof e[0] == `string`
        ? e[0]
        : void 0
  )?.trim();
  return !n || !t || n != t.trim();
}
function Hn(e) {
  let t = be(w(e.args) || w(e.args, `href`)),
    n = w(e.args, `style`),
    r = w(e.args, `id`),
    i = B(w(e.args, `buttoncolor`) || w(e.args, `bgcolor`), void 0),
    a = B(w(e.args, `labelcolor`) || w(e.args, `color`), void 0),
    o = zn(n),
    s = e.context.event,
    c = f(t, e.language, s?.rtime32_last_modified),
    l = On(Vn(e.children, t) ? `` : (t ?? ``));
  if (l && t) return l.fnBBComponent(t, { event: e.context.event });
  if (c === void 0 || c == null) return e.children || ``;
  t = typeof c == `string` ? c : c[1];
  let d = Bn(n, i, a);
  return typeof t == `string` && t.length > 0 && t[0] == `#`
    ? (0, z.jsx)(ct, { className: o, href: t, style: d, children: e.children })
    : t == `steam://settings/account`
      ? (0, z.jsx)(nt, {
          className: o,
          href: `steam://settings/account`,
          children: e.children,
        })
      : (0, z.jsx)(u, {
          className: o,
          url: t,
          event: e.context.event,
          id: r,
          style: d,
          children: e.children,
        });
}
function Un(e) {
  let t = w(e.args, `href`),
    n = On(t);
  return n
    ? n.fnBBComponent(t, { event: e.context.event })
    : (0, z.jsx)(Hn, { ...e });
}
var Wn = `v87a6zGhXmo-`,
  Gn = `XkrNZp-zaXw-`,
  Z = (function (e) {
    return (
      (e.k_TrailerAsButton = `button`),
      (e.k_TrailerAsPill = `pill`),
      (e.k_TrailerAsFull = `full`),
      (e.k_TrailerAsPoster = `poster`),
      (e.k_TrailerAsMicro = `micro`),
      e
    );
  })({});
function Kn(e) {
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
            className: O({ [Wn]: t == `pill`, [Gn]: t == `button` }),
            onClick: () => l(!0),
            style: { color: r, backgroundColor: i },
            children: [(0, z.jsx)(pt, {}), a || L(`#EventEmail_WatchNow`)],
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
      return (0, z.jsx)(qn, { ...e });
  }
}
function qn(e) {
  let { appid: t, trailerBaseID: n } = e,
    r = m(t),
    { data: i } = j(r),
    [a, o] = (0, R.useState)(() =>
      !t || !n ? L(`#TrailerPlayer_ID_NotProvided`) : null,
    ),
    s = mt(r),
    c = (0, R.useMemo)(
      () => (s ? s.find((e) => e.trailer_base_id === n) : null),
      [s, n],
    );
  return (
    (0, R.useEffect)(() => {
      (i?.unvailable_for_country_restriction &&
        o(L(`#TrailerPlayer_CouldNotLoad`, t, n)),
        s &&
          !c &&
          o(L(`#TrailerPlayer_CouldNotLoad`, e.appid, e.trailerBaseID)));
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
        ? (0, z.jsx)(Jn, { trailerToPlay: c })
        : (0, z.jsx)(oe, { string: L(`#Loading`), size: `small` })
  );
}
function Jn(e) {
  let { trailerToPlay: t } = e,
    {
      rgDashTrailers: n,
      rgHlsTrailers: r,
      strCaptionManufest: i,
    } = (0, R.useMemo)(() => {
      let { rgDashTrailers: e, rgHlsTrailers: n } = ft(t);
      return { rgDashTrailers: e, rgHlsTrailers: n, strCaptionManufest: lt(t) };
    }, [t]);
  return n?.length == 0
    ? null
    : (0, z.jsx)(`div`, {
        className: Ze,
        children: (0, z.jsx)(Xe, {
          dashManifests: n || [],
          hlsManifest: (r.length > 0 && r?.[0]) || ``,
          screenshot: xt(t),
          altText: t.trailer_name,
          muteWhenAutoplayBlocked: !0,
          captionManifest: i,
        }),
      });
}
function Yn(e) {
  let t = gt(),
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
var Xn = `FQV2hlT8BYs-`;
function Zn(e) {
  let { strURL: t, children: n } = e;
  return (typeof t == `string` ? !M(t) : t.some((e) => !M(e)))
    ? (0, z.jsx)(Qn, { children: n })
    : (0, z.jsx)(z.Fragment, { children: n });
}
function Qn(e) {
  let { children: t } = e;
  return Ie()
    ? (0, z.jsx)(z.Fragment, { children: t })
    : (0, z.jsx)(`div`, {
        className: Xn,
        children: P(
          `#Image_Externally_Hosted_Hidden`,
          (0, z.jsx)(`a`, {
            href: I.STORE_BASE_URL + `account/cookiepreferences`,
          }),
        ),
      });
}
var $n = null;
function er() {
  return (
    ($n ??= new Map([
      [`url`, { Constructor: Hn, autocloses: !1 }],
      [`dynamiclink`, { Constructor: Un, autocloses: !1 }],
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
      [`img`, { Constructor: tr, autocloses: !1 }],
      [`previewyoutube`, { Constructor: ve, autocloses: !1 }],
      [`looping_media`, { Constructor: Ce, autocloses: !1 }],
      [`video`, { Constructor: me, autocloses: !1 }],
      [`youtubeorvideo`, { Constructor: Oe, autocloses: !1 }],
      [`trailer`, { Constructor: rr, autocloses: !1 }],
      [
        `speaker`,
        {
          Constructor: ir,
          autocloses: !1,
          skipInternalNewline: !0,
          allowWrapTextForCopying: !0,
        },
      ],
      [`docimg`, { Constructor: nr, autocloses: !1 }],
      [`carousel`, { Constructor: Yn, autocloses: !1 }],
    ])),
    $n
  );
}
function tr(e) {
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
      (e = !M(r)),
      n?.BHasTag(`auto_rssfeed`) && (e = !1),
      t
        ? (0, z.jsx)(ie, {
            className: O({ [x]: i }),
            src: r,
            crossOrigin: e ? `anonymous` : void 0,
          })
        : ((r = F(r)),
          (0, z.jsx)(Zn, {
            strURL: r,
            children: (0, z.jsx)(re, {
              className: O({ [x]: i }),
              src: r,
              crossOrigin: e ? `anonymous` : void 0,
            }),
          }))
    );
  }
  return (0, z.jsx)(Zn, {
    strURL: a,
    children: (0, z.jsx)(y, { rgSources: a }),
  });
}
function nr(e) {
  let t = w(e.args);
  if (t == null || t == null || t.length == 0) return ``;
  let n = e.children?.toString(),
    r = [];
  return (
    r.push(
      `${I.MEDIA_CDN_COMMUNITY_URL}images/steamworks_docs/${I.LANGUAGE}/${t}`,
    ),
    I.LANGUAGE != `english` &&
      r.push(`${I.MEDIA_CDN_COMMUNITY_URL}images/steamworks_docs/english/${t}`),
    (0, z.jsx)(y, { rgSources: r, alt: n })
  );
}
function rr(e) {
  let t = Q(e.args, `appid`, e.context.event?.appid ?? 0),
    n = Q(e.args, `trailerid`, 0),
    r = w(e.args, `style`)?.toLocaleLowerCase() ?? Z.k_TrailerAsFull;
  r = Object.values(Z).includes(r) ? r : Z.k_TrailerAsFull;
  let i = B(e.args.color, `black`),
    a = B(e.args.bgcolor, `white`),
    o = fe(e.args);
  return (0, z.jsx)(Kn, {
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
function ir(e) {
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
function Q(e, t, n) {
  let r = w(e, t);
  return r === void 0 || r == null ? n : Number.parseInt(r);
}
var ar = null;
function or() {
  return (
    (ar ??= new Map([
      ...Array.from(we.entries()),
      ...Array.from(er().entries()),
    ])),
    ar
  );
}
var $ = R.createContext(null);
function sr() {
  return R.useContext($) ?? or();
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
  return (0, z.jsx)($.Provider, { value: n, children: e.children });
}
function lr(e) {
  let {
      text: t,
      languageOverride: n,
      event: r,
      showErrorInfo: i,
      bShowShortSpeakerInfo: a,
    } = e,
    o = En(),
    s = R.useCallback(
      (e) => new Dt(new Et(new wt(new ke(new Me()), e, o, { event: r })), e),
      [r, o],
    ),
    c = sr();
  return R.useMemo(() => new se(c, s, n || I.LANGUAGE), [c, s, n]).ParseBBCode(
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
  let e = yt();
  return e
    ? e.GetAnonymousServiceTransport()
    : ((dr ||= tt(new at(I.WEBAPI_BASE_URL))),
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
export { Pt as a, Ct as c, Q as i, cr as n, Mt as o, lr as r, B as s, br as t };
