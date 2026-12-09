/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import {
  At as t,
  It as n,
  Ot as r,
  et as i,
  kt as a,
} from "./chunk~01cfc309bf.js";
import { d as o, f as s } from "./chunk~961c06e93e.js";
import { n as c } from "./chunk~fc8a9e4879.js";
import {
  Il as l,
  Pu as u,
  Qy as d,
  Zu as f,
  bx as p,
  lS as m,
  lx as h,
  qb as g,
  sS as _,
  vx as v,
} from "./main.js";
import { t as y } from "./chunk~437071091c.js";
var b = e(i()),
  x = e(n());
function S(e) {
  e.list_jsondata && typeof e.list_jsondata == `string`
    ? (e.list_jsondata = JSON.parse(e.list_jsondata))
    : (m(
        !e.list_jsondata,
        `Found unexpected ListDetails_t.list_jsondata type: ` +
          typeof e.list_jsondata,
      ),
      (e.list_jsondata = {}));
}
function C(e, t) {
  let n = {
    ...t,
    localized_flat_title: _([], 32, null),
    localized_flat_blurb: _([], 32, null),
    localized_flat_link: _([], 32, null),
  };
  return (
    n.title !== `0` && (n.localized_flat_title[e] = n.title),
    n.blurb !== `0` && (n.localized_flat_blurb[e] = n.blurb),
    n.link !== `0` && (n.localized_flat_link[e] = n.link),
    n.title_localization.forEach((e) => {
      e.localized_string?.length > 0 &&
        (n.localized_flat_title[e.language] = e.localized_string);
    }),
    n.blurb_localization.forEach((e) => {
      e.localized_string?.length > 0 &&
        (n.localized_flat_blurb[e.language] = e.localized_string);
    }),
    n.link_localization.forEach((e) => {
      e.localized_string?.length > 0 &&
        (n.localized_flat_link[e.language] = e.localized_string);
    }),
    n
  );
}
var w = class e {
  m_mapList = new Map();
  m_mapEventGIDToLists = new Map();
  m_mapListIDToClanAccount = new Map();
  GetListDetails(e) {
    return this.m_mapList.get(e);
  }
  GetAllSaleCurationLists(e) {
    return this.m_mapEventGIDToLists.get(e) || [];
  }
  GetClanAccountFromListID(e) {
    return this.m_mapListIDToClanAccount.get(e);
  }
  async LoadListDetails(e, t, n) {
    let r = this.m_mapList.get(t);
    if (r !== void 0) return r;
    let i =
        v.STORE_BASE_URL +
        `curator/` +
        e.GetAccountID() +
        `/admin/ajaxgetlistdetails`,
      a = { listid: t };
    try {
      let r = await b.default.get(i, { params: a, cancelToken: n?.token });
      if (r?.data?.success == 1 && r.data.list_details) {
        let n = { ...r.data.list_details };
        (m(t == n.listid, `Wanted` + t + `but got` + n.listid), S(n));
        let i = C(r.data.curation_language, n);
        return (
          this.m_mapList.set(t, i),
          this.m_mapListIDToClanAccount.set(t, e.GetAccountID()),
          i
        );
      }
    } catch (e) {
      let t = f(e);
      console.error(
        `CCuratorListStore.LoadListDetails: error on load: ` + t.strErrorMsg,
        t,
      );
    }
    return null;
  }
  async LoadMyFollowedSaleCurationLists(e, t, n) {
    if (
      !p.logged_in ||
      (u.Get().BIsLoaded() && u.Get().GetFollowedCuratorCount() == 0)
    )
      return [];
    let r = v.STORE_BASE_URL + `curators/ajaxgetmycuratorsalelists`,
      i = {
        clan_account_id: e.GetAccountID(),
        clan_event_gid: t,
        origin: self.origin,
        curator_clan_account_followed: u.Get().BIsLoaded()
          ? u.Get().GetFollowedCuratorsAccountID().join(`,`)
          : void 0,
      };
    return this.InternalLoadSaleCuratorLists(
      r,
      i,
      `CCuratorListStore.LoadMyFollowedSaleCurationLists`,
      e,
      t,
      n,
    );
  }
  async LoadAllSaleCurationLists(e, t, n) {
    let r = this.m_mapEventGIDToLists.get(t);
    if (r !== void 0) return r;
    let i = v.STORE_BASE_URL + `curators/ajaxfindcuratorlists`,
      a = {
        clan_account_id: e.GetAccountID(),
        clan_event_gid: t,
        origin: self.origin,
      };
    return this.InternalLoadSaleCuratorLists(
      i,
      a,
      `CCuratorListStore.LoadAllSaleCurationLists`,
      e,
      t,
      n,
    );
  }
  async InternalLoadSaleCuratorLists(e, n, r, i, a, o) {
    try {
      let r = await b.default.get(e, { params: n, cancelToken: o?.token });
      if (r?.data?.success == 1) {
        let e = [];
        return (
          t(() => {
            (r.data.matches &&
              r.data.matches.forEach((t) => {
                t.multi_detail_lists.forEach((n) => {
                  (this.m_mapListIDToClanAccount.set(
                    n.listid,
                    t.clan_account_id,
                  ),
                    S(n));
                  let r = C(t.curation_language, n);
                  (this.m_mapList.set(r.listid, r), e.push(r));
                });
              }),
              this.m_mapEventGIDToLists.set(a, e));
          }),
          e
        );
      }
    } catch (e) {
      let t = f(e);
      console.error(r + `: error on load: ` + t.strErrorMsg, t);
    }
    return [];
  }
  static s_Singleton;
  static Get() {
    return ((e.s_Singleton ||= new e()), e.s_Singleton);
  }
  constructor() {
    r(this);
    let e = h(`curatorlistdata`, `application_config`);
    this.ValidateStoreDefault(e) &&
      t(() => {
        e.forEach((e) => {
          e.multi_detail_lists.forEach((t) => {
            S(t);
            let n = C(e.curation_language, t);
            this.m_mapList.set(n.listid, n);
          });
        });
      });
  }
  ValidateStoreDefault(e) {
    let t = e;
    return t && Array.isArray(t) && t.length > 0 && typeof t[0] == `object`
      ? typeof t[0].curation_language == `number` &&
          t[0].multi_detail_lists &&
          Array.isArray(t[0].multi_detail_lists) &&
          typeof t[0].multi_detail_lists[0].listid == `string` &&
          typeof t[0].multi_detail_lists[0].list_type == `number` &&
          typeof t[0].multi_detail_lists[0].list_state == `number`
      : t && Array.isArray(t) && t.length == 0;
  }
};
g([a], w.prototype, `m_mapList`, void 0);
function T(e, t) {
  let n = l();
  return (
    (0, x.useEffect)(() => {
      if (w.Get().GetListDetails(t) || !e) return;
      let r = b.default.CancelToken.source();
      return (
        (async () => {
          let i = await w.Get().LoadListDetails(e, t);
          if (!r.token.reason) {
            if (i?.apps?.length) {
              let e = [];
              for (let t of i.apps) {
                let n = t?.recommended_app?.appid;
                n && e.push({ id: n, type: `game` });
              }
              (o(e, { ...s, include_assets: !0, include_release: !0 }), n());
            } else console.error(`Found no list data`);
          }
        })(),
        () => r.cancel(`unmounting CuratorList`)
      );
    }, [e, t, n]),
    w.Get().GetListDetails(t)
  );
}
function E(e) {
  let t = null;
  e && (t = y.GetClanInfoByClanAccountID(e) ?? null);
  let [n, r] = (0, x.useState)(!!t);
  return (
    (0, x.useEffect)(() => {
      if (n && e) {
        let t = d.InitFromClanID(e, v.EUNIVERSE);
        y.LoadClanInfoForClanSteamID(t).finally(() => {
          r(!0);
        });
      }
    }, [n, e]),
    t
  );
}
function D(e) {
  return !!e?.sale_clan_event_gid && !!e?.sale_clan_steamid;
}
function O(e) {
  let t = l(),
    n = D(e) ? e?.sale_clan_event_gid : void 0,
    r = e?.sale_clan_steamid,
    i = c.GetClanEventModel(n);
  return (
    (0, x.useEffect)(() => {
      if (i || !n || !r) return;
      let e = b.default.CancelToken.source();
      return (
        (async () => {
          (c.Init(),
            await c.LoadPartnerEventFromClanEventGIDAndClanSteamID(
              new d(r),
              n,
              0,
            ),
            !e.token.reason && t());
        })(),
        () => e.cancel(`unmounting CuratorList`)
      );
    }, [e, n, r, i, t]),
    i
  );
}
export { T as a, E as i, w as n, O as r, D as t };
