import { _ } from "./chunk~f025431ab0.js";
import { _, _, _, _, _, _, _ } from "./chunk~01cfc309bf.js";
import { _, _ } from "./chunk~2f8c67b4de.js";
import { _, _, _, _, _, _, _, _, _, _, _, _, _, _ } from "./main.js";
var _ = _(_()),
  _ = class _ {
    m_eCurLang = _(_.LANGUAGE);
    m_rgHasData = _([], 32, !1);
    m_bHasLocalizationContext = !1;
    m_callback = new _();
    GetCallback() {
      return this.m_callback;
    }
    GetCurEditLanguage() {
      return this.m_eCurLang;
    }
    SetCurEditLanguage(_) {
      return (
        this.m_eCurLang != _ &&
        ((this.m_eCurLang = _), this.GetCallback().Dispatch(_), !0)
      );
    }
    SetHasLanguage(_) {
      _.forEach((_, _) => {
        this.m_rgHasData[_] != _ && (this.m_rgHasData[_] = _);
      });
    }
    BHasLanguageData(_) {
      return this.m_rgHasData[_];
    }
    GetHasLocalizationContext() {
      return this.m_bHasLocalizationContext;
    }
    SetHasLocalizationContext(_) {
      _ != this.m_bHasLocalizationContext &&
        (this.m_bHasLocalizationContext = _);
    }
    static s_globalSingletonStore;
    static Get() {
      return ((_.s_globalSingletonStore ||= new _()), _.s_globalSingletonStore);
    }
    constructor() {
      _(this);
    }
  };
(_([_], _.prototype, `m_eCurLang`, void 0),
  _([_], _.prototype, `m_rgHasData`, void 0),
  _([_], _.prototype, `m_bHasLocalizationContext`, void 0),
  _([_], _.prototype, `GetCurEditLanguage`, null),
  _([_], _.prototype, `SetCurEditLanguage`, null),
  _([_.bound], _.prototype, `SetHasLanguage`, null),
  _([_], _.prototype, `BHasLanguageData`, null));
function _() {
  return _(() => _.Get().GetCurEditLanguage());
}
var _ = _(),
  _ = class extends _.Component {
    GenerateLanguageOptions() {
      let _ = [],
        {
          fnFilterLanguage: _,
          fnLangHasData: _,
          fnLastUpdateRTime: _,
          fnIsLangSupported: _,
        } = this.props;
      this.props.bAllowUnsetOption &&
        _.push(
          (0, _.jsx)(
            `option`,
            {
              value: -1,
              children: _(`#language_selection_none`),
            },
            `langpicker_unset`,
          ),
        );
      let _ = [],
        _ = this.props.realms || [_.k_ESteamRealmGlobal];
      for (let _ of _.GetLanguageListForRealms(_)) {
        if (_ && !_(_)) continue;
        let _ = _(_),
          _ = _(`#Language_` + _),
          _ = !!(_ && _(_));
        _.push({
          eLang: _,
          sLocName: _,
          bSupported: _,
        });
      }
      _.sort((_, _) =>
        _.bSupported == _.bSupported
          ? _.sLocName.localeCompare(_.sLocName)
          : _.bSupported
            ? -1
            : 1,
      );
      let _ = !1;
      for (let _ of _) {
        _.bSupported != _ &&
          (_.push(
            (0, _.jsx)(
              `option`,
              {
                className: _,
                disabled: !0,
                children: _(
                  _.bSupported
                    ? `#LanguageGroup_Supported`
                    : `#LanguageGroup_Unsupported`,
                ),
              },
              _.bSupported ? `SupportedGroup` : `UnsupportedGroup`,
            ),
          ),
          (_ = _.bSupported));
        let _ = _ && _(_.eLang),
          _ = _ && _(_.eLang),
          _ = _.sLocName;
        (_ &&
          _ !== 0 &&
          ((_ += ` `),
          (_ += _(
            `#Language_Last_Update`,
            _(_) +
              ` @ ` +
              _(_, {
                bForce24HourClock: !1,
              }),
          ))),
          _.push(
            (0, _.jsx)(
              `option`,
              {
                value: _.eLang,
                className: _(
                  {
                    [_]: _,
                  },
                  (_.bSupported, void 0),
                ),
                children: _,
              },
              `langpicker` + _.eLang + (_ ? `_hasdata` : ``),
            ),
          ));
      }
      return _;
    }
    OnLanguageChange(_) {
      let { fnOnLanguageChanged: _, selectedLang: _ } = this.props,
        _ = Number.parseInt(_.currentTarget.value);
      _ != _ && _ && _(_);
    }
    render() {
      let { selectedLang: _, bDisabled: _, strTooltip: _ } = this.props,
        _ = this.GenerateLanguageOptions();
      return (0, _.jsx)(_, {
        toolTipContent: _,
        children: (0, _.jsx)(`select`, {
          value: _,
          onChange: this.OnLanguageChange,
          disabled: _,
          children: _,
        }),
      });
    }
  };
(_([_], _.prototype, `OnLanguageChange`, null), (_ = _([_], _)));
