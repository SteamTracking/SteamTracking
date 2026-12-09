import { _, _ } from "./chunk~f025431ab0.js";
import { _, _ } from "./chunk~01cfc309bf.js";
import { _ } from "./chunk~4eed35ad1f.js";
import { _ } from "./chunk~4c13037b22.js";
import { _ } from "./chunk~2cd73352d8.js";
import { _, _ } from "./chunk~cfd048ddd7.js";
import { _ } from "./chunk~a7c5e71e12.js";
import { _, _ } from "./chunk~fc8a9e4879.js";
import {
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
} from "./main.js";
import { _ } from "./chunk~6eb508043a.js";
import { _ } from "./chunk~4d7555c417.js";
var _ = _({
    Separator: () => _,
    "Size-1": () => _,
    "Size-2": () => _,
    "Size-3": () => _,
    "Size-4": () => _,
    default: () => _,
  }),
  _ = `vNNhEahPBA0-`,
  _ = `cG3Bl0aMLsI-`,
  _ = `sTGfTmWlAtM-`,
  _ = `SaUen44WwpY-`,
  _ = `KZc7C2EnUyw-`,
  _ = {
    Separator: _,
    "Size-1": `cG3Bl0aMLsI-`,
    "Size-2": `sTGfTmWlAtM-`,
    "Size-3": `SaUen44WwpY-`,
    "Size-4": `KZc7C2EnUyw-`,
  },
  _ = _(_(), 1),
  _ = _();
function _(_) {
  let { orientation: _ = `horizontal`, size: _ = `1`, ..._ } = _;
  return (0, _.jsx)(`div`, {
    role: `separator`,
    "aria-orientation": _,
    ..._(
      {
        ..._,
        size: _,
        className: _,
      },
      _,
    ),
  });
}
var _ = [
    ..._,
    {
      prop: `size`,
      className: (_) => _[`Size-${_}`],
      responsive: !0,
    },
    {
      prop: `color`,
      cssProperty: (_) => [`--separator-color`, _(_)],
    },
  ],
  _ = `vZHzprwxhsg-`,
  _ = `CptO57fOS6U-`,
  _ = `PBHL2qey-s8-`,
  _ = {
    include_assets: !0,
    include_basic_info: !0,
  };
function _(_) {
  let { appid: _ } = _,
    [_] = _(_, _),
    _ = _(),
    _ = _?.GetAssets();
  return !_ || !_ || !_
    ? null
    : (0, _.jsx)(`div`, {
        className: _,
        children: (0, _.jsx)(`div`, {
          className: _,
          children: (0, _.jsxs)(`a`, {
            href: _(_.GetStorePageURL(), _),
            children: [
              (0, _.jsx)(`img`, {
                src: _.GetSmallCapsuleURL(),
              }),
              (0, _.jsxs)(`div`, {
                className: _,
                children: [_.GetShortDescription(), ` `],
              }),
            ],
          }),
        }),
      });
}
var _ = `XCSfP0iDbaQ-`,
  _ = `wZYYf-C8qCk-`,
  _ = `orYooiMnaz8-`;
function _(_) {
  let { appid: _ } = _,
    _ = _(_),
    { data: _ } = _(_);
  return _?.season_pass
    ? (0, _.jsx)(_, {
        season_pass: _.season_pass,
      })
    : null;
}
function _(_) {
  let { season_pass: _ } = _,
    _ = _?.milestones ?? [],
    _ = _(
      _.map((_) =>
        _.shipped && _.appid
          ? {
              appid: _.appid,
            }
          : void 0,
      ),
    );
  if (_.length == 0) return null;
  let _ = _.every((_) => !!_.shipped);
  return (0, _.jsx)(_, {
    feature: `seasonpassproductpage`,
    children: (0, _.jsxs)(_, {
      marginTop: `5`,
      children: [
        (0, _.jsx)(_, {
          level: `2`,
          size: `2`,
          weight: `heavy`,
          contrast: `title`,
          marginBottom: `2`,
          children: _(`#SeasonPass_Header`),
        }),
        !_ &&
          (0, _.jsxs)(_.Fragment, {
            children: [
              (0, _.jsx)(_, {
                _: `p`,
                size: `4`,
                contrast: `body`,
                marginBottom: `2`,
                children: _(`#SeasonPass_Incomplete_Desc`),
              }),
              (0, _.jsx)(_, {
                _: `p`,
                size: `4`,
                contrast: `body`,
                marginBottom: `2`,
                children: _(
                  `#SeasonPass_Incomplete_Desc2`,
                  (0, _.jsx)(_, {
                    href: `${_.STORE_BASE_URL}account/notificationsettings`,
                    contrast: `title`,
                  }),
                ),
              }),
            ],
          }),
        _.map((_, _) => ({
          _: _,
          rtShipped: _(_, _[_]),
        }))
          .sort((_, _) =>
            _._.shipped && _._.shipped
              ? _.rtShipped - _.rtShipped
              : _._.shipped
                ? -1
                : _._.shipped
                  ? 1
                  : _(_._) - _(_._),
          )
          .map(({ _: _ }) =>
            (0, _.jsx)(
              _,
              {
                baseGameAppID: _.appid,
                milestone: _,
              },
              `ms_` + _.milestone_id,
            ),
          ),
      ],
    }),
  });
}
function _(_) {
  let _ = _.dates ?? [];
  return _[_.length - 1]?.rtime ?? 0;
}
function _(_, _) {
  return _?.steam_release_date || _.rtime_complete || 0;
}
function _(_) {
  let { milestone: _, baseGameAppID: _ } = _,
    _ = (_.milestone_desc?.length ?? 0) > 0;
  return (0, _.jsxs)(_, {
    className: _,
    marginBottom: `2`,
    children: [
      (0, _.jsxs)(_, {
        className: _(_, !!_.shipped && `W-wx69qVbdY-`),
        justify: `between`,
        align: `center`,
        padding: `3`,
        children: [
          (0, _.jsxs)(_, {
            size: `4`,
            weight: `medium`,
            color: _.shipped ? `lime-11` : void 0,
            contrast: `title`,
            children: [
              !!_.shipped && `✓`,
              `\xA0`,
              _.GetTokenWithFallback(_.title ?? []),
            ],
          }),
          (0, _.jsx)(_, {
            milestone: _,
          }),
        ],
      }),
      _ &&
        (0, _.jsx)(_, {
          milestone: _,
          baseGameAppID: _,
        }),
    ],
  });
}
function _(_) {
  let { milestone: _, baseGameAppID: _ } = _,
    _ = _.GetTokenWithFallback(_.milestone_desc ?? []),
    _ = _.appid || _.coming_soon_appid;
  return (0, _.jsxs)(_.Fragment, {
    children: [
      _
        ? (0, _.jsx)(_, {
            appid: _,
          })
        : null,
      (0, _.jsx)(_, {
        padding: `4`,
        children: (0, _.jsxs)(_, {
          _: `div`,
          size: `4`,
          color: `greyneutral-12`,
          children: [
            (0, _.jsx)(_, {
              text: _,
            }),
            !!_.shipped &&
              (0, _.jsx)(_, {
                milestone: _,
                baseGameAppID: _,
              }),
          ],
        }),
      }),
    ],
  });
}
function _(_) {
  let { milestone: _ } = _;
  if (_.shipped)
    return (0, _.jsx)(_, {
      milestone: _,
    });
  let _ = _.dates ?? [],
    _ = _[0]?.rtime ?? 0,
    _ = _.filter((_, _) => _ == 0 || (_.rtime ?? 0) < _);
  return (0, _.jsx)(_, {
    _: `div`,
    size: `3`,
    weight: `light`,
    color: `greyneutral-12`,
    align: `end`,
    children: _(
      `#SeasonPass_Release_Date`,
      (0, _.jsx)(`br`, {}),
      [..._].reverse().map((_, _) => {
        let _ = _(_.coming_soon_display_type, _.rtime ?? 0, void 0, !0);
        return (0, _.jsx)(
          `div`,
          {
            className: _ + 1 < _.length ? _ : void 0,
            children: _,
          },
          `dd` + _.rtime + _.coming_soon_display_type,
        );
      }),
    ),
  });
}
function _(_) {
  let { milestone: _ } = _,
    _ = _(_.appid),
    { data: _ } = _(_),
    _ = _(_, _);
  return (0, _.jsx)(_, {
    _: `div`,
    size: `2`,
    weight: `light`,
    color: `lime-11`,
    align: `end`,
    children: _(`#SeasonPass_Released_Date`, (0, _.jsx)(`br`, {}), _(_)),
  });
}
function _(_) {
  let { milestone: _, baseGameAppID: _ } = _;
  return (0, _.jsxs)(_.Fragment, {
    children: [
      (0, _.jsx)(_, {
        size: `4`,
        color: `greyneutral-4`,
        marginY: `3`,
      }),
      (0, _.jsx)(`div`, {
        children: _(
          _.appid ? `#SeasonPass_DLC_Status` : `#SeasonPass_Event_Status`,
        ),
      }),
      (0, _.jsxs)(_, {
        gap: `2`,
        children: [
          !!_.appid &&
            (0, _.jsx)(_, {
              milestone: _,
            }),
          !!_.event_gid &&
            (0, _.jsx)(_, {
              milestone: _,
              baseGameAppID: _,
            }),
        ],
      }),
    ],
  });
}
function _(_) {
  let { milestone: _ } = _,
    _ = _(_.appid),
    { data: _ } = _(_);
  return (0, _.jsx)(_, {
    href: _(_) || `${_.STORE_BASE_URL}app/${_.appid}`,
    underline: `always`,
    contrast: `title`,
    children: _(`#SeasonPass_ShowStore`),
  });
}
function _(_) {
  let { milestone: _, baseGameAppID: _ } = _,
    [_, _] = (0, _.useState)(!1),
    _ = _(_.event_gid ?? ``);
  return _
    ? (0, _.jsxs)(_.Fragment, {
        children: [
          (0, _.jsx)(_, {
            underline: `always`,
            contrast: `title`,
            onClick: (_) => {
              (_.preventDefault(), _.stopPropagation(), _(!0));
            },
            children: _(`#SeasonPass_ReadEvent`),
          }),
          !!_ &&
            (0, _.jsx)(_, {
              appid: _,
              eventModel: _,
              announcementGID: _.AnnouncementGID,
              closeModal: () => _(!1),
              partnerEventStore: _,
              bShowOnlyInitialEvent: !0,
              showAppHeader: !0,
              trackingLocation: 3,
            }),
        ],
      })
    : (0, _.jsx)(_, {
        href: `${_.STORE_BASE_URL}news/app/${_}/view/${_.event_gid}`,
        underline: `always`,
        contrast: `title`,
        children: _(`#SeasonPass_ReadEvent`),
      });
}
export { _ as SeasonPassDisplayFromStoreBrowse, _ as default };
