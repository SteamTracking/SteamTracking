/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import {
  It as t,
  Ot as n,
  St as r,
  c as i,
  dt as a,
  kt as o,
  l as s,
} from "./chunk~01cfc309bf.js";
import { C as c, j as l } from "./chunk~2f8c67b4de.js";
import {
  ES as u,
  Eb as d,
  Lx as f,
  Qc as p,
  Sb as m,
  Vb as h,
  WS as g,
  Wb as _,
  YS as v,
  ci as y,
  fx as b,
  tC as x,
  vS as S,
  yS as C,
} from "./main.js";
var w = e(t()),
  T = class e {
    m_eCurLang = v(f.LANGUAGE);
    m_rgHasData = u([], 32, !1);
    m_bHasLocalizationContext = !1;
    m_callback = new S();
    GetCallback() {
      return this.m_callback;
    }
    GetCurEditLanguage() {
      return this.m_eCurLang;
    }
    SetCurEditLanguage(e) {
      return (
        this.m_eCurLang != e &&
        ((this.m_eCurLang = e), this.GetCallback().Dispatch(e), !0)
      );
    }
    SetHasLanguage(e) {
      e.forEach((e, t) => {
        this.m_rgHasData[t] != e && (this.m_rgHasData[t] = e);
      });
    }
    BHasLanguageData(e) {
      return this.m_rgHasData[e];
    }
    GetHasLocalizationContext() {
      return this.m_bHasLocalizationContext;
    }
    SetHasLocalizationContext(e) {
      e != this.m_bHasLocalizationContext &&
        (this.m_bHasLocalizationContext = e);
    }
    static s_globalSingletonStore;
    static Get() {
      return ((e.s_globalSingletonStore ||= new e()), e.s_globalSingletonStore);
    }
    constructor() {
      n(this);
    }
  };
(b([o], T.prototype, `m_eCurLang`, void 0),
  b([o], T.prototype, `m_rgHasData`, void 0),
  b([o], T.prototype, `m_bHasLocalizationContext`, void 0),
  b([C], T.prototype, `GetCurEditLanguage`, null),
  b([C], T.prototype, `SetCurEditLanguage`, null),
  b([r.bound], T.prototype, `SetHasLanguage`, null),
  b([C], T.prototype, `BHasLanguageData`, null));
function E() {
  return s(() => T.Get().GetCurEditLanguage());
}
var D = a(),
  O = class extends w.Component {
    GenerateLanguageOptions() {
      let e = [],
        {
          fnFilterLanguage: t,
          fnLangHasData: n,
          fnLastUpdateRTime: r,
          fnIsLangSupported: i,
        } = this.props;
      this.props.bAllowUnsetOption &&
        e.push(
          (0, D.jsx)(
            `option`,
            { value: -1, children: d(`#language_selection_none`) },
            `langpicker_unset`,
          ),
        );
      let a = [],
        o = this.props.realms || [x.k_ESteamRealmGlobal];
      for (let e of m.GetLanguageListForRealms(o)) {
        if (t && !t(e)) continue;
        let n = g(e),
          r = d(`#Language_` + n),
          o = !!(i && i(e));
        a.push({ eLang: e, sLocName: r, bSupported: o });
      }
      a.sort((e, t) =>
        e.bSupported == t.bSupported
          ? e.sLocName.localeCompare(t.sLocName)
          : e.bSupported
            ? -1
            : 1,
      );
      let s = !1;
      for (let t of a) {
        t.bSupported != s &&
          (e.push(
            (0, D.jsx)(
              `option`,
              {
                className: l,
                disabled: !0,
                children: d(
                  t.bSupported
                    ? `#LanguageGroup_Supported`
                    : `#LanguageGroup_Unsupported`,
                ),
              },
              t.bSupported ? `SupportedGroup` : `UnsupportedGroup`,
            ),
          ),
          (s = t.bSupported));
        let i = n && n(t.eLang),
          a = r && r(t.eLang),
          o = t.sLocName;
        (a &&
          a !== 0 &&
          ((o += ` `),
          (o += d(
            `#Language_Last_Update`,
            _(a) + ` @ ` + h(a, { bForce24HourClock: !1 }),
          ))),
          e.push(
            (0, D.jsx)(
              `option`,
              {
                value: t.eLang,
                className: p({ [c]: i }, (t.bSupported, void 0)),
                children: o,
              },
              `langpicker` + t.eLang + (i ? `_hasdata` : ``),
            ),
          ));
      }
      return e;
    }
    OnLanguageChange(e) {
      let { fnOnLanguageChanged: t, selectedLang: n } = this.props,
        r = Number.parseInt(e.currentTarget.value);
      r != n && t && t(r);
    }
    render() {
      let { selectedLang: e, bDisabled: t, strTooltip: n } = this.props,
        r = this.GenerateLanguageOptions();
      return (0, D.jsx)(y, {
        toolTipContent: n,
        children: (0, D.jsx)(`select`, {
          value: e,
          onChange: this.OnLanguageChange,
          disabled: t,
          children: r,
        }),
      });
    }
  };
(b([C], O.prototype, `OnLanguageChange`, null), (O = b([i], O)));
export { T as n, E as r, O as t };
