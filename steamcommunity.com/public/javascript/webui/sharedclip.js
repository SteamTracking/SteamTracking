/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { i as e, n as t } from "./chunk~f025431ab0.js";
import {
  Cn as n,
  F as r,
  Gn as i,
  K as a,
  M as o,
  Mr as s,
  X as c,
  Yn as l,
  _ as u,
  ar as d,
  b as f,
  bt as p,
  cr as m,
  d as h,
  dr as g,
  er as _,
  fr as v,
  ft as y,
  ir as b,
  lr as x,
  nn as S,
  nr as ee,
  o as C,
  or as w,
  q as T,
  s as te,
  sr as E,
  st as ne,
  tn as re,
  tt as ie,
  ur as D,
  ut as ae,
  z as O,
  zt as oe,
} from "./chunk~d3515eca4e.js";
import {
  $ as se,
  $t as ce,
  Br as k,
  Bt as le,
  Ct as ue,
  Dc as A,
  Dt as de,
  Et as fe,
  Ft as pe,
  G as me,
  Gc as he,
  Gt as ge,
  H as _e,
  Hi as ve,
  Ia as ye,
  It as be,
  J as xe,
  Jn as Se,
  Jt as Ce,
  Kt as we,
  Lt as Te,
  Mt as Ee,
  Nt as De,
  Ot as Oe,
  Pa as ke,
  Pt as Ae,
  Q as je,
  Qt as Me,
  Rt as Ne,
  Si as Pe,
  St as Fe,
  Su as Ie,
  Tt as Le,
  U as Re,
  Ut as ze,
  V as Be,
  Vr as Ve,
  W as He,
  Wt as Ue,
  X as We,
  Xt as Ge,
  Yl as Ke,
  Yt as qe,
  Z as Je,
  Zt as Ye,
  _t as Xe,
  al as Ze,
  an as Qe,
  at as $e,
  bt as et,
  cn as tt,
  cr as nt,
  ct as rt,
  dt as it,
  fi as at,
  ft as ot,
  fu as st,
  go as ct,
  gt as lt,
  ho as ut,
  ht as dt,
  il as ft,
  in as pt,
  it as mt,
  jt as ht,
  kt as gt,
  ku as _t,
  lt as vt,
  mt as yt,
  nn as bt,
  nt as xt,
  nu as St,
  on as Ct,
  ot as wt,
  pi as j,
  po as Tt,
  pt as Et,
  pu as Dt,
  q as Ot,
  qt as kt,
  rl as At,
  rn as jt,
  rt as Mt,
  sn as Nt,
  st as Pt,
  ti as Ft,
  ui as It,
  ut as Lt,
  vn as Rt,
  vo as zt,
  vt as Bt,
  wi as Vt,
  wt as Ht,
  xn as M,
  xt as Ut,
  yt as Wt,
  zt as Gt,
} from "./chunk~e464778a03.js";
import { a as N, n as Kt } from "./chunk~0ef0cd2c00.js";
import {
  _ as P,
  a as qt,
  b as Jt,
  c as Yt,
  d as Xt,
  f as Zt,
  h as F,
  i as Qt,
  l as $t,
  m as en,
  n as tn,
  o as nn,
  p as rn,
  r as I,
  s as an,
  u as on,
  v as L,
  x as sn,
  y as R,
} from "./chunk~4c84692d6e.js";
import "./chunk~198b531c82.js";
var cn = `steam_`,
  ln = (function (e) {
    return (
      (e[(e.White = 0)] = `White`),
      (e[(e.Red = 1)] = `Red`),
      (e[(e.Orange = 2)] = `Orange`),
      (e[(e.Yellow = 3)] = `Yellow`),
      (e[(e.Green = 4)] = `Green`),
      (e[(e.Blue = 5)] = `Blue`),
      (e[(e.Purple = 6)] = `Purple`),
      (e[(e.Brown = 7)] = `Brown`),
      (e[(e.Gray = 8)] = `Gray`),
      e
    );
  })({});
function un(e) {
  switch (e) {
    default:
    case 0:
      return `#DCDEDF`;
    case 1:
      return `#FB7C7C`;
    case 2:
      return `#FBB17C`;
    case 3:
      return `#FBDF7C`;
    case 4:
      return `#9DFB7C`;
    case 5:
      return `#7CD5FB`;
    case 6:
      return `#A57CFB`;
    case 7:
      return `#C18C5B`;
    case 8:
      return `#B8BCBF`;
  }
}
function dn(e) {
  return Object.keys(e).filter((e) => !Number.isNaN(e));
}
var fn = dn(ln).map((e) => ln[e]),
  pn = class e {
    m_mapSteamTimelineMarkers = new Map();
    GetMarkerByID(e) {
      let t = e.toLowerCase().startsWith(`steam_`)
          ? e.slice(6).toLowerCase()
          : e.toLowerCase(),
        n = this.m_mapSteamTimelineMarkers.get(t);
      if (n) return n;
      let r = parseInt(t);
      return typeof r == `number` && r >= 0 && r <= 99
        ? { func: (e) => Gt({ nNumber: r }), color: 8 }
        : _n();
    }
    GetAllUseableMarkerID() {
      return Array.from(this.m_mapSteamTimelineMarkers.keys()).map(
        (e) => cn + e,
      );
    }
    static s_Singleton;
    static Get() {
      return (
        e.s_Singleton || ((e.s_Singleton = new e()), e.s_Singleton.Init()),
        e.s_Singleton
      );
    }
    AddMarker(e, t, n) {
      let r = n ?? 0;
      this.m_mapSteamTimelineMarkers.set(e, { func: t, color: r });
      for (let n of fn) {
        let r = `${e}_${ln[n]}`.toLowerCase();
        this.m_mapSteamTimelineMarkers.set(r, { func: t, color: n });
      }
    }
    Init() {
      (this.AddMarker(`explosion`, de, 8),
        this.AddMarker(`attack`, Pt, 8),
        this.AddMarker(`defend`, ue, 8),
        this.AddMarker(`combat`, Wt, 8),
        this.AddMarker(`chest`, lt, 8),
        this.AddMarker(`view`, Ct, 8),
        p() ? this.AddMarker(`death`, tt, 8) : this.AddMarker(`death`, Fe, 8),
        this.AddMarker(`x`, tt, 8),
        this.AddMarker(`plus`, ze, 8),
        this.AddMarker(`minus`, Ne, 8),
        this.AddMarker(`info`, Ae, 8),
        this.AddMarker(`bolt`, rt, 8),
        this.AddMarker(`caution`, Et, 8),
        this.AddMarker(`completed`, et, 8),
        this.AddMarker(`checkmark`, dt, 8),
        this.AddMarker(`effect`, fe, 8),
        this.AddMarker(`purchase`, Ue, 8),
        this.AddMarker(`ribbon`, we, 8),
        this.AddMarker(`scroll`, qe, 8),
        this.AddMarker(`crown`, Ut, 8),
        this.AddMarker(`starburst`, ce, 8),
        this.AddMarker(`flag`, gt, 8),
        this.AddMarker(`cart`, ot, 8),
        this.AddMarker(`timer`, bt, 8),
        this.AddMarker(`chat`, yt, 8),
        this.AddMarker(`wrench`, Oe, 8),
        this.AddMarker(`transfer`, jt, 8),
        this.AddMarker(`edit`, Le, 8),
        this.AddMarker(`bookmark`, vt, 8),
        this.AddMarker(`invalid`, pe, 8),
        this.AddMarker(`star`, Me, 8),
        this.AddMarker(`circle`, Xe, 8),
        this.AddMarker(`square`, Ye, 8),
        this.AddMarker(`triangle`, pt, 8),
        this.AddMarker(`heart`, De, 8),
        this.AddMarker(`diamond`, Ht, 8),
        this.AddMarker(`gem`, ht, 8),
        this.AddMarker(`group`, Ee, 8),
        this.AddMarker(`pair`, le, 8),
        this.AddMarker(`single`, Qe, 8),
        this.AddMarker(`trophy`, $e, 8),
        this.AddMarker(`achievement`, $e, 8),
        this.AddMarker(`screenshot`, Ce, 8),
        this.AddMarker(`bug`, Lt, 8),
        this.AddMarker(`fix`, Oe, 8),
        this.AddMarker(`person`, Qe, 8),
        this.AddMarker(`question`, ge, 8));
    }
  };
function mn(e) {
  return pn.Get().GetMarkerByID(e);
}
function hn() {
  return { func: Te, color: 5 };
}
function gn() {
  return { func: $e, color: 0 };
}
function _n() {
  return { func: Te, color: 8 };
}
function vn(e) {
  return e && e.toLowerCase().startsWith(`steam_`);
}
var yn = (function (e) {
    return (
      (e[(e.None = 0)] = `None`),
      (e[(e.DownloadFailed = 1)] = `DownloadFailed`),
      (e[(e.PlaybackError = 2)] = `PlaybackError`),
      (e[(e.MediaTypeError = 3)] = `MediaTypeError`),
      e
    );
  })({}),
  z = class {
    m_elVideo = null;
    m_player = null;
    m_listeners = new o();
    m_nDownloadFailureCount = 0;
    m_bInitailized = !1;
    m_bPaused = !1;
    m_bAtEnd = !1;
    m_strMediaTypeError = null;
    m_ePlayerError = 0;
    m_bUserInputNeeded = !1;
    m_bMuted = !1;
    m_bSeekReadyToPlay = !1;
    m_bVideoElementPlaying = !1;
    m_nPlaybackSpeed = 1;
    m_bIsWaiting = !0;
    m_bAutoPlay;
    m_bLoadedMetadata = !1;
    m_nPlaybackTime = 0;
    m_nVideoStartTime = 0;
    m_nVideoDuration = 0;
    m_nVolume = 1;
    m_eSeekType = Ze.Absolute;
    constructor(e) {
      (a(this), (this.m_bAutoPlay = !!e));
    }
    IsPaused() {
      return this.m_bPaused;
    }
    IsAtEnd() {
      return this.m_bAtEnd;
    }
    BSeekReadyToPlay() {
      return this.m_bSeekReadyToPlay;
    }
    GetMediaTypeError() {
      return this.m_strMediaTypeError;
    }
    GetPlaybackError() {
      return this.m_ePlayerError;
    }
    GetUserInputNeeded() {
      return this.m_bUserInputNeeded;
    }
    GetPlaybackTime() {
      return this.m_eSeekType === Ze.Absolute
        ? this.m_nPlaybackTime
        : this.m_nPlaybackTime - this.m_nVideoStartTime;
    }
    GetTimelineDuration() {
      return this.m_eSeekType === Ze.Absolute
        ? this.m_nVideoDuration
        : this.m_nVideoDuration - this.m_nVideoStartTime;
    }
    GetVolume() {
      return this.m_nVolume;
    }
    GetMuted() {
      return this.m_bMuted;
    }
    GetMPDURL() {
      return this.m_player?.GetMPDURL();
    }
    GetVideoElementCurrentTime() {
      return this.m_elVideo?.currentTime;
    }
    BVideoElementPlaying() {
      return this.m_bVideoElementPlaying;
    }
    BVideoElementWaiting() {
      return this.m_bIsWaiting;
    }
    GetVideoHeight() {
      return this.m_elVideo?.clientHeight || 0;
    }
    GetVideoWidth() {
      return this.m_elVideo?.clientWidth || 0;
    }
    GetLoadedMetadata() {
      return this.m_bLoadedMetadata;
    }
    Start(e, t, n, r = Ze.Absolute) {
      (this.Stop(),
        (this.m_bAtEnd = !1),
        (this.m_elVideo = e),
        this.m_listeners.AddEventListener(
          this.m_elVideo,
          `valve-userpausechange`,
          this.OnUserPauseChange,
        ),
        this.m_listeners.AddEventListener(
          this.m_elVideo,
          `playing`,
          this.OnVideoPlaying,
        ),
        this.m_listeners.AddEventListener(
          this.m_elVideo,
          `pause`,
          this.OnVideoPause,
        ),
        this.m_listeners.AddEventListener(
          this.m_elVideo,
          `timeupdate`,
          this.OnVideoTimeUpdate,
        ),
        this.m_listeners.AddEventListener(
          this.m_elVideo,
          `ended`,
          this.OnVideoEnd,
        ),
        this.m_listeners.AddEventListener(
          this.m_elVideo,
          `valve-ended`,
          this.OnVideoEnd,
        ),
        this.m_listeners.AddEventListener(
          this.m_elVideo,
          `valve-bufferupdate`,
          this.OnVideoTimeUpdate,
        ),
        this.m_listeners.AddEventListener(
          this.m_elVideo,
          `valve-downloadfailed`,
          this.OnDownloadFailed,
        ),
        this.m_listeners.AddEventListener(
          this.m_elVideo,
          `valve-playbackerror`,
          this.OnPlaybackError,
        ),
        this.m_listeners.AddEventListener(
          this.m_elVideo,
          `valve-userinputneeded`,
          this.OnUserInputNeeded,
        ),
        this.m_listeners.AddEventListener(
          this.m_elVideo,
          `waiting`,
          this.OnVideoWaiting,
        ),
        this.m_listeners.AddEventListener(
          this.m_elVideo,
          `volumechange`,
          this.OnVolumeChange,
        ),
        this.m_listeners.AddEventListener(
          this.m_elVideo,
          `canplay`,
          this.OnCanPlay,
        ),
        this.m_listeners.AddEventListener(
          this.m_elVideo,
          `seeking`,
          this.OnSeeking,
        ),
        this.m_listeners.AddEventListener(
          this.m_elVideo,
          `loadedmetadata`,
          this.OnLoadedMetadata,
        ),
        (this.m_player = new At(this.m_elVideo)),
        this.m_player.SetUserPlayChoice(this.m_bAutoPlay),
        this.m_player.PlayMPD(t),
        (this.m_bMuted = Cn(`muted`)),
        (this.m_nVolume = Cn(`volume`)),
        this.m_player.SetMuted(this.m_bMuted),
        this.m_player.SetVolume(this.m_nVolume),
        (this.m_bSeekReadyToPlay = !1),
        (this.m_eSeekType = r));
      let i = `seeking_${t}_${n.toFixed(3)}`;
      (L(`CGameRecordingVideo:: perf mark ${i}`),
        performance.mark(i),
        this.m_player.Seek(n, this.m_eSeekType),
        (this.m_bPaused = this.m_player.IsPaused()),
        (this.m_bInitailized = !0));
    }
    Stop() {
      (this.m_listeners.Unregister(),
        this.m_player && this.m_player.Close(),
        (this.m_elVideo = null),
        (this.m_player = null),
        (this.m_bInitailized = !1),
        (this.m_bPaused = !1),
        (this.m_bAtEnd = !1),
        (this.m_bSeekReadyToPlay = !1),
        (this.m_bVideoElementPlaying = !1),
        (this.m_ePlayerError = 0),
        (this.m_bUserInputNeeded = !1),
        (this.m_nPlaybackTime = 0),
        (this.m_nVideoStartTime = 0),
        (this.m_nVideoDuration = 0),
        (this.m_bLoadedMetadata = !1),
        (this.m_bIsWaiting = !0));
    }
    async UpdateMPD() {
      await this.m_player?.UpdateMPD();
    }
    IsInitialized() {
      return this.m_bInitailized;
    }
    OnCanPlay() {
      ((this.m_bSeekReadyToPlay = !0), (this.m_bAtEnd = !1));
    }
    OnUserPauseChange() {
      this.m_bPaused = this.m_player.IsPaused();
    }
    OnVideoPlaying() {
      ((this.m_bVideoElementPlaying = !0),
        (this.m_bIsWaiting = !1),
        this.SetPlaybackSpeed(this.m_nPlaybackSpeed),
        P(`video playing`));
    }
    OnVideoPause() {
      ((this.m_bVideoElementPlaying = !1), P(`video paused`));
    }
    OnVideoTimeUpdate() {
      ((this.m_nVideoStartTime = this.m_player.GetAvailableVideoStartTime()),
        (this.m_nVideoDuration = this.m_player.GetBufferedLiveEdgeTime()),
        (this.m_nPlaybackTime = this.m_player.GetCurrentPlayTime()));
    }
    OnVideoEnd() {
      ((this.m_bVideoElementPlaying = !1),
        (this.m_bAtEnd = !0),
        P(`video ended`));
    }
    OnSeeking() {
      (P(`video on seeking`),
        (this.m_bVideoElementPlaying = !1),
        (this.m_bIsWaiting = !0),
        (this.m_bAtEnd = !1));
    }
    OnLoadedMetadata() {
      this.m_bLoadedMetadata = !0;
    }
    async OnDownloadFailed(e) {
      (e.detail || ft.PlaybackError) == ft.UnsupportedMediaType
        ? (R(`media type error`), (this.m_ePlayerError = 3))
        : (R(`video download failed`, e.detail),
          this.m_nDownloadFailureCount < 2
            ? (await this.m_player?.UpdateMPD(), this.m_nDownloadFailureCount++)
            : (this.m_ePlayerError = 1));
    }
    OnPlaybackError() {
      ((this.m_bVideoElementPlaying = !1),
        R(`video playback error`),
        (this.m_ePlayerError = 2));
    }
    OnUserInputNeeded() {
      ((this.m_bUserInputNeeded = !0),
        !this.m_bMuted &&
          this.m_elVideo.autoplay &&
          (Jt(`Failed to autoplay video. Muting and trying again.`),
          this.SetMute(!0),
          this.Play()));
    }
    OnVolumeChange() {
      P(`volume change`);
    }
    OnVideoWaiting() {
      ((this.m_bIsWaiting = !0),
        (this.m_bVideoElementPlaying = !1),
        this.GetTimelineDuration() - this.GetPlaybackTime() < 1 &&
          (this.m_bAtEnd = !0));
    }
    UserInputReceived() {
      this.IsInitialized() &&
        ((this.m_bUserInputNeeded = !1), this.m_player.SeekAndPlay(0));
    }
    SetVolume(e) {
      ((this.m_nVolume = e),
        wn(`volume`, e),
        e > 0 ? this.SetMute(!1, !0) : this.SetMute(!0, !0),
        this.IsInitialized() && this.m_player.SetVolume(e));
    }
    SetMute(e, t) {
      (this.IsInitialized() && this.m_player.SetMuted(e),
        (this.m_bMuted = e),
        t && wn(`muted`, e));
    }
    TogglePlayPause() {
      this.IsInitialized() &&
        (this.m_player.IsPaused() ? this.Play() : this.Pause());
    }
    Play() {
      this.IsInitialized() && this.m_player.Play();
    }
    Pause() {
      this.IsInitialized() && (this.m_player.Pause(), (this.m_bIsWaiting = !1));
    }
    SetPlaybackSpeed(e) {
      ((this.m_nPlaybackSpeed = e),
        this.IsInitialized() && (this.m_elVideo.playbackRate = e));
    }
    GetPlaybackSpeed() {
      return this.m_nPlaybackSpeed;
    }
    Seek(e) {
      if (!this.IsInitialized()) return;
      let t = `seeking_${this.m_player.GetMPDURL()}_${e.toFixed(3)}`;
      ((this.m_bAtEnd = !1),
        (this.m_bSeekReadyToPlay = !1),
        performance.mark(t),
        L(`CGameRecordingVideo:: perf mark ${t}`),
        L(`CGameRecordingVideo::Seek to ${e}`),
        (this.m_nPlaybackTime = e),
        this.m_player.Seek(e, this.m_eSeekType));
    }
  };
(r([T], z.prototype, `m_bInitailized`, void 0),
  r([T], z.prototype, `m_bPaused`, void 0),
  r([T], z.prototype, `m_bAtEnd`, void 0),
  r([T], z.prototype, `m_strMediaTypeError`, void 0),
  r([T], z.prototype, `m_ePlayerError`, void 0),
  r([T], z.prototype, `m_bUserInputNeeded`, void 0),
  r([T], z.prototype, `m_bMuted`, void 0),
  r([T], z.prototype, `m_bSeekReadyToPlay`, void 0),
  r([T], z.prototype, `m_bVideoElementPlaying`, void 0),
  r([T], z.prototype, `m_nPlaybackSpeed`, void 0),
  r([T], z.prototype, `m_bIsWaiting`, void 0),
  r([T], z.prototype, `m_bLoadedMetadata`, void 0),
  r([T], z.prototype, `m_nPlaybackTime`, void 0),
  r([T], z.prototype, `m_nVideoStartTime`, void 0),
  r([T], z.prototype, `m_nVideoDuration`, void 0),
  r([T], z.prototype, `m_nVolume`, void 0),
  r([T], z.prototype, `m_eSeekType`, void 0),
  r([O], z.prototype, `Start`, null),
  r([O], z.prototype, `Stop`, null),
  r([i], z.prototype, `OnCanPlay`, null),
  r([i], z.prototype, `OnUserPauseChange`, null),
  r([i], z.prototype, `OnVideoPlaying`, null),
  r([i], z.prototype, `OnVideoPause`, null),
  r([i], z.prototype, `OnVideoTimeUpdate`, null),
  r([i], z.prototype, `OnVideoEnd`, null),
  r([i], z.prototype, `OnSeeking`, null),
  r([i], z.prototype, `OnLoadedMetadata`, null),
  r([i], z.prototype, `OnDownloadFailed`, null),
  r([i], z.prototype, `OnPlaybackError`, null),
  r([i], z.prototype, `OnUserInputNeeded`, null),
  r([i], z.prototype, `OnVolumeChange`, null),
  r([i], z.prototype, `OnVideoWaiting`, null),
  r([i], z.prototype, `UserInputReceived`, null));
function bn(e, t) {
  return y((n) => (t(n), () => e()), [t]);
}
var xn;
function Sn() {
  if (!xn) {
    let e = window.localStorage.getItem(`gameRecordingPlayer`) || `{}`,
      t;
    try {
      t = JSON.parse(e);
    } catch {
      t = {};
    }
    xn = { muted: t.muted || !1, volume: t.volume || 1 };
  }
  return xn;
}
function Cn(e) {
  return Sn()[e];
}
function wn(e, t) {
  let n = Sn();
  n[e] = t;
  let r = JSON.stringify(n);
  window.localStorage.setItem(`gameRecordingPlayer`, r);
}
var B = e(s(), 1),
  Tn = (function (e) {
    return (
      (e.NotRunning = `NotRunning`),
      (e.NotRecording = `NotRecording`),
      (e.ManualRecording = `ManualRecording`),
      (e.BackgroundRecording = `BackgroundRecording`),
      e
    );
  })({});
function En(e) {
  let { app: t } = Mt(e);
  if (!t) return `NotRecording`;
  switch (t.recording_type) {
    default:
    case 0:
    case 1:
      return `NotRecording`;
    case 2:
      return `ManualRecording`;
    case 3:
      return `BackgroundRecording`;
  }
}
var V = Kt(),
  Dn = (function (e) {
    return (
      (e.Overlay = `Overlay`),
      (e.Clips = `Clips`),
      (e.Background = `Background`),
      (e.CommunityClip = `Community`),
      (e.ChatClip = `Chat`),
      (e.Partner = `Partner`),
      e
    );
  })({}),
  On = 3 * tn,
  kn = 5 * tn,
  An = tn + 2e3,
  jn = 1e3,
  H = class {
    m_gameRecordingVideo = null;
    m_timelineLoader = null;
    m_fnUnregisterLoader = null;
    m_rgListeners = [];
    m_videoRef;
    m_bHidePlayer = !1;
    m_fnGetManifest;
    m_strRecordingID = null;
    m_nPendingSeekSec = -1;
    m_playbackDefinition = null;
    m_pendingStop = null;
    m_durationMS = I(null);
    m_lastRecordingGlobalMS = I(null);
    m_bWasLiveEdge = !1;
    m_nGlobalTimelinePlaybackMS = null;
    m_nGlobalTimelinePlaybackSec = null;
    m_fnUnregisterAutorun = [];
    m_eGameRecordingMode;
    m_rgSeekPerf = [];
    m_eRecordingState = Tn.NotRecording;
    m_eRecordingSetting = `Never`;
    m_bGamepadMode = !1;
    m_bControlsVisible = !0;
    m_fnRenderGlyph = void 0;
    m_previousHighlightEntry = null;
    m_nextHighlightEntry = null;
    m_displayHighlightEntry = null;
    m_nRelativeTimeForDisplay = void 0;
    m_rgClipOffsets = [];
    m_phasePreview = void 0;
    constructor(e, t, n, r, i, o, s, l) {
      (a(this),
        (this.m_fnGetManifest = t),
        (this.m_gameRecordingVideo = new z(!0)),
        (this.m_eGameRecordingMode = n),
        (this.m_bGamepadMode = i),
        (this.m_playbackDefinition = s),
        r != null && (this.m_bControlsVisible = r),
        n === `Overlay` && (this.m_bHidePlayer = !0),
        l && this.SetClipOffsets(l),
        (this.m_fnRenderGlyph = o),
        this.m_fnUnregisterAutorun.push(
          c(
            () => ({
              bIsAtEnd: this.m_gameRecordingVideo.IsAtEnd(),
              bIsPaused: this.m_gameRecordingVideo.IsPaused(),
            }),
            (e) => {
              e.bIsAtEnd && !e.bIsPaused && this.PlayNextTimelineRecording();
            },
            { fireImmediately: !0 },
          ),
        ),
        this.m_fnUnregisterAutorun.push(
          c(
            () => this.m_gameRecordingVideo.GetPlaybackTime(),
            (e) => {
              if (
                this.m_pendingStop &&
                this.m_pendingStop.m_strRecordingID == this.m_strRecordingID &&
                this.m_pendingStop.m_nOffsetMS <= e * 1e3
              ) {
                if (this.m_playbackDefinition?.m_nLoopDurationMS) {
                  this.StartPlaybackForRange();
                  return;
                }
                (this.m_gameRecordingVideo.Pause(),
                  (this.m_pendingStop = null));
              }
            },
            { fireImmediately: !0 },
          ),
        ),
        this.m_fnUnregisterAutorun.push(
          c(
            () => ({
              playback: this.m_gameRecordingVideo.GetPlaybackTime(),
              bVideoPlaying: this.m_gameRecordingVideo.BVideoElementPlaying(),
            }),
            (e) => {
              if (e.bVideoPlaying) {
                let t =
                  this.m_timelineLoader.ConvertRecordingOffsetToGlobalOffset(
                    this.m_strRecordingID,
                    e.playback * 1e3,
                    0,
                  );
                if (t)
                  (this.UpdateGlobalPlayTime(t.nGlobalOffsetMS),
                    t.nGlobalOffsetMS > this.GetLiveEdgeMS().valMS &&
                      this.m_eGameRecordingMode === `Overlay` &&
                      this.m_gameRecordingVideo.GetPlaybackSpeed() > 1 &&
                      (console.log(
                        ` hitting live edge, slow down the playback `,
                      ),
                      this.m_gameRecordingVideo.SetPlaybackSpeed(1)));
                else {
                  let e = this.GetLiveEdgeMS();
                  isNaN(e.valMS) ||
                    (this.SetPlaytimeFromGlobalMS(e), this.FocusGlobalMS(e));
                }
              }
            },
            { fireImmediately: !0 },
          ),
        ),
        this.m_fnUnregisterAutorun.push(
          c(
            () => ({
              globalPlaybackMS: this.m_nGlobalTimelinePlaybackMS,
              bVideoPaused: this.m_gameRecordingVideo.IsPaused(),
              bHidePlayer: this.m_bHidePlayer,
            }),
            (e) => {
              this.m_timelineLoader?.BInitialized() &&
                (e.bHidePlayer
                  ? this.SetEntriesForLiveEdge()
                  : (!this.m_previousHighlightEntry ||
                      !this.m_nextHighlightEntry ||
                      (this.m_nextHighlightEntry?.globalMS &&
                        e.globalPlaybackMS >=
                          this.m_nextHighlightEntry.globalMS.valMS) ||
                      (this.m_previousHighlightEntry?.globalMS &&
                        e.globalPlaybackMS <=
                          this.m_previousHighlightEntry.globalMS.valMS) ||
                      (e.bVideoPaused &&
                        this.m_previousHighlightEntry?.globalMS &&
                        e.globalPlaybackMS >=
                          this.m_previousHighlightEntry.globalMS.valMS +
                            1e3)) &&
                    (this.CalculatePreviousHighlightEntry(
                      e.globalPlaybackMS,
                      e.bVideoPaused,
                    ),
                    this.CalculateNextHighlightEntry(
                      e.globalPlaybackMS,
                      e.bVideoPaused,
                    )));
            },
            { fireImmediately: !0 },
          ),
        ),
        this.m_fnUnregisterAutorun.push(
          c(
            () => this.m_gameRecordingVideo.BSeekReadyToPlay(),
            (e) => {
              if (e) {
                let e = `seeking_${this.GetManifestFromRecordingID(this.m_strRecordingID)}_${this.m_gameRecordingVideo.GetPlaybackTime().toFixed(3)}`;
                try {
                  let t = `measure_${this.m_strRecordingID}_${this.m_gameRecordingVideo.GetPlaybackTime().toFixed(3)}`,
                    n = performance.measure(t, e);
                  (L(
                    `CGameRecordingVideo:: perf measure ${e} duration ${n.duration}`,
                  ),
                    n && this.m_rgSeekPerf.push(n.duration));
                } catch (t) {
                  L(`CGameRecordingVideo:: cant measure ${e}, error: ${t}`);
                }
              }
            },
            { fireImmediately: !0 },
          ),
        ),
        this.SetLoader(e));
    }
    AddEventListener(e) {
      return (this.m_rgListeners.push(e), () => l(this.m_rgListeners, e));
    }
    FireEvent(e, ...t) {
      for (let n of this.m_rgListeners) {
        let r = n[e];
        r instanceof Function && r.apply(n, t);
      }
    }
    dispose() {
      (this.m_fnUnregisterAutorun.forEach((e) => e()),
        (this.m_fnUnregisterLoader &&= (this.m_fnUnregisterLoader(), null)));
    }
    SetVideoElement(e) {
      if (e) {
        if (this.m_videoRef === e) return;
        if (((this.m_videoRef = e), this.m_strRecordingID)) {
          let e = this.m_nPendingSeekSec > 0 ? this.m_nPendingSeekSec : 0;
          ((this.m_nPendingSeekSec = -1),
            this.ChangePlaybackRecording(this.m_strRecordingID, e));
        } else this.TryPlayInitialTimelineVideo();
      } else (this.m_gameRecordingVideo.Stop(), (this.m_videoRef = null));
    }
    OnInvalidateRecording(e, t) {
      let n = this.m_fnGetManifest(t);
      this.m_gameRecordingVideo.GetMPDURL() == n &&
        (L(`Recording invalidated for ${t}. Reloading MPD`),
        this.m_gameRecordingVideo.UpdateMPD());
    }
    OnLoaderInitialized() {
      ((this.m_durationMS = this.m_timelineLoader.GetGlobalTimelineEndMS()),
        (this.m_lastRecordingGlobalMS =
          this.m_timelineLoader.GetEndOfRecordingsMS()),
        (this.m_bWasLiveEdge = !0),
        this.TryPlayInitialTimelineVideo());
      let e = Re(this.m_timelineLoader.GetGameID());
      this.SetClipOffsets(e);
    }
    OnInvalidate(e) {
      if (
        ((this.m_durationMS = this.m_timelineLoader.GetGlobalTimelineEndMS()),
        (this.m_lastRecordingGlobalMS =
          this.m_timelineLoader.GetEndOfRecordingsMS()),
        this.m_bHidePlayer && this.m_timelineLoader.IsActiveTimeline(e))
      )
        this.SetEntriesForLiveEdge();
      else {
        if (this.m_previousHighlightEntry && this.m_nextHighlightEntry) {
          let t = this.m_timelineLoader.GetTimelineMetadataIndex(e),
            n = this.m_timelineLoader.GetTimelineMetadataIndex(
              this.m_previousHighlightEntry.timelineID,
            ),
            r = this.m_timelineLoader.GetTimelineMetadataIndex(
              this.m_nextHighlightEntry.timelineID,
            );
          if (t < n || t > r) return;
        }
        (this.CalculatePreviousHighlightEntry(
          this.m_nGlobalTimelinePlaybackMS,
          this.GetGameRecordingVideo().IsPaused(),
        ),
          this.CalculateNextHighlightEntry(
            this.m_nGlobalTimelinePlaybackMS,
            this.GetGameRecordingVideo().IsPaused(),
          ));
      }
    }
    OnTimelineLoaded(e) {
      (this.m_previousHighlightEntry &&
        this.m_previousHighlightEntry.timelineID === e &&
        this.CalculatePreviousHighlightEntry(
          this.m_nGlobalTimelinePlaybackMS,
          this.GetGameRecordingVideo().IsPaused(),
        ),
        this.m_nextHighlightEntry &&
          this.m_nextHighlightEntry.timelineID === e &&
          this.CalculateNextHighlightEntry(
            this.m_nGlobalTimelinePlaybackMS,
            this.GetGameRecordingVideo().IsPaused(),
          ));
    }
    SetEntriesForLiveEdge() {
      let e = this.GetLiveEdgeMS();
      (this.CalculatePreviousHighlightEntry(e.valMS, !0),
        (this.m_nextHighlightEntry = null));
    }
    CalculatePreviousHighlightEntry(e, t) {
      let n = t ? 1 : jn * this.m_gameRecordingVideo.GetPlaybackSpeed(),
        r = this.m_timelineLoader.GetClosestPreviousEntryInGlobalTimeline(
          e - n,
        );
      this.m_previousHighlightEntry =
        r.timelineState === `loaded` && !r.entry
          ? this.m_timelineLoader.GetClosestPreviousEntryInGlobalTimeline(e)
          : r;
    }
    CalculateNextHighlightEntry(e, t) {
      let n = this.m_timelineLoader.GetClosestNextEntryInGlobalTimeline(e);
      if (n.timelineState === `loaded` && !n.entry) {
        let n = t ? 1 : jn * this.m_gameRecordingVideo.GetPlaybackSpeed();
        this.m_nextHighlightEntry =
          this.m_timelineLoader.GetClosestNextEntryInGlobalTimeline(e - n);
      } else this.m_nextHighlightEntry = n;
    }
    GetPreviousHighlightEntry() {
      return this.m_previousHighlightEntry;
    }
    GetNextHighlightEntry() {
      return this.m_nextHighlightEntry;
    }
    GetDisplayHighlightEntry() {
      return this.m_displayHighlightEntry;
    }
    SetDisplayHighlightEntry(e, t) {
      this.m_displayHighlightEntry = { entry: e, duration: t };
    }
    GetPhasePreview() {
      return this.m_phasePreview;
    }
    SetPhasePreview(e) {
      this.m_phasePreview = e;
    }
    GetRelativeTimeForDisplay() {
      return this.m_nRelativeTimeForDisplay;
    }
    ClearRelativeTimeDisplay() {
      this.m_nRelativeTimeForDisplay = void 0;
    }
    GetClipOffsets() {
      return this.m_rgClipOffsets;
    }
    SetClipOffsets(e) {
      if (!this.m_timelineLoader?.BInitialized()) return;
      let t = [];
      (e &&
        e.length &&
        e.forEach((e) => {
          let n = this.m_timelineLoader.GetGlobalOffsetDataForTimeline(
            e.start_timeline_id,
            0,
          );
          if (!n) return;
          let r = n.nGlobalOffsetMS + parseInt(e.start_offset_ms);
          t.push({
            strClipID: e.clip_id,
            nGlobalOffsetMS: r,
            nDurationMS: parseInt(e.duration_ms),
          });
        }),
        (this.m_rgClipOffsets = t));
    }
    GetTotalMS() {
      return this.m_durationMS;
    }
    GetIsActiveTimeline(e) {
      return this.m_timelineLoader.IsActiveTimeline(e);
    }
    BIsVideoElementPaused() {
      return this.m_gameRecordingVideo.IsPaused();
    }
    BInitialized() {
      return this.m_timelineLoader.BInitialized();
    }
    GetHidePlayer() {
      return this.m_bHidePlayer;
    }
    SetHidePlayer(e) {
      (e && (this.m_strRecordingID = null), (this.m_bHidePlayer = e));
    }
    BPlayerInitialized() {
      return this.m_gameRecordingVideo.IsInitialized();
    }
    GetGameRecordingVideo() {
      return this.m_gameRecordingVideo;
    }
    GetGameID() {
      return this.m_timelineLoader.GetGameID();
    }
    GetClipID() {
      return this.m_timelineLoader.GetClipID();
    }
    GetRecordingState() {
      return this.m_eRecordingState;
    }
    SetRecordingState(e) {
      this.m_eRecordingState = e;
    }
    GetLoader() {
      return this.m_timelineLoader;
    }
    SetLoader(e) {
      this.m_timelineLoader != e &&
        (this.m_fnUnregisterLoader && this.m_fnUnregisterLoader(),
        (this.m_timelineLoader = e),
        (this.m_fnUnregisterLoader =
          this.m_timelineLoader.AddEventListener(this)),
        e.BInitialized() && this.OnLoaderInitialized());
    }
    SetGetManifest(e) {
      this.m_fnGetManifest = e;
    }
    GetRecordingID() {
      return this.m_strRecordingID;
    }
    GetRecordingSetting() {
      return this.m_eRecordingSetting;
    }
    SetRecordingSetting(e) {
      this.m_eRecordingSetting = e;
    }
    GetRecordingMode() {
      return this.m_eGameRecordingMode;
    }
    ShouldModeShowClipControls() {
      switch (this.m_eGameRecordingMode) {
        case `Overlay`:
        case `Clips`:
        case `Background`:
          return !0;
        default:
          return !1;
      }
    }
    CanModeAddMarker() {
      switch (this.m_eGameRecordingMode) {
        case `Overlay`:
        case `Clips`:
        case `Background`:
          return !0;
        default:
          return !1;
      }
    }
    GetPlaybackStats() {
      if (!this.m_rgSeekPerf.length) return null;
      let e = this.m_rgSeekPerf.length,
        t = this.m_rgSeekPerf.reduce((e, t) => e + t) / e;
      return {
        nMean: t,
        nStdDev: Math.sqrt(
          this.m_rgSeekPerf.map((e) => (e - t) ** 2).reduce((e, t) => e + t) /
            e,
        ),
        nMax: Math.max(...this.m_rgSeekPerf),
        nMin: Math.min(...this.m_rgSeekPerf),
        nLength: e,
        nLastVal: this.m_rgSeekPerf[e - 1],
      };
    }
    async StartPlaybackForRange() {
      let e =
        this.m_timelineLoader.GetGlobalOffsetDataForTimeline(
          this.m_playbackDefinition.m_strTimelineID,
          0,
        )?.nGlobalOffsetMS || 0;
      e += this.m_playbackDefinition.m_nTimelineStartMS;
      let t;
      if (
        ((t = this.m_playbackDefinition.m_strEntryID
          ? await this.m_timelineLoader.FindRecordingAndOffsetForEntry(
              this.m_playbackDefinition.m_strEntryID,
            )
          : this.m_timelineLoader.ConvertGlobaOffsetToRecordingAndRelativeOffset(
              e,
            )),
        t)
      ) {
        if (this.m_playbackDefinition.m_nLoopDurationMS) {
          let t = e + this.m_playbackDefinition.m_nLoopDurationMS,
            n =
              this.m_timelineLoader.ConvertGlobaOffsetToRecordingAndRelativeOffset(
                t,
              );
          this.m_pendingStop = {
            m_strRecordingID: n.strRecordingID,
            m_nOffsetMS: n.nRecordingOffsetMS,
          };
        }
        (this.UpdateGlobalPlayTime(e),
          this.ChangePlaybackRecording(
            t.strRecordingID,
            t.nRecordingOffsetMS / 1e3,
          ));
      }
    }
    TryPlayInitialTimelineVideo() {
      if (this.m_timelineLoader.BInitialized() && !this.m_bHidePlayer) {
        if (this.m_playbackDefinition) this.StartPlaybackForRange();
        else if (this.m_eGameRecordingMode === `Overlay`) {
          let e = this.GetLiveEdgeMS(),
            t = this.m_timelineLoader.GetFirstRecordingOfLastTimelineSession(),
            n = this.m_timelineLoader.ConvertRecordingOffsetToGlobalOffset(
              t,
              0,
              0,
            );
          n && e.valMS < n.nGlobalOffsetMS
            ? (this.UpdateGlobalPlayTime(n.nGlobalOffsetMS),
              this.ChangePlaybackRecording(t, 0))
            : isNaN(e.valMS) || this.SetPlaytimeFromGlobalMS(e, !1, !0);
        } else if (this.m_eGameRecordingMode === `Background`) {
          let e =
            this.m_timelineLoader.GetFirstRecordingOfLastTimelineSession();
          this.SetPlaytimeFromRecordingOffset(e, 0);
        } else {
          let e = this.m_timelineLoader.GetFirstRecording();
          this.SetPlaytimeFromRecordingOffset(e, 0);
        }
      }
    }
    GetTotalSeconds() {
      return Math.floor(
        this.m_timelineLoader.GetGlobalTimelineEndMS().valMS / 1e3,
      );
    }
    GetCurrentPlaybackGlobalMS(e = 0) {
      let t = Math.floor(this.m_gameRecordingVideo.GetPlaybackTime() * 1e3) + e;
      return this.m_timelineLoader.ConvertRecordingOffsetToGlobalOffset(
        this.m_strRecordingID,
        t,
        0,
      );
    }
    GetIsLiveEdge() {
      let e = this.GetGlobalMSPlaytime().valMS || 0;
      return this.m_eGameRecordingMode === `Overlay`
        ? this.m_lastRecordingGlobalMS
          ? this.m_bWasLiveEdge
          : !1
        : this.GetTotalMS().valMS - e < 1;
    }
    GetLiveEdgeBufferWindowStartMS() {
      if (
        this.m_eGameRecordingMode === `Overlay` &&
        this.m_lastRecordingGlobalMS
      ) {
        let e = Math.max(0, this.m_lastRecordingGlobalMS.valMS - On - 1e3);
        return I(e);
      }
      return this.GetTotalMS();
    }
    GetLiveEdgeMS() {
      if (
        this.m_eGameRecordingMode === `Overlay` &&
        this.m_lastRecordingGlobalMS
      ) {
        let e = Math.max(0, this.m_lastRecordingGlobalMS.valMS - An);
        return I(e);
      }
      return I(Math.max(0, this.GetTotalMS().valMS - 1));
    }
    GetTimelineAndOffsetRelativeToCurrentPlayback(e = 0) {
      return (
        this.GetCurrentPlaybackGlobalMS(e) ||
        (R(
          `failed to find offset for ${this.m_strRecordingID} at ${Math.floor(this.m_gameRecordingVideo.GetPlaybackTime() * 1e3)} MS`,
        ),
        null)
      );
    }
    SeekDeltaMS(e) {
      let t = this.GetGlobalMSPlaytime();
      if (!this.m_strRecordingID) {
        let n =
          e > 0
            ? this.GetClosestNextRecordingForGlobalMS(t)
            : this.GetClosestPreviousRecordingForGlobalMS(t);
        if (n) {
          let t = e > 0 ? e : Math.max(parseInt(n.duration_ms) + e, 0);
          this.SetPlaytimeFromRecordingOffset(n.recording_id, t, e < 0);
          return;
        }
      }
      let r =
          this.m_eGameRecordingMode === `Overlay`
            ? this.GetLiveEdgeMS().valMS
            : this.GetTotalMS().valMS,
        i = n(t.valMS + e, 0, r - 1e3);
      this.SetPlaytimeFromGlobalMS(I(i));
    }
    ConvertGlobaOffsetToRecordingAndRelativeOffset(e) {
      return this.m_timelineLoader.ConvertGlobaOffsetToRecordingAndRelativeOffset(
        e,
      );
    }
    PlayNextTimelineRecording(e) {
      if (this.m_playbackDefinition?.m_nLoopDurationMS) {
        this.StartPlaybackForRange();
        return;
      }
      let t;
      ((t = this.m_strRecordingID
        ? this.m_timelineLoader.GetNextRecording(this.m_strRecordingID)
        : this.m_timelineLoader.GetClosestNextRecordingInGlobalTimeline(
            I(this.m_nGlobalTimelinePlaybackMS),
          )?.recording_id),
        t
          ? this.SetPlaytimeFromRecordingOffset(t, 0)
          : (this.m_gameRecordingVideo.Pause(),
            e && this.TryPlayInitialTimelineVideo()));
    }
    GetClipsAtGlobalMS(e) {
      return (
        this.m_rgClipOffsets.filter(
          (t) =>
            t.nGlobalOffsetMS <= e.valMS &&
            t.nGlobalOffsetMS + t.nDurationMS >= e.valMS,
        ) || []
      );
    }
    GetClosestPreviousRecordingForGlobalMS(e) {
      return this.m_timelineLoader.GetClosestPreviousRecordingInGlobalTimeline(
        e,
      );
    }
    GetClosestNextRecordingForGlobalMS(e) {
      return this.m_timelineLoader.GetClosestNextRecordingInGlobalTimeline(e);
    }
    SetPlaytimeFromRecordingOffset(e, t, n, r) {
      let i = t;
      n &&
        (i = this.m_timelineLoader.ConvertRecordingTimeMStoPreTrimTimeMS(e, t));
      let a = this.m_timelineLoader.ConvertRecordingOffsetToGlobalOffset(
        e,
        i,
        0,
      );
      a &&
        (this.UpdateGlobalPlayTime(a.nGlobalOffsetMS),
        this.ChangePlaybackRecording(e, i / 1e3, r));
    }
    GetManifestFromRecordingID(e) {
      return this.m_fnGetManifest(e);
    }
    ChangePlaybackRecording(e, t = 0, n) {
      this.m_bHidePlayer = !1;
      let r = this.m_gameRecordingVideo.IsPaused();
      if (
        this.m_strRecordingID === e &&
        this.m_gameRecordingVideo.IsInitialized()
      ) {
        this.m_gameRecordingVideo.Seek(t);
        return;
      }
      if ((this.m_gameRecordingVideo.Stop(), (this.m_strRecordingID = e), !e))
        return;
      if (!this.m_videoRef) {
        this.m_nPendingSeekSec = t;
        return;
      }
      let i = this.GetManifestFromRecordingID(e),
        a = this.m_timelineLoader.BRecordingHasZeroOffset(e)
          ? Ze.Absolute
          : Ze.FromAvailableStart;
      (this.m_gameRecordingVideo.Start(this.m_videoRef, i, t, a),
        (n || r) && this.m_gameRecordingVideo.Pause());
    }
    StopPlayback() {
      this.m_gameRecordingVideo.Stop();
    }
    TogglePlayPause() {
      this.m_gameRecordingVideo.IsPaused() ||
      !this.m_gameRecordingVideo.IsInitialized()
        ? (this.m_nGlobalTimelinePlaybackMS >
            (this.m_lastRecordingGlobalMS?.valMS ?? 0) &&
            this.TryPlayInitialTimelineVideo(),
          this.m_gameRecordingVideo.GetTimelineDuration() -
            this.m_gameRecordingVideo.GetPlaybackTime() <
          0.05
            ? this.PlayNextTimelineRecording(!0)
            : this.m_gameRecordingVideo.Play())
        : this.m_gameRecordingVideo.Pause();
    }
    GetGlobalMSPlaytime() {
      return I(this.m_nGlobalTimelinePlaybackMS);
    }
    GetGlobalPlaytimeSec() {
      return this.m_nGlobalTimelinePlaybackSec;
    }
    UpdateGlobalPlayTime(e) {
      if (
        ((this.m_nGlobalTimelinePlaybackMS = e),
        (this.m_nGlobalTimelinePlaybackSec = Math.floor(e / 1e3)),
        this.m_lastRecordingGlobalMS &&
          this.m_lastRecordingGlobalMS.valMS !== null)
      ) {
        let e = this.m_bWasLiveEdge ? kn : On;
        this.m_bWasLiveEdge =
          this.m_lastRecordingGlobalMS.valMS -
            (this.GetGlobalMSPlaytime()?.valMS || 0) <
          e;
      }
    }
    HandleSeekToPreviousRecording(e, t, n) {
      let r = this.GetClosestPreviousRecordingForGlobalMS(e);
      if (r) {
        let e = parseInt(r.duration_ms),
          i = Math.max(e - 5e3, e * 0.75);
        (n || (this.m_nRelativeTimeForDisplay = i / 1e3),
          this.UpdateGlobalPlayTime(
            this.m_timelineLoader.ConvertRecordingOffsetToGlobalOffset(
              r.recording_id,
              i,
              0,
            ).nGlobalOffsetMS,
          ),
          this.ChangePlaybackRecording(r?.recording_id, i / 1e3, t));
      } else
        (n || (this.m_nRelativeTimeForDisplay = 0),
          this.UpdateGlobalPlayTime(0),
          this.ChangePlaybackRecording(this.m_strRecordingID, 0, t));
    }
    HandleSeekToNextRecording(e, t, n) {
      let r = this.GetClosestNextRecordingForGlobalMS(e);
      r
        ? (n || (this.m_nRelativeTimeForDisplay = 0),
          this.UpdateGlobalPlayTime(
            this.m_timelineLoader.ConvertRecordingOffsetToGlobalOffset(
              r.recording_id,
              0,
              0,
            ).nGlobalOffsetMS,
          ),
          this.ChangePlaybackRecording(r?.recording_id, 0, t))
        : (n || (this.m_nRelativeTimeForDisplay = this.GetTotalMS().valMS),
          this.ChangePlaybackRecording(
            this.m_strRecordingID,
            this.GetTotalMS().valMS / 1e3,
            t,
          ));
    }
    SetPlaytimeFromGlobalMS(e, t, n, r) {
      this.m_pendingStop = null;
      let i =
        this.m_timelineLoader.ConvertGlobaOffsetToRecordingAndRelativeOffset(
          e.valMS,
        );
      i
        ? (n || (this.m_nRelativeTimeForDisplay = e.valMS),
          this.UpdateGlobalPlayTime(e.valMS),
          this.ChangePlaybackRecording(
            i?.strRecordingID,
            i?.nRecordingOffsetMS / 1e3,
            t,
          ))
        : r
          ? this.ChangePlaybackRecording(
              i?.strRecordingID,
              i?.nRecordingOffsetMS / 1e3,
              t,
            )
          : e.valMS > this.m_nGlobalTimelinePlaybackMS
            ? this.HandleSeekToNextRecording(e, t, n)
            : this.HandleSeekToPreviousRecording(e, t, n);
    }
    ConvertGlobalOffsetToTimelineRelativeOffset(e) {
      return this.m_timelineLoader.GetTimelineOffsetFromGlobal(e, 0);
    }
    MakeRelativeToTimelineEndIfActive(e, t) {
      return this.m_timelineLoader.MakeRelativeToTimelineEndIfActive(e, t);
    }
    GetTimelineDuration(e) {
      if (!this.m_timelineLoader.BInitialized()) return null;
      let t = this.m_timelineLoader.GetTimelineMetadata(e);
      return t ? parseInt(t.metadata.duration_ms) : null;
    }
    GetTimelineFirstRecordingOffset(e) {
      if (!this.m_timelineLoader.BInitialized()) return null;
      let t = this.m_timelineLoader.GetTimelineMetadata(e);
      if (!t) return null;
      let n = t.metadata.recordings;
      return n.length ? parseInt(n[0].start_offset_ms) : null;
    }
    async AddUserMarkerAtGlobalMS(e, t, n) {
      let r = this.m_timelineLoader.GetTimelineOffsetFromGlobal(e.valMS, 0);
      if (r) {
        let e = this.m_timelineLoader.GetGameID(),
          { fnCreateUserTimelineMarkers: i } = xe(),
          a = this.m_timelineLoader.GetTimelineStartBeforeGlobalZeroMS(
            r.strTimelineID,
          );
        M.ReportTrackedAction(t);
        let o = `steam_marker`,
          s = await i(e, this.GetClipID(), {
            timeline_id: r.strTimelineID,
            entry_id: ``,
            time: `` + Math.floor(r.nTimelineOffsetMS.valMS + a),
            type: 5,
            marker_icon: o,
            marker_priority: 0,
          });
        s.eResult == 1 &&
          (this.m_timelineLoader.AddUserMarker(
            r.strTimelineID,
            Math.floor(r.nTimelineOffsetMS.valMS),
            o,
            s.entry_id,
          ),
          n && n(s.entry_id, r.strTimelineID));
      }
    }
    async RemoveUserMarker(e, t) {
      let { fnRemoveUserTimelineMarker: n } = xe();
      return (await n(
        this.m_timelineLoader.GetGameID(),
        this.GetClipID(),
        e,
        t,
      )) == 1
        ? (this.m_timelineLoader.RemoveUserMarker(e, t), !0)
        : (P(`Failed to delete user marker for timeline ${e} entry ${t}`), !1);
    }
    async UpdateUserMarker(e, t, n, r) {
      let { fnUpdateUserTimelineMarkers: i } = xe(),
        a = this.m_timelineLoader.GetGameID(),
        o = {
          timeline_id: e,
          entry_id: t.id,
          time: t.time,
          type: 5,
          marker_icon: t.icon,
          marker_priority: t.priority,
          range_title: n,
          marker_description: r,
        };
      if ((await i(a, this.GetClipID(), o)) == 1) {
        let i = {
          strIcon: t.icon,
          name: n,
          description: r,
          nTimelineOffsetMS: parseInt(t.time),
        };
        return (this.m_timelineLoader.UpdateUserMarker(e, t.id, i), !0);
      }
      return !1;
    }
    FocusGlobalMS(e) {
      this.FireEvent(`OnFocusGlobalMS`, e);
    }
    SetPlaybackStop(e) {
      let t = this.ConvertGlobaOffsetToRecordingAndRelativeOffset(e.valMS);
      t &&
        (this.m_pendingStop = {
          m_strRecordingID: t.strRecordingID,
          m_nOffsetMS: t.nRecordingOffsetMS,
        });
    }
    ClearPlaybackStop() {
      this.m_pendingStop = null;
    }
    GenerateClipNameFromTimeline(e, t, n, r) {
      return this.m_timelineLoader.GenerateClipNameFromTimeline(e, t, n, r);
    }
    GetRenderGlyph() {
      if (this.m_bGamepadMode) return this.m_fnRenderGlyph;
    }
    SetRenderGlyph(e) {
      this.m_fnRenderGlyph = e;
    }
    GetGamepadMode() {
      return this.m_bGamepadMode;
    }
    SetGamepadMode(e) {
      this.m_bGamepadMode = e;
    }
    GetControlsVisible() {
      return this.m_bControlsVisible;
    }
    SetControlsVisible(e) {
      e != null && (this.m_bControlsVisible = e);
    }
  };
(r([T], H.prototype, `m_bHidePlayer`, void 0),
  r([T], H.prototype, `m_strRecordingID`, void 0),
  r([T], H.prototype, `m_durationMS`, void 0),
  r([T], H.prototype, `m_lastRecordingGlobalMS`, void 0),
  r([T], H.prototype, `m_nGlobalTimelinePlaybackMS`, void 0),
  r([T], H.prototype, `m_nGlobalTimelinePlaybackSec`, void 0),
  r([T], H.prototype, `m_rgSeekPerf`, void 0),
  r([T], H.prototype, `m_eRecordingState`, void 0),
  r([T], H.prototype, `m_eRecordingSetting`, void 0),
  r([T], H.prototype, `m_bGamepadMode`, void 0),
  r([T], H.prototype, `m_bControlsVisible`, void 0),
  r([T], H.prototype, `m_fnRenderGlyph`, void 0),
  r([T], H.prototype, `m_previousHighlightEntry`, void 0),
  r([T], H.prototype, `m_nextHighlightEntry`, void 0),
  r([T], H.prototype, `m_displayHighlightEntry`, void 0),
  r([T], H.prototype, `m_nRelativeTimeForDisplay`, void 0),
  r([T.ref], H.prototype, `m_rgClipOffsets`, void 0),
  r([T.ref], H.prototype, `m_phasePreview`, void 0),
  r([i], H.prototype, `SetVideoElement`, null),
  r([i], H.prototype, `OnInvalidateRecording`, null),
  r([O], H.prototype, `OnLoaderInitialized`, null),
  r([i], H.prototype, `OnInvalidate`, null),
  r([i], H.prototype, `OnTimelineLoaded`, null),
  r([i], H.prototype, `GetLiveEdgeMS`, null),
  r([i], H.prototype, `StopPlayback`, null),
  r([i], H.prototype, `TogglePlayPause`, null),
  r([O], H.prototype, `UpdateGlobalPlayTime`, null));
var Mn = B.createContext({ timelinePlaybackCoordinator: null });
function Nn(e) {
  let {
      children: t,
      mode: n,
      fnGetManifest: r,
      loader: i,
      recordingState: a,
      controlsVisible: o,
      gamepadMode: s,
      renderGlyph: c,
      recordingSetting: l,
      playbackDefinition: u,
      clipSummaries: d,
    } = e,
    [f] = B.useState(() => new H(i, r, n, o, s, c, u, d));
  ((0, B.useEffect)(() => {
    f.SetLoader(i);
  }, [f, i]),
    (0, B.useEffect)(() => {
      f.SetRecordingState(a);
    }, [f, a]),
    (0, B.useEffect)(() => {
      f.SetRecordingSetting(l);
    }, [f, l]),
    (0, B.useEffect)(() => {
      f.SetGetManifest(r);
    }, [f, r]),
    (0, B.useEffect)(() => {
      f.SetControlsVisible(o);
    }, [f, o]),
    (0, B.useEffect)(() => {
      f.SetGamepadMode(s);
    }, [f, s]),
    (0, B.useEffect)(() => {
      f.SetRenderGlyph(c);
    }, [f, c]),
    (0, B.useEffect)(() => {
      f.SetClipOffsets(d);
    }, [f, d]),
    (0, B.useEffect)(() => () => f.dispose(), [f]));
  let p = B.useMemo(() => ({ timelinePlaybackCoordinator: f }), [f]);
  return (0, V.jsx)(Mn.Provider, { value: p, children: t });
}
function U() {
  return (0, B.useContext)(Mn).timelinePlaybackCoordinator;
}
function Pn() {
  let e = U();
  return [N(() => e?.GetPhasePreview() || null), (t) => e?.SetPhasePreview(t)];
}
var Fn = `-z6QUhW0BuI-`,
  In = `EQ4TcbQ23mE-`,
  Ln = `_1SMhCEq4AkI-`,
  Rn = `kkFDcE4F2W8-`,
  zn = `YscTTqT4K6I-`,
  Bn = `T4Y0jki8FF0-`;
function Vn(e) {
  let {
    entry: t,
    strMarkerIcon: n,
    onClick: r,
    onMouseEnter: i,
    onMouseLeave: a,
    onContextMenu: o,
    classNames: s,
    style: c,
    faded: l,
    bSelectedMarker: u,
  } = e;
  return (0, V.jsx)(`div`, {
    style: c ?? {},
    className: A(s, { [In]: !0, [Fn]: u, [Rn]: l }),
    onClick: (e) => {
      r && r(e);
    },
    onContextMenu: o,
    onMouseEnter: i,
    onMouseLeave: a,
    children: (0, V.jsx)(Hn, { entry: t, strMarkerIcon: n }),
  });
}
function Hn(e) {
  let { entry: t, strMarkerIcon: n } = e,
    r = U().GetGameID();
  return Yt(t)
    ? (0, V.jsx)(Un, { achievementEntry: t, strGameID: r })
    : Xt(t)
      ? (0, V.jsx)(Kn, {})
      : vn(n)
        ? (0, V.jsx)(Wn, { entry: t, strMarkerIcon: n })
        : (0, V.jsx)(qn, { strMarkerIcon: n, strGameID: r });
}
function Un(e) {
  let { achievementEntry: t, strGameID: n } = e,
    r = new _e(n),
    i = se(r.GetAppID(), t.achievement_name),
    a,
    o;
  if (i) ((a = `white`), (o = (0, V.jsx)(`img`, { src: i.iconURL })));
  else {
    let e = gn();
    ((a = un(e.color)), (o = e.func({})));
  }
  return (0, V.jsx)(`div`, { className: zn, style: { color: a }, children: o });
}
function Wn(e) {
  let { entry: t, strMarkerIcon: n } = e,
    r,
    i;
  F(t) ? ((r = hn()), (i = Ln)) : (r = mn(n));
  let a = un(r.color);
  return (0, V.jsx)(Yn, {
    color: a,
    children: (0, V.jsx)(`div`, { className: i, children: r.func({}) }),
  });
}
function Gn(e) {
  let { icon: t, className: n } = e;
  return mn(t).func({ className: n });
}
function Kn(e) {
  let t = mn(`steam_invalid`),
    n = un(t.color);
  return (0, V.jsx)(Yn, {
    color: n,
    children: (0, V.jsx)(`div`, { children: t.func({}) }),
  });
}
function qn(e) {
  let { strMarkerIcon: t, strGameID: n } = e;
  return (0, V.jsx)(Yn, { children: (0, V.jsx)(Jn, { icon: t, gameID: n }) });
}
function Jn(e) {
  let { icon: t, gameID: n, className: r } = e,
    i = new _e(n).GetAppID(),
    a = mt(i, t);
  if (vn(t)) return (0, V.jsx)(Gn, { ...e });
  if (a === null) return null;
  if (a === void 0) {
    let e = _n();
    return (0, V.jsx)(`div`, { className: r, children: e.func({}) });
  }
  if (`strImageURL` in a)
    return (0, V.jsx)(`img`, {
      src: a.strImageURL,
      alt: ``,
      className: A(r, Bn),
    });
  let o = ``;
  return (
    (o = typeof a == `string` ? a : new XMLSerializer().serializeToString(a)),
    (0, V.jsx)(`svg`, {
      xmlns: `http://www.w3.org/2000/svg`,
      viewBox: `0 0 36 36`,
      className: A(r, Bn),
      children: (0, V.jsx)(`g`, { dangerouslySetInnerHTML: { __html: o } }),
    })
  );
}
function Yn(e) {
  let { children: t, color: n } = e;
  return (0, V.jsx)(`div`, {
    className: void 0,
    children: (0, V.jsx)(`div`, {
      className: zn,
      style: n ? { color: n } : null,
      children: t,
    }),
  });
}
var Xn = `bDOiLLvSs2Y-`,
  Zn = `kcQuGr4J3rc-`,
  Qn = `j-2U-sbnQJU-`,
  $n = `_6l4s8j-Bcq8-`,
  er = `_8YeucRtc8oU-`,
  tr = `ZAjnqtDcso0-`,
  nr = `vhGz8D5Y1Bk-`,
  rr = `OMn6m4jRit8-`,
  ir = `H-FSa2NK0ko-`,
  ar = `EkzDm2rgmn4-`,
  or = `_7rO2L4URLVo-`,
  sr = `UMVMer37ORc-`,
  cr = `cyiE161LN-s-`,
  lr = `Vert6EPn2bo-`,
  ur = `-BKlW5DP2XE-`,
  dr = `wvlXf51vGb4-`,
  fr = `S7iF3xbHMfk-`,
  pr = `SPq-vUvAUJ0-`,
  mr = `p3cd5ToZ5HI-`,
  hr = { nBeforeMS: 0, nAfterMS: 12e3 },
  W = B.createContext({
    globalStartMS: void 0,
    globalEndMS: void 0,
    setRange: null,
    setStartMS: null,
    setEndMS: null,
    globalPreviewStartMS: void 0,
    globalPreviewEndMS: void 0,
    setPreviewRange: null,
    clearPreviewSelection: null,
    selectionZoomCount: 0,
    eInitMethod: void 0,
    startMetrics: void 0,
    endMetrics: void 0,
    zoomIntoSelection: null,
    zoomOutSelection: null,
  });
function gr() {
  let e = (0, B.useContext)(W);
  return { nGlobalStartMS: e.globalStartMS, nGlobalEndMS: e.globalEndMS };
}
function _r() {
  return (0, B.useContext)(W).globalStartMS;
}
function vr() {
  return (0, B.useContext)(W).globalEndMS;
}
function yr() {
  return (0, B.useContext)(W).setRange;
}
function br() {
  return (0, B.useContext)(W).setStartMS;
}
function xr() {
  return (0, B.useContext)(W).setEndMS;
}
function Sr() {
  let e = (0, B.useContext)(W);
  return {
    selectedMarker: e.selectedMarker,
    setSelectedMarker: e.setSelectedMarker,
  };
}
function Cr() {
  let e = (0, B.useContext)(W);
  return !isNaN(e.globalStartMS?.valMS) && !isNaN(e.globalEndMS?.valMS);
}
function wr() {
  return (0, B.useContext)(W).clearSelection;
}
function Tr() {
  let e = yr(),
    t = br(),
    n = xr(),
    r = gr(),
    i = Dr(),
    a = Er();
  return B.useCallback(
    (o, s, c, l) => {
      if (c === void 0 && l === void 0) return;
      let u = r.nGlobalStartMS !== void 0 || r.nGlobalEndMS !== void 0,
        d = c || r.nGlobalStartMS,
        f = l || r.nGlobalEndMS;
      d &&
        f &&
        f.valMS <= d.valMS &&
        (c === void 0 ? (d = void 0) : (f = void 0));
      let p = hr.nBeforeMS + hr.nAfterMS;
      (d === void 0 && (d = I(f.valMS - p)),
        f === void 0 && (f = I(d.valMS + p)));
      let m = d != r.nGlobalStartMS,
        h = f != r.nGlobalEndMS;
      (m && h ? e(s, d, f) : m ? t(s, d) : h && n(s, f),
        !u && m && h && i == 0 && a());
    },
    [r, e, t, n, i, a],
  );
}
function Er() {
  return (0, B.useContext)(W).zoomIntoSelection;
}
function Dr() {
  return (0, B.useContext)(W).selectionZoomCount;
}
function Or(e) {
  let t = (0, B.useContext)(W),
    n = t.selectionZoomCount,
    r = t.globalStartMS,
    i = t.globalEndMS,
    a = (0, B.useRef)(n),
    o = (0, B.useRef)(null);
  ((o.current = e),
    (0, B.useEffect)(() => {
      if (!o.current) return;
      let e = !isNaN(r?.valMS) && !isNaN(i?.valMS);
      (a.current == n && e) ||
        ((a.current = n), e && n ? o.current(r, i) : o.current(null, null));
    }, [n, r, i, a, o]));
}
var kr = 5e3,
  Ar = 3e5,
  jr = 1e3,
  Mr = 10,
  Nr = 10,
  G = (function (e) {
    return (
      (e.Playhead = `Playhead`),
      (e.RangeLeft = `RangeLeft`),
      (e.RangeRight = `RangeRight`),
      (e.Highlight = `Highlight`),
      e
    );
  })({}),
  Pr = class {
    m_fnUnregisterFromLoader;
    m_loader;
    m_maskBounds = [-1, -1];
    m_eventTarget;
    constructor(e, t) {
      (a(this), (this.m_loader = e), (this.m_eventTarget = t));
    }
    Init() {
      ((this.m_fnUnregisterFromLoader = this.m_loader.AddEventListener(this)),
        this.m_loader.BInitialized() && this.OnLoaderInitialized());
    }
    GetGameID() {
      return this.m_loader.GetGameID();
    }
    BInitialized() {
      return this.m_loader.BInitialized();
    }
    IsActiveRecording(e) {
      return this.m_loader.IsActiveRecording(e);
    }
    IsActiveTimeline(e) {
      return this.m_loader.IsActiveTimeline(e);
    }
    GetStateDescriptionAtGlobalMS(e) {
      return this.m_loader.GetStateDescriptionAtGlobalMS(I(e));
    }
    GetTimelineOffsetFromGlobal(e, t) {
      return this.m_loader.GetTimelineOffsetFromGlobal(e, t);
    }
    GetTimelineStartTime(e) {
      let t = this.m_loader.GetTimelineMetadata(e);
      return t?.metadata ? t.metadata.date_recorded : null;
    }
    BEmpty() {
      return !1;
    }
    GetTimelines() {
      return this.m_loader.GetTimelines();
    }
    GetGlobalTimelineEndMS() {
      return this.m_loader.GetGlobalTimelineEndMS();
    }
    GetTimelineDataOrStartLoad(e) {
      return this.m_loader.GetTimelineDataOrStartLoad(e);
    }
    GetTimelineStartBeforeGlobalZeroMS(e) {
      return this.m_loader.GetTimelineStartBeforeGlobalZeroMS(e);
    }
    MakeRelativeToTimelineEndIfActive(e, t) {
      return this.m_loader.MakeRelativeToTimelineEndIfActive(e, t);
    }
    FindRangeEventsAtGlobalMS(e) {
      return this.m_loader.FindRangeEventsAtGlobalMS(e);
    }
    Close() {
      ((this.m_fnUnregisterFromLoader &&=
        (this.m_fnUnregisterFromLoader(), void 0)),
        (this.m_loader = null));
    }
    OnLoaderInitialized() {
      this.m_eventTarget.OnLoaderInitialized &&
        this.m_eventTarget.OnLoaderInitialized();
    }
    OnInvalidate(e) {
      this.m_eventTarget.OnInvalidate && this.m_eventTarget.OnInvalidate(e);
    }
    OnTimelineLoaded(e) {
      this.m_eventTarget.OnTimelineLoaded &&
        this.m_eventTarget.OnTimelineLoaded(e);
    }
    OnInvalidateRecording(e, t) {
      this.m_eventTarget.OnInvalidateRecording &&
        this.m_eventTarget.OnInvalidateRecording(e, t);
    }
  },
  K = class {
    m_playbackCoordinator;
    m_fnUnregisterPlaybackCoordinator;
    m_refTimelineParentCtn;
    m_timelineMask;
    m_durationMS = 0;
    m_mapTimelineClips = T.map([], { deep: !1 });
    m_scrollLeftPX = 0;
    m_scrollWindowWidth = null;
    m_scrollWindowOffsetPX = null;
    m_bAutoScrollPaused = !1;
    m_autoScrollPauseTimeout = null;
    m_msVisible = 0;
    m_bCustomZoom = !1;
    m_bUserClipping = !1;
    m_prevLeftAndVisible = null;
    m_rgTimelineOffsets = [];
    m_mapTimelineEntries = T.map([], { deep: !1 });
    m_bInitialized = !1;
    m_eThumbnailComponent = null;
    m_nGlobalRelativeThumbnailPositionPX = void 0;
    m_thumbnailHighlightEntry = void 0;
    m_phaseToHighlight = void 0;
    constructor(e, t, n) {
      (a(this),
        (this.m_playbackCoordinator = t),
        (this.m_timelineMask = new Pr(e, this)),
        (this.m_fnUnregisterPlaybackCoordinator = t.AddEventListener(this)),
        this.UpdateClipSummaries(n),
        this.m_timelineMask.Init());
    }
    BInitialized() {
      return this.m_bInitialized;
    }
    OnLoaderInitialized() {
      ((this.m_durationMS = this.m_timelineMask.GetGlobalTimelineEndMS().valMS),
        this.OnInvalidate(),
        this.InitDefaultsIfReady());
    }
    InitDefaultsIfReady() {
      !this.m_bInitialized &&
        this.m_scrollWindowWidth &&
        this.m_timelineMask.BInitialized() &&
        ((this.m_bInitialized = !0),
        (this.m_msVisible = this.ComputeDefaultMSVisible()),
        this.ScrollToCenteredGlobalMS(
          this.m_playbackCoordinator.GetGlobalMSPlaytime().valMS,
        ));
    }
    OnTimelineLoaded(e) {
      (L(`OnTimelineLoaded`, e),
        this.FindTimelineOffsets(e)
          ? this.ComputeEntriesForTimeline(e)
          : P(`Missing timeline offset metadata for`, e));
    }
    OnInvalidate(e) {
      L(`on invalidate`, e);
      let t = this.m_timelineMask.GetGlobalTimelineEndMS().valMS,
        r = t - this.m_durationMS,
        i = this.m_durationMS <= 0,
        a;
      this.m_durationMS = t;
      let o = this.IsTempZoom() || this.m_bCustomZoom || this.m_bUserClipping;
      if (r > 0 && i) this.m_msVisible = this.ComputeDefaultMSVisible();
      else if (r > 0 && !this.m_bAutoScrollPaused && !o)
        this.m_msVisible = this.ComputeDefaultMSVisible();
      else if (r < 0 && this.m_msVisible > t)
        ((this.m_msVisible = this.ComputeDefaultMSVisible()),
          this.ScrollToOffset(0));
      else if (r < 0) {
        let e = this.FindClosestTimelineStartForOffsetPX(this.m_scrollLeftPX);
        if (e) {
          let t = this.ConvertGlobalMSToGlobalPXOffset(e.globalOffsetMS),
            n = this.ConvertDeltaPXToDurationMS(this.m_scrollLeftPX - t);
          a = { strTimelineID: e.timelineID, nTimelineOffsetMS: n };
        }
      }
      let s = this.m_timelineMask.GetTimelines(),
        c = 0;
      if (this.BInitialized() && e) {
        let t = s.findIndex((t) => t.metadata.timeline_id === e);
        t >= 0 && (c = t);
      }
      if (
        ((this.m_rgTimelineOffsets = s.map((e, t) =>
          t >= c ? this.ComputeTimelineOffset(e) : this.m_rgTimelineOffsets[t],
        )),
        a)
      ) {
        let e = this.FindTimelineOffsets(a.strTimelineID);
        if (e) {
          let t = e.globalOffsetMS + a.nTimelineOffsetMS,
            r = n(
              this.ConvertGlobalMSToGlobalPXOffset(t),
              0,
              this.GetMaxScrollLeftPX(),
            );
          this.ScrollToOffset(r);
        }
      }
      s.forEach((e, t) => {
        t >= c && this.ComputeEntriesForTimeline(e.metadata.timeline_id);
      });
    }
    OnFocusGlobalMS(e) {
      this.ScrollToCenteredGlobalMS(e.valMS);
    }
    GetGameID() {
      return this.m_timelineMask.GetGameID();
    }
    SetTimelineParentCtnRef(e) {
      this.m_refTimelineParentCtn = e;
    }
    GetTimelineParentCtnRef() {
      return this.m_refTimelineParentCtn;
    }
    SetThumbnailComponent(e) {
      ((this.m_eThumbnailComponent = e),
        e || (this.m_nGlobalRelativeThumbnailPositionPX = void 0),
        e !== `Highlight` && (this.m_thumbnailHighlightEntry = null));
    }
    GetThumbnailComponent() {
      return this.m_eThumbnailComponent;
    }
    SetThumbnailPosition(e) {
      this.m_nGlobalRelativeThumbnailPositionPX = e;
    }
    GetThumbnailPosition() {
      return this.m_nGlobalRelativeThumbnailPositionPX;
    }
    SetThumbnailEntry(e) {
      this.m_thumbnailHighlightEntry = e;
    }
    GetThumbnailEntry() {
      return this.m_eThumbnailComponent === `Highlight`
        ? this.m_thumbnailHighlightEntry
        : null;
    }
    Close() {
      (this.m_timelineMask.Close(),
        (this.m_timelineMask = null),
        this.m_fnUnregisterPlaybackCoordinator &&
          this.m_fnUnregisterPlaybackCoordinator(),
        (this.m_fnUnregisterPlaybackCoordinator = null),
        (this.m_bInitialized = !1),
        this.m_autoScrollPauseTimeout && this.ClearAutoScrollPauseTimeout());
    }
    ComputeDefaultMSVisible() {
      let e = this.GetTimelineMarginWidth() * 2,
        t = Nr * (this.m_rgTimelineOffsets.length - 1),
        n = Math.max(1, this.m_scrollWindowWidth - t - e),
        r = Math.ceil(
          ((e + t) * this.m_durationMS) / (this.m_scrollWindowWidth - (e + t)),
        ),
        i = jr * n;
      return Math.min(this.m_durationMS + r, i);
    }
    ZoomIn(e, t) {
      let n = 1e3;
      if (this.m_msVisible <= n) return;
      let r = this.m_msVisible - this.m_msVisible / 1.1 ** e,
        i = r * t,
        a = this.ConvertPXOffsetToGlobalMS(this.m_scrollLeftPX),
        o = Math.max(this.m_msVisible - r, n);
      ((this.m_msVisible = o),
        (this.m_bCustomZoom = !0),
        this.ScrollToOffset(this.ConvertGlobalMSToGlobalPXOffset(a + i)));
    }
    ZoomOut(e, t) {
      let n =
        this.m_durationMS +
        this.ConvertDeltaPXToDurationMS(
          Nr * (this.m_rgTimelineOffsets.length - 1) +
            this.GetTimelineMarginWidth() * 2,
        );
      if (this.m_msVisible >= n) return;
      let r = this.m_msVisible * 1.1 ** e - this.m_msVisible,
        i = r * t,
        a = this.ConvertPXOffsetToGlobalMS(this.m_scrollLeftPX),
        o = Math.min(this.m_msVisible + r, n);
      ((this.m_msVisible = o),
        (this.m_bCustomZoom = !0),
        this.ScrollToOffset(this.ConvertGlobalMSToGlobalPXOffset(a - i)));
    }
    IsTempZoom() {
      return !!this.m_prevLeftAndVisible;
    }
    SetTempZoomScale(e, t) {
      let n = Math.max(e, 0),
        r = Math.min(t, this.m_durationMS);
      ((this.m_prevLeftAndVisible = [this.m_scrollLeftPX, this.m_msVisible]),
        (this.m_msVisible = r - n));
      let i = this.ConvertGlobalMSToGlobalPXOffset(n);
      this.ScrollToOffset(i);
    }
    ClearTempZoomScale() {
      if (!this.m_prevLeftAndVisible) return;
      let [e, t] = this.m_prevLeftAndVisible;
      ((this.m_prevLeftAndVisible = null),
        this.ScrollToOffset(e),
        (this.m_msVisible = t));
    }
    SetUserIsClipping(e) {
      this.m_bUserClipping = e;
    }
    GetTimelineGapWidth() {
      return Nr;
    }
    GetTimelineMarginWidth() {
      return 12;
    }
    UpdateClipSummaries(e = []) {
      (this.m_mapTimelineClips.clear(),
        e.forEach((e) => {
          let t = e.start_timeline_id;
          this.m_mapTimelineClips.has(t) || this.m_mapTimelineClips.set(t, []);
          let n = {
            clipID: e.clip_id,
            msDuration: parseInt(e.duration_ms),
            msTimelineOffset: parseInt(e.start_offset_ms),
            timelineID: t,
          };
          this.m_mapTimelineClips.get(t).push(n);
        }));
    }
    BEmpty() {
      return this.m_timelineMask.BEmpty();
    }
    ComputeTimelineOffset(e) {
      let t = isNaN(parseInt(e.metadata.duration_ms))
          ? 0
          : parseInt(e.metadata.duration_ms),
        n = e.metadata.recordings.map((e) => {
          let n = parseInt(e.start_offset_ms),
            r = parseInt(e.duration_ms);
          return (
            isNaN(r) &&
              this.m_timelineMask.IsActiveRecording(e.recording_id) &&
              (r = t - n),
            {
              recordingID: e.recording_id,
              timelineOffsetMS: n,
              nDurationMS: r,
              bIsActive: this.m_timelineMask.IsActiveRecording(e.recording_id),
              recordingType: e.recording_type,
            }
          );
        }),
        r = (e.metadata.phases || []).map((e) => ({
          timelineOffsetMS: parseInt(e.background_timeline_offset),
          nDurationMS: parseInt(e.duration_ms),
          phase: e,
        }));
      return {
        timelineID: e.metadata.timeline_id,
        globalOffsetMS: e.nGlobalOffsetMS.valMS,
        nDurationMS: t,
        recordingOffsets: n,
        phaseOffsets: r,
      };
    }
    GetCurrentZoomScale() {
      return this.m_msVisible / (this.m_scrollWindowWidth || 1) || 1;
    }
    GetClipsForTimeline(e) {
      return this.m_mapTimelineClips.get(e) || [];
    }
    ComputeEntriesForTimeline(e) {
      let t = this.m_timelineMask.GetTimelineDataOrStartLoad(e);
      t &&
        t.m_strState == `loaded` &&
        this.m_mapTimelineEntries.set(e, {
          rgGameModes: t.m_rgGameModeChanges,
          rgHighlights: t.m_rgEntries,
        });
    }
    GetVisibleTimelineGameModes(e) {
      return this.m_mapTimelineEntries.get(e)?.rgGameModes;
    }
    GetVisibleTimelineHighlights(e) {
      return this.m_mapTimelineEntries.get(e)?.rgHighlights;
    }
    GetStateDescriptionAtGlobalMS(e) {
      return this.m_timelineMask.GetStateDescriptionAtGlobalMS(e);
    }
    FindRangeEventsAtGlobalMS(e) {
      return this.m_timelineMask.FindRangeEventsAtGlobalMS(e);
    }
    GetTimelineOffsetMS(e) {
      return this.m_timelineMask.GetTimelineStartBeforeGlobalZeroMS(e);
    }
    ScrollToCenteredGlobalMS(e) {
      let t = this.ConvertGlobalMSToGlobalPXOffset(e);
      this.ScrollToOffsetCentered(t);
    }
    ScrollToOffset(e) {
      this.m_scrollLeftPX = n(e, 0, this.GetMaxScrollLeftPX());
    }
    ScrollToOffsetCentered(e) {
      let t = Math.max(0, e - 0.5 * this.m_scrollWindowWidth);
      this.ScrollToOffset(t);
    }
    ScrollBy(e) {
      let t = this.m_scrollLeftPX + e;
      this.ScrollToOffset(t);
    }
    GetAutoScrollPaused() {
      return this.m_bAutoScrollPaused;
    }
    SetAutoScrollPaused(e) {
      (this.ClearAutoScrollPauseTimeout(), (this.m_bAutoScrollPaused = e));
    }
    GetAutoScrollPauseTimeout() {
      return this.m_autoScrollPauseTimeout;
    }
    ClearAutoScrollPauseTimeout() {
      (this.m_autoScrollPauseTimeout &&
        clearTimeout(this.m_autoScrollPauseTimeout),
        (this.m_autoScrollPauseTimeout = null));
    }
    SetAutoScrollPauseTimeout(e = kr) {
      (this.ClearAutoScrollPauseTimeout(),
        (this.m_autoScrollPauseTimeout = window.setTimeout(() => {
          this.SetAutoScrollPaused(!1);
        }, e)));
    }
    ScrollToEnd() {
      this.ScrollToOffset(this.GetMaxScrollLeftPX());
    }
    SetScrollWindowWidth(e) {
      ((this.m_scrollWindowWidth = e),
        this.m_timelineMask.BInitialized() &&
          (this.ScrollToOffset(this.m_scrollLeftPX),
          this.InitDefaultsIfReady()));
    }
    SetScrollWindowOffset(e) {
      this.m_scrollWindowOffsetPX = e;
    }
    GetScrollWindowOffset() {
      return this.m_scrollWindowOffsetPX;
    }
    GetScrollableWidthPX() {
      if (!this.m_rgTimelineOffsets?.length) return 0;
      let e = this.m_rgTimelineOffsets.length - 1,
        t = this.m_rgTimelineOffsets[e];
      return (
        e * Nr +
        this.ConvertDurationMSToDeltaPX(t.globalOffsetMS + t.nDurationMS)
      );
    }
    GetOverscanWidth() {
      return (this.GetScrollWindowWidth() * Mr) / 100;
    }
    GetScrollWindowWidth() {
      return this.m_scrollWindowWidth;
    }
    GetMaxScrollLeftPX() {
      return Math.max(
        0,
        this.GetScrollableWidthPX() -
          this.GetScrollWindowWidth() +
          2 * this.GetTimelineMarginWidth(),
      );
    }
    BReachedMaxScroll() {
      return (
        Math.ceil(this.m_scrollLeftPX) === Math.ceil(this.GetMaxScrollLeftPX())
      );
    }
    BReachedMinScroll() {
      return this.m_scrollLeftPX === 0;
    }
    GetVisualWindowStartPX() {
      return this.m_scrollLeftPX;
    }
    GetVisualWidth() {
      return Math.min(
        this.m_scrollWindowWidth,
        this.GetScrollableWidthPX() + 2 * this.GetTimelineMarginWidth(),
      );
    }
    GetVirtualWindowStartPX() {
      return Math.max(this.m_scrollLeftPX - this.GetOverscanWidth(), 0);
    }
    GetVirtualWindowWidthPX() {
      let e = n(this.m_scrollLeftPX, 0, this.GetOverscanWidth()),
        t = Math.min(
          this.GetScrollableWidthPX() -
            (this.m_scrollLeftPX + this.m_scrollWindowWidth),
          this.GetOverscanWidth(),
        );
      return e + this.m_scrollWindowWidth + t;
    }
    GetVirtualWindowEndPX() {
      return this.GetVirtualWindowStartPX() + this.GetVirtualWindowWidthPX();
    }
    GetVisibleTimelines() {
      let e =
          this.FindIndexOfClosestTimelineEndForOffsetPX(
            this.GetVirtualWindowStartPX(),
          ) + 1,
        t = this.FindIndexOfClosestTimelineStartForOffsetPX(
          this.GetVirtualWindowEndPX(),
        );
      return this.m_rgTimelineOffsets.slice(e, t + 1).map((e) => {
        let t = Math.max(
            e.globalOffsetMS,
            this.ConvertPXOffsetToGlobalMS(this.GetVirtualWindowStartPX()),
          ),
          n = Math.min(
            e.nDurationMS - (t - e.globalOffsetMS),
            this.ConvertDeltaPXToDurationMS(this.GetVirtualWindowWidthPX()),
          ),
          r = this.ConvertGlobalMSToGlobalPXOffset(t),
          i = this.ConvertDurationMSToDeltaPX(n),
          a = this.ConvertGlobalMSToGlobalPXOffset(e.globalOffsetMS),
          o = this.ConvertDurationMSToDeltaPX(e.nDurationMS);
        return {
          ...e,
          pxStart: a,
          pxDuration: o,
          msVisibleStart: t,
          msVisibleDuration: n,
          pxVisibleStart: r,
          pxVisibleDuration: i,
        };
      });
    }
    GetVisibleRecordings() {
      let e = [];
      return (
        this.GetVisibleTimelines().forEach((t) => {
          t.recordingOffsets.forEach((n) => {
            let r = t.pxStart + this.GetPXForDuration(n.timelineOffsetMS),
              i = r + this.GetPXForDuration(n.nDurationMS);
            i < this.GetVirtualWindowStartPX() ||
              r > this.GetVirtualWindowEndPX() ||
              e.push({
                recordingID: n.recordingID,
                nStartPX: r,
                nEndPX: i,
                bIsActive: n.bIsActive,
                recordingType: n.recordingType,
              });
          });
        }),
        e
      );
    }
    GetVisibleClips() {
      let e = [];
      return (
        this.GetVisibleTimelines().forEach((t) => {
          let n = this.ConvertGlobalMSToGlobalPXOffset(t.globalOffsetMS);
          this.GetClipsForTimeline(t.timelineID).forEach((r) => {
            let i = n + this.GetPXForDuration(r.msTimelineOffset),
              a = Math.min(
                this.GetVirtualWindowEndPX(),
                this.ConvertGlobalMSToGlobalPXOffset(
                  t.globalOffsetMS + r.msTimelineOffset + r.msDuration,
                ),
              );
            a < this.GetVirtualWindowStartPX() ||
              i > this.GetVirtualWindowEndPX() ||
              e.push({ clipID: r.clipID, pxClipStart: i, pxClipEnd: a });
          });
        }),
        e
      );
    }
    GetPXForDuration(e) {
      return e / this.GetCurrentZoomScale();
    }
    GetVisibleTimelinesInWindow() {
      let e =
          this.FindIndexOfClosestTimelineEndForOffsetPX(this.m_scrollLeftPX) +
          1,
        t = this.FindIndexOfClosestTimelineStartForOffsetPX(
          this.m_scrollLeftPX + this.m_scrollWindowWidth,
        );
      return this.m_rgTimelineOffsets.slice(e, t + 1);
    }
    GetVisibleWindowRelativeTimelines() {
      return this.GetVisibleTimelinesInWindow().map((e) => {
        let t = this.m_scrollLeftPX,
          n = this.GetVirtualWindowEndPX() - this.GetOverscanWidth(),
          r = this.ConvertGlobalMSToGlobalPXOffset(e.globalOffsetMS),
          i = r + this.ConvertDurationMSToDeltaPX(e.nDurationMS),
          a = Math.max(r, t),
          o = Math.min(i, n);
        return {
          timelineID: e.timelineID,
          nVisibleStartPX: a,
          nEndPX: o,
          nTimelineStartMS: this.ConvertPXToTimelineRelativeMS(t),
          nGlobalStartMS: this.ConvertPXOffsetToGlobalMS(t),
        };
      });
    }
    ConvertPXToTimelineRelativeMS(e, t = `start`) {
      let n = this.ConvertPXOffsetToGlobalMS(e),
        r = this.m_timelineMask.GetTimelineOffsetFromGlobal(n, 0);
      return t == `end-if-active` &&
        r.strTimelineID &&
        this.m_timelineMask.IsActiveTimeline(r.strTimelineID)
        ? this.m_timelineMask.MakeRelativeToTimelineEndIfActive(
            r.strTimelineID,
            r.nTimelineOffsetMS.valMS,
          )
        : r.nTimelineOffsetMS.valMS;
    }
    GetTimeRecorded(e) {
      return this.m_timelineMask.GetTimelineStartTime(e);
    }
    ConvertGlobalMSToClipOrNone(e) {
      if (!this.m_timelineMask) return null;
      let t = this.m_timelineMask.GetTimelineOffsetFromGlobal(e, 0);
      if (!t) return null;
      let { nTimelineOffsetMS: n, strTimelineID: r } = t;
      return r && this.m_mapTimelineClips.has(r)
        ? this.m_mapTimelineClips
            .get(r)
            .find(
              (e) =>
                e.msTimelineOffset <= n.valMS &&
                e.msTimelineOffset + e.msDuration >= n.valMS,
            )
        : null;
    }
    ConvertGlobalMSToScrollWindowPXOffset(e) {
      return this.ConvertGlobalMSToGlobalPXOffset(e) - this.m_scrollLeftPX;
    }
    ConvertGlobalMSToGlobalPXOffset(e, t = -1) {
      t < 0 && (t = _(this.m_rgTimelineOffsets, (t) => e - t.globalOffsetMS));
      let n = t * Nr;
      return this.ConvertDurationMSToDeltaPX(e) + n;
    }
    ConvertPXOffsetToGlobalMS(e, t = !0) {
      if (this.BPositionInGap(e)) {
        if (!t) return null;
        let n = this.FindClosestTimelineEndForOffsetPX(e);
        return n ? n.globalOffsetMS + n.nDurationMS : 0;
      }
      let n = this.FindClosestTimelineStartForOffsetPX(e);
      if (!n) return null;
      let r = this.ConvertGlobalMSToGlobalPXOffset(n.globalOffsetMS),
        i = this.ConvertDeltaPXToDurationMS(e - r);
      return n.globalOffsetMS + i;
    }
    FindClosestTimelineEndForOffsetPX(e) {
      let t = this.FindIndexOfClosestTimelineEndForOffsetPX(e);
      return t < 0 ? null : this.m_rgTimelineOffsets[t];
    }
    FindClosestTimelineStartForOffsetPX(e) {
      let t = this.FindIndexOfClosestTimelineStartForOffsetPX(e);
      return t < 0 ? null : this.m_rgTimelineOffsets[t];
    }
    FindIndexOfClosestTimelineEndForOffsetPX(e) {
      return _(
        this.m_rgTimelineOffsets,
        (t) =>
          e -
          (this.ConvertGlobalMSToGlobalPXOffset(t.globalOffsetMS) +
            this.ConvertDurationMSToDeltaPX(t.nDurationMS)),
      );
    }
    FindIndexOfClosestTimelineStartForOffsetPX(e) {
      return _(
        this.m_rgTimelineOffsets,
        (t) => e - this.ConvertGlobalMSToGlobalPXOffset(t.globalOffsetMS),
      );
    }
    FindTimelineOffsets(e) {
      return this.m_rgTimelineOffsets.find((t) => t.timelineID === e);
    }
    BPositionInGap(e) {
      let t = this.FindIndexOfClosestTimelineEndForOffsetPX(e);
      if (t < 0) return !1;
      let n = t + 1;
      if (n >= this.m_rgTimelineOffsets.length) return !1;
      let r = this.m_rgTimelineOffsets[t],
        i = this.m_rgTimelineOffsets[n],
        a = this.ConvertGlobalMSToGlobalPXOffset(r.globalOffsetMS);
      return (
        e < this.ConvertGlobalMSToGlobalPXOffset(i.globalOffsetMS) && e !== a
      );
    }
    ConvertDurationMSToDeltaPX(e) {
      return e / this.GetCurrentZoomScale();
    }
    ConvertDeltaPXToDurationMS(e) {
      return e * this.GetCurrentZoomScale();
    }
    SetPhaseToHighlight(e) {
      this.m_phaseToHighlight = e;
    }
    GetPhaseToHighlight() {
      return this.m_phaseToHighlight;
    }
  };
(r([T], K.prototype, `m_durationMS`, void 0),
  r([T], K.prototype, `m_scrollLeftPX`, void 0),
  r([T], K.prototype, `m_scrollWindowWidth`, void 0),
  r([T], K.prototype, `m_scrollWindowOffsetPX`, void 0),
  r([T], K.prototype, `m_bAutoScrollPaused`, void 0),
  r([T], K.prototype, `m_autoScrollPauseTimeout`, void 0),
  r([T], K.prototype, `m_msVisible`, void 0),
  r([T.ref], K.prototype, `m_rgTimelineOffsets`, void 0),
  r([T], K.prototype, `m_bInitialized`, void 0),
  r([T], K.prototype, `m_eThumbnailComponent`, void 0),
  r([T], K.prototype, `m_nGlobalRelativeThumbnailPositionPX`, void 0),
  r([T], K.prototype, `m_thumbnailHighlightEntry`, void 0),
  r([T], K.prototype, `m_phaseToHighlight`, void 0),
  r([O], K.prototype, `OnLoaderInitialized`, null),
  r([O], K.prototype, `InitDefaultsIfReady`, null),
  r([O], K.prototype, `OnInvalidate`, null),
  r([O], K.prototype, `ZoomIn`, null),
  r([O], K.prototype, `ZoomOut`, null),
  r([O], K.prototype, `SetTempZoomScale`, null),
  r([O], K.prototype, `ClearTempZoomScale`, null),
  r([O], K.prototype, `UpdateClipSummaries`, null),
  r([i], K.prototype, `BReachedMaxScroll`, null),
  r([i], K.prototype, `BReachedMinScroll`, null));
var Fr = B.createContext(null);
function Ir(e) {
  let {
      loader: t,
      playbackCoordinator: n,
      children: r,
      clipSummaries: i,
      refTimelineParentCtn: a,
    } = e,
    [o, s] = (0, B.useState)(null);
  return (
    (0, B.useEffect)(() => {
      if (!t) return;
      let e = new K(t, n, i);
      return (s(e), () => e.Close());
    }, [t]),
    (0, B.useEffect)(() => {
      o && o.UpdateClipSummaries(i);
    }, [o, i]),
    (0, B.useEffect)(() => {
      o && a && o.SetTimelineParentCtnRef(a.current);
    }, [o, a]),
    Rr(o),
    Lr(o),
    o ? (0, V.jsx)(Fr.Provider, { value: o, children: r }) : null
  );
}
function Lr(e) {
  Or(
    B.useCallback(
      (t, n) => {
        if (!e) return;
        if (!t || !n) {
          e.ClearTempZoomScale();
          return;
        }
        let r = Math.floor((n.valMS - t.valMS) * 0.1),
          i = n.valMS - t.valMS;
        i < Ar * 0.9 && (r = Math.floor((Ar - i) / 2));
        let a = t.valMS - r,
          o = n.valMS + r;
        e.SetTempZoomScale(a, o);
      },
      [e],
    ),
  );
}
function Rr(e) {
  let t = Cr();
  (0, B.useEffect)(() => {
    e && e.SetUserIsClipping(t);
  }, [e, t]);
}
function q() {
  return (0, B.useContext)(Fr);
}
var zr = `BAvp4rqoXrI-`,
  Br = `MvaB420caso-`,
  Vr = `KHooprC7Eh8-`,
  Hr = `S49EhbfI3MU-`,
  Ur = `_5URRAlchke4-`,
  Wr = 20,
  Gr = [1e3, 5e3, 3e4, 6e4, 15e4, 3e5, 9e5, 18e5],
  Kr = B.memo(function (e) {
    let t = q(),
      n = N(() => t.GetVisibleTimelines());
    return (0, V.jsx)(V.Fragment, {
      children: n.map((e) =>
        (0, V.jsx)(
          qr,
          {
            msVisibleStart: e.msVisibleStart,
            pxVisibleDuration: e.pxVisibleDuration,
            pxVisibleStart: e.pxVisibleStart,
            msTimelineStart: e.globalOffsetMS,
          },
          e.timelineID,
        ),
      ),
    });
  }),
  qr = B.memo(function (e) {
    let {
        msVisibleStart: t,
        msTimelineStart: n,
        pxVisibleDuration: r,
        pxVisibleStart: i,
      } = e,
      { msTickSpacing: a, pxTickSpacing: o } = Yr(),
      s = q(),
      c = Math.ceil((t - n) / a),
      l = n + c * a,
      u = s.ConvertGlobalMSToGlobalPXOffset(l),
      d = (0, B.useMemo)(() => {
        let e = Math.ceil(r / o),
          t = [];
        for (let n = 0; n < e; n++) {
          let e = l + a * n,
            r = u + n * o,
            i = `${e}`;
          t.push({ key: i, offsetPX: r, iTimelineRelativeTick: c + n });
        }
        return t;
      }, [r, o, l, a, u, c]);
    return d
      ? (0, V.jsxs)(V.Fragment, {
          children: [
            (0, V.jsx)(`div`, {
              className: zr,
              style: { transform: `translateX(${i}px)`, width: r },
            }),
            d.map((e) =>
              (0, V.jsx)(
                Jr,
                {
                  timelineRelativeIndex: e.iTimelineRelativeTick,
                  globalOffsetPX: e.offsetPX,
                },
                e.key,
              ),
            ),
          ],
        })
      : null;
  });
function Jr(e) {
  let { globalOffsetPX: t, timelineRelativeIndex: n } = e,
    r = n % Wr === 0 ? Hr : Ur;
  return (0, V.jsx)(`div`, {
    className: Br,
    style: { transform: `translateX(${t}px)` },
    children: (0, V.jsx)(`div`, { className: A(Vr, r) }),
  });
}
function Yr() {
  let e = q(),
    t = N(() => e.GetCurrentZoomScale()),
    n = (e) => Math.abs(300 - e / t),
    r = Gr.reduce((e, t) => (n(e) - n(t) < 0 ? e : t)) / Wr;
  return { msTickSpacing: r, pxTickSpacing: r / t };
}
var Xr = `pOdfi3iG-Qk-`,
  Zr = `RgeHxBkcuYI-`,
  Qr = `bEIIxIyUIRw-`,
  $r = `vfkh8xz76sA-`,
  ei = `Z4wMZP9AtrA-`;
function ti(e, t) {
  return !(e.nStart >= t.nEnd || e.nEnd <= t.nStart);
}
var ni = class {
    m_reservations = [];
    m_nIconWidth;
    constructor(e) {
      this.m_nIconWidth = e;
    }
    BAllowIcon(e) {
      let t = {
          nStart: e - this.m_nIconWidth / 2,
          nEnd: e + this.m_nIconWidth / 2,
        },
        n = 0;
      for (; n < this.m_reservations.length; n++) {
        let e = this.m_reservations[n];
        if (e.nStart >= t.nEnd) break;
        if (ti(t, e)) return !1;
      }
      return (this.m_reservations.splice(n, 0, t), !0);
    }
  },
  ri = (0, B.createContext)({});
function J() {
  return (0, B.useContext)(ri);
}
var ii = `DzuECh3SiO8-`,
  ai = `OzJbKH40jVQ-`,
  oi = `CcS1u3HYQgY-`,
  si = `Q2--kfqg0oc-`,
  ci = `GBjFGdfE0Qc-`,
  li = `tg-75b6-Ee4-`,
  ui = `-BFT24TRL3c-`,
  di = `_2B3LwZM5S-w-`;
function fi(e) {
  let [t, n] = (0, B.useState)(() => !!e),
    [r, i] = (0, B.useState)(!1),
    [a, o] = (0, B.useState)(!1),
    [s, c] = (0, B.useState)(null),
    [l, u] = (0, B.useState)(null),
    [d, f] = (0, B.useState)(null),
    [p, m] = (0, B.useState)(null),
    [h, g] = (0, B.useState)(null);
  return {
    bLoading: t,
    bError: r,
    bSuccess: a,
    strError: s,
    strSuccess: l,
    elSuccess: p,
    elError: d,
    strThrobber: h,
    fnSetLoading: n,
    fnSetError: i,
    fnSetSuccess: o,
    fnSetStrError: c,
    fnSetStrSuccess: u,
    fnSetElSuccess: m,
    fnSetElError: f,
    fnSetThrobber: g,
  };
}
function pi(e) {
  let { strDialogTitle: t, state: n, closeModal: r, strThrobber: i } = e,
    {
      bLoading: a,
      bError: o,
      bSuccess: s,
      strError: c,
      strSuccess: l,
      elSuccess: u,
      elError: d,
      strThrobber: f,
    } = n;
  return o || c || d
    ? (0, V.jsxs)(Se, {
        strTitle: t,
        bAlertDialog: !0,
        closeModal: r,
        className: di,
        children: [
          !!c &&
            (0, V.jsx)(`div`, {
              className: `wizbFzhGtBc-`,
              children: c || C(`#Error_ErrorCommunicatingWithNetwork`),
            }),
          !!d && d,
        ],
      })
    : s || l || u
      ? (0, V.jsx)(Se, {
          strTitle: t,
          strDescription: l || C(`#EventDisplay_Share_Success`),
          bAlertDialog: !0,
          closeModal: r,
          className: di,
          children: (0, V.jsx)(V.Fragment, { children: !!u && u }),
        })
      : (0, V.jsx)(Se, {
          strTitle: t,
          className: di,
          bProgressDialog: !0,
          closeModal: () => {},
          children: (0, V.jsx)(Rt, {
            string: i || f || C(`#Loading`),
            size: `medium`,
            position: `center`,
          }),
        });
}
function mi(e) {
  let {
      closeModal: t,
      strTimelineID: n,
      entry: r,
      playbackCoordinator: i,
      fnClearSelection: a,
    } = e,
    [o, s] = B.useState(r.title || ``),
    [c, l] = B.useState(r.description || ``),
    u = fi();
  return u.bLoading
    ? (0, V.jsx)(pi, {
        state: u,
        strDialogTitle: C(`#Marker_Dialog`),
        closeModal: t,
      })
    : (0, V.jsxs)(Se, {
        strTitle: C(`#Marker_Dialog`),
        strMiddleButtonText: C(`#Marker_Action_Delete`),
        onCancel: t,
        onOK: async () => {
          (u.fnSetLoading(!0),
            (await i.UpdateUserMarker(n, r, o, c))
              ? t()
              : (u.fnSetError(!0), u.fnSetStrError(C(`#Marker_UpdateFailed`))));
        },
        children: [
          (0, V.jsx)(nt, {
            type: `text`,
            value: o,
            onChange: (e) => s(e.currentTarget.value),
            label: C(`#Marker_Title`),
          }),
          (0, V.jsx)(nt, {
            type: `text`,
            value: c,
            onChange: (e) => l(e.currentTarget.value),
            label: C(`#Marker_Description`),
          }),
        ],
      });
}
var Y = `YwXy-p3jOGA-`,
  X = `DYV4-rbHkCQ-`,
  hi = `NodVylkJJmk-`,
  gi = `NBLBqJkBBNA-`,
  _i = `muIMDgnfzVw-`,
  vi = class {
    m_bCreationWasTemporary;
    m_fnCreate;
    m_creationResult;
    m_bCleanedUp = !1;
    m_nClipLengthSeconds;
    m_strSuggestedClipName;
    m_strGameID;
    m_strSrcClipID;
    m_eInitMethod;
    m_startMetrics;
    m_endMetrics;
    constructor(e, t, n, r, i, a, o, s) {
      ((this.m_fnCreate = e),
        (this.m_nClipLengthSeconds = t),
        (this.m_strSuggestedClipName = n),
        (this.m_strGameID = r),
        (this.m_strSrcClipID = i),
        (this.m_eInitMethod = a),
        (this.m_startMetrics = o),
        (this.m_endMetrics = s));
    }
    Request() {
      return {
        create: this.create,
        cleanup: this.cleanup,
        bExistingClip: !1,
        nClipLengthSeconds: this.m_nClipLengthSeconds,
        strSuggestedClipName: this.m_strSuggestedClipName,
        gameID: new _e(this.m_strGameID),
        strSrcClipID: this.m_strSrcClipID,
        eInitMethod: this.m_eInitMethod,
        startMetrics: this.m_startMetrics,
        endMetrics: this.m_endMetrics,
      };
    }
    async create(e, t) {
      return (
        this.m_creationResult ||
          ((this.m_creationResult = await this.m_fnCreate(e, t)),
          (this.m_bCreationWasTemporary = e),
          Je(
            new _e(this.m_strGameID),
            this.m_eInitMethod,
            this.m_nClipLengthSeconds,
            this.m_startMetrics,
            this.m_endMetrics,
          )),
        Promise.resolve(this.m_creationResult)
      );
    }
    async cleanup() {
      if (this.m_bCleanedUp)
        throw Error(`cleanup called twice on clip creation`);
      if (
        ((this.m_bCleanedUp = !0),
        this.m_creationResult?.clipSummary && this.m_bCreationWasTemporary)
      ) {
        let { fnDeleteClip: e } = He();
        await e(this.m_creationResult.clipSummary.clip_id);
      }
    }
  };
(r([i], vi.prototype, `create`, null), r([i], vi.prototype, `cleanup`, null));
function yi(e, t, n, r, i, a, o, s, c, l, u) {
  return new vi(
    (s, c) => bi(e, t, n, r, i, a, o, s, c),
    s / 1e3,
    n,
    e,
    t,
    c,
    l,
    u,
  ).Request();
}
async function bi(e, t, n, r, i, a, o, s, c) {
  let { fnSaveClip: l } = me();
  P(`start ${r} @ ${i} upto ${a} @ ${o}`);
  try {
    let u = await l(
        e,
        t,
        n,
        { timeline_id: r, offset_ms: `` + i },
        { timeline_id: a, offset_ms: `` + o },
        s,
        c,
      ),
      { clipSummary: d, result: f } = u;
    return (
      P(d ? `Clip ${d.clip_id} created` : `Clip was not created: ${f}`), u
    );
  } catch (e) {
    R(e);
  }
  return { result: 2 };
}
function xi(e, t, n, r) {
  let i = n + 1,
    a = i + r - 2;
  return yi(
    e,
    void 0,
    void 0,
    t,
    i,
    t,
    a,
    a - i,
    7,
    { latestRangeMethod: 7, originalRangeMethod: 7, relativeMS: 0 },
    { latestRangeMethod: 7, originalRangeMethod: 7, relativeMS: 0 },
  ).create(!1);
}
var Si = `u-2dfrrZjSE-`,
  Ci = B.createContext({
    bInContainer: !1,
    bContainerFocus: !1,
    nMouseClientXPX: null,
    globalMouseXPX: null,
    scrollWindowMouseXPX: null,
    fnRegisterMouseEvent: null,
    bContextMenuOpen: !1,
    setContextMenuOpen: () => {},
  });
function wi(e) {
  let { children: t } = e,
    [r, i] = (0, B.useState)(!1),
    [a, o] = (0, B.useState)(!1),
    [s, c] = (0, B.useState)(!1),
    [l, u] = (0, B.useState)(),
    d = (0, B.useRef)(void 0),
    f = q(),
    p = N(() => f.GetScrollableWidthPX()),
    m = N(() => f.GetVisualWindowStartPX()),
    h = N(() => f.GetScrollWindowWidth()),
    g = N(() => f.GetScrollWindowOffset()),
    _ = N(() => f.GetTimelineMarginWidth()),
    v = B.useMemo(() => {
      if (d.current) {
        let e = m - g - _;
        return Qt(n(l + e, 0, p));
      }
      return Qt(0);
    }, [_, l, g, m, p]),
    y = B.useMemo(() => {
      if (d.current) {
        let e = d.current.getBoundingClientRect(),
          t = p > h ? g : e.x;
        return qt(n(l - t, 0, h));
      }
      return qt(0);
    }, [l, g, h, p]),
    b = (0, B.useCallback)(
      (e, t) => (
        d.current && d.current.addEventListener(e, t),
        () => d.current?.removeEventListener(e, t)
      ),
      [],
    ),
    x = (0, B.useCallback)(() => i(!0), []),
    S = (0, B.useCallback)(() => i(!1), []),
    ee = (0, B.useCallback)((e) => u(e.clientX), []),
    C = (0, B.useCallback)((e) => o(!0), []),
    w = (0, B.useCallback)((e) => o(!1), []);
  (0, B.useEffect)(() => {
    let e = st(d.current);
    return (
      e.addEventListener(`mousemove`, ee),
      () => e.removeEventListener(`mousemove`, ee)
    );
  }, [ee]);
  let T = (0, B.useMemo)(
    () => ({
      bContainerFocus: a,
      bInContainer: r,
      nMouseClientXPX: l,
      globalMouseXPX: v,
      scrollWindowMouseXPX: y,
      fnRegisterMouseEvent: b,
      bContextMenuOpen: s,
      setContextMenuOpen: c,
    }),
    [a, r, s, l, v, y, b],
  );
  return (0, V.jsx)(Ci.Provider, {
    value: T,
    children: (0, V.jsx)(`div`, {
      ref: d,
      onMouseOver: C,
      onFocus: C,
      onMouseOut: w,
      onBlur: w,
      onMouseEnter: x,
      onMouseLeave: S,
      className: Si,
      children: t,
    }),
  });
}
function Ti() {
  return (0, B.useContext)(Ci);
}
function Ei() {
  return Ti().globalMouseXPX;
}
function Di() {
  return Ti().scrollWindowMouseXPX;
}
function Oi() {
  return Ti().bInContainer;
}
function ki() {
  return Ti().bContainerFocus;
}
function Ai() {
  let e = Ti();
  return [e.bContextMenuOpen, e.setContextMenuOpen];
}
function ji(e, t) {
  let n = Ti().fnRegisterMouseEvent,
    r = (0, B.useRef)(void 0),
    i = (0, B.useCallback)(() => {
      r.current = n(e, t);
    }, [n, t, e]),
    a = (0, B.useCallback)(() => {
      r.current && r.current();
    }, []);
  (0, B.useEffect)(() => (i(), () => a()), [i, a]);
}
function Mi() {
  let e = q(),
    t = U(),
    n = Tr(),
    r = N(() => !t.ShouldModeShowClipControls()),
    i = xt(),
    { onMarkerCreated: a, onNavigateToClip: o } = J(),
    [s, c] = Ai();
  return B.useCallback(
    (s, l, u, d) =>
      r || i
        ? null
        : It(
            (0, V.jsx)(Ni, {
              isCurrentPlayback: u,
              nGlobalOffsetMS: l,
              playbackCoordinator: t,
              timelineView: e,
              fnSetSelectionClipRange: n,
              onMarkerCreated: a,
              onNavigateToClip: o,
              onContextMenuOpenChange: c,
            }),
            s,
            d,
          ),
    [r, i, t, e, n, a, o, c],
  );
}
function Ni(e) {
  let {
      playbackCoordinator: t,
      timelineView: n,
      nGlobalOffsetMS: r,
      fnSetSelectionClipRange: i,
      isCurrentPlayback: a,
      onMarkerCreated: o,
      onNavigateToClip: s,
      onContextMenuOpenChange: c,
    } = e,
    l = N(() => t.GetClipsAtGlobalMS(r)),
    u = Ii(n);
  (0, B.useEffect)(() => (c(!0), () => c(!1)), [c]);
  let d = (() => {
      let { strTimelineID: e, nTimelineOffsetMS: n } =
        t.ConvertGlobalOffsetToTimelineRelativeOffset(r.valMS);
      if (!e) return null;
      let i = t.GetLoader().GetTimelineData(e);
      if (!i) return null;
      let a = _(i.m_rgPhases, (e) => n.valMS - parseInt(e.time));
      if (a < 0) return null;
      let o = i.m_rgPhases[a];
      return n.valMS >= parseInt(o.time) &&
        n.valMS <= parseInt(o.time) + parseInt(o.duration)
        ? { strTimelineID: e, phase: o }
        : null;
    })(),
    f = (e) => {
      (t.AddUserMarkerAtGlobalMS(
        r,
        `/GameRecording/AddMarker/TimelineCtxMenu`,
        (t, n) => {
          o && o(t, n, e);
        },
      ),
        t.SetPlaytimeFromGlobalMS(r),
        t.FocusGlobalMS(r));
    },
    p = () => {
      (i(t, 4, r, void 0), t.SetPlaytimeFromGlobalMS(r), t.FocusGlobalMS(r));
    },
    m = () => {
      (i(t, 4, void 0, r), t.SetPlaytimeFromGlobalMS(r), t.FocusGlobalMS(r));
    },
    h = () => {
      l.length > 0 &&
        (M.ReportTrackedAction(
          `/GameRecording/Tooltip/ViewClip/TimelineCtxMenu`,
        ),
        s && s(l[0].strClipID));
    },
    g = () => {
      let { strTimelineID: e, nTimelineOffsetMS: n } =
        t.ConvertGlobalOffsetToTimelineRelativeOffset(r.valMS);
      (t.GetLoader().GetTimelineStartBeforeGlobalZeroMS(e),
        je(t.GetGameID(), e, n, t.GetClipID()));
    },
    v = () => {
      if (!d) return;
      let { phase: e, strTimelineID: n } = d;
      xi(t.GetGameID(), n, parseInt(e.time), parseInt(e.duration));
    },
    y = (e) => n.SetPhaseToHighlight(e);
  return (
    (0, B.useEffect)(() => () => n.SetPhaseToHighlight(null), [n]),
    (0, V.jsxs)(at, {
      refInstance: u,
      children: [
        (0, V.jsx)(j, {
          onSelected: f,
          className: Y,
          children: (0, V.jsxs)(`div`, {
            className: A(X, hi),
            children: [
              (0, V.jsx)(Te, {}),
              C(
                a
                  ? `#Playback_UserSelectionControls_AddUserMarker`
                  : `#TimelineDialog_AddMarker`,
              ),
            ],
          }),
        }),
        (0, V.jsx)(j, {
          onSelected: g,
          className: Y,
          children: (0, V.jsxs)(`div`, {
            className: A(X, gi),
            children: [
              (0, V.jsx)(it, {}),
              C(
                a
                  ? `#Playback_UserSelectionControls_TakeScreenshot`
                  : `#TimelineDialog_TakeScreenshot`,
              ),
            ],
          }),
        }),
        (0, V.jsx)(j, {
          onSelected: p,
          className: Y,
          children: (0, V.jsxs)(`div`, {
            className: A(X, _i),
            children: [
              (0, V.jsx)(Ge, { direction: `left` }),
              C(
                a
                  ? `#Playback_UserSelectionControls_SetClipStart`
                  : `#TimelineContext_SetClipStart`,
              ),
            ],
          }),
        }),
        (0, V.jsx)(j, {
          onSelected: m,
          className: Y,
          children: (0, V.jsxs)(`div`, {
            className: A(X, _i),
            children: [
              (0, V.jsx)(Ge, { direction: `right` }),
              C(
                a
                  ? `#Playback_UserSelectionControls_SetClipEnd`
                  : `#TimelineContext_SetClipEnd`,
              ),
            ],
          }),
        }),
        !!d &&
          (0, V.jsx)(j, {
            onSelected: v,
            className: `YwXy-p3jOGA-`,
            onMouseOver: () => y([d.strTimelineID, d.phase.time]),
            onMouseLeave: () => y(null),
            children: (0, V.jsxs)(`div`, {
              className: A(`DYV4-rbHkCQ-`, `cTZ4oCV0rfc-`),
              children: [(0, V.jsx)(Bt, {}), C(`#TimelineDialog_ClipPhase`)],
            }),
          }),
        l.length > 0 &&
          (0, V.jsx)(j, {
            onSelected: h,
            className: `YwXy-p3jOGA-`,
            children: (0, V.jsxs)(`div`, {
              className: A(`DYV4-rbHkCQ-`, `opmNw-e94ys-`),
              children: [(0, V.jsx)(zt, {}), C(`#TimelineDialog_ViewClip`)],
            }),
          }),
      ],
    })
  );
}
function Pi() {
  let e = U(),
    t = Tr(),
    n = N(() => !e.ShouldModeShowClipControls()),
    r = xt(),
    { onMarkerCreated: i } = J();
  return B.useCallback(
    (a, o) => {
      n ||
        r ||
        It(
          (0, V.jsx)(Fi, {
            onMarkerCreated: i,
            playbackCoordinator: e,
            fnSetSelectionClipRange: t,
          }),
          a,
          o,
        );
    },
    [n, r, i, e, t],
  );
}
function Fi(e) {
  let { playbackCoordinator: t, fnSetSelectionClipRange: n } = e,
    r = (0, B.useRef)(void 0),
    { onMarkerCreated: i } = J();
  return (0, V.jsxs)(at, {
    refInstance: r,
    children: [
      (0, V.jsx)(j, {
        onSelected: (e) => {
          let n = (t, n) => {
              i && i(t, n, e);
            },
            r = t.GetGlobalMSPlaytime();
          (t.AddUserMarkerAtGlobalMS(
            r,
            `/GameRecording/AddMarker/VideoCtxMenu`,
            n,
          ),
            t.SetPlaytimeFromGlobalMS(r),
            t.FocusGlobalMS(r));
        },
        className: Y,
        children: (0, V.jsxs)(`div`, {
          className: A(X, hi),
          children: [
            (0, V.jsx)(wt, {}),
            C(`#Playback_UserSelectionControls_AddUserMarker`),
          ],
        }),
      }),
      (0, V.jsx)(j, {
        onSelected: () => {
          let e = t.GetGlobalMSPlaytime(),
            { strTimelineID: n, nTimelineOffsetMS: r } =
              t.ConvertGlobalOffsetToTimelineRelativeOffset(e.valMS);
          (t.GetLoader().GetTimelineStartBeforeGlobalZeroMS(n),
            je(t.GetGameID(), n, r, t.GetClipID()));
        },
        className: Y,
        children: (0, V.jsxs)(`div`, {
          className: A(X, gi),
          children: [
            (0, V.jsx)(it, {}),
            C(`#Playback_UserSelectionControls_TakeScreenshot`),
          ],
        }),
      }),
      (0, V.jsx)(j, {
        onSelected: () => {
          let e = t.GetGlobalMSPlaytime();
          (n(t, 4, e, void 0),
            t.SetPlaytimeFromGlobalMS(e),
            t.FocusGlobalMS(e));
        },
        className: Y,
        children: (0, V.jsxs)(`div`, {
          className: A(X, _i),
          children: [
            (0, V.jsx)(Ge, { direction: `left` }),
            C(`#Playback_UserSelectionControls_SetClipStart`),
          ],
        }),
      }),
      (0, V.jsx)(j, {
        onSelected: () => {
          let e = t.GetGlobalMSPlaytime();
          (n(t, 4, void 0, e),
            t.SetPlaytimeFromGlobalMS(e),
            t.FocusGlobalMS(e));
        },
        className: Y,
        children: (0, V.jsxs)(`div`, {
          className: A(X, _i),
          children: [
            (0, V.jsx)(Ge, { direction: `right` }),
            C(`#Playback_UserSelectionControls_SetClipEnd`),
          ],
        }),
      }),
    ],
  });
}
function Ii(e) {
  let t = N(() => e.GetAutoScrollPauseTimeout()),
    n = N(() => e.GetVisualWindowStartPX()),
    r = (0, B.useRef)(void 0),
    i = (0, B.useRef)(void 0);
  return (
    (0, B.useEffect)(() => {
      r.current && i.current ? i.current.Hide() : (r.current = !0);
    }, [n]),
    (0, B.useEffect)(() => {
      e.SetAutoScrollPaused(!0);
    }, [e]),
    (0, B.useEffect)(() => {
      t && e.ClearAutoScrollPauseTimeout();
    }, [t, e]),
    i
  );
}
function Li() {
  let e = q(),
    t = U(),
    { setSelectedMarker: n } = Sr(),
    r = wr(),
    { onNavigateToClip: i, onNavigateToScreenshot: a } = J(),
    o = xt(),
    s = N(() => !t.ShouldModeShowClipControls());
  return B.useCallback(
    (c, l, u) => {
      s ||
        It(
          (0, V.jsx)(Ri, {
            markerInfo: l,
            playbackCoordinator: t,
            timelineView: e,
            setSelectedMarker: n,
            onNavigateToClip: i,
            onNavigateToScreenshot: a,
            bLowDiskSpace: o,
            clearRange: r,
          }),
          c,
          u,
        );
    },
    [s, o, t, e, n, i, a, r],
  );
}
function Ri(e) {
  let {
      playbackCoordinator: t,
      timelineView: n,
      markerInfo: r,
      setSelectedMarker: i,
      clearRange: a,
      bLowDiskSpace: o,
      onNavigateToClip: s,
      onNavigateToScreenshot: c,
    } = e,
    l = N(() => n.ConvertGlobalMSToClipOrNone(r.nGlobalMS.valMS)),
    u = N(() =>
      t.ConvertGlobaOffsetToRecordingAndRelativeOffset(r.nGlobalMS.valMS),
    ),
    d = Ii(n),
    f = (e) => {
      let n = zi,
        a = Bi;
      rn(r.entry) && ((n = 0), (a = parseInt(r.entry.duration)));
      let [o, s] = t
        .GetLoader()
        .CreateGlobalRangeForTimeline(r.strTimelineID, r.nGlobalMS.valMS, n, a);
      (t.SetPlaytimeFromGlobalMS(I(o)),
        i?.(r.entry.id, r.strTimelineID, o, s),
        M.ReportTrackedAction(
          `/GameRecording/HighlightCtxMenu/ClipFromHighlight`,
        ),
        e.stopPropagation());
    },
    p = () => {
      l &&
        (M.ReportTrackedAction(
          `/GameRecording/MarkerCtxMenu/ViewClip/${r.entry.type}`,
        ),
        s && s(l.clipID));
    },
    m = (e) => {
      if (!F(r.entry)) return;
      M.ReportTrackedAction(
        `/GameRecording/HighlightCtxMenu/Marker/Edit/${r.entry.type}`,
      );
      let n = (0, V.jsx)(mi, {
        entry: r.entry,
        playbackCoordinator: t,
        fnClearSelection: a,
        strTimelineID: r.strTimelineID,
      });
      (Ft(n, Dt(e)), e.stopPropagation(), e.preventDefault());
    },
    h = (e) => {
      F(r.entry) &&
        (M.ReportTrackedAction(
          `/GameRecording/HighlightCtxMenu/Marker/Delete/${r.entry.type}`,
        ),
        t.RemoveUserMarker(r.strTimelineID, r.entry.id));
    },
    g = () => {
      en(r.entry) &&
        r.entry?.handle &&
        (M.ReportTrackedAction(`/GameRecording/HighlightCtxMenu/Screenshot`),
        c(n.GetGameID(), r.entry.handle));
    },
    _ = [];
  return (
    F(r.entry) &&
      _.push(
        (0, V.jsx)(
          j,
          {
            onSelected: m,
            className: ii,
            children: (0, V.jsxs)(`div`, {
              className: A(ai, oi),
              children: [(0, V.jsx)(Le, {}), C(`#Marker_Action_Edit`)],
            }),
          },
          `edit`,
        ),
      ),
    u?.strRecordingID &&
      !o &&
      _.push(
        (0, V.jsx)(
          j,
          {
            onSelected: f,
            className: ii,
            children: (0, V.jsxs)(`div`, {
              className: A(ai, si),
              children: [(0, V.jsx)(kt, {}), C(`#TimelineDialog_ClipVideo`)],
            }),
          },
          `clip`,
        ),
      ),
    en(r.entry) &&
      _.push(
        (0, V.jsx)(
          j,
          {
            onSelected: g,
            className: ii,
            children: (0, V.jsxs)(`div`, {
              className: A(ai, li),
              children: [
                (0, V.jsx)(Ce, {}),
                C(`#TimelineDialog_ViewScreenshot`),
              ],
            }),
          },
          `view_screenshot`,
        ),
      ),
    l &&
      p &&
      _.push(
        (0, V.jsx)(
          j,
          {
            onSelected: p,
            className: ii,
            children: (0, V.jsxs)(`div`, {
              className: A(ai, ui),
              children: [(0, V.jsx)(Nt, {}), C(`#TimelineDialog_ViewClip`)],
            }),
          },
          `view_clip`,
        ),
      ),
    F(r.entry) &&
      _.push(
        (0, V.jsx)(
          j,
          {
            onSelected: h,
            className: ii,
            children: (0, V.jsxs)(`div`, {
              className: A(ai, ci),
              children: [(0, V.jsx)(ct, {}), C(`#Marker_Action_Delete`)],
            }),
          },
          `delete`,
        ),
      ),
    _.length ? (0, V.jsx)(at, { refInstance: d, children: _ }) : null
  );
}
var zi = 5e3,
  Bi = 3e3,
  Vi = 5e3;
function Hi(e) {
  let {
      markerInfo: t,
      view: n,
      coordinator: r,
      gameID: i,
      clipID: a,
      timelineID: o,
      faded: s,
    } = e,
    c = t.nGlobalMS,
    l = N(() => n.ConvertGlobalMSToGlobalPXOffset(c.valMS)),
    u = N(() => {
      let e = n.GetThumbnailComponent();
      return e && e !== G.Highlight;
    }),
    d = Li(),
    { selectedMarker: f } = Sr(),
    p = t.entry?.id == f?.strEntryID && t.strTimelineID == f?.strTimelineID,
    { ref: m, ...h } = Wi(n, t),
    g = B.useCallback(
      (e) => {
        let i = c.valMS - Vi,
          a = n.FindTimelineOffsets(o),
          s = Math.max(i, a.globalOffsetMS);
        (r.SetPlaytimeFromGlobalMS(I(s)),
          r.SetDisplayHighlightEntry(t.entry),
          e.stopPropagation(),
          M.ReportTrackedAction(`/GameRecording/Marker/Click/${t.entry.type}`));
      },
      [r, c.valMS, o, n, t],
    ),
    _ = (e) => {
      (d(e, t, { bDisableMouseOverlay: !0, bForcePopup: !0, bAlwaysOnTop: !0 }),
        e.stopPropagation());
    },
    v = { transform: `translateX( calc( ${l}px - 50% ))` };
  return (0, V.jsxs)(`div`, {
    className: A(Xr, u && `fKVXzdV7f4k-`, s && `NF7Pk6zJyl4-`),
    style: v,
    ref: m,
    onContextMenu: _,
    ...h,
    children: [
      (0, V.jsx)(
        `div`,
        {
          className: A(Zr),
          children: (0, V.jsx)(
            Vn,
            {
              classNames: Qr,
              entry: t.entry,
              strMarkerIcon: t.strMarkerIcon,
              faded: s,
              onClick: g,
              bSelectedMarker: p,
            },
            t.entry.id,
          ),
        },
        c.valMS,
      ),
      (0, V.jsx)(`div`, {
        className: $r,
        children: (0, V.jsx)(`div`, { className: A(ei) }),
      }),
    ],
  });
}
var Ui = 150;
function Wi(e, t) {
  let n = B.useRef(void 0),
    r = B.useRef(void 0),
    i = B.useCallback(
      (t) => {
        if (!n.current) return;
        let i = n.current.getBoundingClientRect();
        if (t.clientY >= i.top && t.clientY <= i.bottom) {
          if (i.left - t.clientX > 1 || t.clientX - i.right > 1) {
            (e.SetThumbnailComponent(null),
              r.current && r.current(),
              (r.current = null));
            return;
          }
          return;
        }
        let a = i.left + 0.5 * i.width;
        (t.clientX < a - Ui || t.clientX > a + Ui) &&
          (e.SetThumbnailComponent(null),
          r.current && r.current(),
          (r.current = null));
      },
      [e],
    ),
    a = B.useCallback(
      (n) => {
        if (
          (e.SetThumbnailComponent(G.Highlight),
          e.SetThumbnailEntry(t),
          !r.current)
        ) {
          let e = Dt(n);
          (e.addEventListener(`mousemove`, i),
            (r.current = () => e.removeEventListener(`mousemove`, i)));
        }
        n.stopPropagation();
      },
      [i, t, e],
    ),
    o = B.useCallback(
      (t) => {
        let i = n.current.getBoundingClientRect(),
          a = i.left,
          o = i.right;
        t.clientX - a < 1 || o - t.clientX < 1
          ? (e.SetThumbnailComponent(null),
            r.current && r.current(),
            (r.current = null))
          : (St(n.current, t.relatedTarget) ||
              (t.clientY - i.top > 1 &&
                i.bottom - t.clientY > 1 &&
                t.clientX - i.left > 1 &&
                i.right - t.clientX > 1 &&
                (e.SetThumbnailComponent(null),
                r.current && r.current(),
                (r.current = null))),
            t.stopPropagation());
      },
      [e],
    );
  return (
    B.useEffect(() => () => r.current && r.current(), []),
    { ref: n, onMouseOver: a, onMouseLeave: o }
  );
}
var Gi = 16;
function Ki(e) {
  switch (e.type) {
    case `achievement`:
      return 9e3;
    default:
      return e.priority;
  }
}
var qi = B.memo(function (e) {
    let t = q(),
      n = N(() => t.GetVisibleTimelines());
    return (0, V.jsx)(V.Fragment, {
      children: n.map((e) => (0, V.jsx)(Xi, { timeline: e }, e.timelineID)),
    });
  }),
  Ji = { screenshot: 0, event: 0, achievement: 1, usermarker: 2 };
function Yi(e, t) {
  if (Ji[e.type] !== Ji[t.type]) return Ji[t.type] - Ji[e.type];
  let n = Ki(e),
    r = Ki(t);
  return n == r
    ? e.time == t.time
      ? e.id.localeCompare(t.id)
      : parseInt(e.time) - parseInt(t.time)
    : r - n;
}
var Xi = B.memo(function (e) {
  let { timeline: t } = e,
    n = q(),
    r = U(),
    i = N(() => n.GetVisibleTimelineHighlights(t.timelineID) || [])
      .slice()
      .sort(Yi),
    a = N(() => n.GetTimelineOffsetMS(t.timelineID)),
    o = t.globalOffsetMS - a,
    s = r.GetGameID(),
    c = r.GetClipID(),
    l = new ni(n.GetCurrentZoomScale() * Gi);
  return i.map((e, i) => {
    if (Qi(e) !== `highlight`) return null;
    let a = `${e.type}_${e.id}_${t.timelineID}_${i}`,
      u = Zi(t.timelineID, o, e),
      d = l.BAllowIcon(u.nGlobalMS.valMS);
    return (0, V.jsx)(
      Hi,
      {
        gameID: s,
        clipID: c,
        view: n,
        coordinator: r,
        faded: !d,
        timelineID: t.timelineID,
        markerInfo: u,
      },
      a,
    );
  });
});
function Zi(e, t, n) {
  if (
    ![`event`, `usermarker`, `screenshot`, `achievement`, `error`].includes(
      n.type,
    )
  )
    return (
      L(
        `Unexpected timeline entry type ${n.type}, returning empty highlight marker`,
      ),
      null
    );
  let r = n,
    i = Yt(r);
  return {
    entry: r,
    strMarkerIcon: i ? `steam_achievement` : r.icon,
    nMarkerPriority: Ki(r),
    strTimelineID: e,
    strTitle: (!i && r.title) || ``,
    strDescription: (!i && r.description) || ``,
    nGlobalMS: I(parseInt(r.time) + t),
  };
}
function Qi(e) {
  switch (e.type) {
    case `usermarker`:
    case `achievement`:
    case `screenshot`:
    case `error`:
      return `highlight`;
    case `event`:
      return parseInt(e.duration) > 0 ? `range_highlight` : `highlight`;
    default:
      return `none`;
  }
}
var $i = `-X0PMxvY3QE-`,
  ea = `cbzcIa1ocN4-`,
  ta = `MMJtgRs0Os4-`,
  na = `m6U62VPiE5I-`,
  ra = `KT1NiRNa2wQ-`;
function ia(e) {
  let { view: t, entry: n, nGlobalEntryEndMS: r, nGlobalTLStartMS: i } = e,
    a = U(),
    o = I(parseInt(n.time) + i.valMS),
    s = N(() => {
      let e = t.ConvertGlobalMSToGlobalPXOffset(o.valMS),
        n = t.GetVirtualWindowStartPX();
      return n < e ? e : n;
    }),
    c = N(() => {
      let e = t.ConvertGlobalMSToGlobalPXOffset(r.valMS),
        n = t.GetVirtualWindowEndPX();
      return n < e ? n : e;
    }),
    l = !!a.GetClipID(),
    u = { transform: `translateX( ${s}px )`, width: c - s },
    d = A({
      [ra]: n.mode === an.Invalid,
      [ta]: n.mode === an.Staging,
      [na]: n.mode === an.Menus,
      [ea]: n.mode === an.Playing,
    });
  return (0, V.jsx)(
    `div`,
    { className: A($i, d, l && `dM-k3XLATgY-`), style: u },
    n.id,
  );
}
var aa = B.memo(function (e) {
    let t = q(),
      n = N(() => t.GetVisibleTimelines());
    return (0, V.jsx)(V.Fragment, {
      children: n.map((e) => (0, V.jsx)(oa, { timeline: e }, e.timelineID)),
    });
  }),
  oa = B.memo(function (e) {
    let { timelineID: t, globalOffsetMS: n, nDurationMS: r } = e.timeline,
      i = q(),
      a = N(() => {
        let e = i.GetVisibleTimelineGameModes(t);
        return !e || e.length === 0
          ? [{ time: `0`, type: `gamemode`, mode: an.Invalid, id: `synthetic` }]
          : e;
      }),
      o = I(n + r),
      s = n - i.GetTimelineOffsetMS(t),
      c = [];
    for (let e = 0; e < a.length; e++) {
      let n = I(e < a.length - 1 ? parseInt(a[e + 1].time) + s : o.valMS - 1);
      c.push(
        (0, V.jsx)(
          ia,
          {
            view: i,
            entry: a[e],
            nGlobalEntryEndMS: n,
            nGlobalTLStartMS: I(s),
          },
          `gameMode_${t}_${e}`,
        ),
      );
    }
    return (0, V.jsx)(V.Fragment, { children: c });
  }),
  sa = `XVi5a5ZkmMc-`,
  ca = `-nn0AHNIP3k-`,
  la = `-IpQtGedcoc-`,
  ua = `LsIeUCU634s-`,
  da = `QNUH0lZ0VfY-`,
  fa = `wQLCIzL88LU-`,
  pa = `JtIym43tUFo-`,
  ma = `a23JQkVm40o-`,
  ha = 500,
  ga = (0, B.memo)(function (e) {
    let t = U(),
      n = N(() => t.GetHidePlayer()),
      [r, i] = (0, B.useState)({ bDragActive: !1, bPausedOnDragStart: !1 }),
      a = q(),
      o = N(() => {
        if (
          a.GetAutoScrollPaused() ||
          a.BReachedMaxScroll() ||
          a.BReachedMinScroll() ||
          t.BIsVideoElementPaused()
        )
          return !1;
        let e = t.GetGlobalMSPlaytime();
        return (
          a.ConvertGlobalMSToGlobalPXOffset(e.valMS) <
          a.GetMaxScrollLeftPX() + 0.5 * a.GetScrollWindowWidth()
        );
      });
    return n
      ? (0, V.jsx)(va, { setDragActive: i })
      : o
        ? (0, V.jsx)(_a, { view: a, setDragActive: i })
        : (0, V.jsx)(ya, { dragState: r, setDragActive: i });
  });
function _a(e) {
  let { view: t, setDragActive: n } = e,
    r = N(() => t.GetVisualWindowStartPX() + t.GetScrollWindowWidth() / 2);
  return (0, V.jsx)(Ta, {
    playheadPosition: r,
    children: (0, V.jsx)(ba, { setDragActive: n, bDragActive: !1 }),
  });
}
var va = (0, B.memo)(function (e) {
    let { setDragActive: t } = e,
      n = q(),
      r = N(() => n.GetScrollableWidthPX()),
      i = _t(100),
      a = (0, B.useCallback)(
        (e) => {
          n.GetAutoScrollPaused() || i(() => n.ScrollToOffset(e));
        },
        [i, n],
      );
    return (
      (0, B.useEffect)(() => n.ScrollToEnd(), [n]),
      (0, B.useEffect)(() => a(r), [r, a]),
      (0, V.jsx)(Ta, {
        playheadPosition: r,
        children: (0, V.jsx)(ba, { setDragActive: t, bDragActive: !1 }),
      })
    );
  }),
  ya = (0, B.memo)(function (e) {
    let { dragState: t, setDragActive: n } = e,
      { bDragActive: r, bPausedOnDragStart: i } = t,
      a = U(),
      o = q(),
      s = Ei(),
      c = Ca(Di(), o, r, s, a);
    return (
      (0, B.useEffect)(() => {
        if (!r) return;
        o.SetThumbnailPosition(c);
        let e = o.ConvertPXOffsetToGlobalMS(c, !1);
        if (!e) return;
        let t = a.GetLiveEdgeMS();
        a.SetPlaytimeFromGlobalMS(t.valMS < e ? t : I(e), i, !0, !0);
      }, [c, i, r, a, o]),
      (0, V.jsx)(`div`, {
        className: A(da, r && `FOu6nwXsE7c-`),
        children: (0, V.jsx)(Ta, {
          className: r ? pa : void 0,
          playheadPosition: c,
          children: (0, V.jsx)(ba, { setDragActive: n, bDragActive: r }),
        }),
      })
    );
  }),
  ba = (0, B.memo)(function (e) {
    let { setDragActive: t, bDragActive: n } = e,
      r = q(),
      i = (e) => {
        (n || r.SetThumbnailComponent(G.Playhead), e.stopPropagation());
      },
      a = (e) => {
        (n || r.SetThumbnailComponent(null), e.stopPropagation());
      };
    return (0, V.jsx)(`div`, {
      className: ma,
      onMouseOver: i,
      onMouseOut: a,
      onFocus: i,
      onBlur: a,
      children: (0, V.jsx)(xa, { setDragActive: t }),
    });
  }),
  xa = B.memo(function (e) {
    let { setDragActive: t } = e,
      n = U(),
      r = Mi(),
      i = q(),
      a = N(() => {
        let e = i.GetThumbnailComponent();
        return e === G.RangeLeft || e === G.RangeRight;
      }),
      o = (0, B.useCallback)(
        (e) => {
          if (e.button != 0) return;
          let r = Dt(e),
            a,
            o,
            s = () => {
              let e = n.GetGameRecordingVideo().IsPaused();
              (t({ bDragActive: !0, bPausedOnDragStart: e }),
                i.SetThumbnailComponent(G.Playhead),
                a());
            };
          (r.addEventListener(`mousemove`, s),
            (a = () => r.removeEventListener(`mousemove`, s)));
          let c = () => {
            (t({ bDragActive: !1, bPausedOnDragStart: !1 }),
              i.SetThumbnailComponent(null),
              a(),
              o());
          };
          (r.addEventListener(`mouseup`, c),
            (o = () => r.removeEventListener(`mouseup`, c)));
        },
        [n, t, i],
      ),
      s = (0, B.useCallback)(
        (e) => {
          let t = n.GetGlobalMSPlaytime();
          (r(e, t, !0, {
            bDisableMouseOverlay: !0,
            bForcePopup: !0,
            bAlwaysOnTop: !0,
          }),
            e.stopPropagation(),
            e.preventDefault());
        },
        [n, r],
      );
    return (0, V.jsx)(`div`, {
      className: A(ua, a && `Twzqk-0-bXc-`),
      onMouseDown: o,
      onContextMenu: s,
      children: (0, V.jsx)(Sa, {}),
    });
  });
function Sa(e) {
  return (0, V.jsxs)(`svg`, {
    ...e,
    width: `12`,
    height: `32`,
    viewBox: `0 0 12 24`,
    fill: `none`,
    xmlns: `http://www.w3.org/2000/svg`,
    children: [
      (0, V.jsx)(`rect`, {
        x: `5`,
        y: `4`,
        width: `2`,
        height: `40`,
        fill: `currentColor`,
      }),
      (0, V.jsx)(`path`, {
        d: `M6 6L0.803849 -9.78799e-07L11.1962 -7.02746e-08L6 6Z`,
        fill: `currentColor`,
      }),
    ],
  });
}
function Ca(e, t, r, i, a) {
  let o = (0, B.useRef)(void 0),
    s = N(() => t.GetScrollableWidthPX()),
    c = N(() => t.GetScrollWindowWidth()),
    [l, u] = (0, B.useState)(0),
    d = (0, B.useRef)(void 0),
    f = (0, B.useRef)(void 0),
    { clearPlaybackAnimation: p, startPlaybackAnimation: m } = wa(a, t, u);
  (0, B.useEffect)(
    () => () => {
      (d.current &&
        (cancelAnimationFrame(d.current),
        (d.current = null),
        (f.current = null)),
        p());
    },
    [p],
  );
  let h = B.useCallback(
    (e, t, r, i, a) => {
      if (a(t))
        (u(n(t.GetVisualWindowStartPX() + r, 0, t.GetScrollableWidthPX())),
          cancelAnimationFrame(d.current),
          (d.current = null),
          (f.current = null));
      else {
        if (
          ((d.current &&= requestAnimationFrame((e) => h(e, t, r, i, a))),
          f.current)
        ) {
          let r = ((e - f.current) / ha) * i;
          (t.ScrollBy(r), u((e) => n(e + r, 0, t.GetScrollableWidthPX())));
        }
        f.current = e;
      }
    },
    [u],
  );
  return (
    (0, B.useEffect)(() => {
      let a = c * (1 - Sc),
        l = c * Sc;
      if (
        (d.current &&
          (cancelAnimationFrame(d.current),
          (d.current = null),
          (f.current = null)),
        !r)
      )
        m();
      else if ((p(), e.valPX < l && !t.BReachedMinScroll())) {
        if (e.valPX <= o.current) {
          let r = e.valPX - l,
            i = n(Math.abs(r / l), 0, 1) * r;
          d.current = requestAnimationFrame((n) =>
            h(n, t, e.valPX, i, t.BReachedMinScroll),
          );
        }
        o.current = e.valPX;
      } else if (e.valPX > a && !t.BReachedMaxScroll()) {
        if (e.valPX >= o.current) {
          let r = e.valPX - a,
            i = n(Math.abs(r / (c - a)), 0, 1) * r;
          d.current = requestAnimationFrame((n) =>
            h(n, t, e.valPX, i, t.BReachedMaxScroll),
          );
        }
        o.current = e.valPX;
      } else u(n(i.valPX, 0, s));
    }, [r, p, i.valPX, c, s, h, e.valPX, m, t]),
    l
  );
}
function wa(e, t, n) {
  let r = (0, B.useRef)(void 0),
    i = e.GetGameRecordingVideo(),
    a = (0, B.useRef)(void 0),
    o = (0, B.useRef)(void 0),
    s = (0, B.useRef)(void 0),
    c = (0, B.useRef)(void 0),
    l = (0, B.useCallback)(() => {
      if (!r.current) return;
      let u = e.GetGlobalMSPlaytime();
      if (u.valMS >= 0) {
        let e = i.BVideoElementPlaying(),
          r = i.GetVideoElementCurrentTime(),
          l = t.GetScrollableWidthPX(),
          d = t.GetCurrentZoomScale();
        if (a.current !== u.valMS || (c.current && c.current != d)) {
          let e = t.ConvertGlobalMSToGlobalPXOffset(u.valMS),
            r = Math.min(l, e);
          (n(r), (s.current = r));
        } else if (
          a.current &&
          a.current === u.valMS &&
          r &&
          o.current &&
          o.current !== r &&
          e
        ) {
          let e = a.current + (r - o.current) * 1e3,
            i = t.ConvertGlobalMSToGlobalPXOffset(e);
          (s.current && s.current < i && n(Math.min(l, i)), (s.current = i));
        }
        (e || ((o.current = null), (a.current = u.valMS)),
          e &&
            a.current !== u.valMS &&
            ((o.current = r), (a.current = u.valMS)),
          (c.current = d));
      }
      r.current = requestAnimationFrame(l);
    }, [e, n, t, i]);
  return {
    clearPlaybackAnimation: (0, B.useCallback)(() => {
      (r.current && cancelAnimationFrame(r.current),
        (r.current = null),
        (a.current = null),
        (o.current = null),
        (s.current = null));
    }, []),
    startPlaybackAnimation: (0, B.useCallback)(() => {
      r.current ||= requestAnimationFrame(l);
    }, [l]),
  };
}
function Ta(e) {
  let { className: t, playheadPosition: n, children: r } = e;
  return (0, V.jsx)(`div`, {
    className: A(fa, t),
    style: { transform: `translateX( calc(${n}px - 50% ))` },
    children: r,
  });
}
var Ea = t({
    AddMarker: () => ro,
    Button: () => Z,
    CreateClipButton: () => ao,
    DeleteMarker: () => so,
    Description: () => Ba,
    DescriptionBlock: () => Ra,
    Duration: () => go,
    EditMarker: () => oo,
    GoToClip: () => io,
    GoToClipFromMarker: () => co,
    Header: () => Ia,
    Hide: () => Aa,
    Highlight: () => Ja,
    Icon: () => La,
    ImageAndInfoBoxContainer: () => ja,
    ImageContainer: () => Ma,
    ImageHighlightBlock: () => mo,
    ImageHighlightPosition: () => po,
    InfoBoxContainer: () => Fa,
    NoRecordedContent: () => Pa,
    Overlay: () => Ha,
    Playhead: () => Xa,
    RangeIcon: () => _o,
    RangeLeft: () => Za,
    RangeRight: () => Qa,
    StateDescription: () => to,
    ThumbnailContainerOffset: () => Oa,
    ThumbnailContents: () => ka,
    ThumbnailHitBoxPadding: () => Va,
    ThumbnailImage: () => Na,
    ThumbnailTooltip: () => qa,
    TimeDisplayContainer: () => Ya,
    Timestamp: () => $a,
    Title: () => za,
    TooltipButtons: () => no,
    TooltipChildren: () => Wa,
    TooltipContainer: () => fo,
    TooltipContents: () => Ua,
    TooltipHitBox: () => uo,
    TooltipImage: () => Ga,
    TooltipImageCtn: () => Ka,
    TooltipInteractionRegion: () => eo,
    TooltipOffset: () => Da,
    TooltipRangeContainer: () => ho,
    ViewScreenshot: () => lo,
    default: () => vo,
    thumbnailWidth: () => `320`,
  }),
  Da = `M-05lIt-Rm8-`,
  Oa = `demzX-Fs4-4-`,
  ka = `NcHGwBV4SNQ-`,
  Aa = `ap-Q4oooopI-`,
  ja = `_9zxrJRU-CaI-`,
  Ma = `eQvnQVTk-sI-`,
  Na = `tN6d6cDs7Do-`,
  Pa = `B0nXthAtEI8-`,
  Fa = `KxFaAst23zY-`,
  Ia = `aiwhhTjZ6Pk-`,
  La = `_9HkA8d7x9kg-`,
  Ra = `wCw8FA-GNZw-`,
  za = `_3-l3Dnlgyfo-`,
  Ba = `_00G4k2IDvBQ-`,
  Va = `UYDbMZ6G3WU-`,
  Ha = `RAeRf-oNWq8-`,
  Ua = `Vc6eo-Q-cRw-`,
  Wa = `u2eqeMJHtic-`,
  Ga = `_-6Xh-VqwYeg-`,
  Ka = `TkM9nyNO0Xs-`,
  qa = `mdK6jpS4jRU-`,
  Ja = `VrSRUKXDErM-`,
  Ya = `PYo3kx2RfSs-`,
  Xa = `_1UvMCudnsIs-`,
  Za = `vx9pJ002RM0-`,
  Qa = `BgeUu9u9wW8-`,
  $a = `qP9-v-34gEw-`,
  eo = `VTDf1a6CPQI-`,
  to = `iHtJ7ZAsX5A-`,
  no = `k9NX76-rrPo-`,
  Z = `zB0JoG7vSrU-`,
  ro = `Qmw3lo2yg3Y-`,
  io = `lzzqqN6opQo-`,
  ao = `NcXSUT9Wrrk-`,
  oo = `h-9-LkDvmE4-`,
  so = `ZtdjDDcQX4Q-`,
  co = `ncTrqKkwHVg-`,
  lo = `WaQJkS8Zl-8-`,
  uo = `a2muS1tYn9s-`,
  fo = `_8PD3oDSkC5Y-`,
  po = `BmRL3GyDFyw-`,
  mo = `_1k7fgO2abtE-`,
  ho = `E9tORfFSTjw-`,
  go = `HjxSSeO2NmQ-`,
  _o = `zjZlS00iLU4-`,
  vo = {
    thumbnailWidth: `320`,
    TooltipOffset: Da,
    ThumbnailContainerOffset: Oa,
    ThumbnailContents: ka,
    Hide: Aa,
    ImageAndInfoBoxContainer: ja,
    ImageContainer: Ma,
    ThumbnailImage: Na,
    NoRecordedContent: Pa,
    InfoBoxContainer: Fa,
    Header: Ia,
    Icon: La,
    DescriptionBlock: Ra,
    Title: za,
    Description: Ba,
    ThumbnailHitBoxPadding: Va,
    Overlay: Ha,
    TooltipContents: Ua,
    TooltipChildren: Wa,
    TooltipImage: Ga,
    TooltipImageCtn: Ka,
    ThumbnailTooltip: qa,
    Highlight: Ja,
    TimeDisplayContainer: Ya,
    Playhead: Xa,
    RangeLeft: Za,
    RangeRight: Qa,
    Timestamp: $a,
    TooltipInteractionRegion: eo,
    StateDescription: to,
    TooltipButtons: no,
    Button: Z,
    AddMarker: ro,
    GoToClip: io,
    CreateClipButton: ao,
    EditMarker: oo,
    DeleteMarker: so,
    GoToClipFromMarker: co,
    ViewScreenshot: lo,
    TooltipHitBox: uo,
    TooltipContainer: fo,
    ImageHighlightPosition: po,
    ImageHighlightBlock: mo,
    TooltipRangeContainer: ho,
    Duration: go,
    RangeIcon: _o,
  };
function yo(e, t) {
  return (
    e.strRecordingID === t.strRecordingID &&
    e.strClipID === t.strClipID &&
    e.nRecordingOffsetMS === t.nRecordingOffsetMS &&
    e.nRecordingStartOffsetMS === t.nRecordingStartOffsetMS &&
    e.cPxMajorAxis === t.cPxMajorAxis &&
    e.bPreciseTiming == t.bPreciseTiming
  );
}
var bo = class e {
  k_QueueWaitUntilRequestMS = 10;
  k_nMaxBatchSize = 50;
  m_nMaxCacheSize = 18e5 / tn;
  m_LRUTrackerSet = new Set();
  m_mapPromises = new Map();
  m_mapThumbnailImages = new Map();
  m_rgPendingRequest = [];
  m_PendingInfoPromise;
  m_PendingInfoResolve = void 0;
  m_PendingTimer = void 0;
  k_AlreadyResolvedOK = Promise.resolve(!0);
  m_rgThumbnailPerf = [];
  constructor() {
    a(this);
  }
  AddPerfMeasure(e) {
    this.m_rgThumbnailPerf.push(e);
  }
  GetPerfMeasures() {
    if (!this.m_rgThumbnailPerf.length) return null;
    let e = this.m_rgThumbnailPerf.length,
      t = this.m_rgThumbnailPerf.reduce((e, t) => e + t) / e;
    return {
      nMean: t,
      nStdDev: Math.sqrt(
        this.m_rgThumbnailPerf
          .map((e) => (e - t) ** 2)
          .reduce((e, t) => e + t) / e,
      ),
      nMax: Math.max(...this.m_rgThumbnailPerf),
      nMin: Math.min(...this.m_rgThumbnailPerf),
      nLength: e,
      nLastVal: this.m_rgThumbnailPerf[e - 1],
    };
  }
  GetKey(e, t, n, r, i, a, o) {
    let s = i + r;
    return `${e}_${t}_${n}_${o ? s : s - (s % tn)}_${a}_${o}`;
  }
  GetThumbnailData(e) {
    let t = this.m_mapThumbnailImages.get(e);
    return (
      t &&
        (this.m_LRUTrackerSet.has(e) && this.m_LRUTrackerSet.delete(e),
        this.m_LRUTrackerSet.add(e)),
      t
    );
  }
  SetThumbnailData(e, t) {
    if (
      (this.m_LRUTrackerSet.has(e) && this.m_LRUTrackerSet.delete(e),
      this.m_LRUTrackerSet.add(e),
      this.m_mapThumbnailImages.set(e, t),
      this.m_LRUTrackerSet.size >= this.m_nMaxCacheSize)
    ) {
      let e = this.m_LRUTrackerSet.keys().next().value;
      (this.m_LRUTrackerSet.delete(e), this.m_mapThumbnailImages.delete(e));
    }
  }
  ClearThumbnailData() {
    (this.m_LRUTrackerSet.clear(), this.m_mapThumbnailImages.clear());
  }
  GetThumbnail(e, t, n, r, i, a, o) {
    if (!t) return;
    let s = this.GetKey(e, t, n, r, i, a, o);
    return this.GetThumbnailData(s);
  }
  GetOrQueueThumbnail(t, n, r, i, a, o, s) {
    if (!n) return;
    let c = this.GetKey(t, n, r, i, a, o, s),
      l = this.GetThumbnailData(c);
    if (!l) {
      let u = `thumbnail_${t}_${o}_${s}`;
      (performance.mark(u),
        this.QueueThumbnailRequest(t, n, r, i, a, o, s).then(() => {
          try {
            let t = performance.measure(`measure_${u}`, u);
            t && e.Get().AddPerfMeasure(t.duration);
          } catch (e) {
            L(`CThumbnailCache:: cant measure ${u}, error: ${e}`);
          }
        }),
        (l = this.GetThumbnailData(c)));
    }
    return l;
  }
  QueueThumbnailRequest(e, t, n, r, i, a, o) {
    let s = this.GetKey(e, t, n, r, i, a, o),
      c = this.GetThumbnailData(s);
    if (c && (c.data || c.bIsLoading)) return this.k_AlreadyResolvedOK;
    (this.SetThumbnailData(s, { data: null, bIsLoading: !0 }),
      this.m_PendingInfoPromise &&
        (this.m_rgPendingRequest[0].strRecordingID != t ||
          this.m_rgPendingRequest.length > this.k_nMaxBatchSize) &&
        (this.m_PendingTimer && window.clearTimeout(this.m_PendingTimer),
        this.FlushPendingInfo()),
      (this.m_PendingInfoPromise &&
        this.m_rgPendingRequest[0].strRecordingID == t) ||
        ((this.m_PendingInfoPromise = new Promise(
          (e) => (this.m_PendingInfoResolve = e),
        )),
        (this.m_PendingTimer = window.setTimeout(
          () => this.FlushPendingInfo(),
          this.k_QueueWaitUntilRequestMS,
        ))));
    let l = {
      gameID: e,
      strRecordingID: t,
      strClipID: n,
      nRecordingOffsetMS: r,
      nRecordingStartOffsetMS: i,
      cPxMajorAxis: a,
      bPreciseTiming: o,
    };
    return (
      this.m_rgPendingRequest.some((e) => yo(e, l)) ||
        (this.m_rgPendingRequest.push(l),
        this.m_mapPromises.set(s, this.m_PendingInfoPromise)),
      this.m_PendingInfoPromise
    );
  }
  async FlushPendingInfo() {
    if (this.m_PendingInfoResolve === void 0) return;
    let e = this.m_PendingInfoResolve,
      t = this.m_rgPendingRequest;
    ((this.m_PendingInfoPromise = void 0),
      (this.m_PendingInfoResolve = void 0),
      (this.m_rgPendingRequest = []),
      (this.m_PendingTimer = void 0),
      await this.InternalLoadMultipleThumbnails(t),
      e());
  }
  async InternalLoadMultipleThumbnails(e) {
    e.sort((e, t) => e.nRecordingOffsetMS - t.nRecordingOffsetMS);
    try {
      let t = e.map((e) => e.nRecordingOffsetMS * 1e3),
        n = await We(
          e[0].strRecordingID,
          e[0].strClipID,
          void 0,
          t,
          e[0].cPxMajorAxis,
          e[0].bPreciseTiming,
        );
      ee(
        n?.length == t.length,
        `CThumbnailCache.InternalLoadMultipleThumbnails request ${t.length} and got back ${n?.length}`,
      );
      for (let r = 0; r < t.length && r < n?.length; ++r) {
        let t = e[r],
          i = this.GetKey(
            t.gameID,
            t.strRecordingID,
            t.strClipID,
            t.nRecordingOffsetMS,
            t.nRecordingStartOffsetMS,
            t.cPxMajorAxis,
            t.bPreciseTiming,
          ),
          a = n ? n[r].image_data() : null;
        this.SetThumbnailData(i, { data: a, bIsLoading: !1 });
      }
    } catch (t) {
      R(`Failed to load multiple request thumbnails`, t);
      for (let t = 0; t < e.length; ++t) {
        let n = e[t],
          r = this.GetKey(
            n.gameID,
            n.strRecordingID,
            n.strClipID,
            n.nRecordingOffsetMS,
            n.nRecordingStartOffsetMS,
            n.cPxMajorAxis,
            e[0].bPreciseTiming,
          );
        this.SetThumbnailData(r, { data: null, bIsLoading: !1 });
      }
    }
  }
  async LoadThumbnail(e, t, n, r, i, a, o) {
    let s = this.GetKey(e, t, n, r, i, a, o),
      c = this.GetThumbnailData(s);
    return c && c.data
      ? !0
      : (this.m_mapPromises.has(s) ||
          this.m_mapPromises.set(
            s,
            this.InternalLoadThumbnail(e, t, n, r, i, a, o),
          ),
        this.m_mapPromises.get(s));
  }
  async InternalLoadThumbnail(e, t, n, r, i, a, o) {
    let s = this.GetKey(e, t, n, r, i, a, o);
    try {
      let e = await We(t, n, void 0, [r * 1e3], a, o);
      if (e?.length > 0) {
        let t = e ? e[0].image_data() : null;
        return (this.SetThumbnailData(s, { data: t, bIsLoading: !1 }), !0);
      }
      sn(`ThumbnailImage: got empty jpeg ${e.length} list back ${t} @ ${r}`);
    } catch (e) {
      (R(`ThumbnailImage: Fail to load thumbnail ${t} @ ${r} with ${e}`),
        this.SetThumbnailData(s, { data: null, bIsLoading: !1 }));
    }
    return !1;
  }
  static s_Singleton;
  static Get() {
    return ((e.s_Singleton ||= new e()), e.s_Singleton);
  }
};
r([T], bo.prototype, `m_mapThumbnailImages`, void 0);
function xo(e) {
  let t = (0, B.useRef)(null),
    n = Ie(),
    r = Be(`useThumbnailAsURL`);
  return (
    (0, B.useEffect)(() => {
      if (e && !r?.token?.reason) {
        let r = new Blob([e], { type: `image/jpeg` }),
          i = URL.createObjectURL(r);
        ((t.current = i), n());
      }
      return () => {
        t.current &&= (URL.revokeObjectURL(t.current), void 0);
      };
    }, [r?.token?.reason, e, n]),
    t.current
  );
}
function So() {
  return bo.Get().GetPerfMeasures();
}
function Co(e, t, n, r, i, a, o) {
  return xo(N(() => bo.Get().GetOrQueueThumbnail(e, n, t, r, i, a, o))?.data);
}
var wo = 320,
  To = B.forwardRef(function (e, t) {
    let { globalMS: n, children: r, imgClassName: i, className: a, ...o } = e,
      s = U(),
      c = s.GetGameID(),
      l = s.GetClipID(),
      u = N(() => s.GetRecordingMode()),
      d = N(() => s.ConvertGlobaOffsetToRecordingAndRelativeOffset(n));
    Cr();
    let f = d?.nRecordingOffsetMS,
      p = Co(c, l, d?.strRecordingID, f, d?.nStartOffsetMS, wo, !1),
      [m, h] = (0, B.useState)();
    return (
      (0, B.useEffect)(() => {
        p && h(p);
      }, [p]),
      (0, V.jsxs)(`div`, {
        ref: t,
        className: A(Oa, Ea[u], a),
        ...o,
        children: [
          (0, V.jsxs)(`div`, {
            className: A(ka, d?.strRecordingID && !m && `ap-Q4oooopI-`, Ea[u]),
            children: [
              (0, V.jsx)(`div`, {
                className: ja,
                children: (0, V.jsxs)(`div`, {
                  className: Ma,
                  children: [
                    d?.strRecordingID
                      ? (0, V.jsx)(`img`, { className: Na, src: m })
                      : (0, V.jsx)(`div`, {
                          className: Pa,
                          children: C(`#GameRecording_PlayerNoContent`),
                        }),
                    (0, V.jsx)(Eo, {}),
                  ],
                }),
              }),
              (0, V.jsx)(`div`, { className: A(Wa), children: r }),
            ],
          }),
          (0, V.jsx)(`div`, { className: A(Va) }),
        ],
      })
    );
  });
function Eo() {
  let e = q(),
    t = N(() => e.GetGameID()),
    n = N(() => e.GetThumbnailComponent()),
    r = N(() => e.GetThumbnailEntry());
  if (!r || n !== G.Highlight) return null;
  if (Yt(r.entry))
    return (0, V.jsx)(Do, {
      thumbnailEntry: r,
      achievementEntry: r.entry,
      strGameID: t,
    });
  let i = ``,
    a = ``;
  return (
    Xt(r.entry)
      ? (a = C(r.entry.description) || `#GameRecording_UnknownError`)
      : F(r.entry)
        ? ((i = r.entry.title ? r.entry.title : C(`#Marker_UserMarker_Title`)),
          (a = r.entry.description || ``))
        : Zt(r.entry) &&
          ((i = r.entry.title || ``), (a = r.entry.description || ``)),
    !i && !a
      ? null
      : (0, V.jsx)(Oo, { title: i, description: a, thumbnailEntry: r })
  );
}
function Do(e) {
  let { strGameID: t, thumbnailEntry: n, achievementEntry: r } = e,
    i = new _e(t),
    a = se(i.GetAppID(), r.achievement_name);
  return a
    ? (0, V.jsx)(Oo, {
        title: a.name ?? ``,
        description: a.description ?? ``,
        thumbnailEntry: n,
      })
    : null;
}
function Oo(e) {
  let { title: t, description: n, thumbnailEntry: r } = e;
  return (0, V.jsxs)(`div`, {
    className: Fa,
    children: [
      (0, V.jsxs)(`div`, {
        className: Ia,
        children: [
          (0, V.jsx)(`div`, {
            className: La,
            children: (0, V.jsx)(Hn, {
              entry: r.entry,
              strMarkerIcon: r.strMarkerIcon,
            }),
          }),
          t && (0, V.jsx)(`div`, { className: `_3-l3Dnlgyfo-`, children: t }),
        ],
      }),
      (0, V.jsx)(`div`, {
        className: Ra,
        children:
          n && (0, V.jsx)(`div`, { className: `_00G4k2IDvBQ-`, children: n }),
      }),
    ],
  });
}
var ko = B.forwardRef(function (e, t) {
  let { globalPX: n, onMouseEnter: r, onMouseLeave: i } = e,
    a = q(),
    o = N(() => a.ConvertPXOffsetToGlobalMS(n, !1)),
    s = N(() => a.GetThumbnailComponent()),
    c = U(),
    l = N(() => c.GetRecordingMode());
  return (0, V.jsxs)(To, {
    className: A(qa, Ea[l], Ea[s]),
    globalMS: o,
    ref: t,
    onMouseEnter: r,
    onMouseLeave: i,
    children: [
      (0, V.jsx)(Mo, { globalMS: o }),
      (0, V.jsx)(Ao, { globalMS: o }),
      (0, V.jsxs)(`div`, {
        className: eo,
        children: [
          s === G.Highlight
            ? (0, V.jsx)(No, {})
            : (0, V.jsx)(Po, { globalPX: n }),
          (0, V.jsx)(Fo, { globalMS: o }),
        ],
      }),
    ],
  });
});
function Ao(e) {
  let { globalMS: t } = e,
    n = q(),
    r = N(() => n.GetStateDescriptionAtGlobalMS(t));
  return r?.title
    ? (0, V.jsx)(`div`, { className: to, children: r.title })
    : null;
}
function jo(e, t) {
  return e.priority - t.priority;
}
function Mo(e) {
  let { globalMS: t } = e,
    { setSelectedMarker: n } = Sr(),
    r = q(),
    i = U(),
    a = N(() => r.FindRangeEventsAtGlobalMS(t)),
    o = a.length > 3 ? a.sort(jo).slice(0, 3) : a,
    s = (e, r) => {
      let a = parseInt(r.duration),
        { nTimelineOffsetMS: o, strTimelineID: s } =
          i.ConvertGlobalOffsetToTimelineRelativeOffset(t),
        c = t - o.valMS + parseInt(r.time),
        [l, u] = i.GetLoader().CreateGlobalRangeForTimeline(s, c, 0, a);
      (i.SetPlaytimeFromGlobalMS(I(l)),
        n?.(r.id, s, l, u),
        M.ReportTrackedAction(`/GameRecording/Tooltip/ClipFromRangeEvent`),
        e.stopPropagation());
    };
  return (0, V.jsx)(V.Fragment, {
    children: o.map((e, t) =>
      (0, V.jsxs)(
        `div`,
        {
          className: ho,
          onClick: (t) => s(t, e),
          children: [
            e.icon &&
              (0, V.jsx)(Jn, {
                gameID: i.GetGameID(),
                icon: e.icon,
                className: `zjZlS00iLU4-`,
              }),
            (0, V.jsx)(`div`, { className: za, children: e.title }),
            (0, V.jsx)(`div`, {
              className: go,
              children: u(parseInt(e.duration) / 1e3, !1),
            }),
          ],
        },
        `${e.time}_${t}`,
      ),
    ),
  });
}
function No() {
  let e = U(),
    t = N(() => e.GetRecordingMode()),
    n = q(),
    r = N(() => n.GetThumbnailEntry());
  if (!r) return null;
  let i = n.GetTimelineOffsetMS(r.strTimelineID),
    a = parseInt(r.entry.time),
    o = nn(a - i),
    s = e.MakeRelativeToTimelineEndIfActive(r.strTimelineID, o.valMS),
    c = ``;
  if (rn(r.entry)) {
    let e = s + parseInt(r.entry.duration);
    if (s < 0) {
      let t = u(Math.abs(s / 1e3), !1, !1),
        n = u(Math.abs(e / 1e3), !1, !1);
      c = C(`#Duration_WrittenNegation`, t + ` - ` + n);
    } else {
      let t = u(s / 1e3, !1, !1),
        n = u(e / 1e3, !1, !1);
      c = t + ` - ` + n;
    }
  } else c = u(s / 1e3, !1, !0);
  return (0, V.jsx)(`div`, { className: A(Ya, Ja, Ea[t]), children: c });
}
function Po(e) {
  let { globalPX: t } = e,
    n = q(),
    r = N(() => n.ConvertPXToTimelineRelativeMS(t, `end-if-active`));
  return r
    ? (0, V.jsx)(`div`, { className: Ya, children: u(r / 1e3, !1, !0) })
    : null;
}
function Fo(e) {
  let { globalMS: t } = e,
    n = q(),
    r = N(() => n.GetGameID()),
    i = N(() => n.GetThumbnailComponent()),
    a = N(() => n.GetThumbnailEntry()),
    o = [
      (0, V.jsx)(Vo, { globalMS: t }, `add_marker`),
      (0, V.jsx)(Ho, { globalMS: t }, `view_clip`),
    ];
  return (
    i == G.Highlight &&
      a &&
      (Xt(a.entry) || Yt(a.entry) || Zt(a.entry)
        ? (o = [
            (0, V.jsx)(Io, { markerInfo: a }, `create_marker_clip`),
            (0, V.jsx)(Lo, { markerInfo: a }, `view_clip`),
          ])
        : en(a.entry)
          ? (o = [
              (0, V.jsx)(Io, { markerInfo: a }, `create_marker_clip`),
              (0, V.jsx)(Bo, { entry: a.entry, gameID: r }, `view_screen`),
              (0, V.jsx)(Lo, { markerInfo: a }, `view_clip`),
            ])
          : F(a.entry) &&
            (o = [
              (0, V.jsx)(zo, { markerInfo: a }, `edit_user`),
              (0, V.jsx)(Io, { markerInfo: a }, `create_marker_clip`),
              (0, V.jsx)(Ro, { markerInfo: a }, `delete_user`),
              (0, V.jsx)(Lo, { markerInfo: a }, `view_clip`),
            ])),
    (0, V.jsx)(`div`, { className: no, children: o })
  );
}
function Io(e) {
  let { setSelectedMarker: t } = Sr(),
    { markerInfo: n } = e,
    r = U(),
    i = N(() => r.ShouldModeShowClipControls()),
    a = N(() =>
      r.ConvertGlobaOffsetToRecordingAndRelativeOffset(n.nGlobalMS.valMS),
    ),
    o = xt(),
    s = Er();
  return !a?.strRecordingID || !i
    ? null
    : (0, V.jsx)(k, {
        toolTipContent: C(
          o ? `#RecordingState_Clip_LowDiskSpace` : `#TimelineDialog_ClipVideo`,
        ),
        direction: `top`,
        bTopmost: !0,
        children: (0, V.jsx)(`div`, {
          className: A(Z, ao),
          onClick: (e) => {
            let i = zi,
              a = Bi;
            rn(n.entry) && ((i = 0), (a = parseInt(n.entry.duration)));
            let [o, c] = r
              .GetLoader()
              .CreateGlobalRangeForTimeline(
                n.strTimelineID,
                n.nGlobalMS.valMS,
                i,
                a,
              );
            (r.SetPlaytimeFromGlobalMS(I(o)),
              t?.(n.entry.id, n.strTimelineID, o, c),
              s(),
              M.ReportTrackedAction(`/GameRecording/Tooltip/ClipFromHighlight`),
              e.stopPropagation());
          },
          children: (0, V.jsx)(kt, {}),
        }),
      });
}
function Lo(e) {
  let { markerInfo: t } = e,
    n = q(),
    r = N(() => n.ConvertGlobalMSToClipOrNone(t.nGlobalMS.valMS)),
    { onNavigateToClip: i } = J();
  return r
    ? (0, V.jsx)(k, {
        toolTipContent: C(`#TimelineDialog_ViewClip`),
        direction: `top`,
        bTopmost: !0,
        children: (0, V.jsx)(`div`, {
          className: A(Z, co),
          onClick: () => {
            r &&
              (M.ReportTrackedAction(
                `/GameRecording/Tooltip/ViewClip/${t.entry.type}`,
              ),
              i(r.clipID));
          },
          children: (0, V.jsx)(zt, {}),
        }),
      })
    : null;
}
function Ro(e) {
  let { markerInfo: t } = e,
    n = U(),
    r = q();
  return (0, V.jsx)(k, {
    toolTipContent: C(`#Marker_Action_Delete`),
    direction: `top`,
    bTopmost: !0,
    children: (0, V.jsx)(`div`, {
      className: A(Z, so),
      onClick: (e) => {
        F(t.entry) &&
          (M.ReportTrackedAction(
            `/GameRecording/Marker/Delete/${t.entry.type}`,
          ),
          n.RemoveUserMarker(t.strTimelineID, t.entry.id),
          r.SetThumbnailComponent(null));
      },
      children: (0, V.jsx)(ct, {}),
    }),
  });
}
function zo(e) {
  let { markerInfo: t } = e,
    n = U(),
    r = wr();
  return (0, V.jsx)(k, {
    toolTipContent: C(`#Marker_Action_Edit`),
    direction: `top`,
    bTopmost: !0,
    children: (0, V.jsx)(`div`, {
      className: A(Z, oo),
      onClick: (e) => {
        if (!F(t.entry)) return;
        M.ReportTrackedAction(`/GameRecording/Marker/Edit/${t.entry.type}`);
        let i = (0, V.jsx)(mi, {
          entry: t.entry,
          playbackCoordinator: n,
          fnClearSelection: r,
          strTimelineID: t.strTimelineID,
        });
        (Ft(i, Dt(e)), e.stopPropagation(), e.preventDefault());
      },
      children: (0, V.jsx)(Le, {}),
    }),
  });
}
function Bo(e) {
  let { entry: t, gameID: n } = e,
    r = t.handle,
    { onNavigateToScreenshot: i } = J();
  return (0, V.jsx)(k, {
    toolTipContent: C(`#TimelineDialog_ViewScreenshot`),
    direction: `top`,
    bTopmost: !0,
    children: (0, V.jsx)(`div`, {
      className: A(Z, lo),
      onClick: () => {
        r &&
          (M.ReportTrackedAction(`/GameRecording/Tooltip/Screenshot`), i(n, r));
      },
      children: (0, V.jsx)(Ce, {}),
    }),
  });
}
function Vo(e) {
  let { globalMS: t } = e,
    n = U();
  return N(() => n.ConvertGlobaOffsetToRecordingAndRelativeOffset(t))
    ?.strRecordingID
    ? (0, V.jsx)(k, {
        toolTipContent: C(`#TimelineDialog_AddMarker`),
        direction: `top`,
        children: (0, V.jsx)(`div`, {
          className: A(Z, ro),
          onClick: () => {
            (n.AddUserMarkerAtGlobalMS(
              I(t),
              `/GameRecording/AddMarker/Thumbnail`,
              null,
            ),
              n.SetPlaytimeFromGlobalMS(I(t)));
          },
          children: (0, V.jsx)(Te, {}),
        }),
      })
    : null;
}
function Ho(e) {
  let { globalMS: t } = e,
    n = q(),
    r = N(() => n.ConvertGlobalMSToClipOrNone(t)),
    { onNavigateToClip: i } = J();
  return r
    ? (0, V.jsx)(k, {
        toolTipContent: C(`#TimelineDialog_ViewClip`),
        direction: `top`,
        children: (0, V.jsx)(`div`, {
          className: A(Z, io),
          onClick: () => {
            r &&
              (M.ReportTrackedAction(
                `/GameRecording/Tooltip/ViewClip/timeline`,
              ),
              i(r.clipID));
          },
          children: (0, V.jsx)(zt, {}),
        }),
      })
    : null;
}
var Uo = B.memo(function (e) {
    let t = Ti(),
      r = ki(),
      i = q(),
      a = U(),
      o = Mi(),
      s = (0, B.useCallback)(
        (e) => {
          if (!r) return;
          let t = e.currentTarget.getBoundingClientRect(),
            o = n(e.clientX - t.x, 0, t.width),
            s = i.ConvertPXOffsetToGlobalMS(o, !1);
          s && a.SetPlaytimeFromGlobalMS(I(s), void 0, void 0, !0);
        },
        [r, a, i],
      ),
      c = (0, B.useCallback)(
        (e) => {
          if (!r) return;
          let t = e.currentTarget.getBoundingClientRect(),
            a = n(e.clientX - t.x, 0, t.width),
            s = i.ConvertPXOffsetToGlobalMS(a, !1);
          s &&
            (o(e, I(s), !1, {
              bDisableMouseOverlay: !0,
              bForcePopup: !0,
              bAlwaysOnTop: !0,
            }),
            e.preventDefault(),
            e.stopPropagation());
        },
        [r, i, o],
      );
    return (
      ji(`click`, s),
      ji(`contextmenu`, c),
      (0, V.jsx)(Wo, { globalMouseXPX: t.globalMouseXPX.valPX || 0 })
    );
  }),
  Wo = B.memo(function (e) {
    let { globalMouseXPX: t } = e,
      n = Oi(),
      r = q(),
      i = ki(),
      a = N(() => {
        if (r.GetThumbnailComponent()) return r.GetThumbnailPosition();
      }),
      [o, s] = (0, B.useState)(),
      [c, l] = (0, B.useState)();
    return (
      (0, B.useEffect)(() => {
        isNaN(a) ? !c && n && s(t) : s(a);
      }, [c, n, i, t, a]),
      (0, V.jsx)(`div`, {
        className: sa,
        style: { transform: `translateX( calc(${o}px - 50%))` },
        children: (0, V.jsx)(Go, {
          globalPX: o,
          setInteractingWithThumbnail: l,
          bInteractingWithThumbnail: c,
        }),
      })
    );
  });
function Go(e) {
  let {
      globalPX: t,
      setInteractingWithThumbnail: n,
      bInteractingWithThumbnail: r,
    } = e,
    i = q(),
    a = U(),
    o = N(() => a.GetRecordingMode() === `Overlay`),
    s = N(() => i.ConvertPXOffsetToGlobalMS(t, !1)),
    c = N(() => i.GetTimelineParentCtnRef()),
    l = (0, B.useRef)(void 0),
    u = (0, B.useRef)(void 0),
    d = (0, B.useRef)(void 0),
    f = N(() => i.GetThumbnailComponent()),
    p = ki(),
    m = Ve({
      toolTipContent: (0, V.jsx)(ko, {
        globalPX: t,
        ref: l,
        onMouseEnter: () => n(!0),
        onMouseLeave: (e) => n(!1),
      }),
      direction: o ? `bottom` : `top`,
      nDelayShowMS: 0,
      nBodyDistance: 0,
      nAllowOffscreenPx: 0,
    }),
    { setHovered: h, setTarget: g } = m.stateHandlers,
    _ = (0, B.useCallback)(() => {
      (h(!1),
        n(!1),
        d.current && d.current(),
        (d.current = null),
        i.GetAutoScrollPaused() && i.SetAutoScrollPauseTimeout(),
        i.SetThumbnailComponent(null));
    }, [n, h, i]),
    v = (0, B.useCallback)(
      (e, t) => {
        if (!u.current || !l.current) return;
        let n = u.current.getBoundingClientRect(),
          r = n.left,
          i = n.right,
          a = n.top,
          s = n.bottom;
        if (l.current) {
          let e = l.current.getBoundingClientRect();
          o ? (s = e.bottom) : (a = e.top);
        }
        (e <= r || e >= i || t <= a || t >= s) && _();
      },
      [o, _],
    ),
    y = (0, B.useCallback)(
      (e) => {
        let t = i.GetThumbnailComponent();
        (t && t !== G.Highlight) || v(e.clientX, e.clientY);
      },
      [v, i],
    ),
    b = (0, B.useCallback)(
      (e) => {
        v(e.clientX, e.clientY);
      },
      [v],
    );
  (ji(
    `mouseenter`,
    (0, B.useCallback)(() => {
      (h(!0), g(u.current));
      let e = st(u.current);
      e &&
        !d.current &&
        (e.addEventListener(`mousemove`, y),
        e.addEventListener(`mouseup`, b),
        (d.current = () => {
          (e.removeEventListener(`mousemove`, y),
            e.removeEventListener(`mouseup`, b));
        }));
    }, [y, b, h, g]),
  ),
    (0, B.useEffect)(() => {
      let e = (e) => {
        let t = i.GetThumbnailComponent();
        (t && t === G.Playhead) ||
          t === G.RangeLeft ||
          t === G.RangeRight ||
          (l.current && !St(l.current, e.relatedTarget) && _());
      };
      return (
        c && c.addEventListener(`mouseleave`, e),
        () => c && c.removeEventListener(`mouseleave`, e)
      );
    }, [_, c, i]),
    (0, B.useEffect)(() => _, [_]));
  let x = (p || r) && s && !f;
  return (0, V.jsxs)(`div`, {
    ref: u,
    className: ca,
    children: [
      (0, V.jsx)(Sa, { className: A(la, x && `_52Luj95k6TU-`) }),
      !!s && m.tooltip,
    ],
  });
}
var Ko = `hmHZe5aDrq8-`,
  qo = `VE-8JY5P2Qo-`,
  Jo = `bvHF-aIx6oc-`,
  Yo = `EFP0lnhKJeo-`,
  Xo = `MkCCKg4MUdU-`,
  Zo = `_1xOfco9qmxw-`,
  Qo = `fXvcT3pVP7Q-`,
  $o = `_2ytscAh4R6M-`,
  es = 500,
  ts = (0, B.memo)(function () {
    let [e, t] = (0, B.useState)(`none`),
      n = yr(),
      r = _r(),
      i = vr();
    return !n || !r || !i
      ? null
      : (0, V.jsx)(`div`, {
          className: Ko,
          children: (0, V.jsx)(ns, {
            activeControlState: e,
            setActiveControlState: t,
          }),
        });
  }),
  ns = (0, B.memo)(function (e) {
    let { activeControlState: t, setActiveControlState: n } = e,
      [r, i] = (0, B.useState)(),
      [a, o] = (0, B.useState)(),
      s = _r(),
      c = vr(),
      l = q(),
      u = N(() => l.ConvertGlobalMSToGlobalPXOffset(s.valMS)),
      d = N(() => l.ConvertGlobalMSToGlobalPXOffset(c.valMS)),
      f = (0, B.useCallback)(
        (e) => {
          (i(e), l.SetAutoScrollPauseTimeout());
        },
        [l],
      ),
      p = (0, B.useCallback)(
        (e) => {
          (o(e), l.SetAutoScrollPauseTimeout());
        },
        [l],
      ),
      m = (0, B.useCallback)(
        (e) => {
          t === `none` && e.stopPropagation();
        },
        [t],
      ),
      h = (0, B.useCallback)(
        (e) => {
          t === `none` && e.stopPropagation();
        },
        [t],
      );
    return (0, V.jsx)(`div`, {
      className: A(qo, t !== `none` && `r9kdAFASyBY-`),
      onMouseOver: m,
      onMouseOut: h,
      onFocus: m,
      onBlur: h,
      children: (0, V.jsxs)(`div`, {
        className: Zo,
        children: [
          (0, V.jsx)(as, {
            isActive: t === `left`,
            setControlState: n,
            setRangeControlPX: f,
            pxOffset: r,
          }),
          (0, V.jsx)(ds, {
            startOffsetPX: (t === `left` && r) || u,
            endOffsetPX: (t === `right` && a) || d,
            className: Yo,
          }),
          (0, V.jsx)(ss, {
            isActive: t === `right`,
            setControlState: n,
            setRangeControlPX: p,
            pxOffset: a,
          }),
        ],
      }),
    });
  });
function rs(e, t, r) {
  let i = t.GetVisualWindowStartPX() - t.GetTimelineMarginWidth(),
    a = i + t.GetVisualWidth(),
    o = Math.max(0, i + 3),
    s = Math.min(t.GetScrollableWidthPX(), a - 3);
  r(n(e, o, s));
}
function is(e, t, r, i, a, o) {
  let s = (0, B.useRef)(void 0),
    c = (0, B.useRef)(!1),
    l = (0, B.useRef)(void 0),
    u = (0, B.useRef)(void 0),
    d = N(() => t.GetScrollableWidthPX()),
    f = N(() => t.GetScrollWindowWidth());
  (0, B.useEffect)(
    () => () => {
      l.current &&
        (cancelAnimationFrame(l.current),
        (l.current = null),
        (u.current = null));
    },
    [],
  );
  let p = B.useCallback(
    (e, t, r, i, a) => {
      if (a(t))
        (o(n(t.GetVisualWindowStartPX() + r, 0, t.GetScrollableWidthPX())),
          cancelAnimationFrame(l.current),
          (l.current = null),
          (u.current = null));
      else {
        if (
          ((l.current &&= requestAnimationFrame((e) => p(e, t, r, i, a))),
          u.current)
        ) {
          let r = ((e - u.current) / es) * i;
          (t.ScrollBy(r), o((e) => n(e + r, 0, t.GetScrollableWidthPX())));
        }
        u.current = e;
      }
    },
    [o],
  );
  (0, B.useEffect)(() => {
    l.current &&
      (cancelAnimationFrame(l.current), (l.current = null), (u.current = null));
    let m = f * (1 - Sc),
      h = f * Sc,
      g = t.ConvertGlobalMSToGlobalPXOffset(r.valMS),
      _ = t.ConvertGlobalMSToScrollWindowPXOffset(r.valMS);
    if (i.valPX > g) (o(g), a(`right`), t.SetThumbnailComponent(G.RangeRight));
    else {
      if (e.valPX < h && !t.BReachedMinScroll()) {
        if (e.valPX > s.current) c.current = !0;
        else if (e.valPX < s.current || !c.current) {
          let r = Math.min(h, _),
            i = e.valPX - r,
            a = n(Math.abs(i / r), 0, 1) * i;
          ((l.current = requestAnimationFrame((n) =>
            p(n, t, e.valPX, a, t.BReachedMinScroll),
          )),
            (c.current = !1));
        }
        rs(i.valPX, t, o);
      } else if (e.valPX > m && _ > m && !t.BReachedMaxScroll()) {
        if (e.valPX < s.current) c.current = !0;
        else if (e.valPX > s.current || !c.current) {
          let i = (e) => {
              let t = e.ConvertGlobalMSToScrollWindowPXOffset(r.valMS);
              return e.BReachedMaxScroll() || t <= m;
            },
            a = e.valPX - m,
            o = n(Math.abs(a / (f - m)), 0, 1) * a;
          ((l.current = requestAnimationFrame((n) => p(n, t, e.valPX, o, i))),
            (c.current = !1));
        }
        rs(i.valPX, t, o);
      } else o(n(i.valPX, 0, d));
      s.current = e.valPX;
    }
  }, [i.valPX, r.valMS, e.valPX, a, t, o, d, p, f]);
}
var as = (0, B.memo)(function (e) {
  let {
      isActive: t,
      setControlState: n,
      setRangeControlPX: r,
      pxOffset: i,
    } = e,
    a = _r();
  return t
    ? (0, V.jsx)(os, { setControlState: n, setRangeControlPX: r, pxOffset: i })
    : (0, V.jsx)(us, {
        offsetMS: a.valMS,
        direction: `left`,
        setControlState: n,
        setRangeControlPX: r,
      });
});
function os(e) {
  let { setControlState: t, setRangeControlPX: n, pxOffset: r } = e,
    i = br(),
    a = vr(),
    o = q(),
    s = Ei();
  return (
    is(Di(), o, a, s, t, n),
    (0, B.useEffect)(() => {
      isNaN(r) ||
        (o.SetThumbnailPosition(r), i(5, I(o.ConvertPXOffsetToGlobalMS(r))));
    }, [r, i, o]),
    (0, V.jsx)(fs, { offsetPX: r, direction: `left` })
  );
}
var ss = (0, B.memo)(function (e) {
  let {
      isActive: t,
      setControlState: n,
      setRangeControlPX: r,
      pxOffset: i,
    } = e,
    a = vr();
  return t
    ? (0, V.jsx)(cs, { setControlState: n, setRangeControlPX: r, pxOffset: i })
    : (0, V.jsx)(us, {
        offsetMS: a.valMS,
        direction: `right`,
        setControlState: n,
        setRangeControlPX: r,
      });
});
function cs(e) {
  let { setControlState: t, setRangeControlPX: n, pxOffset: r } = e,
    i = xr(),
    a = _r(),
    o = q(),
    s = Ei();
  return (
    ls(Di(), o, a, s, t, n),
    (0, B.useEffect)(() => {
      isNaN(r) ||
        (o.SetThumbnailPosition(r), i(5, I(o.ConvertPXOffsetToGlobalMS(r))));
    }, [r, i, o]),
    (0, V.jsx)(fs, { offsetPX: r, direction: `right` })
  );
}
function ls(e, t, r, i, a, o) {
  let s = (0, B.useRef)(void 0),
    c = (0, B.useRef)(!1),
    l = (0, B.useRef)(void 0),
    u = (0, B.useRef)(void 0),
    d = N(() => t.GetScrollableWidthPX()),
    f = N(() => t.GetScrollWindowWidth());
  (0, B.useEffect)(
    () => () => {
      l.current &&
        (cancelAnimationFrame(l.current),
        (l.current = null),
        (u.current = null));
    },
    [],
  );
  let p = B.useCallback(
    (e, t, r, i, a) => {
      if (a(t))
        (o(n(t.GetVisualWindowStartPX() + r, 0, t.GetScrollableWidthPX())),
          cancelAnimationFrame(l.current),
          (l.current = null),
          (u.current = null));
      else {
        if (
          ((l.current &&= requestAnimationFrame((e) => p(e, t, r, i, a))),
          u.current)
        ) {
          let r = ((e - u.current) / es) * i;
          (t.ScrollBy(r), o((e) => n(e + r, 0, t.GetScrollableWidthPX())));
        }
        u.current = e;
      }
    },
    [o],
  );
  (0, B.useEffect)(() => {
    l.current &&
      (cancelAnimationFrame(l.current), (l.current = null), (u.current = null));
    let m = f * (1 - Sc),
      h = f * Sc,
      g = t.ConvertGlobalMSToGlobalPXOffset(r.valMS),
      _ = t.ConvertGlobalMSToScrollWindowPXOffset(r.valMS);
    if (i.valPX < g) (o(g), a(`left`), t.SetThumbnailComponent(G.RangeLeft));
    else {
      if (e.valPX > m && !t.BReachedMaxScroll()) {
        if (e.valPX < s.current) c.current = !0;
        else if (e.valPX > s.current || !c.current) {
          let r = Math.max(m, _),
            i = e.valPX - r,
            a = n(Math.abs(i / (f - r)), 0, 1) * i;
          ((l.current = requestAnimationFrame((n) =>
            p(n, t, e.valPX, a, t.BReachedMaxScroll),
          )),
            (c.current = !1));
        }
        rs(i.valPX, t, o);
      } else if (
        e.valPX < h &&
        _ < h &&
        e.valPX <= s.current &&
        !t.BReachedMinScroll()
      ) {
        if (e.valPX > s.current) c.current = !0;
        else if (e.valPX < s.current || !c.current) {
          let i = e.valPX - h,
            a = n(Math.abs(i / h), 0, 1) * i,
            o = (e) =>
              e.ConvertGlobalMSToScrollWindowPXOffset(r.valMS) > h ||
              e.BReachedMinScroll();
          ((l.current = requestAnimationFrame((n) => p(n, t, e.valPX, a, o))),
            (c.current = !1));
        }
        rs(i.valPX, t, o);
      } else o(n(i.valPX, 0, d));
      s.current = e.valPX;
    }
  }, [r.valMS, e.valPX, a, t, o, d, f, i.valPX, p]);
}
function us(e) {
  let {
      offsetMS: t,
      direction: n,
      setControlState: r,
      setRangeControlPX: i,
    } = e,
    a = q(),
    o = N(() => a.ConvertGlobalMSToGlobalPXOffset(t));
  (0, B.useEffect)(
    () => (
      i(void 0),
      () => {
        i(o);
      }
    ),
    [o, i],
  );
  let s = (0, B.useCallback)(
      (e) => {
        let t = Dt(e),
          i,
          o,
          s = () => {
            (r(n),
              a.SetThumbnailComponent(
                n === `left` ? G.RangeLeft : G.RangeRight,
              ),
              i());
          };
        (t.addEventListener(`mousemove`, s),
          (i = () => t.removeEventListener(`mousemove`, s)));
        let c = () => {
          (r(`none`), a.SetThumbnailComponent(null), i(), o());
        };
        (t.addEventListener(`mouseup`, c),
          (o = () => t.removeEventListener(`mouseup`, c)));
      },
      [n, r, a],
    ),
    c = (e) => {
      a.SetThumbnailComponent(n === `left` ? G.RangeLeft : G.RangeRight);
    },
    l = (e) => {
      a.SetThumbnailComponent(null);
    };
  return (0, V.jsx)(`div`, {
    className: Jo,
    onMouseDown: s,
    onMouseOver: c,
    onFocus: c,
    onMouseOut: l,
    onBlur: l,
    children: (0, V.jsx)(fs, { offsetPX: o, direction: n }),
  });
}
var ds = (0, B.memo)(function (e) {
    let { startOffsetPX: t, endOffsetPX: n, className: r } = e;
    if (isNaN(t) || isNaN(n)) return null;
    let i = { width: n - t || 0, transform: `translateX(${t}px)` };
    return (0, V.jsx)(`div`, { className: A($o, r), style: i });
  }),
  fs = (0, B.memo)(function (e) {
    let { direction: t, offsetPX: n } = e,
      r = { transform: `translateX( calc( ${n}px - 50%) )` },
      i = q(),
      a = N(() => i.GetThumbnailComponent() === G.Playhead);
    return (0, V.jsx)(`div`, {
      style: r,
      className: A(Qo),
      children: (0, V.jsx)(`div`, {
        className: A(Xo, t === `left` && void 0, a && `o23F9bJf68E-`),
        children: (0, V.jsx)(ps, { innerFill: `#171d25`, direction: t }),
      }),
    });
  });
function ps(e) {
  return (0, V.jsxs)(`svg`, {
    xmlns: `http://www.w3.org/2000/svg`,
    viewBox: `0 0 3 36`,
    fill: `none`,
    style: { transform: `rotate(${e.direction === `right` ? 180 : 0}deg)` },
    children: [
      (0, V.jsx)(`rect`, {
        fill: `currentColor`,
        width: `3`,
        height: `6.00006`,
        transform: `matrix(-1 0 0 1 3 0)`,
      }),
      (0, V.jsx)(`rect`, {
        fill: `currentColor`,
        width: `3`,
        height: `6.00006`,
        transform: `matrix(-1 0 0 1 3 10)`,
      }),
      (0, V.jsx)(`rect`, {
        fill: `currentColor`,
        width: `3`,
        height: `6.00006`,
        transform: `matrix(-1 0 0 1 3 20)`,
      }),
      (0, V.jsx)(`rect`, {
        fill: `currentColor`,
        width: `3`,
        height: `6.00006`,
        transform: `matrix(-1 0 0 1 3 30)`,
      }),
    ],
  });
}
var ms = `peJfRpya9Fs-`,
  hs = 100,
  gs = B.memo(function (e) {
    let t = q(),
      n = N(() => t.GetVisibleWindowRelativeTimelines()),
      r = U().GetRecordingMode(),
      i = [],
      a = ``;
    for (let e of n) {
      let n = t.GetTimeRecorded(e.timelineID),
        r = f(n);
      r != a && (i.push({ timeline: e, strLabel: r }), (a = r));
    }
    for (let e = i.length - 2; e >= 0; e--) {
      let t = i[e];
      i[e + 1].timeline.nVisibleStartPX - t.timeline.nVisibleStartPX >= hs ||
        i.splice(e, 1);
    }
    return (0, V.jsx)(V.Fragment, {
      children: i.map((e) =>
        (0, V.jsx)(
          _s,
          {
            startPX: e.timeline.nVisibleStartPX,
            label: e.strLabel,
            recordingMode: r,
          },
          e.timeline.timelineID,
        ),
      ),
    });
  });
function _s(e) {
  let { label: t, startPX: n, recordingMode: r } = e,
    i = r == Dn.Overlay;
  return (0, V.jsx)(`div`, {
    className: A(ms, i && `r-oc0eIT1Lw-`),
    style: { transform: `translateX(${n}px)` },
    children: t,
  });
}
var vs = `rpb9NP30tgc-`,
  ys = `JCH5UEpUzxo-`,
  bs = (0, B.memo)(function (e) {
    let t = q(),
      n = N(() => t.GetVisibleRecordings());
    return (0, V.jsx)(V.Fragment, {
      children: n.map((e) =>
        (0, V.jsx)(
          xs,
          {
            startPX: e.nStartPX,
            endPX: e.nEndPX,
            isActive: e.bIsActive,
            recordingType: e.recordingType,
          },
          e.recordingID,
        ),
      ),
    });
  });
function xs(e) {
  let { isActive: t, endPX: n, startPX: r, recordingType: i } = e,
    a = { width: n - r || 0, transform: `translateX(${r}px)` },
    o = Cr(),
    s = i === 4,
    c = i === 2;
  return (0, V.jsxs)(V.Fragment, {
    children: [
      (0, V.jsx)(`div`, {
        className: A(
          vs,
          s && `xg0PXeGNr6o-`,
          c && `DlYcvPsKhnQ-`,
          o && `pbiBKOrHy28-`,
        ),
        style: a,
      }),
      t && (0, V.jsx)(Ss, { endPX: n }),
    ],
  });
}
function Ss(e) {
  let { endPX: t } = e,
    n = U(),
    r = q(),
    i = N(() => n.GetRecordingMode() === `Overlay`),
    a = En(n.GetGameID()),
    o = N(() => n.GetIsLiveEdge() && !n.GetHidePlayer()),
    s = N(() => {
      let e = n.GetLiveEdgeBufferWindowStartMS();
      return r.ConvertGlobalMSToGlobalPXOffset(e.valMS);
    });
  if (!i || a !== Tn.BackgroundRecording) return null;
  let c = { width: t - s || 0, transform: `translateX(${s}px)` };
  return (0, V.jsx)(`div`, { className: A(ys, o && `ObPDU8jrJGI-`), style: c });
}
var Cs = `etyWD-mczjA-`,
  ws = (0, B.memo)(function (e) {
    let t = q(),
      n = N(() => t.GetVisibleClips());
    return (0, V.jsx)(V.Fragment, {
      children: n.map((e) =>
        (0, V.jsx)(
          Ts,
          { startPX: e.pxClipStart, endPX: e.pxClipEnd },
          e.clipID,
        ),
      ),
    });
  }),
  Ts = (0, B.memo)(function (e) {
    let { endPX: t, startPX: n } = e,
      r = { width: t - n || 0, transform: `translateX(${n}px)` };
    return (0, V.jsx)(`div`, { className: Cs, style: r });
  }),
  Es = `r7Pr1Bv8r30-`,
  Ds = `V3xSKJyklXQ-`,
  Os = `nT24tktVM-s-`,
  ks = `a9purv61CPI-`,
  As = `O-J-KNmIhN8-`,
  js = `lMpHX8arl8s-`,
  Ms = `hMUPhnvIP90-`,
  Ns = `M5wPU20T76E-`,
  Ps = `H3EDFnaZgvI-`,
  Fs = `iAKyxjjcF38-`,
  Is = `pEzP-JpCCcQ-`,
  Ls = `hBDI48p9XRY-`,
  Rs = `PZt-x5Tu8rg-`,
  zs = `_57e4oWLUba0-`,
  Bs = `diJRy3nTnTM-`;
function Vs() {
  let e = En(U().GetGameID());
  return e === Tn.NotRecording || e === Tn.NotRunning
    ? null
    : (0, V.jsx)(Hs, {});
}
function Hs(e) {
  let t = U(),
    n = N(() => t.GetIsLiveEdge() && !t.GetHidePlayer()),
    r = B.useCallback(() => {
      (t.SetHidePlayer(!1), t.GetGameRecordingVideo().Play());
      let e = t.GetLiveEdgeMS();
      (t.SetPlaytimeFromGlobalMS(e), t.FocusGlobalMS(e));
    }, [t]);
  return (0, V.jsx)(k, {
    className: Rs,
    toolTipContent: C(n ? `#Playback_AtLatest` : `#Playback_JumpToLatest`),
    direction: `bottom`,
    children: (0, V.jsx)(Pe, {
      onClick: r,
      className: A(zs, n && `FuL7350j26I-`),
      children: (0, V.jsx)(be, { className: A(Bs) }),
    }),
  });
}
var Us = (0, B.forwardRef)(function (e, t) {
    let n = q();
    return N(() => !n.BEmpty())
      ? (0, V.jsx)(Gs, { ...e, timelineView: n, ref: t })
      : (0, V.jsx)(Ws, { ref: t });
  }),
  Ws = (0, B.forwardRef)(function (e, t) {
    return (0, V.jsx)(`div`, { ref: t, className: A(Ds, e.className) });
  }),
  Gs = (0, B.forwardRef)(function (e, t) {
    let n = U(),
      { children: r, className: i, timelineView: a, disableZoom: o } = e,
      [s, c] = (0, B.useState)(),
      l = B.useCallback(
        (e) => {
          let t = e.target.getBoundingClientRect();
          (a.SetScrollWindowOffset(t.x), a.SetScrollWindowWidth(t.width), c(t));
        },
        [a],
      ),
      u = ne(l),
      d = B.useCallback(
        (e) => {
          if (e.ctrlKey && !o) {
            let t = s ? (e.clientX - s.x) / s.width : 0.5;
            e.deltaY > 0
              ? a.ZoomOut(e.deltaY / 100, t)
              : a.ZoomIn(-e.deltaY / 100, t);
          } else a.ScrollBy(e.deltaY);
        },
        [o, s, a],
      );
    return (
      tc(n, a),
      (0, V.jsxs)(`div`, {
        ref: t,
        onWheel: d,
        onMouseOver: () => a.SetAutoScrollPaused(!0),
        onFocus: () => {},
        onMouseLeave: () => a.SetAutoScrollPauseTimeout(),
        children: [
          (0, V.jsxs)(`div`, {
            className: Os,
            children: [
              (0, V.jsxs)(`div`, {
                ref: u,
                className: A(Es, i),
                children: [r, (0, V.jsx)(Ks, { timelineView: a })],
              }),
              n.GetRecordingMode() === Dn.Overlay && (0, V.jsx)(Vs, {}),
            ],
          }),
          (0, V.jsx)(`div`, {
            className: Ms,
            children: !n.GetGamepadMode() && (0, V.jsx)(qs, {}),
          }),
        ],
      })
    );
  });
function Ks(e) {
  let { timelineView: t } = e,
    n = N(() => t.GetVisualWindowStartPX()),
    r = N(() => t.BReachedMaxScroll());
  return (0, V.jsxs)(`div`, {
    className: ks,
    children: [
      (0, V.jsx)(`div`, { className: A(As, n === 0 && `geyoRt0NNcM-`) }),
      (0, V.jsx)(`div`, { className: A(js, r && `geyoRt0NNcM-`) }),
    ],
  });
}
function qs() {
  let [e, t] = (0, B.useState)({ scrollBarWidth: 0, scrollBarXOffset: 0 }),
    n = B.useCallback((e) => {
      let n = e.target.getBoundingClientRect();
      t({ scrollBarWidth: n.width, scrollBarXOffset: n.x });
    }, []),
    r = q(),
    i = N(() => r.GetScrollableWidthPX() + 2 * r.GetTimelineMarginWidth()),
    a = N(() => r.GetVisualWidth()),
    o = (0, B.useMemo)(
      () => (a * e.scrollBarWidth) / i || 0,
      [a, e.scrollBarWidth, i],
    ),
    s = ne(n);
  return (0, V.jsxs)(`div`, {
    className: A(
      Ns,
      Math.round(o) === Math.round(e.scrollBarWidth) && `cyfpsKb1Pow-`,
    ),
    ref: s,
    children: [
      (0, V.jsx)(Js, { timelineView: r, scrollSize: e }),
      (0, V.jsx)($s, {
        scrollSize: e,
        timelineView: r,
        timelineWidth: i,
        thumbWidth: o,
      }),
    ],
  });
}
function Js(e) {
  let { timelineView: t, scrollSize: r } = e,
    i = U(),
    a = Ys(t, r),
    o = N(() => t.GetTimelineMarginWidth()),
    s = N(() => t.GetScrollableWidthPX()),
    c = (0, B.useCallback)(
      (e) => {
        let t = e + o;
        return n((t * r.scrollBarWidth) / s, 0, r.scrollBarWidth);
      },
      [r.scrollBarWidth, o, s],
    );
  return (0, V.jsxs)(`div`, {
    className: Ps,
    ...a,
    children: [
      (0, V.jsx)(Xs, {
        timelineView: t,
        playbackCoordinator: i,
        fnConvertGlobalPXToTrackPX: c,
        scrollBarWidth: r.scrollBarWidth,
      }),
      (0, V.jsx)(Qs, { timelineView: t, fnConvertGlobalPXToTrackPX: c }),
    ],
  });
}
function Ys(e, t) {
  let n = (0, B.useRef)(void 0),
    r = (0, B.useRef)(void 0),
    i = N(() => e.GetScrollableWidthPX()),
    a = (0, B.useCallback)(
      (e) => Qt((i * e) / t.scrollBarWidth),
      [t.scrollBarWidth, i],
    ),
    o = (0, B.useCallback)(() => {
      if (!n.current) return;
      let t = e.GetScrollWindowWidth(),
        i = e.GetVisualWindowStartPX() + t / 2;
      if (n.current.valPX > i - t * 0.1 && n.current.valPX < i + t * 0.1)
        return;
      let a = e.GetScrollableWidthPX() * 0.005,
        s = n.current.valPX - i;
      if (Math.abs(s) > a) {
        let t = s > 0 ? a : -a;
        (e.ScrollToOffsetCentered(i + t),
          (r.current = requestAnimationFrame(() => o())));
      } else e.ScrollToOffsetCentered(n.current.valPX);
    }, [e]),
    s = (0, B.useCallback)(
      (e) => {
        ((n.current = a(e.clientX - t.scrollBarXOffset)),
          (r.current = requestAnimationFrame(() => o())));
      },
      [a, o, t.scrollBarXOffset],
    ),
    c = (0, B.useCallback)(() => {
      r.current && cancelAnimationFrame(r.current);
    }, []),
    l = (0, B.useCallback)(
      (e) => {
        n.current = a(e.clientX - t.scrollBarXOffset);
      },
      [a, t.scrollBarXOffset],
    );
  return (
    (0, B.useEffect)(
      () => () => {
        r.current && cancelAnimationFrame(r.current);
      },
      [],
    ),
    { onMouseDown: s, onMouseMove: l, onMouseUp: c, onMouseLeave: c }
  );
}
function Xs(e) {
  let {
      timelineView: t,
      playbackCoordinator: n,
      fnConvertGlobalPXToTrackPX: r,
      scrollBarWidth: i,
    } = e,
    a = N(() => n.GetHidePlayer()),
    o = N(() => {
      let e = n.GetGlobalMSPlaytime();
      if (e && t.BInitialized()) {
        let n = Math.floor(t.ConvertGlobalMSToGlobalPXOffset(e.valMS));
        return r(n);
      }
      return null;
    });
  return o
    ? (0, V.jsx)(`div`, {
        className: Fs,
        onClick: () => {
          let e = n.GetGlobalMSPlaytime();
          (a && (e = n.GetLiveEdgeMS()), t.ScrollToCenteredGlobalMS(e.valMS));
        },
        style: { transform: `translateX(${a ? i : o}px)` },
        children: (0, V.jsx)(Zs, {}),
      })
    : null;
}
function Zs() {
  return (0, V.jsx)(`svg`, {
    width: `52`,
    height: `31`,
    viewBox: `0 0 52 31`,
    fill: `none`,
    xmlns: `http://www.w3.org/2000/svg`,
    children: (0, V.jsx)(`path`, {
      d: `M26 31L51.1147 0.25H0.885263L26 31Z`,
      fill: `#D9D9D9`,
    }),
  });
}
function Qs(e) {
  let { timelineView: t, fnConvertGlobalPXToTrackPX: n } = e,
    r = Cr(),
    i = gr(),
    a = N(() => {
      if (r && t.BInitialized()) {
        let e = Math.floor(
            t.ConvertGlobalMSToGlobalPXOffset(i.nGlobalStartMS.valMS),
          ),
          r = Math.floor(
            t.ConvertGlobalMSToGlobalPXOffset(i.nGlobalEndMS.valMS),
          );
        if (!isNaN(e) && !isNaN(r))
          return { rangeStartPX: n(e), rangeEndPX: n(r) };
      }
      return null;
    });
  return a
    ? (0, V.jsx)(`div`, {
        className: Is,
        onClick: () => {
          t.ScrollToCenteredGlobalMS(i.nGlobalStartMS.valMS);
        },
        style: {
          width: a.rangeEndPX - a.rangeStartPX,
          transform: `translateX(${a.rangeStartPX}px)`,
        },
      })
    : null;
}
function $s(e) {
  let { scrollSize: t, timelineWidth: n, thumbWidth: r, timelineView: i } = e,
    { thumbPositionPX: a, onMouseDown: o, bHiglightThumb: s } = ec(t, n, r, i);
  return (0, V.jsx)(`div`, {
    className: A(Ls, s && `jBCmf-dRAeA-`),
    style: { width: r, transform: `translateX(${a}px)` },
    onMouseDown: o,
  });
}
function ec(e, t, r, i) {
  let [a, o] = (0, B.useState)(!1),
    [s, c] = (0, B.useState)(0),
    l = N(() => {
      let a = i.BInitialized(),
        o = i.GetVisualWindowStartPX();
      return a ? n((o * e.scrollBarWidth) / t, 0, e.scrollBarWidth - r) : 0;
    }),
    [u, d] = (0, B.useState)(!1),
    f = (0, B.useRef)(void 0);
  (0, B.useEffect)(() => {
    if (i.GetAutoScrollPaused())
      return (
        d(!0),
        (f.current = window.setTimeout(() => {
          d(!1);
        }, 500)),
        () => window.clearTimeout(f.current)
      );
  }, [l, i]);
  let p = (0, B.useCallback)(
      (t) => {
        (c(l), o(!0));
        let n = t.nativeEvent.offsetX,
          r = i.GetTimelineParentCtnRef() ?? Dt(t),
          a,
          s,
          u,
          d = (t) => {
            c(t.clientX - e.scrollBarXOffset - n);
          };
        (r.addEventListener(`mousemove`, d),
          (a = () => r.removeEventListener(`mousemove`, d)));
        let f = () => {
          (o(!1), a(), s(), u());
        };
        (r.addEventListener(`mouseup`, f),
          r.addEventListener(`mouseleave`, f),
          (s = () => r.removeEventListener(`mouseup`, f)),
          (u = () => r.removeEventListener(`mouseleave`, f)));
      },
      [l, e.scrollBarXOffset, i],
    ),
    m = (0, B.useMemo)(
      () => (a ? n(s, 0, e.scrollBarWidth - r) : l),
      [s, a, l, e.scrollBarWidth, r],
    );
  return (
    (0, B.useEffect)(() => {
      if (a) {
        let n = (t * m) / e.scrollBarWidth;
        i.ScrollToOffset(n);
      }
    }, [a, e.scrollBarWidth, m, i, t]),
    { thumbPositionPX: m, onMouseDown: p, bHiglightThumb: u }
  );
}
function tc(e, t) {
  let n = N(
    () =>
      !t.GetAutoScrollPaused() &&
      e.GetGameRecordingVideo().BVideoElementPlaying(),
  );
  (0, B.useEffect)(() => {
    if (!n) return () => {};
    let r = !1,
      i = e.GetGlobalMSPlaytime(),
      a = Date.now(),
      o = (n) => {
        let s = Date.now(),
          c = s - a;
        t.ScrollToCenteredGlobalMS(i.valMS + c);
        let l = e.GetGlobalMSPlaytime();
        (l.valMS !== i.valMS && ((i = l), (a = s)),
          r || requestAnimationFrame(o));
      };
    return (requestAnimationFrame(o), () => (r = !0));
  }, [e, t, n]);
}
ie();
var nc = class {
  m_tours = {};
  m_strActiveTour = ``;
  m_storage = void 0;
  m_bReady = !1;
  constructor() {
    a(this);
  }
  async Init(e) {
    if (this.m_storage) return;
    this.m_storage = e;
    let t = await ic(e);
    (Object.keys(t || {}).forEach((e) => {
      let n = !!t[e];
      this.m_tours[e] = { ...(this.m_tours[e] || { stops: {} }), bSeen: n };
    }),
      (this.m_bReady = !0));
  }
  UpdateStop(e, t, n, r) {
    (this.m_tours[e] || (this.m_tours[e] = { bSeen: !1, stops: {} }),
      (this.m_tours[e].stops[t] = { options: n, elem: r }));
  }
  BHasSeenTour(e) {
    return !this.m_bReady || (this.m_tours[e] && this.m_tours[e].bSeen);
  }
  GetTrackedStops(e) {
    return this.m_tours[e]?.stops || {};
  }
  ActivateTour(e) {
    (this.m_strActiveTour &&
      this.m_strActiveTour !== e &&
      this.DismissTour(this.m_strActiveTour),
      (this.m_strActiveTour = e));
  }
  DismissTour(e) {
    this.m_tours[e] &&
      (this.MarkTourSeen(e),
      (this.m_tours[e].bSeen = !0),
      this.m_strActiveTour === e && (this.m_strActiveTour = ``));
  }
  MarkTourSeen(e) {
    return ac(this.m_storage, e, Date.now());
  }
  MarkTourUnseen(e) {
    return ac(this.m_storage, e, void 0);
  }
};
(r([T], nc.prototype, `m_tours`, void 0),
  r([T], nc.prototype, `m_strActiveTour`, void 0),
  r([T], nc.prototype, `m_bReady`, void 0),
  r([O.bound], nc.prototype, `UpdateStop`, null),
  r([O], nc.prototype, `ActivateTour`, null),
  r([O], nc.prototype, `DismissTour`, null));
var rc = `tour_history`;
async function ic(e) {
  let t = await e.GetObject(rc);
  return !t || typeof t != `object` ? {} : t;
}
async function ac(e, t, n) {
  let r = await ic(e);
  return e.StoreObject(rc, { ...r, [t]: n });
}
var oc = new nc();
function sc() {
  let e = ye();
  return (
    (0, B.useEffect)(() => {
      oc.Init(e);
    }, [e]),
    oc
  );
}
function cc(e) {
  let t = sc(),
    { bShowTour: n, stopElems: r } = N(() => ({
      bShowTour: !t.BHasSeenTour(e),
      stopElems: t.GetTrackedStops(e),
    }));
  return {
    bShowTour: n,
    stopElems: r,
    onInteraction: (0, B.useCallback)(() => t.MarkTourSeen(e), [t, e]),
    onDismiss: (0, B.useCallback)(() => t.DismissTour(e), [t, e]),
    onActivate: (0, B.useCallback)(() => t.ActivateTour(e), [t, e]),
    updateStop: t.UpdateStop,
  };
}
function lc(e) {
  let { name: t, tour: n, options: r, children: i } = e,
    { updateStop: a } = cc(n),
    o = (0, B.useCallback)((e) => a(n, t, r, e), [a, n, t]),
    s = B.Children.only(i),
    c = ae(o, s.props.ref);
  return (0, B.cloneElement)(B.Children.only(i), { ref: c });
}
var uc = `ntKPAM1NZ9k-`,
  dc = `JXv-qDT9fmY-`,
  fc = `Rg3Qyz2aIKM-`;
function pc(e) {
  let t = q(),
    n = N(() => t.GetVisibleTimelines());
  return (0, V.jsx)(V.Fragment, {
    children: n.flatMap((e) =>
      e.phaseOffsets.map((t, n) =>
        (0, B.createElement)(mc, {
          ...t,
          timeline: e,
          key: `${e.timelineID}_${n}`,
        }),
      ),
    ),
  });
}
function mc(e) {
  let { timelineOffsetMS: t, nDurationMS: n, phase: r, timeline: i } = e;
  return (0, V.jsxs)(hc, {
    ...e,
    children: [(0, V.jsx)(_c, {}), (0, V.jsx)(gc, {}), (0, V.jsx)(_c, {})],
  });
}
function hc(e) {
  let {
      children: t,
      timeline: n,
      timelineOffsetMS: r,
      nDurationMS: i,
      phase: a,
    } = e,
    o = q(),
    s = U(),
    c = Ei()?.valPX || -1,
    l = Oi(),
    [u] = Ai(),
    {
      pxStart: d,
      pxWidth: f,
      bHighlight: p,
    } = N(() => {
      let e = o.GetPhaseToHighlight();
      return {
        pxStart: o.ConvertGlobalMSToGlobalPXOffset(n.globalOffsetMS + r),
        pxWidth: o.ConvertDurationMSToDeltaPX(i),
        bHighlight:
          e && e[0] === n.timelineID && e[1] === a.background_timeline_offset,
      };
    }),
    m = (l || u) && c >= d && c <= d + f,
    [h, g] = Pn(),
    _ = () => {
      let e = s.GetLoader(),
        t = e.GetTimelineData(n.timelineID),
        i = e.GetTimelineMetadata(n.timelineID),
        a = t.m_rgPhases.find((e) => parseInt(e.time) === r);
      a && g({ entry: a, timeline: i });
    },
    v = () => g(void 0);
  return (0, V.jsx)(`div`, {
    className: A(uc, m && `_7iKrpiRqfb4-`, p && `-VGOLVELQNE-`),
    style: { transform: `translateX( ${d}px )`, width: `${f}px` },
    onMouseOver: _,
    onMouseLeave: v,
    onFocus: _,
    onBlur: v,
    children: t,
  });
}
function gc(e) {
  return (0, V.jsx)(`div`, { className: dc });
}
function _c(e) {
  return (0, V.jsx)(`div`, { className: fc });
}
var vc = `YTX0fQkY6BM-`;
function yc(e) {
  let t = q(),
    n = N(() => t.GetVisibleTimelines());
  return (0, V.jsx)(V.Fragment, {
    children: n.map((e) => (0, V.jsx)(bc, { timeline: e }, e.timelineID)),
  });
}
function bc(e) {
  let { timeline: t } = e,
    n = q(),
    r = N(() => n.GetVisibleTimelineHighlights(t.timelineID) || []),
    i = N(() => n.GetTimelineOffsetMS(t.timelineID)),
    a = t.globalOffsetMS - i;
  return (0, V.jsx)(V.Fragment, {
    children: r
      .filter((e) => Qi(e) === `range_highlight`)
      .map((e) =>
        (0, V.jsx)(
          xc,
          { entry: e, timeline: t, timelineView: n, timelineOffset: a },
          e.id,
        ),
      ),
  });
}
function xc(e) {
  let { timelineView: t, entry: n, timelineOffset: r } = e,
    i = r + parseInt(n.time),
    { pxStart: a, pxWidth: o } = N(() => ({
      pxStart: t.ConvertGlobalMSToGlobalPXOffset(i),
      pxWidth: t.ConvertDurationMSToDeltaPX(parseInt(n.duration)),
    })),
    s = { width: `${o}px`, transform: `translateX( ${a}px )` };
  return (0, V.jsx)(`svg`, {
    className: vc,
    style: s,
    children: (0, V.jsx)(`line`, {
      x1: `0`,
      x2: o,
      y1: `0`,
      y2: `0`,
      fill: `none`,
      stroke: `#ffc82c`,
      "stroke-width": `3`,
      "stroke-dasharray": `3 6`,
      "stroke-dashoffset": `0`,
      "stroke-linecap": `square`,
    }),
  });
}
var Sc = 0.08;
function Cc(e) {
  let {
      loader: t,
      className: n,
      clipSummaries: r,
      refTimelineParentCtn: i,
      disableZoom: a,
    } = e,
    o = N(() => t.BInitialized()),
    s = U();
  if (!o) return (0, V.jsx)(`div`, { className: Xn });
  let c = A(Zn, s.GetGamepadMode() && `xP7qeNW99Qo-`, n);
  return (0, V.jsx)(Ir, {
    loader: t,
    clipSummaries: r,
    playbackCoordinator: s,
    refTimelineParentCtn: i,
    children: (0, V.jsxs)(`div`, {
      className: c,
      dir: `ltr`,
      children: [
        (0, V.jsx)(Ec, {}),
        (0, V.jsx)(Dc, {}),
        (0, V.jsx)(lc, {
          tour: `recording_timeline`,
          name: `timeline`,
          options: { position: `left`, offset: 20 },
          children: (0, V.jsx)(Us, {
            className: Qn,
            disableZoom: a,
            children: (0, V.jsx)(wc, {}),
          }),
        }),
      ],
    }),
  });
}
var wc = (0, B.memo)(function (e) {
  let t = q();
  return N(() => t.BInitialized()) ? (0, V.jsx)(Tc, {}) : null;
});
function Tc() {
  let e = q(),
    t = N(() => e.GetScrollableWidthPX()),
    n = N(() => e.GetVisualWindowStartPX()),
    r = N(() => e.GetTimelineMarginWidth());
  return (0, V.jsxs)(`div`, {
    className: $n,
    style: {
      minWidth: t || 0,
      marginRight: r,
      marginLeft: r,
      transform: `translateX(${-n}px)`,
    },
    children: [
      (0, V.jsx)(Q, {
        id: `recordings`,
        className: nr,
        children: (0, V.jsx)(bs, {}),
      }),
      (0, V.jsx)(Q, {
        id: `clips`,
        className: rr,
        children: (0, V.jsx)(ws, {}),
      }),
      (0, V.jsx)(Q, {
        id: `game_modes`,
        className: ir,
        children: (0, V.jsx)(aa, {}),
      }),
      (0, V.jsx)(Q, {
        id: `date_decorators`,
        className: ar,
        children: (0, V.jsx)(gs, {}),
      }),
      (0, V.jsx)(Q, {
        id: `ticks`,
        className: or,
        children: (0, V.jsx)(Kr, {}),
      }),
      (0, V.jsxs)(wi, {
        children: [
          (0, V.jsx)(Q, {
            id: `highlights`,
            className: sr,
            children: (0, V.jsx)(qi, {}),
          }),
          (0, V.jsx)(Q, {
            id: `range_selection`,
            className: lr,
            children: (0, V.jsx)(ts, {}),
          }),
          (0, V.jsx)(Q, {
            id: `seek_scrub`,
            className: ur,
            children: (0, V.jsx)(Uo, {}),
          }),
          (0, V.jsx)(Q, {
            id: `play_head`,
            className: dr,
            children: (0, V.jsx)(ga, {}),
          }),
          (0, V.jsx)(Q, {
            id: `phases`,
            className: mr,
            children: (0, V.jsx)(pc, {}),
          }),
          (0, V.jsx)(Q, {
            id: `range_highlights`,
            className: cr,
            children: (0, V.jsx)(yc, {}),
          }),
        ],
      }),
    ],
  });
}
function Q(e) {
  let { children: t, id: n, className: r } = e;
  return (0, V.jsx)(`div`, {
    id: n,
    className: A(r, er),
    children: (0, V.jsx)(`div`, { className: tr, children: t }),
  });
}
function Ec(e) {
  let t = U().GetRenderGlyph();
  return t ? t(ve.TRIGGER_LEFT, !1, !1, fr) : null;
}
function Dc(e) {
  let t = U().GetRenderGlyph();
  return t ? t(ve.TRIGGER_RIGHT, !1, !1, pr) : null;
}
var $ = e(v(), 1),
  Oc = class e extends $.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.representation_name || b(e.M()),
        $.Message.initialize(this, t, 0, -1, [11], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            representation_name: { n: 2, br: E.readString, bw: g.writeString },
            horizontal_resolution: {
              n: 3,
              br: E.readUint32,
              bw: g.writeUint32,
            },
            vertical_resolution: { n: 4, br: E.readUint32, bw: g.writeUint32 },
            frame_rate: { n: 5, br: E.readDouble, bw: g.writeDouble },
            bandwidth: { n: 6, br: E.readUint32, bw: g.writeUint32 },
            audio_sample_rate: { n: 7, br: E.readUint32, bw: g.writeUint32 },
            frame_rate_string: { n: 8, br: E.readString, bw: g.writeString },
            codec: { n: 9, br: E.readString, bw: g.writeString },
            audio_channel_config: {
              n: 10,
              br: E.readUint32,
              bw: g.writeUint32,
            },
            segment_info: { n: 11, c: jc, r: !0, q: !0 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= m(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return D(e.M(), t, n);
    }
    static fromObject(t) {
      return w(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new $.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return d(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new $.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      x(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new $.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CMsgVideoGameRecordingRepresentation`;
    }
  },
  kc = class e extends $.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.component_name || b(e.M()),
        $.Message.initialize(this, t, 0, -1, [5], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            component_name: { n: 1, br: E.readString, bw: g.writeString },
            contents: { n: 2, br: E.readUint32, bw: g.writeUint32 },
            segment_size: { n: 3, br: E.readUint32, bw: g.writeUint32 },
            file_type: { n: 4, br: E.readString, bw: g.writeString },
            representations: { n: 5, c: Oc, r: !0, q: !0 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= m(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return D(e.M(), t, n);
    }
    static fromObject(t) {
      return w(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new $.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return d(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new $.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      x(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new $.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CMsgVideoGameRecordingComponent`;
    }
  },
  Ac = class e extends $.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid || b(e.M()),
        $.Message.initialize(this, t, 0, -1, [7], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            steamid: { n: 1, br: E.readUint64String, bw: g.writeUint64String },
            app_id: { n: 2, br: E.readUint32, bw: g.writeUint32 },
            num_segments: { n: 3, br: E.readUint32, bw: g.writeUint32 },
            length_milliseconds: { n: 4, br: E.readUint32, bw: g.writeUint32 },
            segment_duration_timescale: {
              n: 5,
              br: E.readUint32,
              bw: g.writeUint32,
            },
            segment_duration: { n: 6, br: E.readUint32, bw: g.writeUint32 },
            components: { n: 7, c: kc, r: !0, q: !0 },
            start_time_ms: { n: 8, br: E.readUint32, bw: g.writeUint32 },
            start_offset_in_timeline_ms: {
              n: 9,
              br: E.readUint32,
              bw: g.writeUint32,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= m(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return D(e.M(), t, n);
    }
    static fromObject(t) {
      return w(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new $.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return d(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new $.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      x(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new $.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CMsgVideoGameRecordingDef`;
    }
  },
  jc = class e extends $.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.segment_number || b(e.M()),
        $.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            segment_number: { n: 1, br: E.readUint32, bw: g.writeUint32 },
            segment_size_bytes: {
              n: 2,
              br: E.readUint64String,
              bw: g.writeUint64String,
            },
            component_name: { n: 3, br: E.readString, bw: g.writeString },
            representation_name: { n: 4, br: E.readString, bw: g.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= m(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return D(e.M(), t, n);
    }
    static fromObject(t) {
      return w(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new $.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return d(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new $.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      x(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new $.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CVideo_GameRecordingSegmentInfo`;
    }
  },
  Mc = class e extends $.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.segment_info || b(e.M()),
        $.Message.initialize(this, t, 0, -1, [5], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            segment_info: { n: 1, c: jc },
            url_host: { n: 2, br: E.readString, bw: g.writeString },
            url_path: { n: 3, br: E.readString, bw: g.writeString },
            use_https: { n: 4, br: E.readBool, bw: g.writeBool },
            request_headers: { n: 5, c: Nc, r: !0, q: !0 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= m(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return D(e.M(), t, n);
    }
    static fromObject(t) {
      return w(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new $.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return d(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new $.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      x(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new $.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CVideo_GameRecordingSegmentUploadInfo`;
    }
  },
  Nc = class e extends $.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.name || b(e.M()),
        $.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            name: { n: 1, br: E.readString, bw: g.writeString },
            value: { n: 2, br: E.readString, bw: g.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= m(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return D(e.M(), t, n);
    }
    static fromObject(t) {
      return w(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new $.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return d(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new $.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      x(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new $.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CVideo_GameRecordingSegmentUploadInfo_HTTPHeaders`;
    }
  },
  Pc = class e extends $.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.video_manager_clip_id || b(e.M()),
        $.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            video_manager_clip_id: {
              n: 1,
              br: E.readFixed64String,
              bw: g.writeFixed64String,
            },
            video_manager_video_id: {
              n: 2,
              br: E.readFixed64String,
              bw: g.writeFixed64String,
            },
            server_timeline_id: {
              n: 3,
              br: E.readFixed64String,
              bw: g.writeFixed64String,
            },
            manifest_url: { n: 4, br: E.readString, bw: g.writeString },
            duration_ms: { n: 5, br: E.readUint32, bw: g.writeUint32 },
            start_offset_ms: { n: 6, br: E.readUint32, bw: g.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= m(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return D(e.M(), t, n);
    }
    static fromObject(t) {
      return w(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new $.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return d(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new $.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      x(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new $.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CVideoManagerClipID`;
    }
  },
  Fc = class e extends $.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.clip_id || b(e.M()),
        $.Message.initialize(this, t, 0, -1, [9], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            clip_id: {
              n: 1,
              br: E.readFixed64String,
              bw: g.writeFixed64String,
            },
            gameid: { n: 2, br: E.readUint64String, bw: g.writeUint64String },
            date_recorded: { n: 4, br: E.readUint32, bw: g.writeUint32 },
            total_file_size_bytes: {
              n: 7,
              br: E.readUint64String,
              bw: g.writeUint64String,
            },
            video_ids: { n: 9, c: Pc, r: !0, q: !0 },
            owner_steamid: {
              n: 10,
              br: E.readFixed64String,
              bw: g.writeFixed64String,
            },
            upload_complete: { n: 11, br: E.readBool, bw: g.writeBool },
            duration_ms: { n: 12, br: E.readUint32, bw: g.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= m(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return D(e.M(), t, n);
    }
    static fromObject(t) {
      return w(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new $.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return d(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new $.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      x(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new $.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CGameRecordingClip`;
    }
  },
  Ic = class e extends $.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.clip || b(e.M()),
        $.Message.initialize(this, t, 0, -1, [3], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            clip: { n: 2, c: Fc },
            video_def: { n: 3, c: Ac, r: !0, q: !0 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= m(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return D(e.M(), t, n);
    }
    static fromObject(t) {
      return w(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new $.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return d(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new $.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      x(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new $.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CGameRecording_CreateShareClip_Request`;
    }
  },
  Lc = class e extends $.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.clip || b(e.M()),
        $.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= { proto: e, fields: { clip: { n: 1, c: Fc } } }), e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= m(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return D(e.M(), t, n);
    }
    static fromObject(t) {
      return w(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new $.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return d(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new $.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      x(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new $.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CGameRecording_CreateShareClip_Response`;
    }
  },
  Rc = class e extends $.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.clip_id || b(e.M()),
        $.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            clip_id: {
              n: 2,
              br: E.readFixed64String,
              bw: g.writeFixed64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= m(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return D(e.M(), t, n);
    }
    static fromObject(t) {
      return w(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new $.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return d(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new $.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      x(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new $.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CGameRecording_DeleteSharedClip_Request`;
    }
  },
  zc = class e extends $.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), $.Message.initialize(this, e, 0, -1, void 0, null));
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(e, t) {
      return e ? { $jspbMessageInstance: t } : {};
    }
    static fromObject(t) {
      return new e();
    }
    static deserializeBinary(t) {
      let n = new $.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new $.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new $.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CGameRecording_DeleteSharedClip_Response`;
    }
  },
  Bc = class e extends $.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.clip_id || b(e.M()),
        $.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            clip_id: {
              n: 2,
              br: E.readFixed64String,
              bw: g.writeFixed64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= m(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return D(e.M(), t, n);
    }
    static fromObject(t) {
      return w(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new $.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return d(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new $.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      x(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new $.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CGameRecording_GetSingleSharedClip_Request`;
    }
  },
  Vc = class e extends $.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.clip || b(e.M()),
        $.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= { proto: e, fields: { clip: { n: 1, c: Fc } } }), e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= m(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return D(e.M(), t, n);
    }
    static fromObject(t) {
      return w(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new $.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return d(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new $.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      x(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new $.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CGameRecording_GetSingleSharedClip_Response`;
    }
  },
  Hc = class e extends $.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.recording_id || b(e.M()),
        $.Message.initialize(this, t, 0, -1, [4], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            recording_id: {
              n: 1,
              br: E.readUint64String,
              bw: g.writeUint64String,
            },
            component_name: { n: 2, br: E.readString, bw: g.writeString },
            representation_name: { n: 3, br: E.readString, bw: g.writeString },
            segments_to_store: { n: 4, c: jc, r: !0, q: !0 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= m(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return D(e.M(), t, n);
    }
    static fromObject(t) {
      return w(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new $.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return d(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new $.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      x(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new $.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CVideo_BeginGameRecordingSegmentsUpload_Request`;
    }
  },
  Uc = class e extends $.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.segments_needed || b(e.M()),
        $.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            segments_needed: { n: 1, c: Mc, r: !0, q: !0 },
            call_again: { n: 2, br: E.readBool, bw: g.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= m(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return D(e.M(), t, n);
    }
    static fromObject(t) {
      return w(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new $.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return d(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new $.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      x(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new $.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CVideo_BeginGameRecordingSegmentsUpload_Response`;
    }
  },
  Wc = class e extends $.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.recording_id || b(e.M()),
        $.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            recording_id: {
              n: 1,
              br: E.readUint64String,
              bw: g.writeUint64String,
            },
            component_name: { n: 2, br: E.readString, bw: g.writeString },
            representation_name: { n: 3, br: E.readString, bw: g.writeString },
            first_segment_number: { n: 4, br: E.readUint32, bw: g.writeUint32 },
            num_segments: { n: 5, br: E.readUint32, bw: g.writeUint32 },
            upload_result: { n: 6, br: E.readUint32, bw: g.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= m(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return D(e.M(), t, n);
    }
    static fromObject(t) {
      return w(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new $.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return d(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new $.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      x(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new $.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CVideo_CommitGameRecordingSegmentsUpload_Request`;
    }
  },
  Gc = class e extends $.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), $.Message.initialize(this, e, 0, -1, void 0, null));
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(e, t) {
      return e ? { $jspbMessageInstance: t } : {};
    }
    static fromObject(t) {
      return new e();
    }
    static deserializeBinary(t) {
      let n = new $.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new $.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new $.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CVideo_CommitGameRecordingSegmentsUpload_Response`;
    }
  },
  Kc = class e extends $.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.recording_id || b(e.M()),
        $.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            recording_id: {
              n: 1,
              br: E.readUint64String,
              bw: g.writeUint64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= m(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return D(e.M(), t, n);
    }
    static fromObject(t) {
      return w(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new $.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return d(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new $.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      x(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new $.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CVideo_GameRecordingGetNextBatchOfSegmentsToUpload_Request`;
    }
  },
  qc = class e extends $.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.segments_needed || b(e.M()),
        $.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { segments_needed: { n: 1, c: Mc, r: !0, q: !0 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= m(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return D(e.M(), t, n);
    }
    static fromObject(t) {
      return w(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new $.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return d(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new $.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      x(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new $.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CVideo_GameRecordingGetNextBatchOfSegmentsToUpload_Response`;
    }
  },
  Jc = class e extends $.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.recording_id || b(e.M()),
        $.Message.initialize(this, t, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            recording_id: {
              n: 1,
              br: E.readUint64String,
              bw: g.writeUint64String,
            },
            segments_uploaded: { n: 2, c: jc, r: !0, q: !0 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= m(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return D(e.M(), t, n);
    }
    static fromObject(t) {
      return w(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new $.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return d(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new $.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      x(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new $.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CVideo_GameRecordingCommitSegmentUploads_Request`;
    }
  },
  Yc = class e extends $.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), $.Message.initialize(this, e, 0, -1, void 0, null));
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(e, t) {
      return e ? { $jspbMessageInstance: t } : {};
    }
    static fromObject(t) {
      return new e();
    }
    static deserializeBinary(t) {
      let n = new $.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new $.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new $.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CVideo_GameRecordingCommitSegmentUploads_Response`;
    }
  },
  Xc;
(function (e) {
  function t(e, t, n) {
    return e.SendMsg(`GameRecordingClip.CreateShareClip#1`, S(Ic, t, n), Lc, {
      ePrivilege: 1,
    });
  }
  e.CreateShareClip = t;
  function n(e, t, n) {
    return e.SendMsg(`GameRecordingClip.DeleteSharedClip#1`, S(Rc, t, n), zc, {
      ePrivilege: 1,
    });
  }
  e.DeleteSharedClip = n;
  function r(e, t, n) {
    return e.SendMsg(
      `GameRecordingClip.GetSingleSharedClip#1`,
      S(Bc, t, n),
      Vc,
      {
        bConstMethod: !0,
        ePrivilege: 2,
        eWebAPIKeyRequirement: 1,
        rgBrowserAPISites: [`community`],
      },
    );
  }
  e.GetSingleSharedClip = r;
})((Xc ||= {}));
var Zc;
(function (e) {
  function t(e, t, n) {
    return e.SendMsg(
      `VideoClip.BeginGameRecordingSegmentsUpload#1`,
      S(Hc, t, n),
      Uc,
      { ePrivilege: 1 },
    );
  }
  e.BeginGameRecordingSegmentsUpload = t;
  function n(e, t, n) {
    return e.SendMsg(
      `VideoClip.CommitGameRecordingSegmentsUpload#1`,
      S(Wc, t, n),
      Gc,
      { ePrivilege: 1 },
    );
  }
  e.CommitGameRecordingSegmentsUpload = n;
  function r(e, t, n) {
    return e.SendMsg(
      `VideoClip.GetNextBatchOfSegmentsToUpload#1`,
      S(Kc, t, n),
      qc,
      { ePrivilege: 1 },
    );
  }
  e.GetNextBatchOfSegmentsToUpload = r;
  function i(e, t, n) {
    return e.SendMsg(`VideoClip.CommitSegmentUploads#1`, S(Jc, t, n), Yc, {
      ePrivilege: 1,
    });
  }
  e.CommitSegmentUploads = i;
})((Zc ||= {}));
var Qc = `N0YgUOFrVbA-`,
  $c = `_3Eoh-g18Nso-`,
  el = `_4yH-1J11WBI-`,
  tl = `UtiBqyUvEI4-`,
  nl = `_9jWTglZ-prg-`,
  rl = `miEfWFJ-lNg-`;
function il(e) {
  let { previewURL: t } = e,
    [n, r] = B.useState(!1);
  return n
    ? (0, V.jsx)(al, { ...e })
    : (0, V.jsxs)(`div`, {
        className: el,
        onClick: () => {
          r(!0);
        },
        children: [
          (0, V.jsx)(`img`, { className: tl, src: t }),
          (0, V.jsx)(`div`, {
            className: nl,
            children: (0, V.jsx)(Tt, { className: rl }),
          }),
        ],
      });
}
function al(e) {
  let { clipID: t } = e,
    n = sl(t);
  return n.data
    ? (0, V.jsx)(ll, { clip: n.data, mode: Dn.ChatClip })
    : (0, V.jsx)(`div`, { style: { color: `white` }, children: `Loading...` });
}
function ol(e, t) {
  return {
    timeline_id: t.server_timeline_id,
    game_id: e.clip_id,
    date_recorded: e.date_recorded,
    duration_ms: e.duration_ms.toFixed(0),
    recordings: [],
  };
}
function sl(e) {
  let t = ke();
  return he({
    queryKey: [`grclip`, e],
    queryFn: async () => {
      let n = re.Init(Bc);
      n.Body().set_clip_id(e);
      let r = await Xc.GetSingleSharedClip(t, n);
      if (r.GetEResult() != 1)
        throw (
          R(`GetSingleSharedClip failed`),
          r.DEBUG_LogToConsole(),
          Error(`Failed to load clip with result: ${r.GetEResult()}`)
        );
      let i = r.Body().toObject().clip,
        a = [];
      if (i.video_ids.length == 0)
        throw (
          R(`No video ids in clip`, e),
          r.DEBUG_LogToConsole(),
          Error(`No video ids in clip`)
        );
      let o;
      for (let e of i.video_ids)
        ((o && o.timeline_id == e.server_timeline_id) ||
          ((o = ol(i, e)), a.push(o)),
          o.recordings.push({
            recording_id: e.video_manager_video_id,
            start_offset_ms: e.start_offset_ms.toFixed(0),
            duration_ms: e.duration_ms.toFixed(0),
            recording_type: 4,
            cdn_manifest_url: e.manifest_url,
          }));
      return { clip_id: i.clip_id, game_id: i.gameid, timelines: a };
    },
  });
}
function cl(e) {
  let t = B.useMemo(() => Ot(e), [e]),
    n = B.useCallback(
      (t) => {
        for (let n of e.timelines)
          for (let e of n.recordings)
            if (e.recording_id == t) return e.cdn_manifest_url;
      },
      [e],
    );
  return (
    B.useEffect(() => () => t && t.release(), [t]),
    { loader: t.loader, fnGetManifest: n }
  );
}
function ll(e) {
  let { clip: t, mode: n } = e,
    { loader: r, fnGetManifest: i } = cl(t);
  return (0, V.jsx)(V.Fragment, {
    children: (0, V.jsx)(Nn, {
      loader: r,
      fnGetManifest: i,
      mode: n,
      children: (0, V.jsxs)(`div`, {
        className: Qc,
        children: [
          (0, V.jsx)(`div`, {
            className: $c,
            children: (0, V.jsx)(Nl, {
              positionAbsolute: !1,
              autoPlay: n != Dn.ChatClip,
            }),
          }),
          (0, V.jsx)(Cc, { loader: r }),
        ],
      }),
    }),
  });
}
var ul = `KQ-hi7DkQBE-`,
  dl = `_52aYqduz6h4-`,
  fl = `coOj1PrCK88-`,
  pl = `LIhvCT2g-YI-`,
  ml = `bExNzJrLl-M-`,
  hl = `dyICc0VY3A4-`,
  gl = `_6wAbDaUvkxg-`,
  _l = `2000ms`,
  vl = `LaqVy9--mt8-`,
  yl = `lLAtYwwfC6c-`,
  bl = `_4lkIuOprDls-`,
  xl = `fZFkKWffS5M-`,
  Sl = `gtWJUpDp-gM-`,
  Cl = parseInt(_l);
function wl() {
  let e = U(),
    t = N(() => e.GetDisplayHighlightEntry()),
    [n, r] = (0, B.useState)(null),
    i = B.useRef(0);
  return (
    (0, B.useEffect)(() => {
      if (!t?.entry || $t(t.entry) || on(t.entry)) r(null);
      else
        return (
          r(t.entry),
          (i.current = window.setTimeout(
            () => {
              e.SetDisplayHighlightEntry(null);
            },
            t.duration ? t.duration : Cl,
          )),
          () => window.clearTimeout(i.current)
        );
    }, [t, e]),
    n ? (0, V.jsx)(Tl, { entry: n }) : null
  );
}
function Tl(e) {
  let { entry: t } = e,
    n = U(),
    r = N(() => n.GetGameID()),
    i = n.GetGameRecordingVideo(),
    a = N(() => n.GetRecordingID()),
    o = N(() => i.IsInitialized()),
    s = i.GetVideoHeight(),
    c = i.GetVideoWidth(),
    l = a && o && s > 0 && c > 0 ? { height: s, width: c } : {},
    u;
  return (
    Yt(t)
      ? (u = (0, V.jsx)(El, { entry: t, strGameID: r }))
      : F(t)
        ? (u = (0, V.jsx)(
            Dl,
            {
              entry: t,
              strMarkerIcon: t.icon,
              title: t.title ? t.title : C(`#Marker_UserMarker_Title`),
              description: t.description || ``,
            },
            t.id,
          ))
        : en(t)
          ? (u = (0, V.jsx)(
              Dl,
              {
                entry: t,
                strMarkerIcon: t.icon,
                title: C(`#MediaManager_ItemType_Screenshot`),
                description: ``,
              },
              t.id,
            ))
          : Zt(t) &&
            (u = (0, V.jsx)(
              Dl,
              {
                entry: t,
                strMarkerIcon: t.icon,
                title: t.title || ``,
                description: t.description || ``,
              },
              t.id,
            )),
    (0, V.jsx)(`div`, { className: vl, style: l, children: u })
  );
}
function El(e) {
  let { entry: t, strGameID: n } = e,
    r = new _e(n),
    i = se(r.GetAppID(), t.achievement_name);
  return i
    ? (0, V.jsx)(
        Dl,
        {
          entry: t,
          strMarkerIcon: `steam_achievement`,
          title: i.name ?? ``,
          description: i.description ?? ``,
        },
        t.id,
      )
    : null;
}
function Dl(e) {
  let { entry: t, strMarkerIcon: n, title: r, description: i } = e;
  return (0, V.jsx)(`div`, {
    className: yl,
    children: (0, V.jsxs)(`div`, {
      className: bl,
      children: [
        (0, V.jsx)(`div`, {
          className: xl,
          children: (0, V.jsx)(Hn, { entry: t, strMarkerIcon: n }),
        }),
        (0, V.jsxs)(`div`, {
          className: Sl,
          children: [
            r && (0, V.jsx)(`div`, { className: `_2T-PgLx6Dr4-`, children: r }),
            i && (0, V.jsx)(`div`, { className: `bBDKWYyxu48-`, children: i }),
          ],
        }),
      ],
    }),
  });
}
var Ol = `2000ms`,
  kl = `OvcOkaeZMu8-`,
  Al = `_-5QSadyUEvk-`,
  jl = parseInt(Ol);
function Ml() {
  let e = U(),
    t = e.GetGameRecordingVideo(),
    n = N(() => e.GetRecordingID()),
    r = N(() => t.IsInitialized()),
    i = t.GetVideoHeight(),
    a = t.GetVideoWidth(),
    o = n && r && i > 0 && a > 0 ? { height: i, width: a } : {},
    s = B.useRef(0),
    c = N(() => e.GetRelativeTimeForDisplay()),
    l = N(() => e.GetGameRecordingVideo().IsInitialized()),
    u = (0, B.useMemo)(() => {
      if (isNaN(c) || !l) return null;
      let t = e.ConvertGlobalOffsetToTimelineRelativeOffset(c);
      if (t && e.GetIsActiveTimeline(t.strTimelineID)) {
        let n = e.MakeRelativeToTimelineEndIfActive(
          t.strTimelineID,
          t.nTimelineOffsetMS.valMS,
        );
        return h(n / 1e3, !1, !0);
      }
      return null;
    }, [l, c, e]);
  return (
    (0, B.useEffect)(() => {
      if (!isNaN(c))
        return (
          (s.current = window.setTimeout(() => {
            e.ClearRelativeTimeDisplay();
          }, jl)),
          () => window.clearTimeout(s.current)
        );
    }, [c, e]),
    isNaN(c)
      ? null
      : (0, V.jsx)(`div`, {
          className: kl,
          style: o,
          children: (0, V.jsx)(`div`, { className: Al, children: u }, u),
        })
  );
}
function Nl(e) {
  let {
      disableSound: t,
      positionAbsolute: n = !0,
      refVideoResize: r,
      style: i,
      fullscreen: a,
    } = e,
    o = U(),
    s = bn(o.StopPlayback, o.SetVideoElement),
    c = o.GetGameRecordingVideo(),
    l = N(() => o.GetRecordingID()),
    u = N(() => c.GetPlaybackError()),
    d = N(() => o.GetRecordingMode() === `Overlay`),
    f = Pl(),
    p = Cr(),
    m = u || !l,
    h = B.useRef(void 0),
    g = ae(s, r),
    _ = Pi();
  function v() {
    l && o.TogglePlayPause();
  }
  function y() {
    l && a && a.fnToggleFullscreen();
  }
  let b = B.useCallback(
      (e) => {
        m ||
          _(e, { bDisableMouseOverlay: !0, bForcePopup: !0, bAlwaysOnTop: !0 });
      },
      [m, _],
    ),
    x = !oe.IN_STEAMUI && !!e.autoPlay,
    S = A(
      ul,
      m && `_3P0prb9XLTM-`,
      n && `YECphMawhtQ-`,
      p && `gzjiwBe8B5g-`,
      d && `NluAI6IOvZc-`,
      f && `_6MZt8I3nnWM-`,
    );
  return (0, V.jsxs)(`div`, {
    ref: h,
    className: S,
    onClick: v,
    onContextMenu: b,
    style: i,
    onDoubleClick: y,
    children: [
      (0, V.jsx)(`video`, {
        ref: g,
        controls: !1,
        muted: t,
        autoPlay: x,
        playsInline: x,
      }),
      (0, V.jsx)(Rl, { player: c }),
      (0, V.jsx)(Fl, {}),
      (0, V.jsx)(Il, {}),
      (0, V.jsx)(Ll, {}),
      !l && (0, V.jsx)(zl, {}),
      (0, V.jsx)(wl, {}),
      (0, V.jsx)(Ml, {}),
    ],
  });
}
function Pl() {
  let e = U(),
    t = N(() => e.GetGlobalMSPlaytime()),
    { nGlobalEndMS: n, nGlobalStartMS: r } = gr(),
    i = e.GetGameRecordingVideo();
  return N(() => i.GetPlaybackError()) || !t || !r || !n
    ? !1
    : t.valMS >= r.valMS && t.valMS <= n.valMS;
}
function Fl() {
  let e = U(),
    t = Ke.Get().IsDebugLogEnabled(`GR`),
    n = N(() => e.GetPlaybackStats());
  return !t || !n
    ? null
    : (0, V.jsxs)(`div`, {
        className: ml,
        children: [
          (0, V.jsxs)(`div`, {
            children: [
              (0, V.jsx)(`span`, { children: `Average Seek MS: ` }),
              (0, V.jsx)(`span`, { children: n.nMean.toFixed(3) }),
            ],
          }),
          (0, V.jsxs)(`div`, {
            children: [
              (0, V.jsx)(`span`, { children: `StdDev Seek MS: ` }),
              (0, V.jsx)(`span`, { children: n.nStdDev.toFixed(3) }),
            ],
          }),
          (0, V.jsxs)(`div`, {
            children: [
              (0, V.jsx)(`span`, { children: `Slowest Seek MS: ` }),
              (0, V.jsx)(`span`, { children: n.nMax.toFixed(3) }),
            ],
          }),
          (0, V.jsxs)(`div`, {
            children: [
              (0, V.jsx)(`span`, { children: `Fastest Seek MS: ` }),
              (0, V.jsx)(`span`, { children: n.nMin.toFixed(3) }),
            ],
          }),
          (0, V.jsxs)(`div`, {
            children: [
              (0, V.jsx)(`span`, { children: `# Seeks: ` }),
              (0, V.jsx)(`span`, { children: n.nLength }),
            ],
          }),
          (0, V.jsxs)(`div`, {
            children: [
              (0, V.jsx)(`span`, { children: `Last Val: ` }),
              (0, V.jsx)(`span`, { children: n.nLastVal.toFixed(3) }),
            ],
          }),
        ],
      });
}
function Il() {
  let e = Ke.Get().IsDebugLogEnabled(`GR`),
    t = U();
  N(() => {
    t.GetGlobalMSPlaytime();
  });
  let n = So();
  return !e || !n
    ? null
    : (0, V.jsxs)(`div`, {
        className: hl,
        children: [
          (0, V.jsxs)(`div`, {
            children: [
              (0, V.jsx)(`span`, { children: `Avg Thumbnail Load MS: ` }),
              (0, V.jsx)(`span`, { children: n.nMean.toFixed(3) }),
            ],
          }),
          (0, V.jsxs)(`div`, {
            children: [
              (0, V.jsx)(`span`, { children: `StdDev Thumbnail Load MS: ` }),
              (0, V.jsx)(`span`, { children: n.nStdDev.toFixed(3) }),
            ],
          }),
          (0, V.jsxs)(`div`, {
            children: [
              (0, V.jsx)(`span`, { children: `Slowest Thumbnail Load MS: ` }),
              (0, V.jsx)(`span`, { children: n.nMax.toFixed(3) }),
            ],
          }),
          (0, V.jsxs)(`div`, {
            children: [
              (0, V.jsx)(`span`, { children: `Fastest Thumbnail Load MS: ` }),
              (0, V.jsx)(`span`, { children: n.nMin.toFixed(3) }),
            ],
          }),
          (0, V.jsxs)(`div`, {
            children: [
              (0, V.jsx)(`span`, { children: `# Loaded: ` }),
              (0, V.jsx)(`span`, { children: n.nLength }),
            ],
          }),
          (0, V.jsxs)(`div`, {
            children: [
              (0, V.jsx)(`span`, { children: `Last Load: ` }),
              (0, V.jsx)(`span`, { children: n.nLastVal.toFixed(3) }),
            ],
          }),
        ],
      });
}
function Ll() {
  let e = U(),
    t = e.GetGameRecordingVideo(),
    n = t.GetVideoHeight(),
    r = N(() => t.BVideoElementWaiting()),
    i = N(() => t.IsPaused()),
    a = N(() => t.GetPlaybackError()),
    o = N(() => t.IsInitialized());
  return !N(() => e.GetRecordingID()) || (o && !r) || a || i
    ? null
    : (0, V.jsx)(`div`, {
        className: gl,
        style: { height: n },
        children: (0, V.jsx)(ut, {}),
      });
}
function Rl(e) {
  let { player: t } = e,
    n = N(() => t.GetPlaybackError()),
    r = ``;
  switch (n) {
    case yn.DownloadFailed:
    case yn.PlaybackError:
    case yn.MediaTypeError:
      r = `#GameRecording_PlayerError_Generic`;
  }
  return r
    ? (0, V.jsx)(`div`, {
        className: dl,
        children: (0, V.jsx)(`div`, { className: void 0, children: C(r) }),
      })
    : null;
}
function zl() {
  let e = U(),
    t = N(() => e.GetGamepadMode()),
    { onNavigateToClip: n, onNavigateToFAQ: r } = J(),
    i = N(() => e.GetGlobalMSPlaytime()),
    a = e.GetClosestPreviousRecordingForGlobalMS(i),
    o = e.GetClosestNextRecordingForGlobalMS(i),
    s = N(() => e.GetClipsAtGlobalMS(i)),
    c = (0, B.useCallback)(
      (t) => {
        if (a) {
          let n = Math.max(parseInt(a.duration_ms) - 500, 0);
          (e.SetPlaytimeFromRecordingOffset(a.recording_id, n, !0, !0),
            t.stopPropagation());
        }
      },
      [e, a],
    ),
    l = (0, B.useCallback)(
      (t) => {
        o &&
          (e.SetPlaytimeFromRecordingOffset(o.recording_id, 0),
          t.stopPropagation());
      },
      [e, o],
    ),
    u = (0, B.useCallback)(
      (e) => {
        s.length > 0 &&
          (M.ReportTrackedAction(
            `/GameRecording/Tooltip/ViewClip/PlayerNoContent`,
          ),
          n(s[0].strClipID),
          e.stopPropagation());
      },
      [s, n],
    );
  return (0, V.jsxs)(`div`, {
    className: dl,
    children: [
      (0, V.jsx)(`div`, {
        className: fl,
        children: C(`#GameRecording_PlayerNoContent`),
      }),
      (0, V.jsx)(`div`, {
        className: pl,
        children: te(
          `#GameRecording_PlayerNoContentDescription`,
          (0, V.jsx)(Vt, { href: `#`, onClick: r }),
        ),
      }),
      !t &&
        (0, V.jsxs)(`div`, {
          className: `pvmcYqcba9M-`,
          children: [
            (0, V.jsx)(k, {
              direction: `bottom`,
              toolTipContent: C(
                a
                  ? `#GameRecording_PlayerNoContentJumpPrevious_tooltip`
                  : `#GameRecording_PlayerNoContentJumpNoContent_tooltip`,
              ),
              children: (0, V.jsx)(Pe, {
                className: A(`tZ0QBApivQk-`, void 0, !a && `anur1mdo7JE-`),
                onClick: c,
                onActivate: c,
                children: C(`#GameRecording_PlayerNoContentJumpPrevious`),
              }),
            }),
            s.length > 0 &&
              (0, V.jsx)(k, {
                direction: `bottom`,
                toolTipContent: C(
                  `#GameRecording_PlayerNoContentSeeClip_tooltip`,
                ),
                children: (0, V.jsx)(Pe, {
                  onClick: u,
                  onActivate: u,
                  className: A(`tZ0QBApivQk-`, void 0),
                  children: C(`#GameRecording_PlayerNoContentSeeClip`),
                }),
              }),
            (0, V.jsx)(k, {
              direction: `bottom`,
              toolTipContent: C(
                o
                  ? `#GameRecording_PlayerNoContentJumpNext_tooltip`
                  : `#GameRecording_PlayerNoContentJumpNoContent_tooltip`,
              ),
              children: (0, V.jsx)(Pe, {
                className: A(`tZ0QBApivQk-`, void 0, !o && `anur1mdo7JE-`),
                onClick: l,
                onActivate: l,
                children: C(`#GameRecording_PlayerNoContentJumpNext`),
              }),
            }),
          ],
        }),
    ],
  });
}
export { il as default, cl as useTimelineLoaderForCommunityClip };
