/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import {
  At as t,
  It as n,
  Ot as r,
  St as i,
  et as a,
  kt as o,
  l as s,
} from "./chunk~01cfc309bf.js";
import { c, l, s as u, u as d } from "./chunk~cbbb6ae37c.js";
import { n as f } from "./chunk~0111fcd096.js";
import "./chunk~3f4314f3b4.js";
import { n as p } from "./chunk~fc8a9e4879.js";
import {
  $x as m,
  Il as h,
  Qy as g,
  Zu as _,
  eS as v,
  lS as y,
  lx as b,
  nu as x,
  o as S,
  qb as C,
  vx as w,
} from "./main.js";
import { t as T } from "./chunk~10c934b72c.js";
var E = class e {
  constructor() {
    r(this);
  }
  m_mapBroadcasterSteamIDToEvents = new Map();
  m_mapBroadcasterSteamIDData = new Map();
  static GetBBCodeParam(e, t, n = ``) {
    let r = RegExp(`\\W${t}\\W*=\\W*\\"(.*?)\\"`, `gmi`).exec(e);
    return r ? r[1] : n;
  }
  static ParseCalendarEventPresentersFromText(t) {
    let n = /\[\W*speaker(\W[\s\S]*?)\]([\s\S]*?)\[\W*\/speaker\W*\]/gi,
      r = [];
    for (;;) {
      let i = n.exec(t);
      if (i === null) break;
      let a = i[1],
        o = i[2],
        s = e.GetBBCodeParam(a, `steamid`),
        c = {
          steamID: s ? new g(s) : void 0,
          name: e.GetBBCodeParam(a, `name`),
          title: e.GetBBCodeParam(a, `title`),
          company: e.GetBBCodeParam(a, `company`),
          photo: e.GetBBCodeParam(a, `photo`),
          bio: o,
        };
      r.push(c);
    }
    return r;
  }
  static ParseEventModelPresenters(t, n) {
    let r = t.GetDescriptionWithFallback(n) ?? ``;
    return e.ParseCalendarEventPresentersFromText(r);
  }
  static ParseEventAppReferencesFromText(e) {
    let t = /\/\/store\.steampowered\.com\/app\/(\d+)/gi,
      n = new Set();
    for (;;) {
      let r = t.exec(e);
      if (r === null) break;
      let i = r[1];
      n.add(Number(i));
    }
    return n;
  }
  static ParseEventModelAppReferences(t, n) {
    let r = t.GetDescriptionWithFallback(n) ?? ``,
      i = e.ParseEventAppReferencesFromText(r);
    if (t.jsondata?.referenced_appids)
      for (let e of t.jsondata.referenced_appids) i.add(e);
    return i;
  }
  async BuildBroadcasterSteamIDToActiveEventMap(e) {
    let t = f.GetTimeNowWithOverride(),
      n = e.GetCalendarItemsInTimeRange(t - 3600, t);
    for (let e of n.rgCalendarItems)
      p.QueueLoadPartnerEvent(e.clanid, e.unique_id);
    let r = n.rgCalendarItems.map((e) =>
        p.LoadPartnerEventFromClanEventGIDAndClanSteamID(
          g.InitFromClanID(e.clanid, w.EUNIVERSE),
          e.unique_id,
          0,
        ),
      ),
      i = await Promise.all(r),
      a = new Map();
    for (let e of i)
      if (e && !(e.endTime && e.endTime < t))
        for (let t of e.GetBroadcastWhitelistAsSteamIDs()) {
          let n = a.get(t);
          n ? n.push(e) : a.set(t, [e]);
        }
    return a;
  }
  IsBroadcasterAlreadyBound(e, t) {
    let n = this.m_mapBroadcasterSteamIDToEvents.get(e) ?? [],
      r = n.length;
    if ((t ? t.length : 0) != r) return !1;
    for (let e = 0; e < r; e++) if (n[e] != t[e].GID) return !1;
    return !0;
  }
  static BuildSteamIDToPresenterMapFromEventList(t, n) {
    let r = new Map();
    for (let i of t) {
      if (!i) continue;
      let t = e.ParseEventModelPresenters(i, n);
      for (let e of t) e.steamID && r.set(e.steamID.ConvertTo64BitString(), e);
    }
    return r;
  }
  RemoveCachedDataIfNotInMap(e) {
    let t = [];
    (this.m_mapBroadcasterSteamIDToEvents.forEach((n, r) => {
      e.has(r) || t.push(r);
    }),
      t.forEach((e) => {
        (this.m_mapBroadcasterSteamIDData.delete(e),
          this.m_mapBroadcasterSteamIDToEvents.delete(e));
      }));
  }
  static BuildAppIDRefsForEventList(t, n) {
    let r = new Set();
    for (let i of t)
      e.ParseEventModelAppReferences(i, n).forEach((e) => r.add(e));
    return Array.from(r);
  }
  UpdateCachedDataFromEvents(t, n) {
    t.forEach((t, r) => {
      if (this.IsBroadcasterAlreadyBound(r, t)) return;
      let i = {
        m_mapPresenters: e.BuildSteamIDToPresenterMapFromEventList(t, n),
        m_rgAppIDs: e.BuildAppIDRefsForEventList(t, n),
      };
      (this.m_mapBroadcasterSteamIDData.set(r, i),
        this.m_mapBroadcasterSteamIDToEvents.set(
          r,
          t.map((e) => e.GID ?? ``),
        ));
    });
  }
  async SynchronizeEventsWithBroadcasts(e, t) {
    let n = await this.BuildBroadcasterSteamIDToActiveEventMap(e);
    (this.RemoveCachedDataIfNotInMap(n), this.UpdateCachedDataFromEvents(n, t));
  }
  GetPresenterMapForBroadcasterSteamID(e) {
    return this.m_mapBroadcasterSteamIDData.get(e)?.m_mapPresenters;
  }
  GetAppIDListForBroadcasterSteamID(e) {
    return this.m_mapBroadcasterSteamIDData.get(e)?.m_rgAppIDs;
  }
};
C([o], E.prototype, `m_mapBroadcasterSteamIDData`, void 0);
var D = new E(),
  O = e(a()),
  k = e(n()),
  A = class e {
    constructor() {
      r(this);
    }
    giveaway_id = void 0;
    seconds_until_drawing = void 0;
    rtime_start = void 0;
    rtime_end = void 0;
    closed = void 0;
    winner_count = void 0;
    BIsValid() {
      return this.giveaway_id !== void 0 && this.giveaway_id !== null;
    }
    BStarted() {
      return this.BIsValid()
        ? (this.seconds_until_drawing !== void 0 &&
            this.seconds_until_drawing >= 0) ||
            (this.winner_count !== void 0 && this.winner_count > 0)
        : !1;
    }
    clone() {
      let t = new e();
      return (
        (t.giveaway_id = this.giveaway_id),
        (t.seconds_until_drawing = this.seconds_until_drawing),
        (t.rtime_start = this.rtime_start),
        (t.rtime_end = this.rtime_end),
        (t.closed = this.closed),
        (t.winner_count = this.winner_count),
        t
      );
    }
  };
(C([o], A.prototype, `giveaway_id`, void 0),
  C([o], A.prototype, `seconds_until_drawing`, void 0),
  C([o], A.prototype, `rtime_start`, void 0),
  C([o], A.prototype, `rtime_end`, void 0),
  C([o], A.prototype, `closed`, void 0),
  C([o], A.prototype, `winner_count`, void 0));
var j = class e {
  constructor() {
    r(this);
  }
  m_mapGiveawayIDToNextDrawInfo = new Map();
  m_mapGiveawayIDAndInstanceToNextDrawInfo = new Map();
  m_bLoadedFromConfig = !1;
  m_mapNextDrawChangeCallback = new Map();
  GetKey(e, t) {
    return e + `_` + t;
  }
  GetInfoByInstance(e, t) {
    return this.m_mapGiveawayIDAndInstanceToNextDrawInfo.get(this.GetKey(e, t));
  }
  GetNextDrawChangeCallback(e) {
    let t = this.m_mapNextDrawChangeCallback.get(e);
    return (
      t || ((t = new m()), this.m_mapNextDrawChangeCallback.set(e, t)), t
    );
  }
  CopyToGiveaway(e, t) {
    (t.closed != e.closed && (t.closed = e.closed),
      t.giveaway_id != e.giveaway_id && (t.giveaway_id = e.giveaway_id),
      t.rtime_start != e.rtime_start && (t.rtime_start = e.rtime_start),
      t.rtime_end != e.rtime_end && (t.rtime_end = e.rtime_end),
      t.winner_count != e.winner_count && (t.winner_count = e.winner_count),
      t.seconds_until_drawing != e.seconds_until_drawing &&
        (t.seconds_until_drawing = e.seconds_until_drawing));
  }
  async ReloadGiveaway(e, n) {
    if (!e) return null;
    let r = w.STORE_BASE_URL + `prizes/nextdraw/` + e,
      i = { origin: self.origin },
      a = await O.default.get(r, { params: i }),
      o = t(() => {
        let t = this.m_mapGiveawayIDToNextDrawInfo.get(e);
        if (
          (t || ((t = new A()), this.m_mapGiveawayIDToNextDrawInfo.set(e, t)),
          this.CopyToGiveaway(a.data, t),
          n !== void 0)
        ) {
          let t = this.GetKey(e, n),
            r = this.m_mapGiveawayIDAndInstanceToNextDrawInfo.get(t);
          (r ||
            ((r = new A()),
            this.m_mapGiveawayIDAndInstanceToNextDrawInfo.set(t, r)),
            this.CopyToGiveaway(a.data, r));
        }
        return t;
      });
    return (this.GetNextDrawChangeCallback(e).Dispatch(o), o);
  }
  static s_Singleton;
  static Get() {
    return (
      e.s_Singleton || ((e.s_Singleton = new e()), e.s_Singleton.Init()),
      e.s_Singleton
    );
  }
  Init() {
    if (!this.m_bLoadedFromConfig) {
      let e = b(`giveawaynextdraw`, `application_config`);
      if (e && e.giveaway_id) {
        let t = new A();
        (this.CopyToGiveaway(e, t),
          this.m_mapGiveawayIDToNextDrawInfo.set(e.giveaway_id, t));
      }
      this.m_bLoadedFromConfig = !0;
    }
  }
};
(C([o], j.prototype, `m_mapGiveawayIDToNextDrawInfo`, void 0),
  C([i], j.prototype, `CopyToGiveaway`, null));
var M = class e {
  m_intervalID;
  m_intervalCountDownID;
  static s_GlobalInstance = 0;
  m_myInstanceNumber = 0;
  constructor() {
    ((this.m_myInstanceNumber = e.s_GlobalInstance), (e.s_GlobalInstance += 1));
  }
  ClearRefreshInterval() {
    this.m_intervalID &&= (window.clearInterval(this.m_intervalID), void 0);
  }
  ClearCountDown() {
    this.m_intervalCountDownID &&=
      (window.clearInterval(this.m_intervalCountDownID), void 0);
  }
  SetupRefreshDataInterval(e, t) {
    if ((this.ClearRefreshInterval(), !e.closed)) {
      let n =
        e.seconds_until_drawing !== void 0 &&
        e.seconds_until_drawing <= 0 &&
        e.winner_count == 0
          ? 6e4
          : 5e3;
      this.m_intervalID = window.setInterval(t, n);
    }
  }
  SetupCountDown(e, t) {
    e !== void 0 &&
      e > 0 &&
      (this.m_intervalCountDownID = window.setInterval(t, 1e3));
  }
};
(C([v], M.prototype, `ClearRefreshInterval`, null),
  C([v], M.prototype, `ClearCountDown`, null),
  C([v], M.prototype, `SetupRefreshDataInterval`, null),
  C([v], M.prototype, `SetupCountDown`, null));
function N(e, t) {
  let n = j.Get().GetInfoByInstance(e, t.m_myInstanceNumber);
  n &&
    n.seconds_until_drawing !== void 0 &&
    (--n.seconds_until_drawing,
    n.seconds_until_drawing == 0 && t.ClearCountDown());
}
function P(e, t) {
  let n = j.Get().GetInfoByInstance(e, t.m_myInstanceNumber);
  n &&
    n.BIsValid() &&
    n.seconds_until_drawing !== void 0 &&
    n.seconds_until_drawing <= 0 &&
    !n.closed &&
    (t.ClearCountDown(),
    j
      .Get()
      .ReloadGiveaway(e, t.m_myInstanceNumber)
      .then((n) => {
        n && t.SetupCountDown(n.seconds_until_drawing, () => N(e, t));
      }));
}
function F(e) {
  let [t] = (0, k.useState)(new M()),
    n = h();
  (0, k.useEffect)(
    () => (
      j
        .Get()
        .ReloadGiveaway(e, t.m_myInstanceNumber)
        .then((r) => {
          r &&
            (t.SetupRefreshDataInterval(r, () => P(e, t)),
            t.SetupCountDown(r.seconds_until_drawing, () => N(e, t)),
            n());
        }),
      () => {
        (t.ClearRefreshInterval(), t.ClearCountDown());
      }
    ),
    [t, e, n],
  );
  let r = j.Get().GetInfoByInstance(e, t.m_myInstanceNumber),
    [i, a, o] = s(() => [r?.winner_count, r?.closed, r?.seconds_until_drawing]);
  return !r || r.giveaway_id == null || !r.BStarted() || i === void 0
    ? { bLoadingGiveawayInfo: !0 }
    : {
        bLoadingGiveawayInfo: !1,
        winner_count: i,
        closed: a ?? !1,
        seconds_until_drawing: o ?? -1,
      };
}
var I = !1;
function L(e) {
  return !!(e && e.thumbnail_http_address);
}
function R(e, t) {
  if (t || e) {
    let n = t || e;
    return !!(n && z.Get().BIsAppStreaming(n));
  }
  return !1;
}
var z = class e {
  constructor() {
    r(this);
  }
  static s_GlobalStore;
  m_inFlightRequests = new Map();
  m_lookupKeyToEmbedStreamDef = new Map();
  m_lookupStreams = new Map();
  m_playReadyStream = new Map();
  m_bMapHasStartedVideo = new Map();
  m_mapBroadcastChecked = new Map();
  m_pageChatStatus = `hide`;
  m_streamChatStatus = `hide`;
  m_bUserChatExpanded = void 0;
  m_bUserPreferenceHideBroadcastByDefault = void 0;
  m_bCollapsed = void 0;
  m_setStreamChangedListeners = new Set();
  m_bUseFakeData = !1;
  m_onLoadContextCall = new Map();
  BHasStreams(e) {
    let t = this.GetStreams(e);
    return !!(t && t.length > 0);
  }
  AddCallbackOnNewContext(e, t, n) {
    this.m_onLoadContextCall.set(this.GetStreamsLookupKeyFromDef(e), {
      name: t,
      fnCallback: n,
    });
  }
  ClearCallbackOnNewContext(e) {
    this.m_onLoadContextCall.set(this.GetStreamsLookupKeyFromDef(e), null);
  }
  GetPlayReadyStream(e) {
    let t = this.GetStreamsLookupKeyFromDef(e);
    return this.m_playReadyStream.get(t);
  }
  BIsEmbeddedBroadcastHiddenByDefaultUserSettings() {
    return !!this.m_bUserPreferenceHideBroadcastByDefault;
  }
  BIsEmbeddedStreamCollapsed() {
    return !!this.m_bCollapsed;
  }
  SetEmbeddedStreamCollapsed(e) {
    this.m_bCollapsed != e && (this.m_bCollapsed = e);
  }
  GetConcurrentStreams(e) {
    let t = this.GetStreams(e);
    return t ? t.filter((e) => L(e)).length : 0;
  }
  GetChatVisibility() {
    return this.m_pageChatStatus === `remove` ||
      this.m_streamChatStatus === `remove`
      ? `remove`
      : this.m_bUserChatExpanded === void 0
        ? this.m_pageChatStatus === `show`
          ? `show`
          : this.m_pageChatStatus === `hide` ||
              this.m_streamChatStatus === `hide`
            ? `hide`
            : `show`
        : this.m_bUserChatExpanded
          ? `show`
          : `hide`;
  }
  ToggleChatVisibility() {
    let e = this.GetChatVisibility();
    e !== `remove` && (this.m_bUserChatExpanded = e === `hide`);
  }
  DebugDumpContextAndAvailableContext(e) {
    (console.log(`Requested context`, this.GetStreamsLookupKeyFromDef(e)),
      console.log(`Available context count: `, this.m_lookupStreams.size),
      this.m_lookupStreams.forEach((e, t) => {
        console.log(t, e.length);
      }));
  }
  GetStreams(e) {
    let t = this.GetStreamsLookupKeyFromDef(e);
    return this.m_lookupStreams.get(t);
  }
  GetBroadcastURL(e) {
    let t;
    return (
      (t = e.steamid
        ? new g(e.steamid)
        : g.InitFromAccountID(e.accountid, w.EUNIVERSE)),
      w.COMMUNITY_BASE_URL + `broadcast/watch/` + t.ConvertTo64BitString()
    );
  }
  BIsAppStreaming(e) {
    let t = !1;
    return (
      this.m_lookupStreams.forEach((n) => {
        t ||=
          !!n &&
          n.some((t) => T.GetOrCreateBroadcastInfo(t.steamid).m_nAppID === e);
      }),
      t
    );
  }
  GetStreamsForAppID(e) {
    let t = [];
    return (
      this.m_lookupStreams.forEach((n) => {
        n?.forEach((n) => {
          T.GetOrCreateBroadcastInfo(n.steamid).m_nAppID === e && t.push(n);
        });
      }),
      t
    );
  }
  AddStreamChangedListener(e) {
    this.m_setStreamChangedListeners.add(e);
  }
  RemoveStreamChangedListener(e) {
    this.m_setStreamChangedListeners.delete(e);
  }
  async LoadBIsEmbeddedBroadcastHidden(e) {
    if (this.m_bUserPreferenceHideBroadcastByDefault === void 0) {
      let n = b(`broadcastuser`, `application_config`);
      if (!n)
        try {
          let t =
            w.STORE_BASE_URL + `broadcast/ajaxgetuserbroadcastpreferences`;
          n = (await O.default.get(t, { params: {}, cancelToken: e.token }))
            .data;
        } catch (e) {
          (console.log(`LoadBIsEmbeddedBroadcastHidden: ` + _(e).strErrorMsg),
            (n = { bHideStoreBroadcast: !1 }));
        }
      t(() => {
        ((this.m_bUserPreferenceHideBroadcastByDefault = n.bHideStoreBroadcast),
          (this.m_bCollapsed = n.bHideStoreBroadcast));
      });
    }
    return this.BIsEmbeddedBroadcastHiddenByDefaultUserSettings();
  }
  async SetupEmbeddableVOD(e, t) {
    ((this.m_bUseFakeData = !1),
      (this.m_streamChatStatus = `remove`),
      y(!!e.nAppIDVOD, `SetupEmbeddableVOD requires a VOD appid`),
      await x
        .Get()
        .QueueAppRequest(e.nAppIDVOD, {
          include_assets: !0,
          include_trailers: !0,
        }));
    let n = x.Get().GetApp(e.nAppIDVOD),
      r = new l();
    ((r.accountid = 0),
      (r.nAppIDVOD = e.nAppIDVOD),
      (r.default_selection_priority = c.k_ePrimary),
      (r.current_selection_priority = c.k_ePrimary),
      (r.thumbnail_http_address = n?.GetAssets()?.GetHeaderURL() || ``),
      (r.title = n?.GetName() || ``));
    let i = this.GetStreams(e);
    if (
      (y(
        !!i,
        `SetupEmbeddableVOD called before the streams loaded`,
        e.nAppIDVOD,
      ),
      i.unshift(r),
      t)
    ) {
      let t = this.GetStreamsLookupKeyFromDef(e);
      this.m_playReadyStream.set(t, r);
    }
  }
  async HintLoadEmbeddablePreviewStreams(e) {
    let t = {
      eventid: e.event ? e.event.GID : void 0,
      previewAccounts:
        e.bIsPreview && e.accountIDs
          ? e.accountIDs.slice().sort().join(`,`)
          : void 0,
    };
    try {
      let n = await O.default.get(
        w.STORE_BASE_URL + `broadcast/ajaxgetstreamersforpreview`,
        { params: t },
      );
      return this.HandleHintLoadBroadcastResponse(e, n.data);
    } catch (e) {
      let t = _(e);
      console.error(
        `HintLoadEmbeddablePreviewStreams hit error loading: ` + t.strErrorMsg,
        t,
      );
    }
    return [];
  }
  async HintLoadEmbeddableStreams(e) {
    let t = this.MapEmbeddableStreamToRequest(e),
      n = this.GetStreamsLookupKeyFromParam(t),
      r = this.m_inFlightRequests.get(n);
    return (
      r ||
        (this.m_lookupKeyToEmbedStreamDef.set(n, e),
        (r = this.InternalHintLoadEmbeddableStreams(e, t)),
        this.m_inFlightRequests.set(n, r)),
      r
    );
  }
  async InternalHintLoadEmbeddableStreams(e, t) {
    let n = b(`broadcast_available_for_page`, `application_config`);
    if (d(n)) return this.HandleHintLoadBroadcastResponse(e, n);
    try {
      let n = await O.default.get(
        w.STORE_BASE_URL + `broadcast/ajaxgetstreamersforpage`,
        { params: t },
      );
      return this.HandleHintLoadBroadcastResponse(e, n.data);
    } catch (e) {
      let t = _(e);
      console.error(
        `HintLoadEmbeddableStreams hit error loading: ` + t.strErrorMsg,
        t,
      );
    }
    return [];
  }
  async HandleHintLoadBroadcastResponse(e, n) {
    ((this.m_bUseFakeData = !1),
      e.bIsPreview &&
        (n?.filtered?.length > 0
          ? (y(!!e.event, `Broadcast preview requires an event`),
            this.ExtractBroadcastPrioritiesFromPartnerEventForPreview(
              e.event,
              n.filtered,
            ))
          : ((n = {
              filtered: [{}],
              success: 1,
              total_count: 1,
              err_msg: ``,
              broadcast_chat_visibility: `hide`,
            }),
            (this.m_bUseFakeData = !0))),
      n.broadcast_chat_visibility &&
        (this.m_pageChatStatus = n.broadcast_chat_visibility));
    let r = [];
    t(() => {
      n.filtered.forEach((e) => {
        e.steamid ||= g
          .InitFromAccountID(e.accountid, w.EUNIVERSE)
          .ConvertTo64BitString();
        let t = T.GetOrCreateBroadcastInfo(e.steamid),
          n = e.appid ? Number(e.appid) : 7;
        ((t.m_nAppID = n),
          (t.m_strAppId = `` + n),
          e.current_selection_priority === void 0 &&
            (e.current_selection_priority = e.default_selection_priority),
          n != 7 && r.push(n));
      });
    });
    let i = this.GetStreamsLookupKeyFromDef(e);
    if (
      (this.m_lookupStreams.set(i, n.filtered), this.m_onLoadContextCall.has(i))
    ) {
      let e = this.m_onLoadContextCall.get(i);
      e && e.fnCallback();
    }
    let a = this.GetStreams(e) ?? [];
    return (await this.AutoStartVideoStream(e, a), a);
  }
  ExtractBroadcastPrioritiesFromPartnerEventForPreview(e, t) {
    let n = Array.from(e.jsondata.broadcast_whitelist ?? []),
      r = Array.from(e.jsondata.broadcast_priority ?? []),
      i = new Map();
    for (let e = 0; e < n.length && !(e >= r.length); e++) i.set(n[e], u(r[e]));
    t.forEach((e) => {
      let t = Number(e.accountid);
      i.has(t) && (e.current_selection_priority = i.get(t));
    });
  }
  async AutoStartVideoStream(e, t) {
    let n = this.GetStreamsLookupKeyFromDef(e);
    if (this.m_bMapHasStartedVideo.get(n)) return null;
    if (this.m_bUseFakeData) {
      if (!this.m_playReadyStream.get(n)) {
        let e = {
          accountid: 0,
          thumbnail_http_address: ``,
          default_selection_priority: c.k_eGeneral,
          current_selection_priority: c.k_eGeneral,
        };
        this.m_playReadyStream.set(n, e);
      }
      return this.m_playReadyStream;
    }
    return this.PlayFromAvailableStreams(e, t);
  }
  async PlayFromAvailableStreams(e, t, n = !1) {
    let r = new Set();
    for (;;) {
      let i = t.filter((e) => !r.has(e) && (!n || !e.nAppIDVOD)),
        a = this.GetAutoStartStream(i);
      if (!a) return null;
      if (await this.AttemptToPlayStream(e, a)) return a;
      r.add(a);
    }
  }
  async AttemptToPlayStream(e, t) {
    let n = this.GetStreamsLookupKeyFromDef(e),
      r = t.accountid ?? 0;
    if (
      (this.m_bMapHasStartedVideo.set(n, !0),
      this.m_mapBroadcastChecked.has(r) ||
        this.m_mapBroadcastChecked.set(
          r,
          this.InternalAttemptToPlayStream(e, t),
        ),
      t.nAppIDVOD)
    )
      this.m_playReadyStream.set(n, t);
    else {
      let i = await this.m_mapBroadcastChecked.get(r);
      if (i?.success == 1) {
        ((t.steamid = i.steamid),
          this.m_playReadyStream.set(n, t),
          (this.m_streamChatStatus =
            this.GetConcurrentStreams(e) > 1
              ? `hide`
              : (t.broadcast_chat_visibility ?? null)),
          this.m_setStreamChangedListeners.forEach((e) => e(t)));
        let r = T.GetOrCreateBroadcastInfo(t.steamid).m_nAppID;
        H(r, 1, t.snr);
      } else return null;
    }
    return t;
  }
  async InternalAttemptToPlayStream(e, t) {
    this.GetStreamsLookupKeyFromDef(e);
    try {
      let e = w.STORE_BASE_URL + `broadcast/ajaxcheckbroadcast`,
        n = {
          broadcastaccountid: t.accountid,
          viewer_token: T.GetViewerToken(),
          origin: self.origin,
        };
      return (await O.default.get(e, { params: n })).data;
    } catch (e) {
      let t = _(e);
      console.error(`Broadcast.AttemptToPlayStream: ` + t.strErrorMsg, t);
    }
    return null;
  }
  GetAutoStartStream(e) {
    if (!e) return null;
    let t = e.filter((e) => L(e)),
      n = t.reduce((e, t) => Math.max(e, B(t)), 0),
      r = t.filter((e) => B(e) === n);
    return r.length === 0 ? null : r[Math.floor(Math.random() * r.length)];
  }
  MapEmbeddableStreamToRequest(e) {
    return {
      appid: e.appid,
      promotionName: e.bIsPreview ? `preview` : e.promotionName,
      clanid: e.clanid
        ? e.clanid
        : e.event
          ? e.event.clanSteamID.GetAccountID()
          : void 0,
      listid: e.listid,
      subid: e.subid,
      bundleid: e.bundleid,
      eventid: e.event ? e.event.GID : void 0,
      previewAccounts:
        e.bIsPreview && e.accountIDs
          ? e.accountIDs.slice().sort().join(`,`)
          : void 0,
      test: I,
      cc: w.COUNTRY,
      l: w.LANGUAGE,
      hubtype: e.event?.GetContentHubType(),
      hubcategory: e.event?.GetContentHubCategory(),
      hubtagid: e.event?.GetContentHubTag(),
      tabuniqueid: e.tabuniqueid,
      tabfilter: e.tabfilter,
      rt_now_override_test: f.BHasTimeOverride()
        ? f.GetTimeNowWithOverride()
        : void 0,
    };
  }
  GetStreamsLookupKeyFromDef(e) {
    return this.GetStreamsLookupKeyFromParam(
      this.MapEmbeddableStreamToRequest(e),
    );
  }
  GetStreamsLookupKeyFromParam(e) {
    return JSON.stringify(e);
  }
  static Get() {
    return (
      e.s_GlobalStore || ((e.s_GlobalStore = new e()), e.s_GlobalStore.Init()),
      e.s_GlobalStore
    );
  }
  Init() {}
};
(C([o], z.prototype, `m_lookupStreams`, void 0),
  C([o], z.prototype, `m_playReadyStream`, void 0),
  C([o], z.prototype, `m_pageChatStatus`, void 0),
  C([o], z.prototype, `m_streamChatStatus`, void 0),
  C([o], z.prototype, `m_bUserChatExpanded`, void 0),
  C([o], z.prototype, `m_bUserPreferenceHideBroadcastByDefault`, void 0),
  C([o], z.prototype, `m_bCollapsed`, void 0),
  C([i], z.prototype, `HintLoadEmbeddablePreviewStreams`, null),
  C([i], z.prototype, `AttemptToPlayStream`, null));
function B(e) {
  return e.current_selection_priority || c.k_eGeneral;
}
function V(e) {
  e.sort((e, t) =>
    B(e) == B(t)
      ? e.viewer_count == t.viewer_count
        ? (t.accountid ?? 0) - (e.accountid ?? 0)
        : (t.viewer_count ?? 0) - (e.viewer_count ?? 0)
      : B(t) - B(e),
  );
}
async function H(e, t, n) {
  if (e > 0 && e != 7 && n) {
    let r = new URLSearchParams();
    (r.append(`page_action`, `` + t),
      r.append(`snr`, n),
      O.default.post(
        w.STORE_BASE_URL + `ajaxreportproductaction/` + e + `/`,
        r,
      ));
  }
}
var U = new S();
export {
  H as a,
  F as c,
  L as i,
  E as l,
  z as n,
  V as o,
  B as r,
  U as s,
  R as t,
  D as u,
};
