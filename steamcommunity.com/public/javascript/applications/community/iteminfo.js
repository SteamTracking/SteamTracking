/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import { Rt as t, lt as n } from "./chunk~01cfc309bf.js";
import { t as r } from "./chunk~cfd048ddd7.js";
import { a as i, r as a, t as o } from "./chunk~bb87983663.js";
import {
  $h as s,
  Bt as c,
  Cu as l,
  Nt as u,
  bt as d,
  jt as f,
  vp as p,
  vt as m,
  zt as h,
} from "./main.js";
function g(e) {
  if (e.allowed) return { bEligible: !0 };
  let t = e.reason ?? 0,
    n = t & 2 || t & 4,
    r = t & 8,
    i = t & 16,
    a = t & 32,
    o = t & 256,
    s = t & 512,
    c = t & 32768,
    l = t & 8,
    u = t & 128,
    d = !(t & 64),
    f = d && t & 1024,
    p = t & 2048,
    m = t & 4096,
    h = t & 64 || t & 128,
    g = !(t & 16384),
    _ = t & 65536,
    v = !n && d && !l && !f && (!a || g);
  i && !e.allowed_at_time && (v = !1);
  let y = {
      locked: n,
      banned: i,
      trusted: a && !v,
      trustedwaiting: a && v,
      pwreset: o,
      newpaymentmethod: s && !(t & 8192),
      newpaymentnoverify: s && t & 8192,
      acceptedwalletgift: c,
      cookie: f,
      newdevice: p,
      selfrefund: m,
      limiteduser: r,
      sgrecent: u,
      sgdisabled: h,
      tradecooldown: _,
    },
    b = Object.keys(y).filter((e) => !!y[e]),
    x = v ? e.allowed_at_time : void 0;
  return {
    bEligible: !1,
    rgReasons: b,
    unSGRequiredDays: e.steamguard_required_days,
    unNewDeviceCooldownDays: e.new_device_cooldown_days,
    rtAllowed: x,
  };
}
var _ = e(t(), 1),
  v = n();
function y(e) {
  let {
    reasons: t,
    guardDaysRequired: n,
    newDeviceCooldownDays: r,
    allowedTime: a,
  } = e;
  return (0, v.jsxs)(h, {
    gap: `2`,
    direction: `column`,
    children: [
      (0, v.jsx)(f, {
        weight: `heavy`,
        contrast: `title`,
        children: i.LocalizePlural(`#Unavailable_Header`, t.length),
      }),
      t.map((e) => {
        let { strButtonTooltip: t } = S(e, n, r);
        return t && (0, v.jsx)(f, { children: t }, e);
      }),
      (0, v.jsx)(b, { time: a }),
    ],
  });
}
function b(e) {
  let { time: t } = e;
  if (!t) return null;
  let n = Intl.DateTimeFormat(m(), {
    dateStyle: `full`,
    timeStyle: `medium`,
  }).format(new Date(t * 1e3));
  return (0, v.jsx)(f, {
    children: i.LocalizeReact(
      `#Economy_Market_HeaderTip_TimeCanUse`,
      (0, v.jsx)(f, { color: `blue-11`, children: n }),
    ),
  });
}
function x(e) {
  return `${p.HELP_BASE_URL}kb/${e}`;
}
function S(e, t, n) {
  let a = t ?? 15;
  switch (e) {
    case `locked`:
      return {
        description: i.Localize(`#Economy_Market_TopLevelReason_AccountLocked`),
        strLinkTooltip: i.Localize(
          `#Economy_Market_TopLevelTooltip_AccountLocked`,
        ),
        strButtonTooltip: i.Localize(`#Economy_Market_HeaderTip_AccountLocked`),
        strLinkURL: x(`451E-96B3-D194-50FC`),
        strLinkText: i.Localize(
          `#Economy_Market_TopLevelTooltip_RemoveRestrictionLink`,
        ),
      };
    case `banned`:
      return {
        description: i.Localize(
          `#Economy_Market_TopLevelReason_AccountTradeBanned`,
        ),
        strLinkTooltip: i.Localize(
          `#Economy_Market_TopLevelTooltip_AccountTradeBanned`,
        ),
        strButtonTooltip: i.Localize(
          `#Economy_Market_HeaderTip_AccountTradeBanned`,
        ),
        strLinkURL: x(`1047-EDFM-2932`) + `#tradeban`,
        strLinkText: i.Localize(`#Economy_Market_TopLevelTooltip_MoreInfoLink`),
      };
    case `trusted`:
      return {
        description: i.Localize(
          `#Economy_Market_TopLevelReason_AccountNotTrusted`,
          7,
        ),
        strLinkTooltip: i.Localize(
          `#Economy_Market_TopLevelTooltip_AccountNotTrusted`,
        ),
        strButtonTooltip: i.Localize(
          `#Economy_Market_HeaderTip_AccountNotTrusted`,
          7,
        ),
        strLinkURL: x(`1047-EDFM-2932`) + `#nottrusted`,
        strLinkText: i.Localize(
          `#Economy_Market_TopLevelTooltip_RemoveRestrictionLink`,
        ),
      };
    case `trustedwaiting`:
      return {
        description: i.Localize(
          `#Economy_Market_TopLevelReason_AccountNotTrusted_Waiting`,
          7,
        ),
        strLinkTooltip: i.Localize(
          `#Economy_Market_TTopLevelTooltip_AccountNotTrusted_Waiting`,
          7,
        ),
        strButtonTooltip: i.Localize(
          `#Economy_Market_HeaderTip_AccountNotTrusted`,
          7,
        ),
        strLinkURL: x(`1047-EDFM-2932`) + `#nottrusted`,
        strLinkText: i.Localize(`#Economy_Market_TopLevelTooltip_MoreInfoLink`),
      };
    case `pwreset`:
      return {
        description: i.Localize(
          `#Economy_Market_TopLevelReason_AccountPasswordRecentlyReset`,
        ),
        strLinkTooltip: i.Localize(
          `#Economy_Market_TopLevelTooltip_AccountPasswordRecentlyReset`,
          5,
          30,
        ),
        strButtonTooltip: i.Localize(
          `#Economy_Market_HeaderTip_AccountPasswordRecentlyReset`,
          5,
        ),
        strLinkURL: x(`1047-EDFM-2932`) + `#pwreset`,
        strLinkText: i.Localize(`#Economy_Market_TopLevelTooltip_MoreInfoLink`),
      };
    case `newpaymentmethod`:
      return {
        description: d(
          i.Localize(`#Economy_Market_HeaderTip_NewPaymentMethod_NoDate`),
          (0, v.jsx)(r, {
            color: `text-body`,
            underline: `always`,
            href: `${p.STORE_BASE_URL}account/verifycards`,
          }),
        ),
        strLinkTooltip: ``,
        strButtonTooltip: i.Localize(
          `#Economy_Market_HeaderTip_AccountHasNewPaymentMethod`,
        ),
        strLinkURL: p.COMMUNITY_BASE_URL + `market/faq/#whatisit`,
        strLinkText: i.Localize(`#Economy_Market_TopLevelTooltip_MoreInfoLink`),
      };
    case `newpaymentnoverify`:
      return {
        description: i.Localize(
          `#Economy_Market_TopLevelReason_AccountHasNewPaymentMethod`,
        ),
        strLinkTooltip: ``,
        strButtonTooltip: i.Localize(
          `#Economy_Market_HeaderTip_AccountHasNewPaymentMethod`,
        ),
        strLinkURL: p.COMMUNITY_BASE_URL + `market/faq/`,
        strLinkText: i.Localize(`#Economy_Market_TopLevelTooltip_MoreInfoLink`),
      };
    case `acceptedwalletgift`:
      return {
        description: i.Localize(
          `#Economy_Market_TopLevelReason_AcceptedWalletGift`,
        ),
        strLinkTooltip: ``,
        strButtonTooltip: i.Localize(
          `#Economy_Market_HeaderTip_AcceptedWalletGift`,
          3,
        ),
        strLinkURL: p.STORE_BASE_URL + `digitalgiftcards/selectgiftcard/`,
        strLinkText: i.Localize(`#Economy_Market_TopLevelTooltip_MoreInfoLink`),
      };
    case `cookie`:
      return {
        description: i.Localize(`#Economy_Market_TopLevelReason_InvalidCookie`),
        strLinkTooltip: i.Localize(
          `#Economy_Market_TopLevelTooltip_InvalidCookie`,
        ),
        strButtonTooltip: i.Localize(`#Economy_Market_HeaderTip_InvalidCookie`),
        strLinkURL: x(`1047-EDFM-2932`) + `#cookie`,
        strLinkText: i.Localize(
          `#Economy_Market_TopLevelTooltip_RemoveRestrictionLink`,
        ),
      };
    case `newdevice`:
      return {
        description: i.Localize(`#Economy_Market_TopLevelReason_NewDevice`, 7),
        strLinkTooltip: i.Localize(`#Economy_Market_TopLevelTooltip_NewDevice`),
        strButtonTooltip: i.Localize(
          `#Economy_Market_HeaderTip_NewDevice`,
          n || 15,
        ),
        strLinkURL: x(`1047-EDFM-2932`) + `#newdevice`,
        strLinkText: i.Localize(`#Economy_Market_TopLevelTooltip_MoreInfoLink`),
      };
    case `selfrefund`:
      return {
        description: i.Localize(`#Economy_Market_TopLevelReason_SelfRefund`),
        strLinkTooltip: i.Localize(
          `#Economy_Market_TopLevelTooltip_SelfRefund`,
          7,
        ),
        strButtonTooltip: i.Localize(`#Economy_Market_HeaderTip_SelfRefund`, 7),
        strLinkURL: x(`1047-EDFM-2932`) + `#selfrefund`,
        strLinkText: i.Localize(`#Economy_Market_TopLevelTooltip_MoreInfoLink`),
      };
    case `limiteduser`:
      return {
        description: i.Localize(`#Economy_Market_TopLevelReason_LimitedUser`),
        strLinkTooltip: i.Localize(
          `#Economy_Market_TopLevelTooltip_LimitedUser`,
        ),
        strButtonTooltip: i.Localize(`#Economy_Market_HeaderTip_LimitedUser`),
        strLinkURL: x(`3330-IAGK-7663`),
        strLinkText: i.Localize(
          `#Economy_Market_TopLevelTooltip_RemoveRestrictionLink`,
        ),
      };
    case `sgrecent`:
      return {
        description: i.Localize(
          `#Economy_Market_HeaderTip_SteamGuardOnlyRecentlyEnabled`,
          a,
        ),
        strLinkTooltip: i.Localize(
          `#Economy_Market_TopLevelTooltip_SteamGuardRecentlyEnabled`,
        ),
        strButtonTooltip: i.Localize(
          `#Economy_Market_HeaderTip_SteamGuardOnlyRecentlyEnabled`,
          a,
        ),
        strLinkURL: x(`1047-EDFM-2932`) + `#sgrecent`,
        strLinkText: i.Localize(`#Economy_Market_TopLevelTooltip_MoreInfoLink`),
      };
    case `sgdisabled`:
      return {
        description: i.Localize(
          `#Economy_Market_TopLevelReason_NoSteamGuard`,
          a,
        ),
        strLinkTooltip: i.Localize(
          `#Economy_Market_TopLevelTooltip_SteamGuardDisabled`,
        ),
        strButtonTooltip: i.Localize(
          `#Economy_Market_HeaderTip_NoSteamGuard`,
          a,
        ),
        strLinkURL: x(`4020-ALZM-5519`) + `#how`,
        strLinkText: i.Localize(
          `#Economy_Market_TopLevelTooltip_RemoveRestrictionLink`,
        ),
      };
    case `tradecooldown`:
      return {
        description: i.Localize(`#Economy_Market_TopLevelReason_TradeCooldown`),
        strLinkURL: x(`451E-96B3-D194-50FC`) + `#tradecooldown`,
        strLinkText: i.Localize(`#Economy_Market_TopLevelTooltip_MoreInfoLink`),
      };
  }
}
function C(e) {
  let {
      name: t,
      bIsMarket: n,
      bInteractable: r = !0,
      bIncludeMarketInfo: i = !0,
      bHideActionsForUnique: o = !1,
      steamidOwner: s,
      strSelectItemAction: c,
      marketEligibility: u,
    } = e,
    [d, f] = _.useState();
  (0, _.useEffect)(
    () => O(t, (e, t) => f(e && { description: e, asset: t })),
    [t],
  );
  let p = _.useMemo(() => {
    if (!u) return;
    let e = g(u);
    if (e.bEligible !== !0)
      return (0, v.jsx)(y, {
        reasons: e.rgReasons,
        guardDaysRequired: e.unSGRequiredDays,
        newDeviceCooldownDays: e.unNewDeviceCooldownDays,
        allowedTime: e.rtAllowed,
      });
  }, [u]);
  return d
    ? (0, v.jsx)(a, {
        steamidOwner: s,
        marketUnavailableMessage: p,
        children: (0, v.jsx)(l, {
          children: n
            ? (0, v.jsx)(E, {
                description: d.description,
                asset: d.asset,
                bHideActionsForUnique: o,
              })
            : (0, v.jsx)(w, {
                description: d.description,
                asset: d.asset,
                bInteractable: r,
                bIncludeMarketInfo: i,
                strSelectItemAction: c,
              }),
        }),
      })
    : null;
}
function w(e) {
  let {
    description: t,
    asset: n,
    bInteractable: r,
    bIncludeMarketInfo: i,
    strSelectItemAction: a,
  } = e;
  return (0, v.jsx)(o.Root, {
    description: t,
    asset: n,
    bInteractable: r,
    children: (0, v.jsxs)(o.Container, {
      children: [
        (0, v.jsxs)(o.Content, {
          children: [
            (0, v.jsx)(o.Image, {}),
            (0, v.jsx)(o.Separator, {}),
            (0, v.jsx)(o.Name, {}),
            (0, v.jsx)(o.FraudWarnings, {}),
            (0, v.jsx)(o.GameInfo, {}),
            (0, v.jsx)(o.Descriptions, {}),
            (0, v.jsx)(o.AssetAccessories, {}),
            (0, v.jsx)(o.Actions, {}),
            (0, v.jsx)(o.OwnerDescriptions, {}),
            (0, v.jsx)(o.OwnerActions, {}),
            (0, v.jsx)(o.Tags, {}),
            (0, v.jsx)(o.AssetProperties, {}),
          ],
        }),
        i && !a && (0, v.jsx)(o.SellOnMarket, {}),
        !!a && (0, v.jsx)(T, { strLabel: a }),
      ],
    }),
  });
}
function T(e) {
  let { strLabel: t } = e;
  return (0, v.jsx)(h, {
    background: `greyneutral-3`,
    padding: `4`,
    gapY: `3`,
    direction: `column`,
    children: (0, v.jsx)(c, {
      children: (0, v.jsx)(u, {
        color: `green`,
        onClick: () => window.SelectItemDialogOnSelect(),
        size: `1`,
        children: t,
      }),
    }),
  });
}
function E(e) {
  let { description: t, asset: n, bHideActionsForUnique: r } = e,
    i = !(r && !t.commodity);
  return (0, v.jsx)(o.Root, {
    description: t,
    asset: n,
    children: (0, v.jsxs)(h, {
      direction: `row`,
      align: `start`,
      gap: `4`,
      children: [
        (0, v.jsx)(h, {
          flexGrow: `1`,
          flexShrink: `1`,
          flexBasis: `0%`,
          style: { boxShadow: `0 0 14px #030303 inset`, background: `#071215` },
          radius: `sm`,
          direction: `column`,
          align: `center`,
          minHeight: `360px`,
          justify: `center`,
          children: (0, v.jsx)(o.Image, {}),
        }),
        (0, v.jsxs)(h, {
          flexGrow: `1`,
          flexShrink: `1`,
          flexBasis: `0%`,
          direction: `column`,
          gapY: `2`,
          minWidth: `0`,
          children: [
            (0, v.jsx)(o.Name, {}),
            (0, v.jsx)(o.GameInfo, {
              hrefGame: `${p.COMMUNITY_BASE_URL}market/search?appid=${t.appid ?? 0}`,
            }),
            (0, v.jsx)(o.Descriptions, {}),
            (0, v.jsx)(o.AssetAccessories, {}),
            i && (0, v.jsx)(o.MarketActions, {}),
          ],
        }),
      ],
    }),
  });
}
var D = new Map();
function O(e, t) {
  let n = window;
  if (
    ((n.UpdateReactItemInfo ||= (e, t, n) => {
      let r = D.get(e);
      r ? r(t, n) : s(!1, `Updater not registered: ${e}`);
    }),
    n.g_mapPendingItemInfo?.has(e))
  ) {
    let { description: r, asset: i } = n.g_mapPendingItemInfo.get(e);
    (t(r, i), n.g_mapPendingItemInfo.delete(e));
  }
  return (
    D.set(e, t),
    () => {
      D.delete(e);
    }
  );
}
export { C as default };
