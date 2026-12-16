/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/
/* Third-party software licenses can be found at licenses.txt */
import { o as e, r as t, t as n } from "./chunk~f025431ab0.js";
import {
  Ft as r,
  It as i,
  Nt as a,
  X as o,
  at as s,
  c,
  ct as l,
  d as u,
  dt as d,
  et as f,
  ft as p,
  gt as m,
  ht as h,
  mt as g,
  ot as _,
  st as v,
  tt as y,
  ut as b,
} from "./chunk~01cfc309bf.js";
import { t as x } from "./chunk~68b7e78d68.js";
import {
  A as S,
  at as C,
  d as w,
  j as T,
  l as E,
  s as D,
  v as O,
  y as k,
} from "./chunk~f57d770d64.js";
import {
  A,
  C as ee,
  D as te,
  S as j,
  T as ne,
  g as re,
  m as ie,
  n as ae,
  t as oe,
  v as se,
  x as ce,
} from "./chunk~4eed35ad1f.js";
import { c as le, u as ue } from "./chunk~8c66e1c7a5.js";
import {
  a as de,
  c as fe,
  o as pe,
  r as me,
  t as he,
} from "./chunk~7b4b9eb713.js";
import { n as ge, r as _e, t as ve } from "./chunk~4c13037b22.js";
import "./chunk~8681f5c764.js";
import { a as ye, n as be, r as xe } from "./chunk~2f085f1384.js";
import { t as Se } from "./chunk~92931c6310.js";
import { i as Ce, t as we } from "./chunk~af36c62e9f.js";
import { t as Te } from "./chunk~eefd71512b.js";
import { n as Ee } from "./chunk~521597d5f9.js";
import { n as De } from "./chunk~593a6b8ddc.js";
import { A as Oe, i as ke, k as Ae } from "./chunk~2f8c67b4de.js";
import { n as je } from "./chunk~0278ae6236.js";
import { n as Me, t as Ne } from "./chunk~90b9831ad2.js";
import { n as Pe, r as Fe } from "./chunk~f162f235ea.js";
import {
  $g as Ie,
  $l as Le,
  $m as Re,
  $n as ze,
  $r as Be,
  $v as Ve,
  AS as He,
  Ad as Ue,
  An as We,
  Ao as Ge,
  At as Ke,
  Au as qe,
  Ay as Je,
  B_ as Ye,
  Bd as Xe,
  Bn as Ze,
  Bp as Qe,
  Br as $e,
  Cd as et,
  Cr as tt,
  Cy as nt,
  DS as rt,
  Dg as it,
  Dx as at,
  E_ as ot,
  Eb as M,
  Ed as st,
  Eg as ct,
  Ep as lt,
  Er as ut,
  Eu as dt,
  FS as ft,
  F_ as pt,
  Ff as mt,
  Fl as ht,
  Fr as gt,
  Fy as _t,
  GS as vt,
  Gd as yt,
  Gl as bt,
  Gr as xt,
  Gv as St,
  Gx as Ct,
  Hd as wt,
  Hn as Tt,
  Hu as Et,
  Hv as Dt,
  IS as Ot,
  I_ as kt,
  Ig as At,
  Il as jt,
  Ip as Mt,
  Iy as Nt,
  Jf as Pt,
  Jg as Ft,
  Jl as It,
  Jv as Lt,
  Jx as Rt,
  Kc as zt,
  Kp as Bt,
  Kr as Vt,
  Kt as Ht,
  LS as Ut,
  Lf as Wt,
  Ln as Gt,
  Lv as Kt,
  Lx as qt,
  MS as Jt,
  Md as Yt,
  Mg as Xt,
  Ml as Zt,
  Mn as Qt,
  Mt as $t,
  Mu as en,
  NS as N,
  Nf as tn,
  OS as nn,
  Og as rn,
  On as an,
  Ox as on,
  PS as sn,
  Pa as cn,
  Pg as ln,
  Pl as un,
  Pp as dn,
  Pv as fn,
  Qc as P,
  Qf as pn,
  Ql as mn,
  Qn as hn,
  Qv as gn,
  Rc as _n,
  Rt as vn,
  Sb as yn,
  Sd as bn,
  Sn as xn,
  Sx as F,
  Sy as Sn,
  Tg as Cn,
  Tn as wn,
  Tx as Tn,
  Ud as En,
  Ug as Dn,
  Un as On,
  Ux as kn,
  Vm as An,
  Vn as jn,
  Vr as Mn,
  Vx as Nn,
  Vy as Pn,
  Wb as Fn,
  Wc as In,
  Wg as Ln,
  Wm as Rn,
  Wo as zn,
  XS as Bn,
  Xl as Vn,
  YS as Hn,
  Yd as Un,
  Yl as Wn,
  Yn as Gn,
  Yr as Kn,
  Yx as qn,
  Zf as Jn,
  Zu as Yn,
  _b as Xn,
  _c as Zn,
  _f as Qn,
  _g as $n,
  _l as er,
  _m as tr,
  _p as nr,
  _y as rr,
  aS as ir,
  a_ as ar,
  af as or,
  al as sr,
  bc as cr,
  bg as lr,
  bi as ur,
  bn as dr,
  cb as fr,
  cf as pr,
  cg as mr,
  ci as hr,
  cm as gr,
  cn as _r,
  cp as vr,
  cx as yr,
  cy as br,
  dc as xr,
  di as Sr,
  dl as Cr,
  dp as wr,
  ef as Tr,
  el as Er,
  en as Dr,
  ev as Or,
  ey as kr,
  fc as Ar,
  fl as jr,
  fm as Mr,
  ft as Nr,
  fx as Pr,
  gc as Fr,
  gg as Ir,
  gh as Lr,
  gl as Rr,
  gn as zr,
  gy as Br,
  hf as Vr,
  hl as Hr,
  hm as Ur,
  hn as Wr,
  hu as Gr,
  ig as Kr,
  iy as qr,
  jS as Jr,
  jb as Yr,
  jp as Xr,
  jt as Zr,
  jy as Qr,
  kS as $r,
  k_ as ei,
  kg as ti,
  kp as ni,
  kr as ri,
  kt as ii,
  ky as ai,
  la as oi,
  lg as si,
  ll as ci,
  ly as li,
  mc as ui,
  md as di,
  mn as fi,
  mp as pi,
  mx as mi,
  my as hi,
  nh as gi,
  nn as _i,
  nr as vi,
  nx as I,
  ny as yi,
  o_ as bi,
  oa as xi,
  oi as Si,
  om as Ci,
  op as wi,
  os as Ti,
  oy as Ei,
  p_ as Di,
  pa as Oi,
  pc as ki,
  ph as Ai,
  pp as ji,
  ps as Mi,
  qc as Ni,
  qf as Pi,
  qm as Fi,
  qr as Ii,
  qt as Li,
  qx as Ri,
  rS as zi,
  rg as Bi,
  rh as Vi,
  rl as Hi,
  rm as Ui,
  rn as Wi,
  rx as Gi,
  sa as Ki,
  sf as qi,
  sh as Ji,
  sy as Yi,
  tC as Xi,
  tS as Zi,
  t_ as Qi,
  tg as $i,
  tl as ea,
  tn as ta,
  tu as na,
  tx as L,
  uc as ra,
  uf as ia,
  ul as aa,
  uo as oa,
  uv as sa,
  ux as ca,
  vS as la,
  vb as ua,
  vc as da,
  vg as fa,
  vh as pa,
  vt as ma,
  vy as ha,
  wd as ga,
  wf as _a,
  wl as va,
  wm as ya,
  wp as ba,
  wv as xa,
  x_ as Sa,
  xa as Ca,
  xb as wa,
  xh as Ta,
  xn as Ea,
  xr as Da,
  xu as Oa,
  xv as ka,
  xx as Aa,
  xy as ja,
  yS as Ma,
  ya as Na,
  yc as Pa,
  yg as Fa,
  yh as Ia,
  yi as La,
  yn as Ra,
  yx as za,
  zd as Ba,
  zh as Va,
  zm as Ha,
  zv as Ua,
  zx as Wa,
  zy as Ga,
} from "./main.js";
var Ka = class extends Error {
    eResult;
    constructor(e, t) {
      (super(t ? `EResult ${e}: ${t}` : `EResult ${e}`), (this.eResult = e));
    }
  },
  qa = class extends p {
    constructor(e, t) {
      super(e, t);
    }
    bindMethods() {
      (super.bindMethods(),
        (this.fetchNextPage = this.fetchNextPage.bind(this)),
        (this.fetchPreviousPage = this.fetchPreviousPage.bind(this)));
    }
    setOptions(e, t) {
      super.setOptions({ ...e, behavior: m() }, t);
    }
    getOptimisticResult(e) {
      return ((e.behavior = m()), super.getOptimisticResult(e));
    }
    fetchNextPage(e) {
      return this.fetch({
        ...e,
        meta: { fetchMore: { direction: `forward` } },
      });
    }
    fetchPreviousPage(e) {
      return this.fetch({
        ...e,
        meta: { fetchMore: { direction: `backward` } },
      });
    }
    createResult(e, t) {
      let { state: n } = e,
        r = super.createResult(e, t),
        { isFetching: i, isRefetching: a, isError: o, isRefetchError: s } = r,
        c = n.fetchMeta?.fetchMore?.direction,
        l = o && c === `forward`,
        u = i && c === `forward`,
        d = o && c === `backward`,
        f = i && c === `backward`;
      return {
        ...r,
        fetchNextPage: this.fetchNextPage,
        fetchPreviousPage: this.fetchPreviousPage,
        hasNextPage: g(t, n.data),
        hasPreviousPage: h(t, n.data),
        isFetchNextPageError: l,
        isFetchingNextPage: u,
        isFetchPreviousPageError: d,
        isFetchingPreviousPage: f,
        isRefetchError: s && !l && !d,
        isRefetching: a && !u && !f,
      };
    }
  };
function Ja(e) {
  return e;
}
function Ya(e, t) {
  return v(e, qa, t);
}
function Xa(e, t, n, r) {
  let { tagid: i, top_n_sellers: a, store_filter_json: o } = n,
    s = n.min_discount_percent ?? 1,
    c = !!n.include_packages,
    l = !!n.include_bundles,
    u = !!n.include_dlc;
  return {
    queryKey: [
      `DiscountedItems`,
      i ?? 0,
      a ?? 0,
      o ?? ``,
      s,
      c,
      l,
      u,
      r,
      t.country,
    ],
    queryFn: async () =>
      (
        await fn(`DiscountedItems`, e, t, {
          start: 0,
          count: r,
          sort: 10,
          filters: {
            released_only: !0,
            type_filters: {
              include_games: !0,
              include_packages: c,
              include_bundles: l,
              include_dlc: u,
            },
            price_filters: { min_discount_percent: s },
            tagids_must_match: i ? [{ tagids: [i] }] : void 0,
            regional_top_n_sellers: a,
            store_page_filter: o
              ? { store_filters: [{ filter_json: o }] }
              : void 0,
          },
        })
      ).rgItemIDs,
    staleTime: 6e5,
  };
}
var Za = 3;
function Qa(e, t) {
  if (!e.is_coming_soon()) return !1;
  if (!t.min_discount_percent) return !0;
  let n = e.best_purchase_option(!1);
  return !!n?.packageid() && (n?.discount_pct() ?? 0) >= t.min_discount_percent;
}
function $a(e, t, n, r) {
  let { store_filter_json: i, min_discount_percent: a } = n;
  return {
    queryKey: [`TopWishlistedComingSoon`, i ?? ``, a ?? 0, r, t.country],
    queryFn: async () => {
      let o = new Map();
      return (
        await fn(
          `TopWishlistedComingSoon`,
          e,
          t,
          {
            start: 0,
            count: r * Za,
            sort: 23,
            filters: {
              coming_soon_only: !0,
              exclude_from: [2, 4],
              type_filters: {
                include_games: !0,
                include_dlc: !0,
                include_software: !0,
                include_music: !0,
                include_hardware: !0,
              },
              price_filters: a ? { min_discount_percent: a } : void 0,
              store_page_filter: i
                ? { store_filters: [{ filter_json: i }] }
                : void 0,
            },
          },
          {
            data_request: {},
            cacheStoreItemData: (e) => {
              let t = ai({ item_type: e.item_type(), id: e.id() });
              t && o.set(Je(t), e);
            },
          },
        )
      ).rgItemIDs
        .filter((e) => {
          let t = o.get(Je(e));
          return t !== void 0 && Qa(t, n);
        })
        .slice(0, r);
    },
    staleTime: 6e5,
  };
}
var eo = 500,
  to = 100;
function no(e, t, n, r, i, a = 1) {
  return {
    queryKey: [`AccountOwnedDLCOnSale`, r ?? 0, i, n.country, a],
    queryFn: async () => {
      if (!r) return [];
      let o = await e.fetchQuery(ce(t, r)),
        s = Array.from(o).slice(0, eo);
      return s.length
        ? (
            await fn(`SaleTechOwnedDLCOnSale`, t, n, {
              start: 0,
              count: to,
              sort: 10,
              filters: {
                released_only: !0,
                type_filters: {
                  include_dlc: i === `dlc`,
                  include_music: i === `music`,
                },
                price_filters: { min_discount_percent: a },
                parent_appids: s,
              },
            })
          ).rgItemIDs.flatMap((e) => (`appid` in e ? [e.appid] : []))
        : [];
    },
    staleTime: 6e5,
  };
}
async function ro(e) {
  let t = { get_appids: !0, l: F.LANGUAGE },
    n = new URLSearchParams(t).toString(),
    r = `${F.STORE_BASE_URL}curator/${e}/ajaxgetcreatorhomeinfo/?${n}`,
    i = await fetch(r, { method: `GET` });
  if (!i.ok) throw Error(`Server returned ${i.status}`);
  let a = await i.json();
  return a.success == 1 ? a : null;
}
function io(e) {
  return _(ao(e));
}
function ao(e) {
  return {
    queryKey: oo(e),
    queryFn: async () => {
      let t = await ro(e);
      if (t) {
        let { success: e, err_msg: n, warning: r, warning_msg: i, ...a } = t;
        return a;
      }
      return null;
    },
    enabled: !!e,
  };
}
function oo(e) {
  return [`creatorhomebyaccount`, e];
}
function so(e, t) {
  if (e.vanity) {
    switch (t) {
      case `publisher`:
        return `${F.STORE_BASE_URL}publisher/${e.vanity}/`;
      case `franchise`:
        return `${F.STORE_BASE_URL}franchise/${e.vanity}/`;
    }
    return `${F.STORE_BASE_URL}developer/${e.vanity}/`;
  }
  return `${F.STORE_BASE_URL}curator/${e.creator_clan_id}/`;
}
var R = {};
((R.arabic = () =>
  I(() => import(`./chunk~26af9f9bee.js`), [], import.meta.url)),
  (R.brazilian = () =>
    I(() => import(`./chunk~9a984d60c1.js`), [], import.meta.url)),
  (R.bulgarian = () =>
    I(() => import(`./chunk~dd83ab0958.js`), [], import.meta.url)),
  (R.czech = () =>
    I(() => import(`./chunk~cf78d143d5.js`), [], import.meta.url)),
  (R.danish = () =>
    I(() => import(`./chunk~2309971311.js`), [], import.meta.url)),
  (R.dutch = () =>
    I(() => import(`./chunk~77ce4b2993.js`), [], import.meta.url)),
  (R.english = () =>
    I(() => import(`./chunk~0c0ea6ac9f.js`), [], import.meta.url)),
  (R.finnish = () =>
    I(() => import(`./chunk~257b2e1f1e.js`), [], import.meta.url)),
  (R.french = () =>
    I(() => import(`./chunk~e68b3b1b5c.js`), [], import.meta.url)),
  (R.german = () =>
    I(() => import(`./chunk~78ab74a555.js`), [], import.meta.url)),
  (R.greek = () =>
    I(() => import(`./chunk~10bb7c686b.js`), [], import.meta.url)),
  (R.hungarian = () =>
    I(() => import(`./chunk~cdfa22b4af.js`), [], import.meta.url)),
  (R.indonesian = () =>
    I(() => import(`./chunk~ab5324e9b3.js`), [], import.meta.url)),
  (R.italian = () =>
    I(() => import(`./chunk~20a19d638f.js`), [], import.meta.url)),
  (R.japanese = () =>
    I(() => import(`./chunk~ccc81a3f07.js`), [], import.meta.url)),
  (R.koreana = () =>
    I(() => import(`./chunk~2bd4afa99e.js`), [], import.meta.url)),
  (R.latam = () =>
    I(() => import(`./chunk~b851bbd23a.js`), [], import.meta.url)),
  (R.malay = () =>
    I(() => import(`./chunk~36fac16f2b.js`), [], import.meta.url)),
  (R.norwegian = () =>
    I(() => import(`./chunk~729bd8d56e.js`), [], import.meta.url)),
  (R.polish = () =>
    I(() => import(`./chunk~7f33ad80d1.js`), [], import.meta.url)),
  (R.portuguese = () =>
    I(() => import(`./chunk~d8d473478c.js`), [], import.meta.url)),
  (R.romanian = () =>
    I(() => import(`./chunk~867bb9a0a3.js`), [], import.meta.url)),
  (R.russian = () =>
    I(() => import(`./chunk~82d43d148d.js`), [], import.meta.url)),
  (R.sc_schinese = () =>
    I(() => import(`./chunk~e38297bbf9.js`), [], import.meta.url)),
  (R.schinese = () =>
    I(() => import(`./chunk~0fe65aeade.js`), [], import.meta.url)),
  (R.spanish = () =>
    I(() => import(`./chunk~406f036bba.js`), [], import.meta.url)),
  (R.swedish = () =>
    I(() => import(`./chunk~ee75c02c19.js`), [], import.meta.url)),
  (R.tchinese = () =>
    I(() => import(`./chunk~1e48da9610.js`), [], import.meta.url)),
  (R.thai = () =>
    I(() => import(`./chunk~5c8186fc86.js`), [], import.meta.url)),
  (R.turkish = () =>
    I(() => import(`./chunk~1ff2fa4a18.js`), [], import.meta.url)),
  (R.ukrainian = () =>
    I(() => import(`./chunk~02f3094d76.js`), [], import.meta.url)),
  (R.vietnamese = () =>
    I(() => import(`./chunk~0aaf736aec.js`), [], import.meta.url)));
async function co(e) {
  if (R[e]) return await R[e]();
}
Gi(co);
function lo(e, t) {
  for (let n of t) {
    let t = e?.find((e) => e.language == n)?.localized_string;
    if (t) return t;
  }
}
var uo;
async function fo() {
  return ((uo ||= ua(new fr(F.WEBAPI_BASE_URL))), uo.GetServiceTransport());
}
function po(e) {
  return Xn.InitFromClanID(e, F.EUNIVERSE).ConvertTo64BitString();
}
function mo(e, t) {
  return {
    queryKey: [`CreatorHomeLists`, e, t],
    queryFn: async () => {
      let n = await Ue.GetLists(await fo(), { steamid: po(e), count: 100 });
      return n.BSuccess()
        ? (n.Body().toObject().list_details ?? []).filter(
            (e) => t || e.list_state != 0,
          )
        : null;
    },
    enabled: e > 0,
  };
}
function ho(e, t) {
  return {
    queryKey: [`CreatorHomeListDetails`, e, t],
    queryFn: async () => {
      let n = await Ue.GetListDetails(await fo(), {
        steamid: po(e),
        listid: t,
      });
      return n.BSuccess() ? (n.Body().toObject().list_details ?? null) : null;
    },
    enabled: e > 0 && !!t,
  };
}
function go(e, t, n) {
  return {
    queryKey: [`GetCreatorHomeListAppsQuery`, e, t, n],
    queryFn: async () => {
      let r = await fe.GetDevPageListApps(await fo(), {
        clan_account_id: e,
        listid: t,
        ignore_dlc: n || void 0,
      });
      if (r.GetEResult() != 1)
        throw Error(
          `Error from GetCreatorHomeListAppsQuery: ${r.GetEResult()}`,
        );
      return (r.Body().toObject().apps ?? [])
        .sort((e, t) => (e.sort_order ?? 0) - (t.sort_order ?? 0))
        .map((e) => e.appid ?? 0)
        .filter((e) => e > 0);
    },
    enabled: e > 0 && !!t,
  };
}
function _o(e) {
  return [...new Set(e.flatMap((e) => e ?? []))];
}
async function vo(e, t, n) {
  return _o(await Promise.all(n.map((n) => e.fetchQuery(go(t, n)))));
}
function yo(e) {
  let t = [Hn(F.LANGUAGE), 0],
    n = (e) => (e && e !== `0` ? e : void 0);
  return {
    strTitle: lo(e?.title_localization, t) ?? n(e?.title),
    strDescription: lo(e?.blurb_localization, t) ?? n(e?.blurb),
  };
}
var bo = `qkhMGgZoiEA-`,
  xo = `dR7N9Ozyb6k-`,
  So = `_8j-XyEfRwfE-`,
  z = d();
function Co(e) {
  let { children: t, ...n } = e;
  return (0, z.jsx)(ht, {
    className: bo,
    type: `button`,
    ...n,
    children: (0, z.jsx)(`span`, { children: t }),
  });
}
function wo(e) {
  let { children: t, ...n } = e;
  return (0, z.jsx)(ht, {
    className: So,
    type: `button`,
    ...n,
    children: (0, z.jsx)(`span`, { children: t }),
  });
}
function To(e) {
  let { children: t, ...n } = e;
  return (0, z.jsx)(un, {
    className: So,
    ...n,
    children: (0, z.jsx)(`span`, { children: t }),
  });
}
function Eo(e) {
  let { children: t, ...n } = e;
  return (0, z.jsx)(ht, {
    className: xo,
    type: `button`,
    ...n,
    children: (0, z.jsx)(`span`, { children: t }),
  });
}
var B = e(i(), 1),
  Do = e(r()),
  V = e(a(), 1),
  Oo = e(f()),
  ko = `_8Wp5WbqAbJA-`,
  Ao = `K2PjXmYWvSg-`,
  jo = `UYfcYZDtfbs-`,
  Mo = `O-TsWDon65A-`,
  No = `E8DrK8oV4Hs-`,
  Po = `XTfMA1ObAn4-`,
  Fo = `-Rv33oXsbT0-`,
  Io = `MN6Xv-pm6i8-`,
  Lo = `uvLRAREPa4E-`,
  Ro = `bdPmPtfuqIY-`,
  zo = `JCVuyoKAC-k-`,
  Bo = `kjiBcsaqA8o-`,
  Vo = `UFAsjplGzxc-`,
  Ho = `vL-XYGsLedM-`,
  Uo = `aCttqIa8NC4-`,
  Wo = `-rXzhlz0w3Q-`,
  Go = `R9ivMzB3Gic-`,
  Ko = `W9-byrNtR9Q-`,
  qo = `llT8dhJgnqw-`,
  Jo = `kxs4VtommH4-`,
  Yo = `ncKEDk26SHQ-`,
  Xo = `VGzHGCF3I5o-`,
  Zo = `fNtXEMzHz58-`,
  Qo = `jrHvWWIOlw4-`,
  $o = `FOKKfGVYUDk-`,
  es = `OClIuwfiMKQ-`,
  ts = `ZLlm68-AqhM-`,
  ns = `raYV6Y-MQ7I-`,
  rs = `IWFCYfhR05U-`,
  is = `KtOQKgU1W5w-`,
  as = `jXpKqo3-cWA-`,
  os = `_-7gyAR9oUx4-`,
  ss = `GcBGxmj4uvE-`,
  cs = `QwN0eH2k0O0-`,
  ls = `sgCiKk3DUeg-`,
  us = `N86EuolnWHc-`,
  ds = `A8oyzoRvWQ8-`,
  fs = `V7rq-SSC9xQ-`,
  ps = `pNXxwljIaD8-`,
  ms = `lsjYiHotCwA-`,
  hs = `iVV26V5rbpU-`,
  gs = `XosTQwEOBO0-`,
  _s = `ITE-CUK3U10-`,
  vs = `wPxkst62n-Q-`,
  ys = `gxtdwNjsesg-`,
  bs = `y1XjkIvVj6A-`,
  xs = `BZ9dZKOmXqE-`,
  Ss = `zMMJGDB8n-o-`,
  Cs = `XPrPiD27WdE-`,
  ws = `R0sGSaFdUWo-`,
  Ts = `PON8X0ze5G8-`,
  Es = `rfhpla0PGMA-`,
  Ds = `OySWwOLLxFc-`,
  Os = `tkR3-aHpyI4-`,
  ks = `yyrI0Nka69I-`,
  As = `D3fuhd6kG6I-`,
  js = `Xk-QP-zS-18-`,
  Ms = `I9cM1cZTYqc-`,
  Ns = `LkW8eRLttsM-`,
  Ps = `_4KL8m0wDedE-`,
  Fs = `E3GBmOK5lMc-`,
  Is = `lOHW8g-YyoY-`,
  Ls = `NqZ9uMSo13A-`,
  Rs = `Ybt9EqGhaaU-`,
  zs = `RQzfcqJK1Eg-`,
  Bs = `_0MLgqm-W-nA-`,
  Vs = `iwrzh-mg8hE-`,
  Hs = `oZCOhIQDgxo-`,
  Us = `-G-r65tUoo0-`,
  Ws = `qVhohSfcErA-`,
  Gs = `GqNlebj1uds-`,
  Ks = `oqhyMK1Krt0-`,
  qs = `GRw4r5TpD5s-`,
  Js = `mspnwaz0EAg-`,
  Ys = `_06Z7Ej-J6OU-`,
  Xs = `lO9B4Ti6gBk-`,
  Zs = `lkVpo86MFuI-`,
  Qs = `chTH6btujQ0-`,
  $s = `_96v5CHkkJJY-`,
  ec = `GxypNLhVZWE-`,
  tc = `_-4JZsb8K2FY-`,
  nc = `BD3vXqZ-6yI-`,
  rc = `l9by-6sJDpM-`,
  ic = `LCYi5cxHqgI-`,
  ac = `ZuMhm9DQqbw-`,
  oc = `eASrfjoxe3o-`,
  sc = `ppO76q5Y-Zg-`,
  cc = `WWolAsqP274-`,
  lc = `mP8HbLoIUo0-`,
  uc = `BuCaaYRb4Cg-`,
  dc = `bYNmqkeEJGc-`,
  fc = `_4xLBehMPMIU-`,
  pc = `XiCMCQH8z2U-`,
  mc = `_3wT3W-azVyE-`,
  hc = `EpyWQfQU-D4-`,
  gc = `FDvyBhD2AA0-`,
  _c = `RIck6AI1vX8-`,
  vc = `Sndyr6iqn8g-`,
  yc = `qUsoY9s6daM-`,
  bc = `tUIs-i3NWoU-`,
  xc = `_8o-dkC5O1co-`,
  Sc = `v7ul8g8zqHs-`,
  Cc = `-cW4bgqyLAo-`,
  wc = `aN31caRmRcQ-`,
  Tc = `tobj1evrU4w-`,
  Ec = `RAahmG4F6sc-`;
function Dc(e) {
  return e?.is_coming_soon
    ? Oc(
        e.coming_soon_display,
        e.steam_release_date,
        e.custom_release_date_message,
      )
    : e?.steam_release_date
      ? Oi(e.steam_release_date)
      : ``;
}
function Oc(e, t, n) {
  switch (e) {
    case `date_full`:
      return Oi(t);
    case `date_month`:
      return xi(new Date(t * 1e3));
    case `date_quarter`:
      return Ki(new Date(t * 1e3));
    case `date_year`:
      return oi(new Date(t * 1e3));
    case `text_comingsoon`:
      return n || L.Localize(`#Store_ComingSoon_ComingSoon`);
    case `text_tba`:
      return n || L.Localize(`#Store_ComingSoon_TBA`);
    default:
      return ``;
  }
}
function kc(e) {
  if (!e) return ``;
  if (e && e.is_coming_soon) {
    if (e.coming_soon_display) return qe(e);
    if (e.custom_release_date_message) return e.custom_release_date_message;
    let t = e.steam_release_date;
    return t
      ? e.is_abridged_release_date
        ? xi(new Date(t * 1e3))
        : Oi(t)
      : ``;
  }
  let t = e.steam_release_date;
  return ((t ||= e.original_release_date), t ? Oi(t) : ``);
}
function Ac(e, t = !1) {
  if (e.is_coming_soon && !t) return 0;
  let n = e.steam_release_date;
  return ((n ||= e.original_release_date), n);
}
var jc = 7;
function Mc(e, t) {
  if (!e) return !1;
  let n = Ac(e);
  return n ? !e.is_coming_soon && n + jc * Na.PerDay > t : !1;
}
function Nc(e, t) {
  return !!(e && e.is_coming_soon && t && t.packageid);
}
function Pc(e, t) {
  return !!(e && t && t.packageid);
}
async function Fc(e, t) {
  throw new Ka(20, `Owned packages must be seeded by the page`);
}
function Ic() {
  let e = Pn(),
    t = Tn.accountid;
  return _(Lc(e, t));
}
function Lc(e, t) {
  return {
    queryKey: zc(t),
    queryFn: async () => {
      if (!t) return new Set();
      let n = await Fc(e, t);
      return new Set(n);
    },
    retry: !1,
    staleTime: 1 / 0,
  };
}
function Rc(e) {
  let t = b(),
    n = Tn.accountid;
  return B.useCallback(
    (r) => {
      t.setQueryData(zc(n), (t) =>
        t ? new Set([...t.values(), ...r]) : e ? new Set(r) : void 0,
      );
    },
    [t, n, e],
  );
}
function zc(e) {
  return [`AccountOwnedPackages`, e ?? 0];
}
function Bc(e) {
  let t = Pn(),
    n = ne(),
    r = Rc();
  return s({
    mutationFn: () => Vc(t, e),
    onSuccess(e) {
      let [
        t,
        { packageids_added: i, appids_added: a, purchase_result_detail: o },
      ] = e;
      (a && n(a), i && r(i));
    },
  });
}
async function Vc(e, t) {
  let n = Rt.Init(an);
  n.Body().set_item_id(Ri.fromObject(t));
  let r = await We.AddFreeLicense(e, n);
  return [r.GetEResult(), r.Body().toObject()];
}
async function Hc(e, t) {
  t.set(`origin`, location.origin);
  let n = `${F.STORE_BASE_URL}saleaction/${e}?${t}`,
    r = await fetch(n);
  if (!r.ok) throw Error(`${n} answered ${r.status}`);
  let i = await r.json();
  if (i?.success != 1) throw Error(`${n} answered EResult ${i?.success}`);
  return i;
}
async function Uc(e) {
  let t = await Hc(
    `ajaxgetpopularcompatlist`,
    new URLSearchParams({ compatDevice: e }),
  );
  if (!t.list) throw Error(`ajaxgetpopularcompatlist answered without a list`);
  return t.list;
}
var Wc = 3e5;
function Gc(e) {
  return [`PopularCompatList`, e];
}
function Kc(e) {
  return { queryKey: Gc(e), queryFn: () => Uc(e), staleTime: Wc, retry: !1 };
}
var qc = `PFP2RDjCi0w-`,
  Jc = `Cbfoq6WaXq4-`,
  Yc = `_4lcICEhYuQw-`,
  Xc = `unoV6P6DXbM-`,
  Zc = `p8d03I0RAAs-`,
  Qc = `brHZRAeRCnw-`,
  $c = `hATzo-Hjaaw-`,
  el = `_7vEy4qHpqHo-`,
  tl = `KoUJweWUwjY-`,
  nl = `XAGO1LWGig0-`,
  rl = `uN9-XHR7odQ-`,
  il = `CnbkzZzYDxs-`,
  al = `_8UjVVV-S-j8-`,
  ol = `k0yt-Gxhbs4-`,
  sl = `io6uTUtzW-A-`,
  cl = `_58-zzK2uRws-`,
  ll = `mGygcOFcFcQ-`,
  ul = `mW8gl4NPYGg-`,
  dl = `X9907eDQcow-`,
  fl = `GwjmtMACpAo-`,
  pl = `S8JsHzHuIMA-`,
  ml = `_4nNWbL6J2cI-`,
  hl = `Djw7Ta0NL0Q-`,
  gl = `u-mW6oZelJ4-`,
  _l = `j0BUhYRjGwM-`,
  vl = `I-L7P5K0HUM-`,
  yl = `VYzpavMEA5M-`,
  bl = `iXn31HpcmTo-`;
function xl(e) {
  let { id: t, bTruncateTotalReviews: n, bShowTooltip: r } = e,
    { data: i } = rr(t),
    { data: a } = li(t),
    o = te(t),
    { data: s } = li(o),
    { data: c } = yt();
  if (!i || !a || (a.type == 1 && !_e(s))) return null;
  let l = i.summary_unfiltered || i.summary_filtered,
    u = `#ReviewScore_UserReviewScoreAria`,
    d = !1,
    f = L.Localize(`#Language_` + F.LANGUAGE);
  if (
    (Sl(c?.preferences?.review_score_preference) &&
      (i.summary_language_specific
        ? ((d = !0),
          (u = `#ReviewScore_UserReviewScoreAria_LanguageSpecific`),
          (l = i.summary_language_specific))
        : (l = i.summary_filtered)),
    !l || !l.review_score)
  )
    return null;
  let p = hl;
  p =
    l.review_score > 0 && l.review_score < 5
      ? gl
      : l.review_score == 5
        ? _l
        : vl;
  let m = `${F.STORE_BASE_URL}app/${a.appid}/#app_reviews_hash`,
    h = (0, z.jsxs)(`div`, {
      className: P(ml, p),
      children: [
        (0, z.jsx)(`div`, {
          className: yl,
          "aria-label": L.Localize(u, l.review_score_label, f),
          children: l.review_score_label,
        }),
        (0, z.jsxs)(`div`, {
          className: pl,
          "aria-label": L.Localize(
            `#GameHover_UserReviewCount`,
            l.review_count.toLocaleString(Ca()),
          ),
          children: [
            `(`,
            n
              ? `(` + l.review_count.toLocaleString(Ca()) + `)`
              : d
                ? L.Localize(
                    `#GameHover_UserReviewCount_Lang`,
                    l.review_count.toLocaleString(Ca()),
                    f,
                  )
                : L.Localize(
                    `#GameHover_UserReviewCount`,
                    l.review_count.toLocaleString(Ca()),
                  ),
            `)`,
          ],
        }),
        !n &&
          (0, z.jsxs)(`div`, {
            className: `ZBPprMOYoMs-`,
            children: [` `, L.Localize(`#GameHover_UserReviewsHeader`)],
          }),
      ],
    }),
    g = `#ReviewScore_PercentPositive`;
  if (a.item_type === 2) g = `#ReviewScore_PercentPositive_bundle`;
  else if (a.item_type === 0)
    switch (a.type) {
      case 6:
        g = `#ReviewScore_PercentPositive_software`;
        break;
      case 7:
        g = `#ReviewScore_PercentPositive_video`;
        break;
      case 10:
        g = `#ReviewScore_PercentPositive_hardware`;
        break;
      case 8:
        g = `#ReviewScore_PercentPositive_series`;
    }
  return (0, z.jsx)(fX, {
    url: m,
    className: P(fl, `ReviewScore`),
    children:
      r && l.percent_positive != null && l.review_count != null && g
        ? (0, z.jsx)(hr, {
            bTopmost: !0,
            toolTipContent: L.Localize(g, l.percent_positive, l.review_count),
            children: h,
          })
        : h,
  });
}
function Sl(e) {
  return e === void 0 || e === 0 || e === 2;
}
function Cl(e) {
  let {
      id: t,
      snr: n,
      classOverride: r,
      styleOverride: i,
      bShowInGamepadUI: a,
    } = e,
    { data: o } = li(t),
    { elDialogElement: s, fnShowLogonDialog: c } = uG(),
    [l, u] = (0, B.useState)(() => {
      if (o && (o.type == 1 || o.type == 12) && o.related_items?.parent_appid)
        return o.related_items?.parent_appid;
      if (t && `appid` in t) return t.appid;
    }),
    d = A(l),
    f = zr(l),
    { bIsOwned: p } = ee(d),
    [m, h] = (0, B.useState)(!1),
    g = Se(`GameHoverWishlistButton`),
    { mutateAsync: _ } = re(l, !f, n);
  (0, B.useEffect)(() => {
    t &&
      `appid` in t &&
      (o?.type == 1 || o?.type == 12) &&
      u(o.related_items?.parent_appid || t.appid);
  }, [o, t]);
  let v = (0, B.useCallback)(
    async (e) => {
      Wa.logged_in
        ? (e.preventDefault(),
          e.stopPropagation(),
          h(!0),
          await _(),
          g.token.reason || h(!1))
        : c();
    },
    [g.token.reason, c, _],
  );
  return p && o?.type != 10
    ? null
    : (0, z.jsxs)(sr, {
        className: P(tl, a && `B7tWNVp-vns-`, r),
        onActivate: v,
        style: i,
        children: [
          f ? (0, z.jsx)(zt, {}) : (0, z.jsx)(Ni, {}),
          (0, z.jsx)(`div`, {
            className: P(nl, m && `u8yceEMO9LM-`, `WishlistButtonText`),
            children: L.Localize(
              f ? `#Sale_RemoveFromWishlist` : `#Sale_AddToWishlist`,
            ),
          }),
          s,
        ],
      });
}
var wl = class e {
  m_mapAppResults = new Map();
  m_mapAppCallbackList = new Map();
  m_mapAppResultsPromises = new Map();
  GetCompatabilityResultForApp(e) {
    return this.m_mapAppResults.get(e);
  }
  BHasCompatabilityResultForApp(e) {
    return this.m_mapAppResults.has(e);
  }
  GetCallbackForAppList(e) {
    return (
      this.m_mapAppCallbackList.has(e) ||
        this.m_mapAppCallbackList.set(e, new la()),
      this.m_mapAppCallbackList.get(e)
    );
  }
  AddCompatabilityResult(e) {
    e.appid &&
      (this.m_mapAppResults.set(e.appid, e),
      this.GetCallbackForAppList(e.appid).Dispatch(e));
  }
  async LoadAppCompabitilityResult(e) {
    return this.m_mapAppResults.has(e)
      ? !0
      : (this.m_mapAppResultsPromises.has(e) ||
          this.m_mapAppResultsPromises.set(
            e,
            this.InternalLoadAppCompatability(e),
          ),
        this.m_mapAppResultsPromises.get(e));
  }
  async InternalLoadAppCompatability(e) {
    let t = null;
    try {
      let n = { nAppID: e, l: qt.LANGUAGE, cc: qt.COUNTRY },
        r = qt.STORE_BASE_URL + `saleaction/ajaxgetdeckappcompatibilityreport`,
        i = await Oo.default.get(r, { params: n, withCredentials: !0 });
      if (i?.status == 200 && i.data?.success == 1 && i.data?.results)
        return (this.AddCompatabilityResult(i.data.results), !0);
      t = di(i);
    } catch (e) {
      t = di(e);
    }
    return (
      console.error(
        `CDeckVerifiedDetailsStore.InternalLoadAppCompatability failed: ` +
          t?.strErrorMsg,
        t,
      ),
      !1
    );
  }
  static s_Singleton;
  static Get() {
    return ((e.s_Singleton ||= new e()), e.s_Singleton);
  }
  constructor() {
    if (document.getElementById(`application_config`)) {
      let t = on(`hardwarecompatibility`, `application_config`);
      e.ValidateCompatabilityResult(t) && this.AddCompatabilityResult(t);
    }
  }
  static ValidateCompatabilityResult(e) {
    let t = e;
    return (
      t &&
      typeof t.appid == `number` &&
      typeof t.resolved_category == `number` &&
      typeof t.resolved_items == `object`
    );
  }
};
Pr([Ma], wl.prototype, `LoadAppCompabitilityResult`, null);
function Tl(e) {
  let [t, n] = B.useState(wl.Get().GetCompatabilityResultForApp(e));
  return (
    mn(wl.Get().GetCallbackForAppList(e), n),
    B.useEffect(() => {
      wl.Get().BHasCompatabilityResultForApp(e) ||
        wl
          .Get()
          .LoadAppCompabitilityResult(e)
          .then(() => n(wl.Get().GetCompatabilityResultForApp(e)));
    }, [e]),
    t
  );
}
var H = (function (e) {
  return (
    (e[(e.A = 0)] = `A`),
    (e[(e.B = 1)] = `B`),
    (e[(e.X = 2)] = `X`),
    (e[(e.Y = 3)] = `Y`),
    (e[(e.Left = 4)] = `Left`),
    (e[(e.Right = 5)] = `Right`),
    (e[(e.Up = 6)] = `Up`),
    (e[(e.Down = 7)] = `Down`),
    (e[(e.HomeMenu = 8)] = `HomeMenu`),
    (e[(e.QuickMenu = 9)] = `QuickMenu`),
    (e[(e.Select = 10)] = `Select`),
    (e[(e.Start = 11)] = `Start`),
    (e[(e.LeftBumper = 12)] = `LeftBumper`),
    (e[(e.RightBumper = 13)] = `RightBumper`),
    (e[(e.LeftTrigger = 14)] = `LeftTrigger`),
    (e[(e.RightTrigger = 15)] = `RightTrigger`),
    (e[(e.LeftStick = 16)] = `LeftStick`),
    (e[(e.LeftStickClick = 17)] = `LeftStickClick`),
    (e[(e.RightStick = 18)] = `RightStick`),
    (e[(e.RightStickClick = 19)] = `RightStickClick`),
    (e[(e.LeftTrackpad = 20)] = `LeftTrackpad`),
    (e[(e.LeftTrackpadClick = 21)] = `LeftTrackpadClick`),
    (e[(e.RightTrackpad = 22)] = `RightTrackpad`),
    (e[(e.RightTrackpadClick = 23)] = `RightTrackpadClick`),
    (e[(e.RearLeftUpper = 24)] = `RearLeftUpper`),
    (e[(e.RearLeftLower = 25)] = `RearLeftLower`),
    (e[(e.RearRightUpper = 26)] = `RearRightUpper`),
    (e[(e.RearRightLower = 27)] = `RearRightLower`),
    e
  );
})({});
function El(e) {
  switch (e) {
    case Wn.OK:
      return 0;
    case Wn.CANCEL:
      return 1;
    case Wn.SECONDARY:
      return 2;
    case Wn.OPTIONS:
      return 3;
    case Wn.DIR_LEFT:
      return 4;
    case Wn.DIR_RIGHT:
      return 5;
    case Wn.DIR_UP:
      return 6;
    case Wn.DIR_DOWN:
      return 7;
    case Wn.STEAM_GUIDE:
      return 8;
    case Wn.STEAM_QUICK_MENU:
      return 9;
    case Wn.SELECT:
      return 10;
    case Wn.START:
      return 11;
    case Wn.BUMPER_LEFT:
      return 12;
    case Wn.BUMPER_RIGHT:
      return 13;
    case Wn.TRIGGER_LEFT:
      return 14;
    case Wn.TRIGGER_RIGHT:
      return 15;
    case Wn.REAR_LEFT_UPPER:
      return 24;
    case Wn.REAR_LEFT_LOWER:
      return 25;
    case Wn.REAR_RIGHT_UPPER:
      return 26;
    case Wn.REAR_RIGHT_LOWER:
      return 27;
    default:
      return 0;
  }
}
var Dl = class e {
  m_boundActions = new Map();
  m_defaultActions = new Map();
  m_globalActionsSubscriptions = [];
  m_actionDescriptionChangedCallbackRegistrations = [];
  static Log = new Vn(`ActionDescription`).Debug;
  m_nodeForCurrentDescriptions;
  InitContext(e) {
    let t = new ca();
    return (
      t.Push(
        e.FocusChangedCallbacks.Register(this.OnFocusNavigationChanged)
          .Unregister,
      ),
      t.Push(
        e.NavTreeActivatedOrReactivatedCallbacks.Register(
          this.OnActiveNavTreeChanged,
        ).Unregister,
      ),
      t.GetUnregisterFunc()
    );
  }
  BFromActiveNavTree(e, t) {
    let n = t?.Tree;
    return ((n ||= e?.Tree), n && n.Controller.IsActiveFocusNavTree(n));
  }
  OnFocusNavigationChanged(e, t, n) {
    this.BFromActiveNavTree(t, n) && this.UpdateForFocusedNode(n);
  }
  OnActiveNavTreeChanged(e) {
    if (!e.Controller.IsActiveFocusNavTree(e)) return;
    let t = e.GetLastFocusedNode() ?? e.Root;
    t != this.m_nodeForCurrentDescriptions && this.UpdateForFocusedNode(t);
  }
  UpdateForFocusedNode(e) {
    if (
      ((this.m_nodeForCurrentDescriptions = e),
      this.m_actionDescriptionChangedCallbackRegistrations.forEach((e) =>
        e.Unregister(),
      ),
      (this.m_actionDescriptionChangedCallbackRegistrations = []),
      e)
    ) {
      let t = () =>
        this.SetActionDescriptionsFromMap(
          e.GetActiveActionDescriptions() ?? {},
        );
      t();
      for (let n = e; n != null; n = n.Parent)
        this.m_actionDescriptionChangedCallbackRegistrations.push(
          n.ActionDescriptionChangedCallbackList.Register(() => t()),
        );
    } else this.SetActionDescriptionsFromMap({ [Wn.OK]: null });
  }
  GetActionDescription(t) {
    let n;
    return (
      this.m_boundActions.has(t)
        ? (n = this.m_boundActions.get(t))
        : this.m_defaultActions.has(t) && (n = this.m_defaultActions.get(t)),
      e.Log(`GetActionDescription`, n),
      n
    );
  }
  GetActionDescriptions() {
    let e = Object.values(H).filter((e) => typeof e == `number`),
      t = {};
    for (let n of e) t[n] = this.GetActionDescription(n);
    return t;
  }
  Notify() {
    let e = this.GetActionDescriptions();
    this.m_globalActionsSubscriptions.forEach((t) => t(e));
  }
  IsDefaultAction(e) {
    return this.GetActionDescription(e) === this.m_defaultActions.get(e);
  }
  SetDefaultAction(e, t) {
    return (
      t === void 0
        ? this.m_defaultActions.delete(e)
        : this.m_defaultActions.set(e, t),
      !this.m_boundActions.has(e)
    );
  }
  SetDefaultActionsFromMap(e) {
    let t = !1;
    for (let n in e) {
      let r = parseInt(n);
      this.SetDefaultAction(r, e[r]) && (t = !0);
    }
    t && this.Notify();
  }
  ClearActions() {
    (e.Log(`ClearActionDescriptions`),
      this.m_boundActions.clear(),
      this.Notify());
  }
  SetActionsFromMap(e) {
    let t = !1,
      n = Array.from(this.m_boundActions.keys());
    for (let r of n) e[r] === void 0 && this.SetAction(r, void 0) && (t = !0);
    for (let n in e) {
      let r = parseInt(n);
      this.SetAction(r, e[r]) && (t = !0);
    }
    t && this.Notify();
  }
  SetActionDescriptionsFromMap(e) {
    let t = {};
    for (let n in e) {
      let r = parseInt(n),
        i = El(r);
      t[i] = e[r];
    }
    this.SetActionsFromMap(t);
  }
  SetAction(t, n) {
    if ((e.Log(`SetActionDescription`, t, n), n === void 0)) {
      if (!this.m_boundActions.has(t)) return !1;
      this.m_boundActions.delete(t);
    } else {
      if (It(this.m_boundActions.get(t), n)) return !1;
      this.m_boundActions.set(t, n);
    }
    return !0;
  }
  SubscribeToActions(e) {
    return (
      this.m_globalActionsSubscriptions.push(e),
      e(this.GetActionDescriptions()),
      () => {
        let t = this.m_globalActionsSubscriptions?.indexOf(e);
        this.m_globalActionsSubscriptions && t != null && t >= 0
          ? this.m_globalActionsSubscriptions.splice(t, 1)
          : console.error(
              `Unsubscribing an actions handler that was already unsubscribed`,
            );
      }
    );
  }
};
(Pr([Ma], Dl.prototype, `OnFocusNavigationChanged`, null),
  Pr([Ma], Dl.prototype, `OnActiveNavTreeChanged`, null),
  Pr([Ma], Dl.prototype, `SetActionDescriptionsFromMap`, null));
var Ol = `-h3mdabpWCk-`,
  kl = `z7OUnz8a2LE-`,
  Al = `-JC2DTwjTLY-`,
  jl = `gBGbg1Aq4kE-`,
  Ml = `S0TPsOpik3c-`,
  Nl = `_6t-T9facds8-`,
  Pl = `_9ltdnbqRBVs-`,
  Fl = `KMiaP3xxJic-`,
  Il = `-f6--J8iYK8-`,
  Ll = `tlFgqgPT5b8-`,
  Rl = `LR3Stix-A4Y-`,
  zl = `zxsM3zpa9JU-`,
  Bl = `c3ZsONtZeOk-`,
  Vl = `uboNutS5k7k-`,
  Hl = `_31u9Wgg0oro-`,
  Ul = `m9cG66kvPgg-`,
  Wl = `WGUFkBLPn8E-`,
  Gl = `WFe7p-8r4T4-`,
  Kl = `_5sgfQl5H11I-`,
  ql = `ifxfOQVR6MY-`,
  Jl = `nPQe387f344-`,
  Yl = `Z8zypUObkYE-`,
  Xl = `_1GTC22hSCmY-`,
  Zl = `toY0I97PWjg-`,
  Ql = `_1ArCdbgfzNY-`,
  $l = `IBiSpw0atyM-`,
  eu = `mDOopKELMBg-`,
  tu = `C8-HMz-fVag-`,
  nu = `lDDPCoGwJAU-`,
  ru = `QvYBOAdgkPk-`,
  iu = `ZAn1-qmM-Iw-`,
  au = `dNQ1ofH4Cbs-`,
  ou = `rmDLW23h1zQ-`,
  su = `ahykWXj-Rak-`,
  cu = `TxQs7xIpj2A-`,
  lu = `xWg9uSQknuo-`,
  uu = `_2csr6Pw04gI-`,
  du = `CT05Js5REus-`,
  fu = `CAlqxCfPEko-`,
  pu = `hH8fUDD712k-`,
  mu = `c1DR5MyoXPo-`,
  hu = `KnF9XvfALGs-`,
  gu = `voFKnm6BHlI-`,
  _u = `XRBn-My-JYo-`,
  vu = `MnMGQkxU8KU-`,
  yu = `BPpr5dZdGc4-`,
  U = `QeQ6K92V-ik-`,
  W = `jlNNNIYiAYQ-`,
  bu = `dXUGCsJI9Qw-`,
  xu = `N88ag1lENrA-`,
  Su = `-m9XoDI2d0Q-`,
  Cu = `IulAmRs78UQ-`,
  wu = `X86r8MkR480-`,
  Tu = (function (e) {
    return (
      (e[(e.Knockout = 0)] = `Knockout`),
      (e[(e.Light = 1)] = `Light`),
      (e[(e.Dark = 2)] = `Dark`),
      e
    );
  })({}),
  Eu = (function (e) {
    return (
      (e[(e.Small = 0)] = `Small`),
      (e[(e.Medium = 1)] = `Medium`),
      (e[(e.Large = 2)] = `Large`),
      e
    );
  })({});
function Du(e) {
  switch (e) {
    case 0:
      return Su;
    case 1:
      return Cu;
    case 2:
      return wu;
    default:
      return Cu;
  }
}
function Ou(e) {
  switch (e) {
    case 0:
      return xu;
    case 1:
      return bu;
    case 2:
      return yu;
    default:
      return bu;
  }
}
function ku(e) {
  let t = P(
      e.size == null ? Du(1) : Du(e.size),
      e.type == null ? Ou(1) : Ou(e.type),
      e.additionalClassName,
    ),
    n = e.type == 0;
  switch (e.button) {
    case H.A:
      return (0, z.jsx)(Au, {
        bIsKnockout: n,
        className: t,
        "aria-label": M(`#ControllerButton_A`),
      });
    case H.B:
      return (0, z.jsx)(ju, {
        bIsKnockout: n,
        className: t,
        "aria-label": M(`#ControllerButton_B`),
      });
    case H.X:
      return (0, z.jsx)(Mu, {
        bIsKnockout: n,
        className: t,
        "aria-label": M(`#ControllerButton_X`),
      });
    case H.Y:
      return (0, z.jsx)(Nu, {
        bIsKnockout: n,
        className: t,
        "aria-label": M(`#ControllerButton_Y`),
      });
    case H.Left:
      return (0, z.jsx)(Iu, {
        bIsKnockout: n,
        className: t,
        "aria-label": M(`#ControllerButton_DpadLeft`),
      });
    case H.Right:
      return (0, z.jsx)(Lu, {
        bIsKnockout: n,
        className: t,
        "aria-label": M(`#ControllerButton_DpadRight`),
      });
    case H.Up:
      return (0, z.jsx)(Pu, {
        bIsKnockout: n,
        className: t,
        "aria-label": M(`#ControllerButton_DpadUp`),
      });
    case H.Down:
      return (0, z.jsx)(Fu, {
        bIsKnockout: n,
        className: t,
        "aria-label": M(`#ControllerButton_DpadDown`),
      });
    case H.HomeMenu:
      return (0, z.jsx)(Ru, {
        bIsKnockout: n,
        className: t,
        "aria-label": M(`#ControllerButton_Steam`),
      });
    case H.QuickMenu:
      return (0, z.jsx)(zu, {
        bIsKnockout: n,
        className: t,
        "aria-label": M(`#ControllerButton_QAM`),
      });
    case H.Select:
      return (0, z.jsx)(Bu, {
        bIsKnockout: n,
        className: t,
        "aria-label": M(`#ControllerButton_View`),
      });
    case H.Start:
      return (0, z.jsx)(Vu, {
        bIsKnockout: n,
        className: t,
        "aria-label": M(`#ControllerButton_Menu`),
      });
    case H.LeftBumper:
      return (0, z.jsx)(Hu, {
        bIsKnockout: n,
        className: t,
        "aria-label": M(`#ControllerButton_L1`),
      });
    case H.RightBumper:
      return (0, z.jsx)(Uu, {
        bIsKnockout: n,
        className: t,
        "aria-label": M(`#ControllerButton_R1`),
      });
    case H.LeftTrigger:
      return (0, z.jsx)(Wu, {
        bIsKnockout: n,
        className: t,
        "aria-label": M(`#ControllerButton_L2`),
      });
    case H.RightTrigger:
      return (0, z.jsx)(Gu, {
        bIsKnockout: n,
        className: t,
        "aria-label": M(`#ControllerButton_R2`),
      });
    case H.LeftStick:
      return (0, z.jsx)(Yu, {
        bIsKnockout: n,
        className: t,
        "aria-label": M(`#ControllerButton_LS`),
      });
    case H.RightStick:
      return (0, z.jsx)(Ju, {
        bIsKnockout: n,
        className: t,
        "aria-label": M(`#ControllerButton_RS`),
      });
    case H.LeftStickClick:
      return (0, z.jsx)(Ku, {
        bIsKnockout: n,
        className: t,
        "aria-label": M(`#ControllerButton_L3`),
      });
    case H.RightStickClick:
      return (0, z.jsx)(qu, {
        bIsKnockout: n,
        className: t,
        "aria-label": M(`#ControllerButton_R3`),
      });
    case H.LeftTrackpad:
      return (0, z.jsx)(ed, {
        bIsKnockout: n,
        className: t,
        "aria-label": M(`#ControllerButton_LPad`),
      });
    case H.RightTrackpad:
      return (0, z.jsx)(nd, {
        bIsKnockout: n,
        className: t,
        "aria-label": M(`#ControllerButton_RPad`),
      });
    case H.LeftTrackpadClick:
      return (0, z.jsx)(td, {
        bIsKnockout: n,
        className: t,
        "aria-label": M(`#ControllerButton_LPad_Click`),
      });
    case H.RightTrackpadClick:
      return (0, z.jsx)(rd, {
        bIsKnockout: n,
        className: t,
        "aria-label": M(`#ControllerButton_RPad_Click`),
      });
    case H.RearLeftUpper:
      return (0, z.jsx)(Xu, {
        bIsKnockout: n,
        className: t,
        "aria-label": M(`#ControllerButton_L4`),
      });
    case H.RearRightUpper:
      return (0, z.jsx)(Qu, {
        bIsKnockout: n,
        className: t,
        "aria-label": M(`#ControllerButton_R4`),
      });
    case H.RearLeftLower:
      return (0, z.jsx)(Zu, {
        bIsKnockout: n,
        className: t,
        "aria-label": M(`#ControllerButton_L5`),
      });
    case H.RearRightLower:
      return (0, z.jsx)($u, {
        bIsKnockout: n,
        className: t,
        "aria-label": M(`#ControllerButton_R5`),
      });
    default:
      return (0, z.jsx)(id, {
        bIsKnockout: n,
        className: t,
        "aria-label": M(`#ControllerButton_Default`),
      });
  }
}
function Au({ bIsKnockout: e, ...t }) {
  return e
    ? (0, z.jsx)(`svg`, {
        xmlns: `http://www.w3.org/2000/svg`,
        viewBox: `0 0 36 36`,
        fill: `none`,
        ...t,
        children: (0, z.jsx)(`path`, {
          fill: `currentColor`,
          fillRule: `evenodd`,
          clipRule: `evenodd`,
          d: `M18 36C27.9411 36 36 27.9411 36 18C36 8.05887 27.9411 0 18 0C8.05887 0 0 8.05887 0 18C0 27.9411 8.05887 36 18 36ZM21.2697 24H24.1317L19.2717 11.4H16.6077L11.8917 24H14.6457L15.4737 21.552H20.4057L21.2697 24ZM16.1937 19.446L17.9217 14.406L19.6857 19.446H16.1937Z`,
        }),
      })
    : (0, z.jsxs)(`svg`, {
        xmlns: `http://www.w3.org/2000/svg`,
        viewBox: `0 0 36 36`,
        fill: `none`,
        ...t,
        children: [
          (0, z.jsx)(`circle`, {
            className: U,
            cx: `18`,
            cy: `18`,
            r: `18`,
            fill: `currentColor`,
          }),
          (0, z.jsx)(`path`, {
            className: W,
            fill: `currentColor`,
            d: `M24.1317 24H21.2697L20.4057 21.552H15.4737L14.6457 24H11.8917L16.6077 11.4H19.2717L24.1317 24ZM17.9217 14.406L16.1937 19.446H19.6857L17.9217 14.406Z`,
          }),
        ],
      });
}
function ju({ bIsKnockout: e, ...t }) {
  return e
    ? (0, z.jsx)(`svg`, {
        xmlns: `http://www.w3.org/2000/svg`,
        viewBox: `0 0 36 36`,
        fill: `none`,
        ...t,
        children: (0, z.jsx)(`path`, {
          fill: `currentColor`,
          fillRule: `evenodd`,
          clipRule: `evenodd`,
          d: `M18 36C27.9411 36 36 27.9411 36 18C36 8.05887 27.9411 0 18 0C8.05887 0 0 8.05887 0 18C0 27.9411 8.05887 36 18 36ZM23.173 20.382C23.173 18.81 22.369 17.778 20.761 17.286C21.349 16.974 21.775 16.584 22.039 16.116C22.303 15.648 22.435 15.132 22.435 14.568C22.435 13.56 22.081 12.78 21.373 12.228C20.665 11.676 19.573 11.4 18.097 11.4H13.435V24H18.601C19.993 24 21.103 23.682 21.931 23.046C22.759 22.41 23.173 21.522 23.173 20.382ZM16.117 16.674V13.596H17.881C19.165 13.596 19.807 14.082 19.807 15.054C19.807 15.57 19.645 15.972 19.321 16.26C18.997 16.536 18.535 16.674 17.935 16.674H16.117ZM19.843 21.372C19.507 21.672 19.003 21.822 18.331 21.822H16.117V18.582H18.403C19.039 18.582 19.525 18.72 19.861 18.996C20.197 19.26 20.365 19.656 20.365 20.184C20.365 20.676 20.191 21.072 19.843 21.372Z`,
        }),
      })
    : (0, z.jsxs)(`svg`, {
        xmlns: `http://www.w3.org/2000/svg`,
        viewBox: `0 0 36 36`,
        fill: `none`,
        ...t,
        children: [
          (0, z.jsx)(`circle`, {
            className: U,
            fill: `currentColor`,
            cx: `18`,
            cy: `18`,
            r: `18`,
          }),
          (0, z.jsx)(`path`, {
            className: W,
            fill: `currentColor`,
            d: `M20.761 17.286C22.369 17.778 23.173 18.81 23.173 20.382C23.173 21.522 22.759 22.41 21.931 23.046C21.103 23.682 19.993 24 18.601 24H13.435V11.4H18.097C19.573 11.4 20.665 11.676 21.373 12.228C22.081 12.78 22.435 13.56 22.435 14.568C22.435 15.132 22.303 15.648 22.039 16.116C21.775 16.584 21.349 16.974 20.761 17.286ZM16.117 13.596V16.674H17.935C18.535 16.674 18.997 16.536 19.321 16.26C19.645 15.972 19.807 15.57 19.807 15.054C19.807 14.082 19.165 13.596 17.881 13.596H16.117ZM18.331 21.822C19.003 21.822 19.507 21.672 19.843 21.372C20.191 21.072 20.365 20.676 20.365 20.184C20.365 19.656 20.197 19.26 19.861 18.996C19.525 18.72 19.039 18.582 18.403 18.582H16.117V21.822H18.331Z`,
          }),
        ],
      });
}
function Mu({ bIsKnockout: e, ...t }) {
  return e
    ? (0, z.jsx)(`svg`, {
        xmlns: `http://www.w3.org/2000/svg`,
        viewBox: `0 0 36 36`,
        fill: `none`,
        ...t,
        children: (0, z.jsx)(`path`, {
          fillRule: `evenodd`,
          clipRule: `evenodd`,
          fill: `currentColor`,
          d: `M18 36C27.9411 36 36 27.9411 36 18C36 8.05887 27.9411 0 18 0C8.05887 0 0 8.05887 0 18C0 27.9411 8.05887 36 18 36ZM23.7101 11.4H20.3621L17.8601 15.45L15.3581 11.4H12.1001L16.4021 17.484L11.9201 24H15.0881L17.9141 19.41L20.8661 24H24.1061L19.2821 17.394L23.7101 11.4Z`,
        }),
      })
    : (0, z.jsxs)(`svg`, {
        xmlns: `http://www.w3.org/2000/svg`,
        viewBox: `0 0 36 36`,
        fill: `none`,
        ...t,
        children: [
          (0, z.jsx)(`circle`, {
            className: U,
            fill: `currentColor`,
            cx: `18`,
            cy: `18`,
            r: `18`,
          }),
          (0, z.jsx)(`path`, {
            className: W,
            fill: `currentColor`,
            d: `M20.3621 11.4H23.7101L19.2821 17.394L24.1061 24H20.8661L17.9141 19.41L15.0881 24H11.9201L16.4021 17.484L12.1001 11.4H15.3581L17.8601 15.45L20.3621 11.4Z`,
          }),
        ],
      });
}
function Nu({ bIsKnockout: e, ...t }) {
  return e
    ? (0, z.jsx)(`svg`, {
        xmlns: `http://www.w3.org/2000/svg`,
        viewBox: `0 0 36 36`,
        fill: `none`,
        ...t,
        children: (0, z.jsx)(`path`, {
          fillRule: `evenodd`,
          clipRule: `evenodd`,
          fill: `currentColor`,
          d: `M18 36C27.9411 36 36 27.9411 36 18C36 8.05887 27.9411 0 18 0C8.05887 0 0 8.05887 0 18C0 27.9411 8.05887 36 18 36ZM16.69 24H19.318V18.996L23.71 11.4H20.848L18.094 16.44L15.358 11.4H12.298L16.69 18.978V24Z`,
        }),
      })
    : (0, z.jsxs)(`svg`, {
        xmlns: `http://www.w3.org/2000/svg`,
        viewBox: `0 0 36 36`,
        fill: `none`,
        ...t,
        children: [
          (0, z.jsx)(`circle`, {
            className: U,
            cx: `18`,
            cy: `18`,
            r: `18`,
            fill: `currentColor`,
          }),
          (0, z.jsx)(`path`, {
            className: W,
            fill: `currentColor`,
            d: `M19.318 24H16.69V18.978L12.298 11.4H15.358L18.094 16.44L20.848 11.4H23.71L19.318 18.996V24Z`,
          }),
        ],
      });
}
function Pu({ bIsKnockout: e, ...t }) {
  return e
    ? (0, z.jsx)(`svg`, {
        xmlns: `http://www.w3.org/2000/svg`,
        viewBox: `0 0 36 36`,
        fill: `none`,
        ...t,
        children: (0, z.jsx)(`path`, {
          fill: `currentColor`,
          fillRule: `evenodd`,
          clipRule: `evenodd`,
          d: `M18 36C27.9411 36 36 27.9411 36 18C36 8.05887 27.9411 0 18 0C8.05887 0 0 8.05887 0 18C0 27.9411 8.05887 36 18 36ZM25 20.1998L19.5555 14.7554V27.1998H16.4444V14.7554L11 20.1998L8.66663 17.8665L18 8.66661L27.3333 17.8665L25 20.1998Z`,
        }),
      })
    : (0, z.jsxs)(`svg`, {
        xmlns: `http://www.w3.org/2000/svg`,
        viewBox: `0 0 36 36`,
        fill: `none`,
        ...t,
        children: [
          (0, z.jsx)(`circle`, {
            className: U,
            fill: `currentColor`,
            cx: `18`,
            cy: `18`,
            r: `18`,
          }),
          (0, z.jsx)(`path`, {
            className: W,
            fill: `currentColor`,
            d: `M19.5555 14.7554L25 20.1998L27.3333 17.8665L18 8.66661L8.66663 17.8665L11 20.1998L16.4444 14.7554V27.1998H19.5555V14.7554Z`,
          }),
        ],
      });
}
function Fu({ bIsKnockout: e, ...t }) {
  return e
    ? (0, z.jsx)(`svg`, {
        xmlns: `http://www.w3.org/2000/svg`,
        viewBox: `0 0 36 36`,
        fill: `none`,
        ...t,
        children: (0, z.jsx)(`path`, {
          fill: `currentColor`,
          fillRule: `evenodd`,
          clipRule: `evenodd`,
          d: `M18 36C27.9411 36 36 27.9411 36 18C36 8.05887 27.9411 0 18 0C8.05887 0 0 8.05887 0 18C0 27.9411 8.05887 36 18 36ZM10.9999 15.6666L16.4444 21.1111L16.4444 8.66663H19.5555L19.5555 21.1111L24.9999 15.6666L27.3333 18L17.9999 27.1998L8.66659 18L10.9999 15.6666Z`,
        }),
      })
    : (0, z.jsxs)(`svg`, {
        xmlns: `http://www.w3.org/2000/svg`,
        viewBox: `0 0 36 36`,
        fill: `none`,
        ...t,
        children: [
          (0, z.jsx)(`circle`, {
            className: U,
            fill: `currentColor`,
            cx: `18`,
            cy: `18`,
            r: `18`,
          }),
          (0, z.jsx)(`path`, {
            className: W,
            fill: `currentColor`,
            d: `M16.4444 21.1111L10.9999 15.6666L8.66659 18L17.9999 27.1998L27.3333 18L24.9999 15.6666L19.5555 21.1111L19.5555 8.66663L16.4444 8.66663L16.4444 21.1111Z`,
          }),
        ],
      });
}
function Iu({ bIsKnockout: e, ...t }) {
  return e
    ? (0, z.jsx)(`svg`, {
        xmlns: `http://www.w3.org/2000/svg`,
        viewBox: `0 0 36 36`,
        fill: `none`,
        ...t,
        children: (0, z.jsx)(`path`, {
          fill: `currentColor`,
          fillRule: `evenodd`,
          clipRule: `evenodd`,
          d: `M18 36C27.9411 36 36 27.9411 36 18C36 8.05887 27.9411 0 18 0C8.05887 0 0 8.05887 0 18C0 27.9411 8.05887 36 18 36ZM20.2664 10.9332L14.8219 16.3777H27.2664V19.4888H14.8219L20.2664 24.9332L17.933 27.2665L8.73314 17.9332L17.933 8.59988L20.2664 10.9332Z`,
        }),
      })
    : (0, z.jsxs)(`svg`, {
        xmlns: `http://www.w3.org/2000/svg`,
        viewBox: `0 0 36 36`,
        fill: `none`,
        ...t,
        children: [
          (0, z.jsx)(`circle`, {
            className: U,
            fill: `currentColor`,
            cx: `18`,
            cy: `18`,
            r: `18`,
          }),
          (0, z.jsx)(`path`, {
            className: W,
            fill: `currentColor`,
            d: `M14.8219 16.3777L20.2664 10.9333L17.933 8.59994L8.73314 17.9332L17.933 27.2666L20.2664 24.9333L14.8219 19.4888L27.2664 19.4888L27.2664 16.3777L14.8219 16.3777Z`,
          }),
        ],
      });
}
function Lu({ bIsKnockout: e, ...t }) {
  return e
    ? (0, z.jsx)(`svg`, {
        xmlns: `http://www.w3.org/2000/svg`,
        viewBox: `0 0 36 36`,
        fill: `none`,
        ...t,
        children: (0, z.jsx)(`path`, {
          fill: `currentColor`,
          fillRule: `evenodd`,
          clipRule: `evenodd`,
          d: `M18 36C27.9411 36 36 27.9411 36 18C36 8.05887 27.9411 0 18 0C8.05887 0 0 8.05887 0 18C0 27.9411 8.05887 36 18 36ZM15.7332 24.9332L21.1776 19.4888H8.73315V16.3777H21.1776L15.7332 10.9332L18.0665 8.59991L27.2664 17.9333L18.0665 27.2666L15.7332 24.9332Z`,
        }),
      })
    : (0, z.jsxs)(`svg`, {
        xmlns: `http://www.w3.org/2000/svg`,
        viewBox: `0 0 36 36`,
        fill: `none`,
        ...t,
        children: [
          (0, z.jsx)(`circle`, {
            className: U,
            fill: `currentColor`,
            cx: `18`,
            cy: `18`,
            r: `18`,
          }),
          (0, z.jsx)(`path`, {
            className: W,
            fill: `currentColor`,
            d: `M21.1776 19.4887L15.7332 24.9332L18.0665 27.2665L27.2664 17.9332L18.0665 8.59985L15.7332 10.9332L21.1776 16.3776L8.73315 16.3776L8.73315 19.4887L21.1776 19.4887Z`,
          }),
        ],
      });
}
function Ru({ bIsKnockout: e, ...t }) {
  return e
    ? (0, z.jsx)(`svg`, {
        xmlns: `http://www.w3.org/2000/svg`,
        viewBox: `0 0 100 36`,
        fill: `none`,
        ...t,
        children: (0, z.jsx)(`path`, {
          fillRule: `evenodd`,
          clipRule: `evenodd`,
          fill: `currentColor`,
          d: `M18 0C8.05888 0 0 8.05888 0 18C0 27.9411 8.05888 36 18 36H82C91.9411 36 100 27.9411 100 18C100 8.05888 91.9411 0 82 0H18ZM21.8011 11.5C22.6531 11.5 23.4391 11.62 24.1591 11.86C24.8791 12.1 25.4851 12.394 25.9771 12.742L24.8611 14.722C24.4171 14.41 23.9191 14.158 23.3671 13.966C22.8271 13.774 22.3111 13.678 21.8191 13.678C21.2191 13.678 20.7511 13.804 20.4151 14.056C20.0791 14.296 19.9111 14.632 19.9111 15.064C19.9111 15.496 20.1091 15.838 20.5051 16.09C20.9011 16.33 21.5071 16.594 22.3231 16.882C23.1631 17.182 23.8351 17.458 24.3391 17.71C24.8431 17.962 25.2811 18.334 25.6531 18.826C26.0371 19.306 26.2291 19.924 26.2291 20.68C26.2291 21.484 26.0191 22.18 25.5991 22.768C25.1911 23.356 24.6151 23.812 23.8711 24.136C23.1271 24.448 22.2751 24.604 21.3151 24.604C20.5351 24.604 19.7371 24.502 18.9211 24.298C18.1171 24.082 17.4091 23.794 16.7971 23.434L17.6251 21.238C18.2011 21.55 18.8071 21.802 19.4431 21.994C20.0911 22.174 20.7271 22.264 21.3511 22.264C22.0351 22.264 22.5451 22.132 22.8811 21.868C23.2291 21.604 23.4031 21.256 23.4031 20.824C23.4031 20.392 23.2171 20.056 22.8451 19.816C22.4731 19.576 21.9031 19.33 21.1351 19.078C20.2711 18.802 19.5751 18.538 19.0471 18.286C18.5191 18.022 18.0631 17.644 17.6791 17.152C17.3071 16.648 17.1211 15.994 17.1211 15.19C17.1211 14.446 17.3131 13.798 17.6971 13.246C18.0931 12.682 18.6451 12.25 19.3531 11.95C20.0611 11.65 20.8771 11.5 21.8011 11.5ZM35.2486 24.388H32.6026V14.056H28.7866V11.788H39.0646V14.056H35.2486V24.388ZM50.8108 11.788H42.3148V24.388H50.8108V22.102H44.9608V19.15H50.0008V16.882H44.9608V14.038H50.8108V11.788ZM65.8582 24.388H62.9962L62.1322 21.94H57.2002L56.3722 24.388H53.6182L58.3342 11.788H60.9982L65.8582 24.388ZM59.6482 14.794L57.9202 19.834H61.4122L59.6482 14.794ZM79.7729 11.788L75.8489 20.734L71.6009 11.788H69.0629V24.388H71.4749V16.468L74.9309 24.028H76.5329L79.9169 16.378V24.388H82.4549V11.788H79.7729Z`,
        }),
      })
    : (0, z.jsxs)(`svg`, {
        xmlns: `http://www.w3.org/2000/svg`,
        viewBox: `0 0 100 36`,
        fill: `none`,
        ...t,
        children: [
          (0, z.jsx)(`path`, {
            className: U,
            fill: `currentColor`,
            d: `M0 18C0 8.05888 8.05888 0 18 0H82C91.9411 0 100 8.05888 100 18C100 27.9411 91.9411 36 82 36H18C8.05888 36 0 27.9411 0 18Z`,
          }),
          (0, z.jsx)(`path`, {
            className: W,
            fill: `currentColor`,
            d: `M21.8011 11.5C22.6531 11.5 23.4391 11.62 24.1591 11.86C24.8791 12.1 25.4851 12.394 25.9771 12.742L24.8611 14.722C24.4171 14.41 23.9191 14.158 23.3671 13.966C22.8271 13.774 22.3111 13.678 21.8191 13.678C21.2191 13.678 20.7511 13.804 20.4151 14.056C20.0791 14.296 19.9111 14.632 19.9111 15.064C19.9111 15.496 20.1091 15.838 20.5051 16.09C20.9011 16.33 21.5071 16.594 22.3231 16.882C23.1631 17.182 23.8351 17.458 24.3391 17.71C24.8431 17.962 25.2811 18.334 25.6531 18.826C26.0371 19.306 26.2291 19.924 26.2291 20.68C26.2291 21.484 26.0191 22.18 25.5991 22.768C25.1911 23.356 24.6151 23.812 23.8711 24.136C23.1271 24.448 22.2751 24.604 21.3151 24.604C20.5351 24.604 19.7371 24.502 18.9211 24.298C18.1171 24.082 17.4091 23.794 16.7971 23.434L17.6251 21.238C18.2011 21.55 18.8071 21.802 19.4431 21.994C20.0911 22.174 20.7271 22.264 21.3511 22.264C22.0351 22.264 22.5451 22.132 22.8811 21.868C23.2291 21.604 23.4031 21.256 23.4031 20.824C23.4031 20.392 23.2171 20.056 22.8451 19.816C22.4731 19.576 21.9031 19.33 21.1351 19.078C20.2711 18.802 19.5751 18.538 19.0471 18.286C18.5191 18.022 18.0631 17.644 17.6791 17.152C17.3071 16.648 17.1211 15.994 17.1211 15.19C17.1211 14.446 17.3131 13.798 17.6971 13.246C18.0931 12.682 18.6451 12.25 19.3531 11.95C20.0611 11.65 20.8771 11.5 21.8011 11.5Z`,
          }),
          (0, z.jsx)(`path`, {
            className: W,
            fill: `currentColor`,
            d: `M35.2486 24.388H32.6026V14.056H28.7866V11.788H39.0646V14.056H35.2486V24.388Z`,
          }),
          (0, z.jsx)(`path`, {
            className: W,
            fill: `currentColor`,
            d: `M42.3148 11.788H50.8108V14.038H44.9608V16.882H50.0008V19.15H44.9608V22.102H50.8108V24.388H42.3148V11.788Z`,
          }),
          (0, z.jsx)(`path`, {
            className: W,
            fill: `currentColor`,
            d: `M65.8582 24.388H62.9962L62.1322 21.94H57.2002L56.3722 24.388H53.6182L58.3342 11.788H60.9982L65.8582 24.388ZM59.6482 14.794L57.9202 19.834H61.4122L59.6482 14.794Z`,
          }),
          (0, z.jsx)(`path`, {
            className: W,
            fill: `currentColor`,
            d: `M75.8489 20.734L79.7729 11.788H82.4549V24.388H79.9169V16.378L76.5329 24.028H74.9309L71.4749 16.468V24.388H69.0629V11.788H71.6009L75.8489 20.734Z`,
          }),
        ],
      });
}
function zu({ bIsKnockout: e, ...t }) {
  return e
    ? (0, z.jsx)(`svg`, {
        xmlns: `http://www.w3.org/2000/svg`,
        viewBox: `0 0 81 36`,
        fill: `none`,
        ...t,
        children: (0, z.jsx)(`path`, {
          fill: `currentColor`,
          fillRule: `evenodd`,
          clipRule: `evenodd`,
          d: `M18 0C8.05888 0 0 8.05888 0 18C0 27.9411 8.05888 36 18 36H61C70.9411 36 79 27.9411 79 18C79 8.05888 70.9411 0 61 0H18ZM21.5 22.5C23.9853 22.5 26 20.4853 26 18C26 15.5147 23.9853 13.5 21.5 13.5C19.0147 13.5 17 15.5147 17 18C17 20.4853 19.0147 22.5 21.5 22.5ZM44 18C44 20.4853 41.9853 22.5 39.5 22.5C37.0147 22.5 35 20.4853 35 18C35 15.5147 37.0147 13.5 39.5 13.5C41.9853 13.5 44 15.5147 44 18ZM57.5 22.5C59.9853 22.5 62 20.4853 62 18C62 15.5147 59.9853 13.5 57.5 13.5C55.0147 13.5 53 15.5147 53 18C53 20.4853 55.0147 22.5 57.5 22.5Z`,
        }),
      })
    : (0, z.jsxs)(`svg`, {
        xmlns: `http://www.w3.org/2000/svg`,
        viewBox: `0 0 81 36`,
        fill: `none`,
        ...t,
        children: [
          (0, z.jsx)(`path`, {
            className: U,
            fill: `currentColor`,
            d: `M0 18C0 8.05888 8.05888 0 18 0H61C70.9411 0 79 8.05888 79 18C79 27.9411 70.9411 36 61 36H18C8.05888 36 0 27.9411 0 18Z`,
          }),
          (0, z.jsx)(`circle`, {
            className: W,
            fill: `currentColor`,
            cx: `21.5`,
            cy: `18`,
            r: `4.5`,
          }),
          (0, z.jsx)(`circle`, {
            className: W,
            fill: `currentColor`,
            cx: `39.5`,
            cy: `18`,
            r: `4.5`,
          }),
          (0, z.jsx)(`circle`, {
            className: W,
            fill: `currentColor`,
            cx: `57.5`,
            cy: `18`,
            r: `4.5`,
          }),
        ],
      });
}
function Bu({ bIsKnockout: e, ...t }) {
  return e
    ? (0, z.jsx)(`svg`, {
        xmlns: `http://www.w3.org/2000/svg`,
        viewBox: `0 0 48 36`,
        fill: `none`,
        ...t,
        children: (0, z.jsx)(`path`, {
          fill: `currentColor`,
          fillRule: `evenodd`,
          clipRule: `evenodd`,
          d: `M12 6C5.37258 6 0 11.3726 0 18C0 24.6274 5.37258 30 12 30H36C42.6274 30 48 24.6274 48 18C48 11.3726 42.6274 6 36 6H12ZM31 11H17V25H31V11Z`,
        }),
      })
    : (0, z.jsxs)(`svg`, {
        xmlns: `http://www.w3.org/2000/svg`,
        viewBox: `0 0 48 36`,
        fill: `none`,
        ...t,
        children: [
          (0, z.jsx)(`rect`, {
            className: U,
            fill: `currentColor`,
            y: `6`,
            width: `48`,
            height: `24`,
            rx: `12`,
          }),
          (0, z.jsx)(`rect`, {
            className: W,
            fill: `currentColor`,
            x: `17`,
            y: `11`,
            width: `14`,
            height: `14`,
          }),
        ],
      });
}
function Vu({ bIsKnockout: e, ...t }) {
  return e
    ? (0, z.jsx)(`svg`, {
        xmlns: `http://www.w3.org/2000/svg`,
        viewBox: `0 0 48 36`,
        fill: `none`,
        ...t,
        children: (0, z.jsx)(`path`, {
          fill: `currentColor`,
          fillRule: `evenodd`,
          clipRule: `evenodd`,
          d: `M12 6C5.37258 6 0 11.3726 0 18C0 24.6274 5.37258 30 12 30H36C42.6274 30 48 24.6274 48 18C48 11.3726 42.6274 6 36 6H12ZM31 11H17V13.8H31V11ZM17 22.2H31V25H17V22.2ZM31 16.6H17V19.4H31V16.6Z`,
        }),
      })
    : (0, z.jsxs)(`svg`, {
        xmlns: `http://www.w3.org/2000/svg`,
        viewBox: `0 0 48 36`,
        fill: `none`,
        ...t,
        children: [
          (0, z.jsx)(`rect`, {
            className: U,
            fill: `currentColor`,
            y: `6`,
            width: `48`,
            height: `24`,
            rx: `12`,
          }),
          (0, z.jsx)(`rect`, {
            className: W,
            fill: `currentColor`,
            x: `17`,
            y: `11`,
            width: `14`,
            height: `2.8`,
          }),
          (0, z.jsx)(`rect`, {
            className: W,
            fill: `currentColor`,
            x: `17`,
            y: `22.2`,
            width: `14`,
            height: `2.8`,
          }),
          (0, z.jsx)(`rect`, {
            className: W,
            fill: `currentColor`,
            x: `17`,
            y: `16.6`,
            width: `14`,
            height: `2.8`,
          }),
        ],
      });
}
function Hu({ bIsKnockout: e, ...t }) {
  return e
    ? (0, z.jsx)(`svg`, {
        xmlns: `http://www.w3.org/2000/svg`,
        viewBox: `0 0 36 32`,
        fill: `none`,
        ...t,
        children: (0, z.jsx)(`path`, {
          fill: `currentColor`,
          fillRule: `evenodd`,
          clipRule: `evenodd`,
          d: `M7.5 0C3.35786 0 0 4.47715 0 10V30C0 31.1046 0.671574 32 1.5 32H34.5C35.3284 32 36 31.1046 36 30V2C36 0.895431 35.3284 0 34.5 0H7.5ZM9.36182 23H17.8218V20.624H12.0078V10.4H9.36182V23ZM25.7635 20.714V10.4H23.7296L19.5896 12.452L20.4356 14.432L23.0816 13.316V20.714H20.1115V23H28.1576V20.714H25.7635Z`,
        }),
      })
    : (0, z.jsxs)(`svg`, {
        xmlns: `http://www.w3.org/2000/svg`,
        viewBox: `0 0 36 32`,
        fill: `none`,
        ...t,
        children: [
          (0, z.jsx)(`path`, {
            className: U,
            fill: `currentColor`,
            d: `M0 10C0 4.47715 3.35786 0 7.5 0H34.5C35.3284 0 36 0.895431 36 2V30C36 31.1046 35.3284 32 34.5 32H1.5C0.671574 32 0 31.1046 0 30V10Z`,
          }),
          (0, z.jsx)(`path`, {
            className: W,
            fill: `currentColor`,
            d: `M17.8218 23H9.36182V10.4H12.0078V20.624H17.8218V23Z`,
          }),
          (0, z.jsx)(`path`, {
            className: W,
            fill: `currentColor`,
            d: `M25.7635 10.4V20.714H28.1576V23H20.1116V20.714H23.0816V13.316L20.4356 14.432L19.5896 12.452L23.7296 10.4H25.7635Z`,
          }),
        ],
      });
}
function Uu({ bIsKnockout: e, ...t }) {
  return e
    ? (0, z.jsx)(`svg`, {
        xmlns: `http://www.w3.org/2000/svg`,
        viewBox: `0 0 36 32`,
        fill: `none`,
        ...t,
        children: (0, z.jsx)(`path`, {
          fill: `currentColor`,
          fillRule: `evenodd`,
          clipRule: `evenodd`,
          d: `M28.5 0C32.6421 0 36 4.47715 36 10V30C36 31.1046 35.3284 32 34.5 32H1.5C0.671573 32 0 31.1046 0 30V2C0 0.895431 0.671573 0 1.5 0H28.5ZM15.8185 23H18.7525L15.7825 18.23C16.5505 17.894 17.1445 17.402 17.5645 16.754C17.9965 16.106 18.2125 15.296 18.2125 14.324C18.2125 13.088 17.8045 12.128 16.9885 11.444C16.1725 10.748 14.9005 10.4 13.1725 10.4H8.45654V23H11.1025V18.752H12.9745H13.2805L15.8185 23ZM11.1025 16.484V12.65H13.0105C13.8385 12.65 14.4385 12.806 14.8105 13.118C15.1945 13.418 15.3865 13.874 15.3865 14.486C15.3865 15.11 15.1885 15.602 14.7925 15.962C14.4085 16.31 13.8685 16.484 13.1725 16.484H11.1025ZM26.6688 20.714V10.4H24.6348L20.4948 12.452L21.3408 14.432L23.9868 13.316V20.714H21.0168V23H29.0628V20.714H26.6688Z`,
        }),
      })
    : (0, z.jsxs)(`svg`, {
        xmlns: `http://www.w3.org/2000/svg`,
        viewBox: `0 0 36 32`,
        fill: `none`,
        ...t,
        children: [
          (0, z.jsx)(`path`, {
            className: U,
            fill: `currentColor`,
            d: `M36 10C36 4.47715 32.6421 0 28.5 0H1.5C0.671574 0 0 0.895431 0 2V30C0 31.1046 0.671574 32 1.5 32H34.5C35.3284 32 36 31.1046 36 30V10Z`,
          }),
          (0, z.jsx)(`path`, {
            className: W,
            fill: `currentColor`,
            d: `M18.7525 23H15.8185L13.2805 18.752H12.9745H11.1025V23H8.45654V10.4H13.1725C14.9005 10.4 16.1725 10.748 16.9885 11.444C17.8045 12.128 18.2125 13.088 18.2125 14.324C18.2125 15.296 17.9965 16.106 17.5645 16.754C17.1445 17.402 16.5505 17.894 15.7825 18.23L18.7525 23ZM11.1025 12.65V16.484H13.1725C13.8685 16.484 14.4085 16.31 14.7925 15.962C15.1885 15.602 15.3865 15.11 15.3865 14.486C15.3865 13.874 15.1945 13.418 14.8105 13.118C14.4385 12.806 13.8385 12.65 13.0105 12.65H11.1025Z`,
          }),
          (0, z.jsx)(`path`, {
            className: W,
            fill: `currentColor`,
            d: `M26.6688 10.4V20.714H29.0628V23H21.0168V20.714H23.9868V13.316L21.3408 14.432L20.4948 12.452L24.6348 10.4H26.6688Z`,
          }),
        ],
      });
}
function Wu({ bIsKnockout: e, ...t }) {
  return e
    ? (0, z.jsx)(`svg`, {
        xmlns: `http://www.w3.org/2000/svg`,
        viewBox: `0 0 36 32`,
        fill: `none`,
        ...t,
        children: (0, z.jsx)(`path`, {
          fill: `currentColor`,
          fillRule: `evenodd`,
          clipRule: `evenodd`,
          d: `M7.5 32C3.35786 32 0 27.5228 0 22V2C0 0.895431 0.671574 0 1.5 0H34.5C35.3284 0 36 0.895431 36 2V30C36 31.1046 35.3284 32 34.5 32H7.5ZM29.0743 20.714H23.0083L25.6183 18.554C26.6623 17.69 27.4363 16.91 27.9403 16.214C28.4443 15.506 28.6963 14.72 28.6963 13.856C28.6963 12.68 28.2583 11.774 27.3823 11.138C26.5063 10.502 25.3423 10.184 23.8903 10.184C23.0743 10.184 22.3063 10.298 21.5863 10.526C20.8783 10.754 20.2483 11.06 19.6963 11.444L20.5963 13.388C20.9683 13.136 21.4003 12.926 21.8923 12.758C22.3963 12.59 22.9123 12.506 23.4403 12.506C24.1483 12.506 24.7243 12.668 25.1683 12.992C25.6243 13.304 25.8523 13.772 25.8523 14.396C25.8523 14.78 25.7623 15.134 25.5823 15.458C25.4023 15.782 25.1623 16.088 24.8623 16.376C24.5743 16.664 24.1543 17.042 23.6023 17.51L23.2963 17.78L19.6603 20.804V23H29.0743V20.714ZM9.32458 23H17.7846V20.624H11.9706V10.4H9.32458V23Z`,
        }),
      })
    : (0, z.jsxs)(`svg`, {
        xmlns: `http://www.w3.org/2000/svg`,
        viewBox: `0 0 36 32`,
        fill: `none`,
        ...t,
        children: [
          (0, z.jsx)(`path`, {
            className: U,
            fill: `currentColor`,
            d: `M0 22C0 27.5228 3.35786 32 7.5 32H34.5C35.3284 32 36 31.1046 36 30V2C36 0.895432 35.3284 0 34.5 0H1.5C0.671574 0 0 0.895432 0 2V22Z`,
          }),
          (0, z.jsx)(`path`, {
            className: W,
            fill: `currentColor`,
            d: `M17.7846 23H9.32458V10.4H11.9706V20.624H17.7846V23Z`,
          }),
          (0, z.jsx)(`path`, {
            className: W,
            fill: `currentColor`,
            d: `M23.0083 20.714H29.0743V23H19.6603V20.804L23.2963 17.78L23.6023 17.51C24.1543 17.042 24.5743 16.664 24.8623 16.376C25.1623 16.088 25.4023 15.782 25.5823 15.458C25.7623 15.134 25.8523 14.78 25.8523 14.396C25.8523 13.772 25.6243 13.304 25.1683 12.992C24.7243 12.668 24.1483 12.506 23.4403 12.506C22.9123 12.506 22.3963 12.59 21.8923 12.758C21.4003 12.926 20.9683 13.136 20.5963 13.388L19.6963 11.444C20.2483 11.06 20.8783 10.754 21.5863 10.526C22.3063 10.298 23.0743 10.184 23.8903 10.184C25.3423 10.184 26.5063 10.502 27.3823 11.138C28.2583 11.774 28.6963 12.68 28.6963 13.856C28.6963 14.72 28.4443 15.506 27.9403 16.214C27.4363 16.91 26.6623 17.69 25.6183 18.554L23.0083 20.714Z`,
          }),
        ],
      });
}
function Gu({ bIsKnockout: e, ...t }) {
  return e
    ? (0, z.jsx)(`svg`, {
        xmlns: `http://www.w3.org/2000/svg`,
        viewBox: `0 0 36 32`,
        fill: `none`,
        ...t,
        children: (0, z.jsx)(`path`, {
          fill: `currentColor`,
          fillRule: `evenodd`,
          clipRule: `evenodd`,
          d: `M28.5 32C32.6421 32 36 27.5228 36 22V2C36 0.895431 35.3284 0 34.5 0H1.5C0.671573 0 0 0.895431 0 2V30C0 31.1046 0.671573 32 1.5 32H28.5ZM28.9796 20.714H22.9136L25.5236 18.554C26.5676 17.69 27.3416 16.91 27.8456 16.214C28.3496 15.506 28.6016 14.72 28.6016 13.856C28.6016 12.68 28.1636 11.774 27.2876 11.138C26.4116 10.502 25.2476 10.184 23.7956 10.184C22.9796 10.184 22.2116 10.298 21.4916 10.526C20.7836 10.754 20.1536 11.06 19.6016 11.444L20.5016 13.388C20.8736 13.136 21.3056 12.926 21.7976 12.758C22.3016 12.59 22.8176 12.506 23.3456 12.506C24.0536 12.506 24.6296 12.668 25.0736 12.992C25.5296 13.304 25.7576 13.772 25.7576 14.396C25.7576 14.78 25.6676 15.134 25.4876 15.458C25.3076 15.782 25.0676 16.088 24.7676 16.376C24.4796 16.664 24.0596 17.042 23.5076 17.51L23.2016 17.78L19.5656 20.804V23H28.9796V20.714ZM14.7813 23H17.7153L14.7453 18.23C15.5133 17.894 16.1073 17.402 16.5273 16.754C16.9593 16.106 17.1753 15.296 17.1753 14.324C17.1753 13.088 16.7673 12.128 15.9513 11.444C15.1353 10.748 13.8633 10.4 12.1353 10.4H7.41931V23H10.0653V18.752H11.9373H12.2433L14.7813 23ZM10.0653 16.484V12.65H11.9733C12.8013 12.65 13.4013 12.806 13.7733 13.118C14.1573 13.418 14.3493 13.874 14.3493 14.486C14.3493 15.11 14.1513 15.602 13.7553 15.962C13.3713 16.31 12.8313 16.484 12.1353 16.484H10.0653Z`,
        }),
      })
    : (0, z.jsxs)(`svg`, {
        xmlns: `http://www.w3.org/2000/svg`,
        viewBox: `0 0 36 32`,
        fill: `none`,
        ...t,
        children: [
          (0, z.jsx)(`path`, {
            className: U,
            fill: `currentColor`,
            d: `M36 22C36 27.5228 32.6421 32 28.5 32H1.5C0.671574 32 0 31.1046 0 30V2C0 0.895432 0.671574 0 1.5 0H34.5C35.3284 0 36 0.895432 36 2V22Z`,
          }),
          (0, z.jsx)(`path`, {
            className: W,
            fill: `currentColor`,
            d: `M17.7153 23H14.7813L12.2433 18.752H11.9373H10.0653V23H7.41931V10.4H12.1353C13.8633 10.4 15.1353 10.748 15.9513 11.444C16.7673 12.128 17.1753 13.088 17.1753 14.324C17.1753 15.296 16.9593 16.106 16.5273 16.754C16.1073 17.402 15.5133 17.894 14.7453 18.23L17.7153 23ZM10.0653 12.65V16.484H12.1353C12.8313 16.484 13.3713 16.31 13.7553 15.962C14.1513 15.602 14.3493 15.11 14.3493 14.486C14.3493 13.874 14.1573 13.418 13.7733 13.118C13.4013 12.806 12.8013 12.65 11.9733 12.65H10.0653Z`,
          }),
          (0, z.jsx)(`path`, {
            className: W,
            fill: `currentColor`,
            d: `M22.9136 20.714H28.9796V23H19.5656V20.804L23.2016 17.78L23.5076 17.51C24.0596 17.042 24.4796 16.664 24.7676 16.376C25.0676 16.088 25.3076 15.782 25.4876 15.458C25.6676 15.134 25.7576 14.78 25.7576 14.396C25.7576 13.772 25.5296 13.304 25.0736 12.992C24.6296 12.668 24.0536 12.506 23.3456 12.506C22.8176 12.506 22.3016 12.59 21.7976 12.758C21.3056 12.926 20.8736 13.136 20.5016 13.388L19.6016 11.444C20.1536 11.06 20.7836 10.754 21.4916 10.526C22.2116 10.298 22.9796 10.184 23.7956 10.184C25.2476 10.184 26.4116 10.502 27.2876 11.138C28.1636 11.774 28.6016 12.68 28.6016 13.856C28.6016 14.72 28.3496 15.506 27.8456 16.214C27.3416 16.91 26.5676 17.69 25.5236 18.554L22.9136 20.714Z`,
          }),
        ],
      });
}
function Ku({ bIsKnockout: e, ...t }) {
  return e
    ? (0, z.jsxs)(`svg`, {
        xmlns: `http://www.w3.org/2000/svg`,
        viewBox: `0 0 36 36`,
        fill: `none`,
        ...t,
        children: [
          (0, z.jsx)(`path`, {
            fill: `currentColor`,
            d: `M11 32V33.601C11 34.926 12.0446 36 13.3333 36H22.6667C23.9554 36 25 34.926 25 33.601V32C22.7984 32.523 20.4394 32.8029 18 32.8029C15.5606 32.8029 13.2016 32.523 11 32Z`,
          }),
          (0, z.jsx)(`path`, {
            fill: `currentColor`,
            d: `M23.1111 0H12L17.5556 5.625L23.1111 0Z`,
          }),
          (0, z.jsx)(`path`, {
            fill: `currentColor`,
            fillRule: `evenodd`,
            clipRule: `evenodd`,
            d: `M18 30.75C27.9411 30.75 36 25.7132 36 19.5C36 13.2868 27.9411 8.25 18 8.25C8.05887 8.25 0 13.2868 0 19.5C0 25.7132 8.05887 30.75 18 30.75ZM25.4679 14.284C24.7852 13.7613 23.7879 13.5 22.4759 13.5C21.6972 13.5 20.9666 13.6173 20.2839 13.852C19.6119 14.0867 19.0092 14.4227 18.4759 14.86L19.4679 16.364C19.8199 16.0973 20.2146 15.8893 20.6519 15.74C21.0999 15.58 21.5639 15.5 22.0439 15.5C22.6732 15.5 23.1639 15.6227 23.5159 15.868C23.8786 16.1133 24.0599 16.4387 24.0599 16.844C24.0599 17.2813 23.8679 17.6227 23.4839 17.868C23.1106 18.1027 22.6146 18.22 21.9959 18.22H20.6999V19.996H22.1399C23.7079 19.996 24.4919 20.508 24.4919 21.532C24.4919 22.0547 24.2839 22.4653 23.8679 22.764C23.4626 23.0627 22.8972 23.212 22.1719 23.212C21.0306 23.212 20.0439 22.876 19.2119 22.204L18.2039 23.932C18.7052 24.3373 19.3186 24.652 20.0439 24.876C20.7799 25.1 21.5532 25.212 22.3639 25.212C23.2172 25.212 23.9959 25.068 24.6999 24.78C25.4039 24.4813 25.9586 24.0653 26.3639 23.532C26.7692 22.988 26.9719 22.364 26.9719 21.66C26.9719 20.892 26.7479 20.2787 26.2999 19.82C25.8626 19.3507 25.2866 19.0413 24.5719 18.892V18.844C25.1799 18.6093 25.6492 18.2733 25.9799 17.836C26.3212 17.388 26.4919 16.8813 26.4919 16.316C26.4919 15.484 26.1506 14.8067 25.4679 14.284ZM9.48901 24.956H17.009V22.844H11.841V13.756H9.48901V24.956Z`,
          }),
        ],
      })
    : (0, z.jsxs)(`svg`, {
        xmlns: `http://www.w3.org/2000/svg`,
        viewBox: `0 0 36 36`,
        fill: `none`,
        ...t,
        children: [
          (0, z.jsx)(`ellipse`, {
            className: U,
            fill: `currentColor`,
            cx: `18`,
            cy: `19.5`,
            rx: `18`,
            ry: `11.25`,
          }),
          (0, z.jsx)(`path`, {
            className: U,
            fill: `currentColor`,
            d: `M11 32V33.601C11 34.926 12.0446 36 13.3333 36H22.6667C23.9554 36 25 34.926 25 33.601V32C22.7984 32.523 20.4394 32.8029 18 32.8029C15.5606 32.8029 13.2016 32.523 11 32Z`,
          }),
          (0, z.jsx)(`path`, {
            className: U,
            fill: `currentColor`,
            d: `M23.1111 0H12L17.5556 5.625L23.1111 0Z`,
          }),
          (0, z.jsx)(`path`, {
            className: W,
            fill: `currentColor`,
            d: `M17.009 24.956H9.48901V13.756H11.841V22.844H17.009V24.956Z`,
          }),
          (0, z.jsx)(`path`, {
            className: W,
            fill: `currentColor`,
            d: `M22.4759 13.5C23.7879 13.5 24.7852 13.7613 25.4679 14.284C26.1506 14.8067 26.4919 15.484 26.4919 16.316C26.4919 16.8813 26.3212 17.388 25.9799 17.836C25.6492 18.2733 25.1799 18.6093 24.5719 18.844V18.892C25.2866 19.0413 25.8626 19.3507 26.2999 19.82C26.7479 20.2787 26.9719 20.892 26.9719 21.66C26.9719 22.364 26.7692 22.988 26.3639 23.532C25.9586 24.0653 25.4039 24.4813 24.6999 24.78C23.9959 25.068 23.2172 25.212 22.3639 25.212C21.5532 25.212 20.7799 25.1 20.0439 24.876C19.3186 24.652 18.7052 24.3373 18.2039 23.932L19.2119 22.204C20.0439 22.876 21.0306 23.212 22.1719 23.212C22.8972 23.212 23.4626 23.0627 23.8679 22.764C24.2839 22.4653 24.4919 22.0547 24.4919 21.532C24.4919 20.508 23.7079 19.996 22.1399 19.996H20.6999V18.22H21.9959C22.6146 18.22 23.1106 18.1027 23.4839 17.868C23.8679 17.6227 24.0599 17.2813 24.0599 16.844C24.0599 16.4387 23.8786 16.1133 23.5159 15.868C23.1639 15.6227 22.6732 15.5 22.0439 15.5C21.5639 15.5 21.0999 15.58 20.6519 15.74C20.2146 15.8893 19.8199 16.0973 19.4679 16.364L18.4759 14.86C19.0092 14.4227 19.6119 14.0867 20.2839 13.852C20.9666 13.6173 21.6972 13.5 22.4759 13.5Z`,
          }),
        ],
      });
}
function qu({ bIsKnockout: e, ...t }) {
  return e
    ? (0, z.jsxs)(`svg`, {
        xmlns: `http://www.w3.org/2000/svg`,
        viewBox: `0 0 36 36`,
        fill: `none`,
        ...t,
        children: [
          (0, z.jsx)(`path`, {
            fill: `currentColor`,
            d: `M11 32V33.601C11 34.926 12.0446 36 13.3333 36H22.6667C23.9554 36 25 34.926 25 33.601V32C22.7984 32.523 20.4394 32.8029 18 32.8029C15.5606 32.8029 13.2016 32.523 11 32Z`,
          }),
          (0, z.jsx)(`path`, {
            fill: `currentColor`,
            d: `M23.1111 0H12L17.5556 5.625L23.1111 0Z`,
          }),
          (0, z.jsx)(`path`, {
            fill: `currentColor`,
            fillRule: `evenodd`,
            clipRule: `evenodd`,
            d: `M18 30.75C27.9411 30.75 36 25.7132 36 19.5C36 13.2868 27.9411 8.25 18 8.25C8.05887 8.25 0 13.2868 0 19.5C0 25.7132 8.05887 30.75 18 30.75ZM26.5882 14.284C25.9056 13.7613 24.9082 13.5 23.5962 13.5C22.8176 13.5 22.0869 13.6173 21.4043 13.852C20.7323 14.0867 20.1296 14.4227 19.5963 14.86L20.5882 16.364C20.9403 16.0973 21.3349 15.8893 21.7723 15.74C22.2202 15.58 22.6842 15.5 23.1642 15.5C23.7936 15.5 24.2843 15.6227 24.6362 15.868C24.9989 16.1133 25.1803 16.4387 25.1803 16.844C25.1803 17.2813 24.9883 17.6227 24.6043 17.868C24.2309 18.1027 23.7349 18.22 23.1162 18.22H21.8203V19.996H23.2603C24.8283 19.996 25.6122 20.508 25.6122 21.532C25.6122 22.0547 25.4042 22.4653 24.9883 22.764C24.5829 23.0627 24.0176 23.212 23.2923 23.212C22.1509 23.212 21.1643 22.876 20.3323 22.204L19.3242 23.932C19.8256 24.3373 20.4389 24.652 21.1642 24.876C21.9002 25.1 22.6736 25.212 23.4842 25.212C24.3376 25.212 25.1162 25.068 25.8202 24.78C26.5243 24.4813 27.0789 24.0653 27.4842 23.532C27.8896 22.988 28.0923 22.364 28.0923 21.66C28.0923 20.892 27.8682 20.2787 27.4202 19.82C26.9829 19.3507 26.4069 19.0413 25.6922 18.892V18.844C26.3002 18.6093 26.7696 18.2733 27.1003 17.836C27.4416 17.388 27.6122 16.8813 27.6122 16.316C27.6122 15.484 27.2709 14.8067 26.5882 14.284ZM15.544 24.956H18.152L15.512 20.716C16.1947 20.4173 16.7227 19.98 17.096 19.404C17.48 18.828 17.672 18.108 17.672 17.244C17.672 16.1453 17.3093 15.292 16.584 14.684C15.8587 14.0653 14.728 13.756 13.192 13.756H9V24.956H11.352V21.18H13.016H13.288L15.544 24.956ZM11.352 19.164V15.756H13.048C13.784 15.756 14.3173 15.8947 14.648 16.172C14.9893 16.4387 15.16 16.844 15.16 17.388C15.16 17.9427 14.984 18.38 14.632 18.7C14.2907 19.0093 13.8107 19.164 13.192 19.164H11.352Z`,
          }),
        ],
      })
    : (0, z.jsxs)(`svg`, {
        xmlns: `http://www.w3.org/2000/svg`,
        viewBox: `0 0 36 36`,
        fill: `none`,
        ...t,
        children: [
          (0, z.jsx)(`ellipse`, {
            className: U,
            fill: `currentColor`,
            cx: `18`,
            cy: `19.5`,
            rx: `18`,
            ry: `11.25`,
          }),
          (0, z.jsx)(`path`, {
            className: U,
            fill: `currentColor`,
            d: `M11 32V33.601C11 34.926 12.0446 36 13.3333 36H22.6667C23.9554 36 25 34.926 25 33.601V32C22.7984 32.523 20.4394 32.8029 18 32.8029C15.5606 32.8029 13.2016 32.523 11 32Z`,
          }),
          (0, z.jsx)(`path`, {
            className: U,
            fill: `currentColor`,
            d: `M23.1111 0H12L17.5556 5.625L23.1111 0Z`,
          }),
          (0, z.jsx)(`path`, {
            className: W,
            fill: `currentColor`,
            d: `M18.152 24.956H15.544L13.288 21.18H13.016H11.352V24.956H9V13.756H13.192C14.728 13.756 15.8587 14.0653 16.584 14.684C17.3093 15.292 17.672 16.1453 17.672 17.244C17.672 18.108 17.48 18.828 17.096 19.404C16.7227 19.98 16.1947 20.4173 15.512 20.716L18.152 24.956ZM11.352 15.756V19.164H13.192C13.8107 19.164 14.2907 19.0093 14.632 18.7C14.984 18.38 15.16 17.9427 15.16 17.388C15.16 16.844 14.9893 16.4387 14.648 16.172C14.3173 15.8947 13.784 15.756 13.048 15.756H11.352Z`,
          }),
          (0, z.jsx)(`path`, {
            className: W,
            fill: `currentColor`,
            d: `M23.5962 13.5C24.9082 13.5 25.9056 13.7613 26.5882 14.284C27.2709 14.8067 27.6122 15.484 27.6122 16.316C27.6122 16.8813 27.4416 17.388 27.1003 17.836C26.7696 18.2733 26.3002 18.6093 25.6922 18.844V18.892C26.4069 19.0413 26.9829 19.3507 27.4202 19.82C27.8682 20.2787 28.0923 20.892 28.0923 21.66C28.0923 22.364 27.8896 22.988 27.4842 23.532C27.0789 24.0653 26.5243 24.4813 25.8202 24.78C25.1162 25.068 24.3376 25.212 23.4843 25.212C22.6736 25.212 21.9003 25.1 21.1643 24.876C20.4389 24.652 19.8256 24.3373 19.3243 23.932L20.3323 22.204C21.1643 22.876 22.1509 23.212 23.2923 23.212C24.0176 23.212 24.5829 23.0627 24.9882 22.764C25.4042 22.4653 25.6122 22.0547 25.6122 21.532C25.6122 20.508 24.8283 19.996 23.2603 19.996H21.8203V18.22H23.1163C23.7349 18.22 24.2309 18.1027 24.6043 17.868C24.9883 17.6227 25.1803 17.2813 25.1803 16.844C25.1803 16.4387 24.9989 16.1133 24.6363 15.868C24.2843 15.6227 23.7936 15.5 23.1643 15.5C22.6842 15.5 22.2203 15.58 21.7723 15.74C21.3349 15.8893 20.9403 16.0973 20.5883 16.364L19.5963 14.86C20.1296 14.4227 20.7323 14.0867 21.4043 13.852C22.0869 13.6173 22.8176 13.5 23.5962 13.5Z`,
          }),
        ],
      });
}
function Ju({ bIsKnockout: e, ...t }) {
  return e
    ? (0, z.jsxs)(`svg`, {
        xmlns: `http://www.w3.org/2000/svg`,
        viewBox: `0 0 36 36`,
        fill: `none`,
        ...t,
        children: [
          (0, z.jsx)(`path`, {
            fill: `currentColor`,
            fillRule: `evenodd`,
            clipRule: `evenodd`,
            d: `M18 24.75C27.9411 24.75 36 19.7132 36 13.5C36 7.2868 27.9411 2.25 18 2.25C8.05887 2.25 0 7.2868 0 13.5C0 19.7132 8.05887 24.75 18 24.75ZM20.8833 18.9875H23.6775L20.849 14.4447C21.5804 14.1247 22.1461 13.6561 22.5461 13.039C22.9575 12.4218 23.1633 11.6504 23.1633 10.7247C23.1633 9.54755 22.7747 8.63326 21.9975 7.98183C21.2204 7.31898 20.009 6.98755 18.3633 6.98755H13.8718V18.9875H16.3918V14.9418H18.1747H18.4661L20.8833 18.9875ZM16.3918 12.7818V9.13041H18.209C18.9975 9.13041 19.569 9.27898 19.9233 9.57612C20.289 9.86183 20.4718 10.2961 20.4718 10.879C20.4718 11.4733 20.2833 11.9418 19.9061 12.2847C19.5404 12.6161 19.0261 12.7818 18.3633 12.7818H16.3918Z`,
          }),
          (0, z.jsx)(`path`, {
            fill: `currentColor`,
            d: `M11 26V31.601C11 32.926 12.0446 34 13.3333 34H22.6667C23.9554 34 25 32.926 25 31.601V26C22.7984 26.523 20.4394 26.8029 18 26.8029C15.5606 26.8029 13.2016 26.523 11 26Z`,
          }),
        ],
      })
    : (0, z.jsxs)(`svg`, {
        xmlns: `http://www.w3.org/2000/svg`,
        viewBox: `0 0 36 36`,
        fill: `none`,
        ...t,
        children: [
          (0, z.jsx)(`ellipse`, {
            className: U,
            fill: `currentColor`,
            cx: `18`,
            cy: `13.5`,
            rx: `18`,
            ry: `11.25`,
          }),
          (0, z.jsx)(`path`, {
            className: W,
            fill: `currentColor`,
            d: `M23.6775 18.9875H20.8833L18.4661 14.9418H18.1747H16.3918V18.9875H13.8718V6.98755H18.3633C20.009 6.98755 21.2204 7.31898 21.9975 7.98184C22.7747 8.63326 23.1633 9.54755 23.1633 10.7247C23.1633 11.6504 22.9575 12.4218 22.5461 13.039C22.1461 13.6561 21.5804 14.1247 20.849 14.4447L23.6775 18.9875ZM16.3918 9.13041V12.7818H18.3633C19.0261 12.7818 19.5404 12.6161 19.9061 12.2847C20.2833 11.9418 20.4718 11.4733 20.4718 10.879C20.4718 10.2961 20.289 9.86183 19.9233 9.57612C19.569 9.27898 18.9975 9.13041 18.209 9.13041H16.3918Z`,
          }),
          (0, z.jsx)(`path`, {
            className: U,
            fill: `currentColor`,
            d: `M11 26V31.601C11 32.926 12.0446 34 13.3333 34H22.6667C23.9554 34 25 32.926 25 31.601V26C22.7984 26.523 20.4394 26.8029 18 26.8029C15.5606 26.8029 13.2016 26.523 11 26Z`,
          }),
        ],
      });
}
function Yu({ bIsKnockout: e, ...t }) {
  return e
    ? (0, z.jsxs)(`svg`, {
        xmlns: `http://www.w3.org/2000/svg`,
        viewBox: `0 0 36 36`,
        fill: `none`,
        ...t,
        children: [
          (0, z.jsx)(`path`, {
            fill: `currentColor`,
            fillRule: `evenodd`,
            clipRule: `evenodd`,
            d: `M18 24.75C27.9411 24.75 36 19.7132 36 13.5C36 7.2868 27.9411 2.25 18 2.25C8.05887 2.25 0 7.2868 0 13.5C0 19.7132 8.05887 24.75 18 24.75ZM14 19H23V16.7371H16.8149V7H14V19Z`,
          }),
          (0, z.jsx)(`path`, {
            fill: `currentColor`,
            d: `M11 26V31.601C11 32.926 12.0446 34 13.3333 34H22.6667C23.9554 34 25 32.926 25 31.601V26C22.7984 26.523 20.4394 26.8029 18 26.8029C15.5606 26.8029 13.2016 26.523 11 26Z`,
          }),
        ],
      })
    : (0, z.jsxs)(`svg`, {
        xmlns: `http://www.w3.org/2000/svg`,
        viewBox: `0 0 36 36`,
        fill: `none`,
        ...t,
        children: [
          (0, z.jsx)(`ellipse`, {
            className: U,
            fill: `currentColor`,
            cx: `18`,
            cy: `13.5`,
            rx: `18`,
            ry: `11.25`,
          }),
          (0, z.jsx)(`path`, {
            className: W,
            fill: `currentColor`,
            d: `M23 19H14V7H16.8149V16.7371H23V19Z`,
          }),
          (0, z.jsx)(`path`, {
            className: U,
            fill: `currentColor`,
            d: `M11 26V31.601C11 32.926 12.0446 34 13.3333 34H22.6667C23.9554 34 25 32.926 25 31.601V26C22.7984 26.523 20.4394 26.8029 18 26.8029C15.5606 26.8029 13.2016 26.523 11 26Z`,
          }),
        ],
      });
}
function Xu({ bIsKnockout: e, ...t }) {
  return e
    ? (0, z.jsx)(`svg`, {
        xmlns: `http://www.w3.org/2000/svg`,
        viewBox: `0 0 36 36`,
        fill: `none`,
        ...t,
        children: (0, z.jsx)(`path`, {
          fill: `currentColor`,
          fillRule: `evenodd`,
          clipRule: `evenodd`,
          d: `M2 0C0.895431 0 0 0.895431 0 2V34C0 35.1046 0.895431 36 2 36H34C35.1046 36 36 35.1046 36 34V2C36 0.895431 35.1046 0 34 0H2ZM8.62341 24.75H17.0834V22.374H11.2694V12.15H8.62341V24.75ZM27.3111 19.854V12.15H24.8631L18.6891 20.16V21.888H24.6291V24.75H27.3111V21.888H29.1291V19.854H27.3111ZM21.2631 19.854L24.7371 15.3V19.854H21.2631Z`,
        }),
      })
    : (0, z.jsxs)(`svg`, {
        xmlns: `http://www.w3.org/2000/svg`,
        viewBox: `0 0 36 36`,
        fill: `none`,
        ...t,
        children: [
          (0, z.jsx)(`path`, {
            className: U,
            fill: `currentColor`,
            d: `M0 2C0 0.895431 0.895431 0 2 0H34C35.1046 0 36 0.895431 36 2V34C36 35.1046 35.1046 36 34 36H2C0.895431 36 0 35.1046 0 34V2Z`,
          }),
          (0, z.jsx)(`path`, {
            className: W,
            fill: `currentColor`,
            d: `M17.0834 24.75H8.62341V12.15H11.2694V22.374H17.0834V24.75Z`,
          }),
          (0, z.jsx)(`path`, {
            className: W,
            fill: `currentColor`,
            d: `M27.3111 12.15V19.854H29.1291V21.888H27.3111V24.75H24.6291V21.888H18.6891V20.16L24.8631 12.15H27.3111ZM24.7371 15.3L21.2631 19.854H24.7371V15.3Z`,
          }),
        ],
      });
}
function Zu({ bIsKnockout: e, ...t }) {
  return e
    ? (0, z.jsx)(`svg`, {
        xmlns: `http://www.w3.org/2000/svg`,
        viewBox: `0 0 36 36`,
        fill: `none`,
        ...t,
        children: (0, z.jsx)(`path`, {
          fill: `currentColor`,
          fillRule: `evenodd`,
          clipRule: `evenodd`,
          d: `M2 0C0.895431 0 0 0.895431 0 2V34C0 35.1046 0.895431 36 2 36H34C35.1046 36 36 35.1046 36 34V2C36 0.895431 35.1046 0 34 0H2ZM8.23669 24.75H16.6967V22.374H10.8827V12.15H8.23669V24.75ZM27.3744 14.4V12.15H19.3284V18.648L21.0024 19.566C21.3744 19.266 21.7524 19.044 22.1364 18.9C22.5204 18.744 22.9404 18.666 23.3964 18.666C24.0084 18.666 24.4884 18.828 24.8364 19.152C25.1964 19.476 25.3764 19.944 25.3764 20.556C25.3764 21.252 25.1424 21.786 24.6744 22.158C24.2064 22.53 23.5464 22.716 22.6944 22.716C21.5664 22.716 20.5404 22.404 19.6164 21.78L18.6804 23.796C19.1484 24.192 19.7364 24.498 20.4444 24.714C21.1524 24.93 21.9144 25.038 22.7304 25.038C23.8344 25.038 24.7884 24.852 25.5924 24.48C26.4084 24.096 27.0264 23.562 27.4464 22.878C27.8784 22.194 28.0944 21.396 28.0944 20.484C28.0944 19.26 27.7524 18.33 27.0684 17.694C26.3964 17.046 25.4964 16.722 24.3684 16.722C23.9244 16.722 23.4804 16.776 23.0364 16.884C22.6044 16.98 22.2144 17.136 21.8664 17.352V14.4H27.3744Z`,
        }),
      })
    : (0, z.jsxs)(`svg`, {
        xmlns: `http://www.w3.org/2000/svg`,
        viewBox: `0 0 36 36`,
        fill: `none`,
        ...t,
        children: [
          (0, z.jsx)(`path`, {
            className: U,
            fill: `currentColor`,
            d: `M0 2C0 0.895431 0.895431 0 2 0H34C35.1046 0 36 0.895431 36 2V34C36 35.1046 35.1046 36 34 36H2C0.895431 36 0 35.1046 0 34V2Z`,
          }),
          (0, z.jsx)(`path`, {
            className: W,
            fill: `currentColor`,
            d: `M16.6967 24.75H8.23669V12.15H10.8827V22.374H16.6967V24.75Z`,
          }),
          (0, z.jsx)(`path`, {
            className: W,
            fill: `currentColor`,
            d: `M27.3744 12.15V14.4H21.8664V17.352C22.2144 17.136 22.6044 16.98 23.0364 16.884C23.4804 16.776 23.9244 16.722 24.3684 16.722C25.4964 16.722 26.3964 17.046 27.0684 17.694C27.7524 18.33 28.0944 19.26 28.0944 20.484C28.0944 21.396 27.8784 22.194 27.4464 22.878C27.0264 23.562 26.4084 24.096 25.5924 24.48C24.7884 24.852 23.8344 25.038 22.7304 25.038C21.9144 25.038 21.1524 24.93 20.4444 24.714C19.7364 24.498 19.1484 24.192 18.6804 23.796L19.6164 21.78C20.5404 22.404 21.5664 22.716 22.6944 22.716C23.5464 22.716 24.2064 22.53 24.6744 22.158C25.1424 21.786 25.3764 21.252 25.3764 20.556C25.3764 19.944 25.1964 19.476 24.8364 19.152C24.4884 18.828 24.0084 18.666 23.3964 18.666C22.9404 18.666 22.5204 18.744 22.1364 18.9C21.7524 19.044 21.3744 19.266 21.0024 19.566L19.3284 18.648V12.15H27.3744Z`,
          }),
        ],
      });
}
function Qu({ bIsKnockout: e, ...t }) {
  return e
    ? (0, z.jsx)(`svg`, {
        xmlns: `http://www.w3.org/2000/svg`,
        viewBox: `0 0 36 36`,
        fill: `none`,
        ...t,
        children: (0, z.jsx)(`path`, {
          fill: `currentColor`,
          fillRule: `evenodd`,
          clipRule: `evenodd`,
          d: `M2 0C0.895431 0 0 0.895431 0 2V34C0 35.1046 0.895431 36 2 36H34C35.1046 36 36 35.1046 36 34V2C36 0.895431 35.1046 0 34 0H2ZM14.5176 24.75H17.4516L14.4816 19.98C15.2496 19.644 15.8436 19.152 16.2636 18.504C16.6956 17.856 16.9116 17.046 16.9116 16.074C16.9116 14.838 16.5036 13.878 15.6876 13.194C14.8716 12.498 13.5996 12.15 11.8716 12.15H7.15564V24.75H9.80164V20.502H11.6736H11.9796L14.5176 24.75ZM9.80164 18.234V14.4H11.7096C12.5376 14.4 13.1376 14.556 13.5096 14.868C13.8936 15.168 14.0856 15.624 14.0856 16.236C14.0856 16.86 13.8876 17.352 13.4916 17.712C13.1076 18.06 12.5676 18.234 11.8716 18.234H9.80164ZM27.6539 19.854V12.15H25.2059L19.0319 20.16V21.888H24.9719V24.75H27.6539V21.888H29.4719V19.854H27.6539ZM21.6059 19.854L25.0799 15.3V19.854H21.6059Z`,
        }),
      })
    : (0, z.jsxs)(`svg`, {
        xmlns: `http://www.w3.org/2000/svg`,
        viewBox: `0 0 36 36`,
        fill: `none`,
        ...t,
        children: [
          (0, z.jsx)(`path`, {
            className: U,
            fill: `currentColor`,
            d: `M0 2C0 0.895431 0.895431 0 2 0H34C35.1046 0 36 0.895431 36 2V34C36 35.1046 35.1046 36 34 36H2C0.895431 36 0 35.1046 0 34V2Z`,
          }),
          (0, z.jsx)(`path`, {
            className: W,
            fill: `currentColor`,
            d: `M17.4516 24.75H14.5176L11.9796 20.502H11.6736H9.80164V24.75H7.15564V12.15H11.8716C13.5996 12.15 14.8716 12.498 15.6876 13.194C16.5036 13.878 16.9116 14.838 16.9116 16.074C16.9116 17.046 16.6956 17.856 16.2636 18.504C15.8436 19.152 15.2496 19.644 14.4816 19.98L17.4516 24.75ZM9.80164 14.4V18.234H11.8716C12.5676 18.234 13.1076 18.06 13.4916 17.712C13.8876 17.352 14.0856 16.86 14.0856 16.236C14.0856 15.624 13.8936 15.168 13.5096 14.868C13.1376 14.556 12.5376 14.4 11.7096 14.4H9.80164Z`,
          }),
          (0, z.jsx)(`path`, {
            className: W,
            fill: `currentColor`,
            d: `M27.6539 12.15V19.854H29.4719V21.888H27.6539V24.75H24.9719V21.888H19.0319V20.16L25.2059 12.15H27.6539ZM25.0799 15.3L21.6059 19.854H25.0799V15.3Z`,
          }),
        ],
      });
}
function $u({ bIsKnockout: e, ...t }) {
  return e
    ? (0, z.jsx)(`svg`, {
        xmlns: `http://www.w3.org/2000/svg`,
        viewBox: `0 0 36 36`,
        fill: `none`,
        ...t,
        children: (0, z.jsx)(`path`, {
          fill: `currentColor`,
          fillRule: `evenodd`,
          clipRule: `evenodd`,
          d: `M2 0C0.895431 0 0 0.895431 0 2V34C0 35.1046 0.895431 36 2 36H34C35.1046 36 36 35.1046 36 34V2C36 0.895431 35.1046 0 34 0H2ZM14.6934 24.75H17.6274L14.6574 19.98C15.4254 19.644 16.0194 19.152 16.4394 18.504C16.8714 17.856 17.0874 17.046 17.0874 16.074C17.0874 14.838 16.6794 13.878 15.8634 13.194C15.0474 12.498 13.7754 12.15 12.0474 12.15H7.33142V24.75H9.97742V20.502H11.8494H12.1554L14.6934 24.75ZM9.97742 18.234V14.4H11.8854C12.7134 14.4 13.3134 14.556 13.6854 14.868C14.0694 15.168 14.2614 15.624 14.2614 16.236C14.2614 16.86 14.0634 17.352 13.6674 17.712C13.2834 18.06 12.7434 18.234 12.0474 18.234H9.97742ZM28.2797 14.4V12.15H20.2337V18.648L21.9077 19.566C22.2797 19.266 22.6577 19.044 23.0417 18.9C23.4257 18.744 23.8457 18.666 24.3017 18.666C24.9137 18.666 25.3937 18.828 25.7417 19.152C26.1017 19.476 26.2817 19.944 26.2817 20.556C26.2817 21.252 26.0477 21.786 25.5797 22.158C25.1117 22.53 24.4517 22.716 23.5997 22.716C22.4717 22.716 21.4457 22.404 20.5217 21.78L19.5857 23.796C20.0537 24.192 20.6417 24.498 21.3497 24.714C22.0577 24.93 22.8197 25.038 23.6357 25.038C24.7397 25.038 25.6937 24.852 26.4977 24.48C27.3137 24.096 27.9317 23.562 28.3517 22.878C28.7837 22.194 28.9997 21.396 28.9997 20.484C28.9997 19.26 28.6577 18.33 27.9737 17.694C27.3017 17.046 26.4017 16.722 25.2737 16.722C24.8297 16.722 24.3857 16.776 23.9417 16.884C23.5097 16.98 23.1197 17.136 22.7717 17.352V14.4H28.2797Z`,
        }),
      })
    : (0, z.jsxs)(`svg`, {
        xmlns: `http://www.w3.org/2000/svg`,
        viewBox: `0 0 36 36`,
        fill: `none`,
        ...t,
        children: [
          (0, z.jsx)(`path`, {
            className: U,
            fill: `currentColor`,
            d: `M0 2C0 0.895431 0.895431 0 2 0H34C35.1046 0 36 0.895431 36 2V34C36 35.1046 35.1046 36 34 36H2C0.895431 36 0 35.1046 0 34V2Z`,
          }),
          (0, z.jsx)(`path`, {
            className: W,
            fill: `currentColor`,
            d: `M17.6274 24.75H14.6934L12.1554 20.502H11.8494H9.97742V24.75H7.33142V12.15H12.0474C13.7754 12.15 15.0474 12.498 15.8634 13.194C16.6794 13.878 17.0874 14.838 17.0874 16.074C17.0874 17.046 16.8714 17.856 16.4394 18.504C16.0194 19.152 15.4254 19.644 14.6574 19.98L17.6274 24.75ZM9.97742 14.4V18.234H12.0474C12.7434 18.234 13.2834 18.06 13.6674 17.712C14.0634 17.352 14.2614 16.86 14.2614 16.236C14.2614 15.624 14.0694 15.168 13.6854 14.868C13.3134 14.556 12.7134 14.4 11.8854 14.4H9.97742Z`,
          }),
          (0, z.jsx)(`path`, {
            className: W,
            fill: `currentColor`,
            d: `M28.2797 12.15V14.4H22.7717V17.352C23.1197 17.136 23.5097 16.98 23.9417 16.884C24.3857 16.776 24.8297 16.722 25.2737 16.722C26.4017 16.722 27.3017 17.046 27.9737 17.694C28.6577 18.33 28.9997 19.26 28.9997 20.484C28.9997 21.396 28.7837 22.194 28.3517 22.878C27.9317 23.562 27.3137 24.096 26.4977 24.48C25.6937 24.852 24.7397 25.038 23.6357 25.038C22.8197 25.038 22.0577 24.93 21.3497 24.714C20.6417 24.498 20.0537 24.192 19.5857 23.796L20.5217 21.78C21.4457 22.404 22.4717 22.716 23.5997 22.716C24.4517 22.716 25.1117 22.53 25.5797 22.158C26.0477 21.786 26.2817 21.252 26.2817 20.556C26.2817 19.944 26.1017 19.476 25.7417 19.152C25.3937 18.828 24.9137 18.666 24.3017 18.666C23.8457 18.666 23.4257 18.744 23.0417 18.9C22.6577 19.044 22.2797 19.266 21.9077 19.566L20.2337 18.648V12.15H28.2797Z`,
          }),
        ],
      });
}
function ed({ bIsKnockout: e, ...t }) {
  return e
    ? (0, z.jsx)(`svg`, {
        xmlns: `http://www.w3.org/2000/svg`,
        viewBox: `0 0 36 36`,
        fill: `none`,
        ...t,
        children: (0, z.jsx)(`path`, {
          fill: `currentColor`,
          fillRule: `evenodd`,
          clipRule: `evenodd`,
          d: `M5.73583 3C3.6326 3 1.88863 4.6288 1.74515 6.72713L0.292161 27.9771C0.134133 30.2883 1.96629 32.25 4.28284 32.25H31.7172C34.0337 32.25 35.8659 30.2883 35.7078 27.9771L34.2548 6.72713C34.1114 4.6288 32.3674 3 30.2642 3H5.73583ZM14.8236 24.0625H23.2836V21.6865H17.4696V11.4625H14.8236V24.0625Z`,
        }),
      })
    : (0, z.jsxs)(`svg`, {
        xmlns: `http://www.w3.org/2000/svg`,
        viewBox: `0 0 36 36`,
        fill: `none`,
        ...t,
        children: [
          (0, z.jsx)(`path`, {
            className: U,
            fill: `currentColor`,
            d: `M1.74515 6.72713C1.88863 4.6288 3.6326 3 5.73584 3H30.2642C32.3674 3 34.1114 4.6288 34.2548 6.72713L35.7078 27.9771C35.8659 30.2883 34.0337 32.25 31.7172 32.25H4.28284C1.96629 32.25 0.134134 30.2883 0.292162 27.9771L1.74515 6.72713Z`,
          }),
          (0, z.jsx)(`path`, {
            className: W,
            fill: `currentColor`,
            d: `M23.2836 24.0625H14.8236V11.4625H17.4696V21.6865H23.2836V24.0625Z`,
          }),
        ],
      });
}
function td({ bIsKnockout: e, ...t }) {
  return e
    ? (0, z.jsxs)(`svg`, {
        xmlns: `http://www.w3.org/2000/svg`,
        viewBox: `0 0 36 36`,
        fill: `none`,
        ...t,
        children: [
          (0, z.jsx)(`path`, {
            fill: `currentColor`,
            fillRule: `evenodd`,
            clipRule: `evenodd`,
            d: `M6.6282 8C4.52356 8 2.77893 9.6309 2.63727 11.7308L1.28806 31.7308C1.13224 34.0406 2.96389 36 5.27899 36H30.7211C33.0362 36 34.8679 34.0406 34.7121 31.7308L33.3629 11.7308C33.2212 9.63091 31.4766 8 29.3719 8H6.6282ZM14.8237 28.0625H23.2837V25.6865H17.4697V15.4625H14.8237V28.0625Z`,
          }),
          (0, z.jsx)(`path`, {
            fill: `currentColor`,
            d: `M24 0H12L18 6L24 0Z`,
          }),
        ],
      })
    : (0, z.jsxs)(`svg`, {
        xmlns: `http://www.w3.org/2000/svg`,
        viewBox: `0 0 36 36`,
        fill: `none`,
        ...t,
        children: [
          (0, z.jsx)(`path`, {
            className: U,
            fill: `currentColor`,
            d: `M2.63721 11.7308C2.77887 9.6309 4.5235 8 6.62814 8H29.3719C31.4765 8 33.2211 9.63091 33.3628 11.7308L34.712 31.7308C34.8678 34.0406 33.0362 36 30.7211 36H5.27893C2.96382 36 1.13218 34.0406 1.288 31.7308L2.63721 11.7308Z`,
          }),
          (0, z.jsx)(`path`, {
            className: W,
            fill: `currentColor`,
            d: `M23.2836 28.0625H14.8236V15.4625H17.4696V25.6865H23.2836V28.0625Z`,
          }),
          (0, z.jsx)(`path`, {
            className: U,
            fill: `currentColor`,
            d: `M24 0H12L18 6L24 0Z`,
          }),
        ],
      });
}
function nd({ bIsKnockout: e, ...t }) {
  return e
    ? (0, z.jsx)(`svg`, {
        xmlns: `http://www.w3.org/2000/svg`,
        viewBox: `0 0 36 36`,
        fill: `none`,
        ...t,
        children: (0, z.jsx)(`path`, {
          fill: `currentColor`,
          fillRule: `evenodd`,
          clipRule: `evenodd`,
          d: `M5.7359 3C3.63266 3 1.88869 4.6288 1.74521 6.72713L0.292222 27.9771C0.134194 30.2883 1.96635 32.25 4.2829 32.25H31.7172C34.0338 32.25 35.8659 30.2883 35.7079 27.9771L34.2549 6.72713C34.1114 4.6288 32.3675 3 30.2642 3H5.7359ZM20.7179 24.0625H23.6519L20.6819 19.2925C21.4499 18.9565 22.0439 18.4645 22.4639 17.8165C22.8959 17.1685 23.1119 16.3585 23.1119 15.3865C23.1119 14.1505 22.7039 13.1905 21.8879 12.5065C21.0719 11.8105 19.7999 11.4625 18.0719 11.4625H13.3559V24.0625H16.0019V19.8145H17.8739H18.1799L20.7179 24.0625ZM16.0019 17.5465V13.7125H17.9099C18.7379 13.7125 19.3379 13.8685 19.7099 14.1805C20.0939 14.4805 20.2859 14.9365 20.2859 15.5485C20.2859 16.1725 20.0879 16.6645 19.6919 17.0245C19.3079 17.3725 18.7679 17.5465 18.0719 17.5465H16.0019Z`,
        }),
      })
    : (0, z.jsxs)(`svg`, {
        xmlns: `http://www.w3.org/2000/svg`,
        viewBox: `0 0 36 36`,
        fill: `none`,
        ...t,
        children: [
          (0, z.jsx)(`path`, {
            className: U,
            fill: `currentColor`,
            d: `M1.74515 6.72713C1.88863 4.6288 3.6326 3 5.73584 3H30.2642C32.3674 3 34.1114 4.6288 34.2548 6.72713L35.7078 27.9771C35.8659 30.2883 34.0337 32.25 31.7172 32.25H4.28284C1.96629 32.25 0.134134 30.2883 0.292162 27.9771L1.74515 6.72713Z`,
          }),
          (0, z.jsx)(`path`, {
            className: W,
            fill: `currentColor`,
            d: `M23.6518 24.0625H20.7178L18.1798 19.8145H17.8738H16.0018V24.0625H13.3558V11.4625H18.0718C19.7998 11.4625 21.0718 11.8105 21.8878 12.5065C22.7038 13.1905 23.1118 14.1505 23.1118 15.3865C23.1118 16.3585 22.8958 17.1685 22.4638 17.8165C22.0438 18.4645 21.4498 18.9565 20.6818 19.2925L23.6518 24.0625ZM16.0018 13.7125V17.5465H18.0718C18.7678 17.5465 19.3078 17.3725 19.6918 17.0245C20.0878 16.6645 20.2858 16.1725 20.2858 15.5485C20.2858 14.9365 20.0938 14.4805 19.7098 14.1805C19.3378 13.8685 18.7378 13.7125 17.9098 13.7125H16.0018Z`,
          }),
        ],
      });
}
function rd({ bIsKnockout: e, ...t }) {
  return e
    ? (0, z.jsxs)(`svg`, {
        xmlns: `http://www.w3.org/2000/svg`,
        viewBox: `0 0 36 36`,
        fill: `none`,
        ...t,
        children: [
          (0, z.jsx)(`path`, {
            fill: `currentColor`,
            fillRule: `evenodd`,
            clipRule: `evenodd`,
            d: `M6.6282 8C4.52356 8 2.77893 9.6309 2.63727 11.7308L1.28806 31.7308C1.13224 34.0406 2.96389 36 5.27899 36H30.7211C33.0362 36 34.8679 34.0406 34.7121 31.7308L33.3629 11.7308C33.2212 9.63091 31.4766 8 29.3719 8H6.6282ZM20.7179 28.0625H23.6519L20.6819 23.2925C21.4499 22.9565 22.0439 22.4645 22.4639 21.8165C22.8959 21.1685 23.1119 20.3585 23.1119 19.3865C23.1119 18.1505 22.7039 17.1905 21.8879 16.5065C21.0719 15.8105 19.7999 15.4625 18.0719 15.4625H13.3559V28.0625H16.0019V23.8145H17.8739H18.1799L20.7179 28.0625ZM16.0019 21.5465V17.7125H17.9099C18.7379 17.7125 19.3379 17.8685 19.7099 18.1805C20.0939 18.4805 20.2859 18.9365 20.2859 19.5485C20.2859 20.1725 20.0879 20.6645 19.6919 21.0245C19.3079 21.3725 18.7679 21.5465 18.0719 21.5465H16.0019Z`,
          }),
          (0, z.jsx)(`path`, {
            fill: `currentColor`,
            d: `M24 0H12L18 6L24 0Z`,
          }),
        ],
      })
    : (0, z.jsxs)(`svg`, {
        xmlns: `http://www.w3.org/2000/svg`,
        viewBox: `0 0 36 36`,
        fill: `none`,
        ...t,
        children: [
          (0, z.jsx)(`path`, {
            className: U,
            fill: `currentColor`,
            d: `M2.63721 11.7308C2.77887 9.6309 4.5235 8 6.62814 8H29.3719C31.4765 8 33.2211 9.63091 33.3628 11.7308L34.712 31.7308C34.8678 34.0406 33.0362 36 30.7211 36H5.27893C2.96382 36 1.13218 34.0406 1.288 31.7308L2.63721 11.7308Z`,
          }),
          (0, z.jsx)(`path`, {
            className: W,
            fill: `currentColor`,
            d: `M23.6518 28.0625H20.7178L18.1798 23.8145H17.8738H16.0018V28.0625H13.3558V15.4625H18.0718C19.7998 15.4625 21.0718 15.8105 21.8878 16.5065C22.7038 17.1905 23.1118 18.1505 23.1118 19.3865C23.1118 20.3585 22.8958 21.1685 22.4638 21.8165C22.0438 22.4645 21.4498 22.9565 20.6818 23.2925L23.6518 28.0625ZM16.0018 17.7125V21.5465H18.0718C18.7678 21.5465 19.3078 21.3725 19.6918 21.0245C20.0878 20.6645 20.2858 20.1725 20.2858 19.5485C20.2858 18.9365 20.0938 18.4805 19.7098 18.1805C19.3378 17.8685 18.7378 17.7125 17.9098 17.7125H16.0018Z`,
          }),
          (0, z.jsx)(`path`, {
            className: U,
            fill: `currentColor`,
            d: `M24 0H12L18 6L24 0Z`,
          }),
        ],
      });
}
function id({ bIsKnockout: e, ...t }) {
  return e
    ? (0, z.jsx)(`svg`, {
        xmlns: `http://www.w3.org/2000/svg`,
        viewBox: `0 0 36 36`,
        fill: `none`,
        ...t,
        children: (0, z.jsx)(`path`, {
          fillRule: `evenodd`,
          clipRule: `evenodd`,
          fill: `currentColor`,
          d: `M18 36C27.9411 36 36 27.9411 36 18C36 8.05887 27.9411 0 18 0C8.05887 0 0 8.05887 0 18C0 27.9411 8.05887 36 18 36ZM20.4999 10.8201C19.7519 10.4974 18.8719 10.3361 17.8599 10.3361C16.9799 10.3361 16.1219 10.4681 15.2859 10.7321C14.4499 10.9961 13.7166 11.3407 13.0859 11.7661L14.0759 13.9881C15.0586 13.2547 16.1073 12.8881 17.2219 12.8881C17.9699 12.8881 18.5493 13.0494 18.9599 13.3721C19.3853 13.6801 19.5979 14.1201 19.5979 14.6921C19.5979 15.1027 19.4953 15.4474 19.2899 15.7261C19.0846 16.0047 18.7693 16.3201 18.3439 16.6721C17.8893 17.0681 17.5153 17.4347 17.2219 17.7721C16.9286 18.1094 16.6793 18.5641 16.4739 19.1361C16.2686 19.7081 16.1659 20.4047 16.1659 21.2261H18.8499C18.8499 20.6541 18.9453 20.1554 19.1359 19.7301C19.3266 19.2901 19.5539 18.9234 19.8179 18.6301C20.0966 18.3221 20.4633 17.9701 20.9179 17.5741C21.3579 17.1781 21.7026 16.8407 21.9519 16.5621C22.2159 16.2834 22.4359 15.9461 22.6119 15.5501C22.7879 15.1541 22.8759 14.6994 22.8759 14.1861C22.8759 13.4234 22.6706 12.7561 22.2599 12.1841C21.8493 11.5974 21.2626 11.1427 20.4999 10.8201ZM18.7839 23.2721C18.4759 22.9494 18.0653 22.7881 17.5519 22.7881C17.0386 22.7881 16.6279 22.9494 16.3199 23.2721C16.0119 23.5801 15.8579 23.9907 15.8579 24.5041C15.8579 25.0467 16.0119 25.4794 16.3199 25.8021C16.6279 26.1101 17.0386 26.2641 17.5519 26.2641C18.0653 26.2641 18.4759 26.1101 18.7839 25.8021C19.0919 25.4794 19.2459 25.0467 19.2459 24.5041C19.2459 23.9907 19.0919 23.5801 18.7839 23.2721Z`,
        }),
      })
    : (0, z.jsxs)(`svg`, {
        xmlns: `http://www.w3.org/2000/svg`,
        viewBox: `0 0 36 36`,
        fill: `none`,
        ...t,
        children: [
          (0, z.jsx)(`circle`, {
            className: U,
            fill: `currentColor`,
            cx: `18`,
            cy: `18`,
            r: `18`,
          }),
          (0, z.jsx)(`path`, {
            className: W,
            fill: `currentColor`,
            d: `M17.8599 10.3361C18.8719 10.3361 19.7519 10.4974 20.4999 10.8201C21.2626 11.1427 21.8493 11.5974 22.2599 12.1841C22.6706 12.7561 22.8759 13.4234 22.8759 14.1861C22.8759 14.6994 22.7879 15.1541 22.6119 15.5501C22.4359 15.9461 22.2159 16.2834 21.9519 16.5621C21.7026 16.8407 21.3579 17.1781 20.9179 17.5741C20.4633 17.9701 20.0966 18.3221 19.8179 18.6301C19.5539 18.9234 19.3266 19.2901 19.1359 19.7301C18.9453 20.1554 18.8499 20.6541 18.8499 21.2261H16.1659C16.1659 20.4047 16.2686 19.7081 16.4739 19.1361C16.6793 18.5641 16.9286 18.1094 17.2219 17.7721C17.5153 17.4347 17.8893 17.0681 18.3439 16.6721C18.7693 16.3201 19.0846 16.0047 19.2899 15.7261C19.4953 15.4474 19.5979 15.1027 19.5979 14.6921C19.5979 14.1201 19.3853 13.6801 18.9599 13.3721C18.5493 13.0494 17.9699 12.8881 17.2219 12.8881C16.1073 12.8881 15.0586 13.2547 14.0759 13.9881L13.0859 11.7661C13.7166 11.3407 14.4499 10.9961 15.2859 10.7321C16.1219 10.4681 16.9799 10.3361 17.8599 10.3361ZM17.5519 22.7881C18.0653 22.7881 18.4759 22.9494 18.7839 23.2721C19.0919 23.5801 19.2459 23.9907 19.2459 24.5041C19.2459 25.0467 19.0919 25.4794 18.7839 25.8021C18.4759 26.1101 18.0653 26.2641 17.5519 26.2641C17.0386 26.2641 16.6279 26.1101 16.3199 25.8021C16.0119 25.4794 15.8579 25.0467 15.8579 24.5041C15.8579 23.9907 16.0119 23.5801 16.3199 23.2721C16.6279 22.9494 17.0386 22.7881 17.5519 22.7881Z`,
          }),
        ],
      });
}
var ad = `_5YxPcG58GcM-`,
  od = `AYShSUpazpQ-`,
  sd = `HjTriTNInOs-`;
function cd(e) {
  let {
      tabs: t,
      bDisableRouting: n,
      startingTab: r,
      controlledTab: i,
      OnTabChanged: a,
      classNameCtn: o,
      classNameTab: s,
      focusRingHasBorderRadius: c,
      classNameTabContent: l,
      preferredFocus: u,
      bVerticalTabs: d,
      bSticky: f,
      bChecklistMode: p,
    } = e,
    m = jn(),
    h = Ze(),
    [g, _] = (0, B.useState)(
      () => r || (!n && we(m, `tab`) ? (we(m, `tab`) ?? ``) : ``),
    );
  (0, B.useEffect)(() => {
    if (!e.bDisableRouting && m) {
      let e = we(m, `tab`);
      e && _(e);
    }
  }, [m, e.bDisableRouting, _]);
  let v = B.useCallback(
      (e) => {
        (_(e.key),
          n || Ce(h, `tab`, e.key),
          a?.(e.key),
          e.onClick && e.onClick(e));
      },
      [n, h, a],
    ),
    y = t.filter((e) => !e.hidden);
  if (!y.length) return null;
  let b = i ?? g,
    x = y.find((e) => e.key === b) || y[0],
    S = u ? (r ?? y[0].key) : void 0,
    C = (0, z.jsxs)(z.Fragment, {
      children: [
        (0, z.jsx)(sr, {
          className: P(
            ad,
            d && `iBLrw-7gAIM-`,
            p && `dLhmGXBhTkM-`,
            f && `ShXw34CXvuE-`,
            o,
          ),
          navEntryPreferPosition: u ? bt.PREFERRED_CHILD : bt.FIRST,
          children: y.map((e, t) =>
            (0, z.jsx)(
              ld,
              {
                tab: e,
                OnTabClick: v,
                classNameTab: s,
                focusRingHasBorderRadius: c,
                active: e.key === x.key,
                preferredFocus: S === e.key,
              },
              e.key,
            ),
          ),
        }),
        x && (0, z.jsx)(sr, { className: l, children: x.contents }),
      ],
    });
  return d ? (0, z.jsx)(sr, { className: P(sd), children: C }) : C;
}
function ld(e) {
  let {
    tab: t,
    OnTabClick: n,
    classNameTab: r,
    focusRingHasBorderRadius: i,
    active: a,
    preferredFocus: o,
  } = e;
  return (0, z.jsx)(Mn, {
    condition: !!(t.statusToolTip || t.tooltip),
    wrap: (e) =>
      (0, z.jsx)(hr, {
        toolTipContent: t.statusToolTip || t.tooltip,
        children: e,
      }),
    children: (0, z.jsxs)(sr, {
      className: P(od, a && `Tw-TchJW1T8-`, a && `ActiveTab`, r),
      onActivate: () => n(t),
      preferredFocus: o,
      focusRingHasBorderRadius: i,
      children: [
        !!t.vo_warning &&
          (0, z.jsx)(hr, {
            toolTipContent: t.vo_warning,
            children: (0, z.jsx)(`div`, {
              className: `OpvmjD098-U-`,
              children: M(`#EventEditor_VOWarning`),
            }),
          }),
        t.status,
        t.name,
      ],
    }),
  });
}
var ud = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || He(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { appid: { n: 1, br: N.readUint32, bw: Ut.writeUint32 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= sn(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return Ot(e.M(), t, n);
    }
    static fromObject(t) {
      return Jt(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return Jr(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      ft(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CGamePerformanceStats_GetGameFrameRateStats_Request`;
    }
  },
  dd = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.frame_rates || He(e.M()),
        V.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { frame_rates: { n: 1, c: fd, r: !0, q: !0 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= sn(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return Ot(e.M(), t, n);
    }
    static fromObject(t) {
      return Jt(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return Jr(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      ft(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CGamePerformanceStats_GetGameFrameRateStats_Response`;
    }
  },
  fd = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.clusterid || He(e.M()),
        V.Message.initialize(this, t, 0, -1, [8], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            clusterid: {
              n: 1,
              br: N.readUint64String,
              bw: Ut.writeUint64String,
            },
            report_days: { n: 4, br: N.readUint32, bw: Ut.writeUint32 },
            report_count: {
              n: 5,
              br: N.readUint64String,
              bw: Ut.writeUint64String,
            },
            mean_frame_rate: { n: 6, br: N.readDouble, bw: Ut.writeDouble },
            frame_rate_histogram: {
              n: 8,
              r: !0,
              q: !0,
              br: N.readDouble,
              pbr: N.readPackedDouble,
              bw: Ut.writeRepeatedDouble,
            },
            histogram_report_count: {
              n: 9,
              br: N.readUint64String,
              bw: Ut.writeUint64String,
            },
            last_updated: { n: 10, br: N.readUint32, bw: Ut.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= sn(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return Ot(e.M(), t, n);
    }
    static fromObject(t) {
      return Jt(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return Jr(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      ft(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CGamePerformanceStats_GetGameFrameRateStats_Response_FrameRate`;
    }
  },
  pd;
(function (e) {
  function t(e, t, n) {
    return e.SendMsg(
      `GamePerformanceStats.GetGameFrameRateStats#1`,
      qn(ud, t, n),
      dd,
      {
        bConstMethod: !0,
        ePrivilege: 2,
        eWebAPIKeyRequirement: 1,
        rgBrowserAPISites: [`all`],
      },
    );
  }
  e.GetGameFrameRateStats = t;
})((pd ||= {}));
function md(e) {
  let t = Pn(),
    { data: n } = _({
      queryKey: [`performancestats_` + e],
      queryFn: async () => {
        if (!e) return null;
        let n = Rt.Init(ud);
        n.Body().set_appid(e);
        let r = await pd.GetGameFrameRateStats(t, n);
        return r.BSuccess() ? r.Body().toObject() : null;
      },
    });
  return n ?? void 0;
}
function hd(e, t = !0) {
  return _({
    queryKey: [`GetControllersUsed`],
    queryFn: async () => {
      let e;
      try {
        let t = `${qt.STORE_BASE_URL}account/ajaxgetcontrollersused`,
          n = await Oo.default.get(t, { withCredentials: !0 });
        if (n?.status === 200 && n?.data?.success === 1) return n.data.data;
        e = di(n);
      } catch (t) {
        e = di(t);
      }
      return (console.error(`usePlayerHardwareUsed failed:`, e), null);
    },
    select: e,
    enabled: t && !!Wa.accountid,
  });
}
function gd(e) {
  var t,
    n,
    r = ``;
  if (typeof e == `string` || typeof e == `number`) r += e;
  else if (typeof e == `object`) {
    if (Array.isArray(e)) {
      var i = e.length;
      for (t = 0; t < i; t++)
        e[t] && (n = gd(e[t])) && (r && (r += ` `), (r += n));
    } else for (n in e) e[n] && (r && (r += ` `), (r += n));
  }
  return r;
}
function G() {
  for (var e, t, n = 0, r = ``, i = arguments.length; n < i; n++)
    (e = arguments[n]) && (t = gd(e)) && (r && (r += ` `), (r += t));
  return r;
}
var _d =
  `dangerouslySetInnerHTML.onCopy.onCopyCapture.onCut.onCutCapture.onPaste.onPasteCapture.onCompositionEnd.onCompositionEndCapture.onCompositionStart.onCompositionStartCapture.onCompositionUpdate.onCompositionUpdateCapture.onFocus.onFocusCapture.onBlur.onBlurCapture.onChange.onChangeCapture.onBeforeInput.onBeforeInputCapture.onInput.onInputCapture.onReset.onResetCapture.onSubmit.onSubmitCapture.onInvalid.onInvalidCapture.onLoad.onLoadCapture.onError.onErrorCapture.onKeyDown.onKeyDownCapture.onKeyPress.onKeyPressCapture.onKeyUp.onKeyUpCapture.onAbort.onAbortCapture.onCanPlay.onCanPlayCapture.onCanPlayThrough.onCanPlayThroughCapture.onDurationChange.onDurationChangeCapture.onEmptied.onEmptiedCapture.onEncrypted.onEncryptedCapture.onEnded.onEndedCapture.onLoadedData.onLoadedDataCapture.onLoadedMetadata.onLoadedMetadataCapture.onLoadStart.onLoadStartCapture.onPause.onPauseCapture.onPlay.onPlayCapture.onPlaying.onPlayingCapture.onProgress.onProgressCapture.onRateChange.onRateChangeCapture.onSeeked.onSeekedCapture.onSeeking.onSeekingCapture.onStalled.onStalledCapture.onSuspend.onSuspendCapture.onTimeUpdate.onTimeUpdateCapture.onVolumeChange.onVolumeChangeCapture.onWaiting.onWaitingCapture.onAuxClick.onAuxClickCapture.onClick.onClickCapture.onContextMenu.onContextMenuCapture.onDoubleClick.onDoubleClickCapture.onDrag.onDragCapture.onDragEnd.onDragEndCapture.onDragEnter.onDragEnterCapture.onDragExit.onDragExitCapture.onDragLeave.onDragLeaveCapture.onDragOver.onDragOverCapture.onDragStart.onDragStartCapture.onDrop.onDropCapture.onMouseDown.onMouseDownCapture.onMouseEnter.onMouseLeave.onMouseMove.onMouseMoveCapture.onMouseOut.onMouseOutCapture.onMouseOver.onMouseOverCapture.onMouseUp.onMouseUpCapture.onSelect.onSelectCapture.onTouchCancel.onTouchCancelCapture.onTouchEnd.onTouchEndCapture.onTouchMove.onTouchMoveCapture.onTouchStart.onTouchStartCapture.onPointerDown.onPointerDownCapture.onPointerMove.onPointerMoveCapture.onPointerUp.onPointerUpCapture.onPointerCancel.onPointerCancelCapture.onPointerEnter.onPointerEnterCapture.onPointerLeave.onPointerLeaveCapture.onPointerOver.onPointerOverCapture.onPointerOut.onPointerOutCapture.onGotPointerCapture.onGotPointerCaptureCapture.onLostPointerCapture.onLostPointerCaptureCapture.onScroll.onScrollCapture.onWheel.onWheelCapture.onAnimationStart.onAnimationStartCapture.onAnimationEnd.onAnimationEndCapture.onAnimationIteration.onAnimationIterationCapture.onTransitionEnd.onTransitionEndCapture`.split(
    `.`,
  );
function vd(e) {
  return typeof e == `string` && _d.includes(e);
}
var yd =
  `aria-activedescendant.aria-atomic.aria-autocomplete.aria-busy.aria-checked.aria-colcount.aria-colindex.aria-colspan.aria-controls.aria-current.aria-describedby.aria-details.aria-disabled.aria-errormessage.aria-expanded.aria-flowto.aria-haspopup.aria-hidden.aria-invalid.aria-keyshortcuts.aria-label.aria-labelledby.aria-level.aria-live.aria-modal.aria-multiline.aria-multiselectable.aria-orientation.aria-owns.aria-placeholder.aria-posinset.aria-pressed.aria-readonly.aria-relevant.aria-required.aria-roledescription.aria-rowcount.aria-rowindex.aria-rowspan.aria-selected.aria-setsize.aria-sort.aria-valuemax.aria-valuemin.aria-valuenow.aria-valuetext.className.color.height.id.lang.max.media.method.min.name.style.target.width.role.tabIndex.accentHeight.accumulate.additive.alignmentBaseline.allowReorder.alphabetic.amplitude.arabicForm.ascent.attributeName.attributeType.autoReverse.azimuth.baseFrequency.baselineShift.baseProfile.bbox.begin.bias.by.calcMode.capHeight.clip.clipPath.clipPathUnits.clipRule.colorInterpolation.colorInterpolationFilters.colorProfile.colorRendering.contentScriptType.contentStyleType.cursor.cx.cy.d.decelerate.descent.diffuseConstant.direction.display.divisor.dominantBaseline.dur.dx.dy.edgeMode.elevation.enableBackground.end.exponent.externalResourcesRequired.fill.fillOpacity.fillRule.filter.filterRes.filterUnits.floodColor.floodOpacity.focusable.fontFamily.fontSize.fontSizeAdjust.fontStretch.fontStyle.fontVariant.fontWeight.format.from.fx.fy.g1.g2.glyphName.glyphOrientationHorizontal.glyphOrientationVertical.glyphRef.gradientTransform.gradientUnits.hanging.horizAdvX.horizOriginX.href.ideographic.imageRendering.in2.in.intercept.k1.k2.k3.k4.k.kernelMatrix.kernelUnitLength.kerning.keyPoints.keySplines.keyTimes.lengthAdjust.letterSpacing.lightingColor.limitingConeAngle.local.markerEnd.markerHeight.markerMid.markerStart.markerUnits.markerWidth.mask.maskContentUnits.maskUnits.mathematical.mode.numOctaves.offset.opacity.operator.order.orient.orientation.origin.overflow.overlinePosition.overlineThickness.paintOrder.panose1.pathLength.patternContentUnits.patternTransform.patternUnits.pointerEvents.pointsAtX.pointsAtY.pointsAtZ.preserveAlpha.preserveAspectRatio.primitiveUnits.r.radius.refX.refY.renderingIntent.repeatCount.repeatDur.requiredExtensions.requiredFeatures.restart.result.rotate.rx.ry.seed.shapeRendering.slope.spacing.specularConstant.specularExponent.speed.spreadMethod.startOffset.stdDeviation.stemh.stemv.stitchTiles.stopColor.stopOpacity.strikethroughPosition.strikethroughThickness.string.stroke.strokeDasharray.strokeDashoffset.strokeLinecap.strokeLinejoin.strokeMiterlimit.strokeOpacity.strokeWidth.surfaceScale.systemLanguage.tableValues.targetX.targetY.textAnchor.textDecoration.textLength.textRendering.to.transform.u1.u2.underlinePosition.underlineThickness.unicode.unicodeBidi.unicodeRange.unitsPerEm.vAlphabetic.values.vectorEffect.version.vertAdvY.vertOriginX.vertOriginY.vHanging.vIdeographic.viewTarget.visibility.vMathematical.widths.wordSpacing.writingMode.x1.x2.x.xChannelSelector.xHeight.xlinkActuate.xlinkArcrole.xlinkHref.xlinkRole.xlinkShow.xlinkTitle.xlinkType.xmlBase.xmlLang.xmlns.xmlnsXlink.xmlSpace.y1.y2.y.yChannelSelector.z.zoomAndPan.ref.key.angle`.split(
    `.`,
  );
function bd(e) {
  return typeof e == `string` && yd.includes(e);
}
function xd(e) {
  return typeof e == `string` && e.startsWith(`data-`);
}
function Sd(e) {
  var t = Object.entries(e).filter((e) => {
    var [t] = e;
    return bd(t) || xd(t);
  });
  return Object.fromEntries(t);
}
function Cd(e) {
  if (e == null) return null;
  if (
    (0, B.isValidElement)(e) &&
    typeof e.props == `object` &&
    e.props !== null
  ) {
    var t = e.props;
    return Sd(t);
  }
  return typeof e == `object` && !Array.isArray(e) ? Sd(e) : null;
}
function wd(e) {
  var t = Object.entries(e).filter((e) => {
    var [t] = e;
    return bd(t) || xd(t) || vd(t);
  });
  return Object.fromEntries(t);
}
function Td(e) {
  return e == null
    ? null
    : (0, B.isValidElement)(e)
      ? wd(e.props)
      : typeof e == `object` && !Array.isArray(e)
        ? wd(e)
        : null;
}
var Ed = [
  `children`,
  `width`,
  `height`,
  `viewBox`,
  `className`,
  `style`,
  `title`,
  `desc`,
];
function Dd() {
  return (
    (Dd = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    Dd.apply(null, arguments)
  );
}
function Od(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = kd(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (r = 0; r < a.length; r++)
      ((n = a[r]),
        t.indexOf(n) === -1 &&
          {}.propertyIsEnumerable.call(e, n) &&
          (i[n] = e[n]));
  }
  return i;
}
function kd(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
var Ad = (0, B.forwardRef)((e, t) => {
    var {
        children: n,
        width: r,
        height: i,
        viewBox: a,
        className: o,
        style: s,
        title: c,
        desc: l,
      } = e,
      u = Od(e, Ed),
      d = a || { width: r, height: i, x: 0, y: 0 },
      f = G(`recharts-surface`, o);
    return B.createElement(
      `svg`,
      Dd({}, wd(u), {
        className: f,
        width: r,
        height: i,
        style: s,
        viewBox: `${d.x} ${d.y} ${d.width} ${d.height}`,
        ref: t,
      }),
      B.createElement(`title`, null, c),
      B.createElement(`desc`, null, l),
      n,
    );
  }),
  jd = [`children`, `className`];
function Md() {
  return (
    (Md = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    Md.apply(null, arguments)
  );
}
function Nd(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = Pd(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (r = 0; r < a.length; r++)
      ((n = a[r]),
        t.indexOf(n) === -1 &&
          {}.propertyIsEnumerable.call(e, n) &&
          (i[n] = e[n]));
  }
  return i;
}
function Pd(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
var Fd = B.forwardRef((e, t) => {
    var { children: n, className: r } = e,
      i = Nd(e, jd),
      a = G(`recharts-layer`, r);
    return B.createElement(`g`, Md({ className: a }, wd(i), { ref: t }), n);
  }),
  Id = (0, B.createContext)(null),
  Ld = () => (0, B.useContext)(Id);
function K(e) {
  return function () {
    return e;
  };
}
var Rd = Math.cos,
  zd = Math.sin,
  Bd = Math.sqrt,
  Vd = Math.PI;
Vd / 2;
var Hd = 2 * Vd,
  Ud = Math.PI,
  Wd = 2 * Ud,
  Gd = 1e-6,
  Kd = Wd - Gd;
function qd(e) {
  this._ += e[0];
  for (let t = 1, n = e.length; t < n; ++t) this._ += arguments[t] + e[t];
}
function Jd(e) {
  let t = Math.floor(e);
  if (!(t >= 0)) throw Error(`invalid digits: ${e}`);
  if (t > 15) return qd;
  let n = 10 ** t;
  return function (e) {
    this._ += e[0];
    for (let t = 1, r = e.length; t < r; ++t)
      this._ += Math.round(arguments[t] * n) / n + e[t];
  };
}
var Yd = class {
  constructor(e) {
    ((this._x0 = this._y0 = this._x1 = this._y1 = null),
      (this._ = ``),
      (this._append = e == null ? qd : Jd(e)));
  }
  moveTo(e, t) {
    this._append`M${(this._x0 = this._x1 = +e)},${(this._y0 = this._y1 = +t)}`;
  }
  closePath() {
    this._x1 !== null &&
      ((this._x1 = this._x0), (this._y1 = this._y0), this._append`Z`);
  }
  lineTo(e, t) {
    this._append`L${(this._x1 = +e)},${(this._y1 = +t)}`;
  }
  quadraticCurveTo(e, t, n, r) {
    this._append`Q${+e},${+t},${(this._x1 = +n)},${(this._y1 = +r)}`;
  }
  bezierCurveTo(e, t, n, r, i, a) {
    this._append`C${+e},${+t},${+n},${+r},${(this._x1 = +i)},${(this._y1 = +a)}`;
  }
  arcTo(e, t, n, r, i) {
    if (((e = +e), (t = +t), (n = +n), (r = +r), (i = +i), i < 0))
      throw Error(`negative radius: ${i}`);
    let a = this._x1,
      o = this._y1,
      s = n - e,
      c = r - t,
      l = a - e,
      u = o - t,
      d = l * l + u * u;
    if (this._x1 === null) this._append`M${(this._x1 = e)},${(this._y1 = t)}`;
    else if (d > Gd) {
      if (!(Math.abs(u * s - c * l) > Gd) || !i)
        this._append`L${(this._x1 = e)},${(this._y1 = t)}`;
      else {
        let f = n - a,
          p = r - o,
          m = s * s + c * c,
          h = f * f + p * p,
          g = Math.sqrt(m),
          _ = Math.sqrt(d),
          v = i * Math.tan((Ud - Math.acos((m + d - h) / (2 * g * _))) / 2),
          y = v / _,
          b = v / g;
        (Math.abs(y - 1) > Gd && this._append`L${e + y * l},${t + y * u}`,
          this._append`A${i},${i},0,0,${+(u * f > l * p)},${(this._x1 = e + b * s)},${(this._y1 = t + b * c)}`);
      }
    }
  }
  arc(e, t, n, r, i, a) {
    if (((e = +e), (t = +t), (n = +n), (a = !!a), n < 0))
      throw Error(`negative radius: ${n}`);
    let o = n * Math.cos(r),
      s = n * Math.sin(r),
      c = e + o,
      l = t + s,
      u = 1 ^ a,
      d = a ? r - i : i - r;
    (this._x1 === null
      ? this._append`M${c},${l}`
      : (Math.abs(this._x1 - c) > Gd || Math.abs(this._y1 - l) > Gd) &&
        this._append`L${c},${l}`,
      n &&
        (d < 0 && (d = (d % Wd) + Wd),
        d > Kd
          ? this._append`A${n},${n},0,1,${u},${e - o},${t - s}A${n},${n},0,1,${u},${(this._x1 = c)},${(this._y1 = l)}`
          : d > Gd &&
            this._append`A${n},${n},0,${+(d >= Ud)},${u},${(this._x1 = e + n * Math.cos(i))},${(this._y1 = t + n * Math.sin(i))}`));
  }
  rect(e, t, n, r) {
    this._append`M${(this._x0 = this._x1 = +e)},${(this._y0 = this._y1 = +t)}h${(n = +n)}v${+r}h${-n}Z`;
  }
  toString() {
    return this._;
  }
};
Yd.prototype;
function Xd(e) {
  let t = 3;
  return (
    (e.digits = function (n) {
      if (!arguments.length) return t;
      if (n == null) t = null;
      else {
        let e = Math.floor(n);
        if (!(e >= 0)) throw RangeError(`invalid digits: ${n}`);
        t = e;
      }
      return e;
    }),
    () => new Yd(t)
  );
}
Array.prototype.slice;
function Zd(e) {
  return typeof e == `object` && `length` in e ? e : Array.from(e);
}
function Qd(e) {
  this._context = e;
}
Qd.prototype = {
  areaStart: function () {
    this._line = 0;
  },
  areaEnd: function () {
    this._line = NaN;
  },
  lineStart: function () {
    this._point = 0;
  },
  lineEnd: function () {
    ((this._line || (this._line !== 0 && this._point === 1)) &&
      this._context.closePath(),
      (this._line = 1 - this._line));
  },
  point: function (e, t) {
    switch (((e = +e), (t = +t), this._point)) {
      case 0:
        ((this._point = 1),
          this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t));
        break;
      case 1:
        this._point = 2;
      default:
        this._context.lineTo(e, t);
    }
  },
};
function $d(e) {
  return new Qd(e);
}
function ef(e) {
  return e[0];
}
function tf(e) {
  return e[1];
}
function nf(e, t) {
  var n = K(!0),
    r = null,
    i = $d,
    a = null,
    o = Xd(s);
  ((e = typeof e == `function` ? e : e === void 0 ? ef : K(e)),
    (t = typeof t == `function` ? t : t === void 0 ? tf : K(t)));
  function s(s) {
    var c,
      l = (s = Zd(s)).length,
      u,
      d = !1,
      f;
    for (r ?? (a = i((f = o()))), c = 0; c <= l; ++c)
      (!(c < l && n((u = s[c]), c, s)) === d &&
        ((d = !d) ? a.lineStart() : a.lineEnd()),
        d && a.point(+e(u, c, s), +t(u, c, s)));
    if (f) return ((a = null), f + `` || null);
  }
  return (
    (s.x = function (t) {
      return arguments.length
        ? ((e = typeof t == `function` ? t : K(+t)), s)
        : e;
    }),
    (s.y = function (e) {
      return arguments.length
        ? ((t = typeof e == `function` ? e : K(+e)), s)
        : t;
    }),
    (s.defined = function (e) {
      return arguments.length
        ? ((n = typeof e == `function` ? e : K(!!e)), s)
        : n;
    }),
    (s.curve = function (e) {
      return arguments.length ? ((i = e), r != null && (a = i(r)), s) : i;
    }),
    (s.context = function (e) {
      return arguments.length
        ? (e == null ? (r = a = null) : (a = i((r = e))), s)
        : r;
    }),
    s
  );
}
function rf(e, t, n) {
  var r = null,
    i = K(!0),
    a = null,
    o = $d,
    s = null,
    c = Xd(l);
  ((e = typeof e == `function` ? e : e === void 0 ? ef : K(+e)),
    (t = typeof t == `function` ? t : K(t === void 0 ? 0 : +t)),
    (n = typeof n == `function` ? n : n === void 0 ? tf : K(+n)));
  function l(l) {
    var u,
      d,
      f,
      p = (l = Zd(l)).length,
      m,
      h = !1,
      g,
      _ = Array(p),
      v = Array(p);
    for (a ?? (s = o((g = c()))), u = 0; u <= p; ++u) {
      if (!(u < p && i((m = l[u]), u, l)) === h) {
        if ((h = !h)) ((d = u), s.areaStart(), s.lineStart());
        else {
          for (s.lineEnd(), s.lineStart(), f = u - 1; f >= d; --f)
            s.point(_[f], v[f]);
          (s.lineEnd(), s.areaEnd());
        }
      }
      h &&
        ((_[u] = +e(m, u, l)),
        (v[u] = +t(m, u, l)),
        s.point(r ? +r(m, u, l) : _[u], n ? +n(m, u, l) : v[u]));
    }
    if (g) return ((s = null), g + `` || null);
  }
  function u() {
    return nf().defined(i).curve(o).context(a);
  }
  return (
    (l.x = function (t) {
      return arguments.length
        ? ((e = typeof t == `function` ? t : K(+t)), (r = null), l)
        : e;
    }),
    (l.x0 = function (t) {
      return arguments.length
        ? ((e = typeof t == `function` ? t : K(+t)), l)
        : e;
    }),
    (l.x1 = function (e) {
      return arguments.length
        ? ((r = e == null ? null : typeof e == `function` ? e : K(+e)), l)
        : r;
    }),
    (l.y = function (e) {
      return arguments.length
        ? ((t = typeof e == `function` ? e : K(+e)), (n = null), l)
        : t;
    }),
    (l.y0 = function (e) {
      return arguments.length
        ? ((t = typeof e == `function` ? e : K(+e)), l)
        : t;
    }),
    (l.y1 = function (e) {
      return arguments.length
        ? ((n = e == null ? null : typeof e == `function` ? e : K(+e)), l)
        : n;
    }),
    (l.lineX0 = l.lineY0 =
      function () {
        return u().x(e).y(t);
      }),
    (l.lineY1 = function () {
      return u().x(e).y(n);
    }),
    (l.lineX1 = function () {
      return u().x(r).y(t);
    }),
    (l.defined = function (e) {
      return arguments.length
        ? ((i = typeof e == `function` ? e : K(!!e)), l)
        : i;
    }),
    (l.curve = function (e) {
      return arguments.length ? ((o = e), a != null && (s = o(a)), l) : o;
    }),
    (l.context = function (e) {
      return arguments.length
        ? (e == null ? (a = s = null) : (s = o((a = e))), l)
        : a;
    }),
    l
  );
}
var af = class {
  constructor(e, t) {
    ((this._context = e), (this._x = t));
  }
  areaStart() {
    this._line = 0;
  }
  areaEnd() {
    this._line = NaN;
  }
  lineStart() {
    this._point = 0;
  }
  lineEnd() {
    ((this._line || (this._line !== 0 && this._point === 1)) &&
      this._context.closePath(),
      (this._line = 1 - this._line));
  }
  point(e, t) {
    switch (((e = +e), (t = +t), this._point)) {
      case 0:
        ((this._point = 1),
          this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t));
        break;
      case 1:
        this._point = 2;
      default:
        this._x
          ? this._context.bezierCurveTo(
              (this._x0 = (this._x0 + e) / 2),
              this._y0,
              this._x0,
              t,
              e,
              t,
            )
          : this._context.bezierCurveTo(
              this._x0,
              (this._y0 = (this._y0 + t) / 2),
              e,
              this._y0,
              e,
              t,
            );
    }
    ((this._x0 = e), (this._y0 = t));
  }
};
function of(e) {
  return new af(e, !0);
}
function sf(e) {
  return new af(e, !1);
}
var cf = {
    draw(e, t) {
      let n = Bd(t / Vd);
      (e.moveTo(n, 0), e.arc(0, 0, n, 0, Hd));
    },
  },
  lf = {
    draw(e, t) {
      let n = Bd(t / 5) / 2;
      (e.moveTo(-3 * n, -n),
        e.lineTo(-n, -n),
        e.lineTo(-n, -3 * n),
        e.lineTo(n, -3 * n),
        e.lineTo(n, -n),
        e.lineTo(3 * n, -n),
        e.lineTo(3 * n, n),
        e.lineTo(n, n),
        e.lineTo(n, 3 * n),
        e.lineTo(-n, 3 * n),
        e.lineTo(-n, n),
        e.lineTo(-3 * n, n),
        e.closePath());
    },
  },
  uf = Bd(1 / 3),
  df = uf * 2,
  ff = {
    draw(e, t) {
      let n = Bd(t / df),
        r = n * uf;
      (e.moveTo(0, -n),
        e.lineTo(r, 0),
        e.lineTo(0, n),
        e.lineTo(-r, 0),
        e.closePath());
    },
  },
  pf = {
    draw(e, t) {
      let n = Bd(t),
        r = -n / 2;
      e.rect(r, r, n, n);
    },
  },
  mf = 0.8908130915292852,
  hf = zd(Vd / 10) / zd((7 * Vd) / 10),
  gf = zd(Hd / 10) * hf,
  _f = -Rd(Hd / 10) * hf,
  vf = {
    draw(e, t) {
      let n = Bd(t * mf),
        r = gf * n,
        i = _f * n;
      (e.moveTo(0, -n), e.lineTo(r, i));
      for (let t = 1; t < 5; ++t) {
        let a = (Hd * t) / 5,
          o = Rd(a),
          s = zd(a);
        (e.lineTo(s * n, -o * n), e.lineTo(o * r - s * i, s * r + o * i));
      }
      e.closePath();
    },
  },
  yf = Bd(3),
  bf = {
    draw(e, t) {
      let n = -Bd(t / (yf * 3));
      (e.moveTo(0, n * 2),
        e.lineTo(-yf * n, -n),
        e.lineTo(yf * n, -n),
        e.closePath());
    },
  },
  xf = -0.5,
  Sf = Bd(3) / 2,
  Cf = 1 / Bd(12),
  wf = (Cf / 2 + 1) * 3,
  Tf = {
    draw(e, t) {
      let n = Bd(t / wf),
        r = n / 2,
        i = n * Cf,
        a = r,
        o = n * Cf + n,
        s = -a,
        c = o;
      (e.moveTo(r, i),
        e.lineTo(a, o),
        e.lineTo(s, c),
        e.lineTo(xf * r - Sf * i, Sf * r + xf * i),
        e.lineTo(xf * a - Sf * o, Sf * a + xf * o),
        e.lineTo(xf * s - Sf * c, Sf * s + xf * c),
        e.lineTo(xf * r + Sf * i, xf * i - Sf * r),
        e.lineTo(xf * a + Sf * o, xf * o - Sf * a),
        e.lineTo(xf * s + Sf * c, xf * c - Sf * s),
        e.closePath());
    },
  };
function Ef(e, t) {
  let n = null,
    r = Xd(i);
  ((e = typeof e == `function` ? e : K(e || cf)),
    (t = typeof t == `function` ? t : K(t === void 0 ? 64 : +t)));
  function i() {
    let i;
    if (
      ((n ||= i = r()),
      e.apply(this, arguments).draw(n, +t.apply(this, arguments)),
      i)
    )
      return ((n = null), i + `` || null);
  }
  return (
    (i.type = function (t) {
      return arguments.length
        ? ((e = typeof t == `function` ? t : K(t)), i)
        : e;
    }),
    (i.size = function (e) {
      return arguments.length
        ? ((t = typeof e == `function` ? e : K(+e)), i)
        : t;
    }),
    (i.context = function (e) {
      return arguments.length ? ((n = e ?? null), i) : n;
    }),
    i
  );
}
function Df() {}
function Of(e, t, n) {
  e._context.bezierCurveTo(
    (2 * e._x0 + e._x1) / 3,
    (2 * e._y0 + e._y1) / 3,
    (e._x0 + 2 * e._x1) / 3,
    (e._y0 + 2 * e._y1) / 3,
    (e._x0 + 4 * e._x1 + t) / 6,
    (e._y0 + 4 * e._y1 + n) / 6,
  );
}
function kf(e) {
  this._context = e;
}
kf.prototype = {
  areaStart: function () {
    this._line = 0;
  },
  areaEnd: function () {
    this._line = NaN;
  },
  lineStart: function () {
    ((this._x0 = this._x1 = this._y0 = this._y1 = NaN), (this._point = 0));
  },
  lineEnd: function () {
    switch (this._point) {
      case 3:
        Of(this, this._x1, this._y1);
      case 2:
        this._context.lineTo(this._x1, this._y1);
    }
    ((this._line || (this._line !== 0 && this._point === 1)) &&
      this._context.closePath(),
      (this._line = 1 - this._line));
  },
  point: function (e, t) {
    switch (((e = +e), (t = +t), this._point)) {
      case 0:
        ((this._point = 1),
          this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t));
        break;
      case 1:
        this._point = 2;
        break;
      case 2:
        ((this._point = 3),
          this._context.lineTo(
            (5 * this._x0 + this._x1) / 6,
            (5 * this._y0 + this._y1) / 6,
          ));
      default:
        Of(this, e, t);
    }
    ((this._x0 = this._x1),
      (this._x1 = e),
      (this._y0 = this._y1),
      (this._y1 = t));
  },
};
function Af(e) {
  return new kf(e);
}
function jf(e) {
  this._context = e;
}
jf.prototype = {
  areaStart: Df,
  areaEnd: Df,
  lineStart: function () {
    ((this._x0 =
      this._x1 =
      this._x2 =
      this._x3 =
      this._x4 =
      this._y0 =
      this._y1 =
      this._y2 =
      this._y3 =
      this._y4 =
        NaN),
      (this._point = 0));
  },
  lineEnd: function () {
    switch (this._point) {
      case 1:
        (this._context.moveTo(this._x2, this._y2), this._context.closePath());
        break;
      case 2:
        (this._context.moveTo(
          (this._x2 + 2 * this._x3) / 3,
          (this._y2 + 2 * this._y3) / 3,
        ),
          this._context.lineTo(
            (this._x3 + 2 * this._x2) / 3,
            (this._y3 + 2 * this._y2) / 3,
          ),
          this._context.closePath());
        break;
      case 3:
        (this.point(this._x2, this._y2),
          this.point(this._x3, this._y3),
          this.point(this._x4, this._y4));
    }
  },
  point: function (e, t) {
    switch (((e = +e), (t = +t), this._point)) {
      case 0:
        ((this._point = 1), (this._x2 = e), (this._y2 = t));
        break;
      case 1:
        ((this._point = 2), (this._x3 = e), (this._y3 = t));
        break;
      case 2:
        ((this._point = 3),
          (this._x4 = e),
          (this._y4 = t),
          this._context.moveTo(
            (this._x0 + 4 * this._x1 + e) / 6,
            (this._y0 + 4 * this._y1 + t) / 6,
          ));
        break;
      default:
        Of(this, e, t);
    }
    ((this._x0 = this._x1),
      (this._x1 = e),
      (this._y0 = this._y1),
      (this._y1 = t));
  },
};
function Mf(e) {
  return new jf(e);
}
function Nf(e) {
  this._context = e;
}
Nf.prototype = {
  areaStart: function () {
    this._line = 0;
  },
  areaEnd: function () {
    this._line = NaN;
  },
  lineStart: function () {
    ((this._x0 = this._x1 = this._y0 = this._y1 = NaN), (this._point = 0));
  },
  lineEnd: function () {
    ((this._line || (this._line !== 0 && this._point === 3)) &&
      this._context.closePath(),
      (this._line = 1 - this._line));
  },
  point: function (e, t) {
    switch (((e = +e), (t = +t), this._point)) {
      case 0:
        this._point = 1;
        break;
      case 1:
        this._point = 2;
        break;
      case 2:
        this._point = 3;
        var n = (this._x0 + 4 * this._x1 + e) / 6,
          r = (this._y0 + 4 * this._y1 + t) / 6;
        this._line ? this._context.lineTo(n, r) : this._context.moveTo(n, r);
        break;
      case 3:
        this._point = 4;
      default:
        Of(this, e, t);
    }
    ((this._x0 = this._x1),
      (this._x1 = e),
      (this._y0 = this._y1),
      (this._y1 = t));
  },
};
function Pf(e) {
  return new Nf(e);
}
function Ff(e) {
  this._context = e;
}
Ff.prototype = {
  areaStart: Df,
  areaEnd: Df,
  lineStart: function () {
    this._point = 0;
  },
  lineEnd: function () {
    this._point && this._context.closePath();
  },
  point: function (e, t) {
    ((e = +e),
      (t = +t),
      this._point
        ? this._context.lineTo(e, t)
        : ((this._point = 1), this._context.moveTo(e, t)));
  },
};
function If(e) {
  return new Ff(e);
}
function Lf(e) {
  return e < 0 ? -1 : 1;
}
function Rf(e, t, n) {
  var r = e._x1 - e._x0,
    i = t - e._x1,
    a = (e._y1 - e._y0) / (r || (i < 0 && -0)),
    o = (n - e._y1) / (i || (r < 0 && -0)),
    s = (a * i + o * r) / (r + i);
  return (
    (Lf(a) + Lf(o)) * Math.min(Math.abs(a), Math.abs(o), 0.5 * Math.abs(s)) || 0
  );
}
function zf(e, t) {
  var n = e._x1 - e._x0;
  return n ? ((3 * (e._y1 - e._y0)) / n - t) / 2 : t;
}
function Bf(e, t, n) {
  var r = e._x0,
    i = e._y0,
    a = e._x1,
    o = e._y1,
    s = (a - r) / 3;
  e._context.bezierCurveTo(r + s, i + s * t, a - s, o - s * n, a, o);
}
function Vf(e) {
  this._context = e;
}
Vf.prototype = {
  areaStart: function () {
    this._line = 0;
  },
  areaEnd: function () {
    this._line = NaN;
  },
  lineStart: function () {
    ((this._x0 = this._x1 = this._y0 = this._y1 = this._t0 = NaN),
      (this._point = 0));
  },
  lineEnd: function () {
    switch (this._point) {
      case 2:
        this._context.lineTo(this._x1, this._y1);
        break;
      case 3:
        Bf(this, this._t0, zf(this, this._t0));
    }
    ((this._line || (this._line !== 0 && this._point === 1)) &&
      this._context.closePath(),
      (this._line = 1 - this._line));
  },
  point: function (e, t) {
    var n = NaN;
    if (((e = +e), (t = +t), e !== this._x1 || t !== this._y1)) {
      switch (this._point) {
        case 0:
          ((this._point = 1),
            this._line
              ? this._context.lineTo(e, t)
              : this._context.moveTo(e, t));
          break;
        case 1:
          this._point = 2;
          break;
        case 2:
          ((this._point = 3), Bf(this, zf(this, (n = Rf(this, e, t))), n));
          break;
        default:
          Bf(this, this._t0, (n = Rf(this, e, t)));
      }
      ((this._x0 = this._x1),
        (this._x1 = e),
        (this._y0 = this._y1),
        (this._y1 = t),
        (this._t0 = n));
    }
  },
};
function Hf(e) {
  this._context = new Uf(e);
}
(Hf.prototype = Object.create(Vf.prototype)).point = function (e, t) {
  Vf.prototype.point.call(this, t, e);
};
function Uf(e) {
  this._context = e;
}
Uf.prototype = {
  moveTo: function (e, t) {
    this._context.moveTo(t, e);
  },
  closePath: function () {
    this._context.closePath();
  },
  lineTo: function (e, t) {
    this._context.lineTo(t, e);
  },
  bezierCurveTo: function (e, t, n, r, i, a) {
    this._context.bezierCurveTo(t, e, r, n, a, i);
  },
};
function Wf(e) {
  return new Vf(e);
}
function Gf(e) {
  return new Hf(e);
}
function Kf(e) {
  this._context = e;
}
Kf.prototype = {
  areaStart: function () {
    this._line = 0;
  },
  areaEnd: function () {
    this._line = NaN;
  },
  lineStart: function () {
    ((this._x = []), (this._y = []));
  },
  lineEnd: function () {
    var e = this._x,
      t = this._y,
      n = e.length;
    if (n) {
      if (
        (this._line
          ? this._context.lineTo(e[0], t[0])
          : this._context.moveTo(e[0], t[0]),
        n === 2)
      )
        this._context.lineTo(e[1], t[1]);
      else
        for (var r = qf(e), i = qf(t), a = 0, o = 1; o < n; ++a, ++o)
          this._context.bezierCurveTo(
            r[0][a],
            i[0][a],
            r[1][a],
            i[1][a],
            e[o],
            t[o],
          );
    }
    ((this._line || (this._line !== 0 && n === 1)) && this._context.closePath(),
      (this._line = 1 - this._line),
      (this._x = this._y = null));
  },
  point: function (e, t) {
    (this._x.push(+e), this._y.push(+t));
  },
};
function qf(e) {
  var t,
    n = e.length - 1,
    r,
    i = Array(n),
    a = Array(n),
    o = Array(n);
  for (i[0] = 0, a[0] = 2, o[0] = e[0] + 2 * e[1], t = 1; t < n - 1; ++t)
    ((i[t] = 1), (a[t] = 4), (o[t] = 4 * e[t] + 2 * e[t + 1]));
  for (
    i[n - 1] = 2, a[n - 1] = 7, o[n - 1] = 8 * e[n - 1] + e[n], t = 1;
    t < n;
    ++t
  )
    ((r = i[t] / a[t - 1]), (a[t] -= r), (o[t] -= r * o[t - 1]));
  for (i[n - 1] = o[n - 1] / a[n - 1], t = n - 2; t >= 0; --t)
    i[t] = (o[t] - i[t + 1]) / a[t];
  for (a[n - 1] = (e[n] + i[n - 1]) / 2, t = 0; t < n - 1; ++t)
    a[t] = 2 * e[t + 1] - i[t + 1];
  return [i, a];
}
function Jf(e) {
  return new Kf(e);
}
function Yf(e, t) {
  ((this._context = e), (this._t = t));
}
Yf.prototype = {
  areaStart: function () {
    this._line = 0;
  },
  areaEnd: function () {
    this._line = NaN;
  },
  lineStart: function () {
    ((this._x = this._y = NaN), (this._point = 0));
  },
  lineEnd: function () {
    (0 < this._t &&
      this._t < 1 &&
      this._point === 2 &&
      this._context.lineTo(this._x, this._y),
      (this._line || (this._line !== 0 && this._point === 1)) &&
        this._context.closePath(),
      this._line >= 0 &&
        ((this._t = 1 - this._t), (this._line = 1 - this._line)));
  },
  point: function (e, t) {
    switch (((e = +e), (t = +t), this._point)) {
      case 0:
        ((this._point = 1),
          this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t));
        break;
      case 1:
        this._point = 2;
      default:
        if (this._t <= 0)
          (this._context.lineTo(this._x, t), this._context.lineTo(e, t));
        else {
          var n = this._x * (1 - this._t) + e * this._t;
          (this._context.lineTo(n, this._y), this._context.lineTo(n, t));
        }
    }
    ((this._x = e), (this._y = t));
  },
};
function Xf(e) {
  return new Yf(e, 0.5);
}
function Zf(e) {
  return new Yf(e, 0);
}
function Qf(e) {
  return new Yf(e, 1);
}
function $f(e, t) {
  if ((o = e.length) > 1)
    for (var n = 1, r, i, a = e[t[0]], o, s = a.length; n < o; ++n)
      for (i = a, a = e[t[n]], r = 0; r < s; ++r)
        a[r][1] += a[r][0] = isNaN(i[r][1]) ? i[r][0] : i[r][1];
}
function ep(e) {
  for (var t = e.length, n = Array(t); --t >= 0;) n[t] = t;
  return n;
}
function tp(e, t) {
  return e[t];
}
function np(e) {
  let t = [];
  return ((t.key = e), t);
}
function rp() {
  var e = K([]),
    t = ep,
    n = $f,
    r = tp;
  function i(i) {
    var a = Array.from(e.apply(this, arguments), np),
      o,
      s = a.length,
      c = -1,
      l;
    for (let e of i)
      for (o = 0, ++c; o < s; ++o)
        (a[o][c] = [0, +r(e, a[o].key, c, i)]).data = e;
    for (o = 0, l = Zd(t(a)); o < s; ++o) a[l[o]].index = o;
    return (n(a, l), a);
  }
  return (
    (i.keys = function (t) {
      return arguments.length
        ? ((e = typeof t == `function` ? t : K(Array.from(t))), i)
        : e;
    }),
    (i.value = function (e) {
      return arguments.length
        ? ((r = typeof e == `function` ? e : K(+e)), i)
        : r;
    }),
    (i.order = function (e) {
      return arguments.length
        ? ((t = e == null ? ep : typeof e == `function` ? e : K(Array.from(e))),
          i)
        : t;
    }),
    (i.offset = function (e) {
      return arguments.length ? ((n = e ?? $f), i) : n;
    }),
    i
  );
}
function ip(e, t) {
  if ((r = e.length) > 0) {
    for (var n, r, i = 0, a = e[0].length, o; i < a; ++i) {
      for (o = n = 0; n < r; ++n) o += e[n][i][1] || 0;
      if (o) for (n = 0; n < r; ++n) e[n][i][1] /= o;
    }
    $f(e, t);
  }
}
function ap(e, t) {
  if ((i = e.length) > 0) {
    for (var n = 0, r = e[t[0]], i, a = r.length; n < a; ++n) {
      for (var o = 0, s = 0; o < i; ++o) s += e[o][n][1] || 0;
      r[n][1] += r[n][0] = -s / 2;
    }
    $f(e, t);
  }
}
function op(e, t) {
  if ((o = e.length) > 0 && (a = (i = e[t[0]]).length) > 0) {
    for (var n = 0, r = 1, i, a, o; r < a; ++r) {
      for (var s = 0, c = 0, l = 0; s < o; ++s) {
        for (
          var u = e[t[s]],
            d = u[r][1] || 0,
            f = (d - (u[r - 1][1] || 0)) / 2,
            p = 0;
          p < s;
          ++p
        ) {
          var m = e[t[p]],
            h = m[r][1] || 0,
            g = m[r - 1][1] || 0;
          f += h - g;
        }
        ((c += d), (l += f * d));
      }
      ((i[r - 1][1] += i[r - 1][0] = n), c && (n -= l / c));
    }
    ((i[r - 1][1] += i[r - 1][0] = n), $f(e, t));
  }
}
var sp = n((e) => {
    Object.defineProperty(e, Symbol.toStringTag, { value: `Module` });
    function t(e) {
      return e === `__proto__`;
    }
    e.isUnsafeProperty = t;
  }),
  cp = n((e) => {
    Object.defineProperty(e, Symbol.toStringTag, { value: `Module` });
    function t(e) {
      switch (typeof e) {
        case `number`:
        case `symbol`:
          return !1;
        case `string`:
          return e.includes(`.`) || e.includes(`[`) || e.includes(`]`);
      }
    }
    e.isDeepKey = t;
  }),
  lp = n((e) => {
    Object.defineProperty(e, Symbol.toStringTag, { value: `Module` });
    function t(e) {
      return typeof e == `string` || typeof e == `symbol`
        ? e
        : Object.is(e?.valueOf?.(), -0)
          ? `-0`
          : String(e);
    }
    e.toKey = t;
  }),
  up = n((e) => {
    Object.defineProperty(e, Symbol.toStringTag, { value: `Module` });
    function t(e) {
      let t = [],
        n = e.length;
      if (n === 0) return t;
      let r = 0,
        i = ``,
        a = ``,
        o = !1;
      for (e.charCodeAt(0) === 46 && (t.push(``), r++); r < n;) {
        let s = e[r];
        (a
          ? s === `\\` && r + 1 < n
            ? (r++, (i += e[r]))
            : s === a
              ? (a = ``)
              : (i += s)
          : o
            ? s === `"` || s === `'`
              ? (a = s)
              : s === `]`
                ? ((o = !1), t.push(i), (i = ``))
                : (i += s)
            : s === `[`
              ? ((o = !0), (i &&= (t.push(i), ``)))
              : s === `.`
                ? (i &&= (t.push(i), ``))
                : (i += s),
          r++);
      }
      return (i && t.push(i), t);
    }
    e.toPath = t;
  }),
  dp = n((e) => {
    Object.defineProperty(e, Symbol.toStringTag, { value: `Module` });
    var t = sp(),
      n = cp(),
      r = lp(),
      i = up();
    function a(e, s, c) {
      if (e == null) return c;
      switch (typeof s) {
        case `string`: {
          if (t.isUnsafeProperty(s)) return c;
          let r = e[s];
          return r === void 0 ? (n.isDeepKey(s) ? a(e, i.toPath(s), c) : c) : r;
        }
        case `number`:
        case `symbol`: {
          typeof s == `number` && (s = r.toKey(s));
          let t = e[s];
          return t === void 0 ? c : t;
        }
        default: {
          if (Array.isArray(s)) return o(e, s, c);
          if (
            ((s = Object.is(s?.valueOf(), -0) ? `-0` : String(s)),
            t.isUnsafeProperty(s))
          )
            return c;
          let n = e[s];
          return n === void 0 ? c : n;
        }
      }
    }
    function o(e, n, r) {
      if (n.length === 0) return r;
      let i = e;
      for (let e = 0; e < n.length; e++) {
        if (i == null || t.isUnsafeProperty(n[e])) return r;
        i = i[n[e]];
      }
      return i === void 0 ? r : i;
    }
    e.get = a;
  }),
  fp = n((e, t) => {
    t.exports = dp().get;
  }),
  pp = e(fp()),
  mp = (e) => (e === 0 ? 0 : e > 0 ? 1 : -1),
  hp = (e) => typeof e == `number` && e != +e,
  gp = (e) => typeof e == `string` && e.indexOf(`%`) === e.length - 1,
  q = (e) => (typeof e == `number` || e instanceof Number) && !hp(e),
  _p = (e) => q(e) || typeof e == `string`,
  vp = 0,
  yp = (e) => {
    var t = ++vp;
    return `${e || ``}${t}`;
  },
  bp = function (e, t) {
    var n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : 0,
      r = arguments.length > 3 && arguments[3] !== void 0 && arguments[3];
    if (!q(e) && typeof e != `string`) return n;
    var i;
    if (gp(e)) {
      if (t == null) return n;
      var a = e.indexOf(`%`);
      i = (t * parseFloat(e.slice(0, a))) / 100;
    } else i = +e;
    return (hp(i) && (i = n), r && t != null && i > t && (i = t), i);
  },
  xp = (e) => {
    if (!Array.isArray(e)) return !1;
    for (var t = e.length, n = {}, r = 0; r < t; r++)
      if (!n[e[r]]) n[e[r]] = !0;
      else return !0;
    return !1;
  };
function Sp(e, t, n) {
  return q(e) && q(t) ? e + n * (t - e) : t;
}
function Cp(e, t, n) {
  if (e && e.length)
    return e.find(
      (e) => e && (typeof t == `function` ? t(e) : (0, pp.default)(e, t)) === n,
    );
}
var wp = (e) => e == null,
  Tp = (e) => (wp(e) ? e : `${e.charAt(0).toUpperCase()}${e.slice(1)}`),
  Ep = [`type`, `size`, `sizeType`];
function Dp() {
  return (
    (Dp = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    Dp.apply(null, arguments)
  );
}
function Op(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function kp(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? Op(Object(n), !0).forEach(function (t) {
          Ap(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : Op(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function Ap(e, t, n) {
  return (
    (t = jp(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function jp(e) {
  var t = Mp(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function Mp(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function Np(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = Pp(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (r = 0; r < a.length; r++)
      ((n = a[r]),
        t.indexOf(n) === -1 &&
          {}.propertyIsEnumerable.call(e, n) &&
          (i[n] = e[n]));
  }
  return i;
}
function Pp(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
var Fp = {
    symbolCircle: cf,
    symbolCross: lf,
    symbolDiamond: ff,
    symbolSquare: pf,
    symbolStar: vf,
    symbolTriangle: bf,
    symbolWye: Tf,
  },
  Ip = Math.PI / 180,
  Lp = (e) => Fp[`symbol${Tp(e)}`] || cf,
  Rp = (e, t, n) => {
    if (t === `area`) return e;
    switch (n) {
      case `cross`:
        return (5 * e * e) / 9;
      case `diamond`:
        return (0.5 * e * e) / Math.sqrt(3);
      case `square`:
        return e * e;
      case `star`:
        var r = 18 * Ip;
        return (
          1.25 * e * e * (Math.tan(r) - Math.tan(r * 2) * Math.tan(r) ** 2)
        );
      case `triangle`:
        return (Math.sqrt(3) * e * e) / 4;
      case `wye`:
        return ((21 - 10 * Math.sqrt(3)) * e * e) / 8;
      default:
        return (Math.PI * e * e) / 4;
    }
  },
  zp = (e, t) => {
    Fp[`symbol${Tp(e)}`] = t;
  },
  Bp = (e) => {
    var { type: t = `circle`, size: n = 64, sizeType: r = `area` } = e,
      i = kp(kp({}, Np(e, Ep)), {}, { type: t, size: n, sizeType: r }),
      a = `circle`;
    typeof t == `string` && (a = t);
    var o = () => {
        var e = Lp(a),
          t = Ef()
            .type(e)
            .size(Rp(n, r, a))();
        if (t !== null) return t;
      },
      { className: s, cx: c, cy: l } = i,
      u = wd(i);
    return c === +c && l === +l && n === +n
      ? B.createElement(
          `path`,
          Dp({}, u, {
            className: G(`recharts-symbols`, s),
            transform: `translate(${c}, ${l})`,
            d: o(),
          }),
        )
      : null;
  };
Bp.registerSymbol = zp;
var Vp = (e, t) => {
    if (!e || typeof e == `function` || typeof e == `boolean`) return null;
    var n = e;
    if (
      ((0, B.isValidElement)(e) && (n = e.props),
      typeof n != `object` && typeof n != `function`)
    )
      return null;
    var r = {};
    return (
      Object.keys(n).forEach((e) => {
        vd(e) && (r[e] = t || ((t) => n[e](n, t)));
      }),
      r
    );
  },
  Hp = (e, t, n) => (r) => (e(t, n, r), null),
  Up = (e, t, n) => {
    if (e === null || (typeof e != `object` && typeof e != `function`))
      return null;
    var r = null;
    return (
      Object.keys(e).forEach((i) => {
        var a = e[i];
        vd(i) && typeof a == `function` && ((r ||= {}), (r[i] = Hp(a, t, n)));
      }),
      r
    );
  },
  Wp = n((e) => {
    Object.defineProperty(e, Symbol.toStringTag, { value: `Module` });
    function t(e, t) {
      let n = new Map();
      for (let r = 0; r < e.length; r++) {
        let i = e[r],
          a = t(i);
        n.has(a) || n.set(a, i);
      }
      return Array.from(n.values());
    }
    e.uniqBy = t;
  }),
  Gp = n((e) => {
    Object.defineProperty(e, Symbol.toStringTag, { value: `Module` });
    function t(e) {
      return e;
    }
    e.identity = t;
  }),
  Kp = n((e) => {
    Object.defineProperty(e, Symbol.toStringTag, { value: `Module` });
    function t(e) {
      return Number.isSafeInteger(e) && e >= 0;
    }
    e.isLength = t;
  }),
  qp = n((e) => {
    Object.defineProperty(e, Symbol.toStringTag, { value: `Module` });
    var t = Kp();
    function n(e) {
      return e != null && typeof e != `function` && t.isLength(e.length);
    }
    e.isArrayLike = n;
  }),
  Jp = n((e) => {
    Object.defineProperty(e, Symbol.toStringTag, { value: `Module` });
    function t(e) {
      return typeof e == `object` && !!e;
    }
    e.isObjectLike = t;
  }),
  Yp = n((e) => {
    Object.defineProperty(e, Symbol.toStringTag, { value: `Module` });
    var t = qp(),
      n = Jp();
    function r(e) {
      return n.isObjectLike(e) && t.isArrayLike(e);
    }
    e.isArrayLikeObject = r;
  }),
  Xp = n((e) => {
    Object.defineProperty(e, Symbol.toStringTag, { value: `Module` });
    var t = dp();
    function n(e) {
      return function (n) {
        return t.get(n, e);
      };
    }
    e.property = n;
  }),
  Zp = n((e) => {
    Object.defineProperty(e, Symbol.toStringTag, { value: `Module` });
    function t(e) {
      return e !== null && (typeof e == `object` || typeof e == `function`);
    }
    e.isObject = t;
  }),
  Qp = n((e) => {
    Object.defineProperty(e, Symbol.toStringTag, { value: `Module` });
    function t(e) {
      return e == null || (typeof e != `object` && typeof e != `function`);
    }
    e.isPrimitive = t;
  }),
  $p = n((e) => {
    Object.defineProperty(e, Symbol.toStringTag, { value: `Module` });
    function t(e, t) {
      return e === t || (Number.isNaN(e) && Number.isNaN(t));
    }
    e.eq = t;
  }),
  em = n((e) => {
    Object.defineProperty(e, Symbol.toStringTag, { value: `Module` });
    var t = tm(),
      n = Zp(),
      r = Qp(),
      i = $p();
    function a(e, n, r) {
      return typeof r == `function`
        ? o(
            e,
            n,
            function e(t, n, i, a, s, c) {
              let l = r(t, n, i, a, s, c);
              return l === void 0 ? o(t, n, e, c) : !!l;
            },
            new Map(),
          )
        : t.isMatch(e, n);
    }
    function o(e, t, r, a) {
      if (t === e) return !0;
      switch (typeof t) {
        case `object`:
          return s(e, t, r, a);
        case `function`:
          return Object.keys(t).length > 0 ? o(e, { ...t }, r, a) : i.eq(e, t);
        default:
          return n.isObject(e) ? typeof t != `string` || t === `` : i.eq(e, t);
      }
    }
    function s(e, t, n, i) {
      if (t == null) return !0;
      if (Array.isArray(t)) return l(e, t, n, i);
      if (t instanceof Map) return c(e, t, n, i);
      if (t instanceof Set) return u(e, t, n, i);
      let a = Object.keys(t);
      if (e == null) return a.length === 0;
      if (a.length === 0) return !0;
      if (i && i.has(t)) return i.get(t) === e;
      i && i.set(t, e);
      try {
        for (let o = 0; o < a.length; o++) {
          let s = a[o];
          if (
            (!r.isPrimitive(e) && !(s in e)) ||
            (t[s] === void 0 && e[s] !== void 0) ||
            (t[s] === null && e[s] !== null) ||
            !n(e[s], t[s], s, e, t, i)
          )
            return !1;
        }
        return !0;
      } finally {
        i && i.delete(t);
      }
    }
    function c(e, t, n, r) {
      if (t.size === 0) return !0;
      if (!(e instanceof Map)) return !1;
      for (let [i, a] of t.entries())
        if (n(e.get(i), a, i, e, t, r) === !1) return !1;
      return !0;
    }
    function l(e, t, n, r) {
      if (t.length === 0) return !0;
      if (!Array.isArray(e)) return !1;
      let i = new Set();
      for (let a = 0; a < t.length; a++) {
        let o = t[a],
          s = !1;
        for (let c = 0; c < e.length; c++) {
          if (i.has(c)) continue;
          let l = e[c],
            u = !1;
          if ((n(l, o, a, e, t, r) && (u = !0), u)) {
            (i.add(c), (s = !0));
            break;
          }
        }
        if (!s) return !1;
      }
      return !0;
    }
    function u(e, t, n, r) {
      return t.size === 0 || (e instanceof Set && l([...e], [...t], n, r));
    }
    ((e.isMatchWith = a), (e.isSetMatch = u));
  }),
  tm = n((e) => {
    Object.defineProperty(e, Symbol.toStringTag, { value: `Module` });
    var t = em();
    function n(e, n) {
      return t.isMatchWith(e, n, () => void 0);
    }
    e.isMatch = n;
  }),
  nm = n((e) => {
    Object.defineProperty(e, Symbol.toStringTag, { value: `Module` });
    function t(e) {
      return Object.getOwnPropertySymbols(e).filter((t) =>
        Object.prototype.propertyIsEnumerable.call(e, t),
      );
    }
    e.getSymbols = t;
  }),
  rm = n((e) => {
    Object.defineProperty(e, Symbol.toStringTag, { value: `Module` });
    function t(e) {
      return e == null
        ? e === void 0
          ? `[object Undefined]`
          : `[object Null]`
        : Object.prototype.toString.call(e);
    }
    e.getTag = t;
  }),
  im = n((e) => {
    (Object.defineProperty(e, Symbol.toStringTag, { value: `Module` }),
      (e.argumentsTag = `[object Arguments]`),
      (e.arrayBufferTag = `[object ArrayBuffer]`),
      (e.arrayTag = `[object Array]`),
      (e.bigInt64ArrayTag = `[object BigInt64Array]`),
      (e.bigUint64ArrayTag = `[object BigUint64Array]`),
      (e.booleanTag = `[object Boolean]`),
      (e.dataViewTag = `[object DataView]`),
      (e.dateTag = `[object Date]`),
      (e.errorTag = `[object Error]`),
      (e.float32ArrayTag = `[object Float32Array]`),
      (e.float64ArrayTag = `[object Float64Array]`),
      (e.functionTag = `[object Function]`),
      (e.int16ArrayTag = `[object Int16Array]`),
      (e.int32ArrayTag = `[object Int32Array]`),
      (e.int8ArrayTag = `[object Int8Array]`),
      (e.mapTag = `[object Map]`),
      (e.numberTag = `[object Number]`),
      (e.objectTag = `[object Object]`),
      (e.regexpTag = `[object RegExp]`),
      (e.setTag = `[object Set]`),
      (e.stringTag = `[object String]`),
      (e.symbolTag = `[object Symbol]`),
      (e.uint16ArrayTag = `[object Uint16Array]`),
      (e.uint32ArrayTag = `[object Uint32Array]`),
      (e.uint8ArrayTag = `[object Uint8Array]`),
      (e.uint8ClampedArrayTag = `[object Uint8ClampedArray]`));
  }),
  am = n((e) => {
    Object.defineProperty(e, Symbol.toStringTag, { value: `Module` });
    function t(e) {
      return ArrayBuffer.isView(e) && !(e instanceof DataView);
    }
    e.isTypedArray = t;
  }),
  om = n((e) => {
    Object.defineProperty(e, Symbol.toStringTag, { value: `Module` });
    var t = nm(),
      n = rm(),
      r = im(),
      i = Qp(),
      a = am();
    function o(e, t) {
      return s(e, void 0, e, new Map(), t);
    }
    function s(e, t, n, r = new Map(), o = void 0) {
      let u = o?.(e, t, n, r);
      if (u !== void 0) return u;
      if (i.isPrimitive(e)) return e;
      if (r.has(e)) return r.get(e);
      if (Array.isArray(e)) {
        let t = Array(e.length);
        r.set(e, t);
        for (let i = 0; i < e.length; i++) t[i] = s(e[i], i, n, r, o);
        return (
          Object.hasOwn(e, `index`) && (t.index = e.index),
          Object.hasOwn(e, `input`) && (t.input = e.input),
          t
        );
      }
      if (e instanceof Date) return new Date(e.getTime());
      if (e instanceof RegExp) {
        let t = new RegExp(e.source, e.flags);
        return ((t.lastIndex = e.lastIndex), t);
      }
      if (e instanceof Map) {
        let t = new Map();
        r.set(e, t);
        for (let [i, a] of e) t.set(i, s(a, i, n, r, o));
        return t;
      }
      if (e instanceof Set) {
        let t = new Set();
        r.set(e, t);
        for (let i of e) t.add(s(i, void 0, n, r, o));
        return t;
      }
      if (typeof Buffer < `u` && Buffer.isBuffer(e)) return e.subarray();
      if (a.isTypedArray(e)) {
        let t = new (Object.getPrototypeOf(e).constructor)(e.length);
        r.set(e, t);
        for (let i = 0; i < e.length; i++) t[i] = s(e[i], i, n, r, o);
        return t;
      }
      if (
        e instanceof ArrayBuffer ||
        (typeof SharedArrayBuffer < `u` && e instanceof SharedArrayBuffer)
      )
        return e.slice(0);
      if (e instanceof DataView) {
        let t = new DataView(e.buffer.slice(0), e.byteOffset, e.byteLength);
        return (r.set(e, t), c(t, e, n, r, o), t);
      }
      if (typeof File < `u` && e instanceof File) {
        let t = new File([e], e.name, { type: e.type });
        return (r.set(e, t), c(t, e, n, r, o), t);
      }
      if (e instanceof Blob) {
        let t = new Blob([e], { type: e.type });
        return (r.set(e, t), c(t, e, n, r, o), t);
      }
      if (e instanceof Error) {
        let t = new e.constructor();
        return (
          r.set(e, t),
          (t.message = e.message),
          (t.name = e.name),
          (t.stack = e.stack),
          (t.cause = e.cause),
          c(t, e, n, r, o),
          t
        );
      }
      if (typeof e == `object` && l(e)) {
        let t = Object.create(Object.getPrototypeOf(e));
        return (r.set(e, t), c(t, e, n, r, o), t);
      }
      return e;
    }
    function c(e, n, r = e, i, a) {
      let o = [...Object.keys(n), ...t.getSymbols(n)];
      for (let t = 0; t < o.length; t++) {
        let c = o[t],
          l = Object.getOwnPropertyDescriptor(e, c);
        (l == null || l.writable) && (e[c] = s(n[c], c, r, i, a));
      }
    }
    function l(e) {
      switch (n.getTag(e)) {
        case r.argumentsTag:
        case r.arrayTag:
        case r.arrayBufferTag:
        case r.dataViewTag:
        case r.booleanTag:
        case r.dateTag:
        case r.float32ArrayTag:
        case r.float64ArrayTag:
        case r.int8ArrayTag:
        case r.int16ArrayTag:
        case r.int32ArrayTag:
        case r.mapTag:
        case r.numberTag:
        case r.objectTag:
        case r.regexpTag:
        case r.setTag:
        case r.stringTag:
        case r.symbolTag:
        case r.uint8ArrayTag:
        case r.uint8ClampedArrayTag:
        case r.uint16ArrayTag:
        case r.uint32ArrayTag:
          return !0;
        default:
          return !1;
      }
    }
    ((e.cloneDeepWith = o), (e.cloneDeepWithImpl = s), (e.copyProperties = c));
  }),
  sm = n((e) => {
    Object.defineProperty(e, Symbol.toStringTag, { value: `Module` });
    var t = om();
    function n(e) {
      return t.cloneDeepWithImpl(e, void 0, e, new Map(), void 0);
    }
    e.cloneDeep = n;
  }),
  cm = n((e) => {
    Object.defineProperty(e, Symbol.toStringTag, { value: `Module` });
    var t = tm(),
      n = sm();
    function r(e) {
      return ((e = n.cloneDeep(e)), (n) => t.isMatch(n, e));
    }
    e.matches = r;
  }),
  lm = n((e) => {
    Object.defineProperty(e, Symbol.toStringTag, { value: `Module` });
    var t = om(),
      n = im();
    function r(e, r) {
      return t.cloneDeepWith(e, (i, a, o, s) => {
        let c = r?.(i, a, o, s);
        if (c !== void 0) return c;
        if (typeof e == `object`)
          switch (Object.prototype.toString.call(e)) {
            case n.numberTag:
            case n.stringTag:
            case n.booleanTag: {
              let n = new e.constructor(e?.valueOf());
              return (t.copyProperties(n, e), n);
            }
            case n.argumentsTag: {
              let n = {};
              return (
                t.copyProperties(n, e),
                (n.length = e.length),
                (n[Symbol.iterator] = e[Symbol.iterator]),
                n
              );
            }
            default:
              return;
          }
      });
    }
    e.cloneDeepWith = r;
  }),
  um = n((e) => {
    Object.defineProperty(e, Symbol.toStringTag, { value: `Module` });
    var t = lm();
    function n(e) {
      return t.cloneDeepWith(e);
    }
    e.cloneDeep = n;
  }),
  dm = n((e) => {
    Object.defineProperty(e, Symbol.toStringTag, { value: `Module` });
    var t = /^(?:0|[1-9]\d*)$/;
    function n(e, n = 2 ** 53 - 1) {
      switch (typeof e) {
        case `number`:
          return Number.isInteger(e) && e >= 0 && e < n;
        case `symbol`:
          return !1;
        case `string`:
          return t.test(e);
      }
    }
    e.isIndex = n;
  }),
  fm = n((e) => {
    Object.defineProperty(e, Symbol.toStringTag, { value: `Module` });
    var t = rm();
    function n(e) {
      return (
        typeof e == `object` && !!e && t.getTag(e) === `[object Arguments]`
      );
    }
    e.isArguments = n;
  }),
  pm = n((e) => {
    Object.defineProperty(e, Symbol.toStringTag, { value: `Module` });
    var t = cp(),
      n = dm(),
      r = fm(),
      i = up();
    function a(e, a) {
      let o;
      if (
        ((o = Array.isArray(a)
          ? a
          : typeof a == `string` && t.isDeepKey(a) && e?.[a] == null
            ? i.toPath(a)
            : [a]),
        o.length === 0)
      )
        return !1;
      let s = e;
      for (let e = 0; e < o.length; e++) {
        let t = o[e];
        if (
          (s == null || !Object.hasOwn(s, t)) &&
          !(
            (Array.isArray(s) || r.isArguments(s)) &&
            n.isIndex(t) &&
            t < s.length
          )
        )
          return !1;
        s = s[t];
      }
      return !0;
    }
    e.has = a;
  }),
  mm = n((e) => {
    Object.defineProperty(e, Symbol.toStringTag, { value: `Module` });
    var t = tm(),
      n = lp(),
      r = um(),
      i = dp(),
      a = pm();
    function o(e, o) {
      switch (typeof e) {
        case `object`:
          Object.is(e?.valueOf(), -0) && (e = `-0`);
          break;
        case `number`:
          e = n.toKey(e);
      }
      return (
        (o = r.cloneDeep(o)),
        function (n) {
          let r = i.get(n, e);
          return r === void 0
            ? a.has(n, e)
            : o === void 0
              ? r === void 0
              : t.isMatch(r, o);
        }
      );
    }
    e.matchesProperty = o;
  }),
  hm = n((e) => {
    Object.defineProperty(e, Symbol.toStringTag, { value: `Module` });
    var t = Gp(),
      n = Xp(),
      r = cm(),
      i = mm();
    function a(e) {
      if (e == null) return t.identity;
      switch (typeof e) {
        case `function`:
          return e;
        case `object`:
          return Array.isArray(e) && e.length === 2
            ? i.matchesProperty(e[0], e[1])
            : r.matches(e);
        case `string`:
        case `symbol`:
        case `number`:
          return n.property(e);
      }
    }
    e.iteratee = a;
  }),
  gm = n((e) => {
    Object.defineProperty(e, Symbol.toStringTag, { value: `Module` });
    var t = Wp(),
      n = Gp(),
      r = Yp(),
      i = hm();
    function a(e, a = n.identity) {
      return r.isArrayLikeObject(e)
        ? t.uniqBy(Array.from(e), i.iteratee(a))
        : [];
    }
    e.uniqBy = a;
  }),
  _m = e(
    n((e, t) => {
      t.exports = gm().uniqBy;
    })(),
  );
function vm(e, t, n) {
  return t === !0
    ? (0, _m.default)(e, n)
    : typeof t == `function`
      ? (0, _m.default)(e, t)
      : e;
}
var ym = n((e) => {
    var t = i(),
      n = u();
    function r(e, t) {
      return (e === t && (e !== 0 || 1 / e == 1 / t)) || (e !== e && t !== t);
    }
    var a = typeof Object.is == `function` ? Object.is : r,
      o = n.useSyncExternalStore,
      s = t.useRef,
      c = t.useEffect,
      l = t.useMemo,
      d = t.useDebugValue;
    e.useSyncExternalStoreWithSelector = function (e, t, n, r, i) {
      var u = s(null);
      if (u.current === null) {
        var f = { hasValue: !1, value: null };
        u.current = f;
      } else f = u.current;
      u = l(
        function () {
          function e(e) {
            if (!o) {
              if (((o = !0), (s = e), (e = r(e)), i !== void 0 && f.hasValue)) {
                var t = f.value;
                if (i(t, e)) return (c = t);
              }
              return (c = e);
            }
            if (((t = c), a(s, e))) return t;
            var n = r(e);
            return i !== void 0 && i(t, n) ? ((s = e), t) : ((s = e), (c = n));
          }
          var o = !1,
            s,
            c,
            l = n === void 0 ? null : n;
          return [
            function () {
              return e(t());
            },
            l === null
              ? void 0
              : function () {
                  return e(l());
                },
          ];
        },
        [t, n, r, i],
      );
      var p = o(e, u[0], u[1]);
      return (
        c(
          function () {
            ((f.hasValue = !0), (f.value = p));
          },
          [p],
        ),
        d(p),
        p
      );
    };
  }),
  bm = n((e, t) => {
    t.exports = ym();
  })(),
  xm = (0, B.createContext)(null),
  Sm = (e) => e,
  Cm = () => {
    var e = (0, B.useContext)(xm);
    return e ? e.store.dispatch : Sm;
  },
  wm = () => {},
  Tm = () => wm,
  Em = (e, t) => e === t;
function J(e) {
  var t = (0, B.useContext)(xm);
  return (0, bm.useSyncExternalStoreWithSelector)(
    t ? t.subscription.addNestedSub : Tm,
    t ? t.store.getState : wm,
    t ? t.store.getState : wm,
    t ? e : wm,
    Em,
  );
}
function Dm(e, t = `expected a function, instead received ${typeof e}`) {
  if (typeof e != `function`) throw TypeError(t);
}
function Om(e, t = `expected an object, instead received ${typeof e}`) {
  if (typeof e != `object`) throw TypeError(t);
}
function km(
  e,
  t = `expected all items to be functions, instead received the following types: `,
) {
  if (!e.every((e) => typeof e == `function`)) {
    let n = e
      .map((e) =>
        typeof e == `function` ? `function ${e.name || `unnamed`}()` : typeof e,
      )
      .join(`, `);
    throw TypeError(`${t}[${n}]`);
  }
}
var Am = (e) => (Array.isArray(e) ? e : [e]);
function jm(e) {
  let t = Array.isArray(e[0]) ? e[0] : e;
  return (
    km(
      t,
      `createSelector expects all input-selectors to be functions, but received the following types: `,
    ),
    t
  );
}
function Mm(e, t) {
  let n = [],
    { length: r } = e;
  for (let i = 0; i < r; i++) n.push(e[i].apply(null, t));
  return n;
}
var Nm = class {
    constructor(e) {
      this.value = e;
    }
    deref() {
      return this.value;
    }
  },
  Pm = typeof WeakRef < `u` ? WeakRef : Nm,
  Fm = 0,
  Im = 1;
function Lm() {
  return { s: Fm, v: void 0, o: null, p: null };
}
function Rm(e, t = {}) {
  let n = Lm(),
    { resultEqualityCheck: r } = t,
    i,
    a = 0;
  function o() {
    let t = n,
      { length: o } = arguments;
    for (let e = 0, n = o; e < n; e++) {
      let n = arguments[e];
      if (typeof n == `function` || (typeof n == `object` && n)) {
        let e = t.o;
        e === null && (t.o = e = new WeakMap());
        let r = e.get(n);
        r === void 0 ? ((t = Lm()), e.set(n, t)) : (t = r);
      } else {
        let e = t.p;
        e === null && (t.p = e = new Map());
        let r = e.get(n);
        r === void 0 ? ((t = Lm()), e.set(n, t)) : (t = r);
      }
    }
    let s = t,
      c;
    if (t.s === Im) c = t.v;
    else if (((c = e.apply(null, arguments)), a++, r)) {
      let e = i?.deref?.() ?? i;
      (e != null && r(e, c) && ((c = e), a !== 0 && a--),
        (i =
          (typeof c == `object` && c) || typeof c == `function`
            ? new Pm(c)
            : c));
    }
    return ((s.s = Im), (s.v = c), c);
  }
  return (
    (o.clearCache = () => {
      ((n = Lm()), o.resetResultsCount());
    }),
    (o.resultsCount = () => a),
    (o.resetResultsCount = () => {
      a = 0;
    }),
    o
  );
}
function zm(e, ...t) {
  let n = typeof e == `function` ? { memoize: e, memoizeOptions: t } : e,
    r = (...e) => {
      let t = 0,
        r = 0,
        i,
        a = {},
        o = e.pop();
      (typeof o == `object` && ((a = o), (o = e.pop())),
        Dm(
          o,
          `createSelector expects an output function after the inputs, but received: [${typeof o}]`,
        ));
      let {
          memoize: s,
          memoizeOptions: c = [],
          argsMemoize: l = Rm,
          argsMemoizeOptions: u = [],
          devModeChecks: d = {},
        } = { ...n, ...a },
        f = Am(c),
        p = Am(u),
        m = jm(e),
        h = s(
          function () {
            return (t++, o.apply(null, arguments));
          },
          ...f,
        ),
        g = l(
          function () {
            r++;
            let e = Mm(m, arguments);
            return ((i = h.apply(null, e)), i);
          },
          ...p,
        );
      return Object.assign(g, {
        resultFunc: o,
        memoizedResultFunc: h,
        dependencies: m,
        dependencyRecomputations: () => r,
        resetDependencyRecomputations: () => {
          r = 0;
        },
        lastResult: () => i,
        recomputations: () => t,
        resetRecomputations: () => {
          t = 0;
        },
        memoize: s,
        argsMemoize: l,
      });
    };
  return (Object.assign(r, { withTypes: () => r }), r);
}
var Y = zm(Rm),
  Bm = Object.assign(
    (e, t = Y) => {
      Om(
        e,
        `createStructuredSelector expects first argument to be an object where each property is a selector, instead received a ${typeof e}`,
      );
      let n = Object.keys(e);
      return t(
        n.map((t) => e[t]),
        (...e) => e.reduce((e, t, r) => ((e[n[r]] = t), e), {}),
      );
    },
    { withTypes: () => Bm },
  ),
  Vm = n((e) => {
    Object.defineProperty(e, Symbol.toStringTag, { value: `Module` });
    function t(e) {
      return typeof e == `symbol`
        ? 1
        : e === null
          ? 2
          : e === void 0
            ? 3
            : e === e
              ? 0
              : 4;
    }
    e.compareValues = (e, n, r) => {
      if (e !== n) {
        let i = t(e),
          a = t(n);
        if (i === a && i === 0) {
          if (e < n) return r === `desc` ? 1 : -1;
          if (e > n) return r === `desc` ? -1 : 1;
        }
        return r === `desc` ? a - i : i - a;
      }
      return 0;
    };
  }),
  Hm = n((e) => {
    Object.defineProperty(e, Symbol.toStringTag, { value: `Module` });
    function t(e) {
      return typeof e == `symbol` || e instanceof Symbol;
    }
    e.isSymbol = t;
  }),
  Um = n((e) => {
    Object.defineProperty(e, Symbol.toStringTag, { value: `Module` });
    var t = Hm(),
      n = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
      r = /^\w*$/;
    function i(e, i) {
      return Array.isArray(e)
        ? !1
        : typeof e == `number` ||
            typeof e == `boolean` ||
            e == null ||
            t.isSymbol(e)
          ? !0
          : (typeof e == `string` && (r.test(e) || !n.test(e))) ||
            (i != null && Object.hasOwn(i, e));
    }
    e.isKey = i;
  }),
  Wm = n((e) => {
    Object.defineProperty(e, Symbol.toStringTag, { value: `Module` });
    var t = Vm(),
      n = Um(),
      r = up();
    function i(e, i, a, o) {
      if (e == null) return [];
      ((a = o ? void 0 : a),
        Array.isArray(e) || (e = Object.values(e)),
        Array.isArray(i) || (i = i == null ? [null] : [i]),
        i.length === 0 && (i = [null]),
        Array.isArray(a) || (a = a == null ? [] : [a]),
        (a = a.map((e) => String(e))));
      let s = (e, t) => {
          let n = e;
          for (let e = 0; e < t.length && n != null; ++e) n = n[t[e]];
          return n;
        },
        c = (e, t) =>
          t == null || e == null
            ? t
            : typeof e == `object` && `key` in e
              ? Object.hasOwn(t, e.key)
                ? t[e.key]
                : s(t, e.path)
              : typeof e == `function`
                ? e(t)
                : Array.isArray(e)
                  ? s(t, e)
                  : typeof t == `object`
                    ? t[e]
                    : t,
        l = i.map(
          (e) => (
            Array.isArray(e) && e.length === 1 && (e = e[0]),
            e == null ||
            typeof e == `function` ||
            Array.isArray(e) ||
            n.isKey(e)
              ? e
              : { key: e, path: r.toPath(e) }
          ),
        );
      return e
        .map((e) => ({ original: e, criteria: l.map((t) => c(t, e)) }))
        .slice()
        .sort((e, n) => {
          for (let r = 0; r < l.length; r++) {
            let i = t.compareValues(e.criteria[r], n.criteria[r], a[r]);
            if (i !== 0) return i;
          }
          return 0;
        })
        .map((e) => e.original);
    }
    e.orderBy = i;
  }),
  Gm = n((e) => {
    Object.defineProperty(e, Symbol.toStringTag, { value: `Module` });
    function t(e, t = 1) {
      let n = [],
        r = Math.floor(t),
        i = (e, t) => {
          for (let a = 0; a < e.length; a++) {
            let o = e[a];
            Array.isArray(o) && t < r ? i(o, t + 1) : n.push(o);
          }
        };
      return (i(e, 0), n);
    }
    e.flatten = t;
  }),
  Km = n((e) => {
    Object.defineProperty(e, Symbol.toStringTag, { value: `Module` });
    var t = dm(),
      n = qp(),
      r = Zp(),
      i = $p();
    function a(e, a, o) {
      return r.isObject(o) &&
        ((typeof a == `number` &&
          n.isArrayLike(o) &&
          t.isIndex(a) &&
          a < o.length) ||
          (typeof a == `string` && a in o))
        ? i.eq(o[a], e)
        : !1;
    }
    e.isIterateeCall = a;
  }),
  qm = n((e) => {
    Object.defineProperty(e, Symbol.toStringTag, { value: `Module` });
    var t = Wm(),
      n = Gm(),
      r = Km();
    function i(e, ...i) {
      let a = i.length;
      return (
        a > 1 && r.isIterateeCall(e, i[0], i[1])
          ? (i = [])
          : a > 2 && r.isIterateeCall(i[0], i[1], i[2]) && (i = [i[0]]),
        t.orderBy(e, n.flatten(i), [`asc`])
      );
    }
    e.sortBy = i;
  }),
  Jm = e(
    n((e, t) => {
      t.exports = qm().sortBy;
    })(),
  ),
  Ym = (e) => e.legend.settings,
  Xm = (e) => e.legend.size,
  Zm = Y([(e) => e.legend.payload, Ym], (e, t) => {
    var { itemSorter: n } = t,
      r = e.flat(1);
    return n ? (0, Jm.default)(r, n) : r;
  }),
  Qm = 1;
function $m() {
  var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : [],
    [t, n] = (0, B.useState)({ height: 0, left: 0, top: 0, width: 0 });
  return [
    t,
    (0, B.useCallback)(
      (e) => {
        if (e != null) {
          var r = e.getBoundingClientRect(),
            i = { height: r.height, left: r.left, top: r.top, width: r.width };
          (Math.abs(i.height - t.height) > Qm ||
            Math.abs(i.left - t.left) > Qm ||
            Math.abs(i.top - t.top) > Qm ||
            Math.abs(i.width - t.width) > Qm) &&
            n({ height: i.height, left: i.left, top: i.top, width: i.width });
        }
      },
      [t.width, t.height, t.top, t.left, ...e],
    ),
  ];
}
function eh(e) {
  return `Minified Redux error #${e}; visit https://redux.js.org/Errors?code=${e} for the full message or use the non-minified dev environment for full errors. `;
}
var th = (typeof Symbol == `function` && Symbol.observable) || `@@observable`,
  nh = () => Math.random().toString(36).substring(7).split(``).join(`.`),
  rh = {
    INIT: `@@redux/INIT${nh()}`,
    REPLACE: `@@redux/REPLACE${nh()}`,
    PROBE_UNKNOWN_ACTION: () => `@@redux/PROBE_UNKNOWN_ACTION${nh()}`,
  };
function ih(e) {
  if (typeof e != `object` || !e) return !1;
  let t = e;
  for (; Object.getPrototypeOf(t) !== null;) t = Object.getPrototypeOf(t);
  return Object.getPrototypeOf(e) === t || Object.getPrototypeOf(e) === null;
}
function ah(e, t, n) {
  if (typeof e != `function`) throw Error(eh(2));
  if (
    (typeof t == `function` && typeof n == `function`) ||
    (typeof n == `function` && typeof arguments[3] == `function`)
  )
    throw Error(eh(0));
  if (
    (typeof t == `function` && n === void 0 && ((n = t), (t = void 0)),
    n !== void 0)
  ) {
    if (typeof n != `function`) throw Error(eh(1));
    return n(ah)(e, t);
  }
  let r = e,
    i = t,
    a = new Map(),
    o = a,
    s = 0,
    c = !1;
  function l() {
    o === a &&
      ((o = new Map()),
      a.forEach((e, t) => {
        o.set(t, e);
      }));
  }
  function u() {
    if (c) throw Error(eh(3));
    return i;
  }
  function d(e) {
    if (typeof e != `function`) throw Error(eh(4));
    if (c) throw Error(eh(5));
    let t = !0;
    l();
    let n = s++;
    return (
      o.set(n, e),
      function () {
        if (t) {
          if (c) throw Error(eh(6));
          ((t = !1), l(), o.delete(n), (a = null));
        }
      }
    );
  }
  function f(e) {
    if (!ih(e)) throw Error(eh(7));
    if (e.type === void 0) throw Error(eh(8));
    if (typeof e.type != `string`) throw Error(eh(17));
    if (c) throw Error(eh(9));
    try {
      ((c = !0), (i = r(i, e)));
    } finally {
      c = !1;
    }
    return (
      (a = o).forEach((e) => {
        e();
      }),
      e
    );
  }
  function p(e) {
    if (typeof e != `function`) throw Error(eh(10));
    ((r = e), f({ type: rh.REPLACE }));
  }
  function m() {
    let e = d;
    return {
      subscribe(t) {
        if (typeof t != `object` || !t) throw Error(eh(11));
        function n() {
          let e = t;
          e.next && e.next(u());
        }
        return (n(), { unsubscribe: e(n) });
      },
      [th]() {
        return this;
      },
    };
  }
  return (
    f({ type: rh.INIT }),
    { dispatch: f, subscribe: d, getState: u, replaceReducer: p, [th]: m }
  );
}
function oh(e) {
  Object.keys(e).forEach((t) => {
    let n = e[t];
    if (n(void 0, { type: rh.INIT }) === void 0) throw Error(eh(12));
    if (n(void 0, { type: rh.PROBE_UNKNOWN_ACTION() }) === void 0)
      throw Error(eh(13));
  });
}
function sh(e) {
  let t = Object.keys(e),
    n = {};
  for (let r = 0; r < t.length; r++) {
    let i = t[r];
    typeof e[i] == `function` && (n[i] = e[i]);
  }
  let r = Object.keys(n),
    i;
  try {
    oh(n);
  } catch (e) {
    i = e;
  }
  return function (e = {}, t) {
    if (i) throw i;
    let a = !1,
      o = {};
    for (let i = 0; i < r.length; i++) {
      let s = r[i],
        c = n[s],
        l = e[s],
        u = c(l, t);
      if (u === void 0) throw (t && t.type, Error(eh(14)));
      ((o[s] = u), (a ||= u !== l));
    }
    return ((a ||= r.length !== Object.keys(e).length), a ? o : e);
  };
}
function ch(...e) {
  return e.length === 0
    ? (e) => e
    : e.length === 1
      ? e[0]
      : e.reduce(
          (e, t) =>
            (...n) =>
              e(t(...n)),
        );
}
function lh(...e) {
  return (t) => (n, r) => {
    let i = t(n, r),
      a = () => {
        throw Error(eh(15));
      },
      o = { getState: i.getState, dispatch: (e, ...t) => a(e, ...t) };
    return ((a = ch(...e.map((e) => e(o)))(i.dispatch)), { ...i, dispatch: a });
  };
}
function uh(e) {
  return ih(e) && `type` in e && typeof e.type == `string`;
}
var dh = Symbol.for(`immer-nothing`),
  fh = Symbol.for(`immer-draftable`),
  ph = Symbol.for(`immer-state`);
function mh(e, ...t) {
  throw Error(
    `[Immer] minified error nr: ${e}. Full error at: https://bit.ly/3cXEKWf`,
  );
}
var hh = Object.getPrototypeOf;
function gh(e) {
  return !!e && !!e[ph];
}
function _h(e) {
  return e
    ? bh(e) ||
        Array.isArray(e) ||
        !!e[fh] ||
        !!e.constructor?.[fh] ||
        Eh(e) ||
        Dh(e)
    : !1;
}
var vh = Object.prototype.constructor.toString(),
  yh = new WeakMap();
function bh(e) {
  if (!e || typeof e != `object`) return !1;
  let t = Object.getPrototypeOf(e);
  if (t === null || t === Object.prototype) return !0;
  let n = Object.hasOwnProperty.call(t, `constructor`) && t.constructor;
  if (n === Object) return !0;
  if (typeof n != `function`) return !1;
  let r = yh.get(n);
  return (
    r === void 0 && ((r = Function.toString.call(n)), yh.set(n, r)), r === vh
  );
}
function xh(e, t, n = !0) {
  Sh(e) === 0
    ? (n ? Reflect.ownKeys(e) : Object.keys(e)).forEach((n) => {
        t(n, e[n], e);
      })
    : e.forEach((n, r) => t(r, n, e));
}
function Sh(e) {
  let t = e[ph];
  return t ? t.type_ : Array.isArray(e) ? 1 : Eh(e) ? 2 : Dh(e) ? 3 : 0;
}
function Ch(e, t) {
  return Sh(e) === 2 ? e.has(t) : Object.prototype.hasOwnProperty.call(e, t);
}
function wh(e, t, n) {
  let r = Sh(e);
  r === 2 ? e.set(t, n) : r === 3 ? e.add(n) : (e[t] = n);
}
function Th(e, t) {
  return e === t ? e !== 0 || 1 / e == 1 / t : e !== e && t !== t;
}
function Eh(e) {
  return e instanceof Map;
}
function Dh(e) {
  return e instanceof Set;
}
function Oh(e) {
  return e.copy_ || e.base_;
}
function kh(e, t) {
  if (Eh(e)) return new Map(e);
  if (Dh(e)) return new Set(e);
  if (Array.isArray(e)) return Array.prototype.slice.call(e);
  let n = bh(e);
  if (t === !0 || (t === `class_only` && !n)) {
    let t = Object.getOwnPropertyDescriptors(e);
    delete t[ph];
    let n = Reflect.ownKeys(t);
    for (let r = 0; r < n.length; r++) {
      let i = n[r],
        a = t[i];
      (a.writable === !1 && ((a.writable = !0), (a.configurable = !0)),
        (a.get || a.set) &&
          (t[i] = {
            configurable: !0,
            writable: !0,
            enumerable: a.enumerable,
            value: e[i],
          }));
    }
    return Object.create(hh(e), t);
  }
  {
    let t = hh(e);
    if (t !== null && n) return { ...e };
    let r = Object.create(t);
    return Object.assign(r, e);
  }
}
function Ah(e, t = !1) {
  return (
    Nh(e) ||
      gh(e) ||
      !_h(e) ||
      (Sh(e) > 1 &&
        Object.defineProperties(e, { set: Mh, add: Mh, clear: Mh, delete: Mh }),
      Object.freeze(e),
      t && Object.values(e).forEach((e) => Ah(e, !0))),
    e
  );
}
function jh() {
  mh(2);
}
var Mh = { value: jh };
function Nh(e) {
  return typeof e != `object` || !e || Object.isFrozen(e);
}
var Ph = {};
function Fh(e) {
  let t = Ph[e];
  return (t || mh(0, e), t);
}
var Ih;
function Lh() {
  return Ih;
}
function Rh(e, t) {
  return {
    drafts_: [],
    parent_: e,
    immer_: t,
    canAutoFreeze_: !0,
    unfinalizedDrafts_: 0,
  };
}
function zh(e, t) {
  t &&
    (Fh(`Patches`),
    (e.patches_ = []),
    (e.inversePatches_ = []),
    (e.patchListener_ = t));
}
function Bh(e) {
  (Vh(e), e.drafts_.forEach(Uh), (e.drafts_ = null));
}
function Vh(e) {
  e === Ih && (Ih = e.parent_);
}
function Hh(e) {
  return (Ih = Rh(Ih, e));
}
function Uh(e) {
  let t = e[ph];
  t.type_ === 0 || t.type_ === 1 ? t.revoke_() : (t.revoked_ = !0);
}
function Wh(e, t) {
  t.unfinalizedDrafts_ = t.drafts_.length;
  let n = t.drafts_[0];
  return (
    e !== void 0 && e !== n
      ? (n[ph].modified_ && (Bh(t), mh(4)),
        _h(e) && ((e = Gh(t, e)), t.parent_ || qh(t, e)),
        t.patches_ &&
          Fh(`Patches`).generateReplacementPatches_(
            n[ph].base_,
            e,
            t.patches_,
            t.inversePatches_,
          ))
      : (e = Gh(t, n, [])),
    Bh(t),
    t.patches_ && t.patchListener_(t.patches_, t.inversePatches_),
    e === dh ? void 0 : e
  );
}
function Gh(e, t, n) {
  if (Nh(t)) return t;
  let r = e.immer_.shouldUseStrictIteration(),
    i = t[ph];
  if (!i) return (xh(t, (r, a) => Kh(e, i, t, r, a, n), r), t);
  if (i.scope_ !== e) return t;
  if (!i.modified_) return (qh(e, i.base_, !0), i.base_);
  if (!i.finalized_) {
    ((i.finalized_ = !0), i.scope_.unfinalizedDrafts_--);
    let t = i.copy_,
      a = t,
      o = !1;
    (i.type_ === 3 && ((a = new Set(t)), t.clear(), (o = !0)),
      xh(a, (r, a) => Kh(e, i, t, r, a, n, o), r),
      qh(e, t, !1),
      n &&
        e.patches_ &&
        Fh(`Patches`).generatePatches_(i, n, e.patches_, e.inversePatches_));
  }
  return i.copy_;
}
function Kh(e, t, n, r, i, a, o) {
  if (i == null || (typeof i != `object` && !o)) return;
  let s = Nh(i);
  if (!s || o) {
    if (gh(i)) {
      let o = Gh(
        e,
        i,
        a && t && t.type_ !== 3 && !Ch(t.assigned_, r) ? a.concat(r) : void 0,
      );
      if ((wh(n, r, o), gh(o))) e.canAutoFreeze_ = !1;
      else return;
    } else o && n.add(i);
    if (_h(i) && !s) {
      if (
        (!e.immer_.autoFreeze_ && e.unfinalizedDrafts_ < 1) ||
        (t && t.base_ && t.base_[r] === i && s)
      )
        return;
      (Gh(e, i),
        (!t || !t.scope_.parent_) &&
          typeof r != `symbol` &&
          (Eh(n)
            ? n.has(r)
            : Object.prototype.propertyIsEnumerable.call(n, r)) &&
          qh(e, i));
    }
  }
}
function qh(e, t, n = !1) {
  !e.parent_ && e.immer_.autoFreeze_ && e.canAutoFreeze_ && Ah(t, n);
}
function Jh(e, t) {
  let n = Array.isArray(e),
    r = {
      type_: +!!n,
      scope_: t ? t.scope_ : Lh(),
      modified_: !1,
      finalized_: !1,
      assigned_: {},
      parent_: t,
      base_: e,
      draft_: null,
      copy_: null,
      revoke_: null,
      isManual_: !1,
    },
    i = r,
    a = Yh;
  n && ((i = [r]), (a = Xh));
  let { revoke: o, proxy: s } = Proxy.revocable(i, a);
  return ((r.draft_ = s), (r.revoke_ = o), s);
}
var Yh = {
    get(e, t) {
      if (t === ph) return e;
      let n = Oh(e);
      if (!Ch(n, t)) return Qh(e, n, t);
      let r = n[t];
      return e.finalized_ || !_h(r)
        ? r
        : r === Zh(e.base_, t)
          ? (tg(e), (e.copy_[t] = rg(r, e)))
          : r;
    },
    has(e, t) {
      return t in Oh(e);
    },
    ownKeys(e) {
      return Reflect.ownKeys(Oh(e));
    },
    set(e, t, n) {
      let r = $h(Oh(e), t);
      if (r?.set) return (r.set.call(e.draft_, n), !0);
      if (!e.modified_) {
        let r = Zh(Oh(e), t),
          i = r?.[ph];
        if (i && i.base_ === n)
          return ((e.copy_[t] = n), (e.assigned_[t] = !1), !0);
        if (Th(n, r) && (n !== void 0 || Ch(e.base_, t))) return !0;
        (tg(e), eg(e));
      }
      return (
        (e.copy_[t] === n && (n !== void 0 || t in e.copy_)) ||
          (Number.isNaN(n) && Number.isNaN(e.copy_[t])) ||
          ((e.copy_[t] = n), (e.assigned_[t] = !0)),
        !0
      );
    },
    deleteProperty(e, t) {
      return (
        Zh(e.base_, t) !== void 0 || t in e.base_
          ? ((e.assigned_[t] = !1), tg(e), eg(e))
          : delete e.assigned_[t],
        e.copy_ && delete e.copy_[t],
        !0
      );
    },
    getOwnPropertyDescriptor(e, t) {
      let n = Oh(e),
        r = Reflect.getOwnPropertyDescriptor(n, t);
      return (
        r && {
          writable: !0,
          configurable: e.type_ !== 1 || t !== `length`,
          enumerable: r.enumerable,
          value: n[t],
        }
      );
    },
    defineProperty() {
      mh(11);
    },
    getPrototypeOf(e) {
      return hh(e.base_);
    },
    setPrototypeOf() {
      mh(12);
    },
  },
  Xh = {};
(xh(Yh, (e, t) => {
  Xh[e] = function () {
    return ((arguments[0] = arguments[0][0]), t.apply(this, arguments));
  };
}),
  (Xh.deleteProperty = function (e, t) {
    return Xh.set.call(this, e, t, void 0);
  }),
  (Xh.set = function (e, t, n) {
    return Yh.set.call(this, e[0], t, n, e[0]);
  }));
function Zh(e, t) {
  let n = e[ph];
  return (n ? Oh(n) : e)[t];
}
function Qh(e, t, n) {
  let r = $h(t, n);
  return r ? (`value` in r ? r.value : r.get?.call(e.draft_)) : void 0;
}
function $h(e, t) {
  if (!(t in e)) return;
  let n = hh(e);
  for (; n;) {
    let e = Object.getOwnPropertyDescriptor(n, t);
    if (e) return e;
    n = hh(n);
  }
}
function eg(e) {
  e.modified_ || ((e.modified_ = !0), e.parent_ && eg(e.parent_));
}
function tg(e) {
  e.copy_ ||= kh(e.base_, e.scope_.immer_.useStrictShallowCopy_);
}
var ng = class {
  constructor(e) {
    ((this.autoFreeze_ = !0),
      (this.useStrictShallowCopy_ = !1),
      (this.useStrictIteration_ = !0),
      (this.produce = (e, t, n) => {
        if (typeof e == `function` && typeof t != `function`) {
          let n = t;
          t = e;
          let r = this;
          return function (e = n, ...i) {
            return r.produce(e, (e) => t.call(this, e, ...i));
          };
        }
        (typeof t != `function` && mh(6),
          n !== void 0 && typeof n != `function` && mh(7));
        let r;
        if (_h(e)) {
          let i = Hh(this),
            a = rg(e, void 0),
            o = !0;
          try {
            ((r = t(a)), (o = !1));
          } finally {
            o ? Bh(i) : Vh(i);
          }
          return (zh(i, n), Wh(r, i));
        }
        if (!e || typeof e != `object`) {
          if (
            ((r = t(e)),
            r === void 0 && (r = e),
            r === dh && (r = void 0),
            this.autoFreeze_ && Ah(r, !0),
            n)
          ) {
            let t = [],
              i = [];
            (Fh(`Patches`).generateReplacementPatches_(e, r, t, i), n(t, i));
          }
          return r;
        }
        mh(1, e);
      }),
      (this.produceWithPatches = (e, t) => {
        if (typeof e == `function`)
          return (t, ...n) => this.produceWithPatches(t, (t) => e(t, ...n));
        let n, r;
        return [
          this.produce(e, t, (e, t) => {
            ((n = e), (r = t));
          }),
          n,
          r,
        ];
      }),
      typeof e?.autoFreeze == `boolean` && this.setAutoFreeze(e.autoFreeze),
      typeof e?.useStrictShallowCopy == `boolean` &&
        this.setUseStrictShallowCopy(e.useStrictShallowCopy),
      typeof e?.useStrictIteration == `boolean` &&
        this.setUseStrictIteration(e.useStrictIteration));
  }
  createDraft(e) {
    (_h(e) || mh(8), gh(e) && (e = ig(e)));
    let t = Hh(this),
      n = rg(e, void 0);
    return ((n[ph].isManual_ = !0), Vh(t), n);
  }
  finishDraft(e, t) {
    let n = e && e[ph];
    (n && n.isManual_) || mh(9);
    let { scope_: r } = n;
    return (zh(r, t), Wh(void 0, r));
  }
  setAutoFreeze(e) {
    this.autoFreeze_ = e;
  }
  setUseStrictShallowCopy(e) {
    this.useStrictShallowCopy_ = e;
  }
  setUseStrictIteration(e) {
    this.useStrictIteration_ = e;
  }
  shouldUseStrictIteration() {
    return this.useStrictIteration_;
  }
  applyPatches(e, t) {
    let n;
    for (n = t.length - 1; n >= 0; n--) {
      let r = t[n];
      if (r.path.length === 0 && r.op === `replace`) {
        e = r.value;
        break;
      }
    }
    n > -1 && (t = t.slice(n + 1));
    let r = Fh(`Patches`).applyPatches_;
    return gh(e) ? r(e, t) : this.produce(e, (e) => r(e, t));
  }
};
function rg(e, t) {
  let n = Eh(e)
    ? Fh(`MapSet`).proxyMap_(e, t)
    : Dh(e)
      ? Fh(`MapSet`).proxySet_(e, t)
      : Jh(e, t);
  return ((t ? t.scope_ : Lh()).drafts_.push(n), n);
}
function ig(e) {
  return (gh(e) || mh(10, e), ag(e));
}
function ag(e) {
  if (!_h(e) || Nh(e)) return e;
  let t = e[ph],
    n,
    r = !0;
  if (t) {
    if (!t.modified_) return t.base_;
    ((t.finalized_ = !0),
      (n = kh(e, t.scope_.immer_.useStrictShallowCopy_)),
      (r = t.scope_.immer_.shouldUseStrictIteration()));
  } else n = kh(e, !0);
  return (
    xh(
      n,
      (e, t) => {
        wh(n, e, ag(t));
      },
      r,
    ),
    t && (t.finalized_ = !1),
    n
  );
}
var og = new ng(),
  sg = og.produce,
  cg = og.setUseStrictIteration.bind(og);
function lg(e) {
  return e;
}
function ug(e, t = `expected a function, instead received ${typeof e}`) {
  if (typeof e != `function`) throw TypeError(t);
}
function dg(e, t = `expected an object, instead received ${typeof e}`) {
  if (typeof e != `object`) throw TypeError(t);
}
function fg(
  e,
  t = `expected all items to be functions, instead received the following types: `,
) {
  if (!e.every((e) => typeof e == `function`)) {
    let n = e
      .map((e) =>
        typeof e == `function` ? `function ${e.name || `unnamed`}()` : typeof e,
      )
      .join(`, `);
    throw TypeError(`${t}[${n}]`);
  }
}
var pg = (e) => (Array.isArray(e) ? e : [e]);
function mg(e) {
  let t = Array.isArray(e[0]) ? e[0] : e;
  return (
    fg(
      t,
      `createSelector expects all input-selectors to be functions, but received the following types: `,
    ),
    t
  );
}
function hg(e, t) {
  let n = [],
    { length: r } = e;
  for (let i = 0; i < r; i++) n.push(e[i].apply(null, t));
  return n;
}
var gg = class {
    constructor(e) {
      this.value = e;
    }
    deref() {
      return this.value;
    }
  },
  _g = typeof WeakRef < `u` ? WeakRef : gg,
  vg = 0,
  yg = 1;
function bg() {
  return { s: vg, v: void 0, o: null, p: null };
}
function xg(e, t = {}) {
  let n = bg(),
    { resultEqualityCheck: r } = t,
    i,
    a = 0;
  function o() {
    let t = n,
      { length: o } = arguments;
    for (let e = 0, n = o; e < n; e++) {
      let n = arguments[e];
      if (typeof n == `function` || (typeof n == `object` && n)) {
        let e = t.o;
        e === null && (t.o = e = new WeakMap());
        let r = e.get(n);
        r === void 0 ? ((t = bg()), e.set(n, t)) : (t = r);
      } else {
        let e = t.p;
        e === null && (t.p = e = new Map());
        let r = e.get(n);
        r === void 0 ? ((t = bg()), e.set(n, t)) : (t = r);
      }
    }
    let s = t,
      c;
    if (t.s === yg) c = t.v;
    else if (((c = e.apply(null, arguments)), a++, r)) {
      let e = i?.deref?.() ?? i;
      (e != null && r(e, c) && ((c = e), a !== 0 && a--),
        (i =
          (typeof c == `object` && c) || typeof c == `function`
            ? new _g(c)
            : c));
    }
    return ((s.s = yg), (s.v = c), c);
  }
  return (
    (o.clearCache = () => {
      ((n = bg()), o.resetResultsCount());
    }),
    (o.resultsCount = () => a),
    (o.resetResultsCount = () => {
      a = 0;
    }),
    o
  );
}
function Sg(e, ...t) {
  let n = typeof e == `function` ? { memoize: e, memoizeOptions: t } : e,
    r = (...e) => {
      let t = 0,
        r = 0,
        i,
        a = {},
        o = e.pop();
      (typeof o == `object` && ((a = o), (o = e.pop())),
        ug(
          o,
          `createSelector expects an output function after the inputs, but received: [${typeof o}]`,
        ));
      let {
          memoize: s,
          memoizeOptions: c = [],
          argsMemoize: l = xg,
          argsMemoizeOptions: u = [],
          devModeChecks: d = {},
        } = { ...n, ...a },
        f = pg(c),
        p = pg(u),
        m = mg(e),
        h = s(
          function () {
            return (t++, o.apply(null, arguments));
          },
          ...f,
        ),
        g = l(
          function () {
            r++;
            let e = hg(m, arguments);
            return ((i = h.apply(null, e)), i);
          },
          ...p,
        );
      return Object.assign(g, {
        resultFunc: o,
        memoizedResultFunc: h,
        dependencies: m,
        dependencyRecomputations: () => r,
        resetDependencyRecomputations: () => {
          r = 0;
        },
        lastResult: () => i,
        recomputations: () => t,
        resetRecomputations: () => {
          t = 0;
        },
        memoize: s,
        argsMemoize: l,
      });
    };
  return (Object.assign(r, { withTypes: () => r }), r);
}
var Cg = Sg(xg),
  wg = Object.assign(
    (e, t = Cg) => {
      dg(
        e,
        `createStructuredSelector expects first argument to be an object where each property is a selector, instead received a ${typeof e}`,
      );
      let n = Object.keys(e);
      return t(
        n.map((t) => e[t]),
        (...e) => e.reduce((e, t, r) => ((e[n[r]] = t), e), {}),
      );
    },
    { withTypes: () => wg },
  );
function Tg(e) {
  return ({ dispatch: t, getState: n }) =>
    (r) =>
    (i) =>
      typeof i == `function` ? i(t, n, e) : r(i);
}
var Eg = Tg(),
  Dg = Tg;
((...e) => {
  let t = Sg(...e),
    n = Object.assign(
      (...e) => {
        let n = t(...e),
          r = (e, ...t) => n(gh(e) ? ig(e) : e, ...t);
        return (Object.assign(r, n), r);
      },
      { withTypes: () => n },
    );
  return n;
})(xg);
var Og =
  typeof window < `u` && window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__
    ? window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__
    : function () {
        if (arguments.length !== 0)
          return typeof arguments[0] == `object`
            ? ch
            : ch.apply(null, arguments);
      };
typeof window < `u` &&
  window.__REDUX_DEVTOOLS_EXTENSION__ &&
  window.__REDUX_DEVTOOLS_EXTENSION__;
var kg = (e) => e && typeof e.match == `function`;
function Ag(e, t) {
  function n(...n) {
    if (t) {
      let r = t(...n);
      if (!r) throw Error(Y_(0));
      return {
        type: e,
        payload: r.payload,
        ...(`meta` in r && { meta: r.meta }),
        ...(`error` in r && { error: r.error }),
      };
    }
    return { type: e, payload: n[0] };
  }
  return (
    (n.toString = () => `${e}`),
    (n.type = e),
    (n.match = (t) => uh(t) && t.type === e),
    n
  );
}
var jg = class e extends Array {
  constructor(...t) {
    (super(...t), Object.setPrototypeOf(this, e.prototype));
  }
  static get [Symbol.species]() {
    return e;
  }
  concat(...e) {
    return super.concat.apply(this, e);
  }
  prepend(...t) {
    return t.length === 1 && Array.isArray(t[0])
      ? new e(...t[0].concat(this))
      : new e(...t.concat(this));
  }
};
function Mg(e) {
  return _h(e) ? sg(e, () => {}) : e;
}
function Ng(e, t, n) {
  return e.has(t) ? e.get(t) : e.set(t, n(t)).get(t);
}
function Pg(e) {
  return typeof e == `boolean`;
}
var Fg = () =>
    function (e) {
      let {
          thunk: t = !0,
          immutableCheck: n = !0,
          serializableCheck: r = !0,
          actionCreatorCheck: i = !0,
        } = e ?? {},
        a = new jg();
      return (t && (Pg(t) ? a.push(Eg) : a.push(Dg(t.extraArgument))), a);
    },
  Ig = `RTK_autoBatch`,
  Lg = () => (e) => ({ payload: e, meta: { [Ig]: !0 } }),
  Rg = (e) => (t) => {
    setTimeout(t, e);
  },
  zg =
    (e = { type: `raf` }) =>
    (t) =>
    (...n) => {
      let r = t(...n),
        i = !0,
        a = !1,
        o = !1,
        s = new Set(),
        c =
          e.type === `tick`
            ? queueMicrotask
            : e.type === `raf`
              ? typeof window < `u` && window.requestAnimationFrame
                ? window.requestAnimationFrame
                : Rg(10)
              : e.type === `callback`
                ? e.queueNotification
                : Rg(e.timeout),
        l = () => {
          ((o = !1), a && ((a = !1), s.forEach((e) => e())));
        };
      return Object.assign({}, r, {
        subscribe(e) {
          let t = r.subscribe(() => i && e());
          return (
            s.add(e),
            () => {
              (t(), s.delete(e));
            }
          );
        },
        dispatch(e) {
          try {
            return (
              (i = !e?.meta?.[Ig]),
              (a = !i),
              a && (o || ((o = !0), c(l))),
              r.dispatch(e)
            );
          } finally {
            i = !0;
          }
        },
      });
    },
  Bg = (e) =>
    function (t) {
      let { autoBatch: n = !0 } = t ?? {},
        r = new jg(e);
      return (n && r.push(zg(typeof n == `object` ? n : void 0)), r);
    };
function Vg(e) {
  let t = Fg(),
    {
      reducer: n = void 0,
      middleware: r,
      devTools: i = !0,
      duplicateMiddlewareCheck: a = !0,
      preloadedState: o = void 0,
      enhancers: s = void 0,
    } = e || {},
    c;
  if (typeof n == `function`) c = n;
  else if (ih(n)) c = sh(n);
  else throw Error(Y_(1));
  let l;
  l = typeof r == `function` ? r(t) : t();
  let u = ch;
  i && (u = Og({ trace: !1, ...(typeof i == `object` && i) }));
  let d = Bg(lh(...l)),
    f = typeof s == `function` ? s(d) : d(),
    p = u(...f);
  return ah(c, o, p);
}
function Hg(e) {
  let t = {},
    n = [],
    r,
    i = {
      addCase(e, n) {
        let r = typeof e == `string` ? e : e.type;
        if (!r) throw Error(Y_(28));
        if (r in t) throw Error(Y_(29));
        return ((t[r] = n), i);
      },
      addAsyncThunk(e, r) {
        return (
          r.pending && (t[e.pending.type] = r.pending),
          r.rejected && (t[e.rejected.type] = r.rejected),
          r.fulfilled && (t[e.fulfilled.type] = r.fulfilled),
          r.settled && n.push({ matcher: e.settled, reducer: r.settled }),
          i
        );
      },
      addMatcher(e, t) {
        return (n.push({ matcher: e, reducer: t }), i);
      },
      addDefaultCase(e) {
        return ((r = e), i);
      },
    };
  return (e(i), [t, n, r]);
}
cg(!1);
function Ug(e) {
  return typeof e == `function`;
}
function Wg(e, t) {
  let [n, r, i] = Hg(t),
    a;
  if (Ug(e)) a = () => Mg(e());
  else {
    let t = Mg(e);
    a = () => t;
  }
  function o(e = a(), t) {
    let o = [
      n[t.type],
      ...r.filter(({ matcher: e }) => e(t)).map(({ reducer: e }) => e),
    ];
    return (
      o.filter((e) => !!e).length === 0 && (o = [i]),
      o.reduce((e, n) => {
        if (n) {
          if (gh(e)) {
            let r = n(e, t);
            return r === void 0 ? e : r;
          }
          if (_h(e)) return sg(e, (e) => n(e, t));
          {
            let r = n(e, t);
            if (r === void 0) {
              if (e === null) return e;
              throw Error(
                `A case reducer on a non-draftable value must not return undefined`,
              );
            }
            return r;
          }
        }
        return e;
      }, e)
    );
  }
  return ((o.getInitialState = a), o);
}
var Gg = (e, t) => (kg(e) ? e.match(t) : e(t));
function Kg(...e) {
  return (t) => e.some((e) => Gg(e, t));
}
var qg = `ModuleSymbhasOwnPr-0123456789ABCDEFGHNRVfgctiUvz_KqYTJkLxpZXIjQW`,
  Jg = (e = 21) => {
    let t = ``,
      n = e;
    for (; n--;) t += qg[(Math.random() * 64) | 0];
    return t;
  },
  Yg = [`name`, `message`, `stack`, `code`],
  Xg = class {
    constructor(e, t) {
      ((this.payload = e), (this.meta = t));
    }
    _type;
  },
  Zg = class {
    constructor(e, t) {
      ((this.payload = e), (this.meta = t));
    }
    _type;
  },
  Qg = (e) => {
    if (typeof e == `object` && e) {
      let t = {};
      for (let n of Yg) typeof e[n] == `string` && (t[n] = e[n]);
      return t;
    }
    return { message: String(e) };
  },
  $g = `External signal was aborted`;
(() => {
  function e(e, t, n) {
    let r = Ag(e + `/fulfilled`, (e, t, n, r) => ({
        payload: e,
        meta: {
          ...(r || {}),
          arg: n,
          requestId: t,
          requestStatus: `fulfilled`,
        },
      })),
      i = Ag(e + `/pending`, (e, t, n) => ({
        payload: void 0,
        meta: { ...(n || {}), arg: t, requestId: e, requestStatus: `pending` },
      })),
      a = Ag(e + `/rejected`, (e, t, r, i, a) => ({
        payload: i,
        error: ((n && n.serializeError) || Qg)(e || `Rejected`),
        meta: {
          ...(a || {}),
          arg: r,
          requestId: t,
          rejectedWithValue: !!i,
          requestStatus: `rejected`,
          aborted: e?.name === `AbortError`,
          condition: e?.name === `ConditionError`,
        },
      }));
    function o(e, { signal: o } = {}) {
      return (s, c, l) => {
        let u = n?.idGenerator ? n.idGenerator(e) : Jg(),
          d = new AbortController(),
          f,
          p;
        function m(e) {
          ((p = e), d.abort());
        }
        o &&
          (o.aborted
            ? m($g)
            : o.addEventListener(`abort`, () => m($g), { once: !0 }));
        let h = (async function () {
          let o;
          try {
            let a = n?.condition?.(e, { getState: c, extra: l });
            if ((t_(a) && (a = await a), a === !1 || d.signal.aborted))
              throw {
                name: `ConditionError`,
                message: `Aborted due to condition callback returning false.`,
              };
            let h = new Promise((e, t) => {
              ((f = () => {
                t({ name: `AbortError`, message: p || `Aborted` });
              }),
                d.signal.addEventListener(`abort`, f));
            });
            (s(
              i(
                u,
                e,
                n?.getPendingMeta?.(
                  { requestId: u, arg: e },
                  { getState: c, extra: l },
                ),
              ),
            ),
              (o = await Promise.race([
                h,
                Promise.resolve(
                  t(e, {
                    dispatch: s,
                    getState: c,
                    extra: l,
                    requestId: u,
                    signal: d.signal,
                    abort: m,
                    rejectWithValue: (e, t) => new Xg(e, t),
                    fulfillWithValue: (e, t) => new Zg(e, t),
                  }),
                ).then((t) => {
                  if (t instanceof Xg) throw t;
                  return t instanceof Zg
                    ? r(t.payload, u, e, t.meta)
                    : r(t, u, e);
                }),
              ])));
          } catch (t) {
            o = t instanceof Xg ? a(null, u, e, t.payload, t.meta) : a(t, u, e);
          } finally {
            f && d.signal.removeEventListener(`abort`, f);
          }
          return (
            (n &&
              !n.dispatchConditionRejection &&
              a.match(o) &&
              o.meta.condition) ||
              s(o),
            o
          );
        })();
        return Object.assign(h, {
          abort: m,
          requestId: u,
          arg: e,
          unwrap() {
            return h.then(e_);
          },
        });
      };
    }
    return Object.assign(o, {
      pending: i,
      rejected: a,
      fulfilled: r,
      settled: Kg(a, r),
      typePrefix: e,
    });
  }
  return ((e.withTypes = () => e), e);
})();
function e_(e) {
  if (e.meta && e.meta.rejectedWithValue) throw e.payload;
  if (e.error) throw e.error;
  return e.payload;
}
function t_(e) {
  return typeof e == `object` && !!e && typeof e.then == `function`;
}
var n_ = Symbol.for(`rtk-slice-createasyncthunk`),
  r_ = ((e) => (
    (e.reducer = `reducer`),
    (e.reducerWithPrepare = `reducerWithPrepare`),
    (e.asyncThunk = `asyncThunk`),
    e
  ))(r_ || {});
function i_(e, t) {
  return `${e}/${t}`;
}
function a_({ creators: e } = {}) {
  let t = e?.asyncThunk?.[n_];
  return function (e) {
    let { name: n, reducerPath: r = n } = e;
    if (!n) throw Error(Y_(11));
    let i =
        (typeof e.reducers == `function` ? e.reducers(c_()) : e.reducers) || {},
      a = Object.keys(i),
      o = {
        sliceCaseReducersByName: {},
        sliceCaseReducersByType: {},
        actionCreators: {},
        sliceMatchers: [],
      },
      s = {
        addCase(e, t) {
          let n = typeof e == `string` ? e : e.type;
          if (!n) throw Error(Y_(12));
          if (n in o.sliceCaseReducersByType) throw Error(Y_(13));
          return ((o.sliceCaseReducersByType[n] = t), s);
        },
        addMatcher(e, t) {
          return (o.sliceMatchers.push({ matcher: e, reducer: t }), s);
        },
        exposeAction(e, t) {
          return ((o.actionCreators[e] = t), s);
        },
        exposeCaseReducer(e, t) {
          return ((o.sliceCaseReducersByName[e] = t), s);
        },
      };
    a.forEach((r) => {
      let a = i[r],
        o = {
          reducerName: r,
          type: i_(n, r),
          createNotation: typeof e.reducers == `function`,
        };
      u_(a) ? f_(o, a, s, t) : l_(o, a, s);
    });
    function c() {
      let [t = {}, n = [], r = void 0] =
          typeof e.extraReducers == `function`
            ? Hg(e.extraReducers)
            : [e.extraReducers],
        i = { ...t, ...o.sliceCaseReducersByType };
      return Wg(e.initialState, (e) => {
        for (let t in i) e.addCase(t, i[t]);
        for (let t of o.sliceMatchers) e.addMatcher(t.matcher, t.reducer);
        for (let t of n) e.addMatcher(t.matcher, t.reducer);
        r && e.addDefaultCase(r);
      });
    }
    let l = (e) => e,
      u = new Map(),
      d = new WeakMap(),
      f;
    function p(e, t) {
      return ((f ||= c()), f(e, t));
    }
    function m() {
      return ((f ||= c()), f.getInitialState());
    }
    function h(t, n = !1) {
      function r(e) {
        let i = e[t];
        return (typeof i > `u` && n && (i = Ng(d, r, m)), i);
      }
      function i(t = l) {
        return Ng(
          Ng(u, n, () => new WeakMap()),
          t,
          () => {
            let r = {};
            for (let [i, a] of Object.entries(e.selectors ?? {}))
              r[i] = o_(a, t, () => Ng(d, t, m), n);
            return r;
          },
        );
      }
      return {
        reducerPath: t,
        getSelectors: i,
        get selectors() {
          return i(r);
        },
        selectSlice: r,
      };
    }
    let g = {
      name: n,
      reducer: p,
      actions: o.actionCreators,
      caseReducers: o.sliceCaseReducersByName,
      getInitialState: m,
      ...h(r),
      injectInto(e, { reducerPath: t, ...n } = {}) {
        let i = t ?? r;
        return (
          e.inject({ reducerPath: i, reducer: p }, n), { ...g, ...h(i, !0) }
        );
      },
    };
    return g;
  };
}
function o_(e, t, n, r) {
  function i(i, ...a) {
    let o = t(i);
    return (typeof o > `u` && r && (o = n()), e(o, ...a));
  }
  return ((i.unwrapped = e), i);
}
var s_ = a_();
function c_() {
  function e(e, t) {
    return { _reducerDefinitionType: `asyncThunk`, payloadCreator: e, ...t };
  }
  return (
    (e.withTypes = () => e),
    {
      reducer(e) {
        return Object.assign(
          {
            [e.name](...t) {
              return e(...t);
            },
          }[e.name],
          { _reducerDefinitionType: `reducer` },
        );
      },
      preparedReducer(e, t) {
        return {
          _reducerDefinitionType: `reducerWithPrepare`,
          prepare: e,
          reducer: t,
        };
      },
      asyncThunk: e,
    }
  );
}
function l_({ type: e, reducerName: t, createNotation: n }, r, i) {
  let a, o;
  if (`reducer` in r) {
    if (n && !d_(r)) throw Error(Y_(17));
    ((a = r.reducer), (o = r.prepare));
  } else a = r;
  i.addCase(e, a)
    .exposeCaseReducer(t, a)
    .exposeAction(t, o ? Ag(e, o) : Ag(e));
}
function u_(e) {
  return e._reducerDefinitionType === `asyncThunk`;
}
function d_(e) {
  return e._reducerDefinitionType === `reducerWithPrepare`;
}
function f_({ type: e, reducerName: t }, n, r, i) {
  if (!i) throw Error(Y_(18));
  let {
      payloadCreator: a,
      fulfilled: o,
      pending: s,
      rejected: c,
      settled: l,
      options: u,
    } = n,
    d = i(e, a, u);
  (r.exposeAction(t, d),
    o && r.addCase(d.fulfilled, o),
    s && r.addCase(d.pending, s),
    c && r.addCase(d.rejected, c),
    l && r.addMatcher(d.settled, l),
    r.exposeCaseReducer(t, {
      fulfilled: o || p_,
      pending: s || p_,
      rejected: c || p_,
      settled: l || p_,
    }));
}
function p_() {}
var m_ = `task`,
  h_ = `listener`,
  g_ = `completed`,
  __ = `cancelled`,
  v_ = `task-${__}`,
  y_ = `task-${g_}`,
  b_ = `${h_}-${__}`,
  x_ = `${h_}-${g_}`,
  S_ = class {
    constructor(e) {
      ((this.code = e), (this.message = `${m_} ${__} (reason: ${e})`));
    }
    name = `TaskAbortError`;
    message;
  },
  C_ = (e, t) => {
    if (typeof e != `function`) throw TypeError(Y_(32));
  },
  w_ = () => {},
  T_ = (e, t = w_) => (e.catch(t), e),
  E_ = (e, t) => (
    e.addEventListener(`abort`, t, { once: !0 }),
    () => e.removeEventListener(`abort`, t)
  ),
  D_ = (e, t) => {
    let n = e.signal;
    n.aborted ||
      (`reason` in n ||
        Object.defineProperty(n, "reason", {
          enumerable: !0,
          value: t,
          configurable: !0,
          writable: !0,
        }),
      e.abort(t));
  },
  O_ = (e) => {
    if (e.aborted) {
      let { reason: t } = e;
      throw new S_(t);
    }
  };
function k_(e, t) {
  let n = w_;
  return new Promise((r, i) => {
    let a = () => i(new S_(e.reason));
    e.aborted ? a() : ((n = E_(e, a)), t.finally(() => n()).then(r, i));
  }).finally(() => {
    n = w_;
  });
}
var A_ = async (e, t) => {
    try {
      return (await Promise.resolve(), { status: `ok`, value: await e() });
    } catch (e) {
      return { status: e instanceof S_ ? `cancelled` : `rejected`, error: e };
    } finally {
      t?.();
    }
  },
  j_ = (e) => (t) => T_(k_(e, t).then((t) => (O_(e), t))),
  M_ = (e) => {
    let t = j_(e);
    return (e) => t(new Promise((t) => setTimeout(t, e)));
  },
  { assign: N_ } = Object,
  P_ = {},
  F_ = `listenerMiddleware`,
  I_ = (e, t) => {
    let n = (t) => E_(e, () => D_(t, e.reason));
    return (r, i) => {
      C_(r, `taskExecutor`);
      let a = new AbortController();
      n(a);
      let o = A_(
        async () => {
          (O_(e), O_(a.signal));
          let t = await r({
            pause: j_(a.signal),
            delay: M_(a.signal),
            signal: a.signal,
          });
          return (O_(a.signal), t);
        },
        () => D_(a, y_),
      );
      return (
        i?.autoJoin && t.push(o.catch(w_)),
        {
          result: j_(e)(o),
          cancel() {
            D_(a, v_);
          },
        }
      );
    };
  },
  L_ = (e, t) => {
    let n = async (n, r) => {
      O_(t);
      let i = () => {},
        a = [
          new Promise((t, r) => {
            let a = e({
              predicate: n,
              effect: (e, n) => {
                (n.unsubscribe(), t([e, n.getState(), n.getOriginalState()]));
              },
            });
            i = () => {
              (a(), r());
            };
          }),
        ];
      r != null && a.push(new Promise((e) => setTimeout(e, r, null)));
      try {
        let e = await k_(t, Promise.race(a));
        return (O_(t), e);
      } finally {
        i();
      }
    };
    return (e, t) => T_(n(e, t));
  },
  R_ = (e) => {
    let { type: t, actionCreator: n, matcher: r, predicate: i, effect: a } = e;
    if (t) i = Ag(t).match;
    else if (n) ((t = n.type), (i = n.match));
    else if (r) i = r;
    else if (!i) throw Error(Y_(21));
    return (C_(a, `options.listener`), { predicate: i, type: t, effect: a });
  },
  z_ = N_(
    (e) => {
      let { type: t, predicate: n, effect: r } = R_(e);
      return {
        id: Jg(),
        effect: r,
        type: t,
        predicate: n,
        pending: new Set(),
        unsubscribe: () => {
          throw Error(Y_(22));
        },
      };
    },
    { withTypes: () => z_ },
  ),
  B_ = (e, t) => {
    let { type: n, effect: r, predicate: i } = R_(t);
    return Array.from(e.values()).find(
      (e) =>
        (typeof n == `string` ? e.type === n : e.predicate === i) &&
        e.effect === r,
    );
  },
  V_ = (e) => {
    e.pending.forEach((e) => {
      D_(e, b_);
    });
  },
  H_ = (e, t) => () => {
    for (let e of t.keys()) V_(e);
    e.clear();
  },
  U_ = (e, t, n) => {
    try {
      e(t, n);
    } catch (e) {
      setTimeout(() => {
        throw e;
      }, 0);
    }
  },
  W_ = N_(Ag(`${F_}/add`), { withTypes: () => W_ }),
  G_ = Ag(`${F_}/removeAll`),
  K_ = N_(Ag(`${F_}/remove`), { withTypes: () => K_ }),
  q_ = (...e) => {
    console.error(`${F_}/error`, ...e);
  },
  J_ = (e = {}) => {
    let t = new Map(),
      n = new Map(),
      r = (e) => {
        let t = n.get(e) ?? 0;
        n.set(e, t + 1);
      },
      i = (e) => {
        let t = n.get(e) ?? 1;
        t === 1 ? n.delete(e) : n.set(e, t - 1);
      },
      { extra: a, onError: o = q_ } = e;
    C_(o, `onError`);
    let s = (e) => (
        (e.unsubscribe = () => t.delete(e.id)),
        t.set(e.id, e),
        (t) => {
          (e.unsubscribe(), t?.cancelActive && V_(e));
        }
      ),
      c = (e) => {
        let n = B_(t, e) ?? z_(e);
        return s(n);
      };
    N_(c, { withTypes: () => c });
    let l = (e) => {
      let n = B_(t, e);
      return (n && (n.unsubscribe(), e.cancelActive && V_(n)), !!n);
    };
    N_(l, { withTypes: () => l });
    let u = async (e, n, s, l) => {
        let u = new AbortController(),
          d = L_(c, u.signal),
          f = [];
        try {
          (e.pending.add(u),
            r(e),
            await Promise.resolve(
              e.effect(
                n,
                N_({}, s, {
                  getOriginalState: l,
                  condition: (e, t) => d(e, t).then(Boolean),
                  take: d,
                  delay: M_(u.signal),
                  pause: j_(u.signal),
                  extra: a,
                  signal: u.signal,
                  fork: I_(u.signal, f),
                  unsubscribe: e.unsubscribe,
                  subscribe: () => {
                    t.set(e.id, e);
                  },
                  cancelActiveListeners: () => {
                    e.pending.forEach((e, t, n) => {
                      e !== u && (D_(e, b_), n.delete(e));
                    });
                  },
                  cancel: () => {
                    (D_(u, b_), e.pending.delete(u));
                  },
                  throwIfCancelled: () => {
                    O_(u.signal);
                  },
                }),
              ),
            ));
        } catch (e) {
          e instanceof S_ || U_(o, e, { raisedBy: `effect` });
        } finally {
          (await Promise.all(f), D_(u, x_), i(e), e.pending.delete(u));
        }
      },
      d = H_(t, n);
    return {
      middleware: (e) => (n) => (r) => {
        if (!uh(r)) return n(r);
        if (W_.match(r)) return c(r.payload);
        if (G_.match(r)) {
          d();
          return;
        }
        if (K_.match(r)) return l(r.payload);
        let i = e.getState(),
          a = () => {
            if (i === P_) throw Error(Y_(23));
            return i;
          },
          s;
        try {
          if (((s = n(r)), t.size > 0)) {
            let n = e.getState(),
              s = Array.from(t.values());
            for (let t of s) {
              let s = !1;
              try {
                s = t.predicate(r, n, i);
              } catch (e) {
                ((s = !1), U_(o, e, { raisedBy: `predicate` }));
              }
              s && u(t, r, e, a);
            }
          }
        } finally {
          i = P_;
        }
        return s;
      },
      startListening: c,
      stopListening: l,
      clearListeners: d,
    };
  };
function Y_(e) {
  return `Minified Redux Toolkit error #${e}; visit https://redux-toolkit.js.org/Errors?code=${e} for the full message or use the non-minified dev environment for full errors. `;
}
var X_ = s_({
    name: `chartLayout`,
    initialState: {
      layoutType: `horizontal`,
      width: 0,
      height: 0,
      margin: { top: 5, right: 5, bottom: 5, left: 5 },
      scale: 1,
    },
    reducers: {
      setLayout(e, t) {
        e.layoutType = t.payload;
      },
      setChartSize(e, t) {
        ((e.width = t.payload.width), (e.height = t.payload.height));
      },
      setMargin(e, t) {
        ((e.margin.top = t.payload.top ?? 0),
          (e.margin.right = t.payload.right ?? 0),
          (e.margin.bottom = t.payload.bottom ?? 0),
          (e.margin.left = t.payload.left ?? 0));
      },
      setScale(e, t) {
        e.scale = t.payload;
      },
    },
  }),
  { setMargin: Z_, setLayout: Q_, setChartSize: $_, setScale: ev } = X_.actions,
  tv = X_.reducer;
function nv(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function rv(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? nv(Object(n), !0).forEach(function (t) {
          iv(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : nv(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function iv(e, t, n) {
  return (
    (t = av(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function av(e) {
  var t = ov(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function ov(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
var sv = Math.PI / 180,
  cv = (e) => (e * Math.PI) / 180,
  lv = (e) => (e * 180) / Math.PI,
  uv = (e, t, n, r) => ({
    x: e + Math.cos(-sv * r) * n,
    y: t + Math.sin(-sv * r) * n,
  }),
  dv = function (e, t) {
    var n =
      arguments.length > 2 && arguments[2] !== void 0
        ? arguments[2]
        : {
            top: 0,
            right: 0,
            bottom: 0,
            left: 0,
            width: 0,
            height: 0,
            brushBottom: 0,
          };
    return (
      Math.min(
        Math.abs(e - (n.left || 0) - (n.right || 0)),
        Math.abs(t - (n.top || 0) - (n.bottom || 0)),
      ) / 2
    );
  },
  fv = (e, t) => {
    var { x: n, y: r } = e,
      { x: i, y: a } = t;
    return Math.sqrt((n - i) ** 2 + (r - a) ** 2);
  },
  pv = (e, t) => {
    var { x: n, y: r } = e,
      { cx: i, cy: a } = t,
      o = fv({ x: n, y: r }, { x: i, y: a });
    if (o <= 0) return { radius: o, angle: 0 };
    var s = (n - i) / o,
      c = Math.acos(s);
    return (
      r > a && (c = 2 * Math.PI - c),
      { radius: o, angle: lv(c), angleInRadian: c }
    );
  },
  mv = (e) => {
    var { startAngle: t, endAngle: n } = e,
      r = Math.floor(t / 360),
      i = Math.floor(n / 360),
      a = Math.min(r, i);
    return { startAngle: t - a * 360, endAngle: n - a * 360 };
  },
  hv = (e, t) => {
    var { startAngle: n, endAngle: r } = t,
      i = Math.floor(n / 360),
      a = Math.floor(r / 360);
    return e + Math.min(i, a) * 360;
  },
  gv = (e, t) => {
    var { x: n, y: r } = e,
      { radius: i, angle: a } = pv({ x: n, y: r }, t),
      { innerRadius: o, outerRadius: s } = t;
    if (i < o || i > s || i === 0) return null;
    var { startAngle: c, endAngle: l } = mv(t),
      u = a,
      d;
    if (c <= l) {
      for (; u > l;) u -= 360;
      for (; u < c;) u += 360;
      d = u >= c && u <= l;
    } else {
      for (; u > c;) u -= 360;
      for (; u < l;) u += 360;
      d = u >= l && u <= c;
    }
    return d ? rv(rv({}, t), {}, { radius: i, angle: hv(u, t) }) : null;
  },
  _v = (e) =>
    !(0, B.isValidElement)(e) &&
    typeof e != `function` &&
    typeof e != `boolean` &&
    e != null
      ? e.className
      : ``;
function vv(e, t, n) {
  return Array.isArray(e) && e && t + n !== 0 ? e.slice(t, n + 1) : e;
}
function yv(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function bv(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? yv(Object(n), !0).forEach(function (t) {
          xv(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : yv(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function xv(e, t, n) {
  return (
    (t = Sv(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function Sv(e) {
  var t = Cv(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function Cv(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function wv(e, t, n) {
  return wp(e) || wp(t)
    ? n
    : _p(t)
      ? (0, pp.default)(e, t, n)
      : typeof t == `function`
        ? t(e)
        : n;
}
var Tv = (e, t, n, r, i) => {
    var a = -1,
      o = t?.length ?? 0;
    if (o <= 1 || e == null) return 0;
    if (
      r === `angleAxis` &&
      i != null &&
      Math.abs(Math.abs(i[1] - i[0]) - 360) <= 1e-6
    )
      for (var s = 0; s < o; s++) {
        var c = s > 0 ? n[s - 1].coordinate : n[o - 1].coordinate,
          l = n[s].coordinate,
          u = s >= o - 1 ? n[0].coordinate : n[s + 1].coordinate,
          d = void 0;
        if (mp(l - c) !== mp(u - l)) {
          var f = [];
          if (mp(u - l) === mp(i[1] - i[0])) {
            d = u;
            var p = l + i[1] - i[0];
            ((f[0] = Math.min(p, (p + c) / 2)),
              (f[1] = Math.max(p, (p + c) / 2)));
          } else {
            d = c;
            var m = u + i[1] - i[0];
            ((f[0] = Math.min(l, (m + l) / 2)),
              (f[1] = Math.max(l, (m + l) / 2)));
          }
          var h = [Math.min(l, (d + l) / 2), Math.max(l, (d + l) / 2)];
          if ((e > h[0] && e <= h[1]) || (e >= f[0] && e <= f[1])) {
            ({ index: a } = n[s]);
            break;
          }
        } else {
          var g = Math.min(c, u),
            _ = Math.max(c, u);
          if (e > (g + l) / 2 && e <= (_ + l) / 2) {
            ({ index: a } = n[s]);
            break;
          }
        }
      }
    else if (t) {
      for (var v = 0; v < o; v++)
        if (
          (v === 0 && e <= (t[v].coordinate + t[v + 1].coordinate) / 2) ||
          (v > 0 &&
            v < o - 1 &&
            e > (t[v].coordinate + t[v - 1].coordinate) / 2 &&
            e <= (t[v].coordinate + t[v + 1].coordinate) / 2) ||
          (v === o - 1 && e > (t[v].coordinate + t[v - 1].coordinate) / 2)
        ) {
          ({ index: a } = t[v]);
          break;
        }
    }
    return a;
  },
  Ev = (e, t, n) => {
    if (t && n) {
      var { width: r, height: i } = n,
        { align: a, verticalAlign: o, layout: s } = t;
      if (
        (s === `vertical` || (s === `horizontal` && o === `middle`)) &&
        a !== `center` &&
        q(e[a])
      )
        return bv(bv({}, e), {}, { [a]: e[a] + (r || 0) });
      if (
        (s === `horizontal` || (s === `vertical` && a === `center`)) &&
        o !== `middle` &&
        q(e[o])
      )
        return bv(bv({}, e), {}, { [o]: e[o] + (i || 0) });
    }
    return e;
  },
  Dv = (e, t) =>
    (e === `horizontal` && t === `xAxis`) ||
    (e === `vertical` && t === `yAxis`) ||
    (e === `centric` && t === `angleAxis`) ||
    (e === `radial` && t === `radiusAxis`),
  Ov = (e, t, n, r) => {
    if (r) return e.map((e) => e.coordinate);
    var i,
      a,
      o = e.map(
        (e) => (
          e.coordinate === t && (i = !0),
          e.coordinate === n && (a = !0),
          e.coordinate
        ),
      );
    return (i || o.push(t), a || o.push(n), o);
  },
  kv = (e, t, n) => {
    if (!e) return null;
    var {
      duplicateDomain: r,
      type: i,
      range: a,
      scale: o,
      realScaleType: s,
      isCategorical: c,
      categoricalDomain: l,
      tickCount: u,
      ticks: d,
      niceTicks: f,
      axisType: p,
    } = e;
    if (!o) return null;
    var m = s === `scaleBand` && o.bandwidth ? o.bandwidth() / 2 : 2,
      h = (t || n) && i === `category` && o.bandwidth ? o.bandwidth() / m : 0;
    return (
      (h =
        p === `angleAxis` && a && a.length >= 2 ? mp(a[0] - a[1]) * 2 * h : h),
      t && (d || f)
        ? (d || f || [])
            .map((e, t) => ({
              coordinate: o(r ? r.indexOf(e) : e) + h,
              value: e,
              offset: h,
              index: t,
            }))
            .filter((e) => !hp(e.coordinate))
        : c && l
          ? l.map((e, t) => ({
              coordinate: o(e) + h,
              value: e,
              index: t,
              offset: h,
            }))
          : o.ticks && !n && u != null
            ? o
                .ticks(u)
                .map((e, t) => ({
                  coordinate: o(e) + h,
                  value: e,
                  offset: h,
                  index: t,
                }))
            : o
                .domain()
                .map((e, t) => ({
                  coordinate: o(e) + h,
                  value: r ? r[e] : e,
                  index: t,
                  offset: h,
                }))
    );
  },
  Av = 1e-4,
  jv = (e) => {
    var t = e.domain();
    if (!(!t || t.length <= 2)) {
      var n = t.length,
        r = e.range(),
        i = Math.min(r[0], r[1]) - Av,
        a = Math.max(r[0], r[1]) + Av,
        o = e(t[0]),
        s = e(t[n - 1]);
      (o < i || o > a || s < i || s > a) && e.domain([t[0], t[n - 1]]);
    }
  },
  Mv = (e, t) => {
    if (!t || t.length !== 2 || !q(t[0]) || !q(t[1])) return e;
    var n = Math.min(t[0], t[1]),
      r = Math.max(t[0], t[1]),
      i = [e[0], e[1]];
    return (
      (!q(e[0]) || e[0] < n) && (i[0] = n),
      (!q(e[1]) || e[1] > r) && (i[1] = r),
      i[0] > r && (i[0] = r),
      i[1] < n && (i[1] = n),
      i
    );
  },
  Nv = {
    sign: (e) => {
      var t = e.length;
      if (!(t <= 0))
        for (var n = 0, r = e[0].length; n < r; ++n)
          for (var i = 0, a = 0, o = 0; o < t; ++o) {
            var s = hp(e[o][n][1]) ? e[o][n][0] : e[o][n][1];
            s >= 0
              ? ((e[o][n][0] = i), (e[o][n][1] = i + s), (i = e[o][n][1]))
              : ((e[o][n][0] = a), (e[o][n][1] = a + s), (a = e[o][n][1]));
          }
    },
    expand: ip,
    none: $f,
    silhouette: ap,
    wiggle: op,
    positive: (e) => {
      var t = e.length;
      if (!(t <= 0))
        for (var n = 0, r = e[0].length; n < r; ++n)
          for (var i = 0, a = 0; a < t; ++a) {
            var o = hp(e[a][n][1]) ? e[a][n][0] : e[a][n][1];
            o >= 0
              ? ((e[a][n][0] = i), (e[a][n][1] = i + o), (i = e[a][n][1]))
              : ((e[a][n][0] = 0), (e[a][n][1] = 0));
          }
    },
  },
  Pv = (e, t, n) => {
    var r = Nv[n];
    return rp()
      .keys(t)
      .value((e, t) => +wv(e, t, 0))
      .order(ep)
      .offset(r)(e);
  };
function Fv(e) {
  return e == null ? void 0 : String(e);
}
var Iv = (e) => {
    var { axis: t, ticks: n, offset: r, bandSize: i, entry: a, index: o } = e;
    if (t.type === `category`) return n[o] ? n[o].coordinate + r : null;
    var s = wv(a, t.dataKey, t.scale.domain()[o]);
    return wp(s) ? null : t.scale(s) - i / 2 + r;
  },
  Lv = (e) => {
    var { numericAxis: t } = e,
      n = t.scale.domain();
    if (t.type === `number`) {
      var r = Math.min(n[0], n[1]),
        i = Math.max(n[0], n[1]);
      return r <= 0 && i >= 0 ? 0 : i < 0 ? i : r;
    }
    return n[0];
  },
  Rv = (e) => {
    var t = e.flat(2).filter(q);
    return [Math.min(...t), Math.max(...t)];
  },
  zv = (e) => [e[0] === 1 / 0 ? 0 : e[0], e[1] === -1 / 0 ? 0 : e[1]],
  Bv = (e, t, n) => {
    if (e != null)
      return zv(
        Object.keys(e).reduce(
          (r, i) => {
            var { stackedData: a } = e[i],
              o = a.reduce(
                (e, r) => {
                  var i = Rv(vv(r, t, n));
                  return [Math.min(e[0], i[0]), Math.max(e[1], i[1])];
                },
                [1 / 0, -1 / 0],
              );
            return [Math.min(o[0], r[0]), Math.max(o[1], r[1])];
          },
          [1 / 0, -1 / 0],
        ),
      );
  },
  Vv = /^dataMin[\s]*-[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,
  Hv = /^dataMax[\s]*\+[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,
  Uv = (e, t, n) => {
    if (e && e.scale && e.scale.bandwidth) {
      var r = e.scale.bandwidth();
      if (!n || r > 0) return r;
    }
    if (e && t && t.length >= 2) {
      for (
        var i = (0, Jm.default)(t, (e) => e.coordinate),
          a = 1 / 0,
          o = 1,
          s = i.length;
        o < s;
        o++
      ) {
        var c = i[o],
          l = i[o - 1];
        a = Math.min((c.coordinate || 0) - (l.coordinate || 0), a);
      }
      return a === 1 / 0 ? 0 : a;
    }
    return n ? void 0 : 0;
  };
function Wv(e) {
  var {
    tooltipEntrySettings: t,
    dataKey: n,
    payload: r,
    value: i,
    name: a,
  } = e;
  return bv(bv({}, t), {}, { dataKey: n, payload: r, value: i, name: a });
}
function Gv(e, t) {
  if (e) return String(e);
  if (typeof t == `string`) return t;
}
function Kv(e, t, n, r, i) {
  return n === `horizontal` || n === `vertical`
    ? e >= i.left &&
      e <= i.left + i.width &&
      t >= i.top &&
      t <= i.top + i.height
      ? { x: e, y: t }
      : null
    : r
      ? gv({ x: e, y: t }, r)
      : null;
}
var qv = (e, t, n, r) => {
    var i = t.find((e) => e && e.index === n);
    if (i) {
      if (e === `horizontal`) return { x: i.coordinate, y: r.y };
      if (e === `vertical`) return { x: r.x, y: i.coordinate };
      if (e === `centric`) {
        var a = i.coordinate,
          { radius: o } = r;
        return bv(
          bv(bv({}, r), uv(r.cx, r.cy, o, a)),
          {},
          { angle: a, radius: o },
        );
      }
      var s = i.coordinate,
        { angle: c } = r;
      return bv(
        bv(bv({}, r), uv(r.cx, r.cy, s, c)),
        {},
        { angle: c, radius: s },
      );
    }
    return { x: 0, y: 0 };
  },
  Jv = (e, t) =>
    t === `horizontal`
      ? e.x
      : t === `vertical`
        ? e.y
        : t === `centric`
          ? e.angle
          : e.radius,
  Yv = (e) => e.layout.width,
  Xv = (e) => e.layout.height,
  Zv = (e) => e.layout.scale,
  Qv = (e) => e.layout.margin,
  $v = Y(
    (e) => e.cartesianAxis.xAxis,
    (e) => Object.values(e),
  ),
  ey = Y(
    (e) => e.cartesianAxis.yAxis,
    (e) => Object.values(e),
  ),
  ty = `data-recharts-item-index`,
  ny = `data-recharts-item-data-key`;
function ry(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function iy(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? ry(Object(n), !0).forEach(function (t) {
          ay(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : ry(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function ay(e, t, n) {
  return (
    (t = oy(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function oy(e) {
  var t = sy(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function sy(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
var cy = (e) => e.brush.height;
function ly(e) {
  return ey(e).reduce(
    (e, t) =>
      t.orientation === `left` && !t.mirror && !t.hide
        ? e + (typeof t.width == `number` ? t.width : 60)
        : e,
    0,
  );
}
function uy(e) {
  return ey(e).reduce(
    (e, t) =>
      t.orientation === `right` && !t.mirror && !t.hide
        ? e + (typeof t.width == `number` ? t.width : 60)
        : e,
    0,
  );
}
function dy(e) {
  return $v(e).reduce(
    (e, t) =>
      t.orientation === `top` && !t.mirror && !t.hide ? e + t.height : e,
    0,
  );
}
function fy(e) {
  return $v(e).reduce(
    (e, t) =>
      t.orientation === `bottom` && !t.mirror && !t.hide ? e + t.height : e,
    0,
  );
}
var py = Y(
    [Yv, Xv, Qv, cy, ly, uy, dy, fy, Ym, Xm],
    (e, t, n, r, i, a, o, s, c, l) => {
      var u = { left: (n.left || 0) + i, right: (n.right || 0) + a },
        d = iy(
          iy({}, { top: (n.top || 0) + o, bottom: (n.bottom || 0) + s }),
          u,
        ),
        f = d.bottom;
      ((d.bottom += r), (d = Ev(d, c, l)));
      var p = e - d.left - d.right,
        m = t - d.top - d.bottom;
      return iy(
        iy({ brushBottom: f }, d),
        {},
        { width: Math.max(p, 0), height: Math.max(m, 0) },
      );
    },
  ),
  my = Y(py, (e) => ({
    x: e.left,
    y: e.top,
    width: e.width,
    height: e.height,
  })),
  hy = Y(Yv, Xv, (e, t) => ({ x: 0, y: 0, width: e, height: t })),
  gy = (0, B.createContext)(null),
  _y = () => (0, B.useContext)(gy) != null,
  vy = (e) => e.brush,
  yy = Y([vy, py, Qv], (e, t, n) => ({
    height: e.height,
    x: q(e.x) ? e.x : t.left,
    y: q(e.y) ? e.y : t.top + t.height + t.brushBottom - (n?.bottom || 0),
    width: q(e.width) ? e.width : t.width,
  })),
  by = n((e) => {
    Object.defineProperty(e, Symbol.toStringTag, { value: `Module` });
    function t(e, t, { signal: n, edges: r } = {}) {
      let i,
        a = null,
        o = r != null && r.includes(`leading`),
        s = r == null || r.includes(`trailing`),
        c = () => {
          a !== null && (e.apply(i, a), (i = void 0), (a = null));
        },
        l = () => {
          (s && c(), p());
        },
        u = null,
        d = () => {
          (u != null && clearTimeout(u),
            (u = setTimeout(() => {
              ((u = null), l());
            }, t)));
        },
        f = () => {
          u !== null && (clearTimeout(u), (u = null));
        },
        p = () => {
          (f(), (i = void 0), (a = null));
        },
        m = () => {
          c();
        },
        h = function (...e) {
          if (n?.aborted) return;
          ((i = this), (a = e));
          let t = u == null;
          (d(), o && t && c());
        };
      return (
        (h.schedule = d),
        (h.cancel = p),
        (h.flush = m),
        n?.addEventListener(`abort`, p, { once: !0 }),
        h
      );
    }
    e.debounce = t;
  }),
  xy = n((e) => {
    Object.defineProperty(e, Symbol.toStringTag, { value: `Module` });
    var t = by();
    function n(e, n = 0, r = {}) {
      typeof r != `object` && (r = {});
      let { leading: i = !1, trailing: a = !0, maxWait: o } = r,
        s = [, ,];
      (i && (s[0] = `leading`), a && (s[1] = `trailing`));
      let c,
        l = null,
        u = t.debounce(
          function (...t) {
            ((c = e.apply(this, t)), (l = null));
          },
          n,
          { edges: s },
        ),
        d = function (...t) {
          return o != null &&
            (l === null && (l = Date.now()), Date.now() - l >= o)
            ? ((c = e.apply(this, t)),
              (l = Date.now()),
              u.cancel(),
              u.schedule(),
              c)
            : (u.apply(this, t), c);
        };
      return ((d.cancel = u.cancel), (d.flush = () => (u.flush(), c)), d);
    }
    e.debounce = n;
  }),
  Sy = n((e) => {
    Object.defineProperty(e, Symbol.toStringTag, { value: `Module` });
    var t = xy();
    function n(e, n = 0, r = {}) {
      let { leading: i = !0, trailing: a = !0 } = r;
      return t.debounce(e, n, { leading: i, maxWait: n, trailing: a });
    }
    e.throttle = n;
  }),
  Cy = e(
    n((e, t) => {
      t.exports = Sy().throttle;
    })(),
  ),
  wy = (e, t, n) => {
    var { width: r = `100%`, height: i = `100%`, aspect: a, maxHeight: o } = n,
      s = gp(r) ? e : Number(r),
      c = gp(i) ? t : Number(i);
    return (
      a && a > 0 && (s ? (c = s / a) : c && (s = c * a), o && c > o && (c = o)),
      { calculatedWidth: s, calculatedHeight: c }
    );
  },
  Ty = { width: 0, height: 0, overflow: `visible` },
  Ey = { width: 0, overflowX: `visible` },
  Dy = { height: 0, overflowY: `visible` },
  Oy = {},
  ky = (e) => {
    var { width: t, height: n } = e,
      r = gp(t),
      i = gp(n);
    return r && i ? Ty : r ? Ey : i ? Dy : Oy;
  };
function Ay(e) {
  var { width: t, height: n, aspect: r } = e,
    i = t,
    a = n;
  return (
    i === void 0 && a === void 0
      ? ((i = `100%`), (a = `100%`))
      : i === void 0
        ? (i = r && r > 0 ? void 0 : `100%`)
        : a === void 0 && (a = r && r > 0 ? void 0 : `100%`),
    { width: i, height: a }
  );
}
function jy(e) {
  return Number.isFinite(e);
}
function My(e) {
  return typeof e == `number` && e > 0 && Number.isFinite(e);
}
function Ny() {
  return (
    (Ny = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    Ny.apply(null, arguments)
  );
}
function Py(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function Fy(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? Py(Object(n), !0).forEach(function (t) {
          Iy(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : Py(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function Iy(e, t, n) {
  return (
    (t = Ly(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function Ly(e) {
  var t = Ry(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function Ry(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
var zy = (0, B.createContext)({ width: -1, height: -1 });
function By(e) {
  var { children: t, width: n, height: r } = e,
    i = (0, B.useMemo)(() => ({ width: n, height: r }), [n, r]);
  return n <= 0 || r <= 0
    ? null
    : B.createElement(zy.Provider, { value: i }, t);
}
var Vy = () => (0, B.useContext)(zy),
  Hy = (0, B.forwardRef)((e, t) => {
    var {
        aspect: n,
        initialDimension: r = { width: -1, height: -1 },
        width: i,
        height: a,
        minWidth: o = 0,
        minHeight: s,
        maxHeight: c,
        children: l,
        debounce: u = 0,
        id: d,
        className: f,
        onResize: p,
        style: m = {},
      } = e,
      h = (0, B.useRef)(null),
      g = (0, B.useRef)();
    ((g.current = p), (0, B.useImperativeHandle)(t, () => h.current));
    var [_, v] = (0, B.useState)({
        containerWidth: r.width,
        containerHeight: r.height,
      }),
      y = (0, B.useCallback)((e, t) => {
        v((n) => {
          var r = Math.round(e),
            i = Math.round(t);
          return n.containerWidth === r && n.containerHeight === i
            ? n
            : { containerWidth: r, containerHeight: i };
        });
      }, []);
    (0, B.useEffect)(() => {
      var e = (e) => {
        var t,
          { width: n, height: r } = e[0].contentRect;
        (y(n, r), (t = g.current) == null || t.call(g, n, r));
      };
      u > 0 && (e = (0, Cy.default)(e, u, { trailing: !0, leading: !1 }));
      var t = new ResizeObserver(e),
        { width: n, height: r } = h.current.getBoundingClientRect();
      return (
        y(n, r),
        t.observe(h.current),
        () => {
          t.disconnect();
        }
      );
    }, [y, u]);
    var { containerWidth: b, containerHeight: x } = _,
      { calculatedWidth: S, calculatedHeight: C } = wy(b, x, {
        width: i,
        height: a,
        aspect: n,
        maxHeight: c,
      });
    return B.createElement(
      `div`,
      {
        id: d ? `${d}` : void 0,
        className: G(`recharts-responsive-container`, f),
        style: Fy(
          Fy({}, m),
          {},
          { width: i, height: a, minWidth: o, minHeight: s, maxHeight: c },
        ),
        ref: h,
      },
      B.createElement(
        `div`,
        { style: ky({ width: i, height: a }) },
        B.createElement(By, { width: S, height: C }, l),
      ),
    );
  }),
  Uy = (0, B.forwardRef)((e, t) => {
    var n = Vy();
    if (My(n.width) && My(n.height)) return e.children;
    var { width: r, height: i } = Ay({
        width: e.width,
        height: e.height,
        aspect: e.aspect,
      }),
      { calculatedWidth: a, calculatedHeight: o } = wy(void 0, void 0, {
        width: r,
        height: i,
        aspect: e.aspect,
        maxHeight: e.maxHeight,
      });
    return q(a) && q(o)
      ? B.createElement(By, { width: a, height: o }, e.children)
      : B.createElement(Hy, Ny({}, e, { width: r, height: i, ref: t }));
  }),
  Wy = () => {
    var e = _y(),
      t = J(my),
      n = J(yy),
      r = J(vy)?.padding;
    return !e || !n || !r
      ? t
      : {
          width: n.width - r.left - r.right,
          height: n.height - r.top - r.bottom,
          x: r.left,
          y: r.top,
        };
  },
  Gy = {
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    width: 0,
    height: 0,
    brushBottom: 0,
  },
  Ky = () => J(py) ?? Gy,
  qy = () => J(Yv),
  Jy = () => J(Xv),
  Yy = () => J((e) => e.layout.margin),
  X = (e) => e.layout.layoutType,
  Xy = () => J(X),
  Zy = (e) => {
    var t = Cm(),
      n = _y(),
      { width: r, height: i } = e,
      a = Vy(),
      o = r,
      s = i;
    return (
      a && ((o = a.width > 0 ? a.width : r), (s = a.height > 0 ? a.height : i)),
      (0, B.useEffect)(() => {
        !n && My(o) && My(s) && t($_({ width: o, height: s }));
      }, [t, n, o, s]),
      null
    );
  },
  Qy = s_({
    name: `legend`,
    initialState: {
      settings: {
        layout: `horizontal`,
        align: `center`,
        verticalAlign: `middle`,
        itemSorter: `value`,
      },
      size: { width: 0, height: 0 },
      payload: [],
    },
    reducers: {
      setLegendSize(e, t) {
        ((e.size.width = t.payload.width), (e.size.height = t.payload.height));
      },
      setLegendSettings(e, t) {
        ((e.settings.align = t.payload.align),
          (e.settings.layout = t.payload.layout),
          (e.settings.verticalAlign = t.payload.verticalAlign),
          (e.settings.itemSorter = t.payload.itemSorter));
      },
      addLegendPayload: {
        reducer(e, t) {
          e.payload.push(lg(t.payload));
        },
        prepare: Lg(),
      },
      removeLegendPayload: {
        reducer(e, t) {
          var n = ig(e).payload.indexOf(lg(t.payload));
          n > -1 && e.payload.splice(n, 1);
        },
        prepare: Lg(),
      },
    },
  }),
  {
    setLegendSize: $y,
    setLegendSettings: eb,
    addLegendPayload: tb,
    removeLegendPayload: nb,
  } = Qy.actions,
  rb = Qy.reducer;
function ib() {
  return (
    (ib = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    ib.apply(null, arguments)
  );
}
function ab(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function ob(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? ab(Object(n), !0).forEach(function (t) {
          sb(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : ab(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function sb(e, t, n) {
  return (
    (t = cb(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function cb(e) {
  var t = lb(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function lb(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function ub(e) {
  return Array.isArray(e) && _p(e[0]) && _p(e[1]) ? e.join(` ~ `) : e;
}
var db = (e) => {
    var {
        separator: t = ` : `,
        contentStyle: n = {},
        itemStyle: r = {},
        labelStyle: i = {},
        payload: a,
        formatter: o,
        itemSorter: s,
        wrapperClassName: c,
        labelClassName: l,
        label: u,
        labelFormatter: d,
        accessibilityLayer: f = !1,
      } = e,
      p = () => {
        if (a && a.length) {
          var e = { padding: 0, margin: 0 },
            n = (s ? (0, Jm.default)(a, s) : a).map((e, n) => {
              if (e.type === `none`) return null;
              var i = e.formatter || o || ub,
                { value: s, name: c } = e,
                l = s,
                u = c;
              if (i) {
                var d = i(s, c, e, n, a);
                if (Array.isArray(d)) [l, u] = d;
                else if (d != null) l = d;
                else return null;
              }
              var f = ob(
                {
                  display: `block`,
                  paddingTop: 4,
                  paddingBottom: 4,
                  color: e.color || `#000`,
                },
                r,
              );
              return B.createElement(
                `li`,
                {
                  className: `recharts-tooltip-item`,
                  key: `tooltip-item-${n}`,
                  style: f,
                },
                _p(u)
                  ? B.createElement(
                      `span`,
                      { className: `recharts-tooltip-item-name` },
                      u,
                    )
                  : null,
                _p(u)
                  ? B.createElement(
                      `span`,
                      { className: `recharts-tooltip-item-separator` },
                      t,
                    )
                  : null,
                B.createElement(
                  `span`,
                  { className: `recharts-tooltip-item-value` },
                  l,
                ),
                B.createElement(
                  `span`,
                  { className: `recharts-tooltip-item-unit` },
                  e.unit || ``,
                ),
              );
            });
          return B.createElement(
            `ul`,
            { className: `recharts-tooltip-item-list`, style: e },
            n,
          );
        }
        return null;
      },
      m = ob(
        {
          margin: 0,
          padding: 10,
          backgroundColor: `#fff`,
          border: `1px solid #ccc`,
          whiteSpace: `nowrap`,
        },
        n,
      ),
      h = ob({ margin: 0 }, i),
      g = !wp(u),
      _ = g ? u : ``,
      v = G(`recharts-default-tooltip`, c),
      y = G(`recharts-tooltip-label`, l);
    g && d && a != null && (_ = d(u, a));
    var b = f ? { role: `status`, "aria-live": `assertive` } : {};
    return B.createElement(
      `div`,
      ib({ className: v, style: m }, b),
      B.createElement(
        `p`,
        { className: y, style: h },
        B.isValidElement(_) ? _ : `${_}`,
      ),
      p(),
    );
  },
  fb = `recharts-tooltip-wrapper`,
  pb = { visibility: `hidden` };
function mb(e) {
  var { coordinate: t, translateX: n, translateY: r } = e;
  return G(fb, {
    [`${fb}-right`]: q(n) && t && q(t.x) && n >= t.x,
    [`${fb}-left`]: q(n) && t && q(t.x) && n < t.x,
    [`${fb}-bottom`]: q(r) && t && q(t.y) && r >= t.y,
    [`${fb}-top`]: q(r) && t && q(t.y) && r < t.y,
  });
}
function hb(e) {
  var {
    allowEscapeViewBox: t,
    coordinate: n,
    key: r,
    offsetTopLeft: i,
    position: a,
    reverseDirection: o,
    tooltipDimension: s,
    viewBox: c,
    viewBoxDimension: l,
  } = e;
  if (a && q(a[r])) return a[r];
  var u = n[r] - s - (i > 0 ? i : 0),
    d = n[r] + i;
  if (t[r]) return o[r] ? u : d;
  var f = c[r];
  return f == null
    ? 0
    : o[r]
      ? Math.max(u < f ? d : u, f)
      : l == null
        ? 0
        : d + s > f + l
          ? Math.max(u, f)
          : Math.max(d, f);
}
function gb(e) {
  var { translateX: t, translateY: n, useTranslate3d: r } = e;
  return {
    transform: r
      ? `translate3d(${t}px, ${n}px, 0)`
      : `translate(${t}px, ${n}px)`,
  };
}
function _b(e) {
  var {
      allowEscapeViewBox: t,
      coordinate: n,
      offsetTopLeft: r,
      position: i,
      reverseDirection: a,
      tooltipBox: o,
      useTranslate3d: s,
      viewBox: c,
    } = e,
    l,
    u,
    d;
  return (
    o.height > 0 && o.width > 0 && n
      ? ((u = hb({
          allowEscapeViewBox: t,
          coordinate: n,
          key: `x`,
          offsetTopLeft: r,
          position: i,
          reverseDirection: a,
          tooltipDimension: o.width,
          viewBox: c,
          viewBoxDimension: c.width,
        })),
        (d = hb({
          allowEscapeViewBox: t,
          coordinate: n,
          key: `y`,
          offsetTopLeft: r,
          position: i,
          reverseDirection: a,
          tooltipDimension: o.height,
          viewBox: c,
          viewBoxDimension: c.height,
        })),
        (l = gb({ translateX: u, translateY: d, useTranslate3d: s })))
      : (l = pb),
    {
      cssProperties: l,
      cssClasses: mb({ translateX: u, translateY: d, coordinate: n }),
    }
  );
}
function vb(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function yb(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? vb(Object(n), !0).forEach(function (t) {
          bb(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : vb(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function bb(e, t, n) {
  return (
    (t = xb(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function xb(e) {
  var t = Sb(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function Sb(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
var Cb = class extends B.PureComponent {
    constructor() {
      (super(...arguments),
        bb(this, `state`, {
          dismissed: !1,
          dismissedAtCoordinate: { x: 0, y: 0 },
        }),
        bb(this, `handleKeyDown`, (e) => {
          e.key === `Escape` &&
            this.setState({
              dismissed: !0,
              dismissedAtCoordinate: {
                x: this.props.coordinate?.x ?? 0,
                y: this.props.coordinate?.y ?? 0,
              },
            });
        }));
    }
    componentDidMount() {
      document.addEventListener(`keydown`, this.handleKeyDown);
    }
    componentWillUnmount() {
      document.removeEventListener(`keydown`, this.handleKeyDown);
    }
    componentDidUpdate() {
      this.state.dismissed &&
        (this.props.coordinate?.x !== this.state.dismissedAtCoordinate.x ||
          this.props.coordinate?.y !== this.state.dismissedAtCoordinate.y) &&
        (this.state.dismissed = !1);
    }
    render() {
      var {
          active: e,
          allowEscapeViewBox: t,
          animationDuration: n,
          animationEasing: r,
          children: i,
          coordinate: a,
          hasPayload: o,
          isAnimationActive: s,
          offset: c,
          position: l,
          reverseDirection: u,
          useTranslate3d: d,
          viewBox: f,
          wrapperStyle: p,
          lastBoundingBox: m,
          innerRef: h,
          hasPortalFromProps: g,
        } = this.props,
        { cssClasses: _, cssProperties: v } = _b({
          allowEscapeViewBox: t,
          coordinate: a,
          offsetTopLeft: c,
          position: l,
          reverseDirection: u,
          tooltipBox: { height: m.height, width: m.width },
          useTranslate3d: d,
          viewBox: f,
        }),
        y = yb(
          yb(
            {},
            g
              ? {}
              : yb(
                  yb(
                    { transition: s && e ? `transform ${n}ms ${r}` : void 0 },
                    v,
                  ),
                  {},
                  {
                    pointerEvents: `none`,
                    visibility:
                      !this.state.dismissed && e && o ? `visible` : `hidden`,
                    position: `absolute`,
                    top: 0,
                    left: 0,
                  },
                ),
          ),
          {},
          {
            visibility: !this.state.dismissed && e && o ? `visible` : `hidden`,
          },
          p,
        );
      return B.createElement(
        `div`,
        {
          xmlns: `http://www.w3.org/1999/xhtml`,
          tabIndex: -1,
          className: _,
          style: y,
          ref: h,
        },
        i,
      );
    }
  },
  wb = {
    devToolsEnabled: !1,
    isSsr: !(
      typeof window < `u` &&
      window.document &&
      window.document.createElement &&
      window.setTimeout
    ),
  },
  Tb = () => J((e) => e.rootProps.accessibilityLayer);
function Eb() {
  return (
    (Eb = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    Eb.apply(null, arguments)
  );
}
function Db(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function Ob(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? Db(Object(n), !0).forEach(function (t) {
          kb(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : Db(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function kb(e, t, n) {
  return (
    (t = Ab(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function Ab(e) {
  var t = jb(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function jb(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
var Mb = {
    curveBasisClosed: Mf,
    curveBasisOpen: Pf,
    curveBasis: Af,
    curveBumpX: of,
    curveBumpY: sf,
    curveLinearClosed: If,
    curveLinear: $d,
    curveMonotoneX: Wf,
    curveMonotoneY: Gf,
    curveNatural: Jf,
    curveStep: Xf,
    curveStepAfter: Qf,
    curveStepBefore: Zf,
  },
  Nb = (e) => jy(e.x) && jy(e.y),
  Pb = (e) => e.x,
  Fb = (e) => e.y,
  Ib = (e, t) => {
    if (typeof e == `function`) return e;
    var n = `curve${Tp(e)}`;
    return (n === `curveMonotone` || n === `curveBump`) && t
      ? Mb[`${n}${t === `vertical` ? `Y` : `X`}`]
      : Mb[n] || $d;
  },
  Lb = (e) => {
    var {
        type: t = `linear`,
        points: n = [],
        baseLine: r,
        layout: i,
        connectNulls: a = !1,
      } = e,
      o = Ib(t, i),
      s = a ? n.filter(Nb) : n,
      c;
    if (Array.isArray(r)) {
      var l = a ? r.filter((e) => Nb(e)) : r,
        u = s.map((e, t) => Ob(Ob({}, e), {}, { base: l[t] }));
      return (
        (c =
          i === `vertical`
            ? rf()
                .y(Fb)
                .x1(Pb)
                .x0((e) => e.base.x)
            : rf()
                .x(Pb)
                .y1(Fb)
                .y0((e) => e.base.y)),
        c.defined(Nb).curve(o),
        c(u)
      );
    }
    return (
      (c =
        i === `vertical` && q(r)
          ? rf().y(Fb).x1(Pb).x0(r)
          : q(r)
            ? rf().x(Pb).y1(Fb).y0(r)
            : nf().x(Pb).y(Fb)),
      c.defined(Nb).curve(o),
      c(s)
    );
  },
  Rb = (e) => {
    var { className: t, points: n, path: r, pathRef: i } = e;
    if ((!n || !n.length) && !r) return null;
    var a = n && n.length ? Lb(e) : r;
    return B.createElement(
      `path`,
      Eb({}, Sd(e), Vp(e), {
        className: G(`recharts-curve`, t),
        d: a === null ? void 0 : a,
        ref: i,
      }),
    );
  },
  zb = [`x`, `y`, `top`, `left`, `width`, `height`, `className`];
function Bb() {
  return (
    (Bb = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    Bb.apply(null, arguments)
  );
}
function Vb(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function Hb(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? Vb(Object(n), !0).forEach(function (t) {
          Ub(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : Vb(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function Ub(e, t, n) {
  return (
    (t = Wb(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function Wb(e) {
  var t = Gb(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function Gb(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function Kb(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = qb(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (r = 0; r < a.length; r++)
      ((n = a[r]),
        t.indexOf(n) === -1 &&
          {}.propertyIsEnumerable.call(e, n) &&
          (i[n] = e[n]));
  }
  return i;
}
function qb(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
var Jb = (e, t, n, r, i, a) => `M${e},${i}v${r}M${a},${t}h${n}`,
  Yb = (e) => {
    var {
        x: t = 0,
        y: n = 0,
        top: r = 0,
        left: i = 0,
        width: a = 0,
        height: o = 0,
        className: s,
      } = e,
      c = Kb(e, zb),
      l = Hb({ x: t, y: n, top: r, left: i, width: a, height: o }, c);
    return !q(t) || !q(n) || !q(a) || !q(o) || !q(r) || !q(i)
      ? null
      : B.createElement(
          `path`,
          Bb({}, wd(l), {
            className: G(`recharts-cross`, s),
            d: Jb(t, n, a, o, r, i),
          }),
        );
  };
function Xb(e, t, n, r) {
  var i = r / 2;
  return {
    stroke: `none`,
    fill: `#ccc`,
    x: e === `horizontal` ? t.x - i : n.left + 0.5,
    y: e === `horizontal` ? n.top + 0.5 : t.y - i,
    width: e === `horizontal` ? r : n.width - 1,
    height: e === `horizontal` ? n.height - 1 : r,
  };
}
function Zb(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function Qb(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? Zb(Object(n), !0).forEach(function (t) {
          $b(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : Zb(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function $b(e, t, n) {
  return (
    (t = ex(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function ex(e) {
  var t = tx(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function tx(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function nx(e, t) {
  var n = Qb({}, e),
    r = t;
  return Object.keys(t).reduce(
    (e, t) => (e[t] === void 0 && r[t] !== void 0 && (e[t] = r[t]), e),
    n,
  );
}
function rx() {}
function ix(e) {
  return e != null;
}
function ax(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function ox(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? ax(Object(n), !0).forEach(function (t) {
          sx(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : ax(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function sx(e, t, n) {
  return (
    (t = cx(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function cx(e) {
  var t = lx(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function lx(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
var ux = (e) => e.replace(/([A-Z])/g, (e) => `-${e.toLowerCase()}`),
  dx = (e, t, n) => e.map((e) => `${ux(e)} ${t}ms ${n}`).join(`,`),
  fx = (e, t) =>
    [Object.keys(e), Object.keys(t)].reduce((e, t) =>
      e.filter((e) => t.includes(e)),
    ),
  px = (e, t) =>
    Object.keys(t).reduce((n, r) => ox(ox({}, n), {}, { [r]: e(r, t[r]) }), {});
function mx(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function hx(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? mx(Object(n), !0).forEach(function (t) {
          gx(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : mx(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function gx(e, t, n) {
  return (
    (t = _x(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function _x(e) {
  var t = vx(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function vx(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
var yx = (e, t, n) => e + (t - e) * n,
  bx = (e) => {
    var { from: t, to: n } = e;
    return t !== n;
  },
  xx = (e, t, n) => {
    var r = px((t, n) => {
      if (bx(n)) {
        var [r, i] = e(n.from, n.to, n.velocity);
        return hx(hx({}, n), {}, { from: r, velocity: i });
      }
      return n;
    }, t);
    return n < 1
      ? px(
          (e, t) =>
            bx(t)
              ? hx(
                  hx({}, t),
                  {},
                  {
                    velocity: yx(t.velocity, r[e].velocity, n),
                    from: yx(t.from, r[e].from, n),
                  },
                )
              : t,
          t,
        )
      : xx(e, r, n - 1);
  };
function Sx(e, t, n, r, i, a) {
  var o,
    s = r.reduce(
      (n, r) =>
        hx(hx({}, n), {}, { [r]: { from: e[r], velocity: 0, to: t[r] } }),
      {},
    ),
    c = () => px((e, t) => t.from, s),
    l = () => !Object.values(s).filter(bx).length,
    u = null,
    d = (r) => {
      o ||= r;
      var f = (r - o) / n.dt;
      ((s = xx(n, s, f)),
        i(hx(hx(hx({}, e), t), c())),
        (o = r),
        l() || (u = a.setTimeout(d)));
    };
  return () => (
    (u = a.setTimeout(d)),
    () => {
      u();
    }
  );
}
function Cx(e, t, n, r, i, a, o) {
  var s = null,
    c = i.reduce((n, r) => hx(hx({}, n), {}, { [r]: [e[r], t[r]] }), {}),
    l,
    u = (i) => {
      l ||= i;
      var d = (i - l) / r,
        f = px((e, t) => yx(...t, n(d)), c);
      if ((a(hx(hx(hx({}, e), t), f)), d < 1)) s = o.setTimeout(u);
      else {
        var p = px((e, t) => yx(...t, n(1)), c);
        a(hx(hx(hx({}, e), t), p));
      }
    };
  return () => (
    (s = o.setTimeout(u)),
    () => {
      s();
    }
  );
}
var wx = (e, t, n, r, i, a) => {
    var o = fx(e, t);
    return n.isStepper === !0 ? Sx(e, t, n, o, i, a) : Cx(e, t, n, r, o, i, a);
  },
  Tx = (e, t) => [0, 3 * e, 3 * t - 6 * e, 3 * e - 3 * t + 1],
  Ex = (e, t) => e.map((e, n) => e * t ** n).reduce((e, t) => e + t),
  Dx = (e, t) => (n) => Ex(Tx(e, t), n),
  Ox = (e, t) => (n) =>
    Ex(
      [
        ...Tx(e, t)
          .map((e, t) => e * t)
          .slice(1),
        0,
      ],
      n,
    ),
  kx = function () {
    var e,
      t,
      n,
      r,
      i = [...arguments];
    if (i.length === 1)
      switch (i[0]) {
        case `linear`:
          [e, n, t, r] = [0, 0, 1, 1];
          break;
        case `ease`:
          [e, n, t, r] = [0.25, 0.1, 0.25, 1];
          break;
        case `ease-in`:
          [e, n, t, r] = [0.42, 0, 1, 1];
          break;
        case `ease-out`:
          [e, n, t, r] = [0.42, 0, 0.58, 1];
          break;
        case `ease-in-out`:
          [e, n, t, r] = [0, 0, 0.58, 1];
          break;
        default:
          var a = i[0].split(`(`);
          a[0] === `cubic-bezier` &&
            a[1].split(`)`)[0].split(`,`).length === 4 &&
            ([e, n, t, r] = a[1]
              .split(`)`)[0]
              .split(`,`)
              .map((e) => parseFloat(e)));
      }
    else i.length === 4 && ([e, n, t, r] = i);
    var o = Dx(e, t),
      s = Dx(n, r),
      c = Ox(e, t),
      l = (e) => (e > 1 ? 1 : e < 0 ? 0 : e),
      u = (e) => {
        for (var t = e > 1 ? 1 : e, n = t, r = 0; r < 8; ++r) {
          var i = o(n) - t,
            a = c(n);
          if (Math.abs(i - t) < 1e-4 || a < 1e-4) return s(n);
          n = l(n - i / a);
        }
        return s(n);
      };
    return ((u.isStepper = !1), u);
  },
  Ax = function () {
    var {
        stiff: e = 100,
        damping: t = 8,
        dt: n = 17,
      } = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {},
      r = (r, i, a) => {
        var o = a + ((-(r - i) * e - a * t) * n) / 1e3,
          s = (a * n) / 1e3 + r;
        return Math.abs(s - i) < 1e-4 && Math.abs(o) < 1e-4 ? [i, 0] : [s, o];
      };
    return ((r.isStepper = !0), (r.dt = n), r);
  },
  jx = (e) => {
    if (typeof e == `string`)
      switch (e) {
        case `ease`:
        case `ease-in-out`:
        case `ease-out`:
        case `ease-in`:
        case `linear`:
          return kx(e);
        case `spring`:
          return Ax();
        default:
          if (e.split(`(`)[0] === `cubic-bezier`) return kx(e);
      }
    return typeof e == `function` ? e : null;
  };
function Mx(e) {
  var t,
    n = () => null,
    r = !1,
    i = null,
    a = (o) => {
      if (!r) {
        if (Array.isArray(o)) {
          if (!o.length) return;
          var [s, ...c] = o;
          if (typeof s == `number`) {
            i = e.setTimeout(a.bind(null, c), s);
            return;
          }
          (a(s), (i = e.setTimeout(a.bind(null, c))));
        } else
          (typeof o == `string` && ((t = o), n(t)),
            typeof o == `object` && ((t = o), n(t)),
            typeof o == `function` && o());
      }
    };
  return {
    stop: () => {
      r = !0;
    },
    start: (e) => {
      ((r = !1), (i &&= (i(), null)), a(e));
    },
    subscribe: (e) => (
      (n = e),
      () => {
        n = () => null;
      }
    ),
    getTimeoutController: () => e,
  };
}
var Nx = class {
  setTimeout(e) {
    var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0,
      n = performance.now(),
      r = null,
      i = (a) => {
        a - n >= t
          ? e(a)
          : typeof requestAnimationFrame == `function` &&
            (r = requestAnimationFrame(i));
      };
    return (
      (r = requestAnimationFrame(i)),
      () => {
        cancelAnimationFrame(r);
      }
    );
  }
};
function Px() {
  return Mx(new Nx());
}
var Fx = (0, B.createContext)(Px);
function Ix(e, t) {
  var n = (0, B.useContext)(Fx);
  return (0, B.useMemo)(() => t ?? n(e), [e, t, n]);
}
var Lx = {
    begin: 0,
    duration: 1e3,
    easing: `ease`,
    isActive: !0,
    canBegin: !0,
    onAnimationEnd: () => {},
    onAnimationStart: () => {},
  },
  Rx = { t: 0 },
  zx = { t: 1 };
function Bx(e) {
  var t = nx(e, Lx),
    {
      isActive: n,
      canBegin: r,
      duration: i,
      easing: a,
      begin: o,
      onAnimationEnd: s,
      onAnimationStart: c,
      children: l,
    } = t,
    u = Ix(t.animationId, t.animationManager),
    [d, f] = (0, B.useState)(n ? Rx : zx),
    p = (0, B.useRef)(null);
  return (
    (0, B.useEffect)(() => {
      n || f(zx);
    }, [n]),
    (0, B.useEffect)(() => {
      if (!n || !r) return rx;
      var e = wx(Rx, zx, jx(a), i, f, u.getTimeoutController());
      return (
        u.start([
          c,
          o,
          () => {
            p.current = e();
          },
          i,
          s,
        ]),
        () => {
          (u.stop(), p.current && p.current(), s());
        }
      );
    }, [n, r, i, a, o, c, s, u]),
    l(d.t)
  );
}
function Vx(e) {
  var t =
      arguments.length > 1 && arguments[1] !== void 0
        ? arguments[1]
        : `animation-`,
    n = (0, B.useRef)(yp(t)),
    r = (0, B.useRef)(e);
  return (r.current !== e && ((n.current = yp(t)), (r.current = e)), n.current);
}
var Hx = [`radius`],
  Ux = [`radius`];
function Wx(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function Gx(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? Wx(Object(n), !0).forEach(function (t) {
          Kx(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : Wx(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function Kx(e, t, n) {
  return (
    (t = qx(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function qx(e) {
  var t = Jx(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function Jx(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function Yx() {
  return (
    (Yx = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    Yx.apply(null, arguments)
  );
}
function Xx(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = Zx(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (r = 0; r < a.length; r++)
      ((n = a[r]),
        t.indexOf(n) === -1 &&
          {}.propertyIsEnumerable.call(e, n) &&
          (i[n] = e[n]));
  }
  return i;
}
function Zx(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
var Qx = (e, t, n, r, i) => {
    var a = Math.min(Math.abs(n) / 2, Math.abs(r) / 2),
      o = r >= 0 ? 1 : -1,
      s = n >= 0 ? 1 : -1,
      c = +((r >= 0 && n >= 0) || (r < 0 && n < 0)),
      l;
    if (a > 0 && i instanceof Array) {
      for (var u = [0, 0, 0, 0], d = 0, f = 4; d < f; d++)
        u[d] = i[d] > a ? a : i[d];
      ((l = `M${e},${t + o * u[0]}`),
        u[0] > 0 && (l += `A ${u[0]},${u[0]},0,0,${c},${e + s * u[0]},${t}`),
        (l += `L ${e + n - s * u[1]},${t}`),
        u[1] > 0 &&
          (l += `A ${u[1]},${u[1]},0,0,${c},
        ${e + n},${t + o * u[1]}`),
        (l += `L ${e + n},${t + r - o * u[2]}`),
        u[2] > 0 &&
          (l += `A ${u[2]},${u[2]},0,0,${c},
        ${e + n - s * u[2]},${t + r}`),
        (l += `L ${e + s * u[3]},${t + r}`),
        u[3] > 0 &&
          (l += `A ${u[3]},${u[3]},0,0,${c},
        ${e},${t + r - o * u[3]}`),
        (l += `Z`));
    } else if (a > 0 && i === +i && i > 0) {
      var p = Math.min(a, i);
      l = `M ${e},${t + o * p}
            A ${p},${p},0,0,${c},${e + s * p},${t}
            L ${e + n - s * p},${t}
            A ${p},${p},0,0,${c},${e + n},${t + o * p}
            L ${e + n},${t + r - o * p}
            A ${p},${p},0,0,${c},${e + n - s * p},${t + r}
            L ${e + s * p},${t + r}
            A ${p},${p},0,0,${c},${e},${t + r - o * p} Z`;
    } else l = `M ${e},${t} h ${n} v ${r} h ${-n} Z`;
    return l;
  },
  $x = {
    x: 0,
    y: 0,
    width: 0,
    height: 0,
    radius: 0,
    isAnimationActive: !1,
    isUpdateAnimationActive: !1,
    animationBegin: 0,
    animationDuration: 1500,
    animationEasing: `ease`,
  },
  eS = (e) => {
    var t = nx(e, $x),
      n = (0, B.useRef)(null),
      [r, i] = (0, B.useState)(-1);
    (0, B.useEffect)(() => {
      if (n.current && n.current.getTotalLength)
        try {
          var e = n.current.getTotalLength();
          e && i(e);
        } catch {}
    }, []);
    var { x: a, y: o, width: s, height: c, radius: l, className: u } = t,
      {
        animationEasing: d,
        animationDuration: f,
        animationBegin: p,
        isAnimationActive: m,
        isUpdateAnimationActive: h,
      } = t,
      g = (0, B.useRef)(s),
      _ = (0, B.useRef)(c),
      v = (0, B.useRef)(a),
      y = (0, B.useRef)(o),
      b = Vx(
        (0, B.useMemo)(
          () => ({ x: a, y: o, width: s, height: c, radius: l }),
          [a, o, s, c, l],
        ),
        `rectangle-`,
      );
    if (a !== +a || o !== +o || s !== +s || c !== +c || s === 0 || c === 0)
      return null;
    var x = G(`recharts-rectangle`, u);
    if (!h) {
      var S = wd(t),
        { radius: C } = S,
        w = Xx(S, Hx);
      return B.createElement(
        `path`,
        Yx({}, w, {
          radius: typeof l == `number` ? l : void 0,
          className: x,
          d: Qx(a, o, s, c, l),
        }),
      );
    }
    var T = g.current,
      E = _.current,
      D = v.current,
      O = y.current,
      k = `0px ${r === -1 ? 1 : r}px`,
      A = `${r}px 0px`,
      ee = dx([`strokeDasharray`], f, typeof d == `string` ? d : void 0);
    return B.createElement(
      Bx,
      {
        animationId: b,
        key: b,
        canBegin: r > 0,
        duration: f,
        easing: d,
        isActive: h,
        begin: p,
      },
      (e) => {
        var r = Sp(T, s, e),
          i = Sp(E, c, e),
          u = Sp(D, a, e),
          d = Sp(O, o, e);
        n.current &&
          ((g.current = r), (_.current = i), (v.current = u), (y.current = d));
        var f = m
            ? e > 0
              ? { transition: ee, strokeDasharray: A }
              : { strokeDasharray: k }
            : { strokeDasharray: A },
          p = wd(t),
          { radius: h } = p,
          b = Xx(p, Ux);
        return B.createElement(
          `path`,
          Yx({}, b, {
            radius: typeof l == `number` ? l : void 0,
            className: x,
            d: Qx(u, d, r, i, l),
            ref: n,
            style: Gx(Gx({}, f), t.style),
          }),
        );
      },
    );
  };
function tS(e) {
  var { cx: t, cy: n, radius: r, startAngle: i, endAngle: a } = e;
  return {
    points: [uv(t, n, r, i), uv(t, n, r, a)],
    cx: t,
    cy: n,
    radius: r,
    startAngle: i,
    endAngle: a,
  };
}
function nS() {
  return (
    (nS = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    nS.apply(null, arguments)
  );
}
var rS = (e, t) => mp(t - e) * Math.min(Math.abs(t - e), 359.999),
  iS = (e) => {
    var {
        cx: t,
        cy: n,
        radius: r,
        angle: i,
        sign: a,
        isExternal: o,
        cornerRadius: s,
        cornerIsExternal: c,
      } = e,
      l = s * (o ? 1 : -1) + r,
      u = Math.asin(s / l) / sv,
      d = c ? i : i + a * u,
      f = uv(t, n, l, d),
      p = uv(t, n, r, d),
      m = c ? i - a * u : i;
    return {
      center: f,
      circleTangency: p,
      lineTangency: uv(t, n, l * Math.cos(u * sv), m),
      theta: u,
    };
  },
  aS = (e) => {
    var {
        cx: t,
        cy: n,
        innerRadius: r,
        outerRadius: i,
        startAngle: a,
        endAngle: o,
      } = e,
      s = rS(a, o),
      c = a + s,
      l = uv(t, n, i, a),
      u = uv(t, n, i, c),
      d = `M ${l.x},${l.y}
    A ${i},${i},0,
    ${+(Math.abs(s) > 180)},${+(a > c)},
    ${u.x},${u.y}
  `;
    if (r > 0) {
      var f = uv(t, n, r, a),
        p = uv(t, n, r, c);
      d += `L ${p.x},${p.y}
            A ${r},${r},0,
            ${+(Math.abs(s) > 180)},${+(a <= c)},
            ${f.x},${f.y} Z`;
    } else d += `L ${t},${n} Z`;
    return d;
  },
  oS = (e) => {
    var {
        cx: t,
        cy: n,
        innerRadius: r,
        outerRadius: i,
        cornerRadius: a,
        forceCornerRadius: o,
        cornerIsExternal: s,
        startAngle: c,
        endAngle: l,
      } = e,
      u = mp(l - c),
      {
        circleTangency: d,
        lineTangency: f,
        theta: p,
      } = iS({
        cx: t,
        cy: n,
        radius: i,
        angle: c,
        sign: u,
        cornerRadius: a,
        cornerIsExternal: s,
      }),
      {
        circleTangency: m,
        lineTangency: h,
        theta: g,
      } = iS({
        cx: t,
        cy: n,
        radius: i,
        angle: l,
        sign: -u,
        cornerRadius: a,
        cornerIsExternal: s,
      }),
      _ = s ? Math.abs(c - l) : Math.abs(c - l) - p - g;
    if (_ < 0)
      return o
        ? `M ${f.x},${f.y}
        a${a},${a},0,0,1,${a * 2},0
        a${a},${a},0,0,1,${-a * 2},0
      `
        : aS({
            cx: t,
            cy: n,
            innerRadius: r,
            outerRadius: i,
            startAngle: c,
            endAngle: l,
          });
    var v = `M ${f.x},${f.y}
    A${a},${a},0,0,${+(u < 0)},${d.x},${d.y}
    A${i},${i},0,${+(_ > 180)},${+(u < 0)},${m.x},${m.y}
    A${a},${a},0,0,${+(u < 0)},${h.x},${h.y}
  `;
    if (r > 0) {
      var {
          circleTangency: y,
          lineTangency: b,
          theta: x,
        } = iS({
          cx: t,
          cy: n,
          radius: r,
          angle: c,
          sign: u,
          isExternal: !0,
          cornerRadius: a,
          cornerIsExternal: s,
        }),
        {
          circleTangency: S,
          lineTangency: C,
          theta: w,
        } = iS({
          cx: t,
          cy: n,
          radius: r,
          angle: l,
          sign: -u,
          isExternal: !0,
          cornerRadius: a,
          cornerIsExternal: s,
        }),
        T = s ? Math.abs(c - l) : Math.abs(c - l) - x - w;
      if (T < 0 && a === 0) return `${v}L${t},${n}Z`;
      v += `L${C.x},${C.y}
      A${a},${a},0,0,${+(u < 0)},${S.x},${S.y}
      A${r},${r},0,${+(T > 180)},${+(u > 0)},${y.x},${y.y}
      A${a},${a},0,0,${+(u < 0)},${b.x},${b.y}Z`;
    } else v += `L${t},${n}Z`;
    return v;
  },
  sS = {
    cx: 0,
    cy: 0,
    innerRadius: 0,
    outerRadius: 0,
    startAngle: 0,
    endAngle: 0,
    cornerRadius: 0,
    forceCornerRadius: !1,
    cornerIsExternal: !1,
  },
  cS = (e) => {
    var t = nx(e, sS),
      {
        cx: n,
        cy: r,
        innerRadius: i,
        outerRadius: a,
        cornerRadius: o,
        forceCornerRadius: s,
        cornerIsExternal: c,
        startAngle: l,
        endAngle: u,
        className: d,
      } = t;
    if (a < i || l === u) return null;
    var f = G(`recharts-sector`, d),
      p = a - i,
      m = bp(o, p, 0, !0),
      h =
        m > 0 && Math.abs(l - u) < 360
          ? oS({
              cx: n,
              cy: r,
              innerRadius: i,
              outerRadius: a,
              cornerRadius: Math.min(m, p / 2),
              forceCornerRadius: s,
              cornerIsExternal: c,
              startAngle: l,
              endAngle: u,
            })
          : aS({
              cx: n,
              cy: r,
              innerRadius: i,
              outerRadius: a,
              startAngle: l,
              endAngle: u,
            });
    return B.createElement(`path`, nS({}, wd(t), { className: f, d: h }));
  };
function lS(e, t, n) {
  var r, i, a, o;
  if (e === `horizontal`)
    ((r = t.x), (a = r), (i = n.top), (o = n.top + n.height));
  else if (e === `vertical`)
    ((i = t.y), (o = i), (r = n.left), (a = n.left + n.width));
  else if (t.cx != null && t.cy != null) {
    if (e === `centric`) {
      var { cx: s, cy: c, innerRadius: l, outerRadius: u, angle: d } = t,
        f = uv(s, c, l, d),
        p = uv(s, c, u, d);
      ((r = f.x), (i = f.y), (a = p.x), (o = p.y));
    } else return tS(t);
  }
  return [
    { x: r, y: i },
    { x: a, y: o },
  ];
}
var uS = n((e) => {
    Object.defineProperty(e, Symbol.toStringTag, { value: `Module` });
    var t = Hm();
    function n(e) {
      return t.isSymbol(e) ? NaN : Number(e);
    }
    e.toNumber = n;
  }),
  dS = n((e) => {
    Object.defineProperty(e, Symbol.toStringTag, { value: `Module` });
    var t = uS();
    function n(e) {
      return e
        ? ((e = t.toNumber(e)),
          e === 1 / 0 || e === -1 / 0
            ? (e < 0 ? -1 : 1) * Number.MAX_VALUE
            : e === e
              ? e
              : 0)
        : e === 0
          ? e
          : 0;
    }
    e.toFinite = n;
  }),
  fS = n((e) => {
    Object.defineProperty(e, Symbol.toStringTag, { value: `Module` });
    var t = Km(),
      n = dS();
    function r(e, r, i) {
      (i &&
        typeof i != `number` &&
        t.isIterateeCall(e, r, i) &&
        (r = i = void 0),
        (e = n.toFinite(e)),
        r === void 0 ? ((r = e), (e = 0)) : (r = n.toFinite(r)),
        (i = i === void 0 ? (e < r ? 1 : -1) : n.toFinite(i)));
      let a = Math.max(Math.ceil((r - e) / (i || 1)), 0),
        o = Array(a);
      for (let t = 0; t < a; t++) ((o[t] = e), (e += i));
      return o;
    }
    e.range = r;
  }),
  pS = n((e, t) => {
    t.exports = fS().range;
  });
function mS(e, t) {
  return e == null || t == null
    ? NaN
    : e < t
      ? -1
      : e > t
        ? 1
        : e >= t
          ? 0
          : NaN;
}
function hS(e, t) {
  return e == null || t == null
    ? NaN
    : t < e
      ? -1
      : t > e
        ? 1
        : t >= e
          ? 0
          : NaN;
}
function gS(e) {
  let t, n, r;
  e.length === 2
    ? ((t = e === mS || e === hS ? e : _S), (n = e), (r = e))
    : ((t = mS), (n = (t, n) => mS(e(t), n)), (r = (t, n) => e(t) - n));
  function i(e, r, i = 0, a = e.length) {
    if (i < a) {
      if (t(r, r) !== 0) return a;
      do {
        let t = (i + a) >>> 1;
        n(e[t], r) < 0 ? (i = t + 1) : (a = t);
      } while (i < a);
    }
    return i;
  }
  function a(e, r, i = 0, a = e.length) {
    if (i < a) {
      if (t(r, r) !== 0) return a;
      do {
        let t = (i + a) >>> 1;
        n(e[t], r) <= 0 ? (i = t + 1) : (a = t);
      } while (i < a);
    }
    return i;
  }
  function o(e, t, n = 0, a = e.length) {
    let o = i(e, t, n, a - 1);
    return o > n && r(e[o - 1], t) > -r(e[o], t) ? o - 1 : o;
  }
  return { left: i, center: o, right: a };
}
function _S() {
  return 0;
}
function vS(e) {
  return e === null ? NaN : +e;
}
function* yS(e, t) {
  if (t === void 0) for (let t of e) t != null && (t = +t) >= t && (yield t);
  else {
    let n = -1;
    for (let r of e) (r = t(r, ++n, e)) != null && (r = +r) >= r && (yield r);
  }
}
var bS = gS(mS),
  xS = bS.right;
(bS.left, gS(vS).center);
var SS = class extends Map {
  constructor(e, t = ES) {
    if (
      (super(),
      Object.defineProperties(this, {
        _intern: { value: new Map() },
        _key: { value: t },
      }),
      e != null)
    )
      for (let [t, n] of e) this.set(t, n);
  }
  get(e) {
    return super.get(CS(this, e));
  }
  has(e) {
    return super.has(CS(this, e));
  }
  set(e, t) {
    return super.set(wS(this, e), t);
  }
  delete(e) {
    return super.delete(TS(this, e));
  }
};
function CS({ _intern: e, _key: t }, n) {
  let r = t(n);
  return e.has(r) ? e.get(r) : n;
}
function wS({ _intern: e, _key: t }, n) {
  let r = t(n);
  return e.has(r) ? e.get(r) : (e.set(r, n), n);
}
function TS({ _intern: e, _key: t }, n) {
  let r = t(n);
  return (e.has(r) && ((n = e.get(r)), e.delete(r)), n);
}
function ES(e) {
  return typeof e == `object` && e ? e.valueOf() : e;
}
function DS(e = mS) {
  if (e === mS) return OS;
  if (typeof e != `function`) throw TypeError(`compare is not a function`);
  return (t, n) => {
    let r = e(t, n);
    return r || r === 0 ? r : (e(n, n) === 0) - (e(t, t) === 0);
  };
}
function OS(e, t) {
  return (
    (e == null || !(e >= e)) - (t == null || !(t >= t)) ||
    (e < t ? -1 : +(e > t))
  );
}
var kS = Math.sqrt(50),
  AS = Math.sqrt(10),
  jS = Math.sqrt(2);
function MS(e, t, n) {
  let r = (t - e) / Math.max(0, n),
    i = Math.floor(Math.log10(r)),
    a = r / 10 ** i,
    o = a >= kS ? 10 : a >= AS ? 5 : a >= jS ? 2 : 1,
    s,
    c,
    l;
  return (
    i < 0
      ? ((l = 10 ** -i / o),
        (s = Math.round(e * l)),
        (c = Math.round(t * l)),
        s / l < e && ++s,
        c / l > t && --c,
        (l = -l))
      : ((l = 10 ** i * o),
        (s = Math.round(e / l)),
        (c = Math.round(t / l)),
        s * l < e && ++s,
        c * l > t && --c),
    c < s && 0.5 <= n && n < 2 ? MS(e, t, n * 2) : [s, c, l]
  );
}
function NS(e, t, n) {
  if (((t = +t), (e = +e), (n = +n), !(n > 0))) return [];
  if (e === t) return [e];
  let r = t < e,
    [i, a, o] = r ? MS(t, e, n) : MS(e, t, n);
  if (!(a >= i)) return [];
  let s = a - i + 1,
    c = Array(s);
  if (r) {
    if (o < 0) for (let e = 0; e < s; ++e) c[e] = (a - e) / -o;
    else for (let e = 0; e < s; ++e) c[e] = (a - e) * o;
  } else if (o < 0) for (let e = 0; e < s; ++e) c[e] = (i + e) / -o;
  else for (let e = 0; e < s; ++e) c[e] = (i + e) * o;
  return c;
}
function PS(e, t, n) {
  return ((t = +t), (e = +e), (n = +n), MS(e, t, n)[2]);
}
function FS(e, t, n) {
  ((t = +t), (e = +e), (n = +n));
  let r = t < e,
    i = r ? PS(t, e, n) : PS(e, t, n);
  return (r ? -1 : 1) * (i < 0 ? 1 / -i : i);
}
function IS(e, t) {
  let n;
  if (t === void 0)
    for (let t of e)
      t != null && (n < t || (n === void 0 && t >= t)) && (n = t);
  else {
    let r = -1;
    for (let i of e)
      (i = t(i, ++r, e)) != null &&
        (n < i || (n === void 0 && i >= i)) &&
        (n = i);
  }
  return n;
}
function LS(e, t) {
  let n;
  if (t === void 0)
    for (let t of e)
      t != null && (n > t || (n === void 0 && t >= t)) && (n = t);
  else {
    let r = -1;
    for (let i of e)
      (i = t(i, ++r, e)) != null &&
        (n > i || (n === void 0 && i >= i)) &&
        (n = i);
  }
  return n;
}
function RS(e, t, n = 0, r = 1 / 0, i) {
  if (
    ((t = Math.floor(t)),
    (n = Math.floor(Math.max(0, n))),
    (r = Math.floor(Math.min(e.length - 1, r))),
    !(n <= t && t <= r))
  )
    return e;
  for (i = i === void 0 ? OS : DS(i); r > n;) {
    if (r - n > 600) {
      let a = r - n + 1,
        o = t - n + 1,
        s = Math.log(a),
        c = 0.5 * Math.exp((2 * s) / 3),
        l = 0.5 * Math.sqrt((s * c * (a - c)) / a) * (o - a / 2 < 0 ? -1 : 1),
        u = Math.max(n, Math.floor(t - (o * c) / a + l)),
        d = Math.min(r, Math.floor(t + ((a - o) * c) / a + l));
      RS(e, t, u, d, i);
    }
    let a = e[t],
      o = n,
      s = r;
    for (zS(e, n, t), i(e[r], a) > 0 && zS(e, n, r); o < s;) {
      for (zS(e, o, s), ++o, --s; i(e[o], a) < 0;) ++o;
      for (; i(e[s], a) > 0;) --s;
    }
    (i(e[n], a) === 0 ? zS(e, n, s) : (++s, zS(e, s, r)),
      s <= t && (n = s + 1),
      t <= s && (r = s - 1));
  }
  return e;
}
function zS(e, t, n) {
  let r = e[t];
  ((e[t] = e[n]), (e[n] = r));
}
function BS(e, t, n) {
  if (((e = Float64Array.from(yS(e, n))), (r = e.length) && !isNaN((t = +t)))) {
    if (t <= 0 || r < 2) return LS(e);
    if (t >= 1) return IS(e);
    var r,
      i = (r - 1) * t,
      a = Math.floor(i),
      o = IS(RS(e, a).subarray(0, a + 1));
    return o + (LS(e.subarray(a + 1)) - o) * (i - a);
  }
}
function VS(e, t, n = vS) {
  if ((r = e.length) && !isNaN((t = +t))) {
    if (t <= 0 || r < 2) return +n(e[0], 0, e);
    if (t >= 1) return +n(e[r - 1], r - 1, e);
    var r,
      i = (r - 1) * t,
      a = Math.floor(i),
      o = +n(e[a], a, e);
    return o + (+n(e[a + 1], a + 1, e) - o) * (i - a);
  }
}
function HS(e, t, n) {
  ((e = +e),
    (t = +t),
    (n = (i = arguments.length) < 2 ? ((t = e), (e = 0), 1) : i < 3 ? 1 : +n));
  for (
    var r = -1, i = Math.max(0, Math.ceil((t - e) / n)) | 0, a = Array(i);
    ++r < i;
  )
    a[r] = e + r * n;
  return a;
}
function US(e, t) {
  switch (arguments.length) {
    case 0:
      break;
    case 1:
      this.range(e);
      break;
    default:
      this.range(t).domain(e);
  }
  return this;
}
function WS(e, t) {
  switch (arguments.length) {
    case 0:
      break;
    case 1:
      typeof e == `function` ? this.interpolator(e) : this.range(e);
      break;
    default:
      (this.domain(e),
        typeof t == `function` ? this.interpolator(t) : this.range(t));
  }
  return this;
}
var GS = Symbol(`implicit`);
function KS() {
  var e = new SS(),
    t = [],
    n = [],
    r = GS;
  function i(i) {
    let a = e.get(i);
    if (a === void 0) {
      if (r !== GS) return r;
      e.set(i, (a = t.push(i) - 1));
    }
    return n[a % n.length];
  }
  return (
    (i.domain = function (n) {
      if (!arguments.length) return t.slice();
      ((t = []), (e = new SS()));
      for (let r of n) e.has(r) || e.set(r, t.push(r) - 1);
      return i;
    }),
    (i.range = function (e) {
      return arguments.length ? ((n = Array.from(e)), i) : n.slice();
    }),
    (i.unknown = function (e) {
      return arguments.length ? ((r = e), i) : r;
    }),
    (i.copy = function () {
      return KS(t, n).unknown(r);
    }),
    US.apply(i, arguments),
    i
  );
}
function qS() {
  var e = KS().unknown(void 0),
    t = e.domain,
    n = e.range,
    r = 0,
    i = 1,
    a,
    o,
    s = !1,
    c = 0,
    l = 0,
    u = 0.5;
  delete e.unknown;
  function d() {
    var e = t().length,
      d = i < r,
      f = d ? i : r,
      p = d ? r : i;
    ((a = (p - f) / Math.max(1, e - c + l * 2)),
      s && (a = Math.floor(a)),
      (f += (p - f - a * (e - c)) * u),
      (o = a * (1 - c)),
      s && ((f = Math.round(f)), (o = Math.round(o))));
    var m = HS(e).map(function (e) {
      return f + a * e;
    });
    return n(d ? m.reverse() : m);
  }
  return (
    (e.domain = function (e) {
      return arguments.length ? (t(e), d()) : t();
    }),
    (e.range = function (e) {
      return arguments.length
        ? (([r, i] = e), (r = +r), (i = +i), d())
        : [r, i];
    }),
    (e.rangeRound = function (e) {
      return (([r, i] = e), (r = +r), (i = +i), (s = !0), d());
    }),
    (e.bandwidth = function () {
      return o;
    }),
    (e.step = function () {
      return a;
    }),
    (e.round = function (e) {
      return arguments.length ? ((s = !!e), d()) : s;
    }),
    (e.padding = function (e) {
      return arguments.length ? ((c = Math.min(1, (l = +e))), d()) : c;
    }),
    (e.paddingInner = function (e) {
      return arguments.length ? ((c = Math.min(1, e)), d()) : c;
    }),
    (e.paddingOuter = function (e) {
      return arguments.length ? ((l = +e), d()) : l;
    }),
    (e.align = function (e) {
      return arguments.length ? ((u = Math.max(0, Math.min(1, e))), d()) : u;
    }),
    (e.copy = function () {
      return qS(t(), [r, i]).round(s).paddingInner(c).paddingOuter(l).align(u);
    }),
    US.apply(d(), arguments)
  );
}
function JS(e) {
  var t = e.copy;
  return (
    (e.padding = e.paddingOuter),
    delete e.paddingInner,
    delete e.paddingOuter,
    (e.copy = function () {
      return JS(t());
    }),
    e
  );
}
function YS() {
  return JS(qS.apply(null, arguments).paddingInner(1));
}
function XS(e, t, n) {
  ((e.prototype = t.prototype = n), (n.constructor = e));
}
function ZS(e, t) {
  var n = Object.create(e.prototype);
  for (var r in t) n[r] = t[r];
  return n;
}
function QS() {}
var $S = 0.7,
  eC = 1 / $S,
  tC = `\\s*([+-]?\\d+)\\s*`,
  nC = `\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*`,
  rC = `\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*`,
  iC = /^#([0-9a-f]{3,8})$/,
  aC = RegExp(`^rgb\\(${tC},${tC},${tC}\\)$`),
  oC = RegExp(`^rgb\\(${rC},${rC},${rC}\\)$`),
  sC = RegExp(`^rgba\\(${tC},${tC},${tC},${nC}\\)$`),
  cC = RegExp(`^rgba\\(${rC},${rC},${rC},${nC}\\)$`),
  lC = RegExp(`^hsl\\(${nC},${rC},${rC}\\)$`),
  uC = RegExp(`^hsla\\(${nC},${rC},${rC},${nC}\\)$`),
  dC = {
    aliceblue: 15792383,
    antiquewhite: 16444375,
    aqua: 65535,
    aquamarine: 8388564,
    azure: 15794175,
    beige: 16119260,
    bisque: 16770244,
    black: 0,
    blanchedalmond: 16772045,
    blue: 255,
    blueviolet: 9055202,
    brown: 10824234,
    burlywood: 14596231,
    cadetblue: 6266528,
    chartreuse: 8388352,
    chocolate: 13789470,
    coral: 16744272,
    cornflowerblue: 6591981,
    cornsilk: 16775388,
    crimson: 14423100,
    cyan: 65535,
    darkblue: 139,
    darkcyan: 35723,
    darkgoldenrod: 12092939,
    darkgray: 11119017,
    darkgreen: 25600,
    darkgrey: 11119017,
    darkkhaki: 12433259,
    darkmagenta: 9109643,
    darkolivegreen: 5597999,
    darkorange: 16747520,
    darkorchid: 10040012,
    darkred: 9109504,
    darksalmon: 15308410,
    darkseagreen: 9419919,
    darkslateblue: 4734347,
    darkslategray: 3100495,
    darkslategrey: 3100495,
    darkturquoise: 52945,
    darkviolet: 9699539,
    deeppink: 16716947,
    deepskyblue: 49151,
    dimgray: 6908265,
    dimgrey: 6908265,
    dodgerblue: 2003199,
    firebrick: 11674146,
    floralwhite: 16775920,
    forestgreen: 2263842,
    fuchsia: 16711935,
    gainsboro: 14474460,
    ghostwhite: 16316671,
    gold: 16766720,
    goldenrod: 14329120,
    gray: 8421504,
    green: 32768,
    greenyellow: 11403055,
    grey: 8421504,
    honeydew: 15794160,
    hotpink: 16738740,
    indianred: 13458524,
    indigo: 4915330,
    ivory: 16777200,
    khaki: 15787660,
    lavender: 15132410,
    lavenderblush: 16773365,
    lawngreen: 8190976,
    lemonchiffon: 16775885,
    lightblue: 11393254,
    lightcoral: 15761536,
    lightcyan: 14745599,
    lightgoldenrodyellow: 16448210,
    lightgray: 13882323,
    lightgreen: 9498256,
    lightgrey: 13882323,
    lightpink: 16758465,
    lightsalmon: 16752762,
    lightseagreen: 2142890,
    lightskyblue: 8900346,
    lightslategray: 7833753,
    lightslategrey: 7833753,
    lightsteelblue: 11584734,
    lightyellow: 16777184,
    lime: 65280,
    limegreen: 3329330,
    linen: 16445670,
    magenta: 16711935,
    maroon: 8388608,
    mediumaquamarine: 6737322,
    mediumblue: 205,
    mediumorchid: 12211667,
    mediumpurple: 9662683,
    mediumseagreen: 3978097,
    mediumslateblue: 8087790,
    mediumspringgreen: 64154,
    mediumturquoise: 4772300,
    mediumvioletred: 13047173,
    midnightblue: 1644912,
    mintcream: 16121850,
    mistyrose: 16770273,
    moccasin: 16770229,
    navajowhite: 16768685,
    navy: 128,
    oldlace: 16643558,
    olive: 8421376,
    olivedrab: 7048739,
    orange: 16753920,
    orangered: 16729344,
    orchid: 14315734,
    palegoldenrod: 15657130,
    palegreen: 10025880,
    paleturquoise: 11529966,
    palevioletred: 14381203,
    papayawhip: 16773077,
    peachpuff: 16767673,
    peru: 13468991,
    pink: 16761035,
    plum: 14524637,
    powderblue: 11591910,
    purple: 8388736,
    rebeccapurple: 6697881,
    red: 16711680,
    rosybrown: 12357519,
    royalblue: 4286945,
    saddlebrown: 9127187,
    salmon: 16416882,
    sandybrown: 16032864,
    seagreen: 3050327,
    seashell: 16774638,
    sienna: 10506797,
    silver: 12632256,
    skyblue: 8900331,
    slateblue: 6970061,
    slategray: 7372944,
    slategrey: 7372944,
    snow: 16775930,
    springgreen: 65407,
    steelblue: 4620980,
    tan: 13808780,
    teal: 32896,
    thistle: 14204888,
    tomato: 16737095,
    turquoise: 4251856,
    violet: 15631086,
    wheat: 16113331,
    white: 16777215,
    whitesmoke: 16119285,
    yellow: 16776960,
    yellowgreen: 10145074,
  };
XS(QS, gC, {
  copy(e) {
    return Object.assign(new this.constructor(), this, e);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: fC,
  formatHex: fC,
  formatHex8: pC,
  formatHsl: mC,
  formatRgb: hC,
  toString: hC,
});
function fC() {
  return this.rgb().formatHex();
}
function pC() {
  return this.rgb().formatHex8();
}
function mC() {
  return kC(this).formatHsl();
}
function hC() {
  return this.rgb().formatRgb();
}
function gC(e) {
  var t, n;
  return (
    (e = (e + ``).trim().toLowerCase()),
    (t = iC.exec(e))
      ? ((n = t[1].length),
        (t = parseInt(t[1], 16)),
        n === 6
          ? _C(t)
          : n === 3
            ? new xC(
                ((t >> 8) & 15) | ((t >> 4) & 240),
                ((t >> 4) & 15) | (t & 240),
                ((t & 15) << 4) | (t & 15),
                1,
              )
            : n === 8
              ? vC(
                  (t >> 24) & 255,
                  (t >> 16) & 255,
                  (t >> 8) & 255,
                  (t & 255) / 255,
                )
              : n === 4
                ? vC(
                    ((t >> 12) & 15) | ((t >> 8) & 240),
                    ((t >> 8) & 15) | ((t >> 4) & 240),
                    ((t >> 4) & 15) | (t & 240),
                    (((t & 15) << 4) | (t & 15)) / 255,
                  )
                : null)
      : (t = aC.exec(e))
        ? new xC(t[1], t[2], t[3], 1)
        : (t = oC.exec(e))
          ? new xC(
              (t[1] * 255) / 100,
              (t[2] * 255) / 100,
              (t[3] * 255) / 100,
              1,
            )
          : (t = sC.exec(e))
            ? vC(t[1], t[2], t[3], t[4])
            : (t = cC.exec(e))
              ? vC(
                  (t[1] * 255) / 100,
                  (t[2] * 255) / 100,
                  (t[3] * 255) / 100,
                  t[4],
                )
              : (t = lC.exec(e))
                ? OC(t[1], t[2] / 100, t[3] / 100, 1)
                : (t = uC.exec(e))
                  ? OC(t[1], t[2] / 100, t[3] / 100, t[4])
                  : dC.hasOwnProperty(e)
                    ? _C(dC[e])
                    : e === `transparent`
                      ? new xC(NaN, NaN, NaN, 0)
                      : null
  );
}
function _C(e) {
  return new xC((e >> 16) & 255, (e >> 8) & 255, e & 255, 1);
}
function vC(e, t, n, r) {
  return (r <= 0 && (e = t = n = NaN), new xC(e, t, n, r));
}
function yC(e) {
  return (
    e instanceof QS || (e = gC(e)),
    e ? ((e = e.rgb()), new xC(e.r, e.g, e.b, e.opacity)) : new xC()
  );
}
function bC(e, t, n, r) {
  return arguments.length === 1 ? yC(e) : new xC(e, t, n, r ?? 1);
}
function xC(e, t, n, r) {
  ((this.r = +e), (this.g = +t), (this.b = +n), (this.opacity = +r));
}
XS(
  xC,
  bC,
  ZS(QS, {
    brighter(e) {
      return (
        (e = e == null ? eC : eC ** +e),
        new xC(this.r * e, this.g * e, this.b * e, this.opacity)
      );
    },
    darker(e) {
      return (
        (e = e == null ? $S : $S ** +e),
        new xC(this.r * e, this.g * e, this.b * e, this.opacity)
      );
    },
    rgb() {
      return this;
    },
    clamp() {
      return new xC(EC(this.r), EC(this.g), EC(this.b), TC(this.opacity));
    },
    displayable() {
      return (
        -0.5 <= this.r &&
        this.r < 255.5 &&
        -0.5 <= this.g &&
        this.g < 255.5 &&
        -0.5 <= this.b &&
        this.b < 255.5 &&
        0 <= this.opacity &&
        this.opacity <= 1
      );
    },
    hex: SC,
    formatHex: SC,
    formatHex8: CC,
    formatRgb: wC,
    toString: wC,
  }),
);
function SC() {
  return `#${DC(this.r)}${DC(this.g)}${DC(this.b)}`;
}
function CC() {
  return `#${DC(this.r)}${DC(this.g)}${DC(this.b)}${DC((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function wC() {
  let e = TC(this.opacity);
  return `${e === 1 ? `rgb(` : `rgba(`}${EC(this.r)}, ${EC(this.g)}, ${EC(this.b)}${e === 1 ? `)` : `, ${e})`}`;
}
function TC(e) {
  return isNaN(e) ? 1 : Math.max(0, Math.min(1, e));
}
function EC(e) {
  return Math.max(0, Math.min(255, Math.round(e) || 0));
}
function DC(e) {
  return ((e = EC(e)), (e < 16 ? `0` : ``) + e.toString(16));
}
function OC(e, t, n, r) {
  return (
    r <= 0
      ? (e = t = n = NaN)
      : n <= 0 || n >= 1
        ? (e = t = NaN)
        : t <= 0 && (e = NaN),
    new jC(e, t, n, r)
  );
}
function kC(e) {
  if (e instanceof jC) return new jC(e.h, e.s, e.l, e.opacity);
  if ((e instanceof QS || (e = gC(e)), !e)) return new jC();
  if (e instanceof jC) return e;
  e = e.rgb();
  var t = e.r / 255,
    n = e.g / 255,
    r = e.b / 255,
    i = Math.min(t, n, r),
    a = Math.max(t, n, r),
    o = NaN,
    s = a - i,
    c = (a + i) / 2;
  return (
    s
      ? ((o =
          t === a
            ? (n - r) / s + (n < r) * 6
            : n === a
              ? (r - t) / s + 2
              : (t - n) / s + 4),
        (s /= c < 0.5 ? a + i : 2 - a - i),
        (o *= 60))
      : (s = c > 0 && c < 1 ? 0 : o),
    new jC(o, s, c, e.opacity)
  );
}
function AC(e, t, n, r) {
  return arguments.length === 1 ? kC(e) : new jC(e, t, n, r ?? 1);
}
function jC(e, t, n, r) {
  ((this.h = +e), (this.s = +t), (this.l = +n), (this.opacity = +r));
}
XS(
  jC,
  AC,
  ZS(QS, {
    brighter(e) {
      return (
        (e = e == null ? eC : eC ** +e),
        new jC(this.h, this.s, this.l * e, this.opacity)
      );
    },
    darker(e) {
      return (
        (e = e == null ? $S : $S ** +e),
        new jC(this.h, this.s, this.l * e, this.opacity)
      );
    },
    rgb() {
      var e = (this.h % 360) + (this.h < 0) * 360,
        t = isNaN(e) || isNaN(this.s) ? 0 : this.s,
        n = this.l,
        r = n + (n < 0.5 ? n : 1 - n) * t,
        i = 2 * n - r;
      return new xC(
        PC(e >= 240 ? e - 240 : e + 120, i, r),
        PC(e, i, r),
        PC(e < 120 ? e + 240 : e - 120, i, r),
        this.opacity,
      );
    },
    clamp() {
      return new jC(MC(this.h), NC(this.s), NC(this.l), TC(this.opacity));
    },
    displayable() {
      return (
        ((0 <= this.s && this.s <= 1) || isNaN(this.s)) &&
        0 <= this.l &&
        this.l <= 1 &&
        0 <= this.opacity &&
        this.opacity <= 1
      );
    },
    formatHsl() {
      let e = TC(this.opacity);
      return `${e === 1 ? `hsl(` : `hsla(`}${MC(this.h)}, ${NC(this.s) * 100}%, ${NC(this.l) * 100}%${e === 1 ? `)` : `, ${e})`}`;
    },
  }),
);
function MC(e) {
  return ((e = (e || 0) % 360), e < 0 ? e + 360 : e);
}
function NC(e) {
  return Math.max(0, Math.min(1, e || 0));
}
function PC(e, t, n) {
  return (
    (e < 60
      ? t + ((n - t) * e) / 60
      : e < 180
        ? n
        : e < 240
          ? t + ((n - t) * (240 - e)) / 60
          : t) * 255
  );
}
var FC = (e) => () => e;
function IC(e, t) {
  return function (n) {
    return e + n * t;
  };
}
function LC(e, t, n) {
  return (
    (e **= +n),
    (t = t ** +n - e),
    (n = 1 / n),
    function (r) {
      return (e + r * t) ** +n;
    }
  );
}
function RC(e) {
  return (e = +e) == 1
    ? zC
    : function (t, n) {
        return n - t ? LC(t, n, e) : FC(isNaN(t) ? n : t);
      };
}
function zC(e, t) {
  var n = t - e;
  return n ? IC(e, n) : FC(isNaN(e) ? t : e);
}
var BC = (function e(t) {
  var n = RC(t);
  function r(e, t) {
    var r = n((e = bC(e)).r, (t = bC(t)).r),
      i = n(e.g, t.g),
      a = n(e.b, t.b),
      o = zC(e.opacity, t.opacity);
    return function (t) {
      return (
        (e.r = r(t)), (e.g = i(t)), (e.b = a(t)), (e.opacity = o(t)), e + ``
      );
    };
  }
  return ((r.gamma = e), r);
})(1);
function VC(e, t) {
  t ||= [];
  var n = e ? Math.min(t.length, e.length) : 0,
    r = t.slice(),
    i;
  return function (a) {
    for (i = 0; i < n; ++i) r[i] = e[i] * (1 - a) + t[i] * a;
    return r;
  };
}
function HC(e) {
  return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
function UC(e, t) {
  for (
    var n = t ? t.length : 0,
      r = e ? Math.min(n, e.length) : 0,
      i = Array(r),
      a = Array(n),
      o = 0;
    o < r;
    ++o
  )
    i[o] = QC(e[o], t[o]);
  for (; o < n; ++o) a[o] = t[o];
  return function (e) {
    for (o = 0; o < r; ++o) a[o] = i[o](e);
    return a;
  };
}
function WC(e, t) {
  var n = new Date();
  return (
    (e = +e),
    (t = +t),
    function (r) {
      return (n.setTime(e * (1 - r) + t * r), n);
    }
  );
}
function GC(e, t) {
  return (
    (e = +e),
    (t = +t),
    function (n) {
      return e * (1 - n) + t * n;
    }
  );
}
function KC(e, t) {
  var n = {},
    r = {},
    i;
  for (i in ((typeof e == `object` && e) || (e = {}),
  (typeof t == `object` && t) || (t = {}),
  t))
    i in e ? (n[i] = QC(e[i], t[i])) : (r[i] = t[i]);
  return function (e) {
    for (i in n) r[i] = n[i](e);
    return r;
  };
}
var qC = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,
  JC = new RegExp(qC.source, `g`);
function YC(e) {
  return function () {
    return e;
  };
}
function XC(e) {
  return function (t) {
    return e(t) + ``;
  };
}
function ZC(e, t) {
  var n = (qC.lastIndex = JC.lastIndex = 0),
    r,
    i,
    a,
    o = -1,
    s = [],
    c = [];
  for (e += ``, t += ``; (r = qC.exec(e)) && (i = JC.exec(t));)
    ((a = i.index) > n &&
      ((a = t.slice(n, a)), s[o] ? (s[o] += a) : (s[++o] = a)),
      (r = r[0]) === (i = i[0])
        ? s[o]
          ? (s[o] += i)
          : (s[++o] = i)
        : ((s[++o] = null), c.push({ i: o, x: GC(r, i) })),
      (n = JC.lastIndex));
  return (
    n < t.length && ((a = t.slice(n)), s[o] ? (s[o] += a) : (s[++o] = a)),
    s.length < 2
      ? c[0]
        ? XC(c[0].x)
        : YC(t)
      : ((t = c.length),
        function (e) {
          for (var n = 0, r; n < t; ++n) s[(r = c[n]).i] = r.x(e);
          return s.join(``);
        })
  );
}
function QC(e, t) {
  var n = typeof t,
    r;
  return t == null || n === `boolean`
    ? FC(t)
    : (n === `number`
        ? GC
        : n === `string`
          ? (r = gC(t))
            ? ((t = r), BC)
            : ZC
          : t instanceof gC
            ? BC
            : t instanceof Date
              ? WC
              : HC(t)
                ? VC
                : Array.isArray(t)
                  ? UC
                  : (typeof t.valueOf != `function` &&
                        typeof t.toString != `function`) ||
                      isNaN(t)
                    ? KC
                    : GC)(e, t);
}
function $C(e, t) {
  return (
    (e = +e),
    (t = +t),
    function (n) {
      return Math.round(e * (1 - n) + t * n);
    }
  );
}
function ew(e, t) {
  t === void 0 && ((t = e), (e = QC));
  for (var n = 0, r = t.length - 1, i = t[0], a = Array(r < 0 ? 0 : r); n < r;)
    a[n] = e(i, (i = t[++n]));
  return function (e) {
    var t = Math.max(0, Math.min(r - 1, Math.floor((e *= r))));
    return a[t](e - t);
  };
}
function tw(e) {
  return function () {
    return e;
  };
}
function nw(e) {
  return +e;
}
var rw = [0, 1];
function iw(e) {
  return e;
}
function aw(e, t) {
  return (t -= e = +e)
    ? function (n) {
        return (n - e) / t;
      }
    : tw(isNaN(t) ? NaN : 0.5);
}
function ow(e, t) {
  var n;
  return (
    e > t && ((n = e), (e = t), (t = n)),
    function (n) {
      return Math.max(e, Math.min(t, n));
    }
  );
}
function sw(e, t, n) {
  var r = e[0],
    i = e[1],
    a = t[0],
    o = t[1];
  return (
    i < r ? ((r = aw(i, r)), (a = n(o, a))) : ((r = aw(r, i)), (a = n(a, o))),
    function (e) {
      return a(r(e));
    }
  );
}
function cw(e, t, n) {
  var r = Math.min(e.length, t.length) - 1,
    i = Array(r),
    a = Array(r),
    o = -1;
  for (
    e[r] < e[0] && ((e = e.slice().reverse()), (t = t.slice().reverse()));
    ++o < r;
  )
    ((i[o] = aw(e[o], e[o + 1])), (a[o] = n(t[o], t[o + 1])));
  return function (t) {
    var n = xS(e, t, 1, r) - 1;
    return a[n](i[n](t));
  };
}
function lw(e, t) {
  return t
    .domain(e.domain())
    .range(e.range())
    .interpolate(e.interpolate())
    .clamp(e.clamp())
    .unknown(e.unknown());
}
function uw() {
  var e = rw,
    t = rw,
    n = QC,
    r,
    i,
    a,
    o = iw,
    s,
    c,
    l;
  function u() {
    var n = Math.min(e.length, t.length);
    return (
      o !== iw && (o = ow(e[0], e[n - 1])),
      (s = n > 2 ? cw : sw),
      (c = l = null),
      d
    );
  }
  function d(i) {
    return i == null || isNaN((i = +i))
      ? a
      : (c ||= s(e.map(r), t, n))(r(o(i)));
  }
  return (
    (d.invert = function (n) {
      return o(i((l ||= s(t, e.map(r), GC))(n)));
    }),
    (d.domain = function (t) {
      return arguments.length ? ((e = Array.from(t, nw)), u()) : e.slice();
    }),
    (d.range = function (e) {
      return arguments.length ? ((t = Array.from(e)), u()) : t.slice();
    }),
    (d.rangeRound = function (e) {
      return ((t = Array.from(e)), (n = $C), u());
    }),
    (d.clamp = function (e) {
      return arguments.length ? ((o = e ? !0 : iw), u()) : o !== iw;
    }),
    (d.interpolate = function (e) {
      return arguments.length ? ((n = e), u()) : n;
    }),
    (d.unknown = function (e) {
      return arguments.length ? ((a = e), d) : a;
    }),
    function (e, t) {
      return ((r = e), (i = t), u());
    }
  );
}
function dw() {
  return uw()(iw, iw);
}
function fw(e) {
  return Math.abs((e = Math.round(e))) >= 1e21
    ? e.toLocaleString(`en`).replace(/,/g, ``)
    : e.toString(10);
}
function pw(e, t) {
  if (!isFinite(e) || e === 0) return null;
  var n = (e = t ? e.toExponential(t - 1) : e.toExponential()).indexOf(`e`),
    r = e.slice(0, n);
  return [r.length > 1 ? r[0] + r.slice(2) : r, +e.slice(n + 1)];
}
function mw(e) {
  return ((e = pw(Math.abs(e))), e ? e[1] : NaN);
}
function hw(e, t) {
  return function (n, r) {
    for (
      var i = n.length, a = [], o = 0, s = e[0], c = 0;
      i > 0 &&
      s > 0 &&
      (c + s + 1 > r && (s = Math.max(1, r - c)),
      a.push(n.substring((i -= s), i + s)),
      !((c += s + 1) > r));
    )
      s = e[(o = (o + 1) % e.length)];
    return a.reverse().join(t);
  };
}
function gw(e) {
  return function (t) {
    return t.replace(/[0-9]/g, function (t) {
      return e[+t];
    });
  };
}
var _w =
  /^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;
function vw(e) {
  if (!(t = _w.exec(e))) throw Error(`invalid format: ` + e);
  var t;
  return new yw({
    fill: t[1],
    align: t[2],
    sign: t[3],
    symbol: t[4],
    zero: t[5],
    width: t[6],
    comma: t[7],
    precision: t[8] && t[8].slice(1),
    trim: t[9],
    type: t[10],
  });
}
vw.prototype = yw.prototype;
function yw(e) {
  ((this.fill = e.fill === void 0 ? ` ` : e.fill + ``),
    (this.align = e.align === void 0 ? `>` : e.align + ``),
    (this.sign = e.sign === void 0 ? `-` : e.sign + ``),
    (this.symbol = e.symbol === void 0 ? `` : e.symbol + ``),
    (this.zero = !!e.zero),
    (this.width = e.width === void 0 ? void 0 : +e.width),
    (this.comma = !!e.comma),
    (this.precision = e.precision === void 0 ? void 0 : +e.precision),
    (this.trim = !!e.trim),
    (this.type = e.type === void 0 ? `` : e.type + ``));
}
yw.prototype.toString = function () {
  return (
    this.fill +
    this.align +
    this.sign +
    this.symbol +
    (this.zero ? `0` : ``) +
    (this.width === void 0 ? `` : Math.max(1, this.width | 0)) +
    (this.comma ? `,` : ``) +
    (this.precision === void 0 ? `` : `.` + Math.max(0, this.precision | 0)) +
    (this.trim ? `~` : ``) +
    this.type
  );
};
function bw(e) {
  out: for (var t = e.length, n = 1, r = -1, i; n < t; ++n)
    switch (e[n]) {
      case `.`:
        r = i = n;
        break;
      case `0`:
        (r === 0 && (r = n), (i = n));
        break;
      default:
        if (!+e[n]) break out;
        r > 0 && (r = 0);
    }
  return r > 0 ? e.slice(0, r) + e.slice(i + 1) : e;
}
var xw;
function Sw(e, t) {
  var n = pw(e, t);
  if (!n) return ((xw = void 0), e.toPrecision(t));
  var r = n[0],
    i = n[1],
    a = i - (xw = Math.max(-8, Math.min(8, Math.floor(i / 3))) * 3) + 1,
    o = r.length;
  return a === o
    ? r
    : a > o
      ? r + Array(a - o + 1).join(`0`)
      : a > 0
        ? r.slice(0, a) + `.` + r.slice(a)
        : `0.` + Array(1 - a).join(`0`) + pw(e, Math.max(0, t + a - 1))[0];
}
function Cw(e, t) {
  var n = pw(e, t);
  if (!n) return e + ``;
  var r = n[0],
    i = n[1];
  return i < 0
    ? `0.` + Array(-i).join(`0`) + r
    : r.length > i + 1
      ? r.slice(0, i + 1) + `.` + r.slice(i + 1)
      : r + Array(i - r.length + 2).join(`0`);
}
var ww = {
  "%": (e, t) => (e * 100).toFixed(t),
  b: (e) => Math.round(e).toString(2),
  c: (e) => e + ``,
  d: fw,
  e: (e, t) => e.toExponential(t),
  f: (e, t) => e.toFixed(t),
  g: (e, t) => e.toPrecision(t),
  o: (e) => Math.round(e).toString(8),
  p: (e, t) => Cw(e * 100, t),
  r: Cw,
  s: Sw,
  X: (e) => Math.round(e).toString(16).toUpperCase(),
  x: (e) => Math.round(e).toString(16),
};
function Tw(e) {
  return e;
}
var Ew = Array.prototype.map,
  Dw = [
    `y`,
    `z`,
    `a`,
    `f`,
    `p`,
    `n`,
    `µ`,
    `m`,
    ``,
    `k`,
    `M`,
    `G`,
    `T`,
    `P`,
    `E`,
    `Z`,
    `Y`,
  ];
function Ow(e) {
  var t =
      e.grouping === void 0 || e.thousands === void 0
        ? Tw
        : hw(Ew.call(e.grouping, Number), e.thousands + ``),
    n = e.currency === void 0 ? `` : e.currency[0] + ``,
    r = e.currency === void 0 ? `` : e.currency[1] + ``,
    i = e.decimal === void 0 ? `.` : e.decimal + ``,
    a = e.numerals === void 0 ? Tw : gw(Ew.call(e.numerals, String)),
    o = e.percent === void 0 ? `%` : e.percent + ``,
    s = e.minus === void 0 ? `−` : e.minus + ``,
    c = e.nan === void 0 ? `NaN` : e.nan + ``;
  function l(e, l) {
    e = vw(e);
    var u = e.fill,
      d = e.align,
      f = e.sign,
      p = e.symbol,
      m = e.zero,
      h = e.width,
      g = e.comma,
      _ = e.precision,
      v = e.trim,
      y = e.type;
    (y === `n`
      ? ((g = !0), (y = `g`))
      : ww[y] || (_ === void 0 && (_ = 12), (v = !0), (y = `g`)),
      (m || (u === `0` && d === `=`)) && ((m = !0), (u = `0`), (d = `=`)));
    var b =
        (l && l.prefix !== void 0 ? l.prefix : ``) +
        (p === `$`
          ? n
          : p === `#` && /[boxX]/.test(y)
            ? `0` + y.toLowerCase()
            : ``),
      x =
        (p === `$` ? r : /[%p]/.test(y) ? o : ``) +
        (l && l.suffix !== void 0 ? l.suffix : ``),
      S = ww[y],
      C = /[defgprs%]/.test(y);
    _ =
      _ === void 0
        ? 6
        : /[gprs]/.test(y)
          ? Math.max(1, Math.min(21, _))
          : Math.max(0, Math.min(20, _));
    function w(e) {
      var n = b,
        r = x,
        o,
        l,
        p;
      if (y === `c`) ((r = S(e) + r), (e = ``));
      else {
        e = +e;
        var w = e < 0 || 1 / e < 0;
        if (
          ((e = isNaN(e) ? c : S(Math.abs(e), _)),
          v && (e = bw(e)),
          w && +e == 0 && f !== `+` && (w = !1),
          (n = (w ? (f === `(` ? f : s) : f === `-` || f === `(` ? `` : f) + n),
          (r =
            (y === `s` && !isNaN(e) && xw !== void 0 ? Dw[8 + xw / 3] : ``) +
            r +
            (w && f === `(` ? `)` : ``)),
          C)
        ) {
          for (o = -1, l = e.length; ++o < l;)
            if (((p = e.charCodeAt(o)), 48 > p || p > 57)) {
              ((r = (p === 46 ? i + e.slice(o + 1) : e.slice(o)) + r),
                (e = e.slice(0, o)));
              break;
            }
        }
      }
      g && !m && (e = t(e, 1 / 0));
      var T = n.length + e.length + r.length,
        E = T < h ? Array(h - T + 1).join(u) : ``;
      switch (
        (g && m && ((e = t(E + e, E.length ? h - r.length : 1 / 0)), (E = ``)),
        d)
      ) {
        case `<`:
          e = n + e + r + E;
          break;
        case `=`:
          e = n + E + e + r;
          break;
        case `^`:
          e = E.slice(0, (T = E.length >> 1)) + n + e + r + E.slice(T);
          break;
        default:
          e = E + n + e + r;
      }
      return a(e);
    }
    return (
      (w.toString = function () {
        return e + ``;
      }),
      w
    );
  }
  function u(e, t) {
    var n = Math.max(-8, Math.min(8, Math.floor(mw(t) / 3))) * 3,
      r = 10 ** -n,
      i = l(((e = vw(e)), (e.type = `f`), e), { suffix: Dw[8 + n / 3] });
    return function (e) {
      return i(r * e);
    };
  }
  return { format: l, formatPrefix: u };
}
var kw, Aw, jw;
Mw({ thousands: `,`, grouping: [3], currency: [`$`, ``] });
function Mw(e) {
  return ((kw = Ow(e)), (Aw = kw.format), (jw = kw.formatPrefix), kw);
}
function Nw(e) {
  return Math.max(0, -mw(Math.abs(e)));
}
function Pw(e, t) {
  return Math.max(
    0,
    Math.max(-8, Math.min(8, Math.floor(mw(t) / 3))) * 3 - mw(Math.abs(e)),
  );
}
function Fw(e, t) {
  return (
    (e = Math.abs(e)), (t = Math.abs(t) - e), Math.max(0, mw(t) - mw(e)) + 1
  );
}
function Iw(e, t, n, r) {
  var i = FS(e, t, n),
    a;
  switch (((r = vw(r ?? `,f`)), r.type)) {
    case `s`:
      var o = Math.max(Math.abs(e), Math.abs(t));
      return (
        r.precision == null && !isNaN((a = Pw(i, o))) && (r.precision = a),
        jw(r, o)
      );
    case ``:
    case `e`:
    case `g`:
    case `p`:
    case `r`:
      r.precision == null &&
        !isNaN((a = Fw(i, Math.max(Math.abs(e), Math.abs(t))))) &&
        (r.precision = a - (r.type === `e`));
      break;
    case `f`:
    case `%`:
      r.precision == null &&
        !isNaN((a = Nw(i))) &&
        (r.precision = a - (r.type === `%`) * 2);
  }
  return Aw(r);
}
function Lw(e) {
  var t = e.domain;
  return (
    (e.ticks = function (e) {
      var n = t();
      return NS(n[0], n[n.length - 1], e ?? 10);
    }),
    (e.tickFormat = function (e, n) {
      var r = t();
      return Iw(r[0], r[r.length - 1], e ?? 10, n);
    }),
    (e.nice = function (n) {
      n ??= 10;
      var r = t(),
        i = 0,
        a = r.length - 1,
        o = r[i],
        s = r[a],
        c,
        l,
        u = 10;
      for (
        s < o && ((l = o), (o = s), (s = l), (l = i), (i = a), (a = l));
        u-- > 0;
      ) {
        if (((l = PS(o, s, n)), l === c)) return ((r[i] = o), (r[a] = s), t(r));
        if (l > 0) ((o = Math.floor(o / l) * l), (s = Math.ceil(s / l) * l));
        else if (l < 0)
          ((o = Math.ceil(o * l) / l), (s = Math.floor(s * l) / l));
        else break;
        c = l;
      }
      return e;
    }),
    e
  );
}
function Rw() {
  var e = dw();
  return (
    (e.copy = function () {
      return lw(e, Rw());
    }),
    US.apply(e, arguments),
    Lw(e)
  );
}
function zw(e) {
  var t;
  function n(e) {
    return e == null || isNaN((e = +e)) ? t : e;
  }
  return (
    (n.invert = n),
    (n.domain = n.range =
      function (t) {
        return arguments.length ? ((e = Array.from(t, nw)), n) : e.slice();
      }),
    (n.unknown = function (e) {
      return arguments.length ? ((t = e), n) : t;
    }),
    (n.copy = function () {
      return zw(e).unknown(t);
    }),
    (e = arguments.length ? Array.from(e, nw) : [0, 1]),
    Lw(n)
  );
}
function Bw(e, t) {
  e = e.slice();
  var n = 0,
    r = e.length - 1,
    i = e[n],
    a = e[r],
    o;
  return (
    a < i && ((o = n), (n = r), (r = o), (o = i), (i = a), (a = o)),
    (e[n] = t.floor(i)),
    (e[r] = t.ceil(a)),
    e
  );
}
function Vw(e) {
  return Math.log(e);
}
function Hw(e) {
  return Math.exp(e);
}
function Uw(e) {
  return -Math.log(-e);
}
function Ww(e) {
  return -Math.exp(-e);
}
function Gw(e) {
  return isFinite(e) ? +(`1e` + e) : e < 0 ? 0 : e;
}
function Kw(e) {
  return e === 10 ? Gw : e === Math.E ? Math.exp : (t) => e ** +t;
}
function qw(e) {
  return e === Math.E
    ? Math.log
    : (e === 10 && Math.log10) ||
        (e === 2 && Math.log2) ||
        ((e = Math.log(e)), (t) => Math.log(t) / e);
}
function Jw(e) {
  return (t, n) => -e(-t, n);
}
function Yw(e) {
  let t = e(Vw, Hw),
    n = t.domain,
    r = 10,
    i,
    a;
  function o() {
    return (
      (i = qw(r)),
      (a = Kw(r)),
      n()[0] < 0 ? ((i = Jw(i)), (a = Jw(a)), e(Uw, Ww)) : e(Vw, Hw),
      t
    );
  }
  return (
    (t.base = function (e) {
      return arguments.length ? ((r = +e), o()) : r;
    }),
    (t.domain = function (e) {
      return arguments.length ? (n(e), o()) : n();
    }),
    (t.ticks = (e) => {
      let t = n(),
        o = t[0],
        s = t[t.length - 1],
        c = s < o;
      c && ([o, s] = [s, o]);
      let l = i(o),
        u = i(s),
        d,
        f,
        p = e == null ? 10 : +e,
        m = [];
      if (!(r % 1) && u - l < p) {
        if (((l = Math.floor(l)), (u = Math.ceil(u)), o > 0)) {
          for (; l <= u; ++l)
            for (d = 1; d < r; ++d)
              if (((f = l < 0 ? d / a(-l) : d * a(l)), !(f < o))) {
                if (f > s) break;
                m.push(f);
              }
        } else
          for (; l <= u; ++l)
            for (d = r - 1; d >= 1; --d)
              if (((f = l > 0 ? d / a(-l) : d * a(l)), !(f < o))) {
                if (f > s) break;
                m.push(f);
              }
        m.length * 2 < p && (m = NS(o, s, p));
      } else m = NS(l, u, Math.min(u - l, p)).map(a);
      return c ? m.reverse() : m;
    }),
    (t.tickFormat = (e, n) => {
      if (
        ((e ??= 10),
        (n ??= r === 10 ? `s` : `,`),
        typeof n != `function` &&
          (!(r % 1) && (n = vw(n)).precision == null && (n.trim = !0),
          (n = Aw(n))),
        e === 1 / 0)
      )
        return n;
      let o = Math.max(1, (r * e) / t.ticks().length);
      return (e) => {
        let t = e / a(Math.round(i(e)));
        return (t * r < r - 0.5 && (t *= r), t <= o ? n(e) : ``);
      };
    }),
    (t.nice = () =>
      n(
        Bw(n(), {
          floor: (e) => a(Math.floor(i(e))),
          ceil: (e) => a(Math.ceil(i(e))),
        }),
      )),
    t
  );
}
function Xw() {
  let e = Yw(uw()).domain([1, 10]);
  return (
    (e.copy = () => lw(e, Xw()).base(e.base())), US.apply(e, arguments), e
  );
}
function Zw(e) {
  return function (t) {
    return Math.sign(t) * Math.log1p(Math.abs(t / e));
  };
}
function Qw(e) {
  return function (t) {
    return Math.sign(t) * Math.expm1(Math.abs(t)) * e;
  };
}
function $w(e) {
  var t = 1,
    n = e(Zw(t), Qw(t));
  return (
    (n.constant = function (n) {
      return arguments.length ? e(Zw((t = +n)), Qw(t)) : t;
    }),
    Lw(n)
  );
}
function eT() {
  var e = $w(uw());
  return (
    (e.copy = function () {
      return lw(e, eT()).constant(e.constant());
    }),
    US.apply(e, arguments)
  );
}
function tT(e) {
  return function (t) {
    return t < 0 ? -((-t) ** +e) : t ** +e;
  };
}
function nT(e) {
  return e < 0 ? -Math.sqrt(-e) : Math.sqrt(e);
}
function rT(e) {
  return e < 0 ? -e * e : e * e;
}
function iT(e) {
  var t = e(iw, iw),
    n = 1;
  function r() {
    return n === 1 ? e(iw, iw) : n === 0.5 ? e(nT, rT) : e(tT(n), tT(1 / n));
  }
  return (
    (t.exponent = function (e) {
      return arguments.length ? ((n = +e), r()) : n;
    }),
    Lw(t)
  );
}
function aT() {
  var e = iT(uw());
  return (
    (e.copy = function () {
      return lw(e, aT()).exponent(e.exponent());
    }),
    US.apply(e, arguments),
    e
  );
}
function oT() {
  return aT.apply(null, arguments).exponent(0.5);
}
function sT(e) {
  return Math.sign(e) * e * e;
}
function cT(e) {
  return Math.sign(e) * Math.sqrt(Math.abs(e));
}
function lT() {
  var e = dw(),
    t = [0, 1],
    n = !1,
    r;
  function i(t) {
    var i = cT(e(t));
    return isNaN(i) ? r : n ? Math.round(i) : i;
  }
  return (
    (i.invert = function (t) {
      return e.invert(sT(t));
    }),
    (i.domain = function (t) {
      return arguments.length ? (e.domain(t), i) : e.domain();
    }),
    (i.range = function (n) {
      return arguments.length
        ? (e.range((t = Array.from(n, nw)).map(sT)), i)
        : t.slice();
    }),
    (i.rangeRound = function (e) {
      return i.range(e).round(!0);
    }),
    (i.round = function (e) {
      return arguments.length ? ((n = !!e), i) : n;
    }),
    (i.clamp = function (t) {
      return arguments.length ? (e.clamp(t), i) : e.clamp();
    }),
    (i.unknown = function (e) {
      return arguments.length ? ((r = e), i) : r;
    }),
    (i.copy = function () {
      return lT(e.domain(), t).round(n).clamp(e.clamp()).unknown(r);
    }),
    US.apply(i, arguments),
    Lw(i)
  );
}
function uT() {
  var e = [],
    t = [],
    n = [],
    r;
  function i() {
    var r = 0,
      i = Math.max(1, t.length);
    for (n = Array(i - 1); ++r < i;) n[r - 1] = VS(e, r / i);
    return a;
  }
  function a(e) {
    return e == null || isNaN((e = +e)) ? r : t[xS(n, e)];
  }
  return (
    (a.invertExtent = function (r) {
      var i = t.indexOf(r);
      return i < 0
        ? [NaN, NaN]
        : [i > 0 ? n[i - 1] : e[0], i < n.length ? n[i] : e[e.length - 1]];
    }),
    (a.domain = function (t) {
      if (!arguments.length) return e.slice();
      e = [];
      for (let n of t) n != null && !isNaN((n = +n)) && e.push(n);
      return (e.sort(mS), i());
    }),
    (a.range = function (e) {
      return arguments.length ? ((t = Array.from(e)), i()) : t.slice();
    }),
    (a.unknown = function (e) {
      return arguments.length ? ((r = e), a) : r;
    }),
    (a.quantiles = function () {
      return n.slice();
    }),
    (a.copy = function () {
      return uT().domain(e).range(t).unknown(r);
    }),
    US.apply(a, arguments)
  );
}
function dT() {
  var e = 0,
    t = 1,
    n = 1,
    r = [0.5],
    i = [0, 1],
    a;
  function o(e) {
    return e != null && e <= e ? i[xS(r, e, 0, n)] : a;
  }
  function s() {
    var i = -1;
    for (r = Array(n); ++i < n;) r[i] = ((i + 1) * t - (i - n) * e) / (n + 1);
    return o;
  }
  return (
    (o.domain = function (n) {
      return arguments.length
        ? (([e, t] = n), (e = +e), (t = +t), s())
        : [e, t];
    }),
    (o.range = function (e) {
      return arguments.length
        ? ((n = (i = Array.from(e)).length - 1), s())
        : i.slice();
    }),
    (o.invertExtent = function (a) {
      var o = i.indexOf(a);
      return o < 0
        ? [NaN, NaN]
        : o < 1
          ? [e, r[0]]
          : o >= n
            ? [r[n - 1], t]
            : [r[o - 1], r[o]];
    }),
    (o.unknown = function (e) {
      return (arguments.length && (a = e), o);
    }),
    (o.thresholds = function () {
      return r.slice();
    }),
    (o.copy = function () {
      return dT().domain([e, t]).range(i).unknown(a);
    }),
    US.apply(Lw(o), arguments)
  );
}
function fT() {
  var e = [0.5],
    t = [0, 1],
    n,
    r = 1;
  function i(i) {
    return i != null && i <= i ? t[xS(e, i, 0, r)] : n;
  }
  return (
    (i.domain = function (n) {
      return arguments.length
        ? ((e = Array.from(n)), (r = Math.min(e.length, t.length - 1)), i)
        : e.slice();
    }),
    (i.range = function (n) {
      return arguments.length
        ? ((t = Array.from(n)), (r = Math.min(e.length, t.length - 1)), i)
        : t.slice();
    }),
    (i.invertExtent = function (n) {
      var r = t.indexOf(n);
      return [e[r - 1], e[r]];
    }),
    (i.unknown = function (e) {
      return arguments.length ? ((n = e), i) : n;
    }),
    (i.copy = function () {
      return fT().domain(e).range(t).unknown(n);
    }),
    US.apply(i, arguments)
  );
}
var pT = new Date(),
  mT = new Date();
function hT(e, t, n, r) {
  function i(t) {
    return (e((t = arguments.length === 0 ? new Date() : new Date(+t))), t);
  }
  return (
    (i.floor = (t) => (e((t = new Date(+t))), t)),
    (i.ceil = (n) => (e((n = new Date(n - 1))), t(n, 1), e(n), n)),
    (i.round = (e) => {
      let t = i(e),
        n = i.ceil(e);
      return e - t < n - e ? t : n;
    }),
    (i.offset = (e, n) => (
      t((e = new Date(+e)), n == null ? 1 : Math.floor(n)),
      e
    )),
    (i.range = (n, r, a) => {
      let o = [];
      if (
        ((n = i.ceil(n)),
        (a = a == null ? 1 : Math.floor(a)),
        !(n < r) || !(a > 0))
      )
        return o;
      let s;
      do (o.push((s = new Date(+n))), t(n, a), e(n));
      while (s < n && n < r);
      return o;
    }),
    (i.filter = (n) =>
      hT(
        (t) => {
          if (t >= t) for (; e(t), !n(t);) t.setTime(t - 1);
        },
        (e, r) => {
          if (e >= e) {
            if (r < 0) for (; ++r <= 0;) for (; t(e, -1), !n(e););
            else for (; --r >= 0;) for (; t(e, 1), !n(e););
          }
        },
      )),
    n &&
      ((i.count = (t, r) => (
        pT.setTime(+t),
        mT.setTime(+r),
        e(pT),
        e(mT),
        Math.floor(n(pT, mT))
      )),
      (i.every = (e) => (
        (e = Math.floor(e)),
        !isFinite(e) || !(e > 0)
          ? null
          : e > 1
            ? i.filter(
                r ? (t) => r(t) % e === 0 : (t) => i.count(0, t) % e === 0,
              )
            : i
      ))),
    i
  );
}
var gT = hT(
  () => {},
  (e, t) => {
    e.setTime(+e + t);
  },
  (e, t) => t - e,
);
((gT.every = (e) => (
  (e = Math.floor(e)),
  !isFinite(e) || !(e > 0)
    ? null
    : e > 1
      ? hT(
          (t) => {
            t.setTime(Math.floor(t / e) * e);
          },
          (t, n) => {
            t.setTime(+t + n * e);
          },
          (t, n) => (n - t) / e,
        )
      : gT
)),
  gT.range);
var _T = 1e3,
  vT = _T * 60,
  yT = vT * 60,
  bT = yT * 24,
  xT = bT * 7,
  ST = bT * 30,
  CT = bT * 365,
  wT = hT(
    (e) => {
      e.setTime(e - e.getMilliseconds());
    },
    (e, t) => {
      e.setTime(+e + t * _T);
    },
    (e, t) => (t - e) / _T,
    (e) => e.getUTCSeconds(),
  );
wT.range;
var TT = hT(
  (e) => {
    e.setTime(e - e.getMilliseconds() - e.getSeconds() * _T);
  },
  (e, t) => {
    e.setTime(+e + t * vT);
  },
  (e, t) => (t - e) / vT,
  (e) => e.getMinutes(),
);
TT.range;
var ET = hT(
  (e) => {
    e.setUTCSeconds(0, 0);
  },
  (e, t) => {
    e.setTime(+e + t * vT);
  },
  (e, t) => (t - e) / vT,
  (e) => e.getUTCMinutes(),
);
ET.range;
var DT = hT(
  (e) => {
    e.setTime(
      e - e.getMilliseconds() - e.getSeconds() * _T - e.getMinutes() * vT,
    );
  },
  (e, t) => {
    e.setTime(+e + t * yT);
  },
  (e, t) => (t - e) / yT,
  (e) => e.getHours(),
);
DT.range;
var OT = hT(
  (e) => {
    e.setUTCMinutes(0, 0, 0);
  },
  (e, t) => {
    e.setTime(+e + t * yT);
  },
  (e, t) => (t - e) / yT,
  (e) => e.getUTCHours(),
);
OT.range;
var kT = hT(
  (e) => e.setHours(0, 0, 0, 0),
  (e, t) => e.setDate(e.getDate() + t),
  (e, t) => (t - e - (t.getTimezoneOffset() - e.getTimezoneOffset()) * vT) / bT,
  (e) => e.getDate() - 1,
);
kT.range;
var AT = hT(
  (e) => {
    e.setUTCHours(0, 0, 0, 0);
  },
  (e, t) => {
    e.setUTCDate(e.getUTCDate() + t);
  },
  (e, t) => (t - e) / bT,
  (e) => e.getUTCDate() - 1,
);
AT.range;
var jT = hT(
  (e) => {
    e.setUTCHours(0, 0, 0, 0);
  },
  (e, t) => {
    e.setUTCDate(e.getUTCDate() + t);
  },
  (e, t) => (t - e) / bT,
  (e) => Math.floor(e / bT),
);
jT.range;
function MT(e) {
  return hT(
    (t) => {
      (t.setDate(t.getDate() - ((t.getDay() + 7 - e) % 7)),
        t.setHours(0, 0, 0, 0));
    },
    (e, t) => {
      e.setDate(e.getDate() + t * 7);
    },
    (e, t) =>
      (t - e - (t.getTimezoneOffset() - e.getTimezoneOffset()) * vT) / xT,
  );
}
var NT = MT(0),
  PT = MT(1),
  FT = MT(2),
  IT = MT(3),
  LT = MT(4),
  RT = MT(5),
  zT = MT(6);
(NT.range, PT.range, FT.range, IT.range, LT.range, RT.range, zT.range);
function BT(e) {
  return hT(
    (t) => {
      (t.setUTCDate(t.getUTCDate() - ((t.getUTCDay() + 7 - e) % 7)),
        t.setUTCHours(0, 0, 0, 0));
    },
    (e, t) => {
      e.setUTCDate(e.getUTCDate() + t * 7);
    },
    (e, t) => (t - e) / xT,
  );
}
var VT = BT(0),
  HT = BT(1),
  UT = BT(2),
  WT = BT(3),
  GT = BT(4),
  KT = BT(5),
  qT = BT(6);
(VT.range, HT.range, UT.range, WT.range, GT.range, KT.range, qT.range);
var JT = hT(
  (e) => {
    (e.setDate(1), e.setHours(0, 0, 0, 0));
  },
  (e, t) => {
    e.setMonth(e.getMonth() + t);
  },
  (e, t) =>
    t.getMonth() - e.getMonth() + (t.getFullYear() - e.getFullYear()) * 12,
  (e) => e.getMonth(),
);
JT.range;
var YT = hT(
  (e) => {
    (e.setUTCDate(1), e.setUTCHours(0, 0, 0, 0));
  },
  (e, t) => {
    e.setUTCMonth(e.getUTCMonth() + t);
  },
  (e, t) =>
    t.getUTCMonth() -
    e.getUTCMonth() +
    (t.getUTCFullYear() - e.getUTCFullYear()) * 12,
  (e) => e.getUTCMonth(),
);
YT.range;
var XT = hT(
  (e) => {
    (e.setMonth(0, 1), e.setHours(0, 0, 0, 0));
  },
  (e, t) => {
    e.setFullYear(e.getFullYear() + t);
  },
  (e, t) => t.getFullYear() - e.getFullYear(),
  (e) => e.getFullYear(),
);
((XT.every = (e) =>
  !isFinite((e = Math.floor(e))) || !(e > 0)
    ? null
    : hT(
        (t) => {
          (t.setFullYear(Math.floor(t.getFullYear() / e) * e),
            t.setMonth(0, 1),
            t.setHours(0, 0, 0, 0));
        },
        (t, n) => {
          t.setFullYear(t.getFullYear() + n * e);
        },
      )),
  XT.range);
var ZT = hT(
  (e) => {
    (e.setUTCMonth(0, 1), e.setUTCHours(0, 0, 0, 0));
  },
  (e, t) => {
    e.setUTCFullYear(e.getUTCFullYear() + t);
  },
  (e, t) => t.getUTCFullYear() - e.getUTCFullYear(),
  (e) => e.getUTCFullYear(),
);
((ZT.every = (e) =>
  !isFinite((e = Math.floor(e))) || !(e > 0)
    ? null
    : hT(
        (t) => {
          (t.setUTCFullYear(Math.floor(t.getUTCFullYear() / e) * e),
            t.setUTCMonth(0, 1),
            t.setUTCHours(0, 0, 0, 0));
        },
        (t, n) => {
          t.setUTCFullYear(t.getUTCFullYear() + n * e);
        },
      )),
  ZT.range);
function QT(e, t, n, r, i, a) {
  let o = [
    [wT, 1, _T],
    [wT, 5, 5 * _T],
    [wT, 15, 15 * _T],
    [wT, 30, 30 * _T],
    [a, 1, vT],
    [a, 5, 5 * vT],
    [a, 15, 15 * vT],
    [a, 30, 30 * vT],
    [i, 1, yT],
    [i, 3, 3 * yT],
    [i, 6, 6 * yT],
    [i, 12, 12 * yT],
    [r, 1, bT],
    [r, 2, 2 * bT],
    [n, 1, xT],
    [t, 1, ST],
    [t, 3, 3 * ST],
    [e, 1, CT],
  ];
  function s(e, t, n) {
    let r = t < e;
    r && ([e, t] = [t, e]);
    let i = n && typeof n.range == `function` ? n : c(e, t, n),
      a = i ? i.range(e, +t + 1) : [];
    return r ? a.reverse() : a;
  }
  function c(t, n, r) {
    let i = Math.abs(n - t) / r,
      a = gS(([, , e]) => e).right(o, i);
    if (a === o.length) return e.every(FS(t / CT, n / CT, r));
    if (a === 0) return gT.every(Math.max(FS(t, n, r), 1));
    let [s, c] = o[i / o[a - 1][2] < o[a][2] / i ? a - 1 : a];
    return s.every(c);
  }
  return [s, c];
}
var [$T, eE] = QT(ZT, YT, VT, jT, OT, ET),
  [tE, nE] = QT(XT, JT, NT, kT, DT, TT);
function rE(e) {
  if (0 <= e.y && e.y < 100) {
    var t = new Date(-1, e.m, e.d, e.H, e.M, e.S, e.L);
    return (t.setFullYear(e.y), t);
  }
  return new Date(e.y, e.m, e.d, e.H, e.M, e.S, e.L);
}
function iE(e) {
  if (0 <= e.y && e.y < 100) {
    var t = new Date(Date.UTC(-1, e.m, e.d, e.H, e.M, e.S, e.L));
    return (t.setUTCFullYear(e.y), t);
  }
  return new Date(Date.UTC(e.y, e.m, e.d, e.H, e.M, e.S, e.L));
}
function aE(e, t, n) {
  return { y: e, m: t, d: n, H: 0, M: 0, S: 0, L: 0 };
}
function oE(e) {
  var t = e.dateTime,
    n = e.date,
    r = e.time,
    i = e.periods,
    a = e.days,
    o = e.shortDays,
    s = e.months,
    c = e.shortMonths,
    l = fE(i),
    u = pE(i),
    d = fE(a),
    f = pE(a),
    p = fE(o),
    m = pE(o),
    h = fE(s),
    g = pE(s),
    _ = fE(c),
    v = pE(c),
    y = {
      a: j,
      A: ne,
      b: re,
      B: ie,
      c: null,
      d: PE,
      e: PE,
      f: zE,
      g: XE,
      G: QE,
      H: FE,
      I: IE,
      j: LE,
      L: RE,
      m: BE,
      M: VE,
      p: ae,
      q: oe,
      Q: xD,
      s: SD,
      S: HE,
      u: UE,
      U: WE,
      V: KE,
      w: qE,
      W: JE,
      x: null,
      X: null,
      y: YE,
      Y: ZE,
      Z: $E,
      "%": bD,
    },
    b = {
      a: se,
      A: ce,
      b: le,
      B: ue,
      c: null,
      d: eD,
      e: eD,
      f: aD,
      g: gD,
      G: vD,
      H: tD,
      I: nD,
      j: rD,
      L: iD,
      m: oD,
      M: sD,
      p: de,
      q: fe,
      Q: xD,
      s: SD,
      S: cD,
      u: lD,
      U: uD,
      V: fD,
      w: pD,
      W: mD,
      x: null,
      X: null,
      y: hD,
      Y: _D,
      Z: yD,
      "%": bD,
    },
    x = {
      a: E,
      A: D,
      b: O,
      B: k,
      c: A,
      d: wE,
      e: wE,
      f: AE,
      g: bE,
      G: yE,
      H: EE,
      I: EE,
      j: TE,
      L: kE,
      m: CE,
      M: DE,
      p: T,
      q: SE,
      Q: ME,
      s: NE,
      S: OE,
      u: hE,
      U: gE,
      V: _E,
      w: mE,
      W: vE,
      x: ee,
      X: te,
      y: bE,
      Y: yE,
      Z: xE,
      "%": jE,
    };
  ((y.x = S(n, y)),
    (y.X = S(r, y)),
    (y.c = S(t, y)),
    (b.x = S(n, b)),
    (b.X = S(r, b)),
    (b.c = S(t, b)));
  function S(e, t) {
    return function (n) {
      var r = [],
        i = -1,
        a = 0,
        o = e.length,
        s,
        c,
        l;
      for (n instanceof Date || (n = new Date(+n)); ++i < o;)
        e.charCodeAt(i) === 37 &&
          (r.push(e.slice(a, i)),
          (c = sE[(s = e.charAt(++i))]) == null
            ? (c = s === `e` ? ` ` : `0`)
            : (s = e.charAt(++i)),
          (l = t[s]) && (s = l(n, c)),
          r.push(s),
          (a = i + 1));
      return (r.push(e.slice(a, i)), r.join(``));
    };
  }
  function C(e, t) {
    return function (n) {
      var r = aE(1900, void 0, 1),
        i = w(r, e, (n += ``), 0),
        a,
        o;
      if (i != n.length) return null;
      if (`Q` in r) return new Date(r.Q);
      if (`s` in r) return new Date(r.s * 1e3 + (`L` in r ? r.L : 0));
      if (
        (t && !(`Z` in r) && (r.Z = 0),
        `p` in r && (r.H = (r.H % 12) + r.p * 12),
        r.m === void 0 && (r.m = `q` in r ? r.q : 0),
        `V` in r)
      ) {
        if (r.V < 1 || r.V > 53) return null;
        (`w` in r || (r.w = 1),
          `Z` in r
            ? ((a = iE(aE(r.y, 0, 1))),
              (o = a.getUTCDay()),
              (a = o > 4 || o === 0 ? HT.ceil(a) : HT(a)),
              (a = AT.offset(a, (r.V - 1) * 7)),
              (r.y = a.getUTCFullYear()),
              (r.m = a.getUTCMonth()),
              (r.d = a.getUTCDate() + ((r.w + 6) % 7)))
            : ((a = rE(aE(r.y, 0, 1))),
              (o = a.getDay()),
              (a = o > 4 || o === 0 ? PT.ceil(a) : PT(a)),
              (a = kT.offset(a, (r.V - 1) * 7)),
              (r.y = a.getFullYear()),
              (r.m = a.getMonth()),
              (r.d = a.getDate() + ((r.w + 6) % 7))));
      } else
        (`W` in r || `U` in r) &&
          (`w` in r || (r.w = `u` in r ? r.u % 7 : +(`W` in r)),
          (o =
            `Z` in r
              ? iE(aE(r.y, 0, 1)).getUTCDay()
              : rE(aE(r.y, 0, 1)).getDay()),
          (r.m = 0),
          (r.d =
            `W` in r
              ? ((r.w + 6) % 7) + r.W * 7 - ((o + 5) % 7)
              : r.w + r.U * 7 - ((o + 6) % 7)));
      return `Z` in r
        ? ((r.H += (r.Z / 100) | 0), (r.M += r.Z % 100), iE(r))
        : rE(r);
    };
  }
  function w(e, t, n, r) {
    for (var i = 0, a = t.length, o = n.length, s, c; i < a;) {
      if (r >= o) return -1;
      if (((s = t.charCodeAt(i++)), s === 37)) {
        if (
          ((s = t.charAt(i++)),
          (c = x[s in sE ? t.charAt(i++) : s]),
          !c || (r = c(e, n, r)) < 0)
        )
          return -1;
      } else if (s != n.charCodeAt(r++)) return -1;
    }
    return r;
  }
  function T(e, t, n) {
    var r = l.exec(t.slice(n));
    return r ? ((e.p = u.get(r[0].toLowerCase())), n + r[0].length) : -1;
  }
  function E(e, t, n) {
    var r = p.exec(t.slice(n));
    return r ? ((e.w = m.get(r[0].toLowerCase())), n + r[0].length) : -1;
  }
  function D(e, t, n) {
    var r = d.exec(t.slice(n));
    return r ? ((e.w = f.get(r[0].toLowerCase())), n + r[0].length) : -1;
  }
  function O(e, t, n) {
    var r = _.exec(t.slice(n));
    return r ? ((e.m = v.get(r[0].toLowerCase())), n + r[0].length) : -1;
  }
  function k(e, t, n) {
    var r = h.exec(t.slice(n));
    return r ? ((e.m = g.get(r[0].toLowerCase())), n + r[0].length) : -1;
  }
  function A(e, n, r) {
    return w(e, t, n, r);
  }
  function ee(e, t, r) {
    return w(e, n, t, r);
  }
  function te(e, t, n) {
    return w(e, r, t, n);
  }
  function j(e) {
    return o[e.getDay()];
  }
  function ne(e) {
    return a[e.getDay()];
  }
  function re(e) {
    return c[e.getMonth()];
  }
  function ie(e) {
    return s[e.getMonth()];
  }
  function ae(e) {
    return i[+(e.getHours() >= 12)];
  }
  function oe(e) {
    return 1 + ~~(e.getMonth() / 3);
  }
  function se(e) {
    return o[e.getUTCDay()];
  }
  function ce(e) {
    return a[e.getUTCDay()];
  }
  function le(e) {
    return c[e.getUTCMonth()];
  }
  function ue(e) {
    return s[e.getUTCMonth()];
  }
  function de(e) {
    return i[+(e.getUTCHours() >= 12)];
  }
  function fe(e) {
    return 1 + ~~(e.getUTCMonth() / 3);
  }
  return {
    format: function (e) {
      var t = S((e += ``), y);
      return (
        (t.toString = function () {
          return e;
        }),
        t
      );
    },
    parse: function (e) {
      var t = C((e += ``), !1);
      return (
        (t.toString = function () {
          return e;
        }),
        t
      );
    },
    utcFormat: function (e) {
      var t = S((e += ``), b);
      return (
        (t.toString = function () {
          return e;
        }),
        t
      );
    },
    utcParse: function (e) {
      var t = C((e += ``), !0);
      return (
        (t.toString = function () {
          return e;
        }),
        t
      );
    },
  };
}
var sE = { "-": ``, _: ` `, 0: `0` },
  cE = /^\s*\d+/,
  lE = /^%/,
  uE = /[\\^$*+?|[\]().{}]/g;
function Z(e, t, n) {
  var r = e < 0 ? `-` : ``,
    i = (r ? -e : e) + ``,
    a = i.length;
  return r + (a < n ? Array(n - a + 1).join(t) + i : i);
}
function dE(e) {
  return e.replace(uE, `\\$&`);
}
function fE(e) {
  return RegExp(`^(?:` + e.map(dE).join(`|`) + `)`, `i`);
}
function pE(e) {
  return new Map(e.map((e, t) => [e.toLowerCase(), t]));
}
function mE(e, t, n) {
  var r = cE.exec(t.slice(n, n + 1));
  return r ? ((e.w = +r[0]), n + r[0].length) : -1;
}
function hE(e, t, n) {
  var r = cE.exec(t.slice(n, n + 1));
  return r ? ((e.u = +r[0]), n + r[0].length) : -1;
}
function gE(e, t, n) {
  var r = cE.exec(t.slice(n, n + 2));
  return r ? ((e.U = +r[0]), n + r[0].length) : -1;
}
function _E(e, t, n) {
  var r = cE.exec(t.slice(n, n + 2));
  return r ? ((e.V = +r[0]), n + r[0].length) : -1;
}
function vE(e, t, n) {
  var r = cE.exec(t.slice(n, n + 2));
  return r ? ((e.W = +r[0]), n + r[0].length) : -1;
}
function yE(e, t, n) {
  var r = cE.exec(t.slice(n, n + 4));
  return r ? ((e.y = +r[0]), n + r[0].length) : -1;
}
function bE(e, t, n) {
  var r = cE.exec(t.slice(n, n + 2));
  return r ? ((e.y = +r[0] + (+r[0] > 68 ? 1900 : 2e3)), n + r[0].length) : -1;
}
function xE(e, t, n) {
  var r = /^(Z)|([+-]\d\d)(?::?(\d\d))?/.exec(t.slice(n, n + 6));
  return r
    ? ((e.Z = r[1] ? 0 : -(r[2] + (r[3] || `00`))), n + r[0].length)
    : -1;
}
function SE(e, t, n) {
  var r = cE.exec(t.slice(n, n + 1));
  return r ? ((e.q = r[0] * 3 - 3), n + r[0].length) : -1;
}
function CE(e, t, n) {
  var r = cE.exec(t.slice(n, n + 2));
  return r ? ((e.m = r[0] - 1), n + r[0].length) : -1;
}
function wE(e, t, n) {
  var r = cE.exec(t.slice(n, n + 2));
  return r ? ((e.d = +r[0]), n + r[0].length) : -1;
}
function TE(e, t, n) {
  var r = cE.exec(t.slice(n, n + 3));
  return r ? ((e.m = 0), (e.d = +r[0]), n + r[0].length) : -1;
}
function EE(e, t, n) {
  var r = cE.exec(t.slice(n, n + 2));
  return r ? ((e.H = +r[0]), n + r[0].length) : -1;
}
function DE(e, t, n) {
  var r = cE.exec(t.slice(n, n + 2));
  return r ? ((e.M = +r[0]), n + r[0].length) : -1;
}
function OE(e, t, n) {
  var r = cE.exec(t.slice(n, n + 2));
  return r ? ((e.S = +r[0]), n + r[0].length) : -1;
}
function kE(e, t, n) {
  var r = cE.exec(t.slice(n, n + 3));
  return r ? ((e.L = +r[0]), n + r[0].length) : -1;
}
function AE(e, t, n) {
  var r = cE.exec(t.slice(n, n + 6));
  return r ? ((e.L = Math.floor(r[0] / 1e3)), n + r[0].length) : -1;
}
function jE(e, t, n) {
  var r = lE.exec(t.slice(n, n + 1));
  return r ? n + r[0].length : -1;
}
function ME(e, t, n) {
  var r = cE.exec(t.slice(n));
  return r ? ((e.Q = +r[0]), n + r[0].length) : -1;
}
function NE(e, t, n) {
  var r = cE.exec(t.slice(n));
  return r ? ((e.s = +r[0]), n + r[0].length) : -1;
}
function PE(e, t) {
  return Z(e.getDate(), t, 2);
}
function FE(e, t) {
  return Z(e.getHours(), t, 2);
}
function IE(e, t) {
  return Z(e.getHours() % 12 || 12, t, 2);
}
function LE(e, t) {
  return Z(1 + kT.count(XT(e), e), t, 3);
}
function RE(e, t) {
  return Z(e.getMilliseconds(), t, 3);
}
function zE(e, t) {
  return RE(e, t) + `000`;
}
function BE(e, t) {
  return Z(e.getMonth() + 1, t, 2);
}
function VE(e, t) {
  return Z(e.getMinutes(), t, 2);
}
function HE(e, t) {
  return Z(e.getSeconds(), t, 2);
}
function UE(e) {
  var t = e.getDay();
  return t === 0 ? 7 : t;
}
function WE(e, t) {
  return Z(NT.count(XT(e) - 1, e), t, 2);
}
function GE(e) {
  var t = e.getDay();
  return t >= 4 || t === 0 ? LT(e) : LT.ceil(e);
}
function KE(e, t) {
  return ((e = GE(e)), Z(LT.count(XT(e), e) + (XT(e).getDay() === 4), t, 2));
}
function qE(e) {
  return e.getDay();
}
function JE(e, t) {
  return Z(PT.count(XT(e) - 1, e), t, 2);
}
function YE(e, t) {
  return Z(e.getFullYear() % 100, t, 2);
}
function XE(e, t) {
  return ((e = GE(e)), Z(e.getFullYear() % 100, t, 2));
}
function ZE(e, t) {
  return Z(e.getFullYear() % 1e4, t, 4);
}
function QE(e, t) {
  var n = e.getDay();
  return (
    (e = n >= 4 || n === 0 ? LT(e) : LT.ceil(e)), Z(e.getFullYear() % 1e4, t, 4)
  );
}
function $E(e) {
  var t = e.getTimezoneOffset();
  return (
    (t > 0 ? `-` : ((t *= -1), `+`)) +
    Z((t / 60) | 0, `0`, 2) +
    Z(t % 60, `0`, 2)
  );
}
function eD(e, t) {
  return Z(e.getUTCDate(), t, 2);
}
function tD(e, t) {
  return Z(e.getUTCHours(), t, 2);
}
function nD(e, t) {
  return Z(e.getUTCHours() % 12 || 12, t, 2);
}
function rD(e, t) {
  return Z(1 + AT.count(ZT(e), e), t, 3);
}
function iD(e, t) {
  return Z(e.getUTCMilliseconds(), t, 3);
}
function aD(e, t) {
  return iD(e, t) + `000`;
}
function oD(e, t) {
  return Z(e.getUTCMonth() + 1, t, 2);
}
function sD(e, t) {
  return Z(e.getUTCMinutes(), t, 2);
}
function cD(e, t) {
  return Z(e.getUTCSeconds(), t, 2);
}
function lD(e) {
  var t = e.getUTCDay();
  return t === 0 ? 7 : t;
}
function uD(e, t) {
  return Z(VT.count(ZT(e) - 1, e), t, 2);
}
function dD(e) {
  var t = e.getUTCDay();
  return t >= 4 || t === 0 ? GT(e) : GT.ceil(e);
}
function fD(e, t) {
  return ((e = dD(e)), Z(GT.count(ZT(e), e) + (ZT(e).getUTCDay() === 4), t, 2));
}
function pD(e) {
  return e.getUTCDay();
}
function mD(e, t) {
  return Z(HT.count(ZT(e) - 1, e), t, 2);
}
function hD(e, t) {
  return Z(e.getUTCFullYear() % 100, t, 2);
}
function gD(e, t) {
  return ((e = dD(e)), Z(e.getUTCFullYear() % 100, t, 2));
}
function _D(e, t) {
  return Z(e.getUTCFullYear() % 1e4, t, 4);
}
function vD(e, t) {
  var n = e.getUTCDay();
  return (
    (e = n >= 4 || n === 0 ? GT(e) : GT.ceil(e)),
    Z(e.getUTCFullYear() % 1e4, t, 4)
  );
}
function yD() {
  return `+0000`;
}
function bD() {
  return `%`;
}
function xD(e) {
  return +e;
}
function SD(e) {
  return Math.floor(e / 1e3);
}
var CD, wD, TD;
ED({
  dateTime: `%x, %X`,
  date: `%-m/%-d/%Y`,
  time: `%-I:%M:%S %p`,
  periods: [`AM`, `PM`],
  days: [
    `Sunday`,
    `Monday`,
    `Tuesday`,
    `Wednesday`,
    `Thursday`,
    `Friday`,
    `Saturday`,
  ],
  shortDays: [`Sun`, `Mon`, `Tue`, `Wed`, `Thu`, `Fri`, `Sat`],
  months: [
    `January`,
    `February`,
    `March`,
    `April`,
    `May`,
    `June`,
    `July`,
    `August`,
    `September`,
    `October`,
    `November`,
    `December`,
  ],
  shortMonths: [
    `Jan`,
    `Feb`,
    `Mar`,
    `Apr`,
    `May`,
    `Jun`,
    `Jul`,
    `Aug`,
    `Sep`,
    `Oct`,
    `Nov`,
    `Dec`,
  ],
});
function ED(e) {
  return (
    (CD = oE(e)),
    (wD = CD.format),
    CD.parse,
    (TD = CD.utcFormat),
    CD.utcParse,
    CD
  );
}
function DD(e) {
  return new Date(e);
}
function OD(e) {
  return e instanceof Date ? +e : +new Date(+e);
}
function kD(e, t, n, r, i, a, o, s, c, l) {
  var u = dw(),
    d = u.invert,
    f = u.domain,
    p = l(`.%L`),
    m = l(`:%S`),
    h = l(`%I:%M`),
    g = l(`%I %p`),
    _ = l(`%a %d`),
    v = l(`%b %d`),
    y = l(`%B`),
    b = l(`%Y`);
  function x(e) {
    return (
      c(e) < e
        ? p
        : s(e) < e
          ? m
          : o(e) < e
            ? h
            : a(e) < e
              ? g
              : r(e) < e
                ? i(e) < e
                  ? _
                  : v
                : n(e) < e
                  ? y
                  : b
    )(e);
  }
  return (
    (u.invert = function (e) {
      return new Date(d(e));
    }),
    (u.domain = function (e) {
      return arguments.length ? f(Array.from(e, OD)) : f().map(DD);
    }),
    (u.ticks = function (t) {
      var n = f();
      return e(n[0], n[n.length - 1], t ?? 10);
    }),
    (u.tickFormat = function (e, t) {
      return t == null ? x : l(t);
    }),
    (u.nice = function (e) {
      var n = f();
      return (
        (e && typeof e.range == `function`) ||
          (e = t(n[0], n[n.length - 1], e ?? 10)),
        e ? f(Bw(n, e)) : u
      );
    }),
    (u.copy = function () {
      return lw(u, kD(e, t, n, r, i, a, o, s, c, l));
    }),
    u
  );
}
function AD() {
  return US.apply(
    kD(tE, nE, XT, JT, NT, kT, DT, TT, wT, wD).domain([
      new Date(2e3, 0, 1),
      new Date(2e3, 0, 2),
    ]),
    arguments,
  );
}
function jD() {
  return US.apply(
    kD($T, eE, ZT, YT, VT, AT, OT, ET, wT, TD).domain([
      Date.UTC(2e3, 0, 1),
      Date.UTC(2e3, 0, 2),
    ]),
    arguments,
  );
}
function MD() {
  var e = 0,
    t = 1,
    n,
    r,
    i,
    a,
    o = iw,
    s = !1,
    c;
  function l(e) {
    return e == null || isNaN((e = +e))
      ? c
      : o(
          i === 0
            ? 0.5
            : ((e = (a(e) - n) * i), s ? Math.max(0, Math.min(1, e)) : e),
        );
  }
  ((l.domain = function (o) {
    return arguments.length
      ? (([e, t] = o),
        (n = a((e = +e))),
        (r = a((t = +t))),
        (i = n === r ? 0 : 1 / (r - n)),
        l)
      : [e, t];
  }),
    (l.clamp = function (e) {
      return arguments.length ? ((s = !!e), l) : s;
    }),
    (l.interpolator = function (e) {
      return arguments.length ? ((o = e), l) : o;
    }));
  function u(e) {
    return function (t) {
      var n, r;
      return arguments.length ? (([n, r] = t), (o = e(n, r)), l) : [o(0), o(1)];
    };
  }
  return (
    (l.range = u(QC)),
    (l.rangeRound = u($C)),
    (l.unknown = function (e) {
      return arguments.length ? ((c = e), l) : c;
    }),
    function (o) {
      return (
        (a = o), (n = o(e)), (r = o(t)), (i = n === r ? 0 : 1 / (r - n)), l
      );
    }
  );
}
function ND(e, t) {
  return t
    .domain(e.domain())
    .interpolator(e.interpolator())
    .clamp(e.clamp())
    .unknown(e.unknown());
}
function PD() {
  var e = Lw(MD()(iw));
  return (
    (e.copy = function () {
      return ND(e, PD());
    }),
    WS.apply(e, arguments)
  );
}
function FD() {
  var e = Yw(MD()).domain([1, 10]);
  return (
    (e.copy = function () {
      return ND(e, FD()).base(e.base());
    }),
    WS.apply(e, arguments)
  );
}
function ID() {
  var e = $w(MD());
  return (
    (e.copy = function () {
      return ND(e, ID()).constant(e.constant());
    }),
    WS.apply(e, arguments)
  );
}
function LD() {
  var e = iT(MD());
  return (
    (e.copy = function () {
      return ND(e, LD()).exponent(e.exponent());
    }),
    WS.apply(e, arguments)
  );
}
function RD() {
  return LD.apply(null, arguments).exponent(0.5);
}
function zD() {
  var e = [],
    t = iw;
  function n(n) {
    if (n != null && !isNaN((n = +n)))
      return t((xS(e, n, 1) - 1) / (e.length - 1));
  }
  return (
    (n.domain = function (t) {
      if (!arguments.length) return e.slice();
      e = [];
      for (let n of t) n != null && !isNaN((n = +n)) && e.push(n);
      return (e.sort(mS), n);
    }),
    (n.interpolator = function (e) {
      return arguments.length ? ((t = e), n) : t;
    }),
    (n.range = function () {
      return e.map((n, r) => t(r / (e.length - 1)));
    }),
    (n.quantiles = function (t) {
      return Array.from({ length: t + 1 }, (n, r) => BS(e, r / t));
    }),
    (n.copy = function () {
      return zD(t).domain(e);
    }),
    WS.apply(n, arguments)
  );
}
function BD() {
  var e = 0,
    t = 0.5,
    n = 1,
    r = 1,
    i,
    a,
    o,
    s,
    c,
    l = iw,
    u,
    d = !1,
    f;
  function p(e) {
    return isNaN((e = +e))
      ? f
      : ((e = 0.5 + ((e = +u(e)) - a) * (r * e < r * a ? s : c)),
        l(d ? Math.max(0, Math.min(1, e)) : e));
  }
  ((p.domain = function (l) {
    return arguments.length
      ? (([e, t, n] = l),
        (i = u((e = +e))),
        (a = u((t = +t))),
        (o = u((n = +n))),
        (s = i === a ? 0 : 0.5 / (a - i)),
        (c = a === o ? 0 : 0.5 / (o - a)),
        (r = a < i ? -1 : 1),
        p)
      : [e, t, n];
  }),
    (p.clamp = function (e) {
      return arguments.length ? ((d = !!e), p) : d;
    }),
    (p.interpolator = function (e) {
      return arguments.length ? ((l = e), p) : l;
    }));
  function m(e) {
    return function (t) {
      var n, r, i;
      return arguments.length
        ? (([n, r, i] = t), (l = ew(e, [n, r, i])), p)
        : [l(0), l(0.5), l(1)];
    };
  }
  return (
    (p.range = m(QC)),
    (p.rangeRound = m($C)),
    (p.unknown = function (e) {
      return arguments.length ? ((f = e), p) : f;
    }),
    function (l) {
      return (
        (u = l),
        (i = l(e)),
        (a = l(t)),
        (o = l(n)),
        (s = i === a ? 0 : 0.5 / (a - i)),
        (c = a === o ? 0 : 0.5 / (o - a)),
        (r = a < i ? -1 : 1),
        p
      );
    }
  );
}
function VD() {
  var e = Lw(BD()(iw));
  return (
    (e.copy = function () {
      return ND(e, VD());
    }),
    WS.apply(e, arguments)
  );
}
function HD() {
  var e = Yw(BD()).domain([0.1, 1, 10]);
  return (
    (e.copy = function () {
      return ND(e, HD()).base(e.base());
    }),
    WS.apply(e, arguments)
  );
}
function UD() {
  var e = $w(BD());
  return (
    (e.copy = function () {
      return ND(e, UD()).constant(e.constant());
    }),
    WS.apply(e, arguments)
  );
}
function WD() {
  var e = iT(BD());
  return (
    (e.copy = function () {
      return ND(e, WD()).exponent(e.exponent());
    }),
    WS.apply(e, arguments)
  );
}
function GD() {
  return WD.apply(null, arguments).exponent(0.5);
}
var KD = e(pS()),
  qD = t({
    scaleBand: () => qS,
    scaleDiverging: () => VD,
    scaleDivergingLog: () => HD,
    scaleDivergingPow: () => WD,
    scaleDivergingSqrt: () => GD,
    scaleDivergingSymlog: () => UD,
    scaleIdentity: () => zw,
    scaleImplicit: () => GS,
    scaleLinear: () => Rw,
    scaleLog: () => Xw,
    scaleOrdinal: () => KS,
    scalePoint: () => YS,
    scalePow: () => aT,
    scaleQuantile: () => uT,
    scaleQuantize: () => dT,
    scaleRadial: () => lT,
    scaleSequential: () => PD,
    scaleSequentialLog: () => FD,
    scaleSequentialPow: () => LD,
    scaleSequentialQuantile: () => zD,
    scaleSequentialSqrt: () => RD,
    scaleSequentialSymlog: () => ID,
    scaleSqrt: () => oT,
    scaleSymlog: () => eT,
    scaleThreshold: () => fT,
    scaleTime: () => AD,
    scaleUtc: () => jD,
    tickFormat: () => Iw,
  }),
  JD = (e) => e.chartData,
  YD = Y([JD], (e) => {
    var t = e.chartData == null ? 0 : e.chartData.length - 1;
    return {
      chartData: e.chartData,
      computedData: e.computedData,
      dataEndIndex: t,
      dataStartIndex: 0,
    };
  }),
  XD = (e, t, n, r) => (r ? YD(e) : JD(e));
function ZD(e) {
  if (Array.isArray(e) && e.length === 2) {
    var [t, n] = e;
    if (jy(t) && jy(n)) return !0;
  }
  return !1;
}
function QD(e, t, n) {
  return n ? e : [Math.min(e[0], t[0]), Math.max(e[1], t[1])];
}
function $D(e, t) {
  if (t && typeof e != `function` && Array.isArray(e) && e.length === 2) {
    var [n, r] = e,
      i,
      a;
    if (jy(n)) i = n;
    else if (typeof n == `function`) return;
    if (jy(r)) a = r;
    else if (typeof r == `function`) return;
    var o = [i, a];
    if (ZD(o)) return o;
  }
}
function eO(e, t, n) {
  if (n || t != null) {
    if (typeof e == `function` && t != null)
      try {
        var r = e(t, n);
        if (ZD(r)) return QD(r, t, n);
      } catch {}
    if (Array.isArray(e) && e.length === 2) {
      var [i, a] = e,
        o,
        s;
      if (i === `auto`) t != null && (o = Math.min(...t));
      else if (q(i)) o = i;
      else if (typeof i == `function`)
        try {
          t != null && (o = i(t?.[0]));
        } catch {}
      else if (typeof i == `string` && Vv.test(i)) {
        var c = Vv.exec(i);
        if (c == null || t == null) o = void 0;
        else {
          var l = +c[1];
          o = t[0] - l;
        }
      } else o = t?.[0];
      if (a === `auto`) t != null && (s = Math.max(...t));
      else if (q(a)) s = a;
      else if (typeof a == `function`)
        try {
          t != null && (s = a(t?.[1]));
        } catch {}
      else if (typeof a == `string` && Hv.test(a)) {
        var u = Hv.exec(a);
        if (u == null || t == null) s = void 0;
        else {
          var d = +u[1];
          s = t[1] + d;
        }
      } else s = t?.[1];
      var f = [o, s];
      if (ZD(f)) return t == null ? f : QD(f, t, n);
    }
  }
}
var Q = e(
    n((e, t, n) => {
      (function (e) {
        var n = 1e9,
          r = {
            precision: 20,
            rounding: 4,
            toExpNeg: -7,
            toExpPos: 21,
            LN10: `2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286`,
          },
          i = !0,
          a = `[DecimalError] `,
          o = a + `Invalid argument: `,
          s = a + `Exponent out of range: `,
          c = Math.floor,
          l = Math.pow,
          u = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
          d,
          f = 1e7,
          p = 7,
          m = 9007199254740991,
          h = c(m / p),
          g = {};
        ((g.absoluteValue = g.abs =
          function () {
            var e = new this.constructor(this);
            return ((e.s &&= 1), e);
          }),
          (g.comparedTo = g.cmp =
            function (e) {
              var t,
                n,
                r,
                i,
                a = this;
              if (((e = new a.constructor(e)), a.s !== e.s)) return a.s || -e.s;
              if (a.e !== e.e) return (a.e > e.e) ^ (a.s < 0) ? 1 : -1;
              for (
                r = a.d.length, i = e.d.length, t = 0, n = r < i ? r : i;
                t < n;
                ++t
              )
                if (a.d[t] !== e.d[t])
                  return (a.d[t] > e.d[t]) ^ (a.s < 0) ? 1 : -1;
              return r === i ? 0 : (r > i) ^ (a.s < 0) ? 1 : -1;
            }),
          (g.decimalPlaces = g.dp =
            function () {
              var e = this,
                t = e.d.length - 1,
                n = (t - e.e) * p;
              if (((t = e.d[t]), t)) for (; t % 10 == 0; t /= 10) n--;
              return n < 0 ? 0 : n;
            }),
          (g.dividedBy = g.div =
            function (e) {
              return b(this, new this.constructor(e));
            }),
          (g.dividedToIntegerBy = g.idiv =
            function (e) {
              var t = this,
                n = t.constructor;
              return D(b(t, new n(e), 0, 1), n.precision);
            }),
          (g.equals = g.eq =
            function (e) {
              return !this.cmp(e);
            }),
          (g.exponent = function () {
            return S(this);
          }),
          (g.greaterThan = g.gt =
            function (e) {
              return this.cmp(e) > 0;
            }),
          (g.greaterThanOrEqualTo = g.gte =
            function (e) {
              return this.cmp(e) >= 0;
            }),
          (g.isInteger = g.isint =
            function () {
              return this.e > this.d.length - 2;
            }),
          (g.isNegative = g.isneg =
            function () {
              return this.s < 0;
            }),
          (g.isPositive = g.ispos =
            function () {
              return this.s > 0;
            }),
          (g.isZero = function () {
            return this.s === 0;
          }),
          (g.lessThan = g.lt =
            function (e) {
              return this.cmp(e) < 0;
            }),
          (g.lessThanOrEqualTo = g.lte =
            function (e) {
              return this.cmp(e) < 1;
            }),
          (g.logarithm = g.log =
            function (e) {
              var t,
                n = this,
                r = n.constructor,
                o = r.precision,
                s = o + 5;
              if (e === void 0) e = new r(10);
              else if (((e = new r(e)), e.s < 1 || e.eq(d)))
                throw Error(a + `NaN`);
              if (n.s < 1) throw Error(a + (n.s ? `NaN` : `-Infinity`));
              return n.eq(d)
                ? new r(0)
                : ((i = !1), (t = b(T(n, s), T(e, s), s)), (i = !0), D(t, o));
            }),
          (g.minus = g.sub =
            function (e) {
              var t = this;
              return (
                (e = new t.constructor(e)),
                t.s == e.s ? O(t, e) : _(t, ((e.s = -e.s), e))
              );
            }),
          (g.modulo = g.mod =
            function (e) {
              var t,
                n = this,
                r = n.constructor,
                o = r.precision;
              if (((e = new r(e)), !e.s)) throw Error(a + `NaN`);
              return n.s
                ? ((i = !1), (t = b(n, e, 0, 1).times(e)), (i = !0), n.minus(t))
                : D(new r(n), o);
            }),
          (g.naturalExponential = g.exp =
            function () {
              return x(this);
            }),
          (g.naturalLogarithm = g.ln =
            function () {
              return T(this);
            }),
          (g.negated = g.neg =
            function () {
              var e = new this.constructor(this);
              return ((e.s = -e.s || 0), e);
            }),
          (g.plus = g.add =
            function (e) {
              var t = this;
              return (
                (e = new t.constructor(e)),
                t.s == e.s ? _(t, e) : O(t, ((e.s = -e.s), e))
              );
            }),
          (g.precision = g.sd =
            function (e) {
              var t,
                n,
                r,
                i = this;
              if (e !== void 0 && e !== !!e && e !== 1 && e !== 0)
                throw Error(o + e);
              if (
                ((t = S(i) + 1),
                (r = i.d.length - 1),
                (n = r * p + 1),
                (r = i.d[r]),
                r)
              ) {
                for (; r % 10 == 0; r /= 10) n--;
                for (r = i.d[0]; r >= 10; r /= 10) n++;
              }
              return e && t > n ? t : n;
            }),
          (g.squareRoot = g.sqrt =
            function () {
              var e,
                t,
                n,
                r,
                o,
                s,
                l,
                u = this,
                d = u.constructor;
              if (u.s < 1) {
                if (!u.s) return new d(0);
                throw Error(a + `NaN`);
              }
              for (
                e = S(u),
                  i = !1,
                  o = Math.sqrt(+u),
                  o == 0 || o == 1 / 0
                    ? ((t = y(u.d)),
                      (t.length + e) % 2 == 0 && (t += `0`),
                      (o = Math.sqrt(t)),
                      (e = c((e + 1) / 2) - (e < 0 || e % 2)),
                      o == 1 / 0
                        ? (t = `5e` + e)
                        : ((t = o.toExponential()),
                          (t = t.slice(0, t.indexOf(`e`) + 1) + e)),
                      (r = new d(t)))
                    : (r = new d(o.toString())),
                  n = d.precision,
                  o = l = n + 3;
                ;
              )
                if (
                  ((s = r),
                  (r = s.plus(b(u, s, l + 2)).times(0.5)),
                  y(s.d).slice(0, l) === (t = y(r.d)).slice(0, l))
                ) {
                  if (((t = t.slice(l - 3, l + 1)), o == l && t == `4999`)) {
                    if ((D(s, n + 1, 0), s.times(s).eq(u))) {
                      r = s;
                      break;
                    }
                  } else if (t != `9999`) break;
                  l += 4;
                }
              return ((i = !0), D(r, n));
            }),
          (g.times = g.mul =
            function (e) {
              var t,
                n,
                r,
                a,
                o,
                s,
                c,
                l,
                u,
                d = this,
                p = d.constructor,
                m = d.d,
                h = (e = new p(e)).d;
              if (!d.s || !e.s) return new p(0);
              for (
                e.s *= d.s,
                  n = d.e + e.e,
                  l = m.length,
                  u = h.length,
                  l < u &&
                    ((o = m), (m = h), (h = o), (s = l), (l = u), (u = s)),
                  o = [],
                  s = l + u,
                  r = s;
                r--;
              )
                o.push(0);
              for (r = u; --r >= 0;) {
                for (t = 0, a = l + r; a > r;)
                  ((c = o[a] + h[r] * m[a - r - 1] + t),
                    (o[a--] = (c % f) | 0),
                    (t = (c / f) | 0));
                o[a] = ((o[a] + t) % f) | 0;
              }
              for (; !o[--s];) o.pop();
              return (
                t ? ++n : o.shift(),
                (e.d = o),
                (e.e = n),
                i ? D(e, p.precision) : e
              );
            }),
          (g.toDecimalPlaces = g.todp =
            function (e, t) {
              var r = this,
                i = r.constructor;
              return (
                (r = new i(r)),
                e === void 0
                  ? r
                  : (v(e, 0, n),
                    t === void 0 ? (t = i.rounding) : v(t, 0, 8),
                    D(r, e + S(r) + 1, t))
              );
            }),
          (g.toExponential = function (e, t) {
            var r,
              i = this,
              a = i.constructor;
            return (
              e === void 0
                ? (r = k(i, !0))
                : (v(e, 0, n),
                  t === void 0 ? (t = a.rounding) : v(t, 0, 8),
                  (i = D(new a(i), e + 1, t)),
                  (r = k(i, !0, e + 1))),
              r
            );
          }),
          (g.toFixed = function (e, t) {
            var r,
              i,
              a = this,
              o = a.constructor;
            return e === void 0
              ? k(a)
              : (v(e, 0, n),
                t === void 0 ? (t = o.rounding) : v(t, 0, 8),
                (i = D(new o(a), e + S(a) + 1, t)),
                (r = k(i.abs(), !1, e + S(i) + 1)),
                a.isneg() && !a.isZero() ? `-` + r : r);
          }),
          (g.toInteger = g.toint =
            function () {
              var e = this,
                t = e.constructor;
              return D(new t(e), S(e) + 1, t.rounding);
            }),
          (g.toNumber = function () {
            return +this;
          }),
          (g.toPower = g.pow =
            function (e) {
              var t,
                n,
                r,
                o,
                s,
                l,
                u = this,
                f = u.constructor,
                h = 12,
                g = +(e = new f(e));
              if (!e.s) return new f(d);
              if (((u = new f(u)), !u.s)) {
                if (e.s < 1) throw Error(a + `Infinity`);
                return u;
              }
              if (u.eq(d)) return u;
              if (((r = f.precision), e.eq(d))) return D(u, r);
              if (
                ((t = e.e), (n = e.d.length - 1), (l = t >= n), (s = u.s), !l)
              ) {
                if (s < 0) throw Error(a + `NaN`);
              } else if ((n = g < 0 ? -g : g) <= m) {
                for (
                  o = new f(d), t = Math.ceil(r / p + 4), i = !1;
                  n % 2 && ((o = o.times(u)), A(o.d, t)),
                    (n = c(n / 2)),
                    n !== 0;
                )
                  ((u = u.times(u)), A(u.d, t));
                return ((i = !0), e.s < 0 ? new f(d).div(o) : D(o, r));
              }
              return (
                (s = s < 0 && e.d[Math.max(t, n)] & 1 ? -1 : 1),
                (u.s = 1),
                (i = !1),
                (o = e.times(T(u, r + h))),
                (i = !0),
                (o = x(o)),
                (o.s = s),
                o
              );
            }),
          (g.toPrecision = function (e, t) {
            var r,
              i,
              a = this,
              o = a.constructor;
            return (
              e === void 0
                ? ((r = S(a)), (i = k(a, r <= o.toExpNeg || r >= o.toExpPos)))
                : (v(e, 1, n),
                  t === void 0 ? (t = o.rounding) : v(t, 0, 8),
                  (a = D(new o(a), e, t)),
                  (r = S(a)),
                  (i = k(a, e <= r || r <= o.toExpNeg, e))),
              i
            );
          }),
          (g.toSignificantDigits = g.tosd =
            function (e, t) {
              var r = this,
                i = r.constructor;
              return (
                e === void 0
                  ? ((e = i.precision), (t = i.rounding))
                  : (v(e, 1, n), t === void 0 ? (t = i.rounding) : v(t, 0, 8)),
                D(new i(r), e, t)
              );
            }),
          (g.toString =
            g.valueOf =
            g.val =
            g.toJSON =
              function () {
                var e = this,
                  t = S(e),
                  n = e.constructor;
                return k(e, t <= n.toExpNeg || t >= n.toExpPos);
              }));
        function _(e, t) {
          var n,
            r,
            a,
            o,
            s,
            c,
            l,
            u,
            d = e.constructor,
            m = d.precision;
          if (!e.s || !t.s) return (t.s || (t = new d(e)), i ? D(t, m) : t);
          if (
            ((l = e.d),
            (u = t.d),
            (s = e.e),
            (a = t.e),
            (l = l.slice()),
            (o = s - a),
            o)
          ) {
            for (
              o < 0
                ? ((r = l), (o = -o), (c = u.length))
                : ((r = u), (a = s), (c = l.length)),
                s = Math.ceil(m / p),
                c = s > c ? s + 1 : c + 1,
                o > c && ((o = c), (r.length = 1)),
                r.reverse();
              o--;
            )
              r.push(0);
            r.reverse();
          }
          for (
            c = l.length,
              o = u.length,
              c - o < 0 && ((o = c), (r = u), (u = l), (l = r)),
              n = 0;
            o;
          )
            ((n = ((l[--o] = l[o] + u[o] + n) / f) | 0), (l[o] %= f));
          for (n && (l.unshift(n), ++a), c = l.length; l[--c] == 0;) l.pop();
          return ((t.d = l), (t.e = a), i ? D(t, m) : t);
        }
        function v(e, t, n) {
          if (e !== ~~e || e < t || e > n) throw Error(o + e);
        }
        function y(e) {
          var t,
            n,
            r,
            i = e.length - 1,
            a = ``,
            o = e[0];
          if (i > 0) {
            for (a += o, t = 1; t < i; t++)
              ((r = e[t] + ``), (n = p - r.length), n && (a += w(n)), (a += r));
            ((o = e[t]), (r = o + ``), (n = p - r.length), n && (a += w(n)));
          } else if (o === 0) return `0`;
          for (; o % 10 == 0;) o /= 10;
          return a + o;
        }
        var b = (function () {
          function e(e, t) {
            var n,
              r = 0,
              i = e.length;
            for (e = e.slice(); i--;)
              ((n = e[i] * t + r), (e[i] = (n % f) | 0), (r = (n / f) | 0));
            return (r && e.unshift(r), e);
          }
          function t(e, t, n, r) {
            var i, a;
            if (n != r) a = n > r ? 1 : -1;
            else
              for (i = a = 0; i < n; i++)
                if (e[i] != t[i]) {
                  a = e[i] > t[i] ? 1 : -1;
                  break;
                }
            return a;
          }
          function n(e, t, n) {
            for (var r = 0; n--;)
              ((e[n] -= r), (r = +(e[n] < t[n])), (e[n] = r * f + e[n] - t[n]));
            for (; !e[0] && e.length > 1;) e.shift();
          }
          return function (r, i, o, s) {
            var c,
              l,
              u,
              d,
              m,
              h,
              g,
              _,
              v,
              y,
              b,
              x,
              C,
              w,
              T,
              E,
              O,
              k,
              A = r.constructor,
              ee = r.s == i.s ? 1 : -1,
              te = r.d,
              j = i.d;
            if (!r.s) return new A(r);
            if (!i.s) throw Error(a + `Division by zero`);
            for (
              l = r.e - i.e,
                O = j.length,
                T = te.length,
                g = new A(ee),
                _ = g.d = [],
                u = 0;
              j[u] == (te[u] || 0);
            )
              ++u;
            if (
              (j[u] > (te[u] || 0) && --l,
              (x =
                o == null ? (o = A.precision) : s ? o + (S(r) - S(i)) + 1 : o),
              x < 0)
            )
              return new A(0);
            if (((x = (x / p + 2) | 0), (u = 0), O == 1))
              for (d = 0, j = j[0], x++; (u < T || d) && x--; u++)
                ((C = d * f + (te[u] || 0)),
                  (_[u] = (C / j) | 0),
                  (d = (C % j) | 0));
            else {
              for (
                d = (f / (j[0] + 1)) | 0,
                  d > 1 &&
                    ((j = e(j, d)),
                    (te = e(te, d)),
                    (O = j.length),
                    (T = te.length)),
                  w = O,
                  v = te.slice(0, O),
                  y = v.length;
                y < O;
              )
                v[y++] = 0;
              ((k = j.slice()), k.unshift(0), (E = j[0]), j[1] >= f / 2 && ++E);
              do
                ((d = 0),
                  (c = t(j, v, O, y)),
                  c < 0
                    ? ((b = v[0]),
                      O != y && (b = b * f + (v[1] || 0)),
                      (d = (b / E) | 0),
                      d > 1
                        ? (d >= f && (d = f - 1),
                          (m = e(j, d)),
                          (h = m.length),
                          (y = v.length),
                          (c = t(m, v, h, y)),
                          c == 1 && (d--, n(m, O < h ? k : j, h)))
                        : (d == 0 && (c = d = 1), (m = j.slice())),
                      (h = m.length),
                      h < y && m.unshift(0),
                      n(v, m, y),
                      c == -1 &&
                        ((y = v.length),
                        (c = t(j, v, O, y)),
                        c < 1 && (d++, n(v, O < y ? k : j, y))),
                      (y = v.length))
                    : c === 0 && (d++, (v = [0])),
                  (_[u++] = d),
                  c && v[0] ? (v[y++] = te[w] || 0) : ((v = [te[w]]), (y = 1)));
              while ((w++ < T || v[0] !== void 0) && x--);
            }
            return (_[0] || _.shift(), (g.e = l), D(g, s ? o + S(g) + 1 : o));
          };
        })();
        function x(e, t) {
          var n,
            r,
            a,
            o,
            c,
            u,
            f = 0,
            p = 0,
            m = e.constructor,
            h = m.precision;
          if (S(e) > 16) throw Error(s + S(e));
          if (!e.s) return new m(d);
          for (
            t == null ? ((i = !1), (u = h)) : (u = t), c = new m(0.03125);
            e.abs().gte(0.1);
          )
            ((e = e.times(c)), (p += 5));
          for (
            r = ((Math.log(l(2, p)) / Math.LN10) * 2 + 5) | 0,
              u += r,
              n = a = o = new m(d),
              m.precision = u;
            ;
          ) {
            if (
              ((a = D(a.times(e), u)),
              (n = n.times(++f)),
              (c = o.plus(b(a, n, u))),
              y(c.d).slice(0, u) === y(o.d).slice(0, u))
            ) {
              for (; p--;) o = D(o.times(o), u);
              return ((m.precision = h), t == null ? ((i = !0), D(o, h)) : o);
            }
            o = c;
          }
        }
        function S(e) {
          for (var t = e.e * p, n = e.d[0]; n >= 10; n /= 10) t++;
          return t;
        }
        function C(e, t, n) {
          if (t > e.LN10.sd())
            throw (
              (i = !0),
              n && (e.precision = n),
              Error(a + `LN10 precision limit exceeded`)
            );
          return D(new e(e.LN10), t);
        }
        function w(e) {
          for (var t = ``; e--;) t += `0`;
          return t;
        }
        function T(e, t) {
          var n,
            r,
            o,
            s,
            c,
            l,
            u,
            f,
            p,
            m = 1,
            h = 10,
            g = e,
            _ = g.d,
            v = g.constructor,
            x = v.precision;
          if (g.s < 1) throw Error(a + (g.s ? `NaN` : `-Infinity`));
          if (g.eq(d)) return new v(0);
          if ((t == null ? ((i = !1), (f = x)) : (f = t), g.eq(10)))
            return (t ?? (i = !0), C(v, f));
          if (
            ((f += h),
            (v.precision = f),
            (n = y(_)),
            (r = n.charAt(0)),
            (s = S(g)),
            Math.abs(s) < 0x5543df729c000)
          ) {
            for (; (r < 7 && r != 1) || (r == 1 && n.charAt(1) > 3);)
              ((g = g.times(e)), (n = y(g.d)), (r = n.charAt(0)), m++);
            ((s = S(g)),
              r > 1
                ? ((g = new v(`0.` + n)), s++)
                : (g = new v(r + `.` + n.slice(1))));
          } else
            return (
              (u = C(v, f + 2, x).times(s + ``)),
              (g = T(new v(r + `.` + n.slice(1)), f - h).plus(u)),
              (v.precision = x),
              t == null ? ((i = !0), D(g, x)) : g
            );
          for (
            l = c = g = b(g.minus(d), g.plus(d), f),
              p = D(g.times(g), f),
              o = 3;
            ;
          ) {
            if (
              ((c = D(c.times(p), f)),
              (u = l.plus(b(c, new v(o), f))),
              y(u.d).slice(0, f) === y(l.d).slice(0, f))
            )
              return (
                (l = l.times(2)),
                s !== 0 && (l = l.plus(C(v, f + 2, x).times(s + ``))),
                (l = b(l, new v(m), f)),
                (v.precision = x),
                t == null ? ((i = !0), D(l, x)) : l
              );
            ((l = u), (o += 2));
          }
        }
        function E(e, t) {
          var n, r, a;
          for (
            (n = t.indexOf(`.`)) > -1 && (t = t.replace(`.`, ``)),
              (r = t.search(/e/i)) > 0
                ? (n < 0 && (n = r),
                  (n += +t.slice(r + 1)),
                  (t = t.substring(0, r)))
                : n < 0 && (n = t.length),
              r = 0;
            t.charCodeAt(r) === 48;
          )
            ++r;
          for (a = t.length; t.charCodeAt(a - 1) === 48;) --a;
          if (((t = t.slice(r, a)), t)) {
            if (
              ((a -= r),
              (n = n - r - 1),
              (e.e = c(n / p)),
              (e.d = []),
              (r = (n + 1) % p),
              n < 0 && (r += p),
              r < a)
            ) {
              for (r && e.d.push(+t.slice(0, r)), a -= p; r < a;)
                e.d.push(+t.slice(r, (r += p)));
              ((t = t.slice(r)), (r = p - t.length));
            } else r -= a;
            for (; r--;) t += `0`;
            if ((e.d.push(+t), i && (e.e > h || e.e < -h))) throw Error(s + n);
          } else ((e.s = 0), (e.e = 0), (e.d = [0]));
          return e;
        }
        function D(e, t, n) {
          var r,
            a,
            o,
            u,
            d,
            m,
            g,
            _,
            v = e.d;
          for (u = 1, o = v[0]; o >= 10; o /= 10) u++;
          if (((r = t - u), r < 0)) ((r += p), (a = t), (g = v[(_ = 0)]));
          else {
            if (((_ = Math.ceil((r + 1) / p)), (o = v.length), _ >= o))
              return e;
            for (g = o = v[_], u = 1; o >= 10; o /= 10) u++;
            ((r %= p), (a = r - p + u));
          }
          if (
            (n !== void 0 &&
              ((o = l(10, u - a - 1)),
              (d = ((g / o) % 10) | 0),
              (m = t < 0 || v[_ + 1] !== void 0 || g % o),
              (m =
                n < 4
                  ? (d || m) && (n == 0 || n == (e.s < 0 ? 3 : 2))
                  : d > 5 ||
                    (d == 5 &&
                      (n == 4 ||
                        m ||
                        (n == 6 &&
                          ((r > 0 ? (a > 0 ? g / l(10, u - a) : 0) : v[_ - 1]) %
                            10) &
                            1) ||
                        n == (e.s < 0 ? 8 : 7))))),
            t < 1 || !v[0])
          )
            return (
              m
                ? ((o = S(e)),
                  (v.length = 1),
                  (t = t - o - 1),
                  (v[0] = l(10, (p - (t % p)) % p)),
                  (e.e = c(-t / p) || 0))
                : ((v.length = 1), (v[0] = e.e = e.s = 0)),
              e
            );
          if (
            (r == 0
              ? ((v.length = _), (o = 1), _--)
              : ((v.length = _ + 1),
                (o = l(10, p - r)),
                (v[_] = a > 0 ? (((g / l(10, u - a)) % l(10, a)) | 0) * o : 0)),
            m)
          )
            for (;;)
              if (_ == 0) {
                (v[0] += o) == f && ((v[0] = 1), ++e.e);
                break;
              } else {
                if (((v[_] += o), v[_] != f)) break;
                ((v[_--] = 0), (o = 1));
              }
          for (r = v.length; v[--r] === 0;) v.pop();
          if (i && (e.e > h || e.e < -h)) throw Error(s + S(e));
          return e;
        }
        function O(e, t) {
          var n,
            r,
            a,
            o,
            s,
            c,
            l,
            u,
            d,
            m,
            h = e.constructor,
            g = h.precision;
          if (!e.s || !t.s)
            return (t.s ? (t.s = -t.s) : (t = new h(e)), i ? D(t, g) : t);
          if (
            ((l = e.d),
            (m = t.d),
            (r = t.e),
            (u = e.e),
            (l = l.slice()),
            (s = u - r),
            s)
          ) {
            for (
              d = s < 0,
                d
                  ? ((n = l), (s = -s), (c = m.length))
                  : ((n = m), (r = u), (c = l.length)),
                a = Math.max(Math.ceil(g / p), c) + 2,
                s > a && ((s = a), (n.length = 1)),
                n.reverse(),
                a = s;
              a--;
            )
              n.push(0);
            n.reverse();
          } else {
            for (
              a = l.length, c = m.length, d = a < c, d && (c = a), a = 0;
              a < c;
              a++
            )
              if (l[a] != m[a]) {
                d = l[a] < m[a];
                break;
              }
            s = 0;
          }
          for (
            d && ((n = l), (l = m), (m = n), (t.s = -t.s)),
              c = l.length,
              a = m.length - c;
            a > 0;
            --a
          )
            l[c++] = 0;
          for (a = m.length; a > s;) {
            if (l[--a] < m[a]) {
              for (o = a; o && l[--o] === 0;) l[o] = f - 1;
              (--l[o], (l[a] += f));
            }
            l[a] -= m[a];
          }
          for (; l[--c] === 0;) l.pop();
          for (; l[0] === 0; l.shift()) --r;
          return l[0] ? ((t.d = l), (t.e = r), i ? D(t, g) : t) : new h(0);
        }
        function k(e, t, n) {
          var r,
            i = S(e),
            a = y(e.d),
            o = a.length;
          return (
            t
              ? (n && (r = n - o) > 0
                  ? (a = a.charAt(0) + `.` + a.slice(1) + w(r))
                  : o > 1 && (a = a.charAt(0) + `.` + a.slice(1)),
                (a = a + (i < 0 ? `e` : `e+`) + i))
              : i < 0
                ? ((a = `0.` + w(-i - 1) + a),
                  n && (r = n - o) > 0 && (a += w(r)))
                : i >= o
                  ? ((a += w(i + 1 - o)),
                    n && (r = n - i - 1) > 0 && (a = a + `.` + w(r)))
                  : ((r = i + 1) < o && (a = a.slice(0, r) + `.` + a.slice(r)),
                    n &&
                      (r = n - o) > 0 &&
                      (i + 1 === o && (a += `.`), (a += w(r)))),
            e.s < 0 ? `-` + a : a
          );
        }
        function A(e, t) {
          if (e.length > t) return ((e.length = t), !0);
        }
        function ee(e) {
          var t, n, r;
          function i(e) {
            var t = this;
            if (!(t instanceof i)) return new i(e);
            if (((t.constructor = i), e instanceof i))
              ((t.s = e.s), (t.e = e.e), (t.d = (e = e.d) ? e.slice() : e));
            else {
              if (typeof e == `number`) {
                if (e * 0 != 0) throw Error(o + e);
                if (e > 0) t.s = 1;
                else if (e < 0) ((e = -e), (t.s = -1));
                else {
                  ((t.s = 0), (t.e = 0), (t.d = [0]));
                  return;
                }
                if (e === ~~e && e < 1e7) {
                  ((t.e = 0), (t.d = [e]));
                  return;
                }
                return E(t, e.toString());
              }
              if (typeof e != `string`) throw Error(o + e);
              if (
                (e.charCodeAt(0) === 45
                  ? ((e = e.slice(1)), (t.s = -1))
                  : (t.s = 1),
                u.test(e))
              )
                E(t, e);
              else throw Error(o + e);
            }
          }
          if (
            ((i.prototype = g),
            (i.ROUND_UP = 0),
            (i.ROUND_DOWN = 1),
            (i.ROUND_CEIL = 2),
            (i.ROUND_FLOOR = 3),
            (i.ROUND_HALF_UP = 4),
            (i.ROUND_HALF_DOWN = 5),
            (i.ROUND_HALF_EVEN = 6),
            (i.ROUND_HALF_CEIL = 7),
            (i.ROUND_HALF_FLOOR = 8),
            (i.clone = ee),
            (i.config = i.set = te),
            e === void 0 && (e = {}),
            e)
          )
            for (
              r = [`precision`, `rounding`, `toExpNeg`, `toExpPos`, `LN10`],
                t = 0;
              t < r.length;
            )
              e.hasOwnProperty((n = r[t++])) || (e[n] = this[n]);
          return (i.config(e), i);
        }
        function te(e) {
          if (!e || typeof e != `object`) throw Error(a + `Object expected`);
          var t,
            r,
            i,
            s = [
              `precision`,
              1,
              n,
              `rounding`,
              0,
              8,
              `toExpNeg`,
              -1 / 0,
              0,
              `toExpPos`,
              0,
              1 / 0,
            ];
          for (t = 0; t < s.length; t += 3)
            if ((i = e[(r = s[t])]) !== void 0) {
              if (c(i) === i && i >= s[t + 1] && i <= s[t + 2]) this[r] = i;
              else throw Error(o + r + `: ` + i);
            }
          if ((i = e[(r = `LN10`)]) !== void 0) {
            if (i == Math.LN10) this[r] = new this(i);
            else throw Error(o + r + `: ` + i);
          }
          return this;
        }
        ((r = ee(r)),
          (r.default = r.Decimal = r),
          (d = new r(1)),
          typeof define == `function` && define.amd
            ? define(function () {
                return r;
              })
            : t !== void 0 && t.exports
              ? (t.exports = r)
              : ((e ||=
                  typeof self < `u` && self && self.self == self
                    ? self
                    : Function(`return this`)()),
                (e.Decimal = r)));
      })(n);
    })(),
  ),
  tO = (e) => e,
  nO = { "@@functional/placeholder": !0 },
  rO = (e) => e === nO,
  iO = (e) =>
    function t() {
      return arguments.length === 0 ||
        (arguments.length === 1 &&
          rO(arguments.length <= 0 ? void 0 : arguments[0]))
        ? t
        : e(...arguments);
    },
  aO = (e, t) =>
    e === 1
      ? t
      : iO(function () {
          var n = [...arguments],
            r = n.filter((e) => e !== nO).length;
          return r >= e
            ? t(...n)
            : aO(
                e - r,
                iO(function () {
                  var e = [...arguments];
                  return t(...n.map((t) => (rO(t) ? e.shift() : t)), ...e);
                }),
              );
        }),
  oO = (e) => aO(e.length, e),
  sO = (e, t) => {
    for (var n = [], r = e; r < t; ++r) n[r - e] = r;
    return n;
  },
  cO = oO((e, t) =>
    Array.isArray(t)
      ? t.map(e)
      : Object.keys(t)
          .map((e) => t[e])
          .map(e),
  ),
  lO = function () {
    var e = [...arguments];
    if (!e.length) return tO;
    var t = e.reverse(),
      n = t[0],
      r = t.slice(1);
    return function () {
      return r.reduce((e, t) => t(e), n(...arguments));
    };
  },
  uO = (e) => (Array.isArray(e) ? e.reverse() : e.split(``).reverse().join(``)),
  dO = (e) => {
    var t = null,
      n = null;
    return function () {
      var r = [...arguments];
      return (
        (t && r.every((e, n) => e === t?.[n])) || ((t = r), (n = e(...r))), n
      );
    };
  };
function fO(e) {
  return e === 0
    ? 1
    : Math.floor(new Q.default(e).abs().log(10).toNumber()) + 1;
}
function pO(e, t, n) {
  for (var r = new Q.default(e), i = 0, a = []; r.lt(t) && i < 1e5;)
    (a.push(r.toNumber()), (r = r.add(n)), i++);
  return a;
}
(oO((e, t, n) => {
  var r = +e;
  return r + n * (+t - r);
}),
  oO((e, t, n) => {
    var r = t - +e;
    return ((r ||= 1 / 0), (n - e) / r);
  }),
  oO((e, t, n) => {
    var r = t - +e;
    return ((r ||= 1 / 0), Math.max(0, Math.min(1, (n - e) / r)));
  }));
var mO = (e) => {
    var [t, n] = e,
      [r, i] = [t, n];
    return (t > n && ([r, i] = [n, t]), [r, i]);
  },
  hO = (e, t, n) => {
    if (e.lte(0)) return new Q.default(0);
    var r = fO(e.toNumber()),
      i = new Q.default(10).pow(r),
      a = e.div(i),
      o = r === 1 ? 0.1 : 0.05,
      s = new Q.default(Math.ceil(a.div(o).toNumber())).add(n).mul(o).mul(i);
    return t
      ? new Q.default(s.toNumber())
      : new Q.default(Math.ceil(s.toNumber()));
  },
  gO = (e, t, n) => {
    var r = new Q.default(1),
      i = new Q.default(e);
    if (!i.isint() && n) {
      var a = Math.abs(e);
      a < 1
        ? ((r = new Q.default(10).pow(fO(e) - 1)),
          (i = new Q.default(Math.floor(i.div(r).toNumber())).mul(r)))
        : a > 1 && (i = new Q.default(Math.floor(e)));
    } else
      e === 0
        ? (i = new Q.default(Math.floor((t - 1) / 2)))
        : n || (i = new Q.default(Math.floor(e)));
    var o = Math.floor((t - 1) / 2);
    return lO(
      cO((e) => i.add(new Q.default(e - o).mul(r)).toNumber()),
      sO,
    )(0, t);
  },
  _O = function (e, t, n, r) {
    var i = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : 0;
    if (!Number.isFinite((t - e) / (n - 1)))
      return {
        step: new Q.default(0),
        tickMin: new Q.default(0),
        tickMax: new Q.default(0),
      };
    var a = hO(new Q.default(t).sub(e).div(n - 1), r, i),
      o;
    e <= 0 && t >= 0
      ? (o = new Q.default(0))
      : ((o = new Q.default(e).add(t).div(2)),
        (o = o.sub(new Q.default(o).mod(a))));
    var s = Math.ceil(o.sub(e).div(a).toNumber()),
      c = Math.ceil(new Q.default(t).sub(o).div(a).toNumber()),
      l = s + c + 1;
    return l > n
      ? _O(e, t, n, r, i + 1)
      : (l < n &&
          ((c = t > 0 ? c + (n - l) : c), (s = t > 0 ? s : s + (n - l))),
        {
          step: a,
          tickMin: o.sub(new Q.default(s).mul(a)),
          tickMax: o.add(new Q.default(c).mul(a)),
        });
  };
function vO(e) {
  var [t, n] = e,
    r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 6,
    i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !0,
    a = Math.max(r, 2),
    [o, s] = mO([t, n]);
  if (o === -1 / 0 || s === 1 / 0) {
    var c =
      s === 1 / 0
        ? [o, ...sO(0, r - 1).map(() => 1 / 0)]
        : [...sO(0, r - 1).map(() => -1 / 0), s];
    return t > n ? uO(c) : c;
  }
  if (o === s) return gO(o, r, i);
  var { step: l, tickMin: u, tickMax: d } = _O(o, s, a, i, 0),
    f = pO(u, d.add(new Q.default(0.1).mul(l)), l);
  return t > n ? uO(f) : f;
}
function yO(e, t) {
  var [n, r] = e,
    i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !0,
    [a, o] = mO([n, r]);
  if (a === -1 / 0 || o === 1 / 0) return [n, r];
  if (a === o) return [a];
  var s = Math.max(t, 2),
    c = hO(new Q.default(o).sub(a).div(s - 1), i, 0),
    l = [...pO(new Q.default(a), new Q.default(o), c), o];
  return (i === !1 && (l = l.map((e) => Math.round(e))), n > r ? uO(l) : l);
}
var bO = dO(vO),
  xO = dO(yO),
  SO = (e) => e.rootProps.maxBarSize,
  CO = (e) => e.rootProps.barGap,
  wO = (e) => e.rootProps.barCategoryGap,
  TO = (e) => e.rootProps.barSize,
  EO = (e) => e.rootProps.stackOffset,
  DO = (e) => e.options.chartName,
  OO = (e) => e.rootProps.syncId,
  kO = (e) => e.rootProps.syncMethod,
  AO = (e) => e.options.eventEmitter,
  jO = {
    allowDuplicatedCategory: !0,
    angleAxisId: 0,
    axisLine: !0,
    cx: 0,
    cy: 0,
    orientation: `outer`,
    reversed: !1,
    scale: `auto`,
    tick: !0,
    tickLine: !0,
    tickSize: 8,
    type: `category`,
  },
  MO = {
    allowDataOverflow: !1,
    allowDuplicatedCategory: !0,
    angle: 0,
    axisLine: !0,
    cx: 0,
    cy: 0,
    orientation: `right`,
    radiusAxisId: 0,
    scale: `auto`,
    stroke: `#ccc`,
    tick: !0,
    tickCount: 5,
    type: `number`,
  },
  NO = (e, t) => {
    if (e && t) return e != null && e.reversed ? [t[1], t[0]] : t;
  },
  PO = {
    allowDataOverflow: !1,
    allowDecimals: !1,
    allowDuplicatedCategory: !1,
    dataKey: void 0,
    domain: void 0,
    id: jO.angleAxisId,
    includeHidden: !1,
    name: void 0,
    reversed: jO.reversed,
    scale: jO.scale,
    tick: jO.tick,
    tickCount: void 0,
    ticks: void 0,
    type: jO.type,
    unit: void 0,
  },
  FO = {
    allowDataOverflow: MO.allowDataOverflow,
    allowDecimals: !1,
    allowDuplicatedCategory: MO.allowDuplicatedCategory,
    dataKey: void 0,
    domain: void 0,
    id: MO.radiusAxisId,
    includeHidden: !1,
    name: void 0,
    reversed: !1,
    scale: MO.scale,
    tick: MO.tick,
    tickCount: MO.tickCount,
    ticks: void 0,
    type: MO.type,
    unit: void 0,
  },
  IO = {
    allowDataOverflow: !1,
    allowDecimals: !1,
    allowDuplicatedCategory: jO.allowDuplicatedCategory,
    dataKey: void 0,
    domain: void 0,
    id: jO.angleAxisId,
    includeHidden: !1,
    name: void 0,
    reversed: !1,
    scale: jO.scale,
    tick: jO.tick,
    tickCount: void 0,
    ticks: void 0,
    type: `number`,
    unit: void 0,
  },
  LO = {
    allowDataOverflow: MO.allowDataOverflow,
    allowDecimals: !1,
    allowDuplicatedCategory: MO.allowDuplicatedCategory,
    dataKey: void 0,
    domain: void 0,
    id: MO.radiusAxisId,
    includeHidden: !1,
    name: void 0,
    reversed: !1,
    scale: MO.scale,
    tick: MO.tick,
    tickCount: MO.tickCount,
    ticks: void 0,
    type: `category`,
    unit: void 0,
  },
  RO = (e, t) =>
    e.polarAxis.angleAxis[t] == null
      ? e.layout.layoutType === `radial`
        ? IO
        : PO
      : e.polarAxis.angleAxis[t],
  zO = (e, t) =>
    e.polarAxis.radiusAxis[t] == null
      ? e.layout.layoutType === `radial`
        ? LO
        : FO
      : e.polarAxis.radiusAxis[t],
  BO = (e) => e.polarOptions,
  VO = Y([Yv, Xv, py], dv),
  HO = Y([BO, VO], (e, t) => {
    if (e != null) return bp(e.innerRadius, t, 0);
  }),
  UO = Y([BO, VO], (e, t) => {
    if (e != null) return bp(e.outerRadius, t, t * 0.8);
  }),
  WO = Y([BO], (e) => {
    if (e == null) return [0, 0];
    var { startAngle: t, endAngle: n } = e;
    return [t, n];
  }),
  GO = Y([RO, WO], NO),
  KO = Y([VO, HO, UO], (e, t, n) => {
    if (e != null && t != null && n != null) return [t, n];
  }),
  qO = Y([zO, KO], NO),
  JO = Y([X, BO, HO, UO, Yv, Xv], (e, t, n, r, i, a) => {
    if (
      !(
        (e !== `centric` && e !== `radial`) ||
        t == null ||
        n == null ||
        r == null
      )
    ) {
      var { cx: o, cy: s, startAngle: c, endAngle: l } = t;
      return {
        cx: bp(o, i, i / 2),
        cy: bp(s, a, a / 2),
        innerRadius: n,
        outerRadius: r,
        startAngle: c,
        endAngle: l,
        clockWise: !1,
      };
    }
  }),
  YO = (e, t) => t,
  XO = (e, t, n) => n;
function ZO(e) {
  return e?.id;
}
var QO = (e) => {
    var t = X(e);
    return t === `horizontal`
      ? `xAxis`
      : t === `vertical`
        ? `yAxis`
        : t === `centric`
          ? `angleAxis`
          : `radiusAxis`;
  },
  $O = (e) => e.tooltip.settings.axisId,
  ek = (e) => Sk(e, QO(e), $O(e)),
  tk = Y([ek], (e) => e?.dataKey);
function nk(e, t, n) {
  var { chartData: r = [] } = t,
    { allowDuplicatedCategory: i, dataKey: a } = n,
    o = new Map();
  return (
    e.forEach((e) => {
      var t = e.data ?? r;
      if (t != null && t.length !== 0) {
        var n = ZO(e);
        t.forEach((t, r) => {
          var s = a == null || i ? r : String(wv(t, a, null)),
            c = wv(t, e.dataKey, 0),
            l = o.has(s) ? o.get(s) : {};
          (Object.assign(l, { [n]: c }), o.set(s, l));
        });
      }
    }),
    Array.from(o.values())
  );
}
function rk(e) {
  return e.stackId != null && e.dataKey != null;
}
var ik = (e, t) =>
  e === t ? !0 : e == null || t == null ? !1 : e[0] === t[0] && e[1] === t[1];
function ak(e, t) {
  return Array.isArray(e) &&
    Array.isArray(t) &&
    e.length === 0 &&
    t.length === 0
    ? !0
    : e === t;
}
function ok(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function sk(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? ok(Object(n), !0).forEach(function (t) {
          ck(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : ok(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function ck(e, t, n) {
  return (
    (t = lk(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function lk(e) {
  var t = uk(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function uk(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
var dk = [0, `auto`],
  fk = {
    allowDataOverflow: !1,
    allowDecimals: !0,
    allowDuplicatedCategory: !0,
    angle: 0,
    dataKey: void 0,
    domain: void 0,
    height: 30,
    hide: !0,
    id: 0,
    includeHidden: !1,
    interval: `preserveEnd`,
    minTickGap: 5,
    mirror: !1,
    name: void 0,
    orientation: `bottom`,
    padding: { left: 0, right: 0 },
    reversed: !1,
    scale: `auto`,
    tick: !0,
    tickCount: 5,
    tickFormatter: void 0,
    ticks: void 0,
    type: `category`,
    unit: void 0,
  },
  pk = (e, t) => e.cartesianAxis.xAxis[t],
  mk = (e, t) => pk(e, t) ?? fk,
  hk = {
    allowDataOverflow: !1,
    allowDecimals: !0,
    allowDuplicatedCategory: !0,
    angle: 0,
    dataKey: void 0,
    domain: dk,
    hide: !0,
    id: 0,
    includeHidden: !1,
    interval: `preserveEnd`,
    minTickGap: 5,
    mirror: !1,
    name: void 0,
    orientation: `left`,
    padding: { top: 0, bottom: 0 },
    reversed: !1,
    scale: `auto`,
    tick: !0,
    tickCount: 5,
    tickFormatter: void 0,
    ticks: void 0,
    type: `number`,
    unit: void 0,
    width: 60,
  },
  gk = (e, t) => e.cartesianAxis.yAxis[t],
  _k = (e, t) => gk(e, t) ?? hk,
  vk = {
    domain: [0, `auto`],
    includeHidden: !1,
    reversed: !1,
    allowDataOverflow: !1,
    allowDuplicatedCategory: !1,
    dataKey: void 0,
    id: 0,
    name: ``,
    range: [64, 64],
    scale: `auto`,
    type: `number`,
    unit: ``,
  },
  yk = (e, t) => e.cartesianAxis.zAxis[t] ?? vk,
  bk = (e, t, n) => {
    switch (t) {
      case `xAxis`:
        return mk(e, n);
      case `yAxis`:
        return _k(e, n);
      case `zAxis`:
        return yk(e, n);
      case `angleAxis`:
        return RO(e, n);
      case `radiusAxis`:
        return zO(e, n);
      default:
        throw Error(`Unexpected axis type: ${t}`);
    }
  },
  xk = (e, t, n) => {
    switch (t) {
      case `xAxis`:
        return mk(e, n);
      case `yAxis`:
        return _k(e, n);
      default:
        throw Error(`Unexpected axis type: ${t}`);
    }
  },
  Sk = (e, t, n) => {
    switch (t) {
      case `xAxis`:
        return mk(e, n);
      case `yAxis`:
        return _k(e, n);
      case `angleAxis`:
        return RO(e, n);
      case `radiusAxis`:
        return zO(e, n);
      default:
        throw Error(`Unexpected axis type: ${t}`);
    }
  },
  Ck = (e) =>
    e.graphicalItems.cartesianItems.some((e) => e.type === `bar`) ||
    e.graphicalItems.polarItems.some((e) => e.type === `radialBar`);
function wk(e, t) {
  return (n) => {
    switch (e) {
      case `xAxis`:
        return `xAxisId` in n && n.xAxisId === t;
      case `yAxis`:
        return `yAxisId` in n && n.yAxisId === t;
      case `zAxis`:
        return `zAxisId` in n && n.zAxisId === t;
      case `angleAxis`:
        return `angleAxisId` in n && n.angleAxisId === t;
      case `radiusAxis`:
        return `radiusAxisId` in n && n.radiusAxisId === t;
      default:
        return !1;
    }
  };
}
var Tk = (e) => e.graphicalItems.cartesianItems,
  Ek = Y([YO, XO], wk),
  Dk = (e, t, n) =>
    e.filter(n).filter((e) => t?.includeHidden === !0 || !e.hide),
  Ok = Y([Tk, bk, Ek], Dk, { memoizeOptions: { resultEqualityCheck: ak } }),
  kk = Y([Ok], (e) =>
    e.filter((e) => e.type === `area` || e.type === `bar`).filter(rk),
  ),
  Ak = (e) => e.filter((e) => !(`stackId` in e) || e.stackId === void 0),
  jk = Y([Ok], Ak),
  Mk = (e) =>
    e
      .map((e) => e.data)
      .filter(Boolean)
      .flat(1),
  Nk = Y([Ok], Mk, { memoizeOptions: { resultEqualityCheck: ak } }),
  Pk = (e, t) => {
    var { chartData: n = [], dataStartIndex: r, dataEndIndex: i } = t;
    return e.length > 0 ? e : n.slice(r, i + 1);
  },
  Fk = Y([Nk, XD], Pk),
  Ik = (e, t, n) =>
    t?.dataKey == null
      ? n.length > 0
        ? n
            .map((e) => e.dataKey)
            .flatMap((t) => e.map((e) => ({ value: wv(e, t) })))
        : e.map((e) => ({ value: e }))
      : e.map((e) => ({ value: wv(e, t.dataKey) })),
  Lk = Y([Fk, bk, Ok], Ik);
function Rk(e, t) {
  switch (e) {
    case `xAxis`:
      return t.direction === `x`;
    case `yAxis`:
      return t.direction === `y`;
    default:
      return !1;
  }
}
function zk(e) {
  if (_p(e) || e instanceof Date) {
    var t = Number(e);
    if (jy(t)) return t;
  }
}
function Bk(e) {
  if (Array.isArray(e)) {
    var t = [zk(e[0]), zk(e[1])];
    return ZD(t) ? t : void 0;
  }
  var n = zk(e);
  if (n != null) return [n, n];
}
function Vk(e) {
  return e.map(zk).filter(ix);
}
function Hk(e, t, n) {
  return !n || typeof t != `number` || hp(t) || !n.length
    ? []
    : Vk(
        n.flatMap((n) => {
          var r = wv(e, n.dataKey),
            i,
            a;
          if ((Array.isArray(r) ? ([i, a] = r) : (i = a = r), jy(i) && jy(a)))
            return [t - i, t + a];
        }),
      );
}
var Uk = Y([kk, XD, ek], nk),
  Wk = (e, t, n) => {
    var r = t.reduce(
      (e, t) => (
        t.stackId == null ||
          (e[t.stackId] ?? (e[t.stackId] = []), e[t.stackId].push(t)),
        e
      ),
      {},
    );
    return Object.fromEntries(
      Object.entries(r).map((t) => {
        var [r, i] = t;
        return [r, { stackedData: Pv(e, i.map(ZO), n), graphicalItems: i }];
      }),
    );
  },
  Gk = Y([Uk, kk, EO], Wk),
  Kk = (e, t, n, r) => {
    var { dataStartIndex: i, dataEndIndex: a } = t;
    if (r == null && n !== `zAxis`) {
      var o = Bv(e, i, a);
      if (o == null || o[0] !== 0 || o[1] !== 0) return o;
    }
  },
  qk = Y([bk], (e) => e.allowDataOverflow),
  Jk = (e) => {
    if (e == null || !(`domain` in e)) return dk;
    if (e.domain != null) return e.domain;
    if (e.ticks != null) {
      if (e.type === `number`) {
        var t = Vk(e.ticks);
        return [Math.min(...t), Math.max(...t)];
      }
      if (e.type === `category`) return e.ticks.map(String);
    }
    return e?.domain ?? dk;
  },
  Yk = Y([bk], Jk),
  Xk = Y([Yk, qk], $D),
  Zk = Y([Gk, JD, YO, Xk], Kk, { memoizeOptions: { resultEqualityCheck: ik } }),
  Qk = (e) => e.errorBars,
  $k = (e, t, n) =>
    e
      .flatMap((e) => t[e.id])
      .filter(Boolean)
      .filter((e) => Rk(n, e)),
  eA = function () {
    var e = [...arguments].filter(Boolean);
    if (e.length !== 0) {
      var t = e.flat();
      return [Math.min(...t), Math.max(...t)];
    }
  },
  tA = (e, t, n, r, i) => {
    var a, o;
    if (
      (n.length > 0 &&
        e.forEach((e) => {
          n.forEach((n) => {
            var s = r[n.id]?.filter((e) => Rk(i, e)),
              c = wv(e, t.dataKey ?? n.dataKey),
              l = Hk(e, c, s);
            if (l.length >= 2) {
              var u = Math.min(...l),
                d = Math.max(...l);
              ((a == null || u < a) && (a = u),
                (o == null || d > o) && (o = d));
            }
            var f = Bk(c);
            f != null &&
              ((a = a == null ? f[0] : Math.min(a, f[0])),
              (o = o == null ? f[1] : Math.max(o, f[1])));
          });
        }),
      t?.dataKey != null &&
        e.forEach((e) => {
          var n = Bk(wv(e, t.dataKey));
          n != null &&
            ((a = a == null ? n[0] : Math.min(a, n[0])),
            (o = o == null ? n[1] : Math.max(o, n[1])));
        }),
      jy(a) && jy(o))
    )
      return [a, o];
  },
  nA = Y([Fk, bk, jk, Qk, YO], tA, {
    memoizeOptions: { resultEqualityCheck: ik },
  });
function rA(e) {
  var { value: t } = e;
  if (_p(t) || t instanceof Date) return t;
}
var iA = (e, t, n) => {
    var r = e.map(rA).filter((e) => e != null);
    return n && (t.dataKey == null || (t.allowDuplicatedCategory && xp(r)))
      ? (0, KD.default)(0, e.length)
      : t.allowDuplicatedCategory
        ? r
        : Array.from(new Set(r));
  },
  aA = (e) => e.referenceElements.dots,
  oA = (e, t, n) =>
    e
      .filter((e) => e.ifOverflow === `extendDomain`)
      .filter((e) => (t === `xAxis` ? e.xAxisId === n : e.yAxisId === n)),
  sA = Y([aA, YO, XO], oA),
  cA = (e) => e.referenceElements.areas,
  lA = Y([cA, YO, XO], oA),
  uA = (e) => e.referenceElements.lines,
  dA = Y([uA, YO, XO], oA),
  fA = (e, t) => {
    var n = Vk(e.map((e) => (t === `xAxis` ? e.x : e.y)));
    if (n.length !== 0) return [Math.min(...n), Math.max(...n)];
  },
  pA = Y(sA, YO, fA),
  mA = (e, t) => {
    var n = Vk(
      e.flatMap((e) => [
        t === `xAxis` ? e.x1 : e.y1,
        t === `xAxis` ? e.x2 : e.y2,
      ]),
    );
    if (n.length !== 0) return [Math.min(...n), Math.max(...n)];
  },
  hA = Y([lA, YO], mA),
  gA = (e, t) => {
    var n = Vk(e.map((e) => (t === `xAxis` ? e.x : e.y)));
    if (n.length !== 0) return [Math.min(...n), Math.max(...n)];
  },
  _A = Y(pA, Y(dA, YO, gA), hA, (e, t, n) => eA(e, n, t)),
  vA = (e, t, n, r, i, a, o, s) =>
    n ??
    eO(
      t,
      (o === `vertical` && s === `xAxis`) ||
        (o === `horizontal` && s === `yAxis`)
        ? eA(r, a, i)
        : eA(a, i),
      e.allowDataOverflow,
    ),
  yA = Y([bk, Yk, Xk, Zk, nA, _A, X, YO], vA, {
    memoizeOptions: { resultEqualityCheck: ik },
  }),
  bA = [0, 1],
  xA = (e, t, n, r, i, a, o) => {
    if ((e != null && n != null && n.length !== 0) || o !== void 0) {
      var { dataKey: s, type: c } = e,
        l = Dv(t, a);
      return l && s == null
        ? (0, KD.default)(0, n.length)
        : c === `category`
          ? iA(r, e, l)
          : i === `expand`
            ? bA
            : o;
    }
  },
  SA = Y([bk, X, Fk, Lk, EO, YO, yA], xA),
  CA = (e, t, n, r, i) => {
    if (e != null) {
      var { scale: a, type: o } = e;
      if (a === `auto`)
        return t === `radial` && i === `radiusAxis`
          ? `band`
          : t === `radial` && i === `angleAxis`
            ? `linear`
            : o === `category` &&
                r &&
                (r.indexOf(`LineChart`) >= 0 ||
                  r.indexOf(`AreaChart`) >= 0 ||
                  (r.indexOf(`ComposedChart`) >= 0 && !n))
              ? `point`
              : o === `category`
                ? `band`
                : `linear`;
      if (typeof a == `string`) {
        var s = `scale${Tp(a)}`;
        return s in qD ? s : `point`;
      }
    }
  },
  wA = Y([bk, X, Ck, DO, YO], CA);
function TA(e) {
  if (e != null) {
    if (e in qD) return qD[e]();
    var t = `scale${Tp(e)}`;
    if (t in qD) return qD[t]();
  }
}
function EA(e, t, n, r) {
  if (n != null && r != null) {
    if (typeof e.scale == `function`) return e.scale.copy().domain(n).range(r);
    var i = TA(t);
    if (i != null) {
      var a = i.domain(n).range(r);
      return (jv(a), a);
    }
  }
}
var DA = (e, t, n) => {
    var r = Jk(t);
    if (n === `auto` || n === `linear`) {
      if (
        t != null &&
        t.tickCount &&
        Array.isArray(r) &&
        (r[0] === `auto` || r[1] === `auto`) &&
        ZD(e)
      )
        return bO(e, t.tickCount, t.allowDecimals);
      if (t != null && t.tickCount && t.type === `number` && ZD(e))
        return xO(e, t.tickCount, t.allowDecimals);
    }
  },
  OA = Y([SA, Sk, wA], DA),
  kA = (e, t, n, r) => {
    if (
      r !== `angleAxis` &&
      e?.type === `number` &&
      ZD(t) &&
      Array.isArray(n) &&
      n.length > 0
    ) {
      var i = t[0],
        a = n[0],
        o = t[1],
        s = n[n.length - 1];
      return [Math.min(i, a), Math.max(o, s)];
    }
    return t;
  },
  AA = Y([bk, SA, OA, YO], kA),
  jA = Y(
    Y(Lk, bk, (e, t) => {
      if (t && t.type === `number`) {
        var n = 1 / 0,
          r = Array.from(Vk(e.map((e) => e.value))).sort((e, t) => e - t);
        if (r.length < 2) return 1 / 0;
        var i = r[r.length - 1] - r[0];
        if (i === 0) return 1 / 0;
        for (var a = 0; a < r.length - 1; a++) {
          var o = r[a + 1] - r[a];
          n = Math.min(n, o);
        }
        return n / i;
      }
    }),
    X,
    wO,
    py,
    (e, t, n, r) => r,
    (e, t, n, r, i) => {
      if (!jy(e)) return 0;
      var a = t === `vertical` ? r.height : r.width;
      if (i === `gap`) return (e * a) / 2;
      if (i === `no-gap`) {
        var o = bp(n, e * a),
          s = (e * a) / 2;
        return s - o - ((s - o) / a) * o;
      }
      return 0;
    },
  ),
  MA = (e, t) => {
    var n = mk(e, t);
    return n == null || typeof n.padding != `string`
      ? 0
      : jA(e, `xAxis`, t, n.padding);
  },
  NA = (e, t) => {
    var n = _k(e, t);
    return n == null || typeof n.padding != `string`
      ? 0
      : jA(e, `yAxis`, t, n.padding);
  },
  PA = Y(mk, MA, (e, t) => {
    if (e == null) return { left: 0, right: 0 };
    var { padding: n } = e;
    return typeof n == `string`
      ? { left: t, right: t }
      : { left: (n.left ?? 0) + t, right: (n.right ?? 0) + t };
  }),
  FA = Y(_k, NA, (e, t) => {
    if (e == null) return { top: 0, bottom: 0 };
    var { padding: n } = e;
    return typeof n == `string`
      ? { top: t, bottom: t }
      : { top: (n.top ?? 0) + t, bottom: (n.bottom ?? 0) + t };
  }),
  IA = Y([py, PA, yy, vy, (e, t, n) => n], (e, t, n, r, i) => {
    var { padding: a } = r;
    return i
      ? [a.left, n.width - a.right]
      : [e.left + t.left, e.left + e.width - t.right];
  }),
  LA = Y([py, X, FA, yy, vy, (e, t, n) => n], (e, t, n, r, i, a) => {
    var { padding: o } = i;
    return a
      ? [r.height - o.bottom, o.top]
      : t === `horizontal`
        ? [e.top + e.height - n.bottom, e.top + n.top]
        : [e.top + n.top, e.top + e.height - n.bottom];
  }),
  RA = (e, t, n, r) => {
    switch (t) {
      case `xAxis`:
        return IA(e, n, r);
      case `yAxis`:
        return LA(e, n, r);
      case `zAxis`:
        return yk(e, n)?.range;
      case `angleAxis`:
        return WO(e);
      case `radiusAxis`:
        return KO(e, n);
      default:
        return;
    }
  },
  zA = Y([bk, RA], NO),
  BA = Y([bk, wA, AA, zA], EA);
Y([Ok, Qk, YO], $k);
function VA(e, t) {
  return e.id < t.id ? -1 : +(e.id > t.id);
}
var HA = (e, t) => t,
  UA = (e, t, n) => n,
  WA = Y($v, HA, UA, (e, t, n) =>
    e
      .filter((e) => e.orientation === t)
      .filter((e) => e.mirror === n)
      .sort(VA),
  ),
  GA = Y(ey, HA, UA, (e, t, n) =>
    e
      .filter((e) => e.orientation === t)
      .filter((e) => e.mirror === n)
      .sort(VA),
  ),
  KA = (e, t) => ({ width: e.width, height: t.height }),
  qA = (e, t) => ({
    width: typeof t.width == `number` ? t.width : 60,
    height: e.height,
  }),
  JA = Y(py, mk, KA),
  YA = (e, t, n) => {
    switch (t) {
      case `top`:
        return e.top;
      case `bottom`:
        return n - e.bottom;
      default:
        return 0;
    }
  },
  XA = (e, t, n) => {
    switch (t) {
      case `left`:
        return e.left;
      case `right`:
        return n - e.right;
      default:
        return 0;
    }
  },
  ZA = Y(Xv, py, WA, HA, UA, (e, t, n, r, i) => {
    var a = {},
      o;
    return (
      n.forEach((n) => {
        var s = KA(t, n);
        o ??= YA(t, r, e);
        var c = (r === `top` && !i) || (r === `bottom` && i);
        ((a[n.id] = o - Number(c) * s.height), (o += (c ? -1 : 1) * s.height));
      }),
      a
    );
  }),
  QA = Y(Yv, py, GA, HA, UA, (e, t, n, r, i) => {
    var a = {},
      o;
    return (
      n.forEach((n) => {
        var s = qA(t, n);
        o ??= XA(t, r, e);
        var c = (r === `left` && !i) || (r === `right` && i);
        ((a[n.id] = o - Number(c) * s.width), (o += (c ? -1 : 1) * s.width));
      }),
      a
    );
  }),
  $A = Y(
    [
      py,
      mk,
      (e, t) => {
        var n = mk(e, t);
        if (n != null) return ZA(e, n.orientation, n.mirror);
      },
      (e, t) => t,
    ],
    (e, t, n, r) => {
      if (t != null) {
        var i = n?.[r];
        return i == null ? { x: e.left, y: 0 } : { x: e.left, y: i };
      }
    },
  ),
  ej = Y(
    [
      py,
      _k,
      (e, t) => {
        var n = _k(e, t);
        if (n != null) return QA(e, n.orientation, n.mirror);
      },
      (e, t) => t,
    ],
    (e, t, n, r) => {
      if (t != null) {
        var i = n?.[r];
        return i == null ? { x: 0, y: e.top } : { x: i, y: e.top };
      }
    },
  ),
  tj = Y(py, _k, (e, t) => ({
    width: typeof t.width == `number` ? t.width : 60,
    height: e.height,
  })),
  nj = (e, t, n) => {
    switch (t) {
      case `xAxis`:
        return JA(e, n).width;
      case `yAxis`:
        return tj(e, n).height;
      default:
        return;
    }
  },
  rj = (e, t, n, r) => {
    if (n != null) {
      var { allowDuplicatedCategory: i, type: a, dataKey: o } = n,
        s = Dv(e, r),
        c = t.map((e) => e.value);
      if (o && s && a === `category` && i && xp(c)) return c;
    }
  },
  ij = Y([X, Lk, bk, YO], rj),
  aj = (e, t, n, r) => {
    if (n != null && n.dataKey != null) {
      var { type: i, scale: a } = n;
      if (Dv(e, r) && (i === `number` || a !== `auto`))
        return t.map((e) => e.value);
    }
  },
  oj = Y([X, Lk, Sk, YO], aj),
  sj = Y([X, xk, wA, BA, ij, oj, RA, OA, YO], (e, t, n, r, i, a, o, s, c) => {
    if (t == null) return null;
    var l = Dv(e, c);
    return {
      angle: t.angle,
      interval: t.interval,
      minTickGap: t.minTickGap,
      orientation: t.orientation,
      tick: t.tick,
      tickCount: t.tickCount,
      tickFormatter: t.tickFormatter,
      ticks: t.ticks,
      type: t.type,
      unit: t.unit,
      axisType: c,
      categoricalDomain: a,
      duplicateDomain: i,
      isCategorical: l,
      niceTicks: s,
      range: o,
      realScaleType: n,
      scale: r,
    };
  }),
  cj = (e, t, n, r, i, a, o, s, c) => {
    if (t != null && r != null) {
      var l = Dv(e, c),
        { type: u, ticks: d, tickCount: f } = t,
        p =
          n === `scaleBand` && typeof r.bandwidth == `function`
            ? r.bandwidth() / 2
            : 2,
        m = u === `category` && r.bandwidth ? r.bandwidth() / p : 0;
      m =
        c === `angleAxis` && a != null && a.length >= 2
          ? mp(a[0] - a[1]) * 2 * m
          : m;
      var h = d || i;
      return h
        ? h
            .map((e, t) => ({
              index: t,
              coordinate: r(o ? o.indexOf(e) : e) + m,
              value: e,
              offset: m,
            }))
            .filter((e) => !hp(e.coordinate))
        : l && s
          ? s.map((e, t) => ({
              coordinate: r(e) + m,
              value: e,
              index: t,
              offset: m,
            }))
          : r.ticks
            ? r
                .ticks(f)
                .map((e) => ({ coordinate: r(e) + m, value: e, offset: m }))
            : r
                .domain()
                .map((e, t) => ({
                  coordinate: r(e) + m,
                  value: o ? o[e] : e,
                  index: t,
                  offset: m,
                }));
    }
  },
  lj = Y([X, Sk, wA, BA, OA, RA, ij, oj, YO], cj),
  uj = (e, t, n, r, i, a, o) => {
    if (t != null && n != null && r != null && r[0] !== r[1]) {
      var s = Dv(e, o),
        { tickCount: c } = t,
        l = 0;
      return (
        (l = o === `angleAxis` && r?.length >= 2 ? mp(r[0] - r[1]) * 2 * l : l),
        s && a
          ? a.map((e, t) => ({
              coordinate: n(e) + l,
              value: e,
              index: t,
              offset: l,
            }))
          : n.ticks
            ? n
                .ticks(c)
                .map((e) => ({ coordinate: n(e) + l, value: e, offset: l }))
            : n
                .domain()
                .map((e, t) => ({
                  coordinate: n(e) + l,
                  value: i ? i[e] : e,
                  index: t,
                  offset: l,
                }))
      );
    }
  },
  dj = Y([X, Sk, BA, RA, ij, oj, YO], uj),
  fj = Y(bk, BA, (e, t) => {
    if (e != null && t != null) return sk(sk({}, e), {}, { scale: t });
  });
Y(
  (e, t, n) => yk(e, n),
  Y([bk, wA, SA, zA], EA),
  (e, t) => {
    if (e != null && t != null) return sk(sk({}, e), {}, { scale: t });
  },
);
var pj = Y([X, $v, ey], (e, t, n) => {
    switch (e) {
      case `horizontal`:
        return t.some((e) => e.reversed) ? `right-to-left` : `left-to-right`;
      case `vertical`:
        return n.some((e) => e.reversed) ? `bottom-to-top` : `top-to-bottom`;
      case `centric`:
      case `radial`:
        return `left-to-right`;
      default:
        return;
    }
  }),
  mj = (e) => e.options.defaultTooltipEventType,
  hj = (e) => e.options.validateTooltipEventTypes;
function gj(e, t, n) {
  if (e == null) return t;
  var r = e ? `axis` : `item`;
  return n == null ? t : n.includes(r) ? r : t;
}
function _j(e, t) {
  return gj(t, mj(e), hj(e));
}
function vj(e) {
  return J((t) => _j(t, e));
}
var yj = (e, t) => {
    var n,
      r = Number(t);
    if (!(hp(r) || t == null))
      return r >= 0
        ? e == null || (n = e[r]) == null
          ? void 0
          : n.value
        : void 0;
  },
  bj = (e) => e.tooltip.settings,
  xj = { active: !1, index: null, dataKey: void 0, coordinate: void 0 },
  Sj = s_({
    name: `tooltip`,
    initialState: {
      itemInteraction: { click: xj, hover: xj },
      axisInteraction: { click: xj, hover: xj },
      keyboardInteraction: xj,
      syncInteraction: {
        active: !1,
        index: null,
        dataKey: void 0,
        label: void 0,
        coordinate: void 0,
        sourceViewBox: void 0,
      },
      tooltipItemPayloads: [],
      settings: {
        shared: void 0,
        trigger: `hover`,
        axisId: 0,
        active: !1,
        defaultIndex: void 0,
      },
    },
    reducers: {
      addTooltipEntrySettings: {
        reducer(e, t) {
          e.tooltipItemPayloads.push(lg(t.payload));
        },
        prepare: Lg(),
      },
      removeTooltipEntrySettings: {
        reducer(e, t) {
          var n = ig(e).tooltipItemPayloads.indexOf(lg(t.payload));
          n > -1 && e.tooltipItemPayloads.splice(n, 1);
        },
        prepare: Lg(),
      },
      setTooltipSettingsState(e, t) {
        e.settings = t.payload;
      },
      setActiveMouseOverItemIndex(e, t) {
        ((e.syncInteraction.active = !1),
          (e.keyboardInteraction.active = !1),
          (e.itemInteraction.hover.active = !0),
          (e.itemInteraction.hover.index = t.payload.activeIndex),
          (e.itemInteraction.hover.dataKey = t.payload.activeDataKey),
          (e.itemInteraction.hover.coordinate = t.payload.activeCoordinate));
      },
      mouseLeaveChart(e) {
        ((e.itemInteraction.hover.active = !1),
          (e.axisInteraction.hover.active = !1));
      },
      mouseLeaveItem(e) {
        e.itemInteraction.hover.active = !1;
      },
      setActiveClickItemIndex(e, t) {
        ((e.syncInteraction.active = !1),
          (e.itemInteraction.click.active = !0),
          (e.keyboardInteraction.active = !1),
          (e.itemInteraction.click.index = t.payload.activeIndex),
          (e.itemInteraction.click.dataKey = t.payload.activeDataKey),
          (e.itemInteraction.click.coordinate = t.payload.activeCoordinate));
      },
      setMouseOverAxisIndex(e, t) {
        ((e.syncInteraction.active = !1),
          (e.axisInteraction.hover.active = !0),
          (e.keyboardInteraction.active = !1),
          (e.axisInteraction.hover.index = t.payload.activeIndex),
          (e.axisInteraction.hover.dataKey = t.payload.activeDataKey),
          (e.axisInteraction.hover.coordinate = t.payload.activeCoordinate));
      },
      setMouseClickAxisIndex(e, t) {
        ((e.syncInteraction.active = !1),
          (e.keyboardInteraction.active = !1),
          (e.axisInteraction.click.active = !0),
          (e.axisInteraction.click.index = t.payload.activeIndex),
          (e.axisInteraction.click.dataKey = t.payload.activeDataKey),
          (e.axisInteraction.click.coordinate = t.payload.activeCoordinate));
      },
      setSyncInteraction(e, t) {
        e.syncInteraction = t.payload;
      },
      setKeyboardInteraction(e, t) {
        ((e.keyboardInteraction.active = t.payload.active),
          (e.keyboardInteraction.index = t.payload.activeIndex),
          (e.keyboardInteraction.coordinate = t.payload.activeCoordinate),
          (e.keyboardInteraction.dataKey = t.payload.activeDataKey));
      },
    },
  }),
  {
    addTooltipEntrySettings: Cj,
    removeTooltipEntrySettings: wj,
    setTooltipSettingsState: Tj,
    setActiveMouseOverItemIndex: Ej,
    mouseLeaveItem: Dj,
    mouseLeaveChart: Oj,
    setActiveClickItemIndex: kj,
    setMouseOverAxisIndex: Aj,
    setMouseClickAxisIndex: jj,
    setSyncInteraction: Mj,
    setKeyboardInteraction: Nj,
  } = Sj.actions,
  Pj = Sj.reducer;
function Fj(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function Ij(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? Fj(Object(n), !0).forEach(function (t) {
          Lj(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : Fj(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function Lj(e, t, n) {
  return (
    (t = Rj(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function Rj(e) {
  var t = zj(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function zj(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function Bj(e, t, n) {
  return t === `axis`
    ? n === `click`
      ? e.axisInteraction.click
      : e.axisInteraction.hover
    : n === `click`
      ? e.itemInteraction.click
      : e.itemInteraction.hover;
}
function Vj(e) {
  return e.index != null;
}
var Hj = (e, t, n, r) => {
    if (t == null) return xj;
    var i = Bj(e, t, n);
    if (i == null) return xj;
    if (i.active) return i;
    if (e.keyboardInteraction.active) return e.keyboardInteraction;
    if (e.syncInteraction.active && e.syncInteraction.index != null)
      return e.syncInteraction;
    var a = e.settings.active === !0;
    if (Vj(i)) {
      if (a) return Ij(Ij({}, i), {}, { active: !0 });
    } else if (r != null)
      return { active: !0, coordinate: void 0, dataKey: void 0, index: r };
    return Ij(Ij({}, xj), {}, { coordinate: i.coordinate });
  },
  Uj = (e, t) => {
    var n = e?.index;
    if (n == null) return null;
    var r = Number(n);
    if (!jy(r)) return n;
    var i = 0,
      a = 1 / 0;
    return (
      t.length > 0 && (a = t.length - 1), String(Math.max(i, Math.min(r, a)))
    );
  },
  Wj = (e, t, n, r, i, a, o, s) => {
    if (a != null && s != null) {
      var c = o[0],
        l = c == null ? void 0 : s(c.positions, a);
      if (l != null) return l;
      var u = i?.[Number(a)];
      if (u)
        switch (n) {
          case `horizontal`:
            return { x: u.coordinate, y: (r.top + t) / 2 };
          default:
            return { x: (r.left + e) / 2, y: u.coordinate };
        }
    }
  },
  Gj = (e, t, n, r) => {
    if (t === `axis`) return e.tooltipItemPayloads;
    if (e.tooltipItemPayloads.length === 0) return [];
    var i =
      n === `hover`
        ? e.itemInteraction.hover.dataKey
        : e.itemInteraction.click.dataKey;
    return i == null && r != null
      ? [e.tooltipItemPayloads[0]]
      : e.tooltipItemPayloads.filter((e) => e.settings?.dataKey === i);
  },
  Kj = (e) => e.options.tooltipPayloadSearcher,
  qj = (e) => e.tooltip;
function Jj(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function Yj(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? Jj(Object(n), !0).forEach(function (t) {
          Xj(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : Jj(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function Xj(e, t, n) {
  return (
    (t = Zj(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function Zj(e) {
  var t = Qj(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function Qj(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function $j(e, t) {
  return e ?? t;
}
var eM = (e, t, n, r, i, a, o) => {
    if (t != null && a != null) {
      var {
        chartData: s,
        computedData: c,
        dataStartIndex: l,
        dataEndIndex: u,
      } = n;
      return e.reduce((e, n) => {
        var { dataDefinedOnItem: d, settings: f } = n,
          p = $j(d, s),
          m = Array.isArray(p) ? vv(p, l, u) : p,
          h = f?.dataKey ?? r,
          g = f?.nameKey,
          _ =
            r && Array.isArray(m) && !Array.isArray(m[0]) && o === `axis`
              ? Cp(m, r, i)
              : a(m, t, c, g);
        return (
          Array.isArray(_)
            ? _.forEach((t) => {
                var n = Yj(
                  Yj({}, f),
                  {},
                  { name: t.name, unit: t.unit, color: void 0, fill: void 0 },
                );
                e.push(
                  Wv({
                    tooltipEntrySettings: n,
                    dataKey: t.dataKey,
                    payload: t.payload,
                    value: wv(t.payload, t.dataKey),
                    name: t.name,
                  }),
                );
              })
            : e.push(
                Wv({
                  tooltipEntrySettings: f,
                  dataKey: h,
                  payload: _,
                  value: wv(_, h),
                  name: wv(_, g) ?? f?.name,
                }),
              ),
          e
        );
      }, []);
    }
  },
  tM = Y([ek, X, Ck, DO, QO], CA),
  nM = Y(
    [
      Y(
        [
          (e) => e.graphicalItems.cartesianItems,
          (e) => e.graphicalItems.polarItems,
        ],
        (e, t) => [...e, ...t],
      ),
      ek,
      Y([QO, $O], wk),
    ],
    Dk,
    { memoizeOptions: { resultEqualityCheck: ak } },
  ),
  rM = Y([nM], (e) => e.filter(rk)),
  iM = Y(
    [Y([nM], Mk, { memoizeOptions: { resultEqualityCheck: ak } }), JD],
    Pk,
  ),
  aM = Y([rM, JD, ek], nk),
  oM = Y([iM, ek, nM], Ik),
  sM = Y([ek], Jk),
  cM = Y([sM, Y([ek], (e) => e.allowDataOverflow)], $D),
  lM = Y([Y([aM, Y([nM], (e) => e.filter(rk)), EO], Wk), JD, QO, cM], Kk),
  uM = Y([iM, ek, Y([nM], Ak), Qk, QO], tA, {
    memoizeOptions: { resultEqualityCheck: ik },
  }),
  dM = Y([Y([aA, QO, $O], oA), QO], fA),
  fM = Y([Y([cA, QO, $O], oA), QO], mA),
  pM = Y(
    [
      ek,
      X,
      iM,
      oM,
      EO,
      QO,
      Y(
        [
          ek,
          sM,
          cM,
          lM,
          uM,
          Y([dM, Y([Y([uA, QO, $O], oA), QO], gA), fM], eA),
          X,
          QO,
        ],
        vA,
      ),
    ],
    xA,
  ),
  mM = Y([ek, pM, Y([pM, ek, tM], DA), QO], kA),
  hM = (e) => RA(e, QO(e), $O(e), !1),
  gM = Y([ek, hM], NO),
  _M = Y([ek, tM, mM, gM], EA),
  vM = Y(
    [X, ek, tM, _M, hM, Y([X, oM, ek, QO], rj), Y([X, oM, ek, QO], aj), QO],
    (e, t, n, r, i, a, o, s) => {
      if (t) {
        var { type: c } = t,
          l = Dv(e, s);
        if (r) {
          var u = n === `scaleBand` && r.bandwidth ? r.bandwidth() / 2 : 2,
            d = c === `category` && r.bandwidth ? r.bandwidth() / u : 0;
          return (
            (d =
              s === `angleAxis` && i != null && i?.length >= 2
                ? mp(i[0] - i[1]) * 2 * d
                : d),
            l && o
              ? o.map((e, t) => ({
                  coordinate: r(e) + d,
                  value: e,
                  index: t,
                  offset: d,
                }))
              : r
                  .domain()
                  .map((e, t) => ({
                    coordinate: r(e) + d,
                    value: a ? a[e] : e,
                    index: t,
                    offset: d,
                  }))
          );
        }
      }
    },
  ),
  yM = Y([mj, hj, bj], (e, t, n) => gj(n.shared, e, t)),
  bM = (e) => e.tooltip.settings.trigger,
  xM = (e) => e.tooltip.settings.defaultIndex,
  SM = Y([qj, yM, bM, xM], Hj),
  CM = Y([SM, iM], Uj),
  wM = Y([vM, CM], yj),
  TM = Y([SM], (e) => {
    if (e) return e.dataKey;
  }),
  EM = Y([qj, yM, bM, xM], Gj),
  DM = Y([SM, Y([Yv, Xv, X, py, vM, xM, EM, Kj], Wj)], (e, t) =>
    e != null && e.coordinate ? e.coordinate : t,
  ),
  OM = Y([SM], (e) => e.active),
  kM = Y([Y([EM, CM, JD, tk, wM, Kj, yM], eM)], (e) => {
    if (e != null) {
      var t = e.map((e) => e.payload).filter((e) => e != null);
      return Array.from(new Set(t));
    }
  });
function AM(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function jM(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? AM(Object(n), !0).forEach(function (t) {
          MM(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : AM(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function MM(e, t, n) {
  return (
    (t = NM(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function NM(e) {
  var t = PM(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function PM(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
var FM = () => J(ek),
  IM = () => {
    var e = FM(),
      t = J(vM),
      n = J(_M);
    return Uv(jM(jM({}, e), {}, { scale: n }), t);
  },
  LM = () => J(DO),
  RM = (e, t) => t,
  zM = (e, t, n) => n,
  BM = (e, t, n, r) => r,
  VM = Y(vM, (e) => (0, Jm.default)(e, (e) => e.coordinate)),
  HM = Y([qj, RM, zM, BM], Hj),
  UM = Y([HM, iM], Uj),
  WM = (e, t, n) => {
    if (t != null) {
      var r = qj(e);
      return t === `axis`
        ? n === `hover`
          ? r.axisInteraction.hover.dataKey
          : r.axisInteraction.click.dataKey
        : n === `hover`
          ? r.itemInteraction.hover.dataKey
          : r.itemInteraction.click.dataKey;
    }
  },
  GM = Y([qj, RM, zM, BM], Gj),
  KM = Y([Yv, Xv, X, py, vM, BM, GM, Kj], Wj),
  qM = Y([HM, KM], (e, t) => e.coordinate ?? t),
  JM = Y(vM, UM, yj),
  YM = Y([GM, UM, JD, tk, JM, Kj, RM], eM),
  XM = Y([HM], (e) => ({ isActive: e.active, activeIndex: e.index })),
  ZM = (e, t, n, r, i, a, o, s) => {
    if (e && t && r && i && a) {
      var c = Kv(e.chartX, e.chartY, t, n, s);
      if (c) {
        var l = Tv(Jv(c, t), o, a, r, i),
          u = qv(t, a, l, c);
        return { activeIndex: String(l), activeCoordinate: u };
      }
    }
  };
function QM() {
  return (
    (QM = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    QM.apply(null, arguments)
  );
}
function $M(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function eN(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? $M(Object(n), !0).forEach(function (t) {
          tN(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : $M(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function tN(e, t, n) {
  return (
    (t = nN(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function nN(e) {
  var t = rN(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function rN(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function iN(e) {
  var {
      coordinate: t,
      payload: n,
      index: r,
      offset: i,
      tooltipAxisBandSize: a,
      layout: o,
      cursor: s,
      tooltipEventType: c,
      chartName: l,
    } = e,
    u = t,
    d = n,
    f = r;
  if (!s || !u || (l !== `ScatterChart` && c !== `axis`)) return null;
  var p, m;
  if (l === `ScatterChart`) ((p = u), (m = Yb));
  else if (l === `BarChart`) ((p = Xb(o, u, i, a)), (m = eS));
  else if (o === `radial`) {
    var { cx: h, cy: g, radius: _, startAngle: v, endAngle: y } = tS(u);
    ((p = {
      cx: h,
      cy: g,
      startAngle: v,
      endAngle: y,
      innerRadius: _,
      outerRadius: _,
    }),
      (m = cS));
  } else ((p = { points: lS(o, u, i) }), (m = Rb));
  var b = typeof s == `object` && `className` in s ? s.className : void 0,
    x = eN(
      eN(eN(eN({ stroke: `#ccc`, pointerEvents: `none` }, i), p), Cd(s)),
      {},
      {
        payload: d,
        payloadIndex: f,
        className: G(`recharts-tooltip-cursor`, b),
      },
    );
  return (0, B.isValidElement)(s)
    ? (0, B.cloneElement)(s, x)
    : (0, B.createElement)(m, x);
}
function aN(e) {
  var t = IM(),
    n = Ky(),
    r = Xy(),
    i = LM();
  return B.createElement(
    iN,
    QM({}, e, {
      coordinate: e.coordinate,
      index: e.index,
      payload: e.payload,
      offset: n,
      layout: r,
      tooltipAxisBandSize: t,
      chartName: i,
    }),
  );
}
var oN = (0, B.createContext)(null),
  sN = () => (0, B.useContext)(oN),
  cN = e(
    n((e, t) => {
      var n = Object.prototype.hasOwnProperty,
        r = `~`;
      function i() {}
      Object.create &&
        ((i.prototype = Object.create(null)), new i().__proto__ || (r = !1));
      function a(e, t, n) {
        ((this.fn = e), (this.context = t), (this.once = n || !1));
      }
      function o(e, t, n, i, o) {
        if (typeof n != `function`)
          throw TypeError(`The listener must be a function`);
        var s = new a(n, i || e, o),
          c = r ? r + t : t;
        return (
          e._events[c]
            ? e._events[c].fn
              ? (e._events[c] = [e._events[c], s])
              : e._events[c].push(s)
            : ((e._events[c] = s), e._eventsCount++),
          e
        );
      }
      function s(e, t) {
        --e._eventsCount === 0 ? (e._events = new i()) : delete e._events[t];
      }
      function c() {
        ((this._events = new i()), (this._eventsCount = 0));
      }
      ((c.prototype.eventNames = function () {
        var e = [],
          t,
          i;
        if (this._eventsCount === 0) return e;
        for (i in (t = this._events))
          n.call(t, i) && e.push(r ? i.slice(1) : i);
        return Object.getOwnPropertySymbols
          ? e.concat(Object.getOwnPropertySymbols(t))
          : e;
      }),
        (c.prototype.listeners = function (e) {
          var t = r ? r + e : e,
            n = this._events[t];
          if (!n) return [];
          if (n.fn) return [n.fn];
          for (var i = 0, a = n.length, o = Array(a); i < a; i++)
            o[i] = n[i].fn;
          return o;
        }),
        (c.prototype.listenerCount = function (e) {
          var t = r ? r + e : e,
            n = this._events[t];
          return n ? (n.fn ? 1 : n.length) : 0;
        }),
        (c.prototype.emit = function (e, t, n, i, a, o) {
          var s = r ? r + e : e;
          if (!this._events[s]) return !1;
          var c = this._events[s],
            l = arguments.length,
            u,
            d;
          if (c.fn) {
            switch ((c.once && this.removeListener(e, c.fn, void 0, !0), l)) {
              case 1:
                return (c.fn.call(c.context), !0);
              case 2:
                return (c.fn.call(c.context, t), !0);
              case 3:
                return (c.fn.call(c.context, t, n), !0);
              case 4:
                return (c.fn.call(c.context, t, n, i), !0);
              case 5:
                return (c.fn.call(c.context, t, n, i, a), !0);
              case 6:
                return (c.fn.call(c.context, t, n, i, a, o), !0);
            }
            for (d = 1, u = Array(l - 1); d < l; d++) u[d - 1] = arguments[d];
            c.fn.apply(c.context, u);
          } else {
            var f = c.length,
              p;
            for (d = 0; d < f; d++)
              switch (
                (c[d].once && this.removeListener(e, c[d].fn, void 0, !0), l)
              ) {
                case 1:
                  c[d].fn.call(c[d].context);
                  break;
                case 2:
                  c[d].fn.call(c[d].context, t);
                  break;
                case 3:
                  c[d].fn.call(c[d].context, t, n);
                  break;
                case 4:
                  c[d].fn.call(c[d].context, t, n, i);
                  break;
                default:
                  if (!u)
                    for (p = 1, u = Array(l - 1); p < l; p++)
                      u[p - 1] = arguments[p];
                  c[d].fn.apply(c[d].context, u);
              }
          }
          return !0;
        }),
        (c.prototype.on = function (e, t, n) {
          return o(this, e, t, n, !1);
        }),
        (c.prototype.once = function (e, t, n) {
          return o(this, e, t, n, !0);
        }),
        (c.prototype.removeListener = function (e, t, n, i) {
          var a = r ? r + e : e;
          if (!this._events[a]) return this;
          if (!t) return (s(this, a), this);
          var o = this._events[a];
          if (o.fn)
            o.fn !== t ||
              (i && !o.once) ||
              (n && o.context !== n) ||
              s(this, a);
          else {
            for (var c = 0, l = [], u = o.length; c < u; c++)
              (o[c].fn !== t ||
                (i && !o[c].once) ||
                (n && o[c].context !== n)) &&
                l.push(o[c]);
            l.length
              ? (this._events[a] = l.length === 1 ? l[0] : l)
              : s(this, a);
          }
          return this;
        }),
        (c.prototype.removeAllListeners = function (e) {
          var t;
          return (
            e
              ? ((t = r ? r + e : e), this._events[t] && s(this, t))
              : ((this._events = new i()), (this._eventsCount = 0)),
            this
          );
        }),
        (c.prototype.off = c.prototype.removeListener),
        (c.prototype.addListener = c.prototype.on),
        (c.prefixed = r),
        (c.EventEmitter = c),
        t !== void 0 && (t.exports = c));
    })(),
    1,
  ).default,
  lN = new cN(),
  uN = `recharts.syncEvent.tooltip`,
  dN = `recharts.syncEvent.brush`;
function fN(e, t) {
  if (t) {
    var n = Number.parseInt(t, 10);
    if (!hp(n)) return e?.[n];
  }
}
var pN = s_({
    name: `options`,
    initialState: {
      chartName: ``,
      tooltipPayloadSearcher: void 0,
      eventEmitter: void 0,
      defaultTooltipEventType: `axis`,
    },
    reducers: {
      createEventEmitter: (e) => {
        e.eventEmitter ??= Symbol(`rechartsEventEmitter`);
      },
    },
  }),
  mN = pN.reducer,
  { createEventEmitter: hN } = pN.actions;
function gN(e) {
  return e.tooltip.syncInteraction;
}
var _N = s_({
    name: `chartData`,
    initialState: {
      chartData: void 0,
      computedData: void 0,
      dataStartIndex: 0,
      dataEndIndex: 0,
    },
    reducers: {
      setChartData(e, t) {
        ((e.chartData = t.payload),
          t.payload == null
            ? ((e.dataStartIndex = 0), (e.dataEndIndex = 0))
            : t.payload.length > 0 &&
              e.dataEndIndex !== t.payload.length - 1 &&
              (e.dataEndIndex = t.payload.length - 1));
      },
      setComputedData(e, t) {
        e.computedData = t.payload;
      },
      setDataStartEndIndexes(e, t) {
        var { startIndex: n, endIndex: r } = t.payload;
        (n != null && (e.dataStartIndex = n),
          r != null && (e.dataEndIndex = r));
      },
    },
  }),
  {
    setChartData: vN,
    setDataStartEndIndexes: yN,
    setComputedData: bN,
  } = _N.actions,
  xN = _N.reducer,
  SN = [`x`, `y`];
function CN(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function wN(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? CN(Object(n), !0).forEach(function (t) {
          TN(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : CN(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function TN(e, t, n) {
  return (
    (t = EN(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function EN(e) {
  var t = DN(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function DN(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function ON(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = kN(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (r = 0; r < a.length; r++)
      ((n = a[r]),
        t.indexOf(n) === -1 &&
          {}.propertyIsEnumerable.call(e, n) &&
          (i[n] = e[n]));
  }
  return i;
}
function kN(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
var AN = () => {};
function jN() {
  var e = J(OO),
    t = J(AO),
    n = Cm(),
    r = J(kO),
    i = J(vM),
    a = Xy(),
    o = Wy(),
    s = J((e) => e.rootProps.className);
  (0, B.useEffect)(() => {
    if (e == null) return AN;
    var s = (s, c, l) => {
      if (t !== l && e === s) {
        if (r === `index`) {
          var u;
          if (
            o &&
            c != null &&
            (u = c.payload) != null &&
            u.coordinate &&
            c.payload.sourceViewBox
          ) {
            var d = c.payload.coordinate,
              { x: f, y: p } = d,
              m = ON(d, SN),
              { x: h, y: g, width: _, height: v } = c.payload.sourceViewBox,
              y = wN(
                wN({}, m),
                {},
                {
                  x: o.x + (_ ? (f - h) / _ : 0) * o.width,
                  y: o.y + (v ? (p - g) / v : 0) * o.height,
                },
              );
            n(
              wN(
                wN({}, c),
                {},
                { payload: wN(wN({}, c.payload), {}, { coordinate: y }) },
              ),
            );
          } else n(c);
        } else if (i != null) {
          var b;
          typeof r == `function`
            ? (b =
                i[
                  r(i, {
                    activeTooltipIndex:
                      c.payload.index == null
                        ? void 0
                        : Number(c.payload.index),
                    isTooltipActive: c.payload.active,
                    activeIndex:
                      c.payload.index == null
                        ? void 0
                        : Number(c.payload.index),
                    activeLabel: c.payload.label,
                    activeDataKey: c.payload.dataKey,
                    activeCoordinate: c.payload.coordinate,
                  })
                ])
            : r === `value` &&
              (b = i.find((e) => String(e.value) === c.payload.label));
          var { coordinate: x } = c.payload;
          if (b == null || c.payload.active === !1 || x == null || o == null)
            n(
              Mj({
                active: !1,
                coordinate: void 0,
                dataKey: void 0,
                index: null,
                label: void 0,
                sourceViewBox: void 0,
              }),
            );
          else {
            var { x: S, y: C } = x,
              w = Math.min(S, o.x + o.width),
              T = Math.min(C, o.y + o.height),
              E = {
                x: a === `horizontal` ? b.coordinate : w,
                y: a === `horizontal` ? T : b.coordinate,
              };
            n(
              Mj({
                active: c.payload.active,
                coordinate: E,
                dataKey: c.payload.dataKey,
                index: String(b.index),
                label: c.payload.label,
                sourceViewBox: c.payload.sourceViewBox,
              }),
            );
          }
        }
      }
    };
    return (
      lN.on(uN, s),
      () => {
        lN.off(uN, s);
      }
    );
  }, [s, n, t, e, r, i, a, o]);
}
function MN() {
  var e = J(OO),
    t = J(AO),
    n = Cm();
  (0, B.useEffect)(() => {
    if (e == null) return AN;
    var r = (r, i, a) => {
      t !== a && e === r && n(yN(i));
    };
    return (
      lN.on(dN, r),
      () => {
        lN.off(dN, r);
      }
    );
  }, [n, t, e]);
}
function NN() {
  var e = Cm();
  ((0, B.useEffect)(() => {
    e(hN());
  }, [e]),
    jN(),
    MN());
}
function PN(e, t, n, r, i, a) {
  var o = J((n) => WM(n, e, t)),
    s = J(AO),
    c = J(OO),
    l = J(kO),
    u = J(gN)?.active,
    d = Wy();
  (0, B.useEffect)(() => {
    if (!u && c != null && s != null) {
      var e = Mj({
        active: a,
        coordinate: n,
        dataKey: o,
        index: i,
        label: typeof r == `number` ? String(r) : r,
        sourceViewBox: d,
      });
      lN.emit(uN, c, e, s);
    }
  }, [u, n, o, i, r, s, c, l, a, d]);
}
function FN(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function IN(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? FN(Object(n), !0).forEach(function (t) {
          LN(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : FN(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function LN(e, t, n) {
  return (
    (t = RN(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function RN(e) {
  var t = zN(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function zN(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function BN(e) {
  return e.dataKey;
}
function VN(e, t) {
  return B.isValidElement(e)
    ? B.cloneElement(e, t)
    : typeof e == `function`
      ? B.createElement(e, t)
      : B.createElement(db, t);
}
var HN = [],
  UN = {
    allowEscapeViewBox: { x: !1, y: !1 },
    animationDuration: 400,
    animationEasing: `ease`,
    axisId: 0,
    contentStyle: {},
    cursor: !0,
    filterNull: !0,
    isAnimationActive: !wb.isSsr,
    itemSorter: `name`,
    itemStyle: {},
    labelStyle: {},
    offset: 10,
    reverseDirection: { x: !1, y: !1 },
    separator: ` : `,
    trigger: `hover`,
    useTranslate3d: !1,
    wrapperStyle: {},
  };
function WN(e) {
  var t = nx(e, UN),
    {
      active: n,
      allowEscapeViewBox: r,
      animationDuration: i,
      animationEasing: a,
      content: o,
      filterNull: s,
      isAnimationActive: c,
      offset: l,
      payloadUniqBy: u,
      position: d,
      reverseDirection: f,
      useTranslate3d: p,
      wrapperStyle: m,
      cursor: h,
      shared: g,
      trigger: _,
      defaultIndex: v,
      portal: y,
      axisId: b,
    } = t,
    x = Cm(),
    S = typeof v == `number` ? String(v) : v;
  (0, B.useEffect)(() => {
    x(Tj({ shared: g, trigger: _, axisId: b, active: n, defaultIndex: S }));
  }, [x, g, _, b, n, S]);
  var C = Wy(),
    w = Tb(),
    T = vj(g),
    { activeIndex: E, isActive: D } = J((e) => XM(e, T, _, S)),
    O = J((e) => YM(e, T, _, S)),
    k = J((e) => JM(e, T, _, S)),
    A = J((e) => qM(e, T, _, S)),
    ee = O,
    te = sN(),
    j = n ?? D,
    [ne, re] = $m([ee, j]),
    ie = T === `axis` ? k : void 0;
  PN(T, _, A, ie, E, j);
  var ae = y ?? te;
  if (ae == null) return null;
  var oe = ee ?? HN;
  (j || (oe = HN),
    s &&
      oe.length &&
      (oe = vm(
        ee.filter((e) => e.value != null && (e.hide !== !0 || t.includeHidden)),
        u,
        BN,
      )));
  var se = oe.length > 0,
    ce = B.createElement(
      Cb,
      {
        allowEscapeViewBox: r,
        animationDuration: i,
        animationEasing: a,
        isAnimationActive: c,
        active: j,
        coordinate: A,
        hasPayload: se,
        offset: l,
        position: d,
        reverseDirection: f,
        useTranslate3d: p,
        viewBox: C,
        wrapperStyle: m,
        lastBoundingBox: ne,
        innerRef: re,
        hasPortalFromProps: !!y,
      },
      VN(
        o,
        IN(
          IN({}, t),
          {},
          {
            payload: oe,
            label: ie,
            active: j,
            coordinate: A,
            accessibilityLayer: w,
          },
        ),
      ),
    );
  return B.createElement(
    B.Fragment,
    null,
    (0, Do.createPortal)(ce, ae),
    j &&
      B.createElement(aN, {
        cursor: h,
        tooltipEventType: T,
        coordinate: A,
        payload: ee,
        index: E,
      }),
  );
}
var GN = (e) => null;
GN.displayName = `Cell`;
function KN(e, t, n) {
  return (
    (t = qN(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function qN(e) {
  var t = JN(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function JN(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
var YN = class {
  constructor(e) {
    (KN(this, `cache`, new Map()), (this.maxSize = e));
  }
  get(e) {
    var t = this.cache.get(e);
    return (t !== void 0 && (this.cache.delete(e), this.cache.set(e, t)), t);
  }
  set(e, t) {
    if (this.cache.has(e)) this.cache.delete(e);
    else if (this.cache.size >= this.maxSize) {
      var n = this.cache.keys().next().value;
      this.cache.delete(n);
    }
    this.cache.set(e, t);
  }
  clear() {
    this.cache.clear();
  }
  size() {
    return this.cache.size;
  }
};
function XN(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function ZN(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? XN(Object(n), !0).forEach(function (t) {
          QN(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : XN(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function QN(e, t, n) {
  return (
    (t = $N(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function $N(e) {
  var t = eP(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function eP(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
var tP = ZN({}, { cacheSize: 2e3, enableCache: !0 }),
  nP = new YN(tP.cacheSize),
  rP = {
    position: `absolute`,
    top: `-20000px`,
    left: 0,
    padding: 0,
    margin: 0,
    border: `none`,
    whiteSpace: `pre`,
  },
  iP = `recharts_measurement_span`;
function aP(e, t) {
  return `${e}|${t.fontSize || ``}|${t.fontFamily || ``}|${t.fontWeight || ``}|${t.fontStyle || ``}|${t.letterSpacing || ``}|${t.textTransform || ``}`;
}
var oP = (e, t) => {
    try {
      var n = document.getElementById(iP);
      (n ||
        ((n = document.createElement(`span`)),
        n.setAttribute(`id`, iP),
        n.setAttribute(`aria-hidden`, `true`),
        document.body.appendChild(n)),
        Object.assign(n.style, rP, t),
        (n.textContent = `${e}`));
      var r = n.getBoundingClientRect();
      return { width: r.width, height: r.height };
    } catch {
      return { width: 0, height: 0 };
    }
  },
  sP = function (e) {
    var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    if (e == null || wb.isSsr) return { width: 0, height: 0 };
    var n = tP.measureText || oP;
    if (!tP.enableCache) return n(e, t);
    var r = aP(e, t),
      i = nP.get(r);
    if (i) return i;
    var a = n(e, t);
    return (nP.set(r, a), a);
  },
  cP = (e) => {
    var t = ZN(ZN({}, tP), e);
    (t.cacheSize !== tP.cacheSize && (nP = new YN(t.cacheSize)), (tP = t));
  },
  lP = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([*/])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,
  uP = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([+-])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,
  dP = /^px|cm|vh|vw|em|rem|%|mm|in|pt|pc|ex|ch|vmin|vmax|Q$/,
  fP = /(-?\d+(?:\.\d+)?)([a-zA-Z%]+)?/,
  pP = {
    cm: 96 / 2.54,
    mm: 96 / 25.4,
    pt: 96 / 72,
    pc: 16,
    in: 96,
    Q: 96 / 101.6,
    px: 1,
  },
  mP = Object.keys(pP),
  hP = `NaN`;
function gP(e, t) {
  return e * pP[t];
}
var _P = class e {
  static parse(t) {
    var [, n, r] = fP.exec(t) ?? [];
    return new e(parseFloat(n), r ?? ``);
  }
  constructor(e, t) {
    ((this.num = e),
      (this.unit = t),
      (this.num = e),
      (this.unit = t),
      hp(e) && (this.unit = ``),
      t !== `` && !dP.test(t) && ((this.num = NaN), (this.unit = ``)),
      mP.includes(t) && ((this.num = gP(e, t)), (this.unit = `px`)));
  }
  add(t) {
    return this.unit === t.unit
      ? new e(this.num + t.num, this.unit)
      : new e(NaN, ``);
  }
  subtract(t) {
    return this.unit === t.unit
      ? new e(this.num - t.num, this.unit)
      : new e(NaN, ``);
  }
  multiply(t) {
    return this.unit !== `` && t.unit !== `` && this.unit !== t.unit
      ? new e(NaN, ``)
      : new e(this.num * t.num, this.unit || t.unit);
  }
  divide(t) {
    return this.unit !== `` && t.unit !== `` && this.unit !== t.unit
      ? new e(NaN, ``)
      : new e(this.num / t.num, this.unit || t.unit);
  }
  toString() {
    return `${this.num}${this.unit}`;
  }
  isNaN() {
    return hp(this.num);
  }
};
function vP(e) {
  if (e.includes(hP)) return hP;
  for (var t = e; t.includes(`*`) || t.includes(`/`);) {
    var [, n, r, i] = lP.exec(t) ?? [],
      a = _P.parse(n ?? ``),
      o = _P.parse(i ?? ``),
      s = r === `*` ? a.multiply(o) : a.divide(o);
    if (s.isNaN()) return hP;
    t = t.replace(lP, s.toString());
  }
  for (; t.includes(`+`) || /.-\d+(?:\.\d+)?/.test(t);) {
    var [, c, l, u] = uP.exec(t) ?? [],
      d = _P.parse(c ?? ``),
      f = _P.parse(u ?? ``),
      p = l === `+` ? d.add(f) : d.subtract(f);
    if (p.isNaN()) return hP;
    t = t.replace(uP, p.toString());
  }
  return t;
}
var yP = /\(([^()]*)\)/;
function bP(e) {
  for (var t = e, n; (n = yP.exec(t)) != null;) {
    var [, r] = n;
    t = t.replace(yP, vP(r));
  }
  return t;
}
function xP(e) {
  var t = e.replace(/\s+/g, ``);
  return ((t = bP(t)), (t = vP(t)), t);
}
function SP(e) {
  try {
    return xP(e);
  } catch {
    return hP;
  }
}
function CP(e) {
  var t = SP(e.slice(5, -1));
  return t === hP ? `` : t;
}
var wP = [
    `x`,
    `y`,
    `lineHeight`,
    `capHeight`,
    `scaleToFit`,
    `textAnchor`,
    `verticalAnchor`,
    `fill`,
  ],
  TP = [`dx`, `dy`, `angle`, `className`, `breakAll`];
function EP() {
  return (
    (EP = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    EP.apply(null, arguments)
  );
}
function DP(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = OP(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (r = 0; r < a.length; r++)
      ((n = a[r]),
        t.indexOf(n) === -1 &&
          {}.propertyIsEnumerable.call(e, n) &&
          (i[n] = e[n]));
  }
  return i;
}
function OP(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
var kP = /[ \f\n\r\t\v\u2028\u2029]+/,
  AP = (e) => {
    var { children: t, breakAll: n, style: r } = e;
    try {
      var i = [];
      return (
        wp(t) || (i = n ? t.toString().split(``) : t.toString().split(kP)),
        {
          wordsWithComputedWidth: i.map((e) => ({
            word: e,
            width: sP(e, r).width,
          })),
          spaceWidth: n ? 0 : sP(`\xA0`, r).width,
        }
      );
    } catch {
      return null;
    }
  },
  jP = (e, t, n, r, i) => {
    var { maxLines: a, children: o, style: s, breakAll: c } = e,
      l = q(a),
      u = o,
      d = function () {
        return (
          arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : []
        ).reduce((e, t) => {
          var { word: a, width: o } = t,
            s = e[e.length - 1];
          if (s && (r == null || i || s.width + o + n < Number(r)))
            (s.words.push(a), (s.width += o + n));
          else {
            var c = { words: [a], width: o };
            e.push(c);
          }
          return e;
        }, []);
      },
      f = d(t),
      p = (e) => e.reduce((e, t) => (e.width > t.width ? e : t));
    if (!l || i || !(f.length > a || p(f).width > Number(r))) return f;
    for (
      var m = `…`,
        h = (e) => {
          var t = AP({
              breakAll: c,
              style: s,
              children: u.slice(0, e) + m,
            }).wordsWithComputedWidth,
            n = d(t);
          return [n.length > a || p(n).width > Number(r), n];
        },
        g = 0,
        _ = u.length - 1,
        v = 0,
        y;
      g <= _ && v <= u.length - 1;
    ) {
      var b = Math.floor((g + _) / 2),
        [x, S] = h(b - 1),
        [C] = h(b);
      if ((!x && !C && (g = b + 1), x && C && (_ = b - 1), !x && C)) {
        y = S;
        break;
      }
      v++;
    }
    return y || f;
  },
  MP = (e) => [{ words: wp(e) ? [] : e.toString().split(kP) }],
  NP = (e) => {
    var {
      width: t,
      scaleToFit: n,
      children: r,
      style: i,
      breakAll: a,
      maxLines: o,
    } = e;
    if ((t || n) && !wb.isSsr) {
      var s,
        c,
        l = AP({ breakAll: a, children: r, style: i });
      if (l) {
        var { wordsWithComputedWidth: u, spaceWidth: d } = l;
        ((s = u), (c = d));
      } else return MP(r);
      return jP(
        { breakAll: a, children: r, maxLines: o, style: i },
        s,
        c,
        t,
        n,
      );
    }
    return MP(r);
  },
  PP = `#808080`,
  FP = (0, B.forwardRef)((e, t) => {
    var {
        x: n = 0,
        y: r = 0,
        lineHeight: i = `1em`,
        capHeight: a = `0.71em`,
        scaleToFit: o = !1,
        textAnchor: s = `start`,
        verticalAnchor: c = `end`,
        fill: l = PP,
      } = e,
      u = DP(e, wP),
      d = (0, B.useMemo)(
        () =>
          NP({
            breakAll: u.breakAll,
            children: u.children,
            maxLines: u.maxLines,
            scaleToFit: o,
            style: u.style,
            width: u.width,
          }),
        [u.breakAll, u.children, u.maxLines, o, u.style, u.width],
      ),
      { dx: f, dy: p, angle: m, className: h, breakAll: g } = u,
      _ = DP(u, TP);
    if (!_p(n) || !_p(r) || d.length === 0) return null;
    var v = n + (q(f) ? f : 0),
      y = r + (q(p) ? p : 0),
      b;
    switch (c) {
      case `start`:
        b = CP(`calc(${a})`);
        break;
      case `middle`:
        b = CP(`calc(${(d.length - 1) / 2} * -${i} + (${a} / 2))`);
        break;
      default:
        b = CP(`calc(${d.length - 1} * -${i})`);
    }
    var x = [];
    if (o) {
      var S = d[0].width,
        { width: C } = u;
      x.push(`scale(${q(C) ? C / S : 1})`);
    }
    return (
      m && x.push(`rotate(${m}, ${v}, ${y})`),
      x.length && (_.transform = x.join(` `)),
      B.createElement(
        `text`,
        EP({}, wd(_), {
          ref: t,
          x: v,
          y,
          className: G(`recharts-text`, h),
          textAnchor: s,
          fill: l.includes(`url`) ? PP : l,
        }),
        d.map((e, t) => {
          var n = e.words.join(g ? `` : ` `);
          return B.createElement(
            `tspan`,
            { x: v, dy: t === 0 ? b : i, key: `${n}-${t}` },
            n,
          );
        }),
      )
    );
  });
FP.displayName = `Text`;
var IP = [`labelRef`];
function LP(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = RP(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (r = 0; r < a.length; r++)
      ((n = a[r]),
        t.indexOf(n) === -1 &&
          {}.propertyIsEnumerable.call(e, n) &&
          (i[n] = e[n]));
  }
  return i;
}
function RP(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
function zP(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function BP(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? zP(Object(n), !0).forEach(function (t) {
          VP(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : zP(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function VP(e, t, n) {
  return (
    (t = HP(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function HP(e) {
  var t = UP(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function UP(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function WP() {
  return (
    (WP = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    WP.apply(null, arguments)
  );
}
var GP = (0, B.createContext)(null),
  KP = (e) => {
    var { x: t, y: n, width: r, height: i, children: a } = e,
      o = (0, B.useMemo)(
        () => ({ x: t, y: n, width: r, height: i }),
        [t, n, r, i],
      );
    return B.createElement(GP.Provider, { value: o }, a);
  },
  qP = () => {
    var e = (0, B.useContext)(GP),
      t = Wy();
    return e || t;
  },
  JP = (0, B.createContext)(null),
  YP = () => {
    var e = (0, B.useContext)(JP),
      t = J(JO);
    return e || t;
  },
  XP = (e) => {
    var { value: t, formatter: n } = e,
      r = wp(e.children) ? t : e.children;
    return typeof n == `function` ? n(r) : r;
  },
  ZP = (e) => e != null && typeof e == `function`,
  QP = (e, t) => mp(t - e) * Math.min(Math.abs(t - e), 360),
  $P = (e, t, n, r, i) => {
    var { offset: a, className: o } = e,
      {
        cx: s,
        cy: c,
        innerRadius: l,
        outerRadius: u,
        startAngle: d,
        endAngle: f,
        clockWise: p,
      } = i,
      m = (l + u) / 2,
      h = QP(d, f),
      g = h >= 0 ? 1 : -1,
      _,
      v;
    switch (t) {
      case `insideStart`:
        ((_ = d + g * a), (v = p));
        break;
      case `insideEnd`:
        ((_ = f - g * a), (v = !p));
        break;
      case `end`:
        ((_ = f + g * a), (v = p));
        break;
      default:
        throw Error(`Unsupported position ${t}`);
    }
    v = h <= 0 ? v : !v;
    var y = uv(s, c, m, _),
      b = uv(s, c, m, _ + (v ? 1 : -1) * 359),
      x = `M${y.x},${y.y}
    A${m},${m},0,1,${+!v},
    ${b.x},${b.y}`,
      S = wp(e.id) ? yp(`recharts-radial-line-`) : e.id;
    return B.createElement(
      `text`,
      WP({}, r, {
        dominantBaseline: `central`,
        className: G(`recharts-radial-bar-label`, o),
      }),
      B.createElement(`defs`, null, B.createElement(`path`, { id: S, d: x })),
      B.createElement(`textPath`, { xlinkHref: `#${S}` }, n),
    );
  },
  eF = (e, t, n) => {
    var {
        cx: r,
        cy: i,
        innerRadius: a,
        outerRadius: o,
        startAngle: s,
        endAngle: c,
      } = e,
      l = (s + c) / 2;
    if (n === `outside`) {
      var { x: u, y: d } = uv(r, i, o + t, l);
      return {
        x: u,
        y: d,
        textAnchor: u >= r ? `start` : `end`,
        verticalAnchor: `middle`,
      };
    }
    if (n === `center`)
      return { x: r, y: i, textAnchor: `middle`, verticalAnchor: `middle` };
    if (n === `centerTop`)
      return { x: r, y: i, textAnchor: `middle`, verticalAnchor: `start` };
    if (n === `centerBottom`)
      return { x: r, y: i, textAnchor: `middle`, verticalAnchor: `end` };
    var { x: f, y: p } = uv(r, i, (a + o) / 2, l);
    return { x: f, y: p, textAnchor: `middle`, verticalAnchor: `middle` };
  },
  tF = (e) => `cx` in e && q(e.cx),
  nF = (e, t) => {
    var { parentViewBox: n, offset: r, position: i } = e,
      a;
    n != null && !tF(n) && (a = n);
    var { x: o, y: s, width: c, height: l } = t,
      u = l >= 0 ? 1 : -1,
      d = u * r,
      f = u > 0 ? `end` : `start`,
      p = u > 0 ? `start` : `end`,
      m = c >= 0 ? 1 : -1,
      h = m * r,
      g = m > 0 ? `end` : `start`,
      _ = m > 0 ? `start` : `end`;
    if (i === `top`)
      return BP(
        BP(
          {},
          {
            x: o + c / 2,
            y: s - u * r,
            textAnchor: `middle`,
            verticalAnchor: f,
          },
        ),
        a ? { height: Math.max(s - a.y, 0), width: c } : {},
      );
    if (i === `bottom`)
      return BP(
        BP(
          {},
          {
            x: o + c / 2,
            y: s + l + d,
            textAnchor: `middle`,
            verticalAnchor: p,
          },
        ),
        a ? { height: Math.max(a.y + a.height - (s + l), 0), width: c } : {},
      );
    if (i === `left`) {
      var v = {
        x: o - h,
        y: s + l / 2,
        textAnchor: g,
        verticalAnchor: `middle`,
      };
      return BP(
        BP({}, v),
        a ? { width: Math.max(v.x - a.x, 0), height: l } : {},
      );
    }
    if (i === `right`) {
      var y = {
        x: o + c + h,
        y: s + l / 2,
        textAnchor: _,
        verticalAnchor: `middle`,
      };
      return BP(
        BP({}, y),
        a ? { width: Math.max(a.x + a.width - y.x, 0), height: l } : {},
      );
    }
    var b = a ? { width: c, height: l } : {};
    return i === `insideLeft`
      ? BP(
          { x: o + h, y: s + l / 2, textAnchor: _, verticalAnchor: `middle` },
          b,
        )
      : i === `insideRight`
        ? BP(
            {
              x: o + c - h,
              y: s + l / 2,
              textAnchor: g,
              verticalAnchor: `middle`,
            },
            b,
          )
        : i === `insideTop`
          ? BP(
              {
                x: o + c / 2,
                y: s + d,
                textAnchor: `middle`,
                verticalAnchor: p,
              },
              b,
            )
          : i === `insideBottom`
            ? BP(
                {
                  x: o + c / 2,
                  y: s + l - d,
                  textAnchor: `middle`,
                  verticalAnchor: f,
                },
                b,
              )
            : i === `insideTopLeft`
              ? BP({ x: o + h, y: s + d, textAnchor: _, verticalAnchor: p }, b)
              : i === `insideTopRight`
                ? BP(
                    {
                      x: o + c - h,
                      y: s + d,
                      textAnchor: g,
                      verticalAnchor: p,
                    },
                    b,
                  )
                : i === `insideBottomLeft`
                  ? BP(
                      {
                        x: o + h,
                        y: s + l - d,
                        textAnchor: _,
                        verticalAnchor: f,
                      },
                      b,
                    )
                  : i === `insideBottomRight`
                    ? BP(
                        {
                          x: o + c - h,
                          y: s + l - d,
                          textAnchor: g,
                          verticalAnchor: f,
                        },
                        b,
                      )
                    : i &&
                        typeof i == `object` &&
                        (q(i.x) || gp(i.x)) &&
                        (q(i.y) || gp(i.y))
                      ? BP(
                          {
                            x: o + bp(i.x, c),
                            y: s + bp(i.y, l),
                            textAnchor: `end`,
                            verticalAnchor: `end`,
                          },
                          b,
                        )
                      : BP(
                          {
                            x: o + c / 2,
                            y: s + l / 2,
                            textAnchor: `middle`,
                            verticalAnchor: `middle`,
                          },
                          b,
                        );
  },
  rF = { offset: 5 };
function iF(e) {
  var t = nx(e, rF),
    {
      viewBox: n,
      position: r,
      value: i,
      children: a,
      content: o,
      className: s = ``,
      textBreakAll: c,
      labelRef: l,
    } = t,
    u = YP(),
    d = qP(),
    f = n || (r === `center` ? d : (u ?? d));
  if (
    !f ||
    (wp(i) && wp(a) && !(0, B.isValidElement)(o) && typeof o != `function`)
  )
    return null;
  var p = BP(BP({}, t), {}, { viewBox: f });
  if ((0, B.isValidElement)(o)) {
    var { labelRef: m } = p,
      h = LP(p, IP);
    return (0, B.cloneElement)(o, h);
  }
  var g;
  if (typeof o == `function`) {
    if (((g = (0, B.createElement)(o, p)), (0, B.isValidElement)(g))) return g;
  } else g = XP(t);
  var _ = tF(f),
    v = wd(t);
  if (_ && (r === `insideStart` || r === `insideEnd` || r === `end`))
    return $P(t, r, g, v, f);
  var y = _ ? eF(f, t.offset, t.position) : nF(t, f);
  return B.createElement(
    FP,
    WP({ ref: l, className: G(`recharts-label`, s) }, v, y, { breakAll: c }),
    g,
  );
}
iF.displayName = `Label`;
var aF = (e, t, n) => {
  if (!e) return null;
  var r = { viewBox: t, labelRef: n };
  return e === !0
    ? B.createElement(iF, WP({ key: `label-implicit` }, r))
    : _p(e)
      ? B.createElement(iF, WP({ key: `label-implicit`, value: e }, r))
      : (0, B.isValidElement)(e)
        ? e.type === iF
          ? (0, B.cloneElement)(e, BP({ key: `label-implicit` }, r))
          : B.createElement(iF, WP({ key: `label-implicit`, content: e }, r))
        : ZP(e)
          ? B.createElement(iF, WP({ key: `label-implicit`, content: e }, r))
          : e && typeof e == `object`
            ? B.createElement(iF, WP({}, e, { key: `label-implicit` }, r))
            : null;
};
function oF(e) {
  var { label: t, labelRef: n } = e;
  return aF(t, qP(), n) || null;
}
var sF = n((e) => {
    Object.defineProperty(e, Symbol.toStringTag, { value: `Module` });
    function t(e) {
      return e[e.length - 1];
    }
    e.last = t;
  }),
  cF = n((e) => {
    Object.defineProperty(e, Symbol.toStringTag, { value: `Module` });
    function t(e) {
      return Array.isArray(e) ? e : Array.from(e);
    }
    e.toArray = t;
  }),
  lF = n((e) => {
    Object.defineProperty(e, Symbol.toStringTag, { value: `Module` });
    var t = sF(),
      n = cF(),
      r = qp();
    function i(e) {
      if (r.isArrayLike(e)) return t.last(n.toArray(e));
    }
    e.last = i;
  }),
  uF = n((e, t) => {
    t.exports = lF().last;
  }),
  dF = e(uF()),
  fF = [`valueAccessor`],
  pF = [`dataKey`, `clockWise`, `id`, `textBreakAll`];
function mF() {
  return (
    (mF = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    mF.apply(null, arguments)
  );
}
function hF(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = gF(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (r = 0; r < a.length; r++)
      ((n = a[r]),
        t.indexOf(n) === -1 &&
          {}.propertyIsEnumerable.call(e, n) &&
          (i[n] = e[n]));
  }
  return i;
}
function gF(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
var _F = (e) => (Array.isArray(e.value) ? (0, dF.default)(e.value) : e.value),
  vF = (0, B.createContext)(void 0),
  yF = vF.Provider,
  bF = (0, B.createContext)(void 0),
  xF = bF.Provider;
function SF() {
  return (0, B.useContext)(vF);
}
function CF() {
  return (0, B.useContext)(bF);
}
function wF(e) {
  var { valueAccessor: t = _F } = e,
    n = hF(e, fF),
    { dataKey: r, clockWise: i, id: a, textBreakAll: o } = n,
    s = hF(n, pF),
    c = SF(),
    l = CF(),
    u = c || l;
  return !u || !u.length
    ? null
    : B.createElement(
        Fd,
        { className: `recharts-label-list` },
        u.map((e, i) => {
          var c = wp(r) ? t(e, i) : wv(e && e.payload, r),
            l = wp(a) ? {} : { id: `${a}-${i}` };
          return B.createElement(
            iF,
            mF({ key: `label-${i}` }, wd(e), s, l, {
              fill: n.fill ?? e.fill,
              parentViewBox: e.parentViewBox,
              value: c,
              textBreakAll: o,
              viewBox: e.viewBox,
              index: i,
            }),
          );
        }),
      );
}
wF.displayName = `LabelList`;
function TF(e) {
  var { label: t } = e;
  return t
    ? t === !0
      ? B.createElement(wF, { key: `labelList-implicit` })
      : B.isValidElement(t) || ZP(t)
        ? B.createElement(wF, { key: `labelList-implicit`, content: t })
        : typeof t == `object`
          ? B.createElement(
              wF,
              mF({ key: `labelList-implicit` }, t, { type: String(t.type) }),
            )
          : null
    : null;
}
var EF = s_({
    name: `polarAxis`,
    initialState: { radiusAxis: {}, angleAxis: {} },
    reducers: {
      addRadiusAxis(e, t) {
        e.radiusAxis[t.payload.id] = lg(t.payload);
      },
      removeRadiusAxis(e, t) {
        delete e.radiusAxis[t.payload.id];
      },
      addAngleAxis(e, t) {
        e.angleAxis[t.payload.id] = lg(t.payload);
      },
      removeAngleAxis(e, t) {
        delete e.angleAxis[t.payload.id];
      },
    },
  }),
  {
    addRadiusAxis: DF,
    removeRadiusAxis: OF,
    addAngleAxis: kF,
    removeAngleAxis: AF,
  } = EF.actions,
  jF = EF.reducer,
  MF = n((e) => {
    var t = Symbol.for(`react.element`),
      n = Symbol.for(`react.portal`),
      r = Symbol.for(`react.fragment`),
      i = Symbol.for(`react.strict_mode`),
      a = Symbol.for(`react.profiler`),
      o = Symbol.for(`react.provider`),
      s = Symbol.for(`react.context`),
      c = Symbol.for(`react.server_context`),
      l = Symbol.for(`react.forward_ref`),
      u = Symbol.for(`react.suspense`),
      d = Symbol.for(`react.suspense_list`),
      f = Symbol.for(`react.memo`),
      p = Symbol.for(`react.lazy`);
    function m(e) {
      if (typeof e == `object` && e) {
        var m = e.$$typeof;
        switch (m) {
          case t:
            switch (((e = e.type), e)) {
              case r:
              case a:
              case i:
              case u:
              case d:
                return e;
              default:
                switch (((e &&= e.$$typeof), e)) {
                  case c:
                  case s:
                  case l:
                  case p:
                  case f:
                  case o:
                    return e;
                  default:
                    return m;
                }
            }
          case n:
            return m;
        }
      }
    }
    e.isFragment = function (e) {
      return m(e) === r;
    };
  }),
  NF = n((e, t) => {
    t.exports = MF();
  })(),
  PF = (e) =>
    typeof e == `string` ? e : e ? e.displayName || e.name || `Component` : ``,
  FF = null,
  IF = null,
  LF = (e) => {
    if (e === FF && Array.isArray(IF)) return IF;
    var t = [];
    return (
      B.Children.forEach(e, (e) => {
        wp(e) ||
          ((0, NF.isFragment)(e)
            ? (t = t.concat(LF(e.props.children)))
            : t.push(e));
      }),
      (IF = t),
      (FF = e),
      t
    );
  };
function RF(e, t) {
  var n = [],
    r = [];
  return (
    (r = Array.isArray(t) ? t.map((e) => PF(e)) : [PF(t)]),
    LF(e).forEach((e) => {
      var t =
        (0, pp.default)(e, `type.displayName`) ||
        (0, pp.default)(e, `type.name`);
      r.indexOf(t) !== -1 && n.push(e);
    }),
    n
  );
}
var zF = n((e) => {
    Object.defineProperty(e, Symbol.toStringTag, { value: `Module` });
    function t(e) {
      if (typeof e != `object` || !e) return !1;
      if (Object.getPrototypeOf(e) === null) return !0;
      if (Object.prototype.toString.call(e) !== `[object Object]`) {
        let t = e[Symbol.toStringTag];
        return t == null ||
          !Object.getOwnPropertyDescriptor(e, Symbol.toStringTag)?.writable
          ? !1
          : e.toString() === `[object ${t}]`;
      }
      let t = e;
      for (; Object.getPrototypeOf(t) !== null;) t = Object.getPrototypeOf(t);
      return Object.getPrototypeOf(e) === t;
    }
    e.isPlainObject = t;
  }),
  BF = n((e, t) => {
    t.exports = zF().isPlainObject;
  });
function VF(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function HF(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? VF(Object(n), !0).forEach(function (t) {
          UF(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : VF(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function UF(e, t, n) {
  return (
    (t = WF(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function WF(e) {
  var t = GF(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function GF(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function KF() {
  return (
    (KF = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    KF.apply(null, arguments)
  );
}
var qF = (e, t, n, r, i) => {
    var a = n - r,
      o = `M ${e},${t}`;
    return (
      (o += `L ${e + n},${t}`),
      (o += `L ${e + n - a / 2},${t + i}`),
      (o += `L ${e + n - a / 2 - r},${t + i}`),
      (o += `L ${e},${t} Z`),
      o
    );
  },
  JF = {
    x: 0,
    y: 0,
    upperWidth: 0,
    lowerWidth: 0,
    height: 0,
    isUpdateAnimationActive: !1,
    animationBegin: 0,
    animationDuration: 1500,
    animationEasing: `ease`,
  },
  YF = (e) => {
    var t = nx(e, JF),
      { x: n, y: r, upperWidth: i, lowerWidth: a, height: o, className: s } = t,
      {
        animationEasing: c,
        animationDuration: l,
        animationBegin: u,
        isUpdateAnimationActive: d,
      } = t,
      f = (0, B.useRef)(null),
      [p, m] = (0, B.useState)(-1),
      h = (0, B.useRef)(i),
      g = (0, B.useRef)(a),
      _ = (0, B.useRef)(o),
      v = (0, B.useRef)(n),
      y = (0, B.useRef)(r),
      b = Vx(e, `trapezoid-`);
    if (
      ((0, B.useEffect)(() => {
        if (f.current && f.current.getTotalLength)
          try {
            var e = f.current.getTotalLength();
            e && m(e);
          } catch {}
      }, []),
      n !== +n ||
        r !== +r ||
        i !== +i ||
        a !== +a ||
        o !== +o ||
        (i === 0 && a === 0) ||
        o === 0)
    )
      return null;
    var x = G(`recharts-trapezoid`, s);
    if (!d)
      return B.createElement(
        `g`,
        null,
        B.createElement(
          `path`,
          KF({}, wd(t), { className: x, d: qF(n, r, i, a, o) }),
        ),
      );
    var S = h.current,
      C = g.current,
      w = _.current,
      T = v.current,
      E = y.current,
      D = `0px ${p === -1 ? 1 : p}px`,
      O = `${p}px 0px`,
      k = dx([`strokeDasharray`], l, c);
    return B.createElement(
      Bx,
      {
        animationId: b,
        key: b,
        canBegin: p > 0,
        duration: l,
        easing: c,
        isActive: d,
        begin: u,
      },
      (e) => {
        var s = Sp(S, i, e),
          c = Sp(C, a, e),
          l = Sp(w, o, e),
          u = Sp(T, n, e),
          d = Sp(E, r, e);
        f.current &&
          ((h.current = s),
          (g.current = c),
          (_.current = l),
          (v.current = u),
          (y.current = d));
        var p =
          e > 0
            ? { transition: k, strokeDasharray: O }
            : { strokeDasharray: D };
        return B.createElement(
          `path`,
          KF({}, wd(t), {
            className: x,
            d: qF(u, d, s, c, l),
            ref: f,
            style: HF(HF({}, p), t.style),
          }),
        );
      },
    );
  },
  XF = e(BF()),
  ZF = [
    `option`,
    `shapeType`,
    `propTransformer`,
    `activeClassName`,
    `isActive`,
  ];
function QF(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = $F(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (r = 0; r < a.length; r++)
      ((n = a[r]),
        t.indexOf(n) === -1 &&
          {}.propertyIsEnumerable.call(e, n) &&
          (i[n] = e[n]));
  }
  return i;
}
function $F(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
function eI(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function tI(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? eI(Object(n), !0).forEach(function (t) {
          nI(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : eI(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function nI(e, t, n) {
  return (
    (t = rI(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function rI(e) {
  var t = iI(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function iI(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function aI(e, t) {
  return tI(tI({}, t), e);
}
function oI(e, t) {
  return e === `symbols`;
}
function sI(e) {
  var { shapeType: t, elementProps: n } = e;
  switch (t) {
    case `rectangle`:
      return B.createElement(eS, n);
    case `trapezoid`:
      return B.createElement(YF, n);
    case `sector`:
      return B.createElement(cS, n);
    case `symbols`:
      if (oI(t, n)) return B.createElement(Bp, n);
      break;
    default:
      return null;
  }
}
function cI(e) {
  return (0, B.isValidElement)(e) ? e.props : e;
}
function lI(e) {
  var {
      option: t,
      shapeType: n,
      propTransformer: r = aI,
      activeClassName: i = `recharts-active-shape`,
      isActive: a,
    } = e,
    o = QF(e, ZF),
    s;
  if ((0, B.isValidElement)(t))
    s = (0, B.cloneElement)(t, tI(tI({}, o), cI(t)));
  else if (typeof t == `function`) s = t(o);
  else if ((0, XF.default)(t) && typeof t != `boolean`) {
    var c = r(t, o);
    s = B.createElement(sI, { shapeType: n, elementProps: c });
  } else {
    var l = o;
    s = B.createElement(sI, { shapeType: n, elementProps: l });
  }
  return a ? B.createElement(Fd, { className: i }, s) : s;
}
var uI = (e, t) => {
    var n = Cm();
    return (r, i) => (a) => {
      (e?.(r, i, a),
        n(
          Ej({
            activeIndex: String(i),
            activeDataKey: t,
            activeCoordinate: r.tooltipPosition,
          }),
        ));
    };
  },
  dI = (e) => {
    var t = Cm();
    return (n, r) => (i) => {
      (e?.(n, r, i), t(Dj()));
    };
  },
  fI = (e, t) => {
    var n = Cm();
    return (r, i) => (a) => {
      (e?.(r, i, a),
        n(
          kj({
            activeIndex: String(i),
            activeDataKey: t,
            activeCoordinate: r.tooltipPosition,
          }),
        ));
    };
  };
function pI(e) {
  var { fn: t, args: n } = e,
    r = Cm(),
    i = _y();
  return (
    (0, B.useLayoutEffect)(() => {
      if (!i) {
        var e = t(n);
        return (
          r(Cj(e)),
          () => {
            r(wj(e));
          }
        );
      }
    }, [t, n, r, i]),
    null
  );
}
var mI = () => {};
function hI(e) {
  var { legendPayload: t } = e,
    n = Cm(),
    r = _y();
  return (
    (0, B.useLayoutEffect)(
      () =>
        r
          ? mI
          : (n(tb(t)),
            () => {
              n(nb(t));
            }),
      [n, r, t],
    ),
    null
  );
}
function gI(e) {
  var { legendPayload: t } = e,
    n = Cm(),
    r = J(X);
  return (
    (0, B.useLayoutEffect)(
      () =>
        r !== `centric` && r !== `radial`
          ? mI
          : (n(tb(t)),
            () => {
              n(nb(t));
            }),
      [n, r, t],
    ),
    null
  );
}
var _I =
  B.useId ??
  (() => {
    var [e] = B.useState(() => yp(`uid-`));
    return e;
  });
function vI(e, t) {
  var n = _I();
  return t || (e ? `${e}-${n}` : n);
}
var yI = (0, B.createContext)(void 0),
  bI = (e) => {
    var { id: t, type: n, children: r } = e,
      i = vI(`recharts-${n}`, t);
    return B.createElement(yI.Provider, { value: i }, r(i));
  },
  xI = s_({
    name: `graphicalItems`,
    initialState: { cartesianItems: [], polarItems: [] },
    reducers: {
      addCartesianGraphicalItem: {
        reducer(e, t) {
          e.cartesianItems.push(lg(t.payload));
        },
        prepare: Lg(),
      },
      replaceCartesianGraphicalItem: {
        reducer(e, t) {
          var { prev: n, next: r } = t.payload,
            i = ig(e).cartesianItems.indexOf(lg(n));
          i > -1 && (e.cartesianItems[i] = lg(r));
        },
        prepare: Lg(),
      },
      removeCartesianGraphicalItem: {
        reducer(e, t) {
          var n = ig(e).cartesianItems.indexOf(lg(t.payload));
          n > -1 && e.cartesianItems.splice(n, 1);
        },
        prepare: Lg(),
      },
      addPolarGraphicalItem: {
        reducer(e, t) {
          e.polarItems.push(lg(t.payload));
        },
        prepare: Lg(),
      },
      removePolarGraphicalItem: {
        reducer(e, t) {
          var n = ig(e).polarItems.indexOf(lg(t.payload));
          n > -1 && e.polarItems.splice(n, 1);
        },
        prepare: Lg(),
      },
    },
  }),
  {
    addCartesianGraphicalItem: SI,
    replaceCartesianGraphicalItem: CI,
    removeCartesianGraphicalItem: wI,
    addPolarGraphicalItem: TI,
    removePolarGraphicalItem: EI,
  } = xI.actions,
  DI = xI.reducer;
function OI(e) {
  var t = Cm(),
    n = (0, B.useRef)(null);
  return (
    (0, B.useLayoutEffect)(() => {
      (n.current === null
        ? t(SI(e))
        : n.current !== e && t(CI({ prev: n.current, next: e })),
        (n.current = e));
    }, [t, e]),
    (0, B.useLayoutEffect)(
      () => () => {
        n.current &&= (t(wI(n.current)), null);
      },
      [t],
    ),
    null
  );
}
function kI(e) {
  var t = Cm();
  return (
    (0, B.useLayoutEffect)(
      () => (
        t(TI(e)),
        () => {
          t(EI(e));
        }
      ),
      [t, e],
    ),
    null
  );
}
function AI(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function jI(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? AI(Object(n), !0).forEach(function (t) {
          MI(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : AI(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function MI(e, t, n) {
  return (
    (t = NI(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function NI(e) {
  var t = PI(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function PI(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
var FI = s_({
    name: `cartesianAxis`,
    initialState: { xAxis: {}, yAxis: {}, zAxis: {} },
    reducers: {
      addXAxis: {
        reducer(e, t) {
          e.xAxis[t.payload.id] = lg(t.payload);
        },
        prepare: Lg(),
      },
      removeXAxis: {
        reducer(e, t) {
          delete e.xAxis[t.payload.id];
        },
        prepare: Lg(),
      },
      addYAxis: {
        reducer(e, t) {
          e.yAxis[t.payload.id] = lg(t.payload);
        },
        prepare: Lg(),
      },
      removeYAxis: {
        reducer(e, t) {
          delete e.yAxis[t.payload.id];
        },
        prepare: Lg(),
      },
      addZAxis: {
        reducer(e, t) {
          e.zAxis[t.payload.id] = lg(t.payload);
        },
        prepare: Lg(),
      },
      removeZAxis: {
        reducer(e, t) {
          delete e.zAxis[t.payload.id];
        },
        prepare: Lg(),
      },
      updateYAxisWidth(e, t) {
        var { id: n, width: r } = t.payload,
          i = e.yAxis[n];
        if (i) {
          var a = i.widthHistory || [];
          if (
            a.length === 3 &&
            a[0] === a[2] &&
            r === a[1] &&
            r !== i.width &&
            Math.abs(r - a[0]) <= 1
          )
            return;
          var o = [...a, r].slice(-3);
          e.yAxis[n] = jI(
            jI({}, e.yAxis[n]),
            {},
            { width: r, widthHistory: o },
          );
        }
      },
    },
  }),
  {
    addXAxis: II,
    removeXAxis: LI,
    addYAxis: RI,
    removeYAxis: zI,
    addZAxis: BI,
    removeZAxis: VI,
    updateYAxisWidth: HI,
  } = FI.actions,
  UI = FI.reducer,
  WI = Y(
    [
      Y([py], (e) => {
        if (e)
          return { top: e.top, bottom: e.bottom, left: e.left, right: e.right };
      }),
      Yv,
      Xv,
    ],
    (e, t, n) => {
      if (e && t != null && n != null)
        return {
          x: e.left,
          y: e.top,
          width: Math.max(0, t - e.left - e.right),
          height: Math.max(0, n - e.top - e.bottom),
        };
    },
  ),
  GI = () => J(WI),
  KI = () => J(kM),
  qI = [`x`, `y`];
function JI() {
  return (
    (JI = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    JI.apply(null, arguments)
  );
}
function YI(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function XI(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? YI(Object(n), !0).forEach(function (t) {
          ZI(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : YI(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function ZI(e, t, n) {
  return (
    (t = QI(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function QI(e) {
  var t = $I(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function $I(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function eL(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = tL(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (r = 0; r < a.length; r++)
      ((n = a[r]),
        t.indexOf(n) === -1 &&
          {}.propertyIsEnumerable.call(e, n) &&
          (i[n] = e[n]));
  }
  return i;
}
function tL(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
function nL(e, t) {
  var { x: n, y: r } = e,
    i = eL(e, qI),
    a = `${n}`,
    o = parseInt(a, 10),
    s = `${r}`,
    c = parseInt(s, 10),
    l = `${t.height || i.height}`,
    u = parseInt(l, 10),
    d = `${t.width || i.width}`,
    f = parseInt(d, 10);
  return XI(
    XI(XI(XI(XI({}, t), i), o ? { x: o } : {}), c ? { y: c } : {}),
    {},
    { height: u, width: f, name: t.name, radius: t.radius },
  );
}
function rL(e) {
  return B.createElement(
    lI,
    JI(
      {
        shapeType: `rectangle`,
        propTransformer: nL,
        activeClassName: `recharts-active-bar`,
      },
      e,
    ),
  );
}
var iL = function (e) {
    var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
    return (n, r) => {
      if (q(e)) return e;
      var i = q(n) || wp(n);
      return i ? e(n, r) : (!i && o(!1), t);
    };
  },
  aL = s_({
    name: `errorBars`,
    initialState: {},
    reducers: {
      addErrorBar: (e, t) => {
        var { itemId: n, errorBar: r } = t.payload;
        (e[n] || (e[n] = []), e[n].push(r));
      },
      replaceErrorBar: (e, t) => {
        var { itemId: n, prev: r, next: i } = t.payload;
        e[n] &&
          (e[n] = e[n].map((e) =>
            e.dataKey === r.dataKey && e.direction === r.direction ? i : e,
          ));
      },
      removeErrorBar: (e, t) => {
        var { itemId: n, errorBar: r } = t.payload;
        e[n] &&
          (e[n] = e[n].filter(
            (e) => e.dataKey !== r.dataKey || e.direction !== r.direction,
          ));
      },
    },
  }),
  { addErrorBar: oL, replaceErrorBar: sL, removeErrorBar: cL } = aL.actions,
  lL = aL.reducer,
  uL = [`children`];
function dL(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = fL(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (r = 0; r < a.length; r++)
      ((n = a[r]),
        t.indexOf(n) === -1 &&
          {}.propertyIsEnumerable.call(e, n) &&
          (i[n] = e[n]));
  }
  return i;
}
function fL(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
var pL = (0, B.createContext)({
  data: [],
  xAxisId: `xAxis-0`,
  yAxisId: `yAxis-0`,
  dataPointFormatter: () => ({ x: 0, y: 0, value: 0 }),
  errorBarOffset: 0,
});
function mL(e) {
  var { children: t } = e,
    n = dL(e, uL);
  return B.createElement(pL.Provider, { value: n }, t);
}
function hL(e, t) {
  var n = J((t) => mk(t, e)),
    r = J((e) => _k(e, t)),
    i = n?.allowDataOverflow ?? fk.allowDataOverflow,
    a = r?.allowDataOverflow ?? hk.allowDataOverflow;
  return { needClip: i || a, needClipX: i, needClipY: a };
}
function gL(e) {
  var { xAxisId: t, yAxisId: n, clipPathId: r } = e,
    i = GI(),
    { needClipX: a, needClipY: o, needClip: s } = hL(t, n);
  if (!s) return null;
  var { x: c, y: l, width: u, height: d } = i;
  return B.createElement(
    `clipPath`,
    { id: `clipPath-${r}` },
    B.createElement(`rect`, {
      x: a ? c : c - u / 2,
      y: o ? l : l - d / 2,
      width: a ? u : u * 2,
      height: o ? d : d * 2,
    }),
  );
}
var _L = [`onMouseEnter`, `onMouseLeave`, `onClick`],
  vL = [`value`, `background`, `tooltipPosition`],
  yL = [`id`],
  bL = [`onMouseEnter`, `onClick`, `onMouseLeave`];
function xL() {
  return (
    (xL = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    xL.apply(null, arguments)
  );
}
function SL(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function CL(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? SL(Object(n), !0).forEach(function (t) {
          wL(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : SL(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function wL(e, t, n) {
  return (
    (t = TL(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function TL(e) {
  var t = EL(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function EL(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function DL(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = OL(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (r = 0; r < a.length; r++)
      ((n = a[r]),
        t.indexOf(n) === -1 &&
          {}.propertyIsEnumerable.call(e, n) &&
          (i[n] = e[n]));
  }
  return i;
}
function OL(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
var kL = (e) => {
  var { dataKey: t, name: n, fill: r, legendType: i, hide: a } = e;
  return [
    { inactive: a, dataKey: t, type: i, color: r, value: Gv(n, t), payload: e },
  ];
};
function AL(e) {
  var {
    dataKey: t,
    stroke: n,
    strokeWidth: r,
    fill: i,
    name: a,
    hide: o,
    unit: s,
  } = e;
  return {
    dataDefinedOnItem: void 0,
    positions: void 0,
    settings: {
      stroke: n,
      strokeWidth: r,
      fill: i,
      dataKey: t,
      nameKey: void 0,
      name: Gv(a, t),
      hide: o,
      type: e.tooltipType,
      color: e.fill,
      unit: s,
    },
  };
}
function jL(e) {
  var t = J(CM),
    { data: n, dataKey: r, background: i, allOtherBarProps: a } = e,
    { onMouseEnter: o, onMouseLeave: s, onClick: c } = a,
    l = DL(a, _L),
    u = uI(o, r),
    d = dI(s),
    f = fI(c, r);
  if (!i || n == null) return null;
  var p = Cd(i);
  return B.createElement(
    B.Fragment,
    null,
    n.map((e, n) => {
      var { value: a, background: o, tooltipPosition: s } = e,
        c = DL(e, vL);
      if (!o) return null;
      var m = u(e, n),
        h = d(e, n),
        g = f(e, n),
        _ = CL(
          CL(
            CL(
              CL(
                CL({ option: i, isActive: String(n) === t }, c),
                {},
                { fill: `#eee` },
                o,
              ),
              p,
            ),
            Up(l, e, n),
          ),
          {},
          {
            onMouseEnter: m,
            onMouseLeave: h,
            onClick: g,
            dataKey: r,
            index: n,
            className: `recharts-bar-background-rectangle`,
          },
        );
      return B.createElement(rL, xL({ key: `background-bar-${n}` }, _));
    }),
  );
}
function ML(e) {
  var { showLabels: t, children: n, rects: r } = e,
    i = r?.map((e) => {
      var t = { x: e.x, y: e.y, width: e.width, height: e.height };
      return CL(
        CL({}, t),
        {},
        {
          value: e.value,
          payload: e.payload,
          parentViewBox: e.parentViewBox,
          viewBox: t,
          fill: e.fill,
        },
      );
    });
  return B.createElement(yF, { value: t ? i : void 0 }, n);
}
function NL(e) {
  var {
      shape: t,
      activeBar: n,
      baseProps: r,
      entry: i,
      index: a,
      dataKey: o,
    } = e,
    s = J(CM),
    c = J(TM),
    l = n && String(a) === s && (c == null || o === c),
    u = l ? n : t;
  return B.createElement(
    rL,
    xL({}, r, { name: String(r.name) }, i, {
      isActive: l,
      option: u,
      index: a,
      dataKey: o,
    }),
  );
}
function PL(e) {
  var { shape: t, baseProps: n, entry: r, index: i, dataKey: a } = e;
  return B.createElement(
    rL,
    xL({}, n, { name: String(n.name) }, r, {
      isActive: !1,
      option: t,
      index: i,
      dataKey: a,
    }),
  );
}
function FL(e) {
  var { data: t, props: n } = e,
    r = Sd(n),
    { id: i } = r,
    a = DL(r, yL),
    { shape: o, dataKey: s, activeBar: c } = n,
    { onMouseEnter: l, onClick: u, onMouseLeave: d } = n,
    f = DL(n, bL),
    p = uI(l, s),
    m = dI(d),
    h = fI(u, s);
  return t
    ? B.createElement(
        B.Fragment,
        null,
        t.map((e, t) =>
          B.createElement(
            Fd,
            xL(
              {
                key: `rectangle-${e?.x}-${e?.y}-${e?.value}-${t}`,
                className: `recharts-bar-rectangle`,
              },
              Up(f, e, t),
              {
                onMouseEnter: p(e, t),
                onMouseLeave: m(e, t),
                onClick: h(e, t),
              },
            ),
            c
              ? B.createElement(NL, {
                  shape: o,
                  activeBar: c,
                  baseProps: a,
                  entry: e,
                  index: t,
                  dataKey: s,
                })
              : B.createElement(PL, {
                  shape: o,
                  baseProps: a,
                  entry: e,
                  index: t,
                  dataKey: s,
                }),
          ),
        ),
      )
    : null;
}
function IL(e) {
  var { props: t, previousRectanglesRef: n } = e,
    {
      data: r,
      layout: i,
      isAnimationActive: a,
      animationBegin: o,
      animationDuration: s,
      animationEasing: c,
      onAnimationEnd: l,
      onAnimationStart: u,
    } = t,
    d = n.current,
    f = Vx(t, `recharts-bar-`),
    [p, m] = (0, B.useState)(!1),
    h = !p,
    g = (0, B.useCallback)(() => {
      (typeof l == `function` && l(), m(!1));
    }, [l]),
    _ = (0, B.useCallback)(() => {
      (typeof u == `function` && u(), m(!0));
    }, [u]);
  return B.createElement(
    ML,
    { showLabels: h, rects: r },
    B.createElement(
      Bx,
      {
        animationId: f,
        begin: o,
        duration: s,
        isActive: a,
        easing: c,
        onAnimationEnd: g,
        onAnimationStart: _,
        key: f,
      },
      (e) => {
        var a =
          e === 1
            ? r
            : r?.map((t, n) => {
                var r = d && d[n];
                if (r)
                  return CL(
                    CL({}, t),
                    {},
                    {
                      x: Sp(r.x, t.x, e),
                      y: Sp(r.y, t.y, e),
                      width: Sp(r.width, t.width, e),
                      height: Sp(r.height, t.height, e),
                    },
                  );
                if (i === `horizontal`) {
                  var a = Sp(0, t.height, e);
                  return CL(
                    CL({}, t),
                    {},
                    { y: t.y + t.height - a, height: a },
                  );
                }
                var o = Sp(0, t.width, e);
                return CL(CL({}, t), {}, { width: o });
              });
        return (
          e > 0 && (n.current = a ?? null),
          a == null
            ? null
            : B.createElement(
                Fd,
                null,
                B.createElement(FL, { props: t, data: a }),
              )
        );
      },
    ),
    B.createElement(TF, { label: t.label }),
    t.children,
  );
}
function LL(e) {
  var t = (0, B.useRef)(null);
  return B.createElement(IL, { previousRectanglesRef: t, props: e });
}
var RL = 0,
  zL = (e, t) => {
    var n = Array.isArray(e.value) ? e.value[1] : e.value;
    return { x: e.x, y: e.y, value: n, errorVal: wv(e, t) };
  },
  BL = class extends B.PureComponent {
    render() {
      var {
        hide: e,
        data: t,
        dataKey: n,
        className: r,
        xAxisId: i,
        yAxisId: a,
        needClip: o,
        background: s,
        id: c,
      } = this.props;
      if (e || t == null) return null;
      var l = G(`recharts-bar`, r),
        u = c;
      return B.createElement(
        Fd,
        { className: l, id: c },
        o &&
          B.createElement(
            `defs`,
            null,
            B.createElement(gL, { clipPathId: u, xAxisId: i, yAxisId: a }),
          ),
        B.createElement(
          Fd,
          {
            className: `recharts-bar-rectangles`,
            clipPath: o ? `url(#clipPath-${u})` : void 0,
          },
          B.createElement(jL, {
            data: t,
            dataKey: n,
            background: s,
            allOtherBarProps: this.props,
          }),
          B.createElement(LL, this.props),
        ),
      );
    }
  },
  VL = {
    activeBar: !1,
    animationBegin: 0,
    animationDuration: 400,
    animationEasing: `ease`,
    hide: !1,
    isAnimationActive: !wb.isSsr,
    legendType: `rect`,
    minPointSize: RL,
    xAxisId: 0,
    yAxisId: 0,
  };
function HL(e) {
  var {
      xAxisId: t,
      yAxisId: n,
      hide: r,
      legendType: i,
      minPointSize: a,
      activeBar: o,
      animationBegin: s,
      animationDuration: c,
      animationEasing: l,
      isAnimationActive: u,
    } = e,
    { needClip: d } = hL(t, n),
    f = Xy(),
    p = _y(),
    m = RF(e.children, GN),
    h = J((r) => uR(r, t, n, p, e.id, m));
  if (f !== `vertical` && f !== `horizontal`) return null;
  var g,
    _ = h?.[0];
  return (
    (g =
      _ == null || _.height == null || _.width == null
        ? 0
        : f === `vertical`
          ? _.height / 2
          : _.width / 2),
    B.createElement(
      mL,
      {
        xAxisId: t,
        yAxisId: n,
        data: h,
        dataPointFormatter: zL,
        errorBarOffset: g,
      },
      B.createElement(
        BL,
        xL({}, e, {
          layout: f,
          needClip: d,
          data: h,
          xAxisId: t,
          yAxisId: n,
          hide: r,
          legendType: i,
          minPointSize: a,
          activeBar: o,
          animationBegin: s,
          animationDuration: c,
          animationEasing: l,
          isAnimationActive: u,
        }),
      ),
    )
  );
}
function UL(e) {
  var {
      layout: t,
      barSettings: { dataKey: n, minPointSize: r },
      pos: i,
      bandSize: a,
      xAxis: o,
      yAxis: s,
      xAxisTicks: c,
      yAxisTicks: l,
      stackedData: u,
      displayedData: d,
      offset: f,
      cells: p,
      parentViewBox: m,
    } = e,
    h = t === `horizontal` ? s : o,
    g = u ? h.scale.domain() : null,
    _ = Lv({ numericAxis: h });
  return d
    .map((e, d) => {
      var h, v, y, b, x, S;
      u
        ? (h = Mv(u[d], g))
        : ((h = wv(e, n)), Array.isArray(h) || (h = [_, h]));
      var C = iL(r, RL)(h[1], d);
      if (t === `horizontal`) {
        var [w, T] = [s.scale(h[0]), s.scale(h[1])];
        ((v = Iv({
          axis: o,
          ticks: c,
          bandSize: a,
          offset: i.offset,
          entry: e,
          index: d,
        })),
          (y = T ?? w ?? void 0),
          (b = i.size));
        var E = w - T;
        if (
          ((x = hp(E) ? 0 : E),
          (S = { x: v, y: f.top, width: b, height: f.height }),
          Math.abs(C) > 0 && Math.abs(x) < Math.abs(C))
        ) {
          var D = mp(x || C) * (Math.abs(C) - Math.abs(x));
          ((y -= D), (x += D));
        }
      } else {
        var [O, k] = [o.scale(h[0]), o.scale(h[1])];
        if (
          ((v = O),
          (y = Iv({
            axis: s,
            ticks: l,
            bandSize: a,
            offset: i.offset,
            entry: e,
            index: d,
          })),
          (b = k - O),
          (x = i.size),
          (S = { x: f.left, y, width: f.width, height: x }),
          Math.abs(C) > 0 && Math.abs(b) < Math.abs(C))
        ) {
          var A = mp(b || C) * (Math.abs(C) - Math.abs(b));
          b += A;
        }
      }
      return v == null || y == null || b == null || x == null
        ? null
        : CL(
            CL({}, e),
            {},
            {
              x: v,
              y,
              width: b,
              height: x,
              value: u ? h : h[1],
              payload: e,
              background: S,
              tooltipPosition: { x: v + b / 2, y: y + x / 2 },
              parentViewBox: m,
            },
            p && p[d] && p[d].props,
          );
    })
    .filter(Boolean);
}
function WL(e) {
  var t = nx(e, VL),
    n = _y();
  return B.createElement(bI, { id: t.id, type: `bar` }, (e) =>
    B.createElement(
      B.Fragment,
      null,
      B.createElement(hI, { legendPayload: kL(t) }),
      B.createElement(pI, { fn: AL, args: t }),
      B.createElement(OI, {
        type: `bar`,
        id: e,
        data: void 0,
        xAxisId: t.xAxisId,
        yAxisId: t.yAxisId,
        zAxisId: 0,
        dataKey: t.dataKey,
        stackId: Fv(t.stackId),
        hide: t.hide,
        barSize: t.barSize,
        minPointSize: t.minPointSize,
        maxBarSize: t.maxBarSize,
        isPanorama: n,
      }),
      B.createElement(HL, xL({}, t, { id: e })),
    ),
  );
}
var GL = B.memo(WL);
GL.displayName = `Bar`;
function KL(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function qL(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? KL(Object(n), !0).forEach(function (t) {
          JL(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : KL(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function JL(e, t, n) {
  return (
    (t = YL(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function YL(e) {
  var t = XL(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function XL(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
var ZL = (e, t) => t,
  QL = (e, t, n) => n,
  $L = (e, t, n, r) => r,
  eR = Y([Tk, (e, t, n, r, i) => i], (e, t) =>
    e.filter((e) => e.type === `bar`).find((e) => e.id === t),
  ),
  tR = Y([eR], (e) => e?.maxBarSize),
  nR = (e, t, n, r, i, a) => a,
  rR = (e, t, n) => {
    var r = n ?? e;
    if (!wp(r)) return bp(r, t, 0);
  },
  iR = Y([X, Tk, ZL, QL, $L], (e, t, n, r, i) =>
    t
      .filter((t) => (e === `horizontal` ? t.xAxisId === n : t.yAxisId === r))
      .filter((e) => e.isPanorama === i)
      .filter((e) => e.hide === !1)
      .filter((e) => e.type === `bar`),
  ),
  aR = (e, t, n, r) =>
    X(e) === `horizontal` ? Gk(e, `yAxis`, n, r) : Gk(e, `xAxis`, t, r),
  oR = Y(
    [
      iR,
      TO,
      (e, t, n) =>
        X(e) === `horizontal` ? nj(e, `xAxis`, t) : nj(e, `yAxis`, n),
    ],
    (e, t, n) => {
      var r = {},
        i = e.filter(rk),
        a = e.filter((e) => e.stackId == null),
        o = i.reduce(
          (e, t) => (
            e[t.stackId] || (e[t.stackId] = []),
            e[t.stackId].push(t),
            e
          ),
          r,
        ),
        s = Object.entries(o).map((e) => {
          var [r, i] = e;
          return {
            stackId: r,
            dataKeys: i.map((e) => e.dataKey),
            barSize: rR(t, n, i[0].barSize),
          };
        }),
        c = a.map((e) => ({
          stackId: void 0,
          dataKeys: [e.dataKey].filter((e) => e != null),
          barSize: rR(t, n, e.barSize),
        }));
      return [...s, ...c];
    },
  ),
  sR = (e, t, n, r, i) => {
    var a = eR(e, t, n, r, i);
    if (a != null) {
      var o = X(e),
        s = SO(e),
        { maxBarSize: c } = a,
        l = wp(c) ? s : c,
        u,
        d;
      return (
        o === `horizontal`
          ? ((u = fj(e, `xAxis`, t, r)), (d = dj(e, `xAxis`, t, r)))
          : ((u = fj(e, `yAxis`, n, r)), (d = dj(e, `yAxis`, n, r))),
        Uv(u, d, !0) ?? l ?? 0
      );
    }
  },
  cR = (e, t, n, r) => {
    var i = X(e),
      a,
      o;
    return (
      i === `horizontal`
        ? ((a = fj(e, `xAxis`, t, r)), (o = dj(e, `xAxis`, t, r)))
        : ((a = fj(e, `yAxis`, n, r)), (o = dj(e, `yAxis`, n, r))),
      Uv(a, o)
    );
  };
function lR(e, t, n, r, i) {
  var a = r.length;
  if (!(a < 1)) {
    var o = bp(e, n, 0, !0),
      s,
      c = [];
    if (jy(r[0].barSize)) {
      var l = !1,
        u = n / a,
        d = r.reduce((e, t) => e + (t.barSize || 0), 0);
      ((d += (a - 1) * o),
        d >= n && ((d -= (a - 1) * o), (o = 0)),
        d >= n && u > 0 && ((l = !0), (u *= 0.9), (d = a * u)));
      var f = { offset: (((n - d) / 2) | 0) - o, size: 0 };
      s = r.reduce((e, t) => {
        var n = {
            stackId: t.stackId,
            dataKeys: t.dataKeys,
            position: {
              offset: f.offset + f.size + o,
              size: l ? u : (t.barSize ?? 0),
            },
          },
          r = [...e, n];
        return ((f = r[r.length - 1].position), r);
      }, c);
    } else {
      var p = bp(t, n, 0, !0);
      n - 2 * p - (a - 1) * o <= 0 && (o = 0);
      var m = (n - 2 * p - (a - 1) * o) / a;
      m > 1 && (m >>= 0);
      var h = jy(i) ? Math.min(m, i) : m;
      s = r.reduce(
        (e, t, n) => [
          ...e,
          {
            stackId: t.stackId,
            dataKeys: t.dataKeys,
            position: { offset: p + (m + o) * n + (m - h) / 2, size: h },
          },
        ],
        c,
      );
    }
    return s;
  }
}
var uR = Y(
    [
      py,
      hy,
      (e, t, n, r) => fj(e, `xAxis`, t, r),
      (e, t, n, r) => fj(e, `yAxis`, n, r),
      (e, t, n, r) => dj(e, `xAxis`, t, r),
      (e, t, n, r) => dj(e, `yAxis`, n, r),
      Y(
        [
          Y([oR, SO, CO, wO, sR, cR, tR], (e, t, n, r, i, a, o) => {
            var s = wp(o) ? t : o,
              c = lR(n, r, i === a ? a : i, e, s);
            return (
              i !== a &&
                c != null &&
                (c = c.map((e) =>
                  qL(
                    qL({}, e),
                    {},
                    {
                      position: qL(
                        qL({}, e.position),
                        {},
                        { offset: e.position.offset - i / 2 },
                      ),
                    },
                  ),
                )),
              c
            );
          }),
          eR,
        ],
        (e, t) => {
          if (e != null && t != null) {
            var n = e.find(
              (e) =>
                e.stackId === t.stackId &&
                t.dataKey != null &&
                e.dataKeys.includes(t.dataKey),
            );
            if (n != null) return n.position;
          }
        },
      ),
      X,
      XD,
      cR,
      Y([aR, eR], (e, t) => {
        var n = ZO(t);
        if (e && n != null && t != null) {
          var { stackId: r } = t;
          if (r != null) {
            var i = e[r];
            if (i) {
              var { stackedData: a } = i;
              if (a) return a.find((e) => e.key === n);
            }
          }
        }
      }),
      eR,
      nR,
    ],
    (e, t, n, r, i, a, o, s, c, l, u, d, f) => {
      var { chartData: p, dataStartIndex: m, dataEndIndex: h } = c;
      if (
        !(
          d == null ||
          o == null ||
          t == null ||
          (s !== `horizontal` && s !== `vertical`) ||
          n == null ||
          r == null ||
          i == null ||
          a == null ||
          l == null
        )
      ) {
        var { data: g } = d,
          _ = g != null && g.length > 0 ? g : p?.slice(m, h + 1);
        if (_ != null)
          return UL({
            layout: s,
            barSettings: d,
            pos: o,
            parentViewBox: t,
            bandSize: l,
            xAxis: n,
            yAxis: r,
            xAxisTicks: i,
            yAxisTicks: a,
            stackedData: u,
            displayedData: _,
            offset: e,
            cells: f,
          });
      }
    },
  ),
  dR = (e) => {
    var { chartData: t } = e,
      n = Cm(),
      r = _y();
    return (
      (0, B.useEffect)(
        () =>
          r
            ? () => {}
            : (n(vN(t)),
              () => {
                n(vN(void 0));
              }),
        [t, n, r],
      ),
      null
    );
  },
  fR = {
    x: 0,
    y: 0,
    width: 0,
    height: 0,
    padding: { top: 0, right: 0, bottom: 0, left: 0 },
  },
  pR = s_({
    name: `brush`,
    initialState: fR,
    reducers: {
      setBrushSettings(e, t) {
        return t.payload == null ? fR : t.payload;
      },
    },
  }),
  { setBrushSettings: mR } = pR.actions,
  hR = pR.reducer;
function gR(e, t, n) {
  return (
    (t = _R(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function _R(e) {
  var t = vR(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function vR(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
gR(
  class e {
    static create(t) {
      return new e(t);
    }
    constructor(e) {
      this.scale = e;
    }
    get domain() {
      return this.scale.domain;
    }
    get range() {
      return this.scale.range;
    }
    get rangeMin() {
      return this.range()[0];
    }
    get rangeMax() {
      return this.range()[1];
    }
    get bandwidth() {
      return this.scale.bandwidth;
    }
    apply(e) {
      var { bandAware: t, position: n } =
        arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
      if (e !== void 0) {
        if (n)
          switch (n) {
            case `start`:
              return this.scale(e);
            case `middle`:
              var r = this.bandwidth ? this.bandwidth() / 2 : 0;
              return this.scale(e) + r;
            case `end`:
              var i = this.bandwidth ? this.bandwidth() : 0;
              return this.scale(e) + i;
            default:
              return this.scale(e);
          }
        if (t) {
          var a = this.bandwidth ? this.bandwidth() / 2 : 0;
          return this.scale(e) + a;
        }
        return this.scale(e);
      }
    }
    isInRange(e) {
      var t = this.range(),
        n = t[0],
        r = t[t.length - 1];
      return n <= r ? e >= n && e <= r : e >= r && e <= n;
    }
  },
  `EPS`,
  1e-4,
);
function yR(e) {
  return ((e % 180) + 180) % 180;
}
var bR = function (e) {
    var { width: t, height: n } = e,
      r =
        (yR(
          arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0,
        ) *
          Math.PI) /
        180,
      i = Math.atan(n / t),
      a = r > i && r < Math.PI - i ? n / Math.sin(r) : t / Math.cos(r);
    return Math.abs(a);
  },
  xR = s_({
    name: `referenceElements`,
    initialState: { dots: [], areas: [], lines: [] },
    reducers: {
      addDot: (e, t) => {
        e.dots.push(t.payload);
      },
      removeDot: (e, t) => {
        var n = ig(e).dots.findIndex((e) => e === t.payload);
        n !== -1 && e.dots.splice(n, 1);
      },
      addArea: (e, t) => {
        e.areas.push(t.payload);
      },
      removeArea: (e, t) => {
        var n = ig(e).areas.findIndex((e) => e === t.payload);
        n !== -1 && e.areas.splice(n, 1);
      },
      addLine: (e, t) => {
        e.lines.push(t.payload);
      },
      removeLine: (e, t) => {
        var n = ig(e).lines.findIndex((e) => e === t.payload);
        n !== -1 && e.lines.splice(n, 1);
      },
    },
  }),
  {
    addDot: SR,
    removeDot: CR,
    addArea: wR,
    removeArea: TR,
    addLine: ER,
    removeLine: DR,
  } = xR.actions,
  OR = xR.reducer,
  kR = (0, B.createContext)(void 0),
  AR = (e) => {
    var { children: t } = e,
      [n] = (0, B.useState)(`${yp(`recharts`)}-clip`),
      r = GI();
    if (r == null) return null;
    var { x: i, y: a, width: o, height: s } = r;
    return B.createElement(
      kR.Provider,
      { value: n },
      B.createElement(
        `defs`,
        null,
        B.createElement(
          `clipPath`,
          { id: n },
          B.createElement(`rect`, { x: i, y: a, height: s, width: o }),
        ),
      ),
      t,
    );
  };
function jR(e, t) {
  for (var n in e)
    if (
      {}.hasOwnProperty.call(e, n) &&
      (!{}.hasOwnProperty.call(t, n) || e[n] !== t[n])
    )
      return !1;
  for (var r in t)
    if ({}.hasOwnProperty.call(t, r) && !{}.hasOwnProperty.call(e, r))
      return !1;
  return !0;
}
function MR(e, t, n) {
  if (t < 1) return [];
  if (t === 1 && n === void 0) return e;
  for (var r = [], i = 0; i < e.length; i += t)
    if (n === void 0 || n(e[i]) === !0) r.push(e[i]);
    else return;
  return r;
}
function NR(e, t, n) {
  return bR({ width: e.width + t.width, height: e.height + t.height }, n);
}
function PR(e, t, n) {
  var r = n === `width`,
    { x: i, y: a, width: o, height: s } = e;
  return t === 1
    ? { start: r ? i : a, end: r ? i + o : a + s }
    : { start: r ? i + o : a + s, end: r ? i : a };
}
function FR(e, t, n, r, i) {
  if (e * t < e * r || e * t > e * i) return !1;
  var a = n();
  return e * (t - (e * a) / 2 - r) >= 0 && e * (t + (e * a) / 2 - i) <= 0;
}
function IR(e, t) {
  return MR(e, t + 1);
}
function LR(e, t, n, r, i) {
  for (
    var a = (r || []).slice(),
      { start: o, end: s } = t,
      c = 0,
      l = 1,
      u = o,
      d = function () {
        var t = r?.[c];
        if (t === void 0) return { v: MR(r, l) };
        var a = c,
          d,
          f = () => (d === void 0 && (d = n(t, a)), d),
          p = t.coordinate,
          m = c === 0 || FR(e, p, f, u, s);
        (m || ((c = 0), (u = o), (l += 1)),
          m && ((u = p + e * (f() / 2 + i)), (c += l)));
      },
      f;
    l <= a.length;
  )
    if (((f = d()), f)) return f.v;
  return [];
}
function RR(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function zR(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? RR(Object(n), !0).forEach(function (t) {
          BR(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : RR(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function BR(e, t, n) {
  return (
    (t = VR(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function VR(e) {
  var t = HR(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function HR(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function UR(e, t, n, r, i) {
  for (
    var a = (r || []).slice(),
      o = a.length,
      { start: s } = t,
      { end: c } = t,
      l = function (t) {
        var r = a[t],
          l,
          u = () => (l === void 0 && (l = n(r, t)), l);
        if (t === o - 1) {
          var d = e * (r.coordinate + (e * u()) / 2 - c);
          a[t] = r = zR(
            zR({}, r),
            {},
            { tickCoord: d > 0 ? r.coordinate - d * e : r.coordinate },
          );
        } else a[t] = r = zR(zR({}, r), {}, { tickCoord: r.coordinate });
        FR(e, r.tickCoord, u, s, c) &&
          ((c = r.tickCoord - e * (u() / 2 + i)),
          (a[t] = zR(zR({}, r), {}, { isShow: !0 })));
      },
      u = o - 1;
    u >= 0;
    u--
  )
    l(u);
  return a;
}
function WR(e, t, n, r, i, a) {
  var o = (r || []).slice(),
    s = o.length,
    { start: c, end: l } = t;
  if (a) {
    var u = r[s - 1],
      d = n(u, s - 1),
      f = e * (u.coordinate + (e * d) / 2 - l);
    ((o[s - 1] = u =
      zR(
        zR({}, u),
        {},
        { tickCoord: f > 0 ? u.coordinate - f * e : u.coordinate },
      )),
      FR(e, u.tickCoord, () => d, c, l) &&
        ((l = u.tickCoord - e * (d / 2 + i)),
        (o[s - 1] = zR(zR({}, u), {}, { isShow: !0 }))));
  }
  for (
    var p = a ? s - 1 : s,
      m = function (t) {
        var r = o[t],
          a,
          s = () => (a === void 0 && (a = n(r, t)), a);
        if (t === 0) {
          var u = e * (r.coordinate - (e * s()) / 2 - c);
          o[t] = r = zR(
            zR({}, r),
            {},
            { tickCoord: u < 0 ? r.coordinate - u * e : r.coordinate },
          );
        } else o[t] = r = zR(zR({}, r), {}, { tickCoord: r.coordinate });
        FR(e, r.tickCoord, s, c, l) &&
          ((c = r.tickCoord + e * (s() / 2 + i)),
          (o[t] = zR(zR({}, r), {}, { isShow: !0 })));
      },
      h = 0;
    h < p;
    h++
  )
    m(h);
  return o;
}
function GR(e, t, n) {
  var {
    tick: r,
    ticks: i,
    viewBox: a,
    minTickGap: o,
    orientation: s,
    interval: c,
    tickFormatter: l,
    unit: u,
    angle: d,
  } = e;
  if (!i || !i.length || !r) return [];
  if (q(c) || wb.isSsr) return IR(i, q(c) ? c : 0) ?? [];
  var f = [],
    p = s === `top` || s === `bottom` ? `width` : `height`,
    m =
      u && p === `width`
        ? sP(u, { fontSize: t, letterSpacing: n })
        : { width: 0, height: 0 },
    h = (e, r) => {
      var i = typeof l == `function` ? l(e.value, r) : e.value;
      return p === `width`
        ? NR(sP(i, { fontSize: t, letterSpacing: n }), m, d)
        : sP(i, { fontSize: t, letterSpacing: n })[p];
    },
    g = i.length >= 2 ? mp(i[1].coordinate - i[0].coordinate) : 1,
    _ = PR(a, g, p);
  return c === `equidistantPreserveStart`
    ? LR(g, _, h, i, o)
    : ((f =
        c === `preserveStart` || c === `preserveStartEnd`
          ? WR(g, _, h, i, o, c === `preserveStartEnd`)
          : UR(g, _, h, i, o)),
      f.filter((e) => e.isShow));
}
var KR = (e) => {
    var {
        ticks: t,
        label: n,
        labelGapWithTick: r = 5,
        tickSize: i = 0,
        tickMargin: a = 0,
      } = e,
      o = 0;
    if (t) {
      Array.from(t).forEach((e) => {
        if (e) {
          var t = e.getBoundingClientRect();
          t.width > o && (o = t.width);
        }
      });
      var s = n ? n.getBoundingClientRect().width : 0,
        c = i + a,
        l = o + c + s + (n ? r : 0);
      return Math.round(l);
    }
    return 0;
  },
  qR = [`axisLine`, `width`, `height`, `className`, `hide`, `ticks`],
  JR = [`viewBox`],
  YR = [`viewBox`];
function XR(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = ZR(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (r = 0; r < a.length; r++)
      ((n = a[r]),
        t.indexOf(n) === -1 &&
          {}.propertyIsEnumerable.call(e, n) &&
          (i[n] = e[n]));
  }
  return i;
}
function ZR(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
function QR() {
  return (
    (QR = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    QR.apply(null, arguments)
  );
}
function $R(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function ez(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? $R(Object(n), !0).forEach(function (t) {
          tz(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : $R(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function tz(e, t, n) {
  return (
    (t = nz(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function nz(e) {
  var t = rz(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function rz(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
var iz = {
  x: 0,
  y: 0,
  width: 0,
  height: 0,
  viewBox: { x: 0, y: 0, width: 0, height: 0 },
  orientation: `bottom`,
  ticks: [],
  stroke: `#666`,
  tickLine: !0,
  axisLine: !0,
  tick: !0,
  mirror: !1,
  minTickGap: 5,
  tickSize: 6,
  tickMargin: 2,
  interval: `preserveEnd`,
};
function az(e) {
  var {
    x: t,
    y: n,
    width: r,
    height: i,
    orientation: a,
    mirror: o,
    axisLine: s,
    otherSvgProps: c,
  } = e;
  if (!s) return null;
  var l = ez(ez(ez({}, c), Sd(s)), {}, { fill: `none` });
  if (a === `top` || a === `bottom`) {
    var u = +((a === `top` && !o) || (a === `bottom` && o));
    l = ez(ez({}, l), {}, { x1: t, y1: n + u * i, x2: t + r, y2: n + u * i });
  } else {
    var d = +((a === `left` && !o) || (a === `right` && o));
    l = ez(ez({}, l), {}, { x1: t + d * r, y1: n, x2: t + d * r, y2: n + i });
  }
  return B.createElement(
    `line`,
    QR({}, l, {
      className: G(
        `recharts-cartesian-axis-line`,
        (0, pp.default)(s, `className`),
      ),
    }),
  );
}
function oz(e, t, n, r, i, a, o, s, c) {
  var l,
    u,
    d,
    f,
    p,
    m,
    h = s ? -1 : 1,
    g = e.tickSize || o,
    _ = q(e.tickCoord) ? e.tickCoord : e.coordinate;
  switch (a) {
    case `top`:
      ((l = u = e.coordinate),
        (f = n + +!s * i),
        (d = f - h * g),
        (m = d - h * c),
        (p = _));
      break;
    case `left`:
      ((d = f = e.coordinate),
        (u = t + +!s * r),
        (l = u - h * g),
        (p = l - h * c),
        (m = _));
      break;
    case `right`:
      ((d = f = e.coordinate),
        (u = t + +s * r),
        (l = u + h * g),
        (p = l + h * c),
        (m = _));
      break;
    default:
      ((l = u = e.coordinate),
        (f = n + +s * i),
        (d = f + h * g),
        (m = d + h * c),
        (p = _));
  }
  return { line: { x1: l, y1: d, x2: u, y2: f }, tick: { x: p, y: m } };
}
function sz(e, t) {
  switch (e) {
    case `left`:
      return t ? `start` : `end`;
    case `right`:
      return t ? `end` : `start`;
    default:
      return `middle`;
  }
}
function cz(e, t) {
  switch (e) {
    case `left`:
    case `right`:
      return `middle`;
    case `top`:
      return t ? `start` : `end`;
    default:
      return t ? `end` : `start`;
  }
}
function lz(e) {
  var { option: t, tickProps: n, value: r } = e,
    i,
    a = G(n.className, `recharts-cartesian-axis-tick-value`);
  if (B.isValidElement(t))
    i = B.cloneElement(t, ez(ez({}, n), {}, { className: a }));
  else if (typeof t == `function`) i = t(ez(ez({}, n), {}, { className: a }));
  else {
    var o = `recharts-cartesian-axis-tick-value`;
    (typeof t != `boolean` && (o = G(o, t?.className)),
      (i = B.createElement(FP, QR({}, n, { className: o }), r)));
  }
  return i;
}
function uz(e) {
  var {
      ticks: t = [],
      tick: n,
      tickLine: r,
      stroke: i,
      tickFormatter: a,
      unit: o,
      padding: s,
      tickTextProps: c,
      orientation: l,
      mirror: u,
      x: d,
      y: f,
      width: p,
      height: m,
      tickSize: h,
      tickMargin: g,
      fontSize: _,
      letterSpacing: v,
      getTicksConfig: y,
      events: b,
    } = e,
    x = GR(ez(ez({}, y), {}, { ticks: t }), _, v),
    S = sz(l, u),
    C = cz(l, u),
    w = Sd(y),
    T = Cd(n),
    E = {};
  typeof r == `object` && (E = r);
  var D = ez(ez({}, w), {}, { fill: `none` }, E),
    O = x.map((e, t) => {
      var { line: _, tick: v } = oz(e, d, f, p, m, l, h, u, g),
        y = ez(
          ez(
            ez(
              ez({ textAnchor: S, verticalAnchor: C }, w),
              {},
              { stroke: `none`, fill: i },
              T,
            ),
            v,
          ),
          {},
          {
            index: t,
            payload: e,
            visibleTicksCount: x.length,
            tickFormatter: a,
            padding: s,
          },
          c,
        );
      return B.createElement(
        Fd,
        QR(
          {
            className: `recharts-cartesian-axis-tick`,
            key: `tick-${e.value}-${e.coordinate}-${e.tickCoord}`,
          },
          Up(b, e, t),
        ),
        r &&
          B.createElement(
            `line`,
            QR({}, D, _, {
              className: G(
                `recharts-cartesian-axis-tick-line`,
                (0, pp.default)(r, `className`),
              ),
            }),
          ),
        n &&
          B.createElement(lz, {
            option: n,
            tickProps: y,
            value: `${typeof a == `function` ? a(e.value, t) : e.value}${o || ``}`,
          }),
      );
    });
  return O.length > 0
    ? B.createElement(`g`, { className: `recharts-cartesian-axis-ticks` }, O)
    : null;
}
var dz = (0, B.forwardRef)((e, t) => {
    var {
        axisLine: n,
        width: r,
        height: i,
        className: a,
        hide: o,
        ticks: s,
      } = e,
      c = XR(e, qR),
      [l, u] = (0, B.useState)(``),
      [d, f] = (0, B.useState)(``),
      p = (0, B.useRef)(null);
    (0, B.useImperativeHandle)(t, () => ({
      getCalculatedWidth: () =>
        KR({
          ticks: p.current,
          label: e.labelRef?.current,
          labelGapWithTick: 5,
          tickSize: e.tickSize,
          tickMargin: e.tickMargin,
        }),
    }));
    var m = (0, B.useCallback)(
      (e) => {
        if (e) {
          var t = e.getElementsByClassName(
            `recharts-cartesian-axis-tick-value`,
          );
          p.current = t;
          var n = t[0];
          if (n) {
            var r = window.getComputedStyle(n),
              i = r.fontSize,
              a = r.letterSpacing;
            (i !== l || a !== d) && (u(i), f(a));
          }
        }
      },
      [l, d],
    );
    return o || (r != null && r <= 0) || (i != null && i <= 0)
      ? null
      : B.createElement(
          Fd,
          { className: G(`recharts-cartesian-axis`, a), ref: m },
          B.createElement(az, {
            x: e.x,
            y: e.y,
            width: r,
            height: i,
            orientation: e.orientation,
            mirror: e.mirror,
            axisLine: n,
            otherSvgProps: Sd(e),
          }),
          B.createElement(uz, {
            ticks: s,
            tick: e.tick,
            tickLine: e.tickLine,
            stroke: e.stroke,
            tickFormatter: e.tickFormatter,
            unit: e.unit,
            padding: e.padding,
            tickTextProps: e.tickTextProps,
            orientation: e.orientation,
            mirror: e.mirror,
            x: e.x,
            y: e.y,
            width: e.width,
            height: e.height,
            tickSize: e.tickSize,
            tickMargin: e.tickMargin,
            fontSize: l,
            letterSpacing: d,
            getTicksConfig: e,
            events: c,
          }),
          B.createElement(
            KP,
            { x: e.x, y: e.y, width: e.width, height: e.height },
            B.createElement(oF, { label: e.label, labelRef: e.labelRef }),
            e.children,
          ),
        );
  }),
  fz = B.memo(dz, (e, t) => {
    var { viewBox: n } = e,
      r = XR(e, JR),
      { viewBox: i } = t,
      a = XR(t, YR);
    return jR(n, i) && jR(r, a);
  }),
  pz = B.forwardRef((e, t) => {
    var n = nx(e, iz);
    return B.createElement(fz, QR({}, n, { ref: t }));
  });
pz.displayName = `CartesianAxis`;
var mz = [`x1`, `y1`, `x2`, `y2`, `key`],
  hz = [`offset`],
  gz = [`xAxisId`, `yAxisId`],
  _z = [`xAxisId`, `yAxisId`];
function vz(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function yz(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? vz(Object(n), !0).forEach(function (t) {
          bz(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : vz(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function bz(e, t, n) {
  return (
    (t = xz(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function xz(e) {
  var t = Sz(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function Sz(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function Cz() {
  return (
    (Cz = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    Cz.apply(null, arguments)
  );
}
function wz(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = Tz(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (r = 0; r < a.length; r++)
      ((n = a[r]),
        t.indexOf(n) === -1 &&
          {}.propertyIsEnumerable.call(e, n) &&
          (i[n] = e[n]));
  }
  return i;
}
function Tz(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
var Ez = (e) => {
  var { fill: t } = e;
  if (!t || t === `none`) return null;
  var { fillOpacity: n, x: r, y: i, width: a, height: o, ry: s } = e;
  return B.createElement(`rect`, {
    x: r,
    y: i,
    ry: s,
    width: a,
    height: o,
    stroke: `none`,
    fill: t,
    fillOpacity: n,
    className: `recharts-cartesian-grid-bg`,
  });
};
function Dz(e, t) {
  var n;
  if (B.isValidElement(e)) n = B.cloneElement(e, t);
  else if (typeof e == `function`) n = e(t);
  else {
    var { x1: r, y1: i, x2: a, y2: o, key: s } = t,
      c = Sd(wz(t, mz)),
      { offset: l } = c,
      u = wz(c, hz);
    n = B.createElement(
      `line`,
      Cz({}, u, { x1: r, y1: i, x2: a, y2: o, fill: `none`, key: s }),
    );
  }
  return n;
}
function Oz(e) {
  var { x: t, width: n, horizontal: r = !0, horizontalPoints: i } = e;
  if (!r || !i || !i.length) return null;
  var { xAxisId: a, yAxisId: o } = e,
    s = wz(e, gz),
    c = i.map((e, i) =>
      Dz(
        r,
        yz(
          yz({}, s),
          {},
          { x1: t, y1: e, x2: t + n, y2: e, key: `line-${i}`, index: i },
        ),
      ),
    );
  return B.createElement(
    `g`,
    { className: `recharts-cartesian-grid-horizontal` },
    c,
  );
}
function kz(e) {
  var { y: t, height: n, vertical: r = !0, verticalPoints: i } = e;
  if (!r || !i || !i.length) return null;
  var { xAxisId: a, yAxisId: o } = e,
    s = wz(e, _z),
    c = i.map((e, i) =>
      Dz(
        r,
        yz(
          yz({}, s),
          {},
          { x1: e, y1: t, x2: e, y2: t + n, key: `line-${i}`, index: i },
        ),
      ),
    );
  return B.createElement(
    `g`,
    { className: `recharts-cartesian-grid-vertical` },
    c,
  );
}
function Az(e) {
  var {
    horizontalFill: t,
    fillOpacity: n,
    x: r,
    y: i,
    width: a,
    height: o,
    horizontalPoints: s,
    horizontal: c = !0,
  } = e;
  if (!c || !t || !t.length) return null;
  var l = s.map((e) => Math.round(e + i - i)).sort((e, t) => e - t);
  i !== l[0] && l.unshift(0);
  var u = l.map((e, s) => {
    var c = l[s + 1] ? l[s + 1] - e : i + o - e;
    if (c <= 0) return null;
    var u = s % t.length;
    return B.createElement(`rect`, {
      key: `react-${s}`,
      y: e,
      x: r,
      height: c,
      width: a,
      stroke: `none`,
      fill: t[u],
      fillOpacity: n,
      className: `recharts-cartesian-grid-bg`,
    });
  });
  return B.createElement(
    `g`,
    { className: `recharts-cartesian-gridstripes-horizontal` },
    u,
  );
}
function jz(e) {
  var {
    vertical: t = !0,
    verticalFill: n,
    fillOpacity: r,
    x: i,
    y: a,
    width: o,
    height: s,
    verticalPoints: c,
  } = e;
  if (!t || !n || !n.length) return null;
  var l = c.map((e) => Math.round(e + i - i)).sort((e, t) => e - t);
  i !== l[0] && l.unshift(0);
  var u = l.map((e, t) => {
    var c = l[t + 1] ? l[t + 1] - e : i + o - e;
    if (c <= 0) return null;
    var u = t % n.length;
    return B.createElement(`rect`, {
      key: `react-${t}`,
      x: e,
      y: a,
      width: c,
      height: s,
      stroke: `none`,
      fill: n[u],
      fillOpacity: r,
      className: `recharts-cartesian-grid-bg`,
    });
  });
  return B.createElement(
    `g`,
    { className: `recharts-cartesian-gridstripes-vertical` },
    u,
  );
}
var Mz = (e, t) => {
    var { xAxis: n, width: r, height: i, offset: a } = e;
    return Ov(
      GR(
        yz(
          yz(yz({}, iz), n),
          {},
          { ticks: kv(n, !0), viewBox: { x: 0, y: 0, width: r, height: i } },
        ),
      ),
      a.left,
      a.left + a.width,
      t,
    );
  },
  Nz = (e, t) => {
    var { yAxis: n, width: r, height: i, offset: a } = e;
    return Ov(
      GR(
        yz(
          yz(yz({}, iz), n),
          {},
          { ticks: kv(n, !0), viewBox: { x: 0, y: 0, width: r, height: i } },
        ),
      ),
      a.top,
      a.top + a.height,
      t,
    );
  },
  Pz = {
    horizontal: !0,
    vertical: !0,
    horizontalPoints: [],
    verticalPoints: [],
    stroke: `#ccc`,
    fill: `none`,
    verticalFill: [],
    horizontalFill: [],
    xAxisId: 0,
    yAxisId: 0,
  };
function Fz(e) {
  var t = qy(),
    n = Jy(),
    r = Ky(),
    i = yz(
      yz({}, nx(e, Pz)),
      {},
      {
        x: q(e.x) ? e.x : r.left,
        y: q(e.y) ? e.y : r.top,
        width: q(e.width) ? e.width : r.width,
        height: q(e.height) ? e.height : r.height,
      },
    ),
    {
      xAxisId: a,
      yAxisId: o,
      x: s,
      y: c,
      width: l,
      height: u,
      syncWithTicks: d,
      horizontalValues: f,
      verticalValues: p,
    } = i,
    m = _y(),
    h = J((e) => sj(e, `xAxis`, a, m)),
    g = J((e) => sj(e, `yAxis`, o, m));
  if (
    !q(l) ||
    l <= 0 ||
    !q(u) ||
    u <= 0 ||
    !q(s) ||
    s !== +s ||
    !q(c) ||
    c !== +c
  )
    return null;
  var _ = i.verticalCoordinatesGenerator || Mz,
    v = i.horizontalCoordinatesGenerator || Nz,
    { horizontalPoints: y, verticalPoints: b } = i;
  if ((!y || !y.length) && typeof v == `function`) {
    var x = f && f.length,
      S = v(
        {
          yAxis: g ? yz(yz({}, g), {}, { ticks: x ? f : g.ticks }) : void 0,
          width: t,
          height: n,
          offset: r,
        },
        x ? !0 : d,
      );
    Array.isArray(S) && (y = S);
  }
  if ((!b || !b.length) && typeof _ == `function`) {
    var C = p && p.length,
      w = _(
        {
          xAxis: h ? yz(yz({}, h), {}, { ticks: C ? p : h.ticks }) : void 0,
          width: t,
          height: n,
          offset: r,
        },
        C ? !0 : d,
      );
    Array.isArray(w) && (b = w);
  }
  return B.createElement(
    `g`,
    { className: `recharts-cartesian-grid` },
    B.createElement(Ez, {
      fill: i.fill,
      fillOpacity: i.fillOpacity,
      x: i.x,
      y: i.y,
      width: i.width,
      height: i.height,
      ry: i.ry,
    }),
    B.createElement(Az, Cz({}, i, { horizontalPoints: y })),
    B.createElement(jz, Cz({}, i, { verticalPoints: b })),
    B.createElement(
      Oz,
      Cz({}, i, { offset: r, horizontalPoints: y, xAxis: h, yAxis: g }),
    ),
    B.createElement(
      kz,
      Cz({}, i, { offset: r, verticalPoints: b, xAxis: h, yAxis: g }),
    ),
  );
}
Fz.displayName = `CartesianGrid`;
var Iz = [`dangerouslySetInnerHTML`, `ticks`],
  Lz = [`id`],
  Rz = [`domain`],
  zz = [`domain`];
function Bz() {
  return (
    (Bz = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    Bz.apply(null, arguments)
  );
}
function Vz(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = Hz(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (r = 0; r < a.length; r++)
      ((n = a[r]),
        t.indexOf(n) === -1 &&
          {}.propertyIsEnumerable.call(e, n) &&
          (i[n] = e[n]));
  }
  return i;
}
function Hz(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
function Uz(e) {
  var t = Cm();
  return (
    (0, B.useLayoutEffect)(
      () => (
        t(II(e)),
        () => {
          t(LI(e));
        }
      ),
      [e, t],
    ),
    null
  );
}
var Wz = (e) => {
    var { xAxisId: t, className: n } = e,
      r = J(hy),
      i = _y(),
      a = `xAxis`,
      o = J((e) => BA(e, a, t, i)),
      s = J((e) => lj(e, a, t, i)),
      c = J((e) => JA(e, t)),
      l = J((e) => $A(e, t)),
      u = J((e) => pk(e, t));
    if (c == null || l == null || u == null) return null;
    var { dangerouslySetInnerHTML: d, ticks: f } = e,
      p = Vz(e, Iz),
      { id: m } = u,
      h = Vz(u, Lz);
    return B.createElement(
      pz,
      Bz({}, p, h, {
        scale: o,
        x: l.x,
        y: l.y,
        width: c.width,
        height: c.height,
        className: G(`recharts-${a} ${a}`, n),
        viewBox: r,
        ticks: s,
      }),
    );
  },
  Gz = {
    allowDataOverflow: fk.allowDataOverflow,
    allowDecimals: fk.allowDecimals,
    allowDuplicatedCategory: fk.allowDuplicatedCategory,
    height: fk.height,
    hide: !1,
    mirror: fk.mirror,
    orientation: fk.orientation,
    padding: fk.padding,
    reversed: fk.reversed,
    scale: fk.scale,
    tickCount: fk.tickCount,
    type: fk.type,
    xAxisId: 0,
  },
  Kz = B.memo(
    (e) => {
      var t = nx(e, Gz);
      return B.createElement(
        B.Fragment,
        null,
        B.createElement(Uz, {
          interval: t.interval ?? `preserveEnd`,
          id: t.xAxisId,
          scale: t.scale,
          type: t.type,
          padding: t.padding,
          allowDataOverflow: t.allowDataOverflow,
          domain: t.domain,
          dataKey: t.dataKey,
          allowDuplicatedCategory: t.allowDuplicatedCategory,
          allowDecimals: t.allowDecimals,
          tickCount: t.tickCount,
          includeHidden: t.includeHidden ?? !1,
          reversed: t.reversed,
          ticks: t.ticks,
          height: t.height,
          orientation: t.orientation,
          mirror: t.mirror,
          hide: t.hide,
          unit: t.unit,
          name: t.name,
          angle: t.angle ?? 0,
          minTickGap: t.minTickGap ?? 5,
          tick: t.tick ?? !0,
          tickFormatter: t.tickFormatter,
        }),
        B.createElement(Wz, t),
      );
    },
    (e, t) => {
      var { domain: n } = e,
        r = Vz(e, Rz),
        { domain: i } = t;
      return jR(r, Vz(t, zz))
        ? Array.isArray(n) &&
          n.length === 2 &&
          Array.isArray(i) &&
          i.length === 2
          ? n[0] === i[0] && n[1] === i[1]
          : jR({ domain: n }, { domain: i })
        : !1;
    },
  );
Kz.displayName = `XAxis`;
var qz = [`dangerouslySetInnerHTML`, `ticks`],
  Jz = [`id`],
  Yz = [`domain`],
  Xz = [`domain`];
function Zz() {
  return (
    (Zz = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    Zz.apply(null, arguments)
  );
}
function Qz(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = $z(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (r = 0; r < a.length; r++)
      ((n = a[r]),
        t.indexOf(n) === -1 &&
          {}.propertyIsEnumerable.call(e, n) &&
          (i[n] = e[n]));
  }
  return i;
}
function $z(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
function eB(e) {
  var t = Cm();
  return (
    (0, B.useLayoutEffect)(
      () => (
        t(RI(e)),
        () => {
          t(zI(e));
        }
      ),
      [e, t],
    ),
    null
  );
}
var tB = (e) => {
    var { yAxisId: t, className: n, width: r, label: i } = e,
      a = (0, B.useRef)(null),
      o = (0, B.useRef)(null),
      s = J(hy),
      c = _y(),
      l = Cm(),
      u = `yAxis`,
      d = J((e) => BA(e, u, t, c)),
      f = J((e) => tj(e, t)),
      p = J((e) => ej(e, t)),
      m = J((e) => lj(e, u, t, c)),
      h = J((e) => gk(e, t));
    if (
      ((0, B.useLayoutEffect)(() => {
        if (
          !(
            r !== `auto` ||
            !f ||
            ZP(i) ||
            (0, B.isValidElement)(i) ||
            h == null
          )
        ) {
          var e = a.current;
          if (e) {
            var n = e.getCalculatedWidth();
            Math.round(f.width) !== Math.round(n) && l(HI({ id: t, width: n }));
          }
        }
      }, [m, f, l, i, t, r, h]),
      f == null || p == null || h == null)
    )
      return null;
    var { dangerouslySetInnerHTML: g, ticks: _ } = e,
      v = Qz(e, qz),
      { id: y } = h,
      b = Qz(h, Jz);
    return B.createElement(
      pz,
      Zz({}, v, b, {
        ref: a,
        labelRef: o,
        scale: d,
        x: p.x,
        y: p.y,
        tickTextProps: r === `auto` ? { width: void 0 } : { width: r },
        width: f.width,
        height: f.height,
        className: G(`recharts-${u} ${u}`, n),
        viewBox: s,
        ticks: m,
      }),
    );
  },
  nB = {
    allowDataOverflow: hk.allowDataOverflow,
    allowDecimals: hk.allowDecimals,
    allowDuplicatedCategory: hk.allowDuplicatedCategory,
    hide: !1,
    mirror: hk.mirror,
    orientation: hk.orientation,
    padding: hk.padding,
    reversed: hk.reversed,
    scale: hk.scale,
    tickCount: hk.tickCount,
    type: hk.type,
    width: hk.width,
    yAxisId: 0,
  },
  rB = B.memo(
    (e) => {
      var t = nx(e, nB);
      return B.createElement(
        B.Fragment,
        null,
        B.createElement(eB, {
          interval: t.interval ?? `preserveEnd`,
          id: t.yAxisId,
          scale: t.scale,
          type: t.type,
          domain: t.domain,
          allowDataOverflow: t.allowDataOverflow,
          dataKey: t.dataKey,
          allowDuplicatedCategory: t.allowDuplicatedCategory,
          allowDecimals: t.allowDecimals,
          tickCount: t.tickCount,
          padding: t.padding,
          includeHidden: t.includeHidden ?? !1,
          reversed: t.reversed,
          ticks: t.ticks,
          width: t.width,
          orientation: t.orientation,
          mirror: t.mirror,
          hide: t.hide,
          unit: t.unit,
          name: t.name,
          angle: t.angle ?? 0,
          minTickGap: t.minTickGap ?? 5,
          tick: t.tick ?? !0,
          tickFormatter: t.tickFormatter,
        }),
        B.createElement(tB, t),
      );
    },
    (e, t) => {
      var { domain: n } = e,
        r = Qz(e, Yz),
        { domain: i } = t;
      return jR(r, Qz(t, Xz))
        ? Array.isArray(n) &&
          n.length === 2 &&
          Array.isArray(i) &&
          i.length === 2
          ? n[0] === i[0] && n[1] === i[1]
          : jR({ domain: n }, { domain: i })
        : !1;
    },
  );
rB.displayName = `YAxis`;
var iB = n((e) => {
  var t = i();
  (t.useSyncExternalStore, t.useRef, t.useEffect, t.useMemo, t.useDebugValue);
});
n((e, t) => {
  t.exports = iB();
})();
function aB(e) {
  e();
}
function oB() {
  let e = null,
    t = null;
  return {
    clear() {
      ((e = null), (t = null));
    },
    notify() {
      aB(() => {
        let t = e;
        for (; t;) (t.callback(), (t = t.next));
      });
    },
    get() {
      let t = [],
        n = e;
      for (; n;) (t.push(n), (n = n.next));
      return t;
    },
    subscribe(n) {
      let r = !0,
        i = (t = { callback: n, next: null, prev: t });
      return (
        i.prev ? (i.prev.next = i) : (e = i),
        function () {
          r &&
            e !== null &&
            ((r = !1),
            i.next ? (i.next.prev = i.prev) : (t = i.prev),
            i.prev ? (i.prev.next = i.next) : (e = i.next));
        }
      );
    },
  };
}
var sB = { notify() {}, get: () => [] };
function cB(e, t) {
  let n,
    r = sB,
    i = 0,
    a = !1;
  function o(e) {
    u();
    let t = r.subscribe(e),
      n = !1;
    return () => {
      n || ((n = !0), t(), d());
    };
  }
  function s() {
    r.notify();
  }
  function c() {
    m.onStateChange && m.onStateChange();
  }
  function l() {
    return a;
  }
  function u() {
    (i++, n || ((n = t ? t.addNestedSub(c) : e.subscribe(c)), (r = oB())));
  }
  function d() {
    (i--, n && i === 0 && (n(), (n = void 0), r.clear(), (r = sB)));
  }
  function f() {
    a || ((a = !0), u());
  }
  function p() {
    a && ((a = !1), d());
  }
  let m = {
    addNestedSub: o,
    notifyNestedSubs: s,
    handleChangeWrapper: c,
    isSubscribed: l,
    trySubscribe: f,
    tryUnsubscribe: p,
    getListeners: () => r,
  };
  return m;
}
var lB =
    typeof window < `u` &&
    window.document !== void 0 &&
    window.document.createElement !== void 0,
  uB = typeof navigator < `u` && navigator.product === `ReactNative`,
  dB = lB || uB ? B.useLayoutEffect : B.useEffect,
  fB = Symbol.for(`react-redux-context`),
  pB = typeof globalThis < `u` ? globalThis : {};
function mB() {
  if (!B.createContext) return {};
  let e = (pB[fB] ??= new Map()),
    t = e.get(B.createContext);
  return (t || ((t = B.createContext(null)), e.set(B.createContext, t)), t);
}
var hB = mB();
function gB(e) {
  let { children: t, context: n, serverState: r, store: i } = e,
    a = B.useMemo(() => {
      let e = cB(i);
      return {
        store: i,
        subscription: e,
        getServerState: r ? () => r : void 0,
      };
    }, [i, r]),
    o = B.useMemo(() => i.getState(), [i]);
  dB(() => {
    let { subscription: e } = a;
    return (
      (e.onStateChange = e.notifyNestedSubs),
      e.trySubscribe(),
      o !== i.getState() && e.notifyNestedSubs(),
      () => {
        (e.tryUnsubscribe(), (e.onStateChange = void 0));
      }
    );
  }, [a, o]);
  let s = n || hB;
  return B.createElement(s.Provider, { value: a }, t);
}
var _B = gB,
  vB = Y([(e, t) => t, X, JO, QO, gM, vM, VM, py], ZM),
  yB = (e) => {
    var t = e.currentTarget.getBoundingClientRect(),
      n = t.width / e.currentTarget.offsetWidth,
      r = t.height / e.currentTarget.offsetHeight;
    return {
      chartX: Math.round((e.clientX - t.left) / n),
      chartY: Math.round((e.clientY - t.top) / r),
    };
  },
  bB = Ag(`mouseClick`),
  xB = J_();
xB.startListening({
  actionCreator: bB,
  effect: (e, t) => {
    var n = e.payload,
      r = vB(t.getState(), yB(n));
    r?.activeIndex != null &&
      t.dispatch(
        jj({
          activeIndex: r.activeIndex,
          activeDataKey: void 0,
          activeCoordinate: r.activeCoordinate,
        }),
      );
  },
});
var SB = Ag(`mouseMove`),
  CB = J_();
CB.startListening({
  actionCreator: SB,
  effect: (e, t) => {
    var n = e.payload,
      r = t.getState(),
      i = _j(r, r.tooltip.settings.shared),
      a = vB(r, yB(n));
    i === `axis` &&
      (a?.activeIndex == null
        ? t.dispatch(Oj())
        : t.dispatch(
            Aj({
              activeIndex: a.activeIndex,
              activeDataKey: void 0,
              activeCoordinate: a.activeCoordinate,
            }),
          ));
  },
});
function wB(e, t) {
  return t instanceof HTMLElement
    ? `HTMLElement <${t.tagName} class="${t.className}">`
    : t === window
      ? `global.window`
      : t;
}
var TB = {
    accessibilityLayer: !0,
    barCategoryGap: `10%`,
    barGap: 4,
    barSize: void 0,
    className: void 0,
    maxBarSize: void 0,
    stackOffset: `none`,
    syncId: void 0,
    syncMethod: `index`,
  },
  EB = s_({
    name: `rootProps`,
    initialState: TB,
    reducers: {
      updateOptions: (e, t) => {
        ((e.accessibilityLayer = t.payload.accessibilityLayer),
          (e.barCategoryGap = t.payload.barCategoryGap),
          (e.barGap = t.payload.barGap ?? TB.barGap),
          (e.barSize = t.payload.barSize),
          (e.maxBarSize = t.payload.maxBarSize),
          (e.stackOffset = t.payload.stackOffset),
          (e.syncId = t.payload.syncId),
          (e.syncMethod = t.payload.syncMethod),
          (e.className = t.payload.className));
      },
    },
  }),
  DB = EB.reducer,
  { updateOptions: OB } = EB.actions,
  kB = s_({
    name: `polarOptions`,
    initialState: null,
    reducers: { updatePolarOptions: (e, t) => t.payload },
  }),
  { updatePolarOptions: AB } = kB.actions,
  jB = kB.reducer,
  MB = Ag(`keyDown`),
  NB = Ag(`focus`),
  PB = J_();
(PB.startListening({
  actionCreator: MB,
  effect: (e, t) => {
    var n = t.getState();
    if (n.rootProps.accessibilityLayer !== !1) {
      var { keyboardInteraction: r } = n.tooltip,
        i = e.payload;
      if (i === `ArrowRight` || i === `ArrowLeft` || i === `Enter`) {
        var a = Number(Uj(r, iM(n))),
          o = vM(n);
        if (i === `Enter`) {
          var s = KM(n, `axis`, `hover`, String(r.index));
          t.dispatch(
            Nj({
              active: !r.active,
              activeIndex: r.index,
              activeDataKey: r.dataKey,
              activeCoordinate: s,
            }),
          );
        } else {
          var c = pj(n) === `left-to-right` ? 1 : -1,
            l = a + (i === `ArrowRight` ? 1 : -1) * c;
          if (!(o == null || l >= o.length || l < 0)) {
            var u = KM(n, `axis`, `hover`, String(l));
            t.dispatch(
              Nj({
                active: !0,
                activeIndex: l.toString(),
                activeDataKey: void 0,
                activeCoordinate: u,
              }),
            );
          }
        }
      }
    }
  },
}),
  PB.startListening({
    actionCreator: NB,
    effect: (e, t) => {
      var n = t.getState();
      if (n.rootProps.accessibilityLayer !== !1) {
        var { keyboardInteraction: r } = n.tooltip;
        if (!r.active && r.index == null) {
          var i = `0`,
            a = KM(n, `axis`, `hover`, String(i));
          t.dispatch(
            Nj({
              activeDataKey: void 0,
              active: !0,
              activeIndex: i,
              activeCoordinate: a,
            }),
          );
        }
      }
    },
  }));
var FB = Ag(`externalEvent`),
  IB = J_();
IB.startListening({
  actionCreator: FB,
  effect: (e, t) => {
    if (e.payload.handler != null) {
      var n = t.getState(),
        r = {
          activeCoordinate: DM(n),
          activeDataKey: TM(n),
          activeIndex: CM(n),
          activeLabel: wM(n),
          activeTooltipIndex: CM(n),
          isTooltipActive: OM(n),
        };
      e.payload.handler(r, e.payload.reactEvent);
    }
  },
});
var LB = Y(
    [Y([qj], (e) => e.tooltipItemPayloads), Kj, (e, t, n) => t, (e, t, n) => n],
    (e, t, n, r) => {
      var i = e.find((e) => e.settings.dataKey === r);
      if (i != null) {
        var { positions: a } = i;
        if (a != null) return t(a, n);
      }
    },
  ),
  RB = Ag(`touchMove`),
  zB = J_();
zB.startListening({
  actionCreator: RB,
  effect: (e, t) => {
    var n = e.payload,
      r = t.getState(),
      i = _j(r, r.tooltip.settings.shared);
    if (i === `axis`) {
      var a = vB(
        r,
        yB({
          clientX: n.touches[0].clientX,
          clientY: n.touches[0].clientY,
          currentTarget: n.currentTarget,
        }),
      );
      a?.activeIndex != null &&
        t.dispatch(
          Aj({
            activeIndex: a.activeIndex,
            activeDataKey: void 0,
            activeCoordinate: a.activeCoordinate,
          }),
        );
    } else if (i === `item`) {
      var o = n.touches[0],
        s = document.elementFromPoint(o.clientX, o.clientY);
      if (!s || !s.getAttribute) return;
      var c = s.getAttribute(ty),
        l = s.getAttribute(`data-recharts-item-data-key`) ?? void 0,
        u = LB(t.getState(), c, l);
      t.dispatch(Ej({ activeDataKey: l, activeIndex: c, activeCoordinate: u }));
    }
  },
});
var BB = sh({
    brush: hR,
    cartesianAxis: UI,
    chartData: xN,
    errorBars: lL,
    graphicalItems: DI,
    layout: tv,
    legend: rb,
    options: mN,
    polarAxis: jF,
    polarOptions: jB,
    referenceElements: OR,
    rootProps: DB,
    tooltip: Pj,
  }),
  VB = function (e) {
    var t =
      arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : `Chart`;
    return Vg({
      reducer: BB,
      preloadedState: e,
      middleware: (e) =>
        e({ serializableCheck: !1 }).concat([
          xB.middleware,
          CB.middleware,
          PB.middleware,
          IB.middleware,
          zB.middleware,
        ]),
      enhancers: (e) => {
        var t = e;
        return (
          typeof e == `function` && (t = e()), t.concat(zg({ type: `raf` }))
        );
      },
      devTools: wb.devToolsEnabled && {
        serialize: { replacer: wB },
        name: `recharts-${t}`,
      },
    });
  };
function HB(e) {
  var { preloadedState: t, children: n, reduxStoreName: r } = e,
    i = _y(),
    a = (0, B.useRef)(null);
  if (i) return n;
  a.current ??= VB(t, r);
  var o = xm;
  return B.createElement(_B, { context: o, store: a.current }, n);
}
function UB(e) {
  var { layout: t, margin: n } = e,
    r = Cm(),
    i = _y();
  return (
    (0, B.useEffect)(() => {
      i || (r(Q_(t)), r(Z_(n)));
    }, [r, i, t, n]),
    null
  );
}
function WB(e) {
  var t = Cm();
  return (
    (0, B.useEffect)(() => {
      t(OB(e));
    }, [t, e]),
    null
  );
}
var GB = [`children`];
function KB(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = qB(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (r = 0; r < a.length; r++)
      ((n = a[r]),
        t.indexOf(n) === -1 &&
          {}.propertyIsEnumerable.call(e, n) &&
          (i[n] = e[n]));
  }
  return i;
}
function qB(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
function JB() {
  return (
    (JB = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    JB.apply(null, arguments)
  );
}
var YB = { width: `100%`, height: `100%`, display: `block` },
  XB = (0, B.forwardRef)((e, t) => {
    var n = qy(),
      r = Jy(),
      i = Tb();
    if (!My(n) || !My(r)) return null;
    var { children: a, otherAttributes: o, title: s, desc: c } = e,
      l = typeof o.tabIndex == `number` ? o.tabIndex : i ? 0 : void 0,
      u = typeof o.role == `string` ? o.role : i ? `application` : void 0;
    return B.createElement(
      Ad,
      JB({}, o, {
        title: s,
        desc: c,
        role: u,
        tabIndex: l,
        width: n,
        height: r,
        style: YB,
        ref: t,
      }),
      a,
    );
  }),
  ZB = (e) => {
    var { children: t } = e,
      n = J(yy);
    if (!n) return null;
    var { width: r, height: i, y: a, x: o } = n;
    return B.createElement(Ad, { width: r, height: i, x: o, y: a }, t);
  },
  QB = (0, B.forwardRef)((e, t) => {
    var { children: n } = e,
      r = KB(e, GB);
    return _y()
      ? B.createElement(ZB, null, n)
      : B.createElement(XB, JB({ ref: t }, r), n);
  });
function $B() {
  var e = Cm(),
    [t, n] = (0, B.useState)(null),
    r = J(Zv);
  return (
    (0, B.useEffect)(() => {
      if (t != null) {
        var n = t.getBoundingClientRect().width / t.offsetWidth;
        jy(n) && n !== r && e(ev(n));
      }
    }, [t, e, r]),
    n
  );
}
function eV(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function tV(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? eV(Object(n), !0).forEach(function (t) {
          nV(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : eV(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function nV(e, t, n) {
  return (
    (t = rV(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function rV(e) {
  var t = iV(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function iV(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function aV() {
  return (
    (aV = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    aV.apply(null, arguments)
  );
}
var oV = () => (NN(), null);
function sV(e) {
  if (typeof e == `number`) return e;
  if (typeof e == `string`) {
    var t = parseFloat(e);
    if (!Number.isNaN(t)) return t;
  }
  return 0;
}
var cV = (0, B.forwardRef)((e, t) => {
    var n = (0, B.useRef)(null),
      [r, i] = (0, B.useState)({
        containerWidth: sV(e.style?.width),
        containerHeight: sV(e.style?.height),
      }),
      a = (0, B.useCallback)((e, t) => {
        i((n) => {
          var r = Math.round(e),
            i = Math.round(t);
          return n.containerWidth === r && n.containerHeight === i
            ? n
            : { containerWidth: r, containerHeight: i };
        });
      }, []),
      o = (0, B.useCallback)(
        (e) => {
          if ((typeof t == `function` && t(e), e != null)) {
            var { width: r, height: i } = e.getBoundingClientRect();
            a(r, i);
            var o = new ResizeObserver((e) => {
              var { width: t, height: n } = e[0].contentRect;
              a(t, n);
            });
            (o.observe(e), (n.current = o));
          }
        },
        [t, a],
      );
    return (
      (0, B.useEffect)(
        () => () => {
          n.current?.disconnect();
        },
        [a],
      ),
      B.createElement(
        B.Fragment,
        null,
        B.createElement(Zy, {
          width: r.containerWidth,
          height: r.containerHeight,
        }),
        B.createElement(`div`, aV({ ref: o }, e)),
      )
    );
  }),
  lV = (0, B.forwardRef)((e, t) => {
    var { width: n, height: r } = e,
      [i, a] = (0, B.useState)({
        containerWidth: sV(n),
        containerHeight: sV(r),
      }),
      o = (0, B.useCallback)((e, t) => {
        a((n) => {
          var r = Math.round(e),
            i = Math.round(t);
          return n.containerWidth === r && n.containerHeight === i
            ? n
            : { containerWidth: r, containerHeight: i };
        });
      }, []),
      s = (0, B.useCallback)(
        (e) => {
          if ((typeof t == `function` && t(e), e != null)) {
            var { width: n, height: r } = e.getBoundingClientRect();
            o(n, r);
          }
        },
        [t, o],
      );
    return B.createElement(
      B.Fragment,
      null,
      B.createElement(Zy, {
        width: i.containerWidth,
        height: i.containerHeight,
      }),
      B.createElement(`div`, aV({ ref: s }, e)),
    );
  }),
  uV = (0, B.forwardRef)((e, t) => {
    var { width: n, height: r } = e;
    return B.createElement(
      B.Fragment,
      null,
      B.createElement(Zy, { width: n, height: r }),
      B.createElement(`div`, aV({ ref: t }, e)),
    );
  }),
  dV = (0, B.forwardRef)((e, t) => {
    var { width: n, height: r } = e;
    return gp(n) || gp(r)
      ? B.createElement(lV, aV({}, e, { ref: t }))
      : B.createElement(uV, aV({}, e, { ref: t }));
  });
function fV(e) {
  return e === !0 ? cV : dV;
}
var pV = (0, B.forwardRef)((e, t) => {
    var {
        children: n,
        className: r,
        height: i,
        onClick: a,
        onContextMenu: o,
        onDoubleClick: s,
        onMouseDown: c,
        onMouseEnter: l,
        onMouseLeave: u,
        onMouseMove: d,
        onMouseUp: f,
        onTouchEnd: p,
        onTouchMove: m,
        onTouchStart: h,
        style: g,
        width: _,
        responsive: v,
        dispatchTouchEvents: y = !0,
      } = e,
      b = (0, B.useRef)(null),
      x = Cm(),
      [S, C] = (0, B.useState)(null),
      [w, T] = (0, B.useState)(null),
      E = $B(),
      D = Vy(),
      O = D?.width > 0 ? D.width : _,
      k = D?.height > 0 ? D.height : i,
      A = (0, B.useCallback)(
        (e) => {
          (E(e),
            typeof t == `function` && t(e),
            C(e),
            T(e),
            e != null && (b.current = e));
        },
        [E, t, C, T],
      ),
      ee = (0, B.useCallback)(
        (e) => {
          (x(bB(e)), x(FB({ handler: a, reactEvent: e })));
        },
        [x, a],
      ),
      te = (0, B.useCallback)(
        (e) => {
          (x(SB(e)), x(FB({ handler: l, reactEvent: e })));
        },
        [x, l],
      ),
      j = (0, B.useCallback)(
        (e) => {
          (x(Oj()), x(FB({ handler: u, reactEvent: e })));
        },
        [x, u],
      ),
      ne = (0, B.useCallback)(
        (e) => {
          (x(SB(e)), x(FB({ handler: d, reactEvent: e })));
        },
        [x, d],
      ),
      re = (0, B.useCallback)(() => {
        x(NB());
      }, [x]),
      ie = (0, B.useCallback)(
        (e) => {
          x(MB(e.key));
        },
        [x],
      ),
      ae = (0, B.useCallback)(
        (e) => {
          x(FB({ handler: o, reactEvent: e }));
        },
        [x, o],
      ),
      oe = (0, B.useCallback)(
        (e) => {
          x(FB({ handler: s, reactEvent: e }));
        },
        [x, s],
      ),
      se = (0, B.useCallback)(
        (e) => {
          x(FB({ handler: c, reactEvent: e }));
        },
        [x, c],
      ),
      ce = (0, B.useCallback)(
        (e) => {
          x(FB({ handler: f, reactEvent: e }));
        },
        [x, f],
      ),
      le = (0, B.useCallback)(
        (e) => {
          x(FB({ handler: h, reactEvent: e }));
        },
        [x, h],
      ),
      ue = (0, B.useCallback)(
        (e) => {
          (y && x(RB(e)), x(FB({ handler: m, reactEvent: e })));
        },
        [x, y, m],
      ),
      de = (0, B.useCallback)(
        (e) => {
          x(FB({ handler: p, reactEvent: e }));
        },
        [x, p],
      ),
      fe = fV(v);
    return B.createElement(
      oN.Provider,
      { value: S },
      B.createElement(
        Id.Provider,
        { value: w },
        B.createElement(
          fe,
          {
            width: O ?? g?.width,
            height: k ?? g?.height,
            className: G(`recharts-wrapper`, r),
            style: tV(
              { position: `relative`, cursor: `default`, width: O, height: k },
              g,
            ),
            onClick: ee,
            onContextMenu: ae,
            onDoubleClick: oe,
            onFocus: re,
            onKeyDown: ie,
            onMouseDown: se,
            onMouseEnter: te,
            onMouseLeave: j,
            onMouseMove: ne,
            onMouseUp: ce,
            onTouchEnd: de,
            onTouchMove: ue,
            onTouchStart: le,
            ref: A,
          },
          B.createElement(oV, null),
          n,
        ),
      ),
    );
  }),
  mV = [
    `width`,
    `height`,
    `responsive`,
    `children`,
    `className`,
    `style`,
    `compact`,
    `title`,
    `desc`,
  ];
function hV(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = gV(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (r = 0; r < a.length; r++)
      ((n = a[r]),
        t.indexOf(n) === -1 &&
          {}.propertyIsEnumerable.call(e, n) &&
          (i[n] = e[n]));
  }
  return i;
}
function gV(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
var _V = (0, B.forwardRef)((e, t) => {
  var {
      width: n,
      height: r,
      responsive: i,
      children: a,
      className: o,
      style: s,
      compact: c,
      title: l,
      desc: u,
    } = e,
    d = Sd(hV(e, mV));
  return c
    ? B.createElement(
        B.Fragment,
        null,
        B.createElement(Zy, { width: n, height: r }),
        B.createElement(QB, { otherAttributes: d, title: l, desc: u }, a),
      )
    : B.createElement(
        pV,
        {
          className: o,
          style: s,
          width: n,
          height: r,
          responsive: i,
          onClick: e.onClick,
          onMouseLeave: e.onMouseLeave,
          onMouseEnter: e.onMouseEnter,
          onMouseMove: e.onMouseMove,
          onMouseDown: e.onMouseDown,
          onMouseUp: e.onMouseUp,
          onContextMenu: e.onContextMenu,
          onDoubleClick: e.onDoubleClick,
          onTouchStart: e.onTouchStart,
          onTouchMove: e.onTouchMove,
          onTouchEnd: e.onTouchEnd,
        },
        B.createElement(
          QB,
          { otherAttributes: d, title: l, desc: u, ref: t },
          B.createElement(AR, null, a),
        ),
      );
});
function vV() {
  return (
    (vV = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    vV.apply(null, arguments)
  );
}
var yV = {
    accessibilityLayer: !0,
    layout: `horizontal`,
    stackOffset: `none`,
    barCategoryGap: `10%`,
    barGap: 4,
    margin: { top: 5, right: 5, bottom: 5, left: 5 },
    reverseStackOrder: !1,
    syncMethod: `index`,
    responsive: !1,
  },
  bV = (0, B.forwardRef)(function (e, t) {
    var n = nx(e.categoricalChartProps, yV),
      {
        chartName: r,
        defaultTooltipEventType: i,
        validateTooltipEventTypes: a,
        tooltipPayloadSearcher: o,
        categoricalChartProps: s,
      } = e,
      c = {
        chartName: r,
        defaultTooltipEventType: i,
        validateTooltipEventTypes: a,
        tooltipPayloadSearcher: o,
        eventEmitter: void 0,
      };
    return B.createElement(
      HB,
      { preloadedState: { options: c }, reduxStoreName: s.id ?? r },
      B.createElement(dR, { chartData: s.data }),
      B.createElement(UB, { layout: n.layout, margin: n.margin }),
      B.createElement(WB, {
        accessibilityLayer: n.accessibilityLayer,
        barCategoryGap: n.barCategoryGap,
        maxBarSize: n.maxBarSize,
        stackOffset: n.stackOffset,
        barGap: n.barGap,
        barSize: n.barSize,
        syncId: n.syncId,
        syncMethod: n.syncMethod,
        className: n.className,
      }),
      B.createElement(_V, vV({}, n, { ref: t })),
    );
  }),
  xV = [`axis`, `item`],
  SV = (0, B.forwardRef)((e, t) =>
    B.createElement(bV, {
      chartName: `BarChart`,
      defaultTooltipEventType: `axis`,
      validateTooltipEventTypes: xV,
      tooltipPayloadSearcher: fN,
      categoricalChartProps: e,
      ref: t,
    }),
  ),
  CV = `nK2pFw6yu3o-`,
  wV = `nzXI4r-KhTY-`,
  TV = `iKEtAveWi-8-`,
  EV = `ZXpki9wJyL0-`,
  DV = 5;
function OV({ active: e, payload: t }) {
  if (!e || !t?.length) return null;
  let n = t[0].payload;
  return (0, z.jsx)(`div`, {
    className: EV,
    children: `${L.Localize(`#GamePerformanceStats_FPS`, n.framerate ?? 0)}: ${n.percentage ?? 0}%`,
  });
}
function kV(e) {
  let { histogram: t, className: n, minWidth: r = 400, minHeight: i = 300 } = e,
    a = B.useMemo(() => {
      if (!t) return;
      let e = -1;
      if (
        (t.forEach((t, n) => {
          Math.floor(t) > 0 && (e = n);
        }),
        e < 0)
      )
        return;
      let n = [];
      return (
        t.slice(0, e + 1).forEach((e, t) => {
          n.push({ framerate: t * DV, percentage: Math.round(e) });
        }),
        n.sort((e, t) => e.framerate - t.framerate)
      );
    }, [t]);
  return a?.length
    ? (0, z.jsxs)(`div`, {
        className: P(CV, n),
        children: [
          (0, z.jsx)(`div`, {
            className: wV,
            children: L.Localize(`#GamePerformanceStats_SessionLabel`),
          }),
          (0, z.jsx)(Uy, {
            width: `100%`,
            minWidth: r,
            minHeight: i,
            children: (0, z.jsxs)(SV, {
              accessibilityLayer: !1,
              margin: { top: 35, left: 0, right: 0, bottom: 25 },
              data: a,
              children: [
                (0, z.jsx)(Fz, {
                  stroke: `#888`,
                  strokeWidth: `0.5`,
                  vertical: !1,
                }),
                (0, z.jsx)(Kz, {
                  dataKey: `framerate`,
                  stroke: `white`,
                  label: {
                    value: L.Localize(`#GamePerformanceStats_Framerate`),
                    position: `bottom`,
                    fill: `#A9A9A9`,
                    fontSize: 14,
                  },
                }),
                (0, z.jsx)(rB, {
                  stroke: `white`,
                  domain: [() => 0, (e) => Math.max(e, 100)],
                }),
                (0, z.jsx)(WN, {
                  content: OV,
                  cursor: !1,
                  isAnimationActive: !1,
                }),
                (0, z.jsx)(GL, {
                  fill: `#1a9fff`,
                  activeBar: { fill: `white` },
                  dataKey: `percentage`,
                  name: ``,
                }),
              ],
            }),
          }),
        ],
      })
    : (0, z.jsx)(`div`, {
        className: P(CV, n),
        children: (0, z.jsx)(`div`, {
          className: TV,
          children: L.Localize(
            `#GamePerformanceStats_StillGatheringData_NoDevice`,
          ),
        }),
      });
}
function AV(e) {
  let {
    results: t,
    titleId: n,
    descriptionId: r,
    appName: i,
    buttonProps: a,
    autoFocus: o,
    onOpenBlogPost: s,
    eStartingTab: c = 1,
    bShowTabs: l = !0,
  } = e;
  if (!t) return null;
  let u = () => {
      s
        ? s()
        : t.steam_deck_blog_url &&
          (window.location.href = t.steam_deck_blog_url);
    },
    d = a ?? {},
    f = null,
    p = null;
  if (
    (t.steam_deck_blog_url &&
      ((d.onOptionsActionDescription = L.Localize(
        `#SteamDeckVerified_ViewDeveloperPost`,
      )),
      (d.onOptionsButton = u),
      (f = (0, z.jsx)(LV, {
        blogURL: t.steam_deck_blog_url,
        eHWCompatibiltyDisplay: 1,
      })),
      (p = (0, z.jsx)(LV, {
        blogURL: t.steam_deck_blog_url,
        eHWCompatibiltyDisplay: 2,
      }))),
    !t.resolved_items?.length &&
      !t.machine_resolved_items?.length &&
      !t.frame_resolved_items?.length)
  ) {
    let e = ``,
      a = null,
      s = null,
      l = (0, z.jsx)(qV, { category: t.resolved_category });
    return (
      c == 3
        ? ((e = L.Localize(
            `#SteamMachineCompatibility_Store_CompatSectionHeader_GamepadUI`,
          )),
          (s = (0, z.jsx)(ZV, {
            id: r,
            category: t.machine_resolved_category,
            appName: i,
          })),
          (l = (0, z.jsx)(qV, { category: t.machine_resolved_category })))
        : c == 2
          ? ((e = L.Localize(
              `#SteamOSCompatibility_Store_CompatSectionHeader_GamepadUI`,
            )),
            (s = (0, z.jsx)(XV, {
              id: r,
              category: t.steamos_resolved_category,
              appName: i,
            })),
            (l = (0, z.jsx)(JV, { category: t.steamos_resolved_category })),
            (a = p))
          : c == 4
            ? ((e = L.Localize(
                `#SteamFrameCompatibility_Store_CompatSectionHeader_GamepadUI`,
              )),
              (s = (0, z.jsx)(QV, {
                id: r,
                category: t.frame_resolved_category,
                appName: i,
              })),
              (l = (0, z.jsx)(qV, { category: t.frame_resolved_category })))
            : ((e = L.Localize(
                `#SteamDeckVerified_Store_CompatSectionHeader_GamepadUI`,
              )),
              (s = (0, z.jsx)(YV, {
                category: t.resolved_category,
                appName: i,
              })),
              (a = f)),
      (0, z.jsx)(jV, {
        children: (0, z.jsxs)(sr, {
          autoFocus: o,
          focusableIfEmpty: o,
          noFocusRing: !0,
          className: Bl,
          ...d,
          children: [
            (0, z.jsxs)(`div`, {
              id: n,
              className: Ll,
              children: [
                (0, z.jsx)(`div`, { className: Rl, children: e }),
                (0, z.jsx)(`div`, { className: zl, children: l }),
              ],
            }),
            s,
            a,
            (0, z.jsx)(HV, { appid: t.appid, appName: i }),
          ],
        }),
      })
    );
  }
  let m = Ra(t.resolved_category),
    h = dr(t.steamos_resolved_category),
    g = Ra(t.machine_resolved_category),
    _ = Ra(t.frame_resolved_category || 0);
  if (!l) {
    let t = null;
    switch (c) {
      case 3:
        t = (0, z.jsx)(FV, { ...e });
        break;
      case 2:
      case 5:
        t = (0, z.jsx)(NV, { ...e, deckBlogContent: p });
        break;
      case 4:
        t = (0, z.jsx)(IV, { ...e });
        break;
      default:
        t = (0, z.jsx)(PV, { ...e, deckBlogContent: f });
    }
    return (0, z.jsx)(va, { children: (0, z.jsx)(jV, { children: t }) });
  }
  let v = (e) =>
      window.sessionStorage.setItem(`steamdeckcompatibility`, `?tab=${e.key}`),
    y = [
      {
        name: (0, z.jsxs)(`div`, {
          className: mu,
          children: [
            (0, z.jsx)(ra, { className: vu }),
            (0, z.jsx)(m, { className: hu }),
          ],
        }),
        key: `1`,
        contents: (0, z.jsx)(va, {
          children: (0, z.jsx)(PV, { ...e, deckBlogContent: f }),
        }),
        onClick: v,
      },
      {
        name: (0, z.jsxs)(`div`, {
          className: mu,
          children: [
            (0, z.jsx)(da, { className: gu }),
            (0, z.jsx)(g, { className: hu }),
          ],
        }),
        key: `3`,
        contents: (0, z.jsx)(va, { children: (0, z.jsx)(FV, { ...e }) }),
        onClick: v,
      },
      {
        name: (0, z.jsxs)(`div`, {
          className: mu,
          children: [`steamos`, (0, z.jsx)(h, { className: hu })],
        }),
        key: `2`,
        contents: (0, z.jsx)(va, {
          children: (0, z.jsx)(NV, { ...e, deckBlogContent: p }),
        }),
        onClick: v,
      },
      {
        name: (0, z.jsxs)(`div`, {
          className: mu,
          children: [
            (0, z.jsx)(Fr, { className: _u }),
            (0, z.jsx)(_, { className: hu }),
          ],
        }),
        key: `4`,
        contents: (0, z.jsx)(va, { children: (0, z.jsx)(IV, { ...e }) }),
        onClick: v,
      },
    ];
  return (0, z.jsx)(jV, {
    children: (0, z.jsx)(cd, {
      tabs: y,
      classNameCtn: fu,
      classNameTabContent: du,
      startingTab: c.toString(),
      preferredFocus: !0,
      bDisableRouting: !0,
      focusRingHasBorderRadius: !0,
    }),
  });
}
function jV(e) {
  let [t, n] = B.useState(!1),
    r = B.useRef(null),
    i = B.useCallback(() => {
      let e = r.current;
      e && n(e.scrollHeight > e.clientHeight);
    }, []),
    a = Zt(i);
  return (0, z.jsx)(Gt, {
    ref: r,
    className: Yl,
    children: (0, z.jsx)(sr, {
      ref: a,
      className: Xl,
      focusableIfEmpty: t,
      noFocusRing: !0,
      children: e.children,
    }),
  });
}
function MV(e) {
  let {
      titleId: t,
      title: n,
      autoFocus: r,
      buttonProps: i,
      ratingIcon: a,
      ratingSummary: o,
      deckBlogContent: s,
      children: c,
    } = e,
    l = i ?? {};
  return (0, z.jsxs)(sr, {
    className: Bl,
    ...l,
    children: [
      (0, z.jsxs)(`div`, {
        children: [
          (0, z.jsxs)(`div`, {
            id: t,
            className: Ll,
            children: [
              (0, z.jsx)(`div`, { className: Rl, children: n }),
              (0, z.jsx)(`div`, { className: zl, children: a }),
            ],
          }),
          o,
        ],
      }),
      s,
      (0, z.jsx)(sr, {
        autoFocus: r,
        focusableIfEmpty: r,
        noFocusRing: !0,
        children: c,
      }),
    ],
  });
}
function NV(e) {
  let { titleId: t, descriptionId: n, results: r, appName: i } = e,
    a =
      r.steamos_resolved_items &&
      r.steamos_resolved_items?.findIndex((e) => e.display_type == 1) !== -1,
    o = (0, z.jsx)(XV, {
      id: n,
      category: r.steamos_resolved_category ?? 0,
      appName: i,
    }),
    s = (0, z.jsx)(JV, { category: r.steamos_resolved_category }),
    c = r.steamos_resolved_items && r.steamos_resolved_items?.length > 0;
  return (0, z.jsx)(MV, {
    titleId: t,
    title: L.Localize(
      `#SteamOSCompatibility_Store_CompatSectionHeader_GamepadUI`,
    ),
    ratingIcon: s,
    ratingSummary: o,
    ...e,
    children: (0, z.jsxs)(z.Fragment, {
      children: [
        c && (0, z.jsx)(`div`, { className: `BlWeoXRF0aE-` }),
        r.steamos_resolved_items &&
          r.steamos_resolved_items
            .filter((e) => e.display_type != 1)
            .map((e) =>
              (0, z.jsxs)(
                `div`,
                {
                  className: `-vnBPYbU1nw-`,
                  children: [
                    (0, z.jsx)(zV, { displaytype: e.display_type }),
                    (0, z.jsx)(`span`, { children: L.Localize(e.loc_token) }),
                  ],
                },
                e.loc_token + e.display_type,
              ),
            ),
        a &&
          (0, z.jsx)(`div`, {
            className: `FzBLoJrIYvs-`,
            children: r.steamos_resolved_items
              ?.filter((e) => e.display_type == 1)
              .map((e) =>
                (0, z.jsxs)(
                  `div`,
                  {
                    className: `-vnBPYbU1nw-`,
                    children: [
                      (0, z.jsx)(zV, { displaytype: e.display_type }),
                      (0, z.jsx)(`span`, { children: L.Localize(e.loc_token) }),
                    ],
                  },
                  e.loc_token + e.display_type,
                ),
              ),
          }),
      ],
    }),
  });
}
function PV(e) {
  let { titleId: t, descriptionId: n, results: r, appName: i } = e,
    a = r.resolved_items?.findIndex((e) => e.display_type == 1) !== -1,
    o = (0, z.jsx)(YV, { id: n, category: r.resolved_category, appName: i }),
    s = (0, z.jsx)(qV, { category: r.resolved_category }),
    c = r.resolved_items && r.resolved_items?.length > 0;
  return (0, z.jsx)(MV, {
    titleId: t,
    title: L.Localize(`#SteamDeckVerified_Store_CompatSectionHeader_GamepadUI`),
    ratingIcon: s,
    ratingSummary: o,
    ...e,
    children: (0, z.jsxs)(z.Fragment, {
      children: [
        c && (0, z.jsx)(`div`, { className: `BlWeoXRF0aE-` }),
        r.resolved_items &&
          r.resolved_items
            .filter((e) => e.display_type !== 1)
            .map((e) =>
              (0, z.jsxs)(
                `div`,
                {
                  className: `-vnBPYbU1nw-`,
                  children: [
                    (0, z.jsx)(RV, { displaytype: e.display_type }),
                    (0, z.jsx)(`span`, {
                      children:
                        e.loc_token.charAt(0) == `#`
                          ? L.Localize(e.loc_token)
                          : L.Localize(`#` + e.loc_token),
                    }),
                  ],
                },
                e.loc_token + e.display_type,
              ),
            ),
        a &&
          r.resolved_items &&
          (0, z.jsx)(`div`, {
            className: `FzBLoJrIYvs-`,
            children: r.resolved_items
              .filter((e) => e.display_type == 1)
              .map((e) =>
                (0, z.jsx)(
                  `div`,
                  {
                    className: `_00kSG69QbjI-`,
                    children: (0, z.jsx)(`span`, {
                      children: L.Localize(e.loc_token),
                    }),
                  },
                  e.loc_token + e.display_type,
                ),
              ),
          }),
        (0, z.jsx)(HV, { appid: r.appid, appName: i }),
      ],
    }),
  });
}
function FV(e) {
  let { titleId: t, descriptionId: n, results: r, appName: i } = e,
    a = r.machine_resolved_items?.findIndex((e) => e.display_type == 1) !== -1,
    o = (0, z.jsx)(ZV, {
      id: n,
      category: r.machine_resolved_category,
      appName: i,
    }),
    s = (0, z.jsx)(qV, { category: r.machine_resolved_category }),
    c = r.machine_resolved_items && r.machine_resolved_items?.length > 0;
  return (0, z.jsx)(MV, {
    titleId: t,
    title: L.Localize(
      `#SteamMachineCompatibility_Store_CompatSectionHeader_GamepadUI`,
    ),
    ratingIcon: s,
    ratingSummary: o,
    ...e,
    children: (0, z.jsxs)(z.Fragment, {
      children: [
        c && (0, z.jsx)(`div`, { className: `BlWeoXRF0aE-` }),
        r.machine_resolved_items &&
          r.machine_resolved_items
            .filter((e) => e.display_type !== 1)
            .map((e) =>
              (0, z.jsxs)(
                `div`,
                {
                  className: `-vnBPYbU1nw-`,
                  children: [
                    (0, z.jsx)(RV, { displaytype: e.display_type }),
                    (0, z.jsx)(`span`, { children: L.Localize(e.loc_token) }),
                  ],
                },
                e.loc_token + e.display_type,
              ),
            ),
        a &&
          r.machine_resolved_items &&
          (0, z.jsx)(`div`, {
            className: `FzBLoJrIYvs-`,
            children: r.machine_resolved_items
              .filter((e) => e.display_type == 1)
              .map((e) =>
                (0, z.jsx)(
                  `div`,
                  {
                    className: `_00kSG69QbjI-`,
                    children: (0, z.jsx)(`span`, {
                      children: L.Localize(e.loc_token),
                    }),
                  },
                  e.loc_token + e.display_type,
                ),
              ),
          }),
      ],
    }),
  });
}
function IV(e) {
  let { titleId: t, descriptionId: n, results: r, appName: i } = e,
    a = r.frame_resolved_items?.findIndex((e) => e.display_type == 1) !== -1,
    o = (0, z.jsx)(QV, {
      id: n,
      category: r.frame_resolved_category ?? 0,
      appName: i,
    }),
    s = (0, z.jsx)(qV, { category: r.frame_resolved_category ?? 0 }),
    c = r.frame_resolved_items && r.frame_resolved_items?.length > 0;
  return (0, z.jsx)(MV, {
    titleId: t,
    title: L.Localize(
      `#SteamFrameCompatibility_Store_CompatSectionHeader_GamepadUI`,
    ),
    ratingIcon: s,
    ratingSummary: o,
    ...e,
    children: (0, z.jsxs)(z.Fragment, {
      children: [
        c && (0, z.jsx)(`div`, { className: `BlWeoXRF0aE-` }),
        r.frame_resolved_items &&
          r.frame_resolved_items
            .filter((e) => e.display_type !== 1)
            .map((e) =>
              (0, z.jsxs)(
                `div`,
                {
                  className: `-vnBPYbU1nw-`,
                  children: [
                    (0, z.jsx)(RV, { displaytype: e.display_type }),
                    (0, z.jsx)(`span`, { children: L.Localize(e.loc_token) }),
                  ],
                },
                e.loc_token + e.display_type,
              ),
            ),
        a &&
          r.frame_resolved_items &&
          (0, z.jsx)(`div`, {
            className: `FzBLoJrIYvs-`,
            children: r.frame_resolved_items
              .filter((e) => e.display_type == 1)
              .map((e) =>
                (0, z.jsx)(
                  `div`,
                  {
                    className: `_00kSG69QbjI-`,
                    children: (0, z.jsx)(`span`, {
                      children: L.Localize(e.loc_token),
                    }),
                  },
                  e.loc_token + e.display_type,
                ),
              ),
          }),
      ],
    }),
  });
}
function LV(e) {
  let { blogURL: t, eHWCompatibiltyDisplay: n } = e,
    r = za();
  if (!t) return null;
  if (r) {
    let e =
      n == 2
        ? L.Localize(`#SteamOS_DescriptionHeader_DeveloperBlog`)
        : L.Localize(`#SteamDeckVerified_DescriptionHeader_DeveloperBlog`);
    return (0, z.jsxs)(`div`, {
      className: Ql,
      children: [
        e,
        (0, z.jsx)(`div`, {
          className: ou,
          children: (0, z.jsx)(ku, { button: H.Y, type: Tu.Knockout }),
        }),
      ],
    });
  }
  let i =
    n == 2
      ? L.Localize(`#SteamOS_DescriptionHeader_DeveloperBlog_Desktop`)
      : L.Localize(
          `#SteamDeckVerified_DescriptionHeader_DeveloperBlog_Desktop`,
        );
  return (0, z.jsxs)(`div`, {
    className: Ql,
    children: [
      i,
      (0, z.jsx)(`a`, {
        href: t,
        className: Nl,
        children: L.Localize(`#SteamDeckVerified_ViewDeveloperPost`),
      }),
    ],
  });
}
function RV(e) {
  let { displaytype: t } = e;
  switch (t) {
    case 4:
      return (0, z.jsx)(ui, { className: au });
    case 3:
      return (0, z.jsx)(xr, { className: au });
    case 2:
      return (0, z.jsx)(ki, { className: au });
    case 0:
      return (0, z.jsx)(Ar, { className: au });
    case 1:
      return null;
  }
}
function zV(e) {
  let { displaytype: t } = e;
  switch (t) {
    case 3:
      return (0, z.jsx)(cr, { className: au });
    case 1:
      return (0, z.jsx)(Pa, { className: au });
    default:
      return null;
  }
}
function BV(e) {
  let { histogram: t, deviceName: n, nFrameLimit: r, appName: i } = e,
    a = i
      ? L.Localize(`#GamePerformanceStats_FrameRateDistribution`, i, n)
      : L.Localize(`#GamePerformanceStats_FrameRateDistribution_ThisGame`, n);
  return (0, z.jsxs)(`div`, {
    className: Kl,
    children: [
      (0, z.jsxs)(`div`, {
        children: [
          (0, z.jsx)(`div`, {
            className: ql,
            children: L.Localize(`#GamePerformanceStats_MoreInfoTitle`),
          }),
          (0, z.jsx)(`div`, { children: a }),
        ],
      }),
      (0, z.jsx)(kV, { histogram: t, minWidth: 200, minHeight: 200 }),
      (0, z.jsx)(`div`, {
        className: ql,
        children: L.Localize(`#GamePerformanceStats_MoreDetailsTitle`),
      }),
      (0, z.jsxs)(`div`, {
        className: Jl,
        children: [
          (0, z.jsx)(`div`, {
            children: L.Localize(
              `#GamePerformanceStats_MoreDetails_Filtering`,
              n,
              r,
            ),
          }),
          (0, z.jsx)(`div`, {
            children: L.Localize(
              `#GamePerformanceStats_MoreDetails_VSync`,
              r / 2,
              r,
            ),
          }),
        ],
      }),
    ],
  });
}
var VV = [4, 3];
function HV(e) {
  let { appid: t, appName: n } = e,
    r = md(t),
    { data: i } = hd(void 0, !!r),
    [a, o] = B.useState(!1),
    [s, c] = B.useState(void 0),
    l = B.useRef(null),
    u = (0, B.useMemo)(() => {
      let e = new Map();
      for (let t of VV) {
        let n = r?.frame_rates?.find((e) => e.clusterid == `` + t);
        if (n) {
          let r = n.mean_frame_rate ?? 0;
          e.set(t, {
            average: r > 0 ? r.toFixed(0) : void 0,
            histogram: n.frame_rate_histogram,
            lastUpdated: n.last_updated,
          });
        }
      }
      return e;
    }, [r]),
    d = (0, B.useMemo)(() => {
      let e = !!u.get(3)?.average,
        t = !!u.get(4)?.average;
      return e &&
        ((i?.has_steam_deck_neptune && !i?.has_steam_deck_galileo) || !t)
        ? 3
        : 4;
    }, [u, i]),
    f = B.useMemo(
      () =>
        new Map([
          [3, L.Localize(`#GamePerformanceStats_SteamDeckLCD`)],
          [4, L.Localize(`#GamePerformanceStats_SteamDeckOLED`)],
        ]),
      [],
    );
  if (!r) return null;
  if (!Array.from(u.values()).some((e) => !!e.average))
    return (0, z.jsxs)(`div`, {
      className: Vl,
      children: [
        (0, z.jsx)(`div`, { className: iu }),
        (0, z.jsx)(`div`, {
          className: Hl,
          children: L.Localize(
            `#GamePerformanceStats_StillGatheringData_NoDevice`,
          ),
        }),
      ],
    });
  let p = VV.map((e) => ({
      name: (0, z.jsx)(`div`, { className: mu, children: f.get(e) }),
      key: e.toString(),
      contents: (0, z.jsx)(va, {
        children: (0, z.jsx)(BV, {
          histogram: u.get(e)?.histogram,
          deviceName: f.get(e) ?? ``,
          nFrameLimit: e == 3 ? 60 : 90,
          appName: n,
        }),
      }),
      onClick: () => c(e),
    })),
    m = s ?? d,
    h = f.get(m) ?? ``,
    g = u.get(m)?.average,
    _ = u.get(m)?.lastUpdated ?? 0,
    v;
  if (g) {
    let e = (0, z.jsx)(`span`, {
      className: Wl,
      children: L.Localize(`#GameFrameRate_FPS`, g),
    });
    v = L.LocalizeReact(`#GameFrameRate_Description_ThisGame`, h, e);
  } else
    v = n
      ? L.Localize(`#GamePerformanceStats_StillGatheringData`, n, h)
      : L.Localize(`#GamePerformanceStats_StillGatheringData_ThisGame`, h);
  let y = !!g && !a;
  return (0, z.jsxs)(`div`, {
    className: Vl,
    onTransitionEnd: (e) => {
      e.propertyName == `height` &&
        l.current?.scrollIntoView({ behavior: `smooth`, block: `nearest` });
    },
    children: [
      (0, z.jsx)(`div`, { className: iu }),
      (0, z.jsxs)(sr, {
        className: Hl,
        onActivate: y ? () => o(!a) : void 0,
        focusable: y,
        children: [
          (0, z.jsxs)(`div`, {
            className: Ul,
            children: [
              v,
              y &&
                (0, z.jsx)(La, {
                  className: `heKA7rr02xo-`,
                  direction: a ? `up` : `down`,
                }),
            ],
          }),
          !!g &&
            _ > 0 &&
            (0, z.jsx)(`div`, {
              className: `HKN5tcQd-XE-`,
              children: L.Localize(`#GameFrameRate_LastUpdated`, Fn(_)),
            }),
        ],
      }),
      (0, z.jsx)(fi, {
        visible: a,
        children: (0, z.jsx)(`div`, {
          ref: l,
          className: Gl,
          children: (0, z.jsx)(cd, {
            tabs: p,
            classNameCtn: pu,
            startingTab: m.toString(),
            controlledTab: m.toString(),
            preferredFocus: !0,
            bDisableRouting: !0,
            focusRingHasBorderRadius: !0,
          }),
        }),
      }),
    ],
  });
}
function UV(e) {
  let { id: t, compatibility: n, onShowDialog: r } = e,
    { data: i } = li(t),
    { data: a } = ja(t),
    [o, s, c] = na();
  if (!i || !a || i.item_type !== 0) return null;
  let l = null,
    u = null;
  if (n == 4) {
    let e = a.steam_frame_compat_category || 0;
    ((l = (0, z.jsx)(xn, { category: e })),
      (u = L.Localize(
        `#SteamFrameCompatibility_Store_CompatSectionHeader_GamepadUI`,
      )));
  } else if (n == 3) {
    let e = a.steam_machine_compat_category || 0;
    ((l = (0, z.jsx)(wn, { category: e })),
      (u = L.Localize(
        `#SteamMachineCompatibility_Store_CompatSectionHeader_GamepadUI`,
      )));
  } else {
    let e = a.steam_deck_compat_category || 0;
    ((l = (0, z.jsx)(Ea, { category: e })),
      (u = L.Localize(`#SteamDeckVerified_Store_CompatSectionHeader_Desktop`)));
  }
  return (0, z.jsxs)(`div`, {
    className: P(Fl, `LearnMoreCtn`),
    children: [
      l,
      (0, z.jsx)(un, {
        onClick: (e) => {
          (e.preventDefault(), (r ?? s)());
        },
        children: (0, z.jsx)(`span`, { className: Il, children: u }),
      }),
      !r &&
        (0, z.jsx)(WV, {
          nAppID: i.appid,
          appName: i.name,
          active: o,
          startingTab: n,
          closeModal: c,
        }),
    ],
  });
}
function WV(e) {
  let { nAppID: t, active: n, appName: r, startingTab: i, closeModal: a } = e;
  return (0, z.jsx)(Qt, {
    active: n,
    children: (0, z.jsx)(KV, {
      nAppID: t,
      appName: r,
      startingTab: i,
      closeModal: a,
    }),
  });
}
function GV(e) {
  let { url: t, containerClass: n, bIncludeIcon: r, onOpenBlogPost: i } = e;
  return (0, z.jsxs)(un, {
    className: n,
    onClick: () => {
      i ? i() : t && (window.location.href = t);
    },
    children: [
      r && (0, z.jsx)(`div`, { className: `PJ-pfpmq-JI-` }),
      (0, z.jsx)(`div`, {
        className: r ? uu : lu,
        children: L.Localize(
          `#SteamDeckVerified_Store_CompatSection_DeveloperComments`,
        ),
      }),
    ],
  });
}
function KV(e) {
  let { nAppID: t, appName: n, startingTab: r, closeModal: i } = e,
    a = Tl(t),
    o = B.useId();
  return (0, z.jsx)(hn, {
    "aria-labelledby": o,
    modalClassName: `DeckVerifiedModalDialog`,
    closeModal: i,
    onCancel: i,
    children: (0, z.jsx)(Da, {
      children: (0, z.jsx)(sr, {
        focusable: !1,
        "flow-children": `column`,
        className: Zl,
        children: a
          ? (0, z.jsx)(AV, {
              titleId: o,
              appName: n,
              results: a,
              eStartingTab: r,
            })
          : (0, z.jsx)(Te, {
              size: `medium`,
              position: `center`,
              string: L.Localize(`#Loading`),
            }),
      }),
    }),
  });
}
function qV(e) {
  let { category: t } = e;
  switch (t) {
    case 3:
      return (0, z.jsx)(ui, { className: Pl, role: `presentation` });
    case 2:
      return (0, z.jsx)(xr, { className: Pl, role: `presentation` });
    case 1:
      return (0, z.jsx)(ki, { className: Pl, role: `presentation` });
    default:
      return (0, z.jsx)(Ar, { className: Pl, role: `presentation` });
  }
}
function JV(e) {
  let { category: t } = e;
  switch (t) {
    case 2:
      return (0, z.jsx)(cr, { className: Pl, role: `presentation` });
    case 1:
      return (0, z.jsx)(ki, { className: Pl, role: `presentation` });
    default:
      return (0, z.jsx)(Ar, { className: Pl, role: `presentation` });
  }
}
function YV(e) {
  let { id: t, category: n, appName: r, descriptionToken: i } = e;
  if (n == 0)
    return (0, z.jsx)(`div`, {
      id: t,
      className: Ql,
      children: r
        ? L.LocalizeReact(
            `#SteamDeckVerified_DescriptionHeader_Unknown_WithAppName`,
            (0, z.jsx)(`b`, { children: _r(r) }),
          )
        : L.Localize(`#SteamDeckVerified_DescriptionHeader_Unknown`),
    });
  let a = ``,
    o = null;
  switch (n) {
    case 3:
      ((a = `#SteamDeckVerified_DescriptionHeader_Verified`), (o = $l));
      break;
    case 2:
      ((a = `#SteamDeckVerified_DescriptionHeader_Playable`), (o = eu));
      break;
    case 1:
      ((a = `#SteamDeckVerified_DescriptionHeader_Unsupported`), (o = tu));
  }
  let s = (0, z.jsx)(`span`, { className: o, children: L.Localize($V(n)) }),
    c = (0, z.jsx)(`span`, { className: Ql, children: L.Localize(i || a) }),
    l = r
      ? L.LocalizeReact(
          `#SteamDeckVerified_DescriptionHeader_WithAppName`,
          (0, z.jsx)(`b`, { children: _r(r) }),
          s,
          c,
        )
      : L.LocalizeReact(`#SteamDeckVerified_DescriptionHeader`, s, c);
  return (0, z.jsx)(`div`, { id: t, className: Ql, children: l });
}
function XV(e) {
  let { id: t, category: n, appName: r, descriptionToken: i } = e;
  if (n == 0)
    return (0, z.jsx)(`div`, {
      className: Ql,
      children: r
        ? L.LocalizeReact(
            `#SteamOSCompatibility_DescriptionHeader_Unknown_WithAppName`,
            (0, z.jsx)(`b`, { children: _r(r) }),
          )
        : L.Localize(`#SteamOSCompatibility_DescriptionHeader_Unknown`),
    });
  let a = ``,
    o = null;
  switch (n) {
    case 2:
      ((a = `#SteamOSCompatibility_DescriptionHeader_Compatible`), (o = nu));
      break;
    case 1:
      ((a = `#SteamOSCompatibility_DescriptionHeader_Unsupported`), (o = tu));
  }
  let s = (0, z.jsx)(`span`, { className: o, children: L.Localize(eH(n)) }),
    c = (0, z.jsx)(`span`, { className: Ql, children: L.Localize(i || a) }),
    l = r
      ? L.LocalizeReact(
          `#SteamOSCompatibility_DescriptionHeader_WithAppName`,
          (0, z.jsx)(`b`, { children: _r(r) }),
          s,
          c,
        )
      : L.LocalizeReact(`#SteamOSCompatibility_DescriptionHeader`, s, c);
  return (0, z.jsx)(`div`, { id: t, className: Ql, children: l });
}
function ZV(e) {
  let { id: t, category: n, appName: r, descriptionToken: i } = e;
  if (n == 0)
    return (0, z.jsx)(`div`, {
      className: Ql,
      children: r
        ? L.LocalizeReact(
            `#SteamMachineVerified_DescriptionHeader_Unknown_WithAppName`,
            (0, z.jsx)(`b`, { children: _r(r) }),
          )
        : L.Localize(`#SteamMachineVerified_DescriptionHeader_Unknown`),
    });
  let a = ``,
    o = null;
  switch (n) {
    case 3:
      ((a = `#SteamMachineVerified_DescriptionHeader_Verified`), (o = $l));
      break;
    case 2:
      ((a = `#SteamMachineVerified_DescriptionHeader_Playable`), (o = eu));
      break;
    case 1:
      ((a = `#SteamMachineVerified_DescriptionHeader_Unsupported`), (o = tu));
  }
  let s = (0, z.jsx)(`span`, { className: o, children: L.Localize($V(n)) }),
    c = (0, z.jsx)(`span`, { className: Ql, children: L.Localize(i || a) }),
    l = r
      ? L.LocalizeReact(
          `#SteamMachineVerified_DescriptionHeader_WithAppName`,
          (0, z.jsx)(`b`, { children: _r(r) }),
          s,
          c,
        )
      : L.LocalizeReact(`#SteamMachineVerified_DescriptionHeader`, s, c);
  return (0, z.jsx)(`div`, { id: t, className: Ql, children: l });
}
function QV(e) {
  let { id: t, category: n, appName: r, descriptionToken: i } = e;
  if (n == 0)
    return (0, z.jsx)(`div`, {
      className: Ql,
      children: r
        ? L.LocalizeReact(
            `#SteamFrameVerified_DescriptionHeader_Unknown_WithAppName`,
            (0, z.jsx)(`b`, { children: _r(r) }),
          )
        : L.Localize(`#SteamFrameVerified_DescriptionHeader_Unknown`),
    });
  let a = ``,
    o = null;
  switch (n) {
    case 3:
      ((a = `#SteamFrameVerified_DescriptionHeader_Verified`), (o = $l));
      break;
    case 2:
      ((a = `#SteamFrameVerified_DescriptionHeader_Playable`), (o = eu));
      break;
    case 1:
      ((a = `#SteamFrameVerified_DescriptionHeader_Unsupported`), (o = tu));
  }
  let s = (0, z.jsx)(`span`, { className: o, children: L.Localize($V(n)) }),
    c = (0, z.jsx)(`span`, { className: Ql, children: L.Localize(i || a) }),
    l = r
      ? L.LocalizeReact(
          `#SteamFrameVerified_DescriptionHeader_WithAppName`,
          (0, z.jsx)(`b`, { children: _r(r) }),
          s,
          c,
        )
      : L.LocalizeReact(`#SteamFrameVerified_DescriptionHeader`, s, c);
  return (0, z.jsx)(`div`, { id: t, className: Ql, children: l });
}
function $V(e) {
  switch (e) {
    case 3:
      return `#SteamDeckVerified_Category_Verified`;
    case 2:
      return `#SteamDeckVerified_Category_Playable`;
    case 1:
      return `#SteamDeckVerified_Category_Unsupported`;
    default:
      return `#SteamDeckVerified_Category_Unknown`;
  }
}
function eH(e) {
  switch (e) {
    case 2:
      return `#SteamOSCompatibility_Category_Compatible`;
    case 1:
      return `#SteamOSCompatibility_Category_Unsupported`;
    default:
      return `#SteamOSCompatibility_Category_Unknown`;
  }
}
function tH(e) {
  let { id: t } = e,
    { data: n } = Sn(t);
  return n
    ? (0, z.jsx)(`div`, {
        className: cl,
        children: (0, z.jsx)(`div`, {
          className: ll,
          children: n
            .slice(0, 10)
            .filter((e) => e.tagid)
            .map((e) =>
              (0, z.jsx)(
                IX,
                { tagid: e.tagid, className: ul },
                `tag_` + e.tagid,
              ),
            ),
        }),
      })
    : null;
}
function nH(e) {
  let {
      id: t,
      displayID: n,
      name: r,
      strStoreUrl: i,
      elElementToAppend: a,
      bShowDemoButton: o,
      bHideBottomHalf: s,
      bHidePrice: c,
      bShowDeckCompatibilityDialog: l,
      eHardwareCompatibilityDisplay: u,
      onShowDeckCompatibilityDialog: d,
      bUseSubscriptionLayout: f,
      nCreatorAccountID: p,
      bPreventNavigation: m,
      bShowDescription: h,
    } = e,
    g = LK(),
    _ =
      d &&
      (() => {
        (g?.(), d());
      }),
    [v, y] = (0, B.useState)(!1),
    [b, x] = (0, B.useState)(``),
    S = (e) => x(`translateY( -${e?.clientHeight || 0}px )`),
    { data: C } = li(t),
    { data: w } = qr(n),
    T = !f && !o && !a,
    E = C && C.item_type == 0,
    [D, O] = ie(l, u);
  return (0, z.jsxs)(`div`, {
    className: rl,
    style: { transform: s && v ? b : `` },
    onMouseEnter: () => y(!0),
    onFocus: () => y(!0),
    onMouseLeave: () => y(!1),
    onBlur: () => y(!1),
    children: [
      (0, z.jsxs)(`a`, {
        href: i,
        className: Qc,
        onClick: (e) => {
          m && e.preventDefault();
        },
        "aria-disabled": m,
        children: [
          w &&
            (0, z.jsx)(`div`, {
              className: `JsLUT-ZChQQ-`,
              children: (0, z.jsx)(`div`, {
                className: P(`-G728TP4qEc-`, `AWrycDVaY80-`),
                children: (0, z.jsx)(`img`, {
                  loading: `lazy`,
                  src: Er(w, `header`),
                  alt: C?.name,
                }),
              }),
            }),
          !c &&
            !f &&
            (0, z.jsx)(`div`, {
              className: `Er5Gw2jrA3A-`,
              children: (0, z.jsx)(xH, { id: t, onlyOneDiscountPct: !0 }),
            }),
        ],
      }),
      (0, z.jsx)(`div`, {
        className: il,
        ref: S,
        children: (0, z.jsxs)(`div`, {
          className: ol,
          children: [
            (0, z.jsx)(`a`, {
              href: i,
              onClick: (e) => {
                m && e.preventDefault();
              },
              "aria-disabled": m,
              children: (0, z.jsx)(`div`, {
                className: sl,
                children: C?.name || r,
              }),
            }),
            h && (0, z.jsx)(iH, { id: t }),
            (0, z.jsx)(tH, { id: t }),
            !D && (0, z.jsx)(xl, { id: t }),
            !(D || !T) &&
              (0, z.jsxs)(`div`, {
                className: `N6R56w3oY8s-`,
                children: [
                  (0, z.jsx)(mH, { id: t, strClassName: `aRGldfNGEPM-` }),
                  (0, z.jsx)(rH, { id: t }),
                ],
              }),
            o && (0, z.jsx)(uU, { id: t, className: `mVkwv5PYwMg-` }),
            !!(D && E) &&
              (0, z.jsx)(UV, { id: t, compatibility: O, onShowDialog: _ }),
            !!a && a,
            f &&
              E &&
              t &&
              `appid` in t &&
              t.appid &&
              (0, z.jsx)(RH, { appid: t.appid, bIsMuted: !1 }),
            p && (0, z.jsx)(mK, { nCreatorAccountID: p }),
          ],
        }),
      }),
    ],
  });
}
function rH(e) {
  let { id: t } = e,
    { data: n } = Br(t);
  if (!n) return null;
  let r = kc(n);
  return (0, z.jsx)(`div`, { className: dl, children: r });
}
function iH(e) {
  let { id: t } = e,
    { data: n } = Ei(t);
  return n
    ? (0, z.jsx)(`div`, { className: al, children: n?.short_description })
    : null;
}
function aH(e) {
  let {
      id: t,
      displayID: n,
      strStoreUrl: r,
      bHideBottomHalf: i,
      bShowDeckCompatibilityDialog: a,
      eHardwareCompatibilityDisplay: o,
      bShowWishlistButton: s = !0,
      bShowIgnoreButton: c = !1,
    } = e,
    { data: l } = nt(t),
    { data: u } = ha(t),
    d = l === void 0 && u === void 0,
    [f] = ie(!!a, o);
  return (0, z.jsxs)(`div`, {
    className: P(qc, d && `dNo27dzDPfI-`, Ps, i && `djLCJl8FKv8-`),
    children: [
      (0, z.jsxs)(`a`, {
        href: r,
        className: Jc,
        children: [
          !(!s || f) && (0, z.jsx)(Cl, { id: n, snr: e.strSNR }),
          !(!c || f) && (0, z.jsx)(AG, { id: n, snr: e.strSNR }),
          t && (0, z.jsx)(TK, { id: t }),
        ],
      }),
      (0, z.jsx)(nH, { ...e }),
    ],
  });
}
function oH(e) {
  let {
      id: t,
      name: n,
      bPreventNavigation: r,
      elElementToAppend: i,
      bShowDemoButton: a,
      bPreferDemoStorePage: o,
      bHidePrice: s,
      bUseSubscriptionLayout: c,
      strExtraParams: l,
      children: u,
      nCreatorAccountID: d,
      nWidthMultiplier: f,
      bShowDeckCompatibilityDialog: p,
      eHardwareCompatibilityDisplay: m,
      bShowWishlistButton: h = !0,
      bShowIgnoreButton: g = !1,
      bShowDescription: _ = !1,
      strChildLinkURL: v,
      ...y
    } = e,
    { data: b } = li(t),
    x = za(),
    [S, C, w] = na(),
    { strStoreURL: T, snr: E } = WH(b, o);
  if ((!b && !n) || x) return (0, z.jsx)(z.Fragment, { children: u });
  let D = t;
  b &&
    b.item_type == 1 &&
    b.included_appids?.length == 1 &&
    (D = { appid: b.included_appids[0] });
  let O = VK() == `hiding`,
    k;
  r || (k = v ?? (b ? T : void 0));
  let [, A] = ie(p, m),
    ee;
  A != 0 && b?.appid && b?.item_type == 0 && (ee = b.appid);
  let te = (0, z.jsx)(aH, {
      id: t,
      displayID: D,
      name: n,
      bPreventNavigation: r,
      strStoreUrl: k,
      elElementToAppend: i,
      bShowDemoButton: a,
      bShowDeckCompatibilityDialog: p,
      eHardwareCompatibilityDisplay: m,
      bHideBottomHalf: O,
      bHidePrice: s,
      bUseSubscriptionLayout: c,
      strSNR: E,
      nCreatorAccountID: d,
      bShowWishlistButton: h,
      bShowIgnoreButton: g,
      bShowDescription: _,
      onShowDeckCompatibilityDialog: ee ? C : void 0,
    }),
    j = k && !v ? (0, z.jsx)(`a`, { href: k, children: u }) : u;
  return (0, z.jsxs)(z.Fragment, {
    children: [
      (0, z.jsx)(RK, {
        hoverContent: te,
        nWidthMultiplier: f,
        ...y,
        children: j,
      }),
      ee &&
        (0, z.jsx)(WV, {
          nAppID: ee,
          appName: b?.name || n,
          startingTab: A,
          active: S,
          closeModal: w,
        }),
    ],
  });
}
function sH(e) {
  return (0, B.useMemo)(() => uH(e), [e?.id, e?.type]);
}
function cH(e, t) {
  return (0, B.useMemo)(() => pH(e, t), [e, t]);
}
function lH(e, t) {
  return (0, B.useMemo)(() => fH(e, t), [e, t]);
}
function uH(e) {
  if (e && e.id) {
    if (!e.type) return { appid: e.id };
    switch (e.type) {
      case `sub`:
        return { packageid: e.id };
      case `bundle`:
        return { bundleid: e.id };
      default:
        return { appid: e.id };
    }
  }
}
function dH(e) {
  if (`appid` in e) return { id: e.appid, type: `game` };
  if (`packageid` in e) return { id: e.packageid, type: `sub` };
  if (`bundleid` in e) return { id: e.bundleid, type: `bundle` };
}
function fH(e, t) {
  switch (t) {
    case `sub`:
      return { packageid: e };
    case `bundle`:
      return { bundleid: e };
    default:
      return { appid: e };
  }
}
function pH(e, t) {
  switch (t) {
    case `sub`:
      return { packageid: e };
    case `bundle`:
      return { bundleid: e };
    default:
      return { appid: e };
  }
}
function mH(e) {
  let { id: t, strClassName: n, bMinimizePlatforms: r, bHideWindows: i } = e,
    { data: a } = ja(t);
  if (!a) return null;
  if (r) {
    let e = i
      ? null
      : a?.windows &&
        (0, z.jsx)(`span`, {
          title: L.Localize(`#Platform_Windows`),
          children: (0, z.jsx)(In, {
            "aria-label": L.Localize(`#Platform_Windows`),
          }),
        });
    return (
      F.PLATFORM === `linux` && a?.steamos_linux
        ? (e = (0, z.jsx)(`span`, {
            title: L.Localize(`#Platform_Linux`),
            children: (0, z.jsx)(Zn, {
              "aria-label": L.Localize(`#Platform_Linux`),
            }),
          }))
        : F.PLATFORM === `macos` && a?.mac
          ? (e = (0, z.jsx)(`span`, {
              title: L.Localize(`#Platform_Mac`),
              children: (0, z.jsx)(oa, {
                "aria-label": L.Localize(`#Platform_Mac`),
              }),
            }))
          : a.vr_support?.vrhmd &&
            (e = (0, z.jsx)(`span`, {
              title: L.Localize(`#Platform_VR`),
              children: (0, z.jsx)(_n, {
                "aria-label": L.Localize(`#Platform_VR`),
              }),
            })),
      e ? (0, z.jsx)(`span`, { className: P(Uo, n), children: e }) : null
    );
  }
  return (0, z.jsxs)(`span`, {
    className: P(Uo, n),
    children: [
      !i &&
        a.windows &&
        (0, z.jsx)(`span`, {
          title: L.Localize(`#Platform_Windows`),
          children: (0, z.jsx)(In, {
            "aria-label": L.Localize(`#Platform_Windows`),
          }),
        }),
      a.mac &&
        (0, z.jsx)(`span`, {
          title: L.Localize(`#Platform_Mac`),
          children: (0, z.jsx)(oa, {
            "aria-label": L.Localize(`#Platform_Mac`),
          }),
        }),
      a.steamos_linux &&
        (0, z.jsx)(`span`, {
          title: L.Localize(`#Platform_Linux`),
          children: (0, z.jsx)(Zn, {
            "aria-label": L.Localize(`#Platform_Linux`),
          }),
        }),
      a.vr_support?.vrhmd &&
        (0, z.jsx)(`span`, {
          title: L.Localize(`#Platform_VR`),
          children: (0, z.jsx)(_n, {
            "aria-label": L.Localize(`#Platform_VR`),
          }),
        }),
    ],
  });
}
function hH(e) {
  switch (e?.toUpperCase()) {
    case `AE`:
      return 32;
    case `AU`:
      return 21;
    case `BR`:
      return 7;
    case `CA`:
      return 20;
    case `CH`:
    case `LI`:
      return 4;
    case `CL`:
      return 25;
    case `CN`:
    case `XC`:
      return 23;
    case `CO`:
      return 27;
    case `CR`:
      return 40;
    case `AD`:
    case `AL`:
    case `AT`:
    case `AX`:
    case `BA`:
    case `BE`:
    case `BG`:
    case `CY`:
    case `CZ`:
    case `DE`:
    case `DK`:
    case `EE`:
    case `ES`:
    case `FI`:
    case `FO`:
    case `FR`:
    case `GF`:
    case `GI`:
    case `GP`:
    case `GR`:
    case `HR`:
    case `HU`:
    case `IE`:
    case `IT`:
    case `LT`:
    case `LU`:
    case `LV`:
    case `MC`:
    case `ME`:
    case `MK`:
    case `MQ`:
    case `MT`:
    case `NC`:
    case `NL`:
    case `PF`:
    case `PT`:
    case `RE`:
    case `RO`:
    case `RS`:
    case `SE`:
    case `SI`:
    case `SJ`:
    case `SK`:
    case `SM`:
    case `VA`:
      return 3;
    case `GB`:
    case `GG`:
    case `GS`:
    case `IM`:
    case `JE`:
      return 2;
    case `HK`:
      return 29;
    case `ID`:
      return 10;
    case `IL`:
      return 35;
    case `IN`:
      return 24;
    case `JP`:
      return 8;
    case `KR`:
      return 16;
    case `KW`:
      return 38;
    case `KZ`:
      return 37;
    case `MX`:
      return 19;
    case `MY`:
      return 11;
    case `NO`:
      return 9;
    case `NZ`:
      return 22;
    case `PE`:
      return 26;
    case `PH`:
      return 12;
    case `PL`:
      return 6;
    case `QA`:
      return 39;
    case `RU`:
      return 5;
    case `SA`:
      return 31;
    case `SG`:
      return 13;
    case `TH`:
      return 14;
    case `TW`:
      return 30;
    case `UA`:
      return 18;
    case `AF`:
    case `AG`:
    case `AI`:
    case `AM`:
    case `AN`:
    case `AO`:
    case `AQ`:
    case `AR`:
    case `AS`:
    case `AW`:
    case `AZ`:
    case `BB`:
    case `BD`:
    case `BF`:
    case `BH`:
    case `BI`:
    case `BJ`:
    case `BM`:
    case `BN`:
    case `BO`:
    case `BS`:
    case `BT`:
    case `BV`:
    case `BW`:
    case `BY`:
    case `BZ`:
    case `CC`:
    case `CD`:
    case `CF`:
    case `CG`:
    case `CI`:
    case `CK`:
    case `CM`:
    case `CV`:
    case `CX`:
    case `DJ`:
    case `DM`:
    case `DO`:
    case `DZ`:
    case `EC`:
    case `EG`:
    case `EH`:
    case `ER`:
    case `ET`:
    case `FJ`:
    case `FK`:
    case `FM`:
    case `GA`:
    case `GD`:
    case `GE`:
    case `GH`:
    case `GL`:
    case `GM`:
    case `GN`:
    case `GQ`:
    case `GT`:
    case `GU`:
    case `GW`:
    case `GY`:
    case `HM`:
    case `HN`:
    case `HT`:
    case `IO`:
    case `IQ`:
    case `IS`:
    case `JM`:
    case `JO`:
    case `KE`:
    case `KG`:
    case `KH`:
    case `KI`:
    case `KM`:
    case `KN`:
    case `KY`:
    case `LA`:
    case `LB`:
    case `LC`:
    case `LK`:
    case `LR`:
    case `LS`:
    case `LY`:
    case `MA`:
    case `MD`:
    case `MG`:
    case `MH`:
    case `ML`:
    case `MM`:
    case `MN`:
    case `MO`:
    case `MP`:
    case `MR`:
    case `MS`:
    case `MU`:
    case `MV`:
    case `MW`:
    case `MZ`:
    case `NA`:
    case `NE`:
    case `NF`:
    case `NG`:
    case `NI`:
    case `NP`:
    case `NR`:
    case `NU`:
    case `OM`:
    case `PA`:
    case `PG`:
    case `PK`:
    case `PM`:
    case `PN`:
    case `PR`:
    case `PS`:
    case `PW`:
    case `PY`:
    case `RW`:
    case `SB`:
    case `SC`:
    case `SD`:
    case `SH`:
    case `SL`:
    case `SN`:
    case `SO`:
    case `SR`:
    case `ST`:
    case `SV`:
    case `SY`:
    case `SZ`:
    case `TC`:
    case `TD`:
    case `TF`:
    case `TG`:
    case `TJ`:
    case `TK`:
    case `TL`:
    case `TM`:
    case `TN`:
    case `TO`:
    case `TR`:
    case `TT`:
    case `TV`:
    case `TZ`:
    case `UG`:
    case `UM`:
    case `US`:
    case `UZ`:
    case `VC`:
    case `VE`:
    case `VG`:
    case `VI`:
    case `VU`:
    case `WF`:
    case `WS`:
    case `YE`:
    case `YT`:
    case `ZM`:
    case `ZW`:
      return 1;
    case `UY`:
      return 41;
    case `VN`:
      return 15;
    case `ZA`:
      return 28;
    default:
      return (
        e !== `IR` && console.assert(!1, `Unhandled country code: ${e}`), 1
      );
  }
}
var gH = {
    0: {},
    1: { strSymbol: `$` },
    2: { strSymbol: `£` },
    3: { strSymbol: `€`, strDecimalSymbol: `,`, strThousandsSeparator: ` ` },
    4: { strSymbol: `CHF` },
    5: {
      strSymbol: `руб.`,
      bSuffixSymbol: !0,
      bWholeUnitsOnly: !0,
      bSpaceForSymbol: !0,
      strDecimalSymbol: `,`,
      strThousandsSeparator: ``,
    },
    6: {
      strSymbol: `zł`,
      bSuffixSymbol: !0,
      bSpaceForSymbol: !0,
      strDecimalSymbol: `,`,
      strThousandsSeparator: ` `,
    },
    7: {
      strSymbol: `R$`,
      bSpaceForSymbol: !0,
      strDecimalSymbol: `,`,
      strThousandsSeparator: `.`,
    },
    8: { strSymbol: `¥`, bWholeUnitsOnly: !0, bSpaceForSymbol: !0 },
    9: {
      strSymbol: `kr`,
      bSuffixSymbol: !0,
      bSpaceForSymbol: !0,
      strDecimalSymbol: `,`,
      strThousandsSeparator: `.`,
    },
    10: {
      strSymbol: `Rp`,
      bWholeUnitsOnly: !0,
      bSpaceForSymbol: !0,
      strDecimalSymbol: `.`,
      strThousandsSeparator: ` `,
    },
    11: { strSymbol: `RM` },
    12: { strSymbol: `P` },
    13: { strSymbol: `S$` },
    14: { strSymbol: `฿` },
    15: {
      strSymbol: `₫`,
      bWholeUnitsOnly: !0,
      bSuffixSymbol: !0,
      strDecimalSymbol: `,`,
      strThousandsSeparator: `.`,
    },
    16: { strSymbol: `₩`, bWholeUnitsOnly: !0, bSpaceForSymbol: !0 },
    17: {
      strSymbol: `TL`,
      bSuffixSymbol: !0,
      bSpaceForSymbol: !0,
      strDecimalSymbol: `,`,
      strThousandsSeparator: `.`,
    },
    18: {
      strSymbol: `₴`,
      bSuffixSymbol: !0,
      bWholeUnitsOnly: !0,
      strDecimalSymbol: `,`,
      strThousandsSeparator: ` `,
    },
    19: { strSymbol: `Mex$`, bSpaceForSymbol: !0 },
    20: { strSymbol: `CDN$`, bSpaceForSymbol: !0 },
    21: { strSymbol: `A$`, bSpaceForSymbol: !0 },
    22: { strSymbol: `NZ$`, bSpaceForSymbol: !0 },
    23: { strSymbol: `¥`, bSpaceForSymbol: !0 },
    24: { strSymbol: `₹`, bSpaceForSymbol: !0, bWholeUnitsOnly: !0 },
    25: {
      strSymbol: `CLP$`,
      bSpaceForSymbol: !0,
      bWholeUnitsOnly: !0,
      strDecimalSymbol: `,`,
      strThousandsSeparator: `.`,
    },
    26: { strSymbol: `S/.` },
    27: {
      strSymbol: `COL$`,
      bSpaceForSymbol: !0,
      bWholeUnitsOnly: !0,
      strDecimalSymbol: `,`,
      strThousandsSeparator: `.`,
    },
    28: {
      strSymbol: `R`,
      bSpaceForSymbol: !0,
      strDecimalSymbol: `.`,
      strThousandsSeparator: ` `,
    },
    29: { strSymbol: `HK$`, bSpaceForSymbol: !0 },
    30: { strSymbol: `NT$`, bWholeUnitsOnly: !0, bSpaceForSymbol: !0 },
    31: { strSymbol: `SR`, bSuffixSymbol: !0, bSpaceForSymbol: !0 },
    32: { strSymbol: `AED`, bSuffixSymbol: !0, bSpaceForSymbol: !0 },
    33: { strSymbol: `kr`, bSpaceForSymbol: !0, bSuffixSymbol: !0 },
    34: {
      strSymbol: `ARS$`,
      bSpaceForSymbol: !0,
      strDecimalSymbol: `,`,
      strThousandsSeparator: `.`,
    },
    35: { strSymbol: `₪` },
    36: { strSymbol: `Br` },
    37: {
      strSymbol: `₸`,
      bSuffixSymbol: !0,
      bWholeUnitsOnly: !0,
      strDecimalSymbol: `,`,
      strThousandsSeparator: ` `,
    },
    38: { strSymbol: `KD`, bSuffixSymbol: !0, bSpaceForSymbol: !0 },
    39: { strSymbol: `QR`, bSuffixSymbol: !0, bSpaceForSymbol: !0 },
    40: {
      strSymbol: `₡`,
      bWholeUnitsOnly: !0,
      strDecimalSymbol: `,`,
      strThousandsSeparator: `.`,
    },
    41: {
      strSymbol: `$U`,
      bWholeUnitsOnly: !0,
      strDecimalSymbol: `,`,
      strThousandsSeparator: `.`,
    },
    42: { strSymbol: `лв`, bSuffixSymbol: !0, bSpaceForSymbol: !0 },
    43: { strSymbol: `kn`, bSuffixSymbol: !0, bSpaceForSymbol: !0 },
    44: { strSymbol: `Kč`, bSuffixSymbol: !0, bSpaceForSymbol: !0 },
    45: { strSymbol: `kr.`, bSuffixSymbol: !0, bSpaceForSymbol: !0 },
    46: { strSymbol: `Ft`, bSuffixSymbol: !0, bSpaceForSymbol: !0 },
    47: { strSymbol: `lei`, bSuffixSymbol: !0, bSpaceForSymbol: !0 },
    48: {},
  },
  _H = {
    strSymbol: ``,
    bSuffixSymbol: !1,
    bSpaceForSymbol: !1,
    bWholeUnitsOnly: !1,
    eCurrency: 0,
    strDecimalSymbol: `.`,
    strThousandsSeparator: `,`,
  };
function vH(e) {
  return { ..._H, ...gH[e], eCurrency: e };
}
function yH(e, t) {
  return bH(e, vH(t));
}
function bH(e, t) {
  let {
      strSymbol: n,
      bSuffixSymbol: r,
      bSpaceForSymbol: i,
      bWholeUnitsOnly: a,
      strDecimalSymbol: o,
      strThousandsSeparator: s,
    } = t,
    c = e < 0,
    l = a && e % 100 == 0;
  c && (e = -e);
  let u = [];
  for (let t = 0; t < 2; t++) (l || u.push(e % 10), (e = Math.floor(e / 10)));
  !l && o && u.push(o);
  let d = 0;
  do
    (d++ % 3 == 0 && d > 2 && s && u.push(s),
      u.push(e % 10),
      (e = Math.floor(e / 10)));
  while (e > 0);
  let f = u.reverse().join(``),
    p = i ? ` ` : ``,
    m = c ? `-` : ``;
  return r ? `${m}${f}${p}${n}` : `${m}${n}${p}${f}`;
}
function xH(e) {
  let { id: t, bSelfPurchaseOption: n } = e,
    { data: r } = Yi(t),
    { data: i } = li(t);
  if (!i) return null;
  let a = n && i.item_type == 1 ? i.self_purchase_option : r;
  return (0, z.jsx)(SH, { purchaseOption: a, ...e });
}
function SH(e) {
  let {
      bSingleLineMode: t,
      onlyOneDiscountPct: n,
      id: r,
      purchaseOption: i,
      bHidePrePurchase: a,
      bHideReleaseDate: o,
      bHideIfDemo: s,
      bPurchaseOptionDisplay: c,
      bCapsuleRowDisplay: l,
      strContainerClassName: u,
      strDiscountAndPriceClassName: d,
      strPriceFormattedClassName: f,
      bPreferWholeNumbers: p,
      bSelfPurchaseOption: m,
      bHideNewTag: h,
      bPrePurchaseBesidePrice: g,
    } = e,
    _ = F.NOW,
    { data: v } = Br(r),
    { data: y } = li(r);
  if (!y) return null;
  let b = i,
    x = !h && Mc(v, _),
    S = P({
      [ts]: !0,
      [Os]: t,
      StoreSalePriceWidgetContainer: !0,
      [Ms]: x,
      [Vo]: c,
      [Rs]: l,
      [u ?? ``]: !!u,
    });
  if (e.bShowInLibrary)
    return (0, z.jsx)(`div`, {
      className: S,
      children: (0, z.jsx)(`div`, {
        className: Ds,
        children: L.Localize(`#EventDisplay_CallToAction_InLibrary`),
      }),
    });
  if (v && v.is_coming_soon && (!b || (!b.packageid && !b.bundleid))) {
    if (o) return null;
    let e =
      v.coming_soon_display &&
      [`text_comingsoon`, `text_tba`].includes(v.coming_soon_display)
        ? qe(v)
        : L.Localize(`#EventDisplay_CallToAction_ComingSoon_Date`, kc(v));
    return (0, z.jsx)(`div`, {
      className: S,
      children: (0, z.jsx)(`div`, { className: Ds, children: e }),
    });
  }
  if (y.is_free) {
    if (!y.is_free_temporarily)
      return y.item_type == 0 && y.type == 1
        ? s
          ? null
          : (0, z.jsxs)(`div`, {
              className: S,
              children: [
                x &&
                  (0, z.jsx)(`div`, {
                    className: `eNdjZ1XB-fk-`,
                    children: L.Localize(`#Flag_New`),
                  }),
                (0, z.jsx)(`div`, {
                  className: Ds,
                  children: L.Localize(`#EventDisplay_CallToAction_FreeDemo`),
                }),
              ],
            })
        : (0, z.jsxs)(`div`, {
            className: S,
            children: [
              x &&
                (0, z.jsx)(`div`, {
                  className: `eNdjZ1XB-fk-`,
                  children: L.Localize(`#Flag_New`),
                }),
              (0, z.jsx)(`div`, {
                className: Ds,
                children: L.Localize(`#EventDisplay_CallToAction_FreeToPlay`),
              }),
            ],
          });
    if (b && b.is_free_to_keep && !b.formatted_original_price)
      return (0, z.jsx)(`div`, {
        className: S,
        children: (0, z.jsx)(`div`, {
          className: Ds,
          children: L.Localize(`#EventDisplay_CallToAction_Free`),
        }),
      });
  }
  if (!b || !b.formatted_final_price) return null;
  let C = y.item_type == 2,
    w = _i(b),
    T = !!w && !w.nSupersededBundlePct,
    E = w?.nSupersededBundlePct ? w.nDiscountPct : b.discount_pct || 0,
    D = ((w || C) && (!n || T || (w && !t)) && b.bundle_discount_pct) || 0,
    O = b.formatted_final_price;
  if (p) {
    let e = { ...vH(hH(Tn.country_code.toUpperCase())), bWholeUnitsOnly: !0 };
    O = bH(Number.parseInt(b.final_price_in_cents || `0`), e);
  }
  let k = Nc(v, b);
  return (0, z.jsx)(CH, {
    bSingleLineMode: !!t,
    bBundleItem: C,
    nBaseDiscountPercentage: D,
    nDiscountPercentage: E,
    bIsPrePurchase: k,
    strBestPurchaseOriginalPriceFormatted:
      w?.strOriginalPrice || b.formatted_original_price || ``,
    strBestPurchasePriceFormatted: O,
    bHideDiscountPercentForCompliance: !!b.hide_discount_pct_for_compliance,
    bShowNewFlag: x,
    bHidePrePurchase: !!a,
    bPrePurchaseBesidePrice: g,
    strDiscountAndPriceClassName: d,
    strPriceFormattedClassName: f,
    bPurchaseOptionDisplay: c,
    bCapsuleRowDisplay: l,
  });
}
function CH(e) {
  let {
      bSingleLineMode: t,
      nDiscountPercentage: n,
      bIsPrePurchase: r,
      nBaseDiscountPercentage: i,
      strBestPurchaseOriginalPriceFormatted: a,
      strBestPurchasePriceFormatted: o,
      bHideDiscountPercentForCompliance: s,
      bShowNewFlag: c,
      bHidePrePurchase: l,
      bPrePurchaseBesidePrice: u,
      strDiscountAndPriceClassName: d,
      strPriceFormattedClassName: f,
      bPurchaseOptionDisplay: p,
      bCapsuleRowDisplay: m,
      bBundleItem: h,
    } = e,
    g = s,
    _;
  n &&
    (_ = g
      ? L.Localize(`#Discount_ARIA_Label_SpecialPrice`, a)
      : L.Localize(`#Discount_ARIA_Label`, n, a, o));
  let v = !((!n && !i) || g) && !!a,
    y = !(!i || !n || g || t),
    b = L.Localize(Wi(!!i, !!n, !!h));
  return (0, z.jsxs)(`div`, {
    className: P({
      [ts]: !0,
      [Os]: t,
      StoreSalePriceWidgetContainer: !0,
      [Ts]: !!n,
      Discounted: !!n,
      [js]: !!r,
      [Is]: !!u,
      [Ms]: !!c,
      [Vo]: p,
      [Rs]: m,
      [d ?? ``]: !!d,
    }),
    "aria-label": _,
    children: [
      !(!r || l) &&
        (0, z.jsx)(`div`, {
          className: P(`DfwzMU92EL4-`, `StoreSalePrepurchaseLabel`),
          children: (0, z.jsxs)(`span`, {
            children: [
              (0, z.jsx)(ur, {}),
              L.Localize(`#EventDisplay_CallToAction_Prepurchase_Short`),
            ],
          }),
        }),
      !(r || !c) &&
        (0, z.jsx)(`div`, {
          className: `eNdjZ1XB-fk-`,
          children: L.Localize(`#Flag_New`),
        }),
      y &&
        (0, z.jsx)(Si, {
          toolTipContent: b,
          children: (0, z.jsxs)(`span`, {
            className: P(`kjiBcsaqA8o-`, `_3jMC2e33p3s-`),
            children: [
              (0, z.jsx)(`span`, {
                className: `cCmCiA6FCMc-`,
                children: `-${i}%`,
              }),
              `-${n}%`,
            ],
          }),
        }),
      !(!i || g || y) &&
        (0, z.jsxs)(z.Fragment, {
          children: [
            (0, z.jsx)(Si, {
              toolTipContent: b,
              children: (0, z.jsx)(`span`, {
                className: P(`_-1f811oo4iw-`),
                children: `-${i}%`,
              }),
            }),
            !!n &&
              (0, z.jsx)(Si, {
                toolTipContent: b,
                children: (0, z.jsx)(`span`, {
                  className: P(`kjiBcsaqA8o-`),
                  children: `-${n}%`,
                }),
              }),
          ],
        }),
      !(i || !n || g) &&
        (0, z.jsx)(Si, {
          toolTipContent: b,
          children: (0, z.jsx)(`div`, {
            className: P(`kjiBcsaqA8o-`, `StoreSaleDiscountBox`),
            children: `-${n}%`,
          }),
        }),
      !!(n && g) &&
        (0, z.jsx)(`div`, {
          className: `NqZ9uMSo13A-`,
          children: (0, z.jsx)(Ti, {}),
        }),
      v
        ? (0, z.jsxs)(`div`, {
            className: P(ks),
            children: [
              (0, z.jsx)(`div`, {
                className: P({ [Fs]: t, [As]: !t }),
                children: a,
              }),
              (0, z.jsx)(`div`, {
                className: P({ [Ds]: !0, [Os]: t, [f ?? ``]: !!f }),
                children: o,
              }),
            ],
          })
        : (0, z.jsx)(`div`, {
            className: P({ [Ds]: !0, [f ?? ``]: !!f }),
            children: o,
          }),
    ],
  });
}
var wH = `pE3kiYj-T9c-`,
  TH = `bXqn3-4kGc8-`,
  EH = `bNGFzJt9CmI-`,
  DH = `vE1beFyJ7fE-`,
  OH = `jLH2MgXW2QA-`,
  kH = `dGNTZWr-al8-`,
  AH = `_8aFotqvmohI-`,
  jH = `sjibpkgu4sc-`,
  MH = `I09IQjtbMSg-`,
  NH = `C4-YRfvAL7Q-`;
async function PH(e, t) {
  let n = `steam://run/` + e;
  qt.IN_CLIENT
    ? (console.log(`Running game ${e} locally.`), (window.location.href = n))
    : (console.log(
        `Cannot identify local client. Prompting user to launch ${e}.`,
      ),
      IH(e, n, t));
}
async function FH(e, t) {
  let n = `steam://install/` + e;
  qt.IN_CLIENT ? (window.location.href = n) : IH(e, n, t);
}
async function IH(e, t, n) {
  console.log(`prompting for`, n);
  let r = qt.STORE_BASE_URL + `about/`;
  ze(
    (0, z.jsx)(LH, {
      appid: e,
      strGameName: n || ``,
      strOnOKUrl: t,
      strDownloadSteamUrl: r,
    }),
    window,
  );
}
var LH = (e) => {
  let t = () => e.closeModal && e.closeModal();
  return (0, z.jsx)(vi, {
    onEscKeypress: t,
    className: wH,
    children: (0, z.jsxs)(ut, {
      children: [
        (0, z.jsxs)(ri, { children: [` `, M(`#GotSteam_Title`), ` `] }),
        (0, z.jsxs)(Da, {
          children: [
            (0, z.jsx)(tt, {
              children: Yr(
                `#GotSteam_PromptWithDownloadLink`,
                (0, z.jsx)(`a`, {
                  href: e.strDownloadSteamUrl,
                  className: TH,
                  children: M(`#GotSteam_DownloadLinkText`),
                }),
                (0, z.jsx)(`span`, { className: EH, children: e.strGameName }),
              ),
            }),
            (0, z.jsxs)(`div`, {
              className: DH,
              children: [
                (0, z.jsxs)(`a`, {
                  href: e.strOnOKUrl,
                  onClick: t,
                  className: P(OH, kH),
                  children: [
                    (0, z.jsxs)(`div`, {
                      className: AH,
                      children: [` `, M(`#GotSteam_Yes`), ` `],
                    }),
                    (0, z.jsxs)(`div`, {
                      className: jH,
                      children: [` `, M(`#GotSteam_Yes_Play`), ` `],
                    }),
                  ],
                }),
                (0, z.jsxs)(`a`, {
                  href: e.strDownloadSteamUrl,
                  onClick: t,
                  className: OH,
                  children: [
                    (0, z.jsxs)(`div`, {
                      className: AH,
                      children: [` `, M(`#GotSteam_No`), ` `],
                    }),
                    (0, z.jsxs)(`div`, {
                      className: jH,
                      children: [` `, M(`#GotSteam_No_Download`), ` `],
                    }),
                  ],
                }),
              ],
            }),
            (0, z.jsxs)(`div`, {
              className: MH,
              children: [
                (0, z.jsx)(Zn, { className: NH }),
                M(`#GotSteam_Blurb`),
              ],
            }),
          ],
        }),
      ],
    }),
  });
};
function RH(e) {
  let { appid: t, bIsMuted: n } = e,
    r = A(t),
    i = j(t),
    { data: a } = li(r),
    { mutate: o } = Bc(r),
    s = (e) => {
      (e.preventDefault(), i ? PH(t, a?.name) : o());
    },
    c = P(Zo, n && void 0, i ? Qo : $o);
  return (0, z.jsx)(`div`, {
    role: `button`,
    tabIndex: 0,
    onClick: s,
    className: c,
    onKeyDown: (e) => {
      (e.key === `Enter` || e.key === ` `) && (e.preventDefault(), s(e));
    },
    children: M(i ? `#Sale_PlayNow` : `#Sale_AddToLibrary`),
  });
}
function zH(e) {
  let t = e?.jsondata?.read_more_link;
  if (!t) return;
  let n = Hr(t).toLocaleLowerCase();
  return n ? [n] : void 0;
}
function BH(e, t) {
  return Vt(e, zH(t));
}
function VH(e, t) {
  if (!e) return ``;
  if (!Vt(e)) return er(e);
  let n = BH(e, t) ? Ii(e) : e;
  return (F.IN_CLIENT ? `steam://openurl_external/` : ``) + n;
}
function HH(e, t, n) {
  let r = e.toLowerCase().startsWith(`http`) ? e : `http://` + e;
  return (0, z.jsx)(UH, { url: r, event: t, children: n || e });
}
var UH = (e) => {
  let { url: t, event: n, className: r, style: i } = e,
    a = jr(t);
  a = VH(a, n);
  let o = Vt(a) ? `noopener nofollow` : void 0,
    s =
      typeof e.children == `string` &&
      e.children.length > 0 &&
      t &&
      !t.startsWith(`steam://`)
        ? Rr(t)
        : void 0;
  return (0, z.jsx)(Si, {
    toolTipContent: s,
    direction: `top`,
    children: (0, z.jsx)(un, {
      className: r,
      href: a,
      rel: o,
      id: e.id,
      style: i,
      children: e.children,
    }),
  });
};
function WH(e, t, n) {
  let r = bn(),
    i = ta(),
    a = VH(GH(ve(e, t), n));
  return { snr: Cr(r), strStoreURL: aa(a, r, i) };
}
function GH(e, t) {
  if (!e || !t) return e;
  let n = new URL(e);
  for (let [e, r] of Object.entries(t)) n.searchParams.set(e, r);
  return n.toString();
}
function KH(e, t, n, r, i) {
  return qH(
    [{ packageid: e, bundleid: t, bIsGift: n, nAccountIDGiftee: r }],
    i,
  );
}
function qH(e, t) {
  let n = Dr(),
    r = Pn(),
    i = b(),
    { storeBrowseContext: a, dataLoader: o } = Kt(),
    { country: c } = a,
    l = et(t);
  return s({
    mutationFn: async () => {
      if (e.length == 0 || !e.every((e) => e.packageid || e.bundleid))
        throw `Every item must have a valid package or bundle id`;
      let t;
      if (Ht(n)) {
        let [a, o] = await Ke(r, c, e, l);
        if (a == 1) ((t = o.line_item_ids), vn(i, n, o.cart));
        else throw `AddItemsToAccountCart failed with ${a}`;
      } else if (Li(n)) {
        let a = e.map((e) => e.packageid).filter(Zi),
          o = e.map((e) => e.bundleid).filter(Zi);
        if (o.length > 1)
          throw `The anonymous cart can only take one bundle per call`;
        let [s, c] = await Zr(
          r,
          a.length > 0 ? a : void 0,
          o[0],
          e.some((e) => e.bIsGift),
          e.find((e) => e.nAccountIDGiftee)?.nAccountIDGiftee,
        );
        if (s == 1 && c) {
          let e = new Set(a),
            r = new Set(o);
          ((t =
            c.lineitems
              ?.filter(
                (t) =>
                  (t.package_item &&
                    !t.package_item.gidbundle &&
                    e.has(t.package_item.packageid)) ||
                  (t.bundle_item && r.has(t.bundle_item.bundleid)),
              )
              ?.map((e) => e.gidlineitem) || []),
            vn(i, n, $t(c)));
        } else throw `AddItemsToAnonymousCart failed with ${s}`;
      } else throw `Invalid cart type`;
      return t;
    },
    onMutate: () => {
      (async () => {
        let t = e.map((e) =>
          e.packageid ? { packageid: e.packageid } : { bundleid: e.bundleid },
        );
        (await Promise.all(t.map((e) => i.fetchQuery(St(o, e))))).forEach(
          (e, n) => {
            let r =
              e?.included_appids?.length == 1
                ? { appid: e.included_appids[0] }
                : t[n];
            (i.prefetchQuery(Dt(o, r)), i.prefetchQuery(Ve(o, r)));
          },
        );
      })();
    },
  });
}
var JH = e(y(), 1);
async function YH(e, t) {
  let n = Rt.Init(Nn);
  (n.Body().set_context(Et(!1)), t.forEach((e) => n.Body().add_packageid(e)));
  let r = await Ct.GetHardwareItems(e, n);
  return r.BSuccess()
    ? r
        .Body()
        .details()
        .map((e) => e.toObject())
    : (console.error(`GetHardareDetails failed on packages: ${t.join(`,`)}`),
      null);
}
function XH(e) {
  let t = tU(Pn());
  return _($H(t, e));
}
var ZH = (function (e) {
  return (
    (e[(e.k_Loading = 0)] = `k_Loading`),
    (e[(e.k_LoadSuccess = 1)] = `k_LoadSuccess`),
    (e[(e.k_LoadFailure = 2)] = `k_LoadFailure`),
    e
  );
})({});
function QH(e) {
  let t = tU(Pn()),
    n = l({ queries: e.map((n) => ({ ...$H(t, n), enabled: e.length > 0 })) }),
    r = n.some((e) => e.isLoading),
    i = n.some((e) => e.isError || e.data === null),
    a,
    o = 0;
  return (
    i
      ? ((a = null), (o = 2))
      : r
        ? ((a = void 0), (o = 0))
        : ((a = n.map((e) => e.data)), (o = 1)),
    { rgHardwareDetails: a, eHardwareLoadingState: o }
  );
}
function $H(e, t) {
  return { queryKey: eU(t), queryFn: async () => e.load(t), enabled: !!t };
}
function eU(e) {
  return [`hardwaredetail`, e];
}
function tU(e) {
  return x(`HardwareDetailLoader`, () => nU(e));
}
function nU(e) {
  return new JH.default(async (t) => {
    let n = await YH(e, t),
      r = new Map();
    return (
      n &&
        n.forEach((e) => {
          e.packageid && r.set(e.packageid, e);
        }),
      t.map((e) => r.get(e) || null)
    );
  });
}
var rU = { high_pending_orders: !1, inventory_available: !0 };
function iU(e) {
  let { data: t } = li(e),
    n = t?.item_type === 1 && t.type === 10,
    { data: r } = XH(n ? t.id : void 0);
  return t ? (n ? (r ?? null) : rU) : null;
}
var aU = `wvEYeGaFmt0-`,
  oU = `GW1050ijiP0-`;
function sU(e) {
  let { id: t, className: n } = e,
    r = bn(),
    { data: i } = li(t),
    { data: a } = Br(t),
    { data: o } = br(t),
    s = iU(t),
    { bIsOwned: c } = ee(t),
    l = ii(i),
    u = (0, B.useCallback)(() => {
      if (i) {
        let e = i.appid;
        (i.related_items?.parent_appid &&
          i.type != 11 &&
          (e = i.related_items.parent_appid),
          xt(window, `steam://run/${e}`));
      }
    }, [i]);
  if (!i || !a || !o || i.type == 8) return null;
  let d =
    i.is_free ||
    (o.final_price_in_cents != null && o.final_price_in_cents == `0`) ||
    (o.discount_pct && o.discount_pct >= 100);
  if (i.item_type == 1) {
    if (i.type == 10) {
      if (!s) return (0, z.jsx)(Te, { size: `small`, position: `center` });
      if (!s.inventory_available)
        return (0, z.jsx)(`div`, {
          className: P(oU, n),
          children: (0, z.jsxs)(`span`, {
            children: [` `, L.Localize(`#Sale_ReserveExhausted`)],
          }),
        });
    } else if (d && i.included_appids && i.included_appids.length > 1)
      return null;
  }
  if (i.item_type == 0) {
    if ((a.is_coming_soon && !o.packageid) || (c && i.type === 10)) return null;
    if (!c && o.is_free_to_keep) {
      if (qt.IN_CLIENT || mi() != `store`) {
        let e = `${qt.IN_CLIENT ? `steam://openurl/` : ``}${l}`;
        return (0, z.jsx)(`div`, {
          onClick: (t) => xt(t, e),
          className: P(aU, n),
          children: (0, z.jsx)(`span`, {
            children: L.Localize(`#EventDisplay_CallToAction_VisitStore`),
          }),
        });
      }
      {
        let e = ci(`${qt.STORE_BASE_URL}freelicense/addfreelicense`, r);
        return (0, z.jsxs)(`form`, {
          action: e,
          method: `POST`,
          children: [
            (0, z.jsx)(`input`, {
              type: `hidden`,
              name: `subid`,
              value: o.packageid,
            }),
            (0, z.jsx)(`input`, {
              type: `hidden`,
              name: `sessionid`,
              value: at(),
            }),
            (0, z.jsx)(`button`, {
              className: P(aU, n),
              type: `submit`,
              children: L.Localize(`#EventDisplay_CallToAction_AddToAccount`),
            }),
          ],
        });
      }
    }
    if ((c || d) && !i.is_coming_soon) {
      let e = L.Localize(`#EventDisplay_CallToAction_PlayNowForFree`);
      return (
        c
          ? (e = L.Localize(`#EventDisplay_CallToAction_PlayNow`))
          : i.is_free_temporarily &&
            (e = L.Localize(`#EventDisplay_CallToAction_AddToAccount`)),
        (0, z.jsx)(`div`, {
          className: P(aU, n),
          onClick: u,
          children: (0, z.jsx)(`span`, { children: e }),
        })
      );
    }
    if (o.formatted_final_price == ``)
      return (0, z.jsx)(`a`, {
        href: l,
        className: P(aU, n),
        children: L.Localize(`#EventDisplay_CallToAction_VisitStore`),
      });
  }
  return (0, z.jsx)(cU, {
    className: n,
    storeItemBestPurchaseOption: o,
    storeItemDefaultData: i,
  });
}
function cU(e) {
  let {
      className: t,
      storeItemBestPurchaseOption: n,
      storeItemDefaultData: r,
    } = e,
    i = bn(),
    { mutate: a } = KH(n?.packageid, n?.bundleid, !1, void 0, i.feature);
  return (0, z.jsx)(`div`, {
    className: P(aU, t),
    onClick: () => a(),
    children: (0, z.jsx)(`span`, { children: L.Localize(`#Store_AddToCart`) }),
  });
}
var lU = `_8xhMURZRDBY-`;
function uU(e) {
  let { id: t, className: n } = e,
    { data: r } = li(t);
  if (!r) return null;
  let i =
      r.related_items?.demo_appid && r.related_items.demo_appid
        ? r.related_items.demo_appid
        : [],
    a = i.length > 0,
    o = a || r.type === 1,
    s = o
      ? L.Localize(`#Sale_InstallDemo_ttip`, r.name || ``)
      : a
        ? L.Localize(`#Sale_CannotInstallDemo_ttip`, r.name || ``)
        : L.Localize(`#Loading`);
  if (F.IN_MOBILE_WEBVIEW) {
    if (o && a) {
      let e = r.type === 1 ? r.appid : i[0];
      return (0, z.jsx)(`div`, {
        className: n,
        children: (0, z.jsx)(AX, { appid: e }),
      });
    }
    return null;
  }
  return !o && a && r.is_free
    ? (0, z.jsx)(sU, { id: t, className: n })
    : (0, z.jsx)(hr, {
        toolTipContent: s,
        onClick: (e) => {
          (e.preventDefault(),
            e.stopPropagation(),
            o && PH(r.type === 1 ? r.appid : i[0], r.name));
        },
        className: P(n, lU, !o && `gpIFsnR2ZGs-`),
        children: o
          ? L.Localize(`#Sale_InstallDemo`)
          : L.Localize(`#Sale_DemoNotFound`),
      });
}
var $ = {};
(($.arabic = () =>
  I(() => import(`./chunk~dab13398e5.js`), [], import.meta.url)),
  ($.brazilian = () =>
    I(() => import(`./chunk~dab1246145.js`), [], import.meta.url)),
  ($.bulgarian = () =>
    I(() => import(`./chunk~4bdff36891.js`), [], import.meta.url)),
  ($.czech = () =>
    I(() => import(`./chunk~2545b0937f.js`), [], import.meta.url)),
  ($.danish = () =>
    I(() => import(`./chunk~dd0ba56211.js`), [], import.meta.url)),
  ($.dutch = () =>
    I(() => import(`./chunk~3082dc6760.js`), [], import.meta.url)),
  ($.english = () =>
    I(() => import(`./chunk~5d62d6ca8b.js`), [], import.meta.url)),
  ($.finnish = () =>
    I(() => import(`./chunk~4f95d7925a.js`), [], import.meta.url)),
  ($.french = () =>
    I(() => import(`./chunk~11a8bb7eb1.js`), [], import.meta.url)),
  ($.german = () =>
    I(() => import(`./chunk~edd1a7534c.js`), [], import.meta.url)),
  ($.greek = () =>
    I(() => import(`./chunk~3f51d22cb3.js`), [], import.meta.url)),
  ($.hungarian = () =>
    I(() => import(`./chunk~670fab083e.js`), [], import.meta.url)),
  ($.indonesian = () =>
    I(() => import(`./chunk~13e12dd392.js`), [], import.meta.url)),
  ($.italian = () =>
    I(() => import(`./chunk~adba104c1f.js`), [], import.meta.url)),
  ($.japanese = () =>
    I(() => import(`./chunk~4eec58f087.js`), [], import.meta.url)),
  ($.koreana = () =>
    I(() => import(`./chunk~bba5046be4.js`), [], import.meta.url)),
  ($.latam = () =>
    I(() => import(`./chunk~ea21cd4d57.js`), [], import.meta.url)),
  ($.malay = () =>
    I(() => import(`./chunk~308b243181.js`), [], import.meta.url)),
  ($.norwegian = () =>
    I(() => import(`./chunk~5ac43a3563.js`), [], import.meta.url)),
  ($.polish = () =>
    I(() => import(`./chunk~4f755de70e.js`), [], import.meta.url)),
  ($.portuguese = () =>
    I(() => import(`./chunk~24c4d88bb0.js`), [], import.meta.url)),
  ($.romanian = () =>
    I(() => import(`./chunk~12e32dc158.js`), [], import.meta.url)),
  ($.russian = () =>
    I(() => import(`./chunk~826f71c3ec.js`), [], import.meta.url)),
  ($.sc_schinese = () =>
    I(() => import(`./chunk~c4ad2ce98c.js`), [], import.meta.url)),
  ($.schinese = () =>
    I(() => import(`./chunk~4471e18869.js`), [], import.meta.url)),
  ($.spanish = () =>
    I(() => import(`./chunk~2c71f9094b.js`), [], import.meta.url)),
  ($.swedish = () =>
    I(() => import(`./chunk~e0ccea11c6.js`), [], import.meta.url)),
  ($.tchinese = () =>
    I(() => import(`./chunk~4e11e578eb.js`), [], import.meta.url)),
  ($.thai = () =>
    I(() => import(`./chunk~6b7e311b97.js`), [], import.meta.url)),
  ($.turkish = () =>
    I(() => import(`./chunk~19221a0d49.js`), [], import.meta.url)),
  ($.ukrainian = () =>
    I(() => import(`./chunk~89f3b39bfb.js`), [], import.meta.url)),
  ($.vietnamese = () =>
    I(() => import(`./chunk~bdb7ec474f.js`), [], import.meta.url)));
async function dU(e) {
  if ($[e]) return await $[e]();
}
var fU = Gi(dU),
  pU = B.createContext(void 0);
function mU() {
  return B.useContext(pU) ?? Ee();
}
var hU = t({
    AlbumCoverImage: () => aW,
    AlbumTitle: () => oW,
    AppSummaryWidgetCtn: () => LU,
    CarouselCapsuleAnimated: () => IU,
    CarouselCapsuleBordered: () => FU,
    CarouselDisplay: () => yU,
    CarouselPage: () => vW,
    CarouselSalePageCapsule: () => RU,
    CarouselSalePageCapsuleTall: () => zU,
    CustomStyle_together: () => WU,
    DefaultCreatorCtn: () => SW,
    DesktopTabs: () => fW,
    DisabledBackground: () => CU,
    EmptySectionPreview: () => eW,
    EventSectionViewAllCtn: () => CW,
    HorizontalScrollInDragForceCursor: () => gW,
    Hover: () => kU,
    JumpToButton: () => MU,
    JumpToSection: () => jU,
    JumpedTo: () => AU,
    LinkCapsule: () => tW,
    LoginButton: () => DU,
    MobileTabSelector: () => cW,
    MobileTabSelectorButton: () => uW,
    MobileTabSelectorDropDown: () => pW,
    MobileTabSelectorOption: () => mW,
    MobileTabSelectorShortcut: () => dW,
    NoTopPadding: () => xU,
    SaleBackground: () => qU,
    SaleBroadcastCtn: () => VU,
    SaleBroadcastSection: () => _W,
    SaleHeaderContainer: () => SU,
    SaleNewSizing: () => KU,
    SaleOuterContainer: () => UU,
    SaleOuterTopMargin: () => HU,
    SaleOverlay: () => PU,
    SaleOverlayCtn: () => NU,
    SalePageBroadcastContextHover: () => iW,
    SalePageLogoSet: () => GU,
    SaleSection: () => vU,
    SaleSectionBackgroundImageGroupEdit: () => wW,
    SaleSectionContainer: () => XU,
    SaleSectionCtn: () => bU,
    SaleSectionLivePreview: () => OU,
    SaleSectionLoginPrompt: () => EU,
    SaleSectionSubtext: () => YU,
    SaleSectionTabListContainer: () => sW,
    SaleSectionTabs: () => wU,
    SaleSectionTitleCtn: () => JU,
    SaleTabLabel: () => xW,
    SaleViewAll: () => TU,
    TabButton: () => bW,
    TabButtonsCtn: () => yW,
    TabContentsContainer: () => hW,
    TallHalfColumn: () => BU,
    Visible: () => lW,
    default: () => TW,
    "duration-app-launch": () => gU,
    fullscreen_bg: () => nW,
    fullscreen_bg_video: () => rW,
    narrowWidth: () => _U,
    preview_placeholder_section: () => $U,
    vr_required: () => QU,
    vr_supported: () => ZU,
  }),
  gU = `800ms`,
  _U = `500px`,
  vU = `_5uN-ZG0AdmQ-`,
  yU = `_1z-QD5sz6XA-`,
  bU = `BjU45TzF-sA-`,
  xU = `QYv8zbj--Ck-`,
  SU = `fgKHCBFFyCk-`,
  CU = `iZzul86MCHw-`,
  wU = `A3eo6r5OuXY-`,
  TU = `dp33i3JEBBw-`,
  EU = `FyvPogThu-8-`,
  DU = `QSC5IqjmQXQ-`,
  OU = `_4V-KrqNLPmQ-`,
  kU = `_5ogwM4KIkcI-`,
  AU = `Gl6SVCjLh9k-`,
  jU = `d2m-PEeOVmY-`,
  MU = `BxPO-muNnTI-`,
  NU = `aOA-KMNFbEE-`,
  PU = `QYd-JimFMMk-`,
  FU = `_9PVhWUbR3rk-`,
  IU = `giUOrzG6Ujs-`,
  LU = `zct4M8EzfNo-`,
  RU = `FolDBzXMW2I-`,
  zU = `E6LHQcm-39c-`,
  BU = `NubQWsrpIbw-`,
  VU = `_0pSO3K-0Hs4-`,
  HU = `_9D3431c8-XE-`,
  UU = `G-t-vlNhbRM-`,
  WU = `BFlA7ucDxBk-`,
  GU = `RG63SnOtLk0-`,
  KU = `_5NaHSqwUb-k-`,
  qU = `XuI82j9l9uk-`,
  JU = `_29km0evCwsI-`,
  YU = `pL8IDIWBDg8-`,
  XU = `EbBLppwfKjc-`,
  ZU = `EGwn6tH7C3A-`,
  QU = `p8u1MHwjP-M-`,
  $U = `h-z1TiT2EHc-`,
  eW = `lVRRRKgBwVY-`,
  tW = `DH6P5MgdIW4-`,
  nW = `v-DWOHY9-II-`,
  rW = `tXTiGEi7jtU-`,
  iW = `v2nIqzREAqo-`,
  aW = `YWSh4uKYrRw-`,
  oW = `rSkuhIlNBLw-`,
  sW = `_9tUDGLmuFv4-`,
  cW = `_4AjIhoHXOgI-`,
  lW = `Q-Ikm9aXlIY-`,
  uW = `j3KNKPgNrvY-`,
  dW = `_0TmI5Lz4Zkc-`,
  fW = `_6VXiW9d8-lQ-`,
  pW = `t274EZYLkbA-`,
  mW = `gni2wFLBcSk-`,
  hW = `Rbv-UgEUoaw-`,
  gW = `OvCIJMOKBQ8-`,
  _W = `_0lI2wcrU0XU-`,
  vW = `CuZwu-t3ukQ-`,
  yW = `bevr-bUWbuk-`,
  bW = `yedrb7j8BiU-`,
  xW = `hAnG1YoY-8k-`,
  SW = `u8sMh8Um98Q-`,
  CW = `JuZBiq95wYE-`,
  wW = `oh4R-N9DrSA-`,
  TW = {
    "duration-app-launch": `800ms`,
    narrowWidth: _U,
    SaleSection: vU,
    CarouselDisplay: yU,
    SaleSectionCtn: bU,
    NoTopPadding: xU,
    SaleHeaderContainer: SU,
    DisabledBackground: CU,
    SaleSectionTabs: wU,
    SaleViewAll: TU,
    SaleSectionLoginPrompt: EU,
    LoginButton: DU,
    SaleSectionLivePreview: OU,
    Hover: kU,
    JumpedTo: AU,
    JumpToSection: jU,
    JumpToButton: MU,
    SaleOverlayCtn: NU,
    SaleOverlay: PU,
    CarouselCapsuleBordered: FU,
    CarouselCapsuleAnimated: IU,
    AppSummaryWidgetCtn: LU,
    CarouselSalePageCapsule: RU,
    CarouselSalePageCapsuleTall: zU,
    TallHalfColumn: BU,
    SaleBroadcastCtn: VU,
    SaleOuterTopMargin: HU,
    SaleOuterContainer: UU,
    CustomStyle_together: WU,
    SalePageLogoSet: GU,
    SaleNewSizing: KU,
    SaleBackground: qU,
    SaleSectionTitleCtn: JU,
    SaleSectionSubtext: YU,
    SaleSectionContainer: XU,
    vr_supported: ZU,
    vr_required: QU,
    preview_placeholder_section: $U,
    EmptySectionPreview: eW,
    LinkCapsule: tW,
    fullscreen_bg: nW,
    fullscreen_bg_video: rW,
    SalePageBroadcastContextHover: iW,
    AlbumCoverImage: aW,
    AlbumTitle: oW,
    SaleSectionTabListContainer: sW,
    MobileTabSelector: cW,
    Visible: lW,
    MobileTabSelectorButton: uW,
    MobileTabSelectorShortcut: dW,
    DesktopTabs: fW,
    MobileTabSelectorDropDown: pW,
    MobileTabSelectorOption: mW,
    TabContentsContainer: hW,
    HorizontalScrollInDragForceCursor: gW,
    SaleBroadcastSection: _W,
    CarouselPage: vW,
    TabButtonsCtn: yW,
    TabButton: bW,
    SaleTabLabel: xW,
    DefaultCreatorCtn: SW,
    EventSectionViewAllCtn: CW,
    SaleSectionBackgroundImageGroupEdit: wW,
  };
function EW(e) {
  let t = yn.GetELanguageFallback(e);
  return e == t ? `${e}` : `${e}_${t}`;
}
function DW(e) {
  return e ? De(new Xn(e.clanSteamID64), e.event) : null;
}
async function OW(e, t) {
  let n = new URLSearchParams();
  (e.clanAccountID && n.set(`clan_accountid`, String(e.clanAccountID)),
    e.appid && n.set(`appid`, String(e.appid)),
    e.eventGID && n.set(`event_gid`, e.eventGID),
    e.announcementGID && n.set(`announcement_gid`, e.announcementGID),
    n.set(`lang_list`, EW(t)),
    n.set(`last_modified_time`, `0`),
    n.set(`origin`, window.location.origin));
  let r = F.STORE_BASE_URL + `events/ajaxgetpartnerevent?` + n.toString(),
    i = await fetch(r);
  if (!i.ok) throw Error(`${r} answered ${i.status}`);
  let a = await i.json();
  return a.success !== 1 || !a.event?.clan_steamid
    ? null
    : { clanSteamID64: a.event.clan_steamid, event: a.event };
}
function kW(e, t) {
  return [
    `LinkedPartnerEvent`,
    e.clanAccountID,
    e.appid,
    e.eventGID,
    e.announcementGID,
    t,
  ];
}
function AW(e) {
  return (
    !!e &&
    (!!e.clanAccountID || !!e.appid) &&
    (!!e.eventGID || !!e.announcementGID)
  );
}
function jW(e, t) {
  let n = AW(e);
  return {
    queryKey: kW(e ?? {}, t),
    queryFn: () => OW(e ?? {}, t),
    select: DW,
    enabled: n,
    staleTime: 36e5,
    retry: !1,
  };
}
function MW(e) {
  let t = Hn(F.LANGUAGE);
  return _(jW(e, t));
}
function NW(e) {
  return e?.clan_steamid ? De(new Xn(e.clan_steamid), e) : null;
}
var PW = 100;
async function FW(e, t) {
  let n = new URLSearchParams();
  (n.set(`event_gids`, [...new Set(e)].sort().join(`,`)),
    n.set(`lang_list`, EW(t)),
    n.set(`origin`, location.origin));
  let r =
      F.STORE_BASE_URL + `events/ajaxgetbatchedpartnerevent/?` + n.toString(),
    i = await fetch(r);
  if (i.status === 204) return e.map(() => null);
  if (!i.ok) throw Error(`${r} answered ${i.status}`);
  let a = await i.json(),
    o = new Map((a.events ?? []).map((e) => [e.gid, e]));
  return e.map((e) => o.get(e) ?? null);
}
function IW(e) {
  return x(
    [`PublicPartnerEventBrowser`, e],
    () => new JH.default((t) => FW(t, e), { maxBatchSize: PW, cache: !1 }),
  );
}
function LW(e, t) {
  return [`PublicPartnerEvent`, e, t];
}
function RW(e, t, n) {
  return {
    queryKey: LW(e, t),
    queryFn: async () => (n ? n.load(e) : (await FW([e], t))[0]),
    select: NW,
    enabled: !!e,
    staleTime: 6e5,
  };
}
function zW(e) {
  let t = Hn(F.LANGUAGE),
    n = IW(t);
  return _(RW(e, t, n));
}
function BW(e, t, n) {
  return iX(t, e, n)?.strTagName || void 0;
}
function VW(e, t, n, r) {
  let i = n == 1 || n == 3 || n == 4,
    a = () => {
      let t = me(e.smart_section_creator_listid);
      return t
        ? i
          ? M(`#Sale_CreatorList_Section_Editor_title`, t)
          : t
        : null;
    };
  if (e.section_type === `items`)
    switch (S(e)) {
      case `wishlist`:
        return `#Sale_default_label_OnYourWishlist`;
      case `interactive_recommender`:
        return `#Sale_default_label_RecommendedForYou`;
      case `tag_recommender`:
        return `#Sale_default_label_RecommendedForYou`;
      case `deck_topplayed`:
        return `#Sale_TopPlayedOnDeckSection`;
      case `personalized_carousel`:
        if (i) {
          let { nSectionIndex: n, nNumSections: r } = qJ(e, t);
          return M(`#Sale_PersonalizedCarousel_Section_Editor_title`, n + 1, r);
        }
        let o = BW(e, t, r);
        if (!o && n == 2) {
          let { nSectionIndex: n, nNumSections: r } = qJ(e, t);
          return M(`#Sale_PersonalizedCarousel_Section_Editor_title`, n + 1, r);
        }
        return o ? M(`#Sale_PersonalizedCarousel_Section_title`, o) : null;
      case `creator_list`:
        return a();
      case `discount_reason`:
        return pJ(e);
    }
  else if (e.section_type === `tabs`) return ``;
  else if (e.section_type === `curator`) {
    if (e.curator_clan_id) {
      let t = Xn.InitFromClanID(e.curator_clan_id, qt.EUNIVERSE),
        n = pe.GetCreatorHome(t);
      if (n) return M(`#Sale_CuratorSection_Name`, n.GetName());
    }
    return `#Sale_CuratorSection`;
  } else if (e.section_type === `event_schedule`) return `#Sale_EventSchedule`;
  else if (e.section_type === `curator_recommendation`)
    return `#Sale_CuratorRecommendation_title`;
  else if (e.section_type === `discoveryqueue`) return `#DiscoveryQueue_Title`;
  else if (e.section_type === `sale_events`) return `#Sale_SaleEvent_Section`;
  else if (e.section_type === `calendar`) return `#Sale_SectionType_Calendar`;
  else if (e.section_type === `crosspromotesalepage` && n == 1)
    return `#Sale_CrossPromoSale_DefaultSectionTitle`;
  else if (e.section_type === `creator_list`) return a();
  return null;
}
function HW(e, t, n, r) {
  let i = VW(e, t, n, r);
  return i === null ? null : i && i.startsWith(`#`) ? M(i) : i;
}
function UW(e, t, n, r, i, a, o, s) {
  if (!e) return ``;
  if (e.section_type === `crosspromotesalepage`) return Jq(s, n);
  let c = HW(e, t, i, o),
    l = wa.GetWithFallback(e.localized_label, n),
    u =
      c ||
      l ||
      (e.default_label === `#Sale_default_label` ? `` : M(e.default_label)),
    d = e.internal_section_title?.trim();
  if ((d?.length ?? 0) > 0) {
    if (i == 3 || i == 4)
      return u?.trim().length == 0 || a
        ? d
        : (0, z.jsxs)(z.Fragment, {
            children: [
              d,
              ` `,
              (0, z.jsx)($e, {
                tooltip: Yr(
                  `#Sale_Section_InternalTitle_Note`,
                  (0, z.jsx)(`br`, {}),
                  u,
                ),
              }),
            ],
          });
    if (i == 1)
      return u?.trim().length == 0 || a
        ? d
        : (0, z.jsxs)(z.Fragment, {
            children: [
              d,
              ` `,
              (0, z.jsx)(`span`, {
                children: Yr(`#Sale_Section_InternalTitle_Actual`, u),
              }),
            ],
          });
  }
  let f = wa.GetWithFallback(e.localized_label_image, n);
  if (!a && f) {
    let e = C.GenerateURLFromHashAndExt(r, f);
    return (0, z.jsx)(`img`, { loading: `lazy`, src: e, alt: u });
  }
  return u;
}
function WW(e, t, n) {
  if (E(e.section_type))
    switch (S(e)) {
      case `personalized_carousel`:
        let r = BW(e, t, n);
        return r ? M(`#Sale_PersonalizedCarousel_Section_subtitle`, r) : null;
      case `creator_list`:
        return he(e.smart_section_creator_listid) ?? null;
      case `discount_reason`:
        return mJ(e);
    }
  return null;
}
function GW(e, t, n, r) {
  let i = WW(e, t, r);
  return i === null
    ? wa.GetWithFallback(e.localized_subtitle, n) ||
        (!e.default_subtitle || e.default_subtitle === `#Sale_default_subtitle`
          ? ``
          : M(e.default_subtitle))
    : i && i.startsWith(`#`)
      ? M(i)
      : i;
}
var KW = `dYYkud-Jf3s-`,
  qW = `zZo1XshRYmQ-`,
  JW = `RfHJSn8AdQE-`,
  YW = `D8GFuSKNhX0-`,
  XW = `woc2JepJIek-`;
function ZW(e, t) {
  return (
    wa.GetWithFallback(e.localized_label, t) ||
    (e.default_label === `#Sale_default_label` ? `` : M(e.default_label))
  );
}
function QW(e) {
  if (E(e.section_type))
    switch (S(e)) {
      case `deck_topplayed`:
        return F.STORE_BASE_URL + `charts/steamdecktopplayed`;
    }
  return e.label_link;
}
function $W(e) {
  let t,
    n,
    r = !1;
  return (
    e.label_link_style === `button`
      ? ((t = M(`#Sale_SectionLink_BrowseAll`)), (r = !0))
      : e.label_link_style === `browseall`
        ? ((t = M(`#Sale_SectionLink_BrowseAll`)),
          (n = P(JW, `SaleSectionLabelLinkButton`)))
        : S(e) === `deck_topplayed` &&
          ((t = M(`#EventBrowse_MoreEventsBtn`)), (r = !0)),
    { strLinkButtonLabel: t, strLinkButtonClasses: n, bSmallButton: r }
  );
}
var eG = c((e) => {
  let {
      section: t,
      event: n,
      language: r,
      nHiddenCapsules: i,
      title: a,
      subtitle: o,
      bShowSeeMoreHint: s,
      bUseGamepadLinkHint: c,
      eGamepadLinkHintButton: l,
      onLinkResolved: u,
      personalizedCarousels: d,
      promotedSale: f,
    } = e,
    p = za(),
    m = vG(),
    h = f !== void 0,
    { data: g } = zW(h ? void 0 : Iq(t)),
    _ = (h ? f : g) ?? void 0,
    v = e.link || QW(t) || de(_),
    y = v && pX(v, F.STORE_BASE_URL);
  if (
    (B.useEffect(() => {
      u?.(y);
    }, [y, u]),
    t.section_type == `title_image` && t.title_image_selected === `image`)
  )
    return null;
  let b = a || UW(t, n, r, n.clanSteamID.GetAccountID(), m.eLocation, !1, d, _);
  if (!b) return null;
  let x = o || GW(t, n, r, d),
    S = (0, z.jsxs)(`div`, {
      className: P(Ae, `SaleSectionHeader`),
      style: tG(t, n, r),
      children: [
        t.test_show_on_valve_ip_only &&
          (0, z.jsx)(`div`, {
            className: `JrlXbYAw30w-`,
            children: `(VO)\xA0`,
          }),
        b,
      ],
    }),
    C = (0, z.jsx)(`div`, {
      className: P(Ae, Oe, `SaleSectionSubtitle`),
      style: nG(t, n, r),
      children: x,
    }),
    w = null;
  if ((v?.length ?? 0) > 0) {
    let {
      strLinkButtonLabel: e,
      strLinkButtonClasses: n,
      bSmallButton: r,
    } = $W(t);
    (e &&
      (w =
        p && c
          ? (0, z.jsx)(ae, { label: e, shown: !!s, button: l })
          : r
            ? (0, z.jsx)(`div`, {
                className: P(CW, YW),
                children: (0, z.jsx)(fX, {
                  url: v,
                  children: (0, z.jsx)(gt, { children: e }),
                }),
              })
            : (0, z.jsx)(fX, { url: v, className: n, children: e })),
      (S = (0, z.jsx)(fX, { url: v, bFocusable: !w, children: S })));
  }
  return (0, z.jsxs)(`div`, {
    className: P(KW, `SaleSectionLabelCtn`),
    children: [
      (0, z.jsxs)(`div`, { className: XW, children: [S, !!x && C] }),
      (0, z.jsxs)(`div`, {
        className: qW,
        children: [
          !!i &&
            (0, z.jsx)(hr, {
              className: `pL8IDIWBDg8-`,
              toolTipContent: M(`#Sale_HiddenItem_Tooltip`),
              children: (0, z.jsx)(`a`, {
                href: F.STORE_BASE_URL + `account/preferences`,
                children: Yr(
                  i == 1
                    ? `#Sale_HiddenItem_Single_Short`
                    : `#Sale_HiddenItems_Short`,
                  i,
                ),
              }),
            }),
          w,
        ],
      }),
    ],
  });
});
function tG(e, t, n) {
  return {
    fontFamily: t.jsondata.sale_font ? rG(t.jsondata.sale_font, n) : void 0,
    fontWeight: t.jsondata.sale_font_weight,
    fontSize: `${t.jsondata.sale_section_font_size}px`,
    textTransform: t.jsondata.sale_section_disable_capitalize
      ? `initial`
      : void 0,
    color: e.label_color,
  };
}
function nG(e, t, n) {
  return {
    fontFamily: t.jsondata.sale_font ? rG(t.jsondata.sale_font, n) : void 0,
    fontWeight: 300,
    fontSize: `${t.jsondata.sale_section_font_size && t.jsondata.sale_section_font_size - 3}px`,
    letterSpacing: 0,
    lineHeight: `${t.jsondata.sale_section_font_size}px`,
    textTransform: t.jsondata.sale_section_disable_capitalize
      ? `initial`
      : void 0,
    color: e.label_color,
    opacity: `50%`,
  };
}
function rG(e, t) {
  return (
    (e ||= ``),
    t === 12
      ? e.replace(`Jolly Lodger`, `New Rocker`)
      : t === 23 || t === 19 || t === 24 || t === 18 || t === 8 || t === 26
        ? e.replace(`Sigmar One`, `Play`)
        : t === 6
          ? e.replace(`Sigmar One`, `Noto Serif SC`)
          : t === 7
            ? e.replace(`Sigmar One`, `Noto Serif TC`)
            : t === 10
              ? e.replace(`Sigmar One`, `M PLUS Rounded 1c`)
              : t === 4
                ? e.replace(`Sigmar One`, `Black Han Sans`)
                : t === 9
                  ? e.replace(`Sigmar One`, `Prompt`)
                  : e
  );
}
function iG(e, t, n, r, i) {
  let a = UW(t, r, n, r.clanSteamID.GetAccountID(), e);
  if (a) return a;
  let o = M(`#Sale_Section_Header`, i + 1),
    s = `#Sale_Section_Type_` + (t?.section_type || `unknowntype`),
    c = M(s);
  if (c !== s) return `${o} (${c})`;
}
function aG(e, t, n) {
  return `linear-gradient(${n ?? 0}deg, ${e || `transparent`} 0%, ${t || `transparent`} 100%)`;
}
function oG(e) {
  return aG(
    e.background_gradient_bottom,
    e.background_gradient_top,
    e.background_gradient_angle,
  );
}
function sG(e, t, n) {
  if (e.disable_background) return { paddingLeft: 0, paddingRight: 0 };
  let r = ``;
  if (e.background_image) {
    let n = C.GenerateURLFromHashAndExt(t.clanSteamID, e.background_image);
    r += `,url(${n})`;
  }
  return e.background_gradient_bottom ||
    e.background_gradient_top ||
    r.length > 0 ||
    e.background_repeat ||
    e.border_color ||
    e.border_width
    ? {
        backgroundImage: oG(e) + r,
        backgroundRepeat: e.background_repeat,
        backgroundSize: e.background_repeat == `coverBlur` ? `cover` : ``,
        outlineStyle: e.border_color && e.border_width ? `solid` : void 0,
        outlineColor: e.border_color,
        outlineWidth: e.border_width ? `${e.border_width}px` : void 0,
      }
    : {};
}
function cG(e, t) {
  return e
    ? e.disable_background && !t
      ? { paddingLeft: 0, paddingRight: 0 }
      : e.background_gradient_bottom ||
          e.background_gradient_top ||
          e.background_repeat ||
          e.border_color ||
          e.border_width
        ? {
            background: oG(e),
            backgroundRepeat: e.background_repeat,
            outlineStyle: e.border_color && e.border_width ? `solid` : void 0,
            outlineColor: e.border_color,
            outlineWidth: e.border_width ? `${e.border_width}px` : void 0,
          }
        : {}
    : {};
}
function lG(e) {
  let { closeModal: t, strDescOverride: n } = e;
  return (0, z.jsx)(Gn, {
    strTitle: fU.Localize(`#LoginRedirect_Dialog_Title`),
    strDescription: n || fU.Localize(`#LoginRedirect_Dialog_Description`),
    onCancel: t,
    strOKButtonText: L.Localize(`#Button_OK`),
    onOK: () => {
      (ge(), t());
    },
  });
}
function uG(e) {
  let [t, n, r] = na();
  return {
    elDialogElement: (0, z.jsx)(Qt, {
      active: t,
      children: (0, z.jsx)(lG, { closeModal: r, strDescOverride: e }),
    }),
    fnShowLogonDialog: n,
  };
}
function dG(e) {
  let { label: t, strDialogDesc: n } = e,
    { elDialogElement: r, fnShowLogonDialog: i } = uG(n);
  return (0, z.jsxs)(z.Fragment, {
    children: [
      (0, z.jsx)(cn, {
        onClick: i,
        children: t || L.Localize(`#Login_SignIn`),
      }),
      r,
    ],
  });
}
function fG(e, t = {}) {
  let n = S(e);
  return !!(
    e.section_type == `discoveryqueue` ||
    e.section_type == `dlc_for_you` ||
    e.section_type == `claim_item` ||
    (E(e.section_type) &&
      D(e) &&
      (n == `wishlist` ||
        n == `interactive_recommender` ||
        n == `personalized_carousel` ||
        n == `dlc_music_onsale` ||
        n == `ir_subscription` ||
        ((n == `deck_compatibility` || n == `frame_compatibility`) &&
          e.smart_section_data_source != `popularity`) ||
        (n == `wishlist_onsale` && !t.bHideWishlist) ||
        (n == `dlc_onsale` && !t.bHideDLC) ||
        (n == `interactive_recommender_onsale` && !t.bHideIRList)))
  );
}
function pG(e) {
  let { section: t, event: n } = e,
    r = za();
  return (0, z.jsxs)(sr, {
    className: vU,
    style: sG(t, n, r),
    children: [
      (0, z.jsx)(eG, { ...e }),
      (0, z.jsxs)(sr, {
        className: EU,
        children: [M(`#SalePage_LoginPrompt`), (0, z.jsx)(mG, {})],
      }),
    ],
  });
}
function mG() {
  return (0, z.jsx)(`button`, {
    onClick: () => ge(),
    className: DU,
    children: M(`#Login_SignIn`),
  });
}
var hG = { eLocation: 0 },
  gG = B.createContext(hG);
function _G(e) {
  let { children: t, location: n } = e;
  return (0, z.jsx)(gG.Provider, {
    value: { ...hG, eLocation: n ?? 0 },
    children: t,
  });
}
function vG() {
  return B.useContext(gG);
}
function yG() {
  return vG().eLocation == 2;
}
function bG() {
  let e = vG();
  return e.eLocation == 2 || e.eLocation == 1;
}
async function xG(e, t) {
  let n = Ba(qt.STORE_BASE_URL, t, Wa.country_code);
  return (await (await fetch(n)).json()).rgFollowedApps || [];
}
function SG() {
  let e = Pn(),
    t = Wa.accountid;
  return _(CG(e, t));
}
function CG(e, t) {
  return {
    queryKey: EG(t),
    queryFn: async () => {
      if (!t) return new Set();
      let n = await xG(e, t);
      return new Set(n);
    },
    staleTime: 6e5,
  };
}
function wG(e) {
  let { data: t } = SG();
  return t === void 0 || e == null ? void 0 : t.has(e);
}
function TG() {
  let e = b(),
    t = Wa.accountid;
  return (n, r) => {
    e.setQueryData(EG(t), (e) => {
      if (!e) return;
      let t = new Set(e);
      if (r) for (let e of r) t.delete(e);
      if (n) for (let e of n) t.add(e);
      return t;
    });
  };
}
function EG(e) {
  return [`AccountFollowApps`, e ?? 0];
}
function DG(e, t, n) {
  let r = TG(),
    i = Wa.accountid;
  return s({
    mutationKey: [`useUpdateAppFollow`, e, i, t],
    mutationFn: async () => {
      if (e == null) return;
      let r = qt.STORE_BASE_URL + `explore/followgame`,
        i = new FormData();
      (i.append(`appid`, `` + e),
        i.append(`sessionid`, at()),
        t || i.append(`unfollow`, `1`),
        n && i.append(`snr`, n));
      let a = await fetch(r, {
        method: `POST`,
        body: i,
        credentials: `include`,
      });
      if (!a.ok)
        throw Error(
          `Follow App ${t ? `add` : `remove`} of appid ${e} failed (${a.status})`,
        );
    },
    onMutate: () => {
      e != null && r(t ? [e] : void 0, t ? void 0 : [e]);
    },
    onError: () => {
      e != null && r(t ? void 0 : [e], t ? [e] : void 0);
    },
    onSuccess: () => {
      Xe();
    },
  });
}
var OG = `VULTMp1PCTw-`,
  kG = `_2vLXBykr6zc-`;
function AG(e) {
  let { id: t, snr: n, classOverride: r } = e,
    [i, a] = (0, B.useState)(!1),
    o = Se(`GameHoverIgnoreButton`),
    { elDialogElement: s, fnShowLogonDialog: c } = uG(),
    l = t && `appid` in t ? t.appid : void 0,
    u = ma(l),
    { mutateAsync: d } = oe(l, !u, n),
    f = t && `appid` in t && Yn.Get().BIsGameIgnored(t.appid);
  return (0, z.jsxs)(sr, {
    className: P(OG, r),
    onClick: async (e) => {
      (e.preventDefault(),
        e.stopPropagation(),
        Wa.logged_in
          ? t && `appid` in t && (a(!0), await d(), o.token.reason || a(!1))
          : c());
    },
    children: [
      (0, z.jsx)(Mi, {}),
      (0, z.jsx)(`div`, {
        className: P(kG, i && `vyz9N2LpdMs-`),
        children: M(f ? `#Sale_RemoveFromIgnored` : `#Sale_Ignore`),
      }),
      s,
    ],
  });
}
async function jG(e, t) {
  let n = Ba(qt.STORE_BASE_URL, t, Wa.country_code),
    r = await (await fetch(n)).json(),
    i = new Set();
  (r.rgCreatorsIgnored?.forEach((e) => i.add(e)),
    r.rgCreatorsFollowed?.forEach((e) => i.add(e)));
  let a = new Set();
  return (
    r.rgCreatorsIgnored?.forEach((e) => a.add(e)),
    [
      ...(r.rgCuratorsIgnored ?? []),
      ...(r.rgCurators
        ? Object.values(r.rgCurators ?? {}).map((e) => e.clanid)
        : []),
    ].map((e) => {
      let t = a.has(e);
      return { clanid: e, ignored: t, followed: !t, is_creator: i.has(e) };
    })
  );
}
function MG() {
  let e = Pn(),
    t = Tn.accountid;
  return _(NG(e, t));
}
function NG(e, t) {
  return {
    queryKey: zG(t),
    queryFn: async () => {
      let n = new Map();
      if (t)
        try {
          (await jG(e, t)).forEach((e) => n.set(e.clanid, e));
        } catch (e) {
          console.error(`GetCuratorAffinityQuery`, e);
        }
      return n;
    },
    enabled: !!t,
  };
}
function PG(e) {
  let { data: t } = MG();
  return t === void 0 || e == null ? void 0 : !!t.get(e)?.followed;
}
function FG(e) {
  let { data: t } = MG();
  return t === void 0 || e == null ? void 0 : !!t.get(e)?.ignored;
}
function IG() {
  return F.EREALM != Xi.k_ESteamRealmChina;
}
function LG() {
  return F.EREALM != Xi.k_ESteamRealmChina;
}
function RG() {
  let e = b(),
    t = Tn.accountid;
  return (n, r, i, a) => {
    e.setQueryData(zG(t), (e) => {
      if (!e) return;
      let t = new Map(e);
      return (
        n?.forEach((e) => {
          t.has(e.clanAccountID)
            ? (t.get(e.clanAccountID).followed = !0)
            : t.set(e.clanAccountID, {
                clanid: e.clanAccountID,
                followed: !0,
                ignored: !1,
                is_creator: !1,
              });
        }),
        r?.forEach((e) => {
          t.has(e.clanAccountID)
            ? (t.get(e.clanAccountID).ignored = !0)
            : t.set(e.clanAccountID, {
                clanid: e.clanAccountID,
                followed: !1,
                ignored: !0,
                is_creator: !1,
              });
        }),
        i?.forEach((e) => t.delete(e.clanAccountID)),
        a?.forEach((e) => {
          let n = t.get(e.clanAccountID);
          n && (n.is_creator = !0);
        }),
        t
      );
    });
  };
}
function zG(e) {
  return [`CuratorAffinityQueryKey`, e ?? 0];
}
var BG = (function (e) {
  return (
    (e[(e.k_ECuratorFollow = 1)] = `k_ECuratorFollow`),
    (e[(e.k_ECuratorUnfollow = 2)] = `k_ECuratorUnfollow`),
    (e[(e.k_ECuratorIgnore = 3)] = `k_ECuratorIgnore`),
    (e[(e.k_ECuratorUnignore = 4)] = `k_ECuratorUnignore`),
    e
  );
})({});
function VG(e, t) {
  let n = RG(),
    r = Wa.accountid;
  return s({
    mutationKey: [`useUpdateCuratorAffinity`, e, r, t],
    mutationFn: async () => {
      if (e == null) return !1;
      let n = t == BG.k_ECuratorFollow || t == BG.k_ECuratorUnfollow,
        r = t == BG.k_ECuratorFollow || t == BG.k_ECuratorIgnore,
        i = `${qt.STORE_BASE_URL}curators/${n ? `ajaxfollow/` : `ajaxignore/`}`,
        a = new FormData();
      (a.append(`clanid`, `` + e),
        a.append(`sessionid`, at()),
        a.append(n ? `follow` : `ignore`, r ? `1` : `0`));
      let o = await fetch(i, {
          method: `POST`,
          body: a,
          credentials: `include`,
        }),
        s = await o.json();
      if (!o.ok)
        throw Error(
          `Curator Affinity: ${n ? `Follow` : `Ignore`} Currator ${r ? `add` : `remove`} failed (${o.status} / ${s.msg})`,
        );
      return s.is_creator;
    },
    onMutate: () => {
      if (e != null) {
        let r = t == BG.k_ECuratorUnfollow || t == BG.k_ECuratorUnignore;
        n(
          t == BG.k_ECuratorFollow ? [{ clanAccountID: e }] : void 0,
          t == BG.k_ECuratorIgnore ? [{ clanAccountID: e }] : void 0,
          r ? [{ clanAccountID: e }] : void 0,
        );
      }
    },
    onError: (r) => {
      if (e != null) {
        let i = t == BG.k_ECuratorFollow || t == BG.k_ECuratorIgnore;
        n(
          t == BG.k_ECuratorUnfollow ? [{ clanAccountID: e }] : void 0,
          t == BG.k_ECuratorUnignore ? [{ clanAccountID: e }] : void 0,
          i ? [{ clanAccountID: e }] : void 0,
          r ? [{ clanAccountID: e, is_creator: !0 }] : void 0,
        );
      }
    },
    onSuccess: (t) => {
      (t &&
        e &&
        n(void 0, void 0, void 0, [{ clanAccountID: e, is_creator: !0 }]),
        Xe());
    },
  });
}
var HG = `QOSk1wMadGg-`,
  UG = `DH1jwyMHeXo-`,
  WG = `J5g1CfUd95U-`,
  GG = `_3IPvWkyhZzM-`,
  KG = `jB1S5EvgUjI-`,
  qG = `iWO-8zu8RAA-`,
  JG = `MTgAGoNV5vg-`,
  YG = `LEvP9jHHfL8-`,
  XG = `K9ZawxnkJcI-`,
  ZG = `OlPIY4AN-5s-`,
  QG = `_7UT3Pb65ni0-`,
  $G = `sT74IdnPxY8-`,
  eK = `ZTz7p5tpqNU-`,
  tK = `ct7kvDppls0-`,
  nK = `SG9Xn5tF5a0-`,
  rK = `clYVRh6K2Ig-`,
  iK = `k6MwDwdCJTU-`,
  aK = `mnFUxHcas-0-`,
  oK = `_6lWvo8crYSU-`,
  sK = `r3PgsXSGPho-`,
  cK = `EWCiFLRR-T8-`,
  lK = `GEroszngeLM-`,
  uK = (e) => {
    let t = F.HELP_BASE_URL + `wizard/HelpWithLimitedAccount`;
    return (0, z.jsx)(Gn, {
      strTitle: M(`#Informational_Message`),
      onCancel: e.closeModal,
      onOK: e.closeModal,
      bAlertDialog: !0,
      children: (0, z.jsx)(`div`, {
        children: Yr(
          e.strTokenOverride || `#User_LimitedAccount`,
          (0, z.jsx)(`a`, {
            href: t,
            target: F.IN_CLIENT ? void 0 : `_blank`,
            rel: `noopener noreferrer`,
            children: M(`#User_LimitedAccount_UrlInfo`),
          }),
        ),
      }),
    });
  },
  dK = (e) => {
    let {
        className: t,
        bIgnored: n,
        bApplyingFollowing: r,
        bFollowing: i,
        onFollowClick: a,
        followType: o,
      } = e,
      { elDialogElement: s, fnShowLogonDialog: c } = uG();
    if (!IG()) return null;
    let l = null;
    switch (o) {
      case `app`:
        l = M(`#text_store_follow_desc`);
        break;
      case `creatorhome`:
        l = M(`#CreatorHome_Follow_tooltip`);
        break;
      case `steamcurator`:
        l = M(`#steam_curator_follow_ttip`);
        break;
      case `group`:
        l = M(`#steam_group_follow_ttip`);
    }
    return l
      ? (0, z.jsxs)(z.Fragment, {
          children: [
            (0, z.jsx)(Si, {
              toolTipContent: !n && !i ? l : void 0,
              children: (0, z.jsxs)(jt, {
                className: P(ke, sK, `FollowButton`, t, i ? `Followed` : ``),
                onClick: () => {
                  Tn.logged_in ? a() : c();
                },
                children: [
                  r && (0, z.jsx)(Me, { size: 15 }),
                  !r && (i || n) && (0, z.jsx)(Ge, {}),
                  (0, z.jsx)(`div`, {
                    className: P(cK, `FollowBtnText`),
                    children:
                      !r &&
                      M(
                        i
                          ? `#Button_Followed`
                          : n
                            ? `#Button_Ignored`
                            : `#Button_Follow`,
                      ),
                  }),
                ],
              }),
            }),
            s,
          ],
        })
      : (console.error(`CommonFollowButton unexpected type`, o), null);
  };
function fK(e) {
  let {
      followType: t,
      fnSuccessCallback: n,
      clanAccountID: r,
      className: i,
    } = e,
    [a, o] = B.useState(!1),
    { data: s } = ue(t ? void 0 : r),
    c = PG(r),
    l = FG(r),
    { mutateAsync: u } = VG(r, c ? BG.k_ECuratorUnfollow : BG.k_ECuratorFollow),
    [d, f, p] = na(),
    m = B.useCallback(async () => {
      c != null && (o(!0), await u(), o(!1), n?.(c));
    }, [c, n, u]);
  return (0, z.jsxs)(z.Fragment, {
    children: [
      (0, z.jsx)(dK, {
        className: i,
        bIgnored: !!l,
        bFollowing: !!c,
        bApplyingFollowing: a,
        onFollowClick: () => {
          Tn.is_limited ? f() : m();
        },
        followType: t ?? (s?.is_creator_home ? `creatorhome` : `steamcurator`),
      }),
      (0, z.jsx)(Qt, {
        active: d,
        children: (0, z.jsx)(uK, { closeModal: p }),
      }),
    ],
  });
}
function pK(e) {
  let { appid: t, className: n } = e,
    [r, i] = B.useState(!1),
    a = wG(t),
    o = ma(t),
    s = bn(),
    c = st.GetSNRLinkParam(s),
    { mutateAsync: l } = DG(t, !a, c),
    u = B.useCallback(async () => {
      (i(!0), await l(), i(!1));
    }, [l]);
  return (0, z.jsx)(dK, {
    className: n,
    bIgnored: !!o,
    bFollowing: !!a,
    bApplyingFollowing: r,
    onFollowClick: u,
    followType: `app`,
  });
}
function mK(e) {
  let {
      nCreatorAccountID: t,
      classOverride: n,
      styleOverride: r,
      followType: i,
    } = e,
    { data: a } = ue(t),
    { data: o } = io(t);
  if (!a || !o) return null;
  let s = a.avatar_medium_url || a.avatar_full_url;
  return (
    (s ||= je(void 0, `medium`, `web`)),
    (0, z.jsxs)(`div`, {
      className: P(bl, n),
      style: r,
      children: [
        (0, z.jsx)(`a`, {
          href: so(o, `developer`),
          children: (0, z.jsx)(`img`, { src: s, alt: a.group_name }),
        }),
        (0, z.jsx)(fK, { clanAccountID: t, followType: i }),
      ],
    })
  );
}
var hK = 5500,
  gK = 2e3,
  _K = 10;
function vK(e, t) {
  return e && t && t.main_capsule
    ? {
        stringifyID: `maincap_${e.id}_${e.item_type}`,
        rctImage: (0, z.jsx)(
          `img`,
          {
            className: Xc,
            loading: `lazy`,
            src: Er(t, `main_capsule`),
            alt: e.name,
          },
          `fallback`,
        ),
        nDurationMs: gK,
      }
    : null;
}
function yK(e, t) {
  return {
    stringifyID: `vid_${Je(e)}`,
    rctImage: (0, z.jsx)(se, { id: e, active: !0 }),
    nDurationMs: hK,
  };
}
function bK(e) {
  let t = dt(e);
  return Un(e) ? void 0 : t;
}
function xK(e, t, n, r) {
  return n.slice(0, r).map((n, r) => {
    let i = ea(n, `1920x1080`);
    return {
      stringifyID: `screen${r}_${Je(e)}`,
      rctImage: (0, z.jsx)(
        `img`,
        {
          className: Xc,
          loading: `lazy`,
          src: i,
          alt: `${t}'s screenshot ${r + 1}`,
        },
        i,
      ),
      nDurationMs: gK,
    };
  });
}
function SK(e, t, n, r, i) {
  let a = [];
  if (
    (i && a.push(yK(e, i)),
    r && r.length > 0 && a.push(...xK(e, t.name, r, _K)),
    a.length == 0 && n && n.main_capsule)
  ) {
    let e = vK(t, n);
    e && a.push(e);
  }
  return (e && a.length, a);
}
function CK(e, t, n, r, i, a) {
  let o = [];
  (a && o.push(yK(t, a)), r && r.length > 0 && o.push(...xK(e, n.name, r, _K)));
  let s = _K - (r?.length || 0);
  return (
    s > 0 && i && i.length > 0 && o.push(...xK(e, n.name, i, s)),
    e && o.length,
    o
  );
}
function wK(e) {
  return (0, z.jsx)(`img`, {
    className: Xc,
    loading: `lazy`,
    src: Aa(xe),
    alt: `default`,
  });
}
function TK(e) {
  let { id: t } = e,
    { data: n } = hi(t);
  if (!n || n.unvailable_for_country_restriction || !n.visible)
    return (0, z.jsx)(`div`, {
      className: Yc,
      children: (0, z.jsx)(wK, {}, `default`),
    });
  let r = n.item_type,
    i = n.type;
  return r == 2 || r == 1
    ? (0, z.jsx)(kK, { includeAppIDs: n.included_appids })
    : (i == 1 || i == 12) && n.related_items && n.related_items.parent_appid
      ? (0, z.jsx)(DK, {
          demoItemDefaultInfo: n,
          parentAppID: n.related_items.parent_appid,
        })
      : (0, z.jsx)(EK, { storeItemDefaultData: n });
}
function EK(e) {
  let { storeItemDefaultData: t } = e,
    n = Oa(t),
    r = bK(n),
    { data: i } = qr(n),
    a = Hi(n),
    o = (0, B.useMemo)(() => SK(n, t, i, a, r), [n, a, r, i, t]);
  return (0, z.jsx)(AK, { rgTrailerAndImages: o });
}
function DK(e) {
  let { demoItemDefaultInfo: t, parentAppID: n } = e,
    r = Oa(t);
  return bK(r)
    ? (0, z.jsx)(EK, { storeItemDefaultData: t })
    : (0, z.jsx)(OK, { demoID: r, demoItemDefaultInfo: t, parentAppID: n });
}
function OK(e) {
  let { parentAppID: t, demoID: n, demoItemDefaultInfo: r } = e,
    i = A(t),
    a = Hi(n),
    o = Hi(i),
    s = bK(i),
    c = (0, B.useMemo)(() => CK(n, i, r, a, o, s), [n, i, r, s, a, o]);
  return (0, z.jsx)(AK, { rgTrailerAndImages: c });
}
function kK(e) {
  let { includeAppIDs: t } = e,
    n = Ua(),
    r = l({ queries: t.map((e) => Dt(n, { appid: e })) }),
    i = l({ queries: t.map((e) => St(n, { appid: e })) }),
    a = (0, B.useMemo)(
      () =>
        r
          .map((e, t) => {
            let n = i[t].data,
              r = e.data;
            return vK(n, r);
          })
          .filter((e) => !!e),
      [r, i],
    );
  return (0, z.jsx)(AK, { rgTrailerAndImages: a });
}
function AK(e) {
  let { rgTrailerAndImages: t } = e,
    n = (0, B.useRef)(0),
    r = Le(),
    [i] = B.useState(new yr()),
    a = (0, B.useCallback)(
      (e = !1) => {
        if ((e && (n.current = 0), t?.length > 0)) {
          let e = t[n.current].nDurationMs;
          i.Schedule(e, () => {
            let e = n.current;
            ((n.current = (n.current + 1) % t.length),
              e != n.current && (a(), r()));
          });
        }
      },
      [t, i, r],
    );
  return (
    (0, B.useEffect)(() => (t.length > 0 && a(), () => i.Cancel()), [t, a, i]),
    (0, z.jsx)(`div`, {
      className: Yc,
      children: t?.map((e, t) =>
        (0, z.jsx)(
          `div`,
          {
            className: P({ [Xc]: !0, [Zc]: t != n.current }),
            children: e.rctImage,
          },
          `e-` + t + `-` + e.stringifyID,
        ),
      ),
    })
  );
}
var jK = `ghYXSqVPJ-U-`,
  MK = `lx1fe7xI0bg-`,
  NK = `ARp2qEoElPE-`,
  PK = `DwDon-U2yLI-`,
  FK = 150,
  IK = B.createContext(void 0);
function LK() {
  return B.useContext(IK);
}
function RK(e) {
  let {
      hoverContent: t,
      hoverProps: n,
      nDelayShowMs: r,
      nWidthMultiplier: i,
      children: a,
      className: o,
    } = e,
    s = za(),
    c = ye(),
    l = !s && !c,
    [u, d] = B.useState(!1),
    [f, p] = B.useState(void 0),
    m = (e) => {
      (d(!0), p(e.currentTarget));
    },
    h = () => d(!1),
    g = B.useCallback(() => d(!1), []);
  return (0, z.jsxs)(`div`, {
    "data-key": `hover div`,
    role: `button`,
    tabIndex: 0,
    className: P(jK, o),
    "data-hovered": u || void 0,
    onMouseEnter: m,
    onMouseLeave: h,
    onTouchStart: () => d(!1),
    onKeyDown: (e) => {
      e.keyCode == 27 && (d(!1), e.preventDefault(), e.stopPropagation());
    },
    children: [
      l &&
        f &&
        (0, z.jsx)(IK.Provider, {
          value: g,
          children: (0, z.jsx)(zK, {
            visible: u,
            target: f,
            nDelayShowMs: r,
            nWidthMultiplier: i,
            hoverProps: n,
            children: t,
          }),
        }),
      (0, z.jsx)(va, { children: a }),
    ],
  });
}
function zK(e) {
  let {
      hoverProps: t,
      nDelayShowMs: n = FK,
      nWidthMultiplier: r = 1.15,
      target: i,
      visible: a,
      children: o,
    } = e,
    [s, c] = B.useState(a);
  if (
    (B.useEffect(() => {
      if (a) {
        if (n) {
          let e = window.setTimeout(() => c(!0), n);
          return () => window.clearTimeout(e);
        }
        c(!0);
      } else {
        if (zi()) return;
        c(!1);
      }
    }, [a]),
    B.useEffect(() => {
      if (!s) return;
      let e = i.ownerDocument.defaultView;
      if (e) {
        let t = e.scrollY,
          n = () => {
            Math.abs(e.scrollY - t) > 50 && c(!1);
          };
        return (
          window.addEventListener(`scroll`, n),
          () => window.removeEventListener(`scroll`, n)
        );
      }
      return () => {};
    }, [s, i?.ownerDocument.defaultView]),
    !i || !o || !s)
  )
    return null;
  let l = i.clientWidth < 200 ? `8px` : `10px`,
    u = {
      direction: `overlay-center`,
      bEnablePointerEvents: !0,
      ...(t || {}),
      style: {
        zIndex: 98,
        width: i.clientWidth * r,
        fontSize: l,
        minHeight: VK() == `hiding` ? void 0 : 300,
        height: VK() == `hiding` ? i.clientWidth * 1.15 * (125 / 184) : void 0,
        ...t?.style,
      },
      target: i,
    };
  return (0, z.jsx)(BK, {
    hoverProps: u,
    children: (0, z.jsx)(va, { children: o }),
  });
}
function BK(e) {
  let { hoverProps: t, children: n } = e,
    r = B.useCallback((e) => e?.focus(), []);
  return (0, z.jsx)(Sr, {
    ...t,
    children: (0, z.jsx)(Ne, {
      timeout: 500,
      in: !0,
      appear: !0,
      classNames: { appearActive: P(NK, $c), enterDone: P(PK, el) },
      children: (e) =>
        (0, z.jsx)(`div`, {
          ref: Gr(e, r),
          className: MK,
          tabIndex: -1,
          children: n,
        }),
    }),
  });
}
function VK() {
  return window.sessionStorage?.getItem(HK) || `default`;
}
var HK = `DEBUG_UseNewGameHover`;
function UK(e) {
  window.sessionStorage.setItem(HK, e);
}
window.SetHoverPresentation = UK;
var WK = B.createContext(void 0);
function GK() {
  return B.useContext(WK);
}
function KK(e, t, n, r) {
  return r === void 0 || n.length <= 1 || !w(e, t, void 0)
    ? n
    : qK(t, n, r, t.random_order_top_x ?? 0);
}
function qK(e, t, n, r = 0) {
  return rt([...t], r, ir(n + (e.unique_id ?? 0)));
}
function JK(e, t, n, r) {
  return t.length <= n
    ? t
    : r === void 0
      ? t.slice(0, n)
      : qK(e, t, r).slice(0, n);
}
var YK = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.count || He(e.M()),
        V.Message.initialize(this, t, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            count: { n: 1, br: N.readInt32, bw: Ut.writeInt32 },
            additional_source_items: { n: 2, c: Ri, r: !0, q: !0 },
            short_term: { n: 3, br: N.readBool, bw: Ut.writeBool },
            on_sale_only: { n: 4, br: N.readBool, bw: Ut.writeBool },
            context: { n: 5, c: kn },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= sn(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return Ot(e.M(), t, n);
    }
    static fromObject(t) {
      return Jt(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return Jr(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      ft(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreRecommendations_GetPackagePurchaseRecommendations_Request`;
    }
  },
  XK = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.recommendations || He(e.M()),
        V.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { recommendations: { n: 1, c: ZK, r: !0, q: !0 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= sn(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return Ot(e.M(), t, n);
    }
    static fromObject(t) {
      return Jt(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return Jr(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      ft(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreRecommendations_GetPackagePurchaseRecommendations_Response`;
    }
  },
  ZK = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.item_id || He(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            item_id: { n: 1, c: Ri },
            weight: { n: 2, br: N.readFloat, bw: Ut.writeFloat },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= sn(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return Ot(e.M(), t, n);
    }
    static fromObject(t) {
      return Jt(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return Jr(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      ft(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreRecommendations_GetPackagePurchaseRecommendations_Response_Recommendation`;
    }
  },
  QK = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.count || He(e.M()),
        V.Message.initialize(this, t, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            count: { n: 1, br: N.readInt32, bw: Ut.writeInt32 },
            item_ids: { n: 2, c: Ri, r: !0, q: !0 },
            short_term: { n: 3, br: N.readBool, bw: Ut.writeBool },
            on_sale_only: { n: 4, br: N.readBool, bw: Ut.writeBool },
            context: { n: 5, c: kn },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= sn(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return Ot(e.M(), t, n);
    }
    static fromObject(t) {
      return Jt(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return Jr(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      ft(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreRecommendations_GetPackagePurchaseRecommendationsForItems_Request`;
    }
  },
  $K = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.recommendations || He(e.M()),
        V.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { recommendations: { n: 1, c: eq, r: !0, q: !0 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= sn(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return Ot(e.M(), t, n);
    }
    static fromObject(t) {
      return Jt(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return Jr(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      ft(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreRecommendations_GetPackagePurchaseRecommendationsForItems_Response`;
    }
  },
  eq = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.item_id || He(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            item_id: { n: 1, c: Ri },
            weight: { n: 2, br: N.readFloat, bw: Ut.writeFloat },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= sn(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return Ot(e.M(), t, n);
    }
    static fromObject(t) {
      return Jt(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return Jr(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      ft(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreRecommendations_GetPackagePurchaseRecommendationsForItems_Response_Recommendation`;
    }
  },
  tq = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.start || He(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            start: { n: 1, br: N.readUint32, bw: Ut.writeUint32 },
            count: { n: 2, br: N.readUint32, bw: Ut.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= sn(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return Ot(e.M(), t, n);
    }
    static fromObject(t) {
      return Jt(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return Jr(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      ft(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreRecommendations_GetLiveSales_Request`;
    }
  },
  nq = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.sales || He(e.M()),
        V.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            sales: { n: 1, c: rq, r: !0, q: !0 },
            total_count: { n: 2, br: N.readUint32, bw: Ut.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= sn(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return Ot(e.M(), t, n);
    }
    static fromObject(t) {
      return Jt(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return Jr(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      ft(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreRecommendations_GetLiveSales_Response`;
    }
  },
  rq = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.clan_account_id || He(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            clan_account_id: { n: 1, br: N.readUint32, bw: Ut.writeUint32 },
            clan_event_gid: {
              n: 2,
              br: N.readFixed64String,
              bw: Ut.writeFixed64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= sn(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return Ot(e.M(), t, n);
    }
    static fromObject(t) {
      return Jt(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return Jr(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      ft(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreRecommendations_GetLiveSales_Response_Sale`;
    }
  },
  iq;
(function (e) {
  function t(e, t, n) {
    return e.SendMsg(
      `StoreRecommendations.GetPackagePurchaseRecommendations#1`,
      qn(YK, t, n),
      XK,
      { bConstMethod: !0, ePrivilege: 1 },
    );
  }
  e.GetPackagePurchaseRecommendations = t;
  function n(e, t, n) {
    return e.SendMsg(
      `StoreRecommendations.GetPackagePurchaseRecommendationsForItems#1`,
      qn(QK, t, n),
      $K,
      { bConstMethod: !0, ePrivilege: 0, eWebAPIKeyRequirement: 1 },
    );
  }
  e.GetPackagePurchaseRecommendationsForItems = n;
  function r(e, t, n) {
    return e.SendMsg(`StoreRecommendations.GetLiveSales#1`, qn(tq, t, n), nq, {
      bConstMethod: !0,
      ePrivilege: 0,
      eWebAPIKeyRequirement: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  e.GetLiveSales = r;
})((iq ||= {}));
var aq = `saleaction/recommendeddiscounts`,
  oq = { nFullCount: 6, nMiniCount: 6, nExtraCount: 4, nReasonListCount: 30 };
function sq(e) {
  let t = new URLSearchParams(),
    { contentHub: n, shape: r } = e;
  return (
    t.set(`full`, String(r.nFullCount)),
    t.set(`mini`, String(r.nMiniCount)),
    t.set(`extra`, String(r.nExtraCount)),
    t.set(`reason_list`, String(r.nReasonListCount)),
    r.rgExcludeCarouselReasons?.length &&
      t.set(`exclude_carousel`, r.rgExcludeCarouselReasons.join(`,`)),
    r.rgExcludeListReasons?.length &&
      t.set(`exclude_list`, r.rgExcludeListReasons.join(`,`)),
    n &&
      (t.set(`hub_type`, n.strHubType),
      n.strCategory && t.set(`hub_category`, n.strCategory),
      n.nTagID && t.set(`hub_tagid`, String(n.nTagID))),
    t.toString()
  );
}
async function cq(e, t, n) {
  let r = sq(n),
    i = `${F.STORE_BASE_URL}${aq}${r ? `?${r}` : ``}`,
    a = await fetch(i, { credentials: `include` });
  if (!a.ok) throw Error(`${i} answered ${a.status}`);
  let o = await a.json();
  if (o?.success !== 1 || !o.discounts)
    throw Error(`${i} answered EResult ${o?.success}`);
  return o.discounts;
}
var lq = 6e5;
function uq(e, t, n, r, i = oq) {
  return {
    queryKey: [
      `RecommendedDiscounts`,
      n ?? 0,
      t.country,
      r ? JSON.stringify(r) : null,
      JSON.stringify(i),
    ],
    queryFn: () => cq(e, t.country, { contentHub: r, shape: i }),
    staleTime: lq,
  };
}
function dq(e, t) {
  return e.rgReasonLists.find((e) => e.eReason === t)?.rgAppIDs ?? [];
}
async function fq(e, t) {
  let n = Ba(F.STORE_BASE_URL, t, Tn.country_code);
  return ((await (await fetch(n)).json()).rgRecommendedApps ?? []).map(Number);
}
function pq() {
  let e = Pn(),
    t = Tn.accountid;
  return _(mq(e, t));
}
function mq(e, t) {
  return {
    queryKey: hq(t),
    queryFn: async () => (t ? fq(e, t) : []),
    staleTime: 6e5,
  };
}
function hq(e) {
  return [`AccountRecommendedApps`, e ?? 0];
}
var gq = 100;
function _q(e, t, n, r, i = 1) {
  return {
    queryKey: [`AccountRecommendedAppsOnSale`, r ?? 0, n.cacheScope ?? ``, i],
    queryFn: async () => {
      if (!r) return [];
      let a = (await e.fetchQuery(mq(t, r))).slice(0, gq),
        o = await Promise.all(a.map((t) => e.fetchQuery(St(n, { appid: t }))));
      return a.filter(
        (e, t) => (o[t]?.best_purchase_option?.discount_pct ?? 0) >= i,
      );
    },
    staleTime: 6e5,
  };
}
var vq = [
    {
      label: `#Sale_BrowserSortOption_NewAndTrending`,
      flavor: `newandtrending`,
      tooltip: `#Sale_BrowserSortOption_NewAndTrending_ttip`,
    },
    {
      label: `#Sale_BrowserSortOption_TopWishlisted`,
      flavor: `topwishlisted`,
      tooltip: `#Sale_BrowserSortOption_TopWishlisted_ttip`,
    },
    {
      label: `#Sale_BrowserSortOption_TrendingWishlisted`,
      flavor: `trendingwishlisted`,
      tooltip: `#Sale_BrowserSortOption_TrendingWishlisted_ttip`,
    },
    {
      label: `#Sale_BrowserSortOption_PopularUpcoming`,
      flavor: `popularcomingsoon`,
      tooltip: `#Sale_BrowserSortOption_PopularUpcoming_ttip`,
    },
    {
      label: `#Sale_BrowserSortOption_MostPlayedDemo`,
      flavor: `mostplayeddemo`,
      tooltip: `#Sale_BrowserSortOption_MostPlayedDemo_ttip`,
    },
    {
      label: `#Sale_BrowserSortOption_DailyActiveUserDemo`,
      flavor: `dailyactiveuserdemo`,
      tooltip: `#Sale_BrowserSortOption_DailyActiveUserDemo_ttip`,
    },
    {
      label: `#Sale_BrowserSortOption_PlayedNowDemo`,
      flavor: `playednowdemo`,
      tooltip: `#Sale_BrowserSortOption_PlayedNowDemo_ttip`,
    },
    {
      label: `#Sale_BrowserSortOption_RecentlyReleased`,
      flavor: `recentlyreleased`,
      tooltip: `#Sale_BrowserSortOption_RecentlyReleased_ttip`,
    },
    {
      label: `#Sale_BrowserSortOption_PopularPurchased`,
      flavor: `popularpurchased`,
      tooltip: `#Sale_BrowserSortOption_PopularPurchased_ttip`,
    },
    {
      label: `#Sale_BrowserSortOption_PopularPurchasedDiscounted`,
      flavor: `popularpurchaseddiscounted`,
      tooltip: `#Sale_BrowserSortOption_PopularPurchasedDiscounted_ttip`,
    },
    {
      label: `#Sale_BrowserSortOption_Discounted`,
      flavor: `discounted`,
      tooltip: `#Sale_BrowserSortOption_Discounted_ttip`,
    },
    {
      label: `#Sale_BrowserSortOption_Price`,
      flavor: `price`,
      tooltip: `#Sale_BrowserSortOption_Price_ttip`,
    },
    {
      label: `#Sale_BrowserSortOption_All`,
      flavor: `all`,
      tooltip: `#Sale_BrowserSortOption_All_ttip`,
    },
    {
      label: `#Sale_BrowserSortOption_TrendingFree`,
      flavor: `trendingfree`,
      tooltip: `#Sale_BrowserSortOption_TrendingFree_ttip`,
    },
    {
      label: `#Sale_BrowserSortOption_ContentHub_NewAndTrending`,
      flavor: `contenthub_newandtrending`,
      tooltip: `#Sale_BrowserSortOption_ContentHub_NewAndTrending_ttip`,
    },
    {
      label: `#Sale_BrowserSortOption_ContentHub_TopSellers`,
      flavor: `contenthub_topsellers`,
      tooltip: `#Sale_BrowserSortOption_ContentHub_TopSellers_ttip`,
    },
    {
      label: `#Sale_BrowserSortOption_ContentHub_Popular`,
      flavor: `contenthub_popular`,
      tooltip: `#Sale_BrowserSortOption_ContentHub_Popular_ttip`,
    },
    {
      label: `#Sale_BrowserSortOption_ContentHub_TopRated`,
      flavor: `contenthub_toprated`,
      tooltip: `#Sale_BrowserSortOption_ContentHub_TopRated_ttip`,
    },
    {
      label: `#Sale_BrowserSortOption_ContentHub_Upcoming`,
      flavor: `contenthub_upcoming`,
      tooltip: `#Sale_BrowserSortOption_ContentHub_Upcoming_ttip`,
    },
    {
      label: `#Sale_BrowserSortOption_ContentHub_All`,
      flavor: `contenthub_all`,
      tooltip: `#Sale_BrowserSortOption_ContentHub_All_ttip`,
    },
    {
      label: `#Sale_BrowserSortOption_TrendingFree`,
      flavor: `contenthub_trendingfree`,
      tooltip: `#Sale_BrowserSortOption_TrendingFree_ttip`,
    },
    {
      label: `#Sale_BrowserSortOption_AllReleased`,
      flavor: `all_released`,
      tooltip: `#Sale_BrowserSortOption_AllReleased_ttip`,
    },
    {
      label: `#Sale_BrowserSortOption_AllUpcoming`,
      flavor: `all_upcoming`,
      tooltip: `#Sale_BrowserSortOption_AllUpcoming_ttip`,
    },
  ],
  yq =
    `search.newandtrending.topwishlisted.trendingwishlisted.popularcomingsoon.mostplayeddemo.dailyactiveuserdemo.playednowdemo.recentlyreleased.popularpurchased.popularpurchaseddiscounted.discounted.price.contenthub_newandtrending.contenthub_topsellers.contenthub_popular.contenthub_toprated.contenthub_upcoming.contenthub_all.all.trendingfree.contenthub_trendingfree.ml_wishlist_recommender.ml_playtime_recommender.all_released.all_upcoming`.split(
      `.`,
    ),
  bq = new Set([
    `search`,
    `topwishlisted`,
    `trendingwishlisted`,
    `popularcomingsoon`,
    `mostplayeddemo`,
    `dailyactiveuserdemo`,
    `playednowdemo`,
    `contenthub_upcoming`,
    `contenthub_all`,
    `ml_wishlist_recommender`,
    `all`,
    `all_upcoming`,
  ]);
function xq(e) {
  return typeof e == `string` && yq.includes(e);
}
var Sq = 1778623200;
function Cq(e, t) {
  let n = !1;
  return (
    e && e.GetEventType() == 36
      ? (n = !0)
      : e && t && t.is_creator_home && (n = wq(e, t)),
    n
  );
}
function wq(e, t) {
  return !!t && !!t.is_creator_home && (e.createTime ?? 0) > Sq;
}
function Tq(e, t = !0) {
  let n = b(),
    r = e.GetEventType() == 36,
    { data: i, isPending: a } = _({
      ...le(e.clanSteamID.GetAccountID(), n),
      enabled: t && !r,
    });
  return r ? !0 : a ? void 0 : Cq(e, i);
}
function Eq(e, t) {
  let n = t.clanSteamID.GetAccountID(),
    r = t.GetCreatorHomeFilterListIDs();
  return {
    queryKey: [`CreatorHomeSalePageLockedApps`, n, r],
    queryFn: async () =>
      r.length > 0 ? vo(e, n, r) : ((await e.fetchQuery(ao(n)))?.appids ?? []),
  };
}
function Dq(e, t, n, r) {
  return {
    queryKey: [`CreatorHomeLockPassingItems`, t.cacheScope, n.GID, r?.map(Je)],
    queryFn: async () => {
      let i = new Set(await e.fetchQuery(Eq(e, n))),
        a = n.GetEventType() == 36,
        o = await Promise.all(
          r.map(async (n) => {
            if (`appid` in n) return i.has(n.appid);
            let r = await e.fetchQuery(St(t, n)).catch(() => void 0),
              o = r?.included_appids ?? [];
            return (
              !!r && (a ? o.every((e) => i.has(e)) : o.some((e) => i.has(e)))
            );
          }),
        );
      return r.filter((e, t) => o[t]);
    },
    staleTime: 6e5,
  };
}
function Oq(e) {
  return S(e) === `frame_compatibility` ? `frame` : `deck`;
}
function kq(e, t) {
  let n = e.smart_section_deck_compatibility ?? 3;
  switch (n) {
    case 3:
      return t.verifiedList ?? [];
    case 2:
      return t.playableList ?? [];
    case 1:
      return t.unsupportedList ?? [];
    case 0:
      return t.unknownList ?? [];
  }
  return (
    console.error(
      `GetAppsForSectionCompatCategory: unexpected compatibility category ${n}`,
    ),
    []
  );
}
function Aq(e) {
  return (e.section_type === `creator_list` ||
    (e.section_type === `items` && S(e) === `creator_list`)) &&
    e.smart_section_creator_listid
    ? e.smart_section_creator_listid
    : void 0;
}
function jq(e, t, n) {
  return {
    queryKey: [`CreatorListSectionApps`, t, n],
    queryFn: async () => {
      let [r, i] = await Promise.all([
        e.fetchQuery(mo(t, !1)),
        e.fetchQuery(ao(t)),
      ]);
      return r?.some((e) => e.listid == n)
        ? {
            rgAppIDs: await e.fetchQuery(go(t, n)),
            bRandomOrder: i?.list_info?.[n]?.order !== `specified`,
          }
        : { rgAppIDs: [], bRandomOrder: !1 };
    },
    enabled: t > 0 && !!n,
  };
}
function Mq(e, t, n) {
  return !t.bRandomOrder || n === void 0 ? t.rgAppIDs : qK(e, t.rgAppIDs, n);
}
function Nq(e, t) {
  let n = Aq(t),
    { data: r } = _({ ...mo(e.clanSteamID.GetAccountID(), !1), enabled: !!n }),
    i = n ? r?.find((e) => e.listid == n) : void 0;
  return i && yo(i);
}
function Pq(e) {
  return e.section_type === `crosspromotesalepage`
    ? (e.sale_page_cross_promo_sales ?? [])
    : [];
}
function Fq(e) {
  return Pq(e).map((t) => ({
    ...e,
    sale_page_cross_promo_sales: [t],
    capsules: t.capsules ?? [],
  }));
}
function Iq(e) {
  return Pq(e)[0]?.event_gid || void 0;
}
function Lq(e) {
  return Pq(e).flatMap((e) => e.event_gid || []);
}
function Rq(e) {
  return Pq(e)[0]?.creator_clan_account_id || void 0;
}
function zq(e) {
  return Rq(e) !== void 0;
}
function Bq(e) {
  return Pq(e)[0]?.featured_app_tagid || void 0;
}
function Vq(e) {
  return (
    e.section_type === `crosspromotesalepage` &&
    !!e.sale_page_cross_promo_side_by_side
  );
}
function Hq(e) {
  return (
    e.section_type === `crosspromotesalepage` &&
    !!e.sale_page_cross_promo_in_sale_events
  );
}
function Uq(e) {
  let t = Pq(e);
  return t.length > 0 && t.every((e) => (e.capsules?.length ?? 0) > 0);
}
function Wq(e, t) {
  return Kq(e) ? (t?.BIsVisibleEvent() ? null : `missing`) : `setup`;
}
function Gq(e, t) {
  return !Kq(e) || (!zq(e) && !Pq(e)[0]?.clan_account_id)
    ? `setup`
    : t
      ? null
      : `missing`;
}
function Kq(e) {
  let t = Pq(e)[0];
  return t?.creator_clan_account_id
    ? !!t.capsules?.length
    : !!t?.event_gid && (!!t.featured_app_tagid || !!t.capsules?.length);
}
function qq(e, t) {
  if (!t.length) return `creator`;
  let n = (n) =>
    t.every((t) => !!t && !!n(t)?.some((t) => t.creator_clan_account_id === e));
  return n((e) => e.franchises)
    ? `franchise`
    : n((e) => e.developers)
      ? `developer`
      : n((e) => e.publishers)
        ? `publisher`
        : `creator`;
}
function Jq(e, t) {
  return e
    ? M(`#Sale_CrossPromoSale_SectionTitle`, e.GetNameWithFallback(t) ?? ``)
    : M(`#Sale_CrossPromoSale_DefaultSectionTitle`);
}
function Yq(e, t) {
  let n = wa.GetWithFallback(e.localized_label, t);
  if (n) return n;
  if (e.default_label && e.default_label !== `#Sale_default_label`)
    return M(e.default_label);
}
var Xq = [`logo_left`, `logo_top`, `event_capsule`],
  Zq = `crosspromo_layout`;
function Qq(e, t, n) {
  let r = eJ(e, n);
  if (t && (r === `logo_left` || r === `logo_top`)) {
    if (!t.strBackgroundURL || !t.strLogoURL) return `event_capsule`;
    if (!$q(n)) return t.eDesktopLayout ?? `logo_left`;
  }
  return r;
}
function $q(e) {
  return Xq.some((t) => t === e);
}
function eJ(e, t) {
  let n = $q(t) ? t : void 0,
    r = e.sale_page_cross_promo_layout;
  return n ?? (r && r !== `sale_banner` ? r : `event_capsule`);
}
function tJ(e, t) {
  let n = yn.GetELanguageFallback(t),
    r =
      e.jsondata.localized_sale_cross_promo_logo_image?.findIndex((e) => !!e) ??
      -1;
  return (
    e.GetImageURL(`sale_cross_promo_logo`, t) ||
    e.GetImageURL(`sale_cross_promo_logo`, n) ||
    (r >= 0 ? e.GetImageURL(`sale_cross_promo_logo`, r) : void 0) ||
    e.GetImageURL(`sale_logo`, t) ||
    e.GetImageURL(`sale_logo`, n)
  );
}
function nJ(e) {
  return 3;
}
function rJ(e) {
  return !0;
}
function iJ(e) {
  return e === `event_capsule`;
}
function aJ(e) {
  if (e.jsondata.item_source_type !== O.k_EContentHub) return;
  let t = e.GetContentHub();
  if (t?.type)
    return { strHubType: t.type, strCategory: t.category, nTagID: t.tagid };
}
function oJ(e, t) {
  let n = aJ(e),
    r = { contentHub: n, listStoreFilter: t, bTabTagHub: !1 };
  if (!t || n) return r;
  let i = lJ(t);
  if (!i) return r;
  let a = sJ(i[i.length - 1]);
  return a
    ? {
        contentHub: { strHubType: `tags`, nTagID: a },
        listStoreFilter: cJ(i.slice(0, -1)),
        bTabTagHub: !0,
      }
    : r;
}
function sJ(e) {
  if (e.type !== k.k_EStoreFilterClauseTypeStoreTag || e.bNegated) return;
  let t = Number(e.value);
  if (!(!Number.isSafeInteger(t) || t <= 0)) return t;
}
function cJ(e) {
  return e.length <= 1
    ? e[0]
    : { type: k.k_EStoreFilterClauseTypeAnd, rgSubexpressions: e };
}
function lJ(e) {
  if (e.type !== k.k_EStoreFilterClauseTypeAnd) return [e];
  if (e.bNegated || !e.rgSubexpressions?.length) return;
  let t = [];
  for (let n of e.rgSubexpressions) {
    let e = lJ(n);
    if (!e) return;
    t.push(...e);
  }
  return t;
}
function uJ(e, t, n) {
  if (t)
    return e.smart_section_discount_reason === void 0
      ? []
      : dq(t, e.smart_section_discount_reason).slice(0, n);
}
var dJ = [
  {
    eReason: 1,
    strTitleToken: `#Sale_default_label_OnYourWishlist`,
    strSubtitleToken: `#Sale_Specials_Subtitle_Wishlist`,
  },
  {
    eReason: 2,
    strTitleToken: `#Sale_DiscountReason_Section_FirstTimeOnSale`,
    strSubtitleToken: `#Sale_Specials_Subtitle_FirstTimeOnSale`,
  },
  {
    eReason: 3,
    strTitleToken: `#Sale_DiscountReason_Section_LargestDiscount`,
    strSubtitleToken: `#Sale_Specials_Subtitle_LargestDiscount`,
  },
  {
    eReason: 4,
    strTitleToken: `#Sale_DiscountReason_Section_EndingSoon`,
    strSubtitleToken: `#Sale_Specials_Subtitle_EndingSoon`,
  },
  {
    eReason: 5,
    strTitleToken: `#Sale_DiscountReason_Section_NewlyOnSale`,
    strSubtitleToken: `#Sale_Specials_Subtitle_NewlyOnSale`,
  },
  {
    eReason: 6,
    strTitleToken: `#Sale_DiscountReason_Section_WellReviewed`,
    strSubtitleToken: ``,
  },
  {
    eReason: 7,
    strTitleToken: `#Sale_DiscountReason_Section_TopSeller`,
    strSubtitleToken: `#Sale_Specials_Subtitle_TopSeller`,
  },
  {
    eReason: 8,
    strTitleToken: `#Sale_DiscountReason_Section_HotDeal`,
    strSubtitleToken: `#Sale_Specials_Subtitle_HotDeal`,
  },
  {
    eReason: 9,
    strTitleToken: `#Sale_DiscountReason_Section_DeepDiscount`,
    strSubtitleToken: ``,
  },
  {
    eReason: 10,
    strTitleToken: `#Sale_DiscountReason_Section_PopularInRegion`,
    strSubtitleToken: ``,
  },
];
function fJ(e) {
  return dJ.find((t) => t.eReason === e.smart_section_discount_reason);
}
function pJ(e) {
  return fJ(e)?.strTitleToken ?? ``;
}
function mJ(e) {
  return fJ(e)?.strSubtitleToken ?? ``;
}
function hJ(e, t, n) {
  return {
    nSaleTagID: e.BUsesContentHubForItemSource()
      ? void 0
      : e.featured_app_tagid,
    strContentHubType: e.GetContentHubType(),
    strContentHubCategory: e.GetContentHubCategory(),
    nContentHubTagID: e.GetContentHubTag(),
    bDiscountsOnly: e.BContentHubDiscountedOnly(),
    bPrioritizeDiscounts: t,
    strOptInName: e.jsondata.prune_list_optin_name,
    nOptInTagID: e.jsondata.optin_tagid,
    nPruneTagID: e.jsondata.optin_prune_tagid,
    bOptInOnly: e.jsondata.optin_only,
    nCreatorClanAccountId: n ? e.clanSteamID.GetAccountID() : void 0,
  };
}
function gJ(e) {
  return !!(e.nSaleTagID || e.strContentHubType || e.nCreatorClanAccountId);
}
function _J(e, t) {
  return {
    ...hJ(e, !1, t && !e.BUsesContentHubForItemSource()),
    strOptInName: void 0,
  };
}
var vJ = 4;
function yJ(e) {
  return e.smart_section_personalized_carousel_min_items ?? vJ;
}
function bJ(e) {
  return e
    .GetSaleSections()
    .filter((e) => E(e.section_type) && S(e) === `personalized_carousel`);
}
function xJ(e) {
  return bJ(e)[0];
}
function SJ(e) {
  if (e.appid()) return { id: e.appid(), type: `game` };
  if (e.bundleid()) return { id: e.bundleid(), type: `bundle` };
  if (e.packageid()) return { id: e.packageid(), type: `sub` };
}
function CJ(e, t, n, r, i, a, o) {
  let s = bJ(n),
    c = {
      rgSections: s.map((e) => ({
        eSort: e.smart_section_personalized_carousel_sort ?? 13,
        nMinItems: yJ(e),
        bRandomize: !!e.smart_section_personalized_carousel_randomize,
        bIncludePackages: e.smart_section_include_packages,
        bIncludeBundles: e.smart_section_include_bundles,
        bIncludeDLC: e.smart_section_include_dlc,
        nMinDiscountPercent:
          e.smart_section_min_discount_percent === void 0 ? void 0 : UY(e),
      })),
      storePageFilter: hJ(n, !!s[0]?.prioritize_discounts, r),
      strStoreFilterJSON: s[0] ? T(s[0]) : void 0,
      strTabStoreFilterJSON: a ? JSON.stringify(a) : void 0,
    };
  return {
    queryKey: [
      `SaleTech`,
      `PersonalizedCarousels`,
      i,
      t.country,
      t.language,
      JSON.stringify(c),
    ],
    queryFn: () => wJ(e, t, c, i, o),
    staleTime: 1 / 0,
  };
}
async function wJ(e, t, n, r, i) {
  if (!r || n.rgSections.length === 0) return [];
  let a = Rt.Init(_t);
  for (let e of n.rgSections) {
    let t = a.Body().add_sections();
    (t.set_sort(e.eSort),
      t.set_min_items(e.nMinItems),
      t.set_randomize(e.bRandomize),
      t.set_include_packages(!!e.bIncludePackages),
      t.set_include_bundles(!!e.bIncludeBundles),
      t.set_include_dlc(e.bIncludeDLC),
      t.set_min_discount_percent(e.nMinDiscountPercent));
  }
  for (let e of i ?? []) {
    let t = a.Body().add_recommended_tags();
    (t.set_tagid(e.tagid), t.set_name(e.name));
  }
  (a.Body().set_context(Qr(t)),
    a.Body().set_filters(Nr(n.storePageFilter, !1)),
    n.strStoreFilterJSON &&
      a
        .Body()
        .filters(!0)
        .add_store_filters()
        .set_filter_json(n.strStoreFilterJSON),
    n.strTabStoreFilterJSON &&
      a
        .Body()
        .filters(!0)
        .add_store_filters()
        .set_filter_json(n.strTabStoreFilterJSON));
  let o = await Ga.GetItemsByUserRecommendedTags(e, a);
  if (o.GetEResult() != 1)
    throw Error(`GetItemsByUserRecommendedTags failed: ${o.GetEResult()}`);
  return o
    .Body()
    .sections()
    .map((e) => ({
      strTagName: e.tag_name() ?? ``,
      rgCapsules: e.store_item_ids().flatMap((e) => {
        let t = SJ(e);
        return t ? [t] : [];
      }),
    }));
}
var TJ = 12,
  EJ = 6e5,
  DJ = {
    topwishlisted: 1,
    discounted: 2,
    contenthub_all: 15,
    popularpurchased: 4,
    popularpurchaseddiscounted: 5,
    trendingwishlisted: 6,
    all_released: 7,
    all_upcoming: 8,
    dailyactiveuserdemo: 9,
  },
  OJ = {
    contenthub_newandtrending: 10,
    contenthub_topsellers: 11,
    contenthub_popular: 12,
    contenthub_toprated: 13,
    contenthub_upcoming: 14,
  };
function kJ(e, t, n = !1) {
  let r = t.item_browse_section_data?.content_hub_type;
  return r && !e.BUsesContentHubForItemSource()
    ? { strContentHubType: r, bPrioritizeDiscounts: !!t.prioritize_discounts }
    : hJ(e, !!t.prioritize_discounts, n);
}
function AJ(e, t) {
  return kJ(e, t).strContentHubType;
}
function jJ(e, t, n) {
  let r = AJ(e, t);
  if (n !== `contenthub_all` || r)
    return r === `specials` && OJ[n] !== void 0 ? OJ[n] : DJ[n];
}
function MJ(e, t) {
  return !t && (e.show_more_count ?? 0) > 0
    ? e.show_more_count
    : Math.max(e.cap_item_count ?? 0, TJ);
}
function NJ(e, t, n, r, i, a, o, s) {
  let c = jJ(e, t, n);
  if (c === void 0) return;
  let l = [],
    u = T(t);
  return (
    u && l.push(u),
    r && l.push(JSON.stringify(r)),
    i && l.push(i),
    {
      eFlavor: c,
      storePageFilter: kJ(e, t, s),
      rgStoreFilterJSON: l,
      rgExcludedContentDescriptors: [...a].sort((e, t) => e - t),
      nStart: Math.max(0, o),
      nFirstPageSize: MJ(t, !0),
      nMorePageSize: MJ(t, !1),
      bRequestFacetCounts: !!t.enable_faceted_browsing,
      bAllowDemos: e.GetEventType() === 36,
    }
  );
}
function PJ(e, t, n, r = !0) {
  return Ja({
    queryKey: [
      `SaleTech`,
      `SaleItemBrowser`,
      t.country,
      t.language,
      JSON.stringify(n),
    ],
    queryFn: ({ pageParam: r }) => FJ(e, t, n, r),
    enabled: r && n !== void 0,
    initialPageParam: n?.nStart ?? 0,
    getNextPageParam: (e) => e.nNextStart,
    staleTime: EJ,
  });
}
async function FJ(e, t, n, r) {
  let i = r === n.nStart ? n.nFirstPageSize : n.nMorePageSize,
    a = Rt.Init(Nt);
  (a.Body().set_context(Qr(t)),
    a.Body().set_flavor(n.eFlavor),
    a.Body().set_store_page_filter(Nr(n.storePageFilter, !1)));
  for (let e of n.rgStoreFilterJSON)
    a.Body().store_page_filter(!0).add_store_filters().set_filter_json(e);
  (a
    .Body()
    .set_excluded_content_descriptors([...n.rgExcludedContentDescriptors]),
    a.Body().set_start(r),
    a.Body().set_count(i),
    a.Body().set_request_facet_counts(n.bRequestFacetCounts),
    a.Body().set_allow_demos(n.bAllowDemos || void 0));
  let o = await Ga.GetSaleBrowserItems(e, a);
  if (o.GetEResult() != 1)
    throw Error(
      `GetSaleBrowserItems failed: ${o.GetEResult()} ${o.GetErrorMessage()}`,
    );
  let s = {};
  for (let e of o.Body().facet_fields()) {
    let t = {};
    for (let n of e.values()) t[n.value() ?? ``] = String(n.count() ?? 0);
    s[e.field() ?? ``] = t;
  }
  return {
    rgCapsules: o
      .Body()
      .ids()
      .flatMap((e) => {
        let t = SJ(e);
        return t ? [t] : [];
      }),
    nMatchCount: o.Body().total_matching() ?? 0,
    nNextStart: o.Body().more_results_remaining() ? r + i : void 0,
    mapTagCounts: s.tagidset ?? {},
    mapFieldCounts: s,
  };
}
function IJ(e) {
  if (!e) return;
  let t = new Set();
  return e.pages
    .flatMap((e) => e.rgCapsules)
    .filter((e) => {
      let n = e.type + `_` + e.id;
      return !t.has(n) && (t.add(n), !0);
    });
}
function LJ(e, t) {
  return e.BUsesContentHubForItemSource() || !!t.hide_owned_items;
}
function RJ(e, t, n) {
  if (!e) return !1;
  let r = !n?.bHasHideIgnoredValue || n.bHideIgnored;
  return (e.ignored && r) ||
    (e.excluded_tagids?.length ?? 0) > 0 ||
    (e.excluded_content_descriptorids?.length ?? 0) > 0 ||
    (n?.bHideOwned && e.already_owned) ||
    (n?.bHideWishlisted && e.on_wishlist)
    ? !0
    : t && !!(e.already_owned || e.demo_for_owned_game);
}
function zJ(e) {
  return e.map((e) => e.data);
}
function BJ(e) {
  return e.map((e) => e.data?.visible === !1);
}
function VJ(e, t, n, r, i) {
  let a = Ua(),
    o = LJ(e, t),
    s = !!r?.bHideOwned,
    c = !!r?.bHideWishlisted,
    u = !!r?.bHideIgnored,
    d = !!r?.bHasHideIgnoredValue,
    f = l({
      queries: (n ?? []).map((e) => {
        let t = yi(a, uH(e));
        return i ? { ...t, enabled: !1 } : t;
      }),
      combine: zJ,
    }),
    p = l({
      queries: (n ?? []).map((e) => ({ ...St(a, uH(e)), enabled: !1 })),
      combine: BJ,
    });
  return (0, B.useMemo)(() => {
    if (!n) return { capsules: void 0, nHiddenCapsules: 0 };
    let e = {
        bHideOwned: s,
        bHideWishlisted: c,
        bHideIgnored: u,
        bHasHideIgnoredValue: d,
      },
      t = 0;
    return {
      capsules: n.filter((n, r) => {
        if (p[r]) return !1;
        let i = f[r];
        return !RJ(i, o, e) || ((!i?.already_owned || s) && t++, !1);
      }),
      nHiddenCapsules: t,
    };
  }, [n, f, p, o, s, c, u, d]);
}
function HJ(e) {
  let { capsules: t } = e,
    n = Ua();
  return (
    l({ queries: (t ?? []).map((e) => yi(n, uH(e))), combine: UJ }), null
  );
}
function UJ() {
  return null;
}
function WJ(e) {
  return e.type !== `sub` && e.type !== `bundle`;
}
function GJ(e, t, n, r) {
  let i = [];
  for (let a of e)
    if ((!t || t.has(a)) && !n(a) && (i.push(a), i.length >= r)) break;
  return i;
}
function KJ(e, t, n, r = new Set()) {
  for (let t of e.GetSaleSections())
    if (!(!E(t.section_type) || (n && !n.BIncludeSection(t))))
      for (let e of t.capsules) WJ(e) && r.add(e.id);
  for (let e of t ?? []) {
    let t = e.capsule;
    WJ(t) && (!n || n.BIncludeLinkedCapsule(t)) && r.add(t.id);
  }
  return r;
}
function qJ(e, t) {
  let n = t
    .GetSaleSections()
    .filter((e) => E(e.section_type) && S(e) == `personalized_carousel`);
  if (n.length == 0) return { nNumSections: 0, nSectionIndex: -1 };
  let r = n.findIndex((t) => t.unique_id == e.unique_id);
  return { nNumSections: n.length, nSectionIndex: r };
}
var JJ = [
    {
      nOptInTagID: 9,
      rgChildren: [
        { nTagID: sa },
        { nTagID: Ft },
        { nTagID: pn },
        { nTagID: Or },
        { nTagID: ei },
        { nTagID: Jn },
        { nTagID: Xt },
        { nTagID: vr },
        { nTagID: pi },
      ],
    },
    {
      nOptInTagID: 19,
      rgChildren: [
        { nTagID: Vr },
        { nTagID: ar },
        { nTagID: _a },
        { nTagID: Qn },
        { nTagID: tr },
        { nTagID: Pt },
        { nTagID: Pi },
        { nTagID: Ln },
        { nTagID: Dn },
      ],
    },
    {
      nOptInTagID: 21,
      rgChildren: [
        { nTagID: Vr },
        { nTagID: $i },
        { nTagID: pt },
        { nTagID: lt },
        { nTagID: Ui },
        { nTagID: $n },
        { nTagID: xa },
        { nTagID: wi },
      ],
    },
    {
      nOptInTagID: 122,
      rgChildren: [
        { nTagID: Qn },
        { nTagID: Re },
        { nTagID: ni },
        { nTagID: Bt },
        { nTagID: mr },
        { nTagID: ei },
        { nTagID: Ye },
      ],
    },
    {
      nOptInTagID: 599,
      rgChildren: [
        { nTagID: tn },
        { nTagID: Mt },
        { nTagID: gr },
        { nTagID: Fi },
        { nTagID: Vi },
        { nTagID: Ai },
        { nTagID: pa },
        { nTagID: fa },
        { nTagID: bi },
        { nTagID: Sa },
        { nTagID: xa },
      ],
    },
    {
      nOptInTagID: 699,
      rgChildren: [
        { nTagID: _a },
        { nTagID: nr },
        { nTagID: lr },
        { nTagID: ln },
        { nTagID: Qi },
      ],
    },
    {
      nOptInTagID: 701,
      rgChildren: [
        { nTagID: _a },
        { nTagID: Ai },
        { nTagID: 599 },
        { nTagID: mt },
        { nTagID: Wt },
        { nTagID: Di },
        { nTagID: ya },
      ],
    },
    {
      nOptInTagID: Ir,
      rgChildren: [
        { nTagID: qi },
        { nTagID: ia },
        { nTagID: Ta },
        { nTagID: lr },
        { nTagID: it },
      ],
    },
    {
      nOptInTagID: ct,
      rgChildren: [
        { nTagID: Ha },
        { nTagID: Ji },
        { nTagID: Lr },
        { nTagID: Va },
        { nTagID: Bi },
        { nTagID: $n },
        { nTagID: it },
      ],
    },
    {
      nOptInTagID: ka,
      rgChildren: [
        { eContentDescriptor: 3 },
        { nTagID: Mt },
        { nTagID: gi },
        { nTagID: Kr },
        { nTagID: Ur },
        { nTagID: Va },
        { nTagID: Cn },
      ],
    },
  ],
  YJ = [
    {
      nTagID: Ci,
      rgChildren: [
        { nTagID: 122 },
        { nTagID: 9 },
        { nTagID: 597 },
        { nTagID: 19 },
        { nTagID: 21 },
        { nTagID: 599 },
        { nTagID: dn },
      ],
    },
    {
      nTagID: Ie,
      rgChildren: [
        { nTagID: 122 },
        { nTagID: 9 },
        { nTagID: 597 },
        { nTagID: 19 },
        { nTagID: 21 },
        { nTagID: 599 },
        { nTagID: Xr },
        { nTagID: Fa },
      ],
    },
    {
      nTagID: Ia,
      rgChildren: [
        { nTagID: 9 },
        { nTagID: 122 },
        { nTagID: 19 },
        { nTagID: 21 },
        { nTagID: 597 },
        { nTagID: 599 },
      ],
    },
    {
      nTagID: An,
      rgChildren: [
        { nTagID: kt },
        { nTagID: 19 },
        { nTagID: ot },
        { nTagID: Cn },
        { nTagID: xa },
      ],
    },
    {
      nTagID: At,
      rgChildren: [
        { nTagID: ct },
        { nTagID: Rn },
        { nTagID: 599 },
        { nTagID: 21 },
        { nTagID: $n },
        { nTagID: ji },
        { nTagID: wr },
        { nTagID: Ai },
      ],
    },
    {
      nTagID: Va,
      rgChildren: [
        { nTagID: 21 },
        { nTagID: ct },
        { nTagID: Ui },
        { nTagID: Mr },
        { nTagID: Qe },
      ],
    },
    {
      eContentDescriptor: 3,
      rgChildren: [
        { nTagID: ka },
        { nTagID: gi },
        { nTagID: ct },
        { nTagID: or },
        { nTagID: pr },
      ],
    },
  ],
  XJ = [
    {
      strOptInTag: `option_58733`,
      rgChildren: [
        { nTagID: ti },
        { nTagID: rn },
        { nTagID: ba },
        { nTagID: 128 },
        { nTagID: si },
      ],
    },
    {
      strOptInTag: `option_40066`,
      rgChildren: [
        { nTagID: ti },
        { nTagID: rn },
        { nTagID: ba },
        { nTagID: si },
      ],
    },
    { strAppType: `software` },
    { strFeature: `vr` },
    { strFeature: `mac` },
  ],
  ZJ = {
    linux: `#Platform_Linux`,
    mac: `#Platform_Mac`,
    vr: `#Platform_VR`,
    "vr only": `#Sale_Tabs_TagFilter_Feature_VROnly`,
    free: `#Sale_Tabs_TagFilter_Feature_Free`,
    discounted: `#Sale_Tabs_TagFilter_Feature_Discounted`,
    "xbox controller": `#ControllerSupportLabelTitle`,
    "full controller": `#Store_ControllerFilter_Xbox`,
    "ps4 controller": `#Store_ControllerFilter_PS4`,
    "ps5 controller": `#Store_ControllerFilter_PS5`,
    "remote play together": `#Sale_Tabs_TagFilter_Feature_RemotePlayTogether`,
    "steam deck verified": `#Sale_Tabs_TagFilter_Feature_SteamDeckVerified`,
  },
  QJ = [
    {
      strClass: `genre`,
      strLocToken: `#Sale_Tabs_TagFilter_Class_Genre`,
      rgNodes: JJ,
    },
    {
      strClass: `theme`,
      strLocToken: `#Sale_Tabs_TagFilter_Class_Theme`,
      rgNodes: YJ,
    },
    {
      strClass: `feature`,
      strLocToken: `#Sale_Tabs_TagFilter_Class_Feature`,
      rgNodes: XJ,
    },
  ];
function $J(e) {
  return e?.rgNodes
    ? e.rgNodes
    : (QJ.find((t) => t.strClass === e?.tag_class)?.rgNodes ?? []);
}
function eY(e) {
  return e.nTagID
    ? String(e.nTagID)
    : e.nOptInTagID || e.strOptInTag
      ? `optin:` + cY(e)
      : e.eContentDescriptor
        ? `descriptor:` + e.eContentDescriptor
        : e.strFeature
          ? `feature:` + e.strFeature
          : `apptype:` + e.strAppType;
}
function tY(e) {
  if (e.strFeature) return ZJ[e.strFeature];
  if (e.strAppType) return `#AppTypeLabel_` + e.strAppType;
}
function nY(e) {
  if (e)
    return e.strChildKey
      ? e.strParentKey + `,` + e.strChildKey
      : e.strParentKey;
}
var rY = `tabtag`,
  iY = `tabsubtag`;
function aY(e, t) {
  if (e) return { strParentKey: e, strChildKey: t || void 0 };
}
function oY(e) {
  return { [rY]: e?.strParentKey ?? null, [iY]: e?.strChildKey ?? null };
}
function sY(e, t, n) {
  let r = () => {
    if (!t?.bNoAllOption) return;
    let e = $J(t).find(n);
    return e ? { strParentKey: eY(e) } : void 0;
  };
  if (!e) return r();
  let i = uY($J(t), e.strParentKey);
  if (!i || !n(i)) return r();
  if (!e.strChildKey) return e;
  let a = uY(i.rgChildren ?? [], e.strChildKey);
  return !a || !n(a) ? { strParentKey: e.strParentKey } : e;
}
function cY(e) {
  return e.strOptInTag ?? String(e.nOptInTagID);
}
function lY(e, t) {
  return e.nOptInTagID || e.strOptInTag
    ? (nn(t, `Opt-in registration tag used on a sale without an opt-in`),
      {
        type: k.k_EStoreFilterClauseTypeOptInRegistrationTag,
        optin: t,
        value: cY(e),
      })
    : e.nTagID
      ? { type: k.k_EStoreFilterClauseTypeStoreTag, value: e.nTagID }
      : e.eContentDescriptor
        ? {
            type: k.k_EStoreFilterClauseTypeContentDescriptor,
            value: e.eContentDescriptor,
          }
        : e.strFeature
          ? { type: k.k_EStoreFilterClauseTypeFeatureTag, value: e.strFeature }
          : { type: k.k_EStoreFilterClauseTypeAppType, value: e.strAppType };
}
function uY(e, t) {
  return e.find((e) => eY(e) === t);
}
function dY(e, t, n) {
  if (!e) return;
  let r = uY($J(t), e.strParentKey);
  if (!r) return;
  if (!e.strChildKey) return lY(r, n);
  let i = uY(r.rgChildren ?? [], e.strChildKey);
  if (i)
    return {
      type: k.k_EStoreFilterClauseTypeAnd,
      rgSubexpressions: [lY(r, n), lY(i, n)],
    };
}
function fY() {
  let [e] = xY(`tab`),
    t = B.useCallback((e, t) => CY({ ...t, tab: String(e) }), []);
  return [pY(e), t];
}
function pY(e) {
  return e === null ? 0 : Number(e);
}
function mY(e) {
  let t = B.useContext(hY),
    [n] = fY();
  return gY(e, t?.nTabUniqueID ?? n);
}
var hY = B.createContext(void 0);
(B.createContext(void 0), B.createContext(void 0));
function gY(e, t) {
  let n = _Y(e);
  return n.find((e) => e.unique_id === t) ?? n[0];
}
function _Y(e) {
  return (
    e.GetSaleSectionFirstMatchByType(`tabs`)?.tabs?.filter((e) => !e.hide) ?? []
  );
}
function vY(e, t, n, r) {
  if (!n || t.diable_tab_id_filtering) return;
  let i = e.jsondata.sale_opt_in_page_name || e.jsondata.prune_list_optin_name,
    a = dY(r, n.tab_tag_filter, i),
    o =
      n.store_filter && a
        ? {
            type: k.k_EStoreFilterClauseTypeAnd,
            rgSubexpressions: [n.store_filter, a],
          }
        : (n.store_filter ?? a);
  if (o) return yY(e, t, n) ? o : void 0;
}
function yY(e, t, n) {
  let r = e.GetSaleSections(),
    i = r.findIndex((e) => e.section_type === `tabs`);
  return i < 0 || !r[i].tabs?.includes(n) ? !1 : r.indexOf(t) > i;
}
function bY(e, t) {
  let n = mY(e);
  return !n || n === _Y(e)[0] || t.diable_tab_id_filtering || !yY(e, t, n)
    ? ``
    : `tabid${n.unique_id}`;
}
function xY(e) {
  let t = B.useSyncExternalStore(On, SY, SY);
  return [
    new URLSearchParams(t).get(e),
    B.useCallback((t) => CY({ [e]: t ?? null }), [e]),
  ];
}
function SY() {
  return location.search;
}
function CY(e) {
  let t = new URL(window.location.href);
  for (let [n, r] of Object.entries(e))
    r === null ? t.searchParams.delete(n) : t.searchParams.set(n, r);
  t.href !== window.location.href && Tt((e) => e, t);
}
var wY = 50;
function TY(e, t, n) {
  let { defaultInfo: r } = t;
  switch (e.type) {
    case k.k_EStoreFilterClauseTypeStoreTag:
      return !!t.tags?.some((t) => t.tagid === e.value);
    case k.k_EStoreFilterClauseTypeFeatureTag:
      switch (e.value) {
        case `linux`:
          return !!t.platforms?.steamos_linux;
        case `mac`:
          return !!t.platforms?.mac;
        case `vr`:
          return !!t.platforms?.vr_support?.vrhmd;
        case `vr only`:
          return !!t.platforms?.vr_support?.vrhmd_only;
        case `free`:
          return !!r?.is_free;
        case `discounted`:
          return (r?.best_purchase_option?.discount_pct ?? 0) > 0;
        default:
          return !1;
      }
    case k.k_EStoreFilterClauseTypeAppType:
      return (
        (r?.item_type !== void 0 && r.type !== void 0
          ? en(r.item_type, r.type)
          : `game`) === e.value
      );
    case k.k_EStoreFilterClauseTypeLanguage: {
      let n = Hn(String(e.value));
      return !!t.supportedLanguages?.some(
        (e) =>
          e.elanguage === n && (e.supported || e.subtitles || e.full_audio),
      );
    }
    case k.k_EStoreFilterClauseTypeContentDescriptor:
      return !!r?.content_descriptorids?.some((t) => t === e.value);
    case k.k_EStoreFilterClauseTypePrice: {
      let t = r?.free_weekend,
        i = !!t && (t.start_time ?? 1 / 0) <= n && n <= (t.end_time ?? 0),
        a = r?.best_purchase_option?.final_price_in_cents,
        o = a ? Number.parseInt(a) : 1 / 0;
      return (
        !!r?.is_free ||
        !!r?.is_free_temporarily ||
        i ||
        o <= Number(e.value) * 100
      );
    }
    case k.k_EStoreFilterClauseTypeOr: {
      let r = e.rgSubexpressions?.some((e) => TY(e, t, n)) ?? !1;
      return e.bNegated ? !r : r;
    }
    case k.k_EStoreFilterClauseTypeAnd: {
      let r = e.rgSubexpressions?.every((e) => TY(e, t, n)) ?? !1;
      return e.bNegated ? !r : r;
    }
    case k.k_EStoreFilterClauseTypeOptInRegistrationTag:
      return !!(
        e.optin &&
        t.optInRegistrationTags
          ?.find((t) => t.optin_name === e.optin)
          ?.values?.includes(String(e.value))
      );
    default:
      return !0;
  }
}
function EY(e, t, n, r, i) {
  return {
    queryKey: [
      `StoreFilterPassingApps`,
      t.cacheScope,
      r && JSON.stringify(r),
      i,
      n,
    ],
    queryFn: () => OY(e, t, n, (e) => ({ appid: e }), r, i),
    enabled: !!(n && r),
    staleTime: 6e5,
  };
}
function DY(e, t, n, r, i) {
  return {
    queryKey: [
      `StoreFilterPassingItems`,
      t.cacheScope,
      r && JSON.stringify(r),
      i,
      n?.map(Je),
    ],
    queryFn: () => OY(e, t, n, (e) => e, r, i),
    enabled: !!(n && r),
    staleTime: 6e5,
  };
}
async function OY(e, t, n, r, i, a) {
  let o = kY(i, {
      bTags: !1,
      bPlatforms: !1,
      bLanguages: !1,
      bOptInRegistrationTags: !1,
    }),
    s = Math.floor(Date.now() / 1e3),
    c = [];
  for (let l = 0; l < n.length && c.length < a; l += wY) {
    let u = n.slice(l, l + wY),
      d = await Promise.all(u.map((n) => AY(e, t, r(n), o)));
    u.forEach((e, t) => {
      c.length < a && TY(i, d[t], s) && c.push(e);
    });
  }
  return c;
}
function kY(e, t) {
  switch (e.type) {
    case k.k_EStoreFilterClauseTypeStoreTag:
      t.bTags = !0;
      break;
    case k.k_EStoreFilterClauseTypeFeatureTag:
      t.bPlatforms = !0;
      break;
    case k.k_EStoreFilterClauseTypeLanguage:
      t.bLanguages = !0;
      break;
    case k.k_EStoreFilterClauseTypeOptInRegistrationTag:
      t.bOptInRegistrationTags = !0;
      break;
    case k.k_EStoreFilterClauseTypeOr:
    case k.k_EStoreFilterClauseTypeAnd:
      e.rgSubexpressions?.forEach((e) => kY(e, t));
  }
  return t;
}
async function AY(e, t, n, r) {
  let [i, a, o, s, c] = await Promise.all([
    e.fetchQuery(St(t, n)).catch(() => void 0),
    r.bTags ? e.fetchQuery(kr(t, n)).catch(() => null) : null,
    r.bPlatforms ? e.fetchQuery(Ve(t, n)).catch(() => null) : null,
    r.bLanguages ? e.fetchQuery(gn(t, n)).catch(() => null) : null,
    r.bOptInRegistrationTags ? e.fetchQuery(Lt(t, n)).catch(() => null) : null,
  ]);
  return {
    defaultInfo: i,
    tags: a,
    platforms: o,
    supportedLanguages: s,
    optInRegistrationTags: c,
  };
}
function jY(e) {
  let t = B.useContext(hY),
    n = mY(e),
    r = MY(),
    [i] = xY(rY),
    [a] = xY(iY),
    o = B.useCallback((e, t) => CY({ ...t, ...oY(e) }), []);
  return [sY(t ? t.tagSelection : aY(i, a), n?.tab_tag_filter, r), o];
}
function MY() {
  let { data: e } = yt();
  return B.useMemo(() => NY(e), [e]);
}
function NY(e) {
  let t = !!Tn.logged_in && F.EREALM !== Xi.k_ESteamRealmChina && e !== void 0,
    n = new Set(En(e));
  return (e) => !e.eContentDescriptor || (t && !n.has(e.eContentDescriptor));
}
function PY(e, t) {
  let n = mY(e),
    [r] = jY(e);
  return vY(e, t, n, r);
}
function FY(e, t, n, r, i, a, o) {
  let s = {
    storePageFilter: _J(n, o),
    rgStoreFilterJSON: [T(r), a && JSON.stringify(a)].filter((e) => !!e),
    nCount: i,
    bPrioritizeDiscounts: !!r.prioritize_discounts,
  };
  return {
    request: s,
    queryKey: [
      `SaleTech`,
      `TagRecommender`,
      t,
      e.country,
      e.language,
      JSON.stringify(s),
    ],
  };
}
function IY(e, t, n, r, i, a, o) {
  let { request: s, queryKey: c } = FY(e, t, n, r, i, a, o);
  return { queryKey: c, queryFn: () => LY(t, s, T(r), a && JSON.stringify(a)) };
}
async function LY(e, t, n, r) {
  if (!e || !gJ(t.storePageFilter)) return [];
  let i = new URLSearchParams({
    storepagefilter: JSON.stringify(t.storePageFilter),
    count: String(t.nCount),
  });
  (t.bPrioritizeDiscounts && i.set(`bPrioritizeDiscounts`, `1`),
    n && i.set(`strSectionFilter`, n),
    r && i.set(`tabfilter`, r));
  let a = `${F.STORE_BASE_URL}saleaction/ajaxgetsaletagsrecommendation?${i.toString()}`,
    o = await fetch(a, { credentials: `include` });
  if (!o.ok) throw Error(`${a} answered ${o.status}`);
  let s = await o.json();
  if (s?.success !== 1) throw Error(`${a} answered EResult ${s?.success}`);
  return (s.tag_recommender ?? []).map((e) => ({ id: e, type: `game` }));
}
var RY = {
    popularity: { eType: `game`, bDropsOwned: !1 },
    wishlist: { eType: `game`, bDropsOwned: !0 },
    interactive_recommender: { eType: `game`, bDropsOwned: !0 },
    wishlist_onsale: { eType: `game`, bDropsOwned: !0 },
    interactive_recommender_onsale: { eType: `game`, bDropsOwned: !0 },
    dlc_onsale: { eType: `dlc`, bDropsOwned: !0 },
    dlc_music_onsale: { eType: `music`, bDropsOwned: !0 },
    discount_reason: { eType: `game`, bDropsOwned: !1 },
    creator_list: { eType: `game`, bDropsOwned: !1 },
  },
  zY = [],
  BY = 24,
  VY = 100,
  HY = 500;
function UY(e) {
  return Math.max(1, e.smart_section_min_discount_percent ?? 1);
}
function WY(e) {
  return GY(e) && RY[e].bDropsOwned;
}
function GY(e) {
  return e !== void 0 && e in RY;
}
function KY(e, t, n, r) {
  let i = S(n),
    a =
      i === `tag`
        ? { tagid: n.smart_section_tag }
        : i === `top_n`
          ? { top_n_sellers: HY }
          : {};
  return (
    (a.min_discount_percent = UY(n)),
    (a.include_packages = n.smart_section_include_packages),
    (a.include_bundles = n.smart_section_include_bundles),
    (a.include_dlc = n.smart_section_include_dlc),
    r && (a.store_filter_json = JSON.stringify(r)),
    Xa(
      e,
      t,
      a,
      i === `tag` && n.random_from_entire_set
        ? VY
        : n.smart_section_max_apps || BY,
    )
  );
}
function qY(e, t, n, r) {
  return $a(
    e,
    t,
    {
      min_discount_percent: n.smart_section_min_discount_percent || void 0,
      store_filter_json: r ? JSON.stringify(r) : void 0,
    },
    rX(n),
  );
}
function JY(e, t, n, r, i) {
  let a = S(t),
    o = xq(a) ? NJ(e, t, a, n, void 0, r, 0, i) : void 0;
  return o && { ...o, nFirstPageSize: rX(t) };
}
function YY(e, t) {
  let n = XY(e, t);
  return (
    (t.section_type === `items` || t.section_type === `trailercarousel`) &&
    (n === `manual` || n === `wishlist` || n === `interactive_recommender`)
  );
}
function XY(e, t) {
  if (Uq(t)) return `manual`;
  if (Aq(t)) return `creator_list`;
  if (t.section_type !== `items` && t.section_type !== `trailercarousel`)
    return;
  let n = S(t);
  if (t.enable_faceted_browsing) return n === void 0 ? `faceted` : void 0;
  if (n === void 0) return `manual`;
  if (
    (n === `deck_compatibility` || n === `frame_compatibility`) &&
    t.smart_section_data_source === `popularity`
  )
    return `popularity`;
  if (
    ((n === `wishlist` || n === `interactive_recommender`) &&
      e.jsondata.item_source_type !== O.k_EContentHub) ||
    n === `wishlist_onsale` ||
    n === `interactive_recommender_onsale` ||
    n === `dlc_onsale` ||
    n === `dlc_music_onsale`
  )
    return n;
  if (n === `tag` && t.smart_section_tag) return `tag`;
  if (n === `top_n`) return `top_n`;
  if (n === `all_discounted`) return `all_discounted`;
  if (n === `topwishlisted`) return `topwishlisted`;
  if (n === `tag_recommender`) return `tag_recommender`;
  if (xq(n) && jJ(e, t, n) !== void 0 && Bq(t) === void 0) return `game_list`;
  if (n === `personalized_carousel`) return `personalized_carousel`;
  if (n === `discount_reason`) return `discount_reason`;
}
function ZY(e, t, n) {
  let r = e.GetDayIndexFromEventStart(n);
  return t.capsules.filter(
    (e) => e.visibility_index === void 0 || e.visibility_index === r,
  );
}
function QY(e, t, n) {
  let r = [];
  for (let i of ZY(e, t, n)) {
    let e = uH(i);
    e && r.push(e);
  }
  return r;
}
function $Y(e, t, n, r, i) {
  let a = rX(t),
    o = XY(e, t);
  if (GY(o)) {
    let n = RY[o].eType;
    return (r.tabStoreFilter ? r.tabFilteredAppIDs : eX(e, t, r, a))?.map(
      (e) => ({ id: e, type: n }),
    );
  }
  switch (o) {
    case `manual`: {
      let i = YY(e, t) && r.creatorHomeLockedAppIDs !== null;
      if (
        (r.tabStoreFilter && !r.tabFilteredItems) ||
        (i && !r.lockFilteredItems)
      )
        return;
      let a = ZY(e, t, n);
      return (
        r.tabStoreFilter && (a = tX(a, r.tabFilteredItems)),
        i && (a = tX(a, r.lockFilteredItems)),
        a
      );
    }
    case `tag`:
    case `top_n`:
    case `all_discounted`: {
      if (!r.discountedItems) return;
      let e = r.discountedItems.map(dH).filter((e) => !!e);
      return o === `tag` && t.random_from_entire_set
        ? JK(t, e, a, i)
        : e.slice(0, a);
    }
    case `topwishlisted`:
      return r.topWishlistedItems
        ?.map(dH)
        .filter((e) => !!e)
        .slice(0, a);
    case `tag_recommender`:
      return r.tagRecommenderCapsules?.slice(0, a);
    case `game_list`:
      return r.gameListCapsules?.slice(0, a);
    case `personalized_carousel`: {
      let n = iX(e, t, r.personalizedCarousels)?.rgCapsules;
      return n && nX(t, n).slice(0, a);
    }
    default:
      return;
  }
}
function eX(e, t, n, r) {
  let i = XY(e, t);
  if (GY(i))
    switch (i) {
      case `popularity`:
        return n.compatAppList && kq(t, n.compatAppList).slice(0, r);
      case `wishlist`:
      case `interactive_recommender`: {
        let a = n.creatorHomeLockedAppIDs;
        if (a === void 0) return;
        let o = KJ(e, e.GetTaggedItems(), void 0, new Set(a));
        return sX(
          t,
          i === `wishlist` ? n.wishlistAppIDs : n.recommendedAppIDs,
          o,
          n.ownedAppIDs,
          r,
        );
      }
      case `wishlist_onsale`:
        return sX(t, n.wishlistOnSaleAppIDs, void 0, n.ownedAppIDs, r);
      case `interactive_recommender_onsale`:
        return sX(t, n.recommendedOnSaleAppIDs, void 0, n.ownedAppIDs, r);
      case `dlc_onsale`:
        return sX(t, n.ownedDLCOnSaleAppIDs, void 0, n.ownedAppIDs, r);
      case `dlc_music_onsale`:
        return sX(t, n.ownedSoundtracksOnSaleAppIDs, void 0, n.ownedAppIDs, r);
      case `discount_reason`:
        return uJ(t, n.recommendedDiscounts, r);
      case `creator_list`:
        return n.creatorListAppIDs?.slice(0, r);
      default:
        $r(i, `GetSaleItemSectionAppList: fixed-list flavor with no list`);
        return;
    }
}
function tX(e, t) {
  let n = new Set(t.map(Je));
  return e.filter((e) => {
    let t = uH(e);
    return t !== void 0 && n.has(Je(t));
  });
}
function nX(e, t) {
  if (!e.smart_section_exclude_appids?.length) return t;
  let n = new Set(e.smart_section_exclude_appids);
  return t.filter((e) => e.type !== `game` || !n.has(e.id));
}
function rX(e) {
  return e.smart_section_max_apps || BY;
}
function iX(e, t, n) {
  if (n) return n[qJ(t, e).nSectionIndex] ?? null;
}
function aX(e, t) {
  let n = XY(e, t) === `personalized_carousel`;
  return oX(e, xJ(e) ?? t, n);
}
function oX(e, t, n) {
  let r = Pn(),
    i = b(),
    { storeBrowseContext: a } = Kt(),
    o = mY(e),
    [s] = jY(e),
    c = t ? vY(e, t, o, s) : void 0,
    { data: l, isSuccess: u } = _({
      ...le(e.clanSteamID.GetAccountID(), i),
      enabled: n,
    }),
    { data: d } = _({
      ...CJ(r, a, e, Cq(e, l), Tn.accountid, c),
      enabled: n && u,
    });
  return d;
}
function sX(e, t, n, r, i) {
  if (!t || !r) return;
  let a = new Set(e.smart_section_exclude_appids);
  return GJ(t, n, (e) => r.has(e) || a.has(e), i);
}
function cX(e, t, n) {
  let r = !n,
    i = mU(),
    a = GK(),
    o = XY(e, t),
    s = Pn(),
    c = b(),
    { storeBrowseContext: l, dataLoader: u } = Kt(),
    d = PY(e, t),
    f = UY(t),
    p = (0, B.useMemo)(() => oJ(e, d), [e, d]),
    m = o === `discount_reason` ? p.listStoreFilter : d,
    { data: h } = _({ ...Kc(Oq(t)), enabled: r && o === `popularity` }),
    { data: g } = _({ ...Wr(s, Tn.accountid), enabled: r && o === `wishlist` }),
    { data: v } = _({
      ...mq(s, Tn.accountid),
      enabled: r && o === `interactive_recommender`,
    }),
    { data: y } = _({
      ...Yt(s, l, Tn.accountid, f, t.smart_section_wishlist_onsale_sort),
      enabled: r && o === `wishlist_onsale`,
    }),
    { data: x } = _({
      ..._q(c, s, u, Tn.accountid, f),
      enabled: r && o === `interactive_recommender_onsale`,
    }),
    { data: S } = _({
      ...no(c, s, l, Tn.accountid, `dlc`, f),
      enabled: r && o === `dlc_onsale`,
    }),
    { data: C } = _({
      ...no(c, s, l, Tn.accountid, `music`, f),
      enabled: r && o === `dlc_music_onsale`,
    }),
    { data: w } = _({
      ...KY(s, l, t, d),
      enabled: r && (o === `tag` || o === `top_n` || o === `all_discounted`),
    }),
    { data: T } = _({ ...qY(s, l, t, d), enabled: r && o === `topwishlisted` }),
    E = YY(e, t),
    D = o === `game_list`,
    O = o === `tag_recommender`,
    k = Tq(e, r && (E || D || O)),
    A = E && k === !0,
    { data: ee } = _({
      ...IY(l, Tn.accountid, e, t, rX(t), d, k === !0),
      enabled: r && O && k !== void 0,
    }),
    te = ee ?? zY,
    { data: j, isPending: ne } = _({
      ...wt(s, Tn.accountid, Tn.country_code),
      enabled: r && D,
    }),
    { data: re } = Ya({
      ...PJ(s, l, D && k !== void 0 && !ne ? JY(e, t, d, En(j), k) : void 0, r),
    }),
    ie = (0, B.useMemo)(() => IJ(re), [re]),
    ae = aX(e, t),
    { data: oe } = _({
      ...uq(s, l, Tn.accountid, p.contentHub),
      enabled: r && o === `discount_reason`,
    }),
    { data: se } = _({
      ...jq(c, e.clanSteamID.GetAccountID(), Aq(t) ?? ``),
      enabled: r && o === `creator_list`,
    }),
    le = (0, B.useMemo)(() => se && Mq(t, se, a), [t, se, a]),
    { data: ue } = _({ ...ce(s, Tn.accountid), enabled: r && WY(o) }),
    { data: de } = _({ ...Eq(c, e), enabled: r && A }),
    fe = !E || k === void 0 ? void 0 : A ? de : null,
    pe = (0, B.useMemo)(
      () => ({
        compatAppList: h,
        wishlistAppIDs: g,
        recommendedAppIDs: v,
        wishlistOnSaleAppIDs: y,
        recommendedOnSaleAppIDs: x,
        ownedDLCOnSaleAppIDs: S,
        ownedSoundtracksOnSaleAppIDs: C,
        discountedItems: w,
        topWishlistedItems: T,
        tagRecommenderCapsules: te,
        gameListCapsules: ie,
        personalizedCarousels: ae,
        recommendedDiscounts: oe,
        creatorListAppIDs: le,
        ownedAppIDs: ue,
        tabStoreFilter: m,
        creatorHomeLockedAppIDs: fe,
      }),
      [h, g, v, y, x, S, C, w, T, te, ie, ae, oe, le, ue, m, fe],
    ),
    me = !!m && GY(o),
    he = (0, B.useMemo)(
      () => (me ? eX(e, t, pe, 1 / 0) : void 0),
      [me, e, t, pe],
    ),
    { data: ge } = _({
      ...EY(c, u, he, m, rX(t)),
      enabled: r && me && he !== void 0,
    }),
    _e = (0, B.useMemo)(
      () => (o === `manual` ? QY(e, t, i) : void 0),
      [o, e, t, i],
    ),
    ve = !!d && o === `manual`,
    { data: ye } = _({
      ...DY(c, u, _e, d, _e?.length ?? 0),
      enabled: r && ve && _e !== void 0,
    }),
    { data: be } = _({ ...Dq(c, u, e, _e), enabled: r && A && _e !== void 0 });
  return (0, B.useMemo)(() => {
    let n = $Y(
      e,
      t,
      i,
      {
        ...pe,
        tabFilteredAppIDs: ge,
        tabFilteredItems: ye,
        lockFilteredItems: be,
      },
      a,
    );
    return n && KK(e, t, n, a);
  }, [e, t, i, pe, ge, ye, be, a]);
}
function lX(e) {
  return (cX(e.event, e.section), null);
}
function uX(e, t) {
  let n = Ua(),
    r = l({
      queries: e.map((e) => {
        let r = yi(n, e);
        return t ? { ...r, enabled: !1 } : r;
      }),
      combine: dX,
    });
  return (0, B.useMemo)(() => {
    if (t || !r.some((e) => e === void 0))
      return e.filter((e, t) => !RJ(r[t], !1));
  }, [e, r, t]);
}
function dX(e) {
  return e.map((e) => e.data);
}
function fX(e) {
  let {
      className: t,
      url: n,
      style: r,
      children: i,
      bSkipForcingStoreLink: a,
      bOpenInline: o,
      bFocusable: s = !0,
      fnCanTakeFocus: c,
    } = e,
    l = a ? n : n ? pX(n, F.STORE_BASE_URL) : void 0,
    u = ga(l);
  return u
    ? (0, z.jsx)(un, {
        href: u,
        target: F.IN_CLIENT || o ? void 0 : `_blank`,
        className: t,
        style: r,
        rel: `noopener noreferrer`,
        focusable: s,
        fnCanTakeFocus: c,
        children: i,
      })
    : (0, z.jsx)(`span`, { style: r, className: t, children: i });
}
function pX(e, t) {
  try {
    let n = new URL(t),
      r = new URL(e);
    return n.href.replace(/\/$/, ``) + r.pathname + r.search + r.hash;
  } catch {
    return ``;
  }
}
function mX(e) {
  let { section: t } = e;
  return !t.label_link || t.label_link_style
    ? null
    : (0, z.jsx)(`div`, {
        className: TU,
        children: (0, z.jsx)(fX, {
          url: t.label_link,
          children: L.Localize(`#btn_live_streams_all`),
        }),
      });
}
var hX = `KDJh8Ln6DTA-`,
  gX = `cwU-YKIjBO4-`,
  _X = {
    bFitToWindow: !0,
    bOverlapHorizontal: !0,
    bMatchWidth: !1,
    bShiftToFitWindow: !0,
    bDisablePopTop: !0,
  };
function vX(e) {
  let { setRemoteClientID: t, rgSessions: n } = e,
    r = (0, B.useCallback)(
      (e) => {
        n?.length &&
          Kn(
            (0, z.jsx)(yX, { sessions: n, setRemoteDownloadClientId: t }),
            e,
            _X,
          );
      },
      [t, n],
    );
  return n?.length
    ? (0, z.jsx)(`button`, {
        onClick: r,
        className: hX,
        children: (0, z.jsx)(xX, {}),
      })
    : null;
}
function yX({ sessions: e, setRemoteDownloadClientId: t }) {
  return (0, z.jsx)(`ul`, {
    className: gX,
    children: e.map((e) =>
      (0, z.jsx)(
        Be,
        {
          onSelected: () => {
            t(e.client_instanceid);
          },
          children: M(
            `#GamesList_Client_Indicator`,
            bX(e.device_type) ?? ``,
            e.machine_name,
          ),
        },
        e.client_instanceid,
      ),
    ),
  });
}
function bX(e) {
  switch (e) {
    case 1:
      return M(`#Library_DeviceType_PC`);
    case 544:
      return M(`#Library_DeviceType_SteamDeck`);
    case 546:
      return M(`#Library_DeviceType_SteamMachine`);
    case Bn:
      return M(`#Library_DeviceType_SteamFrame`);
    default:
      return;
  }
}
function xX(e) {
  return (0, z.jsx)(`svg`, {
    xmlns: `http://www.w3.org/2000/svg`,
    viewBox: `0 0 13 8`,
    fill: `none`,
    ...e,
    children: (0, z.jsx)(`path`, {
      fill: `currentColor`,
      d: `M12.6128 1.7121C12.7616 1.56087 12.8428 1.3684 12.8428 1.14155C12.8428 0.687862 12.491 0.323534 12.0446 0.323534C11.8214 0.323534 11.6184 0.419772 11.4628 0.577877L6.83601 5.38975L2.22271 0.577877C2.06712 0.419772 1.85743 0.323534 1.64097 0.323534C1.19452 0.323534 0.842773 0.687862 0.842773 1.14155C0.842773 1.3684 0.923946 1.56087 1.07276 1.71211L6.21369 7.06016C6.38956 7.25264 6.60602 7.342 6.84277 7.34888C7.07953 7.34888 7.28246 7.25264 7.4651 7.06016L12.6128 1.7121Z`,
    }),
  });
}
var SX = `O2hPihu9CRE-`,
  CX = `QhSrcq93V7k-`,
  wX = `_7MjE60RYT0Q-`,
  TX = `UlZXEOyFPCE-`,
  EX = `_8wO4Yx-lIIo-`,
  DX = `FA82eVIC918-`,
  OX = `_0sgpZmAY-zs-`,
  kX = `RLntJ4QtQLU-`;
function AX(e) {
  let { appid: t } = e,
    n = A(t),
    { data: r } = li(n),
    [i, a, o] = na(!1),
    { mutateAsync: s } = Bc({ appid: t }),
    [c, l] = (0, B.useState)(!1),
    u = j(t);
  return !r || u
    ? null
    : (0, z.jsxs)(z.Fragment, {
        children: [
          (0, z.jsxs)(Co, {
            onClick: async () => {
              try {
                (l(!0), await s(), Xe(), l(!1), a());
              } catch (e) {
                (l(!1),
                  console.error(
                    `Error AddToLibraryActionWithRemoteInstall`,
                    e,
                  ));
              }
            },
            children: [
              c && (0, z.jsx)(Te, { size: `small` }),
              M(`#Sale_AddToLibrary_NoPlus`),
            ],
          }),
          (0, z.jsx)(va, {
            children: (0, z.jsx)(Qt, {
              active: i,
              children: (0, z.jsx)(Gn, {
                strTitle: M(`#Sale_AddedToLibrary`),
                strDescription: Yr(
                  `#Sale_AddToLibrary_DialogDesc`,
                  (0, z.jsx)(`span`, { className: wX, children: r.name || `` }),
                ),
                closeModal: o,
                bAlertDialog: !0,
                children: (0, z.jsx)(jX, { id: n }),
              }),
            }),
          }),
        ],
      });
}
function jX(e) {
  let { id: t } = e,
    n = Fe(),
    [r, i] = (0, B.useState)(0),
    [a, o] = (0, B.useState)(!1),
    { data: s } = ja(t);
  if (!t || !(`appid` in t) || qt.IN_CLIENT || !s) return null;
  let c = n.data?.sessions?.filter((e) => {
    switch (e.device_type) {
      default:
      case 1:
        {
          if (!e.os_type) return !1;
          let t = be(e.os_type);
          if (
            (s.windows && t.includes(`Windows`)) ||
            (s.mac && t.includes(`Mac`)) ||
            (s.steamos_linux && t.includes(`Linux`))
          )
            return !0;
        }
        break;
      case 544:
        return s.windows || s.steamos_linux;
    }
    return !1;
  });
  if (c && c?.length > 0) {
    let e = c[r];
    return (0, z.jsx)(`div`, {
      className: SX,
      children: a
        ? (0, z.jsx)(NX, { session: e })
        : (0, z.jsxs)(z.Fragment, {
            children: [
              (0, z.jsx)(MX, {
                rgAcceptableSession: c,
                session: e,
                setSessionIndex: i,
              }),
              (0, z.jsx)(`div`, {
                className: DX,
                children: (0, z.jsx)(PX, {
                  appid: t.appid,
                  session: e,
                  setRemoteDownloadRequested: o,
                }),
              }),
            ],
          }),
    });
  }
  return null;
}
function MX(e) {
  let { rgAcceptableSession: t, session: n, setSessionIndex: r } = e;
  return (0, z.jsxs)(z.Fragment, {
    children: [
      (0, z.jsx)(`div`, { children: M(`#Sale_AddToLibrary_RemoteDownload`) }),
      (0, z.jsxs)(`div`, {
        className: OX,
        children: [
          (0, z.jsx)(`span`, { className: kX, children: n.machine_name }),
          (0, z.jsx)(vX, {
            rgSessions: t,
            setRemoteClientID: (e) => {
              let n = t.findIndex((t) => t.client_instanceid === e);
              n >= 0 && r(n);
            },
          }),
        ],
      }),
    ],
  });
}
function NX(e) {
  let { session: t } = e;
  return (0, z.jsxs)(`div`, {
    className: TX,
    children: [
      M(`#Sale_AddToLibrary_DownloadStarted`),
      (0, z.jsx)(`br`, {}),
      (0, z.jsx)(`a`, {
        href: `${qt.COMMUNITY_BASE_URL}my/games?tab=all&clientid=${t.client_instanceid}`,
        children: M(`#Sale_AddToLibrary_SeeDownloadProgress`),
      }),
    ],
  });
}
function PX(e) {
  let { appid: t, session: n, setRemoteDownloadRequested: r } = e,
    i = Pe(t, n.client_instanceid);
  return (0, z.jsxs)(z.Fragment, {
    children: [
      (0, z.jsxs)(Co, {
        onClick: () => {
          (i.mutateAsync(), r(!0));
        },
        children: [(0, z.jsx)(zn, {}), M(`#Button_StartDownload`)],
      }),
      (0, z.jsx)(`div`, {
        className: EX,
        children: (0, z.jsx)(`a`, {
          href: `https://help.steampowered.com/faqs/view/1025-BD94-12FC-3409`,
          className: CX,
          children: M(`#Button_Learn`),
        }),
      }),
    ],
  });
}
function FX(e) {
  let {
    rgTagIDs: t,
    bShowEvenIfNoTags: n,
    bHideTitle: r,
    bLargeText: i,
    bNoStoreLinks: a,
  } = e;
  return t?.length > 0 || n
    ? (0, z.jsxs)(`div`, {
        className: P(as, i ? hs : ``, `SaleTagBlockCtn`),
        children: [
          !r &&
            (0, z.jsx)(`div`, {
              className: P(`F3fTh-GlONs-`, `WidgetTagTitle`),
              children: L.Localize(`#GameHover_Tags`),
            }),
          t?.length > 0
            ? (0, z.jsx)(`div`, {
                className: P(gs, `TagBox`),
                children: t.map((e) =>
                  (0, z.jsx)(LX, { tagid: e, bNoStoreLinks: a }, e),
                ),
              })
            : (0, z.jsx)(`div`, { children: L.Localize(`#Broadcast_None`) }),
        ],
      })
    : null;
}
function IX(e) {
  let { tagid: t, className: n } = e,
    r = Tr(t, F.LANGUAGE);
  if (!r) return null;
  let i = vt(Hn(F.LANGUAGE)),
    a = `${F.STORE_BASE_URL}tags/${i}/${r}`;
  return (0, z.jsx)(fX, {
    url: a,
    className: P(_s, `WidgetTag`, n),
    children: r,
  });
}
function LX(e) {
  let { tagid: t, className: n, bNoStoreLinks: r } = e,
    i = vt(Hn(F.LANGUAGE)),
    a = Tr(t, F.LANGUAGE),
    o = `${F.STORE_BASE_URL}tags/${i}/${a}`;
  return a
    ? r
      ? (0, z.jsx)(`div`, { className: P(_s, `WidgetTag`, n), children: a })
      : (0, z.jsx)(fX, {
          url: o,
          className: P(_s, `WidgetTag`, n),
          children: a,
        })
    : null;
}
export {
  Yq as $,
  Rc as $a,
  ny as $i,
  XH as $n,
  rc as $o,
  yF as $r,
  Ka as $s,
  aG as $t,
  xJ as A,
  Cd as Aa,
  XO as Ai,
  KU as An,
  Ws as Ao,
  SV as Ar,
  zo as As,
  rK as At,
  iJ as B,
  kl as Ba,
  Vx as Bi,
  sW as Bn,
  Js as Bo,
  GL as Br,
  Qs as Bs,
  PG as Bt,
  qJ as C,
  fp as Ca,
  Qk as Ci,
  MU as Cn,
  Tc as Co,
  qV as Cr,
  ns as Cs,
  $G as Ct,
  LJ as D,
  wd as Da,
  Xk as Di,
  qU as Dn,
  bs as Do,
  UV as Dr,
  Xo as Ds,
  qG as Dt,
  RJ as E,
  Ad as Ea,
  Yk as Ei,
  xU as En,
  ys as Eo,
  GV as Er,
  Wo as Es,
  HG as Et,
  _J as F,
  Eu as Fa,
  zO as Fi,
  wW as Fn,
  oc as Fo,
  AB as Fr,
  ms as Fs,
  aK as Ft,
  qq as G,
  H as Ga,
  eb as Gi,
  $U as Gn,
  tc as Go,
  pI as Gr,
  Eo as Gs,
  vG as Gt,
  Uq as H,
  cu as Ha,
  nx as Hi,
  BU as Hn,
  Ao as Ho,
  kI as Hr,
  Es as Hs,
  wG as Ht,
  uJ as I,
  Tu as Ia,
  qO as Ii,
  XU as In,
  dc as Io,
  rB as Ir,
  fs as Is,
  nK as It,
  Bq as J,
  Kc as Ja,
  Jy as Ji,
  uU as Jn,
  Ys as Jo,
  dI as Jr,
  mo as Js,
  fG as Jt,
  Iq as K,
  Cl as Ka,
  $y as Ki,
  mU as Kn,
  Hs as Ko,
  fI as Kr,
  vo as Ks,
  yG as Kt,
  aJ as L,
  Ol as La,
  jO as Li,
  bU as Ln,
  uc as Lo,
  Kz as Lr,
  Lo as Ls,
  LG as Lt,
  CJ as M,
  hd as Ma,
  RO as Mi,
  HU as Mn,
  bc as Mo,
  WB as Mr,
  _c as Ms,
  lK as Mt,
  gJ as N,
  cd as Na,
  GO as Ni,
  GU as Nn,
  Ls as No,
  UB as Nr,
  ds as Ns,
  KG as Nt,
  HJ as O,
  Td as Oa,
  ij as Oi,
  VU as On,
  fc as Oo,
  JV as Or,
  Io as Os,
  oK as Ot,
  hJ as P,
  ku as Pa,
  JO as Pi,
  vU as Pn,
  Ts as Po,
  HB as Pr,
  Fo as Ps,
  GG as Pt,
  tJ as Q,
  Ic as Qa,
  py as Qi,
  eU as Qn,
  zs as Qo,
  AF as Qr,
  Ya as Qs,
  uG as Qt,
  Hq as R,
  jl as Ra,
  EO as Ri,
  OU as Rn,
  is as Ro,
  Fz as Rr,
  gs as Rs,
  IG as Rt,
  rY as S,
  mp as Sa,
  wk as Si,
  kU as Sn,
  ec as So,
  oH as Sr,
  ts as Ss,
  tK as St,
  GJ as T,
  Fd as Ta,
  bk as Ti,
  tW as Tn,
  vs as To,
  eH as Tr,
  ko as Ts,
  JG as Tt,
  Vq as U,
  su as Ua,
  Rb as Ui,
  rW as Un,
  rs as Uo,
  bI as Ur,
  wo as Us,
  gG as Ut,
  rJ as V,
  ru as Va,
  Bx as Vi,
  JU as Vn,
  Xs as Vo,
  KI as Vr,
  ls as Vs,
  DG as Vt,
  Rq as W,
  Ml as Wa,
  wb as Wi,
  hU as Wn,
  sc as Wo,
  gI as Wr,
  To as Ws,
  _G as Wt,
  Qq as X,
  Hc as Xa,
  Yy as Xi,
  ZH as Xn,
  Ec as Xo,
  RF as Xr,
  so as Xs,
  pG as Xt,
  Wq as Y,
  Uc as Ya,
  qy as Yi,
  sU as Yn,
  Po as Yo,
  lI as Yr,
  ao as Ys,
  mG as Yt,
  nJ as Z,
  Bc as Za,
  _y as Zi,
  $H as Zn,
  Zs as Zo,
  kF as Zr,
  io as Zs,
  dG as Zt,
  tY as _,
  Bp as _a,
  Mk as _i,
  RU as _n,
  mc as _o,
  uH as _r,
  Ko as _s,
  QG as _t,
  iX as a,
  cv as aa,
  GN as ai,
  tG as an,
  Ks as ao,
  HH as ar,
  xs as as,
  kq as at,
  sY as b,
  wp as ba,
  vA as bi,
  eW as bn,
  Vs as bo,
  sH as br,
  Cs as bs,
  WG as bt,
  aX as c,
  uv as ca,
  CM as ci,
  GW as cn,
  ic as co,
  FH as cr,
  as as cs,
  xq as ct,
  xY as d,
  Y as da,
  kA as di,
  MW as dn,
  Us as do,
  SH as dr,
  Go as ds,
  pq as dt,
  ty as ea,
  TF as ei,
  oG as en,
  Pc as eo,
  tU as er,
  No as es,
  Fq as et,
  bY as f,
  Cm as fa,
  cj as fi,
  LU as fn,
  cs as fo,
  yH as fr,
  As as fs,
  uq as ft,
  eY as g,
  Up as ga,
  uj as gi,
  vW as gn,
  lc as go,
  mH as gr,
  qo as gs,
  uK as gt,
  $J as h,
  Vp as ha,
  tA as hi,
  yU as hn,
  pc as ho,
  hH as hr,
  ks as hs,
  fK as ht,
  fX as i,
  Dv as ia,
  cP as ii,
  ZW as in,
  ws as io,
  WH as ir,
  Cc as is,
  Nq as it,
  yJ as j,
  G as ja,
  YO as ji,
  UU as jn,
  Gs as jo,
  _V as jr,
  Ro as js,
  UG as jt,
  VJ as k,
  Sd as ka,
  wA as ki,
  _W as kn,
  vc as ko,
  AV as kr,
  Ho as ks,
  iK as kt,
  cX as l,
  $m as la,
  Ik as li,
  RW as ln,
  ac as lo,
  PH as lr,
  hc as ls,
  vq as lt,
  nY as m,
  vm as ma,
  Pk as mi,
  FU as mn,
  Mo as mo,
  vH as mr,
  Bo as ms,
  pK as mt,
  FX as n,
  Gv as na,
  uF as ni,
  sG as nn,
  kc as no,
  qH as nr,
  yc as ns,
  Pq as nt,
  XY as o,
  dv as oa,
  WN as oi,
  eG as on,
  qs as oo,
  UH as or,
  us as os,
  Oq as ot,
  dY as p,
  J as pa,
  aj as pi,
  IU as pn,
  gc as po,
  bH as pr,
  Ss as ps,
  mK as pt,
  Lq as q,
  xl as qa,
  X as qi,
  fU as qn,
  wc as qo,
  uI as qr,
  ho as qs,
  bG as qt,
  mX as r,
  wv as ra,
  FP as ri,
  iG as rn,
  Dc as ro,
  KH as rr,
  Ns as rs,
  Zq as rt,
  lX as s,
  _v as sa,
  fN as si,
  UW as sn,
  ps as so,
  RH as sr,
  jo as ss,
  Cq as st,
  IX as t,
  Uv as ta,
  xF as ti,
  cG as tn,
  Nc as to,
  QH as tr,
  Sc as ts,
  Gq as tt,
  uX as u,
  Zm as ua,
  xA as ui,
  IW as un,
  Bs as uo,
  xH as ur,
  es as us,
  bq as ut,
  oY as v,
  bp as va,
  Dk as vi,
  zU as vn,
  xc as vo,
  dH as vr,
  Jo as vs,
  ZG as vt,
  KJ as w,
  Ld as wa,
  Sk as wi,
  AU as wn,
  nc as wo,
  $V as wr,
  os as ws,
  YG as wt,
  iY as x,
  q as xa,
  EA as xi,
  CW as xn,
  cc as xo,
  lH as xr,
  Ds as xs,
  eK as xt,
  aY as y,
  Sp as ya,
  DA as yi,
  CU as yn,
  Zo as yo,
  cH as yr,
  ss as ys,
  XG as yt,
  zq as z,
  Al as za,
  YD as zi,
  EU as zn,
  $s as zo,
  dR as zr,
  Yo as zs,
  MG as zt,
};
