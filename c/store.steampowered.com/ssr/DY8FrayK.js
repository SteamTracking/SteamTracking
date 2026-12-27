var _ = _(_(), 1);
_();
var _ = {};
_[2026] = {
  strTileAssetDir: `steamawards2026/tiles/`,
  nTileVersion: 1,
  strPageTileAsset: `steamawards2026/page_tile.svg?v=1`,
  strCategoryColor: `#1e1e1e`,
  mapCategoryColors: {
    BestGameYouSuckAt: `#521437`,
    BestHandheldGame: `#452138`,
    BestSoundtrack: `#521422`,
    BetterWithFriends: `#521514`,
    DefiesDescription: `#194d39`,
    GOTY: `#17464f`,
    HallOfFame: `#862e30`,
    JustFiveMoreMinutes: `#281452`,
    LaborOfLove: `#61132b`,
    OutstandingStoryRichGame: `#183e4e`,
    OutstandingVisualStyle: `#222344`,
    SitBackAndRelax: `#1e2d5c`,
    ThisIsMyJobNow: `#4c1a30`,
    VRGOTY: `#3b5e3e`,
  },
  nCategoryEdgeDarkenPercent: 35,
  mapCategoryEdgeColors: {},
};
function _(_) {
  return _[_];
}
function _(_) {
  return !!_[_];
}
var _ = _(`2026-11-23T09:30:00-08:00`).unix(),
  _ = _(`2026-11-30T10:00:00-08:00`).unix();
function _() {
  return 2026;
}
function _(_) {
  return `${_.MEDIA_CDN_URL}store/promo/${_}`;
}
function _(_ = ``) {
  return `${_.STORE_BASE_URL}steamawards/${_}`;
}
function _() {
  return {
    strBackgroundColor: `#000000`,
    strBackgroundImageURL: _(`steamawards2026/page_tile.svg?v=1`),
    strTrophyImageURL: _(`steamawards2026/trophy_220.png?v=1`),
    strButtonBGColor: `#ffd979`,
    strButtonTextColor: `#000000`,
    strTextColor: `#ffd979`,
    strCategoryTextColor: `#ffffff`,
    strTitleColor: `#ffd979`,
    rgCategoryBackgrounds: _(_())?.mapCategoryColors ?? {},
    strFallbackCategoryBGColor: `#000000`,
  };
}
function _() {
  return `${_.STORE_BASE_URL}steamawards/ajaxgetwidgetstyle`;
}
var _ = _(`2026-12-17T09:30:00-08:00`).unix(),
  _ = _(`2027-01-02T10:00:00-08:00`).unix(),
  _ = 5350740,
  _ = new Map([
    [3240220, 2016],
    [292030, 2017],
    [578080, 2018],
    [814380, 2019],
    [1174180, 2020],
    [1196590, 2021],
    [1245620, 2022],
    [1086940, 2023],
    [2358720, 2024],
    [1030300, 2025],
  ]);
function _(_) {
  return _.get(_);
}
var _ = 2215130;
function _(_) {
  return _ >= _ && _ < _;
}
function _(_, _) {
  return _.BIsEventActionEnabled(_) || _ < _.GetStartTimeAndDateUnixSeconds();
}
function _(_, _, _, _) {
  let _ = _(_, _),
    _ = _(_, _);
  if (_.length || _.length)
    return {
      nomination: _.length
        ? {
            rgCategories: _,
            bNominationsLive: _,
          }
        : void 0,
      vote: _.length
        ? {
            rgCategories: _,
            bNominationsLive: _,
          }
        : void 0,
    };
}
function _(_) {
  return _ >= _ && _ < _;
}
function _(_) {
  return _ > 0;
}
function _(_, _) {
  let _ = [];
  for (let _ of _.filter(_)) {
    let _ = _.find((_) => _.voteid == _);
    _?.localization?.title &&
      _.push({
        eCategoryID: _,
        strTitle: _.localization.title,
        strDescription: _.localization.award_description ?? ``,
        bLaborOfLove: _.flag == 3,
        internal_name: _.internal_name ?? ``,
      });
  }
  return _;
}
function _(_) {
  return [`SteamAwards.GetUserNominations`, _];
}
function _(_) {
  return [`StoreSales.GetUserVotes`, _, _];
}
function _(_, _) {
  let _ = _(),
    _ = _(_.accountid),
    { data: _, isPending: _ } = _({
      queryKey: _,
      queryFn: async () => await _.GetMySteamAwardNominations(),
      enabled: !!_.accountid,
    }),
    { mutate: _ } = _({
      mutationFn: async (_) => {
        let _ = await _.NominateForSteamAward(_, _);
        if (_ != 1)
          throw Error(
            `SteamAwards.Nominate failed with ${_} for ${_} and appid ${_}`,
          );
      },
      onMutate: (_) =>
        _.setQueryData(_, (_) => [
          ...(_ ?? []).filter((_) => _.category_id != _),
          {
            category_id: _,
            appid: _,
          },
        ]),
      onError: () =>
        _.invalidateQueries({
          queryKey: _,
        }),
    });
  return {
    unNominatedAppID: _?.find((_) => _.category_id == _)?.appid,
    bAnswered: _ != null || !_.accountid || !_,
    Nominate: _,
  };
}
function _(_, _) {
  let _ = _(),
    _ = _(_.accountid),
    { data: _, isPending: _ } = _({
      queryKey: _,
      queryFn: async () => await _.GetMySteamAwardVotes(),
      enabled: !!_.accountid,
    }),
    { mutate: _ } = _({
      mutationFn: async (_) => {
        let _ = await _.SetSteamAwardVote(_, _);
        if (_ != 1) throw Error(`StoreSales.SetVote failed with ${_}`);
      },
      onMutate: (_) =>
        _.setQueryData(_, (_) => [
          ...(_ ?? []).filter((_) => _.voteid != _),
          {
            voteid: _,
            appid: _,
          },
        ]),
      onError: () =>
        _.invalidateQueries({
          queryKey: _,
        }),
    });
  return {
    unVotedAppID: _?.find((_) => _.voteid == _)?.appid,
    bAnswered: _ != null || !_.accountid || !_,
    Vote: _,
  };
}
var _ = `hI8A-CQPZek-`,
  _ = `PVco1ES12TU-`,
  _ = `chEcLoz6gRs-`,
  _ = `iX7BWzz-jNw-`,
  _ = `yqbfDPlSp-8-`,
  _ = `_4yDWXemvGIM-`,
  _ = `OvmdGGxF7yI-`,
  _ = `AjYg4O8-C-g-`,
  _ = `_7t2OQ5wvHL0-`,
  _ = `Mk2aWQ2Aftw-`,
  _ = `G0oOgi67V9A-`,
  _ = `_2E0-kmZH0iM-`,
  _ = `_2OYSMIxZIGc-`,
  _ = `LuFHpefe0Gk-`,
  _ = `h5uy6BTQdCo-`,
  _ = `_6yirLXhBImc-`,
  _ = `Ewlp4xHeHMY-`,
  _ = `_4m3CBCeUxsA-`,
  _ = `ZWyJOK8-Y-s-`,
  _ = `dI8MJHEluz8-`,
  _ = `_3PBD2Ny8qmU-`,
  _ = `pcItHOGdUeY-`,
  _ = `GPWqqq3RleQ-`,
  _ = `rTs2pBKTGoY-`,
  _ = `k-52RV9hB9o-`,
  _ = `ZuPjSRdFK9M-`,
  _ = `cRkw6nz-hHQ-`,
  _ = {};
((_.arabic = () => _(() => import(`./chunk.js`), [], import.meta.url)),
  (_.brazilian = () => _(() => import(`./chunk.js`), [], import.meta.url)),
  (_.bulgarian = () => _(() => import(`./chunk.js`), [], import.meta.url)),
  (_.czech = () => _(() => import(`./chunk.js`), [], import.meta.url)),
  (_.danish = () => _(() => import(`./chunk.js`), [], import.meta.url)),
  (_.dutch = () => _(() => import(`./chunk.js`), [], import.meta.url)),
  (_.english = () => _(() => import(`./chunk.js`), [], import.meta.url)),
  (_.finnish = () => _(() => import(`./chunk.js`), [], import.meta.url)),
  (_.french = () => _(() => import(`./chunk.js`), [], import.meta.url)),
  (_.german = () => _(() => import(`./chunk.js`), [], import.meta.url)),
  (_.greek = () => _(() => import(`./chunk.js`), [], import.meta.url)),
  (_.hungarian = () => _(() => import(`./chunk.js`), [], import.meta.url)),
  (_.indonesian = () => _(() => import(`./chunk.js`), [], import.meta.url)),
  (_.italian = () => _(() => import(`./chunk.js`), [], import.meta.url)),
  (_.japanese = () => _(() => import(`./chunk.js`), [], import.meta.url)),
  (_.koreana = () => _(() => import(`./chunk.js`), [], import.meta.url)),
  (_.latam = () => _(() => import(`./chunk.js`), [], import.meta.url)),
  (_.malay = () => _(() => import(`./chunk.js`), [], import.meta.url)),
  (_.norwegian = () => _(() => import(`./chunk.js`), [], import.meta.url)),
  (_.polish = () => _(() => import(`./chunk.js`), [], import.meta.url)),
  (_.portuguese = () => _(() => import(`./chunk.js`), [], import.meta.url)),
  (_.romanian = () => _(() => import(`./chunk.js`), [], import.meta.url)),
  (_.russian = () => _(() => import(`./chunk.js`), [], import.meta.url)),
  (_.sc_schinese = () => _(() => import(`./chunk.js`), [], import.meta.url)),
  (_.schinese = () => _(() => import(`./chunk.js`), [], import.meta.url)),
  (_.spanish = () => _(() => import(`./chunk.js`), [], import.meta.url)),
  (_.swedish = () => _(() => import(`./chunk.js`), [], import.meta.url)),
  (_.tchinese = () => _(() => import(`./chunk.js`), [], import.meta.url)),
  (_.thai = () => _(() => import(`./chunk.js`), [], import.meta.url)),
  (_.turkish = () => _(() => import(`./chunk.js`), [], import.meta.url)),
  (_.ukrainian = () => _(() => import(`./chunk.js`), [], import.meta.url)),
  (_.vietnamese = () => _(() => import(`./chunk.js`), [], import.meta.url)));
async function _(_) {
  if (_[_]) return await _[_]();
}
var _ = _(_),
  _ = _(),
  _ = _.createContext(void 0);
function _(_) {
  return (0, _.jsx)(_.Provider, {
    value: _.widgetStyle,
    children: _.children,
  });
}
function _() {
  return _.useContext(_) ?? _();
}
function _(_) {
  let {
      strMainTitle: _,
      subtitle: _,
      headerText: _,
      headerContent: _,
      children: _,
      footer: _,
    } = _,
    _ = _(),
    _ = {
      backgroundColor: _.strBackgroundColor,
      backgroundImage: `url( ${_.strBackgroundImageURL} )`,
      color: _.strTextColor,
    };
  return (0, _.jsxs)(`div`, {
    style: _,
    className: _(_, _),
    children: [
      (0, _.jsxs)(`div`, {
        className: _,
        children: [
          (0, _.jsx)(`img`, {
            className: _,
            src: _.strTrophyImageURL,
            alt: ``,
          }),
          (0, _.jsxs)(`div`, {
            className: _,
            children: [
              (0, _.jsx)(`div`, {
                style: {
                  color: _.strTitleColor,
                },
                className: _,
                children: _,
              }),
              _,
              (0, _.jsx)(`div`, {
                className: _,
                children: _,
              }),
              _,
            ],
          }),
        ],
      }),
      _,
      !!_ &&
        (0, _.jsx)(`div`, {
          className: `Uir4Wbrxbog-`,
          children: _,
        }),
    ],
  });
}
function _() {
  return (0, _.jsx)(_, {
    className: _,
    size: `medium`,
    position: `center`,
    string: _.Localize(`#Loading`),
  });
}
function _(_) {
  let { elDialogElement: _, fnShowLogonDialog: _ } = _(
      _.Localize(`#Steamawards_Voting_Action_Login`),
    ),
    [_, _, _] = _();
  return {
    elDialogElement: (0, _.jsxs)(_.Fragment, {
      children: [
        _,
        (0, _.jsx)(_, {
          active: _,
          children: (0, _.jsx)(_, {
            bVote: _,
            closeModal: _,
          }),
        }),
      ],
    }),
    BCanTakeAction: () =>
      _.logged_in ? !_.is_limited || (_(), !1) : (_(), !1),
  };
}
function _(_) {
  let { bVote: _, closeModal: _ } = _;
  return (0, _.jsx)(_, {
    strTitle: _.Localize(`#Informational_Message`),
    onCancel: _,
    onOK: _,
    bAlertDialog: !0,
    children: (0, _.jsx)(`div`, {
      children: _.LocalizeReact(
        _
          ? `#SteamAward_Vote_LimitedAccount`
          : `#SteamAward_Nominate_LimitedAccount`,
        (0, _.jsx)(`a`, {
          href: `${_.HELP_BASE_URL}wizard/HelpWithLimitedAccount`,
          target: _.IN_CLIENT ? void 0 : `_blank`,
          rel: `noreferrer`,
          children: _.Localize(`#User_LimitedAccount_UrlInfo`),
        }),
      ),
    }),
  });
}
function _(_) {
  let {
      strLocTokenInfix: _,
      unCurrentAppID: _,
      unNewAppID: _,
      fnOnConfirm: _,
      closeModal: _,
    } = _,
    { data: _ } = _({
      appid: _,
    }),
    { data: _ } = _({
      appid: _,
    }),
    { data: _ } = _({
      appid: _,
    }),
    { data: _ } = _({
      appid: _,
    }),
    _ = _ ? _(_, `small_capsule`) : void 0,
    _ = _ ? _(_, `small_capsule`) : void 0;
  return (0, _.jsx)(_, {
    modalClassName: _,
    strTitle: _.Localize(
      _ == `Vote`
        ? `#SteamAward_VoteConflictWarning_Title`
        : `#SteamAward_NominationConflictWarning_Title`,
    ),
    closeModal: _,
    onOK: _,
    onCancel: _,
    children: (0, _.jsxs)(`div`, {
      className: _,
      children: [
        _.LocalizeReact(
          _ == `Vote`
            ? `#SteamAward_VoteConflictWarning_Explanation`
            : `#SteamAward_NominationConflictWarning_Explanation`,
          (0, _.jsx)(`span`, {
            className: _,
            children: _?.name,
          }),
          (0, _.jsx)(`span`, {
            className: _,
            children: _?.name,
          }),
        ),
        _ && _
          ? (0, _.jsxs)(`div`, {
              className: _,
              children: [
                (0, _.jsx)(`img`, {
                  src: _,
                  alt: ``,
                }),
                `→`,
                (0, _.jsx)(`img`, {
                  src: _,
                  alt: ``,
                }),
              ],
            })
          : (0, _.jsx)(_, {
              size: `small`,
              position: `center`,
              string: _.Localize(`#Loading`),
            }),
      ],
    }),
  });
}
