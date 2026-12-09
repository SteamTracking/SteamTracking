/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import {
  N as e,
  Qt as t,
  St as n,
  W as r,
  cn as i,
  kt as a,
  rt as o,
  yt as s,
} from "./chunk~de7f2df91c.js";
import { t as c } from "./chunk~25a6634263.js";
import { a as l, t as u } from "./chunk~d9c3dab17a.js";
import { t as d } from "./chunk~4571d27d07.js";
var f = i(d(), 1);
t();
function p(e) {
  try {
    if (!e || typeof e != `string`) return null;
    let t = e.split(`.`);
    if (t.length !== 3) return null;
    let [n, r] = t,
      i = _(n),
      a = _(r);
    return !i || !a ? null : { header: JSON.parse(i), body: JSON.parse(a) };
  } catch (e) {
    return (
      console.error(`Exception while attempting to decode token: "${e}"`), null
    );
  }
}
function m(e) {
  return e ? e.body.exp : 0;
}
function h(e) {
  return e ? e.body.nbf || e.body.iat : 0;
}
function g(e) {
  let t = m(e),
    n = h(e),
    r = 900,
    i = t - n;
  return (i < 1350 && (r = i <= 60 ? 0 : 60), m(e) - r < Date.now() / 1e3);
}
function _(e) {
  return atob(e.replace(/-/g, `+`).replace(/_/g, `/`));
}
var v = class {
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
      (this.m_bJWTToken = p(t) != null),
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
    let i = u(l);
    i && /[0-9]+/g.test(i) && (this.m_strSpoofedSteamID = i);
  }
  WaitUntilLoggedOn() {
    return Promise.resolve();
  }
  GetServerRTime32() {
    return Number(new Date());
  }
  get steamid() {
    return new c();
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
  async SendMsgAndAwaitResponse(e, t, r, i, a) {
    let o,
      c = 0;
    try {
      if (this.m_bJWTToken && e.bSendAuth && this.m_webApiAccessToken) {
        let e = Date.now() / 1e3;
        this.m_refreshAccessTokenPromise
          ? await this.m_refreshAccessTokenPromise
          : (window.bForceTokenRefresh ||
              (this.m_fnRequestNewAccessToken &&
                e - this.m_dtLastExpireCheck > 60)) &&
            ((this.m_dtLastExpireCheck = e),
            g(p(this.m_webApiAccessToken)) &&
              (await this.AttemptTokenRefresh()));
      }
      let l = await this.Send(e, t, r, a);
      if (((c = l.status), c == 200)) {
        if (
          ((o = s.Init(i, 147)),
          l.headers &&
            (l.headers.get(`x-eresult`) &&
              o.Hdr().set_eresult(parseInt(l.headers.get(`x-eresult`))),
            l.headers.get(`x-error_message`) &&
              o.Hdr().set_error_message(l.headers.get(`x-error_message`))),
          this.m_bJsonMode)
        )
          o.SetBodyJSON(await l.json());
        else {
          let e = new n(await l.arrayBuffer());
          o.ReadBodyFromBuffer(i, e);
        }
      }
    } catch {}
    let l = c === 401;
    if (!o) {
      let e = l ? `Unauthorized` : void 0,
        t = c === 429 ? 84 : 2;
      o = this.CreateFailedMsgProtobuf(i, 3, t, e);
    }
    return (
      l &&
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
      o = n.SerializeBody(),
      s = f.fromByteArray(o),
      c = r.eWebAPIKeyRequirement,
      l = r.ePrivilege == 0 && c == 1,
      u = {},
      d = new URLSearchParams();
    if (
      (!e.bSendAuth &&
        c != 1 &&
        console.error(
          `Attempting to invoke service ${t} without auth, but auth is required.`,
        ),
      e.bSendAuth && !l)
    ) {
      let e = `${t} was called over WebAPI with auth`;
      (console.warn(e),
        a().ReportError(Error(e), { bIncludeMessageInIdentifier: !0 }));
    }
    if (
      (this.m_webApiAccessToken &&
        e.bSendAuth &&
        !l &&
        (d.append(`access_token`, this.m_webApiAccessToken),
        this.m_strSpoofedSteamID &&
          d.append(`spoof_steamid`, this.m_strSpoofedSteamID)),
      r.bConstMethod)
    )
      return (
        typeof self < `u` && self.origin && d.append(`origin`, self.origin),
        this.m_bJsonMode
          ? d.append(`input_json`, JSON.stringify(n.Body().toObject()))
          : d.append(`input_protobuf_encoded`, s),
        fetch(`${i}?${d.toString()}`, u)
      );
    {
      let e = new FormData();
      return (
        this.m_bJsonMode
          ? e.append(`input_json`, JSON.stringify(n.Body().toObject()))
          : e.append(`input_protobuf_encoded`, s),
        fetch(`${i}?${d.toString()}`, { ...u, method: `POST`, body: e })
      );
    }
  }
  CreateWebAPIURL(e) {
    let t = e.match(/([^.]+)\.(.+)#(\d+)/);
    if (!t || t.length != 4) throw `Invalid service name: ${e}`;
    return `${this.m_strWebAPIBaseURL}I${t[1]}Service/${t[2]}/v${t[3]}`;
  }
  CreateFailedMsgProtobuf(e, t, n, r) {
    let i = s.Init(e);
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
function y(e, t) {
  return !!e && (e.includes(`all`) || e.includes(t));
}
async function b() {
  try {
    let e = await fetch(`${r.LOGIN_BASE_URL}jwt/ajaxrefresh`, {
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
var x = class {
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
    return y(e.rgBrowserAPISites, this.m_strSiteName);
  }
  BEnsureLoginCookieRefreshed() {
    return (
      (this.m_refreshLoginCookiePromise ??= b().finally(() => {
        this.m_refreshLoginCookiePromise = void 0;
      })),
      this.m_refreshLoginCookiePromise
    );
  }
  async SendMsgOnce(e, t, r, i, a) {
    let o,
      c = 0;
    try {
      let l = await this.Send(e, t, r, a);
      if (((c = l.status), c == 200)) {
        ((o = s.Init(i, 147)),
          l.headers &&
            (l.headers.get(`x-eresult`) &&
              o.Hdr().set_eresult(parseInt(l.headers.get(`x-eresult`))),
            l.headers.get(`x-error_message`) &&
              o.Hdr().set_error_message(l.headers.get(`x-error_message`))));
        let e = new n(await l.arrayBuffer());
        o.ReadBodyFromBuffer(i, e);
      }
    } catch {}
    let l = c === 401;
    if (!o) {
      let e = l ? `Unauthorized` : void 0;
      o = this.CreateFailedMsgProtobuf(i, 3, e);
    }
    return { msgResult: o, status: c };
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
        l.append(`input_protobuf_encoded`, f.fromByteArray(a)),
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
    let r = s.Init(e);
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
function S(t) {
  let n = e();
  return n && n === o.STORE_CHECKOUT_BASE_URL ? new x(t, `checkout`) : new x(t);
}
export { x as n, v as r, S as t };
