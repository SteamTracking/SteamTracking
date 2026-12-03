/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import {
  Gt as e,
  Jt as t,
  Kt as n,
  N as r,
  Qt as i,
  St as a,
  W as o,
  Wt as s,
  Xt as c,
  Yt as l,
  Zt as u,
  bt as d,
  cn as f,
  kt as p,
  qt as m,
  rt as h,
  yt as g,
} from "./chunk~de7f2df91c.js";
import { t as _ } from "./chunk~25a6634263.js";
import { t as v } from "./chunk~4571d27d07.js";
var y = f(i(), 1),
  b = class r extends y.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.version || s(r.M()),
        y.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            version: { n: 1, br: m.readEnum, bw: u.writeEnum },
            preference_state: { n: 2, br: m.readEnum, bw: u.writeEnum },
            content_customization: { n: 3, c: x },
            valve_analytics: { n: 4, c: S },
            third_party_analytics: { n: 5, c: C },
            third_party_content: { n: 6, c: w },
            utm_enabled: { n: 7, d: !0, br: m.readBool, bw: u.writeBool },
          },
        }),
        r.sm_m
      );
    }
    static MBF() {
      return ((r.sm_mbf ||= t(r.M())), r.sm_mbf);
    }
    toObject(e = !1) {
      return r.toObject(e, this);
    }
    static toObject(e, t) {
      return c(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new y.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new y.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      l(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new y.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CAccountPrivacyCookiePreferences`;
    }
  },
  x = class r extends y.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.recentapps || s(r.M()),
        y.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: { recentapps: { n: 1, br: m.readBool, bw: u.writeBool } },
        }),
        r.sm_m
      );
    }
    static MBF() {
      return ((r.sm_mbf ||= t(r.M())), r.sm_mbf);
    }
    toObject(e = !1) {
      return r.toObject(e, this);
    }
    static toObject(e, t) {
      return c(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new y.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new y.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      l(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new y.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CAccountPrivacyCookiePreferences_ContentCustomization`;
    }
  },
  S = class r extends y.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.product_impressions_tracking || s(r.M()),
        y.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            product_impressions_tracking: {
              n: 1,
              br: m.readBool,
              bw: u.writeBool,
            },
          },
        }),
        r.sm_m
      );
    }
    static MBF() {
      return ((r.sm_mbf ||= t(r.M())), r.sm_mbf);
    }
    toObject(e = !1) {
      return r.toObject(e, this);
    }
    static toObject(e, t) {
      return c(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new y.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new y.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      l(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new y.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CAccountPrivacyCookiePreferences_ValveAnalytics`;
    }
  },
  C = class r extends y.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.google_analytics || s(r.M()),
        y.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            google_analytics: { n: 1, br: m.readBool, bw: u.writeBool },
          },
        }),
        r.sm_m
      );
    }
    static MBF() {
      return ((r.sm_mbf ||= t(r.M())), r.sm_mbf);
    }
    toObject(e = !1) {
      return r.toObject(e, this);
    }
    static toObject(e, t) {
      return c(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new y.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new y.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      l(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new y.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CAccountPrivacyCookiePreferences_ThirdPartyAnalytics`;
    }
  },
  w = class r extends y.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.youtube || s(r.M()),
        y.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            youtube: { n: 1, br: m.readBool, bw: u.writeBool },
            vimeo: { n: 2, br: m.readBool, bw: u.writeBool },
            sketchfab: { n: 3, br: m.readBool, bw: u.writeBool },
            twitter: { n: 4, br: m.readBool, bw: u.writeBool },
          },
        }),
        r.sm_m
      );
    }
    static MBF() {
      return ((r.sm_mbf ||= t(r.M())), r.sm_mbf);
    }
    toObject(e = !1) {
      return r.toObject(e, this);
    }
    static toObject(e, t) {
      return c(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new y.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new y.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      l(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new y.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CAccountPrivacyCookiePreferences_ThirdPartyContent`;
    }
  },
  T = class e extends y.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), y.Message.initialize(this, e, 0, -1, void 0, null));
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(e, t) {
      return e ? { $jspbMessageInstance: t } : {};
    }
    static fromObject(t) {
      return new e();
    }
    static deserializeBinary(t) {
      let n = new y.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new y.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new y.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CAccountPrivacy_GetCookiePreferences_Request`;
    }
  },
  E = class r extends y.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.preferences || s(r.M()),
        y.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= { proto: r, fields: { preferences: { n: 1, c: b } } }),
        r.sm_m
      );
    }
    static MBF() {
      return ((r.sm_mbf ||= t(r.M())), r.sm_mbf);
    }
    toObject(e = !1) {
      return r.toObject(e, this);
    }
    static toObject(e, t) {
      return c(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new y.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new y.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      l(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new y.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CAccountPrivacy_GetCookiePreferences_Response`;
    }
  },
  D;
(function (e) {
  function t(e, t, n) {
    return e.SendMsg(`AccountPrivacy.GetCookiePreferences#1`, d(T, t, n), E, {
      bConstMethod: !0,
      ePrivilege: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  e.GetCookiePreferences = t;
})((D ||= {}));
var O = {
    name: `cookieSettings`,
    options: {
      secure: !0,
      httpOnly: !1,
      path: `/`,
      sameSite: `none`,
      maxAge: 31536e6,
    },
    preferenceControls: { isTechnicallyNecessary: !0 },
  },
  k = {
    name: `sessionid`,
    options: { secure: !0, path: `/`, sameSite: `none` },
    preferenceControls: { isTechnicallyNecessary: !0 },
  },
  A = {
    name: `shoppingCartGID`,
    options: { path: `/`, secure: !0, maxAge: 6048e5 },
    preferenceControls: { isTechnicallyNecessary: !0 },
  },
  j = {
    name: `steamLoginSpoofSteamID`,
    options: { path: `/`, secure: !0 },
    preferenceControls: { isTechnicallyNecessary: !0 },
  };
function M(e) {
  if (!(`document` in globalThis) || !document.cookie) return;
  let t = document.cookie.match(`(^|; )` + e.name + `=([^;]*)`);
  if (t && t[2]) return decodeURIComponent(t[2]);
}
var N = f(v(), 1);
function P(e) {
  try {
    if (!e || typeof e != `string`) return null;
    let t = e.split(`.`);
    if (t.length !== 3) return null;
    let [n, r] = t,
      i = R(n),
      a = R(r);
    return !i || !a ? null : { header: JSON.parse(i), body: JSON.parse(a) };
  } catch (e) {
    return (
      console.error(`Exception while attempting to decode token: "${e}"`), null
    );
  }
}
function F(e) {
  return e ? e.body.exp : 0;
}
function I(e) {
  return e ? e.body.nbf || e.body.iat : 0;
}
function L(e) {
  let t = F(e),
    n = I(e),
    r = 900,
    i = t - n;
  return (i < 1350 && (r = i <= 60 ? 0 : 60), F(e) - r < Date.now() / 1e3);
}
function R(e) {
  return atob(e.replace(/-/g, `+`).replace(/_/g, `/`));
}
var z = class {
  m_ServiceTransport;
  m_AnonymousServiceTransport;
  m_strWebAPIBaseURL;
  m_webApiAccessToken = ``;
  m_bJsonMode = !1;
  m_bJWTToken = !1;
  m_fnRequestNewAccessToken;
  m_refreshAccessTokenPromise;
  m_dtLastExpireCheck = 0;
  m_strSpoofedSteamID = ``;
  constructor(e, t = ``, n = !1, r) {
    ((this.m_strWebAPIBaseURL = e),
      (this.m_webApiAccessToken = t),
      (this.m_bJsonMode = n),
      (this.m_fnRequestNewAccessToken = r),
      (this.m_bJWTToken = P(t) != null),
      (this.m_ServiceTransport = {
        SendMsg: this.SendMsgAndAwaitResponse.bind(this, { bSendAuth: !0 }),
        SendNotification: this.SendNotification.bind(this, { bSendAuth: !0 }),
        MakeReady: this.MakeReady.bind(this),
      }),
      (this.m_AnonymousServiceTransport = {
        SendMsg: this.SendMsgAndAwaitResponse.bind(this, { bSendAuth: !1 }),
        SendNotification: this.SendNotification.bind(this, { bSendAuth: !1 }),
        MakeReady: this.MakeReady.bind(this),
      }));
    let i = M(j);
    i && /[0-9]+/g.test(i) && (this.m_strSpoofedSteamID = i);
  }
  WaitUntilLoggedOn() {
    return Promise.resolve();
  }
  GetServerRTime32() {
    return Number(new Date());
  }
  get steamid() {
    return new _();
  }
  RTime32ToDate(e) {
    return new Date(e * 1e3);
  }
  MakeReady() {
    return Promise.resolve({ result: 1, message: `ready` });
  }
  GetServiceTransport() {
    return this.m_ServiceTransport;
  }
  GetWebAPIAccessToken() {
    return this.m_webApiAccessToken;
  }
  GetAnonymousServiceTransport() {
    return this.m_AnonymousServiceTransport;
  }
  async SendMsgAndAwaitResponse(e, t, n, r, i) {
    let o,
      s = 0;
    try {
      if (this.m_bJWTToken && e.bSendAuth && this.m_webApiAccessToken) {
        let e = Date.now() / 1e3;
        this.m_refreshAccessTokenPromise
          ? await this.m_refreshAccessTokenPromise
          : (window.bForceTokenRefresh ||
              (this.m_fnRequestNewAccessToken &&
                e - this.m_dtLastExpireCheck > 60)) &&
            ((this.m_dtLastExpireCheck = e),
            L(P(this.m_webApiAccessToken)) &&
              (await this.AttemptTokenRefresh()));
      }
      let c = await this.Send(e, t, n, i);
      if (((s = c.status), s == 200)) {
        if (
          ((o = g.Init(r, 147)),
          c.headers &&
            (c.headers.get(`x-eresult`) &&
              o.Hdr().set_eresult(parseInt(c.headers.get(`x-eresult`))),
            c.headers.get(`x-error_message`) &&
              o.Hdr().set_error_message(c.headers.get(`x-error_message`))),
          this.m_bJsonMode)
        )
          o.SetBodyJSON(await c.json());
        else {
          let e = new a(await c.arrayBuffer());
          o.ReadBodyFromBuffer(r, e);
        }
      }
    } catch {}
    let c = s === 401;
    if (!o) {
      let e = c ? `Unauthorized` : void 0,
        t = s === 429 ? 84 : 2;
      o = this.CreateFailedMsgProtobuf(r, 3, t, e);
    }
    return (
      c &&
        !this.m_refreshAccessTokenPromise &&
        this.m_bJWTToken &&
        e.bSendAuth &&
        this.m_fnRequestNewAccessToken &&
        this.m_webApiAccessToken &&
        (await this.AttemptTokenRefresh()),
      o
    );
  }
  SendNotification(e, t, n, r) {
    return (this.Send(e, t, n, r), !0);
  }
  Send(e, t, n, r) {
    let i = this.CreateWebAPIURL(t),
      a = n.SerializeBody(),
      o = N.fromByteArray(a),
      s = r.eWebAPIKeyRequirement,
      c = r.ePrivilege == 0 && s == 1,
      l = {},
      u = new URLSearchParams();
    if (
      (!e.bSendAuth &&
        s != 1 &&
        console.error(
          `Attempting to invoke service ${t} without auth, but auth is required.`,
        ),
      e.bSendAuth && !c)
    ) {
      let e = `${t} was called over WebAPI with auth`;
      (console.warn(e),
        p().ReportError(Error(e), { bIncludeMessageInIdentifier: !0 }));
    }
    if (
      (this.m_webApiAccessToken &&
        e.bSendAuth &&
        !c &&
        (u.append(`access_token`, this.m_webApiAccessToken),
        this.m_strSpoofedSteamID &&
          u.append(`spoof_steamid`, this.m_strSpoofedSteamID)),
      r.bConstMethod)
    )
      return (
        typeof self < `u` && self.origin && u.append(`origin`, self.origin),
        this.m_bJsonMode
          ? u.append(`input_json`, JSON.stringify(n.Body().toObject()))
          : u.append(`input_protobuf_encoded`, o),
        fetch(`${i}?${u.toString()}`, l)
      );
    {
      let e = new FormData();
      return (
        this.m_bJsonMode
          ? e.append(`input_json`, JSON.stringify(n.Body().toObject()))
          : e.append(`input_protobuf_encoded`, o),
        fetch(`${i}?${u.toString()}`, { ...l, method: `POST`, body: e })
      );
    }
  }
  CreateWebAPIURL(e) {
    let t = e.match(/([^.]+)\.(.+)#(\d+)/);
    if (!t || t.length != 4) throw `Invalid service name: ${e}`;
    return `${this.m_strWebAPIBaseURL}I${t[1]}Service/${t[2]}/v${t[3]}`;
  }
  CreateFailedMsgProtobuf(e, t, n, r) {
    let i = g.Init(e);
    return (
      i.Hdr().set_eresult(n),
      i.Hdr().set_transport_error(t),
      r && i.Hdr().set_error_message(r),
      i
    );
  }
  async AttemptTokenRefresh() {
    if (this.m_fnRequestNewAccessToken)
      try {
        this.m_refreshAccessTokenPromise = this.m_fnRequestNewAccessToken(
          this.m_webApiAccessToken,
        ).catch(
          (e) => (console.error(`Failed to refresh access token: ${e}`), ``),
        );
        let e = await this.m_refreshAccessTokenPromise;
        e && (this.m_webApiAccessToken = e);
      } catch (e) {
        console.error(`Failed to refresh access token: ${e}`);
      } finally {
        this.m_refreshAccessTokenPromise = void 0;
      }
  }
};
function B(e, t) {
  return !!e && (e.includes(`all`) || e.includes(t));
}
async function V() {
  try {
    let e = await fetch(`${o.LOGIN_BASE_URL}jwt/ajaxrefresh`, {
      method: `POST`,
      credentials: `include`,
      body: new URLSearchParams({ redir: window.location.href }),
    });
    if (!e.ok) return !1;
    let t = await e.json();
    if (!t.success || !t.login_url) return !1;
    let n = new URLSearchParams();
    for (let [e, r] of Object.entries(t))
      typeof r == `string` && n.append(e, r);
    return (
      await fetch(t.login_url, {
        method: `POST`,
        credentials: `include`,
        body: n,
      })
    ).ok;
  } catch {
    return !1;
  }
}
var H = class {
  m_ServiceTransport;
  m_AnonymousServiceTransport;
  m_fallbackInterface;
  m_strSiteName;
  m_refreshLoginCookiePromise;
  constructor(e, t = `partner`) {
    ((this.m_fallbackInterface = e),
      (this.m_strSiteName = t),
      (this.m_ServiceTransport = {
        SendMsg: this.SendMsgAndAwaitResponse.bind(this, { bSendAuth: !0 }),
        SendNotification: this.SendNotification.bind(this, { bSendAuth: !0 }),
        MakeReady: this.MakeReady.bind(this),
      }),
      (this.m_AnonymousServiceTransport = {
        SendMsg: this.SendMsgAndAwaitResponse.bind(this, { bSendAuth: !1 }),
        SendNotification: this.SendNotification.bind(this, { bSendAuth: !1 }),
        MakeReady: this.MakeReady.bind(this),
      }));
  }
  async SendMsgAndAwaitResponse(e, t, n, r, i) {
    if (!this.BCanSendMessageViaBrowserAPI(i)) {
      if (this.m_fallbackInterface)
        return e.bSendAuth
          ? this.m_fallbackInterface?.GetServiceTransport().SendMsg(t, n, r, i)
          : this.m_fallbackInterface
              ?.GetAnonymousServiceTransport()
              .SendMsg(t, n, r, i);
      console.error(`No browserapi version of`, t, `and no fallback`);
    }
    let a = await this.SendMsgOnce(e, t, n, r, i);
    return a.status !== 401 ||
      !e.bSendAuth ||
      !(await this.BEnsureLoginCookieRefreshed())
      ? a.msgResult
      : (await this.SendMsgOnce(e, t, n, r, i)).msgResult;
  }
  BCanSendMessageViaBrowserAPI(e) {
    return B(e.rgBrowserAPISites, this.m_strSiteName);
  }
  BEnsureLoginCookieRefreshed() {
    return (
      (this.m_refreshLoginCookiePromise ??= V().finally(() => {
        this.m_refreshLoginCookiePromise = void 0;
      })),
      this.m_refreshLoginCookiePromise
    );
  }
  async SendMsgOnce(e, t, n, r, i) {
    let o,
      s = 0;
    try {
      let c = await this.Send(e, t, n, i);
      if (((s = c.status), s == 200)) {
        ((o = g.Init(r, 147)),
          c.headers &&
            (c.headers.get(`x-eresult`) &&
              o.Hdr().set_eresult(parseInt(c.headers.get(`x-eresult`))),
            c.headers.get(`x-error_message`) &&
              o.Hdr().set_error_message(c.headers.get(`x-error_message`))));
        let e = new a(await c.arrayBuffer());
        o.ReadBodyFromBuffer(r, e);
      }
    } catch {}
    let c = s === 401;
    if (!o) {
      let e = c ? `Unauthorized` : void 0;
      o = this.CreateFailedMsgProtobuf(r, 3, e);
    }
    return { msgResult: o, status: s };
  }
  SendNotification(e, t, n, r) {
    if (!this.BCanSendMessageViaBrowserAPI(r)) {
      if (this.m_fallbackInterface)
        return e.bSendAuth
          ? this.m_fallbackInterface
              ?.GetServiceTransport()
              .SendNotification(t, n, r)
          : this.m_fallbackInterface
              ?.GetAnonymousServiceTransport()
              .SendNotification(t, n, r);
      console.error(`No browserapi version of`, t, `and no fallback`);
    }
    return (this.SendNotificationAndRetryIfUnauthorized(e, t, n, r), !0);
  }
  async SendNotificationAndRetryIfUnauthorized(e, t, n, r) {
    (await this.Send(e, t, n, r)).status === 401 &&
      e.bSendAuth &&
      (await this.BEnsureLoginCookieRefreshed()) &&
      (await this.Send(e, t, n, r));
  }
  Send(e, t, n, r) {
    let i = this.CreateBrowserAPIURL(t),
      a = n.SerializeBody(),
      o = r.eWebAPIKeyRequirement,
      s = r.ePrivilege == 0 && o == 1,
      c = {
        credentials: `omit`,
        headers: { Accept: `application/octet-stream` },
      },
      l = new URLSearchParams();
    if (
      (!e.bSendAuth &&
        o != 1 &&
        console.error(
          `Attempting to invoke service ${t} without auth, but auth is required.`,
        ),
      e.bSendAuth && !s && (c.credentials = `same-origin`),
      r.bConstMethod)
    )
      return (
        l.append(`input_protobuf_encoded`, N.fromByteArray(a)),
        fetch(`${i}?${l.toString()}`, c)
      );
    {
      let e = new Uint8Array(a.buffer, a.byteOffset, a.byteLength);
      return fetch(i, {
        ...c,
        method: `POST`,
        headers: { ...c.headers, "Content-Type": `application/octet-stream` },
        body: e,
      });
    }
  }
  CreateBrowserAPIURL(e) {
    let t = e.match(/([^.]+)\.(.+)#(\d+)/);
    if (!t || t.length != 4) throw `Invalid service name: ${e}`;
    return `/um/${t[1]}/${t[2]}/`;
  }
  CreateFailedMsgProtobuf(e, t, n) {
    let r = g.Init(e);
    return (
      r.Hdr().set_eresult(2),
      r.Hdr().set_transport_error(t),
      n && r.Hdr().set_error_message(n),
      r
    );
  }
  MakeReady() {
    return Promise.resolve({ result: 1, message: `ready` });
  }
  GetServiceTransport() {
    return this.m_ServiceTransport;
  }
  GetAnonymousServiceTransport() {
    return this.m_AnonymousServiceTransport;
  }
  WaitUntilLoggedOn() {
    return Promise.resolve();
  }
  GetServerRTime32() {
    return Number(new Date());
  }
  RTime32ToDate(e) {
    return new Date(e * 1e3);
  }
};
function U(e) {
  let t = r();
  return t && t === h.STORE_CHECKOUT_BASE_URL ? new H(e, `checkout`) : new H(e);
}
export { O as a, D as c, M as i, H as n, k as o, z as r, A as s, U as t };
