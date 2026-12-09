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
function wt(e) {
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
function Tt(e) {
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
      (this.m_templateVars = wt(e.template_vars_json()) ?? { ll_image: {} }));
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
      : Tt(this.GetTemplateVars().partner);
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
var Et = `^(replay)([0-9]{4})`;
function Dt(e) {
  return e.match(Et)?.[2];
}
function Ot(e) {
  if (e) {
    let t = e.match(Et);
    return !!t?.[2] && !isNaN(Number(t?.[2]));
  }
  return !1;
}
function kt(e, t, n) {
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
function At(e, t, n) {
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
function jt(e, t, n, r, i) {
  let a = T.Init(Ue);
  (a.Body().set_gid(t),
    a.Body().set_display_index(n),
    a.Body().set_template_type(r),
    a.Body().set_click_location(i),
    A.MarkMessageClicked(e, a));
}
var F = M.createContext({ setLegalText: void 0 });
function Mt() {
  return !!M.useContext(F).setLegalText;
}
function Nt() {
  return M.useContext(F).setLegalText || function (e) {};
}
function Pt(e) {
  let [t, n] = M.useState(),
    r = qe(`BrowserView.RegisterForMessageFromParent`),
    i = w(),
    a = M.useMemo(() => ({ setLegalText: r && !i ? n : void 0 }), [r, n, i]);
  return (0, j.jsxs)(F.Provider, {
    value: a,
    children: [r && (0, j.jsx)(Ft, { strLegalText: t }), e.children],
  });
}
function Ft(e) {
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
        SteamClient.BrowserView.RegisterForMessageFromParent((e) => {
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
function It() {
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
function Lt(e) {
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
function Rt(e, t, n) {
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
function zt(e) {
  let { path: t, message: n, eLanguage: r, ...i } = e,
    a = n.GetTemplateVars()?.last_asset_mtime,
    o = I(n.id, r, a, { type: `file`, path: t }),
    s = n.GetLocalizedAltText(r);
  return (0, j.jsx)(`img`, { alt: s, ...i, src: o });
}
function Bt(e) {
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
var Vt = `_0rg7QMNy7jY-`,
  Ht = `_9cacopcF0Dg-`,
  Ut = `GouFTCf51tc-`,
  Wt = `cwi8pT-5toI-`,
  Gt = `nzSsIHRDj78-`,
  Kt = `Eo8SO7ZKWuE-`,
  qt = `gxR5Tw6uJCI-`,
  Jt = `L-8gGuZ07gE-`,
  Yt = `_4UWrgYtZycQ-`,
  Xt = `JZpXsA-Xgmo-`,
  Zt = `_0b6eHRCoMso-`,
  Qt = `fCMJE9GFrl4-`,
  L = `hoF4iyYjP-8-`,
  $t = `xGRSgAVyH9M-`,
  en = `py-AHaUAgpQ-`,
  tn = `tO2rzm85yrk-`,
  nn = `EpvEBC52J48-`,
  rn = `IiPKTi2q3ko-`,
  an = `zwcqJ-kd93k-`,
  on = `GpRe26KdcUA-`,
  sn = `dZQZQPAi8KY-`,
  cn = `_9eyq0UFYciQ-`,
  ln = `ZWNrPcsxXHU-`,
  un = `jNvS4xxa-PA-`,
  dn = `ViqT-upLYlU-`;
function R(e) {
  return (0, j.jsx)(`div`, {
    className: Ut,
    children: (0, j.jsx)(`div`, { className: Xt, children: e.children }),
  });
}
function z(e) {
  return (0, j.jsx)(`div`, { className: Qt, children: e.children });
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
    children: a && (0, j.jsx)(zt, { message: r, path: a, eLanguage: o }),
  });
}
function fn(e) {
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
      className: $t,
      children: (0, j.jsx)(_, {
        focusable: !0,
        noFocusRing: !0,
        className: g(L),
        onActivate: t,
        children: (0, j.jsx)(Bt, {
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
  return r ? (0, j.jsx)(pn, { strImageURL: r }) : null;
}
function pn(e) {
  return (0, j.jsx)(`div`, {
    className: g(L, en, Zt),
    children: (0, j.jsx)(`img`, { src: e.strImageURL }),
  });
}
function mn(e) {
  let { strType: t, strTitle: n, bSmallTitle: r } = e;
  return (0, j.jsxs)(j.Fragment, {
    children: [
      (0, j.jsx)(`div`, { className: tn, children: t }),
      (0, j.jsx)(`div`, { className: g(nn, r && `RhkqxwedI4w-`), children: n }),
    ],
  });
}
function hn(e) {
  let { id: t, bPreview: n, bPreferAssetWithoutOverride: r } = e,
    { data: i } = b(t),
    a = i?.appid,
    o = w(),
    { bIsOwned: s } = ue(t),
    c = it(a),
    l = le(a),
    u = Hr(a ?? 0),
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
    className: rn,
    children: [
      (0, j.jsx)(x, {
        className: an,
        onClick: p,
        children: (0, j.jsx)(pe, {
          id: t,
          bPreferLibrary: !0,
          bPreferAssetWithoutOverride: r,
        }),
      }),
      (0, j.jsxs)(`div`, {
        className: on,
        children: [
          (0, j.jsx)(`div`, {
            className: sn,
            children: (0, j.jsx)(x, {
              className: cn,
              onClick: p,
              children: i?.name,
            }),
          }),
          (0, j.jsxs)(`div`, {
            className: ln,
            children: [
              (0, j.jsx)(x, {
                onClick: p,
                className: g(un, dn),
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
    className: g(Wt, !1),
    children: [
      (0, j.jsxs)(`div`, {
        className: Gt,
        children: [
          (0, j.jsx)(_, {
            focusable: !0,
            noFocusRing: !0,
            className: qt,
            onActivate: n,
            children: i,
          }),
          !o && (0, j.jsx)(ht, { children: (0, j.jsx)(gn, {}) }),
        ],
      }),
      (0, j.jsx)(_n, {}),
    ],
  });
}
function gn() {
  let e = X().associated_item_key,
    { data: t } = Le(e);
  return !t || !t.formatted_final_price
    ? (0, j.jsx)(`div`, { className: Yt })
    : (0, j.jsx)(`div`, { className: Jt, children: (0, j.jsx)(se, { id: e }) });
}
function _n(e) {
  let t = X();
  return Mt()
    ? null
    : (0, j.jsx)(`div`, {
        className: Kt,
        dangerouslySetInnerHTML: { __html: t.GetLegalHTML() },
      });
}
function W(e) {
  let { id: t, type: n, eClickLocation: r } = e,
    i = Kr(t, n, r);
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
    i = Kr(t.id, t.type, r);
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
function vn(e) {
  let t = X(),
    n = t.GetTemplateVars().update_event_clan_accountid,
    r = t.GetTemplateVars().update_event_gid,
    { eventModel: i, bLoading: a, sErrorMessage: o } = ke(n, r, e);
  return { message: t, eventModel: i };
}
function yn(e) {
  let { bPreview: t, bUseAnimated: n } = e,
    { message: r, eventModel: i } = vn(t),
    { data: a } = b(r.associated_item_key),
    o = m(a) ?? ``,
    s = xn(i, o, 1),
    c = xn(i, o, 2);
  return (0, j.jsx)(S, {
    submethod: `partner_event`,
    children: (0, j.jsxs)(R, {
      children: [
        (0, j.jsx)(V, { id: r.associated_item_key }),
        (0, j.jsxs)(z, {
          children: [
            (0, j.jsx)(hn, {
              id: r.associated_item_key,
              bPreview: t,
              bPreferAssetWithoutOverride: !1,
            }),
            (0, j.jsx)(bn, {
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
function bn(e) {
  let { message: t, fnOnClickButton: n, eventModel: r, bUseAnimated: i } = e,
    [a, o] = t.GetTemplateImage(),
    s = h(k.LANGUAGE);
  return (0, j.jsxs)(`div`, {
    className: Vt,
    children: [
      (0, j.jsx)(mn, {
        strType: O(`#MarketingMessages_MajorUpdate`),
        strTitle: r?.GetNameWithFallback(s),
      }),
      (0, j.jsxs)(_, {
        focusable: !0,
        noFocusRing: !0,
        className: g(Ht),
        onActivate: n,
        children: [
          a && !i && (0, j.jsx)(zt, { message: t, path: a, eLanguage: o }),
          i && (0, j.jsx)(fn, { fnOnClick: n }),
        ],
      }),
    ],
  });
}
function xn(e, t, n) {
  let r = de(e?.appid),
    i = Qe(Wr(t), `partner_event`);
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
var Sn = e(u());
function Cn(e) {
  let {
    isLoading: t,
    isError: n,
    data: r,
  } = p({
    queryKey: [`useDLCHubCount`, e],
    queryFn: async () => wn(e),
    enabled: !!(e && e != 0),
  });
  return t || n ? null : r;
}
async function wn(e) {
  let t = `${k.STORE_BASE_URL}dlc/${e}/ajaxgetdlccount`,
    n = { origin: self.origin },
    r = await Sn.default.get(t, { params: n, withCredentials: !1 });
  if (r.status !== 200 || r.data.success !== 1)
    throw Error(
      `FetchDLCCount failed: status == ${r.status}, eresult == ${r.data?.success}, err_msg == ${r.data?.err_msg}`,
    );
  return r.data.count;
}
var K = `pSQAIYlkuZ4-`,
  Tn = `qXHjnlbrVPU-`,
  En = `DqyWvF0Nllg-`,
  Dn = `V8NuqidmB8M-`,
  On = `U6opAhfwgis-`;
function kn(e) {
  let { bPreview: t } = e,
    n = X(),
    r = (0, M.useMemo)(
      () => n.GetDLCAppIDs().map((e) => ({ id: e, type: `game` })),
      [n],
    ),
    i = Cn(n.associated_item_appid);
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
              (0, j.jsx)(hn, {
                id: n.associated_item_key,
                bPreview: t,
                bPreferAssetWithoutOverride: !1,
              }),
              (0, j.jsx)(An, {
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
function An(e) {
  let { rgDLCSaleCapsules: t, messageType: n } = e;
  return t.length >= 4
    ? (0, j.jsx)(jn, {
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
              className: En,
              children: (0, j.jsx)(W, {
                id: t[0].id,
                type: t[0].type,
                eClickLocation: 3,
              }),
            }),
            (0, j.jsx)(Nn, { first: t[1], second: t[2], eClickLocation: 3 }),
          ],
        })
      : t.length >= 2
        ? (0, j.jsx)(Mn, {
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
                  className: Dn,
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
function jn(e) {
  let { rgSaleCapsules: t, eClickLocation: n, children: r } = e;
  return (0, j.jsxs)(`div`, {
    className: K,
    children: [
      r,
      (0, j.jsx)(Nn, { first: t[0], second: t[1], eClickLocation: n }),
      (0, j.jsx)(Nn, { first: t[2], second: t[3], eClickLocation: n }),
    ],
  });
}
function Mn(e) {
  let { rgSaleCapsules: t, eClickLocation: n, children: r } = e;
  return (0, j.jsxs)(`div`, {
    className: K,
    children: [
      r,
      (0, j.jsx)(`div`, {
        className: En,
        children: (0, j.jsx)(W, {
          id: t[0].id,
          type: t[0].type,
          eClickLocation: n,
        }),
      }),
      (0, j.jsx)(`div`, {
        className: En,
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
  return (0, j.jsx)(`div`, { className: Tn, children: e.strDesc });
}
function Nn(e) {
  let { first: t, second: n, eClickLocation: r } = e;
  return (0, j.jsxs)(`div`, {
    className: On,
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
var Pn = `_886zTtF9yKc-`,
  Fn = `LC0MVsbOf8E-`,
  In = `Eog1TAa9AWI-`;
function Ln(e) {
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
    className: Pn,
    children: n
      ? (0, j.jsxs)(`video`, {
          controls: !t.GetFeaturedVideoLoop(),
          ref: i,
          muted: !0,
          autoPlay: !0,
          className: In,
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
            (0, j.jsx)(zn, { message: t }),
          ],
        })
      : (0, j.jsx)(Rn, { message: t }),
  });
}
function Rn(e) {
  let { message: t } = e,
    n = t.GetTemplateVars()?.last_asset_mtime,
    [r, i] = t.GetPosterImage(),
    a = I(t.id, i, n, { type: `file`, path: r });
  return (0, j.jsxs)(j.Fragment, {
    children: [
      (0, j.jsx)(`img`, { src: a, className: Fn }),
      (0, j.jsx)(_t, {}),
    ],
  });
}
function zn(e) {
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
function Bn(e) {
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
            !!r && (0, j.jsx)(Ln, {}),
          ],
        }),
        (0, j.jsx)(H, {}),
      ],
    }),
  });
}
function Vn(e) {
  let t = Q(X().GetTemplateVars().linkurl, 6);
  return (0, j.jsx)(S, {
    children: (0, j.jsxs)(R, {
      children: [
        (0, j.jsx)(B, { isBackgroundBlur: !0 }),
        (0, j.jsx)(z, { children: (0, j.jsx)(fn, { fnOnClick: t }) }),
        (0, j.jsx)(H, {}),
      ],
    }),
  });
}
var Hn = e(_e());
function Un(e) {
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
                  (0, j.jsx)(Gn, { categoryID: e }, `cat_` + e),
                ),
              })
            : (0, j.jsx)(`div`, { children: O(`#Broadcast_None`) }),
      });
}
var Wn = class e {
  m_rgCategories;
  constructor() {
    this.m_rgCategories = E(`feature_categories`, `application_config`);
  }
  static g_Self = null;
  static Get() {
    return ((e.g_Self ||= new e()), e.g_Self);
  }
};
function Gn(e) {
  let { categoryID: t } = e,
    n = Wn.Get().m_rgCategories.find((e) => e.categoryid == t);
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
function Kn(e) {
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
          elFeaturedInCenter: (0, j.jsx)(qn, {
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
function qn(e) {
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
          (0, j.jsx)(Un, { id: t }),
        ],
      }),
    ],
  });
}
var Jn = `UDBCx7hHil8-`,
  Yn = `IKG0vEoSOA8-`,
  Xn = `n4IOVFejo90-`,
  Y = `Iw1CZshx4SI-`;
function Zn(e) {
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
            className: Jn,
            children: [
              (0, j.jsxs)(`div`, {
                className: Yn,
                children: [
                  (0, j.jsx)(`div`, {
                    className: Xn,
                    children: P.GetTypeAsLocalizedString(r.GetType()),
                  }),
                  (0, j.jsx)(Qn, { message: r, id: a }),
                ],
              }),
              (0, j.jsx)(fe, {
                appid: r.associated_item_appid,
                children: (0, j.jsx)(Kn, {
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
function Qn(e) {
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
        n = Hn.unix(t).tz(e),
        r = n.format(`z`),
        s = r.match(/^-?\d/)
          ? `UTC${Hn.unix(t).tz(e).format(`Z`).replace(`:00`, ``)}`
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
var $n = `OdjDhjB2yrA-`,
  er = `YOmAhzZv9RQ-`,
  tr = `Ey3a8q2PxVE-`,
  nr = `xHACuI0ICmw-`,
  rr = { weekday: void 0, year: void 0, month: `short`, day: `numeric` },
  ir = [20, 50, 100, 250, 500, 1e3];
function ar() {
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
      let t = or(e.GetSaleItemCount());
      t &&
        e.OverrideCustomText(O(`#MarketingMessages_See_AtLeast_Items`, mt(t)));
    }, [e]),
    (0, j.jsx)(S, {
      submethod: `sale_items`,
      children: (0, j.jsxs)(R, {
        children: [
          a
            ? (0, j.jsx)(pn, { strImageURL: a })
            : (0, j.jsx)(B, { isBackgroundBlur: !0 }),
          (0, j.jsxs)(z, {
            children: [
              (0, j.jsx)(sr, { eventModel: r, strCapsuleURL: a, bLoading: i }),
              (0, j.jsx)(`div`, {
                className: nr,
                children: o
                  ? (0, j.jsx)(jn, {
                      rgSaleCapsules: s,
                      eClickLocation: 5,
                      children: (0, j.jsx)(J, {
                        strDesc: O(`#MarketingMessages_SaleItems_Label`),
                      }),
                    })
                  : (0, j.jsx)(Mn, {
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
function or(e) {
  return ir.filter((t) => t <= (e ?? 0)).pop();
}
function sr(e) {
  let { eventModel: t, strCapsuleURL: n, bLoading: r } = e,
    { linkurl: i } = X().GetTemplateVars(),
    a = Q(i, 1);
  if (r) return (0, j.jsx)(`div`, { className: $n });
  if (!t || !n) return (0, j.jsx)(B, {});
  let o = t.GetNameWithFallback(h(k.LANGUAGE)),
    s = t.endTime,
    c = !!s && s > je();
  return (0, j.jsxs)(_, {
    focusable: !0,
    noFocusRing: !0,
    className: $n,
    onActivate: a,
    children: [
      (0, j.jsx)(`img`, { className: er, src: n, alt: o }),
      (0, j.jsxs)(`div`, {
        className: tr,
        children: [
          (0, j.jsx)(mn, {
            strType: O(`#MarketingMessages_SaleEvent`),
            strTitle: o,
            bSmallTitle: !0,
          }),
          c &&
            (0, j.jsx)(`div`, {
              className: `HY39mN5xR8M-`,
              children: O(`#MarketingMessages_SaleEvent_Through`, xt(s, rr)),
            }),
        ],
      }),
    ],
  });
}
var cr = M.createContext(null);
function X() {
  return M.useContext(cr);
}
function lr(e) {
  let { message: t, preview: n } = e,
    r = e.active !== !1,
    i = Nt();
  return (
    M.useEffect(() => {
      r && i(t.GetLegalHTML());
    }, [r, t, i]),
    (0, j.jsx)(cr.Provider, {
      value: t,
      children: (0, j.jsx)(M.Suspense, {
        fallback: null,
        children: (0, j.jsx)(dr, { message: t, active: r, preview: n }),
      }),
    })
  );
}
var ur = M.lazy(() =>
  Be(
    () => import(`./chunk~035fbeff8f.js`),
    __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8]),
    import.meta.url,
  ),
);
function dr(e) {
  let { message: t, active: n, preview: r } = e,
    i = h(k.LANGUAGE),
    { bLowBandwidthMode: a } = It();
  if (Ot(t.GetTemplateVars().custom_display || ``) && C.logged_in) {
    let e = Number(Dt(t.GetTemplateVars().custom_display || ``));
    return isNaN(e) ? null : (0, j.jsx)(ur, { active: n, year: e });
  }
  switch (t.GetTemplateVars().custom_display) {
    case `dlc_override`:
      return (0, j.jsx)(kn, { bPreview: r });
    case `partner_event`:
      return (0, j.jsx)(yn, { bPreview: r, bUseAnimated: Rt(t, i, a) });
    case `mm_auto_render`:
      return (0, j.jsx)(Zn, { bPreview: r, bLowBandwidthMode: a });
  }
  if (t.BShouldShowSaleItems()) return (0, j.jsx)(ar, {});
  switch (t.GetTemplateType()) {
    case `image`:
      return Rt(t, i, a)
        ? (0, j.jsx)(Vn, {})
        : (0, j.jsx)(Bn, { bLowBandwidthMode: a });
    default:
      return null;
  }
}
var fr = `Gm5nLJRXJaY-`,
  pr = `-ImanFHLAwA-`,
  mr = `ZhQhX7pr9lA-`,
  hr = `_4fnvcJcUDX8-`,
  gr = `y0FnhcY7vxo-`,
  _r = `_5sB1JM0Iyds-`,
  vr = `_1xe7rr61Sxs-`,
  yr = `YW5IYp6Si78-`,
  br = `XcuLFgHa428-`,
  xr = `S4heXFJ-jNg-`,
  Sr = `OUppgysE0Mk-`,
  Cr = `GTpU6gej7zQ-`,
  wr = `yTfJh4717Do-`,
  Tr = `e2IKf6YeMZ8-`,
  Er = `hwfeh9nw5U8-`,
  Dr = `-dG-criVXmY-`,
  Or = `PkEcCtT0EDE-`,
  kr = `sAb-WXDAZ0o-`,
  Ar = `gr2LCUjvkns-`;
function jr(e) {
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
var Mr = 8,
  Nr = M.createContext(null);
function Pr() {
  return M.useContext(Nr);
}
function Fr(e) {
  let { MarketingMessagesStore: t } = e,
    n = It(),
    { rgMessages: r, isError: i } = kt(t, n),
    [a, o] = M.useState(!1),
    [s, c] = M.useState(0);
  jr(fr);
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
              search: Lt({ ...n, bIncludeSeenMessages: !0 }),
            }));
    }, [r, n, l, i]),
    i)
  )
    return (0, j.jsx)(Z, {
      children: O(`#Error_ErrorCommunicatingWithNetwork`),
    });
  if (a)
    return (0, j.jsx)(Z, { children: O(`#MarketingMessages_NoneAvailable`) });
  let u = n.bIncludeSeenMessages ? r : r?.slice(0, Mr);
  return (0, j.jsxs)(`div`, {
    className: pr,
    children: [
      (0, j.jsx)(`div`, {
        className: mr,
        children: (0, j.jsx)(Ir, {
          MarketingMessagesStore: t,
          rgMessages: u,
          iActiveMessage: s,
        }),
      }),
      (0, j.jsx)(Lr, { cMessages: u?.length, iMessage: s, setMessage: c }),
    ],
  });
}
function Ir(e) {
  let { MarketingMessagesStore: t, rgMessages: n, iActiveMessage: r } = e;
  return n
    ? (0, j.jsx)(`div`, {
        className: Sr,
        children: n?.map((e, n) =>
          (0, j.jsx)(
            Vr,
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
        className: g(Sr, Cr),
        children: (0, j.jsx)(ge, { size: `xxlarge`, msDelayAppear: 500 }),
      });
}
function Lr(e) {
  let { cMessages: t, iMessage: n, setMessage: r } = e,
    i = M.useCallback(() => r(n - 1), [r, n]),
    a = M.useCallback(() => r(n + 1), [r, n]),
    o = [];
  for (let e = 0; e < t; e++)
    o.push((0, j.jsx)(Rr, { active: e == n, iMessage: e, setMessage: r }, e));
  let s = n > 0 ? i : void 0,
    c = n < t - 1 ? a : void 0;
  return (0, j.jsxs)(j.Fragment, {
    children: [
      (0, j.jsx)(`div`, { className: void 0 }),
      (0, j.jsx)(`div`, {
        className: hr,
        children: (0, j.jsxs)(`div`, {
          className: gr,
          children: [
            (0, j.jsx)(`div`, {
              className: g(_r, s && `gHoA3r84Hvo-`),
              onClick: s,
              children: (0, j.jsx)(ot, { angle: 180 }),
            }),
            (0, j.jsx)(`div`, { className: vr }),
            (0, j.jsx)(`div`, {
              className: yr,
              children: (0, j.jsx)(`div`, { className: br, children: o }),
            }),
            (0, j.jsx)(`div`, { className: vr }),
            (0, j.jsx)(`div`, {
              className: g(_r, c && `gHoA3r84Hvo-`),
              onClick: c,
              children: (0, j.jsx)(ot, { angle: 0 }),
            }),
          ],
        }),
      }),
    ],
  });
}
function Rr(e) {
  let { active: t, iMessage: n, setMessage: r } = e,
    i = M.useCallback(() => r(n), [r, n]);
  return (0, j.jsx)(`div`, {
    className: g(xr, t && `gHoA3r84Hvo-`),
    onClick: i,
  });
}
function zr(e) {
  let { MarketingMessagesStore: t, preview: n } = e,
    i = r(),
    { message: a, isError: o } = At(t, i.params.messageid, n);
  return (
    jr(fr),
    o
      ? (0, j.jsx)(Z, { children: O(`#Error_ErrorCommunicatingWithNetwork`) })
      : i.params.messageid
        ? a
          ? (0, j.jsx)(lr, { message: a, preview: n })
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
function Br(e, t, n) {
  M.useEffect(() => {
    t && e.MarkMessageSeen(t.id, n + 1, t.GetTemplateTypeForReporting());
  }, [t, e, n]);
}
function Vr(e) {
  let {
      message: t,
      MarketingMessagesStore: n,
      active: r,
      next: i,
      displayIndex: a,
    } = e,
    o = M.useRef(void 0),
    s = M.useRef(r || i);
  if ((Br(n, r ? t : null, a), (r || i) && (s.current = !0), !s.current))
    return null;
  let c = {
    enter: Tr,
    enterActive: Er,
    enterDone: Dr,
    exit: Or,
    exitActive: kr,
    exitDone: Ar,
  };
  return (0, j.jsx)(ee, {
    in: r,
    nodeRef: o,
    classNames: c,
    timeout: 300,
    mountOnEnter: !i,
    unmountOnExit: !i,
    children: (0, j.jsx)(Nr.Provider, {
      value: a,
      children: (0, j.jsx)(`div`, {
        className: g(wr, r && `gHoA3r84Hvo-`),
        ref: o,
        children: (0, j.jsx)(lr, { message: t, active: r }),
      }),
    }),
  });
}
function Hr(e) {
  let t = We(),
    n = p({
      queryKey: [`useGamePlaytimeInfo`, e],
      queryFn: async () => Ur(e, t),
      enabled: !!(e && e != 0),
    });
  return n.isSuccess ? n.data : null;
}
async function Ur(e, t) {
  let n = T.Init(He);
  (n.Body().set_steamid(C.steamid),
    n.Body().set_appids_filter([e]),
    n.Body().set_include_played_free_games(!0),
    n.Body().set_language(k.LANGUAGE));
  let r = await tt.GetOwnedGames(t, n);
  return r.Body().games().length > 0 ? r.Body().games()[0].toObject() : {};
}
function Wr(e) {
  return Je() && e?.startsWith(`https://store.steampowered.com/`)
    ? e.replace(`https://store.steampowered.com/`, k.STORE_BASE_URL)
    : e;
}
function Gr(e) {
  let t = We(),
    n = X(),
    r = Pr();
  return (
    (r = r === null ? 0 : r + 1),
    (0, M.useCallback)(() => {
      jt(t, n.id, r, n.GetTemplateTypeForReporting(), e);
    }, [t, n, r, e])
  );
}
function Q(e, t, n = !1) {
  let r = Gr(t),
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
  let a = Qe(Wr(e), i);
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
function Kr(e, t, n) {
  let r = gt({ item_type: Xe(t), id: e }),
    { data: i } = b(r);
  return Q(m(i) ?? k.STORE_BASE_URL, n);
}
var qr = M.createContext({ prioritized_list: !1 });
function Jr(e) {
  let [t, r] = M.useState(),
    i = n(),
    a = M.useMemo(() => (new URLSearchParams(i.search), {}), [i.search]);
  return (
    M.useEffect(() => {
      (E(`marketingmessage_config`, `application_config`), r({}));
    }, [a]),
    t
      ? (0, j.jsxs)(qr.Provider, { value: t, children: [e.children, ` `] })
      : null
  );
}
var Yr = t({ MarketingMessageRoutes: () => $, default: () => Xr }),
  $ = {
    List: () => `${v.MarketingMessages()}list/`,
    Message: (e) => `${v.MarketingMessages()}${e}`,
    MessagePreview: (e) => `${v.MarketingMessages()}preview/${e}`,
  };
function Xr(e) {
  let t = $r();
  return t
    ? (0, j.jsx)(S, {
        domain: `store.steampowered.com`,
        controller: `message`,
        method: `default`,
        children: (0, j.jsx)(Jr, {
          children: (0, j.jsx)(Pt, {
            children: (0, j.jsxs)(i, {
              children: [
                (0, j.jsx)(c, {
                  path: `${$.List()}`,
                  children: (0, j.jsx)(Fr, { MarketingMessagesStore: t }),
                }),
                (0, j.jsx)(c, {
                  path: `${$.MessagePreview(`:messageid`)}`,
                  children: (0, j.jsx)(zr, {
                    MarketingMessagesStore: t,
                    preview: !0,
                  }),
                }),
                (0, j.jsx)(c, {
                  path: `${$.Message(`:messageid`)}`,
                  children: (0, j.jsx)(zr, { MarketingMessagesStore: t }),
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
var Zr;
function Qr(e) {
  return ((Zr ||= new N(e)), Zr);
}
function $r() {
  let [e, t] = M.useState(null),
    n = vt();
  return (
    M.useEffect(() => {
      e || t(Qr(n));
    }, [e, n]),
    e
  );
}
export { $ as MarketingMessageRoutes, Xr as default, Q as n, X as r, Yr as t };
