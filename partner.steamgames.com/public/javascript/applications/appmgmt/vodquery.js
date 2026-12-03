/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import {
  Gt as e,
  Jt as t,
  Kt as n,
  Qt as r,
  W as i,
  Wt as a,
  Xt as o,
  Yt as s,
  Zt as c,
  bt as l,
  cn as u,
  qt as d,
} from "./chunk~de7f2df91c.js";
import "./chunk~1fa4b8f2ff.js";
import { t as f } from "./chunk~ede3e357a2.js";
function p(e, t) {
  return !t || t.startsWith(`https://`) || t.startsWith(`http://`)
    ? t
    : `${i.CLAN_CDN_ASSET_URL}images/clan/${e}/${t}`;
}
var m = u(r(), 1),
  ee = class r extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.permission || a(r.M()),
        m.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            permission: { n: 1, br: d.readInt32, bw: c.writeInt32 },
            gameid: { n: 2, br: d.readUint64String, bw: c.writeUint64String },
            client_instance_id: {
              n: 3,
              br: d.readUint64String,
              bw: c.writeUint64String,
            },
            title: { n: 4, br: d.readString, bw: c.writeString },
            cellid: { n: 5, br: d.readUint32, bw: c.writeUint32 },
            rtmp_token: {
              n: 6,
              br: d.readUint64String,
              bw: c.writeUint64String,
            },
            thumbnail_upload: { n: 7, br: d.readBool, bw: c.writeBool },
            sysid: { n: 9, br: d.readUint32, bw: c.writeUint32 },
            allow_webrtc: { n: 10, br: d.readBool, bw: c.writeBool },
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
      return o(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new m.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_BeginBroadcastSession_Request`;
    }
  },
  te = class r extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.broadcast_id || a(r.M()),
        m.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            broadcast_id: {
              n: 1,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
            },
            thumbnail_upload_address: {
              n: 2,
              br: d.readString,
              bw: c.writeString,
            },
            thumbnail_upload_token: {
              n: 3,
              br: d.readString,
              bw: c.writeString,
            },
            thumbnail_interval_seconds: {
              n: 4,
              br: d.readUint32,
              bw: c.writeUint32,
            },
            heartbeat_interval_seconds: {
              n: 5,
              br: d.readUint32,
              bw: c.writeUint32,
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
      return o(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new m.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_BeginBroadcastSession_Response`;
    }
  },
  ne = class r extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.broadcast_id || a(r.M()),
        m.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            broadcast_id: {
              n: 1,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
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
      return o(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new m.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_EndBroadcastSession_Request`;
    }
  },
  re = class e extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), m.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new m.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new m.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new m.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_EndBroadcastSession_Response`;
    }
  },
  ie = class r extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.broadcast_id || a(r.M()),
        m.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            broadcast_id: {
              n: 1,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
            },
            cellid: { n: 2, br: d.readUint32, bw: c.writeUint32 },
            as_rtmp: { n: 3, br: d.readBool, bw: c.writeBool },
            delay_seconds: { n: 4, br: d.readUint32, bw: c.writeUint32 },
            rtmp_token: {
              n: 5,
              d: `0`,
              br: d.readUint64String,
              bw: c.writeUint64String,
            },
            upload_ip_address: { n: 6, br: d.readUint32, bw: c.writeUint32 },
            is_replay: { n: 7, br: d.readBool, bw: c.writeBool },
            sysid: { n: 8, br: d.readUint32, bw: c.writeUint32 },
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
      return o(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new m.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_StartBroadcastUpload_Request`;
    }
  },
  ae = class r extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.upload_token || a(r.M()),
        m.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            upload_token: { n: 1, br: d.readString, bw: c.writeString },
            upload_address: { n: 2, br: d.readString, bw: c.writeString },
            broadcast_upload_id: {
              n: 3,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
            },
            enable_replay: { n: 6, br: d.readBool, bw: c.writeBool },
            http_address: { n: 7, br: d.readString, bw: c.writeString },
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
      return o(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new m.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_StartBroadcastUpload_Response`;
    }
  },
  h = class r extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.broadcast_id || a(r.M()),
        m.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            broadcast_id: {
              n: 1,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
            },
            upload_token: { n: 2, br: d.readString, bw: c.writeString },
            upload_address: { n: 3, br: d.readString, bw: c.writeString },
            http_address: { n: 4, br: d.readString, bw: c.writeString },
            broadcast_upload_id: {
              n: 5,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
            },
            heartbeat_interval_seconds: {
              n: 6,
              br: d.readUint32,
              bw: c.writeUint32,
            },
            is_rtmp: { n: 7, br: d.readBool, bw: c.writeBool },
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
      return o(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new m.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_BroadcastUploadStarted_Notification`;
    }
  },
  oe = class r extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.steamid || a(r.M()),
        m.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            steamid: {
              n: 1,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
            },
            broadcast_id: {
              n: 2,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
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
      return o(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new m.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_GetBroadcastStatus_Request`;
    }
  },
  se = class r extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.gameid || a(r.M()),
        m.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            gameid: { n: 1, br: d.readUint64String, bw: c.writeUint64String },
            title: { n: 2, br: d.readString, bw: c.writeString },
            num_viewers: { n: 3, br: d.readUint32, bw: c.writeUint32 },
            permission: { n: 4, br: d.readInt32, bw: c.writeInt32 },
            is_rtmp: { n: 5, br: d.readBool, bw: c.writeBool },
            seconds_delay: { n: 6, br: d.readInt32, bw: c.writeInt32 },
            is_publisher: { n: 7, br: d.readBool, bw: c.writeBool },
            thumbnail_url: { n: 8, br: d.readString, bw: c.writeString },
            update_interval: { n: 9, br: d.readInt32, bw: c.writeInt32 },
            is_uploading: { n: 10, br: d.readBool, bw: c.writeBool },
            duration: { n: 11, br: d.readUint32, bw: c.writeUint32 },
            is_replay: { n: 12, br: d.readBool, bw: c.writeBool },
            is_capturing_vod: { n: 13, br: d.readBool, bw: c.writeBool },
            is_store_whitelisted: { n: 14, br: d.readBool, bw: c.writeBool },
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
      return o(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new m.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_GetBroadcastStatus_Response`;
    }
  },
  ce = class r extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.steamid || a(r.M()),
        m.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            steamid: {
              n: 1,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
            },
            broadcast_id: {
              n: 2,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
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
      return o(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new m.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_GetBroadcastThumbnail_Request`;
    }
  },
  le = class r extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.thumbnail_url || a(r.M()),
        m.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            thumbnail_url: { n: 1, br: d.readString, bw: c.writeString },
            update_interval: { n: 2, br: d.readInt32, bw: c.writeInt32 },
            num_viewers: { n: 3, br: d.readInt32, bw: c.writeInt32 },
            duration: { n: 4, br: d.readInt32, bw: c.writeInt32 },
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
      return o(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new m.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_GetBroadcastThumbnail_Response`;
    }
  },
  g = class r extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.steamid || a(r.M()),
        m.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            steamid: {
              n: 1,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
            },
            existing_broadcast_id: {
              n: 2,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
            },
            viewer_token: {
              n: 3,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
            },
            client_cell: { n: 5, br: d.readUint32, bw: c.writeUint32 },
            watch_location: { n: 6, br: d.readEnum, bw: c.writeEnum },
            is_webrtc: { n: 7, br: d.readBool, bw: c.writeBool },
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
      return o(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new m.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_WatchBroadcast_Request`;
    }
  },
  _ = class r extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.response || a(r.M()),
        m.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            response: { n: 1, br: d.readEnum, bw: c.writeEnum },
            mpd_url: { n: 2, br: d.readString, bw: c.writeString },
            broadcast_id: {
              n: 3,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
            },
            gameid: { n: 4, br: d.readUint64String, bw: c.writeUint64String },
            title: { n: 5, br: d.readString, bw: c.writeString },
            num_viewers: { n: 6, br: d.readUint32, bw: c.writeUint32 },
            permission: { n: 7, br: d.readInt32, bw: c.writeInt32 },
            is_rtmp: { n: 8, br: d.readBool, bw: c.writeBool },
            seconds_delay: { n: 9, br: d.readInt32, bw: c.writeInt32 },
            viewer_token: {
              n: 10,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
            },
            hls_m3u8_master_url: { n: 11, br: d.readString, bw: c.writeString },
            heartbeat_interval: { n: 12, br: d.readInt32, bw: c.writeInt32 },
            thumbnail_url: { n: 13, br: d.readString, bw: c.writeString },
            is_webrtc: { n: 14, br: d.readBool, bw: c.writeBool },
            webrtc_session_id: {
              n: 15,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
            },
            webrtc_offer_sdp: { n: 16, br: d.readString, bw: c.writeString },
            webrtc_turn_server: { n: 17, br: d.readString, bw: c.writeString },
            is_replay: { n: 18, br: d.readBool, bw: c.writeBool },
            duration: { n: 19, br: d.readInt32, bw: c.writeInt32 },
            cdn_auth_url_parameters: {
              n: 20,
              br: d.readString,
              bw: c.writeString,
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
      return o(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new m.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_WatchBroadcast_Response`;
    }
  },
  v = class r extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.steamid || a(r.M()),
        m.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            steamid: {
              n: 1,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
            },
            broadcast_id: {
              n: 2,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
            },
            viewer_token: {
              n: 3,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
            },
            representation: { n: 4, br: d.readUint32, bw: c.writeUint32 },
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
      return o(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new m.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_HeartbeatBroadcast_Notification`;
    }
  },
  y = class r extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.steamid || a(r.M()),
        m.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            steamid: {
              n: 1,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
            },
            broadcast_id: {
              n: 2,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
            },
            viewer_token: {
              n: 3,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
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
      return o(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new m.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_StopWatchingBroadcast_Notification`;
    }
  },
  ue = class r extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.steamid || a(r.M()),
        m.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            steamid: {
              n: 1,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
            },
            approval_response: { n: 2, br: d.readBool, bw: c.writeBool },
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
      return o(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new m.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_InviteToBroadcast_Request`;
    }
  },
  de = class r extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.success || a(r.M()),
        m.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: { success: { n: 1, br: d.readBool, bw: c.writeBool } },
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
      return o(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new m.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_InviteToBroadcast_Response`;
    }
  },
  fe = class r extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.permission || a(r.M()),
        m.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            permission: { n: 1, br: d.readInt32, bw: c.writeInt32 },
            gameid: { n: 2, br: d.readUint64String, bw: c.writeUint64String },
            title: { n: 3, br: d.readString, bw: c.writeString },
            game_data_config: { n: 4, br: d.readString, bw: c.writeString },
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
      return o(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new m.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_SendBroadcastStateToServer_Request`;
    }
  },
  pe = class e extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), m.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new m.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new m.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new m.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_SendBroadcastStateToServer_Response`;
    }
  },
  b = class r extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.steamid || a(r.M()),
        m.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            steamid: {
              n: 1,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
            },
            state: { n: 2, br: d.readEnum, bw: c.writeEnum },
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
      return o(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new m.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_BroadcastViewerState_Notification`;
    }
  },
  x = class r extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.broadcast_id || a(r.M()),
        m.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            broadcast_id: {
              n: 1,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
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
      return o(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new m.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_WaitingBroadcastViewer_Notification`;
    }
  },
  S = class r extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.broadcast_id || a(r.M()),
        m.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            broadcast_id: {
              n: 1,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
            },
            broadcast_relay_id: {
              n: 2,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
            },
            upload_result: { n: 3, br: d.readUint32, bw: c.writeUint32 },
            too_many_poor_uploads: { n: 4, br: d.readBool, bw: c.writeBool },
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
      return o(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new m.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_StopBroadcastUpload_Notification`;
    }
  },
  C = class r extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.broadcast_id || a(r.M()),
        m.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            broadcast_id: {
              n: 1,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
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
      return o(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new m.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_SessionClosed_Notification`;
    }
  },
  w = class r extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.broadcast_id || a(r.M()),
        m.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            broadcast_id: {
              n: 1,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
            },
            num_viewers: { n: 2, br: d.readInt32, bw: c.writeInt32 },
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
      return o(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new m.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_BroadcastStatus_Notification`;
    }
  },
  T = class r extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.broadcast_channel_id || a(r.M()),
        m.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            broadcast_channel_id: {
              n: 1,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
            },
            broadcast_channel_name: {
              n: 2,
              br: d.readString,
              bw: c.writeString,
            },
            broadcast_channel_avatar: {
              n: 3,
              br: d.readString,
              bw: c.writeString,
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
      return o(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new m.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_BroadcastChannelLive_Notification`;
    }
  },
  E = class r extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.thumbnail_upload_token || a(r.M()),
        m.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            thumbnail_upload_token: {
              n: 1,
              br: d.readString,
              bw: c.writeString,
            },
            thumbnail_broadcast_session_id: {
              n: 2,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
            },
            thumbnail_data: { n: 3, br: d.readBytes, bw: c.writeBytes },
            thumbnail_width: { n: 4, br: d.readUint32, bw: c.writeUint32 },
            thumbnail_height: { n: 5, br: d.readUint32, bw: c.writeUint32 },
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
      return o(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new m.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_SendThumbnailToRelay_Notification`;
    }
  },
  me = class r extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.broadcast_upload_id || a(r.M()),
        m.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            broadcast_upload_id: {
              n: 1,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
            },
            upload_result: { n: 2, br: d.readUint32, bw: c.writeUint32 },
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
      return o(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new m.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_NotifyBroadcastUploadStop_Notification`;
    }
  },
  D = class r extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.broadcaster_steamid || a(r.M()),
        m.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            broadcaster_steamid: {
              n: 1,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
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
      return o(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new m.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_ViewerBroadcastInvite_Notification`;
    }
  },
  O = class r extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.broadcast_id || a(r.M()),
        m.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            broadcast_id: {
              n: 1,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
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
      return o(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new m.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_NotifyBroadcastSessionHeartbeat_Notification`;
    }
  },
  k = class r extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.steamid || a(r.M()),
        m.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            steamid: {
              n: 1,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
            },
            broadcast_id: {
              n: 2,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
            },
            client_ip: { n: 3, br: d.readUint32, bw: c.writeUint32 },
            client_cell: { n: 4, br: d.readUint32, bw: c.writeUint32 },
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
      return o(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new m.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_GetBroadcastChatInfo_Request`;
    }
  },
  A = class r extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.chat_id || a(r.M()),
        m.Message.initialize(this, e, 0, -1, [4], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            chat_id: {
              n: 1,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
            },
            view_url_template: { n: 3, br: d.readString, bw: c.writeString },
            flair_group_ids: {
              n: 4,
              r: !0,
              q: !0,
              br: d.readUint32,
              pbr: d.readPackedUint32,
              bw: c.writeRepeatedUint32,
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
      return o(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new m.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_GetBroadcastChatInfo_Response`;
    }
  },
  j = class r extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.chat_id || a(r.M()),
        m.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            chat_id: {
              n: 1,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
            },
            message: { n: 2, br: d.readString, bw: c.writeString },
            instance_id: { n: 3, br: d.readUint32, bw: c.writeUint32 },
            language: { n: 4, d: 0, br: d.readUint32, bw: c.writeUint32 },
            country_code: { n: 5, br: d.readString, bw: c.writeString },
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
      return o(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new m.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_PostChatMessage_Request`;
    }
  },
  M = class r extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.persona_name || a(r.M()),
        m.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            persona_name: { n: 1, br: d.readString, bw: c.writeString },
            in_game: { n: 2, br: d.readBool, bw: c.writeBool },
            result: { n: 3, br: d.readInt32, bw: c.writeInt32 },
            cooldown_time_seconds: { n: 4, br: d.readInt32, bw: c.writeInt32 },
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
      return o(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new m.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_PostChatMessage_Response`;
    }
  },
  N = class r extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.chat_id || a(r.M()),
        m.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            chat_id: {
              n: 1,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
            },
            flair: { n: 2, br: d.readString, bw: c.writeString },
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
      return o(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new m.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_UpdateChatMessageFlair_Request`;
    }
  },
  P = class r extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.result || a(r.M()),
        m.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            result: { n: 1, br: d.readInt32, bw: c.writeInt32 },
            chat_id: {
              n: 2,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
            },
            flair: { n: 3, br: d.readString, bw: c.writeString },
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
      return o(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new m.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_UpdateChatMessageFlair_Response`;
    }
  },
  F = class r extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.chat_id || a(r.M()),
        m.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            chat_id: {
              n: 1,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
            },
            user_steamid: {
              n: 2,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
            },
            muted: { n: 3, br: d.readBool, bw: c.writeBool },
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
      return o(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new m.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_MuteBroadcastChatUser_Request`;
    }
  },
  I = class e extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), m.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new m.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new m.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new m.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_MuteBroadcastChatUser_Response`;
    }
  },
  L = class r extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.chat_id || a(r.M()),
        m.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            chat_id: {
              n: 1,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
            },
            user_steamid: {
              n: 2,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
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
      return o(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new m.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_RemoveUserChatText_Request`;
    }
  },
  R = class e extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), m.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new m.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new m.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new m.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_RemoveUserChatText_Response`;
    }
  },
  z = class r extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.chat_id || a(r.M()),
        m.Message.initialize(this, e, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            chat_id: {
              n: 1,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
            },
            user_steamid: {
              n: 2,
              r: !0,
              q: !0,
              br: d.readFixed64String,
              pbr: d.readPackedFixed64String,
              bw: c.writeRepeatedFixed64String,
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
      return o(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new m.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_GetBroadcastChatUserNames_Request`;
    }
  },
  he = class r extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.persona_names || a(r.M()),
        m.Message.initialize(this, e, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: { persona_names: { n: 1, c: B, r: !0, q: !0 } },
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
      return o(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new m.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_GetBroadcastChatUserNames_Response`;
    }
  },
  B = class r extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.steam_id || a(r.M()),
        m.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            steam_id: {
              n: 1,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
            },
            persona: { n: 2, br: d.readString, bw: c.writeString },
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
      return o(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new m.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_GetBroadcastChatUserNames_Response_PersonaName`;
    }
  },
  ge = class r extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.steamid || a(r.M()),
        m.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            steamid: {
              n: 1,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
            },
            broadcast_session_id: {
              n: 2,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
            },
            first_segment: { n: 3, br: d.readInt32, bw: c.writeInt32 },
            num_segments: { n: 4, br: d.readInt32, bw: c.writeInt32 },
            clip_description: { n: 5, br: d.readString, bw: c.writeString },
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
      return o(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new m.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_StartBuildClip_Request`;
    }
  },
  _e = class r extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.broadcast_clip_id || a(r.M()),
        m.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            broadcast_clip_id: {
              n: 1,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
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
      return o(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new m.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_StartBuildClip_Response`;
    }
  },
  V = class r extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.broadcast_clip_id || a(r.M()),
        m.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            broadcast_clip_id: {
              n: 1,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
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
      return o(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new m.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_GetBuildClipStatus_Request`;
    }
  },
  ve = class e extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), m.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new m.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new m.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new m.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_GetBuildClipStatus_Response`;
    }
  },
  ye = class r extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.broadcast_clip_id || a(r.M()),
        m.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            broadcast_clip_id: {
              n: 1,
              br: d.readUint64String,
              bw: c.writeUint64String,
            },
            start_time: { n: 2, br: d.readUint32, bw: c.writeUint32 },
            end_time: { n: 3, br: d.readUint32, bw: c.writeUint32 },
            video_description: { n: 4, br: d.readString, bw: c.writeString },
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
      return o(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new m.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_SetClipDetails_Request`;
    }
  },
  be = class e extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), m.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new m.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new m.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new m.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_SetClipDetails_Response`;
    }
  },
  xe = class r extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.broadcast_clip_id || a(r.M()),
        m.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            broadcast_clip_id: {
              n: 1,
              br: d.readUint64String,
              bw: c.writeUint64String,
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
      return o(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new m.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_GetClipDetails_Request`;
    }
  },
  Se = class r extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.broadcast_clip_id || a(r.M()),
        m.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            broadcast_clip_id: {
              n: 1,
              br: d.readUint64String,
              bw: c.writeUint64String,
            },
            video_id: { n: 2, br: d.readUint64String, bw: c.writeUint64String },
            channel_id: {
              n: 3,
              br: d.readUint64String,
              bw: c.writeUint64String,
            },
            app_id: { n: 4, br: d.readUint32, bw: c.writeUint32 },
            accountid_broadcaster: {
              n: 5,
              br: d.readUint32,
              bw: c.writeUint32,
            },
            accountid_clipmaker: { n: 6, br: d.readUint32, bw: c.writeUint32 },
            video_description: { n: 7, br: d.readString, bw: c.writeString },
            start_time: { n: 8, br: d.readUint32, bw: c.writeUint32 },
            length_milliseconds: { n: 9, br: d.readUint32, bw: c.writeUint32 },
            thumbnail_path: { n: 10, br: d.readString, bw: c.writeString },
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
      return o(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new m.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_GetClipDetails_Response`;
    }
  },
  Ce = class r extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.broadcast_permission || a(r.M()),
        m.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            broadcast_permission: { n: 1, br: d.readInt32, bw: c.writeInt32 },
            update_token: { n: 2, br: d.readBool, bw: c.writeBool },
            broadcast_delay: { n: 3, br: d.readInt32, bw: c.writeInt32 },
            app_id: { n: 4, br: d.readUint32, bw: c.writeUint32 },
            required_app_id: { n: 5, br: d.readUint32, bw: c.writeUint32 },
            broadcast_chat_permission: {
              n: 6,
              d: 0,
              br: d.readEnum,
              bw: c.writeEnum,
            },
            broadcast_buffer: { n: 7, br: d.readInt32, bw: c.writeInt32 },
            steamid: {
              n: 8,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
            },
            chat_rate_limit: { n: 9, br: d.readUint32, bw: c.writeUint32 },
            enable_replay: { n: 10, br: d.readBool, bw: c.writeBool },
            is_partner_chat_only: { n: 11, br: d.readBool, bw: c.writeBool },
            wordban_list: { n: 12, br: d.readString, bw: c.writeString },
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
      return o(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new m.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_SetRTMPInfo_Request`;
    }
  },
  we = class e extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), m.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new m.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new m.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new m.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_SetRTMPInfo_Response`;
    }
  },
  Te = class r extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.ip || a(r.M()),
        m.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            ip: { n: 1, br: d.readUint32, bw: c.writeUint32 },
            steamid: {
              n: 2,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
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
      return o(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new m.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_GetRTMPInfo_Request`;
    }
  },
  Ee = class r extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.broadcast_permission || a(r.M()),
        m.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            broadcast_permission: { n: 1, br: d.readInt32, bw: c.writeInt32 },
            rtmp_host: { n: 2, br: d.readString, bw: c.writeString },
            rtmp_token: { n: 3, br: d.readString, bw: c.writeString },
            broadcast_delay: { n: 4, br: d.readInt32, bw: c.writeInt32 },
            app_id: { n: 5, br: d.readUint32, bw: c.writeUint32 },
            required_app_id: { n: 6, br: d.readUint32, bw: c.writeUint32 },
            broadcast_chat_permission: {
              n: 7,
              br: d.readEnum,
              bw: c.writeEnum,
            },
            broadcast_buffer: { n: 8, br: d.readInt32, bw: c.writeInt32 },
            steamid: {
              n: 9,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
            },
            chat_rate_limit: { n: 10, br: d.readUint32, bw: c.writeUint32 },
            enable_replay: { n: 11, br: d.readBool, bw: c.writeBool },
            is_partner_chat_only: { n: 12, br: d.readBool, bw: c.writeBool },
            wordban_list: { n: 13, br: d.readString, bw: c.writeString },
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
      return o(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new m.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_GetRTMPInfo_Response`;
    }
  },
  De = class r extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.row_limit || a(r.M()),
        m.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            row_limit: { n: 1, d: 100, br: d.readUint32, bw: c.writeUint32 },
            start_time: { n: 2, d: 0, br: d.readUint32, bw: c.writeUint32 },
            upload_id: {
              n: 3,
              br: d.readUint64String,
              bw: c.writeUint64String,
            },
            steamid: {
              n: 4,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
            },
            session_id: {
              n: 5,
              br: d.readUint64String,
              bw: c.writeUint64String,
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
      return o(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new m.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_GetBroadcastUploadStats_Request`;
    }
  },
  Oe = class r extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.upload_stats || a(r.M()),
        m.Message.initialize(this, e, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: { upload_stats: { n: 1, c: H, r: !0, q: !0 } },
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
      return o(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new m.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_GetBroadcastUploadStats_Response`;
    }
  },
  H = class r extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.upload_result || a(r.M()),
        m.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            upload_result: { n: 1, br: d.readUint32, bw: c.writeUint32 },
            time_stopped: { n: 2, br: d.readUint32, bw: c.writeUint32 },
            seconds_uploaded: { n: 3, br: d.readUint32, bw: c.writeUint32 },
            max_viewers: { n: 4, br: d.readUint32, bw: c.writeUint32 },
            resolution_x: { n: 5, br: d.readUint32, bw: c.writeUint32 },
            resolution_y: { n: 6, br: d.readUint32, bw: c.writeUint32 },
            avg_bandwidth: { n: 7, br: d.readUint32, bw: c.writeUint32 },
            total_bytes: {
              n: 8,
              br: d.readUint64String,
              bw: c.writeUint64String,
            },
            app_id: { n: 9, br: d.readUint32, bw: c.writeUint32 },
            total_unique_viewers: {
              n: 10,
              br: d.readUint32,
              bw: c.writeUint32,
            },
            total_seconds_watched: {
              n: 11,
              br: d.readUint64String,
              bw: c.writeUint64String,
            },
            time_started: { n: 12, br: d.readUint32, bw: c.writeUint32 },
            upload_id: {
              n: 13,
              br: d.readUint64String,
              bw: c.writeUint64String,
            },
            local_address: { n: 14, br: d.readString, bw: c.writeString },
            remote_address: { n: 15, br: d.readString, bw: c.writeString },
            frames_per_second: { n: 16, br: d.readUint32, bw: c.writeUint32 },
            num_representations: { n: 17, br: d.readUint32, bw: c.writeUint32 },
            app_name: { n: 18, br: d.readString, bw: c.writeString },
            is_replay: { n: 19, br: d.readBool, bw: c.writeBool },
            session_id: {
              n: 20,
              br: d.readUint64String,
              bw: c.writeUint64String,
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
      return o(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new m.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_GetBroadcastUploadStats_Response_UploadStats`;
    }
  },
  ke = class r extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.upload_id || a(r.M()),
        m.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            upload_id: {
              n: 1,
              br: d.readUint64String,
              bw: c.writeUint64String,
            },
            steamid: {
              n: 2,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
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
      return o(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new m.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_GetBroadcastViewerStats_Request`;
    }
  },
  Ae = class r extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.viewer_stats || a(r.M()),
        m.Message.initialize(this, e, 0, -1, [1, 2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            viewer_stats: { n: 1, c: U, r: !0, q: !0 },
            country_stats: { n: 2, c: W, r: !0, q: !0 },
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
      return o(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new m.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_GetBroadcastViewerStats_Response`;
    }
  },
  U = class r extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.time || a(r.M()),
        m.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            time: { n: 1, br: d.readUint32, bw: c.writeUint32 },
            num_viewers: { n: 2, br: d.readUint32, bw: c.writeUint32 },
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
      return o(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new m.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_GetBroadcastViewerStats_Response_ViewerStats`;
    }
  },
  W = class r extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.country_code || a(r.M()),
        m.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            country_code: { n: 1, br: d.readString, bw: c.writeString },
            num_viewers: { n: 2, br: d.readUint32, bw: c.writeUint32 },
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
      return o(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new m.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_GetBroadcastViewerStats_Response_CountryStats`;
    }
  },
  je = class r extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.webrtc_session_id || a(r.M()),
        m.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            webrtc_session_id: {
              n: 1,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
            },
            started: { n: 2, br: d.readBool, bw: c.writeBool },
            offer: { n: 3, br: d.readString, bw: c.writeString },
            resolution_x: { n: 4, br: d.readUint32, bw: c.writeUint32 },
            resolution_y: { n: 5, br: d.readUint32, bw: c.writeUint32 },
            fps: { n: 6, br: d.readUint32, bw: c.writeUint32 },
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
      return o(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new m.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_WebRTCStartResult_Request`;
    }
  },
  Me = class e extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), m.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new m.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new m.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new m.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_WebRTCStartResult_Response`;
    }
  },
  Ne = class r extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.webrtc_session_id || a(r.M()),
        m.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            webrtc_session_id: {
              n: 1,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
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
      return o(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new m.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_WebRTCStopped_Request`;
    }
  },
  Pe = class e extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), m.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new m.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new m.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new m.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_WebRTCStopped_Response`;
    }
  },
  Fe = class r extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.broadcaster_steamid || a(r.M()),
        m.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            broadcaster_steamid: {
              n: 1,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
            },
            webrtc_session_id: {
              n: 2,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
            },
            answer: { n: 3, br: d.readString, bw: c.writeString },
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
      return o(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new m.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_WebRTCSetAnswer_Request`;
    }
  },
  Ie = class e extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), m.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new m.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new m.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new m.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_WebRTCSetAnswer_Response`;
    }
  },
  G = class r extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.sdp_mid || a(r.M()),
        m.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            sdp_mid: { n: 1, br: d.readString, bw: c.writeString },
            sdp_mline_index: { n: 2, br: d.readInt32, bw: c.writeInt32 },
            candidate: { n: 3, br: d.readString, bw: c.writeString },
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
      return o(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new m.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_WebRTC_Candidate`;
    }
  },
  Le = class r extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.webrtc_session_id || a(r.M()),
        m.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            webrtc_session_id: {
              n: 1,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
            },
            candidate: { n: 2, c: G },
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
      return o(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new m.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_WebRTCAddHostCandidate_Request`;
    }
  },
  Re = class e extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), m.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new m.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new m.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new m.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_WebRTCAddHostCandidate_Response`;
    }
  },
  ze = class r extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.broadcaster_steamid || a(r.M()),
        m.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            broadcaster_steamid: {
              n: 1,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
            },
            webrtc_session_id: {
              n: 2,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
            },
            candidate: { n: 3, c: G },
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
      return o(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new m.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_WebRTCAddViewerCandidate_Request`;
    }
  },
  Be = class e extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), m.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new m.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new m.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new m.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_WebRTCAddViewerCandidate_Response`;
    }
  },
  Ve = class r extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.broadcaster_steamid || a(r.M()),
        m.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            broadcaster_steamid: {
              n: 1,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
            },
            webrtc_session_id: {
              n: 2,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
            },
            candidate_generation: { n: 3, br: d.readUint32, bw: c.writeUint32 },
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
      return o(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new m.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_WebRTCGetHostCandidates_Request`;
    }
  },
  He = class r extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.candidate_generation || a(r.M()),
        m.Message.initialize(this, e, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            candidate_generation: { n: 1, br: d.readUint32, bw: c.writeUint32 },
            candidates: { n: 2, c: G, r: !0, q: !0 },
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
      return o(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new m.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_WebRTCGetHostCandidates_Response`;
    }
  },
  K = class r extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.broadcast_session_id || a(r.M()),
        m.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            broadcast_session_id: {
              n: 1,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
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
      return o(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new m.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_WebRTCNeedTURNServer_Notification`;
    }
  },
  Ue = class r extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.cellid || a(r.M()),
        m.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: { cellid: { n: 1, br: d.readUint32, bw: c.writeUint32 } },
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
      return o(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new m.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_WebRTCLookupTURNServer_Request`;
    }
  },
  We = class r extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.turn_server || a(r.M()),
        m.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            turn_server: { n: 1, br: d.readString, bw: c.writeString },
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
      return o(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new m.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_WebRTCLookupTURNServer_Response`;
    }
  },
  Ge = class r extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.broadcast_session_id || a(r.M()),
        m.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            broadcast_session_id: {
              n: 1,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
            },
            turn_server: { n: 2, br: d.readString, bw: c.writeString },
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
      return o(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new m.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_WebRTCHaveTURNServer_Notification`;
    }
  },
  q = class r extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.broadcast_session_id || a(r.M()),
        m.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            broadcast_session_id: {
              n: 1,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
            },
            webrtc_session_id: {
              n: 2,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
            },
            viewer_steamid: {
              n: 3,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
            },
            viewer_token: {
              n: 4,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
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
      return o(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new m.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_WebRTCStart_Notification`;
    }
  },
  J = class r extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.broadcast_session_id || a(r.M()),
        m.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            broadcast_session_id: {
              n: 1,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
            },
            webrtc_session_id: {
              n: 2,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
            },
            answer: { n: 3, br: d.readString, bw: c.writeString },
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
      return o(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new m.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_WebRTCSetAnswer_Notification`;
    }
  },
  Y = class r extends m.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.broadcast_session_id || a(r.M()),
        m.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            broadcast_session_id: {
              n: 1,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
            },
            webrtc_session_id: {
              n: 2,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
            },
            candidate: { n: 3, c: G },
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
      return o(r.M(), e, t);
    }
    static fromObject(e) {
      return n(r.M(), e);
    }
    static deserializeBinary(e) {
      let t = new m.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new m.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CBroadcast_WebRTCAddViewerCandidate_Notification`;
    }
  },
  X;
(function (e) {
  function t(e, t, n) {
    return e.SendMsg(`Broadcast.BeginBroadcastSession#1`, l(ee, t, n), te, {
      ePrivilege: 1,
    });
  }
  e.BeginBroadcastSession = t;
  function n(e, t, n) {
    return e.SendMsg(`Broadcast.EndBroadcastSession#1`, l(ne, t, n), re, {
      ePrivilege: 1,
    });
  }
  e.EndBroadcastSession = n;
  function r(e, t, n) {
    return e.SendMsg(`Broadcast.StartBroadcastUpload#1`, l(ie, t, n), ae, {
      ePrivilege: 1,
    });
  }
  e.StartBroadcastUpload = r;
  function i(e, t) {
    return e.SendNotification(
      `Broadcast.NotifyBroadcastUploadStop#1`,
      l(me, t),
      { ePrivilege: 1 },
    );
  }
  e.NotifyBroadcastUploadStop = i;
  function a(e, t, n) {
    return e.SendMsg(`Broadcast.WatchBroadcast#1`, l(g, t, n), _, {
      ePrivilege: 2,
    });
  }
  e.WatchBroadcast = a;
  function o(e, t) {
    return e.SendNotification(`Broadcast.HeartbeatBroadcast#1`, l(v, t), {
      ePrivilege: 2,
    });
  }
  e.HeartbeatBroadcast = o;
  function s(e, t) {
    return e.SendNotification(`Broadcast.StopWatchingBroadcast#1`, l(y, t), {
      ePrivilege: 2,
    });
  }
  e.StopWatchingBroadcast = s;
  function c(e, t, n) {
    return e.SendMsg(`Broadcast.GetBroadcastStatus#1`, l(oe, t, n), se, {
      ePrivilege: 2,
    });
  }
  e.GetBroadcastStatus = c;
  function u(e, t, n) {
    return e.SendMsg(`Broadcast.GetBroadcastThumbnail#1`, l(ce, t, n), le, {
      ePrivilege: 2,
    });
  }
  e.GetBroadcastThumbnail = u;
  function d(e, t, n) {
    return e.SendMsg(`Broadcast.InviteToBroadcast#1`, l(ue, t, n), de, {
      ePrivilege: 1,
    });
  }
  e.InviteToBroadcast = d;
  function f(e, t, n) {
    return e.SendMsg(
      `Broadcast.SendBroadcastStateToServer#1`,
      l(fe, t, n),
      pe,
      { ePrivilege: 1 },
    );
  }
  e.SendBroadcastStateToServer = f;
  function p(e, t) {
    return e.SendNotification(
      `Broadcast.NotifyBroadcastSessionHeartbeat#1`,
      l(O, t),
      { ePrivilege: 1 },
    );
  }
  e.NotifyBroadcastSessionHeartbeat = p;
  function m(e, t, n) {
    return e.SendMsg(`Broadcast.GetBroadcastChatInfo#1`, l(k, t, n), A, {
      ePrivilege: 2,
    });
  }
  e.GetBroadcastChatInfo = m;
  function h(e, t, n) {
    return e.SendMsg(`Broadcast.PostChatMessage#1`, l(j, t, n), M, {
      ePrivilege: 3,
      rgBrowserAPISites: [`all`],
    });
  }
  e.PostChatMessage = h;
  function b(e, t, n) {
    return e.SendMsg(`Broadcast.UpdateChatMessageFlair#1`, l(N, t, n), P, {
      ePrivilege: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  e.UpdateChatMessageFlair = b;
  function x(e, t, n) {
    return e.SendMsg(`Broadcast.MuteBroadcastChatUser#1`, l(F, t, n), I, {
      ePrivilege: 3,
      rgBrowserAPISites: [`all`],
    });
  }
  e.MuteBroadcastChatUser = x;
  function S(e, t, n) {
    return e.SendMsg(`Broadcast.RemoveUserChatText#1`, l(L, t, n), R, {
      ePrivilege: 3,
      rgBrowserAPISites: [`all`],
    });
  }
  e.RemoveUserChatText = S;
  function C(e, t, n) {
    return e.SendMsg(`Broadcast.GetBroadcastChatUserNames#1`, l(z, t, n), he, {
      ePrivilege: 1,
    });
  }
  e.GetBroadcastChatUserNames = C;
  function w(e, t, n) {
    return e.SendMsg(`Broadcast.StartBuildClip#1`, l(ge, t, n), _e, {
      ePrivilege: 1,
      eWebAPIKeyRequirement: 2,
    });
  }
  e.StartBuildClip = w;
  function T(e, t, n) {
    return e.SendMsg(`Broadcast.GetBuildClipStatus#1`, l(V, t, n), ve, {
      bConstMethod: !0,
      ePrivilege: 1,
      eWebAPIKeyRequirement: 2,
    });
  }
  e.GetBuildClipStatus = T;
  function E(e, t, n) {
    return e.SendMsg(`Broadcast.SetClipDetails#1`, l(ye, t, n), be, {
      ePrivilege: 1,
      eWebAPIKeyRequirement: 2,
    });
  }
  e.SetClipDetails = E;
  function D(e, t, n) {
    return e.SendMsg(`Broadcast.GetClipDetails#1`, l(xe, t, n), Se, {
      bConstMethod: !0,
      ePrivilege: 0,
      eWebAPIKeyRequirement: 2,
    });
  }
  e.GetClipDetails = D;
  function B(e, t, n) {
    return e.SendMsg(`Broadcast.SetRTMPInfo#1`, l(Ce, t, n), we, {
      ePrivilege: 1,
    });
  }
  e.SetRTMPInfo = B;
  function H(e, t, n) {
    return e.SendMsg(`Broadcast.GetRTMPInfo#1`, l(Te, t, n), Ee, {
      bConstMethod: !0,
      ePrivilege: 1,
    });
  }
  e.GetRTMPInfo = H;
  function U(e, t) {
    return e.SendNotification(
      `Broadcast.NotifyWebRTCHaveTURNServer#1`,
      l(Ge, t),
      { ePrivilege: 1 },
    );
  }
  e.NotifyWebRTCHaveTURNServer = U;
  function W(e, t, n) {
    return e.SendMsg(`Broadcast.WebRTCStartResult#1`, l(je, t, n), Me, {
      ePrivilege: 1,
    });
  }
  e.WebRTCStartResult = W;
  function G(e, t, n) {
    return e.SendMsg(`Broadcast.WebRTCStopped#1`, l(Ne, t, n), Pe, {
      ePrivilege: 1,
    });
  }
  e.WebRTCStopped = G;
  function K(e, t, n) {
    return e.SendMsg(`Broadcast.WebRTCSetAnswer#1`, l(Fe, t, n), Ie, {
      ePrivilege: 1,
    });
  }
  e.WebRTCSetAnswer = K;
  function q(e, t, n) {
    return e.SendMsg(`Broadcast.WebRTCLookupTURNServer#1`, l(Ue, t, n), We, {
      ePrivilege: 1,
    });
  }
  e.WebRTCLookupTURNServer = q;
  function J(e, t, n) {
    return e.SendMsg(`Broadcast.WebRTCAddHostCandidate#1`, l(Le, t, n), Re, {
      ePrivilege: 1,
    });
  }
  e.WebRTCAddHostCandidate = J;
  function Y(e, t, n) {
    return e.SendMsg(`Broadcast.WebRTCAddViewerCandidate#1`, l(ze, t, n), Be, {
      ePrivilege: 1,
    });
  }
  e.WebRTCAddViewerCandidate = Y;
  function X(e, t, n) {
    return e.SendMsg(`Broadcast.WebRTCGetHostCandidates#1`, l(Ve, t, n), He, {
      ePrivilege: 1,
    });
  }
  e.WebRTCGetHostCandidates = X;
  function Z(e, t, n) {
    return e.SendMsg(`Broadcast.GetBroadcastUploadStats#1`, l(De, t, n), Oe, {
      bConstMethod: !0,
      ePrivilege: 1,
      eWebAPIKeyRequirement: 2,
    });
  }
  e.GetBroadcastUploadStats = Z;
  function Q(e, t, n) {
    return e.SendMsg(`Broadcast.GetBroadcastViewerStats#1`, l(ke, t, n), Ae, {
      bConstMethod: !0,
      ePrivilege: 1,
      eWebAPIKeyRequirement: 2,
    });
  }
  e.GetBroadcastViewerStats = Q;
})((X ||= {}));
var Z;
(function (e) {
  ((e.NotifyBroadcastViewerStateHandler = {
    name: `BroadcastClient.NotifyBroadcastViewerState#1`,
    request: b,
  }),
    (e.NotifyWaitingBroadcastViewerHandler = {
      name: `BroadcastClient.NotifyWaitingBroadcastViewer#1`,
      request: x,
    }),
    (e.NotifyBroadcastUploadStartedHandler = {
      name: `BroadcastClient.NotifyBroadcastUploadStarted#1`,
      request: h,
    }),
    (e.NotifyStopBroadcastUploadHandler = {
      name: `BroadcastClient.NotifyStopBroadcastUpload#1`,
      request: S,
    }),
    (e.NotifySessionClosedHandler = {
      name: `BroadcastClient.NotifySessionClosed#1`,
      request: C,
    }),
    (e.NotifyViewerBroadcastInviteHandler = {
      name: `BroadcastClient.NotifyViewerBroadcastInvite#1`,
      request: D,
    }),
    (e.NotifyBroadcastStatusHandler = {
      name: `BroadcastClient.NotifyBroadcastStatus#1`,
      request: w,
    }),
    (e.NotifyBroadcastChannelLiveHandler = {
      name: `BroadcastClient.NotifyBroadcastChannelLive#1`,
      request: T,
    }),
    (e.SendThumbnailToRelayHandler = {
      name: `BroadcastClient.SendThumbnailToRelay#1`,
      request: E,
    }),
    (e.NotifyWebRTCNeedTURNServerHandler = {
      name: `BroadcastClient.NotifyWebRTCNeedTURNServer#1`,
      request: K,
    }),
    (e.NotifyWebRTCStartHandler = {
      name: `BroadcastClient.NotifyWebRTCStart#1`,
      request: q,
    }),
    (e.NotifyWebRTCSetAnswerHandler = {
      name: `BroadcastClient.NotifyWebRTCSetAnswer#1`,
      request: J,
    }),
    (e.NotifyWebRTCAddViewerCandidateHandler = {
      name: `BroadcastClient.NotifyWebRTCAddViewerCandidate#1`,
      request: Y,
    }));
})((Z ||= {}));
async function Q(e, t) {
  let n = i.STORE_BASE_URL + `video/details/` + e + `/0`,
    r = await fetch(n, { credentials: `include`, signal: t });
  if (!r.ok) throw Error(n + ` answered ` + r.status);
  let a = await r.json();
  if (a?.success != 1 && a?.success != `ready`)
    throw Error(`video/details on ` + e + ` answered ` + a?.success);
  return { appid: e, video_url: a.video_url, bookmark: a.bookmark };
}
function Ke(e) {
  return [`video`, `vod`, e];
}
function $(e) {
  return { queryKey: Ke(e), queryFn: ({ signal: t }) => Q(e, t), retry: !1 };
}
function qe(e) {
  let { data: t, isPending: n } = f($(e));
  return { vodInfo: t, bLoading: n };
}
export { j as a, p as c, F as i, qe as n, L as o, X as r, N as s, $ as t };
