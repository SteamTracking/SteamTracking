/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import {
  A as e,
  At as t,
  _t as n,
  cn as r,
  j as i,
  lt as a,
  vt as o,
} from "./chunk~de7f2df91c.js";
import { Ot as s } from "./chunk~25a6634263.js";
import { _n as c } from "./chunk~1fa4b8f2ff.js";
import { t as l } from "./chunk~c0bc1e08f9.js";
import { C as u, H as d, K as f, _ as p } from "./chunk~31ad425656.js";
import { C as m } from "./chunk~44f252525d.js";
import { E as h, y as g } from "./chunk~2f8c67b4de.js";
import { t as _ } from "./chunk~802e967112.js";
var v = r(t()),
  y = o(),
  b = class extends v.Component {
    GenerateLanguageOptions() {
      let e = [],
        {
          fnFilterLanguage: t,
          fnLangHasData: r,
          fnLastUpdateRTime: o,
          fnIsLangSupported: s,
        } = this.props;
      this.props.bAllowUnsetOption &&
        e.push(
          (0, y.jsx)(
            `option`,
            { value: -1, children: u(`#language_selection_none`) },
            `langpicker_unset`,
          ),
        );
      let c = [],
        l = this.props.realms || [n.k_ESteamRealmGlobal];
      for (let e of p.GetLanguageListForRealms(l)) {
        if (t && !t(e)) continue;
        let n = a(e),
          r = u(`#Language_` + n),
          i = !!(s && s(e));
        c.push({ eLang: e, sLocName: r, bSupported: i });
      }
      c.sort((e, t) =>
        e.bSupported == t.bSupported
          ? e.sLocName.localeCompare(t.sLocName)
          : e.bSupported
            ? -1
            : 1,
      );
      let m = !1;
      for (let t of c) {
        t.bSupported != m &&
          (e.push(
            (0, y.jsx)(
              `option`,
              {
                className: h,
                disabled: !0,
                children: u(
                  t.bSupported
                    ? `#LanguageGroup_Supported`
                    : `#LanguageGroup_Unsupported`,
                ),
              },
              t.bSupported ? `SupportedGroup` : `UnsupportedGroup`,
            ),
          ),
          (m = t.bSupported));
        let n = r && r(t.eLang),
          a = o && o(t.eLang),
          s = t.sLocName;
        (a &&
          a !== 0 &&
          ((s += ` `),
          (s += u(
            `#Language_Last_Update`,
            f(a) + ` @ ` + d(a, { bForce24HourClock: !1 }),
          ))),
          e.push(
            (0, y.jsx)(
              `option`,
              {
                value: t.eLang,
                className: i({ [g]: n }, (t.bSupported, void 0)),
                children: s,
              },
              `langpicker` + t.eLang + (n ? `_hasdata` : ``),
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
      return (0, y.jsx)(c, {
        toolTipContent: n,
        children: (0, y.jsx)(`select`, {
          value: e,
          onChange: this.OnLanguageChange,
          disabled: t,
          children: r,
        }),
      });
    }
  };
(e([s], b.prototype, `OnLanguageChange`, null), (b = e([m], b)));
function x(e) {
  let [t, n] = l(() => [
    _.Get().GetHasLocalizationContext(),
    _.Get().GetCurEditLanguage(),
  ]);
  return (0, y.jsx)(b, {
    selectedLang: n,
    fnLangHasData: _.Get().BHasLanguageData,
    fnOnLanguageChanged: _.Get().SetCurEditLanguage,
    bDisabled: !t,
    strTooltip: t ? void 0 : u(`#Localization_EditorNotInFocus`),
  });
}
function S(e) {
  let { fnLangHasData: t } = e;
  v.useEffect(
    () => (
      _.Get().SetHasLocalizationContext(!0),
      () => _.Get().SetHasLocalizationContext(!1)
    ),
    [],
  );
  let n = l(() => {
    let e = [];
    for (let n = 0; n < 32; ++n) e[n] = !!(t && t(n));
    return e;
  });
  return (
    v.useEffect(() => _.Get().SetHasLanguage(n), [n]),
    (0, y.jsx)(y.Fragment, {})
  );
}
export { b as n, x as r, S as t };
