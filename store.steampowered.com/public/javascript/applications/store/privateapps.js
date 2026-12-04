/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import { Nt as t, at as n, ot as r, ut as i } from "./chunk~01cfc309bf.js";
import {
  $x as a,
  Cy as o,
  Ey as s,
  Nx as c,
  Px as l,
  SS as u,
  _S as d,
  bS as f,
  gS as p,
  hS as m,
  sx as h,
  ux as g,
  vS as _,
  xS as v,
  yS as y,
} from "./main.js";
var b = e(t(), 1),
  x = class e extends b.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appids || m(e.M()),
        b.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appids: {
              n: 1,
              r: !0,
              q: !0,
              br: _.readInt32,
              pbr: _.readPackedInt32,
              bw: u.writeRepeatedInt32,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= y(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return v(e.M(), t, n);
    }
    static fromObject(t) {
      return d(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new b.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return p(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new b.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      f(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new b.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CAccountPrivateAppList`;
    }
  },
  S = class e extends b.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appids || m(e.M()),
        b.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appids: {
              n: 1,
              r: !0,
              q: !0,
              br: _.readInt32,
              pbr: _.readPackedInt32,
              bw: u.writeRepeatedInt32,
            },
            private: { n: 2, br: _.readBool, bw: u.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= y(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return v(e.M(), t, n);
    }
    static fromObject(t) {
      return d(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new b.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return p(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new b.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      f(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new b.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CAccountPrivateApps_ToggleAppPrivacy_Request`;
    }
  },
  C = class e extends b.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), b.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new b.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new b.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new b.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CAccountPrivateApps_ToggleAppPrivacy_Response`;
    }
  },
  w = class e extends b.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), b.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new b.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new b.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new b.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CAccountPrivateApps_GetPrivateAppList_Request`;
    }
  },
  T = class e extends b.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.private_apps || m(e.M()),
        b.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= { proto: e, fields: { private_apps: { n: 1, c: x } } }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= y(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return v(e.M(), t, n);
    }
    static fromObject(t) {
      return d(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new b.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return p(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new b.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      f(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new b.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CAccountPrivateApps_GetPrivateAppList_Response`;
    }
  },
  E = class e extends b.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.private_apps || m(e.M()),
        b.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= { proto: e, fields: { private_apps: { n: 1, c: x } } }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= y(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return v(e.M(), t, n);
    }
    static fromObject(t) {
      return d(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new b.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return p(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new b.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      f(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new b.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CAccountPrivateApsClient_NotifyPrivateAppListChanged_Notification`;
    }
  },
  D;
(function (e) {
  function t(e, t, n) {
    return e.SendMsg(`AccountPrivateApps.ToggleAppPrivacy#1`, l(S, t, n), C, {
      ePrivilege: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  e.ToggleAppPrivacy = t;
  function n(e, t, n) {
    return e.SendMsg(`AccountPrivateApps.GetPrivateAppList#1`, l(w, t, n), T, {
      bConstMethod: !0,
      ePrivilege: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  e.GetPrivateAppList = n;
})((D ||= {}));
var O;
(function (e) {
  e.NotifyPrivateAppListChangedHandler = {
    name: `AccountPrivateAppsClient.NotifyPrivateAppListChanged#1`,
    request: E,
  };
})((O ||= {}));
function k() {
  return `PrivateApps_` + g.accountid;
}
function A() {
  return h.IN_STEAMUI;
}
async function j(e) {
  let t = k();
  return await e.GetObject(t);
}
async function M(e, t) {
  try {
    let n = k();
    await e.StoreObject(n, t);
  } catch (e) {
    let t = Error(
      `WritePrivateAppsToLocalCache failed with result ${e?.result}, ${e?.message}`,
    );
    (a().ReportError(t, { bIncludeMessageInIdentifier: !0 }), console.warn(t));
  }
}
var N = [`AccountPrivateApps`];
function P(e) {
  let { transport: t, storage: n, bUseLocalCache: r, bEnabled: i } = e;
  return {
    queryKey: N,
    queryFn: async () => {
      let e;
      r && (e = await j(n));
      let i = c.Init(w),
        a = await D.GetPrivateAppList(t, i);
      if (!a.BSuccess()) {
        if (e) return new Set(e);
        throw a.GetErrorMessage();
      }
      return (
        r && (await M(n, a.Body().private_apps(!0).appids())),
        new Set(a.Body().private_apps(!0).appids())
      );
    },
    enabled: i,
  };
}
function F() {
  let e = o(),
    t = s(),
    n = A();
  return r(
    P({ transport: e, storage: t, bUseLocalCache: n, bEnabled: !!g.accountid }),
  );
}
function I(e) {
  let { data: t } = F();
  return !g.accountid || !e ? !1 : t ? t.has(e) : void 0;
}
function L(e) {
  let t = o(),
    r = i(),
    a = A(),
    c = s();
  return n({
    mutationFn: async (n) => z(t, [e], n),
    onSuccess: (t, n) => B(r, [e], n, a ? c : null),
  });
}
function R() {
  let e = o(),
    t = i(),
    r = A(),
    a = s();
  return n({
    mutationFn: async (t) => {
      let { rgAppIDs: n, bPrivate: r } = t;
      return z(e, n, r);
    },
    onSuccess: (e, n) => {
      let { rgAppIDs: i, bPrivate: o } = n;
      B(t, i, o, r ? a : null);
    },
  });
}
async function z(e, t, n) {
  let r = c.Init(S);
  (r.Body().set_appids(t.slice()), r.Body().set_private(n));
  let i = await D.ToggleAppPrivacy(e, r);
  if (!i.BSuccess()) throw i.GetErrorMessage();
}
function B(e, t, n, r) {
  e.setQueryData(N, (e) => {
    if (!e) return;
    let i = new Set(e);
    return (
      t.forEach((e) => {
        n ? i.add(e) : i.delete(e);
      }),
      r && M(r, Array.from(i.values())),
      i
    );
  });
}
export { L as i, I as n, F as r, R as t };
