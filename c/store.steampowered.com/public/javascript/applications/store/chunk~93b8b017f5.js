import { _ } from "./chunk~f025431ab0.js";
import { _, _, _ } from "./chunk~01cfc309bf.js";
import { _ } from "./chunk~f57d770d64.js";
import { _, _ } from "./chunk~673650a653.js";
import { _ } from "./chunk~eefd71512b.js";
import { _, _, _, _, _, _, _, _, _, _, _, _, _, _, _ } from "./main.js";
import {
  ConfirmDialog as _,
  CreatorHomeLinkButton as _,
  EventsDashboardLink as _,
  GetCloneURL as _,
  GetCreateCreatorHomeEventURL as _,
  GetCreatorHomePreviewURL as _,
  PublishButton as _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  useDeleteCreatorHomeMutation as _,
  useDraftAndHiddenCreatorHomeEvents as _,
} from "./chunk~c8e8dafd29.js";
import { _, _, _ } from "./chunk~06db2bef89.js";
var _ = _(_()),
  _ = _();
function _(_) {
  let { clanAccountID: _ } = _,
    _ = _(() => new _(_, _.EUNIVERSE, 7, 0)),
    { bIsFetching: _, rgSaleModels: _, fnRefetch: _ } = _(_),
    [_, _] = _.useState(``),
    _ = () => window.location.assign(_(_, `creatorhomesale`)),
    _ = _.useMemo(() => _(_ ?? [], Math.floor(Date.now() / 1e3)), [_]),
    _ = (_?.length ?? 0) > 0,
    _ = _.useMemo(() => _(_, _), [_, _]),
    _ = _.trim().length > 0,
    _ =
      !!_.activeSale ||
      _.rgUpcoming.length > 0 ||
      _.rgDrafts.length > 0 ||
      _.rgArchive.length > 0,
    _ = _.useMemo(
      () =>
        (_.activeSale ? [_.activeSale, ..._.rgArchive] : _.rgArchive).map(
          (_) => _.GID,
        ),
      [_],
    ),
    { data: _ } = _({
      queryKey: [`CreatorHomeSaleStats`, _, _],
      queryFn: async () => (
        await _.LoadStatsForEvents(_, _),
        new Map(_.map((_) => [_, _.GetStatsFor(_, _).m_stats]))
      ),
      enabled: _.length > 0,
    });
  return (0, _.jsxs)(_.Fragment, {
    children: [
      (0, _.jsx)(_, {
        toolTipContent: _(`#CreatorHome_EventLink_CreateSale_ttip_2`, `30`),
        style: {
          width: `25%`,
        },
        children: (0, _.jsx)(_, {
          onClick: _,
          children: _(`#CreatorHome_EventLink_CreateSale`),
        }),
      }),
      (0, _.jsx)(_, {
        clanSteamID: _,
      }),
      _ &&
        (0, _.jsx)(_, {
          rgStats: Array.from(_.values()),
        }),
      (0, _.jsx)(`h4`, {
        children: _(`#CreatorHome_EventLink_SalesListTitle`),
      }),
      (0, _.jsx)(`p`, {
        children: _(`#CreatorHome_EventLink_SalesListDesc`),
      }),
      (0, _.jsx)(`br`, {}),
      (0, _.jsxs)(`div`, {
        className: _,
        children: [
          _ && (0, _.jsx)(_, {}),
          !_ &&
            !_ &&
            (0, _.jsx)(`p`, {
              children: _(`#CreatorHome_EventLink_NoSales`),
            }),
          !_ &&
            _ &&
            (0, _.jsxs)(_.Fragment, {
              children: [
                (0, _.jsx)(_, {
                  type: `text`,
                  value: _,
                  placeholder: _(`#CreatorHome_EventLink_SearchSales`),
                  onChange: (_) => _(_.target.value),
                }),
                _ &&
                  !_ &&
                  (0, _.jsx)(`p`, {
                    children: _(`#CreatorHome_EventLink_NoSearchMatches`),
                  }),
                (!_ || _.activeSale) &&
                  (0, _.jsxs)(_.Fragment, {
                    children: [
                      (0, _.jsx)(`h5`, {
                        children: _(`#CreatorHome_EventLink_ActiveListTitle`),
                      }),
                      _.activeSale
                        ? (0, _.jsx)(`div`, {
                            className: `hDuFdbr41vs-`,
                            children: (0, _.jsx)(_, {
                              eventModel: _.activeSale,
                              eState: 0,
                              stats: _?.get(_.activeSale.GID),
                              fnRefetch: _,
                            }),
                          })
                        : (0, _.jsx)(`p`, {
                            children: _(`#CreatorHome_EventLink_NoActiveSale`),
                          }),
                    ],
                  }),
                (0, _.jsx)(_, {
                  strTitle: _(`#CreatorHome_EventLink_UpcomingListTitle`),
                  rgSales: _.rgUpcoming,
                  eState: 1,
                  fnRefetch: _,
                }),
                (0, _.jsx)(_, {
                  strTitle: _(`#CreatorHome_EventLink_DraftsListTitle`),
                  rgSales: _.rgDrafts,
                  eState: 2,
                  fnRefetch: _,
                }),
                (0, _.jsx)(_, {
                  strTitle: _(`#CreatorHome_EventLink_ArchiveListTitle`),
                  rgSales: _.rgArchive,
                  eState: 3,
                  fnRefetch: _,
                  mapSaleStats: _,
                }),
              ],
            }),
        ],
      }),
    ],
  });
}
function _(_, _) {
  let _ = _.filter((_) => _.visibility_state != _.k_EEventStateUnpublished),
    _;
  for (let _ of _)
    _.BIsVisibleEvent(_) &&
      !_.BIsUnlistedEvent() &&
      _.startTime <= _ &&
      _ < _.endTime &&
      (!_ || _.startTime >= _.startTime) &&
      (_ = _);
  let _ = (_, _) => _.startTime - _.startTime,
    _ = _.filter(
      (_) =>
        _ != _ &&
        !_.BIsUnlistedEvent() &&
        _ < _.endTime &&
        (_ < _.startTime || _.BIsStagedEvent()),
    ).sort((_, _) => _.startTime - _.startTime),
    _ = _.filter((_) => _ != _ && !_.includes(_)).sort(_),
    _ = _.filter((_) => _.visibility_state == _.k_EEventStateUnpublished).sort(
      _,
    );
  return {
    activeSale: _,
    rgUpcoming: _,
    rgDrafts: _,
    rgArchive: _,
  };
}
function _(_, _) {
  let _ = _.trim().toLocaleLowerCase();
  if (!_) return _;
  let _ = _(_.LANGUAGE),
    _ = (_) => _.GetNameWithFallback(_).toLocaleLowerCase().includes(_);
  return {
    activeSale: _.activeSale && _(_.activeSale) ? _.activeSale : void 0,
    rgUpcoming: _.rgUpcoming.filter(_),
    rgDrafts: _.rgDrafts.filter(_),
    rgArchive: _.rgArchive.filter(_),
  };
}
function _(_) {
  let { rgStats: _ } = _,
    [_, _] = _.useState(!1),
    _ = _.useMemo(() => _(_), [_]);
  return (0, _.jsx)(_, {
    summary: _,
    bExpanded: _,
    bShowStoreHub: !0,
    header: (0, _.jsx)(_, {
      strTitle: _(`#CreatorHome_EventLink_SalesStatsTitle`),
      strTooltip: _(`#CreatorHome_EventLink_SalesStatsDesc`),
      bExpanded: _,
      fnSetExpanded: _,
    }),
  });
}
var _ = [
  `library_overview_shown`,
  `library_overview_read`,
  `app_details_spotlight_shown`,
  `app_details_spotlight_read`,
  `app_details_activity_shown`,
  `app_details_activity_read`,
  `store_app_page_shown`,
  `store_app_page_read`,
  `store_front_page_shown`,
  `store_front_page_read`,
  `community_hub_shown`,
  `community_hub_read`,
  `news_hub_shown`,
  `news_hub_read`,
  `store_hub_shown`,
  `event_scroller_read`,
  `total_showm`,
  `total_read`,
];
function _(_) {
  let _ = {
    ..._[0],
    event_gid: void 0,
  };
  for (let _ of _.slice(1)) for (let _ of _) _[_] = (_[_] ?? 0) + (_[_] ?? 0);
  return _;
}
var _ = 20;
function _(_) {
  let { strTitle: _, rgSales: _, eState: _, fnRefetch: _, mapSaleStats: _ } = _,
    [_, _] = _.useState(!1);
  if (_.length == 0) return null;
  let _ = _ ? _ : _.slice(0, _),
    _ = _.length - _.length;
  return (0, _.jsxs)(_.Fragment, {
    children: [
      (0, _.jsx)(`h5`, {
        children: _,
      }),
      (0, _.jsx)(`div`, {
        className: _,
        children: _.map((_) =>
          (0, _.jsx)(
            _,
            {
              eventModel: _,
              eState: _,
              stats: _?.get(_.GID),
              fnRefetch: _,
            },
            _.GID,
          ),
        ),
      }),
      _ > 0 &&
        (0, _.jsx)(_, {
          className: `XlyTHGOEoBM-`,
          onClick: () => _(!0),
          children: _(`#CreatorHome_EventLink_ShowMoreSales`, _),
        }),
    ],
  });
}
function _(_, _) {
  let _ = Math.floor(Date.now() / 1e3);
  switch (_) {
    case 0:
      return _(`#CreatorHome_EventLink_SaleRunning`);
    case 1:
      return _(`#CreatorHome_EventLink_SaleScheduled`);
    case 2:
      return _(`#CreatorHome_EventLink_Unpublished`);
    case 3:
      return _.endTime <= _
        ? _(`#CreatorHome_EventLink_SaleEnded`)
        : _.BIsVisibleEvent(_) && !_.BIsUnlistedEvent()
          ? _(`#CreatorHome_EventLink_SaleReplaced`)
          : _(`#CreatorHome_EventLink_SaleHidden`);
  }
}
function _(_) {
  let { eventModel: _, eState: _, stats: _, fnRefetch: _ } = _,
    [_, _] = _.useState(!1),
    _ = _(),
    _ = _ == 2 || _ == 1;
  return (0, _.jsxs)(_.Fragment, {
    children: [
      (0, _.jsx)(_, {
        active: _,
        mutateAsync: () =>
          _.mutateAsync({
            clanSteamID: _.clanSteamID,
            gid: _.GID,
          }),
        onClose: (_) => {
          (_(!1), _ && _());
        },
        strTitle: _(`#Button_Delete`),
        strDescription: _(`#CreatorHome_EventLink_DeleteSale_Dialog_Desc`),
        strError: _(`#CreatorHome_EventLink_Delete_Dialog_Error`),
      }),
      (0, _.jsxs)(`div`, {
        className: _(_, _ == 0 && `rh4o7L-VRbU-`),
        children: [
          (0, _.jsxs)(`div`, {
            className: _,
            children: [
              (0, _.jsx)(`span`, {
                className: _,
                children: _.GetNameWithFallback(_(_.LANGUAGE)),
              }),
              (0, _.jsx)(`span`, {
                className: _,
                children: _(_, _),
              }),
              (0, _.jsx)(`span`, {
                children: _(
                  `#CreatorHome_EventLink_SaleDates`,
                  _(_.startTime),
                  _(_.endTime),
                ),
              }),
            ],
          }),
          (0, _.jsxs)(`div`, {
            className: _,
            children: [
              (0, _.jsx)(_, {
                label: _(`#Button_Edit`),
                icon: (0, _.jsx)(_, {}),
                href: _(_, null, _.k_eCommunityEdit, `absolute`),
              }),
              (0, _.jsx)(_, {
                label: _(`#Button_Preview`),
                icon: (0, _.jsx)(_, {}),
                href: _(_),
              }),
              (0, _.jsx)(_, {
                label: _(`#Button_Clone`),
                icon: (0, _.jsx)(_, {}),
                href: _(_),
              }),
              (0, _.jsx)(_, {
                eventModel: _,
              }),
              _ &&
                (0, _.jsx)(_, {
                  label: _(`#Button_Delete`),
                  icon: (0, _.jsx)(_, {}),
                  onClick: () => _(!0),
                }),
              _ &&
                (0, _.jsx)(`div`, {
                  className: `y6-aRjcfGiY-`,
                  children: (0, _.jsx)(_, {
                    summary: _,
                    bCompact: !0,
                    bSmall: !0,
                    bShowStoreHub: !0,
                  }),
                }),
            ],
          }),
        ],
      }),
    ],
  });
}
export { _ as default };
