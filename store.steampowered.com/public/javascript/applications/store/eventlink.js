/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import { It as t, N as n, dt as r, z as i } from "./chunk~01cfc309bf.js";
import { Z as a } from "./chunk~f57d770d64.js";
import { t as o } from "./chunk~93fc7377c2.js";
import { t as s } from "./chunk~4c13037b22.js";
import {
  Ib as c,
  Kc as l,
  Uc as u,
  Wv as d,
  _l as f,
  _x as p,
  el as m,
  lS as h,
  rd as g,
  rx as _,
} from "./main.js";
var v = e(t(), 1),
  y = r(),
  b = (function (e) {
    return (
      (e.k_eView = `view`),
      (e.k_eViewWebSiteHub = `websitehub`),
      (e.k_eCommunityView = `communityview`),
      (e.k_eCommunityEdit = `edit`),
      (e.k_eCommunityEditBroadcast = `editBroadcast`),
      (e.k_eCommunityAdminPage = `admin`),
      (e.k_eCommunityPublish = `publish`),
      (e.k_eCommunityMigrate = `migrate`),
      (e.k_eCommunityPreview = `preview`),
      (e.k_eCommunityPreviewSale = `previewsale`),
      (e.k_eCommunityAnnouncementHub = `community_announcehub`),
      (e.k_eStoreView = `storeview`),
      (e.k_eStoreNewsHub = `newshub`),
      (e.k_eStoreOwnerPage = `store`),
      (e.k_eStoreSalePage = `sale`),
      (e.k_eStoreHardwarePreview = `hardwarepreview`),
      (e.k_eStoreUsersNewsHub = `usernewshub`),
      e
    );
  })({}),
  x =
    /(?:steampowered\.com|community\.\S+\.steam\.dev|store\.\S+\.steam\.dev|valve\.org\/store|steam\.dev\/store|\.steamchina\.com|steamcommunity\.com|valve\.org\/community|steam\.dev\/community)\/(\w+)(\/|$)/i;
function S(e) {
  return e.match(x)?.[1];
}
function C(e, t) {
  if (!t) return !1;
  let n = S(window.location.href) == `news`;
  switch (
    (t.GetEventType() == 36 || t.BIsCreatorHomeSaleLanding(), t.appid, e)
  ) {
    case `view`:
      return n && !k();
    case `communityview`:
    case `edit`:
    case `editBroadcast`:
    case `publish`:
    case `migrate`:
    case `preview`:
    case `previewsale`:
    case `community_announcehub`:
      return !1;
    case `admin`:
      return !1;
    case `websitehub`:
      return n;
    case `storeview`:
      return n && !k();
    case `newshub`:
    case `store`:
    case `usernewshub`:
      return n;
    case `sale`:
      return !1;
    case `hardwarepreview`:
      return !1;
    default:
      return (h(!1, `Unknown route specified for link: ` + e), !1);
  }
}
function w(e) {
  let t =
    _.COMMUNITY_BASE_URL +
    `gid/` +
    e.clanSteamID.ConvertTo64BitString() +
    `/announcements/share/` +
    e.AnnouncementGID;
  return {
    strFacebookUrl: t + `?site=facebook&t=` + Math.random(),
    strTwitterUrl: t + `?site=twitter`,
    strRedditUrl: t + `?site=reddit`,
  };
}
function T(e) {
  return M(e, `sale`, `absolute`);
}
function E(e) {
  return M(e, `storeview`, `absolute`);
}
function D(e, t, n) {
  if (n) return (e ? `/games/` + p.VANITY_ID : `/groups/` + p.VANITY_ID) + `/`;
  let r = e ? `ogg/` + e : `gid/` + t.ConvertTo64BitString();
  return _.COMMUNITY_BASE_URL + r + `/`;
}
function O() {
  return `news`;
}
function k() {
  return !1;
}
function A(e, t) {
  let n = `${t}curator/${e.clanSteamID.GetAccountID()}`;
  return e.BIsCreatorHomeSaleLanding() && e.GetSaleVanity()
    ? `${n}/sale/${encodeURIComponent(e.GetSaleVanity().toLowerCase())}`
    : n;
}
function j(e) {
  return e.clanSteamID.GetAccountID() === 45479024 && !1;
}
function M(e, t, n) {
  let { data: r } = d(e?.appid ? { appid: e.appid } : void 0);
  if (e) return N(e, r, t, n);
}
function N(e, t, n, r) {
  let i = r === `relative`,
    c = i ? `/` : _.STORE_BASE_URL,
    l = D(e.appid, e.clanSteamID, i);
  n === `view` ? (n = `storeview`) : n === `websitehub` && (n = `newshub`);
  let u = e.GID ? e.GID : ``,
    d = e.AnnouncementGID ? e.AnnouncementGID : ``,
    f = e.BIsOGGEvent() && e.appid && t && e.BHasSaleUpdateLandingPageVanity(),
    p = e.GetEventType() == 36 || e.BIsCreatorHomeSaleLanding();
  switch (n) {
    case `publish`:
      return (
        l +
        (e.bOldAnnouncement
          ? `partnerevents/migrate_announcement/` + d
          : `partnerevents/publish/` + u + `?tab=publishing`)
      );
    case `edit`:
      return (
        l +
        (e.bOldAnnouncement
          ? `partnerevents/migrate_announcement/` + d
          : `partnerevents/edit/` + u)
      );
    case `editBroadcast`:
      return (
        l +
        (e.bOldAnnouncement
          ? `partnerevents/migrate_announcement/` + d
          : `partnerevents/edit/` + u) +
        `?tab=broadcast`
      );
    case `migrate`:
      return l + `partnerevents/migrate_announcement/` + d;
    case `preview`:
      return p
        ? l + `partnerevents/previewsale/` + u
        : l +
            (e.bOldAnnouncement
              ? `partnerevents/preview_old_announcement/` + d
              : `partnerevents/preview/` + u);
    case `previewsale`:
      return l + `partnerevents/previewsale/` + u;
    case `admin`:
      return e.BIsCreatorHomeSaleLanding()
        ? `${c}curator/${e.clanSteamID.GetAccountID()}/admin/creatorhome_sales`
        : p
          ? `${c}curator/${e.clanSteamID.GetAccountID()}/admin/creatorhome_link`
          : l + `partnerevents`;
    case `community_announcehub`:
      return l + `announcements`;
    case `newshub`: {
      let t = e.appid
        ? `app/${e.appid}`
        : `group/${e.clanSteamID.GetAccountID()}`;
      return c + `${O()}/${t}`;
    }
    case `store`:
      return (
        c +
        (e.appid ? `app/` + e.appid : `curator/` + e.clanSteamID.GetAccountID())
      );
    case `sale`:
      return e.jsondata.bSaleEnabled
        ? f
          ? `${s(t)}/${e.GetSaleUpdateLandingPageVanity()}`
          : p
            ? A(e, c)
            : c +
              a(
                e.clanSteamID.GetAccountID(),
                e.GetSaleVanity(),
                !!e.jsondata.sale_vanity_id_valve_approved_for_sale_subpath,
              )
        : c;
    case `hardwarepreview`:
      return j(e) ? `${c}hardware_v2/${d}?beta=1` : c;
    case `communityview`:
      return l + `announcements/detail/` + d;
    case `storeview`:
      if (e.clanSteamID.GetAccountID() == o())
        return `${_.STORE_BASE_URL}meetsteam/${u}`;
      if (f) return `${s(t)}/${e.GetSaleUpdateLandingPageVanity()}`;
      if (p) return A(e, c);
      {
        let t = e.appid
            ? `app/${e.appid}`
            : `group/${e.clanSteamID.GetAccountID()}`,
          n = k() ? `view_v2` : `view`,
          r = e.bOldAnnouncement ? `old_view/${d}` : `${n}/${u}`;
        return `${c}${O()}/${t}/${r}`;
      }
    case `usernewshub`:
      return `${c}${O()}/`;
    default:
      return (h(!1, `Unknown route specified for link`), ``);
  }
}
function P(e, t, n) {
  return M(e, t, n === `forceAbsolute` || !C(t, e) ? `absolute` : `relative`);
}
function F(e) {
  let { eventModel: t, route: r, bPopup: i = !0 } = e,
    a = C(r, t),
    o = M(t, r, a ? `relative` : `absolute`);
  return (
    v.useEffect(() => {
      o && (i ? window.open(o) : window.location.assign(o));
    }, [i, o]),
    a && o ? (0, y.jsx)(n, { push: !0, to: o }) : null
  );
}
function I(e, t, n) {
  let r = D(e, t, !1);
  switch (n) {
    case `admin`:
      return r + `partnerevents`;
    default:
      return ``;
  }
}
function L(e) {
  let { eventModel: t, preferredFocus: n } = e,
    { bCanUseLink: r } = v.useContext(u),
    a = g(),
    o = i(),
    s = r && C(e.route, t),
    d = M(t, e.route, s ? `relative` : `absolute`),
    p = !s && d ? m(d) : d,
    h = s || !p ? p : l(p, a),
    _ = M(t, `websitehub`, `absolute`),
    b = e.route == `websitehub` ? `` : c.Localize(`#EventBrowse_MoreEventsBtn`),
    x = v.useCallback(() => {
      _ && window.location.assign(_);
    }, [_]);
  return t
    ? s
      ? (0, y.jsx)(f, {
          style: e.style,
          className: e.className,
          href: o.createHref({ pathname: h }),
          onClick: (t) => {
            h && (e.onClick?.(t), o.push(h), t.preventDefault());
          },
          onOptionsActionDescription: b,
          onOptionsButton: b ? x : void 0,
          preferredFocus: n,
          children: e.children,
        })
      : (0, y.jsx)(f, {
          href: h,
          style: e.style,
          className: e.className,
          onClick: e.onClick,
          preferredFocus: n,
          onOptionsActionDescription: b,
          onOptionsButton: b ? x : void 0,
          children: e.children,
        })
    : null;
}
export {
  O as a,
  P as c,
  T as d,
  I as i,
  w as l,
  b as n,
  N as o,
  L as r,
  F as s,
  k as t,
  E as u,
};
