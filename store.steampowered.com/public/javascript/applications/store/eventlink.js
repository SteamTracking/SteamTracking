/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import { It as t, N as n, dt as r, z as i } from "./chunk~01cfc309bf.js";
import { Q as a } from "./chunk~f57d770d64.js";
import { t as o } from "./chunk~93fc7377c2.js";
import { t as s } from "./chunk~4c13037b22.js";
import {
  Ix as c,
  OS as l,
  Pl as u,
  Sd as d,
  Sx as f,
  _l as p,
  ll as m,
  ly as h,
  ol as g,
  tx as _,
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
      return (l(!1, `Unknown route specified for link: ` + e), !1);
  }
}
function w(e) {
  let t =
    f.COMMUNITY_BASE_URL +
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
  if (n) return (e ? `/games/` + c.VANITY_ID : `/groups/` + c.VANITY_ID) + `/`;
  let r = e ? `ogg/` + e : `gid/` + t.ConvertTo64BitString();
  return f.COMMUNITY_BASE_URL + r + `/`;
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
  let { data: r } = h(e?.appid ? { appid: e.appid } : void 0);
  if (e) return N(e, r, t, n);
}
function N(e, t, n, r) {
  let i = r === `relative`,
    c = i ? `/` : f.STORE_BASE_URL,
    u = D(e.appid, e.clanSteamID, i);
  n === `view` ? (n = `storeview`) : n === `websitehub` && (n = `newshub`);
  let d = e.GID ? e.GID : ``,
    p = e.AnnouncementGID ? e.AnnouncementGID : ``,
    m = e.BIsOGGEvent() && e.appid && t && e.BHasSaleUpdateLandingPageVanity(),
    h = e.GetEventType() == 36 || e.BIsCreatorHomeSaleLanding();
  switch (n) {
    case `publish`:
      return (
        u +
        (e.bOldAnnouncement
          ? `partnerevents/migrate_announcement/` + p
          : `partnerevents/publish/` + d + `?tab=publishing`)
      );
    case `edit`:
      return (
        u +
        (e.bOldAnnouncement
          ? `partnerevents/migrate_announcement/` + p
          : `partnerevents/edit/` + d)
      );
    case `editBroadcast`:
      return (
        u +
        (e.bOldAnnouncement
          ? `partnerevents/migrate_announcement/` + p
          : `partnerevents/edit/` + d) +
        `?tab=broadcast`
      );
    case `migrate`:
      return u + `partnerevents/migrate_announcement/` + p;
    case `preview`:
      return h
        ? u + `partnerevents/previewsale/` + d
        : u +
            (e.bOldAnnouncement
              ? `partnerevents/preview_old_announcement/` + p
              : `partnerevents/preview/` + d);
    case `previewsale`:
      return u + `partnerevents/previewsale/` + d;
    case `admin`:
      return e.BIsCreatorHomeSaleLanding()
        ? `${c}curator/${e.clanSteamID.GetAccountID()}/admin/creatorhome_sales`
        : h
          ? `${c}curator/${e.clanSteamID.GetAccountID()}/admin/creatorhome_link`
          : u + `partnerevents`;
    case `community_announcehub`:
      return u + `announcements`;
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
        ? m
          ? `${s(t)}/${e.GetSaleUpdateLandingPageVanity()}`
          : h
            ? A(e, c)
            : c +
              a(
                e.clanSteamID.GetAccountID(),
                e.GetSaleVanity(),
                !!e.jsondata.sale_vanity_id_valve_approved_for_sale_subpath,
              )
        : c;
    case `hardwarepreview`:
      return j(e) ? `${c}hardware_v2/${p}?beta=1` : c;
    case `communityview`:
      return u + `announcements/detail/` + p;
    case `storeview`:
      if (e.clanSteamID.GetAccountID() == o())
        return `${f.STORE_BASE_URL}meetsteam/${d}`;
      if (m) return `${s(t)}/${e.GetSaleUpdateLandingPageVanity()}`;
      if (h) return A(e, c);
      {
        let t = e.appid
            ? `app/${e.appid}`
            : `group/${e.clanSteamID.GetAccountID()}`,
          n = k() ? `view_v2` : `view`,
          r = e.bOldAnnouncement ? `old_view/${p}` : `${n}/${d}`;
        return `${c}${O()}/${t}/${r}`;
      }
    case `usernewshub`:
      return `${c}${O()}/`;
    default:
      return (l(!1, `Unknown route specified for link`), ``);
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
    { bCanUseLink: r } = v.useContext(g),
    a = d(),
    o = i(),
    s = r && C(e.route, t),
    c = M(t, e.route, s ? `relative` : `absolute`),
    l = !s && c ? p(c) : c,
    f = s || !l ? l : m(l, a),
    h = M(t, `websitehub`, `absolute`),
    b = e.route == `websitehub` ? `` : _.Localize(`#EventBrowse_MoreEventsBtn`),
    x = v.useCallback(() => {
      h && window.location.assign(h);
    }, [h]);
  return t
    ? s
      ? (0, y.jsx)(u, {
          style: e.style,
          className: e.className,
          href: o.createHref({ pathname: f }),
          onClick: (t) => {
            f && (e.onClick?.(t), o.push(f), t.preventDefault());
          },
          onOptionsActionDescription: b,
          onOptionsButton: b ? x : void 0,
          preferredFocus: n,
          children: e.children,
        })
      : (0, y.jsx)(u, {
          href: f,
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
