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
  $o as m,
  Ca as h,
  Cn as g,
  Cs as _,
  Dn as v,
  Ji as y,
  On as b,
  Qo as x,
  Ta as ee,
  Yo as S,
  _n as C,
  bn as te,
  cs as ne,
  er as re,
  fs as ie,
  gn as ae,
  hn as oe,
  kn as se,
  ks as ce,
  ln as le,
  mi as ue,
  on as de,
  pn as fe,
  qo as pe,
  sn as me,
  ts as he,
  un as ge,
  vn as _e,
  wn as ve,
  ws as ye,
  xn as be,
  yn as xe,
} from "./chunk~3f4314f3b4.js";
import { t as Se } from "./chunk~eefd71512b.js";
import { C as Ce, S as we, v as Te } from "./chunk~437071091c.js";
import {
  $ as Ee,
  A as De,
  C as Oe,
  D as ke,
  G as Ae,
  I as je,
  J as Me,
  L as Ne,
  M as Pe,
  N as Fe,
  O as Ie,
  Q as Le,
  S as w,
  T as Re,
  X as ze,
  Y as Be,
  Z as Ve,
  at as He,
  b as Ue,
  ct as T,
  dt as We,
  et as Ge,
  it as Ke,
  j as qe,
  k as Je,
  lt as Ye,
  ot as Xe,
  q as Ze,
  v as Qe,
  w as $e,
  y as et,
} from "./chunk~05a38bc848.js";
import { i as tt, n as nt } from "./chunk~2e61cac879.js";
import { s as rt } from "./chunk~0111fcd096.js";
import { i as it, n as at, r as ot, t as st } from "./chunk~d6c6ad29fc.js";
import { S as ct, W as lt } from "./chunk~af1574091f.js";
import { t as ut } from "./chunk~9d71b14b50.js";
import {
  R as dt,
  X as ft,
  Y as pt,
  a as mt,
  ct as ht,
  i as gt,
  lt as _t,
  s as vt,
} from "./chunk~95ecbf576c.js";
import { t as yt } from "./chunk~395a1fb77b.js";
import { o as bt } from "./chunk~4e18b7e430.js";
import {
  $d as xt,
  $h as St,
  $s as Ct,
  $u as wt,
  Ad as Tt,
  Ao as Et,
  As as Dt,
  Au as Ot,
  Bd as kt,
  Bp as At,
  Cc as jt,
  Dd as Mt,
  Df as E,
  Do as Nt,
  Dp as Pt,
  Ep as Ft,
  Fs as It,
  Gf as Lt,
  Gi as Rt,
  Is as zt,
  Jf as Bt,
  Kf as Vt,
  Kh as Ht,
  Kp as Ut,
  Ld as Wt,
  Mi as Gt,
  Ms as Kt,
  Nu as qt,
  Of as Jt,
  Oi as Yt,
  Ol as Xt,
  Oo as Zt,
  Op as Qt,
  Pc as $t,
  Qd as D,
  Qr as en,
  Ra as tn,
  Rd as nn,
  Rf as rn,
  Rh as O,
  Rs as an,
  Sc as on,
  Sd as sn,
  Ss as cn,
  Su as ln,
  Td as un,
  Tm as dn,
  Ud as fn,
  Wf as pn,
  Wl as mn,
  Wr as hn,
  Wu as gn,
  Xl as _n,
  Xp as vn,
  Yf as yn,
  Yo as bn,
  Yu as xn,
  Zf as k,
  Zl as Sn,
  Zt as Cn,
  Zu as wn,
  ac as Tn,
  ah as En,
  bc as Dn,
  bd as On,
  bu as A,
  du as kn,
  hm as An,
  hs as jn,
  ia as Mn,
  ic as Nn,
  id as Pn,
  jd as Fn,
  ju as In,
  km as Ln,
  ko as Rn,
  ks as zn,
  ld as Bn,
  lf as Vn,
  lh as Hn,
  nf as Un,
  nh as Wn,
  np as Gn,
  oc as Kn,
  oh as qn,
  pa as Jn,
  qu as Yn,
  ra as Xn,
  sl as Zn,
  tf as Qn,
  ud as $n,
  uf as er,
  uh as tr,
  vf as nr,
  vp as j,
  wf as rr,
  wm as ir,
  yf as ar,
  zd as or,
  zf as sr,
} from "./main.js";
var M = f(),
  cr = e(c(), 1),
  N = e(s(), 1),
  lr = N.createContext({ bCanUseLink: !1 }),
  ur = (function (e) {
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
  dr =
    /(?:steampowered\.com|community\.\S+\.steam\.dev|store\.\S+\.steam\.dev|valve\.org\/store|steam\.dev\/store|\.steamchina\.com|steamcommunity\.com|valve\.org\/community|steam\.dev\/community)\/(\w+)(\/|$)/i;
function fr(e) {
  return e.match(dr)?.[1];
}
function pr(e, t) {
  if (!t) return !1;
  let n = fr(window.location.href),
    r = t.GetEventType() == 36,
    i =
      (t.appid ? `games` : `groups`) == n &&
      ((t.appid && t.appid === Qt.APPID) ||
        (!t.appid && t.clanSteamID.GetAccountID() === Qt.CLANACCOUNTID));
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
      return (St(!1, `Unknown route specified for link: ` + e), !1);
  }
}
function mr(e) {
  let t =
    j.COMMUNITY_BASE_URL +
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
function hr(e) {
  return Sr(e, `sale`, `absolute`);
}
function gr(e) {
  return Sr(e, `storeview`, `absolute`);
}
function _r(e, t, n) {
  if (n)
    return (e ? `/games/` + Qt.VANITY_ID : `/groups/` + Qt.VANITY_ID) + `/`;
  let r = e ? `ogg/` + e : `gid/` + t.ConvertTo64BitString();
  return j.COMMUNITY_BASE_URL + r + `/`;
}
function vr() {
  return `news`;
}
function yr() {
  return !1;
}
function br(e, t) {
  let n = `${t}curator/${e.clanSteamID.GetAccountID()}`;
  return e.BIsCreatorHomeSaleLanding() && e.GetSaleVanity()
    ? `${n}/sale/${encodeURIComponent(e.GetSaleVanity().toLowerCase())}`
    : n;
}
function xr(e) {
  return e.clanSteamID.GetAccountID() === 45479024 && !1;
}
function Sr(e, t, n) {
  let { data: r } = An(e?.appid ? { appid: e.appid } : void 0);
  if (e) return Cr(e, r, t, n);
}
function Cr(e, t, n, r) {
  let i = r === `relative`,
    a = i ? `/` : j.STORE_BASE_URL,
    o = _r(e.appid, e.clanSteamID, i);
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
      return u
        ? `${a}curator/${e.clanSteamID.GetAccountID()}/admin/creatorhome_link`
        : o + `partnerevents`;
    case `community_announcehub`:
      return o + `announcements`;
    case `newshub`: {
      let t = e.appid
        ? `app/${e.appid}`
        : `group/${e.clanSteamID.GetAccountID()}`;
      return a + `${vr()}/${t}`;
    }
    case `store`:
      return (
        a +
        (e.appid ? `app/` + e.appid : `curator/` + e.clanSteamID.GetAccountID())
      );
    case `sale`:
      return e.jsondata.bSaleEnabled
        ? l
          ? `${m(t)}/${e.GetSaleUpdateLandingPageVanity()}`
          : u
            ? br(e, a)
            : a +
              he(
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
      if (e.clanSteamID.GetAccountID() == Te())
        return `${j.STORE_BASE_URL}meetsteam/${s}`;
      if (l) return `${m(t)}/${e.GetSaleUpdateLandingPageVanity()}`;
      if (u) return br(e, a);
      {
        let t = e.appid
            ? `app/${e.appid}`
            : `group/${e.clanSteamID.GetAccountID()}`,
          n = yr() ? `view_v2` : `view`,
          r = e.bOldAnnouncement ? `old_view/${c}` : `${n}/${s}`;
        return `${a}${vr()}/${t}/${r}`;
      }
    case `usernewshub`:
      return `${a}${vr()}/`;
    default:
      return (St(!1, `Unknown route specified for link`), ``);
  }
}
function wr(e, t, n) {
  return Sr(e, t, n === `forceAbsolute` || !pr(t, e) ? `absolute` : `relative`);
}
function Tr(e) {
  let { eventModel: t, route: n, bPopup: r = !0 } = e,
    i = pr(n, t),
    a = Sr(t, n, i ? `relative` : `absolute`);
  return (
    N.useEffect(() => {
      a && (r ? window.open(a) : window.location.assign(a));
    }, [r, a]),
    i && a ? (0, M.jsx)(p, { push: !0, to: a }) : null
  );
}
function Er(e, t, n) {
  let r = _r(e, t, !1);
  switch (n) {
    case `admin`:
      return r + `partnerevents`;
    default:
      return ``;
  }
}
function Dr(e) {
  let { eventModel: t, preferredFocus: n } = e,
    { bCanUseLink: r } = N.useContext(lr),
    i = en(),
    a = o(),
    s = r && pr(e.route, t),
    c = Sr(t, e.route, s ? `relative` : `absolute`),
    l = !s && c ? Kt(c) : c,
    u = s || !l ? l : hn(l, i),
    d = Sr(t, `websitehub`, `absolute`),
    f =
      e.route == `websitehub` ? `` : nr.Localize(`#EventBrowse_MoreEventsBtn`),
    p = N.useCallback(() => {
      d && window.location.assign(d);
    }, [d]);
  return t
    ? s
      ? (0, M.jsx)(qt, {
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
      : (0, M.jsx)(qt, {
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
var Or = N.createContext(!1),
  kr = `100% 0px 100% 0px`,
  Ar = `SaleSection_`;
(0, N.createContext)(!1);
function jr() {
  return window.innerWidth ?? 1920;
}
function Mr() {
  return jr() >= 940;
}
function Nr() {
  Cn();
  let [e, t] = (0, N.useState)(() => jr());
  return (
    (0, N.useEffect)(() => {
      let e = () => {
        t(jr());
      };
      return (
        e(),
        window.addEventListener(`resize`, e),
        () => window.removeEventListener(`resize`, e)
      );
    }, []),
    e
  );
}
function Pr(e = 940) {
  return Nr() >= e;
}
function Fr(e) {
  let t = Nr(),
    n = t >= ((0, N.useContext)(Or) ? 911 : 940),
    r = ue(e);
  return n
    ? { nMaxCapsulesPerRow: r.nMaxItemsPerRow, bScreenIsWide: n }
    : {
        nMaxCapsulesPerRow: Math.min(
          Math.max(Math.floor(t / r.nItemMinimumWidth), 1),
          r.nMaxItemsPerRow,
        ),
        bScreenIsWide: n,
      };
}
function Ir(e) {
  let t = ue(e);
  return Mr()
    ? t.nMaxItemsPerRow
    : Math.min(
        Math.max(Math.floor(window.innerWidth / t.nItemMinimumWidth), 1),
        t.nMaxItemsPerRow,
      );
}
function Lr(e) {
  return (0, M.jsxs)(`a`, {
    href: e.strURL,
    className: Be.Box,
    "data-modal-content-sizetofit": !!e.bSizeToFit,
    "data-appid": e.appid,
    "data-publishedfileid": e.publishedfileid,
    children: [
      (0, M.jsx)(Ge, { strURL: e.strPreviewURL }),
      (0, M.jsxs)(ze, {
        children: [
          (0, M.jsx)(Ee, { children: e.strTitle }),
          (0, M.jsx)(`div`, {
            children: (0, M.jsx)(`span`, {
              className: Be.Type,
              children: e.strType,
            }),
          }),
          e.author && (0, M.jsx)(Ze, { children: e.author }),
          (0, M.jsx)(Le, { children: e.strDescription }),
        ],
      }),
    ],
  });
}
var Rr = class extends at {
    m_LinkFilter = Wn;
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
          (i || super.AppendNode(T(r)),
            (n = e.input.substring(e.index + r.length)),
            (e = this.m_LinkFilter.exec(n)));
        }
      }
      n.length > 0 && super.AppendText(n, t);
    }
  },
  zr = `[ː:]([a-zA-Z0-9_]+)[ː:]`,
  Br = class extends at {
    m_EmoteRegex = new RegExp(zr);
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
          (super.AppendNode(N.createElement(Qe, { emoticon: r }, [])),
            (n = e.input.substring(e.index + r.length + 2)),
            (e = this.m_EmoteRegex.exec(n)));
        }
      }
      n.length > 0 && super.AppendText(n, t);
    }
  },
  Vr = class extends at {
    m_parentNode = void 0;
    constructor(e, t) {
      (super(e), (this.m_parentNode = t));
    }
    AppendText(e, t = !1) {
      let n = e;
      (this.m_parentNode &&
        this.m_parentNode.tag == `img` &&
        !Hr(n) &&
        (n = It(n)),
        super.AppendText(n, t));
    }
  };
function Hr(e) {
  let t = e.trim();
  return (
    t.startsWith(`{STEAM_CLAN_IMAGE}`) || t.startsWith(`{STEAM_CLAN_LOC_IMAGE}`)
  );
}
var Ur =
  /^(#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})|[a-z-]+\([^;{}]*\)|[a-z]+)$/i;
function Wr(e) {
  return e ? Ur.test(e.trim()) : !1;
}
function Gr(e, t) {
  return Wr(e) ? e : t;
}
var Kr = `NiXfRuagfO4-`;
function qr(e) {
  let { inputType: t, id: n, bApplyUserContentPref: r } = e,
    i = t == `bundle` ? `bundle` : t == `sub` ? `sub` : `game`,
    a = h(n, i),
    { data: o } = An(a),
    { data: s, isPending: c } = dn(r ? a : void 0);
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
      return (0, M.jsx)(`div`, {
        className: A(Kr, `AppSummaryWidgetCtn`),
        children: xt(
          e,
          (0, M.jsx)(`a`, { href: j.STORE_BASE_URL + `account/preferences/` }),
        ),
      });
    }
  }
  return (0, M.jsx)(`div`, {
    className: A(Kr, `AppSummaryWidgetCtn`),
    children: (0, M.jsx)(y, {
      id: n,
      type: i,
      bShowDemoButton: o.type == 1,
      bAllowTwoLinesForHeader: !0,
      bPreferAssetWithoutOverride: !1,
    }),
  });
}
var Jr =
    /(?:steamcommunity\.com|valve\.org\/community|community\.\S+\.steam\.dev|steam\.dev\/community)\/(games|app|ogg|gid|groups)\/(\w+)\/partnerevents\/view\/(\d+)/i,
  Yr =
    /(?:steampowered\.com|valve\.org\/store|store\.\S+\.steam\.dev|steam\.dev\/store|store\.steamchina\.com)\/(?:news|newshub)\/(group|app)\/(\w+)\/view\/(\d+)/i,
  Xr =
    /(?:steamcommunity\.com|valve\.org\/community|steam\.dev\/community|community\.\S+\.steam\.dev|my\.steamchina\.com)\/(games|app|ogg|gid|groups)\/(\w+)\/(?:announcements\/detail|partnerevents\/view_old_announcement)\/(\d+)/i;
function Zr(e, t) {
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
function Qr(e, t, n, r, i) {
  let a = d(),
    o = vn();
  return u(ei(a, o, e, t, n, r, i)).data ?? void 0;
}
function $r(e, t, n, r, i) {
  return [`useEventImageForSizeAsArrayWithFallback`, e?.GID, t, n, r, i];
}
function ei(e, t, n, r, i, a, o) {
  return {
    queryKey: $r(n, r, i, a, o),
    enabled: n && !!n.GID,
    queryFn: async () => {
      if (!n) return null;
      let s = [];
      if (!n.BImageNeedScreenshotFallback(r, i)) {
        let o = await e.ensureQueryData(ge(e, t, n, r, i, a));
        if ((o && s.push(o), a != ne.full)) {
          let a = await e.ensureQueryData(ge(e, t, n, r, i, ne.full));
          a && s.push(a);
        }
      }
      if (!o && s.length == 0) {
        let r = await e.ensureQueryData(fe(e, t, n));
        r && s.push(r);
      }
      return s;
    },
  };
}
function ti({ clanSteamID: e, strVanity: t, strGroupVanity: n }) {
  let r = t !== void 0 || n !== void 0,
    { data: i, isPending: a } = Ce(
      r ? (t ?? n ?? ``) : ``,
      t === void 0 ? `group` : `store`,
    );
  if (!r) return e?.GetAccountID();
  if (!a) return i?.clanAccountID ?? null;
}
function ni(e) {
  let { appid: t, announcementGID: n, eventGID: r, strURL: i } = e,
    a = ti(e),
    o = a === null,
    {
      data: s,
      isPending: c,
      isError: l,
    } = re(
      o
        ? void 0
        : {
            clanAccountID: a ?? void 0,
            appid: t,
            eventGID: r,
            announcementGID: n,
          },
    ),
    u = ce(t || s?.appid || void 0),
    { data: d } = An(u);
  if (o || l || s === null) return T(i);
  if (c || !s) return (0, M.jsx)(Se, {});
  let f = At(j.LANGUAGE),
    p = s.GetNameWithFallback(f),
    m = s.GetSubTitleWithSummaryFallback(f),
    h = d?.name,
    g = Vn(s.GetStartTimeAndDateUnixSeconds());
  return (0, M.jsxs)(Dr, {
    eventModel: s,
    route: ur.k_eView,
    className: Be.Box,
    "data-modal-content-sizetofit": !0,
    "data-appid": t,
    children: [
      (0, M.jsx)(ri, { ...e, event: s }),
      (0, M.jsxs)(ze, {
        children: [
          (0, M.jsxs)(Ze, {
            children: [
              D(
                s.type == 28
                  ? `#EventDisplay_Share_Announcement`
                  : `#EventDisplay_Share_Event`,
                h ?? ``,
              ),
              (0, M.jsx)(Ve, { children: g }),
            ],
          }),
          (0, M.jsx)(Ee, {
            children: (0, M.jsx)(`div`, { className: Be.Type, children: p }),
          }),
          (0, M.jsx)(Le, { children: m }),
        ],
      }),
    ],
  });
}
function ri(e) {
  let {
      event: t,
      fnFilterImageURLsForKnownFailures: n,
      fnImageFailureCallback: r,
    } = e,
    i = Qr(t, `capsule`, At(j.LANGUAGE), ne.capsule_main) ?? [];
  return (
    i && n && (i = n(i)),
    (0, M.jsx)(We, {
      className: Be.Preview,
      rgSources: i ?? [],
      onIncrementalError: (e, t, n) => r && r(t),
    })
  );
}
var ii =
    /(?:steampowered\.com|store\.steamchina\.com|store[\w-]*\.(?:[\w.-]+\.)?(?:steam\.dev|valve\.org)|valve\.org\/store)\/(app|bundle|sub)\/(\d+)/i,
  ai = [`store.steampowered.com`, `store.steamchina.com`],
  oi = [`steampowered.com`, `steamcommunity.com`],
  si = [`steamchina.com`],
  ci = [`steam.dev`, `valve.org`];
function li(e, t) {
  return t.some((t) => e == t || e.endsWith(`.${t}`));
}
function ui(e) {
  let t = Dt(e).toLocaleLowerCase(),
    n = Dt(j.STORE_BASE_URL).toLocaleLowerCase(),
    r = Dt(j.COMMUNITY_BASE_URL).toLocaleLowerCase();
  return t == n || t == r
    ? !0
    : ai.includes(n)
      ? li(t, li(n, si) ? si : oi)
      : li(t, [...oi, ...si, ...ci]);
}
function di(e) {
  if (ui(e)) return fi(e);
}
function fi(e) {
  let t = new RegExp(ii).exec(e);
  if (!t || t.length <= 2) return;
  let n = t[1].toLowerCase(),
    r = Number(t[2]);
  if (r > 0 && Jt(n))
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
function pi(e) {
  return !!e && (e.GetEventType() == 36 || e.GetEventType() == 20);
}
function mi(e) {
  let t = pi(e),
    n = t ? e.clanSteamID.GetAccountID() : void 0,
    { data: r, isLoading: i } = we(n),
    { data: a, isLoading: o } = _(n);
  if (!t) return null;
  if (!(i || o)) return !a || !r || !If(e, r) ? null : (a.appids ?? []);
}
function hi(e, t) {
  return e === null || (t.length > 0 && t.every((t) => e.includes(t)));
}
function gi(e, t) {
  let n = mi(t);
  if (e.appid === void 0) return !0;
  if (!(e.appid > 0)) return !1;
  if (n !== void 0) return hi(n, [e.appid]);
}
function _i({ link: e, strURL: t, eventModel: n, bAnnouncement: r }) {
  let i = gi(e, n);
  if (i === void 0) return null;
  if (!i) return T(t, n);
  let a =
    e.strClanSteamID64 === void 0
      ? e.clanAccountID === void 0
        ? void 0
        : yn.InitFromClanID(e.clanAccountID, j.EUNIVERSE)
      : new yn(e.strClanSteamID64);
  return (0, M.jsx)(ni, {
    appid: e.appid,
    clanSteamID: a,
    strVanity: e.strOGGVanity,
    strGroupVanity: e.strGroupVanity,
    eventGID: r ? void 0 : e.eventGID,
    announcementGID: r ? e.eventGID : void 0,
    strURL: t,
  });
}
function vi(e, t, n, r = !1) {
  if (ui(t)) {
    let i = Zr(e, t);
    if (i)
      return (0, M.jsx)(_i, {
        link: i,
        strURL: t,
        eventModel: n?.event,
        bAnnouncement: r,
      });
  }
  return T(t, n?.event);
}
function yi(e, t) {
  return vi(Yr, e, t);
}
function bi(e, t) {
  return vi(Jr, e, t);
}
function xi(e, t) {
  return vi(Xr, e, t, !0);
}
var Si = /community.+sharedfiles\/filedetails\/\?id=\d+/i;
function Ci(e) {
  if (!Si.test(e)) return;
  let t = e.split(`?`);
  if (t.length == 2) return new URLSearchParams(t[1]).get(`id`) ?? void 0;
}
function wi(e) {
  let { sharedFileID: t } = e,
    { data: n } = Ne(t),
    r = j.COMMUNITY_BASE_URL + `sharedfiles/filedetails/?id=`,
    i = n ?? {
      sharedfileid: t,
      title: D(`#Loading`),
      description: ``,
      type: ``,
      previewurl: ``,
      appid: 0,
      url: r + t,
    },
    a = qn(i.url) ? r + i.url : i.url,
    o = i.personnaname !== void 0 && i.personnaname.length > 0;
  return (0, M.jsx)(Lr, {
    strURL: a,
    strTitle: i.title,
    strPreviewURL: i.previewurl,
    strType: i.type,
    strDescription: i.description,
    author:
      o &&
      Un(`#EventEditor_Author`, (0, M.jsx)(Me, { children: i.personnaname })),
    publishedfileid: t,
    appid: i.appid,
    bSizeToFit: i.bSizeToFit,
  });
}
var Ti = `x-q4pa21GtQ-`,
  Ei = `jjfjy77nkEg-`,
  Di = `xk1sG-uqpwY-`,
  Oi = `XZqUhfrxufg-`,
  ki = `h4V9nI3kyqU-`,
  Ai = `gCqj4CIOecY-`,
  ji = /sketchfab\.com\/(?:models\/(?:[^/\s]+-)?)([a-z0-9]{32})/i;
function Mi(e) {
  return [`sketchfab_oembed`, e];
}
function Ni(e) {
  return `https://sketchfab.com/oembed?url=https://sketchfab.com/models/${encodeURIComponent(e)}`;
}
function Pi(e) {
  return {
    queryKey: Mi(e),
    queryFn: async () => {
      let t = await fetch(Ni(e));
      if (t.status === 404) return null;
      if (!t.ok) throw Error(`sketchfab oembed returned ${t.status}`);
      return await t.json();
    },
    enabled: !0,
    staleTime: 36e5,
    retry: !1,
  };
}
function Fi(e) {
  return u(Pi(e));
}
function Ii(e) {
  let { modelID: t } = e,
    [n, r] = N.useState(!0),
    { data: i } = Fi(t);
  if (n) {
    let e = () => r(!1);
    return (0, M.jsxs)(`div`, {
      className: Di,
      role: `button`,
      tabIndex: 0,
      onClick: e,
      onKeyDown: (t) => {
        (t.key === `Enter` || t.key === ` `) && (t.preventDefault(), e());
      },
      children: [
        i?.thumbnail_url &&
          (0, M.jsx)(`img`, {
            className: `FFbDls5-Ssk-`,
            src: i.thumbnail_url,
            alt: i.title,
          }),
        (0, M.jsx)(`img`, { className: Ti, alt: `` }),
        (0, M.jsxs)(`div`, {
          className: Oi,
          children: [
            (0, M.jsxs)(`div`, {
              className: ki,
              children: [
                (0, M.jsx)(`span`, {
                  className: Ai,
                  children: D(`#EventDisplay_Sketchfab`),
                }),
                i?.title && (0, M.jsxs)(`div`, { children: [i.title, `\xA0`] }),
              ],
            }),
            i?.author_name &&
              (0, M.jsx)(`div`, {
                className: `-r4s23p52-0-`,
                children: i.author_name,
              }),
          ],
        }),
      ],
    });
  }
  return (0, M.jsx)(`div`, {
    className: Ei,
    children: (0, M.jsx)(`iframe`, {
      className: Ei,
      title: i?.title ?? t,
      src: `https://sketchfab.com/models/${encodeURIComponent(t)}/embed?autostart=1`,
      frameBorder: 0,
      allowFullScreen: !0,
    }),
  });
}
var Li =
  /(?:steampowered\.com|valve\.org\/store|steam\.dev\/store|store\.[\w.-]+\.steam\.dev|store\.steamchina\.com)\/points\/shop\/.*reward\/(\d+)$/i;
function Ri(e) {
  let t = Li.exec(e),
    n = t ? Number(t[1]) : 0;
  return n > 0 ? n : void 0;
}
function zi(e) {
  return ui(e) ? Ri(e) : void 0;
}
var Bi = `_8mFolns3-hw-`;
function Vi(e) {
  let { defid: t } = e,
    n = Nf(t);
  if (!n || !n.community_item_data) return null;
  let r = n.appid,
    i = n.community_item_data.item_image_large,
    a = `${j.MEDIA_CDN_COMMUNITY_URL}images/items/${r}/${i}`;
  return (0, M.jsx)(`div`, {
    className: Bi,
    children: (0, M.jsx)(jn, {
      toolTipContent: n.community_item_data.item_description,
      children: (0, M.jsx)(`img`, {
        src: a,
        alt: n.community_item_data.item_title,
      }),
    }),
  });
}
var Hi = /:\/\/medal.tv\/(?:clip|clips)\/([a-z0-9]+)/i,
  Ui = /twitter\.com\/(\w+)(\/?)$/i,
  Wi = /twitter\.com\/hashtag\/(\w+)(\/?)$/i,
  Gi = /twitch\.tv\/(\w+)(\/?)$/i,
  Ki =
    /(?:steamcommunity\.com|valve\.org\/community|steam\.dev\/community|community\.\S+\.steam\.dev|my\.steamchina\.com)\/id\/(\w+)(\/?)$/i;
function qi() {
  return j.EREALM === Ut.k_ESteamRealmChina;
}
var Ji = new Map();
function Yi() {
  let e = j.EREALM,
    t = Ji.get(e);
  return (
    t ||
      ((t = qi()
        ? [
            { urlRegExp: new RegExp(ii), fnBBComponent: ta },
            { urlRegExp: new RegExp(Jr), fnBBComponent: bi },
            { urlRegExp: new RegExp(Yr), fnBBComponent: yi },
            { urlRegExp: new RegExp(Xr), fnBBComponent: xi },
            { urlRegExp: new RegExp(Ki), fnBBComponent: sa },
          ]
        : [
            {
              urlRegExp: new RegExp(/youtu.be|youtube.com/i),
              fnBBComponent: je,
            },
            { urlRegExp: new RegExp(Si), fnBBComponent: ea },
            { urlRegExp: new RegExp(ii), fnBBComponent: ta },
            { urlRegExp: new RegExp(Jr), fnBBComponent: bi },
            { urlRegExp: new RegExp(Yr), fnBBComponent: yi },
            { urlRegExp: new RegExp(Xr), fnBBComponent: xi },
            { urlRegExp: new RegExp(Hi), fnBBComponent: Qi },
            { urlRegExp: new RegExp(ji), fnBBComponent: $i },
            { urlRegExp: new RegExp(Ui), fnBBComponent: ia },
            { urlRegExp: new RegExp(Wi), fnBBComponent: aa },
            { urlRegExp: new RegExp(Gi), fnBBComponent: oa },
            { urlRegExp: new RegExp(Ki), fnBBComponent: sa },
            { urlRegExp: new RegExp(Li), fnBBComponent: ra },
          ]),
      Ji.set(e, t)),
    t
  );
}
function Xi(e) {
  return Yi().find((t) => !!t.urlRegExp.exec(e));
}
function Zi(e) {
  return N.useMemo(() => Xi(e), [e]);
}
function Qi(e, t) {
  if (qi()) return null;
  let n = new RegExp(Hi).exec(e);
  if (n && n.length > 1) {
    let e = n[1];
    if (e?.length > 0) {
      let n =
        `https://medal.tv/clip/` +
        e +
        `/?autoplay=0&donate=0` +
        (t && t.event ? `&steamappid=` + t.event.appid : ``);
      return (0, M.jsx)(`iframe`, {
        className: ve,
        src: n,
        title: e,
        frameBorder: 0,
        allow: `autoplay`,
      });
    }
  }
  return T(e, t?.event);
}
function $i(e, t) {
  let n = new RegExp(ji).exec(e);
  if (n && n.length > 1) {
    let e = n[1];
    if (e && e.length > 1) return (0, M.jsx)(Ii, { modelID: e });
  }
  return T(e, t?.event);
}
function ea(e, t) {
  let n = Ci(e);
  return n === void 0 ? T(e, t?.event) : (0, M.jsx)(wi, { sharedFileID: n });
}
function ta(e, t) {
  let n = di(e);
  return n
    ? (0, M.jsx)(na, {
        eventModel: t?.event,
        inputID: n.id,
        inputType: n.strItemType,
        fallbackUrl: e,
      })
    : T(e, t?.event);
}
function na(e) {
  let { inputID: t, inputType: n, eventModel: r, fallbackUrl: i } = e,
    a = ee(t, n),
    { data: o } = An(a),
    s = mi(r),
    c;
  return (
    s === null
      ? (c = !0)
      : s && o && (c = hi(s, o.appid ? [o.appid] : (o.included_appids ?? []))),
    c === void 0
      ? null
      : c
        ? (0, M.jsx)(qr, { id: t, inputType: n, bApplyUserContentPref: !0 })
        : T(i, r)
  );
}
function ra(e, t) {
  let n = zi(e);
  return n
    ? (0, M.jsx)(`div`, {
        className: A(g),
        children: (0, M.jsx)(Vi, { defid: n, url: e }),
      })
    : T(e, t?.event);
}
function ia(e, t) {
  return qi() ? null : ca(e, (0, M.jsx)(Sn, {}), `@`, t);
}
function aa(e, t) {
  return qi() ? null : ca(e, (0, M.jsx)(Sn, {}), `#`, t);
}
function oa(e, t) {
  return qi() ? null : ca(e, (0, M.jsx)(_n, {}), void 0, t);
}
function sa(e, t) {
  return ca(e, (0, M.jsx)(Xt, {}), void 0, t);
}
function ca(e, t, n, r) {
  let i,
    a = e.endsWith(`/`) ? e.length - 1 : e.length,
    o = e.lastIndexOf(`/`, a - 1);
  (o != -1 && o + 1 < e.length && (i = e.substring(o + 1, a)),
    n && i && (i = n + i));
  let s = T(e, r?.event, i ?? e);
  return (0, M.jsxs)(`div`, {
    className: se,
    children: [(0, M.jsx)(`div`, { className: b, children: t }), s],
  });
}
function la(e) {
  switch (e) {
    case `button`:
      return A(te, `LinkButton`);
    case `pill`:
      return A(be, `LinkPill`);
    default:
      return A(xe, `Link`);
  }
}
function ua(e, t, n) {
  let r = ``;
  return (
    e == `button` && t && (r += `background-color: ${t};`),
    e == `pill` && n && (r += `color: ${n};`),
    r.length == 0 ? void 0 : r
  );
}
function da(e, t, n) {
  let r;
  return (
    (e == `button` || e == `pill`) && t && (r = { backgroundColor: t }),
    (e == `button` || e == `pill`) && n && (r = { ...(r ?? {}), color: n }),
    r
  );
}
function fa(e, t) {
  let n = (
    typeof e == `string`
      ? e
      : Array.isArray(e) && e.length == 1 && typeof e[0] == `string`
        ? e[0]
        : void 0
  )?.trim();
  return !n || !t || n != t.trim();
}
function pa(e) {
  let t = lt(w(e.args) || w(e.args, `href`)),
    n = w(e.args, `style`),
    r = w(e.args, `id`),
    i = Gr(w(e.args, `buttoncolor`) || w(e.args, `bgcolor`), void 0),
    a = Gr(w(e.args, `labelcolor`) || w(e.args, `color`), void 0),
    o = la(n),
    s = e.context.event,
    c = ie(t, e.language, s?.rtime32_last_modified),
    l = Zi(fa(e.children, t) ? `` : (t ?? ``));
  if (l && t) return l.fnBBComponent(t, { event: e.context.event });
  if (c === void 0 || c == null) return e.children || ``;
  t = typeof c == `string` ? c : c[1];
  let u = da(n, i, a);
  return typeof t == `string` && t.length > 0 && t[0] == `#`
    ? (0, M.jsx)(qt, { className: o, href: t, style: u, children: e.children })
    : t == `steam://settings/account`
      ? (0, M.jsx)(cn, {
          className: o,
          href: `steam://settings/account`,
          children: e.children,
        })
      : (0, M.jsx)(Ye, {
          className: o,
          url: t,
          event: e.context.event,
          id: r,
          style: u,
          children: e.children,
        });
}
function ma(e) {
  let t = w(e.args, `href`),
    n = Zi(t);
  return n
    ? n.fnBBComponent(t, { event: e.context.event })
    : (0, M.jsx)(pa, { ...e });
}
var ha = `hPeepTEP2A0-`,
  ga = `RzxfM12jbio-`,
  _a = `kQJ64kMGQbg-`,
  va = `_74WMutU3Gxc-`,
  ya = (0, N.createContext)({});
function ba(e) {
  let {
      autoplayEnabled: t,
      setAutoplayEnabled: n,
      playerVolume: r,
      setPlayerVolume: i,
      audioMuted: a,
      setAudioMuted: o,
      children: s,
    } = e,
    c = (0, N.useMemo)(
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
  return (0, M.jsx)(ya.Provider, { value: c, children: s });
}
function xa() {
  return (0, N.useContext)(ya);
}
var Sa = 5,
  Ca = (function (e) {
    return (
      (e[(e.None = 0)] = `None`),
      (e[(e.Play = 1)] = `Play`),
      (e[(e.Pause = 2)] = `Pause`),
      e
    );
  })({}),
  P = class {
    m_elVideo = null;
    m_player = null;
    m_listeners = new rr();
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
    m_eFailureReason = mt.Invalid;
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
        (this.m_player = new gt(this.m_elVideo)),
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
        (this.m_eFailureReason = e.detail || mt.PlaybackError));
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
        (Da(this.m_player, this.m_strStatsURL, this.m_eFailureReason),
        (this.m_bSentStats = !0));
    }
  };
(E([l], P.prototype, `m_bPaused`, void 0),
  E([l], P.prototype, `m_bUserInputNeeded`, void 0),
  E([l], P.prototype, `m_bMuted`, void 0),
  E([l], P.prototype, `m_nVolume`, void 0),
  E([l], P.prototype, `m_eFailureReason`, void 0),
  E([l], P.prototype, `m_maxDimensions`, void 0),
  E([l], P.prototype, `m_bPlaybackStarted`, void 0),
  E([l], P.prototype, `m_bBuffering`, void 0),
  E([l], P.prototype, `m_bHasCaptions`, void 0),
  E([l], P.prototype, `m_bShowingCaption`, void 0),
  E([l], P.prototype, `m_nPlaybackTime`, void 0),
  E([l], P.prototype, `m_nVideoStartTime`, void 0),
  E([l], P.prototype, `m_nVideoDuration`, void 0),
  E([l], P.prototype, `m_nBufferedEndTime`, void 0),
  E([i.bound], P.prototype, `OnVideoPlaying`, null),
  E([O], P.prototype, `OnVideoPause`, null),
  E([i.bound], P.prototype, `OnVideoTimeUpdate`, null),
  E([O], P.prototype, `OnVolumeChange`, null),
  E([O], P.prototype, `OnVideoEnd`, null),
  E([O], P.prototype, `OnVideoValveEnded`, null),
  E([O], P.prototype, `OnDownloadFailed`, null),
  E([O], P.prototype, `OnUserInputNeeded`, null),
  E([i.bound], P.prototype, `OnMetadataChanged`, null),
  E([i.bound], P.prototype, `OnCaptionsChange`, null),
  E([O], P.prototype, `UserInputReceived`, null),
  E([i.bound], P.prototype, `SetMuteInternal`, null),
  E([O], P.prototype, `SendStats`, null));
function wa(e, t, n, r, i, a, o) {
  let s = xa(),
    c = (0, N.useRef)(void 0);
  c.current ||= new P(s);
  let l = Fn(
    (i) => {
      if (i) return (c.current.Start(i, e, t, n, r), () => c.current.Stop());
    },
    [c, e, t, r],
  );
  return (
    (0, N.useEffect)(() => {
      c.current.UpdatePersistState(s);
    }, [s]),
    (0, N.useEffect)(() => {
      c.current.SetPlaybackEndCallback(i);
    }, [i]),
    (0, N.useEffect)(() => {
      c.current.SetOnPlayPauseChangeCallback(a);
    }, [a]),
    (0, N.useEffect)(() => {
      (c.current.SetOnMuteChangeCallback(o), o && o(c.current.GetMuted()));
    }, [o]),
    [l, c.current]
  );
}
function Ta(e, t) {
  ((t = !!t),
    (0, N.useEffect)(() => {
      e.SetMuteWhenAutoplayBlocked(t);
    }, [e, t]));
}
function Ea(e, t) {
  let n = (0, N.useRef)(!1),
    r = (0, N.useRef)(!1),
    i = (0, N.useRef)(!1);
  return (
    (0, N.useEffect)(() => {
      n.current != t &&
        (t ? ((r.current = e.IsPaused()), e.Pause()) : r.current || e.Play(),
        (n.current = t));
    }, [t, n, r, e]),
    t || (i.current = !0),
    !i.current
  );
}
function Da(e, t, n) {
  if (!navigator || navigator.sendBeacon === void 0) return;
  let r = e.GetDASHPlayerStats().GetPlayerStatsSummary(),
    i = e.GetAndCloseWatchedIntervals();
  if (i.reduce((e, t) => e + (t[1] - t[0]), 0) < Sa && n == mt.Invalid) return;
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
function Oa(e, t) {
  if (!e || Yn(e) || Pn(e) || !t) return;
  let n = e.getElementsByTagName(`video`);
  if (n.length == 0) return;
  let r = n[0];
  r.webkitSetPresentationMode && r.webkitSetPresentationMode(`fullscreen`);
}
(0, N.createContext)(void 0);
function ka(e) {
  return e ? e instanceof HTMLDialogElement : !1;
}
function Aa(e) {
  return e ? e.hasAttribute(`popover`) : !1;
}
var ja = (0, N.createContext)(void 0);
function Ma(e) {
  let {
      iosVideoFallback: t,
      supportsTheater: n,
      supportsFullscreen: r,
      children: i,
    } = e,
    a = (0, N.useRef)(null),
    o = (0, N.useRef)(null),
    [s, c] = (0, N.useState)(`none`);
  (an(s == `theater`), (n = !!n), (r = !!r));
  let l = Fn(
      (e) => {
        if (((o.current = e), !e)) return;
        let t = () => {
          c((t) => (Yn(e) ? `fullscreen` : t == `fullscreen` ? `none` : t));
        };
        return (
          e.addEventListener(`fullscreenchange`, t),
          () => e.removeEventListener(`fullscreenchange`, t)
        );
      },
      [c],
    ),
    u = Fn(
      (e) => {
        if (((a.current = e), !e)) return;
        let t = () => {
            c((e) => (e == `theater` ? `none` : e));
          },
          n = (t) => {
            t.currentTarget == t.target && ka(e) && e.close();
          },
          r = (e) => {
            e.newState == `close` && t();
          },
          i = new rr();
        return (
          ka(e)
            ? (i.AddEventListener(e, `close`, t),
              i.AddEventListener(e, `click`, n))
            : Aa(e)
              ? i.AddEventListener(e, `beforetoggle`, r)
              : St(!1, `Was expecting a dialog or popover`),
          () => i.Unregister()
        );
      },
      [c],
    ),
    d = (0, N.useCallback)(
      (e) => {
        let n = o.current,
          r = a.current;
        (n &&
          (e != `fullscreen` && Yn(n) && wn(n),
          e == `fullscreen` && Oa(n, !!t)),
          ka(r) &&
            (e != `theater` && r.open && r.close(),
            e == `theater` && r.showModal()),
          Aa(r) &&
            (e != `theater` && r.matches(`:popover-open`) && r.hidePopover(),
            e == `theater` && r.showPopover()),
          c(e));
      },
      [t],
    );
  (0, N.useEffect)(() => {
    s == `theater` && !n && d(`none`);
  }, [d, s, n]);
  let f = (0, N.useMemo)(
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
  return (0, M.jsx)(ja.Provider, { value: f, children: i });
}
function Na() {
  return (0, N.useContext)(ja);
}
function Pa(e, t) {
  return (0, N.useCallback)(() => {
    e && (e.strMode == t ? e.fnSetMode(`none`) : e.fnSetMode(t));
  }, [e, t]);
}
var Fa = `A5RRwjvEUvY-`,
  Ia = `-H-CbOmskAk-`,
  La = `BhmPQ-Xd2d8-`,
  Ra = `_7zvFUI6bX2k-`,
  za = `uacZ-90MOII-`,
  Ba = `k9Sm1n-4mwI-`,
  Va = `EE0MOLi31qY-`,
  Ha = `_7GE4TR2MB3I-`,
  Ua = `pQYV6KivA1I-`,
  Wa = `pEu8vzuL1UY-`,
  Ga = `ntDKWvpd0tk-`,
  Ka = `m9RGLw-x46M-`;
function qa() {
  return Fn((e) => {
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
var Ja = (0, N.forwardRef)(function (e, t) {
    let { children: n, ...r } = e,
      i = qa(),
      a = Tt(i, t);
    return (0, M.jsx)(`div`, { ref: a, ...r, children: n });
  }),
  Ya = 2e3,
  Xa = 500,
  Za = 4e3,
  Qa = -1,
  $a = N.createContext(void 0);
function eo() {
  return (0, N.useContext)($a);
}
function to(e, t, n) {
  return (0, N.useMemo)(
    () => ({ m_bMenuVisible: e, m_fnSetMenuVisible: t, m_refMenuLayer: n }),
    [e, t, n],
  );
}
function no() {
  let e = eo();
  return e ? e.m_bMenuVisible : !1;
}
function ro() {
  let e = eo();
  St(e, `Missing controls context`);
  let t = e.m_fnSetMenuVisible;
  return ((0, N.useEffect)(() => (t(!0), () => t(!1)), [t]), e.m_refMenuLayer);
}
function io(e, t) {
  let [n, r] = so(e);
  return [n || t, r];
}
function ao(e) {
  return e.pointerType == `touch` ? Za : Ya;
}
function oo() {
  return Xa;
}
function so(e) {
  let [t, n] = uo(),
    r = (0, N.useRef)(void 0),
    i = (0, N.useRef)(!1),
    a = (0, N.useRef)({ element: void 0, bKeepControls: !1 }),
    o = (0, N.useCallback)(
      (e) => {
        if (e.target == a.current.element) return;
        let t = co(e);
        a.current = { element: e.target, bKeepControls: t };
      },
      [a],
    ),
    s = (0, N.useCallback)(
      (e) => {
        a.current.bKeepControls || i.current ? n(!0, 0) : n(!0, e);
      },
      [a, i, n],
    );
  (F(e),
    fo(
      e,
      (0, N.useCallback)(
        (e) => {
          ((i.current = e), s(Ya));
        },
        [i, s],
      ),
    ),
    po(
      e,
      (0, N.useCallback)(() => {
        s(Ya);
      }, [s]),
    ));
  let c = (0, N.useCallback)(
      (e) => {
        e.pointerType != `touch` && (o(e), s(ao(e)));
      },
      [s, o],
    ),
    l = (0, N.useCallback)(
      (e) => {
        e.pointerType != `touch` && (o(e), s(ao(e)));
      },
      [o, s],
    ),
    u = (0, N.useCallback)(
      (e) => {
        e.pointerType != `touch` &&
          ((a.current = { element: void 0, bKeepControls: !1 }), s(oo()));
      },
      [a, s],
    ),
    d = (0, N.useCallback)(
      (e) => {
        r.current = e.currentTarget;
      },
      [r],
    ),
    f = (0, N.useCallback)(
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
      onPointerUp: (0, N.useCallback)(
        (e) => {
          let t = r.current;
          ((r.current = void 0), e.currentTarget == t && s(ao(e)));
        },
        [s],
      ),
      onPointerCancel: f,
    },
  ];
}
function co(e) {
  let t = e.target,
    n = e.currentTarget;
  for (; t && t != n;) {
    if (t.dataset?.keepcontrols == `true`) return !0;
    t = t.parentElement;
  }
  return !1;
}
function lo(e) {
  let t = (0, N.useRef)(Qa);
  return {
    onPointerDown: (0, N.useCallback)(
      (e) => {
        (e.pointerType !== `mouse` || e.button == 0) &&
          (e.currentTarget.setPointerCapture(e.pointerId),
          (t.current = e.pointerId));
      },
      [t],
    ),
    onPointerCancel: (0, N.useCallback)(
      (e) => {
        t.current == e.pointerId && (t.current = Qa);
      },
      [t],
    ),
    onPointerUp: (0, N.useCallback)(
      (n) => {
        if (t.current != n.pointerId) return;
        (n.currentTarget.releasePointerCapture(n.pointerId), (t.current = Qa));
        let r = n.currentTarget.getBoundingClientRect(),
          { clientX: i, clientY: a } = n;
        i >= r.left && i <= r.right && a >= r.top && a <= r.bottom && e(n);
      },
      [t, e],
    ),
  };
}
function uo() {
  let [e, t] = (0, N.useState)(!1),
    n = (0, N.useRef)(void 0),
    r = (0, N.useCallback)(
      (e, r) => {
        ((n.current &&= (window.clearTimeout(n.current), void 0)),
          t(e),
          e && r != 0 && (n.current = window.setTimeout(() => t(!1), r)));
      },
      [t],
    );
  return (
    (0, N.useEffect)(
      () => () => {
        n.current && window.clearTimeout(n.current);
      },
      [],
    ),
    [e, r]
  );
}
function fo(e, t) {
  let n = (0, N.useRef)(!0),
    r = F(e);
  (0, N.useEffect)(() => {
    let e = n.current;
    ((n.current = !1), (!e || r) && t(r));
  }, [r, t, n]);
}
function po(e, t) {
  let r = (0, N.useRef)(!0),
    i = n(() => e.GetMuted());
  (0, N.useEffect)(() => {
    let e = r.current;
    ((r.current = !1), !e && t());
  }, [i, t, r]);
}
function mo(e) {
  let [t, r] = n(() => [e.GetMuted(), e.GetVolume()]);
  return [
    t,
    r,
    (0, N.useCallback)(
      (t) => {
        (e.SetMute(!1), e.SetVolume(t));
      },
      [e],
    ),
    (0, N.useCallback)(() => e.SetMute(!t), [t, e]),
  ];
}
function ho(e) {
  return n(() => [
    e.GetPlaybackTime(),
    e.GetTimelineDuration(),
    e.GetBufferedEndTime(),
  ]);
}
function go(e) {
  return n(() => e.GetFailureReason());
}
function F(e) {
  return n(() => e.IsPaused());
}
function _o(e) {
  return (0, N.useCallback)(() => {
    e.TogglePlayPause();
  }, [e]);
}
function vo(e, t) {
  (0, N.useEffect)(() => {
    let n = a(() => {
      let n = e.GetMaxVideoDimensions();
      t(n ? { nWidth: n.nWidth, nHeight: n.nHeight } : null);
    });
    return () => n();
  }, [e, t]);
}
function yo(e) {
  return n(() => e.HasPlaybackStarted());
}
function bo(e) {
  return n(() => ({
    bHasCaptions: e.HasCaptions(),
    bShowingCaption: e.IsShowingCaption(),
  }));
}
var xo = `cOcEiRe-dIg-`,
  So = `QkF4JCVWpWw-`,
  Co = `_8RH876Wgr7A-`,
  wo = `b0G5PgYKHAM-`,
  To = `_68B-8ItOIlc-`,
  Eo = `GsDewiltMCM-`,
  Do = `BffT7IQWKYg-`,
  Oo = `aejFKWIp7Dg-`,
  ko = `eBjRkRA8NpA-`,
  Ao = `RrXwg35xzWc-`,
  jo = `_98b2uQrBfN4-`,
  Mo = `LCeQJ5hJTnk-`,
  No = `OPuK3adv80Y-`,
  Po = `qFZtjvdCOxo-`,
  Fo = `vzX4l4uGgUg-`,
  Io = `HOEA4Jz0kQU-`,
  Lo = `AAuicaihzn0-`,
  I = {};
((I.arabic = () =>
  k(() => import(`./chunk~15fc297361.js`), [], import.meta.url)),
  (I.brazilian = () =>
    k(() => import(`./chunk~271b0bde8a.js`), [], import.meta.url)),
  (I.bulgarian = () =>
    k(() => import(`./chunk~1cb30bbf4f.js`), [], import.meta.url)),
  (I.czech = () =>
    k(() => import(`./chunk~cbcc556ab5.js`), [], import.meta.url)),
  (I.danish = () =>
    k(() => import(`./chunk~5c75804a95.js`), [], import.meta.url)),
  (I.dutch = () =>
    k(() => import(`./chunk~8c0c792670.js`), [], import.meta.url)),
  (I.english = () =>
    k(() => import(`./chunk~e7d89a4199.js`), [], import.meta.url)),
  (I.finnish = () =>
    k(() => import(`./chunk~06f7875ba1.js`), [], import.meta.url)),
  (I.french = () =>
    k(() => import(`./chunk~3e87475e99.js`), [], import.meta.url)),
  (I.german = () =>
    k(() => import(`./chunk~914182d6d9.js`), [], import.meta.url)),
  (I.greek = () =>
    k(() => import(`./chunk~7176660b7d.js`), [], import.meta.url)),
  (I.hungarian = () =>
    k(() => import(`./chunk~87b3222571.js`), [], import.meta.url)),
  (I.indonesian = () =>
    k(() => import(`./chunk~5510fc6d67.js`), [], import.meta.url)),
  (I.italian = () =>
    k(() => import(`./chunk~643e72814a.js`), [], import.meta.url)),
  (I.japanese = () =>
    k(() => import(`./chunk~dfdc60a744.js`), [], import.meta.url)),
  (I.koreana = () =>
    k(() => import(`./chunk~3b423a4cf9.js`), [], import.meta.url)),
  (I.latam = () =>
    k(() => import(`./chunk~1e2e824c4a.js`), [], import.meta.url)),
  (I.malay = () =>
    k(() => import(`./chunk~3770e3453d.js`), [], import.meta.url)),
  (I.norwegian = () =>
    k(() => import(`./chunk~d4c8a21b7c.js`), [], import.meta.url)),
  (I.polish = () =>
    k(() => import(`./chunk~4d4be3bbe6.js`), [], import.meta.url)),
  (I.portuguese = () =>
    k(() => import(`./chunk~0145d99c18.js`), [], import.meta.url)),
  (I.romanian = () =>
    k(() => import(`./chunk~de571667db.js`), [], import.meta.url)),
  (I.russian = () =>
    k(() => import(`./chunk~8d38d8594a.js`), [], import.meta.url)),
  (I.sc_schinese = () =>
    k(() => import(`./chunk~57306d4383.js`), [], import.meta.url)),
  (I.schinese = () =>
    k(() => import(`./chunk~54799c0222.js`), [], import.meta.url)),
  (I.spanish = () =>
    k(() => import(`./chunk~853e04c5a4.js`), [], import.meta.url)),
  (I.swedish = () =>
    k(() => import(`./chunk~93b2fc55fc.js`), [], import.meta.url)),
  (I.tchinese = () =>
    k(() => import(`./chunk~72ca3fead7.js`), [], import.meta.url)),
  (I.thai = () =>
    k(() => import(`./chunk~9fe0450caa.js`), [], import.meta.url)),
  (I.turkish = () =>
    k(() => import(`./chunk~e65ab760ae.js`), [], import.meta.url)),
  (I.ukrainian = () =>
    k(() => import(`./chunk~4787f8286c.js`), [], import.meta.url)),
  (I.vietnamese = () =>
    k(() => import(`./chunk~31d1f07f01.js`), [], import.meta.url)));
async function Ro(e) {
  if (I[e]) return await I[e]();
}
var L = ar(Ro);
function zo(e) {
  switch (e) {
    case 1:
      return L.Localize(`#StoreTrailer_Title_Category_Gameplay`);
    case 2:
      return L.Localize(`#StoreTrailer_Title_Category_Teaser`);
    case 3:
      return L.Localize(`#StoreTrailer_Title_Category_Cinematic`);
    case 4:
      return L.Localize(`#StoreTrailer_Title_Category_Update`);
    case 5:
      return L.Localize(`#StoreTrailer_Title_Category_Accolades`);
    case 6:
      return L.Localize(`#StoreTrailer_Title_Category_Interview`);
  }
  return L.Localize(`#StoreTrailer_Title_Category_Unknown`);
}
var Bo = `12px`,
  Vo = `LzRinklSJ-4-`,
  Ho = `_2uk-hbrhKFI-`,
  Uo = `Y9S-qDK8XPE-`,
  Wo = 4,
  Go = parseInt(Bo);
function Ko(e) {
  let { refButton: t, onClose: n, scroll: r, children: i } = e,
    a = (0, N.useRef)(null),
    [o, s] = (0, N.useState)({ nLeft: 0, nTop: 0 }),
    c = ro(),
    l = Fn(
      (e) => {
        if (((a.current = e), !e)) return;
        let r = (r) => {
          let i = xn(e, r.target),
            a = xn(t.current, r.target);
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
    ((0, N.useLayoutEffect)(() => {
      if (!a.current || !t.current || !c.current) return;
      let e = a.current.getBoundingClientRect(),
        n = c.current.getBoundingClientRect(),
        r = t.current.getBoundingClientRect(),
        i = n.right - n.left,
        o = r.right - r.left,
        l = r.left - n.left + o / 2,
        u = e.right - e.left,
        d = En(l - u / 2, 0 + Wo, i - u - Wo),
        f = e.bottom - e.top,
        p = r.top - Go - f - n.top;
      s({ nLeft: d, nTop: p });
    }, [a, t, c]),
    !c.current || !i)
  )
    return null;
  let u = { left: o.nLeft, top: o.nTop },
    d = A(Vo, !!r && `kaHR0KlvcO4-`),
    f = (0, M.jsx)(`div`, {
      ref: l,
      style: u,
      className: d,
      role: `menu`,
      children: i,
    });
  return cr.createPortal(f, c.current);
}
function qo(e) {
  return (0, M.jsx)(`div`, { className: Uo, role: `separator` });
}
function Jo(e) {
  let { onClick: t, checked: n, children: r } = e,
    [i, a] = un(),
    o = A(Ho, n && `vi2dzrdIGJY-`),
    s = `#2d73ff`,
    c = `#00ccff`;
  return (
    i && ((s = `#eeeeee`), (c = `#ffffff`)),
    (0, M.jsxs)(`div`, {
      className: o,
      role: `menuitemcheckbox`,
      "aria-checked": n,
      tabIndex: 0,
      onClick: t,
      onKeyDown: (e) => {
        (e.key === `Enter` || e.key === ` `) && (e.preventDefault(), t());
      },
      ...a,
      children: [r, n && (0, M.jsx)(on, { color: s, highlightColor: c })],
    })
  );
}
function Yo(e) {
  let { player: t, refButton: n, onClose: r } = e,
    i = xa(),
    a = t.GetVideoRepresentations().map((e) => {
      let n = () => {
          (t.SetVideoRepresentation(e), r());
        },
        i = Zo(e);
      return (0, M.jsx)(
        Jo,
        { onClick: n, checked: e.selected, children: i },
        e.id,
      );
    }),
    o = a.length > 1,
    s = !!i.m_fnSetAutoplayEnabled,
    c = o || !s;
  return (0, M.jsxs)(Ko, {
    refButton: n,
    onClose: r,
    children: [
      c && a,
      s && c && (0, M.jsx)(qo, {}),
      s && (0, M.jsx)(Xo, { onClose: r }),
    ],
  });
}
function Xo(e) {
  let { onClose: t } = e,
    n = xa(),
    r = n.m_bAutoplayEnabled == 1,
    i = (0, N.useCallback)(() => {
      (n.m_fnSetAutoplayEnabled && n.m_fnSetAutoplayEnabled(!r), t());
    }, [r, n, t]);
  return (
    N.use(L.Ready()),
    (0, M.jsx)(Jo, {
      onClick: i,
      checked: r,
      children: L.Localize(`#StoreTrailer_AutoPlayVideos`),
    })
  );
}
function Zo(e) {
  return vt(e)
    ? L.Localize(`#TrailerPlayer_Quality_Auto`)
    : e.height == 2160
      ? `2160p (4k)`
      : `${e.height}p`;
}
function Qo(e) {
  let { player: t, refButton: n, onClose: r } = e,
    i = At(j.LANGUAGE),
    a = (0, N.useMemo)(() => {
      let e = [...t.GetCaptionRepresentations()],
        n = e.findIndex((e) => e.m_eLanguage == i);
      return (n > 0 && Ht(e, n, 0), e);
    }, [i, t]),
    o = [];
  for (let e of a)
    (o.push(
      (0, M.jsx)(
        Jo,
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
      e.m_eLanguage == i && o.push((0, M.jsx)(qo, {})));
  return o.length == 0
    ? null
    : (0, M.jsx)(Ko, { refButton: n, onClose: r, scroll: !0, children: o });
}
var $o = 4,
  es = 130,
  R = N.forwardRef(function (e, t) {
    let {
        tooltip: n,
        onActivate: r,
        size: i,
        children: a,
        disableTooltip: o,
      } = e,
      s = no(),
      c = lo(r);
    return (0, M.jsx)(jn, {
      toolTipContent: n,
      direction: `top`,
      usePointerEvents: !0,
      bDisabled: s || o,
      children: (0, M.jsx)(`div`, {
        ref: t,
        className: xo,
        ...c,
        "data-keepcontrols": !0,
        children: a,
      }),
    });
  });
function ts(e) {
  let { player: t } = e,
    [n, r] = ho(t),
    i = er(n, !1),
    a = er(r, !1);
  return (0, M.jsxs)(`div`, {
    className: So,
    children: [
      (0, M.jsx)(`span`, { children: i }),
      (0, M.jsx)(`span`, { className: Co, children: `/` }),
      (0, M.jsx)(`span`, { children: a }),
    ],
  });
}
function ns(e) {
  let t = Na(),
    n = Pa(t, `theater`);
  if (!t || !t.bSupportsTheater) return null;
  N.use(L.Ready());
  let r = t.strMode == `theater`,
    i = r ? (0, M.jsx)(ht, {}) : (0, M.jsx)(_t, {}),
    a = L.Localize(
      r
        ? `#TrailerPlayer_ExitTheater_Tooltip`
        : `#TrailerPlayer_EnterTheater_Tooltip`,
    );
  return (0, M.jsx)(R, { onActivate: n, tooltip: a, children: i });
}
function rs(e) {
  let t = Na(),
    n = Pa(t, `fullscreen`);
  if (!t || !t.bSupportsFullscreen) return null;
  N.use(L.Ready());
  let r = t.strMode == `fullscreen`,
    i = r ? (0, M.jsx)(Jn, {}) : (0, M.jsx)(dt, {}),
    a = L.Localize(
      r
        ? `#TrailerPlayer_ExitFullScreen_Tooltip`
        : `#TrailerPlayer_FullScreen_Tooltip`,
    );
  return (0, M.jsx)(R, { onActivate: n, tooltip: a, children: i });
}
function is(e) {
  let { player: t } = e,
    [n, r] = (0, N.useState)(!1),
    i = (0, N.useCallback)(() => r(!1), [r]),
    a = (0, N.useRef)(null),
    o = Lt(),
    s = (0, N.useCallback)(() => {
      r((e) => !e);
    }, [r]),
    c = A(wo, n && `cXAaD-hLPZ0-`);
  return (
    N.use(L.Ready()),
    (0, M.jsxs)(M.Fragment, {
      children: [
        (0, M.jsx)(R, {
          ref: a,
          onActivate: s,
          tooltip: L.Localize(`#TrailerPlayer_Settings_Tooltip`),
          disableTooltip: o,
          children: (0, M.jsx)(tn, { className: c }),
        }),
        n && (0, M.jsx)(Yo, { player: t, refButton: a, onClose: i }),
      ],
    })
  );
}
function as(e) {
  let { player: t } = e,
    [n, r] = (0, N.useState)(!1),
    i = (0, N.useCallback)(() => r(!1), [r]),
    a = (0, N.useRef)(null),
    { bHasCaptions: o, bShowingCaption: s } = bo(t),
    c = (0, N.useCallback)(() => {
      s ? t.DisableCaptions() : r((e) => !e);
    }, [r, t, s]);
  return (
    N.use(L.Ready()),
    o
      ? (0, M.jsxs)(M.Fragment, {
          children: [
            (0, M.jsxs)(R, {
              ref: a,
              onActivate: c,
              tooltip: L.Localize(`#TrailerPlayer_Captions_Tooltip`),
              children: [s && (0, M.jsx)(Mn, {}), !s && (0, M.jsx)(Xn, {})],
            }),
            n && (0, M.jsx)(Qo, { player: t, refButton: a, onClose: i }),
          ],
        })
      : null
  );
}
function os(e) {
  let { player: t, showHoverThumb: n, onTouchSeek: r } = e;
  N.use(L.Ready());
  let i = (0, N.useRef)(null),
    [a, o, s] = ho(t),
    [c, l] = ds(t, r),
    u = ss();
  no() && (l = null);
  let d = ls(t);
  l || (d = void 0);
  let f = { display: `none` };
  l && ((f.left = l.nTickOffset), (f.display = `block`));
  let p = Hn(a, 0, o, 0, 100),
    m = Hn(s, 0, o, 0, 100),
    h = { width: `${p.toFixed(1)}%` },
    g = { width: `${m.toFixed(1)}%` },
    _ = (e) => {
      e.key === `Home`
        ? (e.preventDefault(), t.Seek(0))
        : e.key === `End` &&
          (e.preventDefault(), t.Seek(t.GetTimelineDuration()));
    },
    v = A(To, l && `OXlEV5w6w1E-`);
  return (0, M.jsxs)(`div`, {
    ref: u,
    className: v,
    "data-keepcontrols": !!l,
    role: `slider`,
    tabIndex: 0,
    "aria-label": L.Localize(`#TrailerPlayer_Seek_Label`),
    "aria-valuemin": 0,
    "aria-valuemax": Math.round(o),
    "aria-valuenow": Math.round(a),
    "aria-valuetext": `${er(a, !1)} / ${er(o, !1)}`,
    onClick: d,
    onKeyDown: _,
    onPointerMove: c.onPointerMove,
    onPointerLeave: c.onPointerLeave,
    onPointerDown: c.onPointerDown,
    onLostPointerCapture: c.onLostPointerCapture,
    children: [
      (0, M.jsxs)(`div`, {
        ref: i,
        className: Eo,
        onPointerEnter: c.onPointerEnter,
        children: [
          (0, M.jsx)(`div`, { className: A(Do, Oo), style: g }),
          (0, M.jsx)(`div`, { className: A(Do, ko), style: h }),
          (0, M.jsx)(`div`, { className: A(Ao), style: f }),
        ],
      }),
      (0, M.jsx)(cs, { refTimeline: i, hoverState: l, showHoverThumb: n }),
    ],
  });
}
function ss() {
  return Fn((e) => {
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
function cs(e) {
  let { refTimeline: t, hoverState: n, showHoverThumb: r } = e,
    i = (0, N.useRef)(null),
    [a, o] = (0, N.useState)({ nHoverLeft: 0, bFitsInParent: !1 });
  if (
    ((0, N.useLayoutEffect)(() => {
      if (!n || !i.current || !t.current) return;
      let e = t.current.getBoundingClientRect(),
        r = i.current.getBoundingClientRect(),
        a = e.right - e.left,
        s = r.right - r.left,
        c = En(n.nTickOffset - s / 2, 0 + $o, a - s - $o),
        l = wt(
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
    let e = es / l.nThumbnailHeight;
    c = {
      width: `${l.nThumbnailWidth * e}px`,
      height: `${l.nThumbnailHeight * e}px`,
      backgroundImage: `url(${l.strTileURL})`,
      backgroundPosition: `-${l.x * e}px -${l.y * e}px`,
      backgroundSize: `${l.nImageWidth * e}px ${l.nImageHeight * e}px`,
      backgroundRepeat: `no-repeat`,
    };
  }
  return (0, M.jsxs)(`div`, {
    ref: i,
    style: s,
    className: jo,
    children: [
      !!l && (0, M.jsx)(`div`, { style: c, className: `nCXGrQlbkbg-` }),
      (0, M.jsx)(`span`, {
        className: Mo,
        children: rt(n.nPlaybackSeconds, !0),
      }),
    ],
  });
}
function ls(e) {
  return (0, N.useCallback)(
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
function us(e, t, n) {
  let r = n - t.left,
    i = t.right - t.left;
  r = En(r, 0, i);
  let a = r / i,
    o = Math.floor(e.GetTimelineDuration() * a),
    s = e.GetThumbnail(o);
  return s ? { nTickOffset: r, nPlaybackSeconds: o, thumbnail: s } : null;
}
function ds(e, t) {
  let [n, r] = (0, N.useState)(null),
    i = (0, N.useRef)(null),
    a = (0, N.useRef)(null);
  return [
    {
      onPointerEnter: (0, N.useCallback)(
        (t) => {
          if (t.pointerType != `mouse` && t.pointerType != `pen`) return;
          i.current = t.currentTarget;
          let n = us(e, i.current.getBoundingClientRect(), t.clientX);
          r(n);
        },
        [i, r, e],
      ),
      onPointerMove: (0, N.useCallback)(
        (n) => {
          let o = i.current;
          if (((o ||= a.current), !o)) return;
          let s = us(e, o.getBoundingClientRect(), n.clientX);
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
      onPointerLeave: (0, N.useCallback)(
        (e) => {
          i.current && ((i.current = null), r((e) => null));
        },
        [r],
      ),
      onPointerDown: (0, N.useCallback)(
        (n) => {
          ((a.current = n.currentTarget),
            a.current.setPointerCapture(n.pointerId),
            (document.body.style.userSelect = `none`));
          let i = us(e, a.current.getBoundingClientRect(), n.clientX);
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
      onLostPointerCapture: (0, N.useCallback)(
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
function fs(e) {
  let { player: t } = e,
    n = go(t);
  N.use(L.Ready());
  let r = ``;
  return (
    n == mt.UnsupportedMediaType
      ? (r = L.Localize(`#TrailerPlayer_Error_UnsupportedCodec`))
      : n != mt.Invalid && (r = L.Localize(`#TrailerPlayer_Error_Playback`)),
    r
      ? (0, M.jsx)(`div`, {
          className: No,
          children: (0, M.jsx)(`span`, { children: r }),
        })
      : null
  );
}
function ps(e) {
  let { player: t } = e,
    [n, r, i, a] = mo(t);
  N.use(L.Ready());
  let o = Lt(),
    s = n ? (0, M.jsx)(Et, {}) : (0, M.jsx)(Nt, {}),
    c = L.Localize(
      n ? `#TrailerPlayer_Unmute_Tooltip` : `#TrailerPlayer_Mute_Tooltip`,
    );
  return (0, M.jsx)(R, {
    onActivate: a,
    tooltip: c,
    disableTooltip: o,
    children: s,
  });
}
function ms(e) {
  let { player: t } = e,
    n = F(t);
  N.use(L.Ready());
  let r = n ? (0, M.jsx)(ft, {}) : (0, M.jsx)(pt, {}),
    i = L.Localize(
      n ? `#TrailerPlayer_Play_Tooltip` : `#TrailerPlayer_Pause_Tooltip`,
    ),
    a = _o(t);
  return (0, M.jsx)(R, { onActivate: a, tooltip: i, children: r });
}
function hs(e) {
  let { category: t, title: n } = e,
    r = zo(t);
  return (0, M.jsxs)(`div`, {
    className: Po,
    children: [
      (0, M.jsx)(`span`, { className: Fo, children: r }),
      (0, M.jsx)(`span`, { className: Io }),
      (0, M.jsx)(`span`, { className: Lo, children: n }),
    ],
  });
}
function gs(e, t, n) {
  let r = yo(t),
    [i, a] = (0, N.useState)(``),
    o = (0, N.useRef)(0);
  ((0, N.useEffect)(() => {
    r &&
      !n &&
      i == `` &&
      (a(`active`), (o.current = window.setTimeout(() => a(`complete`), 4e3)));
  }, [r, n, i, o, a]),
    (0, N.useEffect)(() => {
      n && (a(`complete`), window.clearTimeout(o.current));
    }, [n]),
    (0, N.useEffect)(() => () => window.clearTimeout(o.current), []));
  let s = (0, N.useRef)(!1);
  return (
    i == `complete` && !n && (s.current = !0),
    e == `once` && s.current ? !1 : i == `active` || n
  );
}
var _s = 200,
  vs = 5e3;
function ys(e) {
  let { player: t, category: n, title: r, focus: i } = e,
    a = (0, N.useRef)(null),
    o = (0, N.useRef)(null),
    [s, c] = io(t, !1),
    [l, u] = (0, N.useState)(!1),
    d = to(l, u, a);
  s ||= l;
  let f = bs(t),
    p = Mt(!!i),
    m = A(La, s && `YnJEGhfB0wI-`);
  return (0, M.jsx)($a.Provider, {
    value: d,
    children: (0, M.jsxs)(`div`, {
      ref: p,
      className: m,
      ...c,
      onKeyDown: f,
      tabIndex: 0,
      children: [
        (0, M.jsxs)(`div`, {
          className: Ra,
          children: [
            (0, M.jsx)(Cs, { player: t, enabled: s && !l }),
            (0, M.jsx)(Ts, {}),
            (0, M.jsxs)(Ja, {
              ref: o,
              className: Va,
              children: [
                (0, M.jsx)(os, { player: t, showHoverThumb: !0 }),
                (0, M.jsxs)(`div`, {
                  className: Ha,
                  children: [
                    (0, M.jsxs)(`div`, {
                      className: Ua,
                      children: [
                        (0, M.jsx)(ms, { player: t }),
                        (0, M.jsx)(Es, { player: t, refControlsHover: o }),
                        (0, M.jsx)(ts, { player: t }),
                      ],
                    }),
                    (0, M.jsxs)(`div`, {
                      className: Wa,
                      children: [
                        (0, M.jsx)(as, { player: t }),
                        (0, M.jsx)(is, { player: t }),
                        (0, M.jsx)(ns, {}),
                        (0, M.jsx)(rs, {}),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
        (0, M.jsx)(Ss, {
          player: t,
          controlsVisible: s,
          category: n,
          title: r,
        }),
        (0, M.jsx)(`div`, { ref: a, className: Ka }),
      ],
    }),
  });
}
function bs(e) {
  let t = Pa(Na(), `fullscreen`);
  return (0, N.useCallback)(
    (n) => {
      n.repeat ||
        (n.code == `Space`
          ? (e.TogglePlayPause(), n.preventDefault())
          : n.code == `ArrowLeft`
            ? e.SeekRelative(-5)
            : n.code == `ArrowRight`
              ? e.SeekRelative(vs / 1e3)
              : n.key == `f` || n.key == `F`
                ? (t(), n.preventDefault())
                : (n.key == `m` || n.key == `M`) &&
                  (e.SetMute(!e.GetMuted()), n.preventDefault()));
    },
    [e, t],
  );
}
function xs(e, t) {
  let n = (0, N.useRef)(null),
    r = (0, N.useRef)(1),
    i = (0, N.useRef)(0),
    [a, o] = (0, N.useState)([]),
    s = (0, N.useCallback)(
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
            : (i.current = window.setTimeout(l, _s))
          : l();
      },
      [n, i, e, o, t],
    ),
    c = (0, N.useCallback)(
      (e) => {
        o((t) => t.filter((t) => t.nID != e));
      },
      [o],
    );
  return (
    (0, N.useEffect)(
      () => () => {
        (window.clearTimeout(i.current), (i.current = 0));
      },
      [i],
    ),
    { refBackground: n, inputEvents: lo(s), clickEvents: a, fnRemoveEvent: c }
  );
}
function Ss(e) {
  let { player: t, controlsVisible: n, category: r, title: i } = e,
    a = gs(`once`, t, n);
  if (r == 0 || !i) return null;
  let o = A(Ba, a && `YnJEGhfB0wI-`);
  return (0, M.jsx)(`div`, {
    className: o,
    children: (0, M.jsx)(hs, { category: r, title: i }),
  });
}
function Cs(e) {
  let { player: t, enabled: n } = e,
    {
      refBackground: r,
      inputEvents: i,
      clickEvents: a,
      fnRemoveEvent: o,
    } = xs(t, Pa(Na(), `fullscreen`)),
    s = A(Fa, n && `T3UUyZ88ees-`);
  return (0, M.jsx)(`div`, {
    ref: r,
    className: s,
    ...i,
    children: a.map((e) =>
      (0, M.jsx)(ws, { event: e, removeEvent: o }, `icon_${e.nID}`),
    ),
  });
}
function ws(e) {
  let { event: t, removeEvent: n } = e,
    r = t.nID,
    i = (0, N.useCallback)(() => {
      n(r);
    }, [r, n]),
    a = null;
  return (
    t.eState == Ca.Play
      ? (a = (0, M.jsx)(ft, {}))
      : t.eState == Ca.Pause && (a = (0, M.jsx)(pt, {})),
    (0, M.jsx)(`div`, { className: Ia, onAnimationEnd: i, children: a })
  );
}
function Ts(e) {
  return (0, M.jsx)(`div`, { className: za });
}
function Es(e) {
  let { player: t, refControlsHover: n } = e,
    [r, i, a, o] = mo(t),
    [s, c] = Ds(n),
    l;
  l =
    r || i === 0
      ? (0, M.jsx)(Et, {})
      : i < 0.3
        ? (0, M.jsx)(Zt, {})
        : i < 0.6
          ? (0, M.jsx)(Rn, {})
          : (0, M.jsx)(Nt, {});
  let u = L.Localize(
    r ? `#TrailerPlayer_Unmute_Tooltip` : `#TrailerPlayer_Mute_Tooltip`,
  );
  return (0, M.jsxs)(`div`, {
    className: Ga,
    onMouseEnter: c,
    "data-keepcontrols": !0,
    children: [
      (0, M.jsx)(R, { onActivate: o, tooltip: u, children: l }),
      s &&
        (0, M.jsx)(`div`, {
          className: `KiYQJsCfGxI-`,
          children: (0, M.jsx)(Yt, {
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
function Ds(e) {
  let [t, n] = (0, N.useState)(!1),
    r = (0, N.useCallback)(() => n(!0), [n]);
  return (
    sn(e, `mouseleave`, (e) => {
      e.target == e.currentTarget && n(!1);
    }),
    [t, r]
  );
}
var Os = `WRCisr6uZYw-`,
  ks = `gbdFcNy5G4k-`,
  As = `lX5nIJvBefY-`,
  js = `iAXbsgjjZHI-`,
  Ms = `-EEbXf-3XVE-`,
  Ns = `iFREa-vsmpo-`,
  Ps = `AP1io-MKcDs-`,
  Fs = `Bxu-c02i-fA-`,
  Is = `pYxY-oYjIxc-`,
  Ls = `xbX-APAH9aY-`,
  Rs = `RjlRnmjZiYM-`,
  zs = 3e3,
  Bs = 1e3;
function Vs(e) {
  let { player: t, category: n, title: r } = e,
    i = (0, N.useRef)(null),
    [a, o] = Hs(i, t, !1),
    s = (0, N.useRef)(null),
    [c, l] = (0, N.useState)(!1),
    u = to(c, l, s);
  a ||= c;
  let [d, f] = qs(t),
    p = A(ks, a && `CjbQpCvOpk4-`),
    m = A(Ns, !!d && `X3KS6LYOx9o-`);
  return (0, M.jsx)($a.Provider, {
    value: u,
    children: (0, M.jsxs)(`div`, {
      className: Os,
      ...o,
      children: [
        (0, M.jsxs)(`div`, {
          ref: i,
          className: p,
          children: [
            (0, M.jsx)(Ks, { thumbnail: d }),
            (0, M.jsx)(Gs, {}),
            (0, M.jsx)(`div`, {
              className: m,
              children: (0, M.jsx)(Js, { player: t }),
            }),
            (0, M.jsxs)(`div`, {
              className: Fs,
              children: [
                (0, M.jsx)(os, {
                  player: t,
                  onTouchSeek: f,
                  showHoverThumb: !1,
                }),
                (0, M.jsxs)(`div`, {
                  className: Is,
                  children: [
                    (0, M.jsx)(`div`, {
                      className: Ls,
                      children: (0, M.jsx)(ts, { player: t }),
                    }),
                    (0, M.jsxs)(`div`, {
                      className: Rs,
                      children: [
                        (0, M.jsx)(ps, { player: t }),
                        (0, M.jsx)(as, { player: t }),
                        (0, M.jsx)(is, { player: t }),
                        (0, M.jsx)(rs, {}),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
        (0, M.jsx)(Ws, {
          player: t,
          controlsVisible: a,
          category: n,
          title: r,
        }),
        (0, M.jsx)(`div`, { ref: s, className: void 0 }),
      ],
    }),
  });
}
function Hs(e, t, n) {
  let [r, i] = Us(e, t);
  return ((r ||= n), [r, i]);
}
function Us(e, t) {
  let [n, r] = uo(),
    i = (0, N.useRef)(null),
    a = (0, N.useRef)(!0),
    o = F(t);
  return (
    (0, N.useEffect)(() => {
      let e = a.current;
      ((a.current = !1), (!e || o) && r(!0, o ? 0 : Bs));
    }, [o, r, a]),
    [
      n,
      {
        onPointerDown: (0, N.useCallback)(
          (e) => {
            i.current = e.target;
          },
          [i],
        ),
        onPointerCancel: (0, N.useCallback)(
          (e) => {
            i.current = null;
          },
          [i],
        ),
        onPointerUp: (0, N.useCallback)(
          (t) => {
            let a = i.current;
            if (((i.current = null), a == null)) return;
            let s = o ? 0 : zs;
            t.target != a || e.current != a ? r(!0, s) : r(!n, s);
          },
          [r, e, o, n],
        ),
      },
    ]
  );
}
function Ws(e) {
  let { player: t, controlsVisible: n, category: r, title: i } = e,
    a = gs(`standard`, t, n);
  if (r == 0 || !i) return null;
  let o = A(Ms, a && !n && `lwGDx-ob6f4-`, n && `FEfadjF0-XY-`);
  return (0, M.jsx)(`div`, {
    className: o,
    children: (0, M.jsx)(hs, { category: r, title: i }),
  });
}
function Gs(e) {
  return (0, M.jsx)(`div`, { className: As });
}
function Ks(e) {
  let { thumbnail: t } = e,
    [n, r] = (0, N.useState)(null),
    i = (0, N.useCallback)(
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
  return (0, M.jsx)(`div`, {
    ref: i,
    className: js,
    children: (0, M.jsx)(`div`, { style: a, className: void 0 }),
  });
}
function qs(e) {
  let [t, n] = (0, N.useState)(null),
    r = (0, N.useRef)(!1),
    i = (0, N.useRef)(null);
  return [
    t,
    N.useCallback(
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
function Js(e) {
  let { player: t } = e,
    n = F(t),
    r = lo(_o(t)),
    i = n ? (0, M.jsx)(ft, {}) : (0, M.jsx)(pt, {});
  return (0, M.jsx)(`div`, { className: Ps, ...r, children: i });
}
var Ys = `_3uW6UUMmrCg-`,
  Xs = `fqgqcMMEHV0-`,
  Zs = `_6koTzpHyyWw-`,
  Qs = `wz7DrfLBweo-`,
  $s = `qHxUvsFtfPA-`,
  ec = `Mq-yAxjkoj4-`,
  tc = `v15xRo4R128-`,
  nc = `_5mPY672VSPM-`,
  rc = `rlgvACT4pJc-`,
  ic = 3e3,
  ac = 1500;
function oc(e) {
  let { player: t, category: n, title: r } = e,
    [i, a] = sc(t, !1),
    o = F(t),
    s = cc(t, a),
    c = _o(t),
    [l, u, d, f] = mo(t),
    p = (0, N.useCallback)(() => {
      (f(), a());
    }, [f, a]),
    m = (0, N.useCallback)(
      (e) => {
        !t.IsPaused() && e.currentTarget == e.target && t.TogglePlayPause();
      },
      [t],
    ),
    h = (0, N.useRef)(null),
    [g, _] = (0, N.useState)(!1),
    v = to(g, _, h),
    y = l ? `#TrailerPlayer_Unmute_Tooltip` : `#TrailerPlayer_Mute_Tooltip`,
    b = o ? `#TrailerPlayer_Play_Tooltip` : `#TrailerPlayer_Pause_Tooltip`,
    x = A(Xs, i && `wXx6UBVpmP0-`);
  return (0, M.jsx)($a.Provider, {
    value: v,
    children: (0, M.jsxs)(ln, {
      className: Ys,
      focusable: !0,
      onClick: m,
      onOKActionDescription: L.Localize(b),
      onOKButton: c,
      onSecondaryButton: p,
      onSecondaryActionDescription: L.Localize(y),
      onButtonDown: s,
      children: [
        (0, M.jsxs)(`div`, {
          className: x,
          children: [
            (0, M.jsx)(uc, {}),
            (0, M.jsxs)(`div`, {
              className: $s,
              children: [
                (0, M.jsx)(os, { player: t, showHoverThumb: !1 }),
                (0, M.jsxs)(`div`, {
                  className: ec,
                  children: [
                    (0, M.jsxs)(`div`, {
                      className: tc,
                      children: [
                        (0, M.jsx)(ms, { player: t }),
                        (0, M.jsx)(ts, { player: t }),
                      ],
                    }),
                    (0, M.jsx)(`div`, {
                      className: nc,
                      children: (0, M.jsx)(ps, { player: t }),
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
        (0, M.jsx)(lc, {
          player: t,
          controlsVisible: i,
          category: n,
          title: r,
        }),
        (0, M.jsx)(`div`, { ref: h, className: void 0 }),
      ],
    }),
  });
}
function sc(e, t) {
  let [n, r] = uo(),
    i = (0, N.useRef)(!0),
    a = F(e);
  return (
    (0, N.useEffect)(() => {
      let e = i.current;
      ((i.current = !1), (!e || a) && r(!0, a ? 0 : ac));
    }, [a, r, i]),
    [
      n,
      (0, N.useCallback)(() => {
        r(!0, ic);
      }, [r]),
    ]
  );
}
function cc(e, t) {
  return (0, N.useCallback)(
    (n) => {
      if (n.detail.button == gn.TRIGGER_LEFT && e) {
        let r = Math.max(0, e.GetPlaybackTime() - 10);
        (e.Seek(r), t(), n.preventDefault(), n.stopPropagation());
      } else if (n.detail.button == gn.TRIGGER_RIGHT && e) {
        let r = Math.min(e.GetTimelineDuration(), e.GetPlaybackTime() + 10);
        (e.Seek(r), t(), n.preventDefault(), n.stopPropagation());
      }
    },
    [e, t],
  );
}
function lc(e) {
  let { player: t, controlsVisible: n, category: r, title: i } = e,
    a = gs(`standard`, t, n);
  if (r == 0 || !i) return null;
  let o = A(Zs, a && `wXx6UBVpmP0-`);
  return (0, M.jsx)(`div`, {
    className: o,
    children: (0, M.jsx)(`div`, {
      className: Qs,
      children: (0, M.jsx)(hs, { category: r, title: i }),
    }),
  });
}
function uc(e) {
  return (0, M.jsx)(`div`, { className: rc });
}
var dc = 500,
  fc = `responsive_menu_ignore_touch`;
function pc(e) {
  return Na()
    ? (0, M.jsx)(N.Suspense, {
        children: (0, M.jsx)(mc, { ...e, localContext: !1 }),
      })
    : (0, M.jsx)(N.Suspense, {
        children: (0, M.jsx)(Ma, {
          iosVideoFallback: !0,
          supportsTheater: !1,
          supportsFullscreen: !0,
          children: (0, M.jsx)(mc, { ...e, localContext: !0 }),
        }),
      });
}
function mc(e) {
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
  let [b, x] = wa(r, i, a, g, l, u, d);
  (hc(t, x), Ta(x, !!_));
  let [ee, S] = gc(x),
    C = Na(),
    te = v && C ? C.refFullscreen : null,
    ne = Tt(ee, te),
    re = Ea(x, !!s),
    ie = re ? void 0 : b,
    ae = {};
  S && ((ae.width = `${S.nWidth}px`), (ae.height = `${S.nHeight}px`));
  let oe = n(() => x.IsBuffering());
  (N.useEffect(() => {
    oe || (c && c());
  }, [oe, c]),
    N.use(L.Ready()));
  let se = A(ha, fc);
  return (0, M.jsxs)(`div`, {
    ref: ne,
    className: se,
    "data-trailer-player": !0,
    children: [
      (0, M.jsx)(`video`, {
        ref: ie,
        style: ae,
        controls: !1,
        playsInline: !0,
        "aria-label": p,
        crossOrigin: `anonymous`,
      }),
      (0, M.jsx)(_c, { player: x, uiMode: f, category: h, title: m, focus: y }),
      (0, M.jsx)(vc, { player: x }),
      !re && (0, M.jsx)(yc, { player: x, screenshot: o }),
      !re && (0, M.jsx)(fs, { player: x }),
    ],
  });
}
function hc(e, t) {
  (0, N.useImperativeHandle)(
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
function gc(e) {
  let t = (0, N.useRef)(null),
    n = (0, N.useRef)(null),
    r = (0, N.useRef)(null),
    i = Bn(),
    a = (0, N.useCallback)(() => {
      let e = n.current,
        a = t.current;
      if (!e || !a) return;
      let [o, s] = tr(a.nWidth, a.nHeight, e.nWidth, e.nHeight);
      ((o = e.nWidth - o < 2 ? e.nWidth : Math.ceil(o)),
        (s = e.nHeight - s < 2 ? e.nHeight : Math.ceil(s)));
      let c = r.current;
      (c && c.nWidth == o && c.nHeight == s) ||
        ((r.current = { nWidth: o, nHeight: s }), i());
    }, [t, n, r, i]);
  vo(
    e,
    (0, N.useCallback)(
      (e) => {
        ((t.current = e), a());
      },
      [t, a],
    ),
  );
  let o = (0, N.useCallback)(
    (e) => {
      ((n.current = {
        nWidth: e.contentRect.width,
        nHeight: e.contentRect.height,
      }),
        a());
    },
    [n, a],
  );
  return [In(o), r.current];
}
function _c(e) {
  let { player: t, uiMode: n, category: r, title: i, focus: a } = e,
    o = pn(),
    s = Lt();
  return (
    (n && n != `auto`) || (n = Vt() || s ? `touch` : o ? `gamepad` : `desktop`),
    n == `touch`
      ? (0, M.jsx)(Vs, { player: t, category: r, title: i })
      : n == `gamepad`
        ? (0, M.jsx)(oc, { player: t, category: r, title: i })
        : (0, M.jsx)(ys, { player: t, category: r, title: i, focus: a })
  );
}
function vc(e) {
  let { player: t } = e,
    [r, i] = (0, N.useState)(`norender`),
    a = n(() => t.IsBuffering());
  ((0, N.useEffect)(() => {
    if (!a) return;
    let e = window.setTimeout(() => i(`fadein`), 1e3);
    return () => {
      e && window.clearTimeout(e);
    };
  }, [a, i]),
    (0, N.useEffect)(() => {
      if (a) return;
      i(`fadeout`);
      let e = window.setTimeout(() => i(`norender`), 300);
      return () => window.clearTimeout(e);
    }, [a, i]));
  let o = r != `norender`,
    s = A(ga, r == `fadein` && `ZxF0VUYsuGU-`);
  return (0, M.jsx)(`div`, {
    className: s,
    children: o && (0, M.jsx)(Se, { size: `large`, position: `center` }),
  });
}
function yc(e) {
  let { player: t, screenshot: r } = e,
    i = n(() => t.GetUserInputNeeded()),
    a = On(i, dc),
    [o, s] = (0, N.useState)(!1),
    c = N.useCallback(() => {
      (t.UserInputReceived(), s(!0));
    }, [t]);
  if (
    (N.useEffect(() => {
      if (!o) return;
      let e = setTimeout(() => s(!1), 500);
      return () => clearTimeout(e);
    }, [o]),
    !a)
  )
    return null;
  N.use(L.Ready());
  let l = {};
  return (
    r && (l.backgroundImage = `url('${r}')`),
    (0, M.jsx)(`div`, {
      style: l,
      className: _a,
      role: `button`,
      tabIndex: 0,
      "aria-label": L.Localize(`#TrailerPlayer_Play_Tooltip`),
      onClick: c,
      onKeyDown: (e) => {
        (e.key === `Enter` || e.key === ` `) && (e.preventDefault(), c());
      },
      children: (0, M.jsx)(`div`, {
        className: A(va, o && `_5fVtqw5G7SE-`),
        children: (0, M.jsx)(ft, {}),
      }),
    })
  );
}
var bc = `v87a6zGhXmo-`,
  xc = `XkrNZp-zaXw-`;
function Sc(...e) {
  return e.join(` `);
}
var Cc = `_7OxSOadMubQ-`,
  wc = `_5tpsR11QFTo-`,
  Tc = `_4av218OCtYs-`,
  Ec = `RylL--hTWB0-`,
  Dc = `mGOBKozFlf0-`,
  Oc = `kTZDgZ5dX-8-`,
  kc = `WDTUiOfZjRM-`,
  Ac = `bgTVZST3FaE-`,
  jc = `B4zxAgrjjQU-`,
  Mc = `ZQJlDRLSD2I-`,
  Nc = `NxfxOoNRnJc-`,
  Pc = `_6hGeFUDe5X0-`,
  Fc = `rs5MCL6BI2A-`,
  Ic = `iRWZX4LtE-Q-`,
  Lc = `_5yccD-xlOTc-`;
function Rc(e) {
  let { name: t, trailerCategory: n, trailerDisplay: r, mouseOver: i } = e,
    [a, o] = N.useState(!1);
  if (
    (N.useEffect(() => {
      r != 0 && o(!0);
    }, [r]),
    N.useEffect(() => {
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
  let s = r == 1 ? nr.Localize(`#StoreTrailer_Title_TrailerPreview`) : zo(n);
  return (0, M.jsx)(`div`, {
    className: A({ [Fc]: !0, [Lc]: a }),
    children: nr.LocalizeReact(
      `#StoreTrailer_Title_Combiner`,
      (0, M.jsx)(`span`, { className: Ic, children: s }),
      t,
    ),
  });
}
function zc(e) {
  let { id: t, bPopOutTrailerPlayback: n } = e,
    { data: r } = ir(t),
    i = tt(t),
    { data: a } = An(t),
    [o, s] = (0, N.useState)(!1),
    [c, l] = (0, N.useState)(!1),
    u = Gn(),
    d = r?.highlights?.filter((e) => !u || e.all_ages),
    f = d && d?.length > 0 ? d[0] : void 0,
    p = N.useCallback(() => {
      f && (n ? l(!0) : s((e) => !e));
    }, [f, n]);
  if (!a)
    return (0, M.jsx)(`div`, {
      className: A(wc, Cc),
      children: (0, M.jsx)(Se, { size: `medium` }),
    });
  let m = f
    ? (0, M.jsx)(Gc, { trailer: f, bPlayVideo: o, fnTogglePlayTrailer: p })
    : null;
  return !f && !i?.length
    ? null
    : (0, M.jsxs)(`div`, {
        className: A(wc, Cc),
        children: [
          (0, M.jsx)(Bc, {
            elFeaturedInCenter: m,
            trailer: f,
            id: t,
            name: a.name || ``,
          }),
          n
            ? (0, M.jsx)(Hc, { id: t, bShowModal: c, hideModal: () => l(!1) })
            : (0, M.jsx)(Vc, {
                name: a.name || ``,
                trailer: f,
                bPlayVideo: o,
                fnTogglePlayTrailer: p,
                bControls: !0,
              }),
        ],
      });
}
function Bc(e) {
  let {
      elFeaturedInCenter: t,
      id: n,
      name: r,
      trailer: i,
      featureElementclassName: a,
      bUseTrailerAsFirstThumb: o,
      bNoScreenShotModals: s,
    } = e,
    [c, l] = N.useState(void 0),
    [u, d] = ye(),
    f = tt(n),
    p = (0, N.useRef)(null),
    [m, h] = (0, N.useState)(0);
  if (!n) return null;
  let g = t || (c !== void 0 && c !== -1) ? c : 0,
    _ = [],
    v = [];
  if (
    (o &&
      i &&
      (_.push(
        (0, M.jsx)(
          Gc,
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
        (0, M.jsx)(
          Vc,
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
        let t = nt(e, `thumb`),
          i = nt(e, `600x338`),
          a = _.length;
        (_.push(
          (0, M.jsx)(
            `div`,
            {
              className: A({ [kc]: !0, [Oc]: !s }),
              onMouseEnter: () => l(a),
              children: s
                ? (0, M.jsx)(`img`, { src: t, alt: r })
                : (0, M.jsx)(`button`, {
                    type: `button`,
                    className: Ac,
                    onClick: () => {
                      let e = [...(f || [])];
                      if (e.length > 0) {
                        for (let t = 0; t < n; ++t) {
                          let t = e.shift();
                          t && e.push(t);
                        }
                        u(e.map((e) => nt(e, `full`)));
                      }
                    },
                    children: (0, M.jsx)(`img`, { src: t, alt: r }),
                  }),
            },
            n + `_small_` + t,
          ),
        ),
          v.push(
            (0, M.jsx)(
              `div`,
              {
                className: Dc,
                children: (0, M.jsx)(`img`, { src: i, alt: r }),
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
  return (0, M.jsxs)(M.Fragment, {
    children: [
      d,
      (0, M.jsx)(`div`, {
        className: a || `_4av218OCtYs-`,
        children:
          t && (g === -1 || g === void 0)
            ? (0, M.jsx)(M.Fragment, { children: t })
            : (0, M.jsx)(M.Fragment, { children: g !== void 0 && v[g] }),
      }),
      y.length > 0 &&
        (0, M.jsxs)(`div`, {
          className: `zPYR9--wLLQ-`,
          onMouseLeave: () => l(-1),
          children: [
            y,
            b.map((e, t) =>
              (0, M.jsx)(
                `div`,
                { className: `WDTUiOfZjRM-` },
                `app_${Ln(n)}_${t}`,
              ),
            ),
          ],
        }),
    ],
  });
}
function Vc(e) {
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
    ((0, N.useEffect)(() => {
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
  let c = A(Nc, a && `B4zxAgrjjQU-`);
  return (0, M.jsxs)(`div`, {
    className: c,
    onClick: o,
    role: `presentation`,
    children: [
      (0, M.jsx)(Rc, {
        name: n,
        trailerCategory: r.trailer_category,
        trailerDisplay: 1,
        mouseOver: !1,
      }),
      !!(a && r.microtrailer) &&
        (0, M.jsx)(`video`, {
          className: `YL-tCU7ggsU-`,
          ref: t,
          controls: i,
          autoPlay: !0,
          loop: !0,
          muted: !0,
          poster: s != null && s > 0 ? void 0 : r.screenshot_full,
          children: r.microtrailer?.map((e) =>
            j.IN_CLIENT && e.type == `video/mp4`
              ? null
              : (0, M.jsx)(
                  `source`,
                  { src: or(r, e.filename || ``), type: e.type },
                  e.filename,
                ),
          ),
        }),
      i &&
        (0, M.jsx)(`button`, {
          type: `button`,
          className: `wrm1TrwYv0M-`,
          "aria-label": D(`#Button_Close`),
          children: (0, M.jsx)(kn, {}),
        }),
    ],
  });
}
function Hc(e) {
  return e.bShowModal ? (0, M.jsx)(Uc, { ...e }) : null;
}
function Uc(e) {
  let { id: t, bShowModal: n, trailerBaseID: r, hideModal: i } = e,
    { data: a } = An(t),
    o = fn(t),
    s = (0, N.useMemo)(() => {
      if (o && o.length != 0) {
        if (r) {
          let e = o.find((e) => e.trailer_base_id == r);
          if (e) return e;
        }
        return o[0];
      }
    }, [o, r]),
    c = N.useId(),
    l = N.useId(),
    {
      rgDashTrailers: u,
      rgHlsTrailers: d,
      strCaptionManufest: f,
      strScreenshot: p,
    } = (0, N.useMemo)(() => {
      if (!s)
        return {
          rgDashTrailers: [],
          rgHlsTrailers: [],
          strCaptionManufest: ``,
          strScreenshot: ``,
        };
      let { rgDashTrailers: e, rgHlsTrailers: t } = kt(s);
      return {
        rgDashTrailers: e,
        rgHlsTrailers: t,
        strCaptionManufest: Wt(s),
        strScreenshot: nn(s),
      };
    }, [s]);
  return !s || !s.adaptive_trailers || u.length == 0
    ? null
    : (0, M.jsx)(zt, {
        active: n,
        children: (0, M.jsxs)(Rt, {
          "aria-labelledby": Sc(c, l),
          bAllowFullSize: !0,
          bOKDisabled: !0,
          closeModal: i,
          children: [
            (0, M.jsx)(`div`, {
              className: Pc,
              children: (0, M.jsx)(pc, {
                dashManifests: u,
                hlsManifest: d[0] || ``,
                screenshot: p,
                altText: s.trailer_name,
                muteWhenAutoplayBlocked: !0,
                captionManifest: f,
              }),
            }),
            (0, M.jsx)(`div`, {
              id: c,
              style: { display: `none` },
              children: a?.name || ``,
            }),
            (0, M.jsx)(`div`, {
              id: l,
              style: { display: `none` },
              children: s.trailer_name,
            }),
          ],
        }),
      });
}
function Wc(e) {
  let { appid: t, trailerBaseID: n, bShowModal: r, hideModal: i } = e,
    a = (0, N.useMemo)(() => ({ appid: t }), [t]);
  return (0, M.jsx)(Hc, {
    id: a,
    trailerBaseID: n,
    bShowModal: r,
    hideModal: i,
  });
}
function Gc(e) {
  let {
    trailer: t,
    fnTogglePlayTrailer: n,
    bPlayVideo: r,
    onMouseEnter: i,
    onMouseLeave: a,
  } = e;
  return (0, M.jsxs)(`div`, {
    className: A({ [Ec]: !r, [jc]: r, [kc]: !0 }),
    onClick: n,
    onMouseEnter: i,
    onMouseLeave: a,
    role: `presentation`,
    children: [
      (0, M.jsx)(`img`, { src: nn(t), alt: t.trailer_name }),
      (0, M.jsx)(`button`, {
        type: `button`,
        className: Mc,
        "aria-label": D(`#Playback_Play_Tooltip`),
        children: (0, M.jsx)(Zn, {}),
      }),
    ],
  });
}
var Kc = (function (e) {
  return (
    (e.k_TrailerAsButton = `button`),
    (e.k_TrailerAsPill = `pill`),
    (e.k_TrailerAsFull = `full`),
    (e.k_TrailerAsPoster = `poster`),
    (e.k_TrailerAsMicro = `micro`),
    e
  );
})({});
function qc(e) {
  let {
      embedStyle: t,
      appid: n,
      color: r,
      bgcolor: i,
      children: a,
      trailerBaseID: o,
      subtitles: s,
    } = e,
    [c, l] = (0, N.useState)(!1),
    u = (0, N.useMemo)(() => ({ appid: n }), [n]);
  switch (t) {
    case `button`:
    case `pill`:
      return (0, M.jsxs)(M.Fragment, {
        children: [
          (0, M.jsxs)(`button`, {
            type: `button`,
            className: A({ [bc]: t == `pill`, [xc]: t == `button` }),
            onClick: () => l(!0),
            style: { color: r, backgroundColor: i },
            children: [(0, M.jsx)(Zn, {}), a || D(`#EventEmail_WatchNow`)],
          }),
          (0, M.jsx)(Hc, {
            id: u,
            bShowModal: c,
            trailerBaseID: o,
            hideModal: () => l(!1),
          }),
        ],
      });
    default:
    case `full`:
      return (0, M.jsx)(Jc, { ...e });
  }
}
function Jc(e) {
  let { appid: t, trailerBaseID: n } = e,
    r = ce(t),
    { data: i } = An(r),
    [a, o] = (0, N.useState)(() =>
      !t || !n ? D(`#TrailerPlayer_ID_NotProvided`) : null,
    ),
    s = fn(r),
    c = (0, N.useMemo)(
      () => (s ? s.find((e) => e.trailer_base_id === n) : null),
      [s, n],
    );
  return (
    (0, N.useEffect)(() => {
      (i?.unvailable_for_country_restriction &&
        o(D(`#TrailerPlayer_CouldNotLoad`, t, n)),
        s &&
          !c &&
          o(D(`#TrailerPlayer_CouldNotLoad`, e.appid, e.trailerBaseID)));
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
        ? (0, M.jsx)(`div`, { className: x, children: a })
        : null
      : c
        ? (0, M.jsx)(Yc, { trailerToPlay: c })
        : (0, M.jsx)(Se, { string: D(`#Loading`), size: `small` })
  );
}
function Yc(e) {
  let { trailerToPlay: t } = e,
    {
      rgDashTrailers: n,
      rgHlsTrailers: r,
      strCaptionManufest: i,
    } = (0, N.useMemo)(() => {
      let { rgDashTrailers: e, rgHlsTrailers: n } = kt(t);
      return { rgDashTrailers: e, rgHlsTrailers: n, strCaptionManufest: Wt(t) };
    }, [t]);
  return n?.length == 0
    ? null
    : (0, M.jsx)(`div`, {
        className: Pc,
        children: (0, M.jsx)(pc, {
          dashManifests: n || [],
          hlsManifest: (r.length > 0 && r?.[0]) || ``,
          screenshot: nn(t),
          altText: t.trailer_name,
          muteWhenAutoplayBlocked: !0,
          captionManifest: i,
        }),
      });
}
function Xc(e, t) {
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
function Zc(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? Xc(Object(n), !0).forEach(function (t) {
          V(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : Xc(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function z(e, t) {
  if (!(e instanceof t)) throw TypeError(`Cannot call a class as a function`);
}
function Qc(e, t) {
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
    t && Qc(e.prototype, t),
    n && Qc(e, n),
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
    t && el(e, t));
}
function $c(e) {
  return ($c = Object.setPrototypeOf
    ? Object.getPrototypeOf.bind()
    : function (e) {
        return e.__proto__ || Object.getPrototypeOf(e);
      })(e);
}
function el(e, t) {
  return (el = Object.setPrototypeOf
    ? Object.setPrototypeOf.bind()
    : function (e, t) {
        return ((e.__proto__ = t), e);
      })(e, t);
}
function tl() {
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
function nl(e, t) {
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
    i = nl(e, t);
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
function rl(e, t) {
  if (t && (typeof t == `object` || typeof t == `function`)) return t;
  if (t !== void 0)
    throw TypeError(`Derived constructors may only return object or undefined`);
  return G(e);
}
function K(e) {
  var t = tl();
  return function () {
    var n,
      r = $c(e);
    if (t) {
      var i = $c(this).constructor;
      n = Reflect.construct(r, arguments, i);
    } else n = r.apply(this, arguments);
    return rl(this, n);
  };
}
function il(e) {
  return al(e) || ol(e) || sl(e) || ll();
}
function al(e) {
  if (Array.isArray(e)) return cl(e);
}
function ol(e) {
  if (
    (typeof Symbol < `u` && e[Symbol.iterator] != null) ||
    e[`@@iterator`] != null
  )
    return Array.from(e);
}
function sl(e, t) {
  if (e) {
    if (typeof e == `string`) return cl(e, t);
    var n = Object.prototype.toString.call(e).slice(8, -1);
    return (
      n === `Object` && e.constructor && (n = e.constructor.name),
      n === `Map` || n === `Set`
        ? Array.from(e)
        : n === `Arguments` ||
            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
          ? cl(e, t)
          : void 0
    );
  }
}
function cl(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function ll() {
  throw TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function ul(e, t) {
  return ((t = { exports: {} }), e(t, t.exports), t.exports);
}
function dl() {}
function fl() {}
function q(e) {
  return e
    .map(function (e) {
      return !1 === e ? null : e;
    })
    .join(` `)
    .replace(/\s+/g, ` `)
    .trim();
}
function pl(e, t) {
  return ((100 / e) * t) / t;
}
function ml(e, t) {
  return (100 * e) / t;
}
function J(e) {
  return `${e}%`;
}
function hl(e, t, n) {
  if (e === t) return !0;
  var r = Q[Ul(e)],
    i = Q[Ul(t)];
  return !(!r || r !== i) && r(e, t, n);
}
function gl(e) {
  return function (t, n, r) {
    if (!r) return e(t, n, []);
    for (var i, a = r.length; (i = r[--a]);)
      if (i[0] === t && i[1] === n) return !0;
    return e(t, n, r);
  };
}
function _l(e, t, n) {
  var r = e.length;
  if (r !== t.length) return !1;
  for (n.push([e, t]); r--;) if (!hl(e[r], t[r], n)) return !1;
  return !0;
}
function vl(e, t, n) {
  if (typeof e.equal == `function`) return (n.push([e, t]), e.equal(t, n));
  var r = yl(e),
    i = yl(t),
    a = r.length;
  if (a !== i.length) return !1;
  for (r.sort(), i.sort(); a--;) if (r[a] !== i[a]) return !1;
  for (n.push([e, t]), a = r.length; a--;) {
    var o = r[a];
    if (!hl(e[o], t[o], n)) return !1;
  }
  return !0;
}
function yl(e) {
  var t = [];
  for (var n in e) n !== `constructor` && t.push(n);
  return t;
}
function bl(e) {
  return !!e && typeof e == `object`;
}
function xl(e) {
  var t = Object.prototype.toString.call(e);
  return t === `[object RegExp]` || t === `[object Date]` || Sl(e);
}
function Sl(e) {
  return e.$$typeof === Kl;
}
function Cl(e) {
  return Array.isArray(e) ? [] : {};
}
function wl(e, t) {
  return !1 !== t.clone && t.isMergeableObject(e) ? Ml(Cl(e), e, t) : e;
}
function Tl(e, t, n) {
  return e.concat(t).map(function (e) {
    return wl(e, n);
  });
}
function El(e, t) {
  if (!t.customMerge) return Ml;
  var n = t.customMerge(e);
  return typeof n == `function` ? n : Ml;
}
function Dl(e) {
  return Object.getOwnPropertySymbols
    ? Object.getOwnPropertySymbols(e).filter(function (t) {
        return Object.propertyIsEnumerable.call(e, t);
      })
    : [];
}
function Ol(e) {
  return Object.keys(e).concat(Dl(e));
}
function kl(e, t) {
  try {
    return t in e;
  } catch {
    return !1;
  }
}
function Al(e, t) {
  return (
    kl(e, t) &&
    !(
      Object.hasOwnProperty.call(e, t) && Object.propertyIsEnumerable.call(e, t)
    )
  );
}
function jl(e, t, n) {
  var r = {};
  return (
    n.isMergeableObject(e) &&
      Ol(e).forEach(function (t) {
        r[t] = wl(e[t], n);
      }),
    Ol(t).forEach(function (i) {
      Al(e, i) ||
        (r[i] =
          kl(e, i) && n.isMergeableObject(t[i])
            ? El(i, n)(e[i], t[i], n)
            : wl(t[i], n));
    }),
    r
  );
}
function Ml(e, t, n) {
  (((n ||= {}).arrayMerge = n.arrayMerge || Tl),
    (n.isMergeableObject = n.isMergeableObject || Gl),
    (n.cloneUnlessOtherwiseSpecified = wl));
  var r = Array.isArray(t);
  return r === Array.isArray(e)
    ? r
      ? n.arrayMerge(e, t, n)
      : jl(e, t, n)
    : wl(t, n);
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
          (a.state = t(Zc({}, n.state))),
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
              return !Wl(t, this.state) || !Wl(e, this.props);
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
              this.setState(t(Zc({}, this.context.state)));
            },
          },
          {
            key: `render`,
            value: function () {
              var t = this,
                n = this.props,
                r = n.children,
                i = W(n, tu),
                a = ql(this.state, i, zl);
              return N.createElement(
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
    })(N.Component);
  return (
    V(n, `contextType`, Jl),
    V(n, `propTypes`, { children: Z.children }),
    V(n, `defaultProps`, { children: null }),
    n
  );
}
var Nl = `SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED`;
fl.resetWarningCache = dl;
var Pl = function () {
    function e(e, t, n, r, i, a) {
      if (a !== Nl) {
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
      checkPropTypes: fl,
      resetWarningCache: dl,
    };
    return ((n.PropTypes = n), n);
  },
  X = ul(function (e) {
    e.exports = Pl();
  }),
  Fl = `loading`,
  Il = `success`,
  Ll = `error`,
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
  Rl = function (e) {
    var t = e.min,
      n = e.max,
      r = e.x;
    return Math.min(n, Math.max(t, r));
  },
  zl = {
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
  Bl = { buttonBack: `buttonBack___1mlaL` },
  Vl = [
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
  Hl = (function (e) {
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
                i = W(e, Vl),
                a = q([Bl.buttonBack, `carousel__back-button`, n]),
                o = t.setDisabled(
                  this.props.disabled,
                  this.props.currentSlide,
                  r,
                );
              return N.createElement(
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
  })(N.Component);
(V(Hl, `propTypes`, {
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
  V(Hl, `defaultProps`, {
    className: null,
    disabled: null,
    onClick: null,
    infinite: !1,
  }));
var Ul = ul(function (e, t) {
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
Ul.types;
var Q = {};
((Q.number = function (e, t) {
  return e !== e && t !== t;
}),
  (Q.function = function (e, t, n) {
    return (
      e.toString() === t.toString() &&
      Q.object(e, t, n) &&
      hl(e.prototype, t.prototype)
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
  (Q.arguments = Q[`bit-array`] = Q.array = gl(_l)),
  (Q.object = gl(vl)));
var Wl = hl,
  Gl = function (e) {
    return bl(e) && !xl(e);
  },
  Kl =
    typeof Symbol == `function` && Symbol.for
      ? Symbol.for(`react.element`)
      : 60103;
Ml.all = function (e, t) {
  if (!Array.isArray(e)) throw Error(`first argument should be an array`);
  return e.reduce(function (e, n) {
    return Ml(e, n, t);
  }, {});
};
var ql = Ml,
  Jl = N.createContext(),
  Yl = function e(t) {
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
  Xl = { masterSpinnerFinished: !1 },
  Zl = (function () {
    function e(t) {
      (z(this, e),
        (this.state = Yl(ql(Xl, t, zl))),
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
            ((this.state = Yl(ql(this.state, e, zl))),
              this.updateSubscribers(t));
          },
        },
        {
          key: `getStoreState`,
          value: function () {
            return ql({}, this.state, zl);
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
  Ql = [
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
  $l = (function (e) {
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
        slideSize: pl(e.totalSlides, e.visibleSlides),
        slideTraySize: ml(e.totalSlides, e.visibleSlides),
        step: e.step,
        dragStep: e.dragStep,
        totalSlides: e.totalSlides,
        touchEnabled: e.touchEnabled,
        dragEnabled: e.dragEnabled,
        visibleSlides: e.visibleSlides,
        infinite: e.infinite,
        isIntrinsicHeight: e.isIntrinsicHeight,
      };
      return ((r.carouselStore = new Zl(i)), r);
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
                ((n.slideSize = pl(
                  this.props.totalSlides,
                  this.props.visibleSlides,
                )),
                (n.slideTraySize = ml(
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
                W(e, Ql)),
              r = q([`carousel`, this.props.className]);
            return N.createElement(
              t,
              H({ className: r }, n),
              N.createElement(
                Jl.Provider,
                { value: this.carouselStore },
                this.props.children,
              ),
            );
          },
        },
      ]),
      t
    );
  })(N.Component),
  eu =
    (V($l, `propTypes`, {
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
    V($l, `defaultProps`, {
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
    $l);
Jl.Consumer;
var tu = [`children`],
  nu = Y(Hl, function (e) {
    return {
      currentSlide: e.currentSlide,
      step: e.step,
      totalSlides: e.totalSlides,
      visibleSlides: e.visibleSlides,
      infinite: e.infinite,
    };
  }),
  ru = { buttonFirst: `buttonFirst___2rhFr` },
  iu = [
    `carouselStore`,
    `className`,
    `currentSlide`,
    `disabled`,
    `onClick`,
    `totalSlides`,
  ],
  au = (function (e) {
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
              i = (e.onClick, e.totalSlides, W(e, iu)),
              a = q([ru.buttonFirst, `carousel__first-button`, t]),
              o = r === null ? n === 0 : r;
            return N.createElement(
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
  })(N.Component);
Y(
  (V(au, `propTypes`, {
    carouselStore: X.object.isRequired,
    children: Z.children.isRequired,
    className: X.string,
    currentSlide: X.number.isRequired,
    disabled: X.bool,
    onClick: X.func,
    totalSlides: X.number.isRequired,
  }),
  V(au, `defaultProps`, { className: null, disabled: null, onClick: null }),
  au),
  function (e) {
    return { currentSlide: e.currentSlide, totalSlides: e.totalSlides };
  },
);
var ou = { buttonLast: `buttonLast___2yuh0` },
  su = [
    `carouselStore`,
    `className`,
    `currentSlide`,
    `disabled`,
    `onClick`,
    `totalSlides`,
    `visibleSlides`,
  ],
  cu = (function (e) {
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
              o = W(e, su),
              s = q([ou.buttonLast, `carousel__last-button`, t]),
              c = r === null ? n >= i - a : r;
            return N.createElement(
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
  })(N.Component);
Y(
  (V(cu, `propTypes`, {
    carouselStore: X.object.isRequired,
    children: Z.children.isRequired,
    className: X.string,
    currentSlide: X.number.isRequired,
    disabled: X.bool,
    onClick: X.func,
    totalSlides: X.number.isRequired,
    visibleSlides: X.number.isRequired,
  }),
  V(cu, `defaultProps`, { className: null, disabled: null, onClick: null }),
  cu),
  function (e) {
    return {
      currentSlide: e.currentSlide,
      totalSlides: e.totalSlides,
      visibleSlides: e.visibleSlides,
    };
  },
);
var lu = { buttonNext: `buttonNext___2mOCa` },
  uu = [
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
                c = W(e, uu),
                l = q([lu.buttonNext, `carousel__next-button`, n]),
                u = t.setDisabled(i, r, o, a, s);
              return N.createElement(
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
  })(N.PureComponent),
  fu = Y(
    (V(du, `propTypes`, {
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
    V(du, `defaultProps`, {
      className: null,
      disabled: null,
      onClick: null,
      infinite: !1,
    }),
    du),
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
  pu = { buttonNext: `buttonNext___3Lm3s` },
  mu = [
    `carouselStore`,
    `children`,
    `childrenPaused`,
    `childrenPlaying`,
    `className`,
    `isPlaying`,
    `onClick`,
  ],
  hu = (function (e) {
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
              a = (e.onClick, W(e, mu)),
              o = q([pu.buttonNext, `carousel__play-button`, r]);
            return N.createElement(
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
  })(N.PureComponent);
Y(
  (V(hu, `propTypes`, {
    carouselStore: X.object.isRequired,
    children: X.node,
    childrenPaused: X.node,
    childrenPlaying: X.node,
    className: X.string,
    isPlaying: X.bool.isRequired,
    onClick: X.func,
  }),
  V(hu, `defaultProps`, {
    children: null,
    childrenPaused: null,
    childrenPlaying: null,
    className: null,
    onClick: null,
  }),
  hu),
  function (e) {
    return { isPlaying: e.isPlaying };
  },
);
var gu = { dot: `dot___3c3SI` },
  _u = [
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
  vu = (function (e) {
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
              s = W(e, _u),
              c = a >= n && a < n + o,
              l = typeof i == `boolean` ? i : c,
              u = typeof r == `boolean` ? r : !0 === c,
              d = q([
                gu.dot,
                l && gu.dotSelected,
                `carousel__dot`,
                `carousel__dot--${a}`,
                l && `carousel__dot--selected`,
                t,
              ]);
            return N.createElement(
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
  })(N.Component),
  yu = Y(
    (V(vu, `propTypes`, {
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
    V(vu, `defaultProps`, {
      children: null,
      className: null,
      disabled: null,
      onClick: null,
      selected: null,
    }),
    vu),
    function (e) {
      return {
        currentSlide: e.currentSlide,
        totalSlides: e.totalSlides,
        visibleSlides: e.visibleSlides,
      };
    },
  ),
  bu = {},
  xu = [`renderDots`],
  Su = [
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
  Cu = (function (e) {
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
              return (s.renderDots, o(W(s, xu)));
            }
            for (var c = [], l = 0; l < n; l += 1) {
              var u = l >= t && l < t + r,
                d = a ? l === t : u,
                f = l >= n - r ? n - r : l;
              c.push(
                N.createElement(
                  yu,
                  { key: l, slide: f, selected: d, disabled: !!i && d },
                  N.createElement(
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
                W(e, Su)),
              i = q([bu.DotGroup, `carousel__dot-group`, n]);
            return N.createElement(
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
  })(N.Component);
Y(
  (V(Cu, `propTypes`, {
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
  V(Cu, `defaultProps`, {
    children: null,
    className: null,
    dotNumbers: !1,
    disableActiveDots: !0,
    showAsSelectedForCurrentSlideOnly: !1,
    renderDots: null,
  }),
  Cu),
  function (e) {
    return {
      currentSlide: e.currentSlide,
      totalSlides: e.totalSlides,
      visibleSlides: e.visibleSlides,
    };
  },
);
var wu = { image: `image___xtQGH` },
  Tu = [`src`, `alt`],
  Eu = [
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
  Du = (function (e) {
    function t(e) {
      var r;
      return (
        z(this, t),
        (r = n.call(this, e)),
        (r.state = { imageStatus: Fl }),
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
                (this.setState({ imageStatus: Fl }),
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
              (this.setState({ imageStatus: Il }),
                this.props.hasMasterSpinner &&
                  this.props.carouselStore.masterSpinnerSuccess(this.props.src),
                this.props.onLoad && this.props.onLoad(e));
            },
          },
          {
            key: `handleImageError`,
            value: function (e) {
              (this.setState({ imageStatus: Ll }),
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
                  wu.image,
                  wu.imageLoading,
                  `carousel__image`,
                  this.props.isBgImage && `carousel__image--with-background`,
                  `carousel__image--loading`,
                  this.props.className,
                ]);
              return N.createElement(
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
                  wu.image,
                  wu.imageError,
                  `carousel__image`,
                  this.props.isBgImage && `carousel__image--with-background`,
                  `carousel__image--error`,
                  this.props.className,
                ]);
              return N.createElement(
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
                  wu.image,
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
                  (o = W(e, Tu)),
                  (a = H({}, n, {
                    backgroundImage: `url("${s}")`,
                    backgroundSize: `cover`,
                  })));
              }
              return N.createElement(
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
                  W(e, Eu));
              switch (this.state.imageStatus) {
                case Fl:
                  return this.renderLoading(t);
                case Il:
                  return this.renderSuccess(t);
                case Ll:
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
  })(N.Component);
(V(Du, `propTypes`, {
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
  V(Du, `defaultProps`, {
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
var Ou = Y(Du, function (e) {
    return { hasMasterSpinner: e.hasMasterSpinner, orientation: e.orientation };
  }),
  ku = { spinner: `spinner___27VUp`, spin: `spin___S3UuE` },
  Au = [`className`],
  ju = (function (e) {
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
              n = W(e, Au),
              r = q([ku.spinner, `carousel__spinner`, t]);
            return N.createElement(`div`, H({ className: r }, n));
          },
        },
      ]),
      t
    );
  })(N.PureComponent),
  Mu =
    (V(ju, `propTypes`, { className: X.string }),
    V(ju, `defaultProps`, { className: null }),
    ju),
  Nu = {
    container: `container___2O72F`,
    overlay: `overlay___IV4qY`,
    hover: `hover___MYy31`,
    zoom: `zoom___3kqYk`,
    loading: `loading___1pvNI`,
    imageLoadingSpinnerContainer: `imageLoadingSpinnerContainer___3UIPD`,
  },
  Pu = [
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
  Fu,
  Iu = 2,
  Lu = 3;
Y(
  ((Fu = (function (e) {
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
                this.setState({ isHovering: !0, scale: Iu });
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
                (il(e.targetTouches).forEach(function (e) {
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
                var r = il(e.targetTouches)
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
                  s.distance = t.distanceBetweenTwoTouches(Zc({}, s));
                  var c = t.midpointBetweenTwoTouches(Zc({}, s));
                  ((s.cx = c.x), (s.cy = c.y));
                  var l = {
                    x1: r[0].clientX,
                    y1: r[0].clientY,
                    x2: r[1].clientX,
                    y2: r[1].clientY,
                  };
                  l.distance = t.distanceBetweenTwoTouches(Zc({}, l));
                  var u = t.midpointBetweenTwoTouches(Zc({}, l));
                  ((l.cx = u.x), (l.cy = u.y));
                  var d = J(
                      Rl({
                        min: 0,
                        max: 100,
                        x: ((l.cx - i.left) / i.width) * 100,
                      }),
                    ),
                    f = J(
                      Rl({
                        min: 0,
                        max: 100,
                        x: ((l.cy - i.top) / i.height) * 100,
                      }),
                    ),
                    p = function (e) {
                      return Rl({
                        min: 1,
                        max: Lu,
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
                (il(e.changedTouches).forEach(function (e) {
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
                return N.createElement(
                  `div`,
                  {
                    className: q([
                      Nu.imageLoadingSpinnerContainer,
                      `carousel__image-loading-spinner-container`,
                    ]),
                  },
                  e && e(),
                  !e && N.createElement(Mu, null),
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
                u = W(e, Pu),
                d = q([Nu.container, i]),
                f = q([Nu.image, `carousel__zoom-image`, a]),
                p = q([
                  Nu.overlay,
                  `carousel__zoom-image-overlay`,
                  this.state.isHovering && Nu.hover,
                  this.state.isZooming && Nu.zoom,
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
                N.createElement(
                  l,
                  H({ className: d }, u),
                  N.createElement(
                    Ou,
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
                  N.createElement(Ou, {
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
  })(N.Component)),
  V(Fu, `propTypes`, {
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
  V(Fu, `defaultProps`, {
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
  Fu),
  function () {
    return {};
  },
);
var Ru = {
    slide: `slide___3-Nqo`,
    slideHorizontal: `slideHorizontal___1NzNV`,
    slideInner: `slideInner___2mfX9`,
    focusRing: `focusRing___1airF`,
  },
  zu = [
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
  Bu = (function (e) {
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
              ? N.createElement(`div`, {
                  className: [Ru.focusRing, `carousel__slide-focus-ring`].join(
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
              g = W(t, zu),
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
                Ru.slide,
                u === `horizontal` && Ru.slideHorizontal,
                `carousel__slide`,
                this.state.focused && `carousel__slide--focused`,
                b && a,
                b && `carousel__slide--visible`,
                !b && i,
                !b && `carousel__slide--hidden`,
                r,
              ]),
              ee = q([Ru.slideInner, `carousel__inner-slide`, o]);
            return N.createElement(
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
              N.createElement(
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
  })(N.PureComponent),
  Vu = Y(
    (V(Bu, `propTypes`, {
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
    V(Bu, `defaultProps`, {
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
    Bu),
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
  Hu = (function () {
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
  Uu =
    `ariaLabel.carouselStore.children.className.classNameAnimation.classNameTray.classNameTrayWrap.currentSlide.disableAnimation.disableKeyboard.dragEnabled.hasMasterSpinner.interval.isPageScrollLocked.isPlaying.lockOnWindowScroll.masterSpinnerFinished.moveThreshold.naturalSlideHeight.naturalSlideWidth.onMasterSpinner.orientation.playDirection.privateUnDisableAnimation.slideSize.slideTraySize.spinner.style.totalSlides.touchEnabled.trayProps.trayTag.visibleSlides.isIntrinsicHeight`.split(
      `.`,
    ),
  Wu = [
    `dragStep`,
    `step`,
    `infinite`,
    `preventVerticalScrollOnTouch`,
    `preventingVerticalScroll`,
    `horizontalPixelThreshold`,
    `verticalPixelThreshold`,
  ],
  Gu = [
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
  Ku = (function (e) {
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
              var e = new Hu();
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
                i = Rl({ min: 0, max: r, x: this.props.currentSlide + n });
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
                  N.createElement(
                    `div`,
                    {
                      className: q([
                        $.masterSpinnerContainer,
                        `carousel__master-spinner-container`,
                      ]),
                    },
                    r && r(),
                    !r && N.createElement(Mu, null),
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
                x = W(t, Uu),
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
                ae =
                  (x.dragStep,
                  x.step,
                  x.infinite,
                  x.preventVerticalScrollOnTouch,
                  x.preventingVerticalScroll,
                  x.horizontalPixelThreshold,
                  x.verticalPixelThreshold,
                  W(x, Wu)),
                oe =
                  (_.className,
                  _.onClickCapture,
                  _.onMouseDown,
                  _.onTouchCancel,
                  _.onTouchEnd,
                  _.onTouchMove,
                  _.onTouchStart,
                  _.ref,
                  _.style,
                  W(_, Gu));
              return N.createElement(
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
                  ae,
                ),
                N.createElement(
                  `div`,
                  { className: re, style: S },
                  N.createElement(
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
                      oe,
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
  })(N.Component),
  qu = Y(
    (V(Ku, `propTypes`, {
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
    V(Ku, `defaultProps`, {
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
    Ku),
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
  Ju = `HRbFcf6y6hE-`,
  Yu = `-ZUk3xT7ZlY-`,
  Xu = `KLUTL0g4Wbo-`,
  Zu = `glnkf1Fqlvc-`,
  Qu = `loez15u80yI-`,
  $u = `bTrailerCarouselAutoAdvance`,
  ed,
  td = new Set();
function nd() {
  if (ed === void 0) {
    let e = Ft($u);
    ed = !e || e.toLowerCase() === `true`;
  }
  return ed;
}
function rd(e) {
  (Pt($u, String(e), 3650), (ed = e), td.forEach((e) => e()));
}
function id(e) {
  return (td.add(e), () => td.delete(e));
}
function ad() {
  return [N.useSyncExternalStore(id, nd, () => !0), rd];
}
function od(e) {
  let [t, n] = ad();
  return (0, M.jsx)(`div`, {
    className: A(Qu, e.bPhoneOnly && `fvIP8xIxKbo-`),
    children: (0, M.jsx)(bn, {
      className: Zu,
      controlled: !0,
      checked: t,
      label: D(`#SaleTrailerCarousel_AutoAdvanceEnabled`),
      onChange: n,
    }),
  });
}
var sd = 1e4;
function cd(e) {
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
    [l] = ad(),
    u = r === void 0 ? sd : r,
    [d, f] = N.useState(u),
    p = o !== void 0,
    m = ld(o);
  ($n(
    () => {
      let e = d - 30;
      e <= 0 ? (i(), f(u)) : f(Math.max(e, 0));
    },
    30,
    [u],
    a && l && !p && u > 0 && d > 0,
  ),
    N.useEffect(() => {
      f(u);
    }, [n, u, l]));
  let h = `${100 - (d / u) * 100}%`,
    g = !a || !l ? `off` : p ? `paused` : `running`;
  return (
    N.useEffect(() => {
      let e = c?.current;
      e &&
        (e.style.setProperty(`--auto-advance-ratio`, h),
        (e.dataset.autoAdvance = g));
    }, [c, h, g]),
    (0, M.jsxs)(`div`, {
      className: t,
      children: [
        (0, M.jsxs)(`div`, {
          className: A(Ju, (!a || !l) && `X8q-iPdWKKw-`, p && `_3E-10Et-w2o-`),
          children: [
            (0, M.jsx)(`div`, {
              className: Yu,
              children: !p || !m ? Qn(s, Math.ceil(d / 1e3)) : m,
            }),
            (0, M.jsx)(`div`, {
              className: Xu,
              style: { "--auto-advance-ratio": h },
            }),
          ],
        }),
        (0, M.jsx)(od, {}),
      ],
    })
  );
}
function ld(e) {
  switch (e) {
    case 4:
      return D(`#SaleTrailerCarousel_AutoAdvanceVideoPaused`);
    case 3:
    case 5:
      return D(`#SaleTrailerCarousel_AutoAdvanceHover`);
  }
}
function ud() {
  let [e, t] = N.useState(!1),
    [n, r] = N.useState(!1);
  N.useEffect(() => {
    let e = () => t(document.hidden);
    return (
      document.addEventListener(`visibilitychange`, e),
      () => document.removeEventListener(`visibilitychange`, e)
    );
  }, []);
  let i = N.useCallback((e) => r(!e.isIntersecting), []);
  return {
    bTabHidden: e,
    bOffscreen: n,
    refIntersection: Ot(i, { threshold: 0.5 }),
  };
}
var dd = `_--jO3lLROzo-`,
  fd = `DyOrE-LFQDQ-`,
  pd = `_538FwVlPb0E-`,
  md = `bYSGIkS6GvM-`,
  hd = `eROFrrQM5Ew-`,
  gd = `bKYQmUBfOtY-`,
  _d = `Udbg33O1Kjs-`,
  vd = `ux4DPxJOkL8-`,
  yd = `-LFP33ltPBY-`,
  bd = `_4uWRflget-8-`,
  xd = `IxjyotVSZiA-`,
  Sd = `cD9zjaueru0-`,
  Cd = `_6KPsWUgnjok-`,
  wd = `RiCuzM-PsMk-`,
  Td = `_8kxQAkw3gko-`,
  Ed = `CKl3kyOE6XE-`,
  Dd = `_4CFowarbZF0-`,
  Od = `I5j74q712SQ-`,
  kd = `FStnZRH332A-`,
  Ad = `eqYBsdUkt5U-`,
  jd = 9;
function Md(e, t) {
  let n = N.useRef(0);
  if (e <= jd)
    return {
      rgPills: Array.from({ length: e }, (e, t) => ({ nPage: t })),
      strClassName: Od,
      bWindowed: !1,
      nPages: e,
      nSelectedPage: t,
    };
  let r = n.current;
  return (
    t < r ? (r = t) : t >= r + jd && (r = t - jd + 1),
    (r = Math.min(Math.max(r, 0), e - jd)),
    (n.current = r),
    {
      rgPills: Array.from({ length: jd }, (e, t) => ({ nPage: r + t })),
      strClassName: Od,
      bWindowed: !0,
      nPages: e,
      nSelectedPage: t,
    }
  );
}
function Nd(e) {
  let { pillWindow: t, children: n } = e;
  return (0, M.jsxs)(`div`, {
    className: Dd,
    children: [
      (0, M.jsx)(`div`, { className: t.strClassName, children: n }),
      t.bWindowed &&
        (0, M.jsx)(`span`, {
          className: `xAhUZDLR-Fs-`,
          children: D(
            `#Sale_Carousel_PageOfPages`,
            ut(t.nSelectedPage + 1),
            ut(t.nPages),
          ),
        }),
    ],
  });
}
function Pd() {
  return kd;
}
function Fd(e) {
  let { bSelected: t, bCountdown: n } = e,
    r = t && n;
  return (0, M.jsx)(`span`, {
    className: A(Ad, t && `bY2thn3lfUw-`, r && `D6a-33r-4xk-`),
    children: r && (0, M.jsx)(`span`, { className: `NItUkZKCFW8-` }),
  });
}
function Id(e) {
  let { count: t, selectedIndex: n, fnNavigate: r, bCountdown: i } = e,
    a = Md(t, n);
  return (0, M.jsx)(ln, {
    "flow-children": `row`,
    className: A(Ed, Td),
    children: (0, M.jsx)(Nd, {
      pillWindow: a,
      children: a.rgPills.map((e) =>
        (0, M.jsx)(
          `div`,
          {
            className: Pd(),
            onClick: r ? () => r(e.nPage) : void 0,
            children: (0, M.jsx)(Fd, {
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
var Ld = `_1MsO62M-piw-`,
  Rd = `QZKBcFqGSTo-`,
  zd = 0.6;
function Bd(e, t, n) {
  let r = N.useRef(t);
  r.current = t;
  let i = !!t;
  N.useEffect(() => {
    if (!i || !e || typeof IntersectionObserver > `u`) return;
    let t = Array.from(e.children);
    if (!t.length) return;
    let n = Math.round(e.scrollLeft / e.clientWidth),
      a = new IntersectionObserver(
        (e) => {
          for (let i of e) {
            if (!i.isIntersecting || i.intersectionRatio < zd) continue;
            let e = t.indexOf(i.target);
            e < 0 || e === n || ((n = e), r.current?.(e));
          }
        },
        { root: e, threshold: zd },
      );
    for (let e of t) a.observe(e);
    return () => a.disconnect();
  }, [e, i, n]);
}
function Vd(e, t, n, r) {
  let i = e.getBoundingClientRect(),
    a = t.getBoundingClientRect();
  return n ? i.right - r - a.right : a.left - (i.left + r);
}
function Hd(e) {
  return Array.from(e.children).filter((e) => e.getClientRects().length > 0);
}
var Ud = 10;
function Wd(e, t, n) {
  let [r, i] = N.useState(0),
    [a, o] = N.useState(t);
  return (
    N.useEffect(() => {
      if (!n || !e) return;
      let t = 0,
        r = () => {
          t = 0;
          let n = Hd(e);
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
                  let n = Vd(e, t, c, l);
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
            Vd(e, t, c, l) <= Ud && (u = n);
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
      N.useCallback(
        (t) => {
          let n = e ? Hd(e)[t] : void 0;
          if (!e || !n) return;
          let r = getComputedStyle(e),
            i = r.direction === `rtl`,
            a = Vd(e, n, i, parseFloat(r.scrollPaddingInlineStart) || 0);
          e.scrollBy({ left: i ? -a : a, behavior: `smooth` });
        },
        [e],
      ),
      a,
    ]
  );
}
function Gd(e) {
  let { nSlideIndex: t, nStartingSlideIndex: n, ref: r, children: i } = e;
  return n === void 0
    ? i
    : (0, M.jsx)(`div`, { ref: t === n ? r : void 0, children: i });
}
function Kd(e) {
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
    l = N.useRef(null),
    u = N.useRef(null),
    d = pn(),
    f = N.Children.count(r),
    [p, m] = N.useState(null),
    h = N.useCallback((e) => {
      ((l.current = e), m(e));
    }, []);
  Bd(p, c, f);
  let g = N.useContext(Or) && !d && f > 1,
    [_, v, y] = Wd(p, f, g);
  N.useLayoutEffect(() => {
    l.current &&
      u.current &&
      (l.current.scrollLeft +=
        u.current.getBoundingClientRect().left -
        l.current.getBoundingClientRect().left);
  }, [s]);
  let b = N.Children.map(r, (e, t) =>
      i
        ? (0, M.jsx)(de, {
            rootMargin: `0px 50% 0px 50%`,
            horizontal: !0,
            placeholderWidth: a ?? 1,
            placeholderHeight: 1,
            holdGamepadFocus: d,
            children: (0, M.jsx)(Gd, {
              nSlideIndex: t,
              nStartingSlideIndex: s,
              ref: u,
              children: e,
            }),
          })
        : (0, M.jsx)(Gd, {
            nSlideIndex: t,
            nStartingSlideIndex: s,
            ref: u,
            children: e,
          }),
    ),
    x = (0, M.jsx)(ln, {
      "flow-children": `row`,
      style: { gap: n ? n + `px` : void 0 },
      className: A(
        { SaleSectionCarouselPadding: t },
        `ScrollSnapCarousel`,
        `SaleSectionCarousel`,
        Ld,
        g && `DE3YQ2XTqZE-`,
        e.className,
      ),
      ref: h,
      children: b,
    }),
    ee = g
      ? (0, M.jsxs)(`div`, {
          className: A(Rd, `PillScrollRowCtn`),
          children: [
            x,
            (0, M.jsx)(Id, { count: y, selectedIndex: _, fnNavigate: v }),
          ],
        })
      : x;
  return i
    ? (0, M.jsx)(de, {
        rootMargin: `50% 0px 50% 0px`,
        horizontal: !1,
        placeholderWidth: 1,
        placeholderHeight: o ?? 1,
        children: ee,
      })
    : ee;
}
var qd = e(r());
function Jd(e, t) {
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
function Yd(e) {
  let {
      eDirection: t,
      onNavIntent: n,
      className: r,
      style: i,
      children: a,
    } = e,
    o = N.useContext(Jl),
    s = N.useRef(n);
  s.current = n;
  let c = N.useRef(!1),
    l = N.useRef(!1),
    u = N.useCallback(() => {
      let e = Jd(o.state, t);
      e !== void 0 && s.current?.(e, t);
    }, [o, t]),
    d = !!n;
  N.useEffect(() => {
    if (!d) return;
    let e = o.state.currentSlide,
      t = () => {
        let t = o.state.currentSlide;
        t !== e && ((e = t), (c.current || l.current) && u());
      };
    return (o.subscribe(t), () => o.unsubscribe(t));
  }, [d, o, u]);
  let f = t === `next` ? fu : nu;
  return n
    ? (0, M.jsx)(f, {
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
    : (0, M.jsx)(f, {
        className: r,
        style: i,
        "aria-label": e[`aria-label`],
        children: a,
      });
}
var Xd = Y(
  class extends N.Component {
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
      return (0, M.jsxs)(`div`, {
        className: _d,
        children: [
          e &&
            (0, M.jsx)(Yd, {
              eDirection: `previous`,
              onNavIntent: r,
              className: A(`iqx2UWGqqKU-`, `oKffwUnx6co-`, `_--jO3lLROzo-`),
              children: (0, M.jsx)(zf, {
                arrowFill: t,
                arrowStyle: n,
                direction: `left`,
              }),
            }),
          (0, M.jsxs)(`div`, {
            className: bd,
            children: [
              (0, M.jsx)(`div`, { className: xd }),
              (0, M.jsx)(`div`, {
                className: Sd,
                style: { insetInlineStart: s + `%`, insetInlineEnd: c + `%` },
              }),
              (0, M.jsx)(`div`, {
                className: vd,
                style: { insetInlineStart: `0%`, width: l + `%` },
                children: (0, M.jsx)(Yd, {
                  eDirection: `previous`,
                  onNavIntent: r,
                  className: A(dd, yd),
                  style: { color: `red` },
                  children: (0, M.jsx)(`div`, {}),
                }),
              }),
              (0, M.jsx)(`div`, {
                className: vd,
                style: { insetInlineEnd: `0%`, width: u + `%` },
                children: (0, M.jsx)(Yd, {
                  eDirection: `next`,
                  onNavIntent: r,
                  className: A(dd, yd),
                  children: (0, M.jsx)(`div`, {}),
                }),
              }),
            ],
          }),
          e &&
            (0, M.jsx)(Yd, {
              eDirection: `next`,
              onNavIntent: r,
              className: A(`iqx2UWGqqKU-`, `O2Vg9rmPwSE-`, `_--jO3lLROzo-`),
              children: (0, M.jsx)(zf, {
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
function Zd(e) {
  let { bForceSimpleCarousel: t, screenIsWide: n, children: r } = e,
    i = pn();
  return (n || i) && !t
    ? (0, M.jsx)(Qd, { ...e, children: r })
    : (0, M.jsx)(Kd, { ...e, children: r });
}
function Qd(e) {
  let t = pn(),
    n = N.useContext(Or),
    [r, i] = N.useState(!1),
    { bTabHidden: a, bOffscreen: o, refIntersection: s } = ud(),
    c = () => N.Children.count(e.children),
    l = () => Math.min(c(), e.visibleElements),
    u = () =>
      N.Children.map(e.children, (n, r) => {
        let i =
          e.bLazyRenderChildren && !t
            ? (0, M.jsx)(de, {
                rootMargin: `0px 100% 0px 100%`,
                horizontal: !0,
                placeholderWidth: e.lazyRenderPlaceholderWidth ?? 1,
                placeholderHeight: e.lazyRenderPlaceholderHeight ?? 1,
                children: n,
              })
            : n;
        return (0, M.jsx)(
          Vu,
          {
            className: Cd,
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
  r && !Vt() ? (_ = 5) : a ? (_ = 1) : o && (_ = 2);
  let v = 4 / 3,
    y = !0;
  e.slideAspectRatio && ((v = e.slideAspectRatio), (y = !1));
  let b = `items_in_row_${e.visibleElements}`;
  return (0, M.jsx)(ln, {
    "flow-children": `row`,
    className: A(fd, e.className, b),
    navKey: e.navKey,
    ref: s,
    onMouseEnter: () => i(!0),
    onMouseLeave: () => i(!1),
    children: (0, M.jsxs)(eu, {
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
        (0, M.jsx)(nf, {
          bHideArrows: m,
          onSlide: e.onSlide,
          onNavIntent: e.onNavIntent,
          arrowFill: e.arrowFill,
          arrowStyle: e.arrowStyle,
          children: u(),
        }),
        !h &&
          (e.useTestScrollbar && !n
            ? (0, M.jsx)(Xd, {
                showArrows: m,
                onNavIntent: e.onNavIntent,
                carouselStore: null,
              })
            : (0, M.jsx)(`div`, {
                className: (0, qd.default)({
                  "I8j65FBXdOY-": !0,
                  "_8kxQAkw3gko-": n,
                  "uhUggqIYXBc-": e.className?.includes(`template-carousel`),
                }),
                children: (0, M.jsx)($d, {
                  ...e,
                  nPageSize: f,
                  children: e.children,
                }),
              })),
        g && (0, M.jsx)(tf, { pauseReason: _ }),
      ],
    }),
  });
}
function $d(e) {
  let { nPageSize: t } = e,
    n = N.useContext(Jl),
    r = N.useContext(Or),
    [i, a] = N.useState(n.state.currentSlide);
  N.useEffect(
    () =>
      n.subscribe(() => {
        a(n.state.currentSlide);
      }),
    [n],
  );
  let o = Math.ceil(i / t),
    s = Md(Math.ceil(N.Children.count(e.children) / t), o);
  return r
    ? (0, M.jsx)(Nd, {
        pillWindow: s,
        children: s.rgPills.map((e) =>
          (0, M.jsx)(
            yu,
            {
              slide: e.nPage * t,
              className: Pd(),
              children: (0, M.jsx)(Fd, { bSelected: e.nPage === o }),
            },
            e.nPage,
          ),
        ),
      })
    : (0, M.jsx)(M.Fragment, {
        children: N.Children.map(e.children, (n, r) => {
          if (r % t !== 0) return null;
          let i = o * t === r;
          return (0, M.jsx)(
            yu,
            {
              slide: r,
              className: gd,
              children: (0, M.jsx)(Bf, { ...e, bIsActive: i }),
            },
            r,
          );
        }),
      });
}
function ef(e) {
  e.current &&= (window.clearTimeout(e.current), null);
}
function tf(e) {
  let { pauseReason: t } = e,
    n = N.useContext(Jl),
    [r, i] = N.useState(n.state.currentSlide),
    [a, o] = N.useState(!0),
    s = N.useRef(null),
    c = N.useRef(n.state.currentSlide);
  N.useEffect(() => {
    let e = () => {
      let e = n.state.currentSlide;
      e !== c.current &&
        ((c.current = e),
        i(e),
        s.current === e ? (s.current = null) : s.current === null && o(!1));
    };
    return (n.subscribe(e), () => n.unsubscribe(e));
  }, [n]);
  let l = N.useCallback(() => {
    let { currentSlide: e, visibleSlides: t, totalSlides: r } = n.state,
      i = 0;
    (e + t < r && (i = Math.min(e + t, r - t)),
      i !== e && ((s.current = i), n.setStoreState({ currentSlide: i })));
  }, [n]);
  return (0, M.jsx)(cd, {
    className: hd,
    enabled: a,
    currentItemKey: r,
    autoAdvanceMsec: sd,
    fnAdvance: l,
    pauseReason: t,
    countdownToken: `#Carousel_AutoAdvanceNextInSeconds`,
  });
}
function nf(e) {
  let {
      bHideArrows: t,
      children: n,
      onSlide: r,
      onNavIntent: i,
      arrowFill: a,
      arrowStyle: o,
    } = e,
    s = N.useContext(Jl),
    c = N.useRef(s.state.currentSlide),
    [l, u] = N.useState(null),
    d = N.useRef(null);
  N.useEffect(() => {
    let e = () => {
      let e = c.current,
        t = s.state.currentSlide;
      (r && r(t),
        u(t > e ? `Right` : t < e ? `Left` : null),
        ef(d),
        (d.current = window.setTimeout(() => {
          d.current && (u(null), ef(d));
        }, 1e3)),
        (c.current = t));
    };
    return (
      s.subscribe(e),
      () => {
        (s.unsubscribe(e), ef(d));
      }
    );
  }, [s]);
  let f = !!l && `CarouselSliding` + l;
  return (0, M.jsxs)(`div`, {
    className: A(pd, `SliderBody`, f),
    children: [
      !t &&
        (0, M.jsx)(Yd, {
          eDirection: `previous`,
          onNavIntent: i,
          className: A(
            `_6KbJ1ZwTIeY-`,
            `oKffwUnx6co-`,
            `_--jO3lLROzo-`,
            `CarouselBtnLeft`,
          ),
          "aria-label": D(`#Carousel_Prev`),
          children: (0, M.jsx)(zf, {
            arrowFill: a,
            arrowStyle: o,
            direction: `left`,
          }),
        }),
      (0, M.jsx)(qu, {
        className: yt.GetScrollableClassname(),
        classNameTray: md,
        classNameAnimation: wd,
        role: `list`,
        children: (0, M.jsx)(Gt, { children: n }),
      }),
      !t &&
        (0, M.jsx)(Yd, {
          eDirection: `next`,
          onNavIntent: i,
          className: A(
            `_6KbJ1ZwTIeY-`,
            `O2Vg9rmPwSE-`,
            `_--jO3lLROzo-`,
            `CarouselBtnRight`,
          ),
          "aria-label": D(`#Carousel_Next`),
          children: (0, M.jsx)(zf, {
            arrowFill: a,
            arrowStyle: o,
            direction: `right`,
          }),
        }),
    ],
  });
}
function rf(e) {
  let t = pn(),
    n = Pr(940),
    r = String(w(e.args, `autoadvance`)).toLowerCase() === `true`,
    i = N.useContext(Or);
  return (0, M.jsx)(Or.Provider, {
    value: i || !n,
    children: (0, M.jsx)(Zd, {
      hideArrows: !n,
      hidePips: t,
      visibleElements: 1,
      useTestScrollbar: !1,
      bLazyRenderChildren: !0,
      screenIsWide: n,
      bAutoAdvance: r,
      className: v,
      children: e.children,
    }),
  });
}
var af = `FQV2hlT8BYs-`;
function of(e) {
  let { strURL: t, children: n } = e;
  return (typeof t == `string` ? !zn(t) : t.some((e) => !zn(e)))
    ? (0, M.jsx)(sf, { children: n })
    : (0, M.jsx)(M.Fragment, { children: n });
}
function sf(e) {
  let { children: t } = e;
  return Ae()
    ? (0, M.jsx)(M.Fragment, { children: t })
    : (0, M.jsx)(`div`, {
        className: af,
        children: xt(
          `#Image_Externally_Hosted_Hidden`,
          (0, M.jsx)(`a`, {
            href: j.STORE_BASE_URL + `account/cookiepreferences`,
          }),
        ),
      });
}
var cf = null;
function lf() {
  return (
    (cf ??= new Map([
      [`url`, { Constructor: pa, autocloses: !1 }],
      [`dynamiclink`, { Constructor: ma, autocloses: !1 }],
      [
        `h1`,
        { Constructor: et(Oe, ae), autocloses: !1, skipFollowingNewline: !0 },
      ],
      [
        `h2`,
        { Constructor: et($e, C), autocloses: !1, skipFollowingNewline: !0 },
      ],
      [
        `h3`,
        { Constructor: et(Re, _e), autocloses: !1, skipFollowingNewline: !0 },
      ],
      [`quote`, { Constructor: et(qe, oe), autocloses: !1 }],
      [`list`, { Constructor: ke, autocloses: !1, skipInternalNewline: !0 }],
      [`olist`, { Constructor: Je, autocloses: !1, skipInternalNewline: !0 }],
      [`*`, { Constructor: Ie, autocloses: !0, skipInternalNewline: !0 }],
      [`p`, { Constructor: De, autocloses: !1, skipFollowingNewline: !0 }],
      [`img`, { Constructor: uf, autocloses: !1 }],
      [`previewyoutube`, { Constructor: Pe, autocloses: !1 }],
      [`looping_media`, { Constructor: Ke, autocloses: !1 }],
      [`video`, { Constructor: Xe, autocloses: !1 }],
      [`youtubeorvideo`, { Constructor: Fe, autocloses: !1 }],
      [`trailer`, { Constructor: ff, autocloses: !1 }],
      [
        `speaker`,
        {
          Constructor: pf,
          autocloses: !1,
          skipInternalNewline: !0,
          allowWrapTextForCopying: !0,
        },
      ],
      [`docimg`, { Constructor: df, autocloses: !1 }],
      [`carousel`, { Constructor: rf, autocloses: !1 }],
    ])),
    cf
  );
}
function uf(e) {
  let { showErrorInfo: t, event: n } = e.context,
    r = w(e.args, `src`) || e.children?.toString();
  ((r ||= w(e.args)), (r = lt(r ?? ``) || void 0));
  let i = w(e.args, `style`) === `inline`,
    a = ie(r, e.language, n?.rtime32_last_modified);
  if (a == null) return null;
  if (typeof a == `string`) {
    r = a;
    let e;
    return (
      (e = !zn(r)),
      n?.BHasTag(`auto_rssfeed`) && (e = !1),
      t
        ? (0, M.jsx)(pe, {
            className: A({ [ct]: i }),
            src: r,
            crossOrigin: e ? `anonymous` : void 0,
          })
        : ((r = It(r)),
          (0, M.jsx)(of, {
            strURL: r,
            children: (0, M.jsx)(S, {
              className: A({ [ct]: i }),
              src: r,
              crossOrigin: e ? `anonymous` : void 0,
            }),
          }))
    );
  }
  return (0, M.jsx)(of, {
    strURL: a,
    children: (0, M.jsx)(We, { rgSources: a }),
  });
}
function df(e) {
  let t = w(e.args);
  if (t == null || t == null || t.length == 0) return ``;
  let n = e.children?.toString(),
    r = [];
  return (
    r.push(
      `${j.MEDIA_CDN_COMMUNITY_URL}images/steamworks_docs/${j.LANGUAGE}/${t}`,
    ),
    j.LANGUAGE != `english` &&
      r.push(`${j.MEDIA_CDN_COMMUNITY_URL}images/steamworks_docs/english/${t}`),
    (0, M.jsx)(We, { rgSources: r, alt: n })
  );
}
function ff(e) {
  let t = mf(e.args, `appid`, e.context.event?.appid ?? 0),
    n = mf(e.args, `trailerid`, 0),
    r = w(e.args, `style`)?.toLocaleLowerCase() ?? Kc.k_TrailerAsFull;
  r = Object.values(Kc).includes(r) ? r : Kc.k_TrailerAsFull;
  let i = Gr(e.args.color, `black`),
    a = Gr(e.args.bgcolor, `white`),
    o = He(e.args);
  return (0, M.jsx)(qc, {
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
function pf(e) {
  let t = w(e.args, `name`),
    n = w(e.args, `title`),
    r = w(e.args, `company`),
    i = w(e.args, `photo`);
  return e.context.bShowShortSpeakerInfo
    ? (0, M.jsx)(le, {
        name: t,
        title: n,
        company: r,
        photo: i,
        bio: e.children,
      })
    : (0, M.jsx)(me, {
        name: t,
        title: n,
        company: r,
        photo: i,
        bio: e.children,
      });
}
function mf(e, t, n) {
  let r = w(e, t);
  return r === void 0 || r == null ? n : Number.parseInt(r);
}
var hf = null;
function gf() {
  return (
    (hf ??= new Map([
      ...Array.from(Ue.entries()),
      ...Array.from(lf().entries()),
    ])),
    hf
  );
}
var _f = N.createContext(null);
function vf() {
  return N.useContext(_f) ?? gf();
}
function yf(e) {
  let t = vf(),
    n = N.useMemo(
      () =>
        new Map([
          ...Array.from(t.entries()),
          ...Array.from(e.dictionary.entries()),
        ]),
      [t, e.dictionary],
    );
  return (0, M.jsx)(_f.Provider, { value: n, children: e.children });
}
function bf(e) {
  let {
      text: t,
      languageOverride: n,
      event: r,
      showErrorInfo: i,
      bShowShortSpeakerInfo: a,
    } = e,
    o = Yi(),
    s = N.useCallback(
      (e) => new Vr(new Br(new Rr(new it(new ot()), e, o, { event: r })), e),
      [r, o],
    ),
    c = vf();
  return N.useMemo(() => new st(c, s, n || j.LANGUAGE), [c, s, n]).ParseBBCode(
    t,
    { showErrorInfo: i, event: r, bShowShortSpeakerInfo: a, bbcode: t },
  );
}
function xf(e) {
  let {
      strTag: t,
      args: n,
      rawargs: r,
      language: i = At(j.LANGUAGE),
      children: a,
      ...o
    } = e,
    s = vf().get(t);
  return s
    ? (0, M.jsx)(s.Constructor, {
        context: o,
        tagname: t,
        args: n,
        language: i,
        rawargs: r,
        children: a,
      })
    : (0, M.jsxs)(M.Fragment, { children: [`[${t}]`, a, `[/${t}]`] });
}
var Sf = (function (e) {
    return (
      (e.k_ECutArrowStyle = `single`),
      (e.k_EDoubleArrowStyle = `double`),
      (e.k_EThickChevron = `chevron`),
      (e.k_EFilledArrow = `filled`),
      (e.k_EPointyArrow = `pointy`),
      e
    );
  })({}),
  Cf = (function (e) {
    return (
      (e.k_EPillCrumb = `pill`),
      (e.k_ECircularCrumb = `circle`),
      (e.k_ESquareCrumb = `square`),
      e
    );
  })({});
async function wf(e, t) {
  let { rgDefIDs: n, strCategory: r, itemClass: i } = t,
    a = await bt.QueryRewardItems(e, {
      definitionids: n,
      community_item_classes: i ? [i] : void 0,
      filter_match_any_category_tags: r ? [r] : void 0,
    });
  if (!a.BSuccess())
    throw Error(`LoyaltyRewards.QueryRewardItems answered ` + a.GetEResult());
  return a.Body().toObject().definitions ?? [];
}
var Tf;
function Ef() {
  let e = rn();
  return e
    ? e.GetAnonymousServiceTransport()
    : ((Tf ||= sr(new Bt(j.WEBAPI_BASE_URL))),
      Tf.GetAnonymousServiceTransport());
}
async function Df(e) {
  return wf(Ef(), e);
}
var Of = 36e5;
function kf(e) {
  return [`LoyaltyRewardDef`, e];
}
function Af(e, t) {
  return [`LoyaltyRewardDefsByCategoryAndClass`, e, t];
}
function jf(e) {
  return {
    queryKey: kf(e),
    queryFn: async () => {
      let t = await Df({ rgDefIDs: [e] }),
        n = t.length == 1 ? t[0] : void 0;
      if (!n)
        throw Error(
          `Asked for point shop item ${e} and got ${t.length} items back, wanted exactly one.`,
        );
      return n;
    },
    enabled: e > 0,
    staleTime: Of,
    retry: !1,
  };
}
function Mf(e, t) {
  return {
    queryKey: Af(e, t),
    queryFn: () => Df({ strCategory: e, itemClass: t }),
    enabled: !!(e && t),
    staleTime: Of,
    retry: !1,
  };
}
function Nf(e) {
  let { data: t } = u(jf(e));
  return t;
}
function Pf(e, t) {
  let n = d(),
    { data: r } = u(Mf(e, t));
  return (
    (0, N.useEffect)(() => {
      r?.forEach((e) => {
        e.defid !== void 0 && n.setQueryData(kf(e.defid), e);
      });
    }, [r, n]),
    r
  );
}
var Ff = 1778623200;
function If(e, t) {
  let n = !1;
  return (
    e && e.GetEventType() == 36
      ? (n = !0)
      : e && t && t.is_creator_home && (n = Lf(e, t)),
    n
  );
}
function Lf(e, t) {
  return !!t && !!t.is_creator_home && (e.createTime ?? 0) > Ff;
}
function Rf(e) {
  return If(e, we(e.clanSteamID.GetAccountID()).data);
}
function zf(e) {
  let { arrowFill: t, arrowStyle: n, direction: r } = e;
  switch (n) {
    default:
    case Sf.k_ECutArrowStyle: {
      let e = r == `right` ? 0 : 180;
      return (0, M.jsx)(Dn, {
        fill: t || `white`,
        role: `presentation`,
        angle: e,
      });
    }
    case Sf.k_EDoubleArrowStyle: {
      let e = r == `right` ? 180 : 0;
      return (0, M.jsx)(jt, {
        fill: t || `white`,
        role: `presentation`,
        angle: e,
      });
    }
    case Sf.k_EThickChevron: {
      let e = r == `right` ? 0 : 180;
      return (0, M.jsx)(mn, {
        fill: t || `white`,
        role: `presentation`,
        angle: e,
      });
    }
    case Sf.k_EFilledArrow: {
      let e = r == `right` ? 90 : 270;
      return (0, M.jsx)($t, {
        fill: t || `white`,
        role: `presentation`,
        angle: e,
      });
    }
    case Sf.k_EPointyArrow:
      return (0, M.jsx)(Ct, {
        fill: t || `white`,
        role: `presentation`,
        direction: r || `left`,
      });
  }
}
function Bf(e) {
  let {
      bIsActive: t,
      breadcrumbActiveColor: n,
      breadcrumbColor: r,
      breadcrumbStyle: i,
    } = e,
    a = t ? n || `#FFFFFF` : r || `#606974`;
  switch (i) {
    default:
    case Cf.k_EPillCrumb:
      return (0, M.jsx)(Tn, { fill: a, role: `presentation` });
    case Cf.k_ECircularCrumb:
      return (0, M.jsx)(Nn, { fill: a, role: `presentation` });
    case Cf.k_ESquareCrumb:
      return (0, M.jsx)(Kn, { fill: a, role: `presentation` });
  }
}
export {
  Vr as A,
  Or as B,
  la as C,
  Qr as D,
  Zi as E,
  kr as F,
  Er as G,
  yr as H,
  Ar as I,
  wr as J,
  vr as K,
  Pr as L,
  Lr as M,
  Mr as N,
  qr as O,
  Ir as P,
  lr as Q,
  Fr as R,
  ba as S,
  Xi as T,
  ur as U,
  xr as V,
  Dr as W,
  gr as X,
  mr as Y,
  hr as Z,
  Rc as _,
  Pf as a,
  pc as b,
  yf as c,
  mf as d,
  Zd as f,
  Wc as g,
  zc as h,
  Rf as i,
  Rr as j,
  Gr as k,
  bf as l,
  ud as m,
  Bf as n,
  Sf as o,
  cd as p,
  Tr as q,
  If as r,
  Cf as s,
  zf as t,
  xf as u,
  Tc as v,
  ua as w,
  L as x,
  Cc as y,
  Nr as z,
};
