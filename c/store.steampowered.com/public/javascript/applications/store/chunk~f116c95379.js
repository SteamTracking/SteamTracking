import { _ } from "./chunk~f025431ab0.js";
import { _, _, _ } from "./chunk~01cfc309bf.js";
import { _, _ } from "./chunk~4eed35ad1f.js";
import { _ } from "./chunk~21cdc464a1.js";
import { _ } from "./chunk~3ea79bd96d.js";
import { _, _, _, _, _, _, _, _, _, _, _, _ } from "./main.js";
var _ = `suuwCJznXS8-`,
  _ = `_4fKmv-vjN18-`,
  _ = `aKpddDUlQK8-`,
  _ = `ZNuS9-eoo7g-`,
  _ = _(_(), 1),
  _ = `168px`,
  _ = `_1wwZyQdn6xU-`,
  _ = `NAAZ7Bod5ME-`,
  _ = `gwjlwW1LUMg-`,
  _ = `YJubucvqj5U-`,
  _ = `_2WFQauzr4Wk-`,
  _ = `w1DznW6A1RU-`,
  _ = _(),
  _ = -1,
  _ = parseInt(_),
  _ = 250;
function _(_) {
  let {
      navKey: _,
      classes: _,
      appIDs: _,
      sortOrder: _,
      scorePenaltyIfOwned: _,
      capsuleSize: _,
      maxItemCount: _,
      mapAppToCreatorClan: _,
      strFeatureFirstAppMsg: _,
      setNumberVisibleItems: _,
      bLazyRender: _ = !0,
    } = _,
    _ = _(910),
    _ = _(),
    _ = _(),
    _ = _({
      queries: _.map((_) =>
        _(_, {
          appid: _,
        }),
      ),
      combine: _,
    }),
    _ = _({
      queries: _.map((_) =>
        _(_, {
          appid: _,
        }),
      ),
      combine: _,
    }),
    _ = _.some((_) => _ === void 0),
    _ = !_ && !!_ && _ && !_ && !!_[0],
    _ = _.useMemo(() => {
      if (_) return _;
      let _ = _.filter((_, _) => _[_]);
      return _ ? [_[0], _, ..._.slice(1)] : _;
    }, [_, _, _, _]);
  _.useEffect(() => {
    _ || _?.(_.length);
  }, [_, _, _]);
  let _ = _(
      _,
      _.useMemo(() => new Map(_.map((_, _) => [_, _[_]])), [_, _]),
      _ ?? `none`,
      _ ?? 3,
    ),
    _ = _;
  return (0, _.jsx)(_, {
    className: _(_, {
      SaleSectionCarousel: !0,
      [_]: !0,
    }),
    visibleElements: _,
    useTestScrollbar: !0,
    bLazyRenderChildren: _,
    lazyRenderPlaceholderHeight: _,
    lazyRenderPlaceholderWidth: _,
    gap: 12,
    hideArrows: !1,
    screenIsWide: _,
    navKey: _,
    bForceSimpleCarousel: _,
    children: _.map((_, _) =>
      (0, _.jsx)(
        _,
        {
          appID: _,
          size: _,
          creatorClanAccountID: _?.get(_),
          strFeaturingMsg: _ == 0 && _ ? _ : void 0,
        },
        _,
      ),
    ),
  });
}
function _(_) {
  return _.map((_) => (_.isPending ? void 0 : !!_.data?.visible));
}
function _(_) {
  return _.map((_) => _.data);
}
function _(_) {
  let { appID: _, size: _, creatorClanAccountID: _, strFeaturingMsg: _ } = _,
    _ = _ == _,
    { data: _ } = _(
      _
        ? void 0
        : {
            appid: _,
          },
    );
  if (_)
    return (0, _.jsx)(`div`, {
      className: _({
        [_]: !0,
        [_]: _ == `small`,
      }),
    });
  if (!_)
    return (0, _.jsx)(`div`, {
      className: _(_, _),
    });
  let _ = !!_;
  return (0, _.jsx)(`div`, {
    className: _({
      [_]: !0,
      [_]: _,
      [_]: _ == `small`,
    }),
    children: (0, _.jsx)(_, {
      capsule: {
        _: _,
      },
      imageType: `header`,
      bHidePlatforms: !0,
      bHideStoreHover: _,
      creatorAccountID: _,
      strDoubleCapsuleMessage: _ ? _(_) : void 0,
      bPreferAssetWithoutOverride: !1,
    }),
  });
}
function _(_, _, _, _) {
  let _ = _.useMemo(() => _.filter((_) => !_.get(_)?.ignored), [_, _]),
    _ = _.useMemo(
      () =>
        Array.from(
          {
            length: _.length,
          },
          () => Math.random(),
        ),
      [_.length],
    );
  return _ == `shuffle`
    ? _.map((_, _) => ({
        _: _,
        score:
          (_.get(_)?.already_owned ? _ : 0) +
          (Math.sqrt(_) + 2) * _[_] +
          Math.sqrt(_),
      }))
        .sort((_, _) => _.score - _.score)
        .map((_) => _._)
    : _ == `scored`
      ? _.map((_, _) => ({
          _: _,
          score: _.get(_)?.already_owned ? _ + _ : _,
        }))
          .sort((_, _) => _.score - _.score)
          .map((_) => _._)
      : _;
}
function _(_) {
  let { url: _ } = _;
  return _
    ? (0, _.jsx)(_, {
        href: _,
        className: _(_, `btnv6_grey_black btn_medium`),
        children: (0, _.jsx)(`span`, {
          children: _(`#StoreApp_SeeAll`),
        }),
      })
    : void 0;
}
function _(_) {
  let {
      title: _,
      navKey: _,
      seeAllLink: _,
      appIDs: _,
      sortOrder: _,
      scorePenaltyIfOwned: _,
      capsuleSize: _,
      bFullWidth: _,
      bLazyRender: _,
    } = _,
    _ = _(_),
    _ = _(),
    { panelProps: _ } = _(_, `X`);
  return (0, _.jsx)(_, {
    className: _(_, _ && `SM0cpitFrNE-`),
    navEntryPreferPosition: _.PREFERRED_CHILD,
    ..._,
    onSecondaryActionDescription: _ ? _(`#StoreApp_SeeAll`) : void 0,
    children: (0, _.jsxs)(_, {
      children: [
        (0, _.jsxs)(`div`, {
          className: _,
          children: [
            (0, _.jsx)(`div`, {
              className: _,
              children: _,
            }),
            !_ &&
              (0, _.jsx)(_, {
                url: _,
              }),
          ],
        }),
        (0, _.jsx)(_, {
          preferredFocus: !0,
          children: (0, _.jsx)(_, {
            navKey: _,
            classes: _,
            appIDs: _,
            maxItemCount: 4,
            sortOrder: _,
            scorePenaltyIfOwned: _,
            capsuleSize: _,
            bLazyRender: _,
          }),
        }),
      ],
    }),
  });
}
export { _ as default };
