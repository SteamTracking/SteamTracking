/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { i as e } from "./chunk~f025431ab0.js";
import {
  $ as t,
  Ar as n,
  Cn as r,
  Ct as i,
  D as a,
  Dn as o,
  Et as s,
  F as c,
  Gn as l,
  It as u,
  K as d,
  M as f,
  Mr as p,
  O as m,
  On as h,
  Sr as g,
  T as _,
  Un as v,
  V as y,
  Yn as b,
  Zn as ee,
  _ as x,
  ar as S,
  at as C,
  c as w,
  cr as T,
  dr as E,
  fr as te,
  ft as D,
  ir as O,
  jr as ne,
  kt as re,
  lr as k,
  n as ie,
  nn as A,
  nr as ae,
  o as j,
  or as M,
  q as N,
  sr as P,
  st as oe,
  tt as se,
  u as ce,
  ur as F,
  ut as le,
  wt as ue,
  x as de,
  yr as fe,
  z as pe,
  zt as I,
} from "./chunk~d3515eca4e.js";
import {
  At as me,
  Bc as he,
  Br as ge,
  Ec as L,
  Fu as _e,
  Gl as ve,
  Hi as ye,
  Hl as be,
  Ht as xe,
  Ic as Se,
  Iu as Ce,
  Ji as we,
  Ki as Te,
  Kl as Ee,
  Lc as De,
  Ll as Oe,
  Nn as ke,
  Nu as Ae,
  Pa as je,
  Ql as Me,
  Qo as Ne,
  Qr as Pe,
  Si as R,
  Ss as Fe,
  Ti as Ie,
  Vt as Le,
  Vu as Re,
  Wc as ze,
  Wo as Be,
  Wr as Ve,
  Xa as He,
  Ya as Ue,
  Yo as We,
  Zr as Ge,
  al as Ke,
  ao as qe,
  au as Je,
  bo as Ye,
  cl as Xe,
  cr as Ze,
  dl as Qe,
  en as $e,
  eu as et,
  fi as tt,
  fl as nt,
  gl as rt,
  hu as it,
  ii as at,
  ju as ot,
  k as st,
  ml as ct,
  nl as lt,
  oo as ut,
  pl as dt,
  po as ft,
  qi as pt,
  rl as mt,
  ru as ht,
  sl as gt,
  su as _t,
  tn as vt,
  tu as yt,
  u as bt,
  ui as xt,
  un as St,
  vn as Ct,
  vo as wt,
  wi as Tt,
  xo as Et,
  xu as Dt,
  y as Ot,
  yo as kt,
  zr as At,
} from "./chunk~e464778a03.js";
import { a as z, i as B, n as jt, u as Mt } from "./chunk~0ef0cd2c00.js";
var V = e(te(), 1),
  Nt = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.bincremental || O(e.M()),
        V.Message.initialize(this, t, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            bincremental: { n: 1, br: P.readBool, bw: E.writeBool },
            friends: { n: 2, c: Pt, r: !0, q: !0 },
            max_friend_count: { n: 3, br: P.readUint32, bw: E.writeUint32 },
            active_friend_count: { n: 4, br: P.readUint32, bw: E.writeUint32 },
            friends_limit_hit: { n: 5, br: P.readBool, bw: E.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CMsgClientFriendsList`;
    }
  },
  Pt = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.ulfriendid || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            ulfriendid: {
              n: 1,
              br: P.readFixed64String,
              bw: E.writeFixed64String,
            },
            efriendrelationship: { n: 2, br: P.readUint32, bw: E.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CMsgClientFriendsList_Friend`;
    }
  },
  Ft = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.persona_state_requested || O(e.M()),
        V.Message.initialize(this, t, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            persona_state_requested: {
              n: 1,
              br: P.readUint32,
              bw: E.writeUint32,
            },
            friends: {
              n: 2,
              r: !0,
              q: !0,
              br: P.readFixed64String,
              pbr: P.readPackedFixed64String,
              bw: E.writeRepeatedFixed64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CMsgClientRequestFriendData`;
    }
  },
  It = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.persona_state || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            persona_state: { n: 1, br: P.readUint32, bw: E.writeUint32 },
            player_name: { n: 2, br: P.readString, bw: E.writeString },
            is_auto_generated_name: { n: 3, br: P.readBool, bw: E.writeBool },
            high_priority: { n: 4, br: P.readBool, bw: E.writeBool },
            persona_set_by_user: { n: 5, br: P.readBool, bw: E.writeBool },
            persona_state_flags: {
              n: 6,
              d: 0,
              br: P.readUint32,
              bw: E.writeUint32,
            },
            need_persona_response: { n: 7, br: P.readBool, bw: E.writeBool },
            is_client_idle: { n: 8, br: P.readBool, bw: E.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CMsgClientChangeStatus`;
    }
  },
  Lt = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.status_flags || O(e.M()),
        V.Message.initialize(this, t, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            status_flags: { n: 1, br: P.readUint32, bw: E.writeUint32 },
            friends: { n: 2, c: Rt, r: !0, q: !0 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CMsgClientPersonaState`;
    }
  },
  Rt = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.friendid || O(e.M()),
        V.Message.initialize(this, t, 0, -1, [71, 82], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            friendid: {
              n: 1,
              br: P.readFixed64String,
              bw: E.writeFixed64String,
            },
            persona_state: { n: 2, br: P.readUint32, bw: E.writeUint32 },
            game_played_app_id: { n: 3, br: P.readUint32, bw: E.writeUint32 },
            game_server_ip: { n: 4, br: P.readUint32, bw: E.writeUint32 },
            game_server_port: { n: 5, br: P.readUint32, bw: E.writeUint32 },
            persona_state_flags: { n: 6, br: P.readUint32, bw: E.writeUint32 },
            online_session_instances: {
              n: 7,
              br: P.readUint32,
              bw: E.writeUint32,
            },
            persona_set_by_user: { n: 10, br: P.readBool, bw: E.writeBool },
            player_name: { n: 15, br: P.readString, bw: E.writeString },
            query_port: { n: 20, br: P.readUint32, bw: E.writeUint32 },
            steamid_source: {
              n: 25,
              br: P.readFixed64String,
              bw: E.writeFixed64String,
            },
            avatar_hash: { n: 31, br: P.readBytes, bw: E.writeBytes },
            last_logoff: { n: 45, br: P.readUint32, bw: E.writeUint32 },
            last_logon: { n: 46, br: P.readUint32, bw: E.writeUint32 },
            last_seen_online: { n: 47, br: P.readUint32, bw: E.writeUint32 },
            clan_rank: { n: 50, br: P.readUint32, bw: E.writeUint32 },
            game_name: { n: 55, br: P.readString, bw: E.writeString },
            gameid: {
              n: 56,
              br: P.readFixed64String,
              bw: E.writeFixed64String,
            },
            game_data_blob: { n: 60, br: P.readBytes, bw: E.writeBytes },
            clan_data: { n: 64, c: zt },
            clan_tag: { n: 65, br: P.readString, bw: E.writeString },
            rich_presence: { n: 71, c: Bt, r: !0, q: !0 },
            broadcast_id: {
              n: 72,
              br: P.readFixed64String,
              bw: E.writeFixed64String,
            },
            game_lobby_id: {
              n: 73,
              br: P.readFixed64String,
              bw: E.writeFixed64String,
            },
            watching_broadcast_accountid: {
              n: 74,
              br: P.readUint32,
              bw: E.writeUint32,
            },
            watching_broadcast_appid: {
              n: 75,
              br: P.readUint32,
              bw: E.writeUint32,
            },
            watching_broadcast_viewers: {
              n: 76,
              br: P.readUint32,
              bw: E.writeUint32,
            },
            watching_broadcast_title: {
              n: 77,
              br: P.readString,
              bw: E.writeString,
            },
            is_community_banned: { n: 78, br: P.readBool, bw: E.writeBool },
            player_name_pending_review: {
              n: 79,
              br: P.readBool,
              bw: E.writeBool,
            },
            avatar_pending_review: { n: 80, br: P.readBool, bw: E.writeBool },
            on_steam_deck: { n: 81, br: P.readBool, bw: E.writeBool },
            other_game_data: { n: 82, c: Vt, r: !0, q: !0 },
            gaming_device_type: { n: 83, br: P.readUint32, bw: E.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CMsgClientPersonaState_Friend`;
    }
  },
  zt = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.ogg_app_id || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            ogg_app_id: { n: 1, br: P.readUint32, bw: E.writeUint32 },
            chat_group_id: {
              n: 2,
              br: P.readUint64String,
              bw: E.writeUint64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CMsgClientPersonaState_Friend_ClanData`;
    }
  },
  Bt = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.key || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            key: { n: 1, br: P.readString, bw: E.writeString },
            value: { n: 2, br: P.readString, bw: E.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CMsgClientPersonaState_Friend_KV`;
    }
  },
  Vt = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.gameid || O(e.M()),
        V.Message.initialize(this, t, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            gameid: { n: 1, br: P.readUint64String, bw: E.writeUint64String },
            rich_presence: { n: 2, c: Bt, r: !0, q: !0 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CMsgClientPersonaState_Friend_OtherGameData`;
    }
  },
  Ht = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid || O(e.M()),
        V.Message.initialize(this, t, 0, -1, [3], null));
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
              br: P.readFixed64String,
              bw: E.writeFixed64String,
            },
            groupname: { n: 2, br: P.readString, bw: E.writeString },
            steamid_friends: {
              n: 3,
              r: !0,
              q: !0,
              br: P.readFixed64String,
              pbr: P.readPackedFixed64String,
              bw: E.writeRepeatedFixed64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CMsgClientCreateFriendsGroup`;
    }
  },
  Ut = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.eresult || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            eresult: { n: 1, br: P.readUint32, bw: E.writeUint32 },
            groupid: { n: 2, br: P.readInt32, bw: E.writeInt32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CMsgClientCreateFriendsGroupResponse`;
    }
  },
  Wt = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid || O(e.M()),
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
              br: P.readFixed64String,
              bw: E.writeFixed64String,
            },
            groupid: { n: 2, br: P.readInt32, bw: E.writeInt32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CMsgClientDeleteFriendsGroup`;
    }
  },
  Gt = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.eresult || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { eresult: { n: 1, br: P.readUint32, bw: E.writeUint32 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CMsgClientDeleteFriendsGroupResponse`;
    }
  },
  Kt = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.groupid || O(e.M()),
        V.Message.initialize(this, t, 0, -1, [3, 4], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            groupid: { n: 1, br: P.readInt32, bw: E.writeInt32 },
            groupname: { n: 2, br: P.readString, bw: E.writeString },
            steamid_friends_added: {
              n: 3,
              r: !0,
              q: !0,
              br: P.readFixed64String,
              pbr: P.readPackedFixed64String,
              bw: E.writeRepeatedFixed64String,
            },
            steamid_friends_removed: {
              n: 4,
              r: !0,
              q: !0,
              br: P.readFixed64String,
              pbr: P.readPackedFixed64String,
              bw: E.writeRepeatedFixed64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CMsgClientManageFriendsGroup`;
    }
  },
  qt = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.eresult || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { eresult: { n: 1, br: P.readUint32, bw: E.writeUint32 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CMsgClientManageFriendsGroupResponse`;
    }
  },
  Jt = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.groupid || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            groupid: { n: 1, br: P.readInt32, bw: E.writeInt32 },
            steamiduser: {
              n: 2,
              br: P.readFixed64String,
              bw: E.writeFixed64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CMsgClientAddFriendToGroup`;
    }
  },
  Yt = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.eresult || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { eresult: { n: 1, br: P.readUint32, bw: E.writeUint32 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CMsgClientAddFriendToGroupResponse`;
    }
  },
  Xt = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.groupid || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            groupid: { n: 1, br: P.readInt32, bw: E.writeInt32 },
            steamiduser: {
              n: 2,
              br: P.readFixed64String,
              bw: E.writeFixed64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CMsgClientRemoveFriendFromGroup`;
    }
  },
  Zt = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.eresult || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { eresult: { n: 1, br: P.readUint32, bw: E.writeUint32 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CMsgClientRemoveFriendFromGroupResponse`;
    }
  },
  Qt = class e extends V.Message {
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
      return `CMsgClientGetEmoticonList`;
    }
  },
  $t = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.emoticons || O(e.M()),
        V.Message.initialize(this, t, 0, -1, [1, 2, 3], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            emoticons: { n: 1, c: en, r: !0, q: !0 },
            stickers: { n: 2, c: tn, r: !0, q: !0 },
            effects: { n: 3, c: nn, r: !0, q: !0 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CMsgClientEmoticonList`;
    }
  },
  en = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.name || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            name: { n: 1, br: P.readString, bw: E.writeString },
            count: { n: 2, br: P.readInt32, bw: E.writeInt32 },
            time_last_used: { n: 3, br: P.readUint32, bw: E.writeUint32 },
            use_count: { n: 4, br: P.readUint32, bw: E.writeUint32 },
            time_received: { n: 5, br: P.readUint32, bw: E.writeUint32 },
            appid: { n: 6, br: P.readUint32, bw: E.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CMsgClientEmoticonList_Emoticon`;
    }
  },
  tn = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.name || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            name: { n: 1, br: P.readString, bw: E.writeString },
            count: { n: 2, br: P.readInt32, bw: E.writeInt32 },
            time_received: { n: 3, br: P.readUint32, bw: E.writeUint32 },
            appid: { n: 4, br: P.readUint32, bw: E.writeUint32 },
            time_last_used: { n: 5, br: P.readUint32, bw: E.writeUint32 },
            use_count: { n: 6, br: P.readUint32, bw: E.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CMsgClientEmoticonList_Sticker`;
    }
  },
  nn = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.name || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            name: { n: 1, br: P.readString, bw: E.writeString },
            count: { n: 2, br: P.readInt32, bw: E.writeInt32 },
            time_received: { n: 3, br: P.readUint32, bw: E.writeUint32 },
            infinite_use: { n: 4, br: P.readBool, bw: E.writeBool },
            appid: { n: 5, br: P.readUint32, bw: E.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CMsgClientEmoticonList_Effect`;
    }
  },
  rn = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            steamid: { n: 1, br: P.readUint64String, bw: E.writeUint64String },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetRecentPlaytimeSessionsForChild_Request`;
    }
  },
  an = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.sessions || O(e.M()),
        V.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { sessions: { n: 1, c: on, r: !0, q: !0 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetRecentPlaytimeSessionsForChild_Response`;
    }
  },
  on = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.time_start || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            time_start: { n: 1, br: P.readUint32, bw: E.writeUint32 },
            time_end: { n: 2, br: P.readUint32, bw: E.writeUint32 },
            appid: { n: 3, br: P.readUint32, bw: E.writeUint32 },
            device_type: { n: 4, br: P.readUint32, bw: E.writeUint32 },
            disconnected: { n: 5, br: P.readBool, bw: E.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetRecentPlaytimeSessionsForChild_Response_PlaytimeSession`;
    }
  },
  sn = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.min_last_played || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            min_last_played: { n: 1, br: P.readUint32, bw: E.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetLastPlayedTimes_Request`;
    }
  },
  cn = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.games || O(e.M()),
        V.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { games: { n: 1, c: ln, r: !0, q: !0 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetLastPlayedTimes_Response`;
    }
  },
  ln = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: P.readInt32, bw: E.writeInt32 },
            last_playtime: { n: 2, br: P.readUint32, bw: E.writeUint32 },
            playtime_2weeks: { n: 3, br: P.readInt32, bw: E.writeInt32 },
            playtime_forever: { n: 4, br: P.readInt32, bw: E.writeInt32 },
            first_playtime: { n: 5, br: P.readUint32, bw: E.writeUint32 },
            playtime_windows_forever: {
              n: 6,
              br: P.readInt32,
              bw: E.writeInt32,
            },
            playtime_mac_forever: { n: 7, br: P.readInt32, bw: E.writeInt32 },
            playtime_linux_forever: { n: 8, br: P.readInt32, bw: E.writeInt32 },
            playtime_deck_forever: { n: 16, br: P.readInt32, bw: E.writeInt32 },
            first_windows_playtime: {
              n: 9,
              br: P.readUint32,
              bw: E.writeUint32,
            },
            first_mac_playtime: { n: 10, br: P.readUint32, bw: E.writeUint32 },
            first_linux_playtime: {
              n: 11,
              br: P.readUint32,
              bw: E.writeUint32,
            },
            first_deck_playtime: { n: 17, br: P.readUint32, bw: E.writeUint32 },
            last_windows_playtime: {
              n: 12,
              br: P.readUint32,
              bw: E.writeUint32,
            },
            last_mac_playtime: { n: 13, br: P.readUint32, bw: E.writeUint32 },
            last_linux_playtime: { n: 14, br: P.readUint32, bw: E.writeUint32 },
            last_deck_playtime: { n: 18, br: P.readUint32, bw: E.writeUint32 },
            playtime_disconnected: {
              n: 15,
              br: P.readUint32,
              bw: E.writeUint32,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetLastPlayedTimes_Response_Game`;
    }
  },
  un = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamids || O(e.M()),
        V.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            steamids: {
              n: 1,
              r: !0,
              q: !0,
              br: P.readUint64String,
              pbr: P.readPackedUint64String,
              bw: E.writeRepeatedUint64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetPlayerLinkDetails_Request`;
    }
  },
  dn = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.accounts || O(e.M()),
        V.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { accounts: { n: 1, c: fn, r: !0, q: !0 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetPlayerLinkDetails_Response`;
    }
  },
  fn = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.public_data || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            public_data: { n: 1, c: pn },
            private_data: { n: 2, c: mn },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetPlayerLinkDetails_Response_PlayerLinkDetails`;
    }
  },
  pn = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid || O(e.M()),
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
              q: !0,
              br: P.readFixed64String,
              bw: E.writeFixed64String,
            },
            visibility_state: { n: 2, br: P.readInt32, bw: E.writeInt32 },
            privacy_state: { n: 3, br: P.readInt32, bw: E.writeInt32 },
            profile_state: { n: 4, br: P.readInt32, bw: E.writeInt32 },
            ban_expires_time: { n: 7, br: P.readUint32, bw: E.writeUint32 },
            account_flags: { n: 8, br: P.readUint32, bw: E.writeUint32 },
            sha_digest_avatar: { n: 9, br: P.readBytes, bw: E.writeBytes },
            persona_name: { n: 10, br: P.readString, bw: E.writeString },
            profile_url: { n: 11, br: P.readString, bw: E.writeString },
            content_country_restricted: {
              n: 12,
              br: P.readBool,
              bw: E.writeBool,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetPlayerLinkDetails_Response_PlayerLinkDetails_AccountPublicData`;
    }
  },
  mn = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.persona_state || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            persona_state: { n: 1, br: P.readInt32, bw: E.writeInt32 },
            persona_state_flags: { n: 2, br: P.readUint32, bw: E.writeUint32 },
            time_created: { n: 3, br: P.readUint32, bw: E.writeUint32 },
            game_id: {
              n: 4,
              br: P.readFixed64String,
              bw: E.writeFixed64String,
            },
            game_server_steam_id: {
              n: 5,
              br: P.readFixed64String,
              bw: E.writeFixed64String,
            },
            game_server_ip_address: {
              n: 6,
              br: P.readUint32,
              bw: E.writeUint32,
            },
            game_server_port: { n: 7, br: P.readUint32, bw: E.writeUint32 },
            game_extra_info: { n: 8, br: P.readString, bw: E.writeString },
            account_name: { n: 9, br: P.readString, bw: E.writeString },
            lobby_steam_id: {
              n: 10,
              br: P.readFixed64String,
              bw: E.writeFixed64String,
            },
            rich_presence_kv: { n: 11, br: P.readString, bw: E.writeString },
            broadcast_session_id: {
              n: 12,
              br: P.readFixed64String,
              bw: E.writeFixed64String,
            },
            watching_broadcast_accountid: {
              n: 13,
              br: P.readUint32,
              bw: E.writeUint32,
            },
            watching_broadcast_appid: {
              n: 14,
              br: P.readUint32,
              bw: E.writeUint32,
            },
            watching_broadcast_viewers: {
              n: 15,
              br: P.readUint32,
              bw: E.writeUint32,
            },
            watching_broadcast_title: {
              n: 16,
              br: P.readString,
              bw: E.writeString,
            },
            last_logoff_time: { n: 17, br: P.readUint32, bw: E.writeUint32 },
            last_seen_online: { n: 18, br: P.readUint32, bw: E.writeUint32 },
            game_os_type: { n: 19, br: P.readInt32, bw: E.writeInt32 },
            game_device_type: { n: 20, br: P.readInt32, bw: E.writeInt32 },
            game_device_name: { n: 21, br: P.readString, bw: E.writeString },
            game_is_private: { n: 22, br: P.readBool, bw: E.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetPlayerLinkDetails_Response_PlayerLinkDetails_AccountPrivateData`;
    }
  },
  hn = class e extends V.Message {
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
      return `CPlayer_GetMutualFriendsForIncomingInvites_Request`;
    }
  },
  gn = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid || O(e.M()),
        V.Message.initialize(this, t, 0, -1, [2], null));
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
              br: P.readFixed64String,
              bw: E.writeFixed64String,
            },
            mutual_friend_account_ids: {
              n: 2,
              r: !0,
              q: !0,
              br: P.readUint32,
              pbr: P.readPackedUint32,
              bw: E.writeRepeatedUint32,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_IncomingInviteMutualFriendList`;
    }
  },
  _n = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.incoming_invite_mutual_friends_lists || O(e.M()),
        V.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            incoming_invite_mutual_friends_lists: { n: 1, c: gn, r: !0, q: !0 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetMutualFriendsForIncomingInvites_Response`;
    }
  },
  vn = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid || O(e.M()),
        V.Message.initialize(this, t, 0, -1, [4], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            steamid: { n: 1, br: P.readUint64String, bw: E.writeUint64String },
            include_appinfo: { n: 2, br: P.readBool, bw: E.writeBool },
            include_played_free_games: {
              n: 3,
              br: P.readBool,
              bw: E.writeBool,
            },
            appids_filter: {
              n: 4,
              r: !0,
              q: !0,
              br: P.readUint32,
              pbr: P.readPackedUint32,
              bw: E.writeRepeatedUint32,
            },
            include_free_sub: { n: 5, br: P.readBool, bw: E.writeBool },
            skip_unvetted_apps: {
              n: 6,
              d: !0,
              br: P.readBool,
              bw: E.writeBool,
            },
            language: { n: 7, br: P.readString, bw: E.writeString },
            include_extended_appinfo: { n: 8, br: P.readBool, bw: E.writeBool },
            include_family_licenses: { n: 9, br: P.readBool, bw: E.writeBool },
            include_all_free_games: { n: 10, br: P.readBool, bw: E.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetOwnedGames_Request`;
    }
  },
  yn = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.game_count || O(e.M()),
        V.Message.initialize(this, t, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            game_count: { n: 1, br: P.readUint32, bw: E.writeUint32 },
            games: { n: 2, c: bn, r: !0, q: !0 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetOwnedGames_Response`;
    }
  },
  bn = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || O(e.M()),
        V.Message.initialize(this, t, 0, -1, [18], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: P.readInt32, bw: E.writeInt32 },
            name: { n: 2, br: P.readString, bw: E.writeString },
            playtime_2weeks: { n: 3, br: P.readInt32, bw: E.writeInt32 },
            playtime_forever: { n: 4, br: P.readInt32, bw: E.writeInt32 },
            img_icon_url: { n: 5, br: P.readString, bw: E.writeString },
            has_community_visible_stats: {
              n: 7,
              br: P.readBool,
              bw: E.writeBool,
            },
            playtime_windows_forever: {
              n: 8,
              br: P.readInt32,
              bw: E.writeInt32,
            },
            playtime_mac_forever: { n: 9, br: P.readInt32, bw: E.writeInt32 },
            playtime_linux_forever: {
              n: 10,
              br: P.readInt32,
              bw: E.writeInt32,
            },
            playtime_deck_forever: { n: 20, br: P.readInt32, bw: E.writeInt32 },
            rtime_last_played: { n: 11, br: P.readUint32, bw: E.writeUint32 },
            capsule_filename: { n: 12, br: P.readString, bw: E.writeString },
            sort_as: { n: 13, br: P.readString, bw: E.writeString },
            has_workshop: { n: 14, br: P.readBool, bw: E.writeBool },
            has_market: { n: 15, br: P.readBool, bw: E.writeBool },
            has_dlc: { n: 16, br: P.readBool, bw: E.writeBool },
            has_leaderboards: { n: 17, br: P.readBool, bw: E.writeBool },
            content_descriptorids: {
              n: 18,
              r: !0,
              q: !0,
              br: P.readUint32,
              pbr: P.readPackedUint32,
              bw: E.writeRepeatedUint32,
            },
            playtime_disconnected: { n: 19, br: P.readInt32, bw: E.writeInt32 },
            family_shared: { n: 21, br: P.readBool, bw: E.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetOwnedGames_Response_Game`;
    }
  },
  xn = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.max_age_seconds || O(e.M()),
        V.Message.initialize(this, t, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            max_age_seconds: { n: 1, br: P.readUint32, bw: E.writeUint32 },
            ignore_appids: {
              n: 2,
              r: !0,
              q: !0,
              br: P.readUint32,
              pbr: P.readPackedUint32,
              bw: E.writeRepeatedUint32,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetPlayNext_Request`;
    }
  },
  Sn = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.last_update_time || O(e.M()),
        V.Message.initialize(this, t, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            last_update_time: { n: 1, br: P.readUint32, bw: E.writeUint32 },
            appids: {
              n: 2,
              r: !0,
              q: !0,
              br: P.readUint32,
              pbr: P.readPackedUint32,
              bw: E.writeRepeatedUint32,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetPlayNext_Response`;
    }
  },
  Cn = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.play_sessions || O(e.M()),
        V.Message.initialize(this, t, 0, -1, [3], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { play_sessions: { n: 3, c: wn, r: !0, q: !0 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_RecordDisconnectedPlaytime_Request`;
    }
  },
  wn = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: P.readUint32, bw: E.writeUint32 },
            session_time_start: { n: 2, br: P.readUint32, bw: E.writeUint32 },
            seconds: { n: 3, br: P.readUint32, bw: E.writeUint32 },
            offline: { n: 4, br: P.readBool, bw: E.writeBool },
            owner: { n: 5, br: P.readUint32, bw: E.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_RecordDisconnectedPlaytime_Request_PlayHistory`;
    }
  },
  Tn = class e extends V.Message {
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
      return `CPlayer_RecordDisconnectedPlaytime_Response`;
    }
  },
  En = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { appid: { n: 1, br: P.readUint32, bw: E.writeUint32 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetGameBadgeLevels_Request`;
    }
  },
  Dn = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.player_level || O(e.M()),
        V.Message.initialize(this, t, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            player_level: { n: 1, br: P.readUint32, bw: E.writeUint32 },
            badges: { n: 2, c: On, r: !0, q: !0 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetGameBadgeLevels_Response`;
    }
  },
  On = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.level || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            level: { n: 1, br: P.readInt32, bw: E.writeInt32 },
            series: { n: 2, br: P.readInt32, bw: E.writeInt32 },
            border_color: { n: 3, br: P.readUint32, bw: E.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetGameBadgeLevels_Response_Badge`;
    }
  },
  H = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.communityitemid || O(e.M()),
        V.Message.initialize(this, t, 0, -1, [15], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            communityitemid: {
              n: 1,
              br: P.readUint64String,
              bw: E.writeUint64String,
            },
            image_small: { n: 2, br: P.readString, bw: E.writeString },
            image_large: { n: 3, br: P.readString, bw: E.writeString },
            name: { n: 4, br: P.readString, bw: E.writeString },
            item_title: { n: 5, br: P.readString, bw: E.writeString },
            item_description: { n: 6, br: P.readString, bw: E.writeString },
            appid: { n: 7, br: P.readUint32, bw: E.writeUint32 },
            item_type: { n: 8, br: P.readUint32, bw: E.writeUint32 },
            item_class: { n: 9, br: P.readUint32, bw: E.writeUint32 },
            movie_webm: { n: 10, br: P.readString, bw: E.writeString },
            movie_mp4: { n: 11, br: P.readString, bw: E.writeString },
            movie_webm_small: { n: 13, br: P.readString, bw: E.writeString },
            movie_mp4_small: { n: 14, br: P.readString, bw: E.writeString },
            equipped_flags: { n: 12, br: P.readUint32, bw: E.writeUint32 },
            profile_colors: { n: 15, c: kn, r: !0, q: !0 },
            tiled: { n: 16, br: P.readBool, bw: E.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `ProfileItem`;
    }
  },
  kn = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.style_name || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            style_name: { n: 1, br: P.readString, bw: E.writeString },
            color: { n: 2, br: P.readString, bw: E.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `ProfileItem_ProfileColor`;
    }
  },
  An = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid || O(e.M()),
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
              br: P.readFixed64String,
              bw: E.writeFixed64String,
            },
            language: { n: 2, br: P.readString, bw: E.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetProfileBackground_Request`;
    }
  },
  jn = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.profile_background || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { profile_background: { n: 1, c: H } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetProfileBackground_Response`;
    }
  },
  Mn = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.communityitemid || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            communityitemid: {
              n: 1,
              br: P.readUint64String,
              bw: E.writeUint64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_SetProfileBackground_Request`;
    }
  },
  Nn = class e extends V.Message {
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
      return `CPlayer_SetProfileBackground_Response`;
    }
  },
  Pn = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid || O(e.M()),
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
              br: P.readFixed64String,
              bw: E.writeFixed64String,
            },
            language: { n: 2, br: P.readString, bw: E.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetMiniProfileBackground_Request`;
    }
  },
  Fn = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.profile_background || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { profile_background: { n: 1, c: H } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetMiniProfileBackground_Response`;
    }
  },
  In = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.communityitemid || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            communityitemid: {
              n: 1,
              br: P.readUint64String,
              bw: E.writeUint64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_SetMiniProfileBackground_Request`;
    }
  },
  Ln = class e extends V.Message {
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
      return `CPlayer_SetMiniProfileBackground_Response`;
    }
  },
  Rn = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid || O(e.M()),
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
              br: P.readFixed64String,
              bw: E.writeFixed64String,
            },
            language: { n: 2, br: P.readString, bw: E.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetAvatarFrame_Request`;
    }
  },
  zn = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.avatar_frame || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= { proto: e, fields: { avatar_frame: { n: 1, c: H } } }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetAvatarFrame_Response`;
    }
  },
  Bn = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.communityitemid || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            communityitemid: {
              n: 1,
              br: P.readUint64String,
              bw: E.writeUint64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_SetAvatarFrame_Request`;
    }
  },
  Vn = class e extends V.Message {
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
      return `CPlayer_SetAvatarFrame_Response`;
    }
  },
  Hn = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid || O(e.M()),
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
              br: P.readFixed64String,
              bw: E.writeFixed64String,
            },
            language: { n: 2, br: P.readString, bw: E.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetAnimatedAvatar_Request`;
    }
  },
  Un = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.avatar || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= { proto: e, fields: { avatar: { n: 1, c: H } } }), e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetAnimatedAvatar_Response`;
    }
  },
  Wn = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.communityitemid || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            communityitemid: {
              n: 1,
              br: P.readUint64String,
              bw: E.writeUint64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_SetAnimatedAvatar_Request`;
    }
  },
  Gn = class e extends V.Message {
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
      return `CPlayer_SetAnimatedAvatar_Response`;
    }
  },
  Kn = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.communityitemid || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            communityitemid: {
              n: 1,
              br: P.readUint64String,
              bw: E.writeUint64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_SetSteamDeckKeyboardSkin_Request`;
    }
  },
  qn = class e extends V.Message {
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
      return `CPlayer_SetSteamDeckKeyboardSkin_Response`;
    }
  },
  Jn = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.language || O(e.M()),
        V.Message.initialize(this, t, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            language: { n: 1, br: P.readString, bw: E.writeString },
            filters: {
              n: 2,
              r: !0,
              q: !0,
              br: P.readEnum,
              pbr: P.readPackedEnum,
              bw: E.writeRepeatedEnum,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetProfileItemsOwned_Request`;
    }
  },
  Yn = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.profile_backgrounds || O(e.M()),
        V.Message.initialize(this, t, 0, -1, [1, 2, 3, 4, 5, 6, 7], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            profile_backgrounds: { n: 1, c: H, r: !0, q: !0 },
            mini_profile_backgrounds: { n: 2, c: H, r: !0, q: !0 },
            avatar_frames: { n: 3, c: H, r: !0, q: !0 },
            animated_avatars: { n: 4, c: H, r: !0, q: !0 },
            profile_modifiers: { n: 5, c: H, r: !0, q: !0 },
            steam_deck_keyboard_skins: { n: 6, c: H, r: !0, q: !0 },
            steam_deck_startup_movies: { n: 7, c: H, r: !0, q: !0 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetProfileItemsOwned_Response`;
    }
  },
  Xn = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid || O(e.M()),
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
              br: P.readFixed64String,
              bw: E.writeFixed64String,
            },
            language: { n: 2, br: P.readString, bw: E.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetProfileItemsEquipped_Request`;
    }
  },
  Zn = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.profile_background || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            profile_background: { n: 1, c: H },
            mini_profile_background: { n: 2, c: H },
            avatar_frame: { n: 3, c: H },
            animated_avatar: { n: 4, c: H },
            profile_modifier: { n: 5, c: H },
            steam_deck_keyboard_skin: { n: 6, c: H },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetProfileItemsEquipped_Response`;
    }
  },
  Qn = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.communityitemid || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            communityitemid: {
              n: 1,
              br: P.readUint64String,
              bw: E.writeUint64String,
            },
            flags: { n: 2, br: P.readUint32, bw: E.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_SetEquippedProfileItemFlags_Request`;
    }
  },
  $n = class e extends V.Message {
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
      return `CPlayer_SetEquippedProfileItemFlags_Response`;
    }
  },
  er = class e extends V.Message {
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
      return `CPlayer_GetEmoticonList_Request`;
    }
  },
  tr = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.emoticons || O(e.M()),
        V.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { emoticons: { n: 1, c: nr, r: !0, q: !0 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetEmoticonList_Response`;
    }
  },
  nr = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.name || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            name: { n: 1, br: P.readString, bw: E.writeString },
            count: { n: 2, br: P.readInt32, bw: E.writeInt32 },
            time_last_used: { n: 3, br: P.readUint32, bw: E.writeUint32 },
            use_count: { n: 4, br: P.readUint32, bw: E.writeUint32 },
            time_received: { n: 5, br: P.readUint32, bw: E.writeUint32 },
            appid: { n: 6, br: P.readUint32, bw: E.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetEmoticonList_Response_Emoticon`;
    }
  },
  rr = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            steamid: { n: 1, br: P.readUint64String, bw: E.writeUint64String },
            badgeid: { n: 2, br: P.readInt32, bw: E.writeInt32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetCommunityBadgeProgress_Request`;
    }
  },
  ir = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.quests || O(e.M()),
        V.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { quests: { n: 1, c: ar, r: !0, q: !0 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetCommunityBadgeProgress_Response`;
    }
  },
  ar = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.questid || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            questid: { n: 1, br: P.readUint32, bw: E.writeUint32 },
            completed: { n: 2, br: P.readBool, bw: E.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetCommunityBadgeProgress_Response_Quest`;
    }
  },
  or = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: P.readUint32, bw: E.writeUint32 },
            status_text: { n: 2, br: P.readString, bw: E.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_PostStatusToFriends_Request`;
    }
  },
  sr = class e extends V.Message {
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
      return `CPlayer_PostStatusToFriends_Response`;
    }
  },
  cr = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            steamid: { n: 1, br: P.readUint64String, bw: E.writeUint64String },
            postid: { n: 2, br: P.readUint64String, bw: E.writeUint64String },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetPostedStatus_Request`;
    }
  },
  lr = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.accountid || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            accountid: { n: 1, br: P.readUint32, bw: E.writeUint32 },
            postid: { n: 2, br: P.readUint64String, bw: E.writeUint64String },
            status_text: { n: 3, br: P.readString, bw: E.writeString },
            deleted: { n: 4, br: P.readBool, bw: E.writeBool },
            appid: { n: 5, br: P.readUint32, bw: E.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetPostedStatus_Response`;
    }
  },
  ur = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.postid || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            postid: { n: 1, br: P.readUint64String, bw: E.writeUint64String },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_DeletePostedStatus_Request`;
    }
  },
  dr = class e extends V.Message {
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
      return `CPlayer_DeletePostedStatus_Response`;
    }
  },
  fr = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid || O(e.M()),
        V.Message.initialize(this, t, 0, -1, [4], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            steamid: { n: 1, br: P.readUint64String, bw: E.writeUint64String },
            language: { n: 2, br: P.readString, bw: E.writeString },
            max_achievements: { n: 3, br: P.readUint32, bw: E.writeUint32 },
            appids: {
              n: 4,
              r: !0,
              q: !0,
              br: P.readUint32,
              pbr: P.readPackedUint32,
              bw: E.writeRepeatedUint32,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetTopAchievementsForGames_Request`;
    }
  },
  pr = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.games || O(e.M()),
        V.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { games: { n: 1, c: hr, r: !0, q: !0 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetTopAchievementsForGames_Response`;
    }
  },
  mr = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.statid || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            statid: { n: 1, br: P.readUint32, bw: E.writeUint32 },
            bit: { n: 2, br: P.readUint32, bw: E.writeUint32 },
            name: { n: 3, br: P.readString, bw: E.writeString },
            desc: { n: 4, br: P.readString, bw: E.writeString },
            icon: { n: 5, br: P.readString, bw: E.writeString },
            icon_gray: { n: 6, br: P.readString, bw: E.writeString },
            hidden: { n: 7, br: P.readBool, bw: E.writeBool },
            player_percent_unlocked: {
              n: 8,
              br: P.readString,
              bw: E.writeString,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetTopAchievementsForGames_Response_Achievement`;
    }
  },
  hr = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || O(e.M()),
        V.Message.initialize(this, t, 0, -1, [3], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: P.readUint32, bw: E.writeUint32 },
            total_achievements: { n: 2, br: P.readUint32, bw: E.writeUint32 },
            achievements: { n: 3, c: mr, r: !0, q: !0 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetTopAchievementsForGames_Response_Game`;
    }
  },
  gr = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            steamid: { n: 1, br: P.readUint64String, bw: E.writeUint64String },
            appid: { n: 2, br: P.readUint32, bw: E.writeUint32 },
            sha_schema: { n: 3, br: P.readBytes, bw: E.writeBytes },
            crc_stats: { n: 4, br: P.readUint32, bw: E.writeUint32 },
            crc_schema: { n: 5, br: P.readUint32, bw: E.writeUint32 },
            app_running: { n: 6, br: P.readBool, bw: E.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetUserStats_Request`;
    }
  },
  _r = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.sha_schema || O(e.M()),
        V.Message.initialize(this, t, 0, -1, [4], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            sha_schema: { n: 1, br: P.readBytes, bw: E.writeBytes },
            crc_stats: { n: 2, br: P.readUint32, bw: E.writeUint32 },
            schema: { n: 3, br: P.readBytes, bw: E.writeBytes },
            stats: { n: 4, c: yr, r: !0, q: !0 },
            crc_schema: { n: 5, br: P.readUint32, bw: E.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetUserStats_Response`;
    }
  },
  vr = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.achievement_bit || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            achievement_bit: { n: 1, br: P.readUint32, bw: E.writeUint32 },
            unlock_time: { n: 2, br: P.readFixed32, bw: E.writeFixed32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetUserStats_Response_Unlock_Time`;
    }
  },
  yr = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.stat_id || O(e.M()),
        V.Message.initialize(this, t, 0, -1, [3], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            stat_id: { n: 1, br: P.readUint32, bw: E.writeUint32 },
            stat_value: { n: 2, br: P.readUint32, bw: E.writeUint32 },
            unlock_times: { n: 3, c: vr, r: !0, q: !0 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetUserStats_Response_Stats`;
    }
  },
  br = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid || O(e.M()),
        V.Message.initialize(this, t, 0, -1, [3], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            steamid: { n: 1, br: P.readUint64String, bw: E.writeUint64String },
            language: { n: 2, br: P.readString, bw: E.writeString },
            appids: {
              n: 3,
              r: !0,
              q: !0,
              br: P.readUint32,
              pbr: P.readPackedUint32,
              bw: E.writeRepeatedUint32,
            },
            include_unvetted_apps: { n: 4, br: P.readBool, bw: E.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetAchievementsProgress_Request`;
    }
  },
  xr = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.achievement_progress || O(e.M()),
        V.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { achievement_progress: { n: 1, c: Sr, r: !0, q: !0 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetAchievementsProgress_Response`;
    }
  },
  Sr = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: P.readUint32, bw: E.writeUint32 },
            unlocked: { n: 2, br: P.readUint32, bw: E.writeUint32 },
            total: { n: 3, br: P.readUint32, bw: E.writeUint32 },
            percentage: { n: 4, br: P.readFloat, bw: E.writeFloat },
            all_unlocked: { n: 5, br: P.readBool, bw: E.writeBool },
            cache_time: { n: 6, br: P.readUint32, bw: E.writeUint32 },
            vetted: { n: 7, br: P.readBool, bw: E.writeBool },
            groups_completed_base: {
              n: 8,
              br: P.readUint32,
              bw: E.writeUint32,
            },
            groups_total_base: { n: 9, br: P.readUint32, bw: E.writeUint32 },
            groups_completed_dlc: {
              n: 10,
              br: P.readUint32,
              bw: E.writeUint32,
            },
            groups_total_dlc: { n: 11, br: P.readUint32, bw: E.writeUint32 },
            base_game_total: { n: 12, br: P.readUint32, bw: E.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetAchievementsProgress_Response_AchievementProgress`;
    }
  },
  Cr = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid || O(e.M()),
        V.Message.initialize(this, t, 0, -1, [5], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            steamid: { n: 1, br: P.readUint64String, bw: E.writeUint64String },
            skip_unvetted_apps: {
              n: 2,
              d: !1,
              br: P.readBool,
              bw: E.writeBool,
            },
            language: { n: 3, br: P.readString, bw: E.writeString },
            include_groups_without_progress: {
              n: 4,
              d: !1,
              br: P.readBool,
              bw: E.writeBool,
            },
            appids: {
              n: 5,
              r: !0,
              q: !0,
              br: P.readUint32,
              pbr: P.readPackedUint32,
              bw: E.writeRepeatedUint32,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetGamesWithAchievementProgress_Request`;
    }
  },
  wr = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.groups || O(e.M()),
        V.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { groups: { n: 1, c: Tr, r: !0, q: !0 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetGamesWithAchievementProgress_Response`;
    }
  },
  Tr = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: P.readUint32, bw: E.writeUint32 },
            groupid: { n: 2, br: P.readUint32, bw: E.writeUint32 },
            dlcappid: { n: 3, br: P.readUint32, bw: E.writeUint32 },
            localized_name: { n: 4, br: P.readString, bw: E.writeString },
            completion_achievements: {
              n: 5,
              br: P.readUint32,
              bw: E.writeUint32,
            },
            completed_achievements: {
              n: 6,
              br: P.readUint32,
              bw: E.writeUint32,
            },
            is_achievable: { n: 7, br: P.readBool, bw: E.writeBool },
            is_completed: { n: 8, br: P.readBool, bw: E.writeBool },
            time_completed: { n: 9, br: P.readFixed32, bw: E.writeFixed32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetGamesWithAchievementProgress_Response_GroupProgress`;
    }
  },
  Er = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: P.readUint32, bw: E.writeUint32 },
            language: { n: 2, br: P.readString, bw: E.writeString },
            hash_only: { n: 3, br: P.readBool, bw: E.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetGameAchievements_Request`;
    }
  },
  Dr = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.achievements || O(e.M()),
        V.Message.initialize(this, t, 0, -1, [1, 3], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            achievements: { n: 1, c: Or, r: !0, q: !0 },
            schema_version: { n: 2, br: P.readInt32, bw: E.writeInt32 },
            groups: { n: 3, c: kr, r: !0, q: !0 },
            schema_hash: { n: 4, br: P.readUint32, bw: E.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetGameAchievements_Response`;
    }
  },
  Or = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.internal_name || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            internal_name: { n: 1, br: P.readString, bw: E.writeString },
            localized_name: { n: 2, br: P.readString, bw: E.writeString },
            localized_desc: { n: 3, br: P.readString, bw: E.writeString },
            icon: { n: 4, br: P.readString, bw: E.writeString },
            icon_gray: { n: 5, br: P.readString, bw: E.writeString },
            hidden: { n: 6, br: P.readBool, bw: E.writeBool },
            player_percent_unlocked: {
              n: 7,
              br: P.readString,
              bw: E.writeString,
            },
            internal_key: { n: 8, br: P.readUint32, bw: E.writeUint32 },
            min_progress_int: { n: 9, br: P.readInt32, bw: E.writeInt32 },
            max_progress_int: { n: 10, br: P.readInt32, bw: E.writeInt32 },
            groupid: { n: 11, br: P.readUint32, bw: E.writeUint32 },
            archived: { n: 12, br: P.readBool, bw: E.writeBool },
            progress_type: { n: 13, br: P.readEnum, bw: E.writeEnum },
            min_progress_float: { n: 14, br: P.readFloat, bw: E.writeFloat },
            max_progress_float: { n: 15, br: P.readFloat, bw: E.writeFloat },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetGameAchievements_Response_Achievement`;
    }
  },
  kr = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.groupid || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            groupid: { n: 1, br: P.readUint32, bw: E.writeUint32 },
            localized_name: { n: 2, br: P.readString, bw: E.writeString },
            dlcappid: { n: 3, br: P.readUint32, bw: E.writeUint32 },
            archived: { n: 4, br: P.readBool, bw: E.writeBool },
            developeronly: { n: 5, br: P.readBool, bw: E.writeBool },
            order: { n: 6, br: P.readUint32, bw: E.writeUint32 },
            ispublic: { n: 7, br: P.readBool, bw: E.writeBool },
            total_achievements: { n: 8, br: P.readUint32, bw: E.writeUint32 },
            completion_achievements: {
              n: 9,
              br: P.readUint32,
              bw: E.writeUint32,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetGameAchievements_Response_Group`;
    }
  },
  Ar = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            steamid: { n: 1, br: P.readUint64String, bw: E.writeUint64String },
            appid: { n: 2, br: P.readUint32, bw: E.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetUserAchievements_Request`;
    }
  },
  jr = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.achievements || O(e.M()),
        V.Message.initialize(this, t, 0, -1, [1, 4], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            achievements: { n: 1, c: Mr, r: !0, q: !0 },
            schema_version: { n: 2, br: P.readInt32, bw: E.writeInt32 },
            schema_hash: { n: 3, br: P.readUint32, bw: E.writeUint32 },
            groups: { n: 4, c: Nr, r: !0, q: !0 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetUserAchievements_Response`;
    }
  },
  Mr = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.internal_key || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            internal_key: { n: 1, br: P.readUint32, bw: E.writeUint32 },
            unlocked: { n: 2, br: P.readBool, bw: E.writeBool },
            unlock_time: { n: 3, br: P.readFixed32, bw: E.writeFixed32 },
            progress_int: { n: 4, br: P.readInt32, bw: E.writeInt32 },
            progress_float: { n: 5, br: P.readFloat, bw: E.writeFloat },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetUserAchievements_Response_Achievement`;
    }
  },
  Nr = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.groupid || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            groupid: { n: 1, br: P.readUint32, bw: E.writeUint32 },
            is_achievable: { n: 2, br: P.readBool, bw: E.writeBool },
            completed_achievements: {
              n: 3,
              br: P.readUint32,
              bw: E.writeUint32,
            },
            is_completed: { n: 4, br: P.readBool, bw: E.writeBool },
            time_completed: { n: 9, br: P.readFixed32, bw: E.writeFixed32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetUserAchievements_Response_Group`;
    }
  },
  Pr = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { appid: { n: 1, br: P.readUint32, bw: E.writeUint32 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetGlobalAchievementPercentages_Request`;
    }
  },
  Fr = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.achievements || O(e.M()),
        V.Message.initialize(this, t, 0, -1, [1, 2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            achievements: { n: 1, c: Ir, r: !0, q: !0 },
            groups: { n: 2, c: Lr, r: !0, q: !0 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetGlobalAchievementPercentages_Response`;
    }
  },
  Ir = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.internal_key || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            internal_key: { n: 1, br: P.readUint32, bw: E.writeUint32 },
            player_percent_unlocked: {
              n: 2,
              br: P.readFloat,
              bw: E.writeFloat,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetGlobalAchievementPercentages_Response_Achievement`;
    }
  },
  Lr = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.groupid || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            groupid: { n: 1, br: P.readUint32, bw: E.writeUint32 },
            player_percent_completed: {
              n: 2,
              br: P.readFloat,
              bw: E.writeFloat,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetGlobalAchievementPercentages_Response_Group`;
    }
  },
  Rr = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            steamid: { n: 1, br: P.readUint64String, bw: E.writeUint64String },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetFavoriteBadge_Request`;
    }
  },
  zr = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.has_favorite_badge || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            has_favorite_badge: { n: 1, br: P.readBool, bw: E.writeBool },
            badgeid: { n: 2, br: P.readUint32, bw: E.writeUint32 },
            communityitemid: {
              n: 3,
              br: P.readUint64String,
              bw: E.writeUint64String,
            },
            item_type: { n: 4, br: P.readUint32, bw: E.writeUint32 },
            border_color: { n: 5, br: P.readUint32, bw: E.writeUint32 },
            appid: { n: 6, br: P.readUint32, bw: E.writeUint32 },
            level: { n: 7, br: P.readUint32, bw: E.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetFavoriteBadge_Response`;
    }
  },
  Br = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.communityitemid || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            communityitemid: {
              n: 1,
              br: P.readUint64String,
              bw: E.writeUint64String,
            },
            badgeid: { n: 2, br: P.readUint32, bw: E.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_SetFavoriteBadge_Request`;
    }
  },
  Vr = class e extends V.Message {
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
      return `CPlayer_SetFavoriteBadge_Response`;
    }
  },
  Hr = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.slot || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            slot: { n: 1, br: P.readUint32, bw: E.writeUint32 },
            appid: { n: 2, br: P.readUint32, bw: E.writeUint32 },
            publishedfileid: {
              n: 3,
              br: P.readUint64String,
              bw: E.writeUint64String,
            },
            item_assetid: {
              n: 4,
              br: P.readUint64String,
              bw: E.writeUint64String,
            },
            item_contextid: {
              n: 5,
              br: P.readUint64String,
              bw: E.writeUint64String,
            },
            notes: { n: 6, br: P.readString, bw: E.writeString },
            title: { n: 7, br: P.readString, bw: E.writeString },
            accountid: { n: 8, br: P.readUint32, bw: E.writeUint32 },
            badgeid: { n: 9, br: P.readUint32, bw: E.writeUint32 },
            border_color: { n: 10, br: P.readUint32, bw: E.writeUint32 },
            item_classid: {
              n: 11,
              br: P.readUint64String,
              bw: E.writeUint64String,
            },
            item_instanceid: {
              n: 12,
              br: P.readUint64String,
              bw: E.writeUint64String,
            },
            ban_check_result: { n: 13, br: P.readEnum, bw: E.writeEnum },
            replay_year: { n: 14, br: P.readUint32, bw: E.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `ProfileCustomizationSlot`;
    }
  },
  Ur = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.customization_type || O(e.M()),
        V.Message.initialize(this, t, 0, -1, [3], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            customization_type: { n: 1, br: P.readEnum, bw: E.writeEnum },
            large: { n: 2, br: P.readBool, bw: E.writeBool },
            slots: { n: 3, c: Hr, r: !0, q: !0 },
            active: { n: 4, br: P.readBool, bw: E.writeBool },
            customization_style: { n: 5, br: P.readEnum, bw: E.writeEnum },
            purchaseid: {
              n: 6,
              br: P.readUint64String,
              bw: E.writeUint64String,
            },
            level: { n: 7, br: P.readUint32, bw: E.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `ProfileCustomization`;
    }
  },
  Wr = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.theme_id || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            theme_id: { n: 1, br: P.readString, bw: E.writeString },
            title: { n: 2, br: P.readString, bw: E.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `ProfileTheme`;
    }
  },
  Gr = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.hide_profile_awards || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            hide_profile_awards: { n: 1, br: P.readBool, bw: E.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `ProfilePreferences`;
    }
  },
  Kr = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid || O(e.M()),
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
              br: P.readFixed64String,
              bw: E.writeFixed64String,
            },
            include_inactive_customizations: {
              n: 2,
              br: P.readBool,
              bw: E.writeBool,
            },
            include_purchased_customizations: {
              n: 3,
              br: P.readBool,
              bw: E.writeBool,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetProfileCustomization_Request`;
    }
  },
  qr = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.customizations || O(e.M()),
        V.Message.initialize(this, t, 0, -1, [1, 4], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            customizations: { n: 1, c: Ur, r: !0, q: !0 },
            slots_available: { n: 2, br: P.readUint32, bw: E.writeUint32 },
            profile_theme: { n: 3, c: Wr },
            purchased_customizations: { n: 4, c: Jr, r: !0, q: !0 },
            profile_preferences: { n: 5, c: Gr },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetProfileCustomization_Response`;
    }
  },
  Jr = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.purchaseid || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            purchaseid: {
              n: 1,
              br: P.readUint64String,
              bw: E.writeUint64String,
            },
            customization_type: { n: 2, br: P.readEnum, bw: E.writeEnum },
            level: { n: 3, br: P.readUint32, bw: E.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetProfileCustomization_Response_PurchasedCustomization`;
    }
  },
  Yr = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid || O(e.M()),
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
              br: P.readFixed64String,
              bw: E.writeFixed64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetPurchasedProfileCustomizations_Request`;
    }
  },
  Xr = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.purchased_customizations || O(e.M()),
        V.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { purchased_customizations: { n: 1, c: Zr, r: !0, q: !0 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetPurchasedProfileCustomizations_Response`;
    }
  },
  Zr = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.purchaseid || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            purchaseid: {
              n: 1,
              br: P.readUint64String,
              bw: E.writeUint64String,
            },
            customization_type: { n: 2, br: P.readEnum, bw: E.writeEnum },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetPurchasedProfileCustomizations_Response_PurchasedCustomization`;
    }
  },
  Qr = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid || O(e.M()),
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
              br: P.readFixed64String,
              bw: E.writeFixed64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetPurchasedAndUpgradedProfileCustomizations_Request`;
    }
  },
  $r = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.purchased_customizations || O(e.M()),
        V.Message.initialize(this, t, 0, -1, [1, 2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            purchased_customizations: { n: 1, c: ei, r: !0, q: !0 },
            upgraded_customizations: { n: 2, c: ti, r: !0, q: !0 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetPurchasedAndUpgradedProfileCustomizations_Response`;
    }
  },
  ei = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.customization_type || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            customization_type: { n: 1, br: P.readEnum, bw: E.writeEnum },
            count: { n: 2, br: P.readUint32, bw: E.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetPurchasedAndUpgradedProfileCustomizations_Response_PurchasedCustomization`;
    }
  },
  ti = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.customization_type || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            customization_type: { n: 1, br: P.readEnum, bw: E.writeEnum },
            level: { n: 2, br: P.readUint32, bw: E.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetPurchasedAndUpgradedProfileCustomizations_Response_UpgradedCustomization`;
    }
  },
  ni = class e extends V.Message {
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
      return `CPlayer_GetProfileThemesAvailable_Request`;
    }
  },
  ri = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.profile_themes || O(e.M()),
        V.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { profile_themes: { n: 1, c: Wr, r: !0, q: !0 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetProfileThemesAvailable_Response`;
    }
  },
  ii = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.theme_id || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { theme_id: { n: 1, br: P.readString, bw: E.writeString } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_SetProfileTheme_Request`;
    }
  },
  ai = class e extends V.Message {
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
      return `CPlayer_SetProfileTheme_Response`;
    }
  },
  oi = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.profile_preferences || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { profile_preferences: { n: 1, c: Gr } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_SetProfilePreferences_Request`;
    }
  },
  si = class e extends V.Message {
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
      return `CPlayer_SetProfilePreferences_Response`;
    }
  },
  ci = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: P.readUint32, bw: E.writeUint32 },
            include_family_licenses: { n: 2, br: P.readBool, bw: E.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetFriendsGameplayInfo_Request`;
    }
  },
  li = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.your_info || O(e.M()),
        V.Message.initialize(this, t, 0, -1, [2, 3, 4, 5, 6], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            your_info: { n: 1, c: di },
            in_game: { n: 2, c: ui, r: !0, q: !0 },
            played_recently: { n: 3, c: ui, r: !0, q: !0 },
            played_ever: { n: 4, c: ui, r: !0, q: !0 },
            owns: { n: 5, c: ui, r: !0, q: !0 },
            in_wishlist: { n: 6, c: ui, r: !0, q: !0 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetFriendsGameplayInfo_Response`;
    }
  },
  ui = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid || O(e.M()),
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
              br: P.readFixed64String,
              bw: E.writeFixed64String,
            },
            minutes_played: { n: 2, br: P.readUint32, bw: E.writeUint32 },
            minutes_played_forever: {
              n: 3,
              br: P.readUint32,
              bw: E.writeUint32,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetFriendsGameplayInfo_Response_FriendsGameplayInfo`;
    }
  },
  di = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid || O(e.M()),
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
              br: P.readFixed64String,
              bw: E.writeFixed64String,
            },
            minutes_played: { n: 2, br: P.readUint32, bw: E.writeUint32 },
            minutes_played_forever: {
              n: 3,
              br: P.readUint32,
              bw: E.writeUint32,
            },
            in_wishlist: { n: 4, br: P.readBool, bw: E.writeBool },
            owned: { n: 5, br: P.readBool, bw: E.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetFriendsGameplayInfo_Response_OwnGameplayInfo`;
    }
  },
  fi = class e extends V.Message {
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
      return `CPlayer_GetTimeSSAAccepted_Request`;
    }
  },
  pi = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.time_ssa_accepted || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            time_ssa_accepted: { n: 1, br: P.readUint32, bw: E.writeUint32 },
            time_ssa_updated: { n: 2, br: P.readUint32, bw: E.writeUint32 },
            time_chinassa_accepted: {
              n: 3,
              br: P.readUint32,
              bw: E.writeUint32,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetTimeSSAAccepted_Response`;
    }
  },
  mi = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.agreement_type || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            agreement_type: { n: 1, br: P.readEnum, bw: E.writeEnum },
            time_signed_utc: { n: 2, br: P.readUint32, bw: E.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_AcceptSSA_Request`;
    }
  },
  hi = class e extends V.Message {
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
      return `CPlayer_AcceptSSA_Response`;
    }
  },
  gi = class e extends V.Message {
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
      return `CPlayer_GetNicknameList_Request`;
    }
  },
  _i = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.nicknames || O(e.M()),
        V.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { nicknames: { n: 1, c: vi, r: !0, q: !0 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetNicknameList_Response`;
    }
  },
  vi = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.accountid || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            accountid: { n: 1, br: P.readFixed32, bw: E.writeFixed32 },
            nickname: { n: 2, br: P.readString, bw: E.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetNicknameList_Response_PlayerNickname`;
    }
  },
  yi = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.accountid || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            accountid: { n: 1, br: P.readFixed32, bw: E.writeFixed32 },
            nickname: { n: 2, br: P.readString, bw: E.writeString },
            notifications_showingame: { n: 3, br: P.readEnum, bw: E.writeEnum },
            notifications_showonline: { n: 4, br: P.readEnum, bw: E.writeEnum },
            notifications_showmessages: {
              n: 5,
              br: P.readEnum,
              bw: E.writeEnum,
            },
            sounds_showingame: { n: 6, br: P.readEnum, bw: E.writeEnum },
            sounds_showonline: { n: 7, br: P.readEnum, bw: E.writeEnum },
            sounds_showmessages: { n: 8, br: P.readEnum, bw: E.writeEnum },
            notifications_sendmobile: { n: 9, br: P.readEnum, bw: E.writeEnum },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `PerFriendPreferences`;
    }
  },
  bi = class e extends V.Message {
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
      return `CPlayer_GetPerFriendPreferences_Request`;
    }
  },
  xi = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.preferences || O(e.M()),
        V.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { preferences: { n: 1, c: yi, r: !0, q: !0 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetPerFriendPreferences_Response`;
    }
  },
  Si = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.preferences || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= { proto: e, fields: { preferences: { n: 1, c: yi } } }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_SetPerFriendPreferences_Request`;
    }
  },
  Ci = class e extends V.Message {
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
      return `CPlayer_SetPerFriendPreferences_Response`;
    }
  },
  wi = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid || O(e.M()),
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
              br: P.readFixed64String,
              bw: E.writeFixed64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_AddFriend_Request`;
    }
  },
  Ti = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.invite_sent || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            invite_sent: { n: 1, br: P.readBool, bw: E.writeBool },
            friend_relationship: { n: 2, br: P.readUint32, bw: E.writeUint32 },
            result: { n: 3, br: P.readInt32, bw: E.writeInt32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_AddFriend_Response`;
    }
  },
  Ei = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid || O(e.M()),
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
              br: P.readFixed64String,
              bw: E.writeFixed64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_RemoveFriend_Request`;
    }
  },
  Di = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.friend_relationship || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            friend_relationship: { n: 1, br: P.readUint32, bw: E.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_RemoveFriend_Response`;
    }
  },
  Oi = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid || O(e.M()),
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
              br: P.readFixed64String,
              bw: E.writeFixed64String,
            },
            unignore: { n: 2, br: P.readBool, bw: E.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_IgnoreFriend_Request`;
    }
  },
  ki = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.friend_relationship || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            friend_relationship: { n: 1, br: P.readUint32, bw: E.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_IgnoreFriend_Response`;
    }
  },
  Ai = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.parenthesize_nicknames || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            parenthesize_nicknames: {
              n: 4,
              d: !1,
              br: P.readBool,
              bw: E.writeBool,
            },
            text_filter_setting: { n: 5, br: P.readEnum, bw: E.writeEnum },
            text_filter_ignore_friends: {
              n: 6,
              d: !0,
              br: P.readBool,
              bw: E.writeBool,
            },
            text_filter_words_revision: {
              n: 7,
              br: P.readUint32,
              bw: E.writeUint32,
            },
            timestamp_updated: { n: 3, br: P.readUint32, bw: E.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_CommunityPreferences`;
    }
  },
  ji = class e extends V.Message {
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
      return `CPlayer_GetCommunityPreferences_Request`;
    }
  },
  Mi = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.preferences || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            preferences: { n: 1, c: Ai },
            content_descriptor_preferences: { n: 2, c: v },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetCommunityPreferences_Response`;
    }
  },
  Ni = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.preferences || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= { proto: e, fields: { preferences: { n: 1, c: Ai } } }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_SetCommunityPreferences_Request`;
    }
  },
  Pi = class e extends V.Message {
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
      return `CPlayer_SetCommunityPreferences_Response`;
    }
  },
  Fi = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.text_filter_custom_banned_words || O(e.M()),
        V.Message.initialize(this, t, 0, -1, [1, 2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            text_filter_custom_banned_words: {
              n: 1,
              r: !0,
              q: !0,
              br: P.readString,
              bw: E.writeRepeatedString,
            },
            text_filter_custom_clean_words: {
              n: 2,
              r: !0,
              q: !0,
              br: P.readString,
              bw: E.writeRepeatedString,
            },
            text_filter_words_revision: {
              n: 3,
              br: P.readUint32,
              bw: E.writeUint32,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_TextFilterWords`;
    }
  },
  Ii = class e extends V.Message {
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
      return `CPlayer_GetTextFilterWords_Request`;
    }
  },
  Li = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.words || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= { proto: e, fields: { words: { n: 1, c: Fi } } }), e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetTextFilterWords_Response`;
    }
  },
  Ri = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.language || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { language: { n: 1, br: P.readInt32, bw: E.writeInt32 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetNewSteamAnnouncementState_Request`;
    }
  },
  zi = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.state || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            state: { n: 1, br: P.readEnum, bw: E.writeEnum },
            announcement_headline: {
              n: 2,
              br: P.readString,
              bw: E.writeString,
            },
            announcement_url: { n: 3, br: P.readString, bw: E.writeString },
            time_posted: { n: 4, br: P.readUint32, bw: E.writeUint32 },
            announcement_gid: {
              n: 5,
              br: P.readUint64String,
              bw: E.writeUint64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetNewSteamAnnouncementState_Response`;
    }
  },
  Bi = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.announcement_gid || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            announcement_gid: {
              n: 1,
              br: P.readUint64String,
              bw: E.writeUint64String,
            },
            time_posted: { n: 2, br: P.readUint32, bw: E.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_UpdateSteamAnnouncementLastRead_Request`;
    }
  },
  Vi = class e extends V.Message {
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
      return `CPlayer_UpdateSteamAnnouncementLastRead_Response`;
    }
  },
  Hi = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.privacy_state || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            privacy_state: { n: 1, br: P.readInt32, bw: E.writeInt32 },
            privacy_state_inventory: {
              n: 2,
              br: P.readInt32,
              bw: E.writeInt32,
            },
            privacy_state_gifts: { n: 3, br: P.readInt32, bw: E.writeInt32 },
            privacy_state_ownedgames: {
              n: 4,
              br: P.readInt32,
              bw: E.writeInt32,
            },
            privacy_state_playtime: { n: 5, br: P.readInt32, bw: E.writeInt32 },
            privacy_state_friendslist: {
              n: 6,
              br: P.readInt32,
              bw: E.writeInt32,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPrivacySettings`;
    }
  },
  Ui = class e extends V.Message {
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
      return `CPlayer_GetPrivacySettings_Request`;
    }
  },
  Wi = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.privacy_settings || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { privacy_settings: { n: 1, c: Hi } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetPrivacySettings_Response`;
    }
  },
  Gi = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { appid: { n: 1, br: P.readUint32, bw: E.writeUint32 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetDurationControl_Request`;
    }
  },
  Ki = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.is_enabled || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            is_enabled: { n: 1, br: P.readBool, bw: E.writeBool },
            seconds: { n: 2, br: P.readInt32, bw: E.writeInt32 },
            seconds_today: { n: 3, br: P.readInt32, bw: E.writeInt32 },
            is_steamchina_account: { n: 4, br: P.readBool, bw: E.writeBool },
            is_age_verified: { n: 5, br: P.readBool, bw: E.writeBool },
            seconds_allowed_today: {
              n: 6,
              br: P.readUint32,
              bw: E.writeUint32,
            },
            age_verification_pending: { n: 7, br: P.readBool, bw: E.writeBool },
            block_minors: { n: 8, br: P.readBool, bw: E.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetDurationControl_Response`;
    }
  },
  qi = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid || O(e.M()),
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
              br: P.readFixed64String,
              bw: E.writeFixed64String,
            },
            appid: { n: 2, br: P.readUint32, bw: E.writeUint32 },
            language: { n: 3, br: P.readString, bw: E.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetMiniprofileData_Request`;
    }
  },
  Ji = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.level || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            level: { n: 1, br: P.readUint32, bw: E.writeUint32 },
            persona_name: { n: 2, br: P.readString, bw: E.writeString },
            avatar_hash: { n: 3, br: P.readString, bw: E.writeString },
            nickname: { n: 4, br: P.readString, bw: E.writeString },
            favorite_badge: { n: 5, c: Yi },
            playtime: { n: 6, c: Xi },
            in_game: { n: 7, c: Qi },
            mini_profile_background: { n: 8, c: H },
            avatar_frame: { n: 9, c: H },
            animated_avatar: { n: 10, c: H },
            golden_profile_appid: {
              n: 11,
              br: P.readUint32,
              bw: E.writeUint32,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetMiniprofileData_Response`;
    }
  },
  Yi = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.badgeid || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            badgeid: { n: 1, br: P.readUint32, bw: E.writeUint32 },
            appid: { n: 2, br: P.readUint32, bw: E.writeUint32 },
            border_color: { n: 3, br: P.readUint32, bw: E.writeUint32 },
            level: { n: 4, br: P.readUint32, bw: E.writeUint32 },
            xp: { n: 5, br: P.readUint32, bw: E.writeUint32 },
            name: { n: 6, br: P.readString, bw: E.writeString },
            icon: { n: 7, br: P.readString, bw: E.writeString },
            game_name: { n: 8, br: P.readString, bw: E.writeString },
            completion_time: { n: 9, br: P.readUint32, bw: E.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetMiniprofileData_Response_FavoriteBadge`;
    }
  },
  Xi = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.playtime_2weeks || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            playtime_2weeks: { n: 1, br: P.readInt32, bw: E.writeInt32 },
            playtime_forever: { n: 2, br: P.readInt32, bw: E.writeInt32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetMiniprofileData_Response_Playtime`;
    }
  },
  Zi = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.key || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            key: { n: 1, br: P.readString, bw: E.writeString },
            value: { n: 2, br: P.readString, bw: E.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetMiniprofileData_Response_RichPresenceKey`;
    }
  },
  Qi = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.is_non_steam || O(e.M()),
        V.Message.initialize(this, t, 0, -1, [4], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            is_non_steam: { n: 1, br: P.readBool, bw: E.writeBool },
            name: { n: 2, br: P.readString, bw: E.writeString },
            appid: { n: 3, br: P.readUint32, bw: E.writeUint32 },
            rich_presence: { n: 4, c: Zi, r: !0, q: !0 },
            os_type: { n: 5, br: P.readInt32, bw: E.writeInt32 },
            gaming_device_type: { n: 6, br: P.readInt32, bw: E.writeInt32 },
            device_name: { n: 7, br: P.readString, bw: E.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetMiniprofileData_Response_InGame`;
    }
  },
  $i = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.games || O(e.M()),
        V.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { games: { n: 1, c: ln, r: !0, q: !0 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_LastPlayedTimes_Notification`;
    }
  },
  ea = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.accountid || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            accountid: { n: 1, br: P.readFixed32, bw: E.writeFixed32 },
            nickname: { n: 2, br: P.readString, bw: E.writeString },
            is_echo_to_self: { n: 3, br: P.readBool, bw: E.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_FriendNicknameChanged_Notification`;
    }
  },
  ta = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.accountid || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            accountid: { n: 1, br: P.readFixed32, bw: E.writeFixed32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_FriendEquippedProfileItemsChanged_Notification`;
    }
  },
  na = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.state || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            state: { n: 1, br: P.readEnum, bw: E.writeEnum },
            announcement_headline: {
              n: 2,
              br: P.readString,
              bw: E.writeString,
            },
            announcement_url: { n: 3, br: P.readString, bw: E.writeString },
            time_posted: { n: 4, br: P.readUint32, bw: E.writeUint32 },
            announcement_gid: {
              n: 5,
              br: P.readUint64String,
              bw: E.writeUint64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_NewSteamAnnouncementState_Notification`;
    }
  },
  ra = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.preferences || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            preferences: { n: 1, c: Ai },
            content_descriptor_preferences: { n: 2, c: v },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_CommunityPreferencesChanged_Notification`;
    }
  },
  ia = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.words || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= { proto: e, fields: { words: { n: 1, c: Fi } } }), e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_TextFilterWordsChanged_Notification`;
    }
  },
  aa = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.accountid || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            accountid: { n: 1, br: P.readFixed32, bw: E.writeFixed32 },
            preferences: { n: 2, c: yi },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_PerFriendPreferencesChanged_Notification`;
    }
  },
  oa = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.privacy_settings || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { privacy_settings: { n: 1, c: Hi } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_PrivacySettingsChanged_Notification`;
    }
  },
  sa;
(function (e) {
  function t(e, t, n) {
    return e.SendMsg(
      `Player.GetRecentPlaytimeSessionsForChild#1`,
      A(rn, t, n),
      an,
      { bConstMethod: !0, ePrivilege: 1, rgBrowserAPISites: [`all`] },
    );
  }
  e.GetRecentPlaytimeSessionsForChild = t;
  function n(e, t, n) {
    return e.SendMsg(`Player.GetPlayerLinkDetails#1`, A(un, t, n), dn, {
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
      A(hn, t, n),
      _n,
      { bConstMethod: !0, ePrivilege: 1 },
    );
  }
  e.GetMutualFriendsForIncomingInvites = r;
  function i(e, t, n) {
    return e.SendMsg(`Player.GetOwnedGames#1`, A(vn, t, n), yn, {
      bConstMethod: !0,
      ePrivilege: 1,
      eWebAPIKeyRequirement: 2,
      rgBrowserAPISites: [`all`],
    });
  }
  e.GetOwnedGames = i;
  function a(e, t, n) {
    return e.SendMsg(`Player.GetPlayNext#1`, A(xn, t, n), Sn, {
      bConstMethod: !0,
      ePrivilege: 1,
    });
  }
  e.GetPlayNext = a;
  function o(e, t, n) {
    return e.SendMsg(`Player.GetFriendsGameplayInfo#1`, A(ci, t, n), li, {
      bConstMethod: !0,
      ePrivilege: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  e.GetFriendsGameplayInfo = o;
  function s(e, t, n) {
    return e.SendMsg(`Player.GetGameBadgeLevels#1`, A(En, t, n), Dn, {
      bConstMethod: !0,
      ePrivilege: 1,
    });
  }
  e.GetGameBadgeLevels = s;
  function c(e, t, n) {
    return e.SendMsg(`Player.GetProfileBackground#1`, A(An, t, n), jn, {
      bConstMethod: !0,
      ePrivilege: 2,
      eWebAPIKeyRequirement: 1,
    });
  }
  e.GetProfileBackground = c;
  function l(e, t, n) {
    return e.SendMsg(`Player.SetProfileBackground#1`, A(Mn, t, n), Nn, {
      ePrivilege: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  e.SetProfileBackground = l;
  function u(e, t, n) {
    return e.SendMsg(`Player.GetMiniProfileBackground#1`, A(Pn, t, n), Fn, {
      bConstMethod: !0,
      ePrivilege: 2,
      eWebAPIKeyRequirement: 1,
    });
  }
  e.GetMiniProfileBackground = u;
  function d(e, t, n) {
    return e.SendMsg(`Player.SetMiniProfileBackground#1`, A(In, t, n), Ln, {
      ePrivilege: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  e.SetMiniProfileBackground = d;
  function f(e, t, n) {
    return e.SendMsg(`Player.GetAvatarFrame#1`, A(Rn, t, n), zn, {
      bConstMethod: !0,
      ePrivilege: 2,
      eWebAPIKeyRequirement: 1,
    });
  }
  e.GetAvatarFrame = f;
  function p(e, t, n) {
    return e.SendMsg(`Player.SetAvatarFrame#1`, A(Bn, t, n), Vn, {
      ePrivilege: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  e.SetAvatarFrame = p;
  function m(e, t, n) {
    return e.SendMsg(`Player.GetAnimatedAvatar#1`, A(Hn, t, n), Un, {
      bConstMethod: !0,
      ePrivilege: 2,
      eWebAPIKeyRequirement: 1,
    });
  }
  e.GetAnimatedAvatar = m;
  function h(e, t, n) {
    return e.SendMsg(`Player.SetAnimatedAvatar#1`, A(Wn, t, n), Gn, {
      ePrivilege: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  e.SetAnimatedAvatar = h;
  function g(e, t, n) {
    return e.SendMsg(`Player.SetSteamDeckKeyboardSkin#1`, A(Kn, t, n), qn, {
      ePrivilege: 1,
      rgBrowserAPISites: [`store`],
    });
  }
  e.SetSteamDeckKeyboardSkin = g;
  function _(e, t, n) {
    return e.SendMsg(`Player.GetProfileItemsOwned#1`, A(Jn, t, n), Yn, {
      bConstMethod: !0,
      ePrivilege: 1,
      rgBrowserAPISites: [`community`],
    });
  }
  e.GetProfileItemsOwned = _;
  function v(e, t, n) {
    return e.SendMsg(`Player.GetProfileItemsEquipped#1`, A(Xn, t, n), Zn, {
      bConstMethod: !0,
      ePrivilege: 1,
      eWebAPIKeyRequirement: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  e.GetProfileItemsEquipped = v;
  function y(e, t, n) {
    return e.SendMsg(`Player.SetEquippedProfileItemFlags#1`, A(Qn, t, n), $n, {
      ePrivilege: 1,
      rgBrowserAPISites: [`community`],
    });
  }
  e.SetEquippedProfileItemFlags = y;
  function b(e, t, n) {
    return e.SendMsg(`Player.GetEmoticonList#1`, A(er, t, n), tr, {
      bConstMethod: !0,
      ePrivilege: 1,
    });
  }
  e.GetEmoticonList = b;
  function ee(e, t, n) {
    return e.SendMsg(`Player.GetCommunityBadgeProgress#1`, A(rr, t, n), ir, {
      bConstMethod: !0,
      ePrivilege: 2,
      eWebAPIKeyRequirement: 2,
      rgBrowserAPISites: [`all`],
    });
  }
  e.GetCommunityBadgeProgress = ee;
  function x(e, t, n) {
    return e.SendMsg(`Player.GetTopAchievementsForGames#1`, A(fr, t, n), pr, {
      bConstMethod: !0,
      ePrivilege: 2,
      eWebAPIKeyRequirement: 2,
      rgBrowserAPISites: [`community`],
    });
  }
  e.GetTopAchievementsForGames = x;
  function S(e, t, n) {
    return e.SendMsg(`Player.GetAchievementsProgress#1`, A(br, t, n), xr, {
      ePrivilege: 1,
      eWebAPIKeyRequirement: 2,
      rgBrowserAPISites: [`all`],
    });
  }
  e.GetAchievementsProgress = S;
  function C(e, t, n) {
    return e.SendMsg(`Player.GetGameAchievements#1`, A(Er, t, n), Dr, {
      bConstMethod: !0,
      ePrivilege: 2,
      eWebAPIKeyRequirement: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  e.GetGameAchievements = C;
  function w(e, t, n) {
    return e.SendMsg(`Player.GetUserAchievements#1`, A(Ar, t, n), jr, {
      bConstMethod: !0,
      ePrivilege: 2,
      eWebAPIKeyRequirement: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  e.GetUserAchievements = w;
  function T(e, t, n) {
    return e.SendMsg(
      `Player.GetGlobalAchievementPercentages#1`,
      A(Pr, t, n),
      Fr,
      {
        bConstMethod: !0,
        ePrivilege: 2,
        eWebAPIKeyRequirement: 1,
        rgBrowserAPISites: [`all`],
      },
    );
  }
  e.GetGlobalAchievementPercentages = T;
  function E(e, t, n) {
    return e.SendMsg(
      `Player.GetGamesWithAchievementProgress#1`,
      A(Cr, t, n),
      wr,
      { bConstMethod: !0, ePrivilege: 2, rgBrowserAPISites: [`community`] },
    );
  }
  e.GetGamesWithAchievementProgress = E;
  function te(e, t, n) {
    return e.SendMsg(`Player.GetUserStats#1`, A(gr, t, n), _r, {
      bConstMethod: !0,
      ePrivilege: 2,
    });
  }
  e.GetUserStats = te;
  function D(e, t, n) {
    return e.SendMsg(`Player.GetFavoriteBadge#1`, A(Rr, t, n), zr, {
      bConstMethod: !0,
      ePrivilege: 2,
      eWebAPIKeyRequirement: 1,
    });
  }
  e.GetFavoriteBadge = D;
  function O(e, t, n) {
    return e.SendMsg(`Player.SetFavoriteBadge#1`, A(Br, t, n), Vr, {
      ePrivilege: 1,
      rgBrowserAPISites: [`community`],
    });
  }
  e.SetFavoriteBadge = O;
  function ne(e, t, n) {
    return e.SendMsg(`Player.GetProfileCustomization#1`, A(Kr, t, n), qr, {
      bConstMethod: !0,
      ePrivilege: 2,
      eWebAPIKeyRequirement: 1,
    });
  }
  e.GetProfileCustomization = ne;
  function re(e, t, n) {
    return e.SendMsg(
      `Player.GetPurchasedProfileCustomizations#1`,
      A(Yr, t, n),
      Xr,
      { bConstMethod: !0, ePrivilege: 2, eWebAPIKeyRequirement: 1 },
    );
  }
  e.GetPurchasedProfileCustomizations = re;
  function k(e, t, n) {
    return e.SendMsg(
      `Player.GetPurchasedAndUpgradedProfileCustomizations#1`,
      A(Qr, t, n),
      $r,
      {
        bConstMethod: !0,
        ePrivilege: 2,
        eWebAPIKeyRequirement: 1,
        rgBrowserAPISites: [`store`],
      },
    );
  }
  e.GetPurchasedAndUpgradedProfileCustomizations = k;
  function ie(e, t, n) {
    return e.SendMsg(`Player.GetProfileThemesAvailable#1`, A(ni, t, n), ri, {
      bConstMethod: !0,
      ePrivilege: 1,
    });
  }
  e.GetProfileThemesAvailable = ie;
  function ae(e, t, n) {
    return e.SendMsg(`Player.SetProfileTheme#1`, A(ii, t, n), ai, {
      ePrivilege: 1,
      rgBrowserAPISites: [`community`],
    });
  }
  e.SetProfileTheme = ae;
  function j(e, t, n) {
    return e.SendMsg(`Player.SetProfilePreferences#1`, A(oi, t, n), si, {
      ePrivilege: 1,
    });
  }
  e.SetProfilePreferences = j;
  function M(e, t, n) {
    return e.SendMsg(`Player.PostStatusToFriends#1`, A(or, t, n), sr, {
      ePrivilege: 3,
      rgBrowserAPISites: [`all`],
    });
  }
  e.PostStatusToFriends = M;
  function N(e, t, n) {
    return e.SendMsg(`Player.GetPostedStatus#1`, A(cr, t, n), lr, {
      bConstMethod: !0,
      ePrivilege: 1,
    });
  }
  e.GetPostedStatus = N;
  function P(e, t, n) {
    return e.SendMsg(`Player.DeletePostedStatus#1`, A(ur, t, n), dr, {
      ePrivilege: 1,
    });
  }
  e.DeletePostedStatus = P;
  function oe(e, t, n) {
    return e.SendMsg(`Player.ClientGetLastPlayedTimes#1`, A(sn, t, n), cn, {
      bConstMethod: !0,
      ePrivilege: 1,
      eWebAPIKeyRequirement: 1,
      rgBrowserAPISites: [`store`],
    });
  }
  e.ClientGetLastPlayedTimes = oe;
  function se(e, t, n) {
    return e.SendMsg(`Player.GetTimeSSAAccepted#1`, A(fi, t, n), pi, {
      bConstMethod: !0,
      ePrivilege: 1,
    });
  }
  e.GetTimeSSAAccepted = se;
  function ce(e, t, n) {
    return e.SendMsg(`Player.AcceptSSA#1`, A(mi, t, n), hi, { ePrivilege: 1 });
  }
  e.AcceptSSA = ce;
  function F(e, t, n) {
    return e.SendMsg(`Player.GetNicknameList#1`, A(gi, t, n), _i, {
      bConstMethod: !0,
      ePrivilege: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  e.GetNicknameList = F;
  function le(e, t, n) {
    return e.SendMsg(`Player.GetPerFriendPreferences#1`, A(bi, t, n), xi, {
      bConstMethod: !0,
      ePrivilege: 1,
    });
  }
  e.GetPerFriendPreferences = le;
  function ue(e, t, n) {
    return e.SendMsg(`Player.SetPerFriendPreferences#1`, A(Si, t, n), Ci, {
      ePrivilege: 1,
    });
  }
  e.SetPerFriendPreferences = ue;
  function de(e, t, n) {
    return e.SendMsg(`Player.AddFriend#1`, A(wi, t, n), Ti, { ePrivilege: 1 });
  }
  e.AddFriend = de;
  function fe(e, t, n) {
    return e.SendMsg(`Player.RemoveFriend#1`, A(Ei, t, n), Di, {
      ePrivilege: 1,
    });
  }
  e.RemoveFriend = fe;
  function pe(e, t, n) {
    return e.SendMsg(`Player.IgnoreFriend#1`, A(Oi, t, n), ki, {
      ePrivilege: 1,
    });
  }
  e.IgnoreFriend = pe;
  function I(e, t, n) {
    return e.SendMsg(`Player.GetCommunityPreferences#1`, A(ji, t, n), Mi, {
      ePrivilege: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  e.GetCommunityPreferences = I;
  function me(e, t, n) {
    return e.SendMsg(`Player.SetCommunityPreferences#1`, A(Ni, t, n), Pi, {
      ePrivilege: 1,
    });
  }
  e.SetCommunityPreferences = me;
  function he(e, t, n) {
    return e.SendMsg(`Player.GetTextFilterWords#1`, A(Ii, t, n), Li, {
      ePrivilege: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  e.GetTextFilterWords = he;
  function ge(e, t, n) {
    return e.SendMsg(`Player.GetNewSteamAnnouncementState#1`, A(Ri, t, n), zi, {
      bConstMethod: !0,
      ePrivilege: 1,
    });
  }
  e.GetNewSteamAnnouncementState = ge;
  function L(e, t, n) {
    return e.SendMsg(
      `Player.UpdateSteamAnnouncementLastRead#1`,
      A(Bi, t, n),
      Vi,
      { ePrivilege: 1 },
    );
  }
  e.UpdateSteamAnnouncementLastRead = L;
  function _e(e, t, n) {
    return e.SendMsg(`Player.GetPrivacySettings#1`, A(Ui, t, n), Wi, {
      ePrivilege: 1,
    });
  }
  e.GetPrivacySettings = _e;
  function ve(e, t, n) {
    return e.SendMsg(`Player.GetDurationControl#1`, A(Gi, t, n), Ki, {
      ePrivilege: 1,
    });
  }
  e.GetDurationControl = ve;
  function ye(e, t, n) {
    return e.SendMsg(`Player.RecordDisconnectedPlaytime#1`, A(Cn, t, n), Tn, {
      ePrivilege: 1,
    });
  }
  e.RecordDisconnectedPlaytime = ye;
  function be(e, t, n) {
    return e.SendMsg(`Player.GetMiniprofileData#1`, A(qi, t, n), Ji, {
      bConstMethod: !0,
      ePrivilege: 2,
      eWebAPIKeyRequirement: 1,
    });
  }
  e.GetMiniprofileData = be;
})((sa ||= {}));
var ca;
(function (e) {
  ((e.NotifyLastPlayedTimesHandler = {
    name: `PlayerClient.NotifyLastPlayedTimes#1`,
    request: $i,
  }),
    (e.NotifyFriendNicknameChangedHandler = {
      name: `PlayerClient.NotifyFriendNicknameChanged#1`,
      request: ea,
    }),
    (e.NotifyFriendEquippedProfileItemsChangedHandler = {
      name: `PlayerClient.NotifyFriendEquippedProfileItemsChanged#1`,
      request: ta,
    }),
    (e.NotifyNewSteamAnnouncementStateHandler = {
      name: `PlayerClient.NotifyNewSteamAnnouncementState#1`,
      request: na,
    }),
    (e.NotifyCommunityPreferencesChangedHandler = {
      name: `PlayerClient.NotifyCommunityPreferencesChanged#1`,
      request: ra,
    }),
    (e.NotifyTextFilterWordsChangedHandler = {
      name: `PlayerClient.NotifyTextFilterWordsChanged#1`,
      request: ia,
    }),
    (e.NotifyPerFriendPreferencesChangedHandler = {
      name: `PlayerClient.NotifyPerFriendPreferencesChanged#1`,
      request: aa,
    }),
    (e.NotifyPrivacyPrivacySettingsChangedHandler = {
      name: `PlayerClient.NotifyPrivacyPrivacySettingsChanged#1`,
      request: oa,
    }));
})((ca ||= {}));
var la = 1024,
  ua = 2048;
function da(e) {
  let t = `offline`;
  return (
    e &&
      (e.is_ingame
        ? (t = `ingame`)
        : e.m_broadcastAccountId
          ? (t = `watchingbroadcast`)
          : e.is_online && (t = `online`),
      e.is_awayOrSnooze && (t += ` awayOrSnooze`)),
    t
  );
}
var U = class {
  m_steamid;
  m_bInitialized = !1;
  m_ePersonaState = 0;
  m_unGamePlayedAppID = 0;
  m_gameid = `0`;
  m_unPersonaStateFlags = 0;
  m_strPlayerName = ``;
  m_strAvatarHash = Ee;
  m_strAccountName = ``;
  m_rtLastSeenOnline = 0;
  m_strGameExtraInfo = ``;
  m_unGameServerIP = 0;
  m_unGameServerPort = 0;
  m_game_lobby_id = ``;
  m_bPlayerNamePending = !1;
  m_bAvatarPending = !1;
  m_broadcastId = void 0;
  m_broadcastAccountId = void 0;
  m_broadcastAppId = void 0;
  m_broadcastViewerCount = void 0;
  m_strBroadcastTitle = void 0;
  m_bCommunityBanned = void 0;
  m_eGamingDeviceType = 0;
  m_mapRichPresence = N.map();
  m_bNameInitialized = !1;
  m_bStatusInitialized = !1;
  m_strProfileURL = void 0;
  constructor(e) {
    (d(this), (this.m_steamid = e));
  }
  Reset() {
    ((this.m_ePersonaState = 0),
      (this.m_unGamePlayedAppID = 0),
      (this.m_gameid = `0`),
      (this.m_strGameExtraInfo = ``),
      (this.m_unGameServerIP = 0),
      (this.m_unGameServerPort = 0),
      (this.m_game_lobby_id = ``),
      this.m_mapRichPresence.clear(),
      (this.m_broadcastId = void 0),
      (this.m_broadcastAccountId = void 0),
      (this.m_broadcastAppId = void 0),
      (this.m_broadcastViewerCount = void 0),
      (this.m_strBroadcastTitle = void 0),
      (this.m_eGamingDeviceType = 0));
  }
  GetAccountID() {
    return this.m_steamid.GetAccountID();
  }
  GetSteamIDAsString() {
    return this.m_steamid.ConvertTo64BitString();
  }
  get is_online() {
    return this.m_ePersonaState != 0 && this.m_ePersonaState != 7;
  }
  get is_ingame() {
    return (
      this.is_online && (this.m_unGamePlayedAppID != 0 || this.m_gameid != `0`)
    );
  }
  get is_watchingbroadcast() {
    return !!this.m_broadcastAccountId;
  }
  get is_in_nonsteam_game() {
    return this.m_unGamePlayedAppID == 0 && this.m_gameid != `0`;
  }
  get is_in_joinable_game() {
    return (
      this.has_joinable_game_flag ||
      this.is_in_valid_lobby ||
      this.has_server_ip
    );
  }
  get has_joinable_game_flag() {
    return !!((this.m_unPersonaStateFlags ?? 0) & 2);
  }
  get connect_string() {
    return this.m_mapRichPresence.get(`connect`);
  }
  get is_in_valid_lobby() {
    return this.m_game_lobby_id != null && this.m_game_lobby_id != `0`;
  }
  get has_server_ip() {
    return this.m_unGameServerIP != 0;
  }
  get is_awayOrSnooze() {
    return this.m_ePersonaState == 3 || this.m_ePersonaState == 4;
  }
  HasStateFlag(e) {
    return ((this.m_unPersonaStateFlags ?? 0) & e) != 0;
  }
  get last_seen_online() {
    return this.m_rtLastSeenOnline;
  }
  ClearStateOnDisconnect() {
    this.m_ePersonaState != 0 && this.Reset();
  }
  get is_golden() {
    return this.HasStateFlag(4);
  }
  GetCurrentGameName() {
    return this.m_strGameExtraInfo
      ? this.m_strGameExtraInfo
      : this.m_unGamePlayedAppID
        ? be.GetAppInfo(this.m_unGamePlayedAppID).name
        : ``;
  }
  GetCurrentGameIconURL() {
    return this.m_unGamePlayedAppID
      ? be.GetAppInfo(this.m_unGamePlayedAppID).icon_url
      : ``;
  }
  BIsAppInfoReady() {
    return (
      !this.m_unGamePlayedAppID ||
      be.GetAppInfo(this.m_unGamePlayedAppID).is_initialized
    );
  }
  HasCurrentGameRichPresence() {
    return this.m_mapRichPresence.has(`steam_display`);
  }
  HasRichPresenceForViewGameInfo() {
    return !!(
      this.m_mapRichPresence.has(`status`) ||
      this.m_mapRichPresence.has(`connect`) ||
      this.m_mapRichPresence.has(`connect_private`)
    );
  }
  GetCurrentGameRichPresence() {
    if (this.HasCurrentGameRichPresence()) {
      let e = be.GetRichPresenceLoc(this.m_unGamePlayedAppID);
      if (e) {
        let t = this.m_mapRichPresence.get(`steam_display`);
        return e.Localize(t, this.m_mapRichPresence);
      }
    } else if (this.HasStateFlag(8))
      return j(`#PersonaStateRemotePlayTogether`);
    return ``;
  }
  GetCurrentGameStatus() {
    return (
      this.GetCurrentGameRichPresence() ||
      this.m_mapRichPresence.get(`status`) ||
      ``
    );
  }
  GetOfflineStatusUpdateRate() {
    if (this.last_seen_online == 0) return 3e4;
    let e = 3600,
      t = 1e3,
      n = be.CMInterface.GetServerRTime32() - this.last_seen_online;
    return ((t *= n > 86400 ? e : n > 2 * e ? 60 : 15), t);
  }
  GetOfflineStatusTime() {
    if (this.last_seen_online == 0) return j(`#PersonaStateOffline`);
    let e = this.GetOfflineStatusUpdateRate();
    (!I.IN_MOBILE || e <= 60) && _(e);
    let t = be.CMInterface.GetServerRTime32() - this.last_seen_online;
    return t < 60
      ? j(`#PersonaStateLastSeen_JustNow`)
      : j(`#PersonaStateLastSeen`, de(t));
  }
  GetLocalizedOnlineStatus() {
    switch (this.m_ePersonaState) {
      case 0:
      case 7:
        return this.GetOfflineStatusTime();
      case 1:
        return j(`#PersonaStateOnline`);
      case 2:
        return j(`#PersonaStateBusy`);
      case 3:
        return j(`#PersonaStateAway`);
      case 4:
        return j(`#PersonaStateSnooze`);
      case 5:
        return j(`#PersonaStateLookingToTrade`);
      case 6:
        return j(`#PersonaStateLookingToPlay`);
      default:
        return ``;
    }
  }
  get has_public_party_beacon() {
    return this.m_mapRichPresence.has(`__beacon`) && this.is_ingame;
  }
  get player_group() {
    return this.m_mapRichPresence.has(`steam_player_group`)
      ? this.m_mapRichPresence.get(`steam_player_group`)
      : ``;
  }
  get player_group_size() {
    return this.m_mapRichPresence.has(`steam_player_group_size`)
      ? Number.parseInt(this.m_mapRichPresence.get(`steam_player_group_size`))
      : 0;
  }
  get online_state() {
    return this.is_online
      ? this.is_ingame
        ? `in-game`
        : this.m_broadcastAccountId
          ? `watchingbroadcast`
          : `online`
      : `offline`;
  }
  BHasAvatarSet() {
    return this.m_strAvatarHash != Ee;
  }
  get avatar_url() {
    return ve(this.m_strAvatarHash);
  }
  get avatar_url_medium() {
    return ve(this.m_strAvatarHash, `medium`);
  }
  get avatar_url_full() {
    return ve(this.m_strAvatarHash, `full`);
  }
  static SortStatusComparator(e, t, n) {
    if (t.has_public_party_beacon) {
      if (!n.has_public_party_beacon) return -1;
    } else if (n.has_public_party_beacon) return 1;
    else if (t.is_ingame) {
      if (!n.is_ingame) return -1;
      if (e) {
        if (t.is_awayOrSnooze) {
          if (!n.is_awayOrSnooze) return 1;
        } else if (n.is_awayOrSnooze) return -1;
      } else return 0;
    } else if (n.is_ingame) return 1;
    if (t.is_online) {
      if (!n.is_online) return -1;
    } else if (n.is_online) return 1;
    if (e) {
      if (t.is_awayOrSnooze) {
        if (!n.is_awayOrSnooze) return 1;
      } else if (n.is_awayOrSnooze) return -1;
    }
    return 0;
  }
  GetCommunityProfileURL() {
    return this.m_strProfileURL
      ? `${I.COMMUNITY_BASE_URL}id/${this.m_strProfileURL}/`
      : `${I.COMMUNITY_BASE_URL}profiles/${this.m_steamid.ConvertTo64BitString()}/`;
  }
};
(c([N], U.prototype, `m_bInitialized`, void 0),
  c([N], U.prototype, `m_ePersonaState`, void 0),
  c([N], U.prototype, `m_unGamePlayedAppID`, void 0),
  c([N], U.prototype, `m_gameid`, void 0),
  c([N], U.prototype, `m_unPersonaStateFlags`, void 0),
  c([N], U.prototype, `m_strPlayerName`, void 0),
  c([N], U.prototype, `m_strAvatarHash`, void 0),
  c([N], U.prototype, `m_strAccountName`, void 0),
  c([N], U.prototype, `m_rtLastSeenOnline`, void 0),
  c([N], U.prototype, `m_strGameExtraInfo`, void 0),
  c([N], U.prototype, `m_unGameServerIP`, void 0),
  c([N], U.prototype, `m_unGameServerPort`, void 0),
  c([N], U.prototype, `m_game_lobby_id`, void 0),
  c([N], U.prototype, `m_bPlayerNamePending`, void 0),
  c([N], U.prototype, `m_bAvatarPending`, void 0),
  c([N], U.prototype, `m_broadcastId`, void 0),
  c([N], U.prototype, `m_broadcastAccountId`, void 0),
  c([N], U.prototype, `m_broadcastAppId`, void 0),
  c([N], U.prototype, `m_broadcastViewerCount`, void 0),
  c([N], U.prototype, `m_strBroadcastTitle`, void 0),
  c([N], U.prototype, `m_bCommunityBanned`, void 0),
  c([N], U.prototype, `m_eGamingDeviceType`, void 0),
  c([N], U.prototype, `m_bNameInitialized`, void 0));
var fa = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.groupid || O(e.M()),
        V.Message.initialize(this, t, 0, -1, [3], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            groupid: { n: 1, br: P.readUint32, bw: E.writeUint32 },
            name: { n: 2, br: P.readString, bw: E.writeString },
            accountid_members: {
              n: 3,
              r: !0,
              q: !0,
              br: P.readUint32,
              pbr: P.readPackedUint32,
              bw: E.writeRepeatedUint32,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CFriendsListCategory`;
    }
  },
  pa = class e extends V.Message {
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
      return `CFriendsList_GetCategories_Request`;
    }
  },
  ma = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.categories || O(e.M()),
        V.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { categories: { n: 1, c: fa, r: !0, q: !0 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CFriendsList_GetCategories_Response`;
    }
  },
  ha = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.accountid || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            accountid: { n: 1, br: P.readUint32, bw: E.writeUint32 },
            clanid: { n: 2, br: P.readUint32, bw: E.writeUint32 },
            chat_group_id: {
              n: 3,
              br: P.readUint64String,
              bw: E.writeUint64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CFriendsListFavoriteEntry`;
    }
  },
  ga = class e extends V.Message {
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
      return `CFriendsList_GetFavorites_Request`;
    }
  },
  _a = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.favorites || O(e.M()),
        V.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { favorites: { n: 1, c: ha, r: !0, q: !0 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CFriendsList_GetFavorites_Response`;
    }
  },
  va = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.favorites || O(e.M()),
        V.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { favorites: { n: 1, c: ha, r: !0, q: !0 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CFriendsList_SetFavorites_Request`;
    }
  },
  ya = class e extends V.Message {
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
      return `CFriendsList_SetFavorites_Response`;
    }
  },
  ba = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.favorites || O(e.M()),
        V.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { favorites: { n: 1, c: ha, r: !0, q: !0 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CFriendsList_FavoritesChanged_Notification`;
    }
  },
  xa = class e extends V.Message {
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
      return `CFriendsList_GetFriendsList_Request`;
    }
  },
  Sa = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.friendslist || O(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= { proto: e, fields: { friendslist: { n: 1, c: Nt } } }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= T(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return F(e.M(), t, n);
    }
    static fromObject(t) {
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return S(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      k(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CFriendsList_GetFriendsList_Response`;
    }
  },
  Ca;
(function (e) {
  function t(e, t, n) {
    return e.SendMsg(`FriendsList.GetCategories#1`, A(pa, t, n), ma, {
      bConstMethod: !0,
      ePrivilege: 1,
    });
  }
  e.GetCategories = t;
  function n(e, t, n) {
    return e.SendMsg(`FriendsList.GetFriendsList#1`, A(xa, t, n), Sa, {
      bConstMethod: !0,
      ePrivilege: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  e.GetFriendsList = n;
  function r(e, t, n) {
    return e.SendMsg(`FriendsList.GetFavorites#1`, A(ga, t, n), _a, {
      bConstMethod: !0,
      ePrivilege: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  e.GetFavorites = r;
  function i(e, t, n) {
    return e.SendMsg(`FriendsList.SetFavorites#1`, A(va, t, n), ya, {
      ePrivilege: 1,
    });
  }
  e.SetFavorites = i;
})((Ca ||= {}));
var wa;
(function (e) {
  e.FavoritesChangedHandler = {
    name: `FriendsListClient.FavoritesChanged#1`,
    request: ba,
  };
})((wa ||= {}));
var W = e(p());
function Ta(e, t) {
  return t
    ? s.COMMUNITY_CDN_URL + `economy/emoticonlarge/` + e
    : s.COMMUNITY_CDN_URL + `economy/emoticon/` + e;
}
var Ea = 50,
  Da = 604800,
  G = class e {
    constructor() {
      d(this);
    }
    m_bEmoticonListRequested = !1;
    m_bInitialized = !1;
    m_rtMostRecentEmoticon = void 0;
    static sm_EmoticonRegex = RegExp(`ː([a-zA-Z0-9_\\-]+)ː`, `g`);
    static sm_UnvalidatedEmoticonRegex = RegExp(
      `(?:ː|:)([a-zA-Z0-9_\\-]+)(?:ː|:)`,
      `g`,
    );
    m_rgEmoticons = [];
    m_setEmoticonOwned = new Set();
    m_rgFlairs = [];
    m_rgRecentEmoticons = void 0;
    m_rgStickers = [];
    m_rgRecentStickers = void 0;
    m_rgEffects = [];
    m_rtLastStickerOrEffect = -(2 ** 53 - 1);
    m_emoticonTrackerCallback = null;
    m_stickerTrackerCallback = null;
    static GetEmoticonURL(e, t) {
      return Ta(e, t);
    }
    static GetEmoticonReplaceRegex() {
      return e.sm_EmoticonRegex;
    }
    static GetUnvalidatedEmoticonReplaceRegex() {
      return e.sm_UnvalidatedEmoticonRegex;
    }
    static BEmoticonFilterMatch(e, t) {
      return `:${e.name_normalized || e.name}:`.indexOf(t.toLowerCase()) !== -1;
    }
    static FilterEmoticons(t, n) {
      return !n || n === `:`
        ? t
        : t.filter((t) => e.BEmoticonFilterMatch(t, n));
    }
    static BStickerFilterMatch(e, t) {
      return e.name.toLowerCase().indexOf(t.toLowerCase()) > -1;
    }
    static FilterStickers(t, n) {
      return n ? t.filter((t) => e.BStickerFilterMatch(t, n)) : t;
    }
    SearchEmoticons(e, t = 25, n = !0) {
      this.UpdateEmoticonList();
      function r(e) {
        return e.name_normalized || e.name;
      }
      e = e.toLocaleLowerCase();
      let i = this.recent_emoticons.filter((t) => !e || r(t).startsWith(e)),
        a = this.recent_emoticons.filter((t) => !n && r(t).indexOf(e) !== -1),
        o = this.m_rgEmoticons.filter((t) => !e || r(t).startsWith(e)),
        s = this.m_rgEmoticons.filter((t) => !n && r(t).indexOf(e) !== -1),
        c = new Set(),
        l = [];
      function u(e, n, i) {
        return l.length >= t
          ? !1
          : (c.has(e) || (c.add(e), l.push({ name: r(e), recent: n, new: i })),
            !0);
      }
      function d(e, t, n) {
        for (let r of e) if (!u(r, t, n(r))) break;
      }
      return (
        d(i, !0, (e) => !(e.last_used || !e.time_received)),
        d(o, !1, () => !1),
        d(a, !0, (e) => !(e.last_used || !e.time_received)),
        d(s, !1, () => !1),
        l
      );
    }
    get is_initialized() {
      return this.m_bInitialized;
    }
    async BAwaitInitialized() {
      return (
        this.m_bInitialized ||
          (this.UpdateEmoticonList(), await t(() => this.m_bInitialized)),
        this.m_bInitialized
      );
    }
    GetTimeReceivedNewestEmoticon() {
      return (this.UpdateEmoticonList(), this.m_rtMostRecentEmoticon);
    }
    GetTimeReceivedForStickerOrEffect() {
      return this.m_rtLastStickerOrEffect;
    }
    UpdateEmoticonList() {
      this.m_bInitialized || this.RequestEmoticonList();
    }
    get emoticon_list() {
      return (this.UpdateEmoticonList(), this.m_rgEmoticons);
    }
    BHasEmoticon(e) {
      return this.m_setEmoticonOwned.has(e);
    }
    get flair_list() {
      return (this.UpdateEmoticonList(), this.m_rgFlairs);
    }
    GetStickerList() {
      return this.m_rgStickers;
    }
    GetEffectList() {
      return this.m_rgEffects;
    }
    GetFlairListByGroupID(e) {
      return this.m_rgFlairs.filter((t) => t.flairGroupID === e);
    }
    get recent_emoticons() {
      return this.m_rgRecentEmoticons ?? this.BuildRecentEmoticonList();
    }
    get recent_stickers() {
      return this.m_rgRecentStickers ?? this.BuildRecentStickerList();
    }
    SetEmoticonTrackerCallback(e) {
      this.m_emoticonTrackerCallback = e;
    }
    SetStickerTrackerCallback(e) {
      this.m_stickerTrackerCallback = e;
    }
    TrackEmoticonUsage(e, t) {
      if (!this.m_bInitialized) return;
      this.m_emoticonTrackerCallback && this.m_emoticonTrackerCallback(e, t);
      let n = new Map(),
        r = /\[emoticon\]([^[]*)/g,
        i;
      for (; (i = r.exec(e));) {
        let e = n.get(i[1]) || 0;
        n.set(i[1], e + 1);
      }
      let a = !1;
      if (n.size) {
        if (this.m_rgRecentEmoticons !== void 0)
          for (let e of this.m_rgRecentEmoticons) {
            let r = n.get(e.name);
            r !== void 0 &&
              ((e.last_used = t),
              (e.use_count = (e.use_count ?? 0) + r),
              n.delete(e.name),
              e.time_received && ((a = !0), delete e.time_received));
          }
        if (n.size)
          for (let e of this.m_rgEmoticons) {
            let r = n.get(e.name);
            r !== void 0 &&
              ((e.last_used = t),
              (e.use_count = (e.use_count ?? 0) + r),
              delete e.time_received,
              this.m_rgRecentEmoticons !== void 0 &&
                this.m_rgRecentEmoticons.push(e));
          }
        if (
          this.m_rgRecentEmoticons !== void 0 &&
          (this.BuildRecentEmoticonList(), a)
        ) {
          this.m_rtMostRecentEmoticon = void 0;
          for (let e of this.m_rgRecentEmoticons)
            !e.last_used &&
              e.time_received &&
              (!this.m_rtMostRecentEmoticon ||
                e.time_received > this.m_rtMostRecentEmoticon) &&
              (this.m_rtMostRecentEmoticon = e.time_received);
        }
      }
    }
    TrackStickerUsage(e, t) {
      if (!this.m_bInitialized) return;
      this.m_stickerTrackerCallback && this.m_stickerTrackerCallback(e, t);
      let n = this.m_rgStickers.find(({ name: t }) => t === e);
      n &&
        ((n.last_used = t),
        (n.use_count = (n.use_count ?? 0) + 1),
        delete n.time_received,
        this.BuildRecentStickerList());
    }
    RequestEmoticonList() {
      !this.m_bEmoticonListRequested &&
        this.BTransportReady() &&
        ((this.m_bEmoticonListRequested = !0),
        this.RequestEmoticonListInternal());
    }
    BuildRecentEmoticonList() {
      return (
        (this.m_rgRecentEmoticons = this.BuildRecentList(this.m_rgEmoticons)),
        this.m_rgRecentEmoticons
      );
    }
    BuildRecentStickerList() {
      return (
        (this.m_rgRecentStickers = this.BuildRecentList(this.m_rgStickers)),
        this.m_rgRecentStickers
      );
    }
    BuildRecentList(e) {
      let t = this.GetServerTime() - Da,
        n = e.filter(({ last_used: e, time_received: n }) => e || (n && n > t));
      return (
        n.sort(
          (e, t) =>
            (t.last_used || t.time_received || 0) -
            (e.last_used || e.time_received || 0),
        ),
        n.slice(0, Ea)
      );
    }
    OnEmoticonListReceived(e) {
      ((this.m_rgFlairs = []),
        (this.m_rgEmoticons = []),
        (this.m_rgRecentEmoticons = void 0),
        (this.m_rtMostRecentEmoticon = void 0));
      let t = this.GetServerTime() - Da;
      for (let n of e) {
        let e = n.name;
        if (e.startsWith(`^`)) {
          let t = e.match(new RegExp(/:(.*):/)),
            n = e.match(new RegExp(/\^(.*)\^/));
          t && n && this.m_rgFlairs.push({ name: t[1], flairGroupID: n[1] });
        } else {
          let e = n.time_received;
          (!n.last_used && e && e > t
            ? (!this.m_rtMostRecentEmoticon ||
                e > this.m_rtMostRecentEmoticon) &&
              (this.m_rtMostRecentEmoticon = e)
            : delete n.time_received,
            this.m_rgEmoticons.push(n));
        }
      }
      ((this.m_setEmoticonOwned = new Set(
        this.m_rgEmoticons.map((e) => e.name_normalized || e.name),
      )),
        (this.m_bInitialized = !0),
        (this.m_bEmoticonListRequested = !1));
    }
  };
(c([N], G.prototype, `m_bInitialized`, void 0),
  c([N], G.prototype, `m_rtMostRecentEmoticon`, void 0),
  c([N], G.prototype, `m_rtLastStickerOrEffect`, void 0),
  c([pe], G.prototype, `TrackEmoticonUsage`, null));
var Oa = e(Mt()),
  K = jt();
function ka() {
  return (0, K.jsx)(Fe, {});
}
function Aa() {
  return i() ? (0, K.jsx)(qe, {}) : (0, K.jsx)(We, {});
}
function ja(e) {
  let {
      rgSources: t,
      onIncrementalError: n,
      onError: r,
      strAltText: i,
      ref: a,
      ...o
    } = e,
    [s, c] = W.useState(0),
    l = W.useMemo(() => JSON.stringify(t), [t]),
    [u, d] = W.useState(l);
  u != l && (d(l), c(0));
  let f = W.useMemo(() => {
      let n = ``;
      return (
        t && t.length > s && (n = t[s]),
        (n ||=
          (console.warn(`MultiSourceImage created with no image src`, e, s),
          `data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=`)),
        n
      );
    }, [t, s, e]),
    p = W.useCallback(
      (e) => {
        n?.(e, t[s], s);
        let i = s + 1;
        (i >= t.length && r && r(e), i < t.length && c(i));
      },
      [s, r, n, t],
    ),
    m = W.useRef(null);
  return (
    W.useImperativeHandle(
      a,
      () => ({ imgRef: m, nSourceIndex: s, nSourceLength: t.length }),
      [m, s, t],
    ),
    W.useEffect(() => {
      let e = m.current;
      e?.complete && e.naturalWidth == 0 && (e.src = e.src);
    }, []),
    (0, K.jsx)(`img`, { ref: m, ...o, src: f, onError: p, alt: i }, u)
  );
}
var Ma = class {
    reactNodes = [];
    AppendText(e, t = !1) {
      e.length &&
        (t
          ? this.reactNodes.push(
              W.createElement(
                `span`,
                {
                  "data-copytext": ``,
                  "data-copystyle": `merge-adjacent`,
                  "bbcode-text": e,
                },
                e,
              ),
            )
          : this.reactNodes.push(e));
    }
    AppendNode(e) {
      this.reactNodes.push(e);
    }
    GetElements() {
      return this.reactNodes;
    }
  },
  Na = class {
    m_decoratedAccumulator;
    constructor(e) {
      (ae(e, `decorated accumulator cannot be null`),
        (this.m_decoratedAccumulator = e));
    }
    AppendText(e, t = !1) {
      this.m_decoratedAccumulator.AppendText(e, t);
    }
    AppendNode(e) {
      this.m_decoratedAccumulator.AppendNode(e);
    }
    GetElements() {
      return this.m_decoratedAccumulator.GetElements();
    }
  },
  Pa = class extends Na {
    constructor(e) {
      super(e);
    }
    AppendText(e) {
      let t = e,
        n = [];
      for (
        let e = t.indexOf(`
`);
        e !== -1;
        e = t.indexOf(`
`)
      )
        (n.push(t.substr(0, e)),
          n.push(W.createElement(`br`)),
          (t = t.substr(e + 1)));
      (t.length && n.push(t),
        n.forEach((e) => {
          super.AppendNode(e);
        }));
    }
  },
  Fa = class {
    m_fnAccumulatorFactory;
    m_dictComponents;
    constructor(e, t) {
      ((this.m_dictComponents =
        e instanceof Map ? e : new Map(Object.entries(e))),
        (this.m_fnAccumulatorFactory = t));
    }
    Parse(e, t, n = !0) {
      let r = Ra(e || ``, n);
      return this.Parse_BuildElements(r, t);
    }
    Parse_BuildElements(e, t) {
      let n = this.m_fnAccumulatorFactory(void 0),
        r = [],
        i = () => (r.length < 1 ? void 0 : r[r.length - 1]),
        a = this.m_dictComponents,
        o = (e) => !!(e.tag && a.get(e.tag)?.autocloses),
        s = !1,
        c = !0,
        l = (e, r) => {
          let i = r.text.toLowerCase();
          if (e && e.node.tag === i && a.get(e.node.tag)) {
            let r = a.get(e.node.tag),
              i = {
                tagname: e.node.tag,
                args: e.node.args,
                rawargs: e.node.rawargs,
              },
              o = t(r.Constructor, i, ...n.GetElements());
            ((n = e.accumulator),
              Array.isArray(o)
                ? o.forEach((e) => n.AppendNode(e))
                : n.AppendNode(o),
              (s = !!r.skipFollowingNewline),
              (c = e.bWrapTextForCopying));
          } else if (e) {
            let t = e.accumulator;
            (t.AppendText(`[` + e.node.text + `]`, !1),
              n.GetElements().forEach((e) => t.AppendNode(e)),
              t.AppendText(`[/` + r.text + `]`, !1),
              (n = t),
              (c = e.bWrapTextForCopying));
          }
        };
      for (
        e.forEach((e, t) => {
          if (e.type == 1) {
            let t = s ? e.text.replace(/^[\t\r ]*\n/g, ``) : e.text;
            (n.AppendText(t, c), (s = !1));
          } else if (e.type == 2) {
            let t = a.get(e.tag);
            if (!t) n.AppendText(`[` + e.text + `]`, r.length == 0);
            else {
              let o = i();
              if (o !== void 0) {
                let t = a.get(o.node.tag);
                t && t.autocloses && e.tag === o.node.tag && l(r.pop(), o.node);
              }
              (r.push({ accumulator: n, node: e, bWrapTextForCopying: c }),
                (n = this.m_fnAccumulatorFactory(e)),
                (s = !!t.skipInternalNewline),
                (c = t.allowWrapTextForCopying ?? !1));
            }
          } else if (e.type == 3) {
            let t = e.text.toLowerCase();
            for (; i() && i().node.tag !== t && o(i().node);) {
              let e = r.pop();
              l(e, e.node);
            }
            if (i()?.node.tag == t) {
              let t = r.pop();
              l(t, e);
            } else n.AppendText(`[/` + e.text + `]`, r.length == 0);
          }
        });
        r.length > 0;
      ) {
        let e = r.pop();
        l(e, e.node);
      }
      return n.GetElements();
    }
  };
function Ia(e, t, n = 0) {
  let { type: r, text: i = `` } = t;
  if (r == 2) {
    let t = i.indexOf(`=`),
      n = i.indexOf(` `);
    n != -1 && (t == -1 || n < t) && (t = n);
    let a,
      o,
      s = ``;
    (t > 0
      ? ((a = i.substr(0, t).toLocaleLowerCase()),
        (s = i.substr(t)),
        (o = za(s)))
      : ((o = {}), (a = i.toLocaleLowerCase())),
      e.push({ type: r, text: i, tag: a, args: o, rawargs: s }));
  } else r != 0 && e.push({ type: r, text: i });
  return { type: n, text: `` };
}
function La(e) {
  let t = ``;
  return (
    e.type == 3 ? (t = `[/`) : e.type == 2 && (t = `[`),
    { type: 1, text: t + (e.text ?? ``) }
  );
}
function Ra(e, t) {
  let n = [],
    r = { type: 0, text: `` },
    i = !1,
    a = !1,
    o = !1;
  for (let s = 0; s < e.length; s++) {
    let c = e[s];
    switch (r.type) {
      case 0:
        c == `[`
          ? ((r.type = 2), (a = !0))
          : ((r.type = 1), c == `\\` && t ? (i = !i) : (r.text += c));
        break;
      case 2:
      case 3:
        if (c == `/` && a) ((r.type = 3), (r.text = ``), (a = !1));
        else if (c == `[` && !i) ((r = Ia(n, La(r), 2)), (a = !0));
        else if (c == `]` && !i) {
          let e = r.type == 2 && r.text?.toLocaleLowerCase() == `noparse`,
            t = r.type == 3 && r.text?.toLocaleLowerCase() == `noparse`;
          (a || (o && !t)
            ? ((r = La(r)), (r.text += c))
            : e
              ? (o = !0)
              : t && (o = !1),
            (r = Ia(n, r)),
            (a = !1));
        } else
          c == `\\` && t
            ? ((r.text += c), (i = !i), (a = !1))
            : ((r.text += c), (i = !1), (a = !1));
        break;
      case 1:
        c == `[` && !i
          ? ((r = Ia(n, r, 2)), (a = !0))
          : c == `\\` && t
            ? (i && (r.text += c), (i = !i))
            : ((r.text += c), (i = !1));
    }
  }
  return (
    r.type != 0 &&
      (r.type == 2 || r.type == 3
        ? n.push(La(r))
        : n.push({ type: r.type, text: r.text ?? `` })),
    n
  );
}
function za(e) {
  if (!e || e.length < 1) return {};
  let t = {},
    n = ``,
    r = ``,
    i = 0,
    a = 0;
  e[0] == `=` && (i = 2);
  let o = !1;
  for (a++; a < e.length; a++) {
    let s = e[a],
      c = !0,
      l = !1;
    switch (i) {
      case 0:
        if (s == `=`) return {};
        if (s == ` `) continue;
        i = 1;
        break;
      case 1:
        (s != `=` && s != ` `) ||
          o ||
          (s == ` ` ? ((i = 0), (l = !0)) : (i = 2), (c = !1));
        break;
      case 2:
        s == ` `
          ? ((i = 0), (c = !1), (l = !0))
          : s == `"`
            ? ((i = 4), (c = !1))
            : (i = 3);
        break;
      case 3:
      case 4:
        ((s == ` ` && i != 4 && !o) || (s == `"` && i == 4 && !o)) &&
          ((i = 0), (c = !1), (l = !0));
    }
    if (c) {
      if (s == `\\` && !o) o = !0;
      else if (((o = !1), i == 1)) n += s;
      else if (i == 3 || i == 4) r += s;
      else throw Error(`Not expecting to accumulate buffer in state ` + i);
    }
    l && ((t[n] = r), (n = ``), (r = ``));
  }
  return (i != 0 && (t[n] = r), t);
}
var Ba = class extends Fa {
  m_renderingLanguage;
  constructor(e, t, n) {
    (super(e, t ?? (() => new Ma())),
      (this.m_renderingLanguage = typeof n == `string` ? g(n) : n));
  }
  UpdateOverrideLanguage(e) {
    this.m_renderingLanguage = e;
  }
  ParseBBCode(e, t, n = !0) {
    let r = 0,
      i = this.Parse(
        e,
        (e, n, ...i) =>
          W.createElement(
            e,
            {
              ...n,
              context: t,
              language: this.m_renderingLanguage,
              key: `bbnode_${r++}`,
            },
            ...i,
          ),
        n,
      );
    return i.length > 1
      ? W.createElement(W.Fragment, null, ...i)
      : i.length == 1
        ? i[0]
        : null;
  }
};
function Va(e) {
  if (!e) return e;
  let t = e.trim(),
    n = t
      .replace(/^[\u0000-\u0020]+/, ``)
      .replace(/[\t\n\r]/g, ``)
      .toLowerCase();
  return n.startsWith(`javascript:`) ||
    n.startsWith(`data:`) ||
    n.startsWith(`vbscript:`)
    ? ``
    : t;
}
function Ha(e, t, n, r) {
  let i = (0, W.useRef)(void 0),
    a = (0, W.useRef)(void 0),
    o = Dt();
  i.current = e;
  let [s, c] = (0, W.useState)(void 0),
    {
      include_assets: l,
      include_release: u,
      include_platforms: d,
      include_all_purchase_options: f,
      include_screenshots: p,
      include_trailers: m,
      include_ratings: h,
      include_tag_count: g,
      include_reviews: _,
      include_basic_info: v,
      include_supported_languages: y,
      include_full_description: b,
      include_included_items: ee,
      include_assets_without_overrides: x,
      apply_user_filters: S,
      include_links: C,
      include_extra_details: w,
      include_optin_registration_tags: T,
    } = n;
  if (
    ((0, W.useEffect)(() => {
      let n = {
          include_assets: l,
          include_release: u,
          include_platforms: d,
          include_all_purchase_options: f,
          include_screenshots: p,
          include_trailers: m,
          include_ratings: h,
          include_tag_count: g,
          include_reviews: _,
          include_basic_info: v,
          include_supported_languages: y,
          include_full_description: b,
          include_included_items: ee,
          include_assets_without_overrides: x,
          apply_user_filters: S,
          include_links: C,
          include_extra_details: w,
          include_optin_registration_tags: T,
        },
        E = null;
      return (
        !e ||
          e < 0 ||
          we.Get().BHasStoreItem(e, t, n) ||
          (s !== void 0 && r && r == a.current) ||
          (r !== a.current && (c(void 0), (a.current = r)),
          (E = Oa.default.CancelToken.source()),
          we
            .Get()
            .QueueStoreItemRequest(e, t, n)
            .then((t) => {
              (!E?.token.reason && i.current === e && c(t == 1), o());
            })),
        () => E?.cancel(`useStoreItemCache: unmounting`)
      );
    }, [e, t, r, s, l, u, d, f, p, m, h, g, _, v, y, b, ee, x, S, C, w, T, o]),
    !e)
  )
    return [null, 2];
  if (s === !1 || we.Get().BIsStoreItemMissing(e, t)) return [void 0, 2];
  if (!we.Get().BHasStoreItem(e, t, n)) return [void 0, 1];
  let E = we.Get().GetStoreItemWithLegacyVisibilityCheck(e, t);
  return E ? [E, 3] : [null, 2];
}
function Ua(e, t, n) {
  return Ha(e, 0, t, n);
}
function Wa(e) {
  let { text: t = ``, style: n, children: r } = e;
  if (t == null) return (0, K.jsx)(W.Fragment, { children: r });
  let i;
  if (
    ((i =
      t instanceof Array
        ? t.map((e) => (e ? e.toString() : ``)).filter((e) => e.length > 0)
            .join(`
`)
        : t.toString()),
    W.Children.count(r) == 1)
  ) {
    let e = W.Children.only(r);
    return W.cloneElement(e, { "data-copystyle": n, "data-copytext": i });
  }
  return (
    console.log(
      `Error: CopyableText must be the parent of exactly one child:\n\tcopystyle=${n} copytext=${i}`,
    ),
    (0, K.jsx)(W.Fragment, { children: r })
  );
}
function Ga(e) {
  let t = e.cloneContents(),
    n = ``,
    r = ``,
    i = !1,
    a = (t.querySelector(`[data-activechat=true]`) || t).querySelectorAll(
      `[data-copytext]`,
    ),
    o = Array.from(a).map((e) => e.getAttribute(`data-copystyle`) || `msg`);
  for (let e = 0; e < a.length; ++e) {
    let t = a[e],
      s = o[e];
    if (e + 1 < a.length && et(t, a[e + 1])) continue;
    let c = t.tagName.toLowerCase(),
      l = s.includes(`block`),
      u = s.includes(`timestamp`),
      d = s.includes(`server`),
      f = s.includes(`invite`),
      p = s.includes(`emote`),
      m = s.includes(`no-prefix`),
      h = s.includes(`no-suffix`),
      g = s.includes(`allow-embedded-newlines`),
      _ = s.includes(`block-continue`),
      v = s.includes(`merge-adjacent`),
      y = s.includes(`force-display`),
      b = s.includes(`prepend-innertext`),
      ee = s.includes(`append-innertext`),
      x = s.includes(`prepend-newline`),
      S = s.includes(`append-newline`),
      C = s.includes(`speaker`);
    if (!y) {
      let e = c.match(/img|iframe/) != null,
        n = t.querySelector(`img,iframe`) != null;
      if (!t.innerText && !e && !n) continue;
    }
    (v &&
      (e > 0 && o[e - 1].includes(`merge-adjacent`) && (m = !0),
      e + 1 < o.length && o[e + 1].includes(`merge-adjacent`) && (h = !0)),
      C && (i = !0));
    let w = ``;
    !u && !C && !d && !f && !p
      ? (i && (w += `	`),
        r.includes(`msg`) && l && (x = !0),
        r.includes(`block`) && !_ && (x = !0))
      : (n.length != 0 &&
          (w += `
`),
        (d || f) && (w += `		`));
    let T = t.getAttribute(`data-copytext`) ?? ``;
    (T.length == 0
      ? (T = t.innerText)
      : b && t.innerText.length > 0
        ? (T = `${t.innerText}${
            s.includes(`-with-newline`)
              ? `
`
              : ` `
          }${T}`)
        : ee &&
          t.innerText.length > 0 &&
          (T += `${
            s.includes(`-with-newline`)
              ? `
`
              : ` `
          }${t.innerText}`),
      T.length != 0 &&
        (x &&
          (n += `
`),
        m || (n += w),
        (n += g
          ? T
          : T.replace(
              /\n/g,
              `
` + w,
            )),
        h ||
          (n += `
`),
        S &&
          (n += `
`)),
      (r = s));
  }
  if (n.length != 0) return n;
}
function Ka(e) {
  let t = Ga(e);
  t != null && Je(t);
}
function qa(e) {
  let t = document.createRange();
  (t.selectNode(e), Ka(t));
}
var Ja = `pvP8JT4e7EA-`,
  Ya = `FcUxYTJ41iw-`,
  Xa = `CVH0kQ-5qJ4-`,
  Za = `-OdMBhmRPrM-`,
  Qa = `ht2q6zu-Yn8-`,
  $a = `kzKCSSWaRZ4-`,
  eo = `KRQYA30hbUE-`,
  to = `_1zsmA-mI3cU-`,
  no = `_4X5-n9MaD8g-`;
function ro(e, t, n = !1) {
  return `${e}economy/sticker${n ? `static` : ``}/${encodeURIComponent(t)}`;
}
var io = `_6Ymd3Ej4NCU-`,
  ao = `nnMTzvpAu6Y-`,
  oo = `plDm7MqblvA-`,
  so = `_0SYoz2hcxOY-`,
  co = `_6gRC1q99lWw-`,
  lo = `a1l1nhz8GFU-`,
  uo = `wfpm6FahiQY-`,
  fo = `G30RxXBSXck-`,
  po = `Mw7bdt52AuY-`,
  mo = `_0ZS8IEfJKto-`,
  ho = `R-BER3-p7c8-`,
  go = `nCS2TzxRijY-`,
  _o = class extends W.Component {
    constructor(e) {
      (super(e), (this.state = { activeIndex: e.initialActiveIndex || 0 }));
    }
    render() {
      let { config: e } = this.props,
        { activeIndex: t } = this.state,
        n = e[t],
        r = n ? n.renderContent() : null,
        i = e.length > 1,
        a = i
          ? ({ detail: { button: t } }) => {
              t === ye.BUMPER_LEFT
                ? this.setState({
                    activeIndex: Math.max(0, this.state.activeIndex - 1),
                  })
                : t === ye.BUMPER_RIGHT &&
                  this.setState({
                    activeIndex: Math.min(
                      e.length - 1,
                      this.state.activeIndex + 1,
                    ),
                  });
            }
          : void 0;
      return (0, K.jsxs)(R, {
        className: io,
        onButtonDown: a,
        children: [i && (0, K.jsx)(vo, { children: this.RenderTabs() }), r],
      });
    }
    RenderTabs() {
      return this.props.config.map(({ renderTab: e }, t) => {
        let n = this.state.activeIndex === t;
        return (0, K.jsx)(
          bo,
          {
            active: n,
            onClick: () => this.setState({ activeIndex: t }),
            children: e(n),
          },
          t,
        );
      });
    }
  };
function vo(e) {
  return (0, K.jsx)(R, {
    className: ao,
    "flow-children": `row`,
    children: e.children,
  });
}
function yo(e) {
  return (0, K.jsx)(`div`, { className: lo, children: e.children });
}
function bo(e) {
  let { active: t, children: n, onClick: r } = e;
  return (0, K.jsx)(R, {
    className: L(oo, t && `f-iRFuUHuSo-`),
    focusClassName: so,
    onActivate: r,
    children: (0, K.jsx)(`div`, {
      className: L(co, t && `f-iRFuUHuSo-`),
      children: n,
    }),
  });
}
function xo(e) {
  let {
      items: t,
      renderItem: n,
      onItemSelect: r,
      keyExtractor: i,
      renderEmpty: a,
    } = e,
    o = t.map((e, a) =>
      (0, K.jsx)(
        R,
        {
          className: fo,
          onActivate: () => r(t[a]),
          autoFocus: a === 0,
          focusClassName: so,
          children: n(t[a]),
        },
        i(e),
      ),
    );
  return (
    t.length === 0 && a && (o = a()),
    (0, K.jsx)(R, { "flow-children": `grid`, className: uo, children: o })
  );
}
function So(e) {
  let { title: t, onFilterChange: n, filter: r, onSubmit: i, ...a } = e;
  return (0, K.jsxs)(K.Fragment, {
    children: [
      (0, K.jsx)(yo, {
        children: (0, K.jsx)(wo, {
          title: t,
          children: (0, K.jsx)(xo, { ...a }),
        }),
      }),
      (0, K.jsx)(To, { value: r, onChange: n, onSubmit: i }),
    ],
  });
}
function Co(e) {
  let { onFilterChange: t, filter: n, sections: r, title: i } = e;
  return (0, K.jsxs)(K.Fragment, {
    children: [
      (0, K.jsxs)(yo, {
        children: [
          i && (0, K.jsx)(`div`, { className: `Zcgr0x6gQMc-`, children: i }),
          r.map(({ title: e, ...t }) =>
            (0, K.jsx)(wo, { title: e, children: (0, K.jsx)(xo, { ...t }) }, e),
          ),
        ],
      }),
      (0, K.jsx)(To, { value: n, onChange: t }),
    ],
  });
}
function wo(e) {
  return (0, K.jsxs)(`div`, {
    className: void 0,
    children: [
      (0, K.jsx)(`div`, { className: po, children: e.title }),
      (0, K.jsx)(`div`, { className: void 0, children: e.children }),
    ],
  });
}
function To(e) {
  let { value: t, onChange: n, onSubmit: r } = e;
  return (0, K.jsx)(`div`, {
    className: mo,
    children: (0, K.jsx)(Ze, {
      type: `text`,
      placeholder: j(`#AddonPicker_Search`),
      className: ho,
      value: t,
      onChange: (e) => n(e.target.value),
      onSubmit: r,
    }),
  });
}
function q(e) {
  let { className: t, ...n } = e;
  return (0, K.jsx)(`div`, { className: L(t, go), ...n });
}
var Eo = `EYdF9T-t7r0-`,
  Do = `GlOJIpYSKE4-`,
  Oo = `JQFjcVsL4SA-`,
  ko = `MHuFPh5V6r4-`,
  Ao = `Gwiqr5pL1cE-`,
  jo = `w0e9THby0ZM-`,
  Mo = `_4q--1VsTk5U-`,
  No = `_669DaDTMhYs-`,
  Po = `dohGHt1ixUc-`,
  Fo = `C9qi0C7EUeo-`,
  Io = `_3XkAznD5HIU-`,
  Lo = `VoTYjMrv1JU-`,
  J = `iiVnY9Z6ikk-`,
  Ro = `KB63E0Y-xPo-`,
  zo = `_7tqUEqEzFXI-`;
function Bo(e) {
  let { emoticon: t, large: n } = e,
    [r, i] = _e(),
    [a, o] = W.useState(null),
    s = `:${t}:`,
    c = Ta(t, n);
  return (0, K.jsxs)(K.Fragment, {
    children: [
      (0, K.jsx)(Wa, {
        text: s,
        style: `merge-adjacent`,
        children: (0, K.jsx)(`img`, {
          ...i,
          src: c,
          className: L(Oo, n ? ko : void 0),
          "data-emoticon": t,
          alt: t,
          ref: o,
        }),
      }),
      r && a && (0, K.jsx)(Vo, { target: a, emoticon: t }),
    ],
  });
}
function Vo(e) {
  let { target: t, emoticon: n } = e,
    { data: r } = Ho(n);
  return (0, K.jsx)(Uo, {
    target: t,
    title: `:${n}:`,
    subtitle: r && r.app_name ? r.app_name : void 0,
    children: (0, K.jsx)(Bo, { emoticon: n, large: !0 }),
  });
}
function Ho(e) {
  return ze({
    queryKey: [`EmoticonHover`, e],
    queryFn: async () => {
      let t = `${s.COMMUNITY_CDN_URL}economy/emoticonhoverjson/${encodeURIComponent(e)}?l=${encodeURIComponent(s.LANGUAGE)}&origin=${self.origin}`,
        n = await fetch(t);
      if (n.status != 200)
        throw `Error fetching emoticon: ${n.status} ${n.statusText}`;
      return await n.json();
    },
  });
}
var Uo = ({ target: e, title: t, subtitle: n, children: r }) =>
    (0, K.jsxs)(pt, {
      target: e,
      style: { zIndex: 1700 },
      className: Mo,
      children: [
        r,
        (0, K.jsxs)(`div`, {
          className: No,
          children: [
            (0, K.jsx)(`div`, {
              className: Po,
              children: t || (0, K.jsx)(`span`, { children: `\xA0` }),
            }),
            (0, K.jsx)(`div`, {
              className: Fo,
              children: n || (0, K.jsx)(`span`, { children: `\xA0` }),
            }),
          ],
        }),
      ],
    }),
  Wo = 1e3;
function Go(e) {
  return e.recent_emoticons;
}
function Ko(e) {
  return e.recent_stickers;
}
function qo(e) {
  return Go(e).length + Ko(e).length > 0;
}
function Jo(e) {
  let [n, r] = (0, W.useState)(e.is_initialized);
  return (
    (0, W.useEffect)(() => {
      if (!e.is_initialized) {
        e.UpdateEmoticonList();
        let n = t(
          () => e.is_initialized,
          () => r(e.is_initialized),
        );
        return () => n();
      }
      return () => {};
    }, [e]),
    n
  );
}
var Yo = B((e) => {
    let {
      emoticonStore: t,
      roomEffectSettings: n,
      strFlairGroupID: r,
      onEmoticonSelected: i,
      onRoomEffectSelected: a,
      onStickerSelected: o,
    } = e;
    Jo(t);
    let s = [];
    return (
      qo(t) &&
        s.push({
          renderTab: (e) =>
            (0, K.jsx)(`span`, {
              title: j(`#AddonPicker_RecentlyUsed`),
              className: L(J, Ro, e && void 0),
              children: (0, K.jsx)(hs, {}),
            }),
          renderContent: () =>
            (0, K.jsx)($o, {
              store: t,
              onEmoticonSelect: (e) => i(e.name),
              onStickerSelect: (e) => o(e.name),
              flairGroupID: r,
            }),
        }),
      (0, K.jsx)(tt, {
        children: (0, K.jsx)(_o, {
          config: [
            ...s,
            {
              renderTab: (e) =>
                (0, K.jsx)(`span`, {
                  title: j(`#AddonPicker_Emoticons`),
                  className: L(J, e && void 0),
                  children: (0, K.jsx)(ps, {}),
                }),
              renderContent: () =>
                (0, K.jsx)(es, {
                  store: t,
                  onItemSelect: (e) => i(e.name),
                  flairGroupID: r,
                }),
            },
            {
              renderTab: (e) =>
                (0, K.jsx)(`span`, {
                  title: j(`#AddonPicker_Stickers`),
                  className: L(J, e && void 0),
                  children: (0, K.jsx)(fs, {}),
                }),
              renderContent: () =>
                (0, K.jsx)(ns, { store: t, onItemSelect: (e) => o(e.name) }),
            },
            {
              renderTab: (e) =>
                (0, K.jsx)(`span`, {
                  title: j(`#AddonPicker_RoomEffects`),
                  className: L(J, e && void 0),
                  children: (0, K.jsx)(ms, {}),
                }),
              renderContent: () =>
                (0, K.jsx)(rs, {
                  store: t,
                  effectSettings: n,
                  onItemSelect: (e) => a(e.name),
                }),
            },
          ],
        }),
      })
    );
  }),
  Xo = class extends W.Component {
    m_disposeEmoticonStore;
    constructor(e) {
      (super(e), (this.state = { strSearchText: `` }));
      let n = this.props.emoticonStore;
      n.is_initialized ||
        (n.UpdateEmoticonList(),
        (this.m_disposeEmoticonStore = t(
          () => n.is_initialized,
          () => this.forceUpdate(),
        )));
    }
    componentWillUnmount() {
      this.m_disposeEmoticonStore && this.m_disposeEmoticonStore();
    }
    render() {
      let {
          emoticonStore: e,
          onEmoticonSelected: t,
          onStickerSelected: n,
          strFlairGroupID: r,
        } = this.props,
        i = [];
      return (
        qo(e) &&
          i.push({
            renderTab: (e) =>
              (0, K.jsx)(`span`, {
                title: j(`#AddonPicker_RecentlyUsed`),
                className: L(J, Ro, e && void 0),
                children: (0, K.jsx)(hs, {}),
              }),
            renderContent: () =>
              (0, K.jsx)($o, {
                store: e,
                onEmoticonSelect: (e) => t(e.name),
                onStickerSelect: (e) => n(e.name),
                flairGroupID: r,
              }),
          }),
        (0, K.jsx)(tt, {
          children: (0, K.jsx)(_o, {
            config: [
              ...i,
              {
                renderTab: (e) =>
                  (0, K.jsx)(`span`, {
                    title: j(`#AddonPicker_Emoticons`),
                    className: L(J, e && void 0),
                    children: (0, K.jsx)(ps, {}),
                  }),
                renderContent: () =>
                  (0, K.jsx)(es, {
                    store: e,
                    onItemSelect: (e) => t(e.name),
                    flairGroupID: r,
                  }),
              },
              {
                renderTab: (e) =>
                  (0, K.jsx)(`span`, {
                    title: j(`#AddonPicker_Stickers`),
                    className: L(J, e && void 0),
                    children: (0, K.jsx)(fs, {}),
                  }),
                renderContent: () =>
                  (0, K.jsx)(ns, { store: e, onItemSelect: (e) => n(e.name) }),
              },
            ],
          }),
        })
      );
    }
  };
Xo = c([B], Xo);
var Zo = class extends W.Component {
    m_disposeEmoticonStore;
    constructor(e) {
      (super(e), (this.state = { strSearchText: `` }));
      let n = this.props.emoticonStore;
      n.is_initialized ||
        (n.UpdateEmoticonList(),
        (this.m_disposeEmoticonStore = t(
          () => n.is_initialized,
          () => this.forceUpdate(),
        )));
    }
    componentWillUnmount() {
      this.m_disposeEmoticonStore && this.m_disposeEmoticonStore();
    }
    render() {
      return (0, K.jsx)(tt, {
        children: (0, K.jsx)(_o, {
          config: [
            {
              renderTab: () =>
                (0, K.jsx)(`span`, {
                  title: j(`#AddonPicker_Emoticons`),
                  className: J,
                  children: (0, K.jsx)(ps, {}),
                }),
              renderContent: () =>
                (0, K.jsx)(is, {
                  store: this.props.emoticonStore,
                  onItemSelect: (e) => this.props.OnSelected(e.name, !1),
                  flairGroupID: this.props.strFlairGroupID,
                }),
            },
          ],
        }),
      });
    }
  },
  Qo = class extends W.Component {
    m_disposeEmoticonStore;
    constructor(e) {
      (super(e), (this.state = { strSearchText: `` }));
      let n = this.props.emoticonStore;
      n.is_initialized ||
        (n.UpdateEmoticonList(),
        (this.m_disposeEmoticonStore = t(
          () => n.is_initialized,
          () => this.forceUpdate(),
        )));
    }
    componentWillUnmount() {
      this.m_disposeEmoticonStore && this.m_disposeEmoticonStore();
    }
    render() {
      return (0, K.jsx)(tt, {
        children: (0, K.jsx)(_o, {
          config: [
            {
              renderTab: () =>
                (0, K.jsx)(`span`, {
                  title: j(`#AddonPicker_Emoticons`),
                  className: J,
                  children: (0, K.jsx)(ps, {}),
                }),
              renderContent: () =>
                (0, K.jsx)(as, {
                  store: this.props.emoticonStore,
                  onItemSelect: (e) => this.props.OnSelected(e.name, !1),
                  flairGroupID: this.props.strFlairGroupID,
                }),
            },
          ],
        }),
      });
    }
  },
  $o = class extends W.Component {
    state = { filter: `` };
    render() {
      let { store: e, onEmoticonSelect: t, onStickerSelect: n } = this.props,
        { filter: r } = this.state,
        i = [];
      return (
        Go(e) &&
          i.push({
            title: j(`#AddonPicker_RecentEmoticons`),
            items: G.FilterEmoticons(Go(e), r),
            onItemSelect: t,
            renderItem: (e) => (0, K.jsx)(os, { emoticon: e }),
            keyExtractor: (e) => e.name,
            renderEmpty: () =>
              (0, K.jsx)(q, {
                children: r
                  ? j(`#AddonPicker_NoResults`)
                  : j(`#AddonPicker_NoRecent`, j(`#AddonPicker_Emoticons`)),
              }),
          }),
        Ko(e).length &&
          i.push({
            title: j(`#AddonPicker_RecentStickers`),
            items: G.FilterStickers(Ko(e), r),
            onItemSelect: n,
            renderItem: (e) => (0, K.jsx)(ss, { sticker: e }),
            keyExtractor: ({ name: e }) => e,
            renderEmpty: () =>
              (0, K.jsx)(q, {
                children: r
                  ? j(`#AddonPicker_NoResults`)
                  : j(`#AddonPicker_NoRecent`, j(`#AddonPicker_Stickers`)),
              }),
          }),
        (0, K.jsx)(Co, {
          onFilterChange: (e) => this.setState({ filter: e }),
          filter: r,
          sections: i,
        })
      );
    }
  },
  es = class extends W.Component {
    state = { filter: `` };
    render() {
      let { store: e, onItemSelect: t, flairGroupID: n } = this.props,
        { filter: r } = this.state,
        i = !r && n ? e.GetFlairListByGroupID(n) : e.emoticon_list,
        a = G.FilterEmoticons(i, r).slice(0, Wo);
      return (0, K.jsx)(So, {
        title: j(`#AddonPicker_Emoticons`),
        items: a,
        onItemSelect: t,
        renderItem: (e) => (0, K.jsx)(os, { emoticon: e }),
        keyExtractor: (e) => e.name,
        onFilterChange: (e) => this.setState({ filter: e }),
        filter: r,
        onSubmit: () => t(a[0]),
        renderEmpty: () =>
          r
            ? (0, K.jsx)(q, { children: j(`#AddonPicker_NoResults`) })
            : (0, K.jsx)(ts, {}),
      });
    }
  };
function ts() {
  return (0, K.jsxs)(K.Fragment, {
    children: [
      (0, K.jsx)(q, {
        children: j(`#AddonPicker_NoneOwned`, j(`#AddonPicker_Emoticons`)),
      }),
      (0, K.jsx)(q, {
        children: ce(
          `#AddonPicker_AcquireAtPointsShopOrMarket`,
          (0, K.jsx)(Ve, {
            href: `${I.STORE_BASE_URL}points/shop/c/emoticons`,
            children: j(`#AddonPicker_AcquireAtPointsShop_Link`),
          }),
          (0, K.jsx)(Ve, {
            href: `${I.COMMUNITY_BASE_URL}market`,
            children: j(`#AddonPicker_AcquireAtPointsShopOrMarket_Link`),
          }),
        ),
      }),
    ],
  });
}
var ns = class extends W.Component {
    state = { filter: `` };
    render() {
      let { store: e, onItemSelect: t } = this.props,
        { filter: n } = this.state,
        r = G.FilterStickers(e.GetStickerList(), n);
      return (0, K.jsx)(So, {
        title: j(`#EmoticonPicker_StickerHeading`),
        items: r,
        onItemSelect: t,
        renderItem: (e) => (0, K.jsx)(ss, { sticker: e }),
        keyExtractor: ({ name: e }) => e,
        onFilterChange: (e) => this.setState({ filter: e }),
        filter: n,
        onSubmit: () => t(r[0]),
        renderEmpty: () =>
          n
            ? (0, K.jsx)(q, { children: j(`#AddonPicker_NoResults`) })
            : (0, K.jsxs)(K.Fragment, {
                children: [
                  (0, K.jsx)(q, {
                    children: j(
                      `#AddonPicker_NoneOwned`,
                      j(`#AddonPicker_Stickers`),
                    ),
                  }),
                  (0, K.jsx)(q, {
                    children: ce(
                      `#AddonPicker_AcquireAtPointsShop`,
                      (0, K.jsx)(Ve, {
                        href: `${I.STORE_BASE_URL}points/shop/c/stickers`,
                        children: j(`#AddonPicker_AcquireAtPointsShop_Link`),
                      }),
                    ),
                  }),
                ],
              }),
      });
    }
  },
  rs = class extends W.Component {
    state = { filter: `` };
    render() {
      let { store: e, effectSettings: t, onItemSelect: n } = this.props,
        { filter: r } = this.state,
        i = e.GetEffectList().filter(({ name: e }) => e.indexOf(r) > -1);
      return (0, K.jsx)(So, {
        title: j(`#EmoticonPicker_EffectHeading`),
        items: i,
        onItemSelect: n,
        renderItem: (e) => (0, K.jsx)(ls, { effect: e, roomEffectSettings: t }),
        keyExtractor: ({ name: e }) => e,
        onFilterChange: (e) => this.setState({ filter: e }),
        filter: r,
        onSubmit: () => n(i[0]),
        renderEmpty: () =>
          r
            ? (0, K.jsx)(q, { children: j(`#AddonPicker_NoResults`) })
            : (0, K.jsxs)(K.Fragment, {
                children: [
                  (0, K.jsx)(q, {
                    children: j(
                      `#AddonPicker_NoneOwned`,
                      j(`#AddonPicker_RoomEffects`),
                    ),
                  }),
                  (0, K.jsx)(q, {
                    children: ce(
                      `#AddonPicker_AcquireAtPointsShop`,
                      (0, K.jsx)(Ve, {
                        href: `${I.STORE_BASE_URL}points/shop/c/chateffects`,
                        children: j(`#AddonPicker_AcquireAtPointsShop_Link`),
                      }),
                    ),
                  }),
                ],
              }),
      });
    }
  },
  is = class extends W.Component {
    state = { filter: `` };
    render() {
      let { store: e, onItemSelect: t, flairGroupID: n } = this.props,
        { filter: r } = this.state,
        i = [];
      return (
        Go(e).length &&
          i.push({
            title: j(`#AddonPicker_RecentEmoticons`),
            items: G.FilterEmoticons(Go(e), r),
            onItemSelect: t,
            renderItem: (e) => (0, K.jsx)(os, { emoticon: e }),
            keyExtractor: (e) => e.name,
            renderEmpty: () =>
              (0, K.jsx)(q, {
                children: r
                  ? j(`#AddonPicker_NoResults`)
                  : j(`#AddonPicker_NoRecent`, j(`#AddonPicker_Emoticons`)),
              }),
          }),
        (0, K.jsx)(Co, {
          onFilterChange: (e) => this.setState({ filter: e }),
          filter: r,
          sections: [
            ...i,
            {
              title: j(`#AddonPicker_AllEmoticons`),
              items: G.FilterStickers(e.emoticon_list, r).slice(0, Wo),
              onItemSelect: t,
              renderItem: (e) => (0, K.jsx)(os, { emoticon: e }),
              keyExtractor: (e) => e.name,
              renderEmpty: () =>
                r
                  ? (0, K.jsx)(q, { children: j(`#AddonPicker_NoResults`) })
                  : (0, K.jsx)(ts, {}),
            },
          ],
        })
      );
    }
  };
is = c([B], is);
var as = class extends W.Component {
  state = { filter: `` };
  render() {
    let { store: e, onItemSelect: t, flairGroupID: n } = this.props,
      { filter: r } = this.state;
    return (0, K.jsx)(Co, {
      onFilterChange: (e) => this.setState({ filter: e }),
      filter: r,
      sections: [
        {
          title: j(`#ChatEntryButton_Flair`),
          items: G.FilterStickers(e.GetFlairListByGroupID(n), r),
          onItemSelect: t,
          renderItem: (e) => (0, K.jsx)(os, { emoticon: e }),
          keyExtractor: (e) => e.name,
          renderEmpty: () =>
            r
              ? (0, K.jsx)(q, { children: j(`#AddonPicker_NoResults`) })
              : (0, K.jsx)(ts, {}),
        },
      ],
    });
  }
};
as = c([B], as);
var os = (e) => {
    let { emoticon: t, large: n } = e,
      r = !t.last_used && t.time_received;
    return (0, K.jsxs)(`div`, {
      className: zo,
      children: [
        (0, K.jsx)(Bo, { emoticon: t.name, large: n }),
        r && (0, K.jsx)(ds, {}),
      ],
    });
  },
  ss = class extends W.Component {
    state = { showHover: !1 };
    m_ref = W.createRef();
    render() {
      let { sticker: e, className: t, ...n } = this.props,
        r = ro(I.COMMUNITY_CDN_URL, e.name);
      return (0, K.jsxs)(`div`, {
        ref: this.m_ref,
        className: L(t, Ao),
        onMouseOver: () => this.setState({ showHover: !0 }),
        onFocus: () => this.setState({ showHover: !0 }),
        onMouseLeave: () => this.setState({ showHover: !1 }),
        onBlur: () => this.setState({ showHover: !1 }),
        ...n,
        children: [
          (0, K.jsx)(`img`, { style: { width: `100%` }, src: r }),
          this.state.showHover &&
            this.m_ref.current &&
            (0, K.jsx)(cs, { target: this.m_ref.current, sticker: e }),
        ],
      });
    }
  },
  cs = B((e) => {
    let {
        target: t,
        sticker: { name: n, appid: r },
      } = e,
      [i] = Ua(r, {});
    return (0, K.jsx)(Uo, {
      target: t,
      title: n,
      subtitle: i?.GetName(),
      children: (0, K.jsx)(`img`, {
        src: ro(I.COMMUNITY_CDN_URL, n),
        className: Io,
      }),
    });
  }),
  ls = class extends W.Component {
    state = { showHover: !1 };
    m_ref = W.createRef();
    render() {
      let { effect: e, roomEffectSettings: t, className: n, ...r } = this.props,
        i = t[e.name];
      return (0, K.jsxs)(`div`, {
        ref: this.m_ref,
        onMouseOver: () => this.setState({ showHover: !0 }),
        onFocus: () => this.setState({ showHover: !0 }),
        onMouseLeave: () => this.setState({ showHover: !1 }),
        onBlur: () => this.setState({ showHover: !1 }),
        className: L(n, jo),
        ...r,
        children: [
          i.renderEffectIcon(),
          this.state.showHover &&
            this.m_ref.current &&
            (0, K.jsx)(us, {
              target: this.m_ref.current,
              effect: e,
              roomEffectSettings: t,
            }),
        ],
      });
    }
  },
  us = B((e) => {
    let {
        target: t,
        effect: { name: n, appid: r },
        roomEffectSettings: i,
      } = e,
      a = i[n],
      [o] = Ua(r, {});
    return (0, K.jsx)(Uo, {
      target: t,
      title: n,
      subtitle: o?.GetName(),
      children: (0, K.jsx)(`div`, {
        className: Lo,
        children: a.renderEffectIcon(),
      }),
    });
  });
function ds() {
  return (0, K.jsx)(`div`, {
    className: Eo,
    children: (0, K.jsx)(`div`, { className: Do }),
  });
}
function fs(e) {
  return (0, K.jsxs)(`svg`, {
    xmlns: `http://www.w3.org/2000/svg`,
    viewBox: `0 0 36 36`,
    fill: `none`,
    ...e,
    children: [
      (0, K.jsx)(`path`, {
        fill: `currentColor`,
        d: `M8 4C5.79086 4 4 5.79086 4 8V27C4 29.2091 5.79086 31 8 31H13V20C13 16.134 16.134 13 20 13H31V8C31 5.79086 29.2091 4 27 4H8Z`,
      }),
      (0, K.jsx)(`path`, {
        fill: `currentColor`,
        d: `M16 20C16 17.7909 17.7909 16 20 16H31L16 31V20Z`,
      }),
      (0, K.jsx)(`path`, {
        fill: `currentColor`,
        d: `M29 24.0625V25C29 25.2671 28.9738 25.5282 28.9239 25.7806L30.8858 26.1688C30.9609 25.7892 31 25.3982 31 25V24.0625H29Z`,
      }),
      (0, K.jsx)(`path`, {
        fill: `currentColor`,
        d: `M28.3263 27.2225C28.0342 27.6587 27.6587 28.0342 27.2225 28.3263L28.3351 29.9882C28.9885 29.5507 29.5507 28.9885 29.9882 28.3351L28.3263 27.2225Z`,
      }),
      (0, K.jsx)(`path`, {
        fill: `currentColor`,
        d: `M21 29H22.1875V31H19L21 29Z`,
      }),
      (0, K.jsx)(`path`, {
        fill: `currentColor`,
        d: `M24.0625 29H25C25.2671 29 25.5282 28.9738 25.7806 28.9239L26.1688 30.8858C25.7892 30.9609 25.3982 31 25 31H24.0625V29Z`,
      }),
      (0, K.jsx)(`path`, {
        fill: `currentColor`,
        d: `M29 22.1875V21L31 19V22.1875H29Z`,
      }),
    ],
  });
}
function ps(e) {
  return (0, K.jsx)(`svg`, {
    xmlns: `http://www.w3.org/2000/svg`,
    viewBox: `0 0 36 36`,
    fill: `none`,
    ...e,
    children: (0, K.jsx)(`path`, {
      fill: `currentColor`,
      fillRule: `evenodd`,
      clipRule: `evenodd`,
      d: `M18 3C15.0333 3 12.1332 3.87973 9.66645 5.52796C7.19972 7.17618 5.27713 9.51886 4.14181 12.2597C3.0065 15.0006 2.70945 18.0166 3.28823 20.9264C3.86701 23.8361 5.29562 26.5088 7.3934 28.6066C9.49119 30.7044 12.1639 32.133 15.0737 32.7118C17.9834 33.2906 20.9994 32.9935 23.7403 31.8582C26.4811 30.7229 28.8238 28.8003 30.472 26.3336C32.1203 23.8668 33 20.9667 33 18C33 16.0302 32.612 14.0796 31.8582 12.2597C31.1044 10.4399 29.9995 8.78628 28.6066 7.3934C27.2137 6.00052 25.5601 4.89563 23.7403 4.14181C21.9204 3.38799 19.9698 3 18 3ZM9.00001 15C9.00001 14.4067 9.17595 13.8266 9.5056 13.3333C9.83524 12.8399 10.3038 12.4554 10.852 12.2284C11.4001 12.0013 12.0033 11.9419 12.5853 12.0576C13.1672 12.1734 13.7018 12.4591 14.1213 12.8787C14.5409 13.2982 14.8266 13.8328 14.9424 14.4147C15.0581 14.9967 14.9987 15.5999 14.7716 16.1481C14.5446 16.6962 14.1601 17.1648 13.6667 17.4944C13.1734 17.8241 12.5934 18 12 18C11.2044 18 10.4413 17.6839 9.87869 17.1213C9.31608 16.5587 9.00001 15.7956 9.00001 15ZM24 18C23.4067 18 22.8266 17.8241 22.3333 17.4944C21.8399 17.1648 21.4554 16.6962 21.2284 16.1481C21.0013 15.5999 20.9419 14.9967 21.0576 14.4147C21.1734 13.8328 21.4591 13.2982 21.8787 12.8787C22.2982 12.4591 22.8328 12.1734 23.4147 12.0576C23.9967 11.9419 24.5999 12.0013 25.1481 12.2284C25.6962 12.4554 26.1648 12.8399 26.4944 13.3333C26.8241 13.8266 27 14.4067 27 15C27 15.7956 26.6839 16.5587 26.1213 17.1213C25.5587 17.6839 24.7957 18 24 18ZM26.3149 23.6788C26.7672 22.8295 27 21.9193 27 21H18H9C9 21.9193 9.23279 22.8295 9.68508 23.6788C10.1374 24.5281 10.8003 25.2997 11.636 25.9497C12.4718 26.5998 13.4639 27.1154 14.5558 27.4672C15.6478 27.8189 16.8181 28 18 28C19.1819 28 20.3522 27.8189 21.4442 27.4672C22.5361 27.1154 23.5282 26.5998 24.364 25.9497C25.1997 25.2997 25.8626 24.5281 26.3149 23.6788Z`,
    }),
  });
}
function ms(e) {
  return (0, K.jsxs)(`svg`, {
    xmlns: `http://www.w3.org/2000/svg`,
    viewBox: `0 0 36 36`,
    fill: `none`,
    ...e,
    children: [
      (0, K.jsx)(`path`, {
        fill: `currentColor`,
        d: `M14.7163 7.6875L17.2476 15.5344C17.564 16.6102 18.4499 17.4328 19.5257 17.8125L27.3726 20.3438L19.5257 22.875C18.4499 23.1914 17.6273 24.0773 17.2476 25.1531L14.7163 33L12.1851 25.1531C11.8687 24.0773 10.9827 23.2547 9.90696 22.875L2.06009 20.3438L9.90696 17.8125C10.9827 17.4961 11.8054 16.6102 12.1851 15.5344L14.7163 7.6875Z`,
      }),
      (0, K.jsx)(`path`, {
        fill: `currentColor`,
        d: `M24.488 3L25.7861 7.06499C25.9591 7.63321 26.3918 8.07031 26.9543 8.24514L30.9784 9.55643L26.9543 10.8677C26.3918 11.0426 25.9591 11.4796 25.7861 12.0479L24.488 16.1129L23.1899 12.0479C23.0168 11.4796 22.5841 11.0426 22.0216 10.8677L17.9976 9.55643L22.0216 8.24514C22.5841 8.07031 23.0168 7.63321 23.1899 7.06499L24.488 3Z`,
      }),
      (0, K.jsx)(`path`, {
        fill: `currentColor`,
        d: `M8.11778 3.9375L8.76682 5.99185C8.85336 6.25411 9.0697 6.47265 9.32932 6.56007L11.363 7.21571L9.32932 7.87136C9.0697 7.95878 8.85336 8.17732 8.76682 8.43958L8.11778 10.4939L7.46874 8.43958C7.3822 8.17732 7.16586 7.95878 6.90624 7.87136L4.87259 7.21571L6.90624 6.56007C7.16586 6.47265 7.3822 6.25411 7.46874 5.99185L8.11778 3.9375Z`,
      }),
      (0, K.jsx)(`path`, {
        fill: `currentColor`,
        d: `M30.6178 12.375L31.2668 14.4293C31.3534 14.6916 31.5697 14.9102 31.8293 14.9976L33.863 15.6532L31.8293 16.3089C31.5697 16.3963 31.3534 16.6148 31.2668 16.8771L30.6178 18.9314L29.9687 16.8771C29.8822 16.6148 29.6659 16.3963 29.4062 16.3089L27.3726 15.6532L29.4062 14.9976C29.6659 14.9102 29.8822 14.6916 29.9687 14.4293L30.6178 12.375Z`,
      }),
      (0, K.jsx)(`path`, {
        fill: `currentColor`,
        d: `M25.9303 24.5625L26.5793 26.6168C26.6659 26.8791 26.8822 27.0977 27.1418 27.1851L29.1755 27.8407L27.1418 28.4964C26.8822 28.5838 26.6659 28.8023 26.5793 29.0646L25.9303 31.1189L25.2812 29.0646C25.1947 28.8023 24.9784 28.5838 24.7187 28.4964L22.6851 27.8407L24.7187 27.1851C24.9784 27.0977 25.1947 26.8791 25.2812 26.6168L25.9303 24.5625Z`,
      }),
    ],
  });
}
function hs(e) {
  let { className: t, ...n } = e;
  return (0, K.jsx)(`svg`, {
    className: L(`SVGIcon_Button SVGIcon_Clock`, t),
    version: `1.1`,
    x: `0px`,
    y: `0px`,
    width: `20px`,
    height: `20px`,
    viewBox: `0 0 24 24`,
    ...n,
    children: (0, K.jsx)(`path`, {
      d: `M15.999 15c-.15 0-.303-.034-.446-.105l-4-2A1.001 1.001 0 0111 12V5a1 1 0 012 0v6.382l3.447 1.724A1 1 0 0115.999 15zM12 24C5.383 24 0 18.617 0 12S5.383 0 12 0s12 5.383 12 12-5.383 12-12 12zm0-22C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2z`,
    }),
  });
}
var gs = 1576780700,
  _s = class extends W.Component {
    OnEmoticonClick(e) {
      let {
          emoticonStore: t,
          strFlairGroupID: n,
          SetUIDisplayPref: r,
          contextOptions: i,
          bShowChatAddons: a,
        } = this.props,
        {
          roomEffectSettings: o,
          onRoomEffectSelected: s,
          onStickerSelected: c,
        } = this.props,
        l = null;
      if (
        ((l =
          a && o && s && c
            ? (0, K.jsx)(Yo, {
                emoticonStore: this.props.emoticonStore,
                strFlairGroupID: this.props.strFlairGroupID,
                onEmoticonSelected: (e) => this.props.OnEmoticonSelected(e, !1),
                roomEffectSettings: o,
                onRoomEffectSelected: s,
                onStickerSelected: c,
              })
            : n && t.flair_list && t.GetFlairListByGroupID(n)?.length > 0
              ? (0, K.jsx)(Qo, {
                  emoticonStore: this.props.emoticonStore,
                  strFlairGroupID: this.props.strFlairGroupID,
                  OnSelected: this.props.OnEmoticonSelected,
                })
              : (0, K.jsx)(Zo, {
                  emoticonStore: this.props.emoticonStore,
                  strFlairGroupID: this.props.strFlairGroupID,
                  OnSelected: this.props.OnEmoticonSelected,
                })),
        xt(
          l,
          e,
          i || {
            bOverlapHorizontal: !0,
            bPreferPopLeft: !0,
            bPreferPopTop: !0,
          },
        ),
        this.BHaveUnseenEmoticons() && r)
      ) {
        let e = this.GetNewestIndicatorTime();
        ((!e || e < gs) && (e = gs), r(`rtLastAckedNewEmoticons`, e));
      }
    }
    GetNewestIndicatorTime() {
      let e = this.props.emoticonStore,
        t = -(2 ** 53 - 1),
        n = e.GetTimeReceivedNewestEmoticon();
      n && (t = n);
      let r = e.GetTimeReceivedForStickerOrEffect();
      return ((t = Math.max(r, t)), t > -(2 ** 53 - 1) ? t : void 0);
    }
    BHaveUnseenEmoticons() {
      let { rtLastAckedNewEmoticons: e } = this.props,
        t = this.GetNewestIndicatorTime();
      return !e || e < gs || (t && (!e || e < t));
    }
    render() {
      let { disabled: e, className: t, ttip: n, useImg: r } = this.props,
        i = [t],
        a = !1;
      return (
        e ? i.push(`disabled`) : this.BHaveUnseenEmoticons() && (a = !0),
        n && i.push(`ttip`),
        r
          ? (0, K.jsx)(R, {
              onClick: this.OnEmoticonClick,
              onOKActionDescription: j(`#ChatEntryButton_Emoticon`),
              focusable: !0,
              children: (0, K.jsx)(ge, {
                toolTipContent: n,
                children: (0, K.jsx)(`img`, {
                  src: this.props.useImg,
                  className: L(...i),
                  title: this.props.title || j(`#ChatEntryButton_Emoticon`),
                }),
              }),
            })
          : (i.push($a, to),
            (0, K.jsx)(Ie, {
              className: L(...i),
              onOKActionDescription: j(`#ChatEntryButton_Emoticon`),
              type: `button`,
              onClick: this.OnEmoticonClick,
              title: this.props.title || j(`#ChatEntryButton_Emoticon`),
              disabled: e,
              children: (0, K.jsxs)(ge, {
                toolTipContent: n,
                children: [
                  this.props.buttonIcon || (0, K.jsx)(Aa, {}),
                  a && (0, K.jsx)(ds, {}),
                ],
              }),
            }))
      );
    }
  };
(c([l], _s.prototype, `OnEmoticonClick`, null), (_s = c([B], _s)));
var vs = _s,
  ys = `_0ayR5P4snOQ-`,
  bs = `CTubiAgon4c-`,
  xs = `_4Y5F2iyNmd4-`,
  Ss = `_7zJSazZLpTI-`,
  Cs = `xFTxNDMXZvw-`,
  ws = class extends W.Component {
    m_strLastSearch;
    m_rgCurrentMatches = [];
    m_mapMatchByKey = new Map();
    containerRef = W.createRef();
    constructor(e) {
      (super(e),
        (this.m_hMobxSearchDisposer = y(async () => {
          (await this.UpdateSearchResults(this.props.strSearch),
            this.forceUpdate());
        })),
        (this.state = { selectedIndex: void 0 }));
    }
    OnKeyDown(e) {
      this.BHandleKeyPress(e.keyCode) && e.preventDefault();
    }
    BHandleKeyPress(e) {
      switch (e) {
        case 38:
          this.SetSelectedIndexDelta(-1);
          break;
        case 40:
          this.SetSelectedIndexDelta(1);
          break;
        case 36:
          this.SetSelectedIndex(0);
          break;
        case 33:
          this.SetSelectedIndexDelta(-this.GetPageSize());
          break;
        case 35:
          this.SetSelectedIndex(-1);
          break;
        case 34:
          this.SetSelectedIndexDelta(this.GetPageSize());
          break;
        case 13:
        case 9:
          if (this.state.selectedIndex !== void 0)
            this.ChooseSuggestion(
              this.m_rgCurrentMatches[this.state.selectedIndex],
            );
          else
            return (this.props.onSuggestionSelected(this.props.strSearch), !1);
          break;
        case 27:
          this.props.onSuggestionSelected(this.props.strSearch);
          break;
        default:
          return !1;
      }
      return !0;
    }
    GetPageSize() {
      let e = this.containerRef.current,
        t = e && e.firstElementChild,
        n = this.m_rgCurrentMatches.length;
      if ((n > this.getMaxMatches() && (n = this.getMaxMatches()), t && n)) {
        let e = t.scrollHeight / n,
          r = t.clientHeight / e;
        return Math.max(1, Math.floor(r));
      }
      return 5;
    }
    ChooseSuggestion(e) {
      this.props.onSuggestionSelected(
        this.props.strSearch,
        e ? this.getSelection(e) : void 0,
      );
    }
    SetSelectedIndexDelta(e) {
      this.state.selectedIndex === void 0
        ? this.SetSelectedIndex(e === 1 ? 0 : e)
        : this.SetSelectedIndex(this.state.selectedIndex + e);
    }
    SetSelectedIndex(e) {
      if (!this.m_rgCurrentMatches.length) return;
      let t = this.m_rgCurrentMatches.length;
      (t > this.getMaxMatches() && (t = this.getMaxMatches()),
        (e %= t),
        e < 0 && (e += t),
        this.setState({ selectedIndex: e }));
    }
    FindKeyIndex(e) {
      if (!this.m_mapMatchByKey.size && this.m_rgCurrentMatches.length)
        for (let e = 0; e < this.m_rgCurrentMatches.length; e++)
          this.m_mapMatchByKey.set(this.getKey(this.m_rgCurrentMatches[e]), e);
      return this.m_mapMatchByKey.get(e);
    }
    OnClickSuggestion(e) {
      let t = this.FindKeyIndex(e);
      t !== void 0 && this.ChooseSuggestion(this.m_rgCurrentMatches[t]);
    }
    OnMouseOverSuggestion(e) {
      let t = this.FindKeyIndex(e);
      t !== void 0 && this.SetSelectedIndex(t);
    }
    BindSelectedElement(e) {
      if (!e) return;
      let t = this.containerRef.current,
        n = e.containerRef.current,
        r = t && t.firstElementChild;
      n &&
        r &&
        (r.scrollTop + r.clientHeight < n.offsetTop ||
          n.offsetTop < r.scrollTop) &&
        n.scrollIntoView();
    }
    async UpdateSearchResults(e) {
      ((this.m_rgCurrentMatches = await this.performSearch(e)),
        (this.m_strLastSearch = e),
        this.m_mapMatchByKey.clear(),
        this.m_rgCurrentMatches.length
          ? !this.state || this.state.selectedIndex === void 0
            ? (this.props.nMinimumSearchLengthBeforeAutoSelection === void 0 ||
                e.length >=
                  this.props.nMinimumSearchLengthBeforeAutoSelection) &&
              this.setState({ selectedIndex: 0 })
            : this.state.selectedIndex >= this.m_rgCurrentMatches.length &&
              this.setState({ selectedIndex: 0 })
          : this.state &&
            this.state.selectedIndex !== void 0 &&
            this.setState({ selectedIndex: void 0 }));
    }
    m_hMobxSearchDisposer;
    componentWillUnmount() {
      this.m_hMobxSearchDisposer &&= (this.m_hMobxSearchDisposer(), void 0);
    }
    async componentDidUpdate(e) {
      this.m_strLastSearch != this.props.strSearch &&
        (await this.UpdateSearchResults(this.props.strSearch),
        this.forceUpdate());
    }
    render() {
      let e = [];
      if (this.m_rgCurrentMatches.length) {
        let t = this.getMaxMatches();
        for (let n = 0; n < Math.min(t, this.m_rgCurrentMatches.length); n++) {
          let t = this.m_rgCurrentMatches[n],
            r = this.getKey(t),
            i = n === this.state.selectedIndex;
          e.push(
            (0, K.jsx)(
              Ts,
              {
                matchKey: r,
                fnOnClick: this.OnClickSuggestion,
                fnOnMouseOver: this.OnMouseOverSuggestion,
                bIsSelected: i,
                ref: i ? this.BindSelectedElement : void 0,
                children: this.renderMatch(t),
              },
              r,
            ),
          );
        }
        this.m_rgCurrentMatches.length > t &&
          e.push(
            this.renderTooManyMatchesMessage(
              this.m_rgCurrentMatches.length - t,
            ),
          );
      } else {
        let t = this.renderNoMatchMessage();
        if (!t) return null;
        e.push(t);
      }
      return (0, K.jsx)(`div`, {
        className: ys,
        ref: this.containerRef,
        children: (0, K.jsxs)(`div`, {
          className: bs,
          tabIndex: 0,
          onKeyDown: this.OnKeyDown,
          children: [this.renderHeader(), e],
        }),
      });
    }
  };
(c([l], ws.prototype, `OnKeyDown`, null),
  c([l], ws.prototype, `OnClickSuggestion`, null),
  c([l], ws.prototype, `OnMouseOverSuggestion`, null),
  c([l], ws.prototype, `BindSelectedElement`, null));
var Ts = class extends W.PureComponent {
  containerRef = W.createRef();
  OnMouseOver(e) {
    this.props.fnOnMouseOver(this.props.matchKey);
  }
  OnClick(e) {
    this.props.fnOnClick(this.props.matchKey);
  }
  render() {
    return (0, K.jsx)(`div`, {
      className: L(xs, Ss, this.props.bIsSelected ? Cs : ``),
      onMouseEnter: this.OnMouseOver,
      onClick: this.OnClick,
      ref: this.containerRef,
      children: this.props.children,
    });
  }
};
(c([l], Ts.prototype, `OnMouseOver`, null),
  c([l], Ts.prototype, `OnClick`, null));
var Es = `ARyrUoFBJKQ-`,
  Ds = class extends ws {
    performSearch(e) {
      return this.props.emoticonStore.SearchEmoticons(e, 10, !1);
    }
    getSelection(e) {
      return e.name;
    }
    getKey(e) {
      return e.name;
    }
    renderMatch(e) {
      return (0, K.jsxs)(`div`, {
        className: L(void 0, e.recent ? `Recent` : ``),
        children: [
          (0, K.jsxs)(`div`, {
            className: Es,
            children: [
              (0, K.jsx)(Bo, { emoticon: e.name }),
              e.new && (0, K.jsx)(ds, {}),
            ],
          }),
          `:`,
          e.name,
          `:`,
        ],
      });
    }
    renderNoMatchMessage() {
      return null;
    }
    renderTooManyMatchesMessage(e) {
      return null;
    }
    renderHeader() {
      return null;
    }
    getMaxMatches() {
      return Number.MAX_VALUE;
    }
  },
  Os = e(Oe());
function ks(e, t) {
  if (!e || Me(e) || it(e) || !t) return;
  let n = e.getElementsByTagName(`video`);
  if (n.length == 0) return;
  let r = n[0];
  r.webkitSetPresentationMode && r.webkitSetPresentationMode(`fullscreen`);
}
(0, W.createContext)(void 0);
function As(e) {
  return e ? e instanceof HTMLDialogElement : !1;
}
function js(e) {
  return e ? e.hasAttribute(`popover`) : !1;
}
var Ms = (0, W.createContext)(void 0);
function Ns(e) {
  let {
      iosVideoFallback: t,
      supportsTheater: n,
      supportsFullscreen: r,
      children: i,
    } = e,
    a = (0, W.useRef)(null),
    o = (0, W.useRef)(null),
    [s, c] = (0, W.useState)(`none`);
  (at(s == `theater`), (n = !!n), (r = !!r));
  let l = D(
      (e) => {
        if (((o.current = e), !e)) return;
        let t = () => {
          c((t) => (Me(e) ? `fullscreen` : t == `fullscreen` ? `none` : t));
        };
        return (
          e.addEventListener(`fullscreenchange`, t),
          () => e.removeEventListener(`fullscreenchange`, t)
        );
      },
      [c],
    ),
    u = D(
      (e) => {
        if (((a.current = e), !e)) return;
        let t = () => {
            c((e) => (e == `theater` ? `none` : e));
          },
          n = (t) => {
            t.currentTarget == t.target && As(e) && e.close();
          },
          r = (e) => {
            e.newState == `close` && t();
          },
          i = new f();
        return (
          As(e)
            ? (i.AddEventListener(e, `close`, t),
              i.AddEventListener(e, `click`, n))
            : js(e)
              ? i.AddEventListener(e, `beforetoggle`, r)
              : ae(!1, `Was expecting a dialog or popover`),
          () => i.Unregister()
        );
      },
      [c],
    ),
    d = (0, W.useCallback)(
      (e) => {
        let n = o.current,
          r = a.current;
        (n &&
          (e != `fullscreen` && Me(n) && ht(n),
          e == `fullscreen` && ks(n, !!t)),
          As(r) &&
            (e != `theater` && r.open && r.close(),
            e == `theater` && r.showModal()),
          js(r) &&
            (e != `theater` && r.matches(`:popover-open`) && r.hidePopover(),
            e == `theater` && r.showPopover()),
          c(e));
      },
      [t],
    );
  (0, W.useEffect)(() => {
    s == `theater` && !n && d(`none`);
  }, [d, s, n]);
  let p = (0, W.useMemo)(
    () => ({
      refFullscreen: l,
      refTheater: u,
      strMode: s,
      bSupportsTheater: n,
      bSupportsFullscreen: r,
      fnSetMode: d,
    }),
    [l, u, s, n, r, d],
  );
  return (0, K.jsx)(Ms.Provider, { value: p, children: i });
}
function Ps() {
  return (0, W.useContext)(Ms);
}
function Fs(e, t) {
  return (0, W.useCallback)(() => {
    e && (e.strMode == t ? e.fnSetMode(`none`) : e.fnSetMode(t));
  }, [e, t]);
}
var Is = `DGBHQeifcPs-`,
  Ls = `dYxCj-H04rc-`,
  Rs = `JHqvAwJwrJY-`,
  zs = `BfhKYW6TTzA-`,
  Bs = `cy-zo5afOio-`,
  Vs = `SOW8GvMXTHk-`,
  Hs = `x9MpgTrN4Ww-`,
  Us = `i1AHn-0vXik-`,
  Ws = `_2TfKaaLCT2o-`,
  Gs = `LIXVgsnL-4M-`,
  Ks = `K-jxiBASh0s-`,
  qs = `-eZXYCqUwL8-`,
  Js = `gK4c0jTYof8-`,
  Ys = `HEUr5N26q0w-`,
  Xs = `_1fCwA2q2sU4-`,
  Zs = `_9zPcl3a3vcw-`,
  Qs = `SA3Jp-lZuK8-`,
  $s = `-zMHRhhepPU-`,
  ec = `oJ15Z0k4q2M-`,
  tc = `sOsaxzBzN2Q-`,
  nc = `nqnnf2IPKes-`,
  rc = `-CpmJ6WkwpQ-`,
  ic = `WuW68UdAsvI-`,
  ac = `NKJXBcarNSw-`,
  oc = `v27si2jXkow-`,
  sc = `_6yveHYc0OtM-`,
  cc = `wf2m1NyifjE-`,
  lc = `YBHm3uck7ds-`,
  uc = `lnrpYhOnF4E-`,
  dc = `oNRva9jZn5I-`,
  fc = `TMyoK8naM1k-`,
  pc = `_94faQspIw2E-`,
  mc = `C-B3bdlHS0I-`;
function hc(e) {
  return !(
    (!gt(e.sPoster) && !Xe(e.sPoster)) ||
    (e.rgVideoSources && e.rgVideoSources.some((e) => !Xe(e.sURL))) ||
    (e.rgVideoTracks && e.rgVideoTracks.some((e) => !Xe(e.sURL)))
  );
}
var gc = class e {
    m_bUserHasVolumePreference = !1;
    m_flVolumePreference = 0;
    BUserHasVolumePreference() {
      return this.m_bUserHasVolumePreference;
    }
    SetVolumePreference(e) {
      ((this.m_flVolumePreference = e), (this.m_bUserHasVolumePreference = !0));
    }
    GetVolumePreference() {
      return this.m_flVolumePreference;
    }
    BVolumePreferenceMuted() {
      return this.m_flVolumePreference < 0.001;
    }
    static s_Singleton;
    static Get() {
      return ((e.s_Singleton ||= new e()), e.s_Singleton);
    }
  },
  _c = (0, W.forwardRef)(function (e, t) {
    let {
        video: n,
        bAutoPlay: r,
        bControls: i,
        bLoop: a,
        bMuted: o,
        className: c,
        mediaScale: l,
        flAspectRatio: u,
        onClick: d,
        altText: f,
      } = e,
      p = (0, W.useMemo)(
        () =>
          !!n.rgVideoTracks?.some(
            (e) => e.sKind == `subtitles` || e.sKind == `captions`,
          ),
        [n.rgVideoTracks],
      ),
      [m, h] = W.useState(!1),
      g = vc();
    if (!n.rgVideoSources || !n.rgVideoSources.length) return null;
    let _ = hc(n),
      v;
    (!_ || (p && s.EUNIVERSE == 1)) && (v = `anonymous`);
    let y = o || (r && gc.Get().BVolumePreferenceMuted()),
      b = n.sPoster ? yc(n.sPoster, g) : ``;
    return (0, K.jsxs)(`video`, {
      width: `100%`,
      height: `auto`,
      autoPlay: r,
      muted: y,
      playsInline: !0,
      controls: i,
      poster: b,
      loop: a,
      crossOrigin: v,
      onVolumeChange: (e) => {
        let t = e.target,
          n = t.muted ? 0 : t.volume;
        m && gc.Get().SetVolumePreference(n);
      },
      onPlay: (e) => {
        let t = e.target,
          n = t.currentTime == 0,
          i = gc.Get().BUserHasVolumePreference();
        if ((h(!0), n)) {
          if (!i && !r) {
            let e = t.muted ? 0 : t.volume;
            gc.Get().SetVolumePreference(e);
          } else
            i &&
              ((t.volume = gc.Get().GetVolumePreference()),
              (t.muted = gc.Get().BVolumePreferenceMuted()));
        }
      },
      ref: t,
      className: c,
      onClick: d,
      "aria-label": f,
      style: {
        width: l && l >= 1 && l < 100 ? `${l}%` : void 0,
        aspectRatio: u || void 0,
      },
      children: [
        (0, K.jsx)(bc, {
          rgVideoSources: n.rgVideoSources,
          strCacheBreakOrigin: g,
        }),
        (0, K.jsx)(xc, {
          rgVideoTracks: n.rgVideoTracks,
          strCacheBreakOrigin: g,
        }),
      ],
    });
  });
function vc() {
  let e = window.location.href,
    t = [
      s.STORE_BASE_URL,
      s.COMMUNITY_BASE_URL,
      s.PARTNER_BASE_URL,
      s.HELP_BASE_URL,
      s.STATS_BASE_URL,
      s.STORE_CHECKOUT_BASE_URL,
    ].find((t) => t && e.startsWith(t));
  if (t) return t;
  try {
    return new URL(e).origin + `/`;
  } catch {
    return `unknown`;
  }
}
function yc(e, t) {
  if (e) {
    if (gt(e)) return e;
    try {
      let n = new URL(e);
      return (
        (n.search = (n.search ? n.search + `&` : `?`) + `origin=` + t),
        n.toString()
      );
    } catch {
      return e;
    }
  }
}
function bc(e) {
  let { rgVideoSources: t, strCacheBreakOrigin: n } = e;
  return t
    .filter((e) => !!e.sURL)
    .map((e) =>
      (0, K.jsx)(`source`, { src: yc(e.sURL, n), type: e.sFormat }, e.sURL),
    );
}
function xc(e) {
  let { rgVideoTracks: t, strCacheBreakOrigin: n } = e;
  return t
    ? t.map((e, r) =>
        (0, K.jsx)(
          Sc,
          { track: e, rgVideoTracks: t, strCacheBreakOrigin: n },
          r,
        ),
      )
    : null;
}
function Sc(e) {
  let { track: t, rgVideoTracks: n, strCacheBreakOrigin: r } = e,
    i = t.eLanguage;
  if (s.EREALM == ne.k_ESteamRealmChina) {
    if (ie.IsELanguageValidInRealm(i, ne.k_ESteamRealmChina))
      i = ie.GetELanguageFallback(i);
    else if (i === 6) {
      if (n.find((e) => ie.GetELanguageFallback(e.eLanguage) === i))
        return null;
    } else return null;
  } else if (!ie.IsELanguageValidInRealm(i, ne.k_ESteamRealmGlobal))
    return null;
  return (0, K.jsx)(`track`, {
    src: yc(t.sURL, r),
    kind: t.sKind,
    default: t.bDefault,
    srcLang: fe(i),
    label: w(i),
  });
}
function Cc(e) {
  let t = X(e, `poster`);
  t &&= ct(t);
  let n = [];
  {
    let t = X(e, `mp4`);
    t && n.push({ sURL: ct(t), sFormat: `video/mp4` });
    let r = X(e, `webm`);
    r && n.push({ sURL: ct(r), sFormat: `video/webm` });
  }
  let r = g(I.LANGUAGE),
    i = r != 0,
    a = [];
  for (let t = 0; t < 32; t++) {
    let n = X(e, `sub_` + fe(t));
    n &&
      a.push({
        sURL: ct(n),
        eLanguage: t,
        sKind: `subtitles`,
        bDefault: i && t == r,
      });
    let o = X(e, `cap_` + fe(t));
    o &&
      a.push({
        sURL: ct(o),
        eLanguage: t,
        sKind: `captions`,
        bDefault: i && t == r,
      });
  }
  return { sPoster: t, rgVideoSources: n, rgVideoTracks: a };
}
function wc(e) {
  let t = Cc(e.args);
  return (0, K.jsx)(_c, { video: t, bAutoPlay: !0, bControls: !1, bLoop: !0 });
}
function Tc(e) {
  let t = Cc(e.args),
    n = e.children ? e.children.toString() : void 0;
  n &&
    n.startsWith(`http`) &&
    t.rgVideoSources.push({ sURL: ct(n), sFormat: `video/webm` });
  let r = X(e.args, `autoplay`),
    i = r !== `0` && r !== `off` && r !== `false`,
    a = X(e.args, `controls`),
    o = a !== `0` && a !== `off` && a !== `false`,
    s = X(e.args, `loop`);
  return (0, K.jsx)(_c, {
    video: t,
    bAutoPlay: i,
    bControls: o,
    bLoop: s ? a !== `0` && a !== `off` && a !== `false` : i,
  });
}
var Ec = `m6bojdeQzBM-`,
  Dc = `KNKcwZZR0so-`,
  Oc = `OACV7AX319w-`,
  kc = `D7GTf0-swcc-`,
  Ac = `L7AE1SvWgtA-`,
  jc = `_7iMZXddr1CI-`,
  Mc = `sNG-BnwzjYs-`,
  Nc = `maYcJlnc0JU-`,
  Pc = `akuZJwBr6xc-`,
  Fc = `ZfFIRgkpA2M-`,
  Ic = { Box: Ec, Preview: Dc, Type: void 0 };
function Lc(e) {
  return (0, K.jsx)(`img`, {
    className: Dc,
    src: e.strURL || void 0,
    alt: e.strAlt ?? ``,
  });
}
function Rc(e) {
  return (0, K.jsx)(`div`, { className: Ac, children: e.children });
}
function zc(e) {
  return (0, K.jsx)(`div`, { className: jc, children: e.children });
}
function Bc(e) {
  return (0, K.jsx)(`div`, { className: Oc, children: e.children });
}
function Vc(e) {
  return (0, K.jsx)(`span`, { className: Pc, children: e.children });
}
function Hc(e) {
  return (0, K.jsx)(`div`, { className: kc, children: e.children });
}
function Uc(e) {
  return (0, K.jsx)(`span`, { className: Fc, children: e.children });
}
function Wc(e) {
  return (0, K.jsx)(`div`, { className: Mc, children: e.children });
}
function Gc(e) {
  return (0, K.jsx)(`div`, { className: Nc, children: e.children });
}
var Kc = {
  countrycodes: {
    countries: {
      AF: `Afghanistan`,
      AX: `Aland Islands`,
      AL: `Albania`,
      DZ: `Algeria`,
      AS: `American Samoa`,
      AD: `Andorra`,
      AO: `Angola`,
      AI: `Anguilla`,
      AQ: `Antarctica`,
      AG: `Antigua and Barbuda`,
      AR: `Argentina`,
      AM: `Armenia`,
      AW: `Aruba`,
      AU: `Australia`,
      AT: `Austria`,
      AZ: `Azerbaijan`,
      BS: `Bahamas`,
      BH: `Bahrain`,
      BD: `Bangladesh`,
      BB: `Barbados`,
      BY: `Belarus`,
      BE: `Belgium`,
      BZ: `Belize`,
      BJ: `Benin`,
      BM: `Bermuda`,
      BT: `Bhutan`,
      BO: `Bolivia`,
      BA: `Bosnia and Herzegovina`,
      BW: `Botswana`,
      BV: `Bouvet Island`,
      BR: `Brazil`,
      IO: `British Indian Ocean Territory`,
      BN: `Brunei Darussalam`,
      BG: `Bulgaria`,
      BF: `Burkina Faso`,
      BI: `Burundi`,
      KH: `Cambodia`,
      CM: `Cameroon`,
      CA: `Canada`,
      CV: `Cabo Verde`,
      KY: `Cayman Islands`,
      CF: `Central African Republic`,
      TD: `Chad`,
      CL: `Chile`,
      CN: `China`,
      XC: `China`,
      CX: `Christmas Island`,
      CC: `Cocos (Keeling) Islands`,
      CO: `Colombia`,
      KM: `Comoros`,
      CG: `Congo`,
      CD: `Congo, the Democratic Republic of the`,
      CK: `Cook Islands`,
      CR: `Costa Rica`,
      CI: `Cote d'Ivoire`,
      HR: `Croatia`,
      CY: `Cyprus`,
      CZ: `Czech Republic`,
      DK: `Denmark`,
      DJ: `Djibouti`,
      DM: `Dominica`,
      DO: `Dominican Republic`,
      EC: `Ecuador`,
      EG: `Egypt`,
      SV: `El Salvador`,
      GQ: `Equatorial Guinea`,
      ER: `Eritrea`,
      EE: `Estonia`,
      ET: `Ethiopia`,
      FK: `Falkland Islands (Malvinas)`,
      FO: `Faroe Islands`,
      FJ: `Fiji`,
      FI: `Finland`,
      FR: `France`,
      GF: `French Guiana`,
      PF: `French Polynesia`,
      TF: `French Southern Territories`,
      GA: `Gabon`,
      GM: `Gambia`,
      GE: `Georgia`,
      DE: `Germany`,
      GH: `Ghana`,
      GI: `Gibraltar`,
      GR: `Greece`,
      GL: `Greenland`,
      GD: `Grenada`,
      GP: `Guadeloupe`,
      GU: `Guam`,
      GT: `Guatemala`,
      GN: `Guinea`,
      GW: `Guinea-Bissau`,
      GG: `Guernsey`,
      GY: `Guyana`,
      HT: `Haiti`,
      HM: `Heard and Mc Donald Islands`,
      VA: `Holy See(Vatican City State)`,
      HN: `Honduras`,
      HK: `Hong Kong`,
      HU: `Hungary`,
      IS: `Iceland`,
      IN: `India`,
      ID: `Indonesia`,
      IQ: `Iraq`,
      IE: `Ireland`,
      IM: `Isle of Man`,
      IL: `Israel`,
      IT: `Italy`,
      JM: `Jamaica`,
      JP: `Japan`,
      JE: `Jersey`,
      JO: `Jordan`,
      KZ: `Kazakhstan`,
      KE: `Kenya`,
      KI: `Kiribati`,
      KR: `Korea, Republic of`,
      KW: `Kuwait`,
      KG: `Kyrgyzstan`,
      LA: `Lao People's Democratic Republic`,
      LV: `Latvia`,
      LB: `Lebanon`,
      LS: `Lesotho`,
      LR: `Liberia`,
      LI: `Liechtenstein`,
      LT: `Lithuania`,
      LU: `Luxembourg`,
      LY: `Libya`,
      MO: `Macau`,
      MK: `North Macedonia, Republic of`,
      MG: `Madagascar`,
      MW: `Malawi`,
      MY: `Malaysia`,
      MV: `Maldives`,
      ML: `Mali`,
      MT: `Malta`,
      MH: `Marshall Islands`,
      MQ: `Martinique`,
      MR: `Mauritania`,
      MU: `Mauritius`,
      YT: `Mayotte`,
      MX: `Mexico`,
      FM: `Micronesia, Federated States of`,
      MD: `Moldova, Republic of`,
      MC: `Monaco`,
      MN: `Mongolia`,
      ME: `Montenegro`,
      MS: `Montserrat`,
      MA: `Morocco`,
      MZ: `Mozambique`,
      MM: `Myanmar`,
      NA: `Namibia`,
      NR: `Nauru`,
      NP: `Nepal`,
      NL: `Netherlands`,
      AN: `Netherlands Antilles`,
      NC: `New Caledonia`,
      NZ: `New Zealand`,
      NI: `Nicaragua`,
      NE: `Niger`,
      NG: `Nigeria`,
      NU: `Niue`,
      NF: `Norfolk Island`,
      MP: `Northern Mariana Islands`,
      NO: `Norway`,
      OM: `Oman`,
      PK: `Pakistan`,
      PW: `Palau`,
      PS: `Palestinian Territory, Occupied`,
      PA: `Panama`,
      PG: `Papua New Guinea`,
      PY: `Paraguay`,
      PE: `Peru`,
      PH: `Philippines`,
      PN: `Pitcairn`,
      PL: `Poland`,
      PT: `Portugal`,
      PR: `Puerto Rico`,
      QA: `Qatar`,
      RE: `Reunion`,
      RO: `Romania`,
      RU: `Russian Federation`,
      RW: `Rwanda`,
      SH: `Saint Helena`,
      KN: `Saint Kitts and Nevis`,
      LC: `Saint Lucia`,
      PM: `Saint Pierre and Miquelon`,
      VC: `Saint Vincent and the Grenadines`,
      WS: `Samoa`,
      SM: `San Marino`,
      ST: `Sao Tome and Principe`,
      SA: `Saudi Arabia`,
      SN: `Senegal`,
      RS: `Serbia`,
      SC: `Seychelles`,
      SL: `Sierra Leone`,
      SG: `Singapore`,
      SK: `Slovakia`,
      SI: `Slovenia`,
      SB: `Solomon Islands`,
      SO: `Somalia`,
      ZA: `South Africa`,
      GS: `South Georgia and the South Sandwich Islands`,
      ES: `Spain`,
      LK: `Sri Lanka`,
      SD: `Sudan`,
      SR: `Suriname`,
      SJ: `Svalbard and Jan Mayen`,
      SY: `Syria`,
      SZ: `Eswatini`,
      SE: `Sweden`,
      CH: `Switzerland`,
      TW: `Taiwan`,
      TJ: `Tajikistan`,
      TZ: `Tanzania, United Republic of`,
      TH: `Thailand`,
      TL: `Timor-Leste`,
      TG: `Togo`,
      TK: `Tokelau`,
      TO: `Tonga`,
      TT: `Trinidad and Tobago`,
      TN: `Tunisia`,
      TR: `Turkey`,
      TM: `Turkmenistan`,
      TC: `Turks and Caicos Islands`,
      TV: `Tuvalu`,
      UG: `Uganda`,
      UA: `Ukraine`,
      AE: `United Arab Emirates`,
      GB: `United Kingdom`,
      US: `United States`,
      UM: `United States Minor Outlying Islands`,
      UY: `Uruguay`,
      UZ: `Uzbekistan`,
      VU: `Vanuatu`,
      VE: `Venezuela`,
      VN: `Viet Nam`,
      VG: `Virgin Islands, British`,
      VI: `Virgin Islands, U.S.`,
      WF: `Wallis and Futuna`,
      EH: `Western Sahara`,
      YE: `Yemen`,
      ZM: `Zambia`,
      ZW: `Zimbabwe`,
    },
    eucountries: {
      AT: `Austria`,
      BE: `Belgium`,
      BG: `Bulgaria`,
      HR: `Croatia`,
      CY: `Cyprus`,
      CZ: `Czech Republic`,
      DK: `Denmark`,
      EE: `Estonia`,
      FI: `Finland`,
      FR: `France`,
      DE: `Germany`,
      GR: `Greece`,
      HU: `Hungary`,
      IE: `Ireland`,
      IT: `Italy`,
      LV: `Latvia`,
      LT: `Lithuania`,
      LU: `Luxembourg`,
      MT: `Malta`,
      NL: `Netherlands`,
      PL: `Poland`,
      PT: `Portugal`,
      RO: `Romania`,
      SK: `Slovakia`,
      SI: `Slovenia`,
      ES: `Spain`,
      SE: `Sweden`,
      GB: `United Kingdom`,
    },
    eeacountries: { NO: `Norway`, IS: `Iceland`, LI: `Liechtenstein` },
    usstates: {
      AL: `Alabama`,
      AK: `Alaska`,
      AS: `American Samoa`,
      AZ: `Arizona`,
      AR: `Arkansas`,
      CA: `California`,
      CO: `Colorado`,
      CT: `Connecticut`,
      DE: `Delaware`,
      DC: `District of Columbia`,
      FM: `Federated States of Micronesia`,
      FL: `Florida`,
      GA: `Georgia`,
      GU: `Guam`,
      HI: `Hawaii`,
      ID: `Idaho`,
      IL: `Illinois`,
      IN: `Indiana`,
      IA: `Iowa`,
      KS: `Kansas`,
      KY: `Kentucky`,
      LA: `Louisiana`,
      ME: `Maine`,
      MH: `Marshall Islands`,
      MD: `Maryland`,
      MA: `Massachusetts`,
      MI: `Michigan`,
      MN: `Minnesota`,
      MS: `Mississippi`,
      MO: `Missouri`,
      MT: `Montana`,
      NE: `Nebraska`,
      NV: `Nevada`,
      NH: `New Hampshire`,
      NJ: `New Jersey`,
      NM: `New Mexico`,
      NY: `New York`,
      NC: `North Carolina`,
      ND: `North Dakota`,
      MP: `Northern Mariana Islands`,
      OH: `Ohio`,
      OK: `Oklahoma`,
      OR: `Oregon`,
      PW: `Palau`,
      PA: `Pennsylvania`,
      PR: `Puerto Rico`,
      RI: `Rhode Island`,
      SC: `South Carolina`,
      SD: `South Dakota`,
      TN: `Tennessee`,
      TX: `Texas`,
      UT: `Utah`,
      VT: `Vermont`,
      VI: `U.S. Virgin Islands`,
      VA: `Virginia`,
      WA: `Washington`,
      WV: `West Virginia`,
      WI: `Wisconsin`,
      WY: `Wyoming`,
      AA: `Armed Forces Americas`,
      AE: `Armed Forces`,
      AP: `Armed Forces Pacific`,
    },
  },
}.countrycodes;
function qc(e, t) {
  switch (e.preference_state) {
    case 0:
    case 1:
      return !0;
    case 2:
      return !1;
    default:
      switch (t) {
        case `youtube`:
          return e.third_party_content?.youtube;
        case `vimeo`:
          return e.third_party_content?.vimeo;
        case `sketchfab`:
          return e.third_party_content?.sketchfab;
        case `generic`:
          return !1;
      }
  }
}
function Jc(e) {
  switch (e.preference_state) {
    case 0:
    case 1:
      return !1;
    default:
      return !0;
  }
}
async function Yc(e, t, r, i) {
  if (n(i)) return { version: 1, preference_state: 0 };
  if (t) {
    let t = (await he.GetCookiePreferences(e, {}))
      .Body()
      .toObject().preferences;
    if (t && t.version !== void 0 && t.version != 0) return t;
  }
  try {
    let e = Se(De);
    if (e) {
      let t = JSON.parse(e);
      if (t && t.version !== void 0 && t.version != 0) return t;
    }
  } catch {}
  return r in Kc.eucountries || r in Kc.eeacountries || r === `CH`
    ? { version: 1, preference_state: 4 }
    : { version: 1, preference_state: 0 };
}
function Xc(e) {
  return {
    queryKey: [`CookiePreferences`],
    queryFn: () => Yc(e, re.logged_in, s.COUNTRY, s.EREALM),
  };
}
function Zc() {
  let e = je();
  return ze(Xc(e));
}
function Qc(e) {
  let { data: t } = Zc();
  return t ? qc(t, e) : void 0;
}
function $c() {
  let { data: e } = Zc();
  return e ? !Jc(e) : void 0;
}
var el = 20,
  tl = /^.*youtube[^v]+v=(.{11}).*/,
  nl = /^.*youtu\.be\/(.{11}).*/,
  rl = /^.*youtube.*\/embed\/(.{11}).*/,
  il = /^.*[?&]t=([^&]+)(?:&|$)/,
  al = /^(?:(?:([\d]+)h)?(?:([\d]+)m)?(?:([\d]+)s)?|([\d]+))$/;
function ol(e) {
  return (
    e?.length < el ? void 0 : tl.exec(e) || nl.exec(e) || rl.exec(e)
  )?.[1];
}
function sl(e) {
  return il.exec(e)?.[1];
}
function cl(e) {
  let t = al.exec(e);
  if (!(t?.[1] || t?.[2] || t?.[3] || t?.[4])) return;
  if (t?.[4]) return parseInt(t?.[4]);
  let n = 0;
  return (
    t?.[1] && (n += 3600 * parseInt(t[1])),
    t?.[2] && (n += 60 * parseInt(t[2])),
    t?.[3] && (n += parseInt(t[3])),
    n
  );
}
function ll(e) {
  let t = ol(e);
  if (!t) return;
  let n = sl(e);
  return { strVideoID: t, nStartSeconds: n ? cl(n) : void 0 };
}
function ul(e) {
  let t = C(e, e.options);
  return (0, K.jsx)(`span`, { ref: t, style: { fontSize: 0 } });
}
var dl = W.forwardRef(function (e, t) {
    let { onLeave: n, onEnter: r, options: i, ...a } = e,
      o = C(e, e.options),
      s = le(o, t);
    return (0, K.jsx)(`div`, { ref: s, ...a });
  }),
  fl = 0,
  pl = [];
function ml(e) {
  if (fl == 2) e && e();
  else {
    if (fl == 0) {
      let e = document.createElement(`script`);
      e.src = `https://www.youtube.com/iframe_api`;
      let t = document.getElementsByTagName(`script`)[0];
      (t.parentNode?.insertBefore(e, t), (window.onYouTubeIframeAPIReady = gl));
    }
    e && (pl.includes(e) || pl.push(e));
  }
}
function hl(e) {
  b(pl, e);
}
function gl() {
  fl = 2;
  for (let e of pl) e();
  pl = [];
}
var Y = class e extends W.Component {
  m_strPlayerID = ``;
  m_player = null;
  m_playerContainer = null;
  m_bPlayerReady = !1;
  static s_nPlayerIndex = 0;
  constructor(t) {
    (super(t),
      (this.m_strPlayerID = `YoutubePlayer_` + e.s_nPlayerIndex++),
      (this.state = { bYoutubeLoaded: !1 }));
  }
  componentWillUnmount() {
    (this.DestroyPlayer(), hl(this.OnYoutubeScriptsReady));
  }
  shouldComponentUpdate(e, t) {
    if (!this.m_player) return !1;
    let n = this.props;
    return n.autoplay != e.autoplay ||
      n.controls != e.controls ||
      n.showInfo != e.showInfo ||
      n.video != e.video
      ? (this.CreatePlayer(e), !1)
      : ((n.width != e.width || n.height != e.height) &&
          this.m_bPlayerReady &&
          e.width &&
          e.height &&
          this.m_player.setSize(e.width, e.height),
        n.forcePause != e.forcePause);
  }
  componentDidUpdate(e) {
    e.forcePause != this.props.forcePause && this.ApplyForcePause();
  }
  ApplyForcePause() {
    this.m_player &&
      this.m_bPlayerReady &&
      (this.props.forcePause
        ? typeof this.m_player.pauseVideo == `function` &&
          this.m_player.pauseVideo()
        : typeof this.m_player.playVideo == `function` &&
          this.m_player.playVideo());
  }
  DestroyPlayer() {
    if (this.m_player)
      try {
        (this.m_player.stopVideo && this.m_player.stopVideo(),
          this.m_player.destroy && this.m_player.destroy());
      } catch {
      } finally {
        this.m_player = null;
      }
  }
  BindPlayerContainer(e) {
    e &&
      this.m_playerContainer != e &&
      ((this.m_playerContainer = e),
      this.DestroyPlayer(),
      ml(this.OnYoutubeScriptsReady));
  }
  OnYoutubeScriptsReady() {
    this.CreatePlayer(this.props);
  }
  CreatePlayer(e) {
    if ((this.DestroyPlayer(), !this.m_playerContainer)) return;
    let t = e.autoplay === !1 ? 0 : 1,
      n = +(e.showInfo === !0),
      r = +(e.controls === !0),
      i = +(e.showFullscreenBtn === !0),
      a = +(e.playsInline === !0),
      o = {
        width: e.width === void 0 ? void 0 : String(e.width),
        height: e.height === void 0 ? void 0 : String(e.height),
        videoId: e.video,
        host: `https://www.youtube-nocookie.com`,
        playerVars: {
          autoplay: t,
          showinfo: n,
          autohide: 1,
          fs: i,
          modestbranding: 1,
          rel: 0,
          playsinline: a,
          iv_load_policy: 3,
          controls: r,
          start: e.startSeconds,
        },
        events: {
          onReady: this.OnPlayerReady,
          onStateChange: this.OnPlayerStateChange,
          onError: this.OnError,
        },
      },
      s = this.m_playerContainer.firstElementChild;
    ((this.m_bPlayerReady = !1), (this.m_player = new YT.Player(s, o)));
  }
  OnPlayerReady(e) {
    if (
      ((this.m_bPlayerReady = !0),
      this.props.onVideoInfoChanged && this.m_player)
    ) {
      let e = this.m_player.getVideoData(),
        t = { strAuthor: ``, strTitle: ``, strVideoID: `` };
      (e.author && (t.strAuthor = e.author),
        e.title && (t.strTitle = e.title),
        e.video_id && (t.strVideoID = e.video_id),
        this.props.onVideoInfoChanged(t));
    }
    (this.props.width &&
      this.props.height &&
      this.m_player?.setSize(this.props.width, this.props.height),
      this.props.forcePause
        ? this.ApplyForcePause()
        : this.props.autoplay && this.m_player?.playVideo(),
      this.props.onPlayerReady && this.props.onPlayerReady());
  }
  OnPlayerStateChange(e) {
    switch (e.data) {
      case YT.PlayerState.UNSTARTED:
        break;
      case YT.PlayerState.BUFFERING:
        this.props.onBuffering && this.props.onBuffering();
        break;
      case YT.PlayerState.PLAYING:
        this.props.onPlaying && this.props.onPlaying();
        break;
      case YT.PlayerState.PAUSED:
        this.props.onPaused && this.props.onPaused();
        break;
      case YT.PlayerState.ENDED:
        this.props.onMovieEnd && this.props.onMovieEnd();
    }
  }
  OnError(e) {
    (console.log(`Youtube: Playback failed`, e),
      this.props.onError && this.props.onError(e));
  }
  OnPlayerLeftView() {
    this.props.autopause &&
      this.m_player &&
      this.m_bPlayerReady &&
      this.m_player.pauseVideo();
  }
  PlayVideo(e) {
    this.m_player &&
      this.m_bPlayerReady &&
      (e && this.m_player.seekTo(0, !0), this.m_player.playVideo());
  }
  render() {
    return (0, K.jsx)(_l, {
      video: this.props.video,
      children: (0, K.jsx)(
        dl,
        {
          onLeave: this.props.autopause ? this.OnPlayerLeftView : void 0,
          ref: this.BindPlayerContainer,
          className: L(`YoutubePlayer`, this.props.classnames),
          children: (0, K.jsx)(Ct, { className: `YoutubePlayerThrobber` }),
        },
        this.m_strPlayerID,
      ),
    });
  }
};
(c([l], Y.prototype, `BindPlayerContainer`, null),
  c([l], Y.prototype, `OnYoutubeScriptsReady`, null),
  c([l], Y.prototype, `CreatePlayer`, null),
  c([l], Y.prototype, `OnPlayerReady`, null),
  c([l], Y.prototype, `OnPlayerStateChange`, null),
  c([l], Y.prototype, `OnError`, null),
  c([l], Y.prototype, `OnPlayerLeftView`, null),
  c([l], Y.prototype, `PlayVideo`, null));
function _l(e) {
  let { video: t, children: n } = e;
  return Qc(`youtube`)
    ? n
    : (0, K.jsx)(`a`, {
        href: `https://www.youtube.com/watch?v=${t}`,
        children: j(`#EventCalendar_WatchYouTubeVideo`),
      });
}
function vl(e) {
  let t = new URLSearchParams({
    autoplay: e.autoplay ? `1` : `0`,
    controls: e.controls ? `1` : `0`,
    fs: e.showFullscreenBtn ? `1` : `0`,
    playsinline: e.playsInline ? `1` : `0`,
    rel: `0`,
    iv_load_policy: `3`,
    modestbranding: `1`,
    enablejsapi: `1`,
  });
  return (
    e.startSeconds && t.set(`start`, String(e.startSeconds)),
    `https://www.youtube-nocookie.com/embed/${encodeURIComponent(e.video)}?${t.toString()}`
  );
}
function yl(e) {
  let { video: t, autopause: n, className: r } = e,
    i = W.useRef(null),
    a = W.useRef(null),
    o = W.useRef(void 0),
    s = W.useCallback(() => {
      typeof i.current?.pauseVideo == `function` && i.current.pauseVideo();
    }, []),
    c = W.useCallback((e) => {
      o.current = e.isIntersecting;
    }, []),
    l = C({ onLeave: n ? s : void 0, onIntersectionChange: c }),
    u = le(a, l);
  return (
    W.useEffect(() => {
      let e = () => {
          o.current === !1 && s();
        },
        t = () => {
          a.current &&
            (i.current = new YT.Player(a.current, { events: { onReady: e } }));
        };
      return (
        n && ml(t),
        () => {
          (hl(t), (i.current = null));
        }
      );
    }, [n, s]),
    (0, K.jsx)(`iframe`, {
      ref: u,
      className: r,
      src: vl(e),
      title: t,
      allow: `autoplay; encrypted-media; picture-in-picture; web-share`,
      allowFullScreen: !0,
      frameBorder: 0,
    })
  );
}
function bl(e) {
  return e
    .replace(/&lt;/g, `<`)
    .replace(/&gt;/g, `>`)
    .replace(/&quot;/g, `"`)
    .replace(/&amp;/g, `&`);
}
async function xl(e) {
  let t =
      s.STORE_BASE_URL +
      `events/ajaxgetdynamiceventmetadata?` +
      new URLSearchParams(e).toString(),
    n = await fetch(t, { credentials: `include` });
  if (!n.ok) throw Error(`${t} answered ${n.status}`);
  return await n.json();
}
function Sl(e) {
  return [`DynamicEventMetadata`, `youtube`, e];
}
function Cl(e, t = !0) {
  return {
    queryKey: Sl(e),
    queryFn: async () => {
      let t = await xl({ youtubevideoids: e }),
        n = t.youtube?.find((t) => t.videoid == e) ?? t.youtube?.[0];
      if (!n) throw Error(`no metadata for youtube video ${e}`);
      return { ...n, title: bl(n.title), description: bl(n.description) };
    },
    enabled: t && !0,
    staleTime: 36e5,
    retry: !1,
  };
}
function wl(e, t = !0) {
  return ze(Cl(e, t));
}
function Tl(e) {
  return [`DynamicEventMetadata`, `sharedfile`, e];
}
function El(e) {
  return {
    queryKey: Tl(e),
    queryFn: async () => {
      let t = await xl({ sharedfileids: e }),
        n =
          t.sharedfiles?.find((t) => t.sharedfileid == e) ?? t.sharedfiles?.[0];
      if (!n) throw Error(`no metadata for shared file ${e}`);
      return {
        ...n,
        title: bl(n.title),
        description: bl(n.description),
        type: bl(n.type),
      };
    },
    enabled: !0,
    staleTime: 36e5,
    retry: !1,
  };
}
function Dl(e) {
  return ze(El(e));
}
var Ol = `brm0OeRsTm4-`,
  kl = `pcxkPBR3wVQ-`,
  Al = `Mamx1lJ2lKQ-`,
  jl = `MCiiNDFcgvA-`,
  Ml = `wDoQNUlMcwk-`,
  Nl = `AiYAf8NbQ-E-`,
  Pl = (function (e) {
    return (
      (e.left = `leftthumb`),
      (e.right = `rightthumb`),
      (e.full = `full`),
      (e.summary = `summary`),
      e
    );
  })({});
function Fl(e) {
  return e == `full` ? Al : L(kl, e == `leftthumb` ? Ml : Nl);
}
function Il(e) {
  let {
      videoID: t,
      bShowVideoImmediately: n,
      bAutoPlay: r,
      nStartSeconds: i,
      align: a = `full`,
    } = e,
    [o, c] = (0, W.useState)(!n),
    { data: l, isSuccess: u } = wl(t, o);
  if (o) {
    let e = l?.title ?? j(`#Loading`),
      n = l?.views ?? `0`,
      r = l?.description ?? ``,
      i = () => c(!1);
    return (0, K.jsxs)(`div`, {
      className: Ic.Box,
      role: `button`,
      tabIndex: 0,
      onClick: i,
      onKeyDown: (e) => {
        (e.key == `Enter` || e.key == ` `) && (e.preventDefault(), i());
      },
      children: [
        (0, K.jsx)(Lc, {
          strURL: `https://img.youtube.com/vi/` + t + `/0.jpg`,
        }),
        (0, K.jsxs)(Rc, {
          children: [
            (0, K.jsx)(zc, {
              children: j(`#EventEditor_YouTubeVideoTitle`, e),
            }),
            (0, K.jsx)(Wc, {
              children: j(`#EventEditor_YouTubeVideoViews`, rt(Number(n))),
            }),
            (0, K.jsxs)(Gc, {
              children: [u && r, !u && (0, K.jsx)(Ct, { size: `medium` })],
            }),
          ],
        }),
      ],
    });
  }
  return (0, K.jsx)(_l, {
    video: t,
    children: (0, K.jsxs)(`div`, {
      className: L(Ol, Fl(a)),
      id: t,
      children: [
        (0, K.jsx)(`img`, {
          className: jl,
          alt: ``,
          src:
            s.COMMUNITY_CDN_URL +
            `public/shared/images/responsive/youtube_16x9_placeholder.gif`,
        }),
        (0, K.jsx)(yl, {
          video: t,
          autoplay: r ?? !1,
          startSeconds: i,
          controls: !0,
          playsInline: !0,
          autopause: !0,
          showFullscreenBtn: !0,
        }),
      ],
    }),
  });
}
function Ll(e, t) {
  if (s.EREALM === ne.k_ESteamRealmChina) return null;
  let n = ll(e);
  return n?.strVideoID === void 0
    ? bt(e, t?.event)
    : (0, K.jsx)(Il, {
        videoID: n.strVideoID,
        nStartSeconds: n.nStartSeconds,
        bShowVideoImmediately: !1,
      });
}
function Rl() {
  return s.EREALM === ne.k_ESteamRealmChina;
}
function zl(e) {
  if (Rl()) return null;
  let t = X(e.args);
  if (t) {
    let e = t.split(`;`);
    if (e.length == 2) {
      let t = e[0],
        n = e[1].toLocaleLowerCase();
      return (0, K.jsx)(Il, {
        videoID: t,
        align: n,
        bShowVideoImmediately: !0,
      });
    }
  }
  return (0, K.jsx)(W.Fragment, {});
}
function Bl(e) {
  if (Rl() || s.COUNTRY.toLocaleUpperCase() == `CN`) return Tc(e);
  let t = X(e.args, `youtubeid`),
    n = X(e.args, `size`),
    r = X(e.args, `seconds`);
  return (0, K.jsx)(Il, {
    videoID: t,
    nStartSeconds: r ? Number.parseInt(r) : void 0,
    align: n,
    bShowVideoImmediately: !0,
  });
}
var Vl = new Map([
  [`b`, { Constructor: Ul, autocloses: !1 }],
  [`i`, { Constructor: Wl, autocloses: !1 }],
  [`h1`, { Constructor: Xl, autocloses: !1, skipFollowingNewline: !0 }],
  [`h2`, { Constructor: Zl, autocloses: !1, skipFollowingNewline: !0 }],
  [`h3`, { Constructor: Ql, autocloses: !1, skipFollowingNewline: !0 }],
  [`h4`, { Constructor: $l, autocloses: !1, skipFollowingNewline: !0 }],
  [`h5`, { Constructor: eu, autocloses: !1, skipFollowingNewline: !0 }],
  [`center`, { Constructor: tu, autocloses: !1 }],
  [`smalltext`, { Constructor: nu, autocloses: !1, skipFollowingNewline: !0 }],
  [`u`, { Constructor: Gl, autocloses: !1 }],
  [`strike`, { Constructor: Kl, autocloses: !1 }],
  [`spoiler`, { Constructor: ru, autocloses: !1 }],
  [`hr`, { Constructor: iu, autocloses: !1 }],
  [`noparse`, { Constructor: _u, autocloses: !1 }],
  [`url`, { Constructor: su, autocloses: !1 }],
  [`quote`, { Constructor: uu, autocloses: !1 }],
  [`pullquote`, { Constructor: du, autocloses: !1 }],
  [`code`, { Constructor: fu, autocloses: !1 }],
  [`c`, { Constructor: pu, autocloses: !1 }],
  [`list`, { Constructor: mu, autocloses: !1, skipInternalNewline: !0 }],
  [`olist`, { Constructor: hu, autocloses: !1, skipInternalNewline: !0 }],
  [`*`, { Constructor: gu, autocloses: !0, skipInternalNewline: !0 }],
  [`table`, { Constructor: vu, autocloses: !1, skipInternalNewline: !0 }],
  [
    `tr`,
    {
      Constructor: bu,
      autocloses: !1,
      skipInternalNewline: !0,
      skipFollowingNewline: !0,
    },
  ],
  [
    `th`,
    {
      Constructor: Su,
      autocloses: !1,
      skipInternalNewline: !0,
      skipFollowingNewline: !0,
    },
  ],
  [
    `td`,
    {
      Constructor: Cu,
      autocloses: !1,
      skipInternalNewline: !0,
      skipFollowingNewline: !0,
    },
  ],
  [
    `expand`,
    {
      Constructor: Tu,
      autocloses: !1,
      skipInternalNewline: !0,
      allowWrapTextForCopying: !0,
    },
  ],
  [`calendarevent`, { Constructor: Eu, autocloses: !0 }],
  [`doclink`, { Constructor: cu, autocloses: !1 }],
  [`color`, { Constructor: au, autocloses: !1 }],
  [`bgcolor`, { Constructor: ou, autocloses: !1 }],
  [`p`, { Constructor: ql, autocloses: !1, skipFollowingNewline: !0 }],
]);
function X(e, t) {
  return t === void 0 ? e[``] : e[t];
}
function Hl(e, t) {
  return (n) => e({ ...n, className: t });
}
function Ul(e) {
  return (0, K.jsx)(`b`, { className: Is, children: e.children });
}
function Wl(e) {
  return (0, K.jsx)(`i`, {
    className: L(Ls, `BB_Italic`),
    children: e.children,
  });
}
function Gl(e) {
  return (0, K.jsx)(`u`, { className: Ks, children: e.children });
}
function Kl(e) {
  return (0, K.jsx)(`s`, { className: qs, children: e.children });
}
function ql(e) {
  return (0, K.jsxs)(`p`, {
    className: Rs,
    children: [e.children, (0, K.jsx)(`wbr`, {})],
  });
}
function Jl(e) {
  return (0, K.jsxs)(`div`, {
    className: Rs,
    role: `paragraph`,
    children: [e.children, (0, K.jsx)(`wbr`, {})],
  });
}
function Yl(e, t, n) {
  let r = X(t.args, `id`);
  return (
    (r ||= X(t.args)),
    r &&
      typeof r == `string` &&
      r.length > 0 &&
      r[0] === `#` &&
      (r = r.substring(1)),
    (0, K.jsx)(e, {
      id: r || void 0,
      className: L(n, t.className),
      children: t.children,
    })
  );
}
function Xl(e) {
  return Yl(`h1`, e, L(zs, `BB_Header1`));
}
function Zl(e) {
  return Yl(`h2`, e, L(Bs, `BB_Header2`));
}
function Ql(e) {
  return Yl(`h3`, e, L(Vs, `BB_Header3`));
}
function $l(e) {
  return Yl(`h4`, e, L(Hs, `BB_Header4`));
}
function eu(e) {
  return Yl(`h5`, e, L(Us, `BB_Header5`));
}
function tu(e) {
  let t = X(e.args, `id`);
  return (
    t &&
      typeof t == `string` &&
      t.length > 0 &&
      t[0] === `#` &&
      (t = t.substring(1)),
    (0, K.jsx)(`span`, {
      id: t || void 0,
      className: L(Ws, `BB_Center`),
      children: e.children,
    })
  );
}
function nu(e) {
  return Yl(`div`, e, L(Gs, `BB_SmallText`));
}
function ru(e) {
  let [t, n] = W.useState(!1),
    r = W.useCallback(() => {
      n(!t);
    }, [t]);
  return (0, K.jsx)(R, {
    className: L(Js, t && `YDb-da9VezY-`),
    focusable: !0,
    onActivate: r,
    onOKActionDescription: j(
      t ? `#Bbcode_Spoiler_Hide` : `#Bbcode_Spoiler_Show`,
    ),
    children: (0, K.jsx)(`span`, { className: Ys, children: e.children }),
  });
}
function iu(e) {
  return (0, K.jsx)(`hr`, { className: rc });
}
function au(e) {
  let t = X(e.args);
  return (0, K.jsx)(`span`, { style: { color: t }, children: e.children });
}
function ou(e) {
  let t = X(e.args);
  return (0, K.jsx)(`span`, {
    style: { backgroundColor: t },
    children: e.children,
  });
}
function su(e) {
  let t = Va(X(e.args));
  if (!t) {
    let n = e.children;
    typeof n == `string` && dt(n) && (t = Va(n));
  }
  let n = X(e.args, `style`) == `button` ? dc : void 0,
    r = n && X(e.args, `buttoncolor`),
    i = X(e.args, `id`);
  return (
    i &&
      typeof i == `string` &&
      i.length > 0 &&
      i[0] === `#` &&
      (i = i.substring(1)),
    t === void 0 && !i
      ? e.children || ``
      : t === void 0 || (typeof t == `string` && t.length > 0 && t[0] == `#`)
        ? (0, K.jsx)(`a`, { href: t ?? null, id: i, children: e.children })
        : (0, K.jsx)(lu, {
            className: n,
            href: t,
            id: i,
            style: { backgroundColor: r },
            children: e.children,
          })
  );
}
function cu(e) {
  let t = X(e.args),
    n = X(e.args, `style`) == `button` ? dc : void 0,
    r = n && X(e.args, `buttoncolor`);
  return (0, K.jsx)(lu, {
    className: n,
    style: { backgroundColor: r },
    href: `${I.PARTNER_BASE_URL}doc/${t}`,
    children: e.children,
  });
}
var lu = (e) => {
  let { href: t, ...n } = e,
    r = Ot(t ?? ``),
    i;
  Ge(r)
    ? ((r = (I.IN_CLIENT ? `steam://openurl_external/` : ``) + Pe(r)),
      (i = `noopener nofollow`))
    : (r = nt(r));
  let a =
    typeof e.children == `string` &&
    e.children.length > 0 &&
    t &&
    !t.startsWith(`steam://`)
      ? Qe(t)
      : void 0;
  return (0, K.jsx)(At, {
    toolTipContent: a,
    direction: `top`,
    children: (0, K.jsx)(Tt, { ...n, href: r, rel: i, children: e.children }),
  });
};
function uu(e) {
  let t = X(e.args, `author`);
  return (0, K.jsxs)(`blockquote`, {
    className: L(Xs, e.className),
    children: [
      !!t &&
        (0, K.jsxs)(`div`, {
          className: `iZjggU7O-fs-`,
          children: [
            j(`#Bbcode_Originally_Posted_By`) + ` `,
            ` `,
            (0, K.jsx)(`b`, { children: t + `:` }),
          ],
        }),
      e.children,
    ],
  });
}
function du(e) {
  return (0, K.jsx)(`div`, { className: Zs, children: e.children });
}
function fu(e) {
  return (0, K.jsx)(`code`, { className: $s, children: e.children });
}
function pu(e) {
  return (0, K.jsx)(`code`, { className: Qs, children: e.children });
}
function mu(e) {
  return (0, K.jsx)(`ul`, {
    className: L(ec, `bullets`),
    children: e.children,
  });
}
function hu(e) {
  return (0, K.jsx)(`ol`, { className: tc, children: e.children });
}
function gu(e) {
  let t = X(e.args, `id`);
  return (
    t &&
      typeof t == `string` &&
      t.length > 0 &&
      t[0] === `#` &&
      (t = t.substring(1)),
    (0, K.jsx)(`li`, { className: nc, id: t || void 0, children: e.children })
  );
}
function _u(e) {
  return e.children;
}
function vu(e) {
  let t = X(e.args, `noborder`),
    n = X(e.args, `equalcells`),
    r = X(e.args, `colwidth`);
  return (0, K.jsxs)(`table`, {
    className: L(ic, `BB_Table`, t && `b20E2IrghSY-`, n && `zJnyxE63CCk-`),
    children: [
      r &&
        (0, K.jsx)(`colgroup`, {
          children: r.split(`,`).map((e, t) => (0, K.jsx)(yu, { width: e }, t)),
        }),
      (0, K.jsx)(`tbody`, { children: e.children }),
    ],
  });
}
function yu(e) {
  let { width: t } = e,
    n;
  return (
    t && parseInt(t) > 0 && (n = { width: `${t}px` }),
    (0, K.jsx)(`col`, { style: n })
  );
}
function bu(e) {
  return (0, K.jsx)(`tr`, {
    className: L(ac, `BB_TableRow`),
    children: e.children,
  });
}
function xu(e, t) {
  let n = X(t.args, `width`),
    r = X(t.args, `colspan`),
    i = X(t.args, `rowspan`),
    a = {};
  return (
    r && parseInt(r) > 1 && (a.colSpan = parseInt(r)),
    i && parseInt(i) > 1 && (a.rowSpan = parseInt(i)),
    (0, K.jsx)(e, {
      className: L(oc, e == `td` && `BB_TableData`),
      ...a,
      style: n ? { width: n } : void 0,
      children: t.children,
    })
  );
}
function Su(e) {
  return xu(`th`, e);
}
function Cu(e) {
  return xu(`td`, e);
}
function wu(e, t, n, r) {
  switch (e) {
    case `details`:
      return {
        collapsed: `#Bbcode_Expand_Details_Collapsed`,
        expanded: `#Bbcode_Expand_Details_Expanded`,
        style: void 0,
      };
    case `spoiler`:
      return {
        collapsed: `#Bbcode_Expand_Spoiler_Collapsed`,
        expanded: `#Bbcode_Expand_Spoiler_Expanded`,
        style: void 0,
      };
    case `title`:
      return {
        collapsed: t || n || `#Bbcode_Expand_ShowMore_Collapsed`,
        expanded: t || r || `#Bbcode_Expand_ShowMore_Expanded`,
        style: uc,
      };
    default:
    case `showmore`:
      return {
        collapsed: `#Bbcode_Expand_ShowMore_Collapsed`,
        expanded: `#Bbcode_Expand_ShowMore_Expanded`,
        style: void 0,
      };
  }
}
function Tu(e) {
  let t = !!X(e.args, `expanded`),
    [n, r] = W.useState(t),
    i = X(e.args, `title`),
    a = X(e.args, `collapsed_str`),
    o = X(e.args, `expanded_str`),
    s = wu(X(e.args, `type`), i, a, o);
  return (0, K.jsxs)(`div`, {
    className: L({
      [sc]: !0,
      [s.style ?? ``]: s.style != null,
      [void 0]: n,
      [void 0]: !n,
      BBCodeExpanded: n,
      BBCodeCollapsed: !n,
    }),
    children: [
      (0, K.jsxs)(`div`, {
        className: cc,
        onClick: () => r(!n),
        children: [
          j(n ? s.expanded : s.collapsed),
          (0, K.jsx)(`div`, {
            className: lc,
            children: (0, K.jsx)(Ne, { angle: n ? 180 : 0 }),
          }),
        ],
      }),
      n &&
        (0, K.jsx)(`div`, { className: `Lwo0pX9leRw-`, children: e.children }),
    ],
  });
}
function Eu(e) {
  let t = X(e.args, `title`),
    n = X(e.args, `start`) ?? X(e.args, `datetime`),
    r = X(e.args, `end`) ?? X(e.args, `datetime`),
    i = X(e.args, `body`) ?? null,
    a = X(e.args, `location`) ?? null,
    o = X(e.args, `id`) ?? ``,
    s = new Date(n),
    c = `${s.getUTCFullYear()}${(`0` + (s.getUTCMonth() + 1)).slice(-2)}${(`0` + s.getUTCDate()).slice(-2)}T${(`0` + s.getUTCHours()).slice(-2)}${(`0` + s.getUTCMinutes()).slice(-2)}00Z`,
    l = new Date(r),
    u = `${l.getUTCFullYear()}${(`0` + (l.getUTCMonth() + 1)).slice(-2)}${(`0` + l.getUTCDate()).slice(-2)}T${(`0` + l.getUTCHours()).slice(-2)}${(`0` + l.getUTCMinutes()).slice(-2)}00Z`,
    d;
  try {
    let e = `BEGIN:VCALENDAR\r
`;
    ((e += `VERSION:2.0\r
`),
      (e += `BEGIN:VEVENT\r
`),
      (e += `DTSTART:${c}\r\n`),
      (e += `DTEND:${u}\r\n`),
      (e += `SUMMARY:${t.replace(
        `
`,
        `\\n`,
      )}\r\n`),
      i &&
        (e += `DESCRIPTION:${i.replace(
          `
`,
          `\\n`,
        )}\r\n`),
      a &&
        (e += `LOCATION:${a.replace(
          `
`,
          `\\n`,
        )}\r\n`),
      (e += `END:VEVENT\r
`),
      (e += `END:VCALENDAR\r
`),
      (d = `data:text/calendar;charset=utf-8;base64,${Os.fromByteArray(new TextEncoder().encode(e))}`));
  } catch (e) {
    console.error(e);
  }
  let f = `https://calendar.google.com/calendar/render?action=TEMPLATE`;
  ((f += `&text=${encodeURI(t)}`),
    (f += `&details=${encodeURI(i)}`),
    (f += `&dates=${encodeURI(c + `/` + u)}`));
  let p = (e) => {
    if (`ReactNativeWebView` in window) {
      let n = window.ReactNativeWebView,
        r = {
          event_name: `addcalendarevent`,
          tsStart: s.getTime(),
          tsEnd: l.getTime(),
          strTitle: t,
          strNotes: i,
          strLocation: a,
        };
      (n.postMessage(JSON.stringify(r)), e.preventDefault());
    }
  };
  return (0, K.jsxs)(`div`, {
    className: L(`SaleSectionCalendarEventContainer`, pc),
    id: o,
    children: [
      d &&
        (0, K.jsx)(`a`, {
          className: L(`SaleSectionCalendarEventLink`, `C-B3bdlHS0I-`),
          href: d,
          onClick: p,
          download: `calendar.ics`,
          children: `Apple`,
        }),
      (0, K.jsx)(`a`, {
        className: L(`SaleSectionCalendarEventLink`, mc),
        href: f,
        children: `Google`,
      }),
      d &&
        (0, K.jsx)(`a`, {
          className: L(`SaleSectionCalendarEventLink`, `C-B3bdlHS0I-`),
          href: d,
          onClick: p,
          download: `calendar.ics`,
          children: `Outlook`,
        }),
    ],
  });
}
function Du(e) {
  return new Pa(new Ma());
}
function Ou() {
  return new Map([...Array.from(Vl.entries())]);
}
function ku(e) {
  let { text: t, languageOverride: n } = e,
    [r] = (0, W.useState)(new Ba(Ou(), Du, n ?? s.LANGUAGE));
  return (0, K.jsx)(K.Fragment, { children: r.ParseBBCode(t, {}) });
}
var Au = `L3HaktJsWWA-`,
  ju = `YebKQISqLCs-`,
  Mu = `Ct9yU89TArw-`,
  Nu = `_7-cDUja4KeQ-`,
  Pu = `PBXxHejQZTU-`,
  Fu = `JX6irDhLeng-`,
  Iu = B((e) => {
    let t = st(e.photo, g(s.LANGUAGE)),
      n = t ? (typeof t == `string` ? t : t[1]) : void 0,
      r = !!e.title,
      i = !!e.company;
    return (0, K.jsxs)(`div`, {
      className: Mu,
      onMouseLeave: e.fnClose,
      children: [
        (0, K.jsxs)(`div`, {
          className: Nu,
          children: [
            e.photo && (0, K.jsx)(`img`, { src: n }),
            (0, K.jsxs)(`div`, {
              className: Pu,
              children: [
                (0, K.jsx)(`div`, { children: e.name }),
                (r || i) &&
                  (0, K.jsxs)(`div`, {
                    children: [
                      r &&
                        (0, K.jsx)(`span`, {
                          className: `zv2bYEkwS4A-`,
                          children: e.title,
                        }),
                      r && i && (0, K.jsx)(`span`, { children: `, ` }),
                      i && (0, K.jsx)(`span`, { children: e.company }),
                    ],
                  }),
              ],
            }),
          ],
        }),
        e.bio &&
          (0, K.jsxs)(`div`, {
            className: `sAGOlXZOYoQ-`,
            children: [
              e.bio,
              e.bioString && (0, K.jsx)(ku, { text: e.bioString }),
            ],
          }),
      ],
    });
  }),
  Lu = class e extends W.Component {
    static sm_embeddedElements = new Te(`presenter-hover-source-elements`);
    m_refAnchor = W.createRef();
    m_fnHidePopup = null;
    m_nScrollPosAtHoverStart = 0;
    ClosePopup() {
      Re() ||
        (this.m_fnHidePopup &&
          (this.m_fnHidePopup(),
          (this.m_fnHidePopup = null),
          window.removeEventListener(`scroll`, this.OnScroll)));
    }
    componentWillUnmount() {
      this.ClosePopup();
    }
    OnScroll() {
      Math.abs(window.scrollY - this.m_nScrollPosAtHoverStart) > 50 &&
        this.ClosePopup();
    }
    OnHover(t) {
      let n = this.m_refAnchor.current;
      if (!n) return;
      let r = {
          direction: `right`,
          bEnablePointerEvents: !0,
          style: { maxWidth: 640, minHeight: n.clientHeight },
          target: n,
        },
        i = `presenter-hover-` + Math.floor(Math.random() * 1e8);
      ((this.m_fnHidePopup = () =>
        e.sm_embeddedElements.HideElement(n.ownerDocument, i)),
        window.addEventListener(`scroll`, this.OnScroll),
        (this.m_nScrollPosAtHoverStart = window.scrollY),
        e.sm_embeddedElements.ShowElementDelayed(
          n.ownerDocument,
          150,
          (0, K.jsx)(pt, {
            ...r,
            children: (0, K.jsx)(Iu, { ...this.props, fnClose: this.OnLeave }),
          }),
          i,
        ));
    }
    OnLeave(e) {
      this.ClosePopup();
    }
    render() {
      return (0, K.jsx)(`div`, {
        className: Fu,
        ref: this.m_refAnchor,
        onMouseEnter: this.OnHover,
        onFocus: this.OnHover,
        onMouseLeave: this.OnLeave,
        onBlur: this.OnLeave,
        children: this.props.children,
      });
    }
  };
(c([l], Lu.prototype, `ClosePopup`, null),
  c([l], Lu.prototype, `OnScroll`, null),
  c([l], Lu.prototype, `OnHover`, null),
  c([l], Lu.prototype, `OnLeave`, null));
function Ru(e) {
  let {
      photo: t,
      name: n,
      title: r,
      company: i,
      hidePhotoInCompactView: a,
    } = e,
    o = st(t, g(s.LANGUAGE)),
    c = o && !a ? (typeof o == `string` ? o : o[1]) : null,
    l = !!r,
    u = !!i;
  return (0, K.jsx)(`div`, {
    className: Au,
    children: (0, K.jsx)(Lu, {
      ...e,
      children: (0, K.jsx)(`div`, {
        className: ju,
        children: (0, K.jsxs)(`div`, {
          className: Nu,
          children: [
            !!c && (0, K.jsx)(`img`, { src: c }),
            (0, K.jsxs)(`div`, {
              className: Pu,
              children: [
                (0, K.jsx)(`div`, { children: n }),
                (l || u) &&
                  (0, K.jsxs)(`div`, {
                    children: [
                      l &&
                        (0, K.jsx)(`span`, {
                          className: `zv2bYEkwS4A-`,
                          children: r,
                        }),
                      l && u && (0, K.jsx)(`span`, { children: `, ` }),
                      u && (0, K.jsx)(`span`, { children: i }),
                    ],
                  }),
              ],
            }),
          ],
        }),
      }),
    }),
  });
}
var zu = `hPeepTEP2A0-`,
  Bu = `RzxfM12jbio-`,
  Vu = `kQJ64kMGQbg-`,
  Hu = `_74WMutU3Gxc-`,
  Uu = (0, W.createContext)({});
function Wu() {
  return (0, W.useContext)(Uu);
}
var Gu = 5,
  Ku = (function (e) {
    return (
      (e[(e.None = 0)] = `None`),
      (e[(e.Play = 1)] = `Play`),
      (e[(e.Pause = 2)] = `Pause`),
      e
    );
  })({}),
  Z = class {
    m_elVideo = null;
    m_player = null;
    m_listeners = new f();
    m_persistState = {};
    m_fnOnPlaybackEnd;
    m_fnOnPlayPauseChange;
    m_fnOnMuteChange;
    m_bMuteWhenAutoplayBlocked = !1;
    m_strStatsURL = ``;
    m_bSentStats = !1;
    m_bPaused = !1;
    m_bUserInputNeeded = !1;
    m_bMuted = !1;
    m_nVolume = 1;
    m_eFailureReason = mt.Invalid;
    m_maxDimensions = null;
    m_bPlaybackStarted = !1;
    m_bBuffering = !0;
    m_bHasCaptions = !1;
    m_bShowingCaption = !1;
    m_nPlaybackTime = 0;
    m_nVideoStartTime = 0;
    m_nVideoDuration = 0;
    m_nBufferedEndTime = 0;
    constructor(e) {
      (d(this), (this.m_persistState = e || {}));
    }
    IsPaused() {
      return this.m_bPaused;
    }
    GetUserInputNeeded() {
      return this.m_bUserInputNeeded;
    }
    GetPlaybackTime() {
      return this.m_nPlaybackTime;
    }
    GetBufferedEndTime() {
      return this.m_nBufferedEndTime;
    }
    GetTimelineDuration() {
      return this.m_nVideoDuration;
    }
    GetVolume() {
      return this.m_nVolume;
    }
    GetMuted() {
      return this.m_bMuted;
    }
    GetMaxVideoDimensions() {
      return this.m_maxDimensions;
    }
    HasPlaybackStarted() {
      return this.m_bPlaybackStarted;
    }
    IsBuffering() {
      return this.m_bBuffering;
    }
    HasCaptions() {
      return this.m_bHasCaptions;
    }
    IsShowingCaption() {
      return this.m_bShowingCaption;
    }
    Start(e, t, n, r, i) {
      (this.Stop(),
        (this.m_strStatsURL = i || ``),
        (this.m_elVideo = e),
        this.m_listeners.AddEventListener(
          this.m_elVideo,
          `playing`,
          this.OnVideoPlaying,
        ),
        this.m_listeners.AddEventListener(
          this.m_elVideo,
          `pause`,
          this.OnVideoPause,
        ),
        this.m_listeners.AddEventListener(
          this.m_elVideo,
          `timeupdate`,
          this.OnVideoTimeUpdate,
        ),
        this.m_listeners.AddEventListener(
          this.m_elVideo,
          `volumechange`,
          this.OnVolumeChange,
        ),
        this.m_listeners.AddEventListener(
          this.m_elVideo,
          `ended`,
          this.OnVideoEnd,
        ),
        this.m_listeners.AddEventListener(
          this.m_elVideo,
          `valve-ended`,
          this.OnVideoValveEnded,
        ),
        this.m_listeners.AddEventListener(
          this.m_elVideo,
          `valve-bufferupdate`,
          this.OnVideoTimeUpdate,
        ),
        this.m_listeners.AddEventListener(
          this.m_elVideo,
          `valve-downloadfailed`,
          this.OnDownloadFailed,
        ),
        this.m_listeners.AddEventListener(
          this.m_elVideo,
          `valve-userinputneeded`,
          this.OnUserInputNeeded,
        ),
        this.m_listeners.AddEventListener(
          this.m_elVideo,
          `valve-metadatachanged`,
          this.OnMetadataChanged,
        ),
        this.m_listeners.AddEventListener(
          this.m_elVideo,
          `valve-captionschange`,
          this.OnCaptionsChange,
        ),
        this.m_listeners.AddEventListener(window, `pagehide`, this.SendStats),
        (this.m_player = new lt(this.m_elVideo)),
        this.m_player.SetTimeoutAfterFailedDownload(!1));
      let a =
        this.m_persistState.m_bAudioMuted !== void 0 &&
        this.m_persistState.m_bAudioMuted;
      this.SetMute(a, !0);
      let o =
        this.m_persistState.m_nPlayerVolume === void 0
          ? 1
          : this.m_persistState.m_nPlayerVolume;
      (this.SetVolume(o, !0),
        this.m_player.SetMuteOnAutoplayBlocked(this.m_bMuteWhenAutoplayBlocked),
        this.m_player.PlayMPD(t, n, r));
    }
    Stop() {
      (this.SendStats(),
        this.m_listeners.Unregister(),
        this.m_player && this.m_player.Close(),
        (this.m_elVideo = null),
        (this.m_player = null),
        (this.m_bPaused = !1),
        (this.m_bUserInputNeeded = !1),
        (this.m_nPlaybackTime = 0),
        (this.m_nVideoStartTime = 0),
        (this.m_nVideoDuration = 0),
        (this.m_nBufferedEndTime = 0));
    }
    IsInitialized() {
      return !!this.m_player && !!this.m_elVideo;
    }
    OnVideoPlaying() {
      let e = this.m_bPaused;
      ((this.m_bPaused = !1),
        (this.m_bUserInputNeeded = !1),
        e && this.m_fnOnPlayPauseChange && this.m_fnOnPlayPauseChange(!0));
    }
    OnVideoPause() {
      let e = this.m_bPaused;
      ((this.m_bPaused = !0),
        !e && this.m_fnOnPlayPauseChange && this.m_fnOnPlayPauseChange(!1));
    }
    OnVideoTimeUpdate() {
      this.IsInitialized() &&
        ((this.m_nVideoStartTime = this.m_player.GetAvailableVideoStartTime()),
        (this.m_nVideoDuration =
          this.m_player.GetBufferedLiveEdgeTime() - this.m_nVideoStartTime),
        (this.m_nPlaybackTime =
          this.m_player.GetCurrentPlayTime() - this.m_nVideoStartTime),
        (this.m_nBufferedEndTime =
          this.m_player.GetBufferedEndTime() - this.m_nVideoStartTime),
        (this.m_bBuffering = this.m_player.IsBuffering()),
        this.m_bBuffering || (this.m_bPlaybackStarted = !0));
    }
    OnVolumeChange() {
      this.IsInitialized() && this.SetMuteInternal(this.m_player.IsMuted());
    }
    OnVideoEnd() {}
    OnVideoValveEnded() {
      this.m_fnOnPlaybackEnd && this.m_fnOnPlaybackEnd();
    }
    OnDownloadFailed(e) {
      (console.log(`video download failed`, e.detail),
        (this.m_eFailureReason = e.detail || mt.PlaybackError));
    }
    OnUserInputNeeded() {
      this.m_bUserInputNeeded = !0;
    }
    OnMetadataChanged() {
      if (!this.IsInitialized()) return;
      let e = this.m_player.GetMaxWidthAndHeight();
      e &&
        ((this.m_maxDimensions &&
          this.m_maxDimensions.nWidth == e.nWidth &&
          this.m_maxDimensions.nHeight == e.nHeight) ||
          (this.m_maxDimensions = e));
    }
    OnCaptionsChange() {
      this.IsInitialized() &&
        ((this.m_bHasCaptions = this.m_player.BHasTimedText()),
        (this.m_bShowingCaption = this.m_player.IsShowingCaption()));
    }
    UserInputReceived() {
      this.IsInitialized() &&
        ((this.m_bUserInputNeeded = !1), this.m_player.SeekAndPlay(0));
    }
    SetVolume(e, t = !1) {
      this.IsInitialized() &&
        ((this.m_nVolume = e),
        this.m_player.SetVolume(e),
        !t &&
          this.m_persistState.m_fnSetPlayerVolume &&
          this.m_persistState.m_fnSetPlayerVolume(e));
    }
    SetMute(e, t = !1) {
      this.IsInitialized() &&
        (this.SetMuteInternal(e),
        this.m_player.SetMuted(e),
        !t &&
          this.m_persistState.m_fnSetAudioMuted &&
          this.m_persistState.m_fnSetAudioMuted(e));
    }
    SetMuteInternal(e) {
      this.m_bMuted != e &&
        ((this.m_bMuted = e),
        this.m_fnOnMuteChange && this.m_fnOnMuteChange(e));
    }
    TogglePlayPauseState() {
      return this.IsInitialized() ? (this.m_player.IsPaused() ? 1 : 2) : 0;
    }
    TogglePlayPause() {
      return this.IsInitialized()
        ? this.m_player.IsPaused()
          ? (this.Play(), 1)
          : (this.Pause(), 2)
        : 0;
    }
    Play() {
      this.IsInitialized() &&
        (this.m_player.IsAtEnd() && this.m_player.Seek(0),
        this.m_player.Play());
    }
    Pause() {
      this.IsInitialized() && this.m_player.Pause();
    }
    Seek(e) {
      this.IsInitialized() && this.m_player.Seek(this.m_nVideoStartTime + e);
    }
    SeekRelative(e) {
      this.IsInitialized() && this.m_player.Seek(this.m_nPlaybackTime + e);
    }
    UpdatePersistState(e) {
      this.m_persistState != e &&
        ((this.m_persistState = e),
        this.IsInitialized() &&
          (e.m_nPlayerVolume !== void 0 &&
            this.SetVolume(e.m_nPlayerVolume, !0),
          e.m_bAudioMuted !== void 0 && this.SetMute(e.m_bAudioMuted, !0)));
    }
    SetMuteWhenAutoplayBlocked(e) {
      ((this.m_bMuteWhenAutoplayBlocked = e),
        this.IsInitialized() && this.m_player.SetMuteOnAutoplayBlocked(e));
    }
    SetPlaybackEndCallback(e) {
      this.m_fnOnPlaybackEnd = e;
    }
    SetOnPlayPauseChangeCallback(e) {
      this.m_fnOnPlayPauseChange = e;
    }
    SetOnMuteChangeCallback(e) {
      this.m_fnOnMuteChange = e;
    }
    GetThumbnail(e) {
      return this.IsInitialized() ? this.m_player.GetThumbnail(e) : null;
    }
    GetVideoRepresentations() {
      return this.IsInitialized()
        ? this.m_player.GetVideoRepresentations()
        : [];
    }
    SetVideoRepresentation(e) {
      this.IsInitialized() && this.m_player.SetVideoRepresentation(e);
    }
    GetCaptionRepresentations() {
      return this.IsInitialized()
        ? this.m_player.GetCaptionRepresentations()
        : [];
    }
    SetCaptionRepresentation(e) {
      this.IsInitialized() && this.m_player.SetSubtitles(e);
    }
    DisableCaptions() {
      this.IsInitialized() && this.m_player.SetSubtitles(-1);
    }
    GetFailureReason() {
      return this.m_eFailureReason;
    }
    SendStats() {
      !this.m_bSentStats &&
        this.m_player &&
        this.m_strStatsURL &&
        (Xu(this.m_player, this.m_strStatsURL, this.m_eFailureReason),
        (this.m_bSentStats = !0));
    }
  };
(c([N], Z.prototype, `m_bPaused`, void 0),
  c([N], Z.prototype, `m_bUserInputNeeded`, void 0),
  c([N], Z.prototype, `m_bMuted`, void 0),
  c([N], Z.prototype, `m_nVolume`, void 0),
  c([N], Z.prototype, `m_eFailureReason`, void 0),
  c([N], Z.prototype, `m_maxDimensions`, void 0),
  c([N], Z.prototype, `m_bPlaybackStarted`, void 0),
  c([N], Z.prototype, `m_bBuffering`, void 0),
  c([N], Z.prototype, `m_bHasCaptions`, void 0),
  c([N], Z.prototype, `m_bShowingCaption`, void 0),
  c([N], Z.prototype, `m_nPlaybackTime`, void 0),
  c([N], Z.prototype, `m_nVideoStartTime`, void 0),
  c([N], Z.prototype, `m_nVideoDuration`, void 0),
  c([N], Z.prototype, `m_nBufferedEndTime`, void 0),
  c([pe.bound], Z.prototype, `OnVideoPlaying`, null),
  c([l], Z.prototype, `OnVideoPause`, null),
  c([pe.bound], Z.prototype, `OnVideoTimeUpdate`, null),
  c([l], Z.prototype, `OnVolumeChange`, null),
  c([l], Z.prototype, `OnVideoEnd`, null),
  c([l], Z.prototype, `OnVideoValveEnded`, null),
  c([l], Z.prototype, `OnDownloadFailed`, null),
  c([l], Z.prototype, `OnUserInputNeeded`, null),
  c([pe.bound], Z.prototype, `OnMetadataChanged`, null),
  c([pe.bound], Z.prototype, `OnCaptionsChange`, null),
  c([l], Z.prototype, `UserInputReceived`, null),
  c([pe.bound], Z.prototype, `SetMuteInternal`, null),
  c([l], Z.prototype, `SendStats`, null));
function qu(e, t, n, r, i, a, o) {
  let s = Wu(),
    c = (0, W.useRef)(void 0);
  c.current ||= new Z(s);
  let l = D(
    (i) => {
      if (i) return (c.current.Start(i, e, t, n, r), () => c.current.Stop());
    },
    [c, e, t, r],
  );
  return (
    (0, W.useEffect)(() => {
      c.current.UpdatePersistState(s);
    }, [s]),
    (0, W.useEffect)(() => {
      c.current.SetPlaybackEndCallback(i);
    }, [i]),
    (0, W.useEffect)(() => {
      c.current.SetOnPlayPauseChangeCallback(a);
    }, [a]),
    (0, W.useEffect)(() => {
      (c.current.SetOnMuteChangeCallback(o), o && o(c.current.GetMuted()));
    }, [o]),
    [l, c.current]
  );
}
function Ju(e, t) {
  ((t = !!t),
    (0, W.useEffect)(() => {
      e.SetMuteWhenAutoplayBlocked(t);
    }, [e, t]));
}
function Yu(e, t) {
  let n = (0, W.useRef)(!1),
    r = (0, W.useRef)(!1),
    i = (0, W.useRef)(!1);
  return (
    (0, W.useEffect)(() => {
      n.current != t &&
        (t ? ((r.current = e.IsPaused()), e.Pause()) : r.current || e.Play(),
        (n.current = t));
    }, [t, n, r, e]),
    t || (i.current = !0),
    !i.current
  );
}
function Xu(e, t, n) {
  if (!navigator || navigator.sendBeacon === void 0) return;
  let r = e.GetDASHPlayerStats().GetPlayerStatsSummary(),
    i = e.GetAndCloseWatchedIntervals();
  if (i.reduce((e, t) => e + (t[1] - t[0]), 0) < Gu && n == mt.Invalid) return;
  let a = {
      strManifest: e.IsPlayingHLS() ? e.GetHLSURL() : e.GetMPDURL(),
      watched: i,
      eFailureReason: n,
      ...r,
    },
    o = JSON.stringify(a),
    s = new FormData();
  (s.append(`stats`, o), navigator.sendBeacon(t, s));
}
var Zu = `A5RRwjvEUvY-`,
  Qu = `-H-CbOmskAk-`,
  $u = `BhmPQ-Xd2d8-`,
  ed = `_7zvFUI6bX2k-`,
  td = `uacZ-90MOII-`,
  nd = `k9Sm1n-4mwI-`,
  rd = `EE0MOLi31qY-`,
  id = `_7GE4TR2MB3I-`,
  ad = `pQYV6KivA1I-`,
  od = `pEu8vzuL1UY-`,
  sd = `ntDKWvpd0tk-`,
  cd = `m9RGLw-x46M-`;
function ld() {
  return D((e) => {
    if (!e) return;
    let t = (t) => {
        t.target == e && (e.style.pointerEvents = `none`);
      },
      n = (t) => {
        t.target == e && (e.style.pointerEvents = `auto`);
      };
    return (
      e.addEventListener(`transitionstart`, t),
      e.addEventListener(`transitionend`, n),
      e.addEventListener(`transitioncancel`, n),
      () => {
        (e.removeEventListener(`transitionstart`, t),
          e.removeEventListener(`transitionend`, n),
          e.removeEventListener(`transitioncancel`, n));
      }
    );
  }, []);
}
var ud = (0, W.forwardRef)(function (e, t) {
    let { children: n, ...r } = e,
      i = ld(),
      a = le(i, t);
    return (0, K.jsx)(`div`, { ref: a, ...r, children: n });
  }),
  dd = 2e3,
  fd = 500,
  pd = 4e3,
  md = -1,
  hd = W.createContext(void 0);
function gd() {
  return (0, W.useContext)(hd);
}
function _d(e, t, n) {
  return (0, W.useMemo)(
    () => ({ m_bMenuVisible: e, m_fnSetMenuVisible: t, m_refMenuLayer: n }),
    [e, t, n],
  );
}
function vd() {
  let e = gd();
  return e ? e.m_bMenuVisible : !1;
}
function yd() {
  let e = gd();
  ae(e, `Missing controls context`);
  let t = e.m_fnSetMenuVisible;
  return ((0, W.useEffect)(() => (t(!0), () => t(!1)), [t]), e.m_refMenuLayer);
}
function bd(e, t) {
  let [n, r] = Cd(e);
  return [n || t, r];
}
function xd(e) {
  return e.pointerType == `touch` ? pd : dd;
}
function Sd() {
  return fd;
}
function Cd(e) {
  let [t, n] = Ed(),
    r = (0, W.useRef)(void 0),
    i = (0, W.useRef)(!1),
    a = (0, W.useRef)({ element: void 0, bKeepControls: !1 }),
    o = (0, W.useCallback)(
      (e) => {
        if (e.target == a.current.element) return;
        let t = wd(e);
        a.current = { element: e.target, bKeepControls: t };
      },
      [a],
    ),
    s = (0, W.useCallback)(
      (e) => {
        a.current.bKeepControls || i.current ? n(!0, 0) : n(!0, e);
      },
      [a, i, n],
    );
  (Md(e),
    Dd(
      e,
      (0, W.useCallback)(
        (e) => {
          ((i.current = e), s(dd));
        },
        [i, s],
      ),
    ),
    Od(
      e,
      (0, W.useCallback)(() => {
        s(dd);
      }, [s]),
    ));
  let c = (0, W.useCallback)(
      (e) => {
        e.pointerType != `touch` && (o(e), s(xd(e)));
      },
      [s, o],
    ),
    l = (0, W.useCallback)(
      (e) => {
        e.pointerType != `touch` && (o(e), s(xd(e)));
      },
      [o, s],
    ),
    u = (0, W.useCallback)(
      (e) => {
        e.pointerType != `touch` &&
          ((a.current = { element: void 0, bKeepControls: !1 }), s(Sd()));
      },
      [a, s],
    ),
    d = (0, W.useCallback)(
      (e) => {
        r.current = e.currentTarget;
      },
      [r],
    ),
    f = (0, W.useCallback)(
      (e) => {
        r.current = void 0;
      },
      [r],
    );
  return [
    t,
    {
      onPointerEnter: c,
      onPointerMove: l,
      onPointerLeave: u,
      onPointerDown: d,
      onPointerUp: (0, W.useCallback)(
        (e) => {
          let t = r.current;
          ((r.current = void 0), e.currentTarget == t && s(xd(e)));
        },
        [s],
      ),
      onPointerCancel: f,
    },
  ];
}
function wd(e) {
  let t = e.target,
    n = e.currentTarget;
  for (; t && t != n;) {
    if (t.dataset?.keepcontrols == `true`) return !0;
    t = t.parentElement;
  }
  return !1;
}
function Td(e) {
  let t = (0, W.useRef)(md);
  return {
    onPointerDown: (0, W.useCallback)(
      (e) => {
        (e.pointerType !== `mouse` || e.button == 0) &&
          (e.currentTarget.setPointerCapture(e.pointerId),
          (t.current = e.pointerId));
      },
      [t],
    ),
    onPointerCancel: (0, W.useCallback)(
      (e) => {
        t.current == e.pointerId && (t.current = md);
      },
      [t],
    ),
    onPointerUp: (0, W.useCallback)(
      (n) => {
        if (t.current != n.pointerId) return;
        (n.currentTarget.releasePointerCapture(n.pointerId), (t.current = md));
        let r = n.currentTarget.getBoundingClientRect(),
          { clientX: i, clientY: a } = n;
        i >= r.left && i <= r.right && a >= r.top && a <= r.bottom && e(n);
      },
      [t, e],
    ),
  };
}
function Ed() {
  let [e, t] = (0, W.useState)(!1),
    n = (0, W.useRef)(void 0),
    r = (0, W.useCallback)(
      (e, r) => {
        ((n.current &&= (window.clearTimeout(n.current), void 0)),
          t(e),
          e && r != 0 && (n.current = window.setTimeout(() => t(!1), r)));
      },
      [t],
    );
  return (
    (0, W.useEffect)(
      () => () => {
        n.current && window.clearTimeout(n.current);
      },
      [],
    ),
    [e, r]
  );
}
function Dd(e, t) {
  let n = (0, W.useRef)(!0),
    r = Md(e);
  (0, W.useEffect)(() => {
    let e = n.current;
    ((n.current = !1), (!e || r) && t(r));
  }, [r, t, n]);
}
function Od(e, t) {
  let n = (0, W.useRef)(!0),
    r = z(() => e.GetMuted());
  (0, W.useEffect)(() => {
    let e = n.current;
    ((n.current = !1), !e && t());
  }, [r, t, n]);
}
function kd(e) {
  let [t, n] = z(() => [e.GetMuted(), e.GetVolume()]);
  return [
    t,
    n,
    (0, W.useCallback)(
      (t) => {
        (e.SetMute(!1), e.SetVolume(t));
      },
      [e],
    ),
    (0, W.useCallback)(() => e.SetMute(!t), [t, e]),
  ];
}
function Ad(e) {
  return z(() => [
    e.GetPlaybackTime(),
    e.GetTimelineDuration(),
    e.GetBufferedEndTime(),
  ]);
}
function jd(e) {
  return z(() => e.GetFailureReason());
}
function Md(e) {
  return z(() => e.IsPaused());
}
function Nd(e) {
  return (0, W.useCallback)(() => {
    e.TogglePlayPause();
  }, [e]);
}
function Pd(e, t) {
  (0, W.useEffect)(() => {
    let n = y(() => {
      let n = e.GetMaxVideoDimensions();
      t(n ? { nWidth: n.nWidth, nHeight: n.nHeight } : null);
    });
    return () => n();
  }, [e, t]);
}
function Fd(e) {
  return z(() => e.HasPlaybackStarted());
}
function Id(e) {
  return z(() => ({
    bHasCaptions: e.HasCaptions(),
    bShowingCaption: e.IsShowingCaption(),
  }));
}
var Ld = `cOcEiRe-dIg-`,
  Rd = `QkF4JCVWpWw-`,
  zd = `_8RH876Wgr7A-`,
  Bd = `b0G5PgYKHAM-`,
  Vd = `_68B-8ItOIlc-`,
  Hd = `GsDewiltMCM-`,
  Ud = `BffT7IQWKYg-`,
  Wd = `aejFKWIp7Dg-`,
  Gd = `eBjRkRA8NpA-`,
  Kd = `RrXwg35xzWc-`,
  qd = `_98b2uQrBfN4-`,
  Jd = `LCeQJ5hJTnk-`,
  Yd = `OPuK3adv80Y-`,
  Xd = `qFZtjvdCOxo-`,
  Zd = `vzX4l4uGgUg-`,
  Qd = `HOEA4Jz0kQU-`,
  $d = `AAuicaihzn0-`,
  Q = {};
((Q.arabic = () =>
  a(() => import(`./chunk~15fc297361.js`), [], import.meta.url)),
  (Q.brazilian = () =>
    a(() => import(`./chunk~271b0bde8a.js`), [], import.meta.url)),
  (Q.bulgarian = () =>
    a(() => import(`./chunk~1cb30bbf4f.js`), [], import.meta.url)),
  (Q.czech = () =>
    a(() => import(`./chunk~cbcc556ab5.js`), [], import.meta.url)),
  (Q.danish = () =>
    a(() => import(`./chunk~5c75804a95.js`), [], import.meta.url)),
  (Q.dutch = () =>
    a(() => import(`./chunk~8c0c792670.js`), [], import.meta.url)),
  (Q.english = () =>
    a(() => import(`./chunk~e7d89a4199.js`), [], import.meta.url)),
  (Q.finnish = () =>
    a(() => import(`./chunk~06f7875ba1.js`), [], import.meta.url)),
  (Q.french = () =>
    a(() => import(`./chunk~3e87475e99.js`), [], import.meta.url)),
  (Q.german = () =>
    a(() => import(`./chunk~914182d6d9.js`), [], import.meta.url)),
  (Q.greek = () =>
    a(() => import(`./chunk~7176660b7d.js`), [], import.meta.url)),
  (Q.hungarian = () =>
    a(() => import(`./chunk~87b3222571.js`), [], import.meta.url)),
  (Q.indonesian = () =>
    a(() => import(`./chunk~5510fc6d67.js`), [], import.meta.url)),
  (Q.italian = () =>
    a(() => import(`./chunk~643e72814a.js`), [], import.meta.url)),
  (Q.japanese = () =>
    a(() => import(`./chunk~dfdc60a744.js`), [], import.meta.url)),
  (Q.koreana = () =>
    a(() => import(`./chunk~3b423a4cf9.js`), [], import.meta.url)),
  (Q.latam = () =>
    a(() => import(`./chunk~1e2e824c4a.js`), [], import.meta.url)),
  (Q.malay = () =>
    a(() => import(`./chunk~3770e3453d.js`), [], import.meta.url)),
  (Q.norwegian = () =>
    a(() => import(`./chunk~d4c8a21b7c.js`), [], import.meta.url)),
  (Q.polish = () =>
    a(() => import(`./chunk~4d4be3bbe6.js`), [], import.meta.url)),
  (Q.portuguese = () =>
    a(() => import(`./chunk~0145d99c18.js`), [], import.meta.url)),
  (Q.romanian = () =>
    a(() => import(`./chunk~de571667db.js`), [], import.meta.url)),
  (Q.russian = () =>
    a(() => import(`./chunk~8d38d8594a.js`), [], import.meta.url)),
  (Q.sc_schinese = () =>
    a(() => import(`./chunk~57306d4383.js`), [], import.meta.url)),
  (Q.schinese = () =>
    a(() => import(`./chunk~54799c0222.js`), [], import.meta.url)),
  (Q.spanish = () =>
    a(() => import(`./chunk~853e04c5a4.js`), [], import.meta.url)),
  (Q.swedish = () =>
    a(() => import(`./chunk~93b2fc55fc.js`), [], import.meta.url)),
  (Q.tchinese = () =>
    a(() => import(`./chunk~72ca3fead7.js`), [], import.meta.url)),
  (Q.thai = () =>
    a(() => import(`./chunk~9fe0450caa.js`), [], import.meta.url)),
  (Q.turkish = () =>
    a(() => import(`./chunk~e65ab760ae.js`), [], import.meta.url)),
  (Q.ukrainian = () =>
    a(() => import(`./chunk~4787f8286c.js`), [], import.meta.url)),
  (Q.vietnamese = () =>
    a(() => import(`./chunk~31d1f07f01.js`), [], import.meta.url)));
async function ef(e) {
  if (Q[e]) return await Q[e]();
}
var $ = m(ef);
function tf(e) {
  switch (e) {
    case 1:
      return $.Localize(`#StoreTrailer_Title_Category_Gameplay`);
    case 2:
      return $.Localize(`#StoreTrailer_Title_Category_Teaser`);
    case 3:
      return $.Localize(`#StoreTrailer_Title_Category_Cinematic`);
    case 4:
      return $.Localize(`#StoreTrailer_Title_Category_Update`);
    case 5:
      return $.Localize(`#StoreTrailer_Title_Category_Accolades`);
    case 6:
      return $.Localize(`#StoreTrailer_Title_Category_Interview`);
  }
  return $.Localize(`#StoreTrailer_Title_Category_Unknown`);
}
var nf = e(se(), 1),
  rf = `12px`,
  af = `LzRinklSJ-4-`,
  of = `_2uk-hbrhKFI-`,
  sf = `Y9S-qDK8XPE-`,
  cf = 4,
  lf = parseInt(rf);
function uf(e) {
  let { refButton: t, onClose: n, scroll: i, children: a } = e,
    o = (0, W.useRef)(null),
    [s, c] = (0, W.useState)({ nLeft: 0, nTop: 0 }),
    l = yd(),
    u = D(
      (e) => {
        if (((o.current = e), !e)) return;
        let r = (r) => {
          let i = yt(e, r.target),
            a = yt(t.current, r.target);
          !i && !a && n();
        };
        if (e.ownerDocument.defaultView)
          return (
            e.ownerDocument.defaultView.addEventListener(`mouseup`, r),
            () => e.ownerDocument.defaultView?.removeEventListener(`mouseup`, r)
          );
      },
      [o, n, t],
    );
  if (
    ((0, W.useLayoutEffect)(() => {
      if (!o.current || !t.current || !l.current) return;
      let e = o.current.getBoundingClientRect(),
        n = l.current.getBoundingClientRect(),
        i = t.current.getBoundingClientRect(),
        a = n.right - n.left,
        s = i.right - i.left,
        u = i.left - n.left + s / 2,
        d = e.right - e.left,
        f = r(u - d / 2, 0 + cf, a - d - cf),
        p = e.bottom - e.top,
        m = i.top - lf - p - n.top;
      c({ nLeft: f, nTop: m });
    }, [o, t, l]),
    !l.current || !a)
  )
    return null;
  let d = { left: s.nLeft, top: s.nTop },
    f = L(af, !!i && `kaHR0KlvcO4-`),
    p = (0, K.jsx)(`div`, {
      ref: u,
      style: d,
      className: f,
      role: `menu`,
      children: a,
    });
  return nf.createPortal(p, l.current);
}
function df(e) {
  return (0, K.jsx)(`div`, { className: sf, role: `separator` });
}
function ff(e) {
  let { onClick: t, checked: n, children: r } = e,
    [i, a] = _e(),
    o = L(of, n && `vi2dzrdIGJY-`),
    s = `#2d73ff`,
    c = `#00ccff`;
  return (
    i && ((s = `#eeeeee`), (c = `#ffffff`)),
    (0, K.jsxs)(`div`, {
      className: o,
      role: `menuitemcheckbox`,
      "aria-checked": n,
      tabIndex: 0,
      onClick: t,
      onKeyDown: (e) => {
        (e.key === `Enter` || e.key === ` `) && (e.preventDefault(), t());
      },
      ...a,
      children: [r, n && (0, K.jsx)(Be, { color: s, highlightColor: c })],
    })
  );
}
function pf(e) {
  let { player: t, refButton: n, onClose: r } = e,
    i = Wu(),
    a = t.GetVideoRepresentations().map((e) => {
      let n = () => {
          (t.SetVideoRepresentation(e), r());
        },
        i = hf(e);
      return (0, K.jsx)(
        ff,
        { onClick: n, checked: e.selected, children: i },
        e.id,
      );
    }),
    o = a.length > 1,
    s = !!i.m_fnSetAutoplayEnabled,
    c = o || !s;
  return (0, K.jsxs)(uf, {
    refButton: n,
    onClose: r,
    children: [
      c && a,
      s && c && (0, K.jsx)(df, {}),
      s && (0, K.jsx)(mf, { onClose: r }),
    ],
  });
}
function mf(e) {
  let { onClose: t } = e,
    n = Wu(),
    r = n.m_bAutoplayEnabled == 1,
    i = (0, W.useCallback)(() => {
      (n.m_fnSetAutoplayEnabled && n.m_fnSetAutoplayEnabled(!r), t());
    }, [r, n, t]);
  return (
    W.use($.Ready()),
    (0, K.jsx)(ff, {
      onClick: i,
      checked: r,
      children: $.Localize(`#StoreTrailer_AutoPlayVideos`),
    })
  );
}
function hf(e) {
  return Ke(e)
    ? $.Localize(`#TrailerPlayer_Quality_Auto`)
    : e.height == 2160
      ? `2160p (4k)`
      : `${e.height}p`;
}
function gf(e) {
  let { player: t, refButton: n, onClose: r } = e,
    i = g(s.LANGUAGE),
    a = (0, W.useMemo)(() => {
      let e = [...t.GetCaptionRepresentations()],
        n = e.findIndex((e) => e.m_eLanguage == i);
      return (n > 0 && ee(e, n, 0), e);
    }, [i, t]),
    o = [];
  for (let e of a)
    (o.push(
      (0, K.jsx)(
        ff,
        {
          onClick: () => {
            (t.SetCaptionRepresentation(e.m_eLanguage), r());
          },
          checked: !1,
          children: e.m_strLabel,
        },
        e.m_eLanguage,
      ),
    ),
      e.m_eLanguage == i && o.push((0, K.jsx)(df, {})));
  return o.length == 0
    ? null
    : (0, K.jsx)(uf, { refButton: n, onClose: r, scroll: !0, children: o });
}
var _f = 4,
  vf = 130,
  yf = W.forwardRef(function (e, t) {
    let {
        tooltip: n,
        onActivate: r,
        size: i,
        children: a,
        disableTooltip: o,
      } = e,
      s = vd(),
      c = Td(r);
    return (0, K.jsx)(ge, {
      toolTipContent: n,
      direction: `top`,
      usePointerEvents: !0,
      bDisabled: s || o,
      children: (0, K.jsx)(`div`, {
        ref: t,
        className: Ld,
        ...c,
        "data-keepcontrols": !0,
        children: a,
      }),
    });
  });
function bf(e) {
  let { player: t } = e,
    [n, r] = Ad(t),
    i = x(n, !1),
    a = x(r, !1);
  return (0, K.jsxs)(`div`, {
    className: Rd,
    children: [
      (0, K.jsx)(`span`, { children: i }),
      (0, K.jsx)(`span`, { className: zd, children: `/` }),
      (0, K.jsx)(`span`, { children: a }),
    ],
  });
}
function xf(e) {
  let t = Ps(),
    n = Fs(t, `theater`);
  if (!t || !t.bSupportsTheater) return null;
  W.use($.Ready());
  let r = t.strMode == `theater`,
    i = r ? (0, K.jsx)($e, {}) : (0, K.jsx)(vt, {}),
    a = $.Localize(
      r
        ? `#TrailerPlayer_ExitTheater_Tooltip`
        : `#TrailerPlayer_EnterTheater_Tooltip`,
    );
  return (0, K.jsx)(yf, { onActivate: n, tooltip: a, children: i });
}
function Sf(e) {
  let t = Ps(),
    n = Fs(t, `fullscreen`);
  if (!t || !t.bSupportsFullscreen) return null;
  W.use($.Ready());
  let r = t.strMode == `fullscreen`,
    i = r ? (0, K.jsx)(ut, {}) : (0, K.jsx)(me, {}),
    a = $.Localize(
      r
        ? `#TrailerPlayer_ExitFullScreen_Tooltip`
        : `#TrailerPlayer_FullScreen_Tooltip`,
    );
  return (0, K.jsx)(yf, { onActivate: n, tooltip: a, children: i });
}
function Cf(e) {
  let { player: t } = e,
    [n, r] = (0, W.useState)(!1),
    i = (0, W.useCallback)(() => r(!1), [r]),
    a = (0, W.useRef)(null),
    o = ue(),
    s = (0, W.useCallback)(() => {
      r((e) => !e);
    }, [r]),
    c = L(Bd, n && `cXAaD-hLPZ0-`);
  return (
    W.use($.Ready()),
    (0, K.jsxs)(K.Fragment, {
      children: [
        (0, K.jsx)(yf, {
          ref: a,
          onActivate: s,
          tooltip: $.Localize(`#TrailerPlayer_Settings_Tooltip`),
          disableTooltip: o,
          children: (0, K.jsx)(ft, { className: c }),
        }),
        n && (0, K.jsx)(pf, { player: t, refButton: a, onClose: i }),
      ],
    })
  );
}
function wf(e) {
  let { player: t } = e,
    [n, r] = (0, W.useState)(!1),
    i = (0, W.useCallback)(() => r(!1), [r]),
    a = (0, W.useRef)(null),
    { bHasCaptions: o, bShowingCaption: s } = Id(t),
    c = (0, W.useCallback)(() => {
      s ? t.DisableCaptions() : r((e) => !e);
    }, [r, t, s]);
  return (
    W.use($.Ready()),
    o
      ? (0, K.jsxs)(K.Fragment, {
          children: [
            (0, K.jsxs)(yf, {
              ref: a,
              onActivate: c,
              tooltip: $.Localize(`#TrailerPlayer_Captions_Tooltip`),
              children: [s && (0, K.jsx)(He, {}), !s && (0, K.jsx)(Ue, {})],
            }),
            n && (0, K.jsx)(gf, { player: t, refButton: a, onClose: i }),
          ],
        })
      : null
  );
}
function Tf(e) {
  let { player: t, showHoverThumb: n, onTouchSeek: r } = e;
  W.use($.Ready());
  let i = (0, W.useRef)(null),
    [a, s, c] = Ad(t),
    [l, u] = Af(t, r),
    d = Ef();
  vd() && (u = null);
  let f = Of(t);
  u || (f = void 0);
  let p = { display: `none` };
  u && ((p.left = u.nTickOffset), (p.display = `block`));
  let m = o(a, 0, s, 0, 100),
    h = o(c, 0, s, 0, 100),
    g = { width: `${m.toFixed(1)}%` },
    _ = { width: `${h.toFixed(1)}%` },
    v = (e) => {
      e.key === `Home`
        ? (e.preventDefault(), t.Seek(0))
        : e.key === `End` &&
          (e.preventDefault(), t.Seek(t.GetTimelineDuration()));
    },
    y = L(Vd, u && `OXlEV5w6w1E-`);
  return (0, K.jsxs)(`div`, {
    ref: d,
    className: y,
    "data-keepcontrols": !!u,
    role: `slider`,
    tabIndex: 0,
    "aria-label": $.Localize(`#TrailerPlayer_Seek_Label`),
    "aria-valuemin": 0,
    "aria-valuemax": Math.round(s),
    "aria-valuenow": Math.round(a),
    "aria-valuetext": `${x(a, !1)} / ${x(s, !1)}`,
    onClick: f,
    onKeyDown: v,
    onPointerMove: l.onPointerMove,
    onPointerLeave: l.onPointerLeave,
    onPointerDown: l.onPointerDown,
    onLostPointerCapture: l.onLostPointerCapture,
    children: [
      (0, K.jsxs)(`div`, {
        ref: i,
        className: Hd,
        onPointerEnter: l.onPointerEnter,
        children: [
          (0, K.jsx)(`div`, { className: L(Ud, Wd), style: _ }),
          (0, K.jsx)(`div`, { className: L(Ud, Gd), style: g }),
          (0, K.jsx)(`div`, { className: L(Kd), style: p }),
        ],
      }),
      (0, K.jsx)(Df, { refTimeline: i, hoverState: u, showHoverThumb: n }),
    ],
  });
}
function Ef() {
  return D((e) => {
    if (!e) return;
    let t = (e) => {
        e.stopPropagation();
      },
      n = (e) => {
        e.stopPropagation();
      };
    return (
      e.addEventListener(`touchstart`, t, { passive: !1 }),
      e.addEventListener(`touchend`, n, { passive: !1 }),
      () => {
        (e.removeEventListener(`touchstart`, t),
          e.removeEventListener(`touchend`, n));
      }
    );
  }, []);
}
function Df(e) {
  let { refTimeline: t, hoverState: n, showHoverThumb: i } = e,
    a = (0, W.useRef)(null),
    [o, s] = (0, W.useState)({ nHoverLeft: 0, bFitsInParent: !1 });
  if (
    ((0, W.useLayoutEffect)(() => {
      if (!n || !a.current || !t.current) return;
      let e = t.current.getBoundingClientRect(),
        i = a.current.getBoundingClientRect(),
        o = e.right - e.left,
        c = i.right - i.left,
        l = r(n.nTickOffset - c / 2, 0 + _f, o - c - _f),
        u = _t(
          a.current.ownerDocument.documentElement,
          a.current,
          `data-trailer-player`,
        ),
        d = !0;
      if (u) {
        let e = u.getBoundingClientRect();
        d = i.top > e.top;
      }
      s((e) =>
        e.nHoverLeft == l && e.bFitsInParent == d
          ? e
          : { nHoverLeft: l, bFitsInParent: d },
      );
    }, [n, a, t, s]),
    !n)
  )
    return null;
  let c = {
      left: o.nHoverLeft,
      visibility: o.bFitsInParent ? `visible` : `hidden`,
    },
    l,
    u = i ? n.thumbnail : null;
  if (u) {
    let e = vf / u.nThumbnailHeight;
    l = {
      width: `${u.nThumbnailWidth * e}px`,
      height: `${u.nThumbnailHeight * e}px`,
      backgroundImage: `url(${u.strTileURL})`,
      backgroundPosition: `-${u.x * e}px -${u.y * e}px`,
      backgroundSize: `${u.nImageWidth * e}px ${u.nImageHeight * e}px`,
      backgroundRepeat: `no-repeat`,
    };
  }
  return (0, K.jsxs)(`div`, {
    ref: a,
    style: c,
    className: qd,
    children: [
      !!u && (0, K.jsx)(`div`, { style: l, className: `nCXGrQlbkbg-` }),
      (0, K.jsx)(`span`, {
        className: Jd,
        children: St(n.nPlaybackSeconds, !0),
      }),
    ],
  });
}
function Of(e) {
  return (0, W.useCallback)(
    (t) => {
      let n = t.currentTarget.getBoundingClientRect(),
        r = (t.pageX - n.left) / (n.right - n.left);
      (e.Seek(r * e.GetTimelineDuration()),
        t.preventDefault(),
        t.stopPropagation());
    },
    [e],
  );
}
function kf(e, t, n) {
  let i = n - t.left,
    a = t.right - t.left;
  i = r(i, 0, a);
  let o = i / a,
    s = Math.floor(e.GetTimelineDuration() * o),
    c = e.GetThumbnail(s);
  return c ? { nTickOffset: i, nPlaybackSeconds: s, thumbnail: c } : null;
}
function Af(e, t) {
  let [n, r] = (0, W.useState)(null),
    i = (0, W.useRef)(null),
    a = (0, W.useRef)(null);
  return [
    {
      onPointerEnter: (0, W.useCallback)(
        (t) => {
          if (t.pointerType != `mouse` && t.pointerType != `pen`) return;
          i.current = t.currentTarget;
          let n = kf(e, i.current.getBoundingClientRect(), t.clientX);
          r(n);
        },
        [i, r, e],
      ),
      onPointerMove: (0, W.useCallback)(
        (n) => {
          let o = i.current;
          if (((o ||= a.current), !o)) return;
          let s = kf(e, o.getBoundingClientRect(), n.clientX);
          (r(s),
            a.current &&
              t &&
              t(
                s
                  ? {
                      thumbnail: s.thumbnail,
                      nPlaybackSeconds: s.nPlaybackSeconds,
                    }
                  : null,
              ));
        },
        [i, a, e, r, t],
      ),
      onPointerLeave: (0, W.useCallback)(
        (e) => {
          i.current && ((i.current = null), r((e) => null));
        },
        [r],
      ),
      onPointerDown: (0, W.useCallback)(
        (n) => {
          ((a.current = n.currentTarget),
            a.current.setPointerCapture(n.pointerId),
            (document.body.style.userSelect = `none`));
          let i = kf(e, a.current.getBoundingClientRect(), n.clientX);
          (r(i),
            t &&
              t(
                i
                  ? {
                      thumbnail: i.thumbnail,
                      nPlaybackSeconds: i.nPlaybackSeconds,
                    }
                  : null,
              ));
        },
        [a, t, e],
      ),
      onLostPointerCapture: (0, W.useCallback)(
        (e) => {
          a.current &&
            ((a.current = null),
            (document.body.style.userSelect = ``),
            i.current || r(null),
            t && t(null));
        },
        [a, i, t, r],
      ),
    },
    n,
  ];
}
function jf(e) {
  let { player: t } = e,
    n = jd(t);
  W.use($.Ready());
  let r = ``;
  return (
    n == mt.UnsupportedMediaType
      ? (r = $.Localize(`#TrailerPlayer_Error_UnsupportedCodec`))
      : n != mt.Invalid && (r = $.Localize(`#TrailerPlayer_Error_Playback`)),
    r
      ? (0, K.jsx)(`div`, {
          className: Yd,
          children: (0, K.jsx)(`span`, { children: r }),
        })
      : null
  );
}
function Mf(e) {
  let { player: t } = e,
    [n, r, i, a] = kd(t);
  W.use($.Ready());
  let o = ue(),
    s = n ? (0, K.jsx)(Et, {}) : (0, K.jsx)(wt, {}),
    c = $.Localize(
      n ? `#TrailerPlayer_Unmute_Tooltip` : `#TrailerPlayer_Mute_Tooltip`,
    );
  return (0, K.jsx)(yf, {
    onActivate: a,
    tooltip: c,
    disableTooltip: o,
    children: s,
  });
}
function Nf(e) {
  let { player: t } = e,
    n = Md(t);
  W.use($.Ready());
  let r = n ? (0, K.jsx)(xe, {}) : (0, K.jsx)(Le, {}),
    i = $.Localize(
      n ? `#TrailerPlayer_Play_Tooltip` : `#TrailerPlayer_Pause_Tooltip`,
    ),
    a = Nd(t);
  return (0, K.jsx)(yf, { onActivate: a, tooltip: i, children: r });
}
function Pf(e) {
  let { category: t, title: n } = e,
    r = tf(t);
  return (0, K.jsxs)(`div`, {
    className: Xd,
    children: [
      (0, K.jsx)(`span`, { className: Zd, children: r }),
      (0, K.jsx)(`span`, { className: Qd }),
      (0, K.jsx)(`span`, { className: $d, children: n }),
    ],
  });
}
function Ff(e, t, n) {
  let r = Fd(t),
    [i, a] = (0, W.useState)(``),
    o = (0, W.useRef)(0);
  ((0, W.useEffect)(() => {
    r &&
      !n &&
      i == `` &&
      (a(`active`), (o.current = window.setTimeout(() => a(`complete`), 4e3)));
  }, [r, n, i, o, a]),
    (0, W.useEffect)(() => {
      n && (a(`complete`), window.clearTimeout(o.current));
    }, [n]),
    (0, W.useEffect)(() => () => window.clearTimeout(o.current), []));
  let s = (0, W.useRef)(!1);
  return (
    i == `complete` && !n && (s.current = !0),
    e == `once` && s.current ? !1 : i == `active` || n
  );
}
var If = 200,
  Lf = 5e3;
function Rf(e) {
  let { player: t, category: n, title: r, focus: i } = e,
    a = (0, W.useRef)(null),
    o = (0, W.useRef)(null),
    [s, c] = bd(t, !1),
    [l, u] = (0, W.useState)(!1),
    d = _d(l, u, a);
  s ||= l;
  let f = zf(t),
    p = Ce(!!i),
    m = L($u, s && `YnJEGhfB0wI-`);
  return (0, K.jsx)(hd.Provider, {
    value: d,
    children: (0, K.jsxs)(`div`, {
      ref: p,
      className: m,
      ...c,
      onKeyDown: f,
      tabIndex: 0,
      children: [
        (0, K.jsxs)(`div`, {
          className: ed,
          children: [
            (0, K.jsx)(Hf, { player: t, enabled: s && !l }),
            (0, K.jsx)(Wf, {}),
            (0, K.jsxs)(ud, {
              ref: o,
              className: rd,
              children: [
                (0, K.jsx)(Tf, { player: t, showHoverThumb: !0 }),
                (0, K.jsxs)(`div`, {
                  className: id,
                  children: [
                    (0, K.jsxs)(`div`, {
                      className: ad,
                      children: [
                        (0, K.jsx)(Nf, { player: t }),
                        (0, K.jsx)(Gf, { player: t, refControlsHover: o }),
                        (0, K.jsx)(bf, { player: t }),
                      ],
                    }),
                    (0, K.jsxs)(`div`, {
                      className: od,
                      children: [
                        (0, K.jsx)(wf, { player: t }),
                        (0, K.jsx)(Cf, { player: t }),
                        (0, K.jsx)(xf, {}),
                        (0, K.jsx)(Sf, {}),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
        (0, K.jsx)(Vf, {
          player: t,
          controlsVisible: s,
          category: n,
          title: r,
        }),
        (0, K.jsx)(`div`, { ref: a, className: cd }),
      ],
    }),
  });
}
function zf(e) {
  let t = Fs(Ps(), `fullscreen`);
  return (0, W.useCallback)(
    (n) => {
      n.repeat ||
        (n.code == `Space`
          ? (e.TogglePlayPause(), n.preventDefault())
          : n.code == `ArrowLeft`
            ? e.SeekRelative(-5)
            : n.code == `ArrowRight`
              ? e.SeekRelative(Lf / 1e3)
              : n.key == `f` || n.key == `F`
                ? (t(), n.preventDefault())
                : (n.key == `m` || n.key == `M`) &&
                  (e.SetMute(!e.GetMuted()), n.preventDefault()));
    },
    [e, t],
  );
}
function Bf(e, t) {
  let n = (0, W.useRef)(null),
    r = (0, W.useRef)(1),
    i = (0, W.useRef)(0),
    [a, o] = (0, W.useState)([]),
    s = (0, W.useCallback)(
      (a) => {
        if (a.target != n.current) return;
        let s = e.TogglePlayPauseState(),
          c = r.current++;
        o((e) => [{ nID: c, eState: s }, ...e]);
        let l = () => {
          ((i.current = 0), e.TogglePlayPause());
        };
        a.pointerType == `mouse`
          ? i.current
            ? (window.clearTimeout(i.current), (i.current = 0), t())
            : (i.current = window.setTimeout(l, If))
          : l();
      },
      [n, i, e, o, t],
    ),
    c = (0, W.useCallback)(
      (e) => {
        o((t) => t.filter((t) => t.nID != e));
      },
      [o],
    );
  return (
    (0, W.useEffect)(
      () => () => {
        (window.clearTimeout(i.current), (i.current = 0));
      },
      [i],
    ),
    { refBackground: n, inputEvents: Td(s), clickEvents: a, fnRemoveEvent: c }
  );
}
function Vf(e) {
  let { player: t, controlsVisible: n, category: r, title: i } = e,
    a = Ff(`once`, t, n);
  if (r == 0 || !i) return null;
  let o = L(nd, a && `YnJEGhfB0wI-`);
  return (0, K.jsx)(`div`, {
    className: o,
    children: (0, K.jsx)(Pf, { category: r, title: i }),
  });
}
function Hf(e) {
  let { player: t, enabled: n } = e,
    {
      refBackground: r,
      inputEvents: i,
      clickEvents: a,
      fnRemoveEvent: o,
    } = Bf(t, Fs(Ps(), `fullscreen`)),
    s = L(Zu, n && `T3UUyZ88ees-`);
  return (0, K.jsx)(`div`, {
    ref: r,
    className: s,
    ...i,
    children: a.map((e) =>
      (0, K.jsx)(Uf, { event: e, removeEvent: o }, `icon_${e.nID}`),
    ),
  });
}
function Uf(e) {
  let { event: t, removeEvent: n } = e,
    r = t.nID,
    i = (0, W.useCallback)(() => {
      n(r);
    }, [r, n]),
    a = null;
  return (
    t.eState == Ku.Play
      ? (a = (0, K.jsx)(xe, {}))
      : t.eState == Ku.Pause && (a = (0, K.jsx)(Le, {})),
    (0, K.jsx)(`div`, { className: Qu, onAnimationEnd: i, children: a })
  );
}
function Wf(e) {
  return (0, K.jsx)(`div`, { className: td });
}
function Gf(e) {
  let { player: t, refControlsHover: n } = e,
    [r, i, a, o] = kd(t),
    [s, c] = Kf(n),
    l;
  l =
    r || i === 0
      ? (0, K.jsx)(Et, {})
      : i < 0.3
        ? (0, K.jsx)(kt, {})
        : i < 0.6
          ? (0, K.jsx)(Ye, {})
          : (0, K.jsx)(wt, {});
  let u = $.Localize(
    r ? `#TrailerPlayer_Unmute_Tooltip` : `#TrailerPlayer_Mute_Tooltip`,
  );
  return (0, K.jsxs)(`div`, {
    className: sd,
    onMouseEnter: c,
    "data-keepcontrols": !0,
    children: [
      (0, K.jsx)(yf, { onActivate: o, tooltip: u, children: l }),
      s &&
        (0, K.jsx)(`div`, {
          className: `KiYQJsCfGxI-`,
          children: (0, K.jsx)(ke, {
            min: 0,
            max: 1,
            value: r ? 0 : i,
            step: 0.01,
            onChange: a,
            dpadStep: 0.1,
          }),
        }),
    ],
  });
}
function Kf(e) {
  let [t, n] = (0, W.useState)(!1),
    r = (0, W.useCallback)(() => n(!0), [n]);
  return (
    Ae(e, `mouseleave`, (e) => {
      e.target == e.currentTarget && n(!1);
    }),
    [t, r]
  );
}
var qf = `WRCisr6uZYw-`,
  Jf = `gbdFcNy5G4k-`,
  Yf = `lX5nIJvBefY-`,
  Xf = `iAXbsgjjZHI-`,
  Zf = `-EEbXf-3XVE-`,
  Qf = `iFREa-vsmpo-`,
  $f = `AP1io-MKcDs-`,
  ep = `Bxu-c02i-fA-`,
  tp = `pYxY-oYjIxc-`,
  np = `xbX-APAH9aY-`,
  rp = `RjlRnmjZiYM-`,
  ip = 3e3,
  ap = 1e3;
function op(e) {
  let { player: t, category: n, title: r } = e,
    i = (0, W.useRef)(null),
    [a, o] = sp(i, t, !1),
    s = (0, W.useRef)(null),
    [c, l] = (0, W.useState)(!1),
    u = _d(c, l, s);
  a ||= c;
  let [d, f] = fp(t),
    p = L(Jf, a && `CjbQpCvOpk4-`),
    m = L(Qf, !!d && `X3KS6LYOx9o-`);
  return (0, K.jsx)(hd.Provider, {
    value: u,
    children: (0, K.jsxs)(`div`, {
      className: qf,
      ...o,
      children: [
        (0, K.jsxs)(`div`, {
          ref: i,
          className: p,
          children: [
            (0, K.jsx)(dp, { thumbnail: d }),
            (0, K.jsx)(up, {}),
            (0, K.jsx)(`div`, {
              className: m,
              children: (0, K.jsx)(pp, { player: t }),
            }),
            (0, K.jsxs)(`div`, {
              className: ep,
              children: [
                (0, K.jsx)(Tf, {
                  player: t,
                  onTouchSeek: f,
                  showHoverThumb: !1,
                }),
                (0, K.jsxs)(`div`, {
                  className: tp,
                  children: [
                    (0, K.jsx)(`div`, {
                      className: np,
                      children: (0, K.jsx)(bf, { player: t }),
                    }),
                    (0, K.jsxs)(`div`, {
                      className: rp,
                      children: [
                        (0, K.jsx)(Mf, { player: t }),
                        (0, K.jsx)(wf, { player: t }),
                        (0, K.jsx)(Cf, { player: t }),
                        (0, K.jsx)(Sf, {}),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
        (0, K.jsx)(lp, {
          player: t,
          controlsVisible: a,
          category: n,
          title: r,
        }),
        (0, K.jsx)(`div`, { ref: s, className: void 0 }),
      ],
    }),
  });
}
function sp(e, t, n) {
  let [r, i] = cp(e, t);
  return ((r ||= n), [r, i]);
}
function cp(e, t) {
  let [n, r] = Ed(),
    i = (0, W.useRef)(null),
    a = (0, W.useRef)(!0),
    o = Md(t);
  return (
    (0, W.useEffect)(() => {
      let e = a.current;
      ((a.current = !1), (!e || o) && r(!0, o ? 0 : ap));
    }, [o, r, a]),
    [
      n,
      {
        onPointerDown: (0, W.useCallback)(
          (e) => {
            i.current = e.target;
          },
          [i],
        ),
        onPointerCancel: (0, W.useCallback)(
          (e) => {
            i.current = null;
          },
          [i],
        ),
        onPointerUp: (0, W.useCallback)(
          (t) => {
            let a = i.current;
            if (((i.current = null), a == null)) return;
            let s = o ? 0 : ip;
            t.target != a || e.current != a ? r(!0, s) : r(!n, s);
          },
          [r, e, o, n],
        ),
      },
    ]
  );
}
function lp(e) {
  let { player: t, controlsVisible: n, category: r, title: i } = e,
    a = Ff(`standard`, t, n);
  if (r == 0 || !i) return null;
  let o = L(Zf, a && !n && `lwGDx-ob6f4-`, n && `FEfadjF0-XY-`);
  return (0, K.jsx)(`div`, {
    className: o,
    children: (0, K.jsx)(Pf, { category: r, title: i }),
  });
}
function up(e) {
  return (0, K.jsx)(`div`, { className: Yf });
}
function dp(e) {
  let { thumbnail: t } = e,
    [n, r] = (0, W.useState)(null),
    i = (0, W.useCallback)(
      (e) => {
        if (!e) {
          r(null);
          return;
        }
        let t = e.getBoundingClientRect(),
          n = t.right - t.left,
          i = t.bottom - t.top;
        r({ width: n, height: i });
      },
      [r],
    );
  if (!t) return null;
  let a = { display: `none` };
  if (n) {
    let e = n.width / t.nThumbnailWidth,
      r = n.height / t.nThumbnailHeight,
      i = Math.min(e, r);
    a = {
      width: `${t.nThumbnailWidth * i}px`,
      height: `${t.nThumbnailHeight * i}px`,
      backgroundImage: `url(${t.strTileURL})`,
      backgroundPosition: `-${t.x * i}px -${t.y * i}px`,
      backgroundSize: `${t.nImageWidth * i}px ${t.nImageHeight * i}px`,
      backgroundRepeat: `no-repeat`,
    };
  }
  return (0, K.jsx)(`div`, {
    ref: i,
    className: Xf,
    children: (0, K.jsx)(`div`, { style: a, className: void 0 }),
  });
}
function fp(e) {
  let [t, n] = (0, W.useState)(null),
    r = (0, W.useRef)(!1),
    i = (0, W.useRef)(null);
  return [
    t,
    W.useCallback(
      (t) => {
        let a = t ? t.thumbnail : null;
        (!e.IsPaused() && a && ((r.current = !0), e.Pause()),
          !a && r.current && (e.Play(), (r.current = !1)),
          i.current && !a && e.Seek(i.current.nPlaybackSeconds),
          (i.current = t),
          n(a));
      },
      [e, n, r],
    ),
  ];
}
function pp(e) {
  let { player: t } = e,
    n = Md(t),
    r = Td(Nd(t)),
    i = n ? (0, K.jsx)(xe, {}) : (0, K.jsx)(Le, {});
  return (0, K.jsx)(`div`, { className: $f, ...r, children: i });
}
var mp = `_3uW6UUMmrCg-`,
  hp = `fqgqcMMEHV0-`,
  gp = `_6koTzpHyyWw-`,
  _p = `wz7DrfLBweo-`,
  vp = `qHxUvsFtfPA-`,
  yp = `Mq-yAxjkoj4-`,
  bp = `v15xRo4R128-`,
  xp = `_5mPY672VSPM-`,
  Sp = `rlgvACT4pJc-`,
  Cp = 3e3,
  wp = 1500;
function Tp(e) {
  let { player: t, category: n, title: r } = e,
    [i, a] = Ep(t, !1),
    o = Md(t),
    s = Dp(t, a),
    c = Nd(t),
    [l, u, d, f] = kd(t),
    p = (0, W.useCallback)(() => {
      (f(), a());
    }, [f, a]),
    m = (0, W.useCallback)(
      (e) => {
        !t.IsPaused() && e.currentTarget == e.target && t.TogglePlayPause();
      },
      [t],
    ),
    h = (0, W.useRef)(null),
    [g, _] = (0, W.useState)(!1),
    v = _d(g, _, h),
    y = l ? `#TrailerPlayer_Unmute_Tooltip` : `#TrailerPlayer_Mute_Tooltip`,
    b = o ? `#TrailerPlayer_Play_Tooltip` : `#TrailerPlayer_Pause_Tooltip`,
    ee = L(hp, i && `wXx6UBVpmP0-`);
  return (0, K.jsx)(hd.Provider, {
    value: v,
    children: (0, K.jsxs)(R, {
      className: mp,
      focusable: !0,
      onClick: m,
      onOKActionDescription: $.Localize(b),
      onOKButton: c,
      onSecondaryButton: p,
      onSecondaryActionDescription: $.Localize(y),
      onButtonDown: s,
      children: [
        (0, K.jsxs)(`div`, {
          className: ee,
          children: [
            (0, K.jsx)(kp, {}),
            (0, K.jsxs)(`div`, {
              className: vp,
              children: [
                (0, K.jsx)(Tf, { player: t, showHoverThumb: !1 }),
                (0, K.jsxs)(`div`, {
                  className: yp,
                  children: [
                    (0, K.jsxs)(`div`, {
                      className: bp,
                      children: [
                        (0, K.jsx)(Nf, { player: t }),
                        (0, K.jsx)(bf, { player: t }),
                      ],
                    }),
                    (0, K.jsx)(`div`, {
                      className: xp,
                      children: (0, K.jsx)(Mf, { player: t }),
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
        (0, K.jsx)(Op, {
          player: t,
          controlsVisible: i,
          category: n,
          title: r,
        }),
        (0, K.jsx)(`div`, { ref: h, className: void 0 }),
      ],
    }),
  });
}
function Ep(e, t) {
  let [n, r] = Ed(),
    i = (0, W.useRef)(!0),
    a = Md(e);
  return (
    (0, W.useEffect)(() => {
      let e = i.current;
      ((i.current = !1), (!e || a) && r(!0, a ? 0 : wp));
    }, [a, r, i]),
    [
      n,
      (0, W.useCallback)(() => {
        r(!0, Cp);
      }, [r]),
    ]
  );
}
function Dp(e, t) {
  return (0, W.useCallback)(
    (n) => {
      if (n.detail.button == ye.TRIGGER_LEFT && e) {
        let r = Math.max(0, e.GetPlaybackTime() - 10);
        (e.Seek(r), t(), n.preventDefault(), n.stopPropagation());
      } else if (n.detail.button == ye.TRIGGER_RIGHT && e) {
        let r = Math.min(e.GetTimelineDuration(), e.GetPlaybackTime() + 10);
        (e.Seek(r), t(), n.preventDefault(), n.stopPropagation());
      }
    },
    [e, t],
  );
}
function Op(e) {
  let { player: t, controlsVisible: n, category: r, title: i } = e,
    a = Ff(`standard`, t, n);
  if (r == 0 || !i) return null;
  let o = L(gp, a && `wXx6UBVpmP0-`);
  return (0, K.jsx)(`div`, {
    className: o,
    children: (0, K.jsx)(`div`, {
      className: _p,
      children: (0, K.jsx)(Pf, { category: r, title: i }),
    }),
  });
}
function kp(e) {
  return (0, K.jsx)(`div`, { className: Sp });
}
var Ap = 500,
  jp = `responsive_menu_ignore_touch`;
function Mp(e) {
  return Ps()
    ? (0, K.jsx)(W.Suspense, {
        children: (0, K.jsx)(Np, { ...e, localContext: !1 }),
      })
    : (0, K.jsx)(W.Suspense, {
        children: (0, K.jsx)(Ns, {
          iosVideoFallback: !0,
          supportsTheater: !1,
          supportsFullscreen: !0,
          children: (0, K.jsx)(Np, { ...e, localContext: !0 }),
        }),
      });
}
function Np(e) {
  let {
    ref: t,
    dashManifests: n,
    hlsManifest: r,
    captionManifest: i,
    screenshot: a,
    forcePause: o,
    onPlaybackStart: s,
    onPlaybackEnd: c,
    onPlayPauseChange: l,
    onMuteChange: u,
    uiMode: d,
    altText: f,
    title: p,
    category: m,
    statsURL: h,
    muteWhenAutoplayBlocked: g,
    localContext: _,
    focus: v,
  } = e;
  ((p ||= ``), (m ||= 0));
  let [y, b] = qu(n, r, i, h, c, l, u);
  (Pp(t, b), Ju(b, !!g));
  let [ee, x] = Fp(b),
    S = Ps(),
    C = _ && S ? S.refFullscreen : null,
    w = le(ee, C),
    T = Yu(b, !!o),
    E = T ? void 0 : y,
    te = {};
  x && ((te.width = `${x.nWidth}px`), (te.height = `${x.nHeight}px`));
  let D = z(() => b.IsBuffering());
  (W.useEffect(() => {
    D || (s && s());
  }, [D, s]),
    W.use($.Ready()));
  let O = L(zu, jp);
  return (0, K.jsxs)(`div`, {
    ref: w,
    className: O,
    "data-trailer-player": !0,
    children: [
      (0, K.jsx)(`video`, {
        ref: E,
        style: te,
        controls: !1,
        playsInline: !0,
        "aria-label": f,
        crossOrigin: `anonymous`,
      }),
      (0, K.jsx)(Ip, { player: b, uiMode: d, category: m, title: p, focus: v }),
      (0, K.jsx)(Lp, { player: b }),
      !T && (0, K.jsx)(Rp, { player: b, screenshot: a }),
      !T && (0, K.jsx)(jf, { player: b }),
    ],
  });
}
function Pp(e, t) {
  (0, W.useImperativeHandle)(
    e,
    () => ({
      Play() {
        t.Play();
      },
      Pause() {
        t.Pause();
      },
      IsPaused() {
        return t.IsPaused();
      },
      SeekToStart() {
        t.Seek(0);
      },
      GetVolume() {
        return t.GetVolume();
      },
      SetVolume(e, n) {
        t.SetVolume(e, n);
      },
    }),
    [t],
  );
}
function Fp(e) {
  let t = (0, W.useRef)(null),
    n = (0, W.useRef)(null),
    r = (0, W.useRef)(null),
    i = Dt(),
    a = (0, W.useCallback)(() => {
      let e = n.current,
        a = t.current;
      if (!e || !a) return;
      let [o, s] = h(a.nWidth, a.nHeight, e.nWidth, e.nHeight);
      ((o = e.nWidth - o < 2 ? e.nWidth : Math.ceil(o)),
        (s = e.nHeight - s < 2 ? e.nHeight : Math.ceil(s)));
      let c = r.current;
      (c && c.nWidth == o && c.nHeight == s) ||
        ((r.current = { nWidth: o, nHeight: s }), i());
    }, [t, n, r, i]);
  Pd(
    e,
    (0, W.useCallback)(
      (e) => {
        ((t.current = e), a());
      },
      [t, a],
    ),
  );
  let o = (0, W.useCallback)(
    (e) => {
      ((n.current = {
        nWidth: e.contentRect.width,
        nHeight: e.contentRect.height,
      }),
        a());
    },
    [n, a],
  );
  return [oe(o), r.current];
}
function Ip(e) {
  let { player: t, uiMode: n, category: r, title: a, focus: o } = e,
    s = i(),
    c = ue();
  return (
    (n && n != `auto`) || (n = u() || c ? `touch` : s ? `gamepad` : `desktop`),
    n == `touch`
      ? (0, K.jsx)(op, { player: t, category: r, title: a })
      : n == `gamepad`
        ? (0, K.jsx)(Tp, { player: t, category: r, title: a })
        : (0, K.jsx)(Rf, { player: t, category: r, title: a, focus: o })
  );
}
function Lp(e) {
  let { player: t } = e,
    [n, r] = (0, W.useState)(`norender`),
    i = z(() => t.IsBuffering());
  ((0, W.useEffect)(() => {
    if (!i) return;
    let e = window.setTimeout(() => r(`fadein`), 1e3);
    return () => {
      e && window.clearTimeout(e);
    };
  }, [i, r]),
    (0, W.useEffect)(() => {
      if (i) return;
      r(`fadeout`);
      let e = window.setTimeout(() => r(`norender`), 300);
      return () => window.clearTimeout(e);
    }, [i, r]));
  let a = n != `norender`,
    o = L(Bu, n == `fadein` && `ZxF0VUYsuGU-`);
  return (0, K.jsx)(`div`, {
    className: o,
    children: a && (0, K.jsx)(Ct, { size: `large`, position: `center` }),
  });
}
function Rp(e) {
  let { player: t, screenshot: n } = e,
    r = z(() => t.GetUserInputNeeded()),
    i = ot(r, Ap),
    [a, o] = (0, W.useState)(!1),
    s = W.useCallback(() => {
      (t.UserInputReceived(), o(!0));
    }, [t]);
  if (
    (W.useEffect(() => {
      if (!a) return;
      let e = setTimeout(() => o(!1), 500);
      return () => clearTimeout(e);
    }, [a]),
    !i)
  )
    return null;
  W.use($.Ready());
  let c = {};
  return (
    n && (c.backgroundImage = `url('${n}')`),
    (0, K.jsx)(`div`, {
      style: c,
      className: Vu,
      role: `button`,
      tabIndex: 0,
      "aria-label": $.Localize(`#TrailerPlayer_Play_Tooltip`),
      onClick: s,
      onKeyDown: (e) => {
        (e.key === `Enter` || e.key === ` `) && (e.preventDefault(), s());
      },
      children: (0, K.jsx)(`div`, {
        className: L(Hu, a && `_5fVtqw5G7SE-`),
        children: (0, K.jsx)(xe, {}),
      }),
    })
  );
}
function zp(...e) {
  return e.join(` `);
}
export {
  Ya as $,
  Rt as $t,
  Ic as A,
  Xn as At,
  Ds as B,
  Jt as Bt,
  ul as C,
  ua as Ct,
  Qc as D,
  hn as Dt,
  $c as E,
  ji as Et,
  Lc as F,
  Ni as Ft,
  cs as G,
  Wt as Gt,
  Ss as H,
  It as Ht,
  wc as I,
  Si as It,
  eo as J,
  Nt as Jt,
  Bo as K,
  Gt as Kt,
  Cc as L,
  Fi as Lt,
  Uc as M,
  Oi as Mt,
  Hc as N,
  or as Nt,
  Bc as O,
  bi as Ot,
  zc as P,
  Ei as Pt,
  $a as Q,
  Lt as Qt,
  Tc as R,
  ca as Rt,
  Y as S,
  la as St,
  cl as T,
  Ai as Tt,
  vs as U,
  Ht as Ut,
  ws as V,
  Yt as Vt,
  Xo as W,
  Ut as Wt,
  Xa as X,
  Kt as Xt,
  Za as Y,
  Qt as Yt,
  Ja as Z,
  qt as Zt,
  zl as _,
  va as _t,
  Ru as a,
  Ua as at,
  Ll as b,
  U as bt,
  X as c,
  Na as ct,
  Ql as d,
  ja as dt,
  Xt as en,
  no as et,
  mu as f,
  ka as ft,
  uu as g,
  xa as gt,
  Jl as h,
  ga as ht,
  Lu as i,
  Ga as it,
  Rc as j,
  Ii as jt,
  Vc as k,
  Ui as kt,
  Xl as l,
  Ma as lt,
  hu as m,
  pa as mt,
  Mp as n,
  Ft as nn,
  qa as nt,
  Hl as o,
  Va as ot,
  gu as p,
  G as pt,
  ro as q,
  $t as qt,
  Iu as r,
  Wa as rt,
  Vl as s,
  Ba as st,
  zp as t,
  Zt as tn,
  Qa as tt,
  Zl as u,
  Pa as ut,
  Bl as v,
  wa as vt,
  ll as w,
  wi as wt,
  Dl as x,
  da as xt,
  Pl as y,
  Ca as yt,
  fc as z,
  sa as zt,
};
