/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import {
  At as t,
  E as n,
  Et as r,
  J as i,
  Ot as a,
  Rt as o,
  Tt as s,
  Y as c,
  ct as l,
  lt as u,
  q as d,
  wt as f,
  xt as p,
  yt as m,
} from "./chunk~01cfc309bf.js";
import { t as h } from "./chunk~018ae802ee.js";
import { t as g } from "./chunk~eefd71512b.js";
import { t as _ } from "./chunk~008c00a198.js";
import { x as ee } from "./chunk~af1574091f.js";
import {
  $h as te,
  $i as ne,
  $m as re,
  Ah as v,
  Bp as ie,
  Co as ae,
  Fh as y,
  Gu as b,
  Is as x,
  Jo as S,
  Mh as C,
  N as oe,
  Nh as w,
  Oh as T,
  Ph as E,
  Pi as se,
  Qd as D,
  Qi as ce,
  T as le,
  Vi as ue,
  Vs as de,
  Wf as O,
  Wp as k,
  Xi as fe,
  Zi as pe,
  Zm as A,
  as as me,
  bh as j,
  bu as M,
  dd as he,
  ea as ge,
  eh as _e,
  ho as ve,
  hs as ye,
  io as be,
  jh as N,
  kh as P,
  kp as F,
  oa as xe,
  vp as Se,
  wd as Ce,
  xd as we,
  yh as I,
  zh as Te,
} from "./main.js";
import {
  D as L,
  E as Ee,
  T as De,
  _ as Oe,
  a as ke,
  b as Ae,
  c as je,
  f as Me,
  g as Ne,
  h as Pe,
  i as Fe,
  j as Ie,
  l as Le,
  m as R,
  n as Re,
  o as ze,
  r as Be,
  s as Ve,
  t as He,
  v as Ue,
  x as We,
} from "./chunk~5c33f42766.js";
import { t as Ge } from "./chunk~01d6da9524.js";
import { t as Ke } from "./chunk~06da9a7953.js";
var z = e(o()),
  B = {
    List: () => `/notes/list`,
    AppNotes: (e, t) => `/notes/app/${e}/${t ?? ``}`,
    ShortcutNotes: (e, t) => `/notes/shortcut/${e}/${t ?? ``}`,
  };
function qe(e, t) {
  return `appid` in e ? B.AppNotes(e.appid, t) : B.ShortcutNotes(e.shortcut, t);
}
var V = e(m(), 1),
  Je = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.operation || T(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            operation: { n: 1, br: N.readEnum, bw: y.writeEnum },
            machine_name: { n: 2, br: N.readString, bw: y.writeString },
            client_id: {
              n: 3,
              br: N.readUint64String,
              bw: y.writeUint64String,
            },
            time_last_updated: { n: 4, br: N.readUint32, bw: y.writeUint32 },
            os_type: { n: 5, br: N.readInt32, bw: y.writeInt32 },
            device_type: { n: 6, br: N.readInt32, bw: y.writeInt32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= C(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return v(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCloud_PendingRemoteOperation`;
    }
  },
  H = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || T(e.M()),
        V.Message.initialize(this, t, 0, -1, [9], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: N.readUint32, bw: y.writeUint32 },
            ugcid: { n: 2, br: N.readUint64String, bw: y.writeUint64String },
            filename: { n: 3, br: N.readString, bw: y.writeString },
            timestamp: {
              n: 4,
              br: N.readUint64String,
              bw: y.writeUint64String,
            },
            file_size: { n: 5, br: N.readUint32, bw: y.writeUint32 },
            url: { n: 6, br: N.readString, bw: y.writeString },
            steamid_creator: {
              n: 7,
              br: N.readFixed64String,
              bw: y.writeFixed64String,
            },
            flags: { n: 8, br: N.readUint32, bw: y.writeUint32 },
            platforms_to_sync: {
              n: 9,
              r: !0,
              q: !0,
              br: N.readString,
              bw: y.writeRepeatedString,
            },
            file_sha: { n: 10, br: N.readString, bw: y.writeString },
            compressed_file_size: {
              n: 11,
              br: N.readUint32,
              bw: y.writeUint32,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= C(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return v(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCloud_UserFile`;
    }
  },
  U = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || T(e.M()),
        V.Message.initialize(this, t, 0, -1, [6, 7, 8], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: N.readUint32, bw: y.writeUint32 },
            file_size: { n: 2, br: N.readUint32, bw: y.writeUint32 },
            filename: { n: 3, br: N.readString, bw: y.writeString },
            file_sha: { n: 4, br: N.readString, bw: y.writeString },
            is_public: { n: 5, br: N.readBool, bw: y.writeBool },
            platforms_to_sync: {
              n: 6,
              r: !0,
              q: !0,
              br: N.readString,
              bw: y.writeRepeatedString,
            },
            request_headers_names: {
              n: 7,
              r: !0,
              q: !0,
              br: N.readString,
              bw: y.writeRepeatedString,
            },
            request_headers_values: {
              n: 8,
              r: !0,
              q: !0,
              br: N.readString,
              bw: y.writeRepeatedString,
            },
            upload_batch_id: {
              n: 9,
              br: N.readUint64String,
              bw: y.writeUint64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= C(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return v(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCloud_BeginHTTPUpload_Request`;
    }
  },
  Ye = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.ugcid || T(e.M()),
        V.Message.initialize(this, t, 0, -1, [6], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            ugcid: { n: 1, br: N.readFixed64String, bw: y.writeFixed64String },
            timestamp: { n: 2, br: N.readFixed32, bw: y.writeFixed32 },
            url_host: { n: 3, br: N.readString, bw: y.writeString },
            url_path: { n: 4, br: N.readString, bw: y.writeString },
            use_https: { n: 5, br: N.readBool, bw: y.writeBool },
            request_headers: { n: 6, c: Xe, r: !0, q: !0 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= C(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return v(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCloud_BeginHTTPUpload_Response`;
    }
  },
  Xe = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.name || T(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            name: { n: 1, br: N.readString, bw: y.writeString },
            value: { n: 2, br: N.readString, bw: y.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= C(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return v(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCloud_BeginHTTPUpload_Response_HTTPHeaders`;
    }
  },
  Ze = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.transfer_succeeded || T(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            transfer_succeeded: { n: 1, br: N.readBool, bw: y.writeBool },
            appid: { n: 2, br: N.readUint32, bw: y.writeUint32 },
            file_sha: { n: 3, br: N.readString, bw: y.writeString },
            filename: { n: 4, br: N.readString, bw: y.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= C(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return v(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCloud_CommitHTTPUpload_Request`;
    }
  },
  Qe = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.file_committed || T(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { file_committed: { n: 1, br: N.readBool, bw: y.writeBool } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= C(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return v(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCloud_CommitHTTPUpload_Response`;
    }
  },
  $e = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || T(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: N.readUint32, bw: y.writeUint32 },
            file_size: { n: 2, br: N.readUint32, bw: y.writeUint32 },
            filename: { n: 3, br: N.readString, bw: y.writeString },
            file_sha: { n: 4, br: N.readString, bw: y.writeString },
            content_type: { n: 5, br: N.readString, bw: y.writeString },
            is_public: { n: 6, br: N.readBool, bw: y.writeBool },
            timestamp: {
              n: 7,
              br: N.readUint64String,
              bw: y.writeUint64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= C(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return v(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCloud_BeginUGCUpload_Request`;
    }
  },
  et = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.storage_system || T(e.M()),
        V.Message.initialize(this, t, 0, -1, [7], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            storage_system: { n: 1, br: N.readEnum, bw: y.writeEnum },
            ugcid: { n: 2, br: N.readFixed64String, bw: y.writeFixed64String },
            timestamp: { n: 3, br: N.readFixed32, bw: y.writeFixed32 },
            url_host: { n: 4, br: N.readString, bw: y.writeString },
            url_path: { n: 5, br: N.readString, bw: y.writeString },
            use_https: { n: 6, br: N.readBool, bw: y.writeBool },
            request_headers: { n: 7, c: tt, r: !0, q: !0 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= C(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return v(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCloud_BeginUGCUpload_Response`;
    }
  },
  tt = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.name || T(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            name: { n: 1, br: N.readString, bw: y.writeString },
            value: { n: 2, br: N.readString, bw: y.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= C(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return v(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCloud_BeginUGCUpload_Response_HTTPHeaders`;
    }
  },
  nt = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.transfer_succeeded || T(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            transfer_succeeded: { n: 1, br: N.readBool, bw: y.writeBool },
            appid: { n: 2, br: N.readUint32, bw: y.writeUint32 },
            ugcid: { n: 3, br: N.readFixed64String, bw: y.writeFixed64String },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= C(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return v(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCloud_CommitUGCUpload_Request`;
    }
  },
  rt = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.file_committed || T(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { file_committed: { n: 1, br: N.readBool, bw: y.writeBool } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= C(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return v(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCloud_CommitUGCUpload_Response`;
    }
  },
  it = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.ugcid || T(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            ugcid: { n: 1, br: N.readUint64String, bw: y.writeUint64String },
            appid: { n: 2, br: N.readUint32, bw: y.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= C(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return v(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCloud_GetFileDetails_Request`;
    }
  },
  at = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.details || T(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            details: { n: 1, c: H },
            rangecheck_host: { n: 2, br: N.readString, bw: y.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= C(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return v(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCloud_GetFileDetails_Response`;
    }
  },
  ot = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.app_id || T(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            app_id: { n: 1, br: N.readUint32, bw: y.writeUint32 },
            file_name: { n: 2, br: N.readString, bw: y.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= C(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return v(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCloud_GetSingleFileInfo_Request`;
    }
  },
  st = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.app_id || T(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            app_id: { n: 2, br: N.readUint32, bw: y.writeUint32 },
            file_name: { n: 3, br: N.readString, bw: y.writeString },
            sha_file: { n: 4, br: N.readBytes, bw: y.writeBytes },
            time_stamp: {
              n: 5,
              br: N.readUint64String,
              bw: y.writeUint64String,
            },
            raw_file_size: { n: 6, br: N.readUint32, bw: y.writeUint32 },
            is_explicit_delete: { n: 7, br: N.readBool, bw: y.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= C(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return v(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCloud_GetSingleFileInfo_Response`;
    }
  },
  ct = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || T(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: N.readUint32, bw: y.writeUint32 },
            extended_details: { n: 2, br: N.readBool, bw: y.writeBool },
            count: { n: 3, br: N.readUint32, bw: y.writeUint32 },
            start_index: { n: 4, br: N.readUint32, bw: y.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= C(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return v(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCloud_EnumerateUserFiles_Request`;
    }
  },
  lt = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.files || T(e.M()),
        V.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            files: { n: 1, c: H, r: !0, q: !0 },
            total_files: { n: 2, br: N.readUint32, bw: y.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= C(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return v(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCloud_EnumerateUserFiles_Response`;
    }
  },
  ut = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.filename || T(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            filename: { n: 1, br: N.readString, bw: y.writeString },
            appid: { n: 2, br: N.readUint32, bw: y.writeUint32 },
            upload_batch_id: {
              n: 3,
              br: N.readUint64String,
              bw: y.writeUint64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= C(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return v(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCloud_Delete_Request`;
    }
  },
  dt = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), V.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCloud_Delete_Response`;
    }
  },
  ft = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), V.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCloud_GetClientEncryptionKey_Request`;
    }
  },
  pt = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.key || T(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            key: { n: 1, br: N.readBytes, bw: y.writeBytes },
            crc: { n: 2, br: N.readInt32, bw: y.writeInt32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= C(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return v(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCloud_GetClientEncryptionKey_Response`;
    }
  },
  mt = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid || T(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            steamid: {
              n: 1,
              br: N.readFixed64String,
              bw: y.writeFixed64String,
            },
            url: { n: 2, br: N.readString, bw: y.writeString },
            success: { n: 3, br: N.readBool, bw: y.writeBool },
            http_status_code: { n: 4, br: N.readUint32, bw: y.writeUint32 },
            expected_bytes: {
              n: 5,
              br: N.readUint64String,
              bw: y.writeUint64String,
            },
            received_bytes: {
              n: 6,
              br: N.readUint64String,
              bw: y.writeUint64String,
            },
            duration: { n: 7, br: N.readUint32, bw: y.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= C(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return v(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCloud_CDNReport_Notification`;
    }
  },
  ht = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.host || T(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            host: { n: 1, br: N.readString, bw: y.writeString },
            path: { n: 2, br: N.readString, bw: y.writeString },
            is_upload: { n: 3, br: N.readBool, bw: y.writeBool },
            success: { n: 4, br: N.readBool, bw: y.writeBool },
            http_status_code: { n: 5, br: N.readUint32, bw: y.writeUint32 },
            bytes_expected: {
              n: 6,
              br: N.readUint64String,
              bw: y.writeUint64String,
            },
            bytes_actual: {
              n: 7,
              br: N.readUint64String,
              bw: y.writeUint64String,
            },
            duration_ms: { n: 8, br: N.readUint32, bw: y.writeUint32 },
            cellid: { n: 9, br: N.readUint32, bw: y.writeUint32 },
            proxied: { n: 10, br: N.readBool, bw: y.writeBool },
            ipv6_local: { n: 11, br: N.readBool, bw: y.writeBool },
            ipv6_remote: { n: 12, br: N.readBool, bw: y.writeBool },
            time_to_connect_ms: { n: 13, br: N.readUint32, bw: y.writeUint32 },
            time_to_send_req_ms: { n: 14, br: N.readUint32, bw: y.writeUint32 },
            time_to_first_byte_ms: {
              n: 15,
              br: N.readUint32,
              bw: y.writeUint32,
            },
            time_to_last_byte_ms: {
              n: 16,
              br: N.readUint32,
              bw: y.writeUint32,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= C(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return v(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCloud_ExternalStorageTransferReport_Notification`;
    }
  },
  gt = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || T(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: N.readUint32, bw: y.writeUint32 },
            client_id: {
              n: 2,
              br: N.readUint64String,
              bw: y.writeUint64String,
            },
            machine_name: { n: 3, br: N.readString, bw: y.writeString },
            ignore_pending_operations: {
              n: 4,
              br: N.readBool,
              bw: y.writeBool,
            },
            os_type: { n: 5, br: N.readInt32, bw: y.writeInt32 },
            device_type: { n: 6, br: N.readInt32, bw: y.writeInt32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= C(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return v(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCloud_AppLaunchIntent_Request`;
    }
  },
  _t = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.pending_remote_operations || T(e.M()),
        V.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { pending_remote_operations: { n: 1, c: Je, r: !0, q: !0 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= C(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return v(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCloud_AppLaunchIntent_Response`;
    }
  },
  vt = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || T(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: N.readUint32, bw: y.writeUint32 },
            client_id: {
              n: 2,
              br: N.readUint64String,
              bw: y.writeUint64String,
            },
            uploads_completed: { n: 3, br: N.readBool, bw: y.writeBool },
            uploads_required: { n: 4, br: N.readBool, bw: y.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= C(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return v(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCloud_AppExitSyncDone_Notification`;
    }
  },
  yt = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || T(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { appid: { n: 1, br: N.readUint32, bw: y.writeUint32 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= C(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return v(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCloud_ClientGetAppQuotaUsage_Request`;
    }
  },
  bt = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.existing_files || T(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            existing_files: { n: 1, br: N.readUint32, bw: y.writeUint32 },
            existing_bytes: {
              n: 2,
              br: N.readUint64String,
              bw: y.writeUint64String,
            },
            max_num_files: { n: 3, br: N.readUint32, bw: y.writeUint32 },
            max_num_bytes: {
              n: 4,
              br: N.readUint64String,
              bw: y.writeUint64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= C(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return v(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCloud_ClientGetAppQuotaUsage_Response`;
    }
  },
  xt = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.file_name || T(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            file_name: { n: 1, br: N.readString, bw: y.writeString },
            sha_file: { n: 2, br: N.readBytes, bw: y.writeBytes },
            time_stamp: {
              n: 3,
              br: N.readUint64String,
              bw: y.writeUint64String,
            },
            raw_file_size: { n: 4, br: N.readUint32, bw: y.writeUint32 },
            persist_state: { n: 5, br: N.readEnum, bw: y.writeEnum },
            platforms_to_sync: { n: 6, br: N.readUint32, bw: y.writeUint32 },
            path_prefix_index: { n: 7, br: N.readUint32, bw: y.writeUint32 },
            machine_name_index: { n: 8, br: N.readUint32, bw: y.writeUint32 },
            reupload_requested: { n: 9, br: N.readBool, bw: y.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= C(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return v(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCloud_AppFileInfo`;
    }
  },
  St = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || T(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: N.readUint32, bw: y.writeUint32 },
            synced_change_number: {
              n: 2,
              br: N.readUint64String,
              bw: y.writeUint64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= C(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return v(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCloud_GetAppFileChangelist_Request`;
    }
  },
  Ct = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.current_change_number || T(e.M()),
        V.Message.initialize(this, t, 0, -1, [2, 4, 5], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            current_change_number: {
              n: 1,
              br: N.readUint64String,
              bw: y.writeUint64String,
            },
            files: { n: 2, c: xt, r: !0, q: !0 },
            is_only_delta: { n: 3, br: N.readBool, bw: y.writeBool },
            path_prefixes: {
              n: 4,
              r: !0,
              q: !0,
              br: N.readString,
              bw: y.writeRepeatedString,
            },
            machine_names: {
              n: 5,
              r: !0,
              q: !0,
              br: N.readString,
              bw: y.writeRepeatedString,
            },
            app_buildid_hwm: {
              n: 6,
              br: N.readUint64String,
              bw: y.writeUint64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= C(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return v(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCloud_GetAppFileChangelist_Response`;
    }
  },
  wt = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.url_host || T(e.M()),
        V.Message.initialize(this, t, 0, -1, [5], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            url_host: { n: 1, br: N.readString, bw: y.writeString },
            url_path: { n: 2, br: N.readString, bw: y.writeString },
            use_https: { n: 3, br: N.readBool, bw: y.writeBool },
            http_method: { n: 4, br: N.readInt32, bw: y.writeInt32 },
            request_headers: { n: 5, c: Tt, r: !0, q: !0 },
            block_offset: {
              n: 6,
              br: N.readUint64String,
              bw: y.writeUint64String,
            },
            block_length: { n: 7, br: N.readUint32, bw: y.writeUint32 },
            explicit_body_data: { n: 8, br: N.readBytes, bw: y.writeBytes },
            may_parallelize: { n: 9, br: N.readBool, bw: y.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= C(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return v(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `ClientCloudFileUploadBlockDetails`;
    }
  },
  Tt = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.name || T(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            name: { n: 1, br: N.readString, bw: y.writeString },
            value: { n: 2, br: N.readString, bw: y.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= C(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return v(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `ClientCloudFileUploadBlockDetails_HTTPHeaders`;
    }
  },
  Et = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || T(e.M()),
        V.Message.initialize(this, t, 0, -1, [3, 4], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: N.readUint32, bw: y.writeUint32 },
            machine_name: { n: 2, br: N.readString, bw: y.writeString },
            files_to_upload: {
              n: 3,
              r: !0,
              q: !0,
              br: N.readString,
              bw: y.writeRepeatedString,
            },
            files_to_delete: {
              n: 4,
              r: !0,
              q: !0,
              br: N.readString,
              bw: y.writeRepeatedString,
            },
            client_id: {
              n: 5,
              br: N.readUint64String,
              bw: y.writeUint64String,
            },
            app_build_id: {
              n: 6,
              br: N.readUint64String,
              bw: y.writeUint64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= C(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return v(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCloud_BeginAppUploadBatch_Request`;
    }
  },
  Dt = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.batch_id || T(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            batch_id: { n: 1, br: N.readUint64String, bw: y.writeUint64String },
            app_change_number: {
              n: 4,
              br: N.readUint64String,
              bw: y.writeUint64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= C(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return v(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCloud_BeginAppUploadBatch_Response`;
    }
  },
  Ot = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || T(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: N.readUint32, bw: y.writeUint32 },
            batch_id: { n: 2, br: N.readUint64String, bw: y.writeUint64String },
            batch_eresult: { n: 3, br: N.readUint32, bw: y.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= C(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return v(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCloud_CompleteAppUploadBatch_Notification`;
    }
  },
  kt = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || T(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: N.readUint32, bw: y.writeUint32 },
            batch_id: { n: 2, br: N.readUint64String, bw: y.writeUint64String },
            batch_eresult: { n: 3, br: N.readUint32, bw: y.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= C(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return v(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCloud_CompleteAppUploadBatch_Request`;
    }
  },
  At = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), V.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCloud_CompleteAppUploadBatch_Response`;
    }
  },
  jt = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || T(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: N.readUint32, bw: y.writeUint32 },
            app_change_number: {
              n: 2,
              br: N.readUint64String,
              bw: y.writeUint64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= C(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return v(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCloud_AppCloudStateChange_Notification`;
    }
  },
  Mt = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || T(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: N.readUint32, bw: y.writeUint32 },
            file_size: { n: 2, br: N.readUint32, bw: y.writeUint32 },
            raw_file_size: { n: 3, br: N.readUint32, bw: y.writeUint32 },
            file_sha: { n: 4, br: N.readBytes, bw: y.writeBytes },
            time_stamp: {
              n: 5,
              br: N.readUint64String,
              bw: y.writeUint64String,
            },
            filename: { n: 6, br: N.readString, bw: y.writeString },
            platforms_to_sync: {
              n: 7,
              d: 4294967295,
              br: N.readUint32,
              bw: y.writeUint32,
            },
            cell_id: { n: 9, br: N.readUint32, bw: y.writeUint32 },
            can_encrypt: { n: 10, br: N.readBool, bw: y.writeBool },
            is_shared_file: { n: 11, br: N.readBool, bw: y.writeBool },
            deprecated_realm: { n: 12, br: N.readUint32, bw: y.writeUint32 },
            upload_batch_id: {
              n: 13,
              br: N.readUint64String,
              bw: y.writeUint64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= C(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return v(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCloud_ClientBeginFileUpload_Request`;
    }
  },
  Nt = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.encrypt_file || T(e.M()),
        V.Message.initialize(this, t, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            encrypt_file: { n: 1, br: N.readBool, bw: y.writeBool },
            block_requests: { n: 2, c: wt, r: !0, q: !0 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= C(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return v(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCloud_ClientBeginFileUpload_Response`;
    }
  },
  Pt = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.transfer_succeeded || T(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            transfer_succeeded: { n: 1, br: N.readBool, bw: y.writeBool },
            appid: { n: 2, br: N.readUint32, bw: y.writeUint32 },
            file_sha: { n: 3, br: N.readBytes, bw: y.writeBytes },
            filename: { n: 4, br: N.readString, bw: y.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= C(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return v(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCloud_ClientCommitFileUpload_Request`;
    }
  },
  Ft = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.file_committed || T(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { file_committed: { n: 1, br: N.readBool, bw: y.writeBool } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= C(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return v(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCloud_ClientCommitFileUpload_Response`;
    }
  },
  It = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || T(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: N.readUint32, bw: y.writeUint32 },
            filename: { n: 2, br: N.readString, bw: y.writeString },
            realm: { n: 3, br: N.readUint32, bw: y.writeUint32 },
            force_proxy: { n: 4, br: N.readBool, bw: y.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= C(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return v(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCloud_ClientFileDownload_Request`;
    }
  },
  Lt = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || T(e.M()),
        V.Message.initialize(this, t, 0, -1, [10], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: N.readUint32, bw: y.writeUint32 },
            file_size: { n: 2, br: N.readUint32, bw: y.writeUint32 },
            raw_file_size: { n: 3, br: N.readUint32, bw: y.writeUint32 },
            sha_file: { n: 4, br: N.readBytes, bw: y.writeBytes },
            time_stamp: {
              n: 5,
              br: N.readUint64String,
              bw: y.writeUint64String,
            },
            is_explicit_delete: { n: 6, br: N.readBool, bw: y.writeBool },
            url_host: { n: 7, br: N.readString, bw: y.writeString },
            url_path: { n: 8, br: N.readString, bw: y.writeString },
            use_https: { n: 9, br: N.readBool, bw: y.writeBool },
            request_headers: { n: 10, c: Rt, r: !0, q: !0 },
            encrypted: { n: 11, br: N.readBool, bw: y.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= C(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return v(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCloud_ClientFileDownload_Response`;
    }
  },
  Rt = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.name || T(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            name: { n: 1, br: N.readString, bw: y.writeString },
            value: { n: 2, br: N.readString, bw: y.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= C(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return v(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCloud_ClientFileDownload_Response_HTTPHeaders`;
    }
  },
  zt = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || T(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: N.readUint32, bw: y.writeUint32 },
            filename: { n: 2, br: N.readString, bw: y.writeString },
            is_explicit_delete: { n: 3, br: N.readBool, bw: y.writeBool },
            upload_batch_id: {
              n: 4,
              br: N.readUint64String,
              bw: y.writeUint64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= C(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return v(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCloud_ClientDeleteFile_Request`;
    }
  },
  Bt = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), V.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCloud_ClientDeleteFile_Response`;
    }
  },
  Vt = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || T(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: N.readUint32, bw: y.writeUint32 },
            chose_local_files: { n: 2, br: N.readBool, bw: y.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= C(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return v(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCloud_ClientConflictResolution_Notification`;
    }
  },
  Ht = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || T(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: N.readUint32, bw: y.writeUint32 },
            client_id: {
              n: 2,
              br: N.readUint64String,
              bw: y.writeUint64String,
            },
            machine_name: { n: 3, br: N.readString, bw: y.writeString },
            cloud_sync_completed: { n: 4, br: N.readBool, bw: y.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= C(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return v(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCloud_AppSessionSuspend_Request`;
    }
  },
  Ut = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), V.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCloud_AppSessionSuspend_Response`;
    }
  },
  Wt = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || T(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: N.readUint32, bw: y.writeUint32 },
            client_id: {
              n: 2,
              br: N.readUint64String,
              bw: y.writeUint64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= C(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return v(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCloud_AppSessionResume_Request`;
    }
  },
  Gt = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), V.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCloud_AppSessionResume_Response`;
    }
  },
  Kt = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.client_id || T(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            client_id: {
              n: 1,
              br: N.readUint64String,
              bw: y.writeUint64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= C(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return v(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCloud_ClientLogUploadCheck_Notification`;
    }
  },
  qt = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.request_id || T(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            request_id: {
              n: 1,
              br: N.readUint64String,
              bw: y.writeUint64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= C(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return v(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCloud_ClientLogUploadRequest_Notification`;
    }
  },
  Jt = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.client_id || T(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            client_id: {
              n: 1,
              br: N.readUint64String,
              bw: y.writeUint64String,
            },
            request_id: {
              n: 2,
              br: N.readUint64String,
              bw: y.writeUint64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= C(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return v(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCloud_ClientLogUploadComplete_Notification`;
    }
  },
  Yt = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.app_id || T(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            app_id: { n: 1, br: N.readUint32, bw: y.writeUint32 },
            file_name: { n: 2, br: N.readString, bw: y.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= C(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return v(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCloud_ShareFile_Request`;
    }
  },
  Xt = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.hcontent || T(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            hcontent: {
              n: 1,
              d: `18446744073709551615`,
              br: N.readFixed64String,
              bw: y.writeFixed64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= C(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return v(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCloud_ShareFile_Response`;
    }
  },
  W;
(function (e) {
  function t(e, t) {
    return e.SendNotification(`Cloud.ClientLogUploadCheck#1`, j(Kt, t), {
      ePrivilege: 1,
    });
  }
  e.ClientLogUploadCheck = t;
  function n(e, t) {
    return e.SendNotification(`Cloud.ClientLogUploadComplete#1`, j(Jt, t), {
      ePrivilege: 1,
    });
  }
  e.ClientLogUploadComplete = n;
  function r(e, t, n) {
    return e.SendMsg(`Cloud.BeginHTTPUpload#1`, j(U, t, n), Ye, {
      ePrivilege: 1,
      rgBrowserAPISites: [`community`],
    });
  }
  e.BeginHTTPUpload = r;
  function i(e, t, n) {
    return e.SendMsg(`Cloud.CommitHTTPUpload#1`, j(Ze, t, n), Qe, {
      ePrivilege: 1,
      rgBrowserAPISites: [`community`],
    });
  }
  e.CommitHTTPUpload = i;
  function a(e, t, n) {
    return e.SendMsg(`Cloud.BeginUGCUpload#1`, j($e, t, n), et, {
      ePrivilege: 1,
    });
  }
  e.BeginUGCUpload = a;
  function o(e, t, n) {
    return e.SendMsg(`Cloud.CommitUGCUpload#1`, j(nt, t, n), rt, {
      ePrivilege: 1,
    });
  }
  e.CommitUGCUpload = o;
  function s(e, t, n) {
    return e.SendMsg(`Cloud.GetFileDetails#1`, j(it, t, n), at, {
      bConstMethod: !0,
      ePrivilege: 2,
      eWebAPIKeyRequirement: 2,
      rgBrowserAPISites: [`community`],
    });
  }
  e.GetFileDetails = s;
  function c(e, t, n) {
    return e.SendMsg(`Cloud.GetSingleFileInfo#1`, j(ot, t, n), st, {
      bConstMethod: !0,
      ePrivilege: 1,
    });
  }
  e.GetSingleFileInfo = c;
  function l(e, t, n) {
    return e.SendMsg(`Cloud.ShareFile#1`, j(Yt, t, n), Xt, { ePrivilege: 1 });
  }
  e.ShareFile = l;
  function u(e, t, n) {
    return e.SendMsg(`Cloud.EnumerateUserFiles#1`, j(ct, t, n), lt, {
      bConstMethod: !0,
      ePrivilege: 1,
      rgBrowserAPISites: [`community`],
    });
  }
  e.EnumerateUserFiles = u;
  function d(e, t, n) {
    return e.SendMsg(`Cloud.Delete#1`, j(ut, t, n), dt, { ePrivilege: 1 });
  }
  e.Delete = d;
  function f(e, t, n) {
    return e.SendMsg(`Cloud.GetClientEncryptionKey#1`, j(ft, t, n), pt, {
      ePrivilege: 1,
    });
  }
  e.GetClientEncryptionKey = f;
  function p(e, t) {
    return e.SendNotification(`Cloud.CDNReport#1`, j(mt, t), { ePrivilege: 1 });
  }
  e.CDNReport = p;
  function m(e, t) {
    return e.SendNotification(
      `Cloud.ExternalStorageTransferReport#1`,
      j(ht, t),
      { ePrivilege: 1 },
    );
  }
  e.ExternalStorageTransferReport = m;
  function h(e, t, n) {
    return e.SendMsg(`Cloud.BeginAppUploadBatch#1`, j(Et, t, n), Dt, {
      ePrivilege: 1,
      rgBrowserAPISites: [`community`],
    });
  }
  e.BeginAppUploadBatch = h;
  function g(e, t) {
    return e.SendNotification(`Cloud.CompleteAppUploadBatch#1`, j(Ot, t), {
      ePrivilege: 1,
      rgBrowserAPISites: [`community`],
    });
  }
  e.CompleteAppUploadBatch = g;
  function _(e, t, n) {
    return e.SendMsg(
      `Cloud.CompleteAppUploadBatchBlocking#1`,
      j(kt, t, n),
      At,
      { ePrivilege: 1 },
    );
  }
  e.CompleteAppUploadBatchBlocking = _;
  function ee(e, t, n) {
    return e.SendMsg(`Cloud.ClientBeginFileUpload#1`, j(Mt, t, n), Nt, {
      ePrivilege: 1,
    });
  }
  e.ClientBeginFileUpload = ee;
  function te(e, t, n) {
    return e.SendMsg(`Cloud.ClientCommitFileUpload#1`, j(Pt, t, n), Ft, {
      ePrivilege: 1,
    });
  }
  e.ClientCommitFileUpload = te;
  function ne(e, t, n) {
    return e.SendMsg(`Cloud.ClientFileDownload#1`, j(It, t, n), Lt, {
      ePrivilege: 1,
    });
  }
  e.ClientFileDownload = ne;
  function re(e, t, n) {
    return e.SendMsg(`Cloud.ClientDeleteFile#1`, j(zt, t, n), Bt, {
      ePrivilege: 1,
    });
  }
  e.ClientDeleteFile = re;
  function v(e, t) {
    return e.SendNotification(`Cloud.ClientConflictResolution#1`, j(Vt, t), {
      ePrivilege: 1,
    });
  }
  e.ClientConflictResolution = v;
  function ie(e, t, n) {
    return e.SendMsg(`Cloud.GetAppFileChangelist#1`, j(St, t, n), Ct, {
      bConstMethod: !0,
      ePrivilege: 1,
    });
  }
  e.GetAppFileChangelist = ie;
  function ae(e, t, n) {
    return e.SendMsg(`Cloud.SuspendAppSession#1`, j(Ht, t, n), Ut, {
      ePrivilege: 1,
    });
  }
  e.SuspendAppSession = ae;
  function y(e, t, n) {
    return e.SendMsg(`Cloud.ResumeAppSession#1`, j(Wt, t, n), Gt, {
      ePrivilege: 1,
    });
  }
  e.ResumeAppSession = y;
  function b(e, t, n) {
    return e.SendMsg(`Cloud.SignalAppLaunchIntent#1`, j(gt, t, n), _t, {
      ePrivilege: 1,
    });
  }
  e.SignalAppLaunchIntent = b;
  function x(e, t) {
    return e.SendNotification(`Cloud.SignalAppExitSyncDone#1`, j(vt, t), {
      ePrivilege: 1,
    });
  }
  e.SignalAppExitSyncDone = x;
  function S(e, t, n) {
    return e.SendMsg(`Cloud.ClientGetAppQuotaUsage#1`, j(yt, t, n), bt, {
      bConstMethod: !0,
      ePrivilege: 1,
    });
  }
  e.ClientGetAppQuotaUsage = S;
})((W ||= {}));
var Zt;
(function (e) {
  ((e.NotifyAppStateChangeHandler = {
    name: `CloudClient.NotifyAppStateChange#1`,
    request: jt,
  }),
    (e.ClientLogUploadRequestHandler = {
      name: `CloudClient.ClientLogUploadRequest#1`,
      request: qt,
    }));
})((Zt ||= {}));
var Qt = new b(`GameNotesCloudStore`).Debug;
function $t(e) {
  return e.replace(/[!-/:-@ [\\\]^`]/g, `_`);
}
var en = class {
    FilenameForNotes(e) {
      return `appid` in e
        ? `notes_${Number(e.appid)}`
        : `notes_shortcut_${$t(e.shortcut)}`;
    }
    DirectoryForNoteImages(e) {
      return `appid` in e
        ? `notes_${Number(e.appid)}_images/`
        : `notes_shortcut_${$t(e.shortcut)}_images/`;
    }
    ParseNotesFileName(e) {
      let t = e.match(/^notes_shortcut_([^/]+)$/);
      if (t) return { shortcut: t[1] };
      let n = e.match(/^notes_(\d+)$/);
      if (n && parseInt(n[1]) < 2147483647) return { appid: parseInt(n[1]) };
    }
    async GetGameNotesList(e) {
      return (await this.InternalLoadNotes(e)).notes.slice();
    }
    NewNote(e, t) {
      let n = {};
      return (
        `appid` in e ? (n.appid = e.appid) : (n.shortcut_name = e.shortcut),
        {
          id: Date.now().toString(36),
          ...n,
          ordinal: 0,
          time_created: Math.floor(Date.now() / 1e3),
          time_modified: Math.floor(Date.now() / 1e3),
          title: t,
          content: ``,
          not_persisted: !0,
        }
      );
    }
    async SaveGameNotes(e, t) {
      let n = { notes: t };
      `shortcut` in e && (n.shortcut_name = e.shortcut);
      let r = JSON.stringify(n, (e, t) => (e === `not_persisted` ? void 0 : t));
      return (
        Qt(`SaveGameNotes`, n),
        await this.WriteNotesFile(this.FilenameForNotes(e), r)
      );
    }
  },
  tn = new b(`GameNotesCloudStore`).Debug,
  nn = class extends en {
    m_props;
    constructor(e) {
      (super(), (this.m_props = e));
    }
    async GetGamesWithNotes() {
      let e = [];
      for (let [t, n] of await this.GetFiles()) {
        let r = this.ParseNotesFileName(t);
        if (!r) continue;
        let i;
        ((i =
          `appid` in r ? { appid: r.appid } : { shortcut_name: r.shortcut }),
          e.push({ ...i, last_modified: n.rtLastModified }));
      }
      return e;
    }
    async UploadImage(e, t) {
      let n = `${e}${await Te(await t.arrayBuffer(), `SHA-1`)}.${h(t)}`;
      if (!(await this.m_props.uploadFile(n, t)))
        throw `There was an error uploading the file`;
      return (this.m_mapCachedImageFiles.set(n, t), n);
    }
    m_mapCachedImageFiles = new Map();
    async ResolveImageURL(e) {
      let t = this.m_mapCachedImageFiles.get(e);
      if (!t) {
        let n = await this.GetCloudFileInfo(e);
        if (!n) return;
        ((t = await this.InternalLoadImageFromCloud(n)),
          this.m_mapCachedImageFiles.set(e, t));
      }
      return URL.createObjectURL(t);
    }
    m_mapFileInfo;
    m_tsFileInfoLoaded = 0;
    m_promiseLoadingNotes;
    async GetFiles() {
      return (
        (!this.m_mapFileInfo ||
          performance.now() - this.m_tsFileInfoLoaded > 9e5) &&
          ((this.m_promiseLoadingNotes ||= this.InternalLoadNotesList()),
          await this.m_promiseLoadingNotes,
          (this.m_promiseLoadingNotes = void 0)),
        this.m_mapFileInfo
      );
    }
    async InternalLoadNotes(e) {
      let t = this.FilenameForNotes(e),
        n = await this.GetCloudFileInfo(t),
        r;
      return (
        (r = n ? await this.InternalLoadFileFromCloud(n) : { notes: [] }), r
      );
    }
    async WriteNotesFile(e, t) {
      return (this.m_props.uploadFile(e, t), 1);
    }
    async GetCloudFileInfo(e) {
      let t = (await this.GetFiles()).get(e);
      if (!t) return;
      let n = I.Init(it);
      (n.Body().set_appid(k), n.Body().set_ugcid(t.ugcid));
      let r = await W.GetFileDetails(
        this.m_props.steamInterface.GetServiceTransport(),
        n,
      );
      if (!r.BSuccess() || !r.Body().details(!1))
        throw `Error loading cloud file detail: ${r.GetErrorMessage()}`;
      let i = r.Body().details();
      return (
        te(i.filename() == e, `Asked for ${e} but got ${i.filename()}`),
        {
          strURL: i.url(),
          strSHA: i.file_sha(),
          strFilename: i.filename(),
          ugcid: i.ugcid(),
          rtLastModified: parseInt(i.timestamp()),
          nBytes: i.file_size(),
        }
      );
    }
    async InternalLoadNotesList() {
      let e = 0,
        t = !0,
        n = new Map();
      for (; t;) {
        tn(`EnumerateUserFiles for ${k}, starting at ${e}`);
        let r = I.Init(ct);
        (r.Body().set_appid(k),
          r.Body().set_extended_details(!0),
          r.Body().set_start_index(e));
        let i = await W.EnumerateUserFiles(
          this.m_props.steamInterface.GetServiceTransport(),
          r,
        );
        if (!i.BSuccess())
          throw `Error loading cloud files: ${i.GetErrorMessage()}`;
        i.Body()
          .files()
          .map((e) => ({
            strFilename: e.filename(),
            ugcid: e.ugcid(),
            rtLastModified: parseInt(e.timestamp()),
            nBytes: e.file_size(),
          }))
          .forEach((e) => n.set(e.strFilename, e));
        let a = i.Body().files().length;
        ((e += a),
          (t = e < i.Body().total_files()),
          tn(
            `EnumerateUserFiles complete, loaded ${e - a}-${e} files of ${i.Body().total_files()} total files ${t ? `, running another fetch` : ``}`,
          ));
      }
      this.m_mapFileInfo = n;
    }
    async InternalLoadFileFromCloud(e) {
      let t = await (await fetch(e.strURL)).json();
      if (t) return t;
      throw `Cloud file not found for ${e.strFilename}`;
    }
    async InternalLoadImageFromCloud(e) {
      let t = await (await fetch(e.strURL)).blob();
      return new File([t], e.strFilename, { type: t.type });
    }
  };
function rn(e) {
  return { appid: e };
}
function an(e) {
  return { shortcut: on(e) };
}
function on(e) {
  return e.trim();
}
function sn(e) {
  return e.appid ? { appid: e.appid } : { shortcut: e.shortcut_name };
}
var G = u(),
  K = z.createContext({ mode: `page`, store: null });
function cn(e) {
  let {
      mode: t,
      store: n,
      closePopup: r,
      bPinnedView: i,
      onClickURL: a,
      bSpellcheckEnabled: o = !0,
      setSpellcheckEnabled: s,
      children: c,
    } = e,
    l = z.useMemo(
      () => ({
        mode: t,
        store: n,
        closePopup: r,
        bPinnedView: i,
        onClickURL: a,
        bSpellcheckEnabled: o,
        setSpellcheckEnabled: s,
      }),
      [t, n, r, i, a, o, s],
    );
  return (0, G.jsx)(K.Provider, { value: l, children: c });
}
function ln() {
  return z.useContext(K).mode == `single`;
}
function q() {
  return z.useContext(K).closePopup;
}
function J() {
  return z.useContext(K).store;
}
function un() {
  return z.useContext(K).bPinnedView;
}
function dn() {
  return z.useContext(K).onClickURL;
}
function fn() {
  return z.useContext(K).bSpellcheckEnabled ?? !0;
}
function pn() {
  return z.useContext(K).setSpellcheckEnabled;
}
var mn = new b(`GameNotesCloudStore`).Debug;
function hn() {
  let e = J();
  return c({
    queryKey: [`GameNotes`, `GamesWithNotes`],
    queryFn: () => e.GetGamesWithNotes(),
    staleTime: 6e5,
  });
}
function Y(e) {
  return `appid` in e
    ? [`GameNotes`, `NotesByAppID`, e.appid]
    : [`GameNotes`, `NotesForShortcut`, on(e.shortcut)];
}
function X(e, t) {
  return {
    queryKey: Y(t),
    queryFn: async () => (await e.GetGameNotesList(t)) || [],
    staleTime: 18e4,
    refetchInterval: 9e5,
    enabled: !!t,
    structuralSharing: !0,
  };
}
function gn(e) {
  let t = J();
  return c(X(t, e));
}
function _n(e, t) {
  let n = l(),
    r = J(),
    a = sn(e);
  return i({
    scope: { id: `${`appid` in e ? e.appid : e.shortcut_name}_${e.id}` },
    mutationFn: async (t) => {
      let { title: i, bbcode: o } = t;
      mn(`Saving note ${i}`);
      let s = await n.fetchQuery(X(r, a));
      if (!s) throw `Failed to load notes for ${JSON.stringify(a)}`;
      let c = s.find((t) => t.id == e.id),
        l = {
          ...(c ?? {}),
          ...e,
          title: i,
          content: o,
          time_modified: Math.floor(Date.now() / 1e3),
        },
        u;
      u = c ? s.map((e) => (e.id == l.id ? l : e)) : [...s, l];
      let d = await r.SaveGameNotes(a, u);
      if (d != 1) throw `Error saving notes: ${d}`;
      return u;
    },
    onMutate(t) {
      let r = { ...e, title: t.title, content: t.bbcode };
      return (bn(n, a, (e) => e.map((e) => (e.id == r.id ? r : e))), r);
    },
    onSuccess(e, t, r) {
      n.setQueryData(Y(a), e);
    },
    onError(e) {
      t(e.message || e.name);
    },
  });
}
function vn(e) {
  let t = l(),
    n = J();
  return z.useCallback(() => {
    let r = D(`#UserGameNotes_UntitledNote_Title`),
      i = n.NewNote(e, r);
    return (bn(t, e, (e) => [...e, i]), i.id);
  }, [t, n, e]);
}
function yn(e, t) {
  let n = l(),
    r = J(),
    a = sn(e);
  return i({
    mutationFn: async () => {
      if (e.not_persisted) return;
      let t = await n.fetchQuery(X(r, a));
      if (!t) throw `Failed to load notes for ${JSON.stringify(a)}`;
      let i = t.filter((t) => t.id != e.id);
      return (await r.SaveGameNotes(a, i), i);
    },
    onSuccess: (e) => {
      (e && n.setQueryData(Y(a), e), t && t());
    },
  });
}
function bn(e, t, n) {
  e.setQueryData(Y(t), (e) => e && n(e));
}
function xn(e, t) {
  return z.useMemo(() => (t ? an(t) : rn(e)), [e, t]);
}
var Sn = L.nodes.image,
  Cn = {
    nodes: {
      ...L.nodes,
      cloudimage: {
        ...Sn,
        parseDOM: [],
        bbCode: { ...Sn.bbCode, tag: `cloudimg` },
      },
    },
    marks: { ...L.marks },
  },
  Z = new He(Cn),
  wn = e(n());
function Tn(e) {
  let {
      schema: t,
      view: n,
      refUpdateToolbar: r,
      className: i,
      bSpellcheckEnabled: a = !1,
      setSpellcheckEnabled: o,
    } = e,
    [s, c] = se(`FormattingToolbar_Expanded`, !1);
  return (0, G.jsx)(Oe, {
    refUpdateToolbar: r,
    view: n,
    children: (0, G.jsxs)(`div`, {
      className: M(void 0, i),
      children: [
        (0, G.jsxs)(Ue, {
          children: [
            (0, G.jsx)(je, {}),
            (0, G.jsx)(R, {}),
            (0, G.jsx)(Re, { schema: t }),
            (0, G.jsx)(Pe, {}),
            (0, G.jsx)(Ne, {
              onClick: () => c(!s),
              tooltip: D(`#FormattingToolbar_ExpandOptions`),
              children: (0, G.jsx)(xe, { direction: s ? `up` : `down` }),
            }),
          ],
        }),
        (0, G.jsx)(_, {
          visible: s,
          children: (0, G.jsxs)(Ue, {
            children: [
              (0, G.jsx)(ze, { schema: t }),
              (0, G.jsx)(Be, { schema: t, levels: 5 }),
              (0, G.jsx)(Me, {
                nodeType: t.nodes.code_block,
                tooltip: D(`#FormattingToolbar_CodeBlock`),
                children: (0, G.jsx)(be, {}),
              }),
              (0, G.jsx)(R, {}),
              (0, G.jsx)(ke, { schema: t }),
              (0, G.jsx)(R, {}),
              (0, G.jsx)(Fe, { schema: t }),
              (0, G.jsx)(Pe, {}),
              o &&
                (0, G.jsx)(Ve, {
                  bSpellcheckEnabled: a,
                  setSpellcheckEnabled: o,
                }),
            ],
          }),
        }),
      ],
    }),
  });
}
var En = `-XvFTdkdiiE-`,
  Dn = `aJA9DmU-q6Q-`,
  On = `OEdv4TCAhEw-`,
  kn = `Zb5eJWEsiSs-`,
  An = `kkukKS4eyUo-`,
  jn = `bWixMx68CWM-`,
  Q = `_5QrKjkgDQ0Y-`;
function Mn(e) {
  let { deleteNote: t, hidden: n, pmState: r } = e,
    [i, a] = z.useState(null),
    o = z.useRef(void 0),
    s = fn(),
    c = pn(),
    l = O(),
    u = {
      onSecondaryButton: () => t(),
      onSecondaryActionDescription: D(`#UserGameNotes_DeleteNote`),
      onDragOver: (e) => e.stopPropagation(),
    };
  return (
    z.useEffect(() => {
      i &&
        !n &&
        (Se.IN_CLIENT || !window.matchMedia(`(max-width: 500px)`).matches) &&
        i.focus();
    }, [i, n]),
    (0, G.jsxs)(G.Fragment, {
      children: [
        !l &&
          (0, G.jsx)(Tn, {
            schema: Z.pm_schema,
            view: i,
            refUpdateToolbar: o,
            className: `_3NCAPa1mmWE-`,
            bSpellcheckEnabled: s,
            setSpellcheckEnabled: c,
          }),
        (0, G.jsx)(Le, {
          pmState: r,
          className: An,
          refOnUpdate: o,
          refView: a,
          bSpellcheckEnabled: s,
          panelProps: u,
          children: (0, G.jsx)(Nn, { schema: Z.pm_schema }),
        }),
      ],
    })
  );
}
var Nn = z.memo(function (e) {
  let { schema: t } = e,
    n = dn(),
    r = z.useMemo(
      () => [
        {
          type: t.nodes.cloudimage,
          component: Pn,
          readProps: (e) => ({ src: e.attrs.src }),
        },
      ],
      [t.nodes.cloudimage],
    );
  return (0, G.jsxs)(G.Fragment, {
    children: [
      (0, G.jsx)(We, { nodeType: t.nodes.image }),
      (0, G.jsx)(Ge, { linkMarkType: t.marks.link, schema: t, onClickURL: n }),
      (0, G.jsx)(Ie, { specs: r }),
    ],
  });
});
function Pn(e) {
  let { src: t, selected: n } = e,
    [r, i] = z.useState(),
    a = J();
  return (
    z.useEffect(() => {
      let e = !1;
      return (
        a.ResolveImageURL(t).then((t) => {
          e ? URL.revokeObjectURL(t) : i(t);
        }),
        () => {
          ((e = !0), i(void 0));
        }
      );
    }, [a, t]),
    r
      ? (0, G.jsx)(`img`, {
          className: (0, wn.default)(ee, n && `ProseMirror-selectednode`),
          src: r,
        })
      : null
  );
}
var Fn = 10;
function In(e) {
  let { note: t, hidden: n = !1 } = e,
    [r, i] = z.useState(void 0),
    a = z.useRef(!1),
    o = O(),
    { mutate: s } = _n(t, i),
    [c, l] = z.useState();
  z.useEffect(() => {
    if (!a.current) {
      let e = new Ee(Z, t.content, (e, t) => s({ title: Hn(t), bbcode: e }));
      (Un(e, Z.pm_schema), l(e));
    }
  }, [s, t.content]);
  let { bDirty: u } = De(c, { msAutosaveTimeout: Fn * 1e3 });
  (z.useEffect(() => {
    u &&
      !a.current &&
      ((a.current = !0), Ke.ReportTrackedAction(`/GameNotes/NoteModified`));
  }, [u]),
    z.useEffect(() => {
      n && c && c.CommitChanges();
    }, [n, c]));
  let d = de().ownerWindow;
  (we(
    d.document,
    z.useCallback(
      (e) => {
        e == `hidden` && c && c.CommitChanges();
      },
      [c],
    ),
  ),
    Ce(
      window,
      `beforeunload`,
      z.useCallback(
        (e) => {
          !F.IN_STEAMUI &&
            c.BHasUncomittedChanges() &&
            (c.CommitChanges(), e.preventDefault());
        },
        [c],
      ),
    ));
  let f = Ln(t.appid, Z.pm_schema),
    p = yn(t, q());
  return (0, G.jsx)(Ae, {
    ProcessFileUpload: f,
    bAllowImageHotLinking: !0,
    children: (0, G.jsxs)(`div`, {
      className: kn,
      children: [
        (0, G.jsx)(Rn, { error: r, dismissError: () => i(void 0) }),
        (0, G.jsx)(Mn, { deleteNote: p.mutate, hidden: n, pmState: c }),
        !o && (0, G.jsx)(zn, { note: t, bDirty: u }),
      ],
    }),
  });
}
function Ln(e, t) {
  let n = J();
  return z.useCallback(
    async (r) => {
      let i = await n.UploadImage(`notes_${e}_images/`, r);
      return t.nodes.cloudimage.create({ src: i });
    },
    [n, e, t],
  );
}
function Rn(e) {
  let { error: t, dismissError: n } = e;
  return t
    ? (0, G.jsx)(x, {
        active: !0,
        children: (0, G.jsx)(ue, {
          bAlertDialog: !0,
          strTitle: D(`#Error_Generic`),
          strDescription: D(`#UserGameNotes_ErrorSavingNotes`, t),
          closeModal: n,
        }),
      })
    : null;
}
function zn(e) {
  let { note: t, bDirty: n } = e,
    [r, i, a] = he(!1),
    o = ln(),
    { mutate: s, isPending: c } = yn(t, q()),
    l = z.useCallback(() => {
      !n && t.not_persisted ? s() : i();
    }, [n, t, s, i]);
  return (0, G.jsxs)(`div`, {
    className: On,
    children: [
      r &&
        (0, G.jsx)(Vn, {
          note: t,
          closeModal: a,
          deleteNote: s,
          deletePending: c,
        }),
      (0, G.jsx)(ye, {
        toolTipContent: D(`#UserGameNotes_DeleteNote`),
        direction: `top`,
        children: (0, G.jsx)(S, { onClick: l, children: (0, G.jsx)(ae, {}) }),
      }),
      o && (0, G.jsx)(Bn, { bDirty: n }),
    ],
  });
}
function Bn(e) {
  let { bDirty: t } = e,
    n = q();
  return t
    ? (0, G.jsx)(me, {
        onClick: () => n(),
        className: Q,
        children: D(`#Button_SaveAndClose`),
      })
    : (0, G.jsx)(S, {
        onClick: () => n(),
        className: Q,
        children: D(`#Button_Close`),
      });
}
function Vn(e) {
  let { note: t, closeModal: n, deleteNote: r, deletePending: i } = e;
  return (0, G.jsx)(x, {
    active: !0,
    children: (0, G.jsx)(ue, {
      strTitle: D(`#UserGameNotes_DeleteNote`),
      strDescription: D(`#UserGameNotes_PromptDelete`),
      onOK: () => r(),
      bOKDisabled: i,
      strOKButtonText: D(`#Button_Delete`),
      closeModal: n,
    }),
  });
}
function Hn(e) {
  let t = ``;
  for (let n = 0; n < e.content.childCount; n++) {
    let r = e.content.child(n);
    if (r.isText) t += r.text;
    else if (((t = t.trim()), t.length > 4 || ((t = Hn(r)), t.length > 4)))
      return t;
  }
  return t.trim();
}
function Un(e, t) {
  e.UpdateState((e) => {
    let n = [];
    if (
      (e.doc.descendants((e, r) => {
        e.type === t.nodes.image &&
          e.attrs.src?.match(/^\/gamenotes\//) &&
          n.push({ node: e, pos: r });
      }),
      n.length)
    )
      return (
        n.reverse().forEach(({ node: n, pos: r }) => {
          let i = n.attrs.src.replace(/^\/gamenotes\//, ``),
            a = t.nodes.cloudimage.create({ src: i });
          e = e.replaceWith(r, r + n.nodeSize, a);
        }),
        e.setMeta(`addToHistory`, !1),
        e
      );
  });
}
var Wn = e(d()),
  Gn,
  Kn = 864e5;
function qn(e) {
  return `appinfo_${e}_${F.LANGUAGE}`;
}
function Jn(e) {
  return !!(e && Date.now() - e.timeCached < Kn);
}
function Yn(e, t) {
  return (
    (Gn ||= new Wn.default(
      async (n) => {
        let r = new Map();
        (await Promise.all(n.map((e) => t.GetObject(qn(e)))))
          .filter(Jn)
          .forEach(({ value: e }) => r.set(e.appid, e));
        let i = n.slice().filter((e) => !r.has(e));
        if (i.length) {
          let n = I.Init(le);
          (n.Body().set_language(ie(F.LANGUAGE)), n.Body().set_appids(i));
          let a = await oe.GetApps(e, n);
          if (a.GetEResult() != 1) throw a.GetErrorMessage();
          a.Body()
            .toObject()
            .apps.forEach((e) => {
              (t.StoreObject(qn(e.appid), { timeCached: Date.now(), value: e }),
                r.set(e.appid, e));
            });
        }
        return n.map((e) => r.get(e));
      },
      { cache: !1 },
    )),
    Gn
  );
}
function Xn(e) {
  let t = A(),
    n = _e();
  return c({
    queryKey: [`appinfo`, e],
    queryFn: async () => Yn(t, n).load(e),
    staleTime: Kn,
    enabled: !!e,
  }).data;
}
function Zn(e) {
  let { bStandalonePage: n } = e,
    r = t(),
    i = xn(
      `appid` in r.params && Number(r.params.appid),
      `shortcut_name` in r.params && r.params.shortcut_name,
    ),
    a = $(),
    o = vn(i),
    s = z.useRef(void 0),
    { data: c } = gn(i),
    l,
    u = !1;
  if (c) {
    let e = r.params.noteid || s.current;
    (e && ((l = c.find((t) => t.id === e)), !l && r.params.noteid && (u = !0)),
      (l ||= c[0]));
  }
  (l && (s.current = l.id),
    z.useEffect(() => {
      c && c.length == 0 && a(i, o(), !0);
    }, [a, i, c, o]),
    z.useEffect(() => {
      u && a(i, void 0, !0);
    }, [a, i, u]));
  let d = (0, G.jsx)(ye, {
    toolTipContent: D(`#UserGameNotes_NewNote`),
    direction: `top`,
    children: (0, G.jsx)(S, {
      className: jn,
      onClick: () => {
        let e = o();
        a(i, e);
      },
      children: (0, G.jsx)(ve, {}),
    }),
  });
  return c
    ? (0, G.jsx)(Qn, {
        noteParent: i,
        notes: c,
        activeNoteID: l?.id,
        actions: d,
        bStandalonePage: n,
      })
    : null;
}
function Qn(e) {
  let {
      noteParent: n,
      notes: r,
      activeNoteID: i,
      actions: a,
      bStandalonePage: o,
    } = e,
    [s, c] = se(`NotesListCollapsed`, !1),
    l = un(),
    u = O(),
    d = t(),
    f = ge(d.params.noteid || l ? `ActivePage` : `PageList`),
    p = r.map((e) => ({
      title: e.title?.length ? e.title : D(`#UserGameNotes_Untitled`),
      identifier: e.id,
      content: (0, G.jsx)(er, { noteParent: n, note: e }),
      pageClassName: Dn,
      hideTitle: !0,
    })),
    m = $(),
    h = z.useCallback((e) => m(n, e), [m, n]),
    g = F.IN_STEAMUI
      ? D(`#UserGameNotes_NotesList`)
      : (0, G.jsx)($n, { noteParent: n });
  return u && o
    ? (0, G.jsx)(fe, {
        title: g,
        pages: p,
        className: M(En, l && `RhdVkvwKgIg-`, f),
        page: i,
        onPageRequested: h,
        bottomControls: a,
        hideList: s,
        toggleHideList: l || u ? void 0 : () => c(!s),
      })
    : (0, G.jsx)(pe, {
        title: g,
        pages: p,
        className: M(En, l && `RhdVkvwKgIg-`, f),
        page: i,
        onPageRequested: h,
        bottomControls: a,
        hideList: s,
        toggleHideList: l || u ? void 0 : () => c(!s),
      });
}
function $n(e) {
  let { noteParent: t } = e,
    n = Xn(`appid` in t ? t.appid : void 0),
    r;
  return (
    (r = `appid` in t ? n?.name : t.shortcut),
    (0, G.jsx)(G.Fragment, { children: D(`#UserGameNotes_NotesForGame`, r) })
  );
}
function er(e) {
  let { noteParent: t, note: n } = e,
    r = ne(),
    i = $(),
    a = z.useCallback(() => i(t), [i, t]),
    o = un();
  return (0, G.jsxs)(G.Fragment, {
    children: [
      !o && (0, G.jsx)(ce, { onActivate: a }),
      (0, G.jsx)(In, { note: n, hidden: !r }),
    ],
  });
}
function $(e = !1) {
  let t = O(),
    n = a(),
    r = e || t;
  return z.useCallback(
    (e, t, i = r) => {
      let a;
      ((a =
        `appid` in e ? B.AppNotes(e.appid, t) : B.ShortcutNotes(e.shortcut, t)),
        i ? n.replace(a, n.location.state) : n.push(a, n.location.state));
    },
    [n, r],
  );
}
function tr() {
  let { data: e, isLoading: t } = hn(),
    n = z.useMemo(
      () => e?.slice().sort((e, t) => t.last_modified - e.last_modified),
      [e],
    );
  return t
    ? (0, G.jsx)(g, { msDelayAppear: 300 })
    : (0, G.jsxs)(`div`, {
        children: [
          (0, G.jsx)(`h1`, { children: D(`#UserGameNotes_NotesList`) }),
          (0, G.jsx)(`ul`, {
            children: n.map((e) =>
              (0, G.jsx)(nr, { game: e }, e.appid || e.shortcut_name),
            ),
          }),
        ],
      });
}
function nr(e) {
  let { game: t } = e;
  return (0, G.jsx)(`li`, {
    children: (0, G.jsx)(p, {
      to: qe(t.appid ? { appid: t.appid } : { shortcut: t.shortcut_name }),
      children: t.appid ? (0, G.jsx)(rr, { appid: t.appid }) : t.shortcut_name,
    }),
  });
}
function rr(e) {
  let { appid: t } = e;
  return Xn(t)?.name;
}
function ir(e, t, n = {}) {
  let { bIsPublic: r = !0 } = n,
    a = { unAppID: e, strMachineName: t, bIsPublic: r },
    o = A();
  return i({
    mutationFn: async ({ files: e }) =>
      await ar(
        o,
        a,
        e.map((e) => e.filename),
        async (t) =>
          !(await Promise.all(e.map((e) => cr(o, a, t, e)))).some((e) => !e),
      ),
  });
}
async function ar(e, t, n, r) {
  let i = await or(e, t, n);
  if (!i) return !1;
  let a = !1;
  try {
    a = await r(i);
  } finally {
    sr(e, t, i, a);
  }
  return !0;
}
async function or(e, t, n) {
  let r = I.Init(Et);
  (r.Body().set_appid(t.unAppID),
    r.Body().set_machine_name(t.strMachineName),
    r.Body().set_files_to_upload(n.slice()));
  let i = await W.BeginAppUploadBatch(e, r);
  if (!i.BSuccess())
    throw `Error in BeginAppUploadBatch: ${i.GetErrorMessage()}`;
  return i.Body().batch_id();
}
function sr(e, t, n, r) {
  let i = I.Init(kt);
  (i.Body().set_appid(t.unAppID),
    i.Body().set_batch_id(n),
    i.Body().set_batch_eresult(r ? 1 : 2),
    W.CompleteAppUploadBatch(e, i));
}
async function cr(e, t, n, r) {
  let i, a;
  ((i =
    r.content instanceof File
      ? await r.content.arrayBuffer()
      : new TextEncoder().encode(r.content).buffer),
    (a = await Te(i, `SHA-1`)));
  let o = await lr(e, t, n, r.filename, i.byteLength, a),
    s = `https://${o.url_host}${o.url_path}`,
    c = !1;
  try {
    let e = o.request_headers.map(({ name: e, value: t }) => [e, t]);
    c = (
      await fetch(s, {
        method: `PUT`,
        headers: e,
        mode: `cors`,
        body: r.content,
      })
    ).ok;
  } catch {}
  return await ur(e, t, r.filename, a, c);
}
async function lr(e, t, n, r, i, a) {
  let o = I.Init(U);
  (o.Body().set_appid(t.unAppID),
    o.Body().add_platforms_to_sync(`All`),
    o.Body().set_upload_batch_id(n),
    o.Body().set_is_public(t.bIsPublic),
    o.Body().set_filename(r),
    o.Body().set_file_size(i),
    o.Body().set_file_sha(a));
  let s = await W.BeginHTTPUpload(e, o);
  if (!s.BSuccess()) throw `Error in BeginHTTPUpload: ${s.GetErrorMessage()}`;
  return s.Body().toObject();
}
async function ur(e, t, n, r, i) {
  let a = I.Init(Ze);
  (a.Body().set_appid(t.unAppID),
    a.Body().set_transfer_succeeded(i),
    a.Body().set_filename(n),
    a.Body().set_file_sha(r));
  let o = await W.CommitHTTPUpload(e, a);
  if (!o.BSuccess()) throw `Error in CommitHTTPUpload: ${o.GetErrorMessage()}`;
  return o.Body().file_committed();
}
function dr(e) {
  let t = fr();
  return (0, G.jsx)(cn, {
    mode: `page`,
    store: t,
    children: (0, G.jsxs)(r, {
      children: [
        (0, G.jsx)(s, { path: B.List(), children: (0, G.jsx)(tr, {}) }),
        (0, G.jsx)(s, {
          path: B.AppNotes(`:appid`, `:noteid?`),
          children: (0, G.jsx)(Zn, {}),
        }),
        (0, G.jsx)(s, { children: (0, G.jsx)(f, { to: `${B.List()}` }) }),
      ],
    }),
  });
}
function fr() {
  let e = re(),
    { mutateAsync: t } = ir(k, `Steam Community Web Interface`, {
      bIsPublic: !0,
    }),
    n = z.useCallback(
      (e, n) => t({ files: [{ filename: e, content: n }] }),
      [t],
    ),
    r = z.useRef({ steamInterface: e, uploadFile: n });
  r.current.uploadFile = n;
  let [i] = z.useState(() => new nn(r.current));
  return i;
}
export { dr as default };
