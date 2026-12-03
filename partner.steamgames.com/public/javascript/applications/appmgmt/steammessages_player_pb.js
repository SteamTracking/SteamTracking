/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import {
  Gt as e,
  Jt as t,
  Kt as n,
  Qt as r,
  Ut as i,
  Wt as a,
  Xt as o,
  Yt as s,
  Zt as c,
  bt as l,
  cn as u,
  qt as d,
} from "./chunk~de7f2df91c.js";
var f = u(r(), 1),
  ee = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.steamid || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            steamid: { n: 1, br: d.readUint64String, bw: c.writeUint64String },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetRecentPlaytimeSessionsForChild_Request`;
    }
  },
  te = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.sessions || a(r.M()),
        f.Message.initialize(this, e, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: { sessions: { n: 1, c: p, r: !0, q: !0 } },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetRecentPlaytimeSessionsForChild_Response`;
    }
  },
  p = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.time_start || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            time_start: { n: 1, br: d.readUint32, bw: c.writeUint32 },
            time_end: { n: 2, br: d.readUint32, bw: c.writeUint32 },
            appid: { n: 3, br: d.readUint32, bw: c.writeUint32 },
            device_type: { n: 4, br: d.readUint32, bw: c.writeUint32 },
            disconnected: { n: 5, br: d.readBool, bw: c.writeBool },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetRecentPlaytimeSessionsForChild_Response_PlaytimeSession`;
    }
  },
  ne = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.min_last_played || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            min_last_played: { n: 1, br: d.readUint32, bw: c.writeUint32 },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetLastPlayedTimes_Request`;
    }
  },
  re = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.games || a(r.M()),
        f.Message.initialize(this, e, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: { games: { n: 1, c: m, r: !0, q: !0 } },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetLastPlayedTimes_Response`;
    }
  },
  m = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.appid || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            appid: { n: 1, br: d.readInt32, bw: c.writeInt32 },
            last_playtime: { n: 2, br: d.readUint32, bw: c.writeUint32 },
            playtime_2weeks: { n: 3, br: d.readInt32, bw: c.writeInt32 },
            playtime_forever: { n: 4, br: d.readInt32, bw: c.writeInt32 },
            first_playtime: { n: 5, br: d.readUint32, bw: c.writeUint32 },
            playtime_windows_forever: {
              n: 6,
              br: d.readInt32,
              bw: c.writeInt32,
            },
            playtime_mac_forever: { n: 7, br: d.readInt32, bw: c.writeInt32 },
            playtime_linux_forever: { n: 8, br: d.readInt32, bw: c.writeInt32 },
            playtime_deck_forever: { n: 16, br: d.readInt32, bw: c.writeInt32 },
            first_windows_playtime: {
              n: 9,
              br: d.readUint32,
              bw: c.writeUint32,
            },
            first_mac_playtime: { n: 10, br: d.readUint32, bw: c.writeUint32 },
            first_linux_playtime: {
              n: 11,
              br: d.readUint32,
              bw: c.writeUint32,
            },
            first_deck_playtime: { n: 17, br: d.readUint32, bw: c.writeUint32 },
            last_windows_playtime: {
              n: 12,
              br: d.readUint32,
              bw: c.writeUint32,
            },
            last_mac_playtime: { n: 13, br: d.readUint32, bw: c.writeUint32 },
            last_linux_playtime: { n: 14, br: d.readUint32, bw: c.writeUint32 },
            last_deck_playtime: { n: 18, br: d.readUint32, bw: c.writeUint32 },
            playtime_disconnected: {
              n: 15,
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetLastPlayedTimes_Response_Game`;
    }
  },
  ie = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.steamids || a(r.M()),
        f.Message.initialize(this, e, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            steamids: {
              n: 1,
              r: !0,
              q: !0,
              br: d.readUint64String,
              pbr: d.readPackedUint64String,
              bw: c.writeRepeatedUint64String,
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetPlayerLinkDetails_Request`;
    }
  },
  ae = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.accounts || a(r.M()),
        f.Message.initialize(this, e, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: { accounts: { n: 1, c: oe, r: !0, q: !0 } },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetPlayerLinkDetails_Response`;
    }
  },
  oe = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.public_data || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: { public_data: { n: 1, c: h }, private_data: { n: 2, c: g } },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetPlayerLinkDetails_Response_PlayerLinkDetails`;
    }
  },
  h = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.steamid || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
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
              q: !0,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
            },
            visibility_state: { n: 2, br: d.readInt32, bw: c.writeInt32 },
            privacy_state: { n: 3, br: d.readInt32, bw: c.writeInt32 },
            profile_state: { n: 4, br: d.readInt32, bw: c.writeInt32 },
            ban_expires_time: { n: 7, br: d.readUint32, bw: c.writeUint32 },
            account_flags: { n: 8, br: d.readUint32, bw: c.writeUint32 },
            sha_digest_avatar: { n: 9, br: d.readBytes, bw: c.writeBytes },
            persona_name: { n: 10, br: d.readString, bw: c.writeString },
            profile_url: { n: 11, br: d.readString, bw: c.writeString },
            content_country_restricted: {
              n: 12,
              br: d.readBool,
              bw: c.writeBool,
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetPlayerLinkDetails_Response_PlayerLinkDetails_AccountPublicData`;
    }
  },
  g = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.persona_state || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            persona_state: { n: 1, br: d.readInt32, bw: c.writeInt32 },
            persona_state_flags: { n: 2, br: d.readUint32, bw: c.writeUint32 },
            time_created: { n: 3, br: d.readUint32, bw: c.writeUint32 },
            game_id: {
              n: 4,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
            },
            game_server_steam_id: {
              n: 5,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
            },
            game_server_ip_address: {
              n: 6,
              br: d.readUint32,
              bw: c.writeUint32,
            },
            game_server_port: { n: 7, br: d.readUint32, bw: c.writeUint32 },
            game_extra_info: { n: 8, br: d.readString, bw: c.writeString },
            account_name: { n: 9, br: d.readString, bw: c.writeString },
            lobby_steam_id: {
              n: 10,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
            },
            rich_presence_kv: { n: 11, br: d.readString, bw: c.writeString },
            broadcast_session_id: {
              n: 12,
              br: d.readFixed64String,
              bw: c.writeFixed64String,
            },
            watching_broadcast_accountid: {
              n: 13,
              br: d.readUint32,
              bw: c.writeUint32,
            },
            watching_broadcast_appid: {
              n: 14,
              br: d.readUint32,
              bw: c.writeUint32,
            },
            watching_broadcast_viewers: {
              n: 15,
              br: d.readUint32,
              bw: c.writeUint32,
            },
            watching_broadcast_title: {
              n: 16,
              br: d.readString,
              bw: c.writeString,
            },
            last_logoff_time: { n: 17, br: d.readUint32, bw: c.writeUint32 },
            last_seen_online: { n: 18, br: d.readUint32, bw: c.writeUint32 },
            game_os_type: { n: 19, br: d.readInt32, bw: c.writeInt32 },
            game_device_type: { n: 20, br: d.readInt32, bw: c.writeInt32 },
            game_device_name: { n: 21, br: d.readString, bw: c.writeString },
            game_is_private: { n: 22, br: d.readBool, bw: c.writeBool },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetPlayerLinkDetails_Response_PlayerLinkDetails_AccountPrivateData`;
    }
  },
  se = class e extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), f.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new f.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new f.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new f.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetMutualFriendsForIncomingInvites_Request`;
    }
  },
  _ = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.steamid || a(r.M()),
        f.Message.initialize(this, e, 0, -1, [2], null));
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
            mutual_friend_account_ids: {
              n: 2,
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_IncomingInviteMutualFriendList`;
    }
  },
  ce = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.incoming_invite_mutual_friends_lists || a(r.M()),
        f.Message.initialize(this, e, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            incoming_invite_mutual_friends_lists: { n: 1, c: _, r: !0, q: !0 },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetMutualFriendsForIncomingInvites_Response`;
    }
  },
  le = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.steamid || a(r.M()),
        f.Message.initialize(this, e, 0, -1, [4], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            steamid: { n: 1, br: d.readUint64String, bw: c.writeUint64String },
            include_appinfo: { n: 2, br: d.readBool, bw: c.writeBool },
            include_played_free_games: {
              n: 3,
              br: d.readBool,
              bw: c.writeBool,
            },
            appids_filter: {
              n: 4,
              r: !0,
              q: !0,
              br: d.readUint32,
              pbr: d.readPackedUint32,
              bw: c.writeRepeatedUint32,
            },
            include_free_sub: { n: 5, br: d.readBool, bw: c.writeBool },
            skip_unvetted_apps: {
              n: 6,
              d: !0,
              br: d.readBool,
              bw: c.writeBool,
            },
            language: { n: 7, br: d.readString, bw: c.writeString },
            include_extended_appinfo: { n: 8, br: d.readBool, bw: c.writeBool },
            include_family_licenses: { n: 9, br: d.readBool, bw: c.writeBool },
            include_all_free_games: { n: 10, br: d.readBool, bw: c.writeBool },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetOwnedGames_Request`;
    }
  },
  ue = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.game_count || a(r.M()),
        f.Message.initialize(this, e, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            game_count: { n: 1, br: d.readUint32, bw: c.writeUint32 },
            games: { n: 2, c: v, r: !0, q: !0 },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetOwnedGames_Response`;
    }
  },
  v = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.appid || a(r.M()),
        f.Message.initialize(this, e, 0, -1, [18], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            appid: { n: 1, br: d.readInt32, bw: c.writeInt32 },
            name: { n: 2, br: d.readString, bw: c.writeString },
            playtime_2weeks: { n: 3, br: d.readInt32, bw: c.writeInt32 },
            playtime_forever: { n: 4, br: d.readInt32, bw: c.writeInt32 },
            img_icon_url: { n: 5, br: d.readString, bw: c.writeString },
            has_community_visible_stats: {
              n: 7,
              br: d.readBool,
              bw: c.writeBool,
            },
            playtime_windows_forever: {
              n: 8,
              br: d.readInt32,
              bw: c.writeInt32,
            },
            playtime_mac_forever: { n: 9, br: d.readInt32, bw: c.writeInt32 },
            playtime_linux_forever: {
              n: 10,
              br: d.readInt32,
              bw: c.writeInt32,
            },
            playtime_deck_forever: { n: 20, br: d.readInt32, bw: c.writeInt32 },
            rtime_last_played: { n: 11, br: d.readUint32, bw: c.writeUint32 },
            capsule_filename: { n: 12, br: d.readString, bw: c.writeString },
            sort_as: { n: 13, br: d.readString, bw: c.writeString },
            has_workshop: { n: 14, br: d.readBool, bw: c.writeBool },
            has_market: { n: 15, br: d.readBool, bw: c.writeBool },
            has_dlc: { n: 16, br: d.readBool, bw: c.writeBool },
            has_leaderboards: { n: 17, br: d.readBool, bw: c.writeBool },
            content_descriptorids: {
              n: 18,
              r: !0,
              q: !0,
              br: d.readUint32,
              pbr: d.readPackedUint32,
              bw: c.writeRepeatedUint32,
            },
            playtime_disconnected: { n: 19, br: d.readInt32, bw: c.writeInt32 },
            family_shared: { n: 21, br: d.readBool, bw: c.writeBool },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetOwnedGames_Response_Game`;
    }
  },
  de = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.max_age_seconds || a(r.M()),
        f.Message.initialize(this, e, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            max_age_seconds: { n: 1, br: d.readUint32, bw: c.writeUint32 },
            ignore_appids: {
              n: 2,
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetPlayNext_Request`;
    }
  },
  fe = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.last_update_time || a(r.M()),
        f.Message.initialize(this, e, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            last_update_time: { n: 1, br: d.readUint32, bw: c.writeUint32 },
            appids: {
              n: 2,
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetPlayNext_Response`;
    }
  },
  pe = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.play_sessions || a(r.M()),
        f.Message.initialize(this, e, 0, -1, [3], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: { play_sessions: { n: 3, c: y, r: !0, q: !0 } },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_RecordDisconnectedPlaytime_Request`;
    }
  },
  y = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.appid || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            appid: { n: 1, br: d.readUint32, bw: c.writeUint32 },
            session_time_start: { n: 2, br: d.readUint32, bw: c.writeUint32 },
            seconds: { n: 3, br: d.readUint32, bw: c.writeUint32 },
            offline: { n: 4, br: d.readBool, bw: c.writeBool },
            owner: { n: 5, br: d.readUint32, bw: c.writeUint32 },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_RecordDisconnectedPlaytime_Request_PlayHistory`;
    }
  },
  me = class e extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), f.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new f.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new f.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new f.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_RecordDisconnectedPlaytime_Response`;
    }
  },
  he = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.appid || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: { appid: { n: 1, br: d.readUint32, bw: c.writeUint32 } },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetGameBadgeLevels_Request`;
    }
  },
  ge = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.player_level || a(r.M()),
        f.Message.initialize(this, e, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            player_level: { n: 1, br: d.readUint32, bw: c.writeUint32 },
            badges: { n: 2, c: b, r: !0, q: !0 },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetGameBadgeLevels_Response`;
    }
  },
  b = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.level || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            level: { n: 1, br: d.readInt32, bw: c.writeInt32 },
            series: { n: 2, br: d.readInt32, bw: c.writeInt32 },
            border_color: { n: 3, br: d.readUint32, bw: c.writeUint32 },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetGameBadgeLevels_Response_Badge`;
    }
  },
  x = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.communityitemid || a(r.M()),
        f.Message.initialize(this, e, 0, -1, [15], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            communityitemid: {
              n: 1,
              br: d.readUint64String,
              bw: c.writeUint64String,
            },
            image_small: { n: 2, br: d.readString, bw: c.writeString },
            image_large: { n: 3, br: d.readString, bw: c.writeString },
            name: { n: 4, br: d.readString, bw: c.writeString },
            item_title: { n: 5, br: d.readString, bw: c.writeString },
            item_description: { n: 6, br: d.readString, bw: c.writeString },
            appid: { n: 7, br: d.readUint32, bw: c.writeUint32 },
            item_type: { n: 8, br: d.readUint32, bw: c.writeUint32 },
            item_class: { n: 9, br: d.readUint32, bw: c.writeUint32 },
            movie_webm: { n: 10, br: d.readString, bw: c.writeString },
            movie_mp4: { n: 11, br: d.readString, bw: c.writeString },
            movie_webm_small: { n: 13, br: d.readString, bw: c.writeString },
            movie_mp4_small: { n: 14, br: d.readString, bw: c.writeString },
            equipped_flags: { n: 12, br: d.readUint32, bw: c.writeUint32 },
            profile_colors: { n: 15, c: S, r: !0, q: !0 },
            tiled: { n: 16, br: d.readBool, bw: c.writeBool },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `ProfileItem`;
    }
  },
  S = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.style_name || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            style_name: { n: 1, br: d.readString, bw: c.writeString },
            color: { n: 2, br: d.readString, bw: c.writeString },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `ProfileItem_ProfileColor`;
    }
  },
  _e = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.steamid || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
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
            language: { n: 2, br: d.readString, bw: c.writeString },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetProfileBackground_Request`;
    }
  },
  ve = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.profile_background || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: { profile_background: { n: 1, c: x } },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetProfileBackground_Response`;
    }
  },
  ye = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.communityitemid || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            communityitemid: {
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_SetProfileBackground_Request`;
    }
  },
  be = class e extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), f.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new f.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new f.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new f.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_SetProfileBackground_Response`;
    }
  },
  xe = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.steamid || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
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
            language: { n: 2, br: d.readString, bw: c.writeString },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetMiniProfileBackground_Request`;
    }
  },
  Se = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.profile_background || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: { profile_background: { n: 1, c: x } },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetMiniProfileBackground_Response`;
    }
  },
  Ce = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.communityitemid || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            communityitemid: {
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_SetMiniProfileBackground_Request`;
    }
  },
  we = class e extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), f.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new f.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new f.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new f.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_SetMiniProfileBackground_Response`;
    }
  },
  Te = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.steamid || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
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
            language: { n: 2, br: d.readString, bw: c.writeString },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetAvatarFrame_Request`;
    }
  },
  Ee = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.avatar_frame || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= { proto: r, fields: { avatar_frame: { n: 1, c: x } } }),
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetAvatarFrame_Response`;
    }
  },
  De = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.communityitemid || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            communityitemid: {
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_SetAvatarFrame_Request`;
    }
  },
  Oe = class e extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), f.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new f.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new f.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new f.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_SetAvatarFrame_Response`;
    }
  },
  ke = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.steamid || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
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
            language: { n: 2, br: d.readString, bw: c.writeString },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetAnimatedAvatar_Request`;
    }
  },
  Ae = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.avatar || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= { proto: r, fields: { avatar: { n: 1, c: x } } }), r.sm_m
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetAnimatedAvatar_Response`;
    }
  },
  je = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.communityitemid || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            communityitemid: {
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_SetAnimatedAvatar_Request`;
    }
  },
  Me = class e extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), f.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new f.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new f.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new f.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_SetAnimatedAvatar_Response`;
    }
  },
  Ne = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.steamid || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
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
            language: { n: 2, br: d.readString, bw: c.writeString },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetSteamDeckKeyboardSkin_Request`;
    }
  },
  Pe = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.steam_deck_keyboard_skin || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: { steam_deck_keyboard_skin: { n: 1, c: x } },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetSteamDeckKeyboardSkin_Response`;
    }
  },
  Fe = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.communityitemid || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            communityitemid: {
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_SetSteamDeckKeyboardSkin_Request`;
    }
  },
  Ie = class e extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), f.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new f.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new f.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new f.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_SetSteamDeckKeyboardSkin_Response`;
    }
  },
  Le = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.language || a(r.M()),
        f.Message.initialize(this, e, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            language: { n: 1, br: d.readString, bw: c.writeString },
            filters: {
              n: 2,
              r: !0,
              q: !0,
              br: d.readEnum,
              pbr: d.readPackedEnum,
              bw: c.writeRepeatedEnum,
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetProfileItemsOwned_Request`;
    }
  },
  Re = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.profile_backgrounds || a(r.M()),
        f.Message.initialize(this, e, 0, -1, [1, 2, 3, 4, 5, 6, 7], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            profile_backgrounds: { n: 1, c: x, r: !0, q: !0 },
            mini_profile_backgrounds: { n: 2, c: x, r: !0, q: !0 },
            avatar_frames: { n: 3, c: x, r: !0, q: !0 },
            animated_avatars: { n: 4, c: x, r: !0, q: !0 },
            profile_modifiers: { n: 5, c: x, r: !0, q: !0 },
            steam_deck_keyboard_skins: { n: 6, c: x, r: !0, q: !0 },
            steam_deck_startup_movies: { n: 7, c: x, r: !0, q: !0 },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetProfileItemsOwned_Response`;
    }
  },
  ze = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.steamid || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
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
            language: { n: 2, br: d.readString, bw: c.writeString },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetProfileItemsEquipped_Request`;
    }
  },
  Be = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.profile_background || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            profile_background: { n: 1, c: x },
            mini_profile_background: { n: 2, c: x },
            avatar_frame: { n: 3, c: x },
            animated_avatar: { n: 4, c: x },
            profile_modifier: { n: 5, c: x },
            steam_deck_keyboard_skin: { n: 6, c: x },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetProfileItemsEquipped_Response`;
    }
  },
  Ve = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.communityitemid || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            communityitemid: {
              n: 1,
              br: d.readUint64String,
              bw: c.writeUint64String,
            },
            flags: { n: 2, br: d.readUint32, bw: c.writeUint32 },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_SetEquippedProfileItemFlags_Request`;
    }
  },
  He = class e extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), f.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new f.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new f.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new f.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_SetEquippedProfileItemFlags_Response`;
    }
  },
  Ue = class e extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), f.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new f.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new f.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new f.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetEmoticonList_Request`;
    }
  },
  We = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.emoticons || a(r.M()),
        f.Message.initialize(this, e, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: { emoticons: { n: 1, c: C, r: !0, q: !0 } },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetEmoticonList_Response`;
    }
  },
  C = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.name || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            name: { n: 1, br: d.readString, bw: c.writeString },
            count: { n: 2, br: d.readInt32, bw: c.writeInt32 },
            time_last_used: { n: 3, br: d.readUint32, bw: c.writeUint32 },
            use_count: { n: 4, br: d.readUint32, bw: c.writeUint32 },
            time_received: { n: 5, br: d.readUint32, bw: c.writeUint32 },
            appid: { n: 6, br: d.readUint32, bw: c.writeUint32 },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetEmoticonList_Response_Emoticon`;
    }
  },
  Ge = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.steamid || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            steamid: { n: 1, br: d.readUint64String, bw: c.writeUint64String },
            badgeid: { n: 2, br: d.readInt32, bw: c.writeInt32 },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetCommunityBadgeProgress_Request`;
    }
  },
  Ke = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.quests || a(r.M()),
        f.Message.initialize(this, e, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: { quests: { n: 1, c: w, r: !0, q: !0 } },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetCommunityBadgeProgress_Response`;
    }
  },
  w = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.questid || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            questid: { n: 1, br: d.readUint32, bw: c.writeUint32 },
            completed: { n: 2, br: d.readBool, bw: c.writeBool },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetCommunityBadgeProgress_Response_Quest`;
    }
  },
  T = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.appid || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            appid: { n: 1, br: d.readUint32, bw: c.writeUint32 },
            status_text: { n: 2, br: d.readString, bw: c.writeString },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_PostStatusToFriends_Request`;
    }
  },
  qe = class e extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), f.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new f.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new f.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new f.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_PostStatusToFriends_Response`;
    }
  },
  Je = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.steamid || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            steamid: { n: 1, br: d.readUint64String, bw: c.writeUint64String },
            postid: { n: 2, br: d.readUint64String, bw: c.writeUint64String },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetPostedStatus_Request`;
    }
  },
  Ye = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.accountid || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            accountid: { n: 1, br: d.readUint32, bw: c.writeUint32 },
            postid: { n: 2, br: d.readUint64String, bw: c.writeUint64String },
            status_text: { n: 3, br: d.readString, bw: c.writeString },
            deleted: { n: 4, br: d.readBool, bw: c.writeBool },
            appid: { n: 5, br: d.readUint32, bw: c.writeUint32 },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetPostedStatus_Response`;
    }
  },
  Xe = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.postid || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            postid: { n: 1, br: d.readUint64String, bw: c.writeUint64String },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_DeletePostedStatus_Request`;
    }
  },
  Ze = class e extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), f.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new f.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new f.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new f.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_DeletePostedStatus_Response`;
    }
  },
  Qe = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.steamid || a(r.M()),
        f.Message.initialize(this, e, 0, -1, [4], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            steamid: { n: 1, br: d.readUint64String, bw: c.writeUint64String },
            language: { n: 2, br: d.readString, bw: c.writeString },
            max_achievements: { n: 3, br: d.readUint32, bw: c.writeUint32 },
            appids: {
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetTopAchievementsForGames_Request`;
    }
  },
  $e = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.games || a(r.M()),
        f.Message.initialize(this, e, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: { games: { n: 1, c: D, r: !0, q: !0 } },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetTopAchievementsForGames_Response`;
    }
  },
  E = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.statid || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            statid: { n: 1, br: d.readUint32, bw: c.writeUint32 },
            bit: { n: 2, br: d.readUint32, bw: c.writeUint32 },
            name: { n: 3, br: d.readString, bw: c.writeString },
            desc: { n: 4, br: d.readString, bw: c.writeString },
            icon: { n: 5, br: d.readString, bw: c.writeString },
            icon_gray: { n: 6, br: d.readString, bw: c.writeString },
            hidden: { n: 7, br: d.readBool, bw: c.writeBool },
            player_percent_unlocked: {
              n: 8,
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetTopAchievementsForGames_Response_Achievement`;
    }
  },
  D = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.appid || a(r.M()),
        f.Message.initialize(this, e, 0, -1, [3], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            appid: { n: 1, br: d.readUint32, bw: c.writeUint32 },
            total_achievements: { n: 2, br: d.readUint32, bw: c.writeUint32 },
            achievements: { n: 3, c: E, r: !0, q: !0 },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetTopAchievementsForGames_Response_Game`;
    }
  },
  et = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.steamid || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            steamid: { n: 1, br: d.readUint64String, bw: c.writeUint64String },
            appid: { n: 2, br: d.readUint32, bw: c.writeUint32 },
            sha_schema: { n: 3, br: d.readBytes, bw: c.writeBytes },
            crc_stats: { n: 4, br: d.readUint32, bw: c.writeUint32 },
            crc_schema: { n: 5, br: d.readUint32, bw: c.writeUint32 },
            app_running: { n: 6, br: d.readBool, bw: c.writeBool },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetUserStats_Request`;
    }
  },
  tt = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.sha_schema || a(r.M()),
        f.Message.initialize(this, e, 0, -1, [4], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            sha_schema: { n: 1, br: d.readBytes, bw: c.writeBytes },
            crc_stats: { n: 2, br: d.readUint32, bw: c.writeUint32 },
            schema: { n: 3, br: d.readBytes, bw: c.writeBytes },
            stats: { n: 4, c: k, r: !0, q: !0 },
            crc_schema: { n: 5, br: d.readUint32, bw: c.writeUint32 },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetUserStats_Response`;
    }
  },
  O = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.achievement_bit || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            achievement_bit: { n: 1, br: d.readUint32, bw: c.writeUint32 },
            unlock_time: { n: 2, br: d.readFixed32, bw: c.writeFixed32 },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetUserStats_Response_Unlock_Time`;
    }
  },
  k = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.stat_id || a(r.M()),
        f.Message.initialize(this, e, 0, -1, [3], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            stat_id: { n: 1, br: d.readUint32, bw: c.writeUint32 },
            stat_value: { n: 2, br: d.readUint32, bw: c.writeUint32 },
            unlock_times: { n: 3, c: O, r: !0, q: !0 },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetUserStats_Response_Stats`;
    }
  },
  nt = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.steamid || a(r.M()),
        f.Message.initialize(this, e, 0, -1, [3], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            steamid: { n: 1, br: d.readUint64String, bw: c.writeUint64String },
            language: { n: 2, br: d.readString, bw: c.writeString },
            appids: {
              n: 3,
              r: !0,
              q: !0,
              br: d.readUint32,
              pbr: d.readPackedUint32,
              bw: c.writeRepeatedUint32,
            },
            include_unvetted_apps: { n: 4, br: d.readBool, bw: c.writeBool },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetAchievementsProgress_Request`;
    }
  },
  rt = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.achievement_progress || a(r.M()),
        f.Message.initialize(this, e, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: { achievement_progress: { n: 1, c: A, r: !0, q: !0 } },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetAchievementsProgress_Response`;
    }
  },
  A = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.appid || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            appid: { n: 1, br: d.readUint32, bw: c.writeUint32 },
            unlocked: { n: 2, br: d.readUint32, bw: c.writeUint32 },
            total: { n: 3, br: d.readUint32, bw: c.writeUint32 },
            percentage: { n: 4, br: d.readFloat, bw: c.writeFloat },
            all_unlocked: { n: 5, br: d.readBool, bw: c.writeBool },
            cache_time: { n: 6, br: d.readUint32, bw: c.writeUint32 },
            vetted: { n: 7, br: d.readBool, bw: c.writeBool },
            groups_completed_base: {
              n: 8,
              br: d.readUint32,
              bw: c.writeUint32,
            },
            groups_total_base: { n: 9, br: d.readUint32, bw: c.writeUint32 },
            groups_completed_dlc: {
              n: 10,
              br: d.readUint32,
              bw: c.writeUint32,
            },
            groups_total_dlc: { n: 11, br: d.readUint32, bw: c.writeUint32 },
            base_game_total: { n: 12, br: d.readUint32, bw: c.writeUint32 },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetAchievementsProgress_Response_AchievementProgress`;
    }
  },
  it = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.steamid || a(r.M()),
        f.Message.initialize(this, e, 0, -1, [5], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            steamid: { n: 1, br: d.readUint64String, bw: c.writeUint64String },
            skip_unvetted_apps: {
              n: 2,
              d: !1,
              br: d.readBool,
              bw: c.writeBool,
            },
            language: { n: 3, br: d.readString, bw: c.writeString },
            include_groups_without_progress: {
              n: 4,
              d: !1,
              br: d.readBool,
              bw: c.writeBool,
            },
            appids: {
              n: 5,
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetGamesWithAchievementProgress_Request`;
    }
  },
  at = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.groups || a(r.M()),
        f.Message.initialize(this, e, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: { groups: { n: 1, c: j, r: !0, q: !0 } },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetGamesWithAchievementProgress_Response`;
    }
  },
  j = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.appid || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            appid: { n: 1, br: d.readUint32, bw: c.writeUint32 },
            groupid: { n: 2, br: d.readUint32, bw: c.writeUint32 },
            dlcappid: { n: 3, br: d.readUint32, bw: c.writeUint32 },
            localized_name: { n: 4, br: d.readString, bw: c.writeString },
            completion_achievements: {
              n: 5,
              br: d.readUint32,
              bw: c.writeUint32,
            },
            completed_achievements: {
              n: 6,
              br: d.readUint32,
              bw: c.writeUint32,
            },
            is_achievable: { n: 7, br: d.readBool, bw: c.writeBool },
            is_completed: { n: 8, br: d.readBool, bw: c.writeBool },
            time_completed: { n: 9, br: d.readFixed32, bw: c.writeFixed32 },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetGamesWithAchievementProgress_Response_GroupProgress`;
    }
  },
  ot = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.appid || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            appid: { n: 1, br: d.readUint32, bw: c.writeUint32 },
            language: { n: 2, br: d.readString, bw: c.writeString },
            hash_only: { n: 3, br: d.readBool, bw: c.writeBool },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetGameAchievements_Request`;
    }
  },
  st = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.achievements || a(r.M()),
        f.Message.initialize(this, e, 0, -1, [1, 3], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            achievements: { n: 1, c: M, r: !0, q: !0 },
            schema_version: { n: 2, br: d.readInt32, bw: c.writeInt32 },
            groups: { n: 3, c: N, r: !0, q: !0 },
            schema_hash: { n: 4, br: d.readUint32, bw: c.writeUint32 },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetGameAchievements_Response`;
    }
  },
  M = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.internal_name || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            internal_name: { n: 1, br: d.readString, bw: c.writeString },
            localized_name: { n: 2, br: d.readString, bw: c.writeString },
            localized_desc: { n: 3, br: d.readString, bw: c.writeString },
            icon: { n: 4, br: d.readString, bw: c.writeString },
            icon_gray: { n: 5, br: d.readString, bw: c.writeString },
            hidden: { n: 6, br: d.readBool, bw: c.writeBool },
            player_percent_unlocked: {
              n: 7,
              br: d.readString,
              bw: c.writeString,
            },
            internal_key: { n: 8, br: d.readUint32, bw: c.writeUint32 },
            min_progress_int: { n: 9, br: d.readInt32, bw: c.writeInt32 },
            max_progress_int: { n: 10, br: d.readInt32, bw: c.writeInt32 },
            groupid: { n: 11, br: d.readUint32, bw: c.writeUint32 },
            archived: { n: 12, br: d.readBool, bw: c.writeBool },
            progress_type: { n: 13, br: d.readEnum, bw: c.writeEnum },
            min_progress_float: { n: 14, br: d.readFloat, bw: c.writeFloat },
            max_progress_float: { n: 15, br: d.readFloat, bw: c.writeFloat },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetGameAchievements_Response_Achievement`;
    }
  },
  N = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.groupid || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            groupid: { n: 1, br: d.readUint32, bw: c.writeUint32 },
            localized_name: { n: 2, br: d.readString, bw: c.writeString },
            dlcappid: { n: 3, br: d.readUint32, bw: c.writeUint32 },
            archived: { n: 4, br: d.readBool, bw: c.writeBool },
            developeronly: { n: 5, br: d.readBool, bw: c.writeBool },
            order: { n: 6, br: d.readUint32, bw: c.writeUint32 },
            ispublic: { n: 7, br: d.readBool, bw: c.writeBool },
            total_achievements: { n: 8, br: d.readUint32, bw: c.writeUint32 },
            completion_achievements: {
              n: 9,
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetGameAchievements_Response_Group`;
    }
  },
  ct = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.steamid || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            steamid: { n: 1, br: d.readUint64String, bw: c.writeUint64String },
            appid: { n: 2, br: d.readUint32, bw: c.writeUint32 },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetUserAchievements_Request`;
    }
  },
  lt = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.achievements || a(r.M()),
        f.Message.initialize(this, e, 0, -1, [1, 4], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            achievements: { n: 1, c: P, r: !0, q: !0 },
            schema_version: { n: 2, br: d.readInt32, bw: c.writeInt32 },
            schema_hash: { n: 3, br: d.readUint32, bw: c.writeUint32 },
            groups: { n: 4, c: F, r: !0, q: !0 },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetUserAchievements_Response`;
    }
  },
  P = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.internal_key || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            internal_key: { n: 1, br: d.readUint32, bw: c.writeUint32 },
            unlocked: { n: 2, br: d.readBool, bw: c.writeBool },
            unlock_time: { n: 3, br: d.readFixed32, bw: c.writeFixed32 },
            progress_int: { n: 4, br: d.readInt32, bw: c.writeInt32 },
            progress_float: { n: 5, br: d.readFloat, bw: c.writeFloat },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetUserAchievements_Response_Achievement`;
    }
  },
  F = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.groupid || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            groupid: { n: 1, br: d.readUint32, bw: c.writeUint32 },
            is_achievable: { n: 2, br: d.readBool, bw: c.writeBool },
            completed_achievements: {
              n: 3,
              br: d.readUint32,
              bw: c.writeUint32,
            },
            is_completed: { n: 4, br: d.readBool, bw: c.writeBool },
            time_completed: { n: 9, br: d.readFixed32, bw: c.writeFixed32 },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetUserAchievements_Response_Group`;
    }
  },
  ut = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.appid || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: { appid: { n: 1, br: d.readUint32, bw: c.writeUint32 } },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetGlobalAchievementPercentages_Request`;
    }
  },
  dt = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.achievements || a(r.M()),
        f.Message.initialize(this, e, 0, -1, [1, 2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            achievements: { n: 1, c: ft, r: !0, q: !0 },
            groups: { n: 2, c: I, r: !0, q: !0 },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetGlobalAchievementPercentages_Response`;
    }
  },
  ft = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.internal_key || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            internal_key: { n: 1, br: d.readUint32, bw: c.writeUint32 },
            player_percent_unlocked: {
              n: 2,
              br: d.readFloat,
              bw: c.writeFloat,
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetGlobalAchievementPercentages_Response_Achievement`;
    }
  },
  I = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.groupid || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            groupid: { n: 1, br: d.readUint32, bw: c.writeUint32 },
            player_percent_completed: {
              n: 2,
              br: d.readFloat,
              bw: c.writeFloat,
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetGlobalAchievementPercentages_Response_Group`;
    }
  },
  pt = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.steamid || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            steamid: { n: 1, br: d.readUint64String, bw: c.writeUint64String },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetFavoriteBadge_Request`;
    }
  },
  mt = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.has_favorite_badge || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            has_favorite_badge: { n: 1, br: d.readBool, bw: c.writeBool },
            badgeid: { n: 2, br: d.readUint32, bw: c.writeUint32 },
            communityitemid: {
              n: 3,
              br: d.readUint64String,
              bw: c.writeUint64String,
            },
            item_type: { n: 4, br: d.readUint32, bw: c.writeUint32 },
            border_color: { n: 5, br: d.readUint32, bw: c.writeUint32 },
            appid: { n: 6, br: d.readUint32, bw: c.writeUint32 },
            level: { n: 7, br: d.readUint32, bw: c.writeUint32 },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetFavoriteBadge_Response`;
    }
  },
  ht = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.communityitemid || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            communityitemid: {
              n: 1,
              br: d.readUint64String,
              bw: c.writeUint64String,
            },
            badgeid: { n: 2, br: d.readUint32, bw: c.writeUint32 },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_SetFavoriteBadge_Request`;
    }
  },
  gt = class e extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), f.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new f.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new f.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new f.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_SetFavoriteBadge_Response`;
    }
  },
  L = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.slot || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            slot: { n: 1, br: d.readUint32, bw: c.writeUint32 },
            appid: { n: 2, br: d.readUint32, bw: c.writeUint32 },
            publishedfileid: {
              n: 3,
              br: d.readUint64String,
              bw: c.writeUint64String,
            },
            item_assetid: {
              n: 4,
              br: d.readUint64String,
              bw: c.writeUint64String,
            },
            item_contextid: {
              n: 5,
              br: d.readUint64String,
              bw: c.writeUint64String,
            },
            notes: { n: 6, br: d.readString, bw: c.writeString },
            title: { n: 7, br: d.readString, bw: c.writeString },
            accountid: { n: 8, br: d.readUint32, bw: c.writeUint32 },
            badgeid: { n: 9, br: d.readUint32, bw: c.writeUint32 },
            border_color: { n: 10, br: d.readUint32, bw: c.writeUint32 },
            item_classid: {
              n: 11,
              br: d.readUint64String,
              bw: c.writeUint64String,
            },
            item_instanceid: {
              n: 12,
              br: d.readUint64String,
              bw: c.writeUint64String,
            },
            ban_check_result: { n: 13, br: d.readEnum, bw: c.writeEnum },
            replay_year: { n: 14, br: d.readUint32, bw: c.writeUint32 },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `ProfileCustomizationSlot`;
    }
  },
  R = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.customization_type || a(r.M()),
        f.Message.initialize(this, e, 0, -1, [3], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            customization_type: { n: 1, br: d.readEnum, bw: c.writeEnum },
            large: { n: 2, br: d.readBool, bw: c.writeBool },
            slots: { n: 3, c: L, r: !0, q: !0 },
            active: { n: 4, br: d.readBool, bw: c.writeBool },
            customization_style: { n: 5, br: d.readEnum, bw: c.writeEnum },
            purchaseid: {
              n: 6,
              br: d.readUint64String,
              bw: c.writeUint64String,
            },
            level: { n: 7, br: d.readUint32, bw: c.writeUint32 },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `ProfileCustomization`;
    }
  },
  z = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.theme_id || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            theme_id: { n: 1, br: d.readString, bw: c.writeString },
            title: { n: 2, br: d.readString, bw: c.writeString },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `ProfileTheme`;
    }
  },
  B = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.hide_profile_awards || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            hide_profile_awards: { n: 1, br: d.readBool, bw: c.writeBool },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `ProfilePreferences`;
    }
  },
  _t = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.steamid || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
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
            include_inactive_customizations: {
              n: 2,
              br: d.readBool,
              bw: c.writeBool,
            },
            include_purchased_customizations: {
              n: 3,
              br: d.readBool,
              bw: c.writeBool,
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetProfileCustomization_Request`;
    }
  },
  vt = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.customizations || a(r.M()),
        f.Message.initialize(this, e, 0, -1, [1, 4], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            customizations: { n: 1, c: R, r: !0, q: !0 },
            slots_available: { n: 2, br: d.readUint32, bw: c.writeUint32 },
            profile_theme: { n: 3, c: z },
            purchased_customizations: { n: 4, c: V, r: !0, q: !0 },
            profile_preferences: { n: 5, c: B },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetProfileCustomization_Response`;
    }
  },
  V = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.purchaseid || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            purchaseid: {
              n: 1,
              br: d.readUint64String,
              bw: c.writeUint64String,
            },
            customization_type: { n: 2, br: d.readEnum, bw: c.writeEnum },
            level: { n: 3, br: d.readUint32, bw: c.writeUint32 },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetProfileCustomization_Response_PurchasedCustomization`;
    }
  },
  yt = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.steamid || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetPurchasedProfileCustomizations_Request`;
    }
  },
  bt = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.purchased_customizations || a(r.M()),
        f.Message.initialize(this, e, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: { purchased_customizations: { n: 1, c: H, r: !0, q: !0 } },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetPurchasedProfileCustomizations_Response`;
    }
  },
  H = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.purchaseid || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            purchaseid: {
              n: 1,
              br: d.readUint64String,
              bw: c.writeUint64String,
            },
            customization_type: { n: 2, br: d.readEnum, bw: c.writeEnum },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetPurchasedProfileCustomizations_Response_PurchasedCustomization`;
    }
  },
  xt = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.steamid || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetPurchasedAndUpgradedProfileCustomizations_Request`;
    }
  },
  St = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.purchased_customizations || a(r.M()),
        f.Message.initialize(this, e, 0, -1, [1, 2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            purchased_customizations: { n: 1, c: U, r: !0, q: !0 },
            upgraded_customizations: { n: 2, c: W, r: !0, q: !0 },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetPurchasedAndUpgradedProfileCustomizations_Response`;
    }
  },
  U = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.customization_type || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            customization_type: { n: 1, br: d.readEnum, bw: c.writeEnum },
            count: { n: 2, br: d.readUint32, bw: c.writeUint32 },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetPurchasedAndUpgradedProfileCustomizations_Response_PurchasedCustomization`;
    }
  },
  W = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.customization_type || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            customization_type: { n: 1, br: d.readEnum, bw: c.writeEnum },
            level: { n: 2, br: d.readUint32, bw: c.writeUint32 },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetPurchasedAndUpgradedProfileCustomizations_Response_UpgradedCustomization`;
    }
  },
  Ct = class e extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), f.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new f.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new f.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new f.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetProfileThemesAvailable_Request`;
    }
  },
  wt = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.profile_themes || a(r.M()),
        f.Message.initialize(this, e, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: { profile_themes: { n: 1, c: z, r: !0, q: !0 } },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetProfileThemesAvailable_Response`;
    }
  },
  Tt = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.theme_id || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: { theme_id: { n: 1, br: d.readString, bw: c.writeString } },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_SetProfileTheme_Request`;
    }
  },
  Et = class e extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), f.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new f.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new f.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new f.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_SetProfileTheme_Response`;
    }
  },
  Dt = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.profile_preferences || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: { profile_preferences: { n: 1, c: B } },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_SetProfilePreferences_Request`;
    }
  },
  Ot = class e extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), f.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new f.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new f.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new f.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_SetProfilePreferences_Response`;
    }
  },
  kt = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.appid || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            appid: { n: 1, br: d.readUint32, bw: c.writeUint32 },
            include_family_licenses: { n: 2, br: d.readBool, bw: c.writeBool },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetFriendsGameplayInfo_Request`;
    }
  },
  At = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.your_info || a(r.M()),
        f.Message.initialize(this, e, 0, -1, [2, 3, 4, 5, 6], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            your_info: { n: 1, c: K },
            in_game: { n: 2, c: G, r: !0, q: !0 },
            played_recently: { n: 3, c: G, r: !0, q: !0 },
            played_ever: { n: 4, c: G, r: !0, q: !0 },
            owns: { n: 5, c: G, r: !0, q: !0 },
            in_wishlist: { n: 6, c: G, r: !0, q: !0 },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetFriendsGameplayInfo_Response`;
    }
  },
  G = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.steamid || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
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
            minutes_played: { n: 2, br: d.readUint32, bw: c.writeUint32 },
            minutes_played_forever: {
              n: 3,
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetFriendsGameplayInfo_Response_FriendsGameplayInfo`;
    }
  },
  K = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.steamid || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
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
            minutes_played: { n: 2, br: d.readUint32, bw: c.writeUint32 },
            minutes_played_forever: {
              n: 3,
              br: d.readUint32,
              bw: c.writeUint32,
            },
            in_wishlist: { n: 4, br: d.readBool, bw: c.writeBool },
            owned: { n: 5, br: d.readBool, bw: c.writeBool },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetFriendsGameplayInfo_Response_OwnGameplayInfo`;
    }
  },
  jt = class e extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), f.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new f.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new f.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new f.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetTimeSSAAccepted_Request`;
    }
  },
  Mt = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.time_ssa_accepted || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            time_ssa_accepted: { n: 1, br: d.readUint32, bw: c.writeUint32 },
            time_ssa_updated: { n: 2, br: d.readUint32, bw: c.writeUint32 },
            time_chinassa_accepted: {
              n: 3,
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetTimeSSAAccepted_Response`;
    }
  },
  Nt = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.agreement_type || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            agreement_type: { n: 1, br: d.readEnum, bw: c.writeEnum },
            time_signed_utc: { n: 2, br: d.readUint32, bw: c.writeUint32 },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_AcceptSSA_Request`;
    }
  },
  Pt = class e extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), f.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new f.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new f.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new f.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_AcceptSSA_Response`;
    }
  },
  q = class e extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), f.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new f.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new f.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new f.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetNicknameList_Request`;
    }
  },
  Ft = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.nicknames || a(r.M()),
        f.Message.initialize(this, e, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: { nicknames: { n: 1, c: J, r: !0, q: !0 } },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetNicknameList_Response`;
    }
  },
  J = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.accountid || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            accountid: { n: 1, br: d.readFixed32, bw: c.writeFixed32 },
            nickname: { n: 2, br: d.readString, bw: c.writeString },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetNicknameList_Response_PlayerNickname`;
    }
  },
  Y = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.accountid || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            accountid: { n: 1, br: d.readFixed32, bw: c.writeFixed32 },
            nickname: { n: 2, br: d.readString, bw: c.writeString },
            notifications_showingame: { n: 3, br: d.readEnum, bw: c.writeEnum },
            notifications_showonline: { n: 4, br: d.readEnum, bw: c.writeEnum },
            notifications_showmessages: {
              n: 5,
              br: d.readEnum,
              bw: c.writeEnum,
            },
            sounds_showingame: { n: 6, br: d.readEnum, bw: c.writeEnum },
            sounds_showonline: { n: 7, br: d.readEnum, bw: c.writeEnum },
            sounds_showmessages: { n: 8, br: d.readEnum, bw: c.writeEnum },
            notifications_sendmobile: { n: 9, br: d.readEnum, bw: c.writeEnum },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `PerFriendPreferences`;
    }
  },
  It = class e extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), f.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new f.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new f.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new f.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetPerFriendPreferences_Request`;
    }
  },
  Lt = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.preferences || a(r.M()),
        f.Message.initialize(this, e, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: { preferences: { n: 1, c: Y, r: !0, q: !0 } },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetPerFriendPreferences_Response`;
    }
  },
  Rt = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.preferences || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= { proto: r, fields: { preferences: { n: 1, c: Y } } }),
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_SetPerFriendPreferences_Request`;
    }
  },
  zt = class e extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), f.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new f.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new f.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new f.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_SetPerFriendPreferences_Response`;
    }
  },
  Bt = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.steamid || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_AddFriend_Request`;
    }
  },
  Vt = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.invite_sent || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            invite_sent: { n: 1, br: d.readBool, bw: c.writeBool },
            friend_relationship: { n: 2, br: d.readUint32, bw: c.writeUint32 },
            result: { n: 3, br: d.readInt32, bw: c.writeInt32 },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_AddFriend_Response`;
    }
  },
  Ht = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.steamid || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_RemoveFriend_Request`;
    }
  },
  Ut = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.friend_relationship || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            friend_relationship: { n: 1, br: d.readUint32, bw: c.writeUint32 },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_RemoveFriend_Response`;
    }
  },
  Wt = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.steamid || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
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
            unignore: { n: 2, br: d.readBool, bw: c.writeBool },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_IgnoreFriend_Request`;
    }
  },
  Gt = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.friend_relationship || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            friend_relationship: { n: 1, br: d.readUint32, bw: c.writeUint32 },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_IgnoreFriend_Response`;
    }
  },
  X = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.parenthesize_nicknames || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            parenthesize_nicknames: {
              n: 4,
              d: !1,
              br: d.readBool,
              bw: c.writeBool,
            },
            text_filter_setting: { n: 5, br: d.readEnum, bw: c.writeEnum },
            text_filter_ignore_friends: {
              n: 6,
              d: !0,
              br: d.readBool,
              bw: c.writeBool,
            },
            text_filter_words_revision: {
              n: 7,
              br: d.readUint32,
              bw: c.writeUint32,
            },
            timestamp_updated: { n: 3, br: d.readUint32, bw: c.writeUint32 },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_CommunityPreferences`;
    }
  },
  Z = class e extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), f.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new f.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new f.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new f.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetCommunityPreferences_Request`;
    }
  },
  Kt = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.preferences || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            preferences: { n: 1, c: X },
            content_descriptor_preferences: { n: 2, c: i },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetCommunityPreferences_Response`;
    }
  },
  qt = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.preferences || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= { proto: r, fields: { preferences: { n: 1, c: X } } }),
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_SetCommunityPreferences_Request`;
    }
  },
  Jt = class e extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), f.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new f.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new f.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new f.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_SetCommunityPreferences_Response`;
    }
  },
  Q = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.text_filter_custom_banned_words || a(r.M()),
        f.Message.initialize(this, e, 0, -1, [1, 2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            text_filter_custom_banned_words: {
              n: 1,
              r: !0,
              q: !0,
              br: d.readString,
              bw: c.writeRepeatedString,
            },
            text_filter_custom_clean_words: {
              n: 2,
              r: !0,
              q: !0,
              br: d.readString,
              bw: c.writeRepeatedString,
            },
            text_filter_words_revision: {
              n: 3,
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_TextFilterWords`;
    }
  },
  Yt = class e extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), f.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new f.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new f.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new f.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetTextFilterWords_Request`;
    }
  },
  Xt = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.words || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= { proto: r, fields: { words: { n: 1, c: Q } } }), r.sm_m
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetTextFilterWords_Response`;
    }
  },
  Zt = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.language || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: { language: { n: 1, br: d.readInt32, bw: c.writeInt32 } },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetNewSteamAnnouncementState_Request`;
    }
  },
  Qt = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.state || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            state: { n: 1, br: d.readEnum, bw: c.writeEnum },
            announcement_headline: {
              n: 2,
              br: d.readString,
              bw: c.writeString,
            },
            announcement_url: { n: 3, br: d.readString, bw: c.writeString },
            time_posted: { n: 4, br: d.readUint32, bw: c.writeUint32 },
            announcement_gid: {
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetNewSteamAnnouncementState_Response`;
    }
  },
  $t = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.announcement_gid || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            announcement_gid: {
              n: 1,
              br: d.readUint64String,
              bw: c.writeUint64String,
            },
            time_posted: { n: 2, br: d.readUint32, bw: c.writeUint32 },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_UpdateSteamAnnouncementLastRead_Request`;
    }
  },
  en = class e extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), f.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new f.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new f.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new f.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_UpdateSteamAnnouncementLastRead_Response`;
    }
  },
  $ = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.privacy_state || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            privacy_state: { n: 1, br: d.readInt32, bw: c.writeInt32 },
            privacy_state_inventory: {
              n: 2,
              br: d.readInt32,
              bw: c.writeInt32,
            },
            privacy_state_gifts: { n: 3, br: d.readInt32, bw: c.writeInt32 },
            privacy_state_ownedgames: {
              n: 4,
              br: d.readInt32,
              bw: c.writeInt32,
            },
            privacy_state_playtime: { n: 5, br: d.readInt32, bw: c.writeInt32 },
            privacy_state_friendslist: {
              n: 6,
              br: d.readInt32,
              bw: c.writeInt32,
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPrivacySettings`;
    }
  },
  tn = class e extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), f.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new f.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new f.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new f.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetPrivacySettings_Request`;
    }
  },
  nn = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.privacy_settings || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= { proto: r, fields: { privacy_settings: { n: 1, c: $ } } }),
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetPrivacySettings_Response`;
    }
  },
  rn = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.appid || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: { appid: { n: 1, br: d.readUint32, bw: c.writeUint32 } },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetDurationControl_Request`;
    }
  },
  an = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.is_enabled || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            is_enabled: { n: 1, br: d.readBool, bw: c.writeBool },
            seconds: { n: 2, br: d.readInt32, bw: c.writeInt32 },
            seconds_today: { n: 3, br: d.readInt32, bw: c.writeInt32 },
            is_steamchina_account: { n: 4, br: d.readBool, bw: c.writeBool },
            is_age_verified: { n: 5, br: d.readBool, bw: c.writeBool },
            seconds_allowed_today: {
              n: 6,
              br: d.readUint32,
              bw: c.writeUint32,
            },
            age_verification_pending: { n: 7, br: d.readBool, bw: c.writeBool },
            block_minors: { n: 8, br: d.readBool, bw: c.writeBool },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetDurationControl_Response`;
    }
  },
  on = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.steamid || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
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
            appid: { n: 2, br: d.readUint32, bw: c.writeUint32 },
            language: { n: 3, br: d.readString, bw: c.writeString },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetMiniprofileData_Request`;
    }
  },
  sn = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.level || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            level: { n: 1, br: d.readUint32, bw: c.writeUint32 },
            persona_name: { n: 2, br: d.readString, bw: c.writeString },
            avatar_hash: { n: 3, br: d.readString, bw: c.writeString },
            nickname: { n: 4, br: d.readString, bw: c.writeString },
            favorite_badge: { n: 5, c: cn },
            playtime: { n: 6, c: ln },
            in_game: { n: 7, c: dn },
            mini_profile_background: { n: 8, c: x },
            avatar_frame: { n: 9, c: x },
            animated_avatar: { n: 10, c: x },
            golden_profile_appid: {
              n: 11,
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetMiniprofileData_Response`;
    }
  },
  cn = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.badgeid || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            badgeid: { n: 1, br: d.readUint32, bw: c.writeUint32 },
            appid: { n: 2, br: d.readUint32, bw: c.writeUint32 },
            border_color: { n: 3, br: d.readUint32, bw: c.writeUint32 },
            level: { n: 4, br: d.readUint32, bw: c.writeUint32 },
            xp: { n: 5, br: d.readUint32, bw: c.writeUint32 },
            name: { n: 6, br: d.readString, bw: c.writeString },
            icon: { n: 7, br: d.readString, bw: c.writeString },
            game_name: { n: 8, br: d.readString, bw: c.writeString },
            completion_time: { n: 9, br: d.readUint32, bw: c.writeUint32 },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetMiniprofileData_Response_FavoriteBadge`;
    }
  },
  ln = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.playtime_2weeks || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            playtime_2weeks: { n: 1, br: d.readInt32, bw: c.writeInt32 },
            playtime_forever: { n: 2, br: d.readInt32, bw: c.writeInt32 },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetMiniprofileData_Response_Playtime`;
    }
  },
  un = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.key || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            key: { n: 1, br: d.readString, bw: c.writeString },
            value: { n: 2, br: d.readString, bw: c.writeString },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetMiniprofileData_Response_RichPresenceKey`;
    }
  },
  dn = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.is_non_steam || a(r.M()),
        f.Message.initialize(this, e, 0, -1, [4], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            is_non_steam: { n: 1, br: d.readBool, bw: c.writeBool },
            name: { n: 2, br: d.readString, bw: c.writeString },
            appid: { n: 3, br: d.readUint32, bw: c.writeUint32 },
            rich_presence: { n: 4, c: un, r: !0, q: !0 },
            os_type: { n: 5, br: d.readInt32, bw: c.writeInt32 },
            gaming_device_type: { n: 6, br: d.readInt32, bw: c.writeInt32 },
            device_name: { n: 7, br: d.readString, bw: c.writeString },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetMiniprofileData_Response_InGame`;
    }
  },
  fn = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.games || a(r.M()),
        f.Message.initialize(this, e, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: { games: { n: 1, c: m, r: !0, q: !0 } },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_LastPlayedTimes_Notification`;
    }
  },
  pn = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.accountid || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            accountid: { n: 1, br: d.readFixed32, bw: c.writeFixed32 },
            nickname: { n: 2, br: d.readString, bw: c.writeString },
            is_echo_to_self: { n: 3, br: d.readBool, bw: c.writeBool },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_FriendNicknameChanged_Notification`;
    }
  },
  mn = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.accountid || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            accountid: { n: 1, br: d.readFixed32, bw: c.writeFixed32 },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_FriendEquippedProfileItemsChanged_Notification`;
    }
  },
  hn = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.state || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            state: { n: 1, br: d.readEnum, bw: c.writeEnum },
            announcement_headline: {
              n: 2,
              br: d.readString,
              bw: c.writeString,
            },
            announcement_url: { n: 3, br: d.readString, bw: c.writeString },
            time_posted: { n: 4, br: d.readUint32, bw: c.writeUint32 },
            announcement_gid: {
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_NewSteamAnnouncementState_Notification`;
    }
  },
  gn = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.preferences || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            preferences: { n: 1, c: X },
            content_descriptor_preferences: { n: 2, c: i },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_CommunityPreferencesChanged_Notification`;
    }
  },
  _n = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.words || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= { proto: r, fields: { words: { n: 1, c: Q } } }), r.sm_m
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_TextFilterWordsChanged_Notification`;
    }
  },
  vn = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.accountid || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            accountid: { n: 1, br: d.readFixed32, bw: c.writeFixed32 },
            preferences: { n: 2, c: Y },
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_PerFriendPreferencesChanged_Notification`;
    }
  },
  yn = class r extends f.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.privacy_settings || a(r.M()),
        f.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= { proto: r, fields: { privacy_settings: { n: 1, c: $ } } }),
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
      let t = new f.BinaryReader(e),
        n = new r();
      return r.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(r.MBF(), t, n);
    }
    serializeBinary() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      s(r.M(), e, t);
    }
    serializeBase64String() {
      var e = new f.BinaryWriter();
      return (r.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_PrivacySettingsChanged_Notification`;
    }
  },
  bn;
(function (e) {
  function t(e, t, n) {
    return e.SendMsg(
      `Player.GetRecentPlaytimeSessionsForChild#1`,
      l(ee, t, n),
      te,
      { bConstMethod: !0, ePrivilege: 1, rgBrowserAPISites: [`all`] },
    );
  }
  e.GetRecentPlaytimeSessionsForChild = t;
  function n(e, t, n) {
    return e.SendMsg(`Player.GetPlayerLinkDetails#1`, l(ie, t, n), ae, {
      bConstMethod: !0,
      ePrivilege: 1,
      eWebAPIKeyRequirement: 2,
      rgBrowserAPISites: [`all`],
    });
  }
  e.GetPlayerLinkDetails = n;
  function r(e, t, n) {
    return e.SendMsg(
      `Player.GetMutualFriendsForIncomingInvites#1`,
      l(se, t, n),
      ce,
      { bConstMethod: !0, ePrivilege: 1 },
    );
  }
  e.GetMutualFriendsForIncomingInvites = r;
  function i(e, t, n) {
    return e.SendMsg(`Player.GetOwnedGames#1`, l(le, t, n), ue, {
      bConstMethod: !0,
      ePrivilege: 1,
      eWebAPIKeyRequirement: 2,
      rgBrowserAPISites: [`all`],
    });
  }
  e.GetOwnedGames = i;
  function a(e, t, n) {
    return e.SendMsg(`Player.GetPlayNext#1`, l(de, t, n), fe, {
      bConstMethod: !0,
      ePrivilege: 1,
    });
  }
  e.GetPlayNext = a;
  function o(e, t, n) {
    return e.SendMsg(`Player.GetFriendsGameplayInfo#1`, l(kt, t, n), At, {
      bConstMethod: !0,
      ePrivilege: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  e.GetFriendsGameplayInfo = o;
  function s(e, t, n) {
    return e.SendMsg(`Player.GetGameBadgeLevels#1`, l(he, t, n), ge, {
      bConstMethod: !0,
      ePrivilege: 1,
    });
  }
  e.GetGameBadgeLevels = s;
  function c(e, t, n) {
    return e.SendMsg(`Player.GetProfileBackground#1`, l(_e, t, n), ve, {
      bConstMethod: !0,
      ePrivilege: 2,
      eWebAPIKeyRequirement: 1,
    });
  }
  e.GetProfileBackground = c;
  function u(e, t, n) {
    return e.SendMsg(`Player.SetProfileBackground#1`, l(ye, t, n), be, {
      ePrivilege: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  e.SetProfileBackground = u;
  function d(e, t, n) {
    return e.SendMsg(`Player.GetMiniProfileBackground#1`, l(xe, t, n), Se, {
      bConstMethod: !0,
      ePrivilege: 2,
      eWebAPIKeyRequirement: 1,
    });
  }
  e.GetMiniProfileBackground = d;
  function f(e, t, n) {
    return e.SendMsg(`Player.SetMiniProfileBackground#1`, l(Ce, t, n), we, {
      ePrivilege: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  e.SetMiniProfileBackground = f;
  function p(e, t, n) {
    return e.SendMsg(`Player.GetAvatarFrame#1`, l(Te, t, n), Ee, {
      bConstMethod: !0,
      ePrivilege: 2,
      eWebAPIKeyRequirement: 1,
    });
  }
  e.GetAvatarFrame = p;
  function m(e, t, n) {
    return e.SendMsg(`Player.SetAvatarFrame#1`, l(De, t, n), Oe, {
      ePrivilege: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  e.SetAvatarFrame = m;
  function oe(e, t, n) {
    return e.SendMsg(`Player.GetAnimatedAvatar#1`, l(ke, t, n), Ae, {
      bConstMethod: !0,
      ePrivilege: 2,
      eWebAPIKeyRequirement: 1,
    });
  }
  e.GetAnimatedAvatar = oe;
  function h(e, t, n) {
    return e.SendMsg(`Player.SetAnimatedAvatar#1`, l(je, t, n), Me, {
      ePrivilege: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  e.SetAnimatedAvatar = h;
  function g(e, t, n) {
    return e.SendMsg(`Player.GetSteamDeckKeyboardSkin#1`, l(Ne, t, n), Pe, {
      bConstMethod: !0,
      ePrivilege: 2,
      eWebAPIKeyRequirement: 1,
    });
  }
  e.GetSteamDeckKeyboardSkin = g;
  function _(e, t, n) {
    return e.SendMsg(`Player.SetSteamDeckKeyboardSkin#1`, l(Fe, t, n), Ie, {
      ePrivilege: 1,
      rgBrowserAPISites: [`store`],
    });
  }
  e.SetSteamDeckKeyboardSkin = _;
  function v(e, t, n) {
    return e.SendMsg(`Player.GetProfileItemsOwned#1`, l(Le, t, n), Re, {
      bConstMethod: !0,
      ePrivilege: 1,
      rgBrowserAPISites: [`community`],
    });
  }
  e.GetProfileItemsOwned = v;
  function y(e, t, n) {
    return e.SendMsg(`Player.GetProfileItemsEquipped#1`, l(ze, t, n), Be, {
      bConstMethod: !0,
      ePrivilege: 1,
      eWebAPIKeyRequirement: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  e.GetProfileItemsEquipped = y;
  function b(e, t, n) {
    return e.SendMsg(`Player.SetEquippedProfileItemFlags#1`, l(Ve, t, n), He, {
      ePrivilege: 1,
      rgBrowserAPISites: [`community`],
    });
  }
  e.SetEquippedProfileItemFlags = b;
  function x(e, t, n) {
    return e.SendMsg(`Player.GetEmoticonList#1`, l(Ue, t, n), We, {
      bConstMethod: !0,
      ePrivilege: 1,
    });
  }
  e.GetEmoticonList = x;
  function S(e, t, n) {
    return e.SendMsg(`Player.GetCommunityBadgeProgress#1`, l(Ge, t, n), Ke, {
      bConstMethod: !0,
      ePrivilege: 2,
      eWebAPIKeyRequirement: 2,
      rgBrowserAPISites: [`all`],
    });
  }
  e.GetCommunityBadgeProgress = S;
  function C(e, t, n) {
    return e.SendMsg(`Player.GetTopAchievementsForGames#1`, l(Qe, t, n), $e, {
      bConstMethod: !0,
      ePrivilege: 2,
      eWebAPIKeyRequirement: 2,
      rgBrowserAPISites: [`community`],
    });
  }
  e.GetTopAchievementsForGames = C;
  function w(e, t, n) {
    return e.SendMsg(`Player.GetAchievementsProgress#1`, l(nt, t, n), rt, {
      ePrivilege: 1,
      eWebAPIKeyRequirement: 2,
      rgBrowserAPISites: [`all`],
    });
  }
  e.GetAchievementsProgress = w;
  function E(e, t, n) {
    return e.SendMsg(`Player.GetGameAchievements#1`, l(ot, t, n), st, {
      bConstMethod: !0,
      ePrivilege: 2,
      eWebAPIKeyRequirement: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  e.GetGameAchievements = E;
  function D(e, t, n) {
    return e.SendMsg(`Player.GetUserAchievements#1`, l(ct, t, n), lt, {
      bConstMethod: !0,
      ePrivilege: 2,
      eWebAPIKeyRequirement: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  e.GetUserAchievements = D;
  function O(e, t, n) {
    return e.SendMsg(
      `Player.GetGlobalAchievementPercentages#1`,
      l(ut, t, n),
      dt,
      {
        bConstMethod: !0,
        ePrivilege: 2,
        eWebAPIKeyRequirement: 1,
        rgBrowserAPISites: [`all`],
      },
    );
  }
  e.GetGlobalAchievementPercentages = O;
  function k(e, t, n) {
    return e.SendMsg(
      `Player.GetGamesWithAchievementProgress#1`,
      l(it, t, n),
      at,
      { bConstMethod: !0, ePrivilege: 2, rgBrowserAPISites: [`community`] },
    );
  }
  e.GetGamesWithAchievementProgress = k;
  function A(e, t, n) {
    return e.SendMsg(`Player.GetUserStats#1`, l(et, t, n), tt, {
      bConstMethod: !0,
      ePrivilege: 2,
    });
  }
  e.GetUserStats = A;
  function j(e, t, n) {
    return e.SendMsg(`Player.GetFavoriteBadge#1`, l(pt, t, n), mt, {
      bConstMethod: !0,
      ePrivilege: 2,
      eWebAPIKeyRequirement: 1,
    });
  }
  e.GetFavoriteBadge = j;
  function M(e, t, n) {
    return e.SendMsg(`Player.SetFavoriteBadge#1`, l(ht, t, n), gt, {
      ePrivilege: 1,
      rgBrowserAPISites: [`community`],
    });
  }
  e.SetFavoriteBadge = M;
  function N(e, t, n) {
    return e.SendMsg(`Player.GetProfileCustomization#1`, l(_t, t, n), vt, {
      bConstMethod: !0,
      ePrivilege: 2,
      eWebAPIKeyRequirement: 1,
    });
  }
  e.GetProfileCustomization = N;
  function P(e, t, n) {
    return e.SendMsg(
      `Player.GetPurchasedProfileCustomizations#1`,
      l(yt, t, n),
      bt,
      { bConstMethod: !0, ePrivilege: 2, eWebAPIKeyRequirement: 1 },
    );
  }
  e.GetPurchasedProfileCustomizations = P;
  function F(e, t, n) {
    return e.SendMsg(
      `Player.GetPurchasedAndUpgradedProfileCustomizations#1`,
      l(xt, t, n),
      St,
      {
        bConstMethod: !0,
        ePrivilege: 2,
        eWebAPIKeyRequirement: 1,
        rgBrowserAPISites: [`store`],
      },
    );
  }
  e.GetPurchasedAndUpgradedProfileCustomizations = F;
  function ft(e, t, n) {
    return e.SendMsg(`Player.GetProfileThemesAvailable#1`, l(Ct, t, n), wt, {
      bConstMethod: !0,
      ePrivilege: 1,
    });
  }
  e.GetProfileThemesAvailable = ft;
  function I(e, t, n) {
    return e.SendMsg(`Player.SetProfileTheme#1`, l(Tt, t, n), Et, {
      ePrivilege: 1,
      rgBrowserAPISites: [`community`],
    });
  }
  e.SetProfileTheme = I;
  function L(e, t, n) {
    return e.SendMsg(`Player.SetProfilePreferences#1`, l(Dt, t, n), Ot, {
      ePrivilege: 1,
    });
  }
  e.SetProfilePreferences = L;
  function R(e, t, n) {
    return e.SendMsg(`Player.PostStatusToFriends#1`, l(T, t, n), qe, {
      ePrivilege: 3,
      rgBrowserAPISites: [`all`],
    });
  }
  e.PostStatusToFriends = R;
  function z(e, t, n) {
    return e.SendMsg(`Player.GetPostedStatus#1`, l(Je, t, n), Ye, {
      bConstMethod: !0,
      ePrivilege: 1,
    });
  }
  e.GetPostedStatus = z;
  function B(e, t, n) {
    return e.SendMsg(`Player.DeletePostedStatus#1`, l(Xe, t, n), Ze, {
      ePrivilege: 1,
    });
  }
  e.DeletePostedStatus = B;
  function V(e, t, n) {
    return e.SendMsg(`Player.ClientGetLastPlayedTimes#1`, l(ne, t, n), re, {
      bConstMethod: !0,
      ePrivilege: 1,
      eWebAPIKeyRequirement: 1,
      rgBrowserAPISites: [`store`],
    });
  }
  e.ClientGetLastPlayedTimes = V;
  function H(e, t, n) {
    return e.SendMsg(`Player.GetTimeSSAAccepted#1`, l(jt, t, n), Mt, {
      bConstMethod: !0,
      ePrivilege: 1,
    });
  }
  e.GetTimeSSAAccepted = H;
  function U(e, t, n) {
    return e.SendMsg(`Player.AcceptSSA#1`, l(Nt, t, n), Pt, { ePrivilege: 1 });
  }
  e.AcceptSSA = U;
  function W(e, t, n) {
    return e.SendMsg(`Player.GetNicknameList#1`, l(q, t, n), Ft, {
      bConstMethod: !0,
      ePrivilege: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  e.GetNicknameList = W;
  function G(e, t, n) {
    return e.SendMsg(`Player.GetPerFriendPreferences#1`, l(It, t, n), Lt, {
      bConstMethod: !0,
      ePrivilege: 1,
    });
  }
  e.GetPerFriendPreferences = G;
  function K(e, t, n) {
    return e.SendMsg(`Player.SetPerFriendPreferences#1`, l(Rt, t, n), zt, {
      ePrivilege: 1,
    });
  }
  e.SetPerFriendPreferences = K;
  function J(e, t, n) {
    return e.SendMsg(`Player.AddFriend#1`, l(Bt, t, n), Vt, { ePrivilege: 1 });
  }
  e.AddFriend = J;
  function Y(e, t, n) {
    return e.SendMsg(`Player.RemoveFriend#1`, l(Ht, t, n), Ut, {
      ePrivilege: 1,
    });
  }
  e.RemoveFriend = Y;
  function X(e, t, n) {
    return e.SendMsg(`Player.IgnoreFriend#1`, l(Wt, t, n), Gt, {
      ePrivilege: 1,
    });
  }
  e.IgnoreFriend = X;
  function Q(e, t, n) {
    return e.SendMsg(`Player.GetCommunityPreferences#1`, l(Z, t, n), Kt, {
      ePrivilege: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  e.GetCommunityPreferences = Q;
  function $(e, t, n) {
    return e.SendMsg(`Player.SetCommunityPreferences#1`, l(qt, t, n), Jt, {
      ePrivilege: 1,
    });
  }
  e.SetCommunityPreferences = $;
  function cn(e, t, n) {
    return e.SendMsg(`Player.GetTextFilterWords#1`, l(Yt, t, n), Xt, {
      ePrivilege: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  e.GetTextFilterWords = cn;
  function ln(e, t, n) {
    return e.SendMsg(`Player.GetNewSteamAnnouncementState#1`, l(Zt, t, n), Qt, {
      bConstMethod: !0,
      ePrivilege: 1,
    });
  }
  e.GetNewSteamAnnouncementState = ln;
  function un(e, t, n) {
    return e.SendMsg(
      `Player.UpdateSteamAnnouncementLastRead#1`,
      l($t, t, n),
      en,
      { ePrivilege: 1 },
    );
  }
  e.UpdateSteamAnnouncementLastRead = un;
  function dn(e, t, n) {
    return e.SendMsg(`Player.GetPrivacySettings#1`, l(tn, t, n), nn, {
      ePrivilege: 1,
    });
  }
  e.GetPrivacySettings = dn;
  function fn(e, t, n) {
    return e.SendMsg(`Player.GetDurationControl#1`, l(rn, t, n), an, {
      ePrivilege: 1,
    });
  }
  e.GetDurationControl = fn;
  function pn(e, t, n) {
    return e.SendMsg(`Player.RecordDisconnectedPlaytime#1`, l(pe, t, n), me, {
      ePrivilege: 1,
    });
  }
  e.RecordDisconnectedPlaytime = pn;
  function mn(e, t, n) {
    return e.SendMsg(`Player.GetMiniprofileData#1`, l(on, t, n), sn, {
      bConstMethod: !0,
      ePrivilege: 2,
      eWebAPIKeyRequirement: 1,
    });
  }
  e.GetMiniprofileData = mn;
})((bn ||= {}));
var xn;
(function (e) {
  ((e.NotifyLastPlayedTimesHandler = {
    name: `PlayerClient.NotifyLastPlayedTimes#1`,
    request: fn,
  }),
    (e.NotifyFriendNicknameChangedHandler = {
      name: `PlayerClient.NotifyFriendNicknameChanged#1`,
      request: pn,
    }),
    (e.NotifyFriendEquippedProfileItemsChangedHandler = {
      name: `PlayerClient.NotifyFriendEquippedProfileItemsChanged#1`,
      request: mn,
    }),
    (e.NotifyNewSteamAnnouncementStateHandler = {
      name: `PlayerClient.NotifyNewSteamAnnouncementState#1`,
      request: hn,
    }),
    (e.NotifyCommunityPreferencesChangedHandler = {
      name: `PlayerClient.NotifyCommunityPreferencesChanged#1`,
      request: gn,
    }),
    (e.NotifyTextFilterWordsChangedHandler = {
      name: `PlayerClient.NotifyTextFilterWordsChanged#1`,
      request: _n,
    }),
    (e.NotifyPerFriendPreferencesChangedHandler = {
      name: `PlayerClient.NotifyPerFriendPreferencesChanged#1`,
      request: vn,
    }),
    (e.NotifyPrivacyPrivacySettingsChangedHandler = {
      name: `PlayerClient.NotifyPrivacyPrivacySettingsChanged#1`,
      request: yn,
    }));
})((xn ||= {}));
export { T as a, bn as c, Yt as i, Z as n, Q as o, q as r, xn as s, X as t };
