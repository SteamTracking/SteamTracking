import { _ } from "./chunk~f025431ab0.js";
import { _, _ } from "./chunk~01cfc309bf.js";
import { _ } from "./chunk~cfd048ddd7.js";
import { _, _, _ } from "./chunk~bb87983663.js";
import { _, _, _, _, _, _, _, _, _ } from "./main.js";
function _(_) {
  if (_.allowed)
    return {
      bEligible: !0,
    };
  let _ = _.reason ?? 0,
    _ = _ & 2 || _ & 4,
    _ = _ & 8,
    _ = _ & 16,
    _ = _ & 32,
    _ = _ & 256,
    _ = _ & 512,
    _ = _ & 32768,
    _ = _ & 8,
    _ = _ & 128,
    _ = !(_ & 64),
    _ = _ && _ & 1024,
    _ = _ & 2048,
    _ = _ & 4096,
    _ = _ & 64 || _ & 128,
    _ = !(_ & 16384),
    _ = _ & 65536,
    _ = !_ && _ && !_ && !_ && (!_ || _);
  _ && !_.allowed_at_time && (_ = !1);
  let _ = {
      locked: _,
      banned: _,
      trusted: _ && !_,
      trustedwaiting: _ && _,
      pwreset: _,
      newpaymentmethod: _ && !(_ & 8192),
      newpaymentnoverify: _ && _ & 8192,
      acceptedwalletgift: _,
      cookie: _,
      newdevice: _,
      selfrefund: _,
      limiteduser: _,
      sgrecent: _,
      sgdisabled: _,
      tradecooldown: _,
    },
    _ = Object.keys(_).filter((_) => !!_[_]),
    _ = _ ? _.allowed_at_time : void 0;
  return {
    bEligible: !1,
    rgReasons: _,
    unSGRequiredDays: _.steamguard_required_days,
    unNewDeviceCooldownDays: _.new_device_cooldown_days,
    rtAllowed: _,
  };
}
var _ = _(_(), 1),
  _ = _();
function _(_) {
  let {
    reasons: _,
    guardDaysRequired: _,
    newDeviceCooldownDays: _,
    allowedTime: _,
  } = _;
  return (0, _.jsxs)(_, {
    gap: `2`,
    direction: `column`,
    children: [
      (0, _.jsx)(_, {
        weight: `heavy`,
        contrast: `title`,
        children: _.LocalizePlural(`#Unavailable_Header`, _.length),
      }),
      _.map((_) => {
        let { strButtonTooltip: _ } = _(_, _, _);
        return (
          _ &&
          (0, _.jsx)(
            _,
            {
              children: _,
            },
            _,
          )
        );
      }),
      (0, _.jsx)(_, {
        time: _,
      }),
    ],
  });
}
function _(_) {
  let { time: _ } = _;
  if (!_) return null;
  let _ = Intl.DateTimeFormat(_(), {
    dateStyle: `full`,
    timeStyle: `medium`,
  }).format(new Date(_ * 1e3));
  return (0, _.jsx)(_, {
    children: _.LocalizeReact(
      `#Economy_Market_HeaderTip_TimeCanUse`,
      (0, _.jsx)(_, {
        color: `blue-11`,
        children: _,
      }),
    ),
  });
}
function _(_) {
  return `${_.HELP_BASE_URL}kb/${_}`;
}
function _(_, _, _) {
  let _ = _ ?? 15;
  switch (_) {
    case `locked`:
      return {
        description: _.Localize(`#Economy_Market_TopLevelReason_AccountLocked`),
        strLinkTooltip: _.Localize(
          `#Economy_Market_TopLevelTooltip_AccountLocked`,
        ),
        strButtonTooltip: _.Localize(`#Economy_Market_HeaderTip_AccountLocked`),
        strLinkURL: _(`451E-96B3-D194-50FC`),
        strLinkText: _.Localize(
          `#Economy_Market_TopLevelTooltip_RemoveRestrictionLink`,
        ),
      };
    case `banned`:
      return {
        description: _.Localize(
          `#Economy_Market_TopLevelReason_AccountTradeBanned`,
        ),
        strLinkTooltip: _.Localize(
          `#Economy_Market_TopLevelTooltip_AccountTradeBanned`,
        ),
        strButtonTooltip: _.Localize(
          `#Economy_Market_HeaderTip_AccountTradeBanned`,
        ),
        strLinkURL: _(`1047-EDFM-2932`) + `#tradeban`,
        strLinkText: _.Localize(`#Economy_Market_TopLevelTooltip_MoreInfoLink`),
      };
    case `trusted`:
      return {
        description: _.Localize(
          `#Economy_Market_TopLevelReason_AccountNotTrusted`,
          7,
        ),
        strLinkTooltip: _.Localize(
          `#Economy_Market_TopLevelTooltip_AccountNotTrusted`,
        ),
        strButtonTooltip: _.Localize(
          `#Economy_Market_HeaderTip_AccountNotTrusted`,
          7,
        ),
        strLinkURL: _(`1047-EDFM-2932`) + `#nottrusted`,
        strLinkText: _.Localize(
          `#Economy_Market_TopLevelTooltip_RemoveRestrictionLink`,
        ),
      };
    case `trustedwaiting`:
      return {
        description: _.Localize(
          `#Economy_Market_TopLevelReason_AccountNotTrusted_Waiting`,
          7,
        ),
        strLinkTooltip: _.Localize(
          `#Economy_Market_TTopLevelTooltip_AccountNotTrusted_Waiting`,
          7,
        ),
        strButtonTooltip: _.Localize(
          `#Economy_Market_HeaderTip_AccountNotTrusted`,
          7,
        ),
        strLinkURL: _(`1047-EDFM-2932`) + `#nottrusted`,
        strLinkText: _.Localize(`#Economy_Market_TopLevelTooltip_MoreInfoLink`),
      };
    case `pwreset`:
      return {
        description: _.Localize(
          `#Economy_Market_TopLevelReason_AccountPasswordRecentlyReset`,
        ),
        strLinkTooltip: _.Localize(
          `#Economy_Market_TopLevelTooltip_AccountPasswordRecentlyReset`,
          5,
          30,
        ),
        strButtonTooltip: _.Localize(
          `#Economy_Market_HeaderTip_AccountPasswordRecentlyReset`,
          5,
        ),
        strLinkURL: _(`1047-EDFM-2932`) + `#pwreset`,
        strLinkText: _.Localize(`#Economy_Market_TopLevelTooltip_MoreInfoLink`),
      };
    case `newpaymentmethod`:
      return {
        description: _(
          _.Localize(`#Economy_Market_HeaderTip_NewPaymentMethod_NoDate`),
          (0, _.jsx)(_, {
            color: `text-body`,
            underline: `always`,
            href: `${_.STORE_BASE_URL}account/verifycards`,
          }),
        ),
        strLinkTooltip: ``,
        strButtonTooltip: _.Localize(
          `#Economy_Market_HeaderTip_AccountHasNewPaymentMethod`,
        ),
        strLinkURL: _.COMMUNITY_BASE_URL + `market/faq/#whatisit`,
        strLinkText: _.Localize(`#Economy_Market_TopLevelTooltip_MoreInfoLink`),
      };
    case `newpaymentnoverify`:
      return {
        description: _.Localize(
          `#Economy_Market_TopLevelReason_AccountHasNewPaymentMethod`,
        ),
        strLinkTooltip: ``,
        strButtonTooltip: _.Localize(
          `#Economy_Market_HeaderTip_AccountHasNewPaymentMethod`,
        ),
        strLinkURL: _.COMMUNITY_BASE_URL + `market/faq/`,
        strLinkText: _.Localize(`#Economy_Market_TopLevelTooltip_MoreInfoLink`),
      };
    case `acceptedwalletgift`:
      return {
        description: _.Localize(
          `#Economy_Market_TopLevelReason_AcceptedWalletGift`,
        ),
        strLinkTooltip: ``,
        strButtonTooltip: _.Localize(
          `#Economy_Market_HeaderTip_AcceptedWalletGift`,
          3,
        ),
        strLinkURL: _.STORE_BASE_URL + `digitalgiftcards/selectgiftcard/`,
        strLinkText: _.Localize(`#Economy_Market_TopLevelTooltip_MoreInfoLink`),
      };
    case `cookie`:
      return {
        description: _.Localize(`#Economy_Market_TopLevelReason_InvalidCookie`),
        strLinkTooltip: _.Localize(
          `#Economy_Market_TopLevelTooltip_InvalidCookie`,
        ),
        strButtonTooltip: _.Localize(`#Economy_Market_HeaderTip_InvalidCookie`),
        strLinkURL: _(`1047-EDFM-2932`) + `#cookie`,
        strLinkText: _.Localize(
          `#Economy_Market_TopLevelTooltip_RemoveRestrictionLink`,
        ),
      };
    case `newdevice`:
      return {
        description: _.Localize(`#Economy_Market_TopLevelReason_NewDevice`, 7),
        strLinkTooltip: _.Localize(`#Economy_Market_TopLevelTooltip_NewDevice`),
        strButtonTooltip: _.Localize(
          `#Economy_Market_HeaderTip_NewDevice`,
          _ || 15,
        ),
        strLinkURL: _(`1047-EDFM-2932`) + `#newdevice`,
        strLinkText: _.Localize(`#Economy_Market_TopLevelTooltip_MoreInfoLink`),
      };
    case `selfrefund`:
      return {
        description: _.Localize(`#Economy_Market_TopLevelReason_SelfRefund`),
        strLinkTooltip: _.Localize(
          `#Economy_Market_TopLevelTooltip_SelfRefund`,
          7,
        ),
        strButtonTooltip: _.Localize(`#Economy_Market_HeaderTip_SelfRefund`, 7),
        strLinkURL: _(`1047-EDFM-2932`) + `#selfrefund`,
        strLinkText: _.Localize(`#Economy_Market_TopLevelTooltip_MoreInfoLink`),
      };
    case `limiteduser`:
      return {
        description: _.Localize(`#Economy_Market_TopLevelReason_LimitedUser`),
        strLinkTooltip: _.Localize(
          `#Economy_Market_TopLevelTooltip_LimitedUser`,
        ),
        strButtonTooltip: _.Localize(`#Economy_Market_HeaderTip_LimitedUser`),
        strLinkURL: _(`3330-IAGK-7663`),
        strLinkText: _.Localize(
          `#Economy_Market_TopLevelTooltip_RemoveRestrictionLink`,
        ),
      };
    case `sgrecent`:
      return {
        description: _.Localize(
          `#Economy_Market_HeaderTip_SteamGuardOnlyRecentlyEnabled`,
          _,
        ),
        strLinkTooltip: _.Localize(
          `#Economy_Market_TopLevelTooltip_SteamGuardRecentlyEnabled`,
        ),
        strButtonTooltip: _.Localize(
          `#Economy_Market_HeaderTip_SteamGuardOnlyRecentlyEnabled`,
          _,
        ),
        strLinkURL: _(`1047-EDFM-2932`) + `#sgrecent`,
        strLinkText: _.Localize(`#Economy_Market_TopLevelTooltip_MoreInfoLink`),
      };
    case `sgdisabled`:
      return {
        description: _.Localize(
          `#Economy_Market_TopLevelReason_NoSteamGuard`,
          _,
        ),
        strLinkTooltip: _.Localize(
          `#Economy_Market_TopLevelTooltip_SteamGuardDisabled`,
        ),
        strButtonTooltip: _.Localize(
          `#Economy_Market_HeaderTip_NoSteamGuard`,
          _,
        ),
        strLinkURL: _(`4020-ALZM-5519`) + `#how`,
        strLinkText: _.Localize(
          `#Economy_Market_TopLevelTooltip_RemoveRestrictionLink`,
        ),
      };
    case `tradecooldown`:
      return {
        description: _.Localize(`#Economy_Market_TopLevelReason_TradeCooldown`),
        strLinkURL: _(`451E-96B3-D194-50FC`) + `#tradecooldown`,
        strLinkText: _.Localize(`#Economy_Market_TopLevelTooltip_MoreInfoLink`),
      };
  }
}
function _(_) {
  let {
      name: _,
      bIsMarket: _,
      bInteractable: _ = !0,
      bIncludeMarketInfo: _ = !0,
      bHideActionsForUnique: _ = !1,
      steamidOwner: _,
      strSelectItemAction: _,
      marketEligibility: _,
    } = _,
    [_, _] = _.useState();
  (0, _.useEffect)(
    () =>
      _(_, (_, _) =>
        _(
          _ && {
            description: _,
            asset: _,
          },
        ),
      ),
    [_],
  );
  let _ = _.useMemo(() => {
    if (!_) return;
    let _ = _(_);
    if (_.bEligible !== !0)
      return (0, _.jsx)(_, {
        reasons: _.rgReasons,
        guardDaysRequired: _.unSGRequiredDays,
        newDeviceCooldownDays: _.unNewDeviceCooldownDays,
        allowedTime: _.rtAllowed,
      });
  }, [_]);
  return _
    ? (0, _.jsx)(_, {
        steamidOwner: _,
        marketUnavailableMessage: _,
        children: (0, _.jsx)(_, {
          children: _
            ? (0, _.jsx)(_, {
                description: _.description,
                asset: _.asset,
                bHideActionsForUnique: _,
              })
            : (0, _.jsx)(_, {
                description: _.description,
                asset: _.asset,
                bInteractable: _,
                bIncludeMarketInfo: _,
                strSelectItemAction: _,
              }),
        }),
      })
    : null;
}
function _(_) {
  let {
    description: _,
    asset: _,
    bInteractable: _,
    bIncludeMarketInfo: _,
    strSelectItemAction: _,
  } = _;
  return (0, _.jsx)(_.Root, {
    description: _,
    asset: _,
    bInteractable: _,
    children: (0, _.jsxs)(_.Container, {
      children: [
        (0, _.jsxs)(_.Content, {
          children: [
            (0, _.jsx)(_.Image, {}),
            (0, _.jsx)(_.Separator, {}),
            (0, _.jsx)(_.Name, {}),
            (0, _.jsx)(_.FraudWarnings, {}),
            (0, _.jsx)(_.GameInfo, {}),
            (0, _.jsx)(_.Descriptions, {}),
            (0, _.jsx)(_.AssetAccessories, {}),
            (0, _.jsx)(_.Actions, {}),
            (0, _.jsx)(_.OwnerDescriptions, {}),
            (0, _.jsx)(_.OwnerActions, {}),
            (0, _.jsx)(_.Tags, {}),
            (0, _.jsx)(_.AssetProperties, {}),
          ],
        }),
        _ && !_ && (0, _.jsx)(_.SellOnMarket, {}),
        !!_ &&
          (0, _.jsx)(_, {
            strLabel: _,
          }),
      ],
    }),
  });
}
function _(_) {
  let { strLabel: _ } = _;
  return (0, _.jsx)(_, {
    background: `greyneutral-3`,
    padding: `4`,
    gapY: `3`,
    direction: `column`,
    children: (0, _.jsx)(_, {
      children: (0, _.jsx)(_, {
        color: `green`,
        onClick: () => window.SelectItemDialogOnSelect(),
        size: `1`,
        children: _,
      }),
    }),
  });
}
function _(_) {
  let { description: _, asset: _, bHideActionsForUnique: _ } = _,
    _ = !(_ && !_.commodity);
  return (0, _.jsx)(_.Root, {
    description: _,
    asset: _,
    children: (0, _.jsxs)(_, {
      direction: `row`,
      align: `start`,
      gap: `4`,
      children: [
        (0, _.jsx)(_, {
          flexGrow: `1`,
          flexShrink: `1`,
          flexBasis: `0%`,
          style: {
            boxShadow: `0 0 14px #030303 inset`,
            background: `#071215`,
          },
          radius: `sm`,
          direction: `column`,
          align: `center`,
          minHeight: `360px`,
          justify: `center`,
          children: (0, _.jsx)(_.Image, {}),
        }),
        (0, _.jsxs)(_, {
          flexGrow: `1`,
          flexShrink: `1`,
          flexBasis: `0%`,
          direction: `column`,
          gapY: `2`,
          minWidth: `0`,
          children: [
            (0, _.jsx)(_.Name, {}),
            (0, _.jsx)(_.GameInfo, {
              hrefGame: `${_.COMMUNITY_BASE_URL}market/search?appid=${_.appid ?? 0}`,
            }),
            (0, _.jsx)(_.Descriptions, {}),
            (0, _.jsx)(_.AssetAccessories, {}),
            _ && (0, _.jsx)(_.MarketActions, {}),
          ],
        }),
      ],
    }),
  });
}
var _ = new Map();
function _(_, _) {
  let _ = window;
  if (
    ((_.UpdateReactItemInfo ||= (_, _, _) => {
      let _ = _.get(_);
      _ ? _(_, _) : _(!1, `Updater not registered: ${_}`);
    }),
    _.g_mapPendingItemInfo?.has(_))
  ) {
    let { description: _, asset: _ } = _.g_mapPendingItemInfo.get(_);
    (_(_, _), _.g_mapPendingItemInfo.delete(_));
  }
  return (
    _.set(_, _),
    () => {
      _.delete(_);
    }
  );
}
export { _ as default };
