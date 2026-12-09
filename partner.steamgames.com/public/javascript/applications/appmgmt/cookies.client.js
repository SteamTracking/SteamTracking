/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import {
  Gt as e,
  Jt as t,
  Kt as n,
  Qt as r,
  Wt as i,
  Xt as a,
  Yt as o,
  Zt as s,
  bt as c,
  cn as l,
  qt as u,
} from "./chunk~de7f2df91c.js";
var d = l(r(), 1),
  f = class r extends d.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.version || i(r.M()),
        d.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            version: { n: 1, br: u.readEnum, bw: s.writeEnum },
            preference_state: { n: 2, br: u.readEnum, bw: s.writeEnum },
            content_customization: { n: 3, c: p },
            valve_analytics: { n: 4, c: m },
            third_party_analytics: { n: 5, c: h },
            third_party_content: { n: 6, c: g },
            utm_enabled: { n: 7, d: !0, br: u.readBool, bw: s.writeBool },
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
      return a(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new d.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new d.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      o(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new d.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CAccountPrivacyCookiePreferences`;
    }
  },
  p = class r extends d.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.recentapps || i(r.M()),
        d.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: { recentapps: { n: 1, br: u.readBool, bw: s.writeBool } },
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
      return a(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new d.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new d.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      o(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new d.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CAccountPrivacyCookiePreferences_ContentCustomization`;
    }
  },
  m = class r extends d.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.product_impressions_tracking || i(r.M()),
        d.Message.initialize(this, e, 0, -1, void 0, null));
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
              br: u.readBool,
              bw: s.writeBool,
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
      return a(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new d.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new d.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      o(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new d.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CAccountPrivacyCookiePreferences_ValveAnalytics`;
    }
  },
  h = class r extends d.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.google_analytics || i(r.M()),
        d.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            google_analytics: { n: 1, br: u.readBool, bw: s.writeBool },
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
      return a(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new d.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new d.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      o(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new d.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CAccountPrivacyCookiePreferences_ThirdPartyAnalytics`;
    }
  },
  g = class r extends d.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.youtube || i(r.M()),
        d.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            youtube: { n: 1, br: u.readBool, bw: s.writeBool },
            vimeo: { n: 2, br: u.readBool, bw: s.writeBool },
            sketchfab: { n: 3, br: u.readBool, bw: s.writeBool },
            twitter: { n: 4, br: u.readBool, bw: s.writeBool },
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
      return a(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new d.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new d.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      o(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new d.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CAccountPrivacyCookiePreferences_ThirdPartyContent`;
    }
  },
  _ = class e extends d.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), d.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new d.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new d.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new d.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CAccountPrivacy_GetCookiePreferences_Request`;
    }
  },
  v = class r extends d.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.preferences || i(r.M()),
        d.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= { proto: r, fields: { preferences: { n: 1, c: f } } }),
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
      return a(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new d.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new d.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      o(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new d.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CAccountPrivacy_GetCookiePreferences_Response`;
    }
  },
  y;
(function (e) {
  function t(e, t, n) {
    return e.SendMsg(`AccountPrivacy.GetCookiePreferences#1`, c(_, t, n), v, {
      bConstMethod: !0,
      ePrivilege: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  e.GetCookiePreferences = t;
})((y ||= {}));
var b = {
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
  x = {
    name: `sessionid`,
    options: { secure: !0, path: `/`, sameSite: `none` },
    preferenceControls: { isTechnicallyNecessary: !0 },
  },
  S = {
    name: `shoppingCartGID`,
    options: { path: `/`, secure: !0, maxAge: 6048e5 },
    preferenceControls: { isTechnicallyNecessary: !0 },
  },
  C = {
    name: `steamLoginSpoofSteamID`,
    options: { path: `/`, secure: !0 },
    preferenceControls: { isTechnicallyNecessary: !0 },
  };
function w(e) {
  if (!(`document` in globalThis) || !document.cookie) return;
  let t = document.cookie.match(`(^|; )` + e.name + `=([^;]*)`);
  if (t && t[2]) return decodeURIComponent(t[2]);
}
export { C as a, S as i, b as n, y as o, x as r, w as t };
