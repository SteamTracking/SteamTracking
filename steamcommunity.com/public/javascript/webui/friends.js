/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/
const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./chunk~a9aae670bb.js",
      "./chunk~f025431ab0.js",
      "./chunk~d3515eca4e.js",
      "./chunk~e464778a03.js",
      "./chunk~0ef0cd2c00.js",
      "./chunk~e868a3b432.js",
      "../../css/webui/chunk~c7675f109e2.css",
      "./chunk~8ef2f32a67.js",
      "./chunk~10c934b72c.js",
      "./chunk~25756a3d72.js",
      "../../css/webui/chunk~bf0dac4a05.css",
      "./chunk~fc8a9e4879.js",
      "../../css/webui/chunk~93346e2e7b.css",
      "../../css/webui/chunk~fb0cc4f3a5.css",
      "./chunk~eee3bbd4cd.js",
      "../../css/webui/chunk~6bd2e40da3.css",
      "../../css/webui/chunk~a9aae670bb.css",
    ]),
) => i.map((i) => d[i]);
/* Third-party software licenses can be found at licenses.txt */
import { i as e, t } from "./chunk~f025431ab0.js";
import { t as n } from "./chunk~0a9efb2121.js";
import {
  Bt as r,
  D as i,
  E as a,
  F as o,
  K as s,
  Lt as c,
  S as l,
  U as u,
  V as d,
  Vn as f,
  Wn as p,
  a as m,
  bn as h,
  en as g,
  in as _,
  jt as v,
  n as y,
  nr as b,
  q as x,
  tn as S,
  xn as C,
  z as w,
  zt as T,
} from "./chunk~d3515eca4e.js";
import { Ll as E, _u as D, p as ee } from "./chunk~e464778a03.js";
import {
  C as te,
  D as O,
  E as k,
  S as A,
  T as j,
  b as M,
  d as ne,
  n as re,
  o as ie,
  r as N,
  t as ae,
  v as oe,
  w as se,
  x as ce,
  y as P,
} from "./chunk~8ef2f32a67.js";
import { l as F, u as le } from "./chunk~0ef0cd2c00.js";
import { o as ue } from "./chunk~10c934b72c.js";
import { Ht as de } from "./chunk~25756a3d72.js";
function fe(e) {
  return `unknown EMsg ( ` + e + ` )`;
}
var I = e(E()),
  pe = class {
    m_bRunOnce = !1;
    m_ClientConnectionCallbacks = new p();
    m_mapServerTypeCallbacks = new Map();
    constructor(e = !1) {
      this.m_bRunOnce = e;
    }
    RunCallbacks(e, ...t) {
      e === void 0
        ? (this.m_ClientConnectionCallbacks.Dispatch(...t),
          this.m_bRunOnce &&
            this.m_ClientConnectionCallbacks.ClearAllCallbacks())
        : this.m_mapServerTypeCallbacks.has(e) &&
          (this.m_mapServerTypeCallbacks.get(e).Dispatch(...t),
          this.m_bRunOnce && this.m_mapServerTypeCallbacks.delete(e));
    }
    RunAllCallbacks(e, ...t) {
      (this.RunCallbacks(void 0, ...t),
        e.forEach((e) => this.RunCallbacks(e, ...t)));
    }
    AddCallback(e, t) {
      let n = this.m_ClientConnectionCallbacks;
      return (
        t !== void 0 &&
          (this.m_mapServerTypeCallbacks.has(t) ||
            this.m_mapServerTypeCallbacks.set(t, new p()),
          (n = this.m_mapServerTypeCallbacks.get(t))),
        n.Register(e)
      );
    }
  };
function me(e, t) {
  return () => {
    try {
      e();
    } catch (e) {
      console.error(`Error in ${t} callback:`, e);
    }
  };
}
function L(e, t) {
  return (...n) => {
    try {
      e(...n);
    } catch (e) {
      console.error(`Error in ${t} callback:`, e);
    }
  };
}
var R = class {
  m_steamid = new F();
  m_bLoggedOn = !1;
  m_bCompletedInitialConnect = !1;
  m_unAccountFlags = 0;
  m_strIPCountry = ``;
  m_strPersonaName = ``;
  m_rtReconnectThrottleStart = 0;
  m_rtReconnectThrottleExpiration = 0;
  m_bConnected = !1;
  m_bConnectionFailed = !1;
  m_ServiceTransport;
  m_onConnect;
  m_setConnectedServers = new Set();
  m_callbacksOnConnectOneTime = new pe(!0);
  m_callbacksOnConnect = new pe();
  m_callbacksOnDisconnect = new pe();
  m_callbacksOnDisconnectOneTime = new pe(!0);
  m_bForceDisconnect = !1;
  m_bPerformedInitialClockAdjustment = !1;
  m_nWallClockDriftMS = 0;
  m_nPerfClockServerMSOffset = new Date().getTime() - performance.now();
  m_messageHandlers = new oe();
  constructor() {
    (s(this),
      (this.m_ServiceTransport = {
        SendMsg: (e, t, n) => (
          (t.GetEMsg() === void 0 || t.GetEMsg() != 9804) && t.SetEMsg(151),
          t.Hdr().set_target_job_name(e),
          this.SendMsgAndAwaitResponse(t, n)
        ),
        SendNotification: (e, t) => (
          (t.GetEMsg() === void 0 || t.GetEMsg() != 9804) && t.SetEMsg(151),
          t.Hdr().set_target_job_name(e),
          this.Send(t)
        ),
        MakeReady: this.MakeReady.bind(this),
      }),
      window &&
        window.addEventListener &&
        window.addEventListener(`unload`, (e) => {
          this.ForceDisconnect();
        }));
  }
  get steamid() {
    return this.m_steamid;
  }
  get logged_on() {
    return this.m_bLoggedOn;
  }
  get persona_name() {
    return this.m_strPersonaName;
  }
  get messageHandlers() {
    return this.m_messageHandlers;
  }
  get rtReconnectThrottleStart() {
    return this.m_rtReconnectThrottleStart;
  }
  get rtReconnectThrottleExpiration() {
    return this.m_rtReconnectThrottleExpiration;
  }
  BDisconnected() {
    return !this.logged_on && this.m_steamid.BIsValid();
  }
  BConnectedToServer(e) {
    return e === void 0 ? this.m_bLoggedOn : this.m_setConnectedServers.has(e);
  }
  get has_completed_initial_connect() {
    return this.m_bCompletedInitialConnect;
  }
  get account_flags() {
    return this.m_unAccountFlags;
  }
  GetServiceTransport() {
    return this.m_ServiceTransport;
  }
  GetAnonymousServiceTransport() {
    return this.m_ServiceTransport;
  }
  MakeReady() {
    return SteamClient.User.Connect();
  }
  RunWhenLoggedOn(e, t) {
    let n = me(e, `RunWhenLoggedOn`);
    this.BConnectedToServer(t)
      ? n()
      : this.m_callbacksOnConnectOneTime.AddCallback(n, t);
  }
  WaitUntilLoggedOn() {
    return new Promise((e) => this.RunWhenLoggedOn(e));
  }
  AddOnLogonCallback(e, t) {
    let n = () => {
      try {
        let n = e();
        n && this.m_callbacksOnDisconnectOneTime.AddCallback(n, t);
      } catch (e) {
        console.error(`Error in AddOnLogonCallback callback:`, e);
      }
    };
    return (
      this.BConnectedToServer(t) && n(),
      this.m_callbacksOnConnect.AddCallback(n, t)
    );
  }
  AddOnDisconnectCallback(e, t) {
    let n = L(e, `AddOnDisconnectCallback`);
    return this.m_callbacksOnDisconnect.AddCallback(n, t);
  }
  ForceDisconnect() {
    ((this.m_bForceDisconnect = !0), this.Disconnect());
  }
  Send(e) {
    return this.BIsConnected()
      ? (this.DEBUG_LogCMInterfaceActivity(e, `send`), this.SendInternal(e))
      : !1;
  }
  BInternalShouldDispatchMessage(e) {
    return !0;
  }
  ResolveAwaitWithTransportError(e, t, n, r) {
    let i = S.Init(t);
    (i.Hdr().set_eresult(2),
      i.Hdr().set_transport_error(n),
      r && i.Hdr().set_error_message(r),
      e(i));
  }
  DispatchMessage(e) {
    try {
      if (!this.BInternalShouldDispatchMessage(e)) return;
      e.BIsValid()
        ? this.m_messageHandlers.DispatchMsgToHandlers(e, (t) => {
            (t.Hdr().set_jobid_target(e.Hdr().jobid_source()), this.Send(t));
          }) || this.DEBUG_LogCMInterfaceActivity(e, `receive`, !1)
        : console.error(
            `CMInterface RECV could not parse message of type ` +
              fe(e.GetEMsg()) +
              ` ` +
              e.GetEMsg(),
          );
    } catch (t) {
      (console.error(
        `CMInterface RECV exception thrown while processing message of type ${fe(e.GetEMsg())}`,
        t,
      ),
        e.DEBUG_LogToConsole());
    }
  }
  BIsConnected() {
    return this.m_bConnected;
  }
  OnConnect() {
    ((this.m_bConnected = !0),
      (this.m_bConnectionFailed = !1),
      (this.m_bForceDisconnect = !1));
  }
  OnLoggedOn() {
    ((this.m_bCompletedInitialConnect = !0),
      this.InternalAdjustClock(),
      this.m_callbacksOnConnect.RunAllCallbacks(this.m_setConnectedServers),
      this.m_callbacksOnConnectOneTime.RunAllCallbacks(
        this.m_setConnectedServers,
      ));
  }
  OnDisconnect() {
    ((this.m_bConnected = !1),
      (this.m_bConnectionFailed = !0),
      (this.m_onConnect = void 0),
      (this.m_bLoggedOn = !1),
      (this.m_unAccountFlags = 0),
      (this.m_strIPCountry = ``),
      this.RunOnDisconnectCallbacks(
        this.m_setConnectedServers,
        this.m_bForceDisconnect,
      ),
      this.m_setConnectedServers.clear());
  }
  RunOnDisconnectCallbacks(e, t) {
    e instanceof Set
      ? (this.m_callbacksOnDisconnect.RunAllCallbacks(e, t),
        this.m_callbacksOnDisconnectOneTime.RunAllCallbacks(e, t))
      : (this.m_callbacksOnDisconnect.RunCallbacks(e, t),
        this.m_callbacksOnDisconnectOneTime.RunCallbacks(e, t));
  }
  ClientServersAvailableHandler = this.m_messageHandlers.RegisterEMessageAction(
    C,
    ce,
    (e) => {
      let t = new Set(this.m_setConnectedServers);
      for (let n of e.Body().server_types_available()) {
        let e = n.server();
        e !== void 0 &&
          (this.m_bLoggedOn &&
            (!this.m_setConnectedServers.has(e) || n.changed()) &&
            (n.changed() &&
              this.m_setConnectedServers.has(e) &&
              this.RunOnDisconnectCallbacks(e, !1),
            this.m_callbacksOnConnect.RunCallbacks(e),
            this.m_callbacksOnConnectOneTime.RunCallbacks(e)),
          this.m_setConnectedServers.add(e),
          t.delete(e));
      }
      t.forEach((e) => {
        (this.m_setConnectedServers.delete(e),
          this.m_bLoggedOn && this.RunOnDisconnectCallbacks(e, !1));
      });
    },
  );
  DEBUG_LogCMInterfaceActivity(e, t, n = !0) {}
  DEBUG_LogMessage(e, ...t) {}
  async InternalAdjustClock() {
    let e = S.Init(k, h);
    return (
      e
        .Body()
        .set_client_request_timestamp(Math.floor(performance.now()).toString()),
      this.SendMsgAndAwaitResponse(e, O).then((e) => {
        let t = performance.now(),
          n = new Date(),
          r = parseInt(e.Body().client_request_timestamp()),
          i = parseInt(e.Body().server_timestamp_ms()) - ((t - r) >> 1);
        return (
          i && !isNaN(i) && t && !isNaN(t)
            ? ((this.m_bPerformedInitialClockAdjustment = !0),
              (this.m_nPerfClockServerMSOffset = i - t),
              (this.m_nWallClockDriftMS = n.getTime() - i))
            : b(
                !1,
                `Error computing server time, server echo: ${r} server time ${i}`,
              ),
          !0
        );
      })
    );
  }
  BPerformedInitialClockAdjustment() {
    return this.m_bPerformedInitialClockAdjustment;
  }
  GetServerTimeMS() {
    return performance.now() + this.m_nPerfClockServerMSOffset;
  }
  GetServerRTime32() {
    return Math.floor(
      (performance.now() + this.m_nPerfClockServerMSOffset) / 1e3,
    );
  }
  RTime32ToDate(e) {
    return new Date(e * 1e3 + this.m_nWallClockDriftMS);
  }
};
(o([x], R.prototype, `m_steamid`, void 0),
  o([x], R.prototype, `m_bLoggedOn`, void 0),
  o([x], R.prototype, `m_bCompletedInitialConnect`, void 0),
  o([x], R.prototype, `m_unAccountFlags`, void 0),
  o([x], R.prototype, `m_strIPCountry`, void 0),
  o([x], R.prototype, `m_strPersonaName`, void 0),
  o([x], R.prototype, `m_rtReconnectThrottleStart`, void 0),
  o([x], R.prototype, `m_rtReconnectThrottleExpiration`, void 0),
  o([x], R.prototype, `m_bConnected`, void 0),
  o([x], R.prototype, `m_bPerformedInitialClockAdjustment`, void 0),
  o([w], R.prototype, `DispatchMessage`, null),
  o([w], R.prototype, `OnDisconnect`, null));
var z = class extends R {
  m_hSharedConnection;
  m_hEMsgRegistrationObserver;
  m_setEMsgHandlers = new Set();
  m_setServiceMethodHandlers = new Set();
  constructor() {
    (super(),
      s(this),
      D(`User.RegisterForConnectionAttemptsThrottled`) &&
        SteamClient.User.RegisterForConnectionAttemptsThrottled(
          this.OnConnectionAttemptThrottled,
        ));
  }
  SendMsgAndAwaitResponse(e, t) {
    return new Promise((n, r) => {
      if (this.m_hSharedConnection) {
        this.DEBUG_LogCMInterfaceActivity(e, `send`);
        let r = I.fromByteArray(e.Serialize());
        D(`SharedConnection.SendMsgAndAwaitBinaryResponse`)
          ? SteamClient.SharedConnection.SendMsgAndAwaitBinaryResponse(
              this.m_hSharedConnection,
              r,
            )
              .then((e) => {
                let r = new _(e),
                  i = S.InitFromPacket(t, r);
                (this.DEBUG_LogCMInterfaceActivity(i, `receive`, !0),
                  i.BIsValid()
                    ? n(i)
                    : this.ResolveAwaitWithTransportError(
                        n,
                        t,
                        102,
                        `Failed to parse response from server`,
                      ));
              })
              .catch((e) => {
                this.ResolveAwaitWithTransportError(n, t, 2, e);
              })
          : SteamClient.SharedConnection.SendMsgAndAwaitResponse(
              this.m_hSharedConnection,
              r,
            )
              .then((e) => {
                let r = new _(I.toByteArray(e)),
                  i = S.InitFromPacket(t, r);
                (this.DEBUG_LogCMInterfaceActivity(i, `receive`, !0),
                  i.BIsValid()
                    ? n(i)
                    : this.ResolveAwaitWithTransportError(
                        n,
                        t,
                        102,
                        `Failed to parse response from server`,
                      ));
              })
              .catch((e) => {
                this.ResolveAwaitWithTransportError(n, t, 2, e);
              });
      } else
        (this.ResolveAwaitWithTransportError(
          n,
          t,
          102,
          `Shared connection handle is empty, dropping traffic`,
        ),
          console.warn(`Shared connection handle is empty, dropping traffic`));
    });
  }
  SendInternal(e) {
    let t = I.fromByteArray(e.Serialize());
    return (
      SteamClient.SharedConnection.SendMsg(this.m_hSharedConnection, t), !0
    );
  }
  OnMsgRecvd(e) {
    let t = new _(e),
      n = g.InitHeaderFromPacket(t);
    this.DispatchMessage(n);
  }
  OnLogonInfoChanged(e) {
    (this.DEBUG_LogMessage(`Login info from client: `, e),
      (this.m_bLoggedOn = e.bLoggedOn),
      (T.EUNIVERSE = e.eUniverse),
      (T.MEDIA_CDN_COMMUNITY_URL = e.strCommunityImagesURL),
      (T.COUNTRY = e.strUserCountry),
      e.strSteamid
        ? ((this.m_steamid = new F(e.strSteamid)),
          (this.m_strPersonaName = e.strPersonaName),
          (r.logged_in = e.bLoggedOn),
          (r.steamid = e.strSteamid),
          (r.accountid = this.m_steamid.GetAccountID()),
          (r.account_name = e.strAccountName))
        : this.m_steamid.GetAccountID() != 0 && (this.m_steamid = new F()),
      this.m_bLoggedOn
        ? (this.m_bConnected || this.OnConnect(), this.OnLoggedOn())
        : this.OnDisconnect());
  }
  Connect() {
    return this.m_hSharedConnection
      ? Promise.resolve()
      : (this.m_onConnect = new Promise((e, t) => {
          SteamClient.SharedConnection.AllocateSharedConnection()
            .then((n) => {
              n
                ? (this.OnSharedConnectionEstablished(n),
                  this.DEBUG_LogMessage(
                    `obtained handle `,
                    this.m_hSharedConnection,
                  ),
                  this.OnConnect(),
                  e())
                : t();
            })
            .catch(t);
        }));
  }
  OnSharedConnectionEstablished(e) {
    ((this.m_hSharedConnection = e),
      this.m_setEMsgHandlers.clear(),
      this.m_setServiceMethodHandlers.clear(),
      this.m_hEMsgRegistrationObserver && this.m_hEMsgRegistrationObserver(),
      (this.m_hEMsgRegistrationObserver = d(() => {
        if (this.m_hSharedConnection) {
          for (let e of this.m_messageHandlers.emsg_list)
            this.m_setEMsgHandlers.has(e) ||
              (this.m_setEMsgHandlers.add(e),
              SteamClient.SharedConnection.SubscribeToEMsg(
                this.m_hSharedConnection,
                e,
              ));
          for (let e of this.m_messageHandlers.servicemethod_list)
            this.m_setServiceMethodHandlers.has(e) ||
              (this.m_setServiceMethodHandlers.add(e),
              SteamClient.SharedConnection.SubscribeToClientServiceMethod(
                this.m_hSharedConnection,
                e,
              ));
        }
      })));
    let t = !1;
    SteamClient.SharedConnection.RegisterOnLogonInfoChanged(
      this.m_hSharedConnection,
      (e) => {
        (this.OnLogonInfoChanged(e),
          t ||
            ((t = !0),
            D(`SharedConnection.RegisterOnBinaryMessageReceived`)
              ? SteamClient.SharedConnection.RegisterOnBinaryMessageReceived(
                  this.m_hSharedConnection,
                  this.OnMsgRecvd.bind(this),
                )
              : SteamClient.SharedConnection.RegisterOnMessageReceived(
                  this.m_hSharedConnection,
                  (e) => this.OnMsgRecvd(I.toByteArray(e)),
                )));
      },
    );
  }
  OnConnect() {
    super.OnConnect();
  }
  Disconnect() {
    if (this.m_hSharedConnection) {
      let e = S.Init(de, 716);
      (e.Body().set_persona_state(0),
        e.Body().set_persona_set_by_user(!1),
        this.Send(e),
        SteamClient.SharedConnection.Close(this.m_hSharedConnection),
        this.OnSharedConnectionClosed());
    }
  }
  OnSharedConnectionClosed() {
    (super.OnDisconnect(),
      (this.m_hSharedConnection = void 0),
      this.m_setEMsgHandlers.clear(),
      (this.m_hEMsgRegistrationObserver &&=
        (this.m_hEMsgRegistrationObserver(), void 0)));
  }
  SendHeartbeat() {}
  ClearHeartbeatInterval() {}
  ResetHeartbeatInterval() {}
  OnConnectionAttemptThrottled(e) {
    (e.rtCooldownExpiration == 0
      ? (this.m_rtReconnectThrottleStart = 0)
      : this.m_rtReconnectThrottleStart == 0 &&
        (this.m_rtReconnectThrottleStart = l()),
      (this.m_rtReconnectThrottleExpiration = e.rtCooldownExpiration));
  }
};
(o([w], z.prototype, `OnLogonInfoChanged`, null),
  o([w.bound], z.prototype, `OnConnectionAttemptThrottled`, null));
var B = t((e) => {
    var t =
      typeof Uint8Array < `u` &&
      typeof Uint16Array < `u` &&
      typeof Int32Array < `u`;
    function n(e, t) {
      return Object.prototype.hasOwnProperty.call(e, t);
    }
    ((e.assign = function (e) {
      for (var t = Array.prototype.slice.call(arguments, 1); t.length;) {
        var r = t.shift();
        if (r) {
          if (typeof r != `object`) throw TypeError(r + `must be non-object`);
          for (var i in r) n(r, i) && (e[i] = r[i]);
        }
      }
      return e;
    }),
      (e.shrinkBuf = function (e, t) {
        return e.length === t
          ? e
          : e.subarray
            ? e.subarray(0, t)
            : ((e.length = t), e);
      }));
    var r = {
        arraySet: function (e, t, n, r, i) {
          if (t.subarray && e.subarray) e.set(t.subarray(n, n + r), i);
          else for (var a = 0; a < r; a++) e[i + a] = t[n + a];
        },
        flattenChunks: function (e) {
          var t,
            n,
            r = 0,
            i,
            a,
            o;
          for (t = 0, n = e.length; t < n; t++) r += e[t].length;
          for (o = new Uint8Array(r), i = 0, t = 0, n = e.length; t < n; t++)
            ((a = e[t]), o.set(a, i), (i += a.length));
          return o;
        },
      },
      i = {
        arraySet: function (e, t, n, r, i) {
          for (var a = 0; a < r; a++) e[i + a] = t[n + a];
        },
        flattenChunks: function (e) {
          return [].concat.apply([], e);
        },
      };
    ((e.setTyped = function (t) {
      t
        ? ((e.Buf8 = Uint8Array),
          (e.Buf16 = Uint16Array),
          (e.Buf32 = Int32Array),
          e.assign(e, r))
        : ((e.Buf8 = Array),
          (e.Buf16 = Array),
          (e.Buf32 = Array),
          e.assign(e, i));
    }),
      e.setTyped(t));
  }),
  he = t((e) => {
    var t = B(),
      n = 4,
      r = 0,
      i = 1,
      a = 2;
    function o(e) {
      for (var t = e.length; --t >= 0;) e[t] = 0;
    }
    var s = 0,
      c = 1,
      l = 2,
      u = 3,
      d = 258,
      f = 29,
      p = 256,
      m = p + 1 + f,
      h = 30,
      g = 19,
      _ = 2 * m + 1,
      v = 15,
      y = 16,
      b = 7,
      x = 256,
      S = 16,
      C = 17,
      w = 18,
      T = [
        0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4,
        5, 5, 5, 5, 0,
      ],
      E = [
        0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10,
        10, 11, 11, 12, 12, 13, 13,
      ],
      D = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 7],
      ee = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15],
      te = 512,
      O = Array((m + 2) * 2);
    o(O);
    var k = Array(h * 2);
    o(k);
    var A = Array(te);
    o(A);
    var j = Array(d - u + 1);
    o(j);
    var M = Array(f);
    o(M);
    var ne = Array(h);
    o(ne);
    function re(e, t, n, r, i) {
      ((this.static_tree = e),
        (this.extra_bits = t),
        (this.extra_base = n),
        (this.elems = r),
        (this.max_length = i),
        (this.has_stree = e && e.length));
    }
    var ie, N, ae;
    function oe(e, t) {
      ((this.dyn_tree = e), (this.max_code = 0), (this.stat_desc = t));
    }
    function se(e) {
      return e < 256 ? A[e] : A[256 + (e >>> 7)];
    }
    function ce(e, t) {
      ((e.pending_buf[e.pending++] = t & 255),
        (e.pending_buf[e.pending++] = (t >>> 8) & 255));
    }
    function P(e, t, n) {
      e.bi_valid > y - n
        ? ((e.bi_buf |= (t << e.bi_valid) & 65535),
          ce(e, e.bi_buf),
          (e.bi_buf = t >> (y - e.bi_valid)),
          (e.bi_valid += n - y))
        : ((e.bi_buf |= (t << e.bi_valid) & 65535), (e.bi_valid += n));
    }
    function F(e, t, n) {
      P(e, n[t * 2], n[t * 2 + 1]);
    }
    function le(e, t) {
      var n = 0;
      do ((n |= e & 1), (e >>>= 1), (n <<= 1));
      while (--t > 0);
      return n >>> 1;
    }
    function ue(e) {
      e.bi_valid === 16
        ? (ce(e, e.bi_buf), (e.bi_buf = 0), (e.bi_valid = 0))
        : e.bi_valid >= 8 &&
          ((e.pending_buf[e.pending++] = e.bi_buf & 255),
          (e.bi_buf >>= 8),
          (e.bi_valid -= 8));
    }
    function de(e, t) {
      var n = t.dyn_tree,
        r = t.max_code,
        i = t.stat_desc.static_tree,
        a = t.stat_desc.has_stree,
        o = t.stat_desc.extra_bits,
        s = t.stat_desc.extra_base,
        c = t.stat_desc.max_length,
        l,
        u,
        d,
        f,
        p,
        m,
        h = 0;
      for (f = 0; f <= v; f++) e.bl_count[f] = 0;
      for (n[e.heap[e.heap_max] * 2 + 1] = 0, l = e.heap_max + 1; l < _; l++)
        ((u = e.heap[l]),
          (f = n[n[u * 2 + 1] * 2 + 1] + 1),
          f > c && ((f = c), h++),
          (n[u * 2 + 1] = f),
          !(u > r) &&
            (e.bl_count[f]++,
            (p = 0),
            u >= s && (p = o[u - s]),
            (m = n[u * 2]),
            (e.opt_len += m * (f + p)),
            a && (e.static_len += m * (i[u * 2 + 1] + p))));
      if (h !== 0) {
        do {
          for (f = c - 1; e.bl_count[f] === 0;) f--;
          (e.bl_count[f]--,
            (e.bl_count[f + 1] += 2),
            e.bl_count[c]--,
            (h -= 2));
        } while (h > 0);
        for (f = c; f !== 0; f--)
          for (u = e.bl_count[f]; u !== 0;)
            ((d = e.heap[--l]),
              !(d > r) &&
                (n[d * 2 + 1] !== f &&
                  ((e.opt_len += (f - n[d * 2 + 1]) * n[d * 2]),
                  (n[d * 2 + 1] = f)),
                u--));
      }
    }
    function fe(e, t, n) {
      for (var r = Array(v + 1), i = 0, a = 1, o; a <= v; a++)
        r[a] = i = (i + n[a - 1]) << 1;
      for (o = 0; o <= t; o++) {
        var s = e[o * 2 + 1];
        s !== 0 && (e[o * 2] = le(r[s]++, s));
      }
    }
    function I() {
      var e,
        t,
        n,
        r,
        i,
        a = Array(v + 1);
      for (n = 0, r = 0; r < f - 1; r++)
        for (M[r] = n, e = 0; e < 1 << T[r]; e++) j[n++] = r;
      for (j[n - 1] = r, i = 0, r = 0; r < 16; r++)
        for (ne[r] = i, e = 0; e < 1 << E[r]; e++) A[i++] = r;
      for (i >>= 7; r < h; r++)
        for (ne[r] = i << 7, e = 0; e < 1 << (E[r] - 7); e++) A[256 + i++] = r;
      for (t = 0; t <= v; t++) a[t] = 0;
      for (e = 0; e <= 143;) ((O[e * 2 + 1] = 8), e++, a[8]++);
      for (; e <= 255;) ((O[e * 2 + 1] = 9), e++, a[9]++);
      for (; e <= 279;) ((O[e * 2 + 1] = 7), e++, a[7]++);
      for (; e <= 287;) ((O[e * 2 + 1] = 8), e++, a[8]++);
      for (fe(O, m + 1, a), e = 0; e < h; e++)
        ((k[e * 2 + 1] = 5), (k[e * 2] = le(e, 5)));
      ((ie = new re(O, T, p + 1, m, v)),
        (N = new re(k, E, 0, h, v)),
        (ae = new re([], D, 0, g, b)));
    }
    function pe(e) {
      for (var t = 0; t < m; t++) e.dyn_ltree[t * 2] = 0;
      for (t = 0; t < h; t++) e.dyn_dtree[t * 2] = 0;
      for (t = 0; t < g; t++) e.bl_tree[t * 2] = 0;
      ((e.dyn_ltree[x * 2] = 1),
        (e.opt_len = e.static_len = 0),
        (e.last_lit = e.matches = 0));
    }
    function me(e) {
      (e.bi_valid > 8
        ? ce(e, e.bi_buf)
        : e.bi_valid > 0 && (e.pending_buf[e.pending++] = e.bi_buf),
        (e.bi_buf = 0),
        (e.bi_valid = 0));
    }
    function L(e, n, r, i) {
      (me(e),
        i && (ce(e, r), ce(e, ~r)),
        t.arraySet(e.pending_buf, e.window, n, r, e.pending),
        (e.pending += r));
    }
    function R(e, t, n, r) {
      var i = t * 2,
        a = n * 2;
      return e[i] < e[a] || (e[i] === e[a] && r[t] <= r[n]);
    }
    function z(e, t, n) {
      for (
        var r = e.heap[n], i = n << 1;
        i <= e.heap_len &&
        (i < e.heap_len && R(t, e.heap[i + 1], e.heap[i], e.depth) && i++,
        !R(t, r, e.heap[i], e.depth));
      )
        ((e.heap[n] = e.heap[i]), (n = i), (i <<= 1));
      e.heap[n] = r;
    }
    function he(e, t, n) {
      var r,
        i,
        a = 0,
        o,
        s;
      if (e.last_lit !== 0)
        do
          ((r =
            (e.pending_buf[e.d_buf + a * 2] << 8) |
            e.pending_buf[e.d_buf + a * 2 + 1]),
            (i = e.pending_buf[e.l_buf + a]),
            a++,
            r === 0
              ? F(e, i, t)
              : ((o = j[i]),
                F(e, o + p + 1, t),
                (s = T[o]),
                s !== 0 && ((i -= M[o]), P(e, i, s)),
                r--,
                (o = se(r)),
                F(e, o, n),
                (s = E[o]),
                s !== 0 && ((r -= ne[o]), P(e, r, s))));
        while (a < e.last_lit);
      F(e, x, t);
    }
    function V(e, t) {
      var n = t.dyn_tree,
        r = t.stat_desc.static_tree,
        i = t.stat_desc.has_stree,
        a = t.stat_desc.elems,
        o,
        s,
        c = -1,
        l;
      for (e.heap_len = 0, e.heap_max = _, o = 0; o < a; o++)
        n[o * 2] === 0
          ? (n[o * 2 + 1] = 0)
          : ((e.heap[++e.heap_len] = c = o), (e.depth[o] = 0));
      for (; e.heap_len < 2;)
        ((l = e.heap[++e.heap_len] = c < 2 ? ++c : 0),
          (n[l * 2] = 1),
          (e.depth[l] = 0),
          e.opt_len--,
          i && (e.static_len -= r[l * 2 + 1]));
      for (t.max_code = c, o = e.heap_len >> 1; o >= 1; o--) z(e, n, o);
      l = a;
      do
        ((o = e.heap[1]),
          (e.heap[1] = e.heap[e.heap_len--]),
          z(e, n, 1),
          (s = e.heap[1]),
          (e.heap[--e.heap_max] = o),
          (e.heap[--e.heap_max] = s),
          (n[l * 2] = n[o * 2] + n[s * 2]),
          (e.depth[l] =
            (e.depth[o] >= e.depth[s] ? e.depth[o] : e.depth[s]) + 1),
          (n[o * 2 + 1] = n[s * 2 + 1] = l),
          (e.heap[1] = l++),
          z(e, n, 1));
      while (e.heap_len >= 2);
      ((e.heap[--e.heap_max] = e.heap[1]), de(e, t), fe(n, c, e.bl_count));
    }
    function ge(e, t, n) {
      var r,
        i = -1,
        a,
        o = t[1],
        s = 0,
        c = 7,
        l = 4;
      for (
        o === 0 && ((c = 138), (l = 3)), t[(n + 1) * 2 + 1] = 65535, r = 0;
        r <= n;
        r++
      )
        ((a = o),
          (o = t[(r + 1) * 2 + 1]),
          !(++s < c && a === o) &&
            (s < l
              ? (e.bl_tree[a * 2] += s)
              : a === 0
                ? s <= 10
                  ? e.bl_tree[C * 2]++
                  : e.bl_tree[w * 2]++
                : (a !== i && e.bl_tree[a * 2]++, e.bl_tree[S * 2]++),
            (s = 0),
            (i = a),
            o === 0
              ? ((c = 138), (l = 3))
              : a === o
                ? ((c = 6), (l = 3))
                : ((c = 7), (l = 4))));
    }
    function H(e, t, n) {
      var r,
        i = -1,
        a,
        o = t[1],
        s = 0,
        c = 7,
        l = 4;
      for (o === 0 && ((c = 138), (l = 3)), r = 0; r <= n; r++)
        if (((a = o), (o = t[(r + 1) * 2 + 1]), !(++s < c && a === o))) {
          if (s < l)
            do F(e, a, e.bl_tree);
            while (--s !== 0);
          else
            a === 0
              ? s <= 10
                ? (F(e, C, e.bl_tree), P(e, s - 3, 3))
                : (F(e, w, e.bl_tree), P(e, s - 11, 7))
              : (a !== i && (F(e, a, e.bl_tree), s--),
                F(e, S, e.bl_tree),
                P(e, s - 3, 2));
          ((s = 0),
            (i = a),
            o === 0
              ? ((c = 138), (l = 3))
              : a === o
                ? ((c = 6), (l = 3))
                : ((c = 7), (l = 4)));
        }
    }
    function U(e) {
      var t;
      for (
        ge(e, e.dyn_ltree, e.l_desc.max_code),
          ge(e, e.dyn_dtree, e.d_desc.max_code),
          V(e, e.bl_desc),
          t = g - 1;
        t >= 3 && e.bl_tree[ee[t] * 2 + 1] === 0;
        t--
      );
      return ((e.opt_len += 3 * (t + 1) + 5 + 5 + 4), t);
    }
    function W(e, t, n, r) {
      var i;
      for (P(e, t - 257, 5), P(e, n - 1, 5), P(e, r - 4, 4), i = 0; i < r; i++)
        P(e, e.bl_tree[ee[i] * 2 + 1], 3);
      (H(e, e.dyn_ltree, t - 1), H(e, e.dyn_dtree, n - 1));
    }
    function G(e) {
      for (var t = 4093624447, n = 0; n <= 31; n++, t >>>= 1)
        if (t & 1 && e.dyn_ltree[n * 2] !== 0) return r;
      if (
        e.dyn_ltree[18] !== 0 ||
        e.dyn_ltree[20] !== 0 ||
        e.dyn_ltree[26] !== 0
      )
        return i;
      for (n = 32; n < p; n++) if (e.dyn_ltree[n * 2] !== 0) return i;
      return r;
    }
    var _e = !1;
    function K(e) {
      ((_e ||= (I(), !0)),
        (e.l_desc = new oe(e.dyn_ltree, ie)),
        (e.d_desc = new oe(e.dyn_dtree, N)),
        (e.bl_desc = new oe(e.bl_tree, ae)),
        (e.bi_buf = 0),
        (e.bi_valid = 0),
        pe(e));
    }
    function q(e, t, n, r) {
      (P(e, (s << 1) + +!!r, 3), L(e, t, n, !0));
    }
    function ve(e) {
      (P(e, c << 1, 3), F(e, x, O), ue(e));
    }
    function ye(e, t, r, i) {
      var o,
        s,
        u = 0;
      (e.level > 0
        ? (e.strm.data_type === a && (e.strm.data_type = G(e)),
          V(e, e.l_desc),
          V(e, e.d_desc),
          (u = U(e)),
          (o = (e.opt_len + 3 + 7) >>> 3),
          (s = (e.static_len + 3 + 7) >>> 3),
          s <= o && (o = s))
        : (o = s = r + 5),
        r + 4 <= o && t !== -1
          ? q(e, t, r, i)
          : e.strategy === n || s === o
            ? (P(e, (c << 1) + +!!i, 3), he(e, O, k))
            : (P(e, (l << 1) + +!!i, 3),
              W(e, e.l_desc.max_code + 1, e.d_desc.max_code + 1, u + 1),
              he(e, e.dyn_ltree, e.dyn_dtree)),
        pe(e),
        i && me(e));
    }
    function J(e, t, n) {
      return (
        (e.pending_buf[e.d_buf + e.last_lit * 2] = (t >>> 8) & 255),
        (e.pending_buf[e.d_buf + e.last_lit * 2 + 1] = t & 255),
        (e.pending_buf[e.l_buf + e.last_lit] = n & 255),
        e.last_lit++,
        t === 0
          ? e.dyn_ltree[n * 2]++
          : (e.matches++,
            t--,
            e.dyn_ltree[(j[n] + p + 1) * 2]++,
            e.dyn_dtree[se(t) * 2]++),
        e.last_lit === e.lit_bufsize - 1
      );
    }
    ((e._tr_init = K),
      (e._tr_stored_block = q),
      (e._tr_flush_block = ye),
      (e._tr_tally = J),
      (e._tr_align = ve));
  }),
  V = t((e, t) => {
    function n(e, t, n, r) {
      for (var i = e & 65535, a = (e >>> 16) & 65535, o = 0; n !== 0;) {
        ((o = n > 2e3 ? 2e3 : n), (n -= o));
        do ((i = (i + t[r++]) | 0), (a = (a + i) | 0));
        while (--o);
        ((i %= 65521), (a %= 65521));
      }
      return i | (a << 16);
    }
    t.exports = n;
  }),
  ge = t((e, t) => {
    function n() {
      for (var e, t = [], n = 0; n < 256; n++) {
        e = n;
        for (var r = 0; r < 8; r++)
          e = e & 1 ? 3988292384 ^ (e >>> 1) : e >>> 1;
        t[n] = e;
      }
      return t;
    }
    var r = n();
    function i(e, t, n, i) {
      var a = r,
        o = i + n;
      e ^= -1;
      for (var s = i; s < o; s++) e = (e >>> 8) ^ a[(e ^ t[s]) & 255];
      return e ^ -1;
    }
    t.exports = i;
  }),
  H = t((e, t) => {
    t.exports = {
      2: `need dictionary`,
      1: `stream end`,
      0: ``,
      "-1": `file error`,
      "-2": `stream error`,
      "-3": `data error`,
      "-4": `insufficient memory`,
      "-5": `buffer error`,
      "-6": `incompatible version`,
    };
  }),
  U = t((e) => {
    var t = B(),
      n = he(),
      r = V(),
      i = ge(),
      a = H(),
      o = 0,
      s = 1,
      c = 3,
      l = 4,
      u = 5,
      d = 0,
      f = 1,
      p = -2,
      m = -3,
      h = -5,
      g = -1,
      _ = 1,
      v = 2,
      y = 3,
      b = 4,
      x = 0,
      S = 2,
      C = 8,
      w = 9,
      T = 15,
      E = 8,
      D = 286,
      ee = 30,
      te = 19,
      O = 2 * D + 1,
      k = 15,
      A = 3,
      j = 258,
      M = j + A + 1,
      ne = 32,
      re = 42,
      ie = 69,
      N = 73,
      ae = 91,
      oe = 103,
      se = 113,
      ce = 666,
      P = 1,
      F = 2,
      le = 3,
      ue = 4,
      de = 3;
    function fe(e, t) {
      return ((e.msg = a[t]), t);
    }
    function I(e) {
      return (e << 1) - (e > 4 ? 9 : 0);
    }
    function pe(e) {
      for (var t = e.length; --t >= 0;) e[t] = 0;
    }
    function me(e) {
      var n = e.state,
        r = n.pending;
      (r > e.avail_out && (r = e.avail_out),
        r !== 0 &&
          (t.arraySet(e.output, n.pending_buf, n.pending_out, r, e.next_out),
          (e.next_out += r),
          (n.pending_out += r),
          (e.total_out += r),
          (e.avail_out -= r),
          (n.pending -= r),
          n.pending === 0 && (n.pending_out = 0)));
    }
    function L(e, t) {
      (n._tr_flush_block(
        e,
        e.block_start >= 0 ? e.block_start : -1,
        e.strstart - e.block_start,
        t,
      ),
        (e.block_start = e.strstart),
        me(e.strm));
    }
    function R(e, t) {
      e.pending_buf[e.pending++] = t;
    }
    function z(e, t) {
      ((e.pending_buf[e.pending++] = (t >>> 8) & 255),
        (e.pending_buf[e.pending++] = t & 255));
    }
    function U(e, n, a, o) {
      var s = e.avail_in;
      return (
        s > o && (s = o),
        s === 0
          ? 0
          : ((e.avail_in -= s),
            t.arraySet(n, e.input, e.next_in, s, a),
            e.state.wrap === 1
              ? (e.adler = r(e.adler, n, s, a))
              : e.state.wrap === 2 && (e.adler = i(e.adler, n, s, a)),
            (e.next_in += s),
            (e.total_in += s),
            s)
      );
    }
    function W(e, t) {
      var n = e.max_chain_length,
        r = e.strstart,
        i,
        a,
        o = e.prev_length,
        s = e.nice_match,
        c = e.strstart > e.w_size - M ? e.strstart - (e.w_size - M) : 0,
        l = e.window,
        u = e.w_mask,
        d = e.prev,
        f = e.strstart + j,
        p = l[r + o - 1],
        m = l[r + o];
      (e.prev_length >= e.good_match && (n >>= 2),
        s > e.lookahead && (s = e.lookahead));
      do
        if (
          ((i = t),
          l[i + o] === m &&
            l[i + o - 1] === p &&
            l[i] === l[r] &&
            l[++i] === l[r + 1])
        ) {
          ((r += 2), i++);
          do;
          while (
            l[++r] === l[++i] &&
            l[++r] === l[++i] &&
            l[++r] === l[++i] &&
            l[++r] === l[++i] &&
            l[++r] === l[++i] &&
            l[++r] === l[++i] &&
            l[++r] === l[++i] &&
            l[++r] === l[++i] &&
            r < f
          );
          if (((a = j - (f - r)), (r = f - j), a > o)) {
            if (((e.match_start = t), (o = a), a >= s)) break;
            ((p = l[r + o - 1]), (m = l[r + o]));
          }
        }
      while ((t = d[t & u]) > c && --n !== 0);
      return o <= e.lookahead ? o : e.lookahead;
    }
    function G(e) {
      var n = e.w_size,
        r,
        i,
        a,
        o,
        s;
      do {
        if (
          ((o = e.window_size - e.lookahead - e.strstart),
          e.strstart >= n + (n - M))
        ) {
          (t.arraySet(e.window, e.window, n, n, 0),
            (e.match_start -= n),
            (e.strstart -= n),
            (e.block_start -= n),
            (i = e.hash_size),
            (r = i));
          do ((a = e.head[--r]), (e.head[r] = a >= n ? a - n : 0));
          while (--i);
          ((i = n), (r = i));
          do ((a = e.prev[--r]), (e.prev[r] = a >= n ? a - n : 0));
          while (--i);
          o += n;
        }
        if (e.strm.avail_in === 0) break;
        if (
          ((i = U(e.strm, e.window, e.strstart + e.lookahead, o)),
          (e.lookahead += i),
          e.lookahead + e.insert >= A)
        )
          for (
            s = e.strstart - e.insert,
              e.ins_h = e.window[s],
              e.ins_h =
                ((e.ins_h << e.hash_shift) ^ e.window[s + 1]) & e.hash_mask;
            e.insert &&
            ((e.ins_h =
              ((e.ins_h << e.hash_shift) ^ e.window[s + A - 1]) & e.hash_mask),
            (e.prev[s & e.w_mask] = e.head[e.ins_h]),
            (e.head[e.ins_h] = s),
            s++,
            e.insert--,
            !(e.lookahead + e.insert < A));
          );
      } while (e.lookahead < M && e.strm.avail_in !== 0);
    }
    function _e(e, t) {
      var n = 65535;
      for (n > e.pending_buf_size - 5 && (n = e.pending_buf_size - 5); ;) {
        if (e.lookahead <= 1) {
          if ((G(e), e.lookahead === 0 && t === o)) return P;
          if (e.lookahead === 0) break;
        }
        ((e.strstart += e.lookahead), (e.lookahead = 0));
        var r = e.block_start + n;
        if (
          ((e.strstart === 0 || e.strstart >= r) &&
            ((e.lookahead = e.strstart - r),
            (e.strstart = r),
            L(e, !1),
            e.strm.avail_out === 0)) ||
          (e.strstart - e.block_start >= e.w_size - M &&
            (L(e, !1), e.strm.avail_out === 0))
        )
          return P;
      }
      return (
        (e.insert = 0),
        t === l
          ? (L(e, !0), e.strm.avail_out === 0 ? le : ue)
          : (e.strstart > e.block_start && (L(e, !1), e.strm.avail_out), P)
      );
    }
    function K(e, t) {
      for (var r, i; ;) {
        if (e.lookahead < M) {
          if ((G(e), e.lookahead < M && t === o)) return P;
          if (e.lookahead === 0) break;
        }
        if (
          ((r = 0),
          e.lookahead >= A &&
            ((e.ins_h =
              ((e.ins_h << e.hash_shift) ^ e.window[e.strstart + A - 1]) &
              e.hash_mask),
            (r = e.prev[e.strstart & e.w_mask] = e.head[e.ins_h]),
            (e.head[e.ins_h] = e.strstart)),
          r !== 0 &&
            e.strstart - r <= e.w_size - M &&
            (e.match_length = W(e, r)),
          e.match_length >= A)
        ) {
          if (
            ((i = n._tr_tally(
              e,
              e.strstart - e.match_start,
              e.match_length - A,
            )),
            (e.lookahead -= e.match_length),
            e.match_length <= e.max_lazy_match && e.lookahead >= A)
          ) {
            e.match_length--;
            do
              (e.strstart++,
                (e.ins_h =
                  ((e.ins_h << e.hash_shift) ^ e.window[e.strstart + A - 1]) &
                  e.hash_mask),
                (r = e.prev[e.strstart & e.w_mask] = e.head[e.ins_h]),
                (e.head[e.ins_h] = e.strstart));
            while (--e.match_length !== 0);
            e.strstart++;
          } else
            ((e.strstart += e.match_length),
              (e.match_length = 0),
              (e.ins_h = e.window[e.strstart]),
              (e.ins_h =
                ((e.ins_h << e.hash_shift) ^ e.window[e.strstart + 1]) &
                e.hash_mask));
        } else
          ((i = n._tr_tally(e, 0, e.window[e.strstart])),
            e.lookahead--,
            e.strstart++);
        if (i && (L(e, !1), e.strm.avail_out === 0)) return P;
      }
      return (
        (e.insert = e.strstart < A - 1 ? e.strstart : A - 1),
        t === l
          ? (L(e, !0), e.strm.avail_out === 0 ? le : ue)
          : e.last_lit && (L(e, !1), e.strm.avail_out === 0)
            ? P
            : F
      );
    }
    function q(e, t) {
      for (var r, i, a; ;) {
        if (e.lookahead < M) {
          if ((G(e), e.lookahead < M && t === o)) return P;
          if (e.lookahead === 0) break;
        }
        if (
          ((r = 0),
          e.lookahead >= A &&
            ((e.ins_h =
              ((e.ins_h << e.hash_shift) ^ e.window[e.strstart + A - 1]) &
              e.hash_mask),
            (r = e.prev[e.strstart & e.w_mask] = e.head[e.ins_h]),
            (e.head[e.ins_h] = e.strstart)),
          (e.prev_length = e.match_length),
          (e.prev_match = e.match_start),
          (e.match_length = A - 1),
          r !== 0 &&
            e.prev_length < e.max_lazy_match &&
            e.strstart - r <= e.w_size - M &&
            ((e.match_length = W(e, r)),
            e.match_length <= 5 &&
              (e.strategy === _ ||
                (e.match_length === A && e.strstart - e.match_start > 4096)) &&
              (e.match_length = A - 1)),
          e.prev_length >= A && e.match_length <= e.prev_length)
        ) {
          ((a = e.strstart + e.lookahead - A),
            (i = n._tr_tally(
              e,
              e.strstart - 1 - e.prev_match,
              e.prev_length - A,
            )),
            (e.lookahead -= e.prev_length - 1),
            (e.prev_length -= 2));
          do
            ++e.strstart <= a &&
              ((e.ins_h =
                ((e.ins_h << e.hash_shift) ^ e.window[e.strstart + A - 1]) &
                e.hash_mask),
              (r = e.prev[e.strstart & e.w_mask] = e.head[e.ins_h]),
              (e.head[e.ins_h] = e.strstart));
          while (--e.prev_length !== 0);
          if (
            ((e.match_available = 0),
            (e.match_length = A - 1),
            e.strstart++,
            i && (L(e, !1), e.strm.avail_out === 0))
          )
            return P;
        } else if (e.match_available) {
          if (
            ((i = n._tr_tally(e, 0, e.window[e.strstart - 1])),
            i && L(e, !1),
            e.strstart++,
            e.lookahead--,
            e.strm.avail_out === 0)
          )
            return P;
        } else ((e.match_available = 1), e.strstart++, e.lookahead--);
      }
      return (
        (e.match_available &&=
          ((i = n._tr_tally(e, 0, e.window[e.strstart - 1])), 0)),
        (e.insert = e.strstart < A - 1 ? e.strstart : A - 1),
        t === l
          ? (L(e, !0), e.strm.avail_out === 0 ? le : ue)
          : e.last_lit && (L(e, !1), e.strm.avail_out === 0)
            ? P
            : F
      );
    }
    function ve(e, t) {
      for (var r, i, a, s, c = e.window; ;) {
        if (e.lookahead <= j) {
          if ((G(e), e.lookahead <= j && t === o)) return P;
          if (e.lookahead === 0) break;
        }
        if (
          ((e.match_length = 0),
          e.lookahead >= A &&
            e.strstart > 0 &&
            ((a = e.strstart - 1),
            (i = c[a]),
            i === c[++a] && i === c[++a] && i === c[++a]))
        ) {
          s = e.strstart + j;
          do;
          while (
            i === c[++a] &&
            i === c[++a] &&
            i === c[++a] &&
            i === c[++a] &&
            i === c[++a] &&
            i === c[++a] &&
            i === c[++a] &&
            i === c[++a] &&
            a < s
          );
          ((e.match_length = j - (s - a)),
            e.match_length > e.lookahead && (e.match_length = e.lookahead));
        }
        if (
          (e.match_length >= A
            ? ((r = n._tr_tally(e, 1, e.match_length - A)),
              (e.lookahead -= e.match_length),
              (e.strstart += e.match_length),
              (e.match_length = 0))
            : ((r = n._tr_tally(e, 0, e.window[e.strstart])),
              e.lookahead--,
              e.strstart++),
          r && (L(e, !1), e.strm.avail_out === 0))
        )
          return P;
      }
      return (
        (e.insert = 0),
        t === l
          ? (L(e, !0), e.strm.avail_out === 0 ? le : ue)
          : e.last_lit && (L(e, !1), e.strm.avail_out === 0)
            ? P
            : F
      );
    }
    function ye(e, t) {
      for (var r; ;) {
        if (e.lookahead === 0 && (G(e), e.lookahead === 0)) {
          if (t === o) return P;
          break;
        }
        if (
          ((e.match_length = 0),
          (r = n._tr_tally(e, 0, e.window[e.strstart])),
          e.lookahead--,
          e.strstart++,
          r && (L(e, !1), e.strm.avail_out === 0))
        )
          return P;
      }
      return (
        (e.insert = 0),
        t === l
          ? (L(e, !0), e.strm.avail_out === 0 ? le : ue)
          : e.last_lit && (L(e, !1), e.strm.avail_out === 0)
            ? P
            : F
      );
    }
    function J(e, t, n, r, i) {
      ((this.good_length = e),
        (this.max_lazy = t),
        (this.nice_length = n),
        (this.max_chain = r),
        (this.func = i));
    }
    var Y = [
      new J(0, 0, 0, 0, _e),
      new J(4, 4, 8, 4, K),
      new J(4, 5, 16, 8, K),
      new J(4, 6, 32, 32, K),
      new J(4, 4, 16, 16, q),
      new J(8, 16, 32, 32, q),
      new J(8, 16, 128, 128, q),
      new J(8, 32, 128, 256, q),
      new J(32, 128, 258, 1024, q),
      new J(32, 258, 258, 4096, q),
    ];
    function be(e) {
      ((e.window_size = 2 * e.w_size),
        pe(e.head),
        (e.max_lazy_match = Y[e.level].max_lazy),
        (e.good_match = Y[e.level].good_length),
        (e.nice_match = Y[e.level].nice_length),
        (e.max_chain_length = Y[e.level].max_chain),
        (e.strstart = 0),
        (e.block_start = 0),
        (e.lookahead = 0),
        (e.insert = 0),
        (e.match_length = e.prev_length = A - 1),
        (e.match_available = 0),
        (e.ins_h = 0));
    }
    function xe() {
      ((this.strm = null),
        (this.status = 0),
        (this.pending_buf = null),
        (this.pending_buf_size = 0),
        (this.pending_out = 0),
        (this.pending = 0),
        (this.wrap = 0),
        (this.gzhead = null),
        (this.gzindex = 0),
        (this.method = C),
        (this.last_flush = -1),
        (this.w_size = 0),
        (this.w_bits = 0),
        (this.w_mask = 0),
        (this.window = null),
        (this.window_size = 0),
        (this.prev = null),
        (this.head = null),
        (this.ins_h = 0),
        (this.hash_size = 0),
        (this.hash_bits = 0),
        (this.hash_mask = 0),
        (this.hash_shift = 0),
        (this.block_start = 0),
        (this.match_length = 0),
        (this.prev_match = 0),
        (this.match_available = 0),
        (this.strstart = 0),
        (this.match_start = 0),
        (this.lookahead = 0),
        (this.prev_length = 0),
        (this.max_chain_length = 0),
        (this.max_lazy_match = 0),
        (this.level = 0),
        (this.strategy = 0),
        (this.good_match = 0),
        (this.nice_match = 0),
        (this.dyn_ltree = new t.Buf16(O * 2)),
        (this.dyn_dtree = new t.Buf16((2 * ee + 1) * 2)),
        (this.bl_tree = new t.Buf16((2 * te + 1) * 2)),
        pe(this.dyn_ltree),
        pe(this.dyn_dtree),
        pe(this.bl_tree),
        (this.l_desc = null),
        (this.d_desc = null),
        (this.bl_desc = null),
        (this.bl_count = new t.Buf16(k + 1)),
        (this.heap = new t.Buf16(2 * D + 1)),
        pe(this.heap),
        (this.heap_len = 0),
        (this.heap_max = 0),
        (this.depth = new t.Buf16(2 * D + 1)),
        pe(this.depth),
        (this.l_buf = 0),
        (this.lit_bufsize = 0),
        (this.last_lit = 0),
        (this.d_buf = 0),
        (this.opt_len = 0),
        (this.static_len = 0),
        (this.matches = 0),
        (this.insert = 0),
        (this.bi_buf = 0),
        (this.bi_valid = 0));
    }
    function X(e) {
      var t;
      return !e || !e.state
        ? fe(e, p)
        : ((e.total_in = e.total_out = 0),
          (e.data_type = S),
          (t = e.state),
          (t.pending = 0),
          (t.pending_out = 0),
          t.wrap < 0 && (t.wrap = -t.wrap),
          (t.status = t.wrap ? re : se),
          (e.adler = t.wrap === 2 ? 0 : 1),
          (t.last_flush = o),
          n._tr_init(t),
          d);
    }
    function Z(e) {
      var t = X(e);
      return (t === d && be(e.state), t);
    }
    function Se(e, t) {
      return !e || !e.state || e.state.wrap !== 2
        ? p
        : ((e.state.gzhead = t), d);
    }
    function Ce(e, n, r, i, a, o) {
      if (!e) return p;
      var s = 1;
      if (
        (n === g && (n = 6),
        i < 0 ? ((s = 0), (i = -i)) : i > 15 && ((s = 2), (i -= 16)),
        a < 1 ||
          a > w ||
          r !== C ||
          i < 8 ||
          i > 15 ||
          n < 0 ||
          n > 9 ||
          o < 0 ||
          o > b)
      )
        return fe(e, p);
      i === 8 && (i = 9);
      var c = new xe();
      return (
        (e.state = c),
        (c.strm = e),
        (c.wrap = s),
        (c.gzhead = null),
        (c.w_bits = i),
        (c.w_size = 1 << c.w_bits),
        (c.w_mask = c.w_size - 1),
        (c.hash_bits = a + 7),
        (c.hash_size = 1 << c.hash_bits),
        (c.hash_mask = c.hash_size - 1),
        (c.hash_shift = ~~((c.hash_bits + A - 1) / A)),
        (c.window = new t.Buf8(c.w_size * 2)),
        (c.head = new t.Buf16(c.hash_size)),
        (c.prev = new t.Buf16(c.w_size)),
        (c.lit_bufsize = 1 << (a + 6)),
        (c.pending_buf_size = c.lit_bufsize * 4),
        (c.pending_buf = new t.Buf8(c.pending_buf_size)),
        (c.d_buf = 1 * c.lit_bufsize),
        (c.l_buf = 3 * c.lit_bufsize),
        (c.level = n),
        (c.strategy = o),
        (c.method = r),
        Z(e)
      );
    }
    function we(e, t) {
      return Ce(e, t, C, T, E, x);
    }
    function Q(e, t) {
      var r, a, m, g;
      if (!e || !e.state || t > u || t < 0) return e ? fe(e, p) : p;
      if (
        ((a = e.state),
        !e.output ||
          (!e.input && e.avail_in !== 0) ||
          (a.status === ce && t !== l))
      )
        return fe(e, e.avail_out === 0 ? h : p);
      if (
        ((a.strm = e), (r = a.last_flush), (a.last_flush = t), a.status === re)
      ) {
        if (a.wrap === 2)
          ((e.adler = 0),
            R(a, 31),
            R(a, 139),
            R(a, 8),
            a.gzhead
              ? (R(
                  a,
                  +!!a.gzhead.text +
                    (a.gzhead.hcrc ? 2 : 0) +
                    (a.gzhead.extra ? 4 : 0) +
                    (a.gzhead.name ? 8 : 0) +
                    (a.gzhead.comment ? 16 : 0),
                ),
                R(a, a.gzhead.time & 255),
                R(a, (a.gzhead.time >> 8) & 255),
                R(a, (a.gzhead.time >> 16) & 255),
                R(a, (a.gzhead.time >> 24) & 255),
                R(
                  a,
                  a.level === 9 ? 2 : a.strategy >= v || a.level < 2 ? 4 : 0,
                ),
                R(a, a.gzhead.os & 255),
                a.gzhead.extra &&
                  a.gzhead.extra.length &&
                  (R(a, a.gzhead.extra.length & 255),
                  R(a, (a.gzhead.extra.length >> 8) & 255)),
                a.gzhead.hcrc &&
                  (e.adler = i(e.adler, a.pending_buf, a.pending, 0)),
                (a.gzindex = 0),
                (a.status = ie))
              : (R(a, 0),
                R(a, 0),
                R(a, 0),
                R(a, 0),
                R(a, 0),
                R(
                  a,
                  a.level === 9 ? 2 : a.strategy >= v || a.level < 2 ? 4 : 0,
                ),
                R(a, de),
                (a.status = se)));
        else {
          var _ = (C + ((a.w_bits - 8) << 4)) << 8,
            b = -1;
          ((b =
            a.strategy >= v || a.level < 2
              ? 0
              : a.level < 6
                ? 1
                : a.level === 6
                  ? 2
                  : 3),
            (_ |= b << 6),
            a.strstart !== 0 && (_ |= ne),
            (_ += 31 - (_ % 31)),
            (a.status = se),
            z(a, _),
            a.strstart !== 0 && (z(a, e.adler >>> 16), z(a, e.adler & 65535)),
            (e.adler = 1));
        }
      }
      if (a.status === ie) {
        if (a.gzhead.extra) {
          for (
            m = a.pending;
            a.gzindex < (a.gzhead.extra.length & 65535) &&
            !(
              a.pending === a.pending_buf_size &&
              (a.gzhead.hcrc &&
                a.pending > m &&
                (e.adler = i(e.adler, a.pending_buf, a.pending - m, m)),
              me(e),
              (m = a.pending),
              a.pending === a.pending_buf_size)
            );
          )
            (R(a, a.gzhead.extra[a.gzindex] & 255), a.gzindex++);
          (a.gzhead.hcrc &&
            a.pending > m &&
            (e.adler = i(e.adler, a.pending_buf, a.pending - m, m)),
            a.gzindex === a.gzhead.extra.length &&
              ((a.gzindex = 0), (a.status = N)));
        } else a.status = N;
      }
      if (a.status === N) {
        if (a.gzhead.name) {
          m = a.pending;
          do {
            if (
              a.pending === a.pending_buf_size &&
              (a.gzhead.hcrc &&
                a.pending > m &&
                (e.adler = i(e.adler, a.pending_buf, a.pending - m, m)),
              me(e),
              (m = a.pending),
              a.pending === a.pending_buf_size)
            ) {
              g = 1;
              break;
            }
            ((g =
              a.gzindex < a.gzhead.name.length
                ? a.gzhead.name.charCodeAt(a.gzindex++) & 255
                : 0),
              R(a, g));
          } while (g !== 0);
          (a.gzhead.hcrc &&
            a.pending > m &&
            (e.adler = i(e.adler, a.pending_buf, a.pending - m, m)),
            g === 0 && ((a.gzindex = 0), (a.status = ae)));
        } else a.status = ae;
      }
      if (a.status === ae) {
        if (a.gzhead.comment) {
          m = a.pending;
          do {
            if (
              a.pending === a.pending_buf_size &&
              (a.gzhead.hcrc &&
                a.pending > m &&
                (e.adler = i(e.adler, a.pending_buf, a.pending - m, m)),
              me(e),
              (m = a.pending),
              a.pending === a.pending_buf_size)
            ) {
              g = 1;
              break;
            }
            ((g =
              a.gzindex < a.gzhead.comment.length
                ? a.gzhead.comment.charCodeAt(a.gzindex++) & 255
                : 0),
              R(a, g));
          } while (g !== 0);
          (a.gzhead.hcrc &&
            a.pending > m &&
            (e.adler = i(e.adler, a.pending_buf, a.pending - m, m)),
            g === 0 && (a.status = oe));
        } else a.status = oe;
      }
      if (
        (a.status === oe &&
          (a.gzhead.hcrc
            ? (a.pending + 2 > a.pending_buf_size && me(e),
              a.pending + 2 <= a.pending_buf_size &&
                (R(a, e.adler & 255),
                R(a, (e.adler >> 8) & 255),
                (e.adler = 0),
                (a.status = se)))
            : (a.status = se)),
        a.pending !== 0)
      ) {
        if ((me(e), e.avail_out === 0)) return ((a.last_flush = -1), d);
      } else if (e.avail_in === 0 && I(t) <= I(r) && t !== l) return fe(e, h);
      if (a.status === ce && e.avail_in !== 0) return fe(e, h);
      if (
        e.avail_in !== 0 ||
        a.lookahead !== 0 ||
        (t !== o && a.status !== ce)
      ) {
        var x =
          a.strategy === v
            ? ye(a, t)
            : a.strategy === y
              ? ve(a, t)
              : Y[a.level].func(a, t);
        if (((x === le || x === ue) && (a.status = ce), x === P || x === le))
          return (e.avail_out === 0 && (a.last_flush = -1), d);
        if (
          x === F &&
          (t === s
            ? n._tr_align(a)
            : t !== u &&
              (n._tr_stored_block(a, 0, 0, !1),
              t === c &&
                (pe(a.head),
                a.lookahead === 0 &&
                  ((a.strstart = 0), (a.block_start = 0), (a.insert = 0)))),
          me(e),
          e.avail_out === 0)
        )
          return ((a.last_flush = -1), d);
      }
      return t === l
        ? a.wrap <= 0
          ? f
          : (a.wrap === 2
              ? (R(a, e.adler & 255),
                R(a, (e.adler >> 8) & 255),
                R(a, (e.adler >> 16) & 255),
                R(a, (e.adler >> 24) & 255),
                R(a, e.total_in & 255),
                R(a, (e.total_in >> 8) & 255),
                R(a, (e.total_in >> 16) & 255),
                R(a, (e.total_in >> 24) & 255))
              : (z(a, e.adler >>> 16), z(a, e.adler & 65535)),
            me(e),
            a.wrap > 0 && (a.wrap = -a.wrap),
            a.pending === 0 ? f : d)
        : d;
    }
    function Te(e) {
      var t;
      return !e || !e.state
        ? p
        : ((t = e.state.status),
          t !== re &&
          t !== ie &&
          t !== N &&
          t !== ae &&
          t !== oe &&
          t !== se &&
          t !== ce
            ? fe(e, p)
            : ((e.state = null), t === se ? fe(e, m) : d));
    }
    function $(e, n) {
      var i = n.length,
        a,
        o,
        s,
        c,
        l,
        u,
        f,
        m;
      if (
        !e ||
        !e.state ||
        ((a = e.state),
        (c = a.wrap),
        c === 2 || (c === 1 && a.status !== re) || a.lookahead)
      )
        return p;
      for (
        c === 1 && (e.adler = r(e.adler, n, i, 0)),
          a.wrap = 0,
          i >= a.w_size &&
            (c === 0 &&
              (pe(a.head),
              (a.strstart = 0),
              (a.block_start = 0),
              (a.insert = 0)),
            (m = new t.Buf8(a.w_size)),
            t.arraySet(m, n, i - a.w_size, a.w_size, 0),
            (n = m),
            (i = a.w_size)),
          l = e.avail_in,
          u = e.next_in,
          f = e.input,
          e.avail_in = i,
          e.next_in = 0,
          e.input = n,
          G(a);
        a.lookahead >= A;
      ) {
        ((o = a.strstart), (s = a.lookahead - (A - 1)));
        do
          ((a.ins_h =
            ((a.ins_h << a.hash_shift) ^ a.window[o + A - 1]) & a.hash_mask),
            (a.prev[o & a.w_mask] = a.head[a.ins_h]),
            (a.head[a.ins_h] = o),
            o++);
        while (--s);
        ((a.strstart = o), (a.lookahead = A - 1), G(a));
      }
      return (
        (a.strstart += a.lookahead),
        (a.block_start = a.strstart),
        (a.insert = a.lookahead),
        (a.lookahead = 0),
        (a.match_length = a.prev_length = A - 1),
        (a.match_available = 0),
        (e.next_in = u),
        (e.input = f),
        (e.avail_in = l),
        (a.wrap = c),
        d
      );
    }
    ((e.deflateInit = we),
      (e.deflateInit2 = Ce),
      (e.deflateReset = Z),
      (e.deflateResetKeep = X),
      (e.deflateSetHeader = Se),
      (e.deflate = Q),
      (e.deflateEnd = Te),
      (e.deflateSetDictionary = $),
      (e.deflateInfo = `pako deflate (from Nodeca project)`));
  }),
  W = t((e) => {
    var t = B(),
      n = !0,
      r = !0;
    try {
      String.fromCharCode.apply(null, [0]);
    } catch {
      n = !1;
    }
    try {
      String.fromCharCode.apply(null, new Uint8Array(1));
    } catch {
      r = !1;
    }
    for (var i = new t.Buf8(256), a = 0; a < 256; a++)
      i[a] =
        a >= 252
          ? 6
          : a >= 248
            ? 5
            : a >= 240
              ? 4
              : a >= 224
                ? 3
                : a >= 192
                  ? 2
                  : 1;
    ((i[254] = i[254] = 1),
      (e.string2buf = function (e) {
        var n,
          r,
          i,
          a,
          o,
          s = e.length,
          c = 0;
        for (a = 0; a < s; a++)
          ((r = e.charCodeAt(a)),
            (r & 64512) == 55296 &&
              a + 1 < s &&
              ((i = e.charCodeAt(a + 1)),
              (i & 64512) == 56320 &&
                ((r = 65536 + ((r - 55296) << 10) + (i - 56320)), a++)),
            (c += r < 128 ? 1 : r < 2048 ? 2 : r < 65536 ? 3 : 4));
        for (n = new t.Buf8(c), o = 0, a = 0; o < c; a++)
          ((r = e.charCodeAt(a)),
            (r & 64512) == 55296 &&
              a + 1 < s &&
              ((i = e.charCodeAt(a + 1)),
              (i & 64512) == 56320 &&
                ((r = 65536 + ((r - 55296) << 10) + (i - 56320)), a++)),
            r < 128
              ? (n[o++] = r)
              : r < 2048
                ? ((n[o++] = 192 | (r >>> 6)), (n[o++] = 128 | (r & 63)))
                : r < 65536
                  ? ((n[o++] = 224 | (r >>> 12)),
                    (n[o++] = 128 | ((r >>> 6) & 63)),
                    (n[o++] = 128 | (r & 63)))
                  : ((n[o++] = 240 | (r >>> 18)),
                    (n[o++] = 128 | ((r >>> 12) & 63)),
                    (n[o++] = 128 | ((r >>> 6) & 63)),
                    (n[o++] = 128 | (r & 63))));
        return n;
      }));
    function o(e, i) {
      if (i < 65534 && ((e.subarray && r) || (!e.subarray && n)))
        return String.fromCharCode.apply(null, t.shrinkBuf(e, i));
      for (var a = ``, o = 0; o < i; o++) a += String.fromCharCode(e[o]);
      return a;
    }
    ((e.buf2binstring = function (e) {
      return o(e, e.length);
    }),
      (e.binstring2buf = function (e) {
        for (var n = new t.Buf8(e.length), r = 0, i = n.length; r < i; r++)
          n[r] = e.charCodeAt(r);
        return n;
      }),
      (e.buf2string = function (e, t) {
        var n,
          r,
          a,
          s,
          c = t || e.length,
          l = Array(c * 2);
        for (r = 0, n = 0; n < c;)
          if (((a = e[n++]), a < 128)) l[r++] = a;
          else if (((s = i[a]), s > 4)) ((l[r++] = 65533), (n += s - 1));
          else {
            for (a &= s === 2 ? 31 : s === 3 ? 15 : 7; s > 1 && n < c;)
              ((a = (a << 6) | (e[n++] & 63)), s--);
            s > 1
              ? (l[r++] = 65533)
              : a < 65536
                ? (l[r++] = a)
                : ((a -= 65536),
                  (l[r++] = 55296 | ((a >> 10) & 1023)),
                  (l[r++] = 56320 | (a & 1023)));
          }
        return o(l, r);
      }),
      (e.utf8border = function (e, t) {
        var n;
        for (
          t ||= e.length, t > e.length && (t = e.length), n = t - 1;
          n >= 0 && (e[n] & 192) == 128;
        )
          n--;
        return n < 0 || n === 0 ? t : n + i[e[n]] > t ? n : t;
      }));
  }),
  G = t((e, t) => {
    function n() {
      ((this.input = null),
        (this.next_in = 0),
        (this.avail_in = 0),
        (this.total_in = 0),
        (this.output = null),
        (this.next_out = 0),
        (this.avail_out = 0),
        (this.total_out = 0),
        (this.msg = ``),
        (this.state = null),
        (this.data_type = 2),
        (this.adler = 0));
    }
    t.exports = n;
  }),
  _e = t((e) => {
    var t = U(),
      n = B(),
      r = W(),
      i = H(),
      a = G(),
      o = Object.prototype.toString,
      s = 0,
      c = 4,
      l = 0,
      u = 1,
      d = 2,
      f = -1,
      p = 0,
      m = 8;
    function h(e) {
      if (!(this instanceof h)) return new h(e);
      this.options = n.assign(
        {
          level: f,
          method: m,
          chunkSize: 16384,
          windowBits: 15,
          memLevel: 8,
          strategy: p,
          to: ``,
        },
        e || {},
      );
      var s = this.options;
      (s.raw && s.windowBits > 0
        ? (s.windowBits = -s.windowBits)
        : s.gzip &&
          s.windowBits > 0 &&
          s.windowBits < 16 &&
          (s.windowBits += 16),
        (this.err = 0),
        (this.msg = ``),
        (this.ended = !1),
        (this.chunks = []),
        (this.strm = new a()),
        (this.strm.avail_out = 0));
      var c = t.deflateInit2(
        this.strm,
        s.level,
        s.method,
        s.windowBits,
        s.memLevel,
        s.strategy,
      );
      if (c !== l) throw Error(i[c]);
      if ((s.header && t.deflateSetHeader(this.strm, s.header), s.dictionary)) {
        var u =
          typeof s.dictionary == `string`
            ? r.string2buf(s.dictionary)
            : o.call(s.dictionary) === `[object ArrayBuffer]`
              ? new Uint8Array(s.dictionary)
              : s.dictionary;
        if (((c = t.deflateSetDictionary(this.strm, u)), c !== l))
          throw Error(i[c]);
        this._dict_set = !0;
      }
    }
    ((h.prototype.push = function (e, i) {
      var a = this.strm,
        f = this.options.chunkSize,
        p,
        m;
      if (this.ended) return !1;
      ((m = i === ~~i ? i : i === !0 ? c : s),
        (a.input =
          typeof e == `string`
            ? r.string2buf(e)
            : o.call(e) === `[object ArrayBuffer]`
              ? new Uint8Array(e)
              : e),
        (a.next_in = 0),
        (a.avail_in = a.input.length));
      do {
        if (
          (a.avail_out === 0 &&
            ((a.output = new n.Buf8(f)), (a.next_out = 0), (a.avail_out = f)),
          (p = t.deflate(a, m)),
          p !== u && p !== l)
        )
          return (this.onEnd(p), (this.ended = !0), !1);
        (a.avail_out === 0 || (a.avail_in === 0 && (m === c || m === d))) &&
          (this.options.to === `string`
            ? this.onData(r.buf2binstring(n.shrinkBuf(a.output, a.next_out)))
            : this.onData(n.shrinkBuf(a.output, a.next_out)));
      } while ((a.avail_in > 0 || a.avail_out === 0) && p !== u);
      return m === c
        ? ((p = t.deflateEnd(this.strm)),
          this.onEnd(p),
          (this.ended = !0),
          p === l)
        : (m === d && (this.onEnd(l), (a.avail_out = 0)), !0);
    }),
      (h.prototype.onData = function (e) {
        this.chunks.push(e);
      }),
      (h.prototype.onEnd = function (e) {
        (e === l &&
          (this.result =
            this.options.to === `string`
              ? this.chunks.join(``)
              : n.flattenChunks(this.chunks)),
          (this.chunks = []),
          (this.err = e),
          (this.msg = this.strm.msg));
      }));
    function g(e, t) {
      var n = new h(t);
      if ((n.push(e, !0), n.err)) throw n.msg || i[n.err];
      return n.result;
    }
    function _(e, t) {
      return ((t ||= {}), (t.raw = !0), g(e, t));
    }
    function v(e, t) {
      return ((t ||= {}), (t.gzip = !0), g(e, t));
    }
    ((e.Deflate = h), (e.deflate = g), (e.deflateRaw = _), (e.gzip = v));
  }),
  K = t((e, t) => {
    t.exports = function (e, t) {
      var n = e.state,
        r = e.next_in,
        i,
        a,
        o,
        s,
        c,
        l,
        u,
        d,
        f,
        p,
        m,
        h,
        g,
        _,
        v,
        y,
        b,
        x,
        S,
        C,
        w,
        T = e.input,
        E;
      ((i = r + (e.avail_in - 5)),
        (a = e.next_out),
        (E = e.output),
        (o = a - (t - e.avail_out)),
        (s = a + (e.avail_out - 257)),
        (c = n.dmax),
        (l = n.wsize),
        (u = n.whave),
        (d = n.wnext),
        (f = n.window),
        (p = n.hold),
        (m = n.bits),
        (h = n.lencode),
        (g = n.distcode),
        (_ = (1 << n.lenbits) - 1),
        (v = (1 << n.distbits) - 1));
      top: do {
        (m < 15 && ((p += T[r++] << m), (m += 8), (p += T[r++] << m), (m += 8)),
          (y = h[p & _]));
        dolen: for (;;) {
          if (
            ((b = y >>> 24),
            (p >>>= b),
            (m -= b),
            (b = (y >>> 16) & 255),
            b === 0)
          )
            E[a++] = y & 65535;
          else if (b & 16) {
            ((x = y & 65535),
              (b &= 15),
              b &&
                (m < b && ((p += T[r++] << m), (m += 8)),
                (x += p & ((1 << b) - 1)),
                (p >>>= b),
                (m -= b)),
              m < 15 &&
                ((p += T[r++] << m), (m += 8), (p += T[r++] << m), (m += 8)),
              (y = g[p & v]));
            dodist: for (;;) {
              if (
                ((b = y >>> 24),
                (p >>>= b),
                (m -= b),
                (b = (y >>> 16) & 255),
                b & 16)
              ) {
                if (
                  ((S = y & 65535),
                  (b &= 15),
                  m < b &&
                    ((p += T[r++] << m),
                    (m += 8),
                    m < b && ((p += T[r++] << m), (m += 8))),
                  (S += p & ((1 << b) - 1)),
                  S > c)
                ) {
                  ((e.msg = `invalid distance too far back`), (n.mode = 30));
                  break top;
                }
                if (((p >>>= b), (m -= b), (b = a - o), S > b)) {
                  if (((b = S - b), b > u && n.sane)) {
                    ((e.msg = `invalid distance too far back`), (n.mode = 30));
                    break top;
                  }
                  if (((C = 0), (w = f), d === 0)) {
                    if (((C += l - b), b < x)) {
                      x -= b;
                      do E[a++] = f[C++];
                      while (--b);
                      ((C = a - S), (w = E));
                    }
                  } else if (d < b) {
                    if (((C += l + d - b), (b -= d), b < x)) {
                      x -= b;
                      do E[a++] = f[C++];
                      while (--b);
                      if (((C = 0), d < x)) {
                        ((b = d), (x -= b));
                        do E[a++] = f[C++];
                        while (--b);
                        ((C = a - S), (w = E));
                      }
                    }
                  } else if (((C += d - b), b < x)) {
                    x -= b;
                    do E[a++] = f[C++];
                    while (--b);
                    ((C = a - S), (w = E));
                  }
                  for (; x > 2;)
                    ((E[a++] = w[C++]),
                      (E[a++] = w[C++]),
                      (E[a++] = w[C++]),
                      (x -= 3));
                  x && ((E[a++] = w[C++]), x > 1 && (E[a++] = w[C++]));
                } else {
                  C = a - S;
                  do
                    ((E[a++] = E[C++]),
                      (E[a++] = E[C++]),
                      (E[a++] = E[C++]),
                      (x -= 3));
                  while (x > 2);
                  x && ((E[a++] = E[C++]), x > 1 && (E[a++] = E[C++]));
                }
              } else if (b & 64) {
                ((e.msg = `invalid distance code`), (n.mode = 30));
                break top;
              } else {
                y = g[(y & 65535) + (p & ((1 << b) - 1))];
                continue dodist;
              }
              break;
            }
          } else if (!(b & 64)) {
            y = h[(y & 65535) + (p & ((1 << b) - 1))];
            continue dolen;
          } else if (b & 32) {
            n.mode = 12;
            break top;
          } else {
            ((e.msg = `invalid literal/length code`), (n.mode = 30));
            break top;
          }
          break;
        }
      } while (r < i && a < s);
      ((x = m >> 3),
        (r -= x),
        (m -= x << 3),
        (p &= (1 << m) - 1),
        (e.next_in = r),
        (e.next_out = a),
        (e.avail_in = r < i ? 5 + (i - r) : 5 - (r - i)),
        (e.avail_out = a < s ? 257 + (s - a) : 257 - (a - s)),
        (n.hold = p),
        (n.bits = m));
    };
  }),
  q = t((e, t) => {
    var n = B(),
      r = 15,
      i = 852,
      a = 592,
      o = 0,
      s = 1,
      c = 2,
      l = [
        3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59,
        67, 83, 99, 115, 131, 163, 195, 227, 258, 0, 0,
      ],
      u = [
        16, 16, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 18, 18, 18, 18, 19, 19,
        19, 19, 20, 20, 20, 20, 21, 21, 21, 21, 16, 72, 78,
      ],
      d = [
        1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385,
        513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577,
        0, 0,
      ],
      f = [
        16, 16, 16, 16, 17, 17, 18, 18, 19, 19, 20, 20, 21, 21, 22, 22, 23, 23,
        24, 24, 25, 25, 26, 26, 27, 27, 28, 28, 29, 29, 64, 64,
      ];
    t.exports = function (e, t, p, m, h, g, _, v) {
      var y = v.bits,
        b = 0,
        x = 0,
        S = 0,
        C = 0,
        w = 0,
        T = 0,
        E = 0,
        D = 0,
        ee = 0,
        te = 0,
        O,
        k,
        A,
        j,
        M,
        ne = null,
        re = 0,
        ie,
        N = new n.Buf16(r + 1),
        ae = new n.Buf16(r + 1),
        oe = null,
        se = 0,
        ce,
        P,
        F;
      for (b = 0; b <= r; b++) N[b] = 0;
      for (x = 0; x < m; x++) N[t[p + x]]++;
      for (w = y, C = r; C >= 1 && N[C] === 0; C--);
      if ((w > C && (w = C), C === 0))
        return ((h[g++] = 20971520), (h[g++] = 20971520), (v.bits = 1), 0);
      for (S = 1; S < C && N[S] === 0; S++);
      for (w < S && (w = S), D = 1, b = 1; b <= r; b++)
        if (((D <<= 1), (D -= N[b]), D < 0)) return -1;
      if (D > 0 && (e === o || C !== 1)) return -1;
      for (ae[1] = 0, b = 1; b < r; b++) ae[b + 1] = ae[b] + N[b];
      for (x = 0; x < m; x++) t[p + x] !== 0 && (_[ae[t[p + x]]++] = x);
      if (
        (e === o
          ? ((ne = oe = _), (ie = 19))
          : e === s
            ? ((ne = l), (re -= 257), (oe = u), (se -= 257), (ie = 256))
            : ((ne = d), (oe = f), (ie = -1)),
        (te = 0),
        (x = 0),
        (b = S),
        (M = g),
        (T = w),
        (E = 0),
        (A = -1),
        (ee = 1 << w),
        (j = ee - 1),
        (e === s && ee > i) || (e === c && ee > a))
      )
        return 1;
      for (;;) {
        ((ce = b - E),
          _[x] < ie
            ? ((P = 0), (F = _[x]))
            : _[x] > ie
              ? ((P = oe[se + _[x]]), (F = ne[re + _[x]]))
              : ((P = 96), (F = 0)),
          (O = 1 << (b - E)),
          (k = 1 << T),
          (S = k));
        do ((k -= O), (h[M + (te >> E) + k] = (ce << 24) | (P << 16) | F));
        while (k !== 0);
        for (O = 1 << (b - 1); te & O;) O >>= 1;
        if (
          (O === 0 ? (te = 0) : ((te &= O - 1), (te += O)), x++, --N[b] === 0)
        ) {
          if (b === C) break;
          b = t[p + _[x]];
        }
        if (b > w && (te & j) !== A) {
          for (
            E === 0 && (E = w), M += S, T = b - E, D = 1 << T;
            T + E < C && ((D -= N[T + E]), !(D <= 0));
          )
            (T++, (D <<= 1));
          if (((ee += 1 << T), (e === s && ee > i) || (e === c && ee > a)))
            return 1;
          ((A = te & j), (h[A] = (w << 24) | (T << 16) | (M - g)));
        }
      }
      return (
        te !== 0 && (h[M + te] = ((b - E) << 24) | 4194304), (v.bits = w), 0
      );
    };
  }),
  ve = t((e) => {
    var t = B(),
      n = V(),
      r = ge(),
      i = K(),
      a = q(),
      o = 0,
      s = 1,
      c = 2,
      l = 4,
      u = 5,
      d = 6,
      f = 0,
      p = 1,
      m = 2,
      h = -2,
      g = -3,
      _ = -4,
      v = -5,
      y = 8,
      b = 1,
      x = 2,
      S = 3,
      C = 4,
      w = 5,
      T = 6,
      E = 7,
      D = 8,
      ee = 9,
      te = 10,
      O = 11,
      k = 12,
      A = 13,
      j = 14,
      M = 15,
      ne = 16,
      re = 17,
      ie = 18,
      N = 19,
      ae = 20,
      oe = 21,
      se = 22,
      ce = 23,
      P = 24,
      F = 25,
      le = 26,
      ue = 27,
      de = 28,
      fe = 29,
      I = 30,
      pe = 31,
      me = 32,
      L = 852,
      R = 592,
      z = 15;
    function he(e) {
      return (
        ((e >>> 24) & 255) +
        ((e >>> 8) & 65280) +
        ((e & 65280) << 8) +
        ((e & 255) << 24)
      );
    }
    function H() {
      ((this.mode = 0),
        (this.last = !1),
        (this.wrap = 0),
        (this.havedict = !1),
        (this.flags = 0),
        (this.dmax = 0),
        (this.check = 0),
        (this.total = 0),
        (this.head = null),
        (this.wbits = 0),
        (this.wsize = 0),
        (this.whave = 0),
        (this.wnext = 0),
        (this.window = null),
        (this.hold = 0),
        (this.bits = 0),
        (this.length = 0),
        (this.offset = 0),
        (this.extra = 0),
        (this.lencode = null),
        (this.distcode = null),
        (this.lenbits = 0),
        (this.distbits = 0),
        (this.ncode = 0),
        (this.nlen = 0),
        (this.ndist = 0),
        (this.have = 0),
        (this.next = null),
        (this.lens = new t.Buf16(320)),
        (this.work = new t.Buf16(288)),
        (this.lendyn = null),
        (this.distdyn = null),
        (this.sane = 0),
        (this.back = 0),
        (this.was = 0));
    }
    function U(e) {
      var n;
      return !e || !e.state
        ? h
        : ((n = e.state),
          (e.total_in = e.total_out = n.total = 0),
          (e.msg = ``),
          n.wrap && (e.adler = n.wrap & 1),
          (n.mode = b),
          (n.last = 0),
          (n.havedict = 0),
          (n.dmax = 32768),
          (n.head = null),
          (n.hold = 0),
          (n.bits = 0),
          (n.lencode = n.lendyn = new t.Buf32(L)),
          (n.distcode = n.distdyn = new t.Buf32(R)),
          (n.sane = 1),
          (n.back = -1),
          f);
    }
    function W(e) {
      var t;
      return !e || !e.state
        ? h
        : ((t = e.state), (t.wsize = 0), (t.whave = 0), (t.wnext = 0), U(e));
    }
    function G(e, t) {
      var n, r;
      return !e ||
        !e.state ||
        ((r = e.state),
        t < 0 ? ((n = 0), (t = -t)) : ((n = (t >> 4) + 1), t < 48 && (t &= 15)),
        t && (t < 8 || t > 15))
        ? h
        : (r.window !== null && r.wbits !== t && (r.window = null),
          (r.wrap = n),
          (r.wbits = t),
          W(e));
    }
    function _e(e, t) {
      var n, r;
      return e
        ? ((r = new H()),
          (e.state = r),
          (r.window = null),
          (n = G(e, t)),
          n !== f && (e.state = null),
          n)
        : h;
    }
    function ve(e) {
      return _e(e, z);
    }
    var ye = !0,
      J,
      Y;
    function be(e) {
      if (ye) {
        var n;
        for (J = new t.Buf32(512), Y = new t.Buf32(32), n = 0; n < 144;)
          e.lens[n++] = 8;
        for (; n < 256;) e.lens[n++] = 9;
        for (; n < 280;) e.lens[n++] = 7;
        for (; n < 288;) e.lens[n++] = 8;
        for (a(s, e.lens, 0, 288, J, 0, e.work, { bits: 9 }), n = 0; n < 32;)
          e.lens[n++] = 5;
        (a(c, e.lens, 0, 32, Y, 0, e.work, { bits: 5 }), (ye = !1));
      }
      ((e.lencode = J), (e.lenbits = 9), (e.distcode = Y), (e.distbits = 5));
    }
    function xe(e, n, r, i) {
      var a,
        o = e.state;
      return (
        o.window === null &&
          ((o.wsize = 1 << o.wbits),
          (o.wnext = 0),
          (o.whave = 0),
          (o.window = new t.Buf8(o.wsize))),
        i >= o.wsize
          ? (t.arraySet(o.window, n, r - o.wsize, o.wsize, 0),
            (o.wnext = 0),
            (o.whave = o.wsize))
          : ((a = o.wsize - o.wnext),
            a > i && (a = i),
            t.arraySet(o.window, n, r - i, a, o.wnext),
            (i -= a),
            i
              ? (t.arraySet(o.window, n, r - i, i, 0),
                (o.wnext = i),
                (o.whave = o.wsize))
              : ((o.wnext += a),
                o.wnext === o.wsize && (o.wnext = 0),
                o.whave < o.wsize && (o.whave += a))),
        0
      );
    }
    function X(e, L) {
      var R,
        z,
        B,
        V,
        ge,
        H,
        U,
        W,
        G,
        _e,
        K,
        q,
        ve,
        ye,
        J = 0,
        Y,
        X,
        Z,
        Se,
        Ce,
        we,
        Q,
        Te,
        $ = new t.Buf8(4),
        Ee,
        De,
        Oe = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];
      if (!e || !e.state || !e.output || (!e.input && e.avail_in !== 0))
        return h;
      ((R = e.state),
        R.mode === k && (R.mode = A),
        (ge = e.next_out),
        (B = e.output),
        (U = e.avail_out),
        (V = e.next_in),
        (z = e.input),
        (H = e.avail_in),
        (W = R.hold),
        (G = R.bits),
        (_e = H),
        (K = U),
        (Te = f));
      inf_leave: for (;;)
        switch (R.mode) {
          case b:
            if (R.wrap === 0) {
              R.mode = A;
              break;
            }
            for (; G < 16;) {
              if (H === 0) break inf_leave;
              (H--, (W += z[V++] << G), (G += 8));
            }
            if (R.wrap & 2 && W === 35615) {
              ((R.check = 0),
                ($[0] = W & 255),
                ($[1] = (W >>> 8) & 255),
                (R.check = r(R.check, $, 2, 0)),
                (W = 0),
                (G = 0),
                (R.mode = x));
              break;
            }
            if (
              ((R.flags = 0),
              R.head && (R.head.done = !1),
              !(R.wrap & 1) || (((W & 255) << 8) + (W >> 8)) % 31)
            ) {
              ((e.msg = `incorrect header check`), (R.mode = I));
              break;
            }
            if ((W & 15) !== y) {
              ((e.msg = `unknown compression method`), (R.mode = I));
              break;
            }
            if (((W >>>= 4), (G -= 4), (Q = (W & 15) + 8), R.wbits === 0))
              R.wbits = Q;
            else if (Q > R.wbits) {
              ((e.msg = `invalid window size`), (R.mode = I));
              break;
            }
            ((R.dmax = 1 << Q),
              (e.adler = R.check = 1),
              (R.mode = W & 512 ? te : k),
              (W = 0),
              (G = 0));
            break;
          case x:
            for (; G < 16;) {
              if (H === 0) break inf_leave;
              (H--, (W += z[V++] << G), (G += 8));
            }
            if (((R.flags = W), (R.flags & 255) !== y)) {
              ((e.msg = `unknown compression method`), (R.mode = I));
              break;
            }
            if (R.flags & 57344) {
              ((e.msg = `unknown header flags set`), (R.mode = I));
              break;
            }
            (R.head && (R.head.text = (W >> 8) & 1),
              R.flags & 512 &&
                (($[0] = W & 255),
                ($[1] = (W >>> 8) & 255),
                (R.check = r(R.check, $, 2, 0))),
              (W = 0),
              (G = 0),
              (R.mode = S));
          case S:
            for (; G < 32;) {
              if (H === 0) break inf_leave;
              (H--, (W += z[V++] << G), (G += 8));
            }
            (R.head && (R.head.time = W),
              R.flags & 512 &&
                (($[0] = W & 255),
                ($[1] = (W >>> 8) & 255),
                ($[2] = (W >>> 16) & 255),
                ($[3] = (W >>> 24) & 255),
                (R.check = r(R.check, $, 4, 0))),
              (W = 0),
              (G = 0),
              (R.mode = C));
          case C:
            for (; G < 16;) {
              if (H === 0) break inf_leave;
              (H--, (W += z[V++] << G), (G += 8));
            }
            (R.head && ((R.head.xflags = W & 255), (R.head.os = W >> 8)),
              R.flags & 512 &&
                (($[0] = W & 255),
                ($[1] = (W >>> 8) & 255),
                (R.check = r(R.check, $, 2, 0))),
              (W = 0),
              (G = 0),
              (R.mode = w));
          case w:
            if (R.flags & 1024) {
              for (; G < 16;) {
                if (H === 0) break inf_leave;
                (H--, (W += z[V++] << G), (G += 8));
              }
              ((R.length = W),
                R.head && (R.head.extra_len = W),
                R.flags & 512 &&
                  (($[0] = W & 255),
                  ($[1] = (W >>> 8) & 255),
                  (R.check = r(R.check, $, 2, 0))),
                (W = 0),
                (G = 0));
            } else R.head && (R.head.extra = null);
            R.mode = T;
          case T:
            if (
              R.flags & 1024 &&
              ((q = R.length),
              q > H && (q = H),
              q &&
                (R.head &&
                  ((Q = R.head.extra_len - R.length),
                  R.head.extra || (R.head.extra = Array(R.head.extra_len)),
                  t.arraySet(R.head.extra, z, V, q, Q)),
                R.flags & 512 && (R.check = r(R.check, z, q, V)),
                (H -= q),
                (V += q),
                (R.length -= q)),
              R.length)
            )
              break inf_leave;
            ((R.length = 0), (R.mode = E));
          case E:
            if (R.flags & 2048) {
              if (H === 0) break inf_leave;
              q = 0;
              do
                ((Q = z[V + q++]),
                  R.head &&
                    Q &&
                    R.length < 65536 &&
                    (R.head.name += String.fromCharCode(Q)));
              while (Q && q < H);
              if (
                (R.flags & 512 && (R.check = r(R.check, z, q, V)),
                (H -= q),
                (V += q),
                Q)
              )
                break inf_leave;
            } else R.head && (R.head.name = null);
            ((R.length = 0), (R.mode = D));
          case D:
            if (R.flags & 4096) {
              if (H === 0) break inf_leave;
              q = 0;
              do
                ((Q = z[V + q++]),
                  R.head &&
                    Q &&
                    R.length < 65536 &&
                    (R.head.comment += String.fromCharCode(Q)));
              while (Q && q < H);
              if (
                (R.flags & 512 && (R.check = r(R.check, z, q, V)),
                (H -= q),
                (V += q),
                Q)
              )
                break inf_leave;
            } else R.head && (R.head.comment = null);
            R.mode = ee;
          case ee:
            if (R.flags & 512) {
              for (; G < 16;) {
                if (H === 0) break inf_leave;
                (H--, (W += z[V++] << G), (G += 8));
              }
              if (W !== (R.check & 65535)) {
                ((e.msg = `header crc mismatch`), (R.mode = I));
                break;
              }
              ((W = 0), (G = 0));
            }
            (R.head && ((R.head.hcrc = (R.flags >> 9) & 1), (R.head.done = !0)),
              (e.adler = R.check = 0),
              (R.mode = k));
            break;
          case te:
            for (; G < 32;) {
              if (H === 0) break inf_leave;
              (H--, (W += z[V++] << G), (G += 8));
            }
            ((e.adler = R.check = he(W)), (W = 0), (G = 0), (R.mode = O));
          case O:
            if (R.havedict === 0)
              return (
                (e.next_out = ge),
                (e.avail_out = U),
                (e.next_in = V),
                (e.avail_in = H),
                (R.hold = W),
                (R.bits = G),
                m
              );
            ((e.adler = R.check = 1), (R.mode = k));
          case k:
            if (L === u || L === d) break inf_leave;
          case A:
            if (R.last) {
              ((W >>>= G & 7), (G -= G & 7), (R.mode = ue));
              break;
            }
            for (; G < 3;) {
              if (H === 0) break inf_leave;
              (H--, (W += z[V++] << G), (G += 8));
            }
            switch (((R.last = W & 1), (W >>>= 1), --G, W & 3)) {
              case 0:
                R.mode = j;
                break;
              case 1:
                if ((be(R), (R.mode = ae), L === d)) {
                  ((W >>>= 2), (G -= 2));
                  break inf_leave;
                }
                break;
              case 2:
                R.mode = re;
                break;
              case 3:
                ((e.msg = `invalid block type`), (R.mode = I));
            }
            ((W >>>= 2), (G -= 2));
            break;
          case j:
            for (W >>>= G & 7, G -= G & 7; G < 32;) {
              if (H === 0) break inf_leave;
              (H--, (W += z[V++] << G), (G += 8));
            }
            if ((W & 65535) != ((W >>> 16) ^ 65535)) {
              ((e.msg = `invalid stored block lengths`), (R.mode = I));
              break;
            }
            if (
              ((R.length = W & 65535), (W = 0), (G = 0), (R.mode = M), L === d)
            )
              break inf_leave;
          case M:
            R.mode = ne;
          case ne:
            if (((q = R.length), q)) {
              if ((q > H && (q = H), q > U && (q = U), q === 0))
                break inf_leave;
              (t.arraySet(B, z, V, q, ge),
                (H -= q),
                (V += q),
                (U -= q),
                (ge += q),
                (R.length -= q));
              break;
            }
            R.mode = k;
            break;
          case re:
            for (; G < 14;) {
              if (H === 0) break inf_leave;
              (H--, (W += z[V++] << G), (G += 8));
            }
            if (
              ((R.nlen = (W & 31) + 257),
              (W >>>= 5),
              (G -= 5),
              (R.ndist = (W & 31) + 1),
              (W >>>= 5),
              (G -= 5),
              (R.ncode = (W & 15) + 4),
              (W >>>= 4),
              (G -= 4),
              R.nlen > 286 || R.ndist > 30)
            ) {
              ((e.msg = `too many length or distance symbols`), (R.mode = I));
              break;
            }
            ((R.have = 0), (R.mode = ie));
          case ie:
            for (; R.have < R.ncode;) {
              for (; G < 3;) {
                if (H === 0) break inf_leave;
                (H--, (W += z[V++] << G), (G += 8));
              }
              ((R.lens[Oe[R.have++]] = W & 7), (W >>>= 3), (G -= 3));
            }
            for (; R.have < 19;) R.lens[Oe[R.have++]] = 0;
            if (
              ((R.lencode = R.lendyn),
              (R.lenbits = 7),
              (Ee = { bits: R.lenbits }),
              (Te = a(o, R.lens, 0, 19, R.lencode, 0, R.work, Ee)),
              (R.lenbits = Ee.bits),
              Te)
            ) {
              ((e.msg = `invalid code lengths set`), (R.mode = I));
              break;
            }
            ((R.have = 0), (R.mode = N));
          case N:
            for (; R.have < R.nlen + R.ndist;) {
              for (
                ;
                (J = R.lencode[W & ((1 << R.lenbits) - 1)]),
                  (Y = J >>> 24),
                  (X = (J >>> 16) & 255),
                  (Z = J & 65535),
                  !(Y <= G);
              ) {
                if (H === 0) break inf_leave;
                (H--, (W += z[V++] << G), (G += 8));
              }
              if (Z < 16) ((W >>>= Y), (G -= Y), (R.lens[R.have++] = Z));
              else {
                if (Z === 16) {
                  for (De = Y + 2; G < De;) {
                    if (H === 0) break inf_leave;
                    (H--, (W += z[V++] << G), (G += 8));
                  }
                  if (((W >>>= Y), (G -= Y), R.have === 0)) {
                    ((e.msg = `invalid bit length repeat`), (R.mode = I));
                    break;
                  }
                  ((Q = R.lens[R.have - 1]),
                    (q = 3 + (W & 3)),
                    (W >>>= 2),
                    (G -= 2));
                } else if (Z === 17) {
                  for (De = Y + 3; G < De;) {
                    if (H === 0) break inf_leave;
                    (H--, (W += z[V++] << G), (G += 8));
                  }
                  ((W >>>= Y),
                    (G -= Y),
                    (Q = 0),
                    (q = 3 + (W & 7)),
                    (W >>>= 3),
                    (G -= 3));
                } else {
                  for (De = Y + 7; G < De;) {
                    if (H === 0) break inf_leave;
                    (H--, (W += z[V++] << G), (G += 8));
                  }
                  ((W >>>= Y),
                    (G -= Y),
                    (Q = 0),
                    (q = 11 + (W & 127)),
                    (W >>>= 7),
                    (G -= 7));
                }
                if (R.have + q > R.nlen + R.ndist) {
                  ((e.msg = `invalid bit length repeat`), (R.mode = I));
                  break;
                }
                for (; q--;) R.lens[R.have++] = Q;
              }
            }
            if (R.mode === I) break;
            if (R.lens[256] === 0) {
              ((e.msg = `invalid code -- missing end-of-block`), (R.mode = I));
              break;
            }
            if (
              ((R.lenbits = 9),
              (Ee = { bits: R.lenbits }),
              (Te = a(s, R.lens, 0, R.nlen, R.lencode, 0, R.work, Ee)),
              (R.lenbits = Ee.bits),
              Te)
            ) {
              ((e.msg = `invalid literal/lengths set`), (R.mode = I));
              break;
            }
            if (
              ((R.distbits = 6),
              (R.distcode = R.distdyn),
              (Ee = { bits: R.distbits }),
              (Te = a(c, R.lens, R.nlen, R.ndist, R.distcode, 0, R.work, Ee)),
              (R.distbits = Ee.bits),
              Te)
            ) {
              ((e.msg = `invalid distances set`), (R.mode = I));
              break;
            }
            if (((R.mode = ae), L === d)) break inf_leave;
          case ae:
            R.mode = oe;
          case oe:
            if (H >= 6 && U >= 258) {
              ((e.next_out = ge),
                (e.avail_out = U),
                (e.next_in = V),
                (e.avail_in = H),
                (R.hold = W),
                (R.bits = G),
                i(e, K),
                (ge = e.next_out),
                (B = e.output),
                (U = e.avail_out),
                (V = e.next_in),
                (z = e.input),
                (H = e.avail_in),
                (W = R.hold),
                (G = R.bits),
                R.mode === k && (R.back = -1));
              break;
            }
            for (
              R.back = 0;
              (J = R.lencode[W & ((1 << R.lenbits) - 1)]),
                (Y = J >>> 24),
                (X = (J >>> 16) & 255),
                (Z = J & 65535),
                !(Y <= G);
            ) {
              if (H === 0) break inf_leave;
              (H--, (W += z[V++] << G), (G += 8));
            }
            if (X && !(X & 240)) {
              for (
                Se = Y, Ce = X, we = Z;
                (J = R.lencode[we + ((W & ((1 << (Se + Ce)) - 1)) >> Se)]),
                  (Y = J >>> 24),
                  (X = (J >>> 16) & 255),
                  (Z = J & 65535),
                  !(Se + Y <= G);
              ) {
                if (H === 0) break inf_leave;
                (H--, (W += z[V++] << G), (G += 8));
              }
              ((W >>>= Se), (G -= Se), (R.back += Se));
            }
            if (
              ((W >>>= Y), (G -= Y), (R.back += Y), (R.length = Z), X === 0)
            ) {
              R.mode = le;
              break;
            }
            if (X & 32) {
              ((R.back = -1), (R.mode = k));
              break;
            }
            if (X & 64) {
              ((e.msg = `invalid literal/length code`), (R.mode = I));
              break;
            }
            ((R.extra = X & 15), (R.mode = se));
          case se:
            if (R.extra) {
              for (De = R.extra; G < De;) {
                if (H === 0) break inf_leave;
                (H--, (W += z[V++] << G), (G += 8));
              }
              ((R.length += W & ((1 << R.extra) - 1)),
                (W >>>= R.extra),
                (G -= R.extra),
                (R.back += R.extra));
            }
            ((R.was = R.length), (R.mode = ce));
          case ce:
            for (
              ;
              (J = R.distcode[W & ((1 << R.distbits) - 1)]),
                (Y = J >>> 24),
                (X = (J >>> 16) & 255),
                (Z = J & 65535),
                !(Y <= G);
            ) {
              if (H === 0) break inf_leave;
              (H--, (W += z[V++] << G), (G += 8));
            }
            if (!(X & 240)) {
              for (
                Se = Y, Ce = X, we = Z;
                (J = R.distcode[we + ((W & ((1 << (Se + Ce)) - 1)) >> Se)]),
                  (Y = J >>> 24),
                  (X = (J >>> 16) & 255),
                  (Z = J & 65535),
                  !(Se + Y <= G);
              ) {
                if (H === 0) break inf_leave;
                (H--, (W += z[V++] << G), (G += 8));
              }
              ((W >>>= Se), (G -= Se), (R.back += Se));
            }
            if (((W >>>= Y), (G -= Y), (R.back += Y), X & 64)) {
              ((e.msg = `invalid distance code`), (R.mode = I));
              break;
            }
            ((R.offset = Z), (R.extra = X & 15), (R.mode = P));
          case P:
            if (R.extra) {
              for (De = R.extra; G < De;) {
                if (H === 0) break inf_leave;
                (H--, (W += z[V++] << G), (G += 8));
              }
              ((R.offset += W & ((1 << R.extra) - 1)),
                (W >>>= R.extra),
                (G -= R.extra),
                (R.back += R.extra));
            }
            if (R.offset > R.dmax) {
              ((e.msg = `invalid distance too far back`), (R.mode = I));
              break;
            }
            R.mode = F;
          case F:
            if (U === 0) break inf_leave;
            if (((q = K - U), R.offset > q)) {
              if (((q = R.offset - q), q > R.whave && R.sane)) {
                ((e.msg = `invalid distance too far back`), (R.mode = I));
                break;
              }
              (q > R.wnext
                ? ((q -= R.wnext), (ve = R.wsize - q))
                : (ve = R.wnext - q),
                q > R.length && (q = R.length),
                (ye = R.window));
            } else ((ye = B), (ve = ge - R.offset), (q = R.length));
            (q > U && (q = U), (U -= q), (R.length -= q));
            do B[ge++] = ye[ve++];
            while (--q);
            R.length === 0 && (R.mode = oe);
            break;
          case le:
            if (U === 0) break inf_leave;
            ((B[ge++] = R.length), U--, (R.mode = oe));
            break;
          case ue:
            if (R.wrap) {
              for (; G < 32;) {
                if (H === 0) break inf_leave;
                (H--, (W |= z[V++] << G), (G += 8));
              }
              if (
                ((K -= U),
                (e.total_out += K),
                (R.total += K),
                K &&
                  (e.adler = R.check =
                    R.flags
                      ? r(R.check, B, K, ge - K)
                      : n(R.check, B, K, ge - K)),
                (K = U),
                (R.flags ? W : he(W)) !== R.check)
              ) {
                ((e.msg = `incorrect data check`), (R.mode = I));
                break;
              }
              ((W = 0), (G = 0));
            }
            R.mode = de;
          case de:
            if (R.wrap && R.flags) {
              for (; G < 32;) {
                if (H === 0) break inf_leave;
                (H--, (W += z[V++] << G), (G += 8));
              }
              if (W !== (R.total | 0)) {
                ((e.msg = `incorrect length check`), (R.mode = I));
                break;
              }
              ((W = 0), (G = 0));
            }
            R.mode = fe;
          case fe:
            Te = p;
            break inf_leave;
          case I:
            Te = g;
            break inf_leave;
          case pe:
            return _;
          case me:
          default:
            return h;
        }
      return (
        (e.next_out = ge),
        (e.avail_out = U),
        (e.next_in = V),
        (e.avail_in = H),
        (R.hold = W),
        (R.bits = G),
        (R.wsize ||
          (K !== e.avail_out && R.mode < I && (R.mode < ue || L !== l))) &&
        xe(e, e.output, e.next_out, K - e.avail_out)
          ? ((R.mode = pe), _)
          : ((_e -= e.avail_in),
            (K -= e.avail_out),
            (e.total_in += _e),
            (e.total_out += K),
            (R.total += K),
            R.wrap &&
              K &&
              (e.adler = R.check =
                R.flags
                  ? r(R.check, B, K, e.next_out - K)
                  : n(R.check, B, K, e.next_out - K)),
            (e.data_type =
              R.bits +
              (R.last ? 64 : 0) +
              (R.mode === k ? 128 : 0) +
              (R.mode === ae || R.mode === M ? 256 : 0)),
            ((_e === 0 && K === 0) || L === l) && Te === f && (Te = v),
            Te)
      );
    }
    function Z(e) {
      if (!e || !e.state) return h;
      var t = e.state;
      return ((t.window &&= null), (e.state = null), f);
    }
    function Se(e, t) {
      var n;
      return !e || !e.state || ((n = e.state), !(n.wrap & 2))
        ? h
        : ((n.head = t), (t.done = !1), f);
    }
    function Ce(e, t) {
      var r = t.length,
        i,
        a,
        o;
      return !e || !e.state || ((i = e.state), i.wrap !== 0 && i.mode !== O)
        ? h
        : i.mode === O && ((a = 1), (a = n(a, t, r, 0)), a !== i.check)
          ? g
          : ((o = xe(e, t, r, r)),
            o ? ((i.mode = pe), _) : ((i.havedict = 1), f));
    }
    ((e.inflateReset = W),
      (e.inflateReset2 = G),
      (e.inflateResetKeep = U),
      (e.inflateInit = ve),
      (e.inflateInit2 = _e),
      (e.inflate = X),
      (e.inflateEnd = Z),
      (e.inflateGetHeader = Se),
      (e.inflateSetDictionary = Ce),
      (e.inflateInfo = `pako inflate (from Nodeca project)`));
  }),
  ye = t((e, t) => {
    t.exports = {
      Z_NO_FLUSH: 0,
      Z_PARTIAL_FLUSH: 1,
      Z_SYNC_FLUSH: 2,
      Z_FULL_FLUSH: 3,
      Z_FINISH: 4,
      Z_BLOCK: 5,
      Z_TREES: 6,
      Z_OK: 0,
      Z_STREAM_END: 1,
      Z_NEED_DICT: 2,
      Z_ERRNO: -1,
      Z_STREAM_ERROR: -2,
      Z_DATA_ERROR: -3,
      Z_BUF_ERROR: -5,
      Z_NO_COMPRESSION: 0,
      Z_BEST_SPEED: 1,
      Z_BEST_COMPRESSION: 9,
      Z_DEFAULT_COMPRESSION: -1,
      Z_FILTERED: 1,
      Z_HUFFMAN_ONLY: 2,
      Z_RLE: 3,
      Z_FIXED: 4,
      Z_DEFAULT_STRATEGY: 0,
      Z_BINARY: 0,
      Z_TEXT: 1,
      Z_UNKNOWN: 2,
      Z_DEFLATED: 8,
    };
  }),
  J = t((e, t) => {
    function n() {
      ((this.text = 0),
        (this.time = 0),
        (this.xflags = 0),
        (this.os = 0),
        (this.extra = null),
        (this.extra_len = 0),
        (this.name = ``),
        (this.comment = ``),
        (this.hcrc = 0),
        (this.done = !1));
    }
    t.exports = n;
  }),
  Y = t((e) => {
    var t = ve(),
      n = B(),
      r = W(),
      i = ye(),
      a = H(),
      o = G(),
      s = J(),
      c = Object.prototype.toString;
    function l(e) {
      if (!(this instanceof l)) return new l(e);
      this.options = n.assign(
        { chunkSize: 16384, windowBits: 0, to: `` },
        e || {},
      );
      var u = this.options;
      (u.raw &&
        u.windowBits >= 0 &&
        u.windowBits < 16 &&
        ((u.windowBits = -u.windowBits),
        u.windowBits === 0 && (u.windowBits = -15)),
        u.windowBits >= 0 &&
          u.windowBits < 16 &&
          !(e && e.windowBits) &&
          (u.windowBits += 32),
        u.windowBits > 15 &&
          u.windowBits < 48 &&
          (u.windowBits & 15 || (u.windowBits |= 15)),
        (this.err = 0),
        (this.msg = ``),
        (this.ended = !1),
        (this.chunks = []),
        (this.strm = new o()),
        (this.strm.avail_out = 0));
      var d = t.inflateInit2(this.strm, u.windowBits);
      if (
        d !== i.Z_OK ||
        ((this.header = new s()),
        t.inflateGetHeader(this.strm, this.header),
        u.dictionary &&
          (typeof u.dictionary == `string`
            ? (u.dictionary = r.string2buf(u.dictionary))
            : c.call(u.dictionary) === `[object ArrayBuffer]` &&
              (u.dictionary = new Uint8Array(u.dictionary)),
          u.raw &&
            ((d = t.inflateSetDictionary(this.strm, u.dictionary)),
            d !== i.Z_OK)))
      )
        throw Error(a[d]);
    }
    ((l.prototype.push = function (e, a) {
      var o = this.strm,
        s = this.options.chunkSize,
        l = this.options.dictionary,
        u,
        d,
        f,
        p,
        m,
        h = !1;
      if (this.ended) return !1;
      ((d = a === ~~a ? a : a === !0 ? i.Z_FINISH : i.Z_NO_FLUSH),
        (o.input =
          typeof e == `string`
            ? r.binstring2buf(e)
            : c.call(e) === `[object ArrayBuffer]`
              ? new Uint8Array(e)
              : e),
        (o.next_in = 0),
        (o.avail_in = o.input.length));
      do {
        if (
          (o.avail_out === 0 &&
            ((o.output = new n.Buf8(s)), (o.next_out = 0), (o.avail_out = s)),
          (u = t.inflate(o, i.Z_NO_FLUSH)),
          u === i.Z_NEED_DICT &&
            l &&
            (u = t.inflateSetDictionary(this.strm, l)),
          u === i.Z_BUF_ERROR && h === !0 && ((u = i.Z_OK), (h = !1)),
          u !== i.Z_STREAM_END && u !== i.Z_OK)
        )
          return (this.onEnd(u), (this.ended = !0), !1);
        (o.next_out &&
          (o.avail_out === 0 ||
            u === i.Z_STREAM_END ||
            (o.avail_in === 0 && (d === i.Z_FINISH || d === i.Z_SYNC_FLUSH))) &&
          (this.options.to === `string`
            ? ((f = r.utf8border(o.output, o.next_out)),
              (p = o.next_out - f),
              (m = r.buf2string(o.output, f)),
              (o.next_out = p),
              (o.avail_out = s - p),
              p && n.arraySet(o.output, o.output, f, p, 0),
              this.onData(m))
            : this.onData(n.shrinkBuf(o.output, o.next_out))),
          o.avail_in === 0 && o.avail_out === 0 && (h = !0));
      } while ((o.avail_in > 0 || o.avail_out === 0) && u !== i.Z_STREAM_END);
      return (
        u === i.Z_STREAM_END && (d = i.Z_FINISH),
        d === i.Z_FINISH
          ? ((u = t.inflateEnd(this.strm)),
            this.onEnd(u),
            (this.ended = !0),
            u === i.Z_OK)
          : (d === i.Z_SYNC_FLUSH && (this.onEnd(i.Z_OK), (o.avail_out = 0)),
            !0)
      );
    }),
      (l.prototype.onData = function (e) {
        this.chunks.push(e);
      }),
      (l.prototype.onEnd = function (e) {
        (e === i.Z_OK &&
          (this.result =
            this.options.to === `string`
              ? this.chunks.join(``)
              : n.flattenChunks(this.chunks)),
          (this.chunks = []),
          (this.err = e),
          (this.msg = this.strm.msg));
      }));
    function u(e, t) {
      var n = new l(t);
      if ((n.push(e, !0), n.err)) throw n.msg || a[n.err];
      return n.result;
    }
    function d(e, t) {
      return ((t ||= {}), (t.raw = !0), u(e, t));
    }
    ((e.Inflate = l), (e.inflate = u), (e.inflateRaw = d), (e.ungzip = u));
  }),
  be = e(
    t((e, t) => {
      var n = B().assign,
        r = _e(),
        i = Y(),
        a = ye(),
        o = {};
      (n(o, r, i, a), (t.exports = o));
    })(),
  ),
  xe = e(le()),
  X = 1e4,
  Z = 604800,
  Se = 18e3,
  Ce = 1e3,
  we = 4,
  Q = 400,
  Te = 12e3,
  $ = 20,
  Ee = 1e4,
  De = 80,
  Oe = 60,
  ke = 140,
  Ae = 100,
  je = 350,
  Me = 275,
  Ne = class {
    m_CMList = { rgCMList: [], rtLastLoaded: 0 };
    m_Storage;
    m_InitPromise;
    Init(e) {
      ((this.m_Storage = e), (this.m_InitPromise = this.LoadFromCache()));
    }
    async LoadFromCache() {
      if (this.m_InitPromise) return this.m_InitPromise;
      let e = await this.m_Storage.GetObject(this.GetLocalStorageKey());
      return Ie(e)
        ? ((this.m_CMList = e), this.m_CMList)
        : ((this.m_CMList = { rgCMList: [], rtLastLoaded: 0 }),
          this.WriteCMListToLocalStorage(),
          this.m_CMList);
    }
    async GetBestCMsToConnectTo() {
      try {
        let e = await this.LoadFromCache();
        (!e.rgCMList.length || Date.now() / 1e3 - e.rtLastLoaded > Z) &&
          ((this.m_CMList = await this.GetCMListFromWebAPI()),
          this.WriteCMListToLocalStorage());
      } catch (e) {
        console.error(
          `There was a problem loading CM list. Attempting to use stale data. ${e}`,
        );
      }
      return this.PingCMs();
    }
    RecordCMDisconnected(e) {
      ((e.nConnectFailures = (e.nConnectFailures || 0) + 1),
        (e.msPing = 2 ** 53 - 1),
        (e.nCMLoad = 2 ** 53 - 1),
        this.WriteCMListToLocalStorage());
    }
    BuildCMWebSocketURL(e) {
      return `wss://` + this.FixDevHost(e) + `/cmsocket/`;
    }
    FixDevHost(e) {
      return (T.EUNIVERSE, e);
    }
    GetLocalStorageKey() {
      return `CCMList_` + T.EUNIVERSE;
    }
    WriteCMListToLocalStorage() {
      this.m_Storage.StoreObject(this.GetLocalStorageKey(), this.m_CMList);
    }
    async GetCMListFromWebAPI() {
      try {
        let e = await Fe(Pe, X)(),
          t = this.m_CMList.rgCMList.reduce(
            (e, t) => ({ ...e, [t.strHost]: t }),
            {},
          );
        return {
          rgCMList: e.map((e) => ({ ...(t[e.strHost] || {}), ...e })),
          rtLastLoaded: new Date().getTime() / 1e3,
        };
      } catch {
        throw Error(`Failed to load CM List from webapi`);
      }
    }
    PingCMs() {
      let e = new Date().getTime() / 1e3 - Se,
        t = [],
        n = {};
      for (let r of this.m_CMList.rgCMList) {
        let i = Le(r),
          a = !i || r.rtLastCheck < e;
        (a && t.length < $ && t.push(r),
          (!a || T.IN_MOBILE) && i && i < Ee && (n[r.strHost] = r));
      }
      `${t.length}`;
      let r = !1;
      return new Promise((e, i) => {
        let a = `immediate`,
          o,
          s,
          c = (t) => {
            if ((b(!r, `fnPingingComplete called a second time`), !r)) {
              let n = Object.keys(t)
                .map((e) => t[e])
                .sort((e, t) => Le(e) - Le(t));
              if (
                (`${n.length}${n.length ? n[0].strHost : `none`}`,
                (r = !0),
                this.WriteCMListToLocalStorage(),
                o && window.clearTimeout(o),
                s && window.clearTimeout(s),
                n.length)
              )
                return e(n);
              let a = this.GetCMWithFewestDisconnects();
              if (a) return e([a]);
              i(`No CMs available`);
            }
          };
        ((t.length === 0 ||
          Object.keys(n).some((e) => this.BCMOkToUse(n[e], a)) ||
          (T.IN_MOBILE && Object.keys(n).length)) &&
          (Object.keys(n).length && T.IN_MOBILE, c(n)),
          r ||
            ((o = window.setTimeout(() => {
              ((a = `timeout`),
                !r &&
                  Object.keys(n).some((e) => this.BCMOkToUse(n[e], a)) &&
                  c(n));
            }, Q)),
            (s = window.setTimeout(() => {
              ((a = `seriouslytimeout`), c(n));
            }, Te))));
        let l = 0,
          u = 0,
          d,
          f = (e) => {
            (!r && this.BCMOkToUse(e, a)
              ? c({ [e.strHost]: e })
              : (n[e.strHost] = e),
              (r || !d()) &&
                --u == 0 &&
                (r
                  ? this.WriteCMListToLocalStorage()
                  : this.BCMOkToUse(e, `seriouslytimeout`)
                    ? c({ [e.strHost]: e })
                    : ((n[e.strHost] = e), c(n))));
          };
        d = () => {
          if (l < t.length) {
            let e = t[l++];
            return (
              this.PingCM(e).then(() => {
                f(e);
              }),
              !0
            );
          }
          return !1;
        };
        for (let e = 0; e < we; e++) d() && u++;
      });
    }
    GetCMWithFewestDisconnects() {
      if (!this.m_CMList.rgCMList.length) return;
      let e = this.m_CMList.rgCMList[0],
        t = 1;
      for (; e.nConnectFailures > 0 && t < this.m_CMList.rgCMList.length;) {
        let n = this.m_CMList.rgCMList[t++];
        (!n.nConnectFailures || n.nConnectFailures < e.nConnectFailures) &&
          (e = n);
      }
      return (`` + (e ? this.FixDevHost(e.strHost) : `none!`), e);
    }
    BCMOkToUse(e, t) {
      if (!e) return !1;
      let n = e.msPing + e.nCMLoad;
      return n < De && e.msPing < Oe
        ? !0
        : t === `immediate`
          ? !1
          : (n < ke && e.msPing < Ae) ||
            (t !== `timeout` && n < je && e.msPing < Me);
    }
    async PingCM(e) {
      let t = `https://` + this.FixDevHost(e.strHost) + `/cmping/`;
      `${t}`;
      let n = performance.now(),
        r = xe.default.CancelToken.source(),
        i = window.setTimeout(() => {
          (`${e.strHost}`, r.cancel());
        }, Ce);
      try {
        let a = await xe.default.head(t, { cancelToken: r.token });
        (`${e.strHost}`, window.clearTimeout(i));
        let o = performance.now() - n,
          s = a.headers[`x-steam-cmload`]
            ? parseInt(a.headers[`x-steam-cmload`])
            : void 0;
        (`${e.strHost}${o}${s}`, (e.msPing = o), (e.nCMLoad = s));
      } catch (t) {
        (xe.default.isCancel(t) ? `${e.strHost}` : window.clearTimeout(i),
          (e.msPing = Ee),
          (e.nCMLoad = 0));
      }
      return ((e.rtLastCheck = new Date().getTime() / 1e3), e.msPing);
    }
  };
async function Pe() {
  let e = `${T.WEBAPI_BASE_URL}ISteamDirectory/GetCMListForConnect/v1/?cellid=0&cmtype=websockets&origin=${self.origin}`;
  `${e}`;
  let t = (await xe.default.get(e)).data,
    n = (t && t.response && t.response.serverlist) || [];
  return (
    `${n.length}`, n.map((e, t) => ({ strHost: e.endpoint, nPriority: t }))
  );
}
function Fe(e, t) {
  return () =>
    new Promise((n, r) => {
      let i = !1,
        a = window.setTimeout(() => {
          ((i = !0), r(Error(`Timed out`)));
        }, t);
      e().then(
        (e) => {
          i || (clearTimeout(a), n(e));
        },
        (e) => {
          i || (clearTimeout(a), r(e));
        },
      );
    });
}
function Ie(e) {
  return (
    e &&
    typeof e == `object` &&
    Array.isArray(e.rgCMList) &&
    typeof e.rtLastLoaded == `number`
  );
}
function Le(e) {
  return (e.msPing || 0) + (e.nCMLoad || 0);
}
var Re = 3,
  ze = class extends R {
    m_Session = {
      m_bWaitingForLogonResponse: !1,
      m_nSessionID: 0,
      m_eResultLogonSuccess: 2,
      m_nSessionIDLast: 0,
      m_nClientInstanceID: `0`,
    };
    m_Socket;
    m_SocketCMHost;
    m_bLoadingCMList = !1;
    m_iIntervalHeartbeat;
    m_iCallSeq = 1;
    m_mapWaitingCallbacks = new Map();
    m_CMList = new Ne();
    constructor(e) {
      (super(), s(this), this.m_CMList.Init(e));
    }
    BIsConnected() {
      return this.m_Socket && this.m_Socket.readyState == WebSocket.OPEN;
    }
    Connect() {
      return (
        (this.m_onConnect ||=
          (console.log(`Loading CM List`),
          (this.m_bConnected = !1),
          (this.m_bLoggedOn = !1),
          (this.m_bForceDisconnect = !1),
          (this.m_Session.m_bWaitingForLogonResponse = !0),
          (this.m_bLoadingCMList = !0),
          this.m_CMList
            .GetBestCMsToConnectTo()
            .then(
              (e) => (
                (this.m_bLoadingCMList = !1),
                new Promise((t, n) => {
                  let r = 0,
                    i = !1;
                  e.slice(0, Re).forEach((e, a, o) =>
                    this.AttemptHostConnect(e).then(
                      (n) => {
                        i
                          ? n.close(4e3)
                          : ((i = !0),
                            (this.m_Socket = n),
                            (this.m_SocketCMHost = e),
                            (this.m_bConnected = !0),
                            this.OnConnect(),
                            t());
                      },
                      () => {
                        (console.log(
                          `Failed to connect to CM ${a + 1} of ${o.length}: ${e.strHost}`,
                        ),
                          r++,
                          r === o.length &&
                            (console.log(
                              `Failed to connect to all ${o.length} best CMs`,
                            ),
                            n()));
                      },
                    ),
                  );
                })
              ),
            )
            .catch((e) => {
              throw ((this.m_bLoadingCMList = !1), this.OnDisconnect(), e);
            }))),
        this.m_onConnect
      );
    }
    AttemptHostConnect(e) {
      console.log(`Attempting to connect to host ${e.strHost}`);
      let t = new WebSocket(this.m_CMList.BuildCMWebSocketURL(e.strHost));
      return (
        (t.binaryType = `arraybuffer`),
        (t.onmessage = (e) => {
          let t = new _(e.data),
            n = g.InitHeaderFromPacket(t);
          n.GetEMsg() == 1
            ? this.DecodeAndDispatchMultiMsg(S.InitFromMsg(f, n))
            : this.DispatchMessage(n);
        }),
        new Promise((n, r) => {
          let i = !1,
            a = 3e3,
            o = window.setTimeout(() => {
              (console.warn(
                `Socket connection timed out after ${a}ms: ${e.strHost}`,
              ),
                (i = !0),
                t.close(4e3),
                this.m_CMList.RecordCMDisconnected(e),
                r());
            }, a);
          ((t.onopen = () => {
            (console.log(`Connected socket to host ${e.strHost}`),
              b(!i, `Socket connection was opened after timing out.`),
              i || window.clearTimeout(o),
              n(t));
          }),
            (t.onerror = (t) => {
              i ||
                (window.clearTimeout(o),
                b(!1, `Socket connect failed`, t),
                console.log(t),
                t.message ? console.log(t.message) : console.log(`No message`),
                this.m_CMList.RecordCMDisconnected(e),
                r());
            }));
        })
      );
    }
    get session() {
      return this.m_Session;
    }
    ClearHeartbeatInterval() {
      this.m_iIntervalHeartbeat &&=
        (window.clearInterval(this.m_iIntervalHeartbeat), void 0);
    }
    ResetHeartbeatInterval() {
      (this.ClearHeartbeatInterval(),
        (this.m_iIntervalHeartbeat = window.setInterval(
          () => this.SendHeartbeat(),
          27e3,
        )));
    }
    SendHeartbeat() {
      let e = S.Init(se, 703);
      this.Send(e);
    }
    OnConnect() {
      (super.OnConnect(),
        this.m_Socket &&
          ((this.m_Socket.onerror = (e) => {}),
          this.ResetHeartbeatInterval(),
          (this.m_Socket.onclose = (e) => {
            this.OnDisconnect();
          })));
    }
    Disconnect() {
      this.m_Socket && this.m_Socket.close();
    }
    OnDisconnect() {
      ((this.m_Socket = void 0),
        (this.m_SocketCMHost = void 0),
        (this.m_onConnect = void 0),
        this.ClearHeartbeatInterval(),
        super.OnDisconnect());
    }
    SendMsgAndAwaitResponse(e, t) {
      return new Promise((n, r) => {
        let i = this.m_iCallSeq++;
        (e.Hdr().set_jobid_source(`` + i),
          this.Send(e)
            ? this.m_mapWaitingCallbacks.set(i, {
                iSeq: i,
                msgClass: t,
                fnCallback: n,
              })
            : this.ResolveAwaitWithTransportError(
                n,
                t,
                2,
                `Web socket not connected`,
              ));
      });
    }
    SendInternal(e) {
      return this.m_Socket
        ? (this.m_steamid.BIsValid() &&
            e.Hdr().set_steamid(this.m_steamid.ConvertTo64BitString()),
          this.m_Session.m_nSessionID &&
            e.Hdr().set_client_sessionid(this.m_Session.m_nSessionID),
          this.m_Socket.send(e.Serialize()),
          e.GetEMsg() != 703 && this.ResetHeartbeatInterval(),
          !0)
        : !1;
    }
    BInternalShouldDispatchMessage(e) {
      if (
        e.BIsValid() &&
        e.Hdr().jobid_target() &&
        e.Hdr().jobid_target() !== `18446744073709551615`
      ) {
        let t = parseInt(e.Hdr().jobid_target());
        if (this.m_mapWaitingCallbacks.has(t)) {
          let n = this.m_mapWaitingCallbacks.get(t);
          if (n) {
            let r = S.InitFromMsg(n.msgClass, e);
            (this.DEBUG_LogCMInterfaceActivity(r, `receive`, !0),
              r.BIsValid()
                ? n.fnCallback(r)
                : this.ResolveAwaitWithTransportError(
                    n.fnCallback,
                    n.msgClass,
                    102,
                    `Failed to parse response from server`,
                  ),
              this.m_mapWaitingCallbacks.delete(t));
          }
          return !1;
        }
        this.DEBUG_LogCMInterfaceActivity(e, `receive`, !1);
      }
      return !0;
    }
    LogOnResponseHandler = this.messageHandlers.RegisterEMessageAction(
      751,
      j,
      (e) => {
        let t = e.Body().eresult();
        ((this.m_Session.m_bWaitingForLogonResponse = !1),
          (this.m_Session.m_eResultLogonSuccess = t),
          t == 1
            ? ((this.m_steamid = new F(e.Body().client_supplied_steamid())),
              (this.m_bLoggedOn = !0),
              (this.m_Session.m_nSessionID = e.Hdr().client_sessionid()),
              (this.m_Session.m_nSessionIDLast = this.m_Session.m_nSessionID),
              (this.m_Session.m_nClientInstanceID = e
                .Body()
                .client_instance_id()),
              this.OnLoggedOn())
            : (console.warn(
                `Received error code from LogOnResponse, disconnecting. EResult=`,
                e.Body().eresult(),
              ),
              t == 48 &&
                this.m_CMList.RecordCMDisconnected(this.m_SocketCMHost),
              this.Disconnect()));
      },
    );
    ClientAccountInfoHandler = this.messageHandlers.RegisterEMessageAction(
      768,
      te,
      (e) => {
        ((this.m_unAccountFlags = e.Body().account_flags() || 0),
          (this.m_strIPCountry = e.Body().ip_country() || ``),
          (this.m_strPersonaName = e.Body().persona_name() || ``));
      },
    );
    DecodeAndDispatchMultiMsg(e) {
      let t = e.Body().message_body();
      if (!t) return;
      e.Body().size_unzipped() && (t = be.inflate(t));
      let n = new _(t);
      for (; n.GetCountBytesRemaining() > 0;) {
        let e = n.GetUint32(),
          t = g.InitHeaderFromPacket(new _(n.GetPacket(), n.TellGet(), e));
        (this.DispatchMessage(t), n.SeekGetCurrent(e));
      }
    }
  };
(o([w], ze.prototype, `DecodeAndDispatchMultiMsg`, null),
  u({ enforceActions: `never` }),
  (window.AssertMsg = b));
function Be() {
  let e = new ae(!1),
    t,
    n = null,
    i = (t = new ze(e.Storage));
  (ne.Get().SetCMInterface(t),
    (n = new A(i, T.EREALM)),
    n.PerformInitialLogon(r),
    e.Init(t, !1, n),
    ie(
      e.FriendStore,
      e.ChatStore,
      document.getElementById(`friendslist-container`),
    ));
}
async function Ve() {
  re();
  let { CBroadcastApp: e } = await i(
    async () => {
      let { CBroadcastApp: e } = await import(`./chunk~a9aae670bb.js`);
      return { CBroadcastApp: e };
    },
    __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16]),
    import.meta.url,
  );
  new e().Init(() => {
    window.location.reload();
  });
}
document.addEventListener(`DOMContentLoaded`, async function () {
  (v(), M(), await He(T.LANGUAGE));
  let e = !0;
  (c.steamid && ue(c.steamid),
    !T.IN_CLIENT &&
      P.STEAM_TV &&
      (r.logged_in ? N(c.steamid) : ((e = !1), Ve())),
    ee.SetNavEventParams(`steamclient`, P.STEAM_TV ? `steamtv` : `friendsui`),
    e && Be());
});
async function He(e) {
  let t = y.GetLanguageFallback(e),
    r = e === t,
    [o, s] = await Promise.all([
      n(
        Object.assign({
          "../localization/friendsui_arabic.json": () =>
            i(() => import(`./chunk~611c7e5272.js`), [], import.meta.url),
          "../localization/friendsui_brazilian.json": () =>
            i(() => import(`./chunk~6fa8dc40e4.js`), [], import.meta.url),
          "../localization/friendsui_bulgarian.json": () =>
            i(() => import(`./chunk~b8270e605a.js`), [], import.meta.url),
          "../localization/friendsui_czech.json": () =>
            i(() => import(`./chunk~d6d483ec9c.js`), [], import.meta.url),
          "../localization/friendsui_danish.json": () =>
            i(() => import(`./chunk~44cdaf67be.js`), [], import.meta.url),
          "../localization/friendsui_dutch.json": () =>
            i(() => import(`./chunk~a313c4f7cf.js`), [], import.meta.url),
          "../localization/friendsui_english.json": () =>
            i(() => import(`./chunk~167330b13a.js`), [], import.meta.url),
          "../localization/friendsui_finnish.json": () =>
            i(() => import(`./chunk~b29469271c.js`), [], import.meta.url),
          "../localization/friendsui_french.json": () =>
            i(() => import(`./chunk~ea8d469232.js`), [], import.meta.url),
          "../localization/friendsui_german.json": () =>
            i(() => import(`./chunk~9dbda2cb61.js`), [], import.meta.url),
          "../localization/friendsui_greek.json": () =>
            i(() => import(`./chunk~cef16e40de.js`), [], import.meta.url),
          "../localization/friendsui_hungarian.json": () =>
            i(() => import(`./chunk~3eb372895a.js`), [], import.meta.url),
          "../localization/friendsui_indonesian.json": () =>
            i(() => import(`./chunk~a4ed63f85a.js`), [], import.meta.url),
          "../localization/friendsui_italian.json": () =>
            i(() => import(`./chunk~7df28983e3.js`), [], import.meta.url),
          "../localization/friendsui_japanese.json": () =>
            i(() => import(`./chunk~0c6cb5838a.js`), [], import.meta.url),
          "../localization/friendsui_koreana.json": () =>
            i(() => import(`./chunk~dba0f00409.js`), [], import.meta.url),
          "../localization/friendsui_latam.json": () =>
            i(() => import(`./chunk~eaf4e22a72.js`), [], import.meta.url),
          "../localization/friendsui_malay.json": () =>
            i(() => import(`./chunk~e1a25a35a9.js`), [], import.meta.url),
          "../localization/friendsui_norwegian.json": () =>
            i(() => import(`./chunk~0299d42912.js`), [], import.meta.url),
          "../localization/friendsui_polish.json": () =>
            i(() => import(`./chunk~254f79154d.js`), [], import.meta.url),
          "../localization/friendsui_portuguese.json": () =>
            i(() => import(`./chunk~2a397fa087.js`), [], import.meta.url),
          "../localization/friendsui_romanian.json": () =>
            i(() => import(`./chunk~47cbcec16c.js`), [], import.meta.url),
          "../localization/friendsui_russian.json": () =>
            i(() => import(`./chunk~55e3297805.js`), [], import.meta.url),
          "../localization/friendsui_sc_schinese.json": () =>
            i(() => import(`./chunk~6244a153be.js`), [], import.meta.url),
          "../localization/friendsui_schinese.json": () =>
            i(() => import(`./chunk~bfae899e97.js`), [], import.meta.url),
          "../localization/friendsui_spanish.json": () =>
            i(() => import(`./chunk~f842feb9a1.js`), [], import.meta.url),
          "../localization/friendsui_swedish.json": () =>
            i(() => import(`./chunk~b928416503.js`), [], import.meta.url),
          "../localization/friendsui_tchinese.json": () =>
            i(() => import(`./chunk~f5cba0f2ee.js`), [], import.meta.url),
          "../localization/friendsui_thai.json": () =>
            i(() => import(`./chunk~cf9dc2e177.js`), [], import.meta.url),
          "../localization/friendsui_turkish.json": () =>
            i(() => import(`./chunk~a5b92bdb01.js`), [], import.meta.url),
          "../localization/friendsui_ukrainian.json": () =>
            i(() => import(`./chunk~2125dfa447.js`), [], import.meta.url),
          "../localization/friendsui_vietnamese.json": () =>
            i(() => import(`./chunk~a4fb356508.js`), [], import.meta.url),
        }),
        `../localization/friendsui_${e}.json`,
        3,
      ),
      r
        ? {}
        : n(
            Object.assign({
              "../localization/friendsui_arabic.json": () =>
                i(() => import(`./chunk~611c7e5272.js`), [], import.meta.url),
              "../localization/friendsui_brazilian.json": () =>
                i(() => import(`./chunk~6fa8dc40e4.js`), [], import.meta.url),
              "../localization/friendsui_bulgarian.json": () =>
                i(() => import(`./chunk~b8270e605a.js`), [], import.meta.url),
              "../localization/friendsui_czech.json": () =>
                i(() => import(`./chunk~d6d483ec9c.js`), [], import.meta.url),
              "../localization/friendsui_danish.json": () =>
                i(() => import(`./chunk~44cdaf67be.js`), [], import.meta.url),
              "../localization/friendsui_dutch.json": () =>
                i(() => import(`./chunk~a313c4f7cf.js`), [], import.meta.url),
              "../localization/friendsui_english.json": () =>
                i(() => import(`./chunk~167330b13a.js`), [], import.meta.url),
              "../localization/friendsui_finnish.json": () =>
                i(() => import(`./chunk~b29469271c.js`), [], import.meta.url),
              "../localization/friendsui_french.json": () =>
                i(() => import(`./chunk~ea8d469232.js`), [], import.meta.url),
              "../localization/friendsui_german.json": () =>
                i(() => import(`./chunk~9dbda2cb61.js`), [], import.meta.url),
              "../localization/friendsui_greek.json": () =>
                i(() => import(`./chunk~cef16e40de.js`), [], import.meta.url),
              "../localization/friendsui_hungarian.json": () =>
                i(() => import(`./chunk~3eb372895a.js`), [], import.meta.url),
              "../localization/friendsui_indonesian.json": () =>
                i(() => import(`./chunk~a4ed63f85a.js`), [], import.meta.url),
              "../localization/friendsui_italian.json": () =>
                i(() => import(`./chunk~7df28983e3.js`), [], import.meta.url),
              "../localization/friendsui_japanese.json": () =>
                i(() => import(`./chunk~0c6cb5838a.js`), [], import.meta.url),
              "../localization/friendsui_koreana.json": () =>
                i(() => import(`./chunk~dba0f00409.js`), [], import.meta.url),
              "../localization/friendsui_latam.json": () =>
                i(() => import(`./chunk~eaf4e22a72.js`), [], import.meta.url),
              "../localization/friendsui_malay.json": () =>
                i(() => import(`./chunk~e1a25a35a9.js`), [], import.meta.url),
              "../localization/friendsui_norwegian.json": () =>
                i(() => import(`./chunk~0299d42912.js`), [], import.meta.url),
              "../localization/friendsui_polish.json": () =>
                i(() => import(`./chunk~254f79154d.js`), [], import.meta.url),
              "../localization/friendsui_portuguese.json": () =>
                i(() => import(`./chunk~2a397fa087.js`), [], import.meta.url),
              "../localization/friendsui_romanian.json": () =>
                i(() => import(`./chunk~47cbcec16c.js`), [], import.meta.url),
              "../localization/friendsui_russian.json": () =>
                i(() => import(`./chunk~55e3297805.js`), [], import.meta.url),
              "../localization/friendsui_sc_schinese.json": () =>
                i(() => import(`./chunk~6244a153be.js`), [], import.meta.url),
              "../localization/friendsui_schinese.json": () =>
                i(() => import(`./chunk~bfae899e97.js`), [], import.meta.url),
              "../localization/friendsui_spanish.json": () =>
                i(() => import(`./chunk~f842feb9a1.js`), [], import.meta.url),
              "../localization/friendsui_swedish.json": () =>
                i(() => import(`./chunk~b928416503.js`), [], import.meta.url),
              "../localization/friendsui_tchinese.json": () =>
                i(() => import(`./chunk~f5cba0f2ee.js`), [], import.meta.url),
              "../localization/friendsui_thai.json": () =>
                i(() => import(`./chunk~cf9dc2e177.js`), [], import.meta.url),
              "../localization/friendsui_turkish.json": () =>
                i(() => import(`./chunk~a5b92bdb01.js`), [], import.meta.url),
              "../localization/friendsui_ukrainian.json": () =>
                i(() => import(`./chunk~2125dfa447.js`), [], import.meta.url),
              "../localization/friendsui_vietnamese.json": () =>
                i(() => import(`./chunk~a4fb356508.js`), [], import.meta.url),
            }),
            `../localization/friendsui_${t}.json`,
            3,
          ),
      a.Ready(),
    ]);
  m.AddTokens(o, s);
}
