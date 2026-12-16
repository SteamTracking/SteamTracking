/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/
/* Third-party software licenses can be found at licenses.txt */
import { o as e } from "./chunk~f025431ab0.js";
import {
  B as t,
  C as n,
  E as r,
  M as i,
  N as a,
  Ot as o,
  Rt as s,
  T as c,
  V as l,
  Y as u,
  ct as d,
  lt as f,
  wt as p,
} from "./chunk~01cfc309bf.js";
import {
  An as m,
  Bn as h,
  Dn as g,
  Ds as _,
  En as v,
  Fn as y,
  Ha as b,
  Hs as x,
  Js as ee,
  Mn as S,
  On as C,
  Pn as te,
  Rn as ne,
  Us as re,
  Wa as ie,
  Xi as w,
  _n as ae,
  _s as oe,
  bn as se,
  bs as ce,
  dr as le,
  fs as ue,
  jn as de,
  js as fe,
  kn as pe,
  ms as me,
  pa as he,
  qi as ge,
  sa as _e,
  vn as ve,
  vs as ye,
  vt as be,
  wn as xe,
  xn as Se,
  zn as Ce,
} from "./chunk~3f4314f3b4.js";
import { t as we } from "./chunk~eefd71512b.js";
import { C as Te, S as Ee, v as De } from "./chunk~437071091c.js";
import {
  $ as Oe,
  A as ke,
  C as Ae,
  D as je,
  G as Me,
  I as Ne,
  J as Pe,
  L as Fe,
  M as Ie,
  N as Le,
  O as Re,
  Q as ze,
  S as T,
  T as Be,
  X as Ve,
  Y as He,
  Z as Ue,
  at as We,
  b as Ge,
  ct as E,
  dt as Ke,
  et as qe,
  it as Je,
  j as Ye,
  k as Xe,
  lt as Ze,
  ot as Qe,
  q as $e,
  v as et,
  w as tt,
  y as nt,
} from "./chunk~05a38bc848.js";
import { i as rt, n as it } from "./chunk~2e61cac879.js";
import { s as at } from "./chunk~0111fcd096.js";
import { i as ot, n as st, r as ct, t as lt } from "./chunk~d6c6ad29fc.js";
import { S as ut, W as dt } from "./chunk~af1574091f.js";
import { t as ft } from "./chunk~9d71b14b50.js";
import {
  R as pt,
  X as mt,
  Y as ht,
  a as gt,
  ct as _t,
  i as vt,
  lt as yt,
  s as bt,
} from "./chunk~95ecbf576c.js";
import { t as xt } from "./chunk~395a1fb77b.js";
import { o as St } from "./chunk~4e18b7e430.js";
import {
  $d as Ct,
  $h as wt,
  $s as Tt,
  $u as Et,
  Ad as Dt,
  Ao as Ot,
  As as kt,
  Au as At,
  Bd as jt,
  Bp as Mt,
  Cc as Nt,
  Dd as Pt,
  Df as D,
  Do as Ft,
  Dp as It,
  Ep as Lt,
  Fs as Rt,
  Gf as zt,
  Gi as Bt,
  Is as Vt,
  Jf as Ht,
  Kf as Ut,
  Kh as Wt,
  Kp as Gt,
  Ld as Kt,
  Mi as qt,
  Ms as Jt,
  Nu as Yt,
  Of as Xt,
  Oi as Zt,
  Ol as Qt,
  Oo as $t,
  Op as en,
  Pc as tn,
  Qd as O,
  Qr as nn,
  Ra as rn,
  Rd as an,
  Rf as on,
  Rh as k,
  Rs as sn,
  Sc as cn,
  Sd as ln,
  Ss as un,
  Su as dn,
  Td as fn,
  Tm as pn,
  Ud as mn,
  Wf as hn,
  Wl as gn,
  Wr as _n,
  Wu as vn,
  Xl as yn,
  Xp as bn,
  Yf as xn,
  Yo as Sn,
  Yu as Cn,
  Zf as A,
  Zl as wn,
  Zu as Tn,
  ac as En,
  ah as Dn,
  bc as On,
  bd as kn,
  bu as j,
  du as An,
  hm as jn,
  hs as Mn,
  ia as Nn,
  ic as Pn,
  id as Fn,
  jd as In,
  ju as Ln,
  km as Rn,
  ko as zn,
  ks as Bn,
  ld as Vn,
  lf as Hn,
  lh as Un,
  nf as Wn,
  nh as Gn,
  np as Kn,
  oc as qn,
  oh as Jn,
  pa as Yn,
  qu as Xn,
  ra as Zn,
  sl as Qn,
  tf as $n,
  ud as er,
  uf as tr,
  uh as nr,
  vf as rr,
  vp as M,
  wf as ir,
  wm as ar,
  yf as or,
  zd as sr,
  zf as cr,
} from "./main.js";
var N = f(),
  lr = e(c(), 1),
  P = e(s(), 1),
  ur = P.createContext({ bCanUseLink: !1 }),
  dr = (function (e) {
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
  fr =
    /(?:steampowered\.com|community\.\S+\.steam\.dev|store\.\S+\.steam\.dev|valve\.org\/store|steam\.dev\/store|\.steamchina\.com|steamcommunity\.com|valve\.org\/community|steam\.dev\/community)\/(\w+)(\/|$)/i;
function pr(e) {
  return e.match(fr)?.[1];
}
function mr(e, t) {
  if (!t) return !1;
  let n = pr(window.location.href),
    r = t.GetEventType() == 36 || t.BIsCreatorHomeSaleLanding(),
    i =
      (t.appid ? `games` : `groups`) == n &&
      ((t.appid && t.appid === en.APPID) ||
        (!t.appid && t.clanSteamID.GetAccountID() === en.CLANACCOUNTID));
  switch (e) {
    case `view`:
      return i || !1;
    case `communityview`:
    case `edit`:
    case `editBroadcast`:
    case `publish`:
    case `migrate`:
    case `preview`:
    case `previewsale`:
    case `community_announcehub`:
      return i;
    case `admin`:
      return !r && i;
    case `websitehub`:
      return i || !1;
    case `storeview`:
      return !1;
    case `newshub`:
    case `store`:
    case `usernewshub`:
      return !1;
    case `sale`:
      return !1;
    case `hardwarepreview`:
      return !1;
    default:
      return (wt(!1, `Unknown route specified for link: ` + e), !1);
  }
}
function hr(e) {
  let t =
    M.COMMUNITY_BASE_URL +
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
function gr(e) {
  return wr(e, `sale`, `absolute`);
}
function _r(e) {
  return wr(e, `storeview`, `absolute`);
}
function vr(e, t, n) {
  if (n)
    return (e ? `/games/` + en.VANITY_ID : `/groups/` + en.VANITY_ID) + `/`;
  let r = e ? `ogg/` + e : `gid/` + t.ConvertTo64BitString();
  return M.COMMUNITY_BASE_URL + r + `/`;
}
function yr() {
  return `news`;
}
function br() {
  return !1;
}
function xr(e, t) {
  let n = `${t}curator/${e.clanSteamID.GetAccountID()}`;
  return e.BIsCreatorHomeSaleLanding() && e.GetSaleVanity()
    ? `${n}/sale/${encodeURIComponent(e.GetSaleVanity().toLowerCase())}`
    : n;
}
function Sr(e) {
  if (e.GetEventType() != 36 && !e.BIsCreatorHomeSaleLanding()) return;
  let t = `${M.STORE_BASE_URL}curator/${e.clanSteamID.GetAccountID()}/`;
  return e.GID ? `${t}?previewsale=${e.GID}` : t;
}
function Cr(e) {
  return e.clanSteamID.GetAccountID() === 45479024 && !1;
}
function wr(e, t, n) {
  let { data: r } = jn(e?.appid ? { appid: e.appid } : void 0);
  if (e) return Tr(e, r, t, n);
}
function Tr(e, t, n, r) {
  let i = r === `relative`,
    a = i ? `/` : M.STORE_BASE_URL,
    o = vr(e.appid, e.clanSteamID, i);
  n === `view`
    ? (n = `communityview`)
    : n === `websitehub` && (n = `community_announcehub`);
  let s = e.GID ? e.GID : ``,
    c = e.AnnouncementGID ? e.AnnouncementGID : ``,
    l = e.BIsOGGEvent() && e.appid && t && e.BHasSaleUpdateLandingPageVanity(),
    u = e.GetEventType() == 36 || e.BIsCreatorHomeSaleLanding();
  switch (n) {
    case `publish`:
      return (
        o +
        (e.bOldAnnouncement
          ? `partnerevents/migrate_announcement/` + c
          : `partnerevents/publish/` + s + `?tab=publishing`)
      );
    case `edit`:
      return (
        o +
        (e.bOldAnnouncement
          ? `partnerevents/migrate_announcement/` + c
          : `partnerevents/edit/` + s)
      );
    case `editBroadcast`:
      return (
        o +
        (e.bOldAnnouncement
          ? `partnerevents/migrate_announcement/` + c
          : `partnerevents/edit/` + s) +
        `?tab=broadcast`
      );
    case `migrate`:
      return o + `partnerevents/migrate_announcement/` + c;
    case `preview`:
      return u
        ? o + `partnerevents/previewsale/` + s
        : o +
            (e.bOldAnnouncement
              ? `partnerevents/preview_old_announcement/` + c
              : `partnerevents/preview/` + s);
    case `previewsale`:
      return o + `partnerevents/previewsale/` + s;
    case `admin`:
      return e.BIsCreatorHomeSaleLanding()
        ? `${a}curator/${e.clanSteamID.GetAccountID()}/admin/creatorhome_sales`
        : u
          ? `${a}curator/${e.clanSteamID.GetAccountID()}/admin/creatorhome_link`
          : o + `partnerevents`;
    case `community_announcehub`:
      return o + `announcements`;
    case `newshub`: {
      let t = e.appid
        ? `app/${e.appid}`
        : `group/${e.clanSteamID.GetAccountID()}`;
      return a + `${yr()}/${t}`;
    }
    case `store`:
      return (
        a +
        (e.appid ? `app/` + e.appid : `curator/` + e.clanSteamID.GetAccountID())
      );
    case `sale`:
      return e.jsondata.bSaleEnabled
        ? l
          ? `${ye(t)}/${e.GetSaleUpdateLandingPageVanity()}`
          : u
            ? xr(e, a)
            : a +
              ce(
                e.clanSteamID.GetAccountID(),
                e.GetSaleVanity(),
                !!e.jsondata.sale_vanity_id_valve_approved_for_sale_subpath,
              )
        : a;
    case `hardwarepreview`:
      return Cr(e) ? `${a}hardware_v2/${c}?beta=1` : a;
    case `communityview`:
      return o + `announcements/detail/` + c;
    case `storeview`:
      if (e.clanSteamID.GetAccountID() == De())
        return `${M.STORE_BASE_URL}meetsteam/${s}`;
      if (l) return `${ye(t)}/${e.GetSaleUpdateLandingPageVanity()}`;
      if (u) return xr(e, a);
      {
        let t = e.appid
            ? `app/${e.appid}`
            : `group/${e.clanSteamID.GetAccountID()}`,
          n = br() ? `view_v2` : `view`,
          r = e.bOldAnnouncement ? `old_view/${c}` : `${n}/${s}`;
        return `${a}${yr()}/${t}/${r}`;
      }
    case `usernewshub`:
      return `${a}${yr()}/`;
    default:
      return (wt(!1, `Unknown route specified for link`), ``);
  }
}
function Er(e, t, n) {
  return wr(e, t, n === `forceAbsolute` || !mr(t, e) ? `absolute` : `relative`);
}
function Dr(e) {
  let { eventModel: t, route: n, bPopup: r = !0 } = e,
    i = mr(n, t),
    a = wr(t, n, i ? `relative` : `absolute`);
  return (
    P.useEffect(() => {
      a && (r ? window.open(a) : window.location.assign(a));
    }, [r, a]),
    i && a ? (0, N.jsx)(p, { push: !0, to: a }) : null
  );
}
function Or(e, t, n) {
  let r = vr(e, t, !1);
  switch (n) {
    case `admin`:
      return r + `partnerevents`;
    default:
      return ``;
  }
}
function kr(e) {
  let { eventModel: t, preferredFocus: n } = e,
    { bCanUseLink: r } = P.useContext(ur),
    i = nn(),
    a = o(),
    s = r && mr(e.route, t),
    c = wr(t, e.route, s ? `relative` : `absolute`),
    l = !s && c ? Jt(c) : c,
    u = s || !l ? l : _n(l, i),
    d = wr(t, `websitehub`, `absolute`),
    f =
      e.route == `websitehub` ? `` : rr.Localize(`#EventBrowse_MoreEventsBtn`),
    p = P.useCallback(() => {
      d && window.location.assign(d);
    }, [d]);
  return t
    ? s
      ? (0, N.jsx)(Yt, {
          style: e.style,
          className: e.className,
          href: a.createHref({ pathname: u }),
          onClick: (t) => {
            u && (e.onClick?.(t), a.push(u), t.preventDefault());
          },
          onOptionsActionDescription: f,
          onOptionsButton: f ? p : void 0,
          preferredFocus: n,
          children: e.children,
        })
      : (0, N.jsx)(Yt, {
          href: u,
          style: e.style,
          className: e.className,
          onClick: e.onClick,
          preferredFocus: n,
          onOptionsActionDescription: f,
          onOptionsButton: f ? p : void 0,
          children: e.children,
        })
    : null;
}
function Ar(e) {
  return (0, N.jsxs)(`a`, {
    href: e.strURL,
    className: He.Box,
    "data-modal-content-sizetofit": !!e.bSizeToFit,
    "data-appid": e.appid,
    "data-publishedfileid": e.publishedfileid,
    children: [
      (0, N.jsx)(qe, { strURL: e.strPreviewURL }),
      (0, N.jsxs)(Ve, {
        children: [
          (0, N.jsx)(Oe, { children: e.strTitle }),
          (0, N.jsx)(`div`, {
            children: (0, N.jsx)(`span`, {
              className: He.Type,
              children: e.strType,
            }),
          }),
          e.author && (0, N.jsx)($e, { children: e.author }),
          (0, N.jsx)(ze, { children: e.strDescription }),
        ],
      }),
    ],
  });
}
var jr = class extends st {
    m_LinkFilter = Gn;
    m_parentNode = void 0;
    m_mapHostToComponent;
    m_globalStoreLink;
    constructor(e, t, n, r) {
      (super(e),
        (this.m_parentNode = t),
        (this.m_mapHostToComponent = n),
        (this.m_globalStoreLink = r));
    }
    AppendText(e, t = !1) {
      let n = e;
      if (
        (t || this.m_parentNode?.tag == `*`) &&
        (this.m_parentNode == null || this.m_parentNode.tag != `img`)
      ) {
        let e = this.m_LinkFilter.exec(n);
        for (; e;) {
          if (e.index > 0) {
            let n = e.input.substring(0, e.index);
            super.AppendText(n, t);
          }
          let r = e[0],
            i = !1;
          if (this.m_mapHostToComponent) {
            for (let e = 0; e < this.m_mapHostToComponent.length; ++e)
              if (this.m_mapHostToComponent[e].urlRegExp.exec(r)) {
                ((i = !0),
                  super.AppendNode(
                    this.m_mapHostToComponent[e].fnBBComponent(
                      r,
                      this.m_globalStoreLink,
                    ),
                  ));
                break;
              }
          }
          (i || super.AppendNode(E(r)),
            (n = e.input.substring(e.index + r.length)),
            (e = this.m_LinkFilter.exec(n)));
        }
      }
      n.length > 0 && super.AppendText(n, t);
    }
  },
  Mr = class extends st {
    m_parentNode = void 0;
    constructor(e, t) {
      (super(e), (this.m_parentNode = t));
    }
    AppendText(e, t = !1) {
      let n = e;
      if (!this.m_parentNode || !_e.includes(this.m_parentNode.tag))
        for (let e = Gn.exec(n); e; e = Gn.exec(n))
          (e.index > 0 && super.AppendText(n.substring(0, e.index), t),
            (n = n.substring(e.index + e[0].length)));
      n.length > 0 && super.AppendText(n, t);
    }
  },
  Nr = `[ː:]([a-zA-Z0-9_]+)[ː:]`,
  Pr = class extends st {
    m_EmoteRegex = new RegExp(Nr);
    AppendText(e, t = !1) {
      let n = e;
      if (e.length >= 3) {
        let e = this.m_EmoteRegex.exec(n);
        for (; e;) {
          if (e.index > 0) {
            let n = e.input.substring(0, e.index);
            super.AppendText(n, t);
          }
          let r = e[1];
          (super.AppendNode(P.createElement(et, { emoticon: r }, [])),
            (n = e.input.substring(e.index + r.length + 2)),
            (e = this.m_EmoteRegex.exec(n)));
        }
      }
      n.length > 0 && super.AppendText(n, t);
    }
  },
  Fr = class extends st {
    m_parentNode = void 0;
    constructor(e, t) {
      (super(e), (this.m_parentNode = t));
    }
    AppendText(e, t = !1) {
      let n = e;
      (this.m_parentNode &&
        this.m_parentNode.tag == `img` &&
        !Ir(n) &&
        (n = Rt(n)),
        super.AppendText(n, t));
    }
  };
function Ir(e) {
  let t = e.trim();
  return (
    t.startsWith(`{STEAM_CLAN_IMAGE}`) || t.startsWith(`{STEAM_CLAN_LOC_IMAGE}`)
  );
}
var Lr =
  /^(#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})|[a-z-]+\([^;{}]*\)|[a-z]+)$/i;
function Rr(e) {
  return e ? Lr.test(e.trim()) : !1;
}
function zr(e, t) {
  return Rr(e) ? e : t;
}
var Br = `NiXfRuagfO4-`;
function Vr(e) {
  let { inputType: t, id: n, bApplyUserContentPref: r } = e,
    i = t == `bundle` ? `bundle` : t == `sub` ? `sub` : `game`,
    a = b(n, i),
    { data: o } = jn(a),
    { data: s, isPending: c } = pn(r ? a : void 0);
  if (!o) return null;
  if (r) {
    if (c) return null;
    if (s?.filter_failure == 40 || s?.filter_failure == 50) {
      let e = `#StoreCapsule_App_Excluded`;
      switch (t) {
        case `sub`:
          e = `#StoreCapsule_Package_Excluded`;
          break;
        case `bundle`:
          e = `#StoreCapsule_Bundle_Excluded`;
      }
      return (0, N.jsx)(`div`, {
        className: j(Br, `AppSummaryWidgetCtn`),
        children: Ct(
          e,
          (0, N.jsx)(`a`, { href: M.STORE_BASE_URL + `account/preferences/` }),
        ),
      });
    }
  }
  return (0, N.jsx)(`div`, {
    className: j(Br, `AppSummaryWidgetCtn`),
    children: (0, N.jsx)(he, {
      id: n,
      type: i,
      bShowDemoButton: o.type == 1,
      bAllowTwoLinesForHeader: !0,
      bPreferAssetWithoutOverride: !1,
    }),
  });
}
var Hr =
    /(?:steamcommunity\.com|valve\.org\/community|community\.\S+\.steam\.dev|steam\.dev\/community)\/(games|app|ogg|gid|groups)\/(\w+)\/partnerevents\/view\/(\d+)/i,
  Ur =
    /(?:steampowered\.com|valve\.org\/store|store\.\S+\.steam\.dev|steam\.dev\/store|store\.steamchina\.com)\/(?:news|newshub)\/(group|app)\/(\w+)\/view\/(\d+)/i,
  Wr =
    /(?:steamcommunity\.com|valve\.org\/community|steam\.dev\/community|community\.\S+\.steam\.dev|my\.steamchina\.com)\/(games|app|ogg|gid|groups)\/(\w+)\/(?:announcements\/detail|partnerevents\/view_old_announcement)\/(\d+)/i;
function Gr(e, t) {
  let n = new RegExp(e).exec(t);
  if (!n || n.length <= 3) return;
  let r = n[3];
  if (r)
    switch (n[1]) {
      case `gid`:
        return { eventGID: r, strClanSteamID64: n[2] };
      case `group`:
        return { eventGID: r, clanAccountID: Number.parseInt(n[2]) };
      case `groups`:
        return { eventGID: r, strGroupVanity: n[2] };
      default:
        return isNaN(+n[2])
          ? { eventGID: r, strOGGVanity: n[2] }
          : { eventGID: r, appid: Number(n[2]) };
    }
}
function Kr(e, t, n, r, i) {
  let a = d(),
    o = bn();
  return u(Jr(a, o, e, t, n, r, i)).data ?? void 0;
}
function qr(e, t, n, r, i) {
  return [`useEventImageForSizeAsArrayWithFallback`, e?.GID, t, n, r, i];
}
function Jr(e, t, n, r, i, a, o) {
  return {
    queryKey: qr(n, r, i, a, o),
    enabled: n && !!n.GID,
    queryFn: async () => {
      if (!n) return null;
      let s = [];
      if (!n.BImageNeedScreenshotFallback(r, i)) {
        let o = await e.ensureQueryData(Se(e, t, n, r, i, a));
        if ((o && s.push(o), a != _.full)) {
          let a = await e.ensureQueryData(Se(e, t, n, r, i, _.full));
          a && s.push(a);
        }
      }
      if (!o && s.length == 0) {
        let r = await e.ensureQueryData(xe(e, t, n));
        r && s.push(r);
      }
      return s;
    },
  };
}
function Yr({ clanSteamID: e, strVanity: t, strGroupVanity: n }) {
  let r = t !== void 0 || n !== void 0,
    { data: i, isPending: a } = Te(
      r ? (t ?? n ?? ``) : ``,
      t === void 0 ? `group` : `store`,
    );
  if (!r) return e?.GetAccountID();
  if (!a) return i?.clanAccountID ?? null;
}
function Xr(e) {
  let { appid: t, announcementGID: n, eventGID: r, strURL: i } = e,
    a = Yr(e),
    o = a === null,
    {
      data: s,
      isPending: c,
      isError: l,
    } = le(
      o
        ? void 0
        : {
            clanAccountID: a ?? void 0,
            appid: t,
            eventGID: r,
            announcementGID: n,
          },
    ),
    u = ee(t || s?.appid || void 0),
    { data: d } = jn(u);
  if (o || l || s === null) return E(i);
  if (c || !s) return (0, N.jsx)(we, {});
  let f = Mt(M.LANGUAGE),
    p = s.GetNameWithFallback(f),
    m = s.GetSubTitleWithSummaryFallback(f),
    h = d?.name,
    g = Hn(s.GetStartTimeAndDateUnixSeconds());
  return (0, N.jsxs)(kr, {
    eventModel: s,
    route: dr.k_eView,
    className: He.Box,
    "data-modal-content-sizetofit": !0,
    "data-appid": t,
    children: [
      (0, N.jsx)(Zr, { ...e, event: s }),
      (0, N.jsxs)(Ve, {
        children: [
          (0, N.jsxs)($e, {
            children: [
              O(
                s.type == 28
                  ? `#EventDisplay_Share_Announcement`
                  : `#EventDisplay_Share_Event`,
                h ?? ``,
              ),
              (0, N.jsx)(Ue, { children: g }),
            ],
          }),
          (0, N.jsx)(Oe, {
            children: (0, N.jsx)(`div`, { className: He.Type, children: p }),
          }),
          (0, N.jsx)(ze, { children: m }),
        ],
      }),
    ],
  });
}
function Zr(e) {
  let {
      event: t,
      fnFilterImageURLsForKnownFailures: n,
      fnImageFailureCallback: r,
    } = e,
    i = Kr(t, `capsule`, Mt(M.LANGUAGE), _.capsule_main) ?? [];
  return (
    i && n && (i = n(i)),
    (0, N.jsx)(Ke, {
      className: He.Preview,
      rgSources: i ?? [],
      onIncrementalError: (e, t, n) => r && r(t),
    })
  );
}
var Qr =
    /(?:steampowered\.com|store\.steamchina\.com|store[\w-]*\.(?:[\w.-]+\.)?(?:steam\.dev|valve\.org)|valve\.org\/store)\/(app|bundle|sub)\/(\d+)/i,
  $r = [`store.steampowered.com`, `store.steamchina.com`],
  ei = [`steampowered.com`, `steamcommunity.com`],
  ti = [`steamchina.com`],
  ni = [`steam.dev`, `valve.org`];
function ri(e, t) {
  return t.some((t) => e == t || e.endsWith(`.${t}`));
}
function ii(e) {
  let t = kt(e).toLocaleLowerCase(),
    n = kt(M.STORE_BASE_URL).toLocaleLowerCase(),
    r = kt(M.COMMUNITY_BASE_URL).toLocaleLowerCase();
  return t == n || t == r
    ? !0
    : $r.includes(n)
      ? ri(t, ri(n, ti) ? ti : ei)
      : ri(t, [...ei, ...ti, ...ni]);
}
function ai(e) {
  if (ii(e)) return oi(e);
}
function oi(e) {
  let t = new RegExp(Qr).exec(e);
  if (!t || t.length <= 2) return;
  let n = t[1].toLowerCase(),
    r = Number(t[2]);
  if (r > 0 && Xt(n))
    return {
      id: r,
      strItemType: n,
      storeItemKey:
        n == `sub`
          ? { packageid: r }
          : n == `bundle`
            ? { bundleid: r }
            : { appid: r },
    };
}
function si(e) {
  return !!e && (e.GetEventType() == 36 || e.GetEventType() == 20);
}
function ci(e) {
  let t = si(e),
    n = t ? e.clanSteamID.GetAccountID() : void 0,
    { data: r, isLoading: i } = Ee(n),
    { data: a, isLoading: o } = x(n);
  if (!t) return null;
  if (!(i || o)) return !a || !r || !be(e, r) ? null : (a.appids ?? []);
}
function li(e, t) {
  return e === null || (t.length > 0 && t.every((t) => e.includes(t)));
}
function ui(e, t) {
  let n = ci(t);
  if (e.appid === void 0) return !0;
  if (!(e.appid > 0)) return !1;
  if (n !== void 0) return li(n, [e.appid]);
}
function di({ link: e, strURL: t, eventModel: n, bAnnouncement: r }) {
  let i = ui(e, n);
  if (i === void 0) return null;
  if (!i) return E(t, n);
  let a =
    e.strClanSteamID64 === void 0
      ? e.clanAccountID === void 0
        ? void 0
        : xn.InitFromClanID(e.clanAccountID, M.EUNIVERSE)
      : new xn(e.strClanSteamID64);
  return (0, N.jsx)(Xr, {
    appid: e.appid,
    clanSteamID: a,
    strVanity: e.strOGGVanity,
    strGroupVanity: e.strGroupVanity,
    eventGID: r ? void 0 : e.eventGID,
    announcementGID: r ? e.eventGID : void 0,
    strURL: t,
  });
}
function fi(e, t, n, r = !1) {
  if (ii(t)) {
    let i = Gr(e, t);
    if (i)
      return (0, N.jsx)(di, {
        link: i,
        strURL: t,
        eventModel: n?.event,
        bAnnouncement: r,
      });
  }
  return E(t, n?.event);
}
function pi(e, t) {
  return fi(Ur, e, t);
}
function mi(e, t) {
  return fi(Hr, e, t);
}
function hi(e, t) {
  return fi(Wr, e, t, !0);
}
var gi = /community.+sharedfiles\/filedetails\/\?id=\d+/i;
function _i(e) {
  if (!gi.test(e)) return;
  let t = e.split(`?`);
  if (t.length == 2) return new URLSearchParams(t[1]).get(`id`) ?? void 0;
}
function vi(e) {
  let { sharedFileID: t } = e,
    { data: n } = Fe(t),
    r = M.COMMUNITY_BASE_URL + `sharedfiles/filedetails/?id=`,
    i = n ?? {
      sharedfileid: t,
      title: O(`#Loading`),
      description: ``,
      type: ``,
      previewurl: ``,
      appid: 0,
      url: r + t,
    },
    a = Jn(i.url) ? r + i.url : i.url,
    o = i.personnaname !== void 0 && i.personnaname.length > 0;
  return (0, N.jsx)(Ar, {
    strURL: a,
    strTitle: i.title,
    strPreviewURL: i.previewurl,
    strType: i.type,
    strDescription: i.description,
    author:
      o &&
      Wn(`#EventEditor_Author`, (0, N.jsx)(Pe, { children: i.personnaname })),
    publishedfileid: t,
    appid: i.appid,
    bSizeToFit: i.bSizeToFit,
  });
}
var yi = `x-q4pa21GtQ-`,
  bi = `jjfjy77nkEg-`,
  xi = `xk1sG-uqpwY-`,
  Si = `XZqUhfrxufg-`,
  Ci = `h4V9nI3kyqU-`,
  wi = `gCqj4CIOecY-`,
  Ti = /sketchfab\.com\/(?:models\/(?:[^/\s]+-)?)([a-z0-9]{32})/i;
function Ei(e) {
  return [`sketchfab_oembed`, e];
}
function Di(e) {
  return `https://sketchfab.com/oembed?url=https://sketchfab.com/models/${encodeURIComponent(e)}`;
}
function Oi(e) {
  return {
    queryKey: Ei(e),
    queryFn: async () => {
      let t = await fetch(Di(e));
      if (t.status === 404) return null;
      if (!t.ok) throw Error(`sketchfab oembed returned ${t.status}`);
      return await t.json();
    },
    enabled: !0,
    staleTime: 36e5,
    retry: !1,
  };
}
function ki(e) {
  return u(Oi(e));
}
function Ai(e) {
  let { modelID: t } = e,
    [n, r] = P.useState(!0),
    { data: i } = ki(t);
  if (n) {
    let e = () => r(!1);
    return (0, N.jsxs)(`div`, {
      className: xi,
      role: `button`,
      tabIndex: 0,
      onClick: e,
      onKeyDown: (t) => {
        (t.key === `Enter` || t.key === ` `) && (t.preventDefault(), e());
      },
      children: [
        i?.thumbnail_url &&
          (0, N.jsx)(`img`, {
            className: `FFbDls5-Ssk-`,
            src: i.thumbnail_url,
            alt: i.title,
          }),
        (0, N.jsx)(`img`, { className: yi, alt: `` }),
        (0, N.jsxs)(`div`, {
          className: Si,
          children: [
            (0, N.jsxs)(`div`, {
              className: Ci,
              children: [
                (0, N.jsx)(`span`, {
                  className: wi,
                  children: O(`#EventDisplay_Sketchfab`),
                }),
                i?.title && (0, N.jsxs)(`div`, { children: [i.title, `\xA0`] }),
              ],
            }),
            i?.author_name &&
              (0, N.jsx)(`div`, {
                className: `-r4s23p52-0-`,
                children: i.author_name,
              }),
          ],
        }),
      ],
    });
  }
  return (0, N.jsx)(`div`, {
    className: bi,
    children: (0, N.jsx)(`iframe`, {
      className: bi,
      title: i?.title ?? t,
      src: `https://sketchfab.com/models/${encodeURIComponent(t)}/embed?autostart=1`,
      frameBorder: 0,
      allowFullScreen: !0,
    }),
  });
}
var ji =
  /(?:steampowered\.com|valve\.org\/store|steam\.dev\/store|store\.[\w.-]+\.steam\.dev|store\.steamchina\.com)\/points\/shop\/.*reward\/(\d+)$/i;
function Mi(e) {
  let t = ji.exec(e),
    n = t ? Number(t[1]) : 0;
  return n > 0 ? n : void 0;
}
function Ni(e) {
  return ii(e) ? Mi(e) : void 0;
}
var Pi = `_8mFolns3-hw-`;
function Fi(e) {
  let { defid: t } = e,
    n = kf(t);
  if (!n || !n.community_item_data) return null;
  let r = n.appid,
    i = n.community_item_data.item_image_large,
    a = `${M.MEDIA_CDN_COMMUNITY_URL}images/items/${r}/${i}`;
  return (0, N.jsx)(`div`, {
    className: Pi,
    children: (0, N.jsx)(Mn, {
      toolTipContent: n.community_item_data.item_description,
      children: (0, N.jsx)(`img`, {
        src: a,
        alt: n.community_item_data.item_title,
      }),
    }),
  });
}
var Ii = /:\/\/medal.tv\/(?:clip|clips)\/([a-z0-9]+)/i,
  Li = /twitter\.com\/(\w+)(\/?)$/i,
  Ri = /twitter\.com\/hashtag\/(\w+)(\/?)$/i,
  zi = /twitch\.tv\/(\w+)(\/?)$/i,
  Bi =
    /(?:steamcommunity\.com|valve\.org\/community|steam\.dev\/community|community\.\S+\.steam\.dev|my\.steamchina\.com)\/id\/(\w+)(\/?)$/i;
function Vi() {
  return M.EREALM === Gt.k_ESteamRealmChina;
}
var Hi = new Map();
function Ui() {
  let e = M.EREALM,
    t = Hi.get(e);
  return (
    t ||
      ((t = Vi()
        ? [
            { urlRegExp: new RegExp(Qr), fnBBComponent: Yi },
            { urlRegExp: new RegExp(Hr), fnBBComponent: mi },
            { urlRegExp: new RegExp(Ur), fnBBComponent: pi },
            { urlRegExp: new RegExp(Wr), fnBBComponent: hi },
            { urlRegExp: new RegExp(Bi), fnBBComponent: ta },
          ]
        : [
            {
              urlRegExp: new RegExp(/youtu.be|youtube.com/i),
              fnBBComponent: Ne,
            },
            { urlRegExp: new RegExp(gi), fnBBComponent: Ji },
            { urlRegExp: new RegExp(Qr), fnBBComponent: Yi },
            { urlRegExp: new RegExp(Hr), fnBBComponent: mi },
            { urlRegExp: new RegExp(Ur), fnBBComponent: pi },
            { urlRegExp: new RegExp(Wr), fnBBComponent: hi },
            { urlRegExp: new RegExp(Ii), fnBBComponent: Ki },
            { urlRegExp: new RegExp(Ti), fnBBComponent: qi },
            { urlRegExp: new RegExp(Li), fnBBComponent: Qi },
            { urlRegExp: new RegExp(Ri), fnBBComponent: $i },
            { urlRegExp: new RegExp(zi), fnBBComponent: ea },
            { urlRegExp: new RegExp(Bi), fnBBComponent: ta },
            { urlRegExp: new RegExp(ji), fnBBComponent: Zi },
          ]),
      Hi.set(e, t)),
    t
  );
}
function Wi(e) {
  return Ui().find((t) => !!t.urlRegExp.exec(e));
}
function Gi(e) {
  return P.useMemo(() => Wi(e), [e]);
}
function Ki(e, t) {
  if (Vi()) return null;
  let n = new RegExp(Ii).exec(e);
  if (n && n.length > 1) {
    let e = n[1];
    if (e?.length > 0) {
      let n =
        `https://medal.tv/clip/` +
        e +
        `/?autoplay=0&donate=0` +
        (t && t.event ? `&steamappid=` + t.event.appid : ``);
      return (0, N.jsx)(`iframe`, {
        className: y,
        src: n,
        title: e,
        frameBorder: 0,
        allow: `autoplay`,
      });
    }
  }
  return E(e, t?.event);
}
function qi(e, t) {
  let n = new RegExp(Ti).exec(e);
  if (n && n.length > 1) {
    let e = n[1];
    if (e && e.length > 1) return (0, N.jsx)(Ai, { modelID: e });
  }
  return E(e, t?.event);
}
function Ji(e, t) {
  let n = _i(e);
  return n === void 0 ? E(e, t?.event) : (0, N.jsx)(vi, { sharedFileID: n });
}
function Yi(e, t) {
  let n = ai(e);
  return n
    ? (0, N.jsx)(Xi, {
        eventModel: t?.event,
        inputID: n.id,
        inputType: n.strItemType,
        fallbackUrl: e,
      })
    : E(e, t?.event);
}
function Xi(e) {
  let { inputID: t, inputType: n, eventModel: r, fallbackUrl: i } = e,
    a = ie(t, n),
    { data: o } = jn(a),
    s = ci(r),
    c;
  return (
    s === null
      ? (c = !0)
      : s && o && (c = li(s, o.appid ? [o.appid] : (o.included_appids ?? []))),
    c === void 0
      ? null
      : c
        ? (0, N.jsx)(Vr, { id: t, inputType: n, bApplyUserContentPref: !0 })
        : E(i, r)
  );
}
function Zi(e, t) {
  let n = Ni(e);
  return n
    ? (0, N.jsx)(`div`, {
        className: j(te),
        children: (0, N.jsx)(Fi, { defid: n, url: e }),
      })
    : E(e, t?.event);
}
function Qi(e, t) {
  return Vi() ? null : na(e, (0, N.jsx)(wn, {}), `@`, t);
}
function $i(e, t) {
  return Vi() ? null : na(e, (0, N.jsx)(wn, {}), `#`, t);
}
function ea(e, t) {
  return Vi() ? null : na(e, (0, N.jsx)(yn, {}), void 0, t);
}
function ta(e, t) {
  return na(e, (0, N.jsx)(Qt, {}), void 0, t);
}
function na(e, t, n, r) {
  let i,
    a = e.endsWith(`/`) ? e.length - 1 : e.length,
    o = e.lastIndexOf(`/`, a - 1);
  (o != -1 && o + 1 < e.length && (i = e.substring(o + 1, a)),
    n && i && (i = n + i));
  let s = E(e, r?.event, i ?? e);
  return (0, N.jsxs)(`div`, {
    className: h,
    children: [(0, N.jsx)(`div`, { className: Ce, children: t }), s],
  });
}
function ra(e) {
  switch (e) {
    case `button`:
      return j(de, `LinkButton`);
    case `pill`:
      return j(S, `LinkPill`);
    default:
      return j(m, `Link`);
  }
}
function ia(e, t, n) {
  let r = ``;
  return (
    e == `button` && t && (r += `background-color: ${t};`),
    e == `pill` && n && (r += `color: ${n};`),
    r.length == 0 ? void 0 : r
  );
}
function aa(e, t, n) {
  let r;
  return (
    (e == `button` || e == `pill`) && t && (r = { backgroundColor: t }),
    (e == `button` || e == `pill`) && n && (r = { ...(r ?? {}), color: n }),
    r
  );
}
function oa(e, t) {
  let n = (
    typeof e == `string`
      ? e
      : Array.isArray(e) && e.length == 1 && typeof e[0] == `string`
        ? e[0]
        : void 0
  )?.trim();
  return !n || !t || n != t.trim();
}
function sa(e) {
  let t = dt(T(e.args) || T(e.args, `href`)),
    n = T(e.args, `style`),
    r = T(e.args, `id`),
    i = zr(T(e.args, `buttoncolor`) || T(e.args, `bgcolor`), void 0),
    a = zr(T(e.args, `labelcolor`) || T(e.args, `color`), void 0),
    o = ra(n),
    s = e.context.event,
    c = fe(t, e.language, s?.rtime32_last_modified),
    l = Gi(oa(e.children, t) ? `` : (t ?? ``));
  if (e.context.bStripLinks) return e.children || ``;
  if (l && t) return l.fnBBComponent(t, { event: e.context.event });
  if (c === void 0 || c == null) return e.children || ``;
  t = typeof c == `string` ? c : c[1];
  let u = aa(n, i, a);
  return typeof t == `string` && t.length > 0 && t[0] == `#`
    ? (0, N.jsx)(Yt, { className: o, href: t, style: u, children: e.children })
    : t == `steam://settings/account`
      ? (0, N.jsx)(un, {
          className: o,
          href: `steam://settings/account`,
          children: e.children,
        })
      : (0, N.jsx)(Ze, {
          className: o,
          url: t,
          event: e.context.event,
          id: r,
          style: u,
          children: e.children,
        });
}
function ca(e) {
  let t = T(e.args, `href`),
    n = Gi(t);
  return e.context.bStripLinks
    ? e.children || ``
    : n
      ? n.fnBBComponent(t, { event: e.context.event })
      : (0, N.jsx)(sa, { ...e });
}
var la = `hPeepTEP2A0-`,
  ua = `RzxfM12jbio-`,
  da = `kQJ64kMGQbg-`,
  fa = `_74WMutU3Gxc-`,
  pa = (0, P.createContext)({});
function ma(e) {
  let {
      autoplayEnabled: t,
      setAutoplayEnabled: n,
      playerVolume: r,
      setPlayerVolume: i,
      audioMuted: a,
      setAudioMuted: o,
      children: s,
    } = e,
    c = (0, P.useMemo)(
      () => ({
        m_bAutoplayEnabled: t,
        m_fnSetAutoplayEnabled: n,
        m_nPlayerVolume: r,
        m_fnSetPlayerVolume: i,
        m_bAudioMuted: a,
        m_fnSetAudioMuted: o,
      }),
      [t, n, r, i, a, o],
    );
  return (0, N.jsx)(pa.Provider, { value: c, children: s });
}
function ha() {
  return (0, P.useContext)(pa);
}
var ga = 5,
  _a = (function (e) {
    return (
      (e[(e.None = 0)] = `None`),
      (e[(e.Play = 1)] = `Play`),
      (e[(e.Pause = 2)] = `Pause`),
      e
    );
  })({}),
  F = class {
    m_elVideo = null;
    m_player = null;
    m_listeners = new ir();
    m_persistState = {};
    m_fnOnPlaybackEnd;
    m_fnOnPlayPauseChange;
    m_fnOnMuteChange;
    m_bMuteWhenAutoplayBlocked = !1;
    m_strStatsURL = ``;
    m_bSentStats = !1;
    m_bPaused = !1;
    m_bUserInputNeeded = !1;
    m_bMuted = !1;
    m_nVolume = 1;
    m_eFailureReason = gt.Invalid;
    m_maxDimensions = null;
    m_bPlaybackStarted = !1;
    m_bBuffering = !0;
    m_bHasCaptions = !1;
    m_bShowingCaption = !1;
    m_nPlaybackTime = 0;
    m_nVideoStartTime = 0;
    m_nVideoDuration = 0;
    m_nBufferedEndTime = 0;
    constructor(e) {
      (t(this), (this.m_persistState = e || {}));
    }
    IsPaused() {
      return this.m_bPaused;
    }
    GetUserInputNeeded() {
      return this.m_bUserInputNeeded;
    }
    GetPlaybackTime() {
      return this.m_nPlaybackTime;
    }
    GetBufferedEndTime() {
      return this.m_nBufferedEndTime;
    }
    GetTimelineDuration() {
      return this.m_nVideoDuration;
    }
    GetVolume() {
      return this.m_nVolume;
    }
    GetMuted() {
      return this.m_bMuted;
    }
    GetMaxVideoDimensions() {
      return this.m_maxDimensions;
    }
    HasPlaybackStarted() {
      return this.m_bPlaybackStarted;
    }
    IsBuffering() {
      return this.m_bBuffering;
    }
    HasCaptions() {
      return this.m_bHasCaptions;
    }
    IsShowingCaption() {
      return this.m_bShowingCaption;
    }
    Start(e, t, n, r, i) {
      (this.Stop(),
        (this.m_strStatsURL = i || ``),
        (this.m_elVideo = e),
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
          `volumechange`,
          this.OnVolumeChange,
        ),
        this.m_listeners.AddEventListener(
          this.m_elVideo,
          `ended`,
          this.OnVideoEnd,
        ),
        this.m_listeners.AddEventListener(
          this.m_elVideo,
          `valve-ended`,
          this.OnVideoValveEnded,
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
          `valve-userinputneeded`,
          this.OnUserInputNeeded,
        ),
        this.m_listeners.AddEventListener(
          this.m_elVideo,
          `valve-metadatachanged`,
          this.OnMetadataChanged,
        ),
        this.m_listeners.AddEventListener(
          this.m_elVideo,
          `valve-captionschange`,
          this.OnCaptionsChange,
        ),
        this.m_listeners.AddEventListener(window, `pagehide`, this.SendStats),
        (this.m_player = new vt(this.m_elVideo)),
        this.m_player.SetTimeoutAfterFailedDownload(!1));
      let a =
        this.m_persistState.m_bAudioMuted !== void 0 &&
        this.m_persistState.m_bAudioMuted;
      this.SetMute(a, !0);
      let o =
        this.m_persistState.m_nPlayerVolume === void 0
          ? 1
          : this.m_persistState.m_nPlayerVolume;
      (this.SetVolume(o, !0),
        this.m_player.SetMuteOnAutoplayBlocked(this.m_bMuteWhenAutoplayBlocked),
        this.m_player.PlayMPD(t, n, r));
    }
    Stop() {
      (this.SendStats(),
        this.m_listeners.Unregister(),
        this.m_player && this.m_player.Close(),
        (this.m_elVideo = null),
        (this.m_player = null),
        (this.m_bPaused = !1),
        (this.m_bUserInputNeeded = !1),
        (this.m_nPlaybackTime = 0),
        (this.m_nVideoStartTime = 0),
        (this.m_nVideoDuration = 0),
        (this.m_nBufferedEndTime = 0));
    }
    IsInitialized() {
      return !!this.m_player && !!this.m_elVideo;
    }
    OnVideoPlaying() {
      let e = this.m_bPaused;
      ((this.m_bPaused = !1),
        (this.m_bUserInputNeeded = !1),
        e && this.m_fnOnPlayPauseChange && this.m_fnOnPlayPauseChange(!0));
    }
    OnVideoPause() {
      let e = this.m_bPaused;
      ((this.m_bPaused = !0),
        !e && this.m_fnOnPlayPauseChange && this.m_fnOnPlayPauseChange(!1));
    }
    OnVideoTimeUpdate() {
      this.IsInitialized() &&
        ((this.m_nVideoStartTime = this.m_player.GetAvailableVideoStartTime()),
        (this.m_nVideoDuration =
          this.m_player.GetBufferedLiveEdgeTime() - this.m_nVideoStartTime),
        (this.m_nPlaybackTime =
          this.m_player.GetCurrentPlayTime() - this.m_nVideoStartTime),
        (this.m_nBufferedEndTime =
          this.m_player.GetBufferedEndTime() - this.m_nVideoStartTime),
        (this.m_bBuffering = this.m_player.IsBuffering()),
        this.m_bBuffering || (this.m_bPlaybackStarted = !0));
    }
    OnVolumeChange() {
      this.IsInitialized() && this.SetMuteInternal(this.m_player.IsMuted());
    }
    OnVideoEnd() {}
    OnVideoValveEnded() {
      this.m_fnOnPlaybackEnd && this.m_fnOnPlaybackEnd();
    }
    OnDownloadFailed(e) {
      (console.log(`video download failed`, e.detail),
        (this.m_eFailureReason = e.detail || gt.PlaybackError));
    }
    OnUserInputNeeded() {
      this.m_bUserInputNeeded = !0;
    }
    OnMetadataChanged() {
      if (!this.IsInitialized()) return;
      let e = this.m_player.GetMaxWidthAndHeight();
      e &&
        ((this.m_maxDimensions &&
          this.m_maxDimensions.nWidth == e.nWidth &&
          this.m_maxDimensions.nHeight == e.nHeight) ||
          (this.m_maxDimensions = e));
    }
    OnCaptionsChange() {
      this.IsInitialized() &&
        ((this.m_bHasCaptions = this.m_player.BHasTimedText()),
        (this.m_bShowingCaption = this.m_player.IsShowingCaption()));
    }
    UserInputReceived() {
      this.IsInitialized() &&
        ((this.m_bUserInputNeeded = !1), this.m_player.SeekAndPlay(0));
    }
    SetVolume(e, t = !1) {
      this.IsInitialized() &&
        ((this.m_nVolume = e),
        this.m_player.SetVolume(e),
        !t &&
          this.m_persistState.m_fnSetPlayerVolume &&
          this.m_persistState.m_fnSetPlayerVolume(e));
    }
    SetMute(e, t = !1) {
      this.IsInitialized() &&
        (this.SetMuteInternal(e),
        this.m_player.SetMuted(e),
        !t &&
          this.m_persistState.m_fnSetAudioMuted &&
          this.m_persistState.m_fnSetAudioMuted(e));
    }
    SetMuteInternal(e) {
      this.m_bMuted != e &&
        ((this.m_bMuted = e),
        this.m_fnOnMuteChange && this.m_fnOnMuteChange(e));
    }
    TogglePlayPauseState() {
      return this.IsInitialized() ? (this.m_player.IsPaused() ? 1 : 2) : 0;
    }
    TogglePlayPause() {
      return this.IsInitialized()
        ? this.m_player.IsPaused()
          ? (this.Play(), 1)
          : (this.Pause(), 2)
        : 0;
    }
    Play() {
      this.IsInitialized() &&
        (this.m_player.IsAtEnd() && this.m_player.Seek(0),
        this.m_player.Play());
    }
    Pause() {
      this.IsInitialized() && this.m_player.Pause();
    }
    Seek(e) {
      this.IsInitialized() && this.m_player.Seek(this.m_nVideoStartTime + e);
    }
    SeekRelative(e) {
      this.IsInitialized() && this.m_player.Seek(this.m_nPlaybackTime + e);
    }
    UpdatePersistState(e) {
      this.m_persistState != e &&
        ((this.m_persistState = e),
        this.IsInitialized() &&
          (e.m_nPlayerVolume !== void 0 &&
            this.SetVolume(e.m_nPlayerVolume, !0),
          e.m_bAudioMuted !== void 0 && this.SetMute(e.m_bAudioMuted, !0)));
    }
    SetMuteWhenAutoplayBlocked(e) {
      ((this.m_bMuteWhenAutoplayBlocked = e),
        this.IsInitialized() && this.m_player.SetMuteOnAutoplayBlocked(e));
    }
    SetPlaybackEndCallback(e) {
      this.m_fnOnPlaybackEnd = e;
    }
    SetOnPlayPauseChangeCallback(e) {
      this.m_fnOnPlayPauseChange = e;
    }
    SetOnMuteChangeCallback(e) {
      this.m_fnOnMuteChange = e;
    }
    GetThumbnail(e) {
      return this.IsInitialized() ? this.m_player.GetThumbnail(e) : null;
    }
    GetVideoRepresentations() {
      return this.IsInitialized()
        ? this.m_player.GetVideoRepresentations()
        : [];
    }
    SetVideoRepresentation(e) {
      this.IsInitialized() && this.m_player.SetVideoRepresentation(e);
    }
    GetCaptionRepresentations() {
      return this.IsInitialized()
        ? this.m_player.GetCaptionRepresentations()
        : [];
    }
    SetCaptionRepresentation(e) {
      this.IsInitialized() && this.m_player.SetSubtitles(e);
    }
    DisableCaptions() {
      this.IsInitialized() && this.m_player.SetSubtitles(-1);
    }
    GetFailureReason() {
      return this.m_eFailureReason;
    }
    SendStats() {
      !this.m_bSentStats &&
        this.m_player &&
        this.m_strStatsURL &&
        (xa(this.m_player, this.m_strStatsURL, this.m_eFailureReason),
        (this.m_bSentStats = !0));
    }
  };
(D([l], F.prototype, `m_bPaused`, void 0),
  D([l], F.prototype, `m_bUserInputNeeded`, void 0),
  D([l], F.prototype, `m_bMuted`, void 0),
  D([l], F.prototype, `m_nVolume`, void 0),
  D([l], F.prototype, `m_eFailureReason`, void 0),
  D([l], F.prototype, `m_maxDimensions`, void 0),
  D([l], F.prototype, `m_bPlaybackStarted`, void 0),
  D([l], F.prototype, `m_bBuffering`, void 0),
  D([l], F.prototype, `m_bHasCaptions`, void 0),
  D([l], F.prototype, `m_bShowingCaption`, void 0),
  D([l], F.prototype, `m_nPlaybackTime`, void 0),
  D([l], F.prototype, `m_nVideoStartTime`, void 0),
  D([l], F.prototype, `m_nVideoDuration`, void 0),
  D([l], F.prototype, `m_nBufferedEndTime`, void 0),
  D([i.bound], F.prototype, `OnVideoPlaying`, null),
  D([k], F.prototype, `OnVideoPause`, null),
  D([i.bound], F.prototype, `OnVideoTimeUpdate`, null),
  D([k], F.prototype, `OnVolumeChange`, null),
  D([k], F.prototype, `OnVideoEnd`, null),
  D([k], F.prototype, `OnVideoValveEnded`, null),
  D([k], F.prototype, `OnDownloadFailed`, null),
  D([k], F.prototype, `OnUserInputNeeded`, null),
  D([i.bound], F.prototype, `OnMetadataChanged`, null),
  D([i.bound], F.prototype, `OnCaptionsChange`, null),
  D([k], F.prototype, `UserInputReceived`, null),
  D([i.bound], F.prototype, `SetMuteInternal`, null),
  D([k], F.prototype, `SendStats`, null));
function va(e, t, n, r, i, a, o) {
  let s = ha(),
    c = (0, P.useRef)(void 0);
  c.current ||= new F(s);
  let l = In(
    (i) => {
      if (i) return (c.current.Start(i, e, t, n, r), () => c.current.Stop());
    },
    [c, e, t, r],
  );
  return (
    (0, P.useEffect)(() => {
      c.current.UpdatePersistState(s);
    }, [s]),
    (0, P.useEffect)(() => {
      c.current.SetPlaybackEndCallback(i);
    }, [i]),
    (0, P.useEffect)(() => {
      c.current.SetOnPlayPauseChangeCallback(a);
    }, [a]),
    (0, P.useEffect)(() => {
      (c.current.SetOnMuteChangeCallback(o), o && o(c.current.GetMuted()));
    }, [o]),
    [l, c.current]
  );
}
function ya(e, t) {
  ((t = !!t),
    (0, P.useEffect)(() => {
      e.SetMuteWhenAutoplayBlocked(t);
    }, [e, t]));
}
function ba(e, t) {
  let n = (0, P.useRef)(!1),
    r = (0, P.useRef)(!1),
    i = (0, P.useRef)(!1);
  return (
    (0, P.useEffect)(() => {
      n.current != t &&
        (t ? ((r.current = e.IsPaused()), e.Pause()) : r.current || e.Play(),
        (n.current = t));
    }, [t, n, r, e]),
    t || (i.current = !0),
    !i.current
  );
}
function xa(e, t, n) {
  if (!navigator || navigator.sendBeacon === void 0) return;
  let r = e.GetDASHPlayerStats().GetPlayerStatsSummary(),
    i = e.GetAndCloseWatchedIntervals();
  if (i.reduce((e, t) => e + (t[1] - t[0]), 0) < ga && n == gt.Invalid) return;
  let a = {
      strManifest: e.IsPlayingHLS() ? e.GetHLSURL() : e.GetMPDURL(),
      watched: i,
      eFailureReason: n,
      ...r,
    },
    o = JSON.stringify(a),
    s = new FormData();
  (s.append(`stats`, o), navigator.sendBeacon(t, s));
}
function Sa(e, t) {
  if (!e || Xn(e) || Fn(e) || !t) return;
  let n = e.getElementsByTagName(`video`);
  if (n.length == 0) return;
  let r = n[0];
  r.webkitSetPresentationMode && r.webkitSetPresentationMode(`fullscreen`);
}
(0, P.createContext)(void 0);
function Ca(e) {
  return e ? e instanceof HTMLDialogElement : !1;
}
function wa(e) {
  return e ? e.hasAttribute(`popover`) : !1;
}
var Ta = (0, P.createContext)(void 0);
function Ea(e) {
  let {
      iosVideoFallback: t,
      supportsTheater: n,
      supportsFullscreen: r,
      children: i,
    } = e,
    a = (0, P.useRef)(null),
    o = (0, P.useRef)(null),
    [s, c] = (0, P.useState)(`none`);
  (sn(s == `theater`), (n = !!n), (r = !!r));
  let l = In(
      (e) => {
        if (((o.current = e), !e)) return;
        let t = () => {
          c((t) => (Xn(e) ? `fullscreen` : t == `fullscreen` ? `none` : t));
        };
        return (
          e.addEventListener(`fullscreenchange`, t),
          () => e.removeEventListener(`fullscreenchange`, t)
        );
      },
      [c],
    ),
    u = In(
      (e) => {
        if (((a.current = e), !e)) return;
        let t = () => {
            c((e) => (e == `theater` ? `none` : e));
          },
          n = (t) => {
            t.currentTarget == t.target && Ca(e) && e.close();
          },
          r = (e) => {
            e.newState == `close` && t();
          },
          i = new ir();
        return (
          Ca(e)
            ? (i.AddEventListener(e, `close`, t),
              i.AddEventListener(e, `click`, n))
            : wa(e)
              ? i.AddEventListener(e, `beforetoggle`, r)
              : wt(!1, `Was expecting a dialog or popover`),
          () => i.Unregister()
        );
      },
      [c],
    ),
    d = (0, P.useCallback)(
      (e) => {
        let n = o.current,
          r = a.current;
        (n &&
          (e != `fullscreen` && Xn(n) && Tn(n),
          e == `fullscreen` && Sa(n, !!t)),
          Ca(r) &&
            (e != `theater` && r.open && r.close(),
            e == `theater` && r.showModal()),
          wa(r) &&
            (e != `theater` && r.matches(`:popover-open`) && r.hidePopover(),
            e == `theater` && r.showPopover()),
          c(e));
      },
      [t],
    );
  (0, P.useEffect)(() => {
    s == `theater` && !n && d(`none`);
  }, [d, s, n]);
  let f = (0, P.useMemo)(
    () => ({
      refFullscreen: l,
      refTheater: u,
      strMode: s,
      bSupportsTheater: n,
      bSupportsFullscreen: r,
      fnSetMode: d,
    }),
    [l, u, s, n, r, d],
  );
  return (0, N.jsx)(Ta.Provider, { value: f, children: i });
}
function Da() {
  return (0, P.useContext)(Ta);
}
function Oa(e, t) {
  return (0, P.useCallback)(() => {
    e && (e.strMode == t ? e.fnSetMode(`none`) : e.fnSetMode(t));
  }, [e, t]);
}
var ka = `A5RRwjvEUvY-`,
  Aa = `-H-CbOmskAk-`,
  ja = `BhmPQ-Xd2d8-`,
  Ma = `_7zvFUI6bX2k-`,
  Na = `uacZ-90MOII-`,
  Pa = `k9Sm1n-4mwI-`,
  Fa = `EE0MOLi31qY-`,
  Ia = `_7GE4TR2MB3I-`,
  La = `pQYV6KivA1I-`,
  Ra = `pEu8vzuL1UY-`,
  za = `ntDKWvpd0tk-`,
  Ba = `m9RGLw-x46M-`;
function Va() {
  return In((e) => {
    if (!e) return;
    let t = (t) => {
        t.target == e && (e.style.pointerEvents = `none`);
      },
      n = (t) => {
        t.target == e && (e.style.pointerEvents = `auto`);
      };
    return (
      e.addEventListener(`transitionstart`, t),
      e.addEventListener(`transitionend`, n),
      e.addEventListener(`transitioncancel`, n),
      () => {
        (e.removeEventListener(`transitionstart`, t),
          e.removeEventListener(`transitionend`, n),
          e.removeEventListener(`transitioncancel`, n));
      }
    );
  }, []);
}
var Ha = (0, P.forwardRef)(function (e, t) {
    let { children: n, ...r } = e,
      i = Va(),
      a = Dt(i, t);
    return (0, N.jsx)(`div`, { ref: a, ...r, children: n });
  }),
  Ua = 2e3,
  Wa = 500,
  Ga = 4e3,
  Ka = -1,
  qa = P.createContext(void 0);
function Ja() {
  return (0, P.useContext)(qa);
}
function Ya(e, t, n) {
  return (0, P.useMemo)(
    () => ({ m_bMenuVisible: e, m_fnSetMenuVisible: t, m_refMenuLayer: n }),
    [e, t, n],
  );
}
function Xa() {
  let e = Ja();
  return e ? e.m_bMenuVisible : !1;
}
function Za() {
  let e = Ja();
  wt(e, `Missing controls context`);
  let t = e.m_fnSetMenuVisible;
  return ((0, P.useEffect)(() => (t(!0), () => t(!1)), [t]), e.m_refMenuLayer);
}
function Qa(e, t) {
  let [n, r] = to(e);
  return [n || t, r];
}
function $a(e) {
  return e.pointerType == `touch` ? Ga : Ua;
}
function eo() {
  return Wa;
}
function to(e) {
  let [t, n] = io(),
    r = (0, P.useRef)(void 0),
    i = (0, P.useRef)(!1),
    a = (0, P.useRef)({ element: void 0, bKeepControls: !1 }),
    o = (0, P.useCallback)(
      (e) => {
        if (e.target == a.current.element) return;
        let t = no(e);
        a.current = { element: e.target, bKeepControls: t };
      },
      [a],
    ),
    s = (0, P.useCallback)(
      (e) => {
        a.current.bKeepControls || i.current ? n(!0, 0) : n(!0, e);
      },
      [a, i, n],
    );
  (I(e),
    ao(
      e,
      (0, P.useCallback)(
        (e) => {
          ((i.current = e), s(Ua));
        },
        [i, s],
      ),
    ),
    oo(
      e,
      (0, P.useCallback)(() => {
        s(Ua);
      }, [s]),
    ));
  let c = (0, P.useCallback)(
      (e) => {
        e.pointerType != `touch` && (o(e), s($a(e)));
      },
      [s, o],
    ),
    l = (0, P.useCallback)(
      (e) => {
        e.pointerType != `touch` && (o(e), s($a(e)));
      },
      [o, s],
    ),
    u = (0, P.useCallback)(
      (e) => {
        e.pointerType != `touch` &&
          ((a.current = { element: void 0, bKeepControls: !1 }), s(eo()));
      },
      [a, s],
    ),
    d = (0, P.useCallback)(
      (e) => {
        r.current = e.currentTarget;
      },
      [r],
    ),
    f = (0, P.useCallback)(
      (e) => {
        r.current = void 0;
      },
      [r],
    );
  return [
    t,
    {
      onPointerEnter: c,
      onPointerMove: l,
      onPointerLeave: u,
      onPointerDown: d,
      onPointerUp: (0, P.useCallback)(
        (e) => {
          let t = r.current;
          ((r.current = void 0), e.currentTarget == t && s($a(e)));
        },
        [s],
      ),
      onPointerCancel: f,
    },
  ];
}
function no(e) {
  let t = e.target,
    n = e.currentTarget;
  for (; t && t != n;) {
    if (t.dataset?.keepcontrols == `true`) return !0;
    t = t.parentElement;
  }
  return !1;
}
function ro(e) {
  let t = (0, P.useRef)(Ka);
  return {
    onPointerDown: (0, P.useCallback)(
      (e) => {
        (e.pointerType !== `mouse` || e.button == 0) &&
          (e.currentTarget.setPointerCapture(e.pointerId),
          (t.current = e.pointerId));
      },
      [t],
    ),
    onPointerCancel: (0, P.useCallback)(
      (e) => {
        t.current == e.pointerId && (t.current = Ka);
      },
      [t],
    ),
    onPointerUp: (0, P.useCallback)(
      (n) => {
        if (t.current != n.pointerId) return;
        (n.currentTarget.releasePointerCapture(n.pointerId), (t.current = Ka));
        let r = n.currentTarget.getBoundingClientRect(),
          { clientX: i, clientY: a } = n;
        i >= r.left && i <= r.right && a >= r.top && a <= r.bottom && e(n);
      },
      [t, e],
    ),
  };
}
function io() {
  let [e, t] = (0, P.useState)(!1),
    n = (0, P.useRef)(void 0),
    r = (0, P.useCallback)(
      (e, r) => {
        ((n.current &&= (window.clearTimeout(n.current), void 0)),
          t(e),
          e && r != 0 && (n.current = window.setTimeout(() => t(!1), r)));
      },
      [t],
    );
  return (
    (0, P.useEffect)(
      () => () => {
        n.current && window.clearTimeout(n.current);
      },
      [],
    ),
    [e, r]
  );
}
function ao(e, t) {
  let n = (0, P.useRef)(!0),
    r = I(e);
  (0, P.useEffect)(() => {
    let e = n.current;
    ((n.current = !1), (!e || r) && t(r));
  }, [r, t, n]);
}
function oo(e, t) {
  let r = (0, P.useRef)(!0),
    i = n(() => e.GetMuted());
  (0, P.useEffect)(() => {
    let e = r.current;
    ((r.current = !1), !e && t());
  }, [i, t, r]);
}
function so(e) {
  let [t, r] = n(() => [e.GetMuted(), e.GetVolume()]);
  return [
    t,
    r,
    (0, P.useCallback)(
      (t) => {
        (e.SetMute(!1), e.SetVolume(t));
      },
      [e],
    ),
    (0, P.useCallback)(() => e.SetMute(!t), [t, e]),
  ];
}
function co(e) {
  return n(() => [
    e.GetPlaybackTime(),
    e.GetTimelineDuration(),
    e.GetBufferedEndTime(),
  ]);
}
function lo(e) {
  return n(() => e.GetFailureReason());
}
function I(e) {
  return n(() => e.IsPaused());
}
function uo(e) {
  return (0, P.useCallback)(() => {
    e.TogglePlayPause();
  }, [e]);
}
function fo(e, t) {
  (0, P.useEffect)(() => {
    let n = a(() => {
      let n = e.GetMaxVideoDimensions();
      t(n ? { nWidth: n.nWidth, nHeight: n.nHeight } : null);
    });
    return () => n();
  }, [e, t]);
}
function po(e) {
  return n(() => e.HasPlaybackStarted());
}
function mo(e) {
  return n(() => ({
    bHasCaptions: e.HasCaptions(),
    bShowingCaption: e.IsShowingCaption(),
  }));
}
var ho = `cOcEiRe-dIg-`,
  go = `QkF4JCVWpWw-`,
  _o = `_8RH876Wgr7A-`,
  vo = `b0G5PgYKHAM-`,
  yo = `_68B-8ItOIlc-`,
  bo = `GsDewiltMCM-`,
  xo = `BffT7IQWKYg-`,
  So = `aejFKWIp7Dg-`,
  Co = `eBjRkRA8NpA-`,
  wo = `RrXwg35xzWc-`,
  To = `_98b2uQrBfN4-`,
  Eo = `LCeQJ5hJTnk-`,
  Do = `OPuK3adv80Y-`,
  Oo = `qFZtjvdCOxo-`,
  ko = `vzX4l4uGgUg-`,
  Ao = `HOEA4Jz0kQU-`,
  jo = `AAuicaihzn0-`,
  L = {};
((L.arabic = () =>
  A(() => import(`./chunk~15fc297361.js`), [], import.meta.url)),
  (L.brazilian = () =>
    A(() => import(`./chunk~271b0bde8a.js`), [], import.meta.url)),
  (L.bulgarian = () =>
    A(() => import(`./chunk~1cb30bbf4f.js`), [], import.meta.url)),
  (L.czech = () =>
    A(() => import(`./chunk~cbcc556ab5.js`), [], import.meta.url)),
  (L.danish = () =>
    A(() => import(`./chunk~5c75804a95.js`), [], import.meta.url)),
  (L.dutch = () =>
    A(() => import(`./chunk~8c0c792670.js`), [], import.meta.url)),
  (L.english = () =>
    A(() => import(`./chunk~e7d89a4199.js`), [], import.meta.url)),
  (L.finnish = () =>
    A(() => import(`./chunk~06f7875ba1.js`), [], import.meta.url)),
  (L.french = () =>
    A(() => import(`./chunk~3e87475e99.js`), [], import.meta.url)),
  (L.german = () =>
    A(() => import(`./chunk~914182d6d9.js`), [], import.meta.url)),
  (L.greek = () =>
    A(() => import(`./chunk~7176660b7d.js`), [], import.meta.url)),
  (L.hungarian = () =>
    A(() => import(`./chunk~87b3222571.js`), [], import.meta.url)),
  (L.indonesian = () =>
    A(() => import(`./chunk~5510fc6d67.js`), [], import.meta.url)),
  (L.italian = () =>
    A(() => import(`./chunk~643e72814a.js`), [], import.meta.url)),
  (L.japanese = () =>
    A(() => import(`./chunk~dfdc60a744.js`), [], import.meta.url)),
  (L.koreana = () =>
    A(() => import(`./chunk~3b423a4cf9.js`), [], import.meta.url)),
  (L.latam = () =>
    A(() => import(`./chunk~1e2e824c4a.js`), [], import.meta.url)),
  (L.malay = () =>
    A(() => import(`./chunk~3770e3453d.js`), [], import.meta.url)),
  (L.norwegian = () =>
    A(() => import(`./chunk~d4c8a21b7c.js`), [], import.meta.url)),
  (L.polish = () =>
    A(() => import(`./chunk~4d4be3bbe6.js`), [], import.meta.url)),
  (L.portuguese = () =>
    A(() => import(`./chunk~0145d99c18.js`), [], import.meta.url)),
  (L.romanian = () =>
    A(() => import(`./chunk~de571667db.js`), [], import.meta.url)),
  (L.russian = () =>
    A(() => import(`./chunk~8d38d8594a.js`), [], import.meta.url)),
  (L.sc_schinese = () =>
    A(() => import(`./chunk~57306d4383.js`), [], import.meta.url)),
  (L.schinese = () =>
    A(() => import(`./chunk~54799c0222.js`), [], import.meta.url)),
  (L.spanish = () =>
    A(() => import(`./chunk~853e04c5a4.js`), [], import.meta.url)),
  (L.swedish = () =>
    A(() => import(`./chunk~93b2fc55fc.js`), [], import.meta.url)),
  (L.tchinese = () =>
    A(() => import(`./chunk~72ca3fead7.js`), [], import.meta.url)),
  (L.thai = () =>
    A(() => import(`./chunk~9fe0450caa.js`), [], import.meta.url)),
  (L.turkish = () =>
    A(() => import(`./chunk~e65ab760ae.js`), [], import.meta.url)),
  (L.ukrainian = () =>
    A(() => import(`./chunk~4787f8286c.js`), [], import.meta.url)),
  (L.vietnamese = () =>
    A(() => import(`./chunk~31d1f07f01.js`), [], import.meta.url)));
async function Mo(e) {
  if (L[e]) return await L[e]();
}
var R = or(Mo);
function No(e) {
  switch (e) {
    case 1:
      return R.Localize(`#StoreTrailer_Title_Category_Gameplay`);
    case 2:
      return R.Localize(`#StoreTrailer_Title_Category_Teaser`);
    case 3:
      return R.Localize(`#StoreTrailer_Title_Category_Cinematic`);
    case 4:
      return R.Localize(`#StoreTrailer_Title_Category_Update`);
    case 5:
      return R.Localize(`#StoreTrailer_Title_Category_Accolades`);
    case 6:
      return R.Localize(`#StoreTrailer_Title_Category_Interview`);
  }
  return R.Localize(`#StoreTrailer_Title_Category_Unknown`);
}
var Po = `12px`,
  Fo = `LzRinklSJ-4-`,
  Io = `_2uk-hbrhKFI-`,
  Lo = `Y9S-qDK8XPE-`,
  Ro = 4,
  zo = parseInt(Po);
function Bo(e) {
  let { refButton: t, onClose: n, scroll: r, children: i } = e,
    a = (0, P.useRef)(null),
    [o, s] = (0, P.useState)({ nLeft: 0, nTop: 0 }),
    c = Za(),
    l = In(
      (e) => {
        if (((a.current = e), !e)) return;
        let r = (r) => {
          let i = Cn(e, r.target),
            a = Cn(t.current, r.target);
          !i && !a && n();
        };
        if (e.ownerDocument.defaultView)
          return (
            e.ownerDocument.defaultView.addEventListener(`mouseup`, r),
            () => e.ownerDocument.defaultView?.removeEventListener(`mouseup`, r)
          );
      },
      [a, n, t],
    );
  if (
    ((0, P.useLayoutEffect)(() => {
      if (!a.current || !t.current || !c.current) return;
      let e = a.current.getBoundingClientRect(),
        n = c.current.getBoundingClientRect(),
        r = t.current.getBoundingClientRect(),
        i = n.right - n.left,
        o = r.right - r.left,
        l = r.left - n.left + o / 2,
        u = e.right - e.left,
        d = Dn(l - u / 2, 0 + Ro, i - u - Ro),
        f = e.bottom - e.top,
        p = r.top - zo - f - n.top;
      s({ nLeft: d, nTop: p });
    }, [a, t, c]),
    !c.current || !i)
  )
    return null;
  let u = { left: o.nLeft, top: o.nTop },
    d = j(Fo, !!r && `kaHR0KlvcO4-`),
    f = (0, N.jsx)(`div`, {
      ref: l,
      style: u,
      className: d,
      role: `menu`,
      children: i,
    });
  return lr.createPortal(f, c.current);
}
function Vo(e) {
  return (0, N.jsx)(`div`, { className: Lo, role: `separator` });
}
function Ho(e) {
  let { onClick: t, checked: n, children: r } = e,
    [i, a] = fn(),
    o = j(Io, n && `vi2dzrdIGJY-`),
    s = `#2d73ff`,
    c = `#00ccff`;
  return (
    i && ((s = `#eeeeee`), (c = `#ffffff`)),
    (0, N.jsxs)(`div`, {
      className: o,
      role: `menuitemcheckbox`,
      "aria-checked": n,
      tabIndex: 0,
      onClick: t,
      onKeyDown: (e) => {
        (e.key === `Enter` || e.key === ` `) && (e.preventDefault(), t());
      },
      ...a,
      children: [r, n && (0, N.jsx)(cn, { color: s, highlightColor: c })],
    })
  );
}
function Uo(e) {
  let { player: t, refButton: n, onClose: r } = e,
    i = ha(),
    a = t.GetVideoRepresentations().map((e) => {
      let n = () => {
          (t.SetVideoRepresentation(e), r());
        },
        i = Go(e);
      return (0, N.jsx)(
        Ho,
        { onClick: n, checked: e.selected, children: i },
        e.id,
      );
    }),
    o = a.length > 1,
    s = !!i.m_fnSetAutoplayEnabled,
    c = o || !s;
  return (0, N.jsxs)(Bo, {
    refButton: n,
    onClose: r,
    children: [
      c && a,
      s && c && (0, N.jsx)(Vo, {}),
      s && (0, N.jsx)(Wo, { onClose: r }),
    ],
  });
}
function Wo(e) {
  let { onClose: t } = e,
    n = ha(),
    r = n.m_bAutoplayEnabled == 1,
    i = (0, P.useCallback)(() => {
      (n.m_fnSetAutoplayEnabled && n.m_fnSetAutoplayEnabled(!r), t());
    }, [r, n, t]);
  return (
    P.use(R.Ready()),
    (0, N.jsx)(Ho, {
      onClick: i,
      checked: r,
      children: R.Localize(`#StoreTrailer_AutoPlayVideos`),
    })
  );
}
function Go(e) {
  return bt(e)
    ? R.Localize(`#TrailerPlayer_Quality_Auto`)
    : e.height == 2160
      ? `2160p (4k)`
      : `${e.height}p`;
}
function Ko(e) {
  let { player: t, refButton: n, onClose: r } = e,
    i = Mt(M.LANGUAGE),
    a = (0, P.useMemo)(() => {
      let e = [...t.GetCaptionRepresentations()],
        n = e.findIndex((e) => e.m_eLanguage == i);
      return (n > 0 && Wt(e, n, 0), e);
    }, [i, t]),
    o = [];
  for (let e of a)
    (o.push(
      (0, N.jsx)(
        Ho,
        {
          onClick: () => {
            (t.SetCaptionRepresentation(e.m_eLanguage), r());
          },
          checked: !1,
          children: e.m_strLabel,
        },
        e.m_eLanguage,
      ),
    ),
      e.m_eLanguage == i && o.push((0, N.jsx)(Vo, {})));
  return o.length == 0
    ? null
    : (0, N.jsx)(Bo, { refButton: n, onClose: r, scroll: !0, children: o });
}
var qo = 4,
  Jo = 130,
  Yo = P.forwardRef(function (e, t) {
    let {
        tooltip: n,
        onActivate: r,
        size: i,
        children: a,
        disableTooltip: o,
      } = e,
      s = Xa(),
      c = ro(r);
    return (0, N.jsx)(Mn, {
      toolTipContent: n,
      direction: `top`,
      usePointerEvents: !0,
      bDisabled: s || o,
      children: (0, N.jsx)(`div`, {
        ref: t,
        className: ho,
        ...c,
        "data-keepcontrols": !0,
        children: a,
      }),
    });
  });
function Xo(e) {
  let { player: t } = e,
    [n, r] = co(t),
    i = tr(n, !1),
    a = tr(r, !1);
  return (0, N.jsxs)(`div`, {
    className: go,
    children: [
      (0, N.jsx)(`span`, { children: i }),
      (0, N.jsx)(`span`, { className: _o, children: `/` }),
      (0, N.jsx)(`span`, { children: a }),
    ],
  });
}
function Zo(e) {
  let t = Da(),
    n = Oa(t, `theater`);
  if (!t || !t.bSupportsTheater) return null;
  P.use(R.Ready());
  let r = t.strMode == `theater`,
    i = r ? (0, N.jsx)(_t, {}) : (0, N.jsx)(yt, {}),
    a = R.Localize(
      r
        ? `#TrailerPlayer_ExitTheater_Tooltip`
        : `#TrailerPlayer_EnterTheater_Tooltip`,
    );
  return (0, N.jsx)(Yo, { onActivate: n, tooltip: a, children: i });
}
function Qo(e) {
  let t = Da(),
    n = Oa(t, `fullscreen`);
  if (!t || !t.bSupportsFullscreen) return null;
  P.use(R.Ready());
  let r = t.strMode == `fullscreen`,
    i = r ? (0, N.jsx)(Yn, {}) : (0, N.jsx)(pt, {}),
    a = R.Localize(
      r
        ? `#TrailerPlayer_ExitFullScreen_Tooltip`
        : `#TrailerPlayer_FullScreen_Tooltip`,
    );
  return (0, N.jsx)(Yo, { onActivate: n, tooltip: a, children: i });
}
function $o(e) {
  let { player: t } = e,
    [n, r] = (0, P.useState)(!1),
    i = (0, P.useCallback)(() => r(!1), [r]),
    a = (0, P.useRef)(null),
    o = zt(),
    s = (0, P.useCallback)(() => {
      r((e) => !e);
    }, [r]),
    c = j(vo, n && `cXAaD-hLPZ0-`);
  return (
    P.use(R.Ready()),
    (0, N.jsxs)(N.Fragment, {
      children: [
        (0, N.jsx)(Yo, {
          ref: a,
          onActivate: s,
          tooltip: R.Localize(`#TrailerPlayer_Settings_Tooltip`),
          disableTooltip: o,
          children: (0, N.jsx)(rn, { className: c }),
        }),
        n && (0, N.jsx)(Uo, { player: t, refButton: a, onClose: i }),
      ],
    })
  );
}
function es(e) {
  let { player: t } = e,
    [n, r] = (0, P.useState)(!1),
    i = (0, P.useCallback)(() => r(!1), [r]),
    a = (0, P.useRef)(null),
    { bHasCaptions: o, bShowingCaption: s } = mo(t),
    c = (0, P.useCallback)(() => {
      s ? t.DisableCaptions() : r((e) => !e);
    }, [r, t, s]);
  return (
    P.use(R.Ready()),
    o
      ? (0, N.jsxs)(N.Fragment, {
          children: [
            (0, N.jsxs)(Yo, {
              ref: a,
              onActivate: c,
              tooltip: R.Localize(`#TrailerPlayer_Captions_Tooltip`),
              children: [s && (0, N.jsx)(Nn, {}), !s && (0, N.jsx)(Zn, {})],
            }),
            n && (0, N.jsx)(Ko, { player: t, refButton: a, onClose: i }),
          ],
        })
      : null
  );
}
function ts(e) {
  let { player: t, showHoverThumb: n, onTouchSeek: r } = e;
  P.use(R.Ready());
  let i = (0, P.useRef)(null),
    [a, o, s] = co(t),
    [c, l] = os(t, r),
    u = ns();
  Xa() && (l = null);
  let d = is(t);
  l || (d = void 0);
  let f = { display: `none` };
  l && ((f.left = l.nTickOffset), (f.display = `block`));
  let p = Un(a, 0, o, 0, 100),
    m = Un(s, 0, o, 0, 100),
    h = { width: `${p.toFixed(1)}%` },
    g = { width: `${m.toFixed(1)}%` },
    _ = (e) => {
      e.key === `Home`
        ? (e.preventDefault(), t.Seek(0))
        : e.key === `End` &&
          (e.preventDefault(), t.Seek(t.GetTimelineDuration()));
    },
    v = j(yo, l && `OXlEV5w6w1E-`);
  return (0, N.jsxs)(`div`, {
    ref: u,
    className: v,
    "data-keepcontrols": !!l,
    role: `slider`,
    tabIndex: 0,
    "aria-label": R.Localize(`#TrailerPlayer_Seek_Label`),
    "aria-valuemin": 0,
    "aria-valuemax": Math.round(o),
    "aria-valuenow": Math.round(a),
    "aria-valuetext": `${tr(a, !1)} / ${tr(o, !1)}`,
    onClick: d,
    onKeyDown: _,
    onPointerMove: c.onPointerMove,
    onPointerLeave: c.onPointerLeave,
    onPointerDown: c.onPointerDown,
    onLostPointerCapture: c.onLostPointerCapture,
    children: [
      (0, N.jsxs)(`div`, {
        ref: i,
        className: bo,
        onPointerEnter: c.onPointerEnter,
        children: [
          (0, N.jsx)(`div`, { className: j(xo, So), style: g }),
          (0, N.jsx)(`div`, { className: j(xo, Co), style: h }),
          (0, N.jsx)(`div`, { className: j(wo), style: f }),
        ],
      }),
      (0, N.jsx)(rs, { refTimeline: i, hoverState: l, showHoverThumb: n }),
    ],
  });
}
function ns() {
  return In((e) => {
    if (!e) return;
    let t = (e) => {
        e.stopPropagation();
      },
      n = (e) => {
        e.stopPropagation();
      };
    return (
      e.addEventListener(`touchstart`, t, { passive: !1 }),
      e.addEventListener(`touchend`, n, { passive: !1 }),
      () => {
        (e.removeEventListener(`touchstart`, t),
          e.removeEventListener(`touchend`, n));
      }
    );
  }, []);
}
function rs(e) {
  let { refTimeline: t, hoverState: n, showHoverThumb: r } = e,
    i = (0, P.useRef)(null),
    [a, o] = (0, P.useState)({ nHoverLeft: 0, bFitsInParent: !1 });
  if (
    ((0, P.useLayoutEffect)(() => {
      if (!n || !i.current || !t.current) return;
      let e = t.current.getBoundingClientRect(),
        r = i.current.getBoundingClientRect(),
        a = e.right - e.left,
        s = r.right - r.left,
        c = Dn(n.nTickOffset - s / 2, 0 + qo, a - s - qo),
        l = Et(
          i.current.ownerDocument.documentElement,
          i.current,
          `data-trailer-player`,
        ),
        u = !0;
      if (l) {
        let e = l.getBoundingClientRect();
        u = r.top > e.top;
      }
      o((e) =>
        e.nHoverLeft == c && e.bFitsInParent == u
          ? e
          : { nHoverLeft: c, bFitsInParent: u },
      );
    }, [n, i, t, o]),
    !n)
  )
    return null;
  let s = {
      left: a.nHoverLeft,
      visibility: a.bFitsInParent ? `visible` : `hidden`,
    },
    c,
    l = r ? n.thumbnail : null;
  if (l) {
    let e = Jo / l.nThumbnailHeight;
    c = {
      width: `${l.nThumbnailWidth * e}px`,
      height: `${l.nThumbnailHeight * e}px`,
      backgroundImage: `url(${l.strTileURL})`,
      backgroundPosition: `-${l.x * e}px -${l.y * e}px`,
      backgroundSize: `${l.nImageWidth * e}px ${l.nImageHeight * e}px`,
      backgroundRepeat: `no-repeat`,
    };
  }
  return (0, N.jsxs)(`div`, {
    ref: i,
    style: s,
    className: To,
    children: [
      !!l && (0, N.jsx)(`div`, { style: c, className: `nCXGrQlbkbg-` }),
      (0, N.jsx)(`span`, {
        className: Eo,
        children: at(n.nPlaybackSeconds, !0),
      }),
    ],
  });
}
function is(e) {
  return (0, P.useCallback)(
    (t) => {
      let n = t.currentTarget.getBoundingClientRect(),
        r = (t.pageX - n.left) / (n.right - n.left);
      (e.Seek(r * e.GetTimelineDuration()),
        t.preventDefault(),
        t.stopPropagation());
    },
    [e],
  );
}
function as(e, t, n) {
  let r = n - t.left,
    i = t.right - t.left;
  r = Dn(r, 0, i);
  let a = r / i,
    o = Math.floor(e.GetTimelineDuration() * a),
    s = e.GetThumbnail(o);
  return s ? { nTickOffset: r, nPlaybackSeconds: o, thumbnail: s } : null;
}
function os(e, t) {
  let [n, r] = (0, P.useState)(null),
    i = (0, P.useRef)(null),
    a = (0, P.useRef)(null);
  return [
    {
      onPointerEnter: (0, P.useCallback)(
        (t) => {
          if (t.pointerType != `mouse` && t.pointerType != `pen`) return;
          i.current = t.currentTarget;
          let n = as(e, i.current.getBoundingClientRect(), t.clientX);
          r(n);
        },
        [i, r, e],
      ),
      onPointerMove: (0, P.useCallback)(
        (n) => {
          let o = i.current;
          if (((o ||= a.current), !o)) return;
          let s = as(e, o.getBoundingClientRect(), n.clientX);
          (r(s),
            a.current &&
              t &&
              t(
                s
                  ? {
                      thumbnail: s.thumbnail,
                      nPlaybackSeconds: s.nPlaybackSeconds,
                    }
                  : null,
              ));
        },
        [i, a, e, r, t],
      ),
      onPointerLeave: (0, P.useCallback)(
        (e) => {
          i.current && ((i.current = null), r((e) => null));
        },
        [r],
      ),
      onPointerDown: (0, P.useCallback)(
        (n) => {
          ((a.current = n.currentTarget),
            a.current.setPointerCapture(n.pointerId),
            (document.body.style.userSelect = `none`));
          let i = as(e, a.current.getBoundingClientRect(), n.clientX);
          (r(i),
            t &&
              t(
                i
                  ? {
                      thumbnail: i.thumbnail,
                      nPlaybackSeconds: i.nPlaybackSeconds,
                    }
                  : null,
              ));
        },
        [a, t, e],
      ),
      onLostPointerCapture: (0, P.useCallback)(
        (e) => {
          a.current &&
            ((a.current = null),
            (document.body.style.userSelect = ``),
            i.current || r(null),
            t && t(null));
        },
        [a, i, t, r],
      ),
    },
    n,
  ];
}
function ss(e) {
  let { player: t } = e,
    n = lo(t);
  P.use(R.Ready());
  let r = ``;
  return (
    n == gt.UnsupportedMediaType
      ? (r = R.Localize(`#TrailerPlayer_Error_UnsupportedCodec`))
      : n != gt.Invalid && (r = R.Localize(`#TrailerPlayer_Error_Playback`)),
    r
      ? (0, N.jsx)(`div`, {
          className: Do,
          children: (0, N.jsx)(`span`, { children: r }),
        })
      : null
  );
}
function cs(e) {
  let { player: t } = e,
    [n, r, i, a] = so(t);
  P.use(R.Ready());
  let o = zt(),
    s = n ? (0, N.jsx)(Ot, {}) : (0, N.jsx)(Ft, {}),
    c = R.Localize(
      n ? `#TrailerPlayer_Unmute_Tooltip` : `#TrailerPlayer_Mute_Tooltip`,
    );
  return (0, N.jsx)(Yo, {
    onActivate: a,
    tooltip: c,
    disableTooltip: o,
    children: s,
  });
}
function ls(e) {
  let { player: t } = e,
    n = I(t);
  P.use(R.Ready());
  let r = n ? (0, N.jsx)(mt, {}) : (0, N.jsx)(ht, {}),
    i = R.Localize(
      n ? `#TrailerPlayer_Play_Tooltip` : `#TrailerPlayer_Pause_Tooltip`,
    ),
    a = uo(t);
  return (0, N.jsx)(Yo, { onActivate: a, tooltip: i, children: r });
}
function us(e) {
  let { category: t, title: n } = e,
    r = No(t);
  return (0, N.jsxs)(`div`, {
    className: Oo,
    children: [
      (0, N.jsx)(`span`, { className: ko, children: r }),
      (0, N.jsx)(`span`, { className: Ao }),
      (0, N.jsx)(`span`, { className: jo, children: n }),
    ],
  });
}
function ds(e, t, n) {
  let r = po(t),
    [i, a] = (0, P.useState)(``),
    o = (0, P.useRef)(0);
  ((0, P.useEffect)(() => {
    r &&
      !n &&
      i == `` &&
      (a(`active`), (o.current = window.setTimeout(() => a(`complete`), 4e3)));
  }, [r, n, i, o, a]),
    (0, P.useEffect)(() => {
      n && (a(`complete`), window.clearTimeout(o.current));
    }, [n]),
    (0, P.useEffect)(() => () => window.clearTimeout(o.current), []));
  let s = (0, P.useRef)(!1);
  return (
    i == `complete` && !n && (s.current = !0),
    e == `once` && s.current ? !1 : i == `active` || n
  );
}
var fs = 200,
  ps = 5e3;
function ms(e) {
  let { player: t, category: n, title: r, focus: i } = e,
    a = (0, P.useRef)(null),
    o = (0, P.useRef)(null),
    [s, c] = Qa(t, !1),
    [l, u] = (0, P.useState)(!1),
    d = Ya(l, u, a);
  s ||= l;
  let f = hs(t),
    p = Pt(!!i),
    m = j(ja, s && `YnJEGhfB0wI-`);
  return (0, N.jsx)(qa.Provider, {
    value: d,
    children: (0, N.jsxs)(`div`, {
      ref: p,
      className: m,
      ...c,
      onKeyDown: f,
      tabIndex: 0,
      children: [
        (0, N.jsxs)(`div`, {
          className: Ma,
          children: [
            (0, N.jsx)(vs, { player: t, enabled: s && !l }),
            (0, N.jsx)(bs, {}),
            (0, N.jsxs)(Ha, {
              ref: o,
              className: Fa,
              children: [
                (0, N.jsx)(ts, { player: t, showHoverThumb: !0 }),
                (0, N.jsxs)(`div`, {
                  className: Ia,
                  children: [
                    (0, N.jsxs)(`div`, {
                      className: La,
                      children: [
                        (0, N.jsx)(ls, { player: t }),
                        (0, N.jsx)(xs, { player: t, refControlsHover: o }),
                        (0, N.jsx)(Xo, { player: t }),
                      ],
                    }),
                    (0, N.jsxs)(`div`, {
                      className: Ra,
                      children: [
                        (0, N.jsx)(es, { player: t }),
                        (0, N.jsx)($o, { player: t }),
                        (0, N.jsx)(Zo, {}),
                        (0, N.jsx)(Qo, {}),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
        (0, N.jsx)(_s, {
          player: t,
          controlsVisible: s,
          category: n,
          title: r,
        }),
        (0, N.jsx)(`div`, { ref: a, className: Ba }),
      ],
    }),
  });
}
function hs(e) {
  let t = Oa(Da(), `fullscreen`);
  return (0, P.useCallback)(
    (n) => {
      n.repeat ||
        (n.code == `Space`
          ? (e.TogglePlayPause(), n.preventDefault())
          : n.code == `ArrowLeft`
            ? e.SeekRelative(-5)
            : n.code == `ArrowRight`
              ? e.SeekRelative(ps / 1e3)
              : n.key == `f` || n.key == `F`
                ? (t(), n.preventDefault())
                : (n.key == `m` || n.key == `M`) &&
                  (e.SetMute(!e.GetMuted()), n.preventDefault()));
    },
    [e, t],
  );
}
function gs(e, t) {
  let n = (0, P.useRef)(null),
    r = (0, P.useRef)(1),
    i = (0, P.useRef)(0),
    [a, o] = (0, P.useState)([]),
    s = (0, P.useCallback)(
      (a) => {
        if (a.target != n.current) return;
        let s = e.TogglePlayPauseState(),
          c = r.current++;
        o((e) => [{ nID: c, eState: s }, ...e]);
        let l = () => {
          ((i.current = 0), e.TogglePlayPause());
        };
        a.pointerType == `mouse`
          ? i.current
            ? (window.clearTimeout(i.current), (i.current = 0), t())
            : (i.current = window.setTimeout(l, fs))
          : l();
      },
      [n, i, e, o, t],
    ),
    c = (0, P.useCallback)(
      (e) => {
        o((t) => t.filter((t) => t.nID != e));
      },
      [o],
    );
  return (
    (0, P.useEffect)(
      () => () => {
        (window.clearTimeout(i.current), (i.current = 0));
      },
      [i],
    ),
    { refBackground: n, inputEvents: ro(s), clickEvents: a, fnRemoveEvent: c }
  );
}
function _s(e) {
  let { player: t, controlsVisible: n, category: r, title: i } = e,
    a = ds(`once`, t, n);
  if (r == 0 || !i) return null;
  let o = j(Pa, a && `YnJEGhfB0wI-`);
  return (0, N.jsx)(`div`, {
    className: o,
    children: (0, N.jsx)(us, { category: r, title: i }),
  });
}
function vs(e) {
  let { player: t, enabled: n } = e,
    {
      refBackground: r,
      inputEvents: i,
      clickEvents: a,
      fnRemoveEvent: o,
    } = gs(t, Oa(Da(), `fullscreen`)),
    s = j(ka, n && `T3UUyZ88ees-`);
  return (0, N.jsx)(`div`, {
    ref: r,
    className: s,
    ...i,
    children: a.map((e) =>
      (0, N.jsx)(ys, { event: e, removeEvent: o }, `icon_${e.nID}`),
    ),
  });
}
function ys(e) {
  let { event: t, removeEvent: n } = e,
    r = t.nID,
    i = (0, P.useCallback)(() => {
      n(r);
    }, [r, n]),
    a = null;
  return (
    t.eState == _a.Play
      ? (a = (0, N.jsx)(mt, {}))
      : t.eState == _a.Pause && (a = (0, N.jsx)(ht, {})),
    (0, N.jsx)(`div`, { className: Aa, onAnimationEnd: i, children: a })
  );
}
function bs(e) {
  return (0, N.jsx)(`div`, { className: Na });
}
function xs(e) {
  let { player: t, refControlsHover: n } = e,
    [r, i, a, o] = so(t),
    [s, c] = Ss(n),
    l;
  l =
    r || i === 0
      ? (0, N.jsx)(Ot, {})
      : i < 0.3
        ? (0, N.jsx)($t, {})
        : i < 0.6
          ? (0, N.jsx)(zn, {})
          : (0, N.jsx)(Ft, {});
  let u = R.Localize(
    r ? `#TrailerPlayer_Unmute_Tooltip` : `#TrailerPlayer_Mute_Tooltip`,
  );
  return (0, N.jsxs)(`div`, {
    className: za,
    onMouseEnter: c,
    "data-keepcontrols": !0,
    children: [
      (0, N.jsx)(Yo, { onActivate: o, tooltip: u, children: l }),
      s &&
        (0, N.jsx)(`div`, {
          className: `KiYQJsCfGxI-`,
          children: (0, N.jsx)(Zt, {
            min: 0,
            max: 1,
            value: r ? 0 : i,
            step: 0.01,
            onChange: a,
            dpadStep: 0.1,
          }),
        }),
    ],
  });
}
function Ss(e) {
  let [t, n] = (0, P.useState)(!1),
    r = (0, P.useCallback)(() => n(!0), [n]);
  return (
    ln(e, `mouseleave`, (e) => {
      e.target == e.currentTarget && n(!1);
    }),
    [t, r]
  );
}
var Cs = `WRCisr6uZYw-`,
  ws = `gbdFcNy5G4k-`,
  Ts = `lX5nIJvBefY-`,
  Es = `iAXbsgjjZHI-`,
  Ds = `-EEbXf-3XVE-`,
  Os = `iFREa-vsmpo-`,
  ks = `AP1io-MKcDs-`,
  As = `Bxu-c02i-fA-`,
  js = `pYxY-oYjIxc-`,
  Ms = `xbX-APAH9aY-`,
  Ns = `RjlRnmjZiYM-`,
  Ps = 3e3,
  Fs = 1e3;
function Is(e) {
  let { player: t, category: n, title: r } = e,
    i = (0, P.useRef)(null),
    [a, o] = Ls(i, t, !1),
    s = (0, P.useRef)(null),
    [c, l] = (0, P.useState)(!1),
    u = Ya(c, l, s);
  a ||= c;
  let [d, f] = Hs(t),
    p = j(ws, a && `CjbQpCvOpk4-`),
    m = j(Os, !!d && `X3KS6LYOx9o-`);
  return (0, N.jsx)(qa.Provider, {
    value: u,
    children: (0, N.jsxs)(`div`, {
      className: Cs,
      ...o,
      children: [
        (0, N.jsxs)(`div`, {
          ref: i,
          className: p,
          children: [
            (0, N.jsx)(Vs, { thumbnail: d }),
            (0, N.jsx)(Bs, {}),
            (0, N.jsx)(`div`, {
              className: m,
              children: (0, N.jsx)(Us, { player: t }),
            }),
            (0, N.jsxs)(`div`, {
              className: As,
              children: [
                (0, N.jsx)(ts, {
                  player: t,
                  onTouchSeek: f,
                  showHoverThumb: !1,
                }),
                (0, N.jsxs)(`div`, {
                  className: js,
                  children: [
                    (0, N.jsx)(`div`, {
                      className: Ms,
                      children: (0, N.jsx)(Xo, { player: t }),
                    }),
                    (0, N.jsxs)(`div`, {
                      className: Ns,
                      children: [
                        (0, N.jsx)(cs, { player: t }),
                        (0, N.jsx)(es, { player: t }),
                        (0, N.jsx)($o, { player: t }),
                        (0, N.jsx)(Qo, {}),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
        (0, N.jsx)(zs, {
          player: t,
          controlsVisible: a,
          category: n,
          title: r,
        }),
        (0, N.jsx)(`div`, { ref: s, className: void 0 }),
      ],
    }),
  });
}
function Ls(e, t, n) {
  let [r, i] = Rs(e, t);
  return ((r ||= n), [r, i]);
}
function Rs(e, t) {
  let [n, r] = io(),
    i = (0, P.useRef)(null),
    a = (0, P.useRef)(!0),
    o = I(t);
  return (
    (0, P.useEffect)(() => {
      let e = a.current;
      ((a.current = !1), (!e || o) && r(!0, o ? 0 : Fs));
    }, [o, r, a]),
    [
      n,
      {
        onPointerDown: (0, P.useCallback)(
          (e) => {
            i.current = e.target;
          },
          [i],
        ),
        onPointerCancel: (0, P.useCallback)(
          (e) => {
            i.current = null;
          },
          [i],
        ),
        onPointerUp: (0, P.useCallback)(
          (t) => {
            let a = i.current;
            if (((i.current = null), a == null)) return;
            let s = o ? 0 : Ps;
            t.target != a || e.current != a ? r(!0, s) : r(!n, s);
          },
          [r, e, o, n],
        ),
      },
    ]
  );
}
function zs(e) {
  let { player: t, controlsVisible: n, category: r, title: i } = e,
    a = ds(`standard`, t, n);
  if (r == 0 || !i) return null;
  let o = j(Ds, a && !n && `lwGDx-ob6f4-`, n && `FEfadjF0-XY-`);
  return (0, N.jsx)(`div`, {
    className: o,
    children: (0, N.jsx)(us, { category: r, title: i }),
  });
}
function Bs(e) {
  return (0, N.jsx)(`div`, { className: Ts });
}
function Vs(e) {
  let { thumbnail: t } = e,
    [n, r] = (0, P.useState)(null),
    i = (0, P.useCallback)(
      (e) => {
        if (!e) {
          r(null);
          return;
        }
        let t = e.getBoundingClientRect(),
          n = t.right - t.left,
          i = t.bottom - t.top;
        r({ width: n, height: i });
      },
      [r],
    );
  if (!t) return null;
  let a = { display: `none` };
  if (n) {
    let e = n.width / t.nThumbnailWidth,
      r = n.height / t.nThumbnailHeight,
      i = Math.min(e, r);
    a = {
      width: `${t.nThumbnailWidth * i}px`,
      height: `${t.nThumbnailHeight * i}px`,
      backgroundImage: `url(${t.strTileURL})`,
      backgroundPosition: `-${t.x * i}px -${t.y * i}px`,
      backgroundSize: `${t.nImageWidth * i}px ${t.nImageHeight * i}px`,
      backgroundRepeat: `no-repeat`,
    };
  }
  return (0, N.jsx)(`div`, {
    ref: i,
    className: Es,
    children: (0, N.jsx)(`div`, { style: a, className: void 0 }),
  });
}
function Hs(e) {
  let [t, n] = (0, P.useState)(null),
    r = (0, P.useRef)(!1),
    i = (0, P.useRef)(null);
  return [
    t,
    P.useCallback(
      (t) => {
        let a = t ? t.thumbnail : null;
        (!e.IsPaused() && a && ((r.current = !0), e.Pause()),
          !a && r.current && (e.Play(), (r.current = !1)),
          i.current && !a && e.Seek(i.current.nPlaybackSeconds),
          (i.current = t),
          n(a));
      },
      [e, n, r],
    ),
  ];
}
function Us(e) {
  let { player: t } = e,
    n = I(t),
    r = ro(uo(t)),
    i = n ? (0, N.jsx)(mt, {}) : (0, N.jsx)(ht, {});
  return (0, N.jsx)(`div`, { className: ks, ...r, children: i });
}
var Ws = `_3uW6UUMmrCg-`,
  Gs = `fqgqcMMEHV0-`,
  Ks = `_6koTzpHyyWw-`,
  qs = `wz7DrfLBweo-`,
  Js = `qHxUvsFtfPA-`,
  Ys = `Mq-yAxjkoj4-`,
  Xs = `v15xRo4R128-`,
  Zs = `_5mPY672VSPM-`,
  Qs = `rlgvACT4pJc-`,
  $s = 3e3,
  ec = 1500;
function tc(e) {
  let { player: t, category: n, title: r } = e,
    [i, a] = nc(t, !1),
    o = I(t),
    s = rc(t, a),
    c = uo(t),
    [l, u, d, f] = so(t),
    p = (0, P.useCallback)(() => {
      (f(), a());
    }, [f, a]),
    m = (0, P.useCallback)(
      (e) => {
        !t.IsPaused() && e.currentTarget == e.target && t.TogglePlayPause();
      },
      [t],
    ),
    h = (0, P.useRef)(null),
    [g, _] = (0, P.useState)(!1),
    v = Ya(g, _, h),
    y = l ? `#TrailerPlayer_Unmute_Tooltip` : `#TrailerPlayer_Mute_Tooltip`,
    b = o ? `#TrailerPlayer_Play_Tooltip` : `#TrailerPlayer_Pause_Tooltip`,
    x = j(Gs, i && `wXx6UBVpmP0-`);
  return (0, N.jsx)(qa.Provider, {
    value: v,
    children: (0, N.jsxs)(dn, {
      className: Ws,
      focusable: !0,
      onClick: m,
      onOKActionDescription: R.Localize(b),
      onOKButton: c,
      onSecondaryButton: p,
      onSecondaryActionDescription: R.Localize(y),
      onButtonDown: s,
      children: [
        (0, N.jsxs)(`div`, {
          className: x,
          children: [
            (0, N.jsx)(ac, {}),
            (0, N.jsxs)(`div`, {
              className: Js,
              children: [
                (0, N.jsx)(ts, { player: t, showHoverThumb: !1 }),
                (0, N.jsxs)(`div`, {
                  className: Ys,
                  children: [
                    (0, N.jsxs)(`div`, {
                      className: Xs,
                      children: [
                        (0, N.jsx)(ls, { player: t }),
                        (0, N.jsx)(Xo, { player: t }),
                      ],
                    }),
                    (0, N.jsx)(`div`, {
                      className: Zs,
                      children: (0, N.jsx)(cs, { player: t }),
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
        (0, N.jsx)(ic, {
          player: t,
          controlsVisible: i,
          category: n,
          title: r,
        }),
        (0, N.jsx)(`div`, { ref: h, className: void 0 }),
      ],
    }),
  });
}
function nc(e, t) {
  let [n, r] = io(),
    i = (0, P.useRef)(!0),
    a = I(e);
  return (
    (0, P.useEffect)(() => {
      let e = i.current;
      ((i.current = !1), (!e || a) && r(!0, a ? 0 : ec));
    }, [a, r, i]),
    [
      n,
      (0, P.useCallback)(() => {
        r(!0, $s);
      }, [r]),
    ]
  );
}
function rc(e, t) {
  return (0, P.useCallback)(
    (n) => {
      if (n.detail.button == vn.TRIGGER_LEFT && e) {
        let r = Math.max(0, e.GetPlaybackTime() - 10);
        (e.Seek(r), t(), n.preventDefault(), n.stopPropagation());
      } else if (n.detail.button == vn.TRIGGER_RIGHT && e) {
        let r = Math.min(e.GetTimelineDuration(), e.GetPlaybackTime() + 10);
        (e.Seek(r), t(), n.preventDefault(), n.stopPropagation());
      }
    },
    [e, t],
  );
}
function ic(e) {
  let { player: t, controlsVisible: n, category: r, title: i } = e,
    a = ds(`standard`, t, n);
  if (r == 0 || !i) return null;
  let o = j(Ks, a && `wXx6UBVpmP0-`);
  return (0, N.jsx)(`div`, {
    className: o,
    children: (0, N.jsx)(`div`, {
      className: qs,
      children: (0, N.jsx)(us, { category: r, title: i }),
    }),
  });
}
function ac(e) {
  return (0, N.jsx)(`div`, { className: Qs });
}
var oc = 500,
  sc = `responsive_menu_ignore_touch`;
function cc(e) {
  return Da()
    ? (0, N.jsx)(P.Suspense, {
        children: (0, N.jsx)(lc, { ...e, localContext: !1 }),
      })
    : (0, N.jsx)(P.Suspense, {
        children: (0, N.jsx)(Ea, {
          iosVideoFallback: !0,
          supportsTheater: !1,
          supportsFullscreen: !0,
          children: (0, N.jsx)(lc, { ...e, localContext: !0 }),
        }),
      });
}
function lc(e) {
  let {
    ref: t,
    dashManifests: r,
    hlsManifest: i,
    captionManifest: a,
    screenshot: o,
    forcePause: s,
    onPlaybackStart: c,
    onPlaybackEnd: l,
    onPlayPauseChange: u,
    onMuteChange: d,
    uiMode: f,
    altText: p,
    title: m,
    category: h,
    statsURL: g,
    muteWhenAutoplayBlocked: _,
    localContext: v,
    focus: y,
  } = e;
  ((m ||= ``), (h ||= 0));
  let [b, x] = va(r, i, a, g, l, u, d);
  (uc(t, x), ya(x, !!_));
  let [ee, S] = dc(x),
    C = Da(),
    te = v && C ? C.refFullscreen : null,
    ne = Dt(ee, te),
    re = ba(x, !!s),
    ie = re ? void 0 : b,
    w = {};
  S && ((w.width = `${S.nWidth}px`), (w.height = `${S.nHeight}px`));
  let ae = n(() => x.IsBuffering());
  (P.useEffect(() => {
    ae || (c && c());
  }, [ae, c]),
    P.use(R.Ready()));
  let oe = j(la, sc);
  return (0, N.jsxs)(`div`, {
    ref: ne,
    className: oe,
    "data-trailer-player": !0,
    children: [
      (0, N.jsx)(`video`, {
        ref: ie,
        style: w,
        controls: !1,
        playsInline: !0,
        "aria-label": p,
        crossOrigin: `anonymous`,
      }),
      (0, N.jsx)(fc, { player: x, uiMode: f, category: h, title: m, focus: y }),
      (0, N.jsx)(pc, { player: x }),
      !re && (0, N.jsx)(mc, { player: x, screenshot: o }),
      !re && (0, N.jsx)(ss, { player: x }),
    ],
  });
}
function uc(e, t) {
  (0, P.useImperativeHandle)(
    e,
    () => ({
      Play() {
        t.Play();
      },
      Pause() {
        t.Pause();
      },
      IsPaused() {
        return t.IsPaused();
      },
      SeekToStart() {
        t.Seek(0);
      },
      GetVolume() {
        return t.GetVolume();
      },
      SetVolume(e, n) {
        t.SetVolume(e, n);
      },
    }),
    [t],
  );
}
function dc(e) {
  let t = (0, P.useRef)(null),
    n = (0, P.useRef)(null),
    r = (0, P.useRef)(null),
    i = Vn(),
    a = (0, P.useCallback)(() => {
      let e = n.current,
        a = t.current;
      if (!e || !a) return;
      let [o, s] = nr(a.nWidth, a.nHeight, e.nWidth, e.nHeight);
      ((o = e.nWidth - o < 2 ? e.nWidth : Math.ceil(o)),
        (s = e.nHeight - s < 2 ? e.nHeight : Math.ceil(s)));
      let c = r.current;
      (c && c.nWidth == o && c.nHeight == s) ||
        ((r.current = { nWidth: o, nHeight: s }), i());
    }, [t, n, r, i]);
  fo(
    e,
    (0, P.useCallback)(
      (e) => {
        ((t.current = e), a());
      },
      [t, a],
    ),
  );
  let o = (0, P.useCallback)(
    (e) => {
      ((n.current = {
        nWidth: e.contentRect.width,
        nHeight: e.contentRect.height,
      }),
        a());
    },
    [n, a],
  );
  return [Ln(o), r.current];
}
function fc(e) {
  let { player: t, uiMode: n, category: r, title: i, focus: a } = e,
    o = hn(),
    s = zt();
  return (
    (n && n != `auto`) || (n = Ut() || s ? `touch` : o ? `gamepad` : `desktop`),
    n == `touch`
      ? (0, N.jsx)(Is, { player: t, category: r, title: i })
      : n == `gamepad`
        ? (0, N.jsx)(tc, { player: t, category: r, title: i })
        : (0, N.jsx)(ms, { player: t, category: r, title: i, focus: a })
  );
}
function pc(e) {
  let { player: t } = e,
    [r, i] = (0, P.useState)(`norender`),
    a = n(() => t.IsBuffering());
  ((0, P.useEffect)(() => {
    if (!a) return;
    let e = window.setTimeout(() => i(`fadein`), 1e3);
    return () => {
      e && window.clearTimeout(e);
    };
  }, [a, i]),
    (0, P.useEffect)(() => {
      if (a) return;
      i(`fadeout`);
      let e = window.setTimeout(() => i(`norender`), 300);
      return () => window.clearTimeout(e);
    }, [a, i]));
  let o = r != `norender`,
    s = j(ua, r == `fadein` && `ZxF0VUYsuGU-`);
  return (0, N.jsx)(`div`, {
    className: s,
    children: o && (0, N.jsx)(we, { size: `large`, position: `center` }),
  });
}
function mc(e) {
  let { player: t, screenshot: r } = e,
    i = n(() => t.GetUserInputNeeded()),
    a = kn(i, oc),
    [o, s] = (0, P.useState)(!1),
    c = P.useCallback(() => {
      (t.UserInputReceived(), s(!0));
    }, [t]);
  if (
    (P.useEffect(() => {
      if (!o) return;
      let e = setTimeout(() => s(!1), 500);
      return () => clearTimeout(e);
    }, [o]),
    !a)
  )
    return null;
  P.use(R.Ready());
  let l = {};
  return (
    r && (l.backgroundImage = `url('${r}')`),
    (0, N.jsx)(`div`, {
      style: l,
      className: da,
      role: `button`,
      tabIndex: 0,
      "aria-label": R.Localize(`#TrailerPlayer_Play_Tooltip`),
      onClick: c,
      onKeyDown: (e) => {
        (e.key === `Enter` || e.key === ` `) && (e.preventDefault(), c());
      },
      children: (0, N.jsx)(`div`, {
        className: j(fa, o && `_5fVtqw5G7SE-`),
        children: (0, N.jsx)(mt, {}),
      }),
    })
  );
}
var hc = `v87a6zGhXmo-`,
  gc = `XkrNZp-zaXw-`;
function _c(...e) {
  return e.join(` `);
}
var vc = `_7OxSOadMubQ-`,
  yc = `_5tpsR11QFTo-`,
  bc = `_4av218OCtYs-`,
  xc = `RylL--hTWB0-`,
  Sc = `mGOBKozFlf0-`,
  Cc = `kTZDgZ5dX-8-`,
  wc = `WDTUiOfZjRM-`,
  Tc = `bgTVZST3FaE-`,
  Ec = `B4zxAgrjjQU-`,
  Dc = `ZQJlDRLSD2I-`,
  Oc = `NxfxOoNRnJc-`,
  kc = `_6hGeFUDe5X0-`,
  Ac = `rs5MCL6BI2A-`,
  jc = `iRWZX4LtE-Q-`,
  Mc = `_5yccD-xlOTc-`;
function Nc(e) {
  let { name: t, trailerCategory: n, trailerDisplay: r, mouseOver: i } = e,
    [a, o] = P.useState(!1);
  if (
    (P.useEffect(() => {
      r != 0 && o(!0);
    }, [r]),
    P.useEffect(() => {
      if (i) {
        o(!0);
        return;
      }
      if (!a) return;
      let e = setTimeout(() => o(!1), 3e3);
      return () => clearTimeout(e);
    }, [a, i]),
    n == null || r == 0)
  )
    return;
  let s = r == 1 ? rr.Localize(`#StoreTrailer_Title_TrailerPreview`) : No(n);
  return (0, N.jsx)(`div`, {
    className: j({ [Ac]: !0, [Mc]: a }),
    children: rr.LocalizeReact(
      `#StoreTrailer_Title_Combiner`,
      (0, N.jsx)(`span`, { className: jc, children: s }),
      t,
    ),
  });
}
function Pc(e) {
  let { id: t, bPopOutTrailerPlayback: n } = e,
    { data: r } = ar(t),
    i = rt(t),
    { data: a } = jn(t),
    [o, s] = (0, P.useState)(!1),
    [c, l] = (0, P.useState)(!1),
    u = Kn(),
    d = r?.highlights?.filter((e) => !u || e.all_ages),
    f = d && d?.length > 0 ? d[0] : void 0,
    p = P.useCallback(() => {
      f && (n ? l(!0) : s((e) => !e));
    }, [f, n]);
  if (!a)
    return (0, N.jsx)(`div`, {
      className: j(yc, vc),
      children: (0, N.jsx)(we, { size: `medium` }),
    });
  let m = f
    ? (0, N.jsx)(Bc, { trailer: f, bPlayVideo: o, fnTogglePlayTrailer: p })
    : null;
  return !f && !i?.length
    ? null
    : (0, N.jsxs)(`div`, {
        className: j(yc, vc),
        children: [
          (0, N.jsx)(Fc, {
            elFeaturedInCenter: m,
            trailer: f,
            id: t,
            name: a.name || ``,
          }),
          n
            ? (0, N.jsx)(Lc, { id: t, bShowModal: c, hideModal: () => l(!1) })
            : (0, N.jsx)(Ic, {
                name: a.name || ``,
                trailer: f,
                bPlayVideo: o,
                fnTogglePlayTrailer: p,
                bControls: !0,
              }),
        ],
      });
}
function Fc(e) {
  let {
      elFeaturedInCenter: t,
      id: n,
      name: r,
      trailer: i,
      featureElementclassName: a,
      bUseTrailerAsFirstThumb: o,
      bNoScreenShotModals: s,
    } = e,
    [c, l] = P.useState(void 0),
    [u, d] = re(),
    f = rt(n),
    p = (0, P.useRef)(null),
    [m, h] = (0, P.useState)(0);
  if (!n) return null;
  let g = t || (c !== void 0 && c !== -1) ? c : 0,
    _ = [],
    v = [];
  if (
    (o &&
      i &&
      (_.push(
        (0, N.jsx)(
          Bc,
          {
            trailer: i,
            bPlayVideo: !1,
            fnTogglePlayTrailer: () => {},
            onMouseEnter: () => l(0),
            onMouseLeave: () => {
              let e = p.current;
              e && h(e.currentTime);
            },
          },
          `trail_thumb_`,
        ),
      ),
      v.push(
        (0, N.jsx)(
          Ic,
          {
            ref: p,
            name: r,
            trailer: i,
            bControls: !1,
            bPlayVideo: !0,
            startTime: m,
            fnTogglePlayTrailer: () => {},
          },
          `trail_inline`,
        ),
      )),
    f?.forEach((e, n) => {
      if ((t || n > 0) && _.length < 3) {
        let t = it(e, `thumb`),
          i = it(e, `600x338`),
          a = _.length;
        (_.push(
          (0, N.jsx)(
            `div`,
            {
              className: j({ [wc]: !0, [Cc]: !s }),
              onMouseEnter: () => l(a),
              children: s
                ? (0, N.jsx)(`img`, { src: t, alt: r })
                : (0, N.jsx)(`button`, {
                    type: `button`,
                    className: Tc,
                    onClick: () => {
                      let e = [...(f || [])];
                      if (e.length > 0) {
                        for (let t = 0; t < n; ++t) {
                          let t = e.shift();
                          t && e.push(t);
                        }
                        u(e.map((e) => it(e, `full`)));
                      }
                    },
                    children: (0, N.jsx)(`img`, { src: t, alt: r }),
                  }),
            },
            n + `_small_` + t,
          ),
        ),
          v.push(
            (0, N.jsx)(
              `div`,
              {
                className: Sc,
                children: (0, N.jsx)(`img`, { src: i, alt: r }),
              },
              n + `_big_` + t,
            ),
          ));
      }
    }),
    !t && (!v || v.length == 0))
  )
    return null;
  let y = _.slice(0, 3),
    b = Array.from({ length: Math.max(0, 3 - y.length) });
  return (0, N.jsxs)(N.Fragment, {
    children: [
      d,
      (0, N.jsx)(`div`, {
        className: a || `_4av218OCtYs-`,
        children:
          t && (g === -1 || g === void 0)
            ? (0, N.jsx)(N.Fragment, { children: t })
            : (0, N.jsx)(N.Fragment, { children: g !== void 0 && v[g] }),
      }),
      y.length > 0 &&
        (0, N.jsxs)(`div`, {
          className: `zPYR9--wLLQ-`,
          onMouseLeave: () => l(-1),
          children: [
            y,
            b.map((e, t) =>
              (0, N.jsx)(
                `div`,
                { className: `WDTUiOfZjRM-` },
                `app_${Rn(n)}_${t}`,
              ),
            ),
          ],
        }),
    ],
  });
}
function Ic(e) {
  let {
    ref: t,
    name: n,
    trailer: r,
    bControls: i,
    bPlayVideo: a,
    fnTogglePlayTrailer: o,
    startTime: s,
  } = e;
  if (
    ((0, P.useEffect)(() => {
      let e = t?.current;
      if (s != null && s > 0 && e) {
        let t = () => {
          e.currentTime = s || 0;
        };
        return (
          e.addEventListener(`loadedmetadata`, t),
          () => {
            e.removeEventListener(`loadedmetadata`, t);
          }
        );
      }
    }, [t, s]),
    !r)
  )
    return null;
  let c = j(Oc, a && `B4zxAgrjjQU-`);
  return (0, N.jsxs)(`div`, {
    className: c,
    onClick: o,
    role: `presentation`,
    children: [
      (0, N.jsx)(Nc, {
        name: n,
        trailerCategory: r.trailer_category,
        trailerDisplay: 1,
        mouseOver: !1,
      }),
      !!(a && r.microtrailer) &&
        (0, N.jsx)(`video`, {
          className: `YL-tCU7ggsU-`,
          ref: t,
          controls: i,
          autoPlay: !0,
          loop: !0,
          muted: !0,
          poster: s != null && s > 0 ? void 0 : r.screenshot_full,
          children: r.microtrailer?.map((e) =>
            M.IN_CLIENT && e.type == `video/mp4`
              ? null
              : (0, N.jsx)(
                  `source`,
                  { src: sr(r, e.filename || ``), type: e.type },
                  e.filename,
                ),
          ),
        }),
      i &&
        (0, N.jsx)(`button`, {
          type: `button`,
          className: `wrm1TrwYv0M-`,
          "aria-label": O(`#Button_Close`),
          children: (0, N.jsx)(An, {}),
        }),
    ],
  });
}
function Lc(e) {
  return e.bShowModal ? (0, N.jsx)(Rc, { ...e }) : null;
}
function Rc(e) {
  let { id: t, bShowModal: n, trailerBaseID: r, hideModal: i } = e,
    { data: a } = jn(t),
    o = mn(t),
    s = (0, P.useMemo)(() => {
      if (o && o.length != 0) {
        if (r) {
          let e = o.find((e) => e.trailer_base_id == r);
          if (e) return e;
        }
        return o[0];
      }
    }, [o, r]),
    c = P.useId(),
    l = P.useId(),
    {
      rgDashTrailers: u,
      rgHlsTrailers: d,
      strCaptionManufest: f,
      strScreenshot: p,
    } = (0, P.useMemo)(() => {
      if (!s)
        return {
          rgDashTrailers: [],
          rgHlsTrailers: [],
          strCaptionManufest: ``,
          strScreenshot: ``,
        };
      let { rgDashTrailers: e, rgHlsTrailers: t } = jt(s);
      return {
        rgDashTrailers: e,
        rgHlsTrailers: t,
        strCaptionManufest: Kt(s),
        strScreenshot: an(s),
      };
    }, [s]);
  return !s || !s.adaptive_trailers || u.length == 0
    ? null
    : (0, N.jsx)(Vt, {
        active: n,
        children: (0, N.jsxs)(Bt, {
          "aria-labelledby": _c(c, l),
          bAllowFullSize: !0,
          bOKDisabled: !0,
          closeModal: i,
          children: [
            (0, N.jsx)(`div`, {
              className: kc,
              children: (0, N.jsx)(cc, {
                dashManifests: u,
                hlsManifest: d[0] || ``,
                screenshot: p,
                altText: s.trailer_name,
                muteWhenAutoplayBlocked: !0,
                captionManifest: f,
              }),
            }),
            (0, N.jsx)(`div`, {
              id: c,
              style: { display: `none` },
              children: a?.name || ``,
            }),
            (0, N.jsx)(`div`, {
              id: l,
              style: { display: `none` },
              children: s.trailer_name,
            }),
          ],
        }),
      });
}
function zc(e) {
  let { appid: t, trailerBaseID: n, bShowModal: r, hideModal: i } = e,
    a = (0, P.useMemo)(() => ({ appid: t }), [t]);
  return (0, N.jsx)(Lc, {
    id: a,
    trailerBaseID: n,
    bShowModal: r,
    hideModal: i,
  });
}
function Bc(e) {
  let {
    trailer: t,
    fnTogglePlayTrailer: n,
    bPlayVideo: r,
    onMouseEnter: i,
    onMouseLeave: a,
  } = e;
  return (0, N.jsxs)(`div`, {
    className: j({ [xc]: !r, [Ec]: r, [wc]: !0 }),
    onClick: n,
    onMouseEnter: i,
    onMouseLeave: a,
    role: `presentation`,
    children: [
      (0, N.jsx)(`img`, { src: an(t), alt: t.trailer_name }),
      (0, N.jsx)(`button`, {
        type: `button`,
        className: Dc,
        "aria-label": O(`#Playback_Play_Tooltip`),
        children: (0, N.jsx)(Qn, {}),
      }),
    ],
  });
}
var Vc = (function (e) {
  return (
    (e.k_TrailerAsButton = `button`),
    (e.k_TrailerAsPill = `pill`),
    (e.k_TrailerAsFull = `full`),
    (e.k_TrailerAsPoster = `poster`),
    (e.k_TrailerAsMicro = `micro`),
    e
  );
})({});
function Hc(e) {
  let {
      embedStyle: t,
      appid: n,
      color: r,
      bgcolor: i,
      children: a,
      trailerBaseID: o,
      subtitles: s,
    } = e,
    [c, l] = (0, P.useState)(!1),
    u = (0, P.useMemo)(() => ({ appid: n }), [n]);
  switch (t) {
    case `button`:
    case `pill`:
      return (0, N.jsxs)(N.Fragment, {
        children: [
          (0, N.jsxs)(`button`, {
            type: `button`,
            className: j({ [hc]: t == `pill`, [gc]: t == `button` }),
            onClick: () => l(!0),
            style: { color: r, backgroundColor: i },
            children: [(0, N.jsx)(Qn, {}), a || O(`#EventEmail_WatchNow`)],
          }),
          (0, N.jsx)(Lc, {
            id: u,
            bShowModal: c,
            trailerBaseID: o,
            hideModal: () => l(!1),
          }),
        ],
      });
    default:
    case `full`:
      return (0, N.jsx)(Uc, { ...e });
  }
}
function Uc(e) {
  let { appid: t, trailerBaseID: n } = e,
    r = ee(t),
    { data: i } = jn(r),
    [a, o] = (0, P.useState)(() =>
      !t || !n ? O(`#TrailerPlayer_ID_NotProvided`) : null,
    ),
    s = mn(r),
    c = (0, P.useMemo)(
      () => (s ? s.find((e) => e.trailer_base_id === n) : null),
      [s, n],
    );
  return (
    (0, P.useEffect)(() => {
      (i?.unvailable_for_country_restriction &&
        o(O(`#TrailerPlayer_CouldNotLoad`, t, n)),
        s &&
          !c &&
          o(O(`#TrailerPlayer_CouldNotLoad`, e.appid, e.trailerBaseID)));
    }, [
      t,
      e.appid,
      e.trailerBaseID,
      i?.unvailable_for_country_restriction,
      n,
      c,
      s,
    ]),
    a
      ? e.bIsPreviewMode
        ? (0, N.jsx)(`div`, { className: oe, children: a })
        : null
      : c
        ? (0, N.jsx)(Wc, { trailerToPlay: c })
        : (0, N.jsx)(we, { string: O(`#Loading`), size: `small` })
  );
}
function Wc(e) {
  let { trailerToPlay: t } = e,
    {
      rgDashTrailers: n,
      rgHlsTrailers: r,
      strCaptionManufest: i,
    } = (0, P.useMemo)(() => {
      let { rgDashTrailers: e, rgHlsTrailers: n } = jt(t);
      return { rgDashTrailers: e, rgHlsTrailers: n, strCaptionManufest: Kt(t) };
    }, [t]);
  return n?.length == 0
    ? null
    : (0, N.jsx)(`div`, {
        className: kc,
        children: (0, N.jsx)(cc, {
          dashManifests: n || [],
          hlsManifest: (r.length > 0 && r?.[0]) || ``,
          screenshot: an(t),
          altText: t.trailer_name,
          muteWhenAutoplayBlocked: !0,
          captionManifest: i,
        }),
      });
}
function Gc(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function Kc(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? Gc(Object(n), !0).forEach(function (t) {
          V(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : Gc(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function z(e, t) {
  if (!(e instanceof t)) throw TypeError(`Cannot call a class as a function`);
}
function qc(e, t) {
  for (var n = 0; n < t.length; n++) {
    var r = t[n];
    ((r.enumerable = r.enumerable || !1),
      (r.configurable = !0),
      `value` in r && (r.writable = !0),
      Object.defineProperty(e, r.key, r));
  }
}
function B(e, t, n) {
  return (
    t && qc(e.prototype, t),
    n && qc(e, n),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    e
  );
}
function V(e, t, n) {
  return (
    t in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function H() {
  return (H = Object.assign
    ? Object.assign.bind()
    : function (e) {
        for (var t = 1; t < arguments.length; t++) {
          var n = arguments[t];
          for (var r in n)
            Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r]);
        }
        return e;
      }).apply(this, arguments);
}
function U(e, t) {
  if (typeof t != `function` && t !== null)
    throw TypeError(`Super expression must either be null or a function`);
  ((e.prototype = Object.create(t && t.prototype, {
    constructor: { value: e, writable: !0, configurable: !0 },
  })),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    t && Yc(e, t));
}
function Jc(e) {
  return (Jc = Object.setPrototypeOf
    ? Object.getPrototypeOf.bind()
    : function (e) {
        return e.__proto__ || Object.getPrototypeOf(e);
      })(e);
}
function Yc(e, t) {
  return (Yc = Object.setPrototypeOf
    ? Object.setPrototypeOf.bind()
    : function (e, t) {
        return ((e.__proto__ = t), e);
      })(e, t);
}
function Xc() {
  if (typeof Reflect > `u` || !Reflect.construct || Reflect.construct.sham)
    return !1;
  if (typeof Proxy == `function`) return !0;
  try {
    return (
      Boolean.prototype.valueOf.call(
        Reflect.construct(Boolean, [], function () {}),
      ),
      !0
    );
  } catch {
    return !1;
  }
}
function Zc(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = {},
    a = Object.keys(e);
  for (r = 0; r < a.length; r++)
    ((n = a[r]), t.indexOf(n) >= 0 || (i[n] = e[n]));
  return i;
}
function W(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = Zc(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (r = 0; r < a.length; r++)
      ((n = a[r]),
        t.indexOf(n) >= 0 ||
          (Object.prototype.propertyIsEnumerable.call(e, n) && (i[n] = e[n])));
  }
  return i;
}
function G(e) {
  if (e === void 0)
    throw ReferenceError(
      `this hasn't been initialised - super() hasn't been called`,
    );
  return e;
}
function Qc(e, t) {
  if (t && (typeof t == `object` || typeof t == `function`)) return t;
  if (t !== void 0)
    throw TypeError(`Derived constructors may only return object or undefined`);
  return G(e);
}
function K(e) {
  var t = Xc();
  return function () {
    var n,
      r = Jc(e);
    if (t) {
      var i = Jc(this).constructor;
      n = Reflect.construct(r, arguments, i);
    } else n = r.apply(this, arguments);
    return Qc(this, n);
  };
}
function $c(e) {
  return el(e) || tl(e) || nl(e) || il();
}
function el(e) {
  if (Array.isArray(e)) return rl(e);
}
function tl(e) {
  if (
    (typeof Symbol < `u` && e[Symbol.iterator] != null) ||
    e[`@@iterator`] != null
  )
    return Array.from(e);
}
function nl(e, t) {
  if (e) {
    if (typeof e == `string`) return rl(e, t);
    var n = Object.prototype.toString.call(e).slice(8, -1);
    return (
      n === `Object` && e.constructor && (n = e.constructor.name),
      n === `Map` || n === `Set`
        ? Array.from(e)
        : n === `Arguments` ||
            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
          ? rl(e, t)
          : void 0
    );
  }
}
function rl(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function il() {
  throw TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function al(e, t) {
  return ((t = { exports: {} }), e(t, t.exports), t.exports);
}
function ol() {}
function sl() {}
function q(e) {
  return e
    .map(function (e) {
      return !1 === e ? null : e;
    })
    .join(` `)
    .replace(/\s+/g, ` `)
    .trim();
}
function cl(e, t) {
  return ((100 / e) * t) / t;
}
function ll(e, t) {
  return (100 * e) / t;
}
function J(e) {
  return `${e}%`;
}
function ul(e, t, n) {
  if (e === t) return !0;
  var r = Q[Rl(e)],
    i = Q[Rl(t)];
  return !(!r || r !== i) && r(e, t, n);
}
function dl(e) {
  return function (t, n, r) {
    if (!r) return e(t, n, []);
    for (var i, a = r.length; (i = r[--a]);)
      if (i[0] === t && i[1] === n) return !0;
    return e(t, n, r);
  };
}
function fl(e, t, n) {
  var r = e.length;
  if (r !== t.length) return !1;
  for (n.push([e, t]); r--;) if (!ul(e[r], t[r], n)) return !1;
  return !0;
}
function pl(e, t, n) {
  if (typeof e.equal == `function`) return (n.push([e, t]), e.equal(t, n));
  var r = ml(e),
    i = ml(t),
    a = r.length;
  if (a !== i.length) return !1;
  for (r.sort(), i.sort(); a--;) if (r[a] !== i[a]) return !1;
  for (n.push([e, t]), a = r.length; a--;) {
    var o = r[a];
    if (!ul(e[o], t[o], n)) return !1;
  }
  return !0;
}
function ml(e) {
  var t = [];
  for (var n in e) n !== `constructor` && t.push(n);
  return t;
}
function hl(e) {
  return !!e && typeof e == `object`;
}
function gl(e) {
  var t = Object.prototype.toString.call(e);
  return t === `[object RegExp]` || t === `[object Date]` || _l(e);
}
function _l(e) {
  return e.$$typeof === Vl;
}
function vl(e) {
  return Array.isArray(e) ? [] : {};
}
function yl(e, t) {
  return !1 !== t.clone && t.isMergeableObject(e) ? Dl(vl(e), e, t) : e;
}
function bl(e, t, n) {
  return e.concat(t).map(function (e) {
    return yl(e, n);
  });
}
function xl(e, t) {
  if (!t.customMerge) return Dl;
  var n = t.customMerge(e);
  return typeof n == `function` ? n : Dl;
}
function Sl(e) {
  return Object.getOwnPropertySymbols
    ? Object.getOwnPropertySymbols(e).filter(function (t) {
        return Object.propertyIsEnumerable.call(e, t);
      })
    : [];
}
function Cl(e) {
  return Object.keys(e).concat(Sl(e));
}
function wl(e, t) {
  try {
    return t in e;
  } catch {
    return !1;
  }
}
function Tl(e, t) {
  return (
    wl(e, t) &&
    !(
      Object.hasOwnProperty.call(e, t) && Object.propertyIsEnumerable.call(e, t)
    )
  );
}
function El(e, t, n) {
  var r = {};
  return (
    n.isMergeableObject(e) &&
      Cl(e).forEach(function (t) {
        r[t] = yl(e[t], n);
      }),
    Cl(t).forEach(function (i) {
      Tl(e, i) ||
        (r[i] =
          wl(e, i) && n.isMergeableObject(t[i])
            ? xl(i, n)(e[i], t[i], n)
            : yl(t[i], n));
    }),
    r
  );
}
function Dl(e, t, n) {
  (((n ||= {}).arrayMerge = n.arrayMerge || bl),
    (n.isMergeableObject = n.isMergeableObject || Bl),
    (n.cloneUnlessOtherwiseSpecified = yl));
  var r = Array.isArray(t);
  return r === Array.isArray(e)
    ? r
      ? n.arrayMerge(e, t, n)
      : El(e, t, n)
    : yl(t, n);
}
function Y(e) {
  var t =
      arguments.length > 1 && arguments[1] !== void 0
        ? arguments[1]
        : function () {
            return {};
          },
    n = (function (n) {
      function r(e, n) {
        var a;
        return (
          z(this, r),
          (a = i.call(this, e, n)),
          (a.state = t(Kc({}, n.state))),
          (a.updateStateProps = a.updateStateProps.bind(G(a))),
          a
        );
      }
      U(r, n);
      var i = K(r);
      return (
        B(r, [
          {
            key: `componentDidMount`,
            value: function () {
              this.context.subscribe(this.updateStateProps);
            },
          },
          {
            key: `shouldComponentUpdate`,
            value: function (e, t) {
              return !zl(t, this.state) || !zl(e, this.props);
            },
          },
          {
            key: `componentWillUnmount`,
            value: function () {
              this.context.unsubscribe(this.updateStateProps);
            },
          },
          {
            key: `updateStateProps`,
            value: function () {
              this.setState(t(Kc({}, this.context.state)));
            },
          },
          {
            key: `render`,
            value: function () {
              var t = this,
                n = this.props,
                r = n.children,
                i = W(n, Xl),
                a = Hl(this.state, i, Pl);
              return P.createElement(
                e,
                H(
                  {
                    ref: function (e) {
                      t.instance = e;
                    },
                  },
                  a,
                  {
                    carouselStore: {
                      getStoreState: this.context.getStoreState,
                      masterSpinnerError: this.context.masterSpinnerError,
                      masterSpinnerSuccess: this.context.masterSpinnerSuccess,
                      setStoreState: this.context.setStoreState,
                      subscribeMasterSpinner:
                        this.context.subscribeMasterSpinner,
                      unsubscribeAllMasterSpinner:
                        this.context.unsubscribeAllMasterSpinner,
                      unsubscribeMasterSpinner:
                        this.context.unsubscribeMasterSpinner,
                    },
                  },
                ),
                r,
              );
            },
          },
        ]),
        r
      );
    })(P.Component);
  return (
    V(n, `contextType`, Ul),
    V(n, `propTypes`, { children: Z.children }),
    V(n, `defaultProps`, { children: null }),
    n
  );
}
var Ol = `SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED`;
sl.resetWarningCache = ol;
var kl = function () {
    function e(e, t, n, r, i, a) {
      if (a !== Ol) {
        var o = Error(
          "Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types",
        );
        throw ((o.name = `Invariant Violation`), o);
      }
    }
    function t() {
      return e;
    }
    e.isRequired = e;
    var n = {
      array: e,
      bigint: e,
      bool: e,
      func: e,
      number: e,
      object: e,
      string: e,
      symbol: e,
      any: e,
      arrayOf: t,
      element: e,
      elementType: e,
      instanceOf: t,
      node: e,
      objectOf: t,
      oneOf: t,
      oneOfType: t,
      shape: t,
      exact: t,
      checkPropTypes: sl,
      resetWarningCache: ol,
    };
    return ((n.PropTypes = n), n);
  },
  X = al(function (e) {
    e.exports = kl();
  }),
  Al = `loading`,
  jl = `success`,
  Ml = `error`,
  Z = {
    children: X.oneOfType([X.arrayOf(X.node), X.node]),
    direction: X.oneOf([`forward`, `backward`]),
    height: function (e, t) {
      var n = e[t];
      return e.orientation !== `vertical` ||
        (n !== null && typeof n == `number`)
        ? null
        : Error(
            `Missing required property '${t}' when orientation is vertical.  You must supply a number representing the height in pixels`,
          );
    },
    orientation: X.oneOf([`horizontal`, `vertical`]),
    isBgImage: function (e, t) {
      return !0 === e[t] && e.tag === `img`
        ? Error(
            `HTML img elements should not have a backgroundImage.  Please use ${t} for other block-level HTML tags, like div, a, section, etc...`,
          )
        : null;
    },
  },
  Nl = function (e) {
    var t = e.min,
      n = e.max,
      r = e.x;
    return Math.min(n, Math.max(t, r));
  },
  Pl = {
    arrayMerge: function (e, t) {
      return t;
    },
    clone: !1,
    customMerge: function (e) {
      if (
        e === `$$typeof` ||
        e === `_owner` ||
        e === `_store` ||
        e === `ref` ||
        e === `key`
      )
        return function (e, t) {
          return t;
        };
    },
  },
  Fl = { buttonBack: `buttonBack___1mlaL` },
  Il = [
    `carouselStore`,
    `className`,
    `currentSlide`,
    `disabled`,
    `onClick`,
    `step`,
    `totalSlides`,
    `visibleSlides`,
    `infinite`,
  ],
  Ll = (function (e) {
    function t(e) {
      var r;
      return (
        z(this, t),
        (r = n.call(this, e)),
        (r.handleOnClick = r.handleOnClick.bind(G(r))),
        r
      );
    }
    U(t, e);
    var n = K(t);
    return (
      B(
        t,
        [
          {
            key: `handleOnClick`,
            value: function (e) {
              var t = this.props,
                n = t.carouselStore,
                r = t.currentSlide,
                i = t.onClick,
                a = t.step,
                o = t.infinite,
                s = t.visibleSlides,
                c = t.totalSlides - s,
                l = Math.max(r - a, 0);
              (o && (l = r === 0 ? c : l),
                n.setStoreState(
                  { currentSlide: l, isPlaying: !1 },
                  i !== null && i.call(this, e),
                ));
            },
          },
          {
            key: `render`,
            value: function () {
              var e = this.props,
                n = (e.carouselStore, e.className),
                r =
                  (e.currentSlide,
                  e.disabled,
                  e.onClick,
                  e.step,
                  e.totalSlides,
                  e.visibleSlides,
                  e.infinite),
                i = W(e, Il),
                a = q([Fl.buttonBack, `carousel__back-button`, n]),
                o = t.setDisabled(
                  this.props.disabled,
                  this.props.currentSlide,
                  r,
                );
              return P.createElement(
                `button`,
                H(
                  {
                    type: `button`,
                    "aria-label": `previous`,
                    className: a,
                    onClick: this.handleOnClick,
                    disabled: o,
                  },
                  i,
                ),
                this.props.children,
              );
            },
          },
        ],
        [
          {
            key: `setDisabled`,
            value: function (e, t, n) {
              return e === null ? t === 0 && !n : e;
            },
          },
        ],
      ),
      t
    );
  })(P.Component);
(V(Ll, `propTypes`, {
  carouselStore: X.object.isRequired,
  children: Z.children.isRequired,
  className: X.string,
  currentSlide: X.number.isRequired,
  disabled: X.bool,
  onClick: X.func,
  step: X.number.isRequired,
  totalSlides: X.number.isRequired,
  visibleSlides: X.number.isRequired,
  infinite: X.bool,
}),
  V(Ll, `defaultProps`, {
    className: null,
    disabled: null,
    onClick: null,
    infinite: !1,
  }));
var Rl = al(function (e, t) {
  var n = {}.toString,
    r = typeof window < `u` ? window.Node : Function;
  e.exports = t = function (e) {
    var t = typeof e;
    if (t != `object`) return t;
    if (((t = i[n.call(e)]), t == `object`))
      return e instanceof Map ? `map` : e instanceof Set ? `set` : `object`;
    if (t) return t;
    if (e instanceof r)
      switch (e.nodeType) {
        case 1:
          return `element`;
        case 3:
          return `text-node`;
        case 9:
          return `document`;
        case 11:
          return `document-fragment`;
        default:
          return `dom-node`;
      }
  };
  var i = (t.types = {
    "[object Function]": `function`,
    "[object Date]": `date`,
    "[object RegExp]": `regexp`,
    "[object Arguments]": `arguments`,
    "[object Array]": `array`,
    "[object Set]": `set`,
    "[object String]": `string`,
    "[object Null]": `null`,
    "[object Undefined]": `undefined`,
    "[object Number]": `number`,
    "[object Boolean]": `boolean`,
    "[object Object]": `object`,
    "[object Map]": `map`,
    "[object Text]": `text-node`,
    "[object Uint8Array]": `bit-array`,
    "[object Uint16Array]": `bit-array`,
    "[object Uint32Array]": `bit-array`,
    "[object Uint8ClampedArray]": `bit-array`,
    "[object Error]": `error`,
    "[object FormData]": `form-data`,
    "[object File]": `file`,
    "[object Blob]": `blob`,
  });
});
Rl.types;
var Q = {};
((Q.number = function (e, t) {
  return e !== e && t !== t;
}),
  (Q.function = function (e, t, n) {
    return (
      e.toString() === t.toString() &&
      Q.object(e, t, n) &&
      ul(e.prototype, t.prototype)
    );
  }),
  (Q.date = function (e, t) {
    return +e == +t;
  }),
  (Q.regexp = function (e, t) {
    return e.toString() === t.toString();
  }),
  (Q.element = function (e, t) {
    return e.outerHTML === t.outerHTML;
  }),
  (Q.textnode = function (e, t) {
    return e.textContent === t.textContent;
  }),
  (Q.arguments = Q[`bit-array`] = Q.array = dl(fl)),
  (Q.object = dl(pl)));
var zl = ul,
  Bl = function (e) {
    return hl(e) && !gl(e);
  },
  Vl =
    typeof Symbol == `function` && Symbol.for
      ? Symbol.for(`react.element`)
      : 60103;
Dl.all = function (e, t) {
  if (!Array.isArray(e)) throw Error(`first argument should be an array`);
  return e.reduce(function (e, n) {
    return Dl(e, n, t);
  }, {});
};
var Hl = Dl,
  Ul = P.createContext(),
  Wl = function e(t) {
    return (
      Object.freeze(t),
      Object.getOwnPropertyNames(t).forEach(function (n) {
        !t.hasOwnProperty(n) ||
          t[n] === null ||
          (typeof t[n] != `object` && typeof t[n] != `function`) ||
          Object.isFrozen(t[n]) ||
          e(t[n]);
      }),
      t
    );
  },
  Gl = { masterSpinnerFinished: !1 },
  Kl = (function () {
    function e(t) {
      (z(this, e),
        (this.state = Wl(Hl(Gl, t, Pl))),
        (this.subscriptions = []),
        (this.masterSpinnerSubscriptions = {}),
        (this.setStoreState = this.setStoreState.bind(this)),
        (this.getStoreState = this.getStoreState.bind(this)),
        (this.subscribe = this.subscribe.bind(this)),
        (this.unsubscribe = this.unsubscribe.bind(this)),
        (this.updateSubscribers = this.updateSubscribers.bind(this)),
        (this.subscribeMasterSpinner = this.subscribeMasterSpinner.bind(this)),
        (this.unsubscribeMasterSpinner =
          this.unsubscribeMasterSpinner.bind(this)),
        (this.unsubscribeAllMasterSpinner =
          this.unsubscribeAllMasterSpinner.bind(this)),
        (this.masterSpinnerSuccess = this.masterSpinnerSuccess.bind(this)),
        (this.masterSpinnerError = this.masterSpinnerError.bind(this)));
    }
    return (
      B(e, [
        {
          key: `setStoreState`,
          value: function (e, t) {
            ((this.state = Wl(Hl(this.state, e, Pl))),
              this.updateSubscribers(t));
          },
        },
        {
          key: `getStoreState`,
          value: function () {
            return Hl({}, this.state, Pl);
          },
        },
        {
          key: `subscribe`,
          value: function (e) {
            this.subscriptions.push(e);
          },
        },
        {
          key: `unsubscribe`,
          value: function (e) {
            var t = this.subscriptions.indexOf(e);
            t !== -1 && this.subscriptions.splice(t, 1);
          },
        },
        {
          key: `updateSubscribers`,
          value: function (e) {
            (this.subscriptions.forEach(function (e) {
              return e();
            }),
              typeof e == `function` && e(this.getStoreState()));
          },
        },
        {
          key: `subscribeMasterSpinner`,
          value: function (e) {
            Object.keys(this.masterSpinnerSubscriptions).indexOf(e) === -1 &&
              (this.masterSpinnerSubscriptions[e] = {
                success: !1,
                error: !1,
                complete: !1,
              });
          },
        },
        {
          key: `unsubscribeMasterSpinner`,
          value: function (e) {
            return (
              Object.keys(this.masterSpinnerSubscriptions).indexOf(e) !== -1 &&
              (this.setMasterSpinnerFinished(),
              delete this.masterSpinnerSubscriptions[e])
            );
          },
        },
        {
          key: `unsubscribeAllMasterSpinner`,
          value: function () {
            ((this.masterSpinnerSubscriptions = {}),
              this.setMasterSpinnerFinished());
          },
        },
        {
          key: `masterSpinnerSuccess`,
          value: function (e) {
            ((this.masterSpinnerSubscriptions[e].success = !0),
              (this.masterSpinnerSubscriptions[e].complete = !0),
              this.setMasterSpinnerFinished());
          },
        },
        {
          key: `masterSpinnerError`,
          value: function (e) {
            ((this.masterSpinnerSubscriptions[e].error = !0),
              (this.masterSpinnerSubscriptions[e].complete = !0),
              this.setMasterSpinnerFinished());
          },
        },
        {
          key: `setMasterSpinnerFinished`,
          value: function () {
            this.setStoreState({
              masterSpinnerFinished: this.isMasterSpinnerFinished(),
            });
          },
        },
        {
          key: `isMasterSpinnerFinished`,
          value: function () {
            var e = this;
            return (
              Object.keys(this.masterSpinnerSubscriptions).filter(function (t) {
                return !0 !== e.masterSpinnerSubscriptions[t].complete;
              }).length === 0
            );
          },
        },
      ]),
      e
    );
  })(),
  ql = [
    `children`,
    `className`,
    `currentSlide`,
    `disableAnimation`,
    `disableKeyboard`,
    `hasMasterSpinner`,
    `interval`,
    `isPageScrollLocked`,
    `isPlaying`,
    `lockOnWindowScroll`,
    `naturalSlideHeight`,
    `naturalSlideWidth`,
    `orientation`,
    `playDirection`,
    `step`,
    `dragStep`,
    `tag`,
    `totalSlides`,
    `touchEnabled`,
    `dragEnabled`,
    `visibleSlides`,
    `infinite`,
    `isIntrinsicHeight`,
  ],
  Jl = (function (e) {
    function t(e) {
      var r;
      if (
        (z(this, t),
        (r = n.call(this, e)),
        e.isIntrinsicHeight && e.orientation !== `horizontal`)
      )
        throw Error(
          `isIntrinsicHeight can only be used in "horizontal" orientation. See Readme for more information.`,
        );
      var i = {
        currentSlide: e.currentSlide,
        disableAnimation: e.disableAnimation,
        disableKeyboard: e.disableKeyboard,
        hasMasterSpinner: e.hasMasterSpinner,
        imageErrorCount: 0,
        imageSuccessCount: 0,
        interval: e.interval,
        isPageScrollLocked: e.isPageScrollLocked,
        isPlaying: e.isPlaying,
        lockOnWindowScroll: e.lockOnWindowScroll,
        masterSpinnerThreshold: 0,
        naturalSlideHeight: e.naturalSlideHeight,
        naturalSlideWidth: e.naturalSlideWidth,
        orientation: e.orientation,
        playDirection: e.playDirection,
        privateUnDisableAnimation: !1,
        slideSize: cl(e.totalSlides, e.visibleSlides),
        slideTraySize: ll(e.totalSlides, e.visibleSlides),
        step: e.step,
        dragStep: e.dragStep,
        totalSlides: e.totalSlides,
        touchEnabled: e.touchEnabled,
        dragEnabled: e.dragEnabled,
        visibleSlides: e.visibleSlides,
        infinite: e.infinite,
        isIntrinsicHeight: e.isIntrinsicHeight,
      };
      return ((r.carouselStore = new Kl(i)), r);
    }
    U(t, e);
    var n = K(t);
    return (
      B(t, [
        {
          key: `componentDidUpdate`,
          value: function (e) {
            var t = this,
              n = {};
            ([
              `currentSlide`,
              `disableAnimation`,
              `disableKeyboard`,
              `hasMasterSpinner`,
              `interval`,
              `isPlaying`,
              `naturalSlideHeight`,
              `naturalSlideWidth`,
              `lockOnWindowScroll`,
              `orientation`,
              `playDirection`,
              `step`,
              `dragStep`,
              `totalSlides`,
              `touchEnabled`,
              `dragEnabled`,
              `visibleSlides`,
            ].forEach(function (r) {
              e[r] !== t.props[r] && (n[r] = t.props[r]);
            }),
              this.props.currentSlide !== e.currentSlide &&
                !this.props.disableAnimation &&
                ((n.disableAnimation = !0), (n.privateUnDisableAnimation = !0)),
              (this.props.totalSlides === e.totalSlides &&
                this.props.visibleSlides === e.visibleSlides) ||
                ((n.slideSize = cl(
                  this.props.totalSlides,
                  this.props.visibleSlides,
                )),
                (n.slideTraySize = ll(
                  this.props.totalSlides,
                  this.props.visibleSlides,
                ))),
              this.carouselStore.state.currentSlide >= this.props.totalSlides &&
                (n.currentSlide = Math.max(this.props.totalSlides - 1, 0)),
              Object.keys(n).length > 0 && this.carouselStore.setStoreState(n));
          },
        },
        {
          key: `componentWillUnmount`,
          value: function () {
            this.carouselStore.unsubscribeAllMasterSpinner();
          },
        },
        {
          key: `getStore`,
          value: function () {
            return this.carouselStore;
          },
        },
        {
          key: `render`,
          value: function () {
            var e = this.props,
              t =
                (e.children,
                e.className,
                e.currentSlide,
                e.disableAnimation,
                e.disableKeyboard,
                e.hasMasterSpinner,
                e.interval,
                e.isPageScrollLocked,
                e.isPlaying,
                e.lockOnWindowScroll,
                e.naturalSlideHeight,
                e.naturalSlideWidth,
                e.orientation,
                e.playDirection,
                e.step,
                e.dragStep,
                e.tag),
              n =
                (e.totalSlides,
                e.touchEnabled,
                e.dragEnabled,
                e.visibleSlides,
                e.infinite,
                e.isIntrinsicHeight,
                W(e, ql)),
              r = q([`carousel`, this.props.className]);
            return P.createElement(
              t,
              H({ className: r }, n),
              P.createElement(
                Ul.Provider,
                { value: this.carouselStore },
                this.props.children,
              ),
            );
          },
        },
      ]),
      t
    );
  })(P.Component),
  Yl =
    (V(Jl, `propTypes`, {
      children: Z.children.isRequired,
      className: X.string,
      currentSlide: X.number,
      disableAnimation: X.bool,
      disableKeyboard: X.bool,
      hasMasterSpinner: X.bool,
      interval: X.number,
      isPageScrollLocked: X.bool,
      isPlaying: X.bool,
      lockOnWindowScroll: X.bool,
      naturalSlideHeight: X.number.isRequired,
      naturalSlideWidth: X.number.isRequired,
      orientation: Z.orientation,
      playDirection: Z.direction,
      step: X.number,
      dragStep: X.number,
      tag: X.string,
      totalSlides: X.number.isRequired,
      touchEnabled: X.bool,
      dragEnabled: X.bool,
      visibleSlides: X.number,
      infinite: X.bool,
      isIntrinsicHeight: X.bool,
    }),
    V(Jl, `defaultProps`, {
      className: null,
      currentSlide: 0,
      disableAnimation: !1,
      disableKeyboard: !1,
      hasMasterSpinner: !1,
      interval: 5e3,
      isPageScrollLocked: !1,
      isPlaying: !1,
      lockOnWindowScroll: !1,
      orientation: `horizontal`,
      playDirection: `forward`,
      step: 1,
      dragStep: 1,
      tag: `div`,
      touchEnabled: !0,
      dragEnabled: !0,
      visibleSlides: 1,
      infinite: !1,
      isIntrinsicHeight: !1,
    }),
    Jl);
Ul.Consumer;
var Xl = [`children`],
  Zl = Y(Ll, function (e) {
    return {
      currentSlide: e.currentSlide,
      step: e.step,
      totalSlides: e.totalSlides,
      visibleSlides: e.visibleSlides,
      infinite: e.infinite,
    };
  }),
  Ql = { buttonFirst: `buttonFirst___2rhFr` },
  $l = [
    `carouselStore`,
    `className`,
    `currentSlide`,
    `disabled`,
    `onClick`,
    `totalSlides`,
  ],
  eu = (function (e) {
    function t() {
      var e;
      return (
        z(this, t),
        (e = n.call(this)),
        (e.handleOnClick = e.handleOnClick.bind(G(e))),
        e
      );
    }
    U(t, e);
    var n = K(t);
    return (
      B(t, [
        {
          key: `handleOnClick`,
          value: function (e) {
            var t = this.props,
              n = t.carouselStore,
              r = t.onClick;
            n.setStoreState(
              { currentSlide: 0, isPlaying: !1 },
              r !== null && r.call(this, e),
            );
          },
        },
        {
          key: `render`,
          value: function () {
            var e = this.props,
              t = (e.carouselStore, e.className),
              n = e.currentSlide,
              r = e.disabled,
              i = (e.onClick, e.totalSlides, W(e, $l)),
              a = q([Ql.buttonFirst, `carousel__first-button`, t]),
              o = r === null ? n === 0 : r;
            return P.createElement(
              `button`,
              H(
                {
                  type: `button`,
                  "aria-label": `first`,
                  className: a,
                  onClick: this.handleOnClick,
                  disabled: o,
                },
                i,
              ),
              this.props.children,
            );
          },
        },
      ]),
      t
    );
  })(P.Component);
Y(
  (V(eu, `propTypes`, {
    carouselStore: X.object.isRequired,
    children: Z.children.isRequired,
    className: X.string,
    currentSlide: X.number.isRequired,
    disabled: X.bool,
    onClick: X.func,
    totalSlides: X.number.isRequired,
  }),
  V(eu, `defaultProps`, { className: null, disabled: null, onClick: null }),
  eu),
  function (e) {
    return { currentSlide: e.currentSlide, totalSlides: e.totalSlides };
  },
);
var tu = { buttonLast: `buttonLast___2yuh0` },
  nu = [
    `carouselStore`,
    `className`,
    `currentSlide`,
    `disabled`,
    `onClick`,
    `totalSlides`,
    `visibleSlides`,
  ],
  ru = (function (e) {
    function t() {
      var e;
      return (
        z(this, t),
        (e = n.call(this)),
        (e.handleOnClick = e.handleOnClick.bind(G(e))),
        e
      );
    }
    U(t, e);
    var n = K(t);
    return (
      B(t, [
        {
          key: `handleOnClick`,
          value: function (e) {
            var t = this.props,
              n = t.carouselStore,
              r = t.onClick,
              i = t.totalSlides,
              a = t.visibleSlides;
            n.setStoreState(
              { currentSlide: i - a, isPlaying: !1 },
              r !== null && r.call(this, e),
            );
          },
        },
        {
          key: `render`,
          value: function () {
            var e = this.props,
              t = (e.carouselStore, e.className),
              n = e.currentSlide,
              r = e.disabled,
              i = (e.onClick, e.totalSlides),
              a = e.visibleSlides,
              o = W(e, nu),
              s = q([tu.buttonLast, `carousel__last-button`, t]),
              c = r === null ? n >= i - a : r;
            return P.createElement(
              `button`,
              H(
                {
                  type: `button`,
                  "aria-label": `last`,
                  className: s,
                  onClick: this.handleOnClick,
                  disabled: c,
                },
                o,
              ),
              this.props.children,
            );
          },
        },
      ]),
      t
    );
  })(P.Component);
Y(
  (V(ru, `propTypes`, {
    carouselStore: X.object.isRequired,
    children: Z.children.isRequired,
    className: X.string,
    currentSlide: X.number.isRequired,
    disabled: X.bool,
    onClick: X.func,
    totalSlides: X.number.isRequired,
    visibleSlides: X.number.isRequired,
  }),
  V(ru, `defaultProps`, { className: null, disabled: null, onClick: null }),
  ru),
  function (e) {
    return {
      currentSlide: e.currentSlide,
      totalSlides: e.totalSlides,
      visibleSlides: e.visibleSlides,
    };
  },
);
var iu = { buttonNext: `buttonNext___2mOCa` },
  au = [
    `carouselStore`,
    `className`,
    `currentSlide`,
    `disabled`,
    `onClick`,
    `step`,
    `totalSlides`,
    `visibleSlides`,
    `infinite`,
  ],
  ou = (function (e) {
    function t(e) {
      var r;
      return (
        z(this, t),
        (r = n.call(this, e)),
        (r.handleOnClick = r.handleOnClick.bind(G(r))),
        r
      );
    }
    U(t, e);
    var n = K(t);
    return (
      B(
        t,
        [
          {
            key: `handleOnClick`,
            value: function (e) {
              var t = this.props,
                n = t.currentSlide,
                r = t.onClick,
                i = t.step,
                a = t.carouselStore,
                o = t.infinite,
                s = t.totalSlides - t.visibleSlides,
                c = i + n,
                l = Math.min(c, s);
              (o && (l = s === n ? 0 : l),
                a.setStoreState(
                  { currentSlide: l, isPlaying: !1 },
                  r !== null && r.call(this, e),
                ));
            },
          },
          {
            key: `render`,
            value: function () {
              var e = this.props,
                n = (e.carouselStore, e.className),
                r = e.currentSlide,
                i = e.disabled,
                a = (e.onClick, e.step, e.totalSlides),
                o = e.visibleSlides,
                s = e.infinite,
                c = W(e, au),
                l = q([iu.buttonNext, `carousel__next-button`, n]),
                u = t.setDisabled(i, r, o, a, s);
              return P.createElement(
                `button`,
                H(
                  {
                    type: `button`,
                    "aria-label": `next`,
                    className: l,
                    onClick: this.handleOnClick,
                    disabled: u,
                  },
                  c,
                ),
                this.props.children,
              );
            },
          },
        ],
        [
          {
            key: `setDisabled`,
            value: function (e, t, n, r, i) {
              return e === null ? t >= r - n && !i : e;
            },
          },
        ],
      ),
      t
    );
  })(P.PureComponent),
  su = Y(
    (V(ou, `propTypes`, {
      carouselStore: X.object.isRequired,
      children: Z.children.isRequired,
      className: X.string,
      currentSlide: X.number.isRequired,
      disabled: X.bool,
      onClick: X.func,
      step: X.number.isRequired,
      totalSlides: X.number.isRequired,
      visibleSlides: X.number.isRequired,
      infinite: X.bool,
    }),
    V(ou, `defaultProps`, {
      className: null,
      disabled: null,
      onClick: null,
      infinite: !1,
    }),
    ou),
    function (e) {
      return {
        currentSlide: e.currentSlide,
        step: e.step,
        totalSlides: e.totalSlides,
        visibleSlides: e.visibleSlides,
        infinite: e.infinite,
      };
    },
  ),
  cu = { buttonNext: `buttonNext___3Lm3s` },
  lu = [
    `carouselStore`,
    `children`,
    `childrenPaused`,
    `childrenPlaying`,
    `className`,
    `isPlaying`,
    `onClick`,
  ],
  uu = (function (e) {
    function t(e) {
      var r;
      return (
        z(this, t),
        (r = n.call(this, e)),
        (r.handleOnClick = r.handleOnClick.bind(G(r))),
        r
      );
    }
    U(t, e);
    var n = K(t);
    return (
      B(t, [
        {
          key: `handleOnClick`,
          value: function (e) {
            var t = this.props.onClick;
            this.props.carouselStore.setStoreState(
              { isPlaying: !this.props.isPlaying },
              t !== null && t.call(this, e),
            );
          },
        },
        {
          key: `render`,
          value: function () {
            var e = this.props,
              t = (e.carouselStore, e.children, e.childrenPaused),
              n = e.childrenPlaying,
              r = e.className,
              i = e.isPlaying,
              a = (e.onClick, W(e, lu)),
              o = q([cu.buttonNext, `carousel__play-button`, r]);
            return P.createElement(
              `button`,
              H(
                {
                  type: `button`,
                  "aria-label": `play`,
                  className: o,
                  onClick: this.handleOnClick,
                },
                a,
              ),
              i && n,
              !i && t,
              this.props.children,
            );
          },
        },
      ]),
      t
    );
  })(P.PureComponent);
Y(
  (V(uu, `propTypes`, {
    carouselStore: X.object.isRequired,
    children: X.node,
    childrenPaused: X.node,
    childrenPlaying: X.node,
    className: X.string,
    isPlaying: X.bool.isRequired,
    onClick: X.func,
  }),
  V(uu, `defaultProps`, {
    children: null,
    childrenPaused: null,
    childrenPlaying: null,
    className: null,
    onClick: null,
  }),
  uu),
  function (e) {
    return { isPlaying: e.isPlaying };
  },
);
var du = { dot: `dot___3c3SI` },
  fu = [
    `carouselStore`,
    `children`,
    `className`,
    `currentSlide`,
    `disabled`,
    `onClick`,
    `selected`,
    `slide`,
    `totalSlides`,
    `visibleSlides`,
  ],
  pu = (function (e) {
    function t(e) {
      var r;
      return (
        z(this, t),
        (r = n.call(this, e)),
        (r.handleOnClick = r.handleOnClick.bind(G(r))),
        r
      );
    }
    U(t, e);
    var n = K(t);
    return (
      B(t, [
        {
          key: `handleOnClick`,
          value: function (e) {
            var t = this.props,
              n = t.carouselStore,
              r = t.onClick,
              i = t.slide,
              a = t.totalSlides,
              o = t.visibleSlides,
              s = i >= a - o ? a - o : i;
            n.setStoreState(
              { currentSlide: s, isPlaying: !1 },
              r !== null && r.call(this, e),
            );
          },
        },
        {
          key: `render`,
          value: function () {
            var e = this.props,
              t = (e.carouselStore, e.children, e.className),
              n = e.currentSlide,
              r = e.disabled,
              i = (e.onClick, e.selected),
              a = e.slide,
              o = (e.totalSlides, e.visibleSlides),
              s = W(e, fu),
              c = a >= n && a < n + o,
              l = typeof i == `boolean` ? i : c,
              u = typeof r == `boolean` ? r : !0 === c,
              d = q([
                du.dot,
                l && du.dotSelected,
                `carousel__dot`,
                `carousel__dot--${a}`,
                l && `carousel__dot--selected`,
                t,
              ]);
            return P.createElement(
              `button`,
              H(
                {
                  "aria-label": `slide dot`,
                  type: `button`,
                  onClick: this.handleOnClick,
                  className: d,
                  disabled: u,
                },
                s,
              ),
              this.props.children,
            );
          },
        },
      ]),
      t
    );
  })(P.Component),
  mu = Y(
    (V(pu, `propTypes`, {
      carouselStore: X.object.isRequired,
      children: Z.children,
      className: X.string,
      currentSlide: X.number.isRequired,
      disabled: X.bool,
      onClick: X.func,
      selected: X.bool,
      slide: X.number.isRequired,
      totalSlides: X.number.isRequired,
      visibleSlides: X.number.isRequired,
    }),
    V(pu, `defaultProps`, {
      children: null,
      className: null,
      disabled: null,
      onClick: null,
      selected: null,
    }),
    pu),
    function (e) {
      return {
        currentSlide: e.currentSlide,
        totalSlides: e.totalSlides,
        visibleSlides: e.visibleSlides,
      };
    },
  ),
  hu = {},
  gu = [`renderDots`],
  _u = [
    `carouselStore`,
    `children`,
    `className`,
    `currentSlide`,
    `dotNumbers`,
    `totalSlides`,
    `visibleSlides`,
    `disableActiveDots`,
    `showAsSelectedForCurrentSlideOnly`,
    `renderDots`,
  ],
  vu = (function (e) {
    function t() {
      return (z(this, t), n.apply(this, arguments));
    }
    U(t, e);
    var n = K(t);
    return (
      B(t, [
        {
          key: `renderDots`,
          value: function () {
            var e = this.props,
              t = e.currentSlide,
              n = e.totalSlides,
              r = e.visibleSlides,
              i = e.disableActiveDots,
              a = e.showAsSelectedForCurrentSlideOnly,
              o = e.renderDots;
            if (o) {
              var s = this.props;
              return (s.renderDots, o(W(s, gu)));
            }
            for (var c = [], l = 0; l < n; l += 1) {
              var u = l >= t && l < t + r,
                d = a ? l === t : u,
                f = l >= n - r ? n - r : l;
              c.push(
                P.createElement(
                  mu,
                  { key: l, slide: f, selected: d, disabled: !!i && d },
                  P.createElement(
                    `span`,
                    { className: q[`carousel__dot-group-dot`] },
                    this.props.dotNumbers && l + 1,
                  ),
                ),
              );
            }
            return c;
          },
        },
        {
          key: `render`,
          value: function () {
            var e = this.props,
              t = (e.carouselStore, e.children),
              n = e.className,
              r =
                (e.currentSlide,
                e.dotNumbers,
                e.totalSlides,
                e.visibleSlides,
                e.disableActiveDots,
                e.showAsSelectedForCurrentSlideOnly,
                e.renderDots,
                W(e, _u)),
              i = q([hu.DotGroup, `carousel__dot-group`, n]);
            return P.createElement(
              `div`,
              H({ className: i }, r),
              this.renderDots(),
              t,
            );
          },
        },
      ]),
      t
    );
  })(P.Component);
Y(
  (V(vu, `propTypes`, {
    children: Z.children,
    className: X.string,
    currentSlide: X.number.isRequired,
    carouselStore: X.object.isRequired,
    totalSlides: X.number.isRequired,
    visibleSlides: X.number.isRequired,
    dotNumbers: X.bool,
    disableActiveDots: X.bool,
    showAsSelectedForCurrentSlideOnly: X.bool,
    renderDots: X.func,
  }),
  V(vu, `defaultProps`, {
    children: null,
    className: null,
    dotNumbers: !1,
    disableActiveDots: !0,
    showAsSelectedForCurrentSlideOnly: !1,
    renderDots: null,
  }),
  vu),
  function (e) {
    return {
      currentSlide: e.currentSlide,
      totalSlides: e.totalSlides,
      visibleSlides: e.visibleSlides,
    };
  },
);
var yu = { image: `image___xtQGH` },
  bu = [`src`, `alt`],
  xu = [
    `carouselStore`,
    `children`,
    `className`,
    `hasMasterSpinner`,
    `isBgImage`,
    `onError`,
    `onLoad`,
    `renderError`,
    `renderLoading`,
    `style`,
    `tag`,
  ],
  Su = (function (e) {
    function t(e) {
      var r;
      return (
        z(this, t),
        (r = n.call(this, e)),
        (r.state = { imageStatus: Al }),
        (r.handleImageLoad = r.handleImageLoad.bind(G(r))),
        (r.handleImageError = r.handleImageError.bind(G(r))),
        (r.image = null),
        r
      );
    }
    U(t, e);
    var n = K(t);
    return (
      B(
        t,
        [
          {
            key: `componentDidMount`,
            value: function () {
              (t.subscribeMasterSpinner(this.props), this.initImage());
            },
          },
          {
            key: `componentDidUpdate`,
            value: function (e) {
              e.src !== this.props.src &&
                (t.unsubscribeMasterSpinner(e),
                t.subscribeMasterSpinner(this.props),
                this.initImage());
            },
          },
          {
            key: `componentWillUnmount`,
            value: function () {
              (t.unsubscribeMasterSpinner(this.props),
                this.image.removeEventListener(`load`, this.handleImageLoad),
                this.image.removeEventListener(`error`, this.handleImageError),
                (this.image = null));
            },
          },
          {
            key: `initImage`,
            value: function () {
              if (
                (this.setState({ imageStatus: Al }),
                (this.image = document.createElement(`img`)),
                this.image.addEventListener(`load`, this.handleImageLoad, !1),
                this.image.addEventListener(`error`, this.handleImageError, !1),
                (this.image.src = this.props.src),
                this.image.readyState || this.image.complete)
              ) {
                var e = this.image.src;
                ((this.image.src = `data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==`),
                  (this.image.src = e));
              }
            },
          },
          {
            key: `handleImageLoad`,
            value: function (e) {
              (this.setState({ imageStatus: jl }),
                this.props.hasMasterSpinner &&
                  this.props.carouselStore.masterSpinnerSuccess(this.props.src),
                this.props.onLoad && this.props.onLoad(e));
            },
          },
          {
            key: `handleImageError`,
            value: function (e) {
              (this.setState({ imageStatus: Ml }),
                this.props.hasMasterSpinner &&
                  this.props.carouselStore.masterSpinnerError(this.props.src),
                this.props.onError && this.props.onError(e));
            },
          },
          {
            key: `tempTag`,
            value: function () {
              return this.props.tag === `img` ? `div` : this.props.tag;
            },
          },
          {
            key: `customRender`,
            value: function (e) {
              return typeof this.props[e] == `function`
                ? this.props[e]()
                : this.props.children;
            },
          },
          {
            key: `renderLoading`,
            value: function (e) {
              var t = this.tempTag(),
                n = q([
                  yu.image,
                  yu.imageLoading,
                  `carousel__image`,
                  this.props.isBgImage && `carousel__image--with-background`,
                  `carousel__image--loading`,
                  this.props.className,
                ]);
              return P.createElement(
                t,
                H({ className: n }, e),
                this.customRender(`renderLoading`),
              );
            },
          },
          {
            key: `renderError`,
            value: function (e) {
              var t = this.tempTag(),
                n = q([
                  yu.image,
                  yu.imageError,
                  `carousel__image`,
                  this.props.isBgImage && `carousel__image--with-background`,
                  `carousel__image--error`,
                  this.props.className,
                ]);
              return P.createElement(
                t,
                H({ className: n }, e),
                this.customRender(`renderError`),
              );
            },
          },
          {
            key: `renderSuccess`,
            value: function (e) {
              var t = this.props,
                n = t.style,
                r = t.tag,
                i = q([
                  yu.image,
                  `carousel__image`,
                  this.props.isBgImage && `carousel__image--with-background`,
                  `carousel__image--success`,
                  this.props.className,
                ]),
                a = H({}, n),
                o = e;
              if (r !== `img`) {
                var s = e.src;
                (e.alt,
                  (o = W(e, bu)),
                  (a = H({}, n, {
                    backgroundImage: `url("${s}")`,
                    backgroundSize: `cover`,
                  })));
              }
              return P.createElement(
                r,
                H({ className: i, style: a }, o),
                this.props.children,
              );
            },
          },
          {
            key: `render`,
            value: function () {
              var e = this.props,
                t =
                  (e.carouselStore,
                  e.children,
                  e.className,
                  e.hasMasterSpinner,
                  e.isBgImage,
                  e.onError,
                  e.onLoad,
                  e.renderError,
                  e.renderLoading,
                  e.style,
                  e.tag,
                  W(e, xu));
              switch (this.state.imageStatus) {
                case Al:
                  return this.renderLoading(t);
                case jl:
                  return this.renderSuccess(t);
                case Ml:
                  return this.renderError(t);
                default:
                  throw Error(`unknown value for this.state.imageStatus`);
              }
            },
          },
        ],
        [
          {
            key: `subscribeMasterSpinner`,
            value: function (e) {
              e.hasMasterSpinner &&
                e.carouselStore.subscribeMasterSpinner(e.src);
            },
          },
          {
            key: `unsubscribeMasterSpinner`,
            value: function (e) {
              e.hasMasterSpinner &&
                e.carouselStore.unsubscribeMasterSpinner(e.src);
            },
          },
        ],
      ),
      t
    );
  })(P.Component);
(V(Su, `propTypes`, {
  alt: X.string,
  carouselStore: X.object.isRequired,
  children: Z.children,
  className: X.string,
  hasMasterSpinner: X.bool.isRequired,
  isBgImage: Z.isBgImage,
  onError: X.func,
  onLoad: X.func,
  renderError: X.func,
  renderLoading: X.func,
  src: X.string.isRequired,
  style: X.object,
  tag: X.string,
}),
  V(Su, `defaultProps`, {
    alt: ``,
    children: null,
    className: null,
    isBgImage: !1,
    onError: null,
    onLoad: null,
    renderError: null,
    renderLoading: null,
    style: null,
    tag: `img`,
  }));
var Cu = Y(Su, function (e) {
    return { hasMasterSpinner: e.hasMasterSpinner, orientation: e.orientation };
  }),
  wu = { spinner: `spinner___27VUp`, spin: `spin___S3UuE` },
  Tu = [`className`],
  Eu = (function (e) {
    function t() {
      return (z(this, t), n.apply(this, arguments));
    }
    U(t, e);
    var n = K(t);
    return (
      B(t, [
        {
          key: `render`,
          value: function () {
            var e = this.props,
              t = e.className,
              n = W(e, Tu),
              r = q([wu.spinner, `carousel__spinner`, t]);
            return P.createElement(`div`, H({ className: r }, n));
          },
        },
      ]),
      t
    );
  })(P.PureComponent),
  Du =
    (V(Eu, `propTypes`, { className: X.string }),
    V(Eu, `defaultProps`, { className: null }),
    Eu),
  Ou = {
    container: `container___2O72F`,
    overlay: `overlay___IV4qY`,
    hover: `hover___MYy31`,
    zoom: `zoom___3kqYk`,
    loading: `loading___1pvNI`,
    imageLoadingSpinnerContainer: `imageLoadingSpinnerContainer___3UIPD`,
  },
  ku = [
    `alt`,
    `bgImageProps`,
    `bgImageTag`,
    `carouselStore`,
    `className`,
    `imageClassName`,
    `overlayClassName`,
    `isPinchZoomEnabled`,
    `spinner`,
    `src`,
    `srcZoomed`,
    `tag`,
  ],
  Au,
  ju = 2,
  Mu = 3;
Y(
  ((Au = (function (e) {
    function t(e) {
      var r;
      return (
        z(this, t),
        (r = n.call(this, e)),
        (r.state = {
          isImageLoading: !0,
          isImageLoadingError: !0,
          isHovering: !1,
          isZooming: !1,
          x: null,
          y: null,
          scale: 1,
        }),
        (r.tpCache = {}),
        (r.handleImageComplete = r.handleImageComplete.bind(G(r))),
        (r.handleImageLoadError = r.handleImageLoadError.bind(G(r))),
        (r.handleOnMouseMove = r.handleOnMouseMove.bind(G(r))),
        (r.handleOnMouseOut = r.handleOnMouseOut.bind(G(r))),
        (r.handleOnMouseOver = r.handleOnMouseOver.bind(G(r))),
        (r.handleOnTouchEnd = r.handleOnTouchEnd.bind(G(r))),
        (r.handleOnTouchMove = r.handleOnTouchMove.bind(G(r))),
        (r.handleOnTouchStart = r.handleOnTouchStart.bind(G(r))),
        r
      );
    }
    U(t, e);
    var n = K(t);
    return (
      B(
        t,
        [
          {
            key: `componentDidUpdate`,
            value: function (e, t) {
              (!1 === t.isZooming &&
                !0 === this.state.isZooming &&
                this.props.carouselStore.setStoreState({
                  isPageScrollLocked: !0,
                }),
                !0 === t.isZooming &&
                  !1 === this.state.isZooming &&
                  this.props.carouselStore.setStoreState({
                    isPageScrollLocked: !1,
                  }));
            },
          },
          {
            key: `handleImageComplete`,
            value: function (e) {
              (this.setState({ isImageLoading: !1 }),
                this.props && this.props.onLoad && this.props.onLoad(e));
            },
          },
          {
            key: `handleImageLoadError`,
            value: function (e) {
              (this.setState({ isImageLoadingError: !0, isImageLoading: !1 }),
                this.props && this.props.onError && this.props.onError(e));
            },
          },
          {
            key: `handleOnMouseOver`,
            value: function () {
              this.state.isZooming ||
                this.setState({ isHovering: !0, scale: ju });
            },
          },
          {
            key: `handleOnMouseOut`,
            value: function () {
              this.state.isZooming ||
                this.setState({ isHovering: !1, scale: 1 });
            },
          },
          {
            key: `handleOnMouseMove`,
            value: function (e) {
              if (!this.state.isZooming) {
                var t = J((e.nativeEvent.offsetX / e.target.offsetWidth) * 100),
                  n = J((e.nativeEvent.offsetY / e.target.offsetHeight) * 100);
                this.setState({ x: t, y: n });
              }
            },
          },
          {
            key: `handleOnTouchStart`,
            value: function (e) {
              var t = this;
              this.props.isPinchZoomEnabled &&
                ($c(e.targetTouches).forEach(function (e) {
                  t.tpCache[e.identifier] = {
                    clientX: e.clientX,
                    clientY: e.clientY,
                  };
                }),
                this.setState(function (e) {
                  return {
                    isZooming: e.isZooming || Object.keys(t.tpCache).length > 1,
                  };
                }));
            },
          },
          {
            key: `handleOnTouchMove`,
            value: function (e) {
              var n = this;
              if (this.state.isZooming) {
                e.persist();
                var r = $c(e.targetTouches)
                  .filter(function (e) {
                    return n.tpCache[e.identifier];
                  })
                  .slice(0, 2);
                if (r.length === 2) {
                  e.stopPropagation();
                  var i = e.target.getBoundingClientRect(),
                    a = r[0].identifier,
                    o = r[1].identifier,
                    s = {
                      x1: this.tpCache[a].clientX,
                      y1: this.tpCache[a].clientY,
                      x2: this.tpCache[o].clientX,
                      y2: this.tpCache[o].clientY,
                    };
                  s.distance = t.distanceBetweenTwoTouches(Kc({}, s));
                  var c = t.midpointBetweenTwoTouches(Kc({}, s));
                  ((s.cx = c.x), (s.cy = c.y));
                  var l = {
                    x1: r[0].clientX,
                    y1: r[0].clientY,
                    x2: r[1].clientX,
                    y2: r[1].clientY,
                  };
                  l.distance = t.distanceBetweenTwoTouches(Kc({}, l));
                  var u = t.midpointBetweenTwoTouches(Kc({}, l));
                  ((l.cx = u.x), (l.cy = u.y));
                  var d = J(
                      Nl({
                        min: 0,
                        max: 100,
                        x: ((l.cx - i.left) / i.width) * 100,
                      }),
                    ),
                    f = J(
                      Nl({
                        min: 0,
                        max: 100,
                        x: ((l.cy - i.top) / i.height) * 100,
                      }),
                    ),
                    p = function (e) {
                      return Nl({
                        min: 1,
                        max: Mu,
                        x: e.scale + (l.distance - s.distance) / 100,
                      });
                    };
                  this.setState(function (e) {
                    return { isZooming: p(e) !== 1, scale: p(e), x: d, y: f };
                  });
                }
              }
            },
          },
          {
            key: `handleOnTouchEnd`,
            value: function (e) {
              var t = this;
              this.props.isPinchZoomEnabled &&
                ($c(e.changedTouches).forEach(function (e) {
                  delete t.tpCache[e.identifier];
                }),
                Object.keys(this.tpCache).length === 0 &&
                  this.setState({ isZooming: !1 }));
            },
          },
          {
            key: `renderLoading`,
            value: function () {
              if (this.state.isImageLoading) {
                var e = this.props.spinner;
                return P.createElement(
                  `div`,
                  {
                    className: q([
                      Ou.imageLoadingSpinnerContainer,
                      `carousel__image-loading-spinner-container`,
                    ]),
                  },
                  e && e(),
                  !e && P.createElement(Du, null),
                );
              }
              return null;
            },
          },
          {
            key: `render`,
            value: function () {
              var e = this.props,
                t = e.alt,
                n = e.bgImageProps,
                r = e.bgImageTag,
                i = (e.carouselStore, e.className),
                a = e.imageClassName,
                o = e.overlayClassName,
                s = (e.isPinchZoomEnabled, e.spinner, e.src),
                c = e.srcZoomed,
                l = e.tag,
                u = W(e, ku),
                d = q([Ou.container, i]),
                f = q([Ou.image, `carousel__zoom-image`, a]),
                p = q([
                  Ou.overlay,
                  `carousel__zoom-image-overlay`,
                  this.state.isHovering && Ou.hover,
                  this.state.isZooming && Ou.zoom,
                  this.state.isHovering &&
                    `carousel__zoom-image-overlay--hovering`,
                  this.state.isZooming &&
                    `carousel__zoom-image-overlay--zooming`,
                  o,
                ]),
                m = {};
              return (
                (this.state.isHovering || this.state.isZooming) &&
                  ((m.transformOrigin = `${this.state.x} ${this.state.y}`),
                  (m.transform = `scale(${this.state.scale})`)),
                P.createElement(
                  l,
                  H({ className: d }, u),
                  P.createElement(
                    Cu,
                    H(
                      {
                        alt: t,
                        className: f,
                        tag: r,
                        src: s,
                        onLoad: this.handleImageComplete,
                        onError: this.handleImageLoadError,
                      },
                      n,
                    ),
                  ),
                  P.createElement(Cu, {
                    className: p,
                    tag: `div`,
                    src: c || s,
                    style: m,
                    isBgImage: !0,
                    onFocus: this.handleOnMouseOver,
                    onMouseOver: this.handleOnMouseOver,
                    onBlur: this.handleOnMouseOut,
                    onMouseOut: this.handleOnMouseOut,
                    onMouseMove: this.handleOnMouseMove,
                    onTouchStart: this.handleOnTouchStart,
                    onTouchEnd: this.handleOnTouchEnd,
                    onTouchMove: this.handleOnTouchMove,
                  }),
                  this.renderLoading(),
                )
              );
            },
          },
        ],
        [
          {
            key: `midpointBetweenTwoTouches`,
            value: function (e) {
              var t = e.x1,
                n = e.y1;
              return { x: (t + e.x2) / 2, y: (n + e.y2) / 2 };
            },
          },
          {
            key: `distanceBetweenTwoTouches`,
            value: function (e) {
              var t = e.x1,
                n = e.y1,
                r = e.x2,
                i = e.y2;
              return Math.sqrt((r - t) ** 2 + (i - n) ** 2);
            },
          },
        ],
      ),
      t
    );
  })(P.Component)),
  V(Au, `propTypes`, {
    alt: X.string,
    bgImageProps: X.object,
    bgImageTag: X.string,
    carouselStore: X.object.isRequired,
    className: X.string,
    imageClassName: X.string,
    overlayClassName: X.string,
    spinner: X.func,
    onLoad: X.func,
    onError: X.func,
    src: X.string.isRequired,
    srcZoomed: X.string,
    tag: X.string,
    isPinchZoomEnabled: X.bool,
  }),
  V(Au, `defaultProps`, {
    alt: void 0,
    bgImageProps: {},
    bgImageTag: `div`,
    className: null,
    imageClassName: null,
    overlayClassName: null,
    isPinchZoomEnabled: !0,
    spinner: null,
    onLoad: null,
    onError: null,
    srcZoomed: null,
    tag: `div`,
  }),
  Au),
  function () {
    return {};
  },
);
var Nu = {
    slide: `slide___3-Nqo`,
    slideHorizontal: `slideHorizontal___1NzNV`,
    slideInner: `slideInner___2mfX9`,
    focusRing: `focusRing___1airF`,
  },
  Pu = [
    `ariaLabel`,
    `carouselStore`,
    `children`,
    `className`,
    `classNameHidden`,
    `classNameVisible`,
    `currentSlide`,
    `index`,
    `innerClassName`,
    `innerTag`,
    `naturalSlideHeight`,
    `naturalSlideWidth`,
    `onBlur`,
    `onFocus`,
    `orientation`,
    `slideSize`,
    `style`,
    `tag`,
    `totalSlides`,
    `visibleSlides`,
    `isIntrinsicHeight`,
  ],
  Fu = (function (e) {
    function t(e) {
      var r;
      return (
        z(this, t),
        (r = n.call(this, e)),
        (r.handleOnFocus = r.handleOnFocus.bind(G(r))),
        (r.handleOnBlur = r.handleOnBlur.bind(G(r))),
        (r.state = { focused: !1 }),
        r
      );
    }
    U(t, e);
    var n = K(t);
    return (
      B(t, [
        {
          key: `isVisible`,
          value: function () {
            var e = this.props,
              t = e.currentSlide,
              n = e.index,
              r = e.visibleSlides;
            return n >= t && n < t + r;
          },
        },
        {
          key: `handleOnFocus`,
          value: function (e) {
            var t = this,
              n = this.props.onFocus;
            this.setState({ focused: !0 }, function () {
              n !== null && n.call(t, e);
            });
          },
        },
        {
          key: `handleOnBlur`,
          value: function (e) {
            var t = this,
              n = this.props.onBlur;
            this.setState({ focused: !1 }, function () {
              n !== null && n.call(t, e);
            });
          },
        },
        {
          key: `renderFocusRing`,
          value: function () {
            return this.state.focused
              ? P.createElement(`div`, {
                  className: [Nu.focusRing, `carousel__slide-focus-ring`].join(
                    ` `,
                  ),
                })
              : null;
          },
        },
        {
          key: `render`,
          value: function () {
            var e = this,
              t = this.props,
              n = t.ariaLabel,
              r = (t.carouselStore, t.children, t.className),
              i = t.classNameHidden,
              a = t.classNameVisible,
              o = (t.currentSlide, t.index, t.innerClassName),
              s = t.innerTag,
              c = t.naturalSlideHeight,
              l = t.naturalSlideWidth,
              u = (t.onBlur, t.onFocus, t.orientation),
              d = t.slideSize,
              f = t.style,
              p = t.tag,
              m = t.totalSlides,
              h = (t.visibleSlides, t.isIntrinsicHeight),
              g = W(t, Pu),
              _ = {};
            u === `horizontal`
              ? ((_.width = J(d)), (_.paddingBottom = J((100 * c) / (l * m))))
              : ((_.width = J(100)), (_.paddingBottom = J((100 * c) / l)));
            var v = {};
            h &&
              (u === `horizontal` ? (_.height = `unset`) : (_.width = `unset`),
              (_.paddingBottom = `unset`),
              (v.position = `unset`));
            var y = H({}, _, f),
              b = this.isVisible(),
              x = q([
                Nu.slide,
                u === `horizontal` && Nu.slideHorizontal,
                `carousel__slide`,
                this.state.focused && `carousel__slide--focused`,
                b && a,
                b && `carousel__slide--visible`,
                !b && i,
                !b && `carousel__slide--hidden`,
                r,
              ]),
              ee = q([Nu.slideInner, `carousel__inner-slide`, o]);
            return P.createElement(
              p,
              H(
                {
                  ref: function (t) {
                    e.tagRef = t;
                  },
                  "aria-selected": this.isVisible(),
                  "aria-label": n,
                  role: this.props.role,
                  onFocus: this.handleOnFocus,
                  onBlur: this.handleOnBlur,
                  className: x,
                  style: y,
                },
                g,
              ),
              P.createElement(
                s,
                {
                  ref: function (t) {
                    e.innerTagRef = t;
                  },
                  className: ee,
                  style: v,
                },
                this.props.children,
                this.renderFocusRing(),
              ),
            );
          },
        },
      ]),
      t
    );
  })(P.PureComponent),
  Iu = Y(
    (V(Fu, `propTypes`, {
      ariaLabel: X.string,
      carouselStore: X.object,
      children: Z.children,
      className: X.string,
      classNameHidden: X.string,
      classNameVisible: X.string,
      currentSlide: X.number.isRequired,
      index: X.number.isRequired,
      innerClassName: X.string,
      innerTag: X.string,
      naturalSlideHeight: X.number.isRequired,
      naturalSlideWidth: X.number.isRequired,
      onBlur: X.func,
      onFocus: X.func,
      orientation: Z.orientation.isRequired,
      slideSize: X.number.isRequired,
      role: X.string,
      style: X.object,
      tag: X.string,
      totalSlides: X.number.isRequired,
      visibleSlides: X.number.isRequired,
      isIntrinsicHeight: X.bool,
    }),
    V(Fu, `defaultProps`, {
      ariaLabel: `slide`,
      carouselStore: null,
      children: null,
      className: null,
      classNameHidden: null,
      classNameVisible: null,
      innerClassName: null,
      innerTag: `div`,
      onBlur: null,
      onFocus: null,
      role: `option`,
      style: {},
      tag: `div`,
      isIntrinsicHeight: !1,
    }),
    Fu),
    function (e) {
      return {
        currentSlide: e.currentSlide,
        naturalSlideHeight: e.naturalSlideHeight,
        naturalSlideWidth: e.naturalSlideWidth,
        orientation: e.orientation,
        slideSize: e.slideSize,
        totalSlides: e.totalSlides,
        visibleSlides: e.visibleSlides,
        isIntrinsicHeight: e.isIntrinsicHeight,
      };
    },
  ),
  Lu = (function () {
    function e() {
      z(this, e);
    }
    return (
      B(
        e,
        [
          {
            key: `parents`,
            value: function (e, t) {
              return e.parentNode === null
                ? t
                : this.parents(e.parentNode, t.concat([e]));
            },
          },
          {
            key: `scrollParent`,
            value: function (t) {
              for (
                var n = this.parents(t.parentNode, []), r = 0;
                r < n.length;
                r += 1
              )
                if (e.scroll(n[r])) return n[r];
              return document.scrollingElement || document.documentElement;
            },
          },
          {
            key: `getScrollParent`,
            value: function (t) {
              return e.isNodeValid(t) ? this.scrollParent(t) : null;
            },
          },
        ],
        [
          {
            key: `style`,
            value: function (e, t) {
              return getComputedStyle(e, null).getPropertyValue(t);
            },
          },
          {
            key: `overflow`,
            value: function (t) {
              return (
                e.style(t, `overflow`) +
                e.style(t, `overflow-y`) +
                e.style(t, `overflow-x`)
              );
            },
          },
          {
            key: `scroll`,
            value: function (t) {
              return /(auto|scroll)/.test(e.overflow(t));
            },
          },
          {
            key: `isNodeValid`,
            value: function (e) {
              return e instanceof HTMLElement || e instanceof SVGElement;
            },
          },
        ],
      ),
      e
    );
  })(),
  $ = {
    horizontalSlider: `horizontalSlider___281Ls`,
    touchDisabled: `touchDisabled___2qs4y`,
    horizontalSliderTray: `horizontalSliderTray___1L-0W`,
    verticalSlider: `verticalSlider___34ZFD`,
    verticalSliderTray: `verticalSliderTray___267D8`,
    verticalTray: `verticalTray___12Key`,
    verticalSlideTrayWrap: `verticalSlideTrayWrap___2nO7o`,
    sliderTray: `sliderTray___-vHFQ`,
    sliderAnimation: `sliderAnimation___300FY`,
    masterSpinnerContainer: `masterSpinnerContainer___1Z6hB`,
  },
  Ru =
    `ariaLabel.carouselStore.children.className.classNameAnimation.classNameTray.classNameTrayWrap.currentSlide.disableAnimation.disableKeyboard.dragEnabled.hasMasterSpinner.interval.isPageScrollLocked.isPlaying.lockOnWindowScroll.masterSpinnerFinished.moveThreshold.naturalSlideHeight.naturalSlideWidth.onMasterSpinner.orientation.playDirection.privateUnDisableAnimation.slideSize.slideTraySize.spinner.style.totalSlides.touchEnabled.trayProps.trayTag.visibleSlides.isIntrinsicHeight`.split(
      `.`,
    ),
  zu = [
    `dragStep`,
    `step`,
    `infinite`,
    `preventVerticalScrollOnTouch`,
    `preventingVerticalScroll`,
    `horizontalPixelThreshold`,
    `verticalPixelThreshold`,
  ],
  Bu = [
    `className`,
    `onClickCapture`,
    `onMouseDown`,
    `onTouchCancel`,
    `onTouchEnd`,
    `onTouchMove`,
    `onTouchStart`,
    `ref`,
    `style`,
  ],
  Vu = (function (e) {
    function t(e) {
      var r;
      return (
        z(this, t),
        (r = n.call(this, e)),
        (r.getSliderRef = r.getSliderRef.bind(G(r))),
        (r.handleDocumentScroll = r.handleDocumentScroll.bind(G(r))),
        (r.handleOnClickCapture = r.handleOnClickCapture.bind(G(r))),
        (r.handleOnKeyDown = r.handleOnKeyDown.bind(G(r))),
        (r.handleOnMouseDown = r.handleOnMouseDown.bind(G(r))),
        (r.handleOnMouseMove = r.handleOnMouseMove.bind(G(r))),
        (r.handleOnMouseUp = r.handleOnMouseUp.bind(G(r))),
        (r.handleOnTouchCancel = r.handleOnTouchCancel.bind(G(r))),
        (r.handleOnTouchEnd = r.handleOnTouchEnd.bind(G(r))),
        (r.handleOnTouchMove = r.handleOnTouchMove.bind(G(r))),
        (r.handleOnTouchStart = r.handleOnTouchStart.bind(G(r))),
        (r.playBackward = r.playBackward.bind(G(r))),
        (r.playForward = r.playForward.bind(G(r))),
        (r.callCallback = r.callCallback.bind(G(r))),
        (r.blockWindowScroll = r.blockWindowScroll.bind(G(r))),
        (r.state = {
          cancelNextClick: !1,
          deltaX: 0,
          deltaY: 0,
          isBeingMouseDragged: !1,
          isBeingTouchDragged: !1,
          preventingVerticalScroll: !1,
          startX: 0,
          startY: 0,
        }),
        (r.interval = null),
        (r.isDocumentScrolling = null),
        (r.moveTimer = null),
        (r.originalOverflow = null),
        (r.scrollParent = null),
        (r.scrollStopTimer = null),
        r
      );
    }
    U(t, e);
    var n = K(t);
    return (
      B(
        t,
        [
          {
            key: `componentDidMount`,
            value: function () {
              (this.props.lockOnWindowScroll &&
                window.addEventListener(
                  `scroll`,
                  this.handleDocumentScroll,
                  !1,
                ),
                (this.props.touchEnabled ||
                  this.props.preventVerticalScrollOnTouch) &&
                  window.addEventListener(
                    `touchmove`,
                    this.blockWindowScroll,
                    !1,
                  ),
                document.documentElement.addEventListener(
                  `mouseleave`,
                  this.handleOnMouseUp,
                  !1,
                ),
                document.documentElement.addEventListener(
                  `mousemove`,
                  this.handleOnMouseMove,
                  !1,
                ),
                document.documentElement.addEventListener(
                  `mouseup`,
                  this.handleOnMouseUp,
                  !1,
                ),
                this.props.isPlaying && this.play());
            },
          },
          {
            key: `componentDidUpdate`,
            value: function (e) {
              (!e.isPlaying && this.props.isPlaying && this.play(),
                e.isPlaying && !this.props.isPlaying && this.stop(),
                !e.isPageScrollLocked &&
                  this.props.isPageScrollLocked &&
                  this.lockScroll(),
                e.isPageScrollLocked &&
                  !this.props.isPageScrollLocked &&
                  this.unlockScroll(),
                !1 === e.privateUnDisableAnimation &&
                  !0 === this.props.privateUnDisableAnimation &&
                  this.props.carouselStore.setStoreState({
                    privateUnDisableAnimation: !1,
                    disableAnimation: !1,
                  }));
            },
          },
          {
            key: `componentWillUnmount`,
            value: function () {
              (document.documentElement.removeEventListener(
                `mouseleave`,
                this.handleOnMouseUp,
                !1,
              ),
                document.documentElement.removeEventListener(
                  `mousemove`,
                  this.handleOnMouseMove,
                  !1,
                ),
                document.documentElement.removeEventListener(
                  `mouseup`,
                  this.handleOnMouseUp,
                  !1,
                ),
                window.removeEventListener(
                  `scroll`,
                  this.handleDocumentScroll,
                  !1,
                ),
                window.removeEventListener(
                  `touchmove`,
                  this.blockWindowScroll,
                  !1,
                ),
                this.stop(),
                window.cancelAnimationFrame.call(window, this.moveTimer),
                window.clearTimeout(this.scrollStopTimer),
                (this.isDocumentScrolling = null),
                (this.moveTimer = null),
                (this.scrollStopTimer = null));
            },
          },
          {
            key: `getSliderRef`,
            value: function (e) {
              if (((this.sliderTrayElement = e), e && window)) {
                var t = e.closest(`.carousel`);
                t &&
                  (this.rtl =
                    window
                      .getComputedStyle(t, null)
                      .getPropertyValue(`direction`) === `rtl`);
              }
            },
          },
          {
            key: `fakeOnDragStart`,
            value: function (e) {
              var t = e.screenX,
                n = e.screenY,
                r = e.touchDrag,
                i = r !== void 0 && r,
                a = e.mouseDrag,
                o = a !== void 0 && a;
              (this.props.carouselStore.setStoreState({ isPlaying: !1 }),
                window.cancelAnimationFrame.call(window, this.moveTimer),
                this.props.orientation === `vertical` &&
                  this.props.carouselStore.setStoreState({
                    isPageScrollLocked: !0,
                  }),
                this.setState({
                  isBeingTouchDragged: i,
                  isBeingMouseDragged: o,
                  startX: t,
                  startY: n,
                }));
            },
          },
          {
            key: `fakeOnDragMove`,
            value: function (e, t) {
              var n = this;
              (window.cancelAnimationFrame.call(window, this.moveTimer),
                (this.moveTimer = window.requestAnimationFrame.call(
                  window,
                  function () {
                    n.setState(function (r) {
                      return {
                        deltaX: (e - r.startX) * (n.rtl ? -1 : 1),
                        deltaY: t - r.startY,
                        preventingVerticalScroll:
                          Math.abs(t - r.startY) <=
                            n.props.verticalPixelThreshold &&
                          Math.abs(e - r.startX) >=
                            n.props.horizontalPixelThreshold,
                      };
                    });
                  },
                )));
            },
          },
          {
            key: `fakeOnDragEnd`,
            value: function () {
              (window.cancelAnimationFrame.call(window, this.moveTimer),
                this.computeCurrentSlide(),
                this.props.orientation === `vertical` &&
                  this.props.carouselStore.setStoreState({
                    isPageScrollLocked: !1,
                  }),
                this.setState({
                  deltaX: 0,
                  deltaY: 0,
                  isBeingTouchDragged: !1,
                  isBeingMouseDragged: !1,
                }),
                (this.isDocumentScrolling =
                  !this.props.lockOnWindowScroll && null));
            },
          },
          {
            key: `callCallback`,
            value: function (e, t) {
              var n = this.props.trayProps;
              n && typeof n[e] == `function` && (t.persist(), n[e](t));
            },
          },
          {
            key: `handleOnMouseDown`,
            value: function (e) {
              if (!this.props.dragEnabled)
                return void this.callCallback(`onMouseDown`, e);
              (e.preventDefault(),
                this.fakeOnDragStart({
                  screenX: e.screenX,
                  screenY: e.screenY,
                  mouseDrag: !0,
                }),
                this.callCallback(`onMouseDown`, e));
            },
          },
          {
            key: `handleOnMouseMove`,
            value: function (e) {
              this.state.isBeingMouseDragged &&
                (this.setState({ cancelNextClick: !0 }),
                e.preventDefault(),
                this.fakeOnDragMove(e.screenX, e.screenY));
            },
          },
          {
            key: `handleOnMouseUp`,
            value: function (e) {
              this.state.isBeingMouseDragged &&
                (e.preventDefault(), this.fakeOnDragEnd());
            },
          },
          {
            key: `handleOnClickCapture`,
            value: function (e) {
              if (!this.state.cancelNextClick)
                return void this.callCallback(`onClickCapture`, e);
              (e.preventDefault(),
                this.setState({ cancelNextClick: !1 }),
                this.callCallback(`onClickCapture`, e));
            },
          },
          {
            key: `handleOnTouchStart`,
            value: function (e) {
              if (!this.props.touchEnabled)
                return void this.callCallback(`onTouchStart`, e);
              this.props.orientation === `vertical` && e.preventDefault();
              var t = e.targetTouches[0];
              (this.fakeOnDragStart({
                screenX: t.screenX,
                screenY: t.screenY,
                touchDrag: !0,
              }),
                this.callCallback(`onTouchStart`, e));
            },
          },
          {
            key: `handleDocumentScroll`,
            value: function () {
              var e = this;
              this.props.touchEnabled &&
                ((this.isDocumentScrolling = !0),
                window.clearTimeout(this.scrollStopTimer),
                (this.scrollStopTimer = window.setTimeout(function () {
                  e.isDocumentScrolling = !1;
                }, 66)));
            },
          },
          {
            key: `handleOnTouchMove`,
            value: function (e) {
              if (
                !this.props.touchEnabled ||
                (this.props.lockOnWindowScroll && this.isDocumentScrolling)
              )
                return void this.callCallback(`onTouchMove`, e);
              var t = e.targetTouches[0];
              t &&
                (this.fakeOnDragMove(t.screenX, t.screenY),
                this.callCallback(`onTouchMove`, e));
            },
          },
          {
            key: `forward`,
            value: function () {
              var e = this.props,
                t = e.currentSlide,
                n = e.step,
                r = e.totalSlides,
                i = e.visibleSlides;
              return Math.min(t + n, r - i);
            },
          },
          {
            key: `backward`,
            value: function () {
              var e = this.props,
                t = e.currentSlide,
                n = e.step;
              return Math.max(t - n, 0);
            },
          },
          {
            key: `handleOnKeyDown`,
            value: function (e) {
              var t = e.keyCode,
                n = this.props,
                r = n.carouselStore,
                i = n.currentSlide,
                a = n.disableKeyboard,
                o = n.totalSlides,
                s = n.visibleSlides,
                c = {};
              !0 === a ||
                o <= s ||
                (t === 37 &&
                  (e.preventDefault(),
                  this.focus(),
                  (c.currentSlide = Math.max(0, i - 1)),
                  (c.isPlaying = !1)),
                t === 39 &&
                  (e.preventDefault(),
                  this.focus(),
                  (c.currentSlide = Math.min(o - s, i + 1)),
                  (c.isPlaying = !1)),
                r.setStoreState(c));
            },
          },
          {
            key: `playForward`,
            value: function () {
              var e = this.props,
                t = e.carouselStore,
                n = e.currentSlide;
              t.setStoreState({
                currentSlide: this.forward() === n ? 0 : this.forward(),
              });
            },
          },
          {
            key: `playBackward`,
            value: function () {
              var e = this.props,
                t = e.carouselStore,
                n = e.currentSlide,
                r = e.totalSlides,
                i = e.visibleSlides;
              t.setStoreState({
                currentSlide: this.backward() === n ? r - i : this.backward(),
              });
            },
          },
          {
            key: `play`,
            value: function () {
              var e = this.props.playDirection;
              this.interval = setInterval(
                e === `forward` ? this.playForward : this.playBackward,
                this.props.interval,
              );
            },
          },
          {
            key: `stop`,
            value: function () {
              (window.clearInterval(this.interval), (this.interval = null));
            },
          },
          {
            key: `lockScroll`,
            value: function () {
              var e = new Lu();
              ((this.scrollParent = e.getScrollParent(this.sliderTrayElement)),
                this.scrollParent &&
                  ((this.originalOverflow =
                    this.originalOverflow || this.scrollParent.style.overflow),
                  (this.scrollParent.style.overflow = `hidden`)));
            },
          },
          {
            key: `unlockScroll`,
            value: function () {
              this.scrollParent &&=
                ((this.scrollParent.style.overflow = this.originalOverflow),
                (this.originalOverflow = null),
                null);
            },
          },
          {
            key: `blockWindowScroll`,
            value: function (e) {
              this.state.preventingVerticalScroll &&
                (e.preventDefault(), e.stopImmediatePropagation());
            },
          },
          {
            key: `computeCurrentSlide`,
            value: function () {
              var e = t.slideSizeInPx(
                  this.props.orientation,
                  this.sliderTrayElement.clientWidth,
                  this.sliderTrayElement.clientHeight,
                  this.props.totalSlides,
                ),
                n = t.slidesMoved(
                  this.props.moveThreshold,
                  this.props.orientation,
                  this.state.deltaX,
                  this.state.deltaY,
                  e,
                  this.props.dragStep,
                ),
                r =
                  this.props.totalSlides -
                  Math.min(this.props.totalSlides, this.props.visibleSlides),
                i = Nl({ min: 0, max: r, x: this.props.currentSlide + n });
              (this.props.infinite &&
                (this.props.currentSlide >= r && n > 0 && (i = 0),
                this.props.currentSlide === 0 && n < 0 && (i = r)),
                this.props.carouselStore.setStoreState({ currentSlide: i }));
            },
          },
          {
            key: `focus`,
            value: function () {
              this.sliderElement.focus();
            },
          },
          {
            key: `handleOnTouchEnd`,
            value: function (e) {
              (this.endTouchMove(), this.callCallback(`onTouchEnd`, e));
            },
          },
          {
            key: `handleOnTouchCancel`,
            value: function (e) {
              (this.endTouchMove(), this.callCallback(`onTouchCancel`, e));
            },
          },
          {
            key: `endTouchMove`,
            value: function () {
              this.props.touchEnabled && this.fakeOnDragEnd();
            },
          },
          {
            key: `renderMasterSpinner`,
            value: function () {
              var e = this.props,
                t = e.hasMasterSpinner,
                n = e.masterSpinnerFinished,
                r = e.spinner;
              return t && !n
                ? (typeof this.props.onMasterSpinner == `function` &&
                    this.props.onMasterSpinner(),
                  P.createElement(
                    `div`,
                    {
                      className: q([
                        $.masterSpinnerContainer,
                        `carousel__master-spinner-container`,
                      ]),
                    },
                    r && r(),
                    !r && P.createElement(Du, null),
                  ))
                : null;
            },
          },
          {
            key: `render`,
            value: function () {
              var e = this,
                t = this.props,
                n = t.ariaLabel,
                r = (t.carouselStore, t.children),
                i = t.className,
                a = t.classNameAnimation,
                o = t.classNameTray,
                s = t.classNameTrayWrap,
                c = t.currentSlide,
                l = t.disableAnimation,
                u =
                  (t.disableKeyboard,
                  t.dragEnabled,
                  t.hasMasterSpinner,
                  t.interval,
                  t.isPageScrollLocked,
                  t.isPlaying,
                  t.lockOnWindowScroll,
                  t.masterSpinnerFinished,
                  t.moveThreshold,
                  t.naturalSlideHeight),
                d = t.naturalSlideWidth,
                f = (t.onMasterSpinner, t.orientation),
                p = (t.playDirection, t.privateUnDisableAnimation, t.slideSize),
                m = t.slideTraySize,
                h = (t.spinner, t.style),
                g = (t.totalSlides, t.touchEnabled),
                _ = t.trayProps,
                v = t.trayTag,
                y = t.visibleSlides,
                b = t.isIntrinsicHeight,
                x = W(t, Ru),
                ee = H({}, h),
                S = {};
              f === `vertical` &&
                ((S.height = 0),
                (S.paddingBottom = J((100 * u * y) / d)),
                (S.width = J(100)));
              var C = {},
                te = J(p * c * -1);
              ((this.state.isBeingTouchDragged ||
                this.state.isBeingMouseDragged ||
                l) &&
                (C.transition = `none`),
                b && ((C.display = `flex`), (C.alignItems = `stretch`)),
                f === `vertical`
                  ? ((C.transform = `translateY(${te}) translateY(${this.state.deltaY}px)`),
                    (C.width = J(100)),
                    (C.flexDirection = `column`))
                  : ((C.width = J(m)),
                    (C.transform = `translateX(${te}) translateX(${this.state.deltaX}px)`),
                    (C.flexDirection = `row`)));
              var ne = q([
                  f === `vertical` ? $.verticalSlider : $.horizontalSlider,
                  !g && $.touchDisabled,
                  `carousel__slider`,
                  f === `vertical`
                    ? `carousel__slider--vertical`
                    : `carousel__slider--horizontal`,
                  i,
                ]),
                re = q([
                  $.sliderTrayWrap,
                  `carousel__slider-tray-wrapper`,
                  f === `vertical`
                    ? $.verticalSlideTrayWrap
                    : $.horizontalTrayWrap,
                  f === `vertical`
                    ? `carousel__slider-tray-wrap--vertical`
                    : `carousel__slider-tray-wrap--horizontal`,
                  s,
                ]),
                ie = q([
                  $.sliderTray,
                  a || $.sliderAnimation,
                  `carousel__slider-tray`,
                  f === `vertical` ? $.verticalTray : $.horizontalTray,
                  f === `vertical`
                    ? `carousel__slider-tray--vertical`
                    : `carousel__slider-tray--horizontal`,
                  o,
                ]),
                w =
                  (x.dragStep,
                  x.step,
                  x.infinite,
                  x.preventVerticalScrollOnTouch,
                  x.preventingVerticalScroll,
                  x.horizontalPixelThreshold,
                  x.verticalPixelThreshold,
                  W(x, zu)),
                ae =
                  (_.className,
                  _.onClickCapture,
                  _.onMouseDown,
                  _.onTouchCancel,
                  _.onTouchEnd,
                  _.onTouchMove,
                  _.onTouchStart,
                  _.ref,
                  _.style,
                  W(_, Bu));
              return P.createElement(
                `div`,
                H(
                  {
                    ref: function (t) {
                      e.sliderElement = t;
                    },
                    className: ne,
                    "aria-live": `polite`,
                    "aria-label": n,
                    role: this.props.role,
                    style: ee,
                    onKeyDown: this.handleOnKeyDown,
                  },
                  w,
                ),
                P.createElement(
                  `div`,
                  { className: re, style: S },
                  P.createElement(
                    v,
                    H(
                      {
                        ref: this.getSliderRef,
                        className: ie,
                        style: C,
                        onTouchStart: this.handleOnTouchStart,
                        onTouchMove: this.handleOnTouchMove,
                        onTouchEnd: this.handleOnTouchEnd,
                        onTouchCancel: this.handleOnTouchCancel,
                        onMouseDown: this.handleOnMouseDown,
                        onClickCapture: this.handleOnClickCapture,
                      },
                      ae,
                    ),
                    r,
                  ),
                  this.renderMasterSpinner(),
                ),
              );
            },
          },
        ],
        [
          {
            key: `slideSizeInPx`,
            value: function (e, t, n, r) {
              return (e === `horizontal` ? t : n) / r;
            },
          },
          {
            key: `slidesMoved`,
            value: function (e, t, n, r, i, a) {
              var o = t === `horizontal` ? n : r,
                s = Math.abs(Math.round(o / i)),
                c = Math.abs(o) >= i * e ? a : 0,
                l = Math.max(c, s);
              if (o < 0) return l;
              var u = -l;
              return u === 0 ? 0 : u;
            },
          },
        ],
      ),
      t
    );
  })(P.Component),
  Hu = Y(
    (V(Vu, `propTypes`, {
      ariaLabel: X.string,
      carouselStore: X.object.isRequired,
      children: X.node.isRequired,
      className: X.string,
      classNameAnimation: X.string,
      classNameTray: X.string,
      classNameTrayWrap: X.string,
      currentSlide: X.number.isRequired,
      disableAnimation: X.bool,
      disableKeyboard: X.bool,
      dragEnabled: X.bool.isRequired,
      dragStep: X.number,
      hasMasterSpinner: X.bool.isRequired,
      infinite: X.bool,
      interval: X.number.isRequired,
      isPageScrollLocked: X.bool.isRequired,
      isPlaying: X.bool.isRequired,
      lockOnWindowScroll: X.bool.isRequired,
      preventVerticalScrollOnTouch: X.bool,
      horizontalPixelThreshold: X.number,
      verticalPixelThreshold: X.number,
      masterSpinnerFinished: X.bool.isRequired,
      moveThreshold: X.number,
      naturalSlideHeight: X.number.isRequired,
      naturalSlideWidth: X.number.isRequired,
      onMasterSpinner: X.func,
      orientation: Z.orientation.isRequired,
      playDirection: Z.direction.isRequired,
      privateUnDisableAnimation: X.bool,
      role: X.string,
      slideSize: X.number.isRequired,
      slideTraySize: X.number.isRequired,
      spinner: X.func,
      step: X.number.isRequired,
      style: X.object,
      totalSlides: X.number.isRequired,
      touchEnabled: X.bool.isRequired,
      trayProps: X.shape({
        className: X.string,
        onClickCapture: X.func,
        onMouseDown: X.func,
        onTouchCancel: X.func,
        onTouchEnd: X.func,
        onTouchMove: X.func,
        onTouchStart: X.func,
        ref: X.shape({}),
        style: X.string,
      }),
      trayTag: X.string,
      visibleSlides: X.number,
      isIntrinsicHeight: X.bool,
    }),
    V(Vu, `defaultProps`, {
      ariaLabel: `slider`,
      className: null,
      classNameAnimation: null,
      classNameTray: null,
      classNameTrayWrap: null,
      disableAnimation: !1,
      disableKeyboard: !1,
      dragStep: 1,
      infinite: !1,
      preventVerticalScrollOnTouch: !0,
      horizontalPixelThreshold: 15,
      verticalPixelThreshold: 10,
      moveThreshold: 0.1,
      onMasterSpinner: null,
      privateUnDisableAnimation: !1,
      role: `listbox`,
      spinner: null,
      style: {},
      trayProps: {},
      trayTag: `div`,
      visibleSlides: 1,
      isIntrinsicHeight: !1,
    }),
    Vu),
    function (e) {
      return {
        currentSlide: e.currentSlide,
        disableAnimation: e.disableAnimation,
        privateUnDisableAnimation: e.privateUnDisableAnimation,
        disableKeyboard: e.disableKeyboard,
        dragEnabled: e.dragEnabled,
        hasMasterSpinner: e.hasMasterSpinner,
        infinite: e.infinite,
        interval: e.interval,
        isPageScrollLocked: e.isPageScrollLocked,
        isPlaying: e.isPlaying,
        lockOnWindowScroll: e.lockOnWindowScroll,
        preventingVerticalScroll: e.preventingVerticalScroll,
        masterSpinnerFinished: e.masterSpinnerFinished,
        naturalSlideHeight: e.naturalSlideHeight,
        naturalSlideWidth: e.naturalSlideWidth,
        orientation: e.orientation,
        playDirection: e.playDirection,
        slideSize: e.slideSize,
        slideTraySize: e.slideTraySize,
        step: e.step,
        dragStep: e.dragStep,
        totalSlides: e.totalSlides,
        touchEnabled: e.touchEnabled,
        visibleSlides: e.visibleSlides,
        isIntrinsicHeight: e.isIntrinsicHeight,
      };
    },
  ),
  Uu = `HRbFcf6y6hE-`,
  Wu = `-ZUk3xT7ZlY-`,
  Gu = `KLUTL0g4Wbo-`,
  Ku = `glnkf1Fqlvc-`,
  qu = `loez15u80yI-`,
  Ju = `_9ba2ib7ZRIQ-`,
  Yu = `bTrailerCarouselAutoAdvance`,
  Xu,
  Zu = new Set();
function Qu() {
  if (Xu === void 0) {
    let e = Lt(Yu);
    Xu = !e || e.toLowerCase() === `true`;
  }
  return Xu;
}
function $u(e) {
  (It(Yu, String(e), 3650), (Xu = e), Zu.forEach((e) => e()));
}
function ed(e) {
  return (Zu.add(e), () => Zu.delete(e));
}
function td() {
  return [P.useSyncExternalStore(ed, Qu, () => !0), $u];
}
function nd(e) {
  let [t, n] = td();
  return (0, N.jsx)(`div`, {
    className: j(qu, e.bPhoneOnly && `fvIP8xIxKbo-`),
    children: (0, N.jsx)(Sn, {
      className: j(Ju, Ku),
      controlled: !0,
      checked: t,
      label: O(`#SaleTrailerCarousel_AutoAdvanceEnabled`),
      onChange: n,
    }),
  });
}
var rd = 1e4;
function id(e) {
  let {
      className: t,
      currentItemKey: n,
      autoAdvanceMsec: r,
      fnAdvance: i,
      enabled: a,
      pauseReason: o,
      countdownToken: s = `#SaleTrailerCarousel_NextGameInSeconds`,
      progressTarget: c,
    } = e,
    [l] = td(),
    u = r === void 0 ? rd : r,
    [d, f] = P.useState(u),
    p = o !== void 0,
    m = ad(o);
  (er(
    () => {
      let e = d - 30;
      e <= 0 ? (i(), f(u)) : f(Math.max(e, 0));
    },
    30,
    [u],
    a && l && !p && u > 0 && d > 0,
  ),
    P.useEffect(() => {
      f(u);
    }, [n, u, l]));
  let h = `${100 - (d / u) * 100}%`,
    g = !a || !l ? `off` : p ? `paused` : `running`;
  return (
    P.useEffect(() => {
      let e = c?.current;
      e &&
        (e.style.setProperty(`--auto-advance-ratio`, h),
        (e.dataset.autoAdvance = g));
    }, [c, h, g]),
    (0, N.jsxs)(`div`, {
      className: t,
      children: [
        (0, N.jsxs)(`div`, {
          className: j(Uu, (!a || !l) && `X8q-iPdWKKw-`, p && `_3E-10Et-w2o-`),
          children: [
            (0, N.jsx)(`div`, {
              className: Wu,
              children: !p || !m ? $n(s, Math.ceil(d / 1e3)) : m,
            }),
            (0, N.jsx)(`div`, {
              className: Gu,
              style: { "--auto-advance-ratio": h },
            }),
          ],
        }),
        (0, N.jsx)(nd, {}),
      ],
    })
  );
}
function ad(e) {
  switch (e) {
    case 4:
      return O(`#SaleTrailerCarousel_AutoAdvanceVideoPaused`);
    case 3:
    case 5:
      return O(`#SaleTrailerCarousel_AutoAdvanceHover`);
  }
}
function od() {
  let [e, t] = P.useState(!1),
    [n, r] = P.useState(!1);
  P.useEffect(() => {
    let e = () => t(document.hidden);
    return (
      document.addEventListener(`visibilitychange`, e),
      () => document.removeEventListener(`visibilitychange`, e)
    );
  }, []);
  let i = P.useCallback((e) => r(!e.isIntersecting), []);
  return {
    bTabHidden: e,
    bOffscreen: n,
    refIntersection: At(i, { threshold: 0.5 }),
  };
}
var sd = `_--jO3lLROzo-`,
  cd = `DyOrE-LFQDQ-`,
  ld = `_538FwVlPb0E-`,
  ud = `bYSGIkS6GvM-`,
  dd = `eROFrrQM5Ew-`,
  fd = `bKYQmUBfOtY-`,
  pd = `Udbg33O1Kjs-`,
  md = `ux4DPxJOkL8-`,
  hd = `-LFP33ltPBY-`,
  gd = `_4uWRflget-8-`,
  _d = `IxjyotVSZiA-`,
  vd = `cD9zjaueru0-`,
  yd = `_6KPsWUgnjok-`,
  bd = `RiCuzM-PsMk-`,
  xd = `_8kxQAkw3gko-`,
  Sd = `CKl3kyOE6XE-`,
  Cd = `_4CFowarbZF0-`,
  wd = `I5j74q712SQ-`,
  Td = `FStnZRH332A-`,
  Ed = `eqYBsdUkt5U-`,
  Dd = 9;
function Od(e, t) {
  let n = P.useRef(0);
  if (e <= Dd)
    return {
      rgPills: Array.from({ length: e }, (e, t) => ({ nPage: t })),
      strClassName: wd,
      bWindowed: !1,
      nPages: e,
      nSelectedPage: t,
    };
  let r = n.current;
  return (
    t < r ? (r = t) : t >= r + Dd && (r = t - Dd + 1),
    (r = Math.min(Math.max(r, 0), e - Dd)),
    (n.current = r),
    {
      rgPills: Array.from({ length: Dd }, (e, t) => ({ nPage: r + t })),
      strClassName: wd,
      bWindowed: !0,
      nPages: e,
      nSelectedPage: t,
    }
  );
}
function kd(e) {
  let { pillWindow: t, children: n } = e;
  return (0, N.jsxs)(`div`, {
    className: Cd,
    children: [
      (0, N.jsx)(`div`, { className: t.strClassName, children: n }),
      t.bWindowed &&
        (0, N.jsx)(`span`, {
          className: `xAhUZDLR-Fs-`,
          children: O(
            `#Sale_Carousel_PageOfPages`,
            ft(t.nSelectedPage + 1),
            ft(t.nPages),
          ),
        }),
    ],
  });
}
function Ad() {
  return Td;
}
function jd(e) {
  let { bSelected: t, bCountdown: n } = e,
    r = t && n;
  return (0, N.jsx)(`span`, {
    className: j(Ed, t && `bY2thn3lfUw-`, r && `D6a-33r-4xk-`),
    children: r && (0, N.jsx)(`span`, { className: `NItUkZKCFW8-` }),
  });
}
function Md(e) {
  let { count: t, selectedIndex: n, fnNavigate: r, bCountdown: i } = e,
    a = Od(t, n);
  return (0, N.jsx)(dn, {
    "flow-children": `row`,
    className: j(Sd, xd),
    children: (0, N.jsx)(kd, {
      pillWindow: a,
      children: a.rgPills.map((e) =>
        (0, N.jsx)(
          `div`,
          {
            className: Ad(),
            onClick: r ? () => r(e.nPage) : void 0,
            children: (0, N.jsx)(jd, {
              bSelected: e.nPage === n,
              bCountdown: i,
            }),
          },
          e.nPage,
        ),
      ),
    }),
  });
}
var Nd = `_1MsO62M-piw-`,
  Pd = `QZKBcFqGSTo-`,
  Fd = 0.6;
function Id(e, t, n) {
  let r = P.useRef(t);
  r.current = t;
  let i = !!t;
  P.useEffect(() => {
    if (!i || !e || typeof IntersectionObserver > `u`) return;
    let t = Array.from(e.children);
    if (!t.length) return;
    let n = Math.round(e.scrollLeft / e.clientWidth),
      a = new IntersectionObserver(
        (e) => {
          for (let i of e) {
            if (!i.isIntersecting || i.intersectionRatio < Fd) continue;
            let e = t.indexOf(i.target);
            e < 0 || e === n || ((n = e), r.current?.(e));
          }
        },
        { root: e, threshold: Fd },
      );
    for (let e of t) a.observe(e);
    return () => a.disconnect();
  }, [e, i, n]);
}
function Ld(e, t, n, r) {
  let i = e.getBoundingClientRect(),
    a = t.getBoundingClientRect();
  return n ? i.right - r - a.right : a.left - (i.left + r);
}
function Rd(e) {
  return Array.from(e.children).filter((e) => e.getClientRects().length > 0);
}
var zd = 10;
function Bd(e, t, n) {
  let [r, i] = P.useState(0),
    [a, o] = P.useState(t);
  return (
    P.useEffect(() => {
      if (!n || !e) return;
      let t = 0,
        r = () => {
          t = 0;
          let n = Rd(e);
          o(n.length);
          let r = e.scrollWidth - e.clientWidth,
            a = r > 0 && Math.abs(e.scrollLeft) >= r - 2,
            s = getComputedStyle(e),
            c = s.direction === `rtl`,
            l = parseFloat(s.scrollPaddingInlineStart) || 0;
          if (
            (e.toggleAttribute(
              `data-more-after`,
              Math.abs(e.scrollLeft) < r - 2,
            ),
            e.toggleAttribute(
              `data-more-before`,
              a &&
                n.some((t) => {
                  let n = Ld(e, t, c, l);
                  return n < -2 && n + t.getBoundingClientRect().width > 2;
                }),
            ),
            a)
          ) {
            i(n.length - 1);
            return;
          }
          let u = 0;
          (n.forEach((t, n) => {
            Ld(e, t, c, l) <= zd && (u = n);
          }),
            i(u));
        },
        a = () => {
          t ||= requestAnimationFrame(r);
        };
      e.addEventListener(`scroll`, a, { passive: !0 });
      let s = new ResizeObserver(a);
      s.observe(e);
      for (let t of Array.from(e.children)) s.observe(t);
      return (
        r(),
        () => {
          (e.removeEventListener(`scroll`, a),
            s.disconnect(),
            t && cancelAnimationFrame(t));
        }
      );
    }, [e, t, n]),
    [
      r,
      P.useCallback(
        (t) => {
          let n = e ? Rd(e)[t] : void 0;
          if (!e || !n) return;
          let r = getComputedStyle(e),
            i = r.direction === `rtl`,
            a = Ld(e, n, i, parseFloat(r.scrollPaddingInlineStart) || 0);
          e.scrollBy({ left: i ? -a : a, behavior: `smooth` });
        },
        [e],
      ),
      a,
    ]
  );
}
function Vd(e) {
  let { nSlideIndex: t, nStartingSlideIndex: n, ref: r, children: i } = e;
  return n === void 0
    ? i
    : (0, N.jsx)(`div`, { ref: t === n ? r : void 0, children: i });
}
function Hd(e) {
  let {
      padded: t,
      gap: n,
      children: r,
      bLazyRenderChildren: i,
      lazyRenderPlaceholderWidth: a,
      lazyRenderPlaceholderHeight: o,
      startingSlide: s,
      onSlide: c,
    } = e,
    l = P.useRef(null),
    u = P.useRef(null),
    d = hn(),
    f = P.Children.count(r),
    [p, m] = P.useState(null),
    h = P.useCallback((e) => {
      ((l.current = e), m(e));
    }, []);
  Id(p, c, f);
  let g = P.useContext(w) && !d && f > 1,
    [_, v, y] = Bd(p, f, g);
  P.useLayoutEffect(() => {
    l.current &&
      u.current &&
      (l.current.scrollLeft +=
        u.current.getBoundingClientRect().left -
        l.current.getBoundingClientRect().left);
  }, [s]);
  let b = P.Children.map(r, (e, t) =>
      i
        ? (0, N.jsx)(ae, {
            rootMargin: `0px 50% 0px 50%`,
            horizontal: !0,
            placeholderWidth: a ?? 1,
            placeholderHeight: 1,
            holdGamepadFocus: d,
            children: (0, N.jsx)(Vd, {
              nSlideIndex: t,
              nStartingSlideIndex: s,
              ref: u,
              children: e,
            }),
          })
        : (0, N.jsx)(Vd, {
            nSlideIndex: t,
            nStartingSlideIndex: s,
            ref: u,
            children: e,
          }),
    ),
    x = (0, N.jsx)(dn, {
      "flow-children": `row`,
      style: { gap: n ? n + `px` : void 0 },
      className: j(
        { SaleSectionCarouselPadding: t },
        `ScrollSnapCarousel`,
        `SaleSectionCarousel`,
        Nd,
        g && `DE3YQ2XTqZE-`,
        e.className,
      ),
      ref: h,
      children: b,
    }),
    ee = g
      ? (0, N.jsxs)(`div`, {
          className: j(Pd, `PillScrollRowCtn`),
          children: [
            x,
            (0, N.jsx)(Md, { count: y, selectedIndex: _, fnNavigate: v }),
          ],
        })
      : x;
  return i
    ? (0, N.jsx)(ae, {
        rootMargin: `50% 0px 50% 0px`,
        horizontal: !1,
        placeholderWidth: 1,
        placeholderHeight: o ?? 1,
        children: ee,
      })
    : ee;
}
var Ud = e(r());
function Wd(e, t) {
  let {
      currentSlide: n,
      step: r,
      totalSlides: i,
      visibleSlides: a,
      infinite: o,
    } = e,
    s = i - a,
    c;
  return (
    (c =
      t === `next`
        ? o && n === s
          ? 0
          : Math.min(n + r, s)
        : o && n === 0
          ? s
          : Math.max(n - r, 0)),
    c === n ? void 0 : c
  );
}
function Gd(e) {
  let {
      eDirection: t,
      onNavIntent: n,
      className: r,
      style: i,
      children: a,
    } = e,
    o = P.useContext(Ul),
    s = P.useRef(n);
  s.current = n;
  let c = P.useRef(!1),
    l = P.useRef(!1),
    u = P.useCallback(() => {
      let e = Wd(o.state, t);
      e !== void 0 && s.current?.(e, t);
    }, [o, t]),
    d = !!n;
  P.useEffect(() => {
    if (!d) return;
    let e = o.state.currentSlide,
      t = () => {
        let t = o.state.currentSlide;
        t !== e && ((e = t), (c.current || l.current) && u());
      };
    return (o.subscribe(t), () => o.unsubscribe(t));
  }, [d, o, u]);
  let f = t === `next` ? su : Zl;
  return n
    ? (0, N.jsx)(f, {
        className: r,
        style: i,
        "aria-label": e[`aria-label`],
        onMouseEnter: () => {
          ((c.current = !0), u());
        },
        onMouseLeave: () => {
          c.current = !1;
        },
        onFocus: () => {
          ((l.current = !0), u());
        },
        onBlur: () => {
          l.current = !1;
        },
        children: a,
      })
    : (0, N.jsx)(f, {
        className: r,
        style: i,
        "aria-label": e[`aria-label`],
        children: a,
      });
}
var Kd = Y(
  class extends P.Component {
    render() {
      let {
          showArrows: e,
          arrowFill: t,
          arrowStyle: n,
          onNavIntent: r,
        } = this.props,
        i = this.props.visibleSlides,
        a = this.props.totalSlides,
        o = this.props.currentSlide;
      if (i >= a) return null;
      let s = (100 * o) / a,
        c = 100 * (1 - Math.min(o + i, a) / a),
        l = s + (50 * i) / a,
        u = 100 - l;
      return (0, N.jsxs)(`div`, {
        className: pd,
        children: [
          e &&
            (0, N.jsx)(Gd, {
              eDirection: `previous`,
              onNavIntent: r,
              className: j(`iqx2UWGqqKU-`, `oKffwUnx6co-`, `_--jO3lLROzo-`),
              children: (0, N.jsx)(jf, {
                arrowFill: t,
                arrowStyle: n,
                direction: `left`,
              }),
            }),
          (0, N.jsxs)(`div`, {
            className: gd,
            children: [
              (0, N.jsx)(`div`, { className: _d }),
              (0, N.jsx)(`div`, {
                className: vd,
                style: { insetInlineStart: s + `%`, insetInlineEnd: c + `%` },
              }),
              (0, N.jsx)(`div`, {
                className: md,
                style: { insetInlineStart: `0%`, width: l + `%` },
                children: (0, N.jsx)(Gd, {
                  eDirection: `previous`,
                  onNavIntent: r,
                  className: j(sd, hd),
                  style: { color: `red` },
                  children: (0, N.jsx)(`div`, {}),
                }),
              }),
              (0, N.jsx)(`div`, {
                className: md,
                style: { insetInlineEnd: `0%`, width: u + `%` },
                children: (0, N.jsx)(Gd, {
                  eDirection: `next`,
                  onNavIntent: r,
                  className: j(sd, hd),
                  children: (0, N.jsx)(`div`, {}),
                }),
              }),
            ],
          }),
          e &&
            (0, N.jsx)(Gd, {
              eDirection: `next`,
              onNavIntent: r,
              className: j(`iqx2UWGqqKU-`, `O2Vg9rmPwSE-`, `_--jO3lLROzo-`),
              children: (0, N.jsx)(jf, {
                arrowFill: t,
                arrowStyle: n,
                direction: `right`,
              }),
            }),
        ],
      });
    }
  },
  (e) => ({
    currentSlide: e.currentSlide,
    totalSlides: e.totalSlides,
    visibleSlides: e.visibleSlides,
  }),
);
function qd(e) {
  let { bForceSimpleCarousel: t, screenIsWide: n, children: r } = e,
    i = hn();
  return (n || i) && !t
    ? (0, N.jsx)(Jd, { ...e, children: r })
    : (0, N.jsx)(Hd, { ...e, children: r });
}
function Jd(e) {
  let t = hn(),
    n = P.useContext(w),
    [r, i] = P.useState(!1),
    { bTabHidden: a, bOffscreen: o, refIntersection: s } = od(),
    c = () => P.Children.count(e.children),
    l = () => Math.min(c(), e.visibleElements),
    u = () =>
      P.Children.map(e.children, (n, r) => {
        let i =
          e.bLazyRenderChildren && !t
            ? (0, N.jsx)(ae, {
                rootMargin: `0px 100% 0px 100%`,
                horizontal: !0,
                placeholderWidth: e.lazyRenderPlaceholderWidth ?? 1,
                placeholderHeight: e.lazyRenderPlaceholderHeight ?? 1,
                children: n,
              })
            : n;
        return (0, N.jsx)(
          Iu,
          {
            className: yd,
            index: r,
            role: `listitem`,
            "aria-label": void 0,
            children: i,
          },
          `slide_` + r,
        );
      }),
    d = c(),
    f = l();
  if (!d || !f) return null;
  let p = f < d,
    m = e.hideArrows || !p,
    h = !p || e.hidePips,
    g = !!e.bAutoAdvance && p && !t,
    _;
  r && !Ut() ? (_ = 5) : a ? (_ = 1) : o && (_ = 2);
  let v = 4 / 3,
    y = !0;
  e.slideAspectRatio && ((v = e.slideAspectRatio), (y = !1));
  let b = `items_in_row_${e.visibleElements}`;
  return (0, N.jsx)(dn, {
    "flow-children": `row`,
    className: j(cd, e.className, b),
    navKey: e.navKey,
    ref: s,
    onMouseEnter: () => i(!0),
    onMouseLeave: () => i(!1),
    children: (0, N.jsxs)(Yl, {
      visibleSlides: e.visibleElements,
      totalSlides: c(),
      naturalSlideWidth: 100 * v,
      naturalSlideHeight: 100,
      step: e.visibleElements,
      infinite: !e.disableEdgeWrap,
      isIntrinsicHeight: y,
      dragEnabled: !1,
      touchEnabled: !1,
      lockOnWindowScroll: !0,
      orientation: `horizontal`,
      disableKeyboard: !0,
      currentSlide: e.startingSlide,
      children: [
        (0, N.jsx)(Qd, {
          bHideArrows: m,
          onSlide: e.onSlide,
          onNavIntent: e.onNavIntent,
          arrowFill: e.arrowFill,
          arrowStyle: e.arrowStyle,
          children: u(),
        }),
        !h &&
          (e.useTestScrollbar && !n
            ? (0, N.jsx)(Kd, {
                showArrows: m,
                onNavIntent: e.onNavIntent,
                carouselStore: null,
              })
            : (0, N.jsx)(`div`, {
                className: (0, Ud.default)({
                  "I8j65FBXdOY-": !0,
                  "_8kxQAkw3gko-": n,
                  "uhUggqIYXBc-": e.className?.includes(`template-carousel`),
                }),
                children: (0, N.jsx)(Yd, {
                  ...e,
                  nPageSize: f,
                  children: e.children,
                }),
              })),
        g && (0, N.jsx)(Zd, { pauseReason: _ }),
      ],
    }),
  });
}
function Yd(e) {
  let { nPageSize: t } = e,
    n = P.useContext(Ul),
    r = P.useContext(w),
    [i, a] = P.useState(n.state.currentSlide);
  P.useEffect(
    () =>
      n.subscribe(() => {
        a(n.state.currentSlide);
      }),
    [n],
  );
  let o = Math.ceil(i / t),
    s = Od(Math.ceil(P.Children.count(e.children) / t), o);
  return r
    ? (0, N.jsx)(kd, {
        pillWindow: s,
        children: s.rgPills.map((e) =>
          (0, N.jsx)(
            mu,
            {
              slide: e.nPage * t,
              className: Ad(),
              children: (0, N.jsx)(jd, { bSelected: e.nPage === o }),
            },
            e.nPage,
          ),
        ),
      })
    : (0, N.jsx)(N.Fragment, {
        children: P.Children.map(e.children, (n, r) => {
          if (r % t !== 0) return null;
          let i = o * t === r;
          return (0, N.jsx)(
            mu,
            {
              slide: r,
              className: fd,
              children: (0, N.jsx)(Mf, { ...e, bIsActive: i }),
            },
            r,
          );
        }),
      });
}
function Xd(e) {
  e.current &&= (window.clearTimeout(e.current), null);
}
function Zd(e) {
  let { pauseReason: t } = e,
    n = P.useContext(Ul),
    [r, i] = P.useState(n.state.currentSlide),
    [a, o] = P.useState(!0),
    s = P.useRef(null),
    c = P.useRef(n.state.currentSlide);
  P.useEffect(() => {
    let e = () => {
      let e = n.state.currentSlide;
      e !== c.current &&
        ((c.current = e),
        i(e),
        s.current === e ? (s.current = null) : s.current === null && o(!1));
    };
    return (n.subscribe(e), () => n.unsubscribe(e));
  }, [n]);
  let l = P.useCallback(() => {
    let { currentSlide: e, visibleSlides: t, totalSlides: r } = n.state,
      i = 0;
    (e + t < r && (i = Math.min(e + t, r - t)),
      i !== e && ((s.current = i), n.setStoreState({ currentSlide: i })));
  }, [n]);
  return (0, N.jsx)(id, {
    className: dd,
    enabled: a,
    currentItemKey: r,
    autoAdvanceMsec: rd,
    fnAdvance: l,
    pauseReason: t,
    countdownToken: `#Carousel_AutoAdvanceNextInSeconds`,
  });
}
function Qd(e) {
  let {
      bHideArrows: t,
      children: n,
      onSlide: r,
      onNavIntent: i,
      arrowFill: a,
      arrowStyle: o,
    } = e,
    s = P.useContext(Ul),
    c = P.useRef(s.state.currentSlide),
    [l, u] = P.useState(null),
    d = P.useRef(null);
  P.useEffect(() => {
    let e = () => {
      let e = c.current,
        t = s.state.currentSlide;
      (r && r(t),
        u(t > e ? `Right` : t < e ? `Left` : null),
        Xd(d),
        (d.current = window.setTimeout(() => {
          d.current && (u(null), Xd(d));
        }, 1e3)),
        (c.current = t));
    };
    return (
      s.subscribe(e),
      () => {
        (s.unsubscribe(e), Xd(d));
      }
    );
  }, [s]);
  let f = !!l && `CarouselSliding` + l;
  return (0, N.jsxs)(`div`, {
    className: j(ld, `SliderBody`, f),
    children: [
      !t &&
        (0, N.jsx)(Gd, {
          eDirection: `previous`,
          onNavIntent: i,
          className: j(
            `_6KbJ1ZwTIeY-`,
            `oKffwUnx6co-`,
            `_--jO3lLROzo-`,
            `CarouselBtnLeft`,
          ),
          "aria-label": O(`#Carousel_Prev`),
          children: (0, N.jsx)(jf, {
            arrowFill: a,
            arrowStyle: o,
            direction: `left`,
          }),
        }),
      (0, N.jsx)(Hu, {
        className: xt.GetScrollableClassname(),
        classNameTray: ud,
        classNameAnimation: bd,
        role: `list`,
        children: (0, N.jsx)(qt, { children: n }),
      }),
      !t &&
        (0, N.jsx)(Gd, {
          eDirection: `next`,
          onNavIntent: i,
          className: j(
            `_6KbJ1ZwTIeY-`,
            `O2Vg9rmPwSE-`,
            `_--jO3lLROzo-`,
            `CarouselBtnRight`,
          ),
          "aria-label": O(`#Carousel_Next`),
          children: (0, N.jsx)(jf, {
            arrowFill: a,
            arrowStyle: o,
            direction: `right`,
          }),
        }),
    ],
  });
}
function $d(e) {
  let t = hn(),
    n = ge(940),
    r = String(T(e.args, `autoadvance`)).toLowerCase() === `true`,
    i = P.useContext(w);
  return (0, N.jsx)(w.Provider, {
    value: i || !n,
    children: (0, N.jsx)(qd, {
      hideArrows: !n,
      hidePips: t,
      visibleElements: 1,
      useTestScrollbar: !1,
      bLazyRenderChildren: !0,
      screenIsWide: n,
      bAutoAdvance: r,
      className: ne,
      children: e.children,
    }),
  });
}
var ef = `FQV2hlT8BYs-`;
function tf(e) {
  let { strURL: t, children: n } = e;
  return (typeof t == `string` ? !Bn(t) : t.some((e) => !Bn(e)))
    ? (0, N.jsx)(nf, { children: n })
    : (0, N.jsx)(N.Fragment, { children: n });
}
function nf(e) {
  let { children: t } = e;
  return Me()
    ? (0, N.jsx)(N.Fragment, { children: t })
    : (0, N.jsx)(`div`, {
        className: ef,
        children: Ct(
          `#Image_Externally_Hosted_Hidden`,
          (0, N.jsx)(`a`, {
            href: M.STORE_BASE_URL + `account/cookiepreferences`,
          }),
        ),
      });
}
var rf = null;
function af() {
  return (
    (rf ??= new Map([
      [`url`, { Constructor: sa, autocloses: !1 }],
      [`dynamiclink`, { Constructor: ca, autocloses: !1 }],
      [
        `h1`,
        { Constructor: nt(Ae, g), autocloses: !1, skipFollowingNewline: !0 },
      ],
      [
        `h2`,
        { Constructor: nt(tt, C), autocloses: !1, skipFollowingNewline: !0 },
      ],
      [
        `h3`,
        { Constructor: nt(Be, pe), autocloses: !1, skipFollowingNewline: !0 },
      ],
      [`quote`, { Constructor: nt(Ye, v), autocloses: !1 }],
      [`list`, { Constructor: je, autocloses: !1, skipInternalNewline: !0 }],
      [`olist`, { Constructor: Xe, autocloses: !1, skipInternalNewline: !0 }],
      [`*`, { Constructor: Re, autocloses: !0, skipInternalNewline: !0 }],
      [`p`, { Constructor: ke, autocloses: !1, skipFollowingNewline: !0 }],
      [`img`, { Constructor: of, autocloses: !1 }],
      [`previewyoutube`, { Constructor: Ie, autocloses: !1 }],
      [`looping_media`, { Constructor: Je, autocloses: !1 }],
      [`video`, { Constructor: Qe, autocloses: !1 }],
      [`youtubeorvideo`, { Constructor: Le, autocloses: !1 }],
      [`trailer`, { Constructor: cf, autocloses: !1 }],
      [
        `speaker`,
        {
          Constructor: lf,
          autocloses: !1,
          skipInternalNewline: !0,
          allowWrapTextForCopying: !0,
        },
      ],
      [`docimg`, { Constructor: sf, autocloses: !1 }],
      [`carousel`, { Constructor: $d, autocloses: !1 }],
    ])),
    rf
  );
}
function of(e) {
  let { showErrorInfo: t, event: n } = e.context,
    r = T(e.args, `src`) || e.children?.toString();
  ((r ||= T(e.args)), (r = dt(r ?? ``) || void 0));
  let i = T(e.args, `style`) === `inline`,
    a = fe(r, e.language, n?.rtime32_last_modified);
  if (a == null) return null;
  if (typeof a == `string`) {
    r = a;
    let e;
    return (
      (e = !Bn(r)),
      n?.BHasTag(`auto_rssfeed`) && (e = !1),
      t
        ? (0, N.jsx)(ue, {
            className: j({ [ut]: i }),
            src: r,
            crossOrigin: e ? `anonymous` : void 0,
          })
        : ((r = Rt(r)),
          (0, N.jsx)(tf, {
            strURL: r,
            children: (0, N.jsx)(me, {
              className: j({ [ut]: i }),
              src: r,
              crossOrigin: e ? `anonymous` : void 0,
            }),
          }))
    );
  }
  return (0, N.jsx)(tf, {
    strURL: a,
    children: (0, N.jsx)(Ke, { rgSources: a }),
  });
}
function sf(e) {
  let t = T(e.args);
  if (t == null || t == null || t.length == 0) return ``;
  let n = e.children?.toString(),
    r = [];
  return (
    r.push(
      `${M.MEDIA_CDN_COMMUNITY_URL}images/steamworks_docs/${M.LANGUAGE}/${t}`,
    ),
    M.LANGUAGE != `english` &&
      r.push(`${M.MEDIA_CDN_COMMUNITY_URL}images/steamworks_docs/english/${t}`),
    (0, N.jsx)(Ke, { rgSources: r, alt: n })
  );
}
function cf(e) {
  let t = uf(e.args, `appid`, e.context.event?.appid ?? 0),
    n = uf(e.args, `trailerid`, 0),
    r = T(e.args, `style`)?.toLocaleLowerCase() ?? Vc.k_TrailerAsFull;
  r = Object.values(Vc).includes(r) ? r : Vc.k_TrailerAsFull;
  let i = zr(e.args.color, `black`),
    a = zr(e.args.bgcolor, `white`),
    o = We(e.args);
  return (0, N.jsx)(Hc, {
    appid: t,
    trailerBaseID: n,
    bIsPreviewMode: e.context.showErrorInfo,
    embedStyle: r,
    color: i,
    bgcolor: a,
    subtitles: o.rgVideoTracks,
    children: e.children,
  });
}
function lf(e) {
  let t = T(e.args, `name`),
    n = T(e.args, `title`),
    r = T(e.args, `company`),
    i = T(e.args, `photo`);
  return e.context.bShowShortSpeakerInfo
    ? (0, N.jsx)(se, {
        name: t,
        title: n,
        company: r,
        photo: i,
        bio: e.children,
      })
    : (0, N.jsx)(ve, {
        name: t,
        title: n,
        company: r,
        photo: i,
        bio: e.children,
      });
}
function uf(e, t, n) {
  let r = T(e, t);
  return r === void 0 || r == null ? n : Number.parseInt(r);
}
var df = null;
function ff() {
  return (
    (df ??= new Map([
      ...Array.from(Ge.entries()),
      ...Array.from(af().entries()),
    ])),
    df
  );
}
var pf = P.createContext(null);
function mf() {
  return P.useContext(pf) ?? ff();
}
function hf(e) {
  let t = mf(),
    n = P.useMemo(
      () =>
        new Map([
          ...Array.from(t.entries()),
          ...Array.from(e.dictionary.entries()),
        ]),
      [t, e.dictionary],
    );
  return (0, N.jsx)(pf.Provider, { value: n, children: e.children });
}
function gf(e) {
  let {
      text: t,
      languageOverride: n,
      event: r,
      showErrorInfo: i,
      bShowShortSpeakerInfo: a,
      bStripLinks: o,
    } = e,
    s = Ui(),
    c = P.useCallback(
      (e) => {
        let t = new ot(new ct());
        return new Fr(
          new Pr(o ? new Mr(t, e) : new jr(t, e, s, { event: r })),
          e,
        );
      },
      [r, s, o],
    ),
    l = mf();
  return P.useMemo(() => new lt(l, c, n || M.LANGUAGE), [l, c, n]).ParseBBCode(
    t,
    {
      showErrorInfo: i,
      event: r,
      bShowShortSpeakerInfo: a,
      bStripLinks: o,
      bbcode: t,
    },
  );
}
function _f(e) {
  let {
      strTag: t,
      args: n,
      rawargs: r,
      language: i = Mt(M.LANGUAGE),
      children: a,
      ...o
    } = e,
    s = mf().get(t);
  return s
    ? (0, N.jsx)(s.Constructor, {
        context: o,
        tagname: t,
        args: n,
        language: i,
        rawargs: r,
        children: a,
      })
    : (0, N.jsxs)(N.Fragment, { children: [`[${t}]`, a, `[/${t}]`] });
}
var vf = (function (e) {
    return (
      (e.k_ECutArrowStyle = `single`),
      (e.k_EDoubleArrowStyle = `double`),
      (e.k_EThickChevron = `chevron`),
      (e.k_EFilledArrow = `filled`),
      (e.k_EPointyArrow = `pointy`),
      e
    );
  })({}),
  yf = (function (e) {
    return (
      (e.k_EPillCrumb = `pill`),
      (e.k_ECircularCrumb = `circle`),
      (e.k_ESquareCrumb = `square`),
      e
    );
  })({});
async function bf(e, t) {
  let { rgDefIDs: n, strCategory: r, itemClass: i } = t,
    a = await St.QueryRewardItems(e, {
      definitionids: n,
      community_item_classes: i ? [i] : void 0,
      filter_match_any_category_tags: r ? [r] : void 0,
    });
  if (!a.BSuccess())
    throw Error(`LoyaltyRewards.QueryRewardItems answered ` + a.GetEResult());
  return a.Body().toObject().definitions ?? [];
}
var xf;
function Sf() {
  let e = on();
  return e
    ? e.GetAnonymousServiceTransport()
    : ((xf ||= cr(new Ht(M.WEBAPI_BASE_URL))),
      xf.GetAnonymousServiceTransport());
}
async function Cf(e) {
  return bf(Sf(), e);
}
var wf = 36e5;
function Tf(e) {
  return [`LoyaltyRewardDef`, e];
}
function Ef(e, t) {
  return [`LoyaltyRewardDefsByCategoryAndClass`, e, t];
}
function Df(e) {
  return {
    queryKey: Tf(e),
    queryFn: async () => {
      let t = await Cf({ rgDefIDs: [e] }),
        n = t.length == 1 ? t[0] : void 0;
      if (!n)
        throw Error(
          `Asked for point shop item ${e} and got ${t.length} items back, wanted exactly one.`,
        );
      return n;
    },
    enabled: e > 0,
    staleTime: wf,
    retry: !1,
  };
}
function Of(e, t) {
  return {
    queryKey: Ef(e, t),
    queryFn: () => Cf({ strCategory: e, itemClass: t }),
    enabled: !!(e && t),
    staleTime: wf,
    retry: !1,
  };
}
function kf(e) {
  let { data: t } = u(Df(e));
  return t;
}
function Af(e, t) {
  let n = d(),
    { data: r } = u(Of(e, t));
  return (
    (0, P.useEffect)(() => {
      r?.forEach((e) => {
        e.defid !== void 0 && n.setQueryData(Tf(e.defid), e);
      });
    }, [r, n]),
    r
  );
}
function jf(e) {
  let { arrowFill: t, arrowStyle: n, direction: r } = e;
  switch (n) {
    default:
    case vf.k_ECutArrowStyle: {
      let e = r == `right` ? 0 : 180;
      return (0, N.jsx)(On, {
        fill: t || `white`,
        role: `presentation`,
        angle: e,
      });
    }
    case vf.k_EDoubleArrowStyle: {
      let e = r == `right` ? 180 : 0;
      return (0, N.jsx)(Nt, {
        fill: t || `white`,
        role: `presentation`,
        angle: e,
      });
    }
    case vf.k_EThickChevron: {
      let e = r == `right` ? 0 : 180;
      return (0, N.jsx)(gn, {
        fill: t || `white`,
        role: `presentation`,
        angle: e,
      });
    }
    case vf.k_EFilledArrow: {
      let e = r == `right` ? 90 : 270;
      return (0, N.jsx)(tn, {
        fill: t || `white`,
        role: `presentation`,
        angle: e,
      });
    }
    case vf.k_EPointyArrow:
      return (0, N.jsx)(Tt, {
        fill: t || `white`,
        role: `presentation`,
        direction: r || `left`,
      });
  }
}
function Mf(e) {
  let {
      bIsActive: t,
      breadcrumbActiveColor: n,
      breadcrumbColor: r,
      breadcrumbStyle: i,
    } = e,
    a = t ? n || `#FFFFFF` : r || `#606974`;
  switch (i) {
    default:
    case yf.k_EPillCrumb:
      return (0, N.jsx)(En, { fill: a, role: `presentation` });
    case yf.k_ECircularCrumb:
      return (0, N.jsx)(Pn, { fill: a, role: `presentation` });
    case yf.k_ESquareCrumb:
      return (0, N.jsx)(qn, { fill: a, role: `presentation` });
  }
}
export {
  Fr as A,
  Dr as B,
  ra as C,
  Kr as D,
  Gi as E,
  dr as F,
  ur as G,
  hr as H,
  kr as I,
  Sr as L,
  Ar as M,
  Cr as N,
  Vr as O,
  br as P,
  Or as R,
  ma as S,
  Wi as T,
  _r as U,
  Er as V,
  gr as W,
  Nc as _,
  yf as a,
  cc as b,
  _f as c,
  Hd as d,
  id as f,
  zc as g,
  Pc as h,
  vf as i,
  jr as j,
  zr as k,
  uf as l,
  Ju as m,
  Mf as n,
  hf as o,
  od as p,
  Af as r,
  gf as s,
  jf as t,
  qd as u,
  bc as v,
  ia as w,
  R as x,
  vc as y,
  yr as z,
};
