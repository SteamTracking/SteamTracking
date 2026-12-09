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
  xt as s,
} from "./chunk~01cfc309bf.js";
import { z as c } from "./chunk~f57d770d64.js";
import "./chunk~19394a4118.js";
import { t as l } from "./chunk~92931c6310.js";
import { l as u } from "./chunk~e867464c75.js";
import { n as d, t as f } from "./chunk~593a6b8ddc.js";
import {
  $x as p,
  AS as m,
  Fl as h,
  Iu as g,
  Qy as _,
  Ub as v,
  Yb as y,
  Zu as b,
  cx as x,
  eS as S,
  lS as C,
  qb as w,
  rb as T,
  sS as E,
  ux as D,
  vx as O,
} from "./main.js";
function k(e) {
  return window.StoreDefaults ? window.StoreDefaults[e] : void 0;
}
var A = e(n()),
  j = e(a());
function M(e) {
  let [t, n] = (0, A.useState)(() => L.GetClanEventModel(e)),
    r = l(`usePartnerEventByEventGID`);
  return (
    (0, A.useEffect)(() => {
      e &&
        t?.GID != e &&
        (L.Init(),
        L.LoadBatchPartnerEventsByEventGIDsOrAnnouncementGIDs([e], [], r).then(
          (t) => {
            t?.length == 1 && t[0].GID == e && !r.token.reason && n(t[0]);
          },
        ));
    }, [e, t, r]),
    t
  );
}
function N(e, t, n) {
  let [r, i] = (0, A.useState)(t ? L.GetClanEventModel(t) : void 0),
    [a, o] = (0, A.useState)(!!e && !!t),
    [s, c] = (0, A.useState)(),
    [u, d] = (0, A.useState)(1),
    f = l(`usePartnerEventByClanAccountAndEventGID`);
  return (
    (0, A.useEffect)(() => {
      (async () => {
        try {
          if (r?.GID != t && t && e) {
            L.Init();
            let r = _.InitFromClanID(e, O.EUNIVERSE),
              a;
            try {
              a = await L.LoadPartnerEventFromClanEventGIDAndClanSteamID(
                r,
                t,
                0,
                n,
              );
            } catch (e) {
              (c(e?.response?.data?.err_msg),
                d(e?.response?.data?.success || 2));
            }
            f.token.reason || i(a);
          }
        } finally {
          o(!1);
        }
      })();
    }, [e, t, r, n, f]),
    { eventModel: r, bLoading: a, sErrorMessage: s, eResult: u }
  );
}
function P(e) {
  let t = `` + e,
    n = T.GetELanguageFallback(e);
  return (e != n && (t += `_` + n), t);
}
var F = class {
    appid;
    date;
    can_play;
    playtime;
    announcementid;
    constructor(e) {
      (C(
        typeof e.appid == `number`,
        `AJAX updated app returned a non-numeric AppID! Did the PHP change?`,
      ),
        (this.appid = e.appid),
        (this.date = e.date),
        (this.can_play = e.can_play),
        (this.playtime = e.playtime),
        (this.announcementid = e.announcementid));
    }
  },
  I = class {
    constructor(e = !1) {
      (r(this), (this.m_bOnlySummary = e));
    }
    m_bOnlySummary = !1;
    m_mapExistingEvents = new Map();
    m_mapEventUpdateCallback = new Map();
    m_mapAnnouncementBodyToEvent = new Map();
    m_mapClanToGIDs = new Map();
    m_mapAppIDToGIDs = new Map();
    m_mapAdjacentAnnouncementGIDs = new Map();
    m_mapUpdatedApps = new Map();
    m_tsUpdatedAppsQueryTime = 0;
    m_rgQueuedEventsClanIDs = [];
    m_rgQueuedEventsUniqueIDs = [];
    m_rgQueuedEventsForEditFlags = [];
    m_QueuedEventTimeout = new v();
    m_PendingInfoPromise;
    m_PendingInfoResolve;
    m_bLoadedFromConfig = !1;
    Init() {
      if (!this.m_bLoadedFromConfig) {
        let e = k(`PartnerEventStore`);
        this.ValidateStoreDefault(e) &&
          e.forEach((e) => {
            if (e) {
              let t = new _(e.clan_steamid),
                n = this.InsertEventModelFromClanEventData(t, e);
              e.announcement_body &&
                this.m_mapExistingEvents.set(c + e.announcement_body.gid, n);
            }
          });
        let t = D(`partnereventstore`, `application_config`);
        this.ValidateStoreDefault(t) &&
          t.forEach((e) => {
            if (e) {
              let t = new _(e.clan_steamid),
                n = this.InsertEventModelFromClanEventData(t, e);
              e.announcement_body &&
                !this.m_mapExistingEvents.has(
                  `old_announce_` + e.announcement_body.gid,
                ) &&
                this.m_mapExistingEvents.set(c + e.announcement_body.gid, n);
            }
          });
        let n = D(`partnereventadjacents`, `application_config`);
        (this.ValidateAdjacentEvent(n) &&
          n.forEach((e) => {
            e &&
              this.m_mapAdjacentAnnouncementGIDs.set(
                e.announcementGID,
                e.adjacents,
              );
          }),
          (this.m_bLoadedFromConfig = !0));
      }
    }
    ValidateStoreDefault(e) {
      let t = e;
      return t &&
        Array.isArray(t) &&
        t.length > 0 &&
        t[0] &&
        typeof t[0] == `object`
        ? typeof t[0].gid == `string` ||
            (typeof t[0].announcement_body == `object` &&
              typeof t[0].announcement_body.gid == `string`)
        : !1;
    }
    ValidateAdjacentEvent(e) {
      let t = e;
      return t && Array.isArray(t) && t.length > 0 && typeof t[0] == `object`
        ? typeof t[0].announcementGID == `string` &&
            Array.isArray(t[0].adjacents) &&
            (t[0].adjacents.length == 0 || typeof t[0].adjacents[0] == `string`)
        : !1;
    }
    GetPartnerEventChangeCallback(e) {
      let t = this.m_mapEventUpdateCallback.get(e);
      return (
        (t ||=
          (this.m_mapEventUpdateCallback.set(e, new p()),
          this.m_mapEventUpdateCallback.get(e))),
        t
      );
    }
    GetClanEventGIDs(e) {
      return this.m_mapClanToGIDs.get(e.GetAccountID()) || [];
    }
    GetClanEventGIDsForApp(e) {
      return this.m_mapAppIDToGIDs.get(e) || [];
    }
    GetClanEventModel(e) {
      if (e !== void 0) return this.m_mapExistingEvents.get(e);
    }
    BHasClanEventModel(e) {
      return this.m_mapExistingEvents.has(e);
    }
    BHasClanAnnouncementGID(e) {
      if (e === void 0) return !1;
      let t = this.m_mapAnnouncementBodyToEvent.get(e);
      return !!t && this.BHasClanEventModel(t);
    }
    GetClanEventGIDFromAnnouncementGID(e) {
      return this.m_mapAnnouncementBodyToEvent.get(e);
    }
    GetClanEventFromAnnouncementGID(e) {
      if (e === void 0) return;
      let t = this.m_mapAnnouncementBodyToEvent.get(e);
      return t ? this.m_mapExistingEvents.get(t) : void 0;
    }
    DefaultEventSortFunction(e, t) {
      return e.startTime == t.startTime
        ? u(e.GID ?? ``, t.GID ?? ``)
        : (t.startTime ?? 0) - (e.startTime ?? 0);
    }
    RegisterClanEvents(e) {
      if (e)
        for (let t of e) {
          let e = f(t);
          if (!this.m_mapExistingEvents.has(e)) {
            let e = new _(t.clan_steamid);
            this.InsertEventModelFromClanEventData(e, t);
          }
        }
    }
    GetRankedClanEvents(e, t) {
      let n = [],
        r = e
          ? this.GetClanEventGIDs(e)
          : t
            ? this.GetClanEventGIDsForApp(t)
            : void 0;
      if (!r || r.length == 0) return n;
      for (let e of r) {
        let t = this.GetClanEventModel(e);
        t && n.push(t);
      }
      return (n.sort(this.DefaultEventSortFunction), n);
    }
    InsertEventModelFromClanEventData(e, t) {
      let n = d(e, t);
      return (
        this.InsertUniqueEventGID(e.GetAccountID(), n.appid, n.GID),
        this.m_mapExistingEvents.set(n.GID, n),
        n.AnnouncementGID &&
          n.AnnouncementGID.length > 1 &&
          this.m_mapAnnouncementBodyToEvent.set(n.AnnouncementGID, n.GID),
        n
      );
    }
    HelperInitializeNumSalesHeaderArray(e) {
      if ((e.jsondata.sale_num_headers ?? 0) > 1) {
        e.jsondata.localized_per_day_sales_header = [];
        for (let t = 0; t < (e.jsondata.sale_num_headers ?? 0); ++t)
          e.jsondata.localized_per_day_sales_header.push(E([], 32, null));
        e.m_overrideCurrentDay = 0;
      } else e.m_overrideCurrentDay = void 0;
    }
    GetAllClanEvents(e) {
      let t = [];
      return (
        this.m_mapClanToGIDs.has(e.GetAccountID()) &&
          this.m_mapClanToGIDs.get(e.GetAccountID()).forEach((e) => {
            let n = this.m_mapExistingEvents.get(e);
            n && t.push(n);
          }),
        t
      );
    }
    async QueueLoadPartnerEvent(e, t, n) {
      if (this.m_mapExistingEvents.has(t)) return;
      (this.m_rgQueuedEventsClanIDs.push(e),
        this.m_rgQueuedEventsUniqueIDs.push(t),
        this.m_rgQueuedEventsForEditFlags.push(!!n),
        (this.m_PendingInfoPromise ||= new Promise(
          (e) => (this.m_PendingInfoResolve = e),
        )));
      let r = this.m_PendingInfoPromise,
        i = () => {
          let e = this.m_PendingInfoResolve,
            t = this.m_rgQueuedEventsClanIDs,
            n = this.m_rgQueuedEventsUniqueIDs,
            r = this.m_rgQueuedEventsForEditFlags;
          ((this.m_PendingInfoPromise = void 0),
            (this.m_rgQueuedEventsClanIDs = []),
            (this.m_rgQueuedEventsUniqueIDs = []),
            (this.m_rgQueuedEventsForEditFlags = []),
            this.InternalLoadPartnerEventList(t, n, r).then(() => e?.()));
        };
      return (
        this.m_rgQueuedEventsClanIDs.length >= 30
          ? (this.m_QueuedEventTimeout.Cancel(), i())
          : this.m_QueuedEventTimeout.IsScheduled() ||
            this.m_QueuedEventTimeout.Schedule(50, i),
        r
      );
    }
    async InternalLoadPartnerEventList(e, t, n) {
      let r = n.some((e) => e),
        i =
          O.STORE_BASE_URL +
          (r
            ? `events/ajaxgeteventdetailsforedit/`
            : `events/ajaxgeteventdetails/`),
        a = P(m(O.LANGUAGE)),
        o = {
          clanid_list: e.join(`,`),
          uniqueid_list: t.join(`,`),
          lang_list: a,
          origin: self.origin,
        };
      try {
        let e = await j.default.get(i, { params: o, withCredentials: r });
        this.RegisterClanEvents(e.data.events);
      } catch (e) {
        let t = b(e);
        console.error(`GetEventDetails hit error ` + t.strErrorMsg, t);
      }
    }
    async LoadAdjacentPartnerEvents(e, t, n, r, i, a, o) {
      return this.InternalLoadAdjacentPartnerEvents(
        e,
        void 0,
        t,
        n,
        r,
        i,
        a,
        o,
      );
    }
    async LoadAdjacentPartnerEventsByAnnouncement(e, t, n, r, i, a, o) {
      return this.InternalLoadAdjacentPartnerEvents(
        void 0,
        e,
        t,
        n,
        r,
        i,
        a,
        o,
      );
    }
    async LoadAdjacentPartnerEventsByEvent(e, t, n, r, i, a, o) {
      let s = t || e.clanSteamID;
      return e.bOldAnnouncement
        ? this.InternalLoadAdjacentPartnerEvents(
            void 0,
            e.AnnouncementGID,
            s,
            n,
            r,
            i,
            a,
            o,
          )
        : this.InternalLoadAdjacentPartnerEvents(
            e.GID,
            e.AnnouncementGID,
            s,
            n,
            r,
            i,
            a,
            o,
          );
    }
    async InternalLoadAdjacentPartnerEvents(e, n, r, i, a, o, s, c) {
      let l = [];
      if (!n || !this.m_mapAdjacentAnnouncementGIDs.has(n)) {
        let u = O.STORE_BASE_URL + `events/ajaxgetadjacentpartnerevents/`,
          d = P(m(O.LANGUAGE));
        s?.only_summaries &&
          !this.m_bOnlySummary &&
          (C(
            this.m_bOnlySummary,
            `Only Summary: Incorrect parameter passed in, unsetting`,
          ),
          (s.only_summaries = void 0));
        let p = {
          clan_accountid: r ? r.GetAccountID() : void 0,
          appid: i,
          count_before: a,
          count_after: o,
          gidevent: e,
          gidannouncement: n,
          lang_list: d,
          rtime_oldestevent: s ? s.rtime_oldestevent : void 0,
          require_tags: s && s.require_tags ? s.require_tags.join(`,`) : void 0,
          exclude_tags: s && s.exclude_tags ? s.exclude_tags.join(`,`) : void 0,
          require_no_tags: s ? s.require_no_tags : void 0,
          event_type_filter:
            s && s.event_type_filter ? s.event_type_filter.join(`,`) : void 0,
          exclude_event_types:
            s && s.exclude_event_types
              ? s.exclude_event_types.join(`,`)
              : void 0,
          only_summaries: s && !!s.only_summaries,
          origin: self.origin,
        };
        try {
          let a = await j.default.get(u, { params: p, cancelToken: c?.token });
          if (a?.data?.success == 1)
            t(() => {
              for (let e of a.data.events) {
                let t = f(e);
                if (!this.m_mapExistingEvents.has(t)) {
                  let t = new _(e.clan_steamid);
                  this.InsertEventModelFromClanEventData(r || t, e);
                }
                l.push(this.m_mapExistingEvents.get(t));
              }
              if (l.length == 0) {
                if (e && this.BHasClanEventModel(e))
                  this.m_mapExistingEvents.get(e) &&
                    l.push(this.m_mapExistingEvents.get(e));
                else if (n && this.BHasClanAnnouncementGID(n)) {
                  let e = this.GetClanEventFromAnnouncementGID(n);
                  e && l.push(e);
                }
              }
            });
          else {
            let e = b(a?.data);
            console.error(
              `LoadAdjacentPartnerEvents Success but empty response:` +
                i +
                ` clanAccount:` +
                (r ? r.GetAccountID() : 0) +
                ` ` +
                e.strErrorMsg,
              e,
            );
          }
        } catch (e) {
          let t = b(e);
          t.errorCode == 42
            ? console.warn(
                `LoadAdjacentPartnerEvents found no group for appid:` +
                  i +
                  ` clanAccount:` +
                  (r ? r.GetAccountID() : 0) +
                  ` ` +
                  t.strErrorMsg,
              )
            : t.errorCode != 52 &&
              console.error(
                `LoadAdjacentPartnerEvents hit error on appid:` +
                  i +
                  ` clanAccount:` +
                  (r ? r.GetAccountID() : 0) +
                  ` ` +
                  t.strErrorMsg,
                t,
              );
        }
      } else {
        let e = this.m_mapAdjacentAnnouncementGIDs.get(n),
          t = [];
        (e?.forEach((e) => {
          if (this.m_mapAnnouncementBodyToEvent.has(e)) {
            let t = this.m_mapAnnouncementBodyToEvent.get(e);
            t &&
              this.m_mapExistingEvents.get(t) &&
              l.push(this.m_mapExistingEvents.get(t));
          } else t.push(e);
        }),
          t.length > 0 &&
            (
              await this.LoadBatchPartnerEventsByEventGIDsOrAnnouncementGIDs(
                void 0,
                t,
                c,
              )
            ).forEach((e) => l.push(e)));
      }
      return l;
    }
    async LoadPartnerEventsPageable(e, n, r = 0, i = 0, a) {
      let o = [],
        s = O.STORE_BASE_URL + `events/ajaxgetpartnereventspageable/`,
        c = {
          clan_accountid: e ? e.GetAccountID() : void 0,
          appid: n,
          offset: r,
          count: i,
          l: O.LANGUAGE,
          origin: self.origin,
          exclude_tags: a && a.length > 0 ? a?.join(`,`) : void 0,
        };
      try {
        let e = await j.default.get(s, { params: c });
        t(() => {
          for (let t of e.data.events) {
            let e = f(t);
            if (!this.m_mapExistingEvents.has(e)) {
              let e = new _(t.clan_steamid);
              this.InsertEventModelFromClanEventData(e, t);
            }
            o.push(this.m_mapExistingEvents.get(e));
          }
        });
      } catch (e) {
        console.error(`LoadClanEventInDateRange hit error ` + b(e).strErrorMsg);
      }
      return o;
    }
    async GetBestEventsForCurrentUser(e, n, r) {
      let i = [],
        a = {
          l: O.LANGUAGE,
          include_steam_blog: !0,
          filter_to_played_within_days: e,
          include_only_game_updates: n,
        },
        o = O.STORE_BASE_URL + `events/ajaxgetbesteventsforuser`,
        s = await j.default.get(o, {
          params: a,
          withCredentials: !0,
          cancelToken: r ? r.token : void 0,
        });
      if (!s.data?.events) {
        let e = s.data?.err_msg || ``;
        throw Error(`GetBestEventsForCurrentUser request failed (${e})`);
      }
      return (
        t(() => {
          for (let e of s.data.events) {
            let t = f(e);
            if (!this.m_mapExistingEvents.has(t)) {
              let t = new _(e.clan_steamid);
              this.InsertEventModelFromClanEventData(t, e);
            }
            let n = {
              nAppPriority: e.nAppPriority,
              bPossibleTakeOver: e.bPossibleTakeOver,
              event: this.m_mapExistingEvents.get(t),
            };
            i.push(n);
          }
        }),
        i
      );
    }
    async LoadImportantEventsAroundToday(e, n, r, i, a, o) {
      let s = [],
        c = [];
      (c.push({ priority: 0, appids: n }),
        r && c.push({ priority: 1, appids: r }),
        i && c.push({ priority: 2, appids: i }));
      let l = {
          count: e,
          strAppIDPriority: JSON.stringify({ prioritized_apps: c }),
          filterToEventTypes: o ? o.toString() : ``,
          l: O.LANGUAGE,
        },
        u = O.STORE_BASE_URL + `events/ajaxgettodayboundedevents`,
        d = await j.default.get(u, {
          params: l,
          withCredentials: !0,
          cancelToken: a.token,
        });
      return (
        t(() => {
          for (let e of d.data.events) {
            let t = f(e);
            if (!this.m_mapExistingEvents.has(t)) {
              let t = new _(e.clan_steamid);
              this.InsertEventModelFromClanEventData(t, e);
            }
            s.push(this.m_mapExistingEvents.get(t));
          }
        }),
        s
      );
    }
    InsertUniqueEventGID(e, t, n) {
      let r = this.m_mapClanToGIDs.get(e);
      r ||= (this.m_mapClanToGIDs.set(e, []), this.m_mapClanToGIDs.get(e));
      let i = this.m_mapAppIDToGIDs.get(t);
      ((i ||= (this.m_mapAppIDToGIDs.set(t, []), this.m_mapAppIDToGIDs.get(t))),
        r.indexOf(n) == -1 && (r.push(n), i.push(n)));
    }
    ResetModel() {}
    async DeleteClanEvent(e, t) {
      this.m_mapExistingEvents.has(t) &&
        (this.m_mapExistingEvents.get(t).deleteInProgress = !0);
      let n = new URLSearchParams();
      (n.append(`sessionid`, x()),
        n.append(`bDelete`, `1`),
        n.append(`gid`, t));
      let r = await j.default.post(
        O.COMMUNITY_BASE_URL +
          `/gid/` +
          e.ConvertTo64BitString() +
          `/ajaxcreateupdatedeletepartnerevents/`,
        n,
      );
      return (this.RemoveGIDFromList(e, t), r.data);
    }
    RemoveGIDFromList(e, t) {
      if (
        (this.m_mapExistingEvents.delete(t),
        this.m_mapClanToGIDs.has(e.GetAccountID()))
      ) {
        let n = this.m_mapClanToGIDs.get(e.GetAccountID()),
          r = n.indexOf(t);
        r >= 0 && n.splice(r, 1);
      }
    }
    FlushEventFromCache(e, t) {
      if (
        (e &&
          this.m_mapExistingEvents.has(e) &&
          ((t ||= this.m_mapExistingEvents.get(e).AnnouncementGID),
          this.m_mapExistingEvents.delete(e)),
        t &&
          (this.m_mapExistingEvents.has(`old_announce_` + t) &&
            this.m_mapExistingEvents.delete(c + t),
          this.m_mapAnnouncementBodyToEvent.has(t)))
      ) {
        let e = this.m_mapAnnouncementBodyToEvent.get(t);
        (e &&
          this.m_mapExistingEvents.has(e) &&
          this.m_mapExistingEvents.delete(e),
          this.m_mapAnnouncementBodyToEvent.delete(t));
      }
    }
    async InternalLoadPartnerEventFromClanEventOrClanAnnouncementGID(
      e,
      t,
      n,
      r,
      i,
      a = !1,
    ) {
      let o = P(a ? 0 : m(O.LANGUAGE)),
        s = {
          appid: t,
          clan_accountid: e ? e.GetAccountID() : void 0,
          announcement_gid: r,
          event_gid: n,
          lang_list: o,
          last_modified_time: i || 0,
          origin: self.origin,
          for_edit: a,
          only_summary: this.m_bOnlySummary,
        },
        c = null,
        l = null;
      if (a) {
        let n = y();
        (n === `community`
          ? ((l = O.COMMUNITY_BASE_URL),
            (l += e ? `gid/` + e.ConvertTo64BitString() : `ogg/` + t),
            (l += `/`))
          : (l =
              n === `partner`
                ? O.PARTNER_BASE_URL + `sales/`
                : O.STORE_BASE_URL + `events/`),
          (l += `ajaxgetpartnereventforedit`),
          (c = { params: s, withCredentials: !0 }));
      } else
        ((l = O.STORE_BASE_URL + `events/ajaxgetpartnerevent`),
          (c = { params: s, withCredentials: !1 }));
      try {
        let e = await j.default.get(l, c);
        if (e.data.success !== 1) return;
        let t = e.data.event,
          n = f(t);
        if (
          !this.m_mapExistingEvents.has(n) ||
          (this.m_mapExistingEvents.get(n).rtime32_last_modified ?? 0) <
            (t.rtime32_last_modified ?? 0) ||
          (this.m_mapExistingEvents.get(n).rtime32_moderator_reviewed ?? 0) <
            (t.rtime_mod_reviewed ?? 0)
        ) {
          C(t.clan_steamid, `ClanSteamID is missing from data we received`);
          let e = new _(t.clan_steamid);
          this.InsertEventModelFromClanEventData(e, t);
        }
        return this.m_mapExistingEvents.get(n);
      } catch {
        return;
      }
    }
    async InternalLoadPartnerEventFromClanEventOrClanAnnouncementGIDCached(
      e,
      t,
      n,
      r,
      i,
      a,
    ) {
      if (n && this.m_mapExistingEvents.has(n))
        return this.m_mapExistingEvents.get(n);
      if (r) {
        if (this.m_mapExistingEvents.has(`old_announce_` + r))
          return this.m_mapExistingEvents.get(c + r);
        if (this.m_mapAnnouncementBodyToEvent.has(r)) {
          let e = this.m_mapAnnouncementBodyToEvent.get(r);
          if (e && this.m_mapExistingEvents.has(e))
            return this.m_mapExistingEvents.get(e);
        }
      }
      return this.InternalLoadPartnerEventFromClanEventOrClanAnnouncementGID(
        e,
        t,
        n,
        r,
        i,
        a,
      );
    }
    async LoadPartnerEventFromAnnoucementGID(e, t, n, r) {
      return this.InternalLoadPartnerEventFromClanEventOrClanAnnouncementGIDCached(
        void 0,
        e,
        void 0,
        t,
        n,
        r,
      );
    }
    async LoadPartnerEventFromAnnoucementGIDAndClanSteamID(e, t, n, r) {
      return this.InternalLoadPartnerEventFromClanEventOrClanAnnouncementGIDCached(
        e,
        void 0,
        void 0,
        t,
        n,
        r,
      );
    }
    async LoadPartnerEventFromClanEventGID(e, t, n, r) {
      return this.InternalLoadPartnerEventFromClanEventOrClanAnnouncementGIDCached(
        void 0,
        e,
        t,
        void 0,
        n,
        r,
      );
    }
    async LoadPartnerEventFromClanEventGIDAndClanSteamID(e, t, n, r) {
      return this.InternalLoadPartnerEventFromClanEventOrClanAnnouncementGIDCached(
        e,
        void 0,
        t,
        void 0,
        n,
        r,
      );
    }
    async LoadPartnerEventGeneric(e, t, n, r, i) {
      return this.InternalLoadPartnerEventFromClanEventOrClanAnnouncementGIDCached(
        e,
        t,
        n,
        r,
        i,
      );
    }
    async LoadHiddenPartnerEvent(e, t) {
      return this.InternalLoadPartnerEventFromClanEventOrClanAnnouncementGID(
        e,
        void 0,
        t,
        void 0,
        0,
        !0,
      );
    }
    async LoadHiddenPartnerEventByAnnouncementGID(e, t) {
      return this.InternalLoadPartnerEventFromClanEventOrClanAnnouncementGID(
        e,
        void 0,
        void 0,
        t,
        0,
        !0,
      );
    }
    async HintLoadImportantUpdates() {
      let e = s(36e5);
      if (e != this.m_tsUpdatedAppsQueryTime) {
        this.m_tsUpdatedAppsQueryTime = e;
        let n = { page: 1, numPerPage: 500, includeAnnouncements: !1 },
          r = O.STORE_BASE_URL + `updated/ajaxgetmyappsraw`,
          i = await j.default.get(r, { params: n, withCredentials: !0 });
        i.data.apps &&
          i.data.apps.length > 0 &&
          t(() => {
            let e = new Map(i.data.apps?.map((e) => [e.appid, new F(e)]));
            this.m_mapUpdatedApps = e;
          });
      }
      return this.m_mapUpdatedApps;
    }
    GetAppImportantUpdate(e) {
      return (
        this.HintLoadImportantUpdates().catch((e) => {
          console.log(`UpdatedApps failed to load: `, e.response?.data);
        }),
        this.m_mapUpdatedApps && this.m_mapUpdatedApps.get(e)
      );
    }
    async LoadClanEventLocalizationFromAnnouncementGID(e, t) {
      let n =
        O.COMMUNITY_BASE_URL +
        `gid/` +
        e.ConvertTo64BitString() +
        `/announcements/ajaxgetlocalization/` +
        t;
      return (await j.default.get(n)).data.localization;
    }
    async LoadBatchPartnerEventsByEventGIDsOrAnnouncementGIDs(e, n, r) {
      let i = [],
        a = O.STORE_BASE_URL + `events/ajaxgetbatchedpartnerevent/`,
        o = P(m(O.LANGUAGE)),
        s = null,
        c = null;
      if (e) {
        let t = [];
        (e.forEach((e) => {
          this.m_mapExistingEvents.has(e)
            ? i.push(this.m_mapExistingEvents.get(e))
            : t.push(e);
        }),
          t.sort(),
          (s = t));
      }
      if (n) {
        let e = [];
        (n.forEach((t) => {
          if (
            this.m_mapAnnouncementBodyToEvent.has(t) &&
            this.m_mapAnnouncementBodyToEvent.get(t) &&
            this.m_mapExistingEvents.has(
              this.m_mapAnnouncementBodyToEvent.get(t),
            )
          ) {
            let e = this.m_mapAnnouncementBodyToEvent.get(t);
            if (e) {
              let t = this.m_mapExistingEvents.get(e);
              t && i.push(t);
            }
          } else e.push(t);
        }),
          e.sort(),
          (c = e));
      }
      if (!s && !c) return i;
      let l = [];
      for (; (s?.length ?? 0) > 0 || (c?.length ?? 0) > 0;) {
        let e = {
          event_gids:
            (s?.length ?? 0) > 0 ? s?.splice(0, 100).join(`,`) : void 0,
          announcement_gids:
            (c?.length ?? 0) > 0 ? c?.splice(0, 100).join(`,`) : void 0,
          lang_list: o,
          origin: self.origin,
        };
        l.push(
          j.default.get(a, { params: e, cancelToken: r ? r.token : void 0 }),
        );
      }
      try {
        let e = await Promise.all([...l]),
          n = 0;
        t(() =>
          e.forEach((e) => {
            if (e && e.data && e.data.events)
              for (let t of e.data.events) {
                let e = f(t);
                if (!this.m_mapExistingEvents.has(e)) {
                  let e = new _(t.clan_steamid);
                  this.InsertEventModelFromClanEventData(e, t);
                }
                i.push(this.m_mapExistingEvents.get(e));
              }
            else {
              let t = b(e);
              console.error(
                `LoadBatchPartnerEventsByEventGIDsOrAnnouncementGIDs partial processing hit error ` +
                  t.strErrorMsg,
                t,
              );
            }
            n += 1;
          }),
        );
      } catch (e) {
        let t = b(e);
        console.error(
          `LoadBatchPartnerEventsByEventGIDsOrAnnouncementGIDs hit error ` +
            t.strErrorMsg,
          t,
        );
      }
      return i;
    }
    async SavePartnerEventSaleAssets(e, t, n, r) {
      let i = null;
      if (!this.m_mapExistingEvents.has(t)) return !1;
      try {
        let a = `${O.PARTNER_BASE_URL}promotion/sales/ajaxsaveasset/${e}`,
          o = new FormData();
        (o.append(`sessionid`, x()),
          o.append(`gidclanevent`, t),
          o.append(`json`, JSON.stringify(n)),
          o.append(`pageStyles`, JSON.stringify(r)));
        let s = await j.default.post(a, o, { withCredentials: !0 });
        if (s?.data?.success == 1) {
          let e = this.m_mapExistingEvents.get(t);
          if (e && e.jsondata) {
            for (let t in n)
              if (n.hasOwnProperty(t) && n[t]) {
                let r = t,
                  i = n[r];
                i !== void 0 && r !== void 0 && (e.jsondata[r] = i);
              }
          }
          return (this.GetPartnerEventChangeCallback(t).Dispatch(e), !0);
        }
        i = b(s);
      } catch (e) {
        i = b(e);
      }
      return (
        console.error(
          `CPartnerEventStore.SavePartnerEventSaleAssets failed: ` +
            i?.strErrorMsg,
          i,
        ),
        !1
      );
    }
    BIsSummaryOnlyStore() {
      return this.m_bOnlySummary;
    }
  };
(w([o], I.prototype, `m_mapExistingEvents`, void 0),
  w([o], I.prototype, `m_mapAnnouncementBodyToEvent`, void 0),
  w([o], I.prototype, `m_mapClanToGIDs`, void 0),
  w([o], I.prototype, `m_mapAppIDToGIDs`, void 0),
  w([o], I.prototype, `m_mapUpdatedApps`, void 0),
  w([i], I.prototype, `Init`, null),
  w([S], I.prototype, `GetPartnerEventChangeCallback`, null),
  w([i], I.prototype, `RegisterClanEvents`, null),
  w([i], I.prototype, `InsertEventModelFromClanEventData`, null),
  w([i], I.prototype, `DeleteClanEvent`, null),
  w([i], I.prototype, `RemoveGIDFromList`, null),
  w([i], I.prototype, `FlushEventFromCache`, null),
  w([S], I.prototype, `SavePartnerEventSaleAssets`, null));
var L = new I();
g(`g_PartnerEventStore`, L);
var R = new I(!0);
g(`g_PartnerEventSummaryStore`, R);
function z(e, t, n = !1) {
  let [r, i] = (0, A.useState)(() => L.GetClanEventModel(t)),
    [a, o] = (0, A.useState)(!0),
    s = (0, A.useMemo)(() => _.InitFromClanID(e, O.EUNIVERSE), [e]);
  return (
    (0, A.useEffect)(() => {
      !r &&
        e > 0 &&
        (L.Init(),
        L.LoadPartnerEventFromClanEventGIDAndClanSteamID(s, t, 0, n)
          .then(i)
          .finally(() => o(!1)));
    }, [s, t, r, e, n]),
    h(n ? L.GetPartnerEventChangeCallback(t) : void 0, i),
    { eventModel: r, bLoading: a }
  );
}
export { N as a, z as i, L as n, M as o, R as r, k as s, I as t };
