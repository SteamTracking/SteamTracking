/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import { It as t, N as n, dt as r, z as i } from "./chunk~01cfc309bf.js";
import { Q as a } from "./chunk~f57d770d64.js";
import { t as o } from "./chunk~93fc7377c2.js";
import { t as s } from "./chunk~4c13037b22.js";
import {
  Jv as c,
  Kc as l,
  Yc as u,
  bl as d,
  bx as f,
  fS as p,
  od as m,
  ox as h,
  rl as g,
  zb as _,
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
  switch ((t.GetEventType(), t.appid, e)) {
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
      return (p(!1, `Unknown route specified for link: ` + e), !1);
  }
}
function w(e) {
  let t =
    h.COMMUNITY_BASE_URL +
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
  return j(e, `sale`, `absolute`);
}
function E(e) {
  return j(e, `storeview`, `absolute`);
}
function D(e, t, n) {
  if (n) return (e ? `/games/` + f.VANITY_ID : `/groups/` + f.VANITY_ID) + `/`;
  let r = e ? `ogg/` + e : `gid/` + t.ConvertTo64BitString();
  return h.COMMUNITY_BASE_URL + r + `/`;
}
function O() {
  return `news`;
}
function k() {
  return !1;
}
function A(e) {
  return e.clanSteamID.GetAccountID() === 45479024 && !1;
}
function j(e, t, n) {
  let { data: r } = c(e?.appid ? { appid: e.appid } : void 0);
  if (e) return M(e, r, t, n);
}
function M(e, t, n, r) {
  let i = r === `relative`,
    c = i ? `/` : h.STORE_BASE_URL,
    l = D(e.appid, e.clanSteamID, i);
  n === `view` ? (n = `storeview`) : n === `websitehub` && (n = `newshub`);
  let u = e.GID ? e.GID : ``,
    d = e.AnnouncementGID ? e.AnnouncementGID : ``,
    f = e.BIsOGGEvent() && e.appid && t && e.BHasSaleUpdateLandingPageVanity(),
    m = e.GetEventType() == 36 || e.BIsCreatorHomeSaleLanding();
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
      return m
        ? l + `partnerevents/previewsale/` + u
        : l +
            (e.bOldAnnouncement
              ? `partnerevents/preview_old_announcement/` + d
              : `partnerevents/preview/` + u);
    case `previewsale`:
      return l + `partnerevents/previewsale/` + u;
    case `admin`:
      return m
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
          : m
            ? `${c}curator/${e.clanSteamID.GetAccountID()}`
            : c +
              a(
                e.clanSteamID.GetAccountID(),
                e.GetSaleVanity(),
                !!e.jsondata.sale_vanity_id_valve_approved_for_sale_subpath,
              )
        : c;
    case `hardwarepreview`:
      return A(e) ? `${c}hardware_v2/${d}?beta=1` : c;
    case `communityview`:
      return l + `announcements/detail/` + d;
    case `storeview`:
      if (e.clanSteamID.GetAccountID() == o())
        return `${h.STORE_BASE_URL}meetsteam/${u}`;
      if (f) return `${s(t)}/${e.GetSaleUpdateLandingPageVanity()}`;
      if (m) return `${c}curator/${e.clanSteamID.GetAccountID()}`;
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
      return (p(!1, `Unknown route specified for link`), ``);
  }
}
function N(e, t, n) {
  return j(e, t, n === `forceAbsolute` || !C(t, e) ? `absolute` : `relative`);
}
function P(e) {
  let { eventModel: t, route: r, bPopup: i = !0 } = e,
    a = C(r, t),
    o = j(t, r, a ? `relative` : `absolute`);
  return (
    v.useEffect(() => {
      o && (i ? window.open(o) : window.location.assign(o));
    }, [i, o]),
    a && o ? (0, y.jsx)(n, { push: !0, to: o }) : null
  );
}
function F(e, t, n) {
  let r = D(e, t, !1);
  switch (n) {
    case `admin`:
      return r + `partnerevents`;
    default:
      return ``;
  }
}
function I(e) {
  let { eventModel: t, preferredFocus: n } = e,
    { bCanUseLink: r } = v.useContext(l),
    a = m(),
    o = i(),
    s = r && C(e.route, t),
    c = j(t, e.route, s ? `relative` : `absolute`),
    f = !s && c ? g(c) : c,
    p = s || !f ? f : u(f, a),
    h = j(t, `websitehub`, `absolute`),
    b = e.route == `websitehub` ? `` : _.Localize(`#EventBrowse_MoreEventsBtn`),
    x = v.useCallback(() => {
      h && window.location.assign(h);
    }, [h]);
  return t
    ? s
      ? (0, y.jsx)(d, {
          style: e.style,
          className: e.className,
          href: o.createHref({ pathname: p }),
          onClick: (t) => {
            p && (e.onClick?.(t), o.push(p), t.preventDefault());
          },
          onOptionsActionDescription: b,
          onOptionsButton: b ? x : void 0,
          preferredFocus: n,
          children: e.children,
        })
      : (0, y.jsx)(d, {
          href: p,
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
  N as c,
  T as d,
  F as i,
  w as l,
  b as n,
  M as o,
  I as r,
  P as s,
  k as t,
  E as u,
};
