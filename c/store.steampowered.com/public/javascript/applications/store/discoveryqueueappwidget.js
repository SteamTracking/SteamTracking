import { _ } from "./chunk~f025431ab0.js";
import { _, _ } from "./chunk~01cfc309bf.js";
import { _, _ } from "./chunk~9a587079be.js";
import { _, _ } from "./chunk~4c65b375ad.js";
import { _, _ } from "./chunk~af36c62e9f.js";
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
  _,
  _,
} from "./main.js";
import { _ } from "./chunk~237be05bcf.js";
import { _, _, _, _ } from "./chunk~4d7555c417.js";
var _ = _(_(), 1),
  _ = `JhE-VIaOh20-`,
  _ = `_5pch4ZkEsrU-`,
  _ = `TgnTV5wwjXI-`,
  _ = `DOoZf2WttwQ-`,
  _ = `T6Cml7K-44s-`,
  _ = `tZqOA9Q93s4-`,
  _ = `KRPWJkCT3yY-`,
  _ = `U5rtQqR05aI-`,
  _ = `_0DrosDTE6xc-`,
  _ = `q-9FM04sm3I-`,
  _ = `_7eM2xmUWww8-`,
  _ = _();
function _(_) {
  let { appID: _, strQueueName: _, bSSRPage: _ = !1, bInPageRow: _ = !1 } = _,
    _ = _(),
    [_] = _(`inqueue`),
    [_] = _(`queue`),
    _ = _ ?? (_ ? _(_) : void 0),
    _ = _(),
    _ = _ ?? ``,
    [_, _] = (0, _.useState)(!1),
    _ = _(),
    { eStoreDiscoveryQueueType: _, storePageFilter: _ } = _.useMemo(
      () => _(_),
      [_],
    ),
    _ = _.useMemo(
      () => ({
        includeAppID: _,
        storePageFilter: _,
      }),
      [_, _],
    ),
    { showDiscoveryQueue: _ } = _(_, _),
    _ = _.useCallback(() => {
      _(!0);
    }, []);
  return _
    ? null
    : _
      ? (_ !== void 0 &&
          _.logged_in &&
          (0, _.jsx)(_, {
            appID: _,
            strQueueParam: _,
            eStoreDiscoveryQueueType: _,
            storePageFilter: _,
            bWizardReady: _,
            showDiscoveryQueue: _,
            bInPageRow: _,
            onExit: () =>
              _(
                _,
                {
                  inqueue: null,
                  queue: null,
                },
                !0,
              ),
          })) ||
        (_
          ? (0, _.jsx)(_, {
              appID: _,
              bWizardReady: _,
            })
          : null)
      : _
        ? (0, _.jsxs)(_, {
            focusable: !0,
            className: _,
            onSecondaryButton: _,
            onOKButton: _,
            onOKActionDescription: _(`#DiscoveryQueue_ResumeWizard`),
            onSecondaryActionDescription: _(`#Button_Close`),
            children: [
              (0, _.jsxs)(`button`, {
                type: `button`,
                onClick: _,
                className: _,
                children: [
                  (0, _.jsx)(_, {}),
                  _(`#DiscoveryQueue_ResumeWizard`),
                  !!_ && `: ` + _,
                ],
              }),
              !_ &&
                (0, _.jsx)(`button`, {
                  type: `button`,
                  className: `CqOWAiNFmcU-`,
                  onClick: _,
                  "aria-label": _(`#Button_Close`),
                  children: (0, _.jsx)(_, {}),
                }),
            ],
          })
        : null;
}
function _(_) {
  let {
      appID: _,
      strQueueParam: _,
      eStoreDiscoveryQueueType: _,
      storePageFilter: _,
      bWizardReady: _,
      showDiscoveryQueue: _,
      bInPageRow: _,
      onExit: _,
    } = _,
    _ = _(),
    _ = !!_(),
    { refCtn: _, nPinnedHeight: _, bSettled: _ } = _(_);
  (0, _.use)(_.Ready());
  let _ = _.Localize(`#AppPage_DiscoveryQueue_Exit`),
    _ = _.Localize(`#AppPage_DiscoveryQueue_Customize`),
    _ = (0, _.jsx)(_, {
      className: _(_, _ && `mSFk1vTx8fk-`),
      onSecondaryButton: _,
      onSecondaryActionDescription: _,
      children: (0, _.jsx)(_, {
        marginX: _
          ? `7`
          : {
              initial: `4`,
              _: `0`,
            },
        children: (0, _.jsxs)(_, {
          direction: `column`,
          gap: `1`,
          className: _,
          children: [
            (0, _.jsx)(_, {}),
            (0, _.jsxs)(_, {
              direction: `row`,
              align: `center`,
              justify: `between`,
              gap: `2`,
              wrap: `wrap`,
              children: [
                (0, _.jsxs)(_, {
                  direction: `row`,
                  align: `center`,
                  gap: `2`,
                  wrap: `wrap`,
                  children: [
                    (0, _.jsx)(_, {
                      appid: _,
                      color: `blue`,
                      bQueueBar: !0,
                    }),
                    (0, _.jsx)(_, {
                      appid: _,
                      bQueueBar: !0,
                    }),
                    !_ && (0, _.jsx)(_, {}),
                    (0, _.jsx)(_, {
                      toolTipContent: _,
                      children: (0, _.jsx)(_, {
                        title: ``,
                        "aria-label": _,
                        color: `greyneutral`,
                        width: `30px`,
                        href: `${_.STORE_BASE_URL}account/preferences/#DiscoveryQueuePreferences`,
                        children: (0, _.jsx)(_, {
                          width: `16px`,
                          className: _,
                          children: (0, _.jsx)(_, {}),
                        }),
                      }),
                    }),
                  ],
                }),
                (0, _.jsxs)(_, {
                  direction: `row`,
                  align: `center`,
                  gap: `2`,
                  children: [
                    (0, _.jsx)(_, {
                      toolTipContent: _.Localize(
                        `#AppPage_DiscoveryQueue_Exit_Desc`,
                      ),
                      children: (0, _.jsx)(_, {
                        title: ``,
                        "aria-label": _,
                        color: `greyneutral`,
                        width: `30px`,
                        minWidth: `30px`,
                        onClick: _,
                        children: (0, _.jsx)(_, {}),
                      }),
                    }),
                    (0, _.jsx)(_, {
                      toolTipContent: _.Localize(
                        `#AppPage_DiscoveryQueue_TrailerMode_Desc`,
                      ),
                      children: (0, _.jsx)(_, {
                        color: `greyneutral`,
                        disabled: !_,
                        onClick: _,
                        children: _.Localize(
                          `#AppPage_DiscoveryQueue_TrailerMode`,
                        ),
                      }),
                    }),
                    (0, _.jsx)(_, {
                      appID: _,
                      strQueueParam: _,
                      eStoreDiscoveryQueueType: _,
                      storePageFilter: _,
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
      }),
    });
  return _
    ? (0, _.jsx)(`div`, {
        ref: _,
        className: _(_, _ !== void 0 && `NDJ-5q-FPfM-`, _ && `-WmvD-VsGLk-`),
        style: {
          "--pinned-height": `${_ ?? 0}px`,
        },
        children: _,
      })
    : _;
}
function _(_) {
  let _ = _.useRef(null),
    [_, _] = _.useState();
  _.useEffect(() => {
    let _ = _.current;
    if (!_ || !_) return;
    let _ = () => {
      let _ =
          parseFloat(
            getComputedStyle(_).getPropertyValue(
              `--store-menu-floating-height`,
            ),
          ) || 0,
        _ = _.getBoundingClientRect().top < _;
      _((_) => (_ ? (_ ?? _.offsetHeight) : void 0));
    };
    return (
      _(),
      document.addEventListener(`scroll`, _, {
        capture: !0,
        passive: !0,
      }),
      () =>
        document.removeEventListener(`scroll`, _, {
          capture: !0,
        })
    );
  }, [_]);
  let _ = _ !== void 0,
    [_, _] = _.useState(!1);
  return (
    _.useEffect(() => {
      if (!_) {
        _(!1);
        return;
      }
      let _ = requestAnimationFrame(() => _(!0));
      return () => cancelAnimationFrame(_);
    }, [_]),
    {
      refCtn: _,
      nPinnedHeight: _,
      bSettled: _,
    }
  );
}
function _(_) {
  let { appID: _, bWizardReady: _ } = _,
    _ = !!_(),
    { showDiscoveryQueue: _ } = _(0);
  (0, _.use)(_.Ready());
  let _ = _.Localize(`#AppPage_DiscoveryQueue_Start`);
  return (0, _.jsx)(_, {
    className: _,
    children: (0, _.jsxs)(_, {
      direction: `row`,
      align: `center`,
      justify: `between`,
      gap: `2`,
      wrap: `wrap`,
      children: [
        (0, _.jsxs)(_, {
          direction: `row`,
          align: `center`,
          gap: `2`,
          wrap: `wrap`,
          children: [
            (0, _.jsx)(_, {
              appid: _,
              color: `blue`,
              bQueueBar: !0,
            }),
            (0, _.jsx)(_, {
              appid: _,
              bQueueBar: !0,
            }),
            !_ && (0, _.jsx)(_, {}),
          ],
        }),
        (0, _.jsx)(_, {
          toolTipContent: _.Localize(`#AppPage_DiscoveryQueue_Start_Desc`),
          children: (0, _.jsx)(_, {
            type: `button`,
            className: _(_, _),
            disabled: !_,
            onClick: _,
            onOKActionDescription: _,
            children: (0, _.jsx)(`span`, {
              className: _,
              children: _,
            }),
          }),
        }),
      ],
    }),
  });
}
function _() {
  return (0, _.jsx)(`div`, {
    className: _,
    children: _(
      _.Localize(`#AppPage_DiscoveryQueue_Reason_Default`),
      (0, _.jsx)(`a`, {
        href: `${_.STORE_BASE_URL}explore/`,
      }),
    ),
  });
}
function _(_) {
  let {
      appID: _,
      strQueueParam: _,
      eStoreDiscoveryQueueType: _,
      storePageFilter: _,
    } = _,
    { data: _ } = _(_, _);
  if (!_) return null;
  let _ = _.appids ?? [],
    _ = _.slice(_.indexOf(_) + 1),
    _ = _[0],
    _ = _
      ? _.Localize(`#AppPage_DiscoveryQueue_NextInQueue_Count`, _(_.length))
      : _.Localize(`#AppPage_DiscoveryQueue_FinishQueue`),
    _ = _
      ? `${_.STORE_BASE_URL}newapp/${_}/?inqueue=${encodeURIComponent(_)}`
      : `${_.STORE_BASE_URL}explore/`;
  return (0, _.jsx)(_, {
    toolTipContent: _
      ? _.Localize(`#AppPage_DiscoveryQueue_NextInQueue_Desc`)
      : void 0,
    children: (0, _.jsx)(_, {
      className: _,
      href: _,
      onOKActionDescription: _,
      noFocusRing: !0,
      children: (0, _.jsx)(`span`, {
        className: _,
        children: _,
      }),
    }),
  });
}
export { _ as default };
