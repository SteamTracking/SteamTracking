/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { i as e } from "./chunk~f025431ab0.js";
import {
  At as t,
  F as n,
  Gn as r,
  K as i,
  Mr as a,
  Nt as o,
  Qn as s,
  Sr as c,
  T as l,
  Wn as u,
  Z as d,
  _t as f,
  j as p,
  n as m,
  nr as h,
  q as g,
  z as _,
  zt as v,
} from "./chunk~d3515eca4e.js";
import {
  Dc as y,
  Ec as b,
  Rl as x,
  V as S,
  Yi as C,
  b as w,
  gn as T,
  kc as E,
  w as D,
  x as O,
} from "./chunk~e464778a03.js";
import { l as k, n as A, u as j } from "./chunk~0ef0cd2c00.js";
var M = e(a()),
  N = A(),
  P = 500,
  F = class extends M.Component {
    render() {
      let {
          keyExtractor: e,
          style: t,
          duration: n = P,
          className: r,
          children: i,
          childRef: a,
          ...o
        } = this.props,
        s = { ...(t || {}), transitionDuration: `${n / 1e3}s` };
      return (0, N.jsx)(y, {
        ...o,
        className: b(`crossfade`, r),
        children: (0, N.jsx)(
          E,
          {
            nodeRef: a,
            classNames: `crossfade-anim`,
            timeout: n,
            style: s,
            children: i,
          },
          e(),
        ),
      });
    }
  };
function I(e) {
  let { src: t, ...n } = e,
    r = { backgroundImage: `url(${t})` },
    i = M.useRef(null);
  return (0, N.jsx)(F, {
    style: r,
    keyExtractor: () => t,
    childRef: i,
    ...n,
    children: (0, N.jsx)(`div`, { ref: i, className: `crossfade-img` }),
  });
}
function L(e) {
  return window.StoreDefaults ? window.StoreDefaults[e] : void 0;
}
var R = e(j());
function z(e) {
  let [t, n] = (0, M.useState)(() => U.GetClanEventModel(e)),
    r = S(`usePartnerEventByEventGID`);
  return (
    (0, M.useEffect)(() => {
      e &&
        t?.GID != e &&
        (U.Init(),
        U.LoadBatchPartnerEventsByEventGIDsOrAnnouncementGIDs([e], [], r).then(
          (t) => {
            t?.length == 1 && t[0].GID == e && !r.token.reason && n(t[0]);
          },
        ));
    }, [e, t, r]),
    t
  );
}
function B(e) {
  let t = `` + e,
    n = m.GetELanguageFallback(e);
  return (e != n && (t += `_` + n), t);
}
var V = class {
    appid;
    date;
    can_play;
    playtime;
    announcementid;
    constructor(e) {
      (h(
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
  H = class {
    constructor(e = !1) {
      (i(this), (this.m_bOnlySummary = e));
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
    m_QueuedEventTimeout = new p();
    m_PendingInfoPromise;
    m_PendingInfoResolve;
    m_bLoadedFromConfig = !1;
    Init() {
      if (!this.m_bLoadedFromConfig) {
        let e = L(`PartnerEventStore`);
        this.ValidateStoreDefault(e) &&
          e.forEach((e) => {
            if (e) {
              let t = new k(e.clan_steamid),
                n = this.InsertEventModelFromClanEventData(t, e);
              e.announcement_body &&
                this.m_mapExistingEvents.set(D + e.announcement_body.gid, n);
            }
          });
        let t = o(`partnereventstore`, `application_config`);
        this.ValidateStoreDefault(t) &&
          t.forEach((e) => {
            if (e) {
              let t = new k(e.clan_steamid),
                n = this.InsertEventModelFromClanEventData(t, e);
              e.announcement_body &&
                !this.m_mapExistingEvents.has(
                  `old_announce_` + e.announcement_body.gid,
                ) &&
                this.m_mapExistingEvents.set(D + e.announcement_body.gid, n);
            }
          });
        let n = o(`partnereventadjacents`, `application_config`);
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
          (this.m_mapEventUpdateCallback.set(e, new u()),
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
        ? T(e.GID ?? ``, t.GID ?? ``)
        : (t.startTime ?? 0) - (e.startTime ?? 0);
    }
    RegisterClanEvents(e) {
      if (e)
        for (let t of e) {
          let e = w(t);
          if (!this.m_mapExistingEvents.has(e)) {
            let e = new k(t.clan_steamid);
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
      let n = O(e, t);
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
          e.jsondata.localized_per_day_sales_header.push(s([], 32, null));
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
          v.STORE_BASE_URL +
          (r
            ? `events/ajaxgeteventdetailsforedit/`
            : `events/ajaxgeteventdetails/`),
        a = B(c(v.LANGUAGE)),
        o = {
          clanid_list: e.join(`,`),
          uniqueid_list: t.join(`,`),
          lang_list: a,
          origin: self.origin,
        };
      try {
        let e = await R.default.get(i, { params: o, withCredentials: r });
        this.RegisterClanEvents(e.data.events);
      } catch (e) {
        let t = x(e);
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
    async InternalLoadAdjacentPartnerEvents(e, t, n, r, i, a, o, s) {
      let l = [];
      if (!t || !this.m_mapAdjacentAnnouncementGIDs.has(t)) {
        let u = v.STORE_BASE_URL + `events/ajaxgetadjacentpartnerevents/`,
          f = B(c(v.LANGUAGE));
        o?.only_summaries &&
          !this.m_bOnlySummary &&
          (h(
            this.m_bOnlySummary,
            `Only Summary: Incorrect parameter passed in, unsetting`,
          ),
          (o.only_summaries = void 0));
        let p = {
          clan_accountid: n ? n.GetAccountID() : void 0,
          appid: r,
          count_before: i,
          count_after: a,
          gidevent: e,
          gidannouncement: t,
          lang_list: f,
          rtime_oldestevent: o ? o.rtime_oldestevent : void 0,
          require_tags: o && o.require_tags ? o.require_tags.join(`,`) : void 0,
          exclude_tags: o && o.exclude_tags ? o.exclude_tags.join(`,`) : void 0,
          require_no_tags: o ? o.require_no_tags : void 0,
          event_type_filter:
            o && o.event_type_filter ? o.event_type_filter.join(`,`) : void 0,
          exclude_event_types:
            o && o.exclude_event_types
              ? o.exclude_event_types.join(`,`)
              : void 0,
          only_summaries: o && !!o.only_summaries,
          origin: self.origin,
        };
        try {
          let i = await R.default.get(u, { params: p, cancelToken: s?.token });
          if (i?.data?.success == 1)
            d(() => {
              for (let e of i.data.events) {
                let t = w(e);
                if (!this.m_mapExistingEvents.has(t)) {
                  let t = new k(e.clan_steamid);
                  this.InsertEventModelFromClanEventData(n || t, e);
                }
                l.push(this.m_mapExistingEvents.get(t));
              }
              if (l.length == 0) {
                if (e && this.BHasClanEventModel(e))
                  this.m_mapExistingEvents.get(e) &&
                    l.push(this.m_mapExistingEvents.get(e));
                else if (t && this.BHasClanAnnouncementGID(t)) {
                  let e = this.GetClanEventFromAnnouncementGID(t);
                  e && l.push(e);
                }
              }
            });
          else {
            let e = x(i?.data);
            console.error(
              `LoadAdjacentPartnerEvents Success but empty response:` +
                r +
                ` clanAccount:` +
                (n ? n.GetAccountID() : 0) +
                ` ` +
                e.strErrorMsg,
              e,
            );
          }
        } catch (e) {
          let t = x(e);
          t.errorCode == 42
            ? console.warn(
                `LoadAdjacentPartnerEvents found no group for appid:` +
                  r +
                  ` clanAccount:` +
                  (n ? n.GetAccountID() : 0) +
                  ` ` +
                  t.strErrorMsg,
              )
            : t.errorCode != 52 &&
              console.error(
                `LoadAdjacentPartnerEvents hit error on appid:` +
                  r +
                  ` clanAccount:` +
                  (n ? n.GetAccountID() : 0) +
                  ` ` +
                  t.strErrorMsg,
                t,
              );
        }
      } else {
        let e = this.m_mapAdjacentAnnouncementGIDs.get(t),
          n = [];
        (e?.forEach((e) => {
          if (this.m_mapAnnouncementBodyToEvent.has(e)) {
            let t = this.m_mapAnnouncementBodyToEvent.get(e);
            t &&
              this.m_mapExistingEvents.get(t) &&
              l.push(this.m_mapExistingEvents.get(t));
          } else n.push(e);
        }),
          n.length > 0 &&
            (
              await this.LoadBatchPartnerEventsByEventGIDsOrAnnouncementGIDs(
                void 0,
                n,
                s,
              )
            ).forEach((e) => l.push(e)));
      }
      return l;
    }
    async LoadPartnerEventsPageable(e, t, n = 0, r = 0, i) {
      let a = [],
        o = v.STORE_BASE_URL + `events/ajaxgetpartnereventspageable/`,
        s = {
          clan_accountid: e ? e.GetAccountID() : void 0,
          appid: t,
          offset: n,
          count: r,
          l: v.LANGUAGE,
          origin: self.origin,
          exclude_tags: i && i.length > 0 ? i?.join(`,`) : void 0,
        };
      try {
        let e = await R.default.get(o, { params: s });
        d(() => {
          for (let t of e.data.events) {
            let e = w(t);
            if (!this.m_mapExistingEvents.has(e)) {
              let e = new k(t.clan_steamid);
              this.InsertEventModelFromClanEventData(e, t);
            }
            a.push(this.m_mapExistingEvents.get(e));
          }
        });
      } catch (e) {
        console.error(`LoadClanEventInDateRange hit error ` + x(e).strErrorMsg);
      }
      return a;
    }
    async GetBestEventsForCurrentUser(e, t, n) {
      let r = [],
        i = {
          l: v.LANGUAGE,
          include_steam_blog: !0,
          filter_to_played_within_days: e,
          include_only_game_updates: t,
        },
        a = v.STORE_BASE_URL + `events/ajaxgetbesteventsforuser`,
        o = await R.default.get(a, {
          params: i,
          withCredentials: !0,
          cancelToken: n ? n.token : void 0,
        });
      if (!o.data?.events) {
        let e = o.data?.err_msg || ``;
        throw Error(`GetBestEventsForCurrentUser request failed (${e})`);
      }
      return (
        d(() => {
          for (let e of o.data.events) {
            let t = w(e);
            if (!this.m_mapExistingEvents.has(t)) {
              let t = new k(e.clan_steamid);
              this.InsertEventModelFromClanEventData(t, e);
            }
            let n = {
              nAppPriority: e.nAppPriority,
              bPossibleTakeOver: e.bPossibleTakeOver,
              event: this.m_mapExistingEvents.get(t),
            };
            r.push(n);
          }
        }),
        r
      );
    }
    async LoadImportantEventsAroundToday(e, t, n, r, i, a) {
      let o = [],
        s = [];
      (s.push({ priority: 0, appids: t }),
        n && s.push({ priority: 1, appids: n }),
        r && s.push({ priority: 2, appids: r }));
      let c = {
          count: e,
          strAppIDPriority: JSON.stringify({ prioritized_apps: s }),
          filterToEventTypes: a ? a.toString() : ``,
          l: v.LANGUAGE,
        },
        l = v.STORE_BASE_URL + `events/ajaxgettodayboundedevents`,
        u = await R.default.get(l, {
          params: c,
          withCredentials: !0,
          cancelToken: i.token,
        });
      return (
        d(() => {
          for (let e of u.data.events) {
            let t = w(e);
            if (!this.m_mapExistingEvents.has(t)) {
              let t = new k(e.clan_steamid);
              this.InsertEventModelFromClanEventData(t, e);
            }
            o.push(this.m_mapExistingEvents.get(t));
          }
        }),
        o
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
    async DeleteClanEvent(e, n) {
      this.m_mapExistingEvents.has(n) &&
        (this.m_mapExistingEvents.get(n).deleteInProgress = !0);
      let r = new URLSearchParams();
      (r.append(`sessionid`, t()),
        r.append(`bDelete`, `1`),
        r.append(`gid`, n));
      let i = await R.default.post(
        v.COMMUNITY_BASE_URL +
          `/gid/` +
          e.ConvertTo64BitString() +
          `/ajaxcreateupdatedeletepartnerevents/`,
        r,
      );
      return (this.RemoveGIDFromList(e, n), i.data);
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
            this.m_mapExistingEvents.delete(D + t),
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
      let o = B(a ? 0 : c(v.LANGUAGE)),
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
        l = null,
        u = null;
      if (a) {
        let n = f();
        (n === `community`
          ? ((u = v.COMMUNITY_BASE_URL),
            (u += e ? `gid/` + e.ConvertTo64BitString() : `ogg/` + t),
            (u += `/`))
          : (u =
              n === `partner`
                ? v.PARTNER_BASE_URL + `sales/`
                : v.STORE_BASE_URL + `events/`),
          (u += `ajaxgetpartnereventforedit`),
          (l = { params: s, withCredentials: !0 }));
      } else
        ((u = v.STORE_BASE_URL + `events/ajaxgetpartnerevent`),
          (l = { params: s, withCredentials: !1 }));
      try {
        let e = await R.default.get(u, l);
        if (e.data.success !== 1) return;
        let t = e.data.event,
          n = w(t);
        if (
          !this.m_mapExistingEvents.has(n) ||
          (this.m_mapExistingEvents.get(n).rtime32_last_modified ?? 0) <
            (t.rtime32_last_modified ?? 0) ||
          (this.m_mapExistingEvents.get(n).rtime32_moderator_reviewed ?? 0) <
            (t.rtime_mod_reviewed ?? 0)
        ) {
          h(t.clan_steamid, `ClanSteamID is missing from data we received`);
          let e = new k(t.clan_steamid);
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
          return this.m_mapExistingEvents.get(D + r);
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
      let e = l(36e5);
      if (e != this.m_tsUpdatedAppsQueryTime) {
        this.m_tsUpdatedAppsQueryTime = e;
        let t = { page: 1, numPerPage: 500, includeAnnouncements: !1 },
          n = v.STORE_BASE_URL + `updated/ajaxgetmyappsraw`,
          r = await R.default.get(n, { params: t, withCredentials: !0 });
        r.data.apps &&
          r.data.apps.length > 0 &&
          d(() => {
            let e = new Map(r.data.apps?.map((e) => [e.appid, new V(e)]));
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
        v.COMMUNITY_BASE_URL +
        `gid/` +
        e.ConvertTo64BitString() +
        `/announcements/ajaxgetlocalization/` +
        t;
      return (await R.default.get(n)).data.localization;
    }
    async LoadBatchPartnerEventsByEventGIDsOrAnnouncementGIDs(e, t, n) {
      let r = [],
        i = v.STORE_BASE_URL + `events/ajaxgetbatchedpartnerevent/`,
        a = B(c(v.LANGUAGE)),
        o = null,
        s = null;
      if (e) {
        let t = [];
        (e.forEach((e) => {
          this.m_mapExistingEvents.has(e)
            ? r.push(this.m_mapExistingEvents.get(e))
            : t.push(e);
        }),
          t.sort(),
          (o = t));
      }
      if (t) {
        let e = [];
        (t.forEach((t) => {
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
              t && r.push(t);
            }
          } else e.push(t);
        }),
          e.sort(),
          (s = e));
      }
      if (!o && !s) return r;
      let l = [];
      for (; (o?.length ?? 0) > 0 || (s?.length ?? 0) > 0;) {
        let e = {
          event_gids:
            (o?.length ?? 0) > 0 ? o?.splice(0, 100).join(`,`) : void 0,
          announcement_gids:
            (s?.length ?? 0) > 0 ? s?.splice(0, 100).join(`,`) : void 0,
          lang_list: a,
          origin: self.origin,
        };
        l.push(
          R.default.get(i, { params: e, cancelToken: n ? n.token : void 0 }),
        );
      }
      try {
        let e = await Promise.all([...l]),
          t = 0;
        d(() =>
          e.forEach((e) => {
            if (e && e.data && e.data.events)
              for (let t of e.data.events) {
                let e = w(t);
                if (!this.m_mapExistingEvents.has(e)) {
                  let e = new k(t.clan_steamid);
                  this.InsertEventModelFromClanEventData(e, t);
                }
                r.push(this.m_mapExistingEvents.get(e));
              }
            else {
              let t = x(e);
              console.error(
                `LoadBatchPartnerEventsByEventGIDsOrAnnouncementGIDs partial processing hit error ` +
                  t.strErrorMsg,
                t,
              );
            }
            t += 1;
          }),
        );
      } catch (e) {
        let t = x(e);
        console.error(
          `LoadBatchPartnerEventsByEventGIDsOrAnnouncementGIDs hit error ` +
            t.strErrorMsg,
          t,
        );
      }
      return r;
    }
    async SavePartnerEventSaleAssets(e, n, r, i) {
      let a = null;
      if (!this.m_mapExistingEvents.has(n)) return !1;
      try {
        let o = `${v.PARTNER_BASE_URL}promotion/sales/ajaxsaveasset/${e}`,
          s = new FormData();
        (s.append(`sessionid`, t()),
          s.append(`gidclanevent`, n),
          s.append(`json`, JSON.stringify(r)),
          s.append(`pageStyles`, JSON.stringify(i)));
        let c = await R.default.post(o, s, { withCredentials: !0 });
        if (c?.data?.success == 1) {
          let e = this.m_mapExistingEvents.get(n);
          if (e && e.jsondata) {
            for (let t in r)
              if (r.hasOwnProperty(t) && r[t]) {
                let n = t,
                  i = r[n];
                i !== void 0 && n !== void 0 && (e.jsondata[n] = i);
              }
          }
          return (this.GetPartnerEventChangeCallback(n).Dispatch(e), !0);
        }
        a = x(c);
      } catch (e) {
        a = x(e);
      }
      return (
        console.error(
          `CPartnerEventStore.SavePartnerEventSaleAssets failed: ` +
            a?.strErrorMsg,
          a,
        ),
        !1
      );
    }
    BIsSummaryOnlyStore() {
      return this.m_bOnlySummary;
    }
  };
(n([g], H.prototype, `m_mapExistingEvents`, void 0),
  n([g], H.prototype, `m_mapAnnouncementBodyToEvent`, void 0),
  n([g], H.prototype, `m_mapClanToGIDs`, void 0),
  n([g], H.prototype, `m_mapAppIDToGIDs`, void 0),
  n([g], H.prototype, `m_mapUpdatedApps`, void 0),
  n([_], H.prototype, `Init`, null),
  n([r], H.prototype, `GetPartnerEventChangeCallback`, null),
  n([_], H.prototype, `RegisterClanEvents`, null),
  n([_], H.prototype, `InsertEventModelFromClanEventData`, null),
  n([_], H.prototype, `DeleteClanEvent`, null),
  n([_], H.prototype, `RemoveGIDFromList`, null),
  n([_], H.prototype, `FlushEventFromCache`, null),
  n([r], H.prototype, `SavePartnerEventSaleAssets`, null));
var U = new H();
C(`g_PartnerEventStore`, U);
var W = new H(!0);
C(`g_PartnerEventSummaryStore`, W);
export { z as n, I as r, U as t };
