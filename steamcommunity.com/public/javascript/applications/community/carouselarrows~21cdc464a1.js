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
  As as h,
  Bn as g,
  Dn as _,
  En as v,
  Es as y,
  Fn as b,
  Hs as x,
  Mn as ee,
  On as S,
  Pn as C,
  Rn as te,
  Ua as ne,
  Va as re,
  Vs as ie,
  Xi as w,
  _n as ae,
  _s as oe,
  bn as se,
  dr as ce,
  ds as le,
  fa as ue,
  gs as de,
  jn as fe,
  kn as pe,
  ps as me,
  qi as he,
  qs as ge,
  vn as _e,
  vt as ve,
  wn as ye,
  xn as be,
  ys as xe,
  zn as Se,
} from "./chunk~3f4314f3b4.js";
import { t as Ce } from "./chunk~eefd71512b.js";
import { C as we, S as Te, v as Ee } from "./chunk~437071091c.js";
import {
  $ as De,
  A as Oe,
  C as ke,
  D as Ae,
  G as je,
  I as Me,
  J as Ne,
  L as Pe,
  M as Fe,
  N as Ie,
  O as Le,
  Q as Re,
  S as T,
  T as ze,
  X as Be,
  Y as Ve,
  Z as He,
  at as Ue,
  b as We,
  ct as E,
  dt as Ge,
  et as Ke,
  it as qe,
  j as Je,
  k as Ye,
  lt as Xe,
  ot as Ze,
  q as Qe,
  v as $e,
  w as et,
  y as tt,
} from "./chunk~05a38bc848.js";
import { i as nt, n as rt } from "./chunk~2e61cac879.js";
import { s as it } from "./chunk~0111fcd096.js";
import { i as at, n as ot, r as st, t as ct } from "./chunk~d6c6ad29fc.js";
import { S as lt, W as ut } from "./chunk~af1574091f.js";
import { t as dt } from "./chunk~9d71b14b50.js";
import {
  R as ft,
  X as pt,
  Y as mt,
  a as ht,
  ct as gt,
  i as _t,
  lt as vt,
  s as yt,
} from "./chunk~95ecbf576c.js";
import { t as bt } from "./chunk~395a1fb77b.js";
import { o as xt } from "./chunk~4e18b7e430.js";
import {
  $d as St,
  $h as Ct,
  $s as wt,
  $u as Tt,
  Ad as Et,
  Ao as Dt,
  As as Ot,
  Au as kt,
  Bd as At,
  Bp as jt,
  Cc as Mt,
  Dd as Nt,
  Df as D,
  Do as Pt,
  Dp as Ft,
  Ep as It,
  Fs as Lt,
  Gf as Rt,
  Gi as zt,
  Is as Bt,
  Jf as Vt,
  Kf as Ht,
  Kh as Ut,
  Kp as Wt,
  Ld as Gt,
  Mi as Kt,
  Ms as qt,
  Nu as Jt,
  Of as Yt,
  Oi as Xt,
  Ol as Zt,
  Oo as Qt,
  Op as $t,
  Pc as en,
  Qd as O,
  Qr as tn,
  Ra as nn,
  Rd as rn,
  Rf as an,
  Rh as k,
  Rs as on,
  Sc as sn,
  Sd as cn,
  Ss as ln,
  Su as un,
  Td as dn,
  Tm as fn,
  Ud as pn,
  Wf as mn,
  Wl as hn,
  Wr as gn,
  Wu as _n,
  Xl as vn,
  Xp as yn,
  Yf as bn,
  Yo as xn,
  Yu as Sn,
  Zf as A,
  Zl as Cn,
  Zu as wn,
  ac as Tn,
  ah as En,
  bc as Dn,
  bd as On,
  bu as j,
  du as kn,
  hm as M,
  hs as An,
  ia as jn,
  ic as Mn,
  id as Nn,
  jd as Pn,
  ju as Fn,
  km as In,
  ko as Ln,
  ks as Rn,
  ld as zn,
  lf as Bn,
  lh as Vn,
  nf as Hn,
  nh as Un,
  np as Wn,
  oc as Gn,
  oh as Kn,
  pa as qn,
  qu as Jn,
  ra as Yn,
  sl as Xn,
  tf as Zn,
  ud as Qn,
  uf as $n,
  uh as er,
  vf as tr,
  vp as N,
  wf as nr,
  wm as rr,
  yf as ir,
  zd as ar,
  zf as or,
} from "./main.js";
var P = f(),
  sr = e(c(), 1),
  F = e(s(), 1),
  cr = F.createContext({ bCanUseLink: !1 }),
  lr = (function (e) {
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
  ur =
    /(?:steampowered\.com|community\.\S+\.steam\.dev|store\.\S+\.steam\.dev|valve\.org\/store|steam\.dev\/store|\.steamchina\.com|steamcommunity\.com|valve\.org\/community|steam\.dev\/community)\/(\w+)(\/|$)/i;
function dr(e) {
  return e.match(ur)?.[1];
}
function fr(e, t) {
  if (!t) return !1;
  let n = dr(window.location.href),
    r = t.GetEventType() == 36 || t.BIsCreatorHomeSaleLanding(),
    i =
      (t.appid ? `games` : `groups`) == n &&
      ((t.appid && t.appid === $t.APPID) ||
        (!t.appid && t.clanSteamID.GetAccountID() === $t.CLANACCOUNTID));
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
      return (Ct(!1, `Unknown route specified for link: ` + e), !1);
  }
}
function pr(e) {
  let t =
    N.COMMUNITY_BASE_URL +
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
function mr(e) {
  return Sr(e, `sale`, `absolute`);
}
function hr(e) {
  return Sr(e, `storeview`, `absolute`);
}
function gr(e, t, n) {
  if (n)
    return (e ? `/games/` + $t.VANITY_ID : `/groups/` + $t.VANITY_ID) + `/`;
  let r = e ? `ogg/` + e : `gid/` + t.ConvertTo64BitString();
  return N.COMMUNITY_BASE_URL + r + `/`;
}
function _r() {
  return `news`;
}
function vr() {
  return !1;
}
function yr(e, t) {
  let n = `${t}curator/${e.clanSteamID.GetAccountID()}`;
  return e.BIsCreatorHomeSaleLanding() && e.GetSaleVanity()
    ? `${n}/sale/${encodeURIComponent(e.GetSaleVanity().toLowerCase())}`
    : n;
}
function br(e) {
  if (e.GetEventType() != 36 && !e.BIsCreatorHomeSaleLanding()) return;
  let t = `${N.STORE_BASE_URL}curator/${e.clanSteamID.GetAccountID()}/`;
  return e.GID ? `${t}?previewsale=${e.GID}` : t;
}
function xr(e) {
  return e.clanSteamID.GetAccountID() === 45479024 && !1;
}
function Sr(e, t, n) {
  let { data: r } = M(e?.appid ? { appid: e.appid } : void 0);
  if (e) return Cr(e, r, t, n);
}
function Cr(e, t, n, r) {
  let i = r === `relative`,
    a = i ? `/` : N.STORE_BASE_URL,
    o = gr(e.appid, e.clanSteamID, i);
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
      return a + `${_r()}/${t}`;
    }
    case `store`:
      return (
        a +
        (e.appid ? `app/` + e.appid : `curator/` + e.clanSteamID.GetAccountID())
      );
    case `sale`:
      return e.jsondata.bSaleEnabled
        ? l
          ? `${oe(t)}/${e.GetSaleUpdateLandingPageVanity()}`
          : u
            ? yr(e, a)
            : a +
              xe(
                e.clanSteamID.GetAccountID(),
                e.GetSaleVanity(),
                !!e.jsondata.sale_vanity_id_valve_approved_for_sale_subpath,
              )
        : a;
    case `hardwarepreview`:
      return xr(e) ? `${a}hardware_v2/${c}?beta=1` : a;
    case `communityview`:
      return o + `announcements/detail/` + c;
    case `storeview`:
      if (e.clanSteamID.GetAccountID() == Ee())
        return `${N.STORE_BASE_URL}meetsteam/${s}`;
      if (l) return `${oe(t)}/${e.GetSaleUpdateLandingPageVanity()}`;
      if (u) return yr(e, a);
      {
        let t = e.appid
            ? `app/${e.appid}`
            : `group/${e.clanSteamID.GetAccountID()}`,
          n = vr() ? `view_v2` : `view`,
          r = e.bOldAnnouncement ? `old_view/${c}` : `${n}/${s}`;
        return `${a}${_r()}/${t}/${r}`;
      }
    case `usernewshub`:
      return `${a}${_r()}/`;
    default:
      return (Ct(!1, `Unknown route specified for link`), ``);
  }
}
function wr(e, t, n) {
  return Sr(e, t, n === `forceAbsolute` || !fr(t, e) ? `absolute` : `relative`);
}
function Tr(e) {
  let { eventModel: t, route: n, bPopup: r = !0 } = e,
    i = fr(n, t),
    a = Sr(t, n, i ? `relative` : `absolute`);
  return (
    F.useEffect(() => {
      a && (r ? window.open(a) : window.location.assign(a));
    }, [r, a]),
    i && a ? (0, P.jsx)(p, { push: !0, to: a }) : null
  );
}
function Er(e, t, n) {
  let r = gr(e, t, !1);
  switch (n) {
    case `admin`:
      return r + `partnerevents`;
    default:
      return ``;
  }
}
function Dr(e) {
  let { eventModel: t, preferredFocus: n } = e,
    { bCanUseLink: r } = F.useContext(cr),
    i = tn(),
    a = o(),
    s = r && fr(e.route, t),
    c = Sr(t, e.route, s ? `relative` : `absolute`),
    l = !s && c ? qt(c) : c,
    u = s || !l ? l : gn(l, i),
    d = Sr(t, `websitehub`, `absolute`),
    f =
      e.route == `websitehub` ? `` : tr.Localize(`#EventBrowse_MoreEventsBtn`),
    p = F.useCallback(() => {
      d && window.location.assign(d);
    }, [d]);
  return t
    ? s
      ? (0, P.jsx)(Jt, {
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
      : (0, P.jsx)(Jt, {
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
function Or(e) {
  return (0, P.jsxs)(`a`, {
    href: e.strURL,
    className: Ve.Box,
    "data-modal-content-sizetofit": !!e.bSizeToFit,
    "data-appid": e.appid,
    "data-publishedfileid": e.publishedfileid,
    children: [
      (0, P.jsx)(Ke, { strURL: e.strPreviewURL }),
      (0, P.jsxs)(Be, {
        children: [
          (0, P.jsx)(De, { children: e.strTitle }),
          (0, P.jsx)(`div`, {
            children: (0, P.jsx)(`span`, {
              className: Ve.Type,
              children: e.strType,
            }),
          }),
          e.author && (0, P.jsx)(Qe, { children: e.author }),
          (0, P.jsx)(Re, { children: e.strDescription }),
        ],
      }),
    ],
  });
}
var kr = class extends ot {
    m_LinkFilter = Un;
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
  Ar = `[ː:]([a-zA-Z0-9_]+)[ː:]`,
  jr = class extends ot {
    m_EmoteRegex = new RegExp(Ar);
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
          (super.AppendNode(F.createElement($e, { emoticon: r }, [])),
            (n = e.input.substring(e.index + r.length + 2)),
            (e = this.m_EmoteRegex.exec(n)));
        }
      }
      n.length > 0 && super.AppendText(n, t);
    }
  },
  Mr = class extends ot {
    m_parentNode = void 0;
    constructor(e, t) {
      (super(e), (this.m_parentNode = t));
    }
    AppendText(e, t = !1) {
      let n = e;
      (this.m_parentNode &&
        this.m_parentNode.tag == `img` &&
        !Nr(n) &&
        (n = Lt(n)),
        super.AppendText(n, t));
    }
  };
function Nr(e) {
  let t = e.trim();
  return (
    t.startsWith(`{STEAM_CLAN_IMAGE}`) || t.startsWith(`{STEAM_CLAN_LOC_IMAGE}`)
  );
}
var Pr =
  /^(#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})|[a-z-]+\([^;{}]*\)|[a-z]+)$/i;
function Fr(e) {
  return e ? Pr.test(e.trim()) : !1;
}
function Ir(e, t) {
  return Fr(e) ? e : t;
}
var Lr = `NiXfRuagfO4-`;
function Rr(e) {
  let { inputType: t, id: n, bApplyUserContentPref: r } = e,
    i = t == `bundle` ? `bundle` : t == `sub` ? `sub` : `game`,
    a = re(n, i),
    { data: o } = M(a),
    { data: s, isPending: c } = fn(r ? a : void 0);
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
      return (0, P.jsx)(`div`, {
        className: j(Lr, `AppSummaryWidgetCtn`),
        children: St(
          e,
          (0, P.jsx)(`a`, { href: N.STORE_BASE_URL + `account/preferences/` }),
        ),
      });
    }
  }
  return (0, P.jsx)(`div`, {
    className: j(Lr, `AppSummaryWidgetCtn`),
    children: (0, P.jsx)(ue, {
      id: n,
      type: i,
      bShowDemoButton: o.type == 1,
      bAllowTwoLinesForHeader: !0,
      bPreferAssetWithoutOverride: !1,
    }),
  });
}
var zr =
    /(?:steamcommunity\.com|valve\.org\/community|community\.\S+\.steam\.dev|steam\.dev\/community)\/(games|app|ogg|gid|groups)\/(\w+)\/partnerevents\/view\/(\d+)/i,
  Br =
    /(?:steampowered\.com|valve\.org\/store|store\.\S+\.steam\.dev|steam\.dev\/store|store\.steamchina\.com)\/(?:news|newshub)\/(group|app)\/(\w+)\/view\/(\d+)/i,
  Vr =
    /(?:steamcommunity\.com|valve\.org\/community|steam\.dev\/community|community\.\S+\.steam\.dev|my\.steamchina\.com)\/(games|app|ogg|gid|groups)\/(\w+)\/(?:announcements\/detail|partnerevents\/view_old_announcement)\/(\d+)/i;
function Hr(e, t) {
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
function Ur(e, t, n, r, i) {
  let a = d(),
    o = yn();
  return u(Gr(a, o, e, t, n, r, i)).data ?? void 0;
}
function Wr(e, t, n, r, i) {
  return [`useEventImageForSizeAsArrayWithFallback`, e?.GID, t, n, r, i];
}
function Gr(e, t, n, r, i, a, o) {
  return {
    queryKey: Wr(n, r, i, a, o),
    enabled: n && !!n.GID,
    queryFn: async () => {
      if (!n) return null;
      let s = [];
      if (!n.BImageNeedScreenshotFallback(r, i)) {
        let o = await e.ensureQueryData(be(e, t, n, r, i, a));
        if ((o && s.push(o), a != y.full)) {
          let a = await e.ensureQueryData(be(e, t, n, r, i, y.full));
          a && s.push(a);
        }
      }
      if (!o && s.length == 0) {
        let r = await e.ensureQueryData(ye(e, t, n));
        r && s.push(r);
      }
      return s;
    },
  };
}
function Kr({ clanSteamID: e, strVanity: t, strGroupVanity: n }) {
  let r = t !== void 0 || n !== void 0,
    { data: i, isPending: a } = we(
      r ? (t ?? n ?? ``) : ``,
      t === void 0 ? `group` : `store`,
    );
  if (!r) return e?.GetAccountID();
  if (!a) return i?.clanAccountID ?? null;
}
function qr(e) {
  let { appid: t, announcementGID: n, eventGID: r, strURL: i } = e,
    a = Kr(e),
    o = a === null,
    {
      data: s,
      isPending: c,
      isError: l,
    } = ce(
      o
        ? void 0
        : {
            clanAccountID: a ?? void 0,
            appid: t,
            eventGID: r,
            announcementGID: n,
          },
    ),
    u = ge(t || s?.appid || void 0),
    { data: d } = M(u);
  if (o || l || s === null) return E(i);
  if (c || !s) return (0, P.jsx)(Ce, {});
  let f = jt(N.LANGUAGE),
    p = s.GetNameWithFallback(f),
    m = s.GetSubTitleWithSummaryFallback(f),
    h = d?.name,
    g = Bn(s.GetStartTimeAndDateUnixSeconds());
  return (0, P.jsxs)(Dr, {
    eventModel: s,
    route: lr.k_eView,
    className: Ve.Box,
    "data-modal-content-sizetofit": !0,
    "data-appid": t,
    children: [
      (0, P.jsx)(Jr, { ...e, event: s }),
      (0, P.jsxs)(Be, {
        children: [
          (0, P.jsxs)(Qe, {
            children: [
              O(
                s.type == 28
                  ? `#EventDisplay_Share_Announcement`
                  : `#EventDisplay_Share_Event`,
                h ?? ``,
              ),
              (0, P.jsx)(He, { children: g }),
            ],
          }),
          (0, P.jsx)(De, {
            children: (0, P.jsx)(`div`, { className: Ve.Type, children: p }),
          }),
          (0, P.jsx)(Re, { children: m }),
        ],
      }),
    ],
  });
}
function Jr(e) {
  let {
      event: t,
      fnFilterImageURLsForKnownFailures: n,
      fnImageFailureCallback: r,
    } = e,
    i = Ur(t, `capsule`, jt(N.LANGUAGE), y.capsule_main) ?? [];
  return (
    i && n && (i = n(i)),
    (0, P.jsx)(Ge, {
      className: Ve.Preview,
      rgSources: i ?? [],
      onIncrementalError: (e, t, n) => r && r(t),
    })
  );
}
var Yr =
    /(?:steampowered\.com|store\.steamchina\.com|store[\w-]*\.(?:[\w.-]+\.)?(?:steam\.dev|valve\.org)|valve\.org\/store)\/(app|bundle|sub)\/(\d+)/i,
  Xr = [`store.steampowered.com`, `store.steamchina.com`],
  Zr = [`steampowered.com`, `steamcommunity.com`],
  Qr = [`steamchina.com`],
  $r = [`steam.dev`, `valve.org`];
function ei(e, t) {
  return t.some((t) => e == t || e.endsWith(`.${t}`));
}
function ti(e) {
  let t = Ot(e).toLocaleLowerCase(),
    n = Ot(N.STORE_BASE_URL).toLocaleLowerCase(),
    r = Ot(N.COMMUNITY_BASE_URL).toLocaleLowerCase();
  return t == n || t == r
    ? !0
    : Xr.includes(n)
      ? ei(t, ei(n, Qr) ? Qr : Zr)
      : ei(t, [...Zr, ...Qr, ...$r]);
}
function ni(e) {
  if (ti(e)) return ri(e);
}
function ri(e) {
  let t = new RegExp(Yr).exec(e);
  if (!t || t.length <= 2) return;
  let n = t[1].toLowerCase(),
    r = Number(t[2]);
  if (r > 0 && Yt(n))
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
function ii(e) {
  return !!e && (e.GetEventType() == 36 || e.GetEventType() == 20);
}
function ai(e) {
  let t = ii(e),
    n = t ? e.clanSteamID.GetAccountID() : void 0,
    { data: r, isLoading: i } = Te(n),
    { data: a, isLoading: o } = ie(n);
  if (!t) return null;
  if (!(i || o)) return !a || !r || !ve(e, r) ? null : (a.appids ?? []);
}
function oi(e, t) {
  return e === null || (t.length > 0 && t.every((t) => e.includes(t)));
}
function si(e, t) {
  let n = ai(t);
  if (e.appid === void 0) return !0;
  if (!(e.appid > 0)) return !1;
  if (n !== void 0) return oi(n, [e.appid]);
}
function ci({ link: e, strURL: t, eventModel: n, bAnnouncement: r }) {
  let i = si(e, n);
  if (i === void 0) return null;
  if (!i) return E(t, n);
  let a =
    e.strClanSteamID64 === void 0
      ? e.clanAccountID === void 0
        ? void 0
        : bn.InitFromClanID(e.clanAccountID, N.EUNIVERSE)
      : new bn(e.strClanSteamID64);
  return (0, P.jsx)(qr, {
    appid: e.appid,
    clanSteamID: a,
    strVanity: e.strOGGVanity,
    strGroupVanity: e.strGroupVanity,
    eventGID: r ? void 0 : e.eventGID,
    announcementGID: r ? e.eventGID : void 0,
    strURL: t,
  });
}
function li(e, t, n, r = !1) {
  if (ti(t)) {
    let i = Hr(e, t);
    if (i)
      return (0, P.jsx)(ci, {
        link: i,
        strURL: t,
        eventModel: n?.event,
        bAnnouncement: r,
      });
  }
  return E(t, n?.event);
}
function ui(e, t) {
  return li(Br, e, t);
}
function di(e, t) {
  return li(zr, e, t);
}
function fi(e, t) {
  return li(Vr, e, t, !0);
}
var pi = /community.+sharedfiles\/filedetails\/\?id=\d+/i;
function mi(e) {
  if (!pi.test(e)) return;
  let t = e.split(`?`);
  if (t.length == 2) return new URLSearchParams(t[1]).get(`id`) ?? void 0;
}
function hi(e) {
  let { sharedFileID: t } = e,
    { data: n } = Pe(t),
    r = N.COMMUNITY_BASE_URL + `sharedfiles/filedetails/?id=`,
    i = n ?? {
      sharedfileid: t,
      title: O(`#Loading`),
      description: ``,
      type: ``,
      previewurl: ``,
      appid: 0,
      url: r + t,
    },
    a = Kn(i.url) ? r + i.url : i.url,
    o = i.personnaname !== void 0 && i.personnaname.length > 0;
  return (0, P.jsx)(Or, {
    strURL: a,
    strTitle: i.title,
    strPreviewURL: i.previewurl,
    strType: i.type,
    strDescription: i.description,
    author:
      o &&
      Hn(`#EventEditor_Author`, (0, P.jsx)(Ne, { children: i.personnaname })),
    publishedfileid: t,
    appid: i.appid,
    bSizeToFit: i.bSizeToFit,
  });
}
var gi = `x-q4pa21GtQ-`,
  _i = `jjfjy77nkEg-`,
  vi = `xk1sG-uqpwY-`,
  yi = `XZqUhfrxufg-`,
  bi = `h4V9nI3kyqU-`,
  xi = `gCqj4CIOecY-`,
  Si = /sketchfab\.com\/(?:models\/(?:[^/\s]+-)?)([a-z0-9]{32})/i;
function Ci(e) {
  return [`sketchfab_oembed`, e];
}
function wi(e) {
  return `https://sketchfab.com/oembed?url=https://sketchfab.com/models/${encodeURIComponent(e)}`;
}
function Ti(e) {
  return {
    queryKey: Ci(e),
    queryFn: async () => {
      let t = await fetch(wi(e));
      if (t.status === 404) return null;
      if (!t.ok) throw Error(`sketchfab oembed returned ${t.status}`);
      return await t.json();
    },
    enabled: !0,
    staleTime: 36e5,
    retry: !1,
  };
}
function Ei(e) {
  return u(Ti(e));
}
function Di(e) {
  let { modelID: t } = e,
    [n, r] = F.useState(!0),
    { data: i } = Ei(t);
  if (n) {
    let e = () => r(!1);
    return (0, P.jsxs)(`div`, {
      className: vi,
      role: `button`,
      tabIndex: 0,
      onClick: e,
      onKeyDown: (t) => {
        (t.key === `Enter` || t.key === ` `) && (t.preventDefault(), e());
      },
      children: [
        i?.thumbnail_url &&
          (0, P.jsx)(`img`, {
            className: `FFbDls5-Ssk-`,
            src: i.thumbnail_url,
            alt: i.title,
          }),
        (0, P.jsx)(`img`, { className: gi, alt: `` }),
        (0, P.jsxs)(`div`, {
          className: yi,
          children: [
            (0, P.jsxs)(`div`, {
              className: bi,
              children: [
                (0, P.jsx)(`span`, {
                  className: xi,
                  children: O(`#EventDisplay_Sketchfab`),
                }),
                i?.title && (0, P.jsxs)(`div`, { children: [i.title, `\xA0`] }),
              ],
            }),
            i?.author_name &&
              (0, P.jsx)(`div`, {
                className: `-r4s23p52-0-`,
                children: i.author_name,
              }),
          ],
        }),
      ],
    });
  }
  return (0, P.jsx)(`div`, {
    className: _i,
    children: (0, P.jsx)(`iframe`, {
      className: _i,
      title: i?.title ?? t,
      src: `https://sketchfab.com/models/${encodeURIComponent(t)}/embed?autostart=1`,
      frameBorder: 0,
      allowFullScreen: !0,
    }),
  });
}
var Oi =
  /(?:steampowered\.com|valve\.org\/store|steam\.dev\/store|store\.[\w.-]+\.steam\.dev|store\.steamchina\.com)\/points\/shop\/.*reward\/(\d+)$/i;
function ki(e) {
  let t = Oi.exec(e),
    n = t ? Number(t[1]) : 0;
  return n > 0 ? n : void 0;
}
function Ai(e) {
  return ti(e) ? ki(e) : void 0;
}
var ji = `_8mFolns3-hw-`;
function Mi(e) {
  let { defid: t } = e,
    n = Df(t);
  if (!n || !n.community_item_data) return null;
  let r = n.appid,
    i = n.community_item_data.item_image_large,
    a = `${N.MEDIA_CDN_COMMUNITY_URL}images/items/${r}/${i}`;
  return (0, P.jsx)(`div`, {
    className: ji,
    children: (0, P.jsx)(An, {
      toolTipContent: n.community_item_data.item_description,
      children: (0, P.jsx)(`img`, {
        src: a,
        alt: n.community_item_data.item_title,
      }),
    }),
  });
}
var Ni = /:\/\/medal.tv\/(?:clip|clips)\/([a-z0-9]+)/i,
  Pi = /twitter\.com\/(\w+)(\/?)$/i,
  Fi = /twitter\.com\/hashtag\/(\w+)(\/?)$/i,
  Ii = /twitch\.tv\/(\w+)(\/?)$/i,
  Li =
    /(?:steamcommunity\.com|valve\.org\/community|steam\.dev\/community|community\.\S+\.steam\.dev|my\.steamchina\.com)\/id\/(\w+)(\/?)$/i;
function Ri() {
  return N.EREALM === Wt.k_ESteamRealmChina;
}
var zi = new Map();
function Bi() {
  let e = N.EREALM,
    t = zi.get(e);
  return (
    t ||
      ((t = Ri()
        ? [
            { urlRegExp: new RegExp(Yr), fnBBComponent: Ki },
            { urlRegExp: new RegExp(zr), fnBBComponent: di },
            { urlRegExp: new RegExp(Br), fnBBComponent: ui },
            { urlRegExp: new RegExp(Vr), fnBBComponent: fi },
            { urlRegExp: new RegExp(Li), fnBBComponent: Qi },
          ]
        : [
            {
              urlRegExp: new RegExp(/youtu.be|youtube.com/i),
              fnBBComponent: Me,
            },
            { urlRegExp: new RegExp(pi), fnBBComponent: Gi },
            { urlRegExp: new RegExp(Yr), fnBBComponent: Ki },
            { urlRegExp: new RegExp(zr), fnBBComponent: di },
            { urlRegExp: new RegExp(Br), fnBBComponent: ui },
            { urlRegExp: new RegExp(Vr), fnBBComponent: fi },
            { urlRegExp: new RegExp(Ni), fnBBComponent: Ui },
            { urlRegExp: new RegExp(Si), fnBBComponent: Wi },
            { urlRegExp: new RegExp(Pi), fnBBComponent: Yi },
            { urlRegExp: new RegExp(Fi), fnBBComponent: Xi },
            { urlRegExp: new RegExp(Ii), fnBBComponent: Zi },
            { urlRegExp: new RegExp(Li), fnBBComponent: Qi },
            { urlRegExp: new RegExp(Oi), fnBBComponent: Ji },
          ]),
      zi.set(e, t)),
    t
  );
}
function Vi(e) {
  return Bi().find((t) => !!t.urlRegExp.exec(e));
}
function Hi(e) {
  return F.useMemo(() => Vi(e), [e]);
}
function Ui(e, t) {
  if (Ri()) return null;
  let n = new RegExp(Ni).exec(e);
  if (n && n.length > 1) {
    let e = n[1];
    if (e?.length > 0) {
      let n =
        `https://medal.tv/clip/` +
        e +
        `/?autoplay=0&donate=0` +
        (t && t.event ? `&steamappid=` + t.event.appid : ``);
      return (0, P.jsx)(`iframe`, {
        className: b,
        src: n,
        title: e,
        frameBorder: 0,
        allow: `autoplay`,
      });
    }
  }
  return E(e, t?.event);
}
function Wi(e, t) {
  let n = new RegExp(Si).exec(e);
  if (n && n.length > 1) {
    let e = n[1];
    if (e && e.length > 1) return (0, P.jsx)(Di, { modelID: e });
  }
  return E(e, t?.event);
}
function Gi(e, t) {
  let n = mi(e);
  return n === void 0 ? E(e, t?.event) : (0, P.jsx)(hi, { sharedFileID: n });
}
function Ki(e, t) {
  let n = ni(e);
  return n
    ? (0, P.jsx)(qi, {
        eventModel: t?.event,
        inputID: n.id,
        inputType: n.strItemType,
        fallbackUrl: e,
      })
    : E(e, t?.event);
}
function qi(e) {
  let { inputID: t, inputType: n, eventModel: r, fallbackUrl: i } = e,
    a = ne(t, n),
    { data: o } = M(a),
    s = ai(r),
    c;
  return (
    s === null
      ? (c = !0)
      : s && o && (c = oi(s, o.appid ? [o.appid] : (o.included_appids ?? []))),
    c === void 0
      ? null
      : c
        ? (0, P.jsx)(Rr, { id: t, inputType: n, bApplyUserContentPref: !0 })
        : E(i, r)
  );
}
function Ji(e, t) {
  let n = Ai(e);
  return n
    ? (0, P.jsx)(`div`, {
        className: j(C),
        children: (0, P.jsx)(Mi, { defid: n, url: e }),
      })
    : E(e, t?.event);
}
function Yi(e, t) {
  return Ri() ? null : $i(e, (0, P.jsx)(Cn, {}), `@`, t);
}
function Xi(e, t) {
  return Ri() ? null : $i(e, (0, P.jsx)(Cn, {}), `#`, t);
}
function Zi(e, t) {
  return Ri() ? null : $i(e, (0, P.jsx)(vn, {}), void 0, t);
}
function Qi(e, t) {
  return $i(e, (0, P.jsx)(Zt, {}), void 0, t);
}
function $i(e, t, n, r) {
  let i,
    a = e.endsWith(`/`) ? e.length - 1 : e.length,
    o = e.lastIndexOf(`/`, a - 1);
  (o != -1 && o + 1 < e.length && (i = e.substring(o + 1, a)),
    n && i && (i = n + i));
  let s = E(e, r?.event, i ?? e);
  return (0, P.jsxs)(`div`, {
    className: g,
    children: [(0, P.jsx)(`div`, { className: Se, children: t }), s],
  });
}
function ea(e) {
  switch (e) {
    case `button`:
      return j(fe, `LinkButton`);
    case `pill`:
      return j(ee, `LinkPill`);
    default:
      return j(m, `Link`);
  }
}
function ta(e, t, n) {
  let r = ``;
  return (
    e == `button` && t && (r += `background-color: ${t};`),
    e == `pill` && n && (r += `color: ${n};`),
    r.length == 0 ? void 0 : r
  );
}
function na(e, t, n) {
  let r;
  return (
    (e == `button` || e == `pill`) && t && (r = { backgroundColor: t }),
    (e == `button` || e == `pill`) && n && (r = { ...(r ?? {}), color: n }),
    r
  );
}
function ra(e, t) {
  let n = (
    typeof e == `string`
      ? e
      : Array.isArray(e) && e.length == 1 && typeof e[0] == `string`
        ? e[0]
        : void 0
  )?.trim();
  return !n || !t || n != t.trim();
}
function ia(e) {
  let t = ut(T(e.args) || T(e.args, `href`)),
    n = T(e.args, `style`),
    r = T(e.args, `id`),
    i = Ir(T(e.args, `buttoncolor`) || T(e.args, `bgcolor`), void 0),
    a = Ir(T(e.args, `labelcolor`) || T(e.args, `color`), void 0),
    o = ea(n),
    s = e.context.event,
    c = h(t, e.language, s?.rtime32_last_modified),
    l = Hi(ra(e.children, t) ? `` : (t ?? ``));
  if (l && t) return l.fnBBComponent(t, { event: e.context.event });
  if (c === void 0 || c == null) return e.children || ``;
  t = typeof c == `string` ? c : c[1];
  let u = na(n, i, a);
  return typeof t == `string` && t.length > 0 && t[0] == `#`
    ? (0, P.jsx)(Jt, { className: o, href: t, style: u, children: e.children })
    : t == `steam://settings/account`
      ? (0, P.jsx)(ln, {
          className: o,
          href: `steam://settings/account`,
          children: e.children,
        })
      : (0, P.jsx)(Xe, {
          className: o,
          url: t,
          event: e.context.event,
          id: r,
          style: u,
          children: e.children,
        });
}
function aa(e) {
  let t = T(e.args, `href`),
    n = Hi(t);
  return n
    ? n.fnBBComponent(t, { event: e.context.event })
    : (0, P.jsx)(ia, { ...e });
}
var oa = `hPeepTEP2A0-`,
  sa = `RzxfM12jbio-`,
  ca = `kQJ64kMGQbg-`,
  la = `_74WMutU3Gxc-`,
  ua = (0, F.createContext)({});
function da(e) {
  let {
      autoplayEnabled: t,
      setAutoplayEnabled: n,
      playerVolume: r,
      setPlayerVolume: i,
      audioMuted: a,
      setAudioMuted: o,
      children: s,
    } = e,
    c = (0, F.useMemo)(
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
  return (0, P.jsx)(ua.Provider, { value: c, children: s });
}
function fa() {
  return (0, F.useContext)(ua);
}
var pa = 5,
  ma = (function (e) {
    return (
      (e[(e.None = 0)] = `None`),
      (e[(e.Play = 1)] = `Play`),
      (e[(e.Pause = 2)] = `Pause`),
      e
    );
  })({}),
  I = class {
    m_elVideo = null;
    m_player = null;
    m_listeners = new nr();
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
    m_eFailureReason = ht.Invalid;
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
        (this.m_player = new _t(this.m_elVideo)),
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
        (this.m_eFailureReason = e.detail || ht.PlaybackError));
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
        (va(this.m_player, this.m_strStatsURL, this.m_eFailureReason),
        (this.m_bSentStats = !0));
    }
  };
(D([l], I.prototype, `m_bPaused`, void 0),
  D([l], I.prototype, `m_bUserInputNeeded`, void 0),
  D([l], I.prototype, `m_bMuted`, void 0),
  D([l], I.prototype, `m_nVolume`, void 0),
  D([l], I.prototype, `m_eFailureReason`, void 0),
  D([l], I.prototype, `m_maxDimensions`, void 0),
  D([l], I.prototype, `m_bPlaybackStarted`, void 0),
  D([l], I.prototype, `m_bBuffering`, void 0),
  D([l], I.prototype, `m_bHasCaptions`, void 0),
  D([l], I.prototype, `m_bShowingCaption`, void 0),
  D([l], I.prototype, `m_nPlaybackTime`, void 0),
  D([l], I.prototype, `m_nVideoStartTime`, void 0),
  D([l], I.prototype, `m_nVideoDuration`, void 0),
  D([l], I.prototype, `m_nBufferedEndTime`, void 0),
  D([i.bound], I.prototype, `OnVideoPlaying`, null),
  D([k], I.prototype, `OnVideoPause`, null),
  D([i.bound], I.prototype, `OnVideoTimeUpdate`, null),
  D([k], I.prototype, `OnVolumeChange`, null),
  D([k], I.prototype, `OnVideoEnd`, null),
  D([k], I.prototype, `OnVideoValveEnded`, null),
  D([k], I.prototype, `OnDownloadFailed`, null),
  D([k], I.prototype, `OnUserInputNeeded`, null),
  D([i.bound], I.prototype, `OnMetadataChanged`, null),
  D([i.bound], I.prototype, `OnCaptionsChange`, null),
  D([k], I.prototype, `UserInputReceived`, null),
  D([i.bound], I.prototype, `SetMuteInternal`, null),
  D([k], I.prototype, `SendStats`, null));
function ha(e, t, n, r, i, a, o) {
  let s = fa(),
    c = (0, F.useRef)(void 0);
  c.current ||= new I(s);
  let l = Pn(
    (i) => {
      if (i) return (c.current.Start(i, e, t, n, r), () => c.current.Stop());
    },
    [c, e, t, r],
  );
  return (
    (0, F.useEffect)(() => {
      c.current.UpdatePersistState(s);
    }, [s]),
    (0, F.useEffect)(() => {
      c.current.SetPlaybackEndCallback(i);
    }, [i]),
    (0, F.useEffect)(() => {
      c.current.SetOnPlayPauseChangeCallback(a);
    }, [a]),
    (0, F.useEffect)(() => {
      (c.current.SetOnMuteChangeCallback(o), o && o(c.current.GetMuted()));
    }, [o]),
    [l, c.current]
  );
}
function ga(e, t) {
  ((t = !!t),
    (0, F.useEffect)(() => {
      e.SetMuteWhenAutoplayBlocked(t);
    }, [e, t]));
}
function _a(e, t) {
  let n = (0, F.useRef)(!1),
    r = (0, F.useRef)(!1),
    i = (0, F.useRef)(!1);
  return (
    (0, F.useEffect)(() => {
      n.current != t &&
        (t ? ((r.current = e.IsPaused()), e.Pause()) : r.current || e.Play(),
        (n.current = t));
    }, [t, n, r, e]),
    t || (i.current = !0),
    !i.current
  );
}
function va(e, t, n) {
  if (!navigator || navigator.sendBeacon === void 0) return;
  let r = e.GetDASHPlayerStats().GetPlayerStatsSummary(),
    i = e.GetAndCloseWatchedIntervals();
  if (i.reduce((e, t) => e + (t[1] - t[0]), 0) < pa && n == ht.Invalid) return;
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
function ya(e, t) {
  if (!e || Jn(e) || Nn(e) || !t) return;
  let n = e.getElementsByTagName(`video`);
  if (n.length == 0) return;
  let r = n[0];
  r.webkitSetPresentationMode && r.webkitSetPresentationMode(`fullscreen`);
}
(0, F.createContext)(void 0);
function ba(e) {
  return e ? e instanceof HTMLDialogElement : !1;
}
function xa(e) {
  return e ? e.hasAttribute(`popover`) : !1;
}
var Sa = (0, F.createContext)(void 0);
function Ca(e) {
  let {
      iosVideoFallback: t,
      supportsTheater: n,
      supportsFullscreen: r,
      children: i,
    } = e,
    a = (0, F.useRef)(null),
    o = (0, F.useRef)(null),
    [s, c] = (0, F.useState)(`none`);
  (on(s == `theater`), (n = !!n), (r = !!r));
  let l = Pn(
      (e) => {
        if (((o.current = e), !e)) return;
        let t = () => {
          c((t) => (Jn(e) ? `fullscreen` : t == `fullscreen` ? `none` : t));
        };
        return (
          e.addEventListener(`fullscreenchange`, t),
          () => e.removeEventListener(`fullscreenchange`, t)
        );
      },
      [c],
    ),
    u = Pn(
      (e) => {
        if (((a.current = e), !e)) return;
        let t = () => {
            c((e) => (e == `theater` ? `none` : e));
          },
          n = (t) => {
            t.currentTarget == t.target && ba(e) && e.close();
          },
          r = (e) => {
            e.newState == `close` && t();
          },
          i = new nr();
        return (
          ba(e)
            ? (i.AddEventListener(e, `close`, t),
              i.AddEventListener(e, `click`, n))
            : xa(e)
              ? i.AddEventListener(e, `beforetoggle`, r)
              : Ct(!1, `Was expecting a dialog or popover`),
          () => i.Unregister()
        );
      },
      [c],
    ),
    d = (0, F.useCallback)(
      (e) => {
        let n = o.current,
          r = a.current;
        (n &&
          (e != `fullscreen` && Jn(n) && wn(n),
          e == `fullscreen` && ya(n, !!t)),
          ba(r) &&
            (e != `theater` && r.open && r.close(),
            e == `theater` && r.showModal()),
          xa(r) &&
            (e != `theater` && r.matches(`:popover-open`) && r.hidePopover(),
            e == `theater` && r.showPopover()),
          c(e));
      },
      [t],
    );
  (0, F.useEffect)(() => {
    s == `theater` && !n && d(`none`);
  }, [d, s, n]);
  let f = (0, F.useMemo)(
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
  return (0, P.jsx)(Sa.Provider, { value: f, children: i });
}
function wa() {
  return (0, F.useContext)(Sa);
}
function Ta(e, t) {
  return (0, F.useCallback)(() => {
    e && (e.strMode == t ? e.fnSetMode(`none`) : e.fnSetMode(t));
  }, [e, t]);
}
var Ea = `A5RRwjvEUvY-`,
  Da = `-H-CbOmskAk-`,
  Oa = `BhmPQ-Xd2d8-`,
  ka = `_7zvFUI6bX2k-`,
  Aa = `uacZ-90MOII-`,
  ja = `k9Sm1n-4mwI-`,
  Ma = `EE0MOLi31qY-`,
  Na = `_7GE4TR2MB3I-`,
  Pa = `pQYV6KivA1I-`,
  Fa = `pEu8vzuL1UY-`,
  Ia = `ntDKWvpd0tk-`,
  La = `m9RGLw-x46M-`;
function Ra() {
  return Pn((e) => {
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
var za = (0, F.forwardRef)(function (e, t) {
    let { children: n, ...r } = e,
      i = Ra(),
      a = Et(i, t);
    return (0, P.jsx)(`div`, { ref: a, ...r, children: n });
  }),
  Ba = 2e3,
  Va = 500,
  Ha = 4e3,
  Ua = -1,
  Wa = F.createContext(void 0);
function Ga() {
  return (0, F.useContext)(Wa);
}
function Ka(e, t, n) {
  return (0, F.useMemo)(
    () => ({ m_bMenuVisible: e, m_fnSetMenuVisible: t, m_refMenuLayer: n }),
    [e, t, n],
  );
}
function qa() {
  let e = Ga();
  return e ? e.m_bMenuVisible : !1;
}
function Ja() {
  let e = Ga();
  Ct(e, `Missing controls context`);
  let t = e.m_fnSetMenuVisible;
  return ((0, F.useEffect)(() => (t(!0), () => t(!1)), [t]), e.m_refMenuLayer);
}
function Ya(e, t) {
  let [n, r] = Qa(e);
  return [n || t, r];
}
function Xa(e) {
  return e.pointerType == `touch` ? Ha : Ba;
}
function Za() {
  return Va;
}
function Qa(e) {
  let [t, n] = to(),
    r = (0, F.useRef)(void 0),
    i = (0, F.useRef)(!1),
    a = (0, F.useRef)({ element: void 0, bKeepControls: !1 }),
    o = (0, F.useCallback)(
      (e) => {
        if (e.target == a.current.element) return;
        let t = $a(e);
        a.current = { element: e.target, bKeepControls: t };
      },
      [a],
    ),
    s = (0, F.useCallback)(
      (e) => {
        a.current.bKeepControls || i.current ? n(!0, 0) : n(!0, e);
      },
      [a, i, n],
    );
  (so(e),
    no(
      e,
      (0, F.useCallback)(
        (e) => {
          ((i.current = e), s(Ba));
        },
        [i, s],
      ),
    ),
    ro(
      e,
      (0, F.useCallback)(() => {
        s(Ba);
      }, [s]),
    ));
  let c = (0, F.useCallback)(
      (e) => {
        e.pointerType != `touch` && (o(e), s(Xa(e)));
      },
      [s, o],
    ),
    l = (0, F.useCallback)(
      (e) => {
        e.pointerType != `touch` && (o(e), s(Xa(e)));
      },
      [o, s],
    ),
    u = (0, F.useCallback)(
      (e) => {
        e.pointerType != `touch` &&
          ((a.current = { element: void 0, bKeepControls: !1 }), s(Za()));
      },
      [a, s],
    ),
    d = (0, F.useCallback)(
      (e) => {
        r.current = e.currentTarget;
      },
      [r],
    ),
    f = (0, F.useCallback)(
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
      onPointerUp: (0, F.useCallback)(
        (e) => {
          let t = r.current;
          ((r.current = void 0), e.currentTarget == t && s(Xa(e)));
        },
        [s],
      ),
      onPointerCancel: f,
    },
  ];
}
function $a(e) {
  let t = e.target,
    n = e.currentTarget;
  for (; t && t != n;) {
    if (t.dataset?.keepcontrols == `true`) return !0;
    t = t.parentElement;
  }
  return !1;
}
function eo(e) {
  let t = (0, F.useRef)(Ua);
  return {
    onPointerDown: (0, F.useCallback)(
      (e) => {
        (e.pointerType !== `mouse` || e.button == 0) &&
          (e.currentTarget.setPointerCapture(e.pointerId),
          (t.current = e.pointerId));
      },
      [t],
    ),
    onPointerCancel: (0, F.useCallback)(
      (e) => {
        t.current == e.pointerId && (t.current = Ua);
      },
      [t],
    ),
    onPointerUp: (0, F.useCallback)(
      (n) => {
        if (t.current != n.pointerId) return;
        (n.currentTarget.releasePointerCapture(n.pointerId), (t.current = Ua));
        let r = n.currentTarget.getBoundingClientRect(),
          { clientX: i, clientY: a } = n;
        i >= r.left && i <= r.right && a >= r.top && a <= r.bottom && e(n);
      },
      [t, e],
    ),
  };
}
function to() {
  let [e, t] = (0, F.useState)(!1),
    n = (0, F.useRef)(void 0),
    r = (0, F.useCallback)(
      (e, r) => {
        ((n.current &&= (window.clearTimeout(n.current), void 0)),
          t(e),
          e && r != 0 && (n.current = window.setTimeout(() => t(!1), r)));
      },
      [t],
    );
  return (
    (0, F.useEffect)(
      () => () => {
        n.current && window.clearTimeout(n.current);
      },
      [],
    ),
    [e, r]
  );
}
function no(e, t) {
  let n = (0, F.useRef)(!0),
    r = so(e);
  (0, F.useEffect)(() => {
    let e = n.current;
    ((n.current = !1), (!e || r) && t(r));
  }, [r, t, n]);
}
function ro(e, t) {
  let r = (0, F.useRef)(!0),
    i = n(() => e.GetMuted());
  (0, F.useEffect)(() => {
    let e = r.current;
    ((r.current = !1), !e && t());
  }, [i, t, r]);
}
function io(e) {
  let [t, r] = n(() => [e.GetMuted(), e.GetVolume()]);
  return [
    t,
    r,
    (0, F.useCallback)(
      (t) => {
        (e.SetMute(!1), e.SetVolume(t));
      },
      [e],
    ),
    (0, F.useCallback)(() => e.SetMute(!t), [t, e]),
  ];
}
function ao(e) {
  return n(() => [
    e.GetPlaybackTime(),
    e.GetTimelineDuration(),
    e.GetBufferedEndTime(),
  ]);
}
function oo(e) {
  return n(() => e.GetFailureReason());
}
function so(e) {
  return n(() => e.IsPaused());
}
function co(e) {
  return (0, F.useCallback)(() => {
    e.TogglePlayPause();
  }, [e]);
}
function lo(e, t) {
  (0, F.useEffect)(() => {
    let n = a(() => {
      let n = e.GetMaxVideoDimensions();
      t(n ? { nWidth: n.nWidth, nHeight: n.nHeight } : null);
    });
    return () => n();
  }, [e, t]);
}
function uo(e) {
  return n(() => e.HasPlaybackStarted());
}
function fo(e) {
  return n(() => ({
    bHasCaptions: e.HasCaptions(),
    bShowingCaption: e.IsShowingCaption(),
  }));
}
var po = `cOcEiRe-dIg-`,
  mo = `QkF4JCVWpWw-`,
  ho = `_8RH876Wgr7A-`,
  go = `b0G5PgYKHAM-`,
  _o = `_68B-8ItOIlc-`,
  vo = `GsDewiltMCM-`,
  yo = `BffT7IQWKYg-`,
  bo = `aejFKWIp7Dg-`,
  xo = `eBjRkRA8NpA-`,
  So = `RrXwg35xzWc-`,
  Co = `_98b2uQrBfN4-`,
  wo = `LCeQJ5hJTnk-`,
  To = `OPuK3adv80Y-`,
  Eo = `qFZtjvdCOxo-`,
  Do = `vzX4l4uGgUg-`,
  Oo = `HOEA4Jz0kQU-`,
  ko = `AAuicaihzn0-`,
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
async function Ao(e) {
  if (L[e]) return await L[e]();
}
var R = ir(Ao);
function jo(e) {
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
var Mo = `12px`,
  No = `LzRinklSJ-4-`,
  Po = `_2uk-hbrhKFI-`,
  Fo = `Y9S-qDK8XPE-`,
  Io = 4,
  Lo = parseInt(Mo);
function Ro(e) {
  let { refButton: t, onClose: n, scroll: r, children: i } = e,
    a = (0, F.useRef)(null),
    [o, s] = (0, F.useState)({ nLeft: 0, nTop: 0 }),
    c = Ja(),
    l = Pn(
      (e) => {
        if (((a.current = e), !e)) return;
        let r = (r) => {
          let i = Sn(e, r.target),
            a = Sn(t.current, r.target);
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
    ((0, F.useLayoutEffect)(() => {
      if (!a.current || !t.current || !c.current) return;
      let e = a.current.getBoundingClientRect(),
        n = c.current.getBoundingClientRect(),
        r = t.current.getBoundingClientRect(),
        i = n.right - n.left,
        o = r.right - r.left,
        l = r.left - n.left + o / 2,
        u = e.right - e.left,
        d = En(l - u / 2, 0 + Io, i - u - Io),
        f = e.bottom - e.top,
        p = r.top - Lo - f - n.top;
      s({ nLeft: d, nTop: p });
    }, [a, t, c]),
    !c.current || !i)
  )
    return null;
  let u = { left: o.nLeft, top: o.nTop },
    d = j(No, !!r && `kaHR0KlvcO4-`),
    f = (0, P.jsx)(`div`, {
      ref: l,
      style: u,
      className: d,
      role: `menu`,
      children: i,
    });
  return sr.createPortal(f, c.current);
}
function zo(e) {
  return (0, P.jsx)(`div`, { className: Fo, role: `separator` });
}
function Bo(e) {
  let { onClick: t, checked: n, children: r } = e,
    [i, a] = dn(),
    o = j(Po, n && `vi2dzrdIGJY-`),
    s = `#2d73ff`,
    c = `#00ccff`;
  return (
    i && ((s = `#eeeeee`), (c = `#ffffff`)),
    (0, P.jsxs)(`div`, {
      className: o,
      role: `menuitemcheckbox`,
      "aria-checked": n,
      tabIndex: 0,
      onClick: t,
      onKeyDown: (e) => {
        (e.key === `Enter` || e.key === ` `) && (e.preventDefault(), t());
      },
      ...a,
      children: [r, n && (0, P.jsx)(sn, { color: s, highlightColor: c })],
    })
  );
}
function Vo(e) {
  let { player: t, refButton: n, onClose: r } = e,
    i = fa(),
    a = t.GetVideoRepresentations().map((e) => {
      let n = () => {
          (t.SetVideoRepresentation(e), r());
        },
        i = Uo(e);
      return (0, P.jsx)(
        Bo,
        { onClick: n, checked: e.selected, children: i },
        e.id,
      );
    }),
    o = a.length > 1,
    s = !!i.m_fnSetAutoplayEnabled,
    c = o || !s;
  return (0, P.jsxs)(Ro, {
    refButton: n,
    onClose: r,
    children: [
      c && a,
      s && c && (0, P.jsx)(zo, {}),
      s && (0, P.jsx)(Ho, { onClose: r }),
    ],
  });
}
function Ho(e) {
  let { onClose: t } = e,
    n = fa(),
    r = n.m_bAutoplayEnabled == 1,
    i = (0, F.useCallback)(() => {
      (n.m_fnSetAutoplayEnabled && n.m_fnSetAutoplayEnabled(!r), t());
    }, [r, n, t]);
  return (
    F.use(R.Ready()),
    (0, P.jsx)(Bo, {
      onClick: i,
      checked: r,
      children: R.Localize(`#StoreTrailer_AutoPlayVideos`),
    })
  );
}
function Uo(e) {
  return yt(e)
    ? R.Localize(`#TrailerPlayer_Quality_Auto`)
    : e.height == 2160
      ? `2160p (4k)`
      : `${e.height}p`;
}
function Wo(e) {
  let { player: t, refButton: n, onClose: r } = e,
    i = jt(N.LANGUAGE),
    a = (0, F.useMemo)(() => {
      let e = [...t.GetCaptionRepresentations()],
        n = e.findIndex((e) => e.m_eLanguage == i);
      return (n > 0 && Ut(e, n, 0), e);
    }, [i, t]),
    o = [];
  for (let e of a)
    (o.push(
      (0, P.jsx)(
        Bo,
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
      e.m_eLanguage == i && o.push((0, P.jsx)(zo, {})));
  return o.length == 0
    ? null
    : (0, P.jsx)(Ro, { refButton: n, onClose: r, scroll: !0, children: o });
}
var Go = 4,
  Ko = 130,
  qo = F.forwardRef(function (e, t) {
    let {
        tooltip: n,
        onActivate: r,
        size: i,
        children: a,
        disableTooltip: o,
      } = e,
      s = qa(),
      c = eo(r);
    return (0, P.jsx)(An, {
      toolTipContent: n,
      direction: `top`,
      usePointerEvents: !0,
      bDisabled: s || o,
      children: (0, P.jsx)(`div`, {
        ref: t,
        className: po,
        ...c,
        "data-keepcontrols": !0,
        children: a,
      }),
    });
  });
function Jo(e) {
  let { player: t } = e,
    [n, r] = ao(t),
    i = $n(n, !1),
    a = $n(r, !1);
  return (0, P.jsxs)(`div`, {
    className: mo,
    children: [
      (0, P.jsx)(`span`, { children: i }),
      (0, P.jsx)(`span`, { className: ho, children: `/` }),
      (0, P.jsx)(`span`, { children: a }),
    ],
  });
}
function Yo(e) {
  let t = wa(),
    n = Ta(t, `theater`);
  if (!t || !t.bSupportsTheater) return null;
  F.use(R.Ready());
  let r = t.strMode == `theater`,
    i = r ? (0, P.jsx)(gt, {}) : (0, P.jsx)(vt, {}),
    a = R.Localize(
      r
        ? `#TrailerPlayer_ExitTheater_Tooltip`
        : `#TrailerPlayer_EnterTheater_Tooltip`,
    );
  return (0, P.jsx)(qo, { onActivate: n, tooltip: a, children: i });
}
function Xo(e) {
  let t = wa(),
    n = Ta(t, `fullscreen`);
  if (!t || !t.bSupportsFullscreen) return null;
  F.use(R.Ready());
  let r = t.strMode == `fullscreen`,
    i = r ? (0, P.jsx)(qn, {}) : (0, P.jsx)(ft, {}),
    a = R.Localize(
      r
        ? `#TrailerPlayer_ExitFullScreen_Tooltip`
        : `#TrailerPlayer_FullScreen_Tooltip`,
    );
  return (0, P.jsx)(qo, { onActivate: n, tooltip: a, children: i });
}
function Zo(e) {
  let { player: t } = e,
    [n, r] = (0, F.useState)(!1),
    i = (0, F.useCallback)(() => r(!1), [r]),
    a = (0, F.useRef)(null),
    o = Rt(),
    s = (0, F.useCallback)(() => {
      r((e) => !e);
    }, [r]),
    c = j(go, n && `cXAaD-hLPZ0-`);
  return (
    F.use(R.Ready()),
    (0, P.jsxs)(P.Fragment, {
      children: [
        (0, P.jsx)(qo, {
          ref: a,
          onActivate: s,
          tooltip: R.Localize(`#TrailerPlayer_Settings_Tooltip`),
          disableTooltip: o,
          children: (0, P.jsx)(nn, { className: c }),
        }),
        n && (0, P.jsx)(Vo, { player: t, refButton: a, onClose: i }),
      ],
    })
  );
}
function Qo(e) {
  let { player: t } = e,
    [n, r] = (0, F.useState)(!1),
    i = (0, F.useCallback)(() => r(!1), [r]),
    a = (0, F.useRef)(null),
    { bHasCaptions: o, bShowingCaption: s } = fo(t),
    c = (0, F.useCallback)(() => {
      s ? t.DisableCaptions() : r((e) => !e);
    }, [r, t, s]);
  return (
    F.use(R.Ready()),
    o
      ? (0, P.jsxs)(P.Fragment, {
          children: [
            (0, P.jsxs)(qo, {
              ref: a,
              onActivate: c,
              tooltip: R.Localize(`#TrailerPlayer_Captions_Tooltip`),
              children: [s && (0, P.jsx)(jn, {}), !s && (0, P.jsx)(Yn, {})],
            }),
            n && (0, P.jsx)(Wo, { player: t, refButton: a, onClose: i }),
          ],
        })
      : null
  );
}
function $o(e) {
  let { player: t, showHoverThumb: n, onTouchSeek: r } = e;
  F.use(R.Ready());
  let i = (0, F.useRef)(null),
    [a, o, s] = ao(t),
    [c, l] = is(t, r),
    u = es();
  qa() && (l = null);
  let d = ns(t);
  l || (d = void 0);
  let f = { display: `none` };
  l && ((f.left = l.nTickOffset), (f.display = `block`));
  let p = Vn(a, 0, o, 0, 100),
    m = Vn(s, 0, o, 0, 100),
    h = { width: `${p.toFixed(1)}%` },
    g = { width: `${m.toFixed(1)}%` },
    _ = (e) => {
      e.key === `Home`
        ? (e.preventDefault(), t.Seek(0))
        : e.key === `End` &&
          (e.preventDefault(), t.Seek(t.GetTimelineDuration()));
    },
    v = j(_o, l && `OXlEV5w6w1E-`);
  return (0, P.jsxs)(`div`, {
    ref: u,
    className: v,
    "data-keepcontrols": !!l,
    role: `slider`,
    tabIndex: 0,
    "aria-label": R.Localize(`#TrailerPlayer_Seek_Label`),
    "aria-valuemin": 0,
    "aria-valuemax": Math.round(o),
    "aria-valuenow": Math.round(a),
    "aria-valuetext": `${$n(a, !1)} / ${$n(o, !1)}`,
    onClick: d,
    onKeyDown: _,
    onPointerMove: c.onPointerMove,
    onPointerLeave: c.onPointerLeave,
    onPointerDown: c.onPointerDown,
    onLostPointerCapture: c.onLostPointerCapture,
    children: [
      (0, P.jsxs)(`div`, {
        ref: i,
        className: vo,
        onPointerEnter: c.onPointerEnter,
        children: [
          (0, P.jsx)(`div`, { className: j(yo, bo), style: g }),
          (0, P.jsx)(`div`, { className: j(yo, xo), style: h }),
          (0, P.jsx)(`div`, { className: j(So), style: f }),
        ],
      }),
      (0, P.jsx)(ts, { refTimeline: i, hoverState: l, showHoverThumb: n }),
    ],
  });
}
function es() {
  return Pn((e) => {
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
function ts(e) {
  let { refTimeline: t, hoverState: n, showHoverThumb: r } = e,
    i = (0, F.useRef)(null),
    [a, o] = (0, F.useState)({ nHoverLeft: 0, bFitsInParent: !1 });
  if (
    ((0, F.useLayoutEffect)(() => {
      if (!n || !i.current || !t.current) return;
      let e = t.current.getBoundingClientRect(),
        r = i.current.getBoundingClientRect(),
        a = e.right - e.left,
        s = r.right - r.left,
        c = En(n.nTickOffset - s / 2, 0 + Go, a - s - Go),
        l = Tt(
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
    let e = Ko / l.nThumbnailHeight;
    c = {
      width: `${l.nThumbnailWidth * e}px`,
      height: `${l.nThumbnailHeight * e}px`,
      backgroundImage: `url(${l.strTileURL})`,
      backgroundPosition: `-${l.x * e}px -${l.y * e}px`,
      backgroundSize: `${l.nImageWidth * e}px ${l.nImageHeight * e}px`,
      backgroundRepeat: `no-repeat`,
    };
  }
  return (0, P.jsxs)(`div`, {
    ref: i,
    style: s,
    className: Co,
    children: [
      !!l && (0, P.jsx)(`div`, { style: c, className: `nCXGrQlbkbg-` }),
      (0, P.jsx)(`span`, {
        className: wo,
        children: it(n.nPlaybackSeconds, !0),
      }),
    ],
  });
}
function ns(e) {
  return (0, F.useCallback)(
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
function rs(e, t, n) {
  let r = n - t.left,
    i = t.right - t.left;
  r = En(r, 0, i);
  let a = r / i,
    o = Math.floor(e.GetTimelineDuration() * a),
    s = e.GetThumbnail(o);
  return s ? { nTickOffset: r, nPlaybackSeconds: o, thumbnail: s } : null;
}
function is(e, t) {
  let [n, r] = (0, F.useState)(null),
    i = (0, F.useRef)(null),
    a = (0, F.useRef)(null);
  return [
    {
      onPointerEnter: (0, F.useCallback)(
        (t) => {
          if (t.pointerType != `mouse` && t.pointerType != `pen`) return;
          i.current = t.currentTarget;
          let n = rs(e, i.current.getBoundingClientRect(), t.clientX);
          r(n);
        },
        [i, r, e],
      ),
      onPointerMove: (0, F.useCallback)(
        (n) => {
          let o = i.current;
          if (((o ||= a.current), !o)) return;
          let s = rs(e, o.getBoundingClientRect(), n.clientX);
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
      onPointerLeave: (0, F.useCallback)(
        (e) => {
          i.current && ((i.current = null), r((e) => null));
        },
        [r],
      ),
      onPointerDown: (0, F.useCallback)(
        (n) => {
          ((a.current = n.currentTarget),
            a.current.setPointerCapture(n.pointerId),
            (document.body.style.userSelect = `none`));
          let i = rs(e, a.current.getBoundingClientRect(), n.clientX);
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
      onLostPointerCapture: (0, F.useCallback)(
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
function as(e) {
  let { player: t } = e,
    n = oo(t);
  F.use(R.Ready());
  let r = ``;
  return (
    n == ht.UnsupportedMediaType
      ? (r = R.Localize(`#TrailerPlayer_Error_UnsupportedCodec`))
      : n != ht.Invalid && (r = R.Localize(`#TrailerPlayer_Error_Playback`)),
    r
      ? (0, P.jsx)(`div`, {
          className: To,
          children: (0, P.jsx)(`span`, { children: r }),
        })
      : null
  );
}
function os(e) {
  let { player: t } = e,
    [n, r, i, a] = io(t);
  F.use(R.Ready());
  let o = Rt(),
    s = n ? (0, P.jsx)(Dt, {}) : (0, P.jsx)(Pt, {}),
    c = R.Localize(
      n ? `#TrailerPlayer_Unmute_Tooltip` : `#TrailerPlayer_Mute_Tooltip`,
    );
  return (0, P.jsx)(qo, {
    onActivate: a,
    tooltip: c,
    disableTooltip: o,
    children: s,
  });
}
function ss(e) {
  let { player: t } = e,
    n = so(t);
  F.use(R.Ready());
  let r = n ? (0, P.jsx)(pt, {}) : (0, P.jsx)(mt, {}),
    i = R.Localize(
      n ? `#TrailerPlayer_Play_Tooltip` : `#TrailerPlayer_Pause_Tooltip`,
    ),
    a = co(t);
  return (0, P.jsx)(qo, { onActivate: a, tooltip: i, children: r });
}
function cs(e) {
  let { category: t, title: n } = e,
    r = jo(t);
  return (0, P.jsxs)(`div`, {
    className: Eo,
    children: [
      (0, P.jsx)(`span`, { className: Do, children: r }),
      (0, P.jsx)(`span`, { className: Oo }),
      (0, P.jsx)(`span`, { className: ko, children: n }),
    ],
  });
}
function ls(e, t, n) {
  let r = uo(t),
    [i, a] = (0, F.useState)(``),
    o = (0, F.useRef)(0);
  ((0, F.useEffect)(() => {
    r &&
      !n &&
      i == `` &&
      (a(`active`), (o.current = window.setTimeout(() => a(`complete`), 4e3)));
  }, [r, n, i, o, a]),
    (0, F.useEffect)(() => {
      n && (a(`complete`), window.clearTimeout(o.current));
    }, [n]),
    (0, F.useEffect)(() => () => window.clearTimeout(o.current), []));
  let s = (0, F.useRef)(!1);
  return (
    i == `complete` && !n && (s.current = !0),
    e == `once` && s.current ? !1 : i == `active` || n
  );
}
var us = 200,
  ds = 5e3;
function fs(e) {
  let { player: t, category: n, title: r, focus: i } = e,
    a = (0, F.useRef)(null),
    o = (0, F.useRef)(null),
    [s, c] = Ya(t, !1),
    [l, u] = (0, F.useState)(!1),
    d = Ka(l, u, a);
  s ||= l;
  let f = ps(t),
    p = Nt(!!i),
    m = j(Oa, s && `YnJEGhfB0wI-`);
  return (0, P.jsx)(Wa.Provider, {
    value: d,
    children: (0, P.jsxs)(`div`, {
      ref: p,
      className: m,
      ...c,
      onKeyDown: f,
      tabIndex: 0,
      children: [
        (0, P.jsxs)(`div`, {
          className: ka,
          children: [
            (0, P.jsx)(gs, { player: t, enabled: s && !l }),
            (0, P.jsx)(vs, {}),
            (0, P.jsxs)(za, {
              ref: o,
              className: Ma,
              children: [
                (0, P.jsx)($o, { player: t, showHoverThumb: !0 }),
                (0, P.jsxs)(`div`, {
                  className: Na,
                  children: [
                    (0, P.jsxs)(`div`, {
                      className: Pa,
                      children: [
                        (0, P.jsx)(ss, { player: t }),
                        (0, P.jsx)(ys, { player: t, refControlsHover: o }),
                        (0, P.jsx)(Jo, { player: t }),
                      ],
                    }),
                    (0, P.jsxs)(`div`, {
                      className: Fa,
                      children: [
                        (0, P.jsx)(Qo, { player: t }),
                        (0, P.jsx)(Zo, { player: t }),
                        (0, P.jsx)(Yo, {}),
                        (0, P.jsx)(Xo, {}),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
        (0, P.jsx)(hs, {
          player: t,
          controlsVisible: s,
          category: n,
          title: r,
        }),
        (0, P.jsx)(`div`, { ref: a, className: La }),
      ],
    }),
  });
}
function ps(e) {
  let t = Ta(wa(), `fullscreen`);
  return (0, F.useCallback)(
    (n) => {
      n.repeat ||
        (n.code == `Space`
          ? (e.TogglePlayPause(), n.preventDefault())
          : n.code == `ArrowLeft`
            ? e.SeekRelative(-5)
            : n.code == `ArrowRight`
              ? e.SeekRelative(ds / 1e3)
              : n.key == `f` || n.key == `F`
                ? (t(), n.preventDefault())
                : (n.key == `m` || n.key == `M`) &&
                  (e.SetMute(!e.GetMuted()), n.preventDefault()));
    },
    [e, t],
  );
}
function ms(e, t) {
  let n = (0, F.useRef)(null),
    r = (0, F.useRef)(1),
    i = (0, F.useRef)(0),
    [a, o] = (0, F.useState)([]),
    s = (0, F.useCallback)(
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
            : (i.current = window.setTimeout(l, us))
          : l();
      },
      [n, i, e, o, t],
    ),
    c = (0, F.useCallback)(
      (e) => {
        o((t) => t.filter((t) => t.nID != e));
      },
      [o],
    );
  return (
    (0, F.useEffect)(
      () => () => {
        (window.clearTimeout(i.current), (i.current = 0));
      },
      [i],
    ),
    { refBackground: n, inputEvents: eo(s), clickEvents: a, fnRemoveEvent: c }
  );
}
function hs(e) {
  let { player: t, controlsVisible: n, category: r, title: i } = e,
    a = ls(`once`, t, n);
  if (r == 0 || !i) return null;
  let o = j(ja, a && `YnJEGhfB0wI-`);
  return (0, P.jsx)(`div`, {
    className: o,
    children: (0, P.jsx)(cs, { category: r, title: i }),
  });
}
function gs(e) {
  let { player: t, enabled: n } = e,
    {
      refBackground: r,
      inputEvents: i,
      clickEvents: a,
      fnRemoveEvent: o,
    } = ms(t, Ta(wa(), `fullscreen`)),
    s = j(Ea, n && `T3UUyZ88ees-`);
  return (0, P.jsx)(`div`, {
    ref: r,
    className: s,
    ...i,
    children: a.map((e) =>
      (0, P.jsx)(_s, { event: e, removeEvent: o }, `icon_${e.nID}`),
    ),
  });
}
function _s(e) {
  let { event: t, removeEvent: n } = e,
    r = t.nID,
    i = (0, F.useCallback)(() => {
      n(r);
    }, [r, n]),
    a = null;
  return (
    t.eState == ma.Play
      ? (a = (0, P.jsx)(pt, {}))
      : t.eState == ma.Pause && (a = (0, P.jsx)(mt, {})),
    (0, P.jsx)(`div`, { className: Da, onAnimationEnd: i, children: a })
  );
}
function vs(e) {
  return (0, P.jsx)(`div`, { className: Aa });
}
function ys(e) {
  let { player: t, refControlsHover: n } = e,
    [r, i, a, o] = io(t),
    [s, c] = bs(n),
    l;
  l =
    r || i === 0
      ? (0, P.jsx)(Dt, {})
      : i < 0.3
        ? (0, P.jsx)(Qt, {})
        : i < 0.6
          ? (0, P.jsx)(Ln, {})
          : (0, P.jsx)(Pt, {});
  let u = R.Localize(
    r ? `#TrailerPlayer_Unmute_Tooltip` : `#TrailerPlayer_Mute_Tooltip`,
  );
  return (0, P.jsxs)(`div`, {
    className: Ia,
    onMouseEnter: c,
    "data-keepcontrols": !0,
    children: [
      (0, P.jsx)(qo, { onActivate: o, tooltip: u, children: l }),
      s &&
        (0, P.jsx)(`div`, {
          className: `KiYQJsCfGxI-`,
          children: (0, P.jsx)(Xt, {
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
function bs(e) {
  let [t, n] = (0, F.useState)(!1),
    r = (0, F.useCallback)(() => n(!0), [n]);
  return (
    cn(e, `mouseleave`, (e) => {
      e.target == e.currentTarget && n(!1);
    }),
    [t, r]
  );
}
var xs = `WRCisr6uZYw-`,
  Ss = `gbdFcNy5G4k-`,
  Cs = `lX5nIJvBefY-`,
  ws = `iAXbsgjjZHI-`,
  Ts = `-EEbXf-3XVE-`,
  Es = `iFREa-vsmpo-`,
  Ds = `AP1io-MKcDs-`,
  Os = `Bxu-c02i-fA-`,
  ks = `pYxY-oYjIxc-`,
  As = `xbX-APAH9aY-`,
  js = `RjlRnmjZiYM-`,
  Ms = 3e3,
  Ns = 1e3;
function Ps(e) {
  let { player: t, category: n, title: r } = e,
    i = (0, F.useRef)(null),
    [a, o] = Fs(i, t, !1),
    s = (0, F.useRef)(null),
    [c, l] = (0, F.useState)(!1),
    u = Ka(c, l, s);
  a ||= c;
  let [d, f] = Bs(t),
    p = j(Ss, a && `CjbQpCvOpk4-`),
    m = j(Es, !!d && `X3KS6LYOx9o-`);
  return (0, P.jsx)(Wa.Provider, {
    value: u,
    children: (0, P.jsxs)(`div`, {
      className: xs,
      ...o,
      children: [
        (0, P.jsxs)(`div`, {
          ref: i,
          className: p,
          children: [
            (0, P.jsx)(zs, { thumbnail: d }),
            (0, P.jsx)(Rs, {}),
            (0, P.jsx)(`div`, {
              className: m,
              children: (0, P.jsx)(Vs, { player: t }),
            }),
            (0, P.jsxs)(`div`, {
              className: Os,
              children: [
                (0, P.jsx)($o, {
                  player: t,
                  onTouchSeek: f,
                  showHoverThumb: !1,
                }),
                (0, P.jsxs)(`div`, {
                  className: ks,
                  children: [
                    (0, P.jsx)(`div`, {
                      className: As,
                      children: (0, P.jsx)(Jo, { player: t }),
                    }),
                    (0, P.jsxs)(`div`, {
                      className: js,
                      children: [
                        (0, P.jsx)(os, { player: t }),
                        (0, P.jsx)(Qo, { player: t }),
                        (0, P.jsx)(Zo, { player: t }),
                        (0, P.jsx)(Xo, {}),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
        (0, P.jsx)(Ls, {
          player: t,
          controlsVisible: a,
          category: n,
          title: r,
        }),
        (0, P.jsx)(`div`, { ref: s, className: void 0 }),
      ],
    }),
  });
}
function Fs(e, t, n) {
  let [r, i] = Is(e, t);
  return ((r ||= n), [r, i]);
}
function Is(e, t) {
  let [n, r] = to(),
    i = (0, F.useRef)(null),
    a = (0, F.useRef)(!0),
    o = so(t);
  return (
    (0, F.useEffect)(() => {
      let e = a.current;
      ((a.current = !1), (!e || o) && r(!0, o ? 0 : Ns));
    }, [o, r, a]),
    [
      n,
      {
        onPointerDown: (0, F.useCallback)(
          (e) => {
            i.current = e.target;
          },
          [i],
        ),
        onPointerCancel: (0, F.useCallback)(
          (e) => {
            i.current = null;
          },
          [i],
        ),
        onPointerUp: (0, F.useCallback)(
          (t) => {
            let a = i.current;
            if (((i.current = null), a == null)) return;
            let s = o ? 0 : Ms;
            t.target != a || e.current != a ? r(!0, s) : r(!n, s);
          },
          [r, e, o, n],
        ),
      },
    ]
  );
}
function Ls(e) {
  let { player: t, controlsVisible: n, category: r, title: i } = e,
    a = ls(`standard`, t, n);
  if (r == 0 || !i) return null;
  let o = j(Ts, a && !n && `lwGDx-ob6f4-`, n && `FEfadjF0-XY-`);
  return (0, P.jsx)(`div`, {
    className: o,
    children: (0, P.jsx)(cs, { category: r, title: i }),
  });
}
function Rs(e) {
  return (0, P.jsx)(`div`, { className: Cs });
}
function zs(e) {
  let { thumbnail: t } = e,
    [n, r] = (0, F.useState)(null),
    i = (0, F.useCallback)(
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
  return (0, P.jsx)(`div`, {
    ref: i,
    className: ws,
    children: (0, P.jsx)(`div`, { style: a, className: void 0 }),
  });
}
function Bs(e) {
  let [t, n] = (0, F.useState)(null),
    r = (0, F.useRef)(!1),
    i = (0, F.useRef)(null);
  return [
    t,
    F.useCallback(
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
function Vs(e) {
  let { player: t } = e,
    n = so(t),
    r = eo(co(t)),
    i = n ? (0, P.jsx)(pt, {}) : (0, P.jsx)(mt, {});
  return (0, P.jsx)(`div`, { className: Ds, ...r, children: i });
}
var Hs = `_3uW6UUMmrCg-`,
  Us = `fqgqcMMEHV0-`,
  Ws = `_6koTzpHyyWw-`,
  Gs = `wz7DrfLBweo-`,
  Ks = `qHxUvsFtfPA-`,
  qs = `Mq-yAxjkoj4-`,
  Js = `v15xRo4R128-`,
  Ys = `_5mPY672VSPM-`,
  Xs = `rlgvACT4pJc-`,
  Zs = 3e3,
  Qs = 1500;
function $s(e) {
  let { player: t, category: n, title: r } = e,
    [i, a] = ec(t, !1),
    o = so(t),
    s = tc(t, a),
    c = co(t),
    [l, u, d, f] = io(t),
    p = (0, F.useCallback)(() => {
      (f(), a());
    }, [f, a]),
    m = (0, F.useCallback)(
      (e) => {
        !t.IsPaused() && e.currentTarget == e.target && t.TogglePlayPause();
      },
      [t],
    ),
    h = (0, F.useRef)(null),
    [g, _] = (0, F.useState)(!1),
    v = Ka(g, _, h),
    y = l ? `#TrailerPlayer_Unmute_Tooltip` : `#TrailerPlayer_Mute_Tooltip`,
    b = o ? `#TrailerPlayer_Play_Tooltip` : `#TrailerPlayer_Pause_Tooltip`,
    x = j(Us, i && `wXx6UBVpmP0-`);
  return (0, P.jsx)(Wa.Provider, {
    value: v,
    children: (0, P.jsxs)(un, {
      className: Hs,
      focusable: !0,
      onClick: m,
      onOKActionDescription: R.Localize(b),
      onOKButton: c,
      onSecondaryButton: p,
      onSecondaryActionDescription: R.Localize(y),
      onButtonDown: s,
      children: [
        (0, P.jsxs)(`div`, {
          className: x,
          children: [
            (0, P.jsx)(rc, {}),
            (0, P.jsxs)(`div`, {
              className: Ks,
              children: [
                (0, P.jsx)($o, { player: t, showHoverThumb: !1 }),
                (0, P.jsxs)(`div`, {
                  className: qs,
                  children: [
                    (0, P.jsxs)(`div`, {
                      className: Js,
                      children: [
                        (0, P.jsx)(ss, { player: t }),
                        (0, P.jsx)(Jo, { player: t }),
                      ],
                    }),
                    (0, P.jsx)(`div`, {
                      className: Ys,
                      children: (0, P.jsx)(os, { player: t }),
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
        (0, P.jsx)(nc, {
          player: t,
          controlsVisible: i,
          category: n,
          title: r,
        }),
        (0, P.jsx)(`div`, { ref: h, className: void 0 }),
      ],
    }),
  });
}
function ec(e, t) {
  let [n, r] = to(),
    i = (0, F.useRef)(!0),
    a = so(e);
  return (
    (0, F.useEffect)(() => {
      let e = i.current;
      ((i.current = !1), (!e || a) && r(!0, a ? 0 : Qs));
    }, [a, r, i]),
    [
      n,
      (0, F.useCallback)(() => {
        r(!0, Zs);
      }, [r]),
    ]
  );
}
function tc(e, t) {
  return (0, F.useCallback)(
    (n) => {
      if (n.detail.button == _n.TRIGGER_LEFT && e) {
        let r = Math.max(0, e.GetPlaybackTime() - 10);
        (e.Seek(r), t(), n.preventDefault(), n.stopPropagation());
      } else if (n.detail.button == _n.TRIGGER_RIGHT && e) {
        let r = Math.min(e.GetTimelineDuration(), e.GetPlaybackTime() + 10);
        (e.Seek(r), t(), n.preventDefault(), n.stopPropagation());
      }
    },
    [e, t],
  );
}
function nc(e) {
  let { player: t, controlsVisible: n, category: r, title: i } = e,
    a = ls(`standard`, t, n);
  if (r == 0 || !i) return null;
  let o = j(Ws, a && `wXx6UBVpmP0-`);
  return (0, P.jsx)(`div`, {
    className: o,
    children: (0, P.jsx)(`div`, {
      className: Gs,
      children: (0, P.jsx)(cs, { category: r, title: i }),
    }),
  });
}
function rc(e) {
  return (0, P.jsx)(`div`, { className: Xs });
}
var ic = 500,
  ac = `responsive_menu_ignore_touch`;
function oc(e) {
  return wa()
    ? (0, P.jsx)(F.Suspense, {
        children: (0, P.jsx)(sc, { ...e, localContext: !1 }),
      })
    : (0, P.jsx)(F.Suspense, {
        children: (0, P.jsx)(Ca, {
          iosVideoFallback: !0,
          supportsTheater: !1,
          supportsFullscreen: !0,
          children: (0, P.jsx)(sc, { ...e, localContext: !0 }),
        }),
      });
}
function sc(e) {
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
  let [b, x] = ha(r, i, a, g, l, u, d);
  (cc(t, x), ga(x, !!_));
  let [ee, S] = lc(x),
    C = wa(),
    te = v && C ? C.refFullscreen : null,
    ne = Et(ee, te),
    re = _a(x, !!s),
    ie = re ? void 0 : b,
    w = {};
  S && ((w.width = `${S.nWidth}px`), (w.height = `${S.nHeight}px`));
  let ae = n(() => x.IsBuffering());
  (F.useEffect(() => {
    ae || (c && c());
  }, [ae, c]),
    F.use(R.Ready()));
  let oe = j(oa, ac);
  return (0, P.jsxs)(`div`, {
    ref: ne,
    className: oe,
    "data-trailer-player": !0,
    children: [
      (0, P.jsx)(`video`, {
        ref: ie,
        style: w,
        controls: !1,
        playsInline: !0,
        "aria-label": p,
        crossOrigin: `anonymous`,
      }),
      (0, P.jsx)(uc, { player: x, uiMode: f, category: h, title: m, focus: y }),
      (0, P.jsx)(dc, { player: x }),
      !re && (0, P.jsx)(fc, { player: x, screenshot: o }),
      !re && (0, P.jsx)(as, { player: x }),
    ],
  });
}
function cc(e, t) {
  (0, F.useImperativeHandle)(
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
function lc(e) {
  let t = (0, F.useRef)(null),
    n = (0, F.useRef)(null),
    r = (0, F.useRef)(null),
    i = zn(),
    a = (0, F.useCallback)(() => {
      let e = n.current,
        a = t.current;
      if (!e || !a) return;
      let [o, s] = er(a.nWidth, a.nHeight, e.nWidth, e.nHeight);
      ((o = e.nWidth - o < 2 ? e.nWidth : Math.ceil(o)),
        (s = e.nHeight - s < 2 ? e.nHeight : Math.ceil(s)));
      let c = r.current;
      (c && c.nWidth == o && c.nHeight == s) ||
        ((r.current = { nWidth: o, nHeight: s }), i());
    }, [t, n, r, i]);
  lo(
    e,
    (0, F.useCallback)(
      (e) => {
        ((t.current = e), a());
      },
      [t, a],
    ),
  );
  let o = (0, F.useCallback)(
    (e) => {
      ((n.current = {
        nWidth: e.contentRect.width,
        nHeight: e.contentRect.height,
      }),
        a());
    },
    [n, a],
  );
  return [Fn(o), r.current];
}
function uc(e) {
  let { player: t, uiMode: n, category: r, title: i, focus: a } = e,
    o = mn(),
    s = Rt();
  return (
    (n && n != `auto`) || (n = Ht() || s ? `touch` : o ? `gamepad` : `desktop`),
    n == `touch`
      ? (0, P.jsx)(Ps, { player: t, category: r, title: i })
      : n == `gamepad`
        ? (0, P.jsx)($s, { player: t, category: r, title: i })
        : (0, P.jsx)(fs, { player: t, category: r, title: i, focus: a })
  );
}
function dc(e) {
  let { player: t } = e,
    [r, i] = (0, F.useState)(`norender`),
    a = n(() => t.IsBuffering());
  ((0, F.useEffect)(() => {
    if (!a) return;
    let e = window.setTimeout(() => i(`fadein`), 1e3);
    return () => {
      e && window.clearTimeout(e);
    };
  }, [a, i]),
    (0, F.useEffect)(() => {
      if (a) return;
      i(`fadeout`);
      let e = window.setTimeout(() => i(`norender`), 300);
      return () => window.clearTimeout(e);
    }, [a, i]));
  let o = r != `norender`,
    s = j(sa, r == `fadein` && `ZxF0VUYsuGU-`);
  return (0, P.jsx)(`div`, {
    className: s,
    children: o && (0, P.jsx)(Ce, { size: `large`, position: `center` }),
  });
}
function fc(e) {
  let { player: t, screenshot: r } = e,
    i = n(() => t.GetUserInputNeeded()),
    a = On(i, ic),
    [o, s] = (0, F.useState)(!1),
    c = F.useCallback(() => {
      (t.UserInputReceived(), s(!0));
    }, [t]);
  if (
    (F.useEffect(() => {
      if (!o) return;
      let e = setTimeout(() => s(!1), 500);
      return () => clearTimeout(e);
    }, [o]),
    !a)
  )
    return null;
  F.use(R.Ready());
  let l = {};
  return (
    r && (l.backgroundImage = `url('${r}')`),
    (0, P.jsx)(`div`, {
      style: l,
      className: ca,
      role: `button`,
      tabIndex: 0,
      "aria-label": R.Localize(`#TrailerPlayer_Play_Tooltip`),
      onClick: c,
      onKeyDown: (e) => {
        (e.key === `Enter` || e.key === ` `) && (e.preventDefault(), c());
      },
      children: (0, P.jsx)(`div`, {
        className: j(la, o && `_5fVtqw5G7SE-`),
        children: (0, P.jsx)(pt, {}),
      }),
    })
  );
}
var pc = `v87a6zGhXmo-`,
  mc = `XkrNZp-zaXw-`;
function hc(...e) {
  return e.join(` `);
}
var gc = `_7OxSOadMubQ-`,
  _c = `_5tpsR11QFTo-`,
  vc = `_4av218OCtYs-`,
  yc = `RylL--hTWB0-`,
  bc = `mGOBKozFlf0-`,
  xc = `kTZDgZ5dX-8-`,
  Sc = `WDTUiOfZjRM-`,
  Cc = `bgTVZST3FaE-`,
  wc = `B4zxAgrjjQU-`,
  Tc = `ZQJlDRLSD2I-`,
  Ec = `NxfxOoNRnJc-`,
  Dc = `_6hGeFUDe5X0-`,
  Oc = `rs5MCL6BI2A-`,
  kc = `iRWZX4LtE-Q-`,
  Ac = `_5yccD-xlOTc-`;
function jc(e) {
  let { name: t, trailerCategory: n, trailerDisplay: r, mouseOver: i } = e,
    [a, o] = F.useState(!1);
  if (
    (F.useEffect(() => {
      r != 0 && o(!0);
    }, [r]),
    F.useEffect(() => {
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
  let s = r == 1 ? tr.Localize(`#StoreTrailer_Title_TrailerPreview`) : jo(n);
  return (0, P.jsx)(`div`, {
    className: j({ [Oc]: !0, [Ac]: a }),
    children: tr.LocalizeReact(
      `#StoreTrailer_Title_Combiner`,
      (0, P.jsx)(`span`, { className: kc, children: s }),
      t,
    ),
  });
}
function Mc(e) {
  let { id: t, bPopOutTrailerPlayback: n } = e,
    { data: r } = rr(t),
    i = nt(t),
    { data: a } = M(t),
    [o, s] = (0, F.useState)(!1),
    [c, l] = (0, F.useState)(!1),
    u = Wn(),
    d = r?.highlights?.filter((e) => !u || e.all_ages),
    f = d && d?.length > 0 ? d[0] : void 0,
    p = F.useCallback(() => {
      f && (n ? l(!0) : s((e) => !e));
    }, [f, n]);
  if (!a)
    return (0, P.jsx)(`div`, {
      className: j(_c, gc),
      children: (0, P.jsx)(Ce, { size: `medium` }),
    });
  let m = f
    ? (0, P.jsx)(Rc, { trailer: f, bPlayVideo: o, fnTogglePlayTrailer: p })
    : null;
  return !f && !i?.length
    ? null
    : (0, P.jsxs)(`div`, {
        className: j(_c, gc),
        children: [
          (0, P.jsx)(Nc, {
            elFeaturedInCenter: m,
            trailer: f,
            id: t,
            name: a.name || ``,
          }),
          n
            ? (0, P.jsx)(Fc, { id: t, bShowModal: c, hideModal: () => l(!1) })
            : (0, P.jsx)(Pc, {
                name: a.name || ``,
                trailer: f,
                bPlayVideo: o,
                fnTogglePlayTrailer: p,
                bControls: !0,
              }),
        ],
      });
}
function Nc(e) {
  let {
      elFeaturedInCenter: t,
      id: n,
      name: r,
      trailer: i,
      featureElementclassName: a,
      bUseTrailerAsFirstThumb: o,
      bNoScreenShotModals: s,
    } = e,
    [c, l] = F.useState(void 0),
    [u, d] = x(),
    f = nt(n),
    p = (0, F.useRef)(null),
    [m, h] = (0, F.useState)(0);
  if (!n) return null;
  let g = t || (c !== void 0 && c !== -1) ? c : 0,
    _ = [],
    v = [];
  if (
    (o &&
      i &&
      (_.push(
        (0, P.jsx)(
          Rc,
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
        (0, P.jsx)(
          Pc,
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
        let t = rt(e, `thumb`),
          i = rt(e, `600x338`),
          a = _.length;
        (_.push(
          (0, P.jsx)(
            `div`,
            {
              className: j({ [Sc]: !0, [xc]: !s }),
              onMouseEnter: () => l(a),
              children: s
                ? (0, P.jsx)(`img`, { src: t, alt: r })
                : (0, P.jsx)(`button`, {
                    type: `button`,
                    className: Cc,
                    onClick: () => {
                      let e = [...(f || [])];
                      if (e.length > 0) {
                        for (let t = 0; t < n; ++t) {
                          let t = e.shift();
                          t && e.push(t);
                        }
                        u(e.map((e) => rt(e, `full`)));
                      }
                    },
                    children: (0, P.jsx)(`img`, { src: t, alt: r }),
                  }),
            },
            n + `_small_` + t,
          ),
        ),
          v.push(
            (0, P.jsx)(
              `div`,
              {
                className: bc,
                children: (0, P.jsx)(`img`, { src: i, alt: r }),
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
  return (0, P.jsxs)(P.Fragment, {
    children: [
      d,
      (0, P.jsx)(`div`, {
        className: a || `_4av218OCtYs-`,
        children:
          t && (g === -1 || g === void 0)
            ? (0, P.jsx)(P.Fragment, { children: t })
            : (0, P.jsx)(P.Fragment, { children: g !== void 0 && v[g] }),
      }),
      y.length > 0 &&
        (0, P.jsxs)(`div`, {
          className: `zPYR9--wLLQ-`,
          onMouseLeave: () => l(-1),
          children: [
            y,
            b.map((e, t) =>
              (0, P.jsx)(
                `div`,
                { className: `WDTUiOfZjRM-` },
                `app_${In(n)}_${t}`,
              ),
            ),
          ],
        }),
    ],
  });
}
function Pc(e) {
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
    ((0, F.useEffect)(() => {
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
  let c = j(Ec, a && `B4zxAgrjjQU-`);
  return (0, P.jsxs)(`div`, {
    className: c,
    onClick: o,
    role: `presentation`,
    children: [
      (0, P.jsx)(jc, {
        name: n,
        trailerCategory: r.trailer_category,
        trailerDisplay: 1,
        mouseOver: !1,
      }),
      !!(a && r.microtrailer) &&
        (0, P.jsx)(`video`, {
          className: `YL-tCU7ggsU-`,
          ref: t,
          controls: i,
          autoPlay: !0,
          loop: !0,
          muted: !0,
          poster: s != null && s > 0 ? void 0 : r.screenshot_full,
          children: r.microtrailer?.map((e) =>
            N.IN_CLIENT && e.type == `video/mp4`
              ? null
              : (0, P.jsx)(
                  `source`,
                  { src: ar(r, e.filename || ``), type: e.type },
                  e.filename,
                ),
          ),
        }),
      i &&
        (0, P.jsx)(`button`, {
          type: `button`,
          className: `wrm1TrwYv0M-`,
          "aria-label": O(`#Button_Close`),
          children: (0, P.jsx)(kn, {}),
        }),
    ],
  });
}
function Fc(e) {
  return e.bShowModal ? (0, P.jsx)(Ic, { ...e }) : null;
}
function Ic(e) {
  let { id: t, bShowModal: n, trailerBaseID: r, hideModal: i } = e,
    { data: a } = M(t),
    o = pn(t),
    s = (0, F.useMemo)(() => {
      if (o && o.length != 0) {
        if (r) {
          let e = o.find((e) => e.trailer_base_id == r);
          if (e) return e;
        }
        return o[0];
      }
    }, [o, r]),
    c = F.useId(),
    l = F.useId(),
    {
      rgDashTrailers: u,
      rgHlsTrailers: d,
      strCaptionManufest: f,
      strScreenshot: p,
    } = (0, F.useMemo)(() => {
      if (!s)
        return {
          rgDashTrailers: [],
          rgHlsTrailers: [],
          strCaptionManufest: ``,
          strScreenshot: ``,
        };
      let { rgDashTrailers: e, rgHlsTrailers: t } = At(s);
      return {
        rgDashTrailers: e,
        rgHlsTrailers: t,
        strCaptionManufest: Gt(s),
        strScreenshot: rn(s),
      };
    }, [s]);
  return !s || !s.adaptive_trailers || u.length == 0
    ? null
    : (0, P.jsx)(Bt, {
        active: n,
        children: (0, P.jsxs)(zt, {
          "aria-labelledby": hc(c, l),
          bAllowFullSize: !0,
          bOKDisabled: !0,
          closeModal: i,
          children: [
            (0, P.jsx)(`div`, {
              className: Dc,
              children: (0, P.jsx)(oc, {
                dashManifests: u,
                hlsManifest: d[0] || ``,
                screenshot: p,
                altText: s.trailer_name,
                muteWhenAutoplayBlocked: !0,
                captionManifest: f,
              }),
            }),
            (0, P.jsx)(`div`, {
              id: c,
              style: { display: `none` },
              children: a?.name || ``,
            }),
            (0, P.jsx)(`div`, {
              id: l,
              style: { display: `none` },
              children: s.trailer_name,
            }),
          ],
        }),
      });
}
function Lc(e) {
  let { appid: t, trailerBaseID: n, bShowModal: r, hideModal: i } = e,
    a = (0, F.useMemo)(() => ({ appid: t }), [t]);
  return (0, P.jsx)(Fc, {
    id: a,
    trailerBaseID: n,
    bShowModal: r,
    hideModal: i,
  });
}
function Rc(e) {
  let {
    trailer: t,
    fnTogglePlayTrailer: n,
    bPlayVideo: r,
    onMouseEnter: i,
    onMouseLeave: a,
  } = e;
  return (0, P.jsxs)(`div`, {
    className: j({ [yc]: !r, [wc]: r, [Sc]: !0 }),
    onClick: n,
    onMouseEnter: i,
    onMouseLeave: a,
    role: `presentation`,
    children: [
      (0, P.jsx)(`img`, { src: rn(t), alt: t.trailer_name }),
      (0, P.jsx)(`button`, {
        type: `button`,
        className: Tc,
        "aria-label": O(`#Playback_Play_Tooltip`),
        children: (0, P.jsx)(Xn, {}),
      }),
    ],
  });
}
var zc = (function (e) {
  return (
    (e.k_TrailerAsButton = `button`),
    (e.k_TrailerAsPill = `pill`),
    (e.k_TrailerAsFull = `full`),
    (e.k_TrailerAsPoster = `poster`),
    (e.k_TrailerAsMicro = `micro`),
    e
  );
})({});
function Bc(e) {
  let {
      embedStyle: t,
      appid: n,
      color: r,
      bgcolor: i,
      children: a,
      trailerBaseID: o,
      subtitles: s,
    } = e,
    [c, l] = (0, F.useState)(!1),
    u = (0, F.useMemo)(() => ({ appid: n }), [n]);
  switch (t) {
    case `button`:
    case `pill`:
      return (0, P.jsxs)(P.Fragment, {
        children: [
          (0, P.jsxs)(`button`, {
            type: `button`,
            className: j({ [pc]: t == `pill`, [mc]: t == `button` }),
            onClick: () => l(!0),
            style: { color: r, backgroundColor: i },
            children: [(0, P.jsx)(Xn, {}), a || O(`#EventEmail_WatchNow`)],
          }),
          (0, P.jsx)(Fc, {
            id: u,
            bShowModal: c,
            trailerBaseID: o,
            hideModal: () => l(!1),
          }),
        ],
      });
    default:
    case `full`:
      return (0, P.jsx)(Vc, { ...e });
  }
}
function Vc(e) {
  let { appid: t, trailerBaseID: n } = e,
    r = ge(t),
    { data: i } = M(r),
    [a, o] = (0, F.useState)(() =>
      !t || !n ? O(`#TrailerPlayer_ID_NotProvided`) : null,
    ),
    s = pn(r),
    c = (0, F.useMemo)(
      () => (s ? s.find((e) => e.trailer_base_id === n) : null),
      [s, n],
    );
  return (
    (0, F.useEffect)(() => {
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
        ? (0, P.jsx)(`div`, { className: de, children: a })
        : null
      : c
        ? (0, P.jsx)(Hc, { trailerToPlay: c })
        : (0, P.jsx)(Ce, { string: O(`#Loading`), size: `small` })
  );
}
function Hc(e) {
  let { trailerToPlay: t } = e,
    {
      rgDashTrailers: n,
      rgHlsTrailers: r,
      strCaptionManufest: i,
    } = (0, F.useMemo)(() => {
      let { rgDashTrailers: e, rgHlsTrailers: n } = At(t);
      return { rgDashTrailers: e, rgHlsTrailers: n, strCaptionManufest: Gt(t) };
    }, [t]);
  return n?.length == 0
    ? null
    : (0, P.jsx)(`div`, {
        className: Dc,
        children: (0, P.jsx)(oc, {
          dashManifests: n || [],
          hlsManifest: (r.length > 0 && r?.[0]) || ``,
          screenshot: rn(t),
          altText: t.trailer_name,
          muteWhenAutoplayBlocked: !0,
          captionManifest: i,
        }),
      });
}
function Uc(e, t) {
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
function Wc(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? Uc(Object(n), !0).forEach(function (t) {
          V(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : Uc(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function z(e, t) {
  if (!(e instanceof t)) throw TypeError(`Cannot call a class as a function`);
}
function Gc(e, t) {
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
    t && Gc(e.prototype, t),
    n && Gc(e, n),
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
    t && qc(e, t));
}
function Kc(e) {
  return (Kc = Object.setPrototypeOf
    ? Object.getPrototypeOf.bind()
    : function (e) {
        return e.__proto__ || Object.getPrototypeOf(e);
      })(e);
}
function qc(e, t) {
  return (qc = Object.setPrototypeOf
    ? Object.setPrototypeOf.bind()
    : function (e, t) {
        return ((e.__proto__ = t), e);
      })(e, t);
}
function Jc() {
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
function Yc(e, t) {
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
    i = Yc(e, t);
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
function Xc(e, t) {
  if (t && (typeof t == `object` || typeof t == `function`)) return t;
  if (t !== void 0)
    throw TypeError(`Derived constructors may only return object or undefined`);
  return G(e);
}
function K(e) {
  var t = Jc();
  return function () {
    var n,
      r = Kc(e);
    if (t) {
      var i = Kc(this).constructor;
      n = Reflect.construct(r, arguments, i);
    } else n = r.apply(this, arguments);
    return Xc(this, n);
  };
}
function Zc(e) {
  return Qc(e) || $c(e) || el(e) || nl();
}
function Qc(e) {
  if (Array.isArray(e)) return tl(e);
}
function $c(e) {
  if (
    (typeof Symbol < `u` && e[Symbol.iterator] != null) ||
    e[`@@iterator`] != null
  )
    return Array.from(e);
}
function el(e, t) {
  if (e) {
    if (typeof e == `string`) return tl(e, t);
    var n = Object.prototype.toString.call(e).slice(8, -1);
    return (
      n === `Object` && e.constructor && (n = e.constructor.name),
      n === `Map` || n === `Set`
        ? Array.from(e)
        : n === `Arguments` ||
            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
          ? tl(e, t)
          : void 0
    );
  }
}
function tl(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function nl() {
  throw TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function rl(e, t) {
  return ((t = { exports: {} }), e(t, t.exports), t.exports);
}
function il() {}
function al() {}
function q(e) {
  return e
    .map(function (e) {
      return !1 === e ? null : e;
    })
    .join(` `)
    .replace(/\s+/g, ` `)
    .trim();
}
function ol(e, t) {
  return ((100 / e) * t) / t;
}
function sl(e, t) {
  return (100 * e) / t;
}
function J(e) {
  return `${e}%`;
}
function cl(e, t, n) {
  if (e === t) return !0;
  var r = Q[Il(e)],
    i = Q[Il(t)];
  return !(!r || r !== i) && r(e, t, n);
}
function ll(e) {
  return function (t, n, r) {
    if (!r) return e(t, n, []);
    for (var i, a = r.length; (i = r[--a]);)
      if (i[0] === t && i[1] === n) return !0;
    return e(t, n, r);
  };
}
function ul(e, t, n) {
  var r = e.length;
  if (r !== t.length) return !1;
  for (n.push([e, t]); r--;) if (!cl(e[r], t[r], n)) return !1;
  return !0;
}
function dl(e, t, n) {
  if (typeof e.equal == `function`) return (n.push([e, t]), e.equal(t, n));
  var r = fl(e),
    i = fl(t),
    a = r.length;
  if (a !== i.length) return !1;
  for (r.sort(), i.sort(); a--;) if (r[a] !== i[a]) return !1;
  for (n.push([e, t]), a = r.length; a--;) {
    var o = r[a];
    if (!cl(e[o], t[o], n)) return !1;
  }
  return !0;
}
function fl(e) {
  var t = [];
  for (var n in e) n !== `constructor` && t.push(n);
  return t;
}
function pl(e) {
  return !!e && typeof e == `object`;
}
function ml(e) {
  var t = Object.prototype.toString.call(e);
  return t === `[object RegExp]` || t === `[object Date]` || hl(e);
}
function hl(e) {
  return e.$$typeof === zl;
}
function gl(e) {
  return Array.isArray(e) ? [] : {};
}
function _l(e, t) {
  return !1 !== t.clone && t.isMergeableObject(e) ? Tl(gl(e), e, t) : e;
}
function vl(e, t, n) {
  return e.concat(t).map(function (e) {
    return _l(e, n);
  });
}
function yl(e, t) {
  if (!t.customMerge) return Tl;
  var n = t.customMerge(e);
  return typeof n == `function` ? n : Tl;
}
function bl(e) {
  return Object.getOwnPropertySymbols
    ? Object.getOwnPropertySymbols(e).filter(function (t) {
        return Object.propertyIsEnumerable.call(e, t);
      })
    : [];
}
function xl(e) {
  return Object.keys(e).concat(bl(e));
}
function Sl(e, t) {
  try {
    return t in e;
  } catch {
    return !1;
  }
}
function Cl(e, t) {
  return (
    Sl(e, t) &&
    !(
      Object.hasOwnProperty.call(e, t) && Object.propertyIsEnumerable.call(e, t)
    )
  );
}
function wl(e, t, n) {
  var r = {};
  return (
    n.isMergeableObject(e) &&
      xl(e).forEach(function (t) {
        r[t] = _l(e[t], n);
      }),
    xl(t).forEach(function (i) {
      Cl(e, i) ||
        (r[i] =
          Sl(e, i) && n.isMergeableObject(t[i])
            ? yl(i, n)(e[i], t[i], n)
            : _l(t[i], n));
    }),
    r
  );
}
function Tl(e, t, n) {
  (((n ||= {}).arrayMerge = n.arrayMerge || vl),
    (n.isMergeableObject = n.isMergeableObject || Rl),
    (n.cloneUnlessOtherwiseSpecified = _l));
  var r = Array.isArray(t);
  return r === Array.isArray(e)
    ? r
      ? n.arrayMerge(e, t, n)
      : wl(e, t, n)
    : _l(t, n);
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
          (a.state = t(Wc({}, n.state))),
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
              return !Ll(t, this.state) || !Ll(e, this.props);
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
              this.setState(t(Wc({}, this.context.state)));
            },
          },
          {
            key: `render`,
            value: function () {
              var t = this,
                n = this.props,
                r = n.children,
                i = W(n, Jl),
                a = Bl(this.state, i, Ml);
              return F.createElement(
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
    })(F.Component);
  return (
    V(n, `contextType`, Vl),
    V(n, `propTypes`, { children: Z.children }),
    V(n, `defaultProps`, { children: null }),
    n
  );
}
var El = `SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED`;
al.resetWarningCache = il;
var Dl = function () {
    function e(e, t, n, r, i, a) {
      if (a !== El) {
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
      checkPropTypes: al,
      resetWarningCache: il,
    };
    return ((n.PropTypes = n), n);
  },
  X = rl(function (e) {
    e.exports = Dl();
  }),
  Ol = `loading`,
  kl = `success`,
  Al = `error`,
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
  jl = function (e) {
    var t = e.min,
      n = e.max,
      r = e.x;
    return Math.min(n, Math.max(t, r));
  },
  Ml = {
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
  Nl = { buttonBack: `buttonBack___1mlaL` },
  Pl = [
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
  Fl = (function (e) {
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
                i = W(e, Pl),
                a = q([Nl.buttonBack, `carousel__back-button`, n]),
                o = t.setDisabled(
                  this.props.disabled,
                  this.props.currentSlide,
                  r,
                );
              return F.createElement(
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
  })(F.Component);
(V(Fl, `propTypes`, {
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
  V(Fl, `defaultProps`, {
    className: null,
    disabled: null,
    onClick: null,
    infinite: !1,
  }));
var Il = rl(function (e, t) {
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
Il.types;
var Q = {};
((Q.number = function (e, t) {
  return e !== e && t !== t;
}),
  (Q.function = function (e, t, n) {
    return (
      e.toString() === t.toString() &&
      Q.object(e, t, n) &&
      cl(e.prototype, t.prototype)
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
  (Q.arguments = Q[`bit-array`] = Q.array = ll(ul)),
  (Q.object = ll(dl)));
var Ll = cl,
  Rl = function (e) {
    return pl(e) && !ml(e);
  },
  zl =
    typeof Symbol == `function` && Symbol.for
      ? Symbol.for(`react.element`)
      : 60103;
Tl.all = function (e, t) {
  if (!Array.isArray(e)) throw Error(`first argument should be an array`);
  return e.reduce(function (e, n) {
    return Tl(e, n, t);
  }, {});
};
var Bl = Tl,
  Vl = F.createContext(),
  Hl = function e(t) {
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
  Ul = { masterSpinnerFinished: !1 },
  Wl = (function () {
    function e(t) {
      (z(this, e),
        (this.state = Hl(Bl(Ul, t, Ml))),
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
            ((this.state = Hl(Bl(this.state, e, Ml))),
              this.updateSubscribers(t));
          },
        },
        {
          key: `getStoreState`,
          value: function () {
            return Bl({}, this.state, Ml);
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
  Gl = [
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
  Kl = (function (e) {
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
        slideSize: ol(e.totalSlides, e.visibleSlides),
        slideTraySize: sl(e.totalSlides, e.visibleSlides),
        step: e.step,
        dragStep: e.dragStep,
        totalSlides: e.totalSlides,
        touchEnabled: e.touchEnabled,
        dragEnabled: e.dragEnabled,
        visibleSlides: e.visibleSlides,
        infinite: e.infinite,
        isIntrinsicHeight: e.isIntrinsicHeight,
      };
      return ((r.carouselStore = new Wl(i)), r);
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
                ((n.slideSize = ol(
                  this.props.totalSlides,
                  this.props.visibleSlides,
                )),
                (n.slideTraySize = sl(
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
                W(e, Gl)),
              r = q([`carousel`, this.props.className]);
            return F.createElement(
              t,
              H({ className: r }, n),
              F.createElement(
                Vl.Provider,
                { value: this.carouselStore },
                this.props.children,
              ),
            );
          },
        },
      ]),
      t
    );
  })(F.Component),
  ql =
    (V(Kl, `propTypes`, {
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
    V(Kl, `defaultProps`, {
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
    Kl);
Vl.Consumer;
var Jl = [`children`],
  Yl = Y(Fl, function (e) {
    return {
      currentSlide: e.currentSlide,
      step: e.step,
      totalSlides: e.totalSlides,
      visibleSlides: e.visibleSlides,
      infinite: e.infinite,
    };
  }),
  Xl = { buttonFirst: `buttonFirst___2rhFr` },
  Zl = [
    `carouselStore`,
    `className`,
    `currentSlide`,
    `disabled`,
    `onClick`,
    `totalSlides`,
  ],
  Ql = (function (e) {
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
              i = (e.onClick, e.totalSlides, W(e, Zl)),
              a = q([Xl.buttonFirst, `carousel__first-button`, t]),
              o = r === null ? n === 0 : r;
            return F.createElement(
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
  })(F.Component);
Y(
  (V(Ql, `propTypes`, {
    carouselStore: X.object.isRequired,
    children: Z.children.isRequired,
    className: X.string,
    currentSlide: X.number.isRequired,
    disabled: X.bool,
    onClick: X.func,
    totalSlides: X.number.isRequired,
  }),
  V(Ql, `defaultProps`, { className: null, disabled: null, onClick: null }),
  Ql),
  function (e) {
    return { currentSlide: e.currentSlide, totalSlides: e.totalSlides };
  },
);
var $l = { buttonLast: `buttonLast___2yuh0` },
  eu = [
    `carouselStore`,
    `className`,
    `currentSlide`,
    `disabled`,
    `onClick`,
    `totalSlides`,
    `visibleSlides`,
  ],
  tu = (function (e) {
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
              o = W(e, eu),
              s = q([$l.buttonLast, `carousel__last-button`, t]),
              c = r === null ? n >= i - a : r;
            return F.createElement(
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
  })(F.Component);
Y(
  (V(tu, `propTypes`, {
    carouselStore: X.object.isRequired,
    children: Z.children.isRequired,
    className: X.string,
    currentSlide: X.number.isRequired,
    disabled: X.bool,
    onClick: X.func,
    totalSlides: X.number.isRequired,
    visibleSlides: X.number.isRequired,
  }),
  V(tu, `defaultProps`, { className: null, disabled: null, onClick: null }),
  tu),
  function (e) {
    return {
      currentSlide: e.currentSlide,
      totalSlides: e.totalSlides,
      visibleSlides: e.visibleSlides,
    };
  },
);
var nu = { buttonNext: `buttonNext___2mOCa` },
  ru = [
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
  iu = (function (e) {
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
                c = W(e, ru),
                l = q([nu.buttonNext, `carousel__next-button`, n]),
                u = t.setDisabled(i, r, o, a, s);
              return F.createElement(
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
  })(F.PureComponent),
  au = Y(
    (V(iu, `propTypes`, {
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
    V(iu, `defaultProps`, {
      className: null,
      disabled: null,
      onClick: null,
      infinite: !1,
    }),
    iu),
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
  ou = { buttonNext: `buttonNext___3Lm3s` },
  su = [
    `carouselStore`,
    `children`,
    `childrenPaused`,
    `childrenPlaying`,
    `className`,
    `isPlaying`,
    `onClick`,
  ],
  cu = (function (e) {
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
              a = (e.onClick, W(e, su)),
              o = q([ou.buttonNext, `carousel__play-button`, r]);
            return F.createElement(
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
  })(F.PureComponent);
Y(
  (V(cu, `propTypes`, {
    carouselStore: X.object.isRequired,
    children: X.node,
    childrenPaused: X.node,
    childrenPlaying: X.node,
    className: X.string,
    isPlaying: X.bool.isRequired,
    onClick: X.func,
  }),
  V(cu, `defaultProps`, {
    children: null,
    childrenPaused: null,
    childrenPlaying: null,
    className: null,
    onClick: null,
  }),
  cu),
  function (e) {
    return { isPlaying: e.isPlaying };
  },
);
var lu = { dot: `dot___3c3SI` },
  uu = [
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
  du = (function (e) {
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
              s = W(e, uu),
              c = a >= n && a < n + o,
              l = typeof i == `boolean` ? i : c,
              u = typeof r == `boolean` ? r : !0 === c,
              d = q([
                lu.dot,
                l && lu.dotSelected,
                `carousel__dot`,
                `carousel__dot--${a}`,
                l && `carousel__dot--selected`,
                t,
              ]);
            return F.createElement(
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
  })(F.Component),
  fu = Y(
    (V(du, `propTypes`, {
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
    V(du, `defaultProps`, {
      children: null,
      className: null,
      disabled: null,
      onClick: null,
      selected: null,
    }),
    du),
    function (e) {
      return {
        currentSlide: e.currentSlide,
        totalSlides: e.totalSlides,
        visibleSlides: e.visibleSlides,
      };
    },
  ),
  pu = {},
  mu = [`renderDots`],
  hu = [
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
  gu = (function (e) {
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
              return (s.renderDots, o(W(s, mu)));
            }
            for (var c = [], l = 0; l < n; l += 1) {
              var u = l >= t && l < t + r,
                d = a ? l === t : u,
                f = l >= n - r ? n - r : l;
              c.push(
                F.createElement(
                  fu,
                  { key: l, slide: f, selected: d, disabled: !!i && d },
                  F.createElement(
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
                W(e, hu)),
              i = q([pu.DotGroup, `carousel__dot-group`, n]);
            return F.createElement(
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
  })(F.Component);
Y(
  (V(gu, `propTypes`, {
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
  V(gu, `defaultProps`, {
    children: null,
    className: null,
    dotNumbers: !1,
    disableActiveDots: !0,
    showAsSelectedForCurrentSlideOnly: !1,
    renderDots: null,
  }),
  gu),
  function (e) {
    return {
      currentSlide: e.currentSlide,
      totalSlides: e.totalSlides,
      visibleSlides: e.visibleSlides,
    };
  },
);
var _u = { image: `image___xtQGH` },
  vu = [`src`, `alt`],
  yu = [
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
  bu = (function (e) {
    function t(e) {
      var r;
      return (
        z(this, t),
        (r = n.call(this, e)),
        (r.state = { imageStatus: Ol }),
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
                (this.setState({ imageStatus: Ol }),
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
              (this.setState({ imageStatus: kl }),
                this.props.hasMasterSpinner &&
                  this.props.carouselStore.masterSpinnerSuccess(this.props.src),
                this.props.onLoad && this.props.onLoad(e));
            },
          },
          {
            key: `handleImageError`,
            value: function (e) {
              (this.setState({ imageStatus: Al }),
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
                  _u.image,
                  _u.imageLoading,
                  `carousel__image`,
                  this.props.isBgImage && `carousel__image--with-background`,
                  `carousel__image--loading`,
                  this.props.className,
                ]);
              return F.createElement(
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
                  _u.image,
                  _u.imageError,
                  `carousel__image`,
                  this.props.isBgImage && `carousel__image--with-background`,
                  `carousel__image--error`,
                  this.props.className,
                ]);
              return F.createElement(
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
                  _u.image,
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
                  (o = W(e, vu)),
                  (a = H({}, n, {
                    backgroundImage: `url("${s}")`,
                    backgroundSize: `cover`,
                  })));
              }
              return F.createElement(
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
                  W(e, yu));
              switch (this.state.imageStatus) {
                case Ol:
                  return this.renderLoading(t);
                case kl:
                  return this.renderSuccess(t);
                case Al:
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
  })(F.Component);
(V(bu, `propTypes`, {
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
  V(bu, `defaultProps`, {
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
var xu = Y(bu, function (e) {
    return { hasMasterSpinner: e.hasMasterSpinner, orientation: e.orientation };
  }),
  Su = { spinner: `spinner___27VUp`, spin: `spin___S3UuE` },
  Cu = [`className`],
  wu = (function (e) {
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
              n = W(e, Cu),
              r = q([Su.spinner, `carousel__spinner`, t]);
            return F.createElement(`div`, H({ className: r }, n));
          },
        },
      ]),
      t
    );
  })(F.PureComponent),
  Tu =
    (V(wu, `propTypes`, { className: X.string }),
    V(wu, `defaultProps`, { className: null }),
    wu),
  Eu = {
    container: `container___2O72F`,
    overlay: `overlay___IV4qY`,
    hover: `hover___MYy31`,
    zoom: `zoom___3kqYk`,
    loading: `loading___1pvNI`,
    imageLoadingSpinnerContainer: `imageLoadingSpinnerContainer___3UIPD`,
  },
  Du = [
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
  Ou,
  ku = 2,
  Au = 3;
Y(
  ((Ou = (function (e) {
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
                this.setState({ isHovering: !0, scale: ku });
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
                (Zc(e.targetTouches).forEach(function (e) {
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
                var r = Zc(e.targetTouches)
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
                  s.distance = t.distanceBetweenTwoTouches(Wc({}, s));
                  var c = t.midpointBetweenTwoTouches(Wc({}, s));
                  ((s.cx = c.x), (s.cy = c.y));
                  var l = {
                    x1: r[0].clientX,
                    y1: r[0].clientY,
                    x2: r[1].clientX,
                    y2: r[1].clientY,
                  };
                  l.distance = t.distanceBetweenTwoTouches(Wc({}, l));
                  var u = t.midpointBetweenTwoTouches(Wc({}, l));
                  ((l.cx = u.x), (l.cy = u.y));
                  var d = J(
                      jl({
                        min: 0,
                        max: 100,
                        x: ((l.cx - i.left) / i.width) * 100,
                      }),
                    ),
                    f = J(
                      jl({
                        min: 0,
                        max: 100,
                        x: ((l.cy - i.top) / i.height) * 100,
                      }),
                    ),
                    p = function (e) {
                      return jl({
                        min: 1,
                        max: Au,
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
                (Zc(e.changedTouches).forEach(function (e) {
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
                return F.createElement(
                  `div`,
                  {
                    className: q([
                      Eu.imageLoadingSpinnerContainer,
                      `carousel__image-loading-spinner-container`,
                    ]),
                  },
                  e && e(),
                  !e && F.createElement(Tu, null),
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
                u = W(e, Du),
                d = q([Eu.container, i]),
                f = q([Eu.image, `carousel__zoom-image`, a]),
                p = q([
                  Eu.overlay,
                  `carousel__zoom-image-overlay`,
                  this.state.isHovering && Eu.hover,
                  this.state.isZooming && Eu.zoom,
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
                F.createElement(
                  l,
                  H({ className: d }, u),
                  F.createElement(
                    xu,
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
                  F.createElement(xu, {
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
  })(F.Component)),
  V(Ou, `propTypes`, {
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
  V(Ou, `defaultProps`, {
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
  Ou),
  function () {
    return {};
  },
);
var ju = {
    slide: `slide___3-Nqo`,
    slideHorizontal: `slideHorizontal___1NzNV`,
    slideInner: `slideInner___2mfX9`,
    focusRing: `focusRing___1airF`,
  },
  Mu = [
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
  Nu = (function (e) {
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
              ? F.createElement(`div`, {
                  className: [ju.focusRing, `carousel__slide-focus-ring`].join(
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
              g = W(t, Mu),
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
                ju.slide,
                u === `horizontal` && ju.slideHorizontal,
                `carousel__slide`,
                this.state.focused && `carousel__slide--focused`,
                b && a,
                b && `carousel__slide--visible`,
                !b && i,
                !b && `carousel__slide--hidden`,
                r,
              ]),
              ee = q([ju.slideInner, `carousel__inner-slide`, o]);
            return F.createElement(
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
              F.createElement(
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
  })(F.PureComponent),
  Pu = Y(
    (V(Nu, `propTypes`, {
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
    V(Nu, `defaultProps`, {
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
    Nu),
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
  Fu = (function () {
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
  Iu =
    `ariaLabel.carouselStore.children.className.classNameAnimation.classNameTray.classNameTrayWrap.currentSlide.disableAnimation.disableKeyboard.dragEnabled.hasMasterSpinner.interval.isPageScrollLocked.isPlaying.lockOnWindowScroll.masterSpinnerFinished.moveThreshold.naturalSlideHeight.naturalSlideWidth.onMasterSpinner.orientation.playDirection.privateUnDisableAnimation.slideSize.slideTraySize.spinner.style.totalSlides.touchEnabled.trayProps.trayTag.visibleSlides.isIntrinsicHeight`.split(
      `.`,
    ),
  Lu = [
    `dragStep`,
    `step`,
    `infinite`,
    `preventVerticalScrollOnTouch`,
    `preventingVerticalScroll`,
    `horizontalPixelThreshold`,
    `verticalPixelThreshold`,
  ],
  Ru = [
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
  zu = (function (e) {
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
              var e = new Fu();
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
                i = jl({ min: 0, max: r, x: this.props.currentSlide + n });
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
                  F.createElement(
                    `div`,
                    {
                      className: q([
                        $.masterSpinnerContainer,
                        `carousel__master-spinner-container`,
                      ]),
                    },
                    r && r(),
                    !r && F.createElement(Tu, null),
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
                x = W(t, Iu),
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
                  W(x, Lu)),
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
                  W(_, Ru));
              return F.createElement(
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
                F.createElement(
                  `div`,
                  { className: re, style: S },
                  F.createElement(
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
  })(F.Component),
  Bu = Y(
    (V(zu, `propTypes`, {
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
    V(zu, `defaultProps`, {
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
    zu),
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
  Vu = `HRbFcf6y6hE-`,
  Hu = `-ZUk3xT7ZlY-`,
  Uu = `KLUTL0g4Wbo-`,
  Wu = `glnkf1Fqlvc-`,
  Gu = `loez15u80yI-`,
  Ku = `_9ba2ib7ZRIQ-`,
  qu = `bTrailerCarouselAutoAdvance`,
  Ju,
  Yu = new Set();
function Xu() {
  if (Ju === void 0) {
    let e = It(qu);
    Ju = !e || e.toLowerCase() === `true`;
  }
  return Ju;
}
function Zu(e) {
  (Ft(qu, String(e), 3650), (Ju = e), Yu.forEach((e) => e()));
}
function Qu(e) {
  return (Yu.add(e), () => Yu.delete(e));
}
function $u() {
  return [F.useSyncExternalStore(Qu, Xu, () => !0), Zu];
}
function ed(e) {
  let [t, n] = $u();
  return (0, P.jsx)(`div`, {
    className: j(Gu, e.bPhoneOnly && `fvIP8xIxKbo-`),
    children: (0, P.jsx)(xn, {
      className: j(Ku, Wu),
      controlled: !0,
      checked: t,
      label: O(`#SaleTrailerCarousel_AutoAdvanceEnabled`),
      onChange: n,
    }),
  });
}
var td = 1e4;
function nd(e) {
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
    [l] = $u(),
    u = r === void 0 ? td : r,
    [d, f] = F.useState(u),
    p = o !== void 0,
    m = rd(o);
  (Qn(
    () => {
      let e = d - 30;
      e <= 0 ? (i(), f(u)) : f(Math.max(e, 0));
    },
    30,
    [u],
    a && l && !p && u > 0 && d > 0,
  ),
    F.useEffect(() => {
      f(u);
    }, [n, u, l]));
  let h = `${100 - (d / u) * 100}%`,
    g = !a || !l ? `off` : p ? `paused` : `running`;
  return (
    F.useEffect(() => {
      let e = c?.current;
      e &&
        (e.style.setProperty(`--auto-advance-ratio`, h),
        (e.dataset.autoAdvance = g));
    }, [c, h, g]),
    (0, P.jsxs)(`div`, {
      className: t,
      children: [
        (0, P.jsxs)(`div`, {
          className: j(Vu, (!a || !l) && `X8q-iPdWKKw-`, p && `_3E-10Et-w2o-`),
          children: [
            (0, P.jsx)(`div`, {
              className: Hu,
              children: !p || !m ? Zn(s, Math.ceil(d / 1e3)) : m,
            }),
            (0, P.jsx)(`div`, {
              className: Uu,
              style: { "--auto-advance-ratio": h },
            }),
          ],
        }),
        (0, P.jsx)(ed, {}),
      ],
    })
  );
}
function rd(e) {
  switch (e) {
    case 4:
      return O(`#SaleTrailerCarousel_AutoAdvanceVideoPaused`);
    case 3:
    case 5:
      return O(`#SaleTrailerCarousel_AutoAdvanceHover`);
  }
}
function id() {
  let [e, t] = F.useState(!1),
    [n, r] = F.useState(!1);
  F.useEffect(() => {
    let e = () => t(document.hidden);
    return (
      document.addEventListener(`visibilitychange`, e),
      () => document.removeEventListener(`visibilitychange`, e)
    );
  }, []);
  let i = F.useCallback((e) => r(!e.isIntersecting), []);
  return {
    bTabHidden: e,
    bOffscreen: n,
    refIntersection: kt(i, { threshold: 0.5 }),
  };
}
var ad = `_--jO3lLROzo-`,
  od = `DyOrE-LFQDQ-`,
  sd = `_538FwVlPb0E-`,
  cd = `bYSGIkS6GvM-`,
  ld = `eROFrrQM5Ew-`,
  ud = `bKYQmUBfOtY-`,
  dd = `Udbg33O1Kjs-`,
  fd = `ux4DPxJOkL8-`,
  pd = `-LFP33ltPBY-`,
  md = `_4uWRflget-8-`,
  hd = `IxjyotVSZiA-`,
  gd = `cD9zjaueru0-`,
  _d = `_6KPsWUgnjok-`,
  vd = `RiCuzM-PsMk-`,
  yd = `_8kxQAkw3gko-`,
  bd = `CKl3kyOE6XE-`,
  xd = `_4CFowarbZF0-`,
  Sd = `I5j74q712SQ-`,
  Cd = `FStnZRH332A-`,
  wd = `eqYBsdUkt5U-`,
  Td = 9;
function Ed(e, t) {
  let n = F.useRef(0);
  if (e <= Td)
    return {
      rgPills: Array.from({ length: e }, (e, t) => ({ nPage: t })),
      strClassName: Sd,
      bWindowed: !1,
      nPages: e,
      nSelectedPage: t,
    };
  let r = n.current;
  return (
    t < r ? (r = t) : t >= r + Td && (r = t - Td + 1),
    (r = Math.min(Math.max(r, 0), e - Td)),
    (n.current = r),
    {
      rgPills: Array.from({ length: Td }, (e, t) => ({ nPage: r + t })),
      strClassName: Sd,
      bWindowed: !0,
      nPages: e,
      nSelectedPage: t,
    }
  );
}
function Dd(e) {
  let { pillWindow: t, children: n } = e;
  return (0, P.jsxs)(`div`, {
    className: xd,
    children: [
      (0, P.jsx)(`div`, { className: t.strClassName, children: n }),
      t.bWindowed &&
        (0, P.jsx)(`span`, {
          className: `xAhUZDLR-Fs-`,
          children: O(
            `#Sale_Carousel_PageOfPages`,
            dt(t.nSelectedPage + 1),
            dt(t.nPages),
          ),
        }),
    ],
  });
}
function Od() {
  return Cd;
}
function kd(e) {
  let { bSelected: t, bCountdown: n } = e,
    r = t && n;
  return (0, P.jsx)(`span`, {
    className: j(wd, t && `bY2thn3lfUw-`, r && `D6a-33r-4xk-`),
    children: r && (0, P.jsx)(`span`, { className: `NItUkZKCFW8-` }),
  });
}
function Ad(e) {
  let { count: t, selectedIndex: n, fnNavigate: r, bCountdown: i } = e,
    a = Ed(t, n);
  return (0, P.jsx)(un, {
    "flow-children": `row`,
    className: j(bd, yd),
    children: (0, P.jsx)(Dd, {
      pillWindow: a,
      children: a.rgPills.map((e) =>
        (0, P.jsx)(
          `div`,
          {
            className: Od(),
            onClick: r ? () => r(e.nPage) : void 0,
            children: (0, P.jsx)(kd, {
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
var jd = `_1MsO62M-piw-`,
  Md = `QZKBcFqGSTo-`,
  Nd = 0.6;
function Pd(e, t, n) {
  let r = F.useRef(t);
  r.current = t;
  let i = !!t;
  F.useEffect(() => {
    if (!i || !e || typeof IntersectionObserver > `u`) return;
    let t = Array.from(e.children);
    if (!t.length) return;
    let n = Math.round(e.scrollLeft / e.clientWidth),
      a = new IntersectionObserver(
        (e) => {
          for (let i of e) {
            if (!i.isIntersecting || i.intersectionRatio < Nd) continue;
            let e = t.indexOf(i.target);
            e < 0 || e === n || ((n = e), r.current?.(e));
          }
        },
        { root: e, threshold: Nd },
      );
    for (let e of t) a.observe(e);
    return () => a.disconnect();
  }, [e, i, n]);
}
function Fd(e, t, n, r) {
  let i = e.getBoundingClientRect(),
    a = t.getBoundingClientRect();
  return n ? i.right - r - a.right : a.left - (i.left + r);
}
function Id(e) {
  return Array.from(e.children).filter((e) => e.getClientRects().length > 0);
}
var Ld = 10;
function Rd(e, t, n) {
  let [r, i] = F.useState(0),
    [a, o] = F.useState(t);
  return (
    F.useEffect(() => {
      if (!n || !e) return;
      let t = 0,
        r = () => {
          t = 0;
          let n = Id(e);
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
                  let n = Fd(e, t, c, l);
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
            Fd(e, t, c, l) <= Ld && (u = n);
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
      F.useCallback(
        (t) => {
          let n = e ? Id(e)[t] : void 0;
          if (!e || !n) return;
          let r = getComputedStyle(e),
            i = r.direction === `rtl`,
            a = Fd(e, n, i, parseFloat(r.scrollPaddingInlineStart) || 0);
          e.scrollBy({ left: i ? -a : a, behavior: `smooth` });
        },
        [e],
      ),
      a,
    ]
  );
}
function zd(e) {
  let { nSlideIndex: t, nStartingSlideIndex: n, ref: r, children: i } = e;
  return n === void 0
    ? i
    : (0, P.jsx)(`div`, { ref: t === n ? r : void 0, children: i });
}
function Bd(e) {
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
    l = F.useRef(null),
    u = F.useRef(null),
    d = mn(),
    f = F.Children.count(r),
    [p, m] = F.useState(null),
    h = F.useCallback((e) => {
      ((l.current = e), m(e));
    }, []);
  Pd(p, c, f);
  let g = F.useContext(w) && !d && f > 1,
    [_, v, y] = Rd(p, f, g);
  F.useLayoutEffect(() => {
    l.current &&
      u.current &&
      (l.current.scrollLeft +=
        u.current.getBoundingClientRect().left -
        l.current.getBoundingClientRect().left);
  }, [s]);
  let b = F.Children.map(r, (e, t) =>
      i
        ? (0, P.jsx)(ae, {
            rootMargin: `0px 50% 0px 50%`,
            horizontal: !0,
            placeholderWidth: a ?? 1,
            placeholderHeight: 1,
            holdGamepadFocus: d,
            children: (0, P.jsx)(zd, {
              nSlideIndex: t,
              nStartingSlideIndex: s,
              ref: u,
              children: e,
            }),
          })
        : (0, P.jsx)(zd, {
            nSlideIndex: t,
            nStartingSlideIndex: s,
            ref: u,
            children: e,
          }),
    ),
    x = (0, P.jsx)(un, {
      "flow-children": `row`,
      style: { gap: n ? n + `px` : void 0 },
      className: j(
        { SaleSectionCarouselPadding: t },
        `ScrollSnapCarousel`,
        `SaleSectionCarousel`,
        jd,
        g && `DE3YQ2XTqZE-`,
        e.className,
      ),
      ref: h,
      children: b,
    }),
    ee = g
      ? (0, P.jsxs)(`div`, {
          className: j(Md, `PillScrollRowCtn`),
          children: [
            x,
            (0, P.jsx)(Ad, { count: y, selectedIndex: _, fnNavigate: v }),
          ],
        })
      : x;
  return i
    ? (0, P.jsx)(ae, {
        rootMargin: `50% 0px 50% 0px`,
        horizontal: !1,
        placeholderWidth: 1,
        placeholderHeight: o ?? 1,
        children: ee,
      })
    : ee;
}
var Vd = e(r());
function Hd(e, t) {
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
function Ud(e) {
  let {
      eDirection: t,
      onNavIntent: n,
      className: r,
      style: i,
      children: a,
    } = e,
    o = F.useContext(Vl),
    s = F.useRef(n);
  s.current = n;
  let c = F.useRef(!1),
    l = F.useRef(!1),
    u = F.useCallback(() => {
      let e = Hd(o.state, t);
      e !== void 0 && s.current?.(e, t);
    }, [o, t]),
    d = !!n;
  F.useEffect(() => {
    if (!d) return;
    let e = o.state.currentSlide,
      t = () => {
        let t = o.state.currentSlide;
        t !== e && ((e = t), (c.current || l.current) && u());
      };
    return (o.subscribe(t), () => o.unsubscribe(t));
  }, [d, o, u]);
  let f = t === `next` ? au : Yl;
  return n
    ? (0, P.jsx)(f, {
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
    : (0, P.jsx)(f, {
        className: r,
        style: i,
        "aria-label": e[`aria-label`],
        children: a,
      });
}
var Wd = Y(
  class extends F.Component {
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
      return (0, P.jsxs)(`div`, {
        className: dd,
        children: [
          e &&
            (0, P.jsx)(Ud, {
              eDirection: `previous`,
              onNavIntent: r,
              className: j(`iqx2UWGqqKU-`, `oKffwUnx6co-`, `_--jO3lLROzo-`),
              children: (0, P.jsx)(kf, {
                arrowFill: t,
                arrowStyle: n,
                direction: `left`,
              }),
            }),
          (0, P.jsxs)(`div`, {
            className: md,
            children: [
              (0, P.jsx)(`div`, { className: hd }),
              (0, P.jsx)(`div`, {
                className: gd,
                style: { insetInlineStart: s + `%`, insetInlineEnd: c + `%` },
              }),
              (0, P.jsx)(`div`, {
                className: fd,
                style: { insetInlineStart: `0%`, width: l + `%` },
                children: (0, P.jsx)(Ud, {
                  eDirection: `previous`,
                  onNavIntent: r,
                  className: j(ad, pd),
                  style: { color: `red` },
                  children: (0, P.jsx)(`div`, {}),
                }),
              }),
              (0, P.jsx)(`div`, {
                className: fd,
                style: { insetInlineEnd: `0%`, width: u + `%` },
                children: (0, P.jsx)(Ud, {
                  eDirection: `next`,
                  onNavIntent: r,
                  className: j(ad, pd),
                  children: (0, P.jsx)(`div`, {}),
                }),
              }),
            ],
          }),
          e &&
            (0, P.jsx)(Ud, {
              eDirection: `next`,
              onNavIntent: r,
              className: j(`iqx2UWGqqKU-`, `O2Vg9rmPwSE-`, `_--jO3lLROzo-`),
              children: (0, P.jsx)(kf, {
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
function Gd(e) {
  let { bForceSimpleCarousel: t, screenIsWide: n, children: r } = e,
    i = mn();
  return (n || i) && !t
    ? (0, P.jsx)(Kd, { ...e, children: r })
    : (0, P.jsx)(Bd, { ...e, children: r });
}
function Kd(e) {
  let t = mn(),
    n = F.useContext(w),
    [r, i] = F.useState(!1),
    { bTabHidden: a, bOffscreen: o, refIntersection: s } = id(),
    c = () => F.Children.count(e.children),
    l = () => Math.min(c(), e.visibleElements),
    u = () =>
      F.Children.map(e.children, (n, r) => {
        let i =
          e.bLazyRenderChildren && !t
            ? (0, P.jsx)(ae, {
                rootMargin: `0px 100% 0px 100%`,
                horizontal: !0,
                placeholderWidth: e.lazyRenderPlaceholderWidth ?? 1,
                placeholderHeight: e.lazyRenderPlaceholderHeight ?? 1,
                children: n,
              })
            : n;
        return (0, P.jsx)(
          Pu,
          {
            className: _d,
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
  r && !Ht() ? (_ = 5) : a ? (_ = 1) : o && (_ = 2);
  let v = 4 / 3,
    y = !0;
  e.slideAspectRatio && ((v = e.slideAspectRatio), (y = !1));
  let b = `items_in_row_${e.visibleElements}`;
  return (0, P.jsx)(un, {
    "flow-children": `row`,
    className: j(od, e.className, b),
    navKey: e.navKey,
    ref: s,
    onMouseEnter: () => i(!0),
    onMouseLeave: () => i(!1),
    children: (0, P.jsxs)(ql, {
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
        (0, P.jsx)(Xd, {
          bHideArrows: m,
          onSlide: e.onSlide,
          onNavIntent: e.onNavIntent,
          arrowFill: e.arrowFill,
          arrowStyle: e.arrowStyle,
          children: u(),
        }),
        !h &&
          (e.useTestScrollbar && !n
            ? (0, P.jsx)(Wd, {
                showArrows: m,
                onNavIntent: e.onNavIntent,
                carouselStore: null,
              })
            : (0, P.jsx)(`div`, {
                className: (0, Vd.default)({
                  "I8j65FBXdOY-": !0,
                  "_8kxQAkw3gko-": n,
                  "uhUggqIYXBc-": e.className?.includes(`template-carousel`),
                }),
                children: (0, P.jsx)(qd, {
                  ...e,
                  nPageSize: f,
                  children: e.children,
                }),
              })),
        g && (0, P.jsx)(Yd, { pauseReason: _ }),
      ],
    }),
  });
}
function qd(e) {
  let { nPageSize: t } = e,
    n = F.useContext(Vl),
    r = F.useContext(w),
    [i, a] = F.useState(n.state.currentSlide);
  F.useEffect(
    () =>
      n.subscribe(() => {
        a(n.state.currentSlide);
      }),
    [n],
  );
  let o = Math.ceil(i / t),
    s = Ed(Math.ceil(F.Children.count(e.children) / t), o);
  return r
    ? (0, P.jsx)(Dd, {
        pillWindow: s,
        children: s.rgPills.map((e) =>
          (0, P.jsx)(
            fu,
            {
              slide: e.nPage * t,
              className: Od(),
              children: (0, P.jsx)(kd, { bSelected: e.nPage === o }),
            },
            e.nPage,
          ),
        ),
      })
    : (0, P.jsx)(P.Fragment, {
        children: F.Children.map(e.children, (n, r) => {
          if (r % t !== 0) return null;
          let i = o * t === r;
          return (0, P.jsx)(
            fu,
            {
              slide: r,
              className: ud,
              children: (0, P.jsx)(Af, { ...e, bIsActive: i }),
            },
            r,
          );
        }),
      });
}
function Jd(e) {
  e.current &&= (window.clearTimeout(e.current), null);
}
function Yd(e) {
  let { pauseReason: t } = e,
    n = F.useContext(Vl),
    [r, i] = F.useState(n.state.currentSlide),
    [a, o] = F.useState(!0),
    s = F.useRef(null),
    c = F.useRef(n.state.currentSlide);
  F.useEffect(() => {
    let e = () => {
      let e = n.state.currentSlide;
      e !== c.current &&
        ((c.current = e),
        i(e),
        s.current === e ? (s.current = null) : s.current === null && o(!1));
    };
    return (n.subscribe(e), () => n.unsubscribe(e));
  }, [n]);
  let l = F.useCallback(() => {
    let { currentSlide: e, visibleSlides: t, totalSlides: r } = n.state,
      i = 0;
    (e + t < r && (i = Math.min(e + t, r - t)),
      i !== e && ((s.current = i), n.setStoreState({ currentSlide: i })));
  }, [n]);
  return (0, P.jsx)(nd, {
    className: ld,
    enabled: a,
    currentItemKey: r,
    autoAdvanceMsec: td,
    fnAdvance: l,
    pauseReason: t,
    countdownToken: `#Carousel_AutoAdvanceNextInSeconds`,
  });
}
function Xd(e) {
  let {
      bHideArrows: t,
      children: n,
      onSlide: r,
      onNavIntent: i,
      arrowFill: a,
      arrowStyle: o,
    } = e,
    s = F.useContext(Vl),
    c = F.useRef(s.state.currentSlide),
    [l, u] = F.useState(null),
    d = F.useRef(null);
  F.useEffect(() => {
    let e = () => {
      let e = c.current,
        t = s.state.currentSlide;
      (r && r(t),
        u(t > e ? `Right` : t < e ? `Left` : null),
        Jd(d),
        (d.current = window.setTimeout(() => {
          d.current && (u(null), Jd(d));
        }, 1e3)),
        (c.current = t));
    };
    return (
      s.subscribe(e),
      () => {
        (s.unsubscribe(e), Jd(d));
      }
    );
  }, [s]);
  let f = !!l && `CarouselSliding` + l;
  return (0, P.jsxs)(`div`, {
    className: j(sd, `SliderBody`, f),
    children: [
      !t &&
        (0, P.jsx)(Ud, {
          eDirection: `previous`,
          onNavIntent: i,
          className: j(
            `_6KbJ1ZwTIeY-`,
            `oKffwUnx6co-`,
            `_--jO3lLROzo-`,
            `CarouselBtnLeft`,
          ),
          "aria-label": O(`#Carousel_Prev`),
          children: (0, P.jsx)(kf, {
            arrowFill: a,
            arrowStyle: o,
            direction: `left`,
          }),
        }),
      (0, P.jsx)(Bu, {
        className: bt.GetScrollableClassname(),
        classNameTray: cd,
        classNameAnimation: vd,
        role: `list`,
        children: (0, P.jsx)(Kt, { children: n }),
      }),
      !t &&
        (0, P.jsx)(Ud, {
          eDirection: `next`,
          onNavIntent: i,
          className: j(
            `_6KbJ1ZwTIeY-`,
            `O2Vg9rmPwSE-`,
            `_--jO3lLROzo-`,
            `CarouselBtnRight`,
          ),
          "aria-label": O(`#Carousel_Next`),
          children: (0, P.jsx)(kf, {
            arrowFill: a,
            arrowStyle: o,
            direction: `right`,
          }),
        }),
    ],
  });
}
function Zd(e) {
  let t = mn(),
    n = he(940),
    r = String(T(e.args, `autoadvance`)).toLowerCase() === `true`,
    i = F.useContext(w);
  return (0, P.jsx)(w.Provider, {
    value: i || !n,
    children: (0, P.jsx)(Gd, {
      hideArrows: !n,
      hidePips: t,
      visibleElements: 1,
      useTestScrollbar: !1,
      bLazyRenderChildren: !0,
      screenIsWide: n,
      bAutoAdvance: r,
      className: te,
      children: e.children,
    }),
  });
}
var Qd = `FQV2hlT8BYs-`;
function $d(e) {
  let { strURL: t, children: n } = e;
  return (typeof t == `string` ? !Rn(t) : t.some((e) => !Rn(e)))
    ? (0, P.jsx)(ef, { children: n })
    : (0, P.jsx)(P.Fragment, { children: n });
}
function ef(e) {
  let { children: t } = e;
  return je()
    ? (0, P.jsx)(P.Fragment, { children: t })
    : (0, P.jsx)(`div`, {
        className: Qd,
        children: St(
          `#Image_Externally_Hosted_Hidden`,
          (0, P.jsx)(`a`, {
            href: N.STORE_BASE_URL + `account/cookiepreferences`,
          }),
        ),
      });
}
var tf = null;
function nf() {
  return (
    (tf ??= new Map([
      [`url`, { Constructor: ia, autocloses: !1 }],
      [`dynamiclink`, { Constructor: aa, autocloses: !1 }],
      [
        `h1`,
        { Constructor: tt(ke, _), autocloses: !1, skipFollowingNewline: !0 },
      ],
      [
        `h2`,
        { Constructor: tt(et, S), autocloses: !1, skipFollowingNewline: !0 },
      ],
      [
        `h3`,
        { Constructor: tt(ze, pe), autocloses: !1, skipFollowingNewline: !0 },
      ],
      [`quote`, { Constructor: tt(Je, v), autocloses: !1 }],
      [`list`, { Constructor: Ae, autocloses: !1, skipInternalNewline: !0 }],
      [`olist`, { Constructor: Ye, autocloses: !1, skipInternalNewline: !0 }],
      [`*`, { Constructor: Le, autocloses: !0, skipInternalNewline: !0 }],
      [`p`, { Constructor: Oe, autocloses: !1, skipFollowingNewline: !0 }],
      [`img`, { Constructor: rf, autocloses: !1 }],
      [`previewyoutube`, { Constructor: Fe, autocloses: !1 }],
      [`looping_media`, { Constructor: qe, autocloses: !1 }],
      [`video`, { Constructor: Ze, autocloses: !1 }],
      [`youtubeorvideo`, { Constructor: Ie, autocloses: !1 }],
      [`trailer`, { Constructor: of, autocloses: !1 }],
      [
        `speaker`,
        {
          Constructor: sf,
          autocloses: !1,
          skipInternalNewline: !0,
          allowWrapTextForCopying: !0,
        },
      ],
      [`docimg`, { Constructor: af, autocloses: !1 }],
      [`carousel`, { Constructor: Zd, autocloses: !1 }],
    ])),
    tf
  );
}
function rf(e) {
  let { showErrorInfo: t, event: n } = e.context,
    r = T(e.args, `src`) || e.children?.toString();
  ((r ||= T(e.args)), (r = ut(r ?? ``) || void 0));
  let i = T(e.args, `style`) === `inline`,
    a = h(r, e.language, n?.rtime32_last_modified);
  if (a == null) return null;
  if (typeof a == `string`) {
    r = a;
    let e;
    return (
      (e = !Rn(r)),
      n?.BHasTag(`auto_rssfeed`) && (e = !1),
      t
        ? (0, P.jsx)(le, {
            className: j({ [lt]: i }),
            src: r,
            crossOrigin: e ? `anonymous` : void 0,
          })
        : ((r = Lt(r)),
          (0, P.jsx)($d, {
            strURL: r,
            children: (0, P.jsx)(me, {
              className: j({ [lt]: i }),
              src: r,
              crossOrigin: e ? `anonymous` : void 0,
            }),
          }))
    );
  }
  return (0, P.jsx)($d, {
    strURL: a,
    children: (0, P.jsx)(Ge, { rgSources: a }),
  });
}
function af(e) {
  let t = T(e.args);
  if (t == null || t == null || t.length == 0) return ``;
  let n = e.children?.toString(),
    r = [];
  return (
    r.push(
      `${N.MEDIA_CDN_COMMUNITY_URL}images/steamworks_docs/${N.LANGUAGE}/${t}`,
    ),
    N.LANGUAGE != `english` &&
      r.push(`${N.MEDIA_CDN_COMMUNITY_URL}images/steamworks_docs/english/${t}`),
    (0, P.jsx)(Ge, { rgSources: r, alt: n })
  );
}
function of(e) {
  let t = cf(e.args, `appid`, e.context.event?.appid ?? 0),
    n = cf(e.args, `trailerid`, 0),
    r = T(e.args, `style`)?.toLocaleLowerCase() ?? zc.k_TrailerAsFull;
  r = Object.values(zc).includes(r) ? r : zc.k_TrailerAsFull;
  let i = Ir(e.args.color, `black`),
    a = Ir(e.args.bgcolor, `white`),
    o = Ue(e.args);
  return (0, P.jsx)(Bc, {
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
function sf(e) {
  let t = T(e.args, `name`),
    n = T(e.args, `title`),
    r = T(e.args, `company`),
    i = T(e.args, `photo`);
  return e.context.bShowShortSpeakerInfo
    ? (0, P.jsx)(se, {
        name: t,
        title: n,
        company: r,
        photo: i,
        bio: e.children,
      })
    : (0, P.jsx)(_e, {
        name: t,
        title: n,
        company: r,
        photo: i,
        bio: e.children,
      });
}
function cf(e, t, n) {
  let r = T(e, t);
  return r === void 0 || r == null ? n : Number.parseInt(r);
}
var lf = null;
function uf() {
  return (
    (lf ??= new Map([
      ...Array.from(We.entries()),
      ...Array.from(nf().entries()),
    ])),
    lf
  );
}
var df = F.createContext(null);
function ff() {
  return F.useContext(df) ?? uf();
}
function pf(e) {
  let t = ff(),
    n = F.useMemo(
      () =>
        new Map([
          ...Array.from(t.entries()),
          ...Array.from(e.dictionary.entries()),
        ]),
      [t, e.dictionary],
    );
  return (0, P.jsx)(df.Provider, { value: n, children: e.children });
}
function mf(e) {
  let {
      text: t,
      languageOverride: n,
      event: r,
      showErrorInfo: i,
      bShowShortSpeakerInfo: a,
    } = e,
    o = Bi(),
    s = F.useCallback(
      (e) => new Mr(new jr(new kr(new at(new st()), e, o, { event: r })), e),
      [r, o],
    ),
    c = ff();
  return F.useMemo(() => new ct(c, s, n || N.LANGUAGE), [c, s, n]).ParseBBCode(
    t,
    { showErrorInfo: i, event: r, bShowShortSpeakerInfo: a, bbcode: t },
  );
}
function hf(e) {
  let {
      strTag: t,
      args: n,
      rawargs: r,
      language: i = jt(N.LANGUAGE),
      children: a,
      ...o
    } = e,
    s = ff().get(t);
  return s
    ? (0, P.jsx)(s.Constructor, {
        context: o,
        tagname: t,
        args: n,
        language: i,
        rawargs: r,
        children: a,
      })
    : (0, P.jsxs)(P.Fragment, { children: [`[${t}]`, a, `[/${t}]`] });
}
var gf = (function (e) {
    return (
      (e.k_ECutArrowStyle = `single`),
      (e.k_EDoubleArrowStyle = `double`),
      (e.k_EThickChevron = `chevron`),
      (e.k_EFilledArrow = `filled`),
      (e.k_EPointyArrow = `pointy`),
      e
    );
  })({}),
  _f = (function (e) {
    return (
      (e.k_EPillCrumb = `pill`),
      (e.k_ECircularCrumb = `circle`),
      (e.k_ESquareCrumb = `square`),
      e
    );
  })({});
async function vf(e, t) {
  let { rgDefIDs: n, strCategory: r, itemClass: i } = t,
    a = await xt.QueryRewardItems(e, {
      definitionids: n,
      community_item_classes: i ? [i] : void 0,
      filter_match_any_category_tags: r ? [r] : void 0,
    });
  if (!a.BSuccess())
    throw Error(`LoyaltyRewards.QueryRewardItems answered ` + a.GetEResult());
  return a.Body().toObject().definitions ?? [];
}
var yf;
function bf() {
  let e = an();
  return e
    ? e.GetAnonymousServiceTransport()
    : ((yf ||= or(new Vt(N.WEBAPI_BASE_URL))),
      yf.GetAnonymousServiceTransport());
}
async function xf(e) {
  return vf(bf(), e);
}
var Sf = 36e5;
function Cf(e) {
  return [`LoyaltyRewardDef`, e];
}
function wf(e, t) {
  return [`LoyaltyRewardDefsByCategoryAndClass`, e, t];
}
function Tf(e) {
  return {
    queryKey: Cf(e),
    queryFn: async () => {
      let t = await xf({ rgDefIDs: [e] }),
        n = t.length == 1 ? t[0] : void 0;
      if (!n)
        throw Error(
          `Asked for point shop item ${e} and got ${t.length} items back, wanted exactly one.`,
        );
      return n;
    },
    enabled: e > 0,
    staleTime: Sf,
    retry: !1,
  };
}
function Ef(e, t) {
  return {
    queryKey: wf(e, t),
    queryFn: () => xf({ strCategory: e, itemClass: t }),
    enabled: !!(e && t),
    staleTime: Sf,
    retry: !1,
  };
}
function Df(e) {
  let { data: t } = u(Tf(e));
  return t;
}
function Of(e, t) {
  let n = d(),
    { data: r } = u(Ef(e, t));
  return (
    (0, F.useEffect)(() => {
      r?.forEach((e) => {
        e.defid !== void 0 && n.setQueryData(Cf(e.defid), e);
      });
    }, [r, n]),
    r
  );
}
function kf(e) {
  let { arrowFill: t, arrowStyle: n, direction: r } = e;
  switch (n) {
    default:
    case gf.k_ECutArrowStyle: {
      let e = r == `right` ? 0 : 180;
      return (0, P.jsx)(Dn, {
        fill: t || `white`,
        role: `presentation`,
        angle: e,
      });
    }
    case gf.k_EDoubleArrowStyle: {
      let e = r == `right` ? 180 : 0;
      return (0, P.jsx)(Mt, {
        fill: t || `white`,
        role: `presentation`,
        angle: e,
      });
    }
    case gf.k_EThickChevron: {
      let e = r == `right` ? 0 : 180;
      return (0, P.jsx)(hn, {
        fill: t || `white`,
        role: `presentation`,
        angle: e,
      });
    }
    case gf.k_EFilledArrow: {
      let e = r == `right` ? 90 : 270;
      return (0, P.jsx)(en, {
        fill: t || `white`,
        role: `presentation`,
        angle: e,
      });
    }
    case gf.k_EPointyArrow:
      return (0, P.jsx)(wt, {
        fill: t || `white`,
        role: `presentation`,
        direction: r || `left`,
      });
  }
}
function Af(e) {
  let {
      bIsActive: t,
      breadcrumbActiveColor: n,
      breadcrumbColor: r,
      breadcrumbStyle: i,
    } = e,
    a = t ? n || `#FFFFFF` : r || `#606974`;
  switch (i) {
    default:
    case _f.k_EPillCrumb:
      return (0, P.jsx)(Tn, { fill: a, role: `presentation` });
    case _f.k_ECircularCrumb:
      return (0, P.jsx)(Mn, { fill: a, role: `presentation` });
    case _f.k_ESquareCrumb:
      return (0, P.jsx)(Gn, { fill: a, role: `presentation` });
  }
}
export {
  Mr as A,
  Tr as B,
  ea as C,
  Ur as D,
  Hi as E,
  lr as F,
  cr as G,
  pr as H,
  Dr as I,
  br as L,
  Or as M,
  xr as N,
  Rr as O,
  vr as P,
  Er as R,
  da as S,
  Vi as T,
  hr as U,
  wr as V,
  mr as W,
  jc as _,
  _f as a,
  oc as b,
  hf as c,
  Bd as d,
  nd as f,
  Lc as g,
  Mc as h,
  gf as i,
  kr as j,
  Ir as k,
  cf as l,
  Ku as m,
  Af as n,
  pf as o,
  id as p,
  Of as r,
  mf as s,
  kf as t,
  Gd as u,
  vc as v,
  ta as w,
  R as x,
  gc as y,
  _r as z,
};
