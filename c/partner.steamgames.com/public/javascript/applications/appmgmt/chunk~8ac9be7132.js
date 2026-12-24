import { _, _, _, _, _, _, _ } from "./chunk~de7f2df91c.js";
import { _ } from "./chunk~1fa4b8f2ff.js";
import { _ } from "./chunk~bd90a5fce7.js";
import { _ } from "./chunk~f4e4ed5c17.js";
import { _ } from "./chunk~c55709d290.js";
import { _ } from "./chunk~eefd71512b.js";
import { _, _, _, _, _, _, _, _ } from "./chunk~6110f63e8e.js";
import "./chunk~8e34816c9e.js";
import { _, _, _, _, _, _ } from "./chunk~5ff8b33a2d.js";
var _ = _(_()),
  _ = _(_()),
  _ = _();
function _() {
  let [_] = (0, _.useState)(_(`deadlines`, `application_config`)),
    [_] = (0, _.useState)(_(`publisher_name`, `application_config`)),
    [_] = (0, _.useState)(parseInt(_(`publisher_id`, `application_config`))),
    [_] = (0, _.useState)(
      parseInt(_(`publisher_onboarded`, `application_config`)),
    );
  return [_, _, _, _];
}
function _(_) {
  let [_, _, _, _] = _(),
    [_, _] = _.useMemo(() => {
      if (!_) return [void 0, !1];
      let _ = [..._];
      return (
        _.sort((_, _) => (_.deadlineid > _.deadlineid ? -1 : 1)),
        [_, _.length > 0 && !!_.find((_) => _.data.status == 0)]
      );
    }, [_]);
  return (0, _.jsx)(_, {
    children: (0, _.jsx)(`div`, {
      className: _,
      children: (0, _.jsxs)(`div`, {
        className: _,
        children: [
          (0, _.jsxs)(`div`, {
            className: _,
            children: [
              (0, _.jsxs)(`div`, {
                className: _(_, _),
                children: [
                  `Steamworks Identity Verification`,
                  (0, _.jsx)(`div`, {
                    className: _,
                    children: _,
                  }),
                ],
              }),
              !_ &&
                (0, _.jsx)(`div`, {
                  className: `U-DQ8MEfWkw-`,
                  children: `This identity verification requirement is closed`,
                }),
              _ &&
                _.length > 0 &&
                _.map((_, _) =>
                  (0, _.jsx)(
                    _,
                    {
                      requirement: {
                        deadline: _,
                        index: _,
                        onboarded: _ != 0,
                      },
                    },
                    `update_` + _,
                  ),
                ),
            ],
          }),
          (0, _.jsxs)(`div`, {
            className: _,
            children: [
              (0, _.jsx)(`div`, {
                className: _(_, _),
              }),
              (0, _.jsxs)(`div`, {
                className: _,
                children: [
                  (0, _.jsx)(`div`, {
                    className: _,
                    children: `Important Notice`,
                  }),
                  (0, _.jsx)(`div`, {
                    className: void 0,
                    children: `Information in this document does not constitute tax, legal, or other professional advice. If you have other questions, please contact your tax, legal, or other professional advisor.`,
                  }),
                ],
              }),
              (0, _.jsxs)(`div`, {
                className: _,
                children: [
                  (0, _.jsx)(`div`, {
                    className: _,
                    children: `Third-party KYC vendor`,
                  }),
                  (0, _.jsx)(`div`, {
                    className: void 0,
                    children: `Valve uses a third-party KYC provider for KYC information collection and verification.`,
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    }),
  });
}
var _ = {
  ADDITIONAL_DOCUMENT_REQUIRED: `Additional documents are required`,
  ADDITIONAL_DATA_REQUIRED: `Additional data is required to complete identity verification`,
  COMPANY_INCORRECT_DATA: `Data about the company is incorrect`,
  UNSATISFACTORY_PHOTOS: `There are issues with the uploaded photos`,
  WRONG_ADDRESS: `The address in the documents does not match the address provided`,
};
function _(_) {
  let { requirement: _ } = _,
    _ = JSON.parse(_.deadline.data.description_jsondata),
    _ = _.deadline.data.status == 0,
    _ = (_?.labels ?? []).map((_) => _[_]).filter((_) => !!_);
  return (0, _.jsxs)(`div`, {
    className: _(_, _),
    children: [
      (0, _.jsx)(`div`, {
        className: _,
        children: (0, _.jsx)(`div`, {
          className: _,
          children: `Your identity verification requires attention`,
        }),
      }),
      (0, _.jsx)(`div`, {
        className: _,
        children:
          _.length > 0
            ? (0, _.jsx)(`ul`, {
                children: _.map((_) =>
                  (0, _.jsx)(
                    `li`,
                    {
                      children: _,
                    },
                    _,
                  ),
                ),
              })
            : `Please review and update your verification information.`,
      }),
      !!_?.moderationComment &&
        (0, _.jsxs)(`div`, {
          className: `_9R2sb46knrc-`,
          children: [
            (0, _.jsx)(`div`, {
              className: `trbOp08-2j4-`,
              children: `Details`,
            }),
            (0, _.jsx)(`div`, {
              className: `qoxPkj-n-8A-`,
              children: _?.moderationComment,
            }),
          ],
        }),
      _ &&
        (0, _.jsx)(`div`, {
          className: `_9R2sb46knrc-`,
          children: (0, _.jsx)(_, {
            requirement: _,
          }),
        }),
    ],
  });
}
function _(_) {
  let { requirement: _ } = _,
    [_, _] = (0, _.useState)(``),
    [_, _] = (0, _.useState)(!1),
    _ = (0, _.useCallback)(async () => {
      _(``);
      let { partnerid: _, gid: _ } = _.deadline?.data ?? {};
      if (!_) {
        _(`An error occurred.  Missing partner id`);
        return;
      }
      let _ = `${_.PARTNER_BASE_URL}kycrequirement/ajaxstartkycworkflow/${_}/${_}`,
        _ = new FormData();
      (_.append(`sessionid`, _()), _(!0));
      try {
        let _ = await _.default.post(_, _, {
          withCredentials: !0,
        });
        _?.status == 200 && _.data?.success == 1 && _.data.url
          ? window.open(_.data.url, `_blank`) ||
            _(
              `Unable to open a new window. Please allow popups for this site and try again.`,
            )
          : _(
              `An error occurred. ` +
                (_.data?.success == 20
                  ? `Please try again later.`
                  : _(_)?.strErrorMsg),
            );
      } catch (_) {
        _(`An error occurred. ` + _(_)?.strErrorMsg);
      }
      _(!1);
    }, [_]);
  return (0, _.jsxs)(_.Fragment, {
    children: [
      !!_ &&
        (0, _.jsx)(`div`, {
          className: `l2vAMaOL2lg-`,
          children: _,
        }),
      (0, _.jsx)(_, {
        disabled: _,
        onClick: _,
        className: _,
        children: _ ? `Opening Interview` : `Open Interview`,
      }),
      _ &&
        (0, _.jsx)(_, {
          size: `small`,
          position: `center`,
          string: `Please wait, contacting our third-party identity verification provider...`,
        }),
    ],
  });
}
export { _ as default };
