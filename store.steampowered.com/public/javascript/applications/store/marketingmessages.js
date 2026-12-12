/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/
const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./chunk~035fbeff8f.js",
      "./chunk~f025431ab0.js",
      "./chunk~01cfc309bf.js",
      "./main.js",
      "../../../css/applications/store/chunk~bcf59b1f6b.css",
      "./chunk~f6ebb80c8b.js",
      "./chunk~c0f9f0eb46.js",
      "../../../css/applications/store/chunk~1dc2296506.css",
      "../../../css/applications/store/chunk~035fbeff8f.css",
    ]),
) => i.map((i) => d[i]);

import { o as e, r as t } from "./chunk~f025431ab0.js";
import {
  B as n,
  H as r,
  I as i,
  It as a,
  N as o,
  Ot as s,
  P as c,
  dt as l,
  et as u,
  kt as d,
  l as f,
  ot as p,
  r as ee,
  z as te,
} from "./chunk~01cfc309bf.js";
import {
  Co as ne,
  Fs as re,
  So as ie,
  as as ae,
  n as oe,
  sr as se,
  wo as ce,
  zt as le,
} from "./chunk~6b8ddcaac8.js";
import { C as ue, S as de, p as fe } from "./chunk~4eed35ad1f.js";
import { t as m } from "./chunk~4c13037b22.js";
import "./chunk~19394a4118.js";
import { n as pe } from "./chunk~cbbb6ae37c.js";
import { t as me } from "./chunk~f4c928a27a.js";
import { o as he } from "./chunk~af36c62e9f.js";
import { t as ge } from "./chunk~eefd71512b.js";
import { t as _e } from "./chunk~429133cc70.js";
import { r as ve } from "./chunk~e70aabe4d7.js";
import {
  a as ye,
  c as be,
  f as xe,
  l as Se,
  o as Ce,
  p as we,
  s as Te,
  t as Ee,
} from "./chunk~7dcf2f426f.js";
import { n as De } from "./chunk~3ea79bd96d.js";
import { t as Oe } from "./chunk~166d91af35.js";
import { a as ke } from "./chunk~fc8a9e4879.js";
import {
  $v as Ae,
  AS as h,
  Ab as je,
  Cu as Me,
  Du as Ne,
  ES as Pe,
  Eb as Fe,
  Eu as Ie,
  Fc as g,
  Hc as _,
  Hv as Le,
  Jl as Re,
  Ku as ze,
  Lb as Be,
  Lc as Ve,
  Q as He,
  Qu as v,
  Su as Ue,
  Sy as We,
  TS as y,
  Vv as Ge,
  Wv as b,
  Xr as Ke,
  Yu as qe,
  Zb as Je,
  _l as x,
  _r as Ye,
  _t as S,
  _u as Xe,
  _v as Ze,
  ad as Qe,
  bu as $e,
  bx as C,
  db as et,
  dt as tt,
  du as nt,
  ex as w,
  gx as rt,
  in as it,
  kx as T,
  lS as at,
  lc as ot,
  lr as st,
  lx as E,
  mr as ct,
  ob as lt,
  qb as ut,
  ql as dt,
  rb as D,
  rl as ft,
  ry as pt,
  sa as mt,
  sb as O,
  sl as ht,
  uy as gt,
  vx as k,
  wc as _t,
  wu as A,
  wy as vt,
  xb as yt,
  xu as bt,
  yb as xt,
  zv as St,
} from "./main.js";
import { t as Ct } from "./chunk~d7992cfd18.js";
import { t as wt } from "./chunk~10e8e3d739.js";
var j = l(),
  M = e(a()),
  N = class e {
    m_SteamInterface;
    m_setMessagesSeen = new Set();
    static sm_DefaultDataRequest = { include_release: !0, include_assets: !0 };
    constructor(e) {
      this.m_SteamInterface = e;
    }
    static sm_Instance;
    static Init(t) {
      e.sm_Instance = new e(t);
    }
    static Get() {
      return (
        at(e.sm_Instance, `MarketingMessages store not initialized`),
        e.sm_Instance
      );
    }
    async GetMessageList(t, n = !1) {
      if (!C.logged_in) return [];
      let r = T.Init(bt);
      (r.Body().set_country_code(k.COUNTRY),
        r.Body().set_elanguage(h(k.LANGUAGE)),
        r.Body().set_client_package_version(t.nClientPackageVersion),
        r.Body().set_operating_system(t.eOSType),
        n && r.Body().set_include_seen_messages(!0),
        Ie(r),
        Ne(r, e.sm_DefaultDataRequest));
      let i = await A.GetMarketingMessagesForUser(
        this.m_SteamInterface.GetServiceTransport(),
        r,
      );
      if (i.GetEResult() != 1)
        throw `Error loading marketing messages: ${i.GetEResult()}`;
      if (n)
        for (let e of i.Body().messages()) {
          let t = e.message().gid();
          e.already_seen() && t && this.m_setMessagesSeen.add(t);
        }
      return i.Body().messages();
    }
    async GetSingleMessage(t, n) {
      let r = T.Init($e);
      (r.Body().set_gid(t), Ie(r), Ne(r, e.sm_DefaultDataRequest));
      let i;
      if (
        ((i =
          n || C.logged_in
            ? await A.GetDisplayMarketingMessageForUser(
                this.m_SteamInterface.GetServiceTransport(),
                r,
              )
            : await A.GetDisplayMarketingMessage(
                this.m_SteamInterface.GetAnonymousServiceTransport(),
                r,
              )),
        i.GetEResult() != 1)
      )
        throw `Error loading marketing messages: ${i.GetEResult()}`;
      return i.Body().message();
    }
    MarkMessageSeen(e, t, n) {
      if (this.m_setMessagesSeen.has(e)) return;
      let r = T.Init(Me);
      (r.Body().set_gid(e),
        r.Body().set_display_index(t),
        r.Body().set_template_type(n),
        A.MarkMessageSeen(this.m_SteamInterface.GetServiceTransport(), r),
        this.m_setMessagesSeen.add(e));
    }
    BIsMessageSeen(e) {
      return this.m_setMessagesSeen.has(e);
    }
  };
function Tt(e) {
  if (!e) return null;
  try {
    let t = JSON.parse(e);
    return (
      (t.use_additional_fields &&=
        t.use_additional_fields === `true` || t.use_additional_fields === 1),
      (t.use_custom_legal_text &&=
        t.use_custom_legal_text === `true` || t.use_custom_legal_text === 1),
      (t.last_asset_mtime &&= parseInt(t.last_asset_mtime)),
      (t.ll_image = t.ll_image || {}),
      t
    );
  } catch {}
  return null;
}
function Et(e) {
  return `© ${new Date().getFullYear()} Valve Corporation${e ? ` and ` + e : ``}. <br/>All trademarks are property of their respective owners in the US and other countries.`;
}
var P = class {
  m_message;
  m_templateVars = void 0;
  m_associatedItemKey;
  m_rgRecommendedAppIDs;
  m_nSaleItemCount;
  constructor(e) {
    (s(this),
      (this.m_message = e),
      (this.m_templateVars = Tt(e.template_vars_json()) ?? { ll_image: {} }));
    let t = e.associated_item(!1);
    ((this.m_associatedItemKey = t
      ? gt({ item_type: t.item_type(), id: t.id() })
      : void 0),
      (this.m_rgRecommendedAppIDs = e
        .recommended_items()
        .map((e) => e.appid())
        .filter((e) => !!e)),
      (this.m_nSaleItemCount = e.sale_item_count()));
  }
  get id() {
    return this.m_message.gid();
  }
  GetType() {
    return this.m_message.type();
  }
  static GetTypeAsLocalizedString(e) {
    switch (e) {
      case 2:
        return O(`#spotlight_weekend_deal`);
      case 11:
        return O(`#spotlight_midweek_madness`);
      case 12:
        return O(`#spotlight_daily_deal`);
      case 1:
        return O(`#msg_available_everywhere`);
      case 17:
        return O(`#msg_new_game`);
      case 3:
        return O(`#msg_prepurchase_now`);
      case 4:
        return O(`#msg_play_now`);
      case 5:
        return O(`#label_pre_load_now`);
      case 10:
        return O(`#label_just_updated`);
      case 13:
        return O(`#label_new_dlc_available`);
      case 14:
        return O(`#label_free_weekend`);
      case 15:
        return O(`#msg_on_sale_now`);
      case 16:
        return O(`#msg_play_beta_now`);
    }
    return null;
  }
  GetTemplateType() {
    return this.m_message.template_type();
  }
  GetTemplateTypeForReporting() {
    if (
      this.GetTemplateVars().custom_display &&
      this.GetTemplateVars().custom_display.startsWith(`replay`)
    )
      return 5;
    switch (this.GetTemplateVars().custom_display) {
      case `dlc_override`:
        return 4;
      case `mm_auto_render`:
        return 7;
      case `partner_event`:
        return 6;
      case `featured_video`:
        return 3;
    }
    return this.BShouldShowSaleItems() ? 8 : 1;
  }
  GetTemplateVars() {
    return this.m_templateVars;
  }
  GetLocalizedAltText(e) {
    return (
      this.m_templateVars?.localized_alt_text?.[e] ||
      this.m_templateVars?.localized_alt_text?.[D.GetELanguageFallback(e)] ||
      void 0
    );
  }
  GetTemplateImage() {
    let e = this.m_templateVars.ll_image?.[k.LANGUAGE],
      t = h(k.LANGUAGE);
    return (
      !e &&
        k.LANGUAGE == y(27) &&
        ((e = this.m_templateVars.ll_image?.LATAM), (t = 27)),
      e || ((e = this.m_templateVars.ll_image?.english), (t = 0)),
      [e?.path, t]
    );
  }
  GetTemplateBackgroundImage() {
    let e = this.m_templateVars.background?.[k.LANGUAGE],
      t = h(k.LANGUAGE);
    return (
      e || ((e = this.m_templateVars.background?.english), (t = 0)),
      [e?.path, t]
    );
  }
  GetFeaturedVideoMP4URL() {
    return this.m_templateVars.featured_video_mp4;
  }
  GetFeaturedVideoWebMURL() {
    return this.m_templateVars.featured_video_webm;
  }
  GetFeaturedVideoAutoPlay() {
    return !!this.m_templateVars.featured_video_autoplay;
  }
  GetFeaturedVideoLoop() {
    return !!this.m_templateVars.featured_video_loop;
  }
  GetPosterImage() {
    let e = this.m_templateVars.poster?.[k.LANGUAGE],
      t = h(k.LANGUAGE);
    return (
      e || ((e = this.m_templateVars.poster?.english), (t = 0)), [e?.path, t]
    );
  }
  GetSubtitleObj() {
    return this.m_templateVars.subtitles;
  }
  GetDLCAppIDs() {
    return (this.m_templateVars.additional_featuring ?? [])
      .map((e) => e.appid)
      .filter((e) => !!e);
  }
  GetAutoRenderWithoutAssetOverrides() {
    return !!this.m_templateVars.autorender_assets_without_overrides;
  }
  GetGID() {
    return this.m_message.gid();
  }
  SetDLCAppIDOverride(e) {
    ((this.m_templateVars.additional_featuring = e.map((e) => ({ appid: e }))),
      (this.m_templateVars.custom_display = `dlc_override`));
  }
  GetRecommendedAppIDs() {
    return this.m_rgRecommendedAppIDs;
  }
  GetSaleItemCount() {
    return this.m_nSaleItemCount;
  }
  BShouldShowSaleItems() {
    let e = !this.GetTemplateVars().custom_display,
      t = !!this.GetTemplateVars().sale_clan_event_gid,
      n = this.m_rgRecommendedAppIDs.length >= 2;
    return e && t && n;
  }
  SetRecommendedAppIDsOverride(e) {
    this.m_rgRecommendedAppIDs = e;
  }
  OverrideCustomText(e) {
    this.m_templateVars.button_text_custom = e;
  }
  OverrideURL(e) {
    this.m_templateVars.linkurl = e;
  }
  BHasTemplateAnimatedAssets() {
    return !!this.m_templateVars.has_animated_assets;
  }
  BHasTemplateAnimatedAssetForLanguage(e) {
    let t = y(e);
    return !!this.m_templateVars.mp4?.[t];
  }
  GetTemplateWebM(e) {
    let t = y(e);
    return this.m_templateVars.webm?.[t]?.path;
  }
  GetTemplateWebMWithFallback(e) {
    let t = y(e),
      n = this.m_templateVars.webm?.[t]?.path;
    if (n) return [n, e];
    let r = D.GetELanguageFallback(e),
      i = y(r);
    return [this.m_templateVars.webm?.[i]?.path, r];
  }
  GetTemplateMP4(e) {
    let t = y(e);
    return this.m_templateVars.mp4?.[t]?.path;
  }
  GetTemplateMP4WithFallback(e) {
    let t = y(e),
      n = this.m_templateVars.mp4?.[t]?.path;
    if (n) return [n, e];
    let r = D.GetELanguageFallback(e),
      i = y(r);
    return [this.m_templateVars.mp4?.[i]?.path, r];
  }
  GetLegalHTML() {
    return this.GetTemplateVars().use_custom_legal_text
      ? this.GetTemplateVars().custom_legal_text
      : Et(this.GetTemplateVars().partner);
  }
  get associated_item_key() {
    return this.m_associatedItemKey;
  }
  get associated_item_appid() {
    return this.m_message.associated_item(!1)?.appid();
  }
  GetAssociatedItemProto() {
    return this.m_message.associated_item(!1);
  }
};
ut([d], P.prototype, `m_templateVars`, void 0);
var Dt = `^(replay)([0-9]{4})`;
function Ot(e) {
  return e.match(Dt)?.[2];
}
function kt(e) {
  if (e) {
    let t = e.match(Dt);
    return !!t?.[2] && !isNaN(Number(t?.[2]));
  }
  return !1;
}
function At(e, t, n) {
  let { bIncludeSeenMessages: r, ...i } = t,
    {
      data: a,
      isLoading: o,
      isError: s,
    } = p({
      queryKey: [`MarketingMessages`, `List`, i, { bIncludeSeenMessages: !!r }],
      queryFn: () => e.GetMessageList(i, r),
      ...n,
    }),
    c = M.useMemo(() => a?.map((e) => new P(e.message())), [a]),
    l = Ze(),
    u = M.useRef(new Set());
  return (
    l &&
      c?.forEach((e) => {
        let t = e.id;
        if (!t || u.current.has(t)) return;
        let n = e.GetAssociatedItemProto();
        n && (l(n, N.sm_DefaultDataRequest), u.current.add(t));
      }),
    { rgMessages: o ? null : c, isError: s }
  );
}
function jt(e, t, n) {
  let { data: r, isError: i } = p({
      queryKey: [`MarketingMessages`, n ? `SinglePreivew` : `Single`, t],
      queryFn: () => e.GetSingleMessage(t, n),
      enabled: !!t,
    }),
    a = M.useMemo(() => {
      if (r) {
        let e = new P(r);
        if (n) {
          let t = E(`marketingmessage_preview_config`, `application_config`);
          (t?.dlc_appid_overrides?.length &&
            e.SetDLCAppIDOverride(t.dlc_appid_overrides),
            t?.recommended_appid_overrides?.length &&
              e.SetRecommendedAppIDsOverride(t.recommended_appid_overrides));
        }
        return e;
      }
    }, [r, n]),
    o = Ze(),
    s = M.useRef(new Set()),
    c = a?.id;
  if (o && a && c && !s.current.has(c)) {
    let e = a.GetAssociatedItemProto();
    e && (o(e, N.sm_DefaultDataRequest), s.current.add(c));
  }
  return { message: a, isError: i };
}
function Mt(e, t, n, r, i) {
  let a = T.Init(Ue);
  (a.Body().set_gid(t),
    a.Body().set_display_index(n),
    a.Body().set_template_type(r),
    a.Body().set_click_location(i),
    A.MarkMessageClicked(e, a));
}
var F = M.createContext({ setLegalText: void 0 });
function Nt() {
  return !!M.useContext(F).setLegalText;
}
function Pt() {
  return M.useContext(F).setLegalText || function (e) {};
}
function Ft(e) {
  let [t, n] = M.useState(),
    r = qe(`BrowserView.RegisterForMessageFromParent`),
    i = w(),
    a = M.useMemo(() => ({ setLegalText: r && !i ? n : void 0 }), [r, n, i]);
  return (0, j.jsxs)(F.Provider, {
    value: a,
    children: [r && (0, j.jsx)(It, { strLegalText: t }), e.children],
  });
}
function It(e) {
  let { strLegalText: t } = e,
    n = M.useRef(void 0);
  return (
    M.useEffect(() => {
      ((n.current = t),
        SteamClient.BrowserView.PostMessageToParent(
          `MarketingMessageLegal`,
          t || ``,
        ));
    }, [t]),
    M.useEffect(
      () =>
        wt((e) => {
          e == `MarketingMessageDialogReady` &&
            SteamClient.BrowserView.PostMessageToParent(
              `MarketingMessageLegal`,
              n.current,
            );
        }).unregister,
      [],
    ),
    null
  );
}
function Lt() {
  let e = n();
  return M.useMemo(() => {
    let t = new URLSearchParams(e.search);
    return {
      bIncludeSeenMessages: !!t.get(`include_seen`),
      nClientPackageVersion: parseInt(t.get(`client_package_version`) || `0`),
      eOSType: parseInt(t.get(`os_type`) || `0`),
      bLowBandwidthMode: !!t.get(`low_bandwidth`),
    };
  }, [e.search]);
}
function Rt(e) {
  let t = new URLSearchParams();
  return (
    e.bIncludeSeenMessages && t.append(`include_seen`, `1`),
    e.nClientPackageVersion &&
      t.append(`client_package_version`, e.nClientPackageVersion.toString()),
    e.eOSType && t.append(`os_type`, e.eOSType.toString()),
    e.bLowBandwidthMode && t.append(`low_bandwidth`, `1`),
    t.toString()
  );
}
function zt(e, t, n) {
  if (!n && e.BHasTemplateAnimatedAssets()) {
    let n = D.GetELanguageFallback(t);
    return (
      e.BHasTemplateAnimatedAssetForLanguage(t) ||
      e.BHasTemplateAnimatedAssetForLanguage(n)
    );
  }
  return !1;
}
function I(e, t, n, r) {
  if (!r || !r.path) return null;
  let i = n ? `?t=` + n : ``;
  return r.path.startsWith(`images`)
    ? `${k.MEDIA_CDN_URL}steam/marketing/${e}/${r.path}${i}`
    : `${k.BASE_URL_SHARED_CDN}store_item_assets/mm/${e}/${t}/${r.path}${i}`;
}
function Bt(e) {
  let { path: t, message: n, eLanguage: r, ...i } = e,
    a = n.GetTemplateVars()?.last_asset_mtime,
    o = I(n.id, r, a, { type: `file`, path: t }),
    s = n.GetLocalizedAltText(r);
  return (0, j.jsx)(`img`, { alt: s, ...i, src: o });
}
function Vt(e) {
  let { message: t, mp4Path: n, webmPath: r, language: i, ...a } = e,
    o = t.GetTemplateVars()?.last_asset_mtime,
    s = I(t.id, i, o, { type: `file`, path: r }),
    c = I(t.id, i, o, { type: `file`, path: n }),
    l = (0, M.useRef)(null);
  Ct(l);
  let u = (0, M.useRef)(!1),
    d = (0, M.useCallback)(() => {
      l.current &&
        (document.visibilityState === `visible`
          ? (u.current &&= (l.current.play(), !1))
          : l.current.paused || (l.current.pause(), (u.current = !0)));
    }, []);
  return (
    dt(document, `visibilitychange`, d),
    (0, M.useEffect)(() => d(), [d]),
    (0, j.jsxs)(`video`, {
      ...a,
      ref: l,
      children: [
        (0, j.jsx)(`source`, { src: s, type: `video/webm` }),
        (0, j.jsx)(`source`, { src: c, type: `video/mp4` }),
      ],
    })
  );
}
var Ht = `_0rg7QMNy7jY-`,
  Ut = `_9cacopcF0Dg-`,
  Wt = `GouFTCf51tc-`,
  Gt = `cwi8pT-5toI-`,
  Kt = `nzSsIHRDj78-`,
  qt = `Eo8SO7ZKWuE-`,
  Jt = `gxR5Tw6uJCI-`,
  Yt = `L-8gGuZ07gE-`,
  Xt = `_4UWrgYtZycQ-`,
  Zt = `JZpXsA-Xgmo-`,
  Qt = `_0b6eHRCoMso-`,
  $t = `fCMJE9GFrl4-`,
  L = `hoF4iyYjP-8-`,
  en = `xGRSgAVyH9M-`,
  tn = `py-AHaUAgpQ-`,
  nn = `tO2rzm85yrk-`,
  rn = `EpvEBC52J48-`,
  an = `IiPKTi2q3ko-`,
  on = `zwcqJ-kd93k-`,
  sn = `GpRe26KdcUA-`,
  cn = `dZQZQPAi8KY-`,
  ln = `_9eyq0UFYciQ-`,
  un = `ZWNrPcsxXHU-`,
  dn = `jNvS4xxa-PA-`,
  fn = `ViqT-upLYlU-`;
function R(e) {
  return (0, j.jsx)(`div`, {
    className: Wt,
    children: (0, j.jsx)(`div`, { className: Zt, children: e.children }),
  });
}
function z(e) {
  return (0, j.jsx)(`div`, { className: $t, children: e.children });
}
function B(e) {
  let { isBackgroundBlur: t, bOverrideUseBackgroundImage: n } = e,
    r = X(),
    i = Q(r.GetTemplateVars().linkurl, 1),
    [a, o] = n ? r.GetTemplateBackgroundImage() : r.GetTemplateImage();
  return (0, j.jsx)(_, {
    focusable: !0,
    noFocusRing: !0,
    className: g(L, t && `_0b6eHRCoMso-`),
    onActivate: i,
    children: a && (0, j.jsx)(Bt, { message: r, path: a, eLanguage: o }),
  });
}
function pn(e) {
  let { fnOnClick: t } = e,
    n = X(),
    r = h(k.LANGUAGE),
    [i, a] = n.GetTemplateMP4WithFallback(r),
    [o, s] = n.GetTemplateWebMWithFallback(r);
  return (
    at(
      a == s,
      `GameAnimatedImageViaVideo mismatch fallback languages eLang ${r} mp4 ${a} webm ${s}`,
    ),
    (0, j.jsx)(`div`, {
      className: en,
      children: (0, j.jsx)(_, {
        focusable: !0,
        noFocusRing: !0,
        className: g(L),
        onActivate: t,
        children: (0, j.jsx)(Vt, {
          muted: !0,
          autoPlay: !0,
          controls: !1,
          loop: !0,
          mp4Path: i,
          message: n,
          webmPath: o,
          language: k.IN_CLIENT ? s : a,
        }),
      }),
    })
  );
}
function V(e) {
  let { id: t } = e,
    { data: n } = St(t),
    r = n ? Ve(n, `main_capsule`) : void 0;
  return r ? (0, j.jsx)(mn, { strImageURL: r }) : null;
}
function mn(e) {
  return (0, j.jsx)(`div`, {
    className: g(L, tn, Qt),
    children: (0, j.jsx)(`img`, { src: e.strImageURL }),
  });
}
function hn(e) {
  let { strType: t, strTitle: n, bSmallTitle: r } = e;
  return (0, j.jsxs)(j.Fragment, {
    children: [
      (0, j.jsx)(`div`, { className: nn, children: t }),
      (0, j.jsx)(`div`, { className: g(rn, r && `RhkqxwedI4w-`), children: n }),
    ],
  });
}
function gn(e) {
  let { id: t, bPreview: n, bPreferAssetWithoutOverride: r } = e,
    { data: i } = b(t),
    a = i?.appid,
    o = w(),
    { bIsOwned: s } = ue(t),
    c = it(a),
    l = le(a),
    u = Ur(a ?? 0),
    d = (0, M.useMemo)(
      () =>
        n && (!u?.playtime_forever || !u?.rtime_last_played)
          ? {
              playtime_forever: 300,
              rtime_last_played: Math.floor(Date.now() / 1e3) - 432e3,
            }
          : u,
      [u, n],
    ),
    f = `steam://openurl/` + (m(i) ?? ``);
  s &&
    a &&
    (f = o
      ? `steam://open/games/details/${a}`
      : `steam://nav/games/details/${a}`);
  let p = Q(f, 4, s);
  return (0, j.jsxs)(`div`, {
    className: an,
    children: [
      (0, j.jsx)(x, {
        className: on,
        onClick: p,
        children: (0, j.jsx)(pe, {
          id: t,
          bPreferLibrary: !0,
          bPreferAssetWithoutOverride: r,
        }),
      }),
      (0, j.jsxs)(`div`, {
        className: sn,
        children: [
          (0, j.jsx)(`div`, {
            className: cn,
            children: (0, j.jsx)(x, {
              className: ln,
              onClick: p,
              children: i?.name,
            }),
          }),
          (0, j.jsxs)(`div`, {
            className: un,
            children: [
              (0, j.jsx)(x, {
                onClick: p,
                className: g(dn, fn),
                children: O(
                  s
                    ? `#EventDisplay_ViewInLibrary`
                    : `#EventDisplay_ViewStorePage`,
                ),
              }),
              !s &&
                (0, j.jsx)(j.Fragment, {
                  children: (0, j.jsxs)(`div`, {
                    className: `RGk4BbX6ZEc-`,
                    children: [
                      c &&
                        (0, j.jsx)(`span`, {
                          children: O(`#EventDisplay_OnWishlist`),
                        }),
                      !c &&
                        l &&
                        (0, j.jsx)(`span`, {
                          children: O(`#EventDisplay_Follow`),
                        }),
                    ],
                  }),
                }),
              s &&
                (0, j.jsxs)(j.Fragment, {
                  children: [
                    !!d?.rtime_last_played &&
                      (0, j.jsxs)(`div`, {
                        className: `RGk4BbX6ZEc-`,
                        children: [
                          (0, j.jsx)(`span`, {
                            children: O(`#MarketingMessages_DLC_lastplayed`),
                          }),
                          Fe(d.rtime_last_played),
                        ],
                      }),
                    !!d?.playtime_forever &&
                      (0, j.jsxs)(`div`, {
                        className: `RGk4BbX6ZEc-`,
                        children: [
                          (0, j.jsx)(`span`, {
                            children: O(`#MarketingMessages_DLC_hours`),
                          }),
                          Oe(d.playtime_forever),
                        ],
                      }),
                  ],
                }),
            ],
          }),
        ],
      }),
    ],
  });
}
function H(e) {
  let t = Q(X().GetTemplateVars().linkurl, 2);
  return (0, j.jsx)(U, { bHidePrice: e.bHidePrice, fnOnClickButton: t });
}
function U(e) {
  let { bHidePrice: t, fnOnClickButton: n } = e,
    r = X(),
    [i, a] = f(() => [
      r.GetTemplateVars().button_text_custom || r.GetTemplateVars().button_text,
      !!r.GetTemplateVars().hide_price,
    ]),
    o = !!(t || a);
  return (0, j.jsxs)(`div`, {
    className: g(Gt, !1),
    children: [
      (0, j.jsxs)(`div`, {
        className: Kt,
        children: [
          (0, j.jsx)(_, {
            focusable: !0,
            noFocusRing: !0,
            className: Jt,
            onActivate: n,
            children: i,
          }),
          !o && (0, j.jsx)(ht, { children: (0, j.jsx)(_n, {}) }),
        ],
      }),
      (0, j.jsx)(vn, {}),
    ],
  });
}
function _n() {
  let e = X().associated_item_key,
    { data: t } = Le(e);
  return !t || !t.formatted_final_price
    ? (0, j.jsx)(`div`, { className: Xt })
    : (0, j.jsx)(`div`, { className: Yt, children: (0, j.jsx)(se, { id: e }) });
}
function vn(e) {
  let t = X();
  return Nt()
    ? null
    : (0, j.jsx)(`div`, {
        className: qt,
        dangerouslySetInnerHTML: { __html: t.GetLegalHTML() },
      });
}
function W(e) {
  let { id: t, type: n, eClickLocation: r } = e,
    i = qr(t, n, r);
  return (0, j.jsx)(me, {
    id: t,
    type: n,
    fnOnClickOverride: (e) => {
      (e.preventDefault(), i(e));
    },
    bIsMarketingMessage: !0,
    bPreferAssetWithoutOverride: !1,
  });
}
function G(e) {
  let { capsule: t, imageType: n, eClickLocation: r } = e,
    i = qr(t.id, t.type, r);
  return (0, j.jsx)(`div`, {
    onClick: (e) => {
      (e.preventDefault(), i(e));
    },
    children: (0, j.jsx)(De, {
      capsule: t,
      imageType: n,
      bShowParentApp: !1,
      bHideStoreHover: !0,
      bPreferAssetWithoutOverride: !1,
    }),
  });
}
function yn(e) {
  let t = X(),
    n = t.GetTemplateVars().update_event_clan_accountid,
    r = t.GetTemplateVars().update_event_gid,
    { eventModel: i, bLoading: a, sErrorMessage: o } = ke(n, r, e);
  return { message: t, eventModel: i };
}
function bn(e) {
  let { bPreview: t, bUseAnimated: n } = e,
    { message: r, eventModel: i } = yn(t),
    { data: a } = b(r.associated_item_key),
    o = m(a) ?? ``,
    s = Sn(i, o, 1),
    c = Sn(i, o, 2);
  return (0, j.jsx)(S, {
    submethod: `partner_event`,
    children: (0, j.jsxs)(R, {
      children: [
        (0, j.jsx)(V, { id: r.associated_item_key }),
        (0, j.jsxs)(z, {
          children: [
            (0, j.jsx)(gn, {
              id: r.associated_item_key,
              bPreview: t,
              bPreferAssetWithoutOverride: !1,
            }),
            (0, j.jsx)(xn, {
              message: r,
              eventModel: i,
              fnOnClickButton: s,
              bUseAnimated: n,
            }),
          ],
        }),
        (0, j.jsx)(U, { bHidePrice: !0, fnOnClickButton: c }),
      ],
    }),
  });
}
function xn(e) {
  let { message: t, fnOnClickButton: n, eventModel: r, bUseAnimated: i } = e,
    [a, o] = t.GetTemplateImage(),
    s = h(k.LANGUAGE);
  return (0, j.jsxs)(`div`, {
    className: Ht,
    children: [
      (0, j.jsx)(hn, {
        strType: O(`#MarketingMessages_MajorUpdate`),
        strTitle: r?.GetNameWithFallback(s),
      }),
      (0, j.jsxs)(_, {
        focusable: !0,
        noFocusRing: !0,
        className: g(Ut),
        onActivate: n,
        children: [
          a && !i && (0, j.jsx)(Bt, { message: t, path: a, eLanguage: o }),
          i && (0, j.jsx)(pn, { fnOnClick: n }),
        ],
      }),
    ],
  });
}
function Sn(e, t, n) {
  let r = de(e?.appid),
    i = Qe(Gr(t), `partner_event`);
  if (e?.BIsVisibleEvent() && r && e.BIsValidForRealm(k.EREALM)) {
    let n = rt();
    k.IN_CLIENT && (n > 1726604483 || n == 0)
      ? (t = `steam://open/library/event/${e.appid}|${e.GID}`)
      : ((t = `${k.STORE_BASE_URL}news/app/${e.appid}?emclan=${e.clanSteamID.ConvertTo64BitString()}&emgid=${e.GID}`),
        k.IN_CLIENT && (t = `steam://openurl/${t}`));
  } else
    ((t = i),
      e && (t += `${i.includes(`?`) ? `&` : `?`}emgid=${e.GID}`),
      k.IN_CLIENT && (t = `steam://openurl/${t}`));
  return Q(t, n, !0);
}
var Cn = e(u());
function wn(e) {
  let {
    isLoading: t,
    isError: n,
    data: r,
  } = p({
    queryKey: [`useDLCHubCount`, e],
    queryFn: async () => Tn(e),
    enabled: !!(e && e != 0),
  });
  return t || n ? null : r;
}
async function Tn(e) {
  let t = `${k.STORE_BASE_URL}dlc/${e}/ajaxgetdlccount`,
    n = { origin: self.origin },
    r = await Cn.default.get(t, { params: n, withCredentials: !1 });
  if (r.status !== 200 || r.data.success !== 1)
    throw Error(
      `FetchDLCCount failed: status == ${r.status}, eresult == ${r.data?.success}, err_msg == ${r.data?.err_msg}`,
    );
  return r.data.count;
}
var K = `pSQAIYlkuZ4-`,
  En = `qXHjnlbrVPU-`,
  Dn = `DqyWvF0Nllg-`,
  On = `V8NuqidmB8M-`,
  kn = `U6opAhfwgis-`;
function An(e) {
  let { bPreview: t } = e,
    n = X(),
    r = (0, M.useMemo)(
      () => n.GetDLCAppIDs().map((e) => ({ id: e, type: `game` })),
      [n],
    ),
    i = wn(n.associated_item_appid);
  return (
    (0, M.useEffect)(() => {
      if (n) {
        let e = i
          ? et(`#MarketingMessages_See_Count_Items`, i)
          : O(`#MarketingMessages_See_All_Items`);
        (n.OverrideCustomText(e),
          n.OverrideURL(`${k.STORE_BASE_URL}dlc/${n.associated_item_appid}`));
      }
    }, [n, i]),
    (0, j.jsx)(S, {
      submethod: `dlc_override`,
      children: (0, j.jsxs)(R, {
        children: [
          (0, j.jsx)(V, { id: n.associated_item_key }),
          (0, j.jsxs)(z, {
            children: [
              (0, j.jsx)(gn, {
                id: n.associated_item_key,
                bPreview: t,
                bPreferAssetWithoutOverride: !1,
              }),
              (0, j.jsx)(jn, {
                rgDLCSaleCapsules: r,
                messageType: n.GetType(),
              }),
            ],
          }),
          (0, j.jsx)(H, { bHidePrice: !0 }),
        ],
      }),
    })
  );
}
function q(e) {
  let { messageType: t, itemCount: n } = e,
    r = P.GetTypeAsLocalizedString(t);
  return (0, j.jsxs)(j.Fragment, {
    children: [
      !!r && (0, j.jsx)(`div`, { className: `w00lHTKEq4I-`, children: r }),
      n == 1
        ? (0, j.jsx)(J, { strDesc: O(`#MarketingMessages_DLC_desc_singular`) })
        : (0, j.jsx)(J, { strDesc: O(`#MarketingMessages_DLC_desc`) }),
    ],
  });
}
function jn(e) {
  let { rgDLCSaleCapsules: t, messageType: n } = e;
  return t.length >= 4
    ? (0, j.jsx)(Mn, {
        rgSaleCapsules: t,
        eClickLocation: 3,
        children: (0, j.jsx)(q, { messageType: n }),
      })
    : t.length >= 3
      ? (0, j.jsxs)(`div`, {
          className: K,
          children: [
            (0, j.jsx)(q, { messageType: n }),
            (0, j.jsx)(`div`, {
              className: Dn,
              children: (0, j.jsx)(W, {
                id: t[0].id,
                type: t[0].type,
                eClickLocation: 3,
              }),
            }),
            (0, j.jsx)(Pn, { first: t[1], second: t[2], eClickLocation: 3 }),
          ],
        })
      : t.length >= 2
        ? (0, j.jsx)(Nn, {
            rgSaleCapsules: t,
            eClickLocation: 3,
            children: (0, j.jsx)(q, { messageType: n }),
          })
        : t.length >= 1
          ? (0, j.jsxs)(`div`, {
              className: K,
              children: [
                (0, j.jsx)(q, { messageType: n, itemCount: t.length }),
                (0, j.jsx)(`div`, {
                  className: On,
                  children: (0, j.jsx)(G, {
                    capsule: t[0],
                    imageType: `main`,
                    eClickLocation: 3,
                  }),
                }),
              ],
            })
          : null;
}
function Mn(e) {
  let { rgSaleCapsules: t, eClickLocation: n, children: r } = e;
  return (0, j.jsxs)(`div`, {
    className: K,
    children: [
      r,
      (0, j.jsx)(Pn, { first: t[0], second: t[1], eClickLocation: n }),
      (0, j.jsx)(Pn, { first: t[2], second: t[3], eClickLocation: n }),
    ],
  });
}
function Nn(e) {
  let { rgSaleCapsules: t, eClickLocation: n, children: r } = e;
  return (0, j.jsxs)(`div`, {
    className: K,
    children: [
      r,
      (0, j.jsx)(`div`, {
        className: Dn,
        children: (0, j.jsx)(W, {
          id: t[0].id,
          type: t[0].type,
          eClickLocation: n,
        }),
      }),
      (0, j.jsx)(`div`, {
        className: Dn,
        children: (0, j.jsx)(W, {
          id: t[1].id,
          type: t[1].type,
          eClickLocation: n,
        }),
      }),
    ],
  });
}
function J(e) {
  return (0, j.jsx)(`div`, { className: En, children: e.strDesc });
}
function Pn(e) {
  let { first: t, second: n, eClickLocation: r } = e;
  return (0, j.jsxs)(`div`, {
    className: kn,
    children: [
      (0, j.jsx)(`div`, {
        className: K,
        children: (0, j.jsx)(G, {
          capsule: t,
          imageType: `header`,
          eClickLocation: r,
        }),
      }),
      (0, j.jsx)(`div`, {
        className: K,
        children: (0, j.jsx)(G, {
          capsule: n,
          imageType: `header`,
          eClickLocation: r,
        }),
      }),
    ],
  });
}
var Fn = `_886zTtF9yKc-`,
  In = `LC0MVsbOf8E-`,
  Ln = `Eog1TAa9AWI-`;
function Rn(e) {
  let t = X(),
    [n, r] = (0, M.useState)(() => t.GetFeaturedVideoAutoPlay()),
    i = (0, M.useRef)(null);
  Ct(i);
  let a = Q(t.GetTemplateVars().linkurl, 1),
    o = w();
  return (0, j.jsx)(_, {
    focusable: !0,
    noFocusRing: !0,
    onActivate: (e) => (!o && t.GetFeaturedVideoAutoPlay() ? a(e) : r(!0)),
    className: Fn,
    children: n
      ? (0, j.jsxs)(`video`, {
          controls: !t.GetFeaturedVideoLoop(),
          ref: i,
          muted: !0,
          autoPlay: !0,
          className: Ln,
          loop: t.GetFeaturedVideoLoop(),
          crossOrigin: `anonymous`,
          children: [
            (0, j.jsx)(`source`, {
              src: ft(t.GetFeaturedVideoWebMURL()),
              type: `video/webm`,
            }),
            !k.IN_CLIENT &&
              (0, j.jsx)(`source`, {
                src: ft(t.GetFeaturedVideoMP4URL()),
                type: `video/mp4`,
              }),
            (0, j.jsx)(Bn, { message: t }),
          ],
        })
      : (0, j.jsx)(zn, { message: t }),
  });
}
function zn(e) {
  let { message: t } = e,
    n = t.GetTemplateVars()?.last_asset_mtime,
    [r, i] = t.GetPosterImage(),
    a = I(t.id, i, n, { type: `file`, path: r });
  return (0, j.jsxs)(j.Fragment, {
    children: [
      (0, j.jsx)(`img`, { src: a, className: In }),
      (0, j.jsx)(_t, {}),
    ],
  });
}
function Bn(e) {
  let { message: t } = e,
    n = (0, M.useMemo)(() => {
      let e = t.GetSubtitleObj(),
        n = t.GetTemplateVars()?.last_asset_mtime,
        r = [];
      for (let i = 0; i < 32; ++i) {
        if (!D.IsELanguageValidInRealm(i, k.EREALM)) continue;
        let a = y(i);
        if (e && e[a]) {
          let o = e[a].path,
            s = I(t.id, i, n, { type: `file`, path: o });
          r.push(
            (0, j.jsx)(
              `track`,
              {
                src: s,
                kind: `subtitles`,
                srcLang: Pe(i),
                default: k.LANGUAGE == a,
                label: O(`#language_selection_` + y(i)),
              },
              t.id + ` ` + i,
            ),
          );
        }
      }
      return r;
    }, [t]);
  return (0, j.jsx)(j.Fragment, { children: n });
}
function Vn(e) {
  let { bLowBandwidthMode: t } = e,
    n = X(),
    r = !t && n.GetTemplateVars().custom_display === `featured_video`;
  return (0, j.jsx)(S, {
    children: (0, j.jsxs)(R, {
      children: [
        (0, j.jsx)(B, { isBackgroundBlur: !0, bOverrideUseBackgroundImage: r }),
        (0, j.jsxs)(z, {
          children: [
            (0, j.jsx)(B, { bOverrideUseBackgroundImage: r }),
            !!r && (0, j.jsx)(Rn, {}),
          ],
        }),
        (0, j.jsx)(H, {}),
      ],
    }),
  });
}
function Hn(e) {
  let t = Q(X().GetTemplateVars().linkurl, 6);
  return (0, j.jsx)(S, {
    children: (0, j.jsxs)(R, {
      children: [
        (0, j.jsx)(B, { isBackgroundBlur: !0 }),
        (0, j.jsx)(z, { children: (0, j.jsx)(pn, { fnOnClick: t }) }),
        (0, j.jsx)(H, {}),
      ],
    }),
  });
}
var Un = e(_e());
function Wn(e) {
  let { id: t } = e,
    { data: n } = b(t),
    r = (0, M.useMemo)(() => {
      if (!n) return [];
      let e = n.categories?.supported_player_categoryids?.slice(0, 1) || [];
      return (
        n.categories?.feature_categoryids?.forEach((t) => e.push(t)),
        n.categories?.controller_categoryids?.forEach((t) => e.push(t)),
        n.categories?.supported_player_categoryids
          ?.slice(1)
          .forEach((t) => e.push(t)),
        e
      );
    }, [n]);
  return !r || r.length == 0
    ? null
    : (0, j.jsx)(`div`, {
        className: g(ae, `SaleTagBlockCtn`),
        children:
          r?.length > 0
            ? (0, j.jsx)(`div`, {
                className: g(re, ie),
                children: r.map((e) =>
                  (0, j.jsx)(Kn, { categoryID: e }, `cat_` + e),
                ),
              })
            : (0, j.jsx)(`div`, { children: O(`#Broadcast_None`) }),
      });
}
var Gn = class e {
  m_rgCategories;
  constructor() {
    this.m_rgCategories = E(`feature_categories`, `application_config`);
  }
  static g_Self = null;
  static Get() {
    return ((e.g_Self ||= new e()), e.g_Self);
  }
};
function Kn(e) {
  let { categoryID: t } = e,
    n = Gn.Get().m_rgCategories.find((e) => e.categoryid == t);
  return n
    ? (0, j.jsx)(`div`, {
        className: ne,
        children: (0, j.jsx)(Ke, {
          toolTipContent: n.display_name,
          children: (0, j.jsx)(`div`, {
            className: ce,
            style: {
              background: `url(${k.STORE_CDN_URL}${n.image_url}) no-repeat center center/cover`,
            },
          }),
        }),
      })
    : null;
}
function qn(e) {
  let {
      id: t,
      fnOnClickButton: n,
      bLowBandwidthMode: r,
      bUseAssetWithoutOverride: i,
    } = e,
    { data: a } = Ae(t),
    { data: o } = b(t),
    s = nt(t);
  return !a || !o
    ? (0, j.jsx)(`div`, {
        className: g(Te, xe),
        children: (0, j.jsx)(ge, { size: `medium` }),
      })
    : (0, j.jsx)(`div`, {
        className: g(Te, xe),
        children: (0, j.jsx)(Ee, {
          id: t,
          elFeaturedInCenter: (0, j.jsx)(Jn, {
            id: t,
            bUseAssetWithoutOverride: !!i,
            fnOnClickButton: n,
          }),
          trailer: s && s.length > 0 ? s[0] : void 0,
          bUseTrailerAsFirstThumb: !r,
          bNoScreenShotModals: !0,
          name: o.name || ``,
        }),
      });
}
function Jn(e) {
  let { id: t, fnOnClickButton: n, bUseAssetWithoutOverride: r } = e,
    [, i] = Re(),
    { data: a } = St(t, r),
    { data: o } = b(t),
    { data: s } = Ge(t),
    { data: c } = pt(t);
  if (!a || !s || !o) return null;
  let l = Ve(a, `main_capsule`);
  return (0, j.jsxs)(_, {
    focusable: !0,
    noFocusRing: !0,
    className: Se,
    ...i,
    onActivate: n,
    children: [
      (0, j.jsx)(`img`, { className: be, src: l, alt: o.name || `` }),
      (0, j.jsxs)(`div`, {
        className: ye,
        children: [
          (0, j.jsx)(`div`, { className: g(Ce), children: o.name || `` }),
          (0, j.jsxs)(`div`, {
            className: we,
            children: [s.short_description, ` `],
          }),
          (0, j.jsx)(oe, {
            rgTagIDs: c ? c.slice(0, 10).map((e) => e.tagid || 0) : [],
            instanceNum: 0,
            bLargeText: !0,
            bHideTitle: !0,
            bNoStoreLinks: !0,
          }),
          (0, j.jsx)(Wn, { id: t }),
        ],
      }),
    ],
  });
}
var Yn = `UDBCx7hHil8-`,
  Xn = `IKG0vEoSOA8-`,
  Zn = `n4IOVFejo90-`,
  Y = `Iw1CZshx4SI-`;
function Qn(e) {
  let { bPreview: t, bLowBandwidthMode: n } = e,
    r = X(),
    i = Q(r.GetTemplateVars().linkurl, 5),
    a = r.associated_item_key;
  return (0, j.jsx)(S, {
    submethod: `mm-auto-render`,
    children: (0, j.jsxs)(R, {
      children: [
        (0, j.jsx)(V, { id: a }),
        (0, j.jsx)(z, {
          children: (0, j.jsxs)(`div`, {
            className: Yn,
            children: [
              (0, j.jsxs)(`div`, {
                className: Xn,
                children: [
                  (0, j.jsx)(`div`, {
                    className: Zn,
                    children: P.GetTypeAsLocalizedString(r.GetType()),
                  }),
                  (0, j.jsx)($n, { message: r, id: a }),
                ],
              }),
              (0, j.jsx)(fe, {
                appid: r.associated_item_appid,
                children: (0, j.jsx)(qn, {
                  id: a,
                  fnOnClickButton: i,
                  bLowBandwidthMode: n,
                  bUseAssetWithoutOverride:
                    r.GetAutoRenderWithoutAssetOverrides(),
                }),
              }),
            ],
          }),
        }),
        (0, j.jsx)(U, {
          bHidePrice: r.GetTemplateVars().hide_price,
          fnOnClickButton: i,
        }),
      ],
    }),
  });
}
function $n(e) {
  let { message: t, id: n } = e,
    { data: r } = b(n),
    i = r?.free_weekend,
    [a] = he(`timezone`),
    [o] = he(`locale`);
  if (t.GetType() == 14) {
    if (i?.text) return (0, j.jsx)(`div`, { className: Y, children: i.text });
    if (i?.end_time) {
      o && lt.SetPreferredLocales([o]);
      let e = a || Intl.DateTimeFormat().resolvedOptions().timeZone,
        t = i.end_time,
        n = Un.unix(t).tz(e),
        r = n.format(`z`),
        s = r.match(/^-?\d/)
          ? `UTC${Un.unix(t).tz(e).format(`Z`).replace(`:00`, ``)}`
          : r,
        c = yt(n.unix(), !1, s, a);
      return (0, j.jsx)(`div`, {
        className: Y,
        children: O(`#msg_free_play_until`, c),
      });
    }
    return (0, j.jsx)(`div`, {
      className: Y,
      children: O(`#msg_free_play_weekend`),
    });
  }
  let s = t.GetTemplateVars()?.autorender_subtitle_token;
  return s ? (0, j.jsx)(`div`, { className: Y, children: O(s) }) : null;
}
var er = `OdjDhjB2yrA-`,
  tr = `YOmAhzZv9RQ-`,
  nr = `Ey3a8q2PxVE-`,
  rr = `xHACuI0ICmw-`,
  ir = { weekday: void 0, year: void 0, month: `short`, day: `numeric` },
  ar = [20, 50, 100, 250, 500, 1e3];
function or() {
  let e = X(),
    { sale_clan_account: t, sale_clan_event_gid: n } = e.GetTemplateVars(),
    { eventModel: r, bLoading: i } = ke(t ? Number(t) : void 0, n),
    a = ve(r, `capsule`, h(k.LANGUAGE)),
    o = e.GetRecommendedAppIDs().length >= 4,
    s = (0, M.useMemo)(
      () =>
        e
          .GetRecommendedAppIDs()
          .slice(0, o ? 4 : 2)
          .map((e) => ({ id: e, type: `game` })),
      [e, o],
    );
  return (
    (0, M.useEffect)(() => {
      let t = sr(e.GetSaleItemCount());
      t &&
        e.OverrideCustomText(O(`#MarketingMessages_See_AtLeast_Items`, mt(t)));
    }, [e]),
    (0, j.jsx)(S, {
      submethod: `sale_items`,
      children: (0, j.jsxs)(R, {
        children: [
          a
            ? (0, j.jsx)(mn, { strImageURL: a })
            : (0, j.jsx)(B, { isBackgroundBlur: !0 }),
          (0, j.jsxs)(z, {
            children: [
              (0, j.jsx)(cr, { eventModel: r, strCapsuleURL: a, bLoading: i }),
              (0, j.jsx)(`div`, {
                className: rr,
                children: o
                  ? (0, j.jsx)(Mn, {
                      rgSaleCapsules: s,
                      eClickLocation: 5,
                      children: (0, j.jsx)(J, {
                        strDesc: O(`#MarketingMessages_SaleItems_Label`),
                      }),
                    })
                  : (0, j.jsx)(Nn, {
                      rgSaleCapsules: s,
                      eClickLocation: 5,
                      children: (0, j.jsx)(J, {
                        strDesc: O(`#MarketingMessages_SaleItems_Label`),
                      }),
                    }),
              }),
            ],
          }),
          (0, j.jsx)(H, { bHidePrice: !0 }),
        ],
      }),
    })
  );
}
function sr(e) {
  return ar.filter((t) => t <= (e ?? 0)).pop();
}
function cr(e) {
  let { eventModel: t, strCapsuleURL: n, bLoading: r } = e,
    { linkurl: i } = X().GetTemplateVars(),
    a = Q(i, 1);
  if (r) return (0, j.jsx)(`div`, { className: er });
  if (!t || !n) return (0, j.jsx)(B, {});
  let o = t.GetNameWithFallback(h(k.LANGUAGE)),
    s = t.endTime,
    c = !!s && s > je();
  return (0, j.jsxs)(_, {
    focusable: !0,
    noFocusRing: !0,
    className: er,
    onActivate: a,
    children: [
      (0, j.jsx)(`img`, { className: tr, src: n, alt: o }),
      (0, j.jsxs)(`div`, {
        className: nr,
        children: [
          (0, j.jsx)(hn, {
            strType: O(`#MarketingMessages_SaleEvent`),
            strTitle: o,
            bSmallTitle: !0,
          }),
          c &&
            (0, j.jsx)(`div`, {
              className: `HY39mN5xR8M-`,
              children: O(`#MarketingMessages_SaleEvent_Through`, xt(s, ir)),
            }),
        ],
      }),
    ],
  });
}
var lr = M.createContext(null);
function X() {
  return M.useContext(lr);
}
function ur(e) {
  let { message: t, preview: n } = e,
    r = e.active !== !1,
    i = Pt();
  return (
    M.useEffect(() => {
      r && i(t.GetLegalHTML());
    }, [r, t, i]),
    (0, j.jsx)(lr.Provider, {
      value: t,
      children: (0, j.jsx)(M.Suspense, {
        fallback: null,
        children: (0, j.jsx)(fr, { message: t, active: r, preview: n }),
      }),
    })
  );
}
var dr = M.lazy(() =>
  Be(
    () => import(`./chunk~035fbeff8f.js`),
    __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8]),
    import.meta.url,
  ),
);
function fr(e) {
  let { message: t, active: n, preview: r } = e,
    i = h(k.LANGUAGE),
    { bLowBandwidthMode: a } = Lt();
  if (kt(t.GetTemplateVars().custom_display || ``) && C.logged_in) {
    let e = Number(Ot(t.GetTemplateVars().custom_display || ``));
    return isNaN(e) ? null : (0, j.jsx)(dr, { active: n, year: e });
  }
  switch (t.GetTemplateVars().custom_display) {
    case `dlc_override`:
      return (0, j.jsx)(An, { bPreview: r });
    case `partner_event`:
      return (0, j.jsx)(bn, { bPreview: r, bUseAnimated: zt(t, i, a) });
    case `mm_auto_render`:
      return (0, j.jsx)(Qn, { bPreview: r, bLowBandwidthMode: a });
  }
  if (t.BShouldShowSaleItems()) return (0, j.jsx)(or, {});
  switch (t.GetTemplateType()) {
    case `image`:
      return zt(t, i, a)
        ? (0, j.jsx)(Hn, {})
        : (0, j.jsx)(Vn, { bLowBandwidthMode: a });
    default:
      return null;
  }
}
var pr = `Gm5nLJRXJaY-`,
  mr = `-ImanFHLAwA-`,
  hr = `ZhQhX7pr9lA-`,
  gr = `_4fnvcJcUDX8-`,
  _r = `y0FnhcY7vxo-`,
  vr = `_5sB1JM0Iyds-`,
  yr = `_1xe7rr61Sxs-`,
  br = `YW5IYp6Si78-`,
  xr = `XcuLFgHa428-`,
  Sr = `S4heXFJ-jNg-`,
  Cr = `OUppgysE0Mk-`,
  wr = `GTpU6gej7zQ-`,
  Tr = `yTfJh4717Do-`,
  Er = `e2IKf6YeMZ8-`,
  Dr = `hwfeh9nw5U8-`,
  Or = `-dG-criVXmY-`,
  kr = `PkEcCtT0EDE-`,
  Ar = `sAb-WXDAZ0o-`,
  jr = `gr2LCUjvkns-`;
function Mr(e) {
  M.useEffect(() => {
    if (!e) return;
    let t = [];
    for (let n of e.split(/ /))
      document.body.classList.contains(n) || t.push(n);
    return (
      document.body.classList.add(...t),
      () => document.body.classList.remove(...t)
    );
  }, [e]);
}
var Nr = 8,
  Pr = M.createContext(null);
function Fr() {
  return M.useContext(Pr);
}
function Ir(e) {
  let { MarketingMessagesStore: t } = e,
    n = Lt(),
    { rgMessages: r, isError: i } = At(t, n),
    [a, o] = M.useState(!1),
    [s, c] = M.useState(0);
  Mr(pr);
  let l = te();
  if (
    (M.useEffect(() => {
      r &&
        !r.length &&
        !i &&
        (n.bIncludeSeenMessages
          ? o(!0)
          : l.replace({
              ...l.location,
              search: Rt({ ...n, bIncludeSeenMessages: !0 }),
            }));
    }, [r, n, l, i]),
    i)
  )
    return (0, j.jsx)(Z, {
      children: O(`#Error_ErrorCommunicatingWithNetwork`),
    });
  if (a)
    return (0, j.jsx)(Z, { children: O(`#MarketingMessages_NoneAvailable`) });
  let u = n.bIncludeSeenMessages ? r : r?.slice(0, Nr);
  return (0, j.jsxs)(`div`, {
    className: mr,
    children: [
      (0, j.jsx)(`div`, {
        className: hr,
        children: (0, j.jsx)(Lr, {
          MarketingMessagesStore: t,
          rgMessages: u,
          iActiveMessage: s,
        }),
      }),
      (0, j.jsx)(Rr, { cMessages: u?.length, iMessage: s, setMessage: c }),
    ],
  });
}
function Lr(e) {
  let { MarketingMessagesStore: t, rgMessages: n, iActiveMessage: r } = e;
  return n
    ? (0, j.jsx)(`div`, {
        className: Cr,
        children: n?.map((e, n) =>
          (0, j.jsx)(
            Hr,
            {
              displayIndex: n,
              message: e,
              MarketingMessagesStore: t,
              active: n == r,
              next: n == r + 1 || n == r - 1,
            },
            e.id,
          ),
        ),
      })
    : (0, j.jsx)(`div`, {
        className: g(Cr, wr),
        children: (0, j.jsx)(ge, { size: `xxlarge`, msDelayAppear: 500 }),
      });
}
function Rr(e) {
  let { cMessages: t, iMessage: n, setMessage: r } = e,
    i = M.useCallback(() => r(n - 1), [r, n]),
    a = M.useCallback(() => r(n + 1), [r, n]),
    o = [];
  for (let e = 0; e < t; e++)
    o.push((0, j.jsx)(zr, { active: e == n, iMessage: e, setMessage: r }, e));
  let s = n > 0 ? i : void 0,
    c = n < t - 1 ? a : void 0;
  return (0, j.jsxs)(j.Fragment, {
    children: [
      (0, j.jsx)(`div`, { className: void 0 }),
      (0, j.jsx)(`div`, {
        className: gr,
        children: (0, j.jsxs)(`div`, {
          className: _r,
          children: [
            (0, j.jsx)(`div`, {
              className: g(vr, s && `gHoA3r84Hvo-`),
              onClick: s,
              children: (0, j.jsx)(ot, { angle: 180 }),
            }),
            (0, j.jsx)(`div`, { className: yr }),
            (0, j.jsx)(`div`, {
              className: br,
              children: (0, j.jsx)(`div`, { className: xr, children: o }),
            }),
            (0, j.jsx)(`div`, { className: yr }),
            (0, j.jsx)(`div`, {
              className: g(vr, c && `gHoA3r84Hvo-`),
              onClick: c,
              children: (0, j.jsx)(ot, { angle: 0 }),
            }),
          ],
        }),
      }),
    ],
  });
}
function zr(e) {
  let { active: t, iMessage: n, setMessage: r } = e,
    i = M.useCallback(() => r(n), [r, n]);
  return (0, j.jsx)(`div`, {
    className: g(Sr, t && `gHoA3r84Hvo-`),
    onClick: i,
  });
}
function Br(e) {
  let { MarketingMessagesStore: t, preview: n } = e,
    i = r(),
    { message: a, isError: o } = jt(t, i.params.messageid, n);
  return (
    Mr(pr),
    o
      ? (0, j.jsx)(Z, { children: O(`#Error_ErrorCommunicatingWithNetwork`) })
      : i.params.messageid
        ? a
          ? (0, j.jsx)(ur, { message: a, preview: n })
          : null
        : (0, j.jsx)(Z, { children: O(`#MarketingMessages_NoneAvailable`) })
  );
}
function Z(e) {
  return (0, j.jsxs)(ct, {
    style: { maxWidth: `400px`, margin: `0 auto` },
    children: [
      (0, j.jsxs)(Ye, { children: [O(`#Error_Generic`), ` `] }),
      (0, j.jsx)(st, { children: e.children }),
    ],
  });
}
function Vr(e, t, n) {
  M.useEffect(() => {
    t && e.MarkMessageSeen(t.id, n + 1, t.GetTemplateTypeForReporting());
  }, [t, e, n]);
}
function Hr(e) {
  let {
      message: t,
      MarketingMessagesStore: n,
      active: r,
      next: i,
      displayIndex: a,
    } = e,
    o = M.useRef(void 0),
    s = M.useRef(r || i);
  if ((Vr(n, r ? t : null, a), (r || i) && (s.current = !0), !s.current))
    return null;
  let c = {
    enter: Er,
    enterActive: Dr,
    enterDone: Or,
    exit: kr,
    exitActive: Ar,
    exitDone: jr,
  };
  return (0, j.jsx)(ee, {
    in: r,
    nodeRef: o,
    classNames: c,
    timeout: 300,
    mountOnEnter: !i,
    unmountOnExit: !i,
    children: (0, j.jsx)(Pr.Provider, {
      value: a,
      children: (0, j.jsx)(`div`, {
        className: g(Tr, r && `gHoA3r84Hvo-`),
        ref: o,
        children: (0, j.jsx)(ur, { message: t, active: r }),
      }),
    }),
  });
}
function Ur(e) {
  let t = We(),
    n = p({
      queryKey: [`useGamePlaytimeInfo`, e],
      queryFn: async () => Wr(e, t),
      enabled: !!(e && e != 0),
    });
  return n.isSuccess ? n.data : null;
}
async function Wr(e, t) {
  let n = T.Init(He);
  (n.Body().set_steamid(C.steamid),
    n.Body().set_appids_filter([e]),
    n.Body().set_include_played_free_games(!0),
    n.Body().set_language(k.LANGUAGE));
  let r = await tt.GetOwnedGames(t, n);
  return r.Body().games().length > 0 ? r.Body().games()[0].toObject() : {};
}
function Gr(e) {
  return Je() && e?.startsWith(`https://store.steampowered.com/`)
    ? e.replace(`https://store.steampowered.com/`, k.STORE_BASE_URL)
    : e;
}
function Kr(e) {
  let t = We(),
    n = X(),
    r = Fr();
  return (
    (r = r === null ? 0 : r + 1),
    (0, M.useCallback)(() => {
      Mt(t, n.id, r, n.GetTemplateTypeForReporting(), e);
    }, [t, n, r, e])
  );
}
function Q(e, t, n = !1) {
  let r = Kr(t),
    i;
  t == 1
    ? (i = `image`)
    : t == 2
      ? (i = `button`)
      : t == 3
        ? (i = `dlc_capsule`)
        : t == 4
          ? (i = `header_area`)
          : t == 5
            ? (i = `game_capsule`)
            : t == 6 && (i = `partner_event`);
  let a = Qe(Gr(e), i);
  return (
    n && (a = e),
    a.startsWith(`steam://`) || (a = `steam://openurl/${a}`),
    (0, M.useCallback)(
      (e) => {
        r();
        let t = ze(e);
        t.location.href = a;
      },
      [a, r],
    )
  );
}
function qr(e, t, n) {
  let r = gt({ item_type: Xe(t), id: e }),
    { data: i } = b(r);
  return Q(m(i) ?? k.STORE_BASE_URL, n);
}
var Jr = M.createContext({ prioritized_list: !1 });
function Yr(e) {
  let [t, r] = M.useState(),
    i = n(),
    a = M.useMemo(() => (new URLSearchParams(i.search), {}), [i.search]);
  return (
    M.useEffect(() => {
      (E(`marketingmessage_config`, `application_config`), r({}));
    }, [a]),
    t
      ? (0, j.jsxs)(Jr.Provider, { value: t, children: [e.children, ` `] })
      : null
  );
}
var Xr = t({ MarketingMessageRoutes: () => $, default: () => Zr }),
  $ = {
    List: () => `${v.MarketingMessages()}list/`,
    Message: (e) => `${v.MarketingMessages()}${e}`,
    MessagePreview: (e) => `${v.MarketingMessages()}preview/${e}`,
  };
function Zr(e) {
  let t = ei();
  return t
    ? (0, j.jsx)(S, {
        domain: `store.steampowered.com`,
        controller: `message`,
        method: `default`,
        children: (0, j.jsx)(Yr, {
          children: (0, j.jsx)(Ft, {
            children: (0, j.jsxs)(i, {
              children: [
                (0, j.jsx)(c, {
                  path: `${$.List()}`,
                  children: (0, j.jsx)(Ir, { MarketingMessagesStore: t }),
                }),
                (0, j.jsx)(c, {
                  path: `${$.MessagePreview(`:messageid`)}`,
                  children: (0, j.jsx)(Br, {
                    MarketingMessagesStore: t,
                    preview: !0,
                  }),
                }),
                (0, j.jsx)(c, {
                  path: `${$.Message(`:messageid`)}`,
                  children: (0, j.jsx)(Br, { MarketingMessagesStore: t }),
                }),
                (0, j.jsx)(c, {
                  children: (0, j.jsx)(o, { to: `${$.List()}` }),
                }),
              ],
            }),
          }),
        }),
      })
    : null;
}
var Qr;
function $r(e) {
  return ((Qr ||= new N(e)), Qr);
}
function ei() {
  let [e, t] = M.useState(null),
    n = vt();
  return (
    M.useEffect(() => {
      e || t($r(n));
    }, [e, n]),
    e
  );
}
export { $ as MarketingMessageRoutes, Zr as default, Q as n, X as r, Xr as t };
