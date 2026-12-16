/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e, r as t } from "./chunk~f025431ab0.js";
import {
  C as n,
  Et as r,
  Rt as i,
  S as a,
  Tt as o,
  V as s,
  jt as c,
  lt as l,
} from "./chunk~01cfc309bf.js";
import {
  As as u,
  Cn as d,
  Ds as f,
  Ei as p,
  Hn as m,
  Jn as h,
  Js as ee,
  Tn as te,
  Zi as g,
  hs as _,
  l as v,
  on as y,
  ps as b,
  yn as ne,
} from "./chunk~3f4314f3b4.js";
import { t as re } from "./chunk~6eb508043a.js";
import { t as x } from "./chunk~404eafa76f.js";
import { t as S } from "./chunk~eee3bbd4cd.js";
import { t as ie } from "./chunk~eefd71512b.js";
import { a as C, s as ae } from "./chunk~437071091c.js";
import {
  F as oe,
  G as se,
  K as ce,
  R as le,
  dt as ue,
  z as de,
} from "./chunk~05a38bc848.js";
import {
  It as w,
  Nt as fe,
  gt as pe,
  mt as me,
  zt as he,
} from "./chunk~77ea210942.js";
import {
  D as ge,
  F as _e,
  I as ve,
  P as ye,
  V as be,
} from "./chunk~21cdc464a1.js";
import { t as T } from "./chunk~92931c6310.js";
import { o as xe } from "./chunk~af36c62e9f.js";
import { t as Se } from "./chunk~37e5316e27.js";
import { i as E, n as Ce, r as D } from "./chunk~0111fcd096.js";
import { l as O, o as k, u as A } from "./chunk~ec644f97c6.js";
import { t as j } from "./chunk~9d71b14b50.js";
import {
  $c as we,
  Ap as M,
  Bp as N,
  Cc as P,
  Cu as F,
  Gs as I,
  Hf as L,
  Hs as Te,
  Ji as R,
  Jo as Ee,
  Kl as De,
  Lh as Oe,
  Op as ke,
  Ps as Ae,
  Qd as z,
  Vi as B,
  Ws as je,
  Yf as V,
  _l as Me,
  al as Ne,
  bu as H,
  cd as Pe,
  dc as Fe,
  dm as Ie,
  f as Le,
  ff as Re,
  gf as ze,
  hf as Be,
  hs as U,
  ii as Ve,
  ip as He,
  kp as W,
  lf as Ue,
  ll as We,
  nd as Ge,
  nf as Ke,
  of as qe,
  ru as Je,
  sp as Ye,
  vc as Xe,
  wp as Ze,
  zr as Qe,
} from "./main.js";
import { Q as $e, S as et } from "./chunk~750c562b0a.js";
import { c as tt, s as nt } from "./chunk~cadb22900a.js";
import { i as rt, n as it, t as at } from "./chunk~f17215eefb.js";
import { r as ot } from "./chunk~eb66d0e2b2.js";
import {
  a as G,
  c as K,
  i as st,
  l as q,
  o as ct,
  r as lt,
  s as ut,
  t as dt,
} from "./chunk~dd13412f72.js";
var J = e(i()),
  ft = class e {
    m_mapConferences = s.map();
    GetConferenceInfo(e) {
      return this.m_mapConferences.get(e);
    }
    static s_Singleton;
    static Get() {
      return (
        e.s_Singleton || ((e.s_Singleton = new e()), e.s_Singleton.Init()),
        e.s_Singleton
      );
    }
    async Init() {
      let e = Ze(`conferenceinfo`, `application_config`);
      if (this.ValidateStoreDefault(e)) {
        let t = N(W.LANGUAGE),
          n = rt(e.clan_faq_about_page),
          r = it.Get().GetFAQPublishedContent(n, t),
          i = {
            strConferenceID: e.vanity,
            rtStartTime: e.start_rtime,
            rtEndTime: e.end_rtime,
            clanSteamID: new V(e.event_group_steamid),
            broadcastSteamID: new V(e.broadcast_steamid),
            bPartnerOnly: e.partner_only,
            faqAboutPage: r,
            strLocalizedLogos: null,
            strLocalizedMobileLogos: null,
            globalQandASessionID: e.global_qanda_session_id,
            youtubeVideoID: e.youtubeVideoID,
          };
        this.m_mapConferences.set(e.vanity, i);
        let a = await u(e.localized_logo, t, r?.timestamp),
          o = await u(e.localized_mobile_logo, t, r?.timestamp);
        this.m_mapConferences.set(e.vanity, {
          ...i,
          strLocalizedLogos: typeof a == `string` ? [a] : a,
          strLocalizedMobileLogos: typeof o == `string` ? [o] : o,
        });
      }
    }
    ValidateStoreDefault(e) {
      let t = e;
      return t && typeof t == `object`
        ? typeof t.event_group_steamid == `string` &&
            typeof t.start_rtime == `number` &&
            typeof t.end_rtime == `number`
        : !1;
    }
  },
  pt = `rSAA9RImaO0-`,
  Y = l();
function mt(e) {
  let { conferenceInfo: t } = e,
    n = t.broadcastSteamID.ConvertTo64BitString();
  return (0, Y.jsx)(F, {
    children: (0, Y.jsx)(S, {
      steamIDBroadcast: n,
      watchLocation: 5,
      bStartMuted: !0,
    }),
  });
}
function ht(e) {
  let { conferenceInfo: t } = e,
    r = n(() => t.broadcastSteamID.ConvertTo64BitString());
  return (0, Y.jsx)(`div`, {
    className: H(pt, e.className ? `${e.className}` : ``),
    children: (0, Y.jsx)(F, {
      children: (0, Y.jsx)($e, {
        emoticonStore: nt,
        watchLocation: 5,
        steamID: r,
        globalChat: !0,
        bPartnerMemberOnlyChat: t.bPartnerOnly,
        bInvertLayout: !0,
      }),
    }),
  });
}
function gt(e) {
  let { conferenceInfo: t } = e,
    [n, r] = J.useState(!1);
  return n
    ? null
    : (0, Y.jsxs)(`div`, {
        className: et,
        children: [
          (0, Y.jsx)(x, {
            steamIDBroadcast: t.broadcastSteamID.ConvertTo64BitString(),
            OnPreventPopup: () => r(!0),
          }),
          (0, Y.jsx)(mt, { conferenceInfo: t }),
        ],
      });
}
function _t(e) {
  let { conferenceInfo: t } = e;
  return null;
}
var vt = class e {
    m_inFlight = null;
    async LoadInitialCalendarData(e, t) {
      return (
        (this.m_inFlight ||= this.InternalLoadInitialCalendarData(e, t)),
        this.m_inFlight
      );
    }
    async InternalLoadInitialCalendarData(e, t) {
      ct({ collectionid: t, bSectionByDay: !0, rtCalendarEnd: e });
      let n = G(),
        r = Ze(`conference_calendar`, `application_config`);
      (r && (await n.RegisterCalendarEventsAndModels(r)),
        n.SetFilteredView((e) => !0));
    }
    static m_singleton;
    static Get() {
      return ((e.m_singleton ||= new e()), e.m_singleton);
    }
    constructor() {}
  },
  X = t({
    AppBannerLogo: () => nn,
    AppIcon: () => xt,
    CarouselMode: () => An,
    ClanSource: () => an,
    CommentIcon: () => Dn,
    CommentIconCtn: () => On,
    CoverImageCtn: () => wt,
    DateAndSourceLine: () => Ft,
    DateAndTime: () => Nn,
    EnableHovers: () => Z,
    EventCapsuleCtn: () => un,
    EventName: () => $t,
    EventSubTitle: () => en,
    EventSummaryDefault: () => _n,
    EventTitleCtn: () => cn,
    EventType10: () => Vt,
    EventType11: () => Ht,
    EventType12: () => Qt,
    EventType13: () => Gt,
    EventType14: () => Kt,
    EventType15: () => qt,
    EventType23: () => Ut,
    EventType28: () => Bt,
    EventType35: () => Wt,
    EventTypeAndDateCtn: () => It,
    FallbackImage: () => rn,
    Footer: () => ln,
    FooterRightSide: () => wn,
    FooterStat: () => $,
    FutureDateText: () => Ot,
    GameCapsuleCtn: () => tn,
    GameShortDescription: () => Tt,
    GameSource: () => At,
    GameTitleContainer: () => bt,
    HasVideo: () => Pn,
    LeaveRoomForReminder: () => Lt,
    LiveBroadcastPreview: () => dn,
    LiveNow: () => Dt,
    LiveText: () => Et,
    LoadingTile: () => kn,
    MainContentContainer: () => Yt,
    OnlyIcon: () => gn,
    Options: () => Tn,
    PastDateText: () => kt,
    PatchIconCtn: () => sn,
    RateIcon: () => xn,
    RecommendedSource: () => Nt,
    ReminderContainer: () => hn,
    SmallAppName: () => Rt,
    Source: () => Mt,
    SourceList: () => jt,
    SourceRecommended: () => Pt,
    SubTitleShown: () => Fn,
    Tile: () => Jt,
    TileBackgroundImage: () => fn,
    TileContainer: () => Ct,
    TileCoverImagePlayable: () => pn,
    TileCoverLiveIcon: () => mn,
    TileImage: () => Xt,
    TileTextAppName: () => St,
    TileTextCategoryType: () => zt,
    TileTextContainer: () => Zt,
    TileTextHeader: () => on,
    TileVideoIcon: () => Mn,
    TileViewerCount: () => En,
    UpcomingMode: () => jn,
    VideoPlayerReady: () => In,
    Vote_LimitedUser: () => yn,
    Vote_Negative: () => Sn,
    Vote_NotLoggedIn: () => vn,
    Vote_Positive: () => bn,
    Vote_Ready: () => Cn,
    YoutubePreviewImage: () => Q,
    default: () => Ln,
    narrowWidth: () => yt,
  }),
  yt = `500px`,
  bt = `Zlty4OIYdk8-`,
  xt = `go8QhZVoiDg-`,
  St = `C2L2kTp8KYY-`,
  Z = `cJRhUD4vyks-`,
  Ct = `JTFHmASEfjQ-`,
  wt = `lSYF-snjG-M-`,
  Tt = `NH4KbTPWsVo-`,
  Et = `oKFVegN0DBM-`,
  Dt = `b6-KxfcdLaA-`,
  Ot = `fTNya0ypDaA-`,
  kt = `xsBu3BpyRkM-`,
  At = `HcQu8--ilOI-`,
  jt = `Posg84PD4bE-`,
  Mt = `k2N88JaY6V0-`,
  Nt = `ZoGr1X5RSXM-`,
  Pt = `EQ3XQ1YOQmQ-`,
  Ft = `C0xcw-dBN9k-`,
  It = `IF22HifrVkU-`,
  Lt = `_6qTH13L4IdM-`,
  Rt = `_3tNrYR8q4PM-`,
  zt = `ohvlfUuwWIg-`,
  Bt = `mo9oCL-5zMc-`,
  Vt = `ZN1vuColBC4-`,
  Ht = `icDmaRX1BV0-`,
  Ut = `optYdsri3U8-`,
  Wt = `_5zGVMek4WGM-`,
  Gt = `KdEmVjNtWfQ-`,
  Kt = `LnEJdWlC4Ss-`,
  qt = `NG3wNiIIJXs-`,
  Jt = `bOEXfqM27eQ-`,
  Yt = `o-fQFsyOEMY-`,
  Q = `q8QvDCYSn5E-`,
  Xt = `_1ZYmIx0m7bo-`,
  Zt = `OHAAoz1G1I4-`,
  Qt = `k1akHy9HHzA-`,
  $t = `SlFMYJwWSU4-`,
  en = `_9lDmRzgjqs4-`,
  tn = `E-S8WDov49g-`,
  nn = `fzWS9zjHBQA-`,
  rn = `yI-XQCfZhjU-`,
  an = `zEB6Vo-lSoU-`,
  on = `hG0eaq6y-C8-`,
  sn = `wdp2jpfiGas-`,
  cn = `ym2tgXthxzw-`,
  ln = `KQCQvl8Sul0-`,
  un = `iogiG-p5PHg-`,
  dn = `e2Xhb-5xMvY-`,
  fn = `TtzbM79RcOo-`,
  pn = `-y6T-NRjq1Q-`,
  mn = `_0hsSPkL5myo-`,
  hn = `-VpcmDHYJBs-`,
  gn = `_8hZf0ZZtftA-`,
  _n = `O79JneSzM9g-`,
  vn = `je6TW3nEJQQ-`,
  yn = `C-MokZjgv5M-`,
  bn = `Ba6BoHg0H10-`,
  xn = `bzgJpyO0RQM-`,
  Sn = `-How-9UKQAA-`,
  Cn = `EY35qqcJWWo-`,
  wn = `_79iz6FtxgOc-`,
  Tn = `ozmBXi7xV-Y-`,
  En = `zxaNRVKQnTM-`,
  $ = `CakmFSjnZaQ-`,
  Dn = `Ilo9d6Bcf60-`,
  On = `_2aS2MHSUX-U-`,
  kn = `D2jHVCUP6G0-`,
  An = `_6IHSOcZWQTI-`,
  jn = `i7ABr2eulso-`,
  Mn = `MVfZPnoopw0-`,
  Nn = `ckxFzo4Jdqs-`,
  Pn = `_4wxMhjLGDEo-`,
  Fn = `h-oZBBAdgfo-`,
  In = `utI2vL1PRLs-`,
  Ln = {
    narrowWidth: yt,
    GameTitleContainer: bt,
    AppIcon: xt,
    TileTextAppName: St,
    EnableHovers: Z,
    TileContainer: Ct,
    CoverImageCtn: wt,
    GameShortDescription: Tt,
    LiveText: Et,
    LiveNow: Dt,
    FutureDateText: Ot,
    PastDateText: kt,
    GameSource: At,
    SourceList: jt,
    Source: Mt,
    RecommendedSource: Nt,
    SourceRecommended: Pt,
    DateAndSourceLine: Ft,
    EventTypeAndDateCtn: It,
    LeaveRoomForReminder: Lt,
    SmallAppName: Rt,
    TileTextCategoryType: zt,
    EventType28: Bt,
    EventType10: Vt,
    EventType11: Ht,
    EventType23: Ut,
    EventType35: Wt,
    EventType13: Gt,
    EventType14: Kt,
    EventType15: qt,
    Tile: Jt,
    MainContentContainer: Yt,
    YoutubePreviewImage: Q,
    TileImage: Xt,
    TileTextContainer: Zt,
    EventType12: Qt,
    EventName: $t,
    EventSubTitle: en,
    GameCapsuleCtn: tn,
    AppBannerLogo: nn,
    FallbackImage: rn,
    ClanSource: an,
    TileTextHeader: on,
    PatchIconCtn: sn,
    EventTitleCtn: cn,
    Footer: ln,
    EventCapsuleCtn: un,
    LiveBroadcastPreview: dn,
    TileBackgroundImage: fn,
    TileCoverImagePlayable: pn,
    TileCoverLiveIcon: mn,
    ReminderContainer: hn,
    OnlyIcon: gn,
    EventSummaryDefault: _n,
    Vote_NotLoggedIn: vn,
    Vote_LimitedUser: yn,
    Vote_Positive: bn,
    RateIcon: xn,
    Vote_Negative: Sn,
    Vote_Ready: Cn,
    FooterRightSide: wn,
    Options: Tn,
    TileViewerCount: En,
    FooterStat: $,
    CommentIcon: Dn,
    CommentIconCtn: On,
    LoadingTile: kn,
    CarouselMode: An,
    UpcomingMode: jn,
    TileVideoIcon: Mn,
    DateAndTime: Nn,
    HasVideo: Pn,
    SubTitleShown: Fn,
    VideoPlayerReady: In,
  };
function Rn(e) {
  let { closeModal: t } = e;
  return (0, Y.jsx)(B, {
    strTitle: z(`#EventCalendar_GameSource_UnhideCuratorsDialog_Title`),
    strDescription: z(
      `#EventCalendar_GameSource_UnhideCuratorsDialog_Description`,
    ),
    strOKButtonText: z(
      `#EventCalendar_GameSource_UnhideCuratorsDialog_OKButton`,
    ),
    strCancelButtonText: z(
      `#EventCalendar_GameSource_UnhideCuratorsDialog_CancelButton`,
    ),
    onOK: () => {
      (G().m_visibilityStore.SetGameSourceAllowed(K.k_ECurator, !0), t && t());
    },
    onCancel: () => {
      (G().m_visibilityStore.SetCuratorUnhideOnFollowDialogDismissed(!0),
        t && t());
    },
  });
}
function zn(e) {
  e ||
    (st() &&
      (G().m_visibilityStore.BCuratorUnhideOnFollowDialogDismissed() ||
        G().m_visibilityStore.BIsGameSourceAllowed(K.k_ECurator) ||
        R((0, Y.jsx)(Rn, {}), window)));
}
var Bn = a((e) => {
  let { eventModel: t, calendarEvent: n, history: r } = e,
    i = (e) => {
      let t = n.GetEntityName();
      R(
        (0, Y.jsx)(B, {
          strTitle: z(`#EventCalendar_MuteApp_Title`, t),
          strDescription: z(`#EventCalendar_MuteApp_details`, t),
          onOK: () => G().UpdateEventBlockFromCalendarEvent(n, !1),
          children: (0, Y.jsx)(`a`, {
            href: W.STORE_BASE_URL + `account/emailoptout/app`,
            target: W.IN_CLIENT ? void 0 : `_blank`,
            children: z(`#EventCalendar_ManageMutedSources`),
          }),
        }),
        Ge(e),
      );
    },
    a = () => {
      G().UpdateEventBlockFromCalendarEvent(n, !0);
    },
    o = () => {
      let e = s().MapClanEventTypeToGroup(t.GetEventType());
      s().SetEventTypeGroupAllowed(e, !1);
    },
    s = () => G().m_visibilityStore,
    c = (e, t, n, r = !0) => {
      s().BIsGameSourceAllowed(t) &&
        (r &&
          e.push(
            (0, Y.jsx)(
              I,
              {
                disabled: !0,
                onSelected: () => {},
                children: z(`#EventCalender_Reason_` + t),
              },
              `item-source-${n}-${t}`,
            ),
          ),
        e.push(
          (0, Y.jsx)(
            I,
            {
              onSelected: () => {
                s().SetGameSourceAllowed(t, !1);
              },
              children: z(`#EventCalender_Hide_Reason_` + t),
            },
            `item-hidesource-${n}-${t}`,
          ),
        ));
    },
    l = be(t, _e.k_eStoreNewsHub, `allowRelative`),
    u = () => {
      l.startsWith(`http`) ? (window.location.href = l) : r.push(l);
    };
  return (0, Y.jsx)(`div`, {
    className: H($, Tn),
    onClick: (e) => {
      let r = [],
        l = n.GetSource(),
        d = n.unique_id,
        f = L(),
        p = G();
      (p.BIsGlobalCalendar() &&
        (l &&
          l & q.k_eLibrary &&
          (s().BIsGameSourceAllowed(K.k_ERecent) && n.appInfo
            ? (r.push(
                (0, Y.jsx)(
                  I,
                  {
                    disabled: !0,
                    onSelected: () => {},
                    children: z(
                      `#EventCalender_LastPlayed`,
                      ze(Ce.GetTimeNowWithOverride() - n.appInfo.last_played),
                    ),
                  },
                  `item-source-${d}-lastplayed`,
                ),
              ),
              c(r, K.k_ERecent, d, !1))
            : c(r, K.k_ELibrary, d)),
        l && l & q.k_eWishlist && c(r, K.k_EWishlist, d),
        l && l & q.k_eFollowing && c(r, K.k_EFollowing, d),
        !f && l && l & q.k_eCurator && c(r, K.k_ECurator, d),
        l && l & q.k_eRecommended && c(r, K.k_ERecommended, d),
        l && l & q.k_eSteam && c(r, K.k_ESteam, d),
        l && l & q.k_eFeatured && c(r, K.k_EFeatured, d)),
        r.push(
          (0, Y.jsx)(
            I,
            {
              onSelected: o,
              children: z(
                `#EVentCalendar_Hide_EventType`,
                z(
                  `#EventCalendar_EventTypeGroup_` +
                    s().MapClanEventTypeToGroup(t.GetEventType()),
                ),
              ),
            },
            t.GID + `hidetype`,
          ),
        ),
        M.logged_in &&
          (ut.Get().BIsEventBlocked(n)
            ? r.push(
                (0, Y.jsx)(
                  I,
                  {
                    onSelected: a,
                    children: (0, Y.jsx)(U, {
                      toolTipContent: z(`#EventCalendar_UnMuteApp_ttip`),
                      children: z(
                        `#EventCalendar_UnMuteApp_Title`,
                        n.GetEntityName(),
                      ),
                    }),
                  },
                  t.GID + `unmuteapp`,
                ),
              )
            : r.push(
                (0, Y.jsx)(
                  I,
                  {
                    onSelected: i,
                    children: (0, Y.jsx)(U, {
                      toolTipContent: z(`#EventCalendar_MuteApp_ttip`),
                      children: z(
                        `#EventCalendar_MuteApp_Title`,
                        n.GetEntityName(),
                      ),
                    }),
                  },
                  t.GID + `muteapp`,
                ),
              )),
        !t.BIsOGGEvent() &&
          !f &&
          r.push((0, Y.jsx)(Vn, { eventModel: t, calendarEvent: n })),
        p.BIsSingleSourceCalendar() ||
          r.push(
            (0, Y.jsx)(
              I,
              {
                onSelected: u,
                children: z(
                  `#EventCalendar_Goto_SpecificCalendar`,
                  n.GetEntityName(),
                ),
              },
              t.GID + `goto`,
            ),
          ),
        t.appid &&
          r.push(
            (0, Y.jsx)(
              I,
              {
                onSelected: () =>
                  (window.location.href = Ae(
                    W.STORE_BASE_URL + `app/` + t.appid,
                  )),
                children: z(`#EventDisplay_ViewStorePage`),
              },
              t.GID + `goto`,
            ),
          ),
        Te((0, Y.jsx)(je, { children: r }), e));
    },
    children: (0, Y.jsx)(we, {}),
  });
});
function Vn(e) {
  let { eventModel: t, calendarEvent: n } = e,
    r = y(t.clanSteamID.GetAccountID()),
    { elDialogElement: i, fnShowLogonDialog: a } = h(),
    o = J.useCallback(async () => {
      M.logged_in
        ? (await m.Get().UpdateFollowOrIgnoreCurator(t.clanSteamID, !0, !r),
          zn(!!r))
        : a();
    }, [r, t.clanSteamID, a]);
  return (0, Y.jsxs)(Y.Fragment, {
    children: [
      (0, Y.jsx)(
        I,
        {
          onSelected: o,
          children: (0, Y.jsx)(U, {
            toolTipContent: z(
              r
                ? `#EventCalendar_UnFollowCurator_ttip`
                : `#EventCalendar_FollowCurator_ttip`,
            ),
            children: z(
              r
                ? `#EventCalendar_UnFollowCurator`
                : `#EventCalendar_FollowCurator`,
              n.GetEntityName(),
            ),
          }),
        },
        t.GID + `followcurator`,
      ),
      i,
    ],
  });
}
var Hn = c(Bn),
  Un = `slvPA8f0gLM-`,
  Wn = `kcXPMd3IHiw-`,
  Gn = (e) => {
    let t = [`maxresdefault`, `mqdefault`, `default`],
      [n, r] = J.useState(0);
    J.useEffect(() => r(0), [e.video]);
    let i = J.useRef(null);
    if (e.altImgWithFallback && e.altImgWithFallback.length > 0)
      return (0, Y.jsx)(b, {
        className: e.className,
        srcs: e.altImgWithFallback,
      });
    if (e.altImg)
      return (0, Y.jsx)(`img`, { src: e.altImg, className: e.className });
    {
      let a = `https://img.youtube.com/vi/` + e.video + `/` + t[n] + `.jpg`,
        o = () => {
          n + 1 < t.length && r(n + 1);
        };
      return (0, Y.jsx)(`img`, {
        ref: i,
        onLoad: () => {
          i.current && i.current.naturalHeight < 91 && o();
        },
        onError: o,
        src: a,
        className: H(Un, e.className),
      });
    }
  },
  Kn = (e) => {
    let [t, n] = J.useState(!1);
    de(!!e.preloadYoutubeScripts);
    let r = ce(`youtube`);
    return !t || !r
      ? (0, Y.jsxs)(`div`, {
          className: H(`YoutubePreviewContainer`, Un, e.imageClassnames),
          onClick: r
            ? (t) => {
                (e.onPlayerActivated && e.onPlayerActivated(),
                  n(!0),
                  t.stopPropagation(),
                  t.preventDefault());
              }
            : void 0,
          children: [
            (0, Y.jsx)(Gn, {
              className: `YoutubePreviewImage`,
              altImgWithFallback: e.altImgWithFallback,
              altImg: e.altImg,
              video: e.video,
            }),
            r &&
              (0, Y.jsxs)(Y.Fragment, {
                children: [
                  (0, Y.jsx)(`div`, {
                    className: `YoutubePreviewPlay`,
                    children: (0, Y.jsx)(Je, {}),
                  }),
                  (0, Y.jsx)(`div`, {
                    className: `VideoHintText`,
                    children: z(`#EventCalendar_WatchYouTubeVideo`),
                  }),
                ],
              }),
          ],
        })
      : (0, Y.jsx)(le, { ...e, classnames: H(Wn, e.classnames) });
  };
function qn(e) {
  let {
      eventModel: t,
      calendarEvent: r,
      bSuppressHoverEffects: i,
      mode: a,
      bHideGameTitle: o,
      fnOnClicked: s,
    } = e,
    [c, l] = J.useState(!1),
    u = he(),
    m = ee(t.GetAppIDOrReferenceAppID());
  Ie(m);
  let h = te(t);
  ae(r.clanInfo?.clanid);
  let g = N(W.LANGUAGE),
    v = `capsule`,
    [y, b, ne, re, x, S, ie, C, oe, ce, le] = n(() => [
      t.has_live_stream,
      t.GetEventType(),
      t.GetAllTags(),
      t.GetCategoryAsString(),
      t.GetNameWithFallback(g),
      t.BImageNeedScreenshotFallback(v, g),
      t.appid,
      t.GID,
      t.GetStartTimeAndDateUnixSeconds(),
      t.GetSubTitleWithLanguageFallback(g),
      t.GetSummaryWithFallback(g),
    ]),
    [ue, de] = J.useState(() => (_() && b == 14 ? f.full : f.capsule_main)),
    pe = se(),
    me = d(S && ie && h ? void 0 : t, v, g, ue, pe) ?? h,
    ge = Yn(t, a),
    be = Le(C),
    T = X[`EventType${b}`],
    xe = ne.map((e) => X[`Tag-${e}`]),
    Se = H(
      Ct,
      T,
      y && `MVfZPnoopw0-`,
      i ? void 0 : Z,
      c && `utI2vL1PRLs-`,
      ge && `_4wxMhjLGDEo-`,
      be && void 0,
      a === `wide` && void 0,
      a === `carousel` && `_6IHSOcZWQTI-`,
      a === `upcoming` && `i7ABr2eulso-`,
      ...xe,
    ),
    E = ce,
    D = le;
  (E === D && (D = void 0), E === x && (E = void 0));
  let O = p(me),
    k = (0, Y.jsx)(Zn, {
      setVideoPlayerReady: l,
      calendarEvent: r,
      eventModel: t,
      mode: a,
      artworkType: v,
      strCapsuleImgURLForBackground: O,
      fnSetCoverSize: de,
    }),
    A = i && b != 14 && !(c && a !== `carousel`),
    j = A && k,
    we = !A && k,
    M = b !== 28 && b !== 12 && Ce.GetTimeNowWithOverride() < oe,
    P = a !== `wide` || i,
    F =
      M &&
      (0, Y.jsx)(`div`, {
        className: H(`-VpcmDHYJBs-`, P && `_8hZf0ZZtftA-`),
        children: (0, Y.jsx)(fe, {
          eventModel: t,
          lang: g,
          bShowStartTime: !0,
          bOnlyShowIcon: P,
          bExpandLeft: P,
        }),
      }),
    I = !!(b !== 12 && D),
    L = !(!E || (I && Jn(E, D)));
  return (0, Y.jsxs)(`div`, {
    className: Se,
    children: [
      (0, Y.jsx)(dt, { event: t, recordNewsHubStats: !0 }),
      (0, Y.jsx)(ve, {
        eventModel: t,
        route: _e.k_eView,
        children: (0, Y.jsxs)(`div`, {
          className: Jt,
          onClick: (e) => {
            (u.RecordInteraction(w.k_eClickThrough),
              !ye() && (s(t), e.stopPropagation(), e.preventDefault()));
          },
          children: [
            b === 14 &&
              (0, Y.jsx)(`div`, {
                className: H(`TtzbM79RcOo-`, S && `yI-XQCfZhjU-`),
                style: { backgroundImage: `url(${O})` },
              }),
            (0, Y.jsxs)(`div`, {
              className: Yt,
              children: [
                we,
                (0, Y.jsxs)(`div`, {
                  className: Zt,
                  children: [
                    b == 12 &&
                      (0, Y.jsx)(`div`, {
                        className: `wdp2jpfiGas-`,
                        children: (0, Y.jsx)(Ne, {}),
                      }),
                    (0, Y.jsxs)(`div`, {
                      className: cn,
                      children: [
                        j,
                        !o &&
                          (0, Y.jsxs)(`div`, {
                            className: `HcQu8--ilOI-`,
                            children: [
                              (0, Y.jsx)($n, { ...e }),
                              r && (0, Y.jsx)(tr, { calendarEvent: r }),
                            ],
                          }),
                        (0, Y.jsx)(`div`, { className: $t, children: x }),
                        (0, Y.jsxs)(`div`, {
                          className: It,
                          children: [
                            (0, Y.jsx)(`div`, {
                              className: H(zt, T),
                              children: re,
                            }),
                            (0, Y.jsx)(er, {
                              eventModel: t,
                              className: H(P && `_6qTH13L4IdM-`),
                            }),
                            P && F,
                          ],
                        }),
                        L &&
                          (0, Y.jsx)(`div`, {
                            className: `_9lDmRzgjqs4-`,
                            children: E,
                          }),
                        I &&
                          (0, Y.jsx)(`div`, {
                            className: H(
                              `O79JneSzM9g-`,
                              E ? `h-oZBBAdgfo-` : ``,
                            ),
                            children: D,
                          }),
                      ],
                    }),
                    !P && F,
                  ],
                }),
              ],
            }),
          ],
        }),
      }),
      (0, Y.jsx)(ir, { ...e }),
    ],
  });
}
function Jn(e, t) {
  let n = (e) => e.replace(/\W+/g, ``).toLocaleLowerCase(),
    r = n(e);
  return n(t).startsWith(r);
}
function Yn(e, t) {
  let { video_preview_type: n, video_preview_id: r, type: i } = e;
  return !(t === `upcoming` || !r || i === 12 || n !== `youtube`);
}
function Xn(e) {
  let { eventModel: t, fnSetVideoStateReady: n, mode: r } = e,
    { video_preview_id: i, type: a } = e.eventModel,
    o = he(),
    s = N(W.LANGUAGE),
    c = _() && a == 14 ? f.full : f.capsule_main,
    l = ge(t, `capsule`, s, c, !0);
  return r === `carousel`
    ? (0, Y.jsx)(Gn, { altImgWithFallback: l, video: i, className: Q })
    : (0, Y.jsx)(Kn, {
        video: i,
        altImgWithFallback: l,
        autoplay: !0,
        autopause: !0,
        showFullscreenBtn: !0,
        controls: !0,
        imageClassnames: Q,
        onPlayerActivated: () => {
          (o.RecordInteraction(w.k_ePlayedVideo), n(!0));
        },
        preloadYoutubeScripts: !0,
        playsInline: !0,
      });
}
function Zn(e) {
  let {
      eventModel: t,
      calendarEvent: r,
      mode: i,
      artworkType: a,
      strCapsuleImgURLForBackground: o,
      setVideoPlayerReady: s,
      fnSetCoverSize: c,
    } = e,
    l = N(W.LANGUAGE),
    u = Yn(t, i),
    d = !Yn(t, i) && i !== `upcoming`,
    [p, m, h, ee, te, g] = n(() => [
      t.GetEventType(),
      t.has_live_stream,
      t.has_live_stream,
      t.clanSteamID.GetAccountID(),
      r.GetGameCapsule(),
      t.BImageNeedScreenshotFallback(a, l),
    ]);
  J.useEffect(() => {
    if (o) {
      let e = new Image();
      ((e.src = o),
        (e.onerror = () => {
          c(f.full);
        }));
    }
  }, [o, c]);
  let [, _] = C(ee),
    v = _ && !_.is_ogg,
    y = t.GetSummaryWithFallback(l);
  return (
    t.GetSubTitleWithLanguageFallback(l) === y && (y = void 0),
    (0, Y.jsxs)(`div`, {
      className: wt,
      children: [
        u &&
          (0, Y.jsx)(Xn, {
            eventModel: t,
            mode: i,
            calendarEvent: r,
            fnSetVideoStateReady: s,
          }),
        d &&
          (0, Y.jsxs)(Y.Fragment, {
            children: [
              p === 12 &&
                (0, Y.jsxs)(Y.Fragment, {
                  children: [
                    (0, Y.jsx)(`div`, {
                      className: `E-S8WDov49g-`,
                      children: (0, Y.jsx)(`div`, {
                        className: H({
                          "fzWS9zjHBQA-": !0,
                          "yI-XQCfZhjU-": g,
                          "zEB6Vo-lSoU-": v,
                        }),
                        style: { backgroundImage: `url(${te})` },
                      }),
                    }),
                    (0, Y.jsx)(`div`, {
                      className: `NH4KbTPWsVo-`,
                      children: y,
                    }),
                  ],
                }),
              p !== 12 &&
                (0, Y.jsxs)(`div`, {
                  className: H({ "iogiG-p5PHg-": !0, "e2Xhb-5xMvY-": h }),
                  children: [
                    (0, Y.jsx)(`div`, {
                      className: H({
                        "_1ZYmIx0m7bo-": !0,
                        "yI-XQCfZhjU-": g,
                        "zEB6Vo-lSoU-": v,
                      }),
                      style: { backgroundImage: `url(${o})` },
                    }),
                    h && (0, Y.jsx)(`div`, { className: `-y6T-NRjq1Q-` }),
                    m &&
                      (0, Y.jsx)(`div`, {
                        className: `_0hsSPkL5myo-`,
                        children: z(`#home_page_live_broadcast`),
                      }),
                    h &&
                      (0, Y.jsx)(`div`, {
                        className: `VideoHintText`,
                        children: z(`#EventCalendar_WatchLiveBroadcast`),
                      }),
                  ],
                }),
            ],
          }),
      ],
    })
  );
}
var Qn = a((e) => {
    let {
        eventModel: t,
        calendarEvent: n,
        bSuppressHoverEffects: r,
        history: i,
      } = e,
      a = be(t, _e.k_eStoreNewsHub, `allowRelative`),
      o = (e) => {
        (a.startsWith(`http`) ? (window.location.href = a) : i.push(a),
          e.stopPropagation(),
          e.preventDefault());
      },
      s = n.GetEntityName(),
      c = n.GetGameIcon(),
      l = H(bt, r ? void 0 : Z);
    return (0, Y.jsx)(F, {
      children: (0, Y.jsx)(`div`, {
        className: on,
        children: (0, Y.jsxs)(`div`, {
          className: l,
          onClick: o,
          children: [
            (0, Y.jsx)(`img`, { className: xt, src: c }),
            (0, Y.jsxs)(`div`, { className: St, children: [s, ` `] }),
          ],
        }),
      }),
    });
  }),
  $n = c(Qn),
  er = a((e) => {
    let { eventModel: t, calendarEvent: n, className: r } = e,
      i = G().GetStoreInitializationTimestamp().getTime() / 1e3,
      a = t ? t.GetStartTimeAndDateUnixSeconds() : n.start_time,
      o = t && g(t.type) && t.GetEndTimeAndDateUnixSeconds();
    if (o && a < i && i < o) {
      let e = o - i,
        t = ze(e, !0);
      return (0, Y.jsxs)(`div`, {
        className: H(Et, r),
        children: [
          (0, Y.jsx)(A, {
            rtFullDate: a,
            stylesmodule: X,
            children: (0, Y.jsx)(`div`, {
              className: Dt,
              children: z(`#EventCalendar_LiveNow`),
            }),
          }),
          (0, Y.jsx)(A, {
            rtFullDate: o,
            stylesmodule: X,
            children: z(`#EventCalendar_TimeLeft`, t),
          }),
        ],
      });
    }
    if (a < i) {
      let e = i - a,
        t = e < 86400 ? ze(e, !1, !0) : Be(a);
      return (0, Y.jsx)(A, {
        className: r,
        rtFullDate: a,
        stylesmodule: X,
        children: (0, Y.jsx)(`div`, { className: kt, children: t }),
      });
    }
    {
      let e = new Date(i * 1e3);
      e.setHours(0, 0, 0, 1);
      let t = e.getTime() / 1e3,
        n = Math.floor((a - t) / 86400),
        o = n > 1 && n <= 5 ? qe(new Date(a * 1e3)) : Be(a),
        s = O(a);
      return (0, Y.jsx)(A, {
        className: r,
        rtFullDate: a,
        stylesmodule: X,
        children: (0, Y.jsx)(`div`, {
          className: Ot,
          children: z(`#EventCalendar_WillStartAtDateTime`, o, s),
        }),
      });
    }
  }),
  tr = a((e) => {
    let t = e.calendarEvent.GetSource(),
      n = [],
      r = G().m_visibilityStore;
    (t & q.k_eLibrary && r.BIsGameSourceAllowed(K.k_ELibrary)
      ? n.push({
          id: q.k_eLibrary,
          name: `#EventCalendar_GameSource_inLibrary`,
          ttip: `#EventCalendar_GameSource_EventExplanation_ttip_library`,
          styles: void 0,
        })
      : t & q.k_eWishlist && r.BIsGameSourceAllowed(K.k_EWishlist)
        ? n.push({
            id: q.k_eWishlist,
            name: `#EventCalendar_GameSource_onWishlist`,
            ttip: `#EventCalendar_GameSource_EventExplanation_ttip_wishlist`,
            styles: void 0,
          })
        : t & q.k_eRecommended && r.BIsGameSourceAllowed(K.k_ERecommended)
          ? n.push({
              id: q.k_eRecommended,
              name: `#EventCalendar_GameSource_recommended_Verbose`,
              ttip: `#EventCalendar_GameSource_EventExplanation_ttip_recommended`,
              styles: Nt,
            })
          : t & q.k_eFeatured &&
            r.BIsGameSourceAllowed(K.k_EFeatured) &&
            n.push({
              id: q.k_eFeatured,
              name: `#EventCalendar_GameSource_featured`,
              ttip: `#EventCalendar_GameSource_ttip_featured`,
              styles: void 0,
            }),
      t & q.k_eFollowing &&
        r.BIsGameSourceAllowed(K.k_EFollowing) &&
        n.push({
          id: q.k_eFollowing,
          name: `#EventCalendar_GameSource_followed`,
          ttip: `#EventCalendar_GameSource_EventExplanation_ttip_following`,
          styles: void 0,
        }));
    let i = n.map((t, r) => {
      let i = e.calendarEvent.unique_id;
      return nr(
        `item-source-${i}-${t.id}`,
        t.name,
        t.ttip,
        t.styles,
        r + 1 < n.length,
      );
    });
    return (0, Y.jsx)(`div`, { className: jt, children: i });
  }),
  nr = (e, t, n, r, i) =>
    (0, Y.jsx)(
      U,
      {
        className: H(Mt, r),
        toolTipContent: z(n),
        children: z(t) + (i ? `, ` : ``),
      },
      e,
    );
function rr(e) {
  return M.logged_in
    ? M.is_limited
      ? yn
      : e === `up`
        ? bn
        : e === `down`
          ? Sn
          : Cn
    : vn;
}
function ir(e) {
  let { eventModel: t } = e,
    r = he(),
    { myVote: i, Vote: a } = pe(t, { bAsk: !1 }),
    [, o] = C(t.clanSteamID.GetAccountID()),
    s = () => {
      i !== `up` && me() && (a(`up`), r.RecordInteraction(w.k_eThumbsUp));
    },
    c = () => {
      r.RecordInteraction(w.k_eDiscussions);
    },
    [l, u, d] = n(() => [
      Math.max(0, t.nVotesUp - t.nVotesDown),
      t.GetDiscussionURL(o?.vanity_url),
      t.nCommentCount,
    ]),
    f = rr(i),
    p = !L() && u,
    m = t.live_stream_viewer_count > 0 ? t.live_stream_viewer_count : void 0;
  return (0, Y.jsx)(`div`, {
    className: ln,
    children: (0, Y.jsxs)(`div`, {
      className: wn,
      children: [
        !!m && (0, Y.jsx)(`div`, { className: `zxaNRVKQnTM-`, children: j(m) }),
        (0, Y.jsxs)(`div`, {
          className: H($, void 0, f),
          onClick: s,
          children: [
            (0, Y.jsx)(De, { className: xn }),
            (0, Y.jsx)(`span`, { children: j(Number(l)) }),
          ],
        }),
        p &&
          (0, Y.jsx)(`div`, {
            className: `CakmFSjnZaQ-`,
            children: (0, Y.jsxs)(`a`, {
              href: u,
              className: `_2aS2MHSUX-U-`,
              target: `_blank`,
              onClick: c,
              children: [
                (0, Y.jsx)(Xe, { className: `Ilo9d6Bcf60-` }),
                (0, Y.jsx)(`span`, { children: j(Number(d)) }),
              ],
            }),
          }),
        (0, Y.jsx)(Hn, { ...e }),
      ],
    }),
  });
}
var ar = `emclan`,
  or = `emgid`;
function sr(e) {
  let { displayLocation: t, fnChangeModalEvent: n } = e,
    [r, i] = J.useState(null),
    [a, o] = xe(or, null),
    [s, c] = xe(ar, null);
  return (
    Pe(n, (e, t) => {
      (o(e), c(V.InitFromClanID(t, W.EUNIVERSE).ConvertTo64BitString()));
    }),
    J.useEffect(() => {
      if (a != null && s != null) {
        let e = new V(s);
        v.LoadPartnerEventFromClanEventGIDAndClanSteamID(e, a, 0).then(i);
      }
    }, [a, s]),
    r
      ? (0, Y.jsx)(re, {
          appid: r.appid,
          trackingLocation: t,
          announcementGID: r.GetAnnouncementGID(),
          partnerEventStore: v,
          eventModel: r,
          showAppHeader: !0,
          closeModal: () => {
            (i(null), c(null), o(null));
          },
        })
      : null
  );
}
var cr = `_9ldA8d1EI20-`,
  lr = `gR9r-CA9v-w-`,
  ur = `qg0kDpti4nE-`,
  dr = `RhSVO9z6QFw-`,
  fr = `_52BS7g513UA-`,
  pr = `_3HVlNg-lHhM-`,
  mr = `NEE4v7KTl5A-`,
  hr = `Ij-p0urNq-A-`,
  gr = `m-cXhST-lJs-`,
  _r = `_-0S-Vs5hcTA-`,
  vr = `mf3O9nhppOo-`,
  yr = `eRhFVaYP2IQ-`,
  br = `EcxG9qqzLWQ-`,
  xr = `HKC2EnBS1BQ-`,
  Sr = `Mm-257yMXGI-`,
  Cr = `_2tmnI4Ea2-o-`,
  wr = `RiHHUUkg-WU-`,
  Tr = 10;
function Er(e) {
  let t = G(),
    n = E(Tr),
    r = t.GetActiveEventsAt(n) || [],
    [i] = J.useState(new Oe()),
    a = J.useCallback((e, t) => lt(v.GetClanEventModel(e), window), []);
  return t.GetNumEventsLoaded() == 0
    ? (0, Y.jsx)(`div`, { children: z(`#Conference_No_Schedule_Yet`) })
    : (0, Y.jsxs)(`div`, {
        className: yr,
        children: [
          (0, Y.jsx)(sr, { displayLocation: 6, fnChangeModalEvent: i }),
          (0, Y.jsx)(Ar, { rgActiveEvents: r, fnDisplayModalEvent: a }),
          (0, Y.jsx)(Or, {
            rgActiveEvents: r,
            fnDisplayModalEvent: a,
            rtNow: n,
          }),
          (0, Y.jsx)(`br`, {}),
          (0, Y.jsx)(`br`, {}),
          (0, Y.jsx)(Ee, {
            onClick: (e) => R((0, Y.jsx)(Pr, {}), Ge(e)),
            children: z(`#Conference_NeedHelp`),
          }),
        ],
      });
}
function Dr(e) {
  return (0, Y.jsx)(Nr, { ...e, children: (0, Y.jsx)(Er, { ...e }) });
}
function Or(e) {
  let { rgActiveEvents: t, rtNow: n } = e,
    r = G()
      .GetCalendarItemsInTimeRange(n + 1)
      .rgCalendarItems.filter((e) => !t.some((t) => t.GID == e.unique_id))
      .sort((e, t) => e.start_time - t.start_time);
  return r.length == 0
    ? (0, Y.jsx)(`div`, { children: z(`#Conference_No_More_Schedule`) })
    : (0, Y.jsxs)(`div`, {
        className: cr,
        children: [
          (0, Y.jsx)(`div`, {
            className: lr,
            children: z(`#Conference_ScheduleNext`),
          }),
          (0, Y.jsx)(`div`, {
            className: ur,
            children: r.map((r, i) =>
              (0, Y.jsx)(
                kr,
                {
                  bDisplayAsUpNext: i == 0 && t.length >= 1,
                  calendarItem: r,
                  fnDisplayModalEvent: e.fnDisplayModalEvent,
                  rtNow: n,
                },
                r.unique_id,
              ),
            ),
          }),
        ],
      });
}
function kr(e) {
  let {
      calendarItem: t,
      bDisplayAsUpNext: n,
      fnDisplayModalEvent: r,
      rtNow: i,
    } = e,
    a = v.GetClanEventModel(t.unique_id),
    o = N(W.LANGUAGE),
    s = a.GetStartTimeAndDateUnixSeconds(),
    c = He(new Date(i * 1e3), new Date(s * 1e3));
  return (0, Y.jsxs)(`div`, {
    className: dr,
    onClick: () => r(a.GID, a.clanSteamID.GetAccountID()),
    children: [
      (0, Y.jsx)(`div`, { className: fr, children: a.GetNameWithFallback(o) }),
      (0, Y.jsxs)(`div`, {
        className: pr,
        children: [
          !c && (0, Y.jsx)(`div`, { children: Ue(s, !0) }),
          (0, Y.jsx)(`div`, {
            children:
              n && c
                ? z(
                    `#Conference_StartInMin`,
                    Math.max(1, Math.floor((s - i) / 60)),
                  )
                : z(`#Conference_StartsAt`, Re(s, { bForce24HourClock: !1 })),
          }),
        ],
      }),
      (0, Y.jsx)(`div`, {
        className: H(br, xr),
        children: (0, Y.jsx)(fe, {
          eventModel: a,
          lang: o,
          bOnlyShowIcon: !0,
          bExpandLeft: !0,
          bShowStartTime: !1,
        }),
      }),
    ],
  });
}
function Ar(e) {
  let { rgActiveEvents: t, fnDisplayModalEvent: n } = e;
  if (!t || t.length == 0) return null;
  let r = t[0],
    i = N(W.LANGUAGE),
    a = tt.ParseEventModelPresenters(r, i);
  return (0, Y.jsxs)(`div`, {
    className: mr,
    children: [
      (0, Y.jsxs)(`div`, {
        className: hr,
        children: [(0, Y.jsx)(`div`, { className: gr }), `Live Now!`],
      }),
      (0, Y.jsx)(`div`, { className: fr, children: r.GetNameWithFallback(i) }),
      !!a &&
        a.map((e) =>
          (0, Y.jsx)(
            ne,
            {
              name: e.name,
              title: e.title,
              photo: e.photo,
              company: e.company,
              bioString: e.bio,
              children: (0, Y.jsx)(`div`, { children: e.name }),
            },
            `presenter_` + e.name,
          ),
        ),
      (0, Y.jsx)(`div`, {
        className: _r,
        children: r.GetSummaryWithFallback(i),
      }),
      (0, Y.jsx)(`div`, {
        className: vr,
        onClick: () => n(r.GID, r.clanSteamID.GetAccountID()),
        children: z(`#EventEmail_Button_ClickForMoreDetails`),
      }),
    ],
  });
}
function jr(e) {
  let { conferenceInfo: t } = e,
    n = G(),
    r = E(Tr),
    i = n.GetActiveEventsAt(r) || [],
    [a] = J.useState(new Oe()),
    o = n
      .GetCalendarItemsInTimeRange(t.rtStartTime - 1, r)
      .rgCalendarItems.filter((e) => i.length == 0 || i[0].GID != e.unique_id)
      .sort((e, t) => e.start_time - t.start_time);
  return o.length == 0
    ? (0, Y.jsx)(`div`, { children: z(`#Conference_NoPastEvents`) })
    : (0, Y.jsxs)(`div`, {
        className: Sr,
        children: [
          (0, Y.jsx)(sr, { displayLocation: 6, fnChangeModalEvent: a }),
          o.map((e) => {
            let t = v.GetClanEventModel(e.unique_id);
            return (0, Y.jsx)(
              qn,
              {
                eventModel: t,
                calendarEvent: e,
                bSuppressHoverEffects: !1,
                mode: `wide`,
                fnOnClicked: () =>
                  a.Dispatch(t.GID, t.clanSteamID.GetAccountID()),
              },
              `row` + e.unique_id,
            );
          }),
        ],
      });
}
function Mr(e) {
  return (0, Y.jsx)(Nr, { ...e, children: (0, Y.jsx)(jr, { ...e }) });
}
function Nr(e) {
  let { conferenceInfo: t } = e,
    n = T(`WithCalendarStore`),
    [r, i] = (0, J.useState)(!0);
  return (
    (0, J.useEffect)(() => {
      n.token.reason ||
        vt
          .Get()
          .LoadInitialCalendarData(t.rtEndTime, t.strConferenceID)
          .finally(() => {
            n.token.reason || i(!1);
          });
    }, [t.rtEndTime, t.strConferenceID, n]),
    r ? (0, Y.jsx)(ie, {}) : (0, Y.jsx)(Y.Fragment, { children: e.children })
  );
}
function Pr(e) {
  let { closeModal: t } = e;
  return (0, Y.jsxs)(B, {
    strTitle: z(`#Conference_NeedHelp`),
    bAlertDialog: !0,
    onCancel: t,
    onOK: t,
    children: [
      (0, Y.jsx)(`div`, { children: z(`#Conference_NeedHelp_Desc1`) }),
      (0, Y.jsxs)(`div`, {
        children: [
          (0, Y.jsxs)(`div`, {
            className: Cr,
            children: [
              (0, Y.jsx)(`div`, {
                children: z(`#Conference_NeedHelp_BroadcastChatQ`),
              }),
              (0, Y.jsxs)(`ul`, {
                className: wr,
                children: [
                  (0, Y.jsx)(`li`, {
                    children: z(`#Conference_NeedHelp_ChatA1`),
                  }),
                  (0, Y.jsx)(`li`, {
                    children: Ke(
                      `#Conference_NeedHelp_BroadcastChatA1`,
                      (0, Y.jsx)(`a`, {
                        href: `https://help.steampowered.com/en/faqs/view/71D3-35C2-AD96-AA3A`,
                        children: z(`#Conferenec_NeedHelp_LimitedAccounts`),
                      }),
                    ),
                  }),
                ],
              }),
            ],
          }),
          (0, Y.jsxs)(`div`, {
            className: Cr,
            children: [
              (0, Y.jsx)(`div`, { children: z(`#Conference_NeedHelp_QandAQ`) }),
              (0, Y.jsx)(`ul`, {
                children: (0, Y.jsx)(`li`, {
                  children: z(`#Conference_NeedHelp_ChatA1`),
                }),
              }),
            ],
          }),
          (0, Y.jsxs)(`div`, {
            className: Cr,
            children: [
              (0, Y.jsx)(`span`, {
                children: z(`#Conference_NeedHelp_StillHaveQuestions`),
              }),
              (0, Y.jsx)(`a`, {
                href: `https://help.steampowered.com/wizard/HelpWithPublishing?issueid=933`,
                children: z(`#Conference_NeedHelp_CreateTicket`),
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
var Fr = `CosXX3EOimc-`,
  Ir = `_2G0l2P7PdWE-`,
  Lr = `Spx81IioUbg-`,
  Rr = `_5GDAhGXpfUc-`,
  zr = `yGA4wdnOjDA-`,
  Br = `NxERYIoK1Cw-`,
  Vr = `_8l8J-kgwB7U-`,
  Hr = `aXXmPKkbnXQ-`,
  Ur = `oOUQlEGxQVM-`,
  Wr = `ytU2QJl67fo-`,
  Gr = `_9VrU0Y2zPEY-`,
  Kr = `EpnFxSwyOrQ-`,
  qr = `_2wHhSwgxybU-`,
  Jr = `EYfvQDnLzvo-`,
  Yr = `bD4DgBpQoNM-`,
  Xr = `oxOiIg7VE2E-`,
  Zr = `EKfk3W5MSVw-`,
  Qr = `_4cL0DDhwyxw-`,
  $r = `_1A3aZ6j-Szc-`,
  ei = 30;
function ti(e) {
  let { conferenceInfo: t, bShowYouTube: n } = e,
    [r, i] = J.useState(!1),
    a = E(Ye.PerMinute) < t.rtStartTime - ei * Ye.PerMinute;
  return (0, Y.jsxs)(`div`, {
    className: Fr,
    children: [
      (0, Y.jsx)(`div`, {
        className: H(Ir, r ? `Active` : `Hidden`),
        children: (0, Y.jsxs)(`div`, {
          className: void 0,
          children: [
            (0, Y.jsx)(Dr, { conferenceInfo: t }),
            (0, Y.jsxs)(`div`, {
              className: Lr,
              onClick: () => {
                i(!r);
              },
              children: [
                (0, Y.jsx)(U, {
                  toolTipContent: z(`#QAndA_HideSchedule`),
                  children: (0, Y.jsx)(`div`, {
                    className: Rr,
                    children: (0, Y.jsx)(P, { angle: 0 }),
                  }),
                }),
                (0, Y.jsx)(U, {
                  toolTipContent: z(`#QAndA_ShowSchedule`),
                  children: (0, Y.jsxs)(`div`, {
                    className: zr,
                    children: [
                      (0, Y.jsx)(Fe, {}),
                      (0, Y.jsx)(`div`, {
                        className: Br,
                        children: `See Event Schedule`,
                      }),
                    ],
                  }),
                }),
              ],
            }),
          ],
        }),
      }),
      (0, Y.jsxs)(`div`, {
        className: Vr,
        children: [
          n &&
            (0, Y.jsx)(oe, {
              videoID: t.youtubeVideoID,
              bAutoPlay: !0,
              bShowVideoImmediately: !0,
            }),
          a
            ? (0, Y.jsx)(`div`, {
                className: Hr,
                children: (0, Y.jsx)(`div`, {
                  className: Ur,
                  children: z(`#Conference_ChatHidden`, ei),
                }),
              })
            : (0, Y.jsx)(ni, { conferenceInfo: t }),
        ],
      }),
    ],
  });
}
function ni(e) {
  let { conferenceInfo: t } = e,
    [n, r] = J.useState(window.innerWidth > 910),
    [i, a] = J.useState(!0),
    o =
      W.COMMUNITY_BASE_URL +
      `broadcast/chatonly/` +
      t.broadcastSteamID.ConvertTo64BitString(),
    s =
      W.COMMUNITY_BASE_URL +
      `questions/` +
      ke.VANITY_ID +
      `/view/` +
      t.globalQandASessionID;
  return (0, Y.jsxs)(`div`, {
    className: Hr,
    children: [
      (0, Y.jsxs)(`div`, {
        className: Wr,
        children: [
          (0, Y.jsxs)(`div`, {
            className: H(Jr, Kr, n ? Zr : ``),
            children: [
              (0, Y.jsx)(`div`, {
                className: Yr,
                onClick: () => {
                  (r(!0), a(!1));
                },
                children: z(`#Conference_Tab_Chat`),
              }),
              (0, Y.jsx)(U, {
                toolTipContent: z(`#QAndA_PopOutChat_ttip`),
                children: (0, Y.jsx)(`a`, {
                  className: Xr,
                  href: o,
                  target: `_blank`,
                  children: (0, Y.jsx)(We, {}),
                }),
              }),
            ],
          }),
          (0, Y.jsxs)(`div`, {
            className: H(Jr, qr, i ? Zr : ``),
            children: [
              (0, Y.jsx)(`div`, {
                className: Yr,
                onClick: () => {
                  (r(!1), a(!0));
                },
                children: z(`#Conference_Tab_QandA`),
              }),
              (0, Y.jsx)(U, {
                toolTipContent: z(`#QAndA_PopOutQAndA_ttip`),
                children: (0, Y.jsx)(`a`, {
                  className: Xr,
                  href: s,
                  target: `_blank`,
                  children: (0, Y.jsx)(We, {}),
                }),
              }),
            ],
          }),
          (0, Y.jsx)(U, {
            toolTipContent: z(`#QAndA_ChatToggle_ShowBoth`),
            children: (0, Y.jsx)(`div`, {
              className: Gr,
              onClick: () => {
                (r(!0), a(!0));
              },
              children: (0, Y.jsx)(Me, {}),
            }),
          }),
        ],
      }),
      (0, Y.jsxs)(`div`, {
        className: Qr,
        children: [
          !!((n && i) || (!i && !n)) &&
            (0, Y.jsxs)(Y.Fragment, {
              children: [
                (0, Y.jsx)(`div`, {
                  className: `udjEFKIUdiE-`,
                  children: (0, Y.jsx)(ht, {
                    conferenceInfo: t,
                    className: void 0,
                  }),
                }),
                (0, Y.jsx)(`div`, {
                  className: `DIG-5XDM5sY-`,
                  children: (0, Y.jsx)(ot, {
                    gidSession: t.globalQandASessionID,
                  }),
                }),
              ],
            }),
          !(!n || i) &&
            (0, Y.jsx)(ht, { conferenceInfo: t, className: void 0 }),
          !(n || !i) && (0, Y.jsx)(ot, { gidSession: t.globalQandASessionID }),
        ],
      }),
    ],
  });
}
function ri(e) {
  let { conferenceInfo: t } = e;
  if (!t.faqAboutPage)
    return (0, Y.jsx)(`div`, { children: z(`#Conference_NoAbout`) });
  let { title: n, content: r, timestamp: i } = t.faqAboutPage;
  return (0, Y.jsxs)(`div`, {
    children: [
      (0, Y.jsx)(`div`, { className: $r, children: n }),
      (0, Y.jsx)(at, { text: r, bShowErrorInfo: !1, version: `0` }),
    ],
  });
}
function ii(e) {
  let { conferenceInfo: t } = e;
  return (0, Y.jsx)(Mr, { conferenceInfo: t });
}
var ai = `M42gpbQtAZI-`,
  oi = `hdKB5VYayBQ-`,
  si = `nMQQZr-aUcU-`,
  ci = `t1L6jOPZ6ZI-`,
  li = `erGrP-fnka8-`,
  ui = `oAPQHisXVV4-`;
function di(e) {
  let { strVanity: t } = e,
    n = ft.Get().GetConferenceInfo(t);
  return n
    ? (0, Y.jsx)(F, {
        children: (0, Y.jsx)(`div`, {
          className: ai,
          children: (0, Y.jsx)(fi, { conferenceInfo: n }),
        }),
      })
    : (0, Y.jsx)(`div`, { children: z(`#Conference_Invalid`) });
}
function fi(e) {
  let { conferenceInfo: t } = e,
    n = (e) =>
      window.sessionStorage.setItem(`conferenceCurrentTab`, `?tab=${e.key}`),
    r = [],
    i = D();
  return (
    i < t.rtEndTime &&
      r.push({
        name: z(`#Conference_tab_Home`),
        key: `live`,
        contents: (0, Y.jsx)(F, {
          children: (0, Y.jsx)(ti, {
            bShowYouTube: !!t.youtubeVideoID,
            conferenceInfo: t,
          }),
        }),
        onClick: n,
      }),
    r.push({
      name: z(`#Conference_tab_Past`),
      key: `past`,
      contents: (0, Y.jsxs)(F, {
        children: [
          (0, Y.jsx)(ii, { conferenceInfo: t }),
          !t.youtubeVideoID &&
            i < t.rtEndTime &&
            (0, Y.jsx)(gt, { conferenceInfo: t }),
        ],
      }),
      onClick: n,
    }),
    r.push({
      name: z(`#Conference_tab_Info`),
      key: `about`,
      contents: (0, Y.jsxs)(F, {
        children: [
          (0, Y.jsx)(ri, { conferenceInfo: t }),
          !t.youtubeVideoID &&
            i < t.rtEndTime &&
            (0, Y.jsx)(gt, { conferenceInfo: t }),
        ],
      }),
      onClick: n,
    }),
    r.push({
      name: `(VO/Internal) Debug`,
      key: `debug`,
      hidden: !0,
      contents: (0, Y.jsx)(F, {
        children: (0, Y.jsx)(_t, { conferenceInfo: t }),
      }),
      onClick: n,
    }),
    (0, Y.jsxs)(`div`, {
      className: oi,
      children: [
        (0, Y.jsxs)(`div`, {
          className: si,
          children: [
            (0, Y.jsx)(ue, { className: ci, rgSources: t.strLocalizedLogos }),
            (0, Y.jsx)(ue, {
              className: li,
              rgSources: t.strLocalizedMobileLogos,
            }),
            (0, Y.jsx)(`div`, {
              className: ui,
              children: (0, Y.jsx)(k, {
                rtStartDate: t.rtStartTime,
                rtEndDate: t.rtEndTime,
              }),
            }),
          ],
        }),
        (0, Y.jsx)(Se, { tabs: r }),
      ],
    })
  );
}
var pi = {
  LandingPage: (e) => `/(conference|steamworksvirtualconference)/${e}`,
};
function mi(e) {
  return (0, Y.jsxs)(r, {
    children: [
      (0, Y.jsx)(o, {
        path: pi.LandingPage(`:vanity_str`),
        render: (e) =>
          (0, Y.jsx)(Ve, {
            config: {
              "conference-root": () => {
                let { vanity_str: t } = e.match.params;
                return (0, Y.jsx)(di, { strVanity: t.toLocaleLowerCase() });
              },
            },
          }),
      }),
      (0, Y.jsx)(o, { component: Qe }),
    ],
  });
}
export { pi as ConferenceRoutes, mi as default };
