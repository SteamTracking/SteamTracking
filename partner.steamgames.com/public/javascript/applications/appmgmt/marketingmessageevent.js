/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/
/* Third-party software licenses can be found at licenses.txt */
import {
  At as e,
  W as t,
  _t as n,
  cn as r,
  j as i,
  lt as a,
  rt as o,
  tn as s,
  vt as c,
} from "./chunk~de7f2df91c.js";
import { st as l, t as u } from "./chunk~25a6634263.js";
import {
  Bt as d,
  Ft as f,
  Kt as p,
  gn as m,
  mn as ee,
  nn as h,
} from "./chunk~1fa4b8f2ff.js";
import { _ as g, k as _ } from "./chunk~0a99e05c44.js";
import {
  C as v,
  D as y,
  O as b,
  S as x,
  T as S,
  _ as C,
  b as w,
  c as T,
  d as E,
  f as D,
  g as O,
  k,
  m as A,
  p as j,
  u as M,
  v as N,
  w as P,
  x as F,
  y as te,
} from "./chunk~6b8ddcaac8.js";
import { t as I } from "./chunk~c0bc1e08f9.js";
import { t as ne } from "./chunk~ede3e357a2.js";
import {
  C as L,
  l as R,
  tt as re,
  w as ie,
  z as ae,
} from "./chunk~31ad425656.js";
import { S as oe, _ as se } from "./chunk~a825a84845.js";
import { n as ce } from "./chunk~934e5cbcc5.js";
import { i as le, t as ue } from "./chunk~bd90a5fce7.js";
import { n as de } from "./chunk~9d71b14b50.js";
import { n as fe, r as pe } from "./chunk~9a06851bec.js";
import { t as me } from "./chunk~f4e4ed5c17.js";
import { t as z } from "./chunk~c55709d290.js";
import { t as B } from "./chunk~eefd71512b.js";
import { a as he } from "./chunk~8ceeb46076.js";
import "./chunk~a6b9ae1345.js";
import { s as ge } from "./chunk~7b4b9eb713.js";
import { m as V, p as H } from "./chunk~2f8c67b4de.js";
import { r as _e } from "./chunk~0111fcd096.js";
import { i as U } from "./chunk~739842ca30.js";
import { t as ve } from "./chunk~ada233e34d.js";
import { t as ye } from "./chunk~a7c5e71e12.js";
import { r as be } from "./chunk~437071091c.js";
function W(e) {
  return e;
}
var G = r(me()),
  K = r(e()),
  q = c();
function xe(e) {
  let { children: t, ...n } = e,
    r = pe(),
    i = K.useMemo(
      () => ({ ...he.GetDefaultParams(), ...r, ...n }),
      [r, n.domain, n.controller, n.method, n.submethod, n.feature, n.depth],
    );
  return (0, q.jsx)(fe, { ...i, children: t });
}
function J(e) {
  let { href: r, children: i, bAllowFocuseableAnchor: a, ...o } = e;
  return t.EREALM === n.k_ESteamRealmChina
    ? (0, q.jsx)(`div`, { ...o, children: i })
    : a
      ? (0, q.jsx)(le, { href: r, ...o, children: i })
      : (0, q.jsx)(`a`, { href: r, ...o, children: i });
}
function Se(e) {
  let {
    strURL: t,
    strName: n,
    strAvatarURL: r,
    nFollowers: a,
    strCreatorType: o,
    strTagLine: s,
    strMemberListURL: c,
    followButton: l,
    bSmallFormat: u,
    bMinimalDisplay: d,
    bCompact: f,
  } = e;
  return (0, q.jsx)(xe, {
    feature: `salecreatorhome`,
    children: (0, q.jsxs)(re, {
      className: i(w, u ? b : S, d ? y : ``, f ? D : ``),
      "flow-children": `row`,
      children: [
        !!o && (0, q.jsx)(`span`, { className: `SG9Xn5tF5a0-`, children: o }),
        (0, q.jsxs)(`div`, {
          className: F,
          children: [
            (0, q.jsx)(`div`, {
              className: N,
              style: { backgroundImage: `url(${r} )` },
            }),
            (0, q.jsxs)(`div`, {
              className: i(te),
              children: [
                (0, q.jsxs)(`div`, {
                  className: V,
                  children: [
                    (0, q.jsx)(J, {
                      href: R(t),
                      className: E,
                      bAllowFocuseableAnchor: !0,
                      children: (0, q.jsx)(`img`, {
                        className: i(M, `Avatar_Trgt`),
                        src: r,
                        alt: ``,
                      }),
                    }),
                    (0, q.jsxs)(`div`, {
                      className: i(H, j),
                      children: [
                        (0, q.jsxs)(`div`, {
                          className: i(O, H),
                          children: [
                            (0, q.jsx)(J, {
                              href: R(t),
                              className: A,
                              children: n,
                            }),
                            !!s &&
                              (0, q.jsx)(`div`, {
                                className: i(`_0UzWiVhBe8U-`, `ct7kvDppls0-`),
                                children: s,
                              }),
                          ],
                        }),
                        (0, q.jsx)(`div`, {
                          className: i({ [H]: u, [V]: !u, [k]: !0 }),
                          children: (0, q.jsxs)(`div`, {
                            className: i(x),
                            children: [
                              l,
                              (0, q.jsxs)(`div`, {
                                className: i({ [P]: !0 }),
                                children: [
                                  (0, q.jsx)(`span`, {
                                    children: L(`#CreatorHome_JustFollowers`),
                                  }),
                                  (0, q.jsx)(`span`, {
                                    className: v,
                                    children: de(a),
                                  }),
                                ],
                              }),
                            ],
                          }),
                        }),
                      ],
                    }),
                  ],
                }),
                !!c &&
                  (0, q.jsx)(`a`, {
                    href: c,
                    target: `_blank`,
                    rel: `noopener noreferrer`,
                    className: `GEroszngeLM-`,
                    children: L(`#ClanMembershipList`),
                  }),
              ],
            }),
          ],
        }),
      ],
    }),
  });
}
function Ce(e) {
  switch (e) {
    case `publisher`:
      return L(`#CreatorHome_PublishedBy`);
    case `franchise`:
      return L(`#CreatorHome_InFranchise`);
  }
  return L(`#CreatorHome_DevelopedBy`);
}
var Y = class e {
  m_mapAppIDToPaymentPartners = new Map();
  m_mapAppIDToPromise = new Map();
  m_mapPackageIDToPaymentPartners = new Map();
  m_mapPackageIDToPromise = new Map();
  m_mapBundleIDToPaymentPartners = new Map();
  m_mapBundleIDToPromise = new Map();
  GetInfoForApp(e) {
    return this.m_mapAppIDToPaymentPartners.get(e);
  }
  BHasInfoForApp(e) {
    return this.m_mapAppIDToPaymentPartners.has(e);
  }
  GetInfoForPackage(e) {
    return this.m_mapPackageIDToPaymentPartners.get(e);
  }
  BHasInfoForPackage(e) {
    return this.m_mapPackageIDToPaymentPartners.has(e);
  }
  GetInfoForBundle(e) {
    return this.m_mapBundleIDToPaymentPartners.get(e);
  }
  BHasInfoForBundle(e) {
    return this.m_mapBundleIDToPaymentPartners.has(e);
  }
  GetInfoForStoreItem(e, t) {
    switch (t) {
      case 0:
        return this.GetInfoForApp(e);
      case 1:
        return this.GetInfoForPackage(e);
      case 2:
        return this.GetInfoForBundle(e);
      default:
        return null;
    }
  }
  BHasInfoForStoreItem(e, t) {
    switch (t) {
      case 0:
        return this.BHasInfoForApp(e);
      case 1:
        return this.BHasInfoForPackage(e);
      case 2:
        return this.BHasInfoForBundle(e);
      default:
        return !1;
    }
  }
  async LoadAppPartnerInfo(e) {
    return (
      this.m_mapAppIDToPromise.has(e) ||
        this.m_mapAppIDToPromise.set(
          e,
          this.InternalLoadAppPartnerInfo(e, null, null),
        ),
      this.m_mapAppIDToPromise.get(e)
    );
  }
  async LoadPackagePartnerInfo(e) {
    return (
      this.m_mapPackageIDToPromise.has(e) ||
        this.m_mapPackageIDToPromise.set(
          e,
          this.InternalLoadAppPartnerInfo(null, e, null),
        ),
      this.m_mapPackageIDToPromise.get(e)
    );
  }
  async LoadBundlePartnerInfo(e) {
    return (
      this.m_mapBundleIDToPromise.has(e) ||
        this.m_mapBundleIDToPromise.set(
          e,
          this.InternalLoadAppPartnerInfo(null, null, e),
        ),
      this.m_mapBundleIDToPromise.get(e)
    );
  }
  async LoadStoreItemPartnerInfo(e, t) {
    switch (t) {
      case 0:
        return this.LoadAppPartnerInfo(e);
      case 1:
        return this.LoadPackagePartnerInfo(e);
      case 2:
        return this.LoadBundlePartnerInfo(e);
      default:
        return null;
    }
  }
  async InternalLoadAppPartnerInfo(e, t, n) {
    let r = null;
    try {
      let i = { appid: e, packageid: t, bundleid: n },
        a = o.PARTNER_BASE_URL + `promotion/dailydeals/ajaxgetpartner`,
        s = await G.default.get(a, { params: i, withCredentials: !0 });
      if (s?.status == 200 && s.data?.success == 1)
        return e
          ? (this.m_mapAppIDToPaymentPartners.set(e, s.data.partnerinfo),
            this.m_mapAppIDToPaymentPartners.get(e))
          : t
            ? (this.m_mapPackageIDToPaymentPartners.set(t, s.data.partnerinfo),
              this.m_mapPackageIDToPaymentPartners.get(t))
            : (this.m_mapBundleIDToPaymentPartners.set(n, s.data.partnerinfo),
              this.m_mapBundleIDToPaymentPartners.get(n));
      r = z(s);
    } catch (e) {
      r = z(e);
    }
    return (
      console.error(
        `CPartnerPaymentStore.LoadAppPartnerInfo failed: ` + r?.strErrorMsg,
        r,
      ),
      null
    );
  }
  static s_Singleton;
  static Get() {
    return ((e.s_Singleton ||= new e()), e.s_Singleton);
  }
  constructor() {}
};
function we(e) {
  return X(e, 0);
}
function Te(e) {
  return X(e.id, oe(e));
}
function X(e, t) {
  let [n, r] = K.useState(() => Y.Get().GetInfoForStoreItem(e, t));
  return (
    K.useEffect(() => {
      e
        ? !Y.Get().BHasInfoForStoreItem(e, t) || n == null
          ? Y.Get().LoadStoreItemPartnerInfo(e, t).then(r)
          : Y.Get().BHasInfoForStoreItem(e, t) &&
            n != Y.Get().GetInfoForStoreItem(e, t) &&
            r(Y.Get().GetInfoForStoreItem(e, t))
        : r(null);
    }, [e, t, n]),
    n
  );
}
function Ee(e) {
  let [t, n] = (0, K.useState)(null);
  return (
    (0, K.useEffect)(() => {
      if (e?.length > 0) {
        let t = e.map((e) => Y.Get().LoadStoreItemPartnerInfo(e, 0));
        Promise.all(t).then(() => {
          let t = new Map();
          (e.forEach((e) => {
            Y.Get().BHasInfoForApp(e) && t.set(e, Y.Get().GetInfoForApp(e));
          }),
            n(t));
        });
      }
    }, [e]),
    t
  );
}
function Z(e) {
  let {
      creatorID: t,
      bShowTagline: n,
      bHideCreatorType: r,
      bSmallFormat: i,
      bHideFollowButton: a,
      bAddLinkToMemberList: s,
      bMinimalDisplay: c,
      bCompact: l,
    } = e,
    { creatorHome: u, isFetching: d } = ge(t.clan_account_id),
    [f] = ce();
  return f || (!u && d)
    ? (0, q.jsx)(`div`, {
        className: F,
        children: (0, q.jsx)(B, {
          string: L(`#Loading`),
          size: `medium`,
          position: `center`,
        }),
      })
    : u
      ? (0, q.jsx)(ue, {
          children: (0, q.jsx)(Se, {
            strURL: u.GetCreatorHomeURL(t.type),
            strName: u.GetName(),
            strAvatarURL: u.GetAvatarURLFullSize(),
            nFollowers: u.GetNumFollowers(),
            strCreatorType: r ? void 0 : Ce(t.type),
            strTagLine: n ? u.GetTagLine() : void 0,
            strMemberListURL: s
              ? o.COMMUNITY_BASE_URL +
                `gid/` +
                u.GetClanSteamID().ConvertTo64BitString() +
                `/members/`
              : void 0,
            followButton: a
              ? void 0
              : (0, q.jsx)(T, {
                  clanAccountID: t.clan_account_id,
                  creatorID: t,
                }),
            bSmallFormat: i,
            bMinimalDisplay: c,
            bCompact: l,
          }),
        })
      : null;
}
function De(e) {
  let { clanInfo: t, bAddLinkToMemberList: n } = e;
  if (
    (s(
      t && t.clanAccountID,
      `CuratorHoverContent expect clanInfo, not supplied`,
    ),
    !t)
  )
    return null;
  let r = {
    clan_account_id: t.clanAccountID,
    name: t.group_name,
    type: `developer`,
  };
  return (0, q.jsx)(`div`, {
    className: C,
    children: (0, q.jsx)(Z, {
      creatorID: r,
      bSmallFormat: !0,
      bShowTagline: !0,
      bHideCreatorType: !0,
      bAddLinkToMemberList: n,
    }),
  });
}
var Oe = `_9LqpNw7qjdM-`,
  ke = `_93Z4fzffJcU-`,
  Ae = `dR6hKqARMhQ-`,
  je = `JRk3rj5vGwI-`,
  Me = `iGL3Ei3Dyak-`,
  Ne = `BFCBEAWk9Ws-`;
function Pe(e) {
  let {
      fnSetItemID: t,
      strLabel: n,
      itemType: r,
      fnFilterID: i,
      className: a,
      tooltip: s,
      autoFocus: c,
      bIncludeRetired: u,
      bShowDLCToggle: f,
      bOnlyDLC: m,
      bRunQueryOnLoad: ee,
      rgParentAppIDs: h,
    } = e,
    [g, _] = K.useState(``),
    [v, y] = K.useState(!1),
    [b, x] = K.useState(!1),
    [S] = K.useState(new l()),
    [C, w] = K.useState([]),
    [T, E] = K.useState([]),
    [D, O] = K.useState([]),
    k = K.createRef(),
    A = K.createRef(),
    j = (0, K.useCallback)(
      async (e, t) => {
        x(!0);
        let n = { json: 1, term: e, bexcluderetired: !u },
          a = `${o.PARTNER_BASE_URL}appsearch/suggestapps`;
        switch (r) {
          case 1:
            a = `${o.PARTNER_BASE_URL}admin/store/suggestpackage`;
            break;
          case 2:
            a = `${o.PARTNER_BASE_URL}bundles/suggestbundle`;
            break;
          default:
            (m ? (n.includedlc = !0) : t === !1 && (n.includedlc = !1),
              h &&
                ((n.bfilterappids = !0),
                (n.rgParentAppIds = JSON.stringify(h))));
        }
        let s = await G.default.get(a, { params: n, withCredentials: !0 });
        (s?.status == 200 && s.data?.success == 1
          ? i
            ? (w(s.data.matches?.filter((e) => i(e.id)) || []),
              E(s.data.package_matches?.filter((e) => i(e.packageid)) || []),
              O(s.data.bundle_matches?.filter((e) => i(e.bundleid)) || []))
            : (w(s.data.matches || []),
              E(s.data.package_matches || []),
              O(s.data.bundle_matches || []))
          : (w([]), E([]), O([])),
          x(!1));
      },
      [i, r, u, m, h],
    ),
    M = (0, K.useCallback)(
      (e) => {
        (y(e), j(k.current?.value, e));
      },
      [j, k],
    ),
    N = (0, K.useCallback)(
      (e) => {
        let t = e?.target?.value?.toLocaleLowerCase() ?? ``;
        _(t);
        let n = A.current?.checked;
        S.Schedule(1e3, () => j(t, n));
      },
      [j, S, A],
    );
  K.useEffect(() => {
    ee && j(g);
  }, []);
  let P;
  switch (r) {
    case 1:
      P = L(`#StoreAdmin_Search_Placeholder_package`);
      break;
    case 2:
      P = L(`#StoreAdmin_Search_Placeholder_bundle`);
      break;
    default:
      P = L(`#StoreAdmin_Search_Placeholder`);
  }
  let F = f && !m && r == 0;
  return (0, q.jsxs)(`div`, {
    className: a,
    children: [
      (0, q.jsxs)(`div`, {
        className: Ne,
        children: [
          (0, q.jsx)(d, {
            type: `text`,
            ref: k,
            className: void 0,
            label: n,
            tooltip: s,
            placeholder: P,
            onChange: N,
            value: g,
            bAlwaysShowClearAction: g.length > 0,
            focusOnMount: c,
          }),
          F &&
            (0, q.jsx)(p, {
              ref: A,
              checked: v,
              onChange: M,
              className: `XvBYAJ74wLA-`,
              label: L(`#StoreAdmin_Search_IncludeDLC`),
            }),
        ],
      }),
      (0, q.jsxs)(`div`, {
        className: Oe,
        children: [
          b &&
            (0, q.jsx)(`div`, {
              className: `dtnEhnhLM-A-`,
              children: (0, q.jsx)(ve, { size: `small` }),
            }),
          C?.length > 0 &&
            C.map((e) =>
              (0, q.jsx)(
                Q,
                {
                  name: e.match,
                  id: e.id,
                  is_visible: !0,
                  type: 0,
                  fnSetItemID: () => {
                    (w([]), t(e.id, e.itemid));
                  },
                },
                e.id,
              ),
            ),
          T?.length > 0 &&
            T.map((e) =>
              (0, q.jsx)(
                Q,
                {
                  name: e.name,
                  id: e.packageid,
                  type: 1,
                  is_visible: e.is_visible,
                  fnSetItemID: () => {
                    (E([]), t(e.packageid));
                  },
                },
                e.packageid,
              ),
            ),
          D?.length > 0 &&
            D.map((e) =>
              (0, q.jsx)(
                Q,
                {
                  name: e.name,
                  id: e.bundleid,
                  type: 2,
                  is_visible: e.is_visible,
                  fnSetItemID: () => {
                    (O([]), t(e.bundleid));
                  },
                },
                e.bundleid,
              ),
            ),
        ],
      }),
    ],
  });
}
function Q(e) {
  let { name: t, id: n, type: r, is_visible: a, fnSetItemID: o } = e,
    [s] = ye(n, r, { include_assets: !0 }),
    c = `#DailyDeals_HeaderArtMissing`;
  switch (r) {
    case 1:
      c = `#DailyDeals_PackageHeaderArtMissing`;
      break;
    case 2:
      c = `#DailyDeals_BundleHeaderArtMissing`;
  }
  return (0, q.jsxs)(`div`, {
    className: ke,
    onClick: () => o(),
    children: [
      (0, q.jsx)(`div`, {
        className: i(je, `AvatarImageCtn`),
        children: (0, q.jsx)(`img`, {
          src: s?.GetAssets()?.GetHeaderURL(),
          className: Me,
          alt: L(c),
        }),
      }),
      (0, q.jsxs)(`div`, {
        className: Ae,
        children: [
          !a &&
            (0, q.jsxs)(`span`, {
              children: [L(`#Sale_FeaturingHidden`), ` `],
            }),
          t,
          r == 1 ? ` (${n})` : ``,
        ],
      }),
    ],
  });
}
function Fe(e, t) {
  let n = a(t);
  return e ? e[n] : ``;
}
function Ie(e, t, n) {
  let r = a(t);
  return e[r] != n && ((e[r] = n), !0);
}
function Le(e, t) {
  let n = a(t);
  return !!e?.[n];
}
function Re(e) {
  if (!e) return 0;
  let t = 0;
  for (let n = 0; n < 32; ++n) e[a(n)] && (t += 1);
  return t;
}
function ze(e) {
  let t = [];
  for (let n = 0; n < 32; ++n) {
    let r = a(n);
    e[r] && t.push([r, e[r]]);
  }
  return t;
}
var $ = `partnerevents/ajaxgetdraftandrecentsnippets`;
function Be(e, t) {
  return W({
    queryKey: [`eventdraftrecent`, e, t],
    queryFn: () => He(e, t),
    select: Ue,
    enabled: !!e,
  });
}
function Ve(e, t) {
  return ne(Be(e, t));
}
async function He(e, n) {
  let r = new URLSearchParams({ clan_accountid: `` + e });
  n && r.set(`rtime_oldest`, `` + n);
  let i = `${t.PARTNER_BASE_URL}${$}?${r}`,
    a = await fetch(i, { credentials: `include` });
  if (!a.ok) throw Error(`${$} answered HTTP ${a.status}`);
  let o = await a.json();
  if (o?.success != 1) throw Error(`${$} failed with result ${o?.success}`);
  return o.snippets ?? [];
}
function Ue(e) {
  return [...e].sort((e, t) =>
    e.hidden == t.hidden
      ? e.hidden && e.published != t.published
        ? e.published
          ? -1
          : 1
        : (t.rtime32_start_time ?? 0) - (e.rtime32_start_time ?? 0)
      : e.hidden
        ? -1
        : 1,
  );
}
function We(e, t) {
  let { data: n } = Ve(e, t);
  return n ?? null;
}
function Ge(e) {
  let { oEditableMessage: t } = e,
    [n] = I(() => [t.GetStoreItemKey()]);
  return !n || n.item_type != `app`
    ? (0, q.jsx)(`div`, {
        className: U,
        children: `Error: Major Update does not support anything but targeting app`,
      })
    : (0, q.jsx)(Ke, { oEditableMessage: t, idKey: n });
}
function Ke(e) {
  let { oEditableMessage: t, idKey: n } = e,
    [r, i] = I(() => [t.GetUpdateEventClanAccountID(), t.GetUpdateEventGID()]),
    { data: a } = g(_({ item_type: se(n.item_type), id: n.id })),
    s = (0, K.useMemo)(() => u.InitFromClanID(r, o.EUNIVERSE), [r]),
    c = a?.type == 12 ? void 0 : a?.related_items?.parent_appid;
  return (0, q.jsxs)(`div`, {
    children: [
      (0, q.jsx)(qe, {
        appid: c || n.id,
        selectedEventGID: i,
        fnSetUpdateEvent: t.SetUpdateEvent,
        label: L(`#EventDropDown_MM_FeaturedEvent`),
        tooltip: L(`#EventDropDown_MM_FeaturedEvent_ttip`),
        strUrlLearnMore: `https://confluence.valve.org/display/SteamBiz/Steam+Promotions+Assets+Guide#SteamPromotionsAssetsGuide-MarketingMessageforUpdates`,
      }),
      !!r &&
        (0, q.jsxs)(q.Fragment, {
          children: [
            (0, q.jsx)(`a`, {
              href: `${o.COMMUNITY_BASE_URL}gid/${s.ConvertTo64BitString()}/partnerevents/edit/${i}`,
              target: `_blank`,
              children: `open event for edit`,
            }),
            `\xA0 \xA0`,
            (0, q.jsx)(m, {
              toolTipContent: `Once the event is published, go here to verify it is not awaiting moderation review. Games in the moderator review queue are not visible in the library`,
              children: (0, q.jsx)(`a`, {
                href: `${o.STORE_BASE_URL}events_admin/?selectedTags=vo_marketing_message&excludedTags=mod_reviewed&excludedTags=auto_migrated`,
                target: `_blank`,
                children: `open event moderation tool`,
              }),
            }),
            (0, q.jsx)(`br`, {}),
            (0, q.jsx)(`br`, {}),
          ],
        }),
    ],
  });
}
function qe(e) {
  let {
      appid: t,
      selectedEventGID: n,
      fnSetUpdateEvent: r,
      label: a,
      tooltip: s,
      strUrlLearnMore: c,
      bFilterOutDrafts: l,
    } = e,
    u = _e(),
    { clanInfo: d, bLoadingClanInfo: p } = be(t),
    m = We(d?.clanAccountID, u - 2592e3),
    g = (0, K.useMemo)(() => (l ? m?.filter((e) => !e.hidden) : m), [m, l]),
    _ = (0, K.useMemo)(
      () =>
        g
          ? g.map((e) => {
              let t = e.hidden
                ? e.published
                  ? `#EventDropDown_HiddenPublish`
                  : `#EventDropDown_Hidden`
                : `#EventDropDown_Visible`;
              return {
                label: L(t, ae(e.rtime32_start_time), e.event_name),
                data: e,
              };
            })
          : [],
      [g],
    ),
    v = g?.find((e) => e.gid === n);
  return !g && (p || d?.appid)
    ? (0, q.jsx)(B, {
        string: L(`#Loading`),
        size: `small`,
        position: `center`,
      })
    : !g || g.length == 0
      ? (0, q.jsxs)(q.Fragment, {
          children: [
            (0, q.jsxs)(h, {
              children: [a, ` `, (0, q.jsx)(ee, { tooltip: s })],
            }),
            (0, q.jsx)(`div`, {
              className: i(U, `ErrorCtn`),
              children: ie(
                `#EventDropDown_NoEventFound`,
                (0, q.jsx)(`a`, {
                  href: `${o.COMMUNITY_BASE_URL}ogg/${t}/partnerevents`,
                  target: `_blank`,
                }),
              ),
            }),
          ],
        })
      : (0, q.jsxs)(q.Fragment, {
          children: [
            !!c &&
              (0, q.jsx)(`a`, {
                href: c,
                target: `_blank`,
                style: { float: `right` },
                children: L(
                  `#DiscountDashboard_DetailView_BatchDiscount_MaxDiscountDocumentationLink`,
                ),
              }),
            (0, q.jsx)(f, {
              label: a,
              tooltip: s,
              selectedOption: v,
              onChange: (e) => r(d.clanAccountID, e.data.gid),
              rgOptions: _,
            }),
          ],
        });
}
export {
  Ee as _,
  Fe as a,
  ze as c,
  je as d,
  Z as f,
  X as g,
  Te as h,
  Re as i,
  Pe as l,
  we as m,
  qe as n,
  Le as o,
  De as p,
  Ve as r,
  Ie as s,
  Ge as t,
  Me as u,
  W as v,
};
