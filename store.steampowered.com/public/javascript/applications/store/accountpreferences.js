/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/
const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./chunk~25b8cff72c.js",
      "./chunk~f025431ab0.js",
      "./chunk~01cfc309bf.js",
      "./chunk~6b8ddcaac8.js",
      "./chunk~68b7e78d68.js",
      "./chunk~f57d770d64.js",
      "./chunk~e867464c75.js",
      "./chunk~521597d5f9.js",
      "./main.js",
      "../../../css/applications/store/chunk~bcf59b1f6b.css",
      "./chunk~4eed35ad1f.js",
      "../../../css/applications/store/chunk~0c0e8c89c4.css",
      "./chunk~8c66e1c7a5.js",
      "./chunk~4c13037b22.js",
      "./chunk~8681f5c764.js",
      "./chunk~2f085f1384.js",
      "../../../css/applications/store/chunk~504d82f1b0.css",
      "./chunk~92931c6310.js",
      "./chunk~af36c62e9f.js",
      "./chunk~eefd71512b.js",
      "../../../css/applications/store/chunk~73d2876771.css",
      "./chunk~593a6b8ddc.js",
      "./chunk~2f8c67b4de.js",
      "../../../css/applications/store/chunk~bc10934db3.css",
      "./chunk~7b4b9eb713.js",
      "./chunk~b7c2818157.js",
      "./chunk~0278ae6236.js",
      "./chunk~90b9831ad2.js",
      "../../../css/applications/store/chunk~0e41f12ba5.css",
      "./chunk~f162f235ea.js",
      "../../../css/applications/store/chunk~7e3e341a02.css",
      "./chunk~466a63c735.js",
      "./chunk~c0171774da.js",
      "./chunk~d382bdf2cf.js",
      "./chunk~a35e3605eb.js",
      "./chunk~c55d6473b2.js",
      "./chunk~19394a4118.js",
      "./chunk~cc40f6af5e.js",
      "./chunk~a7c5e71e12.js",
      "./chunk~a6c148633d.js",
      "./chunk~73f829e6f9.js",
      "./chunk~aeb15068c6.js",
      "./chunk~dfd7856dfa.js",
      "../../../css/applications/store/chunk~186cbd6ad9.css",
      "./chunk~ec93a260ba.js",
      "./chunk~0ef7cd9db7.js",
      "./chunk~65da1d3223.js",
      "./chunk~f0141d9521.js",
      "../../../css/applications/store/chunk~64876e5ad6.css",
      "./chunk~1f9175251c.js",
      "./chunk~7e995db925.js",
      "./chunk~e3c69795ea.js",
      "../../../css/applications/store/chunk~b67e503730.css",
      "./chunk~f6ebb80c8b.js",
      "./chunk~0411c935a1.js",
      "../../../css/applications/store/chunk~9a4b036952.css",
      "./chunk~915930a63a.js",
      "../../../css/applications/store/chunk~14131c2b6b.css",
      "../../../css/applications/store/chunk~25b8cff72c.css",
    ]),
) => i.map((i) => d[i]);
/* Third-party software licenses can be found at licenses.txt */
import { o as e, t } from "./chunk~f025431ab0.js";
import {
  B as n,
  I as r,
  It as i,
  Ot as a,
  P as o,
  c as s,
  dt as c,
  et as l,
  kt as u,
  u as d,
} from "./chunk~01cfc309bf.js";
import { n as f } from "./chunk~5adf866415.js";
import { r as p, t as m } from "./chunk~2f085f1384.js";
import { t as h } from "./chunk~eefd71512b.js";
import { i as g } from "./chunk~0111fcd096.js";
import { n as _ } from "./chunk~d382bdf2cf.js";
import { n as v } from "./chunk~a7c5e71e12.js";
import {
  $y as y,
  C as b,
  Ct as x,
  Dr as S,
  Dy as ee,
  Fn as C,
  Gc as w,
  Jy as te,
  Ky as ne,
  Ln as re,
  Mi as ie,
  Nb as T,
  Ni as ae,
  Nr as oe,
  Ob as se,
  Rb as ce,
  Rc as E,
  Si as le,
  Sl as ue,
  Sr as de,
  Sx as D,
  Un as O,
  Vb as fe,
  Wn as k,
  Yu as A,
  Zb as j,
  Zr as pe,
  _o as me,
  _r as he,
  bl as M,
  br as ge,
  cb as N,
  fi as _e,
  fr as ve,
  fx as P,
  hi as F,
  hr as ye,
  ib as be,
  ii as I,
  ji as L,
  jl as xe,
  lb as R,
  ls as Se,
  pb as z,
  pi as B,
  pr as V,
  px as H,
  ri as Ce,
  ul as we,
  ur as Te,
  vr as Ee,
  wb as De,
  wr as Oe,
  xb as ke,
  xi as Ae,
  zS as je,
} from "./main.js";
import "./chunk~7cbe6011f7.js";
import { i as Me } from "./chunk~65da1d3223.js";
import { r as Ne, t as Pe } from "./chunk~9eea33c2a2.js";
var U = e(i()),
  Fe = e(l()),
  Ie = class {
    m_Preferences = void 0;
    constructor(e) {
      (a(this),
        (this.m_Preferences = e),
        (!this.m_Preferences.content_customization ||
          Array.isArray(this.m_Preferences.content_customization)) &&
          (this.m_Preferences.content_customization = {}),
        (!this.m_Preferences.third_party_analytics ||
          Array.isArray(this.m_Preferences.third_party_analytics)) &&
          (this.m_Preferences.third_party_analytics = {}),
        (!this.m_Preferences.third_party_content ||
          Array.isArray(this.m_Preferences.third_party_content)) &&
          (this.m_Preferences.third_party_content = {}),
        (!this.m_Preferences.valve_analytics ||
          Array.isArray(this.m_Preferences.valve_analytics)) &&
          (this.m_Preferences.valve_analytics = {}),
        (this.m_Preferences.utm_enabled === void 0 ||
          this.m_Preferences.utm_enabled === null) &&
          (this.m_Preferences.utm_enabled = !0),
        (this.m_Preferences.preference_state == 0 ||
          this.m_Preferences.preference_state == 1) &&
          ((this.m_Preferences.valve_analytics.product_impressions_tracking =
            !0),
          (this.m_Preferences.content_customization.recentapps = !0),
          (this.m_Preferences.third_party_analytics.google_analytics = !0),
          (this.m_Preferences.third_party_content.sketchfab = !0),
          (this.m_Preferences.third_party_content.twitter = !0),
          (this.m_Preferences.third_party_content.vimeo = !0),
          (this.m_Preferences.third_party_content.youtube = !0)),
        this.m_Preferences.version == 0 && (this.m_Preferences.version = 1));
    }
    GetVersion() {
      return this.m_Preferences.version;
    }
    GetPreferenceState() {
      return this.m_Preferences.preference_state;
    }
    BIsAllowAll() {
      return (
        this.m_Preferences.preference_state == 1 ||
        this.m_Preferences.preference_state == 0
      );
    }
    BIsRejectAll() {
      return this.m_Preferences.preference_state == 2;
    }
    SetPreferenceState(e) {
      if (this.m_Preferences.preference_state != e) {
        if (((this.m_Preferences.preference_state = e), e == 1 || e == 2)) {
          let t = e == 1;
          ((this.m_Preferences.content_customization.recentapps = t),
            (this.m_Preferences.third_party_analytics.google_analytics = t),
            (this.m_Preferences.third_party_content.sketchfab = t),
            (this.m_Preferences.third_party_content.twitter = t),
            (this.m_Preferences.third_party_content.vimeo = t),
            (this.m_Preferences.third_party_content.youtube = t),
            (this.m_Preferences.valve_analytics.product_impressions_tracking =
              t));
        }
        this.PostCookieSettings();
      }
    }
    GetRecentApps() {
      return this.m_Preferences.content_customization.recentapps;
    }
    ToggleRecentApps() {
      ((this.m_Preferences.content_customization.recentapps =
        !this.m_Preferences.content_customization.recentapps),
        this.ProcessToggle());
    }
    GetImpressions() {
      return this.m_Preferences.valve_analytics.product_impressions_tracking;
    }
    ToggleImpressions() {
      ((this.m_Preferences.valve_analytics.product_impressions_tracking =
        !this.m_Preferences.valve_analytics.product_impressions_tracking),
        this.ProcessToggle());
    }
    GetSketchfab() {
      return this.m_Preferences.third_party_content.sketchfab;
    }
    ToggleSketchfab() {
      ((this.m_Preferences.third_party_content.sketchfab =
        !this.m_Preferences.third_party_content.sketchfab),
        this.ProcessToggle());
    }
    GetVimeo() {
      return this.m_Preferences.third_party_content.vimeo;
    }
    ToggleVimeo() {
      ((this.m_Preferences.third_party_content.vimeo =
        !this.m_Preferences.third_party_content.vimeo),
        this.ProcessToggle());
    }
    GetYouTube() {
      return this.m_Preferences.third_party_content.youtube;
    }
    ToggleYouTube() {
      ((this.m_Preferences.third_party_content.youtube =
        !this.m_Preferences.third_party_content.youtube),
        this.ProcessToggle());
    }
    GetUTMEnabled() {
      return this.m_Preferences.utm_enabled;
    }
    ToggleUTMEnabled() {
      ((this.m_Preferences.utm_enabled = !this.m_Preferences.utm_enabled),
        this.PostCookieSettings());
    }
    ProcessToggle() {
      ((this.m_Preferences.preference_state = 3), this.PostCookieSettings());
    }
    async PostCookieSettings() {
      let e = D.STORE_BASE_URL + `account/ajaxsetcookiepreferences`,
        t = new FormData();
      (t.set(`sessionid`, P()),
        t.append(`cookiepreferences`, JSON.stringify(this.m_Preferences)));
      try {
        let n = await Fe.default.post(e, t, { withCredentials: !0 });
        if (n.status != 200 || n?.data?.success != 1)
          window.ShowAlertDialog(
            N(`#CookiePref_Error`),
            N(`#CookiePref_ErrorNotSaved`),
          );
        else if (n?.data?.success == 1) {
          let { transfer_urls: e, transfer_params: t } = n.data;
          e && t && this.TransferCookiePreferencesToSites(e, t);
        }
      } catch {
        window.ShowAlertDialog(
          N(`#CookiePref_Error`),
          N(`#CookiePref_ErrorNotSaved`),
        );
      }
    }
    TransferCookiePreferencesToSites(e, t) {
      let n = new FormData();
      n.set(`transfer_params`, t);
      for (let t of e) Fe.default.post(t, n);
    }
  };
j([u], Ie.prototype, `m_Preferences`, void 0);
var Le = `VK34WouHuaw-`,
  Re = `_5poRwjVM2xA-`,
  ze = `f5Yon4sBMms-`,
  Be = `dAbDU2dWSc8-`,
  W = `FhWHeCBXNTE-`,
  G = `_1jidsj59ecM-`,
  K = `nsVR689da2w-`,
  q = `KRR6D4MqfmI-`,
  J = `ianSd3EEgC4-`,
  Y = `GNihUgwOi5E-`,
  Ve = `-vGnfVpkS8E-`,
  He = `xexqER2-FTo-`,
  Ue = `YBWuxM9Y7u8-`,
  We = `_4ZnBPObA-Zo-`,
  Ge = `i9VafgXk4E0-`,
  Ke = `wH9bvzYo4Oo-`,
  qe = `TLijdnKtJ-U-`,
  Je = class {
    m_Preferences = void 0;
    constructor(e) {
      (a(this), (this.m_Preferences = e));
    }
    SetDeckFeedback(e) {
      ((this.m_Preferences.provide_deck_feedback = e),
        this.PostStorePreferences());
    }
    SetGameFrameRateReporting(e) {
      ((this.m_Preferences.game_frame_rate_reporting = e),
        this.PostStorePreferences());
    }
    GetProvideDeckFeedbackEnabled() {
      return this.m_Preferences.provide_deck_feedback == 1;
    }
    GetGameFrameRateReportingEnabled() {
      return this.m_Preferences.game_frame_rate_reporting == 2;
    }
    ToggleProvideDeckFeeback() {
      ((this.m_Preferences.provide_deck_feedback =
        this.m_Preferences.provide_deck_feedback == 1 ? 2 : 1),
        this.PostStorePreferences());
    }
    ToggleGameFrameRateReporting() {
      ((this.m_Preferences.game_frame_rate_reporting =
        this.m_Preferences.game_frame_rate_reporting == 2 ? 1 : 2),
        this.PostStorePreferences());
    }
    async PostStorePreferences() {
      let e = D.STORE_BASE_URL + `account/savepreferences`,
        t = new FormData();
      (t.set(`sessionid`, P()),
        t.set(
          `provide_deck_feedback`,
          this.m_Preferences.provide_deck_feedback.toString(),
        ),
        t.set(
          `game_frame_rate_reporting`,
          this.m_Preferences.game_frame_rate_reporting.toString(),
        ));
      try {
        let n = await Fe.default.post(e, t, { withCredentials: !0 });
        n.status != 200 || n?.data?.success != 1
          ? window.ShowAlertDialog(
              N(`#DataCollectionPref_Error`),
              N(`#DataCollectionPref_ErrorNotSaved`),
            )
          : n?.data?.success;
      } catch {
        window.ShowAlertDialog(
          N(`#DataCollectionPref_Error`),
          N(`#DataCollectionPref_ErrorNotSaved`),
        );
      }
    }
  };
j([u], Je.prototype, `m_Preferences`, void 0);
var Ye = class e {
  m_rgSavedHardware = [];
  static s_AccountSavedHardwareStore;
  constructor() {
    a(this);
  }
  static Get() {
    return (
      e.s_AccountSavedHardwareStore ||
        ((e.s_AccountSavedHardwareStore = new e()),
        e.s_AccountSavedHardwareStore.Init()),
      e.s_AccountSavedHardwareStore
    );
  }
  Init() {
    this.m_rgSavedHardware = H(`saved_hardware`, `application_config`);
  }
  GetSavedHardware() {
    return this.m_rgSavedHardware;
  }
  async PostRequest(e, t) {
    try {
      let n = await Fe.default.post(e, t, { withCredentials: !0 });
      return n.status != 200 || n?.data?.success != 1
        ? (window.ShowAlertDialog(
            N(`#SavedHardware_Error_Title`),
            N(`#SavedHardware_Error_Desc`),
          ),
          !1)
        : !0;
    } catch {
      return (
        window.ShowAlertDialog(
          N(`#SavedHardware_Error_Title`),
          N(`#SavedHardware_Error_Desc`),
        ),
        !1
      );
    }
  }
  async RenameHardware(e, t) {
    let n = D.STORE_BASE_URL + `account/ajaxhardwarerename`,
      r = new FormData();
    if (
      (r.set(`sessionid`, P()),
      r.set(`savedHardwareID`, e),
      r.set(`strFriendlyName`, t),
      await this.PostRequest(n, r))
    )
      for (let n = 0; n < this.m_rgSavedHardware.length; ++n)
        this.m_rgSavedHardware[n].hardware_id == e &&
          (this.m_rgSavedHardware[n].friendly_name = t);
  }
  async DeleteHardware(e) {
    let t = D.STORE_BASE_URL + `account/ajaxhardwaredelete`,
      n = new FormData();
    if (
      (n.set(`sessionid`, P()),
      n.set(`savedHardwareID`, e),
      await this.PostRequest(t, n))
    ) {
      for (let t = 0; t < this.m_rgSavedHardware.length; ++t)
        if (this.m_rgSavedHardware[t].hardware_id == e) {
          this.m_rgSavedHardware.splice(t, 1);
          return;
        }
    }
  }
};
j([u], Ye.prototype, `m_rgSavedHardware`, void 0);
function Xe() {
  return Ye.Get().GetSavedHardware();
}
var X = c();
function Ze(e) {
  let { hw: t, closeModal: n } = e,
    r = U.useCallback(() => {
      (Ye.Get().DeleteHardware(t.hardware_id), n());
    }, [n, t.hardware_id]);
  return (0, X.jsx)(re, {
    bDisableBackgroundDismiss: !0,
    strTitle: N(`#SavedHardware_Delete_Confirm_Title`),
    onCancel: n,
    onOK: r,
    strOKButtonText: N(`#SavedHardware_Delete`),
    children: N(`#SavedHardware_Delete_Confirm_Desc`, t.friendly_name),
  });
}
function Qe(e) {
  let { hw: t, closeModal: n } = e,
    [r, i] = U.useState(t.friendly_name),
    a = U.useCallback(() => {
      (Ye.Get().RenameHardware(t.hardware_id, r.trim()), n());
    }, [r, n, t.hardware_id]);
  return (0, X.jsx)(re, {
    bDisableBackgroundDismiss: !0,
    strTitle: N(`#SavedHardware_Rename_Confirm_Title`),
    onCancel: n,
    onOK: a,
    bOKDisabled: r.trim().length == 0,
    strOKButtonText: N(`#SavedHardware_Rename`),
    children: (0, X.jsx)(C, {
      label: N(`#SavedHardware_Rename_Confirm_Label`),
      value: r,
      onChange: (e) => {
        i(e.target.value);
      },
      maxLength: 100,
    }),
  });
}
var $e = d((e) => {
    let { hw: t } = e,
      n;
    switch (t.system_info.gaming_device_type) {
      case 544:
        n = N(`#HardwareVariant_SteamDeck`);
        break;
      case 545:
        n = N(`#HardwareVariant_LegionGoS`);
        break;
      case 546:
        n = N(`#HardwareVariant_SteamMachine`);
    }
    return (0, X.jsxs)(`div`, {
      className: He,
      children: [
        (0, X.jsxs)(`div`, {
          children: [
            (0, X.jsxs)(`div`, {
              className: Ue,
              children: [t.friendly_name, ` `],
            }),
            (0, X.jsxs)(`div`, {
              className: We,
              children: [
                n && (0, X.jsx)(`div`, { children: n }),
                (0, X.jsx)(`div`, { children: t.system_info.os }),
                (0, X.jsxs)(`div`, {
                  children: [
                    t.system_info.cpu_name,
                    ` - `,
                    x(parseInt(t.system_info.system_ram) * 1024 * 1024, 0),
                  ],
                }),
                (0, X.jsxs)(`div`, {
                  children: [
                    t.system_info.adapter_description,
                    ` - `,
                    x(t.system_info.vram_size * 1024 * 1024, 0),
                  ],
                }),
              ],
            }),
            (0, X.jsx)(`div`, {
              className: void 0,
              children: N(`#SavedHardware_Timestamp`, se(t.timestamp_created)),
            }),
          ],
        }),
        (0, X.jsxs)(`div`, {
          className: Ge,
          children: [
            (0, X.jsx)(V, {
              className: qe,
              onClick: (e) => O((0, X.jsx)(Qe, { hw: t }), A(e)),
              children: N(`#SavedHardware_Rename`),
            }),
            (0, X.jsx)(V, {
              className: Ke,
              onClick: (e) => O((0, X.jsx)(Ze, { hw: t }), A(e)),
              children: N(`#SavedHardware_Delete`),
            }),
          ],
        }),
      ],
    });
  }),
  et = d(() => {
    let e = Xe(),
      t = typeof SteamClient < `u`,
      n = U.useCallback(() => {
        window.location.reload();
      }, []),
      r = U.useCallback(() => {
        (window.SteamClient.BrowserView.RegisterForMessageFromParent(n),
          SteamClient.BrowserView.PostMessageToParent(
            `ShowSavedHardwareDialog`,
            ``,
          ));
      }, [n]);
    return (0, X.jsxs)(`div`, {
      className: W,
      children: [
        (0, X.jsxs)(`div`, {
          className: G,
          children: [
            (0, X.jsx)(`h2`, { children: N(`#SavedHardware_Title`) }),
            (0, X.jsx)(`p`, {
              className: K,
              children: N(`#SavedHardware_Desc`),
            }),
          ],
        }),
        (0, X.jsx)(`div`, {
          className: Ve,
          children: e.map((e) => (0, X.jsx)($e, { hw: e }, e.hardware_id)),
        }),
        (0, X.jsx)(`div`, {
          className: Ge,
          children:
            t &&
            (0, X.jsxs)(V, {
              className: `_6xNO-D5DinA-`,
              onClick: r,
              children: [N(`#SavedHardware_AddNew`), ` `],
            }),
        }),
      ],
    });
  }),
  tt = null,
  nt = null;
function rt() {
  return (
    (tt ||= new Ie(H(`cookiepreferences`, `application_config`))),
    (nt ||= new Je(H(`storedatapreferences`, `application_config`))),
    [tt, nt]
  );
}
var it = s(() => {
    let [e, t] = rt(),
      n = (0, U.useCallback)(() => {
        e.SetPreferenceState(1);
      }, [e]),
      r = (0, U.useCallback)(() => {
        e.SetPreferenceState(2);
      }, [e]),
      i = ee();
    return (0, X.jsxs)(`div`, {
      children: [
        (0, X.jsx)(`div`, {
          className: E(ze, `account_header_line noicon`),
          children: (0, X.jsx)(`div`, {
            children: N(`#CookiePref_OptionalCookies_Title`),
          }),
        }),
        (0, X.jsxs)(`div`, {
          className: `account_settings_container`,
          children: [
            (0, X.jsxs)(w, {
              "flow-children": `row`,
              className: Be,
              children: [
                (0, X.jsx)(ue, {
                  className: E(Le, e.BIsRejectAll() ? Re : ``),
                  onClick: r,
                  children: N(`#CookiePref_RejectAll`),
                }),
                (0, X.jsx)(ue, {
                  className: E(Le, e.BIsAllowAll() ? Re : ``),
                  onClick: n,
                  children: N(`#CookiePref_AcceptAll`),
                }),
              ],
            }),
            (0, X.jsx)(at, { settings: e }),
            (0, X.jsx)(ot, { settings: e }),
            (0, X.jsx)(st, { settings: e }),
          ],
        }),
        (0, X.jsx)(`div`, {
          className: E(ze, `account_header_line noicon`),
          children: (0, X.jsx)(`div`, {
            children: N(`#CookiePref_TechnicallyNeccesary_Title`),
          }),
        }),
        (0, X.jsxs)(`div`, {
          className: `account_settings_container`,
          children: [
            (0, X.jsx)(`p`, {
              children: N(`#CookiePref_TechnicallyNeccesary_Desc`),
            }),
            (0, X.jsxs)(`div`, {
              className: W,
              children: [
                (0, X.jsxs)(`div`, {
                  className: q,
                  children: [
                    (0, X.jsx)(`span`, {
                      className: J,
                      children: N(`#CookiePref_SessionID_Title`),
                    }),
                    (0, X.jsx)(`span`, {
                      className: Y,
                      children: N(`#CookiePref_SessionID_Desc`),
                    }),
                  ],
                }),
                (0, X.jsxs)(`div`, {
                  className: q,
                  children: [
                    (0, X.jsx)(`span`, {
                      className: J,
                      children: N(`#CookiePref_ShoppingCart_Title`),
                    }),
                    (0, X.jsx)(`span`, {
                      className: Y,
                      children: N(`#CookiePref_ShoppingCart_Desc`),
                    }),
                  ],
                }),
                (0, X.jsxs)(`div`, {
                  className: q,
                  children: [
                    (0, X.jsx)(`span`, {
                      className: J,
                      children: N(`#CookiePref_SteamCountry_Title`),
                    }),
                    (0, X.jsx)(`span`, {
                      className: Y,
                      children: N(`#CookiePref_SteamCountry_Desc`),
                    }),
                  ],
                }),
                (0, X.jsxs)(`div`, {
                  className: q,
                  children: [
                    (0, X.jsx)(`span`, {
                      className: J,
                      children: N(`#CookiePref_Timezone_Title`),
                    }),
                    (0, X.jsx)(`span`, {
                      className: Y,
                      children: N(`#CookiePref_Timezone_Desc`),
                    }),
                  ],
                }),
                (0, X.jsxs)(`div`, {
                  className: q,
                  children: [
                    (0, X.jsx)(`span`, {
                      className: J,
                      children: N(`#CookiePref_BirthTime_Title`),
                    }),
                    (0, X.jsx)(`span`, {
                      className: Y,
                      children: N(`#CookiePref_BirthTime_Desc`),
                    }),
                  ],
                }),
                (0, X.jsxs)(`div`, {
                  className: q,
                  children: [
                    (0, X.jsx)(`span`, {
                      className: J,
                      children: N(`#CookiePref_Login_Title`),
                    }),
                    (0, X.jsx)(`span`, {
                      className: Y,
                      children: N(`#CookiePref_Login_Desc`),
                    }),
                  ],
                }),
                (0, X.jsxs)(`div`, {
                  className: q,
                  children: [
                    (0, X.jsx)(`span`, {
                      className: J,
                      children: N(`#CookiePref_Language_Title`),
                    }),
                    (0, X.jsx)(`span`, {
                      className: Y,
                      children: N(`#CookiePref_Language_Desc`),
                    }),
                  ],
                }),
                (0, X.jsxs)(`div`, {
                  className: q,
                  children: [
                    (0, X.jsx)(`span`, {
                      className: J,
                      children: N(`#CookiePref_CookieSettings_Title`),
                    }),
                    (0, X.jsx)(`span`, {
                      className: Y,
                      children: N(`#CookiePref_CookieSettings_Desc`),
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
        (0, X.jsx)(`div`, {
          className: E(ze, `account_header_line noicon`),
          children: (0, X.jsx)(`div`, {
            children: N(`#PrivacySettings_Marketing_Header`),
          }),
        }),
        (0, X.jsx)(`div`, {
          className: `account_settings_container`,
          children: (0, X.jsx)(ct, { settings: e }),
        }),
        !!i &&
          (0, X.jsxs)(X.Fragment, {
            children: [
              (0, X.jsx)(`div`, {
                className: E(`_64aHmRjJ5Ns-`, `account_header_line noicon`),
                children: (0, X.jsx)(`div`, {
                  children: N(`#DataPreferences_Header`),
                }),
              }),
              (0, X.jsx)(`div`, {
                className: `account_settings_container`,
                children: (0, X.jsx)(lt, { settings: t }),
              }),
            ],
          }),
        null,
      ],
    });
  }),
  at = s((e) => {
    let { settings: t } = e,
      n = (0, U.useCallback)(() => {
        t.ToggleRecentApps();
      }, [t]);
    return (0, X.jsx)(`div`, {
      className: W,
      children: (0, X.jsxs)(`div`, {
        className: G,
        children: [
          (0, X.jsx)(`h2`, { children: N(`#CookiePref_Content_Title`) }),
          (0, X.jsx)(`p`, {
            className: K,
            children: N(`#CookiePref_Content_Desc`),
          }),
          (0, X.jsx)(S, {
            onChange: n,
            label: N(`#CookiePref_Content_ToggleTitle`),
            checked: t.GetRecentApps(),
            description: N(`#CookiePref_Content_ToggleDesc`),
          }),
        ],
      }),
    });
  }),
  ot = s((e) => {
    let { settings: t } = e,
      n = (0, U.useCallback)(() => {
        t.ToggleImpressions();
      }, [t]);
    return (0, X.jsx)(`div`, {
      className: W,
      children: (0, X.jsxs)(`div`, {
        className: G,
        children: [
          (0, X.jsx)(`h2`, { children: N(`#CookiePref_ValveAnalytics_Title`) }),
          (0, X.jsx)(`p`, {
            className: K,
            children: N(`#CookiePref_ValveAnalytics_Desc`),
          }),
          (0, X.jsx)(S, {
            onChange: n,
            label: N(`#CookiePref_ValveAnalytics_ToggleTitle`),
            checked: t.GetImpressions(),
            description: N(`#CookiePref_ValveAnalytics_ToggleDesc`),
          }),
        ],
      }),
    });
  }),
  st = s((e) => {
    let { settings: t } = e,
      n = (0, U.useCallback)(() => {
        t.ToggleYouTube();
      }, [t]),
      r = (0, U.useCallback)(() => {
        t.ToggleVimeo();
      }, [t]),
      i = (0, U.useCallback)(() => {
        t.ToggleSketchfab();
      }, [t]);
    return (0, X.jsx)(`div`, {
      className: W,
      children: (0, X.jsxs)(`div`, {
        className: G,
        children: [
          (0, X.jsx)(`h2`, { children: N(`#CookiePref_ThirdParty_Title`) }),
          (0, X.jsx)(`p`, {
            className: K,
            children: N(`#CookiePref_ThirdParty_Desc`),
          }),
          (0, X.jsx)(S, {
            onChange: n,
            label: N(`#CookiePref_YouTube_Title`),
            checked: t.GetYouTube(),
            description: z(
              `#CookiePref_YouTube_Desc`,
              (0, X.jsx)(`a`, {
                href: `https://policies.google.com/privacy`,
                target: `_blank`,
                children: N(`#CookiePref_YouTube_TogglePolicyName`),
              }),
            ),
          }),
          (0, X.jsx)(S, {
            onChange: r,
            label: N(`#CookiePref_Vimeo_Title`),
            checked: t.GetVimeo(),
            description: z(
              `#CookiePref_Vimeo_Desc`,
              (0, X.jsx)(`a`, {
                href: `https://vimeo.com/privacy`,
                target: `_blank`,
                children: N(`#CookiePref_Vimeo_TogglePolicyName`),
              }),
            ),
          }),
          (0, X.jsx)(S, {
            onChange: i,
            label: N(`#CookiePref_Sketchfab_Title`),
            checked: t.GetSketchfab(),
            description: z(
              `#CookiePref_Sketchfab_Desc`,
              (0, X.jsx)(`a`, {
                href: `https://sketchfab.com/privacy`,
                target: `_blank`,
                children: N(`#CookiePref_Sketchfab_TogglePolicyName`),
              }),
            ),
          }),
        ],
      }),
    });
  }),
  ct = s((e) => {
    let { settings: t } = e,
      n = (0, U.useCallback)(() => {
        t.ToggleUTMEnabled();
      }, [t]);
    return (0, X.jsx)(`div`, {
      className: W,
      children: (0, X.jsxs)(`div`, {
        className: G,
        children: [
          (0, X.jsx)(`h2`, { children: N(`#PrivacySettings_Marketing_Title`) }),
          (0, X.jsx)(`p`, {
            className: K,
            children: N(`#PrivacySettings_Marketing_Desc`),
          }),
          (0, X.jsx)(S, {
            onChange: n,
            label: N(`#PrivacySettings_UTM_ToggleLabel`),
            checked: t.GetUTMEnabled(),
            description: N(`#PrivacySettings_UTM_ToggleDesc`),
          }),
        ],
      }),
    });
  }),
  lt = s((e) => {
    let { settings: t } = e,
      n = (0, U.useCallback)(() => {
        t.ToggleProvideDeckFeeback();
      }, [t]),
      r = (0, U.useCallback)(() => {
        t.ToggleGameFrameRateReporting();
      }, [t]);
    return (0, X.jsxs)(X.Fragment, {
      children: [
        (0, X.jsx)(`div`, {
          className: W,
          children: (0, X.jsxs)(`div`, {
            className: G,
            children: [
              (0, X.jsx)(`h2`, {
                children: N(`#DataPreferences_Provide_SteamOS_Feedback_Title`),
              }),
              (0, X.jsx)(`p`, {
                className: K,
                children: N(`#DataPreferences_Provide_SteamOS_Feedback_Desc`),
              }),
              (0, X.jsx)(S, {
                onChange: n,
                checked: t.GetProvideDeckFeedbackEnabled(),
                description: N(
                  `#DataPreferences_Provide_SteamOS_Feedback_Label`,
                ),
              }),
            ],
          }),
        }),
        (0, X.jsx)(`div`, {
          className: W,
          children: (0, X.jsxs)(`div`, {
            className: G,
            children: [
              (0, X.jsx)(`h2`, {
                id: `FrameRateReporting`,
                children: N(`#DataPreferences_FrameRateReporting_Title`),
              }),
              (0, X.jsx)(`p`, {
                className: K,
                children: N(`#DataPreferences_FrameRateReporting_Description`),
              }),
              (0, X.jsx)(S, {
                onChange: r,
                checked: t.GetGameFrameRateReportingEnabled(),
                description: N(`#DataPreferences_FrameRateReporting_Label`),
              }),
            ],
          }),
        }),
        (0, X.jsx)(et, {}),
      ],
    });
  }),
  ut = `sML4yrXupis-`,
  dt = `PN-BLDRmOi8-`,
  ft = `dbVek-y66VM-`,
  pt = `G9YiArwIWMc-`,
  mt = `RLZi3mFotC8-`,
  ht = `pF1Nwx-LELQ-`,
  gt = `oWGsep6hjnY-`,
  _t = `F5865fLuKas-`,
  vt = `FrKp3u6aEXY-`,
  yt = `Ygu4WfbzVL8-`,
  bt = `qpPlg5ibwQY-`,
  xt = `jR5Et-4d2rw-`,
  St = 1422450;
function Ct(e) {
  let { bShowPlaytestOverview: t } = e,
    n = Pe(),
    r = [];
  return (
    n.isSuccess &&
      (r = n.data
        .filter((e) => e.status === 1 || e.status === 3)
        .map((e) => {
          switch (e.status) {
            case 3:
              return (0, X.jsx)(wt, { invite: e }, e.invite_id);
            default:
              return (0, X.jsx)(Tt, { invite: e }, e.invite_id);
          }
        })),
    (0, X.jsxs)(`div`, {
      children: [
        (0, X.jsx)(`div`, {
          className: `account_header_line noicon`,
          children: N(`#PlaytestInvites_Title`),
        }),
        (0, X.jsx)(`div`, {
          className: E(ut, `account_settings_container`),
          children:
            n.isLoading || r.length > 0 ? r : N(`#PlaytestInvites_NoInvites`),
        }),
        t &&
          (0, X.jsxs)(`div`, {
            className: `account_settings_container`,
            children: [
              (0, X.jsx)(`h2`, { children: N(`#PlaytestInvites_Desc_Title`) }),
              (0, X.jsx)(`p`, {
                className: `SnnYqQRRwLQ-`,
                children: N(`#PlaytestInvites_Desc1`),
              }),
              (0, X.jsx)(`p`, {
                className: `SnnYqQRRwLQ-`,
                children: N(`#PlaytestInvites_Desc2`),
              }),
            ],
          }),
      ],
    })
  );
}
function wt(e) {
  let { invite: t } = e,
    n = t.appid,
    r = At(t.appid)?.GetName() ?? t.app_name,
    i = U.useCallback(
      (e) => {
        oe(A(e), `steam://open/games/details/${n}`);
      },
      [n],
    );
  return (0, X.jsxs)(`div`, {
    className: dt,
    children: [
      (0, X.jsx)(`div`, {
        className: ft,
        children: (0, X.jsx)(`span`, {
          children: N(`#PlaytestInvites_Welcome`, r),
        }),
      }),
      !D.IN_MOBILE_WEBVIEW &&
        (0, X.jsx)(`div`, {
          className: `pF1Nwx-LELQ-`,
          children: (0, X.jsx)(w, {
            className: `oWGsep6hjnY-`,
            children: (0, X.jsx)(de, {
              className: `Bq8C8lENGmc-`,
              noFocusRing: !1,
              onClick: i,
              children: N(`#PlaytestInvites_ViewLibrary`),
            }),
          }),
        }),
    ],
  });
}
function Tt(e) {
  let { invite: t } = e,
    n = g(),
    r = At(t.appid),
    i = r?.GetName() ?? t.app_name,
    a = Ne(t.invite_id),
    o = U.useCallback(
      (e) => {
        a.mutate({ bAccept: e });
      },
      [a],
    ),
    s = new y(t.steamid_inviter);
  return (0, X.jsx)(we, {
    children: (0, X.jsxs)(w, {
      className: dt,
      navEntryPreferPosition: xe.MAINTAIN_X,
      children: [
        (0, X.jsxs)(`div`, {
          className: ft,
          children: [
            (0, X.jsx)(Dt, { steamIDInviter: s }),
            (0, X.jsx)(Et, { appStoreItem: r, strAppName: i, nAppID: t.appid }),
            (0, X.jsx)(`div`, {
              className: mt,
              children: T(t.time_created ?? n),
            }),
          ],
        }),
        (0, X.jsx)(`div`, {
          className: ht,
          children: a.isPending
            ? (0, X.jsx)(h, {
                size: `medium`,
                position: `center`,
                msDelayAppear: 250,
              })
            : (0, X.jsxs)(`div`, {
                className: gt,
                children: [
                  (0, X.jsx)(de, {
                    noFocusRing: !1,
                    onClick: () => o(!0),
                    children: N(`#PlaytestInvites_Accept`),
                  }),
                  (0, X.jsx)(V, {
                    noFocusRing: !1,
                    onClick: () => o(!1),
                    children: N(`#PlaytestInvites_Reject`),
                  }),
                ],
              }),
        }),
      ],
    }),
  });
}
function Et(e) {
  let { appStoreItem: t, strAppName: n, nAppID: r } = e,
    i = t?.GetDeveloperNames()?.length ? t.GetDeveloperNames()[0] : null,
    a = t?.GetStorePageURL(),
    o = (0, X.jsx)(`img`, {
      className: bt,
      src: t?.GetAssets().GetSmallCapsuleURL() ?? p,
    });
  return (
    r == St && (i = `Valve`),
    (0, X.jsxs)(`div`, {
      className: _t,
      children: [
        a ? (0, X.jsxs)(M, { href: a, children: [` `, o, ` `] }) : o,
        (0, X.jsxs)(`div`, {
          className: yt,
          children: [
            (0, X.jsx)(`div`, { className: vt, children: n }),
            i &&
              (0, X.jsx)(`div`, {
                className: `_5NumTItJbZc-`,
                children: N(`#PlaytestInvites_AppDeveloper`, i),
              }),
          ],
        }),
      ],
    })
  );
}
function Dt(e) {
  let { steamIDInviter: t } = e;
  return t.BIsValid()
    ? (0, X.jsx)(Ot, { steamIDInviter: t })
    : (0, X.jsx)(kt, {});
}
function Ot(e) {
  let { steamIDInviter: t } = e,
    n = _(t.ConvertTo64BitString()),
    r = n?.data;
  return n.isSuccess
    ? (0, X.jsxs)(`div`, {
        className: E(xt, pt),
        children: [
          (0, X.jsx)(Me, {
            persona: r,
            size: `Small`,
            statusPosition: `right`,
          }),
          (0, X.jsx)(`div`, {
            children: z(
              `#PlaytestInvites_InviteDescription_FromUser2`,
              (0, X.jsx)(M, {
                href: r.GetCommunityProfileURL(),
                children: r?.m_strPlayerName,
              }),
            ),
          }),
        ],
      })
    : (0, X.jsx)(kt, {});
}
function kt(e) {
  return (0, X.jsx)(`div`, {
    className: pt,
    children: N(`#PlaytestInvites_InviteDescription_FromApp2`),
  });
}
function At(e) {
  let [t, n] = v(e, { include_basic_info: !0, include_assets: !0 });
  return t && n == 3 ? t : null;
}
var jt = `bCxa8Ii97Bk-`;
function Mt(e) {
  return (0, X.jsxs)(`div`, {
    children: [
      (0, X.jsx)(Ct, { bShowPlaytestOverview: !1 }),
      (0, X.jsx)(`div`, {
        className: `account_header_line noicon`,
        children: N(`#PlaytestStatus_Title`),
      }),
      (0, X.jsx)(`div`, {
        className: E(jt, `account_settings_container`),
        children: N(`#PlaytestStatus_None`),
      }),
      (0, X.jsxs)(`div`, {
        className: `account_settings_container`,
        children: [
          (0, X.jsx)(`h2`, { children: N(`#PlaytestInvites_Desc_Title`) }),
          (0, X.jsx)(`p`, {
            className: void 0,
            children: N(`#PlaytestInvites_Desc1`),
          }),
          (0, X.jsx)(`p`, {
            className: void 0,
            children: N(`#PlaytestInvites_Desc2`),
          }),
        ],
      }),
    ],
  });
}
var Z = class e {
  m_rgActiveDevices = [];
  m_rgRevokedDevices = [];
  m_strAccountName;
  m_strPhoneHint;
  m_strEmail;
  m_msgTwoFactorStatus;
  m_strLatestAndroidAppVersion;
  static s_AuthorizedDevicesStore;
  constructor() {
    a(this);
  }
  static Get() {
    return (
      e.s_AuthorizedDevicesStore ||
        ((e.s_AuthorizedDevicesStore = new e()),
        e.s_AuthorizedDevicesStore.Init()),
      e.s_AuthorizedDevicesStore
    );
  }
  Init() {
    ((this.m_rgActiveDevices = H(`active_devices`, `application_config`)),
      (this.m_rgRevokedDevices = H(`revoked_devices`, `application_config`)),
      (this.m_strAccountName = H(`accountName`, `application_config`)),
      (this.m_strPhoneHint = H(`phone_hint`, `application_config`)),
      (this.m_strEmail = H(`email`, `application_config`)),
      (this.m_msgTwoFactorStatus = H(
        `two_factor_status`,
        `application_config`,
      )),
      (this.m_strLatestAndroidAppVersion = H(
        `latest_android_app_version`,
        `application_config`,
      )));
  }
  GetActiveDevices() {
    return this.m_rgActiveDevices;
  }
  GetRevokedDevices() {
    return this.m_rgRevokedDevices;
  }
  GetAccountName() {
    return this.m_strAccountName;
  }
  GetPhoneHint() {
    return this.m_strPhoneHint;
  }
  GetEmailAddress() {
    return this.m_strEmail;
  }
  GetTwoFactorStatus() {
    return this.m_msgTwoFactorStatus;
  }
  GetLatestAndroidAppVersion() {
    return this.m_strLatestAndroidAppVersion;
  }
};
(j([u], Z.prototype, `m_rgActiveDevices`, void 0),
  j([u], Z.prototype, `m_rgRevokedDevices`, void 0));
var Nt = new URL(
    `../../../images/applications/store/sg_shield_off.png?v=valveisgoodatcaching`,
    import.meta.url,
  ).href,
  Pt = new URL(
    `../../../images/applications/store/sg_shield_on.png?v=valveisgoodatcaching`,
    import.meta.url,
  ).href,
  Ft = new URL(
    `../../../images/applications/store/steam_mobile_qr_code.png?v=valveisgoodatcaching`,
    import.meta.url,
  ).href,
  It = t((e, t, n) => {
    (function (n, r) {
      var i = `1.0.41`,
        a = ``,
        o = `function`,
        s = `undefined`,
        c = `object`,
        l = `string`,
        u = `major`,
        d = `model`,
        f = `name`,
        p = `type`,
        m = `vendor`,
        h = `version`,
        g = `architecture`,
        _ = `console`,
        v = `mobile`,
        y = `tablet`,
        b = `smarttv`,
        x = `wearable`,
        S = `embedded`,
        ee = `Amazon`,
        C = `Apple`,
        w = `ASUS`,
        te = `BlackBerry`,
        ne = `Browser`,
        re = `Chrome`,
        ie = `Edge`,
        T = `Firefox`,
        ae = `Google`,
        oe = `Honor`,
        se = `Huawei`,
        ce = `Lenovo`,
        E = `LG`,
        le = `Microsoft`,
        ue = `Motorola`,
        de = `Nvidia`,
        D = `OnePlus`,
        O = `Opera`,
        fe = `OPPO`,
        k = `Samsung`,
        A = `Sharp`,
        j = `Sony`,
        pe = `Xiaomi`,
        me = `Zebra`,
        he = `Facebook`,
        M = `Chromium OS`,
        ge = `Mac OS`,
        N = ` Browser`,
        _e = function (e, t) {
          var n = {};
          for (var r in e)
            n[r] = t[r] && t[r].length % 2 == 0 ? t[r].concat(e[r]) : e[r];
          return n;
        },
        ve = function (e) {
          for (var t = {}, n = 0; n < e.length; n++)
            t[e[n].toUpperCase()] = e[n];
          return t;
        },
        P = function (e, t) {
          return typeof e == l && F(t).indexOf(F(e)) !== -1;
        },
        F = function (e) {
          return e.toLowerCase();
        },
        ye = function (e) {
          return typeof e == l ? e.replace(/[^\d\.]/g, a).split(`.`)[0] : r;
        },
        be = function (e, t) {
          if (typeof e == l)
            return (
              (e = e.replace(/^\s\s*/, a)),
              typeof t === s ? e : e.substring(0, 500)
            );
        },
        I = function (e, t) {
          for (var n = 0, i, a, s, l, u, d; n < t.length && !u;) {
            var f = t[n],
              p = t[n + 1];
            for (i = a = 0; i < f.length && !u && f[i];)
              if (((u = f[i++].exec(e)), u))
                for (s = 0; s < p.length; s++)
                  ((d = u[++a]),
                    (l = p[s]),
                    typeof l == c && l.length > 0
                      ? l.length === 2
                        ? typeof l[1] == o
                          ? (this[l[0]] = l[1].call(this, d))
                          : (this[l[0]] = l[1])
                        : l.length === 3
                          ? typeof l[1] === o && !(l[1].exec && l[1].test)
                            ? (this[l[0]] = d ? l[1].call(this, d, l[2]) : r)
                            : (this[l[0]] = d ? d.replace(l[1], l[2]) : r)
                          : l.length === 4 &&
                            (this[l[0]] = d
                              ? l[3].call(this, d.replace(l[1], l[2]))
                              : r)
                      : (this[l] = d || r));
            n += 2;
          }
        },
        L = function (e, t) {
          for (var n in t)
            if (typeof t[n] == c && t[n].length > 0) {
              for (var i = 0; i < t[n].length; i++)
                if (P(t[n][i], e)) return n === `?` ? r : n;
            } else if (P(t[n], e)) return n === `?` ? r : n;
          return t.hasOwnProperty(`*`) ? t[`*`] : e;
        },
        xe = {
          "1.0": `/8`,
          1.2: `/1`,
          1.3: `/3`,
          "2.0": `/412`,
          "2.0.2": `/416`,
          "2.0.3": `/417`,
          "2.0.4": `/419`,
          "?": `/`,
        },
        R = {
          ME: `4.90`,
          "NT 3.11": `NT3.51`,
          "NT 4.0": `NT4.0`,
          2e3: `NT 5.0`,
          XP: [`NT 5.1`, `NT 5.2`],
          Vista: `NT 6.0`,
          7: `NT 6.1`,
          8: `NT 6.2`,
          8.1: `NT 6.3`,
          10: [`NT 6.4`, `NT 10.0`],
          RT: `ARM`,
        },
        Se = {
          browser: [
            [/\b(?:crmo|crios)\/([\w\.]+)/i],
            [h, [f, `Chrome`]],
            [/edg(?:e|ios|a)?\/([\w\.]+)/i],
            [h, [f, `Edge`]],
            [
              /(opera mini)\/([-\w\.]+)/i,
              /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i,
              /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i,
            ],
            [f, h],
            [/opios[\/ ]+([\w\.]+)/i],
            [h, [f, O + ` Mini`]],
            [/\bop(?:rg)?x\/([\w\.]+)/i],
            [h, [f, O + ` GX`]],
            [/\bopr\/([\w\.]+)/i],
            [h, [f, O]],
            [/\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i],
            [h, [f, `Baidu`]],
            [/\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i],
            [h, [f, `Maxthon`]],
            [
              /(kindle)\/([\w\.]+)/i,
              /(lunascape|maxthon|netfront|jasmine|blazer|sleipnir)[\/ ]?([\w\.]*)/i,
              /(avant|iemobile|slim(?:browser|boat|jet))[\/ ]?([\d\.]*)/i,
              /(?:ms|\()(ie) ([\w\.]+)/i,
              /(flock|rockmelt|midori|epiphany|silk|skyfire|ovibrowser|bolt|iron|vivaldi|iridium|phantomjs|bowser|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|duckduckgo|klar|helio|(?=comodo_)?dragon)\/([-\w\.]+)/i,
              /(heytap|ovi|115)browser\/([\d\.]+)/i,
              /(weibo)__([\d\.]+)/i,
            ],
            [f, h],
            [/quark(?:pc)?\/([-\w\.]+)/i],
            [h, [f, `Quark`]],
            [/\bddg\/([\w\.]+)/i],
            [h, [f, `DuckDuckGo`]],
            [/(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i],
            [h, [f, `UC` + ne]],
            [
              /microm.+\bqbcore\/([\w\.]+)/i,
              /\bqbcore\/([\w\.]+).+microm/i,
              /micromessenger\/([\w\.]+)/i,
            ],
            [h, [f, `WeChat`]],
            [/konqueror\/([\w\.]+)/i],
            [h, [f, `Konqueror`]],
            [/trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i],
            [h, [f, `IE`]],
            [/ya(?:search)?browser\/([\w\.]+)/i],
            [h, [f, `Yandex`]],
            [/slbrowser\/([\w\.]+)/i],
            [h, [f, `Smart Lenovo ` + ne]],
            [/(avast|avg)\/([\w\.]+)/i],
            [[f, /(.+)/, `$1 Secure ` + ne], h],
            [/\bfocus\/([\w\.]+)/i],
            [h, [f, T + ` Focus`]],
            [/\bopt\/([\w\.]+)/i],
            [h, [f, O + ` Touch`]],
            [/coc_coc\w+\/([\w\.]+)/i],
            [h, [f, `Coc Coc`]],
            [/dolfin\/([\w\.]+)/i],
            [h, [f, `Dolphin`]],
            [/coast\/([\w\.]+)/i],
            [h, [f, O + ` Coast`]],
            [/miuibrowser\/([\w\.]+)/i],
            [h, [f, `MIUI` + N]],
            [/fxios\/([\w\.-]+)/i],
            [h, [f, T]],
            [/\bqihoobrowser\/?([\w\.]*)/i],
            [h, [f, `360`]],
            [/\b(qq)\/([\w\.]+)/i],
            [[f, /(.+)/, `$1Browser`], h],
            [/(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i],
            [[f, /(.+)/, `$1` + N], h],
            [/samsungbrowser\/([\w\.]+)/i],
            [h, [f, k + ` Internet`]],
            [/metasr[\/ ]?([\d\.]+)/i],
            [h, [f, `Sogou Explorer`]],
            [/(sogou)mo\w+\/([\d\.]+)/i],
            [[f, `Sogou Mobile`], h],
            [
              /(electron)\/([\w\.]+) safari/i,
              /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i,
              /m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i,
            ],
            [f, h],
            [/(lbbrowser|rekonq)/i, /\[(linkedin)app\]/i],
            [f],
            [
              /ome\/([\w\.]+) \w* ?(iron) saf/i,
              /ome\/([\w\.]+).+qihu (360)[es]e/i,
            ],
            [h, f],
            [/((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i],
            [[f, he], h],
            [
              /(Klarna)\/([\w\.]+)/i,
              /(kakao(?:talk|story))[\/ ]([\w\.]+)/i,
              /(naver)\(.*?(\d+\.[\w\.]+).*\)/i,
              /(daum)apps[\/ ]([\w\.]+)/i,
              /safari (line)\/([\w\.]+)/i,
              /\b(line)\/([\w\.]+)\/iab/i,
              /(alipay)client\/([\w\.]+)/i,
              /(twitter)(?:and| f.+e\/([\w\.]+))/i,
              /(chromium|instagram|snapchat)[\/ ]([-\w\.]+)/i,
            ],
            [f, h],
            [/\bgsa\/([\w\.]+) .*safari\//i],
            [h, [f, `GSA`]],
            [/musical_ly(?:.+app_?version\/|_)([\w\.]+)/i],
            [h, [f, `TikTok`]],
            [/headlesschrome(?:\/([\w\.]+)| )/i],
            [h, [f, re + ` Headless`]],
            [/ wv\).+(chrome)\/([\w\.]+)/i],
            [[f, re + ` WebView`], h],
            [/droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i],
            [h, [f, `Android ` + ne]],
            [/(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i],
            [f, h],
            [/version\/([\w\.\,]+) .*mobile\/\w+ (safari)/i],
            [h, [f, `Mobile Safari`]],
            [/version\/([\w(\.|\,)]+) .*(mobile ?safari|safari)/i],
            [h, f],
            [/webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i],
            [f, [h, L, xe]],
            [/(webkit|khtml)\/([\w\.]+)/i],
            [f, h],
            [/(navigator|netscape\d?)\/([-\w\.]+)/i],
            [[f, `Netscape`], h],
            [/(wolvic|librewolf)\/([\w\.]+)/i],
            [f, h],
            [/mobile vr; rv:([\w\.]+)\).+firefox/i],
            [h, [f, T + ` Reality`]],
            [
              /ekiohf.+(flow)\/([\w\.]+)/i,
              /(swiftfox)/i,
              /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror)[\/ ]?([\w\.\+]+)/i,
              /(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i,
              /(firefox)\/([\w\.]+)/i,
              /(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i,
              /(amaya|dillo|doris|icab|ladybird|lynx|mosaic|netsurf|obigo|polaris|w3m|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i,
              /\b(links) \(([\w\.]+)/i,
            ],
            [f, [h, /_/g, `.`]],
            [/(cobalt)\/([\w\.]+)/i],
            [f, [h, /master.|lts./, ``]],
          ],
          cpu: [
            [/\b((amd|x|x86[-_]?|wow|win)64)\b/i],
            [[g, `amd64`]],
            [/(ia32(?=;))/i, /\b((i[346]|x)86)(pc)?\b/i],
            [[g, `ia32`]],
            [/\b(aarch64|arm(v?[89]e?l?|_?64))\b/i],
            [[g, `arm64`]],
            [/\b(arm(v[67])?ht?n?[fl]p?)\b/i],
            [[g, `armhf`]],
            [/( (ce|mobile); ppc;|\/[\w\.]+arm\b)/i],
            [[g, `arm`]],
            [/((ppc|powerpc)(64)?)( mac|;|\))/i],
            [[g, /ower/, a, F]],
            [/ sun4\w[;\)]/i],
            [[g, `sparc`]],
            [
              /\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i,
            ],
            [[g, F]],
          ],
          device: [
            [
              /\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i,
            ],
            [d, [m, k], [p, y]],
            [
              /\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i,
              /samsung[- ]((?!sm-[lr])[-\w]+)/i,
              /sec-(sgh\w+)/i,
            ],
            [d, [m, k], [p, v]],
            [/(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i],
            [d, [m, C], [p, v]],
            [
              /\((ipad);[-\w\),; ]+apple/i,
              /applecoremedia\/[\w\.]+ \((ipad)/i,
              /\b(ipad)\d\d?,\d\d?[;\]].+ios/i,
            ],
            [d, [m, C], [p, y]],
            [/(macintosh);/i],
            [d, [m, C]],
            [/\b(sh-?[altvz]?\d\d[a-ekm]?)/i],
            [d, [m, A], [p, v]],
            [
              /\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i,
            ],
            [d, [m, oe], [p, y]],
            [/honor([-\w ]+)[;\)]/i],
            [d, [m, oe], [p, v]],
            [
              /\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i,
            ],
            [d, [m, se], [p, y]],
            [
              /(?:huawei)([-\w ]+)[;\)]/i,
              /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i,
            ],
            [d, [m, se], [p, v]],
            [
              /oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i,
              /\b((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i,
            ],
            [
              [d, /_/g, ` `],
              [m, pe],
              [p, y],
            ],
            [
              /\b(poco[\w ]+|m2\d{3}j\d\d[a-z]{2})(?: bui|\))/i,
              /\b; (\w+) build\/hm\1/i,
              /\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i,
              /\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i,
              /oid[^\)]+; (m?[12][0-389][01]\w{3,6}[c-y])( bui|; wv|\))/i,
              /\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite|pro)?)(?: bui|\))/i,
              / ([\w ]+) miui\/v?\d/i,
            ],
            [
              [d, /_/g, ` `],
              [m, pe],
              [p, v],
            ],
            [
              /; (\w+) bui.+ oppo/i,
              /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i,
            ],
            [d, [m, fe], [p, v]],
            [/\b(opd2(\d{3}a?))(?: bui|\))/i],
            [d, [m, L, { OnePlus: [`304`, `403`, `203`], "*": fe }], [p, y]],
            [/vivo (\w+)(?: bui|\))/i, /\b(v[12]\d{3}\w?[at])(?: bui|;)/i],
            [d, [m, `Vivo`], [p, v]],
            [/\b(rmx[1-3]\d{3})(?: bui|;|\))/i],
            [d, [m, `Realme`], [p, v]],
            [
              /\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i,
              /\bmot(?:orola)?[- ](\w*)/i,
              /((?:moto(?! 360)[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i,
            ],
            [d, [m, ue], [p, v]],
            [/\b(mz60\d|xoom[2 ]{0,2}) build\//i],
            [d, [m, ue], [p, y]],
            [/((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i],
            [d, [m, E], [p, y]],
            [
              /(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i,
              /\blg[-e;\/ ]+((?!browser|netcast|android tv|watch)\w+)/i,
              /\blg-?([\d\w]+) bui/i,
            ],
            [d, [m, E], [p, v]],
            [
              /(ideatab[-\w ]+|602lv|d-42a|a101lv|a2109a|a3500-hv|s[56]000|pb-6505[my]|tb-?x?\d{3,4}(?:f[cu]|xu|[av])|yt\d?-[jx]?\d+[lfmx])( bui|;|\)|\/)/i,
              /lenovo ?(b[68]0[08]0-?[hf]?|tab(?:[\w- ]+?)|tb[\w-]{6,7})( bui|;|\)|\/)/i,
            ],
            [d, [m, ce], [p, y]],
            [/(nokia) (t[12][01])/i],
            [m, d, [p, y]],
            [
              /(?:maemo|nokia).*(n900|lumia \d+|rm-\d+)/i,
              /nokia[-_ ]?(([-\w\. ]*))/i,
            ],
            [
              [d, /_/g, ` `],
              [p, v],
              [m, `Nokia`],
            ],
            [/(pixel (c|tablet))\b/i],
            [d, [m, ae], [p, y]],
            [/droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i],
            [d, [m, ae], [p, v]],
            [
              /droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i,
            ],
            [d, [m, j], [p, v]],
            [/sony tablet [ps]/i, /\b(?:sony)?sgp\w+(?: bui|\))/i],
            [
              [d, `Xperia Tablet`],
              [m, j],
              [p, y],
            ],
            [
              / (kb2005|in20[12]5|be20[12][59])\b/i,
              /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i,
            ],
            [d, [m, D], [p, v]],
            [
              /(alexa)webm/i,
              /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i,
              /(kf[a-z]+)( bui|\)).+silk\//i,
            ],
            [d, [m, ee], [p, y]],
            [/((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i],
            [
              [d, /(.+)/g, `Fire Phone $1`],
              [m, ee],
              [p, v],
            ],
            [/(playbook);[-\w\),; ]+(rim)/i],
            [d, m, [p, y]],
            [/\b((?:bb[a-f]|st[hv])100-\d)/i, /\(bb10; (\w+)/i],
            [d, [m, te], [p, v]],
            [
              /(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i,
            ],
            [d, [m, w], [p, y]],
            [/ (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i],
            [d, [m, w], [p, v]],
            [/(nexus 9)/i],
            [d, [m, `HTC`], [p, y]],
            [
              /(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i,
              /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i,
              /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i,
            ],
            [m, [d, /_/g, ` `], [p, v]],
            [
              /droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])\w*(\)| bui)/i,
            ],
            [d, [m, `TCL`], [p, y]],
            [/(itel) ((\w+))/i],
            [
              [m, F],
              d,
              [p, L, { tablet: [`p10001l`, `w7001`], "*": `mobile` }],
            ],
            [/droid.+; ([ab][1-7]-?[0178a]\d\d?)/i],
            [d, [m, `Acer`], [p, y]],
            [/droid.+; (m[1-5] note) bui/i, /\bmz-([-\w]{2,})/i],
            [d, [m, `Meizu`], [p, v]],
            [/; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i],
            [d, [m, `Ulefone`], [p, v]],
            [/; (energy ?\w+)(?: bui|\))/i, /; energizer ([\w ]+)(?: bui|\))/i],
            [d, [m, `Energizer`], [p, v]],
            [/; cat (b35);/i, /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i],
            [d, [m, `Cat`], [p, v]],
            [/((?:new )?andromax[\w- ]+)(?: bui|\))/i],
            [d, [m, `Smartfren`], [p, v]],
            [/droid.+; (a(?:015|06[35]|142p?))/i],
            [d, [m, `Nothing`], [p, v]],
            [
              /; (x67 5g|tikeasy \w+|ac[1789]\d\w+)( b|\))/i,
              /archos ?(5|gamepad2?|([\w ]*[t1789]|hello) ?\d+[\w ]*)( b|\))/i,
            ],
            [d, [m, `Archos`], [p, y]],
            [/archos ([\w ]+)( b|\))/i, /; (ac[3-6]\d\w{2,8})( b|\))/i],
            [d, [m, `Archos`], [p, v]],
            [/(imo) (tab \w+)/i, /(infinix) (x1101b?)/i],
            [m, d, [p, y]],
            [
              /(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus(?! zenw)|dell|jolla|meizu|motorola|polytron|infinix|tecno|micromax|advan)[-_ ]?([-\w]*)/i,
              /; (hmd|imo) ([\w ]+?)(?: bui|\))/i,
              /(hp) ([\w ]+\w)/i,
              /(microsoft); (lumia[\w ]+)/i,
              /(lenovo)[-_ ]?([-\w ]+?)(?: bui|\)|\/)/i,
              /(oppo) ?([\w ]+) bui/i,
            ],
            [m, d, [p, v]],
            [
              /(kobo)\s(ereader|touch)/i,
              /(hp).+(touchpad(?!.+tablet)|tablet)/i,
              /(kindle)\/([\w\.]+)/i,
              /(nook)[\w ]+build\/(\w+)/i,
              /(dell) (strea[kpr\d ]*[\dko])/i,
              /(le[- ]+pan)[- ]+(\w{1,9}) bui/i,
              /(trinity)[- ]*(t\d{3}) bui/i,
              /(gigaset)[- ]+(q\w{1,9}) bui/i,
              /(vodafone) ([\w ]+)(?:\)| bui)/i,
            ],
            [m, d, [p, y]],
            [/(surface duo)/i],
            [d, [m, le], [p, y]],
            [/droid [\d\.]+; (fp\du?)(?: b|\))/i],
            [d, [m, `Fairphone`], [p, v]],
            [/(u304aa)/i],
            [d, [m, `AT&T`], [p, v]],
            [/\bsie-(\w*)/i],
            [d, [m, `Siemens`], [p, v]],
            [/\b(rct\w+) b/i],
            [d, [m, `RCA`], [p, y]],
            [/\b(venue[\d ]{2,7}) b/i],
            [d, [m, `Dell`], [p, y]],
            [/\b(q(?:mv|ta)\w+) b/i],
            [d, [m, `Verizon`], [p, y]],
            [/\b(?:barnes[& ]+noble |bn[rt])([\w\+ ]*) b/i],
            [d, [m, `Barnes & Noble`], [p, y]],
            [/\b(tm\d{3}\w+) b/i],
            [d, [m, `NuVision`], [p, y]],
            [/\b(k88) b/i],
            [d, [m, `ZTE`], [p, y]],
            [/\b(nx\d{3}j) b/i],
            [d, [m, `ZTE`], [p, v]],
            [/\b(gen\d{3}) b.+49h/i],
            [d, [m, `Swiss`], [p, v]],
            [/\b(zur\d{3}) b/i],
            [d, [m, `Swiss`], [p, y]],
            [/\b((zeki)?tb.*\b) b/i],
            [d, [m, `Zeki`], [p, y]],
            [/\b([yr]\d{2}) b/i, /\b(dragon[- ]+touch |dt)(\w{5}) b/i],
            [[m, `Dragon Touch`], d, [p, y]],
            [/\b(ns-?\w{0,9}) b/i],
            [d, [m, `Insignia`], [p, y]],
            [/\b((nxa|next)-?\w{0,9}) b/i],
            [d, [m, `NextBook`], [p, y]],
            [/\b(xtreme\_)?(v(1[045]|2[015]|[3469]0|7[05])) b/i],
            [[m, `Voice`], d, [p, v]],
            [/\b(lvtel\-)?(v1[12]) b/i],
            [[m, `LvTel`], d, [p, v]],
            [/\b(ph-1) /i],
            [d, [m, `Essential`], [p, v]],
            [/\b(v(100md|700na|7011|917g).*\b) b/i],
            [d, [m, `Envizen`], [p, y]],
            [/\b(trio[-\w\. ]+) b/i],
            [d, [m, `MachSpeed`], [p, y]],
            [/\btu_(1491) b/i],
            [d, [m, `Rotor`], [p, y]],
            [/((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i],
            [d, [m, de], [p, y]],
            [/(sprint) (\w+)/i],
            [m, d, [p, v]],
            [/(kin\.[onetw]{3})/i],
            [
              [d, /\./g, ` `],
              [m, le],
              [p, v],
            ],
            [/droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i],
            [d, [m, me], [p, y]],
            [/droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i],
            [d, [m, me], [p, v]],
            [/smart-tv.+(samsung)/i],
            [m, [p, b]],
            [/hbbtv.+maple;(\d+)/i],
            [
              [d, /^/, `SmartTV`],
              [m, k],
              [p, b],
            ],
            [/(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i],
            [
              [m, E],
              [p, b],
            ],
            [/(apple) ?tv/i],
            [m, [d, C + ` TV`], [p, b]],
            [/crkey/i],
            [
              [d, re + `cast`],
              [m, ae],
              [p, b],
            ],
            [/droid.+aft(\w+)( bui|\))/i],
            [d, [m, ee], [p, b]],
            [/(shield \w+ tv)/i],
            [d, [m, de], [p, b]],
            [/\(dtv[\);].+(aquos)/i, /(aquos-tv[\w ]+)\)/i],
            [d, [m, A], [p, b]],
            [/(bravia[\w ]+)( bui|\))/i],
            [d, [m, j], [p, b]],
            [/(mi(tv|box)-?\w+) bui/i],
            [d, [m, pe], [p, b]],
            [/Hbbtv.*(technisat) (.*);/i],
            [m, d, [p, b]],
            [
              /\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i,
              /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i,
            ],
            [
              [m, be],
              [d, be],
              [p, b],
            ],
            [/droid.+; ([\w- ]+) (?:android tv|smart[- ]?tv)/i],
            [d, [p, b]],
            [/\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i],
            [[p, b]],
            [/(ouya)/i, /(nintendo) ([wids3utch]+)/i],
            [m, d, [p, _]],
            [/droid.+; (shield)( bui|\))/i],
            [d, [m, de], [p, _]],
            [/(playstation \w+)/i],
            [d, [m, j], [p, _]],
            [/\b(xbox(?: one)?(?!; xbox))[\); ]/i],
            [d, [m, le], [p, _]],
            [/\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i],
            [d, [m, k], [p, x]],
            [
              /((pebble))app/i,
              /(asus|google|lg|oppo) ((pixel |zen)?watch[\w ]*)( bui|\))/i,
            ],
            [m, d, [p, x]],
            [/(ow(?:19|20)?we?[1-3]{1,3})/i],
            [d, [m, fe], [p, x]],
            [/(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i],
            [d, [m, C], [p, x]],
            [/(opwwe\d{3})/i],
            [d, [m, D], [p, x]],
            [/(moto 360)/i],
            [d, [m, ue], [p, x]],
            [/(smartwatch 3)/i],
            [d, [m, j], [p, x]],
            [/(g watch r)/i],
            [d, [m, E], [p, x]],
            [/droid.+; (wt63?0{2,3})\)/i],
            [d, [m, me], [p, x]],
            [/droid.+; (glass) \d/i],
            [d, [m, ae], [p, x]],
            [/(pico) (4|neo3(?: link|pro)?)/i],
            [m, d, [p, x]],
            [/; (quest( \d| pro)?)/i],
            [d, [m, he], [p, x]],
            [/(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i],
            [m, [p, S]],
            [/(aeobc)\b/i],
            [d, [m, ee], [p, S]],
            [/(homepod).+mac os/i],
            [d, [m, C], [p, S]],
            [/windows iot/i],
            [[p, S]],
            [/droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew).+? mobile safari/i],
            [d, [p, v]],
            [/droid .+?; ([^;]+?)(?: bui|\) applew).+?(?! mobile) safari/i],
            [d, [p, y]],
            [/\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i],
            [[p, y]],
            [/(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i],
            [[p, v]],
            [/droid .+?; ([\w\. -]+)( bui|\))/i],
            [d, [m, `Generic`]],
          ],
          engine: [
            [/windows.+ edge\/([\w\.]+)/i],
            [h, [f, ie + `HTML`]],
            [/(arkweb)\/([\w\.]+)/i],
            [f, h],
            [/webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i],
            [h, [f, `Blink`]],
            [
              /(presto)\/([\w\.]+)/i,
              /(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna|servo)\/([\w\.]+)/i,
              /ekioh(flow)\/([\w\.]+)/i,
              /(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i,
              /(icab)[\/ ]([23]\.[\d\.]+)/i,
              /\b(libweb)/i,
            ],
            [f, h],
            [/ladybird\//i],
            [[f, `LibWeb`]],
            [/rv\:([\w\.]{1,9})\b.+(gecko)/i],
            [h, f],
          ],
          os: [
            [/microsoft (windows) (vista|xp)/i],
            [f, h],
            [/(windows (?:phone(?: os)?|mobile|iot))[\/ ]?([\d\.\w ]*)/i],
            [f, [h, L, R]],
            [
              /windows nt 6\.2; (arm)/i,
              /windows[\/ ]([ntce\d\. ]+\w)(?!.+xbox)/i,
              /(?:win(?=3|9|n)|win 9x )([nt\d\.]+)/i,
            ],
            [
              [h, L, R],
              [f, `Windows`],
            ],
            [
              /[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i,
              /(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i,
              /cfnetwork\/.+darwin/i,
            ],
            [
              [h, /_/g, `.`],
              [f, `iOS`],
            ],
            [
              /(mac os x) ?([\w\. ]*)/i,
              /(macintosh|mac_powerpc\b)(?!.+haiku)/i,
            ],
            [
              [f, ge],
              [h, /_/g, `.`],
            ],
            [/droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i],
            [h, f],
            [/(ubuntu) ([\w\.]+) like android/i],
            [[f, /(.+)/, `$1 Touch`], h],
            [
              /(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen|webos)\w*[-\/; ]?([\d\.]*)/i,
            ],
            [f, h],
            [/\(bb(10);/i],
            [h, [f, te]],
            [/(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i],
            [h, [f, `Symbian`]],
            [
              /mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i,
            ],
            [h, [f, T + ` OS`]],
            [/web0s;.+rt(tv)/i, /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i],
            [h, [f, `webOS`]],
            [/watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i],
            [h, [f, `watchOS`]],
            [/crkey\/([\d\.]+)/i],
            [h, [f, re + `cast`]],
            [/(cros) [\w]+(?:\)| ([\w\.]+)\b)/i],
            [[f, M], h],
            [
              /panasonic;(viera)/i,
              /(netrange)mmh/i,
              /(nettv)\/(\d+\.[\w\.]+)/i,
              /(nintendo|playstation) ([wids345portablevuch]+)/i,
              /(xbox); +xbox ([^\);]+)/i,
              /\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i,
              /(mint)[\/\(\) ]?(\w*)/i,
              /(mageia|vectorlinux)[; ]/i,
              /([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i,
              /(hurd|linux)(?: arm\w*| x86\w*| ?)([\w\.]*)/i,
              /(gnu) ?([\w\.]*)/i,
              /\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i,
              /(haiku) (\w+)/i,
            ],
            [f, h],
            [/(sunos) ?([\w\.\d]*)/i],
            [[f, `Solaris`], h],
            [
              /((?:open)?solaris)[-\/ ]?([\w\.]*)/i,
              /(aix) ((\d)(?=\.|\)| )[\w\.])*/i,
              /\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux|serenityos)/i,
              /(unix) ?([\w\.]*)/i,
            ],
            [f, h],
          ],
        },
        z = function (e, t) {
          if ((typeof e == c && ((t = e), (e = r)), !(this instanceof z)))
            return new z(e, t).getResult();
          var i = typeof n !== s && n.navigator ? n.navigator : r,
            _ = e || (i && i.userAgent ? i.userAgent : a),
            b = i && i.userAgentData ? i.userAgentData : r,
            x = t ? _e(Se, t) : Se,
            S = i && i.userAgent == _;
          return (
            (this.getBrowser = function () {
              var e = {};
              return (
                (e[f] = r),
                (e[h] = r),
                I.call(e, _, x.browser),
                (e[u] = ye(e[h])),
                S &&
                  i &&
                  i.brave &&
                  typeof i.brave.isBrave == o &&
                  (e[f] = `Brave`),
                e
              );
            }),
            (this.getCPU = function () {
              var e = {};
              return ((e[g] = r), I.call(e, _, x.cpu), e);
            }),
            (this.getDevice = function () {
              var e = {};
              return (
                (e[m] = r),
                (e[d] = r),
                (e[p] = r),
                I.call(e, _, x.device),
                S && !e[p] && b && b.mobile && (e[p] = v),
                S &&
                  e[d] == `Macintosh` &&
                  i &&
                  typeof i.standalone !== s &&
                  i.maxTouchPoints &&
                  i.maxTouchPoints > 2 &&
                  ((e[d] = `iPad`), (e[p] = y)),
                e
              );
            }),
            (this.getEngine = function () {
              var e = {};
              return ((e[f] = r), (e[h] = r), I.call(e, _, x.engine), e);
            }),
            (this.getOS = function () {
              var e = {};
              return (
                (e[f] = r),
                (e[h] = r),
                I.call(e, _, x.os),
                S &&
                  !e[f] &&
                  b &&
                  b.platform &&
                  b.platform != `Unknown` &&
                  (e[f] = b.platform
                    .replace(/chrome os/i, M)
                    .replace(/macos/i, ge)),
                e
              );
            }),
            (this.getResult = function () {
              return {
                ua: this.getUA(),
                browser: this.getBrowser(),
                engine: this.getEngine(),
                os: this.getOS(),
                device: this.getDevice(),
                cpu: this.getCPU(),
              };
            }),
            (this.getUA = function () {
              return _;
            }),
            (this.setUA = function (e) {
              return (
                (_ = typeof e == l && e.length > 500 ? be(e, 500) : e), this
              );
            }),
            this.setUA(_),
            this
          );
        };
      ((z.VERSION = i),
        (z.BROWSER = ve([f, h, u])),
        (z.CPU = ve([g])),
        (z.DEVICE = ve([d, m, p, _, v, b, y, x, S])),
        (z.ENGINE = z.OS = ve([f, h])),
        typeof e === s
          ? typeof define === o && define.amd
            ? define(function () {
                return z;
              })
            : typeof n !== s && (n.UAParser = z)
          : (typeof t !== s && t.exports && (e = t.exports = z),
            (e.UAParser = z)));
      var B = typeof n !== s && (n.jQuery || n.Zepto);
      if (B && !B.ua) {
        var V = new z();
        ((B.ua = V.getResult()),
          (B.ua.get = function () {
            return V.getUA();
          }),
          (B.ua.set = function (e) {
            V.setUA(e);
            var t = V.getResult();
            for (var n in t) B.ua[n] = t[n];
          }));
      }
    })(typeof window == `object` ? window : n);
  })(),
  Lt = `viqEyBlMfbY-`,
  Rt = `shgsJDaY3CY-`,
  zt = `jYhMQWJDOI0-`,
  Bt = `hjaE7AQsOK0-`,
  Vt = `xKL55sYr9nU-`,
  Q = `UhBY1FfjFrU-`,
  Ht = `qyZsB6JuVjY-`,
  Ut = `saDXcTipZ7A-`,
  Wt = `VLFX-mKqLNw-`,
  Gt = `YRwct28ezfU-`,
  Kt = `epOqB4sJsvo-`,
  qt = `VXFw-xEFbdo-`,
  Jt = `rkTP-9I7urk-`,
  Yt = `fz9qBoc1vQM-`,
  Xt = `tjO6BKRl12o-`,
  Zt = `ayE79te7Zzo-`,
  Qt = `_8EDXdeI-GJU-`,
  $t = `L4f9mqbFIEU-`,
  en = `G87uOZgrnCw-`,
  tn = `CtCaOVl6dE0-`,
  nn = `_0tit-21mIgs-`,
  rn = `C7BpVBVjnOM-`,
  an = `N-1Yp4EnJ8k-`,
  on = `urfarZbyAYI-`,
  sn = `p-1G-Tb-pSA-`,
  cn = s(() => {
    let e = Z.Get(),
      t = dn(),
      n = (e) => {
        O((0, X.jsx)(Cn, {}), A(e));
      },
      r = Date.now() / 1e3,
      i = un(e),
      a = e.GetTwoFactorStatus(),
      o = null;
    switch (a.steamguard_scheme) {
      default:
      case 0:
        o = `#accountpreferences_revoked_devices_revoked_description`;
        break;
      case 1:
        o = `#accountpreferences_revoked_devices_revoked_description_email`;
        break;
      case 2:
        o = `#accountpreferences_revoked_devices_revoked_description_auth`;
    }
    let s = [],
      c = [],
      l = [];
    for (let n of e.GetActiveDevices()) {
      let e = n.logged_in && n.last_seen?.time > r - 900,
        o = n.effective_token_state == 5 ? Vt : null,
        u = (0, X.jsx)(
          pn,
          {
            className: o,
            device: n,
            bActiveNow: e,
            bCurrentDevice: t == n.token_id,
            strActiveCountry: i,
            msgTwoFactorStatus: a,
          },
          n.token_id,
        );
      n.platform_type == 4 ? l.push(u) : e ? s.push(u) : c.push(u);
    }
    let u = e
      .GetRevokedDevices()
      .map((e) =>
        (0, X.jsx)(
          pn,
          {
            className: Ht,
            device: e,
            strActiveCountry: i,
            msgTwoFactorStatus: a,
          },
          e.token_id,
        ),
      );
    return (0, X.jsxs)(X.Fragment, {
      children: [
        (0, X.jsx)(`div`, {
          className: E(Lt, `account_header_line noicon`),
          children: (0, X.jsx)(`div`, {
            children: N(`#accountpreferences_authorized_devices_header`),
          }),
        }),
        (0, X.jsxs)(`div`, {
          className: `account_settings_container`,
          children: [
            (0, X.jsx)(`div`, {
              className: Rt,
              children: z(
                `#accountpreferences_authorized_devices_description`,
                (0, X.jsx)(`p`, {}),
              ),
            }),
            (0, X.jsxs)(`div`, {
              className: zt,
              children: [
                (0, X.jsx)(ln, {
                  elHeader: (0, X.jsxs)(`div`, {
                    className: tn,
                    children: [
                      (0, X.jsx)(me, { className: nn }),
                      N(`#accountpreferences_authorized_device_active_now`),
                    ],
                  }),
                  rgDevices: s,
                }),
                (0, X.jsx)(ln, {
                  elHeader: N(
                    `#accountpreferences_authorized_devices_recentseen_heading`,
                  ),
                  rgDevices: c,
                }),
                (0, X.jsx)(ln, {
                  elHeader: N(
                    `#accountpreferences_authorized_devices_pat_heading`,
                  ),
                  rgDevices: l,
                }),
                (0, X.jsx)(`div`, {
                  className: Bt,
                  children: (0, X.jsx)(`div`, {
                    className: on,
                    children: (0, X.jsx)(Oe, {
                      className: sn,
                      onClick: n,
                      children: N(
                        `#accountpreferences_authorized_devices_remove_button`,
                      ),
                    }),
                  }),
                }),
              ],
            }),
          ],
        }),
        u?.length > 0 &&
          (0, X.jsxs)(X.Fragment, {
            children: [
              (0, X.jsx)(`div`, {
                className: E(`viqEyBlMfbY-`, `account_header_line noicon`),
                children: (0, X.jsx)(`div`, {
                  children: N(
                    `#accountpreferences_revoked_devices_revoked_header`,
                  ),
                }),
              }),
              (0, X.jsxs)(`div`, {
                className: `account_settings_container`,
                children: [
                  (0, X.jsx)(`div`, {
                    className: `shgsJDaY3CY-`,
                    children: z(o, (0, X.jsx)(`p`, {})),
                  }),
                  (0, X.jsx)(`div`, {
                    className: `jYhMQWJDOI0-`,
                    children: (0, X.jsx)(ln, { rgDevices: u }),
                  }),
                ],
              }),
            ],
          }),
      ],
    });
  });
function ln(e) {
  let { rgDevices: t, elHeader: n } = e;
  return t.length == 0
    ? null
    : (0, X.jsxs)(`div`, { className: Bt, children: [n && n, t] });
}
function un(e) {
  let t = Date.now() / 1e3;
  return xn(
    e
      .GetActiveDevices()
      .find((e) => e.logged_in && e.last_seen?.time > t - 900) ??
      e.GetActiveDevices()[0],
  ).country;
}
function dn() {
  let [e] = U.useState(() => H(`requesting_token_id`, `application_config`));
  return e;
}
function fn(e, t) {
  return t?.state > 0 && e.token_id && e.token_id == t?.last_seen_auth_token_id;
}
function pn(e) {
  let {
      device: t,
      bActiveNow: n,
      bCurrentDevice: r,
      strActiveCountry: i,
      className: a,
      msgTwoFactorStatus: o,
      bShowAuthenticatorActivity: s,
    } = e,
    [c, l] = (0, U.useState)(!1),
    u = U.useRef(void 0);
  U.useEffect(() => {
    u.current?.BHasFocus() && u.current?.Node().ForceMeasureFocusRing();
  }, [c]);
  let d = bn(t);
  d.length &&
    (d = ` ${N(`#accountpreferences_authorized_devices_name_separator`)} "${d}"`);
  let f = xn(t),
    p = null;
  p =
    !f.country || !i || i == f.country
      ? (0, X.jsx)(`div`, { className: void 0, children: f.location })
      : (0, X.jsx)(pe, {
          className: void 0,
          toolTipContent: N(
            `#accountpreferences_authorized_devices_suspicous_tooltip`,
          ),
          direction: `top`,
          children: (0, X.jsxs)(`div`, {
            className: Jt,
            children: [f.location, (0, X.jsx)(le, {})],
          }),
        });
  let m = fn(t, o);
  return (0, X.jsxs)(
    w,
    {
      className: E(Ut, n && `fXJ1YocT7BI-`, a),
      navRef: u,
      onActivate: () => l(!c),
      children: [
        (0, X.jsx)(yn, { device: t, bHasAuthenticator: m }),
        (0, X.jsxs)(`div`, {
          className: Wt,
          children: [
            (0, X.jsxs)(`div`, {
              className: Gt,
              children: [
                (0, X.jsxs)(`div`, {
                  className: Kt,
                  children: [
                    (0, X.jsxs)(`div`, {
                      className: qt,
                      children: [(0, X.jsx)(Sn, { device: t }), d],
                    }),
                    r &&
                      (0, X.jsx)(`div`, {
                        className: `_9iz0N0Ekqfc-`,
                        children: N(
                          `#accountpreferences_authorized_devices_this_device`,
                        ),
                      }),
                  ],
                }),
                (0, X.jsxs)(`div`, {
                  className: Qt,
                  children: [
                    p,
                    (0, X.jsx)(`div`, {
                      className: $t,
                      children: (0, X.jsx)(Oe, {
                        className: E({ [$t]: !0, [en]: c }),
                        children: (0, X.jsx)(F, { direction: `down` }),
                      }),
                    }),
                  ],
                }),
              ],
            }),
            (0, X.jsx)(mn, {
              device: t,
              bActiveNow: n,
              msgTwoFactorStatus: s && o,
            }),
            c && (0, X.jsx)(_n, { device: t }),
          ],
        }),
      ],
    },
    `id_` + t.token_id,
  );
}
function mn(e) {
  let { device: t, bActiveNow: n, msgTwoFactorStatus: r } = e;
  return r?.state > 0
    ? (0, X.jsx)(hn, {
        msgTwoFactorUsage: r.usages?.length > 0 ? r.usages[0] : null,
      })
    : n
      ? null
      : (0, X.jsx)(gn, { device: t });
}
function hn(e) {
  let { msgTwoFactorUsage: t } = e;
  if (!t || !t.time) return null;
  let n = T(t.time),
    r = null;
  if (t.usage_type == 3) r = N(`#authorized_devices_lasttwofactor_login`, n);
  else if (t.usage_type == 2) {
    let e = t.confirmation_action == 1 ? `_allow` : `_cancel`;
    switch (t.confirmation_type) {
      case 2:
        r = N(`#authorized_devices_lasttwofactor_confirmation_trade${e}`, n);
        break;
      case 3:
        r = N(
          `#authorized_devices_lasttwofactor_confirmation_marketlisting${e}`,
          n,
        );
        break;
      case 5:
        r = N(
          `#authorized_devices_lasttwofactor_confirmation_phonechange${e}`,
          n,
        );
        break;
      case 6:
        r = N(
          `#authorized_devices_lasttwofactor_confirmation_accountrecovery${e}`,
          n,
        );
        break;
      case 7:
        r = N(
          `#authorized_devices_lasttwofactor_confirmation_buildchange${e}`,
          n,
        );
        break;
      case 8:
        r = N(`#authorized_devices_lasttwofactor_confirmation_adduser${e}`, n);
        break;
      case 9:
        r = N(
          `#authorized_devices_lasttwofactor_confirmation_registerapikey${e}`,
          n,
        );
        break;
      case 10:
        r = N(
          `#authorized_devices_lasttwofactor_confirmation_familygroupinvite${e}`,
          n,
        );
        break;
      case 11:
        r = N(
          `#authorized_devices_lasttwofactor_confirmation_joinfamilygroup${e}`,
          n,
        );
        break;
      case 12:
        r = N(
          `#authorized_devices_lasttwofactor_confirmation_marketpurchase${e}`,
          n,
        );
        break;
      case 13:
        r = N(`#authorized_devices_lasttwofactor_confirmation_refund${e}`, n);
        break;
      default:
        r = N(`#authorized_devices_lasttwofactor_confirmation_unknown${e}`, n);
    }
  }
  return r
    ? (0, X.jsx)(`div`, {
        className: Yt,
        children: (0, X.jsx)(`div`, { children: r }),
      })
    : null;
}
function gn(e) {
  let { device: t } = e,
    n =
      t.first_seen?.time &&
      t.first_seen.time + ce.PerWeek * 2 > Date.now() / 1e3,
    r = t.effective_token_state == 5,
    i = N(`#accountpreferences_authorized_devices_last_seen_max`);
  return (
    t.last_seen?.time
      ? (i = T(t.last_seen.time))
      : t.time_updated &&
        t.time_updated > Math.floor(Date.now() / 1e3 - 7776e3) &&
        (i = T(t.time_updated)),
    (0, X.jsxs)(`div`, {
      className: Yt,
      children: [
        (0, X.jsxs)(`div`, {
          children: [
            (0, X.jsx)(`span`, {
              className: Xt,
              children: N(
                `#accountpreferences_authorized_devices_last_seen_title`,
              ),
            }),
            i,
            r &&
              (0, X.jsxs)(`span`, {
                className: `tjO6BKRl12o-`,
                children: [
                  ` - `,
                  N(`#accountpreferences_authorized_devices_state_signedout`),
                ],
              }),
          ],
        }),
        n &&
          (0, X.jsx)(`div`, {
            className: `YTM6P3pGOLY-`,
            children: R(
              `#accountpreferences_authorized_devices_new_device`,
              (0, X.jsx)(`a`, {
                href: D.HELP_BASE_URL + `wizard/HelpWithAccountStolen`,
                onClick: (e) => {
                  e.stopPropagation();
                },
              }),
            ),
          }),
      ],
    })
  );
}
function _n(e) {
  let { device: t } = e;
  return (0, X.jsx)(`div`, {
    className: Zt,
    children: N(vn(t), ke(t.first_seen.time) + ` @ ` + De(t.first_seen.time)),
  });
}
function vn(e) {
  let t = e.authentication_type,
    n = e.auth_type;
  if (t == 2) return `#authorized_devices_default_qr`;
  if (e.effective_token_state == 5)
    return `#authorized_devices_remembered_machine`;
  switch (n) {
    case 2:
      return `#authorized_devices_emailcode_password`;
    case 3:
      return `#authorized_devices_devicecode_password`;
    case 4:
    case 5:
      return `#authorized_devices_mobileconf_password`;
    case 6:
      return `#authorized_devices_machinetoken_password`;
    default:
      return `#authorized_devices_default_password`;
  }
}
function yn(e) {
  let { device: t, bHasAuthenticator: n } = e,
    r = t.effective_token_state == 5,
    i = null;
  if (t.platform_type == 2)
    i = r
      ? (0, X.jsx)(I, { className: E(Q, Vt) })
      : (0, X.jsx)(Ce, { className: Q });
  else if (t.platform_type == 4) i = (0, X.jsx)(Ae, { className: Q });
  else if (
    t.platform_type == 1 &&
    (t.gaming_device_type === 544 ||
      t.gaming_device_type == 545 ||
      t.gaming_device_type == 541)
  )
    i = r
      ? (0, X.jsx)(ie, { className: E(Q, Vt) })
      : (0, X.jsx)(L, { className: Q });
  else
    switch (t.os_platform) {
      case m.k_EPlatformTypeWin32:
      case m.k_EPlatformTypeWin64:
      case m.k_EPlatformTypeOSX:
        i = r
          ? (0, X.jsx)(_e, { className: E(Q, Vt) })
          : (0, X.jsx)(B, { className: Q });
        break;
      case m.k_EPlatformTypeAndroid32:
      case m.k_EPlatformTypeAndroid64:
      case m.k_EPlatformTypeLinux32:
      case m.k_EPlatformTypeLinux64:
        i = (0, X.jsx)(Se, { className: Q });
        break;
      case m.k_EPlatformTypeIOS32:
      case m.k_EPlatformTypeIOS64:
        i = (0, X.jsx)(Se, { className: Q });
    }
  return n
    ? (0, X.jsxs)(`div`, {
        className: rn,
        children: [i, (0, X.jsx)(`img`, { src: Pt, className: an })],
      })
    : i;
}
function bn(e) {
  if (e.platform_type == 2) {
    let t = new It.UAParser(e.token_description).getResult();
    return t.browser.name && t.os.name
      ? t.browser.name == `WebKit`
        ? t.os.name
        : N(
            `#accountpreferences_authorized_devices_browser_on_os`,
            t.browser.name,
            t.os.name,
          )
      : N(`#accountpreferences_authorized_devices_browser_unmatched`);
  }
  return e.token_description;
}
function xn(e) {
  let t = e.last_seen ?? e.first_seen;
  if (t) {
    if (t.country && !je(D.EREALM))
      return {
        location: `${t.city ? t.city + `, ` : ``}${t.country}`,
        country: t.country,
      };
    if (t.city) return { location: t.city, country: t.country };
  }
  return {
    location: N(`#accountpreferences_authorized_devices_loc_unknown`),
    country: ``,
  };
}
function Sn(e) {
  let { device: t } = e;
  switch (t.platform_type) {
    case 3:
      return N(`#accountpreferences_authorized_devices_type_mobile`);
    case 1:
      return t.gaming_device_type === 544
        ? N(`#accountpreferences_authorized_devices_type_steamdeck`)
        : t.gaming_device_type == 545
          ? N(`#accountpreferences_authorized_devices_type_legiongos`)
          : t.gaming_device_type == 541
            ? N(`#accountpreferences_authorized_devices_type_steamos`)
            : N(`#accountpreferences_authorized_devices_type_desktop`);
    case 2:
      return N(`#accountpreferences_authorized_devices_type_browser`);
    case 4:
      return N(`#accountpreferences_authorized_devices_type_pat`);
    default:
      return N(`#accountpreferences_authorized_devices_type_unknown`);
  }
}
function Cn(e) {
  let { closeModal: t } = e;
  return (0, X.jsx)(k, {
    onEscKeypress: t,
    children: (0, X.jsxs)(ye, {
      children: [
        (0, X.jsx)(Ee, {
          children: N(`#authorized_devices_deauthorize_title`),
        }),
        (0, X.jsxs)(Te, {
          children: [
            (0, X.jsx)(ve, {
              children: N(`#authorized_devices_deauthorize_msg`),
            }),
            (0, X.jsx)(he, {
              children: (0, X.jsx)(ge, {
                strOKText: N(`#authorized_devices_deauthorize_proceed`),
                onOK: async () => {
                  let e = new FormData();
                  (e.set(`action`, `deauthorize`),
                    e.set(`sessionid`, P()),
                    await Fe.default.post(
                      D.STORE_BASE_URL + `twofactor/manage_action`,
                      e,
                    ));
                  let t = document.createElement(`form`);
                  ((t.method = `POST`),
                    (t.action = D.STORE_BASE_URL + `logout`));
                  let n = document.createElement(`input`);
                  ((n.type = `hidden`),
                    (n.name = `sessionid`),
                    (n.value = P()),
                    t.appendChild(n),
                    document.body.appendChild(t),
                    t.submit());
                },
                onCancel: t,
              }),
            }),
          ],
        }),
      ],
    }),
  });
}
var wn = `jUbJDWS4KbM-`,
  Tn = `_0KS5vxiuuas-`,
  En = `RKNvgkD9-fw-`,
  Dn = `fYndRKZmMkc-`,
  On = `h8-4lFF5M58-`,
  kn = `xGrGbCIFdZU-`,
  An = `_5P46ZCZGTXo-`,
  jn = `-NSP4bX00mY-`,
  Mn = `FDb0NIXOm0A-`,
  Nn = `FdmRCehAGYI-`,
  Pn = `TJDzvw9F008-`,
  Fn = `UdRjmwOXHfE-`,
  In = `M0mNJBjOgYk-`,
  Ln = `_9fLN420LJa4-`,
  Rn = `_1v5wNzaTsw8-`,
  zn = `q-crQp6szwI-`,
  Bn = `n8evf-z8Ij8-`,
  Vn = `mTLl2oNfUQ4-`,
  Hn = `wiKtgWcwiPk-`,
  Un = `_5Uqj-ZJajHU-`,
  Wn = `kzUM4acS-oo-`,
  Gn = `Ik-mDI6yuZA-`,
  Kn = `_8k8bd7Cwz7o-`,
  qn = `_7-ZGCcZvb7s-`,
  Jn = `S--CyhEr6Jk-`;
function Yn() {
  if (!D.IN_MOBILE_WEBVIEW) return !1;
  let e = /(\d+)\.(\d+)/.exec(ne(te) ?? ``);
  if (!e) return !0;
  let t = Number(e[1]),
    n = Number(e[2]);
  return t < 3 || (t == 3 && n < 11);
}
function Xn(e) {
  return (0, X.jsxs)(`div`, {
    children: [(0, X.jsx)(Zn, {}), (0, X.jsx)(cn, {})],
  });
}
function Zn(e) {
  let t = D.HELP_BASE_URL + `faqs/view/7EFD-3CAE-64D3-1C31`,
    n = Z.Get(),
    r = n.GetTwoFactorStatus()?.steamguard_scheme == 2;
  return (0, X.jsxs)(X.Fragment, {
    children: [
      (0, X.jsx)(`div`, {
        className: `account_header_line`,
        children: (0, X.jsxs)(`div`, {
          children: [
            (0, X.jsx)(ae, { className: wn }),
            N(`#youraccount_account_security`),
          ],
        }),
      }),
      (0, X.jsxs)(`div`, {
        className: E(Tn, `account_settings_container`),
        children: [
          (0, X.jsx)(`div`, {
            children: R(
              `#accountpreferences_account_security_description`,
              (0, X.jsx)(M, { target: `_blank`, href: t }),
            ),
          }),
          r
            ? (0, X.jsx)(Qn, {
                msgTwoFactorStatus: n.GetTwoFactorStatus(),
                strFaqUrl: t,
              })
            : (0, X.jsx)($n, { strFaqUrl: t }),
          (0, X.jsxs)(`div`, {
            className: En,
            children: [
              (0, X.jsx)(tr, {}),
              (0, X.jsx)(`div`, { className: Dn }),
              (0, X.jsx)(rr, {}),
              (0, X.jsx)(nr, { msgTwoFactorStatus: n.GetTwoFactorStatus() }),
              r && (0, X.jsx)(ir, {}),
            ],
          }),
        ],
      }),
    ],
  });
}
function Qn(e) {
  let { msgTwoFactorStatus: t, strFaqUrl: n } = e,
    r = Z.Get(),
    i = un(r),
    a = dn(),
    o = [...(r.GetActiveDevices() ?? []), ...(r.GetActiveDevices() ?? [])],
    s = null;
  return (
    t?.last_seen_auth_token_id &&
      ((s = o.find((e) => e.token_id === t.last_seen_auth_token_id)),
      a?.length > 0 && s?.token_id),
    (0, X.jsxs)(`div`, {
      children: [
        (0, X.jsxs)(`div`, {
          className: Mn,
          children: [
            (0, X.jsx)(`img`, { className: Pn, src: Pt }),
            (0, X.jsx)(`div`, {
              className: Nn,
              children: N(`#accountpreferences_account_security_steamguard`),
            }),
            (0, X.jsx)(`div`, {
              className: Fn,
              children: (0, X.jsx)(M, {
                href: D.STORE_BASE_URL + `twofactor/remove?step=promptdevice`,
                children: N(
                  `#accountpreferences_account_security_steamguard_remove`,
                ),
              }),
            }),
          ],
        }),
        (0, X.jsxs)(`div`, {
          className: In,
          children: [
            !!s &&
              (0, X.jsxs)(X.Fragment, {
                children: [
                  (0, X.jsx)(pn, {
                    className: `-jL8shO-BT4-`,
                    device: s,
                    strActiveCountry: i,
                    msgTwoFactorStatus: t,
                    bShowAuthenticatorActivity: !0,
                  }),
                  (0, X.jsx)(`div`, { className: `fYndRKZmMkc-` }),
                ],
              }),
            (0, X.jsxs)(`div`, {
              className: Ln,
              children: [
                (0, X.jsx)($, {
                  strLabel: N(`#accountpreferences_account_security_move`),
                  href: D.HELP_BASE_URL + `faqs/view/29A9-9EEE-09F0-75F9`,
                }),
                (0, X.jsx)($, {
                  strLabel: N(`#accountpreferences_account_security_help_lost`),
                  href: D.STORE_BASE_URL + `twofactor/remove?step=promptdevice`,
                }),
                (0, X.jsx)(`div`, {
                  className: Rn,
                  children: (0, X.jsx)(M, {
                    href: n,
                    target: `_blank`,
                    children: N(
                      `#accountpreferences_account_security_view_faq`,
                    ),
                  }),
                }),
              ],
            }),
          ],
        }),
      ],
    })
  );
}
function $n(e) {
  let { strFaqUrl: t } = e,
    n = Z.Get().GetLatestAndroidAppVersion();
  return (0, X.jsxs)(`div`, {
    className: zn,
    children: [
      (0, X.jsxs)(`div`, {
        className: Mn,
        children: [
          (0, X.jsx)(`img`, { className: Pn, src: Nt }),
          (0, X.jsx)(`div`, {
            className: Nn,
            children: N(`#accountpreferences_account_security_no_steamguard`),
          }),
        ],
      }),
      (0, X.jsx)(`div`, { className: Dn }),
      (0, X.jsxs)(`div`, {
        className: Bn,
        children: [
          (0, X.jsxs)(`div`, {
            className: Un,
            children: [
              (0, X.jsxs)(`div`, {
                className: Vn,
                children: [
                  (0, X.jsx)(`div`, {
                    className: Hn,
                    children: R(
                      `#accountpreferences_account_security_get_app`,
                      (0, X.jsx)(M, {
                        href: D.STORE_BASE_URL + `mobile#mobile_section`,
                      }),
                    ),
                  }),
                  (0, X.jsx)(`div`, {
                    children: N(`#accountpreferences_account_security_scan_qr`),
                  }),
                ],
              }),
              (0, X.jsx)(`img`, { src: Ft, className: Wn }),
            ],
          }),
          (0, X.jsxs)(`div`, {
            className: Gn,
            children: [
              (0, X.jsx)(`div`, {
                children: N(
                  `#accountpreferences_account_security_mobile_os_reqs`,
                ),
              }),
              (0, X.jsxs)(`div`, {
                className: Kn,
                children: [
                  (0, X.jsx)(M, {
                    href: `https://itunes.apple.com/us/app/steam-mobile/id495369748`,
                    rel: `noopener`,
                    target: `_blank`,
                    children: (0, X.jsx)(f, {
                      srcs: er(
                        D.IMG_URL +
                          `mobile/localizedimages/appleappstore/apple_store_`,
                        `.png`,
                      ),
                      className: qn,
                    }),
                  }),
                  (0, X.jsx)(M, {
                    href: `https://play.google.com/store/apps/details?id=com.valvesoftware.android.steam.community`,
                    rel: `noopener`,
                    target: `_blank`,
                    children: (0, X.jsx)(f, {
                      srcs: er(
                        D.IMG_URL +
                          `mobile/localizedimages/googleplaystore/google_play_store_`,
                        `.png`,
                      ),
                      className: Jn,
                    }),
                  }),
                ],
              }),
              (0, X.jsx)(`div`, {
                children: R(
                  `#accountpreferences_account_security_apk_download`,
                  (0, X.jsx)(`a`, {
                    href: `https://media.steampowered.com/apps/steam-android/steam-${n}.apk`,
                  }),
                ),
              }),
              (0, X.jsx)(`div`, {
                children: (0, X.jsx)(`a`, {
                  href: t,
                  target: `_blank`,
                  children: N(
                    `#accountpreferences_account_security_mobile_faq`,
                  ),
                }),
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
function er(e, t) {
  let n = be.GetLanguageFallback(D.LANGUAGE),
    r = [e + D.LANGUAGE + t];
  return (D.LANGUAGE != n && r.push(e + n + t), r);
}
function tr(e) {
  let t = Z.Get(),
    n = Yn();
  return (0, X.jsxs)(`div`, {
    className: On,
    children: [
      (0, X.jsx)(ar, {
        strLabel: N(`#accountpreferences_account_security_account_name`),
        strText: t.GetAccountName(),
      }),
      (0, X.jsx)($, {
        strLabel: N(`#accountpreferences_account_security_change_pass`),
        href:
          D.HELP_BASE_URL + `wizard/HelpChangePassword?redir=store/account/`,
        target: n ? `_blank` : void 0,
      }),
    ],
  });
}
function nr(e) {
  let { msgTwoFactorStatus: t } = e,
    n = Z.Get(),
    r = t.email_validated,
    i = t.steamguard_scheme == 1,
    a = Yn();
  return (0, X.jsxs)(`div`, {
    className: On,
    children: [
      (0, X.jsx)(ar, {
        strLabel: N(`#accountpreferences_account_security_email`),
        strText: n.GetEmailAddress(),
      }),
      (0, X.jsx)(ar, {
        strLabel: N(`#accountpreferences_account_security_email_status`),
        strText: N(
          r ? `#youraccount_email_verified` : `#youraccount_email_unverified`,
        ),
      }),
      i &&
        (0, X.jsx)(ar, {
          strLabel: N(`#accountpreferences_account_security_verification`),
          strText: N(`#accountpreferences_account_security_via_email`),
        }),
      (0, X.jsxs)(`div`, {
        className: kn,
        children: [
          (0, X.jsx)($, {
            strLabel: N(`#accountpreferences_account_security_change_email`),
            href:
              D.HELP_BASE_URL + `wizard/HelpChangeEmail?redir=store/account/`,
            target: a ? `_blank` : void 0,
          }),
          i &&
            (0, X.jsx)($, {
              strLabel: N(
                `#accountpreferences_account_security_remove_email_guard`,
              ),
              href: D.STORE_BASE_URL + `twofactor/manage`,
            }),
        ],
      }),
    ],
  });
}
function rr(e) {
  let t = Z.Get(),
    n = N(`#accountpreferences_account_security_phone_none`);
  return (
    t.GetPhoneHint() &&
      (n = N(
        `#accountpreferences_account_security_phone_hint`,
        t.GetPhoneHint(),
      )),
    (0, X.jsxs)(`div`, {
      className: On,
      children: [
        (0, X.jsx)(ar, {
          strLabel: N(`#accountpreferences_account_security_phone`),
          strText: n,
        }),
        (0, X.jsx)($, {
          strLabel: N(`#accountpreferences_account_security_manage_phone`),
          href: D.STORE_BASE_URL + `phone/manage`,
        }),
      ],
    })
  );
}
function ir(e) {
  return (0, X.jsxs)(`div`, {
    className: On,
    children: [
      (0, X.jsx)(ar, {
        strLabel: N(`#accountpreferences_account_security_backup_codes`),
      }),
      (0, X.jsx)($, {
        strLabel: N(`#accountpreferences_account_security_get_backup_codes`),
        href: D.STORE_BASE_URL + `twofactor/emergency_codes`,
      }),
    ],
  });
}
function ar(e) {
  let { strLabel: t, strText: n } = e;
  return (0, X.jsxs)(`div`, {
    children: [
      (0, X.jsx)(`span`, { className: An, children: t }),
      !!n && (0, X.jsx)(`span`, { children: n }),
    ],
  });
}
function $(e) {
  let { strLabel: t, href: n, target: r } = e;
  return (0, X.jsx)(`div`, {
    children: (0, X.jsx)(M, { className: jn, href: n, target: r, children: t }),
  });
}
var or = U.lazy(() =>
    fe(
      () => import(`./chunk~25b8cff72c.js`),
      __vite__mapDeps([
        0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19,
        20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37,
        38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55,
        56, 57, 58,
      ]),
      import.meta.url,
    ),
  ),
  sr = {
    CookieSettings: () => `/cookiepreferences`,
    FamilyManagement: () => `/familymanagement`,
    SecurityDevices: () => `/authorizeddevices`,
    PlaytestInvites: () => `/playtestinvites`,
    Playtests: () => `/playtests`,
  },
  cr = (e) => {
    let t = e.match.url,
      n = sr;
    return (
      lr(),
      (0, X.jsxs)(r, {
        children: [
          (0, X.jsx)(o, {
            path: `${t}${n.CookieSettings()}`,
            render: () =>
              (0, X.jsx)(b, {
                config: { "cookie-preferences": () => (0, X.jsx)(it, {}) },
              }),
          }),
          (0, X.jsx)(o, {
            path: `${t}${n.FamilyManagement()}`,
            render: () =>
              (0, X.jsx)(b, {
                config: { "family-management": () => (0, X.jsx)(or, {}) },
              }),
          }),
          (0, X.jsx)(o, {
            path: `${t}${n.SecurityDevices()}`,
            render: () =>
              (0, X.jsx)(b, {
                config: { "security-devices": () => (0, X.jsx)(Xn, {}) },
              }),
          }),
          (0, X.jsx)(o, {
            path: `${t}${n.PlaytestInvites()}`,
            render: () =>
              (0, X.jsx)(b, {
                config: {
                  "playtest-invites": () =>
                    (0, X.jsx)(Ct, { bShowPlaytestOverview: !0 }),
                },
              }),
          }),
          (0, X.jsx)(o, {
            path: `${t}${n.Playtests()}`,
            render: () =>
              (0, X.jsx)(b, {
                config: { playtests: (e) => (0, X.jsx)(Mt, { ...e }) },
              }),
          }),
        ],
      })
    );
  };
function lr() {
  let { hash: e } = n();
  (0, U.useEffect)(() => {
    if (e && e.length > 1) {
      let t = e.replace(`#`, ``),
        n = document.getElementById(t);
      n && n.scrollIntoView();
    }
  }, [e]);
}
export { sr as AccountPreferencesRoutes, cr as default };
