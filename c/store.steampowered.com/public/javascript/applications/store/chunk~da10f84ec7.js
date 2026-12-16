import { _ } from "./chunk~f025431ab0.js";
import { _, _ } from "./chunk~01cfc309bf.js";
import "./chunk~8681f5c764.js";
import { _ } from "./chunk~eefd71512b.js";
import { _, _ } from "./chunk~0be5d7b286.js";
import { _, _, _, _, _, _, _, _, _, _ } from "./main.js";
var _ = _(_()),
  _ = `_1ZQxfdsiPgM-`,
  _ = `NpcSqQhn8sA-`,
  _ = `i0pjDy4li-A-`,
  _ = `fwAY6BoxoKI-`,
  _ = `d-SkXlSVK18-`,
  _ = _(),
  _ = (_) => {
    let { clanSteamID: _, fnImageSelectCallBack: _ } = _,
      [_, _] = (0, _.useState)(``),
      _ = _(_.clanSteamID.GetAccountID()),
      _ = () => _.closeModal && _.closeModal(),
      _ = _.GetFilteredClanImages(_, _),
      _ = (_) => {
        (_(_), _());
      };
    return (0, _.jsx)(_, {
      children: (0, _.jsx)(_, {
        onEscKeypress: _,
        children: (0, _.jsxs)(_, {
          children: [
            (0, _.jsx)(_, {
              children: _(`#ClanImageChooser_Title`),
            }),
            (0, _.jsx)(_, {
              children: (0, _.jsxs)(_, {
                children: [
                  (0, _.jsx)(`p`, {
                    children: _(`#ClanImageChooser_Desc`),
                  }),
                  (0, _.jsx)(_, {
                    placeholder: _(`#ClanImageChooser_Search`),
                    value: _,
                    onChange: (_) => _(_.currentTarget.value),
                  }),
                  (0, _.jsx)(`div`, {
                    className: _,
                    children: _
                      ? (0, _.jsx)(_, {
                          size: `medium`,
                          string: _(`#Loading`),
                        })
                      : _.length > 0
                        ? _.map((_) =>
                            (0, _.jsx)(
                              _,
                              {
                                clanImage: _,
                                searchStringHilight: _,
                                fnImageClick: _,
                              },
                              `ci` + _.image_hash,
                            ),
                          )
                        : _.trim().length == 0
                          ? (0, _.jsx)(`div`, {
                              children: _(`#ClanImageChooser_None`),
                            })
                          : (0, _.jsx)(`div`, {
                              children: _(
                                `#EventCalendar_GameSearch_NoneFound`,
                              ),
                            }),
                  }),
                ],
              }),
            }),
            (0, _.jsx)(_, {
              children: (0, _.jsx)(_, {
                onClick: _,
                children: _(`#Button_Cancel`),
              }),
            }),
          ],
        }),
      }),
    });
  },
  _ = (_) => {
    let { clanImage: _, searchStringHilight: _, fnImageClick: _ } = _,
      _ = _.file_name ? _.file_name : ``,
      _ = _(_, _, String(_.imageid), _);
    return (0, _.jsxs)(`div`, {
      className: _,
      children: [
        (0, _.jsx)(`div`, {
          className: _,
          style: {
            backgroundImage: `url( '${_.thumb_url}' )`,
          },
          onDoubleClick: () => _(_),
        }),
        (0, _.jsx)(`div`, {
          className: _,
          title: _,
          children: _,
        }),
      ],
    });
  };
function _(_, _, _, _) {
  let _ = [];
  if (_.length > 0) {
    let _ = _.toLocaleLowerCase();
    for (let _ = 0; _ < _.length;) {
      let _ = _.indexOf(_, _);
      if (_ < 0) {
        _.push(
          (0, _.jsx)(
            `span`,
            {
              children: _.substring(_),
            },
            _ + `_` + String(_),
          ),
        );
        break;
      }
      (_ < _ &&
        _.push(
          (0, _.jsx)(
            `span`,
            {
              children: _.substring(_, _),
            },
            _ + `_` + String(_),
          ),
        ),
        _.push(
          (0, _.jsx)(
            `span`,
            {
              className: _,
              children: _.substr(_, _.length),
            },
            _ + `_` + String(_),
          ),
        ),
        (_ = _ + _.length));
    }
  } else
    _.push(
      (0, _.jsx)(
        `span`,
        {
          children: _,
        },
        _ + `_null`,
      ),
    );
  return _;
}
